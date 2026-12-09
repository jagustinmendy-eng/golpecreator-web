set -e
cd /tmp/build
python3 -I - <<'PY'
import re
src=open('/mnt/project-files/web/src/index.html').read()
cfg=re.search(r"tailwind\.config = (\{.*?\n\});", src, re.S).group(1)
open('/tmp/build/tailwind.config.js','w').write("module.exports = Object.assign({content:['/mnt/project-files/web/src/index.html']}, "+cfg+");\n")
PY
npx tailwindcss -c tailwind.config.js -i in.css -o out.css --minify >/dev/null 2>&1
python3 -I - <<'PY'
import re
src=open('/mnt/project-files/web/src/index.html').read()
css=open('/tmp/build/out.css').read()
src=re.sub(r'<script src="https://cdn\.tailwindcss\.com"></script>\s*<script>\s*tailwind\.config.*?</script>', lambda m:'<style>'+css+'</style>', src, flags=re.S)
src=src.replace('https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js','assets/lucide.min.js')
open('/mnt/project-files/web/index.html','w').write(src)
PY
