// Insects, each kind by its own build: bees, flies, dragonflies, mantises, beetles, and those that jump. The head is to the left.
// How long, wide and winged each is comes from src/insects.js,
// the outline and the veins of a wing from src/shape.js; the blueprint has them from there too (src/plan/insects.js).
import { K } from './sem.js';
import { WINGS, VEINS } from '../shape.js';
const base = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/max(1e-6,dot(h,h)),0.,1.);return length(q-h*t)-mix(r1,r2,t);}
float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.55,min(1.,k));}
float ra(float u){return smoothstep(.14,.03,abs(fract(u)-.5));}
// a leg from its root A: thigh up and out, shin down to the ground, foot along it. u says which way
float leg(vec3 l,vec3 A,vec2 u,float L,float up,float gy,float r){vec3 B=A+vec3(u.x*L*.34,up,u.y*L*.34),C=A+vec3(u.x*L*.72,0.,u.y*L*.72);C.y=gy;vec3 D=C+vec3(u.x*L*.26,-.01,u.y*L*.26);float d=smin(cp(l,A,A+(B-A)*.5,r*.9,r*1.5),cp(l,A+(B-A)*.5,B,r*1.5,r*.8),r*.4);d=min(d,cp(l,B,C,r*.85,r*.62));float t=clamp(dot(l-C,D-C)/dot(D-C,D-C),0.,1.);return min(d,cp(l,C,D,r*.5,r*.32)-r*.12*step(.35,fract(t*4.6)));}
`,
  f = x => (Number.isInteger(x) ? x + '.' : String(x)),
  // one line for each sort of wing, from the rows in src/shape.js
  sorts = g => WINGS.map((k, i) => (i < WINGS.length - 1 ? `ty<${i}.5?${g(k)}:` : g(k))).join(''),
  V = i => VEINS[i].map(v => `V(${v.map(f).join()})`).join(''),
  // a wing lies flat: x out from its root, z back from its front edge. ty: 0 and 1 a bee's front and hind wing, 2 a fly's, 3 and 4 a dragonfly's
  wing = `float wd(float t,float ty){float u=max(0.,t);return ${sorts(k => `${f(k.m)}*pow(u,${f(k.p)})*pow(max(0.,1.-pow(u,${f(k.q)})),${f(k.r)})*(${f(k.c[0])}+(${f(k.c[1])})*u)`)};}
float ld(float t,float ty){float u=clamp(t,0.,1.);return ${sorts(k => `${f(k.b)}*sin(3.1416*u)-${f(k.tip)}*(1.-pow(max(0.,1.-pow(u,${f(k.n)})),.5))`)};}
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,h=b-a;return length(q-h*clamp(dot(q,h)/dot(h,h),0.,1.));}
#define V(a,b,c,d) m=min(m,sg(p,vec2(a,b)*k,vec2(c,d)*k));
float vein(float t,float c,float L,float W,float ty){vec2 k=vec2(L,W*.8),p=vec2(t,c)*k;float m=9.;
 if(ty<.5){${V(0)}}else if(ty<1.5){${V(1)}}else if(ty<2.5){${V(2)}}
 else{${V(3)}float n=smoothstep(.11,.03,abs(fract(c*4.4+.7*t)-.5))*step(.2,c);n=max(n,smoothstep(.09,.02,abs(fract(t*(c<.24?11.:12.)+.5*floor(c*4.4+.7*t))-.5)));float st=step(abs(t-.88),.036)*step(c,.11);return max(max(smoothstep(.018,.006,m),n*.34),st*1.6);}
 return smoothstep(.030,.010,m);}
#undef V
float wing(vec3 v,float L,float W,float ty){float t=clamp(v.x/L,0.,1.),w=max(.001,W*wd(t,ty)),z=v.z+W*ld(t,ty);float d=max(max(-z,z-w)*.75,max(-v.x,v.x-L));if(d>.25||abs(v.y)>.3)return max(d,abs(v.y)-.03)*.8;float c=clamp(z/w,0.,1.);float m=vein(t,c,L,W,ty);float ed=smoothstep(.045,.02,z)*step(t,.93);return max(d,abs(v.y-.05*W*sin(3.1416*c)*(1.-t))-.013-.020*max(m,ed))*.8;}
`;
// P=[half length, half width of the chest, half its height, how slender the tail is] Q=[legs, feelers, front wing: length, width] X=[hind wing: length, width; half width of the head, -]
K.bee = {
  cam: [-0.78, 0.78, 11],
  src: `${base}${wing}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,L=Q.x,gy=-h*1.1-.16*L;p.y-=.10*L;p.x-=.04*a;vec3 l=vec3(p.xy,abs(p.z));float lr=.085*w+.018;
 // chest, all fur
 vec3 q=p-vec3(-.30*a,.08*h,0.);float d=el(q,vec3(.30*a,h,w));d-=.05*w*(n2(vec2(atan(q.z,q.y)*9.,q.x/a*13.))-.35);
 // tail in rings, with a point
 float t=clamp((p.x-.02*a)/(.96*a),0.,1.);float yc=.04*h-.42*h*t*t;float r=pow(max(0.,sin(3.1416*pow(t*.97+.012,.72))),.62);vec2 yz=vec2((p.y-yc)/(h*.94),p.z/(w*.96));float k=length(yz);float e=max((k-r)*min(h,w)*.75,max(.02*a-p.x,p.x-.98*a));e-=.05*w*smoothstep(.0,.8,fract(t*6.))*step(.06,t);e+=.030*w*(n2(vec2(atan(p.z,p.y)*16.,p.x/a*24.))-.5)*step(fract(t*6.),.35);d=min(d,e);d=min(d,cp(p,vec3(-.08*a,.02*h,0.),vec3(.08*a,.03*h,0.),.20*w,.26*w));
 // head: wide, flat in front, an eye down each side
 vec3 c=p-vec3(-.74*a,-.10*h,0.);c.xy=R(-.22)*c.xy;float hw=tint.z;float he=el(c,vec3(.15*a,.80*h,hw*.90));he-=.02*w*(n3(c/w*11.)-.5);he=smin(he,cp(c,vec3(-.05*a,-.55*h,0.),vec3(-.07*a,-1.02*h,0.),.24*hw,.13*hw),.1*hw);vec3 ey=vec3(c.x+.015*a,c.y-.06*h,abs(c.z)-.80*hw);he=min(he,el(ey,vec3(.12*a,.60*h,.26*hw)));d=min(d,he);
 vec3 A=vec3(-.88*a,.05*h,.20*hw),B=A+vec3(-.16*Q.y,.30*Q.y,.22*Q.y),C=B+vec3(-.52*Q.y,-.10*Q.y,.18*Q.y);d=min(d,cp(l,A,B,lr*.40,lr*.40));d=min(d,cp(l,B,C,lr*.50,lr*.46)-.006*step(.5,fract(length(l-B)*11./Q.y)));
 // legs; the last pair carries baskets
 d=min(d,leg(l,vec3(-.52*a,-.55*h,.35*w),normalize(vec2(-1.7,1.)),L*.78,.16*L,gy,lr));d=min(d,leg(l,vec3(-.32*a,-.60*h,.45*w),normalize(vec2(.30,1.)),L*.80,.18*L,gy,lr));vec3 A3=vec3(-.12*a,-.55*h,.45*w);vec2 u=normalize(vec2(.85,1.));d=min(d,leg(l,A3,u,L,.22*L,gy,lr));vec3 B3=A3+vec3(u.x*L*.34,.22*L,u.y*L*.34),C3=A3+vec3(u.x*L*.72,0.,u.y*L*.72);C3.y=gy;d=min(d,cp(l,mix(B3,C3,.12),mix(B3,C3,.86),lr*.9,lr*2.6));
 // wings, half open
 vec3 v=l-vec3(-.36*a,.72*h,.52*w);v.xy=R(.10)*v.xy;float an=.62;vec3 f=vec3(v.x*sin(an)+v.z*cos(an),v.y-.06*Q.z*0.,v.x*cos(an)-v.z*sin(an));d=min(d,wing(f,Q.z,Q.w,0.));
 v=l-vec3(-.20*a,.60*h,.50*w);an=.98;f=vec3(v.x*sin(an)+v.z*cos(an),v.y,v.x*cos(an)-v.z*sin(an));d=min(d,wing(f,tint.x,tint.y,1.));
 return d*.62;}`,
};
// X=[bristles, the last shin, half width of the head, how much of the head is eye]
K.fly = {
  cam: [-0.78, 0.72, 11],
  src: `${base}${wing}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,s=P.w,L=Q.x,gy=-h*1.15-.14*L;p.y-=.10*L;vec3 l=vec3(p.xy,abs(p.z));float lr=.075*w+.018;
 // chest with its seam and the small shield behind it
 float cx=mix(-.30,-.42,s)*a,cl=mix(.36,.30,s)*a;vec3 q=p-vec3(cx,.10*h,0.);float d=el(q,vec3(cl,h,w));d+=.020*w*smoothstep(.05,.0,abs(q.x-.02*a)/a)*step(0.,q.y)+.012*w*ra(p.z/w*2.2)*step(.3*h,q.y);d=smin(d,el(p-vec3(cx+cl*.95,.42*h,0.),vec3(.12*a,.32*h,.48*w)),.03*a);
 // tail
 float x0=cx+cl*.75,x1=a;float t=clamp((p.x-x0)/(x1-x0),0.,1.);float r=mix(pow(max(0.,sin(3.1416*pow(t*.96+.015,.70))),.6),(1.-.72*t)*smoothstep(-.02,.05,t)*smoothstep(1.03,.96,t),s);float yc=-.10*h*t-.35*h*t*t*(1.-s);float k=length(vec2((p.y-yc)/(h*mix(.86,.62,s)),p.z/(w*mix(1.02,.72,s))));float e=max((k-r)*min(h,w)*mix(.8,.6,s),max(x0-p.x,p.x-x1));e-=.045*w*smoothstep(.1,.9,fract(t*mix(4.4,7.,s)));d=min(d,e);
 // head: two great eyes, a face between them
 float hw=tint.z;vec3 c=p-vec3(cx-cl-.16*a*mix(1.,.8,s),-.02*h,0.);float he=el(c,vec3(.15*a,.72*h,hw*.55));vec3 ey=vec3(c.x+.01*a,c.y-.08*h,abs(c.z)-hw*mix(.62,.50,tint.w));vec3 er=vec3(.17*a,mix(.62,.80,tint.w)*h,hw*mix(.40,.52,tint.w));float eg=el(ey,er);if(eg<.12){vec2 g=vec2(atan(ey.y,ey.z),ey.x/er.x*1.4)*7.;eg-=.012*w*(1.-smoothstep(.2,.5,length(fract(g+vec2(0.,.5*mod(floor(g.x),2.)))-.5)));}he=min(he,eg);he=smin(he,cp(c,vec3(-.06*a,-.45*h,0.),vec3(-.12*a,-.95*h-.2*h*s,0.),.16*hw,mix(.18,.07,s)*hw),.05*hw);d=min(d,he);
 vec3 A=vec3(c.x+.15*a,c.y-.08*h,abs(c.z)-.10*hw);d=min(d,cp(A,vec3(0.),vec3(-.06*a,-.14*h,.02*hw),.05*hw,.075*hw));d=min(d,cp(A,vec3(-.05*a,-.06*h,.02*hw),vec3(-.05*a-.45*Q.y,.25*Q.y,.35*Q.y),.016,.007));
 // bristles on the back
 if(tint.x>.01&&d<.35){for(int i=0;i<4;i++){float f=float(i);vec3 b=vec3(cx+(f-1.2)*.17*a,(.98-.10*abs(f-1.2))*h,.34*w);d=min(d,cp(l,b,b+vec3(.13*a,.26*h,.05*w)*tint.x,.014,.004));vec3 b2=vec3(x0+(.30+.17*f)*(x1-x0),.62*h*(1.-.16*f)-.1*h,.45*w*(1.-.12*f));d=min(d,cp(l,b2,b2+vec3(.14*a,.17*h,.08*w)*tint.x,.012,.004));}}
 d=min(d,leg(l,vec3(cx-.55*cl,-.55*h,.40*w),normalize(vec2(-1.7,1.)),L*.84,.18*L,gy,lr*(1.+.5*s)));d=min(d,leg(l,vec3(cx,-.62*h,.50*w),normalize(vec2(.30,1.)),L*.92,.22*L,gy,lr*(1.+.4*s)));d=min(d,leg(l,vec3(cx+.55*cl,-.55*h,.45*w),normalize(vec2(.95,1.)),L*1.04,.24*L,gy,lr*(1.+.4*s)));
 // the one pair of wings, and the knobs where the other pair was
 vec3 v=l-vec3(cx-.05*cl,.66*h,.62*w);v.xy=R(.06)*v.xy;float an=mix(.98,1.22,s);vec3 f=vec3(v.x*sin(an)+v.z*cos(an),v.y,v.x*cos(an)-v.z*sin(an));f.z=-f.z;f.z=-f.z;d=min(d,wing(f,Q.z,Q.w,2.));
 vec3 hb=vec3(cx+.72*cl,.20*h,.72*w);d=min(d,cp(l,hb,hb+vec3(.08*a,.05*h,.22*w),.014,.012));d=min(d,length(l-hb-vec3(.09*a,.05*h,.25*w))-.07*w);
 return d*.62;}`,
};
// P=[half length, half width of the chest, half its height, how thick the tail is] X=[hind wing: length, width; half width of the head, -]
K.dragon = {
  cam: [-0.62, 0.98, 11],
  src: `${base}${wing}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,L=Q.x,gy=-h*1.2-.20*L;vec3 l=vec3(p.xy,abs(p.z));float lr=.07*w+.012;
 vec3 q=p-vec3(-.56*a,0.,0.);q.xy=R(-.25)*q.xy;float d=el(q,vec3(.23*a,h,w));d+=.025*w*ra((q.x+.35*q.y)/w*1.3)*step(abs(q.y),.8*h);
 // tail of ten rings, a little waisted
 float t=clamp((p.x+.42*a)/(1.40*a),0.,1.);float r=w*P.w*(1.-.34*smoothstep(.0,.26,t)*(1.-smoothstep(.30,.72,t))-.28*smoothstep(.80,1.,t));float e=max((length(vec2((p.y-.12*h+.10*h*t)*1.12,p.z))-r)*.85,max(-.42*a-p.x,p.x-.98*a));e+=.05*r*smoothstep(.42,.5,abs(fract(t*9.)-.5))+.03*r*smoothstep(.10,.0,abs(p.z)/r)*step(0.,p.y);d=smin(d,e,.10*w);d=min(d,cp(l,vec3(.96*a,.02*h,.25*r),vec3(1.05*a,.03*h,.45*r),.16*r,.05*r));
 // head: nearly all eye
 float hw=tint.z;vec3 c=p-vec3(-.86*a,.02*h,0.);float he=el(c+vec3(.05*hw,.30*hw,0.),vec3(.42*hw,.42*hw,.50*hw));vec3 ey=vec3(c.x,c.y-.10*hw,abs(c.z)-.47*hw);ey.xz=R(-.35)*ey.xz;float eg=el(ey,vec3(.52*hw,.50*hw,.50*hw));if(eg<.1){vec2 g=vec2(atan(ey.y,ey.z),atan(ey.x,ey.y+.2))*5.5;eg-=.02*hw*(1.-smoothstep(.2,.5,length(fract(g+vec2(0.,.5*mod(floor(g.x),2.)))-.5)));}he=min(he,eg);d=min(d,he);d=min(d,cp(l,vec3(-.86*a-.42*hw,.05*hw,.12*hw),vec3(-.86*a-.42*hw-Q.y,.25*hw+Q.y*.4,.35*hw),.012,.005));
 // legs held forward like a basket
 d=min(d,leg(l,vec3(-.70*a,-.7*h,.35*w),normalize(vec2(-1.1,.8)),L*.75,.05*L,gy,lr));d=min(d,leg(l,vec3(-.64*a,-.75*h,.40*w),normalize(vec2(-.5,1.)),L*.90,.08*L,gy,lr));d=min(d,leg(l,vec3(-.56*a,-.75*h,.42*w),normalize(vec2(.35,1.)),L,.10*L,gy,lr));
 vec3 v=l-vec3(-.64*a,.86*h,.30*w);float an=-.20;vec3 f=vec3(v.x*sin(an)+v.z*cos(an),v.y-.04*v.z,v.x*cos(an)-v.z*sin(an));d=min(d,wing(f,Q.z,Q.w,3.));
 v=l-vec3(-.44*a,.80*h,.30*w);an=.16;f=vec3(v.x*sin(an)+v.z*cos(an),v.y-.03*v.z,v.x*cos(an)-v.z*sin(an));d=min(d,wing(f,tint.x,tint.y,4.));
 return d*.62;}`,
};
// P=[half length, half width of the tail, half its height, length of the neck shield] Q=[last leg, feelers, wing, its width] X=[half width of the neck shield, arm, half width of the head, -]
K.mantis = {
  cam: [-0.66, 0.24, 11],
  src: `${base}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,pl=P.w,L=Q.x,pw=tint.x,ar=tint.y,hw=tint.z;p.x+=.12*a;p.y+=.02*a;vec3 l=vec3(p.xy,abs(p.z));float lr=.022*a;
 // it stands with the neck shield raised
 vec3 N=vec3(-1.*a+pl*.86+.10*a,.0,0.);float up=.62;vec3 dr=vec3(-cos(up),sin(up),0.),T=N+dr*pl;float gy=-.52*L;
 float d=el(p-vec3(N.x+.52*(a-N.x),-.04*a,0.),vec3((a-N.x)*.56,h,w));d+=.025*w*smoothstep(.40,.5,abs(fract((p.x-N.x)/(a-N.x)*6.)-.5))*step(p.y,.4*h);
 vec3 q=p-N;vec2 u=vec2(dot(q,dr),dot(q,vec3(sin(up),cos(up),0.)));float t=clamp(u.x/pl,0.,1.);float wd=pw*(.62+.38*smoothstep(.45,.72,t)*(1.-.55*smoothstep(.82,1.,t)));float e=max(length(vec2(u.y/(pw*.62),q.z/wd))-1.,-9.)*pw*.5;e=max(e,max(-u.x-.06*pl,u.x-pl));e-=.05*pw*smoothstep(.14,.0,abs(q.z)/pw)*step(0.,u.y);e-=.03*pw*step(.55,fract(t*26.))*step(.8*wd,abs(q.z));d=smin(d,e,.03*a);
 // wings folded over the back
 vec3 v=p-vec3(N.x-.02*a,h*.62+.012*a,0.);v.xy=R(-.045)*v.xy;float s=clamp(v.x/Q.z,0.,1.);float ww=Q.w*pow(max(0.,sin(3.1416*pow(s*.94+.04,.62))),.55);float roof=v.y+.55*v.z*v.z/max(.01,Q.w);float wg=max(max(abs(v.z)-ww,abs(roof)-.022*a),max(-v.x,v.x-Q.z))*.6;float m=ra((abs(v.z)/max(.02,ww))*3.+s*.8);wg-=.005*a*m*step(.03,s)*step(abs(roof),.05*a);wg-=.012*a*smoothstep(.10,.02,abs(v.z-.12*ww+.25*ww*s)/ww)*step(0.,roof);d=min(d,wg);
 // head: a triangle with an eye at each corner; it can turn
 vec3 c=p-T-vec3(-.10*hw,.30*hw,0.);c.xz=R(-.75)*c.xz;float az=abs(c.z);float he=el(c,vec3(.36*hw,.46*hw,.72*hw));he=smin(he,cp(c,vec3(-.05*hw,-.1*hw,0.),vec3(-.16*hw,-.92*hw,0.),.34*hw,.13*hw),.12*hw);vec3 ey=vec3(c.x+.02*hw,c.y-.16*hw,az-.72*hw);ey.yz=R(-.45)*ey.yz;he=min(he,el(ey,vec3(.40*hw,.52*hw,.30*hw)));d=min(d,he);vec3 k=vec3(c.xy,az),A=vec3(-.30*hw,.30*hw,.14*hw),B=A+vec3(-.45*Q.y,.62*Q.y,.18*Q.y);d=min(d,cp(k,A,B,.012*a,.007*a));d=min(d,cp(k,B,B+vec3(-.45*Q.y,.10*Q.y,.12*Q.y),.007*a,.004*a));
 // the arms: folded like a pocket knife, with teeth
 vec3 S=N+dr*pl*.74+vec3(-.02*a,-.35*pw,.45*pw),E=S+vec3(-.20*ar,-.17*ar,.05*ar),F=E+vec3(-.16*ar,.30*ar,.03*ar),G=F+vec3(-.045*ar,-.205*ar,-.015*ar);d=min(d,cp(l,S,E,.030*a,.024*a)-.004*a*step(.6,fract(length(l-S)/ar*28.)));float ft=clamp(dot(l-E,F-E)/dot(F-E,F-E),0.,1.);d=min(d,length(l-mix(E,F,ft))-.044*a*pow(max(.02,sin(3.1416*(ft*.86+.10))),.55));d=min(d,cp(l,F,G,.020*a,.009*a));for(int i=0;i<5;i++){float f=(float(i)+1.4)/7.;vec3 b=mix(E,F,f)+vec3(-.030*a,-.012*a,0.);d=min(d,cp(l,b,b+vec3(-.030*a,-.020*a,0.),.007*a,.002*a));vec3 g=mix(F,G,f)+vec3(.010*a,0.,0.);d=min(d,cp(l,g,g+vec3(.022*a,-.012*a,0.),.005*a,.002*a));}d=min(d,cp(l,G,G+vec3(.10*ar,-.055*ar,.01*ar),.007*a,.004*a));
 d=min(d,leg(l,N+vec3(.04*a,-.3*h,.35*w),normalize(vec2(-1.2,1.)),L*.84,.20*L,gy,lr));d=min(d,leg(l,N+vec3(.16*a,-.4*h,.40*w),normalize(vec2(.75,1.)),L,.26*L,gy,lr));
 d=min(d,cp(l,vec3(.96*a,-.02*a,.10*w),vec3(1.09*a,.01*a,.45*w),.020*a,.006*a));return d*.60;}`,
};
// P=[half length, half width, half height, kind: 0 darkling, 1 ground beetle, 2 longhorn, 3 scarab, 4 weevil] Q=[legs, feelers, snout or horn, half width of the head] X=[neck shield: length, half width; first leg ÷ last, -]
K.beetle = {
  cam: [-0.72, 0.7, 11],
  src: `${base}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,k=floor(P.w+.5),L=Q.x,pl=tint.x,pw=tint.y,hw=Q.w,gy=-h*1.02-.14*L;p.y-=.10*L;vec3 l=vec3(p.xy,abs(p.z));float R0=min(w,h),lr=.075*R0+.022,sc=k==3.?1.:0.;
 float hl=k==4.?.13*a:k==1.?.24*a:.17*a,x0=-a+hl+pl,x1=a;
 // wing cases: a dome with a seam and rows cut into it
 float el2=(x1-x0)*.5,xm=(x0+x1)*.5;vec3 q=p-vec3(xm,-.05*h,0.);float n=k==2.?4.5:k==3.?2.7:k==4.?2.6:2.35;float f=pow(pow(abs(q.x)/(el2*1.02),n)+pow(abs(q.z)/w,2.2),1./2.2);float top=(1.-.16*pow(abs(q.x)/el2,2.));float g=length(vec2(max(0.,f),0.));float dy=q.y>0.?q.y/(h*top):q.y/(h*.55);float u=pow(pow(max(f,0.),2.4)+pow(abs(dy),2.),1./2.2);float d=(u-1.)*R0*max(.55,min(1.,u));
 float on=step(0.,q.y);float sm=smoothstep(.045,.012,abs(p.z)/w);float row=k==1.||k==4.?1.:k==2.?.25:k==3.?.55:.45;d+=on*(.045*R0*sm+.030*R0*row*ra(p.z/w*5.2+.5)*smoothstep(1.02,.9,f));if(k==4.)d-=on*.022*R0*ra(p.x/a*13.+.5*floor(p.z/w*5.2))*(1.-ra(p.z/w*5.2+.5));if(k==2.)d-=.016*R0*(n2(vec2(p.x/a*30.,p.z/a*30.))-.5);if(k==0.)d-=on*.014*R0*(n2(vec2(p.x/a*22.,p.z/a*22.))-.5);
 // the small triangle at the root of the seam
 d=min(d,max(el(p-vec3(x0+.05*a,h*.72,0.),vec3(.11*a,.24*h,.16*w)),x0-p.x));
 // neck shield
 float sq=k==1.?.30:0.;vec3 b=p-vec3(-a+hl+pl*.5,-.04*h,0.);float bx=b.x/(pl*.5);float bw=pw*(k==1.?(1.-.20*bx-.22*bx*bx):k==3.?(1.+.10*bx-.28*bx*bx*step(bx,0.)-.06*bx*bx):k==4.?(1.+.22*bx-.12*bx*bx):(1.+.06*bx-.16*bx*bx));float bh=h*(k==1.?.66:k==3.?.92:.80);float by=length(vec2((b.y)/(bh*(1.-.10*bx*bx)),b.z/bw));float e=max((by-1.)*min(bh,pw)*.7,abs(b.x)-pl*.5);e-=.02*R0;if(k==2.)e=smin(e,cp(vec3(b.xy,abs(b.z)),vec3(0.,0.,.8*pw),vec3(.03*a,.05*h,1.30*pw),.20*pw,.02*pw),.08*pw);if(k==1.)e+=.03*R0*smoothstep(.06,.0,abs(b.z)/pw)*step(0.,b.y);d=min(d,e);
 // head
 vec3 c=p-vec3(-a+hl*.52,-.10*h,0.);float he;if(k==3.){he=el(c,vec3(hl*.85,h*.36,hw));he=min(he,max(el(c+vec3(hl*.35,.04*h,0.),vec3(hl*.95,h*.13,hw*1.05)),-9.)+.03*hw*ra(atan(c.z,-c.x)*3.));}else he=el(c,vec3(hl*.80,h*(k==1.?.50:.46),hw));
 if(k==1.)he=smin(he,cp(vec3(c.xy,abs(c.z)),vec3(-.35*hl,-.08*h,.42*hw),vec3(-1.02*hl,-.12*h,.08*hw),.20*hw,.05*hw),.06*hw);
 if(k==2.)he=smin(he,cp(vec3(c.xy,abs(c.z)),vec3(-.3*hl,-.2*h,.25*hw),vec3(-.62*hl,-.62*h,.14*hw),.24*hw,.12*hw),.10*hw);
 float eyz=k==1.?.92:k==3.?.82:.84;he=min(he,length(vec3(c.x+(k==4.?-.05:.02)*hl,(c.y-.10*h)*.8,abs(c.z)-eyz*hw))-(k==1.?.30:.21)*hw);d=smin(d,he,.012*a);
 vec3 lc=vec3(c.xy,abs(c.z));float F=Q.y;
 if(k==4.){vec3 S=vec3(-hl*.5-Q.z*.52,-.40*Q.z,0.),S2=vec3(-hl*.5-Q.z*.80,-.92*Q.z,0.);d=min(d,smin(cp(c,vec3(-hl*.4,0.,0.),S,.42*hw,.26*hw),cp(c,S,S2,.26*hw,.24*hw),.10*hw));vec3 A=S+vec3(0.,.05*hw,.24*hw),B=A+vec3(.20*F,.18*F,.42*F),C=B+vec3(-.40*F,.10*F,.22*F);d=min(d,cp(lc,A,B,lr*.40,lr*.45));d=min(d,cp(lc,B,C,lr*.36,lr*.36));d=min(d,el(lc-C-vec3(-.06*F,.01*F,.03*F),vec3(.12*F,.055*F,.055*F)));}
 else if(k==3.){vec3 A=vec3(-.25*hl,-.05*h,.90*hw),B=A+vec3(-.30*F,.10*F,.42*F),C=B+vec3(-.22*F,.02*F,.10*F);d=min(d,cp(lc,A,B,lr*.38,lr*.34));for(int i=0;i<3;i++){float f2=float(i)-1.;d=min(d,cp(lc,B,C+vec3(0.,f2*.10*F,f2*.05*F),lr*.35,lr*.50));}if(Q.z>.01)d=min(d,smin(cp(c,vec3(-.3*hl,.1*h,0.),vec3(-.45*hl-.4*Q.z,.1*h+.62*Q.z,0.),.30*hw,.16*hw),cp(c,vec3(-.45*hl-.4*Q.z,.1*h+.62*Q.z,0.),vec3(.0,.1*h+1.*Q.z,0.),.16*hw,.05*hw),.06*hw));}
 else{vec3 A=vec3(-.42*hl,.08*h,.55*hw),B=A+(k==2.?vec3(-.13*F,.11*F,.12*F):vec3(-.34*F,.12*F,.26*F)),C=B+(k==2.?vec3(-.02*F,.05*F,.17*F):vec3(-.18*F,-.10*F,.42*F)),D=C+vec3(.17*F,-.01*F,.19*F),E=D+vec3(.30*F,-.06*F,.08*F);float th=k==2.?1.05:.62;float nk=k==2.?10.:k==1.?14.:13.;float sgm=.10*lr*step(.24,fract(length(lc-A)*nk/F));d=min(d,cp(lc,A,B,lr*th,lr*.75*th)-sgm);d=min(d,cp(lc,B,C,lr*.75*th,lr*.55*th)-sgm);if(k==2.){d=min(d,cp(lc,C,D,lr*.55*th,lr*.42)-sgm);d=min(d,cp(lc,D,E,lr*.42,lr*.22)-sgm);}}
 // legs
 float rt=tint.z;float up=(k==0.||k==1.?.24:.16)*L;vec3 A1=vec3(-a+hl+.55*pl,-.55*h,.58*pw),A2=vec3(x0+.10*a,-.55*h,.62*w),A3=vec3(x0+.52*a,-.50*h,.62*w);vec2 u1=normalize(vec2(-1.7,1.));d=min(d,leg(l,A1,u1,L*rt,up*rt,gy,lr*(1.+.5*sc)));d=min(d,leg(l,A2,normalize(vec2(.34,1.)),L*mix(rt,1.,.42),up*.9,gy,lr*(1.+.2*sc)));d=min(d,leg(l,A3,normalize(vec2(1.0,1.)),L,up,gy,lr*(1.+.2*sc)));
 if(k==3.){vec3 K1=A1+vec3(u1.x*L*rt*.34,up*rt,u1.y*L*rt*.34),C1=A1+vec3(u1.x*L*rt*.72,0.,u1.y*L*rt*.72);C1.y=gy;d=min(d,cp(l,K1,C1,lr*.9,lr*2.1));for(int i=0;i<3;i++){vec3 o=mix(K1,C1,.55+.2*float(i));d=min(d,cp(l,o,o+vec3(-.10*L,.0,.06*L),lr*.9,lr*.2));}}
 return d*.58;}`,
};
// those that jump. P=[half length, half width, half height, kind: 0 cricket, 1 grasshopper, 2 katydid] Q=[last leg, feelers, wing, first leg] X=[neck shield: length, -; half width of the head, tail feelers or egg layer]
K.hopper = {
  cam: [-0.56, 0.42, 11],
  src: `${base}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,k=floor(P.w+.5),L=Q.x,pl=tint.x,hw=tint.z,gy=-h*1.05-.17*L;p.y+=.02*L;p.x+=.08*a;vec3 l=vec3(p.xy,abs(p.z));float lr=.055*h+.016;
 // tail in rings
 float x0=-a+.20*a+pl*.7;float t=clamp((p.x-x0)/(a-x0),0.,1.);float r=mix(1.,.62,t*t)*smoothstep(1.06,.90,t);float kk=length(vec2((p.y+.08*h)/(h*.92),p.z/(w*.94)));float d=max((kk-r)*min(h,w)*.75,max(x0-p.x,p.x-a));d-=.05*w*smoothstep(.2,.9,fract(t*8.));
 // neck shield like a saddle
 vec3 b=p-vec3(-a+.17*a+pl*.5,.04*h,0.);float bx=b.x/(pl*.5);float bh=h*(k==1.?1.02+.10*bx:1.),bw=w*(k==0.?1.08:.98)*(1.+.06*bx);float e=max((pow(pow(abs(b.y/bh),k==0.?2.8:2.3)+pow(abs(b.z/bw),2.5),.42)-1.)*min(h,w)*.62,max(abs(b.x)-pl*.5-(b.y<0.?0.:.05*pl),-b.y-.80*bh));e+=.03*h*ra(bx*1.2)*step(k,1.5);if(k==1.)e-=.05*h*smoothstep(.08,.0,abs(b.z)/w)*step(0.,b.y);d=min(d,e);
 // head: round in a cricket, a long face in a grasshopper
 vec3 c=p-vec3(-a+.13*a,(k==0.?-.02:.10)*h,0.);float he;if(k==0.)he=el(c,vec3(.20*a,.86*h,hw));else{he=el(c-vec3(.02*a,.10*h,0.),vec3(.15*a,.72*h,hw));he=smin(he,cp(c,vec3(-.02*a,.1*h,0.),vec3(-(k==2.?.04:.10)*a,-.88*h,0.),.62*hw,.38*hw),.2*hw);}
 vec3 ey=vec3(c.x+.05*a,c.y-(k==0.?.16:.38)*h,abs(c.z)-hw*(k==0.?.80:.80));he=min(he,el(ey,vec3(k==0.?.07*a:.085*a,(k==0.?.24:.30)*h,.30*hw)));he=smin(he,cp(vec3(c.xy,abs(c.z)),vec3(-.12*a,-.60*h,.22*hw),vec3(-.13*a,-1.05*h,.30*hw),.10*hw,.05*hw),.04*hw);d=min(d,he);
 vec3 lc=vec3(c.xy,abs(c.z));float F=Q.y;vec3 A=vec3(-.15*a,.36*h,.22*hw),B=A+(k==1.?vec3(-.34*F,.30*F,.14*F):vec3(-.24*F,.30*F,.12*F)),C=B+(k==1.?vec3(-.40*F,.02*F,.16*F):vec3(-.10*F,.08*F,.44*F));d=min(d,cp(lc,A,B,lr*(k==1.?.42:.32),lr*(k==1.?.40:.22)));d=min(d,cp(lc,B,C,lr*(k==1.?.40:.22),lr*(k==1.?.30:.10)));
 // folded wings
 if(Q.z>.01){float W=Q.z,x2=-a+.17*a+pl*.86;vec3 v=p-vec3(x2,.0,0.);float s=clamp(v.x/W,0.,1.);
  if(k==0.){float ww=w*1.05*pow(max(0.,1.-pow(s,5.)),.5);float g=max(length(vec2((v.y-.10*h)/(h*.98),v.z/ww))-1.,-9.)*min(h,w)*.8;g=max(max(g,-(length(vec2((v.y-.10*h)/(h*.98),v.z/ww))-.90)*min(h,w)*.8),max(max(-v.x,v.x-W),-v.y+.05*h));float m=max(ra(s*5.+v.z/w*1.6),ra(v.z/w*2.4-s*1.4));g-=.022*h*m;d=min(d,g);}
  else{float md=(k==2.?.42+.30*s:.34+.14*s)*h,hf=(k==2.?.62:mix(.56,.40,s))*h*pow(max(0.,1.-pow(s,7.)),.5);vec3 o=l-vec3(x2,0.,w*(1.03-.30*s));float c=clamp((o.y-md)/max(.01,hf),-1.,1.);float lean=o.y>.45*h?(o.y-.45*h)*.9:0.;float g=max(max(abs(o.z+lean)-.030*h-.010,abs(o.y-md)-hf),max(-o.x,o.x-W))*.60;float m=max(max(ra(c*1.7+.2),smoothstep(.10,.04,abs(c+.12-.3*s))),0.);g-=.020*h*m;d=min(d,g);}}
 // the leg that throws it: a thick thigh, a thin shin with thorns
 vec3 H=vec3(x0+.10*a,-.28*h,.86*w),Kn=H+vec3(.31*L,.25*L+.10*h,.09*L),Ft=vec3(Kn.x+.10*L,gy,Kn.z+.05*L);float ft=clamp(dot(l-H,Kn-H)/dot(Kn-H,Kn-H),0.,1.);vec3 on=l-mix(H,Kn,ft);float tr=.058*L*(1.-.80*smoothstep(.10,.95,ft));d=min(d,length(vec3(on.xy,on.z*1.5))-tr*(1.+.10*ra(ft*9.)));float sh=cp(l,Kn,Ft,.020*L,.013*L);d=min(d,sh);float st=clamp(dot(l-Kn,Ft-Kn)/dot(Ft-Kn,Ft-Kn),0.,1.);if(sh<.12){float n=floor(st*9.)+.5;vec3 o=mix(Kn,Ft,n/9.);if(n>2.)d=min(d,cp(l,o,o+vec3(.030*L,.012*L,.0),.007*L,.002*L));}d=min(d,cp(l,Ft,Ft+vec3(.16*L,-.005,.02*L),.012*L,.008*L));
 d=min(d,leg(l,vec3(-a+.17*a+pl*.40,-.72*h,.50*w),normalize(vec2(-1.7,1.)),Q.w,.16*Q.w,gy,lr));d=min(d,leg(l,vec3(x0-.02*a,-.75*h,.55*w),normalize(vec2(.30,1.)),Q.w*1.08,.16*Q.w,gy,lr));
 if(k==0.){d=min(d,cp(l,vec3(.94*a,.02*h,.35*w),vec3(1.28*a,.12*h,.95*w),.075*h,.012*h));if(tint.w>.01)d=min(d,cp(p,vec3(.95*a,-.05*h,0.),vec3(.95*a+tint.w,.10*h,0.),.06*h,.05*h));}
 if(k==2.&&tint.w>.01){vec3 o=p-vec3(.93*a,-.05*h,0.);float s=clamp(o.x/tint.w,0.,1.);d=min(d,max(max(abs(o.y-.55*tint.w*s*s)-.10*tint.w*(1.-.7*s),abs(o.z)-.05*h),max(-o.x,o.x-tint.w))*.7);}
 return d*.60;}`,
};
// P=[half length, half width of the tail, half its height, 0 ant or 1 termite] Q=[last leg, feelers, first leg, half width of the head]
K.ant = {
  cam: [-0.66, 0.5, 11],
  src: `${base}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,k=P.w,L=Q.x,hw=Q.w,gy=-h*.75-.20*L;p.y-=.10*L;p.x-=.04*a;vec3 l=vec3(p.xy,abs(p.z));float R0=min(w,h),lr=.075*R0+.018,d;
 if(k<.5){ // a tail, a waist with a knot, a chest in two humps, a head with jaws
  vec3 g=p-vec3(.60*a,.06*h,0.);float t=clamp((g.x+.40*a)/(.80*a),0.,1.);d=el(g,vec3(.40*a,h*.94,w));d-=.035*R0*smoothstep(.10,.9,fract(t*4.2));d=min(d,cp(p,vec3(.96*a,.0,0.),vec3(1.03*a,-.05*h,0.),.10*w,.02*w));
  d=min(d,cp(p,vec3(-.02*a,-.06*h,0.),vec3(.24*a,-.02*h,0.),.17*w,.15*w));d=min(d,smin(el(p-vec3(.11*a,.16*h,0.),vec3(.055*a,.42*h,.30*w)),cp(p,vec3(.06*a,-.05*h,0.),vec3(.17*a,-.05*h,0.),.18*w,.16*w),.05*a));
  float c=smin(el(p-vec3(-.34*a,.16*h,0.),vec3(.17*a,.46*h,.50*w)),el(p-vec3(-.12*a,.06*h,0.),vec3(.18*a,.38*h,.38*w)),.05*a);d=min(d,c-.010*R0*(n3(p/R0*9.)-.5));
 }else{ // soft all the way, no waist
  vec3 g=p-vec3(.40*a,.0,0.);float t=clamp((p.x+.12*a)/(1.10*a),0.,1.);d=el(g,vec3(.58*a,h*.95,w));d-=.05*R0*smoothstep(.10,.9,fract(t*8.));d=smin(d,el(p-vec3(-.28*a,.05*h,0.),vec3(.22*a,.62*h,.62*w)),.05*a);for(int i=0;i<2;i++){float f=float(i);d=smin(d,el(p-vec3((-.40+.18*f)*a,.42*h,0.),vec3(.10*a,.24*h,.66*w)),.02*a);}
 }
 float hx=k<.5?-.70*a:-.72*a,hl=k<.5?.24*a:.25*a;vec3 c=p-vec3(hx,.04*h,0.);c.xy=R(-.30*(1.-k))*c.xy;vec3 lc=vec3(c.xy,abs(c.z));float he=el(c-vec3(.03*a,0.,0.),vec3(hl,h*mix(.54,.62,k),hw));he-=.008*R0*(n3(c/R0*11.)-.5);if(k<.5){he=min(he,el(lc-vec3(-.02*a,.12*h,.86*hw),vec3(.050*a,.13*h,.16*hw)));he=min(he,smin(cp(lc,vec3(-.80*hl,-.16*h,.56*hw),vec3(-1.35*hl,-.20*h,.46*hw),.16*hw,.12*hw),cp(lc,vec3(-1.35*hl,-.20*h,.46*hw),vec3(-1.66*hl,-.22*h,.04*hw),.12*hw,.04*hw),.05*hw));}else he=min(he,cp(lc,vec3(-.85*hl,-.12*h,.36*hw),vec3(-1.18*hl,-.16*h,.08*hw),.16*hw,.05*hw));d=min(d,he);
 float F=Q.y;vec3 A=vec3(-.66*hl,.24*h,.30*hw);if(k<.5){vec3 B=A+vec3(-.10*F,.22*F,.34*F),C=B+vec3(-.46*F,-.16*F,.16*F);d=min(d,cp(lc,A,B,lr*.40,lr*.48));d=min(d,cp(lc,B,C,lr*.36,lr*.52)-.08*lr*step(.3,fract(length(lc-B)*11./F)));}else{vec3 B=A+vec3(-.62*F,.16*F,.40*F);d=min(d,cp(lc,A,B,lr*.50,lr*.36)-.18*lr*step(.35,fract(length(lc-A)*15./F)));}
 float x0=k<.5?-.24*a:-.28*a,s=k<.5?.13*a:.16*a;d=min(d,leg(l,vec3(x0-s,-.12*h,.32*w),normalize(vec2(-1.6,1.)),Q.z,.30*Q.z,gy,lr));d=min(d,leg(l,vec3(x0,-.16*h,.34*w),normalize(vec2(.28,1.)),Q.z*1.02,.32*Q.z,gy,lr));d=min(d,leg(l,vec3(x0+s,-.14*h,.32*w),normalize(vec2(1.05,1.)),L,.32*L,gy,lr));
 return d*.62;}`,
};
// P=[half length, half width, half height, wings: 1 or 0] Q=[last leg, feelers, first leg, wing] X=[neck shield: length, half width; -, -]
K.roach = {
  cam: [-0.7, 0.78, 11],
  src: `${base}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,L=Q.x,pl=tint.x,pw=tint.y,gy=-h*1.0-.10*L;p.y-=.07*L;vec3 l=vec3(p.xy,abs(p.z));float lr=.050*w+.022;
 float x0=-a+.02*a;vec3 q=p-vec3(.10*a,0.,0.);float f=pow(pow(abs(q.x)/(.90*a),2.5)+pow(abs(q.z)/w,2.5),.4);float d=(pow(pow(max(f,0.),2.6)+pow(abs(q.y)/(h*.9),2.),.42)-1.)*h*.62;float t=(p.x+.8*a)/(1.8*a);
 d+=.055*h*smoothstep(.70,.98,fract(t*9.-.35*pow(abs(p.z)/w,2.)))*step(-.2*h,p.y)*(P.w>.5?step(.78*w,abs(p.z)):1.);if(P.w<.5)d-=.03*h*(n3(p/h*vec3(3.,3.,3.))-.5);
 if(P.w>.5){ // two leathery wings, the left over the right
  float W=Q.w,x1=x0+pl*.80;vec3 v=vec3(p.x-x1,p.y-h*.86+.34*h*pow(abs(p.z)/w,2.2)+.10*h*max(0.,(p.x-.4*a)/a),p.z);float s=clamp(v.x/W,0.,1.);float ww=w*.97*pow(max(0.,1.-pow(s,4.5)),.5)*(.80+.24*sin(3.1416*min(1.,s*1.1+.12)));float over=v.z-(.30-.55*s)*w;float g=max(max(abs(v.z)-ww,abs(v.y-.05*h*smoothstep(-.02,.02,over/w))-.05*h-.012),max(-v.x,v.x-W))*.7;float an=atan(abs(v.z)+.04*w,v.x+.12*W);float m=max(ra(an*7.+.5),.55*ra(s*17.+3.*abs(v.z)/w));g-=.030*h*m*step(.05,s);g+=.05*h*smoothstep(.035,.0,abs(over)/w);d=min(d,g);}
 // the shield over its head
 vec3 b=p-vec3(x0+pl*.5,h*.46,0.);float bx=b.x/(pl*.54);float e=el(b,vec3(pl*.56,h*.60,pw));e-=.03*h*smoothstep(.75,.95,length(vec2(b.x/(pl*.56),b.z/pw)))*step(0.,b.y);d=min(d,e);
 vec3 c=p-vec3(x0+.03*a,-.10*h,0.);float hw=.36*pw;float he=el(c,vec3(.13*a,.58*h,hw));he=min(he,el(vec3(c.x+.02*a,c.y-.14*h,abs(c.z)-.72*hw),vec3(.075*a,.28*h,.34*hw)));d=min(d,he);
 vec3 lc=vec3(c.xy,abs(c.z));float F=Q.y;vec3 A=vec3(-.09*a,.12*h,.42*hw),B=A+vec3(-.30*F,.13*F,.17*F),C=B+vec3(-.26*F,.0,.20*F),D=C+vec3(-.16*F,-.05*F,.24*F);d=min(d,cp(lc,A,B,lr*.42,lr*.30));d=min(d,cp(lc,B,C,lr*.30,lr*.20));d=min(d,cp(lc,C,D,lr*.20,lr*.09));
 vec2 u1=normalize(vec2(-1.7,1.)),u2=normalize(vec2(.34,1.)),u3=normalize(vec2(1.15,1.));vec3 A1=vec3(x0+.30*a,-.35*h,.42*w),A2=vec3(x0+.55*a,-.35*h,.55*w),A3=vec3(x0+.82*a,-.35*h,.58*w);d=min(d,leg(l,A1,u1,Q.z,.12*Q.z,gy,lr));d=min(d,leg(l,A2,u2,mix(Q.z,L,.4),.12*L,gy,lr));d=min(d,leg(l,A3,u3,L,.14*L,gy,lr));
 for(int j=0;j<2;j++){vec3 Z=j==0?A2:A3;vec2 u=j==0?u2:u3;float M=j==0?mix(Q.z,L,.4):L;vec3 B1=Z+vec3(u.x*M*.34,(j==0?.12:.14)*L,u.y*M*.34),C1=Z+vec3(u.x*M*.72,0.,u.y*M*.72);C1.y=gy;if(cp(l,B1,C1,0.,0.)<.12*L)for(int i=0;i<4;i++){vec3 o=mix(B1,C1,.18+.20*float(i));d=min(d,cp(l,o,o+vec3(u.x*.02*L+.045*L,.030*L,.0),lr*.32,lr*.08));d=min(d,cp(l,o,o+vec3(-.02*L,.045*L,.03*L),lr*.32,lr*.08));}}
 d=min(d,cp(l,vec3(.92*a,.0,.22*w),vec3(1.10*a,.10*h,.42*w),.09*h,.03*h));return d*.60;}`,
};
// bugs with a beak. P=[half length, half width, half height, kind: 0 plain, 1 shield, 2 kissing bug, 3 treehopper] Q=[last leg, feelers, first leg, half width of the head] X=[neck shield: length, half width; -, -]
K.beak = {
  cam: [-0.72, 0.72, 11],
  src: `${base}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,k=floor(P.w+.5),L=Q.x,hw=Q.w,pl=tint.x,pw=tint.y,gy=-h*1.0-.14*L;p.y-=.10*L;vec3 l=vec3(p.xy,abs(p.z));float lr=.055*w+.022,R0=min(w,h);
 float hl=k==2.?.30*a:.16*a,x0=-a+hl+pl,xm=(x0+a)*.5,le=(a-x0)*.5;
 // body: flat above, keeled beneath
 vec3 q=p-vec3(xm,0.,0.);float f=pow(pow(abs(q.x)/(le*1.08),k==1.?2.0:2.4)+pow(abs(q.z)/w,2.2),.44);float d=(pow(pow(f,2.4)+pow(abs(q.y)/(q.y>0.?h*.62:h),2.),.44)-1.)*R0*.62;d-=(k==2.||k==1.?1.:.4)*.05*R0*smoothstep(.10,.5,abs(fract((p.x-x0)/le*3.2)-.5))*step(.80*w,abs(p.z));
 // folded wings: leather in front, glass behind, crossed over the back
 vec3 v=vec3(p.x-x0,p.y-h*.60+.22*h*pow(abs(p.z)/w,2.),p.z);float W=(a-x0)*(k==3.?1.10:1.);float s=clamp(v.x/W,0.,1.);float ww=w*(k==1.?.86:k==2.?.72:.94)*pow(max(0.,1.-pow(s,4.)),.5);float g=max(max(abs(v.z)-ww,abs(v.y)-.06*h-.010),max(-v.x,v.x-W))*.7;float cr=abs(v.z)/w;float lea=smoothstep(.02,-.02,s-.56-.22*cr);g+=.035*R0*smoothstep(.05,.015,abs(s-.56-.22*cr))-.018*R0*(lea*(n2(p.xz/R0*13.)*.8)+(1.-lea)*ra(atan(v.z,v.x-.40*W)*4.5));g+=.05*R0*smoothstep(.045,.012,abs(cr-(k==1.?.62:.46)*(1.-s*1.9)))*step(s,.53);d=min(d,g);
 // neck shield, with shoulders, and the triangle behind it
 vec3 b=p-vec3(-a+hl+pl*.5,.10*h,0.);float bx=b.x/(pl*.5);
 if(k==3.){float t=clamp((p.x+a-hl)/(1.75*a),0.,1.);float ht=h*(.75+1.15*pow(max(0.,sin(3.1416*pow(t,.55))),1.4));float wd=pw*pow(max(0.,1.-t),.8)*(.55+.9*smoothstep(0.,.22,t));float e=max((pow(pow(abs(b.z)/max(.02,wd),1.15)+pow(max(0.,p.y+.1*h)/ht,2.),.6)-1.)*R0*.4,max(max(-a+hl-p.x,p.x-.62*a),-p.y-.1*h));e-=.02*R0*(n2(vec2(p.x/a*18.,p.y/h*7.))-.3);d=min(d,e);}
 else{float bw=pw*(.58+.42*smoothstep(-1.,.55,bx));float e=max((length(vec2(b.y/(h*.60),b.z/bw))-1.)*R0*.55,abs(b.x)-pl*.5);e-=.018*R0*(n2(p.xz/R0*12.)-.3);if(k==2.)e+=.06*R0*smoothstep(.16,.0,abs(bx+.35));if(k==1.)e=smin(e,cp(l,vec3(b.x-b.x+p.x-p.x-a+hl+.70*pl,.12*h,.75*pw),vec3(-a+hl+.62*pl,.16*h,1.06*pw),.14*pw,.02*pw),.10*pw);d=min(d,e);
 float sl=(k==1.?.62:.36)*le*1.4;float ss=(p.x-x0)/sl;float sc=max(max(abs(p.z)-(k==1.?.60:.34)*w*(1.-ss),abs(p.y-h*(.70-.10*ss))-.08*h),max(-ss,ss-1.)*sl)*.6;sc-=.02*R0*(n2(p.xz/R0*12.)-.3);d=min(d,sc);}
 // head and beak
 vec3 c=p-vec3(-a+hl*.55,-.02*h,0.);vec3 lc=vec3(c.xy,abs(c.z));float he;if(k==2.){he=cp(c,vec3(.55*hl,0.,0.),vec3(-.62*hl,-.10*h,0.),.62*hw,.40*hw);he=min(he,length(lc-vec3(.20*hl,.06*h,.72*hw))-.42*hw);}else{he=el(c,vec3(hl*.80,h*.46,hw));he=min(he,length(lc-vec3(.12*hl,.08*h,.88*hw))-.26*hw);}d=min(d,he);d=min(d,cp(c,vec3(-.6*hl,-.2*h,0.),vec3(.35*hl,-.95*h,0.),.14*hw,.06*hw));
 float F=Q.y;vec3 A=vec3(-.45*hl,.06*h,.50*hw),B=A+vec3(-.30*F,.18*F,.20*F),C=B+vec3(-.10*F,-.05*F,.48*F);float sg=.12*lr*step(.5,fract(length(lc-A)*4.6/F));d=min(d,cp(lc,A,B,lr*.42,lr*.38)-sg);d=min(d,cp(lc,B,C,lr*.38,lr*.44)-sg);
 d=min(d,leg(l,vec3(-a+hl+.45*pl,-.45*h,.45*pw),normalize(vec2(-1.7,1.)),Q.z,.20*Q.z,gy,lr));d=min(d,leg(l,vec3(x0+.05*a,-.5*h,.48*w),normalize(vec2(.30,1.)),mix(Q.z,L,.35),.20*Q.z,gy,lr));d=min(d,leg(l,vec3(x0+.28*a,-.5*h,.50*w),normalize(vec2(1.10,1.)),L,.20*L,gy,lr));
 return d*.58;}`,
};
