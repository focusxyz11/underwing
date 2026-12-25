// Leg bones drawn from their own numbers: length and width are true to each other.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/dot(h,h),0.,1.);return length(q-h*t)-mix(r1,r2,t);}float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.55,min(1.,k));}
// thigh bone, standing on y=0. F: 0 mammal, 1 reptile, 2 dinosaur
float fem(vec3 p,float L,float r,float F){float s=clamp(p.y/L,0.,1.);vec3 q=p;q.x+=(F>.5&&F<1.5?.055:.012)*L*sin(6.283*s*(F>.5&&F<1.5?.9:.5));q.z-=.022*L*sin(3.1416*s);float rr=r*(1.+.95*exp(-s*L/(r*2.4))+.42*exp(-(1.-s)*L/(r*3.)));float d=max(length(q.xz*vec2(1.,1.08))-rr,max(-q.y+.5*r,q.y-L+.9*r));
 vec3 h=F<.5?vec3(-2.15*r,L-.55*r,0.):F<1.5?vec3(-.85*r,L-.55*r,0.):vec3(-2.05*r,L-.95*r,0.);float hr=F<.5?1.08*r:F<1.5?1.05*r:1.12*r;d=smin(d,cp(q,vec3(.1*r,L-(F<.5?2.2:1.5)*r,0.),h,r*1.0,hr*.78),.35*r);d=smin(d,length(q-h)-hr,.10*r);
 d=smin(d,el(q-vec3(1.0*r,L-(F<.5?.75:1.25)*r,-.1*r),vec3(.86,F<.5?1.65:1.35,1.0)*r),.35*r);if(F<.5)d=smin(d,el(q-vec3(-.95*r,L-4.0*r,-.35*r),vec3(.50,.85,.50)*r),.3*r);if(F>1.5)d=smin(d,el(q-vec3(-1.05*r,L*.56,-.5*r),vec3(.42,1.9,.55)*r),.25*r);if(F>.5&&F<1.5)d=smin(d,el(q-vec3(-1.1*r,L-2.6*r,-.2*r),vec3(.6,1.2,.6)*r),.3*r);
 vec3 c=vec3(abs(q.x)-1.02*r,q.y-1.02*r,q.z+.10*r);d=smin(d,el(c,vec3(1.02,1.12,1.45)*r),.28*r);d=max(d,-(length((q-vec3(0.,.55*r,1.75*r))*vec3(1.,.62,1.))-.80*r));d=smin(d,el(q-vec3(0.,2.1*r,.5*r),vec3(1.25,1.5,.95)*r),.3*r);
 return d+.020*r*(n3(q*vec3(9.,2.5,9.)/r*.55)-.5)*2.;}
// upper arm bone
float hum(vec3 p,float L,float r,float F){float s=clamp(p.y/L,0.,1.);vec3 q=p;q.x-=.020*L*sin(6.283*s);float rr=r*(1.+.55*exp(-s*L/(r*2.8))+.75*exp(-(1.-s)*L/(r*3.4)));float d=max(length(q.xz*vec2(1.,1.06))-rr,max(-q.y+.6*r,q.y-L+.9*r));d=smin(d,el(q-vec3(.55*r,L-1.05*r,-.25*r),vec3(1.45,1.15,1.45)*r),.25*r);d=smin(d,el(q-vec3(-1.05*r,L-1.05*r,.55*r),vec3(.80,1.25,.85)*r),.25*r);float t=smoothstep(.50,.66,s)*(1.-smoothstep(.86,.95,s));d=smin(d,length((q-vec3(-1.05*r,q.y,.75*r)).xz)-(.95*t-.40)*r,.30*r);
 float w=1.75*r;d=smin(d,max(length(vec2(q.y-.80*r,q.z-.15*r))-(.82-.18*cos(q.x/r*2.4))*r,abs(q.x)-w),.22*r);d=smin(d,el(vec3(abs(q.x)-1.65*r,q.y-1.55*r,q.z+.1*r),vec3(.62,1.0,.62)*r),.35*r);d=max(d,-(length(q-vec3(0.,2.0*r,.95*r))-.62*r));return d+.020*r*(n3(q*vec3(9.,2.5,9.)/r*.55)-.5)*2.;}`;
// P = [form, thigh width ÷ length, arm bone length ÷ thigh length (0 = none), arm width ÷ thigh length], Q.x = 1: a stone on top, Q.y = how heavy it looks, Q.z = 1: the bone breaks
K.bone2 = {
  cam: [-0.3, 0.1, 11],
  src:
    cap +
    `float map(vec3 p){float L=5.5,F=P.x;float r=.5*P.y*L;vec3 q=p;q.y+=2.75;if(Q.x>.5){L=3.6;r=.5*P.y*L;q.y+=.30;float d;if(Q.z>.5){float c=L*.52+.30*r*sin(q.x/r*5.)+.22*r*sin(q.x/r*13.+q.z/r*4.);vec3 t=q-vec3(-.25*r,L*.52,0.);t.xy=R(-.34)*t.xy;t+=vec3(-.75*r,L*.52+.75*r,0.);float c2=L*.52+.30*r*sin(t.x/r*5.)+.22*r*sin(t.x/r*13.+t.z/r*4.);d=min(max(fem(q,L,r,F),q.y-c),max(fem(t,L,r,F),c2-t.y));q=t;}else d=fem(q,L,r,F);float s=.55+1.05*Q.y;vec3 b=q-vec3(-.75*r,L+.1*r+s*.80,0.);b.xz=R(.4)*b.xz;vec3 a=abs(b)-vec3(s*.95,s*.62,s*.85);float bx=length(max(a,0.))+min(max(a.x,max(a.y,a.z)),0.)-.10;bx-=.22;bx+=.16*(n3(b*1.7)-.5)+.03*(n3(b*6.)-.5);float g=p.y+3.05+.02*fb(p.xz*3.);return min(min(d,bx),g)*(Q.z>.5?.5:.7);}
 float x=P.z>.01?1.18:0.;float d=fem(q-vec3(-x,0.,0.),L,r,F);if(P.z>.01)d=min(d,hum(q-vec3(x+.15,0.,0.),L*P.z,.5*P.w*L,F));return d*.72;}`,
};
// the bone cut across. P.x = cavity ÷ width, P.y = the share of it that standing needs, lifted out
K.ring = {
  cam: [0.35, 0.74, 9.4],
  src: `float map(vec3 p){float ro=2.45,ri=ro*P.x;float a=atan(p.z,p.x),l=length(p.xz);float w=6.28318*clamp(P.y,0.,1.);float da=abs(a-1.15);da=min(da,6.28318-da);float up=1.15;float lip=.016*(n3(p*5.)-.5);vec2 g=p.xz*3.3;vec3 v=vor(g);float ost=.012*sin(min(v.x,.5)*30.)-.05*smoothstep(.12,.07,v.x);float inn=ri*(1.+.05*sin(a*3.+1.)+.03*sin(a*7.));float body=max(max(l-ro*(1.+.02*sin(a*2.)),inn-l),max(p.y-.6-ost,-p.y-2.4))+lip;float half1=l*(da-.5*w);float d=max(body,-half1);
 if(P.y>.0){vec3 q=p-vec3(0.,up,0.);float b2=max(max(l-ro,inn-l),max(q.y-.6,-q.y-.6));float mw=max(l*(da-.5*w),-.0);d=min(d,max(b2,l*da-max(.5*w*l,.022)));}
 float tb=max(l-inn,max(p.y-.15,-p.y-2.4));float net=abs(n3(p*2.6)-.5)-.055;d=min(d,max(tb,net*.5));return d*.5;}`,
};
// a hind leg, standing. P.x = 0 straight to 1 crouched, P.y = width ÷ length, P.z = form, Q.z = 1: the thigh breaks
K.limb = {
  cam: [-0.18, 0.1, 11],
  src:
    cap +
    `float seg(vec3 p,vec3 a,vec3 b,float r){float d=cp(p,a,b,r,r*.92);d=smin(d,length(p-a)-r*1.75,r*.9);return smin(d,length(p-b)-r*1.65,r*.9);}float map(vec3 p){float c=P.x;float G=-2.95;float L=2.35,r=clamp(.5*P.y*L,.07,.40);vec2 foot=vec2(0.,G+.12);float a3=mix(.10,.62,c),a2=mix(.10,1.12,c),a1=mix(.08,1.05,c);float Lm=mix(.62,1.25,c);vec3 F=vec3(-.1,G+.16,0.);vec3 An=F+vec3(sin(a3)*Lm,cos(a3)*Lm,0.);vec3 Kn=An+vec3(-sin(a2)*L*1.02,cos(a2)*L*1.02,0.);vec3 Hp=Kn+vec3(sin(a1)*L,cos(a1)*L,0.);vec3 q=p;q.x+=Hp.x*.55;float d;if(Q.z>.5){vec3 m=mix(Hp,Kn,.52),t=normalize(Hp-Kn),o=vec3(-t.y,t.x,0.);float w=.16*r*sin(q.x/r*4.+q.z/r*3.);vec3 a=m+o*1.5*r-t*.5*r,b=m-o*1.5*r+t*.5*r;d=max(cp(q,Hp,a,r,r),dot(a-q,t)+w);d=smin(d,length(q-Hp)-r*1.75,r*.9);float e=max(cp(q,Kn,b,r,r),dot(q-b,t)+w);e=smin(e,length(q-Kn)-r*1.65,r*.9);d=min(d,e);}else d=seg(q,Hp,Kn,r);d=min(d,seg(q,Kn,An,r*.82));d=min(d,cp(q,Kn+vec3(.35*r,0.,-1.5*r),An+vec3(.4*r,0.,-1.2*r),r*.34,r*.30));d=min(d,seg(q,An,F,r*.66));for(int i=0;i<3;i++){float z=(float(i)-1.)*r*1.1;d=min(d,cp(q,F+vec3(0.,0.,z*.6),F+vec3(-.62,-.08,z*1.3),r*.44,r*.24));}d=min(d,cp(q,An,An+vec3(r*2.6,r*1.1,0.),r*.62,r*.5));d=min(d,el(q-Kn-vec3(-r*2.1,0.,0.),vec3(r*.6,r*.95,r*.8)));
 vec3 h=q-Hp;vec3 w=h;w.xy=R(-.42)*w.xy;float il=el(w-vec3(.10,.62,-.05),vec3(1.05,.46,.13));il=max(il,-(length(w.xy-vec2(.25,1.35))-.52));d=smin(d,smin(il,cp(h,vec3(.05,.05,0.),vec3(.10,.42,0.),r*1.5,r*1.1),.16),.08);d=smin(d,cp(h,vec3(.1,.05,-.03),vec3(1.05,-.10,-.08),r*.9,r*.55),.10);float g=p.y-G+.03*fb(p.xz*3.);return min(d,g)*.7;}`,
};
