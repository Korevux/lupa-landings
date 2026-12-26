# Módulo legal (basado en la guía «Tu web en regla»)

No es asesoría legal. La IA redacta; la persona decide y sella. Se lee en las etapas 5 y 6, o con el pedido suelto.
Tres reglas: **la IA redacta, tú decides · un hueco marcado es honesto, un dato inventado es peligroso · lo que no se verificó en una fuente oficial no se publica.**

## Pedido suelto: «Prepara mis páginas legales»
Para una página que ya existe o que se está haciendo. Sin etapas, hojas, maquetas ni puertas. Quien lo pide no sabe de leyes: habla sencillo y haz tú el trabajo.
1. **Mira la página** (dirección, archivos de la carpeta o capturas; si no hay nada, pídela y espera). Saca de ahí qué vende, cómo recoge datos, si cobra, qué herramientas usa y qué páginas legales ya tiene.
2. **Primer mensaje, corto:** qué páginas necesita y por qué, cuáles ya tiene, y UNA sola ronda de máximo 4 preguntas con lo que no se ve (en qué país está el negocio y a qué países vende; nombre e identificación fiscal; domicilio y correo; herramientas y cuánto guarda los datos). «No lo sé» vale: queda `[PENDIENTE]`.
3. **Sigue el flujo de abajo** (del 2 al 6) sin preguntar entre pasos. Borradores en `paginas-legales/`, un archivo por página, en la carpeta del usuario, y primero `0-resumen.md` (ver «Resumen»).
4. **Entrega** así, sin pegar los documentos en el chat:
```
📄 Listas para leer: <páginas y dónde están>
📚 Base legal: <país, ley principal y su enlace oficial>
✍️ Te falta completar: <cada [PENDIENTE], en palabras sencillas>
🔎 Sin confirmar en fuente oficial: <cada [VERIFICAR]>
⚖️ Que lo revise un profesional: <motivo, si cobra en línea, hay datos delicados o varios países>
Es un punto de partida, no asesoría legal. ¿Ya las leíste y todos los datos son tuyos?
```
5. **Con su sí** y sin huecos: conviértelas en páginas con el estilo de la suya y enlázalas en el pie y junto al formulario. Si su página está en otra herramienta, dale el texto para pegar. Con huecos no se publican. Después, `publicar.md`.

## Dentro de una landing: que salga con lo legal listo
- **Etapa 1:** anota en la ficha en qué país está el negocio y a qué países vende. No gasta una pregunta si ya se ve.
- **Etapa 5:** con el resto de la página, prepara los borradores y el resumen sin que lo pidan. Lo que falte va en la lista de pendientes, una sola vez.
- **Etapa 7:** con huecos o sin el sello del usuario no se publica.

## Resumen: `paginas-legales/0-resumen.md`
Una fila por página o pieza (también los botones que pida el país). Sin enlace oficial, el estado nunca es «Lista».
| Lo que vi en tu página | Qué necesitas | Base legal (norma, artículo y enlace oficial) | Estado |
|---|---|---|---|
| Pides nombre y teléfono en un formulario | Política de privacidad y su casilla | <norma y artículo de `paises/`, con enlace> | Lista para leer · Falta un dato · Sin confirmar |

Debajo, máximo 2 ideas para necesitar menos: quitar del formulario los datos que no usa, medir sin cookies.

## Flujo (Claude hace los pasos; el usuario solo completa y sella)
1. **Qué páginas necesita.** Respóndelo tú con lo que ya sabes de la landing (no preguntes):
   - ¿Cobra o reserva con pago en línea? · ¿Cómo deja datos el visitante (formulario, WhatsApp, boletín, cuentas, reservas)? · ¿Qué lleva (analítica, píxeles, videos, chat, correos, pagos)? · ¿Datos delicados (salud, biometría, menores, varias empresas, varios países)?
   - Siempre: aviso legal, privacidad, términos de uso y cookies. Si cobra en línea: + condiciones de venta y devoluciones.
   - Datos delicados, cobro en línea o varios países: avisa que un profesional debe revisar.
2. **Ficha** del cliente: `ficha.md` en la carpeta del cliente. Llénala con la entrevista (etapa 1); pregunta solo lo que falte, en una sola vez. Vacío = `[PENDIENTE]`.
3. **País**: `paises/<pais>.md`. Ya están Argentina, Chile, Colombia, España, México y Venezuela. Usa el del negocio; si vende a otros países, mira también esos y avisa que lo revise un profesional. Lee sus «Notas»: hay reglas que cambian en una fecha. Si ya pasó la «Próxima revisión», vuelve a abrir los enlaces antes de usarlo. Si no existe, cópialo de `paises/plantilla.md` y busca cada dato SOLO en fuentes oficiales (boletín oficial, web de la autoridad), con enlace. Sin enlace = `[SIN VERIFICAR]`. Cada país se llena una vez y sirve para todos los clientes; revisarlo cada 12 meses.
4. **Cookies reales**: `node herramientas/cookies.cjs <url>`. Si no deja ninguna antes de aceptar, se dice así y no hace falta aviso de cookies. Si no se puede correr (pide Playwright), busca en el HTML analítica, píxeles, videos y chats, dilo como «no comprobado en el navegador» y marca `[PENDIENTE: comprobar cookies]`. Nunca escribas «no usa cookies» sin haberlo medido.
5. **Redactar** cada página con `documentos.md` (reglas + prompt de cada una + ficha + país). Usa el nombre del documento en ese país (en México, «aviso de privacidad»). Si el país pide un botón o un texto en la página (Argentina: arrepentimiento; España: desistir), constrúyelo también.
6. **Revisar el borrador**: `node herramientas/revisar-legal.cjs <borrador.md> <ficha.md> <pais.md>`. Corrige o marca todo lo que salga.
7. **Sello humano**: el usuario confirma las casillas de «Antes de sellar» de cada documento. Sin sello, no se publica.
8. **Antes de publicar** (etapa 7): `publicar.md`.

## Medición sin cookies (recomendado)
Contar visitas y clics al botón principal con analítica sin cookies (Vercel Web Analytics, Cloudflare Web Analytics o un contador propio). Así no hace falta aviso de cookies; basta una línea en privacidad. Píxeles de anuncios solo cuando haya anuncios pagados: obligan a aviso con «Rechazar».
