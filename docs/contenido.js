/* TODO el contenido de esta guía. El motor no se toca. {donde} se cambia por la herramienta elegida (ver «palabras»). */
// Los pasos de instalar son iguales con o sin página; solo cambia el segundo.
const instalar = (tengo, haz, nota, extra) => ({ tipo: 'paso', fase: 'Tu página', solo: { tengo }, emocion: 'saluda',
  titulo: 'Instala Lupa', inspector: 'Un paso a la vez. Se hace una sola vez.',
  pasos: [
    { haz: 'Descarga Lupa', nota: 'No lo abras ni lo muevas. {donde} lo hace por ti.', descarga: ['Descargar', 'lupa.zip'], ya: 'Ya lo descargué', luego: '¡Bien! Déjalo donde se guardó.', info: [
      ['¿Qué trae el archivo?', 'Las instrucciones de Lupa. No es un programa: las lee {donde}, no tú.'],
      ['Ya lo abrí y vi muchos archivos', 'No pasa nada. Ciérralos y sigue.'],
      ['Estoy en el teléfono', 'Esto se hace en la computadora. Envíate el enlace de esta guía y ábrelo allá.']] },
    { haz, nota, boton: 'Ya está abierto', info: [
      ['¿Cómo abro {donde} en una carpeta?', 'En VS Code: Archivo, Abrir carpeta. Elige la carpeta y abre {donde} ahí.'], ...extra] },
    { haz: 'Copia esta frase', copiar: 'Busca lupa.zip en mis Descargas o aquí (quizá ya es una carpeta lupa). Descomprímelo en esta carpeta y sigue su INSTALAR.md', luego: '¡Copiada! Ahora pégala.' },
    { haz: 'Pégala en {donde}, envía y espera el ✅', boton: 'Me salió el ✅', info: [
      ['Me pide permiso', 'Es normal: va a copiar los archivos de Lupa. Lee lo que pide y acepta.'],
      ['No encuentra el archivo', 'Arrastra lupa.zip a la carpeta de tu página y pega la frase otra vez.'],
      ['Dice que ya existe', 'Ya tenías una versión. Dile: «Guarda una copia y reemplázala».']] },
    { haz: 'Cierra {donde} y ábrelo otra vez en la misma carpeta', nota: 'Así reconoce a Lupa.', boton: 'Listo, está abierto' }
  ] });

window.GUIA = {
  id: 'lupa',
  titulo: 'Lupa: revisa tu página antes que tu cliente',
  descripcion: 'Juega 1 minuto y revisa tu página web con IA, como la ve un cliente desconfiado.',
  url: 'https://korevux.github.io/lupa-landings/',
  fases: ['Juega', 'Elige', 'Tu página'],
  palabras: { claude: 'Claude Code', codex: 'Codex' },
  pantallas: [
    { tipo: 'juego', fase: 'Juega', emocion: 'sospecha',
      titulo: 'Toca las 3 frases con borde verde',
      inspector: 'Esta tortería pierde clientes. Mira por qué.',
      url: 'nube-de-azucar', avance: ['¡Una! Te faltan 2.', '¡Otra! Te falta 1.', '¡Las 3! Toca el botón amarillo.'], arreglar: '✨ Arreglar las 3 frases', arregla: 'Mira cómo cambian.',
      trozos: [
        { clase: 'titulo', texto: 'Endulzamos tus mejores momentos', mejor: 'Tortas para tu fiesta, listas en 2 días', piensa: 'No entendí qué vendes.', emocion: 'sospecha', inspector: '¿Endulzar qué? ¿Mi café?' },
        { clase: 'texto', texto: 'Más de 10.000 clientes felices', mejor: 'Mira fotos de las tortas de este mes', piensa: '¿Y cómo sé que es verdad?', emocion: 'susto', inspector: '¡Diez mil! Y ni una foto.' },
        { clase: 'boton-falso', texto: 'Enviar', mejor: 'Pedir mi torta por WhatsApp', piensa: '¿Enviar qué? ¿A quién?', emocion: 'hallazgo', inspector: 'Yo no toco botones misteriosos.' }
      ],
      tituloFin: 'Ahora sí se entiende qué vende', cierre: 'Eso mismo hago yo con tu página.', boton: 'Revisar la mía' },

    { tipo: 'elige', fase: 'Elige', guarda: 'donde', emocion: 'saluda',
      titulo: '¿Cuál usas?', inspector: 'Trabajo igual con los dos.',
      opciones: [
        { valor: 'claude', ideal: true, texto: 'Claude Code', sub: 'Con tu plan Claude Pro, en la computadora.' },
        { valor: 'codex', texto: 'Codex', sub: 'Con tu plan de ChatGPT, en la computadora.' }
      ] },
    { tipo: 'elige', fase: 'Elige', guarda: 'tengo', emocion: 'saluda',
      titulo: '¿Ya tienes una página?', inspector: 'Las dos respuestas sirven.',
      opciones: [
        { valor: 'si', ideal: true, texto: 'Sí, ya tengo', sub: 'Te digo qué frena a tus clientes.' },
        { valor: 'no', texto: 'Todavía no', sub: 'Te ayudo a crearla.' }
      ] },
    { tipo: 'dato', fase: 'Elige', solo: { tengo: 'si' }, guarda: 'url', emocion: 'sospecha',
      titulo: '¿Cuál es su dirección?', inspector: 'La voy a mirar como un cliente apurado.',
      etiqueta: 'Dirección de tu página', ejemplo: 'mipagina.com', nota: 'Solo se guarda en tu navegador.', boton: 'Seguir', sin: 'No está en internet',
      mal: 'Escríbela así: mipagina.com' },

    /* Los pasos salen de uno en uno: al hacer uno se marca y aparece el siguiente. */

    instalar('si', 'Abre {donde} en la carpeta de tu página', 'La que ya tienes, con los archivos de tu página.',
      [['Mi página está hecha en otra herramienta', 'Usa una carpeta vacía. Lupa mira tu página por su dirección y te da los textos para pegar.']]),
    instalar('no', 'Crea una carpeta vacía y abre {donde} ahí', 'Llámala «mi-pagina». Ahí se va a guardar tu página.', []),
    { tipo: 'paso', fase: 'Tu página', solo: { tengo: 'si' }, emocion: 'sospecha',
      titulo: 'Revisemos tu página', inspector: 'Ya estoy instalado. ¡A trabajar!',
      pasos: [
        { haz: 'Copia esta frase', copiar: { claude: 'Pásale la Lupa a mi landing', codex: '$metodo-landings Pásale la Lupa a mi landing' }, agrega: 'url', luego: '¡Copiada! Ahora pégala.' },
        { haz: 'Pégala en {donde} y envía', boton: 'Ya respondió', info: [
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
          ['No tengo fotos ni logo', 'Sigue igual: deja el espacio marcado y las pones después.'],
          ['Se me acabó el uso', 'Espera a que se renueve tu plan y escribe: «Sigue con mi landing».']] }
      ] },

    /* Señal: cómo saber que funcionó, con la página propia */
    { tipo: 'senal', fase: 'Tu página', solo: { tengo: 'si' }, emocion: 'sospecha',
      titulo: '¿Te salió algo así?', texto: 'Lo que sale entre « » debe estar en tu página.', inspector: 'Compara con lo tuyo.',
      muestra: ['🔴 Frénala', '🔍 Pista 1: no dice qué vendes', 'Dice: «lo que está en tu página»', 'Cámbialo por: «un texto mejor»'],
      tropiezo: [
        ['Salió 🟡 o 🟢', 'También vale: encontró poco o nada grave. Toca «Sí».'],
        ['Salieron 1 o 2 pistas', 'Está bien: Lupa no rellena. Toca «Sí».'],
        ['Ese texto no está en mi página', 'Escríbele: «Usa solo lo que ves en mi página».'],
        ['Respondió otra cosa', 'Cierra {donde}, ábrelo otra vez y pega la frase de nuevo.']
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { tengo: 'si' }, emocion: 'hallazgo',
      titulo: '¡Funciona!', inspector: '¡Vamos por la primera!',
      pasos: [{ haz: 'Responde «sí» en {donde} y arregla la primera', nota: 'Es la que más ventas frena. Una a la vez, y tú decides.', boton: 'Terminar', info: [
        ['Mi página está hecha en otra herramienta', 'Pídele: «Dame el texto nuevo para pegarlo yo».'],
        ['No me gustó un arreglo', 'Escríbele: «Déjalo como estaba».'],
        ['Ya la voy a publicar', 'Pide «Lupa completa». Tarda más y gasta más de tu plan.']] }] },

    { tipo: 'final', fase: 'Tu página', emocion: 'orgulloso',
      titulo: 'Ya sabes mirar como tu cliente', inspector: '¡Buen trabajo, colega!', sello: 'CASO CERRADO',
      historia: 'Creé Lupa en Korevux. A mi propia página le dijo «No pasa», aunque había ganado una votación. La rehíce.',
      casos: [['img/antes.webp', 'Antes: parecía plantilla'], ['img/despues.webp', 'Después: se prueba tocando']],
      porque: ['¿En qué se basa Lupa?', 'En estudios sobre cómo la gente lee, decide y compra. Cada criterio dice de dónde sale y qué tan fuerte es la prueba.', 'No garantiza ventas: te muestra lo que no estás viendo.'],
      enlaces: [['Ver los criterios y recibir mejoras', 'https://github.com/Korevux/lupa-landings']] }
  ]
};
