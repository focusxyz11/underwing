// pictures for the sizes below and above a microscope: atoms, whole animals, forests. Same light, same rules: moved only by numbers.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/dot(h,h),0.,1.);return length(q-h*t)-mix(r1,r2,t);}float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.55,min(1.,k));}`;
Object.assign(K, {
  // wet fur: hairs drawn together into clumps, each with its drop. P.x = drop, P.y = how hard it is whipped, Q.x = coarseness
  shakers: {
    cam: [0.42, 0.42, 10.6],
    src:
      cap +
      `float map(vec3 p){float s=1.15+.35*Q.x;vec2 id=floor(p.xz/s);float d=p.y+2.0+.10*fb(p.xz*2.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));vec2 w=h22(g)-.5;vec2 c=(g+.5)*s+w*s*.45;float H=1.5+.7*h2(g+4.);float y=clamp((p.y+2.)/(H+2.),0.,1.);vec2 l=vec2(P.y*1.7*y*y*(1.+w.x),P.y*.5*y*y*w.y);vec2 q=p.xz-c-l;float r=mix(.40*s,.045,pow(y,.75));float a=atan(q.y,q.x);float st=.035*(1.-.5*y)*sin(a*9.+y*3.+w.x*9.)+.012*sin(a*23.);float e=max(length(q)-r-st,p.y-H);d=smin(d,e*.75,.08);vec3 b=vec3(q.x-.04,p.y-H,q.y);float R1=P.x*(.7+.6*h2(g+9.));if(h2(g+2.)>.22){b.y/=1.12;d=smin(d,length(b)-R1,.07);}}return d*.55;}`,
  },
  // one wet clump and the drop on its tip. P.x = drop, P.y = clump
  clump: {
    cam: [0.35, -0.05, 9.6],
    src:
      cap +
      `float map(vec3 p){p.xy=R(.18)*p.xy;float y=clamp((2.9-p.y)/4.,0.,1.);float r=mix(1.25,.5,pow(y,.8))*P.y;float a=atan(p.z,p.x);float i=floor(a/.349);float st=.09*(1.-.45*y)*abs(sin(a*9.+p.y*.35))+.02*sin(a*31.+p.y*2.);float cl=max(length(p.xz)-r-st+.06,-1.1-p.y);vec3 q=p-vec3(0.,-1.05-P.x*.72,0.);q.y*=.88;float dr=length(q)-P.x;return smin(cl*.6,dr,.22+.15*P.y)*.7;}`,
  },
  // a body of fur, wrung round by its own shake. P.x = kind, P.y = how far the skin runs ahead
  beast: {
    cam: [-0.62, 0.22, 10.9],
    src:
      cap +
      `float map(vec3 p){float k=P.x;p.y+=.05;p.x-=.35;vec3 q=p;float t=clamp((p.x+2.6)/5.,0.,1.);float tw=P.y*sin(3.14159*t);q.yz=R(tw)*q.yz;float br=mix(1.0,1.32,k);float b=el(q-vec3(.35,0.,0.),vec3(2.2,br,br*.95));float nk=cp(p,vec3(-1.2,.25,0.),vec3(-2.35,.72,0.),br*.78,.62);b=smin(b,nk,.35);
 vec3 h=p-vec3(-2.6,.82,0.);h.yz=R(-P.y*.55)*h.yz;float hw=mix(.62,.8,k);float he=el(h,vec3(.86,hw,hw*.95));float sl=mix(1.05,1.0,k);float sn=cp(h,vec3(-.35,-.14,0.),vec3(-.62-.62*sl,-.30,0.),hw*.62,mix(.15,.28,k));he=smin(he,sn,.22);he=min(he,length(h-vec3(-.70-.62*sl,-.24,0.))-mix(.10,.17,k));float az=abs(h.z);he=min(he,length(vec3(h.x+.52,h.y-.18,az-hw*.62))-.09);
 float ea;if(k>.45&&k<.8){vec3 e=vec3(h.x-.22,h.y-.02,az-hw*1.02);e.yz=R(.35)*e.yz;ea=el(e,vec3(.34,.62,.13));}else{float es=mix(.46,.27,smoothstep(.1,1.,k));vec3 e=vec3(h.x-.18,h.y-hw*.92,az-hw*.72);ea=el(e,vec3(.13,es,es));}
 float cm=smoothstep(-2.3,-1.2,p.x)*smoothstep(-1.5,-.4,p.y+.5);float a=atan(q.z,q.y);float sw=q.x*2.4;float cl=.085*sin(a*12.+sw)*(.6+.4*sin(q.x*6.+a*3.))+.05*n3(q*6.)+.025*sin(a*52.+q.x*5.);b-=cl*cm*(.7+.4*k);
 float d=min(smin(b,he,.16),ea);for(int m=0;m<2;m++){float x=m==0?-1.15:1.55;vec3 l=vec3(p.x-x,p.y,abs(p.z)-.58);float g=cp(l,vec3(0.,-.35,0.),vec3(-.05,-1.95,0.),.42+.14*k,.20+.10*k);g=min(g,el(l-vec3(-.16,-2.02,0.),vec3(.38,.17,.26)));d=smin(d,g,.22);}
 float ta=k<.45?cp(p,vec3(2.4,.0,0.),vec3(4.6,.5,.7),.15,.05):k<.8?min(cp(p,vec3(2.3,.25,0.),vec3(3.1,.75,.2),.24,.18),cp(p,vec3(3.1,.75,.2),vec3(3.7,1.45,.5),.18,.10)):length(p-vec3(2.5,.35,0.))-.22;d=smin(d,ta,.12);
 if(P.z>.5){for(int n=0;n<14;n++){float f=float(n);float an=h1(f+1.)*6.28;float rr=1.75+1.7*h1(f+7.);vec3 c=vec3(-1.4+3.9*h1(f+3.),max(-1.9,cos(an)*rr),sin(an)*rr*.8);d=min(d,length(p-c)-.045-.10*h1(f+5.)*h1(f+6.));}}return min(d,p.y+2.15+.03*fb(p.xz*3.))*.55;}`,
  },
  // water held between hairs. P.x = how much, P.y = gap
  fur: {
    cam: [0.55, 0.2, 13.6],
    src:
      cap +
      `float map(vec3 p){float s=P.y;vec2 id=floor(p.xz/s);float d=p.y+2.5+.05*fb(p.xz*2.);float top=-2.5+4.7*P.x;float near=9.;float N=2.5;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));vec2 c=(g+.5+(h22(g)-.5)*.35)*s;if(max(abs(c.x),abs(c.y))>N)continue;vec2 q=p.xz-c-vec2(.10*sin(p.y*.8+g.x*2.),.10*cos(p.y*.7+g.y*3.));float l=length(q);near=min(near,l);float sc=.018*smoothstep(.55,1.,fract(p.y*2.6+h2(g)));d=min(d,max(l-.125-sc,p.y-2.35-.35*h2(g+3.)));}float w=p.y-top-.36*exp(-max(0.,near-.12)*4.5);vec2 bx=abs(p.xz)-vec2(N-.35);float e=length(max(bx,0.))+min(max(bx.x,bx.y),0.)-.3;w=max(w,e);return smin(d,w,.10)*.6;}`,
  },
  // springs: bows of hard and rubbery layers. P.x = how far wound, P.y = thickness, Q.x = coarseness, Q.y = 1 close up
  spring: {
    cam: [0.52, 0.34, 10.4],
    src:
      cap +
      `float bow(vec3 p,float w,float th){float R0=2.35;vec2 c=vec2(0.,-R0*cos(w)+.55);vec2 q=p.xy-c;float a=atan(q.x,q.y);float r=length(q)-R0;float lay=.035*smoothstep(.2,.8,abs(fract((r+th)*9.)-.5)*2.);float wd=.62*(1.-.35*a*a/(w*w));float e=max(abs(r)-th+lay,abs(p.z)-wd-.04*sin(a*26.)*(.4+Q.x));vec2 g=vec2(max(abs(a)-w,0.)*R0,0.);e=max(e,g.x>0.?length(vec2(g.x,max(abs(r)-th,0.)))-.02:e);vec2 h=vec2(sin(w),cos(w))*R0+c;float kn=el(vec3(abs(p.x)-h.x,p.y-h.y,p.z),vec3(.34,.30,.62));return smin(e,kn,.16);}float map(vec3 p){p.y+=.35;float w=.72+.55*P.x;float d=9.;for(int k=0;k<3;k++){float f=float(k)-1.;vec3 q=p-vec3(.12*f,.0,f*1.62);d=min(d,bow(q,w-.05*f,P.y*.42));}float fl=p.y+1.55+.14*fb(p.xz*(2.+2.*Q.x));return smin(d,fl,.12)*.6;}`,
  },
  arch: {
    cam: [0.62, 0.26, 8.8],
    src:
      cap +
      `float map(vec3 p){float w=.35+.85*P.x;float R0=5.2-3.2*P.x;vec2 c=vec2(0.,-R0+.7);vec2 q=p.xy-c;float a=atan(q.x,q.y)*R0;float r=length(q)-R0;float th=1.15;float L=(r+th)/.33;float id=floor(L);float f=abs(fract(L)-.5);float hard=mod(id,2.);float lay=(hard>.5?0.:.16)+.03*smoothstep(.36,.5,f);float d=max(max(abs(r)-th,abs(p.z)-1.15+lay),abs(a)-2.7+lay*.6);float hx=length(vec2(mod(a+.35*id,.7)-.35,mod(p.y*0.+p.z,.56)-.28))-.10;if(hard<.5)d=max(d,-max(hx,-(abs(p.z)-.2)));return d*.55;}`,
  },
  // a jumping insect, side on. P.x = kind (0 hopper, 1 roach, 2 stick), P.y = legs straight, P.z = off the ground
  jumpers: {
    cam: [-0.55, 0.2, 11],
    src:
      cap +
      `float map(vec3 p){p.y-=P.z*1.15;float g=p.y+P.z*1.15+1.75+.05*fb(p.xz*4.);p.xy=R(-.42*P.z-.12)*p.xy;float k=P.x;float d;if(k<.5){d=el(p,vec3(1.75,.78,.72));vec3 q=p-vec3(.55,.34,0.);float w=max(abs(q.z)*.86+q.y*.62-.60,-(q.y+.62));w=max(w,abs(q.x)-1.95);d=smin(d,max(w,q.y-.72+.28*abs(q.x-.2)),.12);d=smin(d,el(p-vec3(-1.75,.05,0.),vec3(.55,.52,.60)),.14);if(P.w>.5&&P.w<1.5){d=smin(d,cp(p,vec3(-2.0,.25,0.),vec3(-3.0,1.0,0.),.20,.10),.12);d=smin(d,cp(p,vec3(-3.0,1.0,0.),vec3(-3.15,1.75,0.),.10,.13),.06);}if(P.w>1.5){d=smin(d,el(p-vec3(-.55,.42,0.),vec3(.85,.55,.70)),.2);float vn=abs(length(p.xy-vec2(-.6,-.6))-1.35-.0)-.02;d-=.035*(1.-smoothstep(0.,.06,abs(vn)))*step(-.2,p.y);}}else if(k<1.5){d=el(p,vec3(2.0,.50,.88));float s=.05*abs(sin(p.x*7.));d-=s*.5;d=smin(d,el(p-vec3(-1.95,-.02,0.),vec3(.46,.42,.56)),.1);}else{d=cp(p,vec3(-2.6,.1,0.),vec3(2.7,-.1,0.),.30,.17);d=smin(d,el(p-vec3(-2.85,.18,0.),vec3(.5,.22,.24)),.1);}
 float az=abs(p.z);vec3 e=vec3(p.x+(k>1.5?3.0:2.0),p.y-(k>1.5?.28:.18),az-(k>1.5?.17:.46));d=min(d,length(e)-(k>1.5?.10:.17));
 vec3 l=vec3(p.x,p.y,az);float s=P.y;float Lh=k>1.5?1.55:k>.5?1.35:1.0;vec3 h0=vec3(k>1.5?-.2:.35,-.3,.35);vec3 kn=h0+vec3(mix(1.0,.85,s)*Lh,mix(.95,-.55,s)*Lh,.38);vec3 ft=kn+vec3(mix(-.55,.85,s)*Lh,mix(-1.55,-1.05,s)*Lh,.12);d=smin(d,cp(l,h0,kn,k>1.5?.17:.2,.10),.06);d=min(d,cp(l,kn,ft,.09,.05));
 for(int i=0;i<2;i++){float x=-1.15+.65*float(i);vec3 a=vec3(x,-.3,.35),b=vec3(x-.25,-.62,1.0),c=vec3(x-.55,-1.35,1.25);d=min(d,min(cp(l,a,b,.10,.07),cp(l,b,c,.07,.04)));}
 return min(d,g)*.6;}`,
  },
  // how high it goes. P.x = height, P.y = kind, Q.x = 1: counted in its own lengths
  leap: {
    cam: [0.0, 0.1, 13.6],
    src:
      cap +
      `float map(vec3 p){float g=p.y+2.75+.10*fb(p.xz*2.5);float d=g;float H=.5+4.6*P.x;if(Q.x<.5){for(int i=0;i<13;i++){float t=float(i)/12.;float x=-2.7+5.4*t;float y=-2.6+H*4.*t*(1.-t);float s=.10+(abs(t-.5)<.03?.17:0.);vec3 q=p-vec3(x,y,0.);d=min(d,el(q,vec3(s*1.7,s,s)));}for(int i=0;i<9;i++){float f=float(i);vec3 b=vec3(-3.6+f*.92+.4*h1(f),-2.8,-1.2-1.3*h1(f+3.));float hh=1.1+1.9*h1(f+8.);d=min(d,cp(p,b,b+vec3(.35*(h1(f+5.)-.5)*hh,hh,0.),.055,.012));}}else{float n=P.y;float y=p.y+2.6;float s=5.2/n;float i=clamp(floor(y/s),0.,n-1.);vec3 q=vec3(p.x,y-(i+.5)*s,p.z);d=min(d,el(q,vec3(min(.42,s*.9),s*.47,min(.38,s*.9))));}return d*.7;}`,
  },
  // sucker faces. P.x = kind (0 ridged cup, 1 disc of pads, 2 rows of plates, 3 round disc with a piston), P.y = how hard it sucks
  suckers: {
    cam: [0.5, 0.92, 8.8],
    src:
      cap +
      `float cup(vec3 p,float k){float r=length(p.xz),a=atan(p.z,p.x);float pr;if(k<.5){float rim=.42*exp(-pow((r-1.75)/.30,2.));float bowl=-1.15*(1.-smoothstep(.35,.75,r))*(.7+.6*P.y);float rd=.055*sin(a*34.)*smoothstep(.65,.95,r)*(1.-smoothstep(1.6,1.9,r));float cc=.035*sin(r*22.)*smoothstep(.75,1.,r)*(1.-smoothstep(1.4,1.7,r));pr=.25*smoothstep(.7,1.7,r)+rim+bowl+rd+cc-1.5*smoothstep(1.95,2.5,r);}else if(k<1.5){float e=length(p.xz*vec2(1.,1.18));float pad=smoothstep(1.25,1.5,e)*(1.-smoothstep(2.05,2.35,e));vec3 v=vor(p.xz*3.6);pr=pad*(.32+.13*smoothstep(.03,.16,v.y))-.45*P.y*(1.-smoothstep(0.,1.35,e))+.05*fb(p.xz*3.)-1.4*smoothstep(2.3,2.8,e);pr+=.10*(1.-smoothstep(0.,.02,abs(e-2.12)-.09))*abs(sin(a*70.));}else if(k<2.5){float e=length(p.xz*vec2(.62,1.32));float lam=abs(fract(p.x*2.1+.12*sign(p.z)*0.-abs(p.z)*.55)-.5)*2.;float sp=.05*sin(p.z*30.);float in1=1.-smoothstep(1.35,1.5,e);pr=in1*(.36*smoothstep(.45,.95,lam)*(1.-.0*P.y)+sp*smoothstep(.8,.95,lam)-.28*P.y)+.42*exp(-pow((e-1.72)/.16,2.))-.22*in1*(1.-smoothstep(.0,.12,abs(p.z)))-1.4*smoothstep(1.9,2.3,e);}else{float rim=.20*exp(-pow((r-1.95)/.12,2.));float hr=.10*pow(.5+.5*sin(a*90.),2.)*smoothstep(1.55,1.7,r)*(1.-smoothstep(1.95,2.05,r));vec2 q=p.xz*7.;float mt=.07*(1.-smoothstep(.12,.34,vor(q).x))*smoothstep(.75,.95,r)*(1.-smoothstep(1.5,1.7,r));float hole=-.75*(1.-smoothstep(.38,.62,r))*(.6+.7*P.y);float slit=-.5*(1.-smoothstep(.0,.05,abs(p.z)-.02))*smoothstep(.6,.7,p.x)*(1.-smoothstep(1.7,2.1,p.x));pr=rim+hr+mt+hole+slit-1.5*smoothstep(2.05,2.5,r);}return p.y-pr;}float map(vec3 p){float d=cup(p,P.x)*.42;return max(d,-p.y-2.2);}`,
  },
  // a cup cut in half on a wall. P.x = how empty, P.y = water below nothing
  seal: {
    cam: [0.34, 0.12, 9.6],
    src:
      cap +
      `float map(vec3 p){float wall=p.y+1.9+.03*fb(p.xz*5.);vec3 q=p;q.y+=1.75;float r=length(q.xz);float H=2.5-.5*P.x;float o=el(q-vec3(0.,.2,0.),vec3(2.0,H,2.0));float th=.42-.20*P.x;float i=el(q-vec3(0.,.1,0.),vec3(2.0-th*1.3,H-th*1.5,2.0-th*1.3));float c=max(o,-i);float lip=length(vec2(r-2.05,q.y-.02)*vec2(.75,1.))-.24;c=smin(c,lip,.18);c=max(c,-(q.y+.13));c=max(c,q.z-.02);float fib=.022*sin(atan(q.x,q.y)*60.);c+=q.z>-.06?fib:0.;float d=min(wall,c);for(int n=0;n<7;n++){float f=float(n);if(f<P.y*7.){vec3 b=vec3((h1(f)-.5)*2.,.3+1.2*h1(f+4.),-.5-.5*h1(f+7.));d=min(d,length(q-b)-.10-.14*h1(f+2.));}}return d*.6;}`,
  },
  // all of them. P.x = kind, P.y = curl
  arm: {
    cam: [0.35, 0.72, 11.2],
    src:
      cap +
      `float sk(vec3 p,float r){float q=length(p.xz);float a=atan(p.z,p.x);float d=max(q-r,abs(p.y)-.30*r);d=smin(d,length(vec2(q-r*.86,p.y-.28*r))-.17*r,.06);d=max(d,-(length(vec3(q,p.y-.42*r,0.)*vec3(1.,.8,1.))-.42*r));return d+.012*sin(a*22.)*step(.5*r,q);}float map(vec3 p){float d=9.;if(P.x<.5){float bx=p.x+3.3;float t=clamp(bx/6.6,0.,1.);float c=P.y*1.5*pow(t,2.2);vec3 q=p;q.z-=c*1.5;float w=mix(1.15,.22,t);float body=length(vec2(q.y+.42*w+.28,q.z)*vec2(1.05,1.))-w;body=max(body,abs(p.x)-3.5);d=body;for(int s=0;s<2;s++){float sg=s==0?-1.:1.;float u=bx+(s==0?0.:.18);float i=floor(u/.62);for(int j=-1;j<=1;j++){float ii=clamp(i+float(j),0.,10.);float xx=(ii+.5)*.62-(s==0?0.:.18);float tt=clamp(xx/6.6,0.,1.);float ww=mix(1.15,.22,tt);float cc=P.y*1.5*pow(tt,2.2)*1.5;vec3 o=vec3(xx-3.3,.52*ww-.12*(1.-tt)-.05,sg*.43*ww+cc);d=smin(d,sk(p-o,.36*ww+.03),.05);}}}
 else if(P.x>2.5){float bd=9.;for(int j=0;j<6;j++){float x=-2.55+1.02*float(j);bd=smin(bd,el(p-vec3(x,-.35,0.),vec3(.62,.55,.95)),.10);vec3 q=vec3(p.x-x,p.y+.2,abs(p.z)-1.05);bd=smin(bd,cp(q,vec3(0.),vec3(.12,-.12,.55),.13,.05),.08);}d=bd;for(int j=0;j<6;j++){float x=-2.55+1.02*float(j);d=min(d,sk(p-vec3(x,.24,0.),.40));}}
 else{float rm=P.x>1.5?1.:0.;vec3 q=p;q.z+=.35*P.y*sin(p.x*.9);float body=el(q-vec3(mix(.3,.9,rm),-.55,0.),vec3(mix(3.1,3.6,rm),.72,mix(1.35,.75,rm)));float hd=el(q-vec3(-1.7,-.45,0.),vec3(1.5,.7,mix(1.5,.95,rm)));d=smin(body,hd,.3);float tail=el(q-vec3(mix(3.3,4.0,rm),-.55,0.),vec3(.65,.75,.08));d=smin(d,tail,.2);vec3 u=q-vec3(-1.6,.12,0.);if(rm>.5){float e=length(u.xz*vec2(.62,1.35));float ds=max(e-1.,abs(u.y)-.16);float lam=abs(fract(u.x*4.2)-.5)*2.;ds+=.10*smoothstep(.4,.9,1.-lam)*(1.-smoothstep(.75,.85,e))*step(.02,u.y);d=smin(d,ds,.06);}else{float e=length(u.xz*vec2(.95,1.05));float ds=max(e-1.15,abs(u.y)-.18);ds=max(ds,-(length(vec3(e,u.y-.3,0.))-.62));ds+=.03*sin(u.x*24.)*sin(u.z*24.)*smoothstep(.6,.75,e);d=smin(d,ds,.06);}for(int s=0;s<2;s++){float sg=s==0?-1.:1.;d=min(d,length(q-vec3(-2.6,-.35,sg*mix(.85,.62,rm)))-.17);}}
 return d*.55;}`,
  },
  // plates of chalk, laid like bricks. P.x = thickness, P.y = pulled apart, P.z = a crack, P.w = unevenness
  bricks: {
    cam: [0.72, 0.3, 9.6],
    src: `float map(vec3 p){float th=P.x;float gx=0.;float L=floor((p.y+2.1)/th);float d=9.;float top=floor(4.0/th);for(int j=-1;j<=1;j++){float l=clamp(L+float(j),0.,top);float y=p.y+2.1-(l+.5)*th;vec2 of=vec2(mod(l,2.)*.62+.25*h1(l),.37*mod(l,3.)+.2*h1(l+7.));float pull=P.y*(mod(l,2.)<.5?1.:-1.);vec2 q=p.xz+of;q.x+=pull*.55;vec2 r=vec2(1.25*(1.+P.y*.9),1.08);float jz=floor(q.y/r.y);q.x+=mod(jz,2.)*r.x*.5;vec2 id=vec2(floor(q.x/r.x),jz);vec2 f=(fract(vec2(q.x/r.x,q.y/r.y))-.5)*r;vec2 hs=vec2(.60,.515)-.02*h22(id+l);vec2 a=abs(f);float hx=max(a.x-hs.x,max(a.y-hs.y,(a.x*.62+a.y-.78)));float wv=.02*sin(q.x*5.+l*2.)+.05*P.w*(h2(id+l*3.)-.5);float b=max(hx,abs(y-wv)-th*.43);if(h2(id*1.7+l)>1.02)b=9.;d=min(d,b);}
 float bx=max(abs(p.x)-2.55-.22*n2(p.yz*2.4),abs(p.z)-2.2-.2*n2(p.xy*2.4));bx=max(bx,p.y-1.75-.35*n2(p.xz*1.3));d=max(d,bx);
 if(P.z>0.){float cy=p.y-1.9;float cx=p.x-.25*sin(p.y*5.)-.35*(floor(p.y/th)-floor(p.y/th/2.)*2.-.5);float w=.05+.42*clamp(1.+(p.y-1.9)/(4.2*P.z),0.,1.);float ck=max(abs(cx)-w,1.9-4.1*P.z-p.y);d=max(d,-ck);}
 return d*.62;}`,
  },
  // whole shells. P.x = 0 ear shell, 1 two halves, 2 cone
  shell: {
    cam: [0.45, 0.62, 10.8],
    src:
      cap +
      `float map(vec3 p){float g=p.y+1.55+.05*fb(p.xz*3.);float d;if(P.x<.5){vec3 q=p;q.xz=R(.5)*q.xz;float r=length(q.xz*vec2(.80,1.05));float a=atan(q.z,q.x);float dome=q.y+1.35-1.65*sqrt(max(0.,1.-r*r/6.4));float sp=log(max(.08,length(q.xz-vec2(1.25,.35)))*1.6)*2.6-atan(q.z-.35,q.x-1.25);dome+=.05*sin(sp*3.)+.03*sin(r*24.+2.*n2(q.xz*2.));d=max(dome*.6,r-2.5);for(int i=0;i<6;i++){float t=float(i);float an=2.2+.23*t;vec2 h=vec2(cos(an),sin(an))*(2.05-.05*t);float hr=length(q.xz-h)-.13;d=max(d,-hr*.8);}}
 else if(P.x<1.5){d=9.;for(int s=0;s<2;s++){vec3 q=p;float sg=s==0?1.:-1.;q.x-=.0;q.y+=.9;q.xy=R(s==0?.0:-1.05)*q.xy;q-=vec3(s==0?.9:-.9,s==0?.0:.35,0.);vec2 u=q.xz;float r=length(u*vec2(.98,.92));float h=.95*sqrt(max(0.,1.-r*r/4.4));float o=q.y-h*.75;float i=q.y-h*.62+.10;float sh=max(o,-i);sh+=.035*sin(r*17.+n2(u*2.)*2.);d=min(d,max(sh*.7,r-1.98));}}
 else{vec3 q=p;q.y+=1.55;float r=length(q.xz);float a=atan(q.z,q.x);float h=3.7;float t=clamp(q.y/h,0.,1.);float w=(t*5.2+a/6.2831);float f=abs(fract(w)-.5)*2.;float rr=2.15*(1.-t)*(.93+.10*(1.-f*f));rr+=.05*sin(a*26.+t*40.)*(1.-t);d=max((r-rr)*.72,-q.y);d=max(d,q.y-h);}
 return min(d,g)*.7;}`,
  },
  // two walls of atoms. P.x = the gap between them, in atom widths
  gap: {
    cam: [0.5, 0.14, 9.4],
    src: `float map(vec3 p){float s=.86;float h=P.x*.5;float d=9.;for(int k=0;k<2;k++){float y=k==0?p.y-h-.43:-(p.y+h+.43);vec2 of=k==0?vec2(0.):vec2(.43,.2);float L0=floor(y/(s*.82)+.5);for(int m=0;m<2;m++){float L=clamp(L0+float(m)*sign(y-L0*s*.82),0.,4.);vec2 o2=of+mod(L,2.)*vec2(.43,.25);vec2 q=p.xz+o2;for(int j=-1;j<=1;j++){float ro=min(floor(q.y/(s*.866)+.5)+float(j),3.);float x=q.x-mod(ro,2.)*s*.5;float ix=clamp(floor(x/s+.5),-4.,4.);vec2 c=vec2(ix*s+mod(ro,2.)*s*.5,ro*s*.866);d=min(d,length(vec3(q-c,y-L*s*.82).xzy)-.44);}}}return d*.85;}`,
  },
  // long molecules side by side, wound. P.x = how much water sits between them, P.y = lean
  strand: {
    cam: [0.62, 0.36, 9.6],
    src:
      cap +
      `float map(vec3 p){p.xz=R(P.y)*p.xz;float sp=1.95+.55*P.x;float d=9.;float ro=clamp(floor(p.y/sp+.5),-1.,1.);for(int j=0;j<2;j++){float r=clamp(ro+float(j)*sign(p.y-ro*sp),-1.,1.);float oz=mod(abs(r),2.)*sp*.5;float iz=clamp(floor((p.z+oz)/sp+.5),-1.,1.+mod(abs(r),2.));vec2 c=vec2(p.y-r*sp,p.z+oz-iz*sp);float ph=h2(vec2(r+3.,iz+5.))*6.;float u=.60;float x=p.x+ph*.11;float i=clamp(floor(x/u+.5),-6.,6.);for(int k=-1;k<=1;k++){float n=clamp(i+float(k),-6.,6.);float a=n*3.14159*.86+ph;vec2 t=vec2(cos(a),sin(a));vec3 b=vec3(x-n*u,c+t*.13);float e=length(b)-.31;e=smin(e,length(vec3(x-n*u-.05,c-t*.40))-.17,.06);e=smin(e,length(vec3(x-n*u+.2,c+vec2(-t.y,t.x)*.38))-.14,.05);d=smin(d,e,.07);}
 if(P.x>.02){float w=.82;float X=p.x/w+ph;float m=floor(X);vec3 b=vec3((fract(X)-.5)*w,c.x-sp*.5,c.y);float o=h2(vec2(m,r*7.+iz*3.));if(o<P.x*1.15&&abs(p.x)<4.){float ww=length(b)-.22;ww=smin(ww,length(b-vec3(.17,.13,0.))-.11,.03);ww=smin(ww,length(b-vec3(-.17,.13,0.))-.11,.03);d=min(d,ww);}}}
 return d*.62;}`,
  },
  // one flat tip at rest on a wall. P.x = the gap, P.y = how steeply it is pulled
  tip: {
    cam: [0.5, 0.42, 9.8],
    src:
      cap +
      `float map(vec3 p){float g=P.x;float w=p.y+1.5-.05*fb(p.xz*2.2)-.02*n2(p.xz*11.);vec3 q=p-vec3(0.,-1.32+g,0.);float wd=1.75*smoothstep(3.2,-1.4,q.x)*(.45+.55*smoothstep(2.6,.2,q.x));vec3 b=vec3(abs(q.x-.0)-2.,abs(q.y-.10*(1.-smoothstep(-2.,1.6,q.x)))-.09-.10*smoothstep(-.5,2.,q.x),abs(q.z)-wd);float pad=length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.09;float a=P.y;vec3 e=vec3(1.7+3.6*cos(a),-1.2+g+3.6*sin(a),0.);float st=cp(p,vec3(1.5,-1.2+g,0.),e,.42,.34);st-=.03*sin(dot(p,vec3(1,1.5,0))*7.);return min(w,smin(pad,st,.35))*.6;}`,
  },
  // one hair that splits into many tips. P.x = how many show across
  tuft: {
    cam: [0.35, -0.08, 9.6],
    src:
      cap +
      `float map(vec3 p){p.y+=.2;float y=clamp((p.y+1.4)/3.4,0.,1.);float sc=mix(.16,1.,pow(y,.8));vec2 q=p.xz/sc;q.x-=.5*y*y/sc*.6;float s=3.1/P.x;vec2 id=floor(q/s+.5);float d=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));if(length(g*s)>1.72)continue;vec2 c=(g+(h22(g)-.5)*.5)*s;float top=1.9+.4*(h2(g)-.5)-.25*dot(g*s,g*s)*.3;vec2 l=(q-c)*sc;float r=.05+.03*y;float a=length(vec3(l,p.y-clamp(p.y,-1.5,top)))-r;vec3 z=vec3(l.x-.05,p.y-top,l.y);z.y+=z.x*.5;float pad=(length(z/vec3(s*.42,s*.1+.02,s*.36))-1.)*(s*.1+.02);d=min(d,smin(a,pad,.05));}
 float stem=cp(p,vec3(-.15,-5.,0.),vec3(0.,-1.2,0.),.62,.42)-.02*sin(p.y*16.);return min(d*.55,smin(stem,d,.18)*.55);}`,
  },
  // a toe with rows of flaps, from below
  toe: {
    cam: [0.25, 0.62, 10.6],
    src: `float map(vec3 p){vec2 q=p.xz;float L=3.5;float t=clamp((q.y+L)/(2.*L),0.,1.);float w=1.62*sqrt(max(0.,1.-pow(abs(t-.52)/.52,3.2)))*(.82+.35*sin(t*2.6));float n=t*15.;float i=floor(n),f=fract(n);float split=.08*exp(-q.x*q.x*60.);float saw=.42*(1.-f)*smoothstep(0.,.12,f)-split*2.;float ed=abs(q.x+.03*sin(i*3.))-w;float dome=.5*sqrt(max(0.,1.-pow(min(1.,abs(q.x)/max(w,.01)),2.)));float top=p.y-dome-saw*.75-.015*sin(q.x*95.)*step(.1,f);float d=max(top*.55,ed*.7);d=max(d,abs(q.y)-L);d=max(d,-p.y-.8);float claw=length((p-vec3(0.,.1,-L-.35))/vec3(.16,.2,.7))-1.;return min(d,claw*.16)*.7;}`,
  },
  // a fan of light. P.x = how wide, in degrees, P.y = how strong
  lobe: {
    flat: 1,
    src: `vec2 pic(vec2 u){vec2 q=u-vec2(0.,-.78);float r=length(q),a=atan(q.x,q.y);float h=radians(P.x)*.5;float x=a/max(h,.012);float I=P.x>=179.?1.:exp(-.69*x*x);float rays=.72+.28*n2(vec2(a*46.,3.))*smoothstep(.1,.5,r);float fall=smoothstep(1.75,.2,r);float c=.045+P.y*I*fall*rays*.95*step(0.,q.y)*smoothstep(.02,.10,r);float g=q.y;float ridge=smoothstep(.02,.0,abs(g)-.012)*.6+(g<0.?.22+.16*sin(u.x*90.)*smoothstep(-.2,0.,g):0.);if(g<.012)c=max(ridge*(.5+.5*exp(-u.x*u.x*9.)),c*step(0.,g));float ring=smoothstep(.012,.0,abs(fract(r*3.2)-.5)*.31)*.05*step(0.,q.y);return vec2(c+ring,I*step(0.,q.y)*fall);}`,
  },
  // a whole wing or leaf that carries the colour. P.x kind: 0 butterfly, 1 leaf, 2 fish stripe, 3 feather
  wing: {
    cam: [0.0, 1.0, 11.4],
    src:
      cap +
      `float map(vec3 p){float d=9.;vec2 q=p.xz;if(P.x<.5){float s=abs(q.x);float y=p.y-.20*s+.02*s*s;vec2 f=R(.62)*(vec2(s,q.y)-vec2(.1,-.35));float u=clamp(f.x/3.6,0.,1.);float up=.62*sin(3.14159*pow(u,.55))+.18*u,lo=1.25*pow(u,.8)*(1.-.35*u);float tp=sqrt(max(0.,1.-pow(u,7.)));float fore=max(max(-f.y-up*tp,f.y-lo*tp),f.x-3.55);vec2 h=vec2(s,q.y)-vec2(.12,.25);float hr=length((h-vec2(1.12,.92))/vec2(1.28,1.3))-1.+.035*sin(atan(h.y-.92,h.x-1.12)*11.);float an=atan(q.y+.55,s+.12);float v=.05*smoothstep(.12,.0,abs(fract(an*3.1)-.5))*smoothstep(.2,.7,s);v+=.03*smoothstep(.10,.0,abs(fore+.35));float sc=.013*sin(q.x*46.)*sin(q.y*46.);float e1=max(abs(y)-.028-v-sc,fore*.8),e2=max(abs(y+.07)-.028-v-sc,hr*.85);d=min(e1,e2);d=min(d,(length((p-vec3(0.,.02,.1))/vec3(.17,.19,1.15))-1.)*.15);d=min(d,length(p-vec3(0.,.05,-1.15))-.17);d=min(d,cp(vec3(s,p.yz),vec3(.05,.08,-1.2),vec3(.95,.4,-2.35),.024,.018));d=min(d,length(vec3(s,p.yz)-vec3(.95,.4,-2.35))-.05);}
 else if(P.x<1.5){float t=(q.y+3.)/6.;float w=2.5*pow(max(0.,sin(3.14159*pow(clamp(t,0.,1.),.8))),.8);float y=p.y+.12*q.x*q.x*.3-.2*sin(q.y*.6);float v=abs(fract((q.y-abs(q.x)*.9)*1.25)-.5);float c=-.12*smoothstep(.12,.0,v)*smoothstep(0.,.3,abs(q.x))-.16*smoothstep(.16,.0,abs(q.x))+.05*fb(q*4.);d=max(abs(y+c)-.05,(abs(q.x)-w)*.6);}
 else if(P.x<2.5){float x=q.x;vec3 b=vec3(x,p.y,q.y);float w=.95*sqrt(max(0.,1.-pow(abs(x+.4)/3.,2.2)));d=(length(vec3(x/3.1+.12,p.y/.45,q.y/1.))-1.)*.42;vec2 g=vec2(x*3.4,q.y*3.4);g.x+=mod(floor(g.y),2.)*.5;d+=.03*length(fract(g)-.5);float tail=max(abs(p.y)-.04,max(abs(q.y)-(x-2.1)*1.05-.2+.5*step(3.4,x)*(x-3.4),abs(x-3.)-.9));d=min(d,tail*.6);d=min(d,length(p-vec3(-2.75,.32,-.12))-.13);}
 else{float t=(q.y+3.2)/6.4;float w=1.55*pow(max(0.,sin(3.14159*clamp(t*.96+.03,0.,1.))),.55);float ba=abs(fract((q.y+abs(q.x)*.75)*7.)-.5);float y=p.y-.12*cos(q.x*.9);d=max(abs(y)-.04+.05*ba,(abs(q.x)-w)*.55);float eye=length((q-vec2(0.,-1.4))/vec2(1.,1.15))-.75;d+=.05*smoothstep(.06,.0,abs(eye));d=min(d,cp(p,vec3(0.,.05,-3.),vec3(0.,.0,4.2),.05,.1));}
 return d*.6;}`,
  },
  // a crack that has to turn with the fibres. P.x = turns over the block, P.y = how wide
  crack: {
    cam: [0.55, 0.34, 9.8],
    src: `float map(vec3 p){float a=p.y*P.x*.5;vec3 q=abs(p)-vec3(2.3,2.4,2.3);float box=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.04;float g=.3;float L=floor(p.y/g);float k=fract(p.y/g)-.5;vec2 f=R(L*g*P.x*.5)*p.xz;float fib=.05*abs(sin(f.y*8.))+.06*smoothstep(.36,.5,abs(k));vec2 c=R(a)*p.xz;float cut=c.y+.05*sin(c.x*9.)+fib;return max(box+fib*.7,cut)*.45;}`,
  },
  // a hard dome and the crack across it. P.x = how far the crack gets
  dome: {
    cam: [0.45, 0.38, 9.4],
    src: `float map(vec3 p){p.y+=1.3;float r=length(p/vec3(1.05,1.,1.25));float a=atan(p.z,p.x);float d=(r-2.55)-.035*fb(p.xz*5.)-.02*sin(r*50.);float w=p.x*1.1+.35*sin(p.z*1.7+p.y)+.12*sin(p.z*6.);float ck=abs(w)-.10*P.x*smoothstep(2.6*P.x+.2,.2,length(p.zy-vec2(0.,2.5)));d=max(d,-max(ck,2.05-r));return min(d,p.y+.7+.06*fb(p.xz*2.))*.6;}`,
  },
  // a cluster of berries, or a beetle: 1 a round scarab, 2 a longhorn with its feelers. P.x kind
  berry: {
    cam: [0.4, 0.42, 9.4],
    src:
      cap +
      `float map(vec3 p){if(P.x>1.5){vec3 q=p;q.y+=1.;float s=abs(q.x);float z=clamp((q.z+.9)/3.7,0.,1.);float w=1.02-.30*z*z;vec3 b=vec3(max(s-w+.52,0.),q.y*1.02,max(abs(q.z-.95)-1.45,0.));float d=length(b)-.62;d+=.06*smoothstep(.06,.0,s)*step(-.9,q.z)+.015*sin(q.x*30.)*step(-.9,q.z);float bd=smoothstep(.16,.06,abs(q.z-.35))+smoothstep(.16,.06,abs(q.z-1.75));d+=.07*bd;d=min(d,length(vec3(max(s-.28,0.),q.y-.02,(q.z+1.35)*.95))-.50);d=min(d,length(vec3(max(s-.12,0.),q.y+.05,q.z+2.02))-.40);d=min(d,length(vec3(s-.36,q.y-.2,q.z+2.12))-.13);vec3 l=vec3(s,q.yz);vec3 A=vec3(.22,.28,-2.3),B=vec3(1.0,.62,-3.1),C=vec3(2.15,.62,-2.5),D=vec3(2.75,.35,-.9),E=vec3(2.75,.1,.9);float k=.02*sin(length(l-A)*13.);d=min(d,min(min(cp(l,A,B,.10,.085),cp(l,B,C,.085,.07)),min(cp(l,C,D,.07,.055),cp(l,D,E,.055,.03)))-k);for(int i=0;i<3;i++){float f=float(i);float zz=-1.25+f*1.05;vec3 m=vec3(1.55+.1*f,-.05,zz-.45+f*.5);d=min(d,min(cp(l,vec3(.6,-.35,zz),m,.13,.10),cp(l,m,vec3(2.05+.12*f,-1.08,zz-.75+f*.85),.09,.05)));}return min(d,q.y+1.1+.03*fb(p.xz*4.))*.55;}if(P.x>.5){vec3 q=p;q.y+=.8;float d=(length(q/vec3(1.75,1.35,2.45))-1.)*1.3;float s=abs(q.x);d+=.07*smoothstep(.07,.0,s)*step(-1.1,q.z)+.03*smoothstep(.1,.0,abs(fract(s*3.4)-.5))*step(-1.,q.z)+.09*smoothstep(.09,.0,abs(q.z+1.15));vec3 l=vec3(s,p.yz);d=min(d,(length((q-vec3(0.,-.2,-2.75))/vec3(.8,.6,.55))-1.)*.55);for(int i=0;i<3;i++){float z=-1.4+float(i)*1.3;d=min(d,min(cp(l,vec3(1.3,-1.3,z),vec3(2.5,-.8,z-.5+float(i)*.5),.16,.11),cp(l,vec3(2.5,-.8,z-.5+float(i)*.5),vec3(3.2,-2.1,z-1.+float(i)*1.),.11,.06)));}return min(d,p.y+2.15+.03*fb(p.xz*4.))*.6;}
 float d=cp(p,vec3(0.,-4.,0.),vec3(0.,1.6,0.),.16,.1);for(int i=0;i<13;i++){float k=float(i);float a=k*2.4;float y=1.7-k*.27;float r=.35+.95*sin(min(1.,k/9.)*2.2);vec3 c=vec3(cos(a)*r,y,sin(a)*r);d=min(d,length(p-c)-.52+.012*n3(p*22.));d=min(d,cp(p,vec3(0.,y-.5,0.),c,.05,.04));}return d*.8;}`,
  },
  // wax tubes standing on skin. P.x = pore, P.y = tube width
  tubes2: {
    cam: [0.45, 0.55, 8.2],
    src:
      cap +
      `float map(vec3 p){float d=p.y+1.2+.1*fb(p.xz*1.3);float s=P.x;for(int o=0;o<2;o++){vec2 q=p.xz+float(o)*vec2(.41,.33)*s;vec2 id=floor(q/s);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=id+vec2(float(i),float(j));vec2 w=h22(g+float(o)*9.)-.5;vec3 a=vec3((g.x+.5+w.x*.5)*s-float(o)*.41*s,-1.4,(g.y+.5+w.y*.5)*s-float(o)*.33*s);vec3 b=a+vec3(w.y*1.3*s,1.3+1.2*h2(g+3.),w.x*1.3*s);vec3 h=b-a,qq=p-a;float t=clamp(dot(qq,h)/dot(h,h),0.,1.);vec3 l=qq-h*t;float r=length(l);float c=r-P.y;c=max(c,-(length(qq-h*dot(qq,h)/dot(h,h))-P.y*.5+(1.-step(.8,t))*9.));d=min(d,c);}}return d*.55;}`,
  },
  // a leaf tipped until its drops roll. P.x = tilt, P.y = angle at the drop's edge
  tilt: {
    cam: [0.35, 0.2, 10.6],
    src: `float map(vec3 p){p.xy=R(P.x)*p.xy;p.y+=.9;float r=length(p.xz);float v=.05*smoothstep(.1,.0,abs(fract(atan(p.z,p.x)*3.5)-.5))*smoothstep(0.,1.,r);float lf=max(abs(p.y-.02*r*r+v)-.05-.012*fb(p.xz*20.),r-3.5-.1*sin(atan(p.z,p.x)*7.));float d=lf*.7;float c=cos(P.y);for(int i=0;i<6;i++){float k=float(i);vec2 o=vec2(-2.1+k*.83+.3*sin(k*7.),sin(k*2.6)*1.5);float R0=.34+.2*h1(k+2.);vec3 q=vec3(p.x-o.x,p.y-.05-.02*dot(o,o)+c*R0,p.z-o.y);d=min(d,max(length(q)-R0,-(p.y-.0)));}return d*.8;}`,
  },
  // a raindrop hitting. P.x = how hard, P.y = 1 when the water gets in
  rain: {
    cam: [0.3, 0.24, 10.2],
    src: `float map(vec3 p){p.y+=1.5;float r=length(p.xz),a=atan(p.z,p.x);float f=p.y+.05*sin(p.x*9.)*sin(p.z*9.);float S=.8+1.9*P.x;float h=.16+.30*(1.-P.x);float n=floor(8.+14.*P.x);float fi=cos(a*n)*.5+.5;float rim=S*(1.+.13*P.x*fi);float lift=.12+.95*P.x*smoothstep(.55*S,rim,r)*(1.-P.y*.85);float film=max(abs(p.y-lift-.06)-h*mix(1.,.45,smoothstep(0.,rim,r)),r-rim);float ring=length(vec2(r-rim,p.y-lift-.08))-(.13+.07*fi*P.x);float d=smin(film*.7,ring*.7,.12);for(int i=0;i<9;i++){float k=float(i);float b=k*.698+.2;float R1=S*(1.35+.35*h1(k));vec3 c=vec3(cos(b)*R1,(.75+1.2*h1(k+4.))*P.x*(1.-P.y*.9)+.12,sin(b)*R1);d=min(d,length(p-c)-(.07+.1*h1(k+8.))*step(.12,P.x));}return min(f*.8,d);}`,
  },
  // an eye made of many small lenses
  eye: {
    cam: [0.45, 0.22, 8.8],
    src: `float map(vec3 p){p.y+=.4;float r=length(p)-2.5;vec3 n=normalize(p);vec2 q=vec2(atan(n.x,n.z),asin(clamp(n.y,-1.,1.)))*9.;float ro=floor(q.y/.866+.5);float cx=q.x+mod(ro,2.)*.5;vec2 l=vec2(cx-floor(cx+.5),q.y-ro*.866);float hx=max(abs(l.x)*.866+abs(l.y)*.5,abs(l.y));r-=.10*(1.-3.2*hx*hx)-.02*P.x*sin(q.x*21.)*sin(q.y*21.);return min(r*.7,p.y+2.+.25*fb(p.xz*3.)+.2*sin(atan(p.z,p.x)*40.)*smoothstep(2.4,3.,length(p.xz)));}`,
  },
  // loose molecules. P.x = spacing, P.y kind: 0 air, pairs, 1 water, one big and two small
  gas: {
    cam: [0.5, 0.3, 8.6],
    src:
      cap +
      `float map(vec3 p){float s=P.x;vec3 id=floor(p/s);vec3 f=p-(id+.5)*s;float k=h1(dot(id,vec3(1.,57.,113.)));float a=k*6.3;vec3 o=(vec3(h1(k*91.),h1(k*47.),h1(k*13.))-.5)*max(0.,s-1.15);f-=o;f.xy=R(a)*f.xy;f.yz=R(a*1.7)*f.yz;float d;if(P.y>.5){d=length(f)-.36;d=smin(d,length(f-vec3(.27,.2,0.))-.2,.03);d=smin(d,length(f-vec3(-.27,.2,0.))-.2,.03);}else d=min(length(f-vec3(.2,0.,0.)),length(f+vec3(.2,0.,0.)))-.27;d=min(d,max(.12,s*.5-max(abs(p.x-(id.x+.5)*s),max(abs(p.y-(id.y+.5)*s),abs(p.z-(id.z+.5)*s)))+.12));return max(d,length(p)-3.6)*.8;}`,
  },
  // the whole shark. P: girth, lower lobe of the tail and second back fin, against the white shark's own; how pointed its nose is
  body: {
    cam: [0.42, 0.2, 13.4],
    src: `float map(vec3 p){p.x+=.3;float x=p.x;p.z-=.25*sin(x*.7+.6)*smoothstep(-1.,4.,x);float t=(x+4.)/8.;float r=.98*P.x*pow(clamp(t*3.2,0.,1.),mix(.62,.98,P.w))*(1.-smoothstep(.32,1.,t)*.93);float d=(length(vec2(p.y/1.02,p.z/.86))-r);d=max(d*.75,abs(x)-4.);d+=.006*sin(p.y*50.)*step(.02,r);
 vec3 q=p;float f=max(abs(q.z)-.07*(1.4-clamp(q.y-.7,0.,1.2)),max(q.y-.7-(1.9-abs(q.x+.35)*0.)*.9,0.));float hi=q.y-.7;float sw=q.x+.1-hi*.55;d=smin(d,max(max(abs(q.z)-.06,abs(hi-.55)-.75),abs(sw+.1)-.62*(1.-clamp(hi/1.35,0.,.93)))*.7,.08);
 float az=abs(p.z);float l=az-.5;float sx=p.x+.9-l*.75;d=smin(d,max(max(abs(p.y+.45+l*.28)-.05,abs(l-.8)-1.),abs(sx+.15)-.55*(1.-clamp(l/1.9,0.,.94)))*.6,.08);
 float ty=p.y;float tx=p.x-3.75-abs(ty)*.72;float tl=ty>0.?1.75-.35*(1.-P.y):1.45*max(P.y,.12);float bk=ty>0.?(1.-P.y)*.62*ty:0.;tx-=bk;d=smin(d,max(max(abs(p.z)-.05,abs(ty)-tl),abs(tx)-.42*(1.-clamp(abs(ty)/tl,0.,.92)))*.6,.06);
 if(P.z>.5){float h2_=p.y-.34*P.x;float s2=p.x-2.05-h2_*.55;d=smin(d,max(max(abs(p.z)-.045,abs(h2_-.35*P.z)-.5*P.z),abs(s2+.05)-.5*P.z*(1.-clamp(h2_/(.95*P.z),0.,.93)))*.7,.06);}
 d+=.03*smoothstep(.045,.0,abs(fract((x+2.3)*4.)-.5)-.0)*step(abs(x+1.95),.5)*step(abs(p.y),.42);d=min(d,length(vec3(x+3.25,p.y-.22,az-.5))-.075);return d*.7;}`,
  },
  // a heap of one-kilogram balls. P.x = how many
  heap: {
    cam: [0.5, 0.42, 11.5],
    src: `float map(vec3 p){p.y+=1.6;float d=p.y+.46+.02*fb(p.xz*5.);float n=ceil(pow(max(P.x,1.)/1.2,.3334));n=max(n,ceil(sqrt(P.x/3.)));float s=.92*min(1.,4.4/n);float rad_=s*.5;p.y+=.46-rad_;vec3 q=p/s+vec3((n-1.)*.5,0.,(n-1.)*.5);vec3 i=floor(q+.5);for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++){vec3 c=i+vec3(float(j),float(k),0.);c.x=clamp(c.x,0.,n-1.);c.z=clamp(c.z,0.,n-1.);c.y=max(c.y,0.);float id=c.y*n*n+c.z*n+c.x;if(id>=P.x-.001+0.)continue;float part=clamp(P.x-id,.0,1.);d=min(d,(length(q-c)-.49*pow(part,.3333))*s);}return d*.85;}`,
  },
  // a whole cone. P.x = how far its scales open
  cone2: {
    cam: [0.4, 0.34, 12],
    src: `float map(vec3 p){float d=9.;p.y+=.2;float sp=.47;float L=floor((p.y+2.6)/sp);for(int k=-4;k<=1;k++){float i=L+float(k);if(i<0.||i>12.)continue;float t=i/12.;float R0=.16+1.12*pow(sin(3.14159*min(1.,t*.78+.20)),.75)*(1.-t*.40);float y=-2.6+i*sp;float s=6.28318/8.;float a=atan(p.x,p.z)+i*.39270;a=mod(a+s*.5,s)-s*.5;float r=length(p.xz);vec3 q=vec3(r*sin(a),p.y-y,r*cos(a)-.22);float op=mix(1.40,.42,P.x)+mix(.02,.55,P.x)*t*t;q.yz=vec2(cos(op)*q.y-sin(op)*q.z,sin(op)*q.y+cos(op)*q.z);float Ln=R0*1.15+.45;float u=clamp(q.z/Ln,0.,1.);float w=(.10+mix(.42,.33,P.x)*R0)*(.30+.70*smoothstep(.1,.72,u))*sqrt(max(0.,1.-pow(max(0.,(u-.60)/.42),2.)));float th=.035+.13*smoothstep(.55,.82,u)*(1.-.75*smoothstep(.82,1.02,u));vec3 b=vec3(abs(q.x)-w,abs(q.y+.10*u*u)-th,abs(q.z-Ln*.5)-Ln*.5);float e=length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.04;e-=.02*fb(q.xz*7.)+.07*smoothstep(.17,.0,length(vec2(q.x,q.z-Ln*.84)));d=min(d,e);}
 float core=length(vec3(p.x,p.y-clamp(p.y,-2.4,2.9),p.z))-.30;return min(d,core)*.5;}`,
  },
  // a cell's wall with doors, and crowds of ions. P.x = share inside, P.y = share outside
  ions: {
    cam: [0.35, 0.16, 10],
    src: `float map(vec3 p){float d=9.;vec2 q=p.xz;float s=.62;vec2 id=floor(q/s+.5);vec2 l=q-id*s;vec2 dr=vec2(mod(q.x+1.5,3.)-1.5,q.y-1.);float door=length(dr)-.5;float y=abs(p.y);float hd=length(vec3(l,y-.78))-.29;float tl=length(vec3(l+.06*sin(y*9.),max(0.,y-.62)))-.09;float m=min(hd,max(tl,y-.75));m=max(m,-door);float ring=length(vec2(length(dr)-.55,max(0.,y-.75)))-.17;d=min(m,ring);
 float g=.72;vec3 pp=p;float side=sign(p.y);pp.y=abs(p.y)-1.35;vec3 c=floor(pp/g);if(pp.y>-.1){c.y=max(c.y,0.);vec3 f=pp-(c+.5)*g;float k=h1(dot(c,vec3(3.,71.,137.))+(side>0.?0.:41.));float pr=side<0.?P.x:P.y;if(k<pr)d=min(d,length(f-(vec3(h1(k*31.),h1(k*77.),h1(k*15.))-.5)*.26)-.17);d=min(d,max(.16,g*.55-max(abs(f.x),max(abs(f.y),abs(f.z)))+.05));}
 d=max(d,p.z-2.);d=max(d,abs(p.x)-4.4);d=max(d,abs(p.y)-3.6);return d*.7;}`,
  },
  // one flat cell and its nerve side
  cell: {
    cam: [0.8, 0.32, 9.6],
    src:
      cap +
      `float map(vec3 p){vec2 q=p.yz;float r=length(q*vec2(1.,.86));float back=step(0.,p.x);float f=mix(.03,.16,back)*(sin(q.x*3.1+1.6*sin(q.y*1.7))*sin(q.y*3.4+sin(q.x*2.)))+mix(.02,.05,back)*n2(q*5.);float x=p.x-.18*sin(q.x*.9)*cos(q.y*.7);float th=.52*sqrt(max(0.,1.-pow(min(1.,r/2.75),6.)));float d=max(abs(x)-th-f,r-2.7);d=(d-.06)*.55;for(int i=0;i<5;i++){float k=float(i);float yy=-1.9+k*.95+.3*sin(p.x*1.3+k*2.);float zz=.9*sin(k*2.3)+.35*cos(p.x*1.1+k);float t=clamp((-.62-p.x)/4.,0.,1.);float w=length(vec2(p.y-yy,p.z-zz))-(.08+.05*t);w=max(w,p.x+.5);float bulb=length(p-vec3(-.72,-1.9+k*.95+.3*sin(-.94+k*2.),.9*sin(k*2.3)+.35*cos(-.79+k)))-.23;d=smin(d,smin(w,bulb,.1),.08);}return d*.8;}`,
  },
  // how far the shock reaches, eel to scale. P.x = reach over picture half-width, P.y = strength
  reach: {
    flat: 1,
    src: `vec2 pic(vec2 u){float L=P.z;float x=clamp(u.x,-L,L*.95);float w=.045*L/.75*(1.-.75*smoothstep(-L*.2,L,u.x));vec2 q=vec2(u.x-x,u.y-.05*L*sin(u.x/L*4.));float body=length(q)-max(w,.006);vec2 h=u-vec2(-L,.05*L*sin(-4.));float r=length(h);float R0=P.x;float f=.10*R0*R0/max(r*r,.0004);float c=.05+min(.55,f*2.2)*(.82+.18*sin(r/R0*28.));c+=smoothstep(.008,.0,abs(r-R0))*.75;c+=.05*fb(u*5.);float b=smoothstep(.006,-.006,body);c=mix(c,.42+.35*smoothstep(-w,w,-q.y+.0)+.1*sin(u.x*60./L),b);return vec2(c,0.);}`,
  },
  // a stand of trees. P.x = height on the page, P.y kind: 0 broad, 1 redwood, 2 bamboo
  forest: {
    cam: [0.35, 0.14, 13.5],
    src:
      cap +
      `float map(vec3 p){p.y+=2.9;float H=P.x*5.4;float g=p.y+.06*fb(p.xz*1.6);float s=P.y>1.5?1.0:P.y>.5?2.0:2.6;vec2 id=floor(p.xz/s);float d=g;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=id+vec2(float(i),float(j));if(length((c+.5)*s)>5.2)continue;vec2 w=h22(c)-.5;vec2 l=p.xz-(c+.5+w*.5)*s;float h=H*(.8+.28*h2(c+7.));float t=clamp(p.y/h,0.,1.);if(P.y>1.5){float bx=.8*pow(t,3.)*(w.x+.2);l.x-=bx;float r=.075*(1.-.6*t)*(1.+.25*smoothstep(.05,.0,abs(fract(p.y*1.5+h2(c))-.5)));d=min(d,length(vec3(l.x,p.y-t*h,l.y))-r);if(t>.42&&p.y<h+.1){float yy=p.y*2.6+h2(c+2.)*5.;float fl=floor(yy);float a=fl*2.4+w.y*9.;vec2 di=vec2(cos(a),sin(a));float al=dot(l,di);float ln=.62*sin(3.14159*clamp((t-.38)/.66,0.,1.))+.05;float ac=abs(dot(l,vec2(-di.y,di.x)));float yv=(fract(yy)-.5)/2.6;float leaf=max(max(abs(yv-.16*al)-.015,ac-.13*(1.-abs(al/ln-.55)*1.4)*(.6+.4*abs(sin(al*30.)))),max(-al,al-ln));d=min(d,leaf*.7);}else d=min(d,max(.2,length(vec2(length(l),max(p.y-h,h*.42-p.y)))-.68));}else{float r=(P.y>.5?.15:.12)*(1.-.8*t)*min(1.,h*.4)+.012;d=min(d,length(vec3(l.x,p.y-t*h,l.y))-r*(1.+.12*sin(atan(l.y,l.x)*7.)));if(P.y>.5){if(p.y>h*.3&&p.y<h*1.04){float yy=p.y*3.4/min(1.,max(.25,h/4.))+h2(c)*3.;float f=fract(yy);float cr=.78*min(1.,h*.32)*pow(1.-clamp((p.y-h*.3)/(h*.72),0.,1.),.75);float a=atan(l.y,l.x);float R1=cr*(1.-.62*f)*(.82+.18*sin(a*7.+floor(yy)*2.3))-.06*n3(p*9.);d=min(d,(length(l)-R1)*.42);}else d=min(d,max(.25,length(vec2(length(l),max(p.y-h,h*.3-p.y)))-.8*min(1.,h*.32)));}else{vec3 b=vec3(l.x,p.y-h*.76,l.y);float cw=length(b*vec3(1.,.92,1.))-.34*h*.62;cw=smin(cw,length(b-vec3(.30*cos(w.x*9.),-.14,.30*sin(w.x*9.))*h*.62)-.25*h*.62,.25);cw=smin(cw,length(b-vec3(-.28*cos(w.x*9.+.8),-.08,-.28*sin(w.x*9.+.8))*h*.62)-.26*h*.62,.25);cw=smin(cw,length(b-vec3(.05,.24,-.05)*h*.62)-.2*h*.62,.2);cw+=.12*sin(p.x*5.+c.x)*sin(p.y*6.)*sin(p.z*5.+c.y)+.16*(n3(p*6.)-.5)+.12*(n3(p*14.)-.5);d=min(d,cw*.42);}}}return max(d,length(p.xz)-6.2)*.62;}`,
  },
  // a wall of fine pores holding water. P.x = pore, P.y = 1 when the water shows
  pores: {
    cam: [0.4, 0.8, 8.2],
    src:
      cap +
      `float map(vec3 p){float s=1.5;vec2 q=p.xz;float ro=floor(q.y/(s*.866));float d=p.y-.22-.10*fb(q*2.4)-.03*fb(q*9.);float w=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){float r=ro+float(j);float x=q.x-mod(r,2.)*s*.5;float ix=floor(x/s)+float(i);vec2 g=vec2(ix,r);vec2 c=vec2((ix+.5)*s+mod(r,2.)*s*.5,(r+.5)*s*.866)+(h22(g)-.5)*.34;vec2 l=q-c;float R0=P.x*1.35*(.75+.5*h2(g+5.));float a=atan(l.y,l.x);float r2=length(l)*(1.+.07*sin(a*3.+h2(g)*6.));d=max(d,-smin(-(R0-r2),-(R0-r2),.01));d=max(d,min(R0-r2,9.));w=min(w,max(r2-R0-.02,p.y+.05-.5*R0*pow(min(1.,r2/R0),2.)+.3*R0));}
 float th=.05*sin(q.x*7.+2.*sin(q.y*3.))*sin(q.y*8.);d+=th*.5;d=max(d,-p.y-2.2);if(P.y>.5)d=min(d,w);else d=min(d,p.y+2.);return d*.6;}`,
  },
  // the finest vessel with cells in file. P.x = how many show
  capil: {
    cam: [0.55, 0.24, 9.4],
    src: `float map(vec3 p){p.y+=.1*sin(p.x*.8);float r=length(p.yz);float d=max(r-1.95-.05*fb(vec2(p.x,atan(p.z,p.y))*4.),-(r-1.6));d=max(d,min(p.z+.1*sin(p.x*3.),1.)*.8-.35);d=max(d,abs(p.x)-4.2);if(P.x<.5)return d*.6;float s=1.75;float i=floor(p.x/s+.5);vec3 q=vec3(p.x-i*s,p.yz);float k=h1(i+3.);q.xy=R(.35+(k-.5)*.8)*q.xy;q.yz-=vec2(k-.5,.1)*.25;float rr=length(q.yz);float th=.17+.21*smoothstep(0.,.75,rr)-.12*smoothstep(.85,1.2,rr);vec2 b=vec2(rr-1.05,abs(q.x)-th);float c=length(max(b,0.))+min(max(b.x,b.y),0.)-.12;return min(d,c)*.6;}`,
  },
  // a heart. P.x = how full
  pump: {
    cam: [0.35, 0.1, 9.8],
    src:
      cap +
      `float map(vec3 p){p.y+=.2;vec3 q=p;q.xy=R(-.32)*q.xy;float t=clamp((q.y+2.3)/3.6,0.,1.);float r=1.75*pow(t,.55)*(1.-.22*smoothstep(.75,1.,t))*P.x;float d=length(vec3(q.x,(q.y-clamp(q.y,-2.2,1.1))*1.,q.z*1.12))-r;d=smin(d,length((q-vec3(-1.05,1.35,-.1))/vec3(1.,.8,.9))-.8,.25);d=smin(d,length((q-vec3(1.0,1.3,-.2))/vec3(.9,.75,.9))-.72,.25);d=smin(d,cp(p,vec3(.05,1.1,.15),vec3(-.3,3.1,.0),.52,.46),.2);d=smin(d,cp(p,vec3(.35,1.,.6),vec3(1.4,2.7,.2),.46,.38),.2);d=smin(d,cp(p,vec3(-1.25,1.3,-.2),vec3(-1.3,3.2,-.2),.32,.3),.15);vec3 s=vec3(q.x,q.y,q.z);float a=atan(q.x,q.z);float v=abs(a-.35-.22*sin(q.y*1.7))-.035*(1.+t);float v2=abs(a+.75-.5*(q.y)*.5+.12*sin(q.y*4.))-.02;float v3=abs(a-1.2+.45*q.y+.1*sin(q.y*5.))-.02;float ve=min(v,min(v2,v3));d-=.09*smoothstep(.05,-.01,ve)*step(0.,q.z+.6);d-=.03*fb(vec2(a*3.,q.y*1.5));return d*.55;}`,
  },
  // a long bone, cut open. P.x = wall share, P.y = thickness, Q.x = 1 struts inside
  bonew: {
    cam: [0.5, 0.3, 11.4],
    src: `float map(vec3 p){p.xy=R(.18)*p.xy;float x=p.x;float e=pow(abs(x)/3.9,3.2);float R0=P.y*(1.+.9*e);float r=length(p.yz*vec2(1.,1.+.12*e));float d=r-R0-.02*fb(vec2(x*3.,atan(p.z,p.y)*3.));d=max(d,abs(x)-3.9);d=smin(d,length((vec3(abs(x),p.y,abs(p.z))-vec3(3.8,0.,P.y*.62))/vec3(.6,1.,.85))-P.y*1.12,.12);float in_=r-R0*(1.-P.x);in_=max(in_,abs(x)-3.3);if(Q.x>.5){float k=fract(x*1.3)-.5;float st=max(abs(k*.77+.35*p.y)-.045,-9.);in_=max(in_,-st);}d=max(d,-in_);d=max(d,-max(max(p.z-0.,0.)*-1.+.02,abs(x-.2)-2.4)*1.);return d*.55;}`,
  },
  // bone's own stuff: mineral plates along a fibre. P.x = strength
  mineral: {
    cam: [0.55, 0.34, 9.4],
    src:
      cap +
      `float map(vec3 p){float s=1.7;float ro=clamp(floor(p.y/s+.5),-1.,1.);float d=9.;float oz=mod(abs(ro),2.)*s*.5;float iz=clamp(floor((p.z+oz)/s+.5),-1.,1.);vec2 c=vec2(p.y-ro*s,p.z+oz-iz*s);float k=h2(vec2(ro+3.,iz+4.));for(int i=0;i<3;i++){float a=p.x*2.1+k*6.+float(i)*2.0944;vec2 q=c-vec2(cos(a),sin(a))*.2;d=min(d,(length(q)-.2)*.8);}float L=1.02;float x=p.x/L+k*2.;float ix=floor(x);float fx=(fract(x)-.5)*L;for(int j=0;j<4;j++){float a=ix*1.3+float(j)*1.5708+k*4.;vec2 q=vec2(cos(a)*c.x+sin(a)*c.y,-sin(a)*c.x+cos(a)*c.y);vec3 b=abs(vec3(fx,q.x-.56,q.y))-vec3(.34,.03,.08+.34*P.x);d=min(d,length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.03);}return max(d,abs(p.x)-4.2)*.7;}`,
  },
  // a drying clock: how much of the way it has dried, ring by ring. P.x = time taken, 0 short to 1 long
  clock: {
    flat: 1,
    src: `vec2 pic(vec2 u){float r=length(u);float a=atan(u.x,u.y)/6.28318;a=a<0.?a+1.:a;float t=P.x*4.;float n=floor(t);float c=.05;for(int i=0;i<5;i++){float k=float(i);float R0=.84-.16*k;float on=k<n?1.:(k<n+1.?step(a,fract(t)):0.);float ring=smoothstep(.052,.045,abs(r-R0));float tick=.8+.2*smoothstep(.1,.0,abs(fract(a*60.)-.5)-.35);c+=ring*(.10+on*.62*tick*(.75+.25*fb(u*9.)));}return vec2(c,0.);}`,
  },
});
// springs that are no legs, boxes of gas, and a foot that is glued: the parts of the newest lives
Object.assign(K, {
  // boxes of gas. P.x = wall as a share of half the width, P.y = how far it is crushed, P.z = 0 tubes with pointed ends, 1 rooms behind domed walls
  floats: {
    cam: [0.52, 0.42, 10.4],
    src:
      cap +
      `float gv(vec3 p,float r,float L,float cr){p.y*=1.+2.6*cr;p.z/=1.+.42*cr;float l=length(p.yz);float e=clamp((L-abs(p.x))/(r*1.5),0.,1.);float d=(l-r*max(e,.03))*.8;d-=.020*sin(p.x*26.);d=max(d,abs(p.x)-L);return d/(1.+1.6*cr);}
float map(vec3 p){float cr=P.y;if(P.z<.5){float d=9.;for(int i=0;i<7;i++){float f=float(i);vec3 c=i==0?vec3(.1,-.1,-.55):vec3(.55*sin(f*2.3),1.32*sin(f*1.0472),-.55+1.32*cos(f*1.0472));if(i==6)continue;d=min(d,gv(p-c,.62,2.7+.3*sin(f*1.7),cr*(.6+.4*h1(f))));}
 vec3 q=p-vec3(-.1,-.30,1.55);float w=clamp(P.x,.05,.5);float o=gv(q,.80,3.0,cr);float in0=gv(q,.80*(1.-w),2.75,cr);float f=max(o,-in0);f=max(f,-max(max(-.10-q.x,q.x-1.9),-q.z-.05*sin(q.x*9.)));return min(d,f)*.8;}
 float l=length(p.yz);float w=.13;float d=abs(l-2.0-.05*sin(p.x*1.4))-w;d-=.012*sin(p.x*24.);float t=.03+1.3*P.x;for(int i=0;i<3;i++){float f=float(i);vec3 c=vec3(3.9-1.95*f,0.,0.);float s=length(p-c)-2.75;float sh=max(abs(s)-t,p.x-c.x+1.2);if(i==2&&cr>0.){vec3 v=vor(p.yz*1.1);sh=max(sh,.10*cr-v.y*.5);sh=max(sh,-(length(p.yz-vec2(.2,.1))-1.5*cr));}d=min(d,max(sh,l-2.05));}
 for(int i=0;i<3;i++){float x=1.15-1.95*float(i);d=min(d,max(length(p.yz)-.17,abs(p.x-x+.22)-.26));}
 d=max(d,-max(l-1.95,-9.)*0.-9.);d=max(d,p.z-.02*sin(p.x*5.));d=max(d,abs(p.x)-3.3);return d*.66;}`,
  },
  // the same box, let down from the light to where the water crushes it. P.x = 1 a round room, 0 a tube
  sinking: {
    cam: [0.12, 0.12, 13.4],
    src:
      cap +
      `float map(vec3 p){float top=abs(p.y-2.75-.07*sin(p.x*2.1+p.z)-.05*sin(p.z*3.-p.x*1.3))-.05;top=max(top,length(p.xz)-4.2);float d=min(top,p.y+3.1+.16*fb(p.xz*1.6));for(int i=0;i<9;i++){float f=float(i);float c=smoothstep(5.6,6.6,f);vec3 q=p-vec3(.55*sin(f*1.1),2.15-.60*f,.2*sin(f*2.));q.xy=R(.5*sin(f*1.7))*q.xy;q.xy=R(.35*c)*q.xy;float e=P.x>.5?length(q)-.24:cp(q,vec3(-.30,0.,0.),vec3(.30,0.,0.),.15,.15);float k=el(q,vec3(P.x>.5?.36:.52,.075,.27))+c*.05*sin(q.x*17.+q.z*9.);d=min(d,mix(e,k,c)*.8);}
 for(int i=0;i<5;i++){float f=float(i);vec3 b=vec3(-2.6+1.3*f,-3.05,-.9+.8*h1(f));d=min(d,el(p-b,vec3(.30+.3*h1(f+2.),.22,.3))-.05*n3(p*4.));}return d*.6;}`,
  },
  // a bag under pressure, cut open. P.x = pressure, P.y = 0 a sac with its spores, 1 a stinging capsule with its thread and dart
  sac: {
    cam: [0.42, 0.18, 10.2],
    src:
      cap +
      `float map(vec3 p){float k=P.y;float fat=.88+.22*P.x;vec3 rr=k<.5?vec3(1.05*fat,2.55,1.05*fat):vec3(1.55*fat,2.15,1.55*fat);vec3 q=p+vec3(0.,.15,0.);float o=el(q,rr);float th=k<.5?.12:.20;float i=el(q,rr-vec3(th));float lam=.012*sin(length(q/rr)*90.);float d=max(o,-i)+lam*step(.0,p.z);d=max(d,p.z-.12-.03*sin(q.y*6.));
 if(k<.5){d=smin(d,max(cp(q,vec3(0.,-2.3,0.),vec3(.1,-3.3,-.1),.34,.18),-9.),.15);for(int j=0;j<8;j++){float f=float(j);vec3 c=vec3(.33*cos(f*2.4),.55+.24*f,.33*sin(f*2.4)-.15);d=min(d,el(q-c,vec3(.33,.40,.33))-.02*sin(q.y*30.));}for(int j=0;j<9;j++){float f=float(j);vec3 c=vec3((h1(f)-.5)*1.2,-1.9+1.9*h1(f+4.),-.3-.4*h1(f+9.));d=min(d,length(q-c)-.05-.05*h1(f+2.));}}
 else{vec3 n=q-vec3(0.,.65,-.1);float s=cp(n,vec3(0.,-.95,0.),vec3(0.,1.05,0.),.30,.03);for(int j=0;j<3;j++){float a=float(j)*2.09;s=min(s,cp(n,vec3(.16*cos(a),.85,.16*sin(a)),vec3(.42*cos(a),-.05,.42*sin(a)),.03,.10));}d=min(d,s);float y=q.y;float R0=1.02*sqrt(max(0.,1.-pow((y+.35)/1.9,2.)));float a=atan(q.z,q.x);float w=(fract(y*2.6-a/6.28318)-.5)/2.6;float th2=length(vec2(length(q.xz)-R0,w))-.095;th2=max(th2,max(y-1.15,-1.75-y));d=min(d,th2*.8);d=min(d,max(el(q-vec3(0.,2.12,0.),vec3(.62,.22,.62)),-9.));}
 return d*.62;}`,
  },
  // a spore on its perch, with the drop that will throw it. P.x = the size of the drop
  dropspore: {
    cam: [0.35, 0.12, 9.8],
    src:
      cap +
      `float map(vec3 p){p.y+=.25;float st=cp(p,vec3(-.2,-3.6,0.),vec3(-.05,-1.35,0.),.62,.10);st-=.03*n3(p*7.);vec3 q=p-vec3(.25,.35,0.);q.xy=R(-.12)*q.xy;q.x+=.10*q.y*q.y*.25;float s=el(q,vec3(.98,1.68,.95));s-=.025*n3(p*12.)+.012*n3(p*30.);float d=min(st,s);float r=.35+.62*P.x;float dr=length(p-vec3(-.72-r*.35,-1.05,.12))-r;d=min(d,dr);
 // a flat wet patch on its side: when the drop touches it, both run together
 vec3 w=p-vec3(-.60,.35,.30);d=smin(d,el(w,vec3(.26,.85,.55)),.05);float g=p.y+3.3+.25*fb(p.xz*1.5);return min(d,g)*.75;}`,
  },
  // what is thrown. P.x = 0 a black hat with sap behind it, 1 eight spores in one lump, 2 a single spore; P.y = speed
  spore: {
    cam: [0.62, 0.2, 10],
    src:
      cap +
      `float map(vec3 p){p.xy=R(-.5)*p.xy;float k=P.x;float d;if(k<.5){vec3 q=p-vec3(-1.1,0.,0.);d=el(q,vec3(.92,1.25,1.25));d=max(d,q.x-.18);d-=.05*n3(p*8.);float j=9.;for(int i=0;i<9;i++){float f=float(i);vec3 c=vec3(-.7+f*.42,.18*sin(f*1.9),.18*cos(f*2.3));j=smin(j,length(p-c)-.42*exp(-f*.16)*(.75+.35*sin(f*3.)),.22);}d=smin(d,j,.08);}
 else if(k<1.5){d=9.;for(int i=0;i<8;i++){float f=float(i);vec3 c=vec3(-1.6+.42*f,.62*sin(f*2.4),.62*cos(f*2.4));vec3 q=p-c;float e=el(q,vec3(.82,.56,.56))-.025*abs(sin(atan(q.y,q.z)*6.));d=min(d,e);}d=smin(d,length(p-vec3(1.9,0.,0.))-.55,.35);d=min(d,length(p-vec3(2.75,.1,0.))-.22);d=min(d,length(p-vec3(3.25,-.05,.1))-.13);}
 else{vec3 q=p;q.y+=.12*q.x*q.x;d=el(q,vec3(1.75,.92,.92))-.02*n3(p*13.);d=smin(d,el(p-vec3(.35,.86,.1),vec3(.85,.32,.62)),.12);d=min(d,cp(p,vec3(1.7,-.35,0.),vec3(2.05,-.55,0.),.16,.07));}
 for(int i=0;i<5;i++){float f=float(i);vec3 a=vec3(2.6+.5*h1(f),1.5-.75*f,-.6+.5*h1(f+3.));d=min(d,cp(p,a,a+vec3(.5+2.2*P.y,0.,0.),.020,.012));}return d*.6;}`,
  },
  // the dart of a stinging cell. P.x = how far through the shell it is, P.y = how blunt
  needle: {
    cam: [0.55, 0.12, 9.8],
    src:
      cap +
      `float map(vec3 p){float x=-1.9*P.x;vec3 q=p-vec3(x,0.,0.);float a=atan(q.z,q.y);float r=length(q.yz);float w=(.02+.10*P.y)+.135*clamp(q.x+1.9,0.,4.4);float s=max(r-w-.03*sin(a*3.),-(q.x+1.9))*.85;s=max(s,q.x-3.);for(int i=0;i<4;i++){float f=float(i);for(int j=0;j<3;j++){float b=float(j)*2.094+f*.5;vec3 u=vec3(0.,cos(b),sin(b));vec3 A=vec3(-.5+f*.80,0.,0.)+u*(.16+.10*f),B=A+vec3(.72,0.,0.)+u*.62;s=min(s,cp(q,A,B,.11,.02));}}
 // the shell of the prey, in plates
 float wl=abs(p.x+1.75+.12*sin(p.y*1.1))-.40;float ly=.03*sin((p.x+.12*sin(p.y*1.1))*34.);wl+=ly;vec3 v=vor(p.yz*.8+2.);wl+=.10*smoothstep(.06,.0,v.y);float h=length(p.yz)-(.10+.42*P.x);wl=max(wl,-h);wl=max(wl,max(abs(p.y)-2.6,abs(p.z)-2.4));return min(s,wl)*.62;}`,
  },
  // muscle, and the tendon it stretches. P.x = how far the tendon is stretched, 0 to 1
  tendon: {
    cam: [0.4, 0.3, 10.6],
    src:
      cap +
      `float map(vec3 p){float e=P.x;vec3 q=p-vec3(-1.15-.75*e,0.,0.);float a=atan(q.z,q.y);float R0=1.05*(1.+.32*e);float t=clamp(1.-pow(abs(q.x)/(2.05-.75*e),2.),0.,1.);float r=length(q.yz)-R0*sqrt(t);float fi=.055*abs(sin(a*9.+q.x*.35))+.018*sin(q.x*34.);float d=max(r*.7+fi*.8,abs(q.x)-(2.05-.75*e));float x0=.45-1.35*e;float te=length(p.yz*vec2(1.,.72))-(.42-.20*e);te+=.03*abs(sin(atan(p.z,p.y)*7.))-.012*sin(p.x*mix(30.,17.,e));te=max(te,max(x0-p.x,p.x-3.1));d=smin(d,te*.8,.25);d=smin(d,el(p-vec3(3.25,-.1,0.),vec3(.62,.72,.80))-.03*n3(p*7.),.12);d=smin(d,el(p-vec3(-3.45,.1,0.),vec3(.55,.75,.75))-.03*n3(p*7.),.12);return d*.66;}`,
  },
  // a flat foot, glued. P.x = how much of it sticks, P.y = 1 for one broad foot
  glued: {
    cam: [0.36, 0.1, 9.6],
    src:
      cap +
      `float map(vec3 p){float gy=p.y+1.75;float g=gy+.05*fb(p.xz*4.);vec3 q=p;float r=length(q.xz);float W=mix(1.75,2.5,P.y);float disc=max(r-W,abs(p.y+1.02)-.26);disc=smin(disc,length(vec2(r-W*.96,p.y+1.02))-.24,.10);float stem=length(q.xz-vec2(.16*sin(p.y*1.3),0.))-mix(.62,1.55,P.y)-.045*abs(sin(atan(q.z,q.x)*9.));stem=max(stem,-(p.y+1.0));stem=max(stem,p.y-2.7);float d=smin(disc,stem,.42);d-=.02*sin(atan(q.z,q.x)*30.)*smoothstep(.5,1.,r/W);
 // the glue: a net between the foot and the rock
 vec3 v=vor(p.xz*2.7);float net=smoothstep(.20,.02,v.y);float ge=max(abs(p.y+1.50)-.28,.16-net*.24);ge=max(ge,r-W*1.10);ge=max(ge,r-W*(.30+.85*P.x));d=min(d,ge*.6);d=max(d,q.z-.9-.04*sin(p.y*7.));return min(d,g)*.6;}`,
  },
});
