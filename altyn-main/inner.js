// Inside pages: the same quiet threads as on the first page. One row of the department's plate, stretched upright. Nothing moves by itself, the row shifts only while the page scrolls.
(()=>{const R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,B=document.body,N=11,PH=48,TOP=8,OWN=10;
const ON=[['.it',.58,.5],['.dh',.62,.52],['.b7',.5,.36],['.hgt,.as3,.sol,.tee,.ro,.pr,.rk',.6,.42],['*',.5,.36]];
const D7={oils:0,balms:1,inhalers:2,tea:4,care:5,herbs:6,allex:7,siam:8},dep=e=>{for(const x of [e,e.closest('[class*="d-"]'),B])if(x)for(const k in D7)if(x.classList.contains('d-'+k)||x.classList.contains('c-'+k))return D7[k];return 8};
let E=[...document.querySelectorAll('main .it,main .s6,main .b7,main .sim,main .dh,main .wy,main .stp,main .nx,#goods .hgt,#goods>.as3,#goods>.sol,#goods>.tee,#goods>.ro,#goods .pr,#goods>.rk')].filter(e=>!e.querySelector(':scope>.rgx,:scope>.bx'));if(!E.length)return;
const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!g)return;
const FS=`precision highp float;uniform sampler2D A;uniform vec2 Z,S;uniform float N,K,R,X,L,F,Q;
vec3 at(float x,float r){return texture2D(A,vec2(x,(K+clamp(r,.01,.99)*.98+.01)/N)).rgb;}
void main(){vec2 p=vec2(gl_FragCoord.x/S.x,Z.y-gl_FragCoord.y/S.y);
 float u=(p.x-Z.x*.5)/X+.5;u=.095+.845*(1.-abs(mod((u-.095)/.845,2.)-1.));
 float r=R+.035*sin(p.x*.006)+.02*sin(p.x*.017);r=abs(mod(r+1.,2.)-1.);
 vec3 a=at(u,r);float m=dot(a,vec3(.35,.5,.15)),h=fract(sin(floor(p.x*1.25)*12.9898)*4375.85),v=clamp(m*1.5*(.55+.9*h),0.,1.);
 float l=exp(-pow((p.y-L)/F,2.)),e=pow(abs(p.x/Z.x-.5)*2.,2.),q=Q*(mix(.2,1.,l)+(Z.x>760.?.15*e:0.));
 float hi=v*v*.27*q,lo=(1.-v)*.17*q;gl_FragColor=vec4(a/max(m,.25)*.52*hi,hi*.55+lo);}`;
const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(pr,h)}
g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(pr));return}g.useProgram(pr);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
const u={};'Z S N K R X L F Q'.split(' ').forEach(n=>u[n]=g.getUniformLocation(pr,n));
const im=new Image,src=(document.currentScript||{src:''}).src.replace(/inner\.js.*/,'')+'a/plates.webp';
new Promise(r=>document.readyState=='complete'?r():addEventListener('load',r)).then(()=>{im.src=src;return im.decode()}).then(()=>{const W=im.naturalWidth;
 g.bindTexture(g.TEXTURE_2D,g.createTexture());[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(([a,b])=>g.texParameteri(g.TEXTURE_2D,a,b));g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);
 let w=0,h=0,d=1,rq=0;
 const H=E.map(e=>{const i=document.createElement('i'),v=document.createElement('canvas'),o=ON.find(o=>e.matches(o[0]));i.className='tz';i.setAttribute('aria-hidden','true');i.append(v);e.prepend(i);e.classList.add('tzz');return{e,i,v,x:v.getContext('2d'),k:dep(e),q:o.slice(1),own:e.matches('.it,.dh')}});
 // the first screen of a page: the threads come out of the goods that stand there
 const own=()=>{const s=H.find(s=>s.own);if(!s)return;const q=document.createElement('canvas');q.width=W;q.height=PH;const x=q.getContext('2d'),sx=Math.max(w,W*1.12);x.drawImage(im,0,s.k*PH,W,PH,0,0,W,PH);let n=0;
  s.e.querySelectorAll('.g.f>img:not(.rf)').forEach(i=>{const r=i.getBoundingClientRect();if(!i.complete||!i.naturalWidth||!r.width)return;n++;x.globalAlpha=.55;const a=((r.left+r.width/2-w/2)/sx+.5)*W,k=r.width/sx*W;x.drawImage(i,i.naturalWidth*.03,i.naturalHeight*.3,i.naturalWidth*.94,i.naturalHeight*.62,a-k*.47,0,k*.94,PH)});
  if(n){g.texSubImage2D(g.TEXTURE_2D,0,0,OWN*PH,g.RGB,g.UNSIGNED_BYTE,q);s.k=OWN}};
 const size=()=>{w=R.clientWidth;h=innerHeight;d=Math.min(2,devicePixelRatio||1);H.forEach(s=>{const b=s.v.clientHeight;s.v.width=Math.round(w*d);s.v.height=Math.max(1,Math.round(b/4));s.b=b;const o=s.e.getBoundingClientRect(),i=[...s.e.querySelectorAll('.g.f>img:not(.rf)')].find(i=>i.offsetParent),q=i&&i.getBoundingClientRect();s.l=q?q.top-o.top+q.height*.55:o.height/2});
  const m=Math.max(...H.map(s=>s.v.height));c.width=Math.round(w*d);c.height=m};
 const draw=()=>{rq=0;for(const s of H){const o=s.e.getBoundingClientRect();if(o.bottom<0||o.top>h||!s.b)continue;const y=s.v.getBoundingClientRect().top-o.top,k=s.v.height;
  g.viewport(0,0,c.width,k);g.uniform2f(u.Z,w,s.b);g.uniform2f(u.S,d,k/s.b);g.uniform1f(u.N,N);g.uniform1f(u.X,Math.max(w,W*1.12));g.uniform1f(u.K,s.k);
  g.uniform1f(u.R,calm?.3:s.own?.25+scrollY/900:.04+(h-o.top)/(o.height+h)*1.5);g.uniform1f(u.L,s.l-y);g.uniform1f(u.F,w>760?300:200);g.uniform1f(u.Q,s.q[w>760?0:1]);
  g.disable(g.BLEND);g.drawArrays(g.TRIANGLES,0,3);s.x.globalCompositeOperation='copy';s.x.drawImage(c,0,c.height-k,c.width,k,0,0,c.width,k)}};
 const ask=()=>{if(!rq)rq=requestAnimationFrame(draw)};let tm;const re=()=>{clearTimeout(tm);tm=setTimeout(()=>{size();own();ask()},80)};
 R.classList.add('tzn');size();own();draw();const io=new IntersectionObserver(L=>L.forEach(e=>e.target.classList.toggle('tzv',e.isIntersecting)),{rootMargin:'40px 0px'});E.forEach(e=>io.observe(e));
 addEventListener('scroll',ask,{passive:true});addEventListener('resize',re);new ResizeObserver(re).observe(document.querySelector('main'));document.addEventListener('visibilitychange',ask);
}).catch(e=>console.warn(e))})();
