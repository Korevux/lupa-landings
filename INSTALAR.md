# Instalar Lupa (instrucciones para Claude Code o Codex)
La persona puede ser nueva: háblale sencillo, hazlo tú y no le pidas escribir comandos.

| | Si eres Claude Code | Si eres Codex |
|---|---|---|
| Carpeta de Lupa | `~/.claude/skills/metodo-landings` | `~/.agents/skills/metodo-landings` |
| Agente | `~/.claude/agents/auditor-landing.md` | No se copia: viene dentro de la carpeta |

1. Consigue la carpeta de Lupa. Si te dieron el enlace de GitHub, descarga el repositorio en una carpeta temporal, fuera de la página de la persona (con git; si no hay git, el zip de la rama `main`). Si solo ves un archivo zip, descomprímelo en la carpeta actual.
2. Mira si ya existen los destinos de tu columna. Si existen, pregunta antes de reemplazarlos y guarda una copia. Si son enlaces, no escribas a través de ellos: avísale y espera.
3. **Copia** (no enlaces: en Windows suelen fallar) la carpeta `metodo-landings` a su destino. En Claude Code, copia también `metodo-landings/agente/auditor-landing.md` a su destino.
   Antes de copiar, dile en una línea: «Te va a salir un aviso de permiso. Es normal: acéptalo». Pídelo con el aviso, no por texto.
4. Comprueba que existen los destinos y su `SKILL.md`. No toques nada de la otra herramienta.
5. No instales Node, Playwright ni nada más: es opcional y solo si lo pide.
6. Responde solo esto, con el nombre de tu herramienta:
   > ✅ Lupa está instalada. Cierra <Claude Code o Codex>, ábrelo otra vez en esta carpeta y escribe: **Pásale la Lupa a mi landing** y la dirección de tu página. Si todavía no tienes página, escribe: **Landing nueva**
