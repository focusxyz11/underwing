// What reaches wide: a giant water lily's leaf, a fig that props its branches, and one of its props.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/dot(h,h),0.,1.);return length(q-h*t)-mix(r1,r2,t);}`;
// P = [depth of the ribs ÷ half width of the leaf, 1 = turned over, how far it sinks, 1 = a bird on it], Q.x = 1: other leaves around it
K.lily = {
  cam: [0.35, 0.42, 9.4],
  src:
    cap +
    `float leaf(vec3 p,float R0,float H,float rib){float r=length(p.xz),a=atan(p.z,p.x);float e=clamp(r/R0,0.,1.2);float rim=smoothstep(.93,1.,e);float slit=smoothstep(.10,.02,abs(abs(a)-1.5708)*r/R0)*smoothstep(.9,.99,e);float y=p.y-rim*.34*(1.-slit)+.012*sin(a*21.+r*5.)*e;float d=max(abs(y)-.035,r-R0);d=max(d,-(r-.0)*0.-1.);if(rib>.5){float s=r<R0*.36?8.:r<R0*.62?16.:r<R0*.84?32.:64.;float st=6.28318/s;float b=mod(a+st*.5,st)-st*.5;float h=max(.05,H*(1.-e));float w=.02+.05*(1.-e);float g=max(max(abs(b)*r-w,abs(p.y+h*.5)-h*.5),r-R0*.98);float c=max(max(abs(mod(r+.09,.19)-.095)-.012,abs(p.y+.35*h)-.35*h),r-R0*.97);d=min(d,min(g,c));d=min(d,cp(p,vec3(0.),vec3(.1,-3.2,.1),.12,.10));}return d;}
float map(vec3 p){if(P.y>.5){p.y=-p.y-.3;if(sec.x<.5)p.yz=R(.2)*p.yz;return leaf(p,2.7,2.7*P.x,1.)*.5;}p.y+=.55;vec3 q=p;q.y+=P.z*exp(-dot(p.xz,p.xz)*.35);float d=leaf(q,2.7,2.7*P.x,1.);float r=length(p.xz);float w=max(abs(p.y+.05+.018*sin(p.x*3.+2.*sin(p.z*1.3))*sin(p.z*4.))-.012,2.68-r);
 if(Q.x>.5){d=min(d,leaf(p-vec3(4.9,0.,-3.4),2.2,.2,0.));d=min(d,leaf(p-vec3(-4.6,0.,-4.4),2.5,.2,0.));d=min(d,leaf(p-vec3(-5.2,0.,1.9),2.0,.2,0.));vec3 f=p-vec3(2.9,.25,-3.2);for(int i=0;i<9;i++){float a=float(i)*.698;d=min(d,length((f-vec3(.24*cos(a),.12,.24*sin(a)))*vec3(1.,.6,1.))-.15);}}
 d=min(d,w);if(P.w>.5){vec3 b=q-vec3(.35,.0,.1);float l=min(cp(b,vec3(-.05,.03,.06),vec3(0.,.50,.03),.014,.016),cp(b,vec3(.10,.03,-.06),vec3(.03,.50,-.03),.014,.016));vec3 z=b-vec3(.02,.60,0.);z.xy=R(-.25)*z.xy;l=min(l,(length(z*vec3(.55,1.,1.))-.125)*.8);l=min(l,cp(b,vec3(-.14,.66,0.),vec3(-.27,.86,0.),.055,.04));l=min(l,length(b-vec3(-.29,.90,0.))-.058);l=min(l,cp(b,vec3(-.33,.90,0.),vec3(-.45,.87,0.),.02,.006));l=min(l,cp(b,vec3(.2,.60,0.),vec3(.34,.55,0.),.06,.02));for(int i=0;i<3;i++){float a=float(i)*.9-.9;l=min(l,cp(b,vec3(-.05,.035,.06),vec3(-.05-.2*cos(a),.03,.06+.2*sin(a)),.009,.006));l=min(l,cp(b,vec3(.10,.035,-.06),vec3(.10-.2*cos(a),.03,-.06+.2*sin(a)),.009,.006));}d=min(d,l);}return d*.5;}`,
};
// P = [how many roots reach the ground, how thick they look, 1 = none], a crown wider than it is tall
K.fig = {
  cam: [-0.3, 0.1, 11],
  src:
    cap +
    `float map(vec3 p){float G=-2.5;float a=atan(p.z,p.x);float d=cp(p,vec3(0.,G-.2,0.),vec3(0.,-.4,0.),.34+.10*sin(a*7.)*smoothstep(-1.2,-2.5,p.y)+.35*smoothstep(-1.7,-2.6,p.y),.26);
 for(int s=0;s<2;s++){float u=s==0?1.:-1.;d=smin(d,cp(p,vec3(0.,-.6,0.),vec3(u*1.3,.15,0.),.20,.15),.12);d=smin(d,cp(p,vec3(u*1.3,.15,0.),vec3(u*3.0,.32,0.),.15,.06),.08);d=smin(d,cp(p,vec3(0.,-.5,0.),vec3(u*.9,.9,-.9*u),.16,.07),.1);}
 float n=floor(P.x+.5);for(int i=0;i<12;i++){float f=float(i);if(f>=n)break;float u=mod(f,2.)<.5?1.:-1.;float x=u*(1.05+1.75*(floor(f*.5)+.5)/max(1.,ceil(n*.5)));float top=mix(.1,.32,clamp((abs(x)-1.3)/1.7,0.,1.));float r=max(.018,P.y);d=smin(d,cp(p+vec3(.05*sin(p.y*2.+f),0.,.04*cos(p.y*2.3+f)),vec3(x,G-.1,0.),vec3(x,top,0.),r*(1.+.8*smoothstep(-2.,-2.5,p.y)),r),.04);}
 float c=9.;for(int i=0;i<9;i++){float f=float(i);vec3 o=vec3((h1(f+1.)-.5)*5.6,.95+.85*h1(f+7.)-.12*abs((h1(f+1.)-.5)*5.6)*.6,(h1(f+13.)-.5)*2.4);c=smin(c,(length((p-o)*vec3(.62,1.,.75))-.62),.25);}
 if(c<.5)c+=.16*(n3(p*4.2)-.5)+.12*(n3(p*10.)-.5);d=min(d,c*.7);
 for(int i=0;i<5;i++){float f=float(i);float x=(h1(f+31.)-.5)*5.;d=min(d,cp(p,vec3(x,.25,.3),vec3(x+.04,-.35-.8*h1(f+41.),.32),.012,.007));}
 return min(d,p.y-G+.06*fb(p.xz*2.))*.7;}`,
};
// one root under a branch. P = [width ÷ length], Q.x = 1: weight pressing on it
K.prop = {
  cam: [-0.4, 0.14, 11],
  src:
    cap +
    `float map(vec3 p){float G=-2.6,T=2.0,r=max(.035,.5*P.x*4.6);float k=Q.x*.7;float s=clamp((p.y-G)/(T-G),0.,1.);vec3 q=p;q.x-=k*sin(3.14159*s);float y=p.y+k*k*.3*step(0.,p.y);float a=atan(q.z,q.x);float d=max(length(q.xz)-r*(1.+.12*sin(a*3.+p.y*2.5)+1.1*smoothstep(-2.1,-2.7,p.y)+.7*smoothstep(1.5,2.,p.y)),max(G-.2-p.y,p.y-T-.1));for(int i=0;i<4;i++){float f=float(i)*1.6+.5;d=smin(d,cp(p,vec3(0.,G+.35,0.),vec3(cos(f)*(.7+r),G-.05,sin(f)*(.7+r)),r*.45,.03),.08);}
 float b=length(vec2(p.y-T-.38-.05*p.x,p.z)*vec2(1.,1.))-.46-.05*n3(p*vec3(2.,7.,7.));d=smin(d*.8,b,.15);for(int i=0;i<3;i++){float f=float(i);float x=-2.4+1.9*f+.3*sin(f*5.);if(abs(x)<.4)x+=.9;d=min(d,cp(p,vec3(x,T,.1),vec3(x+.08,T-1.-.9*h1(f+3.),.12),.03,.012));}return min(d,p.y-G+.10*fb(p.xz*1.6))*.72;}`,
};
