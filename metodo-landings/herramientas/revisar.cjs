// Revisión automática de una landing: lo que se mide con reglas, sin opinión.
// Uso: node revisar.cjs <url> [carpeta-capturas] [--maqueta]
// También prueba formularios y contacto (contacto.cjs, sin enviar nada) y la velocidad (velocidad.cjs), y deja sus sellos en la carpeta.
// Sin Playwright no se detiene: prueba el contacto y la velocidad con lo que haya, y dice qué quedó sin mirar.
// --maqueta: no exige legal, metadatos ni canonical, y la velocidad solo avisa. Sale con código 2 si hay fallas.
const E = require('./equipo.cjs'), chromium = E.pw && E.pw.chromium, ALTO = require('./alto.cjs'), CONTACTO = require('./contacto.cjs'), VELOCIDAD = require('./velocidad.cjs');
const args = process.argv.slice(2), MAQUETA = args.includes('--maqueta');
const [dada, dir] = args.filter((a) => !a.startsWith('--')), url = dada && E.direccion(dada);
if (!url) { console.log('Uso: node revisar.cjs <url> [carpeta-capturas] [--maqueta]'); process.exit(1); }
const PANTALLAS = [[360, 640], [390, 844], [768, 1024], [1280, 800], [1366, 650], [1536, 730], [1920, 950]];   // en laptop, lo que deja libre el navegador, no la pantalla entera
const FRASES = ['solución integral', 'siguiente nivel', 'en el mundo actual', 'potencia tu', 'impulsa tu negocio', 'bienvenido a', 'revoluciona'];
const altos = new Map(), res = []; const nota = (nivel, txt) => res.push(`${nivel.padEnd(5)} ${txt}`);
// Lo que se puede sin Playwright: no es la revisión completa, y lo dice
const corta = async () => {
  for (const [M, f] of [[CONTACTO, 'Formularios y contacto sin probar'], [VELOCIDAD, 'Velocidad sin medir']]) try { const r = await M.revisa(url, { maqueta: MAQUETA }); M.guarda(MAQUETA ? null : dir, r.sello, url); res.push(...r.notas.map(([n, t]) => `${n.padEnd(5)} ${t}`)); } catch (e) { nota('AVISO', `${f}: ${e.message.split('\n')[0].slice(0, 90)}`); }
  const orden = ['FALLA', 'AVISO', 'OK']; res.sort((x, y) => orden.indexOf(x.split(' ')[0]) - orden.indexOf(y.split(' ')[0])); const fallas = res.filter((r) => r.startsWith('FALLA')).length;
  console.log(`Revisión corta de ${E.limpia(url)} (sin Playwright)\n${fallas} fallas\n${res.join('\n')}\n\nQuedó sin medir: cortes en teléfono y laptop, contraste, teclado, títulos y datos para compartir. Míralo tú en el código y en capturas (mirar.cjs), o dilo en «No pude comprobar».`); process.exit(fallas ? 2 : 0);
};
(async () => {
  let b = null; if (chromium) try { b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); } catch {} if (!b) return await corta();
  const bajar = (p) => p.evaluate(async () => { const paso = innerHeight * 0.8; for (let y = 0, i = 0; y < document.documentElement.scrollHeight && i < 60; y += paso, i++) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); } });
  const pantalla = async ([w, h], i) => {
    let primera = i === 0; const movil = w < 800;
    const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: movil, hasTouch: movil });
    const errores = []; p.on('pageerror', (e) => errores.push(e.message)); p.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await p.waitForTimeout(1200);
    const d = await p.evaluate(([w, h]) => {
      const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
      const accion = [...document.querySelectorAll('a,button')].filter(vis);
      const enPantalla = accion.filter((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= h && r.right <= w + 1 && r.height >= 40; });
      return {
        desborde: Math.max(document.documentElement.scrollWidth, innerWidth) - w,
        chicos: accion.filter((e) => { const r = e.getBoundingClientRect(); return r.height < 44 && r.width < 44; }).map((e) => (e.textContent || e.getAttribute('aria-label') || '?').trim().slice(0, 25)),
        botonVisible: enPantalla.length > 0,
        h1: document.querySelectorAll('h1').length,
        titulo: (document.querySelector('h1')?.textContent || '').trim().replace(/\s+/g, ' '),
        meta: { title: document.title, desc: !!document.querySelector('meta[name=description]'), og: !!document.querySelector('meta[property="og:image"]'), canon: !!document.querySelector('link[rel=canonical]'), lang: document.documentElement.lang, viewport: !!document.querySelector('meta[name=viewport]') },
        legal: [...document.querySelectorAll('a')].map((a) => a.textContent.toLowerCase() + ' ' + a.href.toLowerCase()).join(' '),
        sinAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
        texto: document.body.innerText.toLowerCase(),
        letras: [...new Set([...document.querySelectorAll('h1,h2,p,a,button')].map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '')))],
        botones: [...document.querySelectorAll('a,button')].filter(vis).filter((e) => { const s = getComputedStyle(e); return parseFloat(s.paddingLeft) > 12 && s.backgroundColor !== 'rgba(0, 0, 0, 0)'; }).map((e) => e.textContent.trim().replace(/\s+/g, ' ')).filter(Boolean),
      };
    }, [w, h]);
    const t = `${w}x${h}`;
    if (d.desborde > 1) nota('FALLA', `${t}: la página se sale ${d.desborde}px a lo ancho`);
    if (!d.botonVisible) nota('FALLA', `${t}: ningún botón visible sin bajar`);
    if (d.chicos.length) nota('AVISO', `${t}: zonas táctiles menores de 44px: ${d.chicos.slice(0, 6).join(' | ')}`);
    if (dir) await p.screenshot({ path: `${dir}/${w}.png` });
    await bajar(p); await p.waitForTimeout(300);
    const abajo = await p.evaluate((w) => ({ des: Math.max(document.documentElement.scrollWidth, innerWidth) - w, rotas: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.currentSrc).map((i) => i.currentSrc.split('/').pop().slice(0, 50)) }), w);
    // Textos y botones cortados aunque la página no se desborde (overflow clip/hidden lo esconde).
    const corte = await p.evaluate((w) => {
      const cortes = new Set(), puntos = new Set();
      const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const corto = (t) => t.trim().replace(/\s+/g, ' ').slice(0, 40);
      while (andar.nextNode()) {
        const n = andar.currentNode, e = n.parentElement;
        if (!n.textContent.trim() || !e || e.closest('[aria-hidden=true],script,style,noscript')) continue;
        const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.display === 'none') continue;
        let desliza = false, oculto = false;
        for (let a = e; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a); if (/auto|scroll/.test(o.overflowX)) desliza = true; if ((a.offsetWidth <= 1 && a.offsetHeight <= 1) || +o.opacity < 0.05) oculto = true; }
        if (desliza || oculto) continue;
        const r = document.createRange(); r.selectNodeContents(n);
        const boton = e.closest('a,button');
        for (const c of [...r.getClientRects(), ...(boton ? [boton.getBoundingClientRect()] : [])]) if (c.width && ((c.left < w - 1 && c.right > w + 1) || (c.left < -1 && c.right > 1))) cortes.add(corto(n.textContent));
        if (s.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) puntos.add(corto(n.textContent));
      }
      return { cortes: [...cortes], puntos: [...puntos] };
    }, w);
    if (corte.cortes.length) nota('FALLA', `${t}: textos o botones cortados por el borde: ${corte.cortes.slice(0, 5).join(' | ')}`);
    if (corte.puntos.length) nota('AVISO', `${t}: textos recortados con «…»: ${corte.puntos.slice(0, 5).join(' | ')}`);
    // Lo que no cabe a lo alto se junta: un aviso por mensaje, con todos los tamaños donde pasa
    for (const [nivel, x] of ALTO.frases(await p.evaluate(ALTO.medir))) { const k = nivel + (x.match(/«[^»]*»/) || [x])[0]; if (!altos.has(k)) altos.set(k, { nivel, x, en: [] }); const a = altos.get(k); if (h < (a.h || 1e9)) { a.h = h; a.x = x; a.en.unshift(t); } else a.en.push(t); }
    if (abajo.des > 1 && d.desborde <= 1) nota('FALLA', `${t}: al bajar, la página se sale ${abajo.des}px a lo ancho`);
    if (abajo.rotas.length) nota('FALLA', `${t}: imágenes rotas: ${abajo.rotas.slice(0, 4).join(' | ')}`);
    if (errores.length) nota('FALLA', `${t}: errores de consola: ${errores.slice(0, 3).join(' | ').slice(0, 300)}`);
    if (primera) {
      primera = false;
      const pal = d.titulo.split(/\s+/).filter(Boolean).length;
      if (d.h1 !== 1) nota('FALLA', `Hay ${d.h1} títulos h1 (debe haber 1)`);
      if (pal > 10) nota('AVISO', `Título de ${pal} palabras (máximo 10): «${d.titulo}»`); else nota('OK', `Título: «${d.titulo}» (${pal} palabras)`);
      const m = d.meta;
      if (!MAQUETA) {
      if (!m.title) nota('FALLA', 'Sin <title>'); if (!m.desc) nota('FALLA', 'Sin meta description'); if (!m.og) nota('AVISO', 'Sin imagen para compartir (og:image)');
      if (!m.canon) nota('AVISO', 'Sin canonical'); if (!m.lang) nota('AVISO', 'Sin idioma en <html lang>'); if (!m.viewport) nota('FALLA', 'Sin meta viewport');
      if (!/privacidad|privacy/.test(d.legal)) nota('FALLA', 'Sin enlace a privacidad'); if (!/aviso legal|legal|términos|terminos/.test(d.legal)) nota('AVISO', 'Sin enlace a aviso legal o términos');
      }
      if (d.sinAlt) nota('FALLA', `${d.sinAlt} imágenes sin texto alternativo`);
      const f = FRASES.filter((x) => d.texto.includes(x)); if (f.length) nota('AVISO', `Frases de plantilla: ${f.join(', ')}`);
      if (d.letras.some((x) => /^(Inter|Roboto|Arial|system-ui|-apple-system)$/i.test(x)) && d.letras.length < 2) nota('AVISO', `Letra genérica: ${d.letras.join(', ')}`);
      const unicos = [...new Set(d.botones)]; nota(unicos.length > 2 ? 'AVISO' : 'OK', `Textos de botones con fondo: ${unicos.slice(0, 6).join(' | ') || 'ninguno'}${unicos.length > 2 ? ' (¿una sola acción principal?)' : ''}`);
    }
    if (dir && (w === 390 || w === 1280)) { await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.screenshot({ path: `${dir}/${w}-completa.png`, fullPage: true }); }
    await p.close();
  };
  // Contraste y «reducir movimiento» (390, estado final y quieto)
  const quieto = async () => {
    const p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await bajar(p); await p.waitForTimeout(800);
    const q = await p.evaluate(() => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 1; const cx = cv.getContext('2d', { willReadFrequently: true });
      const rgba = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const x = cx.getImageData(0, 0, 1, 1).data; return [x[0], x[1], x[2], x[3] / 255]; };
      const sobre = (a, f) => [0, 1, 2].map((i) => a[i] * a[3] + f[i] * (1 - a[3]));
      const lum = (c) => { const [r, g, z] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * z; };
      const malos = [], ocultos = []; let sinMedir = 0;
      for (const e of document.querySelectorAll('body *')) {
        const txt = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim();
        if (!txt || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(e.tagName)) continue;
        const r = e.getBoundingClientRect(), s = getComputedStyle(e);
        if (r.width < 2 || r.height < 2 || s.display === 'none' || s.visibility === 'hidden' || e.closest('[aria-hidden=true]')) continue;
        let op = 1; const capas = []; let imagen = false, base = null;
        for (let a = e; a; a = a.parentElement) { const z = getComputedStyle(a); op *= parseFloat(z.opacity); if (base) continue; if (z.backgroundImage !== 'none') imagen = true; const c = rgba(z.backgroundColor); if (c[3] >= 0.99) base = c; else if (c[3] > 0) capas.push(c); }
        if (op < 0.05) { ocultos.push(txt.slice(0, 30)); continue; }
        if (imagen || s.backgroundClip === 'text') { sinMedir++; continue; }
        let f = (base || [255, 255, 255]).slice(0, 3); for (const c of capas.reverse()) f = sobre(c, f);
        const t = rgba(s.color); t[3] *= op; const a = lum(sobre(t, f)), z = lum(f), k = (Math.max(a, z) + 0.05) / (Math.min(a, z) + 0.05);
        const px = parseFloat(s.fontSize), grande = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700);
        if (k < (grande ? 3 : 4.5)) malos.push(`${k.toFixed(1)} «${txt.slice(0, 28)}»`);
      }
      return { malos: [...new Set(malos)], ocultos: [...new Set(ocultos)], sinMedir, vivas: document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getTiming().duration > 50).length };
    });
    if (q.malos.length) nota('AVISO', `Contraste bajo en ${q.malos.length} textos (mirar captura si van sobre foto): ${q.malos.slice(0, 6).join(' | ')}`); else nota('OK', 'Contraste de textos medibles');
    if (q.sinMedir) nota('AVISO', `${q.sinMedir} textos sobre imagen o degradado: contraste a ojo`);
    if (q.ocultos.length) nota('AVISO', `Con «reducir movimiento» quedan textos invisibles: ${q.ocultos.slice(0, 5).join(' | ')}`);
    if (q.vivas) nota('AVISO', `Con «reducir movimiento» siguen ${q.vivas} animaciones`); else nota('OK', '«Reducir movimiento» respetado');
    await p.close();
  };
  // Teclado: foco visible en las primeras 30 paradas
  const teclado = async () => {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); const sin = new Set(); let paradas = 0;
    for (let i = 0; i < 30; i++) {
      await p.keyboard.press('Tab');
      const f = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const s = getComputedStyle(e); return { n: (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 25), ok: (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none' }; });
      if (!f) { if (i) break; continue; } paradas++; if (!f.ok) sin.add(f.n);
    }
    if (!paradas) nota('FALLA', 'Teclado: Tab no llega a ningún botón'); else nota(sin.size ? 'AVISO' : 'OK', `Teclado: ${paradas} paradas${sin.size ? '; foco poco visible en: ' + [...sin].slice(0, 5).join(' | ') : ', foco visible'}`);
    await p.close();
  };
  // Que nadie se pierda y que cargue rápido. Si una de las dos no corre, se dice y sigue lo demás
  const contacto = async () => { try { const r = await CONTACTO.revisa(url, { b }); CONTACTO.guarda(MAQUETA ? null : dir, r.sello, url); r.notas.forEach(([n, t]) => nota(MAQUETA && n === 'FALLA' && !/^Clave/.test(t) ? 'AVISO' : n, t)); } catch (e) { nota('AVISO', `Formularios y contacto sin probar: ${e.message.split('\n')[0].slice(0, 90)}`); } };
  const velocidad = async () => { try { const r = await VELOCIDAD.revisa(url, { b, maqueta: MAQUETA }); VELOCIDAD.guarda(MAQUETA ? null : dir, r.sello, url); r.notas.forEach(([n, t]) => nota(n, t)); } catch (e) { nota('AVISO', `Velocidad sin medir: ${e.message.split('\n')[0].slice(0, 90)}`); } };
  const tareas = [...PANTALLAS.map((x, i) => () => pantalla(x, i)), quieto, teclado, contacto];
  await Promise.all([0, 1, 2].map(async () => { while (tareas.length) await tareas.shift()(); }));
  for (const a of altos.values()) nota(a.nivel, `${a.en[0]}: ${a.x}${a.en.length > 1 ? ` (también en ${a.en.slice(1).join(', ')})` : ''}`);
  if (![...altos.values()].some((a) => a.nivel === 'FALLA')) nota('OK', 'En laptop, cada mensaje cabe entero con su imagen');
  await velocidad();
  await b.close();
  const orden = ['FALLA', 'AVISO', 'OK']; res.sort((x, y) => orden.indexOf(x.split(' ')[0]) - orden.indexOf(y.split(' ')[0]) || x.localeCompare(y));
  const fallas = res.filter((r) => r.startsWith('FALLA')).length, avisos = res.filter((r) => r.startsWith('AVISO')).length;
  console.log(`Revisión automática de ${url}\n${fallas} fallas · ${avisos} avisos\n` + res.join('\n'));
  console.log('\nNo mide: textos, diseño, Safari, un teléfono real ni si el mensaje del formulario llegó de verdad.');
  process.exitCode = fallas ? 2 : 0;
})().catch((e) => { console.error('No se pudo revisar:', e.message); process.exit(1); });
