import cv2,numpy as np
from scipy import ndimage as N
import os
U=os.environ.get('ILUSTRACIONES','.')+'/'   # carpeta con las dos ilustraciones originales
Y=cv2.imread(U+'Portada_YouTube_2048x1152.png')[:,:,:3]; F=cv2.imread(U+'Portada_Facebook_mostaza_1702x630.png')[:,:,:3]
print(Y.shape,F.shape)
E=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k))
def bigcc(m,mn):
    l,n=N.label(m); s=N.sum(m,l,range(1,n+1)); return np.isin(l,[i+1 for i in range(n) if s[i]>mn])
def segY(b,ground,star=False):
    x0,y0,x1,y1=b; im=Y[y0:y1,x0:x1]; h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); B,G,R=[im[:,:,i].astype(int) for i in range(3)]
    fg=(R-G>-12)&(R>115)            # mostaza, rojo, crema
    if ground: fg[ground-y0:]=False
    fg=bigcc(fg,60 if not star else 40)
    m=cv2.morphologyEx(fg.astype(np.uint8),cv2.MORPH_CLOSE,E(9))
    l,n=N.label(m==0); 
    for i in range(1,n+1):
        if (l==i).sum()<260: m[l==i]=1
    m=bigcc(m>0,900 if not star else 200)
    m=cv2.dilate(m.astype(np.uint8),E(5))
    return im,m
def segF(b,ground,star=False):
    x0,y0,x1,y1=b; im=F[y0:y1,x0:x1]; B,G,R=[im[:,:,i].astype(int) for i in range(3)]
    dark=(R<95); cream=(B>135)&(G>150); green=(G>R)
    fg=dark|cream|green
    if ground: fg[ground-y0:]=False
    fg=bigcc(fg,60)
    m=cv2.morphologyEx(fg.astype(np.uint8),cv2.MORPH_CLOSE,E(5))
    l,n=N.label(m==0); lab=l
    edge=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]))
    for i in range(1,n+1):
        if i not in edge: m[l==i]=1
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,E(3))
    m=bigcc(m>0,900 if not star else 150).astype(np.uint8)
    return im,m
def save(im,m,p):
    a=cv2.GaussianBlur(m.astype(np.float32),(0,0),.8)*255
    cv2.imwrite(p,np.dstack([im,a.astype(np.uint8)]))
CY=dict(bat=((80,455,385,735),728),gui=((450,420,790,752),None),baj=((1310,420,1615,752),None),can=((1640,430,1868,752),None))
CF=dict(bat=((10,190,290,462),452),gui=((285,135,625,466),None),baj=((1118,130,1420,470),None),can=((1432,145,1650,470),None))
if __name__=='__main__':
    for nm,C,f,bg in(('v',CY,segY,(40,200,60)),('m',CF,segF,(255,0,255))):
        row=[]
        for k,(b,g) in C.items():
            im,m=f(b,g); save(im,m,f'c/{nm}-{k}.png')
            o=np.where(m[...,None]>0,im,np.uint8(bg)); o=cv2.copyMakeBorder(o,0,340-o.shape[0],0,10,cv2.BORDER_CONSTANT,value=bg); row.append(o)
        cv2.imwrite(f'c/_{nm}.png',np.hstack(row))
