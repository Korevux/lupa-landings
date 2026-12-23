# Módulo legal (basado en la guía «Tu web en regla»)

No es asesoría legal. La IA redacta; la persona decide y sella. Se lee en las etapas 5 y 6, no antes.
Tres reglas: **la IA redacta, tú decides · un hueco marcado es honesto, un dato inventado es peligroso · lo que no se verificó en una fuente oficial no se publica.**

## Flujo (Claude hace los pasos; el usuario solo completa y sella)
1. **Qué páginas necesita.** Respóndelo tú con lo que ya sabes de la landing (no preguntes):
   - ¿Cobra o reserva con pago en línea? · ¿Cómo deja datos el visitante (formulario, WhatsApp, boletín, cuentas, reservas)? · ¿Qué lleva (analítica, píxeles, videos, chat, correos, pagos)? · ¿Datos delicados (salud, biometría, menores, varias empresas, varios países)?
   - Siempre: aviso legal, privacidad, términos de uso y cookies. Si cobra en línea: + condiciones de venta y devoluciones.
   - Datos delicados, cobro en línea o varios países: avisa que un profesional debe revisar.
2. **Ficha** del cliente: `ficha.md` en la carpeta del cliente. Llénala con la entrevista (etapa 1); pregunta solo lo que falte, en una sola vez. Vacío = `[PENDIENTE]`.
3. **País**: `paises/<pais>.md`. Si no existe, cópialo de `paises/plantilla.md` y busca cada dato SOLO en fuentes oficiales (boletín oficial, web de la autoridad), con enlace. Sin enlace = `[SIN VERIFICAR]`. Cada país se llena una vez y sirve para todos los clientes; revisarlo cada 12 meses.
4. **Cookies reales**: `node herramientas/cookies.cjs <url>`. Si no deja ninguna antes de aceptar, se dice así y no hace falta aviso de cookies.
5. **Redactar** cada página con `documentos.md` (reglas + prompt de cada una + ficha + país).
6. **Revisar el borrador**: `node herramientas/revisar-legal.cjs <borrador.md> <ficha.md> <pais.md>`. Corrige o marca todo lo que salga.
7. **Sello humano**: el usuario confirma las casillas de «Antes de sellar» de cada documento. Sin sello, no se publica.
8. **Antes de publicar** (etapa 7): `publicar.md`.

## Medición sin cookies (recomendado)
Contar visitas y clics al botón principal con analítica sin cookies (Vercel Web Analytics, Cloudflare Web Analytics o un contador propio). Así no hace falta aviso de cookies; basta una línea en privacidad. Píxeles de anuncios solo cuando haya anuncios pagados: obligan a aviso con «Rechazar».
