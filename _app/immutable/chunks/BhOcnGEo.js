import{A as e,B as t,C as n,Ft as r,G as i,Mn as a,Vn as o,W as s,Xn as c,_n as l,_t as u,c as d,ft as f,it as p,mt as m,rt as h,s as g}from"./BK18iPPK.js";import{E as _,S as v,_ as y,a as b,d as x,h as S,i as C,p as ee,r as te,u as ne,y as w}from"./DJ_VV85j.js";import{n as re,r as ie}from"./CKoVIzmj.js";import{A as T,C as ae,D as E,E as oe,F as D,M as O,N as k,O as A,P as se,S as ce,T as le,b as ue,j,k as M,w as de,x as fe}from"./CR-uVLz2.js";import{a as pe,s as me,v as he}from"./DU9oEMmR.js";import{Dt as ge,Tt as _e,_t as ve,xt as ye,yt as be}from"./DDZCoM02.js";var N=[`bark`,`concrete`,`earth`],P=e=>N.indexOf(e),xe=Uint8Array.from({length:512},(e,t)=>{let n=Math.sin(t%256*91.7+3.1)*43758.5453;return Math.floor((n-Math.floor(n))*256)}),F=(e,t,n)=>xe[xe[xe[e&255]+t&255]+n&255]/255;function Se(e,t,n,r,i){let[a,o]=[e*n,t*r],[s,c]=[Math.floor(a),Math.floor(o)],[l,u]=[a-s,o-c],[d,f]=[l*l*(3-2*l),u*u*(3-2*u)],p=(e,t)=>F(((s+e)%n+n)%n,((c+t)%r+r)%r,i);return j(j(p(0,0),p(1,0),d),j(p(0,1),p(1,1),d),f)}var I=(e,t,n,r,i,a)=>{let[o,s,c]=[0,0,1];for(let l=0;l<a;l++)o+=c*Se(e,t,n<<l,r<<l,i+l*13),s+=c,c*=.55;return o/s};function Ce(e,t,n,r,i){let[a,o]=[e*n,t*r],[s,c]=[Math.floor(a),Math.floor(o)],[l,u]=[9,9];for(let e=s-1;e<=s+1;e++)for(let t=c-1;t<=c+1;t++){let[s,c]=[(e%n+n)%n,(t%r+r)%r],[d,f]=[a-e-F(s,c,i),o-t-F(s,c,i+1)],p=Math.hypot(d,f);p<l?[l,u]=[p,l]:p<u&&(u=p)}return u-l}var we=(e,t)=>{let[n,r]=[I(e,t,6,6,7,3)-.5,I(e,t,24,20,43,3)-.5],[i,a]=[e+.07*n+.03*r,t+.05*n+.03*r],o=k(.02,.42,Ce(i,a,14,4,61)),s=k(0,.3,Ce(i+.01*r,a,27,17,17)),c=I(e,t,60,40,88,3)-.5,l=I(e,t,11,7,5,3);return M(o*(.42+.3*l+.28*s)+.8*c*(.35+.65*o),0,1)};function L(e,t,n,r,i){let[a,o]=[e*n,t*n],[s,c]=[Math.floor(a),Math.floor(o)],l=0;for(let e=s-1;e<=s+1;e++)for(let t=c-1;t<=c+1;t++){let[s,c]=[(e%n+n)%n,(t%n+n)%n];if(F(s,c,r)>i)continue;let u=.12+.5*F(s,c,r+1)**2,[d,f]=[a-e-.2-.6*F(s,c,r+2),o-t-.2-.6*F(s,c,r+3)],p=.6+.8*F(s,c,r+4);l=Math.max(l,1-Math.hypot(d*p,f/p)/u)}return l}var Te={bark:{of:we,steep:3.4},concrete:{of:(e,t)=>{let n=k(0,.5,L(e,t,34,5,.3))+k(0,.6,L(e,t,80,15,.2)),r=I(e,t,64,64,33,3);return M(.62+.3*(I(e,t,5,5,71,4)-.5)+.34*(r-.5)-.4*n)},steep:2.4},earth:{of:(e,t)=>{let n=.5*L(e,t,58,9,.7)**.7+.35*L(e,t,110,29,.8)**.7,r=.55*L(e,t,19,49,.22)**.5,i=.28+.6*(I(e,t,6,6,3,6)-.35);return M(i+Math.max(n*I(e,t,9,9,77,2)*1.3,r*.8))},steep:4.5}};function Ee(e){let{of:t,steep:n}=Te[e],r=new Float32Array(262144);for(let e=0,n=0;e<512;e++)for(let i=0;i<512;i++)r[n++]=t(i/512,e/512);let i=(e,t)=>r[(t+512)%512*512+(e+512)%512],a=new Uint8Array(1048576),o=e=>M(.5+e*n*.5)*255;for(let e=0,t=0;e<512;e++)for(let n=0;n<512;n++,t+=4)a[t]=M(.25+.5*Se(n/512,e/512,9,9,99)+.3*i(n,e))*255,a[t+1]=o(i(n-1,e)-i(n+1,e)),a[t+2]=o(i(n,e-1)-i(n,e+1)),a[t+3]=i(n,e)*255;return a}function De(e){let t=new Uint8Array(1048576*N.length);N.forEach((e,n)=>t.set(Ee(e),n*512*512*4));let i=new n(t,512,512,N.length);return i.format=r,i.type=o,i.wrapS=i.wrapT=l,i.minFilter=p,i.magFilter=h,i.generateMipmaps=!0,i.anisotropy=e,i.needsUpdate=!0,i}var Oe=`
uniform mediump sampler2DArray uGrit;
/** Sunlight that has been through the leaves: under a clear sky the shade is not black. */
uniform float uThrough;
vec3 gritLean = vec3(0.0);
/** Reads a picture and keeps its lean, strength k, along the two directions it lies in. */
vec4 grit(vec2 at, float layer, vec3 right, vec3 up, float k) {
	vec4 t = texture(uGrit, vec3(at, layer));
	gritLean += (right * (t.g - 0.5) + up * (t.b - 0.5)) * 2.0 * k;
	return t;
}
`,ke=`
	normal = normalize(normal + (viewMatrix * vec4(gritLean, 0.0)).xyz);
`,R={uGrit:{value:null},uLeafy:{value:1},uFallen:{value:0},uThrough:{value:0}},z=e=>`kind == ${le[e]}`,Ae=`
varying vec3 vTintS;
varying vec4 vLookS;
varying vec2 vGrain;
varying vec3 vOut;
uniform float uLeafy, uFallen;
${Oe}
float solidLight = 1.0;
float solidRough = 0.9;
float soft(vec2 p) { return cityNoise(p) * 0.6 + cityNoise(p * 2.7 + 9.0) * 0.28 + cityNoise(p * 7.1) * 0.12; }
/** Metres to a line of four corners: the split in the wall. */
float toLine(vec2 p, vec2 a, vec2 b) {
	vec2 d = b - a;
	return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0));
}
float split(vec2 p) {
	vec2 q = p + (vec2(cityNoise(p * 9.0), cityNoise(p * 9.0 + 7.0)) - 0.5) * 0.07;
	float d = min(toLine(q, vec2(0.0, 0.5), vec2(0.3, 0.62)), toLine(q, vec2(0.3, 0.62), vec2(0.55, 0.95)));
	d = min(d, toLine(q, vec2(0.55, 0.95), vec2(0.9, 0.86)));
	return min(d, toLine(q, vec2(0.9, 0.86), vec2(1.5, 0.98)));
}
vec3 concrete(vec3 base, float h, vec3 right, vec3 up, float seed) {
	vec2 g = vGrain + seed;
	vec4 t = grit(g / 1.4, ${P(`concrete`)}.0, right, up, 0.5);
	vec4 fine = grit(g * 2.1, ${P(`concrete`)}.0, right, up, 0.6);
	vec3 c = base * (0.4 + 0.75 * t.r + 0.9 * (fine.a - 0.6)) * (0.8 + 0.4 * cityNoise(g * vec2(23.0, 5.0)));
	float side = 1.0 - abs(vOut.y);
	// Boards of the old mould: a thin line every half metre, and an upright one now and then.
	float level = abs(fract(h / 0.52 + 0.02 * soft(g)) - 0.5) * 0.52;
	c *= 1.0 - 0.4 * side * smoothstep(0.249, 0.256, level) * step(0.35, cityNoise(vec2(floor(h / 0.52), g.x * 0.6)));
	// Rain has run down here for eighty years: black, then a few pale tracks of lime.
	float under = clamp((${x.top.toFixed(2)} - h) * 0.8, 0.0, 1.0);
	float black = smoothstep(0.42, 0.8, soft(vec2(g.x * 2.6, h * 0.16)))
		* (0.35 + 0.65 * smoothstep(0.3, 0.7, soft(vec2(g.x * 9.0, h * 0.5 + 4.0))));
	c *= mix(1.0, 0.3, black * side * under);
	c *= 1.15 + 0.7 * soft(g * vec2(1.6, 0.9) + 60.0);
	float lime = smoothstep(0.7, 0.86, cityNoise(vec2(g.x * 3.7 + 31.0, h * 0.25)));
	c = mix(c, c * 1.55 + 0.01, lime * side * 0.6 * smoothstep(0.35, 0.65, soft(g * 2.0)));
	// Green where it stays damp, deepest low down and below every ledge.
	float damp = smoothstep(0.38, 0.68, soft(g * 0.8 + 3.0) + 0.16 * (1.6 - h) * side);
	c = mix(c, vec3(0.052, 0.056, 0.011) * (0.4 + t.r + fine.a * 0.3), damp * 0.8);
	c = mix(c, vec3(0.075, 0.1, 0.02), smoothstep(0.62, 0.78, soft(g * 5.0) * 0.6 + damp * 0.35) * 0.6);
	return c;
}
vec3 ashlar(vec3 base, float h, vec3 right, vec3 up) {
	vec2 g = vGrain;
	float row = floor(h / 0.44);
	vec2 cell = vec2(g.x / 0.95 + 0.5 * mod(row, 2.0), h / 0.44);
	vec2 in_ = abs(fract(cell) - 0.5) * vec2(0.95, 0.44);
	float side = 1.0 - abs(vOut.y);
	float joint = max(smoothstep(0.462, 0.473, in_.x), smoothstep(0.209, 0.218, in_.y)) * side;
	float own = cityHash(floor(cell) + 3.0);
	vec4 t = grit(g / 1.7 + own, ${P(`concrete`)}.0, right, up, 0.8);
	vec4 fine = grit(g * 1.9, ${P(`concrete`)}.0, right, up, 0.4);
	vec3 c = base * (0.4 + 0.7 * t.r + 0.3 * own + 0.3 * (fine.a - 0.5));
	c *= 1.0 - 0.45 * joint;
	// Soot and algae hang below the cornice; where water runs over it the stone is washed pale.
	float crust = smoothstep(0.36, 0.7, soft(vec2(g.x * 1.1, h * 0.35)) + 0.12);
	c *= mix(1.0, 0.42, crust);
	float washed = smoothstep(0.6, 0.8, cityNoise(vec2(g.x * 2.1 + 5.0, h * 0.18))) * side;
	c = mix(c, base * 1.15 * (0.7 + 0.4 * fine.r), washed * 0.6);
	float moss = smoothstep(0.5, 0.75, soft(g * 1.9 + 8.0) * 0.7 + 0.35 * smoothstep(0.2, 0.9, vOut.y)
		+ 0.12 * smoothstep(1.6, 0.4, h));
	return mix(c, vec3(0.05, 0.062, 0.016) * (0.5 + t.r), moss * 0.7);
}
vec3 timber(vec3 base, vec3 right, vec3 up, float seed) {
	vec2 g = vGrain + seed * 3.0;
	float grain = soft(vec2(g.x * 1.3, g.y * 46.0)), wide = soft(vec2(g.x * 0.5, g.y * 11.0));
	float crack = smoothstep(0.71, 0.8, cityNoise(vec2(g.x * 0.9, g.y * 60.0)));
	vec4 t = grit(g * vec2(0.4, 2.4), ${P(`concrete`)}.0, right, up, 0.35);
	return base * (0.35 + 0.8 * grain * wide * 2.0 + 0.3 * seed) * (0.7 + 0.5 * t.r) * (1.0 - 0.6 * crack);
}
/** Rows of windows, for houses one only sees between trunks. */
vec3 windows(vec3 base, vec2 cell, vec2 size, float h) {
	vec2 in_ = abs(fract(vec2(vGrain.x, h) / cell) - 0.5) * cell;
	float glass = step(in_.x, size.x * 0.5) * step(in_.y, size.y * 0.5);
	float frame = step(in_.x, size.x * 0.5 + 0.12) * step(in_.y, size.y * 0.5 + 0.12) - glass;
	float own = cityHash(floor(vec2(vGrain.x, h) / cell));
	solidRough = mix(0.85, 0.12, glass);
	return mix(base * (1.0 + 0.35 * frame), vec3(0.03, 0.035, 0.04) + 0.1 * step(0.75, own), glass);
}
vec3 built(int kind, vec3 base, float h, vec3 right, vec3 up) {
	float seed = vLookS.w;
	if (${z(`concrete`)}) return concrete(base, h, right, up, 0.0);
	if (${z(`kerb`)}) return concrete(base, 1.0 + 0.6 * h, right, up, 5.0);
	if (${z(`stone`)}) return ashlar(base, h, right, up);
	if (${z(`timber`)}) return timber(base, right, up, seed);
	if (${z(`lath`)}) {
		float grain = soft(vec2(vGrain.x * 60.0 + seed * 40.0, h * 1.5));
		return base * (0.45 + 0.9 * grain) * (0.75 + 0.5 * cityNoise(vec2(seed * 90.0, h * 2.0)));
	}
	if (${z(`steel`)}) {
		float rust = smoothstep(0.45, 0.75, soft(vGrain * vec2(6.0, 22.0) + seed * 30.0));
		solidRough = mix(0.42, 0.85, rust);
		return mix(base, vec3(0.085, 0.036, 0.015), rust * 0.65);
	}
	if (${z(`lime`)}) {
		float course = smoothstep(0.42, 0.44, abs(fract(h / 0.9) - 0.5));
		vec3 c = base * (0.8 + 0.4 * soft(vec2(vGrain.x * 0.5, h * 0.3))) * (1.0 - 0.45 * course);
		vec2 door = abs(vec2(fract(vGrain.x / 9.0) - 0.5, 0.0)) * 9.0;
		return h > 3.4 && h < 6.6 && door.x < 1.1 ? c * (door.x > 0.85 || h > 6.3 ? 1.2 : 0.35) : c;
	}
	if (${z(`office`)}) return windows(base, vec2(2.1, 3.1), vec2(1.5, 1.7), h - 0.6);
	if (${z(`plaster`)}) return windows(base, vec2(3.0, 3.6), vec2(1.2, 2.1), h - 1.2);
	if (${z(`brick`)}) {
		vec2 b = vec2(vGrain.x / 0.25, h / 0.077);
		vec2 at = abs(fract(b + vec2(0.5 * mod(floor(b.y), 2.0), 0.0)) - 0.5);
		vec3 c = base * (0.7 + 0.5 * cityHash(floor(b))) * (at.x > 0.47 || at.y > 0.42 ? 1.35 : 1.0);
		// A white frame with a door or a window every two metres.
		vec2 door = abs(vec2(fract(vGrain.x / 2.1) - 0.5, 0.0)) * 2.1;
		return h > 2.0 && h < 4.0 && door.x < 0.46 ? (door.x > 0.38 || h > 3.9 ? vec3(0.5, 0.48, 0.43) : vec3(0.05, 0.035, 0.028)) : c;
	}
	if (${z(`grove`)}) {
		vec2 g = vGrain;
		float heap = soft(g * 0.35) * 0.6 + soft(g * 1.7) * 0.4 + 0.25 * (cityNoise(g * 5.0) - 0.5);
		vec3 c = mix(base, vec3(0.05, 0.032, 0.016), 1.0 - uLeafy) * smoothstep(0.32, 0.75, heap) * 1.6;
		return c * smoothstep(0.0, 5.0, h);
	}
	if (${z(`paving`)}) {
		// Slabs of granite as in the street, each a shade of its own, with sand in the joints.
		vec2 cell = vec2(vGrain.x / 0.98, vGrain.y / 0.62);
		cell.x += 0.37 * mod(floor(cell.y), 3.0);
		vec2 rim = (0.5 - abs(fract(cell) - 0.5)) * vec2(0.98, 0.62);
		vec4 t = grit(vGrain / 1.3, ${P(`concrete`)}.0, right, up, 0.3);
		float own = cityHash(floor(cell) + 7.0);
		return base * (0.62 + 0.3 * t.r + 0.24 * own + 0.12 * soft(vGrain * 0.4))
			* mix(0.6 + 0.35 * smoothstep(0.004, 0.03, length(fwidth(vGrain))), 1.0, smoothstep(0.003, 0.01 + 0.5 * length(fwidth(vGrain)), min(rim.x, rim.y)));
	}
	if (${z(`gloss`)}) { solidRough = 0.22; return base * (0.88 + 0.2 * soft(vGrain * 6.0)); }
	return base * (0.8 + 0.4 * soft(vGrain * 9.0));
}
`,je=`
	int kind = int(vLookS.x + 0.5);
	float h = vCity.y - (${S.toFixed(3)});
	vec3 outward = normalize(vOut);
	vec3 right = abs(outward.y) > 0.8 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(outward.z, 0.0, -outward.x));
	vec3 up = cross(outward, right);
	vec3 made = built(kind, vTintS * vTintS, h, right, up);
	if (${z(`concrete`)}) {
		// The split runs over the thick foot from its end towards the bridge, and up the end block.
		vec2 spot = vec2(-678.3 - vCity.z, h);
		spot.x = -spot.x;
		float gap = vOut.x < -0.7 ? split(spot) : 9.0;
		gap = min(gap, vOut.x < -0.2 ? min(toLine(spot + 0.03 * cityNoise(spot * 11.0), vec2(-0.1, 1.33), vec2(-0.42, 1.72)),
			toLine(spot, vec2(-0.42, 1.72), vec2(-0.5, 2.0))) : 9.0);
		made *= 1.0 - 0.75 * smoothstep(0.014, 0.003, gap) - 0.3 * smoothstep(0.1, 0.0, gap);
	}
	// Spray keeps everything near the stream wet; above it a dark line stays for the dry days.
	float near = vLookS.z;
	float line_ = 0.62 + 0.3 * (cityNoise(vCity.xz * 1.7) - 0.5) + 0.12 * cityNoise(vec2(vGrain.x * 8.0, 3.0));
	float soaked = max(near * (0.55 + 0.45 * cityNoise(vCity.xz * 2.3 + 4.0)),
		(kind <= 3 ? 1.0 : 0.0) * (1.0 - smoothstep(line_ - 0.22, line_ + 0.1, h)));
	made *= mix(1.0, 0.36, soaked);
	solidRough = mix(solidRough, 0.2 + 0.25 * cityNoise(vCity.xz * 5.0), soaked * step(float(kind), 3.5));
	gritLean *= mix(1.0, 0.5, soaked);
	// Leaves stay lying on ledges, wet ones longest.
	float lies = uFallen * smoothstep(0.75, 0.95, outward.y) * step(float(kind), 3.5) * step(h, 3.0);
	vec2 cell = vCity.xz * 7.0;
	float leaf_ = step(0.72, cityHash(floor(cell))) * step(length(fract(cell) - 0.5), 0.36);
	made = mix(made, vec3(0.17, 0.075, 0.02) * (0.5 + cityHash(floor(cell) + 2.0)), lies * leaf_);
	diffuseColor.rgb = made;
	solidLight = mix(1.0 - (1.0 - vLookS.y) * 0.45, vLookS.y, uLeafy);
	if (vLookS.y < 0.002) diffuseColor.rgb = vec3(0.0);
`;function Me(){let e=new u({roughness:.9});ie(e,{soak:.4,film:.14,head:Ae,colour:je,rough:`roughnessFactor = solidRough;`});let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,R),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
				attribute vec4 tint;
				attribute vec4 look;
				attribute vec2 grain;
				varying vec3 vTintS;
				varying vec4 vLookS;
				varying vec2 vGrain;
				varying vec3 vOut;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
				vTintS = tint.rgb;
				vLookS = vec4(look.x, look.yzw / 255.0);
				vGrain = grain;
				vOut = normal;`),n.fragmentShader=n.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${ke}`).replace(`#include <aomap_fragment>`,Ne)},e.customProgramCacheKey=()=>`eisbach-stone`,e}var Ne=`
	// What comes down between leaves has been through leaves: less blue, dimmer.
	reflectedLight.indirectDiffuse *= (0.25 + 0.75 * solidLight) * (1.0 + uThrough * (1.0 - solidLight))
		* mix(vec3(1.05, 1.0, 0.77), vec3(1.0), smoothstep(0.3, 1.0, solidLight));
	reflectedLight.indirectSpecular *= 0.06 + 0.94 * solidLight * solidLight;
`,Pe=`
varying vec4 vLookB;
varying vec2 vBark;
varying vec3 vOutB;
uniform float uLeafy;
${Oe}
float solidLight = 1.0;
float solidRough = 0.92;
`,Fe=`
	int kind = int(vLookB.z + 0.5);
	vec3 outward = normalize(vOutB);
	vec3 right = normalize(vec3(-outward.z, 0.001, outward.x));
	vec3 up = cross(right, outward);
	float patch_ = cityNoise(vBark * vec2(1.1, 0.5) + vCity.xz * 0.2);
	vec3 made;
	if (kind == 0) {
		vec4 t = grit(vBark / vec2(1.1, 1.5), ${P(`bark`)}.0, right, up, 0.8);
		// Close by each ridge is a stack of small scales.
		vec4 fine = grit(vBark * vec2(3.1, 1.7) + 0.37, ${P(`bark`)}.0, right, up, 0.55);
		vec4 dust = grit(vBark * vec2(2.3, 5.9), ${P(`concrete`)}.0, right, up, 0.35);
		made = mix(vec3(0.02, 0.013, 0.009), vec3(0.215, 0.163, 0.122), t.a * 0.7 + fine.a * 0.3)
			* (0.6 + 0.6 * patch_) * (0.55 + 0.8 * dust.r);
	} else if (kind == 1) {
		vec4 t = grit(vBark / vec2(1.3, 0.7), ${P(`concrete`)}.0, right, up, 0.45);
		// Grey skin with dark upright bands and pale patches of lichen.
		float band = cityNoise(vBark * vec2(9.0, 0.7));
		made = vec3(0.34, 0.31, 0.235) * (0.4 + 0.6 * t.r + 0.3 * patch_) * (0.6 + 0.6 * smoothstep(0.3, 0.7, band));
		made = mix(made, vec3(0.42, 0.42, 0.36), 0.5 * smoothstep(0.66, 0.8, cityNoise(vBark * 6.0 + 3.0)));
	} else if (kind == 2) {
		vec4 t = grit(vBark * vec2(2.2, 1.1), ${P(`bark`)}.0, right, up, 0.7);
		made = mix(vec3(0.06, 0.04, 0.028), vec3(0.34, 0.24, 0.165), t.a) * (0.7 + 0.5 * patch_);
	} else made = vec3(0.06, 0.05, 0.04) * (0.7 + 0.6 * patch_);
	// Moss and algae: thick at the foot, on the side the rain comes from, and where a limb lies.
	float high = vCity.y - (${S.toFixed(3)});
	float side = 0.5 + 0.5 * dot(outward, normalize(vec3(-0.75, 0.35, -0.35)));
	float moss = vLookB.y * smoothstep(0.42, 0.8, side * 0.6 + 0.45 * cityNoise(vBark * vec2(5.0, 1.6))
		+ 0.3 * exp(-max(high - 1.5, 0.0) * 0.5) - 0.12);
	made = mix(made, vec3(0.055, 0.068, 0.016) * (0.45 + 1.1 * cityNoise(vBark * 23.0)), moss * 0.72);
	diffuseColor.rgb = made;
	solidLight = mix(1.0 - (1.0 - vLookB.x) * 0.4, vLookB.x, uLeafy);
`;function Ie(){let e=new u({roughness:.92});ie(e,{soak:.45,film:.35,head:Pe,colour:Fe,rough:`roughnessFactor = solidRough;`});let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,R),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
				attribute vec4 look;
				varying vec4 vLookB;
				varying vec2 vBark;
				varying vec3 vOutB;
				uniform float uTime;
				uniform vec2 uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
				vLookB = vec4(look.xy / 255.0, look.z, look.w / 255.0);
				vBark = uv;
				vOutB = normal;
				{
					// The same nod as the leaves have that hang on it.
					float speed = min(length(uWind), 16.0);
					vec2 to = uWind / max(length(uWind), 0.01);
					float sway = vLookB.w * speed * 0.004 * clamp(position.y + 8.0, 0.0, 14.0);
					transformed.xz += to * sway * sin(uTime * 0.9 + position.x * 0.35 + position.z * 0.21);
				}`),n.fragmentShader=n.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${ke}`).replace(`#include <aomap_fragment>`,Ne)},e.defines={...e.defines,USE_UV:``},e.customProgramCacheKey=()=>`eisbach-bark`,e}var B={x0:872,x1:956,z0:-776,z1:-648,tall:28},V=1,[Le,Re,ze]=[(B.x1-B.x0)/V,(B.z1-B.z0)/V,B.tall/V],Be=Array.from({length:16},(e,t)=>{let n=.12+.86*(t+.5)/16,r=Math.sqrt(1-n*n),i=t*2.39996;return[Math.cos(i)*r,n,Math.sin(i)*r,.25+n]}),Ve=class{grid=new Float32Array(Le*Re*ze);index(e,t,n){let[r,i,a]=[Math.floor((e-B.x0)/V),Math.floor((t-S)/V),Math.floor((n-B.z0)/V)];return r<0||i<0||a<0||r>=Le||i>=ze||a>=Re?-1:(i*Re+a)*Le+r}add([e,t,n],r){let i=this.index(e,t,n);i>=0&&(this.grid[i]+=+r)}light(e,t=[0,1,0]){let n=0,r=0;for(let[i,a,o,s]of Be){let c=Math.max(.35+.65*(i*t[0]+a*t[1]+o*t[2]),.05),l=0;for(let t=.9;t<22;t+=t<6?V:2){let n=this.index(e[0]+i*t,e[1]+a*t,e[2]+o*t);if(n<0)break;l+=this.grid[n]*(t<6?1:2)}n+=Math.exp(-l*.34)*s*c,r+=s*c}return r?Math.min(n/r,1):1}},H={uSheet:{value:null},uLoss:{value:0},uFew:{value:.4},uLeafy:{value:1},uTime:re.uTime,uWind:re.uWind},He=`
attribute vec4 iPlace;
attribute vec4 iLie;
attribute vec4 iFace;
attribute vec4 iLook;
attribute vec4 iTint;
uniform float uTime, uLoss, uFew, uLeafy;
uniform vec2 uWind;
`,Ue=`
	float cardRank = iLook.z / 255.0, cardLuck = iLook.w / 255.0;
	#ifdef CARD_SHADOW
		float cardLoss = 1.0;
	#else
		float cardLoss = uLoss;
	#endif
	// Cards shrink away one after the other, and those that stay grow to cover the crown.
	float cardShare = mix(1.02, uFew, cardLoss);
	float cardSize = iPlace.w * clamp((cardShare - cardRank) / 0.03 + step(cardRank, uFew), 0.0, 1.0)
		* mix(1.0, 1.45, cardLoss);
	vec3 cardAlong = normalize(iLie.xyz), cardFace = normalize(iFace.xyz);
	vec3 cardSide = normalize(cross(cardAlong, cardFace));
	vec3 plantAt = cardSide * position.x * cardSize + cardAlong * position.y * cardSize;
	{
		// Gusts run through the wood; a loose spray nods on its twig and trembles.
		float speed = min(length(uWind), 16.0);
		vec2 to = uWind / max(length(uWind), 0.01);
		float gust = 0.55 + 0.45 * sin(uTime * 0.7 - dot(iPlace.xz, to) * 0.09 + iPlace.y * 0.05);
		float nod = sin(uTime * (1.3 + cardLuck) + cardLuck * 40.0 + iPlace.x * 0.7);
		float shiver = sin(uTime * (5.0 + 3.0 * cardLuck) + position.x * 5.0 + cardLuck * 90.0);
		float loose = iLie.w * speed * position.y * cardSize;
		plantAt += cardFace * loose * (0.014 * nod * gust + 0.005 * shiver);
		plantAt.xz += to * loose * 0.012 * gust;
		float sway = iLie.w * speed * 0.004 * clamp(iPlace.y + 8.0, 0.0, 14.0);
		plantAt.xz += to * sway * sin(uTime * 0.9 + iPlace.x * 0.35 + iPlace.z * 0.21);
	}
	plantAt += iPlace.xyz;
	if (iFace.w > 0.5) {
		// This one has let go: it sinks from its crown to the ground again and again, each in its own
		// time, rocking, and the wind takes it along.
		float fall = fract(uTime * (0.075 + 0.05 * cardLuck) + cardLuck * 17.0);
		float rock = uTime * (2.1 + cardLuck) + cardLuck * 50.0;
		plantAt.y -= fall * iFace.w * 14.0;
		plantAt.xz += vec2(sin(rock), cos(rock * 0.8)) * 0.35 + uWind * fall * 0.9;
	}
	vec3 plantUp = cardFace;
	vCard = vec3(position.x + 0.5, 1.0 - position.y, iLook.x);
`,We=`
	vec4 cardTexel = texture(uSheet, vCard, -1.1);
	vec2 cardStep = max(abs(dFdx(vCard.xy)), abs(dFdy(vCard.xy))) * 512.0;
	float cardMip = max(log2(max(max(cardStep.x, cardStep.y), 1e-4)) - 1.1, 0.0);
	// What has fallen is left out; from afar, where a picture holds only averages, a share of it.
	float cardOrder = cardTexel.b;
	float cardLeaf = smoothstep(0.03, 0.05, cardOrder);
	float cardHung = mix(1.0 - smoothstep(vCardTint.a - 0.02, vCardTint.a + 0.02, cardOrder),
		vCardTint.a, smoothstep(1.5, 4.0, cardMip));
	float cardKeep = mix(1.0, vCardTint.a > 0.99 ? 1.0 : cardHung, cardLeaf);
	// Smaller copies of a picture thin out, so the mask is raised again.
	float cardMask = cardTexel.a * cardKeep * (1.0 + cardMip * 0.1);
`,Ge=`
uniform mediump sampler2DArray uSheet;
uniform float uLeafy;
varying vec3 vCard;
varying vec4 vCardTint;
varying vec2 vCardLight;
varying vec3 vFacing;
vec3 plantUpward = vec3(0.0, 1.0, 0.0);
vec3 plantLying = vec3(0.0, 1.0, 0.0);
float plantLeaf = 0.0;
float plantLight = 1.0;
float cardShine = 0.46;
float cardGlow = 1.0;
${pe}
#define vUpward plantLying`,Ke=`
${We}
// No two sprays carry the same leaves: each has lost others to snails and wind.
float cardHole = step(fract(cardTexel.g * 17.0 + vCardLight.y * 9.0), 0.36) * cardLeaf;
cardMask *= 1.0 - cardHole * (1.0 - smoothstep(1.8, 3.6, cardMip)) * step(vCard.z, 5.5);
vec3 cardFlat = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
// A card seen from its edge would be a green blade.
cardMask *= smoothstep(0.06, 0.24, abs(dot(cardFlat, normalize(vViewPosition))));
// Leaves have an edge; twigs are finer than a pixel and stay a haze.
cardMask = mix(min(cardMask * 1.35, 1.0),
	clamp((cardMask - 0.46) / max(fwidth(cardMask), 0.03) + 0.5, 0.0, 1.0), cardLeaf);
if (cardMask < 0.05) discard;
float cardOwn = cardTexel.g, cardTurn = cardOwn * 43.0;
plantLeaf = cardLeaf;
// Leaves turn their upper side to the light, each a little beside it.
plantUpward = normalize(vFacing + vec3(cos(cardTurn), 0.0, sin(cardTurn)) * 0.55 * cardLeaf
	+ vec3(0.0, 0.35, 0.0));
plantLight = mix(1.0 - (1.0 - vCardLight.x) * 0.35, vCardLight.x, uLeafy);
vec3 green = vCardTint.rgb * vCardTint.rgb * min(0.09 + 3.4 * cardTexel.r * cardTexel.r, 2.1);
green *= vec3(0.9 + 0.28 * fract(cardOwn * 7.0), mix(0.94, 0.86, uLeafy), mix(1.0, 1.7, uLeafy));
// Here and there one turns its wax to the sky.
green += vec3(0.07, 0.078, 0.062) * step(0.84, fract(cardOwn * 29.0)) * vCardLight.x
	* step(vCard.z, 8.5);
// A leaf lets half the sky through that falls on it from above, so where the wood opens
// to the water it glows; deep inside nothing is left to glow.
cardGlow = mix(1.0, mix(2.3, 4.0, smoothstep(0.1, 0.6, vCardLight.x)), uLeafy * uLeafy);
cardGlow = mix(1.0, cardGlow, cardLeaf);
vec3 wood = vec3(0.072, 0.05, 0.03) * (0.4 + cardTexel.r);
diffuseColor = vec4(mix(wood, green, cardLeaf), cardMask);
if (vCard.z > 10.5) diffuseColor.rgb = vCardTint.rgb * vCardTint.rgb;
cardShine = mix(0.8, 0.34 + 0.24 * fract(cardOwn * 13.0), cardLeaf);
plantLying = plantLies(mix(0.25 + 0.3 * uSnow, abs(vFacing.y) * 0.75 + 0.1 * uSnow, cardLeaf));`;function qe(){let e=new u({roughness:.46,side:2});e.alphaToCoverage=!0,me(e,{soak:.2,film:.3,head:Ge,colour:Ke,rough:`roughnessFactor = cardShine;`},`eisbach-leaves`,{head:`${He}
				varying vec3 vCard;
				varying vec4 vCardTint;
				varying vec2 vCardLight;
				varying vec3 vFacing;`,place:`${Ue}
				vCardTint = iTint;
				vCardLight = iLook.yw / 255.0;
				vFacing = plantUp;
				// Looked up from the sunny side of its own spray, or a leaf would shade itself.
				float plantClear = 0.25;`});let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,H),n.fragmentShader=n.fragmentShader.replace(`vec3 totalDiffuse =`,`reflectedLight.indirectDiffuse *= cardGlow;
	reflectedLight.directDiffuse *= 0.5;
	vec3 totalDiffuse =`)},e.customProgramCacheKey=()=>`eisbach-leaves`,e}function Je(){let e=new m({side:2});return e.defines={CARD_SHADOW:1},e.onBeforeCompile=e=>{Object.assign(e.uniforms,H),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${He}\nvarying vec3 vCard;\nvarying vec4 vCardTint;`).replace(`#include <begin_vertex>`,`${Ue}\n vCardTint = iTint;\n vec3 transformed = plantAt;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform mediump sampler2DArray uSheet;
varying vec3 vCard;
varying vec4 vCardTint;`).replace(`#include <map_fragment>`,`${We}\n if (cardMask < 0.42) discard;`)},e.customProgramCacheKey=()=>`eisbach-leaves-depth`,e}var Ye=e=>Math.round(Math.min(Math.max(e,0),1)*255),U=(e,t,n)=>`rgb(${Ye(e)},${Ye(t)},${Ye(n)})`,W=(e=>t=>{t.moveTo(0,0),t.bezierCurveTo(-.324,.08,-.378,.52,-.108,.84),t.quadraticCurveTo(-.05,.92,0,1),t.quadraticCurveTo(.05,.92,e*.3,.84),t.bezierCurveTo(e*1.05,.52,e*.9,.08,0,0)})(.36),Xe=he.maple.leaf,Ze=he.lime.leaf;function G(e,t,n,r,i,a){let{tone:o,own:s,order:c,dry:l}=a;e.save(),e.translate(n.x,n.y),e.rotate(n.turn),e.scale(r*i,-r),e.beginPath(),t(e),e.fillStyle=U(o,s,c),e.fill(),e.save(),e.clip(),e.fillStyle=U(o*(l?.58:.8),s,c),e.fillRect(0,-1,1,3),e.restore(),e.strokeStyle=U(o*(l?.86:.4),s,c),e.lineWidth=(l?1.4:2.2)/r,e.beginPath(),t(e),e.stroke(),e.strokeStyle=U(o*1.22,s,c),e.lineWidth=1.2/r,e.beginPath(),e.moveTo(0,0),e.lineTo(0,.9),e.stroke(),e.restore()}function K(e,t,n,r,i,a=.1){let o=Math.max(Math.round(r/14),3),s=[],{x:c,y:l,turn:u}=n;for(let n=0;n<o;n++){u+=t.swing()*a+(n%2?.05:-.05);let[d,f]=[c+Math.sin(u)*r/o,l-Math.cos(u)*r/o];e.strokeStyle=U(.34+t.next()*.2,0,0),e.lineWidth=Math.max(i*(1-.7*n/o),1.1),e.beginPath(),e.moveTo(c,l),e.lineTo(d,f),e.stroke(),[c,l]=[d,f],s.push({x:c,y:l,turn:u})}return s}function q(e,t,n,r){for(let{seat:i,long:a,wide:o,order:s}of r.sort((e,t)=>t.order-e.order)){let r={x:i.x+Math.sin(i.turn)*a,y:i.y-Math.cos(i.turn)*a};[r.x,r.y,i.x,i.y].some(e=>e<6||e>506)||G(e,n,i,a,o,{tone:.1+.9*t.next()**.9,own:.06+.94*t.next(),order:s})}}var J=[`beech`,`hornbeam`,`maple`,`ash`,`mass`,`thick`,`twigs`,`yew`,`ivy`,`nettle`,`grass`,`wire`,`litter`],Qe=e=>J.indexOf(e);function $e(e,t,n,r){let i=[],a=(e,n)=>e.forEach((a,o)=>{if(o<n||o%r.every)return;let s=r.pairs||o===e.length-1?[-1,1]:[o%(2*r.every)?1:-1];for(let e of s)i.push({seat:{...a,turn:a.turn+e*r.spread*(.75+t.next()*.5)},long:r.long*(.7+t.next()*.45),wide:.62+.42*t.next(),order:.08+.92*t.next()})}),o=K(e,t,{x:256,y:510,turn:0},430.08,5,.09);a(o,6);for(let n=0;n<r.twigs;n++){let i=(n+.6)/r.twigs,s=o[Math.floor(i*.88*o.length)],c=n%2?1:-1,l=512*(.4-.2*Math.abs(i-.35))*(.8+t.next()*.35),u=s.turn+c*(.95-.3*i+t.swing()*.14);a(K(e,t,{...s,turn:u},l,2.6),2)}q(e,t,n,i)}function et(e,t){let n=[],r=K(e,t,{x:256,y:510,turn:0},317.44,6);for(let i=0;i<13;i++){let a=r[Math.floor((i+2)/15*r.length)],o=a.turn+(i%2?1:-1)*(.5+t.next()*.75),s=.1+.9*t.next(),c=K(e,t,{...a,turn:o},120+t.next()*60,1.6,.06);c.forEach((e,r)=>{if(!(r<3))for(let i of r===c.length-1?[-1,0,1]:[-1,1])n.push({seat:{...e,turn:e.turn+i*(.9+t.next()*.3)},long:34+t.next()*12,wide:.8,order:s})})}q(e,t,W,n)}function tt(e,t){let n=[];for(let r=0;r<9;r++){let r=K(e,t,{x:512*(.5+t.swing()*.1),y:509,turn:t.swing()*.95},512*(.55+t.next()*.35),3.4,.12);for(let n=5;n<r.length;n+=3){let i=r[n].turn+(n%2?.8:-.8);if(r.push(...K(e,t,{...r[n],turn:i},60+t.next()*50,1.6).slice(1,9)),r.length>120)break}for(let e of r.slice(6))t.next()<.5&&n.push({seat:{...e,turn:e.turn+t.swing()*1.5},long:20+t.next()*11,wide:.6+t.next()*.5,order:.08+.92*t.next()})}q(e,t,W,n)}function nt(e,t){let n=Array.from({length:34},()=>{let[e,n]=[t.next()*6.3,204.8*Math.sqrt(t.next())];return[256+Math.cos(e)*n,240.64-Math.sin(e)*n*.95]}).sort((e,t)=>e[1]-t[1]);for(let[r,i]of n){K(e,t,{x:r-10,y:i+60,turn:t.swing()*.6},80,1.8,.2);let n=.15+.7*t.next();for(let a=0;a<62;a++){let[a,o]=[t.next()*6.3,Math.sqrt(t.next())],[s,c]=[r+Math.cos(a)*o*58,i+Math.sin(a)*o*27];if(s<16||c<16||s>496||c>496)continue;let l=.5-.5*Math.sin(a)*o;G(e,W,{x:s,y:c,turn:1.6*Math.sign(t.swing())+t.swing()*.9},11+t.next()*8,.75+.4*t.next(),{tone:Math.min(.05+l*(.3+.75*t.next()),1),own:.06+.94*t.next(),order:Math.min(n+t.swing()*.15,1)})}}}function rt(e,t){let n=(r,i,a,o)=>{let s=K(e,t,r,i,a,.13);if(!o)return;let c=o>1?9:4;for(let e=0;e<c;e++){let r=s[Math.floor((e+.8)/(c+.8)*s.length)],l=r.turn+(e%2?1:-1)*(.55+.45*t.next());n({...r,turn:l},i*(.62-.05*e)*(.7+.5*t.next()),a*.6,o-1)}};n({x:256,y:510,turn:t.swing()*.1},430.08,9,2),n({x:256,y:510,turn:.62},281.6,7,1),n({x:256,y:510,turn:-.66},281.6,7,1)}function it(e,t){let n=[],r=K(e,t,{x:256,y:510,turn:0},450.56,4);n.push(...r);for(let i=0;i<17;i++){let a=r[Math.floor((i+1)/19*r.length)],o=a.turn+(i%2?1:-1)*(.8+t.swing()*.2);n.push(...K(e,t,{...a,turn:o},512*(.36-.012*i),2,.14))}for(let r of n)for(let n=0;n<14;n++){let i=r.turn+(n%2?1:-1)*(.7+t.next()*.6),[a,o]=[r.x+t.swing()*8,r.y+t.swing()*8];e.strokeStyle=U(.4+t.next()*.5,.1+t.next()*.9,.06),e.lineWidth=2.4,e.beginPath(),e.moveTo(a,o),e.lineTo(a+Math.sin(i)*17,o-Math.cos(i)*17),e.stroke()}}function at(e,t){let n=[];for(let r=0;r<11;r++){let r={x:512*(.2+.6*t.next()),y:508,turn:t.swing()*.7};for(let i of K(e,t,r,512*(.5+t.next()*.4),2.2,.2))for(let e=0;e<2;e++)n.push({seat:{...i,turn:i.turn+t.swing()*1.6},long:24+t.next()*18,wide:.9+t.next()*.3,order:.06})}q(e,t,Ze,n)}function ot(e,t){let n=[];for(let r=0;r<11;r++){let i={x:50+412*(r+t.next())/11,y:511,turn:0};i.turn=t.swing()*.22;let a=K(e,t,i,512*(.35+t.next()*.55),3,.04);for(let e=3;e<a.length;e+=2)for(let r of[-1,1])n.push({seat:{...a[e],turn:a[e].turn+r*(1.2+t.next()*.6)},long:26+30*(1-e/a.length)+t.next()*10,wide:.75,order:.25+.7*t.next()})}q(e,t,W,n)}function st(e,t){for(let n=0;n<90;n++){let n=60+392*t.next(),[r,i]=[512*(.3+.6*t.next()),t.swing()*130],a=2.4+t.next()*2.6;e.fillStyle=U(.4+t.next()*.55,.05+t.next()*.95,.06),e.beginPath(),e.moveTo(n-a,512),e.quadraticCurveTo(n-a,512-r*.6,n+i,512-r),e.quadraticCurveTo(n+a,512-r*.55,n+a,512),e.fill()}}function ct(e){let t=512/12;e.strokeStyle=U(.5,0,0),e.lineWidth=1.5;for(let n=-12;n<=24;n++)for(let r of[-1,1])e.beginPath(),e.moveTo(n*t,0),e.lineTo(n*t+r*512,512),e.stroke()}function lt(e,t){e.fillStyle=U(.35,0,1),e.fillRect(0,0,512,512);let n=1500;for(let r=0;r<n;r++){let[i,a,o]=[t.next()*512,t.next()*512,t.next()*6.3],s=t.next()<.45?Xe:t.next()<.5?Ze:W,[c,l]=[22+t.next()*20,.55+.5*t.next()],u={tone:.4+.6*t.next(),own:.05+.95*t.next(),order:.98*(1-r/n),dry:!0};for(let t of[i-512,i,i+512])for(let n of[a-512,a,a+512])t>-60&&t<572&&n>-60&&n<572&&(G(e,s,{x:t+1.5,y:n+2.5,turn:o},c*1.04,l,{...u,tone:.16}),G(e,s,{x:t,y:n,turn:o},c,l,u))}}var ut={beech:(e,t)=>$e(e,t,W,{twigs:15,every:1,long:45,spread:.9}),hornbeam:(e,t)=>$e(e,t,W,{twigs:19,every:1,long:37,spread:.95}),maple:(e,t)=>$e(e,t,Xe,{twigs:7,every:4,long:74,spread:.9,pairs:!0}),ash:et,mass:tt,thick:nt,twigs:rt,yew:it,ivy:at,nettle:ot,grass:st,wire:ct,litter:lt};function dt(e){let t=document.createElement(`canvas`);t.width=t.height=512;let i=t.getContext(`2d`,{willReadFrequently:!0});i.lineCap=`round`;let a=new Uint8Array(1048576*J.length);J.forEach((e,t)=>{i.clearRect(0,0,512,512),ut[e](i,new E(t*17+5));let n=i.getImageData(0,0,512,512).data;for(let e=0;e<n.length;e+=4)n[e+3]<24&&n.set([150,128,90],e);a.set(n,t*512*512*4)});let s=new n(a,512,512,J.length);return s.format=r,s.type=o,s.wrapS=s.wrapT=l,s.minFilter=p,s.magFilter=h,s.generateMipmaps=!0,s.anisotropy=e,s.needsUpdate=!0,s}var Y=(e,t,n,r,i=0,a=.55)=>({shade:e,light:t,autumn:n,late:r,winter:i,spring:a}),ft={beech:Y(4151836,7311148,[9728042,8804898],.22,.03),hornbeam:Y(4612894,8165936,[0x9a8032,9205296],.3),maple:Y(3955231,7180080,[0xa27a28,0xa86a22],.16),ash:Y(4876326,8297020,[0xa8a03c,0xc0a838],.08),chestnut:Y(3428378,6126632,[0xa8622a,9194018],.12),shrub:Y(4218911,7771696,[8354868,0xa8963e],.55,.03),hedge:Y(3822112,6126124,[5923112,8026676],.8,.3),yew:Y(1318154,2567954,[1318154,2567954],1,1,1),ivy:Y(1582092,2701844,[1582092,2701844],1,.95,1),herb:Y(2902556,5009960,[5925416,8025136],.45,.05,.6),grass:Y(3954208,7309876,[6056492,8421434],1,.6,.8),twigs:Y(4865328,5917499,[4865328,5917499],1,1,1),wire:Y(1845792,1845792,[1845792,1845792],1,1,1)},X=4;function pt(e,t){let n=ft[e.hue];return e.falls?t===`autumn`:e.layer===`twigs`?e.luck<{spring:.6,summer:.1,autumn:1,winter:1}[t]:t===`spring`?n.spring===1||e.luck<.8:t===`winter`?n.winter>.04||e.luck<n.winter*6:t!==`autumn`||n.late>.5||e.luck<.5}function mt(e,t,n){return n===`spring`?e.spring:n===`summer`?1:n===`winter`?e.winter:e.late>.5?e.late:e.late*1.9*(.35+1.3*(t*5.1%1))}function ht(e,t){let n=ft[e.hue],[r,i]=t===`autumn`?n.autumn:[n.shade,n.light],[a,o]=[se(r),se(i)],s=M((e.light??1)*.55+.08+(e.luck-.5)*.55),[c,l]=[e.luck*7.3%1,.93+.14*(e.luck*3.7%1)],u=[1+.07*(c-.5),1,1-.16*(c-.5)],d=t===`spring`&&n.spring<1?[1.12,1.1,.95]:[1,1,1];return[0,1,2].map(e=>Math.min(j(a[e],o[e],s)*u[e]*d[e]*l,255))}var gt=e=>Math.round(M(e,-1,1)*127),_t=e=>Math.round(M(e)*255),vt=class{list=[];mesh;depth=Je();material=qe();all=0;put(e,t){this.list.push({...e,rank:t.next(),luck:t.next()})}seal(){this.list.sort((e,t)=>e.rank-t.rank);let t=this.list.length,n=new i;n.setAttribute(`position`,new g(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let r=(t,r,i)=>n.setAttribute(t,new s(r,X,i).setUsage(e));r(`iPlace`,new Float32Array(t*X),!1),r(`iLie`,new Int8Array(t*X),!0),r(`iFace`,new Int8Array(t*X),!0),r(`iLook`,new Uint8Array(t*X),!1),r(`iTint`,new Uint8Array(t*X),!0);let o=new c;for(let e of this.list)o.add(new c(...e.at));n.boundingSphere=new a(o.divideScalar(t),75),this.mesh=new f(n,this.material),this.mesh.name=`leaves`,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.customDepthMaterial=this.depth,this.mesh.matrixAutoUpdate=!1;let l=t;return this.mesh.onBeforeShadow=()=>{l=n.instanceCount,n.instanceCount=Math.ceil(this.all*H.uFew.value)},this.mesh.onAfterShadow=()=>{n.instanceCount=l},this.mesh}season(e){let t=this.list.filter(t=>pt(t,e));this.all=t.length;let{attributes:n}=this.mesh.geometry,[r,i,a,o,s]=[`iPlace`,`iLie`,`iFace`,`iLook`,`iTint`].map(e=>n[e].array);t.forEach((n,c)=>{let l=c/t.length;r.set([...n.at,n.size],c*X),i.set([...n.along.map(gt),gt(n.loose??.5)],c*X),a.set([...n.face.map(gt),gt((n.falls??0)/14)],c*X),o.set([Qe(n.layer),_t(n.light??1),_t(l),_t(n.luck)],c*X),s.set([...ht(n,e),_t(n.falls?1:mt(ft[n.hue],n.luck,e))],c*X)});for(let e of[`iPlace`,`iLie`,`iFace`,`iLook`,`iTint`])n[e].needsUpdate=!0;H.uLeafy.value=e===`winter`?0:e===`autumn`?.35:1}update({camera:e,quality:t},n){let r=M((e.position.distanceTo(n)-60)/60),i=t===`low`?Math.max(r,.7):r;H.uLoss.value=i;let a=j(1,H.uFew.value,i)+.02;this.mesh.geometry.instanceCount=Math.min(Math.ceil(this.all*a),this.all)}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.depth.dispose()}},yt=[{ring:[[769,-715],[820,-700],[821,-704],[831,-701],[834,-712],[849,-707],[859,-742],[845,-746],[784,-781]],foot:2,top:15.6,paint:{stuff:`lime`,tint:0xa3958a,light:1}},{ring:[[800,-661],[859,-644],[855,-632],[783,-564],[772,-660]],foot:2.5,top:25,paint:{stuff:`office`,tint:0xa09a90,light:1}},{ring:[[859,-613],[883,-636],[894,-632],[915,-626],[912,-612],[864,-606]],foot:3,top:21,paint:{stuff:`plaster`,tint:0xc7b48f,light:1}},{ring:[[916,-610],[920,-624],[956,-614],[957,-594],[941,-593]],foot:3,top:20.5,paint:{stuff:`plaster`,tint:0xb9a48c,light:1}},{ring:[[974,-593],[981,-608],[1007,-600],[1002,-585]],foot:3,top:24,paint:{stuff:`plaster`,tint:0xb8ab94,light:1}},{ring:[[882.5,-689.5],[886.3,-688.4],[887.4,-692.3],[883.6,-693.4]],foot:1.6,top:5.1,paint:{stuff:`brick`,tint:5584682,light:.8}}];function bt(e,{ring:t,foot:n,top:r,paint:i}){e.next();let a=t.reduce((e,[n,r],i)=>{let[a,o]=t[(i+1)%t.length];return e+n*o-a*r},0)>0?t:[...t].reverse(),o=([e,t],n)=>[e,S+n,t];a.forEach((t,s)=>{let c=a[(s+1)%a.length];e.quad(o(c,n),o(t,n),o(t,r),o(c,r),i)});let s=[a.reduce((e,t)=>e+t[0],0)/a.length,a.reduce((e,t)=>e+t[1],0)/a.length];a.forEach((t,n)=>{let c=a[(n+1)%a.length];e.quad(o(c,r),o(t,r),o(s,r+.6),o(s,r+.6),{...i,stuff:`plain`,tint:5986904})})}function xt(e){let[t,n]=[911,-700],r=S+1,i={stuff:`plain`,tint:4870704,light:.5};for(let a=0;a<24;a++){let[o,s]=[a/24*6.2832,(a+1)/24*6.2832],c=(e,i,a=0)=>[t+Math.cos(e)*i,r+a,n+Math.sin(e)*i];e.quad(c(o,46),c(s,46),c(s,14e3,-.5),c(o,14e3,-.5),i)}e.quad([800,v(870,-655)+.02,-640],[1e3,v(950,-655)+.02,-640],[1e3,v(950,-655)+.02,-655],[800,v(870,-655)+.02,-655],{stuff:`kerb`,tint:5000009,light:1})}function St(e){let[t,n,r]=[904.6,921,S+.04];e.quad([t-.6,r,-724],[n+.6,r,-724],[n+4,r,-806],[t-2,r,-806],{stuff:`gloss`,tint:2898470,light:.6});let i={stuff:`grove`,tint:3492127,light:.5},a=[[852,-790],[880,-806],[905,-812],[930,-808],[955,-790],[972,-760],[976,-720],[974,-680],[966,-652]];a.slice(1).forEach(([t,n],r)=>{let[o,s]=a[r],c=Math.ceil(Math.hypot(t-o,n-s)/2),l=(e,r)=>{let[i,a]=[o+(t-o)*e/c,s+(n-s)*e/c];return[i,S+r*(13+9*O(i*.17,a*.17)),a]};for(let t=0;t<c;t++)e.quad(l(t,0),l(t+1,0),l(t+1,1),l(t,1),i)})}function Ct(){let e=new oe;for(let t of yt)bt(e,t);return xt(e),St(e),e}var wt={uSheet:{value:null},uLitter:{value:.5},uBright:{value:0}},Tt=[0,.36,.6,.95,1.35,1.8,2.4,3.1,3.9,4.8,5.8,7,8.5,10.5,13,16,20,25,31,38,47],Et=.42,Dt=[-670.1,-671.2,-674.5,-677.5,-680.5,-683,-684.3,-686,-688];function Ot(e){let t=b[0][0];return b.slice(1).forEach(([n,r],i)=>{let[a,o]=b[i];t+=(n-a)*M(o-e,0,o-r)/(o-r)}),e>-688?t:_(e)}function kt(e,t,n){if(e<911||t<-684.2||t>-660)return v(e,t);if(t>x.end)return n<.5?S+.35:v(e,t);let r=v(e,-682.8),i=(e-te[1][0])*.835+(t-x.end)*.551,a=k(.12,.55,i)*k(-684.2,-682,t);return r+(Math.max(S+x.top-.05,r)-r)*a}var At=1.6,jt=.07;function Mt(e,t){let n=Math.max(ve.west-e,e-ve.east,ve.north-t,t-_e(e));return jt*k(-.1,1,n)}function Nt(e,t,n){let r=k(.4,2.5,n)*(1-k(-3,0,t-y(e))),i=(O(e*.9,t*.9)-.5)*.16+(O(e*2.7+7,t*2.7)-.5)*.07;return kt(e,t,n)+i*r+(1-r)*.02*(O(e*2,t*2)-.5)}function Pt(e,t){let n=e>911,r=n?e-w(t):Ot(t)-e,i=1-k(n?1.7:2.2,n?3.4:5,r),a=k(-697,-688,t),o=O(e*.5,t*.5)-.5,s=Math.abs(n?e-(923.6-.016*(t+690)):e-888.6),c=n?(1-k(1,1.5,s))*k(-676,-684,t):1-k(1.6,2,s);return[M(i*(.35+.65*a)+o*.7*i),c]}function Ft(e,t=!0){let n=[];for(let e=-654;e>-777;e-=e>-657||e<-735?2.4:e>-696?.55:1.1)n.push(e);let r=Tt.length,i=n.length*r*2,a=new Float32Array((i+Dt.length*2)*3),o=new Uint8Array((i+Dt.length*2)*4),s=[],c=0,l=(t,n,r,i)=>{a.set(t,c*3);let s=e([t[0],t[1]+.25,t[2]],[0,1,0]);o.set([s,n,r,i].map(e=>Math.round(M(e)*255)),c*4),c++};for(let e of[!1,!0])n.forEach((n,i)=>{Tt.forEach((a,o)=>{let u=e?w(n)+.03:Ot(n)-.03,d=e?u+a:u-a,f=Nt(d,n,a)-(a<Et?.07:0)-(t?0:Mt(d,n));if(l([d,f,n],...Pt(d,n),0),!i||!o)return;let[p,m,h,g]=[c-1,c-2,c-2-r,c-1-r];e?s.push(p,m,h,p,h,g):s.push(p,h,m,p,g,h)})});Dt.forEach((e,t)=>{l([Ot(e)-.1,S+.3,e],0,0,1),l([Math.max(_(e)-.02,Ot(e)),S+.3,e],0,0,1),t&&s.push(c-4,c-3,c-1,c-4,c-1,c-2)});let u=new d;return u.setAttribute(`position`,new g(a,3)),u.setAttribute(`look`,new g(o,4,!0)),u.setIndex(s),u.computeVertexNormals(),u}var It=`
#define SKIRT ${At.toFixed(1)}
varying vec4 vLookG;
uniform mediump sampler2DArray uSheet;
uniform float uLeafy, uLitter, uBright;
${be}
${Oe}
float solidLight = 1.0;
float solidRough = 0.95;
/** Dead leaves: which one lies on top here, and its colour between fresh fallen and rotten. */
vec4 fallen(vec2 at, float share, out vec3 tone) {
	vec4 t = texture(uSheet, vec3(at, ${Qe(`litter`)}.0));
	float shown = 1.0 - smoothstep(share - 0.02, share + 0.02, t.b);
	vec3 rot = mix(vec3(0.09, 0.057, 0.037), vec3(0.26, 0.155, 0.09), t.g);
	vec3 bright = mix(vec3(0.24, 0.1, 0.05), vec3(0.8, 0.48, 0.22), t.g * t.g * t.g);
	tone = mix(rot, bright, uBright * (0.45 + 0.55 * fract(t.g * 5.0))) * (0.12 + 1.35 * t.r * t.r)
		* (1.0 + 1.6 * uBright * step(0.74, fract(t.g * 11.0)));
	float turn = t.g * 40.0;
	gritLean = mix(gritLean, vec3(cos(turn), 0.0, sin(turn)) * 0.45, shown);
	return vec4(t.rgb, shown);
}
`,Lt=`
	// In the city the rest of it is the city's.
	if (uWaveThere > 0.5 && !atWave(vCity.xz, -SKIRT)) discard;
	vec2 at = vCity.xz;
	// A steep bank is looked at from the side, or its leaves would be drawn out to streaks.
	vec3 faces = normalize(cross(dFdx(vCity), dFdy(vCity)));
	float bank = step(abs(faces.y), 0.66);
	if (bank > 0.5) at = vec2(dot(at, normalize(vec2(-faces.z, faces.x))), 1.2 * vCity.y);
	float feet = vLookG.y, paved = vLookG.z;
	vec3 X = vec3(1.0, 0.0, 0.0), Z = vec3(0.0, 0.0, -1.0);
	float wide = cityNoise(at * 0.33), middle = cityNoise(at * 1.3 + 5.0);
	vec4 t = grit(vec2(at.x, -at.y) / 1.9, ${P(`earth`)}.0, X, Z, 1.0);
	vec4 fine = grit(vec2(at.y, at.x) * 1.4, ${P(`earth`)}.0, X, Z, 0.45);
	vec3 made = mix(vec3(0.04, 0.0245, 0.0145), vec3(0.2, 0.128, 0.078), t.a * 0.7 + fine.a * 0.4)
		* (0.7 + 0.6 * wide);
	// Where feet have been the earth is bare, pale when dry and polished when wet.
	made *= mix(1.0, 1.12, feet);
	vec3 leaf_;
	float share = uLitter * mix(1.15, 0.5, smoothstep(0.1, 0.8, feet + 0.4 * (middle - 0.5)))
		* mix(0.75, 1.15, wide) * (1.0 - 0.75 * paved) * (1.0 - 0.6 * bank);
	vec4 top = fallen(at / 1.35 + 0.02 * vec2(middle, wide), share, leaf_);
	made = mix(made, leaf_, top.a);
	// Moss and seedlings in the quiet corners.
	float moss = smoothstep(0.62, 0.85, cityNoise(at * 0.8 + 40.0) * 0.7 + 0.35 * fine.a) * (1.0 - feet) * (1.0 - top.a);
	made = mix(made, vec3(0.08, 0.11, 0.025) * (0.5 + fine.r), moss * 0.7);
	vec3 road = vec3(0.2, 0.185, 0.165) * (0.6 + 0.5 * t.r + 0.35 * (fine.a - 0.5));
	made = mix(made, mix(road, leaf_, top.a * 0.9), smoothstep(0.35, 0.65, paved + 0.15 * (middle - 0.5)));
	// The kerb is splashed all day: dark, and a film of water in every hollow.
	float splash = smoothstep(0.62, 0.18, vCity.y - (${S.toFixed(3)}) - 0.3 + 0.3 * (middle - 0.5) - 0.35 * feet);
	made *= mix(1.0, 0.45, splash);
	solidRough = mix(0.96, 0.16 + 0.5 * t.a, splash * (0.4 + 0.6 * feet));
	// Far off its lumps are finer than a pixel and would only stripe.
	gritLean *= smoothstep(45.0, 9.0, length(vViewPosition));
	if (vLookG.w > 0.5) {
		// Ankle-deep and brown, over concrete with leaves on it; small rings run over it.
		float wave = sin(dot(at, vec2(7.0, 3.0)) + uTime * 1.9 + 3.0 * cityNoise(at * 2.0))
			+ sin(dot(at, vec2(-4.0, 9.0)) - uTime * 2.4 + 4.0 * cityNoise(at * 1.4 + 3.0));
		gritLean = vec3(0.022 * wave, 0.0, 0.03 * (cityNoise(at * 3.0 + uTime * 0.4) - 0.5));
		made = mix(vec3(0.05, 0.029, 0.009), vec3(0.14, 0.085, 0.03), cityNoise(at * 0.9) * 0.7 + 0.3 * middle);
		made = mix(made, leaf_ * 0.5, top.a * 0.6 * smoothstep(0.45, 0.8, middle));
		solidRough = 0.12;
	}
	diffuseColor.rgb = made;
	solidLight = mix(1.0 - (1.0 - vLookG.x) * 0.4, vLookG.x, uLeafy) * (vLookG.w > 0.5 ? 0.75 : 1.0);
`;function Rt(){let e=new u({roughness:.95,side:2});ie(e,{soak:.42,film:.2,head:It,colour:Lt,rough:`roughnessFactor = solidRough;`});let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,R,wt,ge),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 look;
varying vec4 vLookG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLookG = look;`),n.fragmentShader=n.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${ke}`).replace(`#include <aomap_fragment>`,Ne)},e.customProgramCacheKey=()=>`eisbach-ground`,e}var zt={layer:`nettle`,hue:`herb`,size:[.3,.7],up:1,dim:.6},Bt={layer:`hornbeam`,hue:`beech`,size:[.25,.5],up:.45,dim:.6},Vt={layer:`grass`,hue:`grass`,size:[.22,.5],up:1},Ht={layer:`ivy`,hue:`ivy`,size:[.4,.8],up:.25};function Ut(e,t,n,r,i){let a=i.next()*6.283,o=[Math.cos(a),0,Math.sin(a)],s=D(A([o[0],0,o[2]],[0,1,0],r.up*4)),c=D(A([-o[0]*r.up,1-r.up,-o[2]*r.up],[0,1,0],.05)),l=[t,v(t,n)-.03+(1-r.up)*.07,n],u=j(r.size[0],r.size[1],i.next());e.cards.put({at:l,along:s,face:c,size:u,layer:r.layer,hue:r.hue,loose:r.up*.5,dim:r.dim},i)}function Wt(e,t){for(let n=0;n<2600;n++){let n=t.next()<.7,r=j(-680,-732,t.next()),i=.45+12*t.next()**1.7,a=n?w(r)+i:_(r)-i,o=r>-690?n?3:9:.7,s=O(a*.4+9,r*.4);i<o*(.7+.6*s)||s<.36||!n&&i>4&&s<.62||Ut(e,a,r,s>.58?Ht:t.pick([zt,Bt,Bt,Vt]),t)}}function Gt(e,t){for(let n=0;n<230;n++){let r=j(-688.5,-738,(n+t.next())/230),i=w(r)+2.1+2.6*t.next(),a=v(i,r)-.15+1.3*t.next()**1.4,o=D([t.swing()*.5-.2,1,t.swing()*.6]),s=D([-1,.25+.4*t.next(),t.swing()*.8]),[c,l]=t.pick([[`thick`,`hornbeam`],[`mass`,`beech`],[`nettle`,`herb`]]),u=.7+.6*t.next();e.cards.put({at:[i,a,r],along:o,face:s,size:u,layer:c,hue:l,loose:.3,dim:.5},t)}}function Kt(e,t){for(let n=0;n<150;n++){let n=t.next()**1.5,r=j(-667.2,-675.5,n),i=w(r)-.05,a=S+x.top+.15-1.9*t.next()**1.6*(1-n),o=D([-.05,t.next()<.65?-1:.5,t.swing()*.7]);e.cards.put({at:[i,a,r],along:o,face:D([-1,.25,t.swing()*.2]),size:.35+.35*t.next(),layer:`ivy`,hue:`ivy`,loose:.2},t)}}function qt(e,t){C.slice(1).forEach(([n,r],i)=>{let[a,o]=C[i],s=Math.hypot(n-a,r-o),c=Math.round(s/1.7);for(let i=0;i<c;i++){let l=(i+.5)/c,[u,d]=[j(a,n,l),j(o,r,l)];e.cards.put({at:[u,v(u,d)+.03,d],along:[0,1,0],face:D([(o-r)/s,0,(n-a)/s]),size:1.7,layer:`wire`,hue:`wire`,loose:0},t)}})}function Jt(e,t){for(let n=0;n<90;n++){let[n,r]=[j(893,928,t.next()),j(-672,-725,t.next())],i=7+6*t.next(),a=D([t.swing(),.6,t.swing()]),o=D([a[1],-a[0],.001]),s=[n,v(n,r)+i-.6,r],c=.1+.05*t.next(),l=t.pick([`maple`,`beech`,`chestnut`]);e.cards.put({at:s,along:o,face:a,size:c,layer:`maple`,hue:l,loose:0,falls:i},t)}}function Yt(e){Wt(e,new E(303)),Gt(e,new E(309)),Kt(e,new E(304)),qt(e,new E(305)),Jt(e,new E(308))}var Xt={hue:`beech`,layers:[`beech`,`hornbeam`],card:.5},Z={hue:`hornbeam`,layers:[`hornbeam`,`beech`],card:.48},Zt={hue:`maple`,layers:[`maple`],card:.56},Q={hue:`shrub`,layers:[`thick`,`mass`],card:.72},Qt=[Xt,Z,Q,Xt,Z,Zt,Q];function $(e,t,n){let r=A(t.to,t.from,-1),i=Math.hypot(...r),a=Math.max(Math.round(i/(t.thick>.03?.55:.8)),2),o=[],[s,c]=[n.next()*6,n.next()*6];for(let e=0;e<=a;e++){let n=e/a,l=A(t.from,r,n),u=.07*i*n*(t.wavy??1);o.push([l[0]+Math.sin(n*5+s)*u*.5,l[1]+t.arch*4*n*(1-n)+Math.sin(n*6+s*2)*u*.35,l[2]+Math.sin(n*4+c)*u*.5])}let l=o.map((e,n)=>t.thick*(1-.86*(n/a)**.8));t.bare||e.tubes.put({at:o,radius:l,sides:t.thick>.05?6:t.thick>.03?4:3,bark:t.bark??`smooth`,moss:.3,loose:.4});let u=Math.round(i*t.dense*.5);for(let r=0;r<u;r++){let s=.16+.84*((r+n.next()*.6)/u),c=Math.min(Math.floor(s*a),a-1),l=A(o[c],A(o[c+1],o[c],-1),s*a-c),d=D(A(o[c+1],o[c],-1)),f=D(T(d,[0,1,0])),p=r%2?1:-1,m=(.35+.9*n.next())*Math.min(1,.4+i*.16)*(1.25-s*.6);$t(e,l,D(A(A(d,f,p*(.9+.5*n.next())),[0,1,0],-.12+.16*n.swing())),m,t,n)}en(e,o.at(-1),D(A(o.at(-1),o.at(-2),-1)),t,n)}function $t(e,t,n,r,i,a){let o=A(t,n,r);i.thick>.09&&e.tubes.put({at:[t,A(A(t,n,r*.5),[0,1,0],.03),o],radius:[.011,.008,.004],sides:3,bark:`twig`,loose:.7});let s=r>.5?2:1;for(let o=0;o<s;o++)en(e,A(t,n,o/s*r*.8),D(A(n,T(n,[0,1,0]),a.swing()*.7)),i,a)}function en(e,t,n,r,i){let{leafy:a,dim:o,loose:s=1}=r,c=D([n[0],n[1]*.6-.16-.5*i.next(),n[2]]),l=[i.swing()*1.1,1,i.swing()*1.1],u=D(A(l,c,-(l[0]*c[0]+l[1]*c[1]+l[2]*c[2]))),d=a.card*(.75+.6*i.next()),f=i.pick(a.layers);e.cards.put({at:t,along:c,face:u,size:d,layer:f,hue:a.hue,loose:s,dim:o},i),e.canopy.add(A(t,c,d/2),d*d*.4)}function tn(e,t){let n=e=>S+e,r=(n,r,i,a,o=5,s=.035)=>$(e,{from:n,to:r,arch:i,thick:s,leafy:a,dense:o},t),i={arch:.4,thick:.035,leafy:{...Z,card:.36},dense:13,dim:.42};for(let[r,a]of[[[920.6,n(5.2),-674.8],[917,n(2.5),-678.7]],[[920.2,n(4.4),-673.8],[916.9,n(2.75),-677]],[[920.8,n(4.4),-676.2],[917.4,n(2.9),-679.2]],[[920.4,n(4.9),-672.4],[916.6,n(3.1),-675.4]],[[920.4,n(5.4),-675.6],[917.3,n(3.6),-678],[[919.9,n(4.9),-676.8],[917.5,n(2.8),-680.2]],[[919.8,n(4.5),-677.6],[917.8,n(3.1),-680.9]],[[920.2,n(5),-676.4],[917,n(2.3),-679.6]]]])$(e,{from:r,to:a,...i},t);for(let e=0;e<24;e++){let[e,i]=[t.next(),t.next()],a=-695-11*e,o=w(a)+1.6+i;r([o,n(2+6.5*i),a],[o-3.2-3.4*t.next(),n(.3+5.2*i*i+.9*e),a+1.2-4*t.next()],.5+.5*i,t.pick([Xt,Z,Q]),6,.04)}for(let n of e.stems)nn(e,n,t);let a=e.stems.find(e=>e.x<900&&e.z>-686);if(!a)return;let o={arch:.9,thick:.12,leafy:Xt,dense:6,wavy:3,bark:`furrowed`};for(let[r,i,s]of[[8.1,[907.5,n(8.8),-675.2],.12],[7,[905.4,n(6.9),-689.5],.07],[8.8,[903.2,n(10.4),-674.5],.08],[9.4,[906.5,n(9.4),-681],.07]])$(e,{from:a.at([0,r,0]),to:i,...o,thick:s},t)}function nn(e,{x:t,z:n,tall:r,bole:i,bark:a,at:o},s){let[c,l]=ae(t,n);if(c>7||r<10)return;let u=s.pick(Qt),d=3+Math.round(i*5);for(let t=0;t<d;t++){let n=o([0,Math.min(5.2+4.6*(t+s.next())/d,r*.6),0]),c=(3.2+3.4*s.next())*(.6+i),f=s.swing()*1.15;$(e,{from:n,to:[n[0]+Math.cos(f)*c*l,n[1]+.8-1.7*s.next(),n[2]+Math.sin(f)*c],arch:.5,thick:.03+i*.11,leafy:u,dense:5,wavy:1.6,bark:a},s)}}function rn(e,t,n,r,i,a){let[o,s]=ae(t,n),c=r*(.1+.4*Math.exp(-Math.max(o,0)/3.5))*a.next(),l=v(t,n)-.05,[u,d]=[a.swing()*.09*r,a.swing()*.12*r],f=a.next()*6,p=Array.from({length:6},(e,i)=>{let a=i/5;return[t+(c*s+u)*a**1.4+Math.sin(a*5+f)*.05*r*a,l+r*a,n+d*a+Math.cos(a*4+f)*.03*r*a]}),m=.012+r*.0075,h=p.map((e,t)=>m*(1-.19*t));e.tubes.put({at:p,radius:h,sides:4,bark:`smooth`,moss:.4,loose:.25});let g=Math.round(4+r*1.6),_=a.next()*6;for(let t=0;t<g;t++){let n=.2+.8*((t+.5)/g),c=Math.min(Math.floor(n*5),4),l=A(p[c],A(p[c+1],p[c],-1),n*5-c),u=_+t*2.39996,d=r*(.34-.2*n)*(.7+.6*a.next())+.25,f=[l[0]+(Math.cos(u)+s*.35)*d,l[1]+d*(.32-.3*a.next()),l[2]+Math.sin(u)*d],m=d*.08,h=d<.8||o>7;$(e,{from:l,to:f,arch:m,thick:.007+d*.006,leafy:i,dense:7.5,bare:h},a)}}function an(e,t,n,r,i,a,o){let s=v(t,n)-.05,c=7+Math.round(i*2);for(let l=0;l<c;l++){let c=l*2.39996+o.next(),u=i/2*(.35+.65*o.next()),d=r*(1.05-u/i*.5-.3*o.next());$(e,{from:[t+Math.cos(c)*.12,s,n+Math.sin(c)*.12],to:[t+Math.cos(c)*u,s+d,n+Math.sin(c)*u],arch:.16*r,thick:.02,leafy:a,dense:8},o)}}function on(e,t,n,r,i,a){let o=v(t,n)-.1;e.tubes.put({at:[0,.3,.6,.95].map(e=>[t+.15*Math.sin(e*5),o+r*e,n]),radius:[.17,.13,.08,.02],sides:7,bark:`furrowed`,ribs:.3});let s={hue:`yew`,layers:[`yew`],card:.95};for(let c=0;c<46;c++){let l=c/46,u=c*2.39996,d=i/2*(1-l**1.7)*(.75+.45*a.next())+.3,f=o+.5+r*l*.92,p=[t+Math.cos(u)*d,f+.2-.14*d,n+Math.sin(u)*d];p[2]>y(p[0])-.5&&(p[2]=y(p[0])-.5),$(e,{from:[t,f,n],to:p,arch:.3,thick:.03,leafy:s,dense:4.4},a)}}function sn(e,t){for(let n=0;n<150;n++){let r=j(-679.5,-735,(n+t.next())/150),i=t.next(),a=w(r)+(r>-688?3.4:2.6)+11*i**1.4;Math.abs(a-924-.02*(r+700))<.7||rn(e,a,r,1.4+4.6*t.next()*(.55+.45*i),t.pick(Qt),t)}for(let n=0;n<17;n++){let r=j(-690,-734,(n+t.next())/17);rn(e,_(r)-1.6-9*t.next(),r,1.5+2.6*t.next(),Q,t)}for(let n=0;n<44;n++){let[n,r]=[j(876,898.5,t.next()),j(-667.5,-681,t.next())];Math.abs(n-888.6)<2||rn(e,n,r,2.5+5.5*t.next(),t.pick([Q,Q,Z]),t)}let n={hue:`beech`,layers:[`thick`,`beech`],card:.7};for(let[r,i,a]of[[884,-693.5,2.6],[882.5,-699,2.2],[880.5,-707,2.8],[884.5,-686,2.1]])an(e,r,i,a,3.4,n,t);for(let[n,r,i,a,o]of ne)i===`bush`&&an(e,n,r,a,o,Q,t),i===`spruce`&&on(e,n,r,a,o,t)}function cn(e,t){for(let n=0;n<54;n++){let r=n>=40,i=r?j(-683,-716,(n-40)/14):j(-683,-728,(n+t.next())/40),a=r?j(876,893,t.next()):w(i)+3+9*t.next(),o=(r?6:7.5)+5*t.next(),s=v(a,i)-.05,[c,l]=[-o*(.05+.2*t.next()),o*.16*t.swing()],u=t.next()*6,d=Array.from({length:8},(e,t)=>{let n=t/7,r=Math.sin(n*4+u)*.025*o*n;return[a+c*n**1.5+r,s+o*n,i+l*n+r]}),f=.03+.035*t.next(),p=d.map((e,t)=>f*(1-.1*t));e.tubes.put({at:d,radius:p,sides:5,bark:`smooth`,moss:.3,loose:.2});let m=t.pick(Qt);for(let n=0;n<7;n++){let r=d[3+Math.floor(n*.7)],i=n*2.4+u,a=1+1.3*t.next();$(e,{from:r,to:[r[0]+(Math.cos(i)-.3)*a,r[1]+.5*t.next(),r[2]+Math.sin(i)*a],arch:.15,thick:.015,leafy:m,dense:7,bare:n>3},t)}}}function ln(e,t,n){let r=(r,i,a,o,s,c)=>{if(!t&&!ye(r,a))return;let l=D([n.swing()*.4,1,n.swing()*.4]),u=[c,.3+.4*n.next(),n.swing()*.7],d=D(A(u,l,-(u[0]*l[0]+u[1]*l[1]+u[2]*l[2])));e.cards.put({at:[r,i,a],along:l,face:d,size:o,layer:`thick`,hue:s,loose:.3},n),e.canopy.add([r,i+o/2,a],o*o*.3)},i=[`beech`,`hornbeam`,`maple`,`shrub`];for(let e=0;e<520;e++){let t=j(-657,-777,(e+n.next())/520),a=(t>-676?924:931)+20*n.next();r(a,v(a,t)-.6+12.5*n.next(),t,2.7+1.6*n.next(),n.pick(i),-1)}for(let e=0;e<180;e++){let t=j(-664,-752,(e+n.next())/180),i=877-9*n.next()+.1*(t+700);r(i,v(i,t)-.5+2.6*n.next()**1.7,t,1.2+n.next(),`hedge`,1)}}function un(e,t=!0){tn(e,new E(301)),sn(e,new E(302)),cn(e,new E(306)),ln(e,t,new E(307))}var dn={furrowed:0,smooth:1,root:2,twig:3},fn=.045,pn=class{tubes=[];put(e){this.tubes.push(e)}geometry(e){let t=e=>Math.max(...e.radius);this.tubes.sort((e,n)=>t(n)-t(e));let n=this.tubes.reduce((e,t)=>e+t.at.length*(t.sides+1),0),r=this.tubes.reduce((e,t)=>e+(t.at.length-1)*t.sides*6,0),i=new Float32Array(n*3),a=new Int8Array(n*4),o=new Float32Array(n*2),s=new Uint8Array(n*4),c=new Uint32Array(r),[l,u,f]=[0,0,0];for(let n of this.tubes){t(n)>=fn&&(f=u+(n.at.length-1)*n.sides*6);let r=[1,0,.001],d=0,p=e(n.at[Math.floor(n.at.length/2)],[0,1,0]);n.at.forEach((t,f)=>{let[m,h]=[n.at[Math.min(f+1,n.at.length-1)],n.at[Math.max(f-1,0)]],g=D(A(m,h,-1)),_=D(T(g,r));r=T(_,g),f&&(d+=Math.hypot(...A(t,h,-1)));let v=n.radius[f],y=(n.ribs??0)*Math.exp(-d*1.5),b=Math.max(Math.round(n.radius[0]*6.28/1.1),1)*1.1;for(let m=0;m<=n.sides;m++,l++){let h=m/n.sides*Math.PI*2,[g,x]=[Math.cos(h),Math.sin(h)],S=[0,1,2].map(e=>r[e]*g+_[e]*x),C=v*(1+y*Math.cos(5*h+(n.seed??0))*Math.cos(2*h+1)),ee=A(t,S,C);i.set(ee,l*3),a.set([...S.map(e=>Math.round(e*127)),0],l*4),o.set([m/n.sides*(n.sides>5?b:v*6),d],l*2);let te=v>.09&&m<n.sides?e(A(t,S,C+.3),S):p;if(s.set([Math.round(M(te)*255),Math.round(M(n.moss??0)*255),dn[n.bark],Math.round(M(n.loose??0)*255)],l*4),m===n.sides&&v>.09&&(s[l*4]=s[(l-n.sides)*4]),!f||!m)continue;let ne=n.sides+1;c.set([l-ne-1,l-1,l,l-ne-1,l,l-ne],u),u+=6}})}let p=new d;return p.setAttribute(`position`,new g(i,3)),p.setAttribute(`normal`,new g(a,4,!0)),p.setAttribute(`uv`,new g(o,2)),p.setAttribute(`look`,new g(s,4)),p.setIndex(new g(c,1)),p.userData.thick=f,p}},mn={spring:[.45,.05,0],summer:[.4,0,.05],autumn:[.92,1,1],winter:[.66,.25,.4]};function hn(e=null){let t=!e,[n,r,i,a]=[new pn,new vt,new Ve,new oe],o={tubes:n,cards:r,canopy:i,stems:[]};ce(o,t),un(o,t),Yt(o),de(a,e),ue(a),fe(a);let s=(e,t)=>i.light(e,t);for(let e of r.list){let t=e.at[0]>917&&e.at[1]<-12.05+8?j(.27,1,k(-685,-694,e.at[2])):1;e.light=i.light(e.at)*(e.dim??t)}return{cards:r,canopy:i,wood:n.geometry(s),solid:a.geometry(s),earth:Ft(s,t)}}function gn(e,t,n,r){let i=new f(t,n);return i.name=e,i.castShadow=r,i.receiveShadow=!0,i.matrixAutoUpdate=!1,i}function _n(e){let{geometry:t}=e,{thick:n}=t.userData,r=1/0;e.onBeforeShadow=(e,i,a,o)=>{r=t.drawRange.count,t.setDrawRange(0,o.matrixWorld.elements[9]>.999?0:n)},e.onAfterShadow=()=>t.setDrawRange(0,r)}var vn=e=>e.children.some(e=>[`map`,`faces`,`landmarks`,`riverside`].includes(e.name)),yn=({scene:e,renderer:n,height:r})=>{let i=Math.min(n.capabilities.getMaxAnisotropy(),4),a=dt(i);H.uSheet.value=wt.uSheet.value=a,R.uGrit.value=De(i);let o=hn(vn(e)?r:null),{cards:s}=o,l=[Me(),Ie(),Rt()],u=s.seal(),d=gn(`wood`,o.wood,l[1],!0);_n(d);let f=gn(`built`,o.solid,l[0],!0),p=gn(`earth`,o.earth,l[2],!1),m=gn(`far`,Ct().geometry(()=>1),l[0],!1),h=new t;h.name=`eisbach-place`,h.add(p,f,d,u,m);let g=new c(ee.at[0],S+4,ee.at[1]),_=null,v=t=>{_=t,s.season(t),R.uLeafy.value=H.uLeafy.value,[wt.uLitter.value,wt.uBright.value,R.uFallen.value]=mn[t],m.visible=!vn(e)};return{layer:`trees`,object:h,update(e){_!==e.air.season&&v(e.air.season);let{air:t,sun:n}=e,r=Math.min(Math.max(n.altitude/25,0),1);R.uThrough.value=1.7*H.uLeafy.value*(1-t.cover)*r,s.update(e,g);let i=e.camera.position.distanceTo(g);d.visible=f.visible=i<150;let{thick:a}=d.geometry.userData;d.geometry.setDrawRange(0,i<60?1/0:a)},dispose(){s.dispose();for(let e of[d,f,p,m])e.geometry.dispose();for(let e of l)e.dispose();a.dispose(),R.uGrit.value?.dispose()}}};export{yn as build,hn as growGorge};