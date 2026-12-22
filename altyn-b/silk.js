/* ALTYN SIAM. Ikat cloth: every warp thread is drawn and slides along itself until the figure falls into place. */
(() => {
  const VS = `#version 300 es
in vec2 a;out vec2 p;uniform vec4 R;void main(){vec2 u=a*.5+.5;p=R.xy+vec2(u.x,1.-u.y)*R.zw;gl_Position=vec4(a,0,1);}`;
  const FS = `#version 300 es
precision highp float;in vec2 p;out vec4 o;
uniform sampler2D T;uniform vec2 S;uniform float rep,th,A,t,seed,fold;uniform vec3 P[4];
float h(float n){return fract(sin(n*12.9898+seed)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){
  float k=6.2832/(300.+60.*sin(seed));
  float a=p.x*k+.7*sin(p.x*k*.37+seed*1.7)+.35*sin(p.y*.0042+t)+seed;
  float b=a*2.3+1.7+.5*sin(t*.8+p.y*.003);
  float x=p.x+fold*(7.*sin(a)+2.2*sin(b));
  float sl=fold*(cos(a)+.45*cos(b));
  float i=floor(x/th),c=(i+.5)*th;
  float d=(n1(i*.022)-.5)*.085+(n1(i*.13)-.5)*.022+(h(floor(i/8.))-.5)*.008+(h(i)-.5)*.015;
  float q=clamp(A*1.7-n1(i*.035+40.)*.6-h(i+7.)*.1,0.,1.);q=1.-pow(1.-q,4.);
  float s=(1.-q)*((n1(i*.05+9.)-.5)*1.7+(h(i*1.31)-.5)*.6);
  float y=p.y+(d+s)*rep;
  for(int j=0;j<4;j++){float e=(c-P[j].x)/60.;y+=P[j].y*exp(-e*e)*(.75+.5*h(i+3.));}
  float r=rep*(.0035+.008*h(i*2.1));
  vec2 g=1./vec2(rep,rep*1.66667),dx=vec2(1.2*g.x,0),dy=vec2(0,2.*g.y);vec3 m=vec3(0);
  for(int j=-2;j<3;j++){vec3 z=textureGrad(T,vec2(c,y+float(j)*r*.5)*g,dx,dy).rgb;m+=z*z;}
  m/=5.;
  float f=fract(x/th)*2.-1.;
  m*=.70+.40*sqrt(1.-f*f*.94);
  m*=.95+.07*sin(p.y*2.1+3.1416*mod(i,2.));
  m*=1.+(h(i*3.7)-.5)*.16;
  float l=1.02-.34*smoothstep(0.,S.x,p.x+.25*p.y)+.05;
  m*=l*(1.+.30*sl);
  m+=vec3(1.,.86,.68)*.045*pow(max(0.,sl-.35),1.5)*l;
  m*=1.-.42*smoothstep(S.y-150.,S.y,p.y);
  o=vec4(sqrt(clamp(m,0.,1.)),1);
}`;
  const off = document.createElement('canvas');
  const gl = off.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const REP = innerWidth < 700 ? .92 : 1;
  let U = {}, tex = {}, items = [], raf = 0, last = 0;
  if (gl) {
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x));
      gl.attachShader(pr, x);
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    for (const n of ['R', 'S', 'rep', 'th', 'A', 't', 'seed', 'fold', 'P']) U[n] = gl.getUniformLocation(pr, n);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  }
  const load = n => tex[n] || (tex[n] = new Promise((ok, no) => {
    const im = new Image(); im.onerror = no;
    im.onload = () => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); ok(t);
    };
    im.src = 'cloth/' + n + '.webp';
  }));
  class Cloth {
    constructor(el) {
      this.el = el; this.name = el.dataset.cloth; this.rep = +(el.dataset.rep || 520) * REP; this.seed = +(el.dataset.seed || 1);
      this.A = calm.matches ? 1 : 0; this.E = 0; this.t = this.seed; this.pl = Array.from({ length: 4 }, () => [0, 0, 0]); this.n = 0;
      this.c = el.getContext('2d', { alpha: false }); this.on = false; this.ready = false; this.w = 0;
      if (!gl) { el.style.background = `url(cloth/${this.name}.webp) 0 0/${this.rep}px ${this.rep * 1.6667}px`; return; }
      items.push(this); io.observe(el); ro.observe(el);
    }
    size() {
      const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return;
      this.d = Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.25);
      const W = Math.round(w * this.d), H = Math.round(h * this.d);
      if (this.el.width !== W || this.el.height !== H) { this.el.width = W; this.el.height = H; this.w = w; this.h = h; this.full = true; go(); }
    }
    async wake() {
      if (this.ready || this.busy) return; this.busy = true;
      try { this.tx = await load(this.name); this.ready = true; this.full = true; go(); } catch (e) { this.busy = false; }
    }
    pluck(x, v) { if (calm.matches) return; const p = this.pl[this.n = (this.n + 1) % 4]; p[0] = x; p[1] = v; p[2] = v; this.E = Math.max(this.E, .4); go(); }
    draw() {
      if (!this.w) this.size(); if (!this.w) return;
      const r = this.el.getBoundingClientRect(), full = this.full;
      let y0 = full ? 0 : Math.max(0, -r.top - 260), y1 = full ? this.h : Math.min(this.h, innerHeight - r.top + 260);
      if (y1 <= y0) return;
      const d = this.d; y0 = Math.floor(y0 * d); y1 = Math.min(this.el.height, Math.ceil(y1 * d));
      const W = this.el.width, H = y1 - y0;
      if (off.width < W || off.height < H) { off.width = Math.max(off.width, W); off.height = Math.max(off.height, H); }
      gl.viewport(0, off.height - H, W, H); gl.bindTexture(gl.TEXTURE_2D, this.tx);
      gl.uniform4f(U.R, 0, y0 / d, W / d, H / d); gl.uniform2f(U.S, this.w, this.h);
      gl.uniform1f(U.rep, this.rep); gl.uniform1f(U.th, 3); gl.uniform1f(U.A, this.A); gl.uniform1f(U.t, this.t);
      gl.uniform1f(U.seed, this.seed); gl.uniform1f(U.fold, 1); gl.uniform3fv(U.P, this.pl.flat());
      gl.drawArrays(gl.TRIANGLES, 0, 3); this.c.drawImage(off, 0, 0, W, H, 0, y0, W, H); this.full = false; this.el.dataset.drawn = 1;
    }
    step(dt, now) {
      if (!this.ready || !(this.on || this.full)) return false;
      let live = this.full;
      if (this.A < 1 && this.on) { this.A = Math.min(1, this.A + dt / 1.9); live = true; }
      if (this.E > .012) { this.t += dt * 2.2 * this.E; this.E *= Math.exp(-dt * 1.5); live = true; }
      for (const p of this.pl) if (Math.abs(p[2]) > .3) { p[2] *= Math.exp(-dt * 2.6); p[1] = p[2] * Math.cos(now * .011); live = true; } else p[1] = p[2] = 0;
      if (live) this.draw();
      return this.A < 1 && this.on || this.E > .012 || this.pl.some(p => p[2]);
    }
  }
  const frame = now => {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; let more = false;
    for (const c of items) if (c.step(dt, now)) more = true;
    if (more) go();
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(es => es.forEach(e => {
    const c = items.find(i => i.el === e.target); if (!c) return;
    if (e.isIntersecting) c.wake(); c.near = e.isIntersecting;
    c.on = e.intersectionRatio > .12 || e.intersectionRect.height > innerHeight * .25; if (c.on) go();
  }), { rootMargin: '60% 0px', threshold: [0, .13, .3, .5] });
  const ro = new ResizeObserver(es => es.forEach(e => items.find(i => i.el === e.target)?.size()));
  let sy = scrollY;
  addEventListener('scroll', () => {
    const v = Math.abs(scrollY - sy); sy = scrollY; if (calm.matches) return;
    for (const c of items) if (c.near) c.E = Math.min(1, c.E + v / 900); go();
  }, { passive: true });
  document.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return; const el = e.target.closest?.('.band')?.querySelector('canvas'); const c = el && items.find(i => i.el === el);
    if (c && Math.abs(e.movementY) + Math.abs(e.movementX) > 3) { const r = el.getBoundingClientRect(), x = e.clientX - r.left; if (Math.abs(x - (c.px ?? -99)) > 26) { c.px = x; c.pluck(x, Math.max(-26, Math.min(26, e.movementY * 2 + e.movementX))); } }
  }, { passive: true });
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest?.('.band')?.querySelector('canvas'); const c = el && items.find(i => i.el === el);
    if (c) c.pluck(e.clientX - el.getBoundingClientRect().left, 34);
  }, { passive: true });
  window.Silk = {
    mount: r => r.querySelectorAll('canvas[data-cloth]').forEach(e => { if (!e._s) { e._s = 1; new Cloth(e); } }),
    set(el, name) { let c = items.find(i => i.el === el); el.dataset.cloth = name; if (!gl) { el.style.backgroundImage = `url(cloth/${name}.webp)`; return; } if (!c) { new Cloth(el); return; } if (c.name !== name || calm.matches) { c.name = name; c.ready = c.busy = false; } c.A = calm.matches ? 1 : .25; c.on = true; c.size(); c.wake(); go(); },
    gl: !!gl
  };
})();
