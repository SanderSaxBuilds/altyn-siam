/* ALLEX round 3, 28.12.2026: light runs through the engraved vessels, the rubber moves, everything sleeps off screen */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=(s,r=document)=>[...r.querySelectorAll(s)],me=document.currentScript&&document.currentScript.src||'',A=me.replace(/[^/]*$/,'')||'a/n/';
const VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;u.y=1.-u.y;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D T,F;uniform vec2 S,O;uniform float t,h;
float beat(float v){float s=fract(t*.19-v*2.3);float a=smoothstep(0.,.018,s)*exp(-s*8.5);float q=fract(t*.19-v*2.3-.13);float b=smoothstep(0.,.018,q)*exp(-q*13.)*.55;return a+b;}
void main(){vec2 c=O+u*S;vec3 a=texture2D(T,c).rgb;float y=clamp(c.y,.002,.998)/3.;
float v=texture2D(F,vec2(c.x,y)).r,l=texture2D(F,vec2(c.x,y+.33333)).r,g=texture2D(F,vec2(c.x,y+.66667)).r;
float w=sin(c.x*9.+c.y*4.)*.018+sin(c.y*13.-c.x*5.)*.012;float b=beat(v+w);float fall=mix(1.,.45,smoothstep(.3,1.,v));
vec3 o=a*(.80+.10*sin(t*1.19));o+=l*b*fall*vec3(1.25,.80,.36);o+=g*b*fall*vec3(.62,.13,.07)*.85;o+=pow(l,1.5)*pow(b,3.)*vec3(1.,.9,.7)*.6;
gl_FragColor=vec4(o,1.);}`;
/* one wall: which picture, where its source sits in the picture and where it should stand in the section */
const wall=(box,name,ratio,fit)=>{const c=document.createElement('canvas');c.className='vn';box.append(c);const gl=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);return x},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'p');const L=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(L);gl.vertexAttribPointer(L,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(p,n);let ok=0,on=0,raf=0,t0=0,acc=0;gl.uniform1i(U('T'),0);gl.uniform1i(U('F'),1);
 const load=(i,src)=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);if(++ok===2){size();draw(still?1.6:0);c.classList.add('on');go()}};m.src=src};
 load(0,A+name.art);load(1,A+name.flow);
 const size=()=>{const r=box.getBoundingClientRect();if(!r.width)return;const D=Math.min(devicePixelRatio||1,1.5);c.width=Math.round(r.width*D);c.height=Math.round(r.height*D);gl.viewport(0,0,c.width,c.height);const f=fit(r.width,r.height,ratio);gl.uniform2f(U('S'),r.width/f.w,r.height/f.h);gl.uniform2f(U('O'),-f.x/f.w,-f.y/f.h);if(f.put)f.put(f);if(ok===2&&!on)draw(acc)};
 const draw=t=>{gl.uniform1f(U('t'),t);gl.drawArrays(gl.TRIANGLES,0,3)};
 const tick=n=>{if(!on)return;if(n-t0>30){acc+=Math.min((n-t0)/1000,.1);t0=n;draw(acc)}raf=requestAnimationFrame(tick)};
 const go=()=>{cancelAnimationFrame(raf);if(on&&ok===2&&!still){t0=performance.now();raf=requestAnimationFrame(tick)}};
 new IntersectionObserver(E=>{on=E[0].isIntersecting?1:0;go()}).observe(box);if('ResizeObserver'in window)new ResizeObserver(size).observe(box);return c};
/* cover the box, with the picture's own point (ax,ay) as near as it goes to (tx,ty) of the box */
const cover=(ax,ay,tx,ty,z,put)=>(W,H,q)=>{const w=Math.max(W,H*q)*z,h=w/q,x=Math.min(0,Math.max(W-w,W*tx-w*ax)),y=Math.min(0,Math.max(H-h,H*ty-h*ay));return{w,h,x,y,put}};
$$('.n-w[data-k=p]').forEach(b=>{const s=b.closest('section'),tab=s.querySelector('.q-tab'),near=new IntersectionObserver(E=>{if(!E[0].isIntersecting)return;near.disconnect();const tall=b.clientWidth<b.clientHeight*1.15;
 const put=(kx,ky,kw)=>f=>{tab.style.left=f.x+f.w*kx+'px';tab.style.top=f.y+f.h*ky+'px';tab.style.width=f.w*kw+'px'};
 if(tab)tall?wall(b,{art:'tt-a.webp',flow:'flow-tt.webp'},1080/1400,cover(.5,.5643,.5,.74,1,put(.5,.5643,.40))):wall(b,{art:'tw-a.webp',flow:'flow-tw.webp'},2560/1200,cover(.7148,.5,.72,.5,1,put(.7148,.5,.192)));
 else tall?wall(b,{art:'tp-a-1080.webp',flow:'flow-pt.webp'},1080/1400,cover(.7,.24,.72,.34,1.02)):wall(b,{art:'wp-a-2560.webp',flow:'flow-pw.webp'},2560/1200,cover(.0895,.46,.07,.46,1));},{rootMargin:'700px 0px'});near.observe(b)});
/* the rubber under the boxes */
$$('.sp-v video,.bg-v video').forEach(v=>{if(still)return;const io=new IntersectionObserver(E=>{if(E[0].isIntersecting){if(!v.src)v.src=v.dataset.s+(innerWidth<740?'-m.mp4':'.mp4');const p=v.play();if(p)p.catch(()=>{})}else if(v.src)v.pause()});io.observe(v)});
})();
