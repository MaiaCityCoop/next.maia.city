import{C as e,L as t,R as n,k as r,w as i}from"./DPhBEVTz.js";import{s as a,t as o}from"./DogJcMap.js";import{Pt as s,Yn as c,Zn as l,mt as u}from"./BK18iPPK.js";import{n as d}from"./DPuObd7c.js";import{o as f}from"./CQaVnNL0.js";import{n as p}from"./DhXhuvnf.js";import{t as m}from"./B55hUBsM.js";var h=t.reverse,g=([e,t,n])=>{let r=1/Math.hypot(e,t,n);return[e*r,t*r,n*r]},_=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function v(e,t){let n=g([e[0]-t[0],e[1]-t[1],e[2]-t[2]]),r=g([0,-.05,-1]);return g([r[0]-n[0],r[1]-n[1],r[2]-n[2]])}function y(e,t,n=24){let r=v(t.at,t.eye),i=g(_([0,1,0],r)),a=_(r,i),o=(e,o)=>Array.from({length:n+1},(s,c)=>{let l=c%n/n*Math.PI*2,u=n=>Math.sign(n)*Math.abs(n)**(1/t.square)*e,[d,f]=[u(Math.cos(l))*t.half[0],u(Math.sin(l))*t.half[1]];return[0,1,2].map(e=>t.at[e]+i[e]*d+a[e]*f-r[e]*o)}),[s,c]=[.004,t.deep],l=[o(1,0),o(1.04,-s),o(1.1,0),o(1.12,c*.35)];l.push(o(.95,c*.75),o(.6,c),o(1e-4,c*1.04)),e.of(`plastic`,t.motion,t.pivot).grid(l);let u=o(1,0),d=e=>{let r=e/n*Math.PI*2;return[Math.cos(r)*t.bend,Math.sin(r)*t.bend]};e.of(`reverse`,t.motion,t.pivot);for(let r=0;r<n;r+=2)e.quad(t.at,u[r],u[r+1],u[r+2],[[0,0],d(r),d(r+1),d(r+2)])}var[b,x]=[8,48],S=5;function C(e,t,n,r){let[i,a]=[Math.sin(t.yaw),Math.cos(t.yaw)],[o,s]=[t.x-i*14,t.z+a*14],[c,l]=[-a*n,-i*n];for(let n=2.5;n<x;n*=1.12){if(e.free(o+c*n,t.y+2.6,s+l*n,.15,.5))continue;let i=5,[a,u]=[o+c*(n+2.5),s+l*(n+2.5)];for(;i<32&&!e.free(a,t.y+i,u,.15,.5);)i+=2.5;return r.set(n,i)}return r.set(x,S)}var w=new c,T=class{uniforms={uRear:{value:new l(9,9,16,16)},uRearSun:{value:new c(0,1)},uRearLand:p.uLand,uRearFill:p.uFill,uRearBounce:p.uBounce};aim=new l(9,9,16,16);looked=-1;last=-1;update(e,t,n){if(!e)return;let r=Math.floor(t*b);r!==this.looked&&(this.looked=r,(r%2||this.last<0)&&(C(n,e,1,w),this.aim.x=w.x,this.aim.z=w.y),(!(r%2)||this.last<0)&&(C(n,e,-1,w),this.aim.y=w.x,this.aim.w=w.y));let i=t-this.last;this.last=t,this.uniforms.uRear.value.lerp(this.aim,i>0&&i<.5?a(i,.35):1);let o=p.uLightDir.value;this.uniforms.uRearSun.value.set(-o.x*Math.cos(e.yaw)-o.z*Math.sin(e.yaw),o.y)}},ee=`
uniform vec4 uRear;
uniform vec2 uRearSun;
uniform vec3 uRearLand, uRearFill, uRearBounce;
float rearDice(vec2 p) {
	p = fract(p * vec2(0.1031, 0.1130));
	p += dot(p, p.yx + 33.33);
	return fract((p.x + p.y) * p.x * 7.13);
}
/** Into the street behind, from a place on the body along a ray: left, up, ahead. */
vec3 rearView(vec3 from, vec3 r) {
	bool left = r.x > 0.0;
	float d = left ? uRear.x : uRear.y, tall = left ? uRear.z : uRear.w, over = left ? uRear.w : uRear.z;
	float side = d / max(abs(r.x), 1e-4);
	float down = r.y < 0.0 ? from.y / -r.y : 1e5;
	vec3 shade = uRearFill * 0.42 + uRearBounce * 0.35;
	vec3 sun = max(uRearLand - uRearFill, 0.0) / max(uRearSun.y, 0.12);
	vec3 air = uRearFill * mix(1.35, 0.8, clamp(r.y * 2.0, 0.0, 1.0));
	float far = min(side, down);
	vec3 at = from + r * far;
	vec3 seen;
	if (down < side) {
		// The road: worn dark lanes, a dashed line, paler paving towards the houses.
		float paved = smoothstep(0.55, 0.62, abs(at.x) / d);
		float worn = rearDice(floor(at.xz * 3.0)) * 0.012;
		float line = step(abs(at.x - 1.9), 0.07) * step(fract(at.z / 9.0), 0.4);
		vec3 own = mix(vec3(0.06 + worn), vec3(0.2, 0.19, 0.18) + worn, paved) + line * 0.4;
		float by = uRearSun.x > 0.0 ? uRear.x - at.x : uRear.y + at.x;
		float roof = uRearSun.x > 0.0 ? uRear.z : uRear.w;
		float lit = step(roof * abs(uRearSun.x) / max(uRearSun.y, 0.05), by);
		seen = own * (shade * 1.5 + sun * uRearSun.y * lit);
	} else if (at.y < tall) {
		// Houses of fourteen metres, each in its own plaster, storeys of windows, shops below.
		float house = floor(at.z / 14.0) + (left ? 0.0 : 57.0);
		float tint = rearDice(vec2(house, 3.0));
		vec3 own = tint < 0.3 ? vec3(0.62, 0.55, 0.4) : tint < 0.55 ? vec3(0.6, 0.58, 0.54)
			: tint < 0.8 ? vec3(0.55, 0.44, 0.33) : vec3(0.42, 0.44, 0.45);
		own *= 0.85 + 0.3 * rearDice(vec2(house, 8.0));
		vec2 cell = vec2(at.z / 2.4, at.y / 3.5), in_ = abs(fract(cell) - 0.5);
		float fine = max(fwidth(cell.x), fwidth(cell.y));
		float window = smoothstep(0.27, 0.23, in_.x) * smoothstep(0.32, 0.28, in_.y);
		window = mix(window, 0.24, clamp(fine * 1.6 - 0.3, 0.0, 1.0));
		if (tall < ${S}.5) { own = vec3(0.05, 0.08, 0.03); window = 0.0; }
		float to = left ? -uRearSun.x : uRearSun.x;
		float edge = over - (uRear.x + uRear.y) * uRearSun.y / max(to, 1e-3);
		vec3 light = shade + sun * max(to, 0.0) * smoothstep(edge - 0.3, edge + 0.3, at.y);
		seen = mix(own, vec3(0.05), window) * light;
		float home = step(0.62, rearDice(floor(cell) + house));
		seen += window * home * vec3(1.0, 0.7, 0.38) * uNight * uLamps * 0.1;
	} else seen = air;
	return mix(seen, air, 1.0 - exp(-far / 700.0)) * 0.86;
}
`,E=`
if (stuff == ${h}) {
	vec3 see = normalize(vSeen);
	vec3 n = normalize(cross(dFdx(vBody), dFdy(vBody)));
	n = faceforward(n, see, n);
	// The glass bulges a little towards its rim.
	vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), n));
	n = normalize(n + across * vPaper.x + cross(n, across) * vPaper.y);
	outgoingLight = rearView(vBody, reflect(see, n));
}
#include <opaque_fragment>
`,D=142,O=[`#fff4e2`,`#f2f6ff`,`#ff9a2a`,`#ff2a12`,`#2f7dff`,`#8a94a3`,`#1b2430`,`#5fd08a`],k=[`light`,`white`,`amber`,`red`,`blue`,`grey`,`night`,`green`];function A(e,t,n,r,i,a,o=`still`,s){let c=[(k.indexOf(t)+.5)/k.length,.5];e.of(`display`,o,s).quad(n,r,i,a,[c,c,c,c])}function j(){let e=r([]);if(!e)return null;let t=e.image,n=t.getContext(`2d`),[i,a]=[t.width/4,t.height/80],o=i*2/O.length;O.forEach((e,t)=>{n.fillStyle=e,n.fillRect(t*o,D/2*a,o,a)}),n.fillStyle=`#f2b400`,n.fillRect(0,79*a,i,a),e.needsUpdate=!0;for(let t of f(e,d.side));return e}var M,N=()=>M??=j(),P=.2,F=[.56,.335,.24],I=`
#include <aomap_fragment>
if (lamp(128.0)) {
	// Little of the sky is seen from the floor of a car, much from beside its windows.
	float under = mix(0.3, 0.72, smoothstep(0.35, 1.45, vBody.y));
	reflectedLight.indirectDiffuse *= under;
	reflectedLight.indirectSpecular *= under * 0.7;
	// What falls through the windows lights the floor and the seats, and they light the ceiling.
	vec3 day = vec3(0.0);
#if NUM_HEMI_LIGHTS > 0
	day += hemisphereLights[0].skyColor + hemisphereLights[0].groundColor;
#endif
#ifdef USE_ENVMAP
	day += getIBLIrradiance(normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
#endif
	reflectedLight.indirectDiffuse += diffuseColor.rgb * RECIPROCAL_PI * day * ${P};
}
`,L=`
roughnessFactor = look.a;
if (lamp(128.0) && (stuff == ${t.plastic} || stuff == ${t.leather})) {
	bool hide = stuff == ${t.leather};
	diffuseColor.rgb = max(diffuseColor.rgb, hide ? vec3(0.062, 0.058, 0.055) : vec3(0.038, 0.039, 0.042));
	roughnessFactor = hide ? 0.58 : 0.86;
}
`,R=(e,t,n)=>{if(!e.includes(t))throw Error(`the vehicles' shader no longer has "${t}"`);return e.replace(t,n)};function z(e,n){let r=i(e),{material:a}=r;a.side=2,r.paper.value=N();let o=a.onBeforeCompile.bind(a);a.onBeforeCompile=(e,r)=>{o(e,r);let i=e.uniforms.uLooks.value[t.skin];i.set(...F,i.w);let a=e.fragmentShader;a=R(a,`(lamp(64.0) ? 1.0 : 0.25)`,`(lamp(128.0) ? 0.0 : lamp(64.0) ? 1.0 : 0.25)`),a=R(a,`citySoaked = uWet`,`citySoaked = (lamp(128.0) ? 0.0 : 1.0) * uWet`),a=R(a,`* step(1.0, vPaint.w)`,`* 0.0`),a=R(a,`roughnessFactor = look.a;`,L),Object.assign(e.uniforms,n.uniforms),a=R(a,`void main() {`,`${ee}\nvoid main() {`),a=R(a,`#include <opaque_fragment>`,E),e.fragmentShader=R(a,`#include <aomap_fragment>`,I)};let s=a.customProgramCacheKey();return a.customProgramCacheKey=()=>`garage ${s}`,r}function B(n){let r=e(n,new u({depthPacking:s})),i=r.onBeforeCompile.bind(r);return r.onBeforeCompile=(e,n)=>{i(e,n),e.fragmentShader.includes(`vStuff`)||(e.fragmentShader=R(R(e.fragmentShader,`#include <common>`,`#include <common>
flat varying float vStuff;`),`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
			if (abs(vStuff - ${t.glass}.0) < 0.5 || abs(vStuff - ${t.pane}.0) < 0.5) discard;`))},r.customProgramCacheKey=()=>`garage shadow`,r}var V=2.1,H=240/3.6,U=e=>-2.1+2*V*Math.min(Math.abs(e)/H,1);function W(e,t,n,r=99,i=`still`,a=[0,0,0]){for(let o=0;o<=24;o++){let s=-2.1+o/24*2*V,c=o%4==0,l=n*(c?.027:.015),u=(e,n)=>t(Math.sin(s)*e+Math.cos(s)*n,Math.cos(s)*e-Math.sin(s)*n),d=o>r?`red`:`white`,f=n*(c?.8:.9);A(e,d,u(f,l),u(n,l),u(n,-l),u(f,-l),i,a)}}function G(){let e=new n;return A(e,`red`,[.0011,-.006,0],[4e-4,.032,0],[-4e-4,.032,0],[-.0011,-.006,0]),e.of(`plastic`).egg([0,0,-5e-4],[.005,.005,.0015],12,5),e}var K=[0,.31,.755],q=[0,.31,-.755],J=[0,.86,.43];function Y(e){let t=new n,r=e?7:14;return X(t,K,.31,.055,`front`,e),X(t,q,.31,.082,`wheel`,e),Z(t,r),Q(t,r),ne(t,r,e),t}function X(e,t,n,r,i,a){let o=a?14:30,s=[[-.72,n-.115],[-1,n-.07],[-.62,n-.018],[0,n],[.62,n-.018],[1,n-.07],[.72,n-.115]],c=e=>e.map(([e,n])=>Array.from({length:o+1},(i,a)=>{let s=a%o/o*Math.PI*2;return[t[0]+e*r,t[1]+Math.sin(s)*n,t[2]+Math.cos(s)*n]}));e.of(`tyre`,i,t).grid(c(s)),e.of(`rim`,i,t).grid(c([[.72,n-.115],[.6,n-.135],[-.6,n-.135],[-.72,n-.115]]));for(let r=0;r<5;r++)for(let i of[-.13,.13]){let a=r/5*Math.PI*2+i,o=(e,n)=>[t[0],t[1]+Math.sin(n)*e,t[2]+Math.cos(n)*e];e.bar(o(.045,a+i),o(n-.13,a),.013,.01,5)}e.bar([t[0]-.06,t[1],t[2]],[t[0]+.06,t[1],t[2]],.05,.05,12,!0);let l=i===`front`?[-.085,.085]:[.1];e.of(`steel`,i,t);for(let n of l)e.bar([t[0]+n-.0025,t[1],t[2]],[t[0]+n+.0025,t[1],t[2]],.15,.15,24,!0)}function Z(e,t){e.of(`steel`).egg([0,.4,.06],[.15,.17,.24],t,8,2);for(let n of[-1,1])e.of(`grey`).bar([n*.12,.42,.1],[n*.3,.44,.1],.085,.09,t,!0),e.of(`steel`).egg([n*.335,.445,.1],[.055,.075,.09],t,6,1.6),e.of(`chrome`).bar([n*.3,.38,.16],[n*.2,.24,.2],.021,.021,8).bar([n*.2,.24,.2],[n*.13,.2,-.3],.021,.021,8),e.of(`plastic`).bar([n*.2,.3,-.16],[n*.3,.3,-.16],.014,.014,6,!0);e.of(`chrome`).bar([-.13,.2,-.3],[-.19,.36,-.86],.03,.055,14,!0),e.of(`steel`).bar([.06,.34,-.1],[.1,.31,-.755],.04,.034,8,!0).bar([.08,.66,.36],[.1,.5,-.2],.018,.018,6).bar([-.08,.66,.36],[-.1,.5,-.2],.018,.018,6).bar([.09,.62,-.1],[.08,.76,-.66],.015,.013,6).bar([-.09,.62,-.1],[-.08,.76,-.66],.015,.013,6)}function Q(e,t){e.of(`paint`).egg([0,.86,.12],[.165,.135,.29],t+2,10,1.45),e.of(`chrome`).bar([0,.985,.16],[0,1,.16],.036,.034,14,!0),e.of(`leather`).egg([0,.81,-.28],[.145,.055,.24],t,6,1.8).egg([0,.85,-.58],[.12,.05,.19],t,6,1.8),e.of(`paint`).egg([0,.8,-.78],[.09,.045,.13],t,5,1.7),e.of(`taillight`).box([-.055,.795,-.925],[.055,.825,-.905]),e.of(`plastic`).bar([0,.78,-.84],[0,.55,-1],.03,.022,6).bar([-.12,.7,-.92],[.12,.7,-.92],.008,.008,5),e.of(`left`).egg([.13,.7,-.92],[.025,.018,.02],8,5),e.of(`right`).egg([-.13,.7,-.92],[.025,.018,.02],8,5),e.of(`plate`).quad([-.1,.46,-1.01],[-.1,.62,-1],[.1,.62,-1],[.1,.46,-1.01],[[1,0],[1,1],[0,1],[0,0]])}var $={left:.062,up:1.0345,ahead:.4655},te={eye:o.motorcycle.eye,half:[.062,.043],square:1.8,deep:.03,bend:.06,motion:`fork`,pivot:J};function ne(e,t,n){let r=t=>e.of(t,`fork`,J);for(let e of[-.1,.1])r(`steel`).bar([e,.31,.755],[e,.62,.59],.028,.028,t),r(`chrome`).bar([e,.6,.6],[e,.97,.42],.021,.021,t);r(`plastic`).bar([-.12,.94,.43],[.12,.94,.43],.022,.022,8,!0).egg([0,.63,.74],[.06,.02,.17],t,5,1.6),r(`plastic`).egg([0,.86,.58],[.1,.1,.085],t+2,8),r(`headlight`).egg([0,.86,.62],[.085,.085,.055],t+2,8);for(let i of[-.062,.062])r(`plastic`).bar([i,1,.5],[i,1.03,.47],.055,.052,t+2,!0),r(`glass`).bar([i,1.03,.47],[i,1.032,.468],.046,.046,t+2,!0),n||W(e,(e,t)=>[i-e,$.up+.002+t*Math.SQRT1_2,$.ahead-.002+t*Math.SQRT1_2],.036,i>0?99:19,`fork`,J);for(let i of[-1,1])r(`chrome`).bar([0,.99,.4],[i*.16,1.02,.4],.0115,.0115,8).bar([i*.16,1.02,.4],[i*.27,1.07,.35],.0115,.0115,8),r(`plastic`).bar([i*.27,1.07,.35],[i*.41,1.065,.29],.0165,.0175,10,!0),r(`steel`).bar([i*.27,1.065,.38],[i*.41,1.06,.35],.006,.005,5,!0),r(`chrome`).bar([i*.25,1.07,.36],[i*.32,1.24,.35],.006,.006,6),y(e,{...te,at:[i*.34,1.27,.34]},t*2),n||r(i>0?`left`:`right`).egg([i*.19,.84,.52],[.026,.018,.022],8,5)}function re(e){let t=new n;for(let n of[-1,1]){let r=[n*.2,1.4,-.16],i=[n*.38,1.17,.06];e||t.of(`shirt`).bar(r,i,.062,.05,18,!0);let a={at:[n*.34,1.0675,.32],out:[0,.94,-.34]};m(t,{...a,along:[-n*.92,.01,.39],away:[0,.34,.94]},i,`leather`,.004);let o=[n*.24,.8,.14];t.of(`trousers`).bar([n*.1,.88,-.28],o,.09,.068,16,!0).bar(o,[n*.24,.4,-.14],.066,.046,16,!0),t.of(`leather`).egg([n*.25,.33,-.1],[.045,.05,.13],9,6,1.5)}return e||(t.of(`shirt`).egg([0,1.17,-.24],[.2,.32,.14],32,20,1.4),t.of(`leather`).egg([0,1.62,-.1],[.125,.145,.15],44,30,1.1),t.of(`steel`).bar([-.06,1.505,-.15],[.06,1.505,-.15],.012,.012,10,!0),t.of(`glass`).egg([0,1.62,-.03],[.1,.055,.095],28,14,1.3),t.of(`shirt`).bar([0,1.4,-.17],[0,1.52,-.12],.075,.062,18,!0)),t}export{U as a,D as c,A as d,T as f,re as i,B as l,J as n,G as o,y as p,Y as r,W as s,$ as t,z as u};