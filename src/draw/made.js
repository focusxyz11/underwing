// Things people make, drawn from their own numbers: a tube cut across, a table, a drone.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/dot(h,h),0.,1.);return length(q-h*t)-mix(r1,r2,t);}float bx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}`;
// a rod or a tube, cut across. P.x = hole ÷ width, P.y = 0 wood, 1 printed in layers, 2 smooth
K.tube = {
  cam: [0.42, 0.72, 9.6],
  src: `float map(vec3 p){float l=length(p.xz),a=atan(p.z,p.x),R=2.2;float w=P.y>1.5?0.:P.y>.5?.045*abs(sin(p.y*11.)):.05*n2(vec2(a*14.,p.y*.5));float rg=P.y>1.5?0.:P.y>.5?.030*abs(fract(l*4.6)-.5)*2.+.02*step(.5,fract(a*20.+l)):.05*smoothstep(.25,.0,abs(fract(length(p.xz-vec2(.35,.2))*2.6+.12*n2(p.xz*2.))-.5));float d=max(l-R+w,max(p.y-.75+rg,-p.y-2.6));if(P.x>.01)d=max(d,R*P.x-l+w*.6);return d*.6;}`,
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
// a bar, cut across. P = [thickness ÷ width, hole ÷ width, the stuff, as in K.tube]
K.bar = {
  cam: [0.42, 0.72, 9.6],
  src:
    cap +
    `float map(vec3 p){vec2 h=vec2(2.3*min(1.,1./P.x),max(.13,2.3*min(1.,P.x)));float w=P.z>1.5?0.:P.z>.5?.045*abs(sin(p.y*11.)):.04*n2(vec2(p.x*5.+p.z*9.,p.y*.5));float rg=P.z>1.5?0.:P.z>.5?.03*abs(fract(p.x*4.6+p.z*2.)-.5)*2.:.05*smoothstep(.25,.0,abs(fract(length(p.xz-vec2(.6,-2.6))*2.2+.12*n2(p.xz*2.))-.5));vec2 q=abs(p.xz)-h;float o=length(max(q,0.))+min(max(q.x,q.y),0.)-.03;float d=max(o+w,max(p.y-.75+rg,-p.y-2.6));if(P.y>.01){vec2 i=abs(p.xz)-h*P.y;d=max(d,-max(i.x,i.y));}return d*.6;}`,
};
// what reaches across. P = [width ÷ length, thickness ÷ length, how big the load looks],
// Q = [how far it sags, how many supports (1 = held at one end), 0 = a board, or how much deeper its ribs are than the board was (it then lies on its holds, so that its end shows), 0 = a shelf, 1 = a bridge]
K.reach = {
  cam: [-0.5, 0.2, 11.2],
  src:
    cap +
    `float map(vec3 p){float G=-2.3,X=clamp((p.x+2.6)/5.2,0.,1.),n=floor(Q.y+.5),m=max(1.,n-1.);bool one=n<1.5;float s=fract(min(X,.9999)*m);float y=one?-Q.x*.5*(3.*X*X-X*X*X):-Q.x*3.2*(s-2.*s*s*s+s*s*s*s);float Y=one?.7:.35;vec3 q=p;q.y-=y+Y;float H=clamp(2.6*P.y,.035,1.1),B=clamp(2.6*P.x,.07,1.7);float d=bx(q,vec3(2.6,H,B))-.012+.005*sin(q.z*18.+2.*n2(q.xz*vec2(.7,3.)));if(Q.z>.5){float per=B*.5,w=max(.035,per*.5/Q.z);float r=abs(mod(q.z+B,per)-per*.5)-w;d=max(d,min(r,H-max(.05,.12*H)-q.y));}d*=.7;float z=P.z;if(one){d=min(d,bx(p-vec3(-2.95,-.2,0.),vec3(.34,2.1,1.9))+.02*n3(p*3.));vec3 e=p-vec3(2.42,Y-Q.x-H,0.);d=min(d,cp(e,vec3(0.),vec3(0.,-.5,0.),.025,.025));float k=clamp((-e.y-.45)/(1.05*z),0.,1.);float c=max(length(e.xz)-mix(.10,.85*z,k),max(-e.y-.45-1.05*z,e.y+.45));c=max(c,-max(length(e.xz)-mix(.02,.78*z,k),-e.y-.5-1.05*z));d=min(d,c*.6);d=min(d,length(e-vec3(0.,-.5-.75*z,0.))-.26*z);return d;}bool br=Q.w>.5;float J=Q.z>.5?-H-.03:H;for(int i=0;i<9;i++){float f=float(i);if(f>m)break;float t=Y-H,x=-2.6+5.2*f/m;bool e=f<.5||f>m-.5;if(e&&br){float u=sign(x);d=min(d,(bx(p-vec3(u*3.3,.5*(G+Y+J)-.04,0.),vec3(.95,.5*(Y+J-G),2.3))-.10+.14*(fb(p.xz*1.7+p.y)-.5))*.75);}else if(e){float u=sign(x);d=min(d,Q.z>.5?bx(p-vec3(u*2.54,.5*(G+Y+J),0.),vec3(.09,.5*(Y+J-G),B*1.02))-.015:bx(p-vec3(u*2.72,.3,0.),vec3(.09,2.35,B*1.02))-.015);}else d=min(d,bx(p-vec3(x,.5*(G+t),0.),vec3(.07,.5*(t-G),B*.7))-.02);}if(br){for(int i=0;i<3;i++){float f=float(i);vec3 a=q-vec3(-1.35+1.3*f+.2*sin(f*4.),H,.25*sin(f*7.)*B);float h=z*(1.35+.12*sin(f*5.));float s2=.5*sin(1.+f*2.);float l=min(cp(a,vec3(-.16*h*s2,.03,.05*h),vec3(0.,.46*h,.04*h),.045*h,.07*h),cp(a,vec3(.16*h*s2,.03,-.05*h),vec3(0.,.46*h,-.04*h),.045*h,.07*h));l=min(l,cp(a,vec3(0.,.5*h,0.),vec3(.01,.78*h,0.),.09*h,.105*h));l=min(l,length(a-vec3(.02,.95*h,0.))-.07*h);l=min(l,cp(a,vec3(0.,.78*h,.12*h),vec3(.1*h*s2,.47*h,.15*h),.035*h,.03*h));l=min(l,cp(a,vec3(0.,.78*h,-.12*h),vec3(-.1*h*s2,.47*h,-.15*h),.035*h,.03*h));d=min(d,l*.8);}return min(d,p.y-G+.05*sin(p.x*3.+2.*sin(p.z*1.4))*sin(p.z*4.));}vec3 a=q-vec3(-1.45,H+.52*z,0.),b=q-vec3(.1,H+.38*z,.05),c=q-vec3(1.5,H+.44*z,0.);a.xz=R(.2)*a.xz;b.xz=R(-.3)*b.xz;float D=max(.22,min(B*.8,.6*z));d=min(d,bx(a,vec3(.5*z,.52*z,D))-.03);d=min(d,bx(b,vec3(.62*z,.38*z,D))-.03);d=min(d,length(vec2(max(length(c.xz)-min(.42*z,D),0.),max(abs(c.y)-.42*z,0.)))-.02);return min(d,p.y-G+.02*fb(p.xz*2.5));}`,
};
