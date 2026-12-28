# Lupa: categorías y criterios del auditor (borrador)

**Estado: borrador. Algunos umbrales siguen sin definir.**
Tipo: AUTO = regla medible y repetible · JUICIO = lectura razonada, el usuario puede discrepar.
Estado del criterio: **Probado** (ya se aplicó en una landing) · Borrador (definido, sin aplicar) · Aprobado (aceptado, con menos uso).
Marca ★ = diferencial (difícil de copiar); sin marca = lo mínimo que se espera de un auditor.
Cada hallazgo explica el **principio** aplicado, sin citar libros ni autores.

## Cómo entrega el auditor
No da consejos generales. Cada hallazgo trae:
1. **Objetivo de venta:** qué paso de la clave fundamental falla (quién es, dolor, reflejo, querer resolverlo, solución).
2. **Dice hoy:** el texto o la escena tal cual está.
3. **Que diga:** el texto nuevo listo para pegar, con las palabras del cliente objetivo (y una segunda opción en título, oferta y botón).
4. **Por qué:** el principio, y su fuerza según `bases.md`.
5. **Cómo se comprueba:** la prueba o el dato a medir.
Si falta un dato del negocio, lo pregunta; no lo inventa.

## 0. El cliente se identifica (se revisa primero y aparte de la venta)
Si quien compra no se reconoce, no sigue leyendo. Por eso va ANTES que todo lo demás y, si falla, **BLOQUEA**, aunque la página sea bonita y clara.
| ID | Qué se verifica | Tipo | Estado |
|---|---|---|---|
| I-06 ★ | **Se identifica con lo que lee:** en la primera escena quien compra reconoce su situación con sus propias palabras («eso me pasa a mí»). Prueba: citar la frase que lo logra; si no se puede citar, no cumple | JUICIO | Probado |
| I-11 ★ | **Se identifica con lo que ve:** mira la primera escena sin leer y piensa «esto es para alguien como yo» (si compra un negocio: «así es el mío»). Prueba: taparse el texto y escribir para quién parece hecha; compararlo con CADA público. No cumple si alguno queda fuera («esto es para negocios más chicos»), si quien compra o su negocio salen como muñeco, juguete o caricatura sin que su rubro lo pida, o si lo único que se puede decir es que es bonita | JUICIO | Probado |

- **Cada público** es el de las filas 1 y 1b de la ficha. Sin ficha, los que la propia página dice atender.
- **«Me gusta» no es «ese soy yo».** Se anotan por separado: qué engancha y quién se reconoce.
- **Si se vio, se decide:** CUMPLE o NO CUMPLE. NO SE PUDO COMPROBAR vale solo en I-11 y solo si no hubo forma de ver la página (ni capturas ni navegador). Una primera pantalla solo de letra cumple si el título grande o un ejemplo a la vista nombra a ese público o su momento; el color o el tono, solos, ni bastan ni bloquean.
- **Un producto o un lugar del oficio también vale:** no hace falta que salga una persona. Nunca se pide una foto de banco ni gente hecha con IA para cumplir.
- Al aprobar se agrega «falta confirmarlo con 3 personas de tu público». Sin explicarles nada: «¿esto es para alguien como tú?», «¿esto te pasa?» y «¿qué vende?». Es un consejo; no frena.

## 1. Estrategia y marketing
| ID | Qué se verifica | Tipo | Estado |
|---|---|---|---|
| C-06 ★ | Todo lo que la página promete existe hoy o está marcado como «próximamente» | JUICIO + prueba en vivo | Probado |
| C-01 ★ | Sin cifras, testimonios ni logos sin fuente comprobable | AUTO + JUICIO | Probado |
| C-03 | La oferta no se mezcla con la metodología | AUTO | Probado |
| C-07 | Los beneficios prometidos están cubiertos, sin huecos | JUICIO | Probado |
| P1/P6/P8 ★ | Titular centrado en el cliente; oferta clara (qué, para quién, qué hacer); se entiende solo con titular, subtítulo y botón | JUICIO + AUTO (palabras) | Probado |

## 2. Copy
| C-04 | Sin frases de plantilla IA | AUTO | Probado |
| C-05 | Titular ≤ 10 palabras, con resultado | AUTO | Probado |
| C-12 ★ | **Habla como su país:** la página trata al comprador como se trata en su país (tú, vos, usted), con las palabras, la moneda y las formas de pago que él usa, y el tono que pide el negocio. Prueba: citar la palabra, el precio o el pago que un comprador de ese país no usaría, y poner el suyo. Si no se sabe a qué país vende, se pregunta | JUICIO | Aprobado |
| P2 ★ | Beneficio y transformación, no solo funciones; lenguaje simple | JUICIO | Probado |

## 3. Venta y conversión («capacidad de venta»)
| V-01 ★ | Una sola acción principal, con texto igual en todos los botones y que anuncia lo que se obtiene (C-02, P3) | AUTO + JUICIO | Probado |
| V-02 | Botón visible sin scroll en móvil | AUTO | Probado |
| V-03 | Alternativa para quien aún no está listo (P4) | JUICIO | Probado |
| V-04 | Las objeciones reales están respondidas | JUICIO | Borrador |
| V-05 ★ | Confianza honesta: aviso legal, identidad del negocio, garantía real, sin exageraciones (P5) | AUTO (existe) + JUICIO | Probado |
| V-06 | Pasos del clic al mensaje enviado ≤ 2 | AUTO | Aprobado |
| V-07 | Medición presente, declarada en el aviso de privacidad | AUTO | Aprobado |
| V-08 | **Prueba de verdad:** si existe una demo que funciona, la página la enlaza cerca del momento en que más interesa, sin competir con el botón principal. Prueba: recorrerla hasta donde la página promete y comprobar que avisa que es de prueba | JUICIO + prueba | Aprobado |
| C-08 | Contacto sin exponer datos | AUTO | Probado |

## 3a. Que ningún cliente se pierda
Lo mide `contacto.cjs` (dentro de `revisar.cjs`) sin enviar nada. Sin navegador, NO SE PUDO COMPROBAR.
| ID | Qué se verifica | Tipo | Estado |
|---|---|---|---|
| F-01 ★ | **El mensaje sale de verdad:** cada formulario envía los datos a algún lado y «gracias» aparece solo si el envío salió bien. Si dice «gracias» sin enviar, solo recarga la página o abre el programa de correo, BLOQUEA. Que llegue de verdad lo confirma la persona: va en «No pude comprobar» hasta que lo diga | AUTO + prueba | Aprobado |
| F-02 | **Si falla, no se pierde lo escrito:** avisa, conserva los campos y ofrece otra vía | AUTO | Aprobado |
| F-03 ★ | **Cada botón de contacto abre lo que dice:** WhatsApp, teléfono y correo reales, con código de país; ningún enlace roto o a una parte que no existe. Si falla el principal, BLOQUEA | AUTO | Aprobado |
| F-04 | **Sin claves a la vista** en la página ni en sus archivos. Si hay una, BLOQUEA: se quita, se cambia por una nueva y se guarda en el servidor. En el informe nunca se copia entera | AUTO | Aprobado |
| F-05 | **Antispam que no molesta** y solo los datos que se usan | AUTO + JUICIO | Aprobado |

## 3b. Embudo y empuje a comprar
Solo lo que no estaba arriba. Ya cubiertos: titular claro (P1/P6/P8, I-06), beneficio antes que función (P2), una sola acción (V-01), sin exagerar (C-06, V-05) y cada hallazgo con porqué y texto listo («Cómo entrega»).
| ID | Qué se verifica | Tipo | Estado |
|---|---|---|---|
| E-V1 | Cada sección responde «¿a mí qué me importa?» y habla del cliente, no de la empresa | JUICIO | Aprobado |
| E-V2 ★ | Capta contacto aunque no compre hoy, con un regalo útil (demo, diagnóstico, guía) que cumple exactamente lo que dice | JUICIO + prueba | Aprobado |
| E-V3 | Hay seguimiento después del contacto: entrega lo prometido, luego valor, prueba real y oferta. Si no existe, se dice | JUICIO (pregunta al negocio) | Aprobado |
| E-V4 | Testimonios solo con nombre y resultado reales; garantía visible si existe | JUICIO | Aprobado |
| E-V5 | Razón para actuar ahora, siempre verdadera; si no hay una real, no se pone | JUICIO | Aprobado |
| E-V6 | El informe cierra con las 3 mejoras de mayor impacto | AUTO | Aprobado |
| E-V7 | Cada número que se mide sirve para decidir algo: se dice qué se hará si sale alto o bajo; si no decide nada, no se mide | JUICIO | Aprobado |

## 3c. Cómo decide y cómo lee el cliente
Fuerza de cada uno en `bases.md`.
| ID | Qué se verifica | Tipo | Estado |
|---|---|---|---|
| S-01 | **Orden que convence:** cada sección responde la duda que dejó la anterior (guía: dolor, solución, prueba, precio, botón). Prueba: escribir la duda que deja cada sección y ver si la siguiente la contesta | JUICIO | Aprobado |
| S-02 ★ | **Costo de no actuar:** se muestra lo que el cliente pierde hoy si sigue igual, con una situación verdadera; sin cifras inventadas y sin asustar | JUICIO | Aprobado |
| S-03 | **Decidir es fácil:** se sabe qué opción es para quién, el precio está junto a lo que recibe, y se aclara el riesgo (qué pasa después de la prueba, cómo se cancela) solo con lo que es cierto | JUICIO | Aprobado |
| S-04 | **Lectura en diagonal:** leyendo solo títulos y botones se entiende qué vende, para quién, qué gana y qué hacer. Prueba: copiarlos en una lista y leerla sola | JUICIO | Aprobado |
| S-05 | **Palabras fáciles:** una idea por frase, verbo activo, más «tú» que «nosotros» y palabras del cliente. Prueba: citar las frases que no cumplen, con su versión corregida | JUICIO | Aprobado |
| S-06 | **El plan se elige por su situación:** cada plan se presenta con una pregunta que el cliente responde al instante («¿tienes mesas?»), no con una lista para comparar; y subir de plan coincide con que su negocio creció | JUICIO | Aprobado |
| S-07 ★ | **Vende lo que de verdad compra:** hay UNA razón de fondo elegida en la ficha (tiempo, tranquilidad, más ventas, estatus…) y el título, la primera escena y el cierre la venden, con situaciones y no con la palabra suelta. Prueba: escribir en una frase qué vende cada uno de los tres; si no coinciden, o describen el producto, no cumple. Si nadie la eligió, proponerla marcada como SUPUESTO | JUICIO | Aprobado |

## 4. Diseño y color
| D-01 | Contraste de texto ≥ 4,5 a 1 | AUTO | Probado |
| D-02 | Paleta de marca aplicada; sin degradado violeta-azul de plantilla | AUTO | Aprobado |
| D-03 | Un titular dominante por pantalla; jerarquía clara | JUICIO | Aprobado |
| D-04 | Imágenes reales del producto, o ninguna; sin stock genérico | JUICIO | Aprobado |
| D-05 | Ritmo variable entre secciones; no tres tarjetas iguales | JUICIO | Probado |
| D-06 | Acabado: sin bloques vacíos ni desequilibrios | JUICIO | Probado |
| D-07 ★ | **Se lee y se ve bien en teléfono y laptop:** a 360, 390 y 1366x650, bajando toda la página, ningún texto, precio, botón o imagen importante queda cortado, tapado o fuera de la pantalla, y la letra se lee sin acercar. **En laptop, cada mensaje cabe entero con su imagen y su botón** en 650 px de alto menos la barra fija: si al bajar se corta arriba y al subir se corta abajo, no cumple. Eso lo mide el script («no cabe entero» = no cumple); no se exige en preguntas, formularios, tablas ni textos largos, donde bajar es normal. Prueba: una captura por pantalla, miradas una por una; que el script dé 0 fallas no basta. Si se corta un texto o un botón, BLOQUEA | JUICIO + prueba | Aprobado |
| D-08 ★ | **Nivel visual, lado a lado:** su captura junto a la de la página de la que parte y, si existe, junto a la página actual del negocio. No cumple si se ve claramente peor hecha, si las maquetas comparten la misma composición, o si hay dibujos de formas básicas, recuadros medio vacíos o ningún protagonista real. Prueba: las dos capturas y las 3 diferencias que más se notan. Sin capturas: NO SE PUDO COMPROBAR, nunca CUMPLE | JUICIO + prueba | Aprobado |

## 4b. Diferenciación («que no se parezca a todas las demás»)
Lupa debe detectar y ayudar a corregir lo genérico de las páginas hechas con IA. Se trata de **calidad y originalidad**, no de ocultar que se usó IA. Si el negocio usa IA, lo dice.
| E-01 ★ | **Prueba de intercambio:** si se cambia el nombre por el de un competidor, ¿la página sigue valiendo igual? Si sí, es genérica | JUICIO | Aprobado |
| E-02 ★ | **Especificidad:** el texto trae detalles propios del negocio y su rubro (situaciones, palabras de sus clientes), no frases que sirven para cualquiera | JUICIO + AUTO (lista de frases comunes) | Aprobado |
| E-03 | Sin patrones genéricos de IA: lista de vicios visuales y de copy (C-04, D-02, D-05) | AUTO + JUICIO | Parcial |
| E-04 | Material propio: capturas, fotos o diagramas del producto real, no stock | JUICIO | Aprobado |
| E-05 | Una idea visual propia que conecte con el negocio (en la landing: canales conectados a un centro de atención) | JUICIO | Probado |
La app **propone** la corrección; el texto nuevo lo aprueba una persona (regla de este proyecto: copy aprobado antes de aplicarlo).

## 4c. Impacto que vende («que sorprenda y a la vez convierta»)
páginas que no parezcan hechas con IA, que se vean actuales (2027), con movimiento y efectos, y que se note que hay algo novedoso. El efecto debe ayudar a vender, nunca frenar.
| ID | Qué se verifica | Tipo | Estado |
|---|---|---|---|
| I-01 ★ | **Momento memorable:** una escena o interacción propia del producto que alguien contaría tras verla 5 segundos (no decoración) | JUICIO | Aprobado |
| I-02 ★ | **El efecto vende:** el movimiento enseña el beneficio; si se quita y el mensaje no pierde nada, sobra | JUICIO | Aprobado |
| I-03 | **Impacto sin costo:** botón visible desde el inicio, carga rápida en móvil, funciona en teléfonos baratos y con «reducir movimiento» | AUTO | Aprobado |
| I-04 ★ | **Novedad:** algo que no se ve en la competencia ni en plantillas (comparar con 3 rivales) | JUICIO | Aprobado |
| I-05 | **Se siente vivo:** movimiento y efectos al bajar, al tocar o al pasar el ratón, y datos que se mueven; con medida | JUICIO | Aprobado |
| I-07 ★ | **Dos miradas:** la página le habla al dueño (quien paga) y en cada escena se ve lo que recibe su cliente y lo que gana él; si solo se ve la compra, parece la web de su negocio y no lo que se le vende | JUICIO | Aprobado |
| I-08 ★ | **El dueño juega:** en cada función importante toca algo y ve al momento qué cambia para él y para su cliente, con los mismos toques que en el producto real; si no toca, igual se entiende | JUICIO + prueba | Aprobado |
| I-09 ★ | **Se sabe qué tocar:** el siguiente botón del juego se señala solo (mano, relieve, onda), uno a la vez; y lo que en el producto pasa sin que el cliente toque nada, en la página también avanza solo | JUICIO + prueba | Aprobado |
| I-10 ★ | **Lo dibujado también promete:** el efecto principal representa una regla real del producto (ej.: la barrera se abre al confirmar el pago) y ninguna imagen ni animación insinúa algo que no existe (ej.: moto en un mapa = seguimiento en vivo). Prueba: anotar qué cree quien solo mira, sin leer, y buscarlo en el código. Si insinúa algo falso, se trata como C-06 | JUICIO + prueba | Aprobado |
Video: sin decidir. Por defecto, efectos hechos con código (más ligeros); video solo si es una grabación real del producto y no frena la carga.

## 5. Facilidad de uso (apps y landings)
| U-01 ★ | Pasos desde el registro hasta la primera tarea útil ≤ N (N por definir) | AUTO con recorrido en navegador | Aprobado |
| U-02 | Botones con la acción real, no «Enviar» ni «OK» | AUTO | Aprobado |
| U-03 | Pantallas vacías dicen qué hacer a continuación | AUTO + JUICIO | Aprobado |
| U-04 | Los errores explican cómo arreglarlos | JUICIO | Aprobado |
| U-05 | Móvil: sin desbordes, objetivos ≥ 44 px | AUTO | Probado |
| U-06 | Teclado y foco visibles | AUTO | Probado |
| U-07 | Se puede deshacer o cancelar lo importante | JUICIO | Aprobado |

## 6b. Que te encuentren: buscadores (SEO) y respuestas con IA (GEO/AEO)
Bases en `bases.md`.
| ID | Qué se verifica | Tipo | Estado |
|---|---|---|---|
| B-01 | Se puede indexar: sin `noindex` al publicar, `robots.txt` deja pasar a Google y a los buscadores de IA (OAI-SearchBot, PerplexityBot), sitemap y canonical | AUTO | Aprobado |
| B-02 | El texto importante existe como texto en la página (no solo en imágenes, animaciones o video) | AUTO | Aprobado |
| B-03 | Datos estructurados válidos (negocio, producto, precios, preguntas) y que coinciden con lo que se ve | AUTO | Aprobado |
| B-04 ★ | **Respuestas citables:** las preguntas reales del cliente (qué es, para quién, cuánto cuesta, cómo empiezo) tienen respuesta directa y corta, con datos propios comprobables | JUICIO | Aprobado |
| B-05 ★ | **Identidad clara:** quién está detrás, dónde y cómo contactar, igual que en sus perfiles externos (Google Business, redes) | AUTO + JUICIO | Aprobado |
No se exige `llms.txt`: sin efecto probado en citas (ver `bases.md`).

## 6. Técnico (lo mínimo)
| ID | Qué se verifica | Tipo | Estado |
|---|---|---|---|
| T-01 | **Rápida en un teléfono sencillo:** lo principal aparece en 2,5 s o menos (`velocidad.cjs`). Si tarda más, no se publica sin el sí de la persona. Se dice qué archivo la frena y cómo aligerarlo | AUTO | Aprobado |
| T-02 | **No da saltos al cargar** (0,1 o menos), fotos ligeras y del tamaño que se ve, letras guardadas en la página | AUTO | Aprobado |

Metadatos, imagen social, canonical, icono, estructura de títulos, sin errores de consola. AUTO, Probado. Safari: pendiente. No es diferencial: se apoyará en herramientas existentes como evidencia.

## Lo que hace del conjunto un diferencial
1. **C-06 + C-01:** necesitan acceso al producto y a las fuentes; un script que solo lee la URL no los hace.
2. **El porqué de cada hallazgo** (principio explicado) y la marca AUTO/JUICIO.
3. **Prueba ejecutable por hallazgo y reverificación:** el informe se cierra.
4. **Sección «lo que no pude comprobar».**
