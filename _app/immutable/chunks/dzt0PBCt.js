import{Qn as e,V as t,yt as n}from"./Dy7uKZee.js";import{r}from"./1K2FOMlY.js";import{c as i,l as a,n as o,t as s,u as c}from"./Ds6Mo1Kn.js";import{t as l}from"./BiaChjX2.js";import{A as u,B as d,J as f,K as p,M as m,O as h,V as g,X as _,a as v,c as y,i as b,r as x,s as S,t as C,z as w}from"./qxiR0wse.js";import{$t as T,Bt as E,Zt as D,qt as O,tn as k}from"./CxnFvcqY.js";import{n as A}from"./B07A6rjk.js";var j=48;function M(e){let t=e=>Math.floor(e.x/j)*1e3+Math.floor(e.z/j),n=e.filter(e=>!e.loop).sort((e,n)=>t(e)-t(n));return[...e.filter(e=>e.loop),...n]}function N(e){let t=[],n=0,r=(e,t)=>e.loop?e.loop===t.loop:!t.loop&&Math.floor(e.x/j)===Math.floor(t.x/j)&&Math.floor(e.z/j)===Math.floor(t.z/j);for(let i=1;i<=e.length;i++){if(i<e.length&&r(e[n],e[i]))continue;let a=e[n],o={minX:a.x,minZ:a.z,maxX:a.x,maxZ:a.z},{minX:s,minZ:c,maxX:l,maxZ:u}=a.loop??o,d=a.loop?1:j;t.push({from:n,to:i,minX:s-d,minZ:c-d,maxX:l+d,maxZ:u+d}),n=i}return t}var P=4096,F=8192,I=16384,L=32768,R=65536,z=({worn:e,over:t,pieces:n})=>e===`knit`||e===`hood`?4:+(t===`lapel`||t===``&&n[0]===`coat`),B=524288,V=1536,H=class{list;height;rows;texture;ways;at;blocks;scene;constructor(e,t,n){this.list=e,this.height=n;let r=Math.max(Math.ceil(e.length/256),1);this.rows=new Float32Array(V*r*4),this.texture=i(this.rows,V,r);let a=Math.max(Math.ceil(t.at.length/4/m),1);this.at=new Float32Array(m*a*4),this.at.set(t.at),this.ways=i(this.at,m,a),e.forEach((e,t)=>this.settle(e,t)),this.scene=Uint8Array.from(e,e=>l.indexOf(e.place)),this.blocks=N(e)}row(e,t){return(Math.floor(e/256)*V+e%256*6+t)*4}settle(e,t){let{loop:n}=e;n?this.rows.set([n.start,n.count,n.step,e.start],this.row(t,0)):this.rows.set([e.x,this.height(e.x,e.z)+e.y,e.z,e.heading],this.row(t,0));let r=e.kind===`dog`?p(`dogWalk`):_(n?.pace??0),i=e.kind===`wheelchair`?p(`sit`):n?r:f(e.doing,e.seed);this.rows.set([n?.pace??0,e.side,i,0],this.row(t,1)),this.rows.set([1,e.rank,l.indexOf(e.place),9],this.row(t,2))}dress(e,t,n,r){let i=this.row(e,1);this.rows[i+3]=t.right+1+(t.left+1)*16,this.rows[this.row(e,2)]=t.scale,this.rows[this.row(e,2)+3]=t.umbrella,this.rows.set(t.colours,this.row(e,3)),this.rows.set([A(this.list[e].seed,30),d(t.girth,t.build??w),t.head,n+r*64+(t.gloves?P:0)+(t.pieces.some(e=>e===`dress`||e===`midi`)?F:0)+(t.woman?I:0)+(t.pieces.includes(`puffer`)?L:0)+(t.thin??0)*R+z(t)*B],this.row(e,5))}seat(e,t,n,r,i){this.rows.set([t,this.height(t,n),n,r],this.row(e,0)),this.rows[this.row(e,2)+1]=i}around(e,t){let n=this.blocks.find(t=>t.from<=e&&e<t.to);if(!n)return;let r={minX:1/0,minZ:1/0,maxX:-1/0,maxZ:-1/0};for(let n=e;n<e+t;n++){if(this.rank(n)>=1)continue;let[e,,t]=this.rows.subarray(this.row(n,0));r.minX=Math.min(r.minX,e-1),r.maxX=Math.max(r.maxX,e+1),r.minZ=Math.min(r.minZ,t-1),r.maxZ=Math.max(r.maxZ,t+1)}Object.assign(n,r),this.texture.needsUpdate=!0}side=e=>this.rows[this.row(e,1)+1];walks=e=>this.rows[this.row(e,1)]>0;shift(e,t){let n=this.row(e,1);this.rows[n+1]=t,this.texture.addUpdateRange(n,4)}rank=e=>this.rows[this.row(e,2)+1];umbrellaAt=e=>this.rows[this.row(e,2)+3];stride(e){return g[this.rows[this.row(e,1)+2]].round*this.rows[this.row(e,2)]}whereIs(e,t,n){let{rows:r,at:i}=this,a=this.row(e,0),o=r[a+4];if(o<=0)return n.x=r[a],n.y=r[a+1],n.z=r[a+2],n.heading=r[a+3],n;let s=r[a],c=r[a+1],l=r[a+2],u=c*l,d=r[a+3]+o*t,f=(d-Math.floor(d/u)*u)/l,p=Math.min(Math.floor(f),c-1),m=f-p,h=(s+p)*4,g=(s+(p+1)%c)*4,_=i[g+3]-i[h+3]+Math.PI*3,v=_-Math.floor(_/(Math.PI*2))*Math.PI*2-Math.PI,y=r[a+5];return n.heading=i[h+3]+v*m,n.x=i[h]+(i[g]-i[h])*m+Math.cos(n.heading)*y,n.y=i[h+1]+(i[g+1]-i[h+1])*m,n.z=i[h+2]+(i[g+2]-i[h+2])*m+Math.sin(n.heading)*y,n}dispose(){this.texture.dispose(),this.ways.dispose()}},U=4.2,W=24,G=[6,13,70],K=89,q=2048,J=`
${s}
${u}
${y}
varying vec3 vTint;
varying vec3 vRest;
varying float vShade;
varying float vPaint;
varying float vSeed;
varying vec3 vUnder;
varying vec4 vLock;
varying vec3 vLimb;
flat varying int vCode;
vec3 paintOf(int id, int paint) {
	if (paint == 8) return vec3(0.022);
	if (paint == 9) return vec3(0.42, 0.43, 0.45);
	if (paint == 10) return vec3(0.8);
	if (paint == 11) return vec3(0.05, 0.07, 0.1);
	if (paint == 12) paint = 2;
	if (paint == 13) return vec3(0.6, 0.57, 0.54);
	float packedColour = row(id, 3 + paint / 4)[paint % 4];
	int c = int(packedColour);
	return pow(vec3(float(c / 65536), float((c / 256) % 256), float(c % 256)) / 255.0, vec3(2.2));
}
`,Y=`
	vec4 a, b;
	readCorner(cornerNow(), a, b);
	int id = int(aWhat.x);
	Person p = personAt(id, uTime);
	vec3 place, turned;
	bodyAt(p, a, b, place, turned);
	placeNow = p.at + facing(place, p.heading);
	normalNow = facing(turned, p.heading);
`,X=`
	vPaint = b.x;
	vTint = paintOf(id, int(b.x));
	vRest = a.xyz;
	vShade = b.w;
	vSeed = p.looks.x;
	int kind = int(p.looks.w) % 64;
	bool light = ${[`shirt`,`shorts`,`dress`,`talkLight`,`sitLight`,`shirtMan`,`shortsWoman`,`child`,`talkLightMan`].map(h).map(e=>`kind == ${e}`).join(` || `)};
	
	
	bool overSkin = vPaint < 2.0 || vPaint > 12.5 || light;
	vUnder = paintOf(id, vPaint < 1.0 ? 1 : overSkin ? 0 : 5);
	
	int code = int(fract(b.x) * ${D}.0 + 0.5);
	int more = int(p.looks.w);
	vCode = code + (vPaint < 1.0 && (more / ${P}) % 2 == 1 ? ${O} : 0)
		+ (vPaint < 1.0 && a.y > 1.5 ? (more / ${R}) % 8 * ${T} : 0);
	
	if (vPaint > 1.9 && vPaint < 2.9 && (code / ${k.trunk}) % 2 == 0)
		vCode += (more / ${I}) % 2 * ${k.woman} + (more / ${F}) % 2 * ${k.gown}
			+ (more / ${L}) % 2 * ${k.down} + (more / ${B}) % 8 * ${k.lapel};
	vLock = lockOf(vPaint, code);
	int bone = int(b.y) % 32;
	
	if (vPaint > 2.5 && vPaint < 3.9 && vCode < 4 && bone < 2) bone = a.x < 0.0 ? ${E.thighL} : ${E.thighR};
	vLimb = vec3(bone > 2 && bone < 9 ? 1.0 : bone > 8 && bone < 15 ? 2.0 : 0.0,
		distance(p.at, cameraPosition) < 11.0 ? limbBend(p, bone) : bodyBend,
		light ? 1.0 : 0.0);
	if (headLooks != vec3(0.0)) {
		
		
		vec3 moved = underHead - a.xyz;
		if (vPaint < 1.0) vLimb = moved.yxz;
		else {
			vLock.xy = moved.xz;
			vLimb.z = tellCloth(vLimb.z, p.looks.z > 1.08 ? 1.0 : 0.0, moved.y);
		}
		
		vec2 over = facing(headLooks, p.heading).xz;
		vLock.zw = over / max(length(over), 0.0001) * (1.0 + headLooks.y);
	}
`;function Z(e,t,n){let r={first:new Uint32Array(t+1),pieces:new Uint16Array(t*12),small:n.small(),shade:new Uint16Array(t),closest:n.closest()},[i,a]=[0,0];for(let t of e){r.first[i]=a;for(let e of t.pieces)r.pieces[a++]=n.worn(t,e);r.shade[i++]=t.shade?n.id(t.shade):0}return r.first[t]=a,r}var Q=class{people;library;outfits;umbrella;object=new t;bodies;shadows;place={x:0,y:0,z:0,heading:0};ahead=new e;right=new e;up=new e;crowd=new Float32Array(l.length);who=new Uint32Array(q);off=new Float32Array(q);wet=new Uint8Array(q);bins=new Uint16Array(K);seen=0;constructor(e,t,i,s,l){this.people=e,this.library=t,this.outfits=i,this.umbrella=l;let u={name:`people`,uniforms:s,head:J,body:Y+X,normal:b,light:x,clear:.06},d=a(r(new n({roughness:.9,side:2,alphaToCoverage:!0}),{soak:.3,film:.6,snow:!1,head:S,colour:C,rough:v}),u);this.bodies=new o(d,12e3),this.bodies.receiveShadow=!0;let f=c(u);this.shadows=new o(d,4e3).castOnly(f,90),this.object.add(this.bodies,this.shadows)}update(e,t,n){this.crowd=t,this.bodies.begin(),this.shadows.begin(),e.above<48&&this.choose(e,n),this.bodies.end(),this.shadows.end()}choose({camera:e,time:t},n){let{x:r,z:i}=e.position;this.lens(e),this.seen=0,this.bins.fill(0);for(let a of this.people.blocks)if(!(r<a.minX-44||r>a.maxX+44)&&!(i<a.minZ-44||i>a.maxZ+44))for(let r=a.from;r<a.to;r++)this.consider(r,e,t,n);let[a,o,s]=[this.within(G[0],U),this.within(G[1],11),this.within(G[2],W)];for(let e=0;e<this.seen;e++){let t=this.off[e],n=t<a?0:t<o?1:t<s?2:3;this.wear(this.bodies,this.who[e],n,this.wet[e]===1)}}within(e,t){let n=0;for(let r=0;r<K;r++)if((n+=this.bins[r])>e)return Math.min(r/2,t);return t}lens(e){let t=e.matrixWorld.elements;this.right.set(t[0],t[1],t[2]),this.up.set(t[4],t[5],t[6]),this.ahead.set(-t[8],-t[9],-t[10])}consider(e,t,n,r){if(this.people.rank(e)>=this.crowd[this.people.scene[e]])return;let i=this.people.whereIs(e,n,this.place),a=i.x-t.position.x,o=i.y+.9-t.position.y,s=i.z-t.position.z,c=Math.sqrt(a*a+o*o+s*s);if(c>44)return;let l=r>this.people.umbrellaAt(e);c<30&&this.cast(e,l);let u=a*this.ahead.x+o*this.ahead.y+s*this.ahead.z;if(u<-1.2)return;let d=t.projectionMatrix.elements,f=Math.abs(a*this.right.x+o*this.right.y+s*this.right.z)*d[0],p=Math.abs(a*this.up.x+o*this.up.y+s*this.up.z)*d[5];f>u+1.6*d[0]||p>u+1.6*d[5]||this.seen!==q&&(this.who[this.seen]=e,this.off[this.seen]=c,this.wet[this.seen++]=+!!l,this.bins[Math.floor(c*2)]++)}wear(e,t,n,r){let{first:i,pieces:a,closest:o}=this.outfits,s=this.library.pieces;for(let r=i[t];r<i[t+1];r++){let i=a[r];e.put(t,s[n?i+n-1:o[i]||i])}r&&e.put(t,s[this.umbrella+Math.max(n-1,0)])}cast(e,t){let{first:n,pieces:r,small:i,shade:a}=this.outfits;a[e]&&this.shadows.put(e,this.library.pieces[a[e]]);for(let t=n[e];t<n[e+1];t++)i[r[t]]||this.shadows.put(e,this.library.pieces[r[t]+1]);t&&this.shadows.put(e,this.library.pieces[this.umbrella+1])}dispose(){for(let e of[this.bodies,this.shadows])e.geometry.dispose(),e.material.dispose(),e.customDepthMaterial?.dispose()}};export{M as a,R as i,Z as n,H as r,Q as t};