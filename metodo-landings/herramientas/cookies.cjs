// Lista las cookies que deja una web al cargar, SIN aceptar nada.
// Uso: node cookies.cjs <url>
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2]; if (!url) { console.log('Uso: node cookies.cjs <url>'); process.exit(1); }
  const b = await chromium.launch(); const c = await b.newContext(); const p = await c.newPage();
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await p.waitForTimeout(3000);
  await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(2000);
  const host = new URL(url).hostname.replace(/^www\./, '');
  const ck = await c.cookies(); const ahora = Date.now() / 1000;
  const ls = await p.evaluate(() => Object.keys(localStorage));
  console.log(`Cookies sin aceptar nada en ${url}: ${ck.length}`);
  if (ck.length) {
    console.log('| Cookie | Propia o de terceros | Dominio | Duración |\n|---|---|---|---|');
    for (const k of ck) { const dias = k.expires > 0 ? Math.round((k.expires - ahora) / 86400) : 0; console.log(`| ${k.name} | ${k.domain.replace(/^\./, '').endsWith(host) ? 'Propia' : 'De terceros'} | ${k.domain} | ${dias ? dias + ' días' : 'sesión'} |`); }
  } else console.log('La web no deja cookies al cargar. Si no usa píxeles ni analítica con cookies, no necesita aviso de cookies.');
  if (ls.length) console.log(`Guardado local (localStorage): ${ls.join(', ')}. Mencionarlo en privacidad si guarda datos de la persona.`);
  await b.close();
})().catch((e) => { console.error('No se pudo revisar:', e.message); process.exit(1); });
