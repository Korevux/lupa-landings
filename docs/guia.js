/* Motor de guías (método PISTA). No se toca para hacer una guía nueva: todo sale de contenido.js */
(() => {
  const G = window.GUIA, $ = q => document.querySelector(q);
  // Encendido desde el inicio; quien lo apaga no lo vuelve a oír al regresar. El navegador solo deja sonar después del primer toque: ahí se abre el audio
  let sonido = true, audio; try { sonido = localStorage.getItem('guia-sonido') !== 'no'; } catch {}
  const abreAudio = () => { if (!sonido) return; try { audio = audio || new AudioContext(); if (audio.state === 'suspended') audio.resume(); } catch {} };
  // de → a: tono al empezar y al terminar · espera: segundos antes de sonar, para no pisar el del toque
  const suena = (de, a = de * 1.5, { vol = .12, dura = .22, espera = 0 } = {}) => { if (!sonido || !audio) return; try { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + espera;
    o.type = 'sine'; o.frequency.setValueAtTime(de, t); o.frequency.exponentialRampToValueAtTime(a, t + dura * .55); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dura);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dura + .01); } catch {} };
  // Todo lo que se toca suena, y cada cosa distinto: seguir sube, atrás baja, omitir es corto y lo demás es un toque suave
  addEventListener('click', ev => { abreAudio(); const b = ev.target.closest?.('button,a,summary'); if (!b || b.id === 'sonido') return;
    if (b.id === 'atras') suena(620, 330, { vol: .11, dura: .2 }); else if (b.id === 'omitir') suena(430, 520, { vol: .08, dura: .12 });
    else if (b.matches('.boton:not(.dos)')) suena(440, 880, { dura: .2 }); else suena(560, 690, { vol: .08, dura: .11 }); }, true);
  const caja = $('#pantalla'), clave = 'guia6-' + G.id;
  let e = { n: 0, s: 0, r: {}, h: {} };          // n: pantalla · s: paso dentro de ella · r: respuestas · h: cuántos pasos se hicieron en cada pantalla
  try { const g = JSON.parse(localStorage.getItem(clave)); if (g && g.r && g.h && g.n >= 0) e = g; } catch {}
  const guarda = () => { try { localStorage.setItem(clave, JSON.stringify(e)); } catch {} };
  const lista = () => G.pantallas.filter(p => !p.solo || Object.entries(p.solo).every(([k, v]) => e.r[k] === v));

  // Un valor puede cambiar según lo que respondió la persona: { claude: '…', codex: '…' }
  const va = v => v && typeof v === 'object' && !Array.isArray(v) ? v[Object.values(e.r).find(r => Object.hasOwn(v, r))] : v;
  // {clave} se cambia por la respuesta guardada, con su nombre bonito si está en «palabras»
  const tx = t => String(va(t) ?? '').replace(/\{(\w+)\}/g, (_, k) => (G.palabras || {})[e.r[k]] || e.r[k] || '');
  const el = (etq, props = {}, ...hijos) => {
    if (props.textContent != null) props = { ...props, textContent: tx(props.textContent) };
    const x = Object.assign(document.createElement(etq), props);
    x.append(...hijos.filter(h => h != null)); return x;
  };
  const boton = (texto, alTocar, clase = 'boton') => el('button', { type: 'button', className: clase, textContent: texto, onclick: alTocar });
  const dice = (emocion, texto) => { $('#figura').dataset.emocion = emocion; if (!texto) return;
    const g = $('#globo'); g.textContent = tx(texto); g.classList.remove('habla'); void g.offsetWidth; g.classList.add('habla'); };   // salta para que se note que habló
  const quieto = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  // La pantalla nueva se abre como un lente desde donde se tocó (si el navegador no puede, cambia directo)
  let cambiando = false;
  const cambia = () => { if (!document.startViewTransition || quieto()) return pinta(true);
    cambiando = true; const v = document.startViewTransition(() => pinta(true)); caja.setAttribute('aria-busy', 'true');
    v.ready.catch(() => {}); v.updateCallbackDone.finally(() => { cambiando = false; }); v.finished.finally(() => caja.removeAttribute('aria-busy'));
    setTimeout(() => v.skipTransition(), 900); };   // en un equipo lento, no se espera al efecto
  const ir = (n, atras) => { if (cambiando) return; e.n = Math.max(0, Math.min(n, lista().length - 1)); const p = lista()[e.n]; e.s = atras && p.pasos && (e.h[G.pantallas.indexOf(p)] || 0) >= p.pasos.length ? p.pasos.length - 1 : 0; guarda(); cambia(); };
  const sigue = () => ir(e.n + 1);
  // Al pie de cada pantalla, siempre en el mismo sitio: «Atrás» y, donde se puede, «Omitir». Cada tipo dice qué hace omitir con omitible(función, texto)
  let saltar = null; const atras = el('button', { type: 'button', id: 'atras', textContent: '← Atrás' }), omite = el('button', { type: 'button', id: 'omitir', onclick: () => saltar && saltar() }), botonera = el('nav', { className: 'mueve' }, atras, omite);
  botonera.setAttribute('aria-label', 'Moverse por la guía');
  const omitible = (f, texto = 'Omitir') => { saltar = f; omite.hidden = !f; if (f) omite.textContent = tx(texto) + ' →'; };

  async function copia(texto) {
    try { await navigator.clipboard.writeText(texto); return true; } catch {}
    const t = el('textarea', { value: texto, readOnly: true }); t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(t); t.select(); t.setSelectionRange(0, texto.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); return ok;
  }
  const plegable = (titulo, ...dentro) => el('details', {}, el('summary', { textContent: titulo }), ...dentro);
  const ayudas = (pares, titulo = 'Me salió otra cosa', cara = 'confundido', frase = 'Tranquilo, esto tiene arreglo.') => {
    const d = plegable(titulo, el('dl', {}, ...va(pares).flatMap(([a, b, u]) => [el('dt', { textContent: a }), el('dd', { textContent: b }, u && el('a', { className: 'boton dos', href: u, target: '_blank', rel: 'noopener', textContent: 'Abrir la guía oficial' }))])));
    d.addEventListener('toggle', () => d.open && dice(cara, frase)); return d;
  };

  // Chispas: salen del centro de un elemento cuando algo se logra
  const chispas = de => { const c = de.getBoundingClientRect(), z = el('div', { className: 'chispas', ariaHidden: 'true' });
    z.style.left = c.left + c.width / 2 + 'px'; z.style.top = c.top + c.height / 2 + 'px';
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, d = 90 + Math.random() * 130, q = el('i'); q.style.cssText = `--dx:${Math.cos(a) * d | 0}px;--dy:${Math.sin(a) * d | 0}px;--c:${['#ffd23f', '#8ff0b5', '#fff'][i % 3]};animation-delay:${Math.random() * .12}s`; z.append(q); }
    document.body.append(z); setTimeout(() => z.remove(), 1500); };

  const casos = p => el('div', { className: 'casos' }, ...p.casos.map(([i, t]) => el('figure', {}, el('img', { src: i, alt: t, loading: 'lazy' }), el('figcaption', { textContent: t }))));
  const enlaces = p => (va(p.enlaces) || []).map(([t, u]) => el('a', { className: 'boton dos', href: u, target: '_blank', rel: 'noopener', textContent: t }));

  const tipos = {
    // Se tocan las frases con borde verde, en cualquier orden: una mano señala la siguiente y la lupa va sola. También se puede arrastrar la lupa. No se puede perder.
    // Lo que piensa el cliente y lo que dice el personaje salen debajo de la frase, donde la persona está mirando.
    juego(p) {
      // Con «opcional», la pantalla que sigue solo sale si la persona la pide
      const pasa = v => { if (p.opcional) e.r[p.opcional.guarda] = v; sigue(); };
      const pie = el('div', { className: 'pie' }), marca = el('b', { className: 'marca', textContent: `0/${p.trozos.length}` });
      const capa = oculta => {
        const c = el('div', { className: oculta ? 'rayos' : 'cara' }, el('div', { className: 'url' }, el('span', { textContent: p.url })));
        if (oculta) c.setAttribute('aria-hidden', 'true'); else { c.firstChild.append(marca); c.setAttribute('aria-live', 'polite'); }
        return c;
      };
      const cara = capa(false), rayos = capa(true), lupa = el('div', { id: 'lupa' }, el('i'));
      const trozos = p.trozos.map(t => {
        const dentro = () => [el('i', { textContent: t.texto }), el('em', { textContent: `Tu cliente piensa: «${t.piensa}»` }),
          el('span', { className: 'voz' }, el('img', { src: $('#figura .c-' + t.emocion).src, alt: '' }), el('b', { textContent: t.inspector }))];
        const b = el('button', { type: 'button', className: 'trozo ' + t.clase }, ...dentro());
        const r = el('div', { className: 'trozo ' + t.clase }, ...dentro(), el('strong', { textContent: t.piensa }));
        cara.append(b); rayos.append(r); return { ...t, b, r, visto: false };
      });
      const falsa = el('div', { className: 'falsa' }, cara, rayos, lupa);
      let x = 0, y = 0, cerca = null, reloj = 0, vuelve = 0, agarre = null, fin = false;
      const centro = t => { const i = t.b.firstChild; return [i.offsetLeft + t.b.offsetLeft + Math.min(i.offsetWidth, t.b.offsetWidth) / 2, t.b.offsetTop + i.offsetTop + i.offsetHeight / 2]; };
      const pone = (a, b, suave) => {
        x = Math.max(0, Math.min(a, falsa.clientWidth)); y = Math.max(0, Math.min(b, falsa.clientHeight));
        falsa.classList.toggle('suave', !!suave); falsa.style.setProperty('--x', x + 'px'); falsa.style.setProperty('--y', y + 'px');
      };
      const falta = () => trozos.find(t => !t.visto);
      // La mano señala siempre una sola frase: la siguiente
      const senala = () => { const f = falta(); trozos.forEach(t => t.b.classList.toggle('sigue', t === f)); };
      // Terminada la lectura, la lupa se achica y vuelve a su esquina para no tapar los textos
      const reposa = (suave = true) => { falsa.classList.add('quieta'); pone(falsa.clientWidth - 48, falsa.clientHeight - 50, suave); };
      const alRato = () => { clearTimeout(vuelve); vuelve = setTimeout(() => { if (agarre) return; reposa(); const f = falta(); if (!f) falsa.classList.add('guardada'); else f.b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 1000); };
      const despierta = () => { clearTimeout(vuelve); falsa.classList.remove('quieta'); };
      const suelta = () => { clearTimeout(reloj); cerca = null; lupa.classList.remove('leyendo'); };
      const atrapa = t => {
        suelta(); if (t.visto || fin) return; t.visto = true; [t.b, t.r].forEach(q => q.classList.add('visto'));
        const van = trozos.filter(q => q.visto).length; marca.textContent = `${van}/${trozos.length}`;
        lupa.classList.remove('pum'); void lupa.offsetWidth; lupa.classList.add('pum');
        try { navigator.vibrate && navigator.vibrate(35); } catch {} suena(520 + van * 130, undefined, { espera: .05 }); dice(t.emocion, p.avance[van - 1]); senala(); alRato();
        // No se arregla sola: la persona termina de leer y decide cuándo
        if (van === trozos.length) { fin = true; omitible(null); const b = boton(p.arreglar, () => { b.disabled = true; arregla(); }, 'boton i-magia'); pie.replaceChildren(b); setTimeout(() => b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 1100); }
      };
      // Si la lupa se queda un instante sobre una falla, la lee y la atrapa
      const mira = () => {
        const t = trozos.find(t => { if (t.visto) return false; const [a, b] = centro(t), i = t.b.firstChild; return Math.abs(a - x) < i.offsetWidth / 2 + 14 && Math.abs(b - y) < i.offsetHeight / 2 + 14; });
        if (t === cerca) return; suelta(); if (t) { cerca = t; lupa.classList.add('leyendo'); reloj = setTimeout(atrapa, 600, t); }
      };
      const lleva = t => { despierta(); pone(...centro(t), true); setTimeout(atrapa, 420, t); };
      lupa.onpointerdown = ev => { if (fin) return; ev.preventDefault(); despierta(); lupa.setPointerCapture(ev.pointerId); const c = falsa.getBoundingClientRect(); agarre = [ev.clientX - c.left - x, ev.clientY - c.top - y, false, ev.clientX, ev.clientY]; lupa.classList.add('agarrada'); };
      lupa.onpointermove = ev => { if (!agarre || (!agarre[2] && Math.hypot(ev.clientX - agarre[3], ev.clientY - agarre[4]) < 6)) return; agarre[2] = true; const c = falsa.getBoundingClientRect(); pone(ev.clientX - c.left - agarre[0], ev.clientY - c.top - agarre[1]); if (!fin) mira(); };
      // Un toque en la propia lupa, sin arrastrarla, busca la siguiente
      lupa.onpointerup = () => { const quieta = agarre && !agarre[2]; agarre = null; lupa.classList.remove('agarrada'); const t = falta(); if (quieta && t) lleva(t); else alRato(); };
      lupa.onpointercancel = () => { agarre = null; lupa.classList.remove('agarrada'); alRato(); };
      // Tocar una frase lleva la lupa ahí; tocar otra parte, a la siguiente
      falsa.onclick = ev => { if (fin || lupa.contains(ev.target)) return; const t = trozos.find(t => t.b.contains(ev.target) && !t.visto) || falta(); if (t) lleva(t); };
      // El texto malo se descifra hasta quedar arreglado
      const descifra = (i, texto) => new Promise(ok => {
        if (quieto()) { i.textContent = texto; return ok(); }
        const signos = '▚▞▙▟░▒'; let n = 0; const r = setInterval(() => { n += 2;
          i.textContent = texto.slice(0, n) + [...texto.slice(n, n + 5)].map(c => c === ' ' ? ' ' : signos[Math.random() * signos.length | 0]).join('');
          if (n >= texto.length) { clearInterval(r); i.textContent = texto; ok(); } }, 38);
      });
      const arregla = async () => {
        clearTimeout(vuelve); cara.removeAttribute('aria-live'); falsa.classList.add('arreglando'); dice('hallazgo', p.arregla); falsa.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await new Promise(r => setTimeout(r, 900));
        // Cada arreglo queda junto a lo que decía antes, para poder comparar
        for (const t of trozos) { t.b.classList.add('sano'); t.b.children[1].textContent = 'Antes: ' + t.texto; suena(700); await descifra(t.b.firstChild, t.mejor); await new Promise(r => setTimeout(r, 260)); }
        marca.textContent = 'PASA'; falsa.classList.add('lista'); suena(1040); chispas(falsa); dice('orgulloso', p.cierre); if (p.tituloFin) $('h1').textContent = p.tituloFin;
        pie.replaceChildren(boton(p.boton, () => pasa('no')), ...(p.opcional ? [boton(p.opcional.boton, () => pasa('si'), 'boton dos'), el('p', { className: 'nota', textContent: p.opcional.nota })] : [])); pie.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      omitible(() => pasa('no')); senala();
      requestAnimationFrame(() => reposa(false));
      return [falsa, pie];
    },
    // La persona responde y la página se arma: primero en el plano, donde corregir es fácil, y al final terminada y tocable.
    // contenido.js pone las preguntas y las funciones plano(r, loNuevo) y pagina(r), que devuelven HTML, y vive(caja, r), que la enciende.
    construye(p) {
      const r = {}, hoja = el('div', { className: 'boceto' }), voz = el('span'), zona = el('div', { className: 'pregunta' });
      const checks = el('ol', { className: 'checks' }, ...p.revisa.map(t => el('li', { textContent: t })));
      const obra = el('div', { className: 'obra' }, checks, hoja, voz), tramo = el('div', { className: 'tramo' }); let i = 0;
      hoja.setAttribute('aria-live', 'polite'); hoja.innerHTML = p.plano(r);
      const habla = (emocion, texto) => { voz.className = 'voz'; voz.replaceChildren(el('img', { src: $('#figura .c-' + emocion).src, alt: '' }), el('b', { textContent: texto })); void voz.offsetWidth; voz.className = 'voz ya'; };
      const pregunta = () => { const q = p.preguntas[i];
        zona.replaceChildren(el('h2', { textContent: q.titulo }), el('div', { className: q.dibujo ? 'tres dibujos' : 'tres' }, ...q.opciones.map(o => {
          const b = boton(o.texto, () => elige(q, o), 'ficha'); if (q.dibujo) b.insertAdjacentHTML('afterbegin', q.dibujo(o.valor)); return b; }))); };
      const elige = (q, o) => {
        if (p.preguntas[i] !== q) return; r[q.clave] = o.valor; checks.children[i++].className = 'ok'; suena(560 + i * 120, undefined, { espera: .1 });
        if (i === p.preguntas.length) return levanta();
        hoja.innerHTML = p.plano(r, q.clave); dice(q.emocion, `¡Bien! Van ${i} de ${p.preguntas.length}.`); habla(q.emocion, q.dice); pregunta();
        requestAnimationFrame(() => zona.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
      };
      const levanta = async () => {
        zona.replaceChildren(); omitible(null); voz.className = 'voz'; obra.classList.add('levanta'); dice('sospecha', p.levanta); obra.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await new Promise(ok => setTimeout(ok, 1500)); if (!obra.isConnected) return;
        obra.classList.remove('levanta'); obra.classList.add('lista'); hoja.removeAttribute('aria-live'); hoja.className = 'pagina'; hoja.innerHTML = p.pagina(r); p.vive(hoja, r);
        checks.lastChild.className = 'ok'; (hoja.querySelector('[data-sello]') || hoja).append(el('b', { className: 'pasa', textContent: p.sello })); $('h1').textContent = p.tituloFin; suena(1040); chispas(hoja); dice('orgulloso', p.cierre);
        zona.replaceChildren(el('p', { className: 'nota', textContent: p.nota })); tramo.append(boton(p.boton, sigue, 'boton fijo'));   // siempre a la vista, aunque la página sea larga
        $('h1').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      omitible(sigue, p.saltar); pregunta();
      tramo.append(obra, zona); return [tramo];
    },
    // Qué trae y por qué usarlo: tarjetas de una línea; el detalle va plegado
    trae: p => [el('ul', { className: 'trae' }, ...p.trae.map(([i, t]) => el('li', {}, el('span', { textContent: i, ariaHidden: 'true' }), el('b', { textContent: t })))), boton(p.boton, sigue), ...(p.info ? [ayudas(p.info[1], p.info[0], 'saluda', p.info[2])] : [])],
    // Un caso real: antes, después y dónde verlo
    caso: p => [casos(p), boton(p.boton, sigue), ...enlaces(p)],
    // Pide un dato corto (la dirección de la página). Se puede seguir sin él.
    dato(p) {
      const usa = v => { e.r[p.guarda] = v; e.r['hay_' + p.guarda] = v ? 'si' : 'no'; sigue(); };
      const i = el('input', { type: 'text', inputMode: 'url', id: 'dato', placeholder: p.ejemplo, value: e.r[p.guarda] || '', autocomplete: 'url', autocapitalize: 'none', spellcheck: false });
      const f = el('form', { noValidate: true, className: 'dato', onsubmit: ev => { ev.preventDefault(); const v = i.value.trim();
        if (!/^(https?:\/\/)?[^\s.\/]+(\.[^\s.\/]+)+([\/?#]\S*)?$/i.test(v)) { i.setAttribute('aria-invalid', 'true'); i.focus(); return dice('confundido', p.mal); }
        usa(/^https?:/i.test(v) ? v : 'https://' + v); } },
        el('label', { htmlFor: 'dato', textContent: p.etiqueta }), i, el('small', { textContent: p.nota }), el('button', { type: 'submit', className: 'boton', textContent: p.boton }));
      return [f, boton(p.sin, () => usa(''), 'boton dos')];
    },
    elige: p => [...p.opciones.map(o => {
      const b = boton('', () => { e.r[p.guarda] = o.valor; sigue(); }, 'opcion' + (o.ideal ? ' ideal' : ''));
      b.append(el('b', { textContent: o.texto }), el('span', { textContent: o.sub })); return b;
    }), ...(p.info ? [ayudas(p.info[1], p.info[0], 'saluda', 'Aquí te lo explico mejor.')] : [])],
    // Un paso a la vez: se hace, se marca con ✅ y aparece el siguiente.
    paso(p) {
      const N = p.pasos.length, llave = G.pantallas.indexOf(p), hechos = el('ol', { className: 'hechos' }), actual = el('div', { className: 'actual' });
      if (!(e.s < N)) e.s = 0;
      const hecho = (i, frase, omitido) => {
        if (i !== e.s) return;                                                 // un doble toque no salta pasos
        if (!omitido) suena(620 + i * 90, undefined, { espera: .12 }); e.h[llave] = Math.max(e.h[llave] || 0, i + 1); if (i + 1 >= N) return sigue();
        e.s = i + 1; guarda(); dibuja(); omitido ? dice('saluda', 'Vale, seguimos con este.') : dice('hallazgo', frase || '¡Bien! Sigue este.');
        actual.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); actual.focus({ preventScroll: true });
      };
      const accion = (x, i) => {
        // Quien vuelve atrás no tiene que descargar ni copiar otra vez
        const antes = (e.h[llave] || 0) > i, ya = (t, siempre) => { if (siempre || antes) f.push(boton(t, () => hecho(i, x.luego), 'boton dos')); };
        const base = va(x.copiar), f = [], texto = base && tx(base) + (x.agrega && e.r[x.agrega] ? ' ' + e.r[x.agrega] : '');
        if (x.copiar) {
          const corto = texto.length < 320, pre = el('pre', { textContent: texto });
          const ver = corto ? el('div', { className: 'frase' }, pre) : plegable('Ver el texto (no hace falta leerlo)', pre);
          const b = boton('Copiar', async () => {
            if (await copia(texto)) { b.textContent = 'Copiado'; b.classList.add('listo'); return setTimeout(hecho, 550, i, x.luego); }
            if (!corto) ver.open = true; dice('confundido', 'Tu navegador no me deja. Cópialo a mano.');
            b.replaceWith(boton('Ya lo copié', () => hecho(i, x.luego)));
          });
          b.classList.add('i-copiar'); f.push(...(corto ? [ver, b] : [b])); ya('Ya lo copié'); if (!corto) f.push(ver);
        } else if (x.enlaces) {
          f.push(el('div', { className: 'enlaces' }, ...x.enlaces.map(([t, u]) => el('a', { href: u, target: '_blank', rel: 'noopener', textContent: t, onclick: () => setTimeout(hecho, 400, i, x.luego) }))),
            boton('Ya tengo uno abierto', () => hecho(i, x.luego), 'boton dos'));
        } else if (x.descarga) {
          f.push(el('a', { className: 'boton i-bajar', href: x.descarga[1], download: x.descarga[1].startsWith('data:') ? G.id + '.zip' : '', textContent: x.descarga[0], onclick: () => setTimeout(hecho, 400, i, x.luego) })); ya(x.ya || 'Ya lo descargué', true);
        } else f.push(boton(x.boton || 'Ya lo hice', () => hecho(i, x.luego)), ...enlaces({ enlaces: x.ver }));   // «ver»: enlaces que ayudan sin dar el paso por hecho
        if (x.info) f.push(ayudas(x.info, 'Más info', 'saluda', 'Aquí te lo explico mejor.'));
        return f;
      };
      const dibuja = () => {
        const i = e.s, x = p.pasos[i];
        hechos.hidden = !i;
        // «Ya lo descargué» ya sirve para omitir ese paso. Quien ya tiene todo listo puede pasar la pantalla entera desde el primero
        if (x.descarga) omitible(null); else if (!i && p.yaEsta) omitible(sigue, p.yaEsta); else omitible(() => hecho(i, '', true));
        hechos.replaceChildren(...p.pasos.slice(0, i).map((h, j) => {
          const b = boton('', () => { e.s = j; guarda(); dibuja(); }, 'hecho'); b.append(el('span', { textContent: h.haz }), el('u', { textContent: 'Repetir' })); return el('li', {}, b);
        }));
        actual.replaceChildren(...(N > 1 ? [el('p', { className: 'cuenta', textContent: `Paso ${i + 1} de ${N}` })] : []),
          el('h2', { textContent: x.haz }), ...(va(x.nota) ? [el('p', { className: 'nota', textContent: x.nota })] : []), ...accion(x, i));
      };
      actual.tabIndex = -1; dibuja(); return [hechos, actual];
    },
    senal(p) {
      omitible(sigue);
      const d = ayudas(p.tropiezo); d.hidden = true;
      return [el('div', { className: 'chat' }, ...p.muestra.map(t => el('p', { textContent: t }))),
        el('div', { className: 'duo' }, boton('Sí 🎉', sigue),
          boton('No', () => { d.hidden = false; d.open = true; d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 'boton dos')), d];
    },
    final(p) {
      setTimeout(() => { const q = $('.sello'); if (q) { chispas(q); suena(880); } }, 350);
      const f = [el('div', { className: 'sello', textContent: p.sello })];
      if (p.historia) f.push(el('p', { textContent: p.historia }));
      if (p.casos) f.push(casos(p));
      if (p.porque) f.push(plegable(p.porque[0], ...p.porque.slice(1).map(t => el('p', { textContent: t }))));
      if (p.info) f.push(ayudas(p.info[1], p.info[0], 'sospecha', p.info[2]));
      f.push(...enlaces(p));
      f.push(boton('Empezar de nuevo', () => { e = { n: 0, s: 0, r: {}, h: {} }; ir(0); }, 'plano')); return f;
    }
  };

  function pinta(mueve) {
    const L = lista(); if (e.n >= L.length) e.n = L.length - 1;
    const p = L[e.n], fase = G.fases.indexOf(p.fase);
    atras.hidden = e.n === 0; omitible(null);
    $('#fases').replaceChildren(...G.fases.map((f, i) => {
      const li = el('li', { textContent: f, className: i < fase ? 'hecha' : i === fase ? 'actual' : '' });
      if (i === fase) li.setAttribute('aria-current', 'step'); return li;
    }));
    dice(p.emocion || 'saluda', p.inspector);
    caja.dataset.tipo = p.tipo;
    caja.replaceChildren(...(p.lema ? [el('p', { className: 'lema', textContent: p.lema })] : []), el('h1', { textContent: p.titulo }), ...(p.texto ? [el('p', { textContent: p.texto })] : []), ...tipos[p.tipo](p), botonera, ...(p.requisito ? [el('p', { className: 'requisito', textContent: p.requisito })] : []));
    if (mueve) { scrollTo(0, 0); caja.focus({ preventScroll: true }); }
  }
  $('#figura').innerHTML = window.PERSONAJE;
  $('#sonido').setAttribute('aria-pressed', sonido);
  $('#sonido').onclick = () => { sonido = !sonido; try { localStorage.setItem('guia-sonido', sonido ? 'si' : 'no'); } catch {} $('#sonido').setAttribute('aria-pressed', sonido); abreAudio(); suena(660); };
  atras.onclick = () => { if (e.s) { e.s--; guarda(); pinta(true); } else ir(e.n - 1, true); };
  // El mundo: la luz sigue al mouse o al dedo; en el teléfono, si nadie toca, pasea sola
  const dicen = $('.dicen'), raiz = document.documentElement.style, luz = (x, y) => { dicen.style.setProperty('--mx', x); dicen.style.setProperty('--my', y); };
  (G.pensamientos || []).forEach((t, i) => { const s = el('span', { textContent: t }); s.style.cssText = `left:${(i * 37 + 4) % 82}%;top:${(i * 61 + 7) % 95}%;--s:${[15, 24, 18, 32][i % 4]}px`; dicen.append(s); });
  addEventListener('pointerdown', ev => { raiz.setProperty('--ox', ev.clientX + 'px'); raiz.setProperty('--oy', ev.clientY + 'px'); luz(ev.clientX + 'px', ev.clientY + 'px'); }, { passive: true, capture: true });
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', ev => {
    dicen.classList.add('sigue'); luz(ev.clientX + 'px', ev.clientY + 'px'); if (quieto()) return;
    const f = $('.falsa,.obra'); if (!f) return; const c = f.getBoundingClientRect(), lim = v => Math.max(-1, Math.min(1, v)), k = $('.agarrada') ? 0 : 2.4;   // al arrastrar no se inclina
    f.style.setProperty('--ry', lim((ev.clientX - c.left - c.width / 2) / c.width) * k + 'deg'); f.style.setProperty('--rx', -lim((ev.clientY - c.top - c.height / 2) / c.height) * k + 'deg');
  }, { passive: true });
  else if (!quieto()) setInterval(() => document.hidden || luz(8 + Math.random() * 84 + '%', 8 + Math.random() * 84 + '%'), 3400);
  document.title = G.titulo; pinta(false);
})();
