// A whole bird from its own numbers: beak, legs, folded wing, tail and weight are true to each other. Neck, stance and feather pattern are guesses.
import { K } from './sem.js';
import { STEP } from '../gait.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/max(1e-6,dot(h,h)),0.,1.);return length(q-h*t)-mix(r1,r2,t);}float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.55,min(1.,k));}
float beak(vec3 p,vec3 o,float L,float d,float hk,float fl){vec3 q=p-o;float t=clamp(-q.x/L,0.,1.);if(fl>.5)return max((length(vec2((q.y+d*(.34*t-.16*t*t))*(1.+1.1*t),q.z*(.80-.34*t)))-d*.52*sqrt(max(.01,1.-pow(t,7.))))*.6,max(-q.x-L,q.x-.4*d));float dr=.10*L*t*t+hk*d*.42*smoothstep(.55,1.,t);float r=d*.5*(1.-.86*pow(t,.9+.5*hk));vec2 c=vec2(q.y+dr,q.z*1.35);float e=length(c)-max(r,.010);e+=.10*r*smoothstep(.10,.02,abs(q.y+dr+.12*d)/max(.02,d));return max(e*.8,max(-q.x-L,q.x-.4*d));}
float vane(float u){return smoothstep(.10,.0,abs(fract(u)-.5)-.40);}`;
// how deep the ground is under the middle of the body: as its leg is long, and never so near that the body would sink into it
export const standsAt = (b, ph, ta) =>
  -Math.max(0.75 * b + ta * 0.94 + Math.min(ta * 0.55, b * 1.6), b * Math.hypot(2 * Math.sin(ph), Math.cos(ph)) + 0.12 * b + 0.25 * ta);
// its form, as one number: 1 a hooked beak, 2 webs, 4 a flat beak, 8 flippers and a dark back
// P=[body half width, stance angle, beak length, beak depth] Q=[tarsus, wing, secondary, tail] X=[neck, form+head ratio, cx, cy]
K.bird = {
  cam: [-0.34, 0.12, 11],
  src:
    cap +
    STEP +
    `
#define SH mix(1.,.16,back(p))
float mk;
float map(vec3 p){float b=P.x,ph=P.y,fm=floor(tint.y),hr=fract(tint.y);float hk=mod(fm,2.),wb=step(1.5,fm),fl=step(4.,mod(fm,8.)),pg=step(7.5,fm);mk=0.;p.xy+=tint.zw;float a=2.0*b;vec2 u=vec2(-cos(ph),sin(ph)),v=vec2(sin(ph),cos(ph));float rh=hr*b;
 float leg=max(.75*b+Q.x*.94+min(Q.x*.55,b*1.6),b*length(vec2(2.*sin(ph),cos(ph)))+.12*b+.25*Q.x);float gy=-leg;
 vec3 q=vec3(-dot(p.xy,u),dot(p.xy,v),p.z);float ti=.012*b/max(b,.2);float d=el(q-vec3(0.,0.,0.),vec3(a,b*1.02,b*.92));d=smin(d,el(q-vec3(-.38*a,-.10*b,0.),vec3(.62*a,.98*b,.90*b)),.30*b);
 // neck and head
 vec2 nb=u*.72*a+v*.12*b;vec2 nd=normalize(mix(u,vec2(-.18,1.),clamp(tint.x*.55,.25,.95)));vec2 hc=nb+nd*(tint.x*b+rh*.75);d=smin(d,cp(p,vec3(nb*.8,0.),vec3(hc,0.),min(b*.74,rh*1.25+.25*b/(1.+tint.x)),rh*.80),.30*b);float he=el(p-vec3(hc,0.),vec3(rh*1.14,rh,rh*.92));d=smin(d,he,.22*rh);
 float ds=sin(q.x/b*9.+3.*sin(q.y/b*5.+q.z/b*4.));d+=.012*b*ds*smoothstep(.2,.5,abs(q.z)/b+.3);d+=.030*b*(n3(vec3(q.x*2.2,q.y*7.,q.z*7.)/b)-.5);
 d=min(d,length(vec3(p.x-hc.x+rh*.42,p.y-hc.y-rh*.14,abs(p.z)-rh*.80))-rh*.19);d=min(d,beak(p,vec3(hc.x-rh*1.02+.22*P.w,hc.y-rh*.10,0.),max(.03,P.z-.15*rh),min(P.w,rh*1.5),hk,fl));
 if(pg>.5)mk=max(smoothstep(-.05,.18,q.y/b),smoothstep(.1,.0,-dot(p.xy-nb*1.02,nd)/b));
 // tail: a thin fan of feathers
 vec2 td=normalize(mix(-u,vec2(1.,-.12),.45));vec2 tb=-u*.72*a;vec2 r=p.xy-tb;vec3 t=vec3(dot(r,td),dot(r,vec2(-td.y,td.x)),p.z);float tw=min(.42*b,.20*Q.w+.12*b)*(1.+.35*clamp(t.x/max(.05,Q.w),0.,1.));float tl=max(max(abs(t.y)-.035*b-.010,abs(t.z)-tw),max(-t.x-.3*b,t.x-Q.w+.10*Q.w*t.z*t.z/(tw*tw)));tl+=.018*b*vane(t.z/tw*3.);d=smin(d,tl,.05*b);
 // folded wing: two layers of coverts, then the long flight feathers
 float L=Q.y;vec2 wd=normalize(mix(-u,vec2(1.,-.10),.30));vec2 sh=u*.58*a+v*.16*b;vec2 s=p.xy-sh;vec3 w=vec3(dot(s,wd),dot(s,vec2(-wd.y,wd.x)),abs(p.z));float x=w.x/L;float ch=min(.62*Q.z,b*1.25);float top=.34*ch*sqrt(clamp(1.-pow(abs(x*1.15-.12),2.4),0.,1.));float bot=-ch*.62*sqrt(clamp(x*5.+.25,0.,1.))*pow(clamp(1.03-x,0.,1.),.62);float zc=b*.93*sqrt(clamp(1.-pow(clamp((w.x-.58*a)/(1.45*a),-1.,1.),2.)*.9,0.05,1.))*(1.-.10*clamp((w.y/b)*(w.y/b),0.,1.));zc=mix(zc,.12*b,smoothstep(.80,1.05,w.x/(2.15*a)));float th=.055*b+.010;float wg=max(max(w.y-top,bot-w.y),max(-w.x-.05*L,w.x-L));wg=max(wg*.8,abs(w.z-zc)-th);
 float row=step(x,.42);float sc=length(vec2(fract(w.x/(ch*.20)+.5*step(.5,fract(w.y/(ch*.44))))-.15,(fract(w.y/(ch*.22))-.5)*.9));float gv=mix(vane((w.y-bot)/(ch*.17)+x*2.2),smoothstep(.42,.60,sc),row);wg+=.017*b*gv;
 if(pg>.5){float o=.10*b*w.x/L;wg=el(vec3(w.x-.46*L,w.y+.05*b,w.z-zc*.55-.50*b-o),vec3(.56*L,.19*L,.07*b));if(wg<d)mk=1.;}d=min(d,wg);
 // legs: each turns at the knee, which the feathers hide, and folds at the heel, behind. Each foot goes its own way when it walks, half a stride after the other
 float tr=max(.013,Q.x*.040+.010*b),tz=Q.x*.55+(.10+.22*pg)*b,lg=9.;tr=max(tr,.06*b*pg);vec3 f0=vec3((-.10+.32*pg)*b,gy,0.),a0=vec3(f0.x+Q.x*.26,gy+Q.x*.965,0.),kn=vec3(-.05*b,-.52*b,0.);float la=length(a0-kn),lb=length(a0-f0);
 for(int j=0;j<2;j++){vec3 l=vec3(p.xy,abs(p.z)-.34*b),ft=f0,an=a0;float up=0.;
  if(gait.y>0.){l.z=(j==0?p.z:-p.z)-.34*b;vec2 f=foot(gait.x+(j==0?0.:.5));ft.xy+=f*vec2(1.,1.9);float w=clamp((fract(gait.x+(j==0?0.:.5))-gait.y)/(1.-gait.y),0.,1.);up=sin(3.14159*sqrt(w))*(1.-smoothstep(.45,.85,w));vec2 e=ft.xy-kn.xy;float D=length(e),z=max(1.,D/((la+lb)*.999)),A=la*z,B=lb*z,c=(A*A-B*B+D*D)/(2.*D);e/=D;an.xy=kn.xy+e*c+vec2(-e.y,e.x)*sqrt(max(0.,A*A-c*c));}
  else if(j>0)break;
  float g=cp(l,ft,an,tr,tr*1.05);g=min(g,length(l-an)-tr*1.45);g=smin(g,cp(l,an,kn,tr*1.25,max(tr*2.2,.26*b)),.06*b);
  // when a foot leaves the ground its toes hang and close, and before it lands they open
  float co=cos(.7*up),so=sin(.7*up),sp=1.-.6*up;for(int i=0;i<3;i++){float f=float(i)-1.,r=tz*(1.-.16*abs(f));g=min(g,cp(l,ft,ft+vec3(-r*co,.01-r*so,f*tz*.52*sp),tr*.85,tr*.45));}g=min(g,cp(l,ft,ft+vec3(tz*.42*co,.01-tz*.2*so,0.),tr*.75,tr*.4));
  if(wb>.5){vec3 m=l-ft;m.xy=vec2(m.x*co+m.y*so,m.y*co-m.x*so);float w3=max(abs(m.y-.01)-tr*.35,max(max(abs(m.z)-.52*sp*max(0.,-m.x)-.01,m.x),-m.x-tz*.88));g=min(g,w3);}lg=min(lg,g);}
 if(lg<d)mk=0.;d=smin(d,lg,.03*b);
 float gr=p.y-gy+tr*.6+.012*fb(p.xz*3.);if(P.x<0.)return d;return min(d*.62,gr);}
float back(vec3 p){map(p);return mk;}`,
};
K.birdAir = { ...K.bird, src: K.bird.src.replace('return min(d*.62,gr);', 'return d*.62;') };
// the same bird on open wings. P=[body half width, half span, wing length, secondary] Q=[tail, beak, pitch, wing lift] X=[neck, form+head ratio, beak depth, legs]
K.glide = {
  cam: [-0.55, 1.02, 11],
  src:
    cap +
    `
float map(vec3 p){float b=P.x,fm=floor(tint.y),hr=fract(tint.y),hk=mod(fm,2.);p.xy=R(Q.z)*p.xy;float a=2.0*b,rh=hr*b;float az=abs(p.z);float d=el(p,vec3(a,b*.86,b*.92));float n=tint.x*b*.92+rh;vec3 hc=vec3(-.80*a-n*.9,.10*b,0.);d=smin(d,cp(p,vec3(-.6*a,.04*b,0.),hc,b*.62,rh*.8),.3*b);d=smin(d,el(p-hc,vec3(rh*1.14,rh*.9,rh*.92)),.2*rh);d+=.03*b*(n3(vec3(p.x*2.,p.y*7.,p.z*7.)/b)-.5);d=min(d,length(vec3(p.x-hc.x+rh*.42,p.y-hc.y-rh*.2,az-rh*.78))-rh*.18);d=min(d,beak(p,hc+vec3(-rh*1.0,-.05*rh,0.),max(.03,Q.y-.15*rh),min(tint.z,rh*1.5),hk,step(4.,mod(fm,8.))));
 float H=P.y,S=P.w,arm=max(H-P.z,.30*b),hl=max(.05,H-arm);float t=clamp((az-arm)/hl,0.,1.);float c=S*sqrt(max(0.,1.-t*t));float le=-.62*b-.10*S-.18*S*smoothstep(0.,1.,az/max(.05,arm))*step(az,arm)-.18*S*step(arm,az)+ .30*S*t*t+.10*hl*t*t;float te=le+c;float y=p.y-.30*b-Q.w*az*(1.-.25*t)-.05*S*sin(3.14159*clamp((p.x-le)/max(.02,c),0.,1.));float wg=max(max(le-p.x,p.x-te),az-H);float th=.022*S*(1.-.6*t)+.010;
 float fa=t<=0.?az/(S*.115):arm/(S*.115)+atan(az-arm,max(.001,p.x-le+.12*S))*6.5;float fx=(p.x-le)/max(.02,c);float g=vane(fa)*smoothstep(.36,.46,fx);float cv=smoothstep(.40,.60,length(vec2(fract(fx*9.)-.1,(fract(az/(S*.13)+.5*step(.5,fract(fx*4.5)))-.5)*.95)))*step(fx,.40);float ed=.05*S*abs(fract(fa)-.5)*step(.3,fx);wg=max(max(wg,p.x-te+ed),abs(y)-th+.012*S*(g+.45*cv));d=smin(d,wg*.7,.10*b);
 float tx=p.x-.70*a;float tw=(.22*b+.10*Q.x)*(1.+1.1*clamp(tx/max(.05,Q.x),0.,1.));float tl=max(max(abs(p.y-.02*b)-.03*b-.008+.012*b*vane(p.z/tw*3.5),az-tw),max(-tx,tx-Q.x+.12*Q.x*(p.z*p.z)/(tw*tw)));d=smin(d,tl*.8,.08*b);
 if(tint.w>.01){vec3 l=vec3(p.xy,az-.26*b);d=min(d,cp(l,vec3(.5*a,-.5*b,0.),vec3(.5*a+tint.w,-.28*b,0.),max(.014,tint.w*.04),max(.012,tint.w*.03)));}return d*.55;}`,
};
