# 🔍 Lupa: revisa tu página antes que tu cliente

Lupa mira tu página como un cliente desconfiado y te dice qué falla, qué piensa él y qué texto poner.

**¿Todavía no tienes página?** Respondes 4 preguntas, eliges un diseño y Lupa la construye contigo, paso a paso. Está pensada para que tengas tu primera versión el primer día, aunque nunca hayas hecho una.

## 👉 [Abrir la guía (se juega)](https://korevux.github.io/lupa-landings/)

Necesitas una computadora con la app de Claude (plan Pro o más) o la de ChatGPT, con Codex (tu plan de ChatGPT). Lupa es gratis.

- **[App de Claude](https://claude.com/download):** entra con tu cuenta y toca «Code», arriba a la izquierda. [Paso a paso, en español](https://code.claude.com/docs/es/desktop-quickstart).
- **[App de ChatGPT](https://chatgpt.com/download/):** entra con tu cuenta y elige «Codex». [Paso a paso, en inglés](https://learn.chatgpt.com/docs/app).

¿Usas VS Code o la terminal? También vale. En VS Code: Archivo, Abrir carpeta, y abre ahí Claude Code o Codex. En la terminal: entra en la carpeta y escribe `claude` o `codex`. Lo demás es igual.

## Por qué usarla
Lupa son instrucciones que se agregan a Claude o a Codex. Sin ella, tú tienes que saber qué preguntar y en qué fijarte. Con ella:
- **Señala, no opina:** copia la frase de tu página que falla, dice qué piensa tu cliente y te da el texto nuevo.
- **Trae su lista:** más de 60 criterios con su porqué. Los principales dicen en qué estudio se apoyan.
- **Revisa y también crea:** 4 preguntas, 3 propuestas de diseño y tú eliges.
- **Ajusta tamaños y medidas:** en muchas páginas bajas y el mensaje se corta arriba; subes y se corta abajo. Lupa mide que cada mensaje quepa entero en una laptop, con su imagen y su botón, y lo corrige antes de darte la página.
- **Tú mandas:** te pregunta antes de arreglar y no publica nada sin tu sí. Lo que no sabe lo pregunta o lo deja marcado; no lo inventa.
- **Cuida que nadie se pierda:** prueba tus formularios sin enviar nada, revisa que cada botón de contacto abra lo que dice y avisa si hay una clave a la vista. También mide si carga rápido en un teléfono sencillo y te dice qué la frena. Usa el Chrome o Edge de tu equipo (y Node); si no los hay, te dice cómo probarlo tú.
- **Lo que casi nadie recuerda:** borradores de tus páginas legales y los pasos para que Google te encuentre.

## Instalar
1. [Descarga el zip](https://korevux.github.io/lupa-landings/lupa.zip). No lo abras ni lo muevas.
2. En la app, abre la carpeta de tu página (o una vacía, si no tienes o la hiciste en otra herramienta). En Claude: debajo de donde escribes, «Local» y luego «Open folder…». Ahí escribe: `Busca lupa.zip en mis Descargas o aquí (quizá ya es una carpeta lupa). Descomprímelo en esta carpeta y sigue su INSTALAR.md`
3. Cuando salga ✅, te pregunta qué quieres hacer: revisar tu página o crear una. Elige y te lleva paso a paso, en ese mismo chat. Otro día, abre la carpeta y escribe solo `Lupa`

**¿Funcionó?** Casi todas las fallas copian un texto de tu página después de «Dice». Búscalo: si está ahí, Lupa la leyó. ¿Quieres probar antes la revisión? [`practica/index.html`](practica/index.html) es una inmobiliaria inventada con 3 fallas graves puestas a propósito; Lupa encontrará más.

## Usar
No hace falta recordar nada: escribe `Lupa` y te pregunta qué quieres hacer. Si prefieres ir directo:
- `Pásale la Lupa a mi landing`: la revisa entera, con todos los criterios, y te dice todas las fallas que encuentre: 🔴 arregla ya, 🟡 antes de publicar y ⚪ puede esperar, cada una con su arreglo. Lo que no pudo comprobar, también te lo dice.
- `Lupa rápida`: mira solo lo principal y te da hasta 3 fallas. Gasta menos de tu plan.
- `Landing nueva`: crea una desde cero. Te hace 4 preguntas de una vez, con respuestas sugeridas para elegir (también cómo te gustaría que se vea: un color, un enlace, una captura o «déjamelo a ti»), te muestra el plan con 3 propuestas de diseño y sigue sola. Solo se detiene para que apruebes el plan, elijas la maqueta y digas si se publica.
- `Prepara mis páginas legales`: mira tu página, te pregunta lo que falta y escribe los borradores (aviso legal, privacidad, términos, cookies y, si cobras en línea, venta y devoluciones), con la ley en que se apoya cada uno y su enlace oficial. Trae Argentina, Chile, Colombia, España, México y Venezuela; en otro país, la busca. Tú los lees y decides.
- `Haz que me encuentren en Google`: deja listos el título, la descripción, el mapa del sitio, los permisos y los datos del negocio, y te acompaña paso a paso en Search Console. Google decide si te muestra y cuándo.
- `¿Cómo va mi página?`: dos semanas después de publicarla, mira visitas y clics, te dice dónde se va la gente y propone un solo cambio. Si los números no alcanzan para saberlo, te lo dice.

En Codex, si no la reconoce, empieza con `$metodo-landings` (en la app de ChatGPT, escribe `@` y elige `metodo-landings`).

### ¿Tienes Claude y Codex? Crea con uno y que el otro la revise
Es opcional y sirve en los dos sentidos. Una segunda mirada ve lo que la primera dejó pasar; gasta de los dos planes.
1. Crea tu página con el que prefieras.
2. Abre el otro en la misma carpeta y escribe: `Sigue el INSTALAR.md de la carpeta lupa`. Cuando salga ✅, te pregunta qué hacer: elige «Revisar mi página».
3. Cuando te dé la lista de fallas, elige «Nada por ahora»: ahí no arregles nada.
4. Pega las fallas en el que la creó, para que las arregle él. Si los dos cambian la página, se pisan.

## En qué se basa
Más de 60 criterios (`metodo-landings/auditor/criterios.md`). Los principales dicen en qué estudio se apoyan y qué tan fuerte es la prueba (`metodo-landings/auditor/bases.md`). Algunas fuentes solo se leyeron en resumen; el archivo lo dice.

## Qué no es
No garantiza ventas y no está avalado por expertos: son criterios apoyados en estudios, y muchos piden juicio. La parte legal es una guía de partida, no asesoría legal: verifica las leyes de tu país.

<details><summary>Para quien ya usa git y la terminal</summary>

**Sin Claude Code ni Codex:** hay una versión corta para pegar en un chat, en [`lupa-de-bolsillo.md`](lupa-de-bolsillo.md).

**Recibir actualizaciones:** clona el repositorio, copia `metodo-landings` a `~/.claude/skills/` y `metodo-landings/agente/auditor-landing.md` a `~/.claude/agents/` (en Codex, solo la carpeta, a `~/.agents/skills/`). Para actualizar: `git pull` y copia otra vez.

**Revisión automática en celular y computadora** (Node y Playwright):
```bash
cd ~/.claude/skills/metodo-landings
npm install --no-save playwright && npx playwright install chromium
node herramientas/revisar.cjs <url> [carpeta-capturas] [--maqueta]
```

**Medir si todo cabe en una laptop:** `node herramientas/mirar.cjs capturas <url o archivo> --medir` dice CABE o NO CABE y, si no cabe, cuántos píxeles sobran. Usa Playwright si lo tienes; si no, el Chrome o Edge del equipo (ahí hace falta Node 22 o más). Al crear una página, Lupa lo corre sola; si el equipo no puede medir, lo dice y te pide mirarla.

**Consumo:** la revisión de siempre usa Opus; «Lupa rápida» usa Sonnet. Se cambia en `model:` de `agente/auditor-landing.md`.
</details>

## Licencia
**Hecho por [Korevux](https://korevux.com).** Es libre, con licencia [MIT](LICENSE): puedes usarla, cambiarla y compartirla, también en tu trabajo. Solo conserva el aviso de Korevux en las copias. Las letras de la guía (Figtree y Unbounded) tienen su propia licencia, la [SIL OFL 1.1](docs/LICENCIA-letras.txt).
