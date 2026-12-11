"""Construye la web publicable en la carpeta _site/.

Uso:  npm run build      (o: python3 scripts/build.py)

Pasos:
  1. Lee la fuente src/index.html (la que se edita a mano).
  2. Compila el CSS de Tailwind con la configuración que hay dentro de ese archivo.
  3. Escribe _site/index.html con el CSS ya incrustado (sin depender del CDN de Tailwind).
  4. Copia assets/ y CNAME a _site/.
  5. Genera la versión en inglés en _site/en/index.html con scripts/traducir.py.
"""
import os, re, shutil, subprocess, sys, tempfile

RAIZ = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = os.path.join(RAIZ, 'src', 'index.html')
SITE = os.path.join(RAIZ, '_site')

src = open(SRC, encoding='utf-8').read()

# 1-2. Tailwind: sacamos el objeto `tailwind.config = {...};` del HTML y compilamos solo las clases usadas.
m = re.search(r"tailwind\.config = (\{.*?\n\});", src, re.S)
if not m:
    sys.exit('ERROR: no encuentro "tailwind.config = {...};" en src/index.html')
tmp = tempfile.mkdtemp()
cfg = os.path.join(tmp, 'tailwind.config.js')
css_in = os.path.join(tmp, 'in.css')
css_out = os.path.join(tmp, 'out.css')
with open(cfg, 'w', encoding='utf-8') as f:
    f.write('module.exports = Object.assign({content: [%r]}, %s);\n' % (SRC, m.group(1)))
with open(css_in, 'w') as f:
    f.write('@tailwind base;\n@tailwind components;\n@tailwind utilities;\n')
tw = os.path.join(RAIZ, 'node_modules', '.bin', 'tailwindcss')
if not os.path.exists(tw):
    sys.exit('ERROR: falta Tailwind. Ejecuta primero:  npm install')
subprocess.run([tw, '-c', cfg, '-i', css_in, '-o', css_out, '--minify'], check=True,
               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
css = open(css_out, encoding='utf-8').read()
shutil.rmtree(tmp)

# 3. Sustituimos el CDN de Tailwind por el CSS compilado y Lucide por la copia local.
html, n = re.subn(r'<script src="https://cdn\.tailwindcss\.com"></script>\s*<script>\s*tailwind\.config.*?</script>',
                  lambda _: '<style>' + css + '</style>', src, flags=re.S)
if n != 1:
    sys.exit('ERROR: no encuentro el bloque del CDN de Tailwind en src/index.html')
html = html.replace('https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js', 'assets/lucide.min.js')

# 4. Carpeta _site limpia con la web y sus archivos.
shutil.rmtree(SITE, ignore_errors=True)
shutil.copytree(os.path.join(RAIZ, 'assets'), os.path.join(SITE, 'assets'))
shutil.copy(os.path.join(RAIZ, 'CNAME'), SITE)
open(os.path.join(SITE, '.nojekyll'), 'w').close()
with open(os.path.join(SITE, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(html)
print('OK _site/index.html')

# 5. Versión en inglés.
subprocess.run([sys.executable, '-I', os.path.join(RAIZ, 'scripts', 'traducir.py')], check=True)
