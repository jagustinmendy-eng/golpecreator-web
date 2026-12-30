from seg import *
import math
from PIL import Image
P=np.array
OFF=dict(bat=0,gui=850,baj=0,can=916)
HOLES=dict(bat=[13,28,60,63,66,71,74,70,75,76,41],gui=[],baj=[38],can=[12,5,7])
CUT=dict(bat=[[(0,803),(900,803),(900,900),(0,900)]],
 gui=[[(0,895),(535,905),(585,935),(625,975),(660,1100),(0,1100)],[(786,900),(1100,900),(1100,1100),(786,1100)]],
 baj=[[(0,930),(68,930),(75,1010),(110,1100),(0,1100)],[(235,975),(300,930),(450,930),(505,992),(520,1100),(235,1100)],[(664,930),(1000,930),(1000,1100),(664,1100)]],
 can=[[(0,890),(162,890),(168,935),(200,1100),(0,1100)],[(318,943),(352,893),(500,885),(524,944),(540,1100),(318,1100)],[(645,890),(700,890),(700,1100),(645,1100)]])
HEAD=dict(bat=[(335,20),(395,20),(440,105),(550,95),(560,130),(455,200),(465,265),(415,250),(395,330),(375,275),(300,262),(268,255),(330,185),(310,140),(350,115)],
 gui=[(415,20),(465,25),(500,145),(700,90),(720,115),(565,220),(605,290),(590,315),(535,300),(530,410),(450,345),(335,395),(425,255),(380,215),(430,175)],
 baj=[(55,170),(285,150),(280,15),(325,15),(350,150),(410,160),(400,205),(530,325),(510,340),(400,322),(345,405),(320,400),(290,330),(245,340),(265,265),(55,205)],
 can=[(145,40),(190,45),(270,105),(395,20),(435,35),(330,175),(335,295),(305,302),(165,392),(155,370),(205,230),(160,200)])
KD=(38,38,40)
def kit(im,m):
    """batería: platos y soportes aparte, para que las baquetas pasen por delante"""
    global CYM
    p=[(522,85),(545,62),(600,58),(690,75),(770,100),(802,132),(790,152),(720,148),(640,135),(540,112)]
    cm=np.zeros_like(m); cv2.fillPoly(cm,[np.int32(P(p)/3)],1); CYM=(im.copy(),cm)
    for q in ([(0,0),(335,0),(312,128),(250,138),(212,182),(212,400),(198,430),(198,530),(0,530)],[(535,0),(850,0),(850,528),(625,528),(625,425),(640,380),(647,300),(655,240),(640,205),(560,140),(540,112)]): cv2.fillPoly(m,[np.int32(P(q)/3)],0)
    for a,b in (((262,190),(172,68)),((605,262),(688,164))):
        a,b=[tuple(int(v/3*16) for v in q) for q in (a,b)]
        cv2.line(im,a,b,KD,5,cv2.LINE_AA,4); cv2.line(m,a,b,1,5,shift=4); cv2.line(im,a,b,(30,152,226),2,cv2.LINE_AA,4)
    return m
def platos(fr,t):
    """pone soportes (detrás) y platos (delante)"""
    H,W=fr.shape[:2]; im,cm=CYM; back=np.zeros((H,W,4),np.float32)
    for x,y1 in ((168,540),(660,535)):
        a=(x//3+PADX,112//3+PADT); b=(x//3+PADX,y1//3+PADT); cv2.line(back,(a[0]+2,a[1]),(b[0]+2,b[1]),(233,220,200,255),2); cv2.line(back,a,b,(40,38,38,255),3)
    def over(d,s): A=s[...,3:]/255.; Z=d[...,3:]/255.; o=A+Z*(1-A); return np.dstack([(s[...,:3]*A+d[...,:3]*Z*(1-A))/np.maximum(o,1e-3),o*255])
    o=over(back,fr.astype(np.float32))
    sp=np.dstack([im[:,:,::-1],cm*255]).astype(np.float32)
    for flip,an in ((0,-11*hit(t,.5)),(1,-11*hit(t,0))):
        M=cv2.getRotationMatrix2D((220,36),an,1); M[:,2]+=(PADX,PADT)
        l=cv2.warpAffine(sp,M,(W,H),flags=cv2.INTER_LINEAR)
        if flip: l=l[:,::-1]; l=cv2.warpAffine(l,np.float32([[1,0,(56+220)-(W-1-2*PADX)],[0,1,0]]),(W,H))
        o=over(o,l)
    return o.clip(0,255).astype(np.uint8)
def cut(k):
    b,g=CF[k]; x0,y0,x1,y1=b; im=F[y0:y1,x0:x1].copy(); B,G,R=[im[:,:,i].astype(int) for i in range(3)]
    fg=(R<95)|((B>135)&(G>150))|(G>R); fg=bigcc(fg,60)
    m=cv2.morphologyEx(fg.astype(np.uint8),cv2.MORPH_CLOSE,E(3)); l,n=N.label(m==0)
    edge=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]))|set(HOLES[k])
    for i in range(1,n+1):
        if i not in edge: m[l==i]=1
    for p in CUT[k]: cv2.fillPoly(m,[np.int32(P(p)/3)],0)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,E(3)); m=bigcc(m>0,300)
    m=m.astype(np.uint8)
    if k=='bat': m=kit(im,m)
    return im,m
PAL=dict(v=P([58,80,32.]),r=P([32,62,212.]),c=P([200,220,233.]),k=P([38,38,40.]),m=P([30,152,226.]))
def recolor(im,k):
    keys='vrckm'; D=np.stack([((im-PAL[q])**2).sum(-1) for q in keys],-1); c=D.argmin(-1)
    h=np.zeros(im.shape[:2],np.uint8); cv2.fillPoly(h,[np.int32(P(HEAD[k])/3)],1); h=h>0
    mp=dict(bat={'v':'c'},gui={'v':'r','r':'m'},baj={'v':'r','r':'m'},can={})[k]
    hd=dict(bat={'c':'m'},gui={'c':'m','m':'m'},baj={'c':'r','m':'r'},can={'r':'m'})[k]
    o=im.astype(float).copy()
    for a in keys:
        for src,sel in ((mp,~h),(hd,h)):
            if a in src: s=(c==keys.index(a))&sel; o[s]=im[s]-PAL[a]+PAL[src[a]]
    return np.clip(o,0,255).astype(np.uint8)
s=lambda t,f=1,ph=0:math.sin(2*math.pi*(f*t+ph))
hit=lambda t,ph=0:max(0,math.cos(2*math.pi*(t+ph)))**2   # golpe seco una vez por ciclo
# articulaciones: poligono (coords x3), pivote, angulo(t), dx(t), dy(t)
J=dict(
 bat=[(HEAD['bat'],(393,325),lambda t:9*s(t),0,lambda t:-5*hit(2*t)),
  ([(165,65),(200,65),(300,130),(300,225),(262,262),(300,305),(372,325),(372,365),(270,362),(200,270),(200,150)],(372,345),lambda t:-9*s(t,1,.25)+3,0,0),
  ([(450,318),(530,312),(562,250),(560,200),(690,128),(728,140),(722,172),(650,275),(595,375),(450,385)],(448,345),lambda t:-20*s(t,1,.25)+4,0,0)],
 gui=[(HEAD['gui'],(480,375),lambda t:12*s(t,2),0,0),
  ([(150,60),(320,60),(325,220),(385,320),(420,395),(330,425),(190,320),(150,130)],(395,400),lambda t:12*s(t)+1,0,0),
  ([(10,680),(190,545),(300,580),(290,680),(180,790),(50,800),(10,740)],(310,640),lambda t:15*s(t,1,.1),0,0)],
 baj=[(HEAD['baj'],(328,400),lambda t:11*s(t),0,0),
  ([(135,535),(330,530),(335,605),(200,625),(135,590)],(150,560),lambda t:7*s(t,2),0,0)],
 can=[(HEAD['can'],(250,345),lambda t:10*s(t,1,.1),0,0),
  ([(10,260),(140,250),(215,385),(265,392),(215,460),(100,420),(10,370)],(275,405),lambda t:20*s(t,2)+2,0,0),
  ([(335,150),(480,185),(640,190),(640,330),(600,400),(330,425),(285,360)],(320,385),lambda t:7*s(t,1,.6),0,0)])
def body(k,x,y,s0,t):
    """balanceo del cuerpo entero; pies quietos. coords x3"""
    sx,sy=s0
    if k=='bat':
        w=np.clip((470-sy)/170,0,1); 
        # solo el torso y lo que cuelga de el, no los soportes
        w=cv2.GaussianBlur(w.astype(np.float32),(0,0),4)
        y=y+w*(9*hit(2*t)); r=np.hypot(sx-395,sy-620); q=.055*hit(2*t)*np.clip((165-r)/40,0,1)
        return x+(sx-395)*q,y+(sy-620)*q
    foot,hip,yb={'gui':(955,690,990),'baj':(975,700,1000),'can':(935,640,945)}[k]
    f=np.clip((foot-sy)/(foot-hip),0,1); f=f*f*(3-2*f)
    dy={'gui':16,'baj':20,'can':15}[k]*hit(2*t)
    dx={'gui':12*s(t),'baj':16*s(t),'can':22*s(t)}[k]
    a=math.radians({'gui':5*s(t,1,.2),'baj':-5*s(t),'can':-4*s(t)}[k])
    px,py={'gui':(520,690),'baj':(350,700),'can':(400,640)}[k]
    u=np.clip((py+60-sy)/160,0,1)
    if k=='baj': u=np.maximum(u,np.clip((260-sx)/60,0,1)*np.clip((830-sy)/60,0,1))
    if k=='gui': u=np.maximum(u,np.clip((430-sx)/60,0,1)*np.clip((880-sy)/50,0,1)); f=np.maximum(f,np.clip((430-sx)/60,0,1))
    c,q=math.cos(a),math.sin(a); X,Y_=x-px,y-py
    x=x+u*(X*c-Y_*q-X); y=y+u*(X*q+Y_*c-Y_)
    return x+dx*f,y+dy*f
PADX,PADT,PADB=44,44,8
def frames(im,m,k,n=12):
    im=cv2.copyMakeBorder(im,PADT,PADB,PADX,PADX,cv2.BORDER_REPLICATE); m=cv2.copyMakeBorder(m,PADT,PADB,PADX,PADX,cv2.BORDER_CONSTANT)
    H,W=m.shape; gx,gy=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
    a=cv2.GaussianBlur(m.astype(np.float32),(0,0),.7); pm=im.astype(np.float32)*a[...,None]
    WT=[]
    for p,*_ in J[k]:
        w=np.zeros((H,W),np.float32); cv2.fillPoly(w,[np.int32(P(p)/3+P([PADX,PADT]))],1.); w=cv2.dilate(w,E(5)); WT.append(cv2.GaussianBlur(w,(0,0),3.2))
    out=[]; rng=np.random.RandomState(3); boil=[]
    for i in range(n//2):
        q=[cv2.resize(rng.randn(H//14+2,W//14+2).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*.55 for _ in 'xy']; boil.append(q)
    for i in range(n):
        t=i/n
        S3x,S3y=(gx-PADX)*3,(gy-PADT)*3; x,y=S3x.copy(),S3y.copy()
        for (p,pv,ang,fx,fy),w in zip(J[k],WT):
            an=math.radians(ang(t)); c,q=math.cos(an),math.sin(an); X,Yy=S3x-pv[0],S3y-pv[1]
            x+=w*(X*c-Yy*q-X+(fx(t) if fx else 0)); y+=w*(X*q+Yy*c-Yy+(fy(t) if fy else 0))
        x,y=body(k,x,y,(S3x,S3y),t)
        dx=((x-S3x)/3+boil[i//2][0]).astype(np.float32); dy=((y-S3y)/3+boil[i//2][1]).astype(np.float32)
        ux,uy=gx.copy(),gy.copy()
        for _ in range(25):
            ex=gx-cv2.remap(dx,ux,uy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); ey=gy-cv2.remap(dy,ux,uy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
            ux=.4*ux+.6*ex; uy=.4*uy+.6*ey
        A=cv2.remap(a,ux,uy,cv2.INTER_CUBIC,borderValue=0).clip(0,1); C=cv2.remap(pm,ux,uy,cv2.INTER_CUBIC,borderValue=0)
        C=(C/np.maximum(A,1e-3)[...,None]).clip(0,255); C[A<.02]=0
        fr=np.dstack([C[:,:,::-1],A*255]).astype(np.uint8); out.append(platos(fr,t) if k=='bat' else fr)
    return out
if __name__=='__main__':
    import json; meta={}
    for k in CF:
        im,m=cut(k)
        for v in 'mv':
            fr=frames(im if v=='m' else recolor(im,k),m,k); h,w=fr[0].shape[:2]
            Image.fromarray(np.hstack(fr)).save(f'out/{k}-{v}.webp',quality=62,alpha_quality=70,method=6); meta[k]=(w,h)
            bg=np.uint8((227,166,43) if v=='m' else (29,74,52)); sh=[]
            for f in fr[:12:2]: A=f[...,3:]/255.; sh.append((f[...,:3]*A+bg*(1-A)).astype(np.uint8))
            Image.fromarray(np.hstack(sh)).save(f'c/fr-{k}-{v}.png')
    json.dump(meta,open('out/meta.json','w')); print(meta)
