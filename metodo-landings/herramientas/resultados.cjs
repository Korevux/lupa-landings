// ¿El cambio funcionó o fue suerte? Compara dos períodos con las cuentas hechas, para no calcular de memoria.
// Uso: node resultados.cjs <visitas antes> <clics antes> [<visitas después> <clics después>]
// Con un solo período dice si ya hay datos para decidir. «Clics» puede ser también mensajes o ventas: lo mismo en los dos períodos.
const n = process.argv.slice(2).map(Number), [v1, c1, v2, c2] = n;
if (![2, 4].includes(n.length) || n.some((x) => !Number.isInteger(x) || x < 0) || !v1 || c1 > v1 || (n.length === 4 && (!v2 || c2 > v2))) { console.log('Uso: node resultados.cjs <visitas antes> <clics antes> [<visitas después> <clics después>]. Los clics no pueden pasar de las visitas'); process.exit(1); }
const de100 = (c, v) => (c / v * 100).toFixed(1).replace('.', ',').replace(',0', '');
// Entre qué valores puede estar de verdad (Wilson, 95 %)
const rango = (c, v) => { const z = 1.96, p = c / v, d = 1 + z * z / v, m = (p + z * z / (2 * v)) / d, a = z * Math.sqrt(p * (1 - p) / v + z * z / (4 * v * v)) / d; return [Math.max(0, m - a), Math.min(1, m + a)]; };
if (n.length === 2) {
  const [a, b] = rango(c1, v1); console.log(`De cada 100 visitas, ${de100(c1, v1)} hacen clic. Con estos datos, lo real puede estar entre ${(a * 100).toFixed(1).replace('.', ',')} y ${(b * 100).toFixed(1).replace('.', ',')}.`);
  console.log(v1 < 100 ? `POCAS VISITAS: con ${v1} no se puede juzgar la página. Lo primero es que llegue más gente.` : 'HAY DATOS para elegir un cambio. Anota estas cifras: son tu «antes».'); process.exit(0);
}
// Prueba exacta de Fisher: sirve también con pocos datos
const lf = [0]; for (let i = 1; i <= v1 + v2; i++) lf[i] = lf[i - 1] + Math.log(i); const C = (a, b) => lf[a] - lf[b] - lf[a - b], K = c1 + c2, pr = (x) => Math.exp(C(v1, x) + C(v2, K - x) - C(v1 + v2, K)), p0 = pr(c1); let p = 0; for (let x = Math.max(0, K - v2); x <= Math.min(K, v1); x++) if (pr(x) <= p0 * (1 + 1e-9)) p += pr(x);
const p1 = c1 / v1, p2 = c2 / v2, sube = p2 > p1; console.log(`Antes, ${de100(c1, v1)} de cada 100 hacían clic; ahora, ${de100(c2, v2)}.`);
if (Math.min(v1, v2) < 100) console.log('TODAVÍA NO SE SABE: hay menos de 100 visitas en un período. Espera a tener más antes de decidir.');
else if (p < 0.05) console.log(`${sube ? 'MEJORÓ' : 'EMPEORÓ'}: es difícil que sea solo suerte. ${sube ? 'Deja el cambio y elige el siguiente' : 'Vuelve a como estaba y prueba otra cosa'}.`);
else {
  // Cuántas visitas por período harían falta para distinguir esta diferencia (95 % de confianza, 80 % de acierto)
  const m = (p1 + p2) / 2, falta = p1 === p2 ? Infinity : Math.ceil((1.96 * Math.sqrt(2 * m * (1 - m)) + 0.84 * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2 / (p1 - p2) ** 2);
  console.log(`TODAVÍA NO SE SABE: puede ser suerte. ${falta > 20000 ? 'La diferencia es tan pequeña que no vale esperar: prueba un cambio más grande' : `Harían falta unas ${Math.ceil(falta / 50) * 50} visitas en cada período. Si tardarían meses, prueba un cambio más grande`}.`);
}
console.log('Ojo: compara fechas distintas. Si en medio hubo anuncios, ofertas o un feriado, la diferencia puede venir de ahí.');
