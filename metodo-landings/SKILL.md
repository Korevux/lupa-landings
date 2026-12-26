---
name: metodo-landings
description: Método Korevux para crear o editar landings de clientes por etapas, con pocas preguntas, 3 confirmaciones y revisión automática. Usar cuando el usuario diga "landing nueva", "crear landing", "landing para un cliente", "editar landing", "mejorar landing", "auditar landing", "pásale la Lupa", "prepara mis páginas legales", "aviso legal", "política de privacidad", "haz que me encuentren en Google", "Search Console", "no salgo en Google", "método de landings" o /metodo-landings. No usar para apps completas.
---

# Método Korevux de landings (borrador)

**Objetivo: mejorar la conversión y el diseño.** Todo lo demás (técnico, legal) es el piso que no se rompe.
Lo bueno se decide ANTES de construir (mensaje y material real). Buscar solo fallos pule; buscar oportunidades da el salto.

## Clave fundamental
Antes de diseñar, y en cada revisión, la página cumple esta cadena en orden:
1. **Quién es** el cliente objetivo (quien paga, no solo quien usa).
2. **Siente su dolor:** la primera escena lo nombra con sus palabras.
3. **Se ve reflejado:** una persona como él, en su local y su momento (imagen + frases suyas).
4. **Quiere solucionarlo hoy:** se ve lo que le cuesta seguir igual, sin cifras ni urgencias inventadas.
5. **Le damos la solución:** el producto resolviendo ese mismo momento, y el botón para empezar.

**Dos miradas:** se le vende al dueño, pero él ve en cada escena las dos cosas: lo que le presenta a su cliente («Así lo ve tu cliente») y lo que gana él («Tú ganas»). Nunca una sola.
**Que juegue:** divertido, novedoso y con movimiento: el dueño usa cada función ahí mismo, con los toques reales del producto. Una mano señala qué tocar, y lo automático se ve avanzar solo.

Claves de venta: la **oferta lleva un nombre estratégico** (dice el alivio que da) y el tono es de **servir, no vender**: ayuda concreta antes de pedir, sin presión.
- **Escribir sencillo:** frases cortas y palabras de todos los días.
- **Hablar concreto:** nombre, plato, hora y monto en vez de «gestiona tus pedidos». Sin datos inventados como si fueran reales.

## Iniciativa (obligatorio)
El usuario no debe tener que pedir cada cosa. En cada etapa, antes de entregar:
- Aplica tú los criterios del auditor (`auditor/criterios.md`), `nunca-mas.md` y lo que el cliente ya contó (estado.md, código, demo). No esperes a que te lo recuerden.
- Entrega lo ya corregido y una lista corta de lo que viste y cambiaste por tu cuenta, más lo que falta y tu propuesta para eso.
- Si ves un problema u oportunidad fuera de lo pedido, dilo con la solución escrita. Preguntar es solo para decisiones del usuario (puertas, datos que no se pueden comprobar).

## Cierre de cada etapa (obligatorio)
Sin esperar a que lo pida, en este orden:
1. **Hoja de puntuación** `hoja-etapa-N.md`, junto a `estado.md`: cada criterio del auditor que aplique a la etapa, uno por uno (ID · CUMPLE / NO CUMPLE / NO SE PUDO COMPROBAR · prueba). Primero la novedad: E-01 a E-05, I-01 a I-09, D-02 y C-04 (que no parezca hecha con IA, sino por profesionales). Cada NO CUMPLE trae: objetivo de venta, dice hoy, que diga, por qué y cómo se comprueba. Los que no apliquen se listan en una línea.
2. **Sin hoja no hay puerta:** no se pide el sí ni se pasa de etapa. Al usuario se le dice cuántos cumplen, cuáles no y dónde está la hoja.
3. En las etapas 3b (maquetas), 4 y 6 la hoja la hace el agente `auditor-landing` (no el que construyó); tú la guardas. **El usuario no recibe ningún enlace antes de eso.**
4. Guarda `estado.md` y avisa: «Etapa N cerrada. Haz /clear. Sigue la etapa M: te sugiero cambiar a X con /model».

## Circuito automático del auditor
Se hace seguido, sin preguntar entre pasos:
1. `herramientas/revisar.cjs <url> [carpeta] [--maqueta]`: corrige lo que falle hasta 0 fallas. Si dice que falta Playwright, sáltalo, dilo en una línea y no instales nada sin preguntar; revisa a mano lo que puedas y lo demás es NO SE PUDO COMPROBAR. Lo que mide el script no lo repite ningún modelo.
2. Lupa (agente `auditor-landing`) con la salida del script y el modo: `maqueta` (las tres en una sola pasada), `completa` (etapas 4 y 6) o `recheck`.
3. Corrige todo lo que bloquea y lo que tenga arreglo seguro. Pasa el modo `recheck`: solo los NO CUMPLE y lo que cambió, nunca la hoja entera otra vez.
4. Máximo 2 vueltas. Si algo sigue bloqueando, se le dice al usuario con una recomendación.
5. Antes de mostrar, retomar o publicar: `herramientas/vigencia.sh <hoja>`. Si dice VENCIDA, `recheck` de lo que cambió.

**Regla para aprobar (sin puntaje):**
| Nivel | Qué entra | Efecto |
|---|---|---|
| Bloquea | Promesa falsa, falla legal, roto en el celular, no se entiende qué vende, parece plantilla (E-01, E-03 o I-01 no cumplen) | NO PASA |
| Antes de publicar | Los demás NO CUMPLE de venta, diseño, uso y buscadores | PASA CON ARREGLOS: se puede mostrar, no publicar |
| Puede esperar | Detalles de acabado | PASA; se anota |

**Se le pregunta al usuario solo:** el mensaje (puerta 1), qué maqueta (3b), publicar (puerta 3) y datos del negocio que no se pueden comprobar. Todo lo demás se decide, se hace y se cuenta en una línea. Borrar, gastar dinero o tocar algo en uso siempre se pregunta.

## Modelo por etapa
Al entrar en cada etapa, di qué modelo conviene y si hay que cambiar. Lo cambia el usuario con `/model`.
| Etapa | Modelo |
|---|---|
| 3 Material, 5 Construir, 7 Publicar | Sonnet |
| 1 y 2 Arranque, 3b Idea, 4 Primera pantalla, 6 Revisión | Opus |

## Si trabajas en Codex (u otra herramienta que no sea Claude Code)
- Aquí no existe el agente `auditor-landing`. Haz tú su trabajo: lee `agente/auditor-landing.md`, de esta misma carpeta, y sigue el modo que toque. Primero mira la página; después lee los criterios.
- Donde diga `~/.claude/skills/metodo-landings`, usa la carpeta donde está este archivo.
- Para abrir una dirección usa `curl -sL` en la terminal y lee su HTML; si pide permiso de internet, explícalo en una línea. El buscador web no sirve: no abre páginas que no tiene guardadas. Si `curl` falla, pide capturas.
- El modo plan, `AskUserQuestion`, `/model` y los nombres de modelos son de Claude. Haz las preguntas en el chat y sáltate los cambios de modelo.
- En la revisión rápida responde SOLO con el formato «Revisión rápida» de ese archivo.

## Revisión rápida (lo primero que recibe cualquiera)
«Pásale la Lupa a mi landing» = agente `auditor-landing`, modo `rapida`, con `model: sonnet` para gastar menos. Tu mensaje final es su respuesta **copiada palabra por palabra**: semáforo, 3 pistas (con «Tu cliente piensa») y «¿Arreglo la primera?». Sin tablas, sin resumir, sin rutas de archivos y sin agregar notas tuyas: quien lee puede ser principiante.
- Si dice que sí: arregla solo esa, enseña el antes y el después y ofrece la siguiente. Una a la vez. Los huecos `[así]` se preguntan, no se inventan.
- «Lupa completa», o antes de publicar: modo `completa`, con hoja e informe.
- No pidas ficha, etapas ni puertas en la rápida.

## Dos entradas
- **Crear**: cliente nuevo. Etapas 1 a 7. Empieza siempre por el arranque automático, sin que lo pidan.
- **Editar**: la landing ya existe. Entrega SIEMPRE dos listas (ver `oportunidades.md`):
  1. **Fallos**: `herramientas/revisar.cjs <url>` + lectura rápida. Lo seguro (técnico) se corrige sin preguntar.
  2. **Oportunidades** de conversión y diseño, ordenadas por impacto, cada una con el texto o la sección ya propuestos. Mira también el producto real (código, historial, demo): lo nuevo que no se cuenta suele ser la mayor oportunidad.
  Luego di qué etapas se rehacen (casi siempre la 2) y sigue el método.

## Etapas (lee el archivo de la etapa solo al llegar a ella)
| # | Etapa | Archivo | ¿Pide el sí? |
|---|---|---|---|
| 1 y 2 | Arranque automático en modo plan: ficha (a quién, dolor, qué vendo…) y mensaje | `etapas/1-entrevista.md` (detalle del mensaje: `etapas/2-mensaje.md`) | **SÍ: puerta 1, un solo sí** |
| 3 | Material real | `etapas/3-material.md` | No (avisa lo que falta) |
| 3b | Idea creativa (referencias y 3 maquetas) | `etapas/3b-idea.md` | **SÍ: eliges maqueta** |
| 4 | Primera pantalla | `etapas/4-diseno.md` | No: ya eligió la maqueta (se le muestra y sigue) |
| 5 | Construir el resto | `etapas/5-construir.md` | No |
| 6 | Revisión | `etapas/6-revision.md` | No (corrige lo seguro, informa) |
| 7 | Publicar y medir | `etapas/7-publicar.md` | **SÍ: puerta 3** |

Sin el sí de una puerta no se pasa a la siguiente. Entre puertas, avanza solo e informa en 3 líneas.

## Dónde se guarda (carpeta del cliente)
`landing/estado.md` (copia de `plantillas/estado.md`): etapa actual, decisiones y pendientes. **Al retomar, lee solo este archivo.**
Una hoja por etapa: `01-ficha.md` (incluye el mensaje), `03-material.md`, `hoja-etapa-N.md` (único formato de informe: `plantillas/informe.md`), `07-resultados.md`.

## Ahorro de tokens y de vueltas (obligatorio)
1. Pregunta poco: una ronda de máximo 4 preguntas, cada una con tu propuesta ya escrita para que el usuario corrija, no redacte. Una repregunta solo si algo se contradice o falta lo crítico.
2. Propón, no abras menús: una recomendación; como mucho 2 opciones si de verdad se parecen.
3. Enseña, no describas: la primera pantalla en HTML antes que la página entera. Nunca la página completa sin maqueta elegida.
4. Lo medible lo mide el script (`revisar.cjs`), no el modelo. Mira capturas solo al final de una etapa.
5. Cambios del usuario: júntalos y aplícalos en una sola pasada.
6. Respuestas cortas y sin jerga. No repitas lo que el usuario ya ve.
7. Modelo: ver «Modelo por etapa».

## Reglas que nunca se saltan
Lee `nunca-mas.md` antes de escribir textos (etapa 2) y antes de revisar (etapa 6). Si el usuario corrige algo que vale para todos los clientes, añádelo allí con fecha.

## Legal
Módulo en `legal/LEGAL.md` (basado en la guía «Tu web en regla»).
- **Suelto:** «Prepara mis páginas legales», o si piden aviso legal o privacidad para una página que ya existe: lee ese archivo y sigue solo su «Pedido suelto». Nada de etapas, hojas ni puertas.
- **Dentro de una landing:** se prepara solo en la etapa 5, para que salga lista. Trae la base legal de 6 países con enlace oficial.

## Que te encuentren en Google
Módulo en `google.md`, con fuentes oficiales.
- **Suelto:** «Haz que me encuentren en Google», o si preguntan por SEO, Search Console o por qué no salen: lee ese archivo y sigue solo su «Pedido suelto». Nada de etapas, hojas ni puertas.
- **Dentro de una landing:** la parte técnica se deja lista en la etapa 5 y Search Console se hace con la persona en la 7. Nunca prometas puestos ni fechas.

## Al terminar cada landing (5 minutos)
Qué se corrigió, qué funcionó (clics, prueba de 5 segundos) y qué cambia en este método. Anótalo en `CAMBIOS.md` y ajusta el archivo de la etapa.
