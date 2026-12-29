/* round 9, home, Форте: ten matches for ten capsules. The flame goes from one to the next and then they all burn quietly */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches;document.querySelectorAll('.n-w[data-k=r9f]').forEach(w=>{const sec=w.closest('section'),im=sec.querySelector('.pk img'),c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;w.append(c);
const FS=`precision highp float;uniform vec2 Z;uniform float D,t,x0,dx,hy,S,L[10];uniform vec2 G;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/D;float W=Z.x/D;
float sum=0.;for(int i=0;i<10;i++)sum+=min(L[i],1.);
vec3 col=vec3(.043,.035,.031);float warm=0.;vec3 fire=vec3(0.);float cover=0.;
for(int i=0;i<10;i++){float k=float(i),l=L[i],hh=h(vec2(k,3.)),X=x0+dx*k+(hh-.5)*dx*.20,Y=hy+(h(vec2(k,8.))-.5)*S*.95,ln=(h(vec2(k,5.))-.5)*.05;vec2 q=p-vec2(X,Y);q.x-=q.y*ln;
 warm+=min(l,1.)*exp(-dot(q+vec2(0.,S*1.1),q+vec2(0.,S*1.1))/(S*S*17.));
 float r=S*.125;                                                                      /* the stick, a square one, two faces */
 if(q.y>0.&&abs(q.x)<r+1.){float a=clamp((r-abs(q.x))*D+.5,0.,1.),f=smoothstep(-.12,.12,(q.x/r-.24));float g=n(vec2(q.x*2.2+k*9.,q.y*.07+k*4.))*.5+n(vec2(q.x*5.+k*3.,q.y*.16))*.5;
  vec3 wood=mix(vec3(.93,.70,.43),vec3(.55,.34,.17),f)*(.74+.42*g);float lt=.10+min(l,1.)*.66*exp(-q.y/(S*2.0))+sum*.022*exp(-q.y/(S*7.));float char_=min(l,1.)*exp(-max(q.y-S*.42,0.)/(S*.26));wood=mix(wood,vec3(.05,.03,.02),char_*.92);
  col=mix(col,wood*lt*vec3(1.,.90,.76),a);}
 vec2 e=(q-vec2(0.,S*.02))/vec2(r*1.62,S*.28);float d=length(e);if(d<1.15){float a=clamp((1.-d)*r*D*1.2+.5,0.,1.);float hl=smoothstep(.62,.05,length(e-vec2(-.34,-.36)));float rough=.8+.4*n(q*1.1+k*7.);
  vec3 hd=mix(vec3(.50,.085,.045)*(.35+.65*hl+sum*.03)*rough,vec3(.055,.028,.02)*rough+vec3(1.,.28,.04)*smoothstep(.55,1.,d)*.30,min(l,1.));col=mix(col,hd,a);}
 if(l>.01&&abs(q.x)<S*1.3&&q.y<S*.7){float sz=S*(l>1.?l:.35+.65*l);vec2 u=vec2(q.x,-q.y)/sz;u.y+=.14;float H=2.75+.35*(n(vec2(t*1.7,k*5.))-.5)*2.;                                                    /* the flame */
  u.x+=(n(vec2(u.y*1.05-t*1.9,k*13.+t*.25))-.5)*.44*smoothstep(.25,2.6,u.y)+(n(vec2(u.y*2.6-t*3.3,k*7.))-.5)*.14*smoothstep(.9,2.6,u.y);
  float y=clamp(u.y/H,0.,1.),wd=.64*pow(y+.0001,.46)*pow(1.-y,.80)*1.42,dd=abs(u.x)/max(wd,.001);
  float in_=step(0.,u.y)*step(u.y,H),b=in_*smoothstep(1.,.62,dd)*min(l*1.6,1.),co=in_*smoothstep(.86,.10,dd);
  vec3 f=mix(vec3(1.,.36,.05),vec3(1.,.72,.24),smoothstep(0.,.55,co));f=mix(f,vec3(1.,.95,.74),smoothstep(.35,.95,co)*smoothstep(.10,.34,y)*smoothstep(1.,.42,y));
  float low=smoothstep(.22,.02,y);f=mix(f,vec3(.16,.26,.78),low*.75);b*=mix(1.,.40,low);b*=1.-.42*exp(-dot((u-vec2(0.,.36))/vec2(.20,.26),(u-vec2(0.,.36))/vec2(.20,.26)));
  fire=mix(fire,f*1.06,b);cover=max(cover,b);
  fire+=vec3(1.,.42,.10)*.16*min(l,1.)*exp(-pow(length((u-vec2(0.,1.05))/vec2(.95,1.5)),2.)*1.5)*(1.-b);}
}
col+=vec3(.62,.25,.055)*warm*.23*(.93+.07*n(vec2(t*2.4,1.)));                          /* one common light in the smoke behind them */
col+=vec3(.30,.10,.02)*sum*.030*exp(-pow((p.y-hy)/(S*6.),2.));
col=mix(col,vec3(0.),cover*.86)+fire;
col+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.035;gl_FragColor=vec4(col,1.);}`;
const mk=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);
const U={};['Z','D','t','x0','dx','hy','S','L'].forEach(k=>U[k]=gl.getUniformLocation(P,k));let on=0,raf=0,last=0,T=3,B=still?99:0,ok=0;const L=new Float32Array(10);
const size=()=>{const r=w.getBoundingClientRect(),q=im.getBoundingClientRect();if(!r.width||!q.width)return;const ph=innerWidth<741,D=Math.min(devicePixelRatio||1,ph?2:1.25);c.width=Math.round(r.width*D);c.height=Math.round(r.height*D);gl.viewport(0,0,c.width,c.height);
 const S=ph?r.width*.062:Math.min(q.width*.058,34),X=ph?r.width*.055:q.left-r.left-q.width*.13,dx=ph?r.width*.89/9:q.width*1.26/9,hy=q.top-r.top-S*(ph?.10:-.75);
 gl.uniform2f(U.Z,c.width,c.height);gl.uniform1f(U.D,D);gl.uniform1f(U.x0,X);gl.uniform1f(U.dx,dx);gl.uniform1f(U.hy,hy);gl.uniform1f(U.S,S);ok=1;draw()};
const draw=()=>{if(!ok)return;for(let i=0;i<10;i++){const a=B-.5-i*.46,g=Math.max(0,Math.min(1,a/.32));L[i]=g+(a>0?.42*Math.exp(-Math.pow((a-.30)/.26,2)):0)}gl.uniform1fv(U.L,L);gl.uniform1f(U.t,T);gl.drawArrays(gl.TRIANGLES,0,3)};
const tick=n=>{if(!on)return;raf=requestAnimationFrame(tick);if(n-last<30)return;const d=Math.min(n-last,80)/1000;last=n;T+=d;B+=d;draw()};
new ResizeObserver(size).observe(w);new ResizeObserver(size).observe(im);
new IntersectionObserver(E=>{on=E[E.length-1].isIntersecting&&!still?1:0;cancelAnimationFrame(raf);if(on){last=performance.now();raf=requestAnimationFrame(tick)}},{rootMargin:'-22% 0px'}).observe(w)})})();
