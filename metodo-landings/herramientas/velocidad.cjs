// ¿Es rápida en un teléfono sencillo con internet flojo? Y si no, qué la frena.
// Uso: node velocidad.cjs <url o archivo.html> [carpeta-capturas]
// Teléfono 4 veces más lento que este equipo, red de 1,6 Mbps y 150 ms de espera: las medidas que trae Lighthouse, aplicadas en vivo; su número no saldrá igual. Lo decide el LCP: cuándo aparece lo principal.
// Si pasa de la meta por poco, mide dos veces más y vale la del medio: una medida suelta engaña. Deja su sello en velocidad.txt; paso.cjs lo lee antes de publicar.
const fs = require('fs'), path = require('path'), E = require('./equipo.cjs');
const META = 2.5, SALTO = 0.1, kb = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace('.', ',')} MB` : `${Math.round(n / 1000)} KB`, seg = (n) => `${n.toFixed(1).replace('.', ',')} s`;

async function una(nav, url, entera) {
  const h = await nav.hoja(), pedidos = new Map();
  try {
    await h.pide('Network.enable'); await h.pide('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1.75, mobile: true });
    h.oye('Network.responseReceived', (e) => pedidos.set(e.requestId, { url: e.response.url, tipo: e.type, mime: e.response.mimeType, bytes: 0 })); h.oye('Network.loadingFinished', (e) => { const p = pedidos.get(e.requestId); if (p) p.bytes = e.encodedDataLength; });
    await h.pide('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 90000 }); await h.pide('Emulation.setCPUThrottlingRate', { rate: 4 });
    await h.pide('Page.enable'); await h.pide('Page.addScriptToEvaluateOnNewDocument', { source: `window.alert=()=>{};window.confirm=()=>true;window.__v={lcp:0,cls:0};new PerformanceObserver(l=>{for(const e of l.getEntries())__v.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)__v.cls+=e.value}).observe({type:'layout-shift',buffered:true})` });
    await E.ir(h, url, 60000); await E.espera(1500);
    const r = await E.corre(h, () => ({ ...window.__v, movil: !!document.querySelector('meta[name=viewport]') })), inicio = [...pedidos.values()].reduce((a, p) => a + p.bytes, 0);
    if (entera) {
      // Lo que se baja al recorrerla entera, ya sin freno
      await h.pide('Emulation.setCPUThrottlingRate', { rate: 1 }); await h.pide('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
      r.fotos = await E.corre(h, async () => {
        const antes = [...document.images].map((i) => ({ i, primera: i.getBoundingClientRect().top < innerHeight }));
        for (let y = 0, k = 0; y < document.documentElement.scrollHeight && k < 60; y += innerHeight * 0.8, k++) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 100)); }
        await new Promise((r) => setTimeout(r, 600)); scrollTo(0, 0);
        return antes.map(({ i, primera }) => ({ src: i.currentSrc, ve: Math.round(i.getBoundingClientRect().width), mide: i.naturalWidth, lazy: i.loading === 'lazy', primera }));
      });
      r.pedidos = [...pedidos.values()];
    }
    return { ...r, inicio };
  } finally { await h.cierra(); }
}

// Devuelve { sello, notas: [[nivel, texto]] }. Con maqueta, avisa y no frena.
async function revisa(dada, { b, maqueta } = {}) {
  const nav = await E.abre(b), sitio = nav && await E.servir(E.direccion(dada)).catch(() => null); if (!sitio) { if (nav) await nav.cierra(); return { sello: 'SIN MEDIR', notas: [['AVISO', 'Velocidad sin medir: este equipo no tiene con qué, o no dio permiso. Que la persona la abra en su teléfono, con datos y no con wifi']] }; }
  const notas = [], nota = (n, t) => notas.push([n, t]);
  try {
    const r = await una(nav, sitio.url, true), veces = [r.lcp]; if (!r.lcp) return { sello: 'SIN MEDIR', notas: [['AVISO', 'Velocidad: no se pudo medir']] };
    if (!r.movil) return { sello: 'SIN MEDIR', notas: [['FALLA', 'No está preparada para teléfono (le falta la etiqueta viewport): se ve diminuta y su velocidad no se puede medir']] };
    if (r.lcp > META * 1000 && r.lcp < META * 2000) { for (let i = 0; i < 2; i++) veces.push((await una(nav, sitio.url)).lcp); veces.sort((x, y) => x - y); }
    const s = veces[veces.length >> 1] / 1000, lenta = s > META;
    nota(lenta ? (maqueta ? 'AVISO' : 'FALLA') : 'OK', `Velocidad (teléfono sencillo, internet flojo): lo principal aparece en ${seg(s)}; la meta es ${seg(META)} o menos. Baja ${kb(r.inicio)} para empezar`);
    if (r.cls > SALTO) nota('AVISO', `La página da saltos al cargar (${r.cls.toFixed(2).replace('.', ',')}; bueno: 0,1 o menos): ponle ancho y alto a cada imagen y reserva el sitio de lo que aparece después`);
    const casa = new URL(sitio.url).host, nombre = (u) => decodeURIComponent(u.split(/[?#]/)[0].split('/').pop()).slice(0, 45) || 'imagen', total = r.pedidos.reduce((a, p) => a + p.bytes, 0);
    const pesadas = r.pedidos.filter((p) => /^image\//.test(p.mime) && p.bytes > (/webp|avif|svg/.test(p.mime) ? 300000 : 120000)).sort((x, y) => y.bytes - x.bytes);
    for (const p of pesadas.slice(0, 6)) { const f = r.fotos.find((x) => x.src === p.url), ancho = f && f.ve ? Math.min(f.mide, f.ve * 2) : 0; nota('AVISO', `«${nombre(p.url)}» pesa ${kb(p.bytes)}${f && f.ve ? ` y en el teléfono se ve a ${f.ve} px de ancho` : ''}: pásala a WebP${ancho ? ` (al teléfono le bastan ${ancho} px)` : ''}`); }
    if (pesadas.length > 6) nota('AVISO', `Y ${pesadas.length - 6} imágenes pesadas más`);
    const tarde = r.fotos.filter((f) => f.src && !f.src.startsWith('data:') && !f.primera && !f.lazy); if (tarde.length > 2) nota('AVISO', `${tarde.length} imágenes de más abajo se bajan desde el inicio: ponles loading="lazy"`);
    const mal = r.fotos.filter((f) => f.primera && f.lazy && f.ve > 150); if (mal.length) nota('AVISO', `La imagen principal espera su turno (loading="lazy"): quítaselo a «${nombre(mal[0].src)}»`);
    const letras = r.pedidos.filter((p) => p.tipo === 'Font'), pesoL = letras.reduce((a, p) => a + p.bytes, 0), fuera = letras.filter((p) => !p.url.startsWith('data:') && new URL(p.url).host !== casa);
    if (letras.length > 4 || pesoL > 200000) nota('AVISO', `${letras.length} archivos de letra, ${kb(pesoL)}: bastan 2 familias, en woff2 y solo con los grosores que se usan`); if (fuera.length) nota('AVISO', `Las letras se bajan de ${new URL(fuera[0].url).host}: guárdalas en la carpeta de la página`);
    const codigo = r.pedidos.filter((p) => p.tipo === 'Script').reduce((a, p) => a + p.bytes, 0); if (codigo > 300000) nota('AVISO', `Baja ${kb(codigo)} de código: quita lo que no se usa (librerías, contadores, chats)`);
    if (total > 2500000) nota('AVISO', `La página entera pesa ${kb(total)}: en datos móviles se nota`);
    return { sello: lenta ? `LENTA ${seg(s)}` : `RÁPIDA ${seg(s)}`, notas };
  } finally { sitio.cierra(); await nav.cierra(); }
}
const guarda = (dir, sello, url) => { if (dir) { fs.mkdirSync(dir, { recursive: true }); fs.appendFileSync(path.join(dir, 'velocidad.txt'), `${sello} ${E.limpia(url)}\n`); } };
module.exports = { revisa, guarda };
if (require.main === module) (async () => {
  const [url, dir] = process.argv.slice(2); if (!url) { console.log('Uso: node velocidad.cjs <url o archivo.html> [carpeta-capturas]'); process.exit(1); }
  const r = await revisa(url); guarda(dir, r.sello, url); console.log(`${r.sello}  ${E.limpia(url)}`); r.notas.forEach(([n, t]) => console.log(`${n.padEnd(5)} ${t}`)); process.exit(r.sello.startsWith('LENTA') ? 2 : 0);
})().catch((e) => { console.error('No se pudo medir:', e.message); process.exit(1); });
