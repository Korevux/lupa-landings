/* TODO el contenido de esta guía. El motor no se toca. {donde} se cambia por la herramienta elegida (ver «palabras»). */
// Cómo se abre cada una en VS Code, según su ayuda oficial: code.claude.com/docs/es/vs-code y learn.chatgpt.com/docs/codex/ide
const LISTO = {
  claude: [
    ['¿Dónde está «Extensiones»?', 'A la izquierda, el ícono de los cuadritos. Busca ahí «Claude Code».'],
    ['Quiero verlo paso a paso', 'La guía oficial lo explica en español.', 'https://code.claude.com/docs/es/vs-code'],
    ['Uso la terminal', 'También vale. Toca «Ya lo tengo» y sigue.']],
  codex: [
    ['¿Dónde está «Extensiones»?', 'A la izquierda, el ícono de los cuadritos. Busca ahí «Codex».'],
    ['Quiero verlo paso a paso', 'La guía oficial lo explica, en inglés.', 'https://learn.chatgpt.com/docs/codex/ide'],
    ['Uso la terminal', 'También vale. Toca «Ya lo tengo» y sigue.']]
};
const ABRIR = {
  claude: [
    ['No veo el destello naranja', 'Sale solo con un archivo abierto. Crea uno: Archivo, Nuevo archivo de texto.'],
    ['Me pide iniciar sesión', 'Toca «Claude.ai subscription» y entra con tu cuenta de Claude.'],
    ['Uso la terminal', 'También vale: entra en la carpeta y escribe «claude».']],
  codex: [
    ['No veo el ícono', 'Pulsa Ctrl+Mayús+P (en Mac, Cmd+Mayús+P) y escribe «Codex: Open Codex Sidebar».'],
    ['Me pide iniciar sesión', 'Entra con tu cuenta de ChatGPT.'],
    ['Uso la terminal', 'También vale: entra en la carpeta y escribe «codex».']]
};
// Los pasos de instalar son iguales con o sin página; solo cambia el tercero.
const instalar = (tengo, haz, nota, extra) => ({ tipo: 'paso', fase: 'Tu página', solo: { tengo }, emocion: 'saluda',
  titulo: 'Instala Lupa', inspector: 'Un paso a la vez. Se hace una sola vez.',
  pasos: [
    { haz: 'Ten listo VS Code', nota: { claude: 'Es un programa gratis. Ábrelo, entra en Extensiones e instala «Claude Code», de Anthropic.', codex: 'Es un programa gratis. Ábrelo, entra en Extensiones e instala «Codex», de OpenAI.' }, boton: 'Ya lo tengo', luego: '¡Bien! Ahora descárgame.', ver: [['Descargar VS Code', 'https://code.visualstudio.com/download']], info: LISTO },
    { haz: 'Descarga Lupa', nota: 'No lo abras ni lo muevas. {donde} lo hace por ti.', descarga: ['Descargar', 'lupa.zip'], ya: 'Ya lo descargué', luego: '¡Bien! Déjalo donde se guardó.', info: [
      ['¿Qué trae el archivo?', 'Las instrucciones de Lupa. No es un programa: las lee {donde}, no tú.'],
      ['Ya lo abrí y vi muchos archivos', 'No pasa nada. Ciérralos y sigue.'],
      ['Estoy en el teléfono', 'Esto se hace en la computadora. Envíate el enlace de esta guía y ábrelo allá.']] },
    { haz, nota, boton: 'Ya está abierta', info: [
      ['¿Dónde está «Abrir carpeta»?', 'En VS Code, arriba: Archivo, Abrir carpeta. Si pregunta si confías en ella, acepta: es tuya.'], ...extra] },
    { haz: 'Abre {donde} ahí', nota: { claude: 'Abre o crea un archivo y toca el destello naranja, arriba a la derecha.', codex: 'Toca el ícono de Codex en VS Code.' }, boton: 'Ya está abierto', info: ABRIR },
    { haz: 'Copia esta frase', copiar: 'Busca lupa.zip en mis Descargas o aquí (quizá ya es una carpeta lupa). Descomprímelo en esta carpeta y sigue su INSTALAR.md', luego: '¡Copiada! Ahora pégala.' },
    { haz: 'Pégala en {donde}, envía y espera el ✅', boton: 'Me salió el ✅', info: [
      ['Me pide permiso', 'Es normal: va a copiar los archivos de Lupa. Lee lo que pide y acepta.'],
      ['No me pidió permiso', 'También vale. Si salió el ✅, sigue.'],
      ['No encuentra el archivo', 'Arrastra lupa.zip a la carpeta de tu página y pega la frase otra vez.'],
      ['Dice que ya existe', 'Ya tenías una versión. Dile: «Guarda una copia y reemplázala».']] },
    { haz: 'Cierra VS Code y ábrelo otra vez en la misma carpeta', nota: 'Así {donde} reconoce a Lupa.', boton: 'Listo, está abierto', info: [
      ['Uso la terminal', 'Cierra {donde} y ábrelo otra vez en la misma carpeta.']] }
  ] });

/* ---- La inmobiliaria que se construye en el juego: «Umbral», negocio inventado ---- */
const QUIEN = {
  primera: ['Parejas que compran por primera vez', 'Tu primer apartamento, listo para mudarte'],
  familia: ['Familias que ya no caben', 'El cuarto que le falta a tu familia'],
  renta: ['Quien compra para alquilar', 'Un apartamento listo para alquilar']
};
const DUDA = {
  costos: ['Que salgan costos escondidos', 'Te damos el precio total por escrito antes de reservar.'],
  fotos: ['Que no sea como en las fotos', 'Las fotos son del apartamento que vas a visitar.'],
  papeles: ['Que los papeles no estén bien', 'Ves los papeles al día antes de pagar.']
};
// fondo, tinta, acento (botones) y letra que va sobre la tinta y el acento
const IDEA = {
  sol: ['Mira cómo le da el sol', 'radial-gradient(75% 60% at 60% 45%,#fff6e2,#ffd79a)', '#3a1d08', '#a8400f', '#fff'],
  cuota: ['Parte de tu cuota', 'radial-gradient(75% 60% at 60% 45%,#f4fffb,#a9e3d3)', '#0a2f2f', '#0b6660', '#fff'],
  camino: ['Tu camino de cada día', 'radial-gradient(75% 60% at 60% 45%,#1d5670,#0a2033)', '#f3fbff', '#ffd23f', '#0b1d22']
};
// Hechas en 3D (fuente/casas3d). Cada idea tiene 3 imágenes con el mismo encuadre: al tocar cambia una por otra sin saltar
const CASA = {
  sol: ['img/casa-sol-1.webp', 'img/casa-sol-2.webp', 'img/casa-sol-3.webp'],
  cuota: ['img/casa-cuota-1.webp', 'img/casa-cuota-2.webp', 'img/casa-cuota-3.webp'],
  camino: ['img/casa-camino-1.webp', 'img/casa-camino-2.webp', 'img/casa-camino-3.webp']
};
// Se bajan mientras la persona juega con las frases, para que ninguna aparezca tarde
addEventListener('load', () => Object.values(CASA).flat().forEach(s => { new Image().src = s; }));
const foto = (k, n) => `<img src="${CASA[k][n]}" alt="" width="560" height="${k === 'sol' ? 504 : 408}">`;
// Lo que se toca: rótulo y, por cada botón, [dato, botón de pedir, mensaje que recibe el negocio]
const TOCA = {
  sol: ['¿A qué hora lo quieres ver?', {
    '8 am': ['El sol entra por el ventanal del fondo.', 'Visitarlo a las 8 am', 'Hola, quiero visitar el apartamento a las 8 am.'],
    '1 pm': ['Luz clara en toda la sala.', 'Visitarlo a la 1 pm', 'Hola, quiero visitar el apartamento a la 1 pm.'],
    '7 pm': ['El atardecer tiñe el piso de naranja.', 'Visitarlo a las 7 pm', 'Hola, quiero visitar el apartamento a las 7 pm.'] }],
  cuota: ['¿Cuánto puedes pagar al mes?', {
    '$300': ['Te alcanza para 1 cuarto.', 'Ver los de 1 cuarto', 'Hola, puedo pagar $300 al mes. Quiero ver los de 1 cuarto.'],
    '$450': ['Te alcanza para 2 cuartos.', 'Ver los de 2 cuartos', 'Hola, puedo pagar $450 al mes. Quiero ver los de 2 cuartos.'],
    '$600': ['Te alcanza para 3 cuartos.', 'Ver los de 3 cuartos', 'Hola, puedo pagar $600 al mes. Quiero ver los de 3 cuartos.'] }],
  camino: ['¿A dónde vas cada día?', {
    Trabajo: ['Llegas en 18 minutos en carro.', 'Ver el que queda a 18 min', 'Hola, quiero visitar el apartamento a 18 minutos de mi trabajo.'],
    Colegio: ['Llegas en 6 minutos a pie.', 'Ver el que queda a 6 min', 'Hola, quiero visitar el apartamento a 6 minutos del colegio.'],
    Mercado: ['Llegas en 5 minutos a pie.', 'Ver el que queda a 5 min', 'Hola, quiero visitar el apartamento a 5 minutos del mercado.'] }]
};
// El plano: arriba el borrador que sirve para cualquiera; cada respuesta lo corrige antes de construir
const plano = (r, nuevo) => {
  const q = QUIEN[r.quien], d = DUDA[r.duda], n = k => nuevo === k ? ' nuevo' : '';
  return `<small class="${n('quien')}">${q ? 'Para: ' + q[0] : 'Para: todo el mundo'}</small>
    <h3 class="${(q ? 'bien' : 'mal') + n('quien')}">${q ? q[1] : 'Soluciones inmobiliarias a tu medida'}</h3>
    <p class="${(d ? 'bien' : 'mal') + n('duda')}">${d ? d[1] : 'Somos los mejores de la ciudad.'}</p>
    <div class="hueco">Aquí va la idea</div>`;
};
const pagina = r => {
  const [, fondo, tinta, acento, sobre] = IDEA[r.idea], [rotulo, casos] = TOCA[r.idea];
  return `<div class="negocio" style="--f:${fondo};--t:${tinta};--a:${acento};--s:${sobre}"><small>Umbral, apartamentos</small><h3>${QUIEN[r.quien][1]}</h3><p>${DUDA[r.duda][1]}</p><div class="dibujo" data-sello><div class="lienzo">${[0, 1, 2].map(n => foto(r.idea, n)).join('')}</div></div>
    <div class="toca"><fieldset><legend>${rotulo}</legend>${Object.keys(casos).map((x, i) => `<button type="button" data-v="${x}" aria-pressed="${!i}">${x}</button>`).join('')}</fieldset><p class="dato2"></p><button type="button" class="pedir"></button><p class="wa" hidden></p></div></div>`;
};
// Enciende la página terminada: lo que se toca cambia la imagen, el botón y el pedido que recibe el negocio
const vive = (caja, r) => {
  const $ = q => caja.querySelector(q), casos = TOCA[r.idea][1], botones = [...caja.querySelectorAll('[data-v]')], fotos = caja.querySelectorAll('.lienzo img');
  const pinta = i => {
    const [dato, boton, pedido] = casos[botones[i].dataset.v];
    botones.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); fotos.forEach((x, j) => x.classList.toggle('ve', j === i));
    $('.dato2').textContent = dato; $('.pedir').textContent = boton; $('.wa').textContent = 'Al negocio le llega: «' + pedido + '»'; $('.wa').hidden = true;
  };
  botones.forEach((b, i) => b.onclick = () => pinta(i));
  $('.pedir').onclick = () => { $('.wa').hidden = false; $('.wa').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  pinta(0);
};
const opciones = o => Object.entries(o).map(([valor, [texto]]) => ({ valor, texto }));

window.GUIA = {
  id: 'lupa',
  titulo: 'Lupa: revisa tu página o créala bien desde el principio',
  descripcion: '¿Ya tienes página? Lupa te dice qué falla. ¿Todavía no? Te ayuda a hacerla bien desde el principio. Pruébalo jugando.',
  url: 'https://korevux.github.io/lupa-landings/',
  fases: ['Juega', 'Elige', 'Tu página'],
  // Lo que piensa un cliente y no dice: se ve en el fondo, donde pasa la luz
  pensamientos: ['¿Qué venden?', '¿Cuánto cuesta?', 'No entendí', '¿Será verdad?', 'Me voy', '¿Dónde hago clic?', 'Se parece a otra', '¿Quién está detrás?', 'Lo veo después', '¿Tienen fotos?', 'No confío', '¿Y ahora qué?', 'Muy largo, no leo', '¿Y si no llega?', 'Mejor pregunto en otro lado', '¿Esto es para mí?'],
  palabras: { claude: 'Claude Code', codex: 'Codex' },
  pantallas: [
    { tipo: 'juego', fase: 'Juega', emocion: 'sospecha',
      lema: 'Lupa revisa tu página o te ayuda a crearla', titulo: 'Toca las 3 frases con borde verde',
      inspector: 'Soy Lupa. Mira qué espanta clientes aquí.', requisito: 'Lupa es gratis. Necesitas una computadora con Claude Code (plan Claude Pro) o Codex (tu plan de ChatGPT).',
      url: 'umbral-apartamentos', avance: ['¡Una! Te faltan 2.', '¡Otra! Te falta 1.', '¡Las 3! Toca el botón amarillo.'], arreglar: 'Arreglar las 3 frases', arregla: 'Mira cómo cambian.',
      trozos: [
        { clase: 'titulo', texto: 'Hacemos realidad tus sueños', mejor: 'Apartamentos de 1 a 3 cuartos, listos para mudarte', piensa: 'No entendí qué vendes.', emocion: 'sospecha', inspector: '¿Sueños? ¿Vendes almohadas?' },
        { clase: 'texto', texto: 'Más de 10.000 familias felices', mejor: 'Mira 12 fotos reales de cada apartamento', piensa: '¿Y cómo sé que es verdad?', emocion: 'susto', inspector: '¡Diez mil! Y ni una foto.' },
        { clase: 'boton-falso', texto: 'Enviar', mejor: 'Agendar visita por WhatsApp', piensa: '¿Enviar qué? ¿A quién?', emocion: 'hallazgo', inspector: 'Yo no toco botones misteriosos.' }
      ],
      tituloFin: 'Ahora sí se entiende qué vende', cierre: 'Esto hago con la que ya tienes. Falta lo mejor.', boton: 'Ahora, construir una' },

    { tipo: 'construye', fase: 'Juega', emocion: 'saluda',
      titulo: 'Construye una con Lupa', inspector: 'Primero el plano. Ahí corregir es fácil.',
      revisa: ['A quién', 'Qué le preocupa', 'La idea', 'Revisión final'],
      preguntas: [
        { clave: 'quien', titulo: '¿A quién le vendes?', opciones: opciones(QUIEN), emocion: 'sospecha', dice: 'Si le hablas a todos, nadie se siente llamado.' },
        { clave: 'duda', titulo: '¿Qué le preocupa?', opciones: opciones(DUDA), emocion: 'hallazgo', dice: 'Respóndele antes de que pregunte.' },
        { clave: 'idea', titulo: 'Lupa te trae 3 ideas. Elige una', opciones: opciones(IDEA), dibujo: v => foto(v, v === 'cuota' ? 2 : 0) }
      ],
      plano, pagina, vive, levanta: 'Reviso todo antes de mostrarla…', sello: 'PASA',
      tituloFin: 'Toca tu página: ya funciona', cierre: 'Salió de tus respuestas: a quién, qué le preocupa y la idea.',
      nota: 'Es un ejemplo corto. Con la tuya, Lupa pregunta más y tú eliges entre 3 diseños.', boton: 'Seguir' },

    { tipo: 'caso', fase: 'Juega', emocion: 'susto',
      titulo: 'A mi propia idea le dijo «No pasa»', inspector: 'Ni a quien me creó le perdono una.',
      texto: 'Había ganado una votación, pero parecía plantilla. La rehíce con Lupa y hoy está publicada.',
      // La misma parte en las dos, los pedidos de hoy: la maqueta votada y atentify.com el 2026-12-26,
      casos: [['img/antes.webp', 'Antes: solo miras'], ['img/despues.webp', 'Después: tú confirmas']],
      boton: 'Quiero la mía', enlaces: [['Ver la página real', 'https://atentify.com']] },

    { tipo: 'elige', fase: 'Elige', guarda: 'tengo', emocion: 'saluda',
      titulo: '¿Ya tienes una página?', inspector: 'Las dos respuestas sirven.',
      opciones: [
        { valor: 'si', ideal: true, texto: 'Sí, ya tengo', sub: 'Lupa te dice qué falla y lo arregla contigo.' },
        { valor: 'no', texto: 'Todavía no', sub: 'Lupa te ayuda a hacerla bien desde el principio.' }
      ] },
    { tipo: 'elige', fase: 'Elige', guarda: 'donde', emocion: 'saluda',
      titulo: '¿Cuál usas?', inspector: 'Sirvo en los dos.',
      opciones: [
        { valor: 'claude', ideal: true, texto: 'Claude Code', sub: 'Con tu plan Claude Pro, en la computadora.' },
        { valor: 'codex', texto: 'Codex', sub: 'Con tu plan de ChatGPT, en la computadora.' }
      ], info: ['Todavía no tengo ninguno', [
        ['Pago Claude Pro', 'Elige Claude Code. En el paso que sigue te digo cómo instalarlo.'],
        ['Pago ChatGPT', 'Elige Codex. En el paso que sigue te digo cómo instalarlo.'],
        ['No pago ninguno', 'Necesitas uno de los dos: Lupa trabaja dentro de ellos.']]] },
    { tipo: 'dato', fase: 'Elige', solo: { tengo: 'si' }, guarda: 'url', emocion: 'sospecha',
      titulo: '¿Cuál es su dirección?', inspector: 'La voy a mirar como un cliente apurado.',
      etiqueta: 'Dirección de tu página', ejemplo: 'mipagina.com', nota: 'Solo se guarda en tu navegador.', boton: 'Seguir', sin: 'No está en internet',
      mal: 'Escríbela así: mipagina.com' },

    /* Los pasos salen de uno en uno: al hacer uno se marca y aparece el siguiente. */

    instalar('si', 'Abre en VS Code la carpeta de tu página', '¿La hiciste en otra herramienta? Usa una carpeta vacía.',
      [['¿Y cómo la ve, si la carpeta está vacía?', 'Por su dirección. Te da los textos nuevos para que los pegues tú.']]),
    instalar('no', 'Crea una carpeta vacía y ábrela en VS Code', 'Llámala «mi-pagina». Ahí se va a guardar tu página.', []),
    { tipo: 'paso', fase: 'Tu página', solo: { tengo: 'si' }, emocion: 'sospecha',
      titulo: 'Revisemos tu página', inspector: 'Ya estoy instalado. ¡A trabajar!',
      pasos: [
        { haz: 'Copia esta frase', copiar: { claude: 'Pásale la Lupa a mi landing', codex: '$metodo-landings Pásale la Lupa a mi landing' }, agrega: 'url', luego: '¡Copiada! Ahora pégala.' },
        { haz: 'Pégala en {donde} y envía', boton: 'Ya respondió', info: [
          ['Me pide permiso', 'Va a abrir tu página. Acepta.'],
          ['No puede abrir mi página', 'Pon sus archivos o unas capturas en la carpeta y pega la frase otra vez.'],
          ['No sabe qué es Lupa', 'Cierra {donde} del todo y ábrelo otra vez.']] }
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { tengo: 'no' }, emocion: 'saluda',
      titulo: 'Crea tu página', inspector: 'Primero pregunto. Después se construye.',
      pasos: [
        { haz: 'Copia esta frase', copiar: { claude: 'Landing nueva', codex: '$metodo-landings Landing nueva' }, luego: '¡Copiada! Ahora pégala.' },
        { haz: 'Pégala en {donde} y envía', boton: 'Ya la envié', info: [
          ['No sabe qué es', 'Cierra {donde} del todo y ábrelo otra vez.']] },
        { haz: 'Responde sus preguntas y elige la idea que más te guste', boton: 'Ya elegí', info: [
          ['Me enseña un plan', 'Léelo. Si es tu negocio, acéptalo; si no, dile qué cambiar.'],
          ['No tengo fotos ni logo', 'Sigue igual: deja el espacio marcado y las pones después.'],
          ['Se me acabó el uso', 'Espera a que se renueve tu plan y escribe: «Sigue con mi landing».']] }
      ] },

    /* Señal: cómo saber que funcionó, con la página propia */
    { tipo: 'senal', fase: 'Tu página', solo: { tengo: 'si' }, emocion: 'sospecha',
      titulo: '¿Te salió algo así?', texto: 'Busca en tu página el texto que sale después de «Dice». Si está ahí, Lupa la leyó.', inspector: 'Compara con lo tuyo.',
      muestra: ['🔴 Frénala', '🔍 Pista 1: no dice qué vendes', 'Dice: «Hacemos realidad tus sueños»', 'Tu cliente piensa: «No entendí qué vendes.»', 'Cámbialo por: «Apartamentos de 1 a 3 cuartos, listos para mudarte»'],
      tropiezo: [
        ['Salió 🟡 o 🟢', 'También vale: encontró poco o nada grave. Toca «Sí».'],
        ['Salieron 1 o 2 pistas', 'Está bien: Lupa no rellena. Toca «Sí».'],
        ['Ese texto no está en mi página', 'Escríbele: «Usa solo lo que ves en mi página».'],
        ['Respondió otra cosa', 'Cierra {donde}, ábrelo otra vez y pega la frase de nuevo.']
      ] },
    // Quien la creó también comprueba: la abre y la mira con lo aprendido en el juego
    { tipo: 'senal', fase: 'Tu página', solo: { tengo: 'no' }, emocion: 'sospecha',
      titulo: '¿Ya ves tu página?', texto: 'Escríbele: «Abre mi página en el navegador». Mírala como en el juego.', inspector: 'Ahora el cliente eres tú.',
      muestra: ['✅ Revisa esto', 'Se entiende qué vendes', 'Responde lo que le preocupa a tu cliente', 'El botón dice qué pasa al tocarlo'],
      tropiezo: [
        ['Solo veo la primera parte', 'Es normal, primero eliges la idea. Escríbele: «Sigue con mi landing».'],
        ['No se abre', 'Escríbele: «¿En qué archivo está? Ábrelo tú».'],
        ['Algo de la lista no se cumple', 'Escríbele: «Pásale la Lupa a mi landing».']
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { tengo: 'si' }, emocion: 'hallazgo',
      titulo: '¡Funciona!', inspector: '¡Vamos por la primera!',
      pasos: [{ haz: 'Responde «sí» en {donde} y arregla la primera', nota: 'Es la que más ventas frena. Una a la vez, y tú decides.', boton: 'Terminar', info: [
        ['Mi página está hecha en otra herramienta', 'Pídele: «Dame el texto nuevo para pegarlo yo».'],
        ['Mi página sigue igual', 'El cambio quedó en tu carpeta. Escríbele: «Ayúdame a publicarlo».'],
        ['No me gustó un arreglo', 'Escríbele: «Déjalo como estaba».'],
        ['Ya la voy a publicar', 'Pide «Lupa completa». Tarda más y gasta más de tu plan.']] }] },

    { tipo: 'final', fase: 'Tu página', emocion: 'orgulloso',
      titulo: 'Ya sabes mirar como tu cliente', inspector: '¡Buen trabajo, colega!', sello: 'CASO CERRADO',
      texto: { claude: '¿Te faltan las páginas legales? Escríbele: «Prepara mis páginas legales» y te hace los borradores.', codex: '¿Te faltan las páginas legales? Escríbele: «$metodo-landings Prepara mis páginas legales» y te hace los borradores.' },
      porque: ['¿En qué se basa Lupa?', 'Son más de 50 criterios sobre cómo la gente lee, decide y compra. Los principales dicen en qué estudio se apoyan y qué tan fuerte es la prueba.', 'No garantiza ventas: te muestra lo que no estás viendo.'],
      // Opcional: solo para quien paga los dos. Uno crea y el otro revisa, en cualquier orden
      info: ['¿Tienes Claude Code y Codex?', [
        ['Crea con uno y que el otro la revise', 'Una segunda mirada ve lo que la primera dejó pasar. Es opcional y gasta de los dos planes.'],
        [{ claude: '1. Abre Codex en esta misma carpeta', codex: '1. Abre Claude Code en esta misma carpeta' }, 'Escríbele: «Sigue el INSTALAR.md de la carpeta lupa». Cuando salga ✅, ciérralo y ábrelo otra vez.'],
        ['2. Pídele que la revise', { claude: 'Escríbele: «$metodo-landings Pásale la Lupa a mi landing». Que no arregle nada.', codex: 'Escríbele: «Pásale la Lupa a mi landing». Que no arregle nada.' }],
        ['3. Vuelve a {donde} con las pistas', 'Pégaselas y que las arregle él. Si los dos cambian la página, se pisan.']
      ], 'Dos detectives ven más que uno.'],
      enlaces: [['Ver los criterios y recibir mejoras', 'https://github.com/Korevux/lupa-landings']] }
  ]
};
