// One small program per structure. Each living thing is drawn from its own numbers: v = value on the axis, a..d = shape.
export const HEAD = `#extension GL_OES_standard_derivatives:enable
precision highp float;uniform vec2 res;uniform vec4 P;uniform vec4 Q;uniform vec3 cam;uniform vec4 tint;uniform vec4 own4;uniform vec4 gait;uniform float zoom;uniform float seed;
float h1(float n){return fract(sin(n*127.1+seed*.137)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030)+seed*.0131);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*1.7+p.y*13.1);}
vec2 h22(vec2 p){return vec2(h2(p),h2(p+37.7));}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 p){float z=floor(p.z),f=fract(p.z);f=f*f*(3.-2.*f);return mix(n2(p.xy+z*17.3),n2(p.xy+(z+1.)*17.3),f);}
float fb(vec2 p){return n2(p)*.55+n2(p*2.1+7.)*.28+n2(p*4.3+3.)*.17;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 vor(vec2 p){vec2 n=floor(p),f=fract(p),mr,mg;float md=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=h22(n+g)*.8+.1,r=g+o-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}float e=8.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 g=mg+vec2(float(i),float(j)),o=h22(n+g)*.8+.1,r=g+o-f;if(dot(mr-r,mr-r)>.0001)e=min(e,dot(.5*(mr+r),normalize(r-mr)));}return vec3(sqrt(md),e,h2(n+mg));}
float map(vec3 p);
`;
const TAIL = `
#ifndef SH
#define SH 1.
#endif
vec3 nor(vec3 p,float t){vec2 e=vec2(1,-1)*max(.0012,t*.0007);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
void main(){vec2 u=(gl_FragCoord.xy*2.-res)/min(res.x,res.y);float cy=cos(cam.y),sy=sin(cam.y),cx=cos(cam.x),sx=sin(cam.x);
 vec3 f=normalize(vec3(-cy*sx,-sy,-cy*cx)),r=normalize(cross(f,vec3(0,1,0))),q=cross(r,f),ro=-f*cam.z,rd=normalize(f*2.6*zoom+u.x*r+u.y*q);
 float t=max(0.,cam.z-7.5),d=0.;bool hit=false;for(int i=0;i<STEPS;i++){vec3 p=ro+rd*t;d=map(p);if(d<.0009*t){hit=true;break;}t+=d*STEP;if(t>cam.z+16.)break;}
 float c=.035;if(hit){vec3 p=ro+rd*t,n=nor(p,t);float g=clamp(dot(n,-rd),0.,1.);
  // an electron microscope sees steep edges bright: the signal grows as one over the cosine of the slope
  float se=min(1./max(g,.2),5.)*.2;float ao=0.,k=1.;for(int i=1;i<=5;i++){float h=.05+.13*float(i);ao+=(h-map(p+n*h))*k;k*=.72;}ao=clamp(1.-ao*1.15,0.,1.);
  float det=.62+.38*dot(n,normalize(r*-.55+q*.75-f*.35));c=(.17+se*1.25)*mix(.16,1.,ao)*det*1.42;c*=exp(-max(0.,t-cam.z)*.10);c*=SH;}
 c=1.-exp(-c*1.45);c=pow(clamp(c*1.12,0.,1.),1.12);float gr=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;c+=gr*.035;c*=1.-.16*dot(u,u)*.5;
 vec3 col=vec3(c)*vec3(1.,.985,.96);if(tint.w>0.){vec3 w=mix(vec3(dot(tint.rgb,vec3(.33))),tint.rgb,.86)*c*1.45;w+=max(0.,c-.55)*vec3(.8);col=mix(col,w,tint.w);}gl_FragColor=vec4(col,1.);}`;
// P: v and shape numbers; Q: more shape numbers
export const K = {
  // Q.x kind: 0 cones, 1 mixed pillars, 2 capped pillars, 3 grains on a net, 4 shark scales. P: height, base, tip, jitter. Q: kind, wax, folds, unevenness
  bumps: {
    cam: [0.5, 0.62, 7.6],
    src: `float map(vec3 p){if(Q.x>3.5){vec2 s=vec2(3.05,3.9);vec2 q=p.xz;float row=floor(q.y/s.y);q.x+=mod(row,2.)*s.x*.5;vec2 id=floor(q/s),f=fract(q/s)-.5;float d=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j));vec2 c=f-g;if(mod(row+g.y,2.)!=mod(row,2.))c.x+=(mod(row,2.)>.5?.5:-.5);vec2 l=c*s;float w=1.62-.5*smoothstep(-.4,2.3,l.y)*l.y*.75;float rr=(h2(id+g)-.5)*.16;float lift=.28+l.y*.26+rr-.05*l.x*l.x;float rib=.17*pow(abs(cos(3.14159*l.x/1.02)),1.6)*smoothstep(-2.2,-.8,l.y);float top=p.y-lift-rib;float e=max(abs(l.x)-w,abs(l.y-.1)-2.35);d=min(d,max(max(top,-(top+.34)),e)*.62);}return min(d,p.y+.6);}
 vec2 q=p.xz;float d=9.;float row=floor(q.y/.866);float x=q.x-mod(row,2.)*.5;vec2 id=vec2(floor(x),row);float mr=9.;vec2 bp;float bh=1.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));vec2 c=vec2(g.x+.5+mod(g.y,2.)*.5,(g.y+.5)*.866);vec2 w=(h22(g)-.5);c+=w*P.w;float H=P.x*(1.+(h2(g+9.)-.5)*2.*Q.w);vec2 l=q-c;float rr=length(l);float y=clamp(p.y/H,0.,1.);float ra=mix(P.y,P.z,Q.x<.5?pow(y,.75):smoothstep(0.,.35,y));
  if(Q.z>0.){float a=atan(l.y,l.x);ra+=Q.z*.05*sin(a*17.+sin(p.y*3.)*1.5)*(1.-y*.6);}
  float e;if(Q.x>1.5&&Q.x<2.5){vec3 z=vec3(l.x,p.y-clamp(p.y,0.,H),l.y);e=length(z)-ra;}else{vec3 z=vec3(l.x,p.y-clamp(p.y,0.,H-P.z),l.y);e=length(z)-ra;}
  if(Q.x>2.5){vec3 z=vec3(l.x,(p.y-.36)*1.5,l.y);float a=atan(l.y,l.x)+h2(g)*6.;e=(length(z)-P.y*(1.+.1*cos(a*3.)))*.7;}
  d=smin(d,e,Q.x>2.5?.04:.13);if(rr<mr){mr=rr;bp=l;}}
 float gd=p.y-(Q.x<.5?.05*fb(q*2.):0.);if(Q.x>2.5){vec3 v=vor(q*1.02+.3);gd=p.y+.12-.24*smoothstep(.13,.02,v.y);}d=smin(d,gd,Q.x>2.5?.08:.2);
 if(Q.y>0.&&d<.12)d-=Q.y*.05*(n3(p*vec3(13.))+.6*n3(p*27.)-.7);return d*.72;}`,
  },
  // Q.x kind: 0 flat sheets, 1 rods, 2 shelves on ridges, 3 cracked plates. P: thickness share, wave, step
  layers: {
    cam: [0.62, 0.34, 8.2],
    src: `float map(vec3 p){float g=.52*(P.w>0.?P.w:1.);float edge(float i,float x);p.y+=.1*sin(p.x*.5+p.z*.3)*P.y;
 if(Q.x>1.5&&Q.x<2.5){float s=2.25;float id=floor(p.x/s+.5);float x=p.x-id*s+.08*(n2(vec2(p.z*.7,id*9.))-.5);float top=2.3+.5*(h1(id)-.5);float yy=(top-p.y);float w=.12+.17*clamp(yy*.42,0.,1.35);float L=floor(p.y/g);float d=9.;for(int k=-1;k<=1;k++){float i=L+float(k);float cy=(i+.5)*g+.12*abs(x);float len=.16+.42*clamp((top-(i+.5)*g)*.5,0.,1.35);if((i+.5)*g>top)continue;vec2 b=abs(vec2(x,p.y-cy+(x>0.?0.:.5*g*.35)))-vec2(len,g*P.x*.42);d=min(d,length(max(b,0.))+min(max(b.x,b.y),0.)-.03);}d=smin(d,max(abs(x)-.09,p.y-top),.08);d=max(d,p.z-2.6-.5*n2(vec2(p.x*2.,p.y*3.)));if(Q.y>0.)d=min(d,max(p.y+2.6-4.7*Q.y-.03*n2(p.xz*1.6),p.z-2.35));return min(d,p.y+2.6)*.75;}
 float L=floor(p.y/g),d=9.;for(int k=-1;k<=1;k++){float i=L+float(k);float e=1.6-(i*.36)+1.9*(fb(vec2(p.x*.42,i*.83))-.5)+.28*(n2(vec2(p.x*3.2,i*3.1))-.5);
  if(Q.x>.5&&Q.x<1.5){float xx=p.x/g+(mod(i,2.)*.0);float ix=floor(xx)+.5;vec2 c=vec2((xx-ix)*g,p.y-(i+.5)*g);float r=g*.36*(1.+.12*(h2(vec2(ix,i))-.5));float ee=e+.7*(h2(vec2(ix,i)+5.)-.5);float z=max(p.z-ee,0.);d=min(d,length(vec3(c,z))-r);}
  else{float c=p.y-(i+.5)*g-.03*(fb(p.xz*1.3+i*5.)-.5)*(1.+3.*P.y);float cr=0.;if(Q.x>2.5){vec3 v=vor(p.xz*.62+i*3.7);cr=smoothstep(.07,.0,v.y)*.2;c-=(v.z-.5)*.07;}vec2 b=vec2(abs(c)-g*P.x*.5+cr,p.z-e);d=min(d,length(max(b+.03,0.))+min(max(b.x,b.y),0.)-.03);}}
 return d*.6;}`,
  },
  // P: turn per sheet, fibre size, unevenness
  twist: {
    cam: [0.7, 0.36, 8.4],
    src: `float map(vec3 p){float g=P.y;float L=floor(p.y/g),d=9.;for(int k=-1;k<=1;k++){float i=L+float(k);float a=i*P.x;vec2 q=R(a)*p.xz;float e=2.2-(i*g*.78)+1.7*(fb(vec2(p.x*.5,i*.21))-.5);float ix=floor(q.x/g);float dd=9.;for(int m=-1;m<=1;m++){float j=ix+float(m);float off=(h2(vec2(j,i))-.5)*P.z;vec2 c=vec2(q.x-(j+.5)*g-off*g*.35,p.y-(i+.5)*g-off*g*.2);float r=g*.47*(1.+.12*sin(q.y*2.+h2(vec2(i,j))*6.));float ee=e+(h2(vec2(j,i)+3.)-.5)*.9;dd=min(dd,length(vec3(c,max(p.z-ee,0.)))-r);}d=min(d,dd);}return d*.7;}`,
  },
  // P: spacing of hairs, thickness, bend, tip width. Q: kind 0 pads, 1 split tips
  hairs: {
    cam: [0.5, 0.52, 11.5],
    src: `float map(vec3 p){float s=P.x;vec2 id=floor(p.xz/s);float d=p.y+1.9+.08*fb(p.xz*2.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));vec2 w=h22(g)-.5;vec2 c=(g+.5)*s+w*s*.32;float H=1.9*(.86+.28*h2(g+4.));float y=clamp((p.y+1.9)/(H+1.9),0.,1.);vec3 q=vec3(p.x-c.x-P.z*y*y*(1.+w.x),p.y,p.z-c.y-P.z*.35*y*y*w.y);float yc=clamp(q.y,-1.9,H);
  float r=P.y*(1.15-.55*y);if(Q.x>.5&&y>.55){float u=(y-.55)/.45;q.xz=R(w.x*3.)*q.xz;q.x=abs(q.x)-.5*s*.42*u;q.z=abs(q.z)-.5*s*.3*u;if(u>.5){q.x=abs(q.x)-.12*s*(u-.5)*2.;}r*=mix(1.,.42,u);}
  float e=length(vec3(q.x,q.y-yc,q.z))-r;vec3 z=vec3(q.x-(Q.x<.5?P.w*.35:0.),q.y-H,q.z);z.y+=z.x*.35;float pad=length(z/vec3(P.w,P.w*.28+.02,P.w*.82))-1.;pad*=P.w*.28;d=min(d,smin(e,pad,.05));}return d*.62;}`,
  },
  // P: lean (radians), curl, wall. hollow wood cells in a bending sheet
  movers: {
    cam: [0.5, 0.7, 9.6],
    src: `float map(vec3 p){p.y+=-.5;p.z+=1.6;float Rr=1./max(.02,P.y);vec2 c=vec2(p.x,p.y+Rr-.4);float a=atan(c.x,c.y),r=length(c)-Rr;vec3 q=vec3(a*Rr,r,p.z);q.xz=R(P.x)*q.xz;float s=.56;float T=1.15;float row=floor((q.y+T)/(s*.866));float d=9.;for(int j=-1;j<=1;j++){float ro=row+float(j);if(ro<0.||ro>4.)continue;float xx=q.x/s+mod(ro,2.)*.5;for(int i=-1;i<=1;i++){float ix=floor(xx)+float(i);float x=(xx-ix-.5)*s;vec2 u=vec2(x,q.y+T-(ro+.5)*s*.866);vec2 au=abs(u);float hx=max(au.x*.866+au.y*.5,au.y);float w=s*.47*(1.+.08*(h2(vec2(ix,ro))-.5));float e=1.9+.9*(h2(vec2(ix,ro)+2.)-.5)+1.1*(n2(vec2(q.x*.6,1.))-.5);float shell=abs(hx-w+P.z)-P.z;float pit=length(vec2(fract(q.z*1.1+h2(vec2(ix,ro)))-.5,u.x*1.8))-.1;shell=max(shell,ro>3.5&&u.y>0.?-pit*.5:-9.);d=min(d,max(shell,abs(q.z)-3.4-e+1.9*(1.-step(0.,q.z))));}}d=max(d,abs(q.x)-6.);return d*.6;}`,
  },
  // P: thickness share, papillae, gap
  cells: {
    cam: [0.62, 0.36, 10.6],
    src: `#define SH mix(1.,.3+1.25*smoothstep(-4.6,4.6,p.x),Q.x)
float map(vec3 p){p.y+=.1;float s=P.z;float i=floor(p.x/s);float d=9.;for(int k=-1;k<=1;k++){float j=i+float(k);float x=p.x-(j+.5)*s;vec2 q=p.yz+vec2(.12*(h1(j)-.5),.12*(h1(j+7.)-.5));float a=atan(q.y,q.x);float rr=2.35+.12*sin(a*5.+j)+.1*(h1(j+3.)-.5);float edge=length(q*vec2(1.,.9))-rr;float face=.05*P.y*(sin(q.x*9.+sin(q.y*4.)*1.4)*sin(q.y*9.+j))+.05*fb(q*3.+j);vec2 b=vec2(abs(x+.05*sin(q.x*1.3+j))-s*P.x*.5-(x>0.?face:face*.25),edge);d=min(d,length(max(b+.1,0.))+min(max(b.x+.1,b.y+.1),0.)-.1);}
 float n=length(vec2(p.y-2.55,p.z-.5+.2*sin(p.x*.7)))-.13;d=smin(d,n,.12);return d*.62;}`,
  },
  // Q.x kind: 0 fanning veins, 1 overlapping scales, 2 feather barbs, 3 net of veins, 4 fine hairs
  wings: {
    cam: [0.5, 0.78, 7.4],
    src: `float map(vec3 p){if(Q.x<.5){float a=atan(p.x,p.z+9.)*9.;float w=a*1.15+.25*sin(p.z*.6);float b=n2(vec2(floor(w+.5),3.));float v=abs(fract(w)-.5);float h=.34*smoothstep(.2,.0,v)+.12*smoothstep(.1,.0,abs(fract(w*3.1+p.z*.35)-.5))+.1*fb(p.xz*vec2(5.,1.4))+.05*n2(p.xz*vec2(22.,3.));return(p.y-h)*.6;}
 if(Q.x<1.5){vec2 s=vec2(1.35,1.25);float rw=floor(p.z/s.y);float d=9.;for(int j=-1;j<=2;j++){float ro=rw+float(j);float ox=mod(ro,2.)*.5+.16*(h1(ro)-.5);float ix=floor(p.x/s.x-ox);for(int i=-1;i<=1;i++){float c=ix+float(i);vec2 l=vec2(p.x-(c+.5+ox)*s.x,p.z-(ro+.5)*s.y);float r1=h2(vec2(c,ro));l=R((r1-.5)*.22)*l;float y=-.17*l.y+.12+(r1-.5)*.07-.09*l.x*l.x;float L=1.75;float ed=max(abs(l.x)-.66,abs(l.y+.0)-L*.5-.42);float lobe=.13*cos(l.x*9.4)*smoothstep(-.4,-1.2,l.y);ed=max(ed,-l.y-1.08+lobe);float rg=.034*cos(l.x*46.)+.012*cos(l.y*40.);d=min(d,max(max(p.y-y-rg,-(p.y-y+.05)),ed)*.6);}}return min(d,p.y+.5);}
 if(Q.x<2.5){vec2 q=p.xz;float s=1.5;float i=floor(q.x/s);float d=9.;for(int k=-1;k<=1;k++){float c=i+float(k);float x=q.x-(c+.5)*s;float b=length(vec2(x,(p.y-.35)*.75))-.17;d=min(d,b);float sd=sign(x);float zz=q.y-abs(x)*.85+(sd>0.?.0:.12);float u=fract(zz*5.)-.5;float yb=.34-.22*x*x+.04*sin(zz*31.4);if(abs(x)<.98)d=min(d,max(length(vec2(u*.2,p.y-yb-(sd>0.?.05:0.)))-.052,abs(x)-.96));}return min(d,p.y+.5)*.55;}
 vec2 q=p.xz;vec3 v=vor(q*vec2(.62,.5));float h=.3*smoothstep(.12,.03,v.y)+.05*fb(q*2.5)-.12*(1.-smoothstep(0.,.5,v.y))*0.;float d=(p.y-h)*.6;float s=Q.x>3.5?.34:.42;vec2 id=floor(q/s);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));vec2 c=(g+.5+(h22(g)-.5)*.7)*s;float H=(Q.x>3.5?.62:.16)*(.7+.6*h2(g));float y=clamp((p.y-.02)/H,0.,1.);vec2 l=q-c-vec2(.28,.1)*y*y*H;float e=length(vec3(l.x,p.y-clamp(p.y,0.,H),l.y))-mix(.045,.008,y);d=min(d,e*.7);}return d;}`,
  },
  // Q.x kind: 0 tree, 1 tree with rings, 2 leaf veins, 3 pores. P: width kept by each branch, angle
  branches: {
    cam: [0.35, 0.12, 10.6],
    src: `float map(vec3 p){if(Q.x>2.5){vec3 q=p*1.05;float g=abs(dot(sin(q*1.25),cos(q.yzx*1.25)))-.42;float g2=abs(dot(sin(q*3.9+1.),cos(q.zxy*3.9)))-.3;float g3=dot(sin(q*9.),cos(q.yzx*9.))*.05;float d=max(g/1.9,-g2/6.);d=max(d+g3*.25,p.z-2.4+.5*fb(p.xy));return d*.62;}
 if(Q.x>1.5){vec2 q=p.xz;vec3 a=vor(q*.33+.2),b=vor(q*1.05),c=vor(q*3.1);float h=.55*smoothstep(.13,.0,a.y*1.4)+.3*smoothstep(.13,.02,b.y)+.13*smoothstep(.14,.03,c.y);return(p.y+.35-h+.05*fb(q*7.))*.5;}
 p.y+=2.5;float s=1.,d=9.,r=.4,L=1.75;for(int i=0;i<8;i++){float y=clamp(p.y,0.,L);float rr=r*(1.-.1*y/L);float e=length(vec3(p.x,p.y-y,p.z))-rr;if(Q.x>.5)e-=.022*sin(p.y*38./(.4+float(i)*.12))*step(p.y,L);d=i==0?e:smin(d,e*s,.07*s);p.y-=L*.97;p.x=abs(p.x);p.xy=R(-P.y)*p.xy;p.xz=R(1.35)*p.xz;float k=.79;p/=k;s*=k;r*=P.x/k;}d+=.02*(n3((p)*2.)-.5)*s;return d*.7;}`,
  },
  // Q.x kind: 0 bone, 1 thin bone with struts, 2 plant. P: wall as share of the radius
  tubes: {
    cam: [0.5, 0.8, 9.6],
    src: `float map(vec3 p){p.xz*=1.;float Rr=2.7;float t=Rr*P.x;float r=length(p.xz),a=atan(p.z,p.x);float cut=1.1+.16*fb(p.xz*3.)+.22*sin(a+.6);float d;if(Q.x>1.5){float w=abs(r-(Rr-t*.5))-t*.5;vec2 q=p.xz*3.3;vec3 v=vor(q);float hole=.33-v.x;hole=(v.y-.09)/3.3;vec3 b=vor(p.xz*1.05+4.);float bun=b.x-.27;float solid=max(w,-min(hole,9.));float vb=max(abs(b.x-.2)/1.05-.05,-9.);solid=min(solid,max(w,(b.x-.3)/1.05));solid=max(solid,-(length(vec2(b.x-.13,0.))-.05)/1.05);d=max(solid,p.y-cut+.1*v.z);float ou=abs(r-Rr)-.07;d=min(d,max(ou,p.y-cut));return d*.55;}
 float w=abs(r-(Rr-t*.5)-.05*sin(a*3.))-t*.5;vec2 q=vec2(a*Rr*1.5,r*1.9);vec3 v=vor(q);float hole=(.13-v.x)/1.9;d=max(w,hole*.9);float ring=.018*sin(v.x*38.)*smoothstep(.5,.1,v.x);d=max(d,p.y-cut-ring);
 float sp=9.;for(int i=0;i<7;i++){float k=float(i);float an=k*2.4+h1(k)*2.,y0=-.4-h1(k+3.)*2.6;vec3 z=p;z.xz=R(an)*z.xz;z.y-=y0;z.xy=R((h1(k+8.)-.5)*1.1)*z.xy;float off=Q.x>.5?.9+h1(k+1.)*.8:Rr-t-.1;sp=min(sp,max(length(vec2(z.y,z.z-off*(h1(k)>.5?1.:-1.)))-(.09+.05*abs(z.x)*.6),r-Rr+t*.5));}d=smin(d,sp,.16);d=min(d,max(r-Rr+t*.5,p.y+3.4));return(d+.012*(n3(p*6.)-.5))*.62;}`,
  },
};
const FLAT = `
void main(){vec2 u=(gl_FragCoord.xy*2.-res)/min(res.x,res.y)/zoom;vec2 k=pic(u);float c=k.x;float gr=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;c+=gr*.035;c*=1.-.08*dot(u,u);vec3 col=vec3(max(c,0.))*vec3(1.,.985,.96);if(tint.w>0.)col=mix(col,tint.rgb*c*1.35+max(0.,c-.8)*.6,tint.w*k.y);gl_FragColor=vec4(col,1.);}`;
Object.assign(K, {
  // damp air: droplets on a surface. P.x = how damp, 0 to 1
  dew: {
    cam: [0.3, 0.95, 8.2],
    src: `float map(vec3 p){float d=p.y-.03*fb(p.xz*3.);for(int o=0;o<2;o++){float s=o==0?1.15:.46;vec2 id=floor(p.xz/s);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));if(h2(g+float(o)*31.)>P.x*(o==0?.95:1.1))continue;vec2 w=h22(g+5.)-.5;float r=s*(.16+.36*P.x*h2(g+11.)+.08);vec3 c=vec3((g.x+.5+w.x*.6)*s,r*.18,(g.y+.5+w.y*.6)*s);d=smin(d,length(p-c)-r,.03);}}return d*.85;}`,
  },
  // a drop at rest on small bumps. P.x = angle at its edge, P.y = bump spacing
  drop: {
    cam: [0.35, 0.2, 10.4],
    src: `float map(vec3 p){p.y+=1.5;float s=P.y;vec2 id=floor(p.xz/s);float d=p.y;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));vec2 c=(g+.5+(h22(g)-.5)*.3)*s;float y=clamp(p.y,0.,.3);d=smin(d,length(vec3(p.x-c.x,p.y-y,p.z-c.y))-s*mix(.3,.13,y/.3),.05);}
 float c=cos(P.x);float R0=1.75*pow(4./(2.-3.*c+c*c*c),.33333);vec3 q=p-vec3(0.,.4-c*R0,0.);return min(d*.8,max(length(q)-R0,.36-p.y));}`,
  },
  // a sheet of cells that swells: walls thicken. P.x = swelling, 0 to 1
  section: {
    cam: [0.35, 1.02, 8.4],
    src: `float map(vec3 p){vec2 q=p.xz*(1.55-.35*P.x);float row=floor(q.y/.866);float d=9.;for(int j=-1;j<=1;j++){float r=row+float(j);float x=q.x-mod(r,2.)*.5;float ix=floor(x);for(int i=-1;i<=1;i++){float c=ix+float(i);vec2 l=vec2(x-c-.5,q.y-(r+.5)*.866);vec2 a=abs(l);float hx=max(a.x*.866+a.y*.5,a.y);float w=.44*(1.+.1*(h2(vec2(c,r))-.5));float wall=.05+.17*P.x;float e=max(abs(hx-w+wall*.5)-wall*.5,p.y-.2-.12*h2(vec2(c,r)+3.)-.04*fb(p.xz*5.));d=min(d,e/1.55);}}return min(d,p.y+1.7)*.7;}`,
  },
  // a long thin leaf of wood that turns. P.x = turning in radians along its length
  ribbon: {
    cam: [0.5, 0.3, 10.4],
    src: `float map(vec3 p){float a=P.x*p.x/7.6;p.yz=R(a)*p.yz;p.z+=.0;vec2 b=vec2(abs(p.z)-1.15,abs(p.y)-.1-.03*cos(p.z*26.)-.02*n2(vec2(p.x*2.,p.z*14.)));float d=length(max(b,0.))+min(max(b.x,b.y),0.)-.03;d=max(d,abs(p.x)-3.8);return d*.6;}`,
  },
  // overlapping scales that open. P.x = how far open, in radians
  scales: {
    cam: [0.45, 0.5, 9.6],
    src: `float map(vec3 p){float s=1.5;float d=p.y+1.1;float r0=floor(p.z/s);for(int j=-1;j<=2;j++){float r=r0+float(j);float x=p.x/2.1-mod(r,2.)*.5;for(int i=-1;i<=1;i++){float ix=floor(x)+float(i);vec3 q=vec3((x-ix-.5)*2.1,p.y+.95,p.z-r*s-.2);float a=.12+P.x*(.93+.14*h2(vec2(ix,r)));q.yz=R(a)*q.yz;float L=2.3;float w=.98*sqrt(clamp(1.-pow(max(q.z-.9,0.)/1.5,2.),0.,1.));float th=.1+.13*smoothstep(1.2,2.2,q.z);vec3 b=vec3(abs(q.x)-w,abs(q.y)-th-.04*cos(q.x*9.)*step(0.,q.y)-.03*fb(q.xz*4.),abs(q.z-L*.5)-L*.5);d=min(d,(length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.04)*.8);}}return d*.55;}`,
  },
  // a seed wing folding. P.x = fold in radians, P.y = size
  fold: {
    cam: [0.0, 0.62, 9.2],
    src: `float map(vec3 p){p.y+=.6;float B=P.z>0.?P.z:1.;float body=length(p/vec3(.34,.3,.62)/B)-1.;body*=.3*B;p.x=abs(p.x);p.xy=R(-P.x)*p.xy;float S=P.y;vec2 q=p.xz/S;float ed=length((q-vec2(1.75,-.1+.1*q.x))/vec2(1.75,.62+.16*q.x))-1.;float a=atan(q.y+.6,q.x+.3);float v=.05*smoothstep(.16,.0,abs(fract(a*7.)-.5))+.03*fb(q*vec2(3.,9.));float d=max((abs(p.y-.06*sin(q.x*1.6))-.035-v),ed*.55*S);return min(d*.6,smin(d*.6,body,.12));}`,
  },
  // a wing caught many times as it spins and falls. P.x = drop in one turn
  fall: {
    cam: [0.5, 0.28, 11.2],
    src: `float map(vec3 p){float r=length(p.xz),a=atan(p.z,p.x)/6.28318;float h=P.x;float y=p.y/h-a;float n=floor(y+.5);float d=9.;float k=16.;for(int i=-1;i<=1;i++){float m=floor((a)*k+.5)+float(i);float an=m/k*6.28318;vec3 q=p;q.xz=R(an)*q.xz;float ya=(m/k);float yy=p.y-(floor(p.y/h-ya+.5)+ya)*h;float w=.13+.3*smoothstep(.2,1.9,q.x)*(1.-smoothstep(1.9,2.75,q.x)*.7);vec3 b=vec3(abs(q.x-1.4)-1.25,abs(yy+.1*q.z)-.018-.015*cos(q.x*20.+q.z*30.),abs(q.z)-w);d=min(d,length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.012);d=min(d,length(vec3(q.x-.1,yy,q.z))-.17);}return max(d,abs(p.y)-3.4)*.42;}`,
  },
  // a steel ball held by hairs. P.x = its radius
  ball: {
    cam: [0.4, -0.12, 10.4],
    src: `float map(vec3 p){float R0=P.x;float yc=1.55-R0;float d=length(p-vec3(0.,yc,0.))-R0+.006*n2(p.xy*24.);d=min(d,2.95-p.y+.05*fb(p.xz*3.));float s=.24;vec2 id=floor(p.xz/s);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));vec2 c=(g+.5+(h22(g)-.5)*.6)*s;if(length(c)>max(.55,R0*.62))continue;float lo=yc+sqrt(max(.01,R0*R0-dot(c,c)));vec3 q=vec3(p.x-c.x,p.y-clamp(p.y,lo,2.95),p.z-c.y);d=min(d,length(q)-.035);}return d*.8;}`,
  },
  // a stem or a bone that bends. P.x = droop, P.y = radius, P.z = wall share
  pole: {
    cam: [0.5, 0.24, 10.8],
    src: `float map(vec3 p){float x=clamp((p.x+4.2)/8.4,0.,1.);float y=p.y-.9+P.x*x*x*(3.-x)*.5*2.6;float sl=P.x*2.6*(3.*x-1.5*x*x)/8.4;float r=length(vec2(y/sqrt(1.+sl*sl),p.z));float R0=P.y*(1.+.07*smoothstep(.12,.0,abs(fract(p.x*.42+.1)-.5)));float d=r-R0-.012*cos(atan(p.z,y)*34.);d=max(d,-(r-R0*(1.-P.z)));d=max(d,abs(p.x)-4.2);d=min(d,max(max(abs(p.x+4.7)-.6,abs(p.y-.9)-1.7),abs(p.z)-1.7));return d*.6;}`,
  },
  // one pipe that splits in two. P = radii of the main, the left and the right
  fork: {
    cam: [0.18, 0.12, 9.4],
    src: `float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/dot(h,h),0.,1.);return length(q-h*t)-mix(r1,r2,t);}float map(vec3 p){p.y+=.2;float w=.03*n3(p*4.)+.012*n3(p*15.);float a=cap(p,vec3(0,-4.4,0),vec3(0,-.3,0),P.x*1.04,P.x);float b=cap(p,vec3(0,-.3,0),vec3(-2.1,3.6,.5),P.y*1.02,P.y);float c=cap(p,vec3(0,-.3,0),vec3(2.1,3.6,-.4),P.z*1.02,P.z);return(smin(smin(a,b,.35*P.y+.05),c,.35*P.z+.05)-w)*.8;}`,
  },
  // the drop from below: which tips touch. P.x = radius of the foot (9 = all), P.y = spacing, P.z = tip size
  foot: {
    flat: 1,
    src: `vec2 pic(vec2 u){vec2 q=u/P.y;float row=floor(q.y/.866),x=q.x-mod(row,2.)*.5;float d=9.;vec2 cc;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(floor(x)+float(i),row+float(j));vec2 c=vec2(g.x+.5+mod(g.y,2.)*.5,(g.y+.5)*.866)+(h22(g)-.5)*.16;float e=length(q-c);if(e<d){d=e;cc=c;}}float in_=1.-smoothstep(P.x-.02,P.x+.02,P.w>.5?abs(cc.x*P.y):length(cc*P.y));float t=smoothstep(P.z+.03,P.z-.03,d);float halo=exp(-max(d-P.z,0.)*7.);float bg=.10+.05*fb(u*4.);float ring=.35*exp(-abs((P.w>.5?abs(u.x):length(u))-P.x)*26.)*step(P.x,3.);return vec2(bg+t*mix(.26,1.,in_)+halo*mix(.03,.22,in_)+ring,0.);}`,
  },
  // light going in and coming back from two layers: where the waves agree it is bright. P.x = colour wave (picture units), P.y = layer gap
  wave: {
    flat: 1,
    src: `vec2 pic(vec2 u){float y=u.y+.15;float w=P.x;float c=0.;if(y>0.){vec2 a=normalize(vec2(-.34,1.)),b=normalize(vec2(.34,1.));float pi=6.28318;float xa=dot(u-vec2(-0.,-.15),vec2(a.y,-a.x)),xb=dot(u-vec2(0.,-.15),vec2(b.y,-b.x));float ea=exp(-xa*xa*3.6),eb=exp(-xb*xb*3.6);float A=ea*sin(pi*dot(u,a)/w),B=eb*sin(pi*dot(u,b)/w+.6);c=.10+.62*(A+B)*(A+B)*.55+.16*max(0.,A+B);return vec2(c,clamp(ea+eb,0.,1.));}
 float g=P.y;float k=fract(-y/g);float n=floor(-y/g);float e=smoothstep(.0,.05,k)*smoothstep(.52,.47,k);float f=exp(-n*.42);float x=u.x*(1.-.0*n);float glow=exp(-x*x*2.2);c=.09+e*(.34+.5*f*glow+.08*fb(vec2(u.x*6.,n*3.)));return vec2(c,e*f*glow*.8);}`,
  },
  // current spreading through water between two ends. P.x = how many lines, P.y = strength
  field: {
    flat: 1,
    src: `vec2 pic(vec2 u){vec2 a=u-vec2(-.72,0.),b=u-vec2(.72,0.);float s=atan(a.y,a.x)-atan(b.y,b.x);float v=.5*log(dot(a,a)/dot(b,b));float n=P.x;float t=s/6.28318*n;float ln=smoothstep(.16,.02,abs(fract(t)-.5)/max(.6,fwidth(t)*14.));float eq=smoothstep(.06,.0,abs(fract(v*1.6)-.5)-.0)*.16;float m=1./(.35+dot(a,a))+1./(.35+dot(b,b));vec2 q=vec2(max(abs(u.x)-.62,0.),u.y);float body=smoothstep(.13,.10,length(q)+.02*sin(u.x*9.));float c=.07+ln*(.16+.24*m)*P.y+eq*P.y+.05*m;c=mix(c,.55+.25*sin(u.x*70.)*.5+.2*u.y*6.,body);return vec2(c,0.);}`,
  },
  // lamps. P.x = how many are lit, P.y = how many are drawn
  lamps: {
    flat: 1,
    src: `vec2 pic(vec2 u){float n=ceil(sqrt(P.y));float s=1.9/n;vec2 q=(u+.95)/s;vec2 id=floor(q);vec2 f=fract(q)-.5;if(id.x<0.||id.y<0.||id.x>=n||id.y>=n)return vec2(.05,0.);float i=(n-1.-id.y)*n+id.x;if(i>=P.y)return vec2(.05,0.);float on=clamp(P.x-i,0.,1.);float r=length(f);float glass=smoothstep(.40,.37,r)*(.12+.3*smoothstep(.2,.38,r));float fil=smoothstep(.035,.0,abs(f.y+.05*sin(f.x*60.))-.0)*step(abs(f.x),.15);float c=.05+glass+fil*(.15+on)+on*(.95*exp(-r*r*26.)+.30*exp(-r*4.5));return vec2(c,on);}`,
  },
  // where many seeds land: one line for each. P.x = how far, as a share of the picture
  land: {
    flat: 1,
    src: `vec2 pic(vec2 u){float c=.06;float gy=-.72;if(u.y<gy)c=.16+.12*fb(u*vec2(4.,22.));float h=(.86-u.y)/(.86-gy);if(h>0.&&h<1.)for(int i=0;i<22;i++){float r=h1(float(i)*3.7+1.);float far=P.x*(.72+.56*r);float x=-.86+far*h*1.7+.05*sin(h*14.+r*30.)*h;float w=.0045+.002*r;c+=.42*smoothstep(w*2.4,0.,abs(u.x-x))*(.35+.65*h);float s=fract(h*9.+r*7.);c+=.55*smoothstep(.014,.0,length(vec2(u.x-x,(s-.5)*.11)));}for(int i=0;i<22;i++){float r=h1(float(i)*3.7+1.);float x=-.86+P.x*(.72+.56*r)*1.7+.05*sin(14.+r*30.);c+=.8*exp(-length((u-vec2(x,gy+.012))*vec2(1.,1.7))*60.);}c+=smoothstep(.012,.0,abs(u.x+.88))*step(gy,u.y)*step(u.y,.88)*.5;return vec2(c,0.);}`,
  },
  // a film between two charged plates. P.x = field lines, P.y = strength
  plates: {
    flat: 1,
    src: `vec2 pic(vec2 u){float h=.42;float c=.05+.03*fb(u*5.);if(abs(u.y)<h){float t=u.x*P.x*.5;float ln=smoothstep(.2,.02,abs(fract(t)-.5)/max(.5,fwidth(t)*12.));float s=.8+.2*sin(u.y*9.+floor(t)*2.);c=.10+.05*fb(u*vec2(3.,14.))+ln*(.18+.55*P.y)*s;c+=.25*P.y*smoothstep(h-.12,h,abs(u.y));}else{float e=abs(u.y)-h;float top=step(0.,u.y);float g=fb(vec2(u.x*2.,u.y*7.));c=(.34+.22*g)*mix(1.-.55*P.y,1.+.55*P.y,top)*smoothstep(.62,.0,e)+.5*smoothstep(.02,.0,e)*(.4+.6*P.y);}return vec2(c,0.);}`,
  },
  // water sliding past a wall. P.x = thickness of the slow layer, P.y = how much it swirls, P.z = rib height
  flow: {
    flat: 1,
    src: `vec2 pic(vec2 u){float wall=-.62;float rib=P.z*.13*pow(abs(cos(u.x*9.)),2.);float y=u.y-wall-rib*exp(-max(0.,u.y-wall)*3.5);if(u.y-wall-rib<0.)return vec2(.46+.3*smoothstep(-.05,0.,y)-.12*fb(u*9.),0.);float sl=smoothstep(0.,P.x,y);vec2 q=vec2(u.x*1.4,y*2.4);float sw=P.y*exp(-pow((y-.42)/.42,2.));float yy=y+sw*(.42*(n2(q*2.3+3.)-.5)+.22*(n2(q*5.7)-.5));float t=yy*23.;float ln=smoothstep(.34,.04,abs(fract(t)-.5));float br=n2(vec2(u.x*(P.w>0.?P.w:7.-5.*sl)+floor(t)*7.3,floor(t)));float c=.07+ln*(.16+.62*sl*smoothstep(.12,.95,br))*(.45+.75*sl);c+=.13*(1.-smoothstep(0.,P.x,y));return vec2(c,0.);}`,
  },
});
export function sem(cv, o = {}) {
  const g = cv.getContext('webgl', { antialias: false, preserveDrawingBuffer: true, alpha: false });
  if (!g) throw 0;
  g.getExtension('OES_standard_derivatives');
  const b = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, b);
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const pr = {};
  const prog = k => {
    if (pr[k]) return pr[k];
    const mk = (t, s) => {
      const h = g.createShader(t);
      g.shaderSource(h, s);
      g.compileShader(h);
      if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(k + ': ' + g.getShaderInfoLog(h));
      return h;
    };
    const p = g.createProgram();
    g.attachShader(p, mk(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));
    g.attachShader(
      p,
      mk(
        g.FRAGMENT_SHADER,
        K[k].flat
          ? HEAD + K[k].src + FLAT
          : HEAD + K[k].src.replace('float edge(float i,float x);', '') + TAIL.replace('STEPS', o.steps || 150).replace('STEP', '.95'),
      ),
    );
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    const u = {};
    for (const n of ['res', 'P', 'Q', 'cam', 'tint', 'own4', 'zoom', 'seed']) u[n] = g.getUniformLocation(p, n);
    return (pr[k] = { p, u });
  };
  return {
    g,
    cams: Object.fromEntries(Object.entries(K).map(([k, v]) => [k, v.cam || [0, 0, 8]])),
    draw(k, s, { w, h, dx = 0, dy = 0, zoom = 1 } = {}) {
      if (w && (cv.width !== w || cv.height !== h)) {
        cv.width = w;
        cv.height = h;
      }
      const { p, u } = prog(k),
        c = s.cam || K[k].cam || [0, 0, 8];
      g.viewport(0, 0, cv.width, cv.height);
      g.useProgram(p);
      g.enableVertexAttribArray(0);
      g.bindAttribLocation(p, 0, 'a');
      const l = g.getAttribLocation(p, 'a');
      g.enableVertexAttribArray(l);
      g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
      g.uniform2f(u.res, cv.width, cv.height);
      g.uniform4fv(u.P, s.P);
      g.uniform4fv(u.Q, s.Q || [0, 0, 0, 0]);
      g.uniform3f(u.cam, c[0] + dx, Math.max(0.05, Math.min(1.5, c[1] + dy)), c[2]);
      g.uniform4fv(u.tint, s.tint || [0, 0, 0, 0]);
      g.uniform4fv(u.own4, s.Y || [0, 0, 0, 0]);
      g.uniform1f(u.zoom, zoom * (s.zoom || 1));
      g.uniform1f(u.seed, s.seed || 1);
      g.drawArrays(g.TRIANGLES, 0, 3);
    },
  };
}
