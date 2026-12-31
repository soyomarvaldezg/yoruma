/* @meowsora/bloub-core 3.0.1 (MIT) — classic bundle for yoruma; sources, LICENSE and PATCHES.md live in js/bloub/. */
var Bloub=(()=>{var to=Object.defineProperty;var hi=Object.getOwnPropertyDescriptor;var mi=Object.getOwnPropertyNames;var Ai=Object.prototype.hasOwnProperty;var k=(t,e,o)=>()=>{if(o)throw o[0];try{return t&&(e=t(t=0)),e}catch(n){throw o=[n],n}};var re=(t,e)=>{for(var o in e)to(t,o,{get:e[o],enumerable:!0})},Ti=(t,e,o,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of mi(e))!Ai.call(t,r)&&r!==o&&to(t,r,{get:()=>e[r],enumerable:!(n=hi(e,r))||n.enumerable});return t};var Ci=t=>Ti(to({},"__esModule",{value:!0}),t);var ie,Pt,Ot,Y,U,nt,Ct,z=k(()=>{ie=[.74,.68],Pt=2,Ot=.3,Y=Math.PI*2,U=512,nt=80,Ct=1.5});function V(t,e=0,o=1){return Math.min(Math.max(t,e),o)}function L(t,e,o){return t+(e-t)*o}function ce(t,e,o){return 1/(1+(t/e)**o)}function hn(t,e=1){return(t%e+e)%e}function Dt(t,e,o){return V((t-e)/(o-e))}function F(t,e,o){let n=Dt(t,e,o),r=Math.min(n,1-n),s=r**3*(10+r*(6*r-15));return n<=.5?s:1-s}function pt(t,e,o,n,r){return F(t,e,o)*(1-F(t,n,r))}function Z(t){return t*Math.PI/180}var B=k(()=>{});function kn(t,e,o,n){let r=t.createShader(o);if(!r)throw new Error("Unable to allocate a shader");try{if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(r)??"Shader compilation failed");t.attachShader(e,r)}finally{t.deleteShader(r)}}function Yi(t,e,o){let n=t.createProgram();if(!n)throw new Error("Unable to allocate a shader program");try{if(kn(t,n,t.VERTEX_SHADER,e),kn(t,n,t.FRAGMENT_SHADER,o),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(n)??"Shader linking failed")}catch(r){throw t.deleteProgram(n),r}return n}function it(t,e,o){let n=Yi(t,e,o),r=new Map;function s(f){let i=r.get(f);return i===void 0&&(i=t.getUniformLocation(n,f),r.set(f,i)),i}function a(f,...i){let c=s(f),[d=0,u=0,E=0,p=0]=i;switch(i.length){case 1:t.uniform1f(c,d);break;case 2:t.uniform2f(c,d,u);break;case 3:t.uniform3f(c,d,u,E);break;default:t.uniform4f(c,d,u,E,p)}}function l(f,i,c){let d=s(`${f}[0]`);c===2?t.uniform2fv(d,i):t.uniform4fv(d,i)}return{use:()=>t.useProgram(n),set:a,setInt:(f,i)=>t.uniform1i(s(f),i),setArray:l,dispose:()=>t.deleteProgram(n)}}var _t=k(()=>{});var ct,It=k(()=>{ct=`#version 300 es

uniform vec4 model, view;
uniform vec4 bounds;
out vec2 p;

vec4 project(vec2 p) {
  vec2 world = mat2(model.xy, model.zw) * p + view.xy;

  return vec4(world * view.zw, 0.0, 1.0);
}

void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  p = bounds.xy + corner * bounds.zw;
  gl_Position = project(p);
}
`});var po,me,at,Ae,St,kt,Te,xt,Ut,Ce,vt=k(()=>{po=[2,4,4],me=po.reduce((t,e)=>t+e,0),at=52,Ae=1.34,St=1.6,kt=.23,Te=1.36,xt=255,Ut=128,Ce=xt-Ut});function mo({stiffness:t,damping:e},o){let n=e/2,r=Math.sqrt(t-n*n),s=Math.exp(-n*o),a=s*Math.cos(r*o),l=s*Math.sin(r*o)/r;return{xx:a+n*l,xv:l,vx:-t*l,vv:a-n*l}}function Eo(t){return V(Math.round(t*Ce)+Ut,0,xt)}function mc({state:t,field:e},o,n,r,s,a,l){let f=mo(Zi,o),i=mo($i,o),c=s*s+a*a,d=Math.sqrt(c),u=Math.min(1,d/(Vn+o*nc)),E=lc*u/Math.sqrt(Vn**2+c),p=rc*o/(1+sc*d);for(let h=0;h<ho;h++){let A=(h%at+.5)*Kn-St-n,T=(Math.floor(h/at)+.5)*Kn-St-r,m=h*jn,C=t[m+3],I=t[m+4],N=t[m+5];if(c>0){let _=V(-(A*s+T*a)/c),S=A+_*s,D=T+_*a,H=S*S+D*D;if(H<ic){let b=Math.exp(-H*cc)*p;C+=(s*E+S*u*Xn)*b,I+=(a*E+D*u*Xn)*b,N+=fc*b*u}}let v=l>0?l*Math.exp(-(A*A+T*T)*ac):0,g=Yn*A*v,x=Yn*T*v,R=t[m]-g,y=t[m+1]-x,w=t[m+2]-v,M=V(g+R*f.xx+C*f.xv,-_e,_e),O=V(x+y*f.xx+I*f.xv,-_e,_e),X=v+w*i.xx+N*i.xv;t[m]=M,t[m+1]=O,t[m+2]=X,t[m+3]=V(R*f.vx+C*f.vv,-Ie,Ie),t[m+4]=V(y*f.vx+I*f.vv,-Ie,Ie),t[m+5]=w*i.vx+N*i.vv;let W=h*4;e[W]=Eo(M/kt),e[W+1]=Eo(O/kt),e[W+2]=Eo(X/Te),e[W+3]=Math.round(xt*V(Math.sqrt(M*M+O*O)*uc))}}function Ac(){let t,e=null,o,n=-1/0,r=-1/0,s=0,a=0,l=0,f=0,i=yt;function c(u,E){let p=u.x+u.roll*dc,h=u.y,A=i.drift[0]+(s-p),T=i.drift[1]+(a-h);if(s=p,a=h,!E||!(A||T||l||f))return yt.drift;let m=mo(qn,E),C=V(A*m.xx+l*m.xv,-Se,Se),I=V(T*m.xx+f*m.xv,-Se,Se);return l=A*m.vx+l*m.vv,f=T*m.vx+f*m.vv,Math.abs(C)+Math.abs(I)+(Math.abs(l)+Math.abs(f))/qn.damping<pc?(l=0,f=0,yt.drift):[C,I]}function d(u,E){if(u.still)return e=null,i;if(u.clock===o)return i;let p=o===void 0?Ec:Math.min(u.clock-o,hc),h=c(E,o===void 0?0:p);o=u.clock;let A=u.contact,T=A?.x??0,m=A?.y??0,C=A&&e?T-e.x:0,I=A&&e?m-e.y:0,N=C*C+I*I,v=N>Qi&&N<Ji;A?.pressed&&(r=o),e=A;let g=A?Math.max(0,1-(o-r)*oc):0;return o-n>=tc&&(t=void 0),(g||v)&&(n=o,t??(t={state:new Float32Array(ho*jn),field:new Uint8Array(ho*4)})),t&&mc(t,v?Math.min(p,ec):p,T,m,v?C:0,v?I:0,g),i=t||h!==yt.drift?{field:t?.field??null,drift:h}:yt,i}return d}function Zn(){let t=new WeakMap;return(e,o)=>{let{owner:n,settings:r}=e;if(r.type!=="plush")throw new Error("Expected plush settings");if(!r.brush)return t.delete(n),yt;let s=t.get(n);return s||(s=Ac(),t.set(n,s)),s(e,o)}}var Zi,$i,qn,_e,Ie,Qi,Ji,tc,ec,oc,Vn,nc,rc,sc,ic,cc,ac,lc,fc,Xn,uc,Yn,dc,Se,pc,Ec,hc,jn,Kn,ho,yt,$n=k(()=>{B();vt();Zi={stiffness:156,damping:17.5},$i={stiffness:545,damping:26},qn={stiffness:205,damping:14},_e=.21,Ie=2.9,Qi=1e-7,Ji=1.15,tc=1.2,ec=.055,oc=7,Vn=.001,nc=4.4,rc=49,sc=1.88,ic=.27,cc=23,ac=10.8,lc=1.25,fc=.9,Xn=6.4,uc=5.6,Yn=.63,dc=.8,Se=.38,pc=1e-4,Ec=1/60,hc=2,jn=6,Kn=2*St/at,ho=at*at,yt={field:null,drift:[0,0]}});function xc(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function xe(t,e){let o=Tc[e],n=e==="guard",r=xc(o.seed),s=new Float32Array(t*me),{sin:a,cos:l,sqrt:f}=Math,i=0;for(let c=0;c<t;c++){let d=n?(c+.5)*Sc%1:(c+r())/t,u=d*(n?.235+.765*d:.46+.54*d),E=f(u),p=f(1-u),h=1-r(),A=h*Y,T=l(A)*p,m=a(A)*p,C=T+.063*a(3*T-4*m)+.019*l(15*m+6*T),I=-m+.054*l(5*T+m)+.018*a(11*T-12*m),N=.52*a(9*C-6*I)+.33*l(14*I+5*C)+.18*a(22*C+17*I),v=.62*l(32*C-15*I+3*N)+.38*a(51*I+23*C+2*N),g=a(83*C+17*I+4*v)*l(61*I-39*C)+.43*l(133*C+94*I),x=.74*v+.26*g,R=tr.flow*N+tr.tuft*x,y=er.flow*N+er.tuft*x,w=T*(.46+.54*p)+(.24+.48*N)*E,M=m*p*p+(1.22+.18*l(3*T))*E,O=n&&r()<Qn.chance,X=O?Qn:o,W=O?Jn.stray:Jn.regular,_=Math.atan2(M,w)-R-(r()-.5)*W,S=Ao.tuft*x+Ao.flow*N+(r()-.5)*Ao.variation,H=(.068+.088*r()+.047*r())*(.766+.294*p*p)*(1+y)*X.length,b=(.00119+.00248*r())*X.width,P=zt.flow*N+zt.locks*v+zt.wisps*g+zt.loft*y+zt.variation*(r()-.5),q=r(),K=r();s[i++]=T,s[i++]=m,s[i++]=H*l(_),s[i++]=H*a(_),s[i++]=S,s[i++]=q,s[i++]=Cc+_c*P+Ic*K**7,s[i++]=b,s[i++]=K,s[i++]=h}return s}var Tc,Qn,Cc,_c,Ic,Jn,tr,er,Ao,zt,Sc,or=k(()=>{z();vt();Tc={underfur:{seed:562,length:.455,width:1.38},pile:{seed:8955,length:.93,width:1},guard:{seed:17348,length:1.11,width:.76}},Qn={chance:.035,length:1.34,width:.47},Cc=.427,_c=.49,Ic=.096,Jn={regular:.55,stray:1.28},tr={flow:.245,tuft:.14},er={flow:.05,tuft:.11},Ao={tuft:.058,flow:.049,variation:.16},zt={flow:.05,locks:.055,wisps:.024,loft:.38,variation:.333},Sc=(Math.sqrt(5)-1)/2});function ve(t){let e=[];function o(){t.useProgram(null);for(let i of e.splice(0))i()}function n(i,c){if(!i)throw new Error("WebGL could not allocate a plush resource");return e.push(()=>c(i)),i}function r(i,c){return n(it(t,i,c),d=>d.dispose())}function s(i,c,d,u=!1){let E=n(t.createTexture(),h=>t.deleteTexture(h));t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,E);let p=d===t.RGBA32F?t.NEAREST:t.LINEAR;return t.texStorage2D(t.TEXTURE_2D,u?1+Math.floor(Math.log2(i)):1,d,i,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,u?t.LINEAR_MIPMAP_LINEAR:p),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,p),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),E}function a(){return n(t.createBuffer(),i=>t.deleteBuffer(i))}function l(){return n(t.createVertexArray(),i=>t.deleteVertexArray(i))}function f(){return n(t.createFramebuffer(),i=>t.deleteFramebuffer(i))}return{program:r,texture:s,buffer:a,array:l,target:f,dispose:o}}var To=k(()=>{_t()});var Co,Q,ye,nr,dt=k(()=>{z();vt();Co=`
const vec2 LIGHT = vec2(-.55919, -.82904);
`,Q=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
const float TAU = ${Y};
const float BORDER = ${Ae};
${Co}
float sat(float x) { return clamp(x, 0., 1.); }
`,ye=`
const float MIN_RADIUS = 1e-5;
const float FIELD_EXTENT = ${St};
const float COMB_RANGE = ${kt};
const float DENT_RANGE = ${Te};
const float BYTE_MAX = ${xt}.;
const float FIELD_ZERO = ${Ut}.;
const float FIELD_SPAN = ${Ce}.;
uniform vec2 uScreen;
uniform vec4 uScene;
uniform vec2 uTurn;
uniform float uPixel;
uniform sampler2D uProfile;
uniform sampler2D uField;
uniform bool uContact;

mat2 rotation() {
  return mat2(uTurn.x, uTurn.y, -uTurn.y, uTurn.x);
}

vec2 world(vec2 p) {
  return uScene.xy + rotation() * (p * uScene.zw);
}

vec4 deformation(vec2 p) {
  if (!uContact) return vec4(0.);
  vec4 stamp = textureLod(uField, p / (2. * FIELD_EXTENT) + .5, 0.);
  return vec4((stamp.xyz * BYTE_MAX - FIELD_ZERO) * vec3(COMB_RANGE, COMB_RANGE, DENT_RANGE) / FIELD_SPAN, stamp.w);
}

vec4 profileAt(float turn) {
  int n = textureSize(uProfile, 0).x;
  float index = fract(turn) * float(n);
  int i = int(index);
  vec4 a = texelFetch(uProfile, ivec2(i & (n - 1), 0), 0);
  vec4 b = texelFetch(uProfile, ivec2((i + 1) & (n - 1), 0), 0);
  vec4 profile = mix(a, b, fract(index));
  profile.xz = max(vec2(MIN_RADIUS), profile.xz);
  return profile;
}
`,nr=`
const float NAP_COVERAGE = .25;
const float NAP_BIAS = -1.03;
const vec2 PIXEL_RANGE = vec2(.045, .22);
const float PILE_RADIUS = 1.055;
const float EDGE_AA = .81;
const float MIN_ALPHA = .001;
uniform sampler2D uCoat;

vec4 coatAt(vec2 disk, float pixel, float compact) {
  vec4 texel = texture(uCoat, .5 + disk / (2. * BORDER), NAP_BIAS * compact);
  float r = length(disk);
  float aa = max(pixel, length(vec2(dFdx(r), dFdy(r)))) * EDGE_AA;
  float coverage = 1. - smoothstep(-aa, aa, r - PILE_RADIUS);
  float alpha = r < BORDER ? texel.a : 0.;
  float blend = mix(compact * NAP_COVERAGE, 1., smoothstep(PIXEL_RANGE.x, PIXEL_RANGE.y, pixel));
  return vec4(texel.rgb / max(texel.a, MIN_ALPHA), mix(alpha, coverage, blend));
}
`});var rr,sr=k(()=>{dt();rr=Q+`
const float BACKING_HEIGHT = .485;
const float EDGE_INSET = .07;
const float EDGE_OUTSET = .012;
in vec2 vPoint;
out vec4 frag;
void main() {
  float alpha = 1.-smoothstep(-EDGE_INSET, EDGE_OUTSET, length(vPoint*BORDER)-1.);
  frag = vec4(.5,.5,BACKING_HEIGHT,1.)*alpha;
}
`});var ir,cr=k(()=>{dt();ir=Q+`
in vec4 vColor;
in float vEdge;
out vec4 frag;
void main() {
  float a = vColor.a * (1. - smoothstep(.48, 1.04, abs(vEdge)));
  frag = vec4(vColor.rgb * a, a);
}
`});var Re,_o=k(()=>{Re=`
layout(location = 0) in vec2 aRoot;
layout(location = 1) in vec4 aGuide;
layout(location = 2) in vec4 aTraits;
const float WAVE_FREQUENCY = 8.5;
const vec2 WAVE_AMPLITUDE = vec2(.024, .013);
const float TIP_FREQUENCY = 1.69;
const float BEND_LIMIT = .365;
const float TIP_TAPER = .84;
const float LOFT_GAIN = .165;
const float LOFT_WAVE = .025;
const float LOFT_FREQUENCY = 11.;
const float MIN_LENGTH = 1e-7;
uniform vec3 uGroom;
out float vEdge;
out vec4 vColor;

float section() {
  vEdge = (gl_VertexID & 1) == 0 ? -1. : 1.;
  return float(gl_VertexID >> 1) * uGroom.y;
}

float strand(float t, vec2 dir, float curvature, out vec2 path, out vec2 tangent) {
  vec2 across = vec2(dir.y, -dir.x) * curvature;
  float phase = aGuide.w * TAU;
  float phi = t * WAVE_FREQUENCY + phase;
  float arch = .5 * TAU * t;
  float tip = phi * TIP_FREQUENCY;
  float bend = aGuide.z * sin(arch) + WAVE_AMPLITUDE.x * (sin(phi) - sin(phase))
               + WAVE_AMPLITUDE.y * t * sin(tip);
  float turn = aGuide.z * .5 * TAU * cos(arch) + WAVE_AMPLITUDE.x * WAVE_FREQUENCY * cos(phi)
               + WAVE_AMPLITUDE.y * (sin(tip) + t * WAVE_FREQUENCY * TIP_FREQUENCY * cos(tip));
  float limit = 1. / (1. + abs(bend) / BEND_LIMIT);
  tangent = dir + across * turn * limit * limit;
  path = dir * t + across * bend * limit;
  return aTraits.x + LOFT_GAIN * t + LOFT_WAVE * sin(phase + t * LOFT_FREQUENCY);
}

float extrude(inout vec2 p, inout vec2 tangent, float t, float pixel) {
  tangent /= max(MIN_LENGTH, length(tangent));
  float width = aTraits.y * uGroom.x * (1. - TIP_TAPER * t * t);
  float span = max(width, pixel);
  p += vec2(-tangent.y, tangent.x) * span * vEdge;
  return width / span;
}

vec2 axis(vec2 n) {
  return vec2(n.x * n.x - n.y * n.y, 2. * n.x * n.y);
}
`});var ar,lr=k(()=>{dt();_o();ar=Q+Re+`
const vec2 OPACITY = vec2(.92, .29);
uniform float uTexel;
void main() {
  float t = section();
  vec2 p, tangent;
  float loft = strand(t, aGuide.xy, 1., p, tangent);
  float coverage = extrude(p, tangent, t, uTexel);
  vColor = vec4(axis(tangent) * .5 + .5, sat(loft), (OPACITY.x - OPACITY.y * t * t) * coverage);
  gl_Position = vec4((aRoot + p) / BORDER, 0., 1.);
}
`});var Le,Io=k(()=>{dt();Le=Q+`
out vec2 vPoint;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vPoint = p * 2. - 1.;
  gl_Position = vec4(vPoint, 0., 1.);
}
`});function hr(t,e,o){let n=o.texture(Bt,Bt,t.RGBA8,!0),r=o.array(),s=o.buffer();function a(d,u,E,p){t.bindVertexArray(r),d.set("uGroom",p,1/E,u),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,2*(E+1),Math.ceil(u))}t.bindVertexArray(r),t.bindBuffer(t.ARRAY_BUFFER,s);let l=Float32Array.BYTES_PER_ELEMENT,f=0;for(let[d,u]of po.entries())t.enableVertexAttribArray(d),t.vertexAttribPointer(d,u,t.FLOAT,!1,me*l,f),f+=u*l,t.vertexAttribDivisor(d,1);let i=ve(t);try{let d=i.program(Le,rr),u=i.program(ar,ir);if(e.bind(),t.bindFramebuffer(t.FRAMEBUFFER,i.target()),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Incomplete plush framebuffer");t.viewport(0,0,Bt,Bt),t.clear(t.COLOR_BUFFER_BIT),d.use(),t.drawArrays(t.TRIANGLES,0,3),u.use(),u.set("uTexel",2*Ae/Bt),t.bufferData(t.ARRAY_BUFFER,xe(fr,"underfur"),t.STATIC_DRAW),a(u,fr,pr,Er),t.bufferData(t.ARRAY_BUFFER,xe(ur,"pile"),t.STATIC_DRAW),a(u,ur,pr,Er),t.bindFramebuffer(t.FRAMEBUFFER,null),t.generateMipmap(t.TEXTURE_2D),t.bufferData(t.ARRAY_BUFFER,xe(dr,"guard"),t.STATIC_DRAW)}finally{t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.bindBuffer(t.ARRAY_BUFFER,null),e.bind(),i.dispose()}function c(d,u,E){if(u<=xo)return;let h=V(u/Rc)**L(Lc,1,E),A=dr*h*F(u,xo,2*xo),T=Nc*3.05/(gc*u),m=(yc**So+T**So)**(1/So);a(d,A,vc,m)}return{texture:n,drawGuards:c}}var Bt,fr,ur,dr,pr,vc,Er,yc,Rc,Lc,Nc,So,gc,xo,mr=k(()=>{z();B();vt();or();To();sr();cr();lr();Io();Bt=832,fr=9664,ur=20536,dr=10800,pr=5,vc=8,Er=1.59,yc=1.1,Rc=880,Lc=1.36,Nc=.45,So=4,gc=.00185,xo=18});function Vt(t){return(t+U)%U}function vo(t,e){let o=0;for(let n=-Wt;n<=Wt;n++)o+=t[Vt(n)];for(let n=0;n<U;n++)e[n]=o/bc,o+=t[Vt(n+Wt+1)]-t[Vt(n-Wt)]}function Dc(t,e,o){for(let n=0;n<U;n++){let r=e[n],s=e[Vt(n-1)],a=e[Vt(n+1)],l=(a-s)/(2*qt),f=(a+s-2*r)/(qt*qt),i=r*r+l*l,c=Math.max(0,r*f-i-l*l);o[4*n]=t[n],o[4*n+1]=l,o[4*n+2]=r,o[4*n+3]=c>0?c/(c+wc*i*Math.sqrt(i)):0}}function Ar(t){let e=new Float32Array(U*4),o=new Float64Array(U),n=new Float64Array(U),r;return function(a,l){r!==a&&(vo(a,o),vo(o,n),vo(n,o),Dc(a,o,e),t.texSubImage2D(t.TEXTURE_2D,0,0,0,U,1,t.RGBA,t.FLOAT,e),r=a);let f=Math.sin(l.roll)*l.scaleX,i=Math.cos(l.roll)*l.scaleY,c=0;for(let d=0;d<U;d++)c=Math.max(c,a[d]*(Pc[d]*f+Oc[d]*i));return c}}var qt,Wt,bc,wc,Pc,Oc,Tr=k(()=>{z();qt=Y/U,Wt=10,bc=2*Wt+1,wc=4,Pc=Float32Array.from({length:U},(t,e)=>Math.cos(e*qt)),Oc=Float32Array.from({length:U},(t,e)=>Math.sin(e*qt))});var Ne,yo=k(()=>{Ne=`
const vec3 KEY = normalize(vec3(LIGHT, 1.12));
const float WRAP = .48;
const float MID_LIGHT = .639;
const float MID_HEIGHT = .525;
const vec2 BODY_CONTRAST = vec2(1.185, .896);
const vec2 SHEEN = vec2(.073, .039);

const vec3 LUMA = vec3(.2126, .7152, .0722);
const vec2 DARK_RANGE = vec2(-.06, .42);
const float LIGHT_GAIN = .37;
const float MIN_LIGHT_GAIN = .24;
const float HIGHLIGHT_RANGE = .46;
const float TONE_RESERVE = .06;
const float SHOULDER = .12;
const float SPREAD_START = .6;
const float CONTRAST_GAIN = .30;
const float SHADOW_START = .87;
const vec2 SHADOW_CHROMA = vec2(1.7, .8);
const float RECOVERY_BASE = .4;
const float RECOVERY_GAIN = 3.;
const float RECOVERY_LIMIT = .95;
const float CUBIC_WEIGHT = .7;
const float EPSILON = 1e-6;
uniform vec3 uColor;
uniform float uTime;
uniform vec2 uDrift;
uniform float uCompact;
const vec3 HALF_VECTOR = normalize(KEY + vec3(0., 0., 1.));
const vec3 FILL = normalize(vec3(-LIGHT, -.16));
const float GLOSS_POWER = 12.;
const float RIM_POWER = 2.4;
const float RIM_BASE = .44;
const vec2 FIBER_CONTRAST = vec2(1.78, 1.6);
const vec2 RIM_LIGHT = vec2(.44, .32);
const float COMB_SHADE = .025;
const float DENT_SHADE = .09;
const float DENT_SCATTER = .24;
const float RIM_SOFTNESS = .09;
const float CROWN_HEIGHT = 1.26;
const vec2 OCCLUSION = vec2(.209, .125);
const float DRIFT_GAIN = .095;
const vec2 WIND = vec2(.004, .003);
const vec3 WIND_RATE = vec3(2.3, 1.7, 2.1);
const vec3 WIND_PHASE = vec3(-4., -8., 9.);

float wrappedLight(vec3 normal) {
  return sat((dot(normal, KEY) + WRAP) / (1. + WRAP));
}

float rollOff(float delta, float span) {
  return delta * span * inversesqrt(max(EPSILON, span * span + delta * delta));
}

float fiberTone(float luma, float white, float light, float detail) {
  float center = max(TONE_RESERVE, luma - TONE_RESERVE * white * white * white * white);
  float gain = max(MIN_LIGHT_GAIN, LIGHT_GAIN * smoothstep(DARK_RANGE.x, DARK_RANGE.y, luma));
  float span = light > 0. ? HIGHLIGHT_RANGE * (1. - center) : center;
  float tone = center + rollOff(gain * light, span) + gain * detail;
  float mid = clamp(tone, SHOULDER, 1. - SHOULDER);
  return mid + rollOff(tone - mid, SHOULDER);
}

vec3 dyeFiber(vec3 color, float light, float detail) {
  float luma = dot(color, LUMA);
  float low = min(min(color.r, color.g), color.b);
  float high = max(max(color.r, color.g), color.b);
  float weight = smoothstep(SPREAD_START, 1., high - low);
  float contrast = 1. + CONTRAST_GAIN * weight;
  float tone = fiberTone(luma, low, light * contrast, detail * contrast);

  float shadow = max(0., luma - tone) * smoothstep(SHADOW_START, 1., high);
  float chroma = 1. + mix(SHADOW_CHROMA.x, SHADOW_CHROMA.y, weight) * shadow;
  float limit = min(tone / max(luma - low, EPSILON), (1. - tone) / max(high - luma, EPSILON));
  vec3 rgb = tone + (color - luma) * min(chroma, limit);

  float room = dot(LUMA, color * (1. - color));
  float recovery = weight * min(RECOVERY_LIMIT, RECOVERY_BASE + RECOVERY_GAIN * room);
  vec3 axis = clamp(2. * color - luma - .5 * (high + low), -1., 1.);
  vec3 bend = mix(axis, axis * axis * axis, CUBIC_WEIGHT);
  return rgb + recovery * bend * rgb * (1. - rgb);
}

vec2 shift(vec2 p) {
  vec3 phase = uTime * WIND_RATE + p.yyx * WIND_PHASE;
  float r = min(1., dot(p, p));
  vec2 wind = vec2(WIND.x * sin(phase.x) + WIND.y * sin(phase.y),
                   -WIND.x * cos(phase.z));
  return (wind + uDrift * DRIFT_GAIN) * r;
}

float optical(vec2 weights) {
  return mix(weights.x, weights.y, uCompact);
}

vec4 volume(vec2 p, vec4 profile) {
  float radius = profile.z;
  float r2 = dot(p, p);
  float q = sat(r2 / (radius * radius));
  float d = mix(1., radius * radius, q);
  vec2 slope = p + vec2(p.y, -p.x) * (q * profile.y / radius);
  float z = sqrt((1. - q) * d * d * d + RIM_SOFTNESS * r2);
  return vec4(normalize(vec3(CROWN_HEIGHT * slope, z)), profile.w * q * (2. - q));
}

vec3 lit(vec4 surface, vec2 tangent, float height, float thin, vec2 touch) {
  mat2 turn = rotation();
  vec2 slope = surface.xy * (sqrt(uScene.z * uScene.w) / uScene.zw);
  vec3 normal = normalize(vec3(turn * slope, surface.z));
  float broad = wrappedLight(normal) - MID_LIGHT;
  float rim = pow(sat(1. - normal.z), RIM_POWER);
  float back = sat(dot(normal, FILL));
  float nh = dot(HALF_VECTOR, normal);
  vec2 h = transpose(turn) * (HALF_VECTOR.xy - normal.xy * ((nh + HALF_VECTOR.z) / (1. + normal.z)));
  vec2 angle = vec2(h.x * h.x - h.y * h.y, 2. * h.x * h.y);
  float parallel2 = .5 * (dot(h, h) + dot(tangent, angle));
  float glint = pow(sat(1. - parallel2), GLOSS_POWER) * sat(nh) * sat(nh);

  float relief = (height - MID_HEIGHT) * (1. - DENT_SCATTER * touch.x);
  float shade = optical(OCCLUSION) * surface.w + DENT_SHADE * touch.x + COMB_SHADE * touch.y;
  float scatter = mix(RIM_BASE, 1., back) * (rim + thin * (1. - uCompact));
  float light = broad * optical(BODY_CONTRAST) - shade;
  light += glint * optical(SHEEN) + scatter * optical(RIM_LIGHT);
  return dyeFiber(uColor, light, relief * optical(FIBER_CONTRAST));
}
`});var Cr,_r=k(()=>{dt();yo();Cr=Q+ye+nr+Ne+`
const float PRESS_LIGHT = .115;
const float DARK_PRESS_LIMIT = .26;
const float PRESS_SHEEN = .21;
const vec2 PRESS_SLOPE = vec2(.035, .4);
const vec2 PRESS_LOFT = vec2(.4, .61);
const float DENT_STEP = .065;
const float DENT_SLOPE = 1.11;
const float DENT_PRESS = .049;
const float COMB_TILT = .23;
const float COMB_GAIN = .48;
const float MIN_LOFT_RADIUS = .0284;
const float TUFT_GAIN = .18;
const float TUFT_SLOPE = .50;
const float LIGHT_REACH = .044;
const float CAVITY_SHADE = .34;
const vec3 SHADOW_TINT = vec3(.135, .081, .065);
const vec3 CONTACT = vec3(5.4, 140., .188);
const vec3 AMBIENT = vec3(2.15, 45., .119);
uniform vec4 uShadow;
in vec2 vPoint;
out vec4 frag;

vec4 ground(vec2 screen) {
  if (uShadow.w <= 0.) return vec4(0.);
  vec2 q = (screen - uShadow.xy) / uShadow.z;
  float contact = CONTACT.z * exp(-dot(q * q, CONTACT.xy));
  float ambient = AMBIENT.z * exp(-dot(q * q, AMBIENT.xy));
  return vec4(SHADOW_TINT, 1.) * ((ambient + contact) * uShadow.w);
}

vec2 relief(vec2 disk, float height) {
  vec2 uv = .5 + disk / (2. * BORDER);
  float texels = float(textureSize(uCoat, 0).x) / (2. * BORDER);
  float lod = log2(max(uPixel, MIN_LOFT_RADIUS) * texels);
  vec2 offset = transpose(rotation()) * LIGHT * (LIGHT_REACH / (2. * BORDER));
  vec4 local = textureLod(uCoat, uv, lod);
  vec4 ahead = textureLod(uCoat, uv + offset, lod);
  float loft = local.b / max(MIN_ALPHA, local.a);
  float slope = loft * ahead.a - ahead.b;
  float cavity = max(0., loft - height);
  float raised = height + TUFT_GAIN * (height - loft) - cavity * CAVITY_SHADE + slope * TUFT_SLOPE;
  return vec2(raised, 1. - local.a);
}

void main() {
  vec2 screen = vPoint * uScreen;
  mat2 inverseTurn = transpose(rotation());
  vec2 p = inverseTurn * (screen - uScene.xy) / uScene.zw;
  vec4 stamp = deformation(screen);
  vec2 bend = inverseTurn * stamp.xy;
  vec2 material = p - shift(p) - COMB_GAIN * bend + p * stamp.z * DENT_PRESS;
  vec4 profile = profileAt(atan(material.y, material.x + 1e-8) / TAU);
  vec2 disk = material / mix(1., profile.x, sat(length(material) / profile.x));
  vec4 silk = coatAt(disk, uPixel / profile.x, uCompact);
  vec4 coat = vec4(0.);
  if (silk.a > MIN_ALPHA) {
    vec2 tuft = relief(disk, silk.b);
    vec4 surface = volume(material, profile);
    float sheen = 0.;
    if (uContact) {
      vec2 h = vec2(DENT_STEP, 0.);
      vec2 dent = vec2(deformation(screen + h).z - deformation(screen - h).z,
                       deformation(screen + h.yx).z - deformation(screen - h.yx).z) * DENT_SLOPE;
      surface.xy += inverseTurn * dent - COMB_TILT * bend;
      float facing = max(0., dot(dent, LIGHT));
      float peak = max(uColor.r, max(uColor.g, uColor.b));
      float dark = 1. - smoothstep(0., DARK_PRESS_LIMIT, peak);
      float ridge = smoothstep(PRESS_SLOPE.x, PRESS_SLOPE.y, facing);
      sheen = PRESS_SHEEN * dark * ridge * smoothstep(PRESS_LOFT.x, PRESS_LOFT.y, tuft.x);
      tuft.x += PRESS_LIGHT * facing;
    }
    vec3 rgb = lit(surface, silk.rg * 2. - 1., tuft.x, tuft.y, stamp.zw);
    coat = vec4(mix(rgb, vec3(1.), sheen) * silk.a, silk.a);
  }
  frag = coat + ground(screen) * (1. - coat.a);
}
`});var Xt,Ir,ge=k(()=>{z();Xt=`#version 300 es
precision highp float;

const int MAX_PATH_POINTS = ${nt};
const float ANTIALIAS_HALF_WIDTH = 0.69;
const float MIN_PIXEL_WIDTH = 1e-6;
const float MIN_NORMAL_LENGTH = 1e-6;
const float MIN_EDGE_SQUARED = 1e-12;
const float MAX_DISTANCE_SQUARED = 1e8;

in vec2 p;
uniform vec2 points[MAX_PATH_POINTS];
uniform float count;
uniform vec3 tint;
out vec4 result;

float distanceToPath(vec2 position, out vec2 normal) {
  bool inside = false;
  int n = int(count);
  vec2 a = points[n - 1];
  float nearest = MAX_DISTANCE_SQUARED;
  vec2 delta = vec2(0.0);

  for (int i = 0; i < n; i++) {
    vec2 b = points[i];
    vec2 edge = b - a;
    vec2 q = position - a;
    float along = clamp(dot(q, edge) / max(dot(edge, edge), MIN_EDGE_SQUARED), 0.0, 1.0);
    vec2 offset = q - edge * along;
    float squared = dot(offset, offset);
    if (squared < nearest) {
      nearest = squared;
      delta = offset;
    }

    if ((a.y > position.y) != (b.y > position.y) && q.x < edge.x * q.y / edge.y) {
      inside = !inside;
    }
    a = b;
  }

  float dist = sqrt(nearest);
  float signedDistance = inside ? -dist : dist;
  normal = dist > MIN_NORMAL_LENGTH ? delta / dist : vec2(1.0, 0.0);
  return signedDistance;
}

float distanceToPath(out vec2 normal) {
  return distanceToPath(p, normal);
}
`,Ir=Xt+`
void main() {
  vec2 normal;
  float signedDistance = distanceToPath(normal);
  float pixel = length(vec2(dot(normal, dFdx(p)), dot(normal, dFdy(p))));
  float w = ANTIALIAS_HALF_WIDTH * max(pixel, MIN_PIXEL_WIDTH);
  result = vec4(tint, 1.) * (1.0 - smoothstep(-w, w, signedDistance));
}
`});var Sr,xr=k(()=>{ge();dt();Sr=Xt+Co+`
const vec3 HASH_SCALE = vec3(.1031, .1030, .0973);
const float HASH_OFFSET = 33.33;
const float TUFT_SCALE = .28;
const vec2 GRAIN_STRETCH = vec2(1., .62);
const vec2 CROSS_STRETCH = vec2(.94, .59);
const vec2 TUFT_SHIFT = vec2(1.7, 1.3);
const float CROSS_GAIN = .63;
const vec2 CONTACT_WIDTH = vec2(.025, .072);
const vec2 CONTACT_DEPTH = vec2(.10, .225);
const float MIN_CONTACT_PX = 1.5;
const float NAP_CONTACT = .12;
const vec2 BEVEL_LIGHT = vec2(.051, .044);
const float FELT_BEVEL = .042;
const float EDGE_SOFTNESS = 1.12;
const float ICON_SOFTNESS = .652;
const vec2 THIN_EYE = vec2(.008, .044);
const float GRAIN_INSET = 1.65;
const float GRAIN_SCALE = 177.;
const float GRAIN_GAIN = .075;
const vec2 FELT_SIZE = vec2(.28, .32);
const vec2 LEFT_SEED = vec2(13.71, 37.83);
const vec2 RIGHT_SEED = vec2(79.17, 11.59);
const vec2 GRAIN_FOOTPRINT = vec2(.77, 1.78);
const vec2 STITCH_WIDTH = vec2(1., 2.4);
const float STITCH_WEIGHT = .18;
uniform vec4 uFeltPose;
uniform vec4 uFeltBasis;
uniform vec4 uFeltArc;
uniform int uEyeIndex;
uniform float uCompact;

float hash(vec2 p) {
  vec3 h = fract(p.xyx * HASH_SCALE);
  h += dot(h, h.yzx + HASH_OFFSET);
  return fract((h.x + h.y) * h.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

vec2 feltUV() {
  vec4 arc = uFeltArc;
  vec2 q = mat2(uFeltBasis.xy, uFeltBasis.zw) * (p - uFeltPose.xy);
  if (arc.w != 0.) {
    q.y += arc.x;
    float angle = atan(q.x * arc.z, 1. - q.y * arc.z);
    float t = clamp(angle / arc.w, -1., 1.);
    vec2 tangent = vec2(cos(t * arc.w), sin(t * arc.w));
    vec2 center = vec2(1., tangent.y / (1. + tangent.x)) * (tangent.y / arc.z);
    vec2 delta = q - center;
    q = vec2(t * arc.y + dot(delta, tangent), dot(delta, vec2(-tangent.y, tangent.x)));
  }
  vec2 seed = uEyeIndex == 0 ? LEFT_SEED : RIGHT_SEED;
  return q / uFeltPose.zw * FELT_SIZE * GRAIN_SCALE + seed;
}

void main() {
  vec2 direction;
  float edge = distanceToPath(direction);
  vec2 outward = edge < 0. ? -direction : direction;
  vec2 gradient = vec2(dot(outward, dFdx(p)), dot(outward, dFdy(p)));
  float pixel = max(length(gradient), MIN_PIXEL_WIDTH);
  float aa = mix(EDGE_SOFTNESS, ICON_SOFTNESS, smoothstep(THIN_EYE.x, THIN_EYE.y, pixel)) * pixel;
  float widthPx = min(uFeltPose.z, uFeltPose.w) / pixel;
  float resolved = smoothstep(STITCH_WIDTH.x, STITCH_WIDTH.y, widthPx);
  float stitch = STITCH_WEIGHT * (1. - resolved);
  float coverage = 1. - smoothstep(-aa, aa, edge - stitch * pixel);

  float facing = dot(gradient / pixel, vec2(LIGHT.x, -LIGHT.y));
  float away = .5 - .5 * facing;
  float width = mix(CONTACT_WIDTH.x, CONTACT_WIDTH.y, away);
  float depth = mix(CONTACT_DEPTH.x, CONTACT_DEPTH.y, away) * (1. + uCompact * NAP_CONTACT);
  float spread = max(width, MIN_CONTACT_PX * pixel);
  float shadow = depth * (1. - smoothstep(0., spread, edge));

  vec2 uv = feltUV();
  float footprint = max(length(dFdx(uv)), length(dFdy(uv)));
  float detail = 1. - smoothstep(GRAIN_FOOTPRINT.x, GRAIN_FOOTPRINT.y, footprint);
  float grain = 0.;
  if (detail > 0. && edge < 0.) {
    float tuft = noise(uv * TUFT_SCALE);
    grain = noise(uv * GRAIN_STRETCH + tuft * TUFT_SHIFT.x) - .5;
    grain += CROSS_GAIN * (noise(uv.yx * CROSS_STRETCH - tuft * TUFT_SHIFT.y) - .5);
    grain *= smoothstep(0., GRAIN_INSET * aa, -edge);
  }
  float bevel = smoothstep(-FELT_BEVEL, 0., edge);
  float relief = (BEVEL_LIGHT.x * facing - BEVEL_LIGHT.y) * bevel;
  vec3 thread = tint + resolved * relief + detail * GRAIN_GAIN * grain;
  float alpha = coverage + shadow * (1. - coverage);
  result = vec4(clamp(thread, 0., 1.) * coverage, alpha);
}
`});var vr,yr=k(()=>{dt();vr=Q+`
const vec2 EDGE_FADE = vec2(.32, 1.04);
in vec4 vColor;
in float vEdge;
out vec4 frag;
void main(){
  float alpha = vColor.a * (1.-smoothstep(EDGE_FADE.x, EDGE_FADE.y, abs(vEdge)));
  frag = vec4(vColor.rgb * alpha, alpha);
}
`});var Rr,Lr=k(()=>{dt();_o();yo();Rr=Q+ye+Ne+Re+`
const vec2 NAP_GUIDE = vec2(.72, 1.28);
const vec2 CURVATURE = vec2(1.12, .74);
const float SURFACE_TURN = .84;
const float PIXEL_PAD = .9;
const vec2 FLEX = vec2(.52, .73);
const float FLUTTER = .0055;
const vec2 FLUTTER_RATE = vec2(1.24, 1.17);
const vec2 FLUTTER_PHASE = vec2(3., 4.);
const vec2 PUFF_PHASE = vec2(2.45, .73);
const float PUFF = .007;
const vec2 DRAG = vec2(.29, .17);
const float ROOT_COMB = .23;
const vec2 TIP_FLEX = vec2(.25, 1.35);
const vec2 TIP_COMB = vec2(.85, .31);
const float PRESS_RETRACTION = .29;
const float PRESS_INSET = .036;
const float TIP_LOFT = .047;
const float TIP_SCATTER = .37;
const float TIP_ALPHA = .29;
const vec2 OPACITY = vec2(.35, .48);
const float DENSITY_FADE = .12;

void main() {
  float t = section();
  vec4 profile = profileAt(aTraits.w);
  vec2 base = aRoot * (profile.x / mix(profile.x, 1., length(aRoot)));
  vec4 surface = volume(base, profile);
  vec2 dir = aGuide.xy + (surface.xy - aRoot) * (length(aGuide.xy) * SURFACE_TURN);
  vec2 across = vec2(dir.y, -dir.x);
  dir = mix(dir, dir * NAP_GUIDE.x + across * (aGuide.w - .5) * NAP_GUIDE.y, uCompact);
  vec2 p, tangent;
  float loft = strand(t, dir, optical(CURVATURE), p, tangent);

  vec4 touch = deformation(world(base + shift(base)));
  vec2 comb = transpose(rotation()) * touch.xy;
  float flex = FLEX.x + FLEX.y * aTraits.z;
  float beat = uTime * (FLUTTER_RATE.x + aTraits.z) + aGuide.w * TAU;
  vec2 flutter = vec2(sin(beat - base.y * FLUTTER_PHASE.x),
                      -cos(beat * FLUTTER_RATE.y + base.x * FLUTTER_PHASE.y)) * FLUTTER;
  vec2 puff = surface.xy * (PUFF * sin(uTime * PUFF_PHASE.x - PUFF_PHASE.y * t));
  vec2 loose = (uDrift * (DRAG.x + DRAG.y * t) + flutter + puff) * flex;
  vec2 tip = comb * (TIP_COMB.x + TIP_COMB.y * aGuide.w) - dir * (PRESS_RETRACTION * touch.z);
  tip *= min(TIP_FLEX.y, flex + TIP_FLEX.x);
  p += base + shift(base + p) + ROOT_COMB * comb + tip * t + loose * t * t - surface.xy * PRESS_INSET * touch.z;
  tangent += tip + loose * 2. * t;
  float coverage = extrude(p, tangent, t, uPixel * PIXEL_PAD);

  vec3 rgb = lit(surface, axis(tangent), loft + TIP_LOFT * t, t * TIP_SCATTER, touch.zw);
  float opacity = (OPACITY.x + OPACITY.y * aTraits.z) * (1. - TIP_ALPHA * t * t);
  float visible = smoothstep(0., max(1., DENSITY_FADE * uGroom.z), uGroom.z - float(gl_InstanceID));
  vColor = vec4(rgb, opacity * coverage * visible);
  gl_Position = vec4(world(p) / uScreen, 0., 1.);
}
`});var wr={};re(wr,{createPlush:()=>Bc});function zc(t,e,o){let{x:n,y:r,width:s,height:a,matrix:l,points:f}=e,[i,c,d,u]=l,E=i*u-c*d,p=Math.abs(E)>Number.EPSILON?1/E:0;t.set("uFeltBasis",u*p,-c*p,-d*p,i*p),t.set("uFeltPose",n,r,s,a),t.setInt("uEyeIndex",o);let h=f[0],A=f[Math.floor(f.length/2)],T=((h.x+A.x-2*n)*c-(h.y+A.y-2*r)*i)*p,m=(s-a)/2,C=m>0&&Math.abs(T)>Hc,I=C?2*Math.atan(T/m):0,N=C?2*T/(m*m+T*T):0;t.set("uFeltArc",T/2,m,N,I)}function Bc(t,e){let o=ve(t);try{return Wc(t,e,o)}catch(n){throw o.dispose(),n}}function Wc(t,e,o){let n=o.program(ct,Sr),r=o.program(Le,Cr),s=o.program(Rr,vr),a=o.texture(U,1,t.RGBA32F),l=o.texture(at,at,t.RGBA8),f=hr(t,e,o),i=Ar(t),c=Zn();function d(p,h){t.activeTexture(t.TEXTURE0+p),t.bindTexture(t.TEXTURE_2D,h)}function u(p,h,A,T){let{transform:m,eyes:C}=p;if(!C.length)return;let I=Math.max(Mc,2*A/Math.min(m.scaleX,m.scaleY));e.place(n,m,A),n.set("uCompact",T);for(let[N,v]of C.entries())e.uploadPath(n,v.points,I),zc(n,v,N),n.set("tint",...h.eyes),t.drawArrays(t.TRIANGLE_STRIP,0,4)}function E(p,h,A,T){let{clock:m}=T,{transform:C}=p,I=Math.sqrt(C.scaleX*C.scaleY),N=3.05*I/A,v=C.scaleX*Ro,g=C.scaleY*Ro,x=A/Math.min(v,g),R=c(T,C),y=ce(T.size*I,kc,Uc);d(0,f.texture),d(1,a);let w=i(p.body.radii,C);d(2,l),R.field&&t.texSubImage2D(t.TEXTURE_2D,0,0,0,at,at,t.RGBA,t.UNSIGNED_BYTE,R.field);function M(O){O.use(),O.setInt("uProfile",1),O.setInt("uField",2),O.setInt("uContact",R.field?1:0),O.set("uScreen",t.drawingBufferWidth*A/2,-t.drawingBufferHeight*A/2),O.set("uScene",C.x,C.y,v,g),O.set("uTurn",Math.cos(C.roll),Math.sin(C.roll)),O.set("uTime",m),O.set("uDrift",...R.drift),O.set("uPixel",x),O.set("uCompact",y),O.set("uColor",...h.body)}M(r),r.setInt("uCoat",0),r.set("uShadow",C.x,C.y+w*Ro+Fc*g,v,Gc*(1-y)*V(g)),t.drawArrays(t.TRIANGLES,0,3),M(s),f.drawGuards(s,N,y),t.activeTexture(t.TEXTURE0),e.bind(),u(p,h,A,y)}return{drawBody:E,dispose:o.dispose}}var Mc,Ro,Fc,Gc,Hc,gr,br,Nr,kc,Uc,Pr=k(()=>{z();B();It();$n();mr();vt();Tr();To();_r();xr();yr();Lr();Io();Mc=.08,Ro=.905,Fc=.165,Gc=.43,Hc=1e-6,gr=220,br=560,Nr=.9,kc=Math.sqrt(gr*br),Uc=2*Math.log(Nr/(1-Nr))/Math.log(br/gr)});function be(t,e,o,n,r,s){let{transform:a,body:l}=o,f={...a,scaleX:a.scaleX*s,scaleY:a.scaleY*s},i=r/Math.min(f.scaleX,f.scaleY),c=Math.max(...l.radii)+qc+Ct*i;return t.place(e,f,r),e.set("bounds",0,0,c,c),e.setArray("radii",l.radii,4),e.set("uColor",...n),e.set("uPixel",i),{pose:f,localPixel:i}}var qc,Lo=k(()=>{z();qc=.28});var we,No=k(()=>{z();we=`#version 300 es
precision highp float;
precision highp int;

const int SAMPLE_COUNT = ${U};
const float TAU = ${Y};
const float STEP = TAU / float(SAMPLE_COUNT);
const vec2 TURN = vec2(cos(STEP), sin(STEP));
const float ANGLE_EPSILON = 1e-8;
const float MIN_EDGE_SQUARED = 1e-12;
const float BAND = .51;
const int SPAN = 13;
const float AA_WIDTH = .69;

in vec2 p;
uniform vec4 radii[SAMPLE_COUNT / 4];
uniform vec3 uColor;
uniform float uPixel;
out vec4 result;

float coverage(float distance) {
  float w = AA_WIDTH * uPixel;
  return 1. - smoothstep(-w, w, distance);
}

float sampleAt(int i) {
  int wrapped = i & (SAMPLE_COUNT - 1);
  return radii[wrapped >> 2][wrapped & 3];
}

float edgeDistance(vec2 q) {
  float index = atan(q.y, q.x + ANGLE_EPSILON) / STEP;
  int mid = int(floor(index));
  float r = length(q);
  float delta = r - mix(sampleAt(mid), sampleAt(mid + 1), fract(index));
  if (abs(delta) > BAND) return delta;

  int start = mid - SPAN;
  float phase = (float(start) - index) * STEP;
  vec2 axis = vec2(cos(phase), sin(phase));
  vec2 a = axis * sampleAt(start) - vec2(r, 0.);
  float nearest = delta * delta;
  for (int k = 1; k <= 2 * SPAN + 1; ++k) {
    axis = mat2(TURN, vec2(-TURN.y, TURN.x)) * axis;
    vec2 b = axis * sampleAt(start + k) - vec2(r, 0.);
    vec2 stepVector = b - a;
    float t = clamp(-dot(a, stepVector) / max(dot(stepVector, stepVector), MIN_EDGE_SQUARED), 0., 1.);
    vec2 offset = a + stepVector * t;
    nearest = min(nearest, dot(offset, offset));
    a = b;
  }
  return sign(delta) * sqrt(nearest);
}
`});var Or,Dr=k(()=>{z();No();Or=we+`
const vec3 PINK = vec3(1., .53, .77);
const vec3 LILAC = vec3(.78, .68, 1.);
const vec3 SKY = vec3(.53, .84, 1.);
const vec3 MINT = vec3(.51, 1., .87);
const vec3 HONEY = vec3(1., .90, .63);
const vec3 ROSE = vec3(1., .62, .75);
const vec2 LILAC_RANGE = vec2(.015, .32);
const vec2 SKY_RANGE = vec2(.23, .51);
const vec2 MINT_RANGE = vec2(.43, .69);
const vec2 HONEY_RANGE = vec2(.615, .86);
const vec2 ROSE_RANGE = vec2(.78, 1.);
const vec3 PAPER = vec3(1., .997, 1.);
const vec3 PAPER_EDGE = vec3(.785, .765, .863);
const vec3 SHADOW = vec3(.11, .063, .235);
const vec3 PEARL = vec3(.81, .78, 1.);
const vec2 SPECTRUM = vec2(.39, .29);
const vec2 SHINE = vec2(.92, .39);
const float DRIFT = .095;
const float TILT = .43;
const float GLINT_SPEED = 1.08;
const float GLINT_RANGE = .54;
const float GLINT_CENTER = -.42;
const float GLINT_TILT = 1.35;
const float GLOSS = .49;
const vec3 MAIN_GLINT = vec3(0., .037, .81);
const vec3 MAIN_GLOW = vec3(-.147, .101, .64);
const vec3 SECOND_GLINT = vec3(.54, .019, .38);
const vec3 SECOND_GLOW = vec3(.66, .17, .47);
const vec3 HUE_AXIS = vec3(.57735027);
const float HUE_SWEEP = 1.12;
const vec2 DYE_RANGE = vec2(.595, .812);
const vec3 SILVER = vec3(.69, .72, .79);
const float SILVER_TINT = .32;
const vec2 SILVER_MIDTONES = vec2(.46, .59);
const float SILVER_CHROMA = .035;
const float SILVER_CONTRAST = .54;
const float SILVER_LIFT_LIMIT = .05;
const float SHADOW_FADE = .12;
const float OPAL_MIX = .074;
const float PEARL_LIGHT = .062;
const float FULL_CHROMA = .16;
const float INK_FADE = .32;
const float INK_HIGHLIGHT = .14;
const float INK_WEIGHT = .027;
const float MIN_INK_PX = .64;
const float EDGE_WIDTH = .018;
const float EDGE_SHINE = .5;
const float DOT_PITCH = .05;
const float DOT_SIZE = .28;
const float DOT_INK = .19;
const vec2 DOT_SLOPE = vec2(.31, .95);
const vec2 PRINT_RANGE = vec2(.09, .79);
const vec2 DOT_FADE = vec2(.19, .5);
const int STAR_COUNT = 3;
const int MAX_PATH_POINTS = ${nt};
const float STAR_GAP = .015;
const float MIN_GAP_PX = .75;
const float STAR_STROKE = .011;
const float STAR_STRETCH = 1.18;
const float STAR_CURVE = 1.35;
const float STAR_PULSE = .075;
const float STAR_SPEED = 2.15;
const vec2 STAR_FADE = vec2(1.5, 4.);
const vec2 CAST_OFFSET = vec2(.008, .045);
const float CAST_SPREAD = .095;
const float CAST_DEPTH = .23;
const float CONTACT_DEPTH = .28;
const float CONTACT_SPREAD = .034;
const float PAPER_LIP = .014;
const float PAPER_BEVEL = .012;
const float FOLD_SHADOW = .46;
const float FOLD_SPREAD = .106;
const float FOLD_SOFTNESS = .06;
const float FOLD_TINT = .19;
const float FOLD_RANGE = .36;
const float FOLD_BRIGHT = .089;
const float FOLD_DARK = .032;
const float FOLD_RIM = .009;
const float BACK_LIGHT = .32;
const float CREASE_SHADE = .28;
const float EDGE_TINT = .66;
const float EDGE_GLINT = .68;
uniform vec3 uInk;
uniform vec4 uStars[STAR_COUNT];
uniform vec4 uPaths[MAX_PATH_POINTS];
uniform vec3 uEyes[2];
uniform vec2 uCounts;
uniform vec4 uFold;
uniform vec2 uLight;

float bell(float x, float width) {
  float t = x / width;
  return exp(-t * t);
}

vec3 iridescence(float t) {
  vec3 color = mix(PINK, LILAC, smoothstep(LILAC_RANGE.x, LILAC_RANGE.y, t));
  color = mix(color, SKY, smoothstep(SKY_RANGE.x, SKY_RANGE.y, t));
  color = mix(color, MINT, smoothstep(MINT_RANGE.x, MINT_RANGE.y, t));
  color = mix(color, HONEY, smoothstep(HONEY_RANGE.x, HONEY_RANGE.y, t));
  color = mix(color, ROSE, smoothstep(ROSE_RANGE.x, ROSE_RANGE.y, t));
  float high = max(uColor.r, max(uColor.g, uColor.b));
  float low = min(uColor.r, min(uColor.g, uColor.b));
  float spread = high - low;
  float value = (high + low) * .5;
  float silver = smoothstep(0., INK_FADE, min(value, 1. - value));
  vec3 ink = mix(color, PAPER, value * INK_HIGHLIGHT);
  float middle = (SILVER_MIDTONES.x + SILVER_MIDTONES.y) * .5;
  float anchor = clamp(value, SILVER_MIDTONES.x, SILVER_MIDTONES.y);
  float pivot = mix(anchor, middle, smoothstep(0., SILVER_CHROMA, spread));
  float tone = min((value - pivot) * SILVER_CONTRAST, SILVER_LIFT_LIMIT);
  float weight = tone < 0. ? smoothstep(0., SHADOW_FADE, value) : silver;
  vec3 metal = mix(ink, mix(SILVER, color, SILVER_TINT), silver) + tone * weight;
  float phase = (t - .5) * HUE_SWEEP;
  vec3 neutral = HUE_AXIS * dot(HUE_AXIS, uColor);
  vec3 pigment = neutral + (uColor - neutral) * cos(phase) + cross(HUE_AXIS, uColor) * sin(phase);
  float intensity = mix(DYE_RANGE.x, DYE_RANGE.y, spread);
  vec3 dye = mix(PAPER, clamp(pigment, 0., 1.), intensity + PEARL_LIGHT * cos(TAU * t));
  return mix(metal, mix(dye, color, OPAL_MIX), smoothstep(0., FULL_CHROMA, spread));
}

float halftone() {
  float footprint = uPixel / DOT_PITCH;
  float amount = smoothstep(PRINT_RANGE.x, PRINT_RANGE.y, dot(DOT_SLOPE, p));
  vec2 uv = p / DOT_PITCH;
  uv.x += .5 * mod(floor(uv.y), 2.);
  float d = length(fract(uv) - .5);
  float width = footprint * AA_WIDTH;
  float dots = 1. - smoothstep(-width, width, d - DOT_SIZE * amount);
  return dots * amount * (1. - smoothstep(DOT_FADE.x, DOT_FADE.y, footprint));
}

float band(float phase, vec3 profile) {
  return profile.z * bell(phase - profile.x, profile.y);
}

vec3 foil(float edge) {
  float shift = sin(uLight.x * GLINT_SPEED);
  float hue = dot(p, SPECTRUM) + .5 - DRIFT * shift - TILT * uLight.y;
  vec3 color = iridescence(hue);
  color = mix(color, uInk, DOT_INK * halftone());
  float shine = dot(p, SHINE) - GLINT_CENTER - GLINT_RANGE * shift - GLINT_TILT * uLight.y;
  float ribbon = band(shine, MAIN_GLINT) + band(shine, MAIN_GLOW);
  ribbon += band(shine, SECOND_GLINT) + band(shine, SECOND_GLOW);
  float sheen = GLOSS * ribbon + EDGE_SHINE * bell(edge + EDGE_WIDTH, EDGE_WIDTH);
  return mix(color, PAPER, sheen);
}

vec2 eyePoint(int side, int index) {
  vec4 pair = uPaths[index];
  return side == 0 ? pair.xy : pair.zw;
}

float printMask() {
  float gap = max(STAR_GAP, MIN_GAP_PX * uPixel);
  float reach = gap + AA_WIDTH * uPixel;
  float nearest = reach * reach;
  for (int side = 0; side < 2; ++side) {
    int n = int(uCounts[side]);
    vec3 eye = uEyes[side];
    if (n == 0 || length(p - eye.xy) > eye.z + reach) continue;
    vec2 a = eyePoint(side, n - 1);
    for (int i = 0; i < n; ++i) {
      vec2 b = eyePoint(side, i);
      vec2 edge = b - a;
      float t = clamp(dot(p - a, edge) / max(dot(edge, edge), MIN_EDGE_SQUARED), 0., 1.);
      vec2 offset = p - a - edge * t;
      nearest = min(nearest, dot(offset, offset));
      a = b;
    }
  }
  return 1. - coverage(sqrt(nearest) - gap);
}

vec3 printStars(vec3 color) {
  for (int i = 0; i < STAR_COUNT; ++i) {
    vec4 star = uStars[i];
    float pulse = 1. + STAR_PULSE * sin(STAR_SPEED * uLight.x + star.w);
    float r = star.z * pulse;
    vec2 q = abs(p - star.xy) / vec2(1., STAR_STRETCH);
    float c = r * STAR_CURVE;
    vec2 tip = vec2(max(q.x, q.y) - r, min(q.x, q.y));
    float d = tip.x * c > tip.y * (c - r)
      ? length(tip)
      : length(vec2(c - r, c)) - length(q - c);
    float stroke = coverage(d - STAR_STROKE);
    float fade = smoothstep(STAR_FADE.x, STAR_FADE.y, r / uPixel);
    if (stroke > 0. && fade > 0.) {
      vec3 print = mix(mix(color, uInk, stroke), PAPER, coverage(d));
      color = mix(color, print, fade * printMask());
    }
  }
  return color;
}

vec3 corner(vec3 color, float crease, float paper) {
  if (crease < -FOLD_RANGE || crease > uPixel) return color;
  vec2 reflected = p - 2. * crease * uFold.xy;
  float edge = edgeDistance(reflected) - paper;
  float shadow = 1. - smoothstep(-FOLD_SOFTNESS, FOLD_SPREAD, edge);
  color = mix(color, SHADOW, FOLD_SHADOW * shadow);
  vec3 back = mix(PEARL, clamp(uColor + BACK_LIGHT, 0., 1.), FOLD_TINT);
  float light = smoothstep(0., FOLD_BRIGHT, -crease);
  back = mix(back, PAPER, light);
  back = mix(back, SHADOW, CREASE_SHADE * bell(crease, FOLD_DARK));
  back = mix(back, PEARL, EDGE_TINT * bell(edge + FOLD_DARK, FOLD_DARK));
  back = mix(back, PAPER, EDGE_GLINT * bell(edge, FOLD_RIM));
  return mix(color, back, coverage(edge));
}

void main() {
  float edge = edgeDistance(p);
  float paper = uFold.w;
  float crease = dot(p, uFold.xy) - uFold.z;
  float cut = max(edge - paper, crease);
  float shadow = 0.;
  if (cut > -uPixel && cut < CAST_SPREAD + length(CAST_OFFSET)) {
    float castEdge = max(edgeDistance(p - CAST_OFFSET) - paper, crease - dot(CAST_OFFSET, uFold.xy));
    shadow = CAST_DEPTH * (1. - smoothstep(-CAST_SPREAD, CAST_SPREAD, castEdge));
    shadow += CONTACT_DEPTH * (1. - smoothstep(0., CONTACT_SPREAD, cut));
  }
  float ink = max(INK_WEIGHT, min(paper * .5, uPixel * MIN_INK_PX));
  vec3 stock = mix(PAPER_EDGE, PAPER, smoothstep(0., PAPER_BEVEL, paper - edge));
  vec3 printColor = mix(uInk, printStars(foil(edge)), coverage(edge));
  vec3 color = mix(stock, printColor, coverage(edge - ink));
  color = corner(color, crease, paper);
  float lip = cut - PAPER_LIP * smoothstep(0., 1., p.y);
  float alpha = coverage(lip);
  color = mix(PAPER_EDGE, color, coverage(cut));
  float shade = (1. - alpha) * shadow;
  result = vec4(color * alpha + SHADOW * shade, alpha + shade);
}
`});var Ur={};re(Ur,{createSticker:()=>Qc});function $c(t,e){let{radii:o}=t.body,n=0,r=0;for(let f=0;f<U;f++)n=Math.max(n,o[f]*Kc[f]);for(let f of t.eyes)for(let i of f.points)r=Math.max(r,i.x*Gr+i.y*Hr);let s=n+Fr,a=Xc+jc*Math.sin(e*Zc+t.transform.roll),l=Math.max(s-a,(s+r+Yc)/2);return[Gr,Hr,l,Fr]}function Qc(t,e){let o=it(t,ct,Or),n=new Float32Array(kr.length*4),r=new Float32Array(nt*4);function s(l){if(o.set("uCounts",l[0]?.points.length??0,l[1]?.points.length??0),!!l.length){for(let[f,i]of l.entries()){let c=0;for(let d=0;d<i.points.length;d++){let{x:u,y:E}=i.points[d],p=4*d+2*f;r[p]=u,r[p+1]=E,c=Math.max(c,(u-i.x)**2+(E-i.y)**2)}o.set(`uEyes[${f}]`,i.x,i.y,Math.sqrt(c))}o.setArray("uPaths",r,4)}}function a(l,f,i,c){let{pose:d,localPixel:u}=be(e,o,l,f.body,i,Vc),{clock:E}=c;o.set("uInk",...Mr),o.set("uFold",...$c(l,E)),o.set("uLight",E,d.roll),s(l.eyes);for(let[p,[h,A,T,m]]of kr.entries()){let C=Z(h),I=A*l.body.radii[Math.round(C/Y*U)],N=Math.cos(C)*I,v=Math.sin(C)*I;n.set([N,v,T,m],p*4)}if(o.setArray("uStars",n,4),t.drawArrays(t.TRIANGLE_STRIP,0,4),l.eyes.length){e.place(e.path,d,i);for(let p of l.eyes)e.drawPath(p.points,Mr,Ct*u)}}return{drawBody:a,dispose:o.dispose}}var Vc,Mr,Fr,Xc,Yc,go,Gr,Hr,Kc,jc,Zc,kr,zr=k(()=>{z();B();_t();It();Lo();Dr();Vc=.923,Mr=[.102,.073,.195],Fr=.103,Xc=.185,Yc=.09,go=Z(35),Gr=Math.cos(go),Hr=Math.sin(go),Kc=Float32Array.from({length:U},(t,e)=>Math.cos(e*Y/U-go)),jc=.012,Zc=1.6,kr=[[219,.713,.093,0],[235,.759,.041,1],[111,.7,.072,2]]});var Pe,bo=k(()=>{Pe=`
const float DIODE_RADIUS = .342;
const float DIODE_AA = .68;
const float LENS_TILT = .12;
const float LENS_GAIN = .23;
const float LENS_POWER = 15.;
uniform vec3 uGrid;

vec2 withinCell() {
  return fract(p / uGrid.x + .5) - .5;
}

float disk(float r, float radius) {
  float w = DIODE_AA * uGrid.y;
  return 1. - smoothstep(radius - w, radius + w, r);
}

float lens(vec2 uv) {
  vec2 highlight = uv + LENS_TILT;
  return 1. + LENS_GAIN * exp(-LENS_POWER * dot(highlight, highlight));
}
`});var Br,Wr=k(()=>{No();bo();Br=we+Pe+`
const float RIM = .034;
const float TRIM = .009;
const float THICKNESS = .027;
const float SHADOW_WIDTH = .065;
const float SHADOW_DEPTH = .27;
const float GLASS_INSET = .03;
const float EDGE_FALLOFF = .10;
const vec3 GRAPHITE = vec3(.034, .037, .066);
const vec3 METAL = vec3(.43, .44, .52);
const vec2 LIGHT = vec2(-.52, -.85);
const vec2 REFLECTION = vec2(-.32, -.95);
const float REFLECTION_BIAS = .38;
const float REFLECTION_SHARPNESS = 10.;
const float REFLECTION_STRENGTH = .29;
const float GLASS_TINT = .064;
const float GLASS_REFLECTION = .088;
const float PANEL_GLOW = .039;
const float LAMP_TINT = .044;
const float LAMP_BASE = .031;
const float LAMP_FALLOFF = .22;
const float LAMP_COVERAGE = .38;
const float BEZEL_TINT = .15;
const float BEZEL_SHADE = .25;
const float EDGE_LIGHT = .42;
const float GRAZE = .19;
const float GLINT = .21;
const float GLINT_POWER = 16.;
const float RECESS = .52;
const float SHELL = .31;
const float SIDE = .048;
uniform float uRoll;

vec3 glass(float edge) {
  vec2 uv = withinCell();
  float r = length(uv);
  vec2 center = p - uv * uGrid.x;
  float sweep = dot(REFLECTION, p) - REFLECTION_BIAS - uRoll;
  float light = smoothstep(0., 1., sweep) + REFLECTION_STRENGTH * exp(-REFLECTION_SHARPNESS * sweep * sweep);
  vec3 panel = GRAPHITE + uColor * GLASS_TINT;
  panel += GLASS_REFLECTION * light;
  panel += PANEL_GLOW * smoothstep(0., 1., dot(p, -REFLECTION));
  vec3 sites = LAMP_BASE + uColor * LAMP_TINT;
  float visible = smoothstep(GLASS_INSET, EDGE_FALLOFF, -edge);
  float lamp = disk(r, DIODE_RADIUS) * lens(uv);
  float contrast = 1. + LAMP_FALLOFF * dot(REFLECTION, center);
  panel += sites * contrast * visible * mix(LAMP_COVERAGE, lamp, uGrid.z);
  return panel * mix(RECESS, 1., smoothstep(0., EDGE_FALLOFF, -edge));
}

void main() {
  float edge = edgeDistance(p);
  vec2 normal = vec2(dFdx(edge), -dFdy(edge));
  normal /= max(length(normal), ANGLE_EPSILON);
  float facing = dot(normal, LIGHT);
  float light = BEZEL_SHADE + EDGE_LIGHT * (.5 + .5 * facing);
  light += GLINT * pow(abs(facing), GLINT_POWER);
  vec3 metal = METAL + BEZEL_TINT * uColor;
  vec3 finish = metal * (light + GRAZE * abs(facing));
  float outer = edge - RIM;
  float trim = coverage(outer + TRIM) - coverage(edge - TRIM);
  finish = min(finish + trim * light * metal, vec3(1.));
  vec3 color = mix(finish, glass(edge), coverage(edge));
  float side = outer;
  if (outer > -uPixel && outer < THICKNESS + SHADOW_WIDTH) {
    side = min(side, edgeDistance(p - vec2(0., THICKNESS)) - RIM);
  }
  vec3 casing = mix(GRAPHITE + SIDE * uColor, finish * SHELL, 1. - max(0., normal.y));
  color = mix(casing, color, coverage(outer));
  float mask = coverage(side);
  float shadow = SHADOW_DEPTH * (1. - smoothstep(-SHADOW_WIDTH, SHADOW_WIDTH, side));
  result = vec4(color * mask, mask + (1. - mask) * shadow);
}
`});var qr,Vr=k(()=>{ge();bo();qr=Xt+Pe+`
const float CELL_FILTER = .76;
const float LIT_RADIUS = .389;
const float BLOOM_RADIUS = .12;
const float BLOOM_GAIN = .21;
const float NEAR_GAIN = .092;
const float NEAR_RADIUS = .044;
const float EMITTER_GAIN = .99;
const float CORE_GAIN = .61;
const float CORE_FALLOFF = 9.;
const float EDGE_GAIN = .235;
const float ICON_HIGHLIGHT = .64;
const float MIN_STROKE_PX = .13;

void main() {
  vec2 uv = withinCell();
  float pitch = uGrid.x;
  float pixel = pitch * uGrid.y;
  float detail = uGrid.z;
  vec2 offset = uv * pitch * detail;
  vec2 normal;
  float edge = distanceToPath(p - offset, normal);
  float shell = max(0., edge + sign(edge) * dot(normal, offset));
  float w = mix(ANTIALIAS_HALF_WIDTH * pixel, CELL_FILTER * pitch, detail);
  float power = 1. - smoothstep(-w, w, edge - (1. - detail) * MIN_STROKE_PX * pixel);
  float r = length(uv);
  float near = 1. - smoothstep(0., NEAR_RADIUS, shell);
  float bloom = 1. - smoothstep(0., BLOOM_RADIUS, shell);
  float glow = BLOOM_GAIN * bloom * bloom + NEAR_GAIN * near;
  float led = power * mix(1., disk(r, LIT_RADIUS), detail);
  float hot = CORE_GAIN * power * mix(1., exp(-CORE_FALLOFF * r * r), detail);
  vec3 peak = vec3(max(tint.r, max(tint.g, tint.b)));
  vec3 light = mix(tint * EMITTER_GAIN * lens(uv), peak, hot + EDGE_GAIN * power);
  light = mix(mix(tint, peak, ICON_HIGHLIGHT), light, detail);
  vec3 rgb = mix(glow * tint, light, led);
  result = vec4(rgb, glow + led * (1. - glow));
}
`});var Kr={};re(Kr,{createMatrix:()=>Aa});function ha(t){let e=Math.max(...t),o=Math.min(...t),n=(e+o)/2,r=e-o,s=1-F(r,0,fa),a=s*(1-F(n,0,Xr)),l=s*F(n,1-Xr,1),f=(1-a-l)*L(aa,la,n),i=F(r,0,ua),c=e===0?0:L(pa,1,e)/e,d=o*(1-F(r,0,da));function u(E){let p=ia[E]*a+ca[E]*l+f,h=t[E]*c-(e-t[E])*d;return L(p,h,i)}return[u(0),u(1),u(2)]}function ma(t){return Math.hypot(2/Jc,ta*3.05/(t*Yr))}function Aa(t,e){let o=it(t,ct,Br),n;try{n=it(t,ct,qr)}catch(a){throw o.dispose(),a}function r(a,l,f,i){let c=ha(l.body),d=L(Ea,1,Math.max(...l.body)),u=[c[0]*d,c[1]*d,c[2]*d],{pose:E,localPixel:p}=be(e,o,a,u,f,Yr),h=ma(i.size),A=F(h/p,na,ra),T=F(1/h,ea,oa)*A;if(o.set("uGrid",h,p/h,A),o.set("uRoll",E.roll),t.drawArrays(t.TRIANGLE_STRIP,0,4),a.eyes.length){e.place(n,E,f),n.set("uGrid",h,p/h,T);for(let m of a.eyes)e.uploadPath(n,m.points,sa+p),n.set("tint",...c),t.drawArrays(t.TRIANGLE_STRIP,0,4)}}function s(){n.dispose(),o.dispose()}return{drawBody:r,dispose:s}}var Yr,Jc,ta,ea,oa,na,ra,sa,ia,ca,Xr,aa,la,fa,ua,da,pa,Ea,jr=k(()=>{z();B();_t();It();Lo();Wr();Vr();Yr=.972,Jc=56,ta=2.3,ea=6,oa=16,na=1.4,ra=3.1,sa=.12,ia=[.69,.84,1],ca=[.32,.73,1],Xr=.34,aa=.66,la=.92,fa=.045,ua=.08,da=.16,pa=.68,Ea=.4});var W0={};re(W0,{DEFAULT_MATERIAL:()=>Yt,DEFAULT_SIZE:()=>Qo,MATERIALS:()=>di,defineMaterial:()=>Bn,mountAvatar:()=>ui});function eo(t,e){if(!t||typeof t!="object"||Array.isArray(t))throw new TypeError(`Expected an object for ${e}`)}function j(t,e,o){eo(t,o);for(let n of Object.keys(t))if(!e.includes(n))throw new TypeError(`Unknown ${o} field "${n}"`)}function Tt(t,e,o){if(j(t,e,o),"name"in t&&typeof t.name!="string")throw new TypeError(`Expected a name string for ${o}`)}function st(t,e,o=-1/0,n=1/0){if(!Number.isFinite(t)||t<o||t>n)throw new RangeError(`Invalid ${e}: ${t}`);return t}function ut(t){let e=new Map(t.map(n=>[n.id,n]));function o(n){return e.get(n)}return o}var no="#000000",se="#ffffff",_i=[{id:"ink",light:no,dark:se},{id:"brown",light:"#a16c39",dark:"#a36e3a"},{id:"red",light:"#fb2c3f",dark:"#fe3342"},{id:"orange",light:"#fe6a10",dark:"#fd690d"},{id:"amber",light:"#f69312",dark:"#f79411"},{id:"green",light:"#13c16f",dark:"#13c16f"},{id:"turquoise",light:"#15b8a3",dark:"#15baa6"},{id:"blue",light:"#1e86fc",dark:"#1f87fc"},{id:"purple",light:"#905afa",dark:"#935efd"},{id:"pink",light:"#f93498",dark:"#fd369b"},{id:"gray",light:"#959595",dark:"#777777"}],Ii=_i,ro="ink",Si=Symbol("color"),xi=["body","eyes"],vi=ut(Ii.map(({id:t,light:e,dark:o})=>({id:t,light:dn(e),dark:dn(o)})));function wt(t){let e=Number.parseInt(t.slice(1),16);return[(e>>16)/255,(e>>8&255)/255,(e&255)/255]}function pn(t,e){return Object.freeze({body:Object.freeze(t),eyes:Object.freeze(e)})}function dn(t){return pn(wt(t),wt(t===se?no:se))}function oo(t){return typeof t=="string"&&/^#[\da-f]{6}$/i.test(t)}function yi(t){let e=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4,o=.2126*e(t[0])+.7152*e(t[1])+.0722*e(t[2]);return wt((o+.05)**2>.05*1.05?no:se)}function Ri({body:t,eyes:e}){if(!oo(t)||e!==void 0&&!oo(e))throw new TypeError("Expected a six-digit hex color");let o=wt(t);return pn(o,e===void 0?yi(o):wt(e))}function so(t,e){return typeof t=="string"?oo(t)?Ri({body:t}):vi(t)?.[e]:t?.[Si]?.[e]}function En(t,e){return t===e||xi.every(o=>t[o].every((n,r)=>n===e[o][r]))}z();z();B();var Li=80,Ni=2.2,gi=.185,bi=.4,wi=.24,Pi=.24,Oi=.5,Di=.25,Mi=.04,Fi=.38,Gi=.6;function tt(t,e,o=0,n=0,r=0,s=0){return{width:t,height:e,tilt:o,bend:n,dy:r,oval:s,open:1}}function rt(t,e,o=0,n=0,r=0,s=0){return[tt(t,e,o,n,r,s),tt(t,e,-o,n,r,s)]}function lt([t,e,o],n,r){return{gaze:{yaw:t,pitch:e,roll:o},gap:n,eyes:r}}function Mt(t,e,o){return{width:L(t.width,e.width,o),height:L(t.height,e.height,o),tilt:L(t.tilt,e.tilt,o),open:L(t.open,e.open,o),bend:L(t.bend??0,e.bend??0,o),oval:L(t.oval??0,e.oval??0,o),dy:L(t.dy??0,e.dy??0,o)}}function io(t,e,o){return{yaw:L(t.yaw,e.yaw,o),pitch:L(t.pitch,e.pitch,o),roll:L(t.roll,e.roll,o)}}function mn(t,e,o){return{gaze:io(t.gaze,e.gaze,o),gap:L(t.gap,e.gap,o),eyes:[Mt(t.eyes[0],e.eyes[0],o),Mt(t.eyes[1],e.eyes[1],o)]}}function co(t,e){let o=ce(e,Li,Ni),n=o*wi;function r(f){let{width:i,height:c,bend:d=0}=f,u=Math.min(i,c),E=u*o*Pi*(1-F(u,gi,bi)),p=1-F(i-c,0,Oi),h=1+n*p,A=i*h+E*p,T=F(i-c,0,Di)*F(Math.abs(d),0,Mi),m=c*(1+n)+E*(1-Fi*T),C=Math.max(0,i-c),I=L(A,m+C,T);return{...f,width:I,height:m,bend:d*L(h,1,T)}}let s=r(t.eyes[0]),a=r(t.eyes[1]),l=s.width+a.width-t.eyes[0].width-t.eyes[1].width;return{...t,gaze:t.gaze,eyes:[s,a],gap:Math.min(Pt,t.gap+Gi*l/2)}}var Hi=["width","height","tilt","open","bend","dy","oval"],ki=[{id:"natural",...lt([12,8,-4],.535,rt(.216,.453))},{id:"focus",...lt([0,-5,0],.45,rt(.245,.218,0,0,.005,.84))},{id:"curious",...lt([11,11,-7],.605,[tt(.366,.51,0,0,0,.66),tt(.195,.245,0,0,-.055,.78)])},{id:"unsure",...lt([-5,0,3],.584,[tt(.397,.142,-18,0,-.109),tt(.244,.382,0,0,.058,.25)])},{id:"smile",...lt([0,3,0],.674,rt(.478,.134,0,.108,-.072))},{id:"surprise",...lt([0,3,0],.762,rt(.422,.422,0,0,.04,1))},{id:"concern",...lt([0,-12,0],.588,rt(.42,.15,-34,-.022,.06))},{id:"firm",...lt([0,1,0],.732,rt(.422,.16,33,0,.03))},{id:"drowsy",...lt([-5,-10,5],.644,rt(.42,.144,0,-.05,.115))}],An={center:Object.freeze({yaw:0,pitch:0,roll:0}),up:Object.freeze({yaw:28.49,pitch:28.62,roll:-13}),side:Object.freeze({yaw:-30,pitch:3,roll:4})},Ui=Object.freeze(ki.map(zi)),ao="natural",_n=ut(Ui),Tn=Symbol("expression");function zi(t){return Object.freeze(t.gaze),Object.freeze(t.eyes[0]),Object.freeze(t.eyes[1]),Object.freeze(t.eyes),Object.freeze(t)}function ae(t){return Tn in t?t[Tn]:void 0}function le(t){return("id"in t&&typeof t.id=="string"?_n(t.id):void 0)?.id??ao}function fe(t,e){return t===e||t.yaw===e.yaw&&t.pitch===e.pitch&&t.roll===e.roll}function Cn(t,e){return t===e||Hi.every(o=>t[o]===e[o])}function ue(t,e){if(t===e)return!0;let o=ae(t),n=ae(e);return t.gap===e.gap&&Cn(t.eyes[0],e.eyes[0])&&Cn(t.eyes[1],e.eyes[1])&&(o?.preset??le(t))===(n?.preset??le(e))&&o?.blink===n?.blink&&o?.amplitude===n?.amplitude&&o?.durationScale===n?.durationScale}function Ft(t){return!!t&&Number.isFinite(t.width)&&t.width>0&&Number.isFinite(t.height)&&t.height>0&&Number.isFinite(t.open)&&t.open>=0&&t.open<=1&&Number.isFinite(t.tilt)&&(t.bend===void 0||Number.isFinite(t.bend))&&(t.dy===void 0||Number.isFinite(t.dy))&&(t.oval===void 0||Number.isFinite(t.oval)&&t.oval>=0&&t.oval<=1)}function lo(t){return!!t&&Number.isFinite(t.yaw)&&Number.isFinite(t.pitch)&&Number.isFinite(t.roll)}function In(t,e){j(e,["yaw","pitch","roll"],"gaze");let o={...t,...e};if(!lo(o))throw new RangeError("Expected finite gaze angles");return o}function Sn(t){return typeof t=="string"?_n(t):t&&Number.isFinite(t.gap)&&t.gap>0&&t.gap<=Pt&&lo(t.gaze)&&Array.isArray(t.eyes)&&t.eyes.length===2&&Ft(t.eyes[0])&&Ft(t.eyes[1])?t:void 0}function xn(t,e){if(e==="auto")return t;if(typeof e=="string"&&!Object.hasOwn(An,e))throw new TypeError("Invalid view");let o=typeof e=="string"?An[e]:In(t.gaze,e);return{...t,gaze:o,gap:t.gap,eyes:t.eyes}}z();z();function de(t,e){let o=[];for(let n=0;n<t.length-1;n+=3){let r=t[n],s=t[n+1],a=t[n+2],l=t[n+3];for(let f=0;f<e;f++){let i=f/e,c=1-i,d=c**3,u=3*i*c**2,E=3*i**2*c,p=i**3;o.push({x:d*r.x+u*s.x+E*a.x+p*l.x,y:d*r.y+u*s.y+E*a.y+p*l.y})}}return o}function vn(t){let e=t.replace(/([MCLZ])/g," $1 ").trim().split(/[\s,]+/);if(e[0]!=="M"||e.at(-1)!=="Z")throw new Error("Expected a closed SVG path");let o=1;function n(){let f=Number(e[o++]),i=Number(e[o++]);if(!Number.isFinite(f)||!Number.isFinite(i))throw new Error("Expected an SVG coordinate pair");return{x:f,y:i}}let r=n(),s=[r];function a(f){s.push(s.at(-1),f,f)}for(;o<e.length-1;){let f=e[o++];if(f==="C")s.push(n(),n(),n());else if(f==="L")a(n());else throw new Error(`Unsupported SVG path command: ${f}`)}let l=s.at(-1);return(l.x!==r.x||l.y!==r.y)&&a(r),s}function pe(t){let e=Number(t.toFixed(12));return e===0?0:e}z();B();var ft=Array.from({length:U},(t,e)=>e/U*Y);function Gt(t,e){let o=hn(e/Y)*t.length,n=Math.floor(o),r=t[n%t.length],s=t[(n+1)%t.length];return L(r,s,o-n)}function fo(t,e,o){return t===e||o===0?t:o===1?e:e.map((n,r)=>L(t[r],n,o))}var Bi=740,Wi=10,Rn=20.2,qi=pe(Rn/100);function Ln(t,e,o){return t<=0||Math.abs(e)>=o?1/0:t-Math.sqrt(o**2-e**2)}function Nn(t,e){let o=vn(t),n=(o.length-1)/3,r=Math.max(Wi,Math.ceil(Bi/n)),s=de(o,r),a=[],l=[];for(let f of ft){let i=Math.cos(f),c=Math.sin(f),d=0,u=1/0;for(let E=0;E<s.length;E++){let{x:p,y:h}=s[E],A=s[(E+1)%s.length],T=p*i+h*c,m=p*c-h*i,C=A.x*c-A.y*i;if(m*C<=0&&m!==C){let I=m/(m-C);d=Math.max(d,T+I*((A.x-p)*i+(A.y-h)*c))}u=Math.min(u,Ln(T,m,Rn))}a.push(e?1:pe(d/100)),l.push(pe(u/100))}return{radii:a,safeRadii:l}}function yn(t){return t.length===ft.length?[...t]:ft.map(e=>Gt(t,e))}function gn(t,e){let o=yn(t);if(!o.some(s=>s>0))throw new RangeError("Shape must have a positive radius after resampling");if(e!==void 0)return{radii:o,safeRadii:yn(e)};let n=o.map((s,a)=>({x:s*Math.cos(ft[a]),y:s*Math.sin(ft[a])})),r=ft.map((s,a)=>{let l=Math.cos(s),f=Math.sin(s),i=o[a];for(let c of n){let d=c.x*l+c.y*f,u=c.x*f-c.y*l;i=Math.min(i,Ln(d,u,qi))}return Math.max(0,i)});return{radii:o,safeRadii:r}}z();B();var bn=new WeakMap,Ee=new WeakMap;function Pn(t){return Ee.get(t)??t.radii}function wn(t,e){if(!Array.isArray(e))throw new TypeError("Expected an array for "+t);if(e.length===0)throw new RangeError(`${t} must contain at least one radius`);for(let o of e)if(!Number.isFinite(o)||o<0)throw new RangeError(`${t} must contain finite, nonnegative radii`)}function On(t){let e=bn.get(t);if(e)return e;let{radii:o,safeRadii:n,zoom:r,shiftY:s,faceY:a=0,travel:l=ie}=t;if(wn("radii",o),n!==void 0&&wn("safeRadii",n),!Array.isArray(l)||l.length!==2)throw new TypeError("Expected a travel pair");if(![r,s,a,l[0],l[1]].every(Number.isFinite))throw new RangeError("Shape zoom, shiftY, faceY and travel must be finite");if(r<=0)throw new RangeError("Shape must have positive zoom");let f={...gn(o,n),zoom:r,shiftY:s,faceY:a,travel:l},i=o.length===f.radii.length&&Object.isFrozen(o)?o:Object.freeze([...f.radii]);return Ee.set(f,i),bn.set(t,f),f}function Dn(t,e,o){return t===e||o===0?(Ee.has(t)||Ee.set(t,Object.freeze([...t.radii])),t):o===1?e:{radii:fo(t.radii,e.radii,o),safeRadii:fo(t.safeRadii,e.safeRadii,o),faceY:L(t.faceY,e.faceY,o),travel:[L(t.travel[0],e.travel[0],o),L(t.travel[1],e.travel[1],o)],zoom:L(t.zoom,e.zoom,o),shiftY:L(t.shiftY,e.shiftY,o)}}var Mn={circle:`M 100 0
    C 100 4.363 99.714 8.727 99.145 13.053
    C 98.575 17.379 97.722 21.667 96.593 25.882
    C 95.463 30.097 94.058 34.237 92.388 38.268
    C 90.718 42.3 88.784 46.221 86.603 50
    C 84.421 53.779 81.992 57.415 79.335 60.876
    C 76.679 64.338 73.796 67.625 70.711 70.711
    C 67.625 73.796 64.338 76.679 60.876 79.335
    C 57.415 81.992 53.779 84.421 50 86.603
    C 46.221 88.784 42.3 90.718 38.268 92.388
    C 34.237 94.058 30.097 95.463 25.882 96.593
    C 21.667 97.722 17.379 98.575 13.053 99.145
    C 8.727 99.714 4.363 100 0 100
    C -4.363 100 -8.727 99.714 -13.053 99.145
    C -17.379 98.575 -21.667 97.722 -25.882 96.593
    C -30.097 95.463 -34.237 94.058 -38.268 92.388
    C -42.3 90.718 -46.221 88.784 -50 86.603
    C -53.779 84.421 -57.415 81.992 -60.876 79.335
    C -64.338 76.679 -67.625 73.796 -70.711 70.711
    C -73.796 67.625 -76.679 64.338 -79.335 60.876
    C -81.992 57.415 -84.421 53.779 -86.603 50
    C -88.784 46.221 -90.718 42.3 -92.388 38.268
    C -94.058 34.237 -95.463 30.097 -96.593 25.882
    C -97.722 21.667 -98.575 17.379 -99.145 13.053
    C -99.714 8.727 -100 4.363 -100 0
    C -100 -4.363 -99.714 -8.727 -99.145 -13.053
    C -98.575 -17.379 -97.722 -21.667 -96.593 -25.882
    C -95.463 -30.097 -94.058 -34.237 -92.388 -38.268
    C -90.718 -42.3 -88.784 -46.221 -86.603 -50
    C -84.421 -53.779 -81.992 -57.415 -79.335 -60.876
    C -76.679 -64.338 -73.796 -67.625 -70.711 -70.711
    C -67.625 -73.796 -64.338 -76.679 -60.876 -79.335
    C -57.415 -81.992 -53.779 -84.421 -50 -86.603
    C -46.221 -88.784 -42.3 -90.718 -38.268 -92.388
    C -34.237 -94.058 -30.097 -95.463 -25.882 -96.593
    C -21.667 -97.722 -17.379 -98.575 -13.053 -99.145
    C -8.727 -99.714 -4.363 -100 0 -100
    C 4.363 -100 8.727 -99.714 13.053 -99.145
    C 17.379 -98.575 21.667 -97.722 25.882 -96.593
    C 30.097 -95.463 34.237 -94.058 38.268 -92.388
    C 42.3 -90.718 46.221 -88.784 50 -86.603
    C 53.779 -84.421 57.415 -81.992 60.876 -79.335
    C 64.338 -76.679 67.625 -73.796 70.711 -70.711
    C 73.796 -67.625 76.679 -64.338 79.335 -60.876
    C 81.992 -57.415 84.421 -53.779 86.603 -50
    C 88.784 -46.221 90.718 -42.3 92.388 -38.268
    C 94.058 -34.237 95.463 -30.097 96.593 -25.882
    C 97.722 -21.667 98.575 -17.379 99.145 -13.053
    C 99.714 -8.727 100 -4.363 100 0
    Z`,triangle:`M -23.242 -100.086
    C -7.438 -113.562 7.438 -113.562 23.242 -100.086
    C 39.046 -86.61 55.778 -59.657 71.632 -32.197
    C 87.486 -4.737 102.462 23.23 106.231 43.655
    C 109.999 64.08 102.562 76.962 82.989 83.911
    C 63.416 90.859 31.708 91.873 0 91.873
    C -31.708 91.873 -63.416 90.859 -82.989 83.911
    C -102.562 76.962 -109.999 64.08 -106.231 43.655
    C -102.462 23.23 -87.486 -4.737 -71.632 -32.197
    C -55.778 -59.657 -39.046 -86.61 -23.242 -100.086
    Z`,diamond:`M -17.723 -104.748
    C -4.661 -112.82 4.661 -112.82 17.723 -104.748
    C 30.784 -96.676 47.587 -80.533 64.06 -64.06
    C 80.533 -47.587 96.676 -30.784 104.748 -17.723
    C 112.82 -4.661 112.82 4.661 104.748 17.723
    C 96.676 30.784 80.533 47.587 64.06 64.06
    C 47.587 80.533 30.784 96.676 17.723 104.748
    C 4.661 112.82 -4.661 112.82 -17.723 104.748
    C -30.784 96.676 -47.587 80.533 -64.06 64.06
    C -80.533 47.587 -96.676 30.784 -104.748 17.723
    C -112.82 4.661 -112.82 -4.661 -104.748 -17.723
    C -96.676 -30.784 -80.533 -47.587 -64.06 -64.06
    C -47.587 -80.533 -30.784 -96.676 -17.723 -104.748
    Z`,squircle:`M 91.74 0
    C 91.74 5.348 91.747 10.696 91.713 16.045
    C 91.68 21.393 91.604 26.742 91.347 32.084
    C 91.09 37.426 90.651 42.762 89.793 48.044
    C 88.935 53.327 87.658 58.556 85.566 63.483
    C 83.474 68.41 80.567 73.036 76.801 76.801
    C 73.036 80.567 68.41 83.474 63.483 85.566
    C 58.556 87.658 53.327 88.935 48.044 89.793
    C 42.762 90.651 37.426 91.09 32.084 91.347
    C 26.742 91.604 21.393 91.68 16.045 91.713
    C 10.696 91.747 5.348 91.74 0 91.74
    C -5.348 91.74 -10.696 91.747 -16.045 91.713
    C -21.393 91.68 -26.742 91.604 -32.084 91.347
    C -37.426 91.09 -42.762 90.651 -48.044 89.793
    C -53.327 88.935 -58.556 87.658 -63.483 85.566
    C -68.41 83.474 -73.036 80.567 -76.801 76.801
    C -80.567 73.036 -83.474 68.41 -85.566 63.483
    C -87.658 58.556 -88.935 53.327 -89.793 48.044
    C -90.651 42.762 -91.09 37.426 -91.347 32.084
    C -91.604 26.742 -91.68 21.393 -91.713 16.045
    C -91.747 10.696 -91.74 5.348 -91.74 0
    C -91.74 -5.348 -91.747 -10.696 -91.713 -16.045
    C -91.68 -21.393 -91.604 -26.742 -91.347 -32.084
    C -91.09 -37.426 -90.651 -42.762 -89.793 -48.044
    C -88.935 -53.327 -87.658 -58.556 -85.566 -63.483
    C -83.474 -68.41 -80.567 -73.036 -76.801 -76.801
    C -73.036 -80.567 -68.41 -83.474 -63.483 -85.566
    C -58.556 -87.658 -53.327 -88.935 -48.044 -89.793
    C -42.762 -90.651 -37.426 -91.09 -32.084 -91.347
    C -26.742 -91.604 -21.393 -91.68 -16.045 -91.713
    C -10.696 -91.747 -5.348 -91.74 0 -91.74
    C 5.348 -91.74 10.696 -91.747 16.045 -91.713
    C 21.393 -91.68 26.742 -91.604 32.084 -91.347
    C 37.426 -91.09 42.762 -90.651 48.044 -89.793
    C 53.327 -88.935 58.556 -87.658 63.483 -85.566
    C 68.41 -83.474 73.036 -80.567 76.801 -76.801
    C 80.567 -73.036 83.474 -68.41 85.566 -63.483
    C 87.658 -58.556 88.935 -53.327 89.793 -48.044
    C 90.651 -42.762 91.09 -37.426 91.347 -32.084
    C 91.604 -26.742 91.68 -21.393 91.713 -16.045
    C 91.747 -10.696 91.74 -5.348 91.74 0
    Z`,capsule:`M 0 -73.544
    C 8.803 -73.544 17.606 -73.519 26.417 -73.396
    C 35.229 -73.274 44.049 -73.054 52.767 -71.826
    C 61.485 -70.598 70.101 -68.363 78.015 -64.561
    C 85.928 -60.759 93.137 -55.39 98.907 -48.776
    C 104.677 -42.161 109.008 -34.302 111.778 -25.965
    C 114.547 -17.628 115.757 -8.814 115.757 0
    C 115.757 8.814 114.547 17.628 111.778 25.965
    C 109.008 34.302 104.677 42.161 98.907 48.776
    C 93.137 55.39 85.928 60.759 78.015 64.561
    C 70.101 68.363 61.485 70.598 52.767 71.826
    C 44.049 73.054 35.229 73.274 26.417 73.396
    C 17.606 73.519 8.803 73.544 0 73.544
    C -8.803 73.544 -17.606 73.519 -26.417 73.396
    C -35.229 73.274 -44.049 73.054 -52.767 71.826
    C -61.485 70.598 -70.101 68.363 -78.015 64.561
    C -85.928 60.759 -93.137 55.39 -98.907 48.776
    C -104.677 42.161 -109.008 34.302 -111.778 25.965
    C -114.547 17.628 -115.757 8.814 -115.757 0
    C -115.757 -8.814 -114.547 -17.628 -111.778 -25.965
    C -109.008 -34.302 -104.677 -42.161 -98.907 -48.776
    C -93.137 -55.39 -85.928 -60.759 -78.015 -64.561
    C -70.101 -68.363 -61.485 -70.598 -52.767 -71.826
    C -44.049 -73.054 -35.229 -73.274 -26.417 -73.396
    C -17.606 -73.519 -8.803 -73.544 0 -73.544
    Z`,hexagon:`M 39.932 -93.746
    C 49.918 -92.231 54.915 -89.345 61.22 -81.455
    C 67.524 -73.565 75.136 -60.67 82.623 -47.702
    C 90.109 -34.735 97.471 -21.695 101.152 -12.29
    C 104.833 -2.885 104.833 2.885 101.152 12.29
    C 97.471 21.695 90.109 34.735 82.623 47.702
    C 75.136 60.67 67.524 73.565 61.22 81.455
    C 54.915 89.345 49.918 92.231 39.932 93.746
    C 29.947 95.26 14.973 95.405 0 95.405
    C -14.973 95.405 -29.947 95.26 -39.932 93.746
    C -49.918 92.231 -54.915 89.345 -61.22 81.455
    C -67.524 73.565 -75.136 60.67 -82.623 47.702
    C -90.109 34.735 -97.471 21.695 -101.152 12.29
    C -104.833 2.885 -104.833 -2.885 -101.152 -12.29
    C -97.471 -21.695 -90.109 -34.735 -82.623 -47.702
    C -75.136 -60.67 -67.524 -73.565 -61.22 -81.455
    C -54.915 -89.345 -49.918 -92.231 -39.932 -93.746
    C -29.947 -95.26 -14.973 -95.405 0 -95.405
    C 14.973 -95.405 29.947 -95.26 39.932 -93.746
    Z`,pebble:`M 103.663 -0.968
    C 103.145 2.404 102.429 5.724 101.572 8.976
    C 100.716 12.227 99.687 15.408 98.541 18.512
    C 97.394 21.615 96.103 24.637 94.712 27.578
    C 93.321 30.519 91.81 33.373 90.213 36.147
    C 88.615 38.92 86.917 41.608 85.14 44.215
    C 83.363 46.821 81.5 49.345 79.561 51.786
    C 77.622 54.228 75.607 56.589 73.514 58.864
    C 71.422 61.14 69.258 63.335 67.015 65.438
    C 64.772 67.541 62.458 69.561 60.065 71.48
    C 57.672 73.398 55.208 75.227 52.666 76.942
    C 50.124 78.657 47.513 80.272 44.828 81.761
    C 42.143 83.25 39.391 84.625 36.575 85.864
    C 33.759 87.102 30.883 88.214 27.954 89.178
    C 25.025 90.143 22.046 90.968 19.029 91.641
    C 16.012 92.314 12.959 92.837 9.883 93.206
    C 6.808 93.576 3.711 93.789 0.608 93.851
    C -2.495 93.913 -5.604 93.817 -8.704 93.575
    C -11.804 93.334 -14.894 92.937 -17.964 92.402
    C -21.034 91.866 -24.081 91.182 -27.098 90.367
    C -30.115 89.552 -33.098 88.596 -36.044 87.517
    C -38.989 86.438 -41.893 85.226 -44.753 83.896
    C -47.613 82.566 -50.425 81.111 -53.186 79.54
    C -55.947 77.969 -58.656 76.279 -61.304 74.472
    C -63.953 72.665 -66.543 70.742 -69.061 68.7
    C -71.579 66.658 -74.031 64.503 -76.393 62.224
    C -78.755 59.946 -81.04 57.554 -83.213 55.039
    C -85.386 52.523 -87.466 49.896 -89.409 47.147
    C -91.352 44.398 -93.18 41.54 -94.844 38.569
    C -96.508 35.599 -98.032 32.526 -99.365 29.358
    C -100.697 26.189 -101.863 22.933 -102.812 19.603
    C -103.761 16.273 -104.518 12.876 -105.038 9.437
    C -105.558 5.997 -105.863 2.518 -105.921 -0.968
    C -105.978 -4.455 -105.804 -7.947 -105.382 -11.408
    C -104.959 -14.868 -104.296 -18.297 -103.395 -21.656
    C -102.495 -25.015 -101.355 -28.303 -100 -31.488
    C -98.645 -34.672 -97.063 -37.748 -95.296 -40.693
    C -93.529 -43.638 -91.557 -46.443 -89.438 -49.099
    C -87.319 -51.755 -85.026 -54.248 -82.626 -56.584
    C -80.226 -58.92 -77.688 -61.079 -75.082 -63.086
    C -72.476 -65.093 -69.771 -66.92 -67.032 -68.608
    C -64.293 -70.296 -61.49 -71.814 -58.681 -73.213
    C -55.873 -74.612 -53.031 -75.858 -50.201 -77.009
    C -47.37 -78.16 -44.53 -79.184 -41.707 -80.135
    C -38.885 -81.086 -36.065 -81.937 -33.26 -82.734
    C -30.456 -83.532 -27.658 -84.256 -24.864 -84.938
    C -22.07 -85.62 -19.277 -86.25 -16.473 -86.84
    C -13.669 -87.43 -10.853 -87.98 -8.011 -88.482
    C -5.169 -88.984 -2.3 -89.449 0.608 -89.847
    C 3.517 -90.245 6.466 -90.599 9.461 -90.858
    C 12.457 -91.118 15.503 -91.316 18.593 -91.387
    C 21.684 -91.458 24.826 -91.443 28 -91.268
    C 31.174 -91.092 34.392 -90.801 37.618 -90.319
    C 40.845 -89.838 44.097 -89.21 47.325 -88.369
    C 50.553 -87.528 53.777 -86.514 56.939 -85.274
    C 60.102 -84.034 63.223 -82.602 66.241 -80.942
    C 69.259 -79.283 72.194 -77.422 74.985 -75.345
    C 77.776 -73.269 80.44 -70.993 82.925 -68.524
    C 85.41 -66.056 87.727 -63.403 89.838 -60.59
    C 91.948 -57.776 93.855 -54.804 95.539 -51.71
    C 97.223 -48.616 98.677 -45.397 99.903 -42.098
    C 101.128 -38.798 102.109 -35.413 102.866 -31.988
    C 103.623 -28.563 104.132 -25.093 104.432 -21.62
    C 104.731 -18.148 104.791 -14.668 104.662 -11.217
    C 104.532 -7.766 104.18 -4.341 103.663 -0.968
    Z`,cloud:`M 103.788 -7.624
    C 105.246 -4.278 106.38 -0.787 107.157 2.779
    C 107.933 6.346 108.362 9.99 108.427 13.64
    C 108.492 17.289 108.2 20.946 107.551 24.538
    C 106.902 28.13 105.9 31.658 104.562 35.055
    C 103.225 38.451 101.552 41.715 99.576 44.785
    C 97.601 47.854 95.322 50.728 92.785 53.353
    C 90.249 55.978 87.45 58.35 84.45 60.429
    C 81.45 62.508 78.24 64.288 74.892 65.741
    C 71.543 67.194 68.046 68.312 64.478 69.083
    C 60.91 69.854 56.47 69.082 53.61 70.324
    C 50.75 71.566 49.191 74.892 46.731 76.948
    C 44.272 79.004 41.658 80.909 38.903 82.612
    C 36.149 84.314 33.26 85.826 30.266 87.119
    C 27.273 88.412 24.177 89.491 21.012 90.336
    C 17.848 91.182 14.616 91.797 11.355 92.17
    C 8.095 92.543 4.805 92.676 1.527 92.567
    C -1.752 92.458 -5.02 92.105 -8.238 91.519
    C -11.456 90.932 -14.624 90.108 -17.706 89.064
    C -20.788 88.02 -23.782 86.75 -26.656 85.283
    C -29.531 83.815 -32.262 82.085 -34.891 80.295
    C -37.52 78.505 -39.435 75.48 -42.408 74.572
    C -45.381 73.664 -49.7 74.859 -53.346 74.498
    C -56.992 74.137 -60.625 73.449 -64.166 72.422
    C -67.708 71.396 -71.17 70.047 -74.479 68.381
    C -77.788 66.715 -80.953 64.744 -83.909 62.491
    C -86.865 60.238 -89.619 57.71 -92.114 54.944
    C -94.608 52.179 -96.85 49.18 -98.793 45.998
    C -100.736 42.816 -102.384 39.451 -103.706 35.965
    C -105.028 32.478 -106.023 28.867 -106.678 25.199
    C -107.333 21.531 -107.641 17.803 -107.608 14.084
    C -107.575 10.365 -107.19 6.652 -106.474 3.013
    C -105.759 -0.626 -104.699 -4.193 -103.334 -7.624
    C -101.969 -11.056 -100.28 -14.352 -98.322 -17.459
    C -96.365 -20.565 -94.116 -23.479 -91.647 -26.158
    C -89.178 -28.836 -85.736 -31.054 -83.582 -33.442
    C -81.427 -35.829 -79.572 -38.142 -78.655 -40.837
    C -77.739 -43.531 -78.414 -47.012 -77.886 -50.071
    C -77.359 -53.131 -76.568 -56.159 -75.511 -59.099
    C -74.453 -62.039 -73.138 -64.896 -71.576 -67.618
    C -70.015 -70.34 -68.212 -72.931 -66.192 -75.343
    C -64.172 -77.755 -61.938 -79.992 -59.524 -82.014
    C -57.109 -84.036 -54.515 -85.844 -51.784 -87.41
    C -49.054 -88.975 -46.186 -90.296 -43.229 -91.357
    C -40.273 -92.417 -37.226 -93.211 -34.142 -93.735
    C -31.058 -94.26 -27.933 -94.507 -24.823 -94.487
    C -21.713 -94.467 -18.613 -94.168 -15.578 -93.615
    C -12.543 -93.063 -9.568 -92.239 -6.704 -91.186
    C -3.839 -90.133 -1.082 -88.828 1.527 -87.327
    C 4.135 -85.825 6.538 -83.531 8.874 -82.22
    C 11.209 -80.91 13.371 -79.459 15.817 -79.468
    C 18.263 -79.478 21.274 -81.504 24.133 -82.146
    C 26.991 -82.789 29.924 -83.187 32.876 -83.309
    C 35.828 -83.43 38.805 -83.292 41.749 -82.876
    C 44.693 -82.46 47.611 -81.78 50.443 -80.833
    C 53.276 -79.887 56.03 -78.682 58.651 -77.231
    C 61.272 -75.78 63.765 -74.088 66.082 -72.18
    C 68.399 -70.271 70.542 -68.149 72.473 -65.848
    C 74.403 -63.547 76.121 -61.068 77.599 -58.454
    C 79.076 -55.84 80.31 -53.09 81.284 -50.255
    C 82.257 -47.42 82.966 -44.497 83.406 -41.54
    C 83.846 -38.583 82.616 -35.167 83.905 -32.614
    C 85.194 -30.061 88.913 -28.062 91.346 -25.491
    C 93.779 -22.919 96.365 -20.168 98.449 -17.17
    C 100.534 -14.173 102.33 -10.971 103.788 -7.624
    Z`,droplet:`M 0 -118.65
    C 5.408 -118.65 10.817 -115.405 15.405 -111.625
    C 19.993 -107.846 23.762 -103.532 27.473 -99.1
    C 31.185 -94.668 34.84 -90.117 38.478 -85.571
    C 42.116 -81.025 45.736 -76.484 49.335 -71.921
    C 52.934 -67.357 56.511 -62.772 59.99 -58.114
    C 63.469 -53.455 66.85 -48.724 70.059 -43.877
    C 73.269 -39.029 76.307 -34.066 79.049 -28.942
    C 81.791 -23.817 84.237 -18.531 86.225 -13.069
    C 88.213 -7.607 89.743 -1.969 90.625 3.767
    C 91.507 9.503 91.741 15.337 91.461 21.143
    C 91.18 26.948 90.385 32.726 89.067 38.383
    C 87.749 44.041 85.909 49.58 83.548 54.888
    C 81.186 60.196 78.305 65.273 74.948 70.014
    C 71.591 74.755 67.759 79.159 63.527 83.139
    C 59.295 87.118 54.663 90.672 49.729 93.738
    C 44.795 96.804 39.558 99.382 34.125 101.439
    C 28.692 103.497 23.062 105.034 17.342 106.051
    C 11.622 107.067 5.811 107.562 0 107.562
    C -5.811 107.562 -11.622 107.067 -17.342 106.051
    C -23.062 105.034 -28.692 103.497 -34.125 101.439
    C -39.558 99.382 -44.795 96.804 -49.729 93.738
    C -54.663 90.672 -59.295 87.118 -63.527 83.139
    C -67.759 79.159 -71.591 74.755 -74.948 70.014
    C -78.305 65.273 -81.186 60.196 -83.548 54.888
    C -85.909 49.58 -87.749 44.041 -89.067 38.383
    C -90.385 32.726 -91.18 26.948 -91.461 21.143
    C -91.741 15.337 -91.507 9.503 -90.625 3.767
    C -89.743 -1.969 -88.213 -7.607 -86.225 -13.069
    C -84.237 -18.531 -81.791 -23.817 -79.049 -28.942
    C -76.307 -34.066 -73.269 -39.029 -70.059 -43.877
    C -66.85 -48.724 -63.469 -53.455 -59.99 -58.114
    C -56.511 -62.772 -52.934 -67.357 -49.335 -71.921
    C -45.736 -76.484 -42.116 -81.025 -38.478 -85.571
    C -34.84 -90.117 -31.185 -94.668 -27.473 -99.1
    C -23.762 -103.532 -19.993 -107.846 -15.405 -111.625
    C -10.817 -115.405 -5.408 -118.65 0 -118.65
    Z`,ghost:`M 0 -101.99
    C 4.687 -101.99 9.374 -101.656 14.007 -100.959
    C 18.64 -100.262 23.22 -99.203 27.68 -97.766
    C 32.139 -96.329 36.478 -94.516 40.624 -92.336
    C 44.771 -90.156 48.725 -87.611 52.424 -84.736
    C 56.123 -81.862 59.566 -78.658 62.707 -75.183
    C 65.847 -71.707 68.686 -67.959 71.198 -64.003
    C 73.71 -60.048 75.895 -55.886 77.743 -51.581
    C 79.591 -47.276 81.102 -42.828 82.301 -38.295
    C 83.501 -33.763 84.39 -29.146 84.917 -24.492
    C 85.445 -19.839 85.611 -15.15 85.753 -10.461
    C 85.894 -5.772 86.011 -1.084 86.337 3.592
    C 86.662 8.268 87.197 12.932 87.886 17.571
    C 88.576 22.209 89.422 26.823 90.366 31.416
    C 91.311 36.01 92.354 40.584 93.285 45.179
    C 94.215 49.773 95.033 54.389 95.388 59.066
    C 95.743 63.744 95.636 68.482 94.408 72.962
    C 93.181 77.442 90.834 81.663 87.585 84.954
    C 84.336 88.245 80.187 90.605 75.699 91.943
    C 71.211 93.28 66.385 93.595 61.889 92.665
    C 57.392 91.735 53.226 89.56 49.215 86.946
    C 45.204 84.333 41.349 81.279 37.024 80.364
    C 32.698 79.448 27.902 80.671 23.94 83.082
    C 19.977 85.493 16.848 89.093 12.997 91.732
    C 9.146 94.372 4.573 96.051 0 96.051
    C -4.573 96.051 -9.146 94.372 -12.997 91.732
    C -16.848 89.093 -19.977 85.493 -23.94 83.082
    C -27.902 80.671 -32.698 79.448 -37.024 80.364
    C -41.349 81.279 -45.204 84.333 -49.215 86.946
    C -53.226 89.56 -57.392 91.735 -61.889 92.665
    C -66.385 93.595 -71.211 93.28 -75.699 91.943
    C -80.187 90.605 -84.336 88.245 -87.585 84.954
    C -90.834 81.663 -93.181 77.442 -94.408 72.962
    C -95.636 68.482 -95.743 63.744 -95.388 59.066
    C -95.033 54.389 -94.215 49.773 -93.285 45.179
    C -92.354 40.584 -91.311 36.01 -90.366 31.416
    C -89.422 26.823 -88.576 22.209 -87.886 17.571
    C -87.197 12.932 -86.662 8.268 -86.337 3.592
    C -86.011 -1.084 -85.894 -5.772 -85.753 -10.461
    C -85.611 -15.15 -85.445 -19.839 -84.917 -24.492
    C -84.39 -29.146 -83.501 -33.763 -82.301 -38.295
    C -81.102 -42.828 -79.591 -47.276 -77.743 -51.581
    C -75.895 -55.886 -73.71 -60.048 -71.198 -64.003
    C -68.686 -67.959 -65.847 -71.707 -62.707 -75.183
    C -59.566 -78.658 -56.123 -81.862 -52.424 -84.736
    C -48.725 -87.611 -44.771 -90.156 -40.624 -92.336
    C -36.478 -94.516 -32.139 -96.329 -27.68 -97.766
    C -23.22 -99.203 -18.64 -100.262 -14.007 -100.959
    C -9.374 -101.656 -4.687 -101.99 0 -101.99
    Z`,spark:`M 0 -121.5
    C 27.111 -121.5 30.124 -82.339 56.231 -56.231
    C 82.339 -30.124 121.5 -27.111 121.5 0
    C 121.5 27.111 82.339 30.124 56.231 56.231
    C 30.124 82.339 27.111 121.5 0 121.5
    C -27.111 121.5 -30.124 82.339 -56.231 56.231
    C -82.339 30.124 -121.5 27.111 -121.5 0
    C -121.5 -27.111 -82.339 -30.124 -56.231 -56.231
    C -30.124 -82.339 -27.111 -121.5 0 -121.5
    Z`,pentagon:`M 97.493 3.787
    C 96.447 6.977 95.458 10.067 94.47 13.091
    C 93.481 16.116 92.528 19.077 91.574 22.002
    C 90.621 24.928 89.684 27.821 88.746 30.708
    C 87.807 33.595 86.87 36.475 85.928 39.38
    C 84.987 42.284 84.03 45.207 83.067 48.187
    C 82.103 51.167 81.108 54.19 80.102 57.31
    C 79.097 60.429 78.043 63.62 76.969 66.954
    C 75.895 70.288 75.055 74.027 73.573 77.36
    C 72.092 80.694 70.481 84.126 68.152 86.83
    C 65.823 89.534 63.008 91.74 59.849 93.357
    C 56.689 94.974 53.086 95.817 49.478 96.354
    C 45.87 96.891 41.955 96.494 38.406 96.508
    C 34.858 96.523 31.443 96.517 28.127 96.508
    C 24.811 96.5 21.599 96.514 18.443 96.508
    C 15.288 96.503 12.196 96.511 9.132 96.508
    C 6.068 96.506 3.034 96.508 0 96.508
    C -3.034 96.508 -6.068 96.506 -9.132 96.508
    C -12.196 96.511 -15.288 96.503 -18.443 96.508
    C -21.599 96.514 -24.811 96.5 -28.127 96.508
    C -31.443 96.517 -34.858 96.523 -38.406 96.508
    C -41.955 96.494 -45.87 96.891 -49.478 96.354
    C -53.086 95.817 -56.689 94.974 -59.849 93.357
    C -63.008 91.74 -65.823 89.534 -68.152 86.83
    C -70.481 84.126 -72.092 80.694 -73.573 77.36
    C -75.055 74.027 -75.895 70.288 -76.969 66.954
    C -78.043 63.62 -79.097 60.429 -80.102 57.31
    C -81.108 54.19 -82.103 51.167 -83.067 48.187
    C -84.03 45.207 -84.987 42.284 -85.928 39.38
    C -86.87 36.475 -87.807 33.595 -88.746 30.708
    C -89.684 27.821 -90.621 24.928 -91.574 22.002
    C -92.528 19.077 -93.481 16.116 -94.47 13.091
    C -95.458 10.067 -96.447 6.977 -97.493 3.787
    C -98.539 0.597 -99.668 -2.702 -100.716 -6.133
    C -101.764 -9.564 -103.318 -13.235 -103.735 -16.847
    C -104.152 -20.459 -104.073 -24.094 -103.242 -27.531
    C -102.411 -30.969 -100.926 -34.228 -98.842 -37.154
    C -96.757 -40.081 -93.673 -42.458 -90.884 -44.792
    C -88.096 -47.125 -84.972 -49.1 -82.174 -51.12
    C -79.376 -53.14 -76.702 -55.104 -74.075 -57.004
    C -71.447 -58.905 -68.9 -60.769 -66.381 -62.594
    C -63.862 -64.42 -61.388 -66.224 -58.924 -68.012
    C -56.46 -69.801 -54.011 -71.58 -51.553 -73.367
    C -49.095 -75.155 -46.625 -76.944 -44.125 -78.764
    C -41.625 -80.585 -39.085 -82.418 -36.491 -84.311
    C -33.897 -86.203 -31.235 -88.117 -28.488 -90.125
    C -25.741 -92.133 -22.924 -94.335 -19.919 -96.351
    C -16.913 -98.367 -13.809 -100.865 -10.437 -102.186
    C -7.066 -103.506 -3.534 -104.213 0 -104.213
    C 3.534 -104.213 7.066 -103.506 10.437 -102.186
    C 13.809 -100.865 16.913 -98.367 19.919 -96.351
    C 22.924 -94.335 25.741 -92.133 28.488 -90.125
    C 31.235 -88.117 33.897 -86.203 36.491 -84.311
    C 39.085 -82.418 41.625 -80.585 44.125 -78.764
    C 46.625 -76.944 49.095 -75.155 51.553 -73.367
    C 54.011 -71.58 56.46 -69.801 58.924 -68.012
    C 61.388 -66.224 63.862 -64.42 66.381 -62.594
    C 68.9 -60.769 71.447 -58.905 74.075 -57.004
    C 76.702 -55.104 79.376 -53.14 82.174 -51.12
    C 84.972 -49.1 88.096 -47.125 90.884 -44.792
    C 93.673 -42.458 96.757 -40.081 98.842 -37.154
    C 100.926 -34.228 102.411 -30.969 103.242 -27.531
    C 104.073 -24.094 104.152 -20.459 103.735 -16.847
    C 103.318 -13.235 101.764 -9.564 100.716 -6.133
    C 99.668 -2.702 98.539 0.597 97.493 3.787
    Z`,octopus:`M 0 -101.822
    C 3.747 -101.822 7.493 -101.605 11.213 -101.163
    C 14.934 -100.722 18.627 -100.055 22.265 -99.161
    C 25.903 -98.267 29.485 -97.145 32.981 -95.797
    C 36.476 -94.45 39.885 -92.878 43.176 -91.09
    C 46.468 -89.302 49.642 -87.297 52.669 -85.09
    C 55.696 -82.884 58.575 -80.475 61.279 -77.882
    C 63.982 -75.29 66.51 -72.514 68.836 -69.578
    C 71.162 -66.642 73.286 -63.546 75.185 -60.317
    C 77.083 -57.089 78.757 -53.727 80.186 -50.266
    C 81.616 -46.804 82.803 -43.241 83.732 -39.613
    C 84.66 -35.984 85.331 -32.29 85.749 -28.568
    C 86.167 -24.846 86.332 -21.095 86.208 -17.35
    C 86.084 -13.605 85.671 -9.866 85.03 -6.185
    C 84.389 -2.504 83.519 1.118 82.706 4.811
    C 81.894 8.504 81.138 12.268 81.544 15.9
    C 81.95 19.532 83.518 23.032 85.732 26.015
    C 87.946 28.997 90.806 31.463 93.636 33.932
    C 96.466 36.401 99.267 38.874 101.723 41.705
    C 104.179 44.536 106.291 47.725 107.343 51.246
    C 108.394 54.766 108.386 58.619 107.526 62.244
    C 106.667 65.87 104.956 69.268 102.524 72.064
    C 100.093 74.86 96.941 77.054 93.453 78.293
    C 89.966 79.531 86.144 79.814 82.475 79.273
    C 78.806 78.732 75.29 77.367 71.948 75.616
    C 68.607 73.866 65.438 71.73 61.888 70.879
    C 58.337 70.028 54.404 70.461 51.594 72.487
    C 48.784 74.513 47.096 78.131 45.343 81.561
    C 43.59 84.99 41.772 88.23 39.296 90.955
    C 36.819 93.679 33.683 95.888 30.136 96.932
    C 26.589 97.975 22.63 97.853 19.205 96.633
    C 15.78 95.413 12.89 93.095 9.778 90.799
    C 6.666 88.503 3.333 86.229 0 86.229
    C -3.333 86.229 -6.666 88.503 -9.778 90.799
    C -12.89 93.095 -15.78 95.413 -19.205 96.633
    C -22.63 97.853 -26.589 97.975 -30.136 96.932
    C -33.683 95.888 -36.819 93.679 -39.296 90.955
    C -41.772 88.23 -43.59 84.99 -45.343 81.561
    C -47.096 78.131 -48.784 74.513 -51.594 72.487
    C -54.404 70.461 -58.337 70.028 -61.888 70.879
    C -65.438 71.73 -68.607 73.866 -71.948 75.616
    C -75.29 77.367 -78.806 78.732 -82.475 79.273
    C -86.144 79.814 -89.966 79.531 -93.453 78.293
    C -96.941 77.054 -100.093 74.86 -102.524 72.064
    C -104.956 69.268 -106.667 65.87 -107.526 62.244
    C -108.386 58.619 -108.394 54.766 -107.343 51.246
    C -106.291 47.725 -104.179 44.536 -101.723 41.705
    C -99.267 38.874 -96.466 36.401 -93.636 33.932
    C -90.806 31.463 -87.946 28.997 -85.732 26.015
    C -83.518 23.032 -81.95 19.532 -81.544 15.9
    C -81.138 12.268 -81.894 8.504 -82.706 4.811
    C -83.519 1.118 -84.389 -2.504 -85.03 -6.185
    C -85.671 -9.866 -86.084 -13.605 -86.208 -17.35
    C -86.332 -21.095 -86.167 -24.846 -85.749 -28.568
    C -85.331 -32.29 -84.66 -35.984 -83.732 -39.613
    C -82.803 -43.241 -81.616 -46.804 -80.186 -50.266
    C -78.757 -53.727 -77.083 -57.089 -75.185 -60.317
    C -73.286 -63.546 -71.162 -66.642 -68.836 -69.578
    C -66.51 -72.514 -63.982 -75.29 -61.279 -77.882
    C -58.575 -80.475 -55.696 -82.884 -52.669 -85.09
    C -49.642 -87.297 -46.468 -89.302 -43.176 -91.09
    C -39.885 -92.878 -36.476 -94.45 -32.981 -95.797
    C -29.485 -97.145 -25.903 -98.267 -22.265 -99.161
    C -18.627 -100.055 -14.934 -100.722 -11.213 -101.163
    C -7.493 -101.605 -3.747 -101.822 0 -101.822
    Z`,flower:`M 0 -110.293
    C 11.009 -110.293 22.018 -104.288 28.19 -96.282
    C 34.362 -88.275 35.696 -78.267 37.594 -71.441
    C 39.492 -64.616 41.953 -60.973 45.296 -58.544
    C 48.64 -56.115 52.865 -54.9 59.942 -55.204
    C 67.02 -55.508 76.951 -57.332 86.473 -53.937
    C 95.995 -50.541 105.108 -41.926 108.51 -31.456
    C 111.912 -20.986 109.603 -8.66 103.895 -0.316
    C 98.188 8.028 89.082 12.39 83.177 16.304
    C 77.272 20.218 74.568 23.685 73.291 27.615
    C 72.014 31.545 72.164 35.939 74.641 42.576
    C 77.117 49.214 81.92 58.095 81.633 68.2
    C 81.346 78.305 75.969 89.634 67.063 96.105
    C 58.156 102.576 45.72 104.189 36.021 101.339
    C 26.322 98.489 19.359 91.177 13.812 86.77
    C 8.265 82.364 4.132 80.864 0 80.864
    C -4.132 80.864 -8.265 82.364 -13.812 86.77
    C -19.359 91.177 -26.322 98.489 -36.021 101.339
    C -45.72 104.189 -58.156 102.576 -67.063 96.105
    C -75.969 89.634 -81.346 78.305 -81.633 68.2
    C -81.92 58.095 -77.117 49.214 -74.641 42.576
    C -72.164 35.939 -72.014 31.545 -73.291 27.615
    C -74.568 23.685 -77.272 20.218 -83.177 16.304
    C -89.082 12.39 -98.188 8.028 -103.895 -0.316
    C -109.603 -8.66 -111.912 -20.986 -108.51 -31.456
    C -105.108 -41.926 -95.995 -50.541 -86.473 -53.937
    C -76.951 -57.332 -67.02 -55.508 -59.942 -55.204
    C -52.865 -54.9 -48.64 -56.115 -45.296 -58.544
    C -41.953 -60.973 -39.492 -64.616 -37.594 -71.441
    C -35.696 -78.267 -34.362 -88.275 -28.19 -96.282
    C -22.018 -104.288 -11.009 -110.293 0 -110.293
    Z`};var Fn="circle";function $(t,e,o=0,n=ie){let r;function s(){return r||(r=Nn(Mn[t],t==="circle"),Object.freeze(r.radii),Object.freeze(r.safeRadii)),r}return Object.freeze({id:t,color:e,faceY:o,travel:Object.freeze(n),zoom:1,shiftY:0,get radii(){return s().radii},get safeRadii(){return s().safeRadii}})}var Vi=[$("circle",ro),$("triangle","orange",.09,[.51,.51]),$("diamond","green",0,[.64,.57]),$("squircle","purple"),$("capsule","pink",0,[.74,.52]),$("hexagon","turquoise"),$("pebble","brown"),$("cloud","blue",0,[.67,.61]),$("droplet","turquoise",.06,[.57,.53]),$("ghost","purple",-.05,[.67,.64]),$("spark","red",0,[.45,.41]),$("pentagon","pink",.04,[.69,.63]),$("octopus","orange",-.06,[.61,.62]),$("flower","amber",.01,[.4,.35])],Xi=ut(Vi);function Gn(t){let e=typeof t=="string"?Xi(t):t;if(!e||typeof e!="object")throw new TypeError("Invalid shape");return{shape:On(e),color:e.color??ro}}z();function Hn(t,e){function o(){t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.enable(t.DITHER),t.disable(t.CULL_FACE),t.disable(t.SCISSOR_TEST),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.RASTERIZER_DISCARD),t.disable(t.SAMPLE_COVERAGE),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.drawBuffers([t.BACK]),t.readBuffer(t.BACK),e.bind()}function n(){o(),t.useProgram(null),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.bindBuffer(t.PIXEL_UNPACK_BUFFER,null),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0);for(let s=2;s>=0;s--)t.activeTexture(t.TEXTURE0+s),t.bindSampler(s,null),t.bindTexture(t.TEXTURE_2D,null)}function r(s){n();try{return s()}finally{n(),e.bind()}}return{run:r,target:o}}z();_t();z();var Un=`#version 300 es
precision highp float;

const int RADIAL_SAMPLES = ${U};
const float TAU = ${Y};
const float ANTIALIAS_HALF_WIDTH = 0.69;
const float MIN_PIXEL_WIDTH = 1e-6;
const float ANGLE_EPSILON = 1e-8;

in vec2 p;
uniform vec4 radii[RADIAL_SAMPLES / 4];
uniform vec3 ink;
out vec4 result;

float coverage(float distanceToEdge) {
  vec2 gradient = vec2(dFdx(distanceToEdge), dFdy(distanceToEdge));
  float w = ANTIALIAS_HALF_WIDTH * max(length(gradient), MIN_PIXEL_WIDTH);
  return 1.0 - smoothstep(-w, w, distanceToEdge);
}

float sampleAt(int index) {
  int wrapped = index & (RADIAL_SAMPLES - 1);
  return radii[wrapped >> 2][wrapped & 3];
}

float radiusAt(vec2 v) {
  float sampleIndex = atan(v.y, v.x + ANGLE_EPSILON) * (float(RADIAL_SAMPLES) / TAU);
  int i = int(floor(sampleIndex));
  float t = fract(sampleIndex);
  float a = sampleAt(i - 1);
  float b = sampleAt(i);
  float c = sampleAt(i + 1);
  float d = sampleAt(i + 2);

  float m0 = 0.5 * (c - a);
  float m1 = 0.5 * (d - b);
  float quadratic = 3.0 * (c - b) - 2.0 * m0 - m1;
  float cubic = 2.0 * (b - c) + m0 + m1;
  return b + t * (m0 + t * (quadratic + t * cubic));
}

void main() {
  float mask = coverage(length(p) - radiusAt(p));
  result = vec4(ink, 1.0) * mask;
}
`;It();var Ki=1.125;function he(t,e){let o,{place:n,path:r,drawPath:s}=e;function a(l,f,i){let{transform:c,eyes:d,body:{radii:u}}=l,E=Ct*f/Math.min(c.scaleX,c.scaleY);function p(){i&&t.bindVertexArray(null)}return{body(h){i?.(),o??(o=it(t,ct,Un));let A=o,T=Math.max(...u)*Ki+E;n(A,c,f),A.set("bounds",0,0,T,T),A.setArray("radii",u,4),A.set("ink",...h),t.drawArrays(t.TRIANGLE_STRIP,0,4),p()},eyes(h){if(d.length){i?.(),n(r,c,f);for(let A of d)s(A.points,h,E);p()}}}}return{prepare:a,dispose:()=>o?.dispose()}}var zn=Symbol("material");function ji(t){return(e,o)=>{let n=Hn(e,o),r=he(e,o),s=[r.dispose];function a(){let i=[];for(let c of s.reverse())try{c()}catch(d){i.push(d)}if(s.length=0,i.length)throw new AggregateError(i,"Material cleanup failed")}let l=n.run(()=>{try{let i=t({gl:e,onDispose(c){if(typeof c!="function")throw new TypeError("Expected a material cleanup function");s.push(c)}});if(typeof i?.dispose=="function"&&s.push(()=>i.dispose?.()),typeof i?.drawBody!="function")throw new TypeError("Expected create() to return a renderer with drawBody()");for(let c of["dispose","release"])if(i[c]!==void 0&&typeof i[c]!="function")throw new TypeError(`Expected a material ${c} function`);return i}catch(i){try{a()}catch(c){throw new AggregateError([i,c],"Material creation and cleanup failed")}throw i}});return{drawBody(i,c,d,u){let{settings:E,owner:p,clock:h,size:A,still:T,contact:m}=u;if(E.type!=="custom")throw new Error("Expected custom material settings");n.run(()=>l.drawBody({instance:p,options:E.options,clock:h,size:A,still:T,pixel:d,contact:m,viewExtent:3.05,frame:i,colors:c,paint:r.prepare(i,d,n.target)}))},release(i){l.release&&n.run(()=>l.release?.(i))},dispose(){n.run(a)}}}}function Bn(t){Tt(t,["name","defaults","create","contact"],"material");let{name:e="custom",contact:o=!1,defaults:n,create:r}=t;if(typeof o!="boolean"||typeof r!="function")throw new TypeError("Expected a material create function and optional contact flag");let s=ji(r),a={type:"custom",name:e,contact:o,[zn]:s};if(n===void 0)return Object.freeze({...a,options:Object.freeze({})});eo(n,"material defaults");let l=Object.keys(n);function f(i){return Object.freeze({...a,options:Object.freeze(i),with(c){return j(c,l,"material options"),f({...i,...c})}})}return f({...n})}function Ht(t){return t[zn]}function Wn(t,e){let o=he(t,e);return{drawBody(n,r,s){let a=o.prepare(n,s);a.body(r.body),a.eyes(r.eyes)},dispose:o.dispose}}var Yt="flat",Oe={type:Yt},wo={flat:Oe,plush:{type:"plush",brush:!1},sticker:{type:"sticker"},matrix:{type:"matrix"}},Ta={type:"plush",brush:!0},Ca={plush:()=>Promise.resolve().then(()=>(Pr(),wr)).then(t=>t.createPlush),sticker:()=>Promise.resolve().then(()=>(zr(),Ur)).then(t=>t.createSticker),matrix:()=>Promise.resolve().then(()=>(jr(),Kr)).then(t=>t.createMatrix)},Zr=new Map;function $r(t){if(typeof t=="string")return Object.hasOwn(wo,t)?wo[t]:void 0;if(t?.type==="custom"&&typeof Ht(t)=="function")return t;if(t?.type==="plush"){if(j(t,["type","brush"],"plush"),t.brush!==void 0&&typeof t.brush!="boolean")throw new TypeError("Expected a boolean for plush.brush");return t.brush?Ta:wo.plush}}function Po(t){return t.type==="custom"?t.contact:t.type==="plush"&&t.brush}function Qr(t){if(t.type==="custom")return Ht(t);let{type:e}=t;return e==="flat"?Wn:Zr.get(e)??Ca[e]().then(o=>(Zr.set(e,o),o))}function Jr(t,e){if(t===e)return!0;if(t.type!=="custom"||e.type!=="custom"||Ht(t)!==Ht(e))return!1;let o=t.options,n=e.options;return Object.keys(o).every(r=>Object.is(Reflect.get(o,r),Reflect.get(n,r)))}z();B();var _a=21,Ia=15,Sa=.07,De={yaw:0,pitch:0,mix:0,spin:0,wander:1,blink:1};function ts(t,e,o){return o===0?De:{...De,yaw:t/o*_a,pitch:e/o*-Ia,mix:o,wander:L(1,Sa,o)}}function es({yaw:t,pitch:e,roll:o},n){return{yaw:L(t,n.yaw,n.mix)-n.spin,pitch:L(e,n.pitch,n.mix),roll:o}}var xa={natural:{time:1,energy:1,soft:[]},focus:{time:.81,energy:.84,soft:["startle","hop"]},curious:{time:1.08,energy:1.11,soft:["hop"]},unsure:{time:1.09,energy:.88,soft:["work","startle","stretch"]},smile:{time:.96,energy:.96,soft:["think","shake","startle","wink","stretch"]},surprise:{time:.9,energy:.9,soft:["idle","think","speak","nod","shake","laugh"]},concern:{time:1.18,energy:.78,soft:["work","startle","laugh"]},firm:{time:.94,energy:.91,soft:[]},drowsy:{time:1.24,energy:.76,soft:["nod","tilt"]}},va=.68,ya=1.08;function Oo(t,e,o,n=!0){let r=ae(t),s=r?.preset??le(t),a=xa[s],l=a.soft.some(f=>f===e);return{expression:s,blink:r?.blink,gain:n?(o?1:r?.amplitude??a.energy)*(l?va:1):1,time:o||!n?1:(r?.durationScale??a.time)*(l?ya:1)}}z();B();var Mo=.36,Ra=.09,os=1-Mo,La=.23,Na=.64,Rt={smileBend:.08,smileWidth:.06,round:.14,height:.22,gap:.035},Me={minWidth:.283,height:.092,widthScale:.98,tiltScale:.22},Do={scale:.94,bend:.89},ns=tt(.417,.108,0,-.08,.019),ga=rt(.404,.1,8,.071,.044),ba=rt(.29,.086,5,.012,.052),wa={x:0,y:0,turn:0,squash:0,scale:1,ground:0},Pa=.582,Oa=rt(.433,.106,0,-.097,.018),Da={reach:tt(.405,.105,0,-.028,.021),grin:tt(.411,.11,0,.083,.007),peek:tt(.336,.096,0,-.026,.04)};function rs(t,e,o){let{look:n}=t,{expression:r,gain:s}=e,{progress:a,duration:l,elapsed:f,takeover:i}=o,c=(x,R,y,w)=>pt(a,x,R,y,w),d=(x=0,R=1)=>(1-Math.cos(Y*(R*a+x)))/2,u=t.stance??wa,E=t.stance?c(0,La,Na,1):1,p=i*E,h=1-p;function A({x=0,y:R=0,turn:y=0,squash:w=0,scale:M=1,ground:O=u.ground},X=t.stance?i:1){let W=O==="plant";if(W&&a===0)return;let _=W?t.footOffset?.()??0:u.y*h;g.stance={x:x*s+u.x*h,y:R*s+_,turn:y*s+u.turn*h,squash:w*s+u.squash*h,scale:L(1,M,s)*L(u.scale,1,p),ground:W?1:L(u.ground,O,X*E)}}function T(x,R,y=1,w=g.gaze.roll){let{gaze:M}=g;g.gaze={yaw:L(M.yaw,x,y),pitch:L(M.pitch,R,y),roll:L(M.roll,w,y)}}function m(x){let{eyes:R}=g;g.eyes=[x(R[0],0),x(R[1],1)]}function C(x,R=0){m(y=>{if(r==="smile")return{...y,bend:(y.bend??0)*(1+Rt.smileBend*x),width:y.width*(1+Rt.smileWidth*x)};let w=r==="surprise";return{...y,width:y.width*(1+(w?Rt.round:R)*x),height:y.height*(1+(w?Rt.round:Rt.height)*x)}}),g.gap+=Rt.gap*x}function I(x,R,y){if(y==="wink"){if(r==="smile"||r==="drowsy"||r==="unsure"){let w=ba[R];return{...w,dy:(x.dy??0)+(w.dy??0)}}return ga[R]}if(y!=="blink")return Da[y];if(e.blink){let w=e.blink(x,R===0?"left":"right");if(!Ft(w))throw new RangeError("Invalid blink target");return w}return r==="smile"?{...x,width:x.width*Do.scale,height:x.height*Do.scale,bend:(x.bend??0)*Do.bend}:r==="drowsy"?{...ns,dy:(x.dy??0)+(ns.dy??0)}:tt(Math.max(Me.minWidth,x.width*Me.widthScale),Me.height,x.tilt*Me.tiltScale,0,x.dy)}function N(x,R=-1,y="blink"){x>0&&m((w,M)=>R===-1||M===R?Mt(w,I(w,M,y),x):w)}function v(x,R,y=l){let w=f%y,M=x-Mo*R;return t.suppressBlink?.(M-w)?0:pt(w,M,x,x+Ra*R,x+os*R)*n.blink}let g={gaze:t.gaze,eyes:t.eyes,gap:t.gap,stance:u,look:n,expression:r,get direction(){if(t.direction===void 0)throw new TypeError("Only actions have a direction");return t.direction},level:t.level,input:t.input??0,idleOffset:t.idleOffset??0,gain:s,bump:c,wave:d,move:A,aim:T,changeEyes:m,liftEyes:C,shut:N,blink:v,scheduleBlink(x){j(x,["at","duration"],"blink");let R=st(x.duration,"blink duration",Number.MIN_VALUE,l),y=st(x.at,"blink peak",R*Mo,l-R*os);N(v(y,R))},rest(){g.eyes=Oa,g.gap=Pa}};return g}var Ma=.41;function G(t){let{id:e,duration:o,poster:n,loop:r=!0,follow:s=!1,takeover:a=0,adapt:l=!0}=t;function f(c,d){let u=Math.max(0,c),E=(r?u%o:Math.min(u,o))/o,p=Oo(d.character,e,r,l),h=rs(d,p,{progress:E,duration:o,elapsed:u,takeover:a});s&&(h.gaze=es(h.gaze,d.look)),t.pose(E,h);let{gaze:A,gap:T,eyes:m,stance:C}=h;return{gaze:A,gap:T,eyes:m,stance:C}}function i(c){return o*Oo(c,e,r,l).time}return{id:e,duration:o,durationFor:i,follow:s,pose:f,posterFor:c=>n*(c?i(c):o),morph:t.morph,handoffLimit:t.handoffLimit??Ma,allowActions:t.allowActions??!0,direction:t.direction,protectBlink:t.protectBlink}}var Fa=Symbol("clip");function Fo(t,e){return t?.kind===e?t[Fa]:void 0}var Fe={yaw:29,pitch:6,roll:2,retainPitch:.53},Ge={x:.069,y:-.017,turn:3.5,squash:-.015},ss=G({id:"glance",duration:.74,morph:.305,poster:.4,loop:!1,takeover:.33,direction:"opposite",pose(t,e){let o=e.direction,n=e.bump(0,.271,.498,.868),r=e.bump(.1,.318,.523,.963)-.073*e.bump(.75,.889,.889,1);e.aim(Fe.yaw*o,e.gaze.pitch*Fe.retainPitch+Fe.pitch,n,Fe.roll*o),e.move({x:Ge.x*r*o,y:Ge.y*r,turn:Ge.turn*r*o,squash:Ge.squash*r,ground:0}),e.expression==="curious"&&e.liftEyes(.66*e.bump(.03,.16,.26,.49))}});B();var Ga=.232,Ha=.468,Go=.08,is={x:.041,y:-.218},ka=.015,Ho={coil:-1.6,flight:4.8,land:-1.9},cs={rise:9,land:-3.5},Kt={coil:.119,push:-.039,stretch:-.034,land:.101,rebound:-.019},as=G({id:"hop",duration:.86,morph:.21,poster:.47,loop:!1,takeover:.82,pose(t,e){let o=e.bump(0,.141,.146,.305),n=e.bump(.158,.322,.322,.452),r=e.bump(.626,.769,.769,.903),s=e.bump(.811,.909,.909,1),a=V((t-Ga)/Ha),l=Math.min(a,1-a),f=l<Go?l**2*(2-l/Go)/Go:l,i=4*f*(1-f),c=e.bump(.05,.25,.355,.716),d=e.bump(.514,.621,.63,.767);if(e.aim(e.gaze.yaw,e.gaze.pitch+cs.rise*c+cs.land*r),e.move({x:is.x*i,y:is.y*i,turn:Ho.coil*o+Ho.flight*i+Ho.land*r,squash:Kt.coil*o+Kt.push*n+Kt.stretch*d+Kt.land*r+Kt.rebound*s,ground:1-i}),e.expression==="smile"){let u=ka*e.bump(.161,.355,.55,.715);e.changeEyes(E=>({...E,bend:(E.bend??0)+u}))}}});var Ua=.157,za=.205,ko={x:.012,turn:.93,yaw:4.5},ls={squash:.019,pitch:1.7},fs=G({id:"idle",duration:7.6,morph:.3,poster:0,follow:!0,pose(t,e){let o=.62*e.wave(0,2)+.38*e.wave(0,3),n=e.bump(.12,.19,.337,.43)-e.bump(.635,.68,.81,.93);e.move({x:ko.x*n,turn:ko.turn*n,squash:-ls.squash*o,ground:1}),e.aim(e.gaze.yaw+ko.yaw*n*e.look.wander,e.gaze.pitch+ls.pitch*o*e.look.wander),e.shut(e.blink(1.86+e.idleOffset,Ua)+e.blink(5.93-e.idleOffset,za))}});B();var jt={width:.092,height:.017,bend:.048,bounce:.018,gap:.702},us={rest:9,lift:5},ds={first:-3.8,second:3},ps={beat:.075,grin:-.032},Es=G({id:"laugh",duration:1.05,morph:.24,poster:.23,loop:!1,takeover:.51,protectBlink:{until:.8},pose(t,e){let o=e.bump(0,.169,.636,.991),n=e.bump(.054,.222,.236,.379),r=.67*e.bump(.339,.501,.523,.713),s=n+r,l=(e.expression==="concern"?.36:e.expression==="firm"?.67:.92)*o;e.shut(l,-1,"grin"),e.changeEyes(f=>({...f,width:f.width+jt.width*l,height:f.height+jt.height*l,bend:(f.bend??0)+jt.bend*l+jt.bounce*s})),e.gap=L(e.gap,jt.gap,l),e.aim(0,us.rest+us.lift*s,l,0),e.move({turn:ds.first*n+ds.second*r,squash:ps.beat*s+ps.grin*o,ground:"plant"})}});B();var Ba=.148,Uo={x:-.043,turn:-5.1,scale:1.054},Zt={x:-.037,y:.009,turn:-3.6,squash:.024,scale:.032},hs={rest:.42,extra:.31},Wa=.013,$t={yaw:-4.5,lean:-3.5,pitch:1,breath:.95,roll:1.5},ms=G({id:"listen",duration:4.8,morph:.26,poster:.55,pose(t,e){let o=.74*e.bump(.04,.142,.22,.38)+e.bump(.43,.48,.65,.78)+.61*e.bump(.79,.836,.86,.98),n=L(o,e.level??0,e.input),r=e.wave(0,2);e.aim($t.yaw+$t.lean*n,$t.pitch+$t.breath*r,.96,$t.roll),e.liftEyes(hs.rest+hs.extra*n),e.move({x:Uo.x+Zt.x*n,y:Zt.y*n,turn:Uo.turn+Zt.turn*n,squash:Zt.squash*n-Wa*r,scale:Uo.scale+Zt.scale*n}),e.shut(e.blink(1.94,Ba)*(1-n))}});var zo={anticipation:4,dip:-22,settle:3},qa=2.1,He={dip:.114,focus:.013,anticipation:-.013,settle:-.019},As=G({id:"nod",duration:.62,morph:.235,handoffLimit:.48,poster:.38,loop:!1,takeover:.12,pose(t,e){let o=e.bump(.083,.351,.412,.79),n=e.bump(.016,.32,.37,.74),r=e.bump(0,.105,.105,.21),s=e.bump(.611,.786,.786,1);e.aim(e.gaze.yaw,e.gaze.pitch+zo.anticipation*r+zo.dip*n+zo.settle*s);let a=e.expression==="focus"?He.focus*e.bump(.11,.33,.4,.58):0,l=e.expression==="smile"?qa*e.bump(.06,.32,.5,.91):0;e.expression==="drowsy"&&e.shut(.76*e.bump(.08,.36,.45,.73));let f=He.dip*o+a+He.anticipation*r+He.settle*s;e.move({turn:l,squash:f,ground:"plant"})}});var ke={yaw:25,curiousYaw:28,pitch:16,roll:-3},Qt={x:-.065,y:.112,turn:-3,squash:.102,shrink:.05},Ue={x:.179,y:-.053,turn:9.4,squash:-.019},Va=.49,Ts=G({id:"peek",duration:1.46,morph:.24,poster:.48,loop:!1,direction:"same",takeover:.66,protectBlink:{until:.55},pose(t,e){let o=e.bump(0,.19,.25,.6),n=e.bump(.235,.501,.659,.98),r=e.bump(.303,.551,.697,1),s=e.bump(.044,.154,.2,.297),a=e.bump(.061,.171,.34,.477),l=e.bump(.169,.335,.692,.916),f=e.direction,i=e.expression==="curious",c=i?0:e.expression==="unsure"?1:+(f>0);e.shut(s,c,"peek"),e.shut(a,1-c,"peek"),e.aim((i?ke.curiousYaw:ke.yaw)*f,ke.pitch,l,ke.roll*f),e.move({x:(Qt.x*o+Ue.x*n)*f,y:Qt.y*o+Ue.y*n,turn:(Qt.turn*o+Ue.turn*r)*f,squash:Qt.squash*o+Ue.squash*n,scale:1-Qt.shrink*o,ground:Va})}});B();var Xa=.023,ze={yaw:19,pitch:-3,concern:-6,centering:.72},Bo={x:.082,turn:5.25,squash:.024};function Cs(t){return pt(t,0,.154,.154,.3)-.87*pt(t,.195,.37,.37,.508)+.51*pt(t,.366,.553,.553,.715)-.26*pt(t,.563,.748,.748,.95)}var _s=G({id:"shake",duration:.96,morph:.27,poster:.155,loop:!1,direction:"same",takeover:.46,pose(t,e){let o=e.direction*Cs(t),n=Xa*Math.sin(Math.PI*t),r=e.direction*Cs(t+n),s=e.bump(0,.14,.77,1);e.aim(e.gaze.yaw*(1-ze.centering*s)+ze.yaw*r*e.gain,e.gaze.pitch+ze.pitch*s+(e.expression==="concern"?ze.concern*s:0),1,e.gaze.roll*(e.expression==="firm"?1-s:1)),e.move({x:Bo.x*o,turn:Bo.turn*o,squash:Bo.squash*s,ground:"plant"})}});z();B();var Is=.415,Wo={yaw:-4,pitch:-13,roll:1},qo={x:-.044,turn:-9.5,squash:.142},Vo={pitch:1.5,turn:1.4,squash:.059},Ss=G({id:"sleep",duration:4.4,morph:.46,poster:.2,allowActions:!1,pose(t,e){let o=F(t,0,Is)-F(t,Is,1),n=Math.sin(Y*t);e.rest(),e.aim(Wo.yaw,Wo.pitch+Vo.pitch*o,1,Wo.roll),e.move({x:qo.x,turn:qo.turn+Vo.turn*n,squash:qo.squash-Vo.squash*o,ground:1})}});B();var Ya=.196,Ka=.18,ja=6.4,Za=2,Xo={yaw:2.2,pitch:4,lift:.21},Yo={yaw:-1.5,pitch:-2.6,lift:.09},xs={turn:.46,scale:.009},Be={x:.032,turn:1.55,squash:-.009,scale:.017},We={x:.008,turn:.42,squash:-.005,scale:.012},vs=G({id:"speak",duration:5.2,morph:.32,poster:.18,pose(t,e){let o=e.level??0,n=L(e.bump(0,.138,.188,.417),o,e.input),r=(1-e.input)*e.bump(.456,.612,.708,.963);e.aim(Xo.yaw*n+Yo.yaw*r,Za+Xo.pitch*n+Yo.pitch*r,.94,0),e.liftEyes(Xo.lift*n+Yo.lift*r);let s=e.blink(2.28,Ya),a=(1-o)*e.blink(4.02,Ka,ja);e.shut(L(s,a,e.input));let l=L(e.bump(0,.13,.81,1),o,e.input),f=L(e.bump(.016,.166,.21,.455),o,e.input),i=(1-e.input)*e.bump(.472,.648,.721,.974);e.move({x:Be.x*f+We.x*i,turn:xs.turn*l+Be.turn*f+We.turn*i,squash:Be.squash*f+We.squash*i,scale:1+xs.scale*l+Be.scale*f+We.scale*i,ground:1})}});B();var Ko={yaw:8,pitch:6,roll:1},qe={narrow:.27,height:.204,widen:.28,gap:.028},ys={y:.014,squash:.02},Jt={x:-.148,y:-.153,turn:-7.8,squash:-.049,shrink:.077},Ve={x:.015,y:.027,turn:1.1,squash:.024},Rs=G({id:"startle",duration:.7,morph:.29,poster:.29,loop:!1,takeover:.76,protectBlink:{until:.62},pose(t,e){let o=e.bump(0,.077,.077,.163),n=e.bump(.048,.232,.406,.877),r=e.bump(.012,.158,.507,.961),s=e.bump(.64,.81,.81,1);e.aim(Ko.yaw,Ko.pitch,.63*r,Ko.roll),e.expression==="smile"?e.changeEyes(a=>({...a,bend:(a.bend??0)*(1-r),width:a.width*(1-qe.narrow*r),height:a.height+qe.height*r,oval:L(a.oval??0,1,r)})):e.liftEyes(.99*r,qe.widen),e.move({x:Jt.x*n+Ve.x*s,y:Jt.y*n+ys.y*o+Ve.y*s,turn:Jt.turn*n+Ve.turn*s,squash:ys.squash*o+Jt.squash*n+Ve.squash*s,scale:1-Jt.shrink*n,ground:0}),e.expression==="surprise"&&(e.gap+=qe.gap*e.bump(.087,.18,.42,.75))}});var Ls={lift:11,dip:-7},$a=-.084,jo={coil:2.3,bend:-8.6,sigh:1.8},Zo={coil:.071,reach:-.124,sigh:.043},Ns=G({id:"stretch",duration:1.96,morph:.28,poster:.53,loop:!1,takeover:.86,protectBlink:{until:.83},pose(t,e){let o=e.bump(0,.135,.135,.311),n=e.bump(.148,.442,.572,.827),r=e.bump(.307,.583,.616,.88),s=e.bump(.677,.814,.82,1),a=e.bump(.037,.213,.627,.825);e.shut(a,-1,"reach"),e.aim(0,Ls.lift,a,0),e.expression==="drowsy"&&e.aim(e.gaze.yaw,e.gaze.pitch+Ls.dip*e.bump(.71,.806,.832,1)),e.move({x:$a*r,turn:jo.coil*o+jo.bend*r+jo.sigh*s,squash:Zo.coil*o+Zo.reach*n+Zo.sigh*s,ground:"plant"})}});var Qa=.172,Ja=.163,mt={yaw:-21,sweep:40,pitch:24,rise:3,dip:6,roll:-3,twist:6},Lt={x:-.05,travel:.094,y:-.036,turn:-6.2,sweep:13.4,squash:-.012},gs=G({id:"think",duration:5.6,morph:.32,poster:.57,pose(t,e){let o=e.bump(.31,.394,.675,.797),n=e.bump(.325,.459,.691,.867),r=e.bump(.47,.61,.69,.755),s=e.wave(.05,2);e.aim(mt.yaw+mt.sweep*o,mt.pitch+mt.rise*s-mt.dip*r,.94,mt.roll+mt.twist*o),e.move({x:Lt.x+Lt.travel*n,y:Lt.y*s,turn:Lt.turn+Lt.sweep*n,squash:Lt.squash*s}),e.shut(e.blink(1.69,Qa)+e.blink(4.34,Ja))}});var te={yaw:-3,pitch:4.8,curiousPitch:9.2,roll:-3.2,lift:.054},ee={x:.104,y:.018,turn:13,squash:.021,ground:.28},bs=G({id:"tilt",duration:1.08,morph:.27,poster:.47,loop:!1,takeover:.2,pose(t,e){let o=e.bump(.1,.338,.638,.965)-.107*e.bump(0,.104,.104,.212)-.05*e.bump(.771,.889,.889,1),n=e.bump(0,.187,.731,1),r=e.expression==="curious"?te.curiousPitch:te.pitch;if(e.aim(e.gaze.yaw+te.yaw*n,e.gaze.pitch+r*n,1,e.gaze.roll+te.roll*o),e.move({x:ee.x*o,y:ee.y*o,turn:ee.turn*o,squash:ee.squash*o,ground:ee.ground}),e.expression==="unsure"){let s=te.lift*e.bump(.08,.27,.56,.94);e.changeEyes((a,l)=>l===0?{...a,dy:(a.dy??0)-s}:a)}}});var oe={x:.018,y:-.017,turn:3.6,rebound:.52,squash:.012},ws=G({id:"wink",duration:.48,morph:.18,poster:.35,loop:!1,takeover:0,protectBlink:{until:1,tail:.12},pose(t,e){let o=e.bump(.063,.263,.45,.76),n=e.bump(.008,.339,.466,.973),r=e.bump(.7,.837,.837,1),s=e.expression==="unsure"?-1:1;e.shut(o,+(s>0),"wink"),e.move({x:s*oe.x*n,y:oe.y*n,turn:s*(oe.turn*n-oe.rebound*r),squash:oe.squash*o})}});B();var t0=.145,Xe={yaw:-18,sweep:36,pitch:-13,drop:8},$o={x:-.032,turn:-1.8,squash:.047},Ye={x:.075,y:.011,turn:3.9,squash:.022},Ps=G({id:"work",duration:3.2,morph:.36,poster:.315,pose(t,e){let o=.54*F(t,.085,.165)+.46*F(t,.241,.321)-F(t,.376,.444),n=.63*F(t,.524,.594)+.29*F(t,.684,.747)-.92*F(t,.809,.886),r=e.bump(.38,.457,.783,.864),s=e.bump(.109,.35,.36,.526)+e.bump(.53,.756,.8,.967);e.aim(Xe.yaw+Xe.sweep*(o+n),Xe.pitch-Xe.drop*r,.96,0),e.move({x:$o.x+Ye.x*s,y:Ye.y*r,turn:$o.turn+Ye.turn*s,squash:$o.squash+Ye.squash*r,ground:1}),e.shut(e.blink(2.96,t0))}});var Os=[fs,ms,gs,Ps,vs,Ss],Ds=[As,_s,bs,ss,Rs,as,Es,ws,Ts,Ns],i3=Object.freeze(Os.map(({id:t,duration:e,posterFor:o,follow:n})=>Object.freeze({id:t,duration:e,poster:o(),follow:n}))),c3=Object.freeze(Ds.map(({id:t,duration:e,posterFor:o,durationFor:n})=>Object.freeze({id:t,duration:e,posterFor:o,durationFor:n}))),Ms="idle",e0=ut(Ds),o0=ut(Os);function Fs(t){let e=typeof t=="string"?o0(t):Fo(t,"state");if(!e)throw new TypeError("Expected a behavior or built-in state ID");return e}function Nt(t,e){if(e!==void 0&&e!=="left"&&e!=="right")throw new TypeError("Expected left or right");let o=typeof t=="string"?e0(t):Fo(t,"action");if(!o)throw new TypeError("Expected a gesture or built-in action ID");return o}var n0=Nt("nod"),r0=1/30;function Gs(t,e){j(t,["time","accents","ended"],"speech");let{time:o,accents:n,ended:r=!1}=t;if(st(o,"speech time",0),typeof r!="boolean")throw new TypeError("Expected a boolean speech end flag");if(!Array.isArray(n))throw new TypeError("Expected an array of accent times");if(n!==e?.accents){let s=0;for(let a of n)s=st(a,"accent time",s)}return{time:o,accents:n,ended:r}}function Hs(t,e,o){if(!t||t.ended)return;let{accents:n}=t,r=o&&t.time>=o.time-r0,s=r?Math.max(o.time,t.time):t.time,a=r?o.consumed:-1,l=n0.posterFor(e),f=0,i=n.length;for(;f<i;){let d=Math.floor((f+i)/2),u=n[d];u<s||u<=a?f=d+1:i=d}let c=n[f];if(c!==void 0&&c-l<=s){let d=c-l,u=o&&o.time<=d?d:s;return{time:s,consumed:c,start:u}}return{time:s,consumed:a,start:void 0}}var s0=Object.keys({state:!0,shape:!0,expression:!0,view:!0,theme:!0,color:!0,material:!0,size:!0,paused:!0,follow:!0,level:!0,speech:!0,onMaterialError:!0,onRenderStatus:!0}),Qo=320;function i0(t,e){let{state:o=Ms,shape:n=Fn,expression:r=ao,material:s=Yt,theme:a="light",color:l,size:f=Qo,paused:i=!1,follow:c=!1,view:d="auto"}=t;if(a!=="light"&&a!=="dark")throw new TypeError("Expected a light or dark theme");if(typeof i!="boolean"||typeof c!="boolean")throw new TypeError("Expected boolean paused and follow options");st(f,"size",Number.MIN_VALUE);let u=Gn(n),E=Sn(r),p=$r(s);if(!E)throw new TypeError("Invalid expression");if(!p)throw new TypeError("Invalid material");let h=so(l===void 0?u.color:l,a);if(!h)throw new TypeError("Invalid color");let A=xn(E,d),T=e&&fe(e.face.gaze,A.gaze)&&ue(e.face,A);return{state:Fs(o),shape:u.shape,face:T?e.face:A,material:e&&Jr(e.material,p)?e.material:p,colors:e&&En(e.colors,h)?e.colors:h,size:f,paused:i,follow:c}}function Ke(t,e){j(t,s0,"avatar");let{level:o,speech:n,onRenderStatus:r,onMaterialError:s}=t;if(r!==void 0&&typeof r!="function")throw new TypeError("Expected an onRenderStatus function");if(s!==void 0&&typeof s!="function")throw new TypeError("Expected an onMaterialError function");return o!==void 0&&st(o,"level",0,1),{scene:i0(t,e?.scene),level:o,speech:n===void 0?void 0:Gs(n,e?.speech),onRenderStatus:r,onMaterialError:s}}function ks(t,e){return t.paused&&e.paused&&t.state===e.state&&t.face===e.face&&t.shape===e.shape&&t.colors===e.colors&&t.material===e.material&&t.size===e.size}var a0={},c0=a0.env?.DEV,Us=new Set;function Jo(t){c0&&!Us.has(t)&&(Us.add(t),console.warn(`[Bloub] ${t}`))}function je(t,e,o){return t.width===e&&t.height===o?!1:(t.width=e,t.height=o,!0)}z();z();_t();ge();It();function zs(t){let e=t.createVertexArray();if(!e)throw new Error("Unable to allocate a vertex array");let o=new Float32Array(nt*2),n;try{n=it(t,ct,Ir)}catch(i){throw t.deleteVertexArray(e),i}function r(){t.useProgram(null),t.deleteVertexArray(e),n.dispose()}function s(){t.bindVertexArray(e),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA)}function a(i,{scaleX:c,scaleY:d,x:u,y:E,roll:p},h){let A=Math.cos(p),T=Math.sin(p);i.use(),i.set("model",A*c,T*c,-T*d,A*d),i.set("view",u,E,2/(h*t.drawingBufferWidth),-2/(h*t.drawingBufferHeight))}function l(i,c,d){let u=1/0,E=-1/0,p=1/0,h=-1/0;for(let T=0;T<c.length;T++){let{x:m,y:C}=c[T];o[T*2]=m,o[T*2+1]=C,u=Math.min(u,m),E=Math.max(E,m),p=Math.min(p,C),h=Math.max(h,C)}i.use(),i.set("bounds",(u+E)/2,(p+h)/2,(E-u)/2+d,(h-p)/2+d);let A=c.length===nt?o:o.subarray(0,c.length*2);i.setArray("points",A,2),i.set("count",c.length)}function f(i,c,d){l(n,i,d),n.set("tint",...c),t.drawArrays(t.TRIANGLE_STRIP,0,4)}return{bind:s,dispose:r,place:a,drawPath:f,uploadPath:l,path:n}}var gt=class extends Error{constructor(e){super("Material initialization failed",{cause:e})}};function l0(t){if(t.body.radii.length!==U)throw new RangeError("Expected "+U+" radii");for(let e of t.eyes)if(e.points.length===0||e.points.length>nt)throw new RangeError("Expected 1 to "+nt+" eye points")}function Bs(t){let e=zs(t),o=new Map;function n(l){let{create:f,owner:i,onCleanupError:c}=l,d=o.get(f);if(!d){try{d={surface:f(t,e),owners:new Map,releaseDepth:0}}catch(u){throw new gt(u)}o.set(f,d)}return d.owners.set(i,c),d.surface}function r({create:l,owner:f}){let i=o.get(l),c=i?.owners.get(f);if(!(!i||!c)){i.owners.delete(f),i.owners.size===0&&o.delete(l),i.releaseDepth++;try{i.surface.release?.(f)}catch(d){c("release",d)}finally{if(i.releaseDepth--,i.releaseDepth===0&&i.owners.size===0)try{i.surface.dispose()}catch(d){c("dispose",d)}}}}function s(){for(let[l,f]of o)for(let i of f.owners.keys())r({create:l,owner:i});e.dispose()}function a(l,f,i){l0(l);let c=n(i),{drawingBufferWidth:d,drawingBufferHeight:u}=t,E=3.05/Math.min(d,u);e.bind(),t.viewport(0,0,d,u),t.clear(t.COLOR_BUFFER_BIT),c.drawBody(l,f,E,i)}return{draw:a,dispose:s,release:r}}var Ws={alpha:!0,premultipliedAlpha:!0,depth:!1,stencil:!1,antialias:!1},tn=new WeakMap;function qs(t,e){let o=t.canvas,n=new Map,r,s=!1;function a(h){let A=Array.from(n.keys());for(let T of A)if(n.has(T))try{T[h]()}catch(m){reportError(m)}}function l(){for(let h of n.values())h?.transferFromImageBitmap(null)}function f(){s||(s=!0,queueMicrotask(()=>{s=!1,t.isContextLost()&&l()}))}function i(h){h.preventDefault();let A=r;r=void 0,A?.dispose(),l(),a("onLost")}function c(){a("onRestored")}function d(h){let A=o.transferToImageBitmap();try{h.transferFromImageBitmap(A),f()}catch(T){throw A.close(),T}}function u({width:h,height:A},T,m,C,I){if(t.isContextLost())return!1;try{return je(o,h,A),r??(r=Bs(t)),r.draw(m,C,I),t.isContextLost()?!1:(T&&d(T),!0)}catch(N){if(t.isContextLost())return!1;throw N}}function E(){n.size>0||(o.removeEventListener("webglcontextlost",i),o.removeEventListener("webglcontextrestored",c),r?.dispose(),e?.())}function p(h,A,T){let m,C=!1,I={onLost(){m=void 0,T.onLost()},onRestored:T.onRestored};n.set(I,A);function N(){let g=m;m=void 0,g&&r?.release(g)}function v(){if(n.has(I))try{N(),A?.transferFromImageBitmap(null)}finally{n.delete(I),E()}}return{renew(){C=!0},draw(g,x,R){if(!n.has(I))return!1;let{create:y}=R;if(!C&&m?.create===y)return u(h,A,g,x,{...R,owner:m.owner});let w={},M=!1;try{return M=u(h,A,g,x,{...R,owner:w}),M}finally{M?(N(),m={create:y,owner:w},C=!1):r?.release({create:y,owner:w})}},release:N,disconnect:v}}return o.addEventListener("webglcontextlost",i),o.addEventListener("webglcontextrestored",c),{connect:p,releaseIfIdle:E}}function f0(t){let e=t.createElement("canvas").getContext("bitmaprenderer");return window.OffscreenCanvas?.prototype.transferToImageBitmap!==void 0&&e?.transferFromImageBitmap!==void 0}function u0(t){let e=tn.get(t);if(e)return e;if(!f0(t))return;let o=new OffscreenCanvas(1,1).getContext("webgl2",Ws);if(!o)return;let n=qs(o,()=>{tn.delete(t),o.getExtension("WEBGL_lose_context")?.loseContext()});return tn.set(t,n),n}function d0(t,e){let o=u0(t.ownerDocument);if(o)try{let n=t.getContext("bitmaprenderer");return n?o.connect(t,n,e):void 0}finally{o.releaseIfIdle()}}function p0(t,e){let o=t.getContext("webgl2",{...Ws,preserveDrawingBuffer:!0});return o?qs(o).connect(t,null,e):void 0}function Vs(t,e){let o;try{o=d0(t,e)}catch{}return o??p0(t,e)}z();var E0=1.7;function Xs(t){let e=t.ownerDocument.defaultView,o,n=!1,r=null,s=null,a=null;function l(u){let E=u.clientX,p=u.clientY,h=u.pointerType==="touch";if(!h&&u.type==="pointermove"&&(r={x:E,y:p}),!n||!u.isPrimary)return;let A=(u.buttons&1)!==0;s=h&&!A?null:{x:E,y:p,pressed:A},u.type==="pointerdown"&&(a=s)}function f(u){u.pointerType!=="touch"&&(r=null),u.isPrimary&&(s=null,u.type==="pointercancel"&&(a=null))}function i(u){if(n=u,u||(s=null,a=null),o)return;o=new AbortController;let{signal:E}=o;for(let p of["pointermove","pointerdown","pointerup"])e.addEventListener(p,l,{signal:E});e.addEventListener("pointercancel",f,{signal:E}),t.ownerDocument.documentElement.addEventListener("pointerleave",f,{signal:E})}function c(){o?.abort(),o=void 0,s=null,a=null,r=null}function d(u){let E=u?r:null,p=s?.pressed?s:a??s;if(a=null,!E&&!p)return null;let{left:h,top:A,right:T,bottom:m,width:C,height:I}=t.getBoundingClientRect();function N({x,y:R}){return x>=h&&x<T&&R>=A&&R<m}let v=3.05/Math.min(C,I);function g(x,R,y){let w=(x-R)/y-.5;return Math.max(-.5,Math.min(.5,w))*E0}return{gaze:E?{x:g(E.x,h,C),y:g(E.y,A,I)}:null,contact:p&&N(p)?{x:(p.x-h-C/2)*v,y:(p.y-A-I/2)*v,pressed:p.pressed}:null}}return{start:i,stop:c,read:d}}z();z();B();var Et=3.05/2-.065,h0=10,Ys=ft.map(t=>[Math.cos(t),Math.sin(t)]);function Ks(t,e,o){let{radii:n,zoom:r,shiftY:s}=t,{turn:a,squash:l,scale:f,ground:i}=e;if(l<=-1||f<=0||!Object.values(e).every(Number.isFinite))throw new RangeError("Expected a finite pose with positive body dimensions");let c=e.x+(o?.x??0),d=Z(a)+(o?.roll??0),u=Math.cos(d),E=Math.sin(d),p=f*r,h=e.y+s+(o?.y??0);function A(I){let N=p*I,v=p/I,g=0,x=0,R=0,y=0,w=0;for(let O=0;O<n.length;O++){let X=n[O],W=X*Ys[O][0]*N,_=X*Ys[O][1],S=_*v,D=W*u-S*E,H=W*E+S*u;g=Math.min(g,D),x=Math.max(x,D),R=Math.min(R,H),y=Math.max(y,H),w=Math.max(w,_)}w*=r;let M=h+(w-y)*i;return{left:g,right:x,low:R,high:y,lift:M,scaleX:N,scaleY:v,foot:w}}function T(I){return l<0?Math.max(I.high+I.lift,-I.low-I.lift)>Et:Math.max(I.right+c,-I.left-c)>Et}let m=A(1+l);if(l!==0&&T(m)){let I=1,N=1+l;for(let v=0;v<h0;v++){let g=(I+N)/2;T(A(g))?N=g:I=g}m=A(I)}let C=Math.max(m.right-m.left,m.high-m.low);if(C>2*Et){let I=2*Et/C;m.left*=I,m.right*=I,m.low*=I,m.high*=I,m.scaleX*=I,m.scaleY*=I,m.lift=h+(m.foot-m.high)*i}return{...m,roll:d,x:V(c,-Et-m.left,Et-m.right),y:V(m.lift,-Et-m.low,Et-m.high)}}function js(t,e,o){let n=Ks(t,e,o);return n.y-t.shiftY-(o?.y??0)+(n.high-n.foot)}function Zs(t,e,o){let{x:n,y:r,scaleX:s,scaleY:a,roll:l}=Ks(t,e,o);return{x:n,y:r,scaleX:s,scaleY:a,roll:l}}B();B();var m0=26,A0=11,T0=.75;function $s(t,e,o){let n=e?m0:A0,r=o===void 0?void 0:t,s=o,a=t,l=0,f=0,i=0;function c(E){let p=s??0,h=n*Math.max(0,E-a);if(h===0)return[l,f,i];let A=Math.exp(-h);if(A===0)return[p,p,p];let T=l-p,m=f-p;return[p+T*A,p+(m+T*h)*A,p+(i-p+(m+T*h/2)*h)*A]}function d(E,p){E!==s&&(E!==void 0&&(r??(r=p)),[l,f,i]=c(p),E===void 0&&(l=i,f=i),s=E,a=p)}function u(E){if(r===void 0)return{};let p=Math.min(T0,r-t),h=p<=0?1:F(E-r,0,p);return h===0?{}:{level:c(E)[2],input:h}}return{at:u,set:d}}var Qs=1e-9;function en(t,e,o,n){let r=e+t.morph,s=$s(e,t.id==="speak",n),a=[];function l(c,d=c){a=a.filter(E=>E.until+t.duration>=c);let u=a.at(-1);u&&u.until>=c?u.until=d:d>c&&a.push({from:c,until:d})}function f(c,d,u=s.at(c)){return t.pose(c-e,{...d,idleOffset:o,...u,suppressBlink(E){let p=c+E;return a.some(({from:h,until:A})=>p>=h-Qs&&p<=A+Qs)}})}function i(c){l(c);let d=s.at(c);return{pose:(u,E)=>f(u,E,d),protect:l}}return{state:t,startedAt:e,morphEnd:r,voiceAt:s.at,setLevel:s.set,pose:f,protect:l,leave:i}}B();B();var C0=2,Ze=[],_0=1e-5,I0=1e-6,S0=1e-8,x0=.999,v0=.91,y0=2.15,R0=10,L0=4/3*Math.tan(Math.PI/8),Js=4/3*Math.tan(Math.PI/16);function N0(t,e){function o(r,s){return{x:t*(Math.sin(r)+s*Js*Math.cos(r)),y:e*(-Math.cos(r)+s*Js*Math.sin(r))}}let n=[o(0,0)];for(let r=0;r<8;r++){let s=r*Math.PI/4,a=s+Math.PI/4;n.push(o(s,1),o(a,-1),o(a,0))}return n}function g0({width:t,height:e,bend:o=0,oval:n=0}){if(Math.abs(t-e)<_0||n>x0)return N0(t/2,e/2);let r=e>t,s=Math.max(t,e),a=Math.min(t,e)/2,l=Math.max(I0,(s/2-a)*(1-n)),f=s/(2*(l+a)),i=r?0:Math.min(l*v0,l**2/(y0*a)),c=V(o,-i,i),d=2*Math.atan(c/l),u=Math.sin(d),E=Math.cos(d),p=4/3*Math.tan(d/4),h=Math.abs(c)<S0?l/3:p*(l**2+c**2)/(2*c),A=h+p*a,T=h-p*a;function m(v,g){return{x:l+v*E+g*u,y:c/2+v*u-g*E}}let C=a*L0,I=[{x:0,y:-c/2-a},{x:A,y:-c/2-a},m(-A,a),m(0,a),m(C,a),m(a,C),m(a,0),m(a,-C),m(C,-a),m(0,-a),m(-T,-a),{x:T,y:-c/2+a},{x:0,y:-c/2+a}],N=I.slice(0,-1).reverse().map(({x:v,y:g})=>({x:-v,y:g}));return[...I,...N].map(({x:v,y:g})=>r?{x:-g,y:v*f}:{x:v*f,y:g})}function ti(t){let{width:e,height:o,bend:n=0,oval:r=0}=t;for(let a of Ze)if(a.width===e&&a.height===o&&a.bend===n&&a.oval===r)return a.points;let s=de(g0(t),R0);return Ze.length===C0&&Ze.shift(),Ze.push({width:e,height:o,bend:n,oval:r,points:s}),s}var ne=.68,ei=1-ne,on=.964,oi=.265,b0=.18,w0=1-1e-10;function P0(t,e){let{yaw:o,pitch:n,roll:r}=t.gaze,s=Math.sin(Z(o)),a=Math.cos(Z(o)),l=Math.sin(Z(n)),f=Math.cos(Z(n)),i=Math.sin(Z(r)),c=Math.cos(Z(r)),d=a*c+s*l*i,u=f*i,E=(s*l*c-a*i)*ne,p=ne*f*c+ei,{gap:h}=t;function A(N,v){let g=ne*(d*on-v*s*f*oi)+ei*on,x=ne*(u*on+v*l*oi),R=Math.cos(Z(N.tilt)),y=Math.sin(Z(N.tilt)),w=g*R+E*y,M=x*R+p*y,O=(E*R-g*y)*N.open,X=(p*R-x*y)*N.open,W=-1/0;if(!Number.isFinite(w+M+O+X))throw new RangeError("Eye transform must be finite");let _=ti(N).map(({x:S,y:D})=>{let H=w*S+O*D;return W=Math.max(W,-v*H),{x:H,y:M*S+X*D}});return{width:N.width,height:N.height,matrix:[w,M,O,X],points:_,inner:W,y:(N.dy??0)+v*h*u/2}}let T=A(t.eyes[0],-1),m=A(t.eyes[1],1),C=Math.max(d*h,T.inner+m.inner+b0)/2;return{eyes:[{...T,x:-C},{...m,x:C}],dx:s*f*e.travel[0],dy:-l*e.travel[1]}}function ni(t,e){let{eyes:o,dx:n,dy:r}=P0(t,e),{faceY:s,safeRadii:a}=e,l=1;for(let f of o)for(let i of f.points){let c=n+f.x+i.x,d=s+r+f.y+i.y;if(!Number.isFinite(c)||!Number.isFinite(d))throw new RangeError("Eye coordinates must be finite");let u=Math.atan2(d,c),E=Math.min(Gt(a,u),Gt(e.radii,u));if(E<=0)return[];let p=Math.hypot(c,d);p>0&&(l=Math.min(l,E*w0/p))}return l>0?o.map(f=>{let i=(n+f.x)*l,c=(s+r+f.y)*l,[d,u,E,p]=f.matrix;return{x:i,y:c,width:f.width,height:f.height,matrix:[d*l,u*l,E*l,p*l],points:f.points.map(h=>({x:i+l*h.x,y:c+l*h.y}))}}):[]}B();function $e(t,e){let{gaze:o}=t;return n=>({...t,gaze:{yaw:o.yaw+(n.yaw-e.yaw),pitch:o.pitch+(n.pitch-e.pitch),roll:o.roll+(n.roll-e.roll)}})}function Qe(t,e,o){if(o===0)return t;if(o===1)return e;let n=t.stance,r=e.stance;return{...mn(t,e,o),stance:{x:L(n.x,r.x,o),y:L(n.y,r.y,o),turn:L(n.turn,r.turn,o),squash:L(n.squash,r.squash,o),scale:L(n.scale,r.scale,o),ground:L(n.ground,r.ground,o)}}}function ri(t,e,o,n){let r=Zs(e,t.stance,n);if(!Object.values(r).every(Number.isFinite))throw new RangeError("Body transform must be finite");let s=o===void 0?t:co(t,o*Math.sqrt(r.scaleX*r.scaleY));return{transform:r,body:{radii:Pn(e)},eyes:ni(s,e)}}z();B();function nn(t,e,o){let n=e+Ot;return o?1-(1-Dt(t,e,n))**3:F(t,e,n)}function rn(t,e){let o=t,n=t,r,s=!1;function a(i){return r!==void 0&&i<r+Ot}function l(i){return r===void 0||!a(i)?n:e(o,n,nn(i,r,s))}function f(i,c){i!==n&&(o=c===void 0?i:l(c),s=c!==void 0&&a(c),n=i,r=c)}return{at:l,redirect:f}}function sn(t){let{shape:e,face:o,idleOffset:n=0}=t,r=rn(e,Dn),s=rn(o.gaze,io),a=o,l,f=De,i=0,c,d=en(t.state,t.now??0,n),u,E;function p(_){return _<d.morphEnd?u:void 0}function h(_){return!!_&&"snapshot"in _&&_.hasGesture}function A(_){return E&&(E.audioTime??_)<E.startedAt+E.duration?E:void 0}function T(_){return l&&_<l.start+Ot?l:void 0}function m(_,S=a){return{character:S,eyes:S.eyes,gap:S.gap,gaze:s.at(_),look:f}}function C(_,S,D,H=d.voiceAt(_)){let b=m(_,S),P=d.pose(_,b,H);if(!D)return P;let q="snapshot"in D?D.snapshot(P.gaze):D.pose(_,b);return Qe(q,P,F(_,d.startedAt,d.morphEnd))}function I(_,S,D=d.voiceAt(_)){let H=C(_,a,S,D),b=T(_);if(!b)return H;let{from:P}=b,q=typeof P=="function",K=q?P(H.gaze):C(_,P,S,D);return Qe(K,H,nn(_,b.start,q))}function N(_){let S=d.voiceAt(_);return{base:I(_,p(_),S),voice:S,silhouette:r.at(_)}}function v(_,{base:S,voice:D,silhouette:H}=N(_)){let b=A(_);if(!b)return S;let{clip:P,duration:q,interrupted:K,direction:At}=b,J=(b.audioTime??_)-b.startedAt,ot=J/q,bt=P.pose(ot*P.duration,{...S,footOffset:()=>js(H,S.stance,c),look:f,direction:At,character:b.character,...D});if(K&&J<K.duration){let ht=Dt(J,0,K.duration);return Qe(K.pose(S.gaze),bt,ht*ht*(3-2*ht))}return bt}function g(_,S){if(!_.direction)return 1;if(S)return S==="left"?-1:1;if(d.state.follow&&i!==0)return i<0?-1:1}function x(_,S,D,H){if(!d.state.allowActions)return;let b=A(S);if(d.state.id==="speak"&&_.id==="nod"&&b?.clip===_)return;let P=_.durationFor(a);if(!Number.isFinite(P)||P<=0)throw new RangeError("Invalid action duration");let q=p(S),K=h(q),At=_.morph>0&&(K||!!b),J=g(_,D),ot,bt;if(!J||At){ot=N(S);let fn=v(S,ot),un=fn.gaze.yaw<0,pi=_.direction==="opposite"?!un:un;if(J??(J=pi?-1:1),K&&(ot.base=I(S,void 0,ot.voice)),At){let Ei=K?d.morphEnd-S:0;bt={pose:$e(fn,ot.base.gaze),duration:Math.min(Math.max(_.morph,Ei),P*_.handoffLimit)}}}K&&(u=void 0);let ht=_.protectBlink,ln=ht?S+P*ht.until+(ht.tail??0):S;return d.protect(S,ln),q&&"protect"in q&&q.protect(S,ln),E={clip:_,duration:P,direction:J,character:a,interrupted:bt,startedAt:H?.start??S,audioTime:H?.time},ot}function R(_,S,D){if(E?.audioTime!==void 0)if(S===void 0){let H=E.audioTime-E.startedAt;E={...E,startedAt:_-H,audioTime:void 0}}else S<E.audioTime?E=void 0:E.audioTime=S;S!==void 0&&D!==void 0&&!A(_)&&x(Nt("nod"),_,void 0,{start:D,time:S})}function y(_,S,D){let H=en(_,S,n,D),b=p(S),P=A(S);if(P||b||typeof T(S)?.from=="function"){let q=_.morph>0?v(S):void 0;u=q&&{snapshot:$e(q,H.pose(S,m(S)).gaze),hasGesture:!!P||h(b)},l=void 0}else u=_.morph>0?d.leave(S):void 0;E=void 0,d=H}function w(_,S=_.mix>0?_.yaw:0,D){f=_,i=S,c=D}function M(_,S){_!==a&&(ue(a,_)||(l=S===void 0?void 0:{start:S,from:O(_,S)}),fe(a.gaze,_.gaze)||s.redirect(_.gaze,S),a=_)}function O(_,S){if(!T(S))return a;let D=p(S);return $e(I(S,D),C(S,_,D).gaze)}function X(_,S){d.setLevel(_,S)}function W(_,S,D,H){let b=(D&&x(D,_,H))??N(_);return ri(v(_,b),b.silhouette,S,c)}return{syncAccent:R,setState:y,play:x,setShape:r.redirect,setFace:M,setLook:w,setLevel:X,sample:W}}B();var si={x:0,y:0,strength:0},O0=11,D0=.001,M0=.021,F0=.016,G0=.079;function H0(t,e,o){if(!e&&t.strength<D0)return si;let n=1-Math.exp(-O0*o);return{x:L(t.x,e?.x??0,n),y:L(t.y,e?.y??0,n),strength:L(t.strength,e?1:0,n)}}function ii(t=0){let e=0,o,n;function r(){o=void 0}function s(l,f,i,c){let{scene:d}=l,{state:u,shape:E,face:p,paused:h,size:A}=d,T=o??f;o=h?void 0:Math.max(T,f);let m=o===void 0?0:(o-T)/1e3;e+=m;let C=n;n=void 0;let I=C?.scene.state!==u,N=C?.scene.shape!==E||C.scene.face!==p;if(h&&I)return sn({state:u,shape:E,face:p}).sample(u.posterFor(),A);let v=C?.engine??sn({state:u,shape:E,face:p,now:e,idleOffset:t}),g=u.id==="speak"?l.speech:void 0,x=g?.ended?0:l.level;if(C&&I&&v.setState(u,e,x),C&&N){let W=h?void 0:e;v.setShape(E,W),v.setFace(p,W)}let R=H0(C?.attention??si,i,m),{x:y,y:w,strength:M}=R;v.setLook(ts(y,w,M),i?.x??0,{x:M0*y,y:F0*w,roll:G0*y});let O=C?.speech;h||(v.setLevel(x,e),O=Hs(g,p,O),(O||C?.speech)&&v.syncAccent(e,O?.time,c?void 0:O?.start));let X=v.sample(e,A,c?.action,c?.direction);return n={engine:v,scene:d,attention:R,speech:O},X}function a(){r(),e=0,n=void 0}return{get clock(){return e},sample:s,rewind:a,suspend:r}}var Je;function k0(){let t=new Set,e=requestAnimationFrame(o);function o(n){if(t.size){e=requestAnimationFrame(o);for(let r of Array.from(t))try{t.has(r)&&r(n)}catch(s){reportError(s)}}}return{listeners:t,cancel:()=>cancelAnimationFrame(e)}}function ci(t){Je??(Je=k0());let{listeners:e,cancel:o}=Je;return e.add(t),()=>{e.delete(t)&&e.size===0&&(Je=void 0,o())}}function ai(t,e){let o,n,r;function s(){return r&&"create"in r?r:n}function a(c,d,u){let E=c.type==="custom"||c.type==="plush"?c:c.type;e.report({material:E,phase:d,cause:u})}function l(c,d=!1){if(d)t.renew();else if(o===c&&(n||r))return;o=c,f(c)}function f(c){if(r?.settings===c)return;if(n?.settings===c){r=void 0;return}function d(p){r={create:p,settings:c,onCleanupError:(h,A)=>a(c,h,A)}}let u=Qr(c);if(typeof u=="function"){d(u);return}let E={settings:c};r=E,u.then(p=>{r===E&&!e.destroyed&&(d(p),e.refresh())},p=>{r!==E||e.destroyed||(r=void 0,a(c,"load",p),n||(f(Oe),e.refresh()))})}function i(c,d,u,E){for(;!e.destroyed;){let p=s();if(!p)return"loading";let{settings:h}=p;try{return t.draw(c,d.colors,{...p,clock:u,size:d.size,still:d.paused,contact:Po(h)?E:null})?(p===r&&(n=p,r=void 0),"ready"):"lost"}catch(A){if(A instanceof gt?a(h,"create",A.cause):a(h,"draw",A),p===r?r=void 0:(n=void 0,t.release()),!n&&!r&&!e.destroyed){if(h.type==="flat")throw A;f(Oe)}}}}return{get drawable(){return s()!==void 0},get contact(){let c=s();return c!==void 0&&Po(c.settings)},select:l,draw:i}}var U0=4096;function cn(t,e){let o=t.getBoundingClientRect(),n=o.width||e,r=o.height||e,s=t.ownerDocument.defaultView.devicePixelRatio,a=Math.min(s,U0/Math.max(n,r));return je(t,Math.max(1,Math.round(n*a)),Math.max(1,Math.round(r*a)))}function li(t,e){let o=t.ownerDocument,n=o.defaultView,r=new AbortController,{signal:s}=r,a;function l(){let d=n.matchMedia(`(resolution: ${n.devicePixelRatio}dppx)`);function u(){l(),e.onResize()}d.addEventListener("change",u,{signal:s,once:!0})}let f=new n.ResizeObserver(e.onResize),i=new n.IntersectionObserver(d=>{let u=d.at(-1).isIntersecting;u!==a&&(a=u,e.onVisibilityChange())});f.observe(t),i.observe(t),o.addEventListener("visibilitychange",e.onVisibilityChange,{signal:s}),l();function c(){r.abort(),f.disconnect(),i.disconnect()}return{get visible(){return o.hidden?!1:a},disconnect:c}}var z0=1400,B0=537,an=0;function fi(t,e,o){let n=e;return queueMicrotask(()=>n?.onRenderStatus?.("unavailable",o)),{canvas:t,update(r){n&&(n=Ke(r,n))},play(){},replay(){},destroy(){n=void 0}}}function ui(t,e={}){let o=Ke(e),n=o,r=!1,s=!1,a,l=!1,f;O();try{f=Vs(t,{onLost:g,onRestored:x})}catch(b){return fi(t,o,b)}if(!f)return fi(t,o);let{disconnect:i}=f,c=ii(an/1e3);an=(an+B0)%z0;let d=Xs(t),u=ai(f,{get destroyed(){return l},refresh:y,report:v}),E,p,h,A=!1;function T(){return l||A||E?.visible===!1}function m(){let{paused:b,state:P}=n.scene;return!b&&P.allowActions}function C(){p?.(),p=void 0,c.suspend(),d.stop()}function I(){a=void 0,C()}function N(b,P){l||b===h||(h=b,P!==void 0&&Jo(String(P)),o.onRenderStatus?.(b,P))}function v(b){let P=o.onMaterialError;P?queueMicrotask(()=>{l||P(b)}):Jo(String(b.cause))}function g(){A=!0,I(),N("lost")}function x(){A=!1,u.select(o.scene.material),y()}function R(){let{paused:b,follow:P}=o.scene;!b&&(P||u.contact)?d.start(u.contact):d.stop()}function y(){if(T())return I();if(!E?.visible||!u.drawable)return C();o.scene.paused&&c.suspend(),R(),p??(p=ci(w))}function w(b){if(!t.isConnected||!E?.visible)return I();r=!0;try{M(b)}finally{r=!1,l?i():(s||n!==o)&&W()}}function M(b){let{scene:P}=o;P.paused&&C();let q=d.read(P.follow&&P.state.follow),K=u.contact,At=a;a=void 0;let J;try{let ot=c.sample(o,b,q?.gaze??null,At);J=u.draw(ot,P,c.clock,q?.contact??null)}catch(ot){C(),N("error",ot);return}J==="lost"?g():J==="loading"?C():J==="ready"&&!l&&(K!==u.contact&&R(),N("ready"))}function O(){let{size:b}=o.scene;t.style.width=`${b}px`,t.style.height=`${b}px`,cn(t,b)}function X(b,P=!1){n=b,(P||!m())&&(a=void 0),s||(s=P),r||W()}function W(){let b=o.scene,P=s;o=n,s=!1;let{scene:q}=o;!P&&h!=="error"&&ks(b,q)||(P&&c.rewind(),q.size!==b.size&&O(),u.select(q.material,P),y())}function _(b){l||X(Ke(b,n))}function S(){l||X(n,!0)}function D(b,P){!T()&&m()&&(a={action:Nt(b,P),direction:P})}function H(){l||(l=!0,I(),E?.disconnect(),r||i())}try{E=li(t,{onResize(){cn(t,o.scene.size)&&y()},onVisibilityChange:y}),u.select(o.scene.material),y()}catch(b){throw H(),b}return{canvas:t,update:_,replay:S,play:D,destroy:H}}var di=["flat","plush","sticker","matrix"];return Ci(W0);})();
