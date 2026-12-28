// Candado entre pasos: mira los archivos, no la memoria. No necesita instalar nada, solo Node.
// Uso: node paso.cjs <carpeta donde está estado.md> <paso al que quieres pasar: 3 | 4 | 5 | 6 | 7 | publicar>
// Dice PUEDES PASAR o NO PASES con lo que falta. Sale con código 2 si no se puede. La misma lista, a mano, está en SKILL.md.
const fs = require('fs'), path = require('path'), { claves } = require('./contacto.cjs');
const [, , dado, a] = process.argv, dir = dado && !fs.existsSync(path.join(dado, 'estado.md')) && fs.existsSync(path.join(dado, 'landing', 'estado.md')) ? path.join(dado, 'landing') : dado, PASOS = ['Tu negocio', 'El mensaje', 'Material y maquetas', 'Primera pantalla', 'Página completa', 'Revisión con Lupa', 'Publicar'];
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
const pag = (estado.match(/^Página: *`?([^`<\n]+?)`? *$/m) || [])[1], rutas = pag ? [path.resolve(dir, pag), path.resolve(dir, '..', pag)] : [], ruta = rutas.find((r) => fs.existsSync(r) && fs.statSync(r).isFile());   // vale escrita desde landing/ o desde la carpeta de la página
if (meta >= 5 && !ruta) falta.push(pag ? `La página «${pag}» no existe. Corrige la línea «Página:» de estado.md` : 'estado.md no dice dónde está la página (línea «Página: index.html»)');
const legal = ['paginas-legales', '../paginas-legales'].map((d) => path.join(dir, d)).find((d) => fs.existsSync(path.join(d, '0-resumen.md')));
if (meta >= 6 && !legal) falta.push('Faltan los borradores legales (paginas-legales/0-resumen.md)');
let sinMedir = false, sinProbar = false, sinReloj = false;   // sin navegador no se frena: lo mira la persona
const ultima = (f) => (lee('capturas/' + f) || '').trim().split('\n').filter((l) => l.endsWith(' ' + require('url').pathToFileURL(ruta).href) || / https?:\/\/(localhost|127\.0\.0\.1)\b/.test(l)).pop() || '';
// Al 7: revisión aprobada, nada cambiado después y ningún hueco a la vista
if (meta >= 7) {
  const v = veredicto('hoja-etapa-6.md'); if (v && v !== 'PASA') falta.push(`hoja-etapa-6.md dice ${v}: corrige y pide un recheck`);
  const HUECO = /SIN APROBAR|\[(PENDIENTE|VERIFICAR|SIN VERIFICAR|tu|tus|su|sus)\b[^\]]*\]/i, junta = (d, h = 0) => h > 5 ? [] : fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => { const p = path.join(d, e.name); if (e.isDirectory()) return e.name.startsWith('.') || /^(node_modules|dist|build|maquetas|capturas|metodo-landings)$/.test(e.name) || path.resolve(p) === path.resolve(dir) || p === (legal && path.resolve(legal)) ? [] : junta(p, h + 1); return /\.(html?|css|m?js|[jt]sx?|astro|vue|svelte|php)$/i.test(e.name) ? [p] : []; });
  if (ruta) {
    const hoja = path.join(dir, 'hoja-etapa-6.md'), t = fs.existsSync(hoja) ? fs.statSync(hoja).mtimeMs + 2000 : Infinity;
    for (const f of junta(path.dirname(ruta))) { const corto = path.relative(dir, f); if (fs.statSync(f).mtimeMs > t) falta.push(`${corto} cambió después de la revisión: pide un recheck`); const m = /\.(m?js|[jt]s)$/i.test(f) ? null : fs.readFileSync(f, 'utf8').match(HUECO); if (m) falta.push(`${corto} todavía tiene un hueco: ${m[0]}`); }
  }
  // Que cada mensaje quepa entero en una laptop: lo mide mirar.cjs, no se da por hecho
  if (ruta) {
    const alto = lee('capturas/alto.txt'), ult = ultima('alto.txt'), mide = `node "${path.join(__dirname, 'mirar.cjs')}" "${path.join(dir, 'capturas')}" "${ruta}"`;
    if (!ult) falta.push(`Falta medir si todo cabe en una laptop: ${mide} (si es un proyecto con servidor, usa su dirección localhost)`);
    else if (/^NO CABE/.test(ult)) falta.push(`Hay mensajes que no caben enteros en una laptop: corrígelos (diseno.md, parte 5) y mide otra vez: ${mide}`);
    else { sinMedir = /^SIN MEDIR/.test(ult); const t = fs.statSync(path.join(dir, 'capturas/alto.txt')).mtimeMs + 2000; if (junta(path.dirname(ruta)).some((f) => fs.statSync(f).mtimeMs > t)) falta.push(`La página cambió después de medir su alto: ${mide}`); }
    // Que ningún cliente se pierda y que cargue rápido: también se mide, no se da por hecho
    const orden = (h) => `node "${path.join(__dirname, h)}" "${ruta}" "${path.join(dir, 'capturas')}"`, vieja = (f) => { const t = fs.statSync(path.join(dir, 'capturas', f)).mtimeMs + 2000; return junta(path.dirname(ruta)).some((x) => fs.statSync(x).mtimeMs > t); }, conServidor = ' (si es un proyecto con servidor, usa su dirección localhost)';
    const c = ultima('contacto.txt'), v = ultima('velocidad.txt');
    if (!c) falta.push(`Falta probar los formularios y botones de contacto: ${orden('contacto.cjs')}${conServidor}`);
    else if (/^SE PIERDE/.test(c)) falta.push(`Se pierden clientes: un formulario, un botón o una clave está mal. Corrige lo que diga y prueba otra vez: ${orden('contacto.cjs')}`);
    else if (vieja('contacto.txt')) falta.push(`La página cambió después de probar el contacto: ${orden('contacto.cjs')}`); else sinProbar = /^SIN PROBAR/.test(c);
    if (!v) falta.push(`Falta medir la velocidad: ${orden('velocidad.cjs')}${conServidor}`);
    else if (vieja('velocidad.txt')) falta.push(`La página cambió después de medir su velocidad: ${orden('velocidad.cjs')}`);
    else if (/^LENTA/.test(v) && !/^- \[[xX]\] Lenta.*dijo: *«[^»]*[^»\s][^»]*»/m.test(estado)) falta.push(`Tarda ${v.match(/[\d,]+ s/) || 'demasiado'} en un teléfono sencillo (la meta es 2,5 s): aligérala (velocidad.md) y mide otra vez. Si ya hiciste lo posible, díselo a la persona; si la quiere publicar así, copia sus palabras en estado.md: - [x] Lenta, aceptada · fecha · dijo: «…»`);
    else sinReloj = /^SIN MEDIR/.test(v);
    for (const f of junta(path.dirname(ruta))) if (claves(fs.readFileSync(f, 'utf8')).some(([n]) => n === 'FALLA')) falta.push(`${path.relative(dir, f)} tiene una clave escrita: quítala, cámbiala por una nueva y guárdala en el servidor`);
  }
  if (legal) for (const f of fs.readdirSync(legal).filter((x) => /\.(md|html?)$/i.test(x) && !/^(0-resumen|ficha)/.test(x))) { const m = fs.readFileSync(path.join(legal, f), 'utf8').match(HUECO); if (m) falta.push(`${f} todavía tiene un hueco: ${m[0].slice(0, 60)}`); }
}
if (meta === 8) puerta(3, 'para publicar');
const n = Math.min(meta, 7);
if (falta.length) { console.log(`⛔ NO PASES a ${meta === 8 ? 'publicar' : `«Paso ${n} de 7 · ${PASOS[n - 1]}»`}. Falta:`); falta.forEach((f) => console.log('- ' + f)); process.exit(2); }
// Lo último que se lee antes de cada paso: qué hacer ahora y dónde se puede parar
const AHORA = { 3: 'Haz las maquetas ahora, en esta misma respuesta. No contestes hasta tenerlas: la próxima parada es enseñarlas.\nTodo lo que necesitas está en 01-ficha.md. Que cada una tenga el título en un lugar distinto y un protagonista grande: su foto, o una CC0 de api.openverse.org, y una letra con carácter (@font-face). ¿No se pueden bajar? Hazlas solo con letra muy grande y color, y anótalo como hueco. Nunca un dibujo de círculos y líneas. Nada de esto frena ni se pregunta.',
  4: 'Pasa la maqueta elegida a su archivo definitivo (index.html, fuera de landing/), anótalo en «Página:» de estado.md y sigue con el paso 5. No contestes todavía.',
  5: 'Construye la página entera, los borradores legales y lo de Google. Lo que falte va como hueco, no frena. Mídela con mirar.cjs hasta que diga CABE (diseno.md, parte 5), y con velocidad.cjs hasta que diga RÁPIDA (velocidad.md). Después sigue con el paso 6. No contestes todavía.',
  6: 'Revísala con Lupa, corrige y ahora sí contesta: página lista y su ruta, qué se corrigió y, en una sola lista, los datos que faltan.',
  7: 'Pregunta «¿La publico?» y espera. Sin ese sí, no se publica. Ya publicada, y si tiene formulario: la prueba real (contacto.md, parte 3).' };
if (sinMedir) console.log('⚠️ Este equipo no pudo medir el alto. Pídele que baje la página entera en su laptop y diga si algún mensaje se corta.');
if (sinProbar) console.log('⚠️ Hay un formulario que no se pudo probar solo. Pídele que lo llene una vez con «PRUEBA» y diga si le llegó.');
if (sinReloj) console.log('⚠️ Este equipo no pudo medir la velocidad. Pídele que la abra en su teléfono, con datos y no con wifi, y diga cuánto tarda.');
console.log(meta === 8 ? '✅ PUEDES PASAR: publícala' : `✅ PUEDES PASAR · Paso ${n} de 7 · ${PASOS[n - 1]}\n→ ${AHORA[n]}`);
