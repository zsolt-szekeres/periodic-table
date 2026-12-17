
import numpy as np
from scipy.linalg import eigh
from scipy.interpolate import BSpline
C=137.035999084
def grid(Z,rmax=60.,n=90,k=7,r0=None):
    r0=r0 or 1e-4/Z
    br=np.concatenate([[0.],np.geomspace(r0,rmax,n)])
    t=np.concatenate([[0.]*(k-1),br,[rmax]*(k-1)])
    x,w=np.polynomial.legendre.leggauss(k+2)
    a,b=br[:-1],br[1:]
    r=((b-a)[:,None]/2*x+(a+b)[:,None]/2).ravel();ww=((b-a)[:,None]/2*w).ravel()
    nb=len(t)-k
    B=np.zeros((nb,len(r)));dB=B.copy()
    for i in range(nb):
        c=np.zeros(nb);c[i]=1;s=BSpline(t,c,k-1);B[i]=s(r);dB[i]=s.derivative()(r)
    return r,ww,B[1:-1],dB[1:-1],t,k
def vxc(n,rel):
    rs=(3/(4*np.pi*np.maximum(n,1e-30)))**(1/3)
    vx=-(3/np.pi)**(1/3)*np.maximum(n,1e-30)**(1/3)
    if rel:
        be=(3*np.pi**2*np.maximum(n,1e-30))**(1/3)/C; mu=np.sqrt(1+be*be)
        S=np.where(be<1e-2,1-be**2*2/3,1.5*np.arcsinh(be)/(be*mu)-.5)
        vx=vx*S
    A,x0,b,c=.0310907,-.10498,3.72744,12.9352
    x=np.sqrt(rs);X=x*x+b*x+c;X0=x0*x0+b*x0+c;Q=np.sqrt(4*c-b*b)
    ec=A*(np.log(x*x/X)+2*b/Q*np.arctan(Q/(2*x+b))-b*x0/X0*(np.log((x-x0)**2/X)+2*(b+2*x0)/Q*np.arctan(Q/(2*x+b))))
    dec=A*(2/x-(2*x+b)/X-4*b/(Q*Q+(2*x+b)**2)-b*x0/X0*(2/(x-x0)-(2*x+b)/X-4*(b+2*x0)/(Q*Q+(2*x+b)**2)))
    return vx+ec-x/6*dec
def solve(Z,occ,rel,bare=False,A=None,point=False,n=90,tol=1e-7,rmax=60.):
    """occ: {(n,l):electrons}. returns {(n,l):[(j2 or None,energy,coef_large,P(r),density)]}, grid"""
    r,w,B,dB,t,k=grid(Z,rmax,n,r0=(1e-6/Z if rel else 1e-3/Z))
    sc=1/np.sqrt((B*B*w).sum(1));B=B*sc[:,None];dB=dB*sc[:,None]
    A=A or 2.5*Z
    R=0 if point else np.sqrt(5/3)*(0.836*A**(1/3)+0.57)*1.8897261e-5
    Vn=-Z/r if R==0 or not rel else np.where(r<R,-Z/(2*R)*(3-(r/R)**2),-Z/r)
    S=(B*w)@B.T; Bo=B/r
    ls=sorted({l for _,l in occ})
    chan=[(l,None) for l in ls] if not rel else [(l,ka) for l in ls for ka in ([-1] if l==0 else [l,-l-1])]
    pre={}
    for l,ka in chan:
        if ka is None: pre[l,ka]=.5*(dB*w)@dB.T+.5*l*(l+1)*(Bo*w)@Bo.T
        else:
            G=dB+ka*Bo; pre[l,ka]=(G,.5*(G*w)@G.T)
    N=sum(occ.values())
    a=.8853/Z**(1/3);x=r/a;phi=1/(1+.02747*x**.5+1.243*x-.1486*x**1.5+.2302*x**2+.007298*x**2.5+.006944*x**3)
    V=Vn if bare else Vn*1.0+(Z/r)*(1-np.maximum(phi,1/Z if N==Z else 1/Z))
    nb=len(B);old=None;hist=[]
    for it in range(1 if bare else 200):
        out={};rho=np.zeros_like(r)
        for l,ka in chan:
            ns=sorted(n_ for n_,l_ in occ if l_==l);top=max(ns)
            if ka is None:
                H=pre[l,ka]+(B*w*V)@B.T
                e,c=eigh(H,S,subset_by_index=[0,top-l-1]);off=0
            else:
                G,T=pre[l,ka];VV=(B*w*V)@B.T;W=(G*w*V)@G.T/(4*C*C)
                H=np.block([[VV,T],[T,W-T]]);O=np.zeros_like(H);O[:nb,:nb]=S;O[nb:,nb:]=T/(2*C*C)
                e,c=eigh(H,O,subset_by_index=[nb,nb+top-l-1])
            for n_ in ns:
                i=n_-l-1;q=occ[n_,l]
                P=c[:nb,i]@B;d=P*P;Qs=None
                if ka is not None:
                    Qs=(c[nb:,i]@G)/(2*C);d=d+Qs*Qs
                    j2=2*abs(ka)-1;q=q*(j2+1)/(4*l+2)
                else:j2=None
                rho+=q*d
                out.setdefault((n_,l),[]).append((j2,float(e[i]),c[:nb,i],P,d))
        if bare:break
        ev=np.array([s[1] for v in out.values() for s in v])
        Ve=np.zeros_like(r)
        cum=np.cumsum(rho*w)-.5*rho*w   # enclosed charge at the points, refined below
        # accurate Hartree potential by solving the Poisson equation in the spline basis
        M=(dB*w)@dB.T;rhs=(B*w)@(rho/r)-0
        qtot=(rho*w).sum();u0=qtot*r/rmax
        u=np.linalg.solve(M,rhs)@B+u0
        Vnew=Vn+u/r+vxc(rho/(4*np.pi*r*r),rel)
        # Pulay/Anderson mixing
        F=Vnew-V;hist.append((V.copy(),F.copy()));hist=hist[-6:]
        m=len(hist);Wt=w*r
        if m>1:
            dF=np.array([hist[i+1][1]-hist[i][1] for i in range(m-1)]);dV=np.array([hist[i+1][0]-hist[i][0] for i in range(m-1)])
            g=np.linalg.lstsq((dF*Wt)@dF.T,(dF*Wt)@F,rcond=1e-12)[0]
            V=V+.35*F-g@(dV+.35*dF)
        else:V=V+.3*F
        if old is not None and np.abs(ev-old).max()<tol:break
        old=ev
    return out,r,w,it
