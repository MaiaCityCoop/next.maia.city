import{Qn as e,V as t,yt as n}from"./Dy7uKZee.js";import{r}from"./1K2FOMlY.js";import{c as i,d as a,n as o,t as s,u as c}from"./CpAN4iS0.js";import{t as l}from"./CJZJChgn.js";import{A as u,B as d,J as f,K as p,M as m,O as h,V as g,Z as _,a as ee,c as te,i as v,r as y,s as b,t as x,z as S}from"./Dv7R9hpv.js";import{$t as C,Bt as w,Zt as ne,qt as T,tn as E}from"./CxnFvcqY.js";import{r as D}from"./BQk3GTjE.js";import{n as O}from"./B07A6rjk.js";import{t as k}from"./CsltBYNw.js";import{n as A}from"./CUx_NUg_.js";var j=32,[M,N]=[1e3,32767],P=4,re=class e{from;steps;first;constructor(e,t,n){this.from=e,this.steps=t,this.first=n}static*of(t,n){let r=n.reduce((e,{count:t})=>e+Math.ceil(t/j),0),i=n.reduce((e,{start:t,count:n})=>Math.max(e,t+n),0),a=new Float32Array(r*3),o=new Int16Array(i*P),s=new Map,c=0;for(let{start:e,count:r}of n){s.set(e,c);for(let n=0;n<r;n++){let r=(e+n)*P,i=(c+Math.floor(n/j))*3;n%j===0&&a.set(t.subarray(r,r+3),i);for(let e=0;e<3;e++)o[r+e]=Math.round((t[r+e]-a[i+e])*M);o[r+3]=Math.round(t[r+3]/Math.PI*N)}c+=Math.ceil(r/j),c%8==0&&(yield)}return new e(a,o,s)}get bytes(){return this.from.byteLength+this.steps.byteLength}blockOf(e){return this.first.get(e)??0}read(e,t,n,r){let{from:i,steps:a}=this,[o,s]=[(t+n)*P,(e+Math.floor(n/j))*3];for(let e=0;e<3;e++)r[e]=i[s+e]+a[o+e]/M;r[3]=a[o+3]/N*Math.PI}},F=48;function I(e){let t=e=>Math.floor(e.x/F)*1e3+Math.floor(e.z/F),n=e.filter(e=>!e.loop).sort((e,n)=>t(e)-t(n));return[...e.filter(e=>e.loop),...n]}function L(e){let t=[],n=0,r=(e,t)=>e.loop?e.loop===t.loop:!t.loop&&Math.floor(e.x/F)===Math.floor(t.x/F)&&Math.floor(e.z/F)===Math.floor(t.z/F);for(let i=1;i<=e.length;i++){if(i<e.length&&r(e[n],e[i]))continue;let a=e[n],o={minX:a.x,minZ:a.z,maxX:a.x,maxZ:a.z},{minX:s,minZ:c,maxX:l,maxZ:u}=a.loop??o,d=a.loop?1:F;t.push({from:n,to:i,minX:s-d,minZ:c-d,maxX:l+d,maxZ:u+d}),n=i}return t}var R=4096,z=8192,B=16384,V=32768,H=65536,U=({worn:e,over:t,pieces:n})=>e===`knit`||e===`hood`?4:+(t===`lapel`||t===``&&n[0]===`coat`),W=524288,G=1536,[K,q]=[new Float64Array(4),new Float64Array(4)],J=class{list;height;rows;texture;ways;at;light;blocks;scene;constructor(e,t,n){this.list=e,this.height=n;let r=Math.max(Math.ceil(e.length/256),1);this.rows=new Float32Array(G*r*4),this.texture=i(this.rows,G,r);let a=Math.max(Math.ceil(t.at.length/4/m),1);this.at=new Float32Array(m*a*4),this.at.set(t.at),this.ways=i(this.at,m,a),e.forEach((e,t)=>this.settle(e,t)),this.scene=Uint8Array.from(e,e=>l.indexOf(e.place)),this.blocks=L(e)}*rest(){if(this.light)return;let e=[...new Set(this.list.flatMap(({loop:e})=>e??[]))],t=yield*re.of(this.at,e),n=Int32Array.from(this.list,({loop:e})=>e?t.blockOf(e.start):0);this.light={trail:t,block:n},D(this.ways),this.at=new Float32Array}get trail(){return this.light?.trail.bytes??this.at.byteLength}row(e,t){return(Math.floor(e/256)*G+e%256*6+t)*4}settle(e,t){let{loop:n}=e;n?this.rows.set([n.start,n.count,n.step,e.start],this.row(t,0)):this.rows.set([e.x,this.height(e.x,e.z)+e.y,e.z,e.heading],this.row(t,0));let r=e.kind===`dog`?p(`dogWalk`):_(n?.pace??0),i=e.kind===`wheelchair`?p(`sit`):n?r:f(e.doing,e.seed);this.rows.set([n?.pace??0,e.side,i,0],this.row(t,1)),this.rows.set([1,e.rank,l.indexOf(e.place),9],this.row(t,2))}dress(e,t,n,r){let i=this.row(e,1);this.rows[i+3]=t.right+1+(t.left+1)*16,this.rows[this.row(e,2)]=t.scale,this.rows[this.row(e,2)+3]=t.umbrella,this.rows.set(t.colours,this.row(e,3)),this.rows.set([O(this.list[e].seed,30),d(t.girth,t.build??S),t.head,n+r*64+(t.gloves?R:0)+(t.pieces.some(e=>e===`dress`||e===`midi`)?z:0)+(t.woman?B:0)+(t.pieces.includes(`puffer`)?V:0)+(t.thin??0)*H+U(t)*W],this.row(e,5))}seat(e,t,n,r,i){this.rows.set([t,this.height(t,n),n,r],this.row(e,0)),this.rows[this.row(e,2)+1]=i}around(e,t){let n=this.blocks.find(t=>t.from<=e&&e<t.to);if(!n)return;let r={minX:1/0,minZ:1/0,maxX:-1/0,maxZ:-1/0};for(let n=e;n<e+t;n++){if(this.rank(n)>=1)continue;let[e,,t]=this.rows.subarray(this.row(n,0));r.minX=Math.min(r.minX,e-1),r.maxX=Math.max(r.maxX,e+1),r.minZ=Math.min(r.minZ,t-1),r.maxZ=Math.max(r.maxZ,t+1)}Object.assign(n,r),this.texture.needsUpdate=!0}side=e=>this.rows[this.row(e,1)+1];walks=e=>this.rows[this.row(e,1)]>0;shift(e,t){let n=this.row(e,1);this.rows[n+1]=t,this.texture.addUpdateRange(n,4)}rank=e=>this.rows[this.row(e,2)+1];umbrellaAt=e=>this.rows[this.row(e,2)+3];stride(e){return g[this.rows[this.row(e,1)+2]].round*this.rows[this.row(e,2)]}sample(e,t,n,r){let{at:i,light:a}=this,o=(t+n)*4;if(a)a.trail.read(a.block[e],t,n,r);else for(let e=0;e<4;e++)r[e]=i[o+e]}whereIs(e,t,n){let{rows:r}=this,i=this.row(e,0),a=r[i+4];if(a<=0)return n.x=r[i],n.y=r[i+1],n.z=r[i+2],n.heading=r[i+3],n;let o=r[i],s=r[i+1],c=r[i+2],l=s*c,u=r[i+3]+a*t,d=(u-Math.floor(u/l)*l)/c,f=Math.min(Math.floor(d),s-1),p=d-f;this.sample(e,o,f,K),this.sample(e,o,(f+1)%s,q);let m=q[3]-K[3]+Math.PI*3,h=m-Math.floor(m/(Math.PI*2))*Math.PI*2-Math.PI,g=r[i+5];return n.heading=K[3]+h*p,n.x=K[0]+(q[0]-K[0])*p+Math.cos(n.heading)*g,n.y=K[1]+(q[1]-K[1])*p,n.z=K[2]+(q[2]-K[2])*p+Math.sin(n.heading)*g,n}dispose(){this.texture.dispose(),this.ways.dispose()}},Y=4.2,ie=24,X=[6,13,70],Z=89,Q=2048,ae=`
${s}
${u}
${te}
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
`,oe=`
	vec4 a, b;
	readCorner(cornerNow(), a, b);
	int id = int(aWhat.x);
	Person p = personAt(id, uTime);
	vec3 place, turned;
	bodyAt(p, a, b, place, turned);
	placeNow = p.at + facing(place, p.heading);
	normalNow = facing(turned, p.heading);
`,se=`
	vPaint = b.x;
	vTint = paintOf(id, int(b.x));
	vRest = a.xyz;
	vShade = b.w;
	vSeed = p.looks.x;
	int kind = int(p.looks.w) % 64;
	bool light = ${[`shirt`,`shorts`,`dress`,`talkLight`,`sitLight`,`shirtMan`,`shortsWoman`,`child`,`talkLightMan`].map(h).map(e=>`kind == ${e}`).join(` || `)};
	
	
	bool overSkin = vPaint < 2.0 || vPaint > 12.5 || light;
	vUnder = paintOf(id, vPaint < 1.0 ? 1 : overSkin ? 0 : 5);
	
	int code = int(fract(b.x) * ${ne}.0 + 0.5);
	int more = int(p.looks.w);
	vCode = code + (vPaint < 1.0 && (more / ${R}) % 2 == 1 ? ${T} : 0)
		+ (vPaint < 1.0 && a.y > 1.5 ? (more / ${H}) % 8 * ${C} : 0);
	
	if (vPaint > 1.9 && vPaint < 2.9 && (code / ${E.trunk}) % 2 == 0)
		vCode += (more / ${B}) % 2 * ${E.woman} + (more / ${z}) % 2 * ${E.gown}
			+ (more / ${V}) % 2 * ${E.down} + (more / ${W}) % 8 * ${E.lapel};
	vLock = lockOf(vPaint, code);
	int bone = int(b.y) % 32;
	
	if (vPaint > 2.5 && vPaint < 3.9 && vCode < 4 && bone < 2) bone = a.x < 0.0 ? ${w.thighL} : ${w.thighR};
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
`;function*$(e,t,n){let r={first:new Uint32Array(t+1),pieces:new Uint16Array(t*12),small:n.small(),shade:new Uint16Array(t),closest:n.closest()},[i,a]=[0,0];for(let t of e){r.first[i]=a;for(let e of t.pieces)r.pieces[a++]=n.worn(t,e);r.shade[i++]=t.shade?n.id(t.shade):0,i%500==0&&(yield)}return r.first[t]=a,r}var ce=(e,t,n)=>A($(e,t,n)),le=class{people;library;outfits;umbrella;object=new t;bodies;shadows;place={x:0,y:0,z:0,heading:0};ahead=new e;right=new e;up=new e;crowd=new Float32Array(l.length);who=new Uint32Array(Q);off=new Float32Array(Q);wet=new Uint8Array(Q);bins=new Uint16Array(Z);seen=0;constructor(e,t,i,s,l){this.people=e,this.library=t,this.outfits=i,this.umbrella=l;let u={name:`people`,uniforms:s,head:ae,body:oe+se,normal:v,light:y,clear:.06},d=c(r(new n({roughness:.9,side:2,alphaToCoverage:!0}),{soak:.3,film:.6,snow:!1,head:b,colour:x,rough:ee}),u);this.bodies=new o(d,12e3),this.bodies.receiveShadow=!0;let f=a(u);this.shadows=new o(d,4e3).castOnly(f,90),this.object.add(this.bodies,this.shadows)}update(e,t,n){this.crowd=t,this.bodies.begin(),this.shadows.begin(),e.above<48&&this.choose(e,n),this.bodies.end(),this.shadows.end()}choose({camera:e,time:t},n){let{x:r,z:i}=e.position;this.lens(e),this.seen=0,this.bins.fill(0);for(let a of this.people.blocks)if(!(r<a.minX-44||r>a.maxX+44)&&!(i<a.minZ-44||i>a.maxZ+44))for(let r=a.from;r<a.to;r++)this.consider(r,e,t,n);let[a,o,s]=[this.within(X[0],Y),this.within(X[1],11),this.within(X[2],ie)];for(let e=0;e<this.seen;e++){let t=this.off[e],n=t<a?0:t<o?1:t<s?2:3;this.wear(this.bodies,this.who[e],n,this.wet[e]===1)}}within(e,t){let n=0;for(let r=0;r<Z;r++)if((n+=this.bins[r])>e)return Math.min(r/2,t);return t}lens(e){let t=e.matrixWorld.elements;this.right.set(t[0],t[1],t[2]),this.up.set(t[4],t[5],t[6]),this.ahead.set(-t[8],-t[9],-t[10])}consider(e,t,n,r){if(this.people.rank(e)>=this.crowd[this.people.scene[e]])return;let i=this.people.whereIs(e,n,this.place),a=i.x-t.position.x,o=i.y+.9-t.position.y,s=i.z-t.position.z,c=Math.sqrt(a*a+o*o+s*s);if(c>44)return;let l=r>this.people.umbrellaAt(e);c<30&&this.cast(e,l);let u=a*this.ahead.x+o*this.ahead.y+s*this.ahead.z;if(u<-1.2)return;let d=t.projectionMatrix.elements,f=Math.abs(a*this.right.x+o*this.right.y+s*this.right.z)*d[0],p=Math.abs(a*this.up.x+o*this.up.y+s*this.up.z)*d[5];f>u+1.6*d[0]||p>u+1.6*d[5]||this.seen!==Q&&(this.who[this.seen]=e,this.off[this.seen]=c,this.wet[this.seen++]=+!!l,this.bins[Math.floor(c*2)]++)}wear(e,t,n,r){let{first:i,pieces:a,closest:o}=this.outfits,s=this.library.pieces;for(let r=i[t];r<i[t+1];r++){let i=a[r];e.put(t,s[n?i+n-1:o[i]||i])}r&&e.put(t,s[this.umbrella+Math.max(n-1,0)])}cast(e,t){let{first:n,pieces:r,small:i,shade:a}=this.outfits;a[e]&&this.shadows.put(e,this.library.pieces[a[e]]);for(let t=n[e];t<n[e+1];t++)i[r[t]]||this.shadows.put(e,this.library.pieces[r[t]+1]);t&&this.shadows.put(e,this.library.pieces[this.umbrella+1])}dispose(){k(this.bodies,this.shadows)}};export{H as a,J as i,ce as n,I as o,$ as r,le as t};