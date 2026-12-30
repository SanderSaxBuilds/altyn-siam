/* round 15, IMPEGRA: thin vertical threads of light over the sunrise. They are made of the film itself, one column pulled up and down, and show only while the page or the finger moves */
(()=>{const v=document.querySelector('video[data-sun]');if(!v)return;const f=v.parentNode,g=document.createElement('i');g.className='r15-g';f.append(g);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const c=document.createElement('canvas'),x=c.getContext('2d');c.className='r15-l';c.setAttribute('aria-hidden','true');v.after(c);const W=c.width=innerWidth<740?560:960,H=c.height=Math.round(W*9/16);
const R=n=>{const s=Math.sin(n*127.1+7)*43758.5453;return s-Math.floor(s)},N=54,L=[...Array(N)].map((_,i)=>({x:(i+R(i))/N,w:.6+R(i+90)**3*3.4,a:.25+R(i+200)*.75,d:.3+R(i+300)*1.1,p:R(i+400)*6.28}));
let e=0,push=0,shift=0,run=0,seen=0,last=0,y0=scrollY,px=null;
const kick=q=>{push=Math.min(1,push+Math.abs(q));shift+=q*.05;if(!run&&seen){run=1;last=performance.now();requestAnimationFrame(tick)}};
const tick=t=>{const d=Math.min(50,t-last)/1000;last=t;e+=(push-e)*Math.min(1,d*7);push*=Math.exp(-d*2.6);if(e<.012||!seen){run=0;e=0;x.clearRect(0,0,W,H);return}
 x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);const s=v.readyState>1?v:null;if(s){const vw=v.videoWidth,vh=v.videoHeight;x.globalCompositeOperation='lighter';
 for(const l of L){let u=(l.x+shift*l.d)%1;if(u<0)u+=1;const near=Math.exp(-(((u-.51)/.16)**2)),b=.5+.5*Math.sin(t/900*l.d+l.p);x.globalAlpha=Math.min(1,e*l.a*(.46+.54*near)*(.45+.55*b));const w=l.w*W/960*1.6;x.drawImage(s,u*(vw-3),vh*.14,2,vh*.13,u*W,0,w,H)}
 x.globalAlpha=1;x.globalCompositeOperation='destination-in';const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'rgba(0,0,0,.35)');q.addColorStop(.22,'#000');q.addColorStop(.62,'#000');q.addColorStop(1,'rgba(0,0,0,.1)');x.fillStyle=q;x.fillRect(0,0,W,H)}
 requestAnimationFrame(tick)};
addEventListener('scroll',()=>{const y=scrollY;kick((y-y0)/90);y0=y},{passive:true});
addEventListener('pointermove',m=>{if(px!==null&&m.clientY<innerHeight)kick((m.clientX-px)/160);px=m.clientX},{passive:true});
addEventListener('touchmove',m=>{const q=m.touches[0].clientX;if(px!==null)kick((q-px)/70);px=q},{passive:true});addEventListener('touchend',()=>{px=null},{passive:true});
addEventListener('deviceorientation',o=>{if(o.gamma==null)return;const q=o.gamma;if(kick.g!=null&&Math.abs(q-kick.g)>.7)kick((q-kick.g)/14);kick.g=q});
new IntersectionObserver(a=>{seen=a[0].isIntersecting}).observe(f)})();
