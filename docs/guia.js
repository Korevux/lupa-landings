/* Motor de guías (método PISTA). No se toca para hacer una guía nueva: todo sale de contenido.js */
(() => {
  const G = window.GUIA, $ = q => document.querySelector(q);
  const caja = $('#pantalla'), clave = 'guia-' + G.id;
  let e = { n: 0, r: {} };                       // n: pantalla · r: respuestas de «elige»
  try { const g = JSON.parse(localStorage.getItem(clave)); if (g && g.r && g.n >= 0) e = g; } catch {}
  const guarda = () => { try { localStorage.setItem(clave, JSON.stringify(e)); } catch {} };
  const lista = () => G.pantallas.filter(p => !p.solo || Object.entries(p.solo).every(([k, v]) => e.r[k] === v));

  const el = (etq, props = {}, ...hijos) => {
    const x = Object.assign(document.createElement(etq), props);
    x.append(...hijos.filter(h => h != null)); return x;
  };
  const boton = (texto, alTocar, clase = 'boton') => el('button', { type: 'button', className: clase, textContent: texto, onclick: alTocar });
  const dice = (emocion, texto) => { $('#figura').dataset.emocion = emocion; if (texto) $('#globo').textContent = texto; };
  const ir = n => { e.n = Math.max(0, Math.min(n, lista().length - 1)); guarda(); pinta(true); };
  const sigue = () => ir(e.n + 1);

  async function copia(texto) {
    try { await navigator.clipboard.writeText(texto); return true; } catch {}
    const t = el('textarea', { value: texto, readOnly: true }); t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(t); t.select(); t.setSelectionRange(0, texto.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); return ok;
  }
  const plegable = (titulo, ...dentro) => el('details', {}, el('summary', { textContent: titulo }), ...dentro);
  const ayudas = (pares, titulo = 'Me salió otra cosa') => {
    const d = plegable(titulo, el('dl', {}, ...pares.flatMap(([a, b]) => [el('dt', { textContent: a }), el('dd', { textContent: b })])));
    d.addEventListener('toggle', () => d.open && dice('confundido', 'Tranquilo, esto tiene arreglo.')); return d;
  };

  const tipos = {
    juego(p) {
      const lente = el('div', { id: 'lente' }), pie = el('div'), fin = () => trozos.every(t => t.visto);
      const trozos = p.trozos.map(t => ({ ...t, visto: false }));
      const mano = () => { const s = trozos.find(t => !t.visto); trozos.forEach(t => t.b.classList.toggle('toca', t === s)); };
      const mira = t => {
        if (t.visto) return; t.visto = true; t.b.classList.add('visto'); t.b.classList.remove('toca');
        lente.style.opacity = 1;
        lente.style.transform = `translate(${Math.min(t.b.offsetWidth - 40, 250)}px,${t.b.offsetTop + 30}px)`;
        setTimeout(() => { lente.style.opacity = 0; }, 900);
        dice(t.emocion, t.inspector); mano();
        if (fin()) setTimeout(() => {
          dice('orgulloso', p.cierre); pie.replaceChildren(boton(p.boton, sigue)); pie.firstChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }, 1500);
      };
      trozos.forEach(t => {
        t.b = el('button', { type: 'button', className: 'trozo ' + t.clase }, el('i', { textContent: t.texto }), el('em', { textContent: '💭 ' + t.piensa }));
        t.b.onclick = ev => { ev.stopPropagation(); mira(t.visto ? trozos.find(x => !x.visto) || t : t); };
      });
      // Tocar en cualquier otra parte también avanza: aquí no se puede perder.
      const falsa = el('div', { className: 'falsa', onclick: () => { const s = trozos.find(t => !t.visto); if (s) mira(s); } },
        el('div', { className: 'url', textContent: p.url }), ...trozos.map(t => t.b), lente);
      mano(); pie.append(boton('Saltar', sigue, 'plano')); pie.firstChild.style.fontSize = '17px';
      return [falsa, pie];
    },
    elige: p => p.opciones.map(o => {
      const b = boton('', () => { e.r[p.guarda] = o.valor; sigue(); }, 'opcion' + (o.ideal ? ' ideal' : ''));
      b.append(el('b', { textContent: o.texto }), el('span', { textContent: o.sub })); return b;
    }),
    paso(p) {
      const fuera = [];
      if (p.pasos) fuera.push(el('ol', { className: 'pasos' }, ...p.pasos.map(t => el('li', {}, el('span', { textContent: t })))));
      const luego = el('div', { hidden: true });
      luego.style.cssText = 'gap:14px'; const abre = () => { luego.hidden = false; luego.style.display = 'grid'; };
      if (p.enlaces) luego.append(el('div', { className: 'enlaces' }, ...p.enlaces.map(([t, u]) => el('a', { href: u, target: '_blank', rel: 'noopener', textContent: t }))));
      luego.append(boton(p.boton || 'Ya lo hice', sigue, 'boton' + (p.enlaces ? ' dos' : '')));
      if (p.copiar) {
        const ver = plegable('Ver el texto que copias', el('pre', { textContent: p.copiar }));
        const b = boton('📋 Copiar', async () => {
          if (await copia(p.copiar)) { b.textContent = '✅ Copiado'; b.classList.add('listo'); dice('hallazgo', p.copiado || 'Copiado. Ahora pégalo.'); }
          else { ver.open = true; dice('confundido', 'Tu navegador no me deja. Copia el texto de abajo.'); }
          abre();
        });
        fuera.push(b, luego, ver);
      } else if (p.descarga) {
        fuera.push(el('a', { className: 'boton', href: p.descarga[1], download: '', textContent: '⬇️ ' + p.descarga[0], onclick: () => { dice('hallazgo', p.copiado); abre(); } }), luego);
      } else { abre(); fuera.push(luego); }
      if (p.tropiezo) fuera.push(ayudas(p.tropiezo, 'Necesito ayuda'));
      return fuera;
    },
    senal(p) {
      const d = ayudas(p.tropiezo); d.hidden = true;
      return [el('div', { className: 'chat' }, ...p.muestra.map(t => el('p', { textContent: t }))),
        el('div', { className: 'duo' }, boton('Sí 🎉', sigue),
          boton('No', () => { d.hidden = false; d.open = true; d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 'boton dos')), d];
    },
    final(p) {
      const f = [el('div', { className: 'sello', textContent: p.sello })];
      if (p.historia) f.push(el('p', { textContent: p.historia }));
      if (p.casos) f.push(el('div', { className: 'casos' }, ...p.casos.map(([i, t]) => el('figure', {}, el('img', { src: i, alt: t, loading: 'lazy' }), el('figcaption', { textContent: t })))));
      if (p.porque) f.push(plegable(p.porque[0], ...p.porque.slice(1).map(t => el('p', { textContent: t }))));
      if (p.enlaces) f.push(...p.enlaces.map(([t, u]) => el('a', { className: 'boton dos', href: u, target: '_blank', rel: 'noopener', textContent: t })));
      f.push(boton('Empezar de nuevo', () => { e = { n: 0, r: {} }; ir(0); }, 'plano')); return f;
    }
  };

  function pinta(mueve) {
    const L = lista(); if (e.n >= L.length) e.n = L.length - 1;
    const p = L[e.n], fase = G.fases.indexOf(p.fase);
    $('#atras').hidden = e.n === 0;
    $('#fases').replaceChildren(...G.fases.map((f, i) => {
      const li = el('li', { textContent: f, className: i < fase ? 'hecha' : i === fase ? 'actual' : '' });
      if (i === fase) li.setAttribute('aria-current', 'step'); return li;
    }));
    dice(p.emocion || 'saluda', p.inspector);
    caja.dataset.tipo = p.tipo;
    caja.replaceChildren(el('h1', { textContent: p.titulo }), ...(p.texto ? [el('p', { textContent: p.texto })] : []), ...tipos[p.tipo](p));
    if (mueve) { scrollTo(0, 0); caja.focus({ preventScroll: true }); }
  }
  $('#figura').innerHTML = window.PERSONAJE;
  $('#atras').onclick = () => ir(e.n - 1);
  document.title = G.titulo; pinta(false);
})();
