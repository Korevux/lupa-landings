// Pruebas de las herramientas de Lupa: páginas con una falla puesta a propósito y páginas buenas que no deben salir acusadas.
// Uso: node practica/pruebas/correr.cjs [contacto | velocidad | resultados | candado | real | protegido]   (sin nombre, todas). Pide Playwright, Chrome o Edge.
// Todo pasa en este equipo: un servidor local anota si algún envío se escapó.
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const H = path.join(__dirname, '../../metodo-landings/herramientas'), solo = process.argv[2], tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pruebas-lupa-')); let bien = 0, mal = 0;
const ver = (que, ok, detalle) => { ok ? bien++ : mal++; if (!ok) console.log(`✗ ${que}\n   ${detalle || ''}`); };
// Las claves falsas se arman al vuelo: escritas enteras, GitHub las tomaría por verdaderas
const K = (a, b) => a + b, letras = 'Ab3'.repeat(14);
const campos = '<label>Nombre <input name="nombre" required></label><label>Correo <input type="email" name="correo" required></label><label>Mensaje <textarea name="mensaje" required></textarea></label>', trampa = '<div style="position:absolute;left:-9999px" aria-hidden="true"><input name="web" tabindex="-1" autocomplete="off"></div>', priv = '<a href="/privacidad">Política de privacidad</a>';
const F = (js, extra = '') => `<section><form id="f">${campos}${extra}${priv}<button>Pedir mi cita</button></form><p id="r" role="status"></p></section><script>const f=document.getElementById('f'),r=document.getElementById('r');f.addEventListener('submit',async(e)=>{e.preventDefault();${js}})</script>`;
const buenEnvio = `const b=f.querySelector('button');b.disabled=true;try{const x=await fetch('/api/contacto',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});if(!x.ok)throw 0;r.textContent='Gracias, te respondemos hoy';f.reset()}catch{r.textContent='No se pudo enviar. Inténtalo otra vez o escríbenos por WhatsApp'}b.disabled=false`;
const WA = '<a href="https://wa.me/56987654321?text=Hola">Escribir por WhatsApp</a>';
// [nombre, página, sello esperado, lo que tiene que decir, lo que no puede decir]
const CASOS = [
  ['formulario bueno', F(buenEnvio, trampa) + WA, 'BIEN', [/tu propio sitio/], [/^FALLA/m, /no avisa/, /borra lo que/, /antispam/]],
  ['gracias sin enviar', F(`r.textContent='¡Gracias! Te contactaremos pronto';f.reset()`), 'SE PIERDE', [/dice «¡Gracias.*no envía nada/]],
  ['gracias aunque falle', F(`fetch('/api/contacto',{method:'POST',body:new FormData(f)});r.textContent='¡Mensaje enviado!'`, trampa), 'SE PIERDE', [/aunque el envío falle/]],
  ['gracias en una ventana, sin enviar', F(`alert('Gracias por escribirnos')`), 'SE PIERDE', [/no envía nada/]],
  ['formulario sin código', `<section><form>${campos}${priv}<button>Enviar mi consulta</button></form></section>`, 'SE PIERDE', [/solo recarga la página/]],
  ['formulario de correo', `<section><form action="mailto:hola@panaderia.cl" method="post">${campos}${priv}<button>Pedir</button></form></section>`, 'SE PIERDE', [/abre el programa de correo/]],
  ['correo desde el código', F(`location.href='mailto:hola@panaderia.cl?body='+encodeURIComponent(f.mensaje.value)`), 'SE PIERDE', [/abre el programa de correo/]],
  ['solo sale un contador', F(`navigator.sendBeacon('/contador','clic');r.textContent='Gracias'`), 'SE PIERDE', [/no envía nada/]],
  ['si falla, no avisa y borra', F(`try{const x=await fetch('/api',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(f)))});f.reset();if(x.ok)r.textContent='Gracias'}catch{}`, trampa), 'BIEN', [/no avisa/, /borra lo que/]],
  ['envía a una parte que no existe', F(buenEnvio.replace('/api/contacto', '/nadie'), trampa), 'SIN PROBAR', [/no encuentro quien reciba el mensaje en \/nadie/]],
  ['contador con los datos', F(`navigator.sendBeacon('/api/x',new URLSearchParams(new FormData(f)));r.textContent='Gracias'`, trampa), 'SE PIERDE', [/tu propio sitio/, /aunque el envío falle/]],
  ['manda cada tecla por otro canal', F(`const w=0;${buenEnvio}`, trampa) + `<script>const w=new WebSocket('ws://'+location.host+'/ws');document.addEventListener('input',(e)=>{try{w.send(e.target.value)}catch{}})</script>`, 'BIEN', [/tu propio sitio/]],
  ['botón que abre otra hoja', `<section><form method="post" action="/api/x">${campos}${trampa}${priv}<button formtarget="_blank">Reservar</button></form></section>`, 'BIEN', [/tu propio sitio/]],
  ['seis formularios', Array.from({ length: 6 }, (_, i) => `<section><form method="post" action="/api/${i}">${campos}${trampa}${priv}<button>Pedir ${i}</button></form></section>`).join(''), 'SIN PROBAR', [/Hay 6 formularios y probé los 5/]],
  ['sin confirmar ni antispam', F(`await fetch('/api',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(f)))})`), 'BIEN', [/no le confirma/, /antispam/]],
  ['abre WhatsApp con el mensaje', F(`window.open('https://wa.me/56987654321?text='+encodeURIComponent(f.mensaje.value))`), 'BIEN', [/abre WhatsApp con el mensaje/], [/^FALLA/m]],
  ['WhatsApp en la misma hoja', F(`location.href='https://wa.me/56987654321?text='+encodeURIComponent('Soy '+f.nombre.value)`), 'BIEN', [/abre WhatsApp con el mensaje/], [/^FALLA/m]],
  ['envío clásico a otro servicio', `<section><form method="post" action="https://formularios.invalid/x">${campos}${trampa}${priv}<button>Reservar</button></form></section>`, 'BIEN', [/formularios\.invalid/], [/^FALLA/m]],
  ['sin candado', `<section><form method="post" action="http://formularios.invalid/x">${campos}${priv}<button>Reservar</button></form></section>`, 'SE PIERDE', [/sin candado/]],
  ['sin etiqueta form', `<section><div id="g"><input placeholder="Tu nombre" id="n"><input placeholder="Tu teléfono" id="t"><button onclick="document.getElementById('q').textContent='Recibido, gracias'">Quiero que me llamen</button></div><p id="q"></p></section>`, 'SE PIERDE', [/no envía nada/]],
  ['por pasos', `<section><form id="f"><div id="a"><input name="nombre" placeholder="Nombre"><button type="button" onclick="a.style.display='none';b.style.display='block'">Siguiente</button></div><div id="b" style="display:none"><input type="tel" name="tel" placeholder="Teléfono"><button>Terminar</button></div>${priv}</form><p id="r"></p></section><script>f.onsubmit=async(e)=>{e.preventDefault();const x=await fetch('/api',{method:'POST',body:new FormData(f)});r.textContent=x.ok?'Listo, te llamamos':'No se pudo enviar, inténtalo de nuevo'}</script>`, 'BIEN', [/tu propio sitio/], [/^FALLA/m]],
  ['casilla ya marcada', F(buenEnvio, trampa + '<label><input type="checkbox" checked name="promos"> Quiero promociones</label>'), 'SE PIERDE', [/casilla ya marcada/]],
  ['formulario ajeno', '<iframe src="https://form.typeform.com/to/abc" style="width:600px;height:400px"></iframe>', 'SIN PROBAR', [/typeform/]],
  ['formulario escondido', `<div style="display:none">${F(buenEnvio)}</div>${WA}`, 'SIN PROBAR', [/solo sale al tocar algo/]],
  ['buscador y calculadora no son contacto', `<form role="search"><input name="q"><button>Buscar</button></form><div><input type="number" value="3"><button>Calcular</button></div>${WA}`, 'BIEN', [], [/Formulario/]],
  ['WhatsApp de ejemplo', '<a href="https://wa.me/584140000000">Pedir</a>', 'SE PIERDE', [/parece de ejemplo/]],
  ['WhatsApp sin país', '<a href="https://wa.me/04143216598">Pedir</a>', 'SE PIERDE', [/código del país/]],
  ['botón a una parte que no existe', `<a href="#reservar">Reservar mi mesa</a>${WA}`, 'SE PIERDE', [/Reservar mi mesa.*no existe/]],
  ['página que no existe', `<a href="/no-esta">Ver el menú</a>${WA}`, 'SE PIERDE', [/Ver el menú.*no existe/]],
  ['correo y teléfono de ejemplo', '<a href="mailto:info@tudominio.com">Correo</a><a href="tel:123">Llamar</a>', 'SE PIERDE', [/info@tudominio\.com/, /teléfono «123»/]],
  ['enlaces buenos', `<nav><a href="#precios">Precios</a><a href="/privacidad">Privacidad</a><a href="tel:+56223456789">Llamar</a><a href="mailto:hola@panaderia.cl">Correo</a></nav><h2 id="precios">Precios</h2>${WA}`, 'BIEN', [/56987654321/], [/^FALLA/m, /^AVISO/m]],
  ['clave de correo a la vista', `${WA}<script>const k='${K('re_', 'Ab3dE6gH_' + letras.slice(0, 24))}'</script>`, 'SE PIERDE', [/Clave a la vista \(Resend/]],
  ['clave en un archivo aparte', `${WA}<script src="/app.js"></script>`, 'SE PIERDE', [/Clave a la vista \(Stripe/]],
  ['clave maestra de la base', `${WA}<script>const s='${['eyJhbGciOiJIUzI1NiJ9', Buffer.from('{"iss":"supabase","role":"service_role"}').toString('base64url'), 'firmafirmafirma'].join('.')}'</script>`, 'SE PIERDE', [/toda la base de datos/]],
  ['claves públicas, que son normales', `${WA}<script>const p='${K('pk_live_', letras)}',s='${['eyJhbGciOiJIUzI1NiJ9', Buffer.from('{"iss":"supabase","role":"anon"}').toString('base64url'), 'firmafirmafirma'].join('.')}'</script><div class="sk-loading-circle-de-espera-muy-largo-abcdef"></div>`, 'BIEN', [], [/Clave a la vista/]],
];
const lote = async (l, n, f) => { const q = [...l]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await f(q.shift()); })); };
async function contacto() {
  const C = require(path.join(H, 'contacto.cjs')), { pw } = require(path.join(H, 'equipo.cjs')), b = pw ? await pw.chromium.launch() : null, escapes = [], abiertos = [];
  const s = http.createServer((q, r) => { if (q.method === 'OPTIONS') { r.writeHead(/^\/api/.test(q.url) ? 204 : 404).end(); return; } if (q.method !== 'GET' && q.method !== 'HEAD') { escapes.push(`${q.method} ${q.url}`); r.writeHead(200).end('{}'); return; } if (/PRUEBALUPA/i.test(q.url)) escapes.push(q.url); const u = q.url.split('?')[0], m = u.match(/^\/caso\/(\d+)/);
    if (m) r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(`<!doctype html><html lang="es"><title>x</title><body>${CASOS[m[1]][1]}</body></html>`); else if (u === '/app.js') r.writeHead(200, { 'content-type': 'text/javascript' }).end(`window.k='${K('sk_li', 've_' + letras)}'`); else if (u === '/privacidad') r.writeHead(200).end('ok'); else r.writeHead(404).end(); });
  s.on('upgrade', (q, k) => { const c = require('crypto').createHash('sha1').update(q.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64'); k.write(`HTTP/1.1 101 x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${c}\r\n\r\n`); k.on('data', (d) => { if ((d[0] & 15) === 1) escapes.push('mensaje por websocket'); }); k.on('error', () => {}); abiertos.push(k); });
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok)); const base = `http://127.0.0.1:${s.address().port}`;
  await lote(CASOS.map((c, i) => [c, i]), 10, async ([[n, , sello, si = [], no = []], i]) => {
    let r; try { r = await C.revisa(`${base}/caso/${i}`, { b }); } catch (e) { ver(n, false, e.message); return; } const t = r.notas.map((x) => x.join(' ')).join('\n'), todo = `${r.sello}\n${t}`.replace(/\n/g, '\n   ');
    ver(n, r.sello === sello && si.every((x) => x.test(t)) && !no.some((x) => x.test(t)), `esperaba ${sello}; salió: ${todo}`); ver(`${n}: no escribe claves enteras`, !t.includes(letras.slice(0, 20)), todo); });
  ver('ningún envío se escapó del navegador', !escapes.length, escapes.join(' · ')); abiertos.forEach((k) => k.destroy()); s.closeAllConnections(); s.close();
  const f = path.join(tmp, 'a.html'); fs.writeFileSync(f, `<body>${F(buenEnvio, trampa)}${WA}</body>`); fs.writeFileSync(path.join(tmp, 'privacidad'), 'x'); const r = await C.revisa(f, { b }); if (b) await b.close(); ver('un archivo suelto también se prueba', r.sello === 'SIN PROBAR' && /no encuentro quien reciba/.test(r.notas.join()), JSON.stringify(r));
}
const { spawn } = require('child_process');
const corre = (h, ...a) => correCon(process.env, h, ...a);
const correCon = (env, h, ...a) => new Promise((ok) => { const p = spawn(process.execPath, [path.join(H, h), ...a.map(String)], { env, cwd: tmp }); let t = ''; p.stdout.on('data', (d) => { t += d; }); p.stderr.on('data', (d) => { t += d; }); p.on('close', (code) => ok({ code, t })); });
// Una foto con ruido pesa como una de verdad: se dibuja en el navegador
async function foto(ancho, alto, tipo) { const E = require(path.join(H, 'equipo.cjs')), n = await E.abre(), h = await n.hoja(); const d = await E.corre(h, (w, a, t) => { const c = document.createElement('canvas'); c.width = w; c.height = a; const x = c.getContext('2d'), i = x.createImageData(w, a); for (let k = 0; k < i.data.length; k += 4) { const v = 120 + 90 * Math.sin(k / 9000) + Math.random() * 45; i.data[k] = v; i.data[k + 1] = v * 0.8; i.data[k + 2] = v * 0.6; i.data[k + 3] = 255; } x.putImageData(i, 0, 0); return c.toDataURL(t, 0.92); }, ancho, alto, tipo); await n.cierra(); return Buffer.from(d.split(',')[1], 'base64'); }
async function velocidad() {
  const d = path.join(tmp, 'v'); fs.mkdirSync(d); fs.writeFileSync(path.join(d, 'foto.jpg'), await foto(2400, 1600, 'image/jpeg')); const kb = Math.round(fs.statSync(path.join(d, 'foto.jpg')).size / 1000);
  const pagina = (f, x) => `<!doctype html><html lang="es"><title>x</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;font-family:Georgia}img{width:100%;height:auto;display:block}</style><h1>Pan recién hecho</h1><img src="${f}" ${x} alt="pan"><p>Texto</p></html>`;
  fs.writeFileSync(path.join(d, 'lenta.html'), pagina('foto.jpg', ''));
  const a = await corre('velocidad.cjs', path.join(d, 'lenta.html'), path.join(d, 'cap')); ver(`foto de ${kb} KB: LENTA y dice cuál`, a.code === 2 && /^LENTA/.test(a.t) && /«foto\.jpg» pesa .* pásala a WebP/.test(a.t), a.t);
  const c = await corre('aligerar.cjs', d, 780); ver('aligerar: crea el WebP y deja el original', fs.existsSync(path.join(d, 'foto.webp')) && fs.existsSync(path.join(d, 'foto.jpg')) && /width="780" height="520"/.test(c.t), c.t);
  const e = await corre('aligerar.cjs', d, 780); ver('aligerar: no pisa lo que ya estaba', /ya estaba/.test(e.t), e.t);
  fs.writeFileSync(path.join(d, 'rapida.html'), pagina('foto.webp', 'width="780" height="520"')); const r = await corre('velocidad.cjs', path.join(d, 'rapida.html'), path.join(d, 'cap')); ver('la misma página con el WebP: RÁPIDA', r.code === 0 && /^RÁPIDA/.test(r.t) && !/foto\.webp» pesa/.test(r.t), r.t);
  fs.writeFileSync(path.join(d, 'sin.html'), '<h1>Hola</h1>'); const z = await corre('velocidad.cjs', path.join(d, 'sin.html')); ver('sin viewport no da una medida falsa', /^SIN MEDIR/.test(z.t) && /viewport/.test(z.t), z.t);
  ver('deja un sello por medida', fs.readFileSync(path.join(d, 'cap/velocidad.txt'), 'utf8').trim().split('\n').length === 2);
}
async function resultados() {
  for (const [a, re] of [[[40, 2], /POCAS VISITAS/], [[300, 9], /HAY DATOS/], [[10, 0, 10, 6], /menos de 100 visitas/], [[300, 9, 310, 25], /MEJORÓ/], [[310, 25, 300, 9], /EMPEORÓ/], [[300, 9, 310, 12], /TODAVÍA NO SE SABE/], [[300, 9, 300, 9], /cambio más grande/], [[50, 0, 60, 0], /TODAVÍA NO SE SABE/], [[5, 9], /^Uso/], [['a', 1], /^Uso/]]) { const r = await corre('resultados.cjs', ...a); ver(`resultados ${a.join(' ')}`, re.test(r.t) && !/NaN|Infinity/.test(r.t), r.t); }
}
// El candado de antes de publicar, con una landing terminada de mentira
async function candado() {
  const d = path.join(tmp, 'c'), L = path.join(d, 'landing'), pag = path.join(d, 'index.html'), url = require('url').pathToFileURL(pag).href, pon = (f, t) => { const x = path.join(d, f); fs.mkdirSync(path.dirname(x), { recursive: true }); fs.writeFileSync(x, t); };
  const estado = (extra = '') => pon('landing/estado.md', `Página: index.html\n- [x] 1 Mensaje aprobado · hoy · dijo: «sí»\n- [x] 2 Maqueta elegida · hoy · dijo: «la 1»\n${extra}`), sellos = (c, v) => { pon('landing/capturas/alto.txt', `CABE ${url}\n`); if (c) pon('landing/capturas/contacto.txt', `${c} ${url}\n`); if (v) pon('landing/capturas/velocidad.txt', `${v} ${url}\n`); };
  pon('index.html', '<h1>Pan</h1>'); pon('paginas-legales/0-resumen.md', 'x'); pon('landing/03-material.md', 'x'); pon('landing/hoja-etapa-3b.md', 'Veredicto: PASA\nD-08'); pon('landing/hoja-etapa-6.md', 'Veredicto: PASA'); pon('landing/01-ficha.md', ['1', '3', '5', '5b', '9'].map((n) => `| ${n} | p | r | o |`).join('\n') + '\n## Estilo y referencias\n| 1 | a |\n| 2 | b |\n| 3 | c |\n'); estado();
  const va = async (que, code, re) => { const r = await corre('paso.cjs', L, 7); ver(`candado: ${que}`, r.code === code && re.test(r.t), r.t); };
  sellos(); await va('pide probar el contacto', 2, /Falta probar los formularios/); await va('pide medir la velocidad', 2, /Falta medir la velocidad/);
  sellos('BIEN', 'RÁPIDA 1,9 s'); await va('todo bien, pasa', 0, /PUEDES PASAR/); sellos('SE PIERDE', 'RÁPIDA 1,9 s'); await va('frena si se pierden clientes', 2, /Se pierden clientes/);
  sellos('SIN PROBAR', 'SIN MEDIR'); await va('sin herramientas no frena, pero avisa', 0, /llene una vez[\s\S]*con datos y no con wifi/); sellos('BIEN', 'LENTA 3,8 s'); await va('frena si es lenta', 2, /Tarda 3,8 s/);
  estado('- [ ] Lenta, aceptada · hoy · dijo: «»'); await va('lenta sin sus palabras no pasa', 2, /Tarda 3,8 s/); estado('- [x] Lenta, aceptada · hoy · dijo: «así está bien, publícala»'); await va('lenta, con su sí, pasa', 0, /PUEDES PASAR/);
  pon('otro.js', `const k='${K('xkeysib-', 'a1b2c3d4'.repeat(8))}'`); await va('una clave en cualquier archivo frena', 2, /otro\.js tiene una clave escrita/); fs.rmSync(path.join(d, 'otro.js'));
  const futuro = new Date(Date.now() + 60000); fs.utimesSync(pag, futuro, futuro); await va('si la página cambió, se prueba otra vez', 2, /cambió después de probar el contacto[\s\S]*cambió después de medir su velocidad/);
}
// La prueba real, contra un servidor de este equipo: sale un solo mensaje, con su código, y un fallo no se da por bueno
async function real() {
  for (const [que, estado, re] of [['el servidor acepta', 200, /Enviado con el código \d{4}/], ['el servidor falla', 500, /^FALLA.*respondió 500/]]) {
    const llegan = [], s = http.createServer((q, r) => { if (q.method === 'POST') { let t = ''; q.on('data', (d) => { t += d; }); q.on('end', () => { llegan.push(t); r.writeHead(estado, { 'content-type': 'application/json' }).end('{}'); }); } else r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(`<body>${F(buenEnvio, trampa)}</body>`); });
    await new Promise((ok) => s.listen(0, '127.0.0.1', ok)); const u = `http://127.0.0.1:${s.address().port}/`, r = await corre('contacto.cjs', u, '--enviar', '--correo=duena@panaderia.cl');
    ver(`prueba real, ${que}: sale uno solo y se entiende`, llegan.length === 1 && re.test(r.t) && /duena@panaderia\.cl/.test(llegan[0]) && /PRUEBALUPA \d{4}/.test(llegan[0]) && /"web":""/.test(llegan[0]), `${r.t} ${JSON.stringify(llegan)}`);
    if (estado === 200) { const x = await corre('contacto.cjs', u, '--enviar'); ver('prueba real, sin correo no envía', llegan.length === 1 && /pide/.test(x.t), x.t); } s.closeAllConnections(); s.close();
  }
}
// Modo protegido (Codex): ni navegador ni servidor. No se cae, mira lo que puede y no da por bueno lo demás
async function protegido() {
  const d = path.join(tmp, 'p'); fs.mkdirSync(d); const no = path.join(d, 'no.cjs'); fs.writeFileSync(no, `require('net').Server.prototype.listen=function(){process.nextTick(()=>this.emit('error',Object.assign(new Error('listen EPERM'),{code:'EPERM'})));return this}`);
  const E = require(path.join(H, 'equipo.cjs')), sin = { ...process.env, NODE_PATH: '', PLAYWRIGHT: '', NAVEGADOR: '', NODE_OPTIONS: `--require "${no}"` }, con = { ...process.env, NODE_OPTIONS: `--require "${no}"` };
  fs.writeFileSync(path.join(d, 'privacidad.html'), 'x'); fs.writeFileSync(path.join(d, 'app.js'), `const k='${K('sk_li', 've_' + letras)}'`);
  fs.writeFileSync(path.join(d, 'index.html'), `<body><a href="/privacidad">Privacidad</a><a href="/nada.html">Menú</a><a href="#x">Precios</a>${WA}${F(buenEnvio)}<script src="/app.js"></script></body>`); fs.writeFileSync(path.join(d, 'buena.html'), `<body><h1>Pan recién hecho todos los días en tu barrio, desde las siete de la mañana</h1><a href="/privacidad">Privacidad</a>${WA}</body>`);
  fs.writeFileSync(path.join(d, 'muda.html'), `<body>${WA}${F("r.textContent='¡Gracias!'")}</body>`); fs.writeFileSync(path.join(d, 'ajena.html'), `<body>${WA}${F("enviar(f)")}<script src="https://codigo.invalid/x.js"></script></body>`);
  for (const [n, env] of [['sin navegador ni servidor', sin], ['con navegador, sin servidor', con]]) {
    const r = await correCon(env, 'contacto.cjs', path.join(d, 'index.html')); ver(`${n}: halla lo que puede`, /^SE PIERDE/.test(r.t) && /nada\.html/.test(r.t) && /#x/.test(r.t) && /Stripe/.test(r.t) && /no lo pude probar/.test(r.t) && !/«Privacidad»/.test(r.t) && !r.t.includes(letras.slice(0, 20)), r.t);
    if (env === sin) { const c = await correCon(env, 'revisar.cjs', path.join(d, 'index.html')); ver(`${n}: la revisión corta corre y dice qué falta`, /^Revisión corta/.test(c.t) && /Stripe/.test(c.t) && /Quedó sin medir/.test(c.t) && c.code === 2, c.t); }
    const b = await correCon(env, 'contacto.cjs', path.join(d, 'buena.html')); ver(`${n}: no acusa a una buena`, /^BIEN/.test(b.t) && !/FALLA/.test(b.t), b.t);
    const m = await correCon(env, 'contacto.cjs', path.join(d, 'muda.html')); ver(`${n}: ve que un formulario no tiene cómo enviar`, /^SE PIERDE/.test(m.t) && /no tiene cómo enviar/.test(m.t), m.t);
    const x = await correCon(env, 'contacto.cjs', path.join(d, 'ajena.html')); ver(`${n}: si falta código por leer, no acusa`, /^SIN PROBAR/.test(x.t) && !/FALLA/.test(x.t), x.t);
    const v = await correCon(env, 'velocidad.cjs', path.join(d, 'buena.html')); ver(`${n}: velocidad SIN MEDIR`, /^SIN MEDIR/.test(v.t) && v.code === 0, v.t);
  }
}
const PARTES = { contacto, velocidad, resultados, candado, real, protegido };
(async () => { const nav = await require(path.join(H, 'equipo.cjs')).abre(); if (!nav) { console.log('Estas pruebas piden Playwright, Chrome o Edge'); process.exit(1); } await nav.cierra();
  for (const [n, f] of Object.entries(PARTES)) if (!solo || solo === n) { const t = Date.now(); await f(); console.log(`${n}: ${((Date.now() - t) / 1000).toFixed(0)} s`); } fs.rmSync(tmp, { recursive: true, force: true }); console.log(`${bien} bien · ${mal} mal`); process.exit(mal ? 2 : 0); })();
