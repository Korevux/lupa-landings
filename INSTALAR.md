# Instalar Lupa (instrucciones para Claude Code o Codex)
La persona puede ser nueva: háblale sencillo, hazlo tú y no le pidas escribir comandos.

| | Si eres Claude Code | Si eres Codex |
|---|---|---|
| Carpeta de Lupa | `~/.claude/skills/metodo-landings` | `~/.agents/skills/metodo-landings` |
| Agente | `~/.claude/agents/auditor-landing.md` | No se copia: viene dentro de la carpeta |

1. Consigue la carpeta de Lupa. Si te dieron el enlace de GitHub, descarga el repositorio en una carpeta temporal, fuera de la página de la persona (con git; si no hay git, el zip de la rama `main`). Si solo ves un archivo zip, descomprímelo en la carpeta actual.
2. Mira si ya existen los destinos de tu columna. Si existen, pregunta antes de reemplazarlos y guarda una copia. Si son enlaces, no escribas a través de ellos: avísale y espera.
3. **Copia** (no enlaces: en Windows suelen fallar) la carpeta `metodo-landings` a su destino. En Claude Code, copia también `metodo-landings/agente/auditor-landing.md` a su destino.
   Antes de copiar, dile en una línea: «Puede salirte un aviso de permiso. Es normal: acéptalo». Pídelo con el aviso, no por texto.
4. Comprueba que existen los destinos y su `SKILL.md`. No toques nada de la otra herramienta.
5. No instales Node, Playwright ni nada más: es opcional y solo si lo pide.
6. **No termines ahí.** No la mandes a abrir otro chat, a reiniciar ni a recordar una frase. Responde solo «✅ Lupa está instalada» y pregúntale, en esa misma respuesta, para que elija (en Claude Code con `AskUserQuestion`; si no la tienes, con letras):
   > **¿Qué hacemos ahora?**
   > a) Revisar mi página
   > b) Crear una página desde cero
   > c) Nada por ahora
7. **Con su respuesta, sigue en este mismo chat.** Lee entero el `SKILL.md` que acabas de instalar y haz lo que dice para esa opción:
   - **a)** Pídele la dirección de su página, si no la dio, o usa los archivos de esta carpeta. Es «Pásale la Lupa a mi landing».
   - **b)** Es «Landing nueva»: empieza por la ronda de preguntas.
   - **c)** Dile solo: «Cuando quieras volver, abre esta carpeta y escríbeme: **Lupa**». En Codex: «**$metodo-landings Lupa**».

   Recién instalado, puede que el agente `auditor-landing` todavía no aparezca. No le pidas reiniciar: haz tú su trabajo con `agente/auditor-landing.md`, de la carpeta instalada.
