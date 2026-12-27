// A whole fish from its own numbers: how long for its depth, head, eye, mouth, jaw, side fin and tail are true to each other.
// Its width, the fins above and below, scales and whiskers are guesses.
import { K } from './sem.js';
// P=[half length, half depth, head depth ÷ body depth, half of the tail's stalk] Q=[eye height, eye radius, mouth height, jaw ÷ head]
// X=[side fin height, side fin length, half of the tail fin, sort: 0 scales, 1 catfish, 2 eel-like; + .5 with armour; + 10 for each
// hundredth of the width that is pulled: 1000 is as it is first drawn]
K.fish = {
  cam: [-0.3, 0.14, 11],
  src: `
float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.55,min(1.,k));}
float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/max(1e-6,dot(h,h)),0.,1.);return length(q-h*t)-mix(r1,r2,t);}
float se(){return clamp(.5*P.y*P.z/P.x,.035,.16);}
float sm(){return max(.36,se()+.17);}
float kin(){return mod(tint.w,10.);}
float eel(){return step(1.5,kin());}
float hh(float s){float e=se(),m=sm(),h=P.y*P.z;float ped=mix(P.w,P.w*.35,eel());if(s<e)return h*pow(clamp(s/e,.0,1.),.52);if(s<m)return mix(h,P.y,smoothstep(0.,1.,(s-e)/(m-e)));return mix(P.y,ped,pow(smoothstep(0.,1.,clamp((s-m)/(.97-m),0.,1.)),mix(1.05,1.9,eel())));}
float cc(float s){return Q.z*.82*(1.-smoothstep(0.,sm(),s));}
float wr(){return floor(tint.w*.1)*.01;}
float wd(){return mix(.50,.88,smoothstep(5.5,11.,P.x/P.y))*wr();}
// how far from an oval: the quick way is good while it is broad; one that is pulled narrow needs the better one, or its rim swells
float ov(vec2 p,vec2 r){float k=length(p/r);return mix(k*(k-1.)/max(1e-3,length(p/(r*r))),(k-1.)*min(r.x,r.y),smoothstep(.5,1.,wr()));}
float ray(float u){return smoothstep(.16,.02,abs(fract(u)-.5));}
float map(vec3 p){float a=P.x,b=P.y;p.x+=.10*a;p.z+=.10*b*sin(p.x/a*2.2+.6)*smoothstep(-.3*a,a,p.x)*2.2;float s=(p.x+a)/(2.*a),c=clamp(s,0.,1.);float h=max(hh(c),.012),y=p.y-cc(c),w=h*mix(wd(),wd()*1.12,smoothstep(.3,.0,c));
 float d=ov(vec2(y,p.z),vec2(h,w));d=max(d*.62,abs(p.x)-a);float side=smoothstep(.98,.5,abs(y)/h)*step(.002,abs(p.z));
 float so=floor(kin()),arm=step(.35,fract(kin()));
 // skin: scales in rows, plates, or bare
 float hd=se()*2.5;float bo=smoothstep(hd,hd+.05,c);float r=mix(.19*b+.035,.30*b,arm);vec2 g=vec2(p.x,y*(1.+.25*y*y/(h*h)))/r;g.x+=.5*mod(floor(g.y),2.);vec2 f=vec2(fract(g.x)-.12,fract(g.y)-.5);float ln=length(f*vec2(.92,1.));float sc=smoothstep(.13,.02,abs(ln-.50))*step(.0,f.x)+.0*ln;
 d+=bo*(so<.5||arm>.5?1.:.12)*(.013*b+.004)*sc*side;d+=.014*b*(n3(p*vec3(5.,7.,7.)/b)-.5)*(so>.5?2.:.4);
 d-=.012*b*smoothstep(.05,.0,abs(y-.06*h))*bo*(1.-arm);
 // the edge of the gill cover, and the mouth
 float gx=(2.*hd-1.)*a-.30*b*P.z*(1.-pow(clamp(abs(y+.1*h)/h,0.,1.),2.))*-1.;d+=.035*b*smoothstep(.05*b+.01,.0,abs(p.x-gx+.12*b))*step(abs(y),.86*h);
 vec2 mo=vec2(-a,Q.z*.82);vec2 me=mo+vec2(max(.10*b,Q.w*2.*b*P.z*.55),-.10*b*P.z);vec2 q=p.xy-mo,k=me-mo;float t=clamp(dot(q,k)/dot(k,k),0.,1.);d+=.05*b*smoothstep(.045*b+.012,.0,length(q-k*t));
 // eye
 float ex=(2.*max(se(),.04)*1.02-1.)*a+Q.y*.35;float es=clamp((ex/a+1.)*.5,0.,1.);float eh=hh(es);float ey=clamp(Q.x,cc(es)-eh*.62,cc(es)+eh*.66);float ew=eh*wd()*1.1*sqrt(max(.05,1.-pow((ey-cc(es))/eh,2.)));vec3 ep=vec3(p.x-ex,p.y-ey,abs(p.z)-ew+Q.y*.55);d=smin(d,length(ep)-Q.y,.02);d+=.03*b*smoothstep(.03,.0,abs(length(ep.xy)-Q.y*.55))*step(abs(ep.z-Q.y*.6),Q.y);
 // fins above and below
 float dn=smoothstep(.40,.47,c)*smoothstep(.76,.60,c);float an=smoothstep(.62,.68,c)*smoothstep(.90,.76,c);float H=mix(.62*b,.30*a,.25);H=min(H,.75*b);float all=eel()*smoothstep(.28,.4,c)*smoothstep(1.02,.93,c);float up=mix(H*dn,.38*b,all),dw=mix(H*.8*an,.38*b,all*step(.42,c));
 float th=.016+.02*b;float ri=.35*th*ray(p.x/(.085*b+.02)-abs(y)*.5/b);float ft=max(abs(p.z)-th+ri,max(y-h-up,-y));float fb2=max(abs(p.z)-th+ri,max(-y-h-dw,y));if(up>.02)d=smin(d,max(ft*.6,abs(p.x)-a),.04*b);if(dw>.02)d=smin(d,max(fb2*.6,abs(p.x)-a),.04*b);
 // tail
 if(tint.z>.01){float L=min(.42*a,max(1.5*tint.z,.16*a));float x=(p.x-a*.93)/L;float yy=p.y;float hf=mix(P.w,tint.z,smoothstep(0.,.85,x));float ed=.62+.38*pow(clamp(abs(yy)/tint.z,0.,1.),1.4);float tl=max(abs(p.z)-th+.4*th*ray(atan(yy,p.x-a*.75)*9.),max(abs(yy)-hf,max(-x*L,(x-ed)*L)));d=smin(d,tl*.6,.05*b);}
 // side fin
 float ps=clamp(hd+.03,0.,.6);float ph=hh(ps);float py=clamp(tint.x,cc(ps)-ph*.8,cc(ps)+ph*.6);float pw=ph*wd()*sqrt(max(.05,1.-pow((py-cc(ps))/ph,2.)));vec3 o=vec3(p.x-(2.*ps-1.)*a,p.y-py,abs(p.z)-pw*.9);o.xz=R(-.42)*o.xz;o.xy=R(.30)*o.xy;float L2=max(tint.y,.02);vec3 fr=vec3(L2*.5,L2*.21,.02+.012*b);float pf=el(o-vec3(L2*.48,0.,0.),fr);pf+=.35*fr.z*ray(atan(o.y,o.x+.1*L2)*6.);d=smin(d,pf*.7,.03*b);
 // whiskers
 if(so>.5&&so<1.5){vec3 v=vec3(p.xy,abs(p.z));vec3 m0=vec3(-a+.05*b,Q.z*.82,.20*b);d=min(d,cp(v,m0,m0+vec3(-.10*a-.2*b,-.42*b,.55*b),.030*b+.006,.010));d=min(d,cp(v,m0,m0+vec3(.10*a,-.62*b,.42*b),.026*b+.006,.009));}
 return d*.78;}`,
};
