import{A as e,B as t,Et as n,G as r,K as i,L as a,Mn as o,On as s,P as c,W as l,X as u,Xn as d,Yn as f,Zn as p,_t as m,c as h,dt as g,ft as _,m as v,mt as y,s as b}from"./BK18iPPK.js";import{i as x}from"./B-BLEP_z.js";import{_ as ee,a as S,c as C,g as w,l as te,m as ne,o as re,s as T,t as E,u as ie,x as D}from"./wC9L-f1v.js";var ae=[`hedge`,`flowers`,`parterre`];function O(e){let{plots:t,plotAt:n}=e,r=[],i=0;for(let e=0;e<t.length;){let[a,o,s]=t.subarray(e,e+3),c=[...t.subarray(e+3,e+3+s)].map(e=>{let t=Array.from({length:e},(e,t)=>[n[(i+t)*2]/100,n[(i+t)*2+1]/100]);return i+=e,oe(t)});r.push({kind:ae[a],tall:o/100,rings:c}),e+=3+s}return r}function oe(e){let[t,n]=[e[0],e.at(-1)];return Math.hypot(t[0]-n[0],t[1]-n[1])<.02?e.slice(0,-1):e}var k=e=>e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0)/2;function A(e,t){let n=Math.sign(k(e))||1,r=e.length;return e.map((i,a)=>{let[o,s]=[e[(a+r-1)%r],e[(a+1)%r]],c=(e,t)=>{let r=Math.hypot(t[0]-e[0],t[1]-e[1])||1;return[-(t[1]-e[1])/r*n,(t[0]-e[0])/r*n]},[l,u]=[c(o,i),c(i,s)],d=Math.max(1+l[0]*u[0]+l[1]*u[1],.4);return[i[0]+(l[0]+u[0])/d*t,i[1]+(l[1]+u[1])/d*t]})}var j=[.75,1.85],M=e=>e.kind===`parterre`?[A(e.rings[0],j[0]),A(e.rings[0],j[1])]:e.rings,se=class{pos=[];normal=[];leaf=[];index=[];put(e,t,n,r,i){return this.pos.push(e,t,n),this.normal.push(...r),this.leaf.push(...i),this.pos.length/3-1}},N=.9;function ce(e,t,n,r){let i=t.kind===`hedge`,a=i?t.tall:.035,o=(e,r)=>i?[e/N,r/N,w(`hedge`)]:[n,t.kind===`parterre`?2:1,-1],c=M(t),l=i?.09:.2,u=c.map((e,t)=>A(e,t?-l:l)),d=i?c:c.map((e,t)=>A(e,t?.3:-.3));c.forEach((t,n)=>{let s=(Math.sign(k(t))||1)*(n?-1:1),c=0;for(let f=0;f<t.length;f++){let p=(f+1)%t.length,[m,h]=[t[f],t[p]],g=Math.hypot(h[0]-m[0],h[1]-m[1]);if(g<.001)continue;let _=[(h[1]-m[1])/g*s,-(h[0]-m[0])/g*s],v=[[d[n][f],d[n][p],i?-.15:-.07,i?0:2],[m,h,i?a-l:a*.6,i?.25:3],[u[n][f],u[n][p],a,1]].map(([t,n,i,a])=>[t,n].map((t,n)=>e.put(t[0],r(t[0],t[1])+i,t[1],[_[0],a,_[1]],o(c+n*g,i))));for(let t=0;t<2;t++){let[[n,r],[i,a]]=[v[t],v[t+1]];e.index.push(n,r,a,n,a,i)}c+=g}});let p=u.map(e=>e.map(([e,t])=>new f(e,t))),m=e.pos.length/3;for(let t of p.flat())e.put(t.x,r(t.x,t.y)+a,t.y,[0,1,0],o(t.x,t.y));for(let[t,n,r]of s.triangulateShape(p[0],p.slice(1)))e.index.push(m+t,m+n,m+r)}function le({pos:e,normal:t,index:n}){let r=t=>[e[t*3],e[t*3+1],e[t*3+2]];for(let e=0;e<n.length;e+=3){let[i,a,o]=[n[e],n[e+1],n[e+2]],[s,c,l]=[r(i),r(a),r(o)],[u,d]=[c,l].map(e=>[e[0]-s[0],e[1]-s[1],e[2]-s[2]]);(u[1]*d[2]-u[2]*d[1])*t[i*3]+(u[2]*d[0]-u[0]*d[2])*t[i*3+1]+(u[0]*d[1]-u[1]*d[0])*t[i*3+2]<0&&([n[e+1],n[e+2]]=[o,a])}return n}function ue(e,t,n){let r=new se;e.forEach((e,i)=>{e.kind===`hedge`===t&&ce(r,e,i*3,n)});let i=new h;return i.setAttribute(`position`,new b(new Float32Array(r.pos),3)),i.setAttribute(`normal`,new b(new Float32Array(r.normal),3)),i.setAttribute(`leaf`,new b(new Float32Array(r.leaf),3)),i.setIndex(new b(new Uint32Array(le(r)),1)),i}function de(e,t,n){let r=!1;for(let i of e)for(let e=0,a=i.length-1;e<i.length;a=e++){let[[o,s],[c,l]]=[i[e],i[a]];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function fe(e,t,n,r){let i=M(e),a=e.kind===`parterre`?.36:.46,[o,s]=[0,1].map(e=>i[0].map(t=>t[e]));for(let c=Math.min(...o);c<Math.max(...o);c+=a)for(let o=Math.min(...s);o<Math.max(...s);o+=a){let s=c+(x(c,o)-.5)*a*.8,l=o+(x(o,c)-.5)*a*.8;if(!de(i,s,l))continue;let u=t+(e.kind===`parterre`?0:Math.floor(s/4)+Math.floor(l/3))+Math.floor(x(s,l)*3),d=.4+x(s,9)*.14;r.push({x:s,y:n(s,l)+.05,z:l,kind:1,size:d,lean:[0,0],patch:u})}}function pe(e,t,n){e.rings.forEach((r,i)=>{let a=(Math.sign(k(r))||1)*(i?-1:1);for(let i=0;i<r.length;i++){let[o,s]=[r[i],r[(i+1)%r.length]],c=Math.hypot(s[0]-o[0],s[1]-o[1]),l=[(s[1]-o[1])/(c||1)*a,-(s[0]-o[0])/(c||1)*a],u=Math.round(c*7);for(let r=0;r<u;r++){let i=(r+x(o[0],r))/u,[a,c]=[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i],d=e.tall*(1-.92*x(c,r)**2.2);n.push({x:a-l[0]*.05,y:t(a,c)+d-.06,z:c-l[1]*.05,kind:0,size:.15+x(r,a)*.12,lean:[l[0],l[1]],patch:0})}}})}function me(e,t){let n=[];return e.forEach((e,r)=>e.kind===`hedge`?pe(e,t,n):fe(e,r*3,t,n)),n}var P=class{side;from;order;minX=1/0;minZ=1/0;cols;rows;constructor(e,t){this.side=t;let[n,r]=[-1/0,-1/0];for(let t of e)this.minX=Math.min(this.minX,t.x),this.minZ=Math.min(this.minZ,t.z),n=Math.max(n,t.x),r=Math.max(r,t.z);this.cols=Math.floor((n-this.minX)/this.side)+1,this.rows=Math.floor((r-this.minZ)/this.side)+1;let i=e.map(e=>this.cellOf(e.x,e.z));this.from=new Uint32Array(this.cols*this.rows+1);for(let e of i)this.from[e+1]++;for(let e=1;e<this.from.length;e++)this.from[e]+=this.from[e-1];let a=this.from.slice();this.order=new Uint32Array(e.length),i.forEach((e,t)=>this.order[a[e]++]=t)}cellOf=(e,t)=>Math.floor((t-this.minZ)/this.side)*this.cols+Math.floor((e-this.minX)/this.side);around(e,t,n,r){let i=Math.max(Math.floor((e-n-this.minX)/this.side),0),a=Math.min(Math.floor((e+n-this.minX)/this.side),this.cols-1),o=Math.max(Math.floor((t-n-this.minZ)/this.side),0),s=Math.min(Math.floor((t+n-this.minZ)/this.side),this.rows-1),c=0;if(i>a)return c;for(let e=o;e<=s;e++){let t=this.from[e*this.cols+a+1];for(let n=this.from[e*this.cols+i];n<t&&c<r.length;n++)r[c++]=this.order[n]}return c}},F={spring:[0xd8322b,0xf2c230,0xf3eee2,0xe77fa6,8077199,0xee7a2a],summer:[0xc9262e,0xf1ece4,0xf09a1e,5917352,0xe0709c,0xf3cf3f],autumn:[0xa8431f,0xe0a92a,8134451,0xe9e2d3,0xd06a24,9195405],winter:[4938298,5595455,4938298,5857343,4938298,5595455]},I=34,L=6e3,R=8,z={uPetals:{value:F.summer.map(e=>new v(e))},uBloom:{value:1},uTuftReach:{value:I}},B=`
	uniform mediump sampler2DArray uLeaves;
	uniform vec3 uPetals[6];
	uniform float uBloom;
	varying vec3 vLeaf;
	varying vec4 vBed;
	varying vec3 vFacing;
	vec3 plantUpward = vec3(0.0, 1.0, 0.0);
	vec3 plantLying = vec3(0.0, 1.0, 0.0);
	float plantLeaf = 0.0;
	float plantLight = 1.0;
	${S}
	#define vUpward plantLying
	vec3 petalOf(float patchOf) { return uPetals[int(mod(patchOf, 6.0))]; }
`,V=`
	plantUpward = normalize(vFacing);
	plantLight = vBed.y;
	plantLying = plantLies(plantUpward.y);
	float bedAway = distance(cameraPosition, vCity);
	vec3 bedGreen = vec3(0.054, 0.08, 0.025);
	#ifdef BED_TUFT
		vec2 bedTexel = texture(uLeaves, vLeaf, -0.8).rg;
		float bedMask = clamp((bedTexel.g - 0.42) / max(fwidth(bedTexel.g), 0.02) + 0.5, 0.0, 1.0);
		if (bedMask < 0.05) discard;
		if (vBed.z < 0.5) {
			// A twig of a hedge: hidden when seen from its edge, and as dark as the leaves behind it.
			vec3 bedFlat = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
			bedMask *= smoothstep(0.2, 0.5, abs(dot(bedFlat, normalize(vViewPosition))));
			if (bedMask < 0.05) discard;
		}
		plantLeaf = vBed.z > 0.5 ? 1.0 : 0.3;
		// Tones over a half are petals, the others leaves.
		float bedPetal = vBed.z > 0.5 ? smoothstep(0.46, 0.56, bedTexel.r) : 0.0;
		vec3 bedLeaves = vBed.z > 0.5 ? bedGreen * (0.5 + 2.6 * min(bedTexel.r, 0.7))
			: vec3(0.058, 0.082, 0.023) * (0.25 + 1.9 * bedTexel.r);
		diffuseColor = vec4(mix(bedLeaves, petalOf(vBed.x) * (0.55 + 0.6 * bedTexel.r), bedPetal), bedMask);
	#else
		if (vBed.z < 0.5) {
			vec2 bedTexel = texture(uLeaves, vLeaf).rg;
			plantLeaf = 0.5;
			// Leaves at the shears' edge lie every way; between them one looks into the dark.
			float bedOwn = bedTexel.r * 61.0;
			plantUpward = normalize(plantUpward + 0.7 * vec3(cos(bedOwn), 0.6 * sin(bedOwn * 1.7), sin(bedOwn)));
			// A hedge is thin in places, and new shoots are lighter than old leaves.
			float bedThick = cityNoise(vec2(vCity.x + vCity.z, vCity.y * 1.6) * 1.3);
			diffuseColor.rgb = mix(bedGreen, bedGreen * vec3(1.35, 1.2, 0.9), smoothstep(0.5, 0.9, bedThick))
				* (0.1 + 0.5 * bedTexel.r + 2.1 * bedTexel.r * bedTexel.r) * (0.65 + 0.7 * bedThick);
		} else {
			float bedBase = vBed.x + (vBed.z > 1.5 ? 0.0 : floor(vCity.x / 4.0) + floor(vCity.z / 3.0));
			float bedFine = cityNoise(vCity.xz * 9.0) * 0.6 + cityNoise(vCity.xz * 23.0) * 0.4;
			// Close by it is earth under leaves; from afar the flowers close over it.
			float bedFar = smoothstep(10.0, ${I.toFixed(1)}, bedAway);
			vec3 bedLow = mix(vec3(0.075, 0.055, 0.038), bedGreen * 1.3, smoothstep(0.3, 0.55, bedFine));
			vec3 bedOne = petalOf(bedBase + floor(cityHash(floor(vCity.xz / 0.4)) * 3.0));
			vec3 bedAll = (petalOf(bedBase) + petalOf(bedBase + 1.0) + petalOf(bedBase + 2.0)) / 3.0;
			// From the street the flowers hide their leaves, from above the leaves show between them.
			float bedSeen = mix(0.75, 0.42, clamp((cameraPosition.y - vCity.y) / bedAway * 2.0, 0.0, 1.0));
			float bedBlur = smoothstep(30.0, 80.0, bedAway);
			vec3 bedHigh = mix(bedGreen * 1.5, mix(bedOne, bedAll, bedBlur),
				mix(smoothstep(0.42, 0.62, bedFine), bedSeen, bedBlur));
			diffuseColor.rgb = mix(bedLow, bedHigh, bedFar);
		}
	#endif
`,H=`varying vec3 vLeaf;
varying vec4 vBed;
varying vec3 vFacing;`;function he(){let e=new m({roughness:.85});return T(e,{soak:.25,film:.45,head:B,colour:V},`plants-bed`,{head:`attribute vec3 leaf;\nuniform vec3 uEye;\n${H}`,place:`
			vec3 plantAt = position;
			// From high above a bed is only a hand over its lawn; lifting it a little keeps the two apart.
			// An offset of its depth alone did that too, and the hidden sky made dark blots of it.
			if (leaf.z < 0.0) plantAt.y += min(distance(uEye, position) * 0.0006, 0.6);
			vec3 plantUp = normalize(normal);
			float plantClear = 0.0;
			vLeaf = leaf;
			vFacing = plantUp;
			// Below the leaves it is dark: a hedge's foot, a bed's edge.
			vBed = leaf.z < 0.0 ? vec4(leaf.x, 0.9, leaf.y, 0.0)
				: vec4(0.0, mix(0.45, 1.0, max(step(0.5, normal.y), smoothstep(0.0, 0.7, leaf.y))), 0.0, 0.0);`})}function ge(){let e=new m({roughness:.8,side:2});return e.alphaToCoverage=!0,e.defines={...e.defines,BED_TUFT:1},T(e,{soak:.2,film:.45,head:B,colour:V},`plants-tuft`,{head:`${H}
			attribute vec4 iPlace;
			attribute vec4 iTuft;
			uniform vec3 uEye;
			uniform float uTime, uBloom, uTuftReach;
			uniform vec2 uWind;`,place:`
			// iPlace: point and size (below zero for a hedge's twig). iTuft: lean, patch, luck.
			bool bedTwig = iPlace.w < 0.0;
			float bedSize = abs(iPlace.w)
				* (1.0 - smoothstep(uTuftReach * 0.7, uTuftReach, distance(uEye, iPlace.xyz)));
			float bedTurn = iTuft.w * 6.28 + position.z * 1.5708;
			vec3 bedUp = bedTwig
				? normalize(vec3(iTuft.x, 0.75, iTuft.y) + 0.5 * vec3(sin(bedTurn), 0.0, cos(bedTurn)))
				: vec3(0.0, 1.0, 0.0);
			vec3 bedSide = normalize(cross(bedUp, vec3(sin(bedTurn), 0.12, cos(bedTurn))));
			vec3 plantAt = iPlace.xyz + (bedSide * position.x + bedUp * position.y) * bedSize;
			float bedWind = length(uWind);
			plantAt.xz += uWind / max(bedWind, 0.01) * min(bedWind, 16.0) * 0.004 * position.y
				* (1.0 + sin(uTime * 3.1 + iPlace.x * 1.7 + iPlace.z * 1.3 + iTuft.w * 3.0));
			vec3 plantUp = normalize(vec3(iTuft.x, bedTwig ? 0.45 : 1.1, iTuft.y) + bedSide * position.x * 0.8);
			float plantClear = 0.1;
			vFacing = plantUp;
			vec2 bedCell = bedTwig ? vec2(0.0) : vec2(mod(uBloom, 2.0), floor(uBloom / 2.0));
			vec2 bedSpot = vec2(position.x + 0.5, 1.0 - position.y);
			vLeaf = vec3((bedCell + bedSpot) * 0.5,
				bedTwig ? ${ne(`bush`).toFixed(1)} : ${w(`flowers`).toFixed(1)});
			vBed = vec4(iTuft.z, 0.55 + 0.45 * position.y, bedTwig ? 0.0 : 1.0, 0.0);`})}var _e=class{group=new t;bodies;tufts;buffer=new i(new Float32Array(L*R),R);cells;words;hits=new Uint32Array(L);constructor(t,n){this.group.name=`beds`;let r=O(t),i=he();this.bodies=[!0,!1].map(e=>{let t=new _(ue(r,e,n),i);return t.castShadow=e,t.receiveShadow=!0,t});let a=me(r,n);this.cells=new P(a,12),this.words=new Float32Array(a.length*R),a.forEach((e,t)=>this.words.set(ve(e),t*R)),this.buffer.setUsage(e),this.tufts=new _(ye(this.buffer),ge()),this.tufts.frustumCulled=!1,this.tufts.receiveShadow=!0,this.group.add(...this.bodies,this.tufts)}season(e){z.uBloom.value=ee[e],F[e].forEach((e,t)=>z.uPetals.value[t].set(e))}update({camera:e,above:t}){let n=this.tufts.geometry,{x:r,z:i}=e.position,a=t>I?0:this.cells.around(r,i,I,this.hits),o=this.buffer.array,s=0;for(let e=0;e<a;e++){let t=this.hits[e]*R;if(!(Math.hypot(this.words[t]-r,this.words[t+2]-i)>I)){for(let e=0;e<R;e++)o[s*R+e]=this.words[t+e];s++}}n.instanceCount=s,this.tufts.visible=s>0,s&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,s*R),this.buffer.needsUpdate=!0)}dispose(){for(let e of[...this.bodies,this.tufts])e.geometry.dispose(),e.material.dispose()}},ve=e=>[e.x,e.y,e.z,e.kind?e.size:-e.size,e.lean[0],e.lean[1],e.patch,x(e.x,e.z)];function ye(e){let t=new r,n=[0,1].flatMap(e=>[-.5,0,e,.5,0,e,.5,1,e,-.5,1,e]);return t.setAttribute(`position`,new c(n,3)),t.setAttribute(`normal`,new c(n,3)),t.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),t.setAttribute(`iPlace`,new u(e,4,0)),t.setAttribute(`iTuft`,new u(e,4,4)),t.instanceCount=0,t}Object.assign(C,z);var U=Math.PI/180,W=`
	float plantFar = distance(uEye, iPlace.xyz);
	#ifdef PLANT_SUN
		// The shadow's camera stands where the light is.
		vec3 plantBack = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
		// Trees near the viewer throw the shadow of their own branches instead.
		float plantFade = step(plantReach.y, plantFar);
	#else
		vec3 plantBack = normalize(uEye - iPlace.xyz - vec3(0.0, iBox.x, 0.0));
		float plantFade = smoothstep(plantReach.z, plantReach.w, plantFar);
	#endif
	plantBack.y = min(plantBack.y, 0.995);
	plantBack = normalize(plantBack);
	vec3 plantRight = normalize(cross(vec3(0.0, 1.0, 0.0), plantBack));
	vec3 plantTop = cross(plantBack, plantRight);
	float plantHigh = asin(clamp(plantBack.y, 0.0, 1.0));
	float plantTall = iBox.x * cos(plantHigh) + iBox.y * sin(plantHigh);
	vec3 plantAt = iPlace.xyz + vec3(0.0, iBox.x, 0.0)
		+ plantRight * position.x * iBox.y + plantTop * position.y * plantTall;
	{
		float speed = length(uWind);
		vec2 to = uWind / max(speed, 0.01);
		float gust = 0.55 + 0.3 * sin(uTime * 0.7 - dot(iPlace.xz, to) * 0.045);
		float high = max(plantAt.y - iPlace.y, 0.0) / 15.0;
		plantAt.xz += to * speed * speed * 0.0021 * high * high * gust;
	}
	plantAt.xz += plantLean(iBox.w) * (plantAt.y - iPlace.y);
	// A tree that is not drawn as a card shrinks to a point and costs no pixels.
	if (plantFade <= 0.0) plantAt = iPlace.xyz;
	float plantRow = plantHigh < ${(E[1]*U).toFixed(4)}
		? clamp((plantHigh - ${(E[0]*U).toFixed(4)}) / ${((E[1]-E[0])*U).toFixed(4)}, 0.0, 1.0)
		: 1.0 + clamp((plantHigh - ${(E[1]*U).toFixed(4)}) / ${((E[2]-E[1])*U).toFixed(4)}, 0.0, 1.0);
	float plantOther = plantHand(iBox.w);
	float plantSide = fract((atan(plantBack.x, plantBack.z) - iPlace.w) * plantOther / 6.2831853) * 8.0;
	vec2 plantCell = vec2(floor(plantSide), min(floor(plantRow), ${E.length-2}.0));
	// Mostly one picture; the change to the next one is quick, so branches do not show twice.
	vMix = smoothstep(0.25, 0.75, vec2(plantSide, plantRow) - plantCell);
	vec2 plantHome = vec2(mod(iBox.z, uSheet.x), floor(iBox.z / uSheet.x));
	vec2 plantGrid = vec2(8.0, ${E.length}.0);
	vec2 plantSpot = position.xy * vec2(plantOther, 1.0) * 0.5 + 0.5;
	vec2 plantNext = vec2(mod(plantCell.x + 1.0, 8.0), plantCell.y + 1.0);
	vNear = vec4((plantHome + (plantCell + plantSpot) / plantGrid) / uSheet,
		(plantHome + (plantNext + plantSpot) / plantGrid) / uSheet);
`,G=`
attribute vec4 iPlace;
attribute vec4 iBox;
uniform vec3 uEye;
${re}
uniform float uTime;
uniform vec2 uWind, uSheet;
varying vec4 vNear;
varying vec2 vMix;
${D}
`,K=`
uniform sampler2D uFar, uFarFace;
varying vec4 vNear;
varying vec2 vMix;
vec4 plantMixed(sampler2D sheet) {
	return mix(
		mix(texture2D(sheet, vNear.xy), texture2D(sheet, vNear.zy), vMix.x),
		mix(texture2D(sheet, vNear.xw), texture2D(sheet, vNear.zw), vMix.x), vMix.y);
}
`,q=`
	vec4 plantTexel = plantMixed(uFar);
	vec2 plantStep = fwidth(vNear.xy) * vec2(textureSize(uFar, 0));
	float plantMip = max(log2(max(max(plantStep.x, plantStep.y), 1e-4)), 0.0);
	float plantMask = plantTexel.a * (1.0 + plantMip * 0.16);
`;function be(e){let t=new m({roughness:.85,side:2});return t.alphaToCoverage=!0,T(t,{soak:.22,film:.62,head:`
				${K}
				uniform float uLeafy;
				uniform mediump sampler2DArray uLeaves;
				uniform vec3 uLamp;
				varying vec2 vSpot, vEgg;
				varying vec3 vRight, vBack, vMiddle;
				varying float vFade, vOther;
				varying vec3 vHue;
				${D}
				float plantSunny = 1.0;
				vec3 plantUpward = vec3(0.0, 1.0, 0.0);
				vec3 plantLying = vec3(0.0, 1.0, 0.0);
				float plantLeaf = 0.0;
				float plantLight = 1.0;
				${S}
				// Snow asks for the direction the surface faces; on a card only the picture knows it.
				#define vUpward plantLying`,colour:`
				${q}
				// The pictures are too small for single leaves; a print of leaves over them brings those
				// back, in the colour and along the edge of the crown.
				float plantPrint = (texture(uLeaves, vec3(vSpot / 1.4, ${w(`hedge`).toFixed(1)}), -0.9).r - 0.5) * uLeafy;
				plantMask += plantPrint * 0.7 * smoothstep(0.02, 0.2, plantTexel.a);
				// Crowns in leaf have an edge, bare ones are a haze of twigs.
				plantMask = mix(min(plantTexel.a * 1.2, 1.0),
					clamp((plantMask - 0.4) / max(fwidth(plantMask), 0.05) + 0.5, 0.0, 1.0), smoothstep(0.2, 0.5, uLeafy));
				if (plantMask < 0.05 || plantSplit(gl_FragCoord.xy) >= vFade) discard;
				vec2 plantFace = (plantMixed(uFarFace).rg * 2.0 - 1.0) * vec2(vOther, 1.0);
				vec3 plantOut = vec3(plantFace, sqrt(max(1.0 - dot(plantFace, plantFace), 0.02)));
				plantUpward = normalize(vRight * plantOut.x + cross(vBack, vRight) * plantOut.y + vBack * plantOut.z);
				// Wood is grey or brown, leaves have a strong colour.
				float plantPale = min(plantTexel.r, plantTexel.b) / max(max(plantTexel.r, plantTexel.g), 1e-3)
					+ 0.25 * step(plantTexel.g, plantTexel.r);
				plantLeaf = uLeafy * (1.0 - smoothstep(0.86, 0.98, plantPale));
				// The picture holds the depth of the crown already; this is what its middle spray gets.
				plantLight = 0.62;
				plantSunny = 0.52 + 0.38 * plantLit(vMiddle + vBack * plantOut.z * vEgg.x * 0.8, vEgg, uLamp, uLeafy);
				plantLying = plantLies(mix(plantUpward.y * (0.3 + 0.25 * uSnow) + 0.3 * uSnow, plantUpward.y, uLeafy));
				diffuseColor = vec4(plantTexel.rgb * plantTexel.rgb * vHue * vHue * (0.97 + 2.0 * plantPrint), plantMask);`},`plants-far`,{crown:!0,head:`${G}
				attribute vec3 iHue;
				varying vec3 vRight, vBack, vHue, vMiddle;
				varying vec2 vSpot, vEgg;
				varying float vFade, vOther;`,place:`${W}
				vec3 plantUp = plantBack;
				vRight = plantRight;
				vBack = plantBack;
				vFade = plantFade;
				vHue = iHue;
				vOther = plantOther;
				vEgg = vec2(iBox.y, iBox.x * 0.88);
				vMiddle = plantRight * position.x * iBox.y + plantTop * position.y * plantTall
					- vec3(0.0, iBox.x * 0.16, 0.0);
				vSpot = position.xy * vec2(iBox.y, plantTall) + iPlace.xz;
				float plantClear = iBox.y;`},e)}function xe(e){let t=new y({side:2});return t.defines={PLANT_SUN:1},t.onBeforeCompile=t=>{Object.assign(t.uniforms,C,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${G}`).replace(`#include <begin_vertex>`,`${W}\n vec3 transformed = plantAt;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n${K}`).replace(`#include <map_fragment>`,`${q}\n if (plantMask < 0.42) discard;`)},t.customProgramCacheKey=()=>`plants-far-depth`,t}var Se={low:{near:8,far:60},medium:{near:16,far:110},high:{near:26,far:170}},Ce=46,J=150,Y=12,X=40,we=200;function Z(t,n,a,o){let s=new r,c=[`position`,`hub`,`normal`,`leaf`,`tint`,`sway`];c.forEach((e,t)=>s.setAttribute(e,n[t])),s.setIndex(n[c.length]);let l=new i(new Float32Array(2400),Y);l.setUsage(e),s.setAttribute(`iPlace`,new u(l,4,0)),s.setAttribute(`iShape`,new u(l,4,4)),s.setAttribute(`iHue`,new u(l,3,8)),s.setAttribute(`iTall`,new u(l,1,11));let d=a?t.near:t.far;s.setDrawRange(d.start,d.count),s.instanceCount=0;let f=new _(s,o);return f.name=a?`near`:`far`,f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.receiveShadow=!0,f.castShadow=a,{mesh:f,buffer:l,seen:0,all:0}}function Te({arrays:t,index:n}){return[new b(t.position,3),new b(t.hub,3),new b(t.normal,4,!0),new b(t.leaf,3).setUsage(e),new b(t.tint,4,!0).setUsage(e),new b(t.sway,4,!0),new b(n,1)]}var Ee=class{trees;models;group=new t;reach=new p(20,45,110,130);own={uOwn:{value:this.reach}};near;far;material=ie(this.own);depth=te(this.own);cells;hues=[];words;hits=new Uint32Array(12e3);range=new Float32Array(12e3);counts=new Float32Array(152);frustum=new a;view=new g;ball=new o(new d,1);constructor(e,t,n,r=!0){this.trees=e,this.models=t,this.group.name=`stand`,this.near=t.map((e,t)=>Z(e,n[t],!0,this.material)),this.far=t.map((e,t)=>Z(e,n[t],!1,this.material)),this.near.forEach((e,n)=>this.shade(e,t[n])),this.group.add(...this.near.map(e=>e.mesh),...this.far.map(e=>e.mesh)),this.words=new Float32Array(e.length*Y),this.cells=new P(e,X),this.season(`summer`),r&&this.group.add(...De(e,this.words,this.hues,this.own))}shade(e,t){let{mesh:n}=e,r=n.geometry;n.customDepthMaterial=this.depth,n.onBeforeShadow=()=>{r.setDrawRange(t.far.start,t.far.count),r.instanceCount=e.all},n.onAfterShadow=()=>{r.setDrawRange(t.near.start,t.near.count),r.instanceCount=e.seen}}season(e){let t=e===`autumn`?.2:.07;this.trees.forEach((e,n)=>{let r=this.models[e.model],[i,a,o]=[x(e.x,1),x(e.z,2),x(e.x,e.z)],s=.93+o*.14,c=e.wide/2/r.radius;this.words.set([e.x,e.y,e.z,e.turn,c,e.tall/2/r.half,i,e.wide/2],n*Y),this.words.set([s*(1+(i-.5)*t*2),s*(1+(a-.5)*t),s*(1-i*t),e.tall],n*Y+8)});for(let{list:e,hue:t}of this.hues)e.forEach((e,n)=>t.set(this.words.subarray(e*Y+8,e*Y+11),n*3)),t.needsUpdate=!0}update(e){let{camera:t}=e,n=t.position;C.uEye.value.copy(n),t.updateMatrixWorld(),this.view.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.view);let r=Math.max(Math.tan(t.fov*Math.PI/360)/Math.tan(Math.PI/6),.25),i=this.cells.around(n.x,n.z,J/r,this.hits);this.counts.fill(0);for(let e=0;e<i;e++){let t=this.hits[e]*Y,i=Math.hypot(this.words[t]-n.x,this.words[t+1]-n.y,this.words[t+2]-n.z)*r;if(this.range[e]=i,i>=J)continue;let a=Math.floor(i);this.counts[a]+=1-(i-a),this.counts[a+1]+=i-a}let a=Se[e.quality],o=Math.min(this.radiusFor(a.near),Ce),s=Math.max(this.radiusFor(a.far),o*1.35);this.reach.set(o*.45,o,s*.9,s).divideScalar(r);for(let e of this.near)e.all=e.seen=0;for(let e of this.far)e.all=e.seen=0;for(let e=0;e<i;e++)this.range[e]<s&&this.place(e,o,!0);for(let e=0;e<i;e++)this.range[e]<o&&this.place(e,o,!1);for(let e of this.near)Q(e);for(let e of this.far)Q(e)}radiusFor(e){let t=0;for(let n=0;n<J;n++){let r=t+this.counts[n];if(r>e)return n+(e-t)/this.counts[n];t=r}return J}place(e,t,n){let r=this.hits[e],i=this.trees[r];if(this.ball.center.set(i.x,i.y+i.tall/2,i.z),this.ball.radius=Math.max(i.tall,i.wide)*.6,this.frustum.intersectsSphere(this.ball)!==n)return;let a=(this.range[e]<t?this.near:this.far)[i.model];if(a.all>=we)return;let o=a.buffer.array;for(let e=0;e<Y;e++)o[a.all*Y+e]=this.words[r*Y+e];a.all++,n&&(a.seen=a.all)}dispose(){for(let{mesh:e}of[...this.near,...this.far])e.geometry.dispose();this.material.dispose(),this.depth.dispose()}};function Q({mesh:e,buffer:t,seen:n,all:r}){e.geometry.instanceCount=n,e.visible=r>0,r&&(t.clearUpdateRanges(),t.addUpdateRange(0,r*Y),t.needsUpdate=!0)}var $=1408;function De(e,t,i,a){let s=new Map;e.forEach((e,t)=>{let n=`${Math.floor(e.x/$)},${Math.floor(e.z/$)}`,r=s.get(n);r?r.push(t):s.set(n,[t])});let c=be(a),u=xe(a),f=new n(2,2);return[...s.values()].map(n=>{let a=new r;a.setIndex(f.index);for(let e of[`position`,`normal`])a.setAttribute(e,f.getAttribute(e));let[s,p,m]=[4,4,3].map(e=>new Float32Array(n.length*e)),h=new o,g=[];n.forEach((n,r)=>{let i=e[n];s.set(t.subarray(n*Y,n*Y+4),r*4),p.set([i.tall/2,i.wide/2,i.model,t[n*Y+6]],r*4),m.set(t.subarray(n*Y+8,n*Y+11),r*3),g.push(new d(i.x,i.y+i.tall/2,i.z))}),a.setAttribute(`iPlace`,new l(s,4)),a.setAttribute(`iBox`,new l(p,4));let v=new l(m,3);a.setAttribute(`iHue`,v),i.push({list:n,hue:v}),a.instanceCount=n.length,h.setFromPoints(g),h.radius+=20,a.boundingSphere=h;let y=new _(a,c);return y.name=`cards`,y.matrixAutoUpdate=!1,y.castShadow=y.receiveShadow=!0,y.customDepthMaterial=u,y.onBeforeShadow=(e,t,n,r)=>{C.uLamp.value.setFromMatrixColumn(r.matrixWorld,2).normalize()},y})}export{O as a,P as i,Te as n,_e as r,Ee as t};