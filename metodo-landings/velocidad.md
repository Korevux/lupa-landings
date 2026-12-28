# Rápida desde que se crea

La meta: en un teléfono sencillo con internet flojo, lo principal aparece en **2,5 segundos o menos**. Se lee al hacer las maquetas y en la etapa 5. A la persona, solo el resultado: «carga en 1,8 segundos».

## Al construir
- **Fotos:** `node herramientas/aligerar.cjs <carpeta> 1600` las pasa a WebP y deja los originales. En la página, siempre con `width` y `height`. Para fotos grandes, una versión de 800 para el teléfono (`srcset`).
- **La imagen de la primera pantalla** carga primero: `fetchpriority="high"` y nunca `loading="lazy"`. Las de más abajo, al revés: `loading="lazy"`.
- **El título no espera a nada:** ni a una foto, ni a una animación de entrada, ni a que termine el código.
- **Letras:** 2 familias como mucho, en `woff2`, guardadas en la carpeta y con `font-display: swap`. Solo los grosores que se usan.
- **Movimiento** con CSS o unas líneas de código, no con una librería entera. Si una librería es la idea de la página, se carga después de lo principal.
- **Video:** con imagen de portada; se baja al tocarlo.
- **Lo de otros** (chats, mapas, contadores, píxeles) es lo que más frena. Solo lo que se usa; un mapa puede ser una imagen que abre el mapa.

## Se mide sola
`node herramientas/velocidad.cjs <página> landing/capturas`. También la corre `revisar.cjs`. Dice qué archivo frena y qué hacer con él.
- **LENTA no se publica.** Arregla lo que dice, de lo más pesado a lo más liviano, y mide otra vez.
- Si ya hiciste lo posible, díselo en una línea, con el número y lo que habría que quitar. Si la quiere así, copia sus palabras en `estado.md`: `- [x] Lenta, aceptada · <fecha> · dijo: «…»`. Sin esa línea, `paso.cjs` no deja pasar.
- **SIN MEDIR** (este equipo no puede): que la abra en su teléfono con datos, no con wifi.
- Es una simulación: sirve para comparar y encontrar qué pesa. Lo que viven sus visitantes lo dice Search Console, cuando ya hay bastantes visitas.

## Si la página ya existe en WordPress, Wix o parecido
Las páginas que creas aquí no necesitan plugins. En WordPress: mira primero si el alojamiento ya guarda copias (caché) y achica las fotos; si no, **un solo** plugin que haga las dos cosas. Dos que hacen lo mismo chocan. Busca hoy cuál sigue con soporte antes de nombrarlo, y que haga una copia antes de instalarlo. En Wix y parecidos no se instala nada: fotos más ligeras y menos añadidos.
