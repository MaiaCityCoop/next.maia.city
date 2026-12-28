import{n as e}from"./BLXQ4ufn.js";import{B as t,Dn as n,Lt as r,On as i,Tt as a,Un as o,at as s,ot as c,rr as l}from"./Dy7uKZee.js";import{A as u,At as d,Ct as f,D as p,Dt as m,E as ee,Et as h,Ft as g,G as _,It as v,L as te,Lt as y,M as b,Mt as ne,Nt as re,Ot as ie,Pt as ae,R as oe,St as se,T as ce,Tt as le,W as ue,_t as x,a as de,at as fe,bt as pe,dt as me,et as he,ft as ge,g as S,gt as _e,ht as ve,i as ye,it as be,jt as xe,k as Se,kt as Ce,lt as we,m as Te,mt as Ee,n as De,ot as Oe,pt as ke,q as C,r as Ae,t as je,tt as Me,ut as w,v as Ne,vt as Pe,wt as T,xt as E,y as Fe,yt as D}from"./BijksSSe.js";import{a as Ie,n as O,o as Le,t as k}from"./B07A6rjk.js";import{c as Re,i as ze,n as Be,o as Ve,t as He}from"./B-5sUJJP.js";import{n as Ue}from"./ChfsTlsx.js";import{t as We}from"./D3IkgAPv.js";import{t as Ge}from"./BiaChjX2.js";import{a as Ke,c as qe,d as Je,f as Ye,i as Xe,l as Ze,m as Qe,n as $e,o as et,p as tt,r as nt,s as rt,t as it,u as at}from"./Dk-hmlNZ.js";var ot=.6,st=E.thighL[1]-E.shinL[1],ct=E.shinL[1]-E.footL[1],lt=E.footL[1],ut=.063,dt=-.147,ft=.3,pt=-.85,mt=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)},ht=e=>e-Math.floor(e);function gt(e,t){let n=ft*(1-mt(0,.09,e))+pt*mt(.34,.63,e),r=-t*ot*.42+t*e,i=n>0?ut:dt,[a,o]=[Math.cos(n),Math.sin(n)];return{y:lt*a+i*o,z:r+i+lt*o-i*a,pitch:n}}function _t(e,t){let n=ht(e);if(n<=ot)return gt(n,t);let r=(n-ot)/.4,[i,a]=[gt(ot,t),gt(0,t)],o=t*.4,[s,c]=[r*r,r*r*r],l=(2*c-3*s+1)*i.z+(c-2*s+r)*o+(3*s-2*c)*a.z+(c-s)*o;return{y:k(i.y,a.y,mt(0,1,r))+.035*Math.sin(Math.PI*Math.min(r*1.15,1)),z:l,pitch:k(i.pitch,a.pitch,mt(0,.85,r))}}function vt(e,t){let n=Math.min(Math.hypot(e,t),(st+ct)*.9995),r=Math.atan2(t,e),i=(st**2+n**2-ct**2)/(2*st*n),a=(st**2+ct**2-n**2)/(2*st*ct);return{thigh:r+Math.acos(Math.min(i,1)),knee:Math.acos(Math.max(a,-1))-Math.PI}}function yt(e,t){let n=e*Math.PI*2,[r,i]=[Math.cos(n),Math.sin(n)],a=t/1.4,[o,s]=[.0225+.0444*(t-1.24),.0185+.0415*(t-1.24)],c={shift:[-.017*i,-o-s*Math.cos((e-.01)*Math.PI*4),0],hips:[-.03,-.085*a*r,-.045*i],chest:[-.03*a,.17*a*r,.055*i],head:[.035,-.08*r,0],upperL:[-.36*a*r-.04,0,-.05],upperR:[.36*a*r-.04,0,.05],foreL:[.3-.17*a*r,0,.055],foreR:[.3+.17*a*r,0,-.055],handL:[.05,0,0],handR:[.05,0,0]},l=f(c),u=n=>{let o=_t(n===`L`?e:e+.5,t),s=se(l[D.hips],E[`thigh${n}`]),{thigh:u,knee:d}=vt(s.y-o.y,s.z-o.z),f=n===`L`?.035:-.035;c[`thigh${n}`]=[u+.03,.085*a*r,f+.045*i],c[`shin${n}`]=[d,0,0],c[`foot${n}`]=[o.pitch-u-d,n===`L`?.1:-.1,0]};return u(`L`),u(`R`),c}var bt=[1.24,1.42,1.6],xt=e=>e<1.24?0:e<1.5?1:2,A=(e,t,n=0)=>Math.sin((e*t+n)*Math.PI*2),St=(e,t=0)=>{let n=A(e,1,t);return Math.sign(n)*Math.min(Math.abs(n)*2.2,1)};function Ct(e){let t=A(e,1),n={shift:[-.04+.006*t,-.012,-.022+.004*A(e,2)],hips:[.05,.05,-.06-.008*t],chest:[.035+.008*A(e,3),-.03,.085+.01*t],head:[-.13+.03*A(e,2,.2),.16*A(e,1,.6),-.02],upperL:[0,0,-.03],foreL:[.2,0,.045],handL:[.06,.12,0],upperR:[-.06,0,.045],foreR:[.32,0,-.05],handR:[.1,-.2,0]};return Ke(n,{x:.012,z:.012,out:.2},{x:.03,z:-.045,out:-.36})}function wt(e){let t=A(e,1,.15),n={shift:[.03+.006*t,-.022,.034+.006*A(e,2)],hips:[.01,.16,.045+.006*t],chest:[-.02+.008*A(e,3),-.13+.02*t,-.065],head:[-.03+.02*A(e,2),.2*St(e,.3),.02],upperL:[.1,0,-.045],foreL:[.26,0,.05],handL:[.04,.2,0],upperR:[-.04,0,.035],foreR:[.15,0,-.03],handR:[.05,-.05,0]};return Ke(n,{x:.005,z:-.13,out:.1},{x:.012,z:.075,out:-.4})}function Tt(e){let t=A(e,1),n=.5+.5*St(e,.1),r={shift:[.045+.006*t,-.012,.006],hips:[.01,.07+.05*n,.065],chest:[.012+.008*A(e,3),.05+.2*n,-.09-.01*t],head:[-.03+.02*A(e,2,.4),.1+.42*n,.03],upperL:[-.05,0,-.04],foreL:[.34,0,.06],handL:[.12,.1,0],upperR:[.07,0,.04],foreR:[.17,0,-.045],handR:[.03,-.25,0]};return Ke(r,{x:-.02,z:-.03,out:.42},{x:.012,z:.015,out:-.1})}function Et(e){let t=([e,t,n])=>[e,-t,-n],n={};for(let[r,i]of Object.entries(e)){if(r===`shift`||r===`hold`)continue;let e=r.replace(/[LR]$/,e=>e===`L`?`R`:`L`);n[e]=t(i)}let[r,i,a]=e.shift??[0,0,0];return{...n,shift:[-r,i,a]}}var Dt=(e,t,n,r)=>[{name:e,poses:t,round:n,at:r},{name:`${e}2`,poses:t,round:n*1.13,at:e=>Et(r(e))}],Ot=[...Dt(`slouch`,20,11,Ct),...Dt(`halted`,20,13.5,wt),...Dt(`turned`,20,16,Tt)];function kt(e){let t=e*Math.PI*2,n=e=>{let n=t+e;return[.42*Math.cos(n),Math.max(-Math.sin(n),0)*.8]},[r,i,a,o]=[n(0),n(Math.PI),n(Math.PI/2),n(Math.PI*1.5)];return{shift:[0,.008*Math.cos(t*2),0],head:[.06*Math.cos(t*2),.05*Math.sin(t),0],thighL:[r[0]+r[1]*.5,0,0],shinL:[-r[1],0,0],thighR:[i[0]+i[1]*.5,0,0],shinR:[-i[1],0,0],upperL:[a[0],0,0],foreL:[-a[1],0,0],upperR:[o[0],0,0],foreR:[-o[1],0,0],handL:[0,.35*Math.sin(t*2),0]}}function At(e){let t=e*Math.PI*2;return{head:[-.12+.12*Math.sin(t),.4*Math.sin(t),.05*Math.sin(t*2)],handL:[0,.4*Math.sin(t*6),0]}}var jt=[...bt.map((e,t)=>({name:`walk${t}`,poses:20,round:e,at:t=>yt(t,e)})),...nt,{name:`dogWalk`,poses:12,round:.8,at:kt},{name:`dogStand`,poses:16,round:4,at:At},...Xe,...Ot],Mt=[],Nt=0;for(let{name:e,poses:t,round:n}of jt)Mt.push({name:e,row:Nt,poses:t,round:n}),Nt+=t;var Pt=it.map(({name:e,poses:t,round:n})=>{let r={name:e,row:Nt,poses:t,round:n};return Nt+=t,r}),Ft=Nt,It=e=>Mt.findIndex(t=>t.name===e),Lt=(e,t)=>It(e===`stand`?[`stand`,`lounge`,`wait`][Math.floor(Math.abs(t)*7.31%1*3)]:e),Rt=[`stand`,`lounge`,`wait`,...Ot.map(e=>e.name)].map(It),zt=(e,t)=>e===`stand`?Rt[Math.floor(Math.abs(t)*.7548%1*Rt.length)]:Lt(e,t),j=e=>Pt.findIndex(t=>t.name===e),Bt=pe.length*3;function Vt(){let e=new Float32Array(Bt*Ft*4),t=(t,n,r)=>{let i=f(n),a=i[D.chest].clone().invert();i.forEach((n,i)=>{let o=(r?a.clone().multiply(n):n).elements;for(let n=0;n<3;n++)for(let r=0;r<4;r++)e[(t*Bt+i*3+n)*4+r]=o[r*4+n]})};return jt.forEach((e,n)=>{for(let r=0;r<e.poses;r++)t(Mt[n].row+r,e.at(r/e.poses),!1)}),it.forEach((e,n)=>{for(let r=0;r<e.poses;r++)t(Pt[n].row+r,e.at(r/e.poses),!0)}),e}var M=e=>e.toFixed(5),Ht=e=>`(code / ${e}) % 2 == 1`,Ut=`
float bellOf(float v, float wide) { v /= wide; return exp(-v * v); }
/** A number of one's own from -1 to 1, mostly near 0. */
float ownOf(float seed, float salt) {
	float a = fract(sin(seed * 91.7 + salt * 12.9898) * 43758.5453);
	float b = fract(sin(seed * 47.3 + salt * 78.233) * 24634.6345);
	return a + b - 1.0;
}
struct Own { vec4 wide, nose, form, off; };
Own ownHead(float seed) {
	return Own(vec4(ownOf(seed, 1.0), ownOf(seed, 2.0), ownOf(seed, 3.0), ownOf(seed, 4.0)),
		vec4(ownOf(seed, 5.0), ownOf(seed, 6.0), ownOf(seed, 7.0), ownOf(seed, 8.0)),
		vec4(ownOf(seed, 9.0), ownOf(seed, 10.0), ownOf(seed, 11.0), ownOf(seed, 12.0)),
		vec4(ownOf(seed, 13.0), ownOf(seed, 14.0), ownOf(seed, 15.0), ownOf(seed, 16.0)));
}
/** Where a point of the mean head lies on this one. */
vec3 pulled(Own o, vec3 r) {
	float ahead = smoothstep(0.03, -0.05, r.z);
	vec3 p = r;
	// Jaw, cheek bones, temples: each as broad as it likes.
	float jaw = bellOf(r.y - 1.572, 0.03), cheek = bellOf(r.y - 1.633, 0.026), brow = smoothstep(1.65, 1.71, r.y);
	p.x *= 1.0 + 0.085 * o.wide.x * jaw + 0.05 * o.wide.y * cheek + 0.035 * o.wide.z * brow;
	// The lower face long or short, the nose too, the skull high or low, the back of it round or flat.
	float chin = smoothstep(${M(C+.002)}, 1.558, r.y) * smoothstep(1.5, 1.545, r.y);
	p.y -= 0.0055 * o.wide.w * chin * ahead;
	p.y += 0.007 * o.form.w * smoothstep(1.69, 1.76, r.y);
	p.z += 0.007 * o.form.x * smoothstep(0.03, 0.1, r.z) * smoothstep(1.52, 1.62, r.y);
	float side = abs(r.x);
	float bridge = bellOf(r.x, 0.0115) * ahead * step(r.z, -0.05);
	float tip = bellOf(r.y - 1.6235, 0.009) * bellOf(r.x, 0.017) * step(r.z, -0.075);
	p.z -= bridge * (0.0032 * o.nose.x * bellOf(r.y - 1.647, 0.012) + 0.0045 * o.nose.y * bellOf(r.y - 1.6245, 0.012));
	p.y += tip * 0.0032 * o.nose.z;
	p.x += r.x * tip * 0.24 * o.nose.w;
	// Chin, brow and lips come forward or stay back.
	p.z -= ahead * bellOf(r.x, 0.028) * (0.0042 * o.form.y * bellOf(r.y - 1.559, 0.014)
		+ 0.002 * o.off.w * bellOf(r.y - ${M(C)}, 0.01));
	p.z -= ahead * 0.0028 * o.form.z * bellOf(r.y - 1.6755, 0.01) * smoothstep(0.06, 0.035, side);
	// Eyes nearer to each other or further apart.
	p.x += sign(r.x) * 0.0016 * o.off.x * bellOf(side - ${M(_[0])}, 0.02) * bellOf(r.y - ${M(_[1])}, 0.02) * ahead;
	// Nobody is the same left and right.
	p.x += ahead * o.off.y * 0.0018 * smoothstep(1.665, 1.6, r.y) * smoothstep(1.5, 1.55, r.y);
	p.y += ahead * o.off.z * 0.0009 * clamp(r.x / 0.03, -1.0, 1.0) * bellOf(r.y - 1.64, 0.045);
	return p;
}
/**
 * How a head sits on this body: whoever is heavy has a fuller jaw, neck and chin, and hardly
 * anybody stands like a bust: heads are carried ahead of the shoulders and sunk between them.
 */
void carriedHead(float girth, float seed, inout vec3 r) {
	float heavy = clamp((girth - 1.0) * 5.0, -0.8, 1.0);
	// Only above the collar, or skin would come through it.
	float low = smoothstep(1.655, 1.575, r.y) * smoothstep(1.485, 1.55, r.y);
	r.x *= 1.0 + (heavy > 0.0 ? 0.1 : 0.06) * heavy * low;
	r.z += 0.006 * heavy * low * smoothstep(0.0, 0.06, r.z);
	// Under the chin a second one.
	float under = bellOf(r.y - 1.528, 0.017) * smoothstep(0.0, -0.05, r.z) * max(heavy, 0.0);
	r.yz -= vec2(0.006, 0.011) * under;
	float sunk = (0.35 + 0.65 * fract(seed * 5.31)) * smoothstep(1.465, 1.585, r.y);
	r.yz -= vec2(0.015, 0.02) * sunk;
}
/** 0 open, 1 shut: a fifth of a second every few, at everybody's own beat. */
float blinkOf(float seed, float time) {
	float t = time / (2.6 + 2.8 * fract(seed * 17.3)) + seed * 91.0;
	float beat = fract(t + 0.25 * sin(floor(t) * 7.7));
	return smoothstep(0.0, 0.018, beat) * smoothstep(0.055, 0.025, beat);
}
/** How far the mouth stands open: syllables, words, and the other one's turn. */
float speechOf(float seed, float time) {
	float turn = smoothstep(0.1, 0.35, sin(time * 0.55 + seed * 40.0) + 0.35 * sin(time * 1.31 + seed * 9.0));
	float word = 0.55 + 0.45 * sin(time * 3.7 + seed * 23.0);
	return turn * word * (0.5 + 0.5 * sin(time * 17.0 + 2.0 * sin(time * 5.0 + seed * 70.0)));
}
void shutLid(float shut, inout vec3 r) {
	float side = sign(r.x);
	vec3 c = vec3(${M(_[0])} * side, ${M(_[1])}, ${M(_[2])});
	vec3 d = r - c;
	float far = length(d), t = (abs(r.x) - 0.0168) / 0.0294;
	// The row the lid belongs to goes on round the head: that stays.
	shut *= smoothstep(-0.06, 0.06, t) * smoothstep(1.06, 0.94, t);
	if (shut <= 0.0 || far > 0.03) return;
	t = clamp(t, 0.0, 1.0);
	float low = -0.0017 + 0.0024 * t - 0.0044 * pow(sin(3.14159 * pow(t, 1.22)), 0.82);
	d.y = mix(d.y, low + max(far - ${M(ue+.0016)}, 0.0) * 0.5, shut);
	d.z = -sqrt(max(far * far - d.y * d.y - d.x * d.x, 1e-6));
	r = c + d;
}
void openJaw(float open, inout vec3 r) {
	float near = smoothstep(${M(C-.018)}, ${M(C-.002)}, r.y);
	float w = mix(1.0, smoothstep(0.027, 0.006, abs(r.x)), near) * smoothstep(0.0, -0.045, r.z)
		* smoothstep(1.53, 1.55, r.y);
	r.y -= open * w * 0.0105;
	r.z += open * w * 0.0035;
}
/** The upper lid of a measured head turns about the ball; every corner of it knows how far. */
void turnLid(float by, inout vec3 r) {
	vec3 c = vec3(sign(r.x) * ${M(_[0])}, ${M(_[1])}, ${M(_[2])});
	float co = cos(by), si = sin(by);
	r.yz = c.yz + mat2(co, -si, si, co) * (r.yz - c.yz);
}
/** How far a place of the lower face goes along with the jaw, read off the measured heads. */
float onJaw(vec3 r) {
	float front = smoothstep(-0.06, -0.1, r.z);
	float down = 1.0 - smoothstep(mix(1.54, 1.566, front), mix(1.615, 1.586, front), r.y);
	return down * (1.0 - smoothstep(-0.085, 0.0, r.z)) * smoothstep(1.5, 1.54, r.y - 0.7 * (r.z + 0.08));
}
/**
 * What moves in a measured face. Its corners say themselves how far they go along: a lid by the
 * first number they were told, the jaw by the second. The corners of the mouth lift a little, with
 * some people more than with others, and fall when it opens wide.
 */
void movedFace(float seed, int code, float shut, float open, inout vec3 r) {
	if (${Ht(d.lid)}) turnLid(cornerTold.x * shut, r);
	if (r.y > 1.632 || cornerTold.y > ${M(te+.01)}) return;
	float jaw = open * cornerTold.y / ${M(te)};
	float side = abs(r.x);
	float corner = bellOf(side - 0.027, 0.012) * bellOf(r.y - 1.582, 0.012) * smoothstep(-0.05, -0.066, r.z);
	float glad = (0.35 + 0.65 * ownOf(seed, 17.0)) * (1.0 - 0.5 * open);
	r += corner * glad * vec3(sign(r.x) * 0.0012, 0.0019, 0.0008);
	r.yz += jaw * vec2(-0.0098, 0.0034);
}
/** The whole of it for one corner of head, hair or hat, before the head turns. */
void ownFace(float seed, float mark, float shut, float open, inout vec3 r, inout vec3 way) {
	int code = int(fract(mark) * ${g}.0 + 0.5);
	Own o = ownHead(seed);
	bool measured = ${Ht(d.measured)};
	// The ball sinks a little while the lid comes down over it.
	if (mark >= 13.0 && !measured) r.z += 0.0055 * smoothstep(0.0, 0.35, shut);
	if (mark < 1.0 && measured) movedFace(seed, code, shut, open, r);
	else if (mark < 1.0) {
		if (shut > 0.0 && r.y > 1.6 && r.z < -0.03 && ${Ht(d.lid)}) shutLid(shut, r);
		if (open > 0.0 && ${Ht(d.jaw)}) openJaw(open, r);
	}
	// Nobody's hair is as thick as the next one's.
	else if (mark < 2.0 && code < ${ke}) r += way * 0.003 * o.nose.x * smoothstep(1.55, 1.68, r.y);
	// A beard goes along with the jaw it grows on.
	else if (mark < 2.0) r.yz += open * onJaw(r) * vec2(-0.0098, 0.0034);
	vec3 at = pulled(o, r);
	// The way out turns as the skin around it is pulled.
	vec3 a = normalize(abs(way.y) < 0.9 ? cross(vec3(0.0, 1.0, 0.0), way) : cross(vec3(1.0, 0.0, 0.0), way));
	vec3 b = cross(way, a);
	const float e = 0.002;
	vec3 turned = cross(pulled(o, r + a * e) - at, pulled(o, r + b * e) - at);
	way = normalize(turned);
	r = at;
}
`,Wt={shoulders:0,belly:0,stoop:0},Gt=32768,Kt={belly:.0125,hips:.0085,clear:.007,shoulders:.024},qt=.045,Jt=1.5;function Yt(e,{shoulders:t,belly:n,stoop:r,hips:i=0,clear:a=0},o=S()){let s=Math.round(Math.min(Math.max(t,-3),4))+3,c=e=>Math.round(Math.min(Math.max(e,0),7)),l=s+c(n)*8+c(r)*64;return o?e+2*(l+c(i+3)*512+c(a)*4096+Gt):e+2*l}var Xt=Yt(1,Wt,!1),[,Zt]=E.head,Qt=E.upperR[0],$t=E.footR[0],en=`
struct Build { float girth, shoulders, belly, stoop, hips, clear, weight; bool measured; };
Build buildOf(float number) {
	int whole = int(number / 2.0);
	float girth = number - 2.0 * float(whole);
	bool real = whole >= ${Gt};
	return Build(girth, float(whole % 8 - 3) * ${Kt.shoulders}, float((whole / 8) % 8) * ${Kt.belly},
		float((whole / 64) % 8) * 0.016, real ? float((whole / 512) % 8 - 3) * ${Kt.hips} : 0.0,
		float((whole / 4096) % 8) * ${Kt.clear}, (girth - 1.0) / ${qt}, real);
}
/**
 * The measured body: where it grows with its weight, metres by height and direction, read off the
 * modes of assets/people.bin. Least at the shoulders and up the back, most at waist and hips; a
 * belly hangs ahead, hips go to the side.
 */
void fitMeasured(Build b, inout vec3 r, inout vec3 n) {
	vec2 off = r.xz - vec2(0.0, 0.008);
	float far = max(length(off), 1e-4);
	vec2 out_ = off / far;
	float side = out_.x * out_.x, ahead = max(-out_.y, 0.0), behind = max(out_.y, 0.0);
	float low = smoothstep(1.4, 1.1, r.y), free = smoothstep(0.0, 0.07, far) * smoothstep(1.55, 1.46, r.y);
	float grows = b.weight * (side * mix(0.002, 0.0135, low) + ahead * ahead * mix(0.007, 0.011, low)
		+ behind * behind * mix(0.0025, 0.0075, low));
	// Cloth falls from the fullest place of a belly and does not follow it back in.
	float high = (r.y - 1.045) / (r.y > 1.045 ? 0.12 : 0.17);
	float bell = b.belly * exp(-high * high) * ahead * sqrt(ahead);
	float hips = b.hips * side * smoothstep(1.2, 0.96, r.y);
	r.xz += out_ * (grows + bell + hips) * free;
	r.x *= 1.0 + b.shoulders * smoothstep(1.16, 1.4, r.y) * smoothstep(1.52, 1.44, r.y);
	n = normalize(vec3(n.x, n.y + length(n.xz) * 2.0 * high / (r.y > 1.045 ? 0.12 : 0.17) * bell * free, n.z));
}
/** Moves a corner of the standing body, and turns its way out, to fit somebody's build. */
void fitTrunk(Build b, inout vec3 r, inout vec3 n) {
	if (b.measured) {
		fitMeasured(b, r, n);
		return;
	}
	// The neck and what lies around it grow only half as much as the rest.
	float g = mix(b.girth, mix(1.0, b.girth, 0.4), smoothstep(1.43, 1.5, r.y));
	// The head not at all, or its skin would come through the hair.
	g = mix(g, 1.0, smoothstep(1.51, 1.57, r.y));
	float wide = b.shoulders * smoothstep(1.16, 1.4, r.y) * (1.0 - smoothstep(1.44, 1.5, r.y));
	float high = (r.y - 1.07) / 0.14;
	float round_ = b.belly * exp(-high * high);
	r.x *= g * (1.0 + wide + round_ * 0.45);
	r.z *= g;
	float side = r.x / 0.13;
	float d = round_ * exp(-side * side) * smoothstep(0.02, -0.06, r.z);
	n = normalize(vec3(n.x - n.z * d * 2.0 * side / 0.13, n.y - n.z * d * 2.0 * high / 0.14, n.z));
	r.z -= d;
}
void fitArm(Build b, inout vec3 r) {
	float side = sign(r.x);
	float thick = mix(1.0, b.girth, 0.8), base = ${Qt} * b.girth * (1.0 + b.shoulders);
	if (b.measured) {
		// Upper arms put on three times what forearms do, and the bones of a shoulder nothing.
		float up = smoothstep(1.2, 1.41, r.y);
		thick += b.weight * (0.05 * smoothstep(1.13, 1.24, r.y) * smoothstep(1.42, 1.31, r.y) - 0.026 * up);
		base = mix(base, ${Qt} * (1.0 + b.shoulders) + 0.002 * b.weight, up);
	}
	r.x = side * (base + (abs(r.x) - ${Qt}) * thick);
	r.z *= thick;
}
/** Legs: each about its own middle, thighs much and shins hardly; broad hips set them apart. */
void fitLeg(Build b, inout vec3 r) {
	if (!b.measured) {
		r.xz *= b.girth;
		return;
	}
	float side = sign(r.x);
	// Above the crotch trousers grow just as the shirt over them does.
	vec3 trunk = r, way = vec3(0.0, 1.0, 0.0);
	fitMeasured(b, trunk, way);
	vec2 off = vec2(abs(r.x) - ${$t}, r.z - 0.004);
	float far = max(length(off), 1e-4);
	float grows = b.weight * mix(0.0008, 0.0095, smoothstep(0.1, 0.8, r.y)) * smoothstep(0.0, 0.04, far);
	// Between the thighs there is no room to grow.
	off += off / far * grows * (off.x < 0.0 ? 1.0 - 0.6 * smoothstep(0.5, 0.75, r.y) * -off.x / far : 1.0);
	vec3 leg = vec3(side * (${$t} + off.x + b.hips * smoothstep(0.5, 0.86, r.y)), r.y, 0.004 + off.y);
	r = mix(leg, trunk, smoothstep(0.68, 0.84, r.y));
}
/** An arm that hangs keeps off broad hips; one that is raised (\`hangs\` 0) goes where it was put. */
void hangClear(Build b, float hangs, inout vec3 r) {
	r.x += sign(r.x) * b.clear * hangs * smoothstep(1.42, 1.0, r.y);
}
/**
 * Old backs are bent: the higher a corner of the posed body, the further it leans ahead. And
 * whoever carries something heavy in the left hand leans the other way.
 */
void lean(Build b, int holds, inout vec3 place, inout vec3 n) {
	float t = clamp((place.y - 0.98) / 0.75, 0.0, 1.2);
	place.z -= b.stoop * t * t;
	if (holds / 16 == ${j(`carry`)+1}) place.x += 0.028 * t;
	n = normalize(vec3(n.x, n.y + n.z * 2.0 * b.stoop * t / 0.75, n.z));
}
/**
 * Where somebody looks: at the phone in their hand, or ahead with a glance to the shops now and
 * then. Turns to the right and up, in radians.
 */
vec2 gaze(float seed, float beat, int holds, bool umbrella) {
	if (!umbrella && holds % 16 == ${j(`phone`)+1}) return vec2(-0.06, -0.42);
	float t = beat * 0.11 + seed * 41.0;
	float s = 0.5 * sin(t) + 0.5 * sin(t * 2.3 + 1.0);
	return vec2(sign(s) * 0.62 * smoothstep(0.3, 0.85, abs(s)), 0.07 * sin(t * 1.7) - 0.03);
}
vec3 turnHead(vec3 v, vec2 to) {
	float c = cos(to.y), s = sin(to.y);
	v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z);
	c = cos(to.x);
	s = sin(to.x);
	return vec3(c * v.x - s * v.z, v.y, s * v.x + c * v.z);
}
const vec3 NECK = vec3(0.0, ${Zt}, 0.012);
${Ut}`,tn=1024,nn=(e,t)=>`
const vec3 ${e}[${t.length}] = vec3[${t.length}](${t.map(e=>`vec3(${e.row}.0, ${e.poses}.0, ${e.round.toFixed(4)})`).join(`, `)});`,rn=`
uniform highp sampler2D uPeople;
uniform highp sampler2D uWays;
uniform float uRain;
uniform float uCrowd[${Ge.length}];
${nn(`CLIPS`,Mt)}
${nn(`HOLDS`,Pt)}
struct Person {
	vec3 at;
	float heading;
	/** Rounds of the movement done so far. */
	float phase;
	int clip;
	int holds;
	float scale;
	bool here;
	bool umbrella;
	vec4 looks;
};
vec4 row(int person, int n) {
	return texelFetch(uPeople, ivec2((person % 256) * 6 + n, person / 256), 0);
}
vec4 way(int i) { return texelFetch(uWays, ivec2(i % ${tn}, i / ${tn}), 0); }
Person personAt(int id, float time) {
	vec4 a = row(id, 0), b = row(id, 1), c = row(id, 2);
	Person p;
	p.looks = row(id, 5);
	p.clip = int(b.z);
	p.holds = int(b.w);
	p.scale = c.x;
	p.here = c.y < uCrowd[int(c.z)];
	p.umbrella = uRain > c.w;
	vec3 clip = CLIPS[p.clip];
	if (b.x <= 0.0) {
		p.at = a.xyz;
		p.heading = a.w;
		p.phase = time / clip.z + p.looks.x;
		return p;
	}
	float gone = a.w + b.x * time;
	float s = mod(gone, a.y * a.z) / a.z;
	float whole = min(floor(s), a.y - 1.0);
	vec4 from = way(int(a.x + whole));
	vec4 to = way(int(a.x + mod(whole + 1.0, a.y)));
	float f = s - whole;
	float turn = mod(to.w - from.w + 9.42477796, 6.28318531) - 3.14159265;
	p.heading = from.w + turn * f;
	p.at = mix(from.xyz, to.xyz, f) + vec3(cos(p.heading), 0.0, sin(p.heading)) * b.y;
	p.phase = gone / (clip.z * c.x) + p.looks.x;
	return p;
}
`,an=`
uniform highp sampler2D uPoses;
mat4 rowBone(int r, int bone) {
	int x = bone * 3;
	return transpose(mat4(texelFetch(uPoses, ivec2(x, r), 0), texelFetch(uPoses, ivec2(x + 1, r), 0),
		texelFetch(uPoses, ivec2(x + 2, r), 0), vec4(0.0, 0.0, 0.0, 1.0)));
}
mat4 moving(vec3 clip, float phase, int bone) {
	float at = fract(phase) * clip.y;
	float k = floor(at);
	mat4 a = rowBone(int(clip.x + k), bone);
	mat4 b = rowBone(int(clip.x + mod(k + 1.0, clip.y)), bone);
	return a + (b - a) * (at - k);
}
mat4 boneOf(Person p, int bone) {
	vec3 clip = CLIPS[p.clip];
	// Codes of the arms: 0 is none, else the number of the hold plus one; left above, right below.
	int own = 0;
	if (bone >= 3 && bone <= 5) own = p.holds / 16;
	else if (bone >= 6 && bone <= 8) own = p.umbrella ? 1 : p.holds % 16;
	else if (bone == 16) own = 1;
	if (own == 0) {
		mat4 m = moving(clip, p.phase, bone);
		if (p.clip > 2 || bone < 3 || bone > 8) return m;
		// Everybody swings their arms by their own measure, and seldom both alike: from hardly at
		// all to a little wider than the walk itself has it.
		float calm = 1.05 * fract(p.looks.x * 57.0) - 0.25 + (bone < 6 ? 0.18 : -0.18) * (fract(p.looks.x * 23.0) - 0.5);
		return m + (moving(clip, p.phase, 1) * moving(HOLDS[${j(`calm`)}], p.phase, bone) - m) * calm;
	}
	vec3 arms = HOLDS[own - 1];
	// Calm arms keep step with the legs; what else hands do has a time of its own.
	float beat = own == ${j(`calm`)+1} ? p.phase : p.phase * clip.z / arms.z;
	return moving(clip, p.phase, 1) * moving(arms, beat, bone);
}
/** How far the lids are down, and how far the mouth is open: of whoever talks, and some walk so. */
float lidsOf(Person p) { return blinkOf(p.looks.x, uTime); }
float mouthOf(Person p) {
	bool speaks = p.clip == ${It(`talk`)} || p.clip == ${It(`dine`)};
	speaks = speaks || (p.clip < 3 && fract(p.looks.x * 57.3) < 0.14);
	return speaks ? speechOf(p.looks.x, uTime) : 0.0;
}
/**
 * A skirt hangs from the thighs. Of whoever sits it lies on them and falls from the knees, no
 * stiff tube, and a calf that swings back takes the cloth behind it along.
 */
void sitOn(Person p, float share, inout vec3 rest, inout mat4 m) {
	float sits = smoothstep(0.75, 0.25, m[1].y);
	rest.z *= 1.0 - 0.38 * sits * smoothstep(0.785, 0.66, rest.y);
	float falls = max(sits * smoothstep(0.55, 0.42, rest.y),
		0.85 * smoothstep(0.52, 0.34, rest.y) * smoothstep(-0.02, 0.07, rest.z));
	if (falls <= 0.0) return;
	mat4 shins = boneOf(p, ${D.shinL}) * (1.0 - share) + boneOf(p, ${D.shinR}) * share;
	m += (shins - m) * falls;
}
vec3 facing(vec3 v, float heading) {
	float c = cos(heading), s = sin(heading);
	return vec3(c * v.x - s * v.z, v.y, s * v.x + c * v.z);
}
const vec3 PALM = vec3(${$e.join(`, `)});
/** How far the joint a corner lies at is bent, for the folds of sleeves and knees. */
float bodyBend = 0.0;
void bodyAt(Person p, vec4 a, vec4 b, out vec3 place, out vec3 normal) {
	int bones = int(b.y);
	int first = bones % 32, second = bones / 32;
	vec3 rest = a.xyz, way = unpackNormal(a.w);
	Build build = buildOf(p.looks.y);
	// Bones 0 to 2 are hips, chest and head, then come the arms, from 9 the legs.
	if (first < 3 && first != 2) fitTrunk(build, rest, way);
	else if (first > 2 && first < 9) {
		fitArm(build, rest);
		if (build.clear > 0.0)
			hangClear(build, smoothstep(0.75, 0.95, boneOf(p, first < ${D.upperR} ? ${D.foreL} : ${D.foreR})[1].y), rest);
	} else if (first < 15 && first != 2) fitLeg(build, rest);
	if (first == ${D.footL} || first == ${D.footR}) {
		// Toes point ahead or outwards, by everybody's own habit.
		float side = first == ${D.footL} ? 1.0 : -1.0, out_ = 0.24 * fract(p.looks.x * 31.0) - 0.07;
		vec3 ankle = vec3(-side * ${E.footR[0]}, 0.0, 0.0);
		fitLeg(build, ankle);
		rest = ankle + facing(rest - ankle, -side * out_);
		way = facing(way, -side * out_);
	}
	if (first == 2 || second == 2) {
		// Not a dog's: those are low.
		if (rest.y > 1.3) {
			ownFace(p.looks.x, b.x, lidsOf(p), mouthOf(p), rest, way);
			carriedHead(build.girth, p.looks.x, rest);
		}
		rest = mix(rest, NECK + (rest - NECK) * p.looks.z, smoothstep(1.46, 1.53, rest.y));
		vec2 to = gaze(p.looks.x, p.phase, p.holds, p.umbrella)
			* (first == 2 ? 1.0 - b.z : b.z) * step(1.2, rest.y);
		rest = NECK + turnHead(rest - NECK, to);
		way = turnHead(way, to);
	}
	mat4 m = boneOf(p, first);
	bodyBend = 0.0;
	if (b.z > 0.004) {
		mat4 other = boneOf(p, second);
		bodyBend = (1.0 - dot(m[1].xyz, other[1].xyz)) * 4.0 * b.z * (1.0 - b.z);
		m = m * (1.0 - b.z) + other * b.z;
	}
	if (first == ${D.thighL} && second == ${D.thighR}) sitOn(p, b.z, rest, m);
	place = (m * vec4(rest, 1.0)).xyz;
	if (first == ${D.held} && p.umbrella) {
		// Its stick goes along with the hand of whoever has broader shoulders.
		vec3 hand = PALM;
		fitArm(build, hand);
		place += mat3(boneOf(p, ${D.handR})) * (hand - PALM);
	}
	normal = normalize(mat3(m) * way);
	if (first < 9 || first > 14) lean(build, p.holds, place, normal);
	place *= p.scale;
}
/** How far elbow, knee or waist are bent, 0 straight to 1 at a right angle: folds of a whole limb. */
float limbBend(Person p, int bone) {
	int upper = bone > ${D.head} && bone < ${D.thighL} ? (bone < ${D.upperR} ? ${D.upperL} : ${D.upperR})
		: bone > ${D.handR} && bone < ${D.prop} ? (bone < ${D.thighR} ? ${D.thighL} : ${D.thighR}) : ${D.hips};
	return 1.0 - dot(boneOf(p, upper)[1].xyz, boneOf(p, upper + 1)[1].xyz);
}
`,on=`${ze}${en}${rn}${an}`,N=(e,t,n,r)=>[e,t,n,`head`,`hair-${r}`],sn={jacket:{doing:`walk1`,pieces:N(`jacket`,`trousers`,`long`,`short`)},coat:{doing:`walk1`,pieces:N(`coat`,`trousers`,`long`,`long`),woman:!0},puffer:{doing:`walk1`,pieces:N(`puffer`,`trousers`,`thick`,`short`)},shirt:{doing:`walk1`,pieces:N(`shirt`,`trousers`,`short`,`long`),woman:!0},shorts:{doing:`walk1`,pieces:N(`shirt`,`shorts`,`short`,`short`)},dress:{doing:`walk1`,pieces:N(`dress`,`bare`,`short`,`long`),woman:!0},rainy:{doing:`walk1`,pieces:[...N(`jacket`,`trousers`,`long`,`short`),`umbrella`],umbrella:!0},rainyStill:{doing:`stand`,pieces:[...N(`coat`,`trousers`,`long`,`long`),`umbrella`],umbrella:!0,woman:!0},talkWarm:{doing:`talk`,pieces:N(`jacket`,`trousers`,`long`,`short`)},talkLight:{doing:`talk`,pieces:N(`shirt`,`trousers`,`short`,`long`),woman:!0},sitWarm:{doing:`dine`,pieces:N(`jacket`,`trousers`,`long`,`short`)},sitLight:{doing:`dine`,pieces:N(`shirt`,`trousers`,`short`,`long`),woman:!0},pram:{doing:`walk1`,pieces:[...N(`jacket`,`trousers`,`long`,`long`),`pram`],right:`push`,left:`push`,woman:!0},wheelchair:{doing:`sit`,pieces:[...N(`jacket`,`trousers`,`long`,`short`),`wheelchair`],right:`wheels`,left:`wheels`},dog:{doing:`dogWalk`,pieces:[`dog`]},shirtMan:{doing:`walk1`,pieces:N(`shirt`,`trousers`,`short`,`short`)},jacketWoman:{doing:`walk1`,pieces:N(`jacket`,`trousers`,`long`,`long`),woman:!0},shortsWoman:{doing:`walk1`,pieces:N(`shirt`,`shorts`,`short`,`long`),woman:!0},child:{doing:`walk1`,pieces:N(`shirt`,`trousers`,`long`,`short`),child:!0},talkLightMan:{doing:`talk`,pieces:N(`shirt`,`trousers`,`short`,`short`)}},P=Object.keys(sn),cn=e=>Math.max(P.indexOf(e),0),[F,I,ln]=[8,4,2],L=F*I*ln,R=32,un=40,dn=P.flatMap((e,t)=>sn[e].doing.startsWith(`walk`)?[t]:[]),fn=1.5,pn=2.4,mn=1.1,hn=.1,gn=.85,_n=`
const vec2 PICTURE = vec2(${fn}, ${pn});
const vec2 PICTURES = vec2(${R}.0, ${un}.0);
const float MIDDLE = ${mn};
const float LOOKDOWN = ${.475.toFixed(3)};
/** The pram's picture is taken further ahead, or it would be cut off. */
float aheadOf(int kind) { return kind == ${P.indexOf(`pram`)} ? 0.42 : 0.0; }
bool walks(int kind) { return ${dn.map(e=>`kind == ${e}`).join(` || `)}; }
/** Column and row of a picture; the second half of a stride is the first one mirrored. */
vec2 cellOf(int kind, float around, float phase, bool above, out bool mirrored) {
	float turn = around / 6.28318531 * ${F}.0;
	mirrored = walks(kind) && fract(phase) >= 0.5;
	int side = int(mod(floor((mirrored ? -turn : turn) + 0.5), ${F}.0));
	int moment = walks(kind) ? int(fract(phase * 2.0) * ${I}.0) : int(fract(phase) * ${I}.0);
	int n = kind * ${L} + (above ? ${F*I} : 0) + moment * ${F} + side;
	return vec2(float(n % ${R}), float(n / ${R}));
}`,vn=`
precision highp float;
precision highp int;
uniform float uTime;
${He}
${on}
out vec4 vCloth;
out float vAccent;
out vec3 vFacing;
out vec2 vWithin;
${_n}
void main() {
	vec4 a, b;
	readCorner(cornerNow(), a, b);
	int id = int(aWhat.x);
	Person p = personAt(id, 0.0);
	p.umbrella = p.looks.w > 0.5;
	vec3 place, turned;
	bodyAt(p, a, b, place, turned);
	place.z += p.at.y;
	place = facing(place, p.heading);
	turned = facing(turned, p.heading);
	float c = cos(p.at.z), s = sin(p.at.z);
	vec3 up = vec3(0.0, c, -s), toward = vec3(0.0, s, c);
	vec3 from = place - vec3(0.0, ${mn.toFixed(3)}, 0.0);
	vec2 at = vec2(from.x / ${(fn/2).toFixed(3)}, dot(from, up) / ${(pn/2).toFixed(4)});
	vec2 cell = vec2(float(id % ${R}), float(id / ${R}));
	gl_Position = vec4((cell + at * 0.5 + 0.5) / PICTURES * 2.0 - 1.0, -dot(from, toward) * 0.2, 1.0);
	int paint = int(b.x) == 12 ? 2 : int(b.x);
	// What shows of the head between two locks is dark as they are, no bright spot.
	if (paint == 0 && a.y > 1.55 && (a.z > 0.03 || a.y > 1.735)) paint = 1;
	vCloth = vec4(paint == 2 ? 1.0 : 0.0, paint == 3 ? 1.0 : 0.0, paint == 0 ? 1.0 : 0.0, 1.0);
	vAccent = paint == 7 || paint == 6 ? 1.0 : 0.0;
	vFacing = vec3(turned.x, dot(turned, up), dot(turned, toward));
	vWithin = at;
}`,yn=`
precision highp float;
in vec4 vCloth;
in float vAccent;
in vec3 vFacing;
in vec2 vWithin;
layout(location = 0) out vec4 cloth;
layout(location = 1) out vec4 facing;
void main() {
	if (max(abs(vWithin.x), abs(vWithin.y)) > 0.98) discard;
	cloth = vCloth;
	vec3 n = normalize(vFacing) * (gl_FrontFacing ? 1.0 : -1.0);
	facing = vec4(n * 0.5 + 0.5, vAccent);
}`,bn=()=>S()?Yt(1+qt*Jt,{shoulders:-1,belly:1,stoop:1,clear:1}):Xt;function xn(){let e=P.length*L,t=1536,n=new Float32Array(t*Math.ceil(e/256)*4);for(let r=0;r<e;r++){let{doing:e,right:i,left:a,umbrella:o,child:s}=sn[P[Math.floor(r/L)]],c=r%F,l=Math.floor(r/F)%I,u=Math.floor(r/(F*I))%ln,d=(l+.5)/I/(e.startsWith(`walk`)?2:1),f=P[Math.floor(r/L)]===`pram`?.42:0,p=(Math.floor(r/256)*t+r%256*6)*4;n.set([0,f,u?gn:hn,c/F*Math.PI*2],p);let m=(i?j(i)+1:0)+(a?j(a)+1:0)*16;n.set([0,0,It(e),m],p+4),n.set([1,0,0,9],p+8),n.set([d,bn(),s?1.24:1,+!!o],p+20)}return n}var Sn=(e,t)=>{let n=new l(e,t,{count:2,format:r,type:o,minFilter:c,magFilter:s,generateMipmaps:!0});for(let e of n.textures)e.anisotropy=4;return n};function Cn(e,r,o,s,c=Ue.person){let l=Sn(R*c,un*c*(pn/fn)),u=Re(xn(),1536,Math.ceil(P.length*L/256)),d=new i({glslVersion:t,uniforms:{...s,uTime:{value:0},uPeople:{value:u}},vertexShader:vn,fragmentShader:yn,blending:0,side:2}),f=new Be(d,4e4);f.begin(),P.forEach((e,t)=>{for(let n=0;n<L;n++)for(let i of sn[e].pieces){let a=sn[e].woman?o.womans(i):o.id(i);f.put(t*L+n,r.pieces[a+(S()?2:1)])}}),f.end();let p=new n;p.add(f);let m=e.getRenderTarget(),ee=We(l);return e.setRenderTarget(l),e.setClearColor(0,0),e.clear(),e.render(p,new a),ee(),e.setRenderTarget(m),f.geometry.dispose(),d.dispose(),u.dispose(),l}var wn=[[0xe6e4df,21],[0xd9d5ca,7],[1842464,9],[2829617,5],[2501429,8],[4015699,4],[5593180,6],[9277587,7],[0xb4b5b4,5],[0x9db1c5,9],[6847892,5],[0xb9a88c,4],[5593407,3],[9411466,2],[9842734,3],[0xcf867c,3.5],[0xc2514a,1.5],[3108016,3.5],[2906696,1.5],[7314842,1.5],[0xc39a45,.8],[7024196,1.4]],Tn=[...wn,[0xe9e7e2,6],[0xd06a5c,2.2],[0xd98a3f,1.1],[0xc23b36,1.8],[4165475,1.3],[4886480,2.2],[0xd9b84a,1.2],[0xb5658a,1.3],[0x9fb6a0,1.5]],En=[[2567225,6],[1842464,5],[0xd8cfbf,3],[8491941,3],[0x9a8f7c,2],[6253394,2],[0x9c3f3a,1.4],[0xb98379,1.6],[4676709,1.5],[0xc2604f,1.4],[4030561,1],[0xc9a24f,.7],[0xddd9d0,1.6]],Dn=[[2105637,8],[2830400,9],[3948614,8],[6317162,6],[9080208,3],[0xa08d6e,6],[0xbcae95,4],[0xd0cbc0,2],[5659463,5],[7560264,4],[5267572,5],[7024442,2],[0x9c3430,1.6]],On=[[1908258,9],[2698813,9],[4343372,6],[5659720,5],[9409174,3],[0xb7ac97,4],[0xd3d0c8,2],[7024435,2],[3104652,2.4],[3104614,1.8],[0x9e332f,1.6],[0xb47a34,1.2]],kn=[[0xe6e4df,4],[0xa9bccf,3],[1908257,4],[5593180,4],[9277587,3],[2962239,4],[8008240,.8],[0xb9ab94,2]],An=[[0xd8d2c5,4],[1974051,5],[4936024,4],[3357513,3],[9144968,3],[8018750,2],[5973552,1.5],[0xa03a30,.8]],jn=[[2764858,11],[3752529,10],[6254211,7],[8820650,3],[1710878,13],[3092789,6],[5592922,3],[0x9b8a6d,5],[0xb9ab90,5],[0xdcd8cf,4],[5067072,2]],Mn=[[2764858,7],[4015959,9],[5793405,9],[8030883,6],[9938357,3],[2039843,9],[4474442,4],[0xa3926f,7],[0xbfb196,7],[0xdcd8cf,7],[6053706,3],[9256760,.7]],Nn=[[1513242,12],[3487290,4],[2501173,3],[4991536,1]],Pn=[[1710361,7],[0xd8d6d1,11],[0xb7b2a9,3],[2893346,3],[7031344,4],[5593180,3],[3291719,2],[0xa89a86,1.5]],Fn=[[1776414,9],[2830136,4],[3811872,3],[8017462,3],[5987938,3],[5002050,2],[0xb7a78a,2],[8006700,.8]],In=[[0xe4e2dc,9],[0xa98a62,5],[1842464,3],[0xd9b23a,2],[0xb8322e,2],[0xc24f7c,1.4],[3832396,1.2],[4939130,1.4]],Ln=[[1710878,8],[2304051,5],[0xd9d5cb,5],[7238520,3],[0xb39b76,3],[0x9c2f2a,1.4],[2906696,.8],[5200494,2]],Rn=[0xd3ab94,0xc89c84,0xbb9079,0xab826a,9597019,7822155,5981755,4338733],zn=[[1840659,5],[2826265,8],[4140064,8],[5718064,7],[7296834,6],[9204565,4],[0xa8906c,3],[6568743,1.2]],Bn=[[6051924,3],[8749436,4],[0xaaa69f,4],[0xcac7c0,2]],Vn=e=>[e>>16,e>>8&255,e&255],Hn=e=>e.reduce((e,t)=>e*256+Math.round(Math.min(Math.max(t,0),255)),0);function z(e,t,n){let r=Vn(Le(e,O(t,n))),i=k(.88,1.1,O(t,n+101)),a=k(0,.22,O(t,n+102)**2),o=r[0]*.3+r[1]*.59+r[2]*.11;return Hn(r.map(e=>(e+(o-e)*a)*i))}function Un(e,t,n=0){let r=Math.min(O(e,t)**3*(Rn.length-1.01)+n,Rn.length-1.01),[i,a]=[Vn(Rn[Math.floor(r)]),Vn(Rn[Math.floor(r)+1])];return Hn(i.map((e,t)=>k(e,a[t],r%1)))}function Wn(e,t,n,r){return n?z(Bn,e,t):r?1512207+Math.floor(O(e,t)*3)*328707:z(zn,e,t)}var Gn=e=>u.flatMap((t,n)=>t.kind===e?[n]:[]),B=(e,t)=>(e(t)+e(t+100)+e(t+200)-1.5)*2;function Kn(e,t,n,r){let i=r>.84&&!n,a=r>.45&&!n,o=n?k(1.02,1.5,e(4)):(t?1.665:1.795)+(e(4)+e(5)-1)*.125-(i?.03:0),s=e(6)**(a?1.1:2.2);return{height:o,build:n?{shoulders:-2,belly:1,stoop:0}:{shoulders:t?k(-3,-.8,e(21)):k(-1,2.4,e(21)),belly:s*(t?3.4:6.5)*(a?1:.6),stoop:i?k(1.5,5,e(22)):k(0,1.6,e(22))},girth:n?.98:t?k(.93,1.17,s):k(.94,1.16,s),head:n?k(1.32,1.12,(o-1.02)/.48):k(.98,1.04,e(23)),old:i,faces:qe(n?`child`:t?i?`oldWoman`:`woman`:i?`oldMan`:`man`)}}var qn=e=>4+(e-1.02)/.06;function Jn(e,t,n){let r=(e?.182:.155)+.0135*t+.0085*n;return Math.max(r-.168-.0084*t,0)/.007}function Yn(e,t){let n=k(1.02,1.5,e(4)),r=qn(n),i=.2+.45*B(e,6),a=Math.max(k(2.6,.6,(r-4)/8)+.5*B(e,7),0);return{height:n,old:!1,girth:1+qt*i,faces:Gn(`${t?`girl`:`boy`}-${r<8.5?6:11}`),build:{shoulders:-2.4,belly:a,stoop:0,hips:-1,clear:Jn(!1,i,-1)},head:k(1.31,1.12,(n-1.02)/.48)}}function Xn(e,t,n){let r=n>.84,i=Math.min(n/.84,1),a=B(e,6),o=Math.min(Math.max((t?.7:.9)+1.2*i+a*(.75+.35*i),-.8),3.9),s=Math.max((t?.45:.95)*(o-.8)*(.55+.9*i)+.8*B(e,7),0),c=(t?.3+.5*i:-.2)+B(e,8),l=(t?1.675:1.81)-.03*i-(r?.02:0),u=Math.min(Math.max(l+B(e,4)*(t?.06:.065),1.52),1.94),d={shoulders:(t?-2:-.3)+.9*B(e,21),belly:s,stoop:r?k(1.5,5.4,e(22)):k(0,1+1.6*i,e(22)),hips:c,clear:Jn(t,o,c)},f=t?`woman`:`man`;return{height:u,build:d,old:r,girth:1+qt*o,faces:Gn(r?`${f}-old`:n>.45?`${f}-middle`:f),head:(1.74/u)**.45*k(.975,1.025,e(23))*(t?.985:1.01)}}function Zn(e,t,n,r,i=S()){return i?n?Yn(e,t):Xn(e,t,r):Kn(e,t,n,r)}var Qn=[[9277587,9],[2501429,10],[2039843,8],[5593180,6],[0xcfc8b8,5],[0xb09c7c,3],[5659463,4],[7031354,1.6],[7024196,1.6],[5008006,2.4],[2906696,1.2],[0xb8862f,1]],$n=[[2501691,10],[1908258,6],[4606287,6],[7632763,3],[9206367,2],[0xb9ab92,1.4]],er=[[4935992,9],[2567226,8],[1974050,7],[0x9d8c6c,4],[7041111,2],[8138540,1]];function tr(e,t){let n=0;for(let[r,i]of e)if(t<(n+=i))return r;return``}function nr(e,t,n,r){let{woman:i,child:a,old:o}=t,s=e.arms===`long`,c={worn:``,over:``,fit:r<(a?.3:o?.12:i?.56:.4)?`slim`:r>(i?.8:.92)?`wide`:``};if(e.cut===`shirt`){let t=a?.42:o?.03:.22,r=a?.1:e.arms===`none`?0:i?.16:.36,l=a||e.legs===`shorts`?0:i?.2:.1;c.worn=tr(s?[[`collar`,r],[`tucked`,l],[`hood`,t],[`knit`,.34]]:[[`collar`,r],[`tucked`,l]],n),(c.worn===`hood`||c.worn===`knit`)&&(c.dyes=Qn)}else e.cut===`jacket`?(c.over=tr([[`lapel`,a?0:o?.34:.24],[`hood`,a?.7:o?.1:.28]],n),c.over===`lapel`&&(c.dyes=$n)):e.cut===`coat`&&(c.over=tr([[`hood`,o?.22:.42]],n),c.over===`hood`&&(c.dyes=er),i&&!o&&n*7%1<.2&&(c.legs=`tights`));return c}var rr={sex:`man`,under:`light`},ir={light:`shirt`,over:`coat`,padded:`puffer`},ar=.006,or=.02,sr=e=>Math.min(Math.max(Math.floor(e/or)+20,0),39),cr=new Map;function lr({sex:e,under:t}){let n=e+t;if(!cr.has(n)){let r=Array.from({length:40},()=>[]),i=e=>{let t=e.map(e=>e[0]),n=sr(Math.max(...t)+.001);for(let i=sr(Math.min(...t)-.001);i<=n;i++)r[i].push(e)};for(let n of[`closest`,!0]){let{corners:r}=Qe(ir[t],n,e),a=e=>t===`over`&&r[e].paint===v.top;for(let e=0;e<r.length;e+=3)a(e)||i([r[e].p,r[e+1].p,r[e+2].p])}cr.set(n,r)}return cr.get(n)}function ur(e,t,n,r,i){let a=r===1?2:1,o=-1/0;for(let[s,c,l]of lr(e)[sr(t)]){let[e,u,d,f]=[c[0]-s[0],c[a]-s[a],l[0]-s[0],l[a]-s[a]],p=e*f-u*d;if(Math.abs(p)<1e-9)continue;let m=((t-s[0])*f-(n-s[a])*d)/p,ee=((n-s[a])*e-(t-s[0])*u)/p;m<-.001||ee<-.001||m+ee>1.002||(o=Math.max(o,i*(s[r]+m*(c[r]-s[r])+ee*(l[r]-s[r]))))}return o}function dr(e,t,n,r){let i=0;for(let[a,o,s]of lr(e).slice(sr(.08)).flat())for(let e of[t-r,t,t+r]){let[t,r,c,l]=[o[1]-a[1],o[2]-a[2],s[1]-a[1],s[2]-a[2]],u=t*l-r*c;if(Math.abs(u)<1e-9)continue;let d=((e-a[1])*l-(n-a[2])*c)/u,f=((n-a[2])*t-(e-a[1])*r)/u;d<0||f<0||d+f>1||(i=Math.max(i,a[0]+d*(o[0]-a[0])+f*(s[0]-a[0])))}return i}var fr=(e,t,n,r,i,a)=>Math.max(...[-1,-.3,.3,1].map(o=>ur(e,t+o*r,n,i,a)));function pr(e,t,n,r){let i=[];e.forEach(([a,o,s],c)=>{let[l,u,d]=e[c+1]??[a,o,s],f=s?-1:1;if((e[c-1]?.[2]??s)!==s||d!==s){let e=.012+f*.028,[r,o]=[-1,1].map(r=>ur(n,a+r*t,e,1,1)),c=Number.isFinite(r+o)?(r-o)/(2*t):0,l=Math.max((r+o)/2,ur(n,a,e,1,1)),u=[a,(c?l:fr(n,a,e,t,1,1))+ar,e];if(i.push({p:u,out:[c,1,f*.35]}),d!==s)return}let p=i.length&&i[i.length-1].out[1]?1:0;for(let s=p;s<(c+1<e.length?r:1);s++){let[e,c]=[a+(l-a)*s/r,o+(u-o)*s/r],d=fr(n,e,c,t,2,f)+ar;i.push({p:[e,c,f*d],out:[0,0,f]})}});for(let e=0;e<3;e++)for(let e=1;e+1<i.length;e++){let[t,{p:n,out:r},a]=[i[e-1],i[e],i[e+1]];if(r[1]||t.out[1]||a.out[1])continue;let o=r[2]*Math.max(r[2]*n[2],r[2]*(t.p[2]+a.p[2])/2);i[e].p=[n[0],n[1],o]}return i}function mr(e,t,n,r,{ends:i,head:a=[],tail:o=[],holds:s,steps:c=4}={}){let l=[...a,...pr(t,n,r,c),...o];i&&(l.unshift({p:i[0],out:[-.8,0,-.6]}),l.push({p:i[1],out:[-.8,0,.6]}));let u=l.map(({p:e,out:t},r)=>{let[i,a]=[l[Math.max(r-1,0)].p,l[Math.min(r+1,l.length-1)].p],o=ie(le(m(a,i),t)),s=t=>{let r=n*t;return[e[0]+o[0]*r,e[1]+o[1]*r,e[2]+o[2]*r]};return[s(1),s(-1)]});e.loft(u.map(([e,t])=>({points:[t,e],...s&&{holds:[s(t),s(e)]}})),!1)}var[hr,gr,_r]=[-.085,.985,-.42];function vr(e){let t=new T().with(v.bag,[D.hips,D.chest,.3]),n=e===`closest`,r=(t,r,i,a=1)=>({points:h([0,t,i+.004],r,i,n?14:e?8:6,3.4),shade:a});if(t.loft([r(-.232,.1,.016,.4),r(-.226,.122,.032,.7),...e?[r(-.19,.134,.042)]:[],r(-.11,.136,.042),r(-.03,.13,.03),...e?[r(-.008,.126,.02,.85)]:[],r(0,.118,.01,.6)]),!e)return t;let i=(e,t,n)=>({points:[-1,-.4,.4,1].map(r=>[r*n,e-.012*r*r,t-.012*r*r])});return t.loft([i(-.15,.094,.112),i(-.11,.097,.13),i(-.04,.078,.134),i(.004,.03,.128),i(.003,.004,.122)],!1),n?t.with(v.steel).box([0,-.138,.097],[.024,.014,.004]):t}function yr(e,t){let n=new T,r=[hr,gr,Math.max(...[-.14,-.04].map(e=>ur(t,e,.95,2,1)))+.006];if(n.join(vr(e),r,_r),!e)return n;let[i,a]=[Math.cos(_r),Math.sin(_r)],o=(e,t)=>[r[0]+e*i+.03*a,t,r[2]-e*a+.03*i],s=(e,n)=>ur(t,e,.012,1,1)-n;n.with(v.bag);let c=e===`closest`?4:2,l=(e,n,r)=>({p:[-dr(t,e,n,.011)-.004,e,n],out:[-1,0,r]});return mr(n,[[.03,1.08,!1],[.05,1.2,!1],[.082,1.33,!1],[.112,s(.112,.04),!1],[.118,s(.118,0),!1],[.118,s(.118,0),!0],[.1,s(.1,.05),!0],[.045,1.34,!0],[-.04,1.215,!0],[-.125,1.11,!0]],.012,t,{head:[{p:o(.115,gr-.012),out:[0,0,1]}],tail:[l(1.06,-.045,-.5),l(1.025,.015,0),l(1,.07,.5),{p:o(-.12,gr-.012),out:[-.7,0,.7]}],steps:c,holds:Oe}),n}function br(e){let t=new T().with(v.hair),n=e?9:5,r=[[.36,0,.5,0,0],[.34,.06,.48,.07,0],[.22,.09,.47,.1,0],[.02,.085,.47,.095,.5],[-.2,.1,.46,.13,1],[-.32,.085,.5,.11,1],[-.42,.055,.6,.075,1],[-.47,.05,.66,.06,1]],i=(e,t,r,i,a)=>({points:Array.from({length:n},(a,o)=>{let s=o/n*Math.PI*2;return[-Math.cos(s)*t,r+Math.sin(s)*i,e]}),hold:a});t.loft(r.map(([e,t,n,r,a])=>i(e,t,n,r,[D.hips,D.chest,a])));let a=[D.head,0,0];t.loft([i(-.4,.04,.68,.05,a),i(-.45,.062,.71,.066,a),i(-.53,.055,.705,.058,a),i(-.58,.033,.685,.034,a),i(-.66,.026,.675,.028,a),i(-.68,0,.675,0,a)]),t.with(v.hair,a);for(let e of[-.045,.045])t.tube([[e,.75,-.45],[e*1.5,.74,-.455],[e*1.65,.67,-.47]],[.018,.022,.006],4);return xr(t,e),t.with(v.hair,[D.handL,0,0]),t.tube([[0,.53,.33],[0,.6,.45],[0,.7,.52]],[.024,.018,.006],4),t.with(v.accent,[D.chest,0,0]),e&&t.tube([[0,.65,-.4],[.25,.8,-.05],[.62,.9,.42]],.006,3,!1),t}function xr(e,t){let n=t?6:4;for(let t of[-.06,.06]){let r=t>0,i=(r,i,a,o)=>{let s=(e,i,a,o)=>({points:h([t,e,r+i],a,a*1.25,n,2),hold:o});e.with(v.hair),e.loft([s(.005,-.02,.026,[a,0,0]),s(.05,-.005,.02,[a,0,0]),s(.24,0,.024,[a,i,.5]),s(.44,0,o,[i,0,0]),s(.5,0,.01,[i,0,0])])};i(.27,r?D.thighR:D.thighL,r?D.shinR:D.shinL,.06),i(-.25,r?D.upperR:D.upperL,r?D.foreR:D.foreL,.045)}}var Sr=e({backpack:()=>kr,camera:()=>Dr,dog:()=>br,phone:()=>Er,pram:()=>Nr,satchel:()=>Ar,shopping:()=>jr,suitcase:()=>Mr,umbrella:()=>Tr,wheelchair:()=>Pr}),Cr=[D.chest,0,0],wr=[D.prop,0,0];function Tr(e){let t=new T().with(v.black,[D.held,0,0]),n=e?8:6;e&&t.tube([[0,-.1,0],[0,.9199999999999999,0]],.008,4),t.with(v.accent);let r=e?[1,.8,.5,.2,0]:[1,.55,0],i=(e,t)=>({points:Array.from({length:n*2},(r,i)=>{let a=i/(n*2)*Math.PI*2,o=.56*e*(i%2?.955:1);return[Math.sin(a)*o,.86-.23*e*e-(i%2?0:.02*e)-t,Math.cos(a)*o]}),shade:t?.5:1});return t.loft(r.map(e=>i(e,0))),t.loft([...r].reverse().map(e=>i(e,.004)))}function Er(){let[e,t,n]=S()?[.166,.757,-.041]:[.186,.745,-.052];return new T().with(v.black,[D.handR,0,0]).box([e,t,n],[.074,.15,.009]).with(v.glass,[D.handR,0,0]).box([e,t,n-.0065],[.066,.14,.006])}function Dr(){let e=new T().with(v.black,[D.handR,0,0]);return e.box([.11,.74,-.02],[.13,.06,.09]),e.tube([[.12,.72,-.02],[.12,.64,-.02]],.035,8)}var Or=(e,t)=>[...[[1.1,-.06,-.8],[1.085,-.02,-.3],[1.07,.02,0],[1.055,.06,.3]].map(([n,r,i])=>({p:[t*(dr(e,n,r,.012)+.004),n,r],out:[t,0,i]})),{p:[t*.135,1.04,.13],out:[t*.7,0,.7]}];function kr(e,t=rr){let n=new T().with(v.bag,Cr),r=e===`closest`,i=r?14:e?8:6,a=(e,t,n,r,a=1)=>({points:h([0,e,r],t,n,i,3.2),shade:a});if(n.loft([...r?[a(.985,.08,.04,.165,.4)]:[],a(.99,.13,.08,.178,.6),a(1.03,.148,.098,.19,.85),a(1.14,.15,.1,.19),a(1.28,.144,.086,.176),a(1.38,.128,.066,.158),...r?[a(1.435,.09,.044,.142)]:[],a(1.45,.03,.015,.135)]),n.loft([...r?[a(1.015,.08,.03,.262,.5)]:[],a(1.03,.112,.04,.268,.8),...r?[a(1.13,.114,.04,.268)]:[],a(1.2,.1,.03,.254),a(1.215,.05,.01,.25)]),!e)return n;n.with(v.black,Cr);let[o,s]=[t.sex===`woman`?.158:.172,{light:0,over:.02,padded:.035}],c=e=>{let[n,r]=[Math.sign(e),o+s[t.under]];return S()?Or(t,n):[{p:[n*r,1.085,-.02],out:[n,0,-.3]},{p:[n*(r-.005),1.055,.06],out:[n,0,.3]},{p:[n*.135,1.04,.13],out:[n*.7,0,.7]}]};for(let e of[.105,-.105])mr(n,[[e,1.42,!1],[e*1.05,1.484,!1],[e*1.05,1.484,!0],[e*1.08,1.4,!0],[e*1.2,1.28,!0],[e*1.42,1.14,!0]],.0165,t,{steps:r?4:2,tail:c(e),...S()&&{holds:e=>e[2]>.09?Cr:Oe(e)}});return r?n.tube([[-.03,1.44,.13],[0,1.475,.128],[.03,1.44,.13]],.006,4):n}function Ar(e,t=rr){if(S())return yr(e,t);let n=new T().with(v.bag,[D.hips,D.chest,.4]),r=e===`closest`,i=r?14:e?9:6,a=(e,t,n,r=1)=>({points:h([-.232-(1.06-e)*.06,e,.02],t,n,i,3),shade:r});return n.loft([a(.822,.02,.09,.4),a(.83,.042,.125,.7),a(.87,.05,.137),a(.95,.044,.13),a(1.02,.026,.118),a(1.04,.012,.11,.6)]),e&&(n.box([-.283,.93,.02],[.006,.085,.23]),n.with(v.steel).box([-.288,.898,.02],[.005,.016,.022]),n.with(v.bag,[D.chest,D.hips,.4]),mr(n,[[-.165,1.02,!0],[-.11,1.13,!0],[-.04,1.25,!0],[.04,1.37,!0],[.116,1.466,!0],[.116,1.47,!1],[.04,1.39,!1],[-.05,1.24,!1],[-.12,1.12,!1],[-.165,1.02,!1]],.011,t,{ends:[[-.236,1,-.075],[-.236,1,.115]],steps:r?4:2,holds:e=>e[0]<-.2?[D.hips,D.chest,.4]:Oe(e)})),n}function jr(){let e=[D.foreL,D.handL,.5],t=new T().with(v.accent,e).marked(2/g),[n,r]=[-.205,.665],i=(e,t,r,i)=>({points:[[-t,r],[t,r],[t,-r],[-t,-r]].map(([t,r])=>[n+t,e,r]),shade:i});((e,n)=>{for(let r=0;r<4;r++){let i=(r+1)%4;t.quad(e.points[r],e.points[i],n.points[i],n.points[r])}})(i(.31,.055,.145,1),i(r,.045,.15,1)),t.with(v.black,e);let a=i(r-.02,.044,.148,1).points;t.quad(a[0],a[1],a[2],a[3]);for(let i of[.03,-.03])t.with(v.bag,e).tube([[n+i,r,.05],[n+i*.4,.78,.022],[n+i*.4,.78,-.022],[n+i,r,-.05]],.0035,3);return t}function Mr(e){let t=new T().with(v.bag,wr),n=new T().with(v.bag,wr),[r,i,a]=[.38,.56,.24];if(n.box([0,i/2+.06,0],[r,i,a]),n.with(v.black).tube([[-.11,i,.06],[-.11,1.02,.06],[.11,1.02,.06],[.11,i,.06]],.009,4),e)for(let e of[-.15,.15])n.wheel([e,.045,.08],.03,.016,8);let[o,s]=[Math.cos(-.5),Math.sin(-.5)];for(let e of n.corners){let n=e=>[e[0],e[1]*o+e[2]*s,-e[1]*s+e[2]*o],r=n(e.p);t.corners.push({...e,p:[r[0]-.24,r[1]+.03,.82-r[2]],n:n(e.n)})}for(let e of t.corners)e.n=[e.n[0],e.n[1],-e.n[2]];for(let e=0;e<t.corners.length;e+=3)[t.corners[e+1],t.corners[e+2]]=[t.corners[e+2],t.corners[e+1]];return t}function Nr(e){let t=new T().with(v.bag,wr),n=e?12:7,r=(e,t,r,i)=>({points:h([0,e,i],t,r,n,2.8)});t.loft([r(.52,.12,.28,-.82),r(.56,.17,.36,-.82),r(.8,.2,.42,-.82),r(.81,.17,.38,-.82),r(.7,.12,.3,-.82),r(.69,0,0,-.82)]);let i=e?6:3;t.with(v.accent),t.loft(Array.from({length:i+1},(e,t)=>{let n=t/i*Math.PI*.62;return{points:Array.from({length:9},(e,t)=>{let r=t/8*Math.PI;return[-Math.cos(r)*.21,.8+Math.sin(r)*Math.sin(n)*.33,-.72+Math.sin(r)*Math.cos(n)*.36]})}}),!1),t.with(v.black);for(let n of[-.2,.2]){t.tube([[n,.98,-.4],[n,.72,-.56],[n,.24,-1.12]],.012,4),t.tube([[n,.6,-.95],[n,.24,-.52]],.012,4);for(let r of[-1.12,-.52])t.wheel([n*1.2,.14,r],.125,.018,e?12:7)}return t.tube([[-.2,.98,-.4],[.2,.98,-.4]],.014,5)}function Pr(e){let t=new T().with(v.black,wr);t.box([0,.5,0],[.42,.05,.42]),t.box([0,.74,.21],[.42,.42,.03]),t.box([0,.12,-.46],[.34,.02,.16]);let n=e?18:9;t.with(v.steel);for(let r of[-.27,.27])if(t.wheel([r,.3,.1],.285,.014,n),t.wheel([r*.86,.075,-.3],.06,.016,8),t.tube([[r*.8,.7,-.2],[r*.8,.7,.2],[r*.8,.98,.24],[r*.8,.98,.34]],.012,4),t.tube([[r*.8,.7,-.2],[r*.8,.14,-.42]],.012,4),e)for(let e=0;e<6;e++){let n=e/6*Math.PI,[i,a]=[Math.cos(n)*.28,Math.sin(n)*.28];t.tube([[r,.3+a,.1+i],[r,.3-a,.1-i]],.003,3,!1)}return t}function Fr(e,t){let n=new T,r=t===`closest`?12:t?8:6,[i,a]=e?[.0265,.0205]:[.0225,.0165];for(let o of[1,-1]){let s=Array.from({length:r},(t,n)=>{let s=n/r*Math.PI*2,[c,l]=[Math.cos(s),Math.sin(s)],u=o*.0325+Math.sign(c)*Math.abs(c)**.8*i,d=1.6535+(l>0?.8:1)*l*a-(e?.001:0);return[u,d,-.1005+Math.max(Math.abs(u)-.02,0)**1.4*1.6-(d-1.6535)*.08]});if(e){n.with(v.black,[D.head,0,0]);let e=[o*.0325,1.653,-.1025];for(let t=0;t<r;t++){let[i,a]=[s[t],s[(t+1)%r]];n.face(e,a,i)}for(let e of n.corners)e.n=ie([e.p[0]*4,(e.p[1]-1.65)*3,-1])}n.with(v.black,[D.head,0,0]);let c=t===`closest`?.0011:.0019;t&&n.tube([...s,s[0]],e?.0016:c,t===`closest`?4:3,!1),n.tube([[o*.056,1.66,-.0925],[o*.0695,1.661,-.083],[o*.0755,1.657,.004]],.0014,3,!1)}return n.tube([[-.0105,1.658,-.1005],[0,1.6605,-.1035],[.0105,1.658,-.1005]],.0013,4,!1)}function V([e,t,n,r],i,a=0,o=6){let[s,c]=[(r-n)/2+n,(r-n)/2],[l,u]=o===6?[Math.PI/6,1.08]:[o===5?Math.PI:0,1],d=h([a,e,s],t,c*u,o,2.3,l);return{points:d,holds:d.map(i)}}var H={man:[[.885,.177,-.166,.158],[1.04,.162,-.156,.148],[1.2,.163,-.141,.139],[1.36,.172,-.113,.126],[1.44,.186,-.076,.11],[1.505,.078,-.03,.088]],woman:[[.885,.202,-.15,.142],[1.04,.186,-.147,.14],[1.2,.168,-.146,.141],[1.36,.168,-.122,.126],[1.437,.177,-.07,.102],[1.5,.074,-.02,.08]]},Ir=(e,t,n)=>[e,t,[1.1,n,-.146,.14],[1.3,.16,-.136,.136],...H.woman.slice(4)],Lr=(e,t,n)=>{let r=e.map(([e,n,r,i],a)=>{let o=a>3?t*.4:t;return[e,n+o,r-o,i+o]});return n?[n,...r.slice(1)]:r};function Rr(e,t){return e===`dress`?Ir([.56,.278,-.245,.232],[.95,.197,-.168,.16],.152):e===`midi`?Ir([.32,.29,-.25,.24],[.95,.2,-.163,.156],.155):e===`jacket`?Lr(H[t],.009,[.82,H[t][0][1]+.01,-.168,.16]):e===`puffer`?Lr(H[t],.018):e===`coat`?Lr(H[t],.014,[.54,.222,-.214,.206]):H[t]}function zr(e,t,n){let r=e===`dress`||e===`midi`||e===`coat`?be:Oe,i=Rr(e,t);if(n!==void 0){let[e,t]=[i[0],i[1]],r=Math.min((n-e[0])/(t[0]-e[0]),.9),a=n=>e[n]+(t[n]-e[n])*r;i[0]=[Math.min(n,t[0]-.02),a(1),a(2),a(3)]}return new T().with(v.top).loft(i.map(e=>V(e,r)))}var Br=(e,t)=>t?e:-e,U=(e,t,n,r=4)=>e.map(([e,i,a,o,s])=>V([e,a,o,s],n,Br(i,t),r)),Vr=[[.07,.095,.036,-.05,.052],[.34,.096,.056,-.034,.082],[.52,.086,.056,-.066,.062]],Hr={man:[[.78,.085,.086,-.12,.08],[1,.075,.075,-.13,.086]],woman:[[.78,.092,.093,-.12,.094],[1,.084,.084,-.12,.108]]},Ur=[[.07,.092,.062,-.07,.085],[.5,.089,.073,-.107,.081]];function Wr(e,t){if(e===`shorts`)return[[.47,.09,.082,-.115,.083],...Hr[t]];if(e===`cropped`)return[[.16,.092,.058,-.05,.085],Ur[1],...Hr[t]];let n=e===`tights`?.012:0;return[...Ur,...Hr[t]].map(([e,t,r,i,a])=>[e,t,r-n,i+n,a-n])}function Gr(e,t){let n=new T,r=e===`bare`||e===`skirt`;for(let i of[!1,!0]){let a=[.8,.088,.078,-.092,.08],o=r?[...Vr,a]:e===`shorts`?Vr:[];o.length&&n.with(v.skin).loft(U(o,i,fe)),r||n.with(v.bottom).loft(U(Wr(e,t),i,fe)),e===`cropped`&&n.with(v.skin).loft(U(Vr.slice(0,2),i,fe));let s=Br(.095,i);n.with(v.shoe,[i?D.footR:D.footL,0,0]).loft([{points:h([s,.004,-.045],.046,.13,4,3)},{points:h([s,.075,.012],.036,.055,4,2.4)}])}return e===`skirt`&&n.with(v.bottom).loft([[.52,.235,-.2,.19],[.78,.206,-.165,.155],[.97,.182,-.138,.13]].map(e=>V(e,be))),n}var Kr=[[.757,.168,.014,-.036,.012],[.83,.17,.03,-.042,.03],[.895,.194,.022,-.027,.027]],qr=[.194,1.441,.012];function Jr(e){let t=new T,n=e===`thick`?.01:0,r=[.89,.194,.038+n,-.043-n,.041+n],i=[1.13,.189,.05+n,-.056-n,.059+n],a=[1.352,.186,.058+n,-.06-n,.078+n],o=[1.245,.187,.06,-.062,.076],s=[1.13,.19,.043,-.046,.041],[c,l]=e===`none`?[[...Kr.slice(0,2),s,[1.34,.187,.053,-.052,.07]],[]]:e===`short`?[[...Kr.slice(0,2),s,[1.26,.187,.039,-.04,.048]],[o,a]]:[Kr,[r,i,a]],u=(e,t)=>{let n=e.at(-1).points.map(([e,t,n])=>[e,t-.75*(Math.abs(e)-.186),n]),r=[Br(qr[0],t),qr[1],qr[2]],i={points:n.map(()=>r),holds:n.map(()=>he(r)),normals:n.map(()=>[Br(.5,t),.85,0])};return[...e.slice(0,-1),{points:n,holds:n.map(he)},i]};for(let n of[!1,!0]){let r=U(c,n,he,e===`none`?4:3);t.with(v.skin).loft(e===`none`?u(r,n):r),l.length&&t.with(v.top).loft(u(U(l,n,he),n))}return t}var Yr=[1.66,.083,-.1,.096];function Xr(){let e=[[1.46,.062,-.05,.072],[1.56,.056,-.092,.058],Yr,[1.758,.036,-.046,.058]];return new T().with(v.skin).loft(e.map(e=>V(e,Me,0,5)))}var W=[D.head,0,0];function G(e,t,n,r,i,a=0){let{points:o}=V([0,e,t,n],()=>W),s=e=>e<-.03?i:e<.05?r+(i-r)*a:r;return{points:o.map(([e,,t])=>[e,s(t),t])}}var Zr=[G(.07,-.066,.086,1.764,1.768),{points:[,,,,,,].fill([0,1.79,.012])}],Qr={beanie:1.63,cap:1.66,sunhat:1.69};function $r(e,t,n,r,i){let a=t<1.57;return e.loft([G(r,-.09,n,t,i,a?.06:.5),G(.089,-.097,Math.min(n,.113),1.692,i+.02),...Zr])}function ei(e,t){let n=t===`receding`?.018:0;if(t===`shorn`||n)return e.loft([G(.08,-.082+n,.102,1.63,1.722+n,.5),G(.0715,-.0905+n,.103,1.712,1.728+n,.3),G(.03,-.034+n,.05,1.772,1.772)]);if(t!==`shaved`&&t!==`wreath`)return;t===`wreath`&&e.loft([G(.084,-.05,.107,1.625,1.69,.55),G(.08,-.02,.105,1.7,1.7)]);let r=[Yr,[1.742,.064,-.076,.087],[1.772,0,0,.02]];return e.with(v.skin).loft(r.map(e=>V(e,()=>W,0,5)))}function ti(e,t,n,r){let i=new T().with(v.hair,W),a=ei(i,t);if(a)return a;let o=Qr[e],s=Math.min(Math.max(r-.01,.106),.135);return o?(n<1.56?i.loft([G(.094,-.08,.112,n+.02,1.7,.06),G(.084,-.08,.108,1.7,1.705)]):i.loft([G(.08,-.07,.103,1.612,1.69,.7),G(.081,-.07,.105,1.69,1.7)]),i.with(v.accent,W),$r(i,o,.112,.085,1.69)):e===`hood`?$r(i.with(v.top,W),n,.124,.112,1.715):e===`long`||e===`fringe`?$r(i,Math.max(n+.02,1.38),s,.1,e===`fringe`?1.675:1.715):$r(i,1.592,.112,.085,1.715),e===`bun`&&i.tube([[0,1.7,.1],[0,1.735,.155]],[.034,.03],4),e===`cap`&&i.quad([-.062,1.692,-.085],[.062,1.692,-.085],[.045,1.672,-.172],[-.045,1.672,-.172]),e===`sunhat`&&i.loft([{points:h([0,1.682,.008],.18,.2,6,2)},{points:h([0,1.702,.008],.086,.1,6,2)}]),i}var ni=[-.034,0,.034];function ri(e){let t=(e,t,n,r)=>({points:[[-.08,e,.01],[-.066-r,t,-.058],[-.022,n,-.099-r],[.022,n,-.099-r],[.066+r,t,-.058],[.08,e,.01]]}),n=new T().with(v.hair,W);return e===`round`?n.loft([ni.map(e=>[e,1.56,-.096+Math.abs(e)*.5]),ni.map(e=>[e,1.602,-.104+Math.abs(e)*.5])].map(e=>({points:e})),!1):e!==`lip`&&n.loft([t(1.622,1.578,1.555,-.006),t(1.66,1.632,1.601,.004)],!1),n.quad([-.03,1.613,-.101],[.03,1.613,-.101],[.02,1.627,-.104],[-.02,1.627,-.104])}function ii(e){let t=new T().with(v.black,W),[n,r]=e?[1.638,1.67]:[1.665,1.67];for(let e of[-1,1]){let[i,a]=e<0?[-.057,-.008]:[.008,.057];t.quad([a,n,-.103],[i,n,-.103],[i,r,-.103],[a,r,-.103]);let o=[[e*.058,1.662,-.102],[e*.086,1.662,-.005],[e*.086,1.667,-.005],[e*.058,1.667,-.102]];e<0&&o.reverse(),t.quad(o[0],o[1],o[2],o[3])}return t}function ai(e,t){e.loft(t.map(([e,t,n,r,i])=>({points:h([e,t,n],r,r*1.1,3,2),hold:[i,0,0]})))}function oi(e){let t=new T,n=e?[[.54,.135,.105,0],[1.05,.085,.062,0],[1.36,.125,.058,1],[1.46,.055,.035,1]]:[[.86,.12,.066,0],[1.08,.095,.062,0],[1.36,.135,.062,1],[1.46,.058,.035,1]];t.loft(n.map(([e,t,n,r])=>({points:h([0,e,.004],t,n,5),hold:[r?D.chest:D.hips,0,0]})));let r=S();for(let e of[!1,!0]){let n=e?1:-1,i=(t,n)=>e?n:t;ai(t,[[n*.09,.88,0,.052,i(D.thighL,D.thighR)],[n*.092,.48,0,.032,i(D.shinL,D.shinR)],...r?[[n*.095,.1,.012,.022,i(D.shinL,D.shinR)]]:[],[n*.095,.03,-.04,r?.024:.032,i(D.footL,D.footR)]]),ai(t,[[n*.19,1.405,.01,.03,i(D.upperL,D.upperR)],[n*.19,1.13,.012,.023,i(D.foreL,D.foreR)],[n*(r?.176:.185),r?.83:.76,r?-.008:-.02,.017,i(D.handL,D.handR)]])}let i=[D.head,0,0];return t.loft([{points:h([0,1.46,.012],.042,.042,4),hold:i},...r?[{points:h([0,1.57,-.004],.04,.048,4),hold:i}]:[],{points:h([0,1.64,.004],.07,r?.08:.088,4),hold:i},{points:h([0,1.755,.006],.03,.04,4),hold:i}])}var si=[[.8,.175,.125,0],[1.1,.165,.115,.6],[1.4,.188,.098,1],[1.49,.07,.066,1]],ci=(e,t)=>[[e,t,.16,0],...si.slice(1)],li={jacket:si,shirt:si,coat:ci(.52,.2),dress:ci(.56,.24),midi:ci(.32,.26),puffer:si.map(([e,t,n,r])=>[e,t*1.1,n*1.22,r])};function ui(e,t=`man`,n){return S()?zr(e,t,n):new T().with(v.top).loft(li[e].map(([e,t,n,r])=>({points:h([0,e,.004],t,n,5,2.3),hold:[D.hips,D.chest,r]})))}var K=(e,t,n,r,i)=>({points:h([e,t,n],r,r*1.1,3,2),hold:[i,0,0]});function di(e,t=`man`){if(S())return Gr(e,t);let n=new T,[r,i]={trousers:[v.bottom,v.bottom],cropped:[v.bottom,v.bottom],shorts:[v.bottom,v.skin],skirt:[v.bottom,v.skin],tights:[v.bottom,v.bottom],bare:[v.skin,v.skin]}[e],a=e===`trousers`?1.25:1;for(let e of[!1,!0]){let t=e?.09:-.09,[o,s,c]=e?[D.thighR,D.shinR,D.footR]:[D.thighL,D.shinL,D.footL],l=K(t,.5,0,.066*a,s);n.with(r).loft([l,K(t,.92,0,.1,o)]),n.with(i).loft([K(t,.05,.005,.05*a,c),l]),n.with(v.shoe,[c,0,0]),n.loft([{points:h([t,.09,.03],.045,.06,3,2)},{points:h([t,.03,-.19],0,0,3,2)}])}return n}function fi(e){if(S())return Jr(e);let t=new T,n=e===`thick`?1.3:1;for(let r of[!1,!0]){let i=r?.194:-.194,[a,o,s]=r?[D.upperR,D.foreR,D.handR]:[D.upperL,D.foreL,D.handL],c=K(i,1.13,.01,.05*n,o);t.with(e===`none`?v.skin:v.top).loft([c,K(i*.97,1.432,.008,.054*n,a)]),t.with(e===`short`||e===`none`?v.skin:v.top),t.loft([K(i,.87,0,.04*n,o),c]),t.with(v.skin,[s,0,0]),t.loft([{points:h([i*.96,.73,0],0,0,3,2)},{points:h([i,.88,0],.03,.045,3,2)}])}return t}var pi=[D.head,0,0];function mi(){return S()?Xr():new T().with(v.skin,pi).loft([{points:h([0,1.46,.012],.055,.058,5,2),hold:[D.chest,0,0]},{points:h([0,1.56,-.012],.058,.088,5,2)},{points:h([0,1.66,0],.078,.104,5,2)},{points:h([0,1.75,.006],.04,.05,5,2)}])}function hi(e,t=``,n=1.5,r=.11){if(S())return ti(e,t,n,r);let i=e===`beanie`||e===`cap`||e===`sunhat`,a=new T().with(i?v.accent:e===`hood`?v.top:v.hair,pi),o=e===`long`||e===`hood`?1.44:e===`bun`?1.56:1.58,s=(e,t,n)=>({points:h([0,0,.008],.083*e,.112*e,6,2).map(([e,,r])=>[e,t+(n-t)*(.12-r)/.224,r])});return a.loft([s(1.03,o,1.705),s(1.06,1.69,1.74),s(0,1.795,1.795)])}var gi=e=>{let t=new Map;return(n=!0)=>(t.has(n)||t.set(n,Ve(e(n))),t.get(n))},_i=[],q=(e,t,n,r=!0)=>_i.push({name:e,make:gi(t),...n&&{small:gi(n)},closest:r}),vi=e=>e===`short`||e===`long`||e===`bun`?Se(e):[];function yi(e){let{data:t}=_i.find(t=>t.name===e).make(!1),[n,r]=[2,0];for(let e=0;e<t.length;e+=8)t[e+1]&&(n=Math.min(n,t[e+1]),r=Math.max(r,t[e+2]));return[n,r]}var bi=(e,t,n,r=``)=>q(e,n,()=>hi(t,r,...yi(e)));for(let[e,t]of[[``,`man`],[`-w`,`woman`]]){for(let n of[`jacket`,`shirt`,`coat`,`dress`,`puffer`])q(n+e,e=>Qe(n,e,t),()=>ui(n,t,yi(n+e)[0]));for(let n of[`trousers`,`shorts`,`tights`,`bare`])q(n+e,e=>Ye(n,e,t),()=>di(n,t));for(let n of[`long`,`thick`,`short`])q(n+e,e=>tt(n,e,t),()=>fi(n))}q(`midi`,e=>Qe(`midi`,e,`woman`),()=>ui(`midi`,`woman`,yi(`midi`)[0]));for(let e of[`skirt`,`cropped`])q(e,t=>Ye(e,t,`woman`),()=>di(e,`woman`));q(`none`,e=>tt(`none`,e,`woman`),()=>fi(`none`)),q(`head`,Ze,mi);for(let e=1;e<(b()===`measured`?rt:et.length);e++)q(`head-${e}`,t=>Ze(t,e),mi);for(let e of[`short`,`long`,`bun`,`fringe`,`beanie`,`cap`,`hood`,`sunhat`]){bi(`hair-${e}`,e,t=>at(e,t),vi(e)[0]);let t=b()===`measured`?we[e]:0,n=e===`short`||e===`long`||e===`bun`?Se(e).length:t??0;for(let t=1;t<n;t++)bi(`hair-${e}-${t}`,e,n=>at(e,n,t),vi(e)[t])}if(b()===`measured`)for(let[e,t]of Object.entries(me))t.forEach((t,n)=>{let r=e;bi(`hair-${r}-${Se(r).length+n}`,r,e=>Fe(t,e),t)});if(b()===`measured`)for(let{name:e,face:t,kind:n}of Te)q(e,e=>Ne(t,n,e),()=>ri(n));for(let[e,t]of[[`glasses`,!1],[`sunglasses`,!0]])q(e,e=>Fr(t,e),b()===`measured`?()=>ii(t):void 0);for(let[e,t]of Object.entries(Sr))e===`backpack`?q(e,kr):e===`satchel`?q(e,Ar):q(e,e=>t(e!==!1),void 0,!1);for(let[e,t]of[[`man`,``],[`woman`,`-w`]])for(let n of[`light`,`over`,`padded`]){let r=(n===`light`?``:`-${n}`)+t;r&&(q(`backpack${r}`,t=>kr(t,{sex:e,under:n})),q(`satchel${r}`,t=>Ar(t,{sex:e,under:n})))}for(let e of[`shade`,`shade-skirt`])q(e,()=>oi(e!==`shade`),void 0,!1);for(let[e,t]of[[``,`man`],[`-w`,`woman`]]){for(let n of[`collar`,`tucked`])q(`shirt-${n}${e}`,e=>Qe(`shirt`,e,t,n),()=>ui(`shirt`,t,yi(`shirt-${n}${e}`)[0]));for(let n of[`slim`,`wide`])q(`trousers-${n}${e}`,e=>Ye(`trousers`,e,t,n),()=>di(`trousers`,t))}if(b()===`measured`)for(let[e,t]of[[``,`man`],[`-w`,`woman`]])for(let[n,r]of[[`shirt`,`knit`],[`shirt`,`hood`],[`jacket`,`lapel`],[`jacket`,`hood`],[`coat`,`hood`]])q(`${n}-${r}${e}`,e=>Qe(n,e,t,r),()=>ui(n,t,yi(`${n}-${r}${e}`)[0]));var xi=_i,Si=class{library;ids=new Map;near=new Map;constructor(e){this.library=e;for(let e of xi)this.add(e)}add({name:e,make:t,small:n,closest:r}){let{library:i}=this,a=i.add(t(!0));this.ids.set(e,a);let o=i.add(t(!1));n?i.add(n()):i.pieces.push(i.pieces[o]),r&&this.near.set(a,i.add(t(`closest`)))}id(e){let t=this.ids.get(e);if(t===void 0)throw Error(`nobody made a ${e}`);return t}worn(e,t){let n=wi(e,t);return this.ids.get(n)??this.id(t)}womans(e){return this.ids.get(`${e}-w`)??this.id(e)}closest(){let e=new Uint16Array(this.library.pieces.length);for(let[t,n]of this.near)e[t]=n;return e}small(){let e=new Uint8Array(this.library.pieces.length),t=/^(dog|backpack.*|shopping|suitcase|pram|wheelchair|umbrella)$/;for(let[n,r]of this.ids)e[r]=+!t.test(n);return e}get size(){return this.library.pieces.length}},Ci=({pieces:e,worn:t})=>e.includes(`puffer`)?`-padded`:/jacket|coat/.test(e.join())||t===`knit`||t===`hood`?`-over`:``;function wi(e,t){if(t===`head`)return`head-${e.face??0}`;if(t.startsWith(`hair-`))return`${t}-${e.style??0}`;let n=t===`backpack`||t===`satchel`,r=t===`jacket`||t===`coat`?e.over:``,i=t===`shirt`?e.worn:t===`trousers`?e.fit:r;return t+(i?`-${i}`:``)+(n?Ci(e):``)+(e.woman?`-w`:``)}var Ti=new Set([`dress`,`midi`,`coat`]);function Ei(e,t,n){let r=Le(t?[[`long`,5],[`fringe`,2],[`bun`,2],[`short`,1]]:[[`short`,9],[`cap`,.8],[`fringe`,.4]],n(10));if(e===`winter`)return{cut:Le([[`puffer`,4],[`coat`,4],[`jacket`,2]],n(11)),arms:`thick`,legs:`trousers`,hair:Le([[r,5],[`beanie`,4],[`hood`,1.4]],n(12))};if(e===`summer`){let e=n(12)<.08?t?`sunhat`:`cap`:r;if(n(11)>.93)return{cut:`jacket`,arms:`long`,legs:`trousers`,hair:e};let i=n(14)<.2?`long`:t&&n(14)>.62?`none`:`short`,a=!t||n(11)>.3?`shirt`:n(11)<.11?`midi`:`dress`;if(a!==`shirt`)return{cut:a,arms:i,legs:`bare`,hair:e};let o=n(13);return{cut:a,arms:i,legs:t?o<.17?`shorts`:o<.33?`skirt`:o<.62?`cropped`:`trousers`:o<.36?`shorts`:`trousers`,hair:e}}if(t&&n(11)<.12)return{cut:`dress`,arms:`long`,legs:`tights`,hair:r};let i=Le([[`jacket`,5],[`coat`,e===`autumn`?2.4:1.2],[`shirt`,2],[`puffer`,e===`autumn`?1.4:.6]],n(11));return{cut:i,arms:i===`puffer`?`thick`:`long`,legs:`trousers`,hair:r}}var Di={jacket:Dn,coat:Dn,puffer:On,shirt:wn,dress:En,midi:En},Oi=new Set([`push`,`wheels`,`photo`,`pockets`,`folded`,`behind`]);function ki(e,t,n){let r=e=>n.pieces.push(e);if(e.arms===`handRight`)n.right=j(`hand`);else if(e.arms===`handLeft`)n.left=j(`hand`);else if(e.arms){let t=j(e.arms);Oi.has(e.arms)?n.right=n.left=t:e.arms===`phone`?n.right=t:n.left=t}if(e.arms===`phone`&&r(`phone`),e.arms===`photo`&&r(t(30)<.5?`phone`:`camera`),e.seated||e.kind===`pram`||e.kind===`wheelchair`)return;let i=t(31);if(i<.17?r(`backpack`):i<.42&&r(`satchel`),e.doing===`stand`&&!e.loop&&!e.arms&&n.gloves!==void 0&&t(32)<.45&&(n.right=n.left=j(`pockets`)),e.arms||!e.loop)return;let a=t(32);a<(e.place===`shop`?.26:.07)?(r(`shopping`),n.colours[7]=z(In,e.seed,59),n.left=j(`carry`)):a>.965?(r(`suitcase`),n.left=j(`pull`)):a>.87?(r(`phone`),n.right=j(`phone`)):i<.42&&t(33)<.36?(n.right=j(`strap`),i<.17&&t(33)<.2&&(n.left=n.right)):a>.87-(n.gloves===void 0?.2:.46)&&(n.right=n.left=j(`pockets`));let o=t(34);n.left<0&&o<.62&&(n.left=j(`calm`)),n.right<0&&(o<.42||o>.85)&&(n.right=j(`calm`))}function Ai(e){let t=Ie([2760987,9071173,0xc7a473,1578522,0xd8d0c2,5980208],e(1));return{scale:k(.5,1.1,e(2)),girth:k(.85,1.15,e(3)),head:1,colours:[t,t,t,t,t,t,t,8004384],pieces:[`dog`],umbrella:9,right:-1,left:-1,shade:null,picture:`dog`}}function ji(e,t){(e.cut===`midi`||e.cut===`dress`&&t<.5)&&(e.cut=`shirt`),(e.legs===`skirt`||e.legs===`bare`&&e.cut===`shirt`)&&(e.legs=`shorts`),e.legs===`cropped`&&(e.legs=`trousers`),e.arms===`none`&&(e.arms=`short`)}function Mi(e,t,n,r){let[i,a]=[r(41),r(42)],o=e.arms===`none`,s=n?.1:o?0:t?.16:e.arms===`long`?.5:.34,c=n||e.legs===`shorts`?0:t?.24:.13,l=i<s?`collar`:i>1-c?`tucked`:``,u=a<(n?.25:t?.52:.42)?`slim`:a>(t?.8:.9)?`wide`:``;return{worn:e.cut===`shirt`?l:``,fit:u}}var Ni=({cut:e,arms:t})=>S()&&(e===`jacket`||e===`coat`)?`thick`:t,Pi=(e,t)=>e===`tights`?Nn:t===`summer`?Mn:jn;function Fi(e,t){let n=t=>O(e.seed,40+t);if(e.kind===`dog`)return Ai(n);let r=n(1)<.52,i=e.kind===`child`,a=Ei(t,r,n);i&&a.cut===`coat`&&(a.cut=`jacket`),i&&ji(a,n(24)),e.seated&&e.doing!==`dine`&&((a.cut===`dress`||a.cut===`midi`)&&(a.cut=`shirt`),(a.legs===`bare`||a.legs===`skirt`)&&(a.legs=i?`shorts`:`cropped`));let{height:o,build:s,girth:c,head:l,old:u,faces:d}=Zn(n,r,i,n(2)),f=Un(e.seed,47,t===`summer`?.6*n(67):0),m=(Un(e.seed,47)>>8)%256<126,h=p[i?`child`:r?`woman`:u?`oldMan`:`man`],g=S()?nr(a,{woman:r,child:i,old:u},n(41),n(42)):Mi(a,r,i,n);g.legs&&(a.legs=g.legs);let _=t===`summer`&&a.cut===`shirt`?Tn:Di[a.cut],v=z(g.dyes??_,e.seed,48),te=Wn(e.seed,43,u||!i&&n(2)>.72&&n(27)<.4,m),y=S()?ee(a.hair,{woman:r,child:i,age:n(2),dark:m},n(26),n(29)):{hair:a.hair,style:a.hair===`short`?Ie(h,n(26)):Math.floor(n(26)*4)},b={scale:o/1.77,girth:c,head:l,build:s,woman:r&&!i,face:Ie(d,n(25)),style:y.style,...`thin`in y&&y.thin?{thin:y.thin}:{},colours:[f,S()&&i&&!m?ce(te,.55*n(27)):te,v,z(Pi(a.legs,t),e.seed,49),z(Pn,e.seed,56),z(t===`winter`?An:kn,e.seed,57),z(Fn,e.seed,58),z(Ln,e.seed,59)],worn:g.worn,fit:g.fit,over:g.over,pieces:[a.cut,a.legs,Ni(a),`head`,`hair-${y.hair}`],umbrella:i||e.seated?9:.08+n(20)*(e.kind===`adult`?.75:1.4),right:-1,left:-1,shade:Ti.has(a.cut)||a.legs===`skirt`?`shade-skirt`:`shade`,picture:``,...t===`winter`&&{gloves:n(36)<.7}},ne=S()&&!r&&!i&&ve(b.face,O(e.seed,30));ne&&b.pieces.push(ne);let re=n(28);return!i&&re<(t===`summer`?.2:.06)?b.pieces.push(`sunglasses`):!i&&re>(u?.45:.83)&&b.pieces.push(`glasses`),(e.kind===`pram`||e.kind===`wheelchair`)&&b.pieces.push(e.kind),ki(e,n,b),b.picture=Ii(e,a,y.hair,i),b}function Ii(e,t,n,r){if(e.kind!==`adult`&&e.kind!==`child`)return e.kind;let i=t.cut===`dress`||t.cut===`midi`,a=t.cut===`shirt`||i,o=n===`long`||n===`fringe`;if(e.seated)return a?`sitLight`:`sitWarm`;if(!e.loop)return a?o?`talkLight`:`talkLightMan`:`talkWarm`;if(i)return`dress`;let s=t.legs===`shorts`||t.legs===`skirt`;return a&&s?o?`shortsWoman`:`shorts`:r?`child`:a?o?`shirt`:`shirtMan`:t.cut===`coat`?`coat`:t.cut===`puffer`?`puffer`:o?`jacketWoman`:`jacket`}var J=e=>e.toFixed(4),Li=Object.values(ge),Ri=e=>Li.map((t,n)=>(n<Li.length-1?`kind == ${n+1} ? `:``)+J(e(t))).join(` : `),zi=`
/** How much of an ear the skin is here; before the ears the same mark stands for lips and brows. */
float earMark(vec2 lock, vec3 r) { return abs(r.x) > 0.058 && r.z > -0.05 ? lock.x : 0.0; }
/** The ear alone, without the first triangles of the scalp. */
float bareEar(vec2 lock, vec3 r) { return smoothstep(0.979, 0.997, earMark(lock, r)); }
/** The field of the scalp without the ears: they have none of it, and pull it down round about. */
float scalpHere(vec2 lock, vec3 r) {
	float ear = earMark(lock, r);
	// Over the ear and behind its upper half hair comes down to the rim of it.
	return max(min(lock.y / max(1.0 - ear, 0.04), 1.0), smoothstep(0.6, 0.9, ear) * smoothstep(1.65, 1.659, r.y));
}
int thinKind() { return (vCode / ${y}) % 8; }
/** Metres inside the line where hair begins. The same as left() in measured/hair-old.ts. */
float leftOf(float scalp, vec3 r, int kind) {
	float inside = (scalp - 0.5) * ${J(w.field)}, front = ${Ri(e=>e.front)}, crown = ${Ri(e=>e.crown)};
	float rim = ${J(w.rim)} - 0.012 * smoothstep(0.03, 0.09, r.z) - 0.006 * (1.0 - smoothstep(-0.05, 0.0, r.z));
	if (front > 0.1) return min(inside, (rim - r.y) * 1.1);
	float ahead = 1.0 - smoothstep(-0.03, 0.03, r.z), aside = (abs(r.x) - 0.05) / 0.02;
	float temple = exp(-aside * aside) * ahead * smoothstep(1.69, 1.715, r.y);
	float line = inside - front * ahead - (${Ri(e=>e.temples)}) * temple;
	float spot = length(vec3(r.x, (r.y - ${J(w.crown[1])}) * 0.7, r.z - ${J(w.crown[2])})) - crown;
	return crown > 0.0 ? min(line, spot) : line;
}
/** Hair of a millimetre or three: dots near, a shade from further off. */
vec3 clipped(vec3 c, vec3 r, vec3 hair, float inside, float much, bool man, float px) {
	float near = 1.0 - smoothstep(0.0005, 0.0016, px);
	float uneven = 0.008 * (flesh3(r * 90.0 + vSeed * 30.0) - 0.5) + 0.004 * (flesh3(r * 420.0) - 0.5);
	float burn = min(min(r.z + 0.04, 1.2 * (r.y - 1.645)), min(4.0 * (-0.011 - r.z), 0.4 * (abs(r.x) - 0.052)));
	float grows = max(smoothstep(-0.007, 0.014, inside + uneven), man ? 0.7 * smoothstep(-0.004, 0.01, min(burn, r.y > ${J(w.rim-.03)} && inside < 0.0 && much < 0.5 ? 1.3 * (${J(w.rim)} - r.y) : burn) + uneven) : 0.0);
	if (grows <= 0.0) return c;
	float dots = mix(0.5, smoothstep(0.3, 0.7, flesh3(r * vec3(1700.0, 1100.0, 1700.0))), near);
	float full = clamp(much * grows * (0.7 + 0.6 * dots), 0.0, 0.95);
	gloss = mix(gloss, 0.7, full);
	fleshy *= 1.0 - 0.8 * full;
	return mix(c, hair * (0.8 + 0.4 * dots) + 0.003, full);
}
/** Grey is a mixture: dark locks and white ones, whitest over the ears. */
vec3 pepper(vec3 hair, vec3 r, float px) {
	float light = dot(hair, vec3(0.3333)), most = max(max(hair.r, hair.g), hair.b);
	float grey = smoothstep(0.42, 0.2, (most - min(min(hair.r, hair.g), hair.b)) / max(most, 1e-4)) * smoothstep(0.05, 0.09, light);
	if (grey <= 0.0) return hair;
	// The closed layer under the tufts has the middle of them all, or grey heads would darken further off.
	bool layer = (vCode / ${x.under}) % 2 == 1 && vCode / ${x.id} < 32;
	// From some metres on the locks are few and broad: there each has the middle as well.
	float single = layer ? 0.0 : 1.0 - 0.85 * smoothstep(0.0011, 0.0024, px);
	float own = mix(0.55, fract(float(vCode / 16) * 0.61803 + vSeed * 9.1), single);
	float sides = smoothstep(0.045, 0.068, abs(r.x)) * smoothstep(0.05, 0.0, r.z);
	float white = smoothstep(0.15, 0.75, own + 0.45 * sides + 1.2 * (light - 0.3));
	return hair * mix(1.0, mix(0.45, 1.18, white), grey);
}
vec3 scalpPaint(vec3 c, vec3 r, vec3 hair, float scalp, bool man, float px) {
	int kind = thinKind();
	if (kind == 0) return rooted(c, r, hair, scalp, man, px);
	float inside = leftOf(scalp, r, kind);
	if (kind > 2) return clipped(c, r, hair, inside, ${Ri(e=>e.roots)}, man, px);
	// Thin hair shows the skin between; over the wreath no sideburn goes on.
	// Between hairs it is dark, as light hardly comes back out.
	c = mix(c, min(c, c * clamp(hair * 3.0 + 0.12, 0.0, 1.0)), smoothstep(0.003, 0.016, inside));
	hair *= 1.0 + 0.4 * smoothstep(0.08, 0.35, hair.g);
	vec3 at = kind == 1 ? vec3(r.x * mix(1.0, 0.5, smoothstep(1.685, 1.7, r.y)), r.yz) : r;
	return mix(c, rooted(c, at, hair, inside / ${J(w.field)} + 0.5, man, px), kind == 1 ? 0.95 : mix(0.95, 0.75, smoothstep(1.71, 1.75, r.y)));
}
`,Y=e=>Ee[e].toFixed(4),Bi=`
/** How dense a beard is at a place: x on jaw, chin and neck, y on the upper lip. */
vec2 beardField(vec2 side, float z) {
	float back = clamp(((side.x - 0.026) / 0.038 + (z + 0.082) / 0.056) * 0.5, 0.0, 1.0);
	float top = mix(1.587, 1.648, pow(back, 1.25));
	float low = 1.512 + 0.05 * smoothstep(-0.075, -0.012, z);
	vec2 bare = (side - vec2(0.021, 1.562)) / 0.006;
	float jaw = smoothstep(top + 0.003, top - 0.011, side.y) * smoothstep(low - 0.006, low + 0.012, side.y)
		* smoothstep(0.004, -0.012, z + 0.2 * (side.y - 1.6)) * (1.0 - 0.26 * exp(-dot(bare, bare)));
	float arch = 1.6065 - 0.32 * side.x;
	float lip = smoothstep(arch + 0.0015, arch - 0.004, side.y) * smoothstep(1.581, 1.586, side.y)
		* smoothstep(0.034, 0.025, side.x) * smoothstep(-0.05, -0.07, z) * mix(0.7, 1.0, smoothstep(0.0, 0.004, side.x));
	return vec2(jaw, lip);
}
/** Whether a tuft belongs to a beard (measured/beard.ts). */
bool isBeard() { return isTuft() && vCode >= ${ke}; }
/** Beards are a little redder than the hair of the head, and grey first on the chin. */
vec3 beardHair(vec3 hair, vec3 r) {
	float own = fract(vSeed * 53.7);
	vec3 c = hair * mix(vec3(1.0), vec3(1.28, 0.98, 0.76), 0.8 * own) + 0.004;
	float chin = exp(-pow((r.y - 1.54) / 0.028, 2.0)) * smoothstep(0.05, 0.02, abs(r.x));
	float grey = smoothstep(0.62, 0.95, own) * chin * (0.55 + 0.6 * cityNoise(vec2(atan(r.x, -r.z) * 60.0, r.y * 45.0)));
	return mix(c, vec3(dot(c, vec3(0.33))) * 1.2 + 0.13, clamp(grey, 0.0, 0.8));
}
/** Shaved this morning or yesterday: the roots show through as a cool shade. */
vec3 shaved(vec3 c, vec3 hair, float at, float much) {
	// White stubble hardly shows, dark does; and it never makes a face paler than it is.
	much *= 1.0 - 0.85 * smoothstep(0.1, 0.3, dot(hair, vec3(0.33)));
	return mix(c, mix(c * vec3(0.84, 0.86, 0.9), min(hair, c), 0.16), at * at * much);
}
vec3 beardPaint(vec3 c, vec3 r, vec3 hair, float lips, float px) {
	float kind = fract(vSeed * 7.31);
	vec2 side = vec2(abs(r.x), r.y);
	vec2 field = beardField(side, r.z);
	float at = max(field.x, field.y);
	// Whiskers close in on the corners of the mouth, so that the lower lip ends in a curve.
	float corner = 0.52 * smoothstep(0.005, 0.021, side.x);
	// The mark of the lips runs up in one point under the nose: whiskers cover that.
	corner += 0.42 * smoothstep(0.006, 0.002, side.x) * smoothstep(1.5795, 1.5835, side.y);
	if (lips > 0.0 && vLock.x > 0.0) lips *= smoothstep(0.3 + corner, 0.55 + corner, vLock.x);
	// Its lower edge is flat: the beard rounds it off.
	float rim = 1.562 + 0.011 * pow(side.x / 0.016, 2.0);
	if (vLock.x > 0.0) lips *= smoothstep(rim - 0.0008, rim + 0.0008, side.y + 0.0012 * (cityNoise(r.xy * 900.0) - 0.5));
	// It ends where the red begins: no pale line of skin between the two.
	float bare_ = (1.0 - smoothstep(0.4, 0.85, lips)) * (1.0 - thinHere);
	if (at * bare_ <= 0.0) return c;
	// Round the mouth alone, or on the lip alone: the rest is shaved.
	if (kind >= ${Y(5)}) {
		c = shaved(c, hair, at * bare_, 0.55);
		at = kind >= ${Y(6)} ? field.y : at * smoothstep(0.036, 0.028, side.x + 0.5 * max(1.545 - side.y, 0.0));
	}
	at *= bare_;
	hair = beardHair(hair, r);
	// Whiskers run down the cheek, and round under the chin forward.
	vec2 way = vec2(atan(r.x, -r.z) * 0.085, r.y - 0.6 * r.z);
	way.x += 0.0012 * (cityNoise(way * vec2(500.0, 260.0)) - 0.5);
	float single = strands(vec2(way.x * 1700.0, way.y * 330.0), px * 1100.0);
	float loose = strands(vec2(way.x * 560.0 + 7.0, way.y * 170.0), px * 560.0);
	float tufts = strands(vec2(way.x * 230.0, way.y * 75.0 + 3.0), px * 230.0);
	float patch_ = flesh3(r * vec3(70.0, 55.0, 70.0) + vSeed * 31.0) - 0.5;
	vec3 under = c * vec3(0.8, 0.83, 0.88);
	if (kind < ${Y(2)}) {
		float much = kind < ${Y(1)} ? 0.2 + 0.8 * kind : 0.62;
		return shaved(c, hair, at, much * (0.85 + 0.5 * patch_ + 0.35 * single));
	}
	if (kind < ${Y(3)}) {
		float days = smoothstep(${Y(2)}, ${Y(3)}, kind);
		// Short whiskers stand out of the skin one by one: dots near, a shade from further off.
		float near = 1.0 - smoothstep(0.0005, 0.0016, px);
		float dots = mix(0.5, smoothstep(0.36, 0.7, flesh3(r * vec3(1900.0, 1300.0, 1900.0))), near);
		float edge = smoothstep(0.0, 0.75, at + 0.5 * patch_ * (1.0 - at));
		float full = clamp(edge * mix(0.3, 0.62, days) * (0.72 + 0.56 * dots) + 0.35 * days * single * edge, 0.0, 0.92);
		full *= 1.0 - 0.45 * smoothstep(0.12, 0.4, hair.g);
		standsOut += 0.0002 * full * dots;
		gloss = mix(gloss, 0.74, full);
		fleshy *= 1.0 - 0.6 * full;
		return mix(mix(c, min(under, c), 0.5 * edge), hair * 0.85 + 0.006, full);
	}
	// The ground of a beard: dense, with single hairs at its edge.
	// Up the cheek and before the ear it gets thinner, and from some metres on skin shines through.
	float away = smoothstep(0.0008, 0.0024, px);
	float cheek = smoothstep(1.572, 1.634, side.y) * smoothstep(0.03, 0.052, side.x);
	float close = mix(0.997, 0.9, away) * (1.0 - (kind < ${Y(4)} ? 0.62 : 0.4) * cheek);
	float full = smoothstep(0.08, mix(0.6, 1.05, max(away, cheek)), at + 0.3 * patch_ + (1.1 * single + 0.7 * loose + 0.6 * tufts) * (1.25 - at)) * smoothstep(0.0, mix(0.16, 0.5, away), at);
	standsOut += full * (0.0014 * tufts + 0.0007 * loose + 0.0004 * single);
	gloss = mix(gloss, 0.97, full);
	fleshy *= 1.0 - full;
	return mix(c, hair * (0.82 + 0.16 * smoothstep(0.1, 0.4, hair.g) + 0.5 * single + 0.6 * loose + 0.7 * tufts) + 0.003, close * full);
}
`,Vi=`
	if (isBeard()) {
		reflectedLight.directDiffuse *= 0.68;
		reflectedLight.directSpecular *= 0.3;
	}
`,X=e=>`${Ae.indexOf(e)}.0`,Hi=([e,t])=>`vec2(${e}, ${(t-e).toFixed(4)})`,Ui=`
uniform highp sampler2DArray uFolds;
/** The trunk and its skirts carry a mark; what else has the top's colour are sleeves. */
bool sleeveHere() { return vLimb.x > 0.5 && vLimb.x < 1.5 && (vCode / 4) % 2 == 0 && (vPaint < 2.5 || vPaint > 3.9); }
bool trouserHere() { return vPaint > 2.5 && vPaint < 3.9 && vLimb.x > 1.0 && vCode < 4; }
/** Off the middle of the arm, the leg or the trunk a point belongs to, seen from above. */
vec2 offMiddle(vec3 r, bool arm, bool leg) {
	float side = r.x < 0.0 ? -1.0 : 1.0;
	if (arm) {
		float x = r.y > 1.15 ? 0.183 + (1.43 - r.y) * 0.028 : 0.191 + (1.15 - r.y) * 0.012;
		return vec2(r.x * side - x, r.z - 0.013 + 0.05 * max(1.12 - r.y, 0.0));
	}
	if (leg) return vec2(r.x * side - 0.09, r.z);
	// Every other shirt is the mirror of its neighbour's.
	return vec2(fract(vSeed * 17.3) < 0.5 ? r.x : -r.x, r.z - 0.006);
}
vec4 foldLayer(float layer, vec2 at, vec2 along, vec2 up) {
	return (textureGrad(uFolds, vec3(at, layer), along, up) * 255.0 - 128.0) / 127.0;
}
/** Metres the folds stand out here; how hollow it is, -1 to 1; and the lean of the light. */
float foldsAt(vec3 r, out float hollow) {
	bool arm = sleeveHere(), leg = trouserHere();
	vec2 off = offMiddle(r, arm, leg);
	vec2 offX = dFdx(off), offY = dFdy(off);
	vec2 rise = vec2(dFdx(r.y), dFdy(r.y));
	float wide = max(dot(off, off), 1e-4);
	// The angle changes smoothly even where its number jumps, behind the back.
	vec2 turns = vec2(off.x * offX.y - off.y * offX.x, off.x * offY.y - off.y * offY.x) / (wide * 6.28318531);
	vec2 reach = arm ? ${Hi(ye.arm)} : leg ? ${Hi(ye.leg)} : ${Hi(ye.trunk)};
	vec2 at = vec2(atan(off.x, -off.y) / 6.28318531, clamp((r.y - reach.x) / reach.y, 0.003, 0.997));
	vec2 along = vec2(turns.x, rise.x / reach.y), up = vec2(turns.y, rise.y / reach.y);
	float other = step(0.5, fract(vSeed * 37.7 + (r.x < 0.0 ? 0.5 : 0.0)));
	float straight, bent, bend = smoothstep(0.08, 0.75, vLimb.y);
	if (arm) {
		straight = mix(${X(`sleeveA`)}, ${X(`sleeveB`)}, other);
		bent = mix(${X(`sleeveBentA`)}, ${X(`sleeveBentB`)}, other);
	} else if (leg) {
		straight = mix(${X(`legA`)}, ${X(`legB`)}, other);
		bent = mix(${X(`legBentA`)}, ${X(`legBentB`)}, other);
	} else {
		bool heavy = vPaint > 11.5 || vLimb.z < 0.5;
		straight = heavy ? ${X(`jacketA`)} : vCode % 2 == 1 ? ${X(`shirtB`)} : ${X(`shirtA`)};
		bent = heavy ? ${X(`jacketBent`)} : ${X(`shirtBent`)};
		bend = smoothstep(0.004, 0.06, vLimb.y);
	}
	vec4 fold = mix(foldLayer(straight, at, along, up), foldLayer(bent, at, along, up), bend);
	// Linen creases more than knitted cotton, wool less, down hardly.
	float much = (vCode / 32) % 2 == 1 ? 0.35 : 1.0;
	much *= 0.75 + 0.5 * fract(vSeed * 3.3);
	// A skirt has flutes of its own.
	if (!arm && !leg) much *= smoothstep(0.86, 0.96, r.y + ((vCode / 2) % 2 == 1 ? 0.0 : 0.2));
	if (leg) much *= smoothstep(0.95, 0.86, r.y);
	hollow = fold.a * much;
	// Where cloth is pushed together it is steeper than its map, which is drawn on the smooth body.
	vec2 change = fold.gb * vec2(${de}, ${je}) * much * 1.35;
	foldLean = vec2(dot(change, along), dot(change, up));
	return fold.r * ${De} * much;
}
`,Wi=.03,Gi=`
${Ui}
float seam(float d, float wide) { return 1.0 - smoothstep(wide * 0.4, wide, abs(d)); }
/** Two rows of thread beside an edge, dashed where one stands near enough. */
float stitched(float d, float along, float near) {
	return near * max(seam(d, 0.0012), seam(d - 0.005, 0.0012)) * (0.45 + 0.55 * step(0.35, fract(along * 260.0)));
}
/** Something printed, seen from the front in units of its own size: lettering nobody can read,
 * bars, a big round sign. 1 is ink. */
float printed(vec2 q, float which) {
	if (max(abs(q.x), abs(q.y)) > 1.0) return 0.0;
	if (which < 0.45) {
		// Two or three words of upright strokes, each its own height.
		float line = floor((q.y + 1.0) * 1.25);
		vec2 letter = vec2((q.x + 1.0) * (5.0 + 3.0 * line), fract((q.y + 1.0) * 1.25));
		float own = cityHash(vec2(floor(letter.x), line + floor(which * 90.0)));
		float stem = step(0.18, fract(letter.x)) * step(fract(letter.x), 0.42);
		float bar = step(abs(letter.y - 0.25 - 0.5 * own), 0.1) * step(0.18, fract(letter.x)) * step(fract(letter.x), 0.85);
		return max(stem, bar) * step(0.14, letter.y) * step(letter.y, 0.88) * step(0.12, own);
	}
	float d = length(q * vec2(1.0, 0.8));
	// Three bars, each shorter than the one above it.
	if (which < 0.75) return step(abs(q.x), 0.3 + 0.25 * floor((q.y + 1.0) * 1.5)) * step(0.3, fract((q.y + 1.0) * 1.5));
	return step(d, 0.8) * (1.0 - step(abs(q.x + 0.3 * q.y), 0.12)) * (1.0 - step(abs(d - 0.55), 0.05));
}
/** A shop's sign on both broad sides of a paper bag. */
vec3 bagPrint(vec3 paper, vec3 r) {
	vec2 q = vec2(r.z, r.y - 0.5) / vec2(0.1, 0.085);
	float ink = printed(q, fract(vSeed * 71.3)) * step(0.03, abs(r.x + 0.205));
	bool pale = dot(paper, vec3(0.33)) > 0.2;
	vec3 dye = pale ? mix(vec3(0.03), vec3(0.42, 0.03, 0.05), step(0.5, fract(vSeed * 37.1))) : vec3(0.7);
	return mix(paper, dye, 0.9 * ink);
}
/** What is sewn, woven or printed: only on shirts and dresses, not under a coat. */
vec3 patterned(vec3 cloth, vec3 r, vec3 dyed) {
	float kind = fract(vSeed * 13.7);
	bool arm = sleeveHere();
	bool woman = vCode % 2 == 1, dress = (vCode / 2) % 2 == 1;
	// Nobody prints on wool; one pullover in fourteen has rings.
	if (vCode / 256 == 1 && kind > 0.07) return cloth;
	// Every second summer dress is printed; hardly any man wears flowers.
	float large = dress ? mix(0.62, 1.15, fract(vSeed * 6.7)) : 1.25;
	if (dress) kind = kind < 0.42 ? 0.2 : kind < 0.54 ? 0.05 : 0.99;
	else if (!woman && kind > 0.19 && kind < 0.27) kind = 0.3;
	// By its dye, not by the shade of a seam, or that would have dashes of the other colour.
	float white = step(0.25, dot(dyed, vec3(0.33)));
	vec3 other = mix(vec3(0.62, 0.61, 0.58), vec3(0.035, 0.045, 0.08), white);
	if (kind < 0.07) {
		// Rings: narrow dark on white, or the other way round.
		float line = fract(r.y * 46.0), blur = clamp(fwidth(r.y) * 46.0, 0.02, 0.5);
		return mix(cloth, other, smoothstep(0.62 - blur, 0.62 + blur, line) * smoothstep(1.0, 1.0 - blur, line) * 0.9);
	}
	if (kind > 0.1 && kind < 0.17) {
		// Woven straight: the upright lines do not run together at the neck, and go on over the flank.
		float flank = abs(r.x) + 0.8 * (0.1 - abs(r.z)) * smoothstep(0.09, 0.14, abs(r.x)) * smoothstep(1.4, 1.34, r.y);
		vec2 line = step(0.62, fract(vec2(arm ? r.z : flank, r.y) * 26.0));
		return cloth * (1.0 - 0.38 * line.x) * (1.0 - 0.38 * line.y);
	}
	if (kind > 0.19 && kind < 0.27) {
		// Small flowers.
		// The flanks are panels of their own, or the flowers would run out long over the hips.
		bool panel = !arm && abs(r.x) > 1.3 * abs(r.z - 0.01) + 0.03;
		vec2 q = vec2(arm ? r.x + r.z : panel ? r.z + 0.7 * sign(r.x) : r.x, r.y) * 30.0 * large;
		q.y += 0.37 * floor(q.x);
		vec2 cell = floor(q);
		vec2 at = fract(q) - 0.36 - 0.28 * vec2(cityHash(cell), cityHash(cell + 7.0));
		float turn = atan(at.y, at.x) + 6.0 * cityHash(cell + 11.0);
		float petal = (0.21 + 0.055 * sin(turn * 5.0) + 0.1 * cityHash(cell + 5.0)) * step(0.22, cityHash(cell + 17.0));
		vec3 bloom = mix(mix(other, vec3(0.42, 0.15, 0.14), cityHash(cell + 3.0)), cloth, 0.25);
		float soft_ = 0.03 + 30.0 * large * fwidth(r.y);
		cloth = mix(cloth, bloom, smoothstep(petal + soft_, petal - soft_, length(at)));
		return mix(cloth, vec3(0.5, 0.38, 0.14), 0.8 * smoothstep(0.07 + soft_, 0.07 - soft_, length(at)));
	}
	if (kind > 0.33 && kind < 0.38 && !arm && r.z < 0.0 && (vCode / 8) % 2 == 0) {
		// A print on the chest, never across buttons.
		float ink = printed(vec2(r.x, r.y - 1.29) / vec2(0.105, 0.062), fract(vSeed * 71.3));
		return mix(cloth, mix(other, vec3(0.4, 0.06, 0.05), step(0.75, fract(vSeed * 37.1))), 0.85 * ink);
	}
	return cloth;
}
/** The strip of a shirt that is buttoned up: two rows of thread, and a button every nine centimetres. */
vec3 buttoned(vec3 cloth, vec3 r, float near) {
	bool woman = vCode % 2 == 1, tucked = (vCode / 16) % 2 == 1;
	// A polo shirt has two or three buttons and ends its strip below them.
	bool polo = !tucked && fract(vSeed * 53.7) < 0.42;
	float x = r.x - (woman ? -0.002 : 0.002);
	float low = polo ? 1.29 : 0.0;
	float on = step(low, r.y) * step(r.z, 0.0) * step(r.y, 1.475);
	float strip = smoothstep(0.0175, 0.016, abs(x)) * on;
	float edge = seam(x - (woman ? -0.0165 : 0.0165), 0.0022) * on + seam(r.y - low, 0.002) * step(abs(x), 0.0165) * step(r.z, 0.0);
	standsOut += 0.0011 * strip;
	cloth *= 1.0 - 0.42 * edge - 0.13 * near * stitched(abs(x) - 0.011, r.y, near) * on;
	float every = polo ? 0.055 : 0.092;
	vec2 at = vec2(x, (fract((r.y - 1.452) / every + 0.5) - 0.5) * every);
	float d = length(at), button = smoothstep(0.0058, 0.0049, d) * on;
	vec3 horn = dot(cloth, vec3(0.33)) > 0.1 || fract(vSeed * 91.7) < 0.4 ? vec3(0.55, 0.53, 0.49) : cloth * 0.6 + 0.012;
	cloth = mix(cloth, horn * (0.72 + 0.28 * smoothstep(0.0012, 0.002, abs(d - 0.0036))), button);
	cloth *= 1.0 - 0.35 * smoothstep(0.0085, 0.0058, d) * (1.0 - button) * on;
	standsOut += 0.0016 * button;
	return cloth;
}
/** The neck of a shirt without a collar: a ribbed band along its edge, or cut to a point. */
vec3 neckOf(vec3 cloth, vec3 r, float near) {
	bool woman = vCode % 2 == 1;
	vec2 dir = normalize(vec2(r.x, r.z - 0.015));
	float ahead = max(-dir.y, 0.0);
	float dip = pow(max(1.0 - (1.0 - ahead * ahead) / 0.8, 0.0), 0.8);
	float edge = r.y - (woman ? 1.508 - 0.07 * dip : 1.518 - 0.05 * dip);
	float cut = fract(vSeed * 41.7);
	if (r.z < 0.0 && cut < (woman ? 0.45 : 0.12)) {
		float gap = (r.y - (woman ? 1.345 : 1.395)) * 0.62 - abs(r.x);
		float hem_ = seam(gap + 0.013, 0.0022);
		standsOut += 0.0014 * smoothstep(-0.016, -0.013, gap);
		cloth *= 1.0 - 0.3 * hem_ - 0.35 * seam(gap + 0.001, 0.0035);
		return mix(cloth, vUnder * 0.93, smoothstep(0.0, 0.0025, gap));
	}
	float band = smoothstep(-0.02, -0.0185, edge);
	float rib = 0.5 + 0.5 * sin(atan(r.x, -r.z) * 210.0);
	standsOut += 0.0014 * band + 0.0004 * band * rib * near;
	return cloth * (1.0 - 0.38 * seam(edge + 0.0195, 0.0028) + band * near * (0.05 - 0.12 * rib));
}
/** Knitted: ribs at the hem and columns of stitches; a hooded one has cords and a pocket for both hands. */
vec3 knitted(vec3 cloth, vec3 r, float px, float near) {
	float round = sleeveHere() ? atan(abs(r.x) - 0.19, -r.z) * 0.05 : atan(r.x, -r.z) * 0.15;
	float low = sleeveHere() ? 0.0 : smoothstep(0.925, 0.922, r.y);
	float rib = 0.5 + 0.5 * sin(round * 900.0);
	standsOut += near * low * (0.0009 * rib - 0.0014 * smoothstep(0.918, 0.923, r.y));
	cloth *= 1.0 - near * low * 0.16 * (1.0 - rib);
	cloth *= 1.0 + 0.16 * strands(vec2(round * 260.0, r.y * 420.0), px * 420.0) * (1.0 - low);
	// Melange: pale and dark fibres are spun into one thread.
	cloth *= 0.93 + 0.16 * cityNoise(vec2(round * 210.0, r.y * 90.0));
	if (sleeveHere() || r.z > 0.0 || fract(vSeed * 29.3) < 0.4) return cloth;
	vec2 q = vec2(abs(r.x), r.y - 0.94);
	float slant = 0.145 - 0.55 * max(q.y - 0.05, 0.0), in_ = step(q.x, slant) * step(q.y, 0.165) * step(0.0, q.y);
	standsOut += 0.0022 * in_;
	return cloth * (1.0 - 0.4 * near * max(seam(q.x - slant, 0.003) * step(q.y, 0.165) * step(0.0, q.y), seam(q.y - 0.165, 0.003) * step(q.x, slant)));
}
/** Where the pieces of a top are sewn together: over the shoulder and down the side. The armhole
 * needs no paint, there the sleeve really goes into the trunk. */
vec3 sewn(vec3 cloth, vec3 r, float near, bool arm) {
	float over = arm ? 0.0 : seam(r.z + 0.006, 0.0028) * step(1.41, r.y) * step(0.07, abs(r.x));
	float flank = seam(r.z - 0.012, 0.0028) * step(arm ? 2.0 : 0.13, abs(r.x)) * step(r.y, 1.36);
	float inside = arm ? seam(r.z - 0.012, 0.0028) * step(abs(r.x), 0.19) * step(r.y, 1.3) : 0.0;
	float all = max(over, max(flank, inside));
	standsOut -= near * 0.0008 * all;
	return cloth * (1.0 - near * 0.26 * all);
}
/** Hems are turned up and sewn with two rows: a step in the cloth and a dashed line. */
vec3 hemmed(vec3 cloth, float up, float along, float near) {
	standsOut += 0.0011 * smoothstep(0.024, 0.0225, up);
	return cloth * (1.0 - 0.32 * stitched(up - 0.0175, along, near) - 0.2 * near * seam(up - 0.0235, 0.002));
}
/** The cuff of a long sleeve: a double band with a slit and a button on the outside, or knitted ribs. */
vec3 cuffed(vec3 cloth, vec3 r, float near) {
	float up = r.y - 0.948, band = smoothstep(0.001, -0.001, up);
	float round = atan(abs(r.x) - 0.194, -r.z);
	if (fract(vSeed * 47.3) < 0.45) {
		float rib = 0.5 + 0.5 * sin(round * 34.0);
		standsOut += band * near * 0.0006 * rib;
		return cloth * (1.0 - near * band * 0.16 * (1.0 - rib) - 0.25 * near * seam(up, 0.0025));
	}
	vec2 at = vec2((round - 1.9) * 0.034, r.y - 0.92);
	float slit = seam(at.x + 0.011, 0.0018) * step(r.y, 1.02);
	float button = smoothstep(0.0055, 0.0046, length(at));
	standsOut += 0.0012 * band + 0.0014 * button;
	cloth *= 1.0 - 0.35 * near * max(seam(up, 0.0024), slit) - 0.16 * stitched(-up - 0.004, r.z * 1.3 + r.x, near);
	return mix(cloth, cloth * 0.55 + 0.1, button);
}
/** The front of a jacket or a coat: a zip up to the collar, or lapels that open over a shirt. */
vec3 frontPaint(vec3 cloth, vec3 r, float near) {
	int front = vCode / 64;
	bool shut = front % 4 == 0 ? fract(vSeed * 29.3) < 0.55 : front % 2 == 0;
	float low = shut ? 1.405 : 1.19, within = step(low, r.y);
	float gap = (r.y - low) * (shut ? 0.42 : 0.235) - abs(r.x);
	float line = seam(gap + 0.001, 0.006) * within;
	float edge = seam(r.x - (shut ? 0.0 : 0.014), 0.0035) * step(r.y, low);
	vec2 q = vec2(abs(r.x) - 0.115, r.y - (shut ? 1.03 : 0.99));
	if (shut) {
		// Slanting pockets with a flap of their own, and the teeth of the zip.
		float slant = seam(q.x + 0.32 * q.y, 0.0038) * step(abs(q.y), 0.075);
		float teeth = seam(r.x, 0.0042) * step(r.y, low) * (0.4 + 0.6 * step(0.5, fract(r.y * 210.0)));
		float strips = smoothstep(0.021, 0.0195, abs(r.x)) * step(r.y, low);
		standsOut += 0.0016 * strips + 0.0022 * smoothstep(-0.012, -0.0105, q.x + 0.32 * q.y) * step(abs(q.y), 0.075) * step(q.x + 0.32 * q.y, 0.0);
		cloth *= 1.0 - 0.55 * slant - 0.4 * near * seam(abs(r.x) - 0.0205, 0.003) * step(r.y, low);
		cloth = mix(cloth, vec3(fract(vSeed * 77.1) < 0.4 ? 0.3 : 0.035), near * teeth);
	} else {
		float wide = 0.026 + 0.05 * smoothstep(low, 1.38, r.y);
		float lapel = smoothstep(0.003, 0.0, -gap - wide) * step(gap, 0.0) * within * step(r.y, 1.445 + 0.25 * (abs(r.x) - 0.06));
		// The notch where collar and lapel meet.
		cloth *= 1.0 - 0.5 * seam(-gap - wide, 0.0045) * within * step(r.y, 1.445) - 0.45 * line;
		standsOut += 0.0045 * lapel;
		float flap = step(abs(q.x), 0.065) * step(abs(q.y), 0.024);
		cloth *= 1.0 - 0.5 * step(abs(q.x), 0.065) * seam(q.y - 0.024, 0.0034) - 0.32 * step(abs(q.x), 0.065) * seam(q.y + 0.024, 0.0045);
		standsOut += 0.0024 * flap;
		vec2 b = vec2(r.x + 0.004, (fract((r.y - 1.17) / 0.105 + 0.5) - 0.5) * 0.105);
		float button = smoothstep(0.0095, 0.0082, length(b)) * step(r.y, 1.19) * step(0.93, r.y);
		cloth *= 1.0 - 0.5 * edge;
		cloth = mix(cloth, cloth * 0.45 + 0.01, button);
		standsOut += 0.0022 * button - 0.0028 * edge;
	}
	return mix(cloth, vUnder * 0.95, within * smoothstep(0.0, 0.003, gap));
}
/** Down in tubes: they swell between the rows of thread, and the cloth is drawn in along them. */
vec3 quilted(vec3 cloth, vec3 r, float near) {
	float t = (r.y - 0.84) / 0.075 * 3.14159265, tube = abs(sin(t));
	float round = atan(r.x, -r.z);
	float drawn = cityNoise(vec2(round * (sleeveHere() ? 7.0 : 17.0), floor(t / 3.14159265) * 5.0 + r.y * 9.0)) - 0.5;
	standsOut += 0.0052 * pow(tube, 0.75) + near * 0.0035 * drawn * (1.0 - tube);
	skyHere *= 0.8 + 0.2 * smoothstep(0.0, 0.5, tube);
	return cloth * (1.0 - 0.15 * smoothstep(0.14, 0.0, tube));
}
/** The zip of a down jacket under its strip of cloth, slanting pockets, and a smooth band at hem and neck. */
vec3 downFront(vec3 cloth, vec3 r, float near) {
	float ahead = step(r.z, 0.0), strip = smoothstep(0.017, 0.015, abs(r.x)) * ahead;
	float teeth = seam(r.x, 0.0042) * ahead * (0.4 + 0.6 * step(0.5, fract(r.y * 210.0)));
	vec2 q = vec2(abs(r.x) - 0.115, r.y - 1.0);
	float slant = seam(q.x + 0.32 * q.y, 0.004) * step(abs(q.y), 0.07) * ahead;
	standsOut += 0.002 * strip;
	cloth *= 1.0 - near * (0.4 * seam(abs(r.x) - 0.0165, 0.003) * ahead + 0.5 * slant);
	return mix(cloth, vec3(fract(vSeed * 77.1) < 0.3 ? 0.3 : 0.035), near * teeth);
}
vec3 topPaint(vec3 cloth, vec3 r, float px, bool open) {
	bool arm = sleeveHere(), quilt = (vCode / 32) % 2 == 1;
	bool gown = (vCode / 2) % 2 == 1, woman = vCode % 2 == 1;
	float near = 1.0 - smoothstep(0.004, 0.012, px);
	vec3 dyed = cloth;
	cloth = quilt ? quilted(cloth, r, near) : sewn(cloth, r, near, arm);
	if (vLimb.z > 0.5) {
		cloth = patterned(cloth, r, dyed);
		if (arm) {
			bool short_ = (vCode / 8) % 2 == 1;
			cloth = short_ ? hemmed(cloth, r.y - (woman ? 1.29 : 1.235), r.z + r.x, near) : cuffed(cloth, r, near);
			if (vCode / 256 == 1) cloth = knitted(cloth, r, px, near);
		} else {
			bool collar_ = (vCode / 8) % 2 == 1;
			if (collar_) cloth = buttoned(cloth, r, near);
			else if (r.y > 1.3) cloth = neckOf(cloth, r, near);
			if (vCode / 256 == 1) cloth = knitted(cloth, r, px, near);
			else if (!gown && (vCode / 16) % 2 == 0)
				cloth = hemmed(cloth, r.y - (collar_ ? (woman ? 0.86 : 0.85) : woman ? 0.87 : 0.86), r.x + r.z, near);
			// One in three shirts has a pocket on the heart.
			if (collar_ && !woman && fract(vSeed * 61.3) < 0.4 && r.z < 0.0) {
				vec2 q = abs(vec2(r.x + 0.07, r.y - 1.29)) - vec2(0.045, 0.05);
				float d = max(q.x, q.y);
				standsOut += 0.0009 * step(d, 0.0);
				cloth *= 1.0 - 0.3 * near * max(seam(d, 0.0022), 0.6 * stitched(-d - 0.002, r.x + r.y, near));
			}
		}
	}
	if (open && r.z < 0.0) cloth = frontPaint(cloth, r, near);
	if (quilt && !arm) cloth = downFront(cloth, r, near);
	// Knitted cuffs and hems of a jacket that is zipped up; buttons on the cuff of others.
	if (vLimb.z < 0.5 && arm && !quilt) {
		float cuff = seam(r.y - 0.945, 0.003);
		cloth *= 1.0 - 0.35 * near * cuff;
	}
	return cloth;
}
vec3 legPaint(vec3 cloth, vec3 r, float px) {
	float near = 1.0 - smoothstep(0.004, 0.012, px);
	float x = abs(r.x);
	bool denim = cloth.b > cloth.r * 1.35, thigh = r.y > 0.5;
	vec2 off = vec2(x - 0.09, r.z - 0.004);
	float side = seam(off.y, 0.003) * step(0.02, off.x), inner = seam(off.y, 0.003) * step(off.x, -0.02);
	float front = step(r.z, -0.01);
	float fly = max(seam(x, 0.0025), seam(r.x - 0.03 + 0.12 * max(0.9 - r.y, 0.0), 0.002) * step(0.865, r.y)) * step(0.82, r.y) * front;
	float hip = seam(r.y - 1.0 + 0.62 * (x - 0.085), 0.0034) * front * step(0.075, x) * step(0.93, r.y);
	vec2 q = abs(vec2(x - 0.078, r.y - 0.905)) - vec2(0.056, 0.06 - 0.018 * step(0.0, 0.905 - r.y) * (1.0 - abs(x - 0.078) / 0.056));
	float back = seam(max(q.x, q.y), 0.0026) * step(0.03, r.z);
	float yoke = seam(r.y - 0.985 + 0.16 * (0.1 - x), 0.0026) * step(0.03, r.z) * step(0.8, r.y);
	float band = step(0.985, r.y);
	cloth *= 1.0 - near * (0.4 * side + 0.32 * inner + 0.4 * fly + 0.45 * hip + 0.34 * back + (denim ? 0.3 * yoke : 0.0));
	standsOut += near * 0.0012 * (step(max(q.x, q.y), 0.0) * step(0.03, r.z) + band - side - inner - hip);
	if (denim) {
		float twill = strands(vec2((r.x + r.y) * 700.0, (r.y - r.x + r.z) * 120.0), px * 700.0);
		float slub = strands(vec2(atan(off.x, -off.y) * 90.0, r.y * 9.0), px * 900.0);
		// Rubbed pale on the thigh and the knee, and in whiskers that run from the hip.
		float worn = smoothstep(0.075, 0.0, abs(off.x)) * front * smoothstep(0.38, 0.52, r.y) * smoothstep(0.9, 0.72, r.y);
		float rays = smoothstep(0.55, 0.9, cityNoise(vec2((r.y + 0.55 * x) * 62.0, 3.0 + vSeed * 9.0))) * front * smoothstep(0.78, 0.84, r.y) * smoothstep(0.93, 0.88, r.y);
		float fade = fract(vSeed * 23.1);
		cloth *= 1.0 + 0.3 * twill + 0.16 * slub;
		cloth = mix(cloth, cloth * 1.4 + 0.02, (0.25 + 0.65 * fade) * worn + 0.35 * fade * rays);
		// Yellow thread beside every seam.
		float thread = max(max(stitched(off.y - 0.004, r.y, near) * step(0.02, off.x), stitched(-max(q.x, q.y) - 0.002, r.x + r.y, near) * step(0.03, r.z)),
			max(stitched(r.x - 0.026 + 0.12 * max(0.9 - r.y, 0.0), r.y, near) * step(0.865, r.y) * front, stitched(r.y - 0.991, x, near)));
		cloth = mix(cloth, vec3(0.34, 0.2, 0.075), 0.6 * thread);
	} else if (thigh || fract(vSeed * 9.1) > 0.55) {
		// Pressed trousers have a crease down the front, and one behind.
		float crease = smoothstep(0.016, 0.0, abs(off.x)) * step(0.03, abs(off.y)) * smoothstep(0.84, 0.76, r.y) * step(0.7, fract(vSeed * 9.1));
		standsOut += 0.0012 * crease;
	}
	// A belt through its loops, where the shirt is worn inside; under every other shirt nobody sees it.
	if (r.y > 0.985 && fract(vSeed * 19.9) < 0.75) {
		float loop = step(0.42, abs(fract(atan(r.x, -r.z) * 1.12) - 0.5));
		float buckle = step(abs(r.x), 0.021) * step(r.z, 0.0) * step(0.012, max(abs(r.x), abs(r.y - 1.0) * 1.3));
		vec3 hide = fract(vSeed * 5.3) < 0.55 ? vec3(0.022) : vec3(0.075, 0.035, 0.018);
		cloth = mix(mix(hide, cloth, loop), vec3(0.42), buckle);
		clothy = 0.0;
		gloss = mix(0.55, 0.3, buckle);
	}
	return cloth;
}
/** Trainers with a thick pale sole, plain leather shoes, or boots of suede. */
vec3 shoePaint(vec3 shoe, vec3 r) {
	float light = dot(shoe, vec3(0.33)), kind = fract(vSeed * 17.3);
	bool sport = light > 0.12 || kind > 0.4;
	float x = abs(r.x) - 0.092 + r.z * 0.08, wide = abs(x);
	vec3 c = shoe * (0.9 + 0.2 * cityNoise(r.xz * 90.0));
	float tongue = smoothstep(0.017, 0.015, wide) * step(-0.1, r.z) * step(r.z, -0.015) * step(0.05, r.y);
	float laces = tongue * step(0.42, fract(r.z * 95.0 + 1.2 * wide * 60.0));
	float toe = smoothstep(0.004, 0.0, abs(length(vec2(x, r.z + 0.09)) - 0.042)) * step(r.z, -0.09);
	float panel = seam(r.y - 0.062 - 0.3 * (r.z + 0.02), 0.003) * step(0.022, wide) * step(-0.09, r.z);
	c *= 1.0 - 0.4 * tongue * (1.0 - laces) - 0.35 * toe - 0.3 * panel;
	standsOut += 0.0016 * laces;
	c = mix(c, sport ? mix(vec3(0.6), c, step(0.7, fract(vSeed * 3.7))) : c * 0.7, 0.85 * laces);
	if (sport && kind > 0.72) {
		// A stripe or a hook on the side, as every maker has one.
		float mark = seam(r.y - 0.055 + 0.7 * (r.z + 0.02), 0.011) * step(0.03, wide) * step(abs(r.z + 0.03), 0.032);
		c = mix(c, light > 0.12 ? vec3(0.03, 0.035, 0.05) : vec3(0.6), mark);
	}
	float high = sport ? 0.031 : 0.02;
	float sole = smoothstep(high, high - 0.002, r.y);
	c = mix(c, sport && kind < 0.93 ? vec3(0.52, 0.51, 0.48) : vec3(0.02), sole);
	c = mix(c, c * 0.35, seam(r.y - high, 0.0025));
	gloss = sport ? 0.85 : kind < 0.2 ? 0.38 : 0.7;
	// Dust of the street gets on whatever touches it.
	c = mix(c, vec3(0.16, 0.15, 0.135), 0.35 * smoothstep(0.02, 0.0, r.y));
	skyHere *= mix(1.0, 0.45, smoothstep(0.03, 0.0, r.y));
	return c;
}
/** A skirt: a hem, a waistband and one seam at the side. */
vec3 skirtPaint(vec3 cloth, vec3 r, float px) {
	float near = 1.0 - smoothstep(0.004, 0.012, px);
	float side = seam(r.z - 0.006, 0.003) * step(0.05, abs(r.x));
	standsOut += near * 0.001 * (step(0.985, r.y) - side);
	return hemmed(cloth * (1.0 - 0.3 * near * side), r.y - 0.56, r.x + r.z, near);
}
vec3 clothPaint(vec3 cloth, vec3 r, float px) {
	bool trousers = vPaint > 2.5 && vPaint < 3.9, heavy = vPaint > 11.5 || vLimb.z < 0.5;
	clothy = 1.0;
	gloss = 0.96;
	if (trousers && vCode == ${ae.tights}) {
		// Tights are thin where they are stretched: at the knee and the calf skin shines through.
		float thin = 0.5 + 0.5 * cityNoise(r.yx * 30.0 + r.z * 20.0);
		return (cloth * 0.95 + ${Wi}) * (0.94 + 0.12 * thin + 0.1 * strands(r.xy * vec2(900.0, 300.0), px * 900.0));
	}
	float hollow, fold = foldsAt(r, hollow);
	// What it is made of: knitted, woven of thick wool with a nap, twilled, or fine cotton.
	bool knit = !trousers && vCode / 256 == 1, wool = !trousers && (vCode / 64) % 8 == 1;
	float round_ = atan(r.x, -r.z) * 0.14 + r.x * 0.3;
	float weave = strands(r.xy * 480.0 + r.z * 390.0, px * 480.0);
	float worn = cityNoise(r.xy * 8.0 + r.z * 6.0 + vSeed * 7.0) - 0.5;
	// Between the folds cloth is never flat: small dents a finger wide, soft and shallow.
	float dents = cityNoise(vec2(r.x + r.z, r.y * 1.3 - r.z) * 62.0 + vSeed * 11.0)
		+ 0.6 * cityNoise(vec2(r.y - r.x, r.z + r.y) * 97.0 + 5.0);
	float fine = 1.0 - smoothstep(0.003, 0.009, px);
	standsOut = fine * dents * mix(0.00008, 0.00028, fract(vSeed * 3.3)) + weave * 0.00018;
	// No dye is so black that a lit fold does not show: black cotton still sends back a thirtieth.
	cloth = cloth * 0.95 + (vPaint > 11.5 ? 0.034 : ${Wi});
	cloth = !trousers ? topPaint(cloth, r, px, vPaint > 11.5)
		: vCode > 3 ? skirtPaint(cloth, r, px) : legPaint(cloth, r, px);
	if (wool || knit) {
		// Hairs of wool lie in all directions and catch the light one by one.
		float nap = cityNoise(vec2(round_ * 700.0, r.y * 260.0)) + cityNoise(vec2(round_ * 240.0 + r.y * 300.0, r.y * 620.0)) - 1.0;
		float near_ = 1.0 - smoothstep(0.0007, 0.0022, px);
		cloth *= 1.0 + near_ * nap * (wool ? 0.34 : 0.22);
		standsOut += near_ * nap * 0.00022;
	}
	float light_ = 1.0 + 0.12 * weave + 0.05 * worn;
	// Valleys see less sky than ridges, and dye rubs off where cloth stands out.
	skyHere *= 1.0 - 0.26 * smoothstep(0.0, -1.0, hollow) + 0.08 * smoothstep(0.0, 0.8, hollow);
	return cloth * light_ * (1.0 + 0.09 * clamp(hollow, -1.0, 1.0) * (heavy ? 0.7 : 1.0));
}
`,Ki=e=>e.toFixed(5),qi=`
/** The rim of a lid: skin outside, a pink wet line where it lies on the ball, red flesh to the nose. */
vec3 rimPaint(vec3 skin, vec3 r) {
	bool upper = (vCode / ${d.lid}) % 2 == 1;
	float in_ = 1.0 - vShade, x = abs(r.x) - ${Ki(_[0])};
	float corner = smoothstep(-0.0062, -0.0088, x);
	vec3 pink = mix(skin * vec3(0.95, 0.66, 0.6), vec3(0.36, 0.17, 0.14), 0.45);
	vec3 c = mix(skin * vec3(0.92, 0.74, 0.7), pink, smoothstep(0.1, 0.55, in_));
	c = mix(c, vec3(0.34, 0.12, 0.1), corner * smoothstep(0.2, 0.7, in_));
	// To the temple the white goes on behind the lids, in their shade.
	c = mix(c, vec3(0.3, 0.2, 0.17), smoothstep(0.0075, 0.0105, x) * smoothstep(0.15, 0.6, in_));
	// Under the upper lid lies its shade, along the lower one a line of water that shines.
	c *= upper ? mix(0.62, 0.3, in_) : mix(0.86, 0.5, smoothstep(0.2, 1.0, in_));
	gloss = mix(0.6, 0.34, smoothstep(0.35, 0.8, in_));
	skyHere = upper ? 0.5 : 0.7;
	fleshy = 1.0;
	return c;
}
/** Single lashes near by, a soft dark line further off; they end in points of unequal length. */
vec3 lashPaint(vec3 r, vec3 hair, bool man, float px) {
	bool upper = (vCode / ${d.lid}) % 2 == 1;
	float along = 1.0 - vShade, x = abs(r.x) - ${Ki(_[0])};
	float many = upper ? 1150.0 : 760.0;
	// They leave the lid in tufts of two or three, a little crosswise.
	float at = x * many + along * (2.2 * (cityHash(vec2(floor(x * many / 2.5), 3.0)) - 0.5)) + 40.0;
	float own = cityHash(vec2(floor(at), 7.0)), single = abs(fract(at) - 0.5) * 2.0;
	float long_ = (upper ? 0.45 : 0.4) + 0.55 * own;
	// None is thicker than a tenth of a millimetre; where they are rooted they make one dark line.
	float left = max(1.0 - along / long_, 0.0), thick = (upper ? 0.3 : 0.2) * left, blur = clamp(px * many * 0.9, 0.12, 0.9);
	float hairs = smoothstep(thick + blur, thick - blur, single) * step(along, long_);
	float soft_ = (upper ? 0.42 : 0.16) * smoothstep(0.85, 0.0, along);
	float root = upper ? smoothstep(0.2, 0.05, along) * smoothstep(-0.013, -0.002, x) : 0.0;
	covered = max(mix(soft_, hairs, 1.0 - smoothstep(0.0002, 0.0006, px)), root) * (man ? 0.7 : 0.9);
	if (covered < 0.06) discard;
	fleshy = 0.0;
	gloss = 0.7;
	return mix(vec3(0.02, 0.014, 0.012), hair * 0.5, man ? 0.6 : 0.35);
}
/** Behind the lips: gums and tongue in the dark, and teeth with a line between each and the next. */
vec3 mouthPaint(vec3 r) {
	fleshy = 0.0;
	if (vLock.x > 0.5) {
		float x = abs(r.x), gap = 1.0;
		gap = min(gap, min(min(abs(x), abs(x - 0.0078)), min(abs(x - 0.0136), abs(x - 0.0198))) / 0.0006);
		gloss = 0.22;
		skyHere = vShade;
		return vec3(0.5, 0.43, 0.34) * (0.55 + 0.45 * smoothstep(0.0, 1.0, gap));
	}
	gloss = 0.45;
	skyHere = vShade * vShade;
	return mix(vec3(0.02, 0.006, 0.005), vec3(0.3, 0.1, 0.085), vShade);
}
/** An eyeball: white that is not white, iris, pupil, and the shade of the lid that hangs over it. */
vec3 ballPaint(vec3 r) {
	// Eyes rest on a thing for a second or two and jump to the next.
	float beat = floor(uTime / 1.7 + vSeed * 40.0);
	vec2 look = vec2(0.002, 0.0008) * (vec2(cityHash(vec2(beat, vSeed)), cityHash(vec2(vSeed, beat))) - 0.5);
	float side = r.x > 0.0 ? 1.0 : -1.0;
	vec2 at = vec2(r.x - ${Ki(_[0])} * side, r.y - ${Ki(_[1])} + 0.0013) - look;
	// Both look at one thing a few metres off, so they turn in a little.
	at.x += 0.0003 * side;
	float d = length(at), kind = fract(vSeed * 3.77), turn = atan(at.y, at.x);
	// Under the paint of an eye lies the skin: fair people have light eyes, dark ones hardly ever.
	vec3 iris = kind < 0.42 || vUnder.g < 0.24 ? vec3(0.075, 0.036, 0.016) : kind < 0.76 ? vec3(0.12, 0.18, 0.225)
		: kind < 0.9 ? vec3(0.115, 0.115, 0.055) : vec3(0.16, 0.17, 0.165);
	float rays = 0.7 + 0.6 * cityNoise(vec2(turn * 13.0 + 50.0, d * 300.0 + vSeed * 9.0));
	iris *= rays * mix(1.25, 0.9, smoothstep(0.002, 0.0045, d));
	// Round the pupil light eyes are a little brown.
	iris = mix(iris, vec3(0.13, 0.075, 0.03), 0.4 * smoothstep(0.0032, 0.0021, d) * step(0.42, kind));
	float rim = smoothstep(0.0058, 0.0125, abs(at.x));
	vec3 c = mix(vec3(0.47, 0.425, 0.395), vec3(0.4, 0.25, 0.21), rim) * (1.0 - 0.2 * rim);
	c = mix(c, iris, smoothstep(0.0056, 0.0050, d));
	c *= 1.0 - 0.6 * smoothstep(0.0041, 0.0052, d) * smoothstep(0.0061, 0.0053, d);
	c = mix(c, vec3(0.004), smoothstep(0.0021, 0.0017, d));
	// The sky in it: one soft light, high on the side it comes from.
	vec2 lit_ = (at - vec2(-0.0014, 0.0017)) / vec2(0.0010, 0.0008);
	c += 0.55 * exp(-dot(lit_, lit_) * 1.6);
	gloss = 0.07;
	float under = vLock.x * ${Ki(oe)}, over_ = vLock.y * ${Ki(oe)};
	return c * mix(0.26, 1.0, smoothstep(-0.0005, 0.0042, under)) * mix(0.7, 1.0, smoothstep(0.0, 0.0014, over_));
}
/**
 * Hairs of the brow, everybody's own: thick or thin, flat or bowed, near the nose or far from it.
 * They stand up at its root, lean outwards in the middle and lie along it at the tail. Near by each
 * of them is drawn, from its root to its point; a few steps off they are one soft shape.
 */
float ownBrow(vec3 r, float dot_, bool man, bool old, bool child) {
	vec4 own = fract(vSeed * vec4(23.7, 61.3, 37.1, 87.9)) - 0.5;
	float x = abs(r.x), from = 0.0118 + 0.0045 * own.x, to = 0.0525 + 0.005 * own.w;
	if (x > to + 0.004 || x < from - 0.004 || abs(r.y - 1.671) > 0.018) return 0.0;
	// Up to the bow, two thirds of the way out, then down to the temple.
	float peak = 0.64 + 0.16 * own.z, bow = (man ? 0.0032 : 0.0042) + 0.004 * own.y, falls = 0.0046 + 0.004 * own.x;
	float level = 1.6685 + (man ? 0.0 : 0.0014) + 0.0022 * own.w + 0.0006 * sign(r.x) * own.z;
	float broad = (man ? 0.0040 : 0.0033) * (1.0 + 0.7 * own.z + (old && man ? 0.25 : 0.0)) * (child ? 0.8 : 1.0);
	float full = (0.92 + 0.3 * own.y) * (child ? 0.65 : 1.0) * (man ? 1.0 : 0.86);
	#define BROW_AT(t) (level + ((t) < peak ? bow * sin(1.5708 * (t) / peak) : bow - falls * pow(((t) - peak) / (1.0 - peak), 1.5)))
	#define BROW_WIDE(t) (broad * (0.6 + 0.4 * smoothstep(0.0, 0.2, t)) * (1.0 - 0.72 * smoothstep(0.45, 1.0, t)))
	float t = clamp((x - from) / (to - from), 0.0, 1.0), wide = BROW_WIDE(t);
	float off = (r.y - BROW_AT(t)) / max(wide, 0.3 * dot_);
	float ends = smoothstep(-0.02, 0.16, (x - from) / (to - from)) * smoothstep(1.03, 0.84, (x - from) / (to - from));
	// Its edges are uneven, and near the nose skin shows between the first hairs.
	float loose = strands(vec2(x * 330.0 - (r.y - level) * 260.0, r.y * 170.0 + own.y * 40.0), dot_ * 330.0) + 0.5 * strands(vec2(x * 900.0 - (r.y - level) * 500.0, r.y * 260.0), dot_ * 900.0);
	float shape = clamp(1.0 - smoothstep(0.25, 1.35, abs(off + 0.25 * own.x) + 0.5 * loose) + 0.22 * loose, 0.0, 1.0)
		* ends * full * min(1.0, wide / (0.3 * dot_ + 1e-5)) * mix(0.72, 1.0, smoothstep(0.0, 0.3, t));
	float fine = 1.0 - smoothstep(0.00028, 0.0006, dot_);
	if (fine <= 0.0) return 0.85 * shape;
	const float STEP = 0.00036;
	float hairs = 0.0, cell = floor((x - from) / STEP);
	for (int k = -20; k < 4; k++) {
		float i = cell + float(k), a = cityHash(vec2(i, vSeed * 91.0 + sign(r.x))), b = cityHash(vec2(i + 0.5, vSeed * 57.0 - sign(r.x)));
		vec2 root = vec2(from + (i + a) * STEP, 0.0);
		float s = (root.x - from) / (to - from);
		if (s < -0.04 || s > 0.97) continue;
		root.y = BROW_AT(max(s, 0.0)) + BROW_WIDE(max(s, 0.0)) * (1.55 * b - 0.95);
		// Those that grow above the middle lean down over those from below.
		float lean = mix(1.32, 0.42, smoothstep(0.0, 0.35, s)) - 0.62 * smoothstep(0.45, 1.0, s) - (b > 0.62 ? 0.75 * smoothstep(0.1, 0.35, s) : 0.0) + 0.3 * (a - 0.5);
		float long_ = 0.0064 * (0.7 + 0.5 * a) * (child ? 0.8 : 1.0);
		vec2 way = vec2(cos(lean), sin(lean)), d = vec2(x, r.y) - root;
		float u = dot(d, way) / long_;
		if (u < 0.0 || u > 1.0) continue;
		float side = abs(dot(d, vec2(-way.y, way.x)) + 0.16 * long_ * u * u);
		float thick = 0.00011 * (1.0 - 0.75 * u);
		hairs += min(thick / (0.5 * dot_ + 1e-6), 1.0) * smoothstep(thick + 0.6 * dot_, max(thick - 0.4 * dot_, 0.0), side);
	}
	return mix(0.85 * shape, clamp(0.5 * shape + 0.42 * full * hairs, 0.0, 1.0), fine);
}
`,Z=e=>`(vCode / ${e}) % 2 == 1`,Q=e=>e.toFixed(5),Ji=`
/** Mouth open, lids down, cheeks red, a smile, each 0 to 1. Places where people are merry swap this. */
vec4 moodOf() { return vec4(0.0); }
/**
 * A painted line: never thinner than the picture can show, or lids and mouths drop out between the
 * pixels a few metres off and leave a mask. Wider than it is, it is fainter.
 */
float stroke(float off, float thick, float dot_) {
	float wide = max(thick, 0.55 * dot_);
	float edge = 0.4 * dot_ + 0.0003;
	return (1.0 - smoothstep(wide - edge, wide + edge, abs(off))) * pow(thick / wide, 0.6);
}
/** Height of the edge of a lid over a place across the eye, as in models/grow/face.ts. */
float lidLine(float t, bool up) {
	float s = clamp(t, 0.001, 0.999);
	return ${Q(_[1]-.0017)} + 0.0024 * t + (up ? 0.0051 * pow(sin(3.14159 * pow(s, 0.86)), 0.72)
		: -0.0044 * pow(sin(3.14159 * pow(s, 1.22)), 0.82));
}
/** Where a beard grows: jaw, chin and upper lip. */
float beardAt(vec2 side, float z) {
	float jaw = smoothstep(0.007, -0.017, side.y - 1.589 - 0.62 * max(side.x - 0.018, 0.0))
		* smoothstep(-0.008, 0.03, side.y - 1.522 - 0.55 * max(side.x - 0.02, 0.0))
		* smoothstep(0.006, -0.012, z + 0.25 * (side.y - 1.6));
	float arch = 1.6125 - 0.3 * side.x;
	float lip = 0.9 * smoothstep(arch + 0.0015, arch - 0.004, side.y) * smoothstep(1.59, 1.597, side.y)
		* smoothstep(0.04, 0.026, side.x) * mix(0.72, 1.0, smoothstep(0.0, 0.004, side.x));
	return max(jaw, lip);
}
/** Eyes a few steps off: a grey almond, a dark disc in it, a line above. */
vec3 paintedEye(vec3 c, vec2 side, float t, float dot_, bool man) {
	float low = lidLine(t, false), up = mix(lidLine(t, true), low, 0.85 * moodOf().y);
	float across = smoothstep(-0.02, 0.05, t) * smoothstep(1.02, 0.95, t);
	float soft_ = 0.0004 + 0.3 * dot_;
	float open = across * smoothstep(-soft_, soft_, min(up - side.y, side.y - low));
	float disc = 1.0 - smoothstep(0.0058 - soft_, 0.0058 + soft_, length(side - vec2(${Q(_[0])}, 1.6523)));
	vec3 ball = mix(vec3(0.3, 0.26, 0.24), vec3(0.028, 0.022, 0.02), disc);
	ball *= 1.0 - 0.55 * smoothstep(0.004, 0.0, up - side.y);
	c = mix(c, ball, 0.92 * open);
	float line = stroke(side.y - up - 0.0004, man ? 0.0009 : 0.0014, dot_) * smoothstep(-0.05, 0.08, t) * smoothstep(1.08, 0.98, t);
	c = mix(c, vec3(0.035, 0.024, 0.02), (man ? 0.62 : 0.8) * line);
	return c * (1.0 - 0.16 * stroke(side.y - low + 0.0008, 0.0009, dot_) * across);
}
/** The rim of a lid is pink for a millimetre; behind it, beside the ball, lie the white and the red
 * flesh of the inner corner. */
vec3 lidEdge(vec3 skin, vec3 r) {
	vec3 c = vec3(abs(r.x) - ${Q(_[0])}, r.y - ${Q(_[1])}, r.z - ${Q(_[2])});
	bool upper = ${Z(d.lid)};
	float in_ = clamp(upper ? (0.45 - vShade) / 0.2 : (0.95 - vShade) / 0.25, 0.0, 0.98);
	vec3 rim = mix(skin, vec3(0.5, 0.24, 0.2), 0.45) * 0.8;
	vec3 white = mix(vec3(0.34, 0.255, 0.225), vec3(0.32, 0.15, 0.125), smoothstep(-0.0095, -0.0125, c.x));
	// Along the ball it is the lid's wet edge, beside the ball the white goes on behind it.
	float deep = smoothstep(0.0075, 0.0105, abs(c.x)) * smoothstep(0.08, 0.3, in_);
	gloss = 0.6;
	// In the corners it goes on from the ball in one light: dark under the upper lid, paler below.
	float t = (abs(r.x) - 0.0168) / 0.0294;
	float under = lidLine(t, true) - r.y, over_ = r.y - lidLine(t, false);
	white *= 0.62 + 0.38 * smoothstep(0.0, 0.55, under / max(under + over_, 0.0006));
	skyHere = max(skyHere, 0.82);
	rim = mix(rim, vec3(0.2, 0.095, 0.08), smoothstep(0.4, 0.5, abs(t - 0.5)));
	return mix(rim, white, deep);
}
/** Hairs of the brow: short strokes that stand up at the nose and lie down to the tail. */
float browAt(vec3 r, float dot_, bool man) {
	float own = fract(vSeed * 23.7) - 0.5, high = fract(vSeed * 61.3) - 0.5;
	float x = abs(r.x), t = clamp((x - 0.0115) / 0.0405, 0.0, 1.0);
	float middle = 1.6728 + 0.0012 * own + 0.0008 * sign(r.x) * high + (man ? 0.0 : 0.0016)
		+ (0.0052 + 0.0034 * own) * sin(3.14159 * (0.12 + 0.62 * t)) - 0.0042 * t * t;
	float wide = (man ? 0.0043 : 0.0029) * (1.0 + 0.55 * high) * (1.0 - 0.72 * t * t) * (0.55 + 0.45 * smoothstep(0.0, 0.2, t));
	float ends = smoothstep(0.009, 0.0165, x) * smoothstep(0.055, 0.046, x);
	float lean = mix(1.9, -0.25, smoothstep(0.0, 0.7, t));
	vec2 at = vec2(x - (r.y - middle) / max(abs(lean) + 0.35, 0.5) * sign(lean + 0.01) * 0.6, r.y);
	float hairs = 0.55 * cityNoise(vec2(at.x * 1500.0, at.y * 210.0 + x * 180.0 * lean)) + 0.45 * cityNoise(vec2(at.x * 3100.0, at.y * 330.0));
	hairs = mix(hairs, 0.5, smoothstep(0.0007, 0.002, dot_));
	float off = abs(r.y - middle) / max(wide, 0.3 * dot_);
	return clamp((1.0 - off * off * 0.8) * ends * (0.62 + 0.75 * hairs), 0.0, 1.0) * min(1.0, wide / (0.3 * dot_ + 1e-5));
}
/** Lips: where they are, 0 to 1, and in \`line\` the shadow they meet in. */
float lipsAt(vec3 r, float dot_, bool man, out float line, out float high) {
	float x = abs(r.x), t = min(x / 0.0262, 1.3);
	float near = 0.14 + 0.86 * max(1.0 - pow(t, 2.6), 0.0);
	float smile = (0.0019 * fract(vSeed * 17.3) - 0.0002 + 0.0022 * moodOf().w) * smoothstep(0.5, 1.0, t) - 0.0006 * smoothstep(0.1, 0.5, t) * (1.0 - smoothstep(0.5, 1.0, t));
	high = (r.y - ${Q(C)} - smile) / near;
	float bow = (man ? 0.0076 : 0.0086) - 0.0014 * smoothstep(0.0045, 0.0, x);
	float under = man ? 0.0082 : 0.0092;
	float edge = 0.0007 + 0.35 * dot_;
	line = stroke(high * near, 0.0007 + 0.0005 * smoothstep(0.75, 1.0, t), dot_) * smoothstep(1.12 + 8.0 * dot_, 0.98, t);
	return smoothstep(-edge, edge, min(bow - high, high + under)) * smoothstep(1.02, 0.93, t);
}
/** Between lips that part the skin is drawn out long: there it is dark, with the upper teeth in it. */
vec3 openMouth(vec3 c, vec3 r, float drawn) {
	float gap = smoothstep(1.9, 3.2, drawn) * smoothstep(0.027, 0.023, abs(r.x)) * smoothstep(0.004, 0.002, abs(r.y - ${Q(C-.001)}));
	if (gap <= 0.0) return c;
	float deep = (${Q(C)} - r.y) / 0.002;
	float teeth = smoothstep(0.42, 0.3, deep) * smoothstep(0.019, 0.014, abs(r.x));
	fleshy *= 1.0 - gap;
	gloss = mix(gloss, 0.35, gap);
	return mix(c, mix(vec3(0.028, 0.008, 0.007), vec3(0.42, 0.37, 0.31), teeth), gap);
}
/** No two places of a face have the same colour: the brow is yellower, chin and hollows cooler, cheeks,
 * nose and eyelids full of blood; a man's jaw is a little grey, however well he shaved. */
vec3 zoned(vec3 c, vec2 side, float front, bool man, bool old) {
	float brow = smoothstep(1.668, 1.69, side.y), chin = inOval(side, vec2(0.0, 1.553), vec2(0.03, 0.016));
	c *= mix(vec3(1.0), vec3(1.01, 1.0, 0.92), 0.8 * brow * front);
	c *= mix(vec3(1.0), vec3(0.94, 0.985, 1.0), front * max(chin, 0.6 * inOval(side, vec2(0.03, 1.594), vec2(0.014, 0.018))));
	c *= mix(vec3(1.0), vec3(0.96, 0.99, 1.03), inOval(side, vec2(0.062, 1.665), vec2(0.018, 0.024)));
	// White hair throws no shadow through the skin.
	if (man) c *= mix(vec3(1.0), vec3(0.9, 0.95, 0.98), 0.7 * beardAt(side, vRest.z) * smoothstep(0.3, 0.08, vUnder.g));
	return old ? mix(c, vec3(dot(c, vec3(0.33))) * vec3(1.08, 0.99, 0.9), 0.12) : c;
}
vec3 aged(vec3 c, vec3 r, vec2 side, float front, float near) {
	// Crow's feet, lines under the eyes, and skin that has spots.
	vec2 foot = side - vec2(0.05, 1.6525);
	float fan = abs(fract(atan(foot.y, foot.x) * 2.6 + 0.5) - 0.5) * smoothstep(0.004, 0.008, foot.x) * step(length(foot), 0.018);
	float line = 0.24 * smoothstep(0.1, 0.0, fan) * smoothstep(0.018, 0.008, length(foot)) * smoothstep(0.003, 0.008, foot.x) * smoothstep(-0.01, -0.03, r.z);
	standsOut -= 0.0004 * line * near;
	// Three lines across the forehead, never quite straight, and the fold from nose to mouth.
	float high = r.y - 0.0035 * (cityNoise(vec2(side.x * 60.0 + vSeed * 30.0, 1.0)) - 0.5) - 0.0012 * cos(side.x * 90.0);
	float row = abs(fract((high - 1.6865) / 0.0092) - 0.5) * 0.0092;
	float brow = smoothstep(0.0013, 0.0002, row) * smoothstep(1.683, 1.688, high) * smoothstep(1.7165, 1.711, high) * smoothstep(0.036, 0.02, side.x);
	vec2 from = side - vec2(0.0185, 1.6165), along = vec2(0.0125, -0.031);
	float t = clamp(dot(from, along) / dot(along, along), 0.0, 1.0);
	float fold = smoothstep(0.0026, 0.0004, length(from - along * t - vec2(0.003, 0.0) * sin(t * 3.14159))) * smoothstep(1.0, 0.6, t);
	// A measured old face has its folds as form; these only break up here and there.
	if (${Z(d.measured)}) {
		brow *= 0.75 * smoothstep(0.25, 0.75, flesh3(vec3(r.x * 85.0, row, floor((high - 1.6865) / 0.0092) * 7.0 + vSeed * 40.0)));
		fold *= 0.4;
		standsOut -= 0.0003 * brow * near;
	}
	line = max(line, front * max(0.13 * brow, 0.2 * fold));
	float spots = smoothstep(0.76, 0.9, flesh3(r * 190.0 + vSeed * 50.0));
	// Old skin is thinner: finer creases, and more of the blood shows.
	standsOut += near * 0.0002 * (flesh3(r * vec3(260.0, 420.0, 260.0)) - 0.5);
	return c * (1.0 - line * near) * mix(vec3(1.0), vec3(0.88, 0.8, 0.72), 0.45 * spots);
}
vec3 bearded(vec3 c, vec3 r, vec2 side, vec3 hair, float lips, float px) {
	float kind = fract(vSeed * 7.31), at = beardAt(side, r.z) * (1.0 - lips) * (1.0 - thinHere);
	float fine_ = 1.0 - smoothstep(0.0006, 0.002, px);
	float bristle = mix(0.5, cityNoise(vec2(atan(r.x, -r.z) * 95.0, r.y * 240.0)) * 0.6 + 0.4 * flesh3(r * 1300.0), fine_);
	// Shaved, a shadow by the evening, or a full one.
	if (kind < 0.78) {
		float much = kind < 0.5 ? 0.1 + 0.1 * kind : 0.34;
		vec3 dark = mix(c * vec3(0.72, 0.74, 0.8), hair, 0.3);
		return mix(c, dark, at * much * (0.7 + 0.6 * bristle));
	}
	// Some wear it round the mouth alone. It thins out to single hairs on the cheek and the neck.
	if (kind > 0.92) at *= mix(smoothstep(0.04, 0.026, side.x + 0.5 * max(1.56 - side.y, 0.0)), 0.12, 0.12);
	float tuft = flesh3(r * vec3(150.0, 90.0, 150.0)) - 0.5;
	float full = smoothstep(-0.12, 0.3, at - 0.42 + (0.75 * (bristle - 0.5) + 0.5 * tuft) * mix(1.0, 0.35, at));
	// On the chin it is longest, and greys first.
	float chin = inOval(side, vec2(0.0, 1.553), vec2(0.024, 0.02));
	hair = mix(hair, vec3(dot(hair, vec3(0.33))) * 1.5 + 0.03, 0.4 * chin * step(0.86, kind));
	standsOut += full * (0.0016 * bristle + 0.0022 * tuft + 0.001 * chin);
	gloss = mix(gloss, 0.75, full);
	fleshy = mix(fleshy, 0.0, step(0.6, full));
	// Skin shows between the hairs; from some metres on that makes the whole of it paler.
	return mix(c, (hair * 0.9 + 0.008) * (0.6 + 0.8 * bristle + 0.5 * tuft), mix(0.7, 0.93, fine_) * full);
}
/** Hair that grows before the ears, under the edge of the cut: to the middle of the ear with men,
 * a soft down with everybody else. */
vec3 templed(vec3 c, vec3 r, vec3 hair, bool man, float px) {
	float ends = man ? mix(1.63, 1.66, fract(vSeed * 41.3)) : 1.664;
	float fine_ = 1.0 - smoothstep(0.0006, 0.002, px);
	float single = mix(0.5, cityNoise(vec2(r.z * 1100.0 + r.y * 260.0, r.y * 130.0)), fine_) - 0.5;
	float ahead = r.z + 0.021 + 0.62 * max(r.y - 1.668, 0.0) + 0.006 * (cityNoise(vec2(r.y * 210.0, vSeed * 70.0)) - 0.5);
	float grows = smoothstep(-0.011, 0.006, ahead) * smoothstep(0.02, 0.012, r.z)
		* smoothstep(ends - 0.004, ends + 0.02, r.y) * smoothstep(0.045, 0.055, abs(r.x));
	float full = smoothstep(0.1, 0.8, grows + 0.9 * single * (1.0 - 0.5 * grows) * smoothstep(0.02, 0.2, grows));
	gloss = mix(gloss, 0.75, full);
	return mix(c, (hair * 0.72 + 0.004) * (1.0 + 0.9 * single), (man ? 0.82 : 0.45) * full);
}
/** The hair on the edge of a lid: single ones near by, a soft dark rim further off. */
void lashCut(vec3 r, float px) {
	float along = 1.0 - vShade, x = abs(r.x) - ${Q(_[0])};
	float single = abs(fract(x * 620.0 + along * 1.4 * x * 90.0) - 0.5) * 2.0;
	single = mix(single, 0.5, smoothstep(0.0005, 0.0012, px));
	bool upper = ${Z(d.lid)};
	float long_ = 0.75 + 0.5 * cityHash(vec2(floor(x * 620.0 + along * 1.4 * x * 90.0), 7.0));
	if (single > (upper ? 1.06 : 0.55) - along * (upper ? 0.95 : 0.6) / long_) discard;
}
${qi}
vec3 facePaint(vec3 skin, vec3 r, float px) {
	// The measured head knows itself where its lips are; the rest of its lower face is painted by the
	// same places as the grown one's, which has a shorter way from the eyes to the mouth.
	bool told = ${Z(d.measured)};
	if (told && r.y < ${Q(_[1])}) r.y = ${Q(_[1])} + (r.y - ${Q(_[1])}) * 0.82;
	vec2 side = vec2(abs(r.x), r.y);
	bool man = ${Z(d.man)}, old = ${Z(d.old)}, child = ${Z(d.child)};
	bool cut = ${Z(d.eyes)};
	float drawn = length(dFdy(vViewPosition)) / max(length(dFdy(vRest)), 1e-6);
	fleshy = 1.0;
	vec3 hair = vUnder;
	if (${Z(d.inside)}) return mouthPaint(vRest);
	if (told && ${Z(d.lash)}) return lashPaint(vRest, hair, man, px);
	if (told && ${Z(d.edge)}) return rimPaint(skin, vRest);
	if (${Z(d.lash)}) {
		lashCut(r, px);
		fleshy = 0.0;
		gloss = 0.7;
		return mix(vec3(0.012, 0.009, 0.008), hair * 0.35, man ? 0.6 : 0.25);
	}
	if (${Z(d.edge)}) {
		return lidEdge(skin, r);
	}
	float front = smoothstep(-0.05, -0.066, r.z);
	// The size of a pixel here, and 1 where the relief is finer than the picture.
	float dot_ = px * 0.7, far = smoothstep(0.0022, 0.006, dot_), near = 1.0 - far;
	float ear = ${Z(d.ear)} ? 1.0 : 0.0;
	// The mark holds for whole triangles; a measured ear tells how much of one it is.
	if (told) ear = side.x > 0.058 && r.z > -0.05 ? smoothstep(0.55, 1.0, vLock.x) : 0.0;
	thinHere = max(ear, 0.5 * front * inOval(side, vec2(0.013, 1.6205), vec2(0.007, 0.007)));
	vec3 c = bareSkin(skin, told ? vRest : r, px), throat = c;
	// Forehead a little yellow, the middle of the face red, the jaw of a man cool.
	c *= mix(vec3(1.0), vec3(1.0, 1.0, 0.95), smoothstep(1.67, 1.7, r.y));
	float flush = 0.55 + 0.5 * fract(vSeed * 3.19) + 1.1 * moodOf().z;
	vec2 apple = (side - vec2(0.042, 1.623)) / vec2(0.021, 0.017), nose = (side - vec2(0.0, 1.6215)) / vec2(0.0165, 0.011);
	float warm = 0.5 * exp(-dot(apple, apple)) * (0.6 + 0.8 * flesh3(r * 70.0 + vSeed * 9.0)) + 0.6 * exp(-dot(nose, nose));
	c = blooded(c, flush * front * (warm + 0.2 * inOval(side, vec2(0.0, 1.56), vec2(0.018, 0.013))));
	c = blooded(c, 0.5 * ear);
	if (told) c = zoned(c, side, front, man && !child, old);
	// Around the eyes the skin is thin, and blood shows blue.
	vec2 socket = (side - vec2(0.029, 1.6555)) / vec2(0.0235, 0.0145);
	c *= 1.0 - vec3(0.13, 0.17, 0.13) * (1.0 + 1.1 * far) * front * exp(-1.3 * dot(socket, socket));
	c *= 1.0 - vec3(0.12, 0.13, 0.08) * front * inOval(side, vec2(0.0265, 1.6435), vec2(0.012, 0.0045)) * (old ? 1.6 : 0.8);
	// What the relief no longer shows from here: the shade under nose and lower lip.
	c *= 1.0 - vec3(0.34, 0.38, 0.38) * far * front * inOval(side, vec2(0.0, 1.6125), vec2(0.0135, 0.003) + dot_ * vec2(0.2, 0.5));
	c *= 1.0 - vec3(0.2, 0.22, 0.22) * far * front * inOval(side, vec2(0.0, 1.5755), vec2(0.014, 0.002) + dot_ * vec2(0.2, 0.5));
	float t = (side.x - 0.0168) / 0.0294;
	if (front > 0.3 && t > -0.3 && t < 1.4 && abs(r.y - ${Q(_[1])}) < 0.02) {
		float fold = r.y - lidLine(t, true) - 0.0036;
		float over_ = smoothstep(-0.05, 0.2, t) * smoothstep(1.2, 0.85, t);
		if (!told) c *= 1.0 - vec3(0.3, 0.34, 0.32) * near * over_ * exp(-fold * fold / 1.4e-6);
		if (!cut) c = paintedEye(c, side, t, dot_, man);
		else if (!told) c = mix(c, vec3(0.05, 0.03, 0.025), (man ? 0.35 : 0.6) * over_ * smoothstep(0.0011, 0.0002, abs(r.y - lidLine(t, true) - 0.0003)));
	}
	float brow = front * (told ? ownBrow(vRest, dot_, man, old, child) : browAt(r, dot_, man) * (child ? 0.6 : 1.0));
	if (told) c = mix(c, min(hair * 0.8, skin * 0.4) + 0.006, brow * (man ? 0.86 : 0.74));
	else c = mix(c, min(hair * 0.75, skin * 0.42) + 0.008, brow * (man ? 0.7 : 0.55));
	standsOut += 0.0003 * brow * near;
	float line, high;
	float lips = lipsAt(r, dot_, man, line, high) * front;
	// The coarsest net has no lips of its own: there they are painted by their place alone.
	if (told && cut) {
		// Their red begins as single touches and is full only in the middle.
		lips = vLock.x + 0.1 * (flesh3(vec3(vRest.x * 700.0, vRest.y * 260.0, 4.0)) - 0.5) * near;
		lips = smoothstep(0.22, 0.85, lips) * front * step(r.y, 1.63);
		// None of it runs up the groove under the nose, and it is thin at the corners of the mouth.
		lips *= mix(1.0, 0.4, smoothstep(0.018, 0.0255, side.x)) * smoothstep(1.5965, 1.5935, vRest.y - 0.12 * side.x);
		// Near by the line between them is a real gap; from afar, where the nets are coarse, it is paint.
		line = lips * smoothstep(0.86, 0.94, vLock.x) * smoothstep(0.0003, 0.0009, px);
		high = 0.01;
		float hole = smoothstep(0.1, 0.34, vLock.y) * smoothstep(1.5925, 1.5965, vRest.y) * front * step(r.y, 1.63);
		c = mix(c, skin * vec3(0.16, 0.06, 0.05), 0.85 * hole);
		skyHere *= 1.0 - 0.6 * hole;
	}
	else if (told) lips *= 0.6;
	float lipstick = man || child ? 0.0 : 0.75 * smoothstep(0.76, 0.8, fract(vSeed * 5.3));
	float grain = flesh3(vec3(r.x * 900.0, r.y * 160.0, 1.0)) - 0.5;
	vec3 bare = told ? c * mix(vec3(0.84, 0.6, 0.6), vec3(0.8, 0.52, 0.54), fract(vSeed * 29.3)) : skin * vec3(0.8, 0.5, 0.48);
	vec3 lip = mix(bare, skin * vec3(0.7, 0.24, 0.26), lipstick) * (1.0 + 0.16 * grain * near);
	c = mix(c, lip, lips * (man ? 0.62 : 0.78) * (old ? 0.75 : 1.0));
	standsOut += lips * near * grain * 0.0003;
	c = mix(c, skin * vec3(0.2, 0.08, 0.07), 0.86 * front * line);
	c = mix(c, skin * vec3(0.12, 0.05, 0.045), 0.62 * near * inOval(side, vec2(0.0068, 1.6138), vec2(0.0036, 0.0014)) * step(r.z, -0.088) * (told ? 0.0 : 1.0));
	if (old) c = aged(c, r, side, front, near);
	gloss = mix(0.64, 0.5, front * max(inOval(side, vec2(0.0, 1.69), vec2(0.035, 0.022)), inOval(side, vec2(0.0, 1.638), vec2(0.011, 0.03))));
	// Where the lips meet they turn inward: no light gets there, and nothing shines.
	float inner = lips * max(smoothstep(0.0036, 0.0012, abs(high)), told ? 0.0 : smoothstep(0.014, 0.021, side.x));
	c *= 1.0 - 0.22 * inner * near;
	gloss = mix(mix(gloss, 0.42 - 0.1 * lipstick, lips), 0.85, inner);
	if (man && !told) c = bearded(c, r, side, hair, lips, px);
	if (told) c = r.z > -0.09 ? mix(scalpPaint(c, vRest, hair, scalpHere(vLock.xy, vRest) + (child ? 0.055 : 0.0), man && !child, px), c, bareEar(vLock.xy, vRest)) : c;
	else if (ear < 0.5 && r.y > 1.62) c = templed(c, r, hair, man && !child, px);
	if (!told) return openMouth(c, r, drawn);
	// Down the throat it becomes the skin of the chest, with nothing of a face in it.
	float face = smoothstep(1.503, 1.55, vRest.y);
	gloss = mix(0.66, gloss, face);
	c = mix(throat, c, face);
	// Last of all, as it grows down over the throat.
	return man && !child ? beardPaint(c, vRest, hair, lips, px) : c;
}
/** An eyeball seen from the front: white that is not white, iris, pupil, the shade of the lid. */
vec3 eyePaint(vec3 r) {
	if (${Z(d.measured)}) return ballPaint(r);
	// Eyes rest on a thing for a second or two and jump to the next.
	float beat = floor(uTime / 1.7 + vSeed * 40.0);
	vec2 look = vec2(0.0022, 0.0009) * (vec2(cityHash(vec2(beat, vSeed)), cityHash(vec2(vSeed, beat))) - 0.5);
	float side = r.x > 0.0 ? 1.0 : -1.0;
	vec2 at = vec2(r.x - ${Q(_[0])} * side, r.y - ${Q(_[1])}) - look;
	float d = length(at), kind = fract(vSeed * 3.77);
	// Under the paint of an eye lies the skin: fair people have light eyes, dark ones hardly ever.
	vec3 iris = kind < 0.42 || vUnder.g < 0.24 ? vec3(0.07, 0.034, 0.015) : kind < 0.76 ? vec3(0.1, 0.16, 0.21) : kind < 0.9 ? vec3(0.1, 0.11, 0.05) : vec3(0.15, 0.16, 0.16);
	float rays = 0.62 + 0.76 * cityNoise(vec2(atan(at.y, at.x) * 11.0, d * 260.0));
	// Veins at the corners, and the ball turns into its own shade there.
	float rim = smoothstep(0.0055, 0.0125, abs(at.x));
	vec3 c = mix(vec3(0.5, 0.455, 0.425), vec3(0.4, 0.24, 0.2), rim) * (1.0 - 0.3 * rim);
	c = mix(c, iris * rays, smoothstep(0.0062, 0.0055, d));
	c *= 1.0 - 0.65 * smoothstep(0.0044, 0.0057, d) * smoothstep(0.0066, 0.0059, d);
	c = mix(c, vec3(0.005), smoothstep(0.0024, 0.0019, d));
	gloss = 0.08;
	// The ball ends where the lids begin, however a face is pulled.
	float t = (abs(r.x) - 0.0168) / 0.0294;
	float under = lidLine(t, true) - r.y, over_ = r.y - lidLine(t, false);
	if (min(under, over_) < -0.0014) discard;
	return c * (0.32 + 0.68 * smoothstep(-0.0002, 0.0036, under)) * (0.7 + 0.3 * smoothstep(0.0, 0.0012, over_));
}
`,Yi=`
/** How thin the flesh is here: 1 for ears, wings of the nose, fingers. */
float thinHere = 0.0;
/** Chance in space, 0 to 1, without the stripes a plane laid through a body leaves. */
float flesh3(vec3 p) {
	vec3 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	vec2 a = i.xy + i.z * vec2(37.0, 17.0), b = a + vec2(37.0, 17.0);
	return mix(
		mix(mix(cityHash(a), cityHash(a + vec2(1, 0)), f.x), mix(cityHash(a + vec2(0, 1)), cityHash(a + vec2(1, 1)), f.x), f.y),
		mix(mix(cityHash(b), cityHash(b + vec2(1, 0)), f.x), mix(cityHash(b + vec2(0, 1)), cityHash(b + vec2(1, 1)), f.x), f.y), f.z);
}
float inOval(vec2 p, vec2 at, vec2 size) {
	vec2 d = (p - at) / size;
	return 1.0 - smoothstep(0.6, 1.3, dot(d, d));
}
/** What blood adds to skin: much to fair skin, little to dark. */
vec3 blooded(vec3 c, float much) {
	vec3 red = mix(vec3(0.98, 0.86, 0.84), vec3(1.03, 0.77, 0.73), smoothstep(0.08, 0.4, c.g));
	return c * mix(vec3(1.0), red, much);
}
/** Freckles: round spots of all sizes under two millimetres, thick in some places and rare in others. */
float freckles(vec3 r, float own, float patchy) {
	float most = 0.0;
	for (int k = 0; k < 2; k++) {
		vec3 q = r.yzx * (k == 0 ? 210.0 : 330.0) + r.zxy * 47.0 + own + float(k) * 7.3, cell = floor(q);
		float a = cityHash(cell.xy + cell.z * 3.7), b = cityHash(cell.yz + cell.x * 1.9 + 5.1), d = cityHash(cell.zx + cell.y * 2.3 + 9.3);
		float size = 0.12 + 0.24 * d * d;
		most = max(most, step(fract(a * 7.0 + b), 0.95 * patchy) * smoothstep(size, size * 0.35, length(fract(q) - 0.3 - 0.4 * vec3(a, b, d))));
	}
	return most;
}
/** Bare skin is never one colour: blood under it in patches, moles, freckles, and pores near by. */
vec3 bareSkin(vec3 skin, vec3 r, float px) {
	float own = vSeed * 31.0;
	float blood = flesh3(r * 34.0 + own), patchy = flesh3(r * 95.0 + own * 1.7);
	vec3 c = blooded(skin, 0.42 * (blood - 0.35) + 0.3 * (patchy - 0.5));
	c *= 1.0 + 0.09 * (flesh3(r * 60.0 - own) - 0.5);
	float near = 1.0 - smoothstep(0.0007, 0.0022, px);
	if (near > 0.0) {
		// Pores are light on relief, not colour: fine ones all over, deeper round the nose and on cheeks.
		float pores = flesh3(r * 1500.0) - 0.5, deep = smoothstep(0.35, 0.75, flesh3(r * 45.0 + own * 0.3));
		standsOut += near * (pores * mix(0.000018, 0.00005, deep) + (flesh3(r * 640.0) - 0.5) * 0.00005);
		c *= 1.0 + near * 0.03 * pores;
	}
	// A mole here and there, and every eighth has freckles.
	vec3 cell = floor(r * 52.0 + own), middle = vec3(0.35) + 0.3 * vec3(cityHash(cell.xy + cell.z * 3.7), cityHash(cell.yz + 5.1), cityHash(cell.zx + 9.3));
	float round_ = length((fract(r * 52.0 + own) - middle) / 52.0);
	float mole = step(0.72, cityHash(cell.xz * 1.7 + cell.y * 0.31)) * smoothstep(0.0017, 0.001, round_) * (1.0 - smoothstep(0.002, 0.004, px));
	float freckled = step(0.92, fract(vSeed * 13.31)) * smoothstep(0.2, 0.34, skin.g);
	if (freckled > 0.0) freckled *= px < 0.003 ? freckles(r, own, blood) * (1.0 - smoothstep(0.0015, 0.003, px)) : 0.0;
	mole = max(0.55 * mole, 0.42 * freckled);
	// The dyes are those of a warm photograph; by daylight there is less red in skin than one thinks.
	c = mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))) * vec3(1.1, 0.99, 0.9), 0.2);
	return c * mix(vec3(1.0), vec3(0.66, 0.5, 0.42), mole);
}
/** The last joint of a measured finger: redder to its end, the crease of the joint, and the nail with
 * its pale moon, its fold of skin around it and its white edge. */
vec3 fingerTip(vec3 c, vec3 skin, float px) {
	float along = vLock.y * 1.2, soft_ = 0.012 + px * 45.0;
	c = blooded(c, 0.5 * smoothstep(0.1, 0.7, along));
	if (vLock.x < 0.02) return c;
	float across = abs(vLock.x - 0.5) / 0.33, t = (along - 0.4) / 0.6;
	// A rounded field: straight sides, a bow at its root and at its end.
	float bow = 0.12 * across * across;
	float edge = min(min((1.0 - across) * 0.6, t - bow), 1.0 - t - 1.6 * bow);
	float nail = smoothstep(-soft_, soft_, edge);
	c *= 1.0 - 0.3 * smoothstep(0.09 + soft_, 0.0, abs(edge)) * (1.0 - nail);
	vec3 plate = mix(blooded(skin, 0.6), vec3(0.62, 0.46, 0.41), 0.35);
	plate = mix(plate, plate * 1.12 + 0.03, 0.6 * smoothstep(0.05, 0.0, t - 0.22 + 0.4 * across * across));
	plate = mix(plate, vec3(0.6, 0.56, 0.5), 0.75 * smoothstep(0.86, 0.9, t + bow));
	gloss = mix(gloss, 0.34, nail);
	standsOut += 0.00025 * nail;
	return mix(c, plate, nail);
}
/** Bare arms and legs are browner than faces, elbows, knees and knuckles redder; in winter hands
 * wear gloves. */
vec3 limbPaint(vec3 skin, vec3 r, float px) {
	bool arm = vLimb.x > 0.5 && vLimb.x < 1.5;
	if (vCode >= ${xe} && arm && r.y < 0.93) {
		float knit = strands(r.xy * 420.0 + r.z * 300.0, px * 420.0);
		standsOut = knit * 0.0006;
		gloss = 0.85;
		return mix(vec3(0.03, 0.031, 0.035), vec3(0.075, 0.05, 0.035), step(0.7, fract(vSeed * 31.7))) * (1.0 + 0.4 * knit);
	}
	fleshy = 1.0;
	// Its shade was taken with the arm at the thigh; it swings, and light comes in between.
	if (arm) skyHere = max(skyHere, mix(0.8, 0.94, smoothstep(0.905, 0.86, r.y)));
	vec3 c = bareSkin(skin, r, px);
	if (vLimb.x > 0.5) c *= vec3(0.9, 0.87, 0.86);
	float joint = max(smoothstep(0.045, 0.0, abs(r.y - 1.142)) * step(0.0, r.z), smoothstep(0.05, 0.0, abs(r.y - 0.49)) * step(r.z, 0.0));
	if (arm && r.y < 0.93) {
		// Knuckles and finger tips; the back of a hand shows its veins.
		float knuckle = max(smoothstep(0.012, 0.003, abs(r.y - 0.802)), smoothstep(0.013, 0.004, abs(r.y - 0.765)));
		c = blooded(c, 0.2 * smoothstep(0.93, 0.84, r.y) + 0.3 * knuckle + 0.2 * smoothstep(0.76, 0.735, r.y));
		thinHere = 0.5 * smoothstep(0.8, 0.76, r.y);
		float vein = 1.0 - smoothstep(0.0, 0.14, abs(cityNoise(vec2(r.z * 85.0 + vSeed * 9.0, r.y * 26.0)) - 0.5));
		float back = smoothstep(0.002, 0.012, abs(r.x) - 0.188) * smoothstep(0.8, 0.82, r.y) * smoothstep(0.93, 0.9, r.y);
		standsOut += 0.00022 * vein * back;
		c *= 1.0 - vec3(0.05, 0.025, 0.01) * vein * back;
	}
	c = blooded(c, 0.55 * joint);
	gloss = 0.66;
	if (arm && (vCode / ${ne.nail}) % 2 == 1) {
		c = mix(c * vec3(1.12, 0.94, 0.9), vec3(0.66, 0.5, 0.45), 0.4);
		gloss = 0.32;
	}
	return arm && vLock.y > 0.02 ? fingerTip(c, skin, px) : c;
}
`,Xi=`
	if (fleshy > 0.5) {
		// Skin passes light on within itself, so its shaded side is never as dark as that of cloth.
		reflectedLight.indirectDiffuse *= vec3(1.25, 1.18, 1.13);
		#if NUM_DIR_LIGHTS > 0
			float leans = dot(normal, directLight.direction);
			vec3 wander = vec3(0.23, 0.13, 0.085) * (1.0 + 0.9 * thinHere);
			vec3 spread = max((vec3(leans) + wander) / ((1.0 + wander) * (1.0 + wander)), 0.0);
			reflectedLight.directDiffuse += (spread - max(leans, 0.0)) * directLight.color * cityLit
				* mix(1.0, skyHere, 0.35) * BRDF_Lambert(diffuseColor.rgb);
			reflectedLight.directDiffuse = max(reflectedLight.directDiffuse, vec3(0.0));
		#endif
		// Down hides the sheen that a smooth body has along its outline.
		float edgeOn = smoothstep(0.6, 0.15, abs(dot(normal, normalize(vViewPosition))));
		reflectedLight.directSpecular *= mix(0.72, 0.2, edgeOn);
		reflectedLight.indirectSpecular *= mix(0.6, 0.15, edgeOn);
	}
`,$=Pe.map(e=>e.toFixed(4)),Zi=`
/** How much of a pixel hair covers; the four samples of the picture make a soft edge of it. */
float covered = 1.0;
/** How far single strands lean out of their tuft. */
float bends = 0.0;
/** How much light comes through a tuft from behind. */
float lets = 0.0;
/** Which way strands run in the plane of a corner: level, and up. */
vec2 runs = vec2(1.0, 0.0);
/** Whether this is hair of the measured body: a strip, or the layer under all strips. */
bool isTuft() { return vPaint > 0.9 && vPaint < 1.9985 && vCode % 2 == 1; }
/** The layer under the tufts: thin at the line where hair begins, then closed. */
vec3 underPaint(vec3 hair, vec3 r, float px) {
	int flow = (vCode / ${x.width}) % 4;
	vec2 at = flow == 1 ? vec2((vLock.x + float(vCode / ${x.id})) * 0.016, -r.y)
		: combedAt(r, vCode / ${x.id} > 3 ? 2 : 1 + flow, float((vCode / ${x.id}) % 4) - 1.0);
	// Under curls it is curled as well: rings of strands side by side.
	if (flow == 0 && vCode / ${x.id} == 3) {
		vec3 place = r * 95.0;
		vec2 flat_ = vec2(place.x + place.z * sign(r.x) * 0.8, place.y + place.z * 0.6);
		vec2 cell = floor(flat_), in_ = fract(flat_) - 0.5;
		float turned = cityHash(cell) * 6.283;
		in_ += 0.16 * vec2(cos(turned), sin(turned));
		at = vec2(length(in_) / 95.0, atan(in_.y, in_.x) * 0.01 + cityHash(cell + 7.0));
	}
	acrossLean = vec2(dFdx(at.x), dFdy(at.x));
	float pa = max(length(acrossLean), 0.3 * px), own = vSeed * 40.0;
	float locks = strands(vec2(at.x * 170.0 + own, at.y * 9.0), pa * 170.0);
	float mid = strands(vec2(at.x * 430.0, at.y * 14.0 + own), pa * 300.0);
	float fine = strands(vec2(at.x * 1700.0, at.y * 30.0), pa * 1700.0);
	float metres = vLock.y * 0.03;
	float full = smoothstep(${_e.from.toFixed(4)}, ${_e.to.toFixed(4)}, metres + 0.007 * locks);
	covered = clamp((full * 2.1 - 0.75 + 1.3 * mid + 1.1 * fine) * 1.6, 0.0, 1.0);
	if (covered < 0.12) discard;
	standsOut = locks * 0.0008 + mid * 0.0004;
	bends = 0.3 * locks + 0.3 * mid;
	lets = 0.7 * vShade;
	hairy = 1.0;
	skyHere = vShade;
	// Its inside, behind the neck, gets hardly any light.
	if (!gl_FrontFacing) skyHere *= 0.7;
	return greyed(hair, mid + fine) * (0.8 + 0.6 * mid + 0.4 * fine + (flow == 1 ? 0.6 : 0.25) * locks) * mix(0.5, 1.0, vShade) + 0.004;
}
/** One curl: strands wound to an open ring. */
vec3 curlPaint(vec3 hair, float id, float px) {
	int kind = int(id) / 32;
	float wide = kind == 0 ? ${$[0]} : kind == 1 ? ${$[1]} : kind == 2 ? ${$[2]} : ${$[3]};
	vec2 c = vec2(vLock.x, vLock.y) * 2.0 - 1.0;
	float rho = length(c), turn = atan(c.y, c.x), own = fract(id * 0.61803 + vSeed * 3.7);
	float far = rho * wide * 0.5 + 0.0004 * sin(turn * 3.0 + id);
	acrossLean = vec2(dFdx(far), dFdy(far));
	float pr = max(length(acrossLean), 0.3 * px);
	float locks = strands(vec2(far * 420.0 + id * 3.1, turn * 0.7 + own * 9.0), pr * 420.0);
	float mid = strands(vec2(far * 950.0 + id, turn * 0.9), pr * 800.0);
	float fine = strands(vec2(far * 2300.0, turn * 1.3 + id), pr * 2300.0);
	// It is open on one side, where it goes on under the next.
	float gap = smoothstep(-1.0, -0.6, cos(turn - own * 6.283) + 0.8 * locks);
	float full = smoothstep(0.98, 0.62, rho + 0.3 * locks) * mix(0.35, 1.0, smoothstep(0.12, 0.4, rho + 0.2 * mid)) * mix(0.4, 1.0, gap);
	covered = clamp((full * 1.6 - 0.5 + 0.9 * locks + 0.8 * mid + 0.6 * fine) * 2.2, 0.0, 1.0);
	if (covered < 0.12) discard;
	vec2 across = vec2(vLock.w, -vLock.z);
	runs = (c.x * vLock.zw - c.y * across) / max(rho, 0.05);
	standsOut = locks * 0.0012 + mid * 0.0005;
	hairy = 1.0;
	skyHere = mix(0.35, 1.0, vShade);
	lets = 0.7 * vShade;
	bends = 0.4 * locks + 0.4 * mid;
	return greyed(hair, mid + fine) * (0.85 + 0.15 * (own - 0.5) + 0.35 * locks + 0.5 * mid + 0.7 * fine) * mix(0.72, 1.06, smoothstep(0.1, 0.6, rho)) * mix(0.5, 1.0, vShade) + 0.008 * vShade;
}
/** One tuft: across it \`vLock.x\`, from its root to its tip \`vLock.y\`, which way it runs \`vLock.zw\`. */
vec3 lockPaint(vec3 hair, vec3 r, float px) {
	runs = vLock.zw;
	if ((vCode / ${x.under}) % 2 == 1) {
		int more = vCode / ${x.id} - 64;
		bool curl = (vCode / ${x.width}) % 4 == 1 && more >= 0;
		return curl ? curlPaint(hair, float(more), px) : underPaint(hair, r, px);
	}
	int kind = (vCode / ${x.width}) % 4;
	float wide = kind == 0 ? ${$[0]} : kind == 1 ? ${$[1]} : kind == 2 ? ${$[2]} : ${$[3]};
	float u = vLock.x, v = vLock.y, id = float(vCode / ${x.id});
	float own = fract(id * 0.61803 + vSeed * 3.7), other = fract(id * 0.7549 + vSeed * 9.1);
	acrossLean = vec2(dFdx(u), dFdy(u));
	float pu = max(length(acrossLean), 1e-5), many = wide / 0.0024;
	// Strands never run quite side by side.
	float at = u + 0.16 * (cityNoise(vec2(v * 2.6 + id * 1.7, own * 50.0)) - 0.5);
	float locks = strands(vec2(at * many * 0.45 + id * 5.3, v * 1.2 + own * 7.0), pu * many * 0.45);
	float mid = strands(vec2(at * many + id * 9.1, v * 1.8 + id), pu * many * 0.6);
	float fine = strands(vec2(at * many * 2.7, v * 2.7 + id * 2.0), pu * many * 2.7 * 0.6);
	float hairs = strands(vec2(at * many * 6.3 + id, v * 4.0), pu * many * 4.0);
	float edge = 1.0 - abs(2.0 * u - 1.0), begins = kind > 1 ? 0.075 : 0.16;
	// At its root it keeps together: a strand off its edge there is a line across the forehead.
	float loose = smoothstep(0.05, 0.4, v);
	float full = smoothstep(0.0, 0.6, edge + mix(0.12, 0.42, loose) * locks + mix(0.12, 0.3, loose) * mid) * smoothstep(1.02, 0.5 + 0.5 * locks + 0.35 * mid, v) * smoothstep(0.0, 1.0, v / begins + 0.5 * locks + 0.4 * mid);
	// A flat strip seen from its edge would be a wire against the sky.
	vec3 level_ = cross(dFdx(vViewPosition), dFdy(vViewPosition));
	full *= smoothstep(-0.06, 0.2, abs(dot(level_, normalize(vViewPosition))) / max(length(level_), 1e-12));
	covered = clamp((full * 1.45 - 0.42 + (0.85 * locks + 0.8 * mid) * mix(0.55, 1.0, max(loose, full)) + 0.6 * fine + 0.5 * hairs) * 2.2, 0.0, 1.0);
	if (covered < 0.12) discard;
	standsOut = locks * 0.0012 + mid * 0.0004 + fine * 0.0002;
	hairy = 1.0;
	skyHere = mix(0.35, 1.0, vShade);
	lets = (1.0 - 0.6 * edge) * vShade;
	bends = 0.3 * locks + 0.3 * mid + 0.3 * fine + 0.3 * hairs;
	float broad = smoothstep(0.007, 0.018, wide);
	float tone = 1.0 + mix(0.04, 0.2, broad) * (own - 0.5) + 0.2 * locks + 0.45 * mid + 0.7 * fine + 0.7 * hairs;
	vec3 c = greyed(hair, mid + fine + 0.5 * broad * (own - 0.5)) * tone * mix(mix(0.95, 0.78, broad), mix(1.02, 1.08, broad), smoothstep(0.0, 0.6, v));
	c *= mix(vec3(1.0), vec3(1.1, 1.0, 0.88), 0.5 * other * smoothstep(0.2, 0.9, v));
	return c * mix(0.5, 1.0, vShade) + 0.009 * vShade;
}
/** Hair as it comes out of the skin: single strokes first, then more, then all of it. */
vec3 rooted(vec3 c, vec3 r, vec3 hair, float scalp, bool man, float px) {
	float round_ = atan(r.x, -r.z) * 0.09, near = 1.0 - smoothstep(0.0006, 0.002, px);
	float uneven = 0.011 * (cityNoise(vec2(round_ * 60.0 + vSeed * 30.0, 3.0)) - 0.5) + 0.005 * (cityNoise(vec2(round_ * 260.0, vSeed * 70.0)) - 0.5);
	float in_ = (scalp - 0.5) * 0.12 + uneven;
	// Before the ears it goes on: with men to the middle of the ear, with others as a down.
	float ends = man ? mix(1.636, 1.655, fract(vSeed * 41.3)) : 1.664;
	float burn = min(min(r.z + 0.04 - 0.35 * max(1.69 - r.y, 0.0), 1.2 * (r.y - ends)), 4.0 * (-0.011 - r.z)) + uneven;
	burn = min(burn, 0.02 * smoothstep(0.045, 0.058, abs(r.x)) - 0.004);
	float grows = max(smoothstep(-0.004, ${(_e.skin-.004).toFixed(4)}, in_), (man ? 0.72 : 0.2) * smoothstep(-0.003, 0.012, burn));
	if (grows <= 0.0) return c;
	vec2 at = vec2(round_ + 0.004 * (cityNoise(vec2(round_ * 150.0, r.y * 90.0)) - 0.5), length(vec2(r.y, r.z)));
	float single = 0.6 * strands(vec2(at.x * 1500.0, r.y * 95.0 - r.z * 60.0), px * 800.0) + strands(vec2(at.x * 560.0, r.y * 60.0 - r.z * 50.0), px * 330.0);
	float full = clamp(grows * 1.9 - 0.55 + 1.5 * single * (1.0 - 0.5 * grows), 0.0, 1.0) * smoothstep(0.0, 0.12, grows);
	gloss = mix(gloss, 0.75, full);
	fleshy *= 1.0 - full;
	return mix(c, hair * (0.75 + 0.5 * single * near) + 0.003, 0.94 * full);
}
`,Qi=`
	if (hairy > 0.5 && isTuft()) {
		vec3 level = cross(upHere, normal);
		level /= max(length(level), 1e-4);
		vec3 strand = normalize(runs.x * level + runs.y * cross(normal, level) + 1e-5);
		vec3 seen = normalize(vViewPosition);
		float tuft = fract(float(vCode / ${x.id}) * 0.61803 + vSeed * 3.7) - 0.5;
		strand = normalize(strand + normal * (0.2 * tuft + bends));
		vec3 through = diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 0.02);
		#if NUM_DIR_LIGHTS > 0
			vec3 to_ = directLight.direction, half_ = normalize(seen + to_);
			float a_ = dot(normalize(strand - 0.07 * normal), half_), b_ = dot(normalize(strand + 0.14 * normal), half_);
			float faces = smoothstep(-0.15, 0.6, dot(normal, to_));
			float narrow = pow(max(1.0 - a_ * a_, 0.0), 70.0), broad = pow(max(1.0 - b_ * b_, 0.0), 11.0);
			// Light goes on through hair: its shaded side is never black.
			float falls = dot(normal, to_);
			reflectedLight.directDiffuse += directLight.color * diffuseColor.rgb * 0.3183 * skyHere * max((falls + 0.45) / 1.45 - max(falls, 0.0), 0.0);
			// Through the middle of a head no sun comes, only through its thin rim.
			float behind = pow(max(dot(-seen, to_), 0.0), 5.0), rim = pow(1.0 - min(abs(dot(normal, seen)), 1.0), 2.5);
			reflectedLight.directSpecular = directLight.color * skyHere * (faces * (0.02 * narrow + 0.16 * broad * (diffuseColor.rgb + 0.01))
				+ behind * lets * mix(0.05, 0.42, rim) * through * (diffuseColor.rgb + 0.02));
		#endif
		float up_ = dot(normalize(strand + 0.08 * normal), normalize(seen + upHere));
		reflectedLight.indirectSpecular = reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02))
			* ((diffuseColor.rgb + 0.01) * 0.45 * pow(max(1.0 - up_ * up_, 0.0), 7.0) + 0.022 * pow(max(1.0 - up_ * up_, 0.0), 24.0));
	} else`,$i=(e,t)=>`(vCode / ${e}) % ${t}`,ea=`
/** 1 on hair, and how the place across the strands changes from pixel to pixel. */
float hairy = 0.0;
vec2 acrossLean = vec2(0.0);
/** One layer of strands; it fades before it gets finer than the picture. */
float strands(vec2 at, float px) {
	return (cityNoise(at) - 0.5) * (1.0 - smoothstep(0.28, 0.85, px));
}
vec3 greyed(vec3 hair, float strand) {
	// Grey hair is white and dark hair side by side.
	float grey = 1.0 - smoothstep(0.02, 0.09, max(hair.r - hair.b, 0.0) / max(hair.r, 0.01) * 0.3);
	float pale = step(0.08, hair.r) * grey;
	return hair * mix(1.0, 0.8 + 0.5 * smoothstep(-0.3, 0.3, strand), pale * 0.8);
}
/** Where on its strand a point of the hair lies: across and along, in metres. */
vec2 combedAt(vec3 r, int kind, float side) {
	if (kind == 2) {
		// From the parting to both sides, and round the whorl at its end.
		float x = r.x - 0.03 * side, back = r.z - 0.045;
		float far = back > 0.0 ? length(vec2(x, back)) : abs(x);
		// On the forehead all lies equally far ahead: there the height tells strands apart.
		float low_ = 0.6 * max(1.75 - r.y, 0.0) * smoothstep(-0.02, -0.08, r.z);
		float at = back > 0.0 ? atan(x, back) * 0.085 : sign(x) * (0.1335 - back + low_);
		// Beside the face it hangs, and the edge that looks ahead has its strands side by side too.
		at += sign(x) * 0.9 * (abs(r.x) - 0.08) * smoothstep(1.7, 1.64, r.y);
		return vec2(at, far + 1.76 - r.y);
	}
	if (kind == 3) {
		// From the forehead back, over the ears in a bow.
		float x = max(abs(r.x) - 0.04, 0.0), z = r.z + 0.075;
		return vec2(sign(r.x) * (min(abs(r.x), 0.04) + 0.085 * atan(x, max(z, 0.001))), length(vec2(x, z)) + 1.76 - r.y);
	}
	if (kind == 4) return vec2(atan(r.x, r.y - 1.665) * 0.085, r.z);
	if (kind == 5) return vec2(atan(r.x, r.z - 0.13) * 0.026, 1.7 - r.y);
	if (kind == 6) return vec2(length(r.xy - vec2(0.0, r.y > 1.68 ? 1.735 : 1.625)) + 0.35 * r.z, atan(r.x, r.y - 1.7) * 0.03);
	// Every way from the whorl.
	return vec2(atan(r.x, 0.03 - r.z) * 0.085, length(vec2(r.x, r.z - 0.03)) + 1.76 - r.y);
}
/** What is combed and cut: the skins of a head of hair, from the scalp outward. */
vec3 capPaint(vec3 hair, vec3 r, float px) {
	int kind = ${$i(Ce.kind,8)};
	float layer = float(${$i(Ce.shell,4)}) / 3.0, curl = float(${$i(Ce.curl,4)}) / 3.0;
	vec2 at = combedAt(r, kind, float(${$i(Ce.part,4)}) - 1.0);
	float own = vSeed * 40.0;
	// Strands never run quite side by side, and wavy ones less.
	at.x += (cityNoise(vec2(at.x * 30.0 + own, at.y * 12.0)) - 0.5) * (0.007 + 0.005 * curl);
	at.x += curl * 0.003 * sin(at.y * 95.0 + 3.0 * cityNoise(vec2(at.x * 30.0, own)));
	acrossLean = vec2(dFdx(at.x), dFdy(at.x));
	float pa = max(length(acrossLean), 0.3 * px);
	// Short hair ends every few centimetres, long hair runs on.
	float cut_ = kind == 1 ? 3.2 : 1.0;
	float locks = strands(vec2(at.x * 130.0 + own, at.y * 9.0 * cut_), pa * 130.0);
	float mid = strands(vec2(at.x * 420.0, at.y * 13.0 * cut_ + own), pa * 420.0);
	float fine = strands(vec2(at.x * 1300.0, at.y * 17.0), pa * 1300.0);
	if (curl > 0.8) locks += 0.7 * strands(vec2(at.x * 90.0, at.y * 70.0), pa * 90.0);
	// Whole tufts end at their own height, or a fringe is cut with a ruler.
	float tuft = (cityNoise(vec2(at.x * 46.0 + own, own)) - 0.5) * (kind == 1 ? mix(0.15, 0.75, smoothstep(-0.02, -0.07, r.z)) : 0.2);
	float hem = clamp((1.0 - vShade) / ${(1-Je).toFixed(2)}, 0.0, 1.0);
	// Where hair thins out slowly, as on a shorn nape, the same noise would cut long slits.
	float steep = clamp(fwidth(hem) / max(px, 1e-5) / 50.0, 0.22, 1.0);
	// How high the hair stands here, against how high this skin lies. Long hair lies closer.
	float high = 0.7 + (kind == 2 || kind == 5 ? 0.55 : 0.8) * locks + 0.55 * mid + 0.4 * fine;
	if (layer > 0.01 && layer * 0.92 > high - 0.75 * hem) discard;
	// At the hairline single hairs come first, more and more of them, then skin no longer shows.
	float dim = smoothstep(0.0015, 0.005, px);
	if (hem > mix(0.55, 0.99, dim) + steep * (tuft * (1.0 - 0.6 * dim) + (kind > 2 ? 0.45 : 1.0) * (0.4 * locks + 0.7 * mid)) + mix(0.6, 1.3, steep) * fine) discard;
	standsOut = locks * 0.0026 + mid * 0.0007 + fine * 0.0003;
	hairy = 1.0;
	// Deep between the strands it is dark, less in fair hair, which lets light through; tips are
	// paler than roots.
	float deep = mix(mix(0.6, 0.8, smoothstep(0.06, 0.3, hair.r)), 1.0, smoothstep(0.0, 0.7, layer + 0.35 * mid + 0.2 * locks + 0.22));
	vec3 c = (greyed(hair, mid + fine) * 0.97 + 0.006) * deep * (1.0 + 0.16 * locks + 0.27 * mid + 0.55 * fine);
	c *= mix(vec3(0.9), vec3(1.12, 1.08, 1.02), smoothstep(0.02, 0.3, at.y));
	if (!gl_FrontFacing) {
		// Its inside: hardly any sky gets there behind the neck. At the temples hair is thin, and the
		// light it lets through is warm.
		float thin = smoothstep(1.56, 1.65, r.y);
		c *= mix(vec3(1.1, 1.0, 0.86), vec3(1.3, 1.22, 1.1), thin);
		skyHere = min(skyHere, mix(0.55, 0.9, thin));
		hairy = 0.0;
	}
	// What hangs before the forehead or on the shoulders keeps its colour to the end.
	// Elsewhere it thins out into the skin; from some metres on that is all one sees of its edge.
	float into = smoothstep(mix(0.2, 0.0, dim), mix(0.8, 0.9, dim), hem);
	return mix(c, vUnder * mix(0.8, 0.62 + 0.26 * into, dim), (kind == 1 ? mix(0.4, 0.9, dim) : 1.0) * smoothstep(1.52, 1.6, r.y) * mix(0.5, 0.95, dim) * into);
}
${Zi}`,ta=`
${Qi}
	if (hairy > 0.5) {
		vec3 stepX = dFdx(-vViewPosition), stepY = dFdy(-vViewPosition);
		vec3 leanX = cross(stepY, normal), leanY = cross(normal, stepX);
		vec3 strand = cross(normal, acrossLean.x * leanX + acrossLean.y * leanY);
		strand /= max(length(strand), 1e-12);
		vec3 seen = normalize(vViewPosition);
		#if NUM_DIR_LIGHTS > 0
			float along_ = dot(strand, normalize(seen + directLight.direction));
			float lean_ = along_ + 0.13;
			float band = 0.013 * pow(max(1.0 - along_ * along_, 0.0), 45.0);
			float broad = 0.2 * pow(max(1.0 - lean_ * lean_, 0.0), 14.0);
			float faces = smoothstep(-0.1, 0.5, dot(normal, directLight.direction));
			reflectedLight.directSpecular = directLight.color * faces * (band + broad * (diffuseColor.rgb + 0.008));
		#endif
		float up_ = dot(strand, normalize(seen + upHere));
		reflectedLight.indirectSpecular += reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02))
			* (diffuseColor.rgb + 0.008) * 0.12 * pow(max(1.0 - up_ * up_, 0.0), 10.0);
	}
`,na=`
varying vec3 vTint;
varying vec3 vRest;
varying float vShade;
varying float vPaint;
varying float vSeed;
varying vec3 vUnder;
/** Of a ribbon of hair: across, along, its number, and whether it is one. */
varying vec4 vLock;
/** 0 trunk, 1 arm, 2 leg; how far the joint here is bent; whether the top is a shirt or a dress. */
varying vec3 vLimb;
flat varying int vCode;
/** Metres the surface stands out here: strands and folds, filled while the colour is found. */
float standsOut = 0.0;
/** What folds add to it from this pixel to the next, across and up. */
vec2 foldLean = vec2(0.0);
float gloss = 0.9;
/** 1 where skin lets some light through, and the sky that reaches this point. */
float fleshy = 0.0, skyHere = 1.0;
/** How much of its shade a surface knows already, so that the camera's look at what is near, which
 * takes thin hair for a wall, does not count it a second time. */
float known = 0.0;
/** 1 on cloth: rough, with a fringe of fibres that catches light along its rim. */
float clothy = 0.0;
${ea}
${Yi}
${Bi}
${zi}
${Ji}
${Gi}

/** A thread or a seam: 1 in its middle; wider than it is it gets fainter, never thinner than a pixel. */
float seamAt(float off, float wide, float px) {
	float most = max(wide, px);
	return smoothstep(most, 0.3 * most, abs(off)) * wide / most;
}
vec3 knitPaint(vec3 c, vec3 r, float px) {
	float round_ = atan(r.x, 0.006 - r.z), near = 1.0 - smoothstep(0.0008, 0.0022, px);
	// Loops are finer than ribs and go first.
	float loops = 1.0 - smoothstep(0.0005, 0.0013, px);
	// The turned-up brim is ribbed, above it lies plain knitting, loop over loop.
	float line = 1.7 + 0.044 * cos(round_) + 0.012 * step(0.5, fract(vSeed * 13.7));
	float ribbed = smoothstep(0.003, -0.003, r.y - line);
	float rib = 0.5 + 0.5 * cos(round_ * 118.0);
	vec2 loop_ = vec2(round_ * 34.0, r.y * 330.0);
	loop_.y += abs(fract(loop_.x) - 0.5) * 1.5;
	float stitch = (0.5 + 0.5 * cos(6.28318 * loop_.y)) * (0.35 + 0.65 * smoothstep(0.02, 0.2, 0.5 - abs(fract(loop_.x) - 0.5)));
	float wool = (cityNoise(vec2(round_ * 220.0, r.y * 1900.0)) - 0.5) * loops;
	float up = mix(mix(0.45, stitch, loops), rib, ribbed);
	standsOut = near * (mix(0.00045, 0.0011, ribbed) * up + 0.0003 * wool);
	// Some have a stripe or two of another shade.
	float kind = fract(vSeed * 29.3);
	if (kind > 0.72) {
		float band_ = smoothstep(0.0015, 0.0, abs(r.y - line - 0.021) - 0.006);
		c = mix(c, kind > 0.86 ? vec3(0.55, 0.53, 0.49) : c * 0.35 + 0.02, band_);
	}
	c *= mix(1.0, 0.8 + 0.3 * up, near) * (1.0 + 0.2 * wool * near);
	c *= 1.0 - 0.35 * smoothstep(0.004, 0.0, abs(r.y - line)) ;
	clothy = 1.0;
	gloss = 0.95;
	return c;
}
vec3 capCloth(vec3 c, vec3 r, float px, bool peak) {
	float near = 1.0 - smoothstep(0.0004, 0.0014, px), fine = 1.0 - smoothstep(0.00015, 0.0005, px);
	float twill = abs(fract((r.x + r.y * 1.1 - r.z) * 900.0) - 0.5) - 0.25;
	standsOut = 0.00012 * twill * fine;
	c *= (1.0 + 0.25 * twill * fine) * (0.94 + 0.12 * cityNoise(r.xz * 55.0 + r.y * 40.0));
	// Worn caps are paler along their edges.
	float worn = 0.35 * fract(vSeed * 19.1);
	if (peak) {
		float out_ = length(vec2(r.x * 0.62, r.z + 0.012));
		float rows = abs(fract(out_ * 150.0) - 0.5) / 150.0;
		c *= 1.0 - 0.3 * seamAt(rows, 0.0006, px);
		return mix(c, c * 1.3 + 0.03, worn * smoothstep(0.15, 0.17, out_));
	}
	float round_ = atan(r.x, 0.006 - r.z), wide = length(vec2(r.x, r.z - 0.006));
	float sector = round_ / 1.0471976;
	float off = abs(sector - floor(sector + 0.5)) * 1.0471976 * wide;
	float stitched = seamAt(off - 0.0042, 0.0005, px) * step(0.35, fract(r.y * 330.0) + smoothstep(0.0004, 0.0012, px));
	c *= 1.0 - 0.45 * seamAt(off, 0.0009, px);
	c = mix(c, c * 1.35 + 0.02, 0.6 * stitched);
	standsOut -= 0.0009 * smoothstep(0.0028, 0.0, off) * near;
	// A hole for air in every panel, sewn round, and the button on top.
	vec2 hole = vec2((abs(fract(sector) - 0.5)) * 1.0471976 * wide, r.y - 1.752);
	c = mix(c, c * 0.12, (1.0 - smoothstep(0.0013, 0.0019, length(hole))) * near);
	c = mix(c, c * 1.3 + 0.015, smoothstep(0.0008, 0.0002, abs(length(hole) - 0.0028)) * near);
	standsOut += 0.0024 * smoothstep(0.0085, 0.006, wide) * step(1.76, r.y);
	c *= 1.0 - 0.45 * seamAt(wide - 0.0085, 0.001, px) * step(1.76, r.y);
	return c;
}
vec3 tweedPaint(vec3 c, vec3 r, float px) {
	float near = 1.0 - smoothstep(0.0004, 0.0012, px);
	// Herringbone in brown, grey or a dark green, never loud.
	float kind = fract(vSeed * 41.7);
	vec3 wool = kind < 0.4 ? vec3(0.11, 0.092, 0.07) : kind < 0.75 ? vec3(0.09, 0.092, 0.095) : vec3(0.05, 0.062, 0.048);
	vec2 at = vec2(atan(r.x, 0.006 - r.z) * 0.085, length(r.xz) + r.y);
	float turn = abs(fract(at.x * 60.0) - 0.5) * 2.0;
	float bone = 0.5 + 0.5 * sin(6.28318 * (at.y * 250.0 + turn * 2.6));
	float fleck = mix(0.5, cityNoise(at * 900.0), near), cloud = cityNoise(at * 70.0) - 0.5;
	c = mix(wool, c, 0.15) * mix(1.0, 0.7 + 0.55 * bone + 0.3 * (fleck - 0.5), near) * (1.0 + 0.25 * cloud);
	standsOut = near * 0.0002 * (bone + fleck);
	clothy = 1.0;
	gloss = 0.95;
	return c;
}
vec3 strawPaint(vec3 c, vec3 r, float px) {
	float near = 1.0 - smoothstep(0.0007, 0.0024, px);
	float round_ = atan(r.x, 0.006 - r.z), wide = length(vec2(r.x, r.z - 0.006));
	bool isBrim = wide > 0.104 || r.y < 1.705;
	// The ribbon round the crown has the wearer's own colour.
	if (!isBrim && r.y < 1.738 + 0.004 * cos(round_)) {
		float ribs = abs(fract(r.y * 700.0) - 0.5);
		standsOut = 0.00012 * ribs * near;
		gloss = 0.5;
		return c * (0.9 + 0.2 * ribs * near);
	}
	float row_ = (isBrim ? wide : r.y * 0.8 - wide * 0.6) * 210.0;
	float lean = fract(row_) - 0.5, plait = round_ * 95.0;
	float weave = sin(plait * 1.0 + lean * 5.0 * sign(fract(floor(row_) * 0.5) - 0.25));
	float light = cityHash(vec2(floor(row_), floor(plait * 0.32))) - 0.5;
	standsOut = near * (0.0007 * (1.0 - 4.0 * lean * lean) + 0.0004 * weave);
	vec3 straw = mix(vec3(0.6, 0.43, 0.22), vec3(0.68, 0.56, 0.37), fract(vSeed * 7.7));
	straw *= (1.0 + near * (0.16 * weave + 0.22 * light)) * (1.0 - 0.4 * near * smoothstep(0.32, 0.5, abs(lean)));
	gloss = 0.6;
	return straw;
}
/** All that is worn on a head, by what it says it is made of. */
vec3 hatPaint(vec3 c, vec3 r, float px) {
	skyHere = mix(0.25, 1.0, vShade);
	gloss = 0.86;
	if (vCode == ${re.knit}) return knitPaint(c, r, px);
	if (vCode == ${re.tweed}) return tweedPaint(c, r, px);
	if (vCode == ${re.straw}) return strawPaint(c, r, px);
	return capCloth(c, r, px, vCode == ${re.peak});
}

/** Turns the normal by how \`standsOut\` changes from pixel to pixel, without a texture. */
vec3 shaped(vec3 n) {
	// A strip of hair is lit from outside, whichever side of it one sees.
	if (hairy > 0.5 && isTuft() && !gl_FrontFacing) n = -n;
	vec3 across = dFdx(-vViewPosition), up = dFdy(-vViewPosition);
	vec3 a = cross(up, n), b = cross(n, across);
	float area = dot(across, a);
	vec3 lean = sign(area) * ((dFdx(standsOut) + foldLean.x) * a + (dFdy(standsOut) + foldLean.y) * b);
	// No fold is steeper than cloth can lie, whatever a pixel at the rim of a body says.
	float most = abs(area) * 0.9;
	lean *= min(1.0, most / max(length(lean), 1e-12));
	return normalize(max(abs(area), 1e-12) * n - lean);
}
`,ra=`
	vec3 cloth = vTint;
	float personPx = max(length(fwidth(vRest)), 1e-5);
	// Light finds its way under arms and chins too.
	skyHere = 0.42 + 0.58 * vShade;
	if (vPaint < 0.9) {
		cloth = vRest.y > 1.5 && vLimb.x < 0.5 ? facePaint(vTint, vRest, personPx) : limbPaint(vTint, vRest, personPx);
		diffuseColor.a = covered;
	} else if (vPaint < 1.9985) {
		skyHere = 1.0;
		vec3 own = isBeard() ? beardHair(vTint, vRest) : pepper(vTint, vRest, personPx);
		cloth = isTuft() ? lockPaint(own, vRest, personPx) : capPaint(vTint, vRest, personPx);
		diffuseColor.a = covered;
		known = gl_FrontFacing ? 0.5 : 0.85;
		gloss = 0.6;
	} else if (vPaint < 3.9 || (vPaint > 11.5 && vPaint < 12.5)) cloth = clothPaint(vTint, vRest, personPx);
	else if (vPaint < 4.9) cloth = shoePaint(vTint, vRest);
	else if (vPaint > 6.9 && vPaint < 7.9 && vCode > 2) cloth = hatPaint(vTint, vRest, personPx);
	else if (vPaint < 7.9) {
		cloth *= 0.88 + 0.24 * cityNoise(vRest.xy * 60.0 + vRest.z * 50.0);
		if (vCode == 2) cloth = bagPrint(cloth, vRest);
		if (vCode == 1 && vRest.y > 1.6) {
			// Knitted ribs run up to the crown, deeper in the turned-up brim.
			float rib = abs(sin(atan(vRest.x, vRest.z - 0.01) * 30.0));
			float seen = 1.0 - smoothstep(0.003, 0.009, personPx);
			standsOut = rib * 0.002 * seen;
			cloth *= mix(1.0, 0.72 + 0.36 * rib, seen) * (1.0 - 0.25 * smoothstep(0.006, 0.0, abs(vRest.y - 1.735)));
		}
		gloss = 0.62;
	} else if (vPaint > 12.5) {
		cloth = eyePaint(vRest);
		skyHere = 0.8;
		known = 0.6;
	} else gloss = mix(0.32, 0.8, smoothstep(0.0012, 0.0035, personPx)); // Far off, thin rims do not glint.
	diffuseColor.rgb = cloth;
`,ia=`
	roughnessFactor = gloss;
`,aa=`normal = shaped(normal);`,oa={most:2.1,from:.02,to:.12},sa=`
	reflectedLight.indirectDiffuse *= 1.0 + ${oa.most.toFixed(2)} * (1.0 - smoothstep(${oa.from.toFixed(3)},
		${oa.to.toFixed(3)}, dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))));
`,ca=`
	// The paving throws light back up at whoever stands on it.
	vec3 upHere = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
	reflectedLight.indirectDiffuse *= skyHere * (1.26 - 0.26 * dot(normal, upHere));
	${sa}
	reflectedLight.indirectSpecular *= skyHere * skyHere;
	reflectedLight.directDiffuse *= mix(1.0, skyHere, 0.35);
${Xi}
${ta}
${Vi}
	known = max(known, max(0.45 * fleshy, 0.4 * clothy));
	reflectedLight.directDiffuse += known * reflectedLight.indirectDiffuse;
	reflectedLight.indirectDiffuse *= 1.0 - known;
`;export{rn as A,Ft as B,Un as C,on as D,Cn as E,Xt as F,zt as G,Vt as H,Wt as I,yt as J,Lt as K,Yt as L,qt as M,Jt as N,an as O,Gt as P,Mt as R,Wn as S,cn as T,It as U,Bt as V,j as W,Rr as _,ia as a,Nr as b,Si as c,fi as d,di as f,V as g,Br as h,aa as i,en as j,tn as k,Fi as l,$r as m,oa as n,sa as o,ui as p,xt as q,ca as r,na as s,ra as t,xi as u,U as v,_n as w,z as x,kr as y,Pt as z};