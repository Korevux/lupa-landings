# 🔍 Lupa: revisa tu página antes que tu cliente

Lupa mira tu página como un cliente desconfiado y te dice qué falla, qué piensa él y qué texto poner.

## 👉 [Abrir la guía (5 minutos, se juega)](https://korevux.github.io/lupa-landings/)

| | Necesitas | Qué hace |
|---|---|---|
| **Lupa de bolsillo** | Un chat de IA, también gratis | Copias [un texto](lupa-de-bolsillo.md), agregas capturas y te da 3 pistas |
| **Lupa completa** | Claude Code (con plan de pago) | Además aplica los arreglos y crea páginas desde cero |

## Instalar Lupa completa
1. [Descarga el zip](https://korevux.github.io/lupa-landings/lupa.zip). No lo abras ni lo muevas.
2. Abre Claude Code en la carpeta de tu página y escribe: `Busca lupa.zip en mis Descargas o aquí (quizá ya es una carpeta lupa). Descomprímelo en esta carpeta y sigue su INSTALAR.md`
3. Cierra Claude Code, ábrelo otra vez y escribe: `Pásale la Lupa a mi landing` (o `Landing nueva`, si todavía no tienes)

Si sale un semáforo y las pistas citan textos de tu página, funciona. ¿Quieres practicar antes? [`practica/index.html`](practica/index.html) es una tortería inventada con 3 fallas.

## Usar
- `Pásale la Lupa a mi landing`: semáforo y 3 pistas.
- `Lupa completa`: el informe con todos los criterios. Pídelo antes de publicar.
- `Landing nueva`: crea una desde cero, con pocas preguntas.

## En qué se basa
Más de 50 criterios (`metodo-landings/auditor/criterios.md`), con el origen de cada idea y su fuerza (`metodo-landings/auditor/bases.md`). Algunas fuentes solo se leyeron en resumen; el archivo lo dice. Dos criterios (C-10 y C-11) vienen de ideas de la skill anti-ai-slop, de Carlos.

## Qué no es
No garantiza ventas y no está avalado por expertos: son criterios apoyados en estudios, y muchos piden juicio. La parte legal es una guía de partida, no asesoría legal: verifica las leyes de tu país.

<details><summary>Para quien ya usa git y la terminal</summary>

**Recibir actualizaciones:** clona el repositorio, copia `metodo-landings` a `~/.claude/skills/` y `metodo-landings/agente/auditor-landing.md` a `~/.claude/agents/`. Para actualizar: `git pull` y copia otra vez.

**Revisión automática en celular y computadora** (Node y Playwright):
```bash
cd ~/.claude/skills/metodo-landings
npm install --no-save playwright && npx playwright install chromium
node herramientas/revisar.cjs <url> [carpeta-capturas] [--maqueta]
```

**Consumo:** la revisión rápida usa Sonnet; la completa usa Opus. Se cambia en `model:` de `agente/auditor-landing.md`.
</details>
