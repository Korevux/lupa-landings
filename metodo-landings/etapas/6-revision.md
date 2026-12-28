# Etapa 6: Revisión

**Orden: el «Circuito automático del auditor» de SKILL.md.** Los pasos de abajo son el detalle.

## Paso 1: lo automático (sin opinión del modelo)
`node herramientas/revisar.cjs <url> landing/capturas`. Corrige todo lo que marque como FALLA. Prueba también los formularios (sin enviar nada) y la velocidad. Si falta Playwright, corre solo `contacto.cjs` y `velocidad.cjs` con la página y `landing/capturas`: les basta Chrome o Edge.

## Paso 1b: criterios del auditor
Lo hace el agente `auditor-landing`, modo `completa`. Corrige lo seguro; lo demás queda en la hoja con su arreglo propuesto.

## Paso 2: lo que pide juicio, por niveles (ideas de Hallmark e Impeccable)
**Piso — nunca se publica si falla**
- Cifras, testimonios, logos o clientes sin fuente real. Promesas que el producto no cumple hoy.
- Móvil roto, botón principal invisible sin bajar, texto ilegible, sin teclado ni «reducir movimiento».
- Formulario que dice «gracias» sin enviar nada, botón de contacto que no abre o clave a la vista (`contacto.md`). Sin aviso legal o privacidad.
- Más de 2,5 segundos en un teléfono sencillo, salvo que la persona lo acepte (`velocidad.md`).
**Reflejo — vicios de IA; se quitan salvo motivo escrito**
- Etiqueta pequeña encima de cada título. Una palabra de color en el titular. Degradado morado-azul.
- Tres tarjetas iguales con icono. Tarjetas dentro de tarjetas. Brillos de neón sobre negro.
- Frases de plantilla: «solución integral», «lleva tu negocio al siguiente nivel», «en el mundo actual».
- Fotos de banco. Letra Inter o del sistema en todo.
**Acabado — nunca bloquea**
- Espacios desiguales sin intención, saltos de línea feos, «a. m.» partido, alineaciones.

## Paso 3: mirada sin contexto
La hace el mismo `auditor-landing` como primer paso, antes de leer nada (no se gasta otro agente): ¿qué vende?, ¿para quién?, ¿qué haría yo ahora?, ¿qué no me creo? Si falla en lo primero, vuelve a la etapa 2.

## Paso 4: oportunidades
Aunque no haya fallos, recorre `oportunidades.md` y anota las 3 a 5 de mayor impacto.

## Salida
`hoja-etapa-6.md` con `plantillas/informe.md`, con sello y veredicto.
