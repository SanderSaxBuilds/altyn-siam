/* ALLEX live scenes. One WebGL context draws every visible wall: the scene, the wet floor with the pack mirrored in it, and a front pass (light on the pack edge, smoke, sparks) */
(()=>{
const base=document.currentScript.src.replace(/[^/]*$/,'')+'n/',Q=document.documentElement;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gc=document.createElement('canvas'),gl=gc.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
if(!gl||!document.querySelector('.n-w[data-k]'))return;Q.classList.add('fxon');
const HEAD=`#version 300 es
precision highp float;out vec4 o;uniform vec2 R;uniform float T,F,V,H,B,G;uniform vec4 P;uniform vec3 M;uniform sampler2D K,Z,A,N;uniform vec2 S;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n*17.3+3.1));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
const mat2 m2=mat2(1.6,1.2,-1.2,1.6);
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=m2*p+7.3;a*=.5;}return s;}
float fb3(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*ns(p);p=m2*p+7.3;a*=.5;}return s;}
/* picture or film cover-fitted: q in wall units, c centre, s height */
vec3 cov(sampler2D t,vec2 q,vec2 c,float s,float ar,float l){vec2 u=vec2((q.x-c.x)/(s*ar)+.5,.5-(q.y-c.y)/s);return textureLod(t,u,l).rgb;}
vec4 pk(vec2 q,float l){vec2 u=vec2((q.x-P.x)/P.z+.5,1.-(q.y-P.y)/P.w);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);return textureLod(K,u,l);}
float bot(float x){return texture(N,vec2(clamp((x-P.x)/P.z+.5,0.,1.),.5)).r;}
float sparks(vec2 q,float n,float sp,float sz){float s=0.;for(float i=0.;i<n;i++){vec2 h=h2(vec2(i,7.));float t=T*sp*(.5+h.y)+h.x*9.;float k=floor(t),f=fract(t);vec2 g=h2(vec2(i,k));vec2 c=vec2(P.x+(g.x-.5)*P.z*2.6+sin(T*(1.+h.x)+i)*.03+(f*f)*.12*(g.y-.5),P.y-.04+f*(.5+.6*g.y));float d=length((q-c)*vec2(1.,.75));s+=smoothstep(sz*(1.2-f),0.,d)*sin(f*3.14)*(.5+.5*sin(T*9.+i*3.));}return s;}
`;
const TAIL=`
#ifndef RF
#define RF .52
#endif
void main(){vec2 q=(gl_FragCoord.xy-vec2(R.x*.5,0.))/R.y;
if(F>.5){o=vec4(front(q),1.);return;}
float hz=P.y+H*P.w,dp=hz-q.y;vec3 c;
if(dp<0.){c=scene(q,0.);}else{float k=dp/max(hz,.05);
vec2 w=rip(q,dp);{vec2 e=(q-M.xy)*vec2(1.,2.4);float l=length(e);w+=e/max(l,.01)*sin(l*64.-T*11.)*exp(-l*7.)*.014*M.z;}vec2 r=vec2(q.x+w.x,2.*hz-q.y+w.y);
c=scene(r,1.)*mix(FA,FB,smoothstep(0.,.9,k));
float yb=P.y+bot(q.x+w.x*.5)*P.w,dy=yb-q.y;
if(dy>0.){vec4 a=pk(vec2(q.x+w.x*(.4+dy*3.),yb+dy+w.y*dy*4.),1.5+dy*14.);float sx=min(abs(q.x-P.x)/max(P.z,.001),.5);c=mix(c,a.rgb*LT,a.a*RF*exp(-dy*5.5)*smoothstep(.5,.5-min(.20,.02+dy*1.6),sx));}
float ux=(q.x-P.x)/P.z;float sh=exp(-pow(abs(ux)*2.05,6.))*exp(-pow((q.y-yb)/(.035),2.));c*=1.-.86*sh*step(.02,P.z);}
#ifdef LITE
c=mix(ED,c,smoothstep(0.,.16,q.y));c+=(h1(gl_FragCoord.xy)-.5)*.016;o=vec4(clamp(c,0.,1.),1.);return;
#endif
float sd=smoothstep(.16*R.x/R.y,.44*R.x/R.y,B*(q.x-P.x))*step(1.05,R.x/R.y);c*=mix(1.,.34,sd);c=mix(c,c/(1.+3.2*dot(c,vec3(.33))),sd);
c*=mix(1.,.36,smoothstep(hz-.10,hz-.40,q.y)*step(R.x/R.y,1.05)*step(.02,P.z));
c*=smoothstep(0.,.13,q.y)*mix(1.,smoothstep(0.,.12,1.-q.y),G);
c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.022;
o=vec4(max(c,0.),1.);}`;
/* light that hugs the pack: how much of the edge faces the light */
const RIM=`float rim(vec2 q,vec2 d,float w){vec4 a=pk(q,0.);if(a.a<.5)return 0.;float s=0.;for(float i=1.;i<5.;i++)s+=1.-pk(q+d*w*i*.25,1.).a;return s*.25*a.a;}
`;
const SC={
/* Форте: the real Sun (NASA SDO), its light on the box, a floor that burns under it */
f:{vid:'sun',ar:1.7778,c:`const float FA=.62,FB=.10;const vec3 LT=vec3(1.05,.86,.6);
vec2 rip(vec2 q,float d){float n=fb3(vec2(q.x*9.,q.y*42.-T*.35));return vec2(n-.5,(fb3(vec2(q.x*5.+4.,q.y*30.+T*.3))-.5))*d*.55;}
vec3 scene(vec2 q,float m){vec2 w=vec2(fb3(q*3.+vec2(0,-T*.25)),fb3(q*3.+vec2(5.2,-T*.3)))-.5;vec2 z=q+w*.02;
float s=mix(1.5,1.22,V);vec3 a=cov(Z,z,vec2(P.x+S.x,P.y+P.w*.6+S.y),s,1.7778,m*3.);a=pow(a,vec3(1.18))*vec3(1.12,.93,.66);
float g=exp(-length((q-vec2(P.x,P.y+P.w*.55))*vec2(.8,1.))*2.4);a+=vec3(1.,.52,.12)*g*.16;
float sm=fb(vec2(q.x*2.2,q.y*1.6-T*.09)+w);a*=.62+.6*sm;return a;}
`+RIM+`vec3 front(vec2 q){float e=rim(q,normalize(vec2(.8,.6)),.022)+rim(q,normalize(vec2(-.8,.6)),.022);float fl=.75+.25*ns(vec2(T*2.2,1.));
vec3 c=vec3(1.,.62,.2)*e*.85*fl;vec4 a=pk(q,3.);float y=(q.y-P.y)/P.w;c+=vec3(1.,.42,.08)*a.a*.17*smoothstep(.6,0.,y)*fl;
c+=vec3(1.,.66,.24)*sparks(q,26.,.16,.0042)*1.5;return c;}`},
/* IMPEGRA: the way home at night, rain on the glass, city lights behind it */
i:{vid:'city',ar:1.7778,c:`const float FA=.7,FB=.16;const vec3 LT=vec3(.92,.86,.9);
vec2 rip(vec2 q,float d){vec2 g=vec2(0);for(float i=0.;i<5.;i++){vec2 h=h2(vec2(i,3.));float t=T*.55+h.x*7.;vec2 s=h2(vec2(i,floor(t)));float f=fract(t);vec2 c=vec2((s.x-.5)*R.x/R.y,s.y*P.y);vec2 v=(q-c)*vec2(1.,3.4);float l=length(v);g+=normalize(v+1e-4)*sin((l-f*.32)*110.)*exp(-abs(l-f*.32)*34.)*(1.-f)*.018;}return g+vec2(0.,(ns(vec2(q.x*8.,q.y*50.-T*.5))-.5)*d*.4);}
vec3 bk(vec2 q,float l){vec3 a=cov(Z,q,vec2(P.x-.1,P.y+P.w*.62),1.34,1.7778,l);float g=dot(a,vec3(.33));return a*vec3(1.35,.72,.66)+vec3(.10,.012,.03)*(1.-q.y*.5)+vec3(1.,.75,.4)*pow(g,2.2)*.5;}
vec3 dr(vec2 q,float s,float sp){vec2 a=vec2(5.,1.)*s,u=q*a;float col=floor(u.x);u.y+=T*sp*(.6+.7*h1(vec2(col,1.)))+h1(vec2(col,9.))*5.;vec2 id=floor(u),f=fract(u)-.5;vec3 n=vec3(h2(id),h1(id+3.7));
float t=fract(T*.11+n.z),x=(n.x-.5)*.6;x+=sin(q.y*21.+n.x*6.)*.06;float y=mix(.40,-.40,smoothstep(0.,.85,t)*(1.-smoothstep(.85,1.,t)));vec2 d=(f-vec2(x,y))/a*s;float hd=smoothstep(.052,.02,length(d*vec2(1.,.8)));
vec2 td=vec2((f.x-x)/a.x*s,(fract(q.y*s*9.)-.5)/9.);float tr=smoothstep(.022*n.z+.004,.004,length(td))*smoothstep(-.02,.06,f.y-y)*smoothstep(.5,.1,f.y);return vec3(d*hd*5.+td*tr*6.,max(hd,tr));}
vec3 st(vec2 q,float s){vec2 u=q*s,id=floor(u),f=fract(u)-.5;vec3 n=vec3(h2(id),h1(id+9.1));vec2 d=f-(n.xy-.5)*.5;float lf=fract(T*.05*(1.+n.z)+n.x),k=(1.-smoothstep(.01,.05+.18*n.z*n.z,length(d)))*smoothstep(0.,.1,lf)*smoothstep(1.,.6,lf);return vec3(d*k*1.1,k);}
vec3 scene(vec2 q,float m){if(m>.5)return bk(q,3.);vec3 a=dr(q,3.2,.05),b=dr(q*1.55+4.2,3.2,.07),s=st(q,26.),s2=st(q+9.3,46.);vec2 n=a.xy+b.xy*.7+s.xy*.55+s2.xy*.3;float w=clamp(a.z+b.z+s.z+s2.z,0.,1.);
vec3 c=bk(q,2.4);vec3 d=bk(q-n*2.6,.8);c=mix(c*.86,d*1.18+.012,w);c+=vec3(1.,.8,.7)*pow(max(dot(normalize(vec3(n*7.,1.)),normalize(vec3(-.5,.7,.55))),0.),42.)*w*.35;return c;}
`+RIM+`vec3 front(vec2 q){float p=.6+.4*sin(T*.7);vec3 c=vec3(1.,.16,.2)*rim(q,normalize(vec2(1.,.25)),.024)*.9*(.7+.3*p);c+=vec3(1.,.72,.36)*rim(q,normalize(vec2(-1.,.35)),.02)*.7*(1.1-.4*p);
vec4 a=pk(q,3.);c+=vec3(.9,.1,.16)*a.a*.09*smoothstep(.7,0.,(q.y-P.y)/P.w);return c;}`},
/* Prostate Complex: clear living water, light coming through it */
p:{c:`const float FA=.85,FB=.3;const vec3 LT=vec3(.85,1.,.94);
float ca(vec2 p){float t=T*.42;vec2 g=p;float a=9.;for(int k=0;k<2;k++){vec2 i=floor(g),f=fract(g);float d1=9.,d2=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 b=vec2(x,y),h=h2(i+b+float(k)*31.);vec2 r=b+.5+.42*sin(t*(1.+.3*float(k))+6.283*h)-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}a=min(a,sqrt(d2)-sqrt(d1)+float(k)*.05);g=g*1.37+4.1;}return pow(smoothstep(.34,0.,a),2.2);}
vec2 rip(vec2 q,float d){float n=fb3(vec2(q.x*5.,q.y*24.-T*.5)),k=fb3(vec2(q.x*4.+7.,q.y*20.+T*.45));return vec2(n-.5,k-.5)*(d*1.1+.006);}
vec3 scene(vec2 q,float m){vec2 L=vec2(P.x+.35,1.35);vec2 v=q-L;float an=atan(v.x,-v.y);float ry=fb3(vec2(an*7.+T*.05,T*.09))*.65+fb3(vec2(an*17.-T*.07,3.+T*.05))*.45;ry=smoothstep(.42,.95,ry);float dl=length(v);
vec3 c=mix(vec3(.004,.055,.05),vec3(.02,.30,.24),smoothstep(-.1,1.1,q.y+.25*(1.-abs(q.x-P.x))));c+=vec3(.35,1.,.78)*ry*exp(-dl*.9)*.75;c+=vec3(.5,1.,.82)*exp(-dl*dl*2.2)*.6;
c+=vec3(.6,1.,.85)*ca(vec2(q.x*3.4,q.y*5.+T*.05))*.10*smoothstep(.1,1.,q.y);
for(float i=0.;i<16.;i++){vec2 h=h2(vec2(i,2.));float r=.004+.012*h.y*h.y;vec2 b=vec2((h.x-.5)*R.x/R.y+sin(T*.7+i)*.012,fract(h.y+T*(.03+.03*h.x))*1.2-.05);float d=length(q-b);c+=vec3(.7,1.,.9)*(smoothstep(r,r*.82,d)*smoothstep(r*.45,r,d)*.4+smoothstep(r*.35,0.,length(q-b-vec2(-r,r)*.35))*.6);}
if(m>.5){float z=.16/(2.*(P.y+H*P.w)-q.y>0.?max(q.y-(P.y+H*P.w),.02):.02);c+=vec3(.55,1.,.8)*ca(vec2((q.x-P.x)*z*1.8,z*3.))*.55*smoothstep(8.,1.,z);}return c;}
`+RIM+`vec3 front(vec2 q){vec3 c=vec3(.5,1.,.8)*(rim(q,normalize(vec2(.7,.8)),.02)*.7+rim(q,normalize(vec2(-.9,.3)),.014)*.3);vec4 a=pk(q,2.);c+=vec3(.55,1.,.8)*a.a*ca(vec2(q.x*7.,q.y*7.))*.10;
for(float i=0.;i<7.;i++){vec2 h=h2(vec2(i,12.));float r=.006+.014*h.y;vec2 b=vec2(P.x+(h.x-.5)*P.z*1.5+sin(T*.9+i)*.015,P.y+fract(h.y*3.+T*(.05+.03*h.x))*P.w*1.15);float d=length(q-b),k=sin(fract(h.y*3.+T*(.05+.03*h.x))*3.14);c+=vec3(.7,1.,.9)*k*(smoothstep(r,r*.86,d)*smoothstep(r*.5,r,d)*.5+smoothstep(r*.3,0.,length(q-b-vec2(-r,r)*.4))*.8);}return c;}`},
/* Секрет: heavy smoke over a table, red light from below, one warm flame */
s:{c:`const float FA=.6,FB=.12;const vec3 LT=vec3(1.,.72,.6);
vec2 rip(vec2 q,float d){return vec2(fb3(vec2(q.x*4.,q.y*16.))-.5,0.)*d*.3;}
float smo(vec2 q){vec2 p=q*vec2(1.5,2.1);vec2 a=vec2(fb(p+vec2(T*.05,-T*.10)),fb(p+vec2(3.1-T*.04,-T*.13)));vec2 u=(q-M.xy);a+=normalize(u+1e-4)*exp(-dot(u,u)*40.)*M.z*.5;return fb(p+2.4*a+vec2(0.,-T*.06));}
vec3 scene(vec2 q,float m){float s=m>.5?fb3(q*2.+vec2(0,-T*.1)):smo(q);float d=smoothstep(.30,.82,s);vec2 e=q-vec2(P.x,P.y-.05);float r=exp(-dot(e*vec2(.75,1.),e*vec2(.75,1.))*2.4);
vec2 k=q-vec2(P.x+P.z*.72,P.y+P.w*.66);float w=exp(-dot(k,k)*7.)*(.8+.2*ns(vec2(T*3.,2.)));vec3 c=vec3(.028,.004,.006);c+=vec3(.86,.05,.06)*d*r*1.25;c+=vec3(1.,.55,.24)*d*w*.8;c+=vec3(.5,.28,.24)*d*d*.10;c+=vec3(.30,.015,.02)*r*.5;return c;}
`+RIM+`vec3 front(vec2 q){vec3 c=vec3(1.,.14,.1)*rim(q,normalize(vec2(-1.,-.1)),.03)*.8+vec3(1.,.6,.28)*rim(q,normalize(vec2(1.,.4)),.022)*.95*(.8+.2*ns(vec2(T*3.,2.)));
float y=(q.y-P.y)/P.w;float s=fb(q*vec2(2.2,4.4)+vec2(T*.13,-T*.03)+fb3(q*3.-T*.07));float f=smoothstep(.40,.85,s)*smoothstep(.34,-.02,y)*smoothstep(-.35,-.05,y);c+=vec3(.72,.20,.17)*f*.75;return c;}`},
/* Шипастая резина: neon on a wet wall, six colours, six names */
r:{tex:'wall',neon:1,c:`const float FA=.75,FB=.2;const vec3 LT=vec3(.95);
vec2 rip(vec2 q,float d){float n=fb3(vec2(q.x*10.,q.y*46.));return vec2(n-.5,(fb3(vec2(q.x*7.+4.,q.y*34.+T*.2))-.5))*d*.42;}
vec3 ne(vec2 q,float l){if(V>.5)l=max(l,5.6);vec2 u=vec2((q.x-P.x)/G2.x+.5,.5-(q.y-(P.y+P.w*.62))/G2.y);vec2 oo=max(abs(u-.5)-.5,0.)*G2;float ed=l<4.?step(oo.x+oo.y,0.):exp(-dot(oo,oo)*(l<6.?90.:16.));u=clamp(u,.002,.998);float i=floor(u.x*3.)+3.*floor(u.y*2.);float t=floor(T*11.);float fk=h1(vec2(t,i));float on=step(.05,fract(T*.071+i*.37))+step(.55,fk)*.8;on=min(on,1.)*(.93+.07*sin(T*60.+i));return textureLod(K2,u,l).rgb*on*ed;}
vec3 scene(vec2 q,float m){vec2 w=q*vec2(1.15,1.15)+vec2(.3,.1);vec4 tx=textureLod(A,vec2(w.x,-w.y),m*2.);vec3 al=tx.rgb*tx.rgb;float hh=tx.a;vec3 L=ne(q,5.5)*1.5+ne(q,7.)*3.4;float hx=textureLod(A,vec2(w.x+.004,-w.y),1.).a-hh,hy=textureLod(A,vec2(w.x,-w.y+.004),1.).a-hh;float up=clamp(1.+hy*5.,.3,2.);vec3 c=al*(L*1.9*up+vec3(.006,.008,.012));c+=L*pow(clamp(1.-abs(hx*4.)-abs(hy*3.),0.,1.),8.)*.03;vec3 n=ne(q,m*2.);c+=n*1.25+ne(q,3.5)*.45+ne(q,5.)*.25;return c;}
`+RIM+`vec3 front(vec2 q){vec3 l=ne(vec2(q.x,P.y+P.w*.75),6.);return l*(rim(q,normalize(vec2(1.,.5)),.02)+rim(q,normalize(vec2(-1.,.5)),.02))*2.2;}`},
/* Кольцо: the ring sets the water humming */
k:{c:`const float FA=1.,FB=1.;const vec3 LT=vec3(.9);
vec2 rip(vec2 q,float d){return vec2(0);}
float be(){float t=fract(T*.42);return .35+.65*(exp(-t*5.)+.7*exp(-pow(max(t-.24,0.)*1.,1.)*6.)*step(.24,t));}
float hi(vec2 w){float l=length(w),a=atan(w.y,w.x);float b=be();float s=sin(l*34.-T*5.)*exp(-l*.55);s+=.55*sin(l*21.-T*3.3)*cos(a*6.)*exp(-l*.8)*b;s+=.35*sin(l*58.-T*7.)*exp(-l*1.6)*b;return s*b;}
vec3 lg(vec3 r){float u=r.x/max(r.y,.08),v=r.z/max(r.y,.08);vec3 c=vec3(.003,.008,.022);c+=vec3(.08,.32,1.)*exp(-pow((u+1.1)*1.5,2.))*1.3;c+=vec3(1.,.38,.05)*exp(-pow((u-1.25)*1.8,2.))*1.25;c+=vec3(.75,.88,1.)*exp(-pow((v-1.6)*2.6,2.))*.8;return c;}
vec3 scene(vec2 q,float m){if(m<.5){vec2 e=q-vec2(P.x,P.y+P.w*.45);vec3 c=vec3(.004,.010,.028);c+=vec3(.05,.2,.75)*exp(-dot(e-vec2(-.45,0.),e-vec2(-.45,0.))*3.)*.55;c+=vec3(1.,.35,.04)*exp(-dot(e-vec2(.5,0.),e-vec2(.5,0.))*4.)*.42;float n=fb(q*2.+vec2(T*.04,-T*.03));return c*(.5+n);}
float hz=P.y+H*P.w,d=q.y-hz;d=max(d,.004);float z=.30/d;vec2 w=vec2((q.x-P.x)*z*1.55,z-.30/max(hz-P.y,.02));w*=1.35;float e=.012+.004*z,h0=hi(w);vec2 g=vec2(hi(w+vec2(e,0))-h0,hi(w+vec2(0,e))-h0)/e*.034/(1.+z*.12);vec3 n=normalize(vec3(-g.x,1.,-g.y)),v=normalize(vec3((q.x-P.x)*.9,-.62,1.));vec3 r=reflect(v,n);float fr=.12+.88*pow(1.-max(dot(-v,n),0.),3.);vec3 c=lg(r)*fr*1.5;c+=vec3(.2,.5,1.)*pow(max(dot(n,normalize(vec3(-.4,.8,-.35))),0.),60.)*.35;return c*exp(-max(z-3.,0.)*.22);}
`+RIM+`vec3 front(vec2 q){float b=be();return vec3(.2,.5,1.)*rim(q,normalize(vec2(-1.,.3)),.02)*.8*(.6+b*.5)+vec3(1.,.45,.1)*rim(q,normalize(vec2(1.,.3)),.02)*.8*(.6+b*.5);}`},
/* Двойной удар: two liquids meet */
x:{c:`const float FA=.6,FB=.12;const vec3 LT=vec3(1.);
vec2 rip(vec2 q,float d){return vec2(fb3(vec2(q.x*8.,q.y*40.-T*.3))-.5,0.)*d*.5;}
vec3 scene(vec2 q,float m){vec2 p=(q-vec2(P.x,.5))*1.35;vec2 a=vec2(fb(p*1.4+vec2(T*.07,0.)),fb(p*1.4+vec2(4.,T*.06)));vec2 b=vec2(fb(p*1.6+2.6*a+vec2(1.7,T*.09)),fb(p*1.6+2.6*a+vec2(8.3,-T*.08)));float f=fb(p*1.3+2.8*b);float s=p.x*1.5+(b.x-.5)*2.6+(f-.5)*.9;float k=smoothstep(-.22,.22,s);
float sh=smoothstep(.25,.8,f),li=pow(clamp(b.y*1.5-.25,0.,1.),2.);vec3 go=mix(vec3(.16,.05,.0),vec3(1.,.66,.14),sh)+vec3(1.,.85,.5)*pow(li,3.)*.5;vec3 gr=mix(vec3(.0,.06,.05),vec3(.05,.62,.42),sh)+vec3(.6,1.,.85)*pow(li,3.)*.4;vec3 c=mix(go,gr,k);float e=exp(-abs(s)*9.);c+=vec3(1.,.93,.72)*e*(.35+.8*li);return c*.78;}
`+RIM+`vec3 front(vec2 q){return vec3(1.,.72,.25)*rim(q,normalize(vec2(-1.,.4)),.02)*.8+vec3(.25,1.,.7)*rim(q,normalize(vec2(1.,.4)),.02)*.7+vec3(1.,.85,.5)*sparks(q,16.,.14,.0035);}`}};
const FOIL=`const vec3 FA=vec3(0),FB=vec3(0),LT=vec3(0);vec2 rip(vec2 q,float d){return vec2(0);}vec3 front(vec2 q){return vec3(0);}
float lu(vec2 u,float l){return dot(textureLod(A,u,l).rgb,vec3(.35,.45,.2));}
vec3 scene(vec2 q,float m){vec2 z=vec2(textureSize(A,0));if(z.x<8.)return vec3(0);float ar=z.x/z.y,W=R.x/R.y,s=max(1.,W/ar);vec2 u=vec2(q.x/(s*ar)+.5,.5-(q.y-.5)/s),e=1.6/z;
vec3 a=textureLod(A,u,0.).rgb;vec2 n=vec2(lu(u+vec2(e.x,0),1.)-lu(u-vec2(e.x,0),1.),lu(u-vec2(0,e.y),1.)-lu(u+vec2(0,e.y),1.));

#ifdef LAMP
vec2 idle=vec2(W*.10+sin(T*.36)*min(W*.2,.34),.52+.2*cos(T*.27));
#else
vec2 idle=vec2(sin(T*.42)*min(W*.3,.5),.56+.22*cos(T*.31));
#endif
vec2 L=mix(idle,M.xy,smoothstep(0.,.35,M.z));vec2 d=L-q;float l=length(d);vec3 N3=normalize(vec3(-n*3.6,1.)),D=normalize(vec3(d,.42));
float df=max(dot(N3,D),0.),sp=pow(max(dot(N3,normalize(D+vec3(0,0,1))),0.),46.);float g=smoothstep(.08,.4,a.r-a.b);
#ifdef LAMP
float w=exp(-l*l*6.5)*(.9+.1*ns(vec2(T*5.,2.)));vec3 c=a*a*vec3(1.,.70,.40)*(.014+w*.86*df)+vec3(1.,.72,.36)*sp*w*.4;c+=vec3(.36,.16,.08)*exp(-l*l*2.)*.12;if(W>1.05)c*=mix(.16,1.,smoothstep(-W*.40,-W*.12,q.x));return c;
#else
float w=exp(-l*l*1.1);vec3 c=a*a*vec3(1.06,.96,.74)*(.16+1.25*w*df);c+=vec3(1.,.84,.42)*sp*(.55+g*1.2)*exp(-l*l*2.4);c+=vec3(1.,.70,.20)*smoothstep(.30,.75,a.b)*w*w*.34;return c;
#endif
}`;
SC.l={solo:1,c:FOIL};SC.m={solo:1,c:'#define LAMP\n'+FOIL};
/* morning on the windowsill: leaves outside move over a pale wall, the pack throws a long shadow */
SC.d={c:`#define LITE
#define RF .16
const vec3 FA=vec3(.95,.95,.92),FB=vec3(1.),LT=vec3(1.),ED=vec3(.918,.941,.886);vec2 rip(vec2 q,float d){return vec2(0);}
float sprig(vec2 p,float a,float sf){a+=sin(T*.55+a*9.)*.045;float c=cos(a),s=sin(a);p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);p.y+=p.x*p.x*.16;float o=1.-smoothstep(.004,.004+sf*.022,abs(p.y));o*=smoothstep(-.05,0.,p.x)*smoothstep(1.15,1.,p.x)*.7;
float k0=floor(p.x/.125);for(float j=-1.;j<2.;j++){float k=clamp(k0+j,0.,8.);for(float g=-1.;g<2.;g+=2.){vec2 l=p-vec2((k+.5)*.125,0.);float b=g*(.85-.04*k);l=vec2(cos(b)*l.x+sin(b)*l.y,-sin(b)*l.x+cos(b)*l.y);l.x-=.085-.004*k;float d=length(l/vec2(.088-.005*k,.030-.0015*k));o=max(o,1.-smoothstep(1.-sf*.5,1.+sf*.7,d));}}return o;}
vec3 scene(vec2 q,float m){float W=R.x/R.y;vec2 w=q;w.x+=w.y*.34;vec2 g=abs(fract(vec2(w.x*1.18+.12,w.y*1.05+.02))-.5);float pane=smoothstep(.5,.462,g.x)*smoothstep(.5,.462,g.y);pane*=smoothstep(-1.05,-.55,q.x+W*.12)*smoothstep(W*.62,W*.2,q.x);
float s=sprig(q-vec2(-W*.5-.05,.98),-.36,.8);s=max(s,sprig(q-vec2(-W*.22,1.16),-.98,1.1)*.9);s=max(s,sprig(q-vec2(W*.5+.02,1.05),3.62,1.3)*.75);s=max(s,sprig(q-vec2(W*.12,1.22),-1.75,1.6)*.6);
float lt=pane*(1.-s*.82);if(m<.5){float a=0.;for(float i=0.;i<16.;i++){float g2=i*2.4,r2=sqrt((i+.5)/16.)*.055;a+=pk(q-vec2(.075,-.015)-vec2(cos(g2),sin(g2))*r2,3.).a;}lt*=1.-a/16.*.55;}vec3 sh=vec3(.735,.80,.715),su=vec3(1.,.985,.90);vec3 c=mix(sh,su,.22+.78*lt);c*=1.-.10*smoothstep(.2,1.1,length(q-vec2(-.2,.6)));return c;}
vec3 front(vec2 q){return vec3(1.,.95,.8)*rim(q,normalize(vec2(-1.,.7)),.014)*.16;}`};
SC.d.c=SC.d.c.replace('vec3 front',RIM+'vec3 front');
/* Секрет: the jar stands on a glass of sparkling wine, gold bubbles rise through it */
SC.w={c:SC.p.c.replace('LT=vec3(.85,1.,.94)','LT=vec3(1.,.80,.70)').replace('vec3 scene(','vec3 sceneP(').replace('vec3 front(','vec3 frontP(')+`
vec3 wn(vec3 c){float l=dot(c,vec3(.25,.55,.25));return vec3(.60,.035,.085)*pow(l,.8)*1.05+vec3(1.,.62,.30)*l*l*1.15+vec3(.018,.002,.007);}
vec3 scene(vec2 q,float m){return wn(sceneP(q,m));}vec3 front(vec2 q){vec3 c=frontP(q);return vec3(1.,.70,.42)*dot(c,vec3(.3,.5,.2));}`};
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};
const vs=sh(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}');
gl.bindVertexArray(gl.createVertexArray());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
/* scenes compile in the background, a wall is drawn once its scene is ready */
const par=gl.getExtension('KHR_parallel_shader_compile');
const prep=k=>{const s=SC[k];if(s.q)return s;const p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,sh(gl.FRAGMENT_SHADER,HEAD+(s.neon?'uniform vec2 G2;uniform sampler2D K2;\n':'')+s.c+TAIL));gl.linkProgram(p);s.q=p;return s};
const prog=k=>{const s=prep(k),p=s.q;if(s.p)return s;if(par&&!gl.getProgramParameter(p,par.COMPLETION_STATUS_KHR))return 0;if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error('fx',k,gl.getProgramInfoLog(p));s.p=p;s.u={};for(const n of['R','T','F','V','H','B','G','P','M','K','Z','A','N','S','G2','K2'])s.u[n]=gl.getUniformLocation(p,n);return s};
const tex=(src,o={})=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const w=o.rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src||new ImageData(1,1));gl.generateMipmap(gl.TEXTURE_2D);return t};
const none=tex(new ImageData(1,1));
const flat=(()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,1,1,0,gl.RED,gl.UNSIGNED_BYTE,new Uint8Array(1));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return t})();
/* a pack: its picture as a texture and the line where it touches the floor, column by column */
const packs=new Map,pack=im=>{if(!im||!im.complete||!im.naturalWidth)return;let p=packs.get(im.currentSrc);if(p)return p;const W=Math.min(im.naturalWidth,640),h=Math.round(W*im.naturalHeight/im.naturalWidth),c=document.createElement('canvas');c.width=W;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,h);let b;try{const d=x.getImageData(0,0,W,h).data,n=128;b=new Float32Array(n).fill(-1);for(let i=0;i<n;i++){const X=Math.min(W-1,Math.round((i+.5)/n*W));for(let y=h-1;y>h*.45;y--)if(d[(y*W+X)*4+3]>150){b[i]=1-y/h;break}}
let l=-1;for(let i=0;i<n;i++)if(b[i]>=0){if(l<0)b.fill(b[i],0,i);l=i}else if(l>=0)b[i]=b[l];const s=b.slice();for(let i=1;i<n-1;i++)b[i]=(s[i-1]+s[i]*2+s[i+1])/4}catch(e){return}
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);const t=tex(c),q=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,q);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,128,1,0,gl.RED,gl.UNSIGNED_BYTE,Uint8Array.from(b,v=>Math.max(0,Math.min(255,v*255))));for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);p={t,q};packs.set(im.currentSrc,p);return p};
const vids={},vid=n=>{let v=vids[n];if(v)return v;const e=document.createElement('video');e.muted=e.loop=e.playsInline=true;e.preload='auto';e.setAttribute('muted','');e.src=base+n+(innerWidth<700?'-m':'')+'.mp4';v=vids[n]={e,t:tex(new ImageData(1,1)),seen:0};const i=new Image;i.onload=()=>{if(!v.seen){gl.bindTexture(gl.TEXTURE_2D,v.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D)}v.ok=1};i.src=base+n+'.webp';return v};
const pics={},pic=n=>{let p=pics[n];if(p)return p;p=pics[n]={t:none};const i=new Image;i.onload=()=>{p.t=tex(i,{rep:1});p.ok=1};i.src=base+n+'.webp';return p};
let neonT;const neon=()=>{if(neonT)return neonT;const c=document.createElement('canvas');c.width=1536;c.height=768;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1536,768);x.textAlign='center';x.textBaseline='middle';x.lineJoin=x.lineCap='round';x.font='700 300px '+(document.body.dataset.neon||'On')+',sans-serif';
[['XZ','#ffd21e'],['X7','#ff2a3a'],['X5','#1f7bff'],['X2','#22e07a'],['X8','#ff7a1a'],['X3','#b9d4ff']].forEach(([w,k],i)=>{const X=256+512*(i%3),Y=205+365*(i/3|0);x.strokeStyle=k;x.shadowColor=k;x.shadowBlur=26;x.lineWidth=15;x.strokeText(w,X,Y);x.shadowBlur=0;x.strokeStyle='rgba(255,255,255,.88)';x.lineWidth=5;x.strokeText(w,X,Y)});return neonT=tex(c)};
/* walls */
const W=[...document.querySelectorAll('.n-w[data-k]')].filter(w=>SC[w.dataset.k]).map(w=>{const c=document.createElement('canvas'),f=document.createElement('canvas');c.className='fxs';f.className='fxf';w.append(c);const s=w.closest('[data-half]')||w.closest('section')||w.parentNode;return{w,c,f,x:c.getContext('2d',{alpha:false}),y:f.getContext('2d',{alpha:false}),s,k:w.dataset.k,hero:!!w.closest('.n-hw'),i:[...w.parentNode.children].indexOf(w),n:0,pt:[9,9,0]}});
W.forEach(w=>{const host=w.hero?w.s:w.w.parentNode;w.host=host;host.append(w.f);host.addEventListener('pointermove',e=>{const r=w.w.getBoundingClientRect();w.pt=[(e.clientX-r.left-r.width/2)/r.height,1-(e.clientY-r.top)/r.height,1]},{passive:true})});
const io=new IntersectionObserver(E=>E.forEach(e=>{const w=W.find(x=>x.w===e.target);w.v=e.isIntersecting;if(w.v)go()}),{rootMargin:'80px'});W.forEach(w=>io.observe(w.w));
const img=w=>w.hero?w.s.querySelectorAll('.n-sl')[w.i]?.querySelector('img'):w.s.querySelector('[data-fx]')||w.s.querySelector('.pk img,img');
let q=innerWidth<700?.8:1,ms=16,last=0,on=0,t0=performance.now()-4000;
const fit=m=>{const r=m.getBoundingClientRect(),a=m.naturalWidth/m.naturalHeight||1;if(getComputedStyle(m).objectFit!=='contain'||Math.abs(r.width/r.height-a)<.02)return r;const W=Math.min(r.width,r.height*a),H=W/a,l=r.left+(r.width-W)/2,b=getComputedStyle(m).objectPosition.endsWith('100%')?r.bottom:r.bottom-(r.height-H)/2;return{left:l,width:W,height:H,bottom:b}};
const draw=(w,t)=>{const r=w.w.getBoundingClientRect();if(r.width<10||r.height<10)return;const s=prog(w.k);if(!s)return;const v1=w.w.dataset.v==='1'||!!s.solo,im=v1?null:img(w),pr=pack(im),ir=im?fit(im):null,wide=r.width/r.height;
const cap=s.neon||s.vid==='sun'?1280:960,k=Math.min(1,cap/Math.max(r.width,r.height))*q*(devicePixelRatio>1&&r.width<700?1.4:1),cw=Math.round(r.width*k)&~1,ch=Math.round(r.height*k)&~1;
if(gc.width<cw)gc.width=cw;if(gc.height<ch)gc.height=ch;
const P=ir&&pr?[(ir.left+ir.width/2-r.left-r.width/2)/r.height,(r.bottom-ir.bottom)/r.height,ir.width/r.height,ir.height/r.height]:v1?[0,-.2,.0001,1.2]:[wide>1.05?.2*wide:0,.3,.0001,.42];
let vd=none;if(s.vid){const v=vid(s.vid);vd=v.t;if(!still&&v.e.paused)v.e.play().catch(()=>{});if(v.e.readyState>2&&v.e.currentTime!==v.ct){v.ct=v.e.currentTime;v.seen=1;gl.bindTexture(gl.TEXTURE_2D,vd);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v.e);gl.generateMipmap(gl.TEXTURE_2D)}}
gl.useProgram(s.p);const u=s.u,bind=(n,l,x)=>{if(l){gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(l,n)}};bind(0,u.K,pr?pr.t:none);bind(1,u.Z,vd);bind(2,u.A,(s.tex||w.w.dataset.tex)?pic(s.tex||(innerWidth<700?w.w.dataset.tex.replace(/-\d+$/,'-1200'):w.w.dataset.tex)).t:none);bind(3,u.N,pr?pr.q:flat);if(s.neon){bind(4,u.K2,neon());const g=wide>1.05?Math.min(1.25,wide*.62):Math.min(1.1,wide*.98);gl.uniform2f(u.G2,g,g*.5)}gl.activeTexture(gl.TEXTURE0);
gl.uniform1f(u.T,t);gl.uniform1f(u.V,+(w.w.dataset.v||0));gl.uniform1f(u.H,.13);gl.uniform1f(u.G,w.w.dataset.open?0:1);gl.uniform1f(u.B,w.w.dataset.b!==undefined?+w.w.dataset.b:wide>1.05?(P[0]>0?-1:1):0);gl.uniform4f(u.P,...P);gl.uniform3f(u.M,...w.pt);gl.uniform2f(u.S,wide>1.05?(P[0]>0?-.12:.12):0,0);w.pt[2]*=.985;
const pass=(f,c,x)=>{if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}gl.viewport(0,0,cw,ch);gl.uniform2f(u.R,cw,ch);gl.uniform1f(u.F,f);gl.drawArrays(gl.TRIANGLES,0,3);x.drawImage(gc,0,gc.height-ch,cw,ch,0,0,cw,ch)};
pass(0,w.c,w.x);if(pr){const h=w.host.getBoundingClientRect(),b=[r.left-h.left,r.top-h.top,r.width,r.height].map(v=>v.toFixed(1)+'px').join();if(b!==w.b){w.b=b;[w.f.style.left,w.f.style.top,w.f.style.width,w.f.style.height]=b.split(',')}pass(1,w.f,w.y)}if(!w.n++){w.w.classList.add('lit')}};
const tick=t=>{on=0;const L=W.filter(w=>w.v&&(!w.hero||w.w.classList.contains('now')));if(!L.length||document.hidden){Object.values(vids).forEach(v=>v.e.pause());return}
W.forEach(w=>{if(w.hero)w.f.style.opacity=w.w.classList.contains('now')?1:0});
if(t-last>=30){const d=t-last;if(d<200){ms+=(d-ms)*.06;if(ms>52&&q>.45){q*=.85;ms=33}}last=t;for(const w of L)draw(w,(t-t0)/1000)}
if(!still||L.some(w=>w.n<40))go()};
const go=()=>{if(!on){on=1;requestAnimationFrame(tick)}};
document.addEventListener('visibilitychange',go);addEventListener('resize',go);
window.__fx={W,draw,go};go();
{const K=[...new Set(W.map(w=>w.k))],idle=window.requestIdleCallback||(f=>setTimeout(f,120)),nx=()=>{const k=K.shift();if(!k){if(W.some(w=>SC[w.k].neon)&&document.fonts)document.fonts.ready.then(()=>idle(()=>neon()));return}prep(k);idle(nx)};addEventListener('load',()=>setTimeout(()=>idle(nx),400))}
})();
