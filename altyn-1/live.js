// Two living things. 1: threads of light behind the departments, a slit scan of the page: each thread shows another row for each scroll position, so they ripple while the page or the pointer moves and stand dead still with it.
// 2: the home logo in lit gold. a/logo-h.webp holds the distance to its outline, the shape itself comes from a/lockup.svg and is not redrawn. It comes apart into the same threads when the page leaves
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=s=>[...document.querySelectorAll(s)],D=()=>Math.min(2,devicePixelRatio||1),
VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
make=(FS,U)=>{const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;const p=g.createProgram();
 for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h)}
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(p));return}g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const u={};U.split(' ').forEach(n=>u[n]=g.getUniformLocation(p,n));return{c,g,u}},
H='float h(float n){return fract(sin(n*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}';

// threads
const TH=$$('.th');let turn=0;
if(TH.length){const G=make(`precision highp float;uniform vec2 Z;uniform float D,S,Q,E;${H}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y*D-gl_FragCoord.y)/D;float g=floor(p.x/35.);
 float e=smoothstep(.42,.78,ns(vec2(g*.31+E,(p.y+S*1.6)*.0052)));
 float t=(p.y+g*5.+S*3.)/26.;t=abs(fract(t)-.5)*4.-1.;t*=1.5-.5*t*t;
 float x=p.x+t*e*2.6,w=7.,i=floor(x/w),f=abs(fract(x/w)-.5)*w,k=h(i+E*31.);
 float ln=smoothstep(.5+k*.75+.5/D,.5+k*.75-.5/D,f);
 float v=ns(vec2(i*3.7+E,(p.y*(.7+k)-S*(k-.35)*3.4)*.0052));v=smoothstep(.34,.95,v);
 float q=h2(vec2(i,floor(S/46.+k*17.)));v*=.35+.9*q*q;v=v*(1.-.55*e)+.95*e*(.25+.75*k)*smoothstep(-.1,1.,t);
 float b=floor(p.x/52.+sin(p.x*.013+E)*1.4),r=h2(vec2(b,floor(S/70.+h(b)*9.))),y=ns(vec2(b*2.3,(p.y-S*(h(b)-.5)*3.)*.003));
 float a=ln*v*.62+.055*r*r*smoothstep(.35,.9,y);
 float m=1.;if(Q>.5)m=smoothstep(.36,.62,p.x/Z.x);if(Q<-.5)m=smoothstep(.62,.36,p.x/Z.x);
 a*=mix(.22,1.,m);vec3 c=mix(vec3(.80,.50,.17),vec3(1.,.87,.62),clamp(v,0.,1.));gl_FragColor=vec4(c*a,a);}`,'Z D S Q E');
if(G){const{c,g,u}=G,on=new Set,cv=TH.map((t,n)=>{const v=document.createElement('canvas');v.className='thc';t.append(v);t.classList.add('ths');const b=t.parentNode.classList;return{t,v,n,q:b.contains('tq')?1:b.contains('balms')?-1:0}});let run=0;
 // the threads grow faint under the words: a small soft map of every line of text in the section
 const quiet=o=>{const b=o.t.getBoundingClientRect(),m=o.m=o.m||document.createElement('canvas'),q=document.createTreeWalker(o.t.parentNode,4),r=document.createRange();o.w=o.v.clientWidth;m.width=Math.ceil(b.width/8);m.height=Math.ceil(b.height/8);const x=m.getContext('2d');x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=5;x.shadowOffsetX=9999;for(let n;n=q.nextNode();){if(!n.data.trim())continue;r.selectNodeContents(n);for(const e of r.getClientRects())if(e.width>2)x.fillRect((e.left-b.left)/8-10000,(e.top-b.top)/8-1,e.width/8+2,e.height/8+2)}};
 document.addEventListener('click',()=>setTimeout(()=>{on.forEach(quiet);ask()},60));document.fonts&&document.fonts.ready.then(()=>{let i=0;const nx=()=>{if(i<cv.length){quiet(cv[i++]);(window.requestIdleCallback||setTimeout)(nx)}else ask()};nx()});
 const put=o=>{const d=Math.min(1.25,D()),w=o.v.clientWidth,k=o.v.clientHeight;if(!w||!k)return;const W=Math.round(w*d),K=Math.round(k*d);if(o.v.width!==W||o.v.height!==K){o.v.width=W;o.v.height=K}
  if(c.width<W)c.width=W;if(c.height<K)c.height=K;g.viewport(0,0,W,K);g.uniform2f(u.Z,w,k);g.uniform1f(u.D,d);g.uniform1f(u.S,scrollY+turn+400);g.uniform1f(u.Q,innerWidth>760?o.q:0);g.uniform1f(u.E,o.n+1);
  g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3);const x=o.v.getContext('2d');x.clearRect(0,0,W,K);x.drawImage(c,0,c.height-K,W,K,0,0,W,K);if(o.w!==w||!o.m)quiet(o);const y=o.v.getBoundingClientRect().top-o.t.getBoundingClientRect().top;x.globalCompositeOperation='destination-out';x.imageSmoothingEnabled=true;x.drawImage(o.m,0,-y*d,o.m.width*8*d,o.m.height*8*d);x.globalCompositeOperation='source-over'},
 all=()=>{run=0;on.forEach(put)},ask=()=>{if(!run&&on.size){run=1;requestAnimationFrame(all)}};
 const io=new IntersectionObserver(L=>{L.forEach(e=>{const o=cv.find(o=>o.t===e.target);if(e.isIntersecting)on.add(o);else on.delete(o)});ask()},{rootMargin:'80px'});cv.forEach(o=>io.observe(o.t));addEventListener('resize',ask);
 if(!calm){addEventListener('scroll',ask,{passive:true});let mx,my;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(mx!=null)turn+=(Math.abs(e.clientX-mx)+Math.abs(e.clientY-my))*.22;mx=e.clientX;my=e.clientY;ask()},{passive:true})}}}

// logo
const lk=document.querySelector('.hero .lk'),sv=lk&&lk.querySelector('svg');
if(sv){const im=new Image;im.src='a/logo-h.webp';im.decode().then(()=>{
 const G=make(`precision highp float;uniform sampler2D A;uniform vec2 Z,P;uniform float D,T,W,X,V;${H}
float d(vec2 q){return(q.x<0.||q.y<0.||q.x>1000.||q.y>1305.)?-10.:(texture2D(A,q/vec2(1000.,1305.)).r-.5)*20.;}
void main(){float s=1000./(Z.x/1.3);vec2 q=vec2(gl_FragCoord.x/D-Z.x*.1154,Z.y-gl_FragCoord.y/D-Z.y*.0909)*s;
 float cw=1000./84.,i=floor(q.x/cw),k=h(i+3.),nr=exp(-pow((i*cw-P.x)/90.,2.));
 float dy=W*(k-.5)*420.+V*nr*(h(i)-.5)*150.;float up=abs(dy);q.y+=dy;
 float px=1./s*D,a=0.;vec2 o=vec2(0.);float sm=up*.32;
 for(int n=0;n<5;n++){a+=clamp(d(q+vec2(0.,(float(n)-2.)*sm*.4))*px+.5,0.,1.);}a/=5.;
 float c0=d(q),r=7.;vec2 g=vec2(d(q+vec2(1.6,0.))-d(q-vec2(1.6,0.)),d(q+vec2(0.,1.6))-d(q-vec2(0.,1.6)))/3.2;
 float sl=clamp(1.-c0/r,0.,1.);vec3 N=normalize(vec3(-g*sl*1.25,1.));N.xy+=(vec2(h2(floor(q*.8)),h2(floor(q*.8)+9.))-.5)*.05;
 vec2 l=(P-vec2(500.,560.))/900.+vec2(sin(T*.55)*.75,cos(T*.41)*.35);
 vec3 L=normalize(vec3(l.x-(q.x-500.)/1500.,l.y-(q.y-560.)/1500.-.55,.62));
 float df=max(dot(N,L),0.),sp=pow(max(dot(N,normalize(L+vec3(0.,0.,1.))),0.),34.);
 float en=N.x*1.5+N.y*2.1+q.y*.0016-q.x*.0007+l.x*.9;en=.5+.5*sin(en*4.2);
 float z=q.x*.72+q.y*.5,ph=mod(T*330.,2900.)-500.;float sw=exp(-pow((z-ph)/70.,2.));
 vec3 c=mix(vec3(.30,.14,.035),vec3(.80,.50,.14),smoothstep(.05,.75,df*.75+en*.3));c=mix(c,vec3(1.,.80,.42),smoothstep(.55,1.05,df*.7+en*.42));
 c+=vec3(1.,.90,.68)*(sp*.85+sw*(.30+.5*sl));c*=.80+.20*smoothstep(0.,2.4,c0);
 float edge=1.-smoothstep(0.,.10,-q.y/1305.*0.);a*=mix(1.,.75,clamp(up/200.,0.,1.));c=mix(c,vec3(1.,.84,.52),clamp(up/160.,0.,.7));a*=X;
 vec2 e=gl_FragCoord.xy/D/Z;a*=smoothstep(0.,.05,e.y)*smoothstep(0.,.05,1.-e.y);
 gl_FragColor=vec4(min(c,1.)*a,a);}`,'A Z P D T W X V');if(!G)return;
 const{c:q,g,u}=G,c=document.createElement('canvas'),x2=c.getContext('2d');c.className='lkg';c.setAttribute('aria-hidden','true');lk.append(c);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(([a,b])=>g.texParameteri(g.TEXTURE_2D,a,b));g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,im);
 let w=0,k=0,see=1,run=0,t0=0,last=0,px=500,py=300,tx=500,ty=300,v=0,hit=-9;
 const size=()=>{const d=D();w=c.clientWidth;k=c.clientHeight;const W=Math.round(w*d),K=Math.round(k*d);if(c.width!==W||c.height!==K){q.width=c.width=W;q.height=c.height=K}g.viewport(0,0,W,K)},
 draw=T=>{px+=(tx-px)*.12;py+=(ty-py)*.12;v*=.9;const y=Math.max(0,Math.min(1,(scrollY-8)/(k*1.05))),n=T-hit,b=n<1.15?(n<.13?n/.13:(1-(n-.13)/1.02)**3):0;
  g.uniform2f(u.Z,w,k);g.uniform2f(u.P,px,py);g.uniform1f(u.D,D());g.uniform1f(u.T,T+1.2);g.uniform1f(u.W,Math.min(1,y*y*.9+b*.6));g.uniform1f(u.X,1-y*y*y);g.uniform1f(u.V,Math.min(1,v));g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3);x2.clearRect(0,0,c.width,c.height);x2.drawImage(q,0,0)},
 f=n=>{if(!see||document.hidden){run=0;return}requestAnimationFrame(f);t0=t0||n;const T=(n-t0)/1000;if(T-last<.03&&v<.05&&T-hit>1.2&&!mv)return;mv=0;last=T;draw(T)};let mv=0;const go=()=>{if(!run&&see&&!calm){run=1;requestAnimationFrame(f)}};
 size();addEventListener('resize',()=>{size();draw(last)});draw(0);lk.classList.add('lit');if(calm)return;hit=.25;go();
 new IntersectionObserver(L=>{see=L[L.length-1].isIntersecting;go()}).observe(lk);document.addEventListener('visibilitychange',go);addEventListener('scroll',()=>{mv=1},{passive:true});
 addEventListener('pointermove',e=>{if(!see)return;const r=sv.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*1000,Y=(e.clientY-r.top)/r.height*1305;if(X>-250&&X<1250&&Y>-200&&Y<1500)v=Math.min(1,v+Math.hypot(X-tx,Y-ty)/900);tx=Math.max(-700,Math.min(1700,X));ty=Math.max(-500,Math.min(1700,Y))},{passive:true});
 lk.addEventListener('click',()=>{hit=last});}).catch(()=>{})}
})();
