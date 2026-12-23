# 🔍 Lupa: revisa tu landing con criterio, no por gusto

Skill de Claude Code para crear o mejorar landings por etapas, con **Lupa**, un agente que solo revisa: no construye ni modifica. **Es un borrador: úsalo y ajústalo a tu forma de trabajar.**

## Qué hace
1. **Ficha:** aclara a quién le vendes, qué le duele y qué gana.
2. **Maquetas:** revisa las ideas antes de que elijas.
3. **Página completa:** dice qué falla, por qué y qué texto poner.

Usa más de 50 criterios (`metodo-landings/auditor/criterios.md`) y muestra de dónde sale cada idea y qué tan fuerte es (`auditor/bases.md`). Algunas fuentes solo se leyeron en resumen; el archivo lo dice.

## Instalar
```bash
git clone https://github.com/Korevux/lupa-landings.git ~/metodo-landings-repo
mkdir -p ~/.claude/skills ~/.claude/agents
ln -s ~/metodo-landings-repo/metodo-landings ~/.claude/skills/metodo-landings
ln -s ~/metodo-landings-repo/metodo-landings/agente/auditor-landing.md ~/.claude/agents/auditor-landing.md
```
Abre una sesión nueva de Claude Code.

## Usar
Di «landing nueva», «mejorar landing» o «pásale la Lupa a mi landing», o escribe `/metodo-landings`.

## Revisión automática en celular y computadora
Necesita Node y Playwright, instalado en la carpeta del skill para que lo encuentre:
```bash
cd ~/metodo-landings-repo/metodo-landings
npm install --no-save playwright && npx playwright install chromium
node herramientas/revisar.cjs <url> [carpeta-capturas] [--maqueta]
```

## Qué no es
No garantiza ventas y no está avalado por expertos: son criterios apoyados en estudios, y muchos piden juicio. La parte legal es una guía de partida, no asesoría legal: verifica las leyes de tu país.

## Consumo
El agente usa Opus y gasta de tu plan de Claude. Para gastar menos, cambia `model: opus` en `agente/auditor-landing.md`.

## Actualizar o volver atrás
`git pull` trae lo nuevo. `git log` y `git checkout <versión>` para volver.
