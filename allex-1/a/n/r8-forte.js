/* round 8, Форте: the box lifts, the light floods in, ten capsules stand round the jar like the rays of the medal, one comes close */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],s=$('.f8-st');
if(s){const still=matchMedia('(prefers-reduced-motion:reduce)').matches,I=$('.f8-in',s),box=$('.f8-box',s),jar=$('.f8-jar',s),big=$('.f8-big',s),ring=$('.f8-ring',s),C=$$('i',ring),T=$$('[data-a]',s).map(e=>[e,+e.dataset.a,+e.dataset.b]),Y=$('.f8-y',s);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),st=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;let P=-1,cur=0,q=0;
const paint=p=>{const H=I.clientHeight,W=I.clientWidth,ph=W<740,R=Math.min(H*(ph?.262:.35),W*(ph?.355:.21));
 const lift=st(p,.10,.27);box.style.transform=`translate(-50%,${-50-lift*(ph?175:165)}%) rotate(${-lift*7}deg)`;box.style.visibility=lift>=1?'hidden':'visible';
 Y.style.setProperty('--r',(st(p,.13,.30)*150).toFixed(1)+'%');
 const j=st(p,.12,.30),go=st(p,.70,.80);jar.style.transform=`translate(-50%,-50%) scale(${(mix(.86,1,j)*mix(1,.62,st(p,.27,.44))*mix(1,.7,go)).toFixed(4)})`;jar.style.opacity=1-go;
 const turn=st(p,.27,.78)*70;C.forEach((c,i)=>{const o=st(p,.26+i*.013,.40+i*.013),a=(i*36+turn-90)*Math.PI/180,r=R*o*mix(1,1.7,go),x=Math.cos(a)*r,y=Math.sin(a)*r-(1-o)*H*.10;c.style.transform=`translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(i*36+turn+(1-o)*140).toFixed(1)}deg) scale(${mix(.25,1,o).toFixed(3)})`;c.style.opacity=(cl(o*4)*(1-go)).toFixed(3)});
 const b=st(p,.73,.90);big.style.opacity=cl(b*1.6);big.style.transform=`translate(-50%,-50%) rotate(${mix(-70,ph?9:14,b).toFixed(2)}deg) scale(${mix(.3,1,b).toFixed(4)})`;
 T.forEach(([e,a,z])=>{const o=Math.min(a===0?1:st(p,a,a+.05),z>1?1:1-st(p,z-.04,z));e.style.opacity=o.toFixed(3);e.style.transform=`translateY(${((1-o)*(p>a+.05?-14:14)).toFixed(1)}px)`})};
if(still)paint(1);else{const want=()=>{const r=s.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))};
/* a light spring so a finger on glass and a mouse wheel both look smooth */
const tick=()=>{q=0;const w=want(),d=w-cur;cur=Math.abs(d)<.0004?w:cur+d*.22;if(cur!==P){P=cur;paint(cur)}if(cur!==w)k()},k=()=>{if(!q)q=requestAnimationFrame(tick)};
addEventListener('scroll',k,{passive:true});addEventListener('resize',()=>{P=-1;k()});cur=want();paint(cur);P=cur}}
/* a plant opens its own page */
const d=$('.f8-d');if(d){const box=$('div',d);let from;$$('.f8-pl li button').forEach(b=>b.addEventListener('click',()=>{from=b;box.replaceChildren(b.nextElementSibling.content.cloneNode(true));d.showModal();d.scrollTop=0;document.documentElement.style.overflow='hidden'}));
$('.f8-x',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{document.documentElement.style.overflow='';from&&from.focus({preventScroll:true})})}
})();
