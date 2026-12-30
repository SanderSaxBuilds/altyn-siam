/* The ALLEX page: the cut of an old tree, every ring is a year, the fire is alive in the heart. Each pack has its own fire. */
(()=>{const B=[...document.querySelectorAll('[data-rings]')];if(!B.length)return;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const N=`precision highp float;varying vec2 v;uniform vec2 S,C;uniform float Z,t,H,D;uniform sampler2D W,K;uniform vec3 E0,E1,E2,E3;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float f4(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
`;
/* wood: r = glow line of the ring, g = crack, b = lit wood, a = distance from the heart */
const WOOD=N+`float rd(vec2 q){float a=atan(q.y,q.x),r=length(q);vec2 c=vec2(cos(a),sin(a));r*=1.+.16*(f4(c*1.15+3.)-.47)+.055*(f4(c*3.1+r*.8+9.)-.47);r+=.010*(n(q*9.)-.5)+.0035*(n(q*34.)-.5);return r;}
float hg(float r,out float e){float u=r*15.+2.6*f4(vec2(r*2.7,1.7)),i=floor(u),f=u-i,k=.55+.45*h(vec2(i,3.));e=smoothstep(.70,.93,f)*(1.-smoothstep(.965,1.,f))*k;return e*.9+.25*f;}
void main(){vec2 q=(v*S-C)/Z;q.y=-q.y;float r=rd(q),e,e1,e2,ep=1.4/Z;float g=hg(r,e);vec2 d=normalize(q+1e-5);float g2=hg(rd(q+d*ep*2.),e1),slope=(g-g2);
 float a=atan(q.y,q.x),st=n(vec2(a*190.,r*5.))*.6+n(vec2(a*70.,r*2.4))*.4,po=n(q*vec2(150.));
 float ck=0.;for(int i=0;i<9;i++){float j=float(i),aa=j*.698+(h(vec2(j,5.))-.5)*.62-3.1416,w=a-aa-.13*(n(vec2(r*5.,j*7.))-.5)-.05*(n(vec2(r*19.,j*3.))-.5);w=mod(w+3.1416,6.2832)-3.1416;float L=.55+1.15*h(vec2(j,8.)),s=.05+.22*h(vec2(j,2.)),wd=(.0055+.007*h(vec2(j,1.)))*smoothstep(s,s+.16,r)*(1.-smoothstep(L*.6,L,r));ck=max(ck,1.-smoothstep(wd*.45,wd+ep*.6,abs(w)*r));}
 float lit=.34+.40*st*st+.16*po+slope*2.2-e*.24;gl_FragColor=vec4(e*(.55+.45*st),ck,clamp(lit,0.,1.),clamp(r/2.6,0.,1.));}`;
const FIRE=N+`void main(){vec4 w=texture2D(W,v);vec2 q=(v*S-C)/Z;float r=w.a*2.6,nz=n(q*3.1+vec2(t*.10,-t*.16)),n2=n(q*7.3+vec2(-t*.21,t*.13)+nz*1.4);
 float br=.5+.5*sin(t*.55),h0=exp(-r*r*(2.1/H)),wave=.5+.5*sin(r*9.-t*.95+nz*3.2);wave*=wave;
 float heat=h0*(1.05+.12*br)+.30*exp(-r*1.55/H)*wave*(.45+.9*nz);heat*=.72+.56*n2;
 vec3 wood=mix(vec3(.020,.013,.011),E3,w.b*w.b*1.25)*(.62+.75*exp(-r*1.1));
 vec3 ember=mix(E0,mix(E1,E2,smoothstep(.75,1.25,heat)),smoothstep(.12,.72,heat));
 float line=w.r*smoothstep(.03,.42,heat)*1.35+w.g*smoothstep(.015,.26,heat)*1.7;
 vec3 c=wood*(1.-w.g*.92)+ember*line*(.35+heat*1.1)+ember*heat*heat*(.30+.34*w.b)+E1*.8*exp(-r*2.6)*.10;
 c=1.-exp(-c*1.55);c+=(h(v*S+t)-.5)*.012;c*=D;gl_FragColor=vec4(c,1.);}`;
const FI={fire:[[.62,.07,.010],[1,.36,.035],[1,.83,.42],[.185,.092,.052]],red:[[.42,.010,.022],[.90,.085,.060],[1,.62,.34],[.165,.062,.052]],green:[[.02,.17,.070],[.075,.56,.25],[.80,.95,.50],[.085,.105,.060]]};
const run=b=>{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;c.setAttribute('aria-hidden','true');
 const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x},pr=f=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'a');g.linkProgram(p);return p};
 const P=pr(WOOD),Q=pr(FIRE),u=(p,k)=>g.getUniformLocation(p,k);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const T=g.createTexture(),F=g.createFramebuffer();let W=0,H=0,on=0,l=0,t=3;
 const [cx,cy,z,ht,cxw,cyw,zw]=(b.dataset.rings+'').split(',').map(Number);
 const set=p=>{const wide=b.clientWidth>740;g.uniform2f(u(p,'S'),W,H);g.uniform2f(u(p,'C'),W*(wide?cxw:cx),H*(1-(wide?cyw:cy)));g.uniform1f(u(p,'Z'),(wide?zw:z)*W);g.uniform1f(u(p,'H'),ht);g.uniform1f(u(p,'D'),1);g.uniform1i(u(p,'W'),0);(FI[b.dataset.fire]||FI.fire).forEach((c,i)=>g.uniform3f(u(p,'E'+i),...c))};
 const size=()=>{const d=Math.min(devicePixelRatio||1,b.clientWidth>740?1:1.6),w=Math.round(b.clientWidth*d),h=Math.round(b.clientHeight*d);if(!w||!h||(w===W&&h===H))return;W=c.width=w;H=c.height=h;
  g.bindTexture(g.TEXTURE_2D,T);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,W,H,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);
  g.bindFramebuffer(g.FRAMEBUFFER,F);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,T,0);g.viewport(0,0,W,H);g.useProgram(P);set(P);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);draw()};
 const ut=u(Q,'t'),draw=()=>{g.viewport(0,0,W,H);g.useProgram(Q);set(Q);g.uniform1f(ut,t);g.drawArrays(g.TRIANGLES,0,3)};
 const go=n=>{if(!on)return;requestAnimationFrame(go);if(n-l<30)return;t+=Math.min(n-l,60)/1000;l=n;draw()};
 b.prepend(c);size();new ResizeObserver(size).observe(b);if(still)return;
 new IntersectionObserver(E=>{const v=E[E.length-1].isIntersecting;if(v&&!on){on=1;l=performance.now();requestAnimationFrame(go)}else if(!v)on=0},{rootMargin:'60px'}).observe(b)};
const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);run(e.target)}}),{rootMargin:'500px'});B.forEach(b=>o.observe(b))})();
