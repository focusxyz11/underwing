// Things people make, drawn from their own numbers: a tube cut across, a table, a drone.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/dot(h,h),0.,1.);return length(q-h*t)-mix(r1,r2,t);}float bx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}`;
// a rod or a tube, cut across. P.x = hole ÷ width, P.y = 1 printed in layers, 0 wood
K.tube = {
  cam: [0.42, 0.72, 9.6],
  src: `float map(vec3 p){float l=length(p.xz),a=atan(p.z,p.x),R=2.2;float w=P.y>.5?.045*abs(sin(p.y*11.)):.05*n2(vec2(a*14.,p.y*.5));float rg=P.y>.5?.030*abs(fract(l*4.6)-.5)*2.+.02*step(.5,fract(a*20.+l)):.05*smoothstep(.25,.0,abs(fract(length(p.xz-vec2(.35,.2))*2.6+.12*n2(p.xz*2.))-.5));float d=max(l-R+w,max(p.y-.75+rg,-p.y-2.6));if(P.x>.01)d=max(d,R*P.x-l+w*.6);return d*.6;}`,
};
// one leg under its load. P = [width ÷ length, hole ÷ width], Q.x = how far it has folded
K.strut = {
  cam: [-0.3, 0.12, 11],
  src:
    cap +
    `float map(vec3 p){float G=-2.9,L=4.7,r=max(.03,.5*P.x*L);float s=clamp((p.y-G)/L,0.,1.);vec3 q=p;float k=Q.x*1.5;q.x-=k*sin(1.5708*s)-k*.5;float drop=Q.x*Q.x*.5;float d=max(length(q.xz)-r+.02*r*sin(atan(q.z,q.x)*9.+q.y*3.),max(G-p.y,p.y-G-L+drop));vec3 t=p-vec3(k*.5,G+L-drop+.16,0.);d=min(d*.75,bx(t,vec3(1.75,.14,.95))-.03);vec3 b=t-vec3(0.,.52,0.);b.xz=R(.35)*b.xz;d=min(d,bx(b,vec3(.55,.34,.42))-.08+.05*(n3(b*4.)-.5));return min(d,p.y-G+.02*fb(p.xz*2.5));}`,
};
// a table. P = [leg width ÷ leg length, how many legs, how big the load looks], Q.x = how far it has folded
K.table = {
  cam: [-0.5, 0.26, 11.4],
  src:
    cap +
    `float map(vec3 p){float G=-2.2,L=2.9,r=max(.025,.5*P.x*L);float s=clamp((p.y-G)/L,0.,1.);float k=Q.x*1.9,drop=Q.x*Q.x*.9;float n=floor(P.y+.5);vec3 q=p;q.x-=k*sin(1.5708*s);float d=9.;for(int i=0;i<16;i++){float f=float(i);if(f>=n)break;float a=(f+.5)/n*6.28318;vec2 c=vec2(cos(a),sin(a));c/=max(abs(c.x),abs(c.y));c*=vec2(2.35,1.35);float l=max(length(q.xz-c)-r,max(G-p.y,p.y-G-L+drop));d=min(d,l);}d*=mix(.9,.6,step(.01,Q.x));vec3 t=p-vec3(k,G+L-drop+.12,0.);d=min(d,bx(t,vec3(2.65,.10,1.62))-.03+.006*sin(t.z*16.+2.*n2(t.xz*vec2(.6,3.))));float z=P.z;vec3 b=t-vec3(-.5,.10+z*.62,.1);b.xz=R(.4)*b.xz;d=min(d,bx(b,vec3(z*.9,z*.55,z*.75))-.07+.07*z*(n3(b*2.6/max(.3,z))-.5));return min(d,p.y-G+.02*fb(p.xz*2.5));}`,
};
// a drone. P = [how many rotors, rotor half width, half width of the body], Q = [tilt, 1 = ground under it]
K.quad = {
  cam: [-0.4, 0.5, 11],
  src:
    cap +
    `float map(vec3 p){float n=floor(P.x+.5),r=P.y,b=P.z;float A=max(r*1.08/sin(3.14159/n),b*1.2+r*.35);vec3 o=p;p.xy=R(Q.x)*p.xy;float a=atan(p.z,p.x)-.7854;float st=6.28318/n;float id=floor(a/st+.5);float t=id*st+.7854;vec3 q=vec3(cos(t)*p.x+sin(t)*p.z,p.y,cos(t)*p.z-sin(t)*p.x);float d=(length(max(abs(p*vec3(1.,1.35,1.))-vec3(b*.95,b*.38,b*.52),0.))-.12*b-.02)*.8;d=min(d,length(p-vec3(b*1.0,-.28*b,0.))-.20*b);d=min(d,cp(q,vec3(b*.45,0.,0.),vec3(A,.05,0.),.045+.06*b,.035+.04*b));float m=max(length(q.xz-vec2(A,0.))-(.05+.07*r),abs(q.y-.10)-(.10+.04*r));d=min(d,m);vec3 w=q-vec3(A,.22+.05*r,0.);w.xz=R(.6+id*1.3)*w.xz;float x=abs(w.x)/r;float c=r*(.105-.055*x)*smoothstep(0.,.12,x);float bl=max(max(abs(w.y+.5*w.z*sign(w.x)*.35)-.012-.004*r,abs(w.z)-c),abs(w.x)-r);d=min(d,bl*.7);float ring=length(vec2(length(w.xz)-r,w.y))-.012;d=min(d,ring);d=min(d,cp(vec3(p.x,p.y,abs(p.z)),vec3(-.2*b,-.3*b,.5*b),vec3(-.2*b,-.85*b,.75*b),.03+.02*b,.03+.02*b));return Q.y>.5?min(d*.8,o.y+2.6+.02*fb(o.xz*2.)):d*.8;}`,
};
