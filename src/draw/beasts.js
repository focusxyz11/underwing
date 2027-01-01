// Animals seen from the side, from their weight and, where somebody measured it, their length. How long the legs, ears and tail are
// for the body is by family (src/looks.js) ≈.
import { K } from './sem.js';
import { STEP } from '../gait.js';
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
// Y=[the marks of its family as one number: head + 10 feet + 100 neck + 1000 tail (MARKS in src/looks.js), the middle of its picture (2), its coat]:
// head 0 plain, 1 long, 2 cat, 3 monkey, 4 lemur, 5 rodent, 6 shrew, 7 dog, 8 pig, 9 hippo · feet 0 palms, 1 cloven, 2 one hoof, 3 toes, 4 hands, 5 pillars, 6 spades
// neck 0 plain, 1 a mane, 2 a dewlap, 3 a ruff · tail 0 plain, 1 long hair, 2 a tuft, 3 a plume, 4 a paddle
// coat 0 plain, 1 stripes, 2 a mask and a ringed tail, 3 a white back, 4 a striped face, 5 spots, 6 a ringed tail
K.walk = {
  cam: [-0.42, 0.16, 11],
  src: `${cap}${coat}${STEP}
#define SH dark(p,n)
float mk,gt;vec3 gq,gm;
float limb(vec3 l,vec3 a,vec3 k,vec3 f,vec3 r){float d=cp(l,a,k,r.x,r.y);return smin(d,cp(l,k,f,r.y,r.z),.25*r.y);}
float hole(vec3 m,float r){return -(length(m)-r);}
// a head, in shares of its own size: m.x towards the nose, m.y up, m.z to the side. ey: its eyes, ns: its nose
float face(vec3 m,float ty,float L,out float ey,out float ns){float d;ey=9.;ns=9.;L*=ty<1.5?.70:ty>6.5&&ty<7.5?.80:ty>7.5?.38:1.;
 if(ty<1.5){d=el(m-vec3(-.10,.10,0.),vec3(.70,.64,.54));d=smin(d,cp(m*vec3(1.,1.,1.25),vec3(.12,.08,0.),vec3(.70+L,-.15,0.),.56,.33),.18);d=smin(d,el(m-vec3(.06,-.26,0.),vec3(.58,.44,.36)),.14);
  d=smin(d,el(m-vec3(.78+L,-.20,0.),vec3(.30,.33,.29)),.10);d+=.05*smoothstep(.05,.0,abs(m.y+.36))*smoothstep(.30+.55*L,.5+.6*L,m.x);d=max(d,hole(m-vec3(.98+L,-.08,.21),.085));d=smin(d,length(m-vec3(.24,.30,.36))-.16,.08);ey=length(m-vec3(.29,.24,.41))-.125;}
 else if(ty<2.5){float e=.50+L;d=el(m,vec3(.92,.88,.88));d=smin(d,cp(m,vec3(.1,.10,0.),vec3(e+.05,-.08,0.),.52,.20),.16);d=smin(d,length(m-vec3(e,-.26,.17))-.25,.06);d=smin(d,length(m-vec3(e-.08,-.50,0.))-.20,.08);d=smin(d,el(m-vec3(.15,-.30,.46),vec3(.48,.40,.34)),.12);
  ns=el(m-vec3(e+.24,-.08,0.),vec3(.09,.075,.12));d=smin(d,length(m-vec3(.55,.24,.40))-.17,.10);ey=length(m-vec3(.65,.14,.44))-.185;}
 else if(ty<3.5){d=el(m-vec3(-.10,.10,0.),vec3(1.0,.90,.84));d+=.035*(n2(m.xy*vec2(4.,13.)+m.z*5.)-.2)*smoothstep(.45,.25,m.x+.25*m.y);float f=el(m-vec3(.42,-.12,0.),vec3(.56,.70,.60));d=smin(d,f,.05);d=smin(d,cp(m,vec3(.80,.24,0.),vec3(.70,.22,.44),.13,.12),.06);
  d=smin(d,cp(m,vec3(.55,-.32,0.),vec3(.64+.62*L,-.40,0.),.44,.36),.12);d=smin(d,cp(m,vec3(.80,.12,0.),vec3(.88+.60*L,-.20,0.),.15,.12),.10);d+=.05*smoothstep(.05,.0,abs(m.y+.50))*smoothstep(.45,.7,m.x);d=max(d,hole(m-vec3(.97+.62*L,-.24,.08),.055));d=smin(d,-smin(-d,length(m-vec3(1.02,.05,.27))-.15,.05),.01);ey=length(m-vec3(.82,.05,.27))-.125;}
 else if(ty<4.5){d=el(m,vec3(.98,.88,.84));d=smin(d,cp(m,vec3(.35,-.12,0.),vec3(.72+L,-.24,0.),.44,.17),.16);ns=length(m-vec3(.88+L,-.19,0.))-.11;d=smin(d,length(m-vec3(.52,.16,.46))-.28,.08);ey=length(m-vec3(.62,.16,.52))-.235;}
 else if(ty<6.5){float sh=step(5.5,ty);d=el(m-vec3(-.05,0.,0.),vec3(1.0,.82,.78));d=smin(d,cp(m,vec3(.28,-.10,0.),vec3(mix(.52,.74,sh)+L,-.24,0.),mix(.60,.46,sh),mix(.34,.10,sh)),.20);d=smin(d,length(m-vec3(mix(.56,.62,sh)+.8*L,-.28,.14))-mix(.26,.05,sh),.10);ns=el(m-vec3(mix(.83,.82,sh)+L,-.13,0.),vec3(.08,.08,.11));
  if(sh<.5)d=min(d,cp(m,vec3(.62+L,-.45,.05),vec3(.60+L,-.64,.045),.060,.045));ey=length(m-vec3(.42,.22,.58))-mix(.185,.075,sh);d=smin(d,length(m-vec3(.40,.22,.50))-mix(.20,.05,sh),.08);}
 else if(ty<7.5){d=el(m-vec3(-.06,.08,0.),vec3(.88,.76,.74));d=smin(d,cp(m,vec3(.40,-.14,0.),vec3(.76+L,-.20,0.),.50,.29),.10);d=smin(d,cp(m,vec3(.2,-.36,0.),vec3(.62+L,-.42,0.),.30,.17),.08);d+=.05*smoothstep(.045,.0,abs(m.y+.37))*smoothstep(.40,.6,m.x);
  ns=el(m-vec3(.97+L,-.07,0.),vec3(.12,.11,.14));d=smin(d,length(m-vec3(.48,.24,.38))-.17,.10);ey=length(m-vec3(.59,.17,.46))-.125;}
 else if(ty<8.5){d=el(m-vec3(-.05,.0,0.),vec3(.95,.86,.76));d=smin(d,cp(m,vec3(.15,-.04,0.),vec3(.66+L,-.22,0.),.68,.40),.20);d=smin(d,el(m-vec3(-.05,-.42,0.),vec3(.62,.46,.60)),.20);vec3 v=m-vec3(.90+L,-.20,0.);d=smin(d,max(length(v.yz*vec2(1.1,1.))-.42,abs(v.x)-.07),.05);d=max(d,hole(v-vec3(.08,.02,.12),.075));d+=.04*smoothstep(.05,.0,abs(m.y+.44+.1*m.x))*smoothstep(.2,.45,m.x);ey=length(m-vec3(.36,.26,.55))-.10;}
 else{d=el(m-vec3(-.05,.02,0.),vec3(.92,.80,.78));d=smin(d,cp(m,vec3(.20,-.12,0.),vec3(.80+.5*L,-.24,0.),.58,.46),.22);d=smin(d,el(m-vec3(.92+.5*L,-.24,0.),vec3(.44,.44,.70)),.20);d=smin(d,length(m-vec3(1.02+.5*L,.10,.36))-.17,.10);d=max(d,hole(m-vec3(1.10+.5*L,.20,.36),.075));d+=.05*smoothstep(.05,.0,abs(m.y+.42+.12*sin(m.x*3.)))*smoothstep(.15,.4,m.x);d=smin(d,length(m-vec3(.30,.56,.44))-.22,.10);ey=length(m-vec3(.36,.58,.56))-.13;}
 return d;}
float map(vec3 p){float a=P.x,b=P.y,g=P.z,fm=floor(P.w),hb=fract(P.w)*2.,n=Q.x,na=Q.y,r=Q.z,s=Q.w,T=abs(tint.y),tt=tint.z,ea0=abs(tint.x),W=tint.w,ct=W>11.5?0.:W>4.5?1.:W,ape=step(6.5,fm);if(ape>.5)fm=3.;mk=0.;gt=-1.;
 float mm=floor(own4.x+.5),Hd=mod(mm,10.),Ft=mod(floor(mm/10.),10.),Mn=mod(floor(mm/100.),10.),Tl=floor(mm/1000.);bool hoof=Ft==1.||Ft==2.;
 float hang=step(5.5,fm)*(1.-ape);if(hang>.5){fm=3.;p.y=-p.y;}
 float pt=fm==2.?-.92:fm==3.?-.20-.30*ape:fm==1.?-.06:0.;vec2 up=vec2(-sin(pt),cos(pt)),fw=vec2(-cos(pt),-sin(pt));
 // where things are, seen from the side: along the back and up from the middle of the trunk
 vec2 nb=fw*.80*a+up*.22*b,nd=vec2(-cos(na),sin(na)),hc=nb+nd*(n+r*.55);float gy=fm==5.?-1.05*b:fm==4.?-.95*b:-(.50*b+g)-(fm==2.?.62*a:0.);
 vec2 tb=-fw*.90*a+up*(hoof?.42:.12)*b;p.xy+=own4.yz;
 vec3 l=vec3(p.xy,abs(p.z));float wz=fm==4.?b*1.18:hoof?b*.74:b*.84,hy=fm==4.?.80:1.;
 vec3 q=vec3(-dot(p.xy,fw),dot(p.xy,up),p.z);float d;
 // the trunk: a deep chest and a waist for those that run, a round back for those that crouch
 float tuck=fm==0.||fm==3.?(Mn==2.||Ft==5.||Hd==8.?.06:Ft==0.?.10:Hd==1.?.17:.20):0.,arch=fm==1.&&Hd>0.?.20:0.;q.y-=arch*b*(1.-1.7*q.x*q.x/(a*a));
 d=el(q-vec3(0.,.30*tuck*b,0.),vec3(a,b*(.94-.5*tuck)*hy,wz*.94));d=smin(d,el(q-vec3(-.46*a,-.06*b-.25*tuck*b,0.),vec3(.56*a,b*(.94+.10*tuck)*hy,wz*.92)),.35*b);
 d=smin(d,el(q-vec3(.50*a,.03*b+.9*tuck*b,0.),vec3(.52*a,b*(.90+.22*hb-.9*tuck)*hy,wz*(.92+.20*hb))),.35*b);if(fm==5.)d=smin(d,cp(q,vec3(.3*a,0.,0.),vec3(1.0*a,-.1*b,0.),.72*b,.24*b),.3*b);
 if(ct>.1&&ct<.5)d=smin(d,el(q-vec3(.10*a,1.02*b,0.),vec3(.46*a,.50*b,.36*b)),.30*b);
 if(hoof){d=smin(d,el(q-vec3(-.50*a,.72*b,0.),vec3(.30*a,.32*b,.20*b)),.25*b);d=smin(d,el(l-vec3(tb.x-.24*a,.24*b,.34*wz),vec3(.30*a,.52*b,.50*wz)),.22*b);}
 // the neck
 float nr=min(b*.66,max(r*.92,b*.34));if(hoof){vec3 v=p*vec3(1.,1.,1.35);d=smin(d,cp(v,vec3(nb-nd*.1*a,0.),vec3(hc,0.),nr*1.02,min(nr,r*.62)),.30*b);d=smin(d,cp(v,vec3(nb-up*.42*b,0.),vec3(hc-vec2(-.10,.22)*r,0.),nr*.92,r*.48),.25*b);}else d=smin(d,cp(p,vec3(nb-nd*.1*a,0.),vec3(hc,0.),nr,min(nr,r*(fm==5.?.55:.80))),.32*b);
 if(Mn==3.)d=smin(d,cp(p,vec3(nb-up*.12*b,0.),vec3(mix(nb,hc,.72),0.),nr*1.16,r*.92),.12*b);
 d+=coat(q,b,ct)*smoothstep(-1.18*a,-.80*a,q.x+.0*b);
 if(Mn==1.||Mn==2.||Mn==3.){vec2 ax=normalize(hc-nb),pn=vec2(-ax.y,ax.x)*-1.,w=p.xy-nb;float len=length(hc-nb),u=dot(w,ax)/len,v=dot(w,pn);
  if(Mn==1.){float e=mix(nr*.92,r*.74,clamp(u,0.,1.)),st=n2(vec2(u*len/r*9.+v/r*2.,v/r*.7));vec3 c=vec3(max(0.,max(-.06-u,u-1.06))*len,v-e*.62,abs(p.z)*1.0);float zz=mix(nr*.55,r*.34,clamp(u,0.,1.));float m=length(vec3(c.x,max(0.,abs(c.y)-e*.46),max(0.,c.z-zz*(1.-.75*smoothstep(-.2,.5,c.y/e)))))-(.13+.05*st-.03*smoothstep(.2,-.5,c.y/e))*r;d=smin(d,m*.8,.03*r);}
  if(Mn==2.){vec3 c=vec3((u-.35)*len,v+nr*.98,p.z);d=smin(d,el(c,vec3(.62*len+.35*b,.42*b,.085*b)),.10*b);}
  if(Mn==3.)d+=.05*b*(n2(vec2(u*len/b*2.2,v/b*9.+p.z/b*7.))-.6)*smoothstep(-.35,.1,u)*smoothstep(1.1,.8,u);}
 gq=q/b;
 // head, snout, ears, eyes
 vec3 h=p-vec3(hc,0.);float az=abs(h.z),sn=s/r,he,ey=9.,ns=9.;vec3 nz=vec3(-(r*.62+s),-.30*r-.10*s,0.);
 if(Hd<.5){he=el(h,vec3(r*1.12,r*.90,r*.84));he=smin(he,cp(h,vec3(-.42*r,-.12*r,0.),nz,r*.56,max(.075*r,r*(sn>1.6?.13:ct>.9&&ct<1.1?.37:.27))),.22*r);
  if(ct<1.5||ct>3.5)he+=.030*r*(n2(h.xy/r*vec2(5.,15.))-.5);he=min(he,length(h-nz+vec3(.10*r,-.06*r,0.))-.15*r*(sn>1.6?.6:1.));ey=length(vec3(h.x+.40*r,h.y-.18*r,az-.66*r))-.135*r;}
 else{float hp=Hd==1.?.46:Hd==8.||Hd==9.?.30:Hd==7.?.14:Hd==5.||Hd==6.?.10:0.,c=cos(hp),k=sin(hp);gm=vec3(-c*h.x-k*h.y,-k*h.x+c*h.y,az)/r;he=r*face(gm,Hd,sn,ey,ns);ey*=r;ns*=r;if(Ft==6.)ey+=.11*r;if(ct<.5&&Hd!=3.)he+=.028*r*(n2(h.xy/r*vec2(5.,15.)+az/r*4.)-.5);}
 float e=ea0;if(e>.05*r){vec3 v=fm==3.&&tint.x>0.?vec3(h.x-.22*r,h.y-.10*r-.30*e,az-.80*r-.12*e):vec3(h.x-.34*r,h.y-.62*r-.42*e,az-.52*r-.10*e);
  if(Mn==2.&&Hd==1.){v=vec3(h.x-.42*r,h.y-.36*r,az-.52*r-.45*e);v.yz=R(-1.25)*v.yz;}if(Hd==8.){v=vec3(h.x-.05*r,h.y-.70*r-.12*e,az-.52*r);v.xy=R(1.05)*v.xy;}v.xz=R(tint.x<0.?-.90:-.45)*v.xz;v.yz=R(.18)*v.yz;float wd=min(e,1.05*r),pn=tint.x<0.?1.35*clamp(1.-.92*(v.y+.30*e)/e,.10,1.):1.;float ea=max(el(v,vec3((.20*e+.02*r)*(.4+.6*min(1.,pn)),.56*e,.36*wd*pn)),-el(v+vec3(.15*e,-.02*e,0.),vec3(.18*e,.44*e,.27*wd*pn)));he=min(he,ea);}
 if(W>4.5){float wl=fract(W)*3.*r;
  if(W<6.){vec3 v=vec3(h.x-.62*r,h.y+.05*r+.12*r*sin(h.x/r*2.),az-.80*r-.28*max(0.,h.x-.1*r));he=min(he,el(v,vec3(.92*r,1.08*r,.10*r)));vec3 A=vec3(-.70*r,-.05*r,0.),B=vec3(-1.22*r,-1.15*r,0.),C=vec3(-1.10*r,-2.35*r,0.),D=vec3(-1.48*r,-2.95*r,0.);float t=smin(cp(h,A,B,.50*r,.33*r),cp(h,B,C,.33*r,.21*r),.12*r);t=smin(t,cp(h,C,D,.21*r,.13*r),.1*r)+.018*r*sin(h.y/r*24.);he=smin(he,t,.22*r);vec3 k=vec3(h.xy,az);he=min(he,smin(cp(k,vec3(-.72*r,-.42*r,.36*r),vec3(-1.25*r,-1.05*r,.52*r),.12*r,.09*r),cp(k,vec3(-1.25*r,-1.05*r,.52*r),vec3(-1.95*r,-1.0*r,.46*r),.09*r,.03*r),.08*r));d+=.012*b*(n3(q/b*9.)-.5);}
  else if(W<7.){he=min(he,cp(h,vec3(-.55*r-.80*s,.28*r,0.),vec3(-.95*r-.95*s,1.25*r,0.),.24*r,.03*r));he=min(he,cp(h,vec3(-.42*r-.25*s,.46*r,0.),vec3(-.55*r-.35*s,.98*r,0.),.20*r,.04*r));d+=.045*b*(smoothstep(.10,.0,abs(q.x+.50*a+.12*q.y)/b)+smoothstep(.10,.0,abs(q.x-.42*a-.10*q.y)/b));}
  else if(W<8.){vec3 k=vec3(h.xy,az),A=vec3(.02*r,.72*r,.30*r),B=vec3(.22*r+.10*wl,.72*r+.62*wl,.42*r),C=vec3(.30*r+.62*wl,.72*r+.92*wl,.50*r);he=min(he,smin(cp(k,A,B,.17*r,.12*r),cp(k,B,C,.12*r,.04*r),.05*r)+.016*r*sin(k.y/r*26.));}
  else if(W<9.||W>11.5){vec3 k=vec3(h.xy,az),A=vec3(.12*r,.68*r,.30*r),B=vec3(.10*r,.66*r,.62*r+.55*wl),C=vec3(-.10*r,.70*r+.62*wl,.72*r+.72*wl);he=min(he,smin(cp(k,A,B,.17*r,.13*r),cp(k,B,C,.13*r,.03*r),.06*r));}
  else if(W<10.){vec3 v=vec3(h.x-.42*r,h.y-.12*r,az-.92*r-.25*max(0.,-h.y));float an=atan(v.y,-v.x),tk=mix(.30,.10,clamp(.5+an/6.2831,0.,1.))*r;float t=length(vec2(length(v.xy)-.62*r,v.z))-tk+.02*r*sin(an*22.);he=min(he,max(t,-(v.x+.62*r*step(0.,-v.y)-.0)*step(2.6,abs(an))));}
  else if(W<11.){vec3 k=vec3(h.xy,az);he=min(he,cp(k,vec3(-.62*r-.6*s,-.35*r,.26*r),vec3(-.72*r-.6*s,-1.55*r,.30*r),.11*r,.05*r));}
  else{vec3 v=vor(vec2(q.x,q.y+.4*q.z)/b*1.55+3.);d-=.040*b*smoothstep(.05,.13,v.y);he=min(he,cp(vec3(h.xy,az),vec3(.10*r,.70*r,.28*r),vec3(.22*r,1.15*r,.30*r),.11*r,.13*r));}
 }
 if(he>d)gm=vec3(-9.);d=smin(d,he,.20*r);
 // legs. When it walks, each of the four stands where its own step has brought it
 float wall=99.;if(gait.y>0.){vec2 r0=fw*.60*a-up*.30*b,r1=-fw*.56*a-up*.14*b;float u0=(r0.y-l.y)/(r0.y-gy),u1=(r1.y-l.y)/(r1.y-gy),far=p.z>0.?0.:.5;vec2 f0=foot(gait.x+far-gait.w),f1=foot(gait.x+far);float md=.5*(r0.x+r1.x+f0.x*clamp(u0,0.,1.)+f1.x*clamp(u1,0.,1.));
  // no ray may jump from one leg's share of the space into another's
  if(l.y<r0.y)wall=max(.3*b,min(abs(p.z),abs(l.x-md)));float ms=.5*(r0.x+r1.x);if(l.x<md){l.xy=unstep(l.xy,f0,u0);l.x=min(l.x,ms);}else{l.xy=unstep(l.xy,f1,u1);l.x=max(l.x,ms);}}
 float th=max(.060*b,.105*b+.040*g);if(fm==5.){vec3 v=l-vec3(-.42*a,-.55*b,.72*wz);v.xy=R(-.75)*v.xy;d=smin(d,el(v-vec3(.0,-.42*b,.25*b),vec3(.22*b,.62*b,.075*b)),.08*b);vec3 w=l-vec3(1.02*a,-.12*b,0.);d=smin(d,el(w-vec3(.30*b,0.,.18*b),vec3(.48*b,.07*b,.30*b)),.10*b);if(ey<d){d=ey;mk=1.;}if(ns<d){d=ns;mk=.75;}return d*.6;}
 if(fm==4.){float yy=gy;for(int i=0;i<2;i++){float f=float(i);float sx=mix(-.62,.60,f)*a;vec3 A=vec3(sx,-.18*b,.80*wz),E=A+vec3(mix(-.18,.34,f)*g,.16*b,.60*g),F=vec3(E.x+mix(-.42,-.10,f)*g,yy,E.z+.42*g);d=smin(d,limb(l,A,E,F,vec3(.30,.19,.12)*max(b*.62,.42*g)),.10*b);for(int j=0;j<4;j++){float k=float(j)-1.5;d=min(d,cp(l,F,F+vec3(-.32*g,.0,k*.13*g),.05*g,.022*g));}}}
 else{vec2 sh=fw*.60*a-up*.30*b,hp=-fw*.56*a-up*.14*b;float z=.52*wz;
  if(fm==2.){vec3 A=vec3(sh,z),E=A+vec3(-.30*b,-.52*b,.05*b),F=E+vec3(-.52*b,-.12*b,-.05*b);d=smin(d,limb(l,A,E,F,vec3(.20,.13,.08)*b),.08*b);for(int j=0;j<3;j++){float k=float(j)-1.;d=min(d,cp(l,F,F+vec3(-.20*b,-.10*b,k*.07*b),.045*b,.02*b));}vec3 H=vec3(hp,z),N=vec3(H.x-.62*b-.15*g,H.y-.20*g,z+.12*b),J=vec3(H.x+.34*g,gy+.10*g,z+.05*b),D=vec3(J.x-1.05*g,gy,z+.08*b);d=smin(d,cp(l,H,N,.62*b,.40*b),.15*b);d=smin(d,cp(l,N,J,.32*b,.13*b),.08*b);d=smin(d,cp(l,J,D,.13*b,.10*b),.06*b);for(int j=0;j<3;j++){float k=float(j)-1.;d=min(d,cp(l,D+vec3(.15*b,0.,k*.05*b),D+vec3(-(.34-.12*abs(k))*b,-.05*b,k*.10*b),.075*b,.025*b));}}
  else if(fm==1.){vec3 A=vec3(sh.x,sh.y,z),F=vec3(sh.x-.10*b,gy,z+.10*b);d=smin(d,limb(l,A,mix(A,F,.5)+vec3(.12*g,0.,.05*b),F,vec3(.26*b,.15*b,.085*b)),.10*b);vec3 H=vec3(hp,z+.10*wz);d=smin(d,el(l-H-vec3(-.05*a,-.22*b,.06*b),vec3(.52*b,.52*b,.30*b)),.12*b);vec3 G=vec3(hp.x+.10*b,gy,z+.22*b);d=smin(d,limb(l,H+vec3(.05*b,-.4*b,0.),vec3(G.x+.22*b,gy+.42*g+.06*b,G.z),G,vec3(.26*b,.15*b,.085*b)),.08*b);d=smin(d,cp(l,G+vec3(.12*b,0.,0.),G+vec3(-.34*b,.01*b,.02*b),.085*b,.075*b),.03*b);
   if(Ft==6.){d=smin(d,el(l-F-vec3(-.12*b,.06*b,.10*b),vec3(.20*b,.24*b,.09*b)),.05*b);}
   for(int j=0;j<4;j++){float k=float(j)-1.5,w=Ft==6.?1.5:1.;d=min(d,cp(l,F+vec3(-.04*b,.0,k*.04*b),F+vec3(-.26*b*w,-.03*b,.03*b+k*.075*b*w),.045*b*w,.018*b*w));d=min(d,cp(l,G+vec3(-.32*b,0.,.02*b+k*.04*b),G+vec3(-.56*b,-.03*b,.03*b+k*.07*b),.045*b,.018*b));}}
  else if(hoof){float Hf=sh.y-gy,Hh=hp.y-gy;vec3 A=vec3(sh.x,sh.y,z),N=vec3(sh.x+.02*a,gy+.45*Hf,z*.86),J=vec3(N.x+.03*Hf,gy+.13*Hf,z*.84),F=vec3(J.x-.07*Hf,gy+.045*Hf,z*.84);
   d=smin(d,el(l-A-vec3(.02*a,.34*b,-.02*b),vec3(.24*a,.62*b,.30*b)),.18*b);float o=cp(l,A+vec3(0.,.1*b,0.),N,1.75*th,.70*th);o=smin(o,length(l-N)-.74*th,.05*b);o=smin(o,cp(l,N,J,.60*th,.44*th),.05*b);o=smin(o,length(l-J)-.58*th,.04*b);o=smin(o,cp(l,J,F,.46*th,.52*th),.03*b);
   vec3 H=vec3(hp.x,hp.y,z),S=vec3(hp.x-.17*a,mix(hp.y,gy,.24),z),C=vec3(hp.x+.17*Hh+.04*a,gy+.44*Hh,z*.90),D=vec3(C.x-.04*Hh,gy+.13*Hh,z*.88),G=vec3(D.x-.06*Hh,gy+.045*Hh,z*.88);
   d=smin(d,el(l-H-vec3(-.02*a,.02*b,-.04*b),vec3(.34*a,.66*b,.32*b)),.16*b);float w=cp(l,H+vec3(0.,-.1*b,0.),S,.40*b,1.75*th);w=smin(w,cp(l,S,C,1.55*th,.70*th),.10*b);w=smin(w,cp(l,C,D,.68*th,.48*th),.05*b);w=smin(w,length(l-D)-.60*th,.04*b);w=smin(w,cp(l,D,G,.48*th,.54*th),.03*b);d=smin(d,min(o,w),.14*b);
   vec3 v=l-F,u=l-G;float hh=.045*Hf;v=l.x<.5*(F.x+G.x)?v:u;float f=max(length(vec2(v.x+.16*th-.42*v.y,v.z)*vec2(.86,1.))-(.68*th-.30*v.y),abs(v.y)-hh)*.8;if(Ft==1.)f=max(f,(.13*th-abs(v.z))*step(v.x,-.2*th));if(f<d){d=f;mk=.9;}}
  else if(Ft==5.){vec3 A=vec3(sh,z),F=vec3(sh.x,gy,z*.98),H=vec3(hp,z),G=vec3(hp.x+.05*a,gy,z*.98);float R1=max(.30*b,1.5*th);d=smin(d,limb(l,A,mix(A,F,.5),F+vec3(0.,.7*R1,0.),vec3(1.35,1.05,.92)*R1),.16*b);d=smin(d,limb(l,H,mix(H,G,.5)+vec3(-.06*b,0.,0.),G+vec3(0.,.7*R1,0.),vec3(1.6,1.08,.92)*R1),.18*b);
   vec3 v=l.x<.5*(F.x+G.x)?l-F:l-G;float f=max(length(v.xz)-1.0*R1+.2*v.y,abs(v.y-.35*R1)-.42*R1)*.8;d=smin(d,f,.05*b);for(int j=0;j<3;j++){float k=float(j)*.75-.45;float t=el(v-vec3(-cos(k)*.98*R1,.12*R1,sin(k)*.98*R1),vec3(.12,.16,.17)*R1);if(t<d){d=t;mk=.0;}}}
  else{float ar=fm==3.?1.12:1.,wr=Ft==3.?.24:.13;vec3 A=vec3(sh,z),F=vec3(sh.x-.02*a-(fm==3.?.35*b:0.),gy,z*.92);vec3 E=mix(A,F,.42)+vec3(.13*g,0.,.02*b),V=mix(E,F,1.-wr/.58)+vec3(.05*g*wr,0.,0.);
   d=smin(d,el(l-A-vec3(.02*a,.26*b,0.),vec3(.22*a,.52*b,.30*b)),.18*b);float o=cp(l,A,E,max(.30*b,th*1.7),th*1.12*ar);o=smin(o,cp(l,E,V,th*1.08*ar,th*.72),.06*b);o=smin(o,cp(l,V,F+vec3(0.,.5*th,0.),th*.72,th*.70),.05*b);d=smin(d,o,.14*b);
   float hk=Ft==3.?.30:.16;vec3 H=vec3(hp,z),N=vec3(H.x-.18*g,mix(H.y,gy,.42),z+.05*b),J=vec3(H.x+.24*g,gy+hk*(H.y-gy),z*.95),G=vec3(H.x+.12*g,gy,z*.92);d=smin(d,el(l-H-vec3(-.02*a,-.05*b,0.),vec3(.28*a,.58*b,.34*b)),.16*b);
   o=limb(l,H,N,J,vec3(max(.46*b,th*2.2),th*1.45,th*.72));o=smin(o,cp(l,J,G+vec3(0.,.5*th,0.),th*.74,th*.70),.05*b);d=smin(d,o,.16*b);
   float ft=th*1.08;vec3 v=l.x<.5*(F.x+G.x)?l-F:l-G;
   if(Ft==4.){d=smin(d,el(v-vec3(-.35*ft,.22*ft,0.),vec3(.95,.42,.62)*ft),.2*ft);for(int j=0;j<4;j++){float k=float(j)-1.5;d=min(d,cp(v,vec3(-.9*ft,.22*ft,k*.30*ft),vec3(-2.1*ft+.15*k*k*ft,.12*ft,k*.38*ft),.19*ft,.13*ft));}d=min(d,cp(v,vec3(-.3*ft,.2*ft,-.45*ft),vec3(-1.0*ft,.12*ft,-.95*ft),.19*ft,.12*ft));}
   else{float f=el(v-vec3(-.45*ft,.30*ft,0.),vec3(1.20,.62,.84)*ft);f+=.11*ft*smoothstep(.16,.0,abs(fract(v.z/(.42*ft))-.5))*smoothstep(-.3*ft,-1.0*ft,v.x);d=smin(d,f,.18*ft);}}}
 // the tail
 if(T>.05*b){vec3 B=vec3(tb,0.),C,D;float t=9.;
  if(Tl==1.||Tl==2.){float dn=min(T,tb.y-gy-.12*g);C=vec3(tb.x+.20*T,tb.y-.10*dn,0.);D=vec3(tb.x+.16*T,tb.y-dn,.06*T);}
  else{float lo=fm==1.||fm==4.?gy+tt*.6:tb.y-T*(fm==0.?.55:.30);lo=fm==2.?gy+tt:max(lo,gy+tt);C=vec3(tb.x+.42*T,mix(tb.y,lo,Hd>0.&&fm!=2.?1.15:.72),.05*T);D=vec3(tb.x+.90*T,lo+(fm==3.?.25*T:fm==1.?.0:.06*T),.22*T);if(fm==1.)C.y=max(C.y,gy+tt);if(tint.y<-.01){C=vec3(tb.x+.62*T,tb.y+.16*T,.0);D=vec3(tb.x+.20*T,tb.y+.92*T,.0);}}
   if(gait.y>0.){float sw=.10*T*sin(6.28318*gait.x);C.z+=.5*sw;D.z+=sw;}
 // a smooth curve, thin at its end
  vec3 L=B;for(int i=1;i<=7;i++){float k=float(i)/7.,j=k-1./7.;vec3 M=mix(mix(B,C,k),mix(C,D,k),k);float r0=tt*mix(1.25,.38,j),r1=tt*mix(1.25,.38,k);
   if(Tl==3.){r0=tt*(.55+1.0*sin(3.1*pow(j,.7)));r1=tt*(.55+1.0*sin(3.1*pow(k,.7)));}if(Tl==2.){r0=r1=.055*b;}if(Tl==1.){r0=b*(.13+.20*sin(3.0*j));r1=b*(.13+.20*sin(3.0*k));}
   float c=cp(p,L,M,min(r0,b*.7),min(r1,b*.7));if(c<t){t=c;gt=j+.143*clamp(dot(p-L,M-L)/dot(M-L,M-L),0.,1.);}L=M;}
  if(t>d+.02)gt=-1.;
  if(Tl==1.)t+=.035*b*(n2(vec2(p.x/b*11.+p.z/b*9.,p.y/b*1.1))-.5);if(Tl==2.)t=smin(t,el(p-D,vec3(.11*b,.26*b,.11*b))+.03*b*(n2(vec2((p.x+p.z)/b*16.,p.y/b*2.))-.5),.04*b);
  if(Tl==4.){vec3 v=p-vec3(tb.x+.55*T,mix(tb.y,gy+.14*b,.8),0.);t=el(v,vec3(.50*T,.09*b,.42*b));}
  if((ct<.5&&tt>.16*b&&Tl!=4.)||Tl==3.)t+=coat(p,b,0.)*(Tl==3.?1.3:1.);if(Tl!=1.)d=smin(d,t,.10*b);else d=min(d,t);}
 if(ey<d){d=ey;mk=1.;}if(ns<d){d=ns;mk=.75;}
 if(hang>.5)d=min(d,cp(p,vec3(-9.,gy-.10*b,0.),vec3(9.,gy-.16*b,.3),.13*b,.10*b)+.02*b*n3(p/b*5.));return min(d,wall)*(gait.y>0.?.52:.60);}
// eyes, noses and hooves are dark; an eye keeps its light
float dark(vec3 p,vec3 n){map(p);float c=floor(own4.w+.5),w=0.;vec3 q=gq;bool hd=gm.x>-5.,tl=gt>=0.;
 if(mk<.1&&c>.5){float rg=tl?smoothstep(-.15,.15,sin(gt*mix(26.,34.,step(5.5,c))))*step(.12,gt):0.;
  if(c<1.5)w=max(rg,hd?smoothstep(.55,.8,sin(gm.y*13.+gm.x*3.))*step(gm.x,.5):smoothstep(.35,.62,sin(q.x*8.5+1.6*n2(q.xy*vec2(1.2,1.6))-q.y*.8)));
  else if(c<2.5)w=max(rg,hd?smoothstep(.24,.14,abs(gm.y-.10+.18*gm.x))*smoothstep(.0,.25,gm.x)*smoothstep(1.,.8,gm.x)*smoothstep(.0,.16,gm.z):0.);
  else if(c<3.5)w=tl?.9*step(abs(gt-.2),.2):hd?.95*(1.-smoothstep(.14,.06,gm.z)*step(-.1,gm.y)):.95*smoothstep(.55,.42,q.y-.35*abs(q.z)-.1*n2(q.xy*4.));
  else if(c<4.5)w=hd?smoothstep(.20,.13,abs(gm.z-.40))*step(-.2,gm.y):q.y<-.45?.85:0.;
  else if(c<5.5){vec3 v=hd?vec3(9.):vor(vec2(q.x*2.6,q.y*2.6+q.z*1.2));w=max(rg,smoothstep(.34,.24,v.x));}
  else w=rg;}
 mk=max(mk,w*.82);return mk>.95&&dot(n,normalize(vec3(-.55,.75,.45)))>.965?1.6:mix(1.,.03,mk);}`,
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
  src: `${cap}${STEP}
#define SH dark(p,n)
float mk;
float map(vec3 p){float H=P.x;p.y+=.5*H;p/=H;mk=0.;vec3 l=vec3(p.xy,abs(p.z));float d=el(p-vec3(-.008,.938,0.),vec3(.060,.062,.050));d=smin(d,el(p-vec3(-.034,.898,0.),vec3(.032,.036,.032)),.02);
 d=smin(d,cp(l,vec3(-.066,.944,.0),vec3(-.062,.945,.030),.008,.006),.008);d=smin(d,cp(p,vec3(-.070,.936,0.),vec3(-.079,.914,0.),.006,.010),.006);d+=.0045*smoothstep(.0035,.0,abs(p.y-.892))*smoothstep(-.045,-.055,p.x);d=smin(d,el(l-vec3(.002,.924,.050),vec3(.012,.018,.008)),.004);
 float hr=max(el(p-vec3(.004,.947,0.),vec3(.062,.064,.055)),-(p.y-.918+1.1*smoothstep(.0,-.05,p.x)*.045))+.004*(n2(vec2(p.y*160.,p.x*30.+p.z*40.))-.5);if(hr<d){d=hr;mk=.55;}float ey=length(l-vec3(-.060,.932,.021))-.0085;if(ey<d){d=ey;mk=1.;}d=smin(d,cp(p,vec3(.004,.80,0.),vec3(-.004,.895,0.),.034,.030),.02);
 d=smin(d,el(p-vec3(-.004,.735,0.),vec3(.068,.105,.098)),.04);d=smin(d,el(p-vec3(.0,.635,0.),vec3(.058,.085,.080)),.05);d=smin(d,el(p-vec3(.006,.535,0.),vec3(.070,.065,.094)),.05);
 // the arms swing against the legs
 float wall=9.;vec3 la=l;if(gait.y>0.){vec2 f=foot(gait.x+(p.z>0.?0.:.5))/H;if(p.y<.5)wall=max(.02,abs(p.z));la.xy=unstep(l.xy,vec2(-.5*f.x,0.),(.795-l.y)/.38);l.xy=unstep(l.xy,f*vec2(1.,.55),(.515-l.y)/.47);}
 d=smin(d,cp(la,vec3(.0,.800,.085),vec3(.006,.800,.115),.036,.034),.03);vec3 A=vec3(.006,.795,.118),E=vec3(.016,.640,.150),W=vec3(-.020,.500,.165);d=smin(d,smin(cp(la,A,E,.031,.022),cp(la,E,W,.023,.014),.012),.012);d=smin(d,el(la-vec3(-.028,.455,.168),vec3(.022,.045,.011)),.012);
 vec3 hp=vec3(.006,.515,.050),N=vec3(-.004,.285,.052),F=vec3(.012,.045,.054);d=smin(d,smin(cp(l,hp,N,.056,.034),cp(l,N,F,.036,.018),.02),.03);d=smin(d,el(l-vec3(.020,.205,.054),vec3(.030,.075,.030)),.02);d=smin(d,el(l-vec3(-.024,.016,.060),vec3(.066,.017,.024)),.018);
 return min(d,wall)*H*(gait.y>0.?.5:.6);}
float dark(vec3 p,vec3 n){map(p);return mix(1.,.1,mk);}`,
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
// small things with many legs, from above and a little from the side; the insects are in insects.js. P=[half length, half width, half height, kind]
// kind: 6 tick or mite, 7 woodlouse, 8 centipede, 10 whip spider
// Q=[legs, feelers, wings, head]
K.bug = {
  cam: [-0.72, 0.62, 11],
  src: `${cap}
float leg(vec3 l,vec3 A,vec2 u,float L,float up,float gy,float r){vec3 B=A+vec3(u.x*L*.36,up,u.y*L*.36),C=A+vec3(u.x*L*.78,0.,u.y*L*.78);C.y=gy;vec3 D=C+vec3(u.x*L*.26,-.01,u.y*L*.26);float d=cp(l,A,B,r*1.15,r);d=min(d,cp(l,B,C,r*.85,r*.5));return min(d,cp(l,C,D,r*.42,r*.26));}
float map(vec3 p){float a=P.x,w=P.y,h=P.z,k=floor(P.w+.5);float R0=min(w,h),gy=-h*1.05-.10*Q.x;p.y-=.12*Q.x;vec3 l=vec3(p.xy,abs(p.z));float d=9.,lr=.085*R0+.028;
 if(k==8.){float y=.35*sin(p.x/a*3.2)*w*2.2;p.z-=y;l.z=abs(p.z);d=max(length(vec2(p.y,p.z)/vec2(h,w))-1.,-9.)*R0;d=max(d,abs(p.x)-a);d+=.10*R0*smoothstep(.30,.5,abs(fract(p.x/a*5.5)-.5));float c=a/5.5;float id=clamp(floor(p.x/c+.5),-5.,5.);vec3 q=vec3(p.x-id*c,l.yz);d=min(d,leg(q,vec3(0.,0.,w*.8),normalize(vec2(.55,1.)),Q.x*1.4,.35*h,-h,lr*.9));vec3 he=p-vec3(-a-.3*w,0.,0.);d=min(d,el(he,vec3(.7*w,.7*h,.85*w)));
 }else if(k==7.){d=el(p-vec3(0.,-.2*h,0.),vec3(a,h*1.25,w));d=max(d,-p.y-.55*h);d+=.07*R0*smoothstep(.22,.5,fract(p.x/a*4.6))*step(abs(p.x),.95*a)-.02*R0*n3(p/R0*6.);
 }else if(k==6.){d=el(p,vec3(a*.92,h,w));d+=.02*R0*sin(atan(p.z,p.x)*22.)*smoothstep(.55,1.,length(p.xz/vec2(a,w)));vec3 q=p-vec3(-.98*a,-.1*h,0.);d=smin(d,el(q,vec3(.22*a,h*.36,w*.30)),.06*a);d=min(d,cp(vec3(q.xy,abs(q.z)),vec3(-.05*a,0.,.14*w),vec3(-.30*a,0.,.10*w),.09*R0,.05*R0));
 }else{d=el(p-vec3(.40*a,0.,0.),vec3(.60*a,h*.8,w*.72));d+=.03*R0*smoothstep(.35,.5,abs(fract(p.x/a*4.)-.5));d=smin(d,el(p-vec3(-.45*a,.05*h,0.),vec3(.44*a,h*.75,w)),.06*a);vec3 A=vec3(-.85*a,-.05*h,.35*w);d=min(d,cp(l,A,A+vec3(-.25*a,.05*h,.75*w),.20*R0,.17*R0));d=min(d,cp(l,A+vec3(-.25*a,.05*h,.75*w),A+vec3(-.95*a,.05*h,.35*w),.17*R0,.06*R0));
 }
 // legs and feelers
 if(k!=8.){float n4=k==7.?3.:4.;for(int i=0;i<4;i++){float f=float(i);if(f>n4-.5)break;float u=f/(n4-1.)*2.-1.;float cx=(k==10.?-.35:0.)*a;float sp=(k==6.?.45:k==7.?.55:.25)*a;vec2 dr=normalize(vec2(u*.95,1.));float L=Q.x*(1.+.22*u*(k==6.?-.3:1.));vec3 A=vec3(cx+u*sp,-.30*h,(k==10.?.75:.66)*w);d=min(d,leg(l,A,dr,L,.30*Q.x*(k==7.?.4:1.),gy,lr));}}
 if(Q.y>.01){float hx=k==8.?-a-.7*w:-.95*a;vec3 A=vec3(hx,.18*h,.22*w),B=A+vec3(-.40*Q.y,.35*Q.y,.35*Q.y),C=B+vec3(-.45*Q.y,-.22*Q.y,.35*Q.y);if(k==10.){A=vec3(-.7*a,0.,.7*w);B=A+vec3(-.15*Q.y,.12*Q.y,.55*Q.y);C=B+vec3(-.75*Q.y,-.10*Q.y,.35*Q.y);}d=min(d,cp(l,A,B,lr*.55,lr*.42));d=min(d,cp(l,B,C,lr*.42,lr*.24));}
 return d*.60;}`,
};
