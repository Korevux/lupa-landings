/* El personaje. Emociones: saluda, sospecha, hallazgo, susto, confundido, orgulloso.
   Son 6 imágenes: img/lupa-<emocion>.webp. Para otra guía con otro personaje, cambia las imágenes y deja los mismos nombres.
   Se hacen con guias/lupa/fuente/personajes3d (ver su LEEME). */
window.PERSONAJE = ['saluda', 'sospecha', 'hallazgo', 'susto', 'confundido', 'orgulloso']
  .map(e => `<img class="cj c-${e}" src="img/lupa-${e}.webp" alt="" width="420" height="420" decoding="async">`).join('');
