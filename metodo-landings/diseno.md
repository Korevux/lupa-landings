# Diseño de nivel profesional

Se lee para el plan (las tres propuestas) y otra vez antes de las maquetas. El nivel se decide aquí: partir de algo muy bien hecho y compararse con ello, no imaginar desde cero.

## 1. Tres propuestas desde el inicio
| La persona dijo | Las tres propuestas |
|---|---|
| Un color, un estilo, un enlace o una captura | La 1 sigue su idea tal cual. La 2 y la 3 la llevan más lejos, cada una desde una página profesional distinta |
| «Déjamelo a ti», o nada | Las tres parten de páginas profesionales. Si tiene logo o colores, mandan |

**Buscar.** Reúne unas 8 candidatas y quédate con 3, una de cada tipo:
- **Nivel visual:** hasta dónde se puede llegar. `node <carpeta de esta skill>/herramientas/mirar.cjs landing/referencias --galeria` abre 4 de awwwards.com y onepagelove.com, elegidas hoy.
- **Su rubro:** qué espera ver ese cliente. Las mejores, también de otros países.
- **El mismo momento en otro rubro:** elegir, reservar, pedir. Trae una forma de mostrarlo que en el suyo nadie usa.

**Abrir de verdad.** `mirar.cjs landing/referencias <url> <url>…` guarda capturas: míralas. Lo que cuenta el buscador no es verla. La que no abre no se propone ni se describe de memoria. Si solo leíste su texto, toma la idea y el orden, no hables de cómo se ve y sigue: el nivel lo pone la tabla de la parte 2. Una captura que dejó la persona en la carpeta también se abre y se mira.
**Si la herramienta no abrió ninguna, o solo dio texto:** haz tres propuestas propias con la tabla de abajo, sin poner enlaces, y dilo en una línea («si tienes una página que te guste, mándame una captura»). Nunca te detengas por esto, ni antes ni después del sí.

**Que sean tres de verdad.** Cambian la composición, el protagonista y lo que se toca, no solo el color. Escríbelo para cada una: dónde va el título, qué ocupa la mitad de la pantalla y qué pasa al tocar. Si dos coinciden, cambia una.

**Se toma la idea:** el orden, cómo se usa, el ritmo, el aire. **No se copia:** textos, fotos, logo, código, ni su mezcla de color y letra. Prueba: lado a lado, nadie diría que son de la misma empresa.

## 2. Qué separa una página profesional de una de plantilla
| | Profesional | Plantilla |
|---|---|---|
| **Protagonista** | Uno solo, real y grande: ocupa cerca de la mitad de la primera pantalla | Dibujos con círculos y rectángulos, recuadros medio vacíos |
| **Letra** | Una con carácter para títulos y otra cómoda para leer. El título es de 4 a 6 veces el texto, con las líneas juntas (0,95 a 1,1) | Inter o la del sistema en todo, tamaños parecidos |
| **Color** | Un fondo con temperatura, un tono oscuro que no es negro puro y un acento guardado para el botón | Cuatro colores que compiten, degradado violeta |
| **Composición** | Asimétrica: algo se sale del borde o se monta sobre otra cosa. Cada bloque tiene otra forma | Todo centrado, tres tarjetas iguales |
| **Aire** | De 96 a 160 px entre bloques en laptop y de 64 a 96 en teléfono, con una sola escala | Todo a la misma distancia, o apretado |
| **Luz** | Las sombras vienen de un mismo lado; hay textura o profundidad con motivo | La misma sombra gris en todo, brillos de neón |
| **Movimiento** | Una entrada cuidada y una cosa que se toca y responde (200 a 600 ms) | Todo aparece igual al bajar |
| **Detalle** | Íconos de una sola familia, títulos bien partidos (`text-wrap: balance`), botones que reaccionan | Emojis como íconos, una palabra suelta en la última línea |

Letras: con licencia libre (Google Fonts), descargadas en la carpeta de la página.

## 3. Imágenes: de ahí sale medio nivel
En este orden:
1. **Fotos de la persona.** Una sola buena vale más que seis. Con luz de ventana y fondo limpio, el teléfono basta: díselo.
2. **Su producto real:** pantallas, menú, piezas.
3. **Foto de uso libre (CC0 o dominio público)** de un objeto o un lugar del oficio. Búscala en `https://api.openverse.org/v1/images/?license=cc0,pdm&q=<en inglés>`; guárdala en la carpeta con su enlace y su licencia. **Nunca la presentes como su trabajo, su local, su equipo ni sus clientes.** Va en los huecos: «cambiar por la tuya».
4. **Dibujo hecho con código,** solo si se ve cuidado junto a la referencia: capas, luz y detalle. Si parece un ícono agrandado, no va: mejor una composición solo de letra, grande y con intención.

## 4. Mírate antes de enseñar (obligatorio)
1. Captura cada maqueta en teléfono y laptop: `node <carpeta de esta skill>/herramientas/mirar.cjs landing/capturas landing/maquetas/a.html`. Usa Playwright o el Chrome o Edge que ya tenga el equipo; no instala nada.
2. **Ponla junto a su referencia** y, si existe, junto a la página actual de la persona. Escribe las 3 cosas en que se ve peor y arréglalas. Vuelve a mirar. Hasta 3 vueltas.
3. **La que siga viéndose claramente peor no se enseña:** rehazla con otra composición. No la salves con efectos.
4. **Si este equipo no puede tomar capturas,** no te detengas ni pongas NO PASA: D-08 y D-07 van como NO SE PUDO COMPROBAR y el veredicto es PASA CON ARREGLOS. Al enseñarlas dilo en una línea: «no pude mirarlas; ábrelas tú y dime si algo se ve cortado». Que la persona las abra y elija una cuenta como haberlas visto. Nunca digas que se ven bien sin haberlas mirado.
