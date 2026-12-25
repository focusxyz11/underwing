// Closer drawings of the jumpers and the shakers. Same handles as before, better bodies.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/dot(h,h),0.,1.);return length(q-h*t)-mix(r1,r2,t);}float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.55,min(1.,k));}vec3 pol(float a,float l,float z){return vec3(cos(a)*l,sin(a)*l,z);}`;
// P.x = kind (0 hopper, 1 roach, 2 stick), P.y = hind leg folded to straight, P.z = off the ground, P.w = 1 lantern bug, 2 planthopper
K.jumpers = {
  cam: [-0.62, 0.26, 11],
  src:
    cap +
    `
float hull(vec3 p,float x0,float x1,float w,float h,float b,float pk,float e){float u=clamp((p.x-x0)/(x1-x0),0.,1.);float f=pow(4.*u*(1.-u),.5);float s=smoothstep(0.,pk,u)*(1.-.86*smoothstep(pk,1.,u));s=mix(s,f,.35);float W=max(.05,w*s),H=max(.05,(p.y>0.?h:b)*s);float q=pow(pow(abs(p.z)/W,e)+pow(abs(p.y)/H,e),1./e);float d=(q-1.)*min(W,H)*.72;return max(d,max(x0-p.x,p.x-x1));}
float leg(vec3 l,vec3 a,vec3 b,vec3 c,vec3 e,float r){float d=cp(l,a,b,r,r*.62);d=min(d,cp(l,b,c,r*.52,r*.30));return min(d,cp(l,c,e,r*.30,r*.20));}
float map(vec3 p){float k=P.x,s=P.y,az;float G=-1.95;
 // the hind leg, first: it says how high the body stands
 bool hop=k<.5;float fl=hop?1.05:k<1.5?1.75:2.15,tl=hop?1.75:k<1.5?2.0:2.35;float fa=hop?mix(3.02,5.55,s):mix(.62,-.62,s),ta=hop?mix(6.1,5.5,s):mix(-2.0,-.80,s);
 vec3 h0=hop?vec3(.25,-.52,.36):k<1.5?vec3(.35,-.22,.42):vec3(.0,-.12,.17);vec3 kn=h0+pol(fa,fl,hop?.42:.30),ft=kn+pol(ta,tl,.10);vec3 to=ft+vec3(.34,-.03,.05);
 float up=G-min(ft.y,-.85)+P.z*1.15;float gr=p.y-G+.045*fb(p.xz*4.)-.0;p.y-=up;p.x-=k<.5?(P.w>.5&&P.w<1.5?.42:.05):k<1.5?.1:.35;p.xy=R(-.40*P.z*(k<1.5?1.:.6)-.05)*p.xy;az=abs(p.z);vec3 l=vec3(p.x,p.y,az);float d;
 if(hop){float w2=step(1.5,P.w);
  // wings: a steep roof with a ridge, veins and a seam
  vec3 q=p-vec3(0.,-.02,0.);float wd=hull(q,-1.45,2.75,mix(1.02,1.12,w2),mix(.98,1.22,w2),.42,.34,mix(1.35,1.6,w2));float u=(q.x+1.45)/4.2;float v=az/max(.1,1.-.55*u);float ve=0.;for(int i=0;i<4;i++){float f=float(i);float c=.20+.20*f+.10*sin(u*4.+f)-.25*f*.2*u;ve=max(ve,smoothstep(.030,.0,abs(v-c)));}ve*=smoothstep(.12,.22,u)*step(-.1,q.y);float cr=smoothstep(.05,.0,abs(fract(q.x*mix(1.1,2.6,w2)+v*.9)-.5)-.46)*0.+smoothstep(.06,.02,abs(fract(u*mix(3.,7.,w2)+v*1.3)-.5))*step(.45,u)*step(-.1,q.y);wd-=.035*ve+.022*cr;wd=max(wd,-(q.y+.40));d=wd;
  // belly in rings
  float be=el(p-vec3(.35,-.38,0.),vec3(1.75,.52,.62));be+=.030*smoothstep(.36,.5,abs(fract(p.x*2.4)-.5));d=min(d,be);
  // the shield behind the head, with its triangle
  float sh=el(p-vec3(-1.05,.10,0.),vec3(.92,.76,.98));sh=max(sh,-(p.y+.35));sh=max(sh,p.x+.42+az*.55-.35);sh+=.018*n2(p.xz*14.);float tr=max(el(p-vec3(-.45,.36,0.),vec3(.75,.56,.62)),az-.36+.62*(p.x+.75));d=min(d,min(sh,tr));
  // blunt face, swollen and striped where the pump muscles sit
  float he=el(p-vec3(-1.62,-.08,0.),vec3(.62,.50,.86));float fr=el(p-vec3(-1.86,-.30,0.),vec3(.44,.46,.46));fr-=.022*abs(sin((p.y+az*.5)*17.))*smoothstep(.05,.16,az);d=smin(d,he,.05);d=smin(d,fr,.06);d=min(d,cp(l,vec3(-1.72,-.62,.0),vec3(-1.0,-.86,.0),.10,.04));
  vec3 e=l-vec3(-1.66,.10,.76);d=min(d,el(e,vec3(.30,.27,.24))-.010*sin(e.x*46.)*sin(e.y*46.));d=min(d,cp(l,vec3(-2.05,-.02,.42),vec3(-2.32,.10,.62),.045,.03));d=min(d,cp(l,vec3(-2.32,.10,.62),vec3(-2.75,.42,.86),.018,.006));
  if(P.w>.5&&P.w<1.5){float t=clamp((-1.9-p.x)/1.5,0.,1.);vec3 c=vec3(p.x,p.y-(.0+1.55*t*t+.25*t),p.z);d=smin(d,max(cp(p,vec3(-1.85,.02,0.),vec3(-2.50,.30,0.),.25,.16),-9.),.12);d=smin(d,cp(p,vec3(-2.50,.30,0.),vec3(-2.95,.72,0.),.16,.11),.05);d=smin(d,cp(p,vec3(-2.95,.72,0.),vec3(-3.10,1.22,0.),.11,.13),.05);}
  for(int i=0;i<2;i++){float f=float(i);vec3 a=vec3(-1.25+.62*f,-.55,.34),b=a+vec3(-.38+.18*f,-.02,.62),c=b+vec3(-.22+.10*f,clamp((G-up-b.y)*mix(1.,.7,P.z),-1.05,-.42),.16);d=min(d,leg(l,a,b,c,c+vec3(-.24,-.02,.05),.115));}
 }else if(k<1.5){ // a flat roach: shield over the head, folded overlapping wings, long feelers
  float ov=p.z>0.?.0:.035;d=hull(p-vec3(0.,.0,0.),-1.35,2.65,1.02,.50,.34,.36,2.);float v=az;float ve=0.;for(int i=0;i<5;i++){float f=float(i);ve=max(ve,smoothstep(.028,.0,abs(v-(.12+.17*f)*(1.-.42*smoothstep(0.,2.6,p.x))))*step(0.,p.y));}ve=max(ve,smoothstep(.05,.02,abs(p.z-.16+.10*p.x)));d-=.024*ve*step(-.6,p.x)+ov*step(0.,p.y);d+=.026*smoothstep(.38,.5,abs(fract(p.x*2.)-.5))*step(p.y,-.05);
  float sh=max(el(p-vec3(-1.22,.10,0.),vec3(.80,.50,.98)),-(p.y+.12));d=min(d,sh);d=min(d,el(p-vec3(-1.85,-.10,0.),vec3(.46,.46,.52)));vec3 e=l-vec3(-1.90,.02,.44);d=min(d,length(e)-.25);d=min(d,cp(l,vec3(-2.2,.02,.18),vec3(-2.75,.75,.55),.035,.022));d=min(d,cp(l,vec3(-2.75,.75,.55),vec3(-2.55,1.7,1.15),.022,.012));
  for(int i=0;i<2;i++){float f=float(i);vec3 a=vec3(-1.15+.75*f,-.28,.40),b=a+vec3(-.42+.25*f,.10,.72),c=b+vec3(-.25+.20*f,min(-.5,(G-up-b.y)*mix(1.,.6,P.z)),.22);d=min(d,leg(l,a,b,c,c+vec3(-.26,-.02,.06),.11));}
  d=min(d,cp(l,vec3(2.45,.02,.16),vec3(2.95,.16,.34),.06,.02));
 }else{ // a stick with a long face: eyes near the top, small feelers
  float y=p.y-.10*sin(p.x*.5);vec3 q=vec3(p.x,y,p.z);d=cp(q,vec3(-1.5,.04,0.),vec3(2.9,-.02,0.),.235,.10);d+=.022*smoothstep(.40,.5,abs(fract(p.x*1.7)-.5))-.012*n2(p.xy*vec2(7.,18.));d=smin(d,cp(q,vec3(-1.45,.06,0.),vec3(-2.75,.62,0.),.20,.17),.10);d=smin(d,cp(q,vec3(-2.75,.62,0.),vec3(-3.25,.92,0.),.15,.05),.05);d=smin(d,cp(q,vec3(-2.30,.42,0.),vec3(-2.05,.05,0.),.18,.11),.08);d=min(d,length((l-vec3(-2.72,.72,.15))*vec3(1.,1.1,1.))-.13);d=min(d,cp(l,vec3(-2.9,.80,.10),vec3(-3.15,1.22,.32),.028,.014));
  for(int i=0;i<2;i++){float f=float(i);vec3 a=vec3(-1.35+.72*f,-.08,.16),b=a+vec3(-.42+.35*f,.42,.72),c=b+vec3(-.12+.12*f,min(-.6,(G-up-b.y)*mix(1.,.6,P.z)),.20);d=min(d,leg(l,a,b,c,c+vec3(-.24,-.02,.06),.075));}}
 float r=hop?.17:k<1.5?.20:.17;d=smin(d,cp(l,h0,kn,r*1.12,r*.62),.05);d=min(d,length(l-kn)-r*.78);float t=clamp(dot(l-kn,ft-kn)/dot(ft-kn,ft-kn),0.,1.);d=min(d,cp(l,kn,ft,r*.50,r*.34));vec3 dir=normalize(ft-kn);vec3 nn=vec3(-dir.y,dir.x,0.);for(int i=0;i<3;i++){float f=.45+.22*float(i);vec3 a=mix(kn,ft,f);d=min(d,cp(l,a,a+(dir*.5-nn)*.20+vec3(0.,0.,.05),.035,.006));}d=min(d,cp(l,ft,to,r*.34,r*.18));
 return min(d*.62,gr*.8);}`,
};
// P.x = kind (mouse 0, rat .3, dog .62, bear 1), P.y = how far the skin runs round, P.z = drops flying
K.beast = {
  cam: [-0.72, 0.2, 11.2],
  src:
    cap +
    `
float fur(vec3 q,float a){float s=q.x*.92-q.y*.42,c=q.y*.92+q.x*.42;float w=n2(vec2(s*1.3,c*1.3+q.z*1.7))*1.2;float f=n2(vec2(s*1.5+w,c*6.5+q.z*5.5)),g=n2(vec2(s*3.4+w,c*17.+q.z*14.));return a*(f*1.15+.42*g-.75);}
float limb(vec3 l,vec3 a,vec3 b,vec3 c,vec3 e,vec4 r){float d=cp(l,a,b,r.x,r.y);d=smin(d,cp(l,b,c,r.y,r.z),.06);return smin(d,cp(l,c,e,r.z,r.w),.05);}
float map(vec3 p){float k=P.x;p.x-=k<.45?.28:k<.8?.42:.40;float d=9.,G=-2.15;float gr=p.y-G+.035*fb(p.xz*3.);float t=clamp((p.x+2.3)/4.7,0.,1.),tw=P.y*sin(3.14159*t);vec3 q=p;float ax=k<.45?-.75:.35;q.y-=ax;q.yz=R(tw)*q.yz;q.y+=ax;vec3 l=vec3(p.x,p.y,abs(p.z));vec3 h;float he,ea,F;
 if(k<.45){float m=1.-smoothstep(0.,.3,k); // mouse m=1, rat m=0: a crouched, arched back
  float x=mix(1.,.90,m);vec3 r=q/vec3(x,1.,1.);d=el(r-vec3(.95,-.72,0.),vec3(1.50,mix(1.18,1.32,m),mix(1.0,1.14,m)));d=smin(d,el(r-vec3(-.55,-.86,0.),vec3(1.30,mix(.94,1.02,m),.88)),.42);d+=fur(q,.075);
  d=smin(d,el(l-vec3(1.15,-1.30,.72),vec3(.82,.72,.42))+fur(q+3.,.03),.10); // haunch
  h=p-vec3(mix(-2.05,-1.75,m),-.88,0.);h.yz=R(-P.y*.55)*h.yz;float az=abs(h.z);he=el(h,vec3(.86,.62,.60));he=smin(he,cp(h,vec3(-.45,-.08,0.),vec3(-1.18,-.36,0.),.40,.13),.20);he+=.012*n2(h.xy*vec2(9.,22.));he=min(he,length(h-vec3(-1.27,-.34,0.))-.105);he=min(he,length(vec3(h.x+.50,h.y-.17,az-.41))-mix(.10,.125,m));
  float es=mix(.36,.56,m);vec3 e=vec3(h.x-.30,h.y-.56-.25*m,az-.46);e.xz=R(-.55)*e.xz;ea=max(el(e,vec3(.16,es,es*.86)),-el(e+vec3(.13,.0,0.),vec3(.16,es*.80,es*.68)));
  for(int i=0;i<3;i++){float f=float(i)-1.;ea=min(ea,cp(vec3(h.xy,az),vec3(-1.05,-.32,.12),vec3(-1.35-.1*f,-.25+.32*f,1.15),.012,.004));}
  d=smin(d,he,.22);d=min(d,ea);d=min(d,cp(l,vec3(1.0,-1.98,.95),vec3(.15,-2.05,1.02),.14,.09));d=min(d,cp(l,vec3(-1.05,-1.55,.42),vec3(-1.30,-2.02,.50),.16,.09));d=min(d,cp(l,vec3(-1.30,-2.04,.50),vec3(-1.62,-2.07,.54),.09,.05));
  vec3 a=vec3(2.25,-1.60,0.),b=vec3(3.1,-2.03,.35),c=vec3(3.3,-2.06,1.5),g=vec3(2.3,-2.06,2.35);float ta=cp(p,a,b,mix(.17,.11,m),mix(.13,.085,m));ta=smin(ta,cp(p,b,c,mix(.13,.085,m),mix(.10,.06,m)),.08);ta=smin(ta,cp(p,c,g,mix(.10,.06,m),.03),.08);d=smin(d,ta+.008*sin(p.x*40.+p.z*40.),.06);
 }else if(k<.8){ // a dog: deep chest, tucked belly, standing on its toes
  d=el(q-vec3(-.75,.22,0.),vec3(1.12,1.02,.70));d=smin(d,el(q-vec3(.55,.52,0.),vec3(1.40,.66,.54)),.40);d=smin(d,el(q-vec3(1.55,.48,0.),vec3(.78,.74,.58)),.30);float nk=cp(p,vec3(-1.25,.70,0.),vec3(-2.05,1.50,0.),.66,.44);d=smin(d,nk,.30);d+=fur(q,.085)*smoothstep(-2.6,-1.7,p.x);
  h=p-vec3(-2.38,1.72,0.);h.yz=R(-P.y*.60)*h.yz;h.xy=R(-.10)*h.xy;float az=abs(h.z);he=el(h,vec3(.60,.50,.48));he=smin(he,cp(h,vec3(-.38,-.13,0.),vec3(-1.12,-.24,0.),.31,.215),.10);he=smin(he,cp(h,vec3(-.30,-.34,0.),vec3(-.98,-.43,0.),.20,.12),.04);he=max(he,-(cp(vec3(h.xy,az),vec3(-.45,-.345,.30),vec3(-1.25,-.375,.16),.022,.022)));he=min(he,el(h-vec3(-1.31,-.13,0.),vec3(.12,.12,.16)));he=min(he,length(vec3(h.x+.40,h.y-.13,az-.30))-.085);he=smin(he,length(vec3(h.x+.34,h.y-.27,az-.24))-.13,.08);
  vec3 e=vec3(h.x-.12,h.y+.02,az-.50);e.yz=R(-.16-P.y*.5*sign(h.z))*e.yz;ea=el(e-vec3(.03,-.12,.02),vec3(.27,.56,.085));ea=smin(ea,cp(e,vec3(.05,.36,-.10),vec3(.02,.10,.0),.13,.10),.08);d=smin(d,he,.14);d=min(d,ea);
  float g=limb(l,vec3(-1.05,-.05,.42),vec3(-.78,-.72,.46),vec3(-.98,-1.52,.44),vec3(-1.04,-1.90,.44),vec4(.40,.22,.145,.145));g=smin(g,el(l-vec3(-1.20,-2.0,.44),vec3(.34,.15,.21)),.07);float g2=limb(l,vec3(1.52,.22,.36),vec3(1.10,-.62,.46),vec3(1.98,-1.18,.42),vec3(1.86,-1.90,.42),vec4(.56,.30,.135,.135));g2=smin(g2,el(l-vec3(1.68,-2.0,.42),vec3(.34,.15,.20)),.07);F=fur(p.yxz*vec3(-1.,1.,1.)+5.,.035)*smoothstep(-1.7,-.7,p.y);d=smin(d,min(g,g2)+F,.14);
  float ta=cp(p,vec3(2.2,.75,0.),vec3(2.95,.70,.12),.20,.19);ta=smin(ta,cp(p,vec3(2.95,.70,.12),vec3(3.55,1.35,.30),.19,.08),.12);d=smin(d,ta+fur(p,.07),.12);
 }else{ // a bear: a hump over the shoulders, flat feet
  d=el(q-vec3(-.70,.22,0.),vec3(1.45,1.22,1.02));d=smin(d,el(q-vec3(1.10,.22,0.),vec3(1.50,1.24,1.05)),.45);d=smin(d,el(q-vec3(-1.00,1.10,0.),vec3(.85,.52,.55)),.40);d=smin(d,cp(p,vec3(-1.35,.62,0.),vec3(-2.30,.62,0.),.92,.68),.35);d+=fur(q*.86,.115)*smoothstep(-3.0,-2.0,p.x);
  h=p-vec3(-2.62,.62,0.);h.yz=R(-P.y*.50)*h.yz;float az=abs(h.z);he=el(h,vec3(.82,.74,.78));he=smin(he,cp(h,vec3(-.42,-.18,0.),vec3(-.98,-.28,0.),.43,.31),.10);he=max(he,-(cp(vec3(h.xy,az),vec3(-.55,-.46,.40),vec3(-1.26,-.50,.18),.022,.022)));he=min(he,el(h-vec3(-1.25,-.15,0.),vec3(.14,.15,.20)));he=min(he,length(vec3(h.x+.60,h.y-.12,az-.40))-.08);he+=.016*n2(h.xy*vec2(8.,20.));vec3 e=vec3(h.x-.20,h.y-.70,az-.54);ea=max(el(e,vec3(.17,.29,.29)),-el(e+vec3(.14,0.,0.),vec3(.14,.20,.20)));d=smin(d,he,.18);d=min(d,ea);
  float g=limb(l,vec3(-1.05,-.10,.60),vec3(-.88,-.85,.64),vec3(-1.05,-1.60,.62),vec3(-1.08,-1.88,.62),vec4(.60,.46,.36,.34));g=smin(g,el(l-vec3(-1.28,-1.98,.62),vec3(.54,.19,.36)),.09);float g2=limb(l,vec3(1.45,-.05,.56),vec3(1.22,-.95,.66),vec3(1.72,-1.62,.62),vec3(1.62,-1.90,.62),vec4(.86,.54,.36,.33));g2=smin(g2,el(l-vec3(1.30,-1.99,.62),vec3(.66,.18,.36)),.09);for(int i=0;i<4;i++){float z=.40+.15*float(i);g=min(g,cp(l,vec3(-1.74,-1.99,z),vec3(-1.98,-2.10,z),.045,.012));g2=min(g2,cp(l,vec3(.70,-2.0,z),vec3(.48,-2.10,z),.045,.012));}d=smin(d,min(g,g2)+fur(p.yxz*vec3(-1.,1.,1.)+5.,.06)*smoothstep(-1.95,-1.2,p.y),.20);d=smin(d,length(p-vec3(2.62,.35,0.))-.24+fur(p,.06),.14);}
 if(P.z>.5){for(int n=0;n<16;n++){float f=float(n);float an=h1(f+1.)*6.28;float rr=1.75+1.7*h1(f+7.);vec3 c=vec3(-1.6+4.1*h1(f+3.),max(-1.9,ax+.2+cos(an)*rr),sin(an)*rr*.8);d=min(d,length(p-c)-.045-.10*h1(f+5.)*h1(f+6.));}}
 return min(d*.55,gr*.8);}`,
};
