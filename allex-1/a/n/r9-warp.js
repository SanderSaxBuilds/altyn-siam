/* round 9, Секрет: the signs from the home page set off and go to the speed of light */
(()=>{const w=document.querySelector('[data-warp]');if(!w)return;const still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.createElement('canvas'),x=c.getContext('2d');w.append(c);
let W=0,H=0,D=1,cx=0,cy=0,F=0,on=0,raf=0,last=0,v=.05,age=0;const R=(a,b)=>a+Math.random()*(b-a),
 far=(o,z)=>{const a=R(0,6.283),r=Math.sqrt(R(.05,1));o.x=Math.cos(a)*r*1.5;o.y=Math.sin(a)*r*1.9;o.z=z;return o},
 A=Array.from({length:26},(_,i)=>Object.assign(far({},R(.25,2.4)),{f:i%2,s:R(.12,.20),q:R(-.3,.3)})),B=Array.from({length:230},(_,i)=>Object.assign(far({},R(.1,2.4)),{h:i%5}));
const HUE=['255,214,170','255,236,214','255,150,140','255,196,120','255,120,130'];
const sign=(o,z,a)=>{const k=F/z,X=cx+o.x*k,Y=cy+o.y*k,r=o.s*k*.5;if(X<-r*3||X>W+r*3||Y<-r*3||Y>H+r*3)return;x.globalAlpha=a;x.lineWidth=Math.max(.8,r*.17);x.save();x.translate(X,Y);x.rotate(o.q);x.beginPath();x.arc(0,0,r,0,6.284);if(o.f){x.moveTo(0,r);x.lineTo(0,r*2.35);x.moveTo(-r*.62,r*1.66);x.lineTo(r*.62,r*1.66)}else{const e=r*.707,g=r*1.75;x.moveTo(e,-e);x.lineTo(g,-g);x.moveTo(g-r*.72,-g);x.lineTo(g,-g);x.lineTo(g,-g+r*.72)}x.stroke();x.restore()};
const draw=()=>{x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);x.lineCap='round';x.lineJoin='miter';
 const g=x.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*.5);g.addColorStop(0,'rgba(255,120,110,'+(.12+.46*Math.min(1,v/.75)).toFixed(3)+')');g.addColorStop(.35,'rgba(190,40,56,.16)');g.addColorStop(1,'rgba(190,40,56,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const len=.02+v*.66;for(const o of B){const z1=o.z,z2=o.z+len,k1=F/z1,k2=F/z2,X=cx+o.x*k1,Y=cy+o.y*k1;if((X<0||X>W||Y<0||Y>H)&&(cx+o.x*k2<0||cx+o.x*k2>W||cy+o.y*k2<0||cy+o.y*k2>H))continue;x.globalAlpha=Math.min(1,(2.4-z1)*1.3)*Math.min(1,.25+v*1.6);x.strokeStyle='rgb('+HUE[o.h]+')';x.lineWidth=Math.min(4.2,1.05/z1+.45);x.beginPath();x.moveTo(cx+o.x*k2,cy+o.y*k2);x.lineTo(X,Y);x.stroke()}
 x.strokeStyle='#E9A97E';for(const o of A){const a=Math.min(1,(2.4-o.z)*1.4)*Math.min(1,(o.z-.10)*7)*.62;if(a<=0)continue;for(let i=7;i>0;i--)sign(o,o.z+i*len*.085,a*.17*(1-i/8)*Math.min(1,v*2.4));sign(o,o.z,a)}x.globalAlpha=1};
const step=d=>{age+=d;v+=((age<.9?.05:.62+.10*Math.sin(age*.35))-v)*(1-Math.exp(-d*1.15));for(const o of A){o.z-=v*d*.62;if(o.z<.11)far(o,2.4)}for(const o of B){o.z-=v*d*1.35;if(o.z<.07)far(o,2.4)}};
const size=()=>{const r=w.getBoundingClientRect();if(!r.width)return;D=Math.min(devicePixelRatio||1,1.75);W=r.width;H=r.height;c.width=W*D;c.height=H*D;cx=W/2;cy=H*(W<740?.47:.5);F=Math.max(W,H)*.42;draw()};
const tick=n=>{if(!on)return;raf=requestAnimationFrame(tick);if(n-last<24)return;step(Math.min(n-last,70)/1000);last=n;draw()};
if(still)v=.4;new ResizeObserver(size).observe(w);new IntersectionObserver(E=>{on=E[E.length-1].isIntersecting&&!still?1:0;cancelAnimationFrame(raf);if(on){last=performance.now();raf=requestAnimationFrame(tick)}}).observe(w)})();
