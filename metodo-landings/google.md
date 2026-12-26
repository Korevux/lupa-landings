# Que te encuentren: Google y respuestas con IA

Fuentes oficiales, leídas el 2026-12-26 (abajo). Si pasó más de un año, vuelve a abrirlas.
**No prometas puestos ni fechas.** Google decide si la muestra y cuándo; rastrear puede tardar de unos días a unas semanas. No hace falta pagar por «AEO» o «GEO», ni crear `llms.txt`: Google dice que no lo usa.

## Pedido suelto: «Haz que me encuentren en Google»
Sin etapas, hojas ni puertas. Quien lo pide no sabe de esto: habla sencillo y haz tú el trabajo.
1. **Mira la página:** dirección, archivos de la carpeta, `/robots.txt` y `/sitemap.xml`. Si no tiene ninguna, pide la dirección y espera. Fíjate dónde vive: dominio propio, subcarpeta de otro (`usuario.github.io/pagina`) o una herramienta (Wix, WordPress, Canva).
2. **Responde corto:** una línea por cosa, con ✅ ya está, 🔧 lo arreglo yo o ✍️ te toca a ti. Pregunta solo lo que no se ve, en una ronda.
3. **Arregla ya, en esta misma respuesta,** lo de «Lo que queda listo», en sus archivos y sin tocar el diseño ni los textos aprobados. No esperes a que esté publicada ni pidas confirmar lo que la página ya dice: usa la dirección que te dio. Un dato que falte no frena lo demás: déjalo fuera y pídelo al final. Si está en otra herramienta, dale el texto y dile dónde se pega. Publicar sí pide su sí.
4. **Cuando esté en internet,** sigue «Search Console». Si aún no está publicada, solo este paso espera.
5. **Comprueba** antes de cerrar: los archivos existen, el `JSON-LD` es válido, no queda `noindex` en las páginas públicas y la dirección es la misma en canonical, `robots.txt` y sitemap.

## Lo que queda listo (etapa 5)
- **Título y descripción** únicos, con lo que la persona escribiría en Google: qué vende y dónde. Los textos salen de la ficha.
- **Sin `noindex`** en la versión que se publica (en la de prueba sí conviene).
- **`robots.txt`** en la raíz del dominio: deja pasar a todos y apunta al mapa del sitio. No bloquees `Googlebot` ni `OAI-SearchBot` (el que usa ChatGPT para mostrar páginas). `GPTBot` es otra cosa, entrenar modelos: lo decide el dueño. En una subcarpeta de otro dominio no sirve; dilo y sigue.
```
User-agent: *
Allow: /

Sitemap: https://<dominio>/sitemap.xml
```
- **`sitemap.xml`** con la dirección completa de cada página pública. Las de prueba y las de «gracias» van fuera y con `noindex`.
- **Canonical** con la dirección definitiva, igual que en el sitemap.
- **Datos del negocio** (`JSON-LD` de schema.org): describen al negocio, no lo que vende. `LocalBusiness` (o un tipo suyo, como `Restaurant` o `RealEstateAgent`), con nombre y dirección, si atiende en un lugar; `Organization` si no. Solo lo que también se ve en la página. Nunca reseñas, notas, precios ni horarios inventados: lo que falte se deja fuera y se pide.
- **El texto importante es texto,** no una imagen, y responde lo que la gente pregunta: qué es, para quién, cuánto cuesta y cómo empieza.

## Search Console, con la persona (etapa 7, ya publicada)
Un paso por mensaje; espera a que diga que lo hizo. Es gratis y lo hace ella con su cuenta de Google: no le pidas la contraseña ni entres por ella.
1. Abre https://search.google.com/search-console y elige **«Prefijo de la URL»**. Pega la dirección completa, con `https://`. («Dominio» también vale, pero hay que tocar el DNS.)
2. Elige **«Etiqueta HTML»**, copia la etiqueta y pégala en el chat. Tú la pones en el `<head>` de la página principal, publicas con su sí y ella toca «Verificar». La etiqueta se queda: si se quita, se pierde el acceso.
3. En **«Sitemaps»**, escribe `sitemap.xml` y envía.
4. Arriba, en **«Inspeccionar»**, pega la dirección y toca **«Solicitar indexación»**. Una vez basta: repetirlo no la acelera.
5. En la configuración, mira que el sitio esté **incluido en las funciones de IA generativa** de la Búsqueda. Si no encuentra esa opción, sigue: los menús cambian.
6. **Vuelve en una semana** y mira «Páginas». Si dice que no está indexada, que te pegue el motivo.

**Si atiende en un lugar o va a casa del cliente:** sugiérele crear su Perfil de Empresa en Google, uno solo y con el mismo nombre, dirección y teléfono que en la página.

## Cierre
```
🔎 Quedó listo: <solo lo que cambiaste y comprobaste; si no cambiaste nada, dilo>
✍️ Te toca a ti: <pasos de Search Console que faltan>
⏳ Google puede tardar de días a semanas, y no garantiza que salga.
```

## Fuentes
- IA en la Búsqueda: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=es
- Verificar el sitio: https://support.google.com/webmasters/answer/9008080?hl=es
- Pedir indexación: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=es
- robots.txt: https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt?hl=es
- Sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=es
- Negocio local: https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=es
- Perfil de Empresa: https://support.google.com/business/answer/3038177?hl=es
- Robots de OpenAI: https://developers.openai.com/api/docs/bots
