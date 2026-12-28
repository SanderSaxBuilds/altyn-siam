/* ALLEX round 4, 28.12.2026: the vessels are real lines, they pull back into the root and grow out again */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,me=document.currentScript&&document.currentScript.src||'',A=me.replace(/[^/]*$/,'')||'a/n/';
const PV='precision highp float;attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;u.y=1.-u.y;gl_Position=vec4(p,0.,1.);}';
const PF='precision highp float;varying vec2 u;uniform sampler2D T;uniform vec2 S,O;void main(){gl_FragColor=vec4(texture2D(T,O+u*S).rgb*.92,1.);}';
/* a: x y on the plate, side, half width · b: distance from the root, length of this root's longest branch, root phase, normal angle */
const VV=`precision highp float;attribute vec4 a,b;uniform vec2 S,O,D;uniform float t,h,z,q;varying float s,k,w,n,e,g;varying vec2 c;
float ext(float x){return x<.30?1.:x<.44?1.-.80*smoothstep(.30,.44,x):x<.50?.20:.20+.80*smoothstep(.50,1.,x);}
void main(){float x=fract(t/13.+b.z*.32),R=q>0.?1.2:ext(x)*smoothstep(b.z*1.6,b.z*1.6+3.4,t);R*=b.y+60.;
s=b.x;e=R-s;float tp=clamp(e/70.,0.,1.);k=a.z;w=a.w*pow(tp,.55)*(1.+.10*sin(s*.05-t*2.2));
vec2 v=a.xy;float m=smoothstep(8.,190.,s);v+=m*vec2(sin(v.y*.013+t*.62)+.6*sin(v.x*.021-t*.9),cos(v.x*.012-t*.55)+.6*sin(v.y*.019+t*.8))*5.5;
n=sin(b.w)*a.z;float hw=w+h*(6.+w*1.6);v+=vec2(cos(b.w),sin(b.w))*a.z*(tp>0.?hw+.6:0.);g=(R/(b.y+60.));c=v/D;
vec2 r=(c-O)/S;gl_Position=vec4(r.x*2.-1.,1.-r.y*2.,0.,1.);}`;
const VF=`precision highp float;varying float s,k,w,n,e,g;varying vec2 c;uniform sampler2D M;uniform float t,h,z,hm;
void main(){if(e<=0.)discard;float hid=hm>0.?texture2D(M,c).r:0.;if(hid>.45)discard;
float run=exp(-pow((fract(s*.0022-t*.16)-.5)*7.,2.))*.55,tip=exp(-e*.018);
if(h>.5){float f=exp(-k*k*5.);gl_FragColor=vec4(vec3(1.,.40,.16)*f*(tip*.34+run*.13),0.);return;}
float d=(1.-abs(k))*(w+.6),line=1.-smoothstep(1.5,2.5,d);line=max(line,1.-smoothstep(2.2,4.2,w));line=max(line,1.-smoothstep(3.,7.,e));
float side=n*sign(1.),hl=smoothstep(.05,.35,side)*(1.-smoothstep(.22,.42,abs(fract((s+(1.-g)*160.)/7.)-.5)))*step(4.,w)*.8;
float a=max(line,hl);vec3 br=mix(vec3(.55,.40,.24),vec3(.80,.62,.38),clamp(-n*.5+.35,0.,1.));br=mix(br,vec3(1.,.66,.36),clamp(tip*.85+run*.8,0.,1.));
float al=clamp((w+.6-abs(k)*(w+.6))*1.3,0.,1.);vec3 bg=vec3(.13,.036,.040);gl_FragColor=vec4(mix(bg,br,a)*al*mix(.8,1.,a),al*mix(.8,1.,a));}`;
const wall=async(box,o,fit)=>{const c=document.createElement('canvas');c.className='vn';box.append(c);const gl=c.getContext('webgl',{alpha:false,antialias:true,powerPreference:'low-power'});if(!gl){c.remove();return}
 const pr=(v,f)=>{const p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error('link',gl.getProgramInfoLog(p));return p};
 const P=pr(PV,PF),V=pr(VV,VF),pic=(i,s)=>new Promise(r=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);r()};m.onerror=r;m.src=A+s});
 const[buf]=await Promise.all([fetch(A+o.n+'.bin?v=45').then(r=>r.arrayBuffer()),pic(0,o.p),o.m&&pic(1,o.m)]);
 const H=new Uint16Array(buf,0,4),[N,R,W0,H0]=H,mx=new Uint16Array(buf,8,R),cn=new Uint16Array(buf,8+R*2,N),q=new Uint16Array(buf,8+R*2+N*2),X=[],I=[];let at=0,vi=0;
 for(let i=0;i<N;i++){const m=cn[i]&1023,r=cn[i]>>10,g=j=>{j=(at+Math.max(0,Math.min(m-1,j)))*4;return[(q[j]-4000)/8,(q[j+1]-4000)/8,q[j+2]/128,q[j+3]/8]};let K=[];
  for(let j=0;j<m-1;j++)for(let u=0;u<3;u++){const a=g(j-1),b=g(j),c=g(j+1),d=g(j+2),f=u/3;K.push(b.map((_,z)=>z>1?b[z]+(c[z]-b[z])*f:.5*(2*b[z]+(c[z]-a[z])*f+(2*a[z]-5*b[z]+4*c[z]-d[z])*f*f+(3*b[z]-a[z]-3*c[z]+d[z])*f*f*f)))}K.push(g(m-1));
  K.forEach((p,j)=>{const a=K[Math.max(0,j-1)],b=K[Math.min(K.length-1,j+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2;for(const s of[1,-1])X.push(p[0],p[1],s,p[2],p[3],mx[r],(r*.618034)%1,an);if(j)I.push(vi-2,vi-1,vi,vi-1,vi+1,vi);vi+=2});at+=m}
 const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(X),gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);if(vi>65535)console.error('too many points');
 const U=(p,n)=>gl.getUniformLocation(p,n);let on=0,raf=0,t0=0,acc=0,F;gl.enable(gl.BLEND);
 const draw=()=>{if(!F)return;const S=[c.cw/F.w,c.ch/F.h],O=[-F.x/F.w,-F.y/F.h];gl.useProgram(P);gl.disable(gl.BLEND);gl.bindBuffer(gl.ARRAY_BUFFER,quad);let l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.uniform2f(U(P,'S'),...S);gl.uniform2f(U(P,'O'),...O);gl.uniform1i(U(P,'T'),0);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.useProgram(V);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindBuffer(gl.ARRAY_BUFFER,vb);for(const[n,o]of[['a',0],['b',16]]){l=gl.getAttribLocation(V,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,32,o)}
  gl.uniform2f(U(V,'S'),...S);gl.uniform2f(U(V,'O'),...O);gl.uniform2f(U(V,'D'),W0,H0);gl.uniform1f(U(V,'t'),acc);gl.uniform1f(U(V,'q'),still?1:0);gl.uniform1i(U(V,'M'),1);gl.uniform1f(U(V,'hm'),o.m?1:0);
  for(const h of[1,0]){gl.uniform1f(U(V,'h'),h);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)}};
 const size=()=>{const r=box.getBoundingClientRect();if(!r.width)return;const D=Math.min(devicePixelRatio||1,2);c.cw=r.width;c.ch=r.height;c.width=Math.round(r.width*D);c.height=Math.round(r.height*D);gl.viewport(0,0,c.width,c.height);F=fit(r.width,r.height,W0/H0);if(F.put)F.put(F);if(!on||still)draw()};
 const tick=n=>{if(!on)return;if(n-t0>24){acc+=Math.min((n-t0)/1000,.1);t0=n;draw()}raf=requestAnimationFrame(tick)};
 size();draw();c.classList.add('on');new ResizeObserver(size).observe(box);new IntersectionObserver(E=>{on=E[0].isIntersecting?1:0;cancelAnimationFrame(raf);if(on&&!still){t0=performance.now();raf=requestAnimationFrame(tick)}}).observe(box)};
const cover=(ax,ay,tx,ty,z,put)=>(W,H,q)=>{const w=Math.max(W,H*q)*z,h=w/q,x=Math.min(0,Math.max(W-w,W*tx-w*ax)),y=Math.min(0,Math.max(H-h,H*ty-h*ay));return{w,h,x,y,put}};
document.querySelectorAll('.n-w[data-k=p]').forEach(b=>{const s=b.closest('section'),tab=s.querySelector('.q-tab');const near=new IntersectionObserver(E=>{if(!E[0].isIntersecting)return;near.disconnect();const tall=b.clientWidth<b.clientHeight*1.15,put=(kx,ky,kw)=>f=>{tab.style.left=f.x+f.w*kx+'px';tab.style.top=f.y+f.h*ky+'px';tab.style.width=f.w*kw+'px'};
 if(tab)tall?wall(b,{n:'tt',p:'tt-p.webp'},cover(.5,.6643,.5,.74,1,put(.5,.6643,.545))):wall(b,{n:'tw',p:'tw-p.webp'},cover(.7148,.5,.72,.5,1,put(.7148,.5,.345)));
 else tall?wall(b,{n:'pt',p:'pt-p.webp',m:'pt-m.webp'},cover(.7,.24,.72,.34,1.02)):wall(b,{n:'pw',p:'pw-p.webp',m:'pw-m.webp'},cover(.0895,.46,.07,.46,1))},{rootMargin:'700px 0px'});near.observe(b)});
})();
