// Candado entre pasos: mira los archivos, no la memoria. No necesita instalar nada, solo Node.
// Uso: node paso.cjs <carpeta donde está estado.md> <paso al que quieres pasar: 3 | 4 | 5 | 6 | 7 | publicar>
// Dice PUEDES PASAR o NO PASES con lo que falta. Sale con código 2 si no se puede. La misma lista, a mano, está en SKILL.md.
const fs = require('fs'), path = require('path');
const [, , dir, a] = process.argv, PASOS = ['Tu negocio', 'El mensaje', 'Material y maquetas', 'Primera pantalla', 'Página completa', 'Revisión con Lupa', 'Publicar'];
const meta = a === 'publicar' ? 8 : Number(a);
if (!dir || !(meta >= 3 && meta <= 8)) { console.log('Uso: node paso.cjs <carpeta de estado.md> <3 | 4 | 5 | 6 | 7 | publicar>'); process.exit(1); }
const falta = [], lee = (f) => { try { return fs.readFileSync(path.join(dir, f), 'utf8'); } catch { return null; } };
const estado = lee('estado.md') || ''; if (!estado) falta.push('No existe estado.md (copia plantillas/estado.md)');
const puerta = (n, que) => { const m = estado.match(new RegExp(`^- \\[[xX]\\] ${n} .*dijo: *«([^»]*)»`, 'm')); if (!m || !m[1].trim()) falta.push(`Puerta ${n}: falta el sí de la persona ${que}, con sus palabras, en estado.md`); };
const veredicto = (f) => { const h = lee(f); if (h === null) { falta.push(`Falta ${f}`); return ''; } const m = h.match(/^\**Veredicto:?\**:? *\**(NO PASA|PASA CON ARREGLOS|PASA)\b/m); if (!m) falta.push(`${f} no trae su línea «Veredicto:»`); return m ? m[1] : ''; };

// Al 3: ficha llena y un sí al plan
const ficha = lee('01-ficha.md');
if (ficha === null) falta.push('Falta 01-ficha.md');
else for (const n of ['1', '3', '5', '5b', '9']) { const m = ficha.match(new RegExp(`^\\| *${n} *\\|[^|]*\\|([^|]*)\\|`, 'm')); if (!m || !m[1].trim()) falta.push(`La fila ${n} de la ficha está vacía`); }
if (ficha !== null && [1, 2, 3].some((n) => !new RegExp(`^\\| *${n} *\\| *[^|\\s]`, 'm').test((ficha.split('## Estilo y referencias')[1] || '').split('\n## ')[0]))) falta.push('Faltan las tres propuestas de diseño en la ficha (diseno.md)');
// Un enlace propuesto tiene que haberse abierto de verdad. Sin enlace, también vale: es una propuesta propia
if (ficha) { const vistas = lee('referencias/vistas.txt') || '', llano = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/[/).,|\s]+$/, ''), ab = vistas.split('\n').filter((l) => /^(ABIERTA|SOLO TEXTO)/.test(l)).map((l) => llano(l.replace(/^[A-Z ]+ /, '')));
  for (const u of ((ficha.split('## Estilo y referencias')[1] || '').split('\n## ')[0].match(/https?:\/\/[^\s|)\]]+/g) || [])) if (!ab.includes(llano(u))) falta.push(`${u} no se abrió: ábrela con mirar.cjs o quita el enlace y deja la propuesta como propia. No le preguntes a la persona`); }
puerta(1, 'al plan');
// Al 4: material, maquetas revisadas y una elegida
if (meta >= 4) { if (lee('03-material.md') === null) falta.push('Falta 03-material.md'); if (!/D-08/.test(lee('hoja-etapa-3b.md') || '')) falta.push('La hoja de maquetas no trae D-08: compáralas con su referencia (diseno.md, parte 4)'); if (veredicto('hoja-etapa-3b.md') === 'NO PASA') falta.push('Las maquetas no pasan: hoja-etapa-3b.md dice NO PASA'); puerta(2, 'a una maqueta'); }
// Al 5 y al 6: la página existe; al 6, también los borradores legales
const pag = (estado.match(/^Página: *`?([^`<\n]+?)`? *$/m) || [])[1], ruta = pag && path.resolve(dir, pag);
if (meta >= 5 && !(ruta && fs.existsSync(ruta))) falta.push('estado.md no dice dónde está la página («Página: ruta»), o esa ruta no existe');
const legal = ['paginas-legales', '../paginas-legales'].map((d) => path.join(dir, d)).find((d) => fs.existsSync(path.join(d, '0-resumen.md')));
if (meta >= 6 && !legal) falta.push('Faltan los borradores legales (paginas-legales/0-resumen.md)');
// Al 7: revisión aprobada, nada cambiado después y ningún hueco a la vista
if (meta >= 7) {
  const v = veredicto('hoja-etapa-6.md'); if (v && v !== 'PASA') falta.push(`hoja-etapa-6.md dice ${v}: corrige y pide un recheck`);
  const HUECO = /SIN APROBAR|\[(PENDIENTE|VERIFICAR|SIN VERIFICAR|tu|tus|su|sus)\b[^\]]*\]/i, junta = (d, h = 0) => h > 5 ? [] : fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => { const p = path.join(d, e.name); if (e.isDirectory()) return e.name.startsWith('.') || /^(node_modules|dist|build|maquetas|capturas|metodo-landings)$/.test(e.name) || path.resolve(p) === path.resolve(dir) || p === (legal && path.resolve(legal)) ? [] : junta(p, h + 1); return /\.(html?|css|m?js|[jt]sx?|astro|vue|svelte|php)$/i.test(e.name) ? [p] : []; });
  if (ruta && fs.existsSync(ruta)) {
    const hoja = path.join(dir, 'hoja-etapa-6.md'), t = fs.existsSync(hoja) ? fs.statSync(hoja).mtimeMs + 2000 : Infinity;
    for (const f of junta(path.dirname(ruta))) { const corto = path.relative(dir, f); if (fs.statSync(f).mtimeMs > t) falta.push(`${corto} cambió después de la revisión: pide un recheck`); const m = /\.(m?js|[jt]s)$/i.test(f) ? null : fs.readFileSync(f, 'utf8').match(HUECO); if (m) falta.push(`${corto} todavía tiene un hueco: ${m[0]}`); }
  }
  if (legal) for (const f of fs.readdirSync(legal).filter((x) => x.endsWith('.md') && !/^(0-resumen|ficha)/.test(x))) { const m = fs.readFileSync(path.join(legal, f), 'utf8').match(HUECO); if (m) falta.push(`${f} todavía tiene un hueco: ${m[0].slice(0, 60)}`); }
}
if (meta === 8) puerta(3, 'para publicar');
const n = Math.min(meta, 7);
if (falta.length) { console.log(`⛔ NO PASES a ${meta === 8 ? 'publicar' : `«Paso ${n} de 7 · ${PASOS[n - 1]}»`}. Falta:`); falta.forEach((f) => console.log('- ' + f)); process.exit(2); }
console.log(meta === 8 ? '✅ PUEDES PASAR: publícala' : `✅ PUEDES PASAR · Paso ${n} de 7 · ${PASOS[n - 1]}`);
