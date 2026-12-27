// A rod with round ends, as long and as wide as it was measured. An egg also has its own taper and bend.
// Skin, tails and the net on the shell are guesses.
import { K } from './sem.js';
// P=[radius, half length of the straight part, taper, bend] Q=[0 germ, 1 spore, 2 egg; tails; cut open; rings]
K.rod = {
  cam: [-0.5, 0.42, 11],
  src: `
float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/max(1e-6,dot(h,h)),0.,1.);return length(q-h*t)-mix(r1,r2,t);}
float map(vec3 p0){vec3 p=p0;float r=P.x,h=P.y,L=h+r;if(P.w>.05){float k=P.w/(2.*L);p.y+=.5*L*L*k*.6;vec2 q=vec2(p.x,p.y+1./k);float an=atan(q.x,q.y);p=vec3(an/k,length(q)-1./k,p.z);}
 float x=clamp(p.x,-h,h);float rr=r*(1.+P.z*.55*x/L-P.z*.12);vec3 c=vec3(p.x-x,p.yz);float ln=length(c);float d=ln-rr;
 float an=atan(p.z,p.y);if(Q.x>1.5){vec2 g=vec2((p.x+c.x*.6)/r*3.2,an*3.18);vec3 v=vor(g*1.5+3.);float n=smoothstep(.09,.0,v.y);if(d<.2)d-=.030*r*n;d+=.010*r*fb(g*4.);}
 else if(Q.x>.5){if(d<.25){vec2 g=vec2(p.x/r*2.6,an*2.6);d-=.05*r*smoothstep(.55,.2,length(fract(g+.5*mod(floor(g.yx),2.))-.5));}}
 else if(d<.25)d-=.028*min(r,1.)*(n3(p*vec3(5.)/min(r,1.))-.5);
 float o=d;if(Q.z>.5){float fz=p0.z-.02;float ri=Q.w>.5?.05*r*smoothstep(.10,.02,abs(fract(ln/rr*5.)-.5)):0.;o=max(d,fz+ri);o=max(o,-max(abs(d+.045*r)-.012*r,-.05*r-p0.z)*1.);if(Q.w<.5){float e=length(vec3(c.x*.0+p.x,p.y,p0.z))-.10*r;o=min(o,e);}}
 if(Q.y>.5&&Q.z<.5){for(int i=0;i<3;i++){float f=float(i);float u=clamp((p.x-L*.92)/(2.6),0.,1.);vec2 q=vec2(.26*sin(p.x*4.2+f*2.1)*u+(f-1.)*.30*u,.26*cos(p.x*4.2+f*2.1)*u+(f-1.)*.12);float t=max(length(p.yz-q)-.035,max(L*.9-p.x,p.x-L-2.1));o=min(o,t*.55);}}
 return o*.72;}`,
};
