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
document.querySelectorAll('.n-w[data-k=p]').forEach(b=>{const s=b.closest('section'),tab=s.querySelector('.q-tab');const near=new IntersectionObserver(E=>{if(!E[0].isIntersecting)return;near.disconnect();if('green'in b.dataset){b.clientWidth<740?wall(b,{n:'pt',p:'pt-p.webp',g:1},cover(.7,.24,.5,.315,1.18)):wall(b,{n:'pw',p:'pw-p.webp',g:1},cover(.0895,.46,.72,.30,1.25));return}const tall=b.clientWidth<b.clientHeight*1.15,put=(kx,ky,kw)=>f=>{tab.style.left=f.x+f.w*kx+'px';tab.style.top=f.y+f.h*ky+'px';tab.style.width=f.w*kw+'px'};
 if(tab)tall?wall(b,{n:'tt',p:'tt-p.webp'},cover(.5,.6643,.5,.74,1,put(.5,.6643,.545))):wall(b,{n:'tw',p:'tw-p.webp'},cover(.7148,.5,.72,.5,1,put(.7148,.5,.345)));
 else tall?wall(b,{n:'pt',p:'pt-p.webp',m:'pt-m.webp'},cover(.7,.24,.72,.34,1.02)):wall(b,{n:'pw',p:'pw-p.webp',m:'pw-m.webp'},cover(.0895,.46,.07,.46,1))},{rootMargin:'700px 0px'});near.observe(b)});
})();

}catch(e){console.error(e)}
try{/* ALLEX round 5, 28.12.2026, home. Everything sleeps off screen */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* grounds */
const F=x=>+x.toFixed(1),rings=()=>{let g='';for(let k=0;k<18;k++){const r=74*Math.pow(1.13,k),z=k*4*Math.PI/180;let d='';for(let i=0;i<=140;i++){const a=i/140*Math.PI*2,x=r*(1+.062*Math.sin(4*a+.4)+.034*Math.sin(7*a+2.1));d+=(i?'L':'M')+F(Math.cos(a+z)*x)+' '+F(Math.sin(a+z)*x)}g+=`<path d="${d}Z" stroke-width="${F(r*(k%2?.0055:.0165))}"${k%2?' opacity=".7"':''}/>`}
 return `<svg class="r5-rg" viewBox="-600 -600 1200 1200" aria-hidden="true"><defs><radialGradient id="r5q" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="640"><stop offset=".18" stop-color="#FF8A5C"/><stop offset=".48" stop-color="#C46BD0"/><stop offset=".8" stop-color="#6F66F2"/><stop offset="1" stop-color="#5B54D8" stop-opacity=".55"/></radialGradient></defs><g fill="none" stroke="url(#r5q)">${g}</g></svg><div class="r5-gr"></div><div class="r5-gr"></div>`};
const make={r5f:()=>'<div class="r5-oak"><i></i><i></i></div>',r5r:rings,r5c:w=>{const L=$$('.r5-six>li:not(.r5-mg)',w.closest('section'));return '<div class="r5-cl">'+L.map((l,i)=>`<u style="--c:${getComputedStyle(l).getPropertyValue('--c')};--t:${7+i*1.3}s;animation-delay:${-i*2.1}s"></u>`).join('')+'</div><div class="r5-st"></div>'}};
const put=w=>{if(!w.firstChild)return;const s=w.closest('section'),o=w.getBoundingClientRect();if(w.dataset.k==='r5c'){$$('.r5-six>li:not(.r5-mg)',s).forEach((l,i)=>{const r=l.getBoundingClientRect(),u=$$('u',w)[i],m=r.width*2.3;u.style.cssText+=`;width:${m}px;height:${m}px;left:${r.left-o.left+r.width/2-m/2}px;top:${r.top-o.top+r.height*.55-m/2}px`});return}
 const r=$('.pk img',s).getBoundingClientRect();if(!r.width)return;w.style.setProperty('--gx',Math.round(r.left-o.left+r.width/2)+'px');w.style.setProperty('--gy',Math.round(r.top-o.top+r.height*.5)+'px');w.style.setProperty('--gs',Math.round(Math.max(r.width,r.height))+'px')};
const W=$$('.n-w').filter(w=>make[w.dataset.k]);
const near=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;near.unobserve(e.target);e.target.innerHTML=make[e.target.dataset.k](e.target);put(e.target)}),{rootMargin:'700px 0px'});
const on=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('r5-on',e.isIntersecting&&!still)));
W.forEach(w=>{near.observe(w);on.observe(w);if('ResizeObserver'in window){const ro=new ResizeObserver(()=>put(w));ro.observe(w);const t=$('.pk img',w.closest('section'));if(t)ro.observe(t)}});$$('.r5-mg').forEach(m=>on.observe(m));
addEventListener('load',()=>W.forEach(put));
/* the row of goods */
const row=$('.r5-row');if(row){const B=$$('.r5-ar button'),st=()=>{if(B[0]){B[0].disabled=row.scrollLeft<8;B[1].disabled=row.scrollLeft>row.scrollWidth-row.clientWidth-8}};
 B.forEach((b,i)=>b.addEventListener('click',()=>row.scrollBy({left:(i?1:-1)*row.clientWidth*.62,behavior:still?'auto':'smooth'})));row.addEventListener('scroll',st,{passive:true});addEventListener('load',st);addEventListener('resize',st);st();
 let x0=null,s0=0,mv=0;row.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=row.scrollLeft;mv=0});
 addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>5)mv=1;if(mv){row.classList.add('drag');row.scrollLeft=s0-d}});addEventListener('pointerup',()=>{if(x0===null)return;x0=null;setTimeout(()=>row.classList.remove('drag'),30)});
 row.addEventListener('dragstart',e=>e.preventDefault());row.addEventListener('click',e=>{if(mv){e.preventDefault();mv=0}},true)}
/* four films */
$$('.r5-f video').forEach(v=>{v.muted=true;if(still)return;new IntersectionObserver(E=>{if(E[0].isIntersecting){if(!v.src)v.src=v.dataset.f;const p=v.play();if(p)p.catch(()=>{})}else if(v.src)v.pause()}).observe(v)});
/* six sheets: the front one says what it is, a tap on it opens it */
$$('.r5-fan').forEach(f=>{const m=f.closest('.n-mk'),B=$$('button',f),D=$$('[data-doc]',m).map(d=>JSON.parse(d.dataset.doc)),c=$('.r5-cap',f),L=['Сила Императора®','IMPEGRA™','SILA IMPERATORA®','Форте®','Impegra™','IMPEGRA™ Prostate Complex'],say=()=>{const i=B.findIndex(b=>b.dataset.p==='0');if(i<0)return;c.innerHTML='<b></b><span></span>';c.firstChild.innerHTML=(i<3?'Товарный знак ':'Регистрация ')+L[i].replace(/[®™]/,x=>'<sup class="r6-r'+(x==='™'?' r6-t':'')+'">'+x+'</sup>');c.lastChild.textContent=D[i].n+(i<3?'':' от '+D[i].d)};
 new MutationObserver(say).observe(f,{subtree:true,attributes:true,attributeFilter:['data-p']});say();
 f.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.p==='0'&&!matchMedia('(hover:hover)').matches){e.stopPropagation();e.preventDefault();$('.n-op',m).click()}},true);
 let X=0,Y=0;f.addEventListener('touchstart',e=>{X=e.touches[0].clientX;Y=e.touches[0].clientY},{passive:true});f.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-X,dy=e.changedTouches[0].clientY-Y;if(Math.abs(dx)<40||Math.abs(dy)>Math.abs(dx))return;const n=B.find(b=>b.dataset.p===(dx<0?'1':'5'));if(n)n.click()},{passive:true})});
})();

}catch(e){console.error(e)}
try{/* ALLEX round 6, 28.12.2026, home. Everything sleeps off screen */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Форте: the golden sun ring from the box, turned metal. The light walks round it, the rays slide over each other, the whole ring breathes */
const FS=`precision highp float;uniform vec2 S,C;uniform float R,t,d;
float h1(float n){return fract(sin(n*91.345)*47453.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
const float PI=3.14159265;
float streak(float a,float n,float s){float x=(a/(2.*PI)+.5)*n;float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(mod(i,n)+s),h1(mod(i+1.,n)+s),f);}
float fan(float a,float r,float n,float s,float o){float x=(a/(2.*PI)+.5)*n,i=mod(floor(x),n),f=abs(fract(x)-.5)*2.;float w=.34+.40*h1(i+s)+.20*sin(o+i*2.399);float L=1.35+1.15*h1(i*1.7+s)+.22*sin(o*.8+i*1.3);
 float e=.02+.05*r;return (1.-smoothstep(w-e,w+e,f*(.72+.16*r)))*(1.-smoothstep(L*.55,L,r));}
void main(){vec2 g=vec2(gl_FragCoord.x,S.y*d-gl_FragCoord.y)/d,p=(g-C)/R;float r0=length(p),a=atan(p.y,p.x);
 float br=sin(t*.46),wv=sin(r0*5.2-t*.92);float r=r0*(1.-.030*br)+.016*wv*smoothstep(.15,.9,r0);
 float la=t*.21,lt=pow(abs(cos(a-la+.10*sin(r*9.+t*.3))),7.),lb=pow(abs(cos(a+la*.62+1.1)),13.),L=lt+.65*lb;
 vec3 deep=vec3(.030,.019,.010),brz=vec3(.235,.122,.030),gold=vec3(.86,.585,.205),pale=vec3(1.,.87,.58),c=deep;
 /* plate */
 float in1=1.-smoothstep(.915,.935,r),gv=.5+.5*sin(r*150.+2.*n1(r*37.));float turn=.55+.45*n1(r*210.);
 vec3 pl=mix(vec3(.050,.028,.010),brz,(.24+.95*L*turn)*(1.-.45*r))+gold*L*.13*gv*turn;pl+=vec3(.40,.20,.045)*exp(-r*r*2.4)*(.42+.10*br);c=mix(c,pl,in1);
 /* rays, two fans that slide against each other */
 float out1=smoothstep(1.07,1.09,r),a1=a+.050*t,a2=a-.036*t+.05*sin(t*.23);
 float f1=fan(a1,r,46.,3.,t*.55),f2=fan(a2,r,31.,17.,-t*.43),s1=streak(a1,460.,5.),s2=streak(a2,330.,9.),far=1.-smoothstep(1.0,2.75,r);
 vec3 ry=mix(vec3(.10,.050,.014),gold,s1*s1*(.16+.95*L))*f1*.85;ry=max(ry,mix(vec3(.075,.036,.010),gold*.92,s2*s2*(.10+.80*L))*f2*.78);
 ry+=pale*.20*L*f1*f2*s1;c+=ry*out1*far;
 /* the ring: five turned steps */
 float q=(r-.925)/.155,k=q*5.,fk=fract(k),ed=smoothstep(0.,.18,fk)*(1.-smoothstep(.62,1.,fk)),up=1.-fk;
 vec3 rg=mix(vec3(.085,.043,.013),gold,(.10+1.05*L*(.45+.55*up)+.10*up))*(.35+.65*ed)+pale*L*L*.42*smoothstep(.75,.98,up)*ed;
 float aa=1.6/R,b=smoothstep(.925-aa,.925+aa,r)*(1.-smoothstep(1.080-aa,1.080+aa,r));c=mix(c,rg,b);
 /* a thin outer thread that answers the ring half a breath later */
 float rr=r0*(1.-.030*sin(t*.46-1.4)),th=1.-smoothstep(0.,2.4/R,abs(rr-1.43))+.6*(1.-smoothstep(0.,1.6/R,abs(rr-1.47)));c+=gold*th*(.05+.75*L);
 c*=1.-.35*smoothstep(1.3,2.6,r0);
 float gr=h2(floor(g*d/1.5)+floor(t*14.)*vec2(3.1,7.7))-.5;c*=1.+gr*.42;c+=gr*.022;
 gl_FragColor=vec4(pow(max(c,0.),vec3(.92)),1.);}`;
$$('.n-w[data-k=r6f]').forEach(w=>{const im=$('.pk img',w.closest('section')),
 /* the still picture lies under the live one, so the ring is there even when a phone drops the canvas */
 put=()=>{const o=w.getBoundingClientRect(),r=im.getBoundingClientRect();if(!r.width)return;const R=Math.max(r.width,r.height)*.57*4.2;w.style.backgroundSize=R+'px';w.style.backgroundPosition=(r.left-o.left+r.width/2-R/2)+'px '+(r.top-o.top+r.height*.49-R/2)+'px'};
 const near=new IntersectionObserver(E=>{if(!E[0].isIntersecting)return;near.disconnect();w.classList.add('r6-st');put();
 const cv=document.createElement('canvas');cv.className='r6-cv';const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
 const P=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(x));return}gl.attachShader(P,x)}
 gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const lo=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(lo);gl.vertexAttribPointer(lo,2,gl.FLOAT,false,0,0);
 const u={};for(const n of['S','C','R','t','d'])u[n]=gl.getUniformLocation(P,n);w.append(cv);
 let on=0,raf=0,last=0,T=11,D=1,ms=0,nf=0,Q=1;
 const draw=()=>{gl.uniform1f(u.t,T);gl.drawArrays(gl.TRIANGLES,0,3)};
 const size=()=>{put();const o=w.getBoundingClientRect(),r=im.getBoundingClientRect();if(!o.width||!r.width)return;D=Math.min(devicePixelRatio||1,1.6)*Q;cv.width=Math.round(o.width*D);cv.height=Math.round(o.height*D);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u.S,o.width,o.height);gl.uniform2f(u.C,r.left-o.left+r.width/2,r.top-o.top+r.height*.49);gl.uniform1f(u.R,Math.max(r.width,r.height)*.57);gl.uniform1f(u.d,D);draw()};
 /* a slow phone gets a smaller canvas instead of a jerky one */
 const tick=n=>{if(!on)return;raf=requestAnimationFrame(tick);const e=n-last;if(e<30)return;last=n;T+=Math.min(e,80)/1000;draw();if(Q===1&&nf<60&&e<400){ms+=e;if(++nf===60&&ms/60>52){Q=.62;size()}}};
 size();cv.classList.add('on');cv.addEventListener('webglcontextlost',()=>{on=0;cancelAnimationFrame(raf);cv.remove()});const ro=new ResizeObserver(size);ro.observe(w);ro.observe(im);if(!im.complete)im.addEventListener('load',size);
 new IntersectionObserver(E=>{on=E[0].isIntersecting&&!still&&cv.isConnected?1:0;cancelAnimationFrame(raf);if(on){last=performance.now();raf=requestAnimationFrame(tick)}}).observe(w)},{rootMargin:'600px 0px'});near.observe(w)});
})();
/* one press on a pack, its own entry */
(()=>{const n=document.querySelector('.r6-pn');if(!n)return;const B=[...n.children],P=[...document.querySelectorAll('.r6-pp')],Q=[...document.querySelectorAll('.r6-qt')],go=(i,f)=>{B.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});P.forEach((p,j)=>p.hidden=i!==j);Q.forEach((p,j)=>p.hidden=i!==j);if(f)B[i].focus()};
B.forEach((b,i)=>{b.addEventListener('click',()=>go(i));b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();go((i+d+3)%3,1)}})});go(0)})();
/* phones take the lighter films */
if(matchMedia('(max-width:740px)').matches)document.querySelectorAll('video[data-fm]').forEach(v=>v.dataset.f=v.dataset.fm);

}catch(e){console.error(e)}
try{/* ALLEX round 6: from any document to its entry in the official register. Works on every page that has the document viewer, needs only this file and r6-home.css.
   State registration opens the live card. Trademarks show our own picture of the entry, never a link to the trademark card */
(()=>{const me=document.currentScript&&document.currentScript.src||'',A=me.replace(/[^/]*$/,''),E='https://nsi.eaeunion.org/portal/1995/card/',N='?NUMB_DOC=KZ.16.01.98.003.R.',
S={'000208.05.23':'bcbfbec7-4ad2-43b7-bb13-0226d2849ca9','000355.06.23':'c6519763-026d-4323-9cc7-cae6940222ba','000166.04.23':'a9b66df1-5af3-424e-a414-f5ee099a4aec'},TM=['48144','56945','59139'],
find=s=>{s=String(s||'').replace(/[\s\u200b]/g,'');for(const k in S)if(s.includes(k))return{u:E+S[k]+N+k};for(const k of TM)if(s.includes(k))return{t:k};return null};
let dl;const mk=(n,c,t)=>{const e=document.createElement(n);if(c)e.className=c;if(t)e.textContent=t;return e},show=k=>{if(!dl){dl=mk('dialog','r6-dl');dl.setAttribute('aria-label','Запись в реестре товарных знаков');const x=mk('button','r6-x');x.type='button';x.setAttribute('aria-label','Закрыть');x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';x.onclick=()=>dl.close();const h=mk('div','r6-dh');h.append(mk('p'),x);dl.append(h,mk('img'));dl.addEventListener('click',e=>{if(e.target===dl)dl.close()});document.body.append(dl)}
 const i=dl.querySelector('img');i.width=940;i.height=k==='59139'?1102:1162;i.alt='Запись о товарном знаке №'+k+', статус «Действует», владелец Allex Respect Asia';i.src=A+'r6-tm-'+k+'.webp';dl.querySelector('p').textContent='№'+k+', Госреестр товарных знаков, НИИС Казахстана';dl.showModal();dl.scrollTop=0};
/* the marks block: the button always shows the entry of the sheet in front */
document.querySelectorAll('.r6-mk').forEach(a=>{const m=a.closest('.n-mk'),f=m.querySelector('.n-fan'),D=[...m.querySelectorAll('[data-doc]')].map(d=>find(JSON.parse(d.dataset.doc).n));a.addEventListener('click',()=>{const r=D[[...f.querySelectorAll('button')].findIndex(b=>b.dataset.p==='0')];if(!r)return;if(r.t)show(r.t);else window.open(r.u,'_blank','noopener')})});
/* the document viewers */
const box=(before,cls)=>{const d=mk('div','r6-go'),a=mk('a',cls,'Проверить в реестре'),b=mk('button',cls,'Показать запись в реестре'),p=mk('p');a.target='_blank';a.rel='noopener';b.type='button';d.append(a,b,p);before.before(d);let k;b.onclick=()=>show(k);return r=>{d.hidden=!r;if(r){a.hidden=!r.u;b.hidden=!r.t;k=r.t;if(r.u)a.href=r.u;p.textContent=r.u?'Откроется сайт реестра ЕАЭС. Внизу его окна нажми «Ознакомлен», под ним наша запись.':'Госреестр товарных знаков, НИИС Казахстана.'}return!!r}};
const v=document.querySelector('#dva');if(v){const set=box(v,'bt');v.classList.add('r6-fl');document.querySelectorAll('[data-doc]').forEach(b=>b.addEventListener('click',()=>{const on=set(find(JSON.parse(b.dataset.doc).n));v.classList.toggle('bt',!on)}))}
const s=document.querySelector('#sva');if(s){const set=box(s.parentElement,'bt dk'),f=document.querySelector('#svf'),go=()=>{const on=set(find(f.textContent));s.classList.toggle('dk',!on);s.classList.toggle('ld2',on)};new MutationObserver(go).observe(f,{childList:true,subtree:true});go()}
})();

}catch(e){console.error(e)}
try{/* round 15: bigger flowers, sharp ones at the back too, and the stems sink into the dark below the pack instead of being cut */
/* round 13, Форте on the home page: wild tulips of the steppe hang their heads until the pack comes. Then every one of them stands up */
(()=>{const B=[...document.querySelectorAll('[data-tulips]')];if(!B.length)return;const still=matchMedia('(prefers-reduced-motion:reduce)').matches,base=(document.currentScript||{}).src||'',at=f=>base.replace(/[^/]*$/,f);
const VS='attribute vec2 p;attribute vec3 q;attribute vec4 c;varying vec3 u;varying vec4 k;void main(){u=q;k=c;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}';
const FS='precision mediump float;uniform sampler2D T,L;varying vec3 u;varying vec4 k;void main(){float fd=1.-(u.z>.5?u.z-1.:u.z)/.4;vec4 a=u.z<.5?texture2D(T,u.xy,k.a):texture2D(L,u.xy,k.a);vec3 g=vec3(dot(a.rgb,vec3(.3,.59,.11)));a.rgb=mix(g*vec3(.62,.74,1.15),a.rgb,clamp(k.r,0.,1.))*k.g+a.rgb*a.rgb*k.b;a.a*=clamp(fd,0.,1.);gl_FragColor=vec4(a.rgb*a.a,a.a);}';
/* x and height in widths of the pack picture, size, lean, way it droops, depth 0 near 1 far */
const F=[[-.60,.98,.80,-.10,-1,.75],[.62,1.02,.78,.10,1,.78],[-.30,1.14,.72,-.05,-1,.9],[.36,1.16,.74,.04,1,.86],[.04,1.22,.70,.02,1,.95],[-.47,1.10,1,-.07,-1,.34],[.55,1.05,1.02,.09,1,.28],[.20,1.13,1.04,.03,1,.12],[-.15,1.20,.92,-.03,-1,.42],[.60,.80,1.08,.13,1,0],[-.60,.80,1.10,-.14,-1,.05]],
G=[[-.52,.70,.9,-.42,-1,.3],[-.34,.62,1,-.18,-1,.2],[.50,.72,1,.36,1,.25],[.30,.66,.9,.12,1,.35],[.66,.60,1.1,.62,1,.05],[-.66,.55,1.1,-.66,-1,.05]];
const N=44,run=b=>{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true,depth:false,powerPreference:'low-power'});if(!g)return;c.setAttribute('aria-hidden','true');
 const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
 const S=[...F.map((f,i)=>({f,l:0,z:f[5],i})),...G.map((f,i)=>({f,l:1,z:f[5],i:i+20}))].sort((a,b)=>b.z-a.z),V=new Float32Array(S.length*N*6*9),bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bf);g.bufferData(g.ARRAY_BUFFER,V.byteLength,g.DYNAMIC_DRAW);
 [['p',2,0],['q',3,8],['c',4,20]].forEach(([n,k,o])=>{const l=g.getAttribLocation(p,n);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,k,g.FLOAT,false,36,o)});g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
 let W=0,H=0,cw=0,ch=0,P=null,on=0,l=0,t=0,rise=0,ok=0;const pk=b.parentNode.querySelector('.pk img');
 const tex=(u,f,n)=>{const x=g.createTexture(),i=new Image;i.onload=()=>{g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.uniform1i(g.getUniformLocation(p,n),u);ok++;draw()};i.src=at(f)};
 /* a stem that gets up: one even movement, no bounce */
 const up=x=>{if(x<=0)return 0;if(x>=1)return 1;const a=x*x*(3-2*x),e=1-Math.pow(1-x,3);return a*.45+e*.55};
 const draw=()=>{if(ok<2||!P)return;let k=0;const A=V;
  for(const o of S){const[x,h,sz,ln,dr,z]=o.f,d=Math.abs(x)*.34+(o.i%3)*.05,r=still?1:up((rise-d)/1.25),br=1-r,wd=(o.l?.135:.375)*sz*P.w,LN=(h+(o.l?(Math.abs(ln)>.4?.08:.26):.33))*P.w*(1-.10*br)*(P.t||1),X0=P.x+x*P.w*(x>0?P.r:P.s),Y0=P.y+.78*P.w,bud=o.l?0:wd/800*1961*.439/LN,sw=Math.sin(t*.9+o.i*1.7)*.022*r+Math.sin(t*1.7+o.i)*.012*br,D=(o.l?1.5:2.55-(o.i%4)*.22)*dr*br;
   const sat=.35+.65*r,lum=(.40+.62*r)*(1-.46*z),hot=.34*r*(1-z),bias=z*.25;let px=X0,py=Y0,a0,a1,a2,a3,pv=1;
   for(let j=0;j<=N;j++){const s=j/N,m=o.l?Math.pow(s,1.5):Math.min(1,Math.max(0,(s-.30)/(.70-bud*.72))),q=m*m*(3-2*m),th=ln*(.45+s*.9)+D*q+sw*s*2.2,nx=Math.cos(th),ny=Math.sin(th),w=wd*.5,v=o.l?1-s:s>1-bud?(1-s)/bud*.439:.439+(1-bud-s)/(1-bud)*.561;
    const x1=px-nx*w,y1=py-ny*w,x2=px+nx*w,y2=py+ny*w;if(j){const put=(X,Y,U,Q)=>{A[k++]=X/cw;A[k++]=Y/ch;A[k++]=U;A[k++]=Q;const f=Math.min(1,Math.max(0,(P.y+.74*P.w-Y)/(.40*P.w)));A[k++]=o.l+.4*(1-Math.min(1,f*1.7));A[k++]=sat;A[k++]=lum*(.25+.75*f);A[k++]=hot*f;A[k++]=bias};
      put(a0,a1,0,pv);put(a2,a3,1,pv);put(x1,y1,0,v);put(x1,y1,0,v);put(a2,a3,1,pv);put(x2,y2,1,v)}
    a0=x1;a1=y1;a2=x2;a3=y2;pv=v;px+=Math.sin(th)*LN/N;py-=Math.cos(th)*LN/N}}
  g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.bufferSubData(g.ARRAY_BUFFER,0,A.subarray(0,k));g.drawArrays(g.TRIANGLES,0,k/9);b.style.setProperty('--up',still?1:Math.min(1,Math.max(0,rise/1.2)).toFixed(3))};
 const size=()=>{cw=b.clientWidth;ch=b.clientHeight;const d=Math.min(devicePixelRatio||1,cw>740?1.25:2),w=Math.round(cw*d),h=Math.round(ch*d);if(!w||!h||!pk)return;const r=pk.getBoundingClientRect(),q=b.getBoundingClientRect();if(!r.width)return;const tl=cw>740&&b.parentNode.querySelector('h2,h3'),rt=tl?Math.min(1.12,((tl.getBoundingClientRect().left-r.left-r.width/2)/r.width-.27)/.62):1;P={r:rt,w:r.width,x:r.left-q.left+r.width/2,y:r.top-q.top+r.height/2,s:cw>740?1.12:1,t:1};if(w!==W||h!==H){W=c.width=w;H=c.height=h}draw()};
 const go=m=>{if(!on)return;requestAnimationFrame(go);if(m-l<12)return;const q=Math.min(m-l,34)/1000;l=m;t+=q;if(ok>1)rise+=q;draw()};
 b.prepend(c);tex(0,'r13-tulip.webp','T');tex(1,'r13-leaf.webp','L');size();const R=new ResizeObserver(()=>requestAnimationFrame(size));R.observe(b);if(pk)R.observe(pk);if(still)return;
 new IntersectionObserver(E=>{const e=E[E.length-1],v=e.intersectionRatio>.2;if(v&&!on){on=1;size();l=performance.now();requestAnimationFrame(go)}else if(!v&&!e.isIntersecting){on=0;rise=0;draw()}},{threshold:[0,.21]}).observe(b)};
const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);run(e.target)}}),{rootMargin:'500px'});B.forEach(b=>o.observe(b))})();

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
try{// The brand cloth woven in light. One WebGL canvas for the whole site stands in the block on screen, every other block keeps a sharp still of its last frame.
// <section data-w="black" data-m="1" data-at="78,52" data-r="1"> colour, cloth (0 ikat rhombs, 1 sun star, 2 mudmee waves, 3 weft lattice, 4 Forte threads that shoot up from under the pack, 5 Impegra two bundles that meet and wind round each other, 6 Prostate Complex an even current that parts round the pack, 7 the blow of the double impact), centre in percent, size. data-to=".sel" puts the centre behind that element. el.hit() sends a shock through the threads.
// Always drawn in the real pixels of the screen. A slow device never gets a blurred cloth, it keeps the sharp still and only the light moves over it.
(()=>{const H=[...document.querySelectorAll('[data-w]')];if(!H.length)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),gl=document.createElement('canvas'),g=gl.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;
const FS=`precision highp float;uniform vec2 Z,D,C;uniform float T,S,Q,M,R;uniform vec3 k,m,b,l;uniform sampler2D A;
float h1(float n){return fract(sin(mod(n,1013.)*12.9898)*43758.5453);}
float tri(float x){return abs(fract(x)-.5)*2.;}
float in1(float c,float a,float z,float w){return clamp((c-a)/w+.5,0.,1.)*clamp((z-c)/w+.5,0.,1.);}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/R;
bool nw=M>3.5,weft=M>2.5&&!nw;float tw=(R<1.4?2.:R<2.4?3.:4.)/R,along=weft?p.y:p.x,cross=weft?p.x:p.y,th=floor(along/tw),j=h1(th)-.5,j2=h1(floor(th/5.)+71.)-.5,j3=h1(floor(th/17.)+9.)-.5;
vec2 q0=p-C,s=weft?vec2(p.x,(th+.5)*tw):vec2((th+.5)*tw,p.y),q=s-C;                                    // a thread has one colour across its width
float dye=j*15.+j2*13.+j3*9.;if(M>.5&&M<1.5)dye=j*9.+j2*7.;if(M>1.5&&M<2.5)dye=j*10.+j2*6.;if(weft)dye=j*8.+j2*5.;
if(weft)q.x+=dye;else q.y+=dye;                                                                 // every thread is dyed a little higher or lower, that is the ikat edge
float far=length((p-C)/vec2(max(C.x,D.x-C.x),D.y*(D.x<600.&&D.y>D.x*1.15?.5:.9))),d=(abs(q.x)/.80+abs(q.y))/Q,gold=0.,wv=d;vec3 col=k;
if(M<.5){float n=d*3.1-T*.018,c=fract(n),w=3.1/Q/R;
 col=mix(col,m,in1(c,-.5,.30,w));col=mix(col,b,in1(c,.36,.52,w));gold=in1(c,.52,.545,w);col=mix(col,l,gold);col=mix(col,mix(k,m,.6),in1(c,.60,.80,w));}
else if(M<1.5){float ax=abs(q.x),ay=abs(q.y),sq=max(ax,ay),di=(ax+ay)*.7071,st=min(sq,di)/Q,ed=sq<di?min(ax,ay):abs(ax-ay)*.7071;   // two squares laid across each other make the eight-pointed sun
 wv=st*1.25;float n=st*3.6-T*.02,i=floor(n),tooth=tri(ed/34.),c=fract(n)+(mod(i,2.)<.5?0.:(tooth-.5)*.20),w=3.6/Q/R*1.6;
 col=mix(col,m,in1(c,.06,.34,w));gold=in1(c,.40,.43,w)+in1(c,.66,.685,w);col=mix(col,b,in1(c,.45,.64,w));col=mix(col,l,min(gold,1.));col=mix(col,mix(k,m,.75),in1(c,.76,.92,w));}
else if(M<2.5){float P=212.,x=abs(q.x)/P,zg=tri(x+.5),Hh=128.,y=(q.y-zg*96.)/Hh+T*.028,c=fract(y),w=1./Hh/R*1.2;                          // the river of the Thai mudmee, waves climb past the pack
 wv=length(q/vec2(1.25,1.))/Q;float e=abs(fract(x*2.+.25)-.5)*P*.5/Hh,o=abs(c-.68)+e*.92;
 col=mix(col,m,in1(c,.02,.17,w));gold=in1(c,.205,.225,w)+in1(c,.375,.395,w);col=mix(col,b,in1(c,.235,.365,w));col=mix(col,m,in1(o,-1.,.215,w)*.9);col=mix(col,k,in1(o,-1.,.155,w));gold+=in1(o,.085,.115,w);col=mix(col,b,in1(o,-1.,.055,w));col=mix(col,l,min(gold,1.));}
else if(nw&&M<4.5){float U=min(Q*2.05,D.x*1.42);vec2 uv=(q0+vec2(0.,U*.02))/vec2(U*.79,U)+vec2(.5,.435);       // the mane of our lion lies behind the pack, the pack stands where the face would be. The hair is still, only the light goes through it
 float v=(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)?0.:texture2D(A,uv).r;float sw=.5+.5*sin(uv.x*5.5+uv.y*8.5-T*.75),s2=.5+.5*sin(uv.x*-9.+uv.y*5.-T*.47+2.);sw=sw*sw*sw+.55*s2*s2*s2;
 col=mix(col,mix(m*1.15,b*1.25,v),min(v*1.7,1.));gold=smoothstep(.38,1.,v)*(.34+1.1*sw);col=mix(col,l*1.35,min(gold,1.));wv=length(q0)/Q;}
else if(nw&&M>5.5&&M<6.5){float U=min(Q,D.x*.62);vec2 hub=vec2(sin(T*.45)*.012,.50),o=q0/U-hub;float r=length(o),A=atan(o.x,-o.y);A-=.10*r*r*sin(A)+sin(T*.5+r*2.)*.018*r;          // a fan leaf of the serenoa palm, thirty blades for thirty tablets, light runs from the narrow stem out to every tip
 float K=.1466,n=A/K,i=floor(n),x=fract(n)-.5,aa=abs(i+.5)/15.,h=h1(i+60.),top=(1.46-.42*aa*aa)*(.95+.09*h),sp0=top*.50,y=clamp((r-sp0)/(top-sp0),0.,1.),hw=.5*(1.-y*y)+.0001,s1=x/hw,ok=step(abs(s1),1.)*step(r,top)*step(aa,1.)*smoothstep(.05,.09,r),px=K*r*U;
 float rib=1.-smoothstep(.55,1.5,abs(x)*px),ed=1.-smoothstep(.5,1.4,(1.-abs(s1))*hw*px),run=fract(r*.62-T*.13-aa*.22);run=run*run*run*run;
 vec3 body=mix(mix(k,m,.8),b*1.12,step(0.,s1)*.75+.10*h)*(1.-.28*y);col=mix(col,body,ok);gold=ok*(rib*(.50+1.0*run)+ed*.34);col=mix(col,l*1.15,min(gold,1.));
 float stx=abs(o.x-.05*o.y*o.y)*U,st=step(0.,o.y)*(1.-smoothstep(3.5,5.,stx));col=mix(col,b,st);float sl=step(0.,o.y)*(1.-smoothstep(.5,1.6,abs(stx-4.)));col=mix(col,l,sl*.8);gold+=sl*.6;wv=r*.8;}
else if(nw&&M>7.5&&M<8.5){float U=Q*.30;vec2 z=q0/U;z.x+=.5*mod(floor(z.y/.86+.5),2.);vec2 e=vec2(fract(z.x+.5)-.5,(fract(z.y/.86+.5)-.5)*.86);vec2 id=vec2(floor(z.x+.5),floor(z.y/.86+.5));          // threads climb over rows of studs
 float up=.72+.28*sin(T*.8-id.x*.9+id.y*.7),bmp=exp(-dot(e,e)*26.)*up,sp=U*.115,v=(q0.y+bmp*U*.30)/sp,c=abs(fract(v)-.5)*sp,ln=1.-smoothstep(.5,1.6,c);
 col=mix(col,mix(m,b,bmp),.35+.65*bmp);gold=ln*(.22+1.1*bmp);col=mix(col,l*1.2,min(gold,1.));wv=length(q0)/Q;}
else if(nw&&M>8.5){float r=length(q0),A=atan(q0.y,q0.x),rr=r/Q,buzz=sin(A*30.)*sin(T*5.)*Q*.011*exp(-rr*1.7)*smoothstep(.10,.3,rr),sp=Q*.052*(1.+rr),v=(r+buzz*3.)/sp-T*.22,c=abs(fract(v)-.5)*sp,ln=1.-smoothstep(.5,1.6,c);       // the tremble of the ring runs outwards and dies down
 gold=ln*(1.15*exp(-rr*1.25)+.10);col=mix(col,m,exp(-rr*1.2));col=mix(col,l*1.2,min(gold,1.));wv=rr;}
else if(nw&&M>6.5){bool hitm=true;vec2 o=p-C-vec2(0.,hitm?0.:Q*.92);float A=atan(o.x,-o.y),rr=length(o),K=hitm?.10472:.0698,n=A/K,i=floor(n),c=abs(fract(n)-.5)*K*rr,h=h1(i+40.),e=h1(i*3.+7.);
 float beam=1.-smoothstep(.45,1.5+.4*e,c),st=smoothstep(.22+.75*h,.55+.95*h,rr/Q),ph=fract(rr/(Q*1.9)-T*(.055+.035*e)-h),tail=ph*ph*ph*ph;                     // each thread starts at its own height, a charge runs up along it
 float fan=hitm?1.:smoothstep(1.42,.75,abs(A));gold=beam*st*fan*(.34+.9*tail);col=mix(col,m,fan*st*step(.62,e)*.75);col=mix(col,l,min(gold,1.));wv=rr/Q*.8;}
else if(nw&&M<5.5){float yy=q0.y/Q,br=.5-.5*cos(T*.52),br2=.5-.5*cos(T*.52-.34),S=(sin(yy*2.75+.25)*.235+sin(yy*5.1-.6)*.035)*Q,ax=abs(q0.x)/Q,u=q0.x-S/(1.+ax*ax*.62),sd=u<0.?0.:1.;          // two bodies share one line: hers in copper, his in pale gold, they come close, stay a breath apart and part again
 float gap=mix(.018,.085,sd<.5?br:br2)*Q,sp=Q*.062,e=(abs(u)-gap)/sp,i=floor(e+.5),c=abs(e-i)*sp/(1.+.55*abs(cos(yy*2.75+.25))*step(ax,1.)),ok=step(-.5,e)*step(i,11.5);
 float wd=mix(2.1,.75,min(i/7.,1.)),ln=ok*(1.-smoothstep(wd-.6,wd+.5,c))*mix(1.,.30,min(i/11.,1.)),run=.5+.5*sin(yy*2.2-T*.9*(sd*2.-1.)+i*.55);
 float body=ok*exp(-max(e,0.)*.30);col=mix(col,m,body*.75);col=mix(col,sd<.5?b:l,min(ln*(.55+.6*run),1.));gold=ln*run*(.4+.6*sd);float near=(1.-br)*exp(-pow(abs(u)/(Q*.05),2.))*exp(-yy*yy*1.6);col=mix(col,l,near*.55);gold+=near*.5;wv=max(e,0.)*.12;}
else if(nw){vec2 z=q0;z.y+=sin(z.x/(Q*.62)+T*.11)*Q*.045+sin(z.x/(Q*1.5)-T*.07)*Q*.08;float A2=Q*Q*.30,r2=max(dot(z,z),A2*.35),ps=z.y*(1.-A2/r2),gy=length(vec2(2.*z.x*z.y*A2/(r2*r2),1.-A2/r2+2.*z.y*z.y*A2/(r2*r2))),sp=Q/12.,n=ps/sp,i=floor(n+.5),c=abs(n-i)*sp/max(gy,.25);      // lines of a quiet stream round a stone
 float wd=mod(i,4.)<.5?1.7:1.15,ln=1.-smoothstep(wd-.75,wd+.35,c),go=.5+.5*sin(z.x/(Q*.75)-T*.34+i*.9);gold=ln*(.26+.62*go*go*go)*smoothstep(A2*.55,A2*1.1,dot(z,z));col=mix(col,m,.5+.5*sin(i*1.3));col=mix(col,l,gold);wv=length(z)/Q;}
else{float a=q.x/152.,e=q.y/118.+T*.006,u=a+e,v=a-e;vec2 id=floor(vec2(u,v)+.5),f=abs(fract(vec2(u,v)+.5)-.5);float c=max(f.x,f.y)*2.,w=.017/R*1.3,od=mod(id.x+id.y,2.);   // small rhombs side by side, thread runs across
 vec2 cc=vec2((id.x+id.y)*.5*152.,((id.x-id.y)*.5-T*.006)*118.);wv=length(cc)/Q*1.05;
 col=mix(col,mix(m,b,od*.55),in1(c,.50,.80,w));gold=in1(c,.88,.915,w);col=mix(col,b,in1(c,.20,.40,w));gold+=in1(c,.40,.435,w)*od+in1(c,-1.,.085,w);col=mix(col,l,min(gold,1.));
 dye=h1(id.x*7.+id.y*31.+500.);wv+=dye*.12;}
float ring=fract(T*.075)*3.4-.3,w=exp(-pow((wv-ring)*3.2,2.))*smoothstep(3.1,1.6,ring);                 // light that travels outwards from the pack
float sh=S<0.?0.:exp(-pow((d-S*2.9)*4.,2.))*exp(-S*1.7)*2.6;
vec2 sp=(p-C-vec2(sin(T*.21)*D.x*.10,-D.y*.12+cos(T*.17)*D.y*.06))/vec2(D.x*.46,D.y*.62);float L=exp(-dot(sp,sp)*1.5);
float fade=weft?smoothstep(1.02,.18,far):smoothstep(1.25,.25,far);if(nw){bool tall=D.y>D.x*1.05;float sd=C.x<D.x*.5?1.:-1.;fade=tall?(M>7.5||(M>5.5&&M<6.5)?smoothstep(.36,.20,(p.y-C.y)/D.y):smoothstep(.44,.22,(p.y-C.y)/D.y)):M>6.5&&M<7.5?smoothstep(1.1,.3,far):smoothstep(.40,.13,(p.x-C.x)*sd/D.x);}      // no thread runs under the text
float amt=clamp(((nw?.62:.20)+(nw?.38:.80)*L+w*(nw?.18:weft?.85:.55)+sh)*fade,0.,1.6);if(nw)gold*=.5;
vec3 o=mix(k,col,min(amt,1.));o+=l*(w*.10+sh*.34)*(gold*1.6+.35)*fade;
float rd=abs(fract(along/tw)-.5)*2.,pk=mod(floor(cross/tw/1.5)+mod(th,2.),2.);                              // the round of the thread and the pick that crosses it, seen on a sharp screen
o*=.93+.14*h1(th+3.);o*=(1.05-.17*rd*rd*step(1.5,R))*(.955+.08*pk);
o*=mix(.86,1.12,L);o+=(h1(p.x*3.1+p.y*7.7+fract(T))-.5)/170.;gl_FragColor=vec4(o,1.);}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return;g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const at=g.getAttribLocation(P,'a');g.enableVertexAttribArray(at);g.vertexAttribPointer(at,2,g.FLOAT,false,0,0);
const u={};for(const n of['Z','D','C','T','S','Q','M','R','k','m','b','l'])u[n]=g.getUniformLocation(P,n);
const X=s=>s.match(/../g).map(h=>parseInt(h,16)/255);
//        ground   band     broad    fine gold
const W={black:['0B0D0D','1E170C','33260F','8A6829'],wine:['3A0911','540F1B','6B1724','B07A35'],emerald:['05271D','0A3C2D','0F5440','AF8A3D'],bronze:['1A1209','2E210F','4A3517','B28A3E'],ivory:['F3EAD7','EDE1C8','E7D7B6','D9BE83'],gold:['DDB360','E5BF71','EBCB86','FAE7B8'],pair:['F3EAD7','EDDFC6','7C1628','B8862F'],pairw:['3A0911','4A0E19','E9D3B4','C8964A']};
for(const n in W)W[n]=W[n].map(X);
g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,1,1,0,g.LUMINANCE,g.UNSIGNED_BYTE,new Uint8Array([0]));[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(([a,b])=>g.texParameteri(g.TEXTURE_2D,a,b));
if(H.some(e=>e.dataset.m==='4')){const im=new Image;im.src=(document.body.dataset.r||'')+'a/mane.webp';im.decode().then(()=>{g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,im);V.forEach(v=>{if(v.m===4){v.ok=0;if(v.near)still(v)}})}).catch(()=>{})}
let t=+(location.hash.match(/w=([\d.]+)/)||[,8])[1],run=0,cur=null,last=0,lite=0,av=33,fr=0,quiet=0;
const V=H.map(el=>{const bx=document.createElement('wv-g'),cv=document.createElement('canvas');bx.className='wv';cv.width=cv.height=1;bx.setAttribute('aria-hidden','true');bx.append(cv);el.prepend(bx);const v={el,bx,cv,x:cv.getContext('2d'),a:0,near:0,s:-1,m:+el.dataset.m||0,c:W[el.dataset.w]||W.black,top:!!el.closest('dialog')};
// one pixel of the canvas is one pixel of the screen, the canvas edge sits on the pixel grid
v.fit=()=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;v.w=r.width;v.h=r.height;const dp=devicePixelRatio||1,A=r.width*r.height,f=dp>2&&A*dp*dp<2.9e6?Math.min(dp,3):Math.min(dp,2,Math.sqrt(1.1e7/A));v.R=f;v.pw=Math.max(8,Math.ceil(r.width*f)+1);v.ph=Math.max(8,Math.ceil(r.height*f)+1);
const x=r.left+el.clientLeft,y=r.top+scrollY+el.clientTop;v.css=`width:${v.pw/f}px;height:${v.ph/f}px;left:${Math.floor(x*dp+.01)/dp-x}px;top:${Math.floor(y*dp+.01)/dp-y}px;right:auto;bottom:auto`;cv.style.cssText=v.css;
let c=(el.dataset.at||'50,50').split(',').map(n=>n/100),to=el.dataset.to&&el.querySelector(el.dataset.to);if(to){const b=to.getBoundingClientRect();if(b.width)c=[(b.left+b.width/2-r.left)/r.width,(b.top+b.height*.5-r.top)/r.height]}
if(v.g)c=v.g;v.C=[c[0]*r.width,c[1]*r.height];v.q=(+el.dataset.r||1)*Math.max(300,Math.min(620,r.height*.72));v.ok=0;if(v.near)still(v)};
el.hit=()=>{if(!calm.matches)v.s=0};
// el.aim(x, y, 'wine', 2) moves the centre of the figure and dyes the threads anew, a new cloth comes up out of the plain ground
el.aim=(x,y,w,m)=>{v.g=[x,y];v.n=W[w]||v.c;v.nm=m??v.m;if(calm.matches||cur!==v||!run){v.mv=0;v.c=v.n;v.m=v.nm;v.ok=0;if(v.w){v.C=[x*v.w,y*v.h];if(v.near)still(v)}}else v.mv=v.nm===v.m?2:1};return v});
function paint(v){const w=v.pw,h=v.ph;if(gl.width!==w||gl.height!==h){gl.width=w;gl.height=h}g.viewport(0,0,w,h);
g.uniform2f(u.Z,w,h);g.uniform2f(u.D,v.w,v.h);g.uniform2f(u.C,v.C[0],v.C[1]);g.uniform1f(u.T,t);g.uniform1f(u.S,v.s);g.uniform1f(u.Q,v.q);g.uniform1f(u.M,v.m);g.uniform1f(u.R,v.R);g.uniform3fv(u.k,v.c[0]);g.uniform3fv(u.m,v.c[1]);g.uniform3fv(u.b,v.c[2]);g.uniform3fv(u.l,v.c[3]);g.drawArrays(g.TRIANGLES,0,3)}
// the still of a block, made when the block comes near and let go when it is far
function still(v){if(!v.C)return;paint(v);if(v.cv.width!==v.pw||v.cv.height!==v.ph){v.cv.width=v.pw;v.cv.height=v.ph}v.x.drawImage(gl,0,0);v.ok=1}
// the WebGL picture is copied into the block's own flat canvas: a live WebGL layer under the fixed header left a black band in the block
function live(v){still(v)}
function tick(n){if(!run)return;run=requestAnimationFrame(tick);const d=n-last,q=cur.s>=0?14:31;if(d<q)return;
if(last&&d<600&&cur.s<0&&n>quiet){av+=(d-av)*.08;if(++fr>24&&av>70){lite=1;const c=cur;stop();still(c);V.forEach(v=>v.bx.append(document.createElement('i')));return}}
last=n;if(n<quiet&&cur.s<0)return;const s=Math.min(d,120)/1000;t+=s;if(once&&cur.s<0&&!cur.mv&&(cur.u=(cur.u||0)+s)>2.5){stop();still(cur);return}if(cur.mv)dye(cur,s);if(cur.s>=0){cur.s+=s;if(cur.s>2.6)cur.s=-1}if(cur.C)still(cur)}
function dye(v,s){const out=v.mv<2,e=1-Math.exp(-s*(out?13:6)),a=v.g[0]*v.w,b=v.g[1]*v.h,to=out?[v.n[0],v.n[0],v.n[0],v.n[0]]:v.n;let far=0;
v.c=v.c.map((r,i)=>r.map((n,j)=>{const x=n+(to[i][j]-n)*e;far=Math.max(far,Math.abs(to[i][j]-x));return x}));
if(out){if(far<.05){v.m=v.nm;v.C=[a,b];v.mv=2}}else{v.C=[v.C[0]+(a-v.C[0])*e,v.C[1]+(b-v.C[1])*e];if(far<.002&&Math.abs(a-v.C[0])+Math.abs(b-v.C[1])<1){v.C=[a,b];v.c=v.n;v.mv=0}}}
const once=document.body.classList.contains('comp');   // on the company page each cloth moves for a moment and rests
const stop=()=>{cancelAnimationFrame(run);run=0};
const pick=()=>{let b=null;V.forEach(v=>{if(v.a>0&&v.C&&(!b||v.top>b.top||v.top===b.top&&v.a>b.a))b=v});const go=b&&!lite&&!calm.matches&&!document.hidden&&!(once&&b.u>2.5&&b.s<0);if(b&&b!==cur){cur=b;if(go)live(b)}if(go&&!run){last=0;run=requestAnimationFrame(tick)}else if(!go&&run)stop()};
const io=new IntersectionObserver(E=>{E.forEach(e=>{V.find(v=>v.el===e.target).a=e.isIntersecting?e.intersectionRect.width*e.intersectionRect.height:0});pick()},{threshold:[0,.1,.25,.5,.75,1]});
const nr=new IntersectionObserver(E=>E.forEach(e=>{const v=V.find(v=>v.el===e.target);v.near=e.isIntersecting;if(v.near){if(!v.C)v.fit();else if(!v.ok)still(v)}else if(v.cv.width>1){v.cv.width=v.cv.height=1;v.ok=0}}),{rootMargin:'70% 0px'});
const ro=new ResizeObserver(E=>{E.forEach(e=>V.find(v=>v.el===e.target).fit());if(cur)pick()});V.forEach(v=>{nr.observe(v.el);io.observe(v.el);ro.observe(v.el)});
// while a finger moves the page the cloth waits, so the scroll stays smooth
if(matchMedia('(pointer:coarse)').matches)addEventListener('scroll',()=>{quiet=performance.now()+140},{passive:true});
document.addEventListener('visibilitychange',pick);calm.addEventListener('change',pick)})();

}catch(e){console.error(e)}
try{/* round 8: films play only while they are on screen, phones take the light file */
(()=>{const ph=matchMedia('(max-width:740px)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('video[data-v8]').forEach(v=>{const b=v.dataset.v8;v.muted=true;if(ph&&b.includes('/r8-'))v.poster=b+'-m.webp';if(still)return;
const go=()=>{const p=v.play();p&&p.catch(()=>addEventListener('touchstart',()=>v.dataset.on&&v.play().catch(()=>{}),{once:true,passive:true}))};
new IntersectionObserver(E=>{const on=E[E.length-1].isIntersecting;v.dataset.on=on?'1':'';if(on){if(!v.src){if(v.dataset.from)v.addEventListener('loadedmetadata',()=>{v.currentTime=+v.dataset.from},{once:true});v.src=b+(ph?'-m.mp4':'.mp4')}go()}else if(v.src)v.pause()},{rootMargin:'120px 0px'}).observe(v)})})();

}catch(e){console.error(e)}
try{/* round 8, home: the ring ground. The wave itself slowly changes its shape while it runs outward */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.n-w[data-k=r8r]').forEach(w=>{const im=w.closest('section').querySelector('.pk img'),c=document.createElement('canvas'),x=c.getContext('2d');w.append(c);
const g1=document.createElement('div'),g2=document.createElement('div');g1.className=g2.className='r5-gr';w.append(g1,g2);
const N=96,Q=1.125,CO=[],SI=[];for(let i=0;i<=N;i++){const a=i/N*6.283185;CO.push(Math.cos(a));SI.push(Math.sin(a))}
let W=0,H=0,D=1,X=0,Y=0,R=0,G,on=0,raf=0,last=0,T=4;
const size=()=>{const o=w.getBoundingClientRect(),r=im.getBoundingClientRect();if(!o.width||!r.width)return;D=Math.min(devicePixelRatio||1,1.5);W=o.width;H=o.height;c.width=W*D;c.height=H*D;X=r.left-o.left+r.width/2;Y=r.top-o.top+r.height/2;R=Math.max(r.width,r.height)*.17;
 G=x.createRadialGradient(X,Y,R,X,Y,Math.max(W,H)*.78);G.addColorStop(0,'#FFA07A');G.addColorStop(.3,'#E0668F');G.addColorStop(.62,'#7A6CF5');G.addColorStop(1,'#3E37A8');draw()};
const draw=()=>{if(!W)return;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.strokeStyle=G;x.lineJoin='round';const far=Math.hypot(Math.max(X,W-X),Math.max(Y,H-Y)),p=T/5.2,f=p-Math.floor(p),b=Math.floor(p);
 for(let k=0;k<30;k++){const n=k+f,r=R*Math.pow(Q,n);if(r>far*1.2)break;const age=T-n*5.2,/* every ring keeps the shape it was born with and goes on changing */
  a3=.075*Math.sin(age*.115+.6),a4=.085*Math.sin(age*.083+2.1),a6=.05*Math.sin(age*.17+1),a9=.022*Math.sin(age*.21),s3=T*.10+n*.05,s4=-T*.07-n*.04,s6=T*.13,s9=-T*.2;
  x.beginPath();for(let i=0;i<=N;i++){const a=i/N*6.283185,q=r*(1+a3*Math.sin(3*a+s3)+a4*Math.sin(4*a+s4)+a6*Math.sin(6*a+s6)+a9*Math.sin(9*a+s9)),u=X+CO[i]*q,v=Y+SI[i]*q;i?x.lineTo(u,v):x.moveTo(u,v)}
  x.closePath();x.globalAlpha=Math.min(1,n/2)*((b-k)%2===0?1:.62);x.lineWidth=r*((b-k)%2===0?.026:.009);x.stroke()}x.globalAlpha=1};
const tick=t=>{if(!on)return;raf=requestAnimationFrame(tick);if(t-last<30)return;T+=Math.min(t-last,90)/1000;last=t;draw()};
new ResizeObserver(size).observe(w);new ResizeObserver(size).observe(im);
new IntersectionObserver(E=>{on=E[E.length-1].isIntersecting&&!still?1:0;cancelAnimationFrame(raf);if(on){last=performance.now();raf=requestAnimationFrame(tick)}},{rootMargin:'80px 0px'}).observe(w)})})();

}catch(e){console.error(e)}
try{/* round 10: a film that is on screen keeps running, some phones stop a looped film at its end */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const S=new Set(),io=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?S.add(e.target):S.delete(e.target)));
document.querySelectorAll('.r5-f video,video[data-v8]').forEach(v=>{io.observe(v);const go=()=>{if(S.has(v)&&v.src&&v.paused&&!document.hidden)v.play().catch(()=>{})};['pause','ended'].forEach(n=>v.addEventListener(n,()=>setTimeout(go,60)))})})();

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
