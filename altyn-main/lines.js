window.PLATES={"h": 48, "top": 8, "first": 10, "bg": [12, 11, 9], "on": [[".zh", 10, 1.2, 0], [".oils", 0, 1, 0.5], [".balms", 1, 0.5, 0.42], [".inh", 2, 0.8, 0.5], [".care", 5, 0.5, 0], [".her", 6, 0.5, 0.36]]};
// Quiet upright threads over each department's own dark ground. Every department has a plate, its goods laid side by side, and the threads are one row of it,
// stretched. Scrolling moves the row over the goods, so the threads shift the way the packs do. a/plates.webp holds the plates one under another.
(()=>{const R=document.documentElement,P=window.PLATES,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,preserveDrawingBuffer:true});if(!g)return;
const FS=`precision highp float;uniform sampler2D A;uniform vec2 Z,S;uniform float N,K,R,T,X,L,F,Q;
vec3 at(float x,float r){return texture2D(A,vec2(x,(K+clamp(r,.01,.99)*.98+.01)/N)).rgb;}
void main(){vec2 p=vec2(gl_FragCoord.x/S.x,Z.y-gl_FragCoord.y/S.y);
 float u=(p.x-Z.x*.5)/X+.5;u=.095+.845*(1.-abs(mod((u-.095)/.845,2.)-1.));                                        // past the plate it goes back the way it came
 float r=R+.035*sin(p.x*.006+T*.23)+.02*sin(p.x*.017-T*.31);r=abs(mod(r+1.,2.)-1.);       // the row leans a little, so the threads never change all at once
 vec3 a=at(u,r);float m=dot(a,vec3(.35,.5,.15));
 float h=fract(sin(floor(p.x*1.25)*12.9898)*4375.85);                                     // the single threads
 float v=clamp(m*1.5*(.55+.9*h),0.,1.);
 float l=exp(-pow((p.y-L)/F,2.)),e=pow(abs(p.x/Z.x-.5)*2.,2.),q=Q*(mix(.2,1.,l)+(Z.x>760.?.15*e:0.));   // stronger at the goods and at the sides, faint behind words
 float hi=v*v*.27*q,lo=(1.-v)*.17*q;
 gl_FragColor=vec4(a/max(m,.25)*.52*hi,hi*.55+lo);}`;
const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(pr,h)}
g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(pr));return}g.useProgram(pr);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
const u={};'Z S N K R T X L F Q'.split(' ').forEach(n=>u[n]=g.getUniformLocation(pr,n));
const im=new Image;im.src=(document.currentScript||{src:''}).src.replace(/lines\.js.*/,'')+'a/plates.webp';im.decode().then(()=>{
 const N=im.naturalHeight/P.h,W=im.naturalWidth,z=document.querySelector('.zh');g.bindTexture(g.TEXTURE_2D,g.createTexture());
 [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(([a,b])=>g.texParameteri(g.TEXTURE_2D,a,b));g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);
 let w=0,h=0,d=1,t0=0,last=0,run=0,mv=9;
 const H=[...document.querySelectorAll('main>section,main>div')].map(e=>{const k=P.on.find(([s])=>e.matches(s));if(!k)return;let i=e.querySelector(':scope>.th');if(!i){i=document.createElement('i');i.className='th';i.setAttribute('aria-hidden','true');e.prepend(i);e.classList.add('thh')}
  const v=document.createElement('canvas');v.className='thc';i.replaceChildren(v);i.classList.add('thl');return{e,i,v,k:k[1],q:k.slice(2),f:e===z,x:v.getContext('2d')}}).filter(Boolean);
 // the first screen: the threads come out of the goods on the table, each at its own place
 const first=()=>{if(!z)return;const q=document.createElement('canvas');q.width=W;q.height=P.h;const x=q.getContext('2d');x.drawImage(im,0,P.top*P.h,W,P.h,0,0,W,P.h);const sx=Math.max(w,W*1.12);
  document.querySelectorAll('.gds a>img:first-child').forEach(i=>{const r=i.getBoundingClientRect();if(!i.complete||!i.naturalWidth||!r.width)return;const a=((r.left-w/2)/sx+.5)*W,k=r.width/sx*W;x.drawImage(i,i.naturalWidth*.03,i.naturalHeight*.3,i.naturalWidth*.94,i.naturalHeight*.66,a+k*.03,0,k*.94,P.h)});
  g.texSubImage2D(g.TEXTURE_2D,0,0,P.first*P.h,g.RGB,g.UNSIGNED_BYTE,q)};
 const size=()=>{const n=R.clientWidth!==w;w=R.clientWidth;h=innerHeight;d=Math.min(2,devicePixelRatio||1);H.forEach(s=>{const b=s.v.clientHeight;s.v.width=Math.round(w*d);s.v.height=Math.max(1,Math.round(b/4));s.b=b;
   const o=s.e.getBoundingClientRect(),i=[...s.e.querySelectorAll('.g img')].find(i=>i.offsetParent),q=i&&i.getBoundingClientRect();s.l=q?q.top-o.top+q.height*.55:s.f?o.height*.9:o.height/2});
  const m=Math.max(...H.map(s=>s.v.height));if(c.width!==Math.round(w*d)||c.height!==m){c.width=Math.round(w*d);c.height=m}if(n)first()};
 const draw=T=>{for(const s of H){const o=s.e.getBoundingClientRect();if(o.bottom<0||o.top>h)continue;const y=s.v.getBoundingClientRect().top-o.top,k=s.v.height;
  g.viewport(0,0,c.width,k);g.uniform2f(u.Z,w,s.b);g.uniform2f(u.S,d,k/s.b);g.uniform1f(u.N,N);g.uniform1f(u.T,T);g.uniform1f(u.X,Math.max(w,W*1.12));g.uniform1f(u.K,s.k);
  g.uniform1f(u.R,calm?.3:s.f?.25+scrollY/900:.04+(h-o.top)/(o.height+h)*1.5);g.uniform1f(u.L,s.l-y);g.uniform1f(u.F,w>760?300:200);g.uniform1f(u.Q,s.q[w>760?0:1]);
  g.disable(g.BLEND);g.drawArrays(g.TRIANGLES,0,3);s.x.globalCompositeOperation='copy';s.x.drawImage(c,0,c.height-k,c.width,k,0,0,c.width,k)}};
 const f=n=>{if(document.hidden){run=0;return}requestAnimationFrame(f);if(mv>8&&n-last<40)return;last=n;mv++;t0=t0||n;draw((n-t0)/1000)};
 const go=()=>{if(calm)draw(0);else if(!run){run=1;requestAnimationFrame(f)}};
 R.classList.add('lnz');size();draw(0);go();addEventListener('scroll',()=>{mv=0;if(calm)draw(0)},{passive:true});
 const re=()=>{size();if(calm)draw(0)};addEventListener('resize',re);new ResizeObserver(re).observe(document.querySelector('main'));document.addEventListener('visibilitychange',go);addEventListener('load',()=>{first();re()});
}).catch(e=>console.warn(e))})();

// the first screen: red silk with the woven net hangs in moving air. One still frame for reduced motion, the plain picture stays without WebGL
(()=>{const z=document.querySelector('.zh'),zn=z&&z.querySelector('.zn');if(!zn)return;const c=document.createElement('canvas'),g=c.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,V=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,F=`#version 300 es
precision highp float;uniform vec2 S;uniform float D,T,P;uniform vec4 M;uniform sampler2D N;out vec4 o;
float h(vec2 p){p/=mix(330.,210.,P);float a=p.x+.42*sin(p.y*.8+T*.31)+.2*sin(p.y*1.9-T*.23+p.x*.5);
return .62*sin(a*1.7+p.y*.45+T*.42)+.3*sin(a*3.4-p.y*.7-T*.33+1.3)+.13*sin(a*6.3+p.y*1.1+T*.55)+.12*sin(p.y*2.3+a*.8-T*.6);}
void main(){vec2 p=vec2(gl_FragCoord.x/D,S.y-gl_FragCoord.y/D);float e=2.,H=h(p);vec2 G=vec2(h(p+vec2(e,0.))-H,h(p+vec2(0.,e))-H)/e*mix(330.,210.,P)*.3;
vec2 u=p/S;float r=length((u-vec2(.5,.4))/vec2(.76,.84));
vec3 b=r<.42?mix(vec3(.329,.075,.059),vec3(.239,.055,.051),r/.42):mix(vec3(.239,.055,.051),vec3(.153,.031,.035),min((r-.42)/.58,1.));
float l=dot(G,normalize(vec2(-.86,-.5))),k=clamp(.5+.5*H,0.,1.);
b*=1.+.62*clamp(l,-.85,1.1)+.16*(k-.5);b+=vec3(.36,.11,.055)*pow(max(l,0.),2.6)*.42;
vec2 q=p+G*mix(26.,17.,P);float w=mix(236.,150.,P);q=vec2((q.x-S.x*.5)/w+.5,(q.y+mix(40.,30.,P))/(w*1.273));vec4 n=texture(N,q);
float m=smoothstep(.52,1.2,length((u-M.xy)/M.zw))*(1.-smoothstep(.46,.8,u.y));
float w2=pow(.5+.5*sin(dot(p,vec2(.0062,.0038))*mix(1.,1.9,P)+H*.7-T*.62),7.);
b=mix(b,n.rgb/max(n.a,.001)*(mix(.86,1.02,P)+.8*clamp(l,-.7,1.)+.75*w2),n.a*mix(.82,.95,P)*m);
b+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;o=vec4(b,1.);}`;
const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,F]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h)}
g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(p));return}g.useProgram(p);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const al=g.getAttribLocation(p,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
const U={};for(const n of'SDTPMN')U[n]=g.getUniformLocation(p,n);
const im=new Image;im.src=document.currentScript.src.replace(/lines\.js.*/,'')+'a/z/net.webp';im.decode().then(()=>{
g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
let on=1,run=0,t=9,last=0;
const size=()=>{const w=z.clientWidth,h=z.clientHeight,ph=w<=760,d=Math.min(devicePixelRatio||1,ph?1.5:1.25);c.width=Math.round(w*d);c.height=Math.round(h*d);g.viewport(0,0,c.width,c.height);g.uniform2f(U.S,w,h);g.uniform1f(U.D,d);g.uniform1f(U.P,ph?1:0);
const win=z.classList.contains('win');g.uniform4f(U.M,...(ph?[.5,.36,.64,.5]:win?[.5,.34,.5,.62]:[.34,.4,.5,.7]))};
const draw=()=>{g.uniform1f(U.T,t);g.drawArrays(g.TRIANGLES,0,3)};
const f=n=>{if(!on||document.hidden){run=0;return}requestAnimationFrame(f);t+=Math.min(.05,(n-last)/1000);last=n;draw()};
const go=()=>{if(calm)draw();else if(!run&&on){run=1;last=performance.now();requestAnimationFrame(f)}};
c.className='sk';c.setAttribute('aria-hidden','true');z.prepend(c);size();draw();z.classList.add('silk');go();
new ResizeObserver(()=>{size();draw()}).observe(z);new IntersectionObserver(e=>{on=e[0].isIntersecting;go()}).observe(z);document.addEventListener('visibilitychange',go);
c.addEventListener('webglcontextlost',()=>{on=0;z.classList.remove('silk');c.remove()})}).catch(()=>{})})();
// plants sway only while they are on the screen
{const o=new IntersectionObserver(L=>L.forEach(e=>e.target.classList.toggle('go4',e.isIntersecting)));document.querySelectorAll('.bo,.zh .wab,.chh .st4').forEach(e=>o.observe(e))}
