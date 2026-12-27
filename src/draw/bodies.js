// Whole bodies in ink, from the same sizes as their working drawings (src/shape.js holds the same rules in the other language).
import { K } from './sem.js';
import './fish.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/max(1e-6,dot(h,h)),0.,1.);return length(q-h*t)-mix(r1,r2,t);}
float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.6,min(1.,k));}
void sg(vec2 p,vec2 a,vec2 b,inout float d,inout float s){vec2 e=b-a,w=p-a;vec2 q=w-e*clamp(dot(w,e)/max(1e-7,dot(e,e)),0.,1.);d=min(d,dot(q,q));bool c1=p.y>=a.y,c2=p.y<b.y,c3=e.x*w.y>e.y*w.x;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s;}`;
// P=[sort + depth, nose to first back fin, its height, its width] Q=[nose to second, its height, nose to side fin, nose to belly fin]
// X=[front edge of the side fin, where the tail starts, its upper half, its lower half], all as shares of the whole length
K.shark = {
  cam: [-0.3, 0.13, 11],
  src: `${cap}
const float Z=6.;
float so(){return floor(P.x);}
float ped(){return so()<.5?.020:so()<1.5?.030:.019;}
float hf(float s){float H=fract(P.x)*.5,cd=tint.y;float e=so()<.5?.60:so()<1.5?.64:.86;if(s<.35)return H*pow(max(1e-4,sin(1.5708*clamp(s/.35,0.,1.))),e);float t=clamp((s-.35)/(cd-.35),0.,1.);return ped()+(H-ped())*(1.-pow(t,1.55));}
float five(vec2 p,vec2 a,vec2 b,vec2 c,vec2 d,vec2 e){float q=1e3,s=1.;sg(p,a,b,q,s);sg(p,b,c,q,s);sg(p,c,d,q,s);sg(p,d,e,q,s);sg(p,e,a,q,s);return s*sqrt(q);}
float fin(vec2 p,float x,float b,float h,float y,float k){float t=so()>.5&&so()<1.5?.98:1.02;return five(p,vec2(x,y-k*.012),vec2(x+b*t,y+k*h),vec2(x+b*.86,y+k*h*.3),vec2(x+b*1.22,y+k*h*.06),vec2(x+b,y-k*.012));}
float slab(float f,float z,float th,float u){return length(max(vec2(f+.004,abs(z)-th*(1.-.72*clamp(u,0.,1.))),0.))+min(max(f+.004,abs(z)-th*(1.-.72*clamp(u,0.,1.))),0.)-.0035;}
float map(vec3 w){vec3 p=w/Z;p.x+=.485;p.z-=.020*sin(p.x*5.2-1.2)*smoothstep(.25,1.,p.x);float cd=tint.y,s=p.x,H=fract(P.x)*.5;float hd=step(.5,so())*step(so(),1.5);
 float h=hf(s);float wd=mix(.86,.94,hd)*mix(1.,.72,smoothstep(.45,1.,s/cd));float d=(length(vec2(p.y,p.z/wd))-h);d=max(d*.8,max(-s,s-cd-.004));
 // the keel beside the stalk, in the fast ones
 if(hd<.5)d=smin(d,el(p-vec3(cd-.035,0.,0.),vec3(.075,.0075,.034)),.008);
 float b=P.w;float y1=hf(P.y+b*.5)*.96;d=smin(d,slab(fin(p.xy,P.y,b,P.z,y1,1.),p.z,.0095,(p.y-y1)/P.z),.007);
 float b2=Q.y*(so()<.5?.7:so()<1.5?1.5:.65)+.004;float y2=hf(Q.x+b2*.5)*.96;d=smin(d,slab(fin(p.xy,Q.x,b2,Q.y,y2,1.),p.z,.0065,(p.y-y2)/Q.y),.004);
 float ya=-hf(Q.x+.04)*.95;float bn=max(b2*.7,.012),hn=max(Q.y*.75,.012);d=smin(d,slab(fin(p.xy,min(Q.x+.03,cd-.05),bn,hn,ya,-1.),p.z,.0055,0.),.004);
 // belly fins, a pair
 float yv=-hf(Q.w+.025)*.80;vec3 v=vec3(p.xy,abs(p.z)-.022);v.y-=yv;v.yz=R(.62)*v.yz;d=smin(d,slab(fin(v.xy,Q.w,.05,.046,0.,-1.),v.z,.0060,0.),.006);
 // side fins: a front edge as long as measured, leaning back
 float pb=mix(.070,.075,hd),ln=so()<.5?.942:so()<1.5?.873:.908;float hp=hf(Q.z+pb*.5);vec3 a=vec3(p.xy,abs(p.z));vec2 o=vec2(-hp*.50,hp*wd*.72);float g=.62;vec2 r=vec2(dot(a.yz-o,vec2(-sin(g),cos(g))),dot(a.yz-o,vec2(cos(g),sin(g))));
 vec2 t=vec2(Q.z+tint.x*cos(ln),tint.x*sin(ln));float pf=five(vec2(s,r.x),vec2(Q.z,-.012),t,mix(t,vec2(Q.z+pb*.95,tint.x*.24),.55)+vec2(-.004,0.),vec2(Q.z+pb*.95+tint.x*.2,tint.x*.24),vec2(Q.z+pb,-.012));d=smin(d,slab(pf,r.y,.0100,r.x/tint.x),.008);
 // the tail
 float ua=so()<.5?.7330:so()<1.5?.2618:.7330,la=so()<.5?.7679:so()<1.5?.8727:.7505;vec2 u=vec2(cos(ua),sin(ua)),n=vec2(u.y,-u.x);float up=tint.z,lo=tint.w,pd=ped(),W=up*mix(.17,.20,hd);vec2 c0=vec2(cd,pd);float q=1e3,k=1.;
 vec2 A=vec2(cd-.012,pd*.9),B=c0+u*up,C=c0+u*up*.9+n*W*.45,D=c0+u*up*.8+n*W*.42,E=c0+u*up*.72+n*W*.66,F=vec2(cd+up*.3*u.x+W*.62,pd*.2+up*.1*u.y),G=vec2(cd+lo*cos(la),-pd-lo*sin(la)),I=vec2(cd-.012,-pd*.9);vec2 x=p.xy;
 sg(x,A,B,q,k);sg(x,B,C,q,k);sg(x,C,D,q,k);sg(x,D,E,q,k);sg(x,E,F,q,k);sg(x,F,G,q,k);sg(x,G,I,q,k);sg(x,I,A,q,k);d=smin(d,slab(k*sqrt(q),p.z,.0085,length(x-c0)/up),.007);
 // skin: a dark back meets a pale belly; gills, eye, mouth
 float gl=Q.z-.012;for(int i=0;i<5;i++){float f=float(i);d+=.0022*smoothstep(.0013,.0,abs(s-gl+f*mix(.0150,.0115,hd)-.05*(p.y+.2*h)*(p.y+.2*h)/max(h,.01)))*step(abs(p.y+.012*hd),h*mix(.62,.30,hd));}
 float ex=mix(.062,.072,hd);float ey=hf(ex)*.26;float eh=hf(ex);float ez=eh*wd*sqrt(max(.05,1.-(ey/eh)*(ey/eh)));vec3 e=vec3(p.x-ex,p.y-ey,abs(p.z)-ez+.004);float el_=length(e.xy/vec2(1.,mix(1.,.6,hd)));d+=.0034*smoothstep(.0026,.0,abs(el_-mix(.0112,.0150,hd)));d=min(d,el(e,vec3(mix(.0095,.0135,hd),mix(.0095,.0075,hd),.0105)));
 float mx=mix(.105,.085,hd);d+=.0085*smoothstep(.0048,.0,abs(p.y+hf(s)*.52-.30*(s-mx)*step(s,mx)))*smoothstep(.045,.055,s)*step(s,mx)*step(p.y,0.);
 d+=.0016*smoothstep(.004,.0,abs(p.y+.10*h-.004*sin(s*46.)-.003*n2(vec2(s*30.,3.))))*smoothstep(.10,.20,s)*step(s,cd);d+=.0009*(n3(p*vec3(60.,150.,150.))-.5);
 return d*Z*.62;}`,
};
// the fish of src/draw/fish.js, with the fins where this sort has them: how far along, how tall ≈. FINS in src/shape.js says the same
const FINLINE = /float dn=smoothstep[^;]*;.*?float up=mix[^;]*;/,
  fins = (up, dw, more = '') => ({
    ...K.fish,
    src: K.fish.src.replace(FINLINE, `float up=b*(${up}),dw=b*(${dw});`).replace('return d*.78;', more + 'return d*.78;'),
  }),
  from = (a, b, h) => `${h}*smoothstep(${a},${(a + 0.05).toFixed(2)},c)*smoothstep(${b},${(b - 0.12).toFixed(2)},c)`;
K.fishBack = fins(from(0.7, 0.97, '.50'), from(0.72, 0.97, '.50'));
K.fishNose = fins(
  from(0.58, 0.92, '.42'),
  from(0.56, 0.92, '.46'),
  'vec3 m1=vec3(-a+.06*b,Q.z*.82-.10*b,0.);d=smin(d,cp(p,m1,m1+vec3(-.20*b,-.42*b,0.),.115*b,.070*b),.07*b);',
);
K.fishKnife = fins('0.', '.34*smoothstep(.16,.24,c)*smoothstep(1.02,.90,c)');
K.fishVolt = fins(from(0.74, 0.92, '.26'), from(0.7, 0.92, '.42'));
// one stripe of colour along its side
K.tetra = {
  ...K.fish,
  src: `#define PAINT smoothstep(.22,.15,abs((p.y-Q.z*.10)/P.y-.12+.06*p.x/P.x))*step(p.x,P.x*.72)*step(-P.x*.93,p.x)\n` + K.fish.src,
};
// open wings from above, set out as in a drawer. P=[sort: 0 butterfly, 1 hawkmoth, 2 cicada; body length, body width]
// Q=[front wing: length, width; hind wing: length, width]
K.winged = {
  cam: [0, 1.32, 11],
  src: `${cap}
float ra(float u){return smoothstep(.13,.02,abs(fract(u)-.5));}
// one wing in its own frame: t along, c across from the leading edge back. Returns how far outside, and says where it is
float wing(vec2 q,float L,float W,float so,float hd,out vec2 uv){float t=clamp(q.x/L,0.,1.);float w,e;float u;
 if(hd<.5){if(so<.5){w=pow(t,.46)*pow(max(0.,1.-pow(t,4.2)),.62);e=.13*sin(3.1416*t)-.24*pow(t,6.);}else if(so<1.5){w=1.06*pow(t,.5)*pow(max(0.,1.-pow(t,2.6)),.85);e=.12*sin(3.1416*t);}else{u=pow(t,.8);w=pow(max(0.,4.*u*(1.-u)),.5);e=.32*pow(max(0.,sin(3.1416*t)),.8);}}
 else{if(so<.5){u=pow(t,.85);w=pow(max(0.,4.*u*(1.-u)),.46);e=.46*pow(max(0.,sin(3.1416*t)),.7);}else if(so<1.5){u=pow(t,.8);w=pow(max(0.,4.*u*(1.-u)),.55);e=.36*pow(max(0.,sin(3.1416*t)),.8);}else{u=pow(t,.8);w=pow(max(0.,4.*u*(1.-u)),.5);e=.40*pow(max(0.,sin(3.1416*t)),.8);}}
 float a=W*e,b=a-W*w;uv=vec2(t,clamp((a-q.y)/max(.001,W*w),0.,1.));float d=max(q.y-a,b-q.y);return max(d*.62,max(-q.x,q.x-L));}
// what is drawn on a wing: veins, scales, spots
float mark(vec2 q,vec2 uv,float L,float W,float so,float hd){float t=uv.x,c=uv.y;float v;
 if(so>1.5){float m=0.;float a=atan(q.y-W*.10,q.x+.10*L);m=max(m,smoothstep(.010,.003,abs(c-.10)*W*.5));m=max(m,ra(a*7.5+.3)*step(.18,t)*step(t,.93));m=max(m,smoothstep(.022,.006,abs(c-.93)*W)*step(.05,t));m=max(m,smoothstep(.020,.005,abs(t-.42-.12*c)*L)*step(.12,c));m=max(m,smoothstep(.020,.005,abs(t-.66-.08*sin(c*19.))*L)*step(.12,c));return m;}
 v=ra(atan(q.y+.02*W,q.x+.03*L)*(hd<.5?6.2:4.6));
 if(so<.5){float ed=min(1.-t,min(1.-c,1.))*1.;float band=smoothstep(.17,.13,min((1.-t)*1.25,(1.-c)*.9));vec2 g=vec2(t*17.,c*13.);float dot_=smoothstep(.34,.20,length(vec2(fract((t+c)*9.)-.5,(min((1.-t)*1.25,(1.-c)*.9)-.075)*12.)));return max(v*step(.14,t),.0)+band*(1.-1.6*dot_);}
 float wv=smoothstep(.10,.02,abs(fract(t*3.2+.35*sin(c*7.)+.2*n2(q*4.))-.5));return .55*v*step(.2,t)+.7*wv;}
float map(vec3 w){float so=P.x,L=P.y,B=P.z*.5;vec3 p=w;p.z+=mix(.0,.10,step(.5,so))*L*0.;float s=sign(p.x);vec3 a=vec3(abs(p.x),p.y,-p.z);
 // a.z points forward, to the head
 float rf=so<.5?.20:so<1.5?.22:.20,rh=so<.5?.08:so<1.5?.12:.08;float af=so<.5?.4538:so<1.5?.2269:.1222,ah=so<.5?-.5934:so<1.5?-.4712:-.4189;
 vec2 uv;float d=9.;vec2 q=vec2(a.x-B*.8,a.z-rf*L);q=vec2(cos(af)*q.x+sin(af)*q.y,-sin(af)*q.x+cos(af)*q.y);float f=wing(q,Q.x,Q.y,so,0.,uv);float m=mark(q,uv,Q.x,Q.y,so,0.);
 float cv=.10*Q.y*sin(3.1416*uv.y)*(1.-uv.x);float th=.016+.014*(1.-uv.x);float yy=p.y-.10-cv-.05*uv.x*Q.x*step(1.5,so);float fw=max(f,abs(yy)-th-.016*m);d=min(d,fw*.8);
 q=vec2(a.x-B*.75,a.z-rh*L);q=vec2(cos(ah)*q.x+sin(ah)*q.y,-sin(ah)*q.x+cos(ah)*q.y);f=wing(q,Q.z,Q.w,so,1.,uv);m=mark(q,uv,Q.z,Q.w,so,1.);float hw=max(f,abs(p.y+.02-.05*Q.w*sin(3.1416*uv.y))-.014-.015*m);d=min(d,hw*.8);
 // body: head, chest, belly in rings; the head end is at +.5, the tail end at -.5
 float hl=so<1.5?.12:.13;vec3 c=vec3(p.x,p.y,a.z);float ch=el(c-vec3(0.,.03,.24*L),vec3(B*(so<.5?1.:1.02),B*.86,.165*L));
 float t=clamp((.12*L-c.z)/(.62*L),0.,1.);float rb=B*(so<.5?.62*(1.-.45*t*t):so<1.5?.92*(1.-pow(t,2.4)*.86):.92*(1.-pow(t,1.7)*.90));float be=max(length(vec2(c.x,c.y*1.08))-rb,max(c.z-.14*L,-.5*L-c.z));be+=.035*B*smoothstep(.30,.5,abs(fract(t*8.)-.5))*step(.05,t);
 float fz=so<1.5?.02*n3(c*vec3(16.,16.,9.)):.0;ch-=fz*1.4;be-=fz;d=min(d,smin(ch,be*.85,.10*B));
 vec3 hc=c-vec3(0.,.01,(.5-hl*.5)*L);float hr=so<.5?B*.62:so<1.5?B*.62:B*.86;float he=el(hc,vec3(hr,hr*.80,hl*.56*L));d=smin(d,he,.08*B);
 vec3 ey=vec3(a.x-hr*(so>1.5?1.02:.78),p.y-.03,hc.z-.01*L);d=min(d,length(ey)-hr*(so>1.5?.30:.42));
 if(so>1.5){d+=.0;float sh=el(c-vec3(0.,.16*B,.17*L),vec3(B*.80,B*.80,.085*L));d=smin(d,sh,.03);}
 // feelers
 vec3 l=vec3(a.x,p.y,a.z);vec3 h0=vec3(hr*.30,.06,.47*L);if(so<.5){vec3 e=vec3(.34*L,.10,.86*L);d=min(d,cp(l,h0,e,.018,.018));d=min(d,cp(l,e,e+vec3(.035*L,0.,.05*L),.022,.045));}else if(so<1.5){vec3 e=vec3(.40*L,.10,.74*L);float an=cp(l,h0,e,.045,.022);an-=.018*ra(length(l-h0)*13.);d=min(d,an);}else d=min(d,cp(l,h0+vec3(hr*.25,0.,.02),vec3(.17*L,.06,.60*L),.022,.008));
 return d*.62;}`,
};
