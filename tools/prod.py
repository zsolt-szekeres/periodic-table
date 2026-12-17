
import os
os.environ['OPENBLAS_NUM_THREADS']='1';os.environ['OMP_NUM_THREADS']='1'
import sys,json,numpy as np
from multiprocessing import Pool
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import atom
OC=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'occ.json')))
def occ(Z):return dict(sorted(((int(k[0]),'spdf'.index(k[1])),float(q)) for k,q in OC[str(Z)].items()))
G=np.geomspace(1e-3,40,96)
def job(Z):
    if Z==1:
        o={(n,l):1. for n in(1,2,3,4) for l in range(n)}
        a,r,w,i=atom.solve(1,o,0,bare=True,rmax=90.);b,r2,w2,j=atom.solve(1,o,1,bare=True,rmax=90.,A=1)
    else:
        o=occ(Z);a,r,w,i=atom.solve(Z,o,0,tol=1e-6);b,r2,w2,j=atom.solve(Z,o,1,tol=1e-6)
    res={}
    def smp(rr,P):
        m=np.argmax(np.abs(P)>1e-3*np.abs(P).max());P=P*np.sign(P[m]);return np.interp(np.log(G),np.log(rr),P)
    s=max(n for n,l in o if l==0)
    for k in o:
        e=[x[1] for x in b[k]];J=[x[0] for x in b[k]]
        rn=float((a[k][0][4]*r*w).sum());rr=[float((x[4]*r2*w2).sum()) for x in b[k]]
        Ps=[smp(r2,x[3]) for x in b[k]];g=[(x[0]+1) for x in b[k]]
        P=sum(q*p for q,p in zip(g,Ps))/sum(g)
        P=P/np.sqrt(np.trapezoid(P*P*G,np.log(G)))
        res['%d%s'%(k[0],'spdf'[k[1]])]=dict(q=o[k],en=a[k][0][1],e=e,j=J,rn=rn,r=rr,P=P.tolist(),**({'Pn':smp(r,a[k][0][3]).tolist()} if k==(s,0) else {}))
    return Z,i,j,res
if __name__=='__main__':
    with Pool(2) as p:
        R={}
        for Z,i,j,res in p.imap_unordered(job,range(118,0,-1)):
            R[Z]=res;print(Z,i,j,flush=True)
            if max(i,j)>=199:print('NOT CONVERGED',Z,flush=True)
            json.dump(R,open('orbitals.json','w'))
