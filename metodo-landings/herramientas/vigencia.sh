#!/usr/bin/env bash
# ¿Sigue valiendo el PASA? Lee la línea «Sello:» de la hoja y la compara con el código de hoy.
# Uso: vigencia.sh <hoja.md>
# Sello: landing=<carpeta>@<commit> producto=<carpeta>:<rama>@<commit>   (producto es opcional)
s=$(grep -m1 '^Sello:' "$1") || { echo "VENCIDA: la hoja no tiene sello"; exit 2; }
mal=0
rev() { # nombre carpeta ref commit
  local hoy; hoy=$(git -C "$2" rev-parse --verify -q "$3^{commit}") || { echo "VENCIDA: no encuentro $3 en $2"; mal=2; return; }
  local viejo; viejo=$(git -C "$2" rev-parse --verify -q "$4^{commit}") || { echo "VENCIDA: no encuentro el commit $4 en $2"; mal=2; return; }
  if ! git -C "$2" diff --quiet --relative "$viejo" "$hoy" -- .; then echo "VENCIDA: $1 cambió. Revisar solo esto:"; git -C "$2" diff --stat --relative "$viejo" "$hoy" | tail -15; mal=2; fi
  if [ "$3" = HEAD ] && [ -n "$(git -C "$2" status --porcelain -- .)" ]; then echo "VENCIDA: $1 tiene cambios sin guardar"; mal=2; fi
}
l=$(grep -o 'landing=[^ ]*' <<<"$s" | cut -d= -f2-); p=$(grep -o 'producto=[^ ]*' <<<"$s" | cut -d= -f2-)
[ -n "$l" ] || { echo "VENCIDA: el sello no dice la landing"; exit 2; }
rev landing "${l%@*}" HEAD "${l##*@}"
if [ -n "$p" ]; then r=${p%@*}; c=${r%%:*}; git -C "$c" fetch -q 2>/dev/null || echo "AVISO: no pude consultar GitHub; comparo con lo último descargado"; rev producto "$c" "${r#*:}" "${p##*@}"; fi
[ $mal = 0 ] && echo "VIGENTE"; exit $mal
