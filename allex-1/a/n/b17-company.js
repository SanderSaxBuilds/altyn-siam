try{/* round 17: a film that stands still while it is on the screen is started again */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;document.querySelectorAll('video[loop]').forEach(v=>{let t=0;const again=()=>{clearTimeout(t);t=setTimeout(()=>{if(v.paused&&v.dataset.near&&!document.hidden){const p=v.play();p&&p.catch(()=>{})}},40)};v.addEventListener('pause',again);v.addEventListener('ended',again)})})();

}catch(e){console.error(e)}
try{/* ALLEX grounds, 28.12.2026: flat drawings from the packs, moved only by transform and dash, asleep off screen */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=(s,r=document)=>[...r.querySelectorAll(s)],R2=n=>+n.toFixed(1);
const svg=(b,h)=>`<svg viewBox="${b}" aria-hidden="true" focusable="false">${h}</svg>`;
const rays=(n,r0,r1,w,alt=1)=>{let d='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,h=w/2,q=i%2?r0+(r1-r0)*alt:r1,p=(r,t)=>R2(Math.cos(t)*r)+' '+R2(Math.sin(t)*r);d+=`M${p(r0,a-h)}L${p(q,a)}L${p(r0,a+h)}Z`}return d};
const star=(x,y,s)=>`M${R2(x)} ${R2(y-s)}Q${R2(x)} ${R2(y)} ${R2(x+s)} ${R2(y)}Q${R2(x)} ${R2(y)} ${R2(x)} ${R2(y+s)}Q${R2(x)} ${R2(y)} ${R2(x-s)} ${R2(y)}Q${R2(x)} ${R2(y)} ${R2(x)} ${R2(y-s)}Z`;
const F=()=>'<div class="sun"></div><div class="swp"></div>';
const P=()=>'';
const K=()=>{let g='';const q=1.17,n=17;for(let k=0;k<n;k++){const r=60*Math.pow(q,k);let d='';for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,x=r*(1+.055*Math.sin(5*a)+.03*Math.sin(3*a+1.1));d+=(i?'L':'M')+R2(Math.cos(a)*x)+' '+R2(Math.sin(a)*x)}g+=`<path d="${d}Z" stroke-width="${R2(r*.017)}"/>`}
 return svg('-600 -600 1200 1200',`<g class="kw" fill="none" stroke="#8F86FF">${g}</g>`)};
const make={f:F,p:P,k:K,i:()=>'<div class="cr c1"></div><div class="cr c2"></div>',s:()=>'<div class="sx fe"></div><div class="sx ma"></div>'};
const place=w=>{const k=w.dataset.k,a=w.closest('section'),t=a&&a.querySelector('.pk img,.h-stage img');if(!t||!w._g)return;const r=t.getBoundingClientRect(),o=w.getBoundingClientRect();if(!r.width||!o.width)return;
 const m=Math.max(r.width,r.height);w.style.setProperty('--gx',Math.round(r.left-o.left+r.width/2)+'px');w.style.setProperty('--gy',Math.round(r.top-o.top+r.height*(k==='p'?.5:.48))+'px');w.style.setProperty('--gs',Math.round(m)+'px')};
const W=$$('.n-w[data-k]').filter(w=>make[w.dataset.k]);
const near=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;const w=e.target;near.unobserve(w);const g=document.createElement('div');g.className='g2';g.innerHTML=make[w.dataset.k]();w.append(g);w._g=1;place(w)}),{rootMargin:'600px 0px'});
const live=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('go2',e.isIntersecting&&!still)));
W.forEach(w=>{w.classList.add('r2');near.observe(w);live.observe(w);const t=w.closest('section')&&w.closest('section').querySelector('.pk img,.h-stage img');if(t&&'ResizeObserver'in window)new ResizeObserver(()=>place(w)).observe(t)});
addEventListener('resize',()=>W.forEach(place));addEventListener('load',()=>W.forEach(place));
/* one felt, four cases: only the chosen horn stays lit */
$$('[data-one]').forEach(s=>{const B=$$('.on-b',s),T=$$('.on-t',s),go=i=>{B.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));T.forEach((t,j)=>t.hidden=i!==j);s.dataset.one=i};B.forEach((b,i)=>b.addEventListener('click',()=>go(i)));go(+s.dataset.one)});
/* capsules that leave the row day by day */
$$('[data-row]').forEach(s=>{const C=$$('.ro-c>*',s),A=$$('[data-per]',s),J=$$('[data-jar]',s),n=s.querySelector('.ro-n'),w=s.querySelector('.ro-w');let per=1,jar=1;
 const pl=d=>d%10===1&&d%100!==11?'день':d%10>1&&d%10<5&&(d%100<10||d%100>20)?'дня':'дней',go=()=>{const d=Math.floor(C.length*jar/per);n.textContent=d;w.textContent=pl(d);C.forEach((c,i)=>c.classList.toggle('off',i%per!==0&&false));s.dataset.p=per;A.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.per===per));J.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.jar===jar))};
 A.forEach(b=>b.addEventListener('click',()=>{per=+b.dataset.per;go()}));J.forEach(b=>b.addEventListener('click',()=>{jar=+b.dataset.jar;go()}));go()});
/* the page takes the colour of the chosen box */
$$('.pg-shipastaya-rezina [data-sw],.pg-shipastaya-rezina[data-sw]').forEach(s=>{const f=()=>{document.body.dataset.box=s.dataset.v||''};new MutationObserver(f).observe(s,{attributes:true,attributeFilter:['data-v']});f()});
})();

}catch(e){console.error(e)}
try{/* ALLEX round 3, 28.12.2026: light runs through the engraved vessels, the rubber moves, everything sleeps off screen */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=(s,r=document)=>[...r.querySelectorAll(s)],me=document.currentScript&&document.currentScript.src||'',A=me.replace(/[^/]*$/,'')||'a/n/';
/* the rubber under the boxes */
$$('.sp-v video,.bg-v video,.tv video').forEach(v=>{if(still)return;const io=new IntersectionObserver(E=>{if(E[0].isIntersecting){if(!v.src)v.src=v.dataset.s+(innerWidth<740?'-m.mp4':'.mp4');const p=v.play();if(p)p.catch(()=>{})}else if(v.src)v.pause()});io.observe(v)});
})();

}catch(e){console.error(e)}
try{/* ALLEX round 4, 28.12.2026: the vessels are real lines, they pull back into the root and grow out again */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,me=document.currentScript&&document.currentScript.src||'',A=me.replace(/[^/]*$/,'')||'a/n/';
const PV='precision highp float;attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;u.y=1.-u.y;gl_Position=vec4(p,0.,1.);}';
const PF='precision highp float;varying vec2 u;uniform sampler2D T;uniform vec2 S,O;void main(){gl_FragColor=vec4(texture2D(T,O+u*S).rgb*.92,1.);}';
/* a: x y on the plate, side, half width · b: distance from the root, length of this root's longest branch, root phase, normal angle */
const VV=`precision highp float;attribute vec4 a,b;uniform vec2 S,O,D;uniform float t,h,z,q;varying float s,k,w,n,e,g;varying vec2 c;
float ext(float x){return x<.30?1.:x<.44?1.-.80*smoothstep(.30,.44,x):x<.50?.20:.20+.80*smoothstep(.50,1.,x);}
void main(){float x=fract(t/13.+b.z*.32),R=q>0.?1.2:ext(x)*smoothstep(b.z*1.6,b.z*1.6+3.4,t);R*=b.y+60.;
s=b.x;e=R-s;float tp=clamp(e/70.,0.,1.);k=a.z;w=a.w*pow(tp,.55)*(1.+.10*sin(s*.05-t*2.2));
vec2 v=a.xy;float m=smoothstep(8.,190.,s);v+=m*vec2(sin(v.y*.013+t*.62)+.6*sin(v.x*.021-t*.9),cos(v.x*.012-t*.55)+.6*sin(v.y*.019+t*.8))*5.5;
n=sin(b.w)*a.z;float hw=w+h*(6.+w*1.6);v+=vec2(cos(b.w),sin(b.w))*a.z*(tp>0.?hw+.6:0.);g=(R/(b.y+60.));c=v/D;
vec2 r=(c-O)/S;gl_Position=vec4(r.x*2.-1.,1.-r.y*2.,0.,1.);}`;
const VF=`precision highp float;varying float s,k,w,n,e,g;varying vec2 c;uniform sampler2D M;uniform float t,h,z,hm;
void main(){if(e<=0.)discard;float hid=hm>0.?texture2D(M,c).r:0.;if(hid>.45)discard;
float run=exp(-pow((fract(s*.0022-t*.16)-.5)*7.,2.))*.55,tip=exp(-e*.018);
if(h>.5){float f=exp(-k*k*5.);gl_FragColor=vec4(vec3(1.,.40,.16)*f*(tip*.34+run*.13),0.);return;}
float d=(1.-abs(k))*(w+.6),line=1.-smoothstep(1.5,2.5,d);line=max(line,1.-smoothstep(2.2,4.2,w));line=max(line,1.-smoothstep(3.,7.,e));
float side=n*sign(1.),hl=smoothstep(.05,.35,side)*(1.-smoothstep(.22,.42,abs(fract((s+(1.-g)*160.)/7.)-.5)))*step(4.,w)*.8;
float a=max(line,hl);vec3 br=mix(vec3(.55,.40,.24),vec3(.80,.62,.38),clamp(-n*.5+.35,0.,1.));br=mix(br,vec3(1.,.66,.36),clamp(tip*.85+run*.8,0.,1.));
float al=clamp((w+.6-abs(k)*(w+.6))*1.3,0.,1.);vec3 bg=vec3(.13,.036,.040);gl_FragColor=vec4(mix(bg,br,a)*al*mix(.8,1.,a),al*mix(.8,1.,a));}`;
const wall=async(box,o,fit)=>{const c=document.createElement('canvas');c.className='vn';box.append(c);const gl=c.getContext('webgl',{alpha:false,antialias:true,powerPreference:'low-power'});if(!gl){c.remove();return}
 const pr=(v,f)=>{const p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error('link',gl.getProgramInfoLog(p));return p};
 const P=pr(PV,PF),V=pr(VV,VF),pic=(i,s)=>new Promise(r=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);r()};m.onerror=r;m.src=A+s});
 const[buf]=await Promise.all([fetch(A+o.n+'.bin?v=46').then(r=>r.arrayBuffer()),pic(0,o.p),o.m&&pic(1,o.m)]);
 const H=new Uint16Array(buf,0,4),[N,R,W0,H0]=H,mx=new Uint16Array(buf,8,R),cn=new Uint16Array(buf,8+R*2,N),q=new Uint16Array(buf,8+R*2+N*2),X=[],I=[];let at=0,vi=0;
 for(let i=0;i<N;i++){const m=cn[i]&1023,r=cn[i]>>10,g=j=>{j=(at+Math.max(0,Math.min(m-1,j)))*4;return[(q[j]-4000)/8,(q[j+1]-4000)/8,q[j+2]/128,q[j+3]/8]};let K=[];
  for(let j=0;j<m-1;j++)for(let u=0;u<3;u++){const a=g(j-1),b=g(j),c=g(j+1),d=g(j+2),f=u/3;K.push(b.map((_,z)=>z>1?b[z]+(c[z]-b[z])*f:.5*(2*b[z]+(c[z]-a[z])*f+(2*a[z]-5*b[z]+4*c[z]-d[z])*f*f+(3*b[z]-a[z]-3*c[z]+d[z])*f*f*f)))}K.push(g(m-1));
  K.forEach((p,j)=>{const a=K[Math.max(0,j-1)],b=K[Math.min(K.length-1,j+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2;for(const s of[1,-1])X.push(p[0],p[1],s,p[2],p[3],mx[r],(r*.618034)%1,an);if(j)I.push(vi-2,vi-1,vi,vi-1,vi+1,vi);vi+=2});at+=m}
 const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(X),gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);if(vi>65535)console.error('too many points');
 const U=(p,n)=>gl.getUniformLocation(p,n);let on=0,raf=0,t0=0,acc=0,F;gl.enable(gl.BLEND);
 const draw=()=>{if(!F)return;const S=[c.cw/F.w,c.ch/F.h],O=[-F.x/F.w,-F.y/F.h];gl.useProgram(P);gl.disable(gl.BLEND);gl.bindBuffer(gl.ARRAY_BUFFER,quad);let l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.uniform2f(U(P,'S'),...S);gl.uniform2f(U(P,'O'),...O);gl.uniform1i(U(P,'T'),0);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.useProgram(V);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindBuffer(gl.ARRAY_BUFFER,vb);for(const[n,o]of[['a',0],['b',16]]){l=gl.getAttribLocation(V,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,32,o)}
  gl.uniform2f(U(V,'S'),...S);gl.uniform2f(U(V,'O'),...O);gl.uniform2f(U(V,'D'),W0,H0);gl.uniform1f(U(V,'t'),acc);gl.uniform1f(U(V,'q'),still?1:0);gl.uniform1i(U(V,'M'),1);gl.uniform1f(U(V,'hm'),o.m?1:0);
  for(const h of[1,0]){gl.uniform1f(U(V,'h'),h);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)}};
 const size=()=>{const r=box.getBoundingClientRect();if(!r.width)return;const D=Math.min(devicePixelRatio||1,2);c.cw=r.width;c.ch=r.height;c.width=Math.round(r.width*D);c.height=Math.round(r.height*D);gl.viewport(0,0,c.width,c.height);F=fit(r.width,r.height,W0/H0);if(F.put)F.put(F);if(!on||still)draw()};
 const tick=n=>{if(!on)return;if(n-t0>24){acc+=Math.min((n-t0)/1000,.1);t0=n;draw()}raf=requestAnimationFrame(tick)};
 size();draw();c.classList.add('on');new ResizeObserver(size).observe(box);new IntersectionObserver(E=>{on=E[0].isIntersecting?1:0;cancelAnimationFrame(raf);if(on&&!still){t0=performance.now();raf=requestAnimationFrame(tick)}}).observe(box)};
const cover=(ax,ay,tx,ty,z,put)=>(W,H,q)=>{const w=Math.max(W,H*q)*z,h=w/q,x=Math.min(0,Math.max(W-w,W*tx-w*ax)),y=Math.min(0,Math.max(H-h,H*ty-h*ay));return{w,h,x,y,put}};
document.querySelectorAll('.n-w[data-k=p]').forEach(b=>{const s=b.closest('section'),tab=s.querySelector('.q-tab');const near=new IntersectionObserver(E=>{if(!E[0].isIntersecting)return;near.disconnect();const tall=b.clientWidth<b.clientHeight*1.15,put=(kx,ky,kw)=>f=>{tab.style.left=f.x+f.w*kx+'px';tab.style.top=f.y+f.h*ky+'px';tab.style.width=f.w*kw+'px'};
 if(tab)tall?wall(b,{n:'tt',p:'tt-p.webp'},cover(.5,.6643,.5,.74,1,put(.5,.6643,.545))):wall(b,{n:'tw',p:'tw-p.webp'},cover(.7148,.5,.72,.5,1,put(.7148,.5,.345)));
 else tall?wall(b,{n:'pt',p:'pt-p.webp',m:'pt-m.webp'},cover(.7,.24,.72,.34,1.02)):wall(b,{n:'pw',p:'pw-p.webp',m:'pw-m.webp'},cover(.0895,.46,.07,.46,1))},{rootMargin:'700px 0px'});near.observe(b)});
})();

}catch(e){console.error(e)}
try{// Double impact burns. A small heat field rises off the arms of the X behind the two packs: cold while the boxes fly, a blast at the hit, then steady flames while the block is on screen.
const Fire=(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)'),N={hit(){},cool(){},still(){}},q=document.createElement('canvas'),g=q.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!g)return N;
const NZ=`precision highp float;varying vec2 v;uniform float T,A,P,B;uniform vec2 H;uniform sampler2D a,m;
float h(vec2 p){p=mod(p,289.);return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+19.)*.15;}`,
STEP=NZ+`void main(){vec2 u=vec2(v.x*A,v.y),d=u-vec2(H.x*A,H.y);float r=length(d),s=.030;
vec2 w=vec2((n(u*7.+vec2(3.,-T*2.1))-.5)*.62+(n(u*17.+vec2(9.,-T*4.))-.5)*.42,.34+.42*n(u*5.+vec2(T*.6,-T*1.4)));w.y*=1.+B*.7;w+=d/(r+.02)*B*B*1.7*exp(-r*2.6);
vec2 o=u-w*s;float e=texture2D(a,vec2(o.x/A,o.y)).r;e-=s*mix(1.55+2.1*n(u*9.+vec2(0.,-T*2.6)),.75,min(B,1.));
float k=texture2D(m,v).r,z=fb(u*vec2(8.,6.)+vec2(T*.35,-T*1.5));e=max(e,k*smoothstep(.33,.58,z+B*.3)*P);e=max(e,k*(.13+.17*n(u*13.+vec2(0.,T*.5)))*P);
e=max(e,smoothstep(.17,.05,r+(z-.5)*.12)*step(.86,B));gl_FragColor=vec4(clamp(e,0.,1.),0.,0.,1.);}`,
SHOW=NZ+`void main(){vec2 u=vec2(v.x*A,v.y);float e=texture2D(a,v).r;e*=.60+.78*fb(u*vec2(26.,10.)+vec2(sin(T)*.3,-T*3.6));
vec3 c=vec3(smoothstep(.02,.42,e),smoothstep(.16,.92,e)*.80,smoothstep(.62,1.12,e)*.62);c.r*=.98;
vec2 d=(v-vec2(H.x,H.y*.92))*vec2(2.1,2.);float gl=exp(-dot(d,d)*2.4)*smoothstep(0.,.16,min(min(v.x,1.-v.x),min(v.y,1.-v.y)))*(.17+.05*n(vec2(T*3.,1.))+B*.5)*min(P*1.2+B,1.);
c+=vec3(.95,.30,.05)*gl;gl_FragColor=vec4(c,max(smoothstep(.03,.5,e)*.82,gl*.35));}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x},
pr=f=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'p');g.linkProgram(p);const u={};for(const n of['T','A','P','B','H','a','m'])u[n]=g.getUniformLocation(p,n);return{p,u,ok:g.getProgramParameter(p,g.LINK_STATUS)}},S1=pr(STEP),S2=pr(SHOW);if(!S1.ok||!S2.ok)return N;
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const tx=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[k,x]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,x);return t},X=[tx(),tx()],MT=tx(),fb=X.map(()=>g.createFramebuffer());
let st=null,cv,x2,w,h,cw,ch,at=[.5,.5],T=3,P=0,to=0,B=0,flip=0,raf=0,last=0,seen=new WeakMap(),em=[];
function set(s){const R=s.getBoundingClientRect(),dx=s.querySelector('.dx');if(!dx||!R.width)return 0;cv=s.querySelector('.fr');if(!cv){cv=document.createElement('canvas');cv.className='fr';cv.setAttribute('aria-hidden','true');dx.after(cv);io.observe(s)}
 cw=cv.clientWidth;ch=cv.clientHeight;const k=Math.min(.62,330/Math.max(cw,ch)),W=Math.round(cw*k),H=Math.round(ch*k);if(s===st&&W===w&&H===h)return 1;st=s;w=W;h=H;const d=Math.min(1.5,devicePixelRatio||1);cv.width=cw*d;cv.height=ch*d;x2=cv.getContext('2d');q.width=w*2;q.height=h*2;
 X.forEach((t,i)=>{g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,fb[i]);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0)});
 // the X itself is the fuel, drawn from the same outlines as the logo
 const c=document.createElement('canvas'),y=c.getContext('2d');c.width=w*2;c.height=h*2;const o=cv.getBoundingClientRect(),t=dx.style.transform;dx.style.transform='';const r=dx.getBoundingClientRect();dx.style.transform=t;y.fillStyle='#000';y.fillRect(0,0,w*2,h*2);y.setTransform(w*2/o.width,0,0,h*2/o.height,0,0);y.translate(r.left-o.left,r.top-o.top);y.scale(r.height/1000,r.height/1000);y.fillStyle='#f00';
 document.querySelectorAll('#x>path').forEach(p=>{y.save();y.transform(...p.getAttribute('transform').match(/-?[\d.]+/g).map(Number));y.fill(new Path2D(p.getAttribute('d')));y.restore()});
 y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='multiply';const gr=y.createLinearGradient(0,0,0,h*2),b=(r.top-o.top)/o.height,e=r.height/o.height;gr.addColorStop(Math.max(0,b),'#fff');gr.addColorStop(Math.min(1,b+e*.55),'#ddd');gr.addColorStop(Math.min(1,b+e),'#777');y.fillStyle=gr;y.fillRect(0,0,w*2,h*2);
 g.bindTexture(g.TEXTURE_2D,MT);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);em=[];return 1}
function pass(s,to){g.bindFramebuffer(g.FRAMEBUFFER,to);g.viewport(0,0,to?w:w*2,to?h:h*2);g.useProgram(s.p);const u=s.u;g.uniform1f(u.T,T);g.uniform1f(u.A,w/h);g.uniform1f(u.P,P);g.uniform1f(u.B,B);g.uniform2f(u.H,at[0],at[1]);g.uniform1i(u.a,0);g.uniform1i(u.m,1);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,MT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,X[flip]);g.drawArrays(g.TRIANGLES,0,3)}
const step=()=>{T+=.030;P+=(to-P)*.12;B=Math.max(0,B-.036);pass(S1,fb[1-flip]);flip=1-flip};
function show(){pass(S2,null);x2.setTransform(1,0,0,1,0,0);x2.clearRect(0,0,cv.width,cv.height);x2.imageSmoothingQuality='high';x2.drawImage(q,0,0,cv.width,cv.height);
 // embers that leave the flame and go out
 const k=cv.width/cw;if(P>.3&&em.length<(cw>500?26:15)&&Math.random()<.5)em.push({x:cw*(.14+.72*Math.random()),y:ch*(.32+.4*Math.random()),v:50+Math.random()*90,s:.8+Math.random()*1.5,l:1,p:Math.random()*6});
 x2.globalCompositeOperation='lighter';em=em.filter(e=>(e.l-=.022)>0);for(const e of em){e.y-=e.v*.033;e.x+=Math.sin(T*3+e.p)*.9;x2.fillStyle=`rgba(255,${120+110*e.l|0},${50*e.l|0},${Math.min(1,e.l*1.6)})`;x2.beginPath();x2.arc(e.x*k,e.y*k,e.s*k*(.5+e.l*.5),0,7);x2.fill()}x2.globalCompositeOperation='source-over'}
const loop=n=>{raf=0;if(!st||!seen.get(st)||document.hidden)return;raf=requestAnimationFrame(loop);if(n-last<31)return;last=n;step();show()},go=()=>{if(!raf&&!calm.matches)raf=requestAnimationFrame(loop)};
const io=new IntersectionObserver(E=>E.forEach(e=>{seen.set(e.target,e.isIntersecting);if(e.isIntersecting&&e.target===st)go()}));document.addEventListener('visibilitychange',go);
const where=(x,y)=>{const o=cv.getBoundingClientRect();at=[(x-o.left)/o.width,1-(y-o.top)/o.height]};
return{hit(s,x,y){if(!set(s))return;where(x,y);seen.set(s,true);to=.94;P=Math.max(P,.5);B=1;go()},cool(s){if(s===st){to=.12}},
 still(s,x,y){if(!set(s))return;where(x,y);to=P=.94;B=0;for(let i=0;i<60;i++)step();em=[];show()}}})();
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.body.dataset.r;
// a page with a base address (404 on any depth) keeps its own anchors
if($('base'))$$('a[href^="#"]').forEach(a=>a.href=location.pathname+location.search+a.getAttribute('href'));
// dialogs
const show=d=>{$$('dialog[open]').forEach(x=>x!==d&&x.close());d.showModal();document.documentElement.style.overflow='hidden'};
$$('dialog').forEach(d=>{d.addEventListener('close',()=>{document.documentElement.style.overflow='';if(d.id==='vid')$('#vbox').textContent=''});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})});
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{show($('#'+b.dataset.open));if(b.dataset.open==='search')find()}));
// formulas panel
const nb=$('.nb'),mg=$('#mega'),tog=o=>{nb.setAttribute('aria-expanded',o);mg.hidden=!o};nb.addEventListener('click',()=>tog(mg.hidden));
document.addEventListener('click',e=>{if(!mg.hidden&&!e.target.closest('.dd'))tog(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mg.hidden){tog(false);nb.focus()}});
// search, index is loaded on the first open
const q=$('#q'),res=$('#res');let ld;const nz=s=>s.toLowerCase().replace(/ё/g,'е');const ws=v=>nz(v.trim()).split(/\s+/).filter(Boolean).map(w=>w.length>3?w.slice(0,-1):w);
function draw(){const w=ws(q.value);res.textContent='';let L=window.QI||[];
 if(!w.length)L=L.filter(x=>x[3]==='Формула'||x[3]==='Раздел');else L=L.map(x=>{const a=nz(x[0]),b=nz(x[1]+' '+x[3]),c=nz(x[4]||'');let s=0;for(const t of w){if(a.includes(t))s+=a.startsWith(t)?4:3;else if(c.includes(t))s+=2;else if(b.includes(t))s+=1;else return 0}if(x[3]==='Формула'&&w.some(t=>a.includes(t)))s+=2;return[s,x]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).slice(0,12);
 if(!L.length){const p=document.createElement('p');p.textContent='Ничего не нашлось. Попробуй короче, например «состав» или «доставка».';res.append(p)}
 L.forEach(x=>{const a=document.createElement('a'),e=(t,s)=>{const n=document.createElement(t);n.textContent=s;a.append(n)};a.href=/^http/.test(x[2])?x[2]:R+x[2];if(/^http/.test(x[2])){a.target='_blank';a.rel='noopener'}e('b',x[0]);e('small',x[3]);e('span',x[1]);res.append(a)})}
function find(){q.focus();if(ld)return draw();ld=document.createElement('script');ld.src=R+'a/q.js';ld.onload=draw;document.head.append(ld)}q.addEventListener('input',draw);
res.addEventListener('click',e=>{if(e.target.closest('a'))$('#search').close()});
// double impact: the two boxes fly in, clash, throw sparks and settle against each other
const still=matchMedia('(prefers-reduced-motion:reduce)');
// the clash of two boxes is drawn frame by frame from one clock. A press puts the clock back to zero, so it always plays in full, also in the middle of a run
const K=.36,mixn=(a,b,q)=>a+(b-a)*q,run=(t,W,s,R=0)=>{const q=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));let e;
 if(t<K){e=q(0,K)**2.6;return[s*W*(1-e),14*(1-e),s*17*(1-e),mixn(.95,1.03,e),Math.min(1,t/.1)]}
 if(t<.4)return[0,0,0,1.03,1];
 if(t<.58){e=1-(1-q(.4,.58))**3;return[s*Math.min(46,W*.1)*e,-6*e,s*7*e,mixn(1.03,1,e),1]}
 if(R){e=q(.58,1);const w=1-Math.exp(-5.2*e)*Math.cos(e*9.5),x=s<0?9:-11,y=s<0?3:-4,z=s<0?9:-10;return[mixn(s*Math.min(46,W*.1),x,w),mixn(-6,y,w),mixn(s*7,z,w),1,1]}
 if(t<.84){e=q(.58,.84);e=e*e*(3-2*e);return[mixn(s*Math.min(46,W*.1),-s*3,e),mixn(-6,0,e),mixn(s*7,-s,e),1,1]}
 e=1-(1-q(.84,1))**2;return[-s*3*(1-e),0,-s*(1-e),1,1]};
function bang(st,on){if(!st)return;if(still.matches){const p=$$('.d2 img',st).find(x=>x.offsetWidth)?.getBoundingClientRect();if(p)Fire.still(st,p.left,p.top+p.height*.2);if(!on)return}else Fire.cool(st);const own=s=>$$(s,st).find(x=>x.offsetWidth&&!x.closest('.mir')),L=own('.d1 img'),Q=own('.d2 img'),X=$('.dx',st),M=$$('.mir',st);if(!L||!Q)return;
 const W=Math.min(210,st.clientWidth*.24),D=900,id=st._b=(st._b||0)+1,put=(el,[x,y,r,c,o])=>{el.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${c})`;el.style.opacity=o};let t0=0,hit=0;
 $$('.d1 img,.d2 img',st).forEach(i=>{i.style.transform='';i.style.opacity=''});put(L,run(0,W,-1));put(Q,run(0,W,1));M.forEach(m=>m.style.opacity=0);
 const f=n=>{if(st._b!==id)return;t0||(t0=n);const t=(n-t0)/D,h=(n-t0-D*K)/620;let sx=0,sy=0;
  if(h>=0&&h<.5){const k=(1-h/.5)*12;sx=Math.sin(h*76)*k;sy=Math.cos(h*61)*k*.6}
  if(t<1){const R=st.classList.contains('ds'),a=run(t,W,-1,R),b=run(t,W,1,R);if(hit){a[0]+=sx;a[1]+=sy;b[0]+=sx;b[1]+=sy}put(L,a);put(Q,b)}else{L.style.transform=Q.style.transform=L.style.opacity=Q.style.opacity=''}
  if(X)X.style.transform=h>=0&&h<1?`translateX(-50%) translate(${-sx}px,${-sy}px) scale(${1+.09*(h<.25?h/.25:1-(h-.25)/.75)})`:'';
  M.forEach(m=>m.style.opacity=t<.62?0:t<1?(t-.62)/.38:'');
  if(!hit&&t>=K){hit=1;st.dataset.n=(+st.dataset.n||0)+1;st.closest('[data-w]')?.hit?.();spark(st,Q.closest('.d2'),L.matches('.ht-impegra')?.27:.1)}
  if(t<1||h<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function spark(st,Q,h){let c=$('.spk',st);if(!c){c=document.createElement('canvas');c.className='spk';st.append(c)}const r=c.getBoundingClientRect(),p=Q.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=r.width*d;c.height=r.height*d;const g=c.getContext('2d'),X=p.left-r.left+4,Y=p.top-r.top+p.height*h,S=[];if(!still.matches)Fire.hit(st,X+r.left,Y+r.top);
 for(let i=0;i<110;i++){const a=Math.random()*6.283,v=(.25+Math.random()**2*1.5)*620;S.push([X,Y,Math.cos(a)*v,Math.sin(a)*v-160,.35+Math.random()*.75,1+Math.random()*1.8])}
 let t=0,l=performance.now();const id=st._s=(st._s||0)+1;
 const f=n=>{if(st._s!==id)return;const e=Math.max(0,Math.min(.04,(n-l)/1000));l=n;t+=e;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,r.width,r.height);g.globalCompositeOperation='lighter';
  if(t<.22){const q=1-t/.22,R=60+t*900,h=g.createRadialGradient(X,Y,0,X,Y,R);h.addColorStop(0,`rgba(255,244,214,${.95*q})`);h.addColorStop(.25,`rgba(227,188,108,${.5*q})`);h.addColorStop(1,'rgba(227,188,108,0)');g.fillStyle=h;g.fillRect(X-R,Y-R,R*2,R*2)}
  g.lineCap='round';let on=t<.25;for(const s of S){const q=1-t/s[4];if(q<=0)continue;on=true;s[3]+=900*e;s[2]*=1-1.6*e;s[0]+=s[2]*e;s[1]+=s[3]*e;g.strokeStyle=`rgba(255,${190+50*q|0},${90+130*q|0},${q})`;g.lineWidth=s[5];g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[0]-s[2]*.022,s[1]-s[3]*.022);g.stroke()}
  if(on)requestAnimationFrame(f);else g.clearRect(0,0,r.width,r.height)};requestAnimationFrame(f)}
{const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);bang(e.target)}}),{threshold:.55});$$('.ds,.ppk').forEach(x=>{o.observe(x);$('.rep',x)?.addEventListener('click',()=>bang(x,1))})}
// tabs with arrow keys
const tabs=(l,fn)=>{if(!l)return;const b=$$('[role=tab]',l),go=i=>{b.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1});fn(i,b[i])};b.forEach((x,i)=>{x.addEventListener('click',()=>go(i));x.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(i+d+b.length)%b.length;go(n);b[n].focus()}})});go(0)};
let mq=0;const goal=(i,b)=>{const k=b.dataset.k.split(' ');$$('.cgk').forEach(a=>{const o=k.includes(a.dataset.k);a.hidden=!o;if(o&&!mq)$('img',a).loading='eager'});$('.cgp').classList.toggle('two',k.length>1);$$('.cgt').forEach(t=>t.hidden=+t.dataset.i!==i)};tabs($('.cgn'),goal);
// the panel keeps the height of its tallest task, so nothing below jumps
if($('#gp')){let gw=0;const gp=$('#gp'),hold=()=>{if(gw===innerWidth)return;gw=innerWidth;gp.style.minHeight='';const B=$$('.cgn button');let m=0;mq=1;B.forEach((b,i)=>{goal(i,b);m=Math.max(m,gp.offsetHeight)});const n=B.findIndex(b=>b.getAttribute('aria-selected')==='true');goal(n,B[n]);mq=0;gp.style.minHeight=m+'px'};document.fonts.ready.then(()=>(window.requestIdleCallback||setTimeout)(hold));addEventListener('resize',hold)}
// a name brings its own sheet to the front
if($('.mks')){const A=$$('.mkl button'),S=$$('.mks button'),f=i=>[A,S].forEach(l=>l.forEach((b,j)=>b.classList.toggle('on',j===i)));A.forEach((b,i)=>['pointerenter','focus'].forEach(n=>b.addEventListener(n,()=>f(i))));S.forEach((b,i)=>b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')f(i)}))}
const sg=$('.sg'),und=i=>{const b=sg&&$$('button',sg)[i];if(b){sg.style.setProperty('--x',b.offsetLeft+'px');sg.style.setProperty('--w',b.offsetWidth+'px')}};let sgi=0;und(0);document.fonts?.ready.then(()=>und(sgi));addEventListener('resize',()=>und(sgi));
tabs(sg,i=>{sgi=i;und(i);const st=$('.ds');$$('.pk1').forEach((a,j)=>a.hidden=j%2!==i);$$('.pt').forEach(t=>t.hidden=+t.dataset.i!==i);if(st.dataset.n)bang(st,1)});
tabs($('.cd2'),i=>$$('#cdt p').forEach((p,j)=>p.hidden=j!==i));
// documents
const nb1=t=>t.replace(/ (о|и|на|к|с|в) /g,' $1\u00a0');
$$('[data-doc]').forEach(b=>b.addEventListener('click',()=>{const d=JSON.parse(b.dataset.doc),im=$('#dvimg');im.src=d.i;im.width=d.w;im.height=d.h;im.alt=d.t+', первая страница';$('#dvh').textContent=nb1(d.t);$('#dvs').textContent=d.s+'. '+d.x;const l=$('#dvl');l.textContent='';[['Номер',d.n],['Дата',d.d],['Кто выдал',d.o],['Объём',d.p+', '+d.m]].forEach(([a,c])=>{if(!c)return;const w=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=c;w.append(t,v);l.append(w)});$('#dva').href=d.u;show($('#docv'))}));
// video only on press
$$('[data-yt]').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0&playsinline=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=b.getAttribute('aria-label');$('#vid').classList.toggle('up',!!b.dataset.v);$('#vbox').append(f);show($('#vid'))}));
// the length of film: the frame under the hand opens and runs through its stills, a press plays the video in the same frame
{const kn=$('.kns');if(kn){const row=$('.knr',kn),C=$$('.knc',kn),touch=matchMedia('(hover:none)').matches;let live=null;{const o=new IntersectionObserver(E=>{if(E[0].isIntersecting){o.disconnect();kn.classList.add('in')}},{threshold:.12});o.observe(kn)}
 const more=c=>{const l=$('.knl',c);if(l.dataset.more){l.dataset.more.split(' ').forEach(n=>{const i=new Image;i.alt='';i.src='a/v/'+n+'.webp';l.append(i)});l.dataset.more=''}return l},
 roll=c=>{if(c._t||c===live||still.matches)return;const l=more(c),n=l.children.length;if(n<2)return;let i=0;c._t=setInterval(()=>{const x=l.children[(i+1)%n];if(!x.complete||!x.naturalWidth)return;i=(i+1)%n;[...l.children].forEach((y,j)=>y.classList.toggle('on',j===i||j===0&&i>0))},1900)},
 halt=c=>{clearInterval(c._t);c._t=0;[...$('.knl',c).children].forEach(y=>y.classList.remove('on'))},
 stop=()=>{if(!live)return null;const c=live;live=null;$('.knv',c).textContent='';c.classList.remove('live');kn.classList.remove('play','wide');return c},
 seen=c=>{if(live!==c)return;if(row.scrollWidth>row.clientWidth+4)row.scrollTo({left:c.offsetLeft-(row.clientWidth-c.offsetWidth)/2,behavior:'smooth'});const r=kn.getBoundingClientRect(),t=($('.top')?.offsetHeight||0)+10,d=r.top<t||r.height>innerHeight-t?r.top-t:r.bottom>innerHeight?r.bottom-innerHeight+10:0;if(d)scrollBy({top:d,behavior:still.matches?'auto':'smooth'})},
 play=c=>{stop();halt(c);live=c;const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+c.dataset.film+'?autoplay=1&rel=0&playsinline=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=$('.knp',c).getAttribute('aria-label');$('.knv',c).append(f);c.classList.add('live');kn.classList.add('play');kn.classList.toggle('wide',c.matches('.knc-film'));setTimeout(()=>seen(c),500)};
 C.forEach(c=>{const b=$('.knp',c);b.addEventListener('click',()=>play(c));$('.knx',c).addEventListener('click',()=>{stop();b.focus({preventScroll:true})});
  if(!touch){c.addEventListener('pointerenter',()=>roll(c));c.addEventListener('pointerleave',()=>halt(c))}});
 kn.addEventListener('keydown',e=>{if(e.key==='Escape'){const c=stop();if(c)$('.knp',c).focus()}});
 // on a touch screen the frame in the middle runs by itself
 if(touch){const o=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?roll(e.target):halt(e.target)),{threshold:.92});C.forEach(c=>o.observe(c))}}}
// gallery
const gs=$('.gs');if(gs){const fs=$$('figure',gs),th=$$('.gth button');let c=0,want=-1;['wheel','touchstart','pointerdown'].forEach(n=>gs.addEventListener(n,()=>want=-1,{passive:true}));const go=i=>{want=i=(i+fs.length)%fs.length;gs.scrollTo({left:fs[i].offsetLeft-gs.offsetLeft-parseFloat(getComputedStyle(gs).paddingLeft),behavior:'smooth'});set(i)},set=i=>{c=i;th.forEach((t,j)=>t.setAttribute('aria-current',j===i))};th.forEach((t,i)=>t.addEventListener('click',()=>go(i)));$$('[data-g]').forEach(b=>b.addEventListener('click',()=>go(c+ +b.dataset.g)));
 let tm;gs.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(want>=0){set(want);want=-1;return}if(gs.scrollLeft+gs.clientWidth>=gs.scrollWidth-4)return set(fs.length-1);let b=0,m=1e9;fs.forEach((f,i)=>{const d=Math.abs(f.getBoundingClientRect().left-gs.getBoundingClientRect().left-parseFloat(getComputedStyle(gs).paddingLeft));if(d<m){m=d;b=i}});set(b)},160)},{passive:true});gs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(c+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(c-1)}})}
// a sideways row with two arrows
$$('[data-rows]').forEach(rw=>{const h=$('.rw',rw.closest('section')),bs=$$('[data-row]',h),ct=$('.rc',h),it=[...rw.children],st=()=>{const b=rw.getBoundingClientRect(),v=it.map((x,i)=>{const r=x.getBoundingClientRect();return r.left>b.left-r.width*.2&&r.right<b.right+r.width*.2?i+1:0}).filter(Boolean),a=v[0]||1,z=v[v.length-1]||1;bs[0].disabled=rw.scrollLeft<4;bs[1].disabled=rw.scrollLeft+rw.clientWidth>rw.scrollWidth-4;ct.textContent=(a===z?a:a+'-'+z)+' из '+it.length};bs.forEach(b=>b.addEventListener('click',()=>rw.scrollBy({left:+b.dataset.row*(it[1].offsetLeft-it[0].offsetLeft),behavior:'smooth'})));rw.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st()});
// sideways menus, a fade on the side where there is more, and the chosen item is brought into view
$$('.pb-bar nav,.tfr,.vn').forEach(n=>{const f=()=>{n.classList.toggle('mo',n.scrollLeft+n.clientWidth<n.scrollWidth-6);n.classList.toggle('mls',n.scrollLeft>6)};n.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);document.fonts.ready.then(f);f()});
const mid=(n,a)=>{if(n.scrollWidth>n.clientWidth)n.scrollTo({left:n.scrollLeft+a.getBoundingClientRect().left-n.getBoundingClientRect().left-(n.clientWidth-a.offsetWidth)/2,behavior:'smooth'})};
const spy=(n,at)=>{const L=$$('a',n),T=L.map(a=>$(a.hash));let c=-2,k=0;const u=()=>{k=0;let i=0,m=-1e9;T.forEach((t,j)=>{if(!t||!t.offsetHeight)return;const y=t.getBoundingClientRect().top;if(y<innerHeight*at&&y>m){m=y;i=j}});if(i===c)return;c=i;L.forEach((a,j)=>{a.classList.toggle('on',j===i);j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});mid(n,L[i])},q=()=>k||(k=requestAnimationFrame(u));addEventListener('scroll',q,{passive:true});addEventListener('resize',q);u()};
// views of a pack on a stage
tabs($('.vwb'),i=>$$('.vwi').forEach((v,j)=>{v.hidden=j!==i;if(j===i)$('img',v).loading='eager'}));
// the shop bar at the bottom comes only after the buttons of the opening have gone, and leaves at the last shop block
const mb=$('.mbar'),tp=$('.tbs');if(mb&&tp){let a=true,z=false;const u=()=>mb.classList.toggle('on',!a&&!z);new IntersectionObserver(e=>{const r=e[e.length-1];a=r.isIntersecting;u()},{rootMargin:'0px 0px 99999px 0px'}).observe(tp);new IntersectionObserver(e=>{z=e[e.length-1].isIntersecting;u()}).observe($('.pend .bs'))}
// document filters by group and formula, a link to one sheet opens it
const F=$$('[data-fg],[data-fp]');if(F.length){let g='',p='';const T=$$('.tg'),run=()=>{let n=0;T.forEach(s=>{let k=0;$$('.ti',s).forEach(t=>{const o=(!g||s.id===g)&&(!p||t.dataset.p.split(' ').includes(p));t.hidden=!o;k+=o});s.hidden=!k;s.classList.toggle('one',!!p);n+=k});$('#tcnt').textContent='Показано '+n+' из '+$$('.ti').length;$('#tnone').hidden=n>0;F.forEach(b=>b.setAttribute('aria-pressed',b.dataset.fg!==undefined?b.dataset.fg===g:b.dataset.fp===p))};
F.forEach(b=>b.addEventListener('click',()=>{b.dataset.fg!==undefined?g=b.dataset.fg:p=b.dataset.fp;run();mid(b.parentElement,b)}));$('#trs').addEventListener('click',()=>{g=p='';run();F[0].focus()});
const go=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));if(t&&t.classList.contains('ti')){g=p='';run();t.scrollIntoView({block:'center'});$('[data-doc]',t).click()}};go();addEventListener('hashchange',go)}
// questions search
const fq=$('#fq'),say=t=>[['kaspi','каспи'],['ozon','озон'],['impegra','импегра'],['whatsapp','ватсап вотсап']].reduce((a,[k,v])=>a.includes(k)?a+' '+v:a,t);if(fq){const all=$$('.vq details'),was=all.map(d=>d.open),N=all.length,pl=n=>n+(n%10===1&&n%100!==11?' ответ':n%10>1&&n%10<5&&(n%100<10||n%100>20)?' ответа':' ответов');fq.addEventListener('input',()=>{const w=ws(fq.value);let n=0;all.forEach((d,i)=>{const t=say(nz(d.textContent)),o=w.every(x=>t.includes(x));d.hidden=!o;n+=o;d.open=w.length?o&&n<4:was[i]});$$('.vq').forEach(s=>s.hidden=!$$('details:not([hidden])',s).length);$('#fno').hidden=n>0;$('#fcnt').textContent=pl(w.length?n:N);$$('.vn a').forEach(a=>{const k=$$('details:not([hidden])',$(a.hash)).length;$('span',a).textContent=k;a.classList.toggle('z',!k)})});
 const clr=()=>{if(fq.value){fq.value='';fq.dispatchEvent(new Event('input'))}};$$('.vn a').forEach(a=>a.addEventListener('click',clr));
 const one=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));if(t&&t.matches('details')){clr();t.open=true;t.scrollIntoView({block:'center'})}};one();addEventListener('hashchange',one);
spy($('.vn'),.45)}
// QR codes
tabs($('.qt'),i=>$$('.qpi').forEach((v,j)=>v.hidden=j!==i));
$$('[data-copy]').forEach(b=>{const t=b.textContent;b.addEventListener('click',async()=>{let ok=true;try{await navigator.clipboard.writeText(b.dataset.copy)}catch(e){const i=document.createElement('textarea');i.value=b.dataset.copy;b.after(i);i.select();ok=document.execCommand('copy');i.remove();b.focus()}b.textContent=ok?'Ссылка скопирована':'Не получилось';setTimeout(()=>b.textContent=t,2200)})});
// section menu, and on phones the header with the burger comes back on the way up
if($('#pbar')){spy($('#pbar nav'),.4);let y=scrollY,d=0,no=0;const B=document.body;$('#pbar nav').addEventListener('click',()=>{no=performance.now()+1200;B.classList.remove('hup')});
 addEventListener('scroll',()=>{const n=scrollY,s=n-y;y=n;if(performance.now()<no)return;d=s>0===d>0?d+s:s;if(n<80||d>24)B.classList.remove('hup');else if(d<-40)B.classList.add('hup')},{passive:true})}

tabs($('.jqn'),i=>$$('.jqs').forEach((x,j)=>{x.hidden=i!==j;if(i===j&&i)$('img',x).loading='eager'}));
// on a phone a table and the certificates show one formula at a time
[['.jct','.ct table'],['.jrg','.rgg']].forEach(([a,b])=>{const B=$$(a+' button'),t=$(b);B.forEach((x,i)=>x.addEventListener('click',()=>{t.dataset.s=i;B.forEach((y,j)=>y.setAttribute('aria-pressed',i===j))}))});
// on a phone a long section menu is one line with the current section, a press opens the whole list
['#pbar nav','.dcb nav','#aqn','.cq-l'].forEach(q=>{const n=$(q);if(!n)return;const b=document.createElement('button'),L=()=>$$('a,[role=tab]',n).filter(a=>!a.classList.contains('nil')),o=v=>{n.classList.toggle('pko',v);b.setAttribute('aria-expanded',v)};b.type='button';b.className='pkb';b.innerHTML='<span></span><small></small><i class="dia"></i>';b.setAttribute('aria-expanded',false);n.before(b);n.classList.add('pkn');n.parentElement.classList.add('pkw');
 const u=()=>{const l=L(),i=Math.max(0,l.findIndex(a=>a.classList.contains('on')||a.getAttribute('aria-selected')==='true'));if(!l[i])return;$('span',b).textContent=l[i].textContent;$('small',b).textContent=(i+1)+' из '+l.length};new MutationObserver(u).observe(n,{subtree:true,attributes:true,attributeFilter:['class','aria-selected']});u();
 b.addEventListener('click',()=>o(!n.classList.contains('pko')));n.addEventListener('click',e=>{if(e.target.closest('a,[role=tab]'))o(false)});document.addEventListener('click',e=>{if(!n.contains(e.target)&&!b.contains(e.target))o(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('pko')){o(false);b.focus()}})});
// the real blister: press a capsule, the count goes down
{const x=$('.jbx');if(x){const B=$$('button',x),n=$('.jbc b');B.forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);n.textContent=B.filter(q=>q.getAttribute('aria-pressed')!=='true').length}))}}
})();

}catch(e){console.error(e)}
try{(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// walls load shortly before they are seen and the light moves only on screen
const near=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');near.unobserve(e.target)}}),{rootMargin:'700px 0px'}),
live=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)));
$$('.n-w').forEach(w=>{if(!w.closest('.n-hw'))near.observe(w);live.observe(w)});
// hero: six products side by side
const tr=$('.n-trk');if(tr){const S=$$('.n-sl',tr),T=$$('.n-tb button'),W=$$('.n-hw .n-w'),h=$('.n-hero');let c=0;
 const set=i=>{c=i;T.forEach((t,j)=>{t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1});W.forEach((w,j)=>{if(Math.abs(j-i)<2)w.classList.add('on');w.classList.toggle('now',j===i)});
  const b=T[i].parentNode;if(b.scrollWidth>b.clientWidth)b.scrollTo({left:T[i].offsetLeft-60,behavior:'smooth'})},
 to=i=>{const s=S[i];tr.scrollTo({left:s.offsetLeft-(tr.clientWidth-s.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 T.forEach((t,i)=>{t.onclick=()=>to(i);t.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=(i+d+S.length)%S.length;to(n);T[n].focus()}}});
 let q=0;tr.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;const m=tr.scrollLeft+tr.clientWidth/2;let b=0,d=1e9;S.forEach((s,i)=>{const x=Math.abs(s.offsetLeft+s.offsetWidth/2-m);if(x<d)d=x,b=i});if(b!==c)set(b)})},{passive:true});
 const mid=()=>{if(innerWidth>640){h.style.removeProperty('--sy');return}const p=$('.pk',S[0]).getBoundingClientRect(),r=h.getBoundingClientRect();h.style.setProperty('--sy',p.top-r.top+p.height/2-innerWidth*.481+'px')};
 mid();addEventListener('resize',mid);document.fonts&&document.fonts.ready.then(mid);
 // mouse drag
 let x0=null,l0;tr.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){x0=e.clientX;l0=tr.scrollLeft}});
 addEventListener('pointermove',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>4){tr.style.scrollSnapType='none';tr.scrollLeft=l0-(e.clientX-x0);tr.dataset.d=1}});
 addEventListener('pointerup',()=>{if(x0!==null){x0=null;if(tr.dataset.d){to(c);setTimeout(()=>{tr.style.scrollSnapType='';delete tr.dataset.d},420)}}});
 tr.addEventListener('click',e=>{if(tr.dataset.d)e.preventDefault()},true);tr.addEventListener('dragstart',e=>e.preventDefault());set(0)}
// sheets
$$('.n-mk').forEach(m=>{const B=$$('.n-fan button',m),L=$$('li button',m),D=$$('[data-doc]',m);let f=0;
 const front=i=>{f=i;B.forEach((b,j)=>b.dataset.p=(j-i+B.length)%B.length);L.forEach((l,j)=>l.setAttribute('aria-pressed',j===i))};
 B.forEach((b,i)=>b.onclick=()=>i===f&&matchMedia('(hover:hover)').matches?D[i].click():front(i));L.forEach((l,i)=>l.onclick=()=>front(i));$('.n-op',m).onclick=()=>D[f].click();front(0)});
// threads on the cream sections move with the page and rest when it rests
const C=$$('.n-ln');if(C.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let t,r=0;const seen=new Set,o=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?seen.add(e.target):(seen.delete(e.target),e.target.classList.remove('go'))));C.forEach(c=>o.observe(c));
 addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(()=>{r=0;const v=(scrollY*.035%26).toFixed(2)+'px';seen.forEach(c=>{c.style.setProperty('--lx',v);c.classList.add('go')});clearTimeout(t);t=setTimeout(()=>C.forEach(c=>c.classList.remove('go')),500)})},{passive:true})}
// one switch for every page: [data-sw] holds buttons and [data-sp] panels
$$('[data-sw]').forEach(s=>{const b=$$('[data-sb]',s),p=$$('[data-sp]',s),go=v=>{s.dataset.v=v;b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.sb===v));p.forEach(x=>x.hidden=!x.dataset.sp.split(' ').includes(v))};b.forEach(x=>x.addEventListener('click',()=>go(x.dataset.sb)));if(s.dataset.v!==undefined)go(s.dataset.v)});
// a shelf you can flick through: arrows of the address (#x7) and a sideways swipe pick the box
$$('[data-hash]').forEach(s=>{const b=$$('[data-sb]',s),pick=()=>{const v=location.hash.slice(1),x=b.find(y=>y.dataset.sb===v);if(x)x.click();return x};if(pick())scrollTo(0,0);addEventListener('hashchange',()=>{if(pick())s.scrollIntoView()});
const st=$('.r-st',s);let X=0,Y=0;st&&st.addEventListener('touchstart',e=>{X=e.touches[0].clientX;Y=e.touches[0].clientY},{passive:true});st&&st.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-X,dy=e.changedTouches[0].clientY-Y;if(Math.abs(dx)<44||Math.abs(dy)>Math.abs(dx))return;const i=b.findIndex(y=>y.dataset.sb===s.dataset.v);b[(i+(dx<0?1:-1)+b.length)%b.length].click()},{passive:true})});
// the pair chosen in the fire picks its day below, and the other way round
{const a=$('#p0'),c=$('#p1'),d=$('[data-pair]');if(a&&c&&d){const f=$('[data-sb=f]',d),g=$('[data-sb=i]',d);let q=0;const link=(x,y)=>x.addEventListener('click',()=>{if(q)return;q=1;y.click();q=0});link(a,f);link(c,g);link(f,a);link(g,c)}}
{const b=$('.k-r');b&&b.addEventListener('click',()=>{const h=b.closest('.k-h');h.classList.remove('go');void h.offsetWidth;h.classList.add('go')})}

/* sideways and hidden pictures of a section load as soon as the section is near */
const nearS=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){nearS.unobserve(e.target);e.target.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')}}),{rootMargin:'500px 0px'});
const arm=()=>document.querySelectorAll('main section').forEach(x=>nearS.observe(x));
document.readyState==='complete'?arm():addEventListener('load',arm);
})();
/* product pages, 27.12.2026: films in view, a pack that empties day by day, copy a line, tap a rhythm, two boxes compared */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
{const V=$$('[data-vid]');if(V.length&&!still){const o=new IntersectionObserver(E=>E.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.vid+(innerWidth<700?'-m':'')+'.mp4';v.play().catch(()=>{})}else v.pause()}),{rootMargin:'120px'});V.forEach(v=>o.observe(v))}}
$$('[data-days]').forEach(s=>{const B=$$('[data-day]',s),L=$$('[data-left]',s),go=()=>{let d=+s.dataset.days;const vis=B.filter(b=>getComputedStyle(b).display!=='none'),mx=Math.max(...vis.map(b=>+b.dataset.day));if(d>mx){d=mx;s.dataset.days=d}
 B.forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.day===d);b.classList.toggle('past',+b.dataset.day<d)});
 L.forEach(x=>{const I=[...x.children],per=+(x.dataset['per'+(s.dataset.v||'')]||x.dataset.per),n=Math.max(0,I.length-per*d);I.forEach((i,j)=>i.classList.toggle('out',j>=n));const o=$('[data-rest="'+x.dataset.left+'"]',s);if(o)o.textContent=n})};
 B.forEach(b=>b.addEventListener('click',()=>{s.dataset.days=b.dataset.day;go()}));$$('[data-sb]',s).forEach(b=>b.addEventListener('click',go));go()});
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const t=b.dataset.t||(b.dataset.t=b.textContent);try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Скопировано'}catch(e){b.textContent='Выдели текст и скопируй'}setTimeout(()=>{b.textContent=t},2200)}));
/* rhythm: tap it, then it plays back in rings, on phones that can also in the hand */
$$('[data-tap]').forEach(s=>{const p=$('.pad',s),o=$('.say',s),r=$('.again',s);let T=[],t0=0,q=[];const R=$$('.rg',p);let k=0;
 const ring=()=>{const i=R[k++%R.length];i.classList.remove('go');void i.offsetWidth;i.classList.add('go');if(navigator.vibrate)try{navigator.vibrate(45)}catch(e){}};
 const hit=()=>{const n=performance.now();q.forEach(clearTimeout);q=[];if(!T.length||n-t0>6000){T=[];t0=n}T.push(n-t0);ring();r.disabled=T.length<2;o.textContent=T.length<3?'Ещё пару раз':'Есть ритм. Теперь покажи ей'};
 p.addEventListener('pointerdown',hit);p.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();hit()}});
 r.addEventListener('click',()=>{q.forEach(clearTimeout);const l=T[T.length-1],len=l+l/(T.length-1);q=[];for(let j=0;j<2;j++)T.forEach(x=>q.push(setTimeout(ring,x+j*len)));o.textContent='Ваш ритм'})});
/* the chosen box goes into the message */
{const s=$('[data-ask]');if(s){const a=$('.ask',s),f=()=>{const v=s.dataset.v.toUpperCase();a.textContent='Спросить про '+v+' в WhatsApp';a.href=a.dataset.h+'?text='+encodeURIComponent('Здравствуйте. Есть Шипастая резина '+v+'?')};$$('[data-sb]',s).forEach(b=>b.addEventListener('click',f));f()}}
$$('[data-cmp] .side').forEach(d=>{const I=$$('img',d),B=$$('button',d),go=v=>{d.dataset.c=v;B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===v));I.forEach(i=>{i.hidden=i.dataset.c!==v;if(!i.hidden)i.loading='eager'});$('p',d).textContent=B.find(b=>b.dataset.c===v).title};B.forEach(b=>b.addEventListener('click',()=>go(b.dataset.c)));go(d.dataset.c)});
})();
// task picture: the scene follows the chosen task
(()=>{const g=document.querySelector('#gp');if(!g)return;const T=['f','f','i','f','p'];document.querySelectorAll('.cgn [role=tab]').forEach((b,i)=>new MutationObserver(()=>{if(b.getAttribute('aria-selected')==='true'){g.dataset.t=T[i];window.__fx&&window.__fx.go()}}).observe(b,{attributes:true,attributeFilter:['aria-selected']}))})();
// ten evenings: a pressed window is lit and says what evening it is
document.querySelectorAll('[data-ev]').forEach(g=>{const B=[...g.querySelectorAll('button')],p=g.querySelector('p'),go=b=>{B.forEach(x=>x.setAttribute('aria-pressed',x===b));p.textContent=b.dataset.t;const i=g.querySelector('.im-bw img');if(i)i.src='../a/n/ev-'+(B.indexOf(b)+1)+'-l.webp'};B.forEach(b=>b.addEventListener('click',()=>go(b)));const s=g.closest('[data-sw]');new MutationObserver(()=>{const t=s.dataset.v==='2';B.forEach((b,i)=>b.disabled=t&&i>4);if(t&&B.findIndex(b=>b.getAttribute('aria-pressed')==='true')>4)go(B[0])}).observe(s,{attributes:true,attributeFilter:['data-v']})});

}catch(e){console.error(e)}
try{// Company page. The letter X is woven on scroll: every thread is a real ribbon, dyed by a/co/bands.png (three Kazakh bands on one diagonal, two Thai bands on the other).
// Loose threads cover the screen, then one after another they leave the net and lie down in the strokes of our X. The blue drop falls last. Touch plucks the threads.
(()=>{const sec=document.querySelector('.co0');if(!sec)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),stage=sec.querySelector('.co0s'),box=sec.querySelector('.cox'),cv=document.createElement('canvas');cv.className='cow';cv.setAttribute('aria-hidden','true');
const g=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;   // without WebGL2 the drawn X stays
const mix=(a,b,t)=>a+(b-a)*t,cl=t=>t<0?0:t>1?1:t,ease=t=>t*t*(3-2*t),rnd=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)};
// both edges of the five strokes, from the outer end to the crossing, in units of the letter. [x,y] line, [x,y,cx,cy] curve
const ST=[{e:[[[-42,0],[213,182,122,41],[405,462]],[[56,0],[281,141,187,0],[453,393]]],f:0,row:72,h:48,len:690},
{e:[[[-12,39],[123,188,56,91],[327,477]],[[-12,39],[183,184,107,64],[384,477]]],f:0,row:48,h:24,len:860},
{e:[[[179,0],[317,126,244,21],[476,360]],[[277,0],[425,102,359,0],[550,285]]],f:0,row:0,h:48,len:880},
{e:[[[1008,0],[832,103,902,0],[575,477]],[[1008,0],[673,477]]],f:1,row:120,h:40,len:870},
{e:[[[795,0],[539,353]],[[888,0],[799,91,842,31],[584,418]]],f:1,row:160,h:40,len:830}];
const D=[[.5637,.8260],[-.5747,.8184]];   // direction of the two diagonals, downwards
const K=44,TW=768;
const flat=e=>{const o=[e[0].slice(0,2)];for(let i=1;i<e.length;i++){const [x,y,cx,cy]=e[i],[a,b]=o[o.length-1];const n=cx===undefined?24:24;for(let k=1;k<=n;k++){const t=k/n;o.push(cx===undefined?[mix(a,x,t),mix(b,y,t)]:[(1-t)*(1-t)*a+2*t*(1-t)*cx+t*t*x,(1-t)*(1-t)*b+2*t*(1-t)*cy+t*t*y])}}
const L=[0];for(let i=1;i<o.length;i++)L.push(L[i-1]+Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));const T=L[L.length-1],r=[];let j=0;for(let k=0;k<K;k++){const d=T*k/(K-1);while(j<L.length-2&&L[j+1]<d)j++;const t=(d-L[j])/(L[j+1]-L[j]||1);r.push([mix(o[j][0],o[j+1][0],t),mix(o[j][1],o[j+1][1],t)])}return r};
ST.forEach(s=>s.E=s.e.map(flat));
const VS=`#version 300 es
precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 b;uniform sampler2D M;uniform vec2 Z,C;uniform float s,L,I;uniform vec4 H;
out float vS,vU,vE,vA;flat out float vI;out vec2 vP;
void main(){int id=int(b.w);vec4 m=texelFetch(M,ivec2(id,0),0),q=texelFetch(M,ivec2(id,1),0);float side=float(gl_VertexID&1)*2.-1.,E=m.x,t=b.y;vec2 d=q.xy,n=vec2(d.y,-d.x);
vec2 rest=C+s*(a.xy-500.),free=C+n*m.y+d*mix(-L,L,t)*q.w,P=mix(free,rest,E),N=normalize(mix(n,a.zw,E));
P+=N*sin(3.14159*E)*(fract(m.z*7.)-.5)*90.;
P+=N*sin(3.14159*t)*m.w;                                                   // a plucked string
float r=length(P-H.xy),k=exp(-H.z*2.6)*smoothstep(H.z*1500.+60.,H.z*1500.-120.,r)*step(0.,H.z);P+=(P-H.xy)/max(r,1.)*sin(r*.045-H.z*22.)*9.*k;   // the shock of the drop
float hw=mix(1.15+q.z*.5,b.x*s*1.06,E);vS=side*1.25;P+=N*side*(hw*1.25);
vU=mix(mix(-L,L,t)*q.w/s*.24+(m.z-.5)*900.,b.z+(m.z-.5)*7.,E);vE=E;vI=b.w;vP=P;vA=smoothstep(0.,.05,min(1.,I*1.6)*1.7-m.z*.7-t);
gl_Position=vec4(P.x/Z.x*2.-1.,1.-P.y/Z.y*2.,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in float vS,vU,vE,vA;flat in float vI;in vec2 vP;uniform sampler2D A,M;uniform vec2 Z,C,G;uniform float T,s;uniform vec4 H,Q;out vec4 o;
void main(){vec4 w=texelFetch(M,ivec2(int(vI),2),0),q=texelFetch(M,ivec2(int(vI),1),0);float S=abs(vS),fw=fwidth(vS);float al=(1.-smoothstep(1.-fw,1.+fw*.3,S))*vA;if(al<.004)discard;
float u=vU/w.z,dv=w.w;vec3 c=texture(A,vec2(u,w.x)).rgb*.5+texture(A,vec2(u,w.x-dv)).rgb*.25+texture(A,vec2(u,w.x+dv)).rgb*.25;c=c*c;c=mix(max(c,vec3(.055,.026,.012)),c,vE);                                        // no thread is quite black while it hangs loose
float px=vU*s,h=sqrt(max(0.,1.-S*S*.86)),bump=.5+.5*sin(px*w.y+vI*3.14159),tw=.94+.10*sin(px*1.9+vS*2.6);
float shade=mix(.34,1.06,h)*tw*mix(1.,mix(.62,1.14,bump),vE);
float far=length((vP-G)/vec2(Z.x*.62,Z.y*.95)),lit=mix(.24,1.5,exp(-far*far*1.5));
float dep=mix(.30+.75*q.z,1.,vE);
float au=smoothstep(.16,.42,c.r-c.b)*smoothstep(.45,.75,c.r);
float ph=dot(vP-C,vec2(.86,.5))/s*.0032-T,sw=pow(.5+.5*cos(ph*6.2832),14.);
vec3 k=c*shade*lit*dep*1.32;k+=(au*vec3(1.,.72,.30)*1.5+c*.5)*sw*h*h*lit*vE*(.55+.45*bump);
float r=length(vP-H.xy),ring=exp(-pow((r-H.z*1150.)/70.,2.))*exp(-H.z*1.7)*step(0.,H.z);k+=(c*1.8+vec3(.32,.20,.07))*ring*h;
vec2 z=(vP-Q.xy)/Q.zw;float quiet=mix(1.,.05,(1.-vE)*smoothstep(1.45,.72,length(z)));k*=quiet*mix(.55,1.,vE);                     // the net goes dark behind the headline
o=vec4(sqrt(k)*al,al);}`;
const sh=(t,x)=>{const q=g.createShader(t);g.shaderSource(q,x);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(q));return q};
const U={};let vb,ib,tM,tA,bad=false;
function gl(){   // everything the graphics card holds, built again if the phone takes the card away for a moment
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){bad=true;return}g.useProgram(P);
for(const n of['A','M','Z','C','s','L','I','H','T','G','Q'])U[n]=g.getUniformLocation(P,n);
vb=g.createBuffer();ib=g.createBuffer();tM=g.createTexture();tA=g.createTexture();
g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tM);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.uniform1i(U.M,1);g.uniform1i(U.A,0);
g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.clearColor(.0431,.0510,.0510,1)}
gl();if(bad)return;
let pitch=2.5,W=0,HH=0,dpr=1,C=[0,0],s=.6,L=1000,N=0,cnt=0,dat=null,th=[],ready=0,q=[0,0,1,1],cap=2;
function mesh(){ // threads of the whole letter for the present size
  pitch=W<600?1.8:dpr>1.4?2.2:2.9;th=[];const V=[],IX=[];let id=0;
  ST.forEach((S,b)=>{const d=D[S.f],nn=[d[1],-d[0]],wd=Math.hypot(...[0,1].map(k=>S.E[1][K-8][k]-S.E[0][K-8][k]))*(b<3?.98:1),n=Math.max(7,Math.round(wd*s/pitch));
    for(let hf=0;hf<2;hf++)for(let i=0;i<n;i++){const f=(i+.5)/n,R=[];for(let k=0;k<K;k++)R.push([mix(S.E[0][k][0],S.E[1][k][0],f),mix(S.E[0][k][1],S.E[1][k][1],f)]);
      let u=(R[K-1][0]-500)*d[0]+(R[K-1][1]-500)*d[1];const us=[];for(let k=K-1;k>=0;k--){if(k<K-1)u-=Math.hypot(R[k+1][0]-R[k][0],R[k+1][1]-R[k][1]);us[k]=u}
      const base=V.length/8;for(let k=0;k<K;k++){const a=R[Math.max(0,k-1)],c=R[Math.min(K-1,k+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,sg=hf?-1:1,x=hf?1000-R[k][0]:R[k][0],y=hf?1000-R[k][1]:R[k][1],nx=(c[1]-a[1])/l*sg,ny=-(c[0]-a[0])/l*sg;
        const w=Math.abs((S.E[1][k][0]-S.E[0][k][0])*(c[1]-a[1])/l-(S.E[1][k][1]-S.E[0][k][1])*(c[0]-a[0])/l)/n/2,v=[x,y,nx,ny,w,k/(K-1),us[k],id];V.push(...v,...v);if(k<K-1){const o=base+k*2;IX.push(o,o+1,o+2,o+1,o+3,o+2)}}
      const m=R[K-10],v0=((m[0]-500)*nn[0]+(m[1]-500)*nn[1])*(hf?-1:1);
      th.push({id,b,hf,f,i,n,d:hf?[-d[0],-d[1]]:d,fam:S.f,v:v0,r:rnd(id*3.1+b+1.7),z:rnd(id*7.7+3.3),a:0,w:0,o:(1-Math.abs(2*f-1))*.88+rnd(id*5.3+9.1)*.12,row:(S.row+f*S.h)/200,dv:S.h/n/3/200,len:S.len,lo:R[0],hi:R[K-1]});id++}});
  N=id;cnt=IX.length;
  g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,32,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,32,16);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(IX),g.STATIC_DRAW)}
// place of every loose thread in the net: even spacing over the whole screen, order kept
function spread(){dat=new Float32Array(TW*3*4);for(const fam of[0,1]){const t=th.filter(x=>x.fam===fam).sort((a,b)=>a.v-b.v),d=D[fam],span=(W*Math.abs(d[1])+HH*Math.abs(d[0]))*.54;t.forEach((x,i)=>x.vf=((i+.5)/t.length*2-1)*span+(x.z-.5)*span/t.length*1.1)}
  th.forEach(x=>{const o=x.id*4;x.vfs=x.vf*(x.hf?-1:1);dat.set([x.d[0],x.d[1],x.z,1],TW*4+o);dat.set([x.row,Math.PI/pitch*.62,x.len,x.dv],TW*8+o)})}
let key='';function fit(){const r=stage.getBoundingClientRect(),b=box.getBoundingClientRect();if(!r.width||!b.width)return;W=r.width;HH=r.height;dpr=Math.min(cap,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(HH*dpr);
  s=b.height/1000;C=[b.left-r.left+b.width*542/1084,b.top-r.top+b.height/2];L=Math.hypot(W,HH)*.62;const h=sec.querySelector('.co0h').getBoundingClientRect();const qw=Math.min(h.width,W*(W<600?1:.44));q=[h.left-r.left+qw/2,h.top-r.top+h.height/2,qw*.80,h.height*(W<600?.7:.86)];const k=[W,s,dpr>1.4].join();if(k!==key){key=k;mesh()}spread();draw()}
const BASE=.6;let sx=0,p=0,pc=0,I=0,T=.12,shock=[0,0,-1,0],run=0,last=0,seen=true,av=16,fr=0,down=false,gx=.36,gy=.3,gt=[.36,.3];
function draw(){if(!ready||!N)return;const b0=BASE*ease(I),pe=b0+(1-b0)*pc;sx=W>900?W*.185*(1-ease(cl(pc/.5))):0;for(const x of th){const e=ease(cl((pe-.05-.60*x.o)/.24)),o=x.id*4;x.e=e;dat[o]=e;dat[o+1]=x.vfs;dat[o+2]=x.r;dat[o+3]=x.a?x.a*Math.sin(x.w*46):0}
  g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tM);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,TW,3,0,g.RGBA,g.FLOAT,dat);
  g.viewport(0,0,cv.width,cv.height);g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(U.Z,W,HH);g.uniform2f(U.C,C[0]+sx,C[1]);g.uniform1f(U.s,s);g.uniform1f(U.L,L);g.uniform1f(U.I,I);g.uniform4f(U.H,...shock);g.uniform1f(U.T,T);g.uniform2f(U.G,W*gx,HH*gy);g.uniform4f(U.Q,...q);
  g.drawElements(g.TRIANGLES,cnt,g.UNSIGNED_SHORT,0)}
const hit=(x,y)=>{shock=[x,y,0,0]};
function state(){sec.classList.toggle('mid',pc>.16);sec.classList.toggle('end',pc>(W<600?.33:.52));const d=pc>.88;if(d!==down){down=d;sec.classList.toggle('drop',d);if(d)setTimeout(()=>{if(down){hit(C[0],C[1]);go()}},330)}}
function tick(n){run=requestAnimationFrame(tick);const dt=n-last,busy=Math.abs(p-pc)>.0004||I<1||shock[2]>=0||th.some(x=>x.a);if(dt<(busy?0:31))return;if(!busy){cancelAnimationFrame(run);run=0;draw();return}last=n;const s1=Math.min(dt,60)/1000;   // nothing to do, the cloth lies still

  if(dt<400){av+=(dt-av)*.06;if(++fr>30&&av>44&&cap>1){cap=Math.max(1,cap-.5);fr=0;av=20;fit()}}
  pc+=(p-pc)*(1-Math.exp(-s1*9));if(Math.abs(p-pc)<.0004)pc=p;I=Math.min(1,I+s1*.55);T+=s1*.085;gx+=(gt[0]-gx)*.05;gy+=(gt[1]-gy)*.05;
  if(shock[2]>=0){shock[2]+=s1;if(shock[2]>2)shock[2]=-1}for(const x of th)if(x.a){x.w+=s1;x.a*=Math.exp(-s1*3.4);if(x.a<.12)x.a=0}state();draw()}
const go=()=>{const on=seen&&ready&&!document.hidden&&!calm.matches;if(on&&!run){last=performance.now();run=requestAnimationFrame(tick)}else if(!on&&run){cancelAnimationFrame(run);run=0}};
const scr=()=>{const r=sec.getBoundingClientRect(),h=r.height-HH;p=Math.max(p,h>40?cl((stage.getBoundingClientRect().top-r.top)/(h*.88)):1);go()}   // woven once, it stays woven;
function still(){p=pc=1;I=1;sec.classList.add('mid','end','drop');draw()}
// pluck: a thread sounds when the finger crosses it
let lp=null;const V2=(x,y)=>[(x-C[0])/s,(y-C[1])/s];
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return;const a=V2(x,y);if(lp){const m=[(a[0]+lp[0])/2,(a[1]+lp[1])/2],up=m[1]<0;for(const t of th){if(t.hf===(up?1:0))continue;const dn=D[t.fam],n=[dn[1],-dn[0]],v=a[0]*n[0]+a[1]*n[1]-t.v,o=lp[0]*n[0]+lp[1]*n[1]-t.v;if(v*o<=0&&v!==o){const c=t.hf?-1:1,X=500+m[0]*c,Y=500+m[1]*c;if(Y>-20&&Y<Math.max(t.hi[1],t.lo[1])+8&&Math.abs((X-500)*n[0]+(Y-500)*n[1]-t.v*c)<30&&(t.fam?X>480:X<560)){t.a=Math.min(9,3.5+Math.hypot(a[0]-lp[0],a[1]-lp[1])*.12);t.w=0}}}}lp=a},{passive:true});
stage.addEventListener('pointerleave',()=>{lp=null;gt=[.36,.3]});
stage.addEventListener('click',e=>{if(pc<.8||calm.matches||e.target.closest('a,button'))return;const r=stage.getBoundingClientRect();hit(e.clientX-r.left,e.clientY-r.top);go()});
const im=new Image(),dye=()=>{g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tA);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR)};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=0;sec.classList.add('flat');go()});cv.addEventListener('webglcontextrestored',()=>{gl();if(bad)return;dye();key='';ready=1;sec.classList.remove('flat');fit();go()});
im.onload=()=>{dye();stage.prepend(cv);sec.classList.add('live');ready=1;fit();scr();pc=p;state();if(calm.matches){sec.classList.remove('live');sec.classList.add('calm');fit();still()}
  addEventListener('scroll',scr,{passive:true});new ResizeObserver(()=>{fit();scr();if(calm.matches)still()}).observe(stage);new IntersectionObserver(E=>{seen=E[0].isIntersecting;go()}).observe(stage);document.addEventListener('visibilitychange',go);calm.addEventListener('change',()=>location.reload());go()};
im.src=(document.body.dataset.r||'')+'a/co/bands.png';
sec.weave=v=>{p=pc=v;I=1;state();draw()};   // for stills
})();

// the rest of the page: the runner of the history, copy buttons, the coin
(()=>{const $=(q,r=document)=>r.querySelector(q),A=(q,r=document)=>[...r.querySelectorAll(q)],col=$('.col'),cor=$('.cor'),L=A('.col>li:not(.cor)');
if(col&&!matchMedia('(prefers-reduced-motion:reduce)').matches){col.classList.add('on');let t=0;const f=()=>{t=0;const r=col.getBoundingClientRect();if(r.bottom<-200&&cor.d)return;const y=Math.max(0,Math.min(r.height,innerHeight*.72-r.top));cor.d=1;cor.style.setProperty('--p',Math.round(y/2)*2+'px');for(const l of L)if(y>l.offsetTop+24)l.classList.add('lit')};const q=()=>{t=t||requestAnimationFrame(f)};addEventListener('scroll',q,{passive:true});addEventListener('resize',q);f()}
const T=$('.cotm');if(T&&!matchMedia('(prefers-reduced-motion:reduce)').matches){T.classList.add('roll');const R=[...T.children];let t=0;const f=()=>{t=0;const r=T.getBoundingClientRect();if(r.bottom<-300||r.top>innerHeight+200)return;for(const l of R){if(l.done)continue;const y=l.getBoundingClientRect().top,k=Math.max(0,Math.min(1,(innerHeight*.9-y)/(innerHeight*.42)));l.style.setProperty('--r',k.toFixed(3));l.classList.toggle('full',k>.62);l.done=k>=1}};const q=()=>{t=t||requestAnimationFrame(f)};addEventListener('scroll',q,{passive:true});addEventListener('resize',q);f()}
const put=async x=>{try{await navigator.clipboard.writeText(x)}catch(e){const a=document.createElement('textarea');a.value=x;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();document.execCommand('copy');a.remove()}};
A('.cosi dl>div').forEach(d=>d.addEventListener('click',e=>{if(!e.target.closest('a,button')&&!String(getSelection()))$('[data-cp]',d).click()}));
A('[data-cp]').forEach(b=>{if(b.closest('.cpb')){let t=0;b.addEventListener('click',async()=>{await put(b.dataset.cp);b.classList.add('ok');clearTimeout(t);t=setTimeout(()=>b.classList.remove('ok'),1600)});return}const was=b.textContent;let t=0;b.addEventListener('click',async()=>{await put(b.dataset.cp);b.textContent='Скопировано';b.classList.add('ok');clearTimeout(t);t=setTimeout(()=>{b.textContent=was;b.classList.remove('ok')},1600)})});
const c=$('#coin');if(c){let n=0;c.addEventListener('click',()=>{n++;c.firstElementChild.style.transform=`rotateY(${n*180}deg)`;c.setAttribute('aria-pressed',n%2?'true':'false')})}
})();

}catch(e){console.error(e)}
try{/* round 16: films are on the phone before you reach them. Everything within three screens is fetched two at a time and starts half a screen early, so nothing pops in */
(()=>{const ph=matchMedia('(max-width:740px)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches,V=[...document.querySelectorAll('video')].filter(v=>v.poster);
/* the poster is the first frame of the very film that will play */
V.forEach(v=>{if(v.dataset.p)v.poster=v.dataset.p+(ph?'-m.webp':'.webp')});
const c=navigator.connection;if(still||(c&&(c.saveData||/2g/.test(c.effectiveType||''))))return;
const url=v=>{const d=v.dataset;if(d.f)return ph&&d.fm||d.f;const b=d.v8||d.f6||d.r5||d.s;return b&&b.includes('/')?b+(ph?'-m.mp4':'.mp4'):null},Q=[];let n=0;
const far=v=>{const r=v.getBoundingClientRect();return r.top>innerHeight?r.top-innerHeight:r.bottom<0?-r.bottom*2:0};
/* close ones play while they load, the ones further down come whole */
const go=v=>{if(v.closest('.c6-silks'))return;if(!v.src){v.ctl&&v.ctl.abort();v.preload='auto';v.src=url(v)}if(v.paused){const p=v.play();p&&p.catch(()=>{})}};
const pump=()=>{while(n<2&&Q.length){Q.sort((a,b)=>far(a)-far(b));const v=Q.shift(),u=url(v);if(!u||v.src)continue;n++;let d=0;const end=()=>{if(!d){d=1;n--;pump()}};
 if(far(v)<innerHeight*.9){v.preload='auto';v.src=u;v.load();v.addEventListener('canplaythrough',end,{once:true});setTimeout(end,5000);continue}
 v.ctl=new AbortController();fetch(u,{signal:v.ctl.signal}).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{if(!v.src){v.preload='auto';v.addEventListener('error',()=>{if((v.src||'').startsWith('blob:')){v.src=u;v.load();if(v.dataset.near)go(v)}},{once:true});v.src=URL.createObjectURL(b.type?b:new Blob([b],{type:'video/mp4'}));v.load();if(v.dataset.near)go(v)}}).catch(()=>{}).finally(end)}};
const a=new IntersectionObserver(E=>{E.forEach(e=>{if(e.isIntersecting){a.unobserve(e.target);Q.push(e.target)}});pump()},{rootMargin:'300% 0px'}),b=new IntersectionObserver(E=>E.forEach(e=>{const v=e.target;v.dataset.near=e.isIntersecting?'1':'';if(e.isIntersecting)go(v);else if(v.src)v.pause()}),{rootMargin:'55% 0px'});
const W=V.filter(v=>url(v)),s=()=>W.forEach(v=>{a.observe(v);b.observe(v)});W.forEach(v=>{if(far(v)===0&&!v.closest('.c6-silks'))go(v)});
/* the film on the first screen goes first, the rest wait until it moves */
const t0=performance.now(),first=()=>{const N=[...document.querySelectorAll('video')].filter(v=>v.src&&far(v)===0&&v.getBoundingClientRect().width>9),T=performance.now()-t0;if(T>3500||(T>250&&N.every(v=>v.readyState>2)))s();else setTimeout(first,120)};setTimeout(first,120)})();

}catch(e){console.error(e)}
