import anim; from anim import *
SS=1.5; UP=4      # salida a 1,5x; cada píxel de origen se reparte en UPxUP puntos
CRE=P([200,220,233.]); NEG=P([38,38,40.])
SEED=dict(gui=[(560,720)],baj=[(480,800),(240,850)],can=[(400,480)])   # relleno de las piernas (coords x3)
def limpia(k):
    im,m=cut(k); im=im.astype(np.float32); raw=F[CF[k][0][1]:CF[k][0][3],CF[k][0][0]:CF[k][0][2]].astype(int)
    H,W=m.shape; yy,xx=np.mgrid[:H,:W]
    if k!='bat':
        d=np.stack([((raw-PAL[q])**2).sum(-1) for q in 'vrckm'],-1).argmin(-1); q={'gui':0,'baj':1,'can':2}[k]
        l,n=N.label(N.binary_opening(cv2.medianBlur((d==q).astype(np.uint8),3)>0,iterations=1)); ids=set()
        for x,y in SEED[k]:
            v=l[y//3-3:y//3+4,x//3-3:x//3+4]; v=v[v>0]; ids|=set(np.unique(v))
        fill=np.isin(l,list(ids)); fill=N.binary_dilation(fill,iterations=1); fill=N.binary_fill_holes(fill)
        y0={'gui':860,'baj':890,'can':860}[k]//3
        print(k,'relleno pies',fill[y0:].sum())
        dist=N.distance_transform_edt(~fill)
        zona=yy>=y0
        foot=(dist<=4.6); cr=(raw[:,:,0]>130)&(raw[:,:,1]>145)&(dist<=9); halo=bigcc(foot|cr,250)
        # en los pies: relleno original + contorno negro limpio; fuera la sombra del suelo
        pinta=zona&foot&(dist>.9)&(raw.sum(-1)>210)
        im[pinta]=NEG+(raw[pinta].sum(-1)%9)[:,None]
        m=np.where(zona,halo,m>0).astype(np.uint8)
    m=bigcc(m>0,250).astype(np.uint8)
    # borde crema fino y algo irregular alrededor de toda la figura, como en el original
    rng=np.random.RandomState(7); ru=cv2.resize(rng.randn(H//4+1,W//4+1).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
    B=8; m=cv2.copyMakeBorder(m,B,B,B,B,cv2.BORDER_CONSTANT); im=cv2.copyMakeBorder(im,B,B,B,B,cv2.BORDER_REPLICATE); ru=cv2.copyMakeBorder(ru,B,B,B,B,cv2.BORDER_REFLECT)
    base=cv2.morphologyEx(m,cv2.MORPH_CLOSE,E(3)); do=N.distance_transform_edt(base==0)
    ring=(do>0)&(do<=2.6+.8*ru)
    im[ring]=CRE+rng.randn(ring.sum(),1)*5; im[(base>0)&(m==0)]=CRE
    return im,((base>0)|ring).astype(np.uint8),B
def pesos(k,m,B):
    fig=m>0; idx=N.distance_transform_edt(~fig,return_distances=False,return_indices=True); out=[]
    for p,*_ in J[k]:
        w=np.zeros(m.shape,np.uint8); cv2.fillPoly(w,[np.int32(P(p)/3+B)],1); w=cv2.dilate(w,E(7)).astype(np.float32)*fig
        g=cv2.GaussianBlur(w,(0,0),3.5)/np.maximum(cv2.GaussianBlur(fig.astype(np.float32),(0,0),3.5),1e-3); out.append(g[idx[0],idx[1]])
    return out
def frames2(k,v,n=12):
    im,m,B=limpia(k)
    if v=='v':
        b=recolor(im[B:-B,B:-B],k); im[B:-B,B:-B]=b
    H,W=m.shape; W0,H0=W-2*B,H-2*B; WT=pesos(k,m,B)
    q=(np.arange(H*UP)+.5)/UP-.5; r=(np.arange(W*UP)+.5)/UP-.5; gx,gy=[a.astype(np.float32) for a in np.meshgrid(r,q)]
    sm=lambda a,i=cv2.INTER_CUBIC:cv2.remap(a.astype(np.float32),gx,gy,i,borderMode=cv2.BORDER_REPLICATE)
    al=sm(cv2.GaussianBlur(m.astype(np.float32),(0,0),.6))>.5; C=sm(im).clip(0,255)[al]; X0=(gx[al]-B)*3; Y0=(gy[al]-B)*3; WS=[sm(w,cv2.INTER_LINEAR)[al] for w in WT]
    OW,OH=int((W0+2*PADX)*SS),int((H0+PADT+PADB)*SS); rng=np.random.RandomState(3); out=[]
    for i in range(n):
        t=i/n
        if i%2==0: bo=[cv2.resize(rng.randn(H//18+2,W//18+2).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*.3 for _ in 'xy']; bo=[sm(b,cv2.INTER_LINEAR)[al] for b in bo]
        x,y=X0.copy(),Y0.copy(); pr=np.ones_like(x)
        for (p,pv,ang,fx,fy),w in zip(J[k],WS):
            an=math.radians(ang(t)); c,s_=math.cos(an),math.sin(an); a,b=X0-pv[0],Y0-pv[1]
            x+=w*(a*c-b*s_-a+(fx(t) if fx else 0)); y+=w*(a*s_+b*c-b+(fy(t) if fy else 0)); pr+=15*w
        # body() difumina en el caso del batería: se le pasan matrices
        if k=='bat':
            w=np.clip((470-Y0)/170,0,1); y=y+w*(9*hit(2*t)); r_=np.hypot(X0-395,Y0-620); qq=.055*hit(2*t)*np.clip((165-r_)/40,0,1); x=x+(X0-395)*qq; y=y+(Y0-620)*qq
        else: x,y=body(k,x,y,(X0,Y0),t)
        px=(x/3+bo[0]+PADX+.5)*SS; py=(y/3+bo[1]+PADT+.5)*SS
        # sobremuestreo 2x y reducción, para bordes suaves
        ix=(px*2).astype(int); iy=(py*2).astype(int); ok=(ix>=0)&(iy>=0)&(ix<OW*2)&(iy<OH*2); j=iy[ok]*OW*2+ix[ok]; pw=pr[ok]
        S=np.bincount(j,pw,OW*OH*4); hit_=S>0
        col=np.stack([np.bincount(j,pw*C[ok][:,c],OW*OH*4) for c in range(3)],-1)/np.maximum(S,1e-6)[:,None]
        A=hit_.reshape(OH*2,OW*2).astype(np.uint8); col=col.reshape(OH*2,OW*2,3)
        A2=cv2.morphologyEx(A,cv2.MORPH_CLOSE,E(5)); nd=N.distance_transform_edt(A==0,return_distances=False,return_indices=True); col=col[nd[0],nd[1]]
        A=A2.astype(np.float32); pm=cv2.resize((col*A[...,None]).astype(np.float32),(OW,OH),interpolation=cv2.INTER_AREA); a=cv2.resize(A,(OW,OH),interpolation=cv2.INTER_AREA)
        fr=np.dstack([(pm/np.maximum(a,1e-3)[...,None])[:,:,::-1],a*255]).clip(0,255).astype(np.uint8)
        if k=='bat':
            fr=platos2(fr,t)
        out.append(fr)
    return out
def platos2(fr,t):
    """soportes detrás y platos delante, a la escala de salida"""
    OH,OW=fr.shape[:2]; im,cm=anim.CYM; back=np.zeros((OH,OW,4),np.float32)
    pt=lambda x,y:(int((x/3+PADX)*SS),int((y/3+PADT)*SS))
    for x,y1 in ((168,540),(660,535)):
        a,b=pt(x,112),pt(x,y1); cv2.line(back,(a[0]+3,a[1]),(b[0]+3,b[1]),(233,220,200,255),3); cv2.line(back,a,b,(40,38,38,255),4)
    def over(d,s): A=s[...,3:]/255.; Z=d[...,3:]/255.; o=A+Z*(1-A); return np.dstack([(s[...,:3]*A+d[...,:3]*Z*(1-A))/np.maximum(o,1e-3),o*255])
    o=over(back,fr.astype(np.float32)); sp=np.dstack([im[:,:,::-1],cv2.GaussianBlur(cm.astype(np.float32),(0,0),.6)*255]).astype(np.float32)
    for fl,an in ((0,-11*hit(t,.5)),(1,-11*hit(t,0))):
        a=math.radians(-an); c,s_=math.cos(a),math.sin(a); R=P([[c,-s_],[s_,c]]); 
        if fl: R=np.diag([-1,1])@R
        tx=P([(56 if fl else 220)+PADX,36+PADT],float); T=tx-R@P([220,36.]); M=np.c_[R*SS,T*SS]
        o=over(o,cv2.warpAffine(sp,M.astype(np.float32),(OW,OH),flags=cv2.INTER_LINEAR))
    return o.clip(0,255).astype(np.uint8)
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    def go(k):
        fr=frames2(k,'m'); Image.fromarray(np.hstack(fr)).save(f'out/{k}-m.webp',quality=60,alpha_quality=75,method=6); return k,fr[0].shape
    import multiprocessing as mp
    with mp.get_context('fork').Pool(4) as p: print(p.map(go,list(CF)))
    # sombra del suelo, sacada del dibujo original
    x0,y0=CF['gui'][0][:2]; s_=F[y0+300:y0+331,x0:x0+130]; s_=np.hstack([s_,s_[:,::-1]]); a=((s_.sum(-1)<330)&(s_[:,:,2].astype(int)-s_[:,:,0]<60)).astype(np.uint8); a=bigcc(cv2.morphologyEx(a,cv2.MORPH_CLOSE,E(5))>0,150).astype(np.uint8)
    g=np.repeat(s_.mean(-1,keepdims=True).clip(30,60),3,-1).astype(np.uint8)
    Image.fromarray(np.dstack([g,cv2.GaussianBlur(a.astype(np.float32),(0,0),.6)*255]).astype(np.uint8)).save('out/s-suelo.webp',quality=75)
