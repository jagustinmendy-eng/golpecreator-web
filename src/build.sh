#!/usr/bin/env bash
# Genera index.html (español, con el CSS de Tailwind compilado) y en/index.html (inglés)
# a partir de src/index.html. Uso, desde cualquier carpeta:  bash src/build.sh
set -euo pipefail
WEB="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
export WEB TMP
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > "$TMP/in.css"
python3 -I - <<'PY'
import os, re
WEB, TMP = os.environ['WEB'], os.environ['TMP']
src = open(f'{WEB}/src/index.html').read()
cfg = re.search(r"tailwind\.config = (\{.*?\n\});", src, re.S).group(1)
open(f'{TMP}/tailwind.config.js', 'w').write("module.exports = Object.assign({content:[" + repr(f'{WEB}/src/index.html') + "]}, " + cfg + ");\n")
PY
(cd "$TMP" && npx --yes tailwindcss@3.4.19 -c tailwind.config.js -i in.css -o out.css --minify >/dev/null 2>&1)
python3 -I - <<'PY'
import os, re
WEB, TMP = os.environ['WEB'], os.environ['TMP']
src = open(f'{WEB}/src/index.html').read()
css = open(f'{TMP}/out.css').read()
src = re.sub(r'<script src="https://cdn\.tailwindcss\.com"></script>\s*<script>\s*tailwind\.config.*?</script>', lambda m: '<style>' + css + '</style>', src, flags=re.S)
src = src.replace('https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js', 'assets/lucide.min.js')
open(f'{WEB}/index.html', 'w').write(src)
PY
python3 -I "$WEB/src/traducir.py"

# Política de seguridad de contenidos (CSP). GitHub Pages no deja poner cabeceras HTTP,
# así que va como <meta>. El script de la página se autoriza por su huella (sha256),
# que se recalcula en cada build: si cambias el JS, vuelve a ejecutar este script.
python3 -I - <<'PY'
import os, re, hashlib, base64
WEB = os.environ['WEB']
for f in (f'{WEB}/index.html', f'{WEB}/en/index.html'):
    s = open(f).read()
    s = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', s)
    hashes = ["'sha256-%s'" % base64.b64encode(hashlib.sha256(m.encode()).digest()).decode()
              for m in re.findall(r'<script>(.*?)</script>', s, re.S)]
    csp = '; '.join([
        "default-src 'self'",
        "script-src 'self' " + ' '.join(hashes),
        "style-src 'self' 'unsafe-inline'",
        "font-src 'self'",
        "img-src 'self' data:",
        "media-src 'self'",
        "frame-src https://docs.google.com",
        "connect-src 'none'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
        "upgrade-insecure-requests",
    ])
    s = s.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n<meta http-equiv="Content-Security-Policy" content="%s">' % csp, 1)
    open(f, 'w').write(s)
    print('CSP', os.path.relpath(f, WEB), len(hashes), 'script(s)')
PY
