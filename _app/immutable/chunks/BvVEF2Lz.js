import{Qn as e,V as t,pt as n,yt as r}from"./Dy7uKZee.js";import{i}from"./_volC2w7.js";import{r as a}from"./1K2FOMlY.js";import{c as o,d as s,n as c,t as l,u}from"./CpAN4iS0.js";import{t as d}from"./CJZJChgn.js";import{A as f,B as p,H as m,J as h,K as g,M as _,O as v,V as y,W as b,Z as ee,a as te,c as ne,i as re,q as ie,r as x,s as S,t as ae,z as oe}from"./Dv7R9hpv.js";import{$t as se,Bt as C,Vt as w,Zt as ce,qt as le,tn as T}from"./CxnFvcqY.js";import{r as E}from"./BQk3GTjE.js";import{n as ue}from"./B07A6rjk.js";import{t as D}from"./CsltBYNw.js";import{n as de}from"./CUx_NUg_.js";var O=[C.chest,C.upperL,C.foreL,C.upperR,C.foreR,C.thighL,C.shinL,C.thighR,C.shinR],fe=`
	vec4 a, b;
	readCorner(cornerNow(), a, b);
	const int PART[${w.length}] = int[${w.length}](0, 0, 0, 1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 8, 0, 4);
	mover = int(aWhat.x) * 16 + PART[int(b.y) % 32];`,k=4,A=ie(`calm`),j=e=>e-Math.floor(e),M=()=>new Float64Array(12),pe=class{movers;people;poses;a=M();chest=M();out=M();matrix=new n;constructor(e,t,n){this.movers=e,this.people=t,this.poses=n}tell(e,t,n,r,i,a){let{movers:o}=this,s=o.wants(t*k)?O.length:+!!o.wants(t);if(!s)return;let{rows:c}=this.people,l=t=>this.people.row(e,t),[u,,d,f]=c.subarray(l(1),l(1)+4),[p,m]=[c[l(2)],c[l(5)]],h=y[d],g=(u>0?c[l(0)+3]+u*n:n)/(u>0?h.round*p:h.round)+m,[_,v]=[Math.cos(i.heading),Math.sin(i.heading)],b=this.matrix.elements;for(let n=0;n<s;n++){this.stands(O[n],d,g,f,r,m);let{out:s}=this;for(let e=0;e<4;e++){let t=e===3?p:1,[n,r,i]=[s[e]*t,s[4+e]*t,s[8+e]*t];b[4*e]=_*n-v*i,b[4*e+1]=r,b[4*e+2]=v*n+_*i}b[12]+=i.x,b[13]+=i.y,b[14]+=i.z,this.matrix.premultiply(a),o.tell(e,n?t*k:t,b,n)}}stands(e,t,n,r,i,a){let{out:o,chest:s,a:c}=this,l=y[t],[u,d]=[e>=C.upperL&&e<=C.handL,e>=C.upperR&&e<=C.handR],f=u?Math.floor(r/16):d?i?1:r%16:0;if(!f){if(this.moving(l,n,e,o),t>2||!(u||d))return;let r=(u?.18:-.18)*(j(a*23)-.5),i=1.05*j(a*57)-.25+r;this.moving(l,n,C.chest,s),this.moving(m[A],n,e,c);for(let e=0;e<3;e++)for(let t=0;t<4;t++){let n=4*e+t;o[n]+=(N(s,c,e,t)-o[n])*i}return}let p=m[f-1];this.moving(l,n,C.chest,s),this.moving(p,f===A+1?n:n*l.round/p.round,e,c);for(let e=0;e<3;e++)for(let t=0;t<4;t++)o[4*e+t]=N(s,c,e,t)}moving({row:e,poses:t},n,r,i){let a=j(n)*t,o=Math.floor(a),s=t=>((e+t)*b+r*3)*4,[c,l]=[s(o),s((o+1)%t)];for(let e=0;e<12;e++)i[e]=this.poses[c+e]+(this.poses[l+e]-this.poses[c+e])*(a-o)}};function N(e,t,n,r){let i=e[4*n]*t[r]+e[4*n+1]*t[4+r]+e[4*n+2]*t[8+r];return r===3?i+e[4*n+3]:i}var P=32,[F,I]=[1e3,32767],L=4,R=class e{from;steps;first;constructor(e,t,n){this.from=e,this.steps=t,this.first=n}static*of(t,n){let r=n.reduce((e,{count:t})=>e+Math.ceil(t/P),0),i=n.reduce((e,{start:t,count:n})=>Math.max(e,t+n),0),a=new Float32Array(r*3),o=new Int16Array(i*L),s=new Map,c=0;for(let{start:e,count:r}of n){s.set(e,c);for(let n=0;n<r;n++){let r=(e+n)*L,i=(c+Math.floor(n/P))*3;n%P===0&&a.set(t.subarray(r,r+3),i);for(let e=0;e<3;e++)o[r+e]=Math.round((t[r+e]-a[i+e])*F);o[r+3]=Math.round(t[r+3]/Math.PI*I)}c+=Math.ceil(r/P),c%8==0&&(yield)}return new e(a,o,s)}get bytes(){return this.from.byteLength+this.steps.byteLength}blockOf(e){return this.first.get(e)??0}read(e,t,n,r){let{from:i,steps:a}=this,[o,s]=[(t+n)*L,(e+Math.floor(n/P))*3];for(let e=0;e<3;e++)r[e]=i[s+e]+a[o+e]/F;r[3]=a[o+3]/I*Math.PI}},z=48;function me(e){let t=e=>Math.floor(e.x/z)*1e3+Math.floor(e.z/z),n=e.filter(e=>!e.loop).sort((e,n)=>t(e)-t(n));return[...e.filter(e=>e.loop),...n]}function B(e){let t=[],n=0,r=(e,t)=>e.loop?e.loop===t.loop:!t.loop&&Math.floor(e.x/z)===Math.floor(t.x/z)&&Math.floor(e.z/z)===Math.floor(t.z/z);for(let i=1;i<=e.length;i++){if(i<e.length&&r(e[n],e[i]))continue;let a=e[n],o={minX:a.x,minZ:a.z,maxX:a.x,maxZ:a.z},{minX:s,minZ:c,maxX:l,maxZ:u}=a.loop??o,d=a.loop?1:z;t.push({from:n,to:i,minX:s-d,minZ:c-d,maxX:l+d,maxZ:u+d}),n=i}return t}var V=4096,H=8192,U=16384,W=32768,G=65536,he=({worn:e,over:t,pieces:n})=>e===`knit`||e===`hood`?4:+(t===`lapel`||t===``&&n[0]===`coat`),K=524288,q=1536,[J,Y]=[new Float64Array(4),new Float64Array(4)],ge=class{list;height;rows;texture;ways;at;light;blocks;scene;constructor(e,t,n){this.list=e,this.height=n;let r=Math.max(Math.ceil(e.length/256),1);this.rows=new Float32Array(q*r*4),this.texture=o(this.rows,q,r);let i=Math.max(Math.ceil(t.at.length/4/_),1);this.at=new Float32Array(_*i*4),this.at.set(t.at),this.ways=o(this.at,_,i),e.forEach((e,t)=>this.settle(e,t)),this.scene=Uint8Array.from(e,e=>d.indexOf(e.place)),this.blocks=B(e)}*rest(){if(this.light)return;let e=[...new Set(this.list.flatMap(({loop:e})=>e??[]))],t=yield*R.of(this.at,e),n=Int32Array.from(this.list,({loop:e})=>e?t.blockOf(e.start):0);this.light={trail:t,block:n},E(this.ways),this.at=new Float32Array}get trail(){return this.light?.trail.bytes??this.at.byteLength}row(e,t){return(Math.floor(e/256)*q+e%256*6+t)*4}settle(e,t){let{loop:n}=e;n?this.rows.set([n.start,n.count,n.step,e.start],this.row(t,0)):this.rows.set([e.x,this.height(e.x,e.z)+e.y,e.z,e.heading],this.row(t,0));let r=e.kind===`dog`?g(`dogWalk`):ee(n?.pace??0),i=e.kind===`wheelchair`?g(`sit`):n?r:h(e.doing,e.seed);this.rows.set([n?.pace??0,e.side,i,0],this.row(t,1)),this.rows.set([1,e.rank,d.indexOf(e.place),9],this.row(t,2))}dress(e,t,n,r){let i=this.row(e,1);this.rows[i+3]=t.right+1+(t.left+1)*16,this.rows[this.row(e,2)]=t.scale,this.rows[this.row(e,2)+3]=t.umbrella,this.rows.set(t.colours,this.row(e,3)),this.rows.set([ue(this.list[e].seed,30),p(t.girth,t.build??oe),t.head,n+r*64+(t.gloves?V:0)+(t.pieces.some(e=>e===`dress`||e===`midi`)?H:0)+(t.woman?U:0)+(t.pieces.includes(`puffer`)?W:0)+(t.thin??0)*G+he(t)*K],this.row(e,5))}seat(e,t,n,r,i){this.rows.set([t,this.height(t,n),n,r],this.row(e,0)),this.rows[this.row(e,2)+1]=i}around(e,t){let n=this.blocks.find(t=>t.from<=e&&e<t.to);if(!n)return;let r={minX:1/0,minZ:1/0,maxX:-1/0,maxZ:-1/0};for(let n=e;n<e+t;n++){if(this.rank(n)>=1)continue;let[e,,t]=this.rows.subarray(this.row(n,0));r.minX=Math.min(r.minX,e-1),r.maxX=Math.max(r.maxX,e+1),r.minZ=Math.min(r.minZ,t-1),r.maxZ=Math.max(r.maxZ,t+1)}Object.assign(n,r),this.texture.needsUpdate=!0}side=e=>this.rows[this.row(e,1)+1];walks=e=>this.rows[this.row(e,1)]>0;shift(e,t){let n=this.row(e,1);this.rows[n+1]=t,this.texture.addUpdateRange(n,4)}rank=e=>this.rows[this.row(e,2)+1];umbrellaAt=e=>this.rows[this.row(e,2)+3];stride(e){return y[this.rows[this.row(e,1)+2]].round*this.rows[this.row(e,2)]}sample(e,t,n,r){let{at:i,light:a}=this,o=(t+n)*4;if(a)a.trail.read(a.block[e],t,n,r);else for(let e=0;e<4;e++)r[e]=i[o+e]}whereIs(e,t,n){let{rows:r}=this,i=this.row(e,0),a=r[i+4];if(a<=0)return n.x=r[i],n.y=r[i+1],n.z=r[i+2],n.heading=r[i+3],n;let o=r[i],s=r[i+1],c=r[i+2],l=s*c,u=r[i+3]+a*t,d=(u-Math.floor(u/l)*l)/c,f=Math.min(Math.floor(d),s-1),p=d-f;this.sample(e,o,f,J),this.sample(e,o,(f+1)%s,Y);let m=Y[3]-J[3]+Math.PI*3,h=m-Math.floor(m/(Math.PI*2))*Math.PI*2-Math.PI,g=r[i+5];return n.heading=J[3]+h*p,n.x=J[0]+(Y[0]-J[0])*p+Math.cos(n.heading)*g,n.y=J[1]+(Y[1]-J[1])*p,n.z=J[2]+(Y[2]-J[2])*p+Math.sin(n.heading)*g,n}dispose(){this.texture.dispose(),this.ways.dispose()}},_e=4.2,ve=24,X=[6,13,70],Z=89,Q=2048,ye=`
${l}
${f}
${ne}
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
`,be=`
	vec4 a, b;
	readCorner(cornerNow(), a, b);
	int id = int(aWhat.x);
	Person p = personAt(id, uTime);
	vec3 place, turned;
	bodyAt(p, a, b, place, turned);
	placeNow = p.at + facing(place, p.heading);
	normalNow = facing(turned, p.heading);
`,xe=`
	vPaint = b.x;
	vTint = paintOf(id, int(b.x));
	vRest = a.xyz;
	vShade = b.w;
	vSeed = p.looks.x;
	int kind = int(p.looks.w) % 64;
	bool light = ${[`shirt`,`shorts`,`dress`,`talkLight`,`sitLight`,`shirtMan`,`shortsWoman`,`child`,`talkLightMan`].map(v).map(e=>`kind == ${e}`).join(` || `)};
	
	
	bool overSkin = vPaint < 2.0 || vPaint > 12.5 || light;
	vUnder = paintOf(id, vPaint < 1.0 ? 1 : overSkin ? 0 : 5);
	
	int code = int(fract(b.x) * ${ce}.0 + 0.5);
	int more = int(p.looks.w);
	vCode = code + (vPaint < 1.0 && (more / ${V}) % 2 == 1 ? ${le} : 0)
		+ (vPaint < 1.0 && a.y > 1.5 ? (more / ${G}) % 8 * ${se} : 0);
	
	if (vPaint > 1.9 && vPaint < 2.9 && (code / ${T.trunk}) % 2 == 0)
		vCode += (more / ${U}) % 2 * ${T.woman} + (more / ${H}) % 2 * ${T.gown}
			+ (more / ${W}) % 2 * ${T.down} + (more / ${K}) % 8 * ${T.lapel};
	vLock = lockOf(vPaint, code);
	int bone = int(b.y) % 32;
	
	if (vPaint > 2.5 && vPaint < 3.9 && vCode < 4 && bone < 2) bone = a.x < 0.0 ? ${C.thighL} : ${C.thighR};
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
`;function*$(e,t,n){let r={first:new Uint32Array(t+1),pieces:new Uint16Array(t*12),small:n.small(),shade:new Uint16Array(t),closest:n.closest()},[i,a]=[0,0];for(let t of e){r.first[i]=a;for(let e of t.pieces)r.pieces[a++]=n.worn(t,e);r.shade[i++]=t.shade?n.id(t.shade):0,i%500==0&&(yield)}return r.first[t]=a,r}var Se=(e,t,n)=>de($(e,t,n)),Ce=class{people;library;outfits;umbrella;object=new t;bodies;shadows;place={x:0,y:0,z:0,heading:0};ahead=new e;right=new e;up=new e;crowd=new Float32Array(d.length);who=new Uint32Array(Q);off=new Float32Array(Q);wet=new Uint8Array(Q);bins=new Uint16Array(Z);seen=0;movers=new i;limbs;constructor(e,t,n,i,o){this.people=e,this.library=t,this.outfits=n,this.umbrella=o;let l={name:`people`,uniforms:i,head:ye,body:be+xe,normal:re,light:x,clear:.06},d=u(a(new r({roughness:.9,side:2,alphaToCoverage:!0}),{soak:.3,film:.6,snow:!1,head:S,colour:ae,rough:te}),l);this.movers.drawnBy(d,fe);let f=(i.uPoses?.value)?.image.data;f&&(this.limbs=new pe(this.movers,e,f)),this.bodies=new c(d,12e3),this.bodies.receiveShadow=!0;let p=s(l);this.shadows=new c(d,4e3).castOnly(p,90),this.object.add(this.bodies,this.shadows)}update(e,t,n){this.crowd=t,this.bodies.begin(),this.shadows.begin(),e.above<48&&this.choose(e,n),this.bodies.end(),this.shadows.end()}choose({camera:e,time:t},n){let{x:r,z:i}=e.position;this.lens(e),this.seen=0,this.bins.fill(0);for(let a of this.people.blocks)if(!(r<a.minX-44||r>a.maxX+44)&&!(i<a.minZ-44||i>a.maxZ+44))for(let r=a.from;r<a.to;r++)this.consider(r,e,t,n);let[a,o,s]=[this.within(X[0],_e),this.within(X[1],11),this.within(X[2],ve)];for(let e=0;e<this.seen;e++){let t=this.off[e],n=t<a?0:t<o?1:t<s?2:3;this.wear(this.bodies,this.who[e],n,this.wet[e]===1)}}within(e,t){let n=0;for(let r=0;r<Z;r++)if((n+=this.bins[r])>e)return Math.min(r/2,t);return t}lens(e){let t=e.matrixWorld.elements;this.right.set(t[0],t[1],t[2]),this.up.set(t[4],t[5],t[6]),this.ahead.set(-t[8],-t[9],-t[10])}consider(e,t,n,r){if(this.people.rank(e)>=this.crowd[this.people.scene[e]])return;let i=this.people.whereIs(e,n,this.place),a=i.x-t.position.x,o=i.y+.9-t.position.y,s=i.z-t.position.z,c=Math.sqrt(a*a+o*o+s*s);if(c>44)return;let l=r>this.people.umbrellaAt(e);c<30&&this.cast(e,l);let u=a*this.ahead.x+o*this.ahead.y+s*this.ahead.z;if(u<-1.2)return;let d=t.projectionMatrix.elements,f=Math.abs(a*this.right.x+o*this.right.y+s*this.right.z)*d[0],p=Math.abs(a*this.up.x+o*this.up.y+s*this.up.z)*d[5];f>u+1.6*d[0]||p>u+1.6*d[5]||this.seen!==Q&&(this.who[this.seen]=e,this.off[this.seen]=c,this.wet[this.seen++]=+!!l,this.bins[Math.floor(c*2)]++,this.limbs?.tell(e,c,n,l,i,this.object.matrix))}wear(e,t,n,r){let{first:i,pieces:a,closest:o}=this.outfits,s=this.library.pieces;for(let r=i[t];r<i[t+1];r++){let i=a[r];e.put(t,s[n?i+n-1:o[i]||i])}r&&e.put(t,s[this.umbrella+Math.max(n-1,0)])}cast(e,t){let{first:n,pieces:r,small:i,shade:a}=this.outfits;a[e]&&this.shadows.put(e,this.library.pieces[a[e]]);for(let t=n[e];t<n[e+1];t++)i[r[t]]||this.shadows.put(e,this.library.pieces[r[t]+1]);t&&this.shadows.put(e,this.library.pieces[this.umbrella+1])}dispose(){D(this.bodies,this.shadows)}};export{G as a,ge as i,Se as n,me as o,$ as r,Ce as t};