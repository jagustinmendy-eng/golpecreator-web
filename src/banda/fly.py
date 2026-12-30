import cv2,numpy as np
from scipy import ndimage as N
I=cv2.imread(__import__('os').environ.get('FLYER','flyer.jpeg')).astype(int)
def big(m,n):
    l,k=N.label(m); s=N.sum(m,l,range(1,k+1)); return np.isin(l,[i+1 for i in range(k) if s[i]>n])
B,G,R=[I[:,:,i] for i in range(3)]
org=(R>150)&(R-G>60); ver=(G>95)&(G-R>35)
BOX=dict(f1=(35,350,275,680),f2=(1310,380,1638,885),f3=(0,1050,325,1550))
def piezas(k):
    x0,y0,x1,y1=[int(v) for v in BOX[k]]; o=org[y0:y1,x0:x1]; v=ver[y0:y1,x0:x1]
    return big(cv2.morphologyEx(o.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3)))>0,60),big(cv2.morphologyEx(v.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3)))>0,60)
if __name__=='__main__':
    r=[]
    for k in BOX:
        o,v=piezas(k); im=np.full(o.shape+(3,),(30,152,223),np.uint8); im[v]=(52,74,29); im[o]=(42,48,211)
        for g in range(0,im.shape[1],50): im[::4,g]=0
        for g in range(0,im.shape[0],50): im[g,::4]=0
        r.append(cv2.copyMakeBorder(im,0,520-im.shape[0],0,20,cv2.BORDER_CONSTANT))
    cv2.imwrite('c/fly.png',cv2.resize(np.hstack(r),None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST))
