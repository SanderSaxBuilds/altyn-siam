try{/* round 17, Prostate: a photographed dashboard. Every needle turns in the plane of its own dial */
(()=>{const r=document.querySelector('.r17-to');if(!r)return;const q=r.querySelector('p'),B=[...r.querySelectorAll('button')],still=matchMedia('(prefers-reduced-motion:reduce)').matches,N=[...r.querySelectorAll('[data-n]')].map(e=>({e,s:+e.dataset.s,k:e.dataset.n==='big'?70:120,d:e.dataset.n==='big'?8:10,a:0,v:0,g:0}));let run=0,last=0;
const put=n=>n.e.setAttribute('transform','rotate('+(n.s*n.a).toFixed(2)+')');
const tick=m=>{const d=Math.min(33,m-last)/1000;last=m;let mv=0;for(const n of N){for(let i=0;i<4;i++){const h=d/4;n.v+=(n.k*(n.g-n.a)-n.d*n.v)*h;n.a+=n.v*h}if(n.a<-.012){n.a=-.012;n.v*=-.2}if(Math.abs(n.g-n.a)>.0008||Math.abs(n.v)>.002)mv=1;else n.a=n.g;put(n)}if(mv)requestAnimationFrame(tick);else run=0};
const go=()=>{if(still){N.forEach(n=>{n.a=n.g;put(n)});return}if(!run){run=1;last=performance.now();requestAnimationFrame(tick)}};
const on=i=>B[i].getAttribute('aria-pressed')==='true';
const set=()=>{const c=[0,1,2].filter(on).length,me=on(3);N[0].g=c*.143+(me?.571:0);[0,1,2].forEach(i=>N[i+1].g=on(i)?1:0);
const t=!c&&!me?'Что из этого ты проверял в\u00a0этом году?':me&&c===3?'Полный порядок. Можно ехать дальше':me?'Себя проверил. Это уже больше половины':c===3?'Машина как новая. Остался хозяин':'Хорошо. Что ещё?';if(q.textContent!==t)q.textContent=t;go()};
const flip=i=>{B[i].setAttribute('aria-pressed',!on(i));navigator.vibrate&&navigator.vibrate(12);set()};B.forEach((b,i)=>b.onclick=()=>flip(i));r.querySelectorAll('[data-g]').forEach(e=>e.addEventListener('click',()=>flip(+e.dataset.g)));N.forEach(put);
/* the key is turned: every needle runs to the end and falls back, as in every car */
if(!still)new IntersectionObserver((E,o)=>{if(!E[0].isIntersecting)return;o.disconnect();if(B.some((b,i)=>on(i)))return;N.forEach(n=>n.g=1);go();setTimeout(set,700)},{threshold:.6}).observe(r.querySelector('svg'))})();

}catch(e){console.error(e)}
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
try{/* ALLEX, second version of the inside pages, 28.12.2026 */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg',el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const phone=()=>innerWidth<740,seen=(e,f,m='0px')=>{let on=false;new IntersectionObserver(E=>{const v=E[E.length-1].isIntersecting;if(v!==on){on=v;f(v)}},{rootMargin:m}).observe(e)};
$$('video[data-r5]').forEach(v=>{if(still)return;v.muted=true;seen(v,on=>{if(on){if(!v.src)v.src=v.dataset.r5+(phone()?'-m.mp4':'.mp4');const p=v.play();p&&p.catch(()=>{})}else if(v.src)v.pause()},'200px 0px')});
const loop=(e,f)=>{let id=0,t0=0,T=0;const k=n=>{T+=Math.min((n-t0)/1000,.1);t0=n;f(T);id=requestAnimationFrame(k)};f(0);if(!still)seen(e,on=>{cancelAnimationFrame(id);if(on){t0=performance.now();id=requestAnimationFrame(k)}})};
/* two people take the long way home */
{const p=$('#r5road'),s=$('.i-road');if(p&&s){const L=p.getTotalLength(),C=$$('.x5two circle',s),E=s.getBoundingClientRect;const at=(d,o)=>{const a=p.getPointAtLength(d),b=p.getPointAtLength(d+2),n=Math.hypot(b.x-a.x,b.y-a.y)||1;return[a.x-(b.y-a.y)/n*o,a.y+(b.x-a.x)/n*o]};
 loop(s,t=>{const c=(t+7)%34,q=Math.min(1,c/29),d=q*(L-4),o=Math.min(1,c/1.5,(34-c)/2.5);C.forEach((x,i)=>{const[a,b]=at(Math.max(0,d-i*17),i?9:-9);x.setAttribute('cx',a);x.setAttribute('cy',b);x.style.opacity=o})})}}
/* one message at a time */
{const n=$('.i-note');if(n&&$('.r5l',n)){const q=$('.x5q',n),a=$('.r5b',n),W=[q.textContent,'Надень то платье. Остальное я\u00a0уже придумал.','Сегодня ужин с\u00a0меня. Телефоны сдаём на\u00a0входе.'];let i=0;const link=()=>a.href='https://wa.me/?text='+encodeURIComponent(W[i].replace(/\u00a0/g,' '));link();$('.r5l',n).onclick=()=>{i=(i+1)%W.length;q.classList.add('x5o');setTimeout(()=>{q.textContent=W[i];q.classList.remove('x5o');link()},still?0:330)}}}
/* the sun goes over the box, breakfast to supper */
{const d=$('.p-day');if(d){const s=$('.x5sun',d),p=$('path',d),v=$('svg',d);let r,b;const m=()=>{b=v.getBoundingClientRect();r=d.getBoundingClientRect()};m();addEventListener('resize',m);const L=p.getTotalLength();
 loop(d,t=>{m();const c=(t/46+.30)%1,q=.06+.88*c,a=p.getPointAtLength(q*L);s.style.transform=`translate(${b.left-r.left+a.x/1000*b.width}px,${b.top-r.top+a.y/560*b.height}px)`;s.style.opacity=Math.min(1,c*14,(1-c)*14)})}}
/* roots run from the foot of the box to every plant and to the tablet, and take turns to pull back and grow */
{const E=$('.p-earth');if(E){let svg,w0=0;const build=()=>{const R=E.getBoundingClientRect(),W=R.width,H=R.height;if(Math.abs(W-w0)<2&&svg)return;w0=W;svg&&svg.remove();svg=el('svg',{viewBox:`0 0 ${W} ${H}`,'aria-hidden':'true'},E);
 let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,k=W<740?1:Math.min(1.9,W/900),box=$('.p-day figure').getBoundingClientRect(),x0=box.left-R.left+box.width*.5;
 const walk=(a,b,am,n)=>{const f=[rnd()*6,rnd()*6,rnd()*6],P=[];for(let i=0;i<=n;i++){const t=i/n,e=Math.sin(Math.PI*t)**.7,s=t*t*(3-2*t),dx=b[0]-a[0],dy=b[1]-a[1];P.push([a[0]+dx*s+am*e*(Math.sin(t*7+f[0])*.6+Math.sin(t*15+f[1])*.28+Math.sin(t*33+f[2])*.10),a[1]+dy*t+am*e*.22*Math.sin(t*19+f[1])])}return P},
 path=P=>{let d=`M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;for(let i=1;i<P.length-1;i++)d+=`Q${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)} ${((P[i][0]+P[i+1][0])/2).toFixed(1)} ${((P[i][1]+P[i+1][1])/2).toFixed(1)}`;return d+`L${P.at(-1)[0].toFixed(1)} ${P.at(-1)[1].toFixed(1)}`},
 line=(g,P,w,o,cl)=>{const d=path(P);for(let j=0,n=w>2.4?5:2;j<n;j++){const l=100*Math.pow((j+1)/n,.8);el('path',{d,pathLength:100,'stroke-width':(w*(1-j/n)+.55).toFixed(2),opacity:o,class:cl||'x5rt',style:`--l:${l.toFixed(1)}`},g)}};
 const F=$$('.p-root figure').map(f=>{const r=f.getBoundingClientRect();return[r.left-R.left+r.width/2,r.top-R.top+r.height*.5,r.width]}),T=$('.p-tab').getBoundingClientRect(),tx=T.left-R.left+T.width/2,ty=T.top-R.top+T.height/2;
 const small=W<740,sub=(P,g,m)=>{for(let j=0;j<m;j++){const t=.10+.86*(j+rnd()*.7)/m,c=P[Math.min(P.length-1,Math.floor(t*(P.length-1)))],s=rnd()<.5?-1:1,l=(46+rnd()*120)*k*(1-.35*t),an=s*(.55+rnd()*.75),e=[c[0]+Math.sin(an)*l,c[1]+Math.cos(an)*l*.9],B=walk(c,e,l*.16,7);line(g,B,(1+rnd()*.9)*Math.sqrt(k),.72,'x5sb');if(rnd()<.62){const c2=B[4],e2=[c2[0]+Math.sin(an-s*.9)*l*.5,c2[1]+Math.cos(an-s*.9)*l*.5];line(g,walk(c2,e2,l*.08,5),.8,.62,'x5sb')}}},
 glow=(P,w,g)=>[4.6,3.3,2.2].forEach(z=>el('path',{d:path(P),pathLength:100,'stroke-width':w*z,class:'x5gl',style:'--l:100'},g));
 let G;
 if(small){ /* one trunk winds down past the words, finer roots leave it on the way */
  const g=el('g',{},svg),pts=[[x0,-6],[W*.60,150],[W*.94,300]];
  $$('.p-root li').forEach((l,i)=>{const r=l.getBoundingClientRect(),f=F[i];pts.push([f[0]+(i%2?-20:20),f[1]-10],[i%2?W*.055:W*.945,r.bottom-R.top-34])});pts.push([tx,ty]);
  const P=[];for(let i=0;i<pts.length-1;i++){const b=pts[i],c=pts[i+1],n=9;for(let j=0;j<n;j++){const f=j/n,s=f*f*(3-2*f);P.push([b[0]+(c[0]-b[0])*s+(rnd()-.5)*7,b[1]+(c[1]-b[1])*f])}}
  P.push(pts[pts.length-1]);glow(P,7,g);line(g,P,7.5,.92);
  G=[-1.5,-1,-.45,.5,1.05,1.5].map(s=>({a:[x0+s*14,-6],b:[x0+s*W*.36,70+(1.6-Math.abs(s))*150+rnd()*40],w:3.6}));
  for(let i=8;i<P.length-6;i+=5)G.push({a:P[i],b:[Math.max(-20,Math.min(W+20,P[i][0]+(P[i][0]>W/2?-1:1)*(70+rnd()*90))),P[i][1]+90+rnd()*110],w:2.5})
 }else G=[...F.map((f,i)=>({b:[f[0],f[1]],w:(5.4-i*.35)*k})),{b:[tx-T.width*.24,ty-T.height*.30],w:3.6*k},{b:[tx+T.width*.22,ty-T.height*.36],w:3.2*k}];
 const tot=small?40:60;
 G.forEach((q,i)=>{const g=el('g',{class:'x5mv',style:`--t:${tot}s;--d:${(((i*.618+.08)%1-1)*tot).toFixed(1)}s`},svg),a=q.a||[x0+(i%2?-1:1)*(6+i*3)*k,-6],len=Math.hypot(q.b[0]-a[0],q.b[1]-a[1]),n=Math.max(9,Math.round(len/42)),P=walk(a,q.b,small?len*.12:Math.min(W*.20,len*.16),n);
  if(!small)glow(P,q.w,g);line(g,P,q.w,.92);sub(P,g,Math.min(16,Math.max(2,Math.round(len/(small?70:130)))));
 });seen(svg,v=>svg.style.setProperty('--run',v?'running':'paused'))};
 const go=()=>build();(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,60));addEventListener('load',go);let q;addEventListener('resize',()=>{clearTimeout(q);q=setTimeout(go,200)})}}
/* the bolt and the hit */
{const A=$('.d-all');if(A){const S=$$('.d-s',A),B=$$('.d-bolt path',A),h=$('.d-hit',A),PT=()=>{const p=phone();return[[[.58,0],[.42,1]],[[.42,0],[p?.95:.90,p?.13:.20],[p?.88:.80,1]],[[p?.88:.80,0],[p?.05:.10,p?.13:.20],[p?.12:.18,1]],[[p?.12:.18,0],[.5,p?.30:.34],[.5,1]],[[.5,0],[.5,1]]]};
 let L=0;const lay=()=>{const R=A.getBoundingClientRect(),Q=PT();let d='';S.forEach((s,i)=>{const r=s.getBoundingClientRect();$('.x5wl',s).style.clipPath=`polygon(0 0,${Q[i].map(([x,y])=>`${x*100}% ${y*100}%`).join(',')},0 100%)`;Q[i].forEach(([x,y])=>d+=`${d?'L':'M'}${(x*R.width).toFixed(1)} ${(r.top-R.top+y*r.height).toFixed(1)}`)});B.forEach(b=>b.setAttribute('d',d));L=B[2].getTotalLength()};
 lay();new ResizeObserver(lay).observe(A);
 loop(A,t=>{B[2].style.strokeDashoffset=240-((t*420)%(L+1400))});
 const hit=()=>{h.classList.remove('x5go');void h.offsetWidth;h.classList.add('x5go')};$('.d-rep',A).onclick=hit;if(!still)setTimeout(hit,250);
 $$('[data-g]',A).forEach(b=>b.onclick=()=>{const v=b.dataset.g;if(v===A.dataset.v)return;A.dataset.v=v;$$('[data-g]',A).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-p]',A).forEach(x=>x.hidden=x.dataset.p!==v);if(!still)hit()})}}
})();

}catch(e){console.error(e)}
try{/* ALLEX round 6, inside pages, 28.12.2026 */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,ph=()=>innerWidth<740,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const play=(v,on)=>{if(still)return;if(on){if(!v.src){v.muted=true;v.src=v.dataset.f6+(ph()?'-m.mp4':'.mp4')}if(v.paused){const p=v.play();p&&p.catch(()=>{})}}else if(v.src&&!v.paused)v.pause()};
const seen=(e,f,m='0px')=>{let on=null;new IntersectionObserver(E=>{const v=E[E.length-1].isIntersecting;if(v!==on){on=v;f(v)}},{rootMargin:m}).observe(e)};
$$('video[data-f6]').forEach(v=>{if(!v.closest('.c6-silks'))seen(v,on=>play(v,on),'160px 0px')});
const tick=f=>{let q=0;const g=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;f()})};addEventListener('scroll',g,{passive:true});addEventListener('resize',g);f();return g};

/* six silks under six bodies */
{const d=$('.c6-deck');if(d){const R=$('.c6-run',d),S=$$('.c6-silks i',d),V=S.map(s=>$('video',s)),A=$$('.c6-one',d),O=A.map(a=>$('.c6-o',a)),N=A.map(a=>$('.c6-n',a)),T=$$('.c6-tabs a',d);let vis=true,q=0,cur=-1;
 const f=()=>{q=0;const W=R.clientWidth,p=cl(R.scrollLeft/W,0,A.length-1),c=Math.round(p);
  S.forEach((s,i)=>{const o=i===0?1:cl(p-i+1,0,1),covered=i<S.length-1&&p-i>=1,on=o>.001&&!covered;s.style.opacity=o;s.style.visibility=on?'visible':'hidden';play(V[i],on&&vis)});
  A.forEach((a,i)=>{const x=i-p;if(Math.abs(x)>1.4)return;O[i].style.transform=`translate(calc(-50% - ${(x*(ph()?24:10)).toFixed(2)}%),-50%) rotate(${(x*11).toFixed(2)}deg)`;N[i].style.transform=`translateX(${(x*30).toFixed(2)}%)`});
  if(c!==cur){cur=c;d.dataset.on=A[c].id;T.forEach((t,i)=>{t.classList.toggle('on',i===c);i===c?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current')})}};
 const g=()=>{if(!q)q=requestAnimationFrame(f)};R.addEventListener('scroll',g,{passive:true});addEventListener('resize',g);seen(d,v=>{vis=v;g()});f();
 const go=i=>R.scrollTo({left:i*R.clientWidth,behavior:still?'auto':'smooth'});
 T.forEach((t,i)=>t.onclick=e=>{e.preventDefault();go(i)});
 R.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k&&e.target===R){e.preventDefault();go(cl(cur+k,0,A.length-1))}});
 const h=A.findIndex(a=>'#'+a.id===location.hash);if(h>0){R.scrollLeft=h*R.clientWidth;scrollTo(0,0);f()}
 let x0=null,s0=0,mv=0;R.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){x0=e.clientX;s0=R.scrollLeft;mv=0}});
 addEventListener('pointermove',e=>{if(x0===null)return;const m=e.clientX-x0;if(Math.abs(m)>5){mv=m;R.classList.add('drag')}if(mv)R.scrollLeft=s0-m});
 addEventListener('pointerup',()=>{if(x0===null)return;x0=null;if(mv){const W=R.clientWidth,b=Math.round(s0/W),t=cl(Math.abs(mv)>W*.08?b-Math.sign(mv):b,0,A.length-1);go(t);setTimeout(()=>R.classList.remove('drag'),still?0:520)}});
 R.addEventListener('click',e=>{if(Math.abs(mv)>5){e.preventDefault();e.stopPropagation();mv=0}},true);R.addEventListener('dragstart',e=>e.preventDefault())}}

/* the roll stays in the middle of the screen, the latex grows above it */
{const b=$('.c6-body');if(b){const L=$$('.c6-st li'),G=$$('.c6-rg img',b),TS=JSON.parse(b.dataset.t),a=.522,z=.944,t0=TS[0],t1=TS[TS.length-1];let last=-1,cy=-1,rf=0,lt=0;const BX=[[0.9875,0.6714,0.5,0.5],[0.9375,0.6179,0.5,0.5],[0.885,0.5679,0.5,0.5],[0.8325,0.5143,0.5,0.5],[0.79,0.4714,0.5,0.5],[0.745,0.4286,0.5,0.5],[0.7025,0.3857,0.5,0.5],[0.66,0.3429,0.5,0.5],[0.625,0.3107,0.5,0.5],[0.5925,0.2786,0.5,0.5]];const Y=v=>(v*100).toFixed(3)+'%';
 const f=()=>{const r=b.getBoundingClientRect();if(!r.height||r.top>innerHeight*1.5||r.bottom<-innerHeight*.5&&last>=0&&last===G.length-1)return;
  const g=still?z:cl((innerHeight*.74-r.top)/r.height,a,z);if(cy<0||still)cy=g;if(!rf&&Math.abs(g-cy)>.0004){lt=performance.now();rf=requestAnimationFrame(go)}show(cy)};
 const go=n=>{rf=0;const r=b.getBoundingClientRect(),g=cl((innerHeight*.74-r.top)/r.height,a,z),d=Math.min(n-lt,60)/1000;lt=n;cy+=(g-cy)*(1-Math.exp(-d*6.5));if(Math.abs(g-cy)<.0004)cy=g;show(cy);if(cy!==g)rf=requestAnimationFrame(go)};
 const show=y=>{const k=(z-y)/(z-a),t=Math.sqrt(t1*t1+k*(t0*t0-t1*t1));let n=0;while(n<TS.length-2&&t<TS[n+1])n++;const m=cl((TS[n]-t)/(TS[n]-TS[n+1]),0,1),e=m*m*(3-2*m);
  b.style.setProperty('--ry',(y*100).toFixed(3)+'%');{let q='0 0,100% 0,100% '+Y(y);for(let i=0;i<=10;i++){const g=Math.PI*i/10;q+=','+(50+26.4*Math.cos(g)).toFixed(2)+'% '+Y(y+.0367*Math.sin(g))}b.style.setProperty('--cut','polygon('+q+',0 '+Y(y)+')')}L.forEach((l,i)=>i>1&&l.classList.toggle('wait',!still&&y<[0,0,.76,.925][i]));
  const K=BX[n],Q=BX[n+1],mix=j=>K[j]+(Q[j]-K[j])*m,bw=mix(0),bh=mix(1),bx=mix(2),by=mix(3);G.forEach((x,i)=>{const o=i===n?1:i===n+1?e:0,B=BX[i];if(o>0)x.style.transform=`translate(${((bx-.5-(B[2]-.5)*bw/B[0])*100).toFixed(3)}%,${((by-.5-(B[3]-.5)*bh/B[1])*100).toFixed(3)}%) scale(${(bw/B[0]).toFixed(4)},${(bh/B[1]).toFixed(4)})`;x.style.opacity=i===n?(e>.98?0:e<.6?1:(1-e)/.4):o;x.style.visibility=o>0?'visible':'hidden'});last=n};tick(f)}}

/* which one */
{const g=$('.c6-g');if(g){const B=$$('button',g),a=$('.c6-go .n-go'),f=()=>{const n=B.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.n),all=!n.length||n.length===6,l=n.length>1?n.slice(0,-1).join(', ')+' и '+n[n.length-1]:n[0];
  a.textContent=all?'Заказать все шесть':'Заказать '+l;a.href='https://wa.me/77713260229?text='+encodeURIComponent('Здравствуйте. Хочу заказать Шипастую резину'+(all?', все шесть коробок.':': '+l+'.'))};
 B.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');f()})}}

/* the silk comes off the jar with the scroll, and at the end of the page it comes back */
$$('.s6-tr').forEach(s=>{const c=$('canvas',s),x=c.getContext('2d'),n=+c.dataset.n,back='back'in c.dataset,A=$('.s6-a',s),B=$('.s6-b',s);let F=[],kind='',want=-1,drawn=-1;
 const load=()=>{const k=ph()?'m':'w';if(k===kind)return;kind=k;drawn=-1;c.width=k==='m'?900:1440;c.height=k==='m'?1200:860;F=[];const ord=[];for(let st=16;st>=1;st/=2)for(let i=0;i<n;i+=st)if(!ord.includes(i))ord.push(i);if(!ord.includes(n-1))ord.unshift(n-1);
  ord.forEach(i=>{const m=new Image();m.decoding='async';m.onload=()=>{F[i]=m;draw()};m.src=c.dataset.src+k+String(i).padStart(2,'0')+'.webp'})};
 const draw=()=>{if(want<0)return;let b=-1;for(let i=0;i<n;i++)if(F[i]&&(b<0||Math.abs(i-want)<Math.abs(b-want)))b=i;if(b>=0&&b!==drawn){x.drawImage(F[b],0,0,c.width,c.height);drawn=b}};
 const f=()=>{const r=s.getBoundingClientRect(),H=innerHeight;if(r.top>H*1.2||r.bottom<-H*.2)return;const L=r.height-H,p=still?1:cl(-r.top/L,0,1),q=back?cl((-r.top+H*.55)/(L*.55+H*.55),0,1):cl((p-.10)/.62,0,1);want=Math.round((back?1-q:q)*(n-1));draw();if(!back){A.classList.toggle('off',q>.16);B.classList.toggle('off',q<.80)}else B.classList.toggle('off',q<.34)};
 seen(s,on=>on&&load(),'120% 0px');addEventListener('resize',()=>{if(kind)load()});tick(f)});

/* a press on a plant opens its sheet */
$$('.t6').forEach(d=>{const A=$$('article',d),S=$('.t6-s',d);let i=0,from=null;const show=n=>{i=(n+A.length)%A.length;A.forEach((a,k)=>a.hidden=k!==i);S.scrollTop=0;const x=$('.t6-x',A[i]);x&&(x.scrollTop=0)};
 $$('[data-t6]').forEach(b=>b.addEventListener('click',()=>{const n=A.findIndex(a=>a.id===b.dataset.t6);if(n<0)return;from=b;d.showModal();d.tabIndex=-1;d.focus({preventScroll:true});show(n);document.documentElement.style.overflow='hidden'}));
 $('.t6-nx',d).onclick=()=>show(i+1);$('.t6-cl',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{document.documentElement.style.overflow='';from&&from.focus({preventScroll:true})})});

/* one tap root goes from the box straight down to the tablet, a branch leaves it for every plant */
{const E=$('.p6-earth'),box=$('.p8-pk');if(E&&box){const NS='http://www.w3.org/2000/svg';let g=null,w0=0,went=still;
 const build=()=>{const R=E.getBoundingClientRect(),W=R.width,H=R.height;if(g&&Math.abs(W-w0)<2&&Math.abs(H-g.H)<4)return;w0=W;if(g)g.s.remove();
 const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 '+W+' '+H);s.setAttribute('class','p6-rt'+(went?' go':''));s.setAttribute('aria-hidden','true');g={s,H};
 let sd=29;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,wide=W>=740,k=wide?Math.min(1.8,W/860):1,b=box.getBoundingClientRect(),x0=b.left-R.left+b.width*.5,T=$('.p-tab',E).getBoundingClientRect(),tx=T.left-R.left+T.width*.5,ty=T.top-R.top+T.height*.10;
 const walk=(a,c,am,n)=>{const f=[rnd()*6,rnd()*6,rnd()*6],P=[];for(let i=0;i<=n;i++){const t=i/n,e=Math.pow(Math.sin(Math.PI*t),.7),q=t*t*(3-2*t);P.push([a[0]+(c[0]-a[0])*q+am*e*(Math.sin(t*7+f[0])*.6+Math.sin(t*15+f[1])*.3+Math.sin(t*31+f[2])*.12),a[1]+(c[1]-a[1])*t+am*e*.2*Math.sin(t*17+f[1])])}return P};
 const path=(P,o)=>{const F=v=>v.toFixed(1);let d='M'+F(P[0][0]+o)+' '+F(P[0][1]);for(let i=1;i<P.length-1;i++)d+='Q'+F(P[i][0]+o)+' '+F(P[i][1])+' '+F((P[i][0]+P[i+1][0])/2+o)+' '+F((P[i][1]+P[i+1][1])/2);const z=P[P.length-1];return d+'L'+F(z[0])+' '+F(z[1])};
 const el=(d,w,c,t,dl,ln)=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',d);e.setAttribute('pathLength','100');e.setAttribute('class',c);e.setAttribute('stroke-width',w.toFixed(2));e.style.setProperty('--t',t.toFixed(2)+'s');e.style.setProperty('--d',dl.toFixed(2)+'s');if(ln<100)e.style.strokeDasharray=ln.toFixed(1)+' 210';s.append(e)};
 const root=(P,w,t,dl)=>{const n=w>6?22:w>3?14:6,L=j=>100*Math.pow((j+1)/n,.75),q=path(P,0),W=j=>w*(1-.93*j/n);for(let j=0;j<n;j++)el(q,W(j)+1.7+.09*w,'a',t,dl,L(j));for(let j=0;j<n;j++)el(q,W(j)+.5,'b',t,dl,L(j));const m=Math.ceil(n/2);for(let j=0;j<m;j++){const h=w*(1-.93*j/m);el(path(P,-w*.13),h*.26+.3,'c',t,dl,100*Math.pow((j+1)/m,.75)*.96)}};
 const F=$$('.p6-root .t6-ph',E).map(f=>{const r=f.getBoundingClientRect();return[r.left-R.left+r.width/2,r.top-R.top+r.height/2,r.width,r.height]}),hd=$('.p6-root h2',E).getBoundingClientRect(),hy=hd.top-R.top,fy=F[0][1],fw=F[0][2],hx=(()=>{const g=document.createRange();g.selectNodeContents($('.p6-root h2',E));return Math.max(...[...g.getClientRects()].map(r=>r.right))-hd.left})(),three=wide&&F[3][1]-F[0][1]>F[0][3],mx=three?(F[1][0]+F[2][0])/2:W*.493;
 const ip=$('.p-buy p',E),pg=document.createRange();pg.selectNodeContents(ip);const pr=[...pg.getClientRects()],pt=Math.min(...pr.map(r=>r.top))-R.top,pb=Math.max(...pr.map(r=>r.bottom))-R.top,px=Math.min(W-16,Math.max(...pr.map(r=>r.right))-R.left+26);
 const bt=(r=>[r.top-R.top,r.bottom-R.top])($('.p-buy .n-b',E).getBoundingClientRect());const A0=wide?[]:[...walk([x0,-6],[px,pt+2],4,8),...walk([px,pt+2],[W-10,bt[0]-6],3,7).slice(1),...walk([W-10,bt[0]-6],[W-10,bt[1]+8],0,3).slice(1)];
 const A=[...A0,...walk(wide?[x0,-6]:A0[A0.length-1],wide?[W*.53,hy-6]:[Math.max(W*.9,hd.left-R.left+hx+22),hy+hd.height+2],wide?40:9,wide?16:12).slice(wide?0:1)],B=walk(A[A.length-1],wide?[mx,hy+hd.height+10]:[W*.5,fy-fw*.1],wide?0:9,9),ub=$('.p6-root ul',E).getBoundingClientRect().bottom-R.top,C=wide?walk(B[B.length-1],[mx,ub-20],7,14):walk(B[B.length-1],[tx,ty],15,22),Z=wide?walk([mx,ub-20],[tx+T.width*.12,T.top-R.top+T.height*.16],10,8):[],trunk=[...A,...B.slice(1),...C.slice(1),...Z.slice(1)];
 const TR=[];$$('h2,p,b,small,i,li .t6-tx>span',E).forEach(e=>{if(e.closest('.t6'))return;const g=document.createRange();g.selectNodeContents(e);for(const r of g.getClientRects())if(r.width>2&&r.height>2)TR.push([r.left-R.left-5,r.top-R.top-1,r.right-R.left+5,r.bottom-R.top+1])});
 $$('.p-buy .n-b a',E).forEach(e=>{const r=e.getBoundingClientRect();TR.push([r.left-R.left-4,r.top-R.top-4,r.right-R.left+4,r.bottom-R.top+4])});const hit=P=>{for(let i=1;i<P.length;i++)for(let j=0;j<=4;j++){const x=P[i-1][0]+(P[i][0]-P[i-1][0])*j/4,y=P[i-1][1]+(P[i][1]-P[i-1][1])*j/4;for(const r of TR)if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return true}return false};
 const at=y=>{let m=trunk[0];for(const p of trunk)if(Math.abs(p[1]-y)<Math.abs(m[1]-y))m=p;return m},G=[];
 F.forEach((f,i)=>{const a=wide?at(three?f[1]-f[3]*(i<3?.8:.62):fy-f[2]*(.95-.05*i)):at(f[1]+f[3]*.02),e=wide?[f[0],f[1]-f[2]*.40]:[f[0]+(f[0]<a[0]?1:-1)*f[2]*.12,f[1]+f[3]*.34];G.push([walk(a,e,wide?16:6,12),5.2*k,1.5,1+i*.22])});
 for(let j=0;j<(wide?26:20);j++){const i=2+Math.floor(rnd()*(trunk.length-5)),a=trunk[i],sg=rnd()<.5?-1:1,l=(40+rnd()*90)*k,P=walk(a,[a[0]+sg*l*(.5+rnd()*.5),a[1]+l*(.5+rnd()*.6)],l*.16,7),dl=.4+i/trunk.length*2.2;G.push([P,(1+rnd()*1.1)*k,1.4,dl]);if(rnd()<.6){const h=[(P[3][0]+P[4][0])/2,(P[3][1]+P[4][1])/2];G.push([walk(h,[h[0]+sg*l*.12,h[1]+l*.5],l*.08,5),.8*k,1,dl+.6,G[G.length-1][0]])}}
 for(let j=0;j<6;j++){const sg=j%2?1:-1,l=(70+rnd()*80)*k;G.push([walk([x0+sg*(8+j*5)*k,-6],[x0+sg*l*1.25,20+rnd()*l*.8],l*.14,8),(2+rnd()*1.6)*k,1.3,rnd()*.4])}
 for(let i=G.length;i--;)if(i>=F.length&&hit(G[i][0])){const Q=G[i][0];G.splice(i,1);for(let j=G.length;j--;)if(G[j][4]===Q)G.splice(j,1)};
 G.forEach(q=>root(q[0],q[1],q[2],q[3]));root(trunk,8.5*k,3,0);E.append(s)};
 const start=()=>setTimeout(build,80);(document.fonts?document.fonts.ready:Promise.resolve()).then(start);addEventListener('load',start);let q;new ResizeObserver(()=>{clearTimeout(q);q=setTimeout(build,180)}).observe(E);
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){went=true;if(g){requestAnimationFrame(()=>requestAnimationFrame(()=>g.s.classList.add('go')));o.disconnect()}}},{rootMargin:'0px 0px -12% 0px'}).observe(E)}}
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
try{/* round 8: films play only while they are on screen, phones take the light file */
(()=>{const ph=matchMedia('(max-width:740px)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('video[data-v8]').forEach(v=>{const b=v.dataset.v8;v.muted=true;if(ph&&b.includes('/r8-'))v.poster=b+'-m.webp';if(still)return;
const go=()=>{const p=v.play();p&&p.catch(()=>addEventListener('touchstart',()=>v.dataset.on&&v.play().catch(()=>{}),{once:true,passive:true}))};
new IntersectionObserver(E=>{const on=E[E.length-1].isIntersecting;v.dataset.on=on?'1':'';if(on){if(!v.src){if(v.dataset.from)v.addEventListener('loadedmetadata',()=>{v.currentTime=+v.dataset.from},{once:true});v.src=b+(ph?'-m.mp4':'.mp4')}go()}else if(v.src)v.pause()},{rootMargin:'120px 0px'}).observe(v)})})();

}catch(e){console.error(e)}
try{/* round 6: the vessels are always whole, the whole net moves in and out as one */
/* ALLEX round 4, 28.12.2026: the vessels are real lines, they pull back into the root and grow out again */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,me=document.currentScript&&document.currentScript.src||'',A=me.replace(/[^/]*$/,'')||'a/n/';
const PV='precision highp float;attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;u.y=1.-u.y;gl_Position=vec4(p,0.,1.);}';
const PF='precision highp float;varying vec2 u;uniform sampler2D T;uniform vec2 S,O;uniform float gr;void main(){vec3 c=texture2D(T,O+u*S).rgb*.92;if(gr>0.){float l=dot(c,vec3(.45,.4,.15)),k=smoothstep(.06,.30,c.g);c=mix(vec3(.10,.60,.38)*(l*1.75+.02),vec3(.95,.78,.50)*l*1.35,k);}gl_FragColor=vec4(c,1.);}';
/* a: x y on the plate, side, half width · b: distance from the root, length of this root's longest branch, root phase, normal angle */
const VV=`precision highp float;attribute vec4 a,b;uniform vec2 S,O,D;uniform float t,h,z,q;varying float s,k,w,n,e,g;varying vec2 c;
void main(){float o=q>0.?1.:.5-.5*cos(t*.36+b.z*2.4+1.9);o=o*o*(3.-2.*o);float R=(b.y+60.)*mix(.30,1.16,o);
s=b.x;e=R-s;float tp=clamp(e/70.,0.,1.);k=a.z;w=a.w*pow(tp,.55)*(1.+.06*sin(s*.05));
vec2 v=D*.5+(a.xy-D*.5)*1.04;float m=smoothstep(8.,190.,s);
n=sin(b.w)*a.z;float hw=w+h*(6.+w*1.6);v+=vec2(cos(b.w),sin(b.w))*a.z*(tp>0.?hw+.6:0.);g=(R/(b.y+60.));c=v/D;
vec2 r=(c-O)/S;gl_Position=vec4(r.x*2.-1.,1.-r.y*2.,0.,1.);}`;
const VF=`precision highp float;varying float s,k,w,n,e,g;varying vec2 c;uniform sampler2D M;uniform float t,h,z,hm,gr;
void main(){if(e<=0.)discard;float hid=hm>0.?texture2D(M,c).r:0.;if(hid>.45)discard;
float run=0.,tip=exp(-e*.018);
if(h>.5){float f=exp(-k*k*5.);gl_FragColor=vec4(vec3(1.,.40,.16)*f*(tip*.05),0.);return;}
float d=(1.-abs(k))*(w+.6),line=1.-smoothstep(1.5,2.5,d);line=max(line,1.-smoothstep(2.2,4.2,w));line=max(line,1.-smoothstep(3.,7.,e));
float side=n*sign(1.),hl=smoothstep(.05,.35,side)*(1.-smoothstep(.22,.42,abs(fract((s+0.)/7.)-.5)))*step(4.,w)*.8;
float a=max(line,hl);vec3 br=mix(vec3(.55,.40,.24),vec3(.80,.62,.38),clamp(-n*.5+.35,0.,1.));br=mix(br,vec3(1.,.66,.36),tip*.12);
float al=clamp((w+.6-abs(k)*(w+.6))*1.3,0.,1.);vec3 bg=gr>0.?vec3(.022,.115,.075):vec3(.13,.036,.040);gl_FragColor=vec4(mix(bg,br,a)*al*mix(.8,1.,a),al*mix(.8,1.,a));}`;
const wall=async(box,o,fit)=>{const c=document.createElement('canvas');c.className='vn';box.append(c);const gl=c.getContext('webgl',{alpha:false,antialias:true,powerPreference:'low-power'});if(!gl){c.remove();return}
 const pr=(v,f)=>{const p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error('link',gl.getProgramInfoLog(p));return p};
 const P=pr(PV,PF),V=pr(VV,VF),pic=(i,s)=>new Promise(r=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);r()};m.onerror=r;m.src=A+s});
 const[buf]=await Promise.all([fetch(A+o.n+'.bin?v=47').then(r=>r.arrayBuffer()),pic(0,o.p),o.m&&pic(1,o.m)]);
 const H=new Uint16Array(buf,0,4),[N,R,W0,H0]=H,mx=new Uint16Array(buf,8,R),cn=new Uint16Array(buf,8+R*2,N),q=new Uint16Array(buf,8+R*2+N*2),X=[],I=[];let at=0,vi=0;
 for(let i=0;i<N;i++){const m=cn[i]&1023,r=cn[i]>>10,g=j=>{j=(at+Math.max(0,Math.min(m-1,j)))*4;return[(q[j]-4000)/8,(q[j+1]-4000)/8,q[j+2]/128,q[j+3]/8]};let K=[];
  for(let j=0;j<m-1;j++)for(let u=0;u<3;u++){const a=g(j-1),b=g(j),c=g(j+1),d=g(j+2),f=u/3;K.push(b.map((_,z)=>z>1?b[z]+(c[z]-b[z])*f:.5*(2*b[z]+(c[z]-a[z])*f+(2*a[z]-5*b[z]+4*c[z]-d[z])*f*f+(3*b[z]-a[z]-3*c[z]+d[z])*f*f*f)))}K.push(g(m-1));
  K.forEach((p,j)=>{const a=K[Math.max(0,j-1)],b=K[Math.min(K.length-1,j+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2;for(const s of[1,-1])X.push(p[0],p[1],s,p[2],p[3],mx[r],((r*3)%R)/R,an);if(j)I.push(vi-2,vi-1,vi,vi-1,vi+1,vi);vi+=2});at+=m}
 const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(X),gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);if(vi>65535)console.error('too many points');
 const U=(p,n)=>gl.getUniformLocation(p,n);let on=0,raf=0,t0=0,acc=0,F;gl.enable(gl.BLEND);
 const draw=()=>{if(!F)return;const S=[c.cw/F.w,c.ch/F.h],O=[-F.x/F.w,-F.y/F.h];gl.useProgram(P);gl.disable(gl.BLEND);gl.bindBuffer(gl.ARRAY_BUFFER,quad);let l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.uniform2f(U(P,'S'),...S);gl.uniform2f(U(P,'O'),...O);gl.uniform1i(U(P,'T'),0);gl.uniform1f(U(P,'gr'),o.g?1:0);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.useProgram(V);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindBuffer(gl.ARRAY_BUFFER,vb);for(const[n,o]of[['a',0],['b',16]]){l=gl.getAttribLocation(V,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,32,o)}
  gl.uniform2f(U(V,'S'),...S);gl.uniform2f(U(V,'O'),...O);gl.uniform2f(U(V,'D'),W0,H0);gl.uniform1f(U(V,'t'),acc);gl.uniform1f(U(V,'q'),still?1:0);gl.uniform1i(U(V,'M'),1);gl.uniform1f(U(V,'hm'),o.m?1:0);gl.uniform1f(U(V,'gr'),o.g?1:0);
  for(const h of[1,0]){gl.uniform1f(U(V,'h'),h);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)}};
 const size=()=>{const r=box.getBoundingClientRect();if(!r.width)return;const D=Math.min(devicePixelRatio||1,2);c.cw=r.width;c.ch=r.height;c.width=Math.round(r.width*D);c.height=Math.round(r.height*D);gl.viewport(0,0,c.width,c.height);F=fit(r.width,r.height,W0/H0);if(F.put)F.put(F);if(!on||still)draw()};
 const tick=n=>{if(!on)return;if(n-t0>24){acc+=Math.min((n-t0)/1000,.1);t0=n;draw()}raf=requestAnimationFrame(tick)};
 size();draw();c.classList.add('on');new ResizeObserver(size).observe(box);new IntersectionObserver(E=>{on=E[0].isIntersecting?1:0;cancelAnimationFrame(raf);if(on&&!still){t0=performance.now();raf=requestAnimationFrame(tick)}}).observe(box)};
const cover=(ax,ay,tx,ty,z,put)=>(W,H,q)=>{const w=Math.max(W,H*q)*z,h=w/q,x=Math.min(0,Math.max(W-w,W*tx-w*ax)),y=Math.min(0,Math.max(H-h,H*ty-h*ay));return{w,h,x,y,put}};
document.querySelectorAll('.n-w[data-k=p]').forEach(b=>{const s=b.closest('section'),tab=s.querySelector('.q-tab');const near=new IntersectionObserver(E=>{if(!E[0].isIntersecting)return;near.disconnect();if('green'in b.dataset){b.clientWidth<740?wall(b,{n:'pt',p:'pt-p.webp',g:1},cover(.7,.24,.5,.425,1.06)):wall(b,{n:'pw',p:'pw-p.webp',g:1},cover(.0895,.46,.72,.30,1.25));return}const tall=b.clientWidth<b.clientHeight*1.15,put=(kx,ky,kw)=>f=>{tab.style.left=f.x+f.w*kx+'px';tab.style.top=f.y+f.h*ky+'px';tab.style.width=f.w*kw+'px'};
 if(tab)tall?wall(b,{n:'tt',p:'tt-p.webp'},cover(.5,.6643,.5,.74,1,put(.5,.6643,.545))):wall(b,{n:'tw',p:'tw-p.webp'},cover(.7148,.5,.72,.5,1,put(.7148,.5,.345)));
 else tall?wall(b,{n:'pt',p:'pt-p.webp',m:'pt-m.webp'},cover(.7,.24,.72,.34,1.02)):wall(b,{n:'pw',p:'pw-p.webp',m:'pw-m.webp'},cover(.0895,.46,.07,.46,1))},{rootMargin:'700px 0px'});near.observe(b)});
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
