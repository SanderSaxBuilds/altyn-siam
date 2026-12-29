/* ALLEX round 6, inside pages, 28.12.2026 */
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
 const root=(P,w,t,dl)=>{const n=w>3?6:3,L=j=>100*Math.pow((j+1)/n,.75),q=path(P,0);for(let j=0;j<n;j++)el(q,w*(1-j/n)+2.4,'a',t,dl,L(j));for(let j=0;j<n;j++)el(q,w*(1-j/n)+.7,'b',t,dl,L(j));for(let j=0;j<n;j++)el(path(P,-w*(1-j/n)*.24),w*(1-j/n)*.26+.35,'c',t,dl,L(j))};
 const F=$$('.p6-root .t6-ph',E).map(f=>{const r=f.getBoundingClientRect();return[r.left-R.left+r.width/2,r.top-R.top+r.height/2,r.width,r.height]}),hd=$('.p6-root h2',E).getBoundingClientRect(),hy=hd.top-R.top,fy=F[0][1],fw=F[0][2],hx=(()=>{const g=document.createRange();g.selectNodeContents($('.p6-root h2',E));return Math.max(...[...g.getClientRects()].map(r=>r.right))-hd.left})(),three=wide&&F[3][1]-F[0][1]>F[0][3],mx=three?(F[1][0]+F[2][0])/2:W*.493;
 const ip=$('.p-buy p',E),pg=document.createRange();pg.selectNodeContents(ip);const pr=[...pg.getClientRects()],pt=Math.min(...pr.map(r=>r.top))-R.top,pb=Math.max(...pr.map(r=>r.bottom))-R.top,px=Math.min(W-16,Math.max(...pr.map(r=>r.right))-R.left+26);
 const bt=(r=>[r.top-R.top,r.bottom-R.top])($('.p-buy .n-b',E).getBoundingClientRect());const A0=wide?[]:[...walk([x0,-6],[px,pt+2],4,8),...walk([px,pt+2],[W-10,bt[0]-6],3,7).slice(1),...walk([W-10,bt[0]-6],[W-10,bt[1]+8],0,3).slice(1)];
 const A=[...A0,...walk(wide?[x0,-6]:A0[A0.length-1],wide?[W*.53,hy-6]:[Math.max(W*.9,hd.left-R.left+hx+22),hy+hd.height+2],wide?40:9,wide?16:12).slice(wide?0:1)],B=walk(A[A.length-1],wide?[mx,hy+hd.height+10]:[W*.5,fy-fw*.1],wide?0:9,9),ub=$('.p6-root ul',E).getBoundingClientRect().bottom-R.top,C=wide?walk(B[B.length-1],[mx,ub-20],7,14):walk(B[B.length-1],[tx,ty],15,22),Z=wide?walk([mx,ub-20],[tx+T.width*.12,T.top-R.top+T.height*.16],10,8):[],trunk=[...A,...B.slice(1),...C.slice(1),...Z.slice(1)];
 const TR=[];$$('h2,p,b,small,i,li .t6-tx>span',E).forEach(e=>{if(e.closest('.t6'))return;const g=document.createRange();g.selectNodeContents(e);for(const r of g.getClientRects())if(r.width>2&&r.height>2)TR.push([r.left-R.left-5,r.top-R.top-1,r.right-R.left+5,r.bottom-R.top+1])});
 $$('.p-buy .n-b a',E).forEach(e=>{const r=e.getBoundingClientRect();TR.push([r.left-R.left-4,r.top-R.top-4,r.right-R.left+4,r.bottom-R.top+4])});const hit=P=>{for(let i=1;i<P.length;i++)for(let j=0;j<=4;j++){const x=P[i-1][0]+(P[i][0]-P[i-1][0])*j/4,y=P[i-1][1]+(P[i][1]-P[i-1][1])*j/4;for(const r of TR)if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return true}return false};
 const at=y=>{let m=trunk[0];for(const p of trunk)if(Math.abs(p[1]-y)<Math.abs(m[1]-y))m=p;return m},G=[];
 F.forEach((f,i)=>{const a=wide?at(three?f[1]-f[3]*(i<3?.8:.62):fy-f[2]*(.95-.05*i)):at(f[1]+f[3]*.02),e=wide?[f[0],f[1]-f[2]*.40]:[f[0]+(f[0]<a[0]?1:-1)*f[2]*.12,f[1]+f[3]*.34];G.push([walk(a,e,wide?16:6,12),5.2*k,1.5,1+i*.22])});
 for(let j=0;j<(wide?26:20);j++){const i=2+Math.floor(rnd()*(trunk.length-5)),a=trunk[i],sg=rnd()<.5?-1:1,l=(40+rnd()*90)*k,P=walk(a,[a[0]+sg*l*(.5+rnd()*.5),a[1]+l*(.5+rnd()*.6)],l*.16,7),dl=.4+i/trunk.length*2.2;G.push([P,(1+rnd()*1.1)*k,1.4,dl]);if(rnd()<.6)G.push([walk(P[4],[P[4][0]+sg*l*.12,P[4][1]+l*.5],l*.08,5),.8*k,1,dl+.6])}
 for(let j=0;j<6;j++){const sg=j%2?1:-1,l=(70+rnd()*80)*k;G.push([walk([x0+sg*(8+j*5)*k,-6],[x0+sg*l*1.25,20+rnd()*l*.8],l*.14,8),(2+rnd()*1.6)*k,1.3,rnd()*.4])}
 for(let i=G.length;i--;)if(i>=F.length&&hit(G[i][0]))G.splice(i,1);
 G.forEach(q=>root(q[0],q[1],q[2],q[3]));root(trunk,8.5*k,3,0);E.append(s)};
 const start=()=>setTimeout(build,80);(document.fonts?document.fonts.ready:Promise.resolve()).then(start);addEventListener('load',start);let q;new ResizeObserver(()=>{clearTimeout(q);q=setTimeout(build,180)}).observe(E);
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){went=true;if(g){requestAnimationFrame(()=>requestAnimationFrame(()=>g.s.classList.add('go')));o.disconnect()}}},{rootMargin:'0px 0px -12% 0px'}).observe(E)}}
})();
