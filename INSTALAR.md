# Instalar Lupa (instrucciones para Claude Code)
La persona puede ser nueva: háblale sencillo, hazlo tú y no le pidas escribir comandos.

1. Busca esta carpeta. Si solo ves un archivo zip, descomprímelo primero en la carpeta actual.
2. Mira si ya existen `~/.claude/skills/metodo-landings` o `~/.claude/agents/auditor-landing.md`. Si existen, pregunta antes de reemplazarlos y guarda una copia. Si son enlaces, no escribas a través de ellos: avísale y espera.
3. Crea `~/.claude/skills` y `~/.claude/agents` si no existen.
4. **Copia** (no enlaces: en Windows suelen fallar):
   - la carpeta `metodo-landings` a `~/.claude/skills/metodo-landings`
   - el archivo `metodo-landings/agente/auditor-landing.md` a `~/.claude/agents/auditor-landing.md`
5. Comprueba que existen `~/.claude/skills/metodo-landings/SKILL.md` y `~/.claude/agents/auditor-landing.md`.
6. No instales Node, Playwright ni nada más: es opcional y solo si lo pide.
7. Responde solo esto:
   > ✅ Lupa está instalada. Cierra Claude Code, ábrelo otra vez en esta carpeta y escribe: **Pásale la Lupa a la página de práctica**

La página de práctica es `practica/index.html`, dentro de esta carpeta. No le cuentes qué fallas tiene.
