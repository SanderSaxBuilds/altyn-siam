/* ALLEX round 6, 28.12.2026, home. Everything sleeps off screen */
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
