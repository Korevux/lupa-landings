// Revisa un borrador legal con las reglas de la guía «Tu web en regla».
// Uso: node revisar-legal.cjs <borrador.md> [ficha.md] [pais.md]
const fs = require('fs');
const [bor, fic, pai] = process.argv.slice(2);
if (!bor) { console.log('Uso: node revisar-legal.cjs <borrador.md> [ficha.md] [pais.md]'); process.exit(1); }
const t = fs.readFileSync(bor, 'utf8'), ficha = fic ? fs.readFileSync(fic, 'utf8') : '', pais = pai ? fs.readFileSync(pai, 'utf8') : '';
const low = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const out = []; const ver = (nivel, que, txt) => out.push(`${nivel.padEnd(6)} ${que}: «${String(txt).trim().slice(0, 90)}»`);
const todos = (re) => [...new Set((t.match(re) || []).map((x) => x.trim()))];
// 1. Huecos
[[/\[PENDIENTE[^\]\n]{0,400}\]/g, 'Dato faltante'], [/\[VERIFICAR[^\]\n]{0,400}\]/g, 'Sin verificar'], [/\{\{[^}\n]{1,80}\}\}/g, 'Hueco con llaves'],
 [/_{4,}/g, 'Línea para rellenar'], [/\bX{3,}\b/g, 'Relleno'], [/lorem\s+ipsum/gi, 'Texto de relleno'], [/\bpor completar\b/gi, 'Sin completar'],
 [/\b(?:TUDOMINIO|TUWEB|TU[ -]?(?:EMPRESA|NEGOCIO|NOMBRE|CORREO|PA[IÍ]S))\b/g, 'Marcador de plantilla'],
 [/example\.(?:com|org|net)|ejemplo\.(?:com|es)|nombre@|correo@/gi, 'Dato de ejemplo']].forEach(([re, n]) => todos(re).forEach((x) => ver('HUECO', n, x)));
// 2. Promesas de cumplir la ley
const CUMPLE = /cumplen?\s+(?:[a-záéíóúüñ]+\s+){0,3}?(?:con\s+(?:la\s+(?:ley|norma|legislaci\w*|regulaci\w*)|las?\s+(?:exigencias?|normas?|disposiciones?|requisitos?)|los?\s+(?:art[ií]culos?|requisitos?))|la\s+(?:ley|norma|legislaci\w*))|conforme\s+a\s+(?:todas\s+las\s+|la\s+|las\s+)?(?:leyes|ley|normas?|regulaci[oó]n)|garantiz(?:a|amos)\s+(?:el\s+|la\s+)?(?:cumplimiento|legalidad|conformidad)|\b(?:100\s?%|totalmente|completamente|plenamente|estrictamente)\s+(?:legal|legales|conforme)|no\s+(?:necesita|necesitas|hace\s+falta)\s+(?:un\s+|de\s+)?(?:abogad[oa]|asesor(?:[ií]a)?\s+legal|revisi[oó]n\s+(?:legal|profesional))/gi;
todos(CUMPLE).forEach((x) => ver('PROMETE', 'Dice que cumple la ley (usar «pensado para atender»)', x));
// 3. Leyes, autoridades y artículos que no están en el marco del país
const LEY = /\b(?:RGPD|GDPR|CCPA|LSSI(?:-CE)?|LOPDGDD)\b|\b[Ll]ey\s+(?:(?:orgánica|org[aá]nica|federal|general|especial)\s+)?(?:(?:de|del|la|el|para|en|sobre|y)\s+)*[A-ZÁÉÍÓÚÑ0-9][^\n.,;:()¿¡*]{2,60}|\b[Dd]ecreto(?:\s+[Ll]ey)?\s+[^\n.,;:()¿¡*]{2,40}|\b[Rr]eglamento\s+\((?:UE|CE)\)\s+[^\n.,;:()¿¡*]{2,30}/g;
const AUT = /\b(?:[Aa]gencia|[Aa]utoridad|[Ss]uperintendencia|[Cc]omisi[óo]n|[Ii]nstituto|[Dd]efensor[ií]a|[Pp]rocuradur[ií]a|[Mm]inisterio)\s+(?:[A-ZÁÉÍÓÚÑ][\wÁÉÍÓÚÜÑáéíóúüñ]*\s*(?:de\s+|del\s+|la\s+|el\s+|y\s+|para\s+)?){1,6}/g;
const ART = /\b[Aa]rt(?:[íi]culos?|\.)\s*\d+(?:[.\-]\d+)*/g;
const SKIP = /\b(?:[Ll]ey|[Rr]eglamento|[Dd]ecreto)\s+(?:aplicables?|vigentes?|pertinentes?|correspondientes?|de\s+(?:mi|tu)\s+pa|del\s+pa|que\s+(?:corresponda|aplique)|local)\b/i;
const enPais = (x) => { const w = low(x).split(/\W+/).filter((p) => p.length > 4 || /^\d{3,}$/.test(p)); return pais && w.length && w.filter((p) => low(pais).includes(p)).length >= Math.ceil(w.length * 0.6); };
[[LEY, 'Ley no listada en el país'], [AUT, 'Autoridad no listada en el país'], [ART, 'Artículo citado']].forEach(([re, n]) => todos(re).filter((x) => !SKIP.test(x)).forEach((x) => { if (n === 'Artículo citado' || !enPais(x)) ver('LEY', n + (n === 'Artículo citado' ? ' (verificar en fuente oficial)' : ''), x); }));
// 4. Promesas de seguridad y datos fuera del país
todos(/\b(?:ISO(?:\/IEC)?\s?27001|ISO\s?9001|SOC\s?2|AES[- ]?\d+|TLS\s?\d(?:\.\d)?|SSL|2FA|cifrad\w*|encriptaci[oó]n|cortafuegos|copias? de seguridad(?: diarias| automáticas)?|auditor[ií]as (?:de seguridad|peri[oó]dicas))\b/gi).forEach((x) => ver('PROMETE', 'Medida de seguridad: ¿de verdad la tienes?', x));
todos(/\b(?:Estados Unidos|EE\.?\s?UU\.?|pa[ií]s(?:es)? tercero\w*|transferencias? internacionales)\b/gi).concat(todos(/\bUSA\b/g)).forEach((x) => ver('REVISA', 'Datos fuera del país: revisión profesional', x));   // USA va en mayúsculas: «usa» es el verbo
// 5. Coherencia con la ficha
if (ficha) {
  const VEND = /\b(?:Stripe|PayPal|Mercado ?Pago|Shopify|WordPress|Wix|Webflow|Hostinger|Cloudflare|Vercel|Netlify|Supabase|Google Analytics|Google Tag Manager|Meta Pixel|Facebook Pixel|TikTok|Hotjar|Microsoft Clarity|Mailchimp|MailerLite|SendGrid|Brevo|Resend|HubSpot|Intercom|Tawk\.to|Calendly|Typeform|Google Workspace|YouTube|Vimeo|Google Ads|OpenAI|OpenRouter|Anthropic)\b/g;
  todos(VEND).filter((v) => !low(ficha).includes(low(v))).forEach((v) => ver('FICHA', 'Herramienta que no está en la ficha', v));
  todos(/[\w.+-]+@[\w-]+\.[\w.]+/g).filter((m) => !low(ficha).includes(low(m))).forEach((m) => ver('FICHA', 'Correo distinto al de la ficha', m));
  todos(/\b[VJGEP]-?\d{7,9}-?\d\b/g).filter((m) => !ficha.replace(/-/g, '').includes(m.replace(/-/g, ''))).forEach((m) => ver('FICHA', 'RIF distinto al de la ficha', m));
}
console.log(`Revisión de ${bor}: ${out.length} puntos\n` + (out.join('\n') || 'Sin huecos ni alertas automáticas.'));
console.log('\nLo automático no sustituye la lectura: el usuario sella cada documento.');
