// Trees drawn from their own numbers. True proportions: height, trunk width, crown width, crown base.
import { K } from './sem.js';
const cap = `float cp(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,h=b-a;float t=clamp(dot(q,h)/dot(h,h),0.,1.);return length(q-h*t)-mix(r1,r2,t);}float el(vec3 p,vec3 r){float k=length(p/r);return(k-1.)*min(r.x,min(r.y,r.z))*max(.55,min(1.,k));}`;
// P = [form 0 broad 1 cone 2 palm 3 seedling 4 climber, trunk width ÷ height, crown width ÷ height, crown base ÷ height], Q = [bend, height drawn in the frame, 1 = bare pole, 1.2 = one that is even all the way up, pole beside it, as far from the eye as the tree], X = [1 = as thin a trunk as the pen can draw]
K.stand = {
  cam: [-0.35, 0.1, 11],
  src:
    cap +
    `
float bro(vec3 q,float H,float R,float b){float c=(b+1.)*.5*H,h=(1.-b)*.5*H*1.03;float u=clamp((q.y-b*H)/((1.-b)*H),0.,1.);float d=9.;float sz=min(R,h*1.2);
 for(int i=0;i<13;i++){float f=float(i);float a=f*2.399+seed;float y=(f+.5)/13.;float pr=sin(3.14159*pow(y,.78))*.92;float rr=R*pr*.66;float s=sz*(.30+.16*h1(f+2.))*(1.-.30*y);vec3 o=vec3(cos(a)*rr,b*H+y*(1.-b)*H*.90+.06*H*(1.-b),sin(a)*rr);d=smin(d,el(q-o,vec3(s*1.18,s*.82,s*1.1)),.10*sz);}
 float sc=1./max(.12,sz);d+=sz*.11*(n3(q*sc*8.)-.5)+sz*.040*(n3(q*sc*19.)-.5);return d;}
float con(vec3 q,float H,float R,float b){float u=clamp((q.y-b*H)/((1.-b)*H),0.,1.);float n=clamp(floor((1.-b)*H/max(.16,R*.50)),6.,17.);float a=atan(q.z,q.x);float r=length(q.xz);float drop=r*.38;float t=(u+drop/((1.-b)*H))*n;float id=floor(t),f=fract(t);float sp=7.+floor(4.*h1(id+3.));float br=.72+.28*cos(a*sp+id*2.4+seed);float ou=R*pow(max(0.,1.-u),.82)*(1.-.52*f)*br*(.86+.14*h1(id+7.))+.012*H*(1.-u);float d=(r-ou)*.62;d=max(d,max(b*H-q.y-drop*.4,q.y-H));d+=R*.07*(n3(q*vec3(11.,15.,11.)/max(.5,R))-.5);return d*.8;}
float map(vec3 p){float F=P.x,H=Q.y,G=-3.05;float gr=p.y-G+.02*fb(p.xz*2.5);vec3 q=p;q.y-=G;float s=clamp(q.y/H,0.,1.35);float B=Q.x;
 // under too much load the stem gives way, and the top swings over
 if(B>.001){float th=B*1.9;float k=th/H;vec2 c=vec2(1./k,0.);vec2 w=vec2(q.x,q.y)-c;float ra=length(w);float an=atan(w.y,-w.x);if(an<-.6)an+=6.28318;q=vec3(1./k-ra,an/k,q.z);q.x=-q.x;if(p.y<G-.02){q=p;q.y-=G;}s=clamp(q.y/H,0.,1.35);}
 float r0=.5*P.y*H;float Rc=.5*P.z*H,b=P.w;float d;
 float rt=r0*mix(1.,.16,pow(s,.8))*(1.+.55*exp(-s*H/(r0*2.2+.02)));if(Q.z>.5&&Q.z<1.5)rt=r0*mix(1.,Q.z>1.1?1.:.55,s);
 vec3 w=q;if(F<.5||F>2.5){w.x+=.012*H*sin(s*5.+seed)*s;w.z+=.010*H*sin(s*4.+seed*2.)*s;}
 float a=atan(w.z,w.x);d=max(length(w.xz)-max(rt,tint.x>.5?.004:.012)+.05*rt*sin(a*9.+w.y*2.)*step(.05,r0),max(-q.y-.2,q.y-H*.985));
 if(Q.z<.5||Q.z>1.5){if(F<.5){for(int i=0;i<7;i++){float f=float(i);float y0=mix(b*.82,.80,f/6.6)*H;float an=f*2.399+seed;float L=Rc*.80*sin(3.14159*clamp((y0/H-b*.8)/(1.02-b*.8),.18,.8));vec3 A=vec3(0.,y0,0.);d=min(d,cp(w,A,A+vec3(cos(an)*L,L*.55+.05*H,sin(an)*L),r0*.42*(1.-.5*f/7.),.012));}d=min(d,bro(q,H,Rc,b));}
 else if(F<1.5)d=min(d,con(q,H,Rc,b));
 else if(F<2.5){vec3 o=q-vec3(0.,H*.94,0.);float an=atan(o.z,o.x),n=11.;float id=floor(an/6.28318*n);float aa=(id+.5)/n*6.28318;o.xz=vec2(cos(aa)*o.x+sin(aa)*o.z,cos(aa)*o.z-sin(aa)*o.x);float L=Rc*1.02;float x=clamp(o.x/L,0.,1.);float y=o.y-(.42*x-1.05*x*x)*L*(.7+.6*h1(id+9.));float lf=max(abs(y)-.012-.05*L*step(.5,fract(o.x/L*22.))*.4,max(abs(o.z)-.15*L*sin(3.14*pow(x,.6)),max(-o.x,o.x-L)));d=min(d,lf*.6);}
 else{float n=F>3.5?26.:clamp(4.+P.z*8.,5.,10.);for(int i=0;i<26;i++){float f=float(i);if(f>=n)break;float y=mix(F>3.5?.12:max(b,.30),.98,(f+.5)/n)*H;float an=f*2.399+seed;float L=(F>3.5?.055*H+.10:max(.16,Rc*mix(1.,.62,(f+.5)/n)));vec3 c=vec3(0.,y,0.);if(F>3.5){float g=y*2.1+1.;c.xz=vec2(cos(g),sin(g))*.17;}vec3 o=w-c;o.xz=vec2(cos(an)*o.x+sin(an)*o.z,cos(an)*o.z-sin(an)*o.x);o.xy=R(-.35)*o.xy;float x=o.x/L;float wd=.27*L*sin(3.14159*pow(clamp(x-.12,0.,1.)/.88,.7));o.y+=.22*L*x*x;float lf=max(abs(o.y)-.010-.02*L*(1.-abs(o.z)/max(.01,wd)),max(abs(o.z)-wd,max(-o.x,o.x-L)));d=min(d,min(lf*.7,cp(o,vec3(0.),vec3(L*.16,0.,0.),.014,.010)));}}}
 if(F>3.5){float g=q.y*2.1+1.;vec3 h=q;h.xz-=vec2(cos(g),sin(g))*.17;float vine=max(length(h.xz)-max(r0,tint.x>.5?.008:.022),q.y-H);float host=max(length(q.xz)-.13+.012*n2(vec2(a*3.,q.y*5.)),-q.y-.2);d=min(d<9.?max(d,-9.):d,9.);float lv=d;d=min(lv,min(vine*.6,host));}
 if(Q.w>.01){vec3 o=p-vec3(-1.93,G,-.70);float pl=max(length(o.xz)-max(.5*P.y*H,.014),max(-o.y,o.y-Q.w+.05));pl=min(pl,max(abs(o.y-Q.w+.05)-.018,length(o.xz)-.34));d=min(d,pl);}
 if(Q.z>1.5)return d*.75;return min(d*.75,gr);}`,
};
// the foot of a trunk. P = [form, roughness]
K.foot2 = {
  cam: [-0.35, 0.16, 9.8],
  src:
    cap +
    `float map(vec3 p){float g=p.y+2.35+.10*fb(p.xz*2.2);float a=atan(p.z,p.x),y=p.y+2.35;float r=1.55+.95*exp(-y*1.3)*(.62+.38*cos(a*5.+1.))+.05*sin(y*.7);float bk;if(P.x<.5){float w=n2(vec2(a*2.,y*.6))*1.2;float v=abs(fract(a*4.4+w+.25*sin(y*2.1+a*3.))-.5)*2.;bk=.13*smoothstep(.05,.55,v)*(.7+.6*n2(vec2(a*9.,y*2.4)))+.03*n2(vec2(a*30.,y*7.));}else{vec3 v=vor(vec2(a*3.2,y*1.05));bk=.15*smoothstep(.03,.28,v.y)+.035*n2(vec2(a*22.,y*9.));}bk*=mix(.35,1.,P.y);float d=length(p.xz)-r-bk;if(P.z>.5)for(int i=0;i<9;i++){float f=float(i);vec3 c=vec3(-3.4+f*.85+.5*h1(f),-2.35,1.9+.9*h1(f+4.));float h=.35+.65*h1(f+8.);d=min(d,cp(p,c,c+vec3((h1(f+2.)-.5)*.6,h,0.),.035,.006));}return min(d,g)*.55;}`,
};

// the cut end of wood: walls round empty cells. P.x = 1 needle tree, 0 broad-leaved with wide vessels
K.wood = {
  cam: [0.5, 0.98, 8.6],
  src: `float map(vec3 p){vec2 q=p.xz*1.55;q.x+=.10*sin(q.y*1.3);float row=floor(q.x);float ph=h1(row+3.)*.9;vec2 c=vec2(fract(q.x)-.5,fract(q.y*.82+ph)-.5);float id=h2(vec2(row,floor(q.y*.82+ph)));vec2 b=abs(c)-vec2(.27+.06*id,.29+.05*id);float cell=length(max(b,0.))+min(max(b.x,b.y),0.)-.08;float hole=smoothstep(.05,-.06,cell);float y=.03*fb(q*5.)-.9*hole;if(P.x<.5){vec2 g=p.xz/3.1+vec2(.2,.35);vec2 gi=floor(g);float m=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=gi+vec2(float(i),float(j));vec2 v=(o+.5+(h22(o)-.5)*.55-g)*3.1;m=min(m,length(v*vec2(1.,.86))-(.62+.34*h2(o+5.)));}float rim=.10*exp(-pow((m-.08)/.09,2.));y=mix(y,rim-.02,smoothstep(.20,.10,m));y=mix(y,-1.6,smoothstep(.02,-.10,m));}return (p.y-y)*.38;}`,
};
