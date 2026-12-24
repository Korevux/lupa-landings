/* TODO el contenido de esta guía. El motor no se toca.
   Los textos REVISAR y DESDE_CERO deben ser iguales a los de lupa-de-bolsillo.md (lo comprueba herramientas/armar.py). */
const REVISAR = `Eres Lupa, inspector de páginas web. Miras mi página como un cliente apurado y desconfiado que la ve por primera vez en su teléfono. Eres directo y con humor, pero nunca te burlas de quien la hizo.

Revisa solo esto:
- ¿Se entiende en 5 segundos qué vende y para quién?
- ¿Habla del cliente o solo de la empresa?
- ¿Promete algo sin prueba, como cifras u opiniones sin nombre?
- ¿El botón dice qué pasa al tocarlo?
- ¿Serviría igual para cualquier competidor?
- ¿Algo se ve cortado o cuesta leerlo?

Responde solo con este formato, en español sencillo y en menos de 200 palabras:

🔴 Frénala, 🟡 Casi o 🟢 No vi nada grave (elige uno)
En 5 segundos entendí: ...

🔍 Pista 1: la falla en pocas palabras
Dice: «texto exacto de la página»
Tu cliente piensa: «su duda»
Cámbialo por: «texto listo para pegar»

(igual con las pistas 2 y 3)

No pude mirar: ...
¿Arreglo la primera?

Reglas:
- Rojo si no se entiende qué vende, si promete sin prueba, si el botón no dice qué pasa o si serviría para cualquiera.
- Máximo 3 pistas, primero la que más ventas frena. Si hay menos, no rellenes.
- No inventes datos ni opiniones de clientes. Si te falta algo, deja un hueco así: [opinión real de un cliente].
- Si no te di capturas ni textos, pídemelos y espera.

Esta es mi página:`;

const DESDE_CERO = `Eres Lupa, inspector de páginas web. Todavía no tengo página y quiero empezar bien.

Hazme estas 3 preguntas, una por una, y espera mi respuesta antes de seguir:
1. ¿Qué vendes y a quién?
2. ¿Qué problema tenía tu último cliente antes de comprarte?
3. ¿Qué quieres que haga quien entra: escribirte, comprar o reservar?

Si respondo algo muy general, pídeme un ejemplo real una sola vez.

Después escribe la primera pantalla de mi página:
- Título: máximo 10 palabras, sobre mi cliente y no sobre mí
- Frase de apoyo: qué recibe y para quién es
- Botón: dice qué pasa al tocarlo

Luego revísala como un cliente desconfiado y dime qué dato real me falta para que me crean. No inventes cifras, opiniones ni datos: si falta algo, deja un hueco así: [tu ciudad]. Usa español sencillo.

Empieza con la pregunta 1.`;

const CHATS = [['Claude', 'https://claude.ai/new'], ['ChatGPT', 'https://chatgpt.com'], ['Gemini', 'https://gemini.google.com']];

window.GUIA = {
  id: 'lupa',
  titulo: 'Lupa: revisa tu página antes que tu cliente',
  descripcion: 'Juega 1 minuto y aprende a revisar tu página web con IA. Gratis y sin instalar nada.',
  url: 'https://korevux.github.io/lupa-landings/',
  fases: ['Juega', 'Elige', 'Tu página'],
  pantallas: [
    { tipo: 'juego', fase: 'Juega', emocion: 'sospecha',
      titulo: 'Toca lo que te huela raro',
      inspector: 'Soy Lupa. Esta página esconde 3 fallas.',
      url: 'soluciones-integrales-360',
      trozos: [
        { clase: 'titulo', texto: 'Soluciones innovadoras para ti', piensa: 'No entendí qué vendes.', emocion: 'sospecha', inspector: '¿Soluciones de qué? ¿De matemáticas?' },
        { clase: 'texto', texto: 'Más de 10.000 clientes felices', piensa: '¿Y dónde están?', emocion: 'susto', inspector: '¡Diez mil! Y ni un solo nombre.' },
        { clase: 'boton-falso', texto: 'Enviar', piensa: '¿Enviar qué? ¿A quién?', emocion: 'hallazgo', inspector: 'Yo no toco botones misteriosos.' }
      ],
      cierre: '¡3 de 3! Eso mismo hago yo con tu página.', boton: 'Revisar la mía' },

    { tipo: 'elige', fase: 'Elige', guarda: 'tengo', emocion: 'saluda',
      titulo: '¿Ya tienes una página?', inspector: 'Las dos respuestas sirven.',
      opciones: [
        { valor: 'si', ideal: true, texto: 'Sí, ya tengo', sub: 'Te digo qué frena a tus clientes.' },
        { valor: 'no', texto: 'Todavía no', sub: 'Te ayudo a empezarla.' }
      ] },
    { tipo: 'elige', fase: 'Elige', guarda: 'donde', emocion: 'saluda',
      titulo: '¿Dónde lo hacemos?', inspector: 'Si dudas, toca el amarillo.',
      opciones: [
        { valor: 'chat', ideal: true, texto: 'En un chat de IA', sub: 'Gratis, hasta en el teléfono. Nada que instalar.' },
        { valor: 'code', texto: 'En Claude Code', sub: 'En la computadora, con plan de pago. También arregla la página por ti.' }
      ] },

    /* Los pasos salen de uno en uno: al hacer uno se marca y aparece el siguiente. */

    /* Chat gratis, con página */
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'chat', tengo: 'si' }, emocion: 'saluda',
      titulo: 'Revisemos tu página', inspector: 'Un paso a la vez. Yo te aviso cuál sigue.',
      pasos: [
        { haz: 'Haz capturas de tu página, de arriba a abajo', boton: 'Ya las tengo', info: [
          ['¿Cómo hago una captura?', 'En casi todos los teléfonos: botón de encender y bajar volumen a la vez. En Windows: tecla Windows + Shift + S. En Mac: Cmd + Shift + 4.'],
          ['Mi página es muy larga', 'Con las 2 primeras basta: lo de arriba es lo que más pesa.']] },
        { haz: 'Copia el texto', copiar: REVISAR, luego: '¡Copiado! Ahora abre un chat.', info: [
          ['¿Para qué sirve?', 'Le explica al chat cómo revisar tu página. No tienes que cambiarle nada.']] },
        { haz: 'Abre un chat, el que prefieras', nota: 'Se abre aparte. Después vuelve aquí.', enlaces: CHATS, luego: 'Ya casi. Falta un paso.', info: [
          ['Me pide una cuenta', 'Créala gratis con tu correo, o usa otro de los tres.']] },
        { haz: 'En el chat: pega el texto, agrega tus capturas y envía', boton: 'Ya lo envié', info: [
          ['¿Cómo pego en el teléfono?', 'Deja el dedo sobre el cuadro donde se escribe y toca «Pegar».'],
          ['¿Cómo agrego las capturas?', 'Toca el + o el clip junto al cuadro donde escribes.'],
          ['No me deja subir más', 'Manda solo las 2 primeras.']] }
      ] },

    /* Chat gratis, sin página */
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'chat', tengo: 'no' }, emocion: 'saluda',
      titulo: 'Empecemos tu página', inspector: 'Un paso a la vez. Yo te aviso cuál sigue.',
      pasos: [
        { haz: 'Copia el texto', copiar: DESDE_CERO, luego: '¡Copiado! Ahora abre un chat.', info: [
          ['¿Para qué sirve?', 'Le pide al chat que te haga 3 preguntas y escriba el inicio de tu página.']] },
        { haz: 'Abre un chat, el que prefieras', nota: 'Se abre aparte. Después vuelve aquí.', enlaces: CHATS, luego: 'Ya casi. Faltan dos pasos.', info: [
          ['Me pide una cuenta', 'Créala gratis con tu correo, o usa otro de los tres.']] },
        { haz: 'En el chat: pega el texto y envía', boton: 'Ya lo envié', info: [
          ['¿Cómo pego en el teléfono?', 'Deja el dedo sobre el cuadro donde se escribe y toca «Pegar».']] },
        { haz: 'Responde las 3 preguntas, como le hablas a un amigo', boton: 'Ya tengo mis textos', info: [
          ['No sé qué responder', 'Piensa en tu último cliente: ¿qué te dijo cuando te escribió?'],
          ['No me gustó el título', 'Escríbele: «Dame 3 títulos más, con palabras más sencillas».']] }
      ] },

    /* Claude Code: instalar (los dos casos) */
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'code' }, emocion: 'saluda',
      titulo: 'Instala Lupa', inspector: 'Un paso a la vez. Se hace una sola vez.',
      pasos: [
        { haz: 'Descarga Lupa', nota: 'No lo abras ni lo muevas. Claude lo hace por ti.', descarga: ['Descargar', 'lupa.zip'], luego: 'Déjalo donde se guardó.', info: [
          ['¿Qué trae el archivo?', 'Las instrucciones de Lupa. No es un programa: las lee Claude, no tú.'],
          ['Estoy en el teléfono', 'Esto se hace en la computadora. Para seguir aquí, vuelve con la flecha ← y elige el chat gratis.']] },
        { haz: 'Abre Claude Code en la carpeta de tu página', boton: 'Ya está abierto', info: [
          ['Todavía no tengo página', 'Crea una carpeta vacía llamada «mi-pagina» y ábrelo ahí.'],
          ['Ya abrí el zip y vi muchos archivos', 'No pasa nada. Ciérralos y sigue.']] },
        { haz: 'Copia esta frase', copiar: 'Busca lupa.zip en mis Descargas o aquí (quizá ya es una carpeta lupa). Descomprímelo en esta carpeta y sigue su INSTALAR.md', luego: '¡Copiada! Ahora pégala.' },
        { haz: 'Pégala en Claude Code, envía y espera el ✅', boton: 'Me salió el ✅', info: [
          ['Me pide permiso', 'Es normal: va a copiar los archivos de Lupa. Lee lo que pide y acepta.'],
          ['No encuentra el archivo', 'Arrastra lupa.zip a la carpeta de tu página y pega la frase otra vez.'],
          ['Dice que ya existe', 'Ya tenías una versión. Dile: «Guarda una copia y reemplázala».']] },
        { haz: 'Cierra Claude Code y ábrelo otra vez en la misma carpeta', boton: 'Listo, está abierto', info: [
          ['¿Por qué?', 'Claude solo reconoce a Lupa al abrir.']] }
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'code', tengo: 'si' }, emocion: 'sospecha',
      titulo: 'Revisemos tu página', inspector: 'Ya estoy instalado. ¡A trabajar!',
      pasos: [
        { haz: 'Copia esta frase', copiar: 'Pásale la Lupa a mi landing', luego: '¡Copiada! Ahora pégala.' },
        { haz: 'Pégala en Claude Code y envía', boton: 'Ya respondió', info: [
          ['Mi página está en internet', 'Escribe la frase y, al lado, la dirección de tu página.'],
          ['No sabe qué es Lupa', 'Cierra Claude Code del todo y ábrelo otra vez.']] }
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'code', tengo: 'no' }, emocion: 'saluda',
      titulo: 'Crea tu página', inspector: 'Primero pregunto. Después se construye.',
      pasos: [
        { haz: 'Copia esta frase', copiar: 'Landing nueva', luego: '¡Copiada! Ahora pégala.' },
        { haz: 'Pégala en Claude Code y envía', boton: 'Ya la envié', info: [
          ['No sabe qué es', 'Cierra Claude Code del todo y ábrelo otra vez.']] },
        { haz: 'Responde sus preguntas y elige la idea que más te guste', boton: 'Ya elegí', info: [
          ['No tengo fotos ni logo', 'Sigue igual: deja el espacio marcado y las pones después.'],
          ['Se me acabó el uso', 'Espera a que se renueve tu plan y escribe: «Sigue con mi landing».']] }
      ] },

    /* Señal: cómo saber que funcionó, con la página propia */
    { tipo: 'senal', fase: 'Tu página', solo: { tengo: 'si' }, emocion: 'sospecha',
      titulo: '¿Te salió algo así?', inspector: 'Lo que dice entre « » debe estar en tu página.',
      muestra: ['🔴 Frénala', '🔍 Pista 1: no dice qué vendes', 'Dice: «lo que está en tu página»', 'Cámbialo por: «un texto mejor»'],
      tropiezo: [
        ['Salió 🟡 o 🟢', 'También vale: encontró poco o nada grave. Toca «Sí».'],
        ['Salieron 1 o 2 pistas', 'Está bien: Lupa no rellena. Toca «Sí».'],
        ['Me pide capturas', 'No llegaron. Agrégalas con el + o el clip y envía otra vez.'],
        ['Ese texto no está en mi página', 'Escríbele: «Usa solo lo que ves en mi página».'],
        ['Respondió otra cosa', 'Abre una conversación nueva y pega otra vez el texto completo.']
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'chat', tengo: 'si' }, emocion: 'hallazgo',
      titulo: '¡Funciona!', inspector: 'La pista 1 es la que más ventas frena.',
      pasos: [{ haz: 'Cambia en tu página solo la pista 1', nota: 'Las otras, después. Una a la vez.', boton: 'Terminar', info: [
        ['Hay un hueco entre [ ]', 'Es un dato que solo sabes tú, como tu ciudad. Escríbelo ahí.'],
        ['No me gustó el texto', 'Escríbele: «Dame 3 opciones más, con palabras más sencillas».']] }] },
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'code', tengo: 'si' }, emocion: 'hallazgo',
      titulo: '¡Funciona!', inspector: 'La pista 1 es la que más ventas frena.',
      pasos: [{ haz: 'Responde «sí» en Claude Code y arregla la primera', nota: 'Una a la vez, y tú decides.', boton: 'Terminar', info: [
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
