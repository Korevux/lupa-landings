// Abre páginas y guarda capturas: las de referencia y las tuyas, para ponerlas lado a lado.
// Uso: node mirar.cjs <carpeta-capturas> <url o archivo.html> [más...] [--galeria] [--medir]
// En tus páginas (archivos y localhost) mide si cada mensaje cabe entero en una laptop. --medir lo hace también en una publicada.
// --galeria suma 4 páginas elegidas hoy en awwwards.com y onepagelove.com.
// Usa Playwright si está; si no, el Chrome o Edge del equipo; si no hay ninguno, solo lee el texto. No instala nada.
// Una página que salga «NO SE PUDO» no se propone. Lo que abrió queda anotado en vistas.txt; paso.cjs lo comprueba.
const fs = require('fs'), path = require('path'), { execFile } = require('child_process'), { pathToFileURL } = require('url'), ALTO = require('./alto.cjs');
const [, , out, ...resto] = process.argv, GAL = resto.includes('--galeria'), MEDIR = resto.includes('--medir'), local = (u) => u.startsWith('file:'), mide = (u) => MEDIR || local(u) || /^https?:\/\/(localhost|127\.0\.0\.1)\b/.test(u), urls = resto.filter((u) => !u.startsWith('--')).map((u) => /^(https?|file):/.test(u) ? u : pathToFileURL(path.resolve(u)).href);
if (!urls.length && !GAL) { console.log('Uso: node mirar.cjs <carpeta-capturas> <url o archivo.html> [más...] [--galeria] [--medir]'); process.exit(1); }
let pw; for (const r of ['playwright', process.env.PLAYWRIGHT, path.join(process.cwd(), 'node_modules/playwright')]) { try { if (r) { pw = require(r); break; } } catch {} }
const limpia = (s) => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90);
const nombre = (u) => local(u) ? path.basename(new URL(u).pathname).replace(/\W+/g, '-') : new URL(u).hostname.replace(/^www\./, '') + new URL(u).pathname.replace(/\W+/g, '-').replace(/-$/, '').slice(0, 30);
const BLOQUEO = /just a moment|access denied|attention required|verify you are human|robot|captcha|403 forbidden|page not found|404/i;
// Los avisos de cookies tapan el diseño: se esconden solo en la captura, sin aceptar nada
const TAPA = '[id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[id*="onetrust" i],[id*="usercentrics" i],[id*="CybotCookiebot" i],[aria-label*="cookie" i],[aria-label*="privacy" i][role="dialog"]{display:none!important}html,body{overflow:auto!important}';
const dice = (u, r) => { fs.appendFileSync(path.join(out, 'vistas.txt'), `${r.mal ? 'NO SE PUDO' : /Solo texto/.test(r.nota) ? 'SOLO TEXTO' : 'ABIERTA'} ${u}\n`); console.log(r.mal ? `NO SE PUDO  ${u}  (${r.mal})` : `ABIERTA     ${u}\n  Título: ${r.t || 'sin título'}\n  Frase principal: ${r.h || 'no hay h1'}\n  ${r.nota}`);
  if (!mide(u)) return;
  // Lo que decide si cabe queda en alto.txt; paso.cjs lo comprueba antes de publicar
  const f = r.alto ? ALTO.frases(r.alto) : [], sello = !r.alto ? 'SIN MEDIR' : f.some(([n]) => n === 'FALLA') ? 'NO CABE' : 'CABE'; fs.appendFileSync(path.join(out, 'alto.txt'), `${sello} ${u}\n`);
  console.log(`  Alto en laptop (${ALTO.LAPTOP.join('x')}): ${sello}${r.alto ? '' : '. Este equipo no puede medirla: que la persona la baje entera en su laptop y diga si algo se corta'}`); for (const [n, x] of f) console.log(`   ${n === 'FALLA' ? '✗' : '·'} ${x}`); };
// Sin Playwright: el navegador del equipo, por la terminal
const W = [process.env['ProgramFiles'], process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA].filter(Boolean).flatMap((d) => ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'].map((x) => path.join(d, x)));
const NAV = [process.env.NAVEGADOR, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', ...['Google Chrome', 'Microsoft Edge'].map((x) => path.join(require('os').homedir(), `Applications/${x}.app/Contents/MacOS/${x}`)), '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium', ...W].find((x) => x && fs.existsSync(x));
const corre = (extra) => new Promise((ok) => { const perfil = fs.mkdtempSync(path.join(require('os').tmpdir(), 'mirar-')); execFile(NAV, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${perfil}`, '--virtual-time-budget=6000', ...(process.getuid && process.getuid() === 0 ? ['--no-sandbox'] : []), ...extra], { timeout: 20000, maxBuffer: 3e7 }, (e, s) => { fs.rm(perfil, { recursive: true, force: true }, () => {}); ok(s || ''); }); });
const conNavegador = async (u) => {
  const x = await corre(['--dump-dom', u]), t = limpia((x.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]); if (!x || BLOQUEO.test(t)) return { mal: t || 'no abrió' };
  const fotos = [], toma = async (n, w, h, d) => { const f = path.resolve(out, `${nombre(u)}-${n}-1.png`); await corre([`--screenshot=${f}`, `--window-size=${w},${h}`, d]); if (fs.existsSync(f)) fotos.push(f); };
  await toma('laptop', ...ALTO.LAPTOP, u);
  if (local(u)) { const m = path.resolve(out, `marco-${nombre(u)}.html`); fs.writeFileSync(m, `<body style="margin:0"><iframe src="${u}" style="width:390px;height:844px;border:0"></iframe>`); await toma('telefono', 520, 844, pathToFileURL(m).href); fs.rmSync(m); }   // la ventana no baja de 500 px: el teléfono va en un marco
  return fotos.length ? { t, h: limpia((x.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]), alto: mide(u) ? await ALTO.conNavegador(NAV, u) : null, nota: `Vista con el navegador del equipo. Míralas: ${fotos.join(' · ')}` } : { mal: 'el navegador no guardó la captura' };
};
// De cada galería, los enlaces que salen hacia las páginas elegidas
const galeria = async () => {
  const lee = async (g) => { try { const x = await (await fetch(g, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0' } })).text(), casa = new URL(g).hostname.replace(/^www\./, '');
    const l = [...x.replace(/\\\//g, '/').matchAll(/https?:\/\/[^"'\s<>\\]+/g)].map((m) => m[0].replace(/[?&](ref|utm_)[^&]*/g, '')).filter((u) => !u.includes(casa) && !/google|facebook|twitter|\/\/x\.com|instagram|linkedin|youtube|pinterest|tiktok|w3\.org|w\.org|schema|gmpg|cdn|cloudfront|amazonaws|gstatic|streamlinehq|app\.kit|\.(png|jpe?g|webp|avif|svg|js|css|woff2?|mp4|ico|json)\b/i.test(u));
    return [...new Set(l)].slice(0, 2); } catch { console.log('NO SE PUDO  ' + g); return []; } };
  return (await Promise.all(['https://www.awwwards.com/websites/', 'https://onepagelove.com/'].map(lee))).flat();
};
(async () => {
  if (GAL) urls.push(...await galeria());
  fs.mkdirSync(out, { recursive: true }); let b;
  if (pw) try { b = await pw.chromium.launch(); } catch { console.log('Playwright está, pero su navegador no abre: pruebo con el del equipo.'); }
  // Tope por página: una que tarda más no se espera, y se avisa
  const mira = (u) => { const TOPE = !b && NAV ? 90000 : mide(u) ? 40000 : 22000, hecho = { fotos: [] }; let reloj; return Promise.race([ve(u, hecho), new Promise((ok) => { reloj = setTimeout(() => { if (hecho.c) hecho.c.close().catch(() => {}); ok(hecho.t ? { t: hecho.t, h: hecho.h, nota: `PESADA: no terminó en ${TOPE / 1000} s (puede ser ella o este equipo). Toma la idea, no la forma de hacerla. Míralas: ${path.join(out, nombre(u))}-*.png (${hecho.fotos.length} capturas)` } : { mal: `no abrió en ${TOPE / 1000} s` }); }, TOPE); })]).finally(() => clearTimeout(reloj)); };
  const ve = async (u, hecho) => {
    try {
      if (!b && NAV) return await conNavegador(u);
      if (!b && local(u)) return { mal: 'sin Playwright, Chrome ni Edge no puedo mirar un archivo' };
      if (!b) { const r = await fetch(u, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0' } }), x = await r.text(), t = limpia((x.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]);
        return r.ok && !BLOQUEO.test(t) ? { t, h: limpia((x.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]), nota: 'Solo texto: sirve para tomar su idea y su orden. No digas cómo se ve, y sigue: no hace falta pedir nada.' } : { mal: `respuesta ${r.status} ${t}` }; }
      let res, medida = null; const fotos = hecho.fotos;
      for (const [n, w, h, m] of [['telefono', 390, 844, true], ['laptop', ...ALTO.LAPTOP, false]]) {
        const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m, locale: 'es' }), p = await c.newPage(), t0 = Date.now(); hecho.c = c;
        const r = await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 25000 }); await p.waitForLoadState('load', { timeout: 5000 }).catch(() => {}); const s = ((Date.now() - t0) / 1000).toFixed(1);
        await p.waitForTimeout(1200); if (!local(u)) await p.addStyleTag({ content: TAPA }).catch(() => {}); const t = limpia(await p.title());
        if (!local(u) && (!r || !r.ok() || BLOQUEO.test(t))) { await c.close(); return { mal: `respuesta ${r ? r.status() : '?'} ${t}` }; }
        const f1 = path.join(out, `${nombre(u)}-${n}-1.png`); await p.screenshot({ path: f1 }); fotos.push(f1); hecho.t = t; hecho.h = limpia(await p.evaluate(() => (document.querySelector('h1') || {}).innerText || ''));
        const alto = await p.evaluate(() => document.documentElement.scrollHeight);
        for (const [i, k] of [[2, 1]]) if (alto > h * (k + .5)) { await p.mouse.wheel(0, h * (i === 2 ? 1 : 1.2)); await p.waitForTimeout(900); const f = path.join(out, `${nombre(u)}-${n}-${i}.png`); await p.screenshot({ path: f }); fotos.push(f); }
        if (n === 'laptop' && mide(u)) medida = await p.evaluate(ALTO.medir).catch(() => null);
        res = { t, h: hecho.h, alto: medida, nota: `Cargó en ${s} s (${n}), mide ${(alto / h).toFixed(0)} pantallas. Míralas: ${path.join(out, nombre(u))}-*.png (${fotos.length} capturas)` }; await c.close();
      }
      return res;
    } catch (e) { return { mal: e.message.split('\n')[0].slice(0, 90) }; }
  };
  for (let i = 0; i < urls.length; i += 2) { const par = urls.slice(i, i + 2); (await Promise.all(par.map(mira))).forEach((r, k) => dice(par[k], r)); }   // de dos en dos, para no cargar el equipo
  if (b) await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]);
  process.exit(0);
})();
