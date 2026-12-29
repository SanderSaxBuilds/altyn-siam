/* round 11, Форте on the home page: iron filings in gold. They lie any way they like until the pack comes, then every one of them stands along its field */
(()=>{const B=[...document.querySelectorAll('[data-field]')];if(!B.length)return;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const VS=`precision highp float;attribute vec4 a;attribute vec3 b;uniform vec2 S;uniform vec4 P;uniform float t,on,D,K;varying float c,h,s;varying float e;
void main(){vec2 p=a.xy,u=p-P.xy,w=p-P.zw;float r1=length(u),r2=length(w);vec2 f=u/(r1*r1+.0009)-w/(r2*r2+.0009);float m=length(f);f/=m+1e-5;
 vec2 o=(P.xy+P.zw)*.5;float d=length((p-o)*vec2(1.,.92)),k=clamp((on*2.1-d*1.25-b.y*.25)*2.6,0.,1.);k=k*k*(3.-2.*k);
 float q=fract(t*.115)*2.6,wv=exp(-pow((d-q+.12)*5.2,2.))*smoothstep(2.3,1.2,q)*k;
 float A=a.z,z=atan(f.y,f.x),dl=mod(z-A+1.5708,3.14159)-1.5708;A+=dl*k+(b.y-.5)*.34*k+sin(t*1.3+b.x*40.)*.03*k+wv*.22*sin(b.x*90.);
 float up=clamp(.10+.30*smoothstep(3.,9.,m)*k+wv*.55,0.,.9),L=a.w*(.62+.55*k)*(1.-up*.45)*K;vec2 x=vec2(cos(A),sin(A)),n=vec2(-x.y,x.x);
 vec2 g=p+x*b.x*0.+x*(b.z>1.5?1.:-1.)*L*.5;float sd=mod(b.z,2.)<.5?-1.:1.;g+=n*sd*(.0013+.0011*wv)*K;
 s=0.;e=(b.z>1.5?1.:-1.);
 float li=abs(dot(n,normalize(vec2(.55,.83))));c=(.16+.84*pow(li,3.))*(.42+.58*b.y)*(.30+.80*k)+up*.35;h=wv+.55*smoothstep(4.,11.,m)*k;
 c*=smoothstep(.0,.10,r1)*smoothstep(.0,.10,r2)*.4+.6;c*=D;
 gl_Position=vec4(g.x*2.-1.,1.-g.y*2.*S.x/S.y,0.,1.);}`;
const FS=`precision mediump float;varying float c,h,s,e;void main(){vec3 g=mix(vec3(.52,.33,.10),vec3(1.,.80,.40),clamp(c,0.,1.));g=mix(g,vec3(1.,.56,.16),clamp(h*.8,0.,.75));g+=vec3(1.,.9,.62)*max(0.,c+h*.5-.95)*.8;float a=clamp(c*1.25+h*.5,0.,1.)*(1.-.35*e*e);gl_FragColor=vec4(g*a,a);}`;
const run=b=>{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true,depth:false,powerPreference:'low-power'});if(!g)return;c.setAttribute('aria-hidden','true');
 const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
 const u=k=>g.getUniformLocation(p,k),U={S:u('S'),P:u('P'),t:u('t'),on:u('on'),D:u('D'),K:u('K')},la=g.getAttribLocation(p,'a'),lb=g.getAttribLocation(p,'b');g.enableVertexAttribArray(la);g.enableVertexAttribArray(lb);const bf=g.createBuffer();g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
 let W=0,H=0,n=0,on=0,l=0,t=0,pw=0,wide=0;const V=b.dataset.field.split(',').map(Number);
 const seed=(X,Y,A,Q)=>{let z=7;const R=()=>{z=(z*16807)%2147483647;return z/2147483647},N=wide?9500:6200,F=new Float32Array(N*6*7),[x1,y1,x2,y2]=Q,st=6.28318/(wide?58:46);let k=0;
  for(let i=0;i<N;i++){let x=R()*1.08-.04,y=(R()*1.08-.04)*Y;if(i%7){for(let j=0;j<4;j++){const a=x-x1,c=y-y1,d=x-x2,e=y-y2,r=a*a+c*c+1e-4,q=d*d+e*e+1e-4;let s=Math.atan2(c,a)-Math.atan2(e,d);const gx=-c/r+e/q,gy=a/r-d/q,m=gx*gx+gy*gy+1e-3,o=(Math.round(s/st-.5)+.5)*st-s;x+=gx/m*o*.7;y+=gy/m*o*.7}x+=(R()-.5)*.006;y+=(R()-.5)*.006}
   const an=R()*3.1416,L=(wide?.013:.026)*(.55+R()*.9),r1=R(),r2=R();for(const q of[0,1,2,2,1,3]){F.set([x,y,an,L,r1,r2,q],k);k+=7}}
  n=N*6;g.bindBuffer(g.ARRAY_BUFFER,bf);g.bufferData(g.ARRAY_BUFFER,F,g.STATIC_DRAW);g.vertexAttribPointer(la,4,g.FLOAT,false,28,0);g.vertexAttribPointer(lb,3,g.FLOAT,false,28,16)};
 const draw=()=>{g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(U.t,t);g.uniform1f(U.on,still?1.4:pw);g.drawArrays(g.TRIANGLES,0,n)};
 const size=()=>{const w0=b.clientWidth,h0=b.clientHeight,d=Math.min(devicePixelRatio||1,w0>740?1.25:2),w=Math.round(w0*d),h=Math.round(h0*d);if(!w||!h||(w===W&&h===H))return;W=c.width=w;H=c.height=h;wide=w0>740;const o=wide?V.slice(4):V,Y=H/W,Q=[o[0],o[1]*Y,o[2],o[3]*Y];seed(1,Y,0,Q);g.uniform2f(U.S,W,H);g.uniform4f(U.P,...Q);g.uniform1f(U.D,1);g.uniform1f(U.K,1);draw()};
 const go=m=>{if(!on)return;requestAnimationFrame(go);if(m-l<30)return;const q=Math.min(m-l,60)/1000;l=m;t+=q;pw=Math.min(1.4,pw+q*.55);draw()};
 b.prepend(c);size();new ResizeObserver(()=>requestAnimationFrame(size)).observe(b);if(still)return;
 new IntersectionObserver(E=>{const v=E[E.length-1].intersectionRatio>.25;if(v&&!on){on=1;l=performance.now();requestAnimationFrame(go)}else if(!v&&!E[E.length-1].isIntersecting){on=0;pw=0}},{threshold:[0,.26]}).observe(b)};
const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);run(e.target)}}),{rootMargin:'500px'});B.forEach(b=>o.observe(b))})();
