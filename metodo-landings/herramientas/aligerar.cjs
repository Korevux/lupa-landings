// Pasa fotos JPG y PNG a WebP, del tamaño que hace falta. El original se queda donde está.
// Uso: node aligerar.cjs <imagen o carpeta> [ancho máximo, 1600]
// Usa Playwright, Chrome o Edge; no instala nada. Una imagen que no baja de peso no se cambia. No pisa un WebP que ya exista.
const fs = require('fs'), path = require('path'), E = require('./equipo.cjs');
const kb = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace('.', ',')} MB` : `${Math.round(n / 1000)} KB`;
async function convierte(datos, tope) {
  const i = new Image(); i.src = datos; await i.decode(); const e = Math.min(1, tope / i.naturalWidth), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * e); c.height = Math.round(i.naturalHeight * e);
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); return { d: c.toDataURL('image/webp', 0.8), w: c.width, h: c.height };
}
(async () => {
  const [ruta, tope = '1600'] = process.argv.slice(2); if (!ruta || !fs.existsSync(ruta) || !(+tope >= 100)) { console.log('Uso: node aligerar.cjs <imagen o carpeta> [ancho máximo, 1600]'); process.exit(1); }
  const lista = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => { const f = path.join(d, e.name); return e.isDirectory() ? (/^(node_modules|landing|\.)/.test(e.name) ? [] : lista(f)) : /\.(jpe?g|png)$/i.test(f) ? [f] : []; }), l = fs.statSync(ruta).isDirectory() ? lista(ruta) : [ruta];
  if (!l.length) { console.log('No hay fotos JPG ni PNG ahí'); process.exit(0); }
  const nav = await E.abre(); if (!nav) { console.log('Este equipo no puede convertirlas: hace falta Playwright, Chrome o Edge. Avísalo y sigue'); process.exit(1); }
  const h = await nav.hoja(); let antes = 0, luego = 0;
  for (const f of l) {
    const sale = f.replace(/\.\w+$/, '.webp'), b = fs.readFileSync(f); if (fs.existsSync(sale)) { console.log(`ya estaba  ${sale}`); continue; }
    try { const r = await E.corre(h, convierte, `data:image/${/png$/i.test(f) ? 'png' : 'jpeg'};base64,${b.toString('base64')}`, +tope), n = Buffer.from(r.d.split(',')[1], 'base64'); if (!r.d.startsWith('data:image/webp') || n.length > b.length * 0.9) { console.log(`se queda   ${f} (${kb(b.length)}: ya es ligera)`); continue; }
      fs.writeFileSync(sale, n); antes += b.length; luego += n.length; console.log(`lista      ${sale}: de ${kb(b.length)} a ${kb(n.length)} · width="${r.w}" height="${r.h}"`); } catch (e) { console.log(`no se pudo ${f}: ${e.message.split('\n')[0].slice(0, 80)}`); }
  }
  await h.cierra(); await nav.cierra(); if (antes) console.log(`En total: de ${kb(antes)} a ${kb(luego)}. Cambia la página para que use los .webp, con su width y height`);
  process.exit(0);
})().catch((e) => { console.error('No se pudo:', e.message); process.exit(1); });
