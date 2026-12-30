# Añade a la tipografía de la marca los signos que no trae (tildes, ñ, ¿ ¡), dibujados con sus propias letras.
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools import subset
f=TTFont(sys.argv[1]);c=f.getBestCmap();gs=f.getGlyphSet();cm={}
def add(ch,base,kind):
    p=TTGlyphPen(None);n='x%04X'%ord(ch);g=c[ord(base)];w=f['hmtx'][g][0]
    if kind=='giro': gs[g].draw(TransformPen(p,(-1,0,0,-1,w,374)))
    else:
        gs[g].draw(p);m=w/2
        pts={'aguda':[(m-45,462),(m+15,590),(m+105,570),(m+28,455)],'virg':[(m-120,470),(m-100,560),(m-20,572),(m+50,540),(m+110,575),(m+100,490),(m+30,462),(m-40,492)]}[kind]
        p.moveTo(pts[0]);[p.lineTo(q) for q in pts[1:]];p.closePath()
    f['glyf'][n]=p.glyph();f['hmtx'][n]=(w,20);cm[ord(ch)]=n
order=list(f.getGlyphOrder())
for a,b in zip('ÁÉÍÓÚáéíóú','AEIOUaeiou'): add(a,b,'aguda')
add('Ñ','N','virg');add('ñ','n','virg');add('¿','?','giro');add('¡','!','giro')
f.setGlyphOrder(order+[n for n in cm.values() if n not in order])
for t in f['cmap'].tables:
    if t.isUnicode(): t.cmap.update(cm)
for t in('LTSH','VDMX','hdmx','fpgm','prep','cvt '):
    if t in f: del f[t]
f['maxp'].numGlyphs=len(f.getGlyphOrder())
o=subset.Options();o.hinting=False;s=subset.Subsetter(o);s.populate(unicodes=cm);s.subset(f);f.save(sys.argv[2])
