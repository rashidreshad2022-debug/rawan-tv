// 3D hero: the Rawan logo, extruded and lit in a teal studio. Raw WebGL, no library.
{
const cv = document.getElementById('stage'), hero = document.getElementById('hero');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
const fail = () => hero.classList.add('flat');

const FS = `precision highp float;
uniform vec2 R, off; uniform float T, turn, tilt, dolly, zoom; uniform sampler2D S, C;
const float H=.115, RD=.035;
mat3 M;
vec2 uvOf(vec2 p){return vec2(p.x*.5+.5,.5-p.y*.5);}
float s2(vec2 p){return (texture2D(S,uvOf(p)).r-.5)*.1875;}
float map(vec3 p){vec2 d=vec2(s2(p.xy)+RD,abs(p.z)-H+RD);return length(max(d,0.))+min(max(d.x,d.y),0.)-RD;}
vec2 box(vec3 o,vec3 d,vec3 b){vec3 m=1./d,n=m*o,k=abs(m)*b,a=-n-k,c=-n+k;return vec2(max(max(a.x,a.y),a.z),min(min(c.x,c.y),c.z));}
float hit(vec3 o,vec3 d,int far){vec2 b=box(o,d,vec3(.99,.99,H));if(b.x>b.y||b.y<0.)return -1.;
  float t=max(b.x,0.)+.001;
  for(int i=0;i<56;i++){float h=map(o+d*t);if(h<.0022)return t;t+=max(h*.82,.002);if(t>b.y)break;if(far==1&&i>26)break;}return -1.;}
vec3 nor(vec3 p){vec2 e=vec2(.012,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec3 wall(vec3 d){float v=d.y*.5+.5;vec3 c=mix(vec3(.003,.045,.062),vec3(.016,.235,.315),smoothstep(.25,.6,v));
  c=mix(c,vec3(.004,.085,.115),smoothstep(.62,1.,v));return c+vec3(.05,.16,.17)*exp(-dot(d.xy-vec2(0.,.05),d.xy-vec2(0.,.05))*9.);}
vec3 env(vec3 d){vec3 c=mix(vec3(.03,.2,.24),vec3(.2,.6,.68),smoothstep(-.5,.7,d.y));
  float a=smoothstep(.16,.02,abs(d.x-.55+.25*d.y))*smoothstep(-.2,.3,d.y);
  float b=smoothstep(.12,.0,abs(d.x+.72))*smoothstep(-.6,.1,d.y);
  c+=vec3(1.5,1.42,1.36)*a+vec3(1.3,.72,.6)*b+vec3(1.2)*smoothstep(.86,.97,d.y);return c;}
vec3 shade(vec3 q,vec3 ld){vec3 nl=nor(q),n=nl*M,r;n=normalize(n);
  vec3 col=texture2D(C,uvOf(q.xy)).rgb;col*=col;
  float side=1.-smoothstep(.35,.9,abs(nl.z));col=mix(col,vec3(.80,.27,.20),side*.75);
  vec3 L=normalize(vec3(.5,.8,.75));float df=max(dot(n,L),0.),fr=pow(1.-max(dot(n,-ld),0.),4.);
  r=reflect(ld,n);vec3 e=env(r);float sp=pow(max(dot(r,L),0.),40.);
  return col*(.34+.78*df)+e*mix(col,vec3(1.),.25)*(.16+.55*side)+e*fr*.45+vec3(1.,.95,.9)*sp*.6;}
// the thin line frames of the logo, repeated into depth
vec3 frames(vec3 o,vec3 d,float tm){vec3 c=vec3(0.);
  for(int i=0;i<6;i++){float z=-.25-float(i)*1.45;float t=(z-o.z)/d.z;if(t<.05||(tm>0.&&t>tm))continue;
    vec2 p=o.xy+d.xy*t-vec2(0.,.12);vec2 b=vec2(1.42,1.3);vec2 k=abs(p)-b;float s=abs(max(k.x,k.y));
    if(p.y>.55||p.y<-1.32)if(abs(p.x)<.75)continue;
    float w=.0022*t;float l=smoothstep(w+.004,w*.4,s)+.10*exp(-s*26.);
    c+=mix(vec3(1.,.62,.54),vec3(1.),step(1.,mod(float(i),2.)))*l*exp(-max(t-2.,0.)*.17)*smoothstep(.1,1.2,t);}
  return c;}
void main(){
  vec2 u=(gl_FragCoord.xy*2.-R)/min(R.x,R.y*1.1)-off*2.*R/min(R.x,R.y*1.1);
  vec3 o=vec3(0.,.12,zoom-dolly),d=normalize(vec3(u*.42,-1.));
  float ct=cos(turn),st=sin(turn),cx=cos(tilt),sx=sin(tilt);
  mat3 Y=mat3(ct,0.,-st,0.,1.,0.,st,0.,ct),X=mat3(1.,0.,0.,0.,cx,sx,0.,-sx,cx);M=X*Y;
  vec3 lo=M*o,ld=M*d,col;float FY=-1.22;
  float t=hit(lo,ld,0);
  if(t>0.){col=shade(lo+ld*t,d);}
  else{
    float tf=(FY-o.y)/d.y;
    if(d.y<0.&&tf<26.){vec3 p=o+d*tf;vec3 rd=vec3(d.x,-d.y,d.z);
      float rip=.012*sin(p.x*9.+T*.8)*sin(p.z*7.-T*.6);rd=normalize(rd+vec3(rip,0.,rip));
      col=wall(rd)*.80;vec3 q=M*p,qd=M*rd;float h=hit(q,qd,1);
      if(h>0.)col=mix(col,shade(q+qd*h,rd),.42*exp(-h*.35));else col+=frames(p,rd,-1.)*.3;
      float sh=length((p.xz-vec2(-.05,0.))*vec2(1.,2.1));col*=1.-.55*exp(-sh*sh*2.2);
      col=mix(col,wall(vec3(d.x,0.,d.z)),smoothstep(4.,22.,tf));
    }else col=wall(d);
  }
  col+=frames(o,d,t);
  col=col/(1.+col*.18);col=pow(col*1.08,vec3(.5));
  col=mix(col,col*col*(3.-2.*col),.12);
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/200.;
  gl_FragColor=vec4(col,1.);}`;

if (!gl) fail(); else {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) fail(); else {
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = {}; for (const n of ['R', 'off', 'T', 'turn', 'tilt', 'dolly', 'zoom', 'S', 'C']) U[n] = gl.getUniformLocation(pr, n);
    const tex = (src, unit) => new Promise((ok, no) => { const im = new Image(); im.onload = () => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]); ok(); }; im.onerror = no; im.src = src; });
    let q = Math.min(devicePixelRatio || 1, 1.25), spin = 0, vel = 0, mx = 0, my = 0, sx = 0, sy = 0, down = null, vis = true, last = 0, slow = 0, n = 0;
    const copy = document.getElementById('herocopy');
    const draw = now => {
      const w = Math.round(cv.clientWidth * q), h = Math.round(cv.clientHeight * q);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      const p = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / (hero.offsetHeight - innerHeight || 1)));
      const T = still ? 1.2 : now / 1000, wide = w / h > 1.05, e = p * p * (3 - 2 * p);
      if (!down) { spin += vel; vel *= .95; spin *= .985; }
      sx += (mx - sx) * .06; sy += (my - sy) * .06;
      gl.viewport(0, 0, w, h); gl.uniform2f(U.R, w, h);
      gl.uniform2f(U.off, wide ? -.21 * (1 - e) : 0, wide ? .02 : .15 * (1 - e));
      gl.uniform1f(U.T, T); gl.uniform1f(U.turn, -.38 + Math.sin(T * .55) * .22 + sx * .35 + spin + e * 6.66);
      gl.uniform1f(U.tilt, sy * .1); gl.uniform1f(U.dolly, e * 1.5); gl.uniform1f(U.zoom, wide ? 4.5 : 4.0);
      gl.uniform1i(U.S, 0); gl.uniform1i(U.C, 1); gl.drawArrays(gl.TRIANGLES, 0, 3);
      copy.style.opacity = Math.max(0, 1 - p * 2.6); copy.style.transform = `translateY(${-p * 90}px)`; copy.style.visibility = p > .4 ? 'hidden' : '';
      if (last && now - last < 200) { slow += now - last; if (++n === 24) { const a = slow / n; if (a > 30 && q > .5) q *= .8; slow = n = 0; } }
      last = now;
    };
    let run = false; const loop = t => { if (!vis || document.hidden) { run = false; last = 0; return; } draw(t); requestAnimationFrame(loop); };
    const go = () => { if (!run && !still) { run = true; requestAnimationFrame(loop); } };
    Promise.all([tex(window.RAWAN_SDF, 0), tex(window.RAWAN_COL, 1)]).then(() => {
      hero.classList.add('on'); draw(0); go();
      if (still) { addEventListener('resize', () => draw(0)); addEventListener('scroll', () => draw(0), { passive: true }); }
      new IntersectionObserver(x => { vis = x[0].isIntersecting; go(); }).observe(hero);
      document.addEventListener('visibilitychange', go);
    }, fail);
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } if (down !== null) { const k = (e.clientX - down) / innerWidth * 5; spin += k; vel = k; down = e.clientX; } }, { passive: true });
    cv.addEventListener('pointerdown', e => { down = e.clientX; vel = 0; });
    for (const x of ['pointerup', 'pointercancel']) addEventListener(x, () => down = null);
    cv.addEventListener('webglcontextlost', fail);
  }
}
}
