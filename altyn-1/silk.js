// Real materials behind the goods, one per department, lit by one slow lamp: 0 folded silk, 1 beaten brass, 2 silver relief, 3 gold leaf on red lacquer,
// 4 crackled celadon, 5 banana leaf, 6 the ALLEX rays, 7 gold leaf on black lacquer (rows with several departments).
// a/mat/NAME.webp is three grey pictures one under another: slope x, slope y, mask. mat/bake.py makes them. Phones get NAME-s.webp, the left half.
// Colour comes from --c and material from --m on the block. One WebGL canvas for the whole site draws only the block on screen, every other block keeps its last frame.
// Every row of .st inside a block stands on one shared floor from edge to edge, the floor height is padding-bottom / .36, as in .st
(()=>{const H=[...document.querySelectorAll('[data-silk]')];if(!H.length)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),gl=document.createElement('canvas'),g=gl.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'}),still=()=>document.documentElement.classList.remove('moves');if(!g)return still();
const N=8,A=(document.currentScript||{}).src.replace(/silk\.js.*$/,'a/mat/'),small=Math.min(innerWidth,screen.width)<700,NAME=['silk','hammer','silver','lac','celadon','leaf','xx','lac'],ZOOM=[.8,.62,.7,.66,.72,.78,.8,.6],SX=small?800:1600;
const FS=`precision highp float;uniform vec2 Z,K,F,O,L;uniform float T,M,S;uniform vec3 R[${N}],C;uniform sampler2D A;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 rd(vec2 u){vec2 e=step(0.,u)*step(u,vec2(1.));float z=M>5.5&&M<6.5?e.x*e.y:1.;u=fract(u);float y=clamp(u.y,.001,.999);return mix(vec3(.5,.5,.03),vec3(texture2D(A,vec2(u.x,y/3.)).r,texture2D(A,vec2(u.x,(y+1.)/3.)).r,texture2D(A,vec2(u.x,(y+2.)/3.)).r),z);}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/Z,s=p;float fl=-1.,up=.45,top=0.,row=0.;
for(int i=0;i<${N};i++){vec3 r=R[i];if(r.z<=r.x||p.y<r.x||p.y>=r.z)continue;row=1.;top=r.x;up=(p.y-r.x)/(r.y-r.x);if(p.y>r.y){fl=(p.y-r.y)/(r.z-r.y);s.y=r.y-(p.y-r.y)*1.7;up=(s.y-r.x)/(r.y-r.x);}}
vec3 t=mix(vec3(.5,.5,.4),rd(vec2(s.x,s.y-top)*F+O),S);vec2 q=s*K;
vec2 e=(t.xy-.5)*2.;e=e/(1.02-abs(e)*.72);vec3 n=normalize(vec3(-e,1.15));
vec3 d=vec3(L,.62)-vec3(q,0.),l=normalize(d);float at=1./(1.+dot(d.xy,d.xy)*.62);
vec3 l2=normalize(vec3(-.42,-.78,.62)),V=vec3(0.,0.,1.);
float a=max(dot(n,l),0.)*at,b=max(dot(n,l2),0.),h=max(dot(n,normalize(l+V)),0.),h2=max(dot(n,normalize(l2+V)),0.),k=t.z;vec3 m=C,c;
if(M<.5){float w=pow(h,9.)*at,w2=pow(h2,7.);c=m*(.10+.62*b*b+2.3*a*a)*(.25+1.3*k)+(m*2.4+vec3(.07,.04,.016))*(w*.95+w2*.16)*(.3+k);}
else if(M<1.5){vec3 o=vec3(.70,.40,.085);c=o*(.035+.20*b*b+.85*a*a)*(.45+.9*k)+vec3(1.,.74,.33)*(pow(h,26.)*at*.95+pow(h2,30.)*.10);}
else if(M<2.5){vec3 o=mix(m*.32,vec3(.44,.47,.48),smoothstep(.3,.85,k));c=o*(.06+.26*b*b+1.15*a*a)+vec3(.84,.9,.93)*(pow(h,30.)*at*.8+pow(h2,26.)*.08)*(.25+k);}
else if(M<3.5||M>6.5){float f=smoothstep(.12,.7,k);vec3 u=M>6.5?vec3(.0085,.0068,.005):m*.62;u=u*(.34+.5*b+1.7*a)+vec3(.9,.62,.5)*pow(h,60.)*at*.05;vec3 o=vec3(.86,.50,.125);
o=o*(.05+.17*b+1.05*a)*(.55+.55*k)+vec3(1.,.80,.44)*(pow(h,18.)*at*.95+pow(h2,20.)*.06);o*=M>6.5?.66:.86;c=mix(u,o,f);}
else if(M<4.5){c=m*(.18+.42*b+1.5*a)*(.12+1.75*k)+vec3(.86,.92,.7)*(pow(h,70.)*at*.55+pow(h2,60.)*.05);}
else if(M<5.5){c=m*(.10+.5*b+1.9*a)*(.10+1.9*k)+vec3(.10,.16,.03)*k*k*a*1.3+vec3(.75,.95,.75)*(pow(h,16.)*at*.16+pow(h2,14.)*.03)*k;}
else{float f=smoothstep(.1,.8,k);vec3 u=vec3(.0115,.0098,.0082)*(.5+.7*b+1.6*a);vec3 o=vec3(.80,.47,.12);c=mix(u,o*(.05+.2*b+1.05*a)+vec3(1.,.8,.45)*pow(h,18.)*at*.9,f);}
c*=mix(M>6.5?1.05:1.12,M>6.5?.34:.6,smoothstep(.12,.95,up));
if(fl>=0.){float x=abs(p.x-.5)*2.;vec3 f=mix(m*.30,m*.07,fl)*(1.1-.35*x*x);if(M>6.5||M>5.5)f=mix(vec3(.012,.01,.008),vec3(.004),fl);c=f+c*mix(.50,.04,sqrt(fl));}
if(M>6.5&&row<.5)c=vec3(.0045,.0038,.003);float lk=max(c.r,max(c.g,c.b));if(lk>.6)c*=(.6+.4*(1.-exp(-(lk-.6)*2.5)))/lk;c=pow(c,vec3(1./2.2));c+=(h1(gl_FragCoord.xy+fract(T))-.5)/170.;gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return still();g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const at=g.getAttribLocation(P,'a');g.enableVertexAttribArray(at);g.vertexAttribPointer(at,2,g.FLOAT,false,0,0);
const u={};for(const n of['Z','T','K','F','O','L','M','S','C'])u[n]=g.getUniformLocation(P,n);u.R=g.getUniformLocation(P,'R[0]');
const lin=e=>{const c=getComputedStyle(e).getPropertyValue('--c').trim()||'#2E2A24';return[1,3,5].map(i=>Math.pow(parseInt(c.substr(i,2),16)/255,2.2))},px=(e,n)=>parseFloat(getComputedStyle(e).getPropertyValue(n))||0;
const TX={};const tex=n=>{if(TX[n])return TX[n];const o=TX[n]={t:g.createTexture(),s:0},p=(w,h,d)=>{g.bindTexture(g.TEXTURE_2D,o.t);d.tagName?g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,d):g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,w,h,0,g.LUMINANCE,g.UNSIGNED_BYTE,d);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR)};
p(1,1,new Uint8Array([128]));const i=new Image;i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>{p(0,0,i);o.s=calm.matches||!t0?1:.01;o.on=1;V.forEach(v=>{if(v.n===n)draw(v)})});i.src=A+n+(small?'-s':'')+'.webp';return o};
let t0=0;
const V=H.map(el=>{const cv=document.createElement('canvas');cv.className='slk';cv.setAttribute('aria-hidden','true');el.prepend(cv);
const v={el,cv,x:cv.getContext('2d',{alpha:false}),top:!!el.closest('dialog,#mega'),a:0,px:0,py:0,on:0};
v.fit=()=>{const b0=el.getBoundingClientRect(),cb=cv.getBoundingClientRect(),r={width:b0.width,height:cb.height||b0.height,top:b0.top,left:b0.left};if(!r.width||!cb.height)return;v.w=r.width;v.h=r.height;const k=Math.min(small?Math.min(devicePixelRatio||1,1.6):1,Math.sqrt((small?520000:900000)/(r.width*r.height)));v.pw=Math.max(40,Math.round(r.width*k));v.ph=Math.max(40,Math.round(r.height*k));cv.width=v.pw;cv.height=v.ph;
v.R=new Float32Array(3*N);const Y=new Map,sh=el.dataset.silk==='sh',own=sh||el.matches('.st,.sg,.fs');if(own){const f=px(el,'--fl');Y.set(1,[0,r.height-f,r.height+1])}else el.querySelectorAll('.st').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width)return;const y=Math.round(b.bottom-r.top),f=parseFloat(getComputedStyle(e).paddingBottom)/.36,o=Y.get(y);Y.set(y,[Math.min(o?o[0]:1e9,b.top-r.top),b.bottom-r.top-f,b.bottom-r.top+1])});[...Y.values()].slice(0,N).forEach((o,i)=>v.R.set(o.map(n=>n/r.height),i*3));
v.C=lin(el);v.m=el.querySelector('.cats>li')?7:px(el,'--m');v.n=NAME[v.m];const z=ZOOM[v.m]*(small?.82:1);v.F=[r.width/(SX*z),r.height/(800*z)];v.O=[px(el,'--ox')+(v.m===5&&!small?.008:0),px(el,'--oy')];
const pc=el.querySelector('.pc');v.cx=.5;v.sp=.42;if(pc&&el.matches('.dh,.it')){const b=pc.getBoundingClientRect();v.cx=(b.left-r.left+b.width/2)/r.width;v.sp=.44*b.width/r.width;if(v.m===6||v.m===4){const q=v.m===4?small?[640,640]:[1440,720]:r.height<430&&!small?[r.width*.96,r.height*1.12]:r.width<r.height*1.2&&!small?[r.width*1.25,r.height*1.02]:small?[620,330]:[1180,640];v.F=[r.width/q[0],r.height/q[1]];v.O=[(small?.5:.5)-v.cx*v.F[0],.5-(v.R[1]||1)*.5*v.F[1]]}}if(v.near)draw(v)};
if(matchMedia('(hover:hover)').matches){el.addEventListener('pointermove',e=>{const b=el.getBoundingClientRect();v.mx=(e.clientX-b.left)/b.width;v.my=(e.clientY-b.top)/b.height;v.on=1},{passive:true});el.addEventListener('pointerleave',()=>v.on=0)}
return v});
let t=+(location.hash.match(/silk=([\d.]+)/)||[,20])[1],run=0,cur=null,last=0;
function draw(v){if(!v.R)return;const w=v.pw,h=v.ph,k=v.w<700?300:400,X=tex(v.n);if(gl.width!==w||gl.height!==h){gl.width=w;gl.height=h}g.viewport(0,0,w,h);g.bindTexture(g.TEXTURE_2D,X.t);
if(X.on&&X.s<1)X.s=Math.min(1,X.s+.07);const y1=v.R[1]||1,lx=v.cx+v.sp*Math.sin(t*.19),ly=(v.R[0]+(y1-v.R[0])*(.36+.24*Math.sin(t*.127+1.1)));v.px+=((v.on?1:0)-v.px)*.045;v.qx=(v.qx??lx)+((v.on?v.mx:lx)-(v.qx??lx))*.07;v.qy=(v.qy??ly)+((v.on?v.my:ly)-(v.qy??ly))*.07;const e=v.px;
g.uniform2f(u.Z,w,h);g.uniform1f(u.T,t);g.uniform2f(u.K,v.w/k,v.h/k);g.uniform2f(u.F,...v.F);g.uniform2f(u.O,...v.O);g.uniform2f(u.L,(lx+(v.qx-lx)*e)*v.w/k,(ly+(v.qy-ly)*e)*v.h/k);g.uniform1f(u.S,X.s);g.uniform3fv(u.R,v.R);g.uniform3fv(u.C,v.C);g.uniform1f(u.M,v.m);g.drawArrays(g.TRIANGLES,0,3);v.x.drawImage(gl,0,0);if(X.on&&!v.up){v.up=1;v.cv.classList.add('up')}}
function tick(n){if(!run)return;run=requestAnimationFrame(tick);const d=n-last;if(d<37)return;last=n;t0=1;t+=Math.min(d,120)/1000;draw(cur)}
const pick=()=>{let b=null;V.forEach(v=>{if(v.a>0&&(!b||v.top>b.top||v.top===b.top&&v.a>b.a))b=v});cur=b;const go=b&&!calm.matches&&!document.hidden;if(go&&!run){last=0;run=requestAnimationFrame(tick)}else if(!go&&run){cancelAnimationFrame(run);run=0}};
const io=new IntersectionObserver(E=>{E.forEach(e=>{V.find(v=>v.el===e.target).a=e.isIntersecting?e.intersectionRect.width*e.intersectionRect.height:0});pick()},{threshold:[0,.1,.25,.5,.75,1]});
const near=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;const v=V.find(v=>v.el===e.target);near.unobserve(v.el);v.near=1;v.fit()}),{rootMargin:'280px 0px'});
const ro=new ResizeObserver(E=>E.forEach(e=>V.find(v=>v.el===e.target).fit()));V.forEach(v=>{io.observe(v.el);near.observe(v.el);ro.observe(v.el)});
document.addEventListener('visibilitychange',pick);calm.addEventListener('change',pick)})();
