// Con qué navegador cuenta el equipo. Lo usan contacto.cjs, velocidad.cjs, aligerar.cjs y mirar.cjs; no se corre solo.
// Playwright si está; si no, el Chrome o Edge que ya tenga (ahí pide Node 22 o más). No instala nada.
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), zlib = require('zlib'), { spawn } = require('child_process'), { fileURLToPath, pathToFileURL } = require('url');

let pw; for (const r of ['playwright', process.env.PLAYWRIGHT, path.join(process.cwd(), 'node_modules/playwright')]) { try { if (r) { pw = require(r); break; } } catch {} }
const W = [process.env['ProgramFiles'], process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA].filter(Boolean).flatMap((d) => ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'].map((x) => path.join(d, x)));
const NAV = [process.env.NAVEGADOR, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', ...['Google Chrome', 'Microsoft Edge'].map((x) => path.join(os.homedir(), `Applications/${x}.app/Contents/MacOS/${x}`)), '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium', ...W].find((x) => x && fs.existsSync(x));

// Una dirección o un archivo del equipo, siempre como dirección
const direccion = (u) => /^(https?|file):/.test(u) ? u : pathToFileURL(path.resolve(u)).href;
// Para escribirla o guardarla: sin lo que va después de «?», que puede traer una clave
const limpia = (u) => { try { const x = new URL(direccion(u)); x.search = x.hash = x.username = x.password = ''; return x.href; } catch { return u; } };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// Un archivo se sirve como en internet: así corren sus envíos y se le puede poner red lenta. Solo lo ve este equipo.
const TIPOS = { html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif', woff2: 'font/woff2', woff: 'font/woff', mp4: 'video/mp4', ico: 'image/x-icon', txt: 'text/plain', xml: 'text/xml' };
async function servir(url) {
  if (!url.startsWith('file:')) return { url, cierra() {} };
  const archivo = fileURLToPath(url.replace(/[?#].*$/, '')), sube = /["'(]\.\.\//.test(fs.readFileSync(archivo, 'utf8')), raiz = path.resolve(path.dirname(archivo), sube ? '..' : '.');
  const s = http.createServer((q, r) => {
    let f; try { f = path.join(raiz, decodeURIComponent(new URL(q.url, 'http://x').pathname)); } catch { r.writeHead(400).end(); return; }
    if ((f !== raiz && !f.startsWith(raiz + path.sep)) || path.basename(f).startsWith('.')) { r.writeHead(404).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';   // casi todos los alojamientos abren /privacidad con privacidad.html
    if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
    const x = path.extname(f).slice(1).toLowerCase(), cabeza = { 'content-type': TIPOS[x] || 'application/octet-stream' }; let cuerpo = fs.readFileSync(f);
    if (/^(html?|css|m?js|json|svg|txt|xml)$/.test(x)) { cuerpo = zlib.gzipSync(cuerpo); cabeza['content-encoding'] = 'gzip'; }   // los alojamientos comprimen el texto
    r.writeHead(200, cabeza).end(cuerpo);
  });
  await new Promise((ok, no) => { s.on('error', no); s.listen(0, '127.0.0.1', ok); });
  const ruta = path.relative(raiz, archivo).split(path.sep).map(encodeURIComponent).join('/');
  return { url: `http://127.0.0.1:${s.address().port}/${ruta}`, cierra() { s.closeAllConnections && s.closeAllConnections(); s.close(); } };
}

// Abre un navegador que reparte hojas en blanco: { pide(orden, datos), oye(aviso, función), cierra() }. Devuelve null si el equipo no puede.
async function abre(prestado) {
  let b = prestado;
  if (!b && pw) try { b = await pw.chromium.launch(); } catch {}
  if (b) return {
    async hoja() { const c = await b.newContext({ locale: 'es', serviceWorkers: 'block' }), p = await c.newPage(), s = await c.newCDPSession(p); return { pide: (o, d) => s.send(o, d), oye: (a, f) => s.on(a, f), cierra: () => c.close().catch(() => {}) }; },
    async cierra() { if (!prestado) await Promise.race([b.close(), espera(3000)]); } };
  if (!NAV || typeof WebSocket === 'undefined') return null;
  let perfil; try { perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'lupa-')); } catch { return null; }
  const c = spawn(NAV, ['--headless=new', '--disable-gpu', '--no-first-run', '--lang=es', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, ...(process.getuid && process.getuid() === 0 ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const mata = async () => { c.kill(); await espera(300); fs.rm(perfil, { recursive: true, force: true, maxRetries: 3 }, () => {}); };
  const puerto = await new Promise((ok) => { let s = ''; const t = setTimeout(() => ok(null), 15000); c.on('error', () => ok(null)); c.on('exit', () => ok(null)); c.stderr.on('data', (d) => { s += d; const m = s.match(/ws:\/\/127\.0\.0\.1:(\d+)/); if (m) { clearTimeout(t); ok(m[1]); } }); });
  if (!puerto) { await mata(); return null; }
  const base = `http://127.0.0.1:${puerto}/json`;
  return {
    async hoja() {
      const h = await (await fetch(`${base}/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(h.webSocketDebuggerUrl), dudas = new Map(), oyen = {}; let n = 0;
      await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
      ws.onmessage = (e) => { const m = JSON.parse(e.data), d = dudas.get(m.id); if (d) { dudas.delete(m.id); m.error ? d.no(new Error(m.error.message)) : d.ok(m.result); } else (oyen[m.method] || []).forEach((f) => f(m.params)); };
      ws.onclose = () => { for (const d of dudas.values()) d.no(new Error('se cerró la hoja')); };
      return { pide: (method, params = {}) => new Promise((ok, no) => { dudas.set(++n, { ok, no }); ws.send(JSON.stringify({ id: n, method, params })); }), oye: (a, f) => (oyen[a] = oyen[a] || []).push(f),
        cierra: async () => { ws.close(); await fetch(`${base}/close/${h.id}`).catch(() => {}); } };
    },
    cierra: mata };
}
// Corre una función dentro de la página y trae lo que devuelve
const corre = async (h, f, ...datos) => { const r = await h.pide('Runtime.evaluate', { expression: `(${f})(...${JSON.stringify(datos)})`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text); return r.result.value; };
// Va a una dirección y espera a que cargue, con tope
const ir = async (h, url, tope = 30000) => { let listo; const carga = new Promise((r) => { listo = r; }); h.oye('Page.loadEventFired', () => listo()); await h.pide('Page.enable'); const r = await h.pide('Page.navigate', { url }); if (r.errorText) throw new Error(`no abrió: ${r.errorText}`); let reloj; await Promise.race([carga, new Promise((r) => { reloj = setTimeout(r, tope); })]); clearTimeout(reloj); };

module.exports = { pw, NAV, direccion, limpia, espera, servir, abre, corre, ir };
