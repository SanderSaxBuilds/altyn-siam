/* ALLEX, second version of the inside pages, 28.12.2026 */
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
