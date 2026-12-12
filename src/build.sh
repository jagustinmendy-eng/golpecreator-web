#!/usr/bin/env bash
# Compila la web: src/index.html -> index.html (CSS de Tailwind incrustado), en/index.html (inglés)
# y, al final, aplica el endurecimiento de seguridad (JS externo + Content-Security-Policy).
# Uso (desde cualquier carpeta):  bash src/build.sh
set -e
WEB="$(cd "$(dirname "$0")/.." && pwd)"; export WEB
TMP="$(mktemp -d)"
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > "$TMP/in.css"
python3 -I - "$WEB" "$TMP" <<'PY'
import re, sys
web, tmp = sys.argv[1], sys.argv[2]
src = open(f'{web}/src/index.html').read()
cfg = re.search(r"tailwind\.config = (\{.*?\n\});", src, re.S).group(1)
open(f'{tmp}/tailwind.config.js', 'w').write("module.exports = Object.assign({content:['" + web + "/src/index.html']}, " + cfg + ");\n")
PY
(cd "$TMP" && npx --yes tailwindcss@3 -c tailwind.config.js -i in.css -o out.css --minify >/dev/null 2>&1)
python3 -I - "$WEB" "$TMP" <<'PY'
import re, sys
web, tmp = sys.argv[1], sys.argv[2]
src = open(f'{web}/src/index.html').read()
css = open(f'{tmp}/out.css').read()
src = re.sub(r'<script src="https://cdn\.tailwindcss\.com"></script>\s*<script>\s*tailwind\.config.*?</script>', lambda m: '<style>' + css + '</style>', src, flags=re.S)
src = src.replace('https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js', 'assets/lucide.min.js')
open(f'{web}/index.html', 'w').write(src)
PY
python3 -I "$WEB/src/traducir.py"
python3 -I "$WEB/src/seguridad.py" "$WEB"
rm -rf "$TMP"
