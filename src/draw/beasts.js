// Animals seen from the side, from their weight and, where somebody measured it, their length. How long the legs, ears and tail are
// for the body is by family (src/looks.js) ≈.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/max(1e-6,dot(h,h)),0.,1.);return length(q-h*t)-mix(r1,r2,t);}
float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.55,min(1.,k));}
`,
  // the hair lies back along the body; spines stand; plates and scales are cut in rows
  coat = `float coat(vec3 q,float b,float c){vec3 u=q/b;if(c<.5){float s=u.x*.92-u.y*.42,t=u.y*.92+u.x*.42;float w=n2(vec2(s*1.4,t*1.4+u.z*1.7))*1.2;return .055*b*(n2(vec2(s*1.6+w,t*7.+u.z*6.))*1.15+.42*n2(vec2(s*3.6+w,t*18.+u.z*15.))-.75);}
 if(c<1.5)return .016*b*(n3(u*5.)-.5);
 if(c<2.5){float an=atan(u.z,u.y+.2);vec2 g=vec2(u.x*5.,an*5.);vec2 f=fract(g+vec2(.5*step(1.,mod(g.y,2.)),0.))-.5;return -.24*b*smoothstep(.42,.0,length(f))*smoothstep(-.55,.05,u.y)+.03*b;}
 if(c<3.5)return .05*b*smoothstep(.30,.5,abs(fract(u.x*2.6)-.5))*smoothstep(-.6,-.2,u.y);
 {vec2 g=vec2(u.x*3.6,atan(u.z,u.y)*3.);float o=mod(floor(g.y),2.);vec2 f=vec2(fract(g.x+.5*o),fract(g.y)-.5);return -.07*b*smoothstep(.62,.30,length(vec2(f.x*.8,f.y)))*(1.-f.x*.6);}}
`;
// P=[half length of the trunk, half its depth, legs, stance + how much larger the hind end is]
// Q=[neck, how steep it stands, head, snout] X=[ears: below 0 they are pointed, tail: below 0 it is carried up, how thick the tail is, coat]
// stance: 0 on its toes, 1 crouched, 2 upright on its hind legs, 3 long arms, 4 legs out to the side, 5 fins, 6 hanging from a branch, 7 an ape on its knuckles
K.walk = {
  cam: [-0.42, 0.16, 11],
  src: `${cap}${coat}
float limb(vec3 l,vec3 a,vec3 k,vec3 f,vec3 r){float d=cp(l,a,k,r.x,r.y);return smin(d,cp(l,k,f,r.y,r.z),.25*r.y);}
float map(vec3 p){float a=P.x,b=P.y,g=P.z,fm=floor(P.w),hb=fract(P.w)*2.,n=Q.x,na=Q.y,r=Q.z,s=Q.w,T=abs(tint.y),tt=tint.z,ea0=abs(tint.x),W=tint.w,ct=W>11.5?0.:W>4.5?1.:W,ape=step(6.5,fm);if(ape>.5)fm=3.;
 float hang=step(5.5,fm)*(1.-ape);if(hang>.5){fm=3.;p.y=-p.y;}
 float pt=fm==2.?-.92:fm==3.?-.20-.30*ape:fm==1.?-.06:0.;vec2 up=vec2(-sin(pt),cos(pt)),fw=vec2(-cos(pt),-sin(pt));
 // where things are, seen from the side: along the back and up from the middle of the trunk
 vec2 nb=fw*.80*a+up*.22*b,nd=vec2(-cos(na),sin(na)),hc=nb+nd*(n+r*.55);float gy=fm==5.?-1.05*b:fm==4.?-.95*b:-(.50*b+g)-(fm==2.?.62*a:0.);
 vec2 tb=-fw*.90*a+up*.12*b;float te=fm==2.?.80:.92;
 float x0=hc.x-r*1.1-s,x1=max(tb.x+te*T,a),y1=max(b,hc.y+.9*r+ea0*.9);if(tint.y<-.01){x1=max(tb.x+.42*T,a);y1=max(y1,tb.y+.92*T);}p.x+=(x0+x1)*.5;p.y+=(gy+y1)*.5;
 vec3 l=vec3(p.xy,abs(p.z));float wz=fm==4.?b*1.18:b*.84,hy=fm==4.?.80:1.;
 vec3 q=vec3(-dot(p.xy,fw),dot(p.xy,up),p.z);float d=el(q,vec3(a,b*.94*hy,wz*.96));d=smin(d,el(q-vec3(-.48*a,-.06*b,0.),vec3(.58*a,b*.94*hy,wz*.92)),.35*b);
 d=smin(d,el(q-vec3(.46*a,.03*b,0.),vec3(.58*a,b*(.90+.22*hb)*hy,wz*(.92+.20*hb))),.35*b);if(fm==5.)d=smin(d,cp(q,vec3(.3*a,0.,0.),vec3(1.0*a,-.1*b,0.),.72*b,.24*b),.3*b);
 if(ct>.1&&ct<.5)d=smin(d,el(q-vec3(.10*a,1.02*b,0.),vec3(.46*a,.50*b,.36*b)),.30*b);
 // neck, head, snout, ears, eyes
 float nr=min(b*.66,max(r*.92,b*.34));d=smin(d,cp(p,vec3(nb-nd*.1*a,0.),vec3(hc,0.),nr,min(nr,r*.80)),.32*b);d+=coat(q,b,ct)*smoothstep(-1.18*a,-.80*a,q.x+.0*b);
 vec3 h=p-vec3(hc,0.);float az=abs(h.z);float he=el(h,vec3(r*1.12,r*.90,r*.84));float sn=s/r;vec3 nz=vec3(-(r*.62+s),-.30*r-.10*s,0.);he=smin(he,cp(h,vec3(-.42*r,-.12*r,0.),nz,r*.56,max(.075*r,r*(sn>1.6?.13:ct>.9&&ct<1.1?.37:.27))),.22*r);
 if(ct<1.5||ct>3.5)he+=.030*r*(n2(h.xy/r*vec2(5.,15.))-.5);he=min(he,length(h-nz+vec3(.10*r,-.06*r,0.))-.15*r*(sn>1.6?.6:1.));he=min(he,length(vec3(h.x+.40*r,h.y-.18*r,az-.66*r))-.135*r);
 float e=ea0;if(e>.05*r){vec3 v=fm==3.&&tint.x>0.?vec3(h.x-.22*r,h.y-.10*r-.30*e,az-.80*r-.12*e):vec3(h.x-.34*r,h.y-.62*r-.42*e,az-.52*r-.10*e);v.xz=R(-.45)*v.xz;v.yz=R(.18)*v.yz;float pn=tint.x<0.?clamp(1.05-.95*(v.y+.42*e)/e,.10,1.15):1.;float ea=max(el(v,vec3(.20*e+.02*r,.56*e,.38*e*pn)),-el(v+vec3(.15*e,-.02*e,0.),vec3(.18*e,.44*e,.27*e*pn)));he=min(he,ea);}
 if(W>4.5){float wl=fract(W)*3.*r;
  if(W<6.){vec3 v=vec3(h.x-.62*r,h.y+.05*r+.12*r*sin(h.x/r*2.),az-.80*r-.28*max(0.,h.x-.1*r));he=min(he,el(v,vec3(.92*r,1.08*r,.10*r)));vec3 A=vec3(-.70*r,-.05*r,0.),B=vec3(-1.22*r,-1.15*r,0.),C=vec3(-1.10*r,-2.35*r,0.),D=vec3(-1.48*r,-2.95*r,0.);float t=smin(cp(h,A,B,.50*r,.33*r),cp(h,B,C,.33*r,.21*r),.12*r);t=smin(t,cp(h,C,D,.21*r,.13*r),.1*r)+.018*r*sin(h.y/r*24.);he=smin(he,t,.22*r);vec3 k=vec3(h.xy,az);he=min(he,smin(cp(k,vec3(-.72*r,-.42*r,.36*r),vec3(-1.25*r,-1.05*r,.52*r),.12*r,.09*r),cp(k,vec3(-1.25*r,-1.05*r,.52*r),vec3(-1.95*r,-1.0*r,.46*r),.09*r,.03*r),.08*r));d+=.012*b*(n3(q/b*9.)-.5);}
  else if(W<7.){he=min(he,cp(h,vec3(-.55*r-.80*s,.28*r,0.),vec3(-.95*r-.95*s,1.25*r,0.),.24*r,.03*r));he=min(he,cp(h,vec3(-.42*r-.25*s,.46*r,0.),vec3(-.55*r-.35*s,.98*r,0.),.20*r,.04*r));d+=.045*b*(smoothstep(.10,.0,abs(q.x+.50*a+.12*q.y)/b)+smoothstep(.10,.0,abs(q.x-.42*a-.10*q.y)/b));}
  else if(W<8.){vec3 k=vec3(h.xy,az),A=vec3(.02*r,.72*r,.30*r),B=vec3(.22*r+.10*wl,.72*r+.62*wl,.42*r),C=vec3(.30*r+.62*wl,.72*r+.92*wl,.50*r);he=min(he,smin(cp(k,A,B,.17*r,.12*r),cp(k,B,C,.12*r,.04*r),.05*r)+.016*r*sin(k.y/r*26.));}
  else if(W<9.||W>11.5){vec3 k=vec3(h.xy,az),A=vec3(.12*r,.68*r,.30*r),B=vec3(.10*r,.66*r,.62*r+.55*wl),C=vec3(-.10*r,.70*r+.62*wl,.72*r+.72*wl);he=min(he,smin(cp(k,A,B,.17*r,.13*r),cp(k,B,C,.13*r,.03*r),.06*r));}
  else if(W<10.){vec3 v=vec3(h.x-.42*r,h.y-.12*r,az-.92*r-.25*max(0.,-h.y));float an=atan(v.y,-v.x),tk=mix(.30,.10,clamp(.5+an/6.2831,0.,1.))*r;float t=length(vec2(length(v.xy)-.62*r,v.z))-tk+.02*r*sin(an*22.);he=min(he,max(t,-(v.x+.62*r*step(0.,-v.y)-.0)*step(2.6,abs(an))));}
  else if(W<11.){vec3 k=vec3(h.xy,az);he=min(he,cp(k,vec3(-.62*r-.6*s,-.35*r,.26*r),vec3(-.72*r-.6*s,-1.55*r,.30*r),.11*r,.05*r));}
  else{vec3 v=vor(vec2(q.x,q.y+.4*q.z)/b*1.55+3.);d-=.040*b*smoothstep(.05,.13,v.y);he=min(he,cp(vec3(h.xy,az),vec3(.10*r,.70*r,.28*r),vec3(.22*r,1.15*r,.30*r),.11*r,.13*r));}
 }
 d=smin(d,he,.20*r);
 // legs
 float th=max(.060*b,.105*b+.040*g);if(fm==5.){vec3 v=l-vec3(-.42*a,-.55*b,.72*wz);v.xy=R(-.75)*v.xy;d=smin(d,el(v-vec3(.0,-.42*b,.25*b),vec3(.22*b,.62*b,.075*b)),.08*b);vec3 w=l-vec3(1.02*a,-.12*b,0.);d=smin(d,el(w-vec3(.30*b,0.,.18*b),vec3(.48*b,.07*b,.30*b)),.10*b);return d*.6;}
 if(fm==4.){float yy=gy;for(int i=0;i<2;i++){float f=float(i);float sx=mix(-.62,.60,f)*a;vec3 A=vec3(sx,-.18*b,.80*wz),E=A+vec3(mix(-.18,.34,f)*g,.16*b,.60*g),F=vec3(E.x+mix(-.42,-.10,f)*g,yy,E.z+.42*g);d=smin(d,limb(l,A,E,F,vec3(.30,.19,.12)*max(b*.62,.42*g)),.10*b);for(int j=0;j<4;j++){float k=float(j)-1.5;d=min(d,cp(l,F,F+vec3(-.32*g,.0,k*.13*g),.05*g,.022*g));}}}
 else{vec2 sh=fw*.60*a-up*.30*b,hp=-fw*.56*a-up*.14*b;float z=.52*wz;
  if(fm==2.){vec3 A=vec3(sh,z),E=A+vec3(-.30*b,-.52*b,.05*b),F=E+vec3(-.52*b,-.12*b,-.05*b);d=smin(d,limb(l,A,E,F,vec3(.20,.13,.08)*b),.08*b);vec3 H=vec3(hp,z),N=vec3(H.x-.62*b-.15*g,H.y-.20*g,z+.12*b),J=vec3(H.x+.34*g,gy+.10*g,z+.05*b),D=vec3(J.x-1.05*g,gy,z+.08*b);d=smin(d,cp(l,H,N,.62*b,.40*b),.15*b);d=smin(d,limb(l,N,J,D,vec3(.32*b,.13*b,.09*b)),.08*b);}
  else if(fm==1.){vec3 A=vec3(sh.x,sh.y,z),F=vec3(sh.x-.10*b,gy,z+.10*b);d=smin(d,limb(l,A,mix(A,F,.5)+vec3(.12*g,0.,.05*b),F,vec3(.26*b,.15*b,.085*b)),.10*b);d=smin(d,cp(l,F,F+vec3(-.24*b,-.01*b,.03*b),.085*b,.045*b),.03*b);vec3 H=vec3(hp,z+.10*wz);d=smin(d,el(l-H-vec3(-.05*a,-.22*b,.06*b),vec3(.52*b,.52*b,.30*b)),.12*b);vec3 G=vec3(hp.x+.10*b,gy,z+.22*b);d=smin(d,limb(l,H+vec3(.05*b,-.4*b,0.),vec3(G.x+.22*b,gy+.42*g+.06*b,G.z),G,vec3(.26*b,.15*b,.085*b)),.08*b);d=smin(d,cp(l,G+vec3(.12*b,0.,0.),G+vec3(-.46*b,-.01*b,.03*b),.085*b,.05*b),.03*b);}
  else{float ar=fm==3.?1.12:1.;vec3 A=vec3(sh,z),F=vec3(sh.x-.02*a-(fm==3.?.35*b:0.),gy,z*.92);vec3 E=mix(A,F,.46)+vec3(.13*g,0.,.02*b);d=smin(d,limb(l,A,E,F,vec3(max(.30*b,th*1.7),th*1.08*ar,th*.68)),.16*b);vec3 H=vec3(hp,z),N=vec3(H.x-.16*g,mix(H.y,gy,.42),z+.05*b),J=vec3(H.x+.20*g,mix(H.y,gy,.70),z*.95),G=vec3(H.x+.08*g,gy,z*.92);float o=limb(l,H,N,J,vec3(max(.46*b,th*2.2),th*1.35,th*.80));o=smin(o,cp(l,J,G,th*.76,th*.66),.05*b);d=smin(d,o,.18*b);
   float ft=th*1.05;d=smin(d,el(l-F-vec3(-.45*ft,.18*ft,0.),vec3(1.25*ft,.62*ft,.82*ft)),.3*ft);d=smin(d,el(l-G-vec3(-.45*ft,.18*ft,0.),vec3(1.25*ft,.62*ft,.82*ft)),.3*ft);}}
 // tail
 if(T>.05*b){float lo=fm==1.||fm==4.?gy+tt*.6:tb.y-T*(fm==0.?.55:.30);lo=fm==2.?gy+tt:max(lo,gy+tt);vec3 B=vec3(tb,0.),C=vec3(tb.x+.42*T,mix(tb.y,lo,.72),.05*T),D=vec3(tb.x+.90*T,lo+(fm==3.?.25*T:0.),.22*T);if(tint.y<-.01){C=vec3(tb.x+.40*T,tb.y+.38*T,.0);D=vec3(tb.x+.20*T,tb.y+.88*T,.0);}float t=cp(p,B,C,min(tt*1.35,b*.7),tt);t=smin(t,cp(p,C,D,tt,tt*.38),tt*.8);if(ct<.5&&tt>.16*b)t+=coat(p,b,0.);d=smin(d,t,.16*b);}
 if(hang>.5)d=min(d,cp(p,vec3(-9.,gy-.10*b,0.),vec3(9.,gy-.16*b,.3),.13*b,.10*b)+.02*b*n3(p/b*5.));return d*.60;}`,
};
// a whale, a dolphin or a sea cow. P=[half length, half depth, beak, fin on its back] Q=[where that fin is, flipper, how blunt the head, half the width of the tail]
// X=[grooves in the throat, a mouth full of baleen, a paddle for a tail]
K.whale = {
  cam: [-0.62, 0.46, 11],
  src: `${cap}
float map(vec3 p){float a=P.x,b=P.y,S=Q.w;p.x+=.10*a;p.y-=.22*b+.4*max(0.,P.w-b);float u=clamp(p.x/a,-1.,1.),t=clamp((u+.35)/1.35,0.,1.);float f=u<-.35?sqrt(max(0.,1.-pow((u+.35)/-.65,mix(2.,3.2,Q.z)))):1.-.90*(1.-pow(1.-pow(t,1.5),1.25));
 float yc=.16*b*smoothstep(.2,1.,u);vec3 c=vec3(p.x-u*a,p.y-yc,p.z*mix(1.04,1.30,smoothstep(.3,1.,u)));float R0=b*f;float d=length(c)-R0;vec3 l=vec3(p.xy,abs(p.z));
 if(Q.z>.45)d=smin(d,el(p-vec3(-.80*a,.12*b,0.),vec3(.20*a,.66*b,.62*b)),.3*b);
 if(P.z>.01)d=smin(d,cp(p,vec3(-.86*a,-.18*b,0.),vec3(-a-P.z,-.26*b,0.),.34*b,.15*b),.16*b);
 float an=atan(-c.y,abs(c.z));if(tint.x>.5)d+=.022*b*smoothstep(.20,.5,abs(fract(an*7.)-.5))*smoothstep(-.25,.05,an)*smoothstep(.12,-.05,u);
 // the mouth, the eye
 float my=tint.y>.5?-.10*b+.34*b*pow(clamp((u+.98)/.52,0.,1.),1.)*step(u,-.46):-.20*b+.10*b*(u+1.)/.25;float mx=tint.y>.5?-.46:-.74;d+=.10*b*smoothstep(.055,.0,abs(p.y-my)/b)*smoothstep(mx+.03,mx,u);
 vec3 E=vec3((tint.y>.5?-.47:-.70)*a,(tint.y>.5?-.16:-.02)*b,0.);float ez=sqrt(max(0.,pow(b*(E.x/a<-.35?sqrt(max(0.,1.-pow((E.x/a+.35)/-.65,mix(2.,3.2,Q.z)))):1.),2.)-E.y*E.y))/1.04;d=min(d,length(l-vec3(E.xy,ez))-(tint.y>.5?.085:.10)*b);
 if(tint.z>.5||Q.z>.85&&Q.z<.95)d=smin(d,el(p-vec3(-.99*a,-.34*b,0.),vec3(.30*b,.36*b,.40*b)),.16*b);
 // the fin on its back, swept to the tail
 if(P.w>.01){float H=P.w,x0=Q.x*a,ut=clamp((x0/a+.35)/1.35,0.,1.),y0=yc+b*(x0/a<-.35?1.:1.-.90*(1.-pow(1.-pow(ut,1.5),1.25)))-.10*b;vec2 v=vec2(p.x-x0,p.y-y0)/H;float lead=(.62*pow(max(v.y,0.),1.25)-v.x)*.80,tr=v.x-(1.05-.46*v.y+.55*v.y*(v.y-1.)*.9);float z=abs(p.z)-.085*b*(1.-.6*clamp(v.y,0.,1.));float fin=max(max(max(lead,tr),max(v.y-1.,-v.y-.3))*H*.7,z);d=smin(d,fin,.05*b);}
 {vec3 v=l-vec3(-.50*a,-.52*b,.66*b);v.xy=R(-.55)*v.xy;v.yz=R(-.62)*v.yz;float L=Q.y;d=smin(d,el(v-vec3(.12*L,-.50*L,0.),vec3(.24*L,.62*L,.055*L+.02*b)),.10*b);}
 // the tail: two flukes that lie flat, or one round paddle
 if(tint.z>.5)d=smin(d,el(p-vec3(1.02*a,yc,0.),vec3(.26*a,.085*b,.62*S)),.12*b);else{float z=l.z/S;float fl=max(max((p.x-a)/S-(.40+.26*z-.24*smoothstep(.16,.0,z)),(.72*pow(z,1.2)-.24)-(p.x-a)/S),z-1.);d=smin(d,max(fl*S*.62,abs(p.y-yc-.10*S*z*z)-.075*b*(1.25-z)),.09*b);}
 return d*.58;}`,
};
// a person, standing. P=[height]
K.person = {
  cam: [-0.5, 0.05, 11],
  src: `${cap}
float map(vec3 p){float H=P.x;p.y+=.5*H;p/=H;vec3 l=vec3(p.xy,abs(p.z));float d=el(p-vec3(-.012,.935,0.),vec3(.062,.070,.050));d=smin(d,el(p-vec3(-.030,.905,0.),vec3(.036,.038,.034)),.02);d=min(d,length(l-vec3(-.004,.935,.050))-.012);d=smin(d,cp(p,vec3(.004,.80,0.),vec3(-.004,.895,0.),.034,.030),.02);
 d=smin(d,el(p-vec3(-.004,.735,0.),vec3(.068,.105,.098)),.04);d=smin(d,el(p-vec3(.0,.635,0.),vec3(.058,.085,.080)),.05);d=smin(d,el(p-vec3(.006,.535,0.),vec3(.070,.065,.094)),.05);
 d=smin(d,cp(l,vec3(.0,.800,.085),vec3(.006,.800,.115),.036,.034),.03);vec3 A=vec3(.006,.795,.118),E=vec3(.016,.640,.150),W=vec3(-.020,.500,.165);d=smin(d,smin(cp(l,A,E,.031,.022),cp(l,E,W,.023,.014),.012),.012);d=smin(d,el(l-vec3(-.028,.455,.168),vec3(.022,.045,.011)),.012);
 vec3 hp=vec3(.006,.515,.050),N=vec3(-.004,.285,.052),F=vec3(.012,.045,.054);d=smin(d,smin(cp(l,hp,N,.056,.034),cp(l,N,F,.036,.018),.02),.03);d=smin(d,el(l-vec3(.020,.205,.054),vec3(.030,.075,.030)),.02);d=smin(d,el(l-vec3(-.024,.016,.060),vec3(.066,.017,.024)),.018);
 return d*H*.7;}`,
};
// a bat on open wings, from above. P=[half length, half width, half span, how deep the wing is] Q=[ears, snout, leaf on the nose, tail skin]
K.bat = {
  cam: [-0.3, 0.98, 11],
  src: `${cap}${coat}
float map(vec3 p){float a=P.x,b=P.y,H=P.z,C=P.w;vec3 l=vec3(p.xy,abs(p.z));float d=el(p,vec3(a,b*.92,b));d=smin(d,el(p-vec3(-.35*a,.05*b,0.),vec3(.62*a,b*1.02,b*1.06)),.3*b);d+=coat(p,b,0.);
 vec3 h=p-vec3(-1.12*a-.45*b,.22*b,0.);float r=.62*b,az=abs(h.z);float he=el(h,vec3(r*1.05,r*.92,r*.95));he=smin(he,cp(h,vec3(-.4*r,-.12*r,0.),vec3(-.7*r-Q.y,-.20*r,0.),.52*r,.34*r),.2*r);he=min(he,length(vec3(h.x+.55*r,h.y-.32*r,az-.52*r))-.15*r);if(Q.z>.01)he=min(he,el(h-vec3(-.9*r-Q.y,.25*r,0.),vec3(.10*r,.42*r,.20*r)));
 vec3 e=vec3(h.x-.15*r,h.y-.55*r-.35*Q.x,az-.62*r-.12*Q.x);e.yz=R(.45)*e.yz;he=min(he,max(el(e,vec3(.14*Q.x+.03,.56*Q.x,.36*Q.x)),-el(e+vec3(.11*Q.x,-.02,0.),vec3(.12*Q.x,.44*Q.x,.25*Q.x))));d=smin(d,he,.2*r);
 // arm, wrist and four long fingers, with skin between them
 float y0=.10*b;vec3 S=vec3(-.55*a,y0,.7*b),E=vec3(-.05*a+.05*C,y0+.05*H,.30*H),W=vec3(-.62*C-.2*a,y0+.10*H,.52*H);vec3 q=vec3(l.x,l.y-y0-.17*l.z*(1.-.35*l.z/H),l.z);
 float t=cp(l,S,E,.11*b,.08*b);t=min(t,cp(l,E,W,.08*b,.065*b));t=min(t,length(l-W)-.10*b);vec2 w=vec2(W.x,W.z);float ribs=9.;vec2 e0=vec2(E.x,E.z);vec2 f0=vec2(-.10*C,H),f1=vec2(.42*C,.86*H),f2=vec2(.72*C,.66*H),f3=vec2(.80*C,.42*H),f4=vec2(.85*a+.10*C,.34*b);
 vec2 u=q.xz;float m=1e3,sg_=1.;
 // the outline, hollow between the fingers
 {vec2 V[13];V[0]=vec2(-.55*a,-.2);V[1]=vec2(-.60*a,.7*b);V[2]=w;V[3]=f0;V[4]=mix(mix(f0,f1,.5),w,.16);V[5]=f1;V[6]=mix(mix(f1,f2,.5),w,.16);V[7]=f2;V[8]=mix(mix(f2,f3,.5),w,.14);V[9]=f3;V[10]=mix(mix(f3,f4,.5),w,.12);V[11]=f4;V[12]=vec2(.85*a,-.2);
 vec2 A=V[12];for(int i=0;i<13;i++){vec2 Bv=V[i];vec2 e=Bv-A,v=u-A;vec2 k=v-e*clamp(dot(v,e)/dot(e,e),0.,1.);m=min(m,dot(k,k));bool c1=u.y>=A.y,c2=u.y<Bv.y,c3=e.x*v.y>e.y*v.x;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))sg_=-sg_;A=Bv;}m=sg_*sqrt(m);}
 for(int i=0;i<4;i++){vec2 f=i==0?f0:i==1?f1:i==2?f2:f3;vec2 v=u-w,g=f-w;float k=clamp(dot(v,g)/dot(g,g),0.,1.);ribs=min(ribs,length(v-g*k));}
 {vec2 v=u-e0,g=vec2(.80*a,.45*b)-e0;float k=clamp(dot(v,g)/dot(g,g),0.,1.);ribs=min(ribs,length(v-g*k)+.02);}
 float th=.020+.040*smoothstep(.055,.0,ribs)+.006*n2(u*9.);float wg=max(m*.8,abs(q.y)-th);d=min(d,min(t,wg));
 for(int i=0;i<1;i++){vec3 A=vec3(.75*a,0.,.42*b),G=vec3(1.05*a+.45*b,-.02*b,.52*b);d=min(d,cp(l,A,G,.11*b,.05*b));}
 if(Q.w>.01)d=min(d,max(max(p.x-(1.0*a+Q.w)+.3*Q.w*cos(l.z/b*2.2),.6*a-p.x),max(l.z-.60*b,abs(p.y+.02*b)-.018)));
 return d*.55;}`,
};
// a snake, laid in curves. P=[how thick, how long for its thickness, head, pattern]
K.snake = {
  cam: [-0.25, 0.78, 11],
  src: `${cap}
float map(vec3 p){float r=P.x,L=P.y;float d=9.;vec2 best=vec2(0.);vec3 o=vec3(0.);const int N=44;float am=1.55,wv=4.;vec3 A=vec3(-2.9,0.,0.);float th=.0;vec3 pr=A;float s=0.,dl=L/float(N);float a0=.55;
 for(int i=0;i<N;i++){float u=(float(i)+.5)/float(N);float an=2.05*cos(u*6.2831*2.25+.35)*mix(1.,.72,u);vec3 nx=pr+dl*vec3(cos(an),0.,sin(an));float k0=float(i)/float(N),k1=float(i+1)/float(N);
  #define FAT(k) r*(.55+.45*smoothstep(.0,.22,k))*(1.-.93*smoothstep(.62,1.,k))
  vec3 q=p-pr,h=nx-pr;float t=clamp(dot(q,h)/dot(h,h),0.,1.);float e=length((q-h*t)*vec3(1.,1.12,1.))-mix(FAT(k0),FAT(k1),t);if(e<d){d=e;best=vec2(mix(k0,k1,t)*L,atan((q-h*t).y,dot(cross(h,vec3(0.,1.,0.)),q-h*t)/dl));}pr=nx;}
 // scales in slanting rows, and blotches of darker ones
 vec2 g=vec2(best.x/r*3.1,best.y*2.7);float od=mod(floor(g.y),2.);float sc=length(vec2(fract(g.x+.5*od)-.5,(fract(g.y)-.5)*1.05));if(d<.25)d+=.050*r*smoothstep(.22,.52,sc)+P.w*.035*r*smoothstep(.35,.6,n2(vec2(best.x/r*.55,best.y*.7)));
 vec3 h=p-A;float an=2.05*cos(.35);h.xz=R(-an)*h.xz;h.x+=.55*P.z;float az=abs(h.z);float he=el(h,vec3(1.15,.62,.80)*P.z);he=smin(he,el(h-vec3(-.62*P.z,-.06*P.z,0.),vec3(.62,.44,.52)*P.z),.2*P.z);he=min(he,length(vec3(h.x+.35*P.z,h.y-.28*P.z,az-.56*P.z))-.15*P.z);d=smin(d,he,.18*r);return d*.62;}`,
};
// a turtle. P=[half length of the shell, half its width, its height, legs]
K.turtle = {
  cam: [-0.5, 0.42, 11],
  src: `${cap}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,g=P.w;p.y+=.35*h-.25*g;vec3 l=vec3(p.xy,abs(p.z));float d=el(p,vec3(a,h,w));d=max(d,-p.y-.10*h);vec3 v=vor(vec2(p.x/a*2.1,p.z/w*2.2)+4.);if(d<.3)d+=.045*h*smoothstep(.10,.0,v.y)+.012*h*sin(sqrt(max(v.x,0.))*42.);
 float rim=max(length(vec2(length(vec2(p.x/a,p.z/w))-1.,(p.y+.06*h)/a*1.6))*min(a,w)-.075*a,-9.);d=smin(d,rim,.05*a);float b=max(el(p-vec3(0.,-.16*h,0.),vec3(.92*a,.32*h,.9*w)),-9.);d=min(d,b);
 float r=.21*a;vec3 hd=p-vec3(-1.42*a,.18*h,0.);float az=abs(hd.z);float he=el(hd,vec3(r*1.25,r*.9,r*.92));he=smin(he,el(hd-vec3(-.75*r,-.10*r,0.),vec3(.7*r,.55*r,.6*r)),.2*r);he=min(he,length(vec3(hd.x+.55*r,hd.y-.30*r,az-.62*r))-.16*r);d=min(d,smin(he,cp(p,vec3(-.8*a,-.08*h,0.),vec3(-1.35*a,.12*h,0.),r*.95,r*.72),.15*r));
 for(int i=0;i<2;i++){float f=float(i),s=mix(-1.,1.,f);vec3 A=vec3(s*.62*a,-.22*h,.62*w),E=A+vec3(s*.20*a,-.10*g,.34*w),F=vec3(E.x-.05*a,-.22*h-g,E.z+.06*w);float k=smin(cp(l,A,E,.20*a,.15*a),cp(l,E,F,.15*a,.13*a),.06*a)+.02*a*(n3(l/a*14.)-.5);d=min(d,k);for(int j=0;j<4;j++)d=min(d,cp(l,F+vec3(-.02*a,-.05*a,(float(j)-1.5)*.06*a),F+vec3(-.20*a,-.10*a,(float(j)-1.5)*.08*a),.028*a,.008*a));}
 d=min(d,cp(p,vec3(.9*a,-.18*h,0.),vec3(1.28*a,-.34*h,.05*a),.085*a,.02*a));return d*.62;}`,
};
// insects and their kin, from above and a little from the side. P=[half length, half width, half height, kind]
// kind: 0 beetle, 1 ant, 2 fly, 3 cricket, 4 roach, 5 bug, 6 tick or mite, 7 woodlouse, 8 centipede, 9 dragonfly, 10 whip spider, 11 termite
// Q=[legs, feelers, wings, head]
K.bug = {
  cam: [-0.72, 0.62, 11],
  src: `${cap}
float ra(float u){return smoothstep(.14,.03,abs(fract(u)-.5));}
float leg(vec3 l,vec3 A,vec2 u,float L,float up,float gy,float r){vec3 B=A+vec3(u.x*L*.36,up,u.y*L*.36),C=A+vec3(u.x*L*.78,0.,u.y*L*.78);C.y=gy;vec3 D=C+vec3(u.x*L*.26,-.01,u.y*L*.26);float d=cp(l,A,B,r*1.15,r);d=min(d,cp(l,B,C,r*.85,r*.5));return min(d,cp(l,C,D,r*.42,r*.26));}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,k=floor(P.w+.5);float R0=min(w,h),gy=-h*1.05-.10*Q.x;p.y-=.12*Q.x;vec3 l=vec3(p.xy,abs(p.z));float d=9.,lr=.085*R0+.028;
 if(k==1.||k==11.){ // three beads and a waist
  float t=k==11.?1.:0.;d=el(p-vec3(.56*a,.05*h,0.),vec3(mix(.42,.55,t)*a,h*.95,w));d+=.018*R0*smoothstep(.38,.5,abs(fract(p.x/a*4.)-.5));d=smin(d,el(p-vec3(-.18*a,.08*h,0.),vec3(.32*a,h*.62,w*mix(.52,.70,t))),mix(.02,.15,t)*a);d=min(d,length((p-vec3(.14*a,.05*h,0.))*vec3(1.,.8,1.))-.24*R0);vec3 q=p-vec3(-.72*a,.10*h,0.);float he=el(q,vec3(.27*a,h*.70,w*.86));he=min(he,length(vec3(q.x+.06*a,q.y-.25*h,abs(q.z)-.66*w))-.13*R0);he=min(he,cp(vec3(q.xy,abs(q.z)),vec3(-.22*a,-.2*h,.32*w),vec3(-.42*a,-.25*h,.06*w),.12*R0,.03*R0));d=smin(d,he,.05*a);
 }else if(k==9.){d=cp(p,vec3(-.30*a,.1*h,0.),vec3(.98*a,0.,0.),.52*R0,.34*R0)+.02*R0*smoothstep(.4,.5,abs(fract(p.x/a*5.)-.5));d=smin(d,el(p-vec3(-.45*a,.12*h,0.),vec3(.26*a,h,w*.86)),.12*a);vec3 q=vec3(p.x+.82*a,p.y-.1*h,abs(p.z)-.42*w);d=min(d,length(q/vec3(1.,1.,1.05))-.62*R0);
  for(int i=0;i<2;i++){float f=float(i);vec3 A=vec3(mix(-.55,-.28,f)*a,.62*h,.35*w);vec3 v=l-A;v.xz=R(mix(.12,-.16,f))*v.xz;float t=clamp(v.z/Q.z,0.,1.);float c=mix(.155,.205,f)*Q.z*pow(max(0.,4.*pow(t,.7)*(1.-pow(t,2.2)))*.72,.5);float wg=max(max(abs(v.x+.02)-c*.62,abs(v.y-.05*t)-.016-.012*max(ra(v.x/Q.z*18.),ra(t*11.+v.x/Q.z*6.))),max(-v.z,v.z-Q.z));if(t>.80&&t<.90&&v.x<-c*.25)wg-=.02;d=min(d,wg*.7);}
 }else if(k==8.){float y=.35*sin(p.x/a*3.2)*w*2.2;p.z-=y;l.z=abs(p.z);d=max(length(vec2(p.y,p.z)/vec2(h,w))-1.,-9.)*R0;d=max(d,abs(p.x)-a);d+=.10*R0*smoothstep(.30,.5,abs(fract(p.x/a*5.5)-.5));float c=a/5.5;float id=clamp(floor(p.x/c+.5),-5.,5.);vec3 q=vec3(p.x-id*c,l.yz);d=min(d,leg(q,vec3(0.,0.,w*.8),normalize(vec2(.55,1.)),Q.x*1.4,.35*h,-h,lr*.9));vec3 he=p-vec3(-a-.3*w,0.,0.);d=min(d,el(he,vec3(.7*w,.7*h,.85*w)));
 }else if(k==7.){d=el(p-vec3(0.,-.2*h,0.),vec3(a,h*1.25,w));d=max(d,-p.y-.55*h);d+=.07*R0*smoothstep(.22,.5,fract(p.x/a*4.6))*step(abs(p.x),.95*a)-.02*R0*n3(p/R0*6.);
 }else if(k==6.){d=el(p,vec3(a*.92,h,w));d+=.02*R0*sin(atan(p.z,p.x)*22.)*smoothstep(.55,1.,length(p.xz/vec2(a,w)));vec3 q=p-vec3(-.98*a,-.1*h,0.);d=smin(d,el(q,vec3(.22*a,h*.36,w*.30)),.06*a);d=min(d,cp(vec3(q.xy,abs(q.z)),vec3(-.05*a,0.,.14*w),vec3(-.30*a,0.,.10*w),.09*R0,.05*R0));
 }else if(k==10.){d=el(p-vec3(.40*a,0.,0.),vec3(.60*a,h*.8,w*.72));d+=.03*R0*smoothstep(.35,.5,abs(fract(p.x/a*4.)-.5));d=smin(d,el(p-vec3(-.45*a,.05*h,0.),vec3(.44*a,h*.75,w)),.06*a);vec3 A=vec3(-.85*a,-.05*h,.35*w);d=min(d,cp(l,A,A+vec3(-.25*a,.05*h,.75*w),.20*R0,.17*R0));d=min(d,cp(l,A+vec3(-.25*a,.05*h,.75*w),A+vec3(-.95*a,.05*h,.35*w),.17*R0,.06*R0));
 }else{ // beetle, fly, cricket, roach, bug
  float rd=k==4.?2.6:k==5.?2.2:2.;vec3 c=p-vec3(k==3.?.12*a:.20*a,0.,0.);vec3 q=c/vec3(k==3.?.88*a:.80*a,h,w);float n=pow(pow(abs(q.x),rd)+pow(abs(q.y),2.)+pow(abs(q.z),2.),.5);d=(n-1.)*R0*max(.6,min(1.,n));
  float sm=smoothstep(.05,.015,abs(p.z)/w),top=step(-.15*h,p.y);
  if(k==0.)d+=top*(.05*R0*sm+.022*R0*ra(p.z/w*4.5));if(k==4.)d+=top*(.03*R0*smoothstep(.06,.02,abs(p.z-.18*w+.1*p.x)/w)+.016*R0*ra(p.z/w*3.5+p.x/a));if(k==5.)d+=top*.03*R0*smoothstep(.06,.0,abs(abs(p.z)-.55*(p.x+.35*a))/w)*step(-.3*a,p.x);if(k==2.||k==3.)d+=.03*R0*smoothstep(.36,.5,abs(fract(p.x/a*3.4)-.5));
  if(k==3.){float wg=max(el(p-vec3(.25*a,.30*h,0.),vec3(.82*a,.86*h,w*1.02)),-(p.y-.15*h));d=min(d,wg+.016*R0*ra(p.z/w*5.+p.x/a*2.));}
  vec3 pr=p-vec3(k==4.?-.66*a:k==2.?-.42*a:-.62*a,.06*h,0.);d=smin(d,el(pr,vec3((k==2.?.36:.28)*a,h*(k==2.?.98:.90),w*(k==4.?.98:k==0.?.86:k==3.?.92:.84))),k==0.?.02*a:.04*a);
  vec3 hd=p-vec3((k==4.?-.92:k==2.?-.88:-.95)*a,-.05*h,0.);float hr=Q.w;float he=el(hd,vec3(.55*hr,h*(k==3.?.86:.62),hr));float ey=k==2.?.62:.34;he=min(he,length(vec3(hd.x+.10*hr,hd.y-.16*h,abs(hd.z)-hr*(k==2.?.55:.80)))-ey*min(hr,h));d=smin(d,he,.03*a);
  if(k==0.&&Q.z>.01)d=min(d,cp(vec3(hd.xy,abs(hd.z)),vec3(-.4*hr,0.,.4*hr),vec3(-.4*hr-Q.z,0.,.12*hr),.16*hr,.04*hr));
  if(k==2.){vec3 v=l-vec3(-.25*a,.62*h,.45*w);v.xz=R(-.62)*v.xz;float t=clamp(v.z/Q.z,0.,1.);float c2=.21*Q.z*pow(max(0.,4.*pow(t,.8)*(1.-pow(t,1.6)))*.8,.5);d=min(d,max(max(abs(v.x)-c2,abs(v.y-.1*t)-.014-.010*max(ra(v.x/Q.z*9.+t),ra(t*3.))),max(-v.z,v.z-Q.z))*.7);}
  if(k==3.){vec3 A=vec3(.05*a,-.1*h,.80*w),B=vec3(.80*a,1.15*h+.25*Q.x,1.35*w),C=vec3(1.35*a,gy,1.25*w);d=min(d,cp(l,A,B,.34*R0,.13*R0));d=min(d,cp(l,B,C,.11*R0,.06*R0)-.03*R0*step(.4,fract(length(l-B)*9./a)));d=min(d,cp(l,C,C+vec3(.30*a,-.01,0.),.05*R0,.03*R0));}}
 // legs and feelers
 if(k!=8.){float n4=k==6.||k==10.?4.:3.;for(int i=0;i<4;i++){float f=float(i);if(f>n4-.5)break;if(k==3.&&f>1.5)break;float u=f/(n4-1.)*2.-1.;float cx=(k==1.||k==11.?-.18:k==9.?-.45:k==10.?-.35:k==6.||k==7.?.0:-.18)*a;float sp=(k==1.||k==11.?.16:k==9.?.12:k==6.?.45:k==7.?.55:k==10.?.25:.40)*a;vec2 dr=normalize(vec2(u*.95,1.));float L=Q.x*(1.+.22*u*(k==6.?-.3:1.));vec3 A=vec3(cx+u*sp,-.30*h,(k==1.||k==11.?.35:k==10.?.75:.66)*w);d=min(d,leg(l,A,dr,L,.30*Q.x*(k==4.||k==7.?.4:1.),gy,lr));}}
 if(Q.y>.01){float hx=k==1.||k==11.?-.92*a:k==8.?-a-.7*w:k==7.?-.95*a:-1.02*a;vec3 A=vec3(hx,.18*h,.22*w),B=A+vec3(-.40*Q.y,.35*Q.y,.35*Q.y),C=B+vec3(-.45*Q.y,-.22*Q.y,.35*Q.y);if(k==10.){A=vec3(-.7*a,0.,.7*w);B=A+vec3(-.15*Q.y,.12*Q.y,.55*Q.y);C=B+vec3(-.75*Q.y,-.10*Q.y,.35*Q.y);}d=min(d,cp(l,A,B,lr*.55,lr*.42));d=min(d,cp(l,B,C,lr*.42,lr*.24));}
 return d*.60;}`,
};
