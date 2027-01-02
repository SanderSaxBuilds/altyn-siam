/* the black and gold ikat of the home page, its diamonds open out from every pack and meet each other. One lamp: On a computer the lamp is in your hand, on a phone it crosses the page while you scroll. The gold thread shines near it, and every pack throws a long shadow away from it */
(()=>{'use strict';const X=document.querySelector('.qw-x'),P=X?[...X.querySelectorAll('.qs')]:[];if(!P.length)return;
/* one small helper for the living grounds: a canvas, a shader, pictures, soft places for words */
const GL=(fs,names,tex)=>{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return null;c.setAttribute('aria-hidden','true');
const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,fs]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))console.warn(g.getShaderInfoLog(h));g.attachShader(pr,h)}
g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');g.linkProgram(pr);g.useProgram(pr);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const u={};names.split(' ').forEach(n=>u[n]=g.getUniformLocation(pr,n));tex.forEach((n,i)=>g.uniform1i(g.getUniformLocation(pr,n),i));
const put=(i,d,w,h,o={})=>{g.activeTexture(g.TEXTURE0+i);if(!put[i]){put[i]=g.createTexture();g.bindTexture(g.TEXTURE_2D,put[i])}else g.bindTexture(g.TEXTURE_2D,put[i]);if(w)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,d);else g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,d);
 const r=o.tile?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,r);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,r);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(o.mip){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)};
return{c,g,u,put,draw:()=>g.drawArrays(g.TRIANGLES,0,3)}};
const PIC=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});

const still=matchMedia('(prefers-reduced-motion:reduce)').matches,hand=matchMedia('(hover:hover) and (pointer:fine)').matches,I='i/';
const R=GL(`precision highp float;uniform sampler2D Q;uniform vec2 Z,L,C[7];uniform float D,O,H,T,U,N;
float h1(float n){return fract(sin(mod(n,1013.)*12.9898)*43758.5453);}
float in1(float c,float a,float z,float w){return clamp((c-a)/w+.5,0.,1.)*clamp((z-c)/w+.5,0.,1.);}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y*D-gl_FragCoord.y)/D;p.y+=O;float q=texture2D(Q,vec2(p.x/Z.x,p.y/H)).a;
 // one thread has one colour across its width, each was dyed a little higher or lower, that is the ikat edge
 float tw=(D<1.4?2.:3.)/D,th=floor(p.x/tw),x=(th+.5)*tw,dye=(h1(th)-.5)*15.+(h1(floor(th/5.)+71.)-.5)*13.+(h1(floor(th/17.)+9.)-.5)*9.;
 float d=1e5;for(int i=0;i<7;i++)if(float(i)<N){vec2 v=vec2(x,p.y+dye)-C[i];d=min(d,(abs(v.x)/.80+abs(v.y))/U);}
 float n=d*3.1-T*.018,c=fract(n),e=3.1/U/D;
 vec3 k=vec3(.041,.049,.049),m=vec3(.110,.080,.036),b=vec3(.205,.140,.052),l=vec3(.66,.49,.235),col=k;
 col=mix(col,m,in1(c,-.5,.30,e));col=mix(col,b,in1(c,.36,.52,e));float gold=in1(c,.52,.545,e);col=mix(col,l,gold);col=mix(col,mix(k,m,.6),in1(c,.60,.80,e));
 float far=mix(.34,1.,exp(-d*d*.42)),lamp=exp(-length(p-L)/(Z.x>999.?420.:260.));
 col=mix(k,col,min(1.15,far*(.74+.6*lamp)));col=mix(col,k,q*.86);
 gl_FragColor=vec4(col,1.);}`,'Z L D O H T U N C',['Q']);
let W=innerWidth,V=innerHeight,x=W*.16,y=V*.05,tx=x,ty=y,run=0,own=0,top=0,ready=0,ch=0,d=1,t=0,tz=0,see=1;const c=R&&R.c;if(c)c.className='wl';
let slow=0,lt=0,ln=0,ls=0;const words=()=>{const q=document.createElement('canvas'),k=q.getContext('2d',{willReadFrequently:true}),H=X.offsetHeight,b=X.getBoundingClientRect(),s=8;q.width=Math.ceil(W/s);q.height=Math.ceil(H/s);k.shadowColor='#000';k.shadowBlur=7;k.shadowOffsetX=9999;k.fillStyle='#000';k.globalAlpha=.5;X.querySelectorAll('.qs,.qw-c').forEach(e=>{const r=e.getBoundingClientRect();if(r.width)k.fillRect((r.left-b.left-14)/s-9999,(r.top-b.top-14)/s,(r.width+28)/s,(r.height+28)/s)});k.globalAlpha=1;
 X.querySelectorAll('.qw-n h2,.qw-n p,.qw-g h2,.qw-v h3,.qw-t,.qw-mt h2,.qw-mt p,.qw-e b,.qw-e span,.qw-h h1,.qw-h p').forEach(e=>{const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect();if(r.width)for(let i=0;i<3;i++)k.fillRect((r.left-b.left-20)/s-9999,(r.top-b.top-12)/s,(r.width+40)/s,(r.height+24)/s)});
 R.put(0,new Uint8Array(k.getImageData(0,0,q.width,q.height).data.buffer),q.width,q.height);R.g.uniform1f(R.u.H,H);const C=new Float32Array(14);P.slice(0,7).forEach((e,i)=>{const r=e.getBoundingClientRect();C[i*2]=r.left-b.left+r.width/2;C[i*2+1]=r.top-b.top+r.height*.52});R.g.uniform2fv(R.u.C,C);R.g.uniform1f(R.u.N,P.length);R.g.uniform1f(R.u.U,W>=1000?Math.min(430,W*.25):Math.min(330,W*.62))};
const size=()=>{W=X.clientWidth;V=innerHeight;if(!ready)return;const big=W>=1000;d=Math.min(big?1.25:1.5,devicePixelRatio||1);ch=Math.min(X.offsetHeight,Math.round(V*(big?1.5:1.9)));c.width=Math.round(W*d);c.height=Math.round(ch*d);c.style.height=ch+'px';words()};
const put=()=>{const b=X.getBoundingClientRect();
 if(ready){const u=R.u,g=R.g,sy=-b.top,max=X.offsetHeight-ch;if(sy<top||sy+V>top+ch)top=Math.max(0,Math.min(max,Math.round(sy-(ch-V)/2)));c.style.transform=`translateY(${top}px)`;
  g.viewport(0,0,c.width,c.height);g.uniform2f(u.Z,W,ch);g.uniform2f(u.L,x-b.left,y-b.top);g.uniform1f(u.D,d);g.uniform1f(u.O,top);g.uniform1f(u.T,t);R.draw()}
 for(const p of P){const r=p.getBoundingClientRect();if(r.bottom<-400||r.top>V+400)continue;const dx=r.left+r.width/2-x,dy=r.bottom-y,far=Math.hypot(dx,dy)/Math.hypot(W,V),q=Math.max(-1.75,Math.min(1.75,dx/(W*.16+Math.abs(dy)*.42))),k=Math.sign(q||1)*Math.max(.55,Math.abs(q));p.style.setProperty('--a',(Math.atan(k)*57.3).toFixed(2));p.style.setProperty('--l',Math.min(1.05,.62+far*.5).toFixed(3))}};
const go=n=>{run=0;if(n-lt<400&&n>lt){ls+=n-lt>34?1:0;if(++ln===20){if(ls>10)slow=1;ln=ls=0}}lt=n;x+=(tx-x)*.14;y+=(ty-y)*.14;put();if(Math.abs(tx-x)+Math.abs(ty-y)>.6)ask()},ask=()=>{if(!run)run=requestAnimationFrame(go)};
const walk=()=>{if(!own&&!still){const m=Math.max(1,document.documentElement.scrollHeight-V),u=Math.min(1,Math.max(0,scrollY/m));tx=W*(.5-.40*Math.cos(u*6.283*1.5));ty=V*(.17+.13*Math.sin(u*9))}ask()};
addEventListener('scroll',walk,{passive:true});let wz=0;new ResizeObserver(()=>{clearTimeout(wz);wz=setTimeout(()=>{size();walk()},60)}).observe(X);
if(hand&&!still)addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;own=1;tx=e.clientX;ty=e.clientY;ask()},{passive:true});
X.lamp=(a,b)=>{own=1;x=tx=a;y=ty=b;put()};walk();put();
if(R){X.prepend(c);ready=1;size();put();requestAnimationFrame(()=>c.classList.add('on'));(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{words();put()});
// the dye moves outward slowly, twenty pictures a second are enough for it
if(!still){let o=0;const f=n=>{requestAnimationFrame(f);if(document.hidden||n-o<48||run||slow)return;t+=Math.min(.1,(n-o)/1000);o=n;const a=performance.now();put();if(performance.now()-a>30&&++ls>12)slow=1};requestAnimationFrame(f)}}})();
(()=>{const C=[...document.querySelectorAll('.qw-c')];if(!C.length)return;
/* the category that is on screen is marked in the bar */
const T=[...document.querySelectorAll('.qw-k a')],S=T.map(a=>document.getElementById(a.hash.slice(1)));let w=0;const mark=()=>{w=0;let k=0;S.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});T.forEach((a,i)=>{if(i===k){if(!a.hasAttribute('aria-current')){a.setAttribute('aria-current','true');const n=a.parentElement;n.scrollLeft=a.offsetLeft-(n.clientWidth-a.offsetWidth)/2}}else a.removeAttribute('aria-current')})};
addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(mark)},{passive:true});mark();
const d=document.querySelector('.qw-d');if(!d||!d.showModal)return;const b=d.querySelector('.qw-b'),p=d.querySelector('p'),a=d.querySelector('a'),l=d.querySelector('.dl');
C.forEach(c=>c.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();b.replaceChildren(c.querySelector('svg').cloneNode(true));p.textContent=c.dataset.n;a.href=c.href;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()});
l.addEventListener('click',()=>{const s=b.querySelector('svg'),n=+s.getAttribute('viewBox').split(' ')[2],k=Math.ceil(1200/n),c=document.createElement('canvas');c.width=c.height=n*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#000';x.scale(k,k);x.fill(new Path2D(s.querySelector('path').getAttribute('d')));c.toBlob(f=>{const u=URL.createObjectURL(f),t=document.createElement('a');t.href=u;t.download='ALLEX '+p.textContent.replace(/[^\wа-яё]+/gi,' ').trim()+'.png';t.click();setTimeout(()=>URL.revokeObjectURL(u),5000)})})
})()
