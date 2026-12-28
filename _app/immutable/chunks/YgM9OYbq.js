import{G as e,K as t,Lt as n,On as r,Pn as i,Qn as a,T as o,Un as s,V as c,Zn as l,a as u,at as d,c as f,mt as p,ot as m,s as h,yn as ee,yt as te}from"./Dy7uKZee.js";import{E as ne,_ as g,c as _,d as v,h as y,l as b,m as re,p as x,r as S,t as C,v as w,y as ie}from"./DJ_VV85j.js";import{n as T}from"./BFBOI09N.js";import{n as E,r as D}from"./1K2FOMlY.js";import{Tt as O}from"./Djz6ZJ9c.js";import{n as k}from"./EC9u181m.js";var A=Math.PI*2,j=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function M(e,t){return(n,r)=>{let i=(n-Math.floor(n))*t,a=(r-Math.floor(r))*t,o=Math.floor(i)%t,s=Math.floor(a)%t*t,c=i-Math.floor(i),l=a-Math.floor(a),u=(o+1)%t,d=(s+t)%(t*t),f=e[s+o]+(e[s+u]-e[s+o])*c;return f+(e[d+o]+(e[d+u]-e[d+o])*c-f)*l}}function N(e,t,n,r,i,a){let o=new Float32Array(e*e);for(let s=0;s<t;s++){let t=n*(r/n)**j(s,1,a),c=j(s,2,a)*A,[l,u]=[Math.round(t*Math.cos(c)),Math.round(t*Math.sin(c))],d=Math.max(Math.hypot(l,u),1)**-i,f=j(s,3,a)*A,[p,m]=[new Float32Array(e),new Float32Array(e)];for(let t=0;t<e;t++)p[t]=Math.cos(A*l*t/e),m[t]=Math.sin(A*l*t/e);for(let t=0,n=0;t<e;t++){let[r,i]=[Math.cos(A*u*t/e+f),Math.sin(A*u*t/e+f)];for(let t=0;t<e;t++,n++)o[n]+=d*(p[t]*r-m[t]*i)}}return o}function ae(e,t,n){let r=N(128,34,2,15,1.7,5),i=(e,t)=>r[(t&127)*128+(e&127)],[a,o]=[new Float32Array(16384),new Float32Array(16384)];for(let e=0,n=0;e<128;e++)for(let r=0;r<128;r++,n++)a[n]=(i(r,e+1)-i(r,e-1))*t,o[n]=(i(r-1,e)-i(r+1,e))*t;let[s,c]=[M(a,128),M(o,128)],l=e/2,[u,d]=[new Float32Array(l*l),new Float32Array(l*l)],f=0;return n.map(t=>{for(let e=0,n=0;e<l;e++)for(let r=0;r<l;r++,n++){let i=r/l+u[n],a=e/l+d[n];for(let e=f;e<t;e++){let e=s(i,a);a+=c(i,a),i+=e}u[n]=i-r/l,d[n]=a-e/l}return f=t,[u,d].map((t,n)=>{let r=M(t,l),i=new Float32Array(e*e);for(let t=0,a=0;t<e;t++)for(let o=0;o<e;o++,a++)i[a]=r(o/e,t/e)+(n?t:o)/e;return i})})}function P(e,t){let n=e+2,r=new Float32Array(n*n*2);for(let i=0;i<n;i++)for(let a=0;a<n;a++){let[o,s]=[(a-1+e)%e,(i-1+e)%e];r[(i*n+a)*2]=a-1+.08+.84*j(o,s,e+t),r[(i*n+a)*2+1]=i-1+.08+.84*j(o,s,e+t+1)}return(t,i,a)=>{let o=(t-Math.floor(t))*e,s=(i-Math.floor(i))*e,c=Math.min(Math.floor(s),e-1)*n+Math.min(Math.floor(o),e-1),l=9,u=9;for(let e=0;e<3;e++)for(let t=0;t<3;t++){let i=(c+e*n+t)*2,a=r[i]-o,d=r[i+1]-s,f=a*a+d*d;f<l?(u=l,l=f):f<u&&(u=f)}a[0]=Math.sqrt(l),a[1]=Math.sqrt(u)}}function F(e){let t=8192,[n,r]=[1/0,-1/0];for(let t of e)n=Math.min(n,t),r=Math.max(r,t);let i=e=>Math.min(Math.floor((e-n)/(r-n)*t),8191),a=new Uint32Array(8193);for(let t of e)a[i(t)+1]++;for(let e=1;e<=t;e++)a[e]+=a[e-1];return e.map(t=>(a[i(t)]+a[i(t)+1])/(2*e.length))}function oe(e,t,n){let r=[4,9,19,41,87].map(e=>P(e,11)),i=new Float32Array(2),a=new Float32Array(e*e);for(let e=0;e<a.length;e++){let[o,s]=[0,1];for(let a of r)a(t[e],n[e],i),o+=s*Math.sqrt(Math.max(1-i[0]*i[0]*.95,0)),s*=.56;a[e]=o}return F(a)}function se(e,t,n){let r=[5,12,27,63].map(e=>P(e,37)),i=M(N(64,12,1,4,.6,9),64),a=new Float32Array(2),o=new Float32Array(e*e),s=[.42,.34,.26,.17];for(let e=0;e<o.length;e++){let c=0;for(let i=0;i<r.length;i++)r[i](t[e],n[e],a),c+=s[i]*(1-Math.min((a[1]-a[0])*1.7,1))**1.5;o[e]=c+.05*i(t[e],n[e])}return F(o)}function I(e,t,n){let[r,i]=[new Float32Array(e.length),new Float32Array(e.length)];for(let a=0,o=0;a<t;a++)for(let s=0;s<t;s++,o++){let c=a*t;r[o]=(e[c+(s+1)%t]-e[c+(s+t-1)%t])*n,i[o]=(e[(a+1)%t*t+s]-e[(a+t-1)%t*t+s])*n}return[r,i]}function L(...e){let t=0;for(let n of e)for(let e of n)t+=e*e;let n=Math.sqrt(e[0].length/t);for(let t of e)for(let e=0;e<t.length;e++)t[e]*=n}function ce(e,t,n){let[r,i]=[N(e,40,5,16,1,21),N(e,60,14,60,1.15,33)],[a,o]=[M(r,e),M(i,e)],s=new Float32Array(e*e);for(let e=0;e<s.length;e++){let[r,i]=[t[e],n[e]],[c,l]=[a(r,i),o(r,i)];s[e]=-Math.abs(c)*.9+c*.5-Math.abs(l)*.7+l*.4}return s}function le(e,t){let n=new Float32Array(2),[r,i]=[P(120,3),P(200,4)];return e.map((e,a)=>{r(e,t[a],n);let o=1-Math.min(n[0]*1.5,1);return i(e,t[a],n),.55*o+.45*(1-Math.min(n[0]*1.4,1))})}function*R(e=512){let[t,n]=ae(e,.012,[5,16]),[r,i,a,o]=[t[0],t[1],n[0],n[1]];yield;let s=oe(e,r,i);yield;let c=se(e,a,o);yield;let l=le(r,i);yield;let u=F(N(e,70,1,48,.85,57)),d=I(ce(e,r,i),e,1),f=I(s,e,1);L(...d),L(...f),yield;let p=e=>Math.min(Math.max(Math.round(e*255),0),255),m=new Uint8Array(e*e*4),h=new Uint8Array(e*e*4);return[s,c,l,u].forEach((e,t)=>{for(let n=0;n<e.length;n++)m[n*4+t]=p(e[n])}),[...d,...f].forEach((e,t)=>{for(let n=0;n<e.length;n++)h[n*4+t]=p(.5+e[n]/8)}),{matter:m,lean:h}}function z(e){let t=new o(e,512,512,n,s);return t.wrapS=t.wrapT=ee,t.magFilter=d,t.minFilter=m,t.generateMipmaps=!0,t.anisotropy=8,t.needsUpdate=!0,t}async function B(e=O){let{matter:t,lean:n}=await e(()=>R());return{matter:z(t),lean:z(n)}}var V=e=>e.toFixed(5),H={lump:[2.2,1.7],lace:[2.1,1.2],fine:[.71,.5]},U=`
uniform sampler2D tMatter, tLean;
uniform vec3 uCrest;
 
uniform vec3 uStand;

vec2 toStream(vec2 at) {
	vec2 p = at - vec2(${V(x.at[0])}, ${V(x.at[1])});
	return vec2(p.x * ${V(x.down[0])} + p.y * ${V(x.down[1])}, p.y * ${V(x.down[0])} - p.x * ${V(x.down[1])});
}
 
vec2 toCity(vec2 lean) {
	return vec2(lean.x * ${V(x.down[0])} - lean.y * ${V(x.down[1])}, lean.x * ${V(x.down[1])} + lean.y * ${V(x.down[0])});
}
 
float behindCrest(vec2 p) {
	return p.x - (uCrest.x + p.y * (uCrest.y + p.y * uCrest.z)) / (1.0 + max(p.x - 4.0, 0.0) / 6.0);
}
 
struct Turn { vec2 a, b; float share; };
Turn turnOf(vec2 p, float speed, float beat, float own) {
	float t = uTime / beat + own;
	float i = floor(t), j = floor(t + 0.5);
	float x = t - i, y = t + 0.5 - j;
	Turn turn;
	turn.a = p - vec2(speed * beat * (x - 0.5), 0.0) + vec2(fract(i * 0.754877), fract(i * 0.569840)) * 23.0;
	turn.b = p - vec2(speed * beat * (y - 0.5), 0.0) + vec2(fract(j * 0.569840 + 0.3), fract(j * 0.754877 + 0.6)) * 23.0;
	turn.share = 1.0 - abs(2.0 * x - 1.0);
	return turn;
}
 
float even2(float a, float b, float share) {
	float keep = sqrt(share * share + (1.0 - share) * (1.0 - share));
	return (mix(b, a, share) - 0.5) / keep + 0.5;
}
vec2 lean2(vec2 a, vec2 b, float share) {
	float keep = sqrt(share * share + (1.0 - share) * (1.0 - share));
	return (mix(b, a, share) - 0.5) / keep * ${V(8)};
}
 
float ownTime(vec2 p) {
	return 0.24 * sin(0.3 * p.x + 1.1 * sin(0.4 * p.y)) + 0.16 * sin(0.5 * p.y - 0.17 * p.x);
}
 
float beatAt(float s) { return mix(0.62, 1.5, smoothstep(3.0, 9.0, s)); }
 
float paceAt(float s, float speed) { return speed * mix(0.3, 0.85, smoothstep(1.0, 7.0, s)); }
 
float heapAt(float s, float foam) {
	return foam * foam * mix(0.27, 0.1, smoothstep(4.0, 13.0, s)) * smoothstep(-4.2, -0.6, s)
		
		+ foam * 0.2 * (1.0 - smoothstep(-3.6, -2.4, s));
}
Turn lumpTurn(vec2 p, float s, float speed, float own) {
	return turnOf(p, paceAt(s, speed), beatAt(s), own);
}
vec2 lumpAt(vec2 q) { return q ${(([e,t])=>`/ vec2(${V(e)}, ${V(t)})`)(H.lump)}; }
 
float brokenEast(float v) {
	return smoothstep(2.3, 3.9, v + 0.35 * sin(0.37 * uTime) + 0.2 * sin(0.83 * uTime + 1.0));
}
 
float rollerAt(vec2 p, float s, float lead, float soft) {
	float edge = mix(-0.9, -3.5 * uStand.x, smoothstep(2.4, 5.2, p.y) * step(0.01, uStand.x));
	edge += 0.16 * sin(1.9 * uTime + 2.3 * p.y) + 0.1 * sin(3.1 * uTime + 5.1 * p.y);
	edge += 0.06 * sin(4.3 * uTime + 7.3 * p.y) + 0.05 * sin(11.3 * p.y - 5.7 * uTime);
	return uStand.x * brokenEast(p.y) * smoothstep(edge - lead, edge - lead + soft, s) * (1.0 - smoothstep(2.0, 5.0, s));
}
 
float foamHere(vec2 p, float s, float foam) {
	float before = 1.0 - smoothstep(-3.0, -1.6, s);
	foam *= mix(1.0, uStand.y, before);
	
	foam *= 1.0 - 0.42 * min(uStand.x, 1.0) * smoothstep(3.0, 8.0, s);
	
	foam *= mix(1.0, smoothstep(0.7, 2.1, s), (1.0 - uStand.x) * brokenEast(p.y));
	float face = smoothstep(-3.4, -1.8, s) * (1.0 - smoothstep(1.0, 2.0, s));
	return clamp(max(max(foam, 0.97 * rollerAt(p, s, 0.42, 0.2)), uStand.z * face), 0.0, 1.0);
}
 
float liftAt(vec2 p, float s, float foam, float speed) {
	Turn t = lumpTurn(p, s, speed, ownTime(p));
	float lump = even2(textureLod(tMatter, lumpAt(t.a), 4.0).r, textureLod(tMatter, lumpAt(t.b), 4.0).r, t.share);
	float broad = even2(textureLod(tMatter, lumpAt(t.a) * 0.37, 4.0).r, textureLod(tMatter, lumpAt(t.b) * 0.37, 4.0).r, t.share);
	
	float chop = 0.1 * smoothstep(2.0, 5.0, s) * (1.0 - 0.75 * smoothstep(14.0, 34.0, s));
	float mass = 0.34 * rollerAt(p, s, 0.2, 0.7) * (1.0 - smoothstep(-2.4, 0.4, s));
	return mass + heapAt(s, foam) * (0.8 * lump + 0.5 * broad - 0.52) + chop * (broad - 0.5);
}
`,W=.4,ue=.03,de=-.75,fe=.95,pe=`
attribute vec2 inside;
varying vec3 vAt;
varying float vLevel;
varying float vWhite;
uniform float uTime;
${b}
${U}
void main() {
	vec3 at = (modelMatrix * vec4(position, 1.0)).xyz;
	vec2 wet = at.xz + inside * 0.12;
	vec2 p = toStream(wet);
	vec4 here = eisbachSurface(wet);
	float s = behindCrest(p);
	float foam = foamHere(p, s, here.y);
	
	vWhite = smoothstep(0.15, 0.6, foam) * (1.0 - smoothstep(4.0, 13.0, s));
	vLevel = here.x + liftAt(p, s, foam, here.w);
	vAt = vec3(at.x, at.y - (${y.toFixed(3)}), at.z);
	gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
}`,me=`
varying vec3 vAt;
varying float vLevel;
varying float vWhite;
uniform sampler2D tMatter;
uniform vec3 uLand;
uniform vec3 uWell;
uniform float uTime;
void main() {
	float over = vAt.y - vLevel, along = vAt.z + vAt.x * 0.3;
	float rag = texture2D(tMatter, vec2(along * 0.31, 0.21)).a, fine = texture2D(tMatter, vec2(along, vAt.y) * 0.55).g;
	
	float surge = (0.5 + 0.5 * sin(1.3 * uTime + 0.9 * along)) * (0.5 + 0.5 * sin(0.7 * uTime - 0.37 * along + 2.0 * rag));
	float reach = 0.09 + 0.17 * surge + 0.08 * rag;
	float wet = 1.0 - smoothstep(reach - 0.09, reach + 0.08, over + (fine - 0.5) * 0.03);
	float fleck = smoothstep(0.62, 0.95, fine) * (1.0 - smoothstep(0.02, 0.13, over)) * smoothstep(-0.12, 0.0, over) * vWhite;
	float dark = 0.55 * wet;
	vec3 light = uLand * uWell.x;
	gl_FragColor = vec4(light * (fleck * 0.6 + 0.006 * wet), max(dark, fleck * 0.75));
}`;function he(){let[e,t,n]=[[],[],[]],r=(r,i)=>{let a=!0;r.slice(1).forEach(([o,s,c],l)=>{let[u,d,f]=r[l],p=d-Math.max(s,_.north),m=Math.min(c,f),h=Math.max(Math.ceil(p/W),1);for(let r=0;r<=h;r++){let c=d-p*r/h,l=u+(o-u)*(d-c)/(d-s)+i*ue,f=e.length/3;e.push(l,y+de,c,l,y+Math.min(m-.05,fe),c),t.push(i,0,i,0),!a&&r>0&&n.push(f-2,f-1,f,f,f-1,f+1),a=!1}})};r(S,-1),r(re,1);let o=new f;return o.setAttribute(`position`,new h(Float32Array.from(e),3)),o.setAttribute(`inside`,new h(Float32Array.from(t),2)),o.setIndex(n),o.boundingSphere=new i(new a(x.at[0],y,-698),34),o}function ge(e){let t=new r({uniforms:{...e,uTime:E.uTime,uLand:T.uLand},vertexShader:pe,fragmentShader:me,side:2,transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205}),n=new p(he(),t);return n.name=`wet foot`,n}var G=e=>e.toFixed(3),_e=`
 
uniform vec3 uCrowns;
 
uniform vec3 uWood, uLand;
uniform float uGlare;

 
const vec3 LAMP_A = vec3(904.0, 8.6, -663.0), LAMP_B = vec3(918.5, 8.6, -659.0);
const vec3 LAMPLIGHT = vec3(1.0, 0.66, 0.34);
 
vec3 lamps(vec3 at, vec3 up) {
	vec3 a = LAMP_A - at, b = LAMP_B - at;
	float aa = dot(a, a), bb = dot(b, b);
	return LAMPLIGHT * uNight * 16.0 * (max(dot(up, a), 0.0) / (aa * sqrt(aa)) + max(dot(up, b), 0.0) / (bb * sqrt(bb)));
}
 
vec3 lampSeen(vec3 at, vec3 way, float spread) {
	float wide = 0.0006 + spread * spread * 0.5;
	float a = 1.0 - dot(normalize(LAMP_A - at), way), b = 1.0 - dot(normalize(LAMP_B - at), way);
	return LAMPLIGHT * uNight * 0.02 / wide * (exp(-a / wide) + exp(-b / wide));
}
vec3 heaven(vec3 way, float spread) {
	#ifdef USE_ENVMAP
	return textureLod(envMap, envMapRotation * normalize(vec3(way.x, max(way.y, 0.08), way.z)),
		roughnessToMip(clamp(spread, 0.05, 0.5))).rgb * envMapIntensity * uGlare;
	#else
	return uLand * uGlare;
	#endif
}
 
vec3 gorge(vec3 at, vec3 way, float spread) {
	float up = max(way.y, 0.015);
	
	float lod = clamp(log2(spread * 260.0), 3.3, 6.0);
	
	float side = way.x > 0.0 ? (919.0 - at.x) / max(way.x, 1e-3) : (at.x - 901.5) / max(-way.x, 1e-3);
	float back = way.z > 0.0 ? (-668.5 - at.z) / max(way.z, 1e-3) : (at.z + 745.0) / max(-way.z, 1e-3);
	float way_ = min(side, back);
	vec3 hit = at + way * way_;
	float high = max(hit.y, 0.0);
	float seen = way.z > 0.0 && back < side ? hit.x : hit.z;
	float bark = textureLod(tMatter, vec2(seen * 0.35, high * 0.045), lod).a;
	float leaf = textureLod(tMatter, vec2(seen, high) * 0.115, lod).a;
	
	vec3 wood = uWood * uLand * (0.18 + 1.5 * smoothstep(1.0, 13.0, high) * mix(0.4, 1.6, leaf)) * mix(0.55, 1.25, bark);
	
	vec2 q = at.xz + way.xz * (13.0 / up);
	float clump = 0.62 * textureLod(tMatter, q * 0.071, lod).a + 0.38 * textureLod(tMatter, q * 0.27 + 0.4, lod).a;
	
	float soft = 0.08 + 0.2 * (1.0 - uCrowns.z) + spread * 1.4;
	float off = abs(q.x - 911.0 - 0.02 * (q.y + 680.0)) - uCrowns.x;
	float open = 1.0 - smoothstep(-soft, soft, off * 0.16 + (clump - 0.5) * 1.7);
	float ahead = at.z - q.y;
	open *= 1.0 - smoothstep(14.0, 46.0, ahead + (clump - 0.5) * 20.0);
	open = max(open, smoothstep(1.0 - uCrowns.y - soft, 1.0 - uCrowns.y + soft, clump * 1.15) * smoothstep(0.12, 0.4, way.y));
	vec3 light = mix(wood * mix(1.0, 1.35, clump), heaven(way, spread), open);
	if (way.z > 0.0 && back < side) {
		
		float mouth = (hit.x - ${G((C.mouth[0]+C.mouth[1])/2)}) / ${G((C.mouth[1]-C.mouth[0])/2)};
		float arch = ${G(C.crown)} * sqrt(max(1.0 - mouth * mouth, 0.0));
		vec3 stone = uLand * vec3(0.05, 0.045, 0.036) * mix(0.6, 1.3, bark) * smoothstep(arch - 0.1, arch + 0.2, high);
		float top = smoothstep(${G(C.top)} - 0.3 - spread * 6.0, ${G(C.top)} + 0.3 + spread * 6.0, high);
		light = mix(stone, mix(wood * 1.3, heaven(way, spread), smoothstep(0.3, 0.75, clump + way.y - uCrowns.z * 0.3)), top);
	} else if (way.x > 0.0 && hit.z > ${G(v.end-1)}) {
		vec3 wall = uLand * vec3(0.045, 0.047, 0.022) * mix(0.5, 1.3, bark) * smoothstep(0.0, 1.2, high + 0.2);
		light = mix(wall, light, smoothstep(${G(v.top)} - spread * 4.0, ${G(v.top)} + 0.1 + spread * 4.0, high));
	} else {
		light *= mix(0.45, 1.0, smoothstep(0.2, 1.0 + spread * 4.0, high));
	}
	return uNight > 0.0 ? light + lampSeen(at, way, spread) : light;
}
const float STREAM = ${G(y)};
`,K=e=>e.toFixed(5),q=([e,t])=>`/ vec2(${K(e)}, ${K(t)})`,J=`
varying vec4 vWave;
varying vec3 vLean;
 
uniform vec3 uBody, uMilk, uBed;
 
uniform vec3 uWell;
 
uniform int uRays;
float wCover = 0.0, wGlass = 0.0, wRamp = 0.0, wLip = 0.0, wSpread = 0.0, wFar = 0.0;
vec3 wUp = vec3(0.0, 1.0, 0.0), wFoamUp = vec3(0.0, 1.0, 0.0);

float dropHash(vec2 p) {
	vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
	q += dot(q, q.yzx + 33.33);
	return fract((q.x + q.y) * q.z);
}
 
vec2 rainRings(vec2 at) {
	vec2 sum = vec2(0.0);
	for (int i = 0; i < 2; i++) {
		vec2 p = at * (4.1 + 1.7 * float(i)) + float(i) * 23.7;
		vec2 cell = floor(p);
		float beat = uTime * (1.1 + 0.4 * dropHash(cell + 2.2)) + dropHash(cell + 9.1) * 7.0;
		float turn = floor(beat), t = beat - turn;
		if (dropHash(cell + turn * 3.7) > uWell.z) continue;
		vec2 d = fract(p) - 0.5 - 0.3 * (vec2(dropHash(cell + turn), dropHash(cell - turn)) - 0.5);
		float r = length(d), front = r - t * 0.34;
		sum += d / max(r, 0.01) * sin(front * 60.0) * exp(-front * front * 700.0) * (1.0 - t) * 0.4;
	}
	return sum;
}
 
vec2 ripple(vec2 p, vec2 span, float speed, float beat, float own, float smooth_) {
	Turn t = turnOf(p, speed, beat, own);
	return lean2(texture2D(tLean, t.a / span, smooth_).xy, texture2D(tLean, t.b / span, smooth_).xy, t.share);
}
 
vec3 ripplesAt(vec2 p, float s, float speed, float own, float pixel, float fields) {
	float ramp = wGlass, after = smoothstep(1.5, 6.0, s) * (1.0 - 0.45 * smoothstep(12.0, 40.0, s));
	
	float wide = mix(mix(0.3, 0.15, ramp), 0.36, after) * mix(0.55, 1.45, fields);
	
	float high = min(uStand.x, 1.0);
	float fine = mix(mix(mix(0.006, 0.014, high), mix(0.035, 0.085, high), ramp), 0.12, after);
	float pulled = 0.055 * ramp * (1.0 - 0.85 * high) + 0.012 * (1.0 - after);
	vec2 lean = ripple(p, vec2(4.3, 3.1), speed, 1.7, own, mix(mix(2.8, 1.8, ramp), 1.3, after)) * wide;
	lean += ripple(p + 5.0, vec2(2.7, 2.0), speed, 1.1, own + 0.4, 2.0) * fine;
	
	lean += ripple(p + 3.0, vec2(1.7, 3.4), speed * 0.7, 1.3, own + 0.2, 2.2) * mix(0.06, 0.13, high) * (1.0 - after) * (1.0 - 0.8 * ramp) * vec2(1.1, 0.4);
	lean += ripple(p + 9.0, vec2(5.5, 1.5), speed, 0.9, own + 0.7, 1.6) * pulled * vec2(0.2, 1.1);
	float lostWide = smoothstep(0.03, 0.3, pixel), lostFine = smoothstep(0.006, 0.07, pixel);
	return vec3(lean, wide * wide * lostWide + (fine * fine + pulled * pulled) * (0.4 + lostFine));
}
`,ve=`
	vec2 p = toStream(vCity.xz);
	float s = behindCrest(p), speed = vWave.z, own = ownTime(p);
	vec2 step_ = fwidth(vCity.xz);
	float pixel = 0.5 * length(step_), pace = paceAt(s, speed);
	
	float open_ = (1.0 - min(uStand.x, 1.0)) * brokenEast(p.y) * smoothstep(-3.0, -2.2, s) * (1.0 - smoothstep(-0.2, 0.7, s));
	wGlass = max(vWave.y, open_);
	
	Turn t = lumpTurn(p, s, speed, own);
	vec4 one = texture2D(tMatter, lumpAt(t.a)), two = texture2D(tMatter, lumpAt(t.b));
	float lump = even2(one.r, two.r, t.share);
	vec2 bent = lean2(texture2D(tLean, lumpAt(t.a), 1.0).zw, texture2D(tLean, lumpAt(t.b), 1.0).zw, t.share);
	
	Turn l = turnOf(p, pace, beatAt(s) * 1.2, own + 0.37);
	float string = even2(texture2D(tMatter, l.a ${q(H.lace)}).g, texture2D(tMatter, l.b ${q(H.lace)}).g, l.share);
	vec2 near_ = l.a ${q(H.fine)}, far_ = l.b ${q(H.fine)};
	vec4 three = texture2D(tMatter, near_), four = texture2D(tMatter, far_);
	float thread = even2(three.g, four.g, l.share), curd = even2(three.r, four.r, l.share);
	vec2 curled = lean2(texture2D(tLean, near_, 0.6).zw, texture2D(tLean, far_, 0.6).zw, l.share);
	float grain = mix(two.b, one.b, t.share);
	float fields = textureLod(tMatter, (p - vec2(uTime * 1.3, 0.0)) / vec2(19.0, 7.0), 1.0).a;
	
	float broad = even2(texture2D(tMatter, lumpAt(t.a), 2.5).r, texture2D(tMatter, lumpAt(t.b), 2.5).r, t.share);
	float crest_ = even2(texture2D(tMatter, lumpAt(t.a) * 0.37, 3.0).r, texture2D(tMatter, lumpAt(t.b) * 0.37, 3.0).r, t.share);
	
	float before = 1.0 - smoothstep(-3.2, -1.8, s);
	vec2 drawn = vec2(3.7, 0.95);
	string = mix(string, even2(texture2D(tMatter, l.a / drawn).g, texture2D(tMatter, l.b / drawn).g, l.share), before);
	
	
	float thick = smoothstep(0.3, 0.8, vWave.x) * (1.0 - 0.7 * smoothstep(2.5, 7.0, s));
	vec4 share = mix(vec4(0.58, 0.22, 0.12, 0.2), vec4(0.3, 0.3, 0.2, 0.3), thick);
	string = 0.5 + 1.42 * (dot(share, vec4(string, thread, broad, crest_)) + 0.14 * mix(0.42, grain, thick) - 0.614);
	
	float foot_ = mix(-2.5, -1.15 - 0.6 * smoothstep(-0.6, 1.4, p.y) - 0.75 * smoothstep(1.2, 3.2, p.y), min(uStand.x, 1.0));
	float pit = wGlass * min(uStand.x, 1.0) * smoothstep(foot_ - 0.4, foot_ + 0.3, s);
	
	string = mix(string, 0.5 + 1.2 * (grain - 0.42) + 0.35 * (broad - 0.5), 0.85 * pit * (1.0 - thick));
	float torn = 1.2 * (fields - 0.5) + 0.9 * (broad - 0.5);
	float white = clamp(vWave.x + torn * 2.6 * vWave.x * (1.0 - vWave.x), 0.0, 1.0);
	white += mix(0.1, 0.22, min(uStand.x, 1.0)) * smoothstep(0.7, 0.96, white) * (1.0 - 0.8 * smoothstep(2.0, 5.0, s));
	
	
	float soft = 0.24 + 0.2 * before + min(pixel * 1.6, 0.2) + 0.25 * wGlass * min(uStand.x, 1.0) * (1.0 - vWave.x);
	soft = min(soft, 0.1 + white);
	wCover = smoothstep(1.0 - white - soft, 1.0 - white + soft, string) * smoothstep(0.015, 0.09, white);
	
	float carried = smoothstep(-0.2, 1.8, s) * (1.0 - smoothstep(14.0, 46.0, s)) * 0.8;
	float air = clamp(max(smoothstep(0.0, mix(0.7, 0.45, before), vWave.x) * 0.85, carried) + smoothstep(0.12, 0.8, string) * white * 0.6, 0.0, 1.0);
	
	
	float blur_ = 1.0 - min(uStand.x, 1.0);
	wRamp = wGlass * smoothstep(foot_ - 0.22 - 0.7 * blur_, foot_ + 0.2 + 0.7 * blur_, s + 0.1 * sin(1.3 * uTime + 1.7 * p.y) + 0.12 * (crest_ - 0.5));
	wLip = wGlass * smoothstep(-1.7, 0.1, s);
	air *= 1.0 - 0.45 * before;
	float deep = max(vWave.w, 0.05);
	vec3 bed = uBed * mix(0.6, 1.4, textureLod(tMatter, p / 3.0, 2.0).a);
	
	vec3 body = mix(uBody * (0.66 + 0.5 * fields + 0.18 * crest_), bed, exp(-uWell.y * deep * 2.3) * (1.0 - air));
	body = mix(body, uMilk, clamp(max(air * 0.9, wRamp * mix(mix(0.2, 0.52, smoothstep(foot_, foot_ + 1.9, s)), 0.55, pit) + wLip * 0.25), 0.0, 1.0) * mix(0.8, 1.2, lump));
	
	float pale = (1.0 - smoothstep(-1.6, 1.6, p.y + 2.6 * (crest_ - 0.5))) * smoothstep(foot_ - 0.2, foot_ + 0.5, s) * (1.0 - 0.75 * smoothstep(-1.0, -0.1, s));
	vec3 pitted = mix(vec3(0.27, 0.3, 0.265), vec3(0.74, 0.77, 0.76), pale) * (0.72 + 0.2 * lump + 0.2 * thread + 0.2 * grain)
		+ 0.12 * smoothstep(0.6, 0.95, grain) * (1.0 - smoothstep(0.01, 0.03, pixel));
	body = mix(body, pitted, 0.8 * pit * wRamp);
	
	
	float close = 1.0 - smoothstep(0.003, 0.011, pixel);
	grain = mix(grain, 0.42, max(smoothstep(0.006, 0.03, pixel), 0.7 * close));
	
	grain = 0.42 + (grain - 0.42) * (0.35 + 2.4 * curd * thread);
	
	float open = smoothstep(0.0, 0.68, broad * 0.3 + lump * 0.15 + curd * 0.35 + thread * 0.2);
	vec3 foam = mix(mix(vec3(0.5, 0.555, 0.5), vec3(0.4, 0.45, 0.41), close), vec3(1.16, 1.165, 1.15), open * mix(open, 1.0, 0.35));
	
	foam *= mix(0.64 + 0.96 * grain, 0.86 + 0.44 * grain, smoothstep(0.3, 2.5, s));
	
	foam *= mix(0.86, 1.0, min(uStand.x, 1.0));
	
	wFar = smoothstep(22.0, 47.0, s);
	body = mix(body, vec3(0.17, 0.24, 0.2), wFar);
	diffuseColor.rgb = mix(body, foam, wCover * mix(0.8, 1.0, smoothstep(0.2, 0.8, vWave.x)) * (1.0 - 0.18 * smoothstep(2.5, 6.0, s)));
	
	vec2 raised = 0.7 * vLean.xy + toCity(bent * vec2(0.8, 1.0) * (0.1 + 0.9 * heapAt(s, vWave.x)) + curled * 0.24);
	wFoamUp = normalize(vec3(-raised.x, 1.0, -raised.y));
	vec3 rippled = ripplesAt(p, s, speed, own, pixel, fields);
	vec2 lean = vLean.xy + toCity(rippled.xy * (1.0 - 0.5 * wCover));
	if (uWell.z > 0.0) lean += rainRings(vCity.xz) * (1.0 - smoothstep(0.008, 0.03, pixel));
	wSpread = sqrt(rippled.z + 0.0006 + 0.02 * air + 0.03 * wRamp);
	wUp = normalize(vec3(-lean.x, 1.0, -lean.y));
`,ye=`roughnessFactor = mix(0.2, 0.95, wCover);`,be=`
	normal = normalize((viewMatrix * vec4(mix(normalize(vec3(-0.6 * lean.x, 1.0, -0.6 * lean.y)), wFoamUp, wCover), 0.0)).xyz);
`,xe=`
	{
		vec3 toEye = normalize(cameraPosition - vCity);
		
		vec3 lit_ = reflectedLight.directDiffuse / max(diffuseColor.rgb, 0.002);
		vec2 odd_ = 1.0 - 2.0 * mod(floor(gl_FragCoord.xy), 2.0);
		lit_ += 0.5 * odd_.x * dFdx(lit_);
		lit_ += 0.5 * odd_.y * dFdy(lit_);
		reflectedLight.directDiffuse = max(lit_, 0.0) * max(diffuseColor.rgb, 0.002);
		
		float dim = dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722));
		reflectedLight.indirectDiffuse = uWell.x * mix(reflectedLight.indirectDiffuse, dim * diffuseColor.rgb / max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.002) * vec3(1.0, 1.01, 0.96), 0.72);
		float clear = 1.0 - wCover;
		
		float back_ = mix(mix(0.3, 0.5, wFar), 1.0, wCover);
		vec3 sunny = reflectedLight.directDiffuse * PI / max(diffuseColor.rgb, 0.002);
		
		reflectedLight.directDiffuse *= back_ * mix(vec3(0.88, 1.0, 1.4), vec3(1.0), max(wCover, wFar));
		float facing = max(dot(wUp, toEye), 0.03 + 0.4 * toEye.y);
		float shine = 0.02 + 0.98 * pow(1.0 - facing, 5.0) / (1.0 + 6.0 * wSpread);
		vec3 sum = vec3(0.0);
		vec3 from = vec3(vCity.x, vCity.y - STREAM, vCity.z);
		vec2 along = normalize(toEye.xz + 1e-4);
		if (clear > 0.02) {
			for (int i = -uRays; i <= uRays; i++) {
				vec2 lean = wUp.xz / wUp.y + along * float(i) * wSpread * 1.1;
				vec3 way = reflect(-toEye, normalize(vec3(lean.x, 1.0, lean.y)));
				
				way.y = abs(way.y) + 0.01;
				sum += gorge(from, normalize(way), 0.02 + wSpread * 0.7);
			}
		}
		
		reflectedLight.indirectSpecular = sum / float(2 * uRays + 1) * shine * clear * (1.0 + 1.6 * wRamp);
		if (uNight > 0.0) reflectedLight.directDiffuse += diffuseColor.rgb * lamps(from, mix(vec3(0.0, 1.0, 0.0), wFoamUp, wCover));
		vec3 half_ = normalize(toEye + uSun);
		float a = clamp(0.03 + wSpread * wSpread * 2.0, 0.03, 0.4), nh = max(dot(wUp, half_), 0.0);
		float peak = a * a / (PI * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0));
		float glint = 0.02 + 0.98 * pow(1.0 - max(dot(half_, toEye), 0.0), 5.0);
		reflectedLight.directSpecular = min(sunny * peak * glint * 0.25, vec3(30.0)) * clear;
		
		float vault = vCity.z - (${K(g(0))} + vCity.x * ${K(g(1)-g(0))});
		reflectedLight.directDiffuse *= 1.0 - smoothstep(0.2, 1.4, vault);
		reflectedLight.directSpecular *= 1.0 - smoothstep(0.2, 1.4, vault);
		reflectedLight.indirectDiffuse *= 1.0 - 0.92 * smoothstep(-0.5, 6.0, vault);
		reflectedLight.indirectSpecular *= 1.0 - 0.92 * smoothstep(0.0, 4.0, vault);
		
		float through = pow(max(dot(-toEye, uSun), 0.0), 3.0) * wLip * clear;
		reflectedLight.directDiffuse += sunny * through * vec3(0.1, 0.2, 0.07);
	}
`,Se={spring:{body:[.13,.175,.08],milk:[.3,.345,.26],bed:[.085,.075,.035],murk:1.3,wood:[.06,.085,.022],crowns:[3.6,.24,.7],reaches:.55,glare:3.4,stand:[.8,.5,.03]},summer:{body:[.205,.265,.13],milk:[.32,.355,.295],bed:[.09,.08,.036],murk:1.6,wood:[.045,.072,.018],crowns:[3,.14,1],reaches:.58,glare:7,stand:[1,.04,0]},autumn:{body:[.034,.041,.031],milk:[.265,.315,.2],bed:[.075,.062,.03],murk:1.1,wood:[.1,.08,.05],crowns:[3.8,.3,.45],reaches:.62,glare:3,stand:[0,1.45,.13]},winter:{body:[.022,.0265,.02],milk:[.28,.32,.26],bed:[.07,.062,.036],murk:1,wood:[.085,.08,.07],crowns:[4.5,.42,.1],reaches:.72,glare:1.9,stand:[.3,1.3,.12]}},Y=({season:e})=>Se[e],Ce=`
uniform float uTime;
varying vec4 vWave;
varying vec3 vLean;
${b}
${U}
`,we=`
	vec4 here_ = eisbachSurface(position.xz);
	vec2 step_ = vec2(0.1, 0.0);
	vLean.xy = (vec2(eisbachSurface(position.xz + step_.xy).x, eisbachSurface(position.xz + step_.yx).x) - here_.x) / 0.1;
	vec2 stream_ = toStream(position.xz);
	float behind_ = behindCrest(stream_);
	here_.y = foamHere(stream_, behind_, here_.y);
	float lift_ = liftAt(stream_, behind_, here_.y, here_.w);
	vLean.z = here_.x;
	vWave = vec4(here_.yzw, here_.x + lift_ - eisbachBed(position.xz));
	vec3 objectNormal = normalize(vec3(-vLean.x, 1.0, -vLean.y));
`;function Te(e,t){return{tMatter:{value:e},tLean:{value:t},uTime:E.uTime,uLand:T.uLand,uCrest:{value:new a},uBody:{value:new a},uMilk:{value:new a},uBed:{value:new a},uWood:{value:new a},uCrowns:{value:new a},uWell:{value:new a},uGlare:{value:1},uRays:{value:1},uStand:{value:new a}}}function Ee(e,t=new a){let n=w(-5,e),r=w(0,e),i=w(5,e);return t.set(r,(i-n)/10,(i+n-2*r)/50)}function De(e,{time:t,air:n,sun:r}){Ee(t,e.uCrest.value);let i=Y(n);e.uBody.value.fromArray(i.body),e.uMilk.value.fromArray(i.milk),e.uBed.value.fromArray(i.bed),e.uWood.value.fromArray(i.wood),e.uCrowns.value.fromArray(i.crowns);let a=Math.min(Math.max(r.altitude/25,0),1)*(1-n.cover),o=i.reaches*(1+.5*a);e.uWell.value.set(o,i.murk,Math.min(n.rain,1)),e.uStand.value.fromArray(i.stand),e.uGlare.value=i.glare*(.3+.7*n.cover)}var Oe=e=>e.replaceAll(`interleavedGradientNoise( gl_FragCoord.xy )`,`fract( interleavedGradientNoise( floor( gl_FragCoord.xy * 0.5 ) )
			+ dot( mod( floor( gl_FragCoord.xy ), 2.0 ), vec2( 0.25, 0.5 ) ) )`);function ke(e){let t=new te({color:0xffffff,roughness:.2});D(t,{soak:0,film:.2,snow:!1,head:`${b}\n${U}\n${J}`,colour:ve,rough:ye});let n=t.onBeforeCompile;return t.onBeforeCompile=(r,i)=>{n.call(t,r,i),Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>\n${Ce}`).replace(`#include <beginnormal_vertex>`,we).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x, ${y.toFixed(3)} + here_.x + lift_, position.z);`);let a=(e,t)=>{r.fragmentShader=r.fragmentShader.replace(`#include <${e}>`,`#include <${e}>\n${t}`)};r.fragmentShader=r.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,Oe(k.shadowmap_pars_fragment)),a(`envmap_physical_pars_fragment`,_e),a(`normal_fragment_maps`,be),a(`aomap_fragment`,xe)},t.customProgramCacheKey=()=>`eisbach-water`,t}var X=-659,Ae=e=>{let t=Math.max(e+675,-695-e,0);return Math.min(.105+t*.02,.5)};function je(e=1){let t=[X];for(;t.at(-1)>_.north;)t.push(t.at(-1)-Ae(t.at(-1))*e);return t[t.length-1]=_.north,t}var Z={near:[104,1],plain:[52,2],far:[16,5]},Me=150,Ne=(e,t)=>e>Me?Z.far:t===`low`?Z.plain:Z.near;function Pe(e,t=1){let n=je(t),r=new Float32Array((e+1)*n.length*3),o=[];n.forEach((t,n)=>{let[i,a]=[ne(t),ie(t)];for(let s=0;s<=e;s++){let c=(n*(e+1)+s)*3;if(r[c]=i+(a-i)*s/e,r[c+1]=y,r[c+2]=t,!n||s===e)continue;let[l,u]=[(n-1)*(e+1)+s,n*(e+1)+s];o.push(l,l+1,u,u,l+1,u+1)}});let s=new f;s.setAttribute(`position`,new h(r,3)),s.setIndex(new h(new Uint32Array(o),1));let c=new u(new a(903,y-1,_.north),new a(920,y+2,X));return s.boundingBox=c,s.boundingSphere=c.getBoundingSphere(new i),s}var Q={drops:3600,tufts:640,mist:34},$=9.81,Fe=`
attribute vec4 seed;
attribute float kind;
uniform float uTime, uCold;
uniform vec2 uScreen;
uniform vec3 uDrift;
varying vec2 vSide;
varying vec3 vShow;
varying vec2 vPick;
${b}
${U}
vec4 dice(vec2 p) {
	vec4 q = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
	q += dot(q, q.wzxy + 33.33);
	return fract((q.xxyz + q.yzzw) * q.zywx);
}
 
vec2 streamOf(float s, float v) { return vec2(uCrest.x + v * (uCrest.y + v * uCrest.z) + s, v); }
vec3 onWater(vec2 p) {
	vec2 at = vec2(${x.at[0].toFixed(3)}, ${x.at[1].toFixed(3)}) + toCity(p);
	vec4 here = eisbachSurface(at);
	float s = behindCrest(p);
	return vec3(at.x, here.x + liftAt(p, s, foamHere(p, s, here.y), here.w), at.y);
}
 
void born(vec4 a, vec4 b, out vec2 p, out vec3 go) {
	float along = b.x * b.x;
	if (a.x < 0.42 * max(uStand.x, 0.15)) {
		float v = mix(2.6, 6.1, b.y);
		p = streamOf(mix(-0.9, -3.4 * uStand.x, smoothstep(2.4, 5.2, v)) + 0.1 + 2.6 * along, v);
		go = vec3(mix(-0.9, 0.7, a.y), 0.0, mix(-0.7, 0.7, a.z));
	} else if (a.x < 0.66) {
		p = streamOf(1.3 + 4.2 * along, mix(-4.8, 5.4, b.y));
		go = vec3(mix(-0.5, 1.5, a.y), 0.0, mix(-0.6, 0.6, a.z));
	} else if (a.x < 0.8) {
		p = streamOf(mix(-0.7, 2.0, b.x), mix(-6.0, -4.0, b.y));
		go = vec3(mix(-0.6, 0.9, a.y), 0.0, mix(-0.3, 1.0, a.z));
	} else {
		float z = mix(-676.0, -696.0, b.x);
		vec2 wall = eisbachWalls(z);
		vec2 at = a.x < 0.93 ? vec2(wall.y - 0.05 - 0.25 * b.y, z) : vec2(wall.x + 0.05 + 0.25 * b.y, z);
		p = toStream(at);
		go = vec3(mix(0.0, 1.4, a.y), 0.0, (a.x < 0.93 ? -1.0 : 1.0) * a.z * 0.9);
	}
}
void main() {
	bool drop = kind < 0.5, tuft = kind > 0.5 && kind < 1.5;
	float hop = drop ? 0.12 + 0.88 * pow(seed.x, 3.2) : 0.04 + 0.16 * seed.x;
	float rise = sqrt(2.0 * ${$.toFixed(2)} * hop);
	float life = drop ? 2.0 * rise / ${$.toFixed(2)} * 1.06 : tuft ? 0.34 + 0.3 * seed.x : 4.0 + 3.0 * seed.x;
	
	float beat = uTime / (life * (drop ? 1.5 : 1.0)) + seed.y * 17.0;
	float turn = floor(beat), age = (beat - turn) * life * (drop ? 1.5 : 1.0);
	vec2 own = vec2(seed.z * 511.0 + kind * 37.0, seed.w * 733.0) + mod(turn, 512.0) * vec2(1.37, 3.11);
	vec4 a = dice(own), b = dice(own + 17.31);
	vec2 p;
	vec3 go;
	born(a, b, p, go);
	vec3 at = onWater(p);
	vec3 way = vec3(toCity(go.xz), rise).xzy;
	float share = age / life, wide, tall, show;
	vec3 off, along;
	if (drop) {
		off = way * age + vec3(0.0, -0.5 * ${$.toFixed(2)} * age * age, 0.0);
		along = way + vec3(0.0, -${$.toFixed(2)} * age, 0.0);
		wide = 0.002 + 0.005 * b.w * b.w;
		
		tall = wide + length(along) * 0.0032;
		show = age < life ? 0.85 : 0.0;
	} else if (tuft) {
		off = way * age * 0.8 + vec3(0.0, -0.32 * ${$.toFixed(2)} * age * age, 0.0);
		along = vec3(0.0, 1.0, 0.0);
		wide = (0.05 + 0.1 * b.w) * (0.6 + 0.8 * share);
		tall = wide * (0.7 + 0.5 * b.z);
		show = 0.95 * smoothstep(0.0, 0.2, share) * (1.0 - smoothstep(0.45, 1.0, share));
	} else {
		off = uDrift * age + vec3(0.0, 0.12 + 0.1 * age, 0.0) + vec3(toCity(vec2(0.9 * age, 0.0)), 0.0).xzy;
		along = vec3(0.0, 1.0, 0.0);
		wide = 0.9 + 0.8 * b.w + 0.3 * share;
		tall = wide * 0.45;
		show = (0.02 + 0.115 * uCold) * sin(share * 3.14159);
	}
	vec3 world = vec3(at.x, ${y.toFixed(3)} + at.y, at.z) + off;
	vec3 toEye = cameraPosition - world;
	float away = length(toEye);
	float pixel = away * 2.0 / (projectionMatrix[1][1] * uScreen.y);
	
	float least = drop ? pixel * 0.6 : 0.0;
	show *= min(wide / max(wide, least), 1.0);
	wide = max(wide, least);
	tall = max(tall, least);
	vec3 across = normalize(cross(along, toEye));
	along = normalize(drop ? along : cross(toEye, across));
	world += across * position.x * wide + along * position.y * tall;
	
	show *= drop ? mix(0.3, 1.0, smoothstep(2.0, 8.0, away)) : smoothstep(3.0, 8.0, away);
	show *= smoothstep(0.25, 0.9, away) * (1.0 - smoothstep(45.0, 80.0, away));
	vSide = position.xy;
	vPick = position.xy * (tuft ? 0.045 : 0.09) + a.zw;
	vShow = vec3(show, kind, away);
	gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`,Ie=`
varying vec2 vSide;
varying vec3 vShow;
varying vec2 vPick;
uniform sampler2D tMatter;
uniform vec3 uLand;
uniform float uLit, uNight;
void main() {
	float r = dot(vSide, vSide);
	float show = vShow.x;
	
	vec3 light = mix(vec3(dot(uLand, vec3(0.2126, 0.7152, 0.0722))), uLand, 0.35) * uLit;
	
	light += vec3(0.05, 0.033, 0.017) * uNight;
	if (vShow.y < 0.5) show *= 1.0 - smoothstep(0.35, 1.0, r);
	else {
		vec4 matter = texture2D(tMatter, vPick);
		if (vShow.y < 1.5) {
			float thin = 0.25 + 0.7 * r;
			show *= smoothstep(thin, thin + 0.55, matter.g * 0.7 + matter.b * 0.45) * (1.0 - smoothstep(0.6, 1.0, r));
			show *= 1.0 - 0.85 * uNight;
			light *= 0.72 + 0.35 * matter.r + 0.12 * vSide.y;
		} else show *= (1.0 - smoothstep(0.1, 1.0, r)) * (0.4 + 1.2 * matter.a);
	}
	if (show < 0.004) discard;
	gl_FragColor = vec4(light, show);
}`;function Le(){let n=new t;n.setAttribute(`position`,new h(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let r=Q.drops+Q.tufts+Q.mist,[o,s]=[new Float32Array(r*4),new Float32Array(r)],c=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)};for(let e=0;e<r;e++){s[e]=e<Q.mist?2:+(e<Q.mist+Q.tufts);for(let t=0;t<4;t++)o[e*4+t]=c(e*4+t)}return n.setAttribute(`seed`,new e(o,4)),n.setAttribute(`kind`,new e(s,1)),n.instanceCount=r,n.boundingSphere=new i(new a(x.at[0],y,x.at[1]-5),17),n}var Re=class{renderer;mesh;drift=new a;constructor(e,t){this.renderer=t;let n=new r({uniforms:{...e,uTime:E.uTime,uNight:E.uNight,uLand:T.uLand,uScreen:{value:new l(1,1)},uDrift:{value:this.drift},uLit:{value:1},uCold:{value:0}},vertexShader:Fe,fragmentShader:Ie,transparent:!0,depthWrite:!1,blending:1,toneMapped:!1});this.mesh=new p(Le(),n),this.mesh.name=`spray`}update({air:e,sun:t}){let n=this.mesh.material.uniforms;this.renderer.getDrawingBufferSize(n.uScreen.value),this.drift.set(e.windTo[0],0,e.windTo[1]).multiplyScalar(.06*e.wind),n.uLit.value=1.25*Y(e).reaches*(.55+.45*e.cover);let r=e.season===`winter`?1:e.season===`summer`?0:.35,i=Math.min(Math.max((25-t.altitude)/30,.15),1);n.uCold.value=r*i*(1-e.rain)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},ze=80,Be=async({renderer:e,turn:t})=>{let{matter:n,lean:r}=await B(t),i=Te(n,r),a=ke(i),o=new Map,s=new p(void 0,a);s.receiveShadow=!0;let l=new c;l.name=`eisbach-water`,l.add(s);let u=new Re(i,e),d=ge(i);return l.add(d,u.mesh),{layer:`map`,object:l,update(e){let{x:t,y:n,z:r}=e.camera.position,a=Math.hypot(t-x.at[0],n,r-x.at[1]),c=Ne(a,e.quality);o.has(c)||o.set(c,Pe(c[0],c[1])),s.geometry=o.get(c),i.uRays.value=e.quality===`low`?0:1,u.mesh.visible=d.visible=a<ze,De(i,e),u.update(e)},dispose(){u.dispose(),d.geometry.dispose(),d.material.dispose();for(let e of o.values())e.dispose();a.dispose(),n.dispose(),r.dispose()}}};export{Be as build};