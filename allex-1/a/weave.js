// The brand cloth woven in light. One WebGL canvas for the whole site stands in the block on screen, every other block keeps a sharp still of its last frame.
// <section data-w="black" data-m="1" data-at="78,52" data-r="1"> colour, cloth (0 ikat rhombs, 1 sun star, 2 mudmee waves, 3 weft lattice), centre in percent, size. data-to=".sel" puts the centre behind that element. el.hit() sends a shock through the threads.
// Always drawn in the real pixels of the screen. A slow device never gets a blurred cloth, it keeps the sharp still and only the light moves over it.
(()=>{const H=[...document.querySelectorAll('[data-w]')];if(!H.length)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),gl=document.createElement('canvas'),g=gl.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;
const FS=`precision highp float;uniform vec2 Z,D,C;uniform float T,S,Q,M,R;uniform vec3 k,m,b,l;
float h1(float n){return fract(sin(mod(n,1013.)*12.9898)*43758.5453);}
float tri(float x){return abs(fract(x)-.5)*2.;}
float in1(float c,float a,float z,float w){return clamp((c-a)/w+.5,0.,1.)*clamp((z-c)/w+.5,0.,1.);}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/R;
bool weft=M>2.5;float tw=(R<1.4?2.:R<2.4?3.:4.)/R,along=weft?p.y:p.x,cross=weft?p.x:p.y,th=floor(along/tw),j=h1(th)-.5,j2=h1(floor(th/5.)+71.)-.5,j3=h1(floor(th/17.)+9.)-.5;
vec2 s=weft?vec2(p.x,(th+.5)*tw):vec2((th+.5)*tw,p.y),q=s-C;                                    // a thread has one colour across its width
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
else{float a=q.x/152.,e=q.y/118.+T*.006,u=a+e,v=a-e;vec2 id=floor(vec2(u,v)+.5),f=abs(fract(vec2(u,v)+.5)-.5);float c=max(f.x,f.y)*2.,w=.017/R*1.3,od=mod(id.x+id.y,2.);   // small rhombs side by side, thread runs across
 vec2 cc=vec2((id.x+id.y)*.5*152.,((id.x-id.y)*.5-T*.006)*118.);wv=length(cc)/Q*1.05;
 col=mix(col,mix(m,b,od*.55),in1(c,.50,.80,w));gold=in1(c,.88,.915,w);col=mix(col,b,in1(c,.20,.40,w));gold+=in1(c,.40,.435,w)*od+in1(c,-1.,.085,w);col=mix(col,l,min(gold,1.));
 dye=h1(id.x*7.+id.y*31.+500.);wv+=dye*.12;}
float ring=fract(T*.075)*3.4-.3,w=exp(-pow((wv-ring)*3.2,2.))*smoothstep(3.1,1.6,ring);                 // light that travels outwards from the pack
float sh=S<0.?0.:exp(-pow((d-S*2.9)*4.,2.))*exp(-S*1.7)*2.6;
vec2 sp=(p-C-vec2(sin(T*.21)*D.x*.10,-D.y*.12+cos(T*.17)*D.y*.06))/vec2(D.x*.46,D.y*.62);float L=exp(-dot(sp,sp)*1.5);
float fade=weft?smoothstep(1.02,.18,far):smoothstep(1.25,.25,far);float amt=clamp((.20+.80*L+w*(weft?.85:.55)+sh)*fade,0.,1.6);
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
const W={black:['0B0D0D','1E170C','33260F','8A6829'],wine:['3A0911','540F1B','6B1724','B07A35'],emerald:['05271D','0A3C2D','0F5440','AF8A3D'],bronze:['1A1209','2E210F','4A3517','B28A3E'],ivory:['F3EAD7','EDE1C8','E7D7B6','D9BE83'],gold:['DDB360','E5BF71','EBCB86','FAE7B8']};
for(const n in W)W[n]=W[n].map(X);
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
function still(v){if(!v.C)return;paint(v);if(v.cv.width!==v.pw||v.cv.height!==v.ph){v.cv.width=v.pw;v.cv.height=v.ph}v.x.drawImage(gl,0,0);v.ok=1;if(gl.parentNode&&cur&&cur!==v)paint(cur)}
function live(v){const o=gl.parentNode;if(o===v.bx)return;if(o){const w=V.find(x=>x.bx===o);if(w&&w.near&&w.C){paint(w);w.x.drawImage(gl,0,0)}}gl.style.cssText=v.css;v.bx.append(gl);paint(v)}
function tick(n){if(!run)return;run=requestAnimationFrame(tick);const d=n-last,q=cur.s>=0?14:31;if(d<q)return;
if(last&&d<600&&cur.s<0&&n>quiet){av+=(d-av)*.08;if(++fr>24&&av>70){lite=1;const c=cur;stop();still(c);gl.remove();V.forEach(v=>v.bx.append(document.createElement('i')));return}}
last=n;if(n<quiet&&cur.s<0)return;const s=Math.min(d,120)/1000;t+=s;if(cur.mv)dye(cur,s);if(cur.s>=0){cur.s+=s;if(cur.s>2.6)cur.s=-1}if(gl.style.width!==cur.cv.style.width||gl.style.height!==cur.cv.style.height)gl.style.cssText=cur.css;paint(cur)}
function dye(v,s){const out=v.mv<2,e=1-Math.exp(-s*(out?13:6)),a=v.g[0]*v.w,b=v.g[1]*v.h,to=out?[v.n[0],v.n[0],v.n[0],v.n[0]]:v.n;let far=0;
v.c=v.c.map((r,i)=>r.map((n,j)=>{const x=n+(to[i][j]-n)*e;far=Math.max(far,Math.abs(to[i][j]-x));return x}));
if(out){if(far<.05){v.m=v.nm;v.C=[a,b];v.mv=2}}else{v.C=[v.C[0]+(a-v.C[0])*e,v.C[1]+(b-v.C[1])*e];if(far<.002&&Math.abs(a-v.C[0])+Math.abs(b-v.C[1])<1){v.C=[a,b];v.c=v.n;v.mv=0}}}
const stop=()=>{cancelAnimationFrame(run);run=0};
const pick=()=>{let b=null;V.forEach(v=>{if(v.a>0&&v.C&&(!b||v.top>b.top||v.top===b.top&&v.a>b.a))b=v});const go=b&&!lite&&!calm.matches&&!document.hidden;if(b&&b!==cur){cur=b;if(go)live(b)}else if(go&&gl.parentNode!==b.bx)live(b);if(go&&!run){last=0;run=requestAnimationFrame(tick)}else if(!go&&run)stop()};
const io=new IntersectionObserver(E=>{E.forEach(e=>{V.find(v=>v.el===e.target).a=e.isIntersecting?e.intersectionRect.width*e.intersectionRect.height:0});pick()},{threshold:[0,.1,.25,.5,.75,1]});
const nr=new IntersectionObserver(E=>E.forEach(e=>{const v=V.find(v=>v.el===e.target);v.near=e.isIntersecting;if(v.near){if(!v.C)v.fit();else if(!v.ok)still(v)}else if(v.cv.width>1){v.cv.width=v.cv.height=1;v.ok=0}}),{rootMargin:'70% 0px'});
const ro=new ResizeObserver(E=>{E.forEach(e=>V.find(v=>v.el===e.target).fit());if(cur)pick()});V.forEach(v=>{nr.observe(v.el);io.observe(v.el);ro.observe(v.el)});
// while a finger moves the page the cloth waits, so the scroll stays smooth
if(matchMedia('(pointer:coarse)').matches)addEventListener('scroll',()=>{quiet=performance.now()+140},{passive:true});
document.addEventListener('visibilitychange',pick);calm.addEventListener('change',pick)})();
