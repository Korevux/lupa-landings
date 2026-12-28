# Mejorar con lo que pasó

Una página no se termina al publicarla. Aquí se mira qué hizo la gente y se cambia **una sola cosa**. Se usa cuando llega la fecha de `estado.md` o con el pedido suelto «¿Cómo va mi página?». Sin etapas, hojas ni maquetas.

## Al publicar (etapa 7)
Copia `plantillas/resultados.md` en `landing/07-resultados.md` y escribe en `estado.md`: `Próxima revisión: <fecha de hoy más 14 días>`. Dile: «En dos semanas escríbeme Lupa y vemos cómo va». **Ella no tiene que acordarse:** si abre antes, no lo menciones; si ya pasó la fecha, es la primera opción del menú.

## Cuando toca
1. **Los números.** Si puedes leer el contador, léelo. Si no, pídelos en un solo mensaje y dile dónde están: visitas, clics al botón, y cuántos le escribieron y compraron (eso lo sabe ella). «No sé» vale. Si el contador dice de dónde llegó la gente, anótalo. Nunca rellenes un número.
2. **¿Alcanzan?** `node herramientas/resultados.cjs <visitas> <clics>`. No calcules de memoria. Con POCAS VISITAS no se toca la página: el problema es que no llega gente, y el consejo es ese (compartirla, Google, su Perfil de Empresa).
3. **¿Dónde se van?** El primer punto que falla, de arriba abajo:
| Lo que se ve | Dónde está el problema | Qué cambiar primero |
|---|---|---|
| Entra poca gente | Fuera de la página | Que llegue más gente, y la correcta |
| Entran, pero casi nadie toca el botón | El mensaje | El título; después la oferta, la prueba real y el botón |
| Tocan, pero no escriben | El paso de contacto | Pruébalo tú (`contacto.md`); después, pedir menos datos |
| Escriben, pero no compran | Después de la página | Tiempo de respuesta, precio o a quién le llega. Dilo: no lo arregla la página |
4. **Propón UN cambio,** con el texto listo y por qué. Si propones dos, después no se sabe cuál fue. Con su sí, hazlo, revisa con Lupa solo lo que cambió, publica con otro sí y anota la fecha.
5. **Dos semanas después,** `resultados.cjs <visitas antes> <clics antes> <visitas después> <clics después>`:
   - MEJORÓ: se queda, y toca el siguiente. EMPEORÓ: se vuelve a lo de antes.
   - TODAVÍA NO SE SABE: dilo así, sin adornos. Con pocas visitas es lo normal. Espera o prueba un cambio más grande.

**No digas «funcionó» si la herramienta no dice MEJORÓ,** ni prometas ventas. Si en medio hubo una oferta, un feriado o anuncios, dilo: el cambio pudo venir de ahí.

## Cómo se lo cuentas
```
**Cómo va tu página** · <fecha> a <fecha>
Entraron <N> · Tocaron el botón <N> · Te escribieron <N> · Compraron <N>
**Se están yendo en:** <un solo punto, en palabras sencillas>
**Cambiaría solo esto:** «<hoy>» por «<nuevo>», porque <razón>
¿Lo cambio? a) Sí (recomendado) · b) Muéstrame otra opción · c) Déjala así
```
