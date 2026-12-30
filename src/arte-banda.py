# Dibuja en pixel art la batería tocable de la portada
# y la mete como SVG en src/index.html, entre las marcas <!-- arte:NOMBRE --> y <!-- /arte:NOMBRE -->.
# Solo hace falta ejecutarlo si cambias un dibujo:  python3 src/arte-banda.py  (después, bash src/build.sh)
# Necesita Pillow (pip install pillow) para pixelar la estrella de la marca.
import math, os, re
from PIL import Image

WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = dict(o='#08160f', r='#d3302a', R='#9e1f1a', l='#f0604f', c='#efe8d6', C='#c9bfa3', w='#fffaf0',
         y='#ffc627', m='#e3a62b', M='#a8741a', g='#8b9a8f', G='#55675b', n='#ea5a1f', b='#255a40', k='#10291d')


class Lienzo:
    def __init__(self, w, h): self.w, self.h, self.p = w, h, {}

    def px(self, x, y, c):
        x, y = round(x), round(y)
        if 0 <= x < self.w and 0 <= y < self.h: self.p[x, y] = c

    def rect(self, x, y, w, h, c):
        for j in range(h):
            for i in range(w): self.px(x + i, y + j, c)

    def elipse(self, cx, cy, rx, ry, c, inclina=0):
        for y in range(-math.ceil(ry), math.ceil(ry) + 1):
            for x in range(-math.ceil(rx), math.ceil(rx) + 1):
                if (x / (rx + .3)) ** 2 + (y / (ry + .3)) ** 2 <= 1: self.px(cx + x, cy + y + round(x * inclina), c)

    def linea(self, puntos, c, g=1):
        for (x0, y0), (x1, y1) in zip(puntos, puntos[1:]):
            n = max(abs(x1 - x0), abs(y1 - y0), 1)
            for i in range(int(n) + 1):
                self.rect(round(x0 + (x1 - x0) * i / n - (g - 1) / 2), round(y0 + (y1 - y0) * i / n - (g - 1) / 2), g, g, c)

    def contorno(self, c='o'):
        for x, y in list(self.p):
            for d in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                q = (x + d[0], y + d[1])
                if q not in self.p: self.px(*q, c)

    def pega(self, otro):
        self.p.update(otro.p)

    def estrella(self, cx, cy, t):
        im = Image.open(f'{WEB}/assets/estrella-naranja.png').convert('RGBA')
        im = im.crop(im.getchannel('A').getbbox()).resize((t, t), Image.BOX)
        for y in range(t):
            for x in range(t):
                if im.getpixel((x, y))[3] > 110: self.px(cx - t // 2 + x, cy - t // 2 + y, 'n')

    def svg(self):
        """Un <path> por color, juntando píxeles en rectángulos."""
        libres, out = dict(self.p), {}
        for (x, y) in sorted(self.p, key=lambda q: (q[1], q[0])):
            if (x, y) not in libres: continue
            c, w, h = libres[x, y], 1, 1
            while libres.get((x + w, y)) == c: w += 1
            while all(libres.get((x + i, y + h)) == c for i in range(w)): h += 1
            for j in range(h):
                for i in range(w): del libres[x + i, y + j]
            out.setdefault(c, []).append(f'M{x} {y}h{w}v{h}h-{w}z')
        return ''.join(f'<path fill="{C[c]}" d="{"".join(d)}"/>' for c, d in out.items())


# ---------- Batería tocable ----------
W, H = 176, 124
def L(): return Lienzo(W, H)

def tambor(cx, cy, rx, ry, alto):
    t = L()
    for dy in range(alto, 0, -1): t.elipse(cx, cy + dy, rx, ry, 'r')
    for x in range(-rx, rx + 1):                       # luces y sombras del casco
        for y in range(cy, cy + alto + ry + 1):
            if t.p.get((cx + x, y)) == 'r':
                if x > rx * .55: t.px(cx + x, y, 'R')
                elif -rx * .75 < x < -rx * .5: t.px(cx + x, y, 'l')
    for y in (alto,):                                  # aro de abajo
        for x in range(-rx, rx + 1): t.px(cx + x, cy + y + round(ry * math.sqrt(max(0, 1 - (x / (rx + .3)) ** 2))), 'C')
    for x in (-rx * .55, 0, rx * .55):                 # herrajes
        yy = cy + round(ry * math.sqrt(1 - (x / rx) ** 2)); t.rect(round(cx + x), yy + 3, 1, max(2, alto - 4), 'C')
    t.elipse(cx, cy, rx, ry, 'C'); t.elipse(cx, cy, rx - 1, ry - 1, 'c'); t.elipse(cx - 3, cy - 1, rx // 2, max(1, ry - 4), 'w')
    t.contorno(); return t

def plato(cx, cy, rx, ry, inc):
    p = L(); p.elipse(cx, cy + 1, rx, ry, 'M', inc); p.elipse(cx, cy, rx, ry, 'm', inc)
    p.elipse(cx - rx * .15, cy - 1, rx * .62, max(1, ry - 2), 'y', inc)
    p.elipse(cx, cy - 1, 4, 2, 'm', inc); p.rect(cx - 1, cy - 5, 2, 4, 'g'); p.contorno(); return p

fondo = L()
for y in range(110, 123):                              # alfombra
    a = 80 + (y - 110) // 2
    for x in range(88 - a, 88 + a): fondo.px(x, y, 'R' if y in (111, 121) else ('m' if (x // 4 + y // 3) % 7 == 0 else 'b'))
for pts in ([(42, 22), (47, 108)], [(47, 96), (39, 112)], [(47, 96), (55, 112)], [(136, 24), (129, 108)], [(129, 96), (121, 112)], [(129, 96), (137, 112)],
            [(16, 46), (16, 112)], [(16, 102), (8, 114)], [(16, 102), (24, 114)], [(38, 84), (38, 108)], [(38, 98), (30, 114)], [(38, 98), (46, 114)],
            [(74, 50), (84, 66)], [(104, 50), (92, 66)]):
    fondo.linea(pts, 'G', 2)
bombo = L()
bombo.linea([(62, 104), (54, 116)], 'g', 2); bombo.linea([(114, 104), (122, 116)], 'g', 2)
bombo.elipse(88, 86, 31, 31, 'r'); bombo.elipse(88, 86, 29, 29, 'R'); bombo.elipse(88, 86, 27, 27, 'C'); bombo.elipse(87, 85, 26, 26, 'c')
for a in range(0, 360, 45): bombo.rect(round(88 + 29.5 * math.cos(math.radians(a + 22))) - 1, round(86 + 29.5 * math.sin(math.radians(a + 22))) - 1, 3, 3, 'C')
bombo.estrella(88, 85, 34); bombo.contorno()
base = tambor(142, 74, 19, 6, 28); patas = L()
for x in (124, 142, 160): patas.linea([(x, 92), (x, 114)], 'g', 2)
patas.contorno(); patas.pega(base); base = patas
charles = plato(16, 54, 15, 3, 0); ch2 = plato(16, 49, 15, 3, 0); charles.pega(ch2)

# id, nombre, tecla, dibujo, chapa de la tecla (x, y), zona táctil extra (cx, cy, rx, ry)
PIEZAS = [
    ('crash', 'Crash', 'Q', plato(42, 18, 26, 5, -.12), (42, 28), (42, 18, 27, 12)),
    ('ride', 'Ride', 'H', plato(136, 20, 28, 5, .12), (136, 30), (136, 20, 29, 12)),
    ('bombo', 'Bombo', 'B', bombo, (88, 110), None),
    ('tom1', 'Tom agudo', 'D', tambor(70, 38, 16, 5, 17), (70, 50), None),
    ('tom2', 'Tom medio', 'F', tambor(107, 38, 17, 5, 19), (107, 51), None),
    ('base', 'Tom base', 'G', base, (142, 94), None),
    ('caja', 'Caja', 'S', tambor(39, 72, 18, 5, 11), (39, 83), None),
    ('charles', 'Charles', 'A', charles, (16, 63), (16, 52, 16, 11)),
]
def pieza(i, nombre, tecla, dib, chapa, zona):
    z = f'<ellipse cx="{zona[0]}" cy="{zona[1]}" rx="{zona[2]}" ry="{zona[3]}" fill="transparent"/>' if zona else ''
    x, y = chapa
    return (f'<g class="pieza" data-pieza="{i}" data-tecla="{tecla.lower()}" role="button" tabindex="0" aria-label="{nombre}">{z}<g class="dib">{dib.svg()}</g>'
            f'<g class="tecla" aria-hidden="true"><rect x="{x-5}" y="{y-5}" width="10" height="10" fill="{C["o"]}"/><rect x="{x-4}" y="{y-4}" width="8" height="7" fill="{C["c"]}"/><text x="{x+.3}" y="{y+2}">{tecla}</text></g></g>')
KIT = (f'<svg id="kit" class="kit" viewBox="0 7 {W} {H-7}" shape-rendering="crispEdges" role="group" aria-label="Batería para tocar">'
       f'<g aria-hidden="true">{fondo.svg()}</g>' + ''.join(pieza(*p) for p in PIEZAS) + '<g id="chispas" aria-hidden="true"></g></svg>')

ARTE = {'kit': KIT}

ruta = f'{WEB}/src/index.html'; s = open(ruta, encoding='utf-8').read()
for n, svg in ARTE.items():
    s, k = re.subn(rf'(<!-- arte:{n} -->).*?(<!-- /arte:{n} -->)', lambda m: m[1] + svg + m[2], s, flags=re.S)
    if k != 1: raise SystemExit(f'No encuentro la marca arte:{n} en src/index.html')
    print(n, len(svg) // 1024, 'KB')
open(ruta, 'w', encoding='utf-8').write(s)
