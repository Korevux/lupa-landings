# Que ningún cliente se pierda

Alguien ya quiso escribir y su mensaje no llegó: es la falla más cara, y nadie se entera. Se lee en las etapas 5, 6 y 7. **A la persona no le expliques nada de esto:** hazlo y dile en una línea cómo quedó.

## 1. ¿Hace falta un formulario? (etapa 5)
Casi siempre no. Con pocos clientes al día, el botón de WhatsApp con un mensaje ya escrito es más simple, no guarda datos y no se rompe. Formulario solo si la persona lo pidió, si su cliente escribe fuera de horario y espera correo, o si hacen falta datos para responder (fecha, medidas, archivos). Entonces, WhatsApp queda al lado como segunda vía.

**WhatsApp:** `https://wa.me/<código del país y número, solo cifras>?text=<mensaje>`. El mensaje dice qué quiere el cliente («Hola, quiero una torta para el…»), no «Hola».

## 2. Si hay formulario, se construye así
- **Pide lo mínimo:** cada campo tiene un uso. Nombre, cómo responderle y qué necesita suelen bastar.
- **«Gracias» solo después del sí del servidor.** Nunca al tocar el botón. Si falla: lo dice, conserva lo escrito y ofrece WhatsApp.
- **Lo recibe algo que existe:** los formularios del propio alojamiento, un servicio de formularios o un punto de envío en el servidor. En una página que es solo archivos no hay servidor: usa uno de los dos primeros. Crear la cuenta lo hace la persona; tú le dices dónde y qué copiar. **Si todavía no hay quien lo reciba, no pongas formulario: pon WhatsApp.** Nunca lo simules.
- **Las claves viven en el servidor,** como variables del alojamiento, y las pone ella ahí. Nunca en la página, en el chat ni en git. Una clave que ya estuvo a la vista se cambia por otra nueva; borrarla no basta.
- **En el servidor, si lo escribes tú:** vuelve a revisar cada campo, limita el largo, trata lo escrito como texto y no como código, pone un tope de envíos por persona y por hora, y no devuelve detalles del error.
- **Antispam que no moleste:** una casilla trampa, escondida para la gente y para lectores de pantalla (`tabindex="-1"`, `autocomplete="off"`); si llega llena, se descarta. Si aun así entra basura, una verificación sin acertijos.
- **Privacidad:** enlace junto al botón. La casilla de publicidad va aparte y sin marcar (`legal/publicar.md`).

## 3. Se prueba, no se da por hecho
**Antes de publicar (sale solo):** `node herramientas/contacto.cjs <página> landing/capturas`. También lo corre `revisar.cjs`. Llena cada formulario, atrapa el envío para que no salga nada y contesta primero bien y después mal. Mira además botones que no llevan a ningún lado, números de ejemplo y claves a la vista.
| Dice | Qué haces |
|---|---|
| SE PIERDE | Corrige y repite. No se publica |
| SIN PROBAR | Lee por qué. Si no encontró quien reciba el mensaje, arréglalo o pon WhatsApp. Si no lo pudo llenar, sigue y pídele que lo llene una vez y diga si le llegó |
| BIEN | Sigue. **Todavía no prueba que el mensaje llegue** |

**Al publicar, la prueba real (solo si hay formulario).** Una sola frase: «Abre tu página en el teléfono, llena el formulario con la palabra PRUEBA y dime si te llegó». Es lo mejor: prueba también el teléfono. Si prefiere que lo hagas tú, con su sí: `contacto.cjs <dirección> --enviar --correo=<el suyo>`, y le preguntas si llegó el código.
- Llegó: copia sus palabras en `07-resultados.md`.
- No llegó en 10 minutos (que mire también en no deseado): quita el formulario, deja WhatsApp, publica eso con su sí y arréglalo con calma.

**Nunca envíes una prueba real en la página de otra persona,** ni sin permiso en la suya.
