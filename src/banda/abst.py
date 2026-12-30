"""Banda abstracta: cuerpos y estrellas recortados del flyer, instrumentos en recortes planos. 12 fotogramas por músico."""
import cv2,math,numpy as np
from PIL import Image
from fly import piezas,big
P=lambda *a:np.array(a,np.float64)
G,R,C,K,M=(29,74,52),(211,48,42),(236,226,202),(20,34,26),(223,152,30)
SS=1.5; Q=3                     # salida 1,5x, dibujado a 3x sobre eso
s=lambda t,f=1,p=0:math.sin(2*math.pi*(f*t+p)); hit=lambda t,p=0:max(0,math.cos(2*math.pi*(t+p)))**2
rng=np.random.RandomState(5)
def cont(m):
    m=cv2.copyMakeBorder(m.astype(np.float32),6,6,6,6,cv2.BORDER_CONSTANT); b=cv2.resize(m,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC); b=cv2.GaussianBlur(b,(0,0),4)
    cs,h=cv2.findContours((b>.5).astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); return [c[::3,0]/4.-6 for c in cs if len(c)>60]
def poly(pts,n=None):
    """polígono de recorte: subdivide los lados y los tuerce un poco"""
    pts=np.array(pts,float); o=[]
    for a,b in zip(pts,np.roll(pts,-1,0)):
        k=max(2,int(np.hypot(*(b-a))/3)); o.append(a+(b-a)*np.linspace(0,1,k,endpoint=False)[:,None])
    return np.vstack(o)
def elip(x,y,a,b,r=0): 
    t=np.linspace(0,2*np.pi,72,endpoint=False); c,q=math.cos(r),math.sin(r); u,v=a*np.cos(t),b*np.sin(t); w=1+.05*np.sin(3*t+x)+.03*np.sin(7*t+y); u,v=u*w,v*w
    return np.c_[x+u*c-v*q,y+u*q+v*c]
def linea(a,b,w): a,b=P(*a),P(*b); d=(b-a)/np.hypot(*(b-a)); n=P(-d[1],d[0]); return poly([a+n*w,b+n*w*.7,b-n*w*.8,a-n*w])
def rot(p,pv,g): a=math.radians(g); c,q=math.cos(a),math.sin(a); d=p-np.array(pv,float); return np.c_[d[:,0]*c-d[:,1]*q+pv[0],d[:,0]*q+d[:,1]*c+pv[1]]
def art(p,js,t):
    o=p.copy()
    for reg,pv,g in js:
        r=np.array(reg,np.float32).reshape(-1,1,2); w=np.array([np.clip((cv2.pointPolygonTest(r,(float(x),float(y)),True)+9)/18,0,1) for x,y in p])[:,None]
        o+=w*(rot(p,pv,g(t))-p)
    return o
class Lienzo:
    def __init__(z,w,h,T): z.w,z.h=int(w*SS),int(h*SS); z.T=T; z.im=np.zeros((z.h*Q,z.w*Q,3),np.float32); z.a=np.zeros((z.h*Q,z.w*Q),np.float32); z.sil=np.zeros_like(z.a)
    def mask(z,cs,seed,rug=1.,quita=()):
        m=np.zeros((z.h*Q,z.w*Q),np.uint8); cv2.fillPoly(m,[np.int32(np.round(z.T(c)*SS*Q*16)) for c in cs],255,cv2.LINE_AA,4)
        r=np.random.RandomState(seed); f=lambda k:cv2.resize(r.randn(m.shape[0]//k+2,m.shape[1]//k+2).astype(np.float32),(m.shape[1],m.shape[0]),interpolation=cv2.INTER_CUBIC)
        for c in quita: cv2.fillPoly(m,[np.int32(np.round(z.T(c)*SS*Q*16))],0,cv2.LINE_AA,4)
        b=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),5); rug=rug*np.clip(b*(1-b)*8,0,1); return np.clip((b-.5+rug*(.085*f(9)+.10*f(26)))*9+.5,0,1)
    def pon(z,cs,col,seed,borde=0,rug=1.,quita=()):
        a=z.mask(cs,seed,rug,quita)
        if borde:
            k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(borde*SS*Q*2)|1,)*2); d=cv2.dilate(a,k); z.sil=np.maximum(z.sil,d); d=d[...,None]; z.im=z.im*(1-d)+np.array(K)*d; z.a=np.maximum(z.a,d[...,0])
        z.sil=np.maximum(z.sil,a); z.im=z.im*(1-a[...,None])+np.array(col)*a[...,None]; z.a=np.maximum(z.a,a)
    def fin(z,tex,dx=3.2,dy=3.6):
        # tinta corrida detrás, como una impresión descuadrada
        M_=np.float32([[1,0,dx*SS*Q],[0,1,dy*SS*Q]]); sh=cv2.warpAffine(z.sil,M_,(z.sil.shape[1],z.sil.shape[0]))
        a=np.maximum(z.a,sh); pm=z.im*z.a[...,None]+np.array(K)*(sh*(1-z.a))[...,None]
        pm=cv2.resize(pm,(z.w,z.h),interpolation=cv2.INTER_AREA); a=cv2.resize(a,(z.w,z.h),interpolation=cv2.INTER_AREA)
        c=pm/np.maximum(a,1e-3)[...,None]; t=tex[:z.h,:z.w,None]; c=c*(1-.55*(t>1))+np.array(M)*(.55*(t>1)); c=c+6*np.clip(tex[:z.h,:z.w,None],-1,1)
        return np.dstack([c,a*255]).clip(0,255).astype(np.uint8)
import functools
@functools.lru_cache
def textura(h,w):
    r=np.random.RandomState(9); n=r.randn(h,w).astype(np.float32); g=cv2.resize(r.randn(h//40+2,w//40+2).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC); f=cv2.GaussianBlur(n,(0,0),.9)*2.2
    t=n*.4; t[(f+.5*g)>2.0]=2; return t
def limpia(k,quita=()):
    o,v=piezas(k); o=o.astype(np.uint8); v=v.astype(np.uint8)
    for p in quita: cv2.fillPoly(o,[np.int32(p)],0)
    o=big(o>0,1500); v=big(v>0,90); return [max(cont(o),key=lambda c:cv2.contourArea(np.float32(c)))],[c for c in cont(v) if cv2.contourArea(np.float32(c))>90]
F1=limpia('f1',[[(205,0),(240,0),(240,35),(205,35)]])
def une(cs):
    m=np.zeros((360,260),np.uint8); cv2.fillPoly(m,[np.int32(c) for c in cs if c[:,1].min()<280],1)
    m[:]|=0
    cv2.fillPoly(m,[np.int32([(24,158),(48,160),(66,178),(88,172),(108,180),(112,206),(90,204),(68,206),(44,190),(24,178)])],1)
    return cont(m)
F1=(F1[0],une(F1[1]))
F2=limpia('f2',[[(0,0),(60,0),(80,38),(66,42),(38,160),(48,163),(48,200),(0,260)],[(0,0),(120,0),(78,36),(30,30)]])
F3=limpia('f3',[[(317,0),(330,0),(330,500),(317,500)]])
F3=(F3[0],[np.array([(x if x<300 or y<440 else x-(x-300)*.25,y) for x,y in c]) for c in F3[1]])
def cen(cs): c=np.vstack(cs); return (c.min(0)+c.max(0))/2
def estr(cs,t,pv,g,dy): return [rot(c,pv,g)+P(0,dy) for c in cs]
def onda(c,t,y0,y1,A,fase=0,lon=170):
    """ola que sube por el cuerpo: más floja en los hombros, clavada en el suelo"""
    u=np.clip((y1-c[:,1])/(y1-y0),0,1); w=np.sin(np.pi*np.clip(u,0,1))**.8+.35*u
    return np.c_[c[:,0]+A*w*np.sin(2*np.pi*(t+fase)-c[:,1]/lon*2*np.pi),c[:,1]+7*u*hit(2*t)]
def cuerpo(z,cs,col,sd,quita=()): z.pon(cs,col,sd,rug=1.35,quita=quita)
def gui(t,sd):
    z=Lienzo(428,383,lambda p:p*.755+P(83,6)); O,V=F2
    js=[([(-10,180),(60,190),(110,150),(90,250),(20,275),(-10,260)],(95,190),lambda t:16*s(t)),([(215,225),(330,200),(330,320),(170,360),(170,320),(235,300)],(215,245),lambda t:9*s(t,1,.3))]
    on=lambda c:onda(c,t,150,495,11)
    cuerpo(z,[on(art(c,js,t)) for c in V],G,sd)
    g=-17+6*s(t,1,.15); pv=(170,275); off=P(8*s(t,1,.35),7*hit(2*t))
    I=lambda p:rot(np.asarray(p,float),pv,g)+off
    z.pon([I(poly([(232,262),(342,264),(343,276),(234,284)]))],M,sd,2.2); z.pon([I(poly([(338,258),(378,246),(366,270),(384,292),(340,284)]))],R,sd+1,2.2)
    z.pon([I(poly([(248,262),(222,250),(96,212),(82,246),(158,272),(74,312),(98,344),(226,292),(250,284)]))],R,sd+2,2.4)
    z.pon([I(poly([(150,262),(196,262),(200,284),(158,286)]))],C,sd+3); 
    for x in (163,178,190): z.pon([I(poly([(x,258),(x+5,258),(x+4,290),(x-1,290)]))],K,sd+4)
    z.pon(estr(O,t,(142,150),13*s(t,1,.1),-9*hit(2*t,.25)+4),C,sd+5); return z
def baj(t,sd):
    z=Lienzo(390,392,lambda p:p*.73+P(55,16)); O,V=F3
    js=[([(-10,290),(70,270),(100,310),(70,440),(-10,440)],(70,300),lambda t:9*s(t)),([(225,170),(300,180),(290,235),(215,235)],(205,215),lambda t:15*s(t,2))]
    on=lambda c:onda(c,t,175,492,10,.2)
    cuerpo(z,[on(art(c,js,t)) for c in V],R,sd)
    g=-24+5*s(t,1,.6); pv=(150,290); off=P(7*s(t,1,.5),8*hit(2*t)); I=lambda p:rot(np.asarray(p,float),pv,g)+off
    z.pon([I(poly([(205,284),(352,286),(352,297),(206,303)]))],M,sd,2.2); z.pon([I(poly([(348,276),(384,268),(402,284),(394,306),(350,304)]))],C,sd+1,2.2)
    z.pon([I(poly([(222,268),(204,250),(186,268),(164,266),(140,244),(104,250),(82,282),(90,322),(122,344),(158,334),(178,318),(204,334),(226,318),(206,304),(206,286)]))],G,sd+2,2.4)
    z.pon([I(poly([(150,272),(200,284),(198,304),(146,316),(132,296)]))],C,sd+3)
    for x in (156,176): z.pon([I(poly([(x,278),(x+7,279),(x+6,310),(x-1,309)]))],K,sd+4)
    z.pon(estr(O,t,(200,125),12*s(t,1,.55),-9*hit(2*t,.25)+5),C,sd+5); return z
def can(t,sd):
    z=Lienzo(306,377,lambda p:p*1.11+P(18,14)); O,V=F1
    js=[([(150,140),(235,140),(235,200),(150,190)],(155,175),lambda t:9*s(t,1,.2)),([(5,140),(100,140),(98,185),(5,190)],(98,175),lambda t:24*s(t,2)),([(5,240),(75,230),(95,290),(60,330),(5,330)],(70,235),lambda t:7*s(t))]
    on=lambda c:onda(c,t,140,322,9,.4,150)
    B=[on(art(c,js,t)) for c in V]; cuerpo(z,B,C,sd)
    z.pon(estr(O,t,(120,100),12*s(t,1,.3),-6*hit(2*t,.25)+1),R,sd+5)
    h=on(art(P((214,168)).reshape(1,2),js,t))[0]; g=9*s(t,1,.2); I=lambda p:rot(np.asarray(p,float)+h-P(214,168),h,g)
    z.pon([I(poly([(222,172),(214,180),(182,150),(190,140)]))],K,sd+1); z.pon([I(elip(180,137,17,14.5,-.7))],K,sd+2); z.pon([I(elip(176,133,6,3.6,-.7))],C,sd+3); return z
def bat(t,sd):
    z=Lienzo(368,324,lambda p:p*1.0+P(0,0)); O,V=F1; T=lambda p:np.c_[(120-p[:,0])*.92+182,p[:,1]*.92-4]
    js=[([(150,140),(235,140),(235,200),(150,190)],(155,178),lambda t:20*s(t,1,.25)+6),([(5,140),(100,140),(98,190),(5,190)],(98,178),lambda t:20*s(t,1,.25)-6)]
    on=lambda c:c+np.c_[4*np.sin(2*np.pi*t-c[:,1]/40),6*hit(2*t)*np.clip((250-c[:,1])/80,0,1)]
    for x,y in ((66,62),(302,62)): z.pon([linea((x,y),(x+(8 if x<180 else -8),285),2.3)],K,sd)
    cuerpo(z,[T(on(art(c[c[:,1]<400],js,t))) for c in V if c[:,1].min()<230],G,sd,[P((0,252),(368,252),(368,330),(0,330))])
    # baquetas pegadas a las manos
    for hp,d in ((P((214,166)),P(34,-44)),(P((35,166)),P(-40,-42))):
        a=T(on(art(np.vstack([hp,hp+d*.92,hp-d*.25]),js,t))); z.pon([linea(a[2],a[1],2.6)],C,sd+7,1.6)
    z.pon([T(c) for c in estr(O,t,(120,100),10*s(t),-7*hit(2*t,.25)+3)],C,sd+5)
    for x,y,f in ((66,62,.0),(302,62,.5)): z.pon([rot(elip(x,y,50,10.5,0),(x,y),(-9 if x<180 else 9)*(1+1.1*hit(t,f)))],R,sd+6,2.2)
    q=1+.05*hit(2*t)
    for x,w,y,h,c,r in ((132,33,196,42,R,-.05),(232,33,196,42,R,.05)): z.pon([poly([(x-w,y),(x+w,y-3),(x+w-5,y+h),(x-w+6,y+h+2)])],c,sd+8,2.4); z.pon([elip(x,y,w,8,r)],C,sd+9,2)
    for x,w,y,h,c in ((62,38,218,30,G),(304,40,208,62,R)):
        for dx in (-.75,.7): z.pon([linea((x+dx*w,y+h-4),(x+dx*w*1.25,310),2.4)],K,sd)
        z.pon([poly([(x-w,y),(x+w,y+2),(x+w-3,y+h),(x-w+2,y+h-3)])],c,sd+10,2.4); z.pon([elip(x,y,w,8)],C,sd+11,2)
    z.pon([elip(182,252,60*q,57*q)],K,sd+12); z.pon([elip(182,252,50*q,47*q)],C,sd+13)
    st=O[0]; cc=cen([st]); z.pon([rot((st-cc)*.50*q+P(182,252),(182,252),6*s(t,2))],R,sd+14); return z
FN=dict(bat=bat,gui=gui,baj=baj,can=can)
def hacer(k):
    fr=[]; 
    for i in range(12): z=FN[k](i/12,100+(i//2)*20); fr.append(z.fin(textura(z.h,z.w)))
    Image.fromarray(np.hstack(fr)).save(f'abs/{k}.webp',quality=70,alpha_quality=80,method=6); return k,fr[0].shape
if __name__=='__main__':
    import os,multiprocessing as mp; os.makedirs('abs',exist_ok=True)
    with mp.get_context('fork').Pool(4) as p: print(p.map(hacer,list(FN)))
    o=Image.new('RGB',(4*650,4*600),(223,152,30))
    for r,k in enumerate(FN):
        i=Image.open(f'abs/{k}.webp'); w=i.width//12
        for c,f in enumerate((0,2,5,9)): x=i.crop((f*w,0,f*w+w,i.height)); o.paste(x,(c*650,r*600),x)
    o.save('c/abs.png')
