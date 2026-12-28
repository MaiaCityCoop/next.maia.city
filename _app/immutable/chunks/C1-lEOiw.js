import{$n as e,An as t,F as n,G as r,K as i,Ot as a,Pn as o,Q as s,Qn as c,R as l,V as u,Zn as d,c as f,gt as p,h as m,j as h,mt as g,pt as _,q as v,s as y,yt as b}from"./Dy7uKZee.js";import{i as x}from"./B-BLEP_z.js";import{T as S,b as C,c as w,d as ee,g as te,l as T,o as E,s as ne,t as D,u as re,x as ie}from"./Da_agLnL.js";var ae=[`hedge`,`flowers`,`parterre`];function O(e){let{plots:t,plotAt:n}=e,r=[],i=0;for(let e=0;e<t.length;){let[a,o,s]=t.subarray(e,e+3),c=[...t.subarray(e+3,e+3+s)].map(e=>{let t=Array.from({length:e},(e,t)=>[n[(i+t)*2]/100,n[(i+t)*2+1]/100]);return i+=e,oe(t)});r.push({kind:ae[a],tall:o/100,rings:c}),e+=3+s}return r}function oe(e){let[t,n]=[e[0],e.at(-1)];return Math.hypot(t[0]-n[0],t[1]-n[1])<.02?e.slice(0,-1):e}var k=e=>e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0)/2;function A(e,t){let n=Math.sign(k(e))||1,r=e.length;return e.map((i,a)=>{let[o,s]=[e[(a+r-1)%r],e[(a+1)%r]],c=(e,t)=>{let r=Math.hypot(t[0]-e[0],t[1]-e[1])||1;return[-(t[1]-e[1])/r*n,(t[0]-e[0])/r*n]},[l,u]=[c(o,i),c(i,s)],d=Math.max(1+l[0]*u[0]+l[1]*u[1],.4);return[i[0]+(l[0]+u[0])/d*t,i[1]+(l[1]+u[1])/d*t]})}var j=[.75,1.85],M=e=>e.kind===`parterre`?[A(e.rings[0],j[0]),A(e.rings[0],j[1])]:e.rings,se=class{pos=[];normal=[];leaf=[];index=[];put(e,t,n,r,i){return this.pos.push(e,t,n),this.normal.push(...r),this.leaf.push(...i),this.pos.length/3-1}},N=.9;function ce(e,t,n,{height:r,cap:i}){let a=t.kind===`hedge`,o=a?t.tall:.035,s=(e,r)=>a?[e/N,r/N,C(`hedge`)]:[n,t.kind===`parterre`?2:1,-1],c=M(t),l=a?.09:.2,u=c.map((e,t)=>A(e,t?-l:l)),d=a?c:c.map((e,t)=>A(e,t?.3:-.3));c.forEach((t,n)=>{let i=(Math.sign(k(t))||1)*(n?-1:1),c=0;for(let f=0;f<t.length;f++){let p=(f+1)%t.length,[m,h]=[t[f],t[p]],g=Math.hypot(h[0]-m[0],h[1]-m[1]);if(g<.001)continue;let _=[(h[1]-m[1])/g*i,-(h[0]-m[0])/g*i],v=[[d[n][f],d[n][p],a?-.15:-.07,a?0:2],[m,h,a?o-l:o*.6,a?.25:3],[u[n][f],u[n][p],o,1]].map(([t,n,i,a])=>[t,n].map((t,n)=>e.put(t[0],r(t[0],t[1])+i,t[1],[_[0],a,_[1]],s(c+n*g,i))));for(let t=0;t<2;t++){let[[n,r],[i,a]]=[v[t],v[t+1]];e.index.push(n,r,a,n,a,i)}c+=g}});let f=e.pos.length/3;for(let[t,n]of u.flat())e.put(t,r(t,n)+o,n,[0,1,0],s(t,n));for(let t of i(u))e.index.push(f+t)}function le({pos:e,normal:t,index:n}){let r=t=>[e[t*3],e[t*3+1],e[t*3+2]];for(let e=0;e<n.length;e+=3){let[i,a,o]=[n[e],n[e+1],n[e+2]],[s,c,l]=[r(i),r(a),r(o)],[u,d]=[c,l].map(e=>[e[0]-s[0],e[1]-s[1],e[2]-s[2]]);(u[1]*d[2]-u[2]*d[1])*t[i*3]+(u[2]*d[0]-u[0]*d[2])*t[i*3+1]+(u[0]*d[1]-u[1]*d[0])*t[i*3+2]<0&&([n[e+1],n[e+2]]=[o,a])}return n}function P(e,t,n,r=e=>e*3){let i=new se;return e.forEach((e,a)=>{e.kind===`hedge`===t&&ce(i,e,r(a),n)}),i.index=le(i),i}function ue(e,t,n){let r=!1;for(let i of e)for(let e=0,a=i.length-1;e<i.length;a=e++){let[[o,s],[c,l]]=[i[e],i[a]];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function de(e,t,n,r){let i=M(e),a=e.kind===`parterre`?.36:.46,[o,s]=[0,1].map(e=>i[0].map(t=>t[e]));for(let c=Math.min(...o);c<Math.max(...o);c+=a)for(let o=Math.min(...s);o<Math.max(...s);o+=a){let s=c+(x(c,o)-.5)*a*.8,l=o+(x(o,c)-.5)*a*.8;if(!ue(i,s,l))continue;let u=t+(e.kind===`parterre`?0:Math.floor(s/4)+Math.floor(l/3))+Math.floor(x(s,l)*3),d=.4+x(s,9)*.14;r.push({x:s,y:n(s,l)+.05,z:l,kind:1,size:d,lean:[0,0],patch:u})}}function fe(e,t,n){e.rings.forEach((r,i)=>{let a=(Math.sign(k(r))||1)*(i?-1:1);for(let i=0;i<r.length;i++){let[o,s]=[r[i],r[(i+1)%r.length]],c=Math.hypot(s[0]-o[0],s[1]-o[1]),l=[(s[1]-o[1])/(c||1)*a,-(s[0]-o[0])/(c||1)*a],u=Math.round(c*7);for(let r=0;r<u;r++){let i=(r+x(o[0],r))/u,[a,c]=[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i],d=e.tall*(1-.92*x(c,r)**2.2);n.push({x:a-l[0]*.05,y:t(a,c)+d-.06,z:c-l[1]*.05,kind:0,size:.15+x(r,a)*.12,lean:[l[0],l[1]],patch:0})}}})}function F(e,t,n,r=[]){return e.kind===`hedge`?fe(e,n,r):de(e,t*3,n,r),r}var I=e=>{let n=e.map(e=>e.map(([e,t])=>new d(e,t)));return t.triangulateShape(n[0],n.slice(1)).flat()};function pe(e,t,n){let{pos:r,normal:i,leaf:a,index:o}=P(e,t,{height:n,cap:I}),s=new f;return s.setAttribute(`position`,new y(new Float32Array(r),3)),s.setAttribute(`normal`,new y(new Float32Array(i),3)),s.setAttribute(`leaf`,new y(new Float32Array(a),3)),s.setIndex(new y(new Uint32Array(o),1)),s}function me(e,t){let n=[];return e.forEach((e,r)=>F(e,r,t,n)),n}var L=class{side;from;order;minX=1/0;minZ=1/0;cols;rows;constructor(e,t){this.side=t;let[n,r]=[-1/0,-1/0];for(let t of e)this.minX=Math.min(this.minX,t.x),this.minZ=Math.min(this.minZ,t.z),n=Math.max(n,t.x),r=Math.max(r,t.z);this.cols=Math.floor((n-this.minX)/this.side)+1,this.rows=Math.floor((r-this.minZ)/this.side)+1;let i=e.map(e=>this.cellOf(e.x,e.z));this.from=new Uint32Array(this.cols*this.rows+1);for(let e of i)this.from[e+1]++;for(let e=1;e<this.from.length;e++)this.from[e]+=this.from[e-1];let a=this.from.slice();this.order=new Uint32Array(e.length),i.forEach((e,t)=>this.order[a[e]++]=t)}cellOf=(e,t)=>Math.floor((t-this.minZ)/this.side)*this.cols+Math.floor((e-this.minX)/this.side);around(e,t,n,r){let i=Math.max(Math.floor((e-n-this.minX)/this.side),0),a=Math.min(Math.floor((e+n-this.minX)/this.side),this.cols-1),o=Math.max(Math.floor((t-n-this.minZ)/this.side),0),s=Math.min(Math.floor((t+n-this.minZ)/this.side),this.rows-1),c=0;if(i>a)return c;for(let e=o;e<=s;e++){let t=this.from[e*this.cols+a+1];for(let n=this.from[e*this.cols+i];n<t&&c<r.length;n++)r[c++]=this.order[n]}return c}},R={spring:[0xd8322b,0xf2c230,0xf3eee2,0xe77fa6,8077199,0xee7a2a],summer:[0xc9262e,0xf1ece4,0xf09a1e,5917352,0xe0709c,0xf3cf3f],autumn:[0xa8431f,0xe0a92a,8134451,0xe9e2d3,0xd06a24,9195405],winter:[4938298,5595455,4938298,5857343,4938298,5595455]},z=6e3,B=8,V={uPetals:{value:R.summer.map(e=>new m(e))},uBloom:{value:1},uTuftReach:{value:34}},H=`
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
	${E}
	#define vUpward plantLying
	
	
	vec3 petalOf(float patchOf) { return uPetals[int(mod(floor(patchOf + 0.5), 6.0))]; }
`,U=`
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
			
			vec3 bedFlat = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
			bedMask *= smoothstep(0.2, 0.5, abs(dot(bedFlat, normalize(vViewPosition))));
			if (bedMask < 0.05) discard;
		}
		plantLeaf = vBed.z > 0.5 ? 1.0 : 0.3;
		
		float bedPetal = vBed.z > 0.5 ? smoothstep(0.46, 0.56, bedTexel.r) : 0.0;
		vec3 bedLeaves = vBed.z > 0.5 ? bedGreen * (0.5 + 2.6 * min(bedTexel.r, 0.7))
			: vec3(0.058, 0.082, 0.023) * (0.25 + 1.9 * bedTexel.r);
		diffuseColor = vec4(mix(bedLeaves, petalOf(vBed.x) * (0.55 + 0.6 * bedTexel.r), bedPetal), bedMask);
	#else
		if (vBed.z < 0.5) {
			vec2 bedTexel = texture(uLeaves, vLeaf).rg;
			plantLeaf = 0.5;
			
			float bedOwn = bedTexel.r * 61.0;
			plantUpward = normalize(plantUpward + 0.7 * vec3(cos(bedOwn), 0.6 * sin(bedOwn * 1.7), sin(bedOwn)));
			
			float bedThick = cityNoise(vec2(vCity.x + vCity.z, vCity.y * 1.6) * 1.3);
			diffuseColor.rgb = mix(bedGreen, bedGreen * vec3(1.35, 1.2, 0.9), smoothstep(0.5, 0.9, bedThick))
				* (0.1 + 0.5 * bedTexel.r + 2.1 * bedTexel.r * bedTexel.r) * (0.65 + 0.7 * bedThick);
		} else {
			float bedBase = vBed.x + (vBed.z > 1.5 ? 0.0 : floor(vCity.x / 4.0) + floor(vCity.z / 3.0));
			float bedFine = cityNoise(vCity.xz * 9.0) * 0.6 + cityNoise(vCity.xz * 23.0) * 0.4;
			
			float bedFar = smoothstep(10.0, ${34 .toFixed(1)}, bedAway);
			vec3 bedLow = mix(vec3(0.075, 0.055, 0.038), bedGreen * 1.3, smoothstep(0.3, 0.55, bedFine));
			vec3 bedOne = petalOf(bedBase + floor(cityHash(floor(vCity.xz / 0.4)) * 3.0));
			vec3 bedAll = (petalOf(bedBase) + petalOf(bedBase + 1.0) + petalOf(bedBase + 2.0)) / 3.0;
			
			float bedSeen = mix(0.75, 0.42, clamp((cameraPosition.y - vCity.y) / bedAway * 2.0, 0.0, 1.0));
			float bedBlur = smoothstep(30.0, 80.0, bedAway);
			vec3 bedHigh = mix(bedGreen * 1.5, mix(bedOne, bedAll, bedBlur),
				mix(smoothstep(0.42, 0.62, bedFine), bedSeen, bedBlur));
			diffuseColor.rgb = mix(bedLow, bedHigh, bedFar);
		}
	#endif
`,W=`varying vec3 vLeaf;
varying vec4 vBed;
varying vec3 vFacing;`;function G(e){V.uBloom.value=ie[e],R[e].forEach((e,t)=>V.uPetals.value[t].set(e))}function K(){let e=new b({roughness:.85});return w(e,{soak:.25,film:.45,head:H,colour:U},`plants-bed`,{head:`attribute vec3 leaf;\nuniform vec3 uEye;\n${W}`,place:`
			vec3 plantAt = position;
			
			
			if (leaf.z < 0.0) plantAt.y += min(distance(uEye, position) * 0.0006, 0.6);
			vec3 plantUp = normalize(normal);
			float plantClear = 0.0;
			vLeaf = leaf;
			vFacing = plantUp;
			
			vBed = leaf.z < 0.0 ? vec4(leaf.x, 0.9, leaf.y, 0.0)
				: vec4(0.0, mix(0.45, 1.0, max(step(0.5, normal.y), smoothstep(0.0, 0.7, leaf.y))), 0.0, 0.0);`})}function he(){let e=new b({roughness:.8,side:2});return e.alphaToCoverage=!0,e.defines={...e.defines,BED_TUFT:1},w(e,{soak:.2,film:.45,head:H,colour:U},`plants-tuft`,{head:`${W}
			attribute vec4 iPlace;
			attribute vec4 iTuft;
			uniform vec3 uEye;
			uniform float uTime, uBloom, uTuftReach;
			uniform vec2 uWind;`,place:`
			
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
				bedTwig ? ${te(`bush`).toFixed(1)} : ${C(`flowers`).toFixed(1)});
			vBed = vec4(iTuft.z, 0.55 + 0.45 * position.y, bedTwig ? 0.0 : 1.0, 0.0);`})}var ge=class{group=new u;bodies;tufts;buffer=new v(new Float32Array(z*B),B);cells;words;hits=new Uint32Array(z);constructor(e,t){this.group.name=`beds`;let n=O(e),r=K();this.bodies=[!0,!1].map(e=>{let i=new g(pe(n,e,t),r);return i.castShadow=e,i.receiveShadow=!0,i});let i=me(n,t);this.cells=new L(i,12),this.words=new Float32Array(i.length*B),i.forEach((e,t)=>this.words.set(_e(e),t*B)),this.buffer.setUsage(h),this.tufts=new g(q(this.buffer),he()),this.tufts.frustumCulled=!1,this.tufts.receiveShadow=!0,this.group.add(...this.bodies,this.tufts)}season(e){G(e)}update({camera:e,above:t}){let n=this.tufts.geometry,{x:r,z:i}=e.position,a=t>34?0:this.cells.around(r,i,34,this.hits),o=this.buffer.array,s=0;for(let e=0;e<a;e++){let t=this.hits[e]*B;if(!(Math.hypot(this.words[t]-r,this.words[t+2]-i)>34)){for(let e=0;e<B;e++)o[s*B+e]=this.words[t+e];s++}}n.instanceCount=s,this.tufts.visible=s>0,s&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,s*B),this.buffer.needsUpdate=!0)}dispose(){for(let e of[...this.bodies,this.tufts])e.geometry.dispose(),e.material.dispose()}},_e=e=>[e.x,e.y,e.z,e.kind?e.size:-e.size,e.lean[0],e.lean[1],e.patch,x(e.x,e.z)];function q(e){let t=new i,r=[0,1].flatMap(e=>[-.5,0,e,.5,0,e,.5,1,e,-.5,1,e]);return t.setAttribute(`position`,new n(r,3)),t.setAttribute(`normal`,new n(r,3)),t.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),t.setAttribute(`iPlace`,new s(e,4,0)),t.setAttribute(`iTuft`,new s(e,4,4)),t.instanceCount=0,t}Object.assign(T,V);var J=Math.PI/180,Y={key:``,open:``,end:``,head:`attribute vec4 iPlace, iBox;
attribute vec3 iHue;`},X=`
	float plantFar = distance(uEye, iPlace.xyz);
	#ifdef PLANT_SUN
		
		vec3 plantBack = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
		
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
	
	if (plantFade <= 0.0) plantAt = iPlace.xyz;
	float plantRow = plantHigh < ${(D[1]*J).toFixed(4)}
		? clamp((plantHigh - ${(D[0]*J).toFixed(4)}) / ${((D[1]-D[0])*J).toFixed(4)}, 0.0, 1.0)
		: 1.0 + clamp((plantHigh - ${(D[1]*J).toFixed(4)}) / ${((D[2]-D[1])*J).toFixed(4)}, 0.0, 1.0);
	float plantOther = plantHand(iBox.w);
	float plantSide = fract((atan(plantBack.x, plantBack.z) - iPlace.w) * plantOther / 6.2831853) * 8.0;
	vec2 plantCell = vec2(floor(plantSide), min(floor(plantRow), ${D.length-2}.0));
	
	vMix = smoothstep(0.25, 0.75, vec2(plantSide, plantRow) - plantCell);
	vec2 plantHome = vec2(mod(iBox.z, uSheet.x), floor(iBox.z / uSheet.x));
	vec2 plantGrid = vec2(8.0, ${D.length}.0);
	vec2 plantSpot = position.xy * vec2(plantOther, 1.0) * 0.5 + 0.5;
	vec2 plantNext = vec2(mod(plantCell.x + 1.0, 8.0), plantCell.y + 1.0);
	vNear = vec4((plantHome + (plantCell + plantSpot) / plantGrid) / uSheet,
		(plantHome + (plantNext + plantSpot) / plantGrid) / uSheet);
`,Z=`
uniform vec3 uEye;
${ne}
uniform float uTime;
uniform vec2 uWind, uSheet;
varying vec4 vNear;
varying vec2 vMix;
${S}
`,ve=`
uniform sampler2D uFar, uFarFace;
varying vec4 vNear;
varying vec2 vMix;
vec4 plantMixed(sampler2D sheet) {
	return mix(
		mix(texture2D(sheet, vNear.xy), texture2D(sheet, vNear.zy), vMix.x),
		mix(texture2D(sheet, vNear.xw), texture2D(sheet, vNear.zw), vMix.x), vMix.y);
}
`,ye=`
	vec4 plantTexel = plantMixed(uFar);
	vec2 plantStep = fwidth(vNear.xy) * vec2(textureSize(uFar, 0));
	float plantMip = max(log2(max(max(plantStep.x, plantStep.y), 1e-4)), 0.0);
	float plantMask = plantTexel.a * (1.0 + plantMip * 0.16);
`;function be(e,t=Y){let n=new b({roughness:.85,side:2});return n.alphaToCoverage=!0,w(n,{soak:.22,film:.62,head:`
				${ve}
				uniform float uLeafy;
				uniform mediump sampler2DArray uLeaves;
				uniform vec3 uLamp;
				varying vec2 vSpot, vEgg;
				varying vec3 vRight, vBack, vMiddle;
				varying float vFade, vOther;
				varying vec3 vHue;
				${S}
				float plantSunny = 1.0;
				vec3 plantUpward = vec3(0.0, 1.0, 0.0);
				vec3 plantLying = vec3(0.0, 1.0, 0.0);
				float plantLeaf = 0.0;
				float plantLight = 1.0;
				${E}
				
				#define vUpward plantLying`,colour:`
				${ye}
				
				
				float plantPrint = (texture(uLeaves, vec3(vSpot / 1.4, ${C(`hedge`).toFixed(1)}), -0.9).r - 0.5) * uLeafy;
				plantMask += plantPrint * 0.7 * smoothstep(0.02, 0.2, plantTexel.a);
				
				plantMask = mix(min(plantTexel.a * 1.2, 1.0),
					clamp((plantMask - 0.4) / max(fwidth(plantMask), 0.05) + 0.5, 0.0, 1.0), smoothstep(0.2, 0.5, uLeafy));
				if (plantMask < 0.05 || plantSplit(gl_FragCoord.xy) >= vFade) discard;
				vec2 plantFace = (plantMixed(uFarFace).rg * 2.0 - 1.0) * vec2(vOther, 1.0);
				vec3 plantOut = vec3(plantFace, sqrt(max(1.0 - dot(plantFace, plantFace), 0.02)));
				plantUpward = normalize(vRight * plantOut.x + cross(vBack, vRight) * plantOut.y + vBack * plantOut.z);
				
				float plantPale = min(plantTexel.r, plantTexel.b) / max(max(plantTexel.r, plantTexel.g), 1e-3)
					+ 0.25 * step(plantTexel.g, plantTexel.r);
				plantLeaf = uLeafy * (1.0 - smoothstep(0.86, 0.98, plantPale));
				
				plantLight = 0.62;
				plantSunny = 0.52 + 0.38 * plantLit(vMiddle + vBack * plantOut.z * vEgg.x * 0.8, vEgg, uLamp, uLeafy);
				plantLying = plantLies(mix(plantUpward.y * (0.3 + 0.25 * uSnow) + 0.3 * uSnow, plantUpward.y, uLeafy));
				diffuseColor = vec4(plantTexel.rgb * plantTexel.rgb * vHue * vHue * (0.97 + 2.0 * plantPrint), plantMask);`},`plants-far${t.key}`,{crown:!0,head:`${Z}
				${t.head}
				varying vec3 vRight, vBack, vHue, vMiddle;
				varying vec2 vSpot, vEgg;
				varying float vFade, vOther;`,place:`${t.open}
				${X}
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
				float plantClear = iBox.y;
				${t.end}`},{...e,...t.uniforms})}function xe(e,t=Y){let n=new p({side:2});return n.defines={PLANT_SUN:1},n.onBeforeCompile=n=>{Object.assign(n.uniforms,T,e,t.uniforms),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\n${Z}\n${t.head}`).replace(`#include <begin_vertex>`,`${t.open}\n${X}\n${t.end}\n vec3 transformed = plantAt;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\n${ve}`).replace(`#include <map_fragment>`,`${ye}\n if (plantMask < 0.42) discard;`)},n.customProgramCacheKey=()=>`plants-far-depth${t.key}`,n}var Se={low:{near:8,far:60},medium:{near:16,far:110},high:{near:26,far:170}},Ce=46,Q=150,we=200;function Te(e,t,n,r){let a=new i,l=[`position`,`hub`,`normal`,`leaf`,`tint`,`sway`];l.forEach((e,n)=>a.setAttribute(e,t[n])),a.setIndex(t[l.length]);let u=new v(new Float32Array(2400),12);u.setUsage(h),a.setAttribute(`iPlace`,new s(u,4,0)),a.setAttribute(`iShape`,new s(u,4,4)),a.setAttribute(`iHue`,new s(u,3,8)),a.setAttribute(`iTall`,new s(u,1,11)),a.boundingSphere=new o(new c(0,e.half,0),e.half+e.radius);let d=n?e.near:e.far;a.setDrawRange(d.start,d.count),a.instanceCount=0;let f=new g(a,r);return f.name=n?`near`:`far`,f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.receiveShadow=!0,f.castShadow=n,{mesh:f,buffer:u,seen:0,all:0}}var Ee=class{wood;group=new u;reach=new e(20,45,110,130);own={uOwn:{value:this.reach}};near;far;material=ee(this.own);depth=re(this.own);hits=new Uint32Array(12e3);range=new Float32Array(12e3);counts=new Float32Array(152);frustum=new l;view=new _;ball=new o(new c,1);foot=new c;word=new Float32Array(12);constructor(e,t,n){this.wood=e,this.group.name=`stand`,this.near=t.map((e,t)=>Te(e,n[t],!0,this.material)),this.far=t.map((e,t)=>Te(e,n[t],!1,this.material)),this.near.forEach((e,n)=>this.shade(e,t[n])),this.group.add(...this.near.map(e=>e.mesh),...this.far.map(e=>e.mesh))}shade(e,t){let{mesh:n}=e,r=n.geometry;n.customDepthMaterial=this.depth,n.onBeforeShadow=()=>{r.setDrawRange(t.far.start,t.far.count),r.instanceCount=e.all},n.onAfterShadow=()=>{r.setDrawRange(t.near.start,t.near.count),r.instanceCount=e.seen}}update(e){let{camera:t}=e,{wood:n,foot:r}=this,i=t.position;T.uEye.value.copy(i),t.updateMatrixWorld(),this.view.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.view);let a=Math.max(Math.tan(t.fov*Math.PI/360)/Math.tan(Math.PI/6),.25),o=n.around(i.x,i.z,Q/a,this.hits);this.counts.fill(0);for(let e=0;e<o;e++){n.foot(this.hits[e],r);let t=Math.hypot(r.x-i.x,r.y-i.y,r.z-i.z)*a;if(this.range[e]=t,t>=Q)continue;let o=Math.floor(t);this.counts[o]+=1-(t-o),this.counts[o+1]+=t-o}let s=Se[e.quality],c=Math.min(this.radiusFor(s.near),Ce),l=Math.max(this.radiusFor(s.far),c*1.35);this.reach.set(c*.45,c,l*.9,l).divideScalar(a);for(let e of this.near)e.all=e.seen=0;for(let e of this.far)e.all=e.seen=0;for(let e=0;e<o;e++)this.range[e]<l&&this.place(e,c,!0);for(let e=0;e<o;e++)this.range[e]<c&&this.place(e,c,!1);for(let e of this.near)De(e);for(let e of this.far)De(e)}radiusFor(e){let t=0;for(let n=0;n<Q;n++){let r=t+this.counts[n];if(r>e)return n+(e-t)/this.counts[n];t=r}return Q}place(e,t,n){let r=this.hits[e],{word:i}=this;this.wood.write(r,i,0);let[a,o]=[i[7],i[11]];if(this.ball.center.set(i[0],i[1]+o/2,i[2]),this.ball.radius=Math.max(o,a*2)*.6,this.frustum.intersectsSphere(this.ball)!==n)return;let s=(this.range[e]<t?this.near:this.far)[this.wood.model(r)];s.all>=we||(s.buffer.array.set(i,s.all*12),s.all++,n&&(s.seen=s.all))}dispose(){for(let{mesh:e}of[...this.near,...this.far])e.geometry.dispose();this.material.dispose(),this.depth.dispose()}};function De({mesh:e,buffer:t,seen:n,all:r}){e.geometry.instanceCount=n,e.visible=r>0,r&&(t.clearUpdateRanges(),t.addUpdateRange(0,r*12),t.needsUpdate=!0)}var Oe=40;function ke({arrays:e,index:t}){return[new y(e.position,3),new y(e.hub,3),new y(e.normal,4,!0),new y(e.leaf,3).setUsage(h),new y(e.tint,4,!0).setUsage(h),new y(e.sway,4,!0),new y(t,1)]}var Ae=e=>e===`autumn`?.2:.07;function je(e,t,n,r,i){let[a,o,s]=[x(e.x,1),x(e.z,2),x(e.x,e.z)],c=.93+s*.14;r[i]=e.x,r[i+1]=e.y,r[i+2]=e.z,r[i+3]=e.turn,r[i+4]=e.wide/2/t.radius,r[i+5]=e.tall/2/t.half,r[i+6]=a,r[i+7]=e.wide/2,r[i+8]=c*(1+(a-.5)*n*2),r[i+9]=c*(1+(o-.5)*n),r[i+10]=c*(1-a*n),r[i+11]=e.tall}var Me=class{trees;models;group;reach;cells;living;cards;hues=[];words;constructor(e,t,n,r=!0){this.trees=e,this.models=t,this.living=new Ee(this,t,n),{group:this.group,reach:this.reach}=this.living,this.words=new Float32Array(e.length*12),this.cells=new L(e,Oe),this.season(`summer`),this.cards=r?Fe(e,this.words,this.hues,this.living.own):[];for(let e of this.cards)this.group.add(e)}around=(e,t,n,r)=>this.cells.around(e,t,n,r);model=e=>this.trees[e].model;foot(e,t){t.fromArray(this.words,e*12)}write(e,t,n){for(let r=0;r<12;r++)t[n+r]=this.words[e*12+r]}season(e){let t=Ae(e);this.trees.forEach((e,n)=>je(e,this.models[e.model],t,this.words,n*12));for(let{list:e,hue:t}of this.hues)e.forEach((e,n)=>t.set(this.words.subarray(e*12+8,e*12+11),n*3)),t.needsUpdate=!0}update(e){this.living.update(e)}dispose(){this.living.dispose(),Ne(this.cards)}};function Ne(e){for(let{geometry:t}of e)t.dispose();let[t]=e;(t?.material)?.dispose(),t?.customDepthMaterial?.dispose()}var Pe=1408;function Fe(e,t,n,s){let l=new Map;e.forEach((e,t)=>{let n=`${Math.floor(e.x/Pe)},${Math.floor(e.z/Pe)}`,r=l.get(n);r?r.push(t):l.set(n,[t])});let u=be(s),d=xe(s),f=new a(2,2);return[...l.values()].map(a=>{let s=new i;s.setIndex(f.index);for(let e of[`position`,`normal`])s.setAttribute(e,f.getAttribute(e));let[l,p,m]=[4,4,3].map(e=>new Float32Array(a.length*e)),h=new o,_=[];a.forEach((n,r)=>{let i=e[n];l.set(t.subarray(n*12,n*12+4),r*4),p.set([i.tall/2,i.wide/2,i.model,t[n*12+6]],r*4),m.set(t.subarray(n*12+8,n*12+11),r*3),_.push(new c(i.x,i.y+i.tall/2,i.z))}),s.setAttribute(`iPlace`,new r(l,4)),s.setAttribute(`iBox`,new r(p,4));let v=new r(m,3);s.setAttribute(`iHue`,v),n.push({list:a,hue:v}),s.instanceCount=a.length,h.setFromPoints(_),h.radius+=20,s.boundingSphere=h;let y=new g(s,u);return y.name=`cards`,y.matrixAutoUpdate=!1,y.castShadow=y.receiveShadow=!0,y.customDepthMaterial=d,y.onBeforeShadow=$,y})}var $=(e,t,n,r)=>{T.uLamp.value.setFromMatrixColumn(r.matrixWorld,2).normalize()};export{P as _,$ as a,xe as c,G as d,K as f,I as g,L as h,Ne as i,be as l,he as m,ke as n,je as o,q as p,Ae as r,Ee as s,Me as t,ge as u,O as v,F as y};