// Whole living things, for a life whose chain draws only a part of it. Which one a life has is its own `body` in lives.js.
// They are portraits. Nothing in them is measured ≈. PAINT says where on the body the colour of the chain lies.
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
// P.x: how it stands, 0 to 1; one that stands in the middle is blue all over, one near 1 has pale toes
K.tarantula = {
  cam: [-0.5, 0.92, 11.4],
  src: `#define PAINT blue(p)
float blue(vec3 p){float legs=step(.62,length((p.xz-vec2(-.45,0.))/vec2(1.05,.88)))*step(.72,length((p.xz-vec2(1.12,0.))/vec2(1.35,1.02)));if(P.x>.3&&P.x<.8)return max(legs,step(.30,abs(fract(p.x*2.1+abs(p.z)*1.3)-.5)));return legs*(P.x>.8?step(-.33,p.y):1.);}
${cap}
float fur(vec3 p){return .034*n3(p*vec3(13.,13.,13.))+.012*n3(p*30.);}
float leg(vec3 p,float a,float L,float up){vec2 u=vec2(cos(a),sin(a));vec3 A=vec3(u.x*.46-.45,.30,u.y*.40),B=vec3(u.x*L*.40-.45,up,u.y*L*.40),C=vec3(u.x*L*.74-.45,.34,u.y*L*.74),D=vec3(u.x*L-.45,-.42,u.y*L);float d=min(cp(p,A,B,.21,.19),min(cp(p,B,C,.19,.15),cp(p,C,D,.14,.12)));return d+.03*smoothstep(.10,.0,min(length(p-B),length(p-C))-.12)-fur(p);}
float map(vec3 p){p.y+=.1;p.x-=.1;vec3 q=vec3(p.xy,abs(p.z));float w=(P.x-.5)*.34*sign(p.z);
 float d=el(p-vec3(-.55,.32,0.),vec3(.78,.30,.66));d+=.05*smoothstep(.10,.0,abs(q.z-.10-.25*abs(p.x+.4)))*step(p.x,.1);d-=.4*fur(p);
 float ab=el(p-vec3(1.02,.46,0.),vec3(.98,.56,.76));ab-=1.5*fur(p)+.05*smoothstep(.25,.0,abs(fract(p.x*1.9+q.z*(.6+P.x))-.5)-.1)*step(.1,p.y);d=smin(d,ab,.08);
 d=min(d,length(vec3(q.x+1.0,q.y-.62,q.z-.08))-.055);d=min(d,length(vec3(q.x+.92,q.y-.64,q.z-.17))-.045);
 d=smin(d,cp(q,vec3(-1.12,.30,.18),vec3(-1.46,.02,.15),.21,.10),.06);d=min(d,min(cp(q,vec3(-1.0,.28,.40),vec3(-1.62,.46,.66),.14,.12),cp(q,vec3(-1.62,.46,.66),vec3(-2.02,-.12,.52),.12,.11))-.7*fur(q));
 d=min(d,cp(q,vec3(1.9,.42,.16),vec3(2.32,.52,.26),.07,.03));
 d=min(d,leg(q,2.42+w,2.75,1.02));d=min(d,leg(q,1.86-w,2.50,.98));d=min(d,leg(q,1.24+w,2.42,.98));d=min(d,leg(q,.62-w,2.95,1.06));return d*.72;}`,
};
K.jumper = {
  cam: [-0.98, 0.42, 10.6],
  src: `${cap}
float leg(vec3 p,vec3 A,vec3 B,vec3 C,vec3 D,float r){return min(cp(p,A,B,r,r*.92),min(cp(p,B,C,r*.92,r*.6),cp(p,C,D,r*.55,r*.42)))-.035*n3(p*24.);}
float map(vec3 p){p.y+=.35;p.x-=.35;vec3 q=vec3(p.xy,abs(p.z));
 vec3 b=abs(p-vec3(-.72,.78,0.))-vec3(.62,.36,.52);float d=length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.26;d-=.05*n3(p*15.)*step(p.x,1.);
 float ab=el(p-vec3(1.12,.66,0.),vec3(1.02,.66,.76))-.09*n3(p*13.)-.05*smoothstep(.2,.0,abs(fract(p.x*1.5+.3*q.z)-.5)-.08);d=smin(d,ab,.10);
 // the two great eyes in front, the smaller pairs round the head
 float ey=length(q-vec3(-1.52,.86,.255))-.265;ey=min(ey,length(q-vec3(-1.40,.98,.60))-.15);ey=min(ey,length(q-vec3(-.62,1.18,.70))-.12);d=min(max(d,-(length(q-vec3(-1.56,.86,.255))-.30)),ey);
 d=min(d,cp(q,vec3(-1.42,.46,.20),vec3(-1.50,-.05,.17),.19,.11)-.02*n3(p*20.));
 d=min(d,min(cp(q,vec3(-1.30,.40,.46),vec3(-1.86,.44,.52),.13,.12),cp(q,vec3(-1.86,.44,.52),vec3(-1.98,-.12,.40),.13,.12))-.07*n3(p*22.));
 d=min(d,leg(q,vec3(-.95,.45,.50),vec3(-1.45,1.05,1.20),vec3(-2.15,.62,1.42),vec3(-2.50,-.32,1.36),.21));
 d=min(d,leg(q,vec3(-.60,.42,.55),vec3(-.82,1.00,1.45),vec3(-1.10,.38,2.00),vec3(-1.18,-.35,2.22),.17));
 d=min(d,leg(q,vec3(-.30,.42,.55),vec3(.05,1.02,1.40),vec3(.30,.36,1.95),vec3(.42,-.35,2.20),.16));
 d=min(d,leg(q,vec3(-.05,.42,.50),vec3(.75,1.10,1.15),vec3(1.40,.36,1.62),vec3(1.75,-.35,1.80),.17));
 return d*.72;}`,
};
K.lobster = {
  cam: [-0.62, 0.86, 12.2],
  src: `${cap}
float claw(vec3 p,vec3 c,float a,float s){vec3 q=p-c;q.xz=R(a)*q.xz;q/=s;float d=el(q-vec3(-.45,0.,0.),vec3(.78,.27,.46));float gap=max(abs(q.z+.10+.12*q.x)-.035-.03*abs(sin(q.x*16.)),q.x+.62);d=smin(d,cp(q,vec3(-.9,0.,.16),vec3(-1.72,.02,-.02),.26,.05),.10);d=smin(d,cp(q,vec3(-.85,0.,-.26),vec3(-1.62,.02,-.16),.15,.045),.06);d=max(d,-gap);return d*s;}
float map(vec3 p){p.y+=.05;p.x-=.25;vec3 q=vec3(p.xy,abs(p.z));
 float d=el(p-vec3(-.35,.34,0.),vec3(1.18,.46,.50));d+=.05*smoothstep(.07,.0,abs(p.x-.05+.55*q.z*q.z))*step(.2,p.y);d=smin(d,cp(p,vec3(-1.2,.52,0.),vec3(-1.95,.62,0.),.14,.02),.10);
 for(int i=0;i<6;i++){float f=float(i);float x=.82+f*.34;float y=.30-.030*f*f*.5;float r=.46-.035*f;vec3 s=p-vec3(x,y,0.);float g=el(s,vec3(.26,r*.86,r*1.05));g=min(g,el(vec3(s.x-.05,s.y+.18,abs(s.z)-r*.95),vec3(.15,.20,.08)));d=min(d,g);}
 vec3 t=q-vec3(2.86,-.10,0.);d=min(d,el(t-vec3(.30,0.,0.),vec3(.42,.07,.24)));vec3 t2=t-vec3(.18,0.,.34);t2.xz=R(.55)*t2.xz;d=min(d,el(t2-vec3(.18,0.,.0),vec3(.42,.065,.22)));t2=t-vec3(.02,0.,.52);t2.xz=R(.95)*t2.xz;d=min(d,el(t2-vec3(.20,0.,.05),vec3(.38,.06,.20)));
 d=min(d,min(cp(q,vec3(-1.0,.20,.40),vec3(-1.55,.22,.95),.14,.16),cp(q,vec3(-1.55,.22,.95),vec3(-2.0,.20,.98),.16,.18)));
 d=min(d,claw(p,vec3(-2.05,.20,1.02),-.12,1.08));d=min(d,claw(vec3(p.xy,-p.z),vec3(-2.05,.20,.98),-.05,.90));
 d-=.022*n3(p*13.)+.012*n3(p*31.);
 for(int i=0;i<4;i++){float f=float(i);vec3 A=vec3(-.75+f*.38,.10,.42),B=vec3(-1.05+f*.55,.42,1.10),C=vec3(-1.15+f*.68,-.45,1.75);d=min(d,min(cp(q,A,B,.085,.065),cp(q,B,C,.065,.028)));}
 d=min(d,length(q-vec3(-1.45,.62,.20))-.09);
 vec3 a0=vec3(-1.5,.42,.20);for(int i=1;i<9;i++){float t=float(i)/8.;float b=.5+2.5*t;vec3 a1=vec3(-1.35-1.25*sin(b*.95),.42+.85*sin(t*2.6),.20+2.45*pow(t,1.25));a1.x+=2.6*t*t*t;d=min(d,cp(q,a0,a1,.052-.040*t,.050-.040*t));a0=a1;}
 return d*.7;}`,
};
K.spidercrab = {
  cam: [-0.1, 0.92, 11.6],
  src: `${cap}
float leg(vec3 p,vec3 A,vec3 B,vec3 C,vec3 D){return min(cp(p,A,B,.17,.135),min(cp(p,B,C,.13,.10),cp(p,C,D,.095,.035)))-.045*n3(p*9.);}
float map(vec3 p){p.y+=.1;p.z-=.15;vec3 q=vec3(abs(p.x),p.yz);
 vec3 b=q-vec3(0.,.42,.10);float r=1.-.34*smoothstep(.2,-1.,b.z);float d=el(b/vec3(r,1.,1.),vec3(1.10,.62,1.12))*.75;d=smin(d,cp(q,vec3(.13,.62,-.95),vec3(.24,.60,-1.58),.13,.035),.12);
 vec3 v=vor(p.xz*2.6);d-=.12*smoothstep(.42,.05,v.x)*smoothstep(.25,.6,p.y)+.05*n3(p*7.)+.02*n3(p*22.);
 d=min(d,length(q-vec3(.46,.62,-.92))-.09);
 float c=min(cp(q,vec3(.75,.25,-.55),vec3(1.70,.50,-1.02),.17,.18),cp(q,vec3(1.70,.50,-1.02),vec3(1.45,.30,-2.05),.17,.23));c=min(c,cp(q,vec3(1.45,.30,-2.10),vec3(1.12,.24,-2.78),.15,.035));c=min(c,cp(q,vec3(1.28,.28,-2.10),vec3(.98,.24,-2.70),.10,.03));d=min(d,c-.03*n3(p*9.));
 d=min(d,leg(q,vec3(.95,.22,-.20),vec3(2.10,.95,-.62),vec3(2.95,.20,-.90),vec3(3.35,-.50,-1.05)));
 d=min(d,leg(q,vec3(1.0,.22,.10),vec3(2.20,.95,.12),vec3(3.05,.20,.15),vec3(3.45,-.50,.15)));
 d=min(d,leg(q,vec3(.95,.22,.40),vec3(2.0,.90,.85),vec3(2.70,.20,1.20),vec3(3.00,-.50,1.35)));
 d=min(d,leg(q,vec3(.80,.22,.70),vec3(1.45,.85,1.55),vec3(1.95,.18,2.15),vec3(2.15,-.50,2.42)));
 return d*.62;}`,
};
K.copepod = {
  cam: [-0.5, 0.98, 10.6],
  src: `#define PAINT smoothstep(-1.62,-1.30,p.x)
${cap}
float map(vec3 p){p.x-=.15;vec3 q=vec3(p.xy,abs(p.z));float x=p.x;
 float w=1.36*sqrt(max(0.,1.-pow(abs(x+.35)/1.95,2.4)))*(1.-.45*smoothstep(.4,1.7,x));float th=.20*(1.-.5*pow(q.z/max(w,.05),2.));
 float y=p.y+.16*q.z*q.z*.5+.03*x*x;float seg=0.;for(int i=0;i<6;i++){float k=-.75+float(i)*.40;seg=max(seg,smoothstep(.055,.0,abs(x-k-.10*q.z*q.z)));}
 vec3 v=vor(p.xz*5.2);float d=max(abs(y)-th+.05*seg+.018*smoothstep(.08,.0,v.y),(q.z-w)*.7);
 d=max(d,abs(x+.35)-1.95);d=min(d,max(max(abs(y+.02)-.05,(length((q.xz-vec2(2.05,.24))/vec2(.62,.22))-1.)*.2),-9.));
 d=min(d,length(q-vec3(-1.98,.16,.26))-.19);
 d=min(d,min(cp(q,vec3(-1.75,.0,.55),vec3(-2.05,.02,1.20),.06,.045),cp(q,vec3(-2.05,.02,1.20),vec3(-1.75,.02,1.80),.045,.02)));
 d=min(d,cp(q,vec3(-1.85,-.08,.25),vec3(-2.55,-.12,.50),.065,.02));
 return d*.62;}`,
};
K.amphipod = {
  cam: [-0.12, 0.2, 11.2],
  src: `${cap}
float map(vec3 p){p.y+=.15;p.x-=.2;vec3 q=vec3(p.xy,abs(p.z));
 float hd=el(p-vec3(-1.55,.62,0.),vec3(.98,.86,.74));vec3 n=p-vec3(-1.55,.62,0.);float top=smoothstep(-.05,.10,n.y-.25*n.x);vec2 u=vec2(atan(n.z,n.x)*9.,n.y*11.);hd-=top*(.045+.03*sin(u.x*2.4)*sin(u.y*1.6))*step(.05,abs(n.z));float d=hd;
 for(int i=0;i<8;i++){float f=float(i);float a=.10+f*.215;vec3 c=vec3(-.72+f*.40,.62-.045*f*f*.55,0.);float r=.56-.034*f;float g=el(p-c,vec3(.29,r,r*.80));d=smin(d,g,.025);}
 d=smin(d,cp(p,vec3(2.05,-.55,0.),vec3(2.55,-1.05,0.),.24,.13),.06);d=min(d,min(cp(q,vec3(2.5,-1.0,.08),vec3(2.78,-1.55,.16),.07,.02),cp(q,vec3(2.35,-.9,.10),vec3(2.35,-1.5,.22),.07,.02)));
 for(int i=0;i<7;i++){float f=float(i);float s=mod(f,2.)*.10;vec3 A=vec3(-.70+f*.36,.20-.03*f,.34),B=vec3(-1.10+f*.50+s,-.62-.10*sin(f*1.4),.62+s),C=vec3(-1.45+f*.62+s,-1.72+.05*f,.50+s);d=min(d,min(cp(q,A,B,.075,.05),cp(q,B,C,.05,.02)));}
 d=min(d,cp(q,vec3(-2.25,.70,.28),vec3(-2.95,1.25,.52),.055,.018));d=min(d,cp(q,vec3(-1.75,-.12,.22),vec3(-2.05,-.42,.20),.13,.06));
 return d*.66;}`,
};
// P.x: 1 smooth with thin bright stripes, 0 flat and ribbed
K.limpet = {
  cam: [-0.45, 0.72, 10.2],
  src: `float stripe(vec3 p){vec2 q=(p.xz-vec2(.45,0.))/vec2(2.35,1.78);float a=atan(q.y,-q.x-.62);float r=length(q-vec2(-.62,0.));float k=abs(fract(a*1.9+.5)-.5)/1.9;return P.x*step(k*r,.042)*step(.12,r)*step(abs(a),2.7)*step(.22,fract(r*6.+floor(a*1.9+.5)*.37));}
#define PAINT stripe(p)
${cap}
float map(vec3 p){p.y+=.75;vec2 q=(p.xz-vec2(-.10,0.))/vec2(2.45,1.88);q.x*=1.-.06*q.x;float r=length(q),a=atan(q.y,q.x);float H=mix(1.12,1.62,P.x);vec2 z=q-vec2(-.18,0.);float rr=length(z)/(1.+.18*cos(atan(z.y,z.x)));
 float rib=mix(.055*cos(a*34.)+.03*cos(a*71.),.006*cos(a*50.),P.x);float ring=.018*sin(rr*46.+2.*n2(q*3.));float y=H*(1.-pow(min(rr,1.2),mix(1.25,1.9,P.x)))+rib*smoothstep(.12,.6,rr)+ring*(1.-.6*P.x);
 float blot=(1.-P.x)*.05*smoothstep(.45,.7,n2(q*6.+3.));float d=max((p.y-y-blot-stripe(vec3(p.x,p.y,p.z))*.02)*.55,(r-1.)*1.4);d=max(d,-p.y-.02);
 return d*.8;}`,
};
K.clam = {
  cam: [-0.3, 0.6, 11.4],
  src: `#define PAINT smoothstep(.30,.16,abs(length(vec2(p.y-.42-.10*sin(p.x*3.6),abs(p.z)-(.40+.24*cos(p.x*3.6)*step(abs(p.x),2.2))))-.10))
${cap}
float map(vec3 p){p.y+=.35;vec3 q=vec3(p.xy,abs(p.z));float w=.40+.24*cos(p.x*3.6);
 vec3 v=q;v.z-=.10;v.yz=R(.34)*v.yz;float a=atan(v.x,v.y+1.9);float rib=cos(a*11.);
 vec3 r=vec3(2.72,1.72,1.02)*(1.+.055*rib);float o=el(v-vec3(0.,-.10,.12),r);o-=.035*sin(length(v.xy+vec2(0.,1.5))*15.)*smoothstep(-1.2,0.,v.y)+.03*n3(p*6.);
 float in0=el(v-vec3(0.,-.05,.06),r*.90);float edge=p.y-(.62+.26*cos(p.x*3.6+3.14159))*1.;float d=max(max(o,-in0),edge);d=max(d,-(q.z-.02));
 float lip=length(vec2(p.y-.42-.10*sin(p.x*3.6),q.z-w))-.20-.05*n3(p*vec3(7.,7.,7.))-.03*sin(p.x*23.);lip=max(lip,abs(p.x)-2.12);
 float bed=max(p.y-.34-.06*n3(p*5.),max(q.z-w,abs(p.x)-2.12));bed=max(bed,-p.y-.2);bed=max(bed,-(length(vec3((p.x-1.0)*.9,p.y-.40,p.z))-.22));bed=max(bed,-(length(vec3((p.x+.75)*.42,p.y-.40,p.z*1.6))-.24));
 return min(d,min(lip*.7,bed*.8))*.62;}`,
};
K.cuttlefish = {
  cam: [-0.55, 0.62, 11.4],
  src: `${cap}
float map(vec3 p){p.y+=.05;p.x-=.35;vec3 q=vec3(p.xy,abs(p.z));
 float t=clamp((p.x+.75)/3.3,0.,1.);float d=el(p-vec3(.95,.20,0.),vec3(1.80,.50,.92));d=max(d,-(p.x+.80));d=smin(d,el(p-vec3(-1.15,.20,0.),vec3(.66,.42,.54)),.10);
 float zb=smoothstep(.12,-.05,abs(fract(p.x*1.9+.5*sin(p.z*3.+p.x))-.5)-.14);d-=.03*zb*step(.25,p.y)+.022*n3(p*9.);
 float rim=length(vec2((p.x-.95)/2.12,p.z/1.32));float ruf=.09*sin(p.x*9.5+1.6*sin(p.x*2.))*smoothstep(.70,1.,rim);float fin=max(abs(p.y-.14-ruf)-.028,(rim-1.)*1.1);fin=max(fin,-(p.x+.70));d=smin(d,fin*.7,.05);
 float ey=length(q-vec3(-1.22,.34,.50))-.21;d=min(d,ey);d=max(d,-(length(vec3((q.x+1.22)*1.,abs(q.y-.36+.18*abs(q.x+1.22)),q.z-.72)*vec3(.55,3.2,1.))-.09));
 for(int i=0;i<4;i++){float f=float(i);vec3 A=vec3(-1.62,.30-.13*f,.10+.06*f),B=vec3(-2.35,.34-.20*f,.22+.10*f),C=vec3(-3.05+.05*f,-.02-.20*f+.15*sin(f*2.),.16+.16*f);d=smin(d,min(cp(q,A,B,.18,.13),cp(q,B,C,.13,.025)),.05);}
 return d*.62;}`,
};
K.basket = {
  cam: [-0.45, 0.2, 12.2],
  src: `${cap}
float map(vec3 p){p.y+=2.6;p.x+=.30*sin(p.y*.42)-.28;float H=5.05,y=clamp(p.y,0.,H);float Rr=.74+.48*smoothstep(0.,3.6,y);float r=length(p.xz),a=atan(p.z,p.x)+.13;
 float n=14.;float cw=6.28318*Rr/n,g=.50;vec2 u=vec2(a/6.28318*n,p.y/g);vec2 k=fract(u)-.5;vec2 f=abs(k);
 // straight threads, up and round, and a slanting pair across every other square
 float up=length(vec2((.5-f.x)*cw,r-Rr))-.058,ro=length(vec2((.5-f.y)*g,r-Rr))-.050;vec2 c=floor(u);float odd=mod(c.x+c.y,2.);float di=length(vec2(abs(odd<.5?k.x-k.y:k.x+k.y)*min(cw,g)*.70,r-Rr-.05))-.036;
 float d=min(up,min(ro,di));float sp=abs(fract(a/6.28318+p.y*.27)-.5)*2.;d=min(d,length(vec2(r-Rr-.12,(1.-sp)*1.6))-.075);d-=.010*n3(p*14.);
 d=max(d,max(-p.y,p.y-H));vec2 s=abs(fract(p.xz*2.6)-.5)/2.6;float ly=p.y-H-.16*(1.-r*r/(Rr*Rr));float lid=max(length(vec2(min(.5/2.6-s.x,.5/2.6-s.y),ly))-.045,r-Rr);d=min(d,lid);d=min(d,length(vec2(r-Rr,p.y-H))-.085);
 float an=(a/6.28318)*26.;float w=.72*(1.-.10*clamp(-p.y,0.,1.)+.10*sin(floor(an)*7.));float hair=length(vec2((fract(an)-.5)*.17,r-w+.10*sin(p.y*6.+floor(an)*2.)))-.030;hair=max(hair,max(p.y-.35,-p.y-.70+.25*sin(floor(an)*3.)));d=min(d,hair);
 return d*.55;}`,
};
K.funnel = {
  cam: [-0.4, 0.46, 11.6],
  src: `${cap}
float cupp(vec3 p,vec3 o,float h,float r,float s){vec3 q=p-o;q.x-=.10*q.y*sin(s);q.z-=.08*q.y*cos(s);float a=atan(q.z,q.x);float t=clamp(q.y/h,0.,1.);float rr=r*(.26+.80*pow(t,1.5))*(1.+.10*sin(a*3.+s)+.05*sin(a*7.+s*3.)*t);float top=h*(1.+.10*sin(a*2.+s)+.07*sin(a*5.+s));float l=length(q.xz);float d=abs(l-rr)-.085-.03*n3(p*7.);d=max(d,max(q.y-top,-q.y));
 vec3 v=vor(vec2(a*rr*3.4,q.y*3.4));d+=.05*smoothstep(.30,.10,v.x);return d;}
float map(vec3 p){p.y+=2.05;float d=cupp(p,vec3(-.35,0.,.15),3.5,1.55,.6);d=smin(d,cupp(p,vec3(1.35,0.,-.15),2.6,1.15,2.4),.12);d=smin(d,cupp(p,vec3(.75,0.,1.15),1.75,.90,4.1),.10);d=smin(d,cupp(p,vec3(-1.75,0.,.45),1.9,.85,5.3),.10);
 d=smin(d,min(cp(p,vec3(-1.2,1.3,.7),vec3(-2.0,1.9,1.05),.20,.16),cp(p,vec3(1.9,1.2,.2),vec3(2.55,1.65,.35),.18,.14))-.03*n3(p*7.),.12);
 d=smin(d,el(p-vec3(0.,-.10,.2),vec3(2.4,.34,1.4))-.08*n3(p*3.),.16);return d*.52;}`,
};
