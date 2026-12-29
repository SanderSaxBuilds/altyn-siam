/* round 9, резина: the relief of the chosen model presses through the silk in a slow wave, with a light grain on top */
(()=>{const d=document.querySelector('.c6-deck');if(!d)return;const still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return;c.className='r9-rl';c.setAttribute('aria-hidden','true');d.querySelector('.c6-silks').after(c);
/* step between studs, radius, 0 ball .. 1 spike, rows in a belt (0 = everywhere), strength */
const M={xz:[46,19,1,2,1],x7:[40,17,0,3,1],x5:[56,24,.35,2,1],x2:[38,15,1,0,.9],x8:[66,27,.2,2,1],x3:[50,25,0,0,.8]};
const FS=`precision highp float;uniform vec2 Z;uniform float D,t,mx;uniform vec4 a,b;uniform float ga,gb;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float bump(vec2 p,vec4 m){float s=m.x;vec2 q=p/vec2(s,s*.866);float row=floor(q.y),v=0.;for(int j=-1;j<=1;j++){float r=row+float(j);float belt=m.w<.5?1.:step(mod(r,m.w+2.),m.w-.5);float ox=mod(r,2.)*.5,cx=floor(q.x-ox+.5);for(int i=-1;i<=1;i++){vec2 e=(q-vec2(cx+float(i)+ox,r+.5))*vec2(s,s*.866);float k=clamp(1.-length(e)/m.y,0.,1.);v=max(v,belt*mix(sqrt(k*(2.-k)),k*k*1.25,m.z));}}return v;}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/D,S=Z/D;
vec2 w=p;w+=vec2(sin(p.y*.011+t*.23)*13.+sin(p.x*.006-t*.15)*9.,sin(p.x*.012+t*.19)*12.);float an=-.42;w=mat2(cos(an),-sin(an),sin(an),cos(an))*w;             /* the cloth itself moves a little */
float f=(p.x*.55+p.y)*.0085-t*.55,A=.30+.70*smoothstep(-.35,.85,sin(f)+.35*sin(f*.43+1.7));                        /* the wave that lifts the relief */
float e=1.6;float c0=mix(bump(w,a)*ga,bump(w,b)*gb,mx),cx=mix(bump(w+vec2(e,0.),a)*ga,bump(w+vec2(e,0.),b)*gb,mx),cy=mix(bump(w+vec2(0.,e),a)*ga,bump(w+vec2(0.,e),b)*gb,mx);
vec2 g=vec2(cx-c0,cy-c0)/e*mix(a.y,b.y,mx)*A;float l=dot(g,normalize(vec2(1.,.55)));                                        /* light from the top left */
float fd=smoothstep(.0,.16,p.y/S.y)*smoothstep(.97,.70,p.y/S.y);l*=fd*.55;
float hi=clamp(l,0.,1.),sh=clamp(-l,0.,1.);hi=hi*hi*1.1+hi*.35;float al=hi*.62+sh*.50;vec3 co=vec3(1.,.95,.86)*hi*.62;
float gr=h(gl_FragCoord.xy+fract(t*.37)*311.)-.5;float ga_=abs(gr)*.30;al=al+ga_*(1.-al);co=co*(1.-ga_)+(gr>0.?vec3(1.,.96,.9)*ga_:vec3(0.));
gl_FragColor=vec4(co,al);}`;
const mk=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,'attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}'));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){c.remove();return}gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const q=gl.getAttribLocation(P,'q');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);
const U={};['Z','D','t','mx','a','b','ga','gb'].forEach(k=>U[k]=gl.getUniformLocation(P,k));let T=4,mx=1,A=d.dataset.on||'xz',B=A,on=0,raf=0,last=0,K=1;
const put=()=>{gl.uniform4f(U.a,...M[A].slice(0,4).map((n,i)=>i<2?n*K:n));gl.uniform4f(U.b,...M[B].slice(0,4).map((n,i)=>i<2?n*K:n));gl.uniform1f(U.ga,M[A][4]);gl.uniform1f(U.gb,M[B][4])};
const draw=()=>{gl.uniform1f(U.t,T);gl.uniform1f(U.mx,mx*mx*(3-2*mx));gl.drawArrays(gl.TRIANGLES,0,3)};
const size=()=>{const r=d.getBoundingClientRect();if(!r.width)return;const s=Math.min(devicePixelRatio||1,r.width<740?2:1.1);K=r.width<740?1:1.7;c.width=r.width*s;c.height=r.height*s;gl.viewport(0,0,c.width,c.height);gl.uniform2f(U.Z,c.width,c.height);gl.uniform1f(U.D,s);put();draw()};
new MutationObserver(()=>{const n=d.dataset.on;if(n!==B&&M[n]){A=B;B=n;mx=still?1:0;put();if(still)draw()}}).observe(d,{attributes:true,attributeFilter:['data-on']});
const tick=n=>{if(!on)return;raf=requestAnimationFrame(tick);if(n-last<30)return;const s=Math.min(n-last,80)/1000;last=n;T+=s;mx=Math.min(1,mx+s/.6);draw()};
new ResizeObserver(size).observe(d);new IntersectionObserver(E=>{on=E[E.length-1].isIntersecting&&!still?1:0;cancelAnimationFrame(raf);if(on){last=performance.now();raf=requestAnimationFrame(tick)}}).observe(d)})();
