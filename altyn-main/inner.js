// Inside pages: upright threads of light in the colours of the department's own goods. Three layers at different depths slide sideways, faster while the page scrolls,
// and every pack on a stage sends its own colours up and down out of its silhouette. A soft map keeps the threads quiet behind words. One WebGL canvas draws for all sections.
(()=>{const R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,B=document.body,N=11,PH=48;
const ON=[['.it',1.08,.62],['.s6',.85,.6],['.b7',1,.75],['.sim',.9,.6],['.dh',1.05,.6],['.wy',.8,.55],['.stp',.8,.6],['.nx',.8,.5],['.hgt',1,.55],['.as3,.sol,.tee,.ro,.pr,#goods>.rk',1,.55],['.ct1',1,.7],['.cs',.75,.5]];
const D7={oils:0,balms:1,inhalers:2,tea:4,care:5,herbs:6,allex:7,siam:8},dep=e=>{for(const x of [e,e.closest('[class*="d-"]'),B])if(x)for(const k in D7)if(x.classList.contains('d-'+k)||x.classList.contains('c-'+k))return D7[k];return 8};
let E=[...document.querySelectorAll('main .it,main .s6,main .b7,main .sim,main .dh,main .wy,main .stp,main .nx,main .ct1,main .cs,#goods .hgt,#goods>.as3,#goods>.sol,#goods>.tee,#goods>.ro,#goods .pr,#goods>.rk')];if(!E.length)return;
const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!g)return;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',H=`precision highp float;uniform vec2 Z,S;uniform float T,O,Q,D;
float h(float n){return fract(sin(n*12.9898)*4375.85);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
vec2 P(){return vec2(gl_FragCoord.x/S.x,Z.y-gl_FragCoord.y/S.y);}
`,mk=(f,U)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,H+f]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw g.getProgramInfoLog(p);const u={};U.split(' ').forEach(n=>u[n]=g.getUniformLocation(p,n));return{p,u}};
let A,G;try{
A=mk(`uniform sampler2D A;uniform float K,V,W;uniform vec3 C;
vec3 at(float x,float r){x=abs(mod(x/1280.+1.,2.)-1.);return texture2D(A,vec2(.02+.96*x,(K+.02+.96*r)/${N}.)).rgb;}
vec4 lay(vec2 p,float w,float th,float sp,float j){float x=p.x+sp*(T*4.+O*.05)+j*311.,i0=floor(x/w);vec4 o=vec4(0.);
 for(int n=-1;n<2;n++){float i=i0+float(n),k=h(i+j*57.),k2=h(i*1.7+j*31.+9.);float d=abs(x-(i+.25+.5*k)*w),l=clamp((th*(.55+.75*k2)+.5/D-d)*D,0.,1.);if(l<=0.)continue;
  float r=abs(mod(V+.10*sin(i*.37+T*.21)+j*.21+k*.12,2.)-1.);vec3 a=at(i*w*1.3+j*170.,r);float m=dot(a,vec3(.4,.45,.15));
  float bm=.16+.84*smoothstep(.40,.76,n1(i*w/58.+j*7.3)),run=n1(p.y*(.0035+.004*k)+T*(.10+.22*k2)*(k>.5?1.:-1.)+k*61.);
  float b=l*bm*(.30+.85*k2)*(.35+1.1*smoothstep(.12,.55,m))*(.25+.95*run);
  vec3 q=mix(a/max(max(a.r,max(a.g,a.b)),.2),vec3(1.,.93,.80),.10+.30*smoothstep(.55,1.,b));o+=vec4(q*b,b);}
 return o;}
void main(){vec2 p=P();vec4 o=lay(p,5.,.42,-.9,0.)*.42+lay(p,11.,.62,1.7,1.)*.62+lay(p,27.,1.05,3.4,2.)*.74;
 float bx=(p.x-Z.x*(.5+.62*sin(T*.075+W)))/(Z.x*.16+70.),be=exp(-bx*bx);
 o*=.80+.95*be;o.a=clamp(o.a,0.,.82);o.rgb=min(o.rgb,vec3(o.a));vec4 f=vec4(C,1.)*be*.085;gl_FragColor=(o+f*(1.-o.a))*Q;}`,'Z S T O Q D A K V W C');
G=mk(`uniform sampler2D A;uniform vec4 B;uniform vec2 I;
void main(){vec2 p=P();float u=(p.x-B.x)/(B.z-B.x);if(u<0.||u>1.){gl_FragColor=vec4(0.);return;}
 float i=floor(p.x*1.1),k=h(i*1.31+3.),t=u+.012*sin(T*.5+k*6.28);float r=abs(mod(O*.0016+.35+.10*sin(p.x*.05+T*.35)+.5*k*.2,2.)-1.);
 vec4 a=texture2D(A,vec2((I.x+clamp(t,.01,.99))*.25,(I.y+.04+.92*r)/8.));float m=dot(a.rgb,vec3(.35,.5,.15));
 float up=smoothstep(B.y-(.35+.65*n1(i*.23+T*.12))*170.,B.y+30.,p.y)*step(p.y,B.w),dn=(1.-smoothstep(B.w-4.,B.w+60.+70.*k,p.y))*step(B.w-6.,p.y);
 float b=a.a*(.18+.95*k)*smoothstep(.10,.8,m)*(up*.60+dn*.62)*smoothstep(0.,.05,u)*smoothstep(1.,.95,u);
 vec3 q=mix(a.rgb/max(max(a.r,max(a.g,a.b)),.25),vec3(1.,.95,.86),.18);b=clamp(b,0.,.8);gl_FragColor=vec4(q*b,b)*Q;}`,'Z S T O Q D A B I')}catch(e){console.warn(e);return}
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
const tex=(n,s)=>{g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);s?g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,s):g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1024,384,0,g.RGBA,g.UNSIGNED_BYTE,null)};
const im=new Image,src=(document.currentScript||{src:''}).src.replace(/inner\.js.*/,'')+'a/plates.webp';
new Promise(r=>document.readyState=='complete'?r():addEventListener('load',r)).then(()=>{im.src=src;return im.decode()}).then(()=>{tex(0,im);tex(1);
 let w=0,vh=0,d=1,T=20,last=0,run=0,push=0,sy=scrollY,sl=0;const on=new Set;
 const X=E.map((e,n)=>{const i=document.createElement('i'),v=document.createElement('canvas');i.className='tz';i.setAttribute('aria-hidden','true');i.append(v);e.prepend(i);e.classList.add('tzz');const o=ON.find(o=>e.matches(o[0]))||[0,.8,.5],q=getComputedStyle(e).getPropertyValue('--r2').split(',').map(Number);
  return{e,i,v,x:v.getContext('2d'),q:o[1],b:o[2],n,k:dep(e),c:q.length==3&&!q.some(isNaN)?q.map(a=>Math.min(1,a/255*1.5)):[.55,.36,.16],m:document.createElement('canvas'),g:[]}});
 // the map: brighter around the goods, quiet behind words, soft at the edges of a section
 const map=o=>{const b=o.i.getBoundingClientRect(),s=8,m=o.m,W=m.width=Math.ceil(b.width/s)+1,h=m.height=Math.ceil(b.height/s)+1,x=m.getContext('2d');o.bh=b.height;o.w=b.width;x.fillStyle=`rgba(0,0,0,${o.b})`;x.fillRect(0,0,W,h);
  o.g=[];for(const f of o.e.querySelectorAll('.g.f>img:not(.rf)')){if(f.closest('.tz,.wr,.mk')||f.closest('.b7')&&o.e.matches('.s6'))continue;const r=f.getBoundingClientRect();if(r.width<70||r.height<60)continue;const G={f,z:o.e.matches('.sim')?.55:1,r:[r.left-b.left,r.top-b.top,r.right-b.left,r.bottom-b.top]};o.g.push(G);
   const cx=(G.r[0]+G.r[2])/2/s,cy=(G.r[1]+G.r[3])/2/s,rx=(r.width*.8+70)/s,ry=(r.height*.8+60)/s;x.save();x.translate(cx,cy);x.scale(rx,ry);const q=x.createRadialGradient(0,0,.3,0,0,1);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(-1,-1,2,2);x.restore()}
  x.globalCompositeOperation='destination-out';x.shadowColor='rgba(0,0,0,.86)';x.shadowBlur=innerWidth>760?5:4;x.shadowOffsetX=9999;const t=document.createTreeWalker(o.e,4),r=document.createRange();
  for(let n;n=t.nextNode();){if(!n.data.trim()||!n.parentElement.offsetParent&&getComputedStyle(n.parentElement).position!='fixed'||n.parentElement.closest('.b,.plus,.b7')&&!o.e.matches('.b7'))continue;r.selectNodeContents(n);for(const z of r.getClientRects())if(z.width>2)x.fillRect((z.left-b.left)/s-10001,(z.top-b.top)/s-1,z.width/s+2.5,z.height/s+2)}
  x.shadowColor='transparent';x.shadowOffsetX=0;const F=Math.min(o.e.matches('.b7')?26:90,b.height*.2)/s,fd=(a,z)=>{const q=x.createLinearGradient(0,a,0,z);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,Math.min(a,z)-1,W,Math.abs(a-z)+1)};if(!o.e.matches('.it,.dh,.ct1'))fd(0,F);fd(h,h-F);x.globalCompositeOperation='source-over'};
 const at=document.createElement('canvas');at.width=256;at.height=PH;const ax=at.getContext('2d',{willReadFrequently:true});
 const slot=G=>{if(G.f._s)return G.f._s;if(!G.f.complete||!G.f.naturalWidth||sl>31)return;const n=sl++,i=G.f;ax.clearRect(0,0,256,PH);ax.drawImage(i,0,i.naturalHeight*.12,i.naturalWidth,i.naturalHeight*.8,0,0,256,PH);g.activeTexture(g.TEXTURE1);g.texSubImage2D(g.TEXTURE_2D,0,(n%4)*256,(n>>2)*PH,g.RGBA,g.UNSIGNED_BYTE,at);return i._s=[n%4,n>>2]};
 const put=o=>{const cw=o.v.clientWidth,ch=o.v.clientHeight;if(!cw||!ch)return;const W=Math.round(cw*d),K=Math.max(1,Math.round(ch/3));if(o.v.width!==W||o.v.height!==K){o.v.width=W;o.v.height=K}if(Math.abs(o.w-cw)>1||!o.m.width||o.dirty){map(o);o.dirty=0}
  if(c.width<W)c.width=W;if(c.height<K)c.height=K;const y=o.v.getBoundingClientRect().top-o.i.getBoundingClientRect().top,O=calm?0:scrollY;
  const U=(p,u)=>{g.useProgram(p);g.uniform2f(u.Z,cw,ch);g.uniform2f(u.S,d,K/ch);g.uniform1f(u.T,T);g.uniform1f(u.O,O);g.uniform1f(u.Q,o.q);g.uniform1f(u.D,d)};
  g.viewport(0,0,W,K);g.disable(g.BLEND);g.disable(g.SCISSOR_TEST);U(A.p,A.u);g.uniform1i(A.u.A,0);g.uniform1f(A.u.K,o.k);g.uniform1f(A.u.W,o.n*2.1);g.uniform1f(A.u.V,.2+O*.0011+o.n*.17);g.uniform3f(A.u.C,...o.c);g.drawArrays(g.TRIANGLES,0,3);
  let f=0;for(const G1 of o.g){const r=G1.r,t=r[1]-y-190,b=r[3]-y+140;if(b<0||t>ch)continue;const s=slot(G1);if(!s)continue;if(!f){f=1;U(G.p,G.u);g.uniform1i(G.u.A,1);g.enable(g.BLEND);g.enable(g.SCISSOR_TEST)}
   const x0=Math.max(0,Math.floor(r[0]*d)),k=K/ch,yb=Math.max(0,Math.floor((ch-b)*k));g.scissor(x0,yb,Math.ceil((r[2]-r[0])*d)+1,Math.ceil((b-t)*k));g.uniform4f(G.u.B,r[0],r[1]-y,r[2],r[3]-y-(r[3]-r[1])*.045);g.uniform2f(G.u.I,s[0],s[1]);g.uniform1f(G.u.Q,o.q*G1.z);g.drawArrays(g.TRIANGLES,0,3)}
  g.disable(g.SCISSOR_TEST);const x=o.x;x.globalCompositeOperation='copy';x.drawImage(c,0,c.height-K,W,K,0,0,W,K);x.globalCompositeOperation='destination-in';x.drawImage(o.m,0,-y*K/ch,o.m.width*8*d,o.m.height*8*K/ch)};
 const all=()=>on.forEach(put),f=n=>{if(!on.size||document.hidden){run=0;return}requestAnimationFrame(f);const e=n-last;if(last&&e<(push>.04?15:31))return;last=n;push*=Math.exp(-e/280);T+=Math.min(e,60)/1000*(1+push*2.2);all()},
 go=()=>{if(calm){all();return}if(!run&&on.size&&!document.hidden){run=1;last=0;requestAnimationFrame(f)}};
 const size=()=>{d=Math.min(2,devicePixelRatio||1);X.forEach(o=>o.dirty=1);go()};let tm;const later=()=>{clearTimeout(tm);tm=setTimeout(size,90)};
 R.classList.add('tzn');size();const io=new IntersectionObserver(L=>{L.forEach(e=>{const o=X.find(o=>o.e===e.target);e.isIntersecting?on.add(o):on.delete(o);o.e.classList.toggle('tzv',e.isIntersecting)});go()},{rootMargin:'40px 0px'});X.forEach(o=>io.observe(o.e));
 addEventListener('scroll',()=>{push=Math.min(1,push+Math.abs(scrollY-sy)/260);sy=scrollY;if(calm)all()},{passive:true});addEventListener('resize',later);new ResizeObserver(later).observe(document.querySelector('main'));document.addEventListener('visibilitychange',go);document.addEventListener('click',later);if(document.fonts)document.fonts.ready.then(later);
}).catch(e=>console.warn(e))})();
