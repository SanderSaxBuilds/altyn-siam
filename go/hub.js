/* one shelf is open at a time. The gold filings lie as they like until a pack comes to the front, then they line up along its field */
(()=>{const st=document.querySelector('.qx-st');if(!st)return;const B=[...st.querySelectorAll('.qx-b')],still=matchMedia('(prefers-reduced-motion:reduce)').matches,wd=matchMedia('(min-width:1000px)'),sq=!!document.querySelector('.qx-sq');
const fd=document.createElement('div');fd.className='qx-fd';fd.setAttribute('aria-hidden','true');const F=field(fd);
const open=(b,now)=>{const was=st.querySelector('.qx-b.on');if(was===b&&!now)return;B.forEach(x=>{const o=x===b;x.classList.toggle('on',o);if(!o&&!sq)x.classList.remove('q');x.querySelector('.qx-bh').setAttribute('aria-expanded',o);x.querySelector('.qx-bx').inert=!o});
 if(F){fd.classList.remove('lit');setTimeout(()=>{if(!b.classList.contains('on'))return;b.prepend(fd);F.start(b.dataset.f);fd.classList.add('lit')},now?0:230)}};
/* a closed shelf shows its pack whole, whatever the height of the phone */
const thumb=()=>{if(wd.matches)return;const c=B[1].querySelector('.qx-pk'),W=innerWidth;B.forEach(b=>{const i=b.querySelector('.qx-pk'),r=i.getAttribute('width')/i.getAttribute('height'),bh=i.offsetHeight,bw=sq&&b.classList.contains('on')?W-40:i.offsetWidth,h=Math.min(bh,bw/r);i.style.setProperty('--ts',Math.min(48/h,84/(h*r)).toFixed(4))})};thumb();new ResizeObserver(thumb).observe(st);addEventListener('load',thumb);addEventListener('resize',thumb);
let hv=0;B.forEach(b=>{const h=b.querySelector('.qx-bh');h.addEventListener('click',()=>open(b));h.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&wd.matches){clearTimeout(hv);hv=setTimeout(()=>open(b),160)}});h.addEventListener('pointerleave',()=>clearTimeout(hv));
 const q=b.querySelector('[data-qr]');if(q)q.addEventListener('click',()=>{const o=b.classList.toggle('q');q.textContent=o?'Показать упаковку':'Показать QR-код'});
 const c=b.querySelector('[data-cp]');if(c)c.addEventListener('click',()=>{const t=c.textContent;navigator.clipboard.writeText(c.dataset.cp).then(()=>{c.textContent='Ссылка скопирована';setTimeout(()=>c.textContent=t,1800)},()=>{})})});
const byHash=()=>B.find(b=>'#'+b.id===location.hash);open(byHash()||B[0],1);addEventListener('hashchange',()=>{const b=byHash();b&&open(b)});
function field(host){const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true,depth:false,powerPreference:'low-power'});if(!g)return null;host.append(c);
const VS=`precision highp float;attribute vec4 a;attribute vec3 b;uniform vec2 S;uniform vec4 P;uniform float t,on;varying float c,h,e;
void main(){vec2 p=a.xy,u=p-P.xy,w=p-P.zw;float r1=length(u),r2=length(w);vec2 f=u/(r1*r1+.0009)-w/(r2*r2+.0009);float m=length(f);f/=m+1e-5;
 vec2 o=(P.xy+P.zw)*.5;float d=length((p-o)*vec2(1.,.92)),k=clamp((on*2.1-d*1.25-b.y*.25)*2.6,0.,1.);k=k*k*(3.-2.*k);
 float q=fract(t*.115)*2.6,wv=exp(-pow((d-q+.12)*5.2,2.))*smoothstep(2.3,1.2,q)*k;
 float A=a.z,z=atan(f.y,f.x),dl=mod(z-A+1.5708,3.14159)-1.5708;A+=dl*k+(b.y-.5)*.34*k+sin(t*1.3+b.x*40.)*.03*k+wv*.22*sin(b.x*90.);
 float up=clamp(.10+.30*smoothstep(3.,9.,m)*k+wv*.55,0.,.9),L=a.w*(.62+.55*k)*(1.-up*.45);vec2 x=vec2(cos(A),sin(A)),n=vec2(-x.y,x.x);
 e=(b.z>1.5?1.:-1.);float sd=mod(b.z,2.)<.5?-1.:1.;vec2 g=p+x*e*L*.5+n*sd*(.0013+.0011*wv);
 float li=abs(dot(n,normalize(vec2(.55,.83))));c=(.16+.84*pow(li,3.))*(.42+.58*b.y)*(.30+.80*k)+up*.35;h=wv+.55*smoothstep(4.,11.,m)*k;
 c*=smoothstep(.0,.10,r1)*smoothstep(.0,.10,r2)*.4+.6;gl_Position=vec4(g.x*2.-1.,1.-g.y*2.*S.x/S.y,0.,1.);}`;
const FS=`precision mediump float;varying float c,h,e;uniform vec3 X,Y,Z;void main(){vec3 g=mix(X,Y,clamp(c,0.,1.));g=mix(g,Z,clamp(h*.8,0.,.75));g+=vec3(1.,.93,.8)*max(0.,c+h*.5-.95)*.7;float a=clamp(c*1.15+h*.5,0.,1.)*(1.-.35*e*e);gl_FragColor=vec4(g*a,a);}`;
const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
const U={};for(const k of['S','P','t','on','X','Y','Z'])U[k]=g.getUniformLocation(p,k);const la=g.getAttribLocation(p,'a'),lb=g.getAttribLocation(p,'b');g.enableVertexAttribArray(la);g.enableVertexAttribArray(lb);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
let W=0,H=0,n=0,t=0,pw=0,l=0,vis=1,run=0;
const seed=(Y,Q,wide)=>{let z=7;const R=()=>(z=(z*16807)%2147483647)/2147483647,N=wide?7600:4200,A=new Float32Array(N*42),[x1,y1,x2,y2]=Q,sp=6.28318/(wide?54:42);let k=0;
 for(let i=0;i<N;i++){let x=R()*1.08-.04,y=(R()*1.08-.04)*Y;if(i%7)for(let j=0;j<4;j++){const a=x-x1,c=y-y1,d=x-x2,e=y-y2,r=a*a+c*c+1e-4,q=d*d+e*e+1e-4;let s=Math.atan2(c,a)-Math.atan2(e,d);const gx=-c/r+e/q,gy=a/r-d/q,m=gx*gx+gy*gy+1e-3,o=(Math.round(s/sp-.5)+.5)*sp-s;x+=gx/m*o*.7;y+=gy/m*o*.7}x+=(R()-.5)*.006;y+=(R()-.5)*.006;
  const an=R()*3.1416,L=(wide?.013:.026)*(.55+R()*.9),r1=R(),r2=R();for(const q of[0,1,2,2,1,3]){A.set([x,y,an,L,r1,r2,q],k);k+=7}}
 n=N*6;g.bufferData(g.ARRAY_BUFFER,A,g.STATIC_DRAW);g.vertexAttribPointer(la,4,g.FLOAT,false,28,0);g.vertexAttribPointer(lb,3,g.FLOAT,false,28,16)};
const draw=()=>{if(!n)return;g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(U.t,t);g.uniform1f(U.on,still?1.4:pw);g.drawArrays(g.TRIANGLES,0,n)};
const size=()=>{const w0=host.clientWidth,h0=host.clientHeight;if(!w0||!h0)return;const wide=wd.matches,d=Math.min(devicePixelRatio||1,wide?1.25:2),w=Math.round(w0*d),h=Math.round(h0*d);if(w===W&&h===H)return;W=c.width=w;H=c.height=h;const Y=H/W,Q=wide?[.61,.70*Y,.79,.30*Y]:[.33,.62*Y,.67,.34*Y];seed(Y,Q,wide);g.uniform2f(U.S,W,H);g.uniform4f(U.P,...Q);draw()};
const tick=m=>{if(!vis||still){run=0;return}requestAnimationFrame(tick);if(m-l<30)return;const q=Math.min(m-l,60)/1000;l=m;t+=q;pw=Math.min(1.4,pw+q*.8);draw()};
const go=()=>{if(!run&&!still){run=1;l=performance.now();requestAnimationFrame(tick)}};
new IntersectionObserver(E=>{vis=E[E.length-1].isIntersecting;vis&&go()}).observe(st);new ResizeObserver(()=>requestAnimationFrame(size)).observe(host);
return{start(s){const v=s.split(',').map(Number);g.uniform3f(U.X,v[0],v[1],v[2]);g.uniform3f(U.Y,v[3],v[4],v[5]);g.uniform3f(U.Z,v[6],v[7],v[8]);pw=0;t=0;size();draw();vis=1;go()}}}
})();
