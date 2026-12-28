import{t as e}from"./CmXZ7rlb.js";import{$n as t,A as n,C as r,D as i,Dn as a,E as o,G as s,H as c,I as l,J as u,K as d,Lt as f,On as p,Pn as m,Qn as h,Rn as g,T as _,U as v,Un as y,V as b,Wn as ee,Xn as te,Zn as x,_n as S,at as C,c as ne,er as re,ft as ie,gt as ae,h as oe,k as se,kt as ce,mn as le,mt as ue,on as de,ot as fe,pt as pe,qn as me,rr as w,s as he,wt as ge,xt as T,yn as E}from"./Dy7uKZee.js";import{t as _e}from"./EC9u181m.js";import{n as D}from"./DUQPgfgV.js";import{n as O,t as ve}from"./ChfsTlsx.js";import{n as ye,o as be}from"./D3IkgAPv.js";import{n as k,r as A,t as j}from"./BFBOI09N.js";import{t as M}from"./DXlxdXGk.js";import{a as xe,i as N,n as Se,o as P,r as F,s as Ce,t as we}from"./BQ4kdT2w.js";import{a as Te,n as Ee,r as I}from"./DF6cQgUo.js";import{n as De,t as Oe}from"./BBuVSJg4.js";import{a as ke,c as Ae,i as je,l as Me,n as L,o as Ne,r as Pe,s as Fe,t as Ie}from"./B5SkLLK4.js";import{a as Le,i as Re,n as R,o as z,r as ze,t as Be}from"./D-QJ8BHw.js";var Ve=e=>Array.isArray(e)?e:[e],He={0:1,1:0,2:2};function Ue(e){let t=[];return e.traverse(e=>{let{isMesh:n,isPoints:r,isLine:i,isSprite:a}=e;(n||r||i||a)&&e.material&&t.push(e)}),t}var We=700,Ge=new m;function Ke(e,t,n){if(!e.frustumCulled)return!0;let r=e;return r.boundingSphere===null&&r.computeBoundingSphere?.(),!r.boundingSphere&&!e.geometry.boundingSphere&&e.geometry.computeBoundingSphere(),Ge.copy(r.boundingSphere??e.geometry.boundingSphere).applyMatrix4(e.matrixWorld),!(Ge.distanceToPoint(t.position)>n)}function qe(e){let{attributes:t,morphAttributes:n}=e.geometry,r=[`position`,`normal`,`tangent`,`color`,`uv`].map(e=>t[e]?.itemSize??0),{isInstancedMesh:i,isBatchedMesh:a,isSkinnedMesh:o,isPoints:s,instanceColor:c,morphTexture:l}=e,u=[i,a,o,s,c];return[...r,...u,l,...Object.keys(n)].map(e=>e===!0||e&&typeof e==`object`?1:e||0).join()}function Je(e,t){let n=new Set,r=[];for(let i of e)for(let e of Ve(i.material)){let a=t(i,e),o=`${a.uuid} ${qe(i)}`;n.has(o)||(n.add(o),r.push(Object.create(i,{material:{value:a},children:{value:[]}})))}return r}function Ye(e){let t=new ge;return t.traverse=t=>e.forEach(t),t.traverseVisible=()=>{},t}var Xe=class{renderer;scene;camera;dark;aside=new w(4,4,{type:c});shades=new Map;slimmed=new WeakMap;constructor(e,t,n,r){this.renderer=e,this.scene=t,this.camera=n,this.dark=r}async compile(e){let t=Ue(e),n=Je(t,(e,t)=>t),r=Je(t.filter(e=>e.castShadow&&e.isMesh),(e,t)=>this.shade(e,t));await this.aim(()=>[this.renderer.compileAsync(Ye(n),this.camera,this.scene),this.renderer.compileAsync(Ye(r),this.camera,this.dark)])}async steps(e,t){let n=e.map(e=>Object.create(t,{material:{value:e},children:{value:[]}}));await this.aim(()=>[this.renderer.compileAsync(Ye(n),this.camera)])}*send(e,t=We){let n=new Set,r=e=>!n.has(e)&&!!n.add(e);yield*this.slim(e);for(let n of Ue(e)){if(!Ke(n,this.camera,t))continue;let e=Ve(n.material).filter(r);for(let t of e.flatMap(e=>this.texturesOf(e)))r(t)&&(this.renderer.initTexture(t),yield);(r(n.geometry)||n.isInstancedMesh||e.length)&&(this.show(n),yield)}for(let e of this.shades.values())this.known(e).currentProgram?.getUniforms(),yield}*slim(e){let t=new Set(Ue(e).flatMap(e=>Ve(e.material))),n=new Set([...t].flatMap(e=>this.texturesOf(e))),r=this.slimmed.get(e)??new WeakSet;this.slimmed.set(e,r);for(let e of n){if(r.has(e))continue;r.add(e);let t=e.image;yield*be(e,O.side);let{__webglInit:n}=this.renderer.properties.get(e);e.image!==t&&(n&&e.dispose(),e.isCanvasTexture||ye(e))}}async aim(e){let{renderer:t,aside:n}=this,r=t.getRenderTarget();t.setRenderTarget(n);let i=e();t.setRenderTarget(r),await Promise.all(i)}shade(e,t){let{map:n=null,alphaMap:r=null}=t,i=t.shadowSide??He[t.side],a=`${i} ${t.alphaTest>0&&(n||r)?t.uuid:``}`,o=e.customDepthMaterial;return o||this.shades.set(a,o=this.shades.get(a)??new ae),Object.assign(o,{side:i,map:n,alphaMap:r,alphaTest:t.alphaTest})}known(e){return this.renderer.properties.get(e)}texturesOf(e){let t=Object.values(this.known(e).uniforms??{}).map(({value:e})=>e);return[...Object.values(e),...t.flat()].filter(e=>e instanceof g&&e.version>0&&!e.isRenderTargetTexture)}show(e){let{renderer:t,scene:n,camera:r}=this,{visible:i,frustumCulled:a,geometry:o}=e,{start:s,count:c}=o.drawRange,{children:l,matrixWorldAutoUpdate:u}=n,d=t.getRenderTarget(),f=l.filter(e=>e.isLight);e.visible=!0,e.frustumCulled=!1,o.setDrawRange(s,Math.min(c,3)),n.children=[...f,e],n.matrixWorldAutoUpdate=!1;try{t.setRenderTarget(this.aside),t.render(n,r)}finally{t.setRenderTarget(d),n.matrixWorldAutoUpdate=u,n.children=l,o.setDrawRange(s,c),e.frustumCulled=a,e.visible=i}}dispose(){this.aside.dispose();for(let e of this.shades.values())e.dispose()}},B=1024,V=Math.max(I.maxX-I.minX,I.maxZ-I.minZ)/2,Ze=[(I.minX+I.maxX)/2,(I.minZ+I.maxZ)/2],Qe=2*V/B,$e=10,et={spring:.5,summer:.7,autumn:.55,winter:.25};function tt(e,t,n,r,i){let a=0;for(let o=0;o<$e;o++){let s=i+(o+.5)/$e-t;for(let t=0;t<$e;t++){let i=r+(t+.5)/$e-e;i*i+s*s<n*n&&a++}}return a/100}function nt(e,t){let n=new Float32Array(B*B),r=new Float32Array(B*B);for(let{x:i,z:a,tall:o,wide:s}of e){let[e,c]=[(i-Ze[0]+V)/Qe,(a-Ze[1]+V)/Qe],l=s/2/Qe;if(e<l||c<l||e>=1024-l||c>=1024-l)continue;let u=t(i,a)+o;for(let t=Math.floor(c-l);t<=c+l;t++)for(let i=Math.floor(e-l);i<=e+l;i++){let a=tt(e,c,l,i,t);if(!a)continue;let o=t*B+i,s=n[o]+a;r[o]=(r[o]*n[o]+u*a)/s,n[o]=Math.min(1-(1-n[o])*(1-a),1)}}return{cover:n,top:r}}function rt({cover:e,top:t}){let n=new Uint16Array(B*B*2);for(let r=0;r<e.length;r++)n[r*2]=o.toHalfFloat(e[r]),n[r*2+1]=o.toHalfFloat(e[r]*t[r]);let r=new _(n,B,B,le,c);return r.minFilter=fe,r.magFilter=C,r.generateMipmaps=!0,r.needsUpdate=!0,ye(r)}var it=`
uniform sampler2D tCrowns;
/** Share of the sky a closed crown takes in this season; 0 while there are no trees. */
uniform float uLeafy;
/** Cover, and metres from the city's zero to the top. */
vec2 crownOver(vec2 at, float wide) {
	vec2 spot = (at - vec2(${(Ze[0]-V).toFixed(1)}, ${(Ze[1]-V).toFixed(1)})) / ${(2*V).toFixed(1)};
	vec2 c = textureLod(tCrowns, spot, max(log2(wide / ${Qe.toFixed(3)}), 0.0)).rg;
	return vec2(c.r, c.g / max(c.r, 1e-3));
}
`,H={uRange:{value:new x(.3,9e3)},uLens:{value:new t},uEye:{value:new pe},uFull:{value:new x},tFar:{value:null}},at=`
uniform highp sampler2D tFar;
uniform vec4 uLens;
uniform mat4 uEye;
uniform vec2 uFull;
float farAt(ivec2 p) {
	return texelFetch(tFar, clamp(p, ivec2(0), textureSize(tFar, 0) - 1), 0).r;
}
vec3 placeAt(ivec2 p) {
	// The small picture holds every other pixel of the full one, so this is where that one lies.
	vec2 at = (vec2(p * 2) + 0.5) * uFull * 2.0 - 1.0;
	float far = farAt(p);
	return vec3(at * uLens.xy * far, -far);
}
/** From the nearer neighbour on each side, so a normal never leans over an edge. */
vec3 normalAt(ivec2 p, vec3 here) {
	vec3 e = placeAt(p + ivec2(1, 0)) - here, w = here - placeAt(p - ivec2(1, 0));
	vec3 n = placeAt(p + ivec2(0, 1)) - here, s = here - placeAt(p - ivec2(0, 1));
	// At the picture's border there is a neighbour on one side only.
	ivec2 last = textureSize(tFar, 0) - 1;
	vec3 across = p.x > 0 && (p.x == last.x || abs(w.z) <= abs(e.z)) ? w : e;
	vec3 along = p.y > 0 && (p.y == last.y || abs(s.z) <= abs(n.z)) ? s : n;
	return normalize(cross(across, along));
}
`,ot=()=>P(`
		${we}
		uniform highp sampler2D tDepth;
		void main() {
			gl_FragColor = vec4(metres(texelFetch(tDepth, ivec2(gl_FragCoord.xy) * 2, 0).r));
		}`,{tDepth:{value:null},uRange:H.uRange}),st=`
${it}
uniform sampler2D tHeights;
uniform mat4 uAbove;
uniform float uMetre;
/** Light from a slice of sky above the angle "low", on a surface leaning by a and b. */
float slice(float a, float b, float low) {
	float from = max(low, a < 0.0 ? atan(-a, b) : 0.0);
	if (b <= 0.0) { float until = atan(a, -b); if (until <= from) return 0.0;
		return 0.5 * (a * (until - from + 0.5 * (sin(2.0 * until) - sin(2.0 * from)))
			+ b * (sin(until) * sin(until) - sin(from) * sin(from))); }
	return 0.5 * (a * (1.5707963 - from - 0.5 * sin(2.0 * from)) + b * (1.0 - sin(from) * sin(from)));
}
/** 1 on an open field, near 0 at the foot of a light shaft. */
float skyOver(vec3 at, vec3 up, float turn) {
	float open = 1e-4, seen = 0.0;
	vec3 from = at + up * 0.6;
	// Under a crown its leaves are overhead in every direction; in its upper leaves they are not.
	vec2 own = uLeafy > 0.0 ? crownOver(at.xz, 1.0) : vec2(0.0);
	float over = own.x * smoothstep(1.0, 7.0, own.y - at.y);
	for (int i = 0; i < 4; i++) {
		float angle = (float(i) + turn) * 1.5707963;
		vec2 way = vec2(cos(angle), sin(angle));
		float steepest = 0.0;
		float reach = 2.6 + turn * 1.2;
		vec3 rises = vec3(0.0), covers = vec3(0.0);
		for (int k = 0; k < 5; k++) {
			vec2 spot = (uAbove * vec4(from.x + way.x * reach, 0.0, from.z + way.y * reach, 1.0)).xy;
			float roof = textureLod(tHeights, spot, max(log2(reach * 0.34 * uMetre), 0.0)).r;
			steepest = max(steepest, (roof - from.y) / reach);
			if (uLeafy > 0.0 && k > 0 && k < 4) {
				vec2 crown = crownOver(from.xz + way * reach, reach * 0.34);
				rises[k - 1] = max((crown.y - from.y) / reach, 0.0);
				covers[k - 1] = crown.x;
			}
			reach *= 2.1;
		}
		float a = dot(way, up.xz);
		float free = slice(a, up.y, atan(steepest));
		// Leaves take their share of the sky between the roofs' line and the tops of the trees.
		float walls = steepest * steepest / (1.0 + steepest * steepest);
		vec3 leaves = covers * max(rises * rises / (1.0 + rises * rises) - walls, 0.0) / max(1.0 - walls, 1e-3);
		seen += free * (1.0 - uLeafy * max(over, max(leaves.x, max(leaves.y, leaves.z))));
		open += slice(a, up.y, 0.0);
	}
	return clamp(seen / open, 0.0, 1.0);
}
`,ct=`
/** The share of the half-dome over a point that nothing within a few metres hides. */
float nearby(ivec2 p, vec3 here, vec3 normal, float turn) {
	const float REACH = 0.7;
	float far = -here.z;
	float pixels = min(REACH * uLens.z / far, uLens.w);
	if (pixels < 1.5) return 1.0;
	vec3 eyeward = normalize(-here);
	float shift = fract(turn * 7.0 + 0.37);
	float seen = 0.0;
	for (int i = 0; i < SLICES; i++) {
		float angle = (float(i) + turn) * 3.14159265 / float(SLICES);
		vec3 way = vec3(cos(angle), sin(angle), 0.0);
		vec3 across = way - dot(way, eyeward) * eyeward;
		vec3 axis = normalize(cross(across, eyeward));
		vec3 flatNormal = normal - axis * dot(normal, axis);
		float size = length(flatNormal);
		float lean = sign(dot(across, flatNormal))
			* acos(clamp(dot(flatNormal, eyeward) / max(size, 1e-4), -1.0, 1.0));
		for (int side = -1; side <= 1; side += 2) {
			float low = cos(lean + float(side) * 1.5707963);
			float highest = low;
			for (int k = 0; k < REACHES; k++) {
				float t = (float(k) + shift) / float(REACHES);
				vec2 off = way.xy * float(side) * (t * t * pixels + 1.0);
				vec3 to = placeAt(p + ivec2(round(off))) - here;
				float away = length(to);
				float weight = clamp(1.0 - pow(away / REACH, 2.0), 0.0, 1.0);
				// One's own arm is thin: it hides little of the sky from what lies a hand behind it.
				weight *= mix(1.0, smoothstep(0.3, 1.1, -here.z - to.z), smoothstep(0.03, 0.12, away));
				highest = max(highest, mix(low, dot(to / max(away, 1e-4), eyeward), weight));
			}
			float h = float(side) * acos(clamp(highest, -1.0, 1.0));
			h = lean + clamp(h - lean, -1.5707963, 1.5707963);
			seen += size * (cos(lean) + 2.0 * h * sin(lean) - cos(2.0 * h - lean)) * 0.25;
		}
	}
	return clamp(seen / float(SLICES), 0.0, 1.0);
}
`,lt=({slices:e,reaches:t})=>P(`
		${we}
		${at}
		${st}
		#if SLICES > 0
		${ct}
		#endif
		void main() {
			ivec2 p = ivec2(gl_FragCoord.xy);
			vec3 here = placeAt(p);
			if (-here.z > uRange.y * 0.9) { gl_FragColor = vec4(1.0, -1.0 / here.z, 1.0, 1.0); return; }
			vec3 normal = normalAt(p, here);
			float turn = turned(gl_FragCoord.xy);
			vec3 at = (uEye * vec4(here, 1.0)).xyz;
			float sky = skyOver(at, normalize(mat3(uEye) * normal), turn);
			float close = 1.0;
			#if SLICES > 0
			// Feet, wheels and door frames are finer than the half-sized picture; this makes up for it.
			close = pow(nearby(p, here, normal, turn), 1.7);
			#endif
			gl_FragColor = vec4(sky, -1.0 / here.z, close, 1.0);
		}`,{...H,tHeights:{value:null},uAbove:{value:new pe},uMetre:{value:1},tCrowns:{value:null},uLeafy:{value:0}},{SLICES:e,REACHES:Math.max(t,1)}),ut=()=>P(`
		uniform highp sampler2D tRough;
		uniform int uFrom;
		vec3 at(ivec2 p) { return texelFetch(tRough, clamp(p, ivec2(0), textureSize(tRough, 0) - 1), 0).rgb; }
		/** How the inverse distance changes from one pixel to the next on this very surface. */
		float slope(float here, float before, float after) {
			return abs(after - here) < abs(here - before) ? after - here : here - before;
		}
		void main() {
			ivec2 p = ivec2(gl_FragCoord.xy);
			vec3 here = at(p);
			float dx = slope(here.g, at(p - ivec2(1, 0)).g, at(p + ivec2(1, 0)).g);
			float dy = slope(here.g, at(p - ivec2(0, 1)).g, at(p + ivec2(0, 1)).g);
			vec2 sum = vec2(0.0);
			float all = 0.0;
			for (int y = uFrom; y < uFrom + 4; y++)
				for (int x = uFrom; x < uFrom + 4; x++) {
					vec3 v = at(p + ivec2(x, y));
					// On a plane the inverse distance runs straight, so whatever is off it is not ours.
					float off = abs(v.g - here.g - dx * float(x) - dy * float(y)) / here.g;
					float w = 1.0 / (1.0 + 4000.0 * off * off + 30.0 * off);
					sum += v.rb * w;
					all += w;
				}
			sum /= all;
			gl_FragColor = vec4(sum.x, here.g, sum.y, 1.0);
		}`,{tRough:{value:null},uFrom:{value:-2}}),dt=class{renderer;heights;far;half=N({minFilter:T});seen=N({minFilter:T});crowns=null;shrink=ot();smooth=ut();occlude=new Map(Object.values(e).map(e=>[e,lt(e)]));constructor(e,t){this.renderer=e,this.heights=t,this.far=N({format:S,type:Se(e),minFilter:T,magFilter:T})}size(e,t){H.uFull.value.set(1/e,1/t);let[n,r]=[Math.ceil(e/2),Math.ceil(t/2)];for(let e of[this.far,this.half,this.seen])e.setSize(n,r)}shade(e,t){this.crowns?.dispose(),this.crowns=e.length?rt(nt(e,t)):null}render({camera:e,air:t},n,r){let{renderer:i,far:a}=this,o=this.occlude.get(n),s=e.projectionMatrixInverse.elements;H.uRange.value.set(e.near,e.far),H.uLens.value.set(s[0],s[5],a.height/(2*s[5]),a.height*.22),H.uEye.value.copy(e.matrixWorld),H.tFar.value=a.texture,this.shrink.uniforms.tDepth.value=r,F(i,this.shrink,a);let{uniforms:c}=o;c.tHeights.value=this.heights.map.texture,c.uAbove.value=this.heights.view.matrix,c.uMetre.value=1/this.heights.view.texel,c.tCrowns.value=this.crowns,c.uLeafy.value=this.crowns?et[t.season]:0,F(i,o,this.seen),this.even(this.seen,this.half,-2),this.even(this.half,this.seen,-1)}even(e,t,n){this.smooth.uniforms.tRough.value=e.texture,this.smooth.uniforms.uFrom.value=n,F(this.renderer,this.smooth,t)}dispose(){this.crowns?.dispose();for(let e of[this.far,this.half,this.seen])e.dispose();for(let e of[this.shrink,this.smooth,...this.occlude.values()])e.dispose()}},ft=40,pt=3,mt=32768,ht=2,gt=e=>Array.isArray(e)?e:[e],_t=e=>`data`in e?e.data:e;function vt(e){let{isRenderTargetTexture:t}=e;if(t||!(e.version>0))return!1;let{image:n}=e,r=e=>{let{data:t,width:n=0}=e??{};return n>0&&t!==null};return e.isCompressedTexture?!1:Array.isArray(n)?n.length>0&&n.every(r):r(n)}function yt(e){let t=e.updateRanges,{onUpdate:n}=e;e.updateRanges=Object.assign([],{push:()=>0}),e.onUpdate=r=>{t.length=0,e.updateRanges=t,e.onUpdate=n,n?.(r)}}var bt=class{renderer;scene;given=0;notes=new WeakMap;next=0;constructor(e,t){this.renderer=e,this.scene=t}step(e){if(e<this.next&&e>this.next-6)return;this.next=e+pt;let t=this.piles();this.shapes(t,e),this.pictures(t,e)}piles(){let e=new Map,t=(n,r)=>{let i=r&&n.visible,{geometry:a,material:o}=n;if(a&&o){let t=e.get(a)??{meshes:[],numbers:new Set,seen:!1};e.set(a,t),t.meshes.push(n),t.seen||=i}for(let e of n.children)t(e,i)};t(this.scene,!0);for(let[t,{meshes:n,numbers:r}]of e){for(let e of Object.values(t.attributes))r.add(_t(e));t.index&&r.add(_t(t.index));for(let{instanceMatrix:e,instanceColor:t}of n)for(let n of[e,t])n&&r.add(_t(n))}return e}stale(e,t,n){let r=this.notes.get(e);return!r||t?(this.notes.set(e,{last:t?n:n+ft,sent:0}),!1):n-r.last>=12&&r.sent<ht}shapes(e,t){let n=new Set,r=[...e].filter(([e,{meshes:r,numbers:i,seen:a}])=>{let o=0;for(let{array:e}of i)o+=e?.byteLength??0;let s=[...i].every(({array:e,count:t})=>e?.length>0||!t),c=r.some(e=>e.morphTexture||e.isBatchedMesh),l=this.stale(e,a,t)&&s&&!c&&o>=mt;if(!l)for(let e of i)n.add(e);return l});for(let e=-1;e!==r.length;)e=r.length,r=r.filter(([,{numbers:e}])=>{let t=[...e].every(e=>!n.has(e));if(!t)for(let t of e)n.add(t);return t});let{memory:i}=this.renderer.info;for(let[e,{meshes:t}]of r){let n=i.geometries;for(let e of t)e.isInstancedMesh&&e.dispatchEvent({type:`dispose`});e.dispose(),this.count(e,i.geometries<n)}}count(e,t){t&&(this.given++,this.notes.get(e).sent++)}pictures(e,t){let n=new Map;for(let{meshes:t,seen:r}of e.values())for(let e of t.flatMap(e=>gt(e.material)))n.set(e,r||!!n.get(e));let r=new Map;for(let[e,t]of n)for(let n of this.picturesOf(e))r.set(n,t||!!r.get(n));let{memory:i}=this.renderer.info;for(let[e,n]of r){if(!this.stale(e,n,t)||!vt(e))continue;let r=i.textures;e.dispose();let a=i.textures<r;a&&yt(e),this.count(e,a)}}picturesOf(e){let{uniforms:t={}}=this.renderer.properties.get(e),n=Object.values(t).flatMap(({value:e})=>e);return[...Object.values(e),...n].filter(e=>!!e?.isTexture)}},xt=class{light;view;tile=new t(0,0,1,1);constructor(e=1,t=new n){this.light=t;let r=new x(e,e),{shadow:i}=t;Object.assign(i,{getCamera:()=>this.view.camera,getFrustum:()=>this.view.frustum,getViewport:()=>this.tile,getFrameExtents:()=>r,updateMatrices:()=>i.matrix.identity()})}select(e,t=0,n=0){this.view=e,this.tile.set(t,n,1,1);let{map:r,mapSize:i}=this.light.shadow;r.scissorTest=!0,r.scissor.set(t*i.x,n*i.y,i.x,i.y)}},St=class{renderer;own;empty=new a;casters=new a;lights=[];casts=null;mine;constructor(e){this.renderer=e,this.own=e.shadowMap.render,e.shadowMap.render=(e,t,n)=>{this.casts?this.drawAll(this.casts,n):this.drawOthers(e,t,n)}}draw(e,t){let{renderer:n}=this,r=n.autoClear;n.autoClear=!1,this.casts=e,n.render(this.empty,t),this.casts=null,n.autoClear=r}drawAll(e,t){for(let{caster:n,ready:r}of e)this.casters.children.length=0,this.lights.length=0,this.lights.push(n.light),r(this.casters.children),this.own.call(this.renderer.shadowMap,this.lights,this.casters,t)}drawOthers(e,t,n){this.lights.length=0;for(let t of e)t!==this.mine&&this.lights.push(t);this.lights.length&&this.own.call(this.renderer.shadowMap,this.lights,t,n)}dispose(){this.renderer.shadowMap.render=this.own}},Ct=()=>P(`
		${we}
		uniform sampler2D tLit, tMirror;
		uniform highp sampler2D tSeen, tDepth;
		uniform float uMirror;
		uniform vec3 uWalls;
		void main() {
			ivec2 p = ivec2(gl_FragCoord.xy);
			vec4 lit = texelFetch(tLit, p, 0);
			float far = metres(texelFetch(tDepth, p, 0).r);
			// Of the four small pixels around, those at the same distance count.
			vec2 at = (gl_FragCoord.xy - 0.5) * 0.5;
			ivec2 base = ivec2(floor(at));
			vec2 f = fract(at);
			ivec2 most = textureSize(tSeen, 0) - 1;
			vec2 seen = vec2(0.0);
			float all = 0.0;
			vec4 mirror = vec4(0.0);
			for (int i = 0; i < 4; i++) {
				ivec2 o = ivec2(i & 1, i >> 1);
				ivec2 q = clamp(base + o, ivec2(0), most);
				vec3 v = texelFetch(tSeen, q, 0).rgb;
				float near = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y) + 0.02;
				float w = near / (0.004 + abs(v.g * far - 1.0));
				seen += v.rb * w;
				if (uMirror > 0.5) mirror += texelFetch(tMirror, q, 0) * w;
				all += w;
			}
			seen /= all;
			mirror /= all;
			// In a joint, under a sill, at a wall's foot part of the wide sun is hidden as well.
			// Hidden sky is not black: the walls that hide it send the sun's light on (sky/walls.ts).
			vec3 around = mix(uWalls, vec3(1.0), seen.x) * seen.y;
			vec3 light = lit.rgb * mix(around, vec3(mix(1.0, seen.y, 0.33)), lit.a);
			// The share goes along: the lamps' light step asks what the shade has dimmed (people/lamplight.ts).
			gl_FragColor = vec4(light * (1.0 - mirror.a) + mirror.rgb, lit.a);
		}`,{tLit:{value:null},tDepth:{value:null},tSeen:{value:null},tMirror:{value:null},uMirror:{value:0},uWalls:k.uWalls,uRange:H.uRange});function wt({uniforms:e},t,n,r,i){e.tLit.value=t,e.tDepth.value=n,e.tSeen.value=r,e.tMirror.value=i,e.uMirror.value=+!!i}var Tt=`
	uniform sampler2D tTiny;
	uniform float uExposure, uAdapt;
	varying vec2 vUv;
	varying float vExposure;
	void main() {
		vUv = uv;
		gl_Position = vec4(position.xy, 0.0, 1.0);
		float sum = 0.0, all = 0.0;
		for (int y = 0; y < 5; y++)
			for (int x = 0; x < 6; x++) {
				vec2 at = (vec2(x, y) + 0.5) / vec2(6.0, 5.0);
				float w = (1.2 - at.y) * (1.0 - abs(at.x - 0.5));
				vec3 c = textureLod(tTiny, at, 0.0).rgb;
				sum += w * log2(max(dot(c, vec3(0.2126, 0.7152, 0.0722)) * uExposure, 1e-4));
				all += w;
			}
		// Measured against a middle grey.
		vExposure = uExposure * clamp(exp2((log2(0.2) - sum / all) * uAdapt), 0.75, 1.8);
	}`,Et={black:7.928,stops:9,paper:1.5,soft:.42},Dt=[15.5,-40.14,31.96,-6.868,.4298,.1191,-.00232],Ot=Dt.slice(1).reduce((e,t)=>`(${e}) * c + ${U(t)}`,`vec3(${U(Dt[0])})`);function U(e){return e<0?`(${e})`:Number.isInteger(e)?e.toFixed(1):String(e)}var kt=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)},At=()=>P(`
		uniform sampler2D tLit, tGlow;
		uniform float uGlow, uColourful, uNightly;
		varying float vExposure;
		uniform vec3 uLights, uShades;
		/** AgX (Troy Sobotka): bright colours pale towards white instead of clipping to neon. */
		vec3 film(vec3 c) {
			const mat3 INTO = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
				0.0784335999999992, 0.878468636469772, 0.0784336,
				0.0792237451477643, 0.0791661274605434, 0.879142973793104);
			const mat3 OUT = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
				-0.0980208811401368, 1.15190312990417, -0.0980434501171241,
				-0.0990297440797205, -0.0989611768448433, 1.15107367264116);
			c = clamp((log2(max(INTO * c, 1e-10)) + ${U(Et.black)}) / ${U(Et.stops)}, 0.0, 1.0);
			c = ${Ot};
			float grey = dot(c, vec3(0.2126, 0.7152, 0.0722));
			float paper = mix(${U(Et.paper)}, 1.0, uNightly * (1.0 - smoothstep(0.0, ${U(Et.soft)}, grey)));
			c = pow(max(c, 0.0), mix(uShades, uLights, smoothstep(0.1, 0.8, grey)) * paper);
			grey = dot(c, vec3(0.2126, 0.7152, 0.0722));
			// What lies in the dark has lost most of its colour, on film as in the eye.
			return OUT * (grey + (c - grey) * uColourful * mix(0.45, 1.0, smoothstep(0.0, 0.45, grey)));
		}
		void main() {
			vec3 light = mix(texture2D(tLit, vUv).rgb, texture2D(tGlow, vUv).rgb, uGlow);
			vec3 c = clamp(film(light * vExposure), 0.0, 1.0);
			gl_FragColor = vec4(c, dot(c, vec3(0.299, 0.587, 0.114)));
		}`,{tLit:{value:null},tGlow:{value:null},tTiny:{value:null},uExposure:{value:1},uAdapt:{value:0},uGlow:{value:0},uColourful:{value:1},uNightly:{value:0},uLights:{value:new h(1,1,1)},uShades:{value:new h(1,1,1)}},{},Tt),jt=()=>P(`
		uniform sampler2D tFlat;
		uniform vec2 uPixel;
		uniform float uSharp;
		float bright(vec2 at) { return textureLod(tFlat, at, 0.0).a; }
		vec4 smoothed(vec4 m, float n, float s, float e, float w, float high, float low) {
			float ne = bright(vUv + uPixel), sw = bright(vUv - uPixel);
			float nw = bright(vUv + uPixel * vec2(-1, 1)), se = bright(vUv + uPixel * vec2(1, -1));
			float flatEdge = abs(ne + nw - 2.0 * n) + 2.0 * abs(e + w - 2.0 * m.a) + abs(se + sw - 2.0 * s);
			float uprightEdge = abs(ne + se - 2.0 * e) + 2.0 * abs(n + s - 2.0 * m.a) + abs(nw + sw - 2.0 * w);
			// Second differences across the rows are large where an edge lies flat.
			bool lying = abs(ne + se - 2.0 * e) + 2.0 * abs(n + s - 2.0 * m.a) + abs(nw + sw - 2.0 * w)
				>= flatEdge;
			float a = lying ? n : e, b = lying ? s : w;
			float slopeA = abs(a - m.a), slopeB = abs(b - m.a);
			vec2 over = lying ? vec2(0.0, uPixel.y) : vec2(uPixel.x, 0.0);
			if (slopeB > slopeA) { over = -over; a = b; }
			vec2 along = lying ? vec2(uPixel.x, 0.0) : vec2(0.0, uPixel.y);
			vec2 start = vUv + over * 0.5;
			float mean = 0.5 * (a + m.a), least = 0.25 * max(slopeA, slopeB);
			float gone1 = 0.0, gone2 = 0.0, d1 = 0.0, d2 = 0.0;
			for (int i = 0; i < 9; i++) {
				float pace = i < 4 ? 1.0 : (i < 7 ? 2.0 : 5.0);
				if (abs(d1) < least) { gone1 += pace; d1 = bright(start - along * gone1) - mean; }
				if (abs(d2) < least) { gone2 += pace; d2 = bright(start + along * gone2) - mean; }
				if (abs(d1) >= least && abs(d2) >= least) break;
			}
			float nearer = min(gone1, gone2);
			bool right = ((gone1 < gone2 ? d1 : d2) < 0.0) != (m.a - mean < 0.0);
			float byEdge = right ? 0.5 - nearer / (gone1 + gone2) : 0.0;
			// Lines thinner than a pixel have no edge to walk along; they are blended by contrast.
			float round = (2.0 * (n + s + e + w) + ne + nw + se + sw) / 12.0;
			float thin = smoothstep(0.0, 1.0, clamp(abs(round - m.a) / (high - low), 0.0, 1.0));
			return textureLod(tFlat, vUv + over * max(byEdge, thin * thin * 0.6), 0.0);
		}
		void main() {
			vec4 m = textureLod(tFlat, vUv, 0.0);
			vec4 n = textureLod(tFlat, vUv + vec2(0, uPixel.y), 0.0);
			vec4 s = textureLod(tFlat, vUv - vec2(0, uPixel.y), 0.0);
			vec4 e = textureLod(tFlat, vUv + vec2(uPixel.x, 0), 0.0);
			vec4 w = textureLod(tFlat, vUv - vec2(uPixel.x, 0), 0.0);
			float high = max(m.a, max(max(n.a, s.a), max(e.a, w.a)));
			float low = min(m.a, min(min(n.a, s.a), min(e.a, w.a)));
			vec3 c;
			if (high - low > max(0.045, high * 0.14)) c = smoothed(m, n.a, s.a, e.a, w.a, high, low).rgb;
			else {
				// Sharpened by how much room there is up to white and down to black.
				float room = sqrt(clamp(min(low, 1.0 - high) / max(high, 1e-3), 0.0, 1.0));
				float k = -uSharp * room;
				c = (m.rgb + (n.rgb + s.rgb + e.rgb + w.rgb) * k) / (1.0 + 4.0 * k);
			}
			// Half a step of noise hides the steps of eight bits in a night sky.
			float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
			gl_FragColor = vec4(c + (grain - 0.5) / 255.0, 1.0);
		}`,{tFlat:{value:null},uPixel:{value:new x},uSharp:{value:.11}}),Mt=class{renderer;flat=N({type:y,magFilter:C});film=At();finish=jt();constructor(e){this.renderer=e}size(e,t){this.flat.setSize(e,t),this.finish.uniforms.uPixel.value.set(1/e,1/t)}render({sun:e,air:t},n,r,i){let{renderer:a}=this,o=this.film.uniforms,s=kt(-6,2,e.altitude)*(1-kt(6,20,e.altitude))*(1-.8*t.cover**3);o.tLit.value=n,o.tGlow.value=r,o.uExposure.value=a.toneMappingExposure*(3.05-1.66*t.night),o.tTiny.value=i,o.uAdapt.value=.6-.45*t.night,o.uGlow.value=.016+.05*t.night+.05*t.fog,o.uNightly.value=t.night,o.uColourful.value=1.02-.06*t.cover**3-.06*t.night+.06*s,o.uLights.value.set(1-.02*s,1,1+.05*s),o.uShades.value.set(1+.04*t.night,1+.01*t.night,1+.06*s-.04*t.night),F(a,this.film,this.flat),this.finish.uniforms.tFlat.value=this.flat.texture,F(a,this.finish,null)}dispose(){this.flat.dispose(),this.film.dispose(),this.finish.dispose()}},Nt=6,Pt=()=>N({format:de,type:ee}),Ft=()=>P(`
		uniform sampler2D tFrom;
		uniform vec2 uPixel;
		uniform float uFirst;
		// A pixel that is no number would swell into a white spot with a black core.
		vec3 at(float x, float y) {
			vec3 c = textureLod(tFrom, vUv + vec2(x, y) * uPixel, 0.0).rgb;
			float all = c.r + c.g + c.b;
			return isnan(all) || isinf(all) ? vec3(0.0) : c;
		}
		vec3 four(vec3 a, vec3 b, vec3 c, vec3 d, float share, inout float all) {
			vec3 mean = (a + b + c + d) * 0.25;
			// In the first halving a single glittering pixel may not light up its whole surroundings.
			float w = share / (1.0 + uFirst * max(mean.r, max(mean.g, mean.b)));
			all += w;
			return mean * w;
		}
		void main() {
			vec3 a = at(-2.0, 2.0), b = at(0.0, 2.0), c = at(2.0, 2.0);
			vec3 d = at(-2.0, 0.0), e = at(0.0, 0.0), f = at(2.0, 0.0);
			vec3 g = at(-2.0, -2.0), h = at(0.0, -2.0), i = at(2.0, -2.0);
			vec3 j = at(-1.0, 1.0), k = at(1.0, 1.0), l = at(-1.0, -1.0), m = at(1.0, -1.0);
			float all = 0.0;
			vec3 sum = four(j, k, l, m, 0.5, all);
			sum += four(a, b, d, e, 0.125, all) + four(b, c, e, f, 0.125, all);
			sum += four(d, e, g, h, 0.125, all) + four(e, f, h, i, 0.125, all);
			gl_FragColor = vec4(min(sum / all, vec3(2000.0)), 1.0);
		}`,{tFrom:{value:null},uPixel:{value:new x},uFirst:{value:0}}),It=()=>P(`
		uniform sampler2D tFrom, tSmall;
		uniform vec2 uPixel;
		vec3 at(float x, float y) { return textureLod(tSmall, vUv + vec2(x, y) * uPixel, 0.0).rgb; }
		void main() {
			vec3 wide = at(0.0, 0.0) * 4.0
				+ (at(-1.0, 0.0) + at(1.0, 0.0) + at(0.0, -1.0) + at(0.0, 1.0)) * 2.0
				+ at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0);
			gl_FragColor = vec4(mix(textureLod(tFrom, vUv, 0.0).rgb, wide / 16.0, 0.62), 1.0);
		}`,{tFrom:{value:null},tSmall:{value:null},uPixel:{value:new x}}),Lt=class{renderer;down=Array.from({length:Nt},Pt);up=Array.from({length:5},Pt);halve=Ft();widen=It();constructor(e){this.renderer=e}size(e,t){let n=(n,r)=>n.setSize(Math.max(e>>r+1,1),Math.max(t>>r+1,1));this.down.forEach(n),this.up.forEach(n)}tiny;render(e,t,n,r,i){let{renderer:a,down:o,up:s,halve:c,widen:l}=this,u=e,[d,f]=[t,n];for(let e=0;e<r;e++)c.uniforms.tFrom.value=u,c.uniforms.uPixel.value.set(1/d,1/f),c.uniforms.uFirst.value=e?0:i,F(a,c,o[e]),{texture:u,width:d,height:f}=o[e];this.tiny=u;for(let e=r-2;e>=0;e--)l.uniforms.tFrom.value=o[e].texture,l.uniforms.tSmall.value=u,l.uniforms.uPixel.value.set(1/d,1/f),F(a,l,s[e]),{texture:u,width:d,height:f}=s[e];return u}dispose(){for(let e of[...this.down,...this.up])e.dispose();this.halve.dispose(),this.widen.dispose()}},Rt=Math.max(I.maxX-I.minX,I.maxZ-I.minZ)/2,zt=-40,Bt=10,Vt=5,Ht=[`trees`,`traffic`,`people`,`weather`],Ut=8e3,Wt=new m,Gt=({visible:e,userData:t})=>e||!!t.far;function Kt({children:e}){let t=1;for(let n of e)t=(t*2+ +!!Gt(n))%0xffffd;return t}var qt=class{renderer;scene;casting;map=new w(4,4,{format:S,type:c,minFilter:fe,magFilter:C,generateMipmaps:!0,depthBuffer:!1});view=new Pe;caster=new xt;casts;read=P(`
		uniform highp sampler2D tDepth;
		uniform vec2 uTop;
		void main() {
			gl_FragColor = vec4(uTop.x - texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r * uTop.y);
		}`,{tDepth:{value:null},uTop:{value:null}});borrowed=[];drawn=-1;last=-1/0;grown=!1;constructor(e,t,n){this.renderer=e,this.scene=t,this.casting=n;let r=e=>{this.caster.select(this.view),this.houses(e)};this.casts=[{caster:this.caster,ready:r}]}update(e){let t=Kt(this.scene);if(t===this.drawn)return;let n=performance.now();O.side<ve.side&&n-this.last<Ut||(this.last=n,this.drawn=t,this.draw(e))}stands(){this.grown||(this.last=-1/0),this.grown=!0}houses(e){for(let t of this.scene.children){if(Ht.includes(t.name)||!Gt(t))continue;let{visible:n}=t;t.visible=!0,t.traverseVisible(n=>{!(n instanceof ue)||n instanceof u||n.geometry instanceof d||(t.name===`map`&&!n.castShadow?(n.castShadow=!0,this.borrowed.push(n),e.push(n)):n.castShadow&&(n.geometry.boundingSphere||n.geometry.computeBoundingSphere(),Wt.copy(n.geometry.boundingSphere).applyMatrix4(n.matrixWorld),Wt.radius>Vt&&e.push(n)))}),t.visible=n}}draw(e){let{renderer:t,view:n,map:r}=this,a=O.heights;r.setSize(a,a);let o=new h((I.minX+I.maxX)/2,zt,(I.minZ+I.maxZ)/2),s={left:new h,up:new h,dir:new h};n.aim(Me(new h(0,1,0),s),o,Rt,a,Bt);let{shadow:c}=this.caster.light;c.mapSize.set(a,a);let l=O.side<ve.side?te:me,u=new se(a,a,l);u.format=i,u.minFilter=u.magFilter=T,c.map=new w(a,a,{format:S,type:y,depthTexture:u}),t.setRenderTarget(r),this.casting.draw(this.casts,e);for(let e of this.borrowed)e.castShadow=!1;this.borrowed.length=0,this.read.uniforms.tDepth.value=u,this.read.uniforms.uTop.value=[n.camera.matrixWorld.elements[13],n.deep],F(t,this.read,r),c.map.dispose(),c.map=null}dispose(){this.map.dispose(),this.read.dispose()}},Jt=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lumps(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
		mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
/** Rings that drops leave on standing water. */
vec2 drops(vec2 at) {
	vec2 lean = vec2(0.0);
	for (int i = 0; i < 2; i++) {
		vec2 p = at * (2.6 + float(i) * 1.7) + float(i) * 17.3;
		vec2 cell = floor(p);
		float when = uTime * 1.3 + hash(cell) * 7.0;
		float age = fract(when);
		vec2 middle = 0.5 + 0.3 * (vec2(hash(cell + floor(when)), hash(cell - floor(when))) - 0.5);
		vec2 to = fract(p) - middle;
		float away = length(to);
		float ring = sin((away - age * 0.5) * 60.0) * smoothstep(0.09, 0.0, abs(away - age * 0.5));
		lean += to / max(away, 1e-3) * ring * (1.0 - age);
	}
	return lean;
}`,Yt=`
vec2 onScreen(vec3 p) { return p.xy / (-p.z * uLens.xy) * 0.5 + 0.5; }
bool met(vec3 here, vec3 from, vec3 way, float turn, out vec2 uv) {
	float reach = min(140.0, -here.z * 6.0 + 25.0);
	if (from.z + way.z * reach > -uRange.x * 2.0)
		reach = (-uRange.x * 2.0 - from.z) / way.z;
	vec3 to = from + way * reach;
	vec2 a = onScreen(from), b = onScreen(to);
	float nearA = 1.0 / -from.z, nearB = 1.0 / -to.z;
	float last = 0.0, hit = -1.0;
	vec2 size = vec2(textureSize(tFar, 0));
	for (int i = 1; i <= STEPS; i++) {
		// Short steps first: most of what a street shows stands right behind it.
		float t = (float(i) - 1.0 + turn) / float(STEPS);
		t *= t;
		vec2 at = mix(a, b, t);
		if (at.x < 0.0 || at.x > 1.0 || at.y < 0.0 || at.y > 1.0) break;
		float ray = 1.0 / mix(nearA, nearB, t);
		float there = farAt(ivec2(at * size));
		float behind = ray - there;
		if (behind > 0.0 && behind < 1.5 + ray * 0.12) { hit = t; break; }
		last = t;
	}
	if (hit < 0.0) {
		// Nothing in the way: the ray ends in the sky, if the picture shows it there.
		uv = onScreen(here + way * 4000.0);
		if (way.z > -0.02 || uv.y > 1.0 || uv.x < 0.0 || uv.x > 1.0) return false;
		return farAt(ivec2(uv * size)) >= uRange.y * 0.6;
	}
	for (int i = 0; i < 5; i++) {
		float t = 0.5 * (last + hit);
		float ray = 1.0 / mix(nearA, nearB, t);
		if (ray > farAt(ivec2(mix(a, b, t) * size))) hit = t; else last = t;
	}
	uv = mix(a, b, hit);
	return true;
}`,Xt=e=>P(`
		${we}
		${at}
		uniform sampler2D tLit;
		uniform float uWet, uSnow, uTime, uRain;
		${Jt}
		${Yt}
		void main() {
			ivec2 p = ivec2(gl_FragCoord.xy);
			vec3 here = placeAt(p);
			gl_FragColor = vec4(0.0);
			float far = -here.z;
			if (far > 900.0) return;
			mat3 turnBack = transpose(mat3(uEye));
			vec3 normal = normalAt(p, here);
			float level = (mat3(uEye) * normal).y;
			if (level < 0.93) return;
			vec3 at = (uEye * vec4(here, 1.0)).xyz;
			// Water stands in the hollows; between them the stone is only damp.
			// Small shapes blur into their mean before they get finer than a pixel.
			float close = smoothstep(70.0, 12.0, far);
			float pool = smoothstep(0.4 - 0.2 * (1.0 - close), 0.6 + 0.25 * (1.0 - close),
				lumps(at.xz * 0.35) * 0.65 + mix(0.5, lumps(at.xz * 1.9), close) * 0.35);
			float wet = uWet * (1.0 - uSnow);
			float rough = mix(0.075, 0.012, pool);
			float turn = turned(gl_FragCoord.xy);
			float spin = fract(turn * 7.0 + 0.4) * 6.2831853;
			vec2 lean = vec2(cos(spin), sin(spin)) * rough * sqrt(turn);
			lean += drops(at.xz) * uRain * 0.05 * smoothstep(30.0, 6.0, far) * mix(0.35, 1.0, pool);
			vec3 up = turnBack * normalize(vec3(lean.x, 1.0, lean.y));
			vec3 toEye = normalize(-here);
			vec3 way = reflect(-toEye, up);
			float facing = clamp(dot(turnBack * vec3(0, 1, 0), toEye), 0.0, 1.0);
			// A little more than Fresnel's law for still water: the film also fills the stone's pores.
			float shine = min(0.03 + 1.1 * pow(1.0 - facing, 4.4), 0.92) * mix(0.55, 1.0, pool) * wet;
			if (shine < 0.01) return;
			vec2 uv;
			if (!met(here, here + up * (0.02 + far * 0.002), way, turn, uv)) return;
			vec2 rim = smoothstep(vec2(0.0), vec2(0.12, 0.08), 0.5 - abs(uv - 0.5));
			float trust = rim.x * rim.y * smoothstep(900.0, 500.0, far);
			vec3 light = min(textureLod(tLit, uv, 0.0).rgb, vec3(60.0));
			gl_FragColor = vec4(light, 1.0) * shine * trust;
		}`,{...H,tLit:{value:null},uWet:D.uWet,uSnow:D.uSnow,uTime:D.uTime,uRain:{value:0}},{STEPS:Math.max(e,1)}),Zt=()=>P(`
		${at}
		uniform sampler2D tRough;
		void main() {
			ivec2 p = ivec2(gl_FragCoord.xy);
			ivec2 most = textureSize(tRough, 0) - 1;
			float here = farAt(p);
			vec4 sum = vec4(0.0);
			float all = 0.0;
			for (int y = -2; y < 2; y++)
				for (int x = -2; x < 2; x++) {
					ivec2 q = clamp(p + ivec2(x, y), ivec2(0), most);
					float w = 1.0 / (0.05 + 12.0 * abs(farAt(q) - here) / here);
					vec4 v = texelFetch(tRough, q, 0);
					// One lamp caught by one ray must not outshine its neighbours.
					w /= 1.0 + max(v.r, max(v.g, v.b));
					sum += v * w;
					all += w;
				}
			gl_FragColor = sum / all;
		}`,{...H,tRough:{value:null}}),Qt=class{renderer;rough=N({minFilter:T});smooth=N();soften=Zt();trace=new Map(Object.values(e).filter(e=>e.mirror).map(e=>[e,Xt(e.mirror)]));wide=4;high=4;constructor(e){this.renderer=e}size(e,t){this.wide=Math.ceil(e/2),this.high=Math.ceil(t/2)}render({air:e},t,n){if(e.wet<.02||!t.mirror)return null;let r=this.trace.get(t);this.rough.setSize(this.wide,this.high),this.smooth.setSize(this.wide,this.high);let{uniforms:i}=r;return i.tLit.value=n,i.uRain.value=e.rain,F(this.renderer,r,this.rough),this.soften.uniforms.tRough.value=this.rough.texture,F(this.renderer,this.soften,this.smooth),this.smooth.texture}dispose(){this.rough.dispose(),this.smooth.dispose(),this.soften.dispose();for(let e of this.trace.values())e.dispose()}},$t=[1.04,1.1,1.14,1.16],en=[1,2,6,600],tn=300,nn=Math.cos(.5*Math.PI/180),rn=Math.cos(.02*Math.PI/180),an=1/0,on=class{maps=4;cascades=Array.from({length:4},()=>new Pe);due=[];sun={left:new h,up:new h,dir:new h};edges=[];at=Array.from({length:4},()=>new h);wide=[,,,,].fill(0);change=0;update(e,t,n,r,i,a=0){if(a!==this.change)for(let e of this.cascades)e.stale=!0;this.change=a,Me(r,this.sun),this.choose(e,t,n);let o=e.matrixWorld.elements[13]-t-12;for(let e of this.due){let t=this.cascades[e];t.aim(this.sun,this.at[e],this.wide[e],i,o),t.age=0,t.stale=!1}}forget(){for(let e of this.cascades)e.age=-1}choose(e,t,n){let r=e.matrixWorld.elements,[i,a]=Fe(e);Ae(ke(t,r[9],2*Math.atan(a)),Ne(t),this.edges),this.due.length=0;let o=-1,s=1;for(let e=0;e<4;e++){let c=this.cascades[e];if(e>=this.maps){c.age=-1;continue}let{ahead:l,radius:u}=je(this.edges[e],this.edges[e+1],i,a);this.at[e].set(r[12]-r[8]*l,r[13]-r[9]*l,r[14]-r[10]*l),this.wide[e]=u*$t[e];let d=n===0?an:this.need(c,e,u,t>tn?4:1);c.age>=0&&c.age++,d===an||e===0&&d>=1?this.due.push(e):d>=s&&([o,s]=[e,d])}o>0&&this.due.push(o)}need(e,t,n,r){if(e.age<0)return an;let i=e.frame.dir.dot(this.sun.dir);if(i<nn)return an;let a=this.at[t];if(!e.covers(a.dot(e.frame.left),a.dot(e.frame.up),n))return t===3?an:100;if(e.stale)return 90-t;if(e.radius>this.wide[t]*1.15)return 50;let o=en[t]*r;return(e.age+1)/(i<rn?Math.min(o,4):o)}},sn=[[],[],[`people`],[`people`,`traffic`]],cn=[`spring`,`summer`,`autumn`,`winter`],ln=()=>P(`
		uniform highp sampler2D tMap;
		void main() {
			ivec2 at = ivec2(gl_FragCoord.xy) * 4;
			float nearest = 1.0;
			for (int y = 0; y < 4; y++)
				for (int x = 0; x < 4; x++)
					nearest = min(nearest, texelFetch(tMap, at + ivec2(x, y), 0).r);
			gl_FragColor = vec4(nearest);
		}`,{tMap:{value:null}}),un=class{renderer;scene;casting;plan=new on;towards=new h;caster;blockers;nearest=ln();all=[];now=[];constructor(e,t,n){this.renderer=e,this.scene=t,this.casting=n,this.blockers=N({format:S,type:Se(e),minFilter:T,magFilter:T}),L.tBlockers.value=this.blockers.texture}update(e,t){let n=this.light();if(!n)return;let r=t.tile>O.shade?{...t,tile:O.shade}:t;this.resize(r),L.uSunSearch.value=r.search,L.uSunTaps.value=r.taps,L.uSunWide.value=.011+.03*e.air.cover**2;let{plan:i,towards:a}=this;if(a.copy(n.position).sub(n.target.position).normalize(),n.intensity<=0)return;a.y=Math.max(a.y,.012);let o=Kt(this.scene)*4+cn.indexOf(e.air.season);i.maps=r.maps;for(let e=r.maps;e<4;e++)L.uCascade.value[e].multiplyScalar(0);i.update(e.camera,e.above,e.dt,a,r.tile,o);let{left:s,up:c,dir:l}=i.sun;L.uSunFrame.value.set(s.x,s.y,s.z,c.x,c.y,c.z,l.x,l.y,l.z),i.due.length&&this.draw(e,r)}light(){if(this.caster)return this.caster.light;let e=this.scene.children.find(e=>e instanceof n&&e.castShadow);if(!e)return;this.casting.mine=e;let t=new xt(2,e);return this.caster=t,this.plan.cascades.forEach((e,n)=>{this.all.push({caster:t,ready:r=>{t.select(e,n&1,n>>1);for(let e of this.scene.children)e.visible&&!sn[n].includes(e.name)&&r.push(e)}})}),e}resize({tile:e}){let{shadow:t}=this.caster.light;if(t.map?.width===e*2)return;t.mapSize.set(e,e),t.map?.dispose();let n=e*2,r=new se(n,n,te);r.format=i,r.compareFunction=515,r.minFilter=r.magFilter=C,t.map=new w(n,n,{format:S,type:y,minFilter:T,magFilter:T,depthTexture:r}),this.blockers.setSize(n/4,n/4),this.blockers.scissorTest=!0,this.plan.forget()}draw({camera:e},{tile:t}){this.now.length=0;for(let e of this.plan.due){let n=this.plan.cascades[e];L.uCascade.value[e].copy(n.matrix),L.uCascadeSize.value[e].set(n.texel,n.deep,t,0),this.now.push(this.all[e])}this.renderer.setRenderTarget(this.blockers),this.casting.draw(this.now,e),this.findBlockers(t/4)}findBlockers(e){let{blockers:t,renderer:n}=this;this.nearest.uniforms.tMap.value=this.caster.light.shadow.map.depthTexture,this.compare(!1);for(let r of this.plan.due)t.viewport.set((r&1)*e,(r>>1)*e,e,e),t.scissor.copy(t.viewport),F(n,this.nearest,t);this.compare(!0)}compare(e){let{renderer:t}=this,n=t.getContext(),{__webglTexture:r}=t.properties.get(this.caster.light.shadow.map.depthTexture),i=e?n.LINEAR:n.NEAREST,a=e?n.COMPARE_REF_TO_TEXTURE:n.NONE;t.state.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,i)}dispose(){this.caster?.light.shadow.dispose(),this.blockers.dispose(),this.nearest.dispose()}},dn=.1,fn=4,pn=class{gl;ms={};ext;rings=new Map;running=!1;constructor(e){this.gl=e,this.ext=e.getExtension(`EXT_disjoint_timer_query_webgl2`)}get works(){return this.ext!==null}get total(){let e=0;for(let t in this.ms)e+=this.ms[t];return e}step(e){this.stop();let{gl:t,ext:n}=this;if(!n)return;let r=this.rings.get(e);r||(r=Array.from({length:fn},()=>({query:t.createQuery(),open:!1})),this.rings.set(e,r));let i=r.find(e=>!e.open);i&&(t.beginQuery(n.TIME_ELAPSED_EXT,i.query),i.open=!0,this.running=!0)}stop(){this.running&&this.ext&&this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.running=!1}collect(){let{gl:e,ext:t}=this;if(!t)return;let n=e.getParameter(t.GPU_DISJOINT_EXT);for(let[t,r]of this.rings)for(let i of r){if(!i.open||!e.getQueryParameter(i.query,e.QUERY_RESULT_AVAILABLE)||(i.open=!1,n))continue;let r=e.getQueryParameter(i.query,e.QUERY_RESULT)/1e6;this.ms[t]=this.ms[t]===void 0?r:mn(this.ms[t],r)}}dispose(){for(let e of this.rings.values())for(let{query:t}of e)this.gl.deleteQuery(t);this.rings.clear()}},mn=(e,t)=>e+(t-e)*dn,hn=class{renderer;scene;camera;passes=[];timer;ahead;attic;lit=N({samples:4,depthBuffer:!0});spare=[N(),N()];compose=Ct();casting;shadows;heights;ambient;mirror;glow;develop;constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,Ie(),this.lit.depthTexture=new se(4,4,me),this.timer=new pn(e.getContext()),this.casting=new St(e),this.ahead=new Xe(e,t,n,this.casting.empty),this.attic=new bt(e,t),this.shadows=new un(e,t,this.casting),this.heights=new qt(e,t,this.casting),this.ambient=new dt(e,this.heights),this.mirror=new Qt(e),this.glow=new Lt(e),this.develop=new Mt(e)}size(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1);let[r,i]=[Math.round(e*n),Math.round(t*n)];this.lit.setSize(r,i);for(let e of this.spare)e.setSize(r,i);for(let e of[this.ambient,this.mirror,this.glow,this.develop])e.size(r,i);for(let e of this.passes)e.size(r,i)}join(e){e.size(this.lit.width,this.lit.height),this.passes.push(e)}leave(e){let t=this.passes.indexOf(e);t<0||(this.passes.splice(t,1),e.dispose())}shade(e,t){this.ambient.shade(e,t)}async ready(){let e=[...Ce];Ce.clear(),O.side<ve.side||await this.ahead.steps(e,xe)}tidy(e){this.heights.stands(),O.side<ve.side&&this.attic.step(e)}render(t){let{renderer:n,scene:r,camera:i,lit:a,timer:o}=this,s=e[t.quality];a.samples!==s.samples&&(a.samples=s.samples,a.dispose()),n.info.autoReset=!1,n.info.reset(),o.collect(),r.updateMatrixWorld(),i.updateMatrixWorld(),r.matrixWorldAutoUpdate=!1,o.step(`shadows`),this.shadows.update(t,s),this.heights.update(i),o.step(`scene`),n.setRenderTarget(a),n.render(r,i),r.matrixWorldAutoUpdate=!0,this.finish(t)}finish(t){let{renderer:n,lit:r,timer:i}=this,a=e[t.quality],o=r.depthTexture;i.step(`ambient`),this.ambient.render(t,a,o),i.step(`reflections`);let s=this.mirror.render(t,a,r.texture);wt(this.compose,r.texture,o,this.ambient.seen.texture,s),F(n,this.compose,this.spare[0]);let c=this.spare[0].texture;i.step(`sky`),this.passes.forEach((e,r)=>{let i=this.spare[(r+1)%2];e.render(n,{colour:c,depth:o,seen:this.ambient.seen.texture},i,t),c=i.texture}),i.step(`glow`);let{width:l,height:u}=r,d=this.glow.render(c,l,u,a.glow,n.toneMappingExposure);i.step(`film`),this.develop.render(t,c,d,this.glow.tiny),i.stop()}dispose(){for(let e of this.passes)e.dispose();for(let e of[this.lit,...this.spare])e.dispose();this.compose.dispose(),this.timer.dispose();let e=[this.shadows,this.heights,this.ambient,this.mirror,this.glow,this.develop];for(let t of[...e,this.casting,this.ahead])t.dispose()}},gn=e=>Math.min(Math.max(e,0),1),_n=(e,t,n)=>gn((e-t)/(n-t));function vn(e=64){let t=new Uint8Array(e**3*4).fill(255),n=[4,8,16].map(e=>new Le(e,!1,7+e)),r=[5,10,20].map(e=>new Le(e,!1,70+e)),[i,a,o]=[new z(3,1),new z(6,2),new z(12,3)],s=(e,t,n,r)=>e[0].billow(t,n,r)*.6+e[1].billow(t,n,r)*.27+e[2].billow(t,n,r)*.13,c=(e,t,n,r)=>1-(1-e.billow(t,n,r))**2,l=(e,t,n)=>c(r[0],e,t,n)*.54+c(r[1],e,t,n)*.28+c(r[2],e,t,n)*.18,u=0;for(let r=0;r<e;r++)for(let c=0;c<e;c++)for(let d=0;d<e;d++){let f=d/e,p=c/e,m=r/e,[h,g,_]=[i.noise(f,p,m),a.noise(f,p,m),o.noise(f,p,m)],v=h*.6+g*.3+_*.15,y=s(n,f,p,m),b=y+(v*.5+.5)*(1-y)*.55;t[u]=Math.round(_n(b,.42,.82)*255),t[u+1]=Math.round(_n(l(f,p,m),.5,.92)*255);let[ee,te,x]=[f+g*.045,p+_*.03,m+h*.045],[S,C]=[a.noise(ee+.41,te,x),o.noise(x,ee+.13,te+.29)],ne=1-Math.abs(S)*1.5-Math.abs(C)*1.1;t[u+2]=Math.round(_n(ne*.75+h*.35,.05,.75)*255),u+=4}return t}function yn(e=vn()){let t=new r(e,64,64,64);return t.format=f,t.type=y,t.wrapS=t.wrapT=t.wrapR=E,t.minFilter=fe,t.magFilter=C,t.generateMipmaps=!0,t.needsUpdate=!0,t}function bn(e=Re()){let t=new _(e,512,512,f);return t.wrapS=t.wrapT=E,t.minFilter=fe,t.magFilter=C,t.generateMipmaps=!0,t.needsUpdate=!0,t}var W=636e4,G=646e4,K={earth:W,top:G,rayleigh:[5802e-9,13558e-9,331e-7],rayleighHeight:8e3,mie:27e-6,mieLoss:3e-5,mieHeight:1200,mieG:.78,ozone:[95e-8,26e-7,12e-8],ground:.25},xn=.00465,Sn=[128,48],Cn=[32,16],wn=e=>Math.min(Math.max(e,0),1),Tn=(e,t,n)=>{let r=wn((n-e)/(t-e));return r*r*(3-2*r)},En;function Dn(e,t){let n=Math.exp(-e/K.rayleighHeight),r=Math.exp(-e/K.mieHeight),i=Math.max(0,1-Math.abs(e-25e3)/15e3);for(let e=0;e<3;e++)t[e]=K.rayleigh[e]*n,t[4+e]=K.rayleigh[e]*n+K.mieLoss*r+K.ozone[e]*i;t[3]=K.mie*r}function On(e,t){let n=e*e*(t*t-1)+W*W;return t<0&&n>=0?-e*t-Math.sqrt(n):-e*t+Math.sqrt(Math.max(e*e*(t*t-1)+G*G,0))}function kn(){let[e,t]=Sn,n=new Float32Array(e*t*4),r=new Float64Array(7),i=Math.sqrt(G*G-W*W);for(let a=0;a<t;a++){let o=i*a/(t-1),s=Math.sqrt(o*o+W*W);for(let t=0;t<e;t++){let c=G-s,l=c+t/(e-1)*(o+i-c),u=l===0?1:wn(((G*G-s*s-l*l)/(2*s*l)+1)/2)*2-1,d=[0,0,0];for(let e=0;e<40;e++){let t=l*(e+.5)/40;Dn(Math.max(Math.sqrt(t*t+2*s*u*t+s*s)-W,0),r);for(let e=0;e<3;e++)d[e]+=r[4+e]*l/40}for(let r=0;r<3;r++)n[(a*e+t)*4+r]=Math.exp(-d[r]);n[(a*e+t)*4+3]=1}}return n}function An(e,t,n,r,i,a){let o=wn(r)*(t-1),s=wn(i)*(n-1),c=Math.min(Math.floor(o),t-2),l=Math.min(Math.floor(s),n-2),[u,d]=[o-c,s-l],f=(l*t+c)*4;for(let n=0;n<3;n++)a[n]=(e[f+n]*(1-u)+e[f+4+n]*u)*(1-d)+(e[f+t*4+n]*(1-u)+e[f+t*4+4+n]*u)*d}function jn(e,t,n,r){let i=Math.sqrt(G*G-W*W),a=Math.sqrt(Math.max(t*t-W*W,0)),o=Math.max(-t*n+Math.sqrt(Math.max(t*t*(n*n-1)+G*G,0)),0),s=G-t;An(e,...Sn,(o-s)/Math.max(a+i-s,1),a/i,r);let c=Tn(-.00465,xn,n- -Math.sqrt(Math.max(1-(W/t)**2,0)));for(let e=0;e<3;e++)r[e]*=c}var Mn=e=>3/(16*Math.PI)*(1+e*e);function Nn(e,t=K.mieG){let n=t*t;return 3/(8*Math.PI)*((1-n)*(1+e*e)/((2+n)*(1+n-2*t*e)**1.5))}function Pn(e){let[t,n]=Cn,r=new Float32Array(t*n*4),i=new Float64Array(7),a=[0,0,0];for(let o=0;o<n;o++)for(let s=0;s<t;s++){let c=6360010+99980*(o/(n-1))**2,l=s/(t-1)*2-1,u=[0,0,0],d=[0,0,0];for(let t=0;t<32;t++){let n=1-2*(t+.5)/32,r=Math.sqrt(1-n*n)*Math.cos(t*2.399963),o=On(c,n),s=[1,1,1];for(let t=0;t<12;t++){let f=o*(t+.5)/12,p=Math.sqrt(f*f+2*c*n*f+c*c);Dn(Math.max(p-W,0),i),jn(e,p,(c*l+f*(r*Math.sqrt(1-l*l)+n*l))/p,a);for(let e=0;e<3;e++){let t=Math.exp(-i[4+e]*o/12),n=(i[e]+i[3])/Math.max(i[4+e],1e-12)*(1-t)*s[e];u[e]+=n*a[e]/(4*Math.PI),d[e]+=n,s[e]*=t}}if(n<0&&c*c*(n*n-1)+W*W>=0){jn(e,6360001,l,a);for(let e=0;e<3;e++)u[e]+=s[e]*a[e]*Math.max(l,0)*K.ground/Math.PI}}for(let e=0;e<3;e++)r[(o*t+s)*4+e]=u[e]/32/(1-Math.min(d[e]/32,.98));r[(o*t+s)*4+3]=1}return r}function Fn(){if(En)return En;let e=kn();return En={through:e,again:Pn(e)},En}function In(e,t,n){return jn(Fn().through,W+e,t,n),n}function Ln(e,t,n,r=24){let{through:i,again:a}=Fn(),o=6360560,s=On(o,e[1]),c=new Float64Array(7),l=[0,0,0],u=[0,0,0],d=[1,1,1],f=e[0]*t[0]+e[1]*t[1]+e[2]*t[2],[p,m]=[Mn(f),Nn(f)];n[0]=n[1]=n[2]=0;let h=0;for(let g=1;g<=r;g++){let _=s*(g/r)**2,v=(h+_)/2,y=_-h;h=_;let b=Math.sqrt(v*v+2*o*e[1]*v+o*o);Dn(Math.max(b-W,0),c);let ee=(o*t[1]+v*f)/b;jn(i,b,ee,l);let te=Math.sqrt(wn((b-W-10)/99980));An(a,...Cn,(ee+1)/2,te,u);for(let e=0;e<3;e++){let t=Math.exp(-c[4+e]*y),r=(c[e]*p+c[3]*m)*l[e]+(c[e]+c[3])*u[e];n[e]+=d[e]*r*(1-t)/Math.max(c[4+e],1e-12),d[e]*=t}}return n}var Rn=256,zn=96,q=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Bn=`
uniform sampler2D uSkyMap;
uniform vec3 uSunDir;
float hazePhase(float c, float g) {
	float g2 = g * g;
	return 0.1193662 * (1.0 - g2) * (1.0 + c * c) / ((2.0 + g2) * pow(1.0 + g2 - 2.0 * g * c, 1.5));
}
/** g is how sharply haze throws light forward: less than the real ${K.mieG} blurs the sun's glow. */
vec3 skyAt(vec3 dir, float g) {
	float up = sqrt(clamp(asin(clamp(dir.y, 0.0, 1.0)) / 1.5707963, 0.0, 1.0));
	vec2 at = vec2(atan(dir.z, dir.x) / 6.2831853, (up * 95.0 + 0.5) / 192.0);
	vec3 air = textureLod(uSkyMap, at, 0.0).rgb;
	vec3 haze = textureLod(uSkyMap, at + vec2(0.0, 0.5), 0.0).rgb;
	return air + haze * hazePhase(dot(dir, uSunDir), g);
}`,Vn=`
varying vec2 vUv;
uniform sampler2D uThrough, uAgain;
uniform vec3 uSunDir, uMoonDir, uNightGlow, uGain;
uniform float uMoon;
const float EARTH = ${K.earth.toFixed(1)}, TOP = ${K.top.toFixed(1)};
const vec3 RAYLEIGH = vec3(${K.rayleigh.join(`, `)});
const vec3 OZONE = vec3(${K.ozone.join(`, `)});

vec3 through(float r, float mu) {
	float deep = sqrt(TOP * TOP - EARTH * EARTH);
	float rho = sqrt(max(r * r - EARTH * EARTH, 0.0));
	float d = max(-r * mu + sqrt(max(r * r * (mu * mu - 1.0) + TOP * TOP, 0.0)), 0.0);
	float least = TOP - r;
	vec2 at = clamp(vec2((d - least) / max(rho + deep - least, 1.0), rho / deep), 0.0, 1.0);
	vec2 size = vec2(${Sn[0]}.0, ${Sn[1]}.0);
	float edge = -sqrt(max(1.0 - EARTH * EARTH / (r * r), 0.0));
	return texture2D(uThrough, (at * (size - 1.0) + 0.5) / size).rgb
		* smoothstep(-0.00465, 0.00465, mu - edge);
}
vec3 again(float r, float mu) {
	vec2 at = clamp(vec2(mu * 0.5 + 0.5, sqrt(max((r - EARTH - 10.0) / (TOP - EARTH - 20.0), 0.0))),
		0.0, 1.0);
	vec2 size = vec2(${Cn[0]}.0, ${Cn[1]}.0);
	return texture2D(uAgain, (at * (size - 1.0) + 0.5) / size).rgb;
}
void main() {
	float haze = step(0.5, vUv.y);
	float row = clamp((fract(vUv.y * 2.0) * ${zn}.0 - 0.5) / 95.0, 0.0, 1.0);
	float up = row * row * 1.5707963, turn = vUv.x * 6.2831853;
	vec3 dir = vec3(cos(up) * cos(turn), sin(up), cos(up) * sin(turn));
	float r = EARTH + 560.0;
	float far = -r * dir.y + sqrt(r * r * (dir.y * dir.y - 1.0) + TOP * TOP);
	float toSun = dot(dir, uSunDir), toMoon = dot(dir, uMoonDir);
	vec3 seen = vec3(1.0), light = vec3(0.0);
	float from = 0.0;
	for (int i = 1; i <= 28; i++) {
		float s = float(i) / 28.0, to = far * s * s, t = 0.5 * (from + to), length_ = to - from;
		from = to;
		float here = sqrt(t * t + 2.0 * r * dir.y * t + r * r), high = max(here - EARTH, 0.0);
		vec3 air = RAYLEIGH * exp(-high / ${K.rayleighHeight.toFixed(1)});
		float dust = exp(-high / ${K.mieHeight.toFixed(1)});
		vec3 loss = air + ${K.mieLoss} * dust + OZONE * max(0.0, 1.0 - abs(high - 25000.0) / 15000.0);
		float muSun = (r * uSunDir.y + t * toSun) / here, muMoon = (r * uMoonDir.y + t * toMoon) / here;
		vec3 sun = through(here, muSun), moon = through(here, muMoon);
		vec3 part;
		if (haze > 0.5) part = ${K.mie} * dust * sun * uGain;
		else part = (air * 0.0596831 * (1.0 + toSun * toSun) * sun + (air + ${K.mie} * dust)
				* again(here, muSun)) * uGain
			+ (air * 0.0596831 * (1.0 + toMoon * toMoon) * moon
				+ ${K.mie} * dust * moon * 0.12 + (air + ${K.mie} * dust) * again(here, muMoon)) * uMoon;
		vec3 kept = exp(-loss * length_);
		light += seen * part * (1.0 - kept) / max(loss, vec3(1e-12));
		seen *= kept;
	}
	// A million and a half people's lamps light the air from below: warm, and thickest at the horizon.
	if (haze < 0.5) light += uNightGlow * (vec3(0.1, 0.17, 0.34) + 0.9 * exp(-up * 5.0));
	gl_FragColor = vec4(min(light, vec3(6e4)), 1.0);
}`;function Hn(e,[t,n]){let r=new Uint16Array(e.length);for(let t=0;t<e.length;t++)r[t]=o.toHalfFloat(e[t]);let i=new _(r,t,n,f,c);return i.minFilter=i.magFilter=C,i.needsUpdate=!0,i}var Un=class{target=new w(Rn,192,{type:c,minFilter:C,magFilter:C,wrapS:E,depthBuffer:!1});quad;material;drawn=new Float64Array(4).fill(NaN);now=new Float64Array(4);constructor(){let{through:e,again:t}=Fn();this.material=new p({uniforms:{uThrough:{value:Hn(e,Sn)},uAgain:{value:Hn(t,Cn)},uSunDir:k.uSunDir,uMoonDir:k.uMoonDir,uGain:{value:new h},uMoon:{value:0},uNightGlow:{value:new h}},vertexShader:q,fragmentShader:Vn,depthTest:!1,depthWrite:!1}),this.quad=new M(this.material),k.uSkyMap.value=this.target.texture}update(e,t,n,r){let{uSunDir:i,uMoonDir:a}=k,{now:o,drawn:s}=this;o[0]=i.value.y,o[1]=t[2],o[2]=n*(1+a.value.y),o[3]=r;let c=!0;for(let e=0;e<4;e++)c&&=Math.abs(o[e]-s[e])<=2e-4*Math.abs(o[e]);if(c)return!1;s.set(o);let l=this.material.uniforms;l.uGain.value.set(...t),l.uMoon.value=n*3,l.uNightGlow.value.set(1,.72,.5).multiplyScalar(r);let u=e.getRenderTarget();return e.setRenderTarget(this.target),this.quad.render(e),e.setRenderTarget(u),!0}dispose(){this.target.dispose(),this.material.uniforms.uThrough.value.dispose(),this.material.uniforms.uAgain.value.dispose(),this.material.dispose(),this.quad.dispose()}},Wn=160,Gn=20,Kn=3600,qn=4,Jn=`
uniform highp sampler3D uCloudLight;
vec2 lossAt(vec3 p) {
	vec3 at = vec3((p.xz - uDrift) / ${R.toFixed(1)}, (p.y - uSlab.x) / (uSlab.y - uSlab.x));
	vec2 kept = textureLod(uCloudLight, at, 0.0).rg;
	return ${qn.toFixed(1)} * kept / (1.004 - kept) * step(at.z, 1.0);
}`,Yn=`
varying vec2 vUv;
${Be}
uniform vec3 uLightDir;
uniform float uLevel;
float along(vec3 from, vec3 dir, float reach, float steps) {
	float left = max((dir.y > 0.0 ? uSlab.y - from.y : from.y - uSlab.x) / max(abs(dir.y), 1e-3), 0.0);
	float way = min(left, reach), last = 0.0, sum = 0.0;
	for (float i = 1.0; i <= steps; i++) {
		float s = i / steps, to = way * s * (0.35 + 0.65 * s);
		sum += cloudAt(from + dir * (last + to) * 0.5, 1.0, false, 1.0) * (to - last);
		last = to;
	}
	return sum * uStuff.y;
}
void main() {
	vec3 p = vec3(vUv.x * ${R.toFixed(1)}, mix(uSlab.x, uSlab.y, uLevel), vUv.y * ${R.toFixed(1)});
	vec2 loss = vec2(
		along(p, uLightDir, ${Kn.toFixed(1)}, 10.0),
		along(p, vec3(0.0, 1.0, 0.0), ${Kn.toFixed(1)}, 6.0)
	);
	gl_FragColor = vec4(loss / (loss + ${qn.toFixed(1)}), 0.0, 1.0);
}`,Xn=class{target=new re(Wn,Wn,Gn,{type:y,format:le,minFilter:C,magFilter:C,wrapS:E,wrapT:E,depthBuffer:!1});material=new p({uniforms:{...j,uDrift:{value:new x},uRise:{value:0},uLightDir:k.uLightDir,uLevel:{value:0}},vertexShader:q,fragmentShader:Yn,depthTest:!1,depthWrite:!1});quad=new M(this.material);drawn=new Float64Array(8).fill(NaN);now=new Float64Array(8);constructor(){j.uCloudLight.value=this.target.texture}update(e,t){let{now:n,drawn:r}=this,{x:i,y:a,z:o}=k.uLightDir.value;n[0]=i,n[1]=a,n[2]=o,n[3]=t.cover*2,n[4]=t.base/500,n[5]=t.top/500,n[6]=t.dense*20,n[7]=t.broad+t.cell;let s=!0;for(let e=0;e<8;e++)s&&=Math.abs(n[e]-r[e])<.012;if(s)return;r.set(n);let c=e.getRenderTarget(),l=e.autoClear;e.autoClear=!1;for(let t=0;t<Gn;t++)this.material.uniforms.uLevel.value=(t+.5)/Gn,e.setRenderTarget(this.target,t),this.quad.render(e);e.autoClear=l,e.setRenderTarget(c)}dispose(){j.uCloudLight.value=null,this.target.dispose(),this.material.dispose(),this.quad.dispose()}},Zn=1200,Qn=.12,$n=.94,er=.5,tr=1.55,nr=36,rr=768,ir=`
varying vec2 vUv;
${Be}
uniform vec3 uLightDir;
void main() {
	vec2 lean = uLightDir.xz / max(uLightDir.y, ${Qn});
	lean *= min(1.0, ${tr} / max(length(lean), 1e-4));
	float step_ = (uSlab.y - uSlab.x) / ${nr}.0, sum = 0.0;
	for (int i = 0; i < ${nr}; i++) {
		float y = uSlab.x + (float(i) + 0.5) * step_;
		vec2 at = vUv * ${R.toFixed(1)} + lean * (y - ${Zn.toFixed(1)});
		sum += cloudAt(vec3(at.x, y, at.y), 0.0, true, 1.0);
	}
	float loss = sum * step_ * length(vec3(lean, 1.0)) * uStuff.y;
	gl_FragColor = vec4(${$n} * (1.0 - exp(-loss * ${er})), 0.0, 0.0, 1.0);
}`,ar=class{target=new w(rr,rr,{type:y,format:S,minFilter:C,magFilter:C,wrapS:E,wrapT:E,depthBuffer:!1});material=new p({uniforms:{...j,uDrift:{value:new x},uLightDir:k.uLightDir},vertexShader:q,fragmentShader:ir,depthTest:!1,depthWrite:!1});quad=new M(this.material);drawn=new Float64Array(6).fill(NaN);now=new Float64Array(6);update(e,t,n){let{now:r,drawn:i}=this,{x:a,y:o,z:s}=k.uLightDir.value;r[0]=a/Math.max(o,Qn),r[1]=s/Math.max(o,Qn),r[2]=t.cover*2,r[3]=n.base/1e3,r[4]=n.top/1e3,r[5]=n.dense*10;let c=!0;for(let e=0;e<6;e++)c&&=Math.abs(r[e]-i[e])<.008;if(c)return;i.set(r);let l=e.getRenderTarget();e.setRenderTarget(this.target),this.quad.render(e),e.setRenderTarget(l)}dispose(){this.target.dispose(),this.material.dispose(),this.quad.dispose()}},or=`
${Bn}
uniform vec3 uThick, uGrey, uShine, uLightDir;
uniform float uLid;
/** Air of a height scale between a height and a way along a ray: the integral of its density. */
float layer(float from, float rise, float way, float scale) {
	float here = exp(-max(from, 0.0) / scale), k = rise / scale;
	if (abs(k * way) < 1e-3) return here * way;
	return here * (1.0 - exp(-clamp(k * way, -60.0, 60.0))) / k;
}
/** Light lost on the way: red, green, blue for clear air; w for fog, which is grey. */
vec4 lossOf(vec3 eye, vec3 dir, float way) {
	vec3 clear = vec3(${K.rayleigh.join(`, `)}) * layer(eye.y, dir.y, way, 8000.0)
		+ ${K.mieLoss} * layer(eye.y, dir.y, way, 1200.0);
	// Distance reads as air only if there is more of it than there is; straight down there is not.
	float much = mix(uThick.x, 0.75, smoothstep(0.1, 0.7, -dir.y));
	return vec4(clear * much, uThick.y * layer(eye.y, dir.y, way, uThick.z));
}
/** The clear sky as the eye sees it behind clouds: by day darker than its map, whose light also has
 * to fill the streets, for in photographs every cloud is brighter than the blue beside it. Nor does
 * the blue go white over the roofs: air that is clear enough for heaps holds little haze. */
vec3 behindClouds(vec3 dir) {
	float day = smoothstep(-0.1, 0.15, uSunDir.y), noon = smoothstep(0.1, 0.45, uSunDir.y);
	float low = noon * (1.0 - smoothstep(0.0, 0.4, dir.y));
	vec3 at = normalize(vec3(dir.x, dir.y + 0.08 * low, dir.z));
	return skyAt(at, 0.78) * mix(1.0, 0.6 - 0.1 * low, day);
}
/** What clear air adds on the way, and what fog adds. */
vec3 airLight(vec3 dir) {
	vec3 level = normalize(vec3(dir.x, max(dir.y, 0.006), dir.z));
	return mix(skyAt(level, 0.55), uGrey, uLid);
}
vec3 fogLight(vec3 dir) {
	float c = dot(dir, uLightDir);
	return mix(airLight(dir), uGrey, 0.75) + uShine * (hazePhase(c, 0.75) * 0.7 + hazePhase(c, 0.2) * 0.3);
}
/** The picture behind the air. */
vec3 throughAir(vec3 behind, vec3 eye, vec3 dir, float way) {
	vec4 loss = lossOf(eye, dir, way);
	vec3 all = loss.rgb + loss.w;
	vec3 light = (airLight(dir) * loss.rgb + fogLight(dir) * loss.w) / max(all, vec3(1e-7));
	return mix(light, behind, exp(-all));
}
/** For the sky itself, whose picture holds the clear air already: only the fog in front of it. */
vec3 throughFog(vec3 behind, vec3 eye, vec3 dir, float way) {
	return mix(fogLight(dir), behind, exp(-uThick.y * layer(eye.y, dir.y, way, uThick.z)));
}
`,sr=Math.PI/180,cr=-18,lr=.5,ur=13,dr=10,fr=-13,pr=[.4,1,1.08],mr=()=>({sun:[0,0,0],low:[0,0,0],high:[0,0,0],sky:[0,0,0],gain:0,skyGain:[0,0,0],hold:1}),hr=(e,t=0)=>.2126*e[t]+.7152*e[t+1]+.0722*e[t+2],gr;function _r(e,t){let n=[Math.cos(e*sr),Math.sin(e*sr),0],r=[0,0,0],i=[0,0,0],[a,o]=[5,6];t[0]=t[1]=t[2]=0;for(let e=0;e<a;e++)for(let s=0;s<o;s++){let c=Math.sqrt((e+.5)/a),l=Math.sqrt(1-c*c),u=(s+.5)/o*Math.PI;r[0]=l*Math.cos(u),r[1]=c,r[2]=l*Math.sin(u),Ln(r,n,i,12);for(let e=0;e<3;e++)t[e]+=i[e]*Math.PI/(a*o)}}function vr(){let e=new Float64Array(2249),t=[0,0,0],n=0;for(let r=172;r>=0;r--){let i=cr+r*lr,a=Math.sin(i*sr),o=r*ur;[0,1e3,2600].forEach((n,r)=>{In(n||560,a,t),e.set(t,o+r*3)}),_r(i,t),e.set(t,o+9);let s=.6*hr(e,o)+hr(e,o+9);n||=s;let c=Math.min(Math.max((i-fr)/5,0),1);e[o+12]=dr*(s/n)**-.64*c*c*(3-2*c)}return e}var yr=.62,br=.85;function xr(e,t){if(!e[1])return;let[n,r]=[e[0]/e[1],e[2]/e[1]],i=Math.max(n*r**yr,1)**(br/2.62),a=hr(e)/hr([e[0]/i,e[1]*i,e[2]]),o=[a/i,a*i,a];for(let n=0;n<3;n++)e[n]*=o[n],t[n]*=o[n]}function Sr(e,t){gr??=vr();let n=Math.min(Math.max((e-cr)/lr,0),171.999),r=Math.floor(n),i=n-r,a=r*ur,o=e=>{let[t,n]=[gr[a+e],gr[a+ur+e]];return t>0&&n>0?t**(1-i)*n**i:t*(1-i)+n*i},s=o(12),c=Math.min(Math.max(e/25,0),1),l=c*c*(3-2*c),u=1+1.7999999999999998*l;t.gain=s,t.hold=1-.52*l;let d=Math.min(Math.max((1-e)/7,0),1);for(let e=0;e<3;e++)t.sun[e]=o(e)*s*t.hold,t.low[e]=o(3+e)*s,t.high[e]=o(6+e)*s,t.skyGain[e]=s*u*(1+(pr[e]-1)*d),t.sky[e]=o(9+e)*t.skyGain[e];return xr(t.sky,t.skyGain),t}var Cr=512,J=52e3,wr=9e3,Tr=24,Er=[.94,-.34],Dr=`
uniform sampler2D uVeil;
/** How much ice there is, how many trails, and the way they have come. */
uniform vec4 uVeils;
uniform vec3 uVeilLight;
/** One trail: a line that widens and breaks up with age. */
float trailAt(vec2 at, vec2 from, float turn, float wide, float rough) {
	vec2 to = at - from;
	to -= ${J.toFixed(1)} * floor(to / ${J.toFixed(1)} + 0.5);
	float along = dot(to, vec2(cos(turn), sin(turn))), off = dot(to, vec2(-sin(turn), cos(turn)));
	wide *= 0.75 + 0.6 * rough;
	off += (rough - 0.5) * wide * 1.4;
	float ends = smoothstep(26000.0, 15000.0, abs(along));
	return exp(-off * off / (wide * wide)) * ends * smoothstep(-0.25, 0.6, rough);
}
/** Light of the veils, and in w what they let through. */
vec4 veilAlong(vec3 dir) {
	if (uVeils.x + uVeils.y <= 0.0 || dir.y < 0.012) return vec4(0.0, 0.0, 0.0, 1.0);
	// Up there the earth's bend already shows: the layer sinks towards the horizon.
	float up = 6371000.0 * dir.y;
	float t = sqrt(up * up + 2.0 * 6371000.0 * ${wr}.0) - up;
	vec2 at = dir.xz * t - uVeils.zw;
	vec2 turned = vec2(at.x * ${Er[0]} + at.y * ${Er[1]}, at.y * ${Er[0]} - at.x * ${Er[1]});
	float lod = log2(max(t * uStuff.w / max(dir.y, 0.1) / ${(J/Cr).toFixed(1)}, 0.2));
	vec2 wide = textureLod(uVeil, turned / ${J.toFixed(1)}, lod).rg;
	vec2 fine = textureLod(uVeil, turned / ${J.toFixed(1)} * 5.0 + 0.37, lod + 2.3).rg;
	// A soft sheet, dense in the middle of its patch, with threads drawn into it.
	float ice = wide.g * (0.45 * wide.g + 0.5 * smoothstep(0.1, 1.05, wide.r * 0.85 + fine.r * 0.2)) * uVeils.x;
	float trails = trailAt(turned, vec2(-3000.0, 5200.0), 0.5, 420.0, fine.r)
		+ trailAt(turned, vec2(6000.0, -9000.0), 0.72, 900.0, fine.r) * 0.6
		+ trailAt(turned, vec2(-9000.0, -3000.0), 2.3, 190.0, 0.4 + 0.25 * fine.r) * 0.8;
	float loss = (ice * 0.55 + trails * uVeils.y * 0.3) * smoothstep(0.012, 0.09, dir.y);
	float kept = exp(-loss * min(1.0 / max(dir.y, 0.2), 3.0));
	float ahead = dot(dir, uLightDir);
	// Ice throws light forward, yet a veil is white on every side of the sky.
	vec3 light = uVeilLight * (0.15 + 0.25 * lobe(ahead, 0.72)) + uFill * 0.7;
	return vec4(light * (1.0 - kept), kept);
}`;function Or(e=Cr){let[t,n,r]=[new z(6,51),new z(3,52),new z(4,53)],[i,a,o]=[new z(12,54),new z(24,55),new z(48,56)],s=new Uint8Array(e*e*2),c=(e,t,n)=>Math.min(Math.max((e-t)/(n-t),0),1);for(let l=0,u=0;l<e;l++)for(let d=0;d<e;d++){let[f,p]=[d/e,l/e],[m,h]=[n.noise(f,p,.3),n.noise(f,p,.8)],[g,_]=[f+h*.03,p+m*.06+t.noise(f,p,.1)*.016],v=t.noise(g,_*3,.5)*.55+i.noise(g,_*6,.5)*.5+a.noise(g,_*8,.5)*.3+o.noise(g,_*7,.5)*.16;s[u++]=Math.round(c(v,-.42,.62)*255);let y=c(r.noise(f,p,.4)+m*.5+t.noise(f,p,.9)*.4,-.05,.75);s[u++]=Math.round(y*y*(3-2*y)*255)}return s}var kr=class{texture=new _(Or(),Cr,Cr,le,y);day=mr();high=[0,0,0];seen=NaN;constructor(){let{texture:e}=this;e.wrapS=e.wrapT=E,e.minFilter=fe,e.magFilter=C,e.generateMipmaps=!0,e.needsUpdate=!0,j.uVeil.value=e}set(e,t){let n=Math.max(1-e.rain*3-e.fog*1.2-e.snowfall*2,0),{value:r}=j.uVeils;r.x=n*(.2+.2*Math.min(e.cover*2,1)),r.y=n*.65,t!==this.seen&&In(wr,Math.sin(t*Math.PI/180),this.high),this.seen=t;let{gain:i}=Sr(t,this.day),[a,o,s]=this.high,c=j.uVeilLight.value.setRGB(a*i,o*i,s*i);t<-2.5&&c.add(k.uLow.value)}drift(e){let t=Tr*e%J;j.uVeils.value.z=Er[0]*t,j.uVeils.value.w=Er[1]*t}dispose(){this.texture.dispose(),j.uVeil.value=null}},Y={much:.68,near:.6,deep:.15,sky:.1,open:.6,lost:.13,ground:1.3},Ar=`
${or}
${Be}
uniform vec3 uLow, uHigh, uFill, uBounce;
uniform vec4 uFlash;
/** The share of the sun's light on a cloud that a picture shows, exposed for the street below. */
uniform float uHeld;
uniform float uRain, uNightly;

float lobe(float c, float g) {
	return 0.0795775 * (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5);
}
${Jn}
${Dr}
/** Light one step of cloud sends to the eye. */
vec3 glowAt(vec3 p, float d, float lod, float ahead, bool fine) {
	float h = clamp((p.y - uSlab.x) / (uSlab.y - uSlab.x), 0.0, 1.0);
	// The next metres towards the light in full detail, for every billow shades the one behind it;
	// all the rest from the block that holds it.
	vec2 far = lossAt(p + uLightDir * 80.0);
	float shade = far.x + uStuff.y * (cloudAt(p + uLightDir * 16.0, lod, fine, 1.0) * 45.0
		+ cloudAt(p + uLightDir * 55.0, lod + 1.0, false, 1.0) * 50.0);
	// Forward for the silver rim, a little back for the lit side; then what bounced around inside,
	// which gets far deeper than straight light and is weak where the cloud is thin.
	// A sun at the horizon has shone through many clouds before this one: little of it goes deep.
	float low = mix(0.35, 1.0, smoothstep(0.0, 0.25, uLightDir.y));
	float straight = (lobe(ahead, 0.85) * 0.4 + lobe(ahead, 0.5) * 0.5 + lobe(ahead, -0.15) * 0.3) * exp(-shade);
	float round_ = 0.0795775 * 2.9 * (${Y.much} * exp(-${Y.near} * shade)
		+ ${1-Y.much} * low / (1.0 + ${Y.deep} * shade));
	round_ *= 1.0 - 0.45 * exp(-shade - d * 6.0) * (0.5 - 0.5 * ahead);
	// Light that was turned aside a few times still goes mostly on: near the sun even thick cloud glows.
	round_ *= 1.0 + 3.0 * pow(max(ahead, 0.0), 8.0);
	vec3 light = mix(uLow, uHigh, h) * (straight + round_) * uHeld;
	// Under a closed cover the thin places are far brighter than the folds.
	float open_ = 1.0 / (1.0 + mix(${Y.lost}, 0.3, uLid) * far.y);
	// What arrives in a cloud has been through so much of it that little of its blue is left.
	vec3 fill = mix(uFill, vec3(dot(uFill, vec3(0.2126, 0.7152, 0.0722))), mix(0.6, 0.55, uLid));
	float ground = mix(0.7, ${Y.ground}, smoothstep(0.05, 0.4, uSunDir.y) * (1.0 - uLid));
	// The street lamps' orange, which a closed cover sends back to the city.
	vec3 below = uBounce * mix(vec3(1.0), vec3(1.3, 0.97, 0.65), uNightly * (0.4 + 0.6 * uLid));
	light += fill * (${Y.sky} + ${Y.open} * open_) + below * ground * (1.0 - h) * (1.0 - h) * (1.0 - 0.6 * d);
	vec3 off = p - uFlash.xyz;
	return light + uFlash.w * vec3(0.72, 0.84, 1.0) / (0.12 + dot(off, off) / 1.1e6);
}
/**
 * Clouds along a ray up to a distance: their light, and in w what they let through. way is where
 * they are, so that the air in front of them and the last picture can be put in the right place.
 */
vec4 heapsAlong(vec3 eye, vec3 dir, float most, float start, int steps, out float way) {
	way = 0.0;
	float y = abs(dir.y) < 1e-4 ? 1e-4 : dir.y;
	float a = (uSlab.x - eye.y) / y, b = (uSlab.y - eye.y) / y;
	// From above one sees the whole field, down to where the air swallows it.
	float reach = eye.y > uSlab.x ? 22000.0 : 9000.0 * (1.0 + uCell);
	float near = max(min(a, b), 0.0), far = min(max(a, b), min(most, near + reach));
	if (far <= near || near > 34000.0) return vec4(0.0, 0.0, 0.0, 1.0);
	float ahead = dot(dir, uLightDir);
	float stride = (far - near) / 30.0;
	float t = near + stride * start, seen = 1.0, weight = 0.0, last = near;
	vec3 light = vec3(0.0), glow = vec3(0.0);
	// What has been added since the light was last asked for: it changes slowly along a ray.
	float due = 1.0;
	// Fewer steps are longer ones: the next pictures fill in what a moving one leaves out.
	float rough = 128.0 / float(steps + 32);
	int calm = 0;
	bool inside = false;
	// Up to here every step is a short one: the skin of a cloud has to be met, not jumped over.
	float until = 0.0;
	for (int i = 0; i < 160; i++) {
		if (i >= steps || t >= far || seen < 0.04) break;
		vec3 p = eye + dir * t;
		float lod = log2(max(t, 1.0) * uStuff.w / 47.0);
		// Behind more than a third of the cloud nobody sees its small billows.
		bool fine = inside && seen > 0.65;
		float d = cloudAt(p, lod, fine, laneAt(p));
		// The deeper in the cloud, the less a step shows, and the longer it may be. Whoever has used
		// up most steps hurries, or the sky behind would shine through a thick cloud in white dots.
		float hurry = i * 3 > steps * 2 ? 3.0 : 1.0;
		float part = min(stride, (29.0 + t * 0.0072) * rough
			* (2.0 - seen) * (1.0 + 0.6 * uSlab.w) * hurry);
		if (!inside) {
			if (d <= 0.0) { last = t; t += stride; continue; }
			inside = true;
			calm = 0;
			until = t;
			t = max(last, t - stride) + part * start;
			continue;
		}
		if (t < until) part *= rough > 1.0 ? 0.45 : 0.25;
		else if (d * uStuff.y * part > 0.4 + uSlab.w && seen > 0.9) {
			until = t;
			t -= part * (0.8 - 0.2 * start);
			continue;
		}
		if (d > 0.0) {
			calm = 0;
			part = min(part, max(0.88 * rough / (d * uStuff.y), 5.0) * hurry);
			float kept = exp(-d * uStuff.y * part);
			float gain = seen * (1.0 - kept);
			due += gain;
			if (due > 0.16) {
				glow = glowAt(p, d, lod, ahead, fine);
				due = 0.0;
			}
			light += gain * glow;
			way += gain * t;
			weight += gain;
			seen *= kept;
		} else if (++calm > 4) {
			inside = false;
			last = t;
		}
		t += part;
	}
	if (weight <= 0.0) return vec4(0.0, 0.0, 0.0, 1.0);
	way /= weight;
	seen = seen < 0.05 ? 0.0 : seen;
	// Clear air between the eye and the cloud, for the part of the picture the cloud fills. Mist
	// comes later, over the whole sky at once (haze.ts), and may not be laid twice.
	vec3 haze = mix(behindClouds(normalize(vec3(dir.x, max(dir.y, 0.006), dir.z))), uGrey, uLid);
	vec3 body = mix(haze, light / weight, exp(-lossOf(eye, dir, way * 0.55).rgb));
	seen = mix(seen, 1.0, smoothstep(24000.0, 34000.0, near));
	return vec4(body * (1.0 - seen), seen);
}
/** Shafts of rain between the eye and the clouds they fall from, where these are deepest: loss. */
float rainAlong(vec3 eye, vec3 dir, float most) {
	if (uRain <= 0.0 || eye.y > uSlab.x) return 0.0;
	float reach = min(min(most, (uSlab.x - eye.y) / max(dir.y, 0.03)), 12000.0), last = 400.0, sum = 0.0;
	for (float i = 1.0; i < 7.0; i++) {
		float t = max(reach * i * i / 36.0, last);
		vec3 p = eye + dir * 0.5 * (last + t);
		// Drops fall slower than the wind blows, so every shaft leans back from its cloud.
		vec2 at = p.xz - uDrift + vec2(0.52, 0.31) * (uSlab.x - p.y);
		sum += smoothstep(0.5, 1.0, textureLod(uCloudMap, at / ${R.toFixed(1)}, 0.0).b) * (t - last);
		last = t;
	}
	return sum * uRain * 4e-4;
}
/** The same with the veils far behind them and the rain in front. */
vec4 cloudsAlong(vec3 eye, vec3 dir, float most, float start, int steps, out float way) {
	vec4 all = heapsAlong(eye, dir, most, start, steps, way);
	if (all.a > 0.0 && most >= 60000.0) {
		vec4 veil = veilAlong(dir);
		all = vec4(all.rgb + all.a * veil.rgb, all.a * veil.a);
	}
	float kept = exp(-rainAlong(eye, dir, most));
	return vec4(mix(uGrey * 0.5, all.rgb, kept), all.a * kept);
}
`,jr=`
varying vec2 vUv;
uniform mat4 uRay;
uniform vec3 uEye;
uniform highp sampler2D uDepth;
uniform float uFront, uRound;
uniform int uSteps;
${Ar}
void main() {
	vec2 at = vUv * 2.0 - 1.0;
	vec4 there = uRay * vec4(at, 1.0, 1.0);
	vec3 dir = normalize(there.xyz);
	float most = 60000.0;
	if (uFront > 0.5) {
		float deep = textureLod(uDepth, vUv, 0.0).r;
		vec4 hit = uRay * vec4(at, deep * 2.0 - 1.0, 1.0);
		if (deep < 1.0) most = length(hit.xyz / hit.w);
		else if (dir.y < 0.0) most = -uEye.y / dir.y;
	} else if (dir.y < 0.004) {
		gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
		return;
	}
	// Every pixel starts its strides elsewhere; the next step smooths the grain away.
	float start = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))
		+ uRound * 0.61803399);
	float way;
	gl_FragColor = cloudsAlong(uEye, dir, most, start, uSteps, way);
}`,Mr=`
varying vec2 vUv;
uniform sampler2D uNew, uOld;
uniform vec2 uTexel;
uniform mat4 uRay, uWas;
uniform vec3 uEye, uShift;
uniform vec4 uSlab;
uniform float uKeep;
void main() {
	vec4 here = texture2D(uNew, vUv), low = here, high = here, soft = here * 0.25;
	for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
		if (i == 0 && j == 0) continue;
		vec4 near = texture2D(uNew, vUv + vec2(i, j) * uTexel);
		low = min(low, near);
		high = max(high, near);
		soft += near * (i == 0 || j == 0 ? 0.125 : 0.0625);
	}
	// A single picture keeps half its grain: smoothed fully, every rim turns to cotton wool.
	gl_FragColor = mix(here, soft, 0.5);
	if (uKeep <= 0.0) return;
	vec3 dir = normalize((uRay * vec4(vUv * 2.0 - 1.0, 1.0, 1.0)).xyz);
	float way = uEye.y < uSlab.x ? (uSlab.x + 250.0 - uEye.y) / max(dir.y, 0.03) : 1500.0;
	vec4 was = uWas * vec4(uEye + dir * way - uShift, 1.0);
	vec2 at = was.xy / was.w * 0.5 + 0.5;
	if (was.w <= 0.0 || any(lessThan(at, vec2(0.0))) || any(greaterThan(at, vec2(1.0)))) return;
	gl_FragColor = mix(mix(here, soft, 0.25), clamp(texture2D(uOld, at), low, high), uKeep);
}`,Nr=()=>new w(4,4,{type:c,minFilter:C,magFilter:C,depthBuffer:!1}),Pr=(e,t)=>new M(new p({uniforms:t,vertexShader:q,fragmentShader:e,depthTest:!1,depthWrite:!1})),Fr=e=>5+e*1.2,Ir=4,Lr=1.3,Rr=class{front=!1;field={};shadow=new ar;light=new Xn;veil=new kr;raw=Nr();kept=[Nr(),Nr()];own={uDepth:{value:null},uFront:{value:0},uRound:{value:0},uSteps:{value:64},uNew:{value:this.raw.texture},uOld:{value:null},uTexel:{value:new x},uWas:{value:new pe},uShift:{value:new h},uKeep:{value:0}};look=Pr(jr,{...k,...j,...A,...this.own});smooth=Pr(Mr,{...k,...j,...A,...this.own});was=new pe;moved=new x;last=NaN;share=2;full=new x(4,4);constructor(){j.uCloudBlock.value=yn(),j.uCloudMap.value=bn(),D.uClouds.value=this.shadow.target.texture,D.uCloudSpan.value=R}size(e,t){this.full.set(e,t);let[n,r]=[Math.ceil(e/this.share),Math.ceil(t/this.share)];for(let e of[this.raw,...this.kept])e.setSize(n,r);this.own.uTexel.value.set(1/n,1/r),this.last=NaN}update(e,t){let{air:n,camera:r,sun:i}=t,a=t.quality===`low`?3:2;a!==this.share&&(this.share=a,this.size(this.full.x,this.full.y));let o=this.make(e,n,i.altitude),s=2*Math.tan(r.fov*Math.PI/360)/this.raw.height;j.uStuff.value.set(o.soft,o.dense,o.bite,s),this.drift(t),this.shadow.update(e,n,o),D.uCloudAt.value.copy(j.uDrift.value).multiplyScalar(-1),D.uCloudDark.value=Math.min(Math.max((i.altitude+1)/7,0),1),this.front=r.position.y>o.base-80,this.own.uFront.value=+!!this.front,this.lane(t),this.front||this.draw(e,t,null)}make(e,t,n){let r=ze(t,this.field);return j.uSlab.value.set(r.base,r.top,r.cover,r.broad),j.uStuff.value.set(r.soft,r.dense,r.bite,.012),j.uCell.value=r.cell,r.skin+=130*Math.min(Math.max((-1-n)/4,0),1),j.uSkin.value=r.skin,j.uRain.value=Math.min(Math.max((t.rain-.2)/.8,0),1),this.light.update(e,r),this.veil.set(t,n),r}lane({camera:e,look:t}){let{x:n,y:r,z:i}=e.position,a=Math.max(r-t.y,Math.hypot(t.x-n,t.z-i)*.5,1);j.uLane.value.set(n,i,(t.x-n)/a,(t.z-i)/a),j.uLaneHigh.value=this.front?r:0}drift({time:e,dt:t,air:n}){let{value:r}=j.uDrift,i=Fr(n.wind),[a,o]=n.windTo,s=t>0&&Math.abs(e-this.last-t)<.02;s?this.moved.set(a,o).multiplyScalar(i*t):r.set(a,o).multiplyScalar(i*e),s&&r.add(this.moved),r.x%=R,r.y%=R,s||this.moved.set(0,0),this.own.uKeep.value=s?.86:0,j.uRise.value=Lr*e%4e3,this.veil.drift(e),this.last=e}draw(e,t,n){let{own:r,kept:i}=this,{camera:a}=t,o=r.uKeep.value>0;r.uDepth.value=n,r.uShift.value.set(this.moved.x,0,this.moved.y),r.uWas.value.copy(this.was);let s=e.getRenderTarget();this.was.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);for(let n=0;n<(o?1:Ir);n++)r.uRound.value=o?Math.floor(t.time*60)%64:n,o||(r.uKeep.value=n/(n+1),r.uShift.value.set(0,0,0),r.uWas.value.copy(this.was)),r.uOld.value=i[0].texture,e.setRenderTarget(this.raw),this.look.render(e),e.setRenderTarget(i[1]),this.smooth.render(e),i.reverse();e.setRenderTarget(s),k.uCloudView.value=i[0].texture}hide(){this.front=!1,this.last=NaN,k.uCloudView.value=null,D.uCloudDark.value=0}dispose(){for(let e of[this.shadow,this.light,this.veil])e.dispose();for(let e of[this.raw,...this.kept])e.dispose();j.uCloudBlock.value?.dispose(),j.uCloudMap.value?.dispose();for(let e of[this.look,this.smooth])e.material.dispose(),e.dispose()}},zr=[[`Hochstaufen`,12.8483,47.755,1771],[`Watzmann`,12.9222,47.5547,2713],[`Hochfelln`,12.5617,47.7625,1674],[`Kampenwand`,12.3622,47.7558,1669],[`Geigelstein`,12.3347,47.7044,1808],[`Wilder Kaiser`,12.3022,47.5633,2344],[`Wendelstein`,12.0122,47.7008,1838],[`Rotwand`,11.9344,47.6503,1884],[`Hinteres Sonnwendjoch`,11.9417,47.5925,1986],[`Risserkogel`,11.8133,47.6472,1826],[`Wallberg`,11.7936,47.6628,1722],[`Guffert`,11.7897,47.5456,2194],[`Rofanspitze`,11.7894,47.4617,2259],[`Rossstein`,11.6856,47.6358,1698],[`Brauneck`,11.5247,47.6639,1555],[`Schafreuter`,11.4889,47.5108,2102],[`Benediktenwand`,11.4661,47.6531,1801],[`Birkkarspitze`,11.4375,47.4114,2749],[`Jochberg`,11.3742,47.6172,1565],[`Herzogstand`,11.3119,47.6142,1731],[`Heimgarten`,11.2844,47.6081,1790],[`Westliche Karwendelspitze`,11.2967,47.4406,2385],[`Krottenkopf`,11.1953,47.5414,2086],[`Dreitorspitze`,11.1222,47.3986,2682],[`Alpspitze`,11.0497,47.4294,2628],[`Zugspitze`,10.9853,47.4211,2962],[`Kreuzspitze`,10.9172,47.5253,2185],[`Hochplatte`,10.8406,47.5517,2082],[`Säuling`,10.7547,47.5347,2047],[`Hochvogel`,10.4372,47.38,2592]],Br=520,Vr=6371e3*1.15,Hr=2048,Ur=[112,236];function Wr([e,t,n,r]){let i=(t-Ee.lon)*111320*Math.cos((n+Ee.lat)/2*Math.PI/180),a=-Te(Ee.lon,n)[1],o=Math.hypot(i,a),s=Math.atan((r-Br-o*o/(2*Vr))/o);return{name:e,bearing:(Math.atan2(i,a)*180/Math.PI+360)%360,away:o,rise:s*180/Math.PI}}var Gr=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},Kr=e=>{let t=0;for(let n=0,r=.5,i=2.1;n<5;n++,r/=2,i*=2.2){let a=e*i,o=a-Math.floor(a);t+=r*((Gr(Math.floor(a)+n*57)*(1-o)+Gr(Math.floor(a+1)+n*57)*o)*2-1)}return t};function qr(e=Hr){let t=new Float32Array(e*4),n=zr.map(Wr),[r,i]=Ur;for(let a=0;a<e;a++){let o=r+(i-r)*(a+.5)/e,s=Kr(o);for(let e of[!0,!1]){let c=0,l=60;for(let t of n){if(t.away>72e3!==e)continue;let n=Math.abs(o-t.bearing),r=t.rise*(.3*Math.exp(-((n*1.1)**1.4))+.7*Math.exp(-((n/7)**2)));r<=c||(c=r,l=t.away/1e3)}let u=Math.min(o-r,i-o,8)/8,d=a*4+(e?0:2);t[d]=Math.max(c*(1+.3*s)*u,0),t[d+1]=l}}return t}function Jr(){let e=new _(qr(),Hr,1);return e.format=f,e.type=l,e.minFilter=e.magFilter=T,e.needsUpdate=!0,e}var Yr=`
uniform highp sampler2D uAlps;
vec2 alpsAt(float column, bool far) {
	float x = column * ${Hr}.0 - 0.5, f = fract(x);
	vec4 a = texelFetch(uAlps, ivec2(clamp(int(floor(x)), 0, 2047), 0), 0);
	vec4 b = texelFetch(uAlps, ivec2(clamp(int(floor(x)) + 1, 0, 2047), 0), 0);
	vec4 m = mix(a, b, f);
	return far ? m.xy : m.zw;
}
vec3 withAlps(vec3 behind, vec3 dir, vec3 lit, float clear) {
	if (dir.y > 0.03 || dir.y < -0.004 || clear <= 0.0) return behind;
	float bearing = degrees(atan(dir.x, -dir.z));
	if (bearing < 0.0) bearing += 360.0;
	float column = (bearing - ${Ur[0]}.0) / ${Ur[1]-Ur[0]}.0;
	if (column <= 0.0 || column >= 1.0) return behind;
	float up = degrees(asin(dir.y)), soft = max(fwidth(up), 0.002);
	for (int i = 0; i < 2; i++) {
		vec2 ridge = alpsAt(column, i == 0);
		float inside = smoothstep(-soft, soft, ridge.x - up) * clear;
		// Rock and forest below, snow towards the crest, all but lost in fifty miles of blue air.
		float high = clamp(up / max(ridge.x, 0.05), 0.0, 1.0);
		float snow = smoothstep(0.55, 0.95, high + 0.25 * (fract(sin(floor(column * 900.0) * 12.9) * 4375.5) - 0.5));
		vec3 rock = mix(vec3(0.05, 0.065, 0.06), vec3(0.62, 0.66, 0.72), i == 0 ? snow : snow * 0.25) * lit;
		// Their feet stand in the valley haze, which hides them first.
		float over = smoothstep(-0.15, 0.7, up / max(ridge.x, 0.3));
		vec3 kept = exp(-ridge.y * vec3(0.010, 0.0145, 0.023)) * over;
		behind = mix(behind, rock * kept + behind * (1.0 - kept) * mix(vec3(1.0), vec3(0.84, 0.89, 0.95), over), inside);
	}
	return behind;
}`,Xr={minX:1216,minZ:-2880,maxX:1920,maxZ:-2032},Zr=260,X=e=>e.toFixed(1),Qr={west:2816,east:2816,north:2432,south:1e3},$r=`
uniform vec3 uLand;
uniform float uWhite;
const float LAND_Y = -6.0;
float landHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float landNoise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(landHash(i), landHash(i + vec2(1, 0)), f.x),
		mix(landHash(i + vec2(0, 1)), landHash(i + vec2(1, 1)), f.x), f.y);
}
/** Colour of the ground at a place; pixel is how many metres a pixel spans there. */
vec3 landAt(vec2 p, float pixel) {
	float green = landNoise(p / 900.0) * 0.6 + landNoise(p / 260.0) * 0.4;
	float out_ = smoothstep(2500.0, 9000.0, length(p));
	vec3 wood = mix(vec3(0.045, 0.07, 0.03), vec3(0.11, 0.14, 0.055), landNoise(p / 140.0));
	// Streets turn with the quarter; between them houses with red or grey roofs and dark yards.
	float turn = floor(landNoise(p / 1500.0) * 5.0) * 0.4;
	vec2 q = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p / vec2(26.0, 17.0);
	float kind = landHash(floor(q));
	vec3 roof = kind < 0.42 ? vec3(0.27, 0.12, 0.075) : kind < 0.7 ? vec3(0.2, 0.19, 0.19)
		: kind < 0.85 ? vec3(0.33, 0.3, 0.26) : vec3(0.07, 0.09, 0.045);
	roof *= 0.75 + 0.5 * landHash(floor(q) + 7.0);
	roof = mix(roof, vec3(0.19, 0.155, 0.125), smoothstep(6.0, 30.0, pixel));
	float woods = smoothstep(0.5 - 0.22 * out_, 0.62 - 0.22 * out_, green);
	vec3 colour = mix(roof, wood, woods);
	return mix(colour, vec3(0.74, 0.78, 0.84), uWhite * mix(0.8, 0.35, woods)) * uLand;
}
/** 0 inside the map and at the lake, 1 at the map's rim. */
float rimOf(vec2 p) {
	vec2 before = (p - vec2(${X(I.minX)}, ${X(I.minZ)})) / vec2(${X(Qr.west)}, ${X(Qr.north)});
	vec2 behind = (vec2(${X(I.maxX)}, ${X(I.maxZ)}) - p) / vec2(${X(Qr.east)}, ${X(Qr.south)});
	vec2 least = min(before, behind);
	float far = 1.0 - min(least.x, least.y);
	float ragged = landNoise(p / 130.0) * 0.12;
	vec2 low = vec2(${X(Xr.minX)}, ${X(Xr.minZ)}), high = vec2(${X(Xr.maxX)}, ${X(Xr.maxZ)});
	float beside = length(max(max(low - p, p - high), 0.0));
	return smoothstep(0.8, 0.98, far + ragged - 0.04) * smoothstep(0.0, ${X(Zr)}, beside);
}
/** The ground as it is seen: itself, the open country, or between the two at the rim. */
vec3 pastRim(vec3 ground, vec2 p, float pixel) {
	float rim = rimOf(p);
	if (rim <= 0.0) return ground;
	vec3 land = landAt(p, pixel);
	return rim < 1.0 ? mix(ground, land, rim) : land;
}
`,ei=`
varying vec3 vDir;
void main() {
	vec4 seen = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0);
	vDir = transpose(mat3(viewMatrix)) * (seen.xyz / seen.w);
	gl_Position = vec4(position.xy, 1.0, 1.0);
}`,ti=`
varying vec3 vDir;
${or}
${$r}
${Yr}
uniform vec3 uEye, uLow, uMoonDir;
uniform float uMoonGlow, uClear;
uniform sampler2D uCloudView;
uniform vec2 uScreen;
uniform bool uCloudy;

vec3 sunDisc(vec3 dir, vec3 colour) {
	float off = acos(clamp(dot(dir, uSunDir), -1.0, 1.0)) / 0.00465;
	float soft = max(fwidth(off), 0.02);
	if (off > 1.0 + soft * 2.0) return vec3(0.0);
	float rim = sqrt(max(1.0 - min(off, 1.0) * min(off, 1.0), 0.0));
	return colour * (0.4 + 0.6 * rim) * smoothstep(1.0 + soft, 1.0 - soft, off);
}
/** A little larger than life, as the eye remembers it; lit from where the sun is. */
vec4 moonDisc(vec3 dir) {
	vec3 side = normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0))), up = cross(side, uMoonDir);
	vec2 at = vec2(dot(dir, side), dot(dir, up)) / 0.0072;
	float r = length(at);
	if (r > 1.1 || dot(dir, uMoonDir) < 0.0) return vec4(0.0);
	vec3 n = side * at.x + up * at.y - uMoonDir * sqrt(max(1.0 - r * r, 0.0));
	float lit = smoothstep(-0.05, 0.25, dot(n, uSunDir));
	float seas = smoothstep(0.35, 0.7, landNoise(at * 1.7 + 4.2) * 0.7 + landNoise(at * 5.0) * 0.3);
	float soft = max(fwidth(r), 0.02);
	return vec4(vec3(1.0, 0.95, 0.86) * mix(1.0, 0.5, seas) * (lit + 0.012) * uMoonGlow,
		smoothstep(1.0 + soft, 1.0 - soft, r));
}
void main() {
	vec3 dir = normalize(vDir);
	if (dir.y < 0.0) {
		// Down by the river one stands below the open country: only haze is left to see of it there.
		float way = uEye.y > LAND_Y ? (uEye.y - LAND_Y) / max(-dir.y, 1e-4) : 60000.0;
		vec2 at = uEye.xz + dir.xz * way;
		vec3 land = way > 40000.0 ? uLand * 0.14 : landAt(at, way * fwidth(dir.y) / max(-dir.y, 0.02));
		vec3 near = withAlps(land, dir, uLand, uClear);
		gl_FragColor = vec4(near, 1.0);
		return;
	}
	vec3 light = behindClouds(dir);
	light = withAlps(light, dir, uLand * 0.8, uClear);
	vec4 moon = moonDisc(dir);
	light = mix(light, light + moon.rgb, moon.a);
	light += sunDisc(dir, uLow * 14.0);
	// Under a closed cover no clear sky shines through where the clouds meet the horizon.
	light = mix(light, uGrey, uLid * uLid * smoothstep(0.09, 0.03, dir.y));
	if (uCloudy) {
		vec4 clouds = texture2D(uCloudView, gl_FragCoord.xy / uScreen);
		light = light * clouds.a + clouds.rgb;
	}
	gl_FragColor = vec4(light, 1.0);
}`,ni=class{mesh;constructor(){let e=new p({uniforms:{...k,uSlab:j.uSlab,uAlps:{value:Jr()},uClear:{value:1},uCloudy:{value:!1}},vertexShader:ei,fragmentShader:ti,depthWrite:!1,fog:!1}),t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),n=new ne().setAttribute(`position`,new he(t,3));this.mesh=new ue(n,e),this.mesh.name=`sky`,this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=1e3}update(e){let t=this.mesh.material.uniforms;t.uClear.value=e,t.uCloudy.value=k.uCloudView.value!==null}dispose(){this.mesh.material.uniforms.uAlps.value.dispose(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}},ri=[.47,.41,.34],ii=[.18,.17,.155],ai=[.75,.77,.8],oi=.6,si=.9,ci=.5,li=[.52,.44,.35],ui=1.6;function di(e,t,n,r,i,a){let o=Math.max(n,0),s=Math.sqrt(1-o*o),c=Math.min(si*o/Math.max(s,1e-4),1),l=s/Math.PI*c,u=(e,t,n)=>{let a=ii[n]+(ai[n]-ii[n])*r,s=e*l+.5*oi*t+.5*a*(e*o+t),c=ri[n]*s/(1-ci*ri[n]);return Math.min(c/Math.max(t,1e-4),3)*(1-i)+li[n]*i};return a.setRGB(u(e.r,t.r,0),u(e.g,t.g,1),u(e.b,t.b,2))}var fi=.7,pi={sun:.36,sky:.45};function mi(e,t,n,r){let i=fi*n;return r.copy(e).multiplyScalar(1-i*(1-pi.sky)).add(hi.copy(t).multiplyScalar(i*pi.sun))}var hi=new oe,Z=(e,t,n)=>e+(t-e)*Math.min(Math.max(n,0),1),Q=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)},gi=e=>.2126*e.r+.7152*e.g+.0722*e.b,_i=.22;function vi(e){let t=.2126*e[0]+.7152*e[1]+.0722*e[2];for(let n=0;n<3;n++)e[n]+=(t-e[n])*_i}var yi=e=>Math.min(Math.max((3-e)/9,0),1),bi=4096,xi=.8,Si=.35,Ci=(e,t)=>De((e+136)%365+1,t-9),wi=class{sun=new n(0xffffff,3);fill=new v(0xbfd4ee,7037525,1);heaven=new b;now=De(Oe.summer,12);moon=Ci(Oe.summer,12);exposure=1;clouded=()=>!1;pictured=!1;prepare;lid=0;gain=[0,0,0];moonlight=0;glow=0;level=new oe;dir=new h(0,1,0);day=mr();above=new oe;direct=new oe;open=new oe;flashed=0;air;constructor(e){this.sun.castShadow=!0,this.sun.shadow.mapSize.set(bi,bi),this.sun.shadow.bias=-25e-5,e.add(this.sun,this.sun.target,this.fill,this.heaven),e.userData.light=this}set(e){this.air=e,this.now=De(Oe[e.season],e.hour),this.moon=Ci(Oe[e.season],e.hour);let t=this.now.altitude,n=Sr(t,this.day);vi(n.sun),vi(n.low),vi(n.high),vi(n.sky),this.lid=this.clouded()?Q(.6,.94,e.cover):0,this.gain=n.skyGain;let r=Q(-3,-10,t);this.moonlight=xi*r*Q(-2,10,this.moon.altitude),this.glow=.075*Q(2,-8,t),k.uSunDir.value.set(...this.now.dir),k.uMoonDir.value.set(...this.moon.dir),k.uNightly.value=r,k.uPale.value=Z(1,.42,r),k.uMoonGlow.value=Z(.7,4,r)*Q(-1,2,this.moon.altitude),this.shine(e),this.balance(e),this.haze(e);let i=Math.max(this.lid*(1-.7*Q(.6,1,e.rain)),Q(.4,1,e.fog));this.exposure=Z(.5,.31,(t+9)/24)*(1+i*Z(.1,.6,(t+4)/14))*(1+.2*e.snowfall),this.flash(0)}shine(e){let{sun:t,day:n,lid:r}=this,i=this.now.altitude>-2.5;this.dir.set(...(i?this.now:this.moon).dir),k.uLightDir.value.copy(this.dir);let a=Math.exp(-(e.fog**2.6)*1.1)*(1-.98*r);i?(t.color.setRGB(...n.sun),k.uLow.value.setRGB(...n.low),k.uHigh.value.setRGB(...n.high)):(t.color.setRGB(.66,.79,1).multiplyScalar(this.moonlight*Si),k.uLow.value.copy(t.color),k.uHigh.value.copy(t.color));let{r:o,g:s,b:c}=t.color,l=Math.max(o,s,c,1e-5);t.color.multiplyScalar(1/l),t.intensity=l*a}balance(e){let{day:t,level:n,above:r,lid:i}=this,a=Math.max(this.dir.y,0);r.setRGB(...t.sky),r.r+=this.moonlight*.1+this.glow*2.4,r.g+=this.moonlight*.13+this.glow*2.2,r.b+=this.moonlight*.2+this.glow*2,k.uFill.value.copy(r).multiplyScalar(1/Math.PI),n.copy(k.uLow.value).multiplyScalar(a).add(r);let o=Z(.5,.2,e.rain)*(1+.35*e.snow),{uGrey:s,uLand:c,uBounce:l}=k;s.value.setScalar(gi(n)*.8).lerp(n,.2);let u=this.glow*i*1.6,d=Z(Z(.52,o,i),.85,Q(.4,1,e.fog))/Math.PI;s.value.setRGB(s.value.r*d+u,s.value.g*d+u*.78,s.value.b*d+u*.6),r.multiplyScalar(1-i),r.r+=s.value.r*Math.PI*i,r.g+=s.value.g*Math.PI*i,r.b+=s.value.b*Math.PI*i,c.value.copy(k.uLow.value).multiplyScalar(a*(1-i)*t.hold/Math.PI),c.value.r+=r.r/Math.PI,c.value.g+=r.g/Math.PI,c.value.b+=r.b/Math.PI;let f=this.direct.copy(this.sun.color).multiplyScalar(this.sun.intensity),p=yi(this.now.altitude);mi(r,k.uLow.value,e.cover*(1-i),this.open),di(f,this.open,a,e.snow,p,k.uWalls.value),k.uWhiteWall.value=gi(this.open)/Math.PI*(1+ui*p),l.value.copy(c.value).multiplyScalar(Z(.2,.5,e.snow)),l.value.r+=this.glow*.9,l.value.g+=this.glow*.62,l.value.b+=this.glow*.4}haze(e){let t=.026*e.fog**2.6+e.snowfall*.0022+e.rain*3e-4,n=Z(1.1,2.4,Q(.4,.9,e.cover))+.8*Q(16,3,this.now.altitude);k.uThick.value.set(n+e.rain*2,t,Z(160,46,Q(.35,1,e.fog))),k.uLid.value=Math.max(this.lid,Q(.4,1,e.fog)),k.uShine.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*.5),k.uWhite.value=e.snow}flash(e){this.flashed=e;let{fill:t,above:n}=this;this.pictured?(t.color.setRGB(.72,.84,1),t.groundColor.setRGB(.3,.34,.4),t.intensity=e*5):(t.color.copy(n),t.groundColor.copy(k.uBounce.value).multiplyScalar(Math.PI),t.intensity=1.2+this.flashed*5)}follow(e,t){let n=Math.min(Math.max(e.position.distanceTo(t)*1.15,90),1500),r=2*n/bi,i=Math.round(t.x/r)*r,a=Math.round(t.z/r)*r;this.sun.target.position.set(i,t.y,a),this.sun.position.copy(this.sun.target.position).addScaledVector(this.dir,2600),this.sun.shadow.normalBias=r*2.4;let o=this.sun.shadow.camera;o.left=o.bottom=-n,o.right=o.top=n,o.near=200,o.far=5200,o.updateProjectionMatrix(),this.sun.target.updateMatrixWorld(),this.see(e)}see(e){e.updateMatrixWorld(),k.uEye.value.copy(e.position),A.uRay.value.extractRotation(e.matrixWorld).multiply(e.projectionMatrixInverse),A.uFar.value.set(e.near,e.far),this.air&&this.prepare?.(this.air)}},Ti=512,Ei=`
varying vec2 vUv;
uniform vec3 uLand;
uniform float uWhite;
uniform bool uCloudy;
${Ar}
void main() {
	float turn = (vUv.x - 0.5) * 6.2831853, up = (vUv.y - 0.5) * 3.1415927;
	vec3 dir = vec3(cos(up) * cos(turn), sin(up), cos(up) * sin(turn));
	vec3 eye = vec3(0.0, 12.0, 0.0);
	vec3 above = vec3(dir.x, max(dir.y, 0.015), dir.z);
	// The sun itself shines through its own light; its glow is blunted, or it would sparkle twice.
	vec3 light = skyAt(normalize(above), 0.6);
	if (uCloudy && dir.y > 0.0) {
		float way;
		vec4 clouds = cloudsAlong(eye, dir, 60000.0, 0.5, 48, way);
		// A closed cover sheds the light that light.ts gives it, more from above than from the side.
		vec3 cover = uGrey * (1.0 - clouds.a) * (0.72 + 0.6 * dir.y);
		// In fair weather clouds are drawn a little brighter than what they send into the streets.
		light = light * clouds.a + mix(clouds.rgb * 0.8, cover, 0.85 * uLid);
	}
	// The eye sets its white between sun and sky, for this light as for the sun's (light.ts).
	light = mix(light, vec3(dot(light, vec3(0.2126, 0.7152, 0.0722))), ${_i});
	light = mix(light, uGrey, uLid * smoothstep(0.1, 0.02, dir.y));
	light = throughFog(light, eye, normalize(above), 60000.0);
	// Low down a street sees walls, not horizon; below it the ground.
	vec3 walls = uLand * mix(vec3(0.27, 0.24, 0.2), vec3(0.4), uWhite * 0.5);
	// At night the lamps between the houses light them, and they light each other.
	walls += uBounce * uNightly * 1.6;
	vec3 ground = uBounce * uNightly * 0.6 + uLand * mix(vec3(0.21, 0.195, 0.175), vec3(0.72, 0.76, 0.82), uWhite);
	light = mix(mix(walls, light, 0.45), light, smoothstep(0.05, 0.3, dir.y));
	light = mix(ground, light, smoothstep(-0.06, 0.02, dir.y));
	gl_FragColor = vec4(light, 1.0);
}`,Di=class{renderer;scene;picture=new w(Ti,Ti/2,{type:c,minFilter:C,magFilter:C,wrapS:E,depthBuffer:!1});material=new p({uniforms:{...k,...j,uDrift:{value:new x},uFlash:{value:k.uFlash.value.clone()},uLaneHigh:{value:0},uHeld:{value:.4},uVeils:{value:new t},uEye:{value:new h},uCloudy:{value:!1}},vertexShader:q,fragmentShader:Ei,depthTest:!1,depthWrite:!1});quad=new M(this.material);blur;made=null;drawn=new Float64Array(8).fill(NaN);now=new Float64Array(8);bright=1;wait=0;constructor(e,t){this.renderer=e,this.scene=t,this.blur=new _e(e),this.picture.texture.mapping=303}changed(e,t){let{now:n,drawn:r}=this,i=t.now.altitude;n[0]=i/(i<12?.7:2.5),n[1]=e.cover/.05,n[2]=e.fog/.08,n[3]=e.snow/.12,n[4]=e.rain/.15,n[5]=e.snowfall/.2,n[6]=t.clouded()?9:0,n[7]=t.moonlight*30;let a=0;for(let e=0;e<8;e++){let t=Math.abs(n[e]-r[e]);a=Math.max(a,Number.isNaN(t)?99:t)}return a}update(e,t){let{r:n,g:r,b:i}=k.uLand.value,a=Math.max(.2126*n+.7152*r+.0722*i,1e-4),o=this.changed(e,t);this.wait--,(o>6||o>1&&this.wait<=0)&&(this.drawn.set(this.now),this.bright=a,this.wait=12,this.draw(t.clouded()));let s=yi(t.now.altitude);this.scene.environmentIntensity=(1+ui*s)*a/this.bright}draw(e){let{renderer:t,material:n}=this;n.uniforms.uCloudy.value=e;let r=t.getRenderTarget();t.setRenderTarget(this.picture),this.quad.render(t),t.setRenderTarget(r),this.made=this.blur.fromEquirectangular(this.picture.texture,this.made),t.setRenderTarget(r),this.scene.environment=this.made.texture}dispose(){this.picture.dispose(),this.made?.dispose(),this.blur.dispose(),this.material.dispose(),this.quad.dispose()}},Oi={uRoofAt:{value:new t(0,0,1,0)},uRoofSize:{value:new x}},ki=`
uniform vec4 uRoofAt;
uniform vec2 uRoofSize;
float outOfDoors(vec3 p) {
	vec2 q = p.xz - uRoofAt.xy;
	float t = dot(q, uRoofAt.zw), s = abs(q.y * uRoofAt.z - q.x * uRoofAt.w);
	return t > 0.0 && t < uRoofSize.x && s < uRoofSize.y ? 0.0 : 1.0;
}`;function Ai(e){e&&Oi.uRoofAt.value.set(...e.from,...e.dir),Oi.uRoofSize.value.set(e?.length??0,e?e.wide/2:0)}var[ji,Mi,Ni]=[.3,.12,.35],Pi=()=>({value:Array.from({length:8},()=>new t)}),Fi={uCarAt:Pi(),uCarSize:Pi()},Ii=0,Li=`
uniform vec4 uCarAt[8], uCarSize[8];
float outOfCars(vec3 p) {
	for (int i = 0; i < 8; i++) {
		vec4 at = uCarAt[i], size = uCarSize[i];
		if (size.x <= 0.0) return 1.0;
		vec2 q = p.xz - at.xy;
		if (abs(dot(q, at.zw)) < size.x && abs(q.y * at.z - q.x * at.w) < size.y && p.y > size.z && p.y < size.w)
			return 0.0;
	}
	return 1.0;
}`;function Ri(){Ii=0,Fi.uCarSize.value[0].set(0,0,0,0)}function zi({x:e,y:t,z:n,fx:r,fy:i,fz:a},{length:o,width:s,height:c}){if(Ii>=8)return;let l=1/Math.max(Math.hypot(r,a),1e-6),u=Math.abs(i)*o/2;Fi.uCarAt.value[Ii].set(e,n,r*l,a*l);let d=Fi.uCarSize.value;d[Ii].set(o/2+ji,s/2,t-Ni-u,t+c+Mi+u),Ii++,d[Ii]?.set(0,0,0,0)}var Bi=15e3,Vi=8,Hi=20,Ui=52,Wi=`
attribute vec4 seed;
uniform vec3 uEye, uFall, uNearAt, uHalfAt, uWideAt;
uniform float uSnowing, uClock;
uniform vec2 uScreen;
varying vec2 vSide;
varying float vShow, vAway;
${ki}
${Li}
void main() {
	bool near = seed.w < 0.3, half_ = seed.w < 0.64;
	float box = near ? ${Vi}.0 : half_ ? ${Hi}.0 : ${Ui}.0;
	float own = fract(seed.w * 57.0);
	vec3 at = seed.xyz * box + (near ? uNearAt : half_ ? uHalfAt : uWideAt);
	vec3 off = mod(at - uEye + box * 0.5, box) - box * 0.5;
	if (uSnowing > 0.5) {
		float turn = uClock * (0.5 + own) + own * 40.0;
		off += vec3(sin(turn), 0.25 * sin(turn * 1.7), cos(turn * 0.8)) * (0.12 + 0.2 * own);
	}
	float away = length(off);
	vec3 along = normalize(uFall);
	vec3 across = normalize(cross(along, off));
	// A drop is thinner than a pixel a few steps away: keep the pixel and take its strength.
	float pixel = away * 2.0 / (projectionMatrix[1][1] * uScreen.y);
	float wide, tall;
	if (uSnowing > 0.5) {
		float size = 0.007 + 0.013 * own * own;
		wide = tall = max(size, pixel * 0.9);
		vShow = min(size * size / (wide * wide) * 1.6, 1.0);
		across = normalize(cross(vec3(0.0, 1.0, 0.0), off));
		along = normalize(cross(off, across));
	} else {
		// Half a drop's width, and half of how far it falls while a shutter is open for a sixtieth.
		float size = 0.0006 + 0.0008 * own;
		wide = max(size, pixel * 0.6);
		tall = 0.045 + 0.05 * own;
		vShow = min(size / wide * 1.9, 1.0) * 0.42;
	}
	off += across * position.x * wide + along * position.y * tall;
	vShow *= smoothstep(uSnowing > 0.5 ? 0.35 : 0.7, uSnowing > 0.5 ? 1.4 : 2.6, away) * (1.0 - smoothstep(box * 0.36, box * 0.5, away));
	// None in a gateway, where a house stands over the eye.
	vShow *= outOfDoors(uEye + off);
	// None in a tram or a bus whose room is drawn.
	if (vShow > 0.0) vShow *= outOfCars(uEye + off);
	vSide = position.xy;
	vAway = away;
	gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * off, 1.0);
}`,Gi=`
varying vec2 vSide;
varying float vShow, vAway;
uniform highp sampler2D uDepth;
uniform vec2 uScreen, uFar;
uniform float uSnowing;
uniform vec3 uGrey, uLand, uFill;
void main() {
	float deep = texture2D(uDepth, gl_FragCoord.xy / uScreen).r;
	float there = uFar.x * uFar.y / (uFar.y - deep * (uFar.y - uFar.x));
	float here = 1.0 / gl_FragCoord.w;
	float shape = uSnowing > 0.5 ? smoothstep(1.0, 0.2, length(vSide))
		: (1.0 - vSide.x * vSide.x) * (1.0 - vSide.y * vSide.y);
	float show = vShow * shape * smoothstep(0.0, 0.4, there - here);
	if (show < 0.004) discard;
	// A drop shows the whole sky upside down, whatever stands behind it; a flake is lit like snow.
	vec3 light = uSnowing > 0.5 ? uLand * 1.25 + uFill * 0.1 : uGrey * 1.25 + uFill * 0.4 + 0.012;
	gl_FragColor = vec4(light, show);
}`,Ki=class{drops=Bi;scene=new a;geometry=new d;material=new p({uniforms:{...k,...A,...Oi,...Fi,uDepth:{value:null},uFall:{value:new h(0,-1,0)},uNearAt:{value:new h},uHalfAt:{value:new h},uWideAt:{value:new h},uSnowing:{value:0}},vertexShader:Wi,fragmentShader:Gi,transparent:!0,side:2,depthTest:!1,depthWrite:!1});constructor(){let{geometry:e}=this,t=new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]);e.setAttribute(`position`,new he(t,3)),e.setIndex([0,1,2,0,2,3]);let n=new Float32Array(Bi*4),r=e=>{let t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};for(let e=0;e<n.length;e++)n[e]=r(e+1);e.setAttribute(`seed`,new s(n,4));let i=new ue(e,this.material);i.frustumCulled=!1,this.scene.add(i),this.scene.matrixWorldAutoUpdate=!1}draw(e,{air:t,time:n,camera:r},i){let a=Math.max(t.rain,t.snowfall);if(a<.01)return;let o=t.snowfall>t.rain,s=this.material.uniforms,c=s.uFall.value,l=t.wind*(o?.5:.32);c.set(t.windTo[0]*l,o?-1.25:-8.6,t.windTo[1]*l),this.move(s.uNearAt.value,c,n,Vi),this.move(s.uHalfAt.value,c,n,Hi),this.move(s.uWideAt.value,c,n,Ui),s.uSnowing.value=+!!o,s.uDepth.value=i,this.geometry.instanceCount=Math.ceil(Bi*Math.min(a,1));let u=e.autoClear;e.autoClear=!1,e.render(this.scene,r),e.autoClear=u}move(e,t,n,r){e.set(t.x*n%r,t.y*n%r,t.z*n%r)}dispose(){this.geometry.dispose(),this.material.dispose()}},qi=`
varying vec2 vUv;
uniform mat4 uRay;
uniform vec3 uEye;
uniform sampler2D uPicture, uCloudView;
uniform highp sampler2D uDepth;
uniform bool uFront, uOurs;
${or}
${$r}
void main() {
	// Its alpha belongs to the lamps (render/compose.ts) and goes through as it is.
	vec4 before = texture2D(uPicture, vUv);
	vec3 colour = before.rgb;
	// A kept version's light brings its own haze.
	if (!uOurs) {
		gl_FragColor = before;
		return;
	}
	float deep = texture2D(uDepth, vUv).r;
	vec2 at = vUv * 2.0 - 1.0;
	vec4 there = uRay * vec4(at, deep * 2.0 - 1.0, 1.0);
	vec3 dir = normalize((uRay * vec4(at, 1.0, 1.0)).xyz);
	if (deep < 1.0) {
		vec3 way = there.xyz / there.w;
		vec3 spot = uEye + way;
		float far = length(way);
		// Whoever walks at the rim, as on the Isar in the south, sees what is built there.
		vec3 open_ = mix(colour, pastRim(colour, spot.xz, far * 0.001), smoothstep(350.0, 900.0, far));
		colour = throughAir(open_, uEye, dir, far);
	} else if (dir.y < 0.0) {
		// The river's valley lies lower than the open country: from down there no ray ever meets it,
		// and a way of less than nothing would make light brighter instead of paler.
		float way = uEye.y > LAND_Y ? (uEye.y - LAND_Y) / max(-dir.y, 1e-4) : 60000.0;
		colour = throughAir(colour, uEye, dir, min(way, 60000.0));
		// Far away land and sky melt into one: no line is left between them.
		vec3 level = normalize(vec3(dir.x, 0.0, dir.z));
		colour = mix(colour, mix(behindClouds(level), uGrey, uLid * uLid), smoothstep(12000.0, 60000.0, way));
	} else {
		// Mist of rain lies in the streets; overhead a storm stands out against it. Real fog hides all.
		float seen = uLid * (1.0 - smoothstep(0.0015, 0.006, uThick.y)) * smoothstep(0.0, 0.15, dir.y);
		colour = mix(throughFog(colour, uEye, dir, 60000.0), colour, 0.65 * seen);
	}
	if (uFront) {
		vec4 clouds = texture2D(uCloudView, vUv);
		colour = colour * clouds.a + clouds.rgb;
	}
	// Less than one step of a screen's 256 greys, so that no rings show where fog slowly brightens.
	float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
	gl_FragColor = vec4(colour * (0.993 + 0.014 * grain), before.a);
}`,Ji=class{clouds;falling;heaven;weather;material=new p({uniforms:{...k,...A,uPicture:{value:null},uDepth:{value:null},uFront:{value:!1},uOurs:{value:!0}},vertexShader:q,fragmentShader:qi,depthTest:!1,depthWrite:!1});quad=new M(this.material);constructor(e,t,n,r){this.clouds=e,this.falling=t,this.heaven=n,this.weather=r}size(e,t){k.uScreen.value.set(e,t),this.clouds.size(e,t)}render(e,t,n,r){let{heaven:i,weather:a}=this,o=i.visible&&a.visible&&this.clouds.front;o&&this.clouds.draw(e,r,t.depth);let s=this.material.uniforms;s.uPicture.value=t.colour,s.uDepth.value=t.depth,s.uFront.value=o,s.uOurs.value=i.visible,e.setRenderTarget(n),this.quad.render(e),a.visible&&this.falling.draw(e,r,t.depth)}dispose(){this.material.dispose(),this.quad.dispose()}},Yi=5.2,Xi=6,$=e=>{let t=Math.sin(e*91.3458+4.1)*47453.5453;return t-Math.floor(t)},Zi=()=>({power:0,bolt:!1,x:0,z:0,shape:0,turn:0});function Qi(e,t,n){let r=Math.floor(e/Yi),i=e-(r+$(r)*.75)*Yi;if(n.power=0,n.bolt=$(r+.7)<.75,i<0||$(r+.1)>t*.92)return n;let a=2+Math.floor($(r+.2)*3);for(let e=0,t=0;e<a;e++)i>=t&&(n.power+=Math.exp(-(i-t)/.05)*(1-.22*e)),t+=.05+.11*$(r+e*.13);n.power=Math.min(n.power+.16*Math.exp(-i/.22),1);let o=r*2.39996+$(r+.4)*.7,s=1500+3600*$(r+.5)**1.6;return n.x=Math.cos(o)*s,n.z=Math.sin(o)*s,n.shape=Math.floor($(r+.6)*Xi),n.turn=$(r+.8)*Math.PI*2,n}function $i(e,t,n,r){let i=[e,t];for(let e=0;e<6;e++){let t=[i[0]];for(let a=1;a<i.length;a++){let[o,s]=[i[a-1],i[a]],c=n/1.85**e,l=t=>($(r+e*13.1+a*1.7+t)-.5)*c;t.push([(o[0]+s[0])/2+l(0),(o[1]+s[1])/2+l(3)*.4,(o[2]+s[2])/2+l(6)],s)}i=t}return i}function ea(e,t,n,r){for(let i=1;i<t.length;i++){let a=t[i-1],o=t[i],s=r?n*(1-i/t.length):n;for(let[t,n]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])e.a.push(...a),e.b.push(...o),e.corner.push(t,n),e.power.push(s)}}function ta(e){let t={a:[],b:[],corner:[],power:[]},n=e*101.3+3,r=$i([0,1,0],[($(n)-.5)*.5,0,($(n+1)-.5)*.5],.34,n);ea(t,r,1,!1);for(let e=0;e<9;e++){let i=r[Math.floor((.12+.7*$(n+e*3.3))*r.length)],a=.1+.3*$(n+e*5.1),o=$(n+e*7.7)*6.28;ea(t,$i(i,[i[0]+Math.cos(o)*a*.8,Math.max(i[1]-a*.9,.03),i[2]+Math.sin(o)*a*.8],a*.5,n+e*11),.34,!0)}return t}var na={vertex:`
	attribute vec3 to;
	attribute vec2 corner;
	attribute float power;
	uniform vec3 uFoot;
	uniform vec2 uScreen;
	uniform float uTall, uTurn;
	varying vec2 vAcross;
	varying float vPower;
	vec4 seen(vec3 p) {
		float c = cos(uTurn), s = sin(uTurn);
		vec3 at = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c) * uTall;
		return projectionMatrix * viewMatrix * vec4(at + uFoot, 1.0);
	}
	void main() {
		vec4 a = seen(position), b = seen(to);
		vec2 way = normalize((b.xy / b.w - a.xy / a.w) * uScreen + 1e-5);
		gl_Position = corner.y > 0.5 ? b : a;
		// A few pixels of glow around a channel that is itself thinner than a pixel.
		float wide = (2.0 + 4.5 * power) * max(uScreen.y / 1080.0, 0.6);
		gl_Position.xy += vec2(-way.y, way.x) * corner.x * wide / uScreen * 2.0 * gl_Position.w;
		vAcross = corner;
		vPower = power * smoothstep(1.0, 0.8, position.y);
	}`,fragment:`
	varying vec2 vAcross;
	varying float vPower;
	uniform float uPower;
	void main() {
		float off = abs(vAcross.x);
		float core = smoothstep(0.3, 0.05, off) * 26.0 + exp(-off * off * 5.0) * 1.6 * (1.0 - off);
		gl_FragColor = vec4(vec3(0.74, 0.84, 1.0) * core * vPower * uPower, 1.0);
	}`},ra=class{mesh;now=Zi();starts=[0];constructor(){let e={a:[],b:[],corner:[],power:[]};for(let t=0;t<Xi;t++){let n=ta(t);for(let t of[`a`,`b`,`corner`,`power`])e[t]=e[t].concat(n[t]);this.starts.push(e.power.length)}let t=new ne,n=(e,n,r)=>t.setAttribute(e,new he(new Float32Array(n),r));n(`position`,e.a,3),n(`to`,e.b,3),n(`corner`,e.corner,2),n(`power`,e.power,1);let r=new p({uniforms:{uFoot:{value:k.uFlash.value.clone()},uScreen:k.uScreen,uTall:{value:1e3},uTurn:{value:0},uPower:{value:0}},vertexShader:na.vertex,fragmentShader:na.fragment,blending:2,transparent:!0,depthWrite:!1,side:2});this.mesh=new ue(t,r),this.mesh.name=`lightning`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1002,this.mesh.visible=!1}update(e,t,n){let r=Qi(e,t,this.now),i=this.mesh.material.uniforms;if(this.mesh.visible=r.power>.01&&r.bolt,k.uFlash.value.set(r.x,n+350,r.z,r.power*2.6),r.power<=0)return 0;i.uFoot.value.set(r.x,-5,r.z),i.uTall.value=n+260,i.uTurn.value=r.turn,i.uPower.value=r.power;let a=this.starts[r.shape];return this.mesh.geometry.setDrawRange(a,this.starts[r.shape+1]-a),r.power*Math.min(1800/Math.hypot(r.x,r.z),1)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},ia=[6.752,-16.72,-1.46,-.6,14.261,19.18,-.05,.6,18.616,38.78,.03,-.5,5.278,46,.08,.2,5.242,-8.2,.13,-.8,7.655,5.22,.34,0,5.919,7.41,.5,1,19.846,8.87,.77,-.3,4.599,16.51,.85,.8,16.49,-26.43,.96,1,13.42,-11.16,.97,-.9,7.755,28.03,1.14,.5,22.961,-29.62,1.16,-.4,20.69,45.28,1.25,-.4,10.139,11.97,1.35,-.7,6.977,-28.97,1.5,-.8,7.577,31.89,1.58,-.4,5.419,6.35,1.64,-.8,5.438,28.61,1.65,-.6,5.604,-1.2,1.69,-.9,5.679,-1.94,1.77,-.9,5.533,-.3,2.23,-.9,5.796,-9.67,2.09,-.9,11.062,61.75,1.79,.5,11.031,56.38,2.37,-.4,11.897,53.69,2.44,-.4,12.257,57.03,3.31,-.4,12.9,55.96,1.77,-.4,13.399,54.93,2.04,-.4,13.792,49.31,1.86,-.8,2.53,89.26,1.98,.1,14.845,74.16,2.08,.7,15.345,71.83,3,-.3,.675,56.54,2.24,.6,.153,59.15,2.28,0,.945,60.72,2.47,-.8,1.43,60.24,2.68,-.3,1.907,63.67,3.37,-.7,3.405,49.86,1.8,.1,3.136,40.96,2.12,-.6,.14,29.09,2.06,-.6,1.162,35.62,2.05,.9,2.065,42.33,2.26,.6,23.079,15.21,2.49,-.4,23.063,28.08,2.42,.9,.22,15.18,2.84,-.8,21.736,9.88,2.39,.7,2.12,23.46,2,.6,.726,-17.99,2.04,.5,20.371,40.26,2.23,.1,20.77,33.97,2.48,.5,19.75,45.13,2.87,-.5,19.512,27.96,3.05,.5,18.835,33.36,3.5,-.4,18.982,32.69,3.25,-.5,19.771,10.61,2.72,.7,10.333,19.84,2.08,.6,11.818,14.57,2.14,-.3,11.235,20.52,2.56,-.3,6.629,16.4,1.93,-.4,5.992,44.95,1.9,-.4,9.46,-8.66,1.98,.7,14.75,27.07,2.35,.5,15.578,26.71,2.22,-.4,16.504,21.49,2.78,.3,17.582,12.56,2.08,-.3,17.943,51.49,2.23,.7,16.006,-22.62,2.29,-.8,18.403,-34.38,1.85,-.4,18.921,-26.3,2.05,-.8,21.31,62.59,2.45,-.2,3.791,24.11,2.87,-.7,3.77,24.11,3.7,-.7,3.819,24.05,3.63,-.7,3.763,24.37,4.3,-.7,3.772,23.95,4.18,-.7,12.263,-17.54,2.59,-.5,7.14,-26.39,1.83,.1,6.378,-17.96,1.98,-.8],aa=420,oa=Math.PI/180;function sa(e,t,n){let r=(100.46+.985647*(9496.5+e-1+t/24)+Ee.lon+15*t)*oa,[i,a]=[Math.sin(r),Math.cos(r)],[o,s]=[Math.sin(Ee.lat*oa),Math.cos(Ee.lat*oa)];return n.set(-i,a,0,s*a,s*i,o,o*a,o*i,-s)}function ca(e,t){let[n,r]=[e*15*oa,t*oa];return[Math.cos(r)*Math.cos(n),Math.cos(r)*Math.sin(n),Math.sin(r)]}var la={vertex:`
	attribute vec2 light;
	uniform mat3 uTurn;
	uniform float uClock, uNightly;
	uniform vec2 uScreen;
	varying vec3 vLight;
	void main() {
		vec3 dir = uTurn * position;
		gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * dir * 20000.0, 1.0);
		gl_Position.z = gl_Position.w;
		float up = max(dir.y, 0.0);
		// Low stars shine through more air: fainter, redder and restless.
		float air = exp(-0.28 / max(up, 0.02)) * 1.3;
		float seed = fract(position.x * 91.7 + position.y * 37.3) * 6.28;
		float flicker = 1.0 + (0.35 - 0.3 * up) * sin(uClock * (5.0 + 3.0 * sin(seed)) + seed)
			* sin(uClock * 3.1 + seed * 7.0);
		float power = pow(10.0, -0.4 * light.x);
		vec3 tint = mix(vec3(1.0, 0.95, 0.9), light.y > 0.0 ? vec3(1.0, 0.72, 0.5) : vec3(0.7, 0.82, 1.0),
			abs(light.y));
		vLight = tint * min(pow(power, 0.6) * 1.7, 3.0) * air * flicker * uNightly * step(0.01, dir.y);
		gl_PointSize = clamp(2.0 + 1.3 * power, 2.0, 4.0) * max(uScreen.y / 900.0, 0.9);
	}`,fragment:`
	varying vec3 vLight;
	uniform sampler2D uCloudView;
	uniform vec2 uScreen;
	uniform bool uCloudy;
	void main() {
		float r = length(gl_PointCoord - 0.5) * 2.0;
		float clear = uCloudy ? texture2D(uCloudView, gl_FragCoord.xy / uScreen).a : 1.0;
		gl_FragColor = vec4(vLight * clear * exp(-r * r * 3.0), 1.0);
	}`},ua=class{points;turn=new ie;constructor(){let e=ia.length/4+aa,t=new Float32Array(e*3),n=new Float32Array(e*2),r=e=>{let t=Math.sin(e*78.233)*43758.5453;return t-Math.floor(t)};for(let i=0;i<e;i++){let e=i*4<ia.length,a=e?ia[i*4]:r(i)*24,o=e?ia[i*4+1]:Math.asin(r(i+.3)*2-1)/oa;t.set(ca(a,o),i*3),n[i*2]=e?ia[i*4+2]:3.3+1.7*r(i+.6)**.6,n[i*2+1]=e?ia[i*4+3]:r(i+.8)*1.4-.8}let i=new ne;i.setAttribute(`position`,new he(t,3)),i.setAttribute(`light`,new he(n,2));let a=new p({uniforms:{uTurn:{value:this.turn},uClock:k.uClock,uNightly:k.uNightly,uScreen:k.uScreen,uCloudView:k.uCloudView,uCloudy:{value:!1}},vertexShader:la.vertex,fragmentShader:la.fragment,blending:2,depthWrite:!1,transparent:!0});this.points=new ce(i,a),this.points.name=`stars`,this.points.frustumCulled=!1,this.points.renderOrder=1001}update(e,t){this.points.visible=k.uNightly.value>.01,this.points.visible&&(sa(e,t,this.turn),this.points.material.uniforms.uCloudy.value=k.uCloudView.value!==null)}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}},da=({scene:e,renderer:t,pass:n})=>{let r=e.userData.light,i=new b;i.name=`weather`;let[a,o,s]=[new Un,new ni,new ua],[c,l,u]=[new Rr,new Ki,new ra],d=new Di(t,e),f=()=>i.visible&&r.heaven.visible;return i.add(u.mesh),r.heaven.add(o.mesh,s.points),n(new Ji(c,l,r.heaven,i)),r.clouded=f,r.pictured=!0,r.prepare=e=>{f()||(c.hide(),e.flash=0),a.update(t,r.gain,r.moonlight,r.glow),c.make(t,e,r.now.altitude),d.update(e,r);let n=Oe[e.season];s.update(n,e.hour-(n>87&&n<300?2:1));let i=Math.max(1-e.fog*5-e.rain*2,0)*(1-r.lid*.7);o.update(i*(1-.75*k.uNightly.value))},{layer:`weather`,object:i,update(e){k.uClock.value=e.time;let{air:n}=e,i=Math.max(n.rain-.7,0)/.3;n.flash=u.update(e.time,i,c.field.base),r.flash(n.flash),c.update(t,e),o.mesh.material.uniforms.uCloudy.value=!c.front,s.points.material.uniforms.uCloudy.value=!c.front},dispose(){for(let e of[a,o,s,c,l,u,d])e.dispose()}}};export{wi as a,q as c,Xe as d,Ai as i,Bn as l,Ri as n,Ar as o,zi as r,or as s,da as t,hn as u};