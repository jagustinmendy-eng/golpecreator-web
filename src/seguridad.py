# Endurecimiento de seguridad de la web compilada (se ejecuta al final de src/build.sh).
#
# Qué hace, en index.html y en/index.html:
#  1. Saca el <script> en línea a un archivo propio (assets/app.js y assets/app.en.js),
#     para que la Content-Security-Policy pueda prohibir cualquier script en línea
#     (lo que bloquea la mayoría de ataques XSS aunque alguien consiguiera inyectar HTML).
#  2. Añade (o actualiza) la etiqueta <meta http-equiv="Content-Security-Policy">.
#
# Es idempotente: se puede ejecutar varias veces sin romper nada.
# Si alguna vez añades un servicio externo nuevo (vídeo de YouTube, mapa embebido,
# analítica...), añade su dominio en la directiva correspondiente de CSP más abajo,
# o el navegador lo bloqueará.
# Uso: python3 src/seguridad.py [carpeta_raíz_del_repo]
import os, re, sys

WEB = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CSP = "; ".join([
    "default-src 'self'",
    "script-src 'self'",                    # solo scripts propios (assets/), nada en línea ni de CDNs
    "style-src 'self' 'unsafe-inline'",     # el CSS de Tailwind va incrustado en <style>
    "img-src 'self' data:",                 # imágenes propias + la textura SVG en data:
    "font-src 'self'",                      # fuentes alojadas en assets/fonts
    "media-src 'self'",                     # vídeos de la sala
    "connect-src 'self'",
    "frame-src 'none'",                     # sin iframes (el formulario se abre en Google Forms)
    "form-action 'none'",                   # la web no tiene formularios propios
    "base-uri 'none'",
    "object-src 'none'",
    "upgrade-insecure-requests",
])
META = f'<meta http-equiv="Content-Security-Policy" content="{CSP}">'

PAGINAS = [('index.html', 'assets/app.js', 'assets/app.js'),
           ('en/index.html', 'assets/app.en.js', '../assets/app.en.js')]

for pagina, js_path, js_src in PAGINAS:
    ruta = os.path.join(WEB, pagina)
    s = open(ruta, encoding='utf-8').read()

    # 1. Script en línea -> archivo externo
    en_linea = list(re.finditer(r'<script>(.*?)</script>', s, re.S))
    if len(en_linea) > 1:
        sys.exit(f'{pagina}: hay {len(en_linea)} <script> en línea; la CSP solo admite scripts externos. Únelos o sácalos a assets/.')
    if en_linea:
        m = en_linea[0]
        open(os.path.join(WEB, js_path), 'w', encoding='utf-8').write(m.group(1).strip() + '\n')
        s = s[:m.start()] + f'<script src="{js_src}"></script>' + s[m.end():]
    if re.search(r'\son[a-z]+\s*=\s*"', s) or 'javascript:' in s:
        sys.exit(f'{pagina}: hay atributos onclick=... o enlaces javascript:, que la CSP bloquea. Usa addEventListener en el JS.')

    # 2. Content-Security-Policy
    s = re.sub(r'\s*<meta http-equiv="Content-Security-Policy"[^>]*>', '', s)
    s = s.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n' + META, 1)
    if META not in s:
        sys.exit(f'{pagina}: no encuentro <meta charset="UTF-8"> para colocar la CSP.')

    open(ruta, 'w', encoding='utf-8').write(s)
    print(f'{pagina}: CSP aplicada, JS en {js_path}')
