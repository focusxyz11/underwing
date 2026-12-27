// Whole lives for the first page, where a branch has no other drawing of one: a gecko, a spider, a crab, a sponge.
// They are portraits. Nothing in them is measured ≈.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/max(1e-6,dot(h,h)),0.,1.);return length(q-h*t)-mix(r1,r2,t);}
float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.6,min(1.,k));}`;
K.gecko = {
  cam: [-0.35, 1.02, 11],
  src: `${cap}
float foot(vec3 p,vec3 c,vec2 d){float r=cp(p,c,c+vec3(d.x,0.,d.y)*.12,.13,.13);float a0=atan(d.y,d.x);for(int i=0;i<5;i++){float a=a0+(float(i)-2.)*.62;vec3 e=c+vec3(cos(a),0.,sin(a))*.40;r=smin(r,cp(p,c,e,.050,.045),.03);r=smin(r,el(p-e,vec3(.115,.05,.115)),.03);}return r;}
float map(vec3 p){p.y+=.2;p.x+=.25;float b=.16*sin(p.x*1.15+.4);vec3 q=p;q.z-=b;
 float d=el(q-vec3(-.15,.30,0.),vec3(1.30,.36,.56));d=smin(d,el(q-vec3(-1.62,.32,0.),vec3(.56,.30,.44)),.22);d=smin(d,el(q-vec3(-2.06,.28,0.),vec3(.34,.20,.27)),.16);
 vec3 t0=vec3(.95,.26,0.),t1=vec3(1.85,.18,.38),t2=vec3(2.65,.12,.10),t3=vec3(3.25,.08,-.62);d=smin(d,cp(q,t0,t1,.29,.24),.16);d=smin(d,cp(q,t1,t2,.24,.15),.10);d=smin(d,cp(q,t2,t3,.15,.035),.08);
 float bump=n3(p*9.);float dots=smoothstep(.62,.80,n3(p*vec3(4.6)+3.));d-=.030*bump+.045*dots;
 float ey=length(vec3(q.x+1.86,q.y-.46,abs(q.z)-.30))-.125;d=smin(d,ey,.02);
 vec3 s=vec3(q.xy,q.z);float g=9.;
 g=min(g,min(cp(q,vec3(-.95,.24,.34),vec3(-1.10,.30,1.05),.15,.12),cp(q,vec3(-1.10,.30,1.05),vec3(-1.62,.06,1.42),.12,.09)));
 g=min(g,min(cp(q,vec3(-.95,.24,-.34),vec3(-.62,.30,-1.05),.15,.12),cp(q,vec3(-.62,.30,-1.05),vec3(-1.02,.06,-1.55),.12,.09)));
 g=min(g,min(cp(q,vec3(.72,.24,.32),vec3(.98,.32,1.02),.19,.14),cp(q,vec3(.98,.32,1.02),vec3(1.52,.06,1.38),.14,.09)));
 g=min(g,min(cp(q,vec3(.72,.24,-.32),vec3(.42,.32,-1.05),.19,.14),cp(q,vec3(.42,.32,-1.05),vec3(.92,.06,-1.58),.14,.09)));
 g-=.02*bump;d=smin(d,g,.10);
 if(abs(q.z)>.9){d=min(d,foot(q,vec3(-1.66,.05,1.46),normalize(vec2(-.6,.5))));d=min(d,foot(q,vec3(-1.06,.05,-1.60),normalize(vec2(-.5,-.6))));d=min(d,foot(q,vec3(1.56,.05,1.42),normalize(vec2(.7,.5))));d=min(d,foot(q,vec3(.96,.05,-1.62),normalize(vec2(.6,-.6))));}
 return d*.72;}`,
};
K.spider = {
  cam: [-0.45, 0.86, 11],
  src: `${cap}
float leg(vec3 p,float a,float L,float up){vec2 u=vec2(cos(a),sin(a));vec3 A=vec3(u.x*.42-.35,.35,u.y*.42),B=vec3(u.x*L*.42-.35,up,u.y*L*.42),C=vec3(u.x*L*.80-.35,.42,u.y*L*.80),D=vec3(u.x*L-.35,-.45,u.y*L);float d=min(cp(p,A,B,.135,.105),min(cp(p,B,C,.105,.075),cp(p,C,D,.075,.030)));return d-.018*n3(p*22.);}
float map(vec3 p){p.y+=.1;p.x-=.15;vec3 q=vec3(p.xy,abs(p.z));
 float d=el(p-vec3(-.42,.36,0.),vec3(.66,.34,.55));float ab=el(p-vec3(.92,.56,0.),vec3(.86,.58,.66));ab-=.035*n3(p*13.)+.04*smoothstep(.55,.75,n3(vec3(p.x*3.4,p.y*3.,q.z*3.4)));d=smin(d,ab,.10);d-=.012*n3(p*16.);
 d=min(d,length(vec3(q.x+.98,q.y-.52,q.z-.13))-.085);d=min(d,length(vec3(q.x+.90,q.y-.62,q.z-.27))-.065);
 d=smin(d,cp(q,vec3(-.98,.26,.15),vec3(-1.22,-.02,.12),.14,.05),.05);d=min(d,min(cp(q,vec3(-.90,.28,.32),vec3(-1.45,.40,.55),.07,.065),cp(q,vec3(-1.45,.40,.55),vec3(-1.72,.02,.42),.065,.075)));
 d=min(d,leg(q,2.42,2.75,1.22));d=min(d,leg(q,1.86,2.45,1.18));d=min(d,leg(q,1.22,2.35,1.14));d=min(d,leg(q,.62,2.85,1.22));return d*.8;}`,
};
K.crab = {
  cam: [-0.12, 0.92, 11],
  src: `${cap}
float leg(vec3 p,vec3 A,vec3 B,vec3 C){return min(cp(p,A,B,.15,.12),cp(p,B,C,.11,.03));}
float map(vec3 p){p.y+=.1;vec3 q=vec3(p.x,p.y,p.z);float s=abs(q.x);q.x=s;
 vec3 b=q-vec3(0.,.3,0.);float sh=el(b,vec3(1.62,.42,.98));sh=smin(sh,cp(b,vec3(.9,0.,.02),vec3(1.95,.02,.10),.26,.03),.16);float te=b.x*1.0;sh+=.05*smoothstep(.2,.0,abs(fract(b.x*4.2)-.5)*1.)*smoothstep(-.35,-.75,b.z);sh-=.030*n3(p*vec3(9.))+.05*smoothstep(.6,.8,n3(p*3.2+7.));float d=max(sh,-b.y-.22);
 d=min(d,cp(q,vec3(.26,.40,-.88),vec3(.34,.62,-1.10),.05,.085));
 // claws
 float c=min(cp(q,vec3(1.15,.22,-.55),vec3(2.10,.34,-1.02),.20,.19),cp(q,vec3(2.10,.34,-1.02),vec3(1.92,.38,-1.62),.17,.24));c=smin(c,el(q-vec3(1.62,.40,-1.98),vec3(.34,.26,.52)),.10);c=min(c,cp(q,vec3(1.52,.42,-2.30),vec3(1.02,.40,-2.72),.14,.035));c=min(c,cp(q,vec3(1.28,.36,-2.02),vec3(.92,.34,-2.58),.11,.03));c-=.018*n3(p*14.);d=min(d,c);
 d=min(d,leg(q,vec3(1.25,.14,-.10),vec3(2.25,.62,-.20),vec3(3.05,-.35,-.42)));d=min(d,leg(q,vec3(1.22,.14,.22),vec3(2.20,.62,.42),vec3(3.00,-.35,.62)));d=min(d,leg(q,vec3(1.08,.14,.50),vec3(1.92,.56,.98),vec3(2.55,-.35,1.52)));
 d=min(d,cp(q,vec3(.86,.14,.70),vec3(1.42,.34,1.42),.14,.12));d=min(d,el(q-vec3(1.72,.26,1.86),vec3(.24,.07,.42)));return d*.72;}`,
};
K.sponge = {
  cam: [-0.4, 0.34, 11],
  src: `${cap}
float tube(vec3 p,vec3 o,float h,float r,float s){vec3 q=p-o;q.xz-=.10*vec2(sin(q.y*1.7+s),cos(q.y*1.4+s*2.));float y=clamp(q.y,0.,h);float rr=r*(.72+.42*smoothstep(0.,h*.7,y)-.10*smoothstep(h*.8,h,y));float l=length(q.xz);float d=max(l-rr,abs(q.y-h*.5)-h*.5);d=smin(d,length(vec2(l-rr*.86,q.y-h))-.09*r/.5,.05);float in0=max(l-rr*.70,.28*h-q.y);d=max(d,-in0);
 float a=atan(q.z,q.x);vec2 g=vec2(a*r*7.,q.y*6.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;d+=.055*smoothstep(.34,.14,length(f+.18*(h2(floor(g))-.5)))*smoothstep(-.05,.02,l-rr+.12);return d;}
float map(vec3 p){p.y+=2.15;float d=tube(p,vec3(-.15,0.,.1),3.9,.72,0.);d=smin(d,tube(p,vec3(-1.35,0.,.0),2.7,.60,2.),.14);d=smin(d,tube(p,vec3(1.10,0.,-.1),3.0,.62,4.),.14);d=smin(d,tube(p,vec3(.45,0.,.95),1.8,.46,1.),.12);d=smin(d,tube(p,vec3(-.75,0.,.9),1.3,.40,3.),.12);
 d=smin(d,el(p-vec3(0.,-.10,.2),vec3(2.2,.36,1.3))-.06*n3(p*3.),.18);d-=.035*n3(p*8.);return d*.62;}`,
};
export const PORTRAIT = { 'hairs/gecko': 'gecko', 'hairs/spider': 'spider', 'tubes/bluecrab': 'crab', 'branches/sponge': 'sponge' };
