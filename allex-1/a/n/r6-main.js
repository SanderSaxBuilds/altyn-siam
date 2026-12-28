/* round 6, inside pages: the satin under the Форте pack, plants that open, the course counter */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,A=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'')||'a/n/';
/* satin: real folds with a slow light, drawn at the size of the screen and only inside its own part */
const VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;u.y=1.-u.y;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D M,N;uniform vec2 R,O;uniform float t,W;uniform vec3 c0,c1,c2,c3;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=(u*R+O)/vec2(W,W*2.);float m=.5+.5*sin(t*.42+q.y*5.+sin(q.x*3.+t*.17)*1.2);m=m*m*(3.-2.*m);
vec3 a=mix(texture2D(M,q).rgb,texture2D(N,q).rgb,m);vec2 g=a.xy*2.-1.;vec3 n=normalize(vec3(g,sqrt(max(.02,1.-dot(g,g)))));
vec2 s=u*2.-1.;s.x*=R.x/R.y;vec3 V=normalize(vec3(-s*.22,1.)),L=normalize(vec3(-.62+.34*sin(t*.23)-s.x*.35,-.55+.16*cos(t*.19)-s.y*.35,.62)),K=normalize(vec3(.8-s.x*.3,.35-s.y*.3,.42));
vec3 T=normalize(vec3(.86,.5,0.)-n*dot(vec3(.86,.5,0.),n));vec3 h=normalize(L+V),k=normalize(K+V);
float d=max(0.,dot(n,L)),nh=max(0.,dot(n,h)),th=dot(T,h),an=pow(max(0.,1.-th*th),34.)*smoothstep(0.,.5,d),sp=pow(nh,46.),e=pow(max(0.,dot(n,k)),22.);
float cav=smoothstep(.12,.72,a.z);vec3 c=mix(c0,c1,cav*(.16+.90*d*d));c+=c2*(an*.30+sp*.34)*cav;c+=c3*e*e*.16*cav;
c*=1.-.16*dot(u-.5,u-.5)*2.;c+=(hs(gl_FragCoord.xy+fract(t))-.5)*.022;gl_FragColor=vec4(c,1.);}`;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const satin=box=>{const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
const im=new Image();im.onload=()=>{const w=im.width/6-32,h=im.height-32,k=document.createElement('canvas');k.width=im.width;k.height=im.height;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const D=x.getImageData(0,0,im.width,im.height).data;
const pr=gl.createProgram();for(const[ty,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return}gl.attachShader(pr,o)}gl.linkProgram(pr);gl.useProgram(pr);const U=n=>gl.getUniformLocation(pr,n);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
for(let s=0;s<2;s++){const B=new Uint8Array(w*h*3);for(let y=0,i=0;y<h;y++)for(let X=0;X<w;X++)for(let p=0;p<3;p++)B[i++]=D[((y+16)*im.width+X+16+(s*3+p)*(w+32))*4];gl.activeTexture(gl.TEXTURE0+s);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,w,h,0,gl.RGB,gl.UNSIGNED_BYTE,B);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
gl.uniform1i(U('N'),1);(box.dataset.c||'#03051A #18206E #8EA2F2 #E8A94A').split(' ').forEach((v,i)=>gl.uniform3fv(U('c'+i),hex(v)));
let on=0,r=0,last=0,T0=+box.dataset.t||0;const R=U('R'),O=U('O'),t=U('t'),Wd=U('W');
const draw=n=>{const b=c.getBoundingClientRect(),pb=box.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,1.5)*(b.width>1000?.7:1),cw=Math.round(b.width*q),ch=Math.round(b.height*q);if(!cw)return;if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;gl.viewport(0,0,cw,ch)}gl.uniform2f(R,b.width,b.height);gl.uniform2f(O,0,b.top-pb.top);gl.uniform1f(Wd,b.width<700?640:Math.max(980,b.width*.62));gl.uniform1f(t,T0+n/1000);gl.drawArrays(gl.TRIANGLES,0,3)};
const go=n=>{r=0;if(!on)return;if(n-last>30){last=n;draw(n)}r=requestAnimationFrame(go)};
box.append(c);box.classList.add('live');draw(0);if(still){addEventListener('scroll',()=>draw(0),{passive:true});addEventListener('resize',()=>draw(0));return}
new IntersectionObserver(E=>{on=E[0].isIntersecting;if(on&&!r)r=requestAnimationFrame(go)}).observe(box)};im.src=A+'satin.webp'};
document.querySelectorAll('.r6m-satin').forEach(satin);
})();
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* a plant opens under its own button: nothing above it moves, the page stays where it is */
document.querySelectorAll('.r6m-d').forEach(d=>{const s=d.querySelector('summary'),b=d.querySelector('.r6m-b');let a=null,open=d.open;
const run=to=>{open=to;const from=d.open?b.offsetHeight:0;if(to){d.open=true;d.classList.remove('shut')}else d.classList.add('shut');const end=to?b.scrollHeight:0;if(a)a.cancel();
if(still){if(!to)d.open=false;d.classList.remove('shut');return}
a=b.animate([{height:from+'px',opacity:to?.2:1},{height:end+'px',opacity:to?1:.2}],{duration:Math.min(620,300+Math.abs(end-from)*.35),easing:'cubic-bezier(.3,.85,.25,1)'});a.onfinish=()=>{a=null;if(!open)d.open=false;d.classList.remove('shut')}};
s.addEventListener('click',e=>{if(e.target.closest('a'))return;e.preventDefault();run(!open)});
d.addEventListener('toggle',()=>{if(!a)open=d.open});
const x=d.querySelector('.r6m-x');if(x)x.addEventListener('click',()=>{const h=(document.querySelector('.top')||{}).offsetHeight||0,p=(document.querySelector('#pbar')||{}).offsetHeight||0,y=s.getBoundingClientRect().top-h-p-14;if(y<0)scrollBy({top:y,behavior:still?'auto':'smooth'});run(false);s.focus({preventScroll:true})})});
document.querySelectorAll('.r6m-kurs').forEach(k=>k.addEventListener('click',e=>{const b=e.target.closest('button[data-n]');if(!b)return;k.dataset.n=b.dataset.n;k.querySelectorAll('button[data-n]').forEach(x=>x.setAttribute('aria-pressed',x===b));k.querySelectorAll('.r6m-ten li:nth-child(n+6) span').forEach((x,i)=>x.textContent=b.dataset.n==='2'?i+1:i+6);k.querySelectorAll('[data-v]').forEach(p=>p.hidden=p.dataset.v!==b.dataset.n)}));
})();

// phones get the tall poster from the page itself, wide screens the wide one
if(matchMedia('(min-width:740px)').matches)document.querySelectorAll('video[data-s*="/r6-"]').forEach(v=>v.poster=v.poster.replace('-m.webp','.webp'));
