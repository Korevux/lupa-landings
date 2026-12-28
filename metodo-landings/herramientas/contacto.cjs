// ¿Se pierde algún cliente? Prueba los formularios, los botones de contacto y si hay claves a la vista.
// Uso: node contacto.cjs <url o archivo.html> [carpeta-capturas]
//      node contacto.cjs <url> --enviar --correo=<el de la persona>   Envía UN mensaje de verdad. Solo en su página y con su sí.
// Sin --enviar no sale nada de este equipo: cada envío se atrapa en el navegador y se contesta como si fuera el servidor, primero bien y después mal.
// Con Playwright, Chrome o Edge prueba los formularios. Sin ninguno, mira enlaces y claves, y el formulario queda SIN PROBAR.
// Deja su sello en contacto.txt (BIEN | SE PIERDE | SIN PROBAR); paso.cjs lo lee antes de publicar. BIEN no es «llegó»: eso lo dice la persona.
const fs = require('fs'), path = require('path'), { fileURLToPath } = require('url'), E = require('./equipo.cjs');
const MARCA = 'PRUEBALUPA', TEL = '4145550142', CORREO = 'pruebalupa@example.com';
const corto = (t, n = 40) => (t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n), hostDe = (u) => { try { return new URL(u).host; } catch { return u.slice(0, 40); } };

// ---------- Claves a la vista: cualquiera puede leer el código de una página ----------
const CLAVES = [['Stripe, secreta', /\b[sr]k_(?:live|test)_[A-Za-z0-9]{16,}/g], ['Anthropic', /\bsk-ant-[\w-]{20,}/g], ['OpenAI', /\bsk-(?!ant-)(?:proj-|svcacct-)?(?=[\w-]*\d)(?=[\w-]*[A-Z])[\w-]{32,}/g], ['Resend', /\bre_[A-Za-z0-9]{6,}_[A-Za-z0-9]{16,}/g], ['Brevo', /\bxkeysib-[a-f0-9]{32,}/g], ['SendGrid', /\bSG\.[\w-]{16,}\.[\w-]{16,}/g], ['Mailchimp', /\b[0-9a-f]{32}-us\d{1,2}\b/g], ['Amazon', /\bAKIA[0-9A-Z]{16}\b/g], ['GitHub', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,})/g], ['Slack', /\bxox[abpr]-[\w-]{20,}|hooks\.slack\.com\/services\/[\w/]{20,}/g], ['Discord', /discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]{20,}/g], ['un bot de Telegram', /\b\d{8,10}:AA[\w-]{32,}/g], ['Mercado Pago', /\bAPP_USR-\d{10,}-\d{6}-[a-f0-9]{32}/g], ['Supabase, secreta', /\bsb_secret_[\w-]{20,}/g], ['un certificado', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g]];
const tapada = (k) => `${k.slice(0, 7)}…`;   // nunca se escribe entera: este texto puede acabar en un chat
function claves(texto) {
  const l = new Map(); for (const [n, re] of CLAVES) for (const m of texto.matchAll(re)) l.set(m[0], ['FALLA', `Clave a la vista (${n}, empieza por «${tapada(m[0])}»): cualquiera puede leerla y usarla. Quítala de la página, cámbiala por una nueva en ese servicio y guárdala en el servidor`]);
  for (const m of texto.matchAll(/\beyJ[\w-]{10,}\.(eyJ[\w-]{10,})\.[\w-]{10,}/g)) try { if (JSON.parse(Buffer.from(m[1], 'base64url')).role === 'service_role') l.set(m[0], ['FALLA', 'Clave a la vista (Supabase, la que abre toda la base de datos): quítala, cámbiala por una nueva y usa la pública']); } catch {}
  if (/\bAIza[\w-]{35}/.test(texto)) l.set('g', ['AVISO', 'Hay una clave de Google a la vista. Puede ser normal (mapas): comprueba que en Google Cloud solo valga para tu dominio']);
  if (/hooks\.zapier\.com\/hooks\/|hook\.[\w.]*make\.com\/|\/webhook(?:-test)?\/[\w-]{8,}/.test(texto)) l.set('h', ['AVISO', 'La página escribe directo a una automatización (Make, Zapier o n8n): quien copie esa dirección puede llenarla de basura. Mejor pasar por el servidor, con antispam']);
  return [...l.values()];
}

// ---------- Enlaces y botones de contacto ----------
const EJEMPLO = (n) => /(\d)\1{5,}/.test(n) || /1234567/.test(n) || /5550\d{3}$/.test(n);
async function enlaces(html, url, texto) {
  const notas = [], nota = (n, t) => { if (!notas.some((x) => x[1] === t)) notas.push([n, t]); }, limpio = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, ''), ids = new Set([...limpio.matchAll(/\s(?:id|name)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)].map((m) => m[1] || m[2] || m[3]));
  const deUno = (at, n) => { const m = at.match(new RegExp(`\\s${n}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? (m[1] ?? m[2] ?? m[3]).replace(/&amp;/g, '&').trim() : null; };
  const A = [...limpio.matchAll(/<a(\s[^>]*)?>([\s\S]*?)<\/a>/gi)].map((m) => ({ h: deUno(m[1] || '', 'href'), t: corto(m[2]) || deUno(m[1] || '', 'aria-label') || 'enlace sin texto' }));
  // WhatsApp: también los que se arman dentro del código
  const wa = new Map(); for (const m of (limpio + texto).matchAll(/(?:wa\.me\/|whatsapp\.com\/send\/?\?(?:[^"'\s]*?&(?:amp;)?)?phone=|whatsapp:\/\/send\?(?:[^"'\s]*?&(?:amp;)?)?phone=)((?:\+|%2B)?[\d\s().-]*\d)/gi)) { const n = m[1].replace(/%2B/i, '').replace(/\D/g, ''); wa.set(n, m[1]); }
  for (const [n] of wa) if (EJEMPLO(n)) nota('FALLA', `El WhatsApp ${n} parece de ejemplo: pon el tuyo`); else if (/^0/.test(n) || n.length < 10) nota('FALLA', `Al WhatsApp ${n} le falta el código del país: así no abre tu chat`); else if (n.length > 15) nota('FALLA', `El WhatsApp ${n} tiene números de más`); else nota('OK', `WhatsApp: ${n}. Que la persona confirme que es el suyo`);
  const revisar = new Map(), base = new URL(url);
  for (const { h, t } of A) {
    if (h === null) continue;
    if (/^(javascript:|#?$)/i.test(h)) nota('AVISO', `«${t}» no lleva a ningún lado, salvo que algo pase al tocarlo: compruébalo`);
    else if (/^#(?!\/|!)/.test(h)) { let id = h.slice(1); try { id = decodeURIComponent(id); } catch {} if (!ids.has(id) && id !== 'top') nota('FALLA', `«${t}» no hace nada: apunta a una parte que no existe (${h})`); }
    else if (/^mailto:/i.test(h)) { const c = h.slice(7).split('?')[0]; if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(c) || /@(example|ejemplo|tudominio|tuempresa|correo)\./i.test(c)) nota('FALLA', `El correo «${c}» no sirve o es de ejemplo`); }
    else if (/^tel:/i.test(h)) { const n = h.replace(/\D/g, ''); if (n.length < 7 || EJEMPLO(n)) nota('FALLA', `El teléfono «${h.slice(4)}» no sirve o es de ejemplo`); }
    else if (/^(https?:|\/|\.|[\w-]+[./]|\?)/i.test(h) && !/^(whatsapp|sms|data|blob):/i.test(h)) try { const u = new URL(base.protocol === 'file:' ? h.replace(/^\/(?!\/)/, './') : h, base); u.hash = ''; if (/^https?:|^file:/.test(u.protocol) && !/(^|\.)(wa\.me|whatsapp\.com)$/.test(u.hostname) && u.href !== base.href.split('#')[0]) revisar.set(u.href, t); } catch { nota('FALLA', `«${t}» tiene una dirección mal escrita`); }
  }
  // Solo pregunta si existe, sin bajar nada
  const uno = async ([u, t]) => { if (u.startsWith('file:')) { const f = fileURLToPath(u.replace(/\?.*$/, '')); if (!fs.existsSync(f) && !fs.existsSync(f + '.html')) nota('FALLA', `«${t}» abre una página que no existe (${path.basename(f)})`); return; } const propia = new URL(u).host === base.host; let s; try { const pide = (method) => fetch(u, { method, redirect: 'follow', signal: AbortSignal.timeout(8000), headers: { 'user-agent': 'Mozilla/5.0' } }); let r = await pide('HEAD'); if ([405, 501].includes(r.status) || (r.status === 404 && !propia)) { r = await pide('GET'); r.body && r.body.cancel(); } s = r.status; } catch { s = 0; } if (propia ? s === 404 || s === 410 || s >= 500 : s === 404 || s === 410) nota(propia ? 'FALLA' : 'AVISO', `«${t}» abre una página que no existe (${propia ? new URL(u).pathname : hostDe(u)})`); else if (!s) nota('AVISO', `«${t}»: no pude abrir ${hostDe(u)}`); };
  const lista = [...revisar].slice(0, 40); for (let i = 0; i < lista.length; i += 8) await Promise.all(lista.slice(i, i + 8).map(uno));
  return { notas, wa: wa.size, otros: A.some((a) => /^(mailto|tel):/i.test(a.h || '')) };
}

// ---------- Formularios (esto corre dentro de la página) ----------
// Antes de que cargue: nada sale a escondidas, y se anota lo que intenta abrir
const VIGILA = `(()=>{const L=window.__lupa={abre:[],avisos:[],armado:false};const o=window.open;window.open=function(u){if(!L.armado)return o.apply(this,arguments);L.abre.push(String(u||''));return {closed:false,close(){},focus(){},document:{write(){},close(){}},location:{set href(v){L.abre.push(String(v))},replace(v){L.abre.push(String(v))}}}};
window.alert=(m)=>{L.avisos.push(String(m))};window.confirm=(m)=>{L.avisos.push(String(m));return true};window.prompt=()=>null;
const B=navigator.sendBeacon.bind(navigator);navigator.sendBeacon=(u,d)=>{if(!L.armado||L.real)return B(u,d);const pon=(t)=>L.abre.push('envio:'+new URL(u,location.href).href+' '+t);d instanceof Blob?d.text().then(pon):pon(d instanceof FormData?JSON.stringify([...d]):String(d||''));return true};
const S=WebSocket.prototype.send;WebSocket.prototype.send=function(d){if(L.armado&&!L.real)return;return S.call(this,d)};
document.addEventListener('click',(e)=>{const a=L.armado&&e.target.closest&&e.target.closest('a[href]');if(a&&(a.target==='_blank'||/^(mailto|whatsapp|sms|tel):/i.test(a.getAttribute('href')))){L.abre.push(a.href);e.preventDefault()}},false)})()`;
// Encuentra los formularios de contacto, también los que no usan <form>, y los numera
function busca() {
  const CAMPOS = 'input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=image]):not([type=reset]),textarea,select', BOTON = 'button,input[type=submit],input[type=image],[role=button]';
  const ve = (e) => { const r = e.getBoundingClientRect(); if (r.width < 3 || r.height < 3 || r.right < 0 || r.bottom + scrollY < 0) return false; for (let a = e; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05 || a.getAttribute('aria-hidden') === 'true') return false; } return true; };
  const dice = (e) => [e.name, e.id, e.placeholder, e.getAttribute('aria-label'), e.autocomplete, ...[...(e.labels || [])].map((l) => l.textContent)].join(' ').toLowerCase(), marcable = (e) => /^(checkbox|radio)$/.test(e.type);
  const PERSONA = /nombre|name|correo|e-?mail|tel[eé]?f?|phone|whats|celular|m[oó]vil|mensaje|message|consulta/, esDe = (g) => [...(g.elements || g.querySelectorAll('*'))].filter((e) => e.matches(CAMPOS));
  const contacto = (g) => { const c = esDe(g); return g.getAttribute('role') !== 'search' && !c.some((e) => e.type === 'password' || e.type === 'search') && c.some((e) => e.type === 'email' || e.type === 'tel' || e.tagName === 'TEXTAREA' || (/^(text|)$/.test(e.type) && PERSONA.test(dice(e)))); };
  const grupos = [...document.forms];
  for (const e of document.querySelectorAll(CAMPOS)) { if (e.form || !ve(e) || grupos.some((g) => g.contains(e))) continue; let a = e.parentElement; while (a && a !== document.body && !a.querySelector(BOTON)) a = a.parentElement; if (a && a !== document.body) { grupos.push(a); } }
  const l = grupos.filter(contacto).filter((g, i, t) => !t.some((o) => o !== g && g.contains(o)));
  window.__lupa.ve = ve; window.__lupa.dice = dice; window.__lupa.esDe = esDe; window.__lupa.grupos = l;
  const sitio = (g) => g.closest('section,article,main,dialog,[role=dialog]') || g.parentElement || g;
  return { grupos: l.map((g, i) => { const c = esDe(g), v = c.filter(ve), b = [...g.querySelectorAll(BOTON)].filter(ve);
    return { i, visible: v.some((e) => !marcable(e)) && b.length > 0, metodo: (g.getAttribute('method') || 'get').toLowerCase(), va: g.getAttribute('action') || '', boton: ((b.find((x) => x.type === 'submit') || b[b.length - 1] || {}).textContent || (b[0] || {}).value || '').trim().replace(/\s+/g, ' ').slice(0, 30),
      trampa: c.some((e) => !ve(e) && !marcable(e) && !e.required && e.tagName !== 'SELECT' && !(e.labels && [...e.labels].some(ve))), marcadas: c.some((e) => e.type === 'checkbox' && e.defaultChecked), aviso: /privacidad|privacy/i.test(sitio(g).innerHTML) }; }),
    captcha: !!document.querySelector('script[src*="recaptcha"],script[src*="hcaptcha"],script[src*="turnstile"],script[src*="friendlycaptcha"],script[src*="altcha"],.g-recaptcha,.h-captcha,.cf-turnstile,altcha-widget'),
    ajenos: [...document.querySelectorAll('iframe[src]')].filter((f) => /typeform|docs\.google\.com\/forms|jotform|hsforms|hubspot|tally\.so|fillout|formstack|cognitoforms|forms\.(office|gle)|airtable/i.test(f.src)).map((f) => new URL(f.src).host) };
}
// Lo que se lee de verdad en la página, renglón por renglón
function lee() { const l = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = w.currentNode.textContent.trim().replace(/\s+/g, ' '), e = w.currentNode.parentElement; if (t && e && !e.closest('script,style,noscript,template') && window.__lupa.ve(e)) l.push(t); } return l.concat(window.__lupa.avisos); }
// Llena lo que esté a la vista y vacío. Devuelve cuántos llenó y qué campos siguen mal
function llena(i, d) {
  const L = window.__lupa, g = L.grupos[i], pon = (e, v) => { const p = Object.getPrototypeOf(e), s = Object.getOwnPropertyDescriptor(p, 'value'); e.focus(); s.set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, grupos = new Set(); let n = 0;
  const dia = new Date(Date.now() + 7 * 864e5).toISOString();
  for (const e of L.esDe(g)) { if (!L.ve(e) && !(/^(checkbox|radio)$/.test(e.type) && (e.required || [...(e.labels || [])].some(L.ve)))) continue; if (e.disabled || e.readOnly) continue; const t = e.type, q = L.dice(e);
    if (t === 'checkbox') { if (!e.checked && (e.required || /privacidad|acepto|t[eé]rminos|privacy/.test(q))) { e.click(); n++; } continue; }
    if (t === 'radio') { if (!grupos.has(e.name)) { grupos.add(e.name); if (!L.esDe(g).some((x) => x.type === 'radio' && x.name === e.name && x.checked)) { e.click(); n++; } } continue; }
    if (/^(file|range|color)$/.test(t)) continue; if (e.tagName === 'SELECT') { if (!e.value || e.selectedIndex <= 0) { const o = [...e.options].find((x) => x.value && !x.disabled); if (o) { pon(e, o.value); n++; } } continue; } if (e.value) continue;
    pon(e, t === 'email' || /correo|e-?mail/.test(q) ? d.correo : t === 'tel' || /tel[eé]f|phone|whats|celular|m[oó]vil/.test(q) ? d.tel : t === 'number' ? e.min || '2' : t === 'date' ? dia.slice(0, 10) : t === 'time' ? '10:00' : t === 'datetime-local' ? dia.slice(0, 16) : t === 'month' ? dia.slice(0, 7) : t === 'url' ? 'https://example.com/' : e.tagName === 'TEXTAREA' ? d.texto : d.nombre); n++; }
  return { n, mal: L.esDe(g).filter((e) => e.willValidate && !e.checkValidity()).map((e) => (e.name || e.placeholder || e.type).slice(0, 25)) };
}
function toca(i) { const L = window.__lupa, g = L.grupos[i]; L.armado = true; if (g.target) g.target = ''; g.querySelectorAll('[formtarget]').forEach((x) => x.removeAttribute('formtarget')); const b = [...g.querySelectorAll('button,input[type=submit],input[type=image],[role=button]')].filter((x) => L.ve(x) && !x.disabled), x = b.find((y) => y.type === 'submit' && y.tagName !== 'A') || b[b.length - 1]; if (!x) return false; x.scrollIntoView({ block: 'center', behavior: 'instant' }); x.click(); return true; }
const vacios = (i) => window.__lupa.esDe(window.__lupa.grupos[i]).filter((e) => window.__lupa.ve(e) && !/^(checkbox|radio|file|range|color)$/.test(e.type) && !e.value).length;

const GRACIAS = /gracias|enviad[oa]|recibid[oa]|recibimos|te (contact|escrib|respond|llam)|nos pondremos|nos comunic|¡?listo\b|éxito|thank|\bsent\b/i, ERROR = /error|no se (pudo|envi)|no pud|int[eé]nta|fall[oóa]|problema|otra vez|de nuevo|wrong|try again/i;
// Una vuelta: abre la página de cero, llena, envía y mira qué pasa. modo: bien | mal | real
async function vuelta(nav, url, i, modo, datos) {
  const h = await nav.hoja(), envios = [], casa = new URL(url), va = { armado: false };
  const lleva = (t) => { let d = t; try { d = decodeURIComponent(t.replace(/\+/g, ' ')); } catch {} return (t + d).toLowerCase().includes(MARCA.toLowerCase()) || (t + d).includes(datos.correo) || d.replace(/[\s().-]/g, '').includes(TEL); };
  try {
    await h.pide('Network.enable'); await h.pide('Network.setBypassServiceWorker', { bypass: true }); await h.pide('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    await h.pide('Page.enable'); await h.pide('Page.addScriptToEvaluateOnNewDocument', { source: VIGILA });
    h.oye('Network.responseReceived', (e) => { const x = envios.find((y) => y.id === e.requestId); if (x) x.estado = e.response.status; });
    h.oye('Page.frameRequestedNavigation', (e) => { if (va.armado && /^(mailto|whatsapp|sms):/i.test(e.url)) envios.push({ url: e.url, met: 'ABRE', lleva: true }); });
    await h.pide('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    h.oye('Fetch.requestPaused', async (e) => { const q = e.request, sigue = () => h.pide('Fetch.continueRequest', { requestId: e.requestId }), origen = q.headers.Origin || q.headers.origin || '*', cab = [['access-control-allow-origin', origen], ['access-control-allow-credentials', 'true'], ['access-control-allow-headers', q.headers['Access-Control-Request-Headers'] || '*'], ['access-control-allow-methods', 'GET,POST,PUT,PATCH,DELETE']].map(([name, value]) => ({ name, value }));
      const da = (code, tipo, cuerpo) => h.pide('Fetch.fulfillRequest', { requestId: e.requestId, responseCode: code, responseHeaders: [...cab, { name: 'content-type', value: tipo }], body: Buffer.from(cuerpo).toString('base64') });
      try {
        if (!va.armado) return await sigue();
        const cuerpo = q.postData || (q.postDataEntries || []).map((x) => Buffer.from(x.bytes || '', 'base64').toString()).join(''), con = lleva(q.url + ' ' + cuerpo), hoja = e.resourceType === 'Document';
        if (/^(GET|HEAD)$/.test(q.method) && !con) return await sigue();
        if (q.method === 'OPTIONS') return modo === 'real' ? await sigue() : await da(204, 'text/plain', '');
        envios.push({ id: e.networkId, url: q.url, met: q.method, lleva: con, hoja, opaco: q.hasPostData && !cuerpo });
        if (modo === 'real') return await sigue();
        if (hoja) return await da(modo === 'mal' ? 500 : 200, 'text/html', '<body>respuesta de prueba</body>');
        return await da(modo === 'mal' ? 500 : 200, 'application/json', modo === 'mal' ? '{"ok":false,"success":false,"error":"prueba"}' : '{"ok":true,"success":true,"status":"ok","message":"ok","id":"1","data":{}}');
      } catch {} });
    await E.ir(h, url); await E.espera(900);
    const hay = await E.corre(h, busca); if (i === null) return hay; if (!hay.grupos[i]) return { raro: true };
    const antes = new Set(await E.corre(h, lee)), nuevos = new Set(); let ultimo = { n: 0, mal: [] };
    const mira = async () => { try { for (const t of await E.corre(h, lee)) if (!antes.has(t)) nuevos.add(t); } catch {} };
    va.armado = true; await E.corre(h, (r) => { window.__lupa.real = r; window.__lupa.armado = true; }, modo === 'real');   // desde antes de escribir: hay páginas que mandan cada tecla
    for (let paso = 0; paso < 4; paso++) {   // los que van por pasos: «Siguiente», «Siguiente», «Enviar»
      ultimo = await E.corre(h, llena, i, datos); if (ultimo.mal.length) break; await E.espera(150); if (!await E.corre(h, toca, i)) break;
      for (let k = 0; k < (modo === 'real' ? 25 : 9); k++) { await E.espera(300); await mira(); if (envios.some((x) => x.lleva && (modo !== 'real' || x.estado))) break; }
      if (envios.some((x) => x.lleva || x.opaco) || (await E.corre(h, () => window.__lupa.abre.filter((u) => !u.startsWith('envio:')).length).catch(() => 1))) break;
      if (!await E.corre(h, vacios, i).catch(() => 0)) break;
    }
    for (let k = 0; k < 4; k++) { await E.espera(300); await mira(); }
    const L = await E.corre(h, () => ({ abre: (window.__lupa || {}).abre || [], aqui: location.href })).catch(() => ({ abre: [], aqui: '' }));
    for (const u of L.abre) if (u.startsWith('envio:')) envios.push({ url: u.slice(6).split(' ')[0], met: 'POST', lleva: lleva(u) }); else if (u) envios.push({ url: u, met: 'ABRE', lleva: lleva(u) || /^(mailto|whatsapp):/i.test(u) || /wa\.me|whatsapp\.com/.test(u) });
    const nuevo = [...nuevos].join(' · '), quedan = await E.corre(h, vacios, i).catch(() => 0);
    return { envios, mal: ultimo.mal, llenos: ultimo.n, gracias: GRACIAS.test(nuevo) && !ERROR.test(nuevo), error: ERROR.test(nuevo), dice: corto([...nuevos].find((t) => GRACIAS.test(t) || ERROR.test(t)) || '', 60), otra: L.aqui.split(/[?#]/)[0] !== url.split(/[?#]/)[0], quedan, misma: (u) => { try { const x = new URL(u); return x.host === casa.host && x.pathname === casa.pathname; } catch { return false; } } };
  } finally { await h.cierra(); }
}
async function formularios(nav, url) {
  const notas = [], nota = (n, t) => notas.push([n, t]), datos = { correo: CORREO, tel: TEL, nombre: MARCA, texto: `${MARCA} mensaje de prueba` }; let sin = false;
  const hay = await vuelta(nav, url, null, 'bien', datos);
  for (const h of new Set(hay.ajenos)) { sin = true; nota('AVISO', `Hay un formulario de otro servicio (${h}): no lo pude probar. Que la persona lo llene una vez y diga si le llegó`); }
  const prueba = async (g) => {
    const quien = `Formulario${hay.grupos.length > 1 ? ' ' + (g.i + 1) : ''} («${g.boton || 'sin texto en el botón'}»)`, notas = [], nota = (n, t) => notas.push([n, `${quien}: ${t}`]);
    if (g.marcadas) nota('FALLA', 'trae una casilla ya marcada: la persona tiene que marcarla'); if (!g.aviso) nota('AVISO', 'no enlaza la política de privacidad ahí mismo');
    if (/^mailto:/i.test(g.va)) { nota('FALLA', 'no envía: abre el programa de correo, que mucha gente no tiene. El mensaje se pierde'); return notas; }
    if (!g.visible) { sin = true; nota('AVISO', 'solo sale al tocar algo y no lo pude probar'); return notas; }
    const r = await vuelta(nav, url, g.i, 'bien', datos); if (r.raro) { sin = true; nota('AVISO', 'cambia al volver a cargar y no lo pude probar'); return notas; }
    if (r.mal.length) { sin = true; nota('AVISO', `no lo pude probar: no supe llenar ${r.mal.join(', ')}`); return notas; }
    const x = r.envios.find((e) => e.lleva), wa = x && /wa\.me|whatsapp/i.test(x.url);
    if (x && x.met === 'GET' && x.hoja && r.misma(x.url)) nota('FALLA', 'solo recarga la página. Nadie recibe el mensaje');
    else if (x && /^mailto:/i.test(x.url)) nota('FALLA', 'no envía: abre el programa de correo, que mucha gente no tiene. El mensaje se pierde');
    else if (x && wa) nota('OK', 'abre WhatsApp con el mensaje escrito');
    else if (!x && r.envios.some((e) => e.opaco)) { sin = true; nota('AVISO', 'envía algo que no pude leer: hace falta la prueba real'); }
    else if (!x) nota('FALLA', r.gracias ? `dice «${r.dice}» pero no envía nada` : `al tocar el botón no se envía nada${r.error ? ` (dice «${r.dice}»)` : ''}`);
    else {
      if (/^http:/.test(x.url) && !/^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(x.url)) nota('FALLA', 'manda los datos sin candado (http): cámbialo a https');
      if (x.met === 'GET') nota('AVISO', 'manda los datos dentro de la dirección, a la vista: usa POST');
      nota('OK', `manda los datos a ${r.misma(x.url) || hostDe(x.url) === new URL(url).host ? 'tu propio sitio' : hostDe(x.url)}. Falta la prueba real: que la persona diga que le llegó`);
      // ¿Existe quien lo recibe? Se pregunta sin mandar datos, y solo en su propio sitio
      const casa = new URL(url), suyo = new URL(x.url, url); if (suyo.host === casa.host && !r.misma(x.url)) { const pide = (method) => fetch(suyo.origin + suyo.pathname, { method, redirect: 'manual', signal: AbortSignal.timeout(8000) }).then((q) => q.status).catch(() => 0), [o, gt] = await Promise.all([pide('OPTIONS'), pide('GET')]); if (gt === 404 && !(o >= 200 && o < 300)) { sin = true; nota('AVISO', `no encuentro quien reciba el mensaje en ${suyo.pathname}: si esa parte no existe, se pierde. Hace falta la prueba real, o cambiarlo por WhatsApp`); } }
      if (!r.gracias && !r.otra && !x.hoja) nota('AVISO', 'al enviar no le confirma a la persona que llegó');
      if (!x.hoja) { const m = await vuelta(nav, url, g.i, 'mal', datos); if (m.envios && m.envios.some((e) => e.lleva)) { if (m.gracias) nota('FALLA', `dice «${m.dice}» aunque el envío falle`); else { if (!m.error) nota('AVISO', 'si el envío falla, no avisa'); if (m.quedan > 0) nota('AVISO', 'si el envío falla, borra lo que la persona escribió'); } } }
      if (!g.trampa && !hay.captcha) nota('AVISO', 'no le veo antispam: agrega una casilla trampa escondida o una verificación');
    }
    return notas;
  };
  if (hay.grupos.length > 5) { sin = true; nota('AVISO', `Hay ${hay.grupos.length} formularios y probé los 5 primeros: que la persona pruebe los demás`); }
  const l = hay.grupos.slice(0, 5); for (let i = 0; i < l.length; i += 2) (await Promise.all(l.slice(i, i + 2).map(prueba))).forEach((n) => notas.push(...n));
  return { notas, sin, cuantos: hay.grupos.length + hay.ajenos.length };
}

// ---------- Todo junto ----------
async function revisa(dada, { b } = {}) {
  // Sin permiso para abrir un navegador o un servidor (modo protegido de Codex), se leen los archivos tal cual
  const url = E.direccion(dada), nav = await E.abre(b).catch(() => null), sitio = nav && await E.servir(url).catch(() => null) || { url, solo: true, cierra() {} }, notas = []; let f = null, html, textos = [];
  try {
    if (nav && !sitio.solo) {
      const h = await nav.hoja(), pedidos = []; try { await h.pide('Network.enable'); h.oye('Network.responseReceived', (e) => { if (/^(Document|Script|XHR|Fetch)$/.test(e.type) || /json|javascript/.test(e.response.mimeType)) pedidos.push(e.requestId); }); await E.ir(h, sitio.url); await E.espera(1000);
        html = await E.corre(h, () => document.documentElement.outerHTML); for (const id of pedidos.slice(0, 80)) try { const r = await h.pide('Network.getResponseBody', { requestId: id }); textos.push(r.base64Encoded ? Buffer.from(r.body, 'base64').toString() : r.body); } catch {} } finally { await h.cierra(); }
      f = await formularios(nav, sitio.url);
    } else {
      const baja = async (u) => { if (u.startsWith('file:')) return fs.readFileSync(fileURLToPath(u.replace(/[?#].*$/, '')), 'utf8'); const r = await fetch(u, { signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0' } }); if (!r.ok) throw new Error(`respuesta ${r.status}`); return r.text(); };
      html = await baja(sitio.url); const js = [...html.matchAll(/<script[^>]*\ssrc=["']?([^"'\s>]+)/gi)].map((m) => new URL(m[1].replace(/&amp;/g, '&').replace(/^\/(?!\/)/, sitio.url.startsWith('file:') ? './' : '/'), sitio.url)).filter((u) => u.host === new URL(sitio.url).host).slice(0, 30); textos = await Promise.all(js.map((u) => baja(u.href).catch(() => '')));
      const pide = /<textarea|type=["']?(email|tel)\b|(placeholder|name|id)=["'][^"']*(nombre|correo|e-?mail|tel[eé]f|whats)/i.test(html) || /<iframe[^>]+(typeform|google\.com\/forms|jotform|hsforms|tally\.so)/i.test(html), hueca = corto(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ''), 200).length < 80 && js.length;
      f = { notas: pide || hueca ? [['AVISO', hueca ? 'La página se arma con código y este equipo no la puede abrir: que la persona toque cada botón y llene el formulario una vez' : 'Hay un formulario y no lo pude probar (falta un navegador, o permiso para abrirlo): que la persona lo llene una vez y diga si le llegó']] : [], sin: !!(pide || hueca), cuantos: pide || hueca ? 1 : 0 };
      // Sin probarlo también se sabe si no tiene cómo enviar: ni destino en el formulario ni una orden de envío en el código (y todo el código está a mano)
      const todos = [...html.matchAll(/<script[^>]*\ssrc=/gi)].length, formulario = /<textarea|type=["']?(email|tel)\b/i.test(html) && !/<iframe/i.test(html);
      if (formulario && todos === textos.filter(Boolean).length && !/fetch\s*\(|XMLHttpRequest|sendBeacon|axios|ajax|WebSocket|window\.open|location(\.href)?\s*=|location\.(assign|replace)|\.submit\s*\(|import\s*\(|<form[^>]+\baction=|netlify/i.test(html + textos.join('\n'))) f.notas = [['FALLA', 'El formulario no tiene cómo enviar: ni su código ni su etiqueta dicen a dónde va el mensaje. Se pierde, aunque diga «gracias»']];
      if (/<form[^>]+action=["']?mailto:/i.test(html)) f.notas.push(['FALLA', 'Un formulario no envía: abre el programa de correo, que mucha gente no tiene']);
    }
    const codigo = [html, ...textos].join('\n'), en = await enlaces(html, sitio.url, textos.join('\n'));
    notas.push(...f.notas, ...en.notas, ...claves(codigo)); if (!f.cuantos && !en.wa && !en.otros) notas.push(['AVISO', 'No encontré WhatsApp, teléfono, correo ni formulario: ¿cómo te contacta quien quiere comprar?']);
    if (url.startsWith('file:')) { const d = path.dirname(fileURLToPath(url)), l = fs.readdirSync(d); if (!l.includes('package.json') && l.some((x) => /^\.env/.test(x))) notas.push(['FALLA', 'Junto a la página hay un archivo de claves (.env): si subes la carpeta, queda a la vista. Sácalo de ahí']); }
    const de = (n) => notas.filter((x) => x[0] === n).length; if (!claves(codigo).length) notas.push(['OK', 'Sin claves a la vista']);
    return { sello: de('FALLA') ? 'SE PIERDE' : f.sin ? 'SIN PROBAR' : 'BIEN', notas };
  } finally { sitio.cierra(); if (nav) await nav.cierra(); }
}
const guarda = (dir, sello, url) => { if (dir) { fs.mkdirSync(dir, { recursive: true }); fs.appendFileSync(path.join(dir, 'contacto.txt'), `${sello} ${E.limpia(url)}\n`); } };
// El mensaje de verdad: uno solo, con código para reconocerlo
async function envia(url, correo) {
  const nav = await E.abre(); if (!nav) return 'Este equipo no puede enviarlo: que la persona llene el formulario una vez con «PRUEBA» y diga si le llegó';
  const codigo = String(1000 + Math.floor(Math.random() * 9000)), datos = { correo, tel: TEL, nombre: `Prueba Lupa ${codigo}`, texto: `${MARCA} ${codigo}. Es una prueba de tu página: puedes borrar este mensaje.` };
  try {
    const hay = await vuelta(nav, url, null, 'bien', datos), g = hay.grupos.find((x) => x.visible); if (!g) return 'No encontré un formulario a la vista para probar'; if (hay.captcha) return 'Tiene verificación contra robots: esa prueba la hace la persona a mano';
    const r = await vuelta(nav, url, g.i, 'real', datos), x = (r.envios || []).find((e) => e.lleva);
    if (r.mal && r.mal.length) return `No lo envié: no supe llenar ${r.mal.join(', ')}`; if (!x) return 'FALLA: toqué el botón y no salió nada'; if (/^(mailto|whatsapp):|wa\.me|whatsapp\.com/i.test(x.url)) return 'Abre otra aplicación: esa prueba la hace la persona a mano';
    if (!x.estado || x.estado >= 400) return `FALLA: el servidor ${x.estado ? `respondió ${x.estado}` : 'no respondió'}. El mensaje no llegó`;
    return `Enviado con el código ${codigo}. El servidor dijo que sí, pero eso no prueba que llegó: pregúntale a la persona si lo tiene, también en correo no deseado`;
  } finally { await nav.cierra(); }
}
module.exports = { revisa, guarda, claves };
if (require.main === module) (async () => {
  const a = process.argv.slice(2), [url, dir] = a.filter((x) => !x.startsWith('--')), correo = (a.find((x) => x.startsWith('--correo=')) || '').slice(9);
  if (!url) { console.log('Uso: node contacto.cjs <url o archivo.html> [carpeta-capturas]  ·  Prueba real: node contacto.cjs <url> --enviar --correo=<el de la persona>'); process.exit(1); }
  if (a.includes('--enviar')) { if (!/^https?:/.test(url) || !/^[^@\s]+@[^@\s]+\.\w+$/.test(correo)) { console.log('La prueba real pide la dirección de la página en internet y --correo=<el de la persona>'); process.exit(1); } console.log(await envia(url, correo)); process.exit(0); }
  const r = await revisa(url); guarda(dir, r.sello, url); const orden = ['FALLA', 'AVISO', 'OK'];
  console.log(`${r.sello}  ${E.limpia(url)}`); r.notas.sort((x, y) => orden.indexOf(x[0]) - orden.indexOf(y[0])).forEach(([n, t]) => console.log(`${n.padEnd(5)} ${t}`)); process.exit(r.sello === 'SE PIERDE' ? 2 : 0);
})().catch((e) => { console.error('No se pudo probar:', e.message); process.exit(1); });
