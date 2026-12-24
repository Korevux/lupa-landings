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

const PRACTICA = `Nube de Azúcar
Título: Transformamos momentos en experiencias únicas
Somos los mejores de la ciudad. Más de 5.000 clientes felices nos avalan.
[Botón: Enviar]
Precios
Pequeña, 10 porciones: $18
Mediana, 20 porciones: $32
Grande, 35 porciones: $50
Entrega
Pide con 2 días de anticipación. Retiras en el local o te la llevamos por $3 dentro de la ciudad.
Contacto
Calle 8 con avenida Los Mangos, local 3. Lunes a sábado, de 9:00 a 18:00. WhatsApp 555-0142.`;

const CHATS = [['Claude', 'https://claude.ai/new'], ['ChatGPT', 'https://chatgpt.com'], ['Gemini', 'https://gemini.google.com']];
const chat = { donde: 'chat' }, code = { donde: 'code' };

window.GUIA = {
  id: 'lupa',
  titulo: 'Lupa: revisa tu página antes que tu cliente',
  descripcion: 'Juega 1 minuto y aprende a revisar tu página web con IA. Gratis y sin instalar nada.',
  url: 'https://korevux.github.io/lupa-landings/',
  fases: ['Juega', 'Prueba', 'Tu página'],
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
      cierre: '¡3 de 3! Eso mismo hago yo con tu página.', boton: 'Quiero probarlo' },

    { tipo: 'elige', fase: 'Prueba', guarda: 'donde', emocion: 'saluda',
      titulo: '¿Dónde lo pruebas?', inspector: 'Si dudas, toca el amarillo.',
      opciones: [
        { valor: 'chat', ideal: true, texto: 'En un chat de IA', sub: 'Gratis, hasta en el teléfono. Nada que instalar.' },
        { valor: 'code', texto: 'En Claude Code', sub: 'Con plan de pago. También arregla la página por ti.' }
      ] },

    /* Camino 1: chat gratis */
    { tipo: 'paso', fase: 'Prueba', solo: chat, emocion: 'saluda',
      titulo: 'Copia, pega y envía', inspector: 'Va incluida una tortería inventada, para practicar.',
      pasos: ['Toca Copiar', 'Abre un chat de IA', 'Pega y envía'],
      copiar: REVISAR + '\n\n' + PRACTICA, copiado: '¡Listo! Ahora abre un chat y pégalo.',
      enlaces: CHATS, boton: 'Ya lo envié',
      tropiezo: [
        ['¿Cómo pego en el teléfono?', 'Deja el dedo sobre el cuadro donde se escribe y toca «Pegar».'],
        ['Me pide una cuenta', 'Créala gratis con tu correo, o prueba otro de los tres chats.'],
        ['El texto es muy largo', 'Es normal. Pégalo completo, sin cambiar nada.']
      ] },

    /* Camino 2: Claude Code */
    { tipo: 'paso', fase: 'Prueba', solo: code, emocion: 'saluda',
      titulo: 'Descarga Lupa', inspector: 'Es un solo archivo. No lo abras.',
      pasos: ['Toca Descargar', 'Pon el archivo en la carpeta de tu página'],
      descarga: ['Descargar Lupa (zip)', 'lupa.zip'], copiado: 'Ahora muévelo a la carpeta de tu página.', boton: 'Ya está en mi carpeta',
      tropiezo: [
        ['No encuentro el archivo', 'Está en «Descargas» y se llama lupa.zip.'],
        ['Todavía no tengo página', 'Crea una carpeta vacía llamada «mi-pagina» y ponlo ahí.']
      ] },
    { tipo: 'paso', fase: 'Prueba', solo: code, emocion: 'saluda',
      titulo: 'Que Claude la instale', inspector: 'Tú pegas. Claude hace el resto.',
      pasos: ['Abre Claude Code en esa carpeta', 'Pega y envía', 'Espera el ✅'],
      copiar: 'Descomprime lupa.zip aquí mismo y sigue su INSTALAR.md', copiado: 'Pégalo en Claude Code.', boton: 'Me salió el ✅',
      tropiezo: [
        ['Me pide permiso', 'Es normal: va a copiar los archivos de Lupa. Lee lo que pide y acepta.'],
        ['No encuentra el zip', 'Claude Code está abierto en otra carpeta. Ciérralo y ábrelo donde pusiste lupa.zip.'],
        ['Dice que ya existe', 'Ya tenías una versión. Dile: «Guarda una copia y reemplázala».']
      ] },
    { tipo: 'paso', fase: 'Prueba', solo: code, emocion: 'sospecha',
      titulo: 'Ahora, a practicar', inspector: 'Hay una tortería inventada con 3 fallas.',
      pasos: ['Cierra Claude Code', 'Ábrelo otra vez en la misma carpeta', 'Pega y envía'],
      copiar: 'Pásale la Lupa a la página de práctica', copiado: 'Pégalo en Claude Code.', boton: 'Ya respondió',
      tropiezo: [
        ['No sabe qué es Lupa', 'Cierra Claude Code del todo y ábrelo otra vez. Solo la reconoce al abrir.'],
        ['No encuentra la página', 'Escríbele: «Está en lupa/practica/index.html».']
      ] },

    /* Señal: igual para los dos caminos */
    { tipo: 'senal', fase: 'Prueba', emocion: 'sospecha',
      titulo: '¿Te salió algo así?', inspector: 'Compara. No tiene que ser idéntico.',
      muestra: ['🔴 Frénala', '🔍 El título no dice qué vende', '🔍 Presume sin prueba', '🔍 El botón «Enviar» no dice qué pasa'],
      tropiezo: [
        ['Encontró 2 de las 3', 'También vale: funciona. Toca «Sí».'],
        ['Salió 🟡 o 🟢', 'Abre una conversación nueva y pega otra vez el texto completo.'],
        ['Me pide capturas', 'Se pegó solo una parte. Vuelve con la flecha ← y copia de nuevo.'],
        ['Respondió otra cosa', 'Escríbele: «Usa el formato que te di». Si sigue igual, prueba otro chat.']
      ] },

    { tipo: 'elige', fase: 'Tu página', guarda: 'tengo', emocion: 'orgulloso',
      titulo: '¡Funciona! Ahora la tuya', inspector: 'Lo difícil ya pasó.',
      opciones: [
        { valor: 'si', ideal: true, texto: 'Ya tengo página', sub: 'Te digo qué frena a tus clientes.' },
        { valor: 'no', texto: 'Todavía no tengo', sub: 'Empezamos con 3 preguntas.' }
      ] },

    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'chat', tengo: 'si' }, emocion: 'sospecha',
      titulo: 'Muéstrame tu página', inspector: 'Prometo ser sincero. Y amable.',
      pasos: ['Haz capturas de tu página, de arriba a abajo', 'Copia y pega en un chat nuevo', 'Agrega las capturas y envía'],
      copiar: REVISAR, copiado: 'Pégalo y agrega tus capturas.', enlaces: CHATS, boton: 'Ya tengo mis pistas',
      tropiezo: [
        ['¿Cómo hago una captura?', 'En casi todos los teléfonos: botón de encender y bajar volumen a la vez. En Windows: tecla Windows + Shift + S. En Mac: Cmd + Shift + 4.'],
        ['¿Cómo agrego las capturas?', 'Toca el + o el clip junto al cuadro donde escribes.'],
        ['No me deja subir más', 'Manda solo las 2 primeras: lo de arriba es lo que más pesa.']
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'chat', tengo: 'no' }, emocion: 'saluda',
      titulo: 'Empieza con 3 preguntas', inspector: 'Responde como le hablas a un amigo.',
      pasos: ['Copia y pega en un chat nuevo', 'Responde las 3 preguntas', 'Recibe tu título, frase y botón'],
      copiar: DESDE_CERO, copiado: 'Pégalo en un chat nuevo.', enlaces: CHATS, boton: 'Ya tengo mis textos',
      tropiezo: [
        ['No sé qué responder', 'Piensa en tu último cliente: ¿qué te dijo cuando te escribió?'],
        ['No me gustó el título', 'Escríbele: «Dame 3 títulos más, con palabras más sencillas».']
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'code', tengo: 'si' }, emocion: 'sospecha',
      titulo: 'Muéstrame tu página', inspector: 'Arreglo una cosa a la vez, y tú decides.',
      pasos: ['Pega y envía', 'Lee las 3 pistas', 'Responde «sí» para arreglar la primera'],
      copiar: 'Pásale la Lupa a mi landing', copiado: 'Pégalo en Claude Code.', boton: 'Ya tengo mis pistas',
      tropiezo: [
        ['Mi página está en internet', 'Escribe la frase y, al lado, la dirección de tu página.'],
        ['No me gustó un arreglo', 'Escríbele: «Déjalo como estaba».'],
        ['Ya la voy a publicar', 'Pide «Lupa completa». Tarda más y gasta más de tu plan.']
      ] },
    { tipo: 'paso', fase: 'Tu página', solo: { donde: 'code', tengo: 'no' }, emocion: 'saluda',
      titulo: 'Crea tu página', inspector: 'Primero pregunto. Después se construye.',
      pasos: ['Pega y envía', 'Responde pocas preguntas', 'Elige la idea que más te guste'],
      copiar: 'Landing nueva', copiado: 'Pégalo en Claude Code.', boton: 'Ya empecé',
      tropiezo: [
        ['No tengo fotos ni logo', 'Sigue igual: deja el espacio marcado y las pones después.'],
        ['Se me acabó el uso', 'Espera a que se renueve tu plan y escribe: «Sigue con mi landing».']
      ] },

    { tipo: 'final', fase: 'Tu página', emocion: 'orgulloso',
      titulo: 'Ya sabes mirar como tu cliente', inspector: '¡Buen trabajo, colega!', sello: 'CASO CERRADO',
      historia: 'Creé Lupa en Korevux. A mi propia página le dijo «No pasa», aunque había ganado una votación. La rehíce.',
      casos: [['img/antes.webp', 'Antes: parecía plantilla'], ['img/despues.webp', 'Después: se prueba tocando']],
      porque: ['¿En qué se basa Lupa?', 'En estudios sobre cómo la gente lee, decide y compra. Cada criterio dice de dónde sale y qué tan fuerte es la prueba.', 'No garantiza ventas: te muestra lo que no estás viendo.'],
      enlaces: [['Ver los criterios y recibir mejoras', 'https://github.com/Korevux/lupa-landings']] }
  ]
};
