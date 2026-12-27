// ¿Cabe entero cada mensaje? Mide lo alto, no lo ancho. Lo usan mirar.cjs y revisar.cjs; no se corre solo.
// El defecto: al bajar se corta arriba y al subir se corta abajo, porque el mensaje con su imagen mide más que la pantalla.
// Una laptop de 768 px deja unos 650 a la página: el resto lo ocupan el navegador y la barra del sistema.
// No mide preguntas frecuentes, formularios, tablas ni textos largos: ahí bajar es normal.
const LAPTOP = [1366, 650];

// Corre dentro de la página, por eso no usa nada de afuera
async function medir() {
  const H = innerHeight, W = innerWidth, laptop = W >= 1000, espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const ir = async (y, ms) => { scrollTo({ top: y, behavior: 'instant' }); await espera(ms); }, total = () => document.documentElement.scrollHeight;
  for (let y = 0, i = 0; y < total() && i < 60; y += H * 0.8, i++) await ir(y, 60);   // que aparezca lo que entra al bajar
  const corto = (t) => (t || '').trim().replace(/\s+/g, ' ').slice(0, 45), est = (e) => getComputedStyle(e);
  const ve = (e) => { const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; for (let a = e; a; a = a.parentElement) { const s = est(a); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; } return true; };
  const todo = [...document.body.querySelectorAll('*')], fuera = 'footer,nav,dialog,details,[role=dialog],[aria-hidden=true]';

  // Lo que se queda pegado arriba o abajo le quita sitio a la página
  await ir(Math.min(H * 1.5, (total() - H) / 2), 350);
  let barra = 0, pie = 0;
  for (const e of todo) { const s = est(e); if (!/fixed|sticky/.test(s.position) || !ve(e)) continue; const r = e.getBoundingClientRect(); if (r.width < W * 0.6 || r.height > H * 0.3) continue; if (r.top <= 24 && r.bottom > 0) barra = Math.max(barra, r.bottom); else if (r.bottom >= H - 24 && r.top < H) pie = Math.max(pie, H - r.top); }
  const libre = Math.round(H - barra - pie), malos = [], nota = (nivel, t, alto, porque) => { if (!malos.some((m) => m.t === t)) malos.push({ nivel, t, alto: Math.round(alto), sobra: Math.round(alto - libre), porque }); };
  await ir(0, 350);

  // Caja de lo que se ve de verdad: descuenta lo que recorta el marco
  const caja = (e) => { const r = e.getBoundingClientRect(); let a = r.top, b = r.bottom; for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/hidden|clip/.test(est(p).overflowY)) { const m = p.getBoundingClientRect(); a = Math.max(a, m.top); b = Math.min(b, m.bottom); } return { a: a + scrollY, b: Math.max(a, b) + scrollY, i: r.left, d: r.right, w: r.width, h: Math.max(0, b - a) }; };
  const une = (l) => l.length ? { a: Math.min(...l.map((c) => c.a)), b: Math.max(...l.map((c) => c.b)) } : null;
  const VISUAL = 'img,video,canvas,svg,iframe', pegado = (c) => Math.abs(c.h - H) <= 4;   // lo que mide justo la pantalla ya se adapta
  const pinta = (e) => { const s = est(e); return s.backgroundImage !== 'none' || !/rgba\(.*, 0\)|transparent/.test(s.backgroundColor) || parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== 'none'; };
  const desliza = (e, S) => { for (let a = e; a && a !== S; a = a.parentElement) if (/auto|scroll/.test(est(a).overflowY) && a.scrollHeight > a.clientHeight + 4) return true; return false; };
  const fondo = (e, S) => { const z = S.getBoundingClientRect(); for (let a = e; a && a !== S; a = a.parentElement) { const p = est(a).position, r = a.getBoundingClientRect(); if (p === 'fixed' || (p === 'absolute' && r.width >= z.width * 0.95 && r.height >= z.height * 0.9)) return true; } return false; };
  // Contenido real de una columna: textos, imágenes y recuadros pintados; no el aire que la estira
  const dentro = (e, S, l = []) => {
    if (!ve(e) || fondo(e, S)) return l; const c = caja(e);
    if (e.matches(VISUAL)) { if (!pegado(c)) l.push(c); return l; }
    if (pinta(e) && !pegado(c) && c.h < S.getBoundingClientRect().height * 0.98) { l.push(c); return l; }
    for (const n of e.childNodes) { if (n.nodeType === 1) dentro(n, S, l); else if (n.nodeType === 3 && n.textContent.trim()) { const r = document.createRange(); r.selectNodeContents(n); const x = r.getBoundingClientRect(); if (x.height) l.push({ a: x.top + scrollY, b: x.bottom + scrollY }); } }
    return l;
  };
  const deLeer = (e) => !!e.querySelector('form,table,details') || e.matches('form,table,details') || e.querySelectorAll('[aria-expanded]').length > 2 || (e.innerText || '').length > 700;

  if (laptop) {
    // Un h3 solo cuenta si su sección no tiene un título mayor
    const cab = [...document.querySelectorAll('h1,h2,h3')].filter((h) => ve(h) && !h.closest(fuera) && (h.tagName !== 'H3' || (h.closest('section') && !h.closest('section').querySelector('h1,h2') && h.closest('section').querySelector('h3') === h)));
    for (const h of cab) {
      let S = h; while (S.parentElement && !/^(BODY|MAIN)$/.test(S.parentElement.tagName) && !(S !== h && S.matches('section,header')) && !cab.some((o) => o !== h && S.parentElement.contains(o))) S = S.parentElement;
      if (S === h) continue; const t = corto(h.textContent), ch = caja(h);
      // 1. Título a un lado y su escena al otro
      let lado = null;
      for (let a = h; a !== S && !lado; a = a.parentElement) { const ca = caja(a); for (const b of a.parentElement.children) { if (b === a || !ve(b) || fondo(b, S)) continue; const c = caja(b), junto = Math.min(ca.b, c.b) - Math.max(ca.a, c.a); if (junto >= Math.min(ca.h, c.h) * 0.3 && (c.i >= ca.d - 8 || c.d <= ca.i + 8) && c.w >= W * 0.2 && c.h >= H * 0.25) { lado = [a, b]; break; } } }
      let u = null, porque = '', escena = true;
      if (lado) { const l = lado.filter((e) => !deLeer(e) && !desliza(e, S)); u = une(l.flatMap((e) => dentro(e, S))); escena = l.length === 2; porque = l.length === 2 ? 'el título y lo que va a su lado' : 'lo que va junto al título'; }
      else {
        // 2. Título arriba y su imagen debajo (o al revés), con su botón si está cerca
        const v = [...S.querySelectorAll(VISUAL)].filter((e) => ve(e) && !fondo(e, S) && !desliza(e, S)).map(caja).filter((c) => c.w * c.h >= W * H * 0.1 && !pegado(c)).map((c) => [c, c.a >= ch.b ? c.a - ch.b : Math.max(0, ch.a - c.b)]).sort((x, y) => x[1] - y[1])[0];
        if (v && v[1] < 400) { u = une([ch, v[0]]); porque = 'el título con su imagen'; }
        else {
          // 3. Título y una escena hecha con recuadros (un chat, un teléfono, una ficha)
          const e = [...S.querySelectorAll('div,figure,article,ul,li')].find((x) => { if (x.contains(h) || !ve(x) || !pinta(x) || fondo(x, S) || deLeer(x) || desliza(x, S)) return false; const c = caja(x); return c.h >= H * 0.5 && c.w >= W * 0.18 && !pegado(c) && c.a >= ch.b - 8 && c.a - ch.b < 400; });
          if (e) { const c = caja(e); if (c.h > libre + 8 && e.querySelectorAll('li').length < 5) nota('FALLA', t, c.h, 'el recuadro que va debajo del título'); else if (c.b - ch.a > libre + 8) nota('AVISO', t, c.b - ch.a, 'el título con el recuadro de abajo'); }
        }
      }
      if (u) {
        const boton = [...S.querySelectorAll('a,button')].find((x) => ve(x) && pinta(x) && x.getBoundingClientRect().height >= 36 && !x.closest('nav')); if (boton) { const c = caja(boton); if (c.a - u.b < 160 && u.a - c.b < 160) { const n = une([u, c]); if (n.b - n.a > u.b - u.a) porque += ' y su botón'; u = n; } }
        if (u.b - u.a > libre + 8) nota('FALLA', t, u.b - u.a, porque); else if (h.tagName === 'H1' && u.b > H + 8 && u.a < H) malos.push({ nivel: 'AVISO', t, alto: Math.round(u.b), sobra: Math.round(u.b - H), abrir: true });
        // Cabe, pero solo si se para en el punto exacto: el aire de arriba lo empuja fuera
        else if (escena && h.tagName !== 'H1' && u.b - caja(S).a > H - pie + 8) { const s = u.b - caja(S).a - (H - pie); malos.push({ nivel: 'AVISO', t, alto: Math.round(u.b - u.a), sobra: Math.round(s), justo: true }); }
      }
    }
    // 4. Una imagen que ella sola no cabe, tenga título o no
    for (const e of document.body.querySelectorAll(VISUAL)) { if (!ve(e) || e.closest(fuera)) continue; const S = e.closest('section') || document.body, c = caja(e); if (c.w * c.h < W * H * 0.1 || pegado(c) || c.h <= libre + 8 || fondo(e, S) || desliza(e, S)) continue; nota('FALLA', corto((S !== document.body && S.querySelector('h1,h2,h3') || {}).textContent) || corto(e.getAttribute('alt')) || 'imagen sin título', c.h, 'la imagen sola'); }
  }
  // En cualquier pantalla: una escena que se queda fija y es más alta que la pantalla nunca se ve entera
  for (const e of todo) { const s = est(e); if (s.position !== 'sticky' || s.top === 'auto' || !ve(e) || !e.parentElement) continue; const r = e.getBoundingClientRect(); if (r.height >= H * 0.5 && r.height + parseFloat(s.top) > H + 8 && e.parentElement.getBoundingClientRect().height > r.height + 100) nota('FALLA', corto((e.querySelector('h1,h2,h3') || e).textContent) || 'escena fija', r.height, 'la escena que se queda fija al bajar'); }
  // Renglones partidos por arriba o por abajo dentro de su recuadro (dos miradas: lo que se mueve no cuenta)
  const partidos = () => { const l = new Map(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!n.textContent.trim() || !e || e.closest('script,style,noscript,[aria-hidden=true]')) continue; let m = e; while (m && m !== document.body && !/hidden|clip|auto|scroll/.test(est(m).overflowY)) m = m.parentElement; if (!m || m === document.body || m === document.documentElement || /auto|scroll/.test(est(m).overflowY) || !ve(e)) continue;
      const z = m.getBoundingClientRect(); if (z.height < 20) continue; const r = document.createRange(); r.selectNodeContents(n); for (const c of r.getClientRects()) if (c.width > 2 && c.right > z.left && c.left < z.right && ((c.top < z.bottom - 3 && c.bottom > z.bottom + c.height * 0.35) || (c.bottom > z.top + 3 && c.top < z.top - c.height * 0.35))) l.set(corto(n.textContent), Math.round(c.top - z.top)); }
    return l; };
  const p1 = partidos(); let cortados = []; if (p1.size) { await espera(500); const p2 = partidos(); cortados = [...p1].filter(([k, v]) => p2.get(k) === v).map(([k]) => k); }
  return { H, libre, barra: Math.round(barra + pie), malos, cortados };
}

// Lo medido, en frases: [nivel, texto]
const frases = (r) => [
  ...r.malos.map((m) => [m.nivel, m.abrir ? `al abrir, «${m.t}» se corta abajo por ${m.sobra} px: sube o achica su imagen` : m.justo ? `«${m.t}» solo se ve entero si se para en el punto exacto: quita unos ${m.sobra} px de aire arriba o de su imagen` : `«${m.t}» no cabe entero: ${m.porque} mide ${m.alto} px y hay ${r.libre} libres${r.barra ? ` (la barra fija ocupa ${r.barra})` : ''}. Sobran ${m.sobra} px`]),
  ...(r.cortados.length ? [['FALLA', `renglones cortados por arriba o por abajo: ${r.cortados.slice(0, 5).join(' | ')}`]] : [])];
// Con el Chrome o Edge del equipo, sin instalar nada. Pide Node 22 o más; si no se puede, devuelve null
async function conNavegador(nav, url) {
  if (typeof WebSocket === 'undefined') return null;
  const fs = require('fs'), path = require('path'), { spawn } = require('child_process'), perfil = fs.mkdtempSync(path.join(require('os').tmpdir(), 'alto-'));
  const c = spawn(nav, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, ...(process.getuid && process.getuid() === 0 ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  let ws, reloj; const cierra = () => { clearTimeout(reloj); try { ws && ws.close(); } catch {} c.kill(); setTimeout(() => fs.rm(perfil, { recursive: true, force: true, maxRetries: 3 }, () => {}), 300); };
  const trabajo = async () => {
    const puerto = await new Promise((ok, no) => { let s = ''; c.on('error', no); c.on('exit', () => no(new Error('se cerró'))); c.stderr.on('data', (d) => { s += d; const m = s.match(/ws:\/\/127\.0\.0\.1:(\d+)/); if (m) ok(m[1]); }); });
    const hoja = (await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json()).find((x) => x.type === 'page');
    ws = new WebSocket(hoja.webSocketDebuggerUrl); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
    let n = 0; const espera = new Map(); let cargo; const lista = new Promise((r) => { cargo = r; });
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.method === 'Page.loadEventFired') cargo(); if (espera.has(m.id)) { espera.get(m.id)(m.result); espera.delete(m.id); } };
    const pide = (method, params = {}) => new Promise((ok) => { espera.set(++n, ok); ws.send(JSON.stringify({ id: n, method, params })); });
    await pide('Page.enable'); await pide('Emulation.setDeviceMetricsOverride', { width: LAPTOP[0], height: LAPTOP[1], deviceScaleFactor: 1, mobile: false });
    const ida = await pide('Page.navigate', { url }); if (!ida || ida.errorText) return null;
    await Promise.race([lista, new Promise((r) => setTimeout(r, 12000))]); await new Promise((r) => setTimeout(r, 1000));
    const r = await pide('Runtime.evaluate', { expression: `(${medir})()`, awaitPromise: true, returnByValue: true }); return (r && r.result && r.result.value) || null;
  };
  try { return await Promise.race([trabajo(), new Promise((ok) => { reloj = setTimeout(() => ok(null), 30000); })]); } catch { return null; } finally { cierra(); }
}
module.exports = { medir, frases, conNavegador, LAPTOP };
