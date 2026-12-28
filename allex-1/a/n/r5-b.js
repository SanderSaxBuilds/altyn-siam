/* second set of three inside pages, 28.12.2026 */
(()=>{const m=document.querySelector('.r5b');if(!m)return;const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=(q,r=m)=>r.querySelector(q),$$=(q,r=m)=>[...r.querySelectorAll(q)];
const seen=(el,f)=>new IntersectionObserver(E=>f(E[E.length-1].isIntersecting)).observe(el);
{const d=$('.s-doors');if(d)d.addEventListener('animationend',e=>{if(e.target.matches('.r'))d.classList.add('open')})}
/* six: names above follow the strip, the mouse can drag it */
const D=$('.x-deck');if(D){const P=$$('.x-p'),N=$$('.x-top nav a');let cur=-1;
 const at=()=>{const c=D.scrollLeft+D.clientWidth/2;let b=0,d=1e9;P.forEach((p,i)=>{const x=Math.abs(p.offsetLeft+p.offsetWidth/2-c);if(x<d-1){d=x;b=i}});if(D.scrollLeft<4)b=0;if(D.scrollLeft>D.scrollWidth-D.clientWidth-4)b=P.length-1;if(b!==cur){cur=b;N.forEach((n,i)=>{n.classList.toggle('on',i===b);i===b?n.setAttribute('aria-current','true'):n.removeAttribute('aria-current')})}};
 const go=(i,s)=>{const p=P[i];D.scrollTo({left:p.offsetLeft+p.offsetWidth/2-D.clientWidth/2,behavior:s||still?'instant':'smooth'})};
 N.forEach((n,i)=>n.addEventListener('click',e=>{e.preventDefault();cur=-1;go(i);D.addEventListener('scrollend',()=>{cur=-1;at()},{once:true})}));D.addEventListener('scroll',at,{passive:true});at();
 const h=P.findIndex(p=>'#'+p.id===location.hash);if(h>0)go(h,1);
 let x0=0,s0=0,dn=0,mv=0;D.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;dn=1;mv=0;x0=e.clientX;s0=D.scrollLeft});
 addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-x0;if(Math.abs(d)>5){mv=1;D.classList.add('drag')}if(mv)D.scrollLeft=s0-d});
 addEventListener('pointerup',e=>{if(!dn)return;dn=0;if(!mv)return;const l=D.scrollLeft,t=P.map(p=>p.offsetLeft+p.offsetWidth/2-D.clientWidth/2),k=l>s0?1:-1;let i=t.findIndex(v=>v>=l-1);if(i<0)i=P.length-1;if(k<0&&i>0)i--;go(i);setTimeout(()=>D.classList.remove('drag'),450)});
 D.addEventListener('click',e=>{if(mv){e.preventDefault();mv=0}},true);
 D.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();go(Math.max(0,Math.min(5,cur+k)))}});
 const a=$('.x-go .n-go'),B=$$('.x-six button');B.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const L=B.filter(x=>x.getAttribute('aria-pressed')==='true').map(x=>x.dataset.n),all=!L.length||L.length===6;
  a.textContent=all?'Заказать все шесть':'Заказать '+L.join(', ');a.href='https://wa.me/77713260229?text='+encodeURIComponent('Здравствуйте. Хочу заказать Шипастую резину'+(all?', все шесть коробок.':': '+L.join(', ')+'.'))}));
 /* the same line goes on below: it lies under the body, then passes between the words */
 const L=$('.x-low'),S=$('.x-v'),six=$('.x-six'),K6=$$('.x-six button');
 const route=()=>{const o=L.getBoundingClientRect(),W=o.width,big=W>739,q=big?Math.max(10,W/2-600):0,lx=big?q+26:15,rx=W-lx,P=[big?[-30,30]:[W+30,24]];
  const box=$$('[data-l]',L).map(e=>{const r=e.getBoundingClientRect();return{k:e.dataset.l,a:r.top-o.top,b:r.bottom-o.top,l:r.left-o.left,w:r.width}});
  const low=$('.x-size').getBoundingClientRect().bottom-o.top,add=(x,y,s)=>P.push([x,y,s]);
  box.forEach(({k,a,b,l,w},i)=>{if(k==='u'){const Y=big?low+24:b-18;if(!big)add(W*.5,a+34);add(big?lx-6:lx,(a+b)/2,1);add(big?l+110:l+100,Y);add(big?W*.55:l+w-120,Y+(big?26:0));return}
   if(big&&i===1)return;const X=k==='l'?lx:rx,t=0;if(t){add(X,a+6,1);add(X,b-6,1)}else add(X,(a+b)/2,1)});
  const s=K6.map(b=>{const r=b.getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height*.43]}),R=[...new Set(s.map(v=>v[1]))];let last=1;
  R.forEach((y,i)=>{const row=s.filter(v=>v[1]===y),dir=(P[P.length-1][0]>W/2)?-1:1;if(dir<0)row.reverse();row.forEach((v,j)=>add(v[0],y+(j%2?9:-9)));if(i<R.length-1)add(dir<0?lx-4:rx+4,(y+R[i+1])/2,1);else add(dir<0?-40:W+40,y+26);last=dir});
  let d=`M${P[0][0]} ${P[0][1]}`;const hd=(i,j)=>{const p=P[i],o=P[j],dx=o[0]-p[0],dy=o[1]-p[1],m=Math.hypot(dx,dy);if(p[2])return[0,dy*(Math.abs(dx)<30?.33:.72)];const u=P[Math.max(0,i-1)],v=P[Math.min(P.length-1,i+1)],x=v[0]-u[0],y=v[1]-u[1],h=Math.hypot(x,y)||1,s=j>i?1:-1;return[x/h*m*.34*s,y/h*m*.34*s]};
  for(let i=0;i<P.length-1;i++){const b=P[i],c=P[i+1],g=hd(i,i+1),h=hd(i+1,i);d+=`C${[b[0]+g[0],b[1]+g[1],c[0]+h[0],c[1]+h[1],c[0],c[1]].map(v=>v.toFixed(1)).join(' ')}`}
  S.setAttribute('viewBox',`0 0 ${W} ${o.height}`);$$('path',S).forEach(p=>p.setAttribute('d',d))};
 route();new ResizeObserver(route).observe(L);if(document.fonts)document.fonts.ready.then(route)}
/* the ring: two springs of waves, his and hers, the press brings them together */
const cv=$('.r-f canvas');if(cv){const H=$('.r-hold'),C=$$('[data-c]'),gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});let tp=0,p=0,fp=0,on=1,raf=0,t=0,last=0,fx=null,fy=0,fr=0,demo=still?0:1;
 const pat=[];for(let i=0;i<40;i++){const k=Math.min(1,i/16);pat.push(18+k*90|0,70-k*58|0)}
 const press=v=>{demo=0;tp=v;try{navigator.vibrate&&navigator.vibrate(v?pat:0)}catch(e){}if(still){p=v;draw(0)}};
 H.addEventListener('pointerdown',e=>{if(e.button)return;press(1)});['pointerup','pointercancel','pointerleave'].forEach(k=>H.addEventListener(k,()=>tp&&!demo&&press(0)));H.addEventListener('contextmenu',e=>e.preventDefault());
 H.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();press(1)}});H.addEventListener('keyup',()=>press(0));H.addEventListener('blur',()=>tp&&press(0));
 let U={},ok=0;if(gl){const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',F=`precision highp float;uniform vec2 R,C;uniform float t,p,s,q;
float h(vec2 v){v=fract(v*vec2(123.34,456.21));v+=dot(v,v+45.32);return fract(v.x*v.y);}
float w(vec2 v,float ph,float sg){float a=atan(v.y,v.x),d=length(v);d+=.030*sin(a*3.+t*.35*sg+ph)+.018*sin(a*5.-t*.27+ph*2.);float k=mix(15.,25.,p)/s,x=d*k-t*mix(1.7,4.6,p)+ph;float c=.5+.5*cos(x);return mix(pow(c,6.)*1.15,pow(c,9.)*1.2,p)*exp(-d*mix(.95,.62,p)/s)*smoothstep(.05,.24,d/s);}
void main(){vec2 v=(gl_FragCoord.xy-C)/q;float sep=mix(.66,.05,smoothstep(0.,1.,p))*s;vec2 e=vec2(sep,sep*.42);float A=w(v+e,0.,1.),B=w(v-e,1.6,-1.);
vec3 g=mix(vec3(.050,.036,.215),vec3(.105,.060,.36),smoothstep(1.7,0.,length(v)/s));vec3 c=g+A*vec3(.40,.31,1.)*mix(.50,.85,p)+B*mix(vec3(.62,.28,.86),vec3(1.,.40,.34),.35+.65*p)*mix(.40,.80,p)+A*B*vec3(1.,.66,.62)*mix(.35,.55,p);
float n=h(gl_FragCoord.xy+fract(t)*61.)-.5;c=min(c,vec3(1.,.93,.96));c+=n*mix(.075,.12,p);gl_FragColor=vec4(c,1.);}`;
  const P=gl.createProgram();for(const[k,x]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){const o=gl.createShader(k);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(P,o)}gl.linkProgram(P);ok=gl.getProgramParameter(P,gl.LINK_STATUS);if(ok){gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');const l=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);for(const n of['R','C','t','p','s','q'])U[n]=gl.getUniformLocation(P,n)}}
 let W=0,h=0,d=1;const size=()=>{d=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;h=cv.clientHeight;cv.width=W*d|0;cv.height=h*d|0;if(still)draw(0)};
 const draw=dt=>{const o=cv.getBoundingClientRect(),mid=o.top+h/2;let b=null,bd=1e9;C.forEach(c=>{const r=c.getBoundingClientRect(),y=r.top+r.height*(c.matches('.r-top')?.36:.5),q=Math.abs(y-mid);if(q<bd){bd=q;b=[c.matches('.r-top')&&W>739?W*.55:r.left+r.width/2,y-o.top,Math.max(.62,Math.min(r.width,r.height,W)/520)];fp=+c.dataset.p||0}});
  if(fx===null||still)[fx,fy,fr]=b;else{const k=1-Math.exp(-dt*5);fx+=(b[0]-fx)*k;fy+=(b[1]-fy)*k;fr+=(b[2]-fr)*k}
  if(!ok)return;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.C,fx*d,cv.height-fy*d);gl.uniform1f(U.t,t);gl.uniform1f(U.p,p);gl.uniform1f(U.s,fr);gl.uniform1f(U.q,520*d);gl.drawArrays(gl.TRIANGLES,0,3)};
 const tick=n=>{if(!on)return;const dt=Math.min((n-last)/1000,.05);last=n;t+=dt;if(demo){demo+=dt;tp=demo>2&&demo<4.4?.8:0;if(demo>6)demo=0}const g=Math.max(tp,fp);p+=(g-p)*(1-Math.exp(-dt*(g>p?2.6:1.8)));if(p<.001)p=0;
  m.style.setProperty('--p',p.toFixed(3));if(p>.02){H.style.setProperty('--jx',(Math.sin(t*73)*p*2.4).toFixed(2)+'px');H.style.setProperty('--jy',(Math.cos(t*91)*p*2).toFixed(2)+'px')}draw(dt);raf=requestAnimationFrame(tick)};
 size();new ResizeObserver(size).observe(cv);if(still){addEventListener('scroll',()=>draw(0),{passive:true})}else seen($('.r-f'),v=>{on=v;cancelAnimationFrame(raf);if(v){last=performance.now();raf=requestAnimationFrame(tick)}})}
})();
