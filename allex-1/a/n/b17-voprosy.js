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
try{// documents page: the search that forgives mistakes, the sheet viewer, the table with the loupe. voprosy.html uses the first two parts
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)'),clamp=(a,b,c)=>Math.max(b,Math.min(c,a));
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
// ---- search: word endings, one wrong letter, the wrong keyboard, words people use for the same thing
const nz=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-яәіңғүұқөһ0-9]+/g,' ').trim();
const stem=w=>{if(w.length<5||/\d/.test(w))return w;const r=w.replace(/(иями|ями|ами|ией|иям|ием|иях|ого|его|ому|ему|ыми|ими|ешь|ишь|ться|ать|ять|ить|еть|ов|ев|ей|ой|ый|ий|ая|яя|ое|ее|ые|ие|ую|юю|ом|ем|ам|ям|ах|ях|ию|ия|ии|ть|[аеиоуыьэюяй])$/,'');return r.length>2?r:w};
const near=(a,b)=>{const m=a.length,n=b.length,k=m>7?2:1;if(Math.abs(m-n)>k)return false;let p2=[],p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],p2[j-2]+1)}p2=p;p=c}return p[n]<=k};
const EN="qwertyuiop[]asdfghjkl;'zxcvbnm,.",RU='йцукенгшщзхъфывапролджэячсмитьбю',sw=s=>[...s.toLowerCase()].map(c=>{const i=EN.indexOf(c),j=RU.indexOf(c);return i>-1?RU[i]:j>-1?EN[j]:c}).join('');
const STOP=new Set('и в во на с со к ко о об от до по за из у а но не ни ли же бы это этот эта эти как что где чем или для при ваш ваши мне меня мой моя есть можно нужно the a'.split(' '));
const SAME=[['цен','стои','стоимост','скольк','дорог','дешев','прайс','почем'],['куп','заказ','приобре','магазин','каспи','kaspi','озон','ozon'],['достав','привез','курьер','получ','почт'],['поддел','фальш','контраф','левый','левак','паленк','оригинал','подлин','настоящ'],['сертификат','свидетельств','сгр','регистрац','документ','разрешен'],['завод','изготовител','производител','производств','китай','китайск'],['состав','ингредиент','компонент','трав','содерж'],['приним','прием','пить','дозиров','доз','курс','употреб'],['противопоказан','нельз','побоч','вред','аллерг','давлен'],['простат','простатит','аденом'],['форте','forte'],['импегр','импэгр','импергр','impegra'],['телефон','номер','позвон','звон','ватсап','вотсап','whatsapp','контакт','связ','напис']];
const words=s=>nz(s).split(' ').filter(Boolean).map(stem);
const prep=x=>x._w||(x._w=x.f.map(([t,w])=>[words(t),w]),x._c=(x.c||'').toLowerCase().replace(/[^a-zа-я0-9]/g,''),x._w);
function rank(L,q){const T0=nz(q).split(' ').filter(Boolean),T=T0.filter(t=>!STOP.has(t)),K0=T.length?T:T0;if(!K0.length)return[];
 const run=K=>L.map(x=>{const W=prep(x);let sum=0,miss=0;for(const raw of K){const t=stem(raw);let best=0;if(/\d/.test(raw)&&raw.length>1&&x._c.includes(raw))best=6;
   const alts=SAME.find(g=>g.some(a=>t.startsWith(a)||(t.length>3&&a.startsWith(t))));
   for(const[ws,w]of W){let b=0;for(const c of ws){if(c===t)b=Math.max(b,1);else if(c.startsWith(t))b=Math.max(b,t.length>2?.85:.6);else if(t.length>3&&c.includes(t))b=Math.max(b,.5);else if(t.length>3&&(near(t,c)||(c.length>t.length&&near(t,c.slice(0,t.length)))))b=Math.max(b,.42);else if(alts&&alts.some(a=>c.startsWith(a)))b=Math.max(b,.55)}best=Math.max(best,b*w)}
   if(best)sum+=best;else miss++}
  return !sum||miss&&(K.length<3||miss>K.length/2)?null:[sum/(1+miss*.7),x]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).map(a=>a[1]);
 let r=run(K0);if(!r.length){const s=nz(sw(q)).split(' ').filter(Boolean);if(s.length)r=run(s)}return r}
const mark=(node,text,q)=>{const K=[...new Set([...words(q),...words(sw(q))])].filter(t=>t.length>1&&!STOP.has(t));node.textContent='';text.split(/([\s«»,.?()]+)/).forEach(p=>{const n=stem(nz(p));if(n&&!STOP.has(nz(p))&&K.some(k=>n.startsWith(k)||(k.length>3&&near(k,n))))node.append(el('mark','',p));else node.append(p)})};
window.ALXF={rank,mark,nz};
// ---- one press copies, the button answers on its own place
document.addEventListener('click',async e=>{const b=e.target.closest('[data-cpy]');if(!b)return;const v=b.dataset.cpy;try{await navigator.clipboard.writeText(v)}catch(_){const t=el('textarea');t.value=v;t.style.cssText='position:fixed;opacity:0';(b.closest('dialog')||document.body).append(t);t.select();document.execCommand('copy');t.remove()}
 const s=$('span',b);if(!b._o)b._o=s.innerHTML;b.style.minWidth=b.offsetWidth+'px';b.classList.add('done');if(!$('.cpi',b))s.textContent='Скопировано';clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('done');s.innerHTML=b._o;b.style.minWidth=''},1600)});
// ---- the viewer
const raw=$('#shd');if(!raw)return;
const S=JSON.parse(raw.textContent),D=S.d,ORD=Object.keys(D),byKey=Object.fromEntries(ORD.map(k=>[D[k].k,k])),sv=$('#sv'),st=$('#svs'),pp=$('#svp'),im=$('#svi');
let F='',cur=null,n=1,from=null,fit={x:0,y:0,w:1,h:1},z={k:1,x:0,y:0},open=false,bw=0;
const VB={registration:'#05271D',trademarks:'#0B0D0D',authenticity:'#1A1209',production:'#3D0A12',guides:'#1A1209',company:'#0B0D0D'};
const url=(s,i,w)=>`a/dp/${s}-${i}-${w}.webp`,small=()=>innerWidth<1024,seen=r=>r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;
const layout=()=>{const[w,h]=D[cur].f[n-1],W=st.clientWidth,H=st.clientHeight,ph=innerWidth<600,px=ph?10:small()?40:44,t=ph?10:26,b=ph?64:small()?74:22,k=Math.min((W-2*px)/w,(H-t-b)/h);fit={w:w*k,h:h*k,x:(W-w*k)/2,y:t+(H-t-b-h*k)/2};pp.style.width=fit.w+'px';pp.style.height=fit.h+'px'};
const T=()=>`translate(${fit.x+z.x}px,${fit.y+z.y}px) scale(${z.k})`,top=()=>Math.min(5,Math.max(2.4,D[cur].f[n-1][0]/fit.w));
const hold=()=>{if(z.k<=1.001){z={k:1,x:0,y:0};return}const W=st.clientWidth,H=st.clientHeight,m=innerWidth<600?14:46;z.x=fit.w*z.k<=W-2*m?(W-fit.w*z.k)/2-fit.x:clamp(z.x,W-m-fit.x-fit.w*z.k,m-fit.x);z.y=fit.h*z.k<=H-2*m?(H-fit.h*z.k)/2-fit.y:clamp(z.y,H-m-fit.y-fit.h*z.k,m-fit.y)};
const sharp=()=>{const ws=D[cur].f[n-1][2],need=fit.w*z.k*Math.min(3,devicePixelRatio||1),w=ws.find(a=>a>=need*.94)||ws[ws.length-1],id=cur+n;if(w<=bw)return;const i=new Image;i.onload=()=>{if(id===cur+n&&w>bw){bw=w;im.src=i.src}};i.src=url(cur,n,w)};
const put=an=>{hold();const a=pp.style.transform;pp.style.transform=T();st.classList.toggle('z',z.k>1.01);$('#svo').disabled=z.k<=1.01;$('#svu').disabled=z.k>=top()-.01;$('#svfw').textContent=z.k>1.01?'Весь лист':'По ширине';$('.svz').classList.toggle('nfw',broad()<1.08);if(an&&!calm.matches)pp.animate([{transform:a},{transform:T()}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'});clearTimeout(put.t);put.t=setTimeout(sharp,an?60:140)};
const zoom=(k,cx,cy,an)=>{k=clamp(k,1,top());const x=(cx-fit.x-z.x)/z.k,y=(cy-fit.y-z.y)/z.k;z={k,x:cx-fit.x-x*k,y:cy-fit.y-y*k};put(an)};
const broad=()=>(st.clientWidth-88)/fit.w;   // the sheet as wide as the field, read from its top
const read=()=>Math.min(top(),innerWidth<600?2.7:2.3);
const src=(s,p)=>$$(`[data-sheet="${s}"]`).find(b=>+b.dataset.n===p&&b.offsetWidth&&b.classList.contains('sh')&&!b.closest('.off')&&!sv.contains(b)&&seen(b.getBoundingClientRect()))||null;
const spot=b=>{const r=b.getBoundingClientRect();let a=0,e=b;while(e&&e!==document.body){const m=getComputedStyle(e).transform;if(m!=='none'){const d=new DOMMatrix(m);a+=Math.atan2(d.b,d.a)}e=e.parentElement}return`translate(${r.left+r.width/2}px,${r.top+r.height/2}px) rotate(${a}rad) scale(${b.offsetWidth/fit.w}) translate(${-fit.w/2}px,${-fit.h/2}px)`};
const mid=()=>`translate(${fit.x+z.x+fit.w*z.k/2}px,${fit.y+z.y+fit.h*z.k/2}px) rotate(0rad) scale(${z.k}) translate(${-fit.w/2}px,${-fit.h/2}px)`;
function page(i,dir){const d=D[cur];n=clamp(i,1,d.f.length);z={k:1,x:0,y:0};layout();const ws=d.f[n-1][2],b=src(cur,n)||from,c=b&&+b.dataset.n===n&&b.dataset.sheet===cur&&($('img',b)||{}).currentSrc,m=c&&/-(\d+)\.webp$/.exec(c);if(m){bw=+m[1];im.src=c}else{bw=ws[0];im.src=url(cur,n,ws[0])}im.alt=d.t+', страница '+n;pp.classList.toggle('lo',cur==='cf'||cur==='ci');put();
 $('#svn').textContent=n+' из '+d.f.length;$('#svl').disabled=n<2;$('#svr').disabled=n>=d.f.length;$$('#svm button').forEach((x,j)=>{x.classList.toggle('on',j===n-1);x.setAttribute('aria-pressed',j===n-1)});jpg();
 if(dir&&!calm.matches)pp.animate([{transform:`translateX(${dir*70}px) rotate(${dir*1.5}deg) `+T(),opacity:.2},{transform:'translateX(0) rotate(0deg) '+T(),opacity:1}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'})}
// the sheet as a normal jpg, made on the spot from the largest picture
function jpg(){const a=$('#svj'),ws=D[cur].f[n-1][2];a.href=url(cur,n,ws[ws.length-1]);a.download=`ALLEX ${D[cur].t.replace(/ /g,' ').replace(/[«»]/g,'')}, лист ${n}.webp`}
$('#svj').addEventListener('click',e=>{if(!location.protocol.startsWith('http'))return;e.preventDefault();const a=e.currentTarget,i=new Image;i.onload=()=>{const c=el('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0);c.toBlob(b=>{const l=el('a');l.href=URL.createObjectURL(b);l.download=a.download.replace('.webp','.jpg');document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),9e3)},'image/jpeg',.92)};i.src=a.href});
const list=()=>ORD.filter(k=>!F||!D[k].p.length||D[k].p.includes(F));
function fill(){const d=D[cur];sv.style.setProperty('--vb',VB[d.g]);$('#svg').textContent=S.g[d.g];$('#svh').textContent=d.t;$('#svd').textContent=d.x;const l=$('#svf');l.textContent='';
 [['Номер',d.n,1],['Дата',d.d],['Кто выдал',d.o]].forEach(([a,v,c])=>{if(!v)return;const w=el('div'),t=el('dt','',a),b=el('dd');if(c){const x=$('#svc').content.firstElementChild.cloneNode(true);x.dataset.cpy=v;x.setAttribute('aria-label','Скопировать номер '+v);$('span',x).innerHTML=v.replace(/\.R\./,'.R.<wbr>');b.append(x)}else b.textContent=v;w.append(t,b);l.append(w)});
 const m=$('#svm');m.textContent='';m.hidden=d.f.length<2;if(d.f.length>1)d.f.forEach((f,i)=>{const b=el('button');b.type='button';const t=/^r[fip]$/.test(cur)?['Свидетельство','Состав'][i]:'';b.setAttribute('aria-label','Страница '+(i+1)+(t?', '+t.toLowerCase():''));const g=new Image(f[0],f[1]);g.src=url(cur,i+1,f[2][0]);g.alt='';b.append(g);if(t)b.append(el('span','',t));m.classList.toggle('nm',!!t);b.addEventListener('click',()=>page(i+1,i+1>n?1:-1));m.append(b)});
 $('.svz').classList.toggle('o1',d.f.length<2);const a=$('#sva');a.href=(d.l||S.u)+d.k+'.pdf';$('#svy').textContent='PDF, '+d.m;$('#svk').dataset.cpy=location.href.replace(/[^/]*(#.*)?$/,'')+'documents.html#'+d.k;
 const L=list(),i=L.indexOf(cur),go=(b,k,t)=>{b.textContent='';b.hidden=!k;if(!k)return;b.append(el('small','',t),el('b','',D[k].t));b.onclick=()=>show(k,1,null,1)};go($('#svb'),L.length>1?L[(i-1+L.length)%L.length]:0,'Предыдущий');go($('#svw'),L.length>1?L[(i+1)%L.length]:0,'Следующий')}
function show(s,p,b,sw){const was=open;cur=s;if(from)from.classList.remove('held');from=b;
 if(!was){open=true;$$('dialog[open]').forEach(x=>x.close());sv.classList.remove('bye');sv.showModal();document.documentElement.style.overflow='hidden';sv.scrollTop=0;$('#svx').focus({preventScroll:true})}
 fill();$('#svt').scrollTop=0;page(p||1,sw?1:0);
 if(sw){history.replaceState({...history.state},'','#'+D[s].k);if(small())sv.scrollTo({top:0,behavior:calm.matches?'auto':'smooth'})}
 if(b&&b.classList.contains('sh')&&!was){if(!calm.matches){const a=spot(b);st.classList.add('fly');const A=pp.animate([{transform:a},{transform:mid()}],{duration:480,easing:'cubic-bezier(.22,.9,.24,1)'});A.onfinish=A.oncancel=()=>st.classList.remove('fly')}b.classList.add('held')}
 else if(!was&&!calm.matches)pp.animate([{transform:'translateY(60px) '+T(),opacity:0},{transform:'translateY(0) '+T(),opacity:1}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'})}
function shut(){if(!open||sv.classList.contains('bye'))return;const b=from&&from.isConnected&&from.offsetWidth&&from.classList.contains('sh')&&seen(from.getBoundingClientRect())&&+from.dataset.n===n&&from.dataset.sheet===cur?from:src(cur,n);
 const end=()=>{open=false;sv.classList.remove('bye');st.classList.remove('fly');sv.close();document.documentElement.style.overflow='';$$('.sh.held').forEach(x=>x.classList.remove('held'));const f=from||b;from=null;if(f&&f.isConnected&&!f.closest('[hidden]'))f.focus({preventScroll:true})};
 if(calm.matches)return end();sv.classList.add('bye');if(from&&from!==b)from.classList.remove('held');
 if(b){if(sv.scrollTop)sv.scrollTop=0;const a=spot(b);b.classList.add('held');st.classList.add('fly');const A=pp.animate([{transform:mid()},{transform:a}],{duration:330,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});A.onfinish=()=>{end();A.cancel()}}
 else{const A=pp.animate([{opacity:1,transform:'translateY(0) '+T()},{opacity:0,transform:'translateY(40px) '+T()}],{duration:200,fill:'forwards'});A.onfinish=()=>{end();A.cancel()}}}
const openS=(s,p,b)=>{if(!D[s]||open)return;history.pushState({sv:s},'','#'+D[s].k);show(s,p,b)};
const close=()=>{if(!open)return;if(history.state&&history.state.sv)history.back();else{const g=document.getElementById(D[cur].g);history.replaceState(null,'',location.pathname+location.search+(g?'#'+D[cur].g:''));shut()}};
window.ALXS={open:openS,data:D,byKey,isOpen:()=>open};
document.addEventListener('click',e=>{const w=e.target.closest('.gd,.gx,.cs,.mcb'),b=e.target.closest('[data-sheet]')||!e.target.closest('a,button')&&!getSelection().toString()&&w&&($('.p1',w)||$('.sh',w));if(b&&!sv.contains(b)){e.preventDefault();openS(b.dataset.sheet,+b.dataset.n||1,b)}});
$('#svx').addEventListener('click',close);sv.addEventListener('cancel',e=>{e.preventDefault();close()});
sv.addEventListener('close',()=>{if(open){open=false;$$('.sh.held').forEach(x=>x.classList.remove('held'));from=null;if(history.state&&history.state.sv)history.back()}});
addEventListener('popstate',()=>{const k=byKey[decodeURIComponent(location.hash.slice(1))];if(k&&!open){if(!(history.state&&history.state.sv))history.replaceState({sv:k},'',location.href);show(k,1,src(k,1))}else if(!k&&open)shut();else if(k&&open&&k!==cur)show(k,1,null)});
$('#svl').addEventListener('click',()=>page(n-1,-1));$('#svr').addEventListener('click',()=>page(n+1,1));$('#svu').addEventListener('click',()=>zoom(z.k*1.6,st.clientWidth/2,st.clientHeight/2,1));$('#svfw').addEventListener('click',()=>z.k>1.01?zoom(1,st.clientWidth/2,0,1):zoom(broad(),st.clientWidth/2,fit.y,1));$('#svo').addEventListener('click',()=>zoom(z.k/1.6<1.12?1:z.k/1.6,st.clientWidth/2,st.clientHeight/2,1));
sv.addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&n<D[cur].f.length)page(n+1,1);else if(e.key==='ArrowLeft'&&n>1)page(n-1,-1);else if(e.key==='+'||e.key==='=')$('#svu').click();else if(e.key==='-')$('#svo').click()});
addEventListener('resize',()=>{if(open){z={k:1,x:0,y:0};layout();put()}});
// press zooms at the finger, drag moves, two fingers zoom, a sideways swipe turns the page
{const pt=new Map;let d0=0,k0=1,mv=0,sx=0,sy=0,hit=false,wt=0;const at=e=>{const r=st.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 st.addEventListener('pointerdown',e=>{if(e.button)return;pt.set(e.pointerId,at(e));if(pt.size===1){mv=0;[sx,sy]=at(e);hit=pp.contains(e.target);try{st.setPointerCapture(e.pointerId)}catch(_){}}if(pt.size===2){const[a,b]=[...pt.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);k0=z.k;mv=99}st.classList.add('g')});
 st.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;const o=pt.get(e.pointerId),p=at(e);pt.set(e.pointerId,p);if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zoom(k0*d/d0,(a[0]+b[0])/2,(a[1]+b[1])/2);return}mv=Math.max(mv,Math.hypot(p[0]-sx,p[1]-sy));if(z.k>1.01){z.x+=p[0]-o[0];z.y+=p[1]-o[1];put()}else if(mv>6&&e.pointerType!=='mouse')pp.style.transform=`translateX(${(p[0]-sx)*.7}px) `+T()});
 const up=e=>{if(!pt.has(e.pointerId))return;const p=pt.get(e.pointerId);pt.delete(e.pointerId);if(pt.size)return;st.classList.remove('g');const dx=p[0]-sx,dy=p[1]-sy;if(e.type==='pointercancel')return put();
  if(mv<7){if(!hit)return close();z.k>1.01?zoom(1,p[0],p[1],1):zoom(read(),p[0],p[1],1)}else if(z.k<=1.01){if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.4){const t=n+(dx<0?1:-1);if(t>=1&&t<=D[cur].f.length)return page(t,dx<0?1:-1)}put(1)}};
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 st.addEventListener('wheel',e=>{if(small()&&!e.ctrlKey&&z.k<=1.01)return;e.preventDefault();const[x,y]=at(e);if(e.ctrlKey)return zoom(z.k*Math.exp(-e.deltaY*.012),x,y);const now=performance.now(),g=now-wt<240;wt=now;if(z.k<=1.01){if(!g)zoom(read(),x,y,1),st._z=now;return}if(g&&now-st._z<420)return;z.x-=e.deltaX;z.y-=e.deltaY;put()},{passive:false})}
// ---- documents page only
const tb=$('#tb');const boot=()=>{const k=byKey[decodeURIComponent(location.hash.slice(1))];if(k){document.getElementById(D[k].g)?.scrollIntoView();show(k,1,null)}};
if(!tb)return boot();
const A=$$('.tpp',tb),lp=$('#lp'),li=$('.lpi',lp),W0=+tb.style.getPropertyValue('--w'),Z=2.1;let B=[],mx=0,my=0,tx=0,ty=0,busy=0,inView=true,over=false,t0=0,drag=null,back=0;
const wake=i=>{if(i.dataset.src){i.srcset=i.dataset.srcset;i.src=i.dataset.src;delete i.dataset.src;delete i.dataset.srcset}},va=(a,k)=>parseFloat(a.style.getPropertyValue(k));
// inside the glass lies the same table, larger. A paper gets its sharp picture when the glass slows down over it
const same=()=>B.forEach(c=>{c.style.cssText=c._a.style.cssText;c.className=c._a.className}),size=()=>{li.style.width=tb.clientWidth+'px';li.style.height=tb.clientHeight+'px'};
const twin=()=>{B=A.map(a=>{const c=el('div'),i=new Image,g=$('img',a);i.alt='';i.width=g.width;i.height=g.height;c.append(i);c._i=i;c._a=a;li.append(c);return c});li.style.setProperty('--w',W0);li.style.containerType='size';same();size()};
const lens=(c,slow)=>{const g=$('img',c._a);if(!g.currentSrc)return;if(!c._s){c._s=1;c._i.src=g.currentSrc}if(!slow)return;c._f=1;const s=c._a.dataset.sheet,p=+c._a.dataset.n,ws=D[s].f[p-1][2],need=c._a.offsetWidth*Z*Math.min(2,devicePixelRatio||1),w=ws.find(a=>a>=need*.9)||ws[ws.length-1],h=new Image;h.onload=()=>c._i.src=h.src;h.src=url(s,p,w)};
const NUM={'':['rf',1,.482,.265],forte:['rf',1,.482,.265],impegra:['ri',1,.482,.284],'prostate-complex':['rp',1,.482,.265]};
const point=(a,u,v)=>{const w=a.offsetWidth,h=a.offsetHeight,x=va(a,'--x')/100*tb.clientWidth+w/2,y=va(a,'--y')/100*tb.clientHeight+h/2,r=va(a,'--r')*Math.PI/180,p=(u-.5)*w,q=(v-.5)*h;return[x+p*Math.cos(r)-q*Math.sin(r),y+p*Math.sin(r)+q*Math.cos(r)]};
const rest=t=>{const[s,p,u,v]=NUM[F],a=A.find(x=>x.dataset.sheet===s&&+x.dataset.n===p);return point(a,u+(calm.matches?0:Math.sin(t/2600)*.01),v)};
const frame=t=>{busy=0;if(!inView||document.hidden||tb.hidden||open){mx||(mx=tx);return}if(!over&&!drag)[tx,ty]=rest(t-t0);const e=over||drag?.34:.09;mx+=(tx-mx)*e;my+=(ty-my)*e;const L=lp.offsetWidth;lp.style.transform=`translate(${mx-L/2}px,${my-L/2}px)`;li.style.transform=`translate(${L/2-mx*Z}px,${L/2-my*Z}px) scale(${Z})`;
 const R=L/2/Z+14,slow=Math.hypot(tx-mx,ty-my)<70;B.forEach(c=>{const a=c._a;if(c._f||a.classList.contains('off'))return;const x=va(a,'--x')/100*tb.clientWidth,y=va(a,'--y')/100*tb.clientHeight;if(mx>x-R&&mx<x+a.offsetWidth+R&&my>y-R&&my<y+a.offsetHeight+R)lens(c,slow&&(!small()||mx>x&&mx<x+a.offsetWidth&&my>y&&my<y+a.offsetHeight))});
 if(!calm.matches||Math.abs(tx-mx)+Math.abs(ty-my)>.4)tick()};
const tick=()=>{if(!busy)busy=requestAnimationFrame(frame)};
sv.addEventListener('close',tick);
const loc=e=>{const r=tb.getBoundingClientRect();return[clamp(e.clientX-r.left,-20,r.width+20),clamp(e.clientY-r.top,-20,r.height+20)]};
const rests=()=>{over=false;t0=performance.now();tb.classList.remove('on');tick()};
tb.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;over=true;tb.classList.add('on');clearTimeout(back);[tx,ty]=loc(e);tick()});tb.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;clearTimeout(back);back=setTimeout(rests,500)});
if(matchMedia('(pointer:coarse)').matches){lp.style.pointerEvents='auto';lp.style.touchAction='none';lp.addEventListener('pointerdown',e=>{const p=loc(e);drag={x:p[0]-mx,y:p[1]-my,m:0,s:p};tx=mx;ty=my;try{lp.setPointerCapture(e.pointerId)}catch(_){}clearTimeout(back)});lp.addEventListener('pointermove',e=>{if(!drag)return;const p=loc(e);drag.m=Math.max(drag.m,Math.hypot(p[0]-drag.s[0],p[1]-drag.s[1]));tx=clamp(p[0]-drag.x,0,tb.clientWidth);ty=clamp(p[1]-drag.y,0,tb.clientHeight);tick()});
 const f=e=>{if(!drag)return;const d=drag;drag=null;over=true;clearTimeout(back);back=setTimeout(rests,3200);if(d.m<7&&e.type==='pointerup'){lp.style.pointerEvents='none';const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-sheet]');lp.style.pointerEvents='auto';if(b)openS(b.dataset.sheet,+b.dataset.n,b)}};lp.addEventListener('pointerup',f);lp.addEventListener('pointercancel',f)}
new IntersectionObserver(E=>{inView=E[0].isIntersecting;if(inView)tick()}).observe(tb);document.addEventListener('visibilitychange',()=>document.hidden||tick());addEventListener('resize',()=>{size();tick()});
{const s=()=>{twin();mx=tb.clientWidth*1.05;my=tb.clientHeight*.1;t0=performance.now();lp.classList.add('in');tick()};document.readyState==='complete'?s():addEventListener('load',s)}
// a formula deals its own papers and leaves only them on the page
const PX=$$('[data-p]').filter(x=>!x.closest('dialog')),AUTO=$$('.auc'),NAME=S.f;
function deal(){A.forEach(a=>{const p=JSON.parse(a.dataset.pos)[F],i=$('img',a);if(p){wake(i);a.style.setProperty('--x',p[0]);a.style.setProperty('--y',p[1]);a.style.setProperty('--r',p[2]+'deg');a.style.zIndex=p[3]+1;a.style.transitionDelay=p[3]*45+'ms';a.classList.remove('off');a.removeAttribute('tabindex')}else if(!a.classList.contains('off')){a.style.setProperty('--x',va(a,'--x')<40?-60:110);a.style.transitionDelay='';a.classList.add('off');a.tabIndex=-1}});same();t0=performance.now();tick()}
const many=(c,a,b,d)=>c%10===1&&c%100!==11?a:c%10>1&&c%10<5&&(c%100<10||c%100>20)?b:d;
function setF(k){const bar=$('#db'),low=bar.getBoundingClientRect().top<=$('.top').offsetHeight+2,sec=low&&$$('.dg').find(s=>s.getBoundingClientRect().bottom>innerHeight*.4);F=F===k?'':k;
 $$('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===F));PX.forEach(x=>{const l=x.dataset.p.split(' ').filter(Boolean);x.classList.toggle('nil',!!F&&l.length>0&&!l.includes(F))});AUTO.forEach(x=>x.classList.toggle('nil',[...x.children].every(c=>c.classList.contains('nil'))));
 $$('.dg').forEach(s=>{const p=$$('[data-p]',s);s.classList.toggle('nil',p.length>0&&p.every(x=>x.classList.contains('nil')))});$$('.dcb nav a').forEach(a=>a.classList.toggle('nil',$(a.getAttribute('href')).classList.contains('nil')));
 $('.rgg').classList.toggle('one',!!F);$('.gdg').classList.toggle('few',!!F);const m=$$('.mcs>div'),on=m.filter(y=>!y.classList.contains('nil')).length;m.forEach(x=>x.classList.toggle('solo',on===1));
 const c=list().length;$('#arc').textContent=F?`Показать ${c} ${many(c,'документ','документа','документов')}, ${NAME[F]}`:`Показать все ${ORD.length} документов`;deal();
 if(low){const t=sec&&!sec.classList.contains('nil')?sec:$('#registration'),r=document.documentElement;r.style.scrollBehavior='auto';scrollBy(0,t.getBoundingClientRect().top-$('.top').offsetHeight-bar.offsetHeight+1);r.style.scrollBehavior=''}}
$$('[data-f]').forEach(b=>b.addEventListener('click',()=>{if(q.value){q.value='';find()}setF(b.dataset.f)}));
// search deals what it found on the same table
const q=$('#sq'),fr=$('#fr'),IDX=ORD.map(k=>{const d=D[k];return{id:k,c:d.n+' '+d.x,f:[[d.t,5],[d.s,3],[d.w,3.5],[d.o,1.5],[d.x,1],[d.p.map(x=>NAME[x]).join(' '),2.5],[d.n+' '+d.d,2]]}});let hits=[];
const paper=(k,w)=>{const d=D[k],b=el('button','sh'+(k==='cf'||k==='ci'?' lo':'')),i=new Image(d.f[0][0],d.f[0][1]);b.type='button';b.dataset.sheet=k;b.dataset.n=1;b.setAttribute('aria-label','Открыть, '+d.t);i.sizes=w+'px';i.srcset=d.f[0][2].slice(0,2).map(x=>url(k,1,x)+' '+x+'w').join(', ');i.alt='';b.append(i);return b};
function find(){const v=q.value.trim();$('#sqx').hidden=!v;fr.hidden=!v;tb.hidden=!!v;$('#arn').classList.toggle('mute',!!v);$('#stol').classList.toggle('find',!!v);if(!v){hits=[];tick();return}hits=rank(IDX,v).map(x=>x.id);fr.textContent='';fr.dataset.n=Math.min(hits.length,9);fr.toggleAttribute('data-many',hits.length>8);
 if(!hits.length){const b=el('div','no');b.append(el('h2','','Такого листа нет'),el('p','','Попробуй короче или одно из этих слов.'));const r=el('div','bs');['состав','печать завода','48144','подделка'].forEach(t=>{const x=el('button','bt ln',t);x.type='button';x.addEventListener('click',()=>{q.value=t;find()});r.append(x)});b.append(r);fr.append(b);return}
 hits.slice(0,12).forEach((k,i)=>{const c=el('div','fi');c.style.setProperty('--i',i);c.style.setProperty('--r',[-2,1.4,-.8,2.2,-1.6,.9][i%6]+'deg');const b=el('b'),s=el('small');s.innerHTML=(D[k].n||D[k].s).replace('.R.','.R.<wbr>').replace('/','/<wbr>');mark(b,D[k].t,v);c.append(paper(k,215),b,s);fr.append(c)})}
q.addEventListener('input',find);q.addEventListener('keydown',e=>{if(e.key==='Enter'&&hits.length){e.preventDefault();openS(hits[0],1,$('[data-sheet]',fr))}if(e.key==='Escape'&&q.value){q.value='';find()}});$('#sqx').addEventListener('click',()=>{q.value='';find();q.focus()});
// the bar knows where you are
{const L=$$('.dcb nav a'),nv=$('.dcb nav'),on=id=>L.forEach(a=>{const o=a.getAttribute('href')==='#'+id;if(o&&!a.classList.contains('on')){const p=[...nv.children].filter(x=>x.offsetWidth),S=p.map(x=>x.offsetLeft-nv.offsetLeft-parseFloat(getComputedStyle(nv).paddingLeft)),i=p.indexOf(a),w=nv.scrollWidth-nv.clientWidth;nv.scrollTo({left:i===p.length-1?w:Math.max(0,...S.filter(x=>x<=Math.min(S[Math.max(0,i-1)],w+1))),behavior:calm.matches?'auto':'smooth'})}a.classList.toggle('on',o)}),o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting)on(e.target.id)}),{rootMargin:'-42% 0px -56% 0px'});nv.addEventListener('scroll',()=>nv.classList.toggle('sc',nv.scrollLeft>6),{passive:true});$$('.dg,#stol').forEach(s=>o.observe(s))}
// the ribbon is pulled out to its last day
{const w=$('.tml'),nw=$('#now'),d=new Date,y=d.getFullYear()+(d-new Date(d.getFullYear(),0,1))/31557600000,a=+nw.dataset.y0,b=+nw.dataset.y1;nw.style.left=clamp((y-a)/(b-a)*100,0,99)+'%';if(!calm.matches){w.classList.add('ribs');const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.35});$$('.trm',w).forEach(t=>o.observe(t));const m=$('#mtc');m.classList.add('go');o.observe(m)}}
boot()})();

}catch(e){console.error(e)}
try{// questions page: one press on a question brings its cloth with the answer. docs.js goes before it (ALXF search, ALXS sheet viewer)
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)'),wide=matchMedia('(min-width:1024px)'),H=document.documentElement;
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const A=$$('.aqa'),box=$('#aql'),q=$('#aq'),all=$('#aqo'),res=$('#aqr');let cur=$('.aqa.on'),over=false,back=null;document.body.classList.add('jq');
const id=()=>decodeURIComponent(location.hash.slice(1)),art=k=>A.find(a=>a.id===k),links=()=>$$('a[href^="#v-"]',box);
const sign=()=>links().forEach(a=>{const o=(wide.matches||over)&&a.hash==='#'+cur.id;a.classList.toggle('on',o);o?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
let topic=()=>{},hits=[];
// while a search is on, earlier and later walk through what was found
function near(){const L=hits.length>1&&hits.some(h=>h.a===cur)?hits.map(h=>h.a):A,i=L.indexOf(cur);$$('.aqf a',cur).forEach((a,j)=>{const n=L[(i+(j?1:-1)+L.length)%L.length];a.setAttribute('href','#'+n.id);$('b',a).textContent=$('h2',n).textContent})}
function show(n,an){if(n&&n!==cur){$$('.aqa.was').forEach(x=>x.classList.remove('was'));$$('.aqa.in').forEach(x=>x.classList.remove('in'));cur.classList.remove('on');
  if(an&&wide.matches&&!calm.matches){const p=cur;p.classList.add('was');n.classList.add('in');n.addEventListener('animationend',e=>{if(e.target===n)p.classList.remove('was')},{once:false});clearTimeout(show.t);show.t=setTimeout(()=>{p.classList.remove('was');n.classList.remove('in')},1100)}
  n.classList.add('on');n.scrollTop=0;cur=n;near();const c=$('[data-w]',n);setTimeout(()=>c&&c.hit&&c.hit(),90)}sign();if(wide.matches)topic(cur.id.split('-')[1])}
// phone and tablet: the answer comes over the list, back returns to the same place
const rest=()=>[box,$('.top'),$('.dend'),$('footer')].filter(Boolean);
function lift(){if(over)return;over=true;clearTimeout(lift.t);H.classList.add('aqv0');void $('#aqs').offsetWidth;H.classList.add('aqv1');rest().forEach(x=>x.inert=true);$('.aqz',cur).focus({preventScroll:true})}
function drop(){if(!over)return;over=false;H.classList.remove('aqv1');rest().forEach(x=>x.inert=false);clearTimeout(lift.t);lift.t=setTimeout(()=>{if(!over)H.classList.remove('aqv0')},calm.matches?0:350);sign();const a=links().find(a=>a.hash==='#'+cur.id&&a.offsetWidth);(a||q).focus({preventScroll:true});if(a){const r=a.getBoundingClientRect();if(r.top<190||r.bottom>innerHeight-10)a.scrollIntoView({block:'center'})}}
function close(){if(history.state&&history.state.aq)history.back();else{history.replaceState(null,'',location.pathname+location.search);drop()}}
function go(n){if(!n)return;if(wide.matches){show(n,1);history.replaceState(history.state,'','#'+n.id);const a=links().find(a=>a.hash==='#'+n.id&&a.offsetWidth);if(a&&(a.getBoundingClientRect().top<230||a.getBoundingClientRect().bottom>innerHeight-10)){const g=a.closest('.aqg1'),t=g&&a.getBoundingClientRect().bottom-g.getBoundingClientRect().top<innerHeight-300?g:a;t.scrollIntoView({block:t===a?'nearest':'start',behavior:calm.matches?'auto':'smooth'})}return}
  show(n);if(over){history.replaceState(history.state,'','#'+n.id);$('.aqz',n).focus({preventScroll:true})}else{history.pushState({aq:n.id},'','#'+n.id);lift()}}
document.addEventListener('click',e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey)return;const a=e.target.closest('a[href^="#v-"]');if(a){e.preventDefault();go(art(a.hash.slice(1)));return}if(e.target.closest('.aqz'))close()});
addEventListener('popstate',()=>{const n=art(id());if(n){show(n);if(!wide.matches)lift()}else if(!(window.ALXS&&ALXS.byKey[id()]))drop()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&over&&!$('dialog[open]'))close()});
wide.addEventListener('change',()=>{if(wide.matches&&over){over=false;H.classList.remove('aqv0','aqv1');rest().forEach(x=>x.inert=false)}sign()});
// a topic brings its first question along on a wide screen
$$('#aqn a').forEach(a=>a.addEventListener('click',()=>{if(q.value){q.value='';find()}if(wide.matches)show($('.aqa[id^="v-'+a.hash.slice(1)+'-"]'),1)}));
{const L=$$('#aqn a'),nv=$('#aqn'),on=k=>L.forEach(a=>{const o=a.hash==='#'+k;if(o&&!a.classList.contains('on')&&nv.scrollWidth>nv.clientWidth){const p=[...nv.children].filter(x=>x.offsetWidth),S=p.map(x=>x.offsetLeft-nv.offsetLeft-parseFloat(getComputedStyle(nv).paddingLeft)),i=p.indexOf(a),w=nv.scrollWidth-nv.clientWidth;nv.scrollTo({left:i===p.length-1?w:Math.max(0,...S.filter(x=>x<=Math.min(S[Math.max(0,i-1)],w+1))),behavior:calm.matches?'auto':'smooth'})}a.classList.toggle('on',o)});topic=on;const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting&&!wide.matches)on(e.target.id)}),{rootMargin:'-42% 0px -56% 0px'});nv.addEventListener('scroll',()=>nv.classList.toggle('sc',nv.scrollLeft>6),{passive:true});$$('.aqg1').forEach(s=>o.observe(s))}
// search: people's words, one typo, the wrong keyboard. The first answer opens by itself on a wide screen
const F=window.ALXF,S=window.ALXS,IDX=A.map(a=>({a,f:[[$('h2',a).textContent,5],[a.dataset.o,3.5],[a.dataset.k,3.5],[$('.aqm',a).textContent,1]]})),
 DOC=S?Object.keys(S.data).map(k=>{const d=S.data[k];return{k,c:d.n+' '+d.x,f:[[d.t,5],[d.s,3],[d.w,3.5],[d.n+' '+d.d,2]]}}):[],
 PRO=[['forte','форте forte сила императора жёлтая'],['impegra','импегра impegra'],['prostate-complex','простата простейт prostate complex комплекс']].map(([k,w])=>({k,f:[[w,5]]}));let tm;
function find(){const v=q.value.trim();$('#aqx').hidden=!v;all.hidden=!!v;res.hidden=!v;$('#aqn').classList.toggle('mute',!!v);res.textContent='';if(!v){hits=[];near();sign();return}
 hits=F.rank(IDX,v).slice(0,8);const d=F.rank(DOC,v).slice(0,4),p=F.rank(PRO,v);
 if(hits.length){const u=el('ul');hits.forEach(h=>{const s=links().find(a=>a.hash==='#'+h.a.id).cloneNode(true),l=el('li');F.mark($('span',s),$('span',s).textContent,v);l.append(s);u.append(l)});res.append(u);clearTimeout(tm);if(wide.matches)tm=setTimeout(()=>hits.length&&show(hits[0].a,1),160)}
 else{const b=el('div','aqe'),w=el('a','bt dk','Спросить в WhatsApp');w.href=$('.dend a').href.split('?')[0]+'?text='+encodeURIComponent('Здравствуйте. Вопрос с сайта: '+v);w.target='_blank';w.rel='noopener';b.append(el('h2','','Такого ответа пока нет'),el('p','',d.length||p.length?'Посмотри ниже или спроси нас, ответим лично.':'Спроси нас, ответим лично.'),w);res.append(b)}
 if(p.length){res.append(el('h2','',p.length>1?'Формулы':'Формула'));p.forEach(x=>res.append($(`template[data-pk="${x.k}"]`).content.cloneNode(true)))}
 if(d.length){const cr=/^Свидетельство\s+на\s+/,two=d.filter(x=>cr.test(S.data[x.k].t)),put=(h,L,cut)=>{if(!L.length)return;res.append(el('h2','',h));const g=el('div','aqd');g.style.setProperty('--n',Math.max(3,L.length));L.forEach(x=>{const D=S.data[x.k],f=D.f[0],c=el('div'),b=el('button','sh'),i=new Image(f[0],f[1]);b.type='button';b.dataset.sheet=x.k;b.dataset.n=1;b.setAttribute('aria-label','Открыть, '+D.t);i.alt='';i.src=`a/dp/${x.k}-1-${f[2][0]}.webp`;b.append(i);c.append(b,cut?D.t.replace(cr,''):D.t);g.append(c)});res.append(g)};
  if(two.length>1){put('Свидетельства',two,1);put(d.length-two.length>1?'Ещё документы':'Ещё документ',d.filter(x=>!two.includes(x)))}else put('Документы',d)}
 near();sign()}
q.addEventListener('input',find);$('#aqx').addEventListener('click',()=>{q.value='';find();q.focus()});
q.addEventListener('focus',()=>{if(!wide.matches&&box.getBoundingClientRect().top>-40){const y=$('.aqs1').getBoundingClientRect().top-$('.top').offsetHeight;if(y>4)scrollBy({top:y,behavior:calm.matches?'auto':'smooth'})}});
q.addEventListener('keydown',e=>{const L=links().filter(a=>a.offsetWidth);if(e.key==='Enter'){e.preventDefault();clearTimeout(tm);const a=hits.length?hits.find(h=>wide.matches&&h.a===cur)||hits[0]:null;if(a){go(a.a);if(!wide.matches)q.blur();else cur.focus({preventScroll:true})}}
 if((e.key==='ArrowDown'||e.key==='ArrowUp')&&wide.matches&&L.length){e.preventDefault();clearTimeout(tm);const i=L.findIndex(a=>a.hash==='#'+cur.id),n=L[(i+(e.key==='ArrowDown'?1:-1)+L.length)%L.length];go(art(n.hash.slice(1)));q.focus({preventScroll:true})}
 if(e.key==='Escape'&&q.value){q.value='';find()}});
// arriving with a link to one question or to a topic
{const k=id(),n=art(k);if(n){show(n);if(!wide.matches)lift();else{H.style.scrollBehavior='auto';scrollTo(0,0);const a=links().find(a=>a.hash==='#'+k);requestAnimationFrame(()=>{if(a.getBoundingClientRect().bottom>innerHeight-10)a.scrollIntoView({block:'center'});H.style.scrollBehavior=''})}}
 else if(k&&wide.matches){const f=$('.aqa[id^="v-'+CSS.escape(k)+'-"]');if(f)show(f)}sign();if(wide.matches)topic(cur.id.split('-')[1])}})();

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
