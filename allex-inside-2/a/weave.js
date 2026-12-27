// The brand cloth woven in light. One WebGL canvas for the whole site stands in the block on screen, every other block keeps a sharp still of its last frame.
// <section data-w="black" data-m="1" data-at="78,52" data-r="1"> colour, cloth (0 ikat rhombs, 1 sun star, 2 mudmee waves, 3 weft lattice, 4 Forte threads that shoot up from under the pack, 5 Impegra two bundles that meet and wind round each other, 6 Prostate Complex an even current that parts round the pack, 7 the blow of the double impact), centre in percent, size. data-to=".sel" puts the centre behind that element. el.hit() sends a shock through the threads.
// Always drawn in the real pixels of the screen. A slow device never gets a blurred cloth, it keeps the sharp still and only the light moves over it.
(()=>{const H=[...document.querySelectorAll('[data-w]')];if(!H.length)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),gl=document.createElement('canvas'),g=gl.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;
const FS=`precision highp float;uniform vec2 Z,D,C;uniform float T,S,Q,M,R;uniform vec3 k,m,b,l;uniform sampler2D A;
float h1(float n){return fract(sin(mod(n,1013.)*12.9898)*43758.5453);}
float tri(float x){return abs(fract(x)-.5)*2.;}
float in1(float c,float a,float z,float w){return clamp((c-a)/w+.5,0.,1.)*clamp((z-c)/w+.5,0.,1.);}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/R;
bool nw=M>3.5,weft=M>2.5&&!nw;float tw=(R<1.4?2.:R<2.4?3.:4.)/R,along=weft?p.y:p.x,cross=weft?p.x:p.y,th=floor(along/tw),j=h1(th)-.5,j2=h1(floor(th/5.)+71.)-.5,j3=h1(floor(th/17.)+9.)-.5;
vec2 q0=p-C,s=weft?vec2(p.x,(th+.5)*tw):vec2((th+.5)*tw,p.y),q=s-C;                                    // a thread has one colour across its width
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
else if(nw&&M<4.5){float U=min(Q*2.05,D.x*1.42);vec2 uv=(q0+vec2(0.,U*.02))/vec2(U*.79,U)+vec2(.5,.435);       // the mane of our lion lies behind the pack, the pack stands where the face would be. The hair is still, only the light goes through it
 float v=(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)?0.:texture2D(A,uv).r;float sw=.5+.5*sin(uv.x*5.5+uv.y*8.5-T*.75),s2=.5+.5*sin(uv.x*-9.+uv.y*5.-T*.47+2.);sw=sw*sw*sw+.55*s2*s2*s2;
 col=mix(col,mix(m*1.15,b*1.25,v),min(v*1.7,1.));gold=smoothstep(.38,1.,v)*(.34+1.1*sw);col=mix(col,l*1.35,min(gold,1.));wv=length(q0)/Q;}
else if(nw&&M>5.5&&M<6.5){float U=min(Q,D.x*.62);vec2 hub=vec2(sin(T*.45)*.012,.50),o=q0/U-hub;float r=length(o),A=atan(o.x,-o.y);A-=.10*r*r*sin(A)+sin(T*.5+r*2.)*.018*r;          // a fan leaf of the serenoa palm, thirty blades for thirty tablets, light runs from the narrow stem out to every tip
 float K=.1466,n=A/K,i=floor(n),x=fract(n)-.5,aa=abs(i+.5)/15.,h=h1(i+60.),top=(1.46-.42*aa*aa)*(.95+.09*h),sp0=top*.50,y=clamp((r-sp0)/(top-sp0),0.,1.),hw=.5*(1.-y*y)+.0001,s1=x/hw,ok=step(abs(s1),1.)*step(r,top)*step(aa,1.)*smoothstep(.05,.09,r),px=K*r*U;
 float rib=1.-smoothstep(.55,1.5,abs(x)*px),ed=1.-smoothstep(.5,1.4,(1.-abs(s1))*hw*px),run=fract(r*.62-T*.13-aa*.22);run=run*run*run*run;
 vec3 body=mix(mix(k,m,.8),b*1.12,step(0.,s1)*.75+.10*h)*(1.-.28*y);col=mix(col,body,ok);gold=ok*(rib*(.50+1.0*run)+ed*.34);col=mix(col,l*1.15,min(gold,1.));
 float stx=abs(o.x-.05*o.y*o.y)*U,st=step(0.,o.y)*(1.-smoothstep(3.5,5.,stx));col=mix(col,b,st);float sl=step(0.,o.y)*(1.-smoothstep(.5,1.6,abs(stx-4.)));col=mix(col,l,sl*.8);gold+=sl*.6;wv=r*.8;}
else if(nw&&M>7.5&&M<8.5){float U=Q*.30;vec2 z=q0/U;z.x+=.5*mod(floor(z.y/.86+.5),2.);vec2 e=vec2(fract(z.x+.5)-.5,(fract(z.y/.86+.5)-.5)*.86);vec2 id=vec2(floor(z.x+.5),floor(z.y/.86+.5));          // threads climb over rows of studs
 float up=.72+.28*sin(T*.8-id.x*.9+id.y*.7),bmp=exp(-dot(e,e)*26.)*up,sp=U*.115,v=(q0.y+bmp*U*.30)/sp,c=abs(fract(v)-.5)*sp,ln=1.-smoothstep(.5,1.6,c);
 col=mix(col,mix(m,b,bmp),.35+.65*bmp);gold=ln*(.22+1.1*bmp);col=mix(col,l*1.2,min(gold,1.));wv=length(q0)/Q;}
else if(nw&&M>8.5){float r=length(q0),A=atan(q0.y,q0.x),rr=r/Q,buzz=sin(A*30.)*sin(T*5.)*Q*.011*exp(-rr*1.7)*smoothstep(.10,.3,rr),sp=Q*.052*(1.+rr),v=(r+buzz*3.)/sp-T*.22,c=abs(fract(v)-.5)*sp,ln=1.-smoothstep(.5,1.6,c);       // the tremble of the ring runs outwards and dies down
 gold=ln*(1.15*exp(-rr*1.25)+.10);col=mix(col,m,exp(-rr*1.2));col=mix(col,l*1.2,min(gold,1.));wv=rr;}
else if(nw&&M>6.5){bool hitm=true;vec2 o=p-C-vec2(0.,hitm?0.:Q*.92);float A=atan(o.x,-o.y),rr=length(o),K=hitm?.10472:.0698,n=A/K,i=floor(n),c=abs(fract(n)-.5)*K*rr,h=h1(i+40.),e=h1(i*3.+7.);
 float beam=1.-smoothstep(.45,1.5+.4*e,c),st=smoothstep(.22+.75*h,.55+.95*h,rr/Q),ph=fract(rr/(Q*1.9)-T*(.055+.035*e)-h),tail=ph*ph*ph*ph;                     // each thread starts at its own height, a charge runs up along it
 float fan=hitm?1.:smoothstep(1.42,.75,abs(A));gold=beam*st*fan*(.34+.9*tail);col=mix(col,m,fan*st*step(.62,e)*.75);col=mix(col,l,min(gold,1.));wv=rr/Q*.8;}
else if(nw&&M<5.5){float yy=q0.y/Q,br=.5-.5*cos(T*.52),br2=.5-.5*cos(T*.52-.34),S=(sin(yy*2.75+.25)*.235+sin(yy*5.1-.6)*.035)*Q,ax=abs(q0.x)/Q,u=q0.x-S/(1.+ax*ax*.62),sd=u<0.?0.:1.;          // two bodies share one line: hers in copper, his in pale gold, they come close, stay a breath apart and part again
 float gap=mix(.018,.085,sd<.5?br:br2)*Q,sp=Q*.062,e=(abs(u)-gap)/sp,i=floor(e+.5),c=abs(e-i)*sp/(1.+.55*abs(cos(yy*2.75+.25))*step(ax,1.)),ok=step(-.5,e)*step(i,11.5);
 float wd=mix(2.1,.75,min(i/7.,1.)),ln=ok*(1.-smoothstep(wd-.6,wd+.5,c))*mix(1.,.30,min(i/11.,1.)),run=.5+.5*sin(yy*2.2-T*.9*(sd*2.-1.)+i*.55);
 float body=ok*exp(-max(e,0.)*.30);col=mix(col,m,body*.75);col=mix(col,sd<.5?b:l,min(ln*(.55+.6*run),1.));gold=ln*run*(.4+.6*sd);float near=(1.-br)*exp(-pow(abs(u)/(Q*.05),2.))*exp(-yy*yy*1.6);col=mix(col,l,near*.55);gold+=near*.5;wv=max(e,0.)*.12;}
else if(nw){vec2 z=q0;z.y+=sin(z.x/(Q*.62)+T*.11)*Q*.045+sin(z.x/(Q*1.5)-T*.07)*Q*.08;float A2=Q*Q*.30,r2=max(dot(z,z),A2*.35),ps=z.y*(1.-A2/r2),gy=length(vec2(2.*z.x*z.y*A2/(r2*r2),1.-A2/r2+2.*z.y*z.y*A2/(r2*r2))),sp=Q/12.,n=ps/sp,i=floor(n+.5),c=abs(n-i)*sp/max(gy,.25);      // lines of a quiet stream round a stone
 float wd=mod(i,4.)<.5?1.7:1.15,ln=1.-smoothstep(wd-.75,wd+.35,c),go=.5+.5*sin(z.x/(Q*.75)-T*.34+i*.9);gold=ln*(.26+.62*go*go*go)*smoothstep(A2*.55,A2*1.1,dot(z,z));col=mix(col,m,.5+.5*sin(i*1.3));col=mix(col,l,gold);wv=length(z)/Q;}
else{float a=q.x/152.,e=q.y/118.+T*.006,u=a+e,v=a-e;vec2 id=floor(vec2(u,v)+.5),f=abs(fract(vec2(u,v)+.5)-.5);float c=max(f.x,f.y)*2.,w=.017/R*1.3,od=mod(id.x+id.y,2.);   // small rhombs side by side, thread runs across
 vec2 cc=vec2((id.x+id.y)*.5*152.,((id.x-id.y)*.5-T*.006)*118.);wv=length(cc)/Q*1.05;
 col=mix(col,mix(m,b,od*.55),in1(c,.50,.80,w));gold=in1(c,.88,.915,w);col=mix(col,b,in1(c,.20,.40,w));gold+=in1(c,.40,.435,w)*od+in1(c,-1.,.085,w);col=mix(col,l,min(gold,1.));
 dye=h1(id.x*7.+id.y*31.+500.);wv+=dye*.12;}
float ring=fract(T*.075)*3.4-.3,w=exp(-pow((wv-ring)*3.2,2.))*smoothstep(3.1,1.6,ring);                 // light that travels outwards from the pack
float sh=S<0.?0.:exp(-pow((d-S*2.9)*4.,2.))*exp(-S*1.7)*2.6;
vec2 sp=(p-C-vec2(sin(T*.21)*D.x*.10,-D.y*.12+cos(T*.17)*D.y*.06))/vec2(D.x*.46,D.y*.62);float L=exp(-dot(sp,sp)*1.5);
float fade=weft?smoothstep(1.02,.18,far):smoothstep(1.25,.25,far);if(nw){bool tall=D.y>D.x*1.05;float sd=C.x<D.x*.5?1.:-1.;fade=tall?(M>7.5||(M>5.5&&M<6.5)?smoothstep(.36,.20,(p.y-C.y)/D.y):smoothstep(.44,.22,(p.y-C.y)/D.y)):M>6.5&&M<7.5?smoothstep(1.1,.3,far):smoothstep(.40,.13,(p.x-C.x)*sd/D.x);}      // no thread runs under the text
float amt=clamp(((nw?.62:.20)+(nw?.38:.80)*L+w*(nw?.18:weft?.85:.55)+sh)*fade,0.,1.6);if(nw)gold*=.5;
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
const W={black:['0B0D0D','1E170C','33260F','8A6829'],wine:['3A0911','540F1B','6B1724','B07A35'],emerald:['05271D','0A3C2D','0F5440','AF8A3D'],bronze:['1A1209','2E210F','4A3517','B28A3E'],ivory:['F3EAD7','EDE1C8','E7D7B6','D9BE83'],gold:['DDB360','E5BF71','EBCB86','FAE7B8'],pair:['F3EAD7','EDDFC6','7C1628','B8862F'],pairw:['3A0911','4A0E19','E9D3B4','C8964A']};
for(const n in W)W[n]=W[n].map(X);
g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,1,1,0,g.LUMINANCE,g.UNSIGNED_BYTE,new Uint8Array([0]));[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(([a,b])=>g.texParameteri(g.TEXTURE_2D,a,b));
if(H.some(e=>e.dataset.m==='4')){const im=new Image;im.src=(document.body.dataset.r||'')+'a/mane.webp';im.decode().then(()=>{g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,im);V.forEach(v=>{if(v.m===4){v.ok=0;if(v.near)still(v)}})}).catch(()=>{})}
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
function still(v){if(!v.C)return;paint(v);if(v.cv.width!==v.pw||v.cv.height!==v.ph){v.cv.width=v.pw;v.cv.height=v.ph}v.x.drawImage(gl,0,0);v.ok=1}
// the WebGL picture is copied into the block's own flat canvas: a live WebGL layer under the fixed header left a black band in the block
function live(v){still(v)}
function tick(n){if(!run)return;run=requestAnimationFrame(tick);const d=n-last,q=cur.s>=0?14:31;if(d<q)return;
if(last&&d<600&&cur.s<0&&n>quiet){av+=(d-av)*.08;if(++fr>24&&av>70){lite=1;const c=cur;stop();still(c);V.forEach(v=>v.bx.append(document.createElement('i')));return}}
last=n;if(n<quiet&&cur.s<0)return;const s=Math.min(d,120)/1000;t+=s;if(once&&cur.s<0&&!cur.mv&&(cur.u=(cur.u||0)+s)>2.5){stop();still(cur);return}if(cur.mv)dye(cur,s);if(cur.s>=0){cur.s+=s;if(cur.s>2.6)cur.s=-1}if(cur.C)still(cur)}
function dye(v,s){const out=v.mv<2,e=1-Math.exp(-s*(out?13:6)),a=v.g[0]*v.w,b=v.g[1]*v.h,to=out?[v.n[0],v.n[0],v.n[0],v.n[0]]:v.n;let far=0;
v.c=v.c.map((r,i)=>r.map((n,j)=>{const x=n+(to[i][j]-n)*e;far=Math.max(far,Math.abs(to[i][j]-x));return x}));
if(out){if(far<.05){v.m=v.nm;v.C=[a,b];v.mv=2}}else{v.C=[v.C[0]+(a-v.C[0])*e,v.C[1]+(b-v.C[1])*e];if(far<.002&&Math.abs(a-v.C[0])+Math.abs(b-v.C[1])<1){v.C=[a,b];v.c=v.n;v.mv=0}}}
const once=document.body.classList.contains('comp');   // on the company page each cloth moves for a moment and rests
const stop=()=>{cancelAnimationFrame(run);run=0};
const pick=()=>{let b=null;V.forEach(v=>{if(v.a>0&&v.C&&(!b||v.top>b.top||v.top===b.top&&v.a>b.a))b=v});const go=b&&!lite&&!calm.matches&&!document.hidden&&!(once&&b.u>2.5&&b.s<0);if(b&&b!==cur){cur=b;if(go)live(b)}if(go&&!run){last=0;run=requestAnimationFrame(tick)}else if(!go&&run)stop()};
const io=new IntersectionObserver(E=>{E.forEach(e=>{V.find(v=>v.el===e.target).a=e.isIntersecting?e.intersectionRect.width*e.intersectionRect.height:0});pick()},{threshold:[0,.1,.25,.5,.75,1]});
const nr=new IntersectionObserver(E=>E.forEach(e=>{const v=V.find(v=>v.el===e.target);v.near=e.isIntersecting;if(v.near){if(!v.C)v.fit();else if(!v.ok)still(v)}else if(v.cv.width>1){v.cv.width=v.cv.height=1;v.ok=0}}),{rootMargin:'70% 0px'});
const ro=new ResizeObserver(E=>{E.forEach(e=>V.find(v=>v.el===e.target).fit());if(cur)pick()});V.forEach(v=>{nr.observe(v.el);io.observe(v.el);ro.observe(v.el)});
// while a finger moves the page the cloth waits, so the scroll stays smooth
if(matchMedia('(pointer:coarse)').matches)addEventListener('scroll',()=>{quiet=performance.now()+140},{passive:true});
document.addEventListener('visibilitychange',pick);calm.addEventListener('change',pick)})();
