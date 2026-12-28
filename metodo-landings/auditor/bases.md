# Auditor: bases de los criterios (interno)

**Uso interno:** los informes del auditor explican el principio con palabras simples y NO citan libros ni autores. Este archivo es la prueba de dónde sale cada criterio.

**Fuerza de la base**
- **Fuerte:** estudio publicado y replicado, datos reales a gran escala o norma oficial.
- **Media:** estudio sólido que no mide ventas directamente, o efecto real pero que depende del contexto.
- **Débil:** práctica de especialistas o datos de empresas que venden herramientas; se comprueba midiendo en cada landing.
- **Regla:** ninguna cifra de marketing entra aquí sin estudio o fuente original verificada. Las «estadísticas» de blogs sin fuente no cuentan.

## Primera impresión y diseño (D-01 a D-06, E-01 a E-05)
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| Juicio en medio segundo | Fuerte | La gente decide si una web le atrae en unos 50 ms, y ese juicio coincide con el que da mirándola más tiempo | Lindgaard, Fernandes, Dudek y Brown (2006), *Behaviour & Information Technology* 25, 115–126. doi:10.1080/01449290500330448 |
| Lo simple y lo familiar gustan más | Fuerte | Las webs con poca complejidad visual y estructura reconocible se juzgan más atractivas desde los 17 ms | Tuch et al. (2012), *Int. J. of Human-Computer Studies* 70(11), 794–811. doi:10.1016/j.ijhcs.2012.06.003 |
| Lo bonito parece más fácil | Fuerte | El diseño atractivo se percibe como más fácil de usar (replicado en otra cultura) | Kurosu y Kashimura (1995), CHI '95; Tractinsky (1997), CHI '97 |

**Consecuencia para el auditor:** la novedad (I-04) va **dentro** de una estructura reconocible: logo arriba, título, botón y prueba visibles. Innovar en la escena y el movimiento, no en dónde está cada cosa. Una página «rara» pierde en la primera impresión.

## Impacto que vende (I-01 a I-05)
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| Velocidad = ventas | Fuerte (correlación) | 0,1 s más rápido en móvil se asoció con +8,4 % de conversión en tiendas y +10,1 % en viajes. 37 marcas, 30 millones de sesiones, 2019. Lo encargó Google | Deloitte con Google y Fifty-Five (2020), «Milliseconds Make Millions»; resumen en web.dev |
| El movimiento atrae la atención (bien o mal) | Fuerte (especialistas + atención visual) | El movimiento capta la mirada de forma automática; útil si guía y explica, dañino si distrae del botón. Cuanto más se repite, más corto y suave | Nielsen Norman Group: «Animation Usability», «Animation for Attention and Comprehension», «Animation Duration» |
| Respetar «reducir movimiento» | Fuerte (norma) | El movimiento puede causar mareo y náuseas; la norma pide poder apagarlo (`prefers-reduced-motion`) | WCAG 2.1/2.2, criterio 2.3.3 y técnica C39 (W3C) |
| El momento más fuerte y el final | Media | De una experiencia se recuerda sobre todo el pico y el final. Probado para la memoria, no directamente para ventas | Kahneman, Fredrickson, Schreiber y Redelmeier (1993), *Psychological Science* 4(6), 401–405 |
| Lo distinto se recuerda | Media | Un elemento que destaca del resto se recuerda mejor (efecto de aislamiento) | von Restorff (1933), *Psychologische Forschung* 18 |
| Verse reflejado (I-06, I-11) | Media (experimentos con anuncios, no landings) | Referirse al propio lector hace que procese más el mensaje y puede persuadir más **si los argumentos son fuertes**; combinado con otros estímulos el efecto puede bajar o invertirse | Burnkrant y Unnava (1995), *Journal of Consumer Research* 22(1), 17–26 (según resumen) |
| Lo que uno hace, lo valora más (I-08) | Media (experimentos con objetos, no landings) | La gente valoró más lo que armó con sus manos, pero **solo si lo terminó**. Por eso el juego debe ser corto y acabar en algo logrado | Norton, Mochon y Ariely (2012), *J. of Consumer Psychology* 22(3), 453–460. doi:10.1016/j.jcps.2011.08.002 (resumen, visto 2026-12-22) |
| Tocar la pantalla da sensación de «es mío» (I-08) | Media (un estudio, compras simuladas) | Quien eligió con pantalla táctil valoró más el producto que con ratón | Brasel y Gips (2014), *J. of Consumer Psychology* 24, 226–233 (nota de la universidad, no el artículo) |
| «Futurista» vende | **Débil** | No hay estudios que lo prueben. Puede dar prestigio o estorbar | Medir clics en cada landing (V-07) |

## Mensaje, dolor y botón (P1–P8, C-05, V-01 a V-04)
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| Nombrar el dolor (lo que se pierde) | Media | Perder suele pesar más que ganar lo mismo. Hoy se discute cuánto: el efecto depende del contexto y no siempre aparece | Kahneman y Tversky (1979), *Econometrica* 47(2); revisión crítica: Gal y Rucker (2018), *J. of Consumer Psychology* 28(3) |
| Una sola acción principal | Media | El «exceso de opciones» NO es una ley: un metaanálisis de 50 experimentos (5.036 personas) halló efecto medio casi cero. Una acción clara se justifica por foco y claridad, no por «más opciones = menos ventas» | Scheibehenne, Greifeneder y Todd (2010), *J. of Consumer Research* 37(3), 409–425 |
| Titular corto con resultado (≤10–12 palabras) | Débil | Práctica de especialistas en conversión; sin estudio que fije el número | Medir con la prueba de 5 segundos |

## Confianza y prueba social (C-01, V-05)
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| Lo que hacen otros convence | Media | Mensajes con lo que hace la mayoría cambiaron conductas en un hotel; las réplicas posteriores dan resultados mixtos | Goldstein, Cialdini y Griskevicius (2008), *J. of Consumer Research* 35(3) |
| Prohibido inventar testimonios o reseñas | Fuerte (norma) | Reseñas y testimonios falsos están prohibidos y multados en EE. UU. desde 2024; en la UE, por la directiva de prácticas comerciales desleales | FTC, regla final sobre reseñas y testimonios falsos (agosto 2024); Directiva (UE) 2019/2161 |

## Buscadores y respuestas con IA (B-01 a B-05)
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| Para las respuestas con IA de Google basta un buen SEO | Fuerte (fuente oficial) | No hay requisitos especiales para salir en AI Overviews o AI Mode: estar indexado, rastreable, con buen contenido y buena experiencia | Google Search Central, «AI features and your website» y guía de optimización para funciones de IA (2025) |
| Datos, citas y fuentes hacen que la IA te cite más | Media | En un experimento, añadir estadísticas, citas de fuentes y referencias subió la visibilidad en respuestas de IA hasta un 40 % (37 % en Perplexity real); varía según el tema | Aggarwal et al. (2024), «GEO: Generative Engine Optimization», KDD '24. doi:10.1145/3637528.3671900 |
| Dejar pasar a los buscadores de IA | Fuerte (fuente oficial) | OpenAI pide permitir OAI-SearchBot en `robots.txt` para salir en su búsqueda | Documentación de bots de OpenAI |
| `llms.txt` no ayuda (por ahora) | Media (datos de empresas de SEO) | Estudio de unos 300.000 dominios: sin relación entre tener el archivo y ser citado; Google dijo en 2025 que no lo usa | SE Ranking (2025); Ahrefs (137.000 sitios); Gary Illyes, Search Central Live (julio 2025) |
| Identidad y confianza (quién está detrás) | Débil-media | Google valora contenido útil de fuentes identificables (pautas E-E-A-T de sus evaluadores); no es una señal directa medible | Google, pautas para evaluadores de calidad de búsqueda |

## Lo que falta para que el auditor sea «científico» de verdad
1. **Medir resultados propios:** clics al botón y prueba de 5 segundos antes y después de cada corrección. Sin eso, el método se apoya en estudios de otros, no en los nuestros.
2. **Escala de puntaje** (decisión pendiente del usuario).
3. **Revisar este archivo cada 6 meses** y añadir estudios nuevos solo con fuente original.

Verificado en la web el 2026-12-19: Deloitte/web.dev, Lindgaard, Tuch, Kurosu/Tractinsky, WCAG 2.3.3, Kahneman 1993, Scheibehenne, NN/g (por títulos y resúmenes). También verificados: Aggarwal 2024 (GEO), guía de Google sobre funciones de IA, estudios de llms.txt (SE Ranking, Ahrefs). De memoria, sin abrir en esta revisión: documentación de bots de OpenAI, pautas E-E-A-T, Kahneman y Tversky 1979, Gal y Rucker 2018, von Restorff 1933, Goldstein et al. 2008, FTC 2024, Directiva 2019/2161.

## Cómo se escribe
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| Escribir sencillo | Media (correlación) | Páginas con lectura de primaria: 11,1 % de conversión; nivel profesional: 5,3 %. No prueba causa | Unbounce, Conversion Benchmark Report 2024 |
| Hablar concreto | Media (atención al cliente, no landings) | El cliente queda más satisfecho y compra más cuando le hablan con detalles precisos | Packard y Berger (2021), *Journal of Consumer Research* 47(5), 787–806 (según resumen) |

## Cómo decide y cómo lee el cliente (S-01 a S-05)
Buscado el 2026-12-22 en resúmenes de buscador, sin abrir los artículos completos. Ninguno mide ventas en landings.
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| El orden cambia cómo se entiende (S-01) | Débil para landings | Lo que se lee primero influye en cómo se interpreta lo que sigue. No prueba que «dolor, solución, prueba, precio, botón» sea el mejor orden: eso es práctica de especialistas | *Frontiers in Psychology* (2022), «Sequential information processing in persuasion». doi:10.3389/fpsyg.2022.902230 |
| Perder pesa más que ganar (S-02) | Media | Al reunir 607 estimaciones de 150 artículos, perder pesó cerca del doble que ganar. No mide si un texto de pérdida vende más | Brown, Imai, Vieider y Camerer (2024), *Journal of Economic Literature* 62(2), 485–516. doi:10.1257/jel.20221698 |
| Decidir cansa cuando es difícil (S-03) | Media | El exceso de opciones pesa según lo complejas que sean, lo difícil de la decisión, si la persona sabe lo que quiere y su objetivo. Matiza a Scheibehenne (2010). No cubre poner el precio junto a lo que recibe ni aclarar el riesgo: eso es práctica, débil | Chernev, Böckenholt y Goodman (2015), *J. of Consumer Psychology* 25(2), 333–358 |
| Se lee por títulos (S-04) | Media (seguimiento ocular, no ventas) | Uno de los patrones al leer en la web es saltar de título en título sin leer el texto de en medio | Nielsen Norman Group, «Text Scanning Patterns: Eyetracking Evidence» |
| Palabras simples (S-05) | Media para palabras; débil para frases cortas y verbo activo | Cambiar palabras simples por largas sin necesidad hizo ver peor al autor. Frases cortas y verbo activo son recomendación de guías; no hallé un estudio que los aísle. Ver también «Escribir sencillo» | Oppenheimer (2006); guías de lenguaje claro de digital.gov |

## Velocidad y contacto (T-01, T-02, F-01 a F-05)
Páginas oficiales abiertas el 2026-12-28.
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| Lo principal en 2,5 s; saltos de 0,1 o menos | Fuerte (fuente oficial del umbral) | Son los límites de «bueno», medidos en 3 de cada 4 visitas reales. Lupa simula una: orienta, no es lo mismo | web.dev, «LCP» y «CLS» |
| La imagen principal nunca espera (`lazy`) y puede ir con prioridad | Fuerte (fuente oficial) | Con `lazy` siempre se retrasa | web.dev, «Optimize LCP» |
| Teléfono y red de la prueba | Fuerte (fuente oficial) | 150 ms, 1,6 Mbps y procesador 4 veces más lento por defecto en móvil | Lighthouse, `docs/throttling.md` |
| Un formulario que no llega pierde la venta | Lógica, sin estudio | No hace falta: el mensaje no existe para el negocio | Se comprueba con la prueba real |
| Cambiar una sola cosa y no decidir con pocas visitas | Fuerte (estadística) | `resultados.cjs` usa la prueba exacta de Fisher. Compara fechas distintas, no dos grupos al azar: otra causa puede mezclarse | Método estándar |

## Qué compra de verdad (S-07)
Buscado el 2026-12-23 en resúmenes de buscador, sin abrir los artículos completos. Son marcos para pensar: ninguno prueba que una landing venda más.
| Base | Fuerza | Qué dice | Fuente |
|---|---|---|---|
| La compra resuelve algo práctico, emocional y social | Débil-media (casos y marco, no experimento) | La gente «contrata» un producto para un trabajo, con esas tres dimensiones | Christensen, Hall, Dillon y Duncan (2016), «Know Your Customers' Jobs to Be Done», *HBR*, sept. (R1609D); extracto en HBS Working Knowledge |
| Hay valores básicos y aspiracionales | Débil-media (consultora, encuestas propias) | 30 elementos para consumidores (2016) y 40 para empresas (2018), en pirámide. Dice hallar relación con lealtad e ingresos; cifras sin comprobar | Bain, «Elements of Value», *HBR* |
| Elegir UNA sola | Débil | Práctica de especialistas | Se comprueba con 3 clientes objetivo |
