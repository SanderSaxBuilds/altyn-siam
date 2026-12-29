/* round 8, home: the ring ground. The wave itself slowly changes its shape while it runs outward */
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
