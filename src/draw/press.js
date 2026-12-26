// Two pens, two pictures. Ink draws a thing from outside, in its light. The plan takes the near half away and shows
// what is inside: the cut is hatched, what lies behind it is line only, and what was taken away is a dashed outline.
import { K, HEAD } from './sem.js';
import './scales.js';
import './animals.js';
const TAIL = `
#ifndef SH
#define SH 1.
#endif
vec3 nor(vec3 p,float t){vec2 e=vec2(1,-1)*max(.0012,t*.0007);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
void main(){vec2 u=(gl_FragCoord.xy*2.-res)/min(res.x,res.y);float cy=cos(cam.y),sy=sin(cam.y),cx=cos(cam.x),sx=sin(cam.x);
 vec3 f=normalize(vec3(-cy*sx,-sy,-cy*cx)),r=normalize(cross(f,vec3(0,1,0))),q=cross(r,f),ro=-f*cam.z,rd=normalize(f*2.6*zoom+u.x*r+u.y*q);
 float t=max(0.,cam.z-7.5),d=0.;bool hit=false;for(int i=0;i<150;i++){vec3 p=ro+rd*t;d=map(p);if(d<.0009*t){hit=true;break;}t+=d*.95;if(t>cam.z+16.)break;}
 if(!hit){gl_FragColor=vec4(1.,.5,.5,0.);return;}
 if(sec.x>.5){vec3 w=cam.y>1.?vec3(0.,-1.,0.):vec3(0.,0.,f.z<0.?-1.:1.);float tc=(sec.y-dot(ro,w))/dot(rd,w);if(t<tc){t=tc;if(map(ro+rd*t)<0.){gl_FragColor=vec4(1.,.5,.5,1.-.94*clamp((t-(cam.z-5.))/17.,0.,1.));return;}
  hit=false;for(int i=0;i<150;i++){vec3 p=ro+rd*t;d=map(p);if(d<.0009*t){hit=true;break;}t+=d*.95;if(t>cam.z+16.)break;}if(!hit){gl_FragColor=vec4(1.,.5,.5,.012);return;}}}vec3 p=ro+rd*t,n=nor(p,t);float ao=0.,k=1.;for(int i=1;i<=5;i++){float h=.05+.13*float(i);ao+=(h-map(p+n*h))*k;k*=.72;}ao=clamp(1.-ao*1.15,0.,1.);
 float dif=max(dot(n,normalize(r*-.62+q*.78-f*.42)),0.);float rim=pow(1.-clamp(dot(n,-rd),0.,1.),3.);float c=(.24+.86*dif)*mix(.34,1.,ao)+.06*ao+.10*rim;c*=SH;
 gl_FragColor=vec4(clamp(c,0.,sec.x>.5?.94:1.),dot(n,r)*.5+.5,dot(n,q)*.5+.5,1.-.94*clamp((t-(cam.z-5.))/17.,0.,1.));}`;
const FLAT = `
void main(){vec2 u=(gl_FragCoord.xy*2.-res)/min(res.x,res.y)/zoom;vec2 k=pic(u);gl_FragColor=vec4(clamp(k.x,0.,1.),.5,.5,1.);}`;
const POST = `precision highp float;uniform vec2 px;uniform float dpr,seam,ax,both;uniform vec4 R0,R1;uniform vec4 A0,A1;uniform vec4 T0,T1;uniform sampler2D s0,s1,s2,s3;uniform float only,solo;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec4 tx(int k,vec2 u){return k==0?texture2D(s0,u):k==1?texture2D(s1,u):k==2?texture2D(s2,u):texture2D(s3,u);}
// A: opacity, scale, flat, circle
vec2 slot(int k,vec2 p,bool plan,out vec3 wash,out float fill){wash=vec3(1.);fill=0.;vec4 R=k==0?R0:R1,A=k==0?A0:A1,T=k==0?T0:T1;if(A.x<.004)return vec2(0.);vec2 v=(p-R.xy)/(R.z*A.y);if(max(abs(v.x),abs(v.y))>.995)return vec2(0.);
 vec2 u=vec2(v.x,-v.y)*.5+.5,o=vec2(1.05/(R.z*A.y)*.5,0.);int j=plan?k+2:k;vec4 g=tx(j,u);float rr=length(v),ci=A.w,m=1.;float cr=.93,pw=1./(R.z*A.y);if(ci>.5)m=smoothstep(cr,cr-pw*1.5,rr);else m=smoothstep(.99,.93,max(abs(v.x),abs(v.y)));
 bool on=g.a>.02;float e=0.,gh=0.;if(A.z<.5){for(int i=0;i<4;i++){vec4 b=tx(j,u+(i==0?o.xy:i==1?-o.xy:i==2?o.yx:-o.yx));e=max(e,smoothstep(.10,.26,length(b.yz-g.yz)*max(.55,1.-.5*(1.-g.a))));e=max(e,smoothstep(.028,.075,abs(b.a-g.a)));if((b.a>.02)!=on)e=1.;if(plan){if((b.x>.97)!=(g.x>.97)&&b.a>.02&&on)e=1.;if((b.a>.006)!=(g.a>.006)&&!on&&b.a<.02)gh=1.;}}}
 float far=A.z>.5?0.:clamp((.80-g.a)*2.2,0.,1.);if(!on)far=0.;e*=1.-.72*far;float ink=0.;
 if(!plan){vec2 n=(g.yz*2.-1.);float per=4.5;
  if(A.z>.5){float a=pow(clamp(g.x*1.15,0.,1.),.9);float f=abs(fract((p.y+p.x*.12)/per)-.5)*2.,f2=abs(fract((p.y*.6-p.x*.8)/per)-.5)*2.;ink=max(clamp((a*1.18-f)*3.2+.05,0.,1.)*step(.05,a),clamp(((a-.55)*2.1-f2)*3.,0.,1.));}
  else if(on){float L=pow(clamp(g.x*1.18+.03,0.,1.),.82);L=mix(L,1.,far*.62);float f=abs(fract((p.y-n.y*17.+n.x*n.x*13.+p.x*.10)/per)-.5)*2.,f2=abs(fract((p.y*.6-p.x*.8+n.x*14.)/per)-.5)*2.;ink=clamp(((1.-L)*1.16-f)*3.2+.28,0.,1.);ink=max(ink,clamp(((.40-L)*2.1-f2)*3.,0.,1.));ink*=step(L,.965);ink=max(ink,e*.92);}
  ink*=m;if(ci>.5){float q=abs(rr-cr)/pw;ink=max(ink,smoothstep(1.7,.7,q));float q2=abs(rr-cr-.022)/pw;ink=max(ink,smoothstep(1.,.3,q2)*.8);}
  if(T.w>0.&&on&&!(R.w>0.&&length(n-vec2(0.,R.w))<.05))wash=mix(vec3(1.),mix(vec3(1.),pow(T.rgb,vec3(.8)),.62*smoothstep(.02,.45,g.x)+.12),T.w*m);return vec2(ink,m*float(on))*A.x;}
 if(A.z>.5){float a=clamp(g.x*1.1,0.,1.);float f=abs(fract((p.x+p.y)/6.)-.5)*2.;ink=max(smoothstep(.42,.72,a),clamp((a*1.5-.12-f)*2.4,0.,1.)*.55);}
 else if(on&&g.x>.97){float f=abs(fract((p.x+p.y)/5.5)-.5)*2.;ink=max(clamp((.36-f)*3.2,0.,1.)*.95,e);fill=.10*m;}
 else if(on){float L=clamp(g.x*1.15,0.,1.);fill=.14*(1.-L)*m;ink=e*.78;}
 else ink=gh*step(fract((p.x*.8+p.y)/8.),.55)*.75;
 ink*=m;if(ci>.5){float q=abs(rr-cr)/pw;ink=max(ink,smoothstep(1.7,.6,q));float an=atan(v.y,v.x);float tk=smoothstep(.02,.0,abs(fract(an/6.28318*72.)-.5)-.47)*0.;float k2=step(cr,rr)*step(rr,cr+.028)*smoothstep(1.2/(6.28*R.z*A.y)*36.,0.,abs(fract(an/6.28318*36.+.5)-.5));ink=max(ink,k2*.8);}
 return vec2(ink,m*float(on))*A.x;}
void main(){vec2 p=vec2(gl_FragCoord.x,px.y*dpr-gl_FragCoord.y)/dpr;float s=(ax<.5?p.x:p.y)-seam;bool plan=only>.5?only>1.5:s>0.;vec3 w0,w1;float f0,f1;vec2 a=slot(0,p,plan,w0,f0),b=slot(1,p,plan,w1,f1);float ink=max(a.x,b.x);
 if(solo>.5){gl_FragColor=plan?vec4(vec3(1.)*ink,ink):vec4(mix(w0,vec3(.16,.105,.075),ink),1.)*max(ink,.9*step(.02,1.-min(w0.r,min(w0.g,w0.b))));return;}
 vec3 c;vec2 v=p/px-.5;if(!plan){float n=ns(p*.004)*.5+ns(p*.011)*.3+ns(p*.05)*.2;c=vec3(.948,.905,.812)*(.94+.085*n-.03*h(floor(p/1.3)))*(1.-.22*smoothstep(.3,.9,length(v)*1.2));if(only<.5)c*=1.-.30*exp(s/16.)-.10*exp(s/70.);c*=mix(vec3(1.),w0,A0.x)*mix(vec3(1.),w1,A1.x);c=mix(c,vec3(.17,.115,.08),ink*.94);}
 else{c=vec3(.082,.268,.60)*(1.07-.22*length(v));vec2 q=abs(fract(p/100.)-.5)*100.,r=abs(fract(p/20.)-.5)*20.;c+=.07*smoothstep(49.,50.,max(q.x,q.y))+.032*smoothstep(9.,10.,max(r.x,r.y));c+=(ns(p*.6)-.5)*.016;if(only<.5)c*=1.-.34*exp(-s/14.);c*=1.-max(f0*A0.x,f1*A1.x);c=mix(c,vec3(.93,.965,1.),ink*.93);}
 c+=(h(gl_FragCoord.xy+.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`;
export function press(cv, o = {}) {
  const g = cv.getContext('webgl', {
    antialias: false,
    alpha: !!o.alpha,
    premultipliedAlpha: true,
    preserveDrawingBuffer: !!o.keep,
    powerPreference: 'high-performance',
  });
  if (!g) throw new Error('no 3D');
  g.getExtension('OES_standard_derivatives');
  const b = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, b);
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const mk = (t, s, n) => {
      const h = g.createShader(t);
      g.shaderSource(h, s);
      g.compileShader(h);
      if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(n + ': ' + g.getShaderInfoLog(h));
      return h;
    },
    link = (fs, n) => {
      const p = g.createProgram();
      g.attachShader(p, mk(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}', n));
      g.attachShader(p, mk(g.FRAGMENT_SHADER, fs, n));
      g.bindAttribLocation(p, 0, 'a');
      g.linkProgram(p);
      if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(n + g.getProgramInfoLog(p));
      const u = {},
        c = g.getProgramParameter(p, g.ACTIVE_UNIFORMS);
      for (let i = 0; i < c; i++) {
        const q = g.getActiveUniform(p, i).name;
        u[q] = g.getUniformLocation(p, q);
      }
      return { p, u };
    };
  const pr = {},
    prog = k => pr[k] || (pr[k] = link(HEAD + K[k].src.replace('float edge(float i,float x);', '') + (K[k].flat ? FLAT : TAIL), k)),
    post = link(POST, 'post');
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const S = [0, 1, 2, 3].map(() => ({
    t: g.createTexture(),
    f: g.createFramebuffer(),
    n: 0,
    A: [0, 1, 0, 0],
    R: [0, 0, 1, 0],
    T: [0, 0, 0, 0],
  }));
  const size = (s, n) => {
    if (s.n === n) return;
    s.n = n;
    g.bindTexture(g.TEXTURE_2D, s.t);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, n, n, 0, g.RGBA, g.UNSIGNED_BYTE, null);
    for (const [a, b] of [
      [g.TEXTURE_MIN_FILTER, g.LINEAR],
      [g.TEXTURE_MAG_FILTER, g.LINEAR],
      [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
      [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
    ])
      g.texParameteri(g.TEXTURE_2D, a, b);
    g.bindFramebuffer(g.FRAMEBUFFER, s.f);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, s.t, 0);
  };
  const run = (q, k, s, n, dx, dy) => {
    const { p, u } = prog(k);
    let c = s.cam || K[k].cam || [0, 0, 8];
    g.viewport(0, 0, n, n);
    g.useProgram(p);
    const f = (a, ...v) => u[a] && g['uniform' + v.length + 'f'](u[a], ...v);
    f('res', n, n);
    f('P', ...s.P);
    f('Q', ...(s.Q || [0, 0, 0, 0]));
    // small plans are seen straight on, as a section is; a large one is cut open where it stands
    // a flat thing (a leaf, a feather, a wing) is seen from above
    if (q.sec === 2 && c[1] <= 1) c = [Math.cos(c[0]) < 0 ? Math.PI : 0, c[1] > 0.75 && !q.c ? 1.5 : 0.1, c[2]];
    f('cam', c[0] + dx, Math.max(0.05, Math.min(1.5, c[1] + dy)), c[2]);
    f('tint', ...(s.X || [0, 0, 0, 0]));
    f('zoom', s.zoom || 1);
    f('seed', s.seed || 1);
    f('sec', q.sec ? 1 : 0, s.cut || K[k].cut || 0);
    g.drawArrays(g.TRIANGLES, 0, 3);
  };
  const probe = { t: g.createTexture(), f: g.createFramebuffer(), n: 0 },
    memo = {};
  // does it fill the frame? then it is seen through a round eyepiece, as in the first microscope books
  const fills = (k, s) => {
    if (K[k].flat) return 1;
    const key = k + JSON.stringify([s.Q, s.cam, s.zoom && Math.round(s.zoom * 4), s.P && s.P.map(x => Math.round(x * 5)), s.X]);
    if (key in memo) return memo[key];
    const n = 40;
    size(probe, n);
    g.bindFramebuffer(g.FRAMEBUFFER, probe.f);
    run(probe, k, s, n, 0, 0);
    const a = new Uint8Array(n * n * 4);
    g.readPixels(0, 0, n, n, g.RGBA, g.UNSIGNED_BYTE, a);
    let c = 0,
      t = 0;
    for (let i = 0; i < n; i++)
      for (const [x, y] of [
        [i, 0],
        [i, n - 1],
        [0, i],
        [n - 1, i],
      ]) {
        t++;
        if (a[(y * n + x) * 4 + 3] > 5) c++;
      }
    return (memo[key] = c / t > 0.1 ? 1 : 0);
  };
  return {
    g,
    S,
    K,
    has: k => !!K[k],
    warm: k => prog(k),
    // measure the structure into slot i, from outside; and, for the plan, with its near half taken away
    shoot(i, k, s, n, plan = 0, dx = 0, dy = 0) {
      if (k === 'bumps' && s.Q && s.Q[1] > 0) s = { ...s, Q: [s.Q[0], s.Q[1] * 0.22, s.Q[2], s.Q[3]] };
      const q = S[i],
        o = S[i + (plan ? 2 : 0)],
        c = fills(k, s);
      o.sec = plan;
      o.c = c;
      size(o, n);
      g.bindFramebuffer(g.FRAMEBUFFER, o.f);
      run(o, k, s, n, dx, dy);
      q.A[2] = K[k].flat ? 1 : 0;
      q.A[3] = c;
      q.g = k === 'berry' && s.P[0] > 0.5 ? Math.cos((s.cam || K[k].cam)[1]) : 0;
      q.T =
        s.tint && s.tint[3] > 0 && !(Math.abs(s.tint[0] - s.tint[2]) < 0.06 && Math.abs(s.tint[0] - s.tint[1]) < 0.06)
          ? s.tint
          : [0, 0, 0, 0];
    },
    print({ w, h, dpr, seam = 0, ax = 0, only = 0, solo = 0 }) {
      g.bindFramebuffer(g.FRAMEBUFFER, null);
      const W = Math.round(w * dpr),
        H = Math.round(h * dpr);
      if (cv.width !== W || cv.height !== H) {
        cv.width = W;
        cv.height = H;
      }
      g.viewport(0, 0, W, H);
      if (solo) {
        g.clearColor(0, 0, 0, 0);
        g.clear(g.COLOR_BUFFER_BIT);
      }
      const { p, u } = post;
      g.useProgram(p);
      g.uniform2f(u.px, w, h);
      g.uniform1f(u.dpr, dpr);
      g.uniform1f(u.seam, seam);
      g.uniform1f(u.ax, ax);
      g.uniform1f(u.only, only);
      g.uniform1f(u.solo, solo);
      S.forEach((s, i) => {
        g.activeTexture(g.TEXTURE0 + i);
        g.bindTexture(g.TEXTURE_2D, s.t);
        g.uniform1i(u['s' + i], i);
        if (i > 1) return;
        g.uniform4f(u['R' + i], s.R[0], s.R[1], s.R[2], s.g || 0);
        g.uniform4f(u['A' + i], ...s.A);
        g.uniform4f(u['T' + i], ...s.T);
      });
      g.drawArrays(g.TRIANGLES, 0, 3);
      g.activeTexture(g.TEXTURE0);
    },
  };
}
