import{C as e,Ct as t,En as n,G as r,Vn as i,Xn as a,Yn as o,Zn as s,_n as c,_t as l,fn as u,ft as d,it as f,m as p,mt as m,rt as h,tr as g,yt as _,z as v}from"./BK18iPPK.js";import{n as y,r as ee}from"./CKoVIzmj.js";import{n as b}from"./ChfsTlsx.js";import{i as x,r as S,t as C}from"./B-BLEP_z.js";import{t as te}from"./Dq0JXqK_.js";var ne=`
/** 1, or -1 for a tree that is the mirror image of its model. */
float plantHand(float luck) { return fract(luck * 7.31) < 0.5 ? 1.0 : -1.0; }
/** Metres a trunk leans out per metre of height: most stand nearly upright, a few do not. */
vec2 plantLean(float luck) {
	float way = luck * 43.7, much = fract(luck * 17.3);
	return vec2(cos(way), sin(way)) * (0.008 + 0.1 * much * much);
}
/** Share of the light that comes through the leaves to a point of a crown; the crown counts as an
 * egg around its middle. */
float plantLit(vec3 at, vec2 size, vec3 to, float leafy) {
	vec3 p = at / size.xyx, d = to / size.xyx;
	float a = dot(d, d), b = dot(p, d), c = dot(p, p) - 1.0;
	float root = b * b - a * c;
	float deep = root <= 0.0 ? 0.0 : max((sqrt(root) - b) / a, 0.0);
	return mix(1.0, 0.35 + 0.65 * exp(-0.3 * max(deep - 0.4, 0.0)), leafy);
}
`,re=`
float plantTone(float r) { return 0.4 + 0.45 * r + 1.55 * r * r; }
/** Small copies of a picture run its leaves together; this keeps them as different as they are. */
float plantGrain(float r, float mip) {
	return clamp(0.46 + (r - 0.46) * (1.0 + 0.4 * min(mip, 3.0)), 0.0, 1.0);
}
`,ie=`
	float plantOwn = plantTexel.r * 61.0;
	plantUpward = normalize(plantUpward
		+ vec3(cos(plantOwn), 0.6 * sin(plantOwn * 1.7), sin(plantOwn)) * 0.95 * plantLeaf);
`,ae=`
	vec3 plantX = dFdx(vCity), plantY = dFdy(vCity);
	vec3 plantR = cross(plantY, plantUpward), plantS = cross(plantUpward, plantX);
	float plantDet = dot(plantX, plantR);
	// The slope of the ridges, from the picture a step to the side and a step up.
	vec2 plantRise = vec2(textureLod(uLeaves, vLeaf + vec3(0.004, 0.0, 0.0), plantMip).r,
		textureLod(uLeaves, vLeaf + vec3(0.0, 0.004, 0.0), plantMip).r)
		- textureLod(uLeaves, vLeaf, plantMip).r;
	plantRise *= 6.0;
	vec2 plantSteep = clamp(vec2(dot(plantRise, dFdx(vLeaf.xy)), dot(plantRise, dFdy(vLeaf.xy))),
		-0.03, 0.03);
	plantUpward = normalize(abs(plantDet) * plantUpward
		- sign(plantDet) * (plantSteep.x * plantR + plantSteep.y * plantS) + 1e-9);
	float plantSpots = cityNoise(vec2(vLeaf.x * 9.0, vPlant.z * 6.0)) * 0.6
		+ cityNoise(vec2(vLeaf.x * 31.0, vPlant.z * 23.0)) * 0.4;
	float plantKind = vLeaf.z - plantFirstBark;
	// A plane sheds its bark in plates: old ones are olive, fresh ones cream.
	if (abs(plantKind - 1.0) < 0.5)
		diffuseColor.rgb *= mix(vec3(0.7, 0.7, 0.6), vec3(1.12, 1.1, 1.04), smoothstep(0.35, 0.85, plantTexel.r));
	// An old birch is black and torn at the foot.
	if (abs(plantKind - 2.0) < 0.5)
		diffuseColor.rgb *= mix(vec3(0.16, 0.14, 0.13), vec3(1.0),
			smoothstep(0.25, 0.6, vPlant.z * 0.42 + (plantSpots - 0.5) * 1.5));
	float plantNorth = 0.5 - 0.5 * plantUpward.z;
	float plantMoss = smoothstep(0.36, 0.66, plantSpots + 0.6 * exp(-vPlant.z * 1.0) - 0.12)
		* (0.3 + 0.7 * plantNorth) * exp(-max(vPlant.z - 0.6, 0.0) * 0.36);
	diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.062, 0.084, 0.024) * (0.5 + plantTexel.r), 0.85 * plantMoss);
	// Where the trunk meets the ground it is dark and dirty.
	plantLight *= mix(0.42, 1.0, smoothstep(0.02, 0.55, vPlant.z));
`,oe=`
#undef RE_Direct
void RE_Direct_Crown(const in IncidentLight directLight, const in vec3 geometryPosition,
	const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal,
	const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir,
		geometryClearcoatNormal, material, reflectedLight);
	float facing = dot(geometryNormal, directLight.direction);
	float wrapped = max(facing + 0.3, 0.0) / 1.3;
	float against = pow(saturate(dot(-geometryViewDir, directLight.direction)), 3.0);
	vec3 through = material.diffuseColor * vec3(1.1, 1.18, 0.78);
	reflectedLight.directDiffuse += plantLeaf * directLight.color * RECIPROCAL_PI * (
		material.diffuseColor * (wrapped - saturate(facing)) * 0.4
		+ through * saturate(0.55 - facing) * (0.11 + 1.9 * against) * (0.15 + 0.85 * plantLight));
}
#define RE_Direct RE_Direct_Crown
`,se=`
float plantOpen = smoothstep(0.06, 0.72, plantLight);
// What reaches the inside has been through other leaves and is as green as they are.
reflectedLight.indirectDiffuse *= mix(0.5 + 0.5 * plantOpen, 0.62 + 0.38 * plantOpen, plantLeaf)
	* mix(vec3(1.0), mix(vec3(0.98, 1.05, 0.62), vec3(1.04, 1.0, 0.88), plantOpen), plantLeaf);
reflectedLight.indirectSpecular *= plantOpen * (1.0 - 0.6 * plantLeaf);
#if NUM_DIR_LIGHTS > 0
{
	// Whoever looks up into a crown sees the sun come through one leaf after the other.
	float plantBelow = smoothstep(-0.1, 0.6, normalize(vCity - cameraPosition).y);
	reflectedLight.indirectDiffuse += plantLeaf * material.diffuseColor * vec3(1.02, 1.14, 0.78)
		* directionalLights[0].color * (0.034 + 0.046 * plantBelow) * (0.5 + 0.5 * plantLight);
}
#endif
reflectedLight.directDiffuse *= (0.42 + 0.58 * plantOpen) * plantSunny * (1.0 - 0.2 * plantLeaf);
// Leaves are waxed: in full sun a crown glitters grey, which takes the green out of its lights.
reflectedLight.directSpecular *= plantSunny * (1.0 + 1.2 * plantLeaf);
reflectedLight.directSpecular *= plantLight;`,ce=`
float plantHeld(float light) { return 0.56 + 0.44 * smoothstep(0.06, 0.72, light); }
`,w=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],le=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],T=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],E=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function ue(e,t,n){let r=E(T(e,Math.abs(e[1])>.9?[1,0,0]:[0,1,0])),i=T(e,r),a=Math.sin(t);return E(w(w([0,0,0],e,Math.cos(t)),w(w([0,0,0],r,Math.cos(n)*a),i,Math.sin(n)*a)))}function de(e,t){let{tall:n,wide:r}=e.model,i=n*e.clear,a=(t-i)/(n-i)*(e.outline.length-1);if(a<=0)return e.outline[0]*r*Math.max(1+a*.6,0)/2;let o=Math.min(Math.floor(a),e.outline.length-2),s=Math.min(a-o,1);return a>=e.outline.length-1?0:(e.outline[o]*(1-s)+e.outline[o+1]*s)*r/2}var fe=class{seed;n=0;constructor(e){this.seed=e}next(){return x(this.seed,++this.n)}swing(){return this.next()*2-1}ball(){return[this.swing(),this.swing(),this.swing()]}},D=2.39996,pe=Math.PI/180;function me(e,t,n){let{tall:r,trunk:i}=e.model,a=e.leader>=.9?r*.97:r*e.leader,o=[],s=[],[c,l]=[t.next()*6,t.next()*6],u=e.leader>=.9?.006:n?.038:.016;for(let t=0;t<=8;t++){let n=a*(t/8)**1.35;o.push([Math.sin(n*.55+c)*u*n,n,Math.sin(n*.48+l)*u*n]);let r=e.leader>=.9?1-n/a*.94:1-n/a*.5;s.push(i*r*(1+.55*Math.exp(-n*3.2)))}let[d,,f]=o[0];for(let e of o)e[0]-=d,e[2]-=f;return{level:0,at:o,radius:s,phase:0}}function O(e,t){let n=Math.min(Math.max(t,0),.9999)*(e.at.length-1),r=Math.floor(n),[i,a]=[e.at[r],e.at[r+1]],o=w(a,i,-1);return{at:w(i,o,n-r),radius:e.radius[r]*(1-n+r)+e.radius[r+1]*(n-r),dir:E(o)}}function he(e,t,n,r){let i=n===1?.5:.36,a=[t.from],o=t.from,s=t.dir;for(let n=0;n<t.most;n+=i){s=E(w(w(s,r.ball(),t.wild),[0,1,0],t.lift*i));let n=w(o,s,i);if(Math.hypot(n[0],n[2])>de(e,n[1])*t.edge)break;a.push(o=n)}a.length<2&&a.push(w(o,s,i*.6));let c=n===1?.12:.3,l=a.map((e,n)=>t.radius*(1-(1-c)*(n/(a.length-1))**.85)),u=n===1?2:Math.max(1,Math.ceil((a.length-1)/3)),d=(e,t)=>t%u===0||t===a.length-1;return{level:n,at:a.filter(d),radius:l.filter(d),phase:r.next()}}function ge(e,t,n,r){let{tall:i}=e.model,a=i*e.clear/t.at.at(-1)[1],o=e.angle[0]>90,s=n.next()*6;return Array.from({length:e.limbs},(c,l)=>{let u=(l+n.next()*.5)/e.limbs,d=a+(.99-a)*u**(o?1.05:.8),f=t.at.at(-1)[1]*d,p=t.at.findIndex(e=>e[1]>=f),[m,h]=[t.at[Math.max(p-1,0)],t.at[Math.max(p,1)]],g=O(t,(Math.max(p-1,0)+(f-m[1])/(h[1]-m[1]||1))/(t.at.length-1)),_=(e.angle[0]+(e.angle[1]-e.angle[0])*u+n.swing()*(r?16:9))*pe,v=s+l*D+n.swing()*.35,y=[Math.sin(_)*Math.cos(v),Math.cos(_),Math.sin(_)*Math.sin(v)];return he(e,{from:g.at,dir:y,radius:Math.min(g.radius*(o?.3:r?.44+.34*x(l,s):.62),.17),most:i*.7,edge:r?1.06-r.uneven*n.next()**1.4:.84+n.next()*.2,lift:o?.03:.07-e.droop*.05,wild:o?.03:r?.2+.12*n.next():.12},1,n)})}var _e=e=>e.at.slice(1).reduce((t,n,r)=>t+Math.hypot(...w(n,e.at[r],-1)),0);function ve(e,t,n,r){let i=_e(t),a=Math.max(2,Math.round(i/.62)),o=n.next()*6,s=e.angle[0]<30?.04:.22;return Array.from({length:a},(c,l)=>{let u=s+(1-s)*(l+n.next())/a,d=O(t,u);return he(e,{from:d.at,dir:ue(d.dir,(42+n.next()*26)*pe,o+l*D),radius:Math.max(d.radius*.55,.014),most:Math.min(i*(.5-.26*u)+.5,3),edge:.9+n.next()*.16,lift:.12-e.droop*.42,wild:r&&e.angle[0]<=90?.24:.14},2,n)})}function ye(e,t,n,r){let i=e.angle[0]>90,a=t.filter(e=>e.level===(i?1:2)||e.level===1&&!i),o=a.map((e,t)=>{let n=_e(e)*(e.level===1&&!i?.4:1);if(!r)return n;let a=.6*(e.luck??.5)+.4*x(t,11);return n*Math.max(1+r.masses*3.6*(a-.5),.04)}),s=o.reduce((e,t)=>e+t,0),c=[];for(let[t,l]of a.entries()){let a=i?.12:l.level===1?.6:r?.bare??.12,u=e.cards*o[t]/s;for(let t=0;t<Math.floor(u)+ +(n.next()<u%1);t++){let t=a+(1-a)*n.next()**(r&&!i?.62:.75),o=O(l,t),s=i?.16:r?.34*e.card+.04:.2*e.card+.12,u=w(o.at,n.ball(),s),d=E([u[0],.001,u[2]]),f=w(w(o.dir,n.ball(),i?.25:.75),d,.4),p=i&&n.next()<.5,m=E(w(f,[0,-1,0],p?1.6:e.droop*1.5)),h=w(p?T(d,[0,1,0]):w([0,i?1:.55,0],d,i?0:.5),n.ball(),i?.5:r?1.5:.85);c.push({at:u,along:m,face:E(w(h,m,-le(h,m))),open:[0,1,0],light:1,size:e.card*(.72+n.next()*.5)*(i?.75+.4*(1-u[1]/e.model.tall):1),out:t,phase:l.phase,rank:n.next()})}}return c}var k=.7,be=Array.from({length:18},(e,t)=>{let n=1-2*(t+.5)/18,r=Math.sqrt(1-n*n);return[Math.cos(t*D)*r,n,Math.sin(t*D)*r]});function xe(e,t,n){let r=Math.ceil(e.model.wide*1.3/k)+2,i=Math.ceil(e.model.tall*1.1/k)+2,a=new Float32Array(r*r*i),o=e=>{let[t,n,a]=[Math.floor(e[0]/k+r/2),Math.floor(e[1]/k),Math.floor(e[2]/k+r/2)];return t<0||a<0||n<0||t>=r||a>=r||n>=i?-1:(n*r+a)*r+t};for(let e of t){let t=o(e.at);t>=0&&(a[t]+=e.size*e.size*.5/(k*k))}for(let e of t){let t=[0,0,0],r=0,i=0;for(let s of be){let c=0;for(let t=.8;t<8;t+=k){let n=o(w(e.at,s,t));n>=0&&(c+=a[n])}let l=Math.exp(-c*n),u=Math.max(s[1]*.6+.55,.08);t=w(t,s,l),r+=l*u,i+=u}e.open=E(t),e.light=Math.min(r/i*1.25,1)}}function Se(e,t,n){let r=new fe(t),i=me(e,r,!!n),a=ge(e,i,r,n);if(n)for(let[e,n]of a.entries())n.luck=x(t,e+40);let o=[i,...a];if(e.angle[0]<=90)for(let t of a)for(let i of ve(e,t,r,!!n))o.push({...i,luck:t.luck});let s=ye(e,o,r,n);return s.sort((e,t)=>e.rank-t.rank),s.forEach((e,t)=>e.rank=t/s.length),xe(e,s,n?.9:.42),{branches:o,sprays:s}}var Ce=e=>{e.moveTo(0,0),e.bezierCurveTo(-.3,-.16,-.56,.12,-.44,.42),e.bezierCurveTo(-.36,.7,-.12,.8,0,1),e.bezierCurveTo(.12,.8,.36,.7,.44,.42),e.bezierCurveTo(.56,.12,.3,-.16,0,0)},A=(e,t=.15)=>n=>{n.moveTo(0,0),n.bezierCurveTo(-e,.2,-e*.9,.75-t,0,1),n.bezierCurveTo(e*.9,.75-t,e,.2,0,0)},we=e=>t=>{let n=[-128,-62,0,62,128].map(e=>e*Math.PI/180),r=[.42,.72,.86,.72,.42];t.moveTo(0,.02),n.forEach((n,i)=>{let[a,o]=[Math.sin(n)*r[i],.2+Math.cos(n)*r[i]],s=n-.52;t.lineTo(Math.sin(s)*e,.2+Math.cos(s)*e);let c=n-.17;t.lineTo(Math.sin(c)*r[i]*.72,.2+Math.cos(c)*r[i]*.72),t.lineTo(a,o);let l=n+.17;t.lineTo(Math.sin(l)*r[i]*.72,.2+Math.cos(l)*r[i]*.72)}),t.lineTo(Math.sin(2.75)*e,.2+Math.cos(2.75)*e),t.closePath()},Te=e=>{e.moveTo(0,0),e.bezierCurveTo(-.3,-.05,-.5,.12,-.42,.3),e.lineTo(0,1),e.lineTo(.42,.3),e.bezierCurveTo(.5,.12,.3,-.05,0,0)},j={lime:{leaf:Ce,long:21,count:180},maple:{leaf:we(.34),long:26,count:135,flower:`dots`},plane:{leaf:we(.42),long:27,count:130},chestnut:{leaf:A(.24,-.12),long:34,count:27,compound:`fingers`,flower:`candle`},robinia:{leaf:A(.3,.05),long:11,count:38,compound:`pairs`},hornbeam:{leaf:A(.36),long:20,count:190},poplar:{leaf:Te,long:20,count:150},spruce:{leaf:A(.05),long:17,count:0},birch:{leaf:Te,long:16,count:160},cherry:{leaf:A(.28),long:28,count:100,flower:`ball`},clipped:{leaf:Ce,long:24,count:165},bush:{leaf:A(.34),long:22,count:140,flower:`dots`}},M=e=>{let t=Math.round(Math.min(Math.max(e,0),1)*255);return`rgb(${t},${t},${t})`};function N(e,t,n,r,i,a,o,s=!1,c=1){s&&(e.save(),e.globalCompositeOperation=`source-atop`,e.translate(n+a*.07,r+a*.13),e.rotate(i),e.scale(a*1.1*c,-a*1.1),e.beginPath(),t(e),e.fillStyle=`rgba(12,12,12,0.55)`,e.fill(),e.restore()),e.save(),e.translate(n,r),e.rotate(i),e.scale(a*c,-a),e.beginPath(),t(e),e.fillStyle=M(o),e.fill(),e.save(),e.clip(),e.fillStyle=M(o*.86),e.fillRect(0,-1,1,3),e.restore(),e.strokeStyle=M(o*1.16),e.lineWidth=1.1/a,e.beginPath(),e.moveTo(0,0),e.lineTo(0,.86),e.stroke(),e.restore()}function Ee(e,t,n,r,i,a,o,s){if(t.compound===`fingers`){for(let[c,l]of[-1.75,1.75,-1.12,1.12,-.55,.55,0].entries())N(e,t.leaf,n,r,i+l,a*(.62+.065*c),o*(.8+s()*.36),c===0||c===6);return}let c=a*5.2,[l,u]=[Math.sin(i),-Math.cos(i)];e.strokeStyle=M(o*.9),e.lineWidth=1,e.beginPath(),e.moveTo(n,r),e.lineTo(n+l*c,r+u*c),e.stroke();for(let d=1;d<=8;d++){let f=d/8.3*c;for(let c of d===8?[0]:[-1.25,1.25])N(e,t.leaf,n+l*f,r+u*f,i+c,a,o*(.86+s()*.24))}}function De(e,t,n,r,i){let a=(t,n,r,a)=>{e.fillStyle=M(a),e.beginPath(),e.ellipse(t,n,r,r*.8,i()*3,0,7),e.fill()};if(t===`candle`){for(let e=0;e<120;e++){let e=i(),t=17*(1-e)**.7+2;a(n+(i()*2-1)*t,r-e*92,4.6-e*1.6,.72+i()*.28)}return}let[o,s,c]=t===`ball`?[22,13,6]:[9,9,3.4];for(let e=0;e<o;e++){let[t,o]=[i()*6.28,Math.sqrt(i())*s];a(n+Math.cos(t)*o,r+Math.sin(t)*o,c*(.7+i()*.5),.74+i()*.26-(e<6?.16:0))}}var P=[`flowers`,`hedge`,`litter`],F={spring:0,summer:1,autumn:2,winter:3},Oe=e=>{let t=0;return()=>x(e,++t)},I=e=>{let t=Math.round(Math.min(Math.max(e,0),1)*255);return`rgb(${t},${t},${t})`},ke=e=>I(.06+e*.36),Ae=e=>I(.6+e*.4);function L(e,t,n,r,i,a,o){e.fillStyle=ke(o),e.beginPath(),e.moveTo(t-a,n),e.quadraticCurveTo(t-a+r*.3,n-i*.6,t+r,n-i),e.quadraticCurveTo(t+a+r*.4,n-i*.5,t+a,n),e.fill()}function je(e,t,n){for(let r=0;r<26;r++)L(e,24+n()*(t-48),t,(n()-.5)*60,60+n()*80,4+n()*4,n());for(let r=0;r<13;r++){let[r,i]=[26+n()*(t-52),110+n()*105];L(e,r,t,0,i,1.6,.8);let a=t-i,o=n();for(let t of[-1,1,0])e.fillStyle=Ae(o*.6+(t?0:.4)),e.beginPath(),e.ellipse(r+t*6,a,8,17,t*.22,0,7),e.fill()}}function Me(e,t,n,r,i){let a=e=>t*.72*Math.sqrt(Math.max(1-(e/(t/2)-1)**2,0));for(let r=0;r<260;r++){let r=14+n()*(t-28),i=t-n()*a(r);e.fillStyle=ke(.2+n()*.8),e.beginPath(),e.ellipse(r,i,5+n()*7,3+n()*4,n()*3,0,7),e.fill()}for(let o=0;o<r;o++){let r=22+n()*(t-44),o=t-12-(.15+n()*.85)*a(r),s=n();for(let t=0;t<7;t++)e.fillStyle=Ae(s*.5+n()*.5),e.beginPath(),e.ellipse(r+Math.cos(t*.9)*i*.6,o+Math.sin(t*.9)*i*.5,i*.6,i*.4,t*.9,0,7),e.fill()}}function Ne(e,t,n){for(let r=0;r<90;r++){let[r,i]=[20+n()*(t-40),t-n()*46];L(e,r,i+10,(n()-.5)*70,16+n()*26,1.8,n()*.7)}}function Pe(e,t,n){let r=n/2,i=t=>{for(let n=0;n<4;n++)e.save(),e.translate(n%2*r,(n>>1)*r),e.beginPath(),e.rect(1,1,r-2,r-2),e.clip(),t(r,Oe(900+n),n),e.restore()};if(t===`flowers`){i((t,n,r)=>{let i=r===F.summer;r===F.spring?je(e,t,n):r===F.winter?Ne(e,t,n):Me(e,t,n,i?30:44,i?15:10)});return}let a=Oe(t===`hedge`?501:777);if(t===`hedge`){e.fillStyle=I(.16),e.fillRect(0,0,n,n);for(let t=0;t<2600;t++){let[r,i,o]=[a()*n,a()*n,a()*6.28],s=.22+t/2600*.42+a()*.24,c=15+a()*9;for(let t of r<30?[r,r+n]:r>n-30?[r,r-n]:[r])for(let r of i<30?[i,i+n]:i>n-30?[i,i-n]:[i])N(e,j.bush.leaf,t,r,o,c,s)}}else i((t,n,r)=>{if(r===3)return N(e,j.maple.leaf,t/2,t*.86,0,t*.74,.78);for(let r=0;r<150;r++){let[r,i]=[n()*6.28,n()**.8*t*.46];N(e,n()<.5?j.maple.leaf:n()<.6?j.lime.leaf:j.hornbeam.leaf,t/2+Math.cos(r)*i,t/2+Math.sin(r)*i,n()*6.28,7+n()*6,.5+n()*.45)}})}var R={grown:0,young:1,twig:2,bloom:3},z=[`furrowed`,`patched`,`white`,`scaly`],Fe=e=>S.indexOf(e),Ie=e=>S.length+z.indexOf(e),Le=e=>S.length+z.length+P.indexOf(e),B=.36,Re=class{position=[];hub=[];normal=[];leaf=[];sway=[];get count(){return this.position.length/3}put(e,t,n,r,i){this.position.push(...e),this.hub.push(...t),this.normal.push(...n,0),this.leaf.push(...r),this.sway.push(...i)}};function ze(e){let[t,n]=[e.at[0],e.at[1]],[r,i]=[e.radius[0],e.radius[1]],a=[.16,.46],o=a.map(e=>[0,1,2].map(r=>t[r]+(n[r]-t[r])*e)),s=a.map(e=>i+(r-i)*(1-e)**2.2);return{...e,at:[t,...o,...e.at.slice(1)],radius:[r,...s,...e.radius.slice(1)]}}function Be(e,t,n){if(n<=.1)return[0,0];let r=e=>{let[n,r]=[Math.cos(1.5*e+.7),Math.cos(2.5*e+2.1)],i=2.7+1.2*Math.cos(2*e+1.3);return(.08+.6*n**4+.42*r**4)*Math.exp(-Math.max(t,0)*i)},i=e=>r((e%V+V)%V);return[i(e),(i(e+.05)-i(e-.05))/.1]}var V=Math.PI*2;function H(e,t,n,r,i){let a=[],o=t.at.length-1,s=[];for(let e=0;e<o;e+=r)s.push(e);s.push(o);let c=0,l=[1,0,0];return s.forEach((r,o)=>{let u=t.at[r],d=t.at[s[Math.min(o+1,s.length-1)]],f=t.at[s[Math.max(o-1,0)]],p=E([d[0]-f[0],d[1]-f[1],d[2]-f[2]]),m=E(T(p,l));l=T(m,p),o&&(c+=Math.hypot(u[0]-f[0],u[1]-f[1],u[2]-f[2]));let h=t.radius[r],g=e.count,_=t.level===0?0:(t.level===2?.45:0)+.55*o/s.length;for(let r=0;r<=n;r++){let s=r/n*Math.PI*2,[d,f]=t.level?[0,0]:Be(s,u[1],t.radius[0]),p=(e,t)=>[0,1,2].map(n=>l[n]*e+m[n]*t),[v,y]=[Math.cos(s),Math.sin(s)],ee=E(p(v+f*y,y-f*v)),b=p(v,y),x=h*(1+d),S=[u[0]+b[0]*x,u[1]+b[1]*x,u[2]+b[2]*x],C=r/n*Math.max(Math.round(t.radius[0]*6.28/1.25),.25),te=t.level===0?.8:.6;if(e.put(S,S,ee,[C,c/1.25,i],[t.phase,_,0,te]),o&&r<n){let[e,t]=[g+r,g+r-n-1];a.push(t,e,e+1,t,e+1,t+1)}}}),a}var Ve=e=>(e*.618034+.31)%1;function He(e,t,n){let{grown:r,young:i,bloom:a}=C[e].dress.spring,o=Ve(n)-r-i;if(e!==`chestnut`||o<0||o>=a)return t;let s=E([t.open[0]+.01,0,t.open[2]]),c=.18*Math.max(1-t.open[1],0);return{...t,face:s,along:E([s[0]*c,1,s[2]*c])}}function Ue(e,t,{sprays:n}){let r=[],i=Fe(t);for(let[a,o]of n.entries()){let n=He(t,o,a),s=T(n.along,n.face),c=e.count;for(let[t,r]of[[0,0],[1,0],[1,1],[0,1]]){let a=(t-.5)*n.size,o=(r-.12)*n.size,c=[0,1,2].map(e=>n.at[e]+s[e]*a+n.along[e]*o-n.face[e]*n.size*.12*Math.abs(r-.3)),l=n.face[0]*n.open[0]+n.face[1]*n.open[1]+n.face[2]*n.open[2]<0?-1:1,u=E([0,1,2].map(e=>n.open[e]*1.1+n.face[e]*l*.24+(s[e]*(t-.5)+n.along[e]*(r-.5))*.6)),d=n.light*(r?1.12:.62);e.put(c,n.at,u,[t,r,i],[n.phase,.45+.55*n.out,n.rank,d])}r.push(c,c+1,c+2,c,c+2,c+3)}return r}function We(e,t){let n=C[e],r=new Re,i=Ie(n.bark),a=[],o=[],s=n.model.trunk<.1;for(let e of t.branches)e.level===0?(a.push(...H(r,e,5,3,i)),o.push(...H(r,s?e:ze(e),s?5:14,1,i))):e.level===1?(a.push(...H(r,e,3,3,i)),o.push(...H(r,e,n.limbs>40?3:5,1,i))):o.push(...H(r,e,3,1,i));let c=r.count,l=Ue(r,e,t),u=Math.ceil(t.sprays.length*B)*6,d=new Uint16Array([...a,...l,...o]),f=0,p=0;for(let e=0;e<r.position.length;e+=3)f=Math.max(f,r.position[e+1]),p=Math.max(p,Math.hypot(r.position[e],r.position[e+2]));return{species:e,half:f/2,radius:p,arrays:{position:new Float32Array(r.position),hub:new Float32Array(r.hub),normal:new Int8Array(r.normal.map(e=>Math.round(e*127))),leaf:new Float32Array(r.leaf),tint:new Uint8Array(r.count*4),sway:new Uint8Array(r.sway.map(e=>Math.round(Math.min(Math.max(e,0),1)*255)))},index:d,far:{start:0,count:a.length+u},near:{start:a.length,count:d.length-a.length},cards:{first:c,dice:Ge(t)}}}function Ge({sprays:e}){let t=new Float32Array(e.length*4);return e.forEach((e,n)=>t.set([Ve(n),x(e.phase,5),x(n,3),e.light],n*4)),t}var Ke=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,U=e=>[16,8,0].map(t=>Math.sqrt(Ke((e>>t&255)/255))),qe=(e,t,n)=>[0,1,2].map(r=>e[r]+(t[r]-e[r])*n);function Je(e,t){let n=Math.min(Math.max(t,0),.999)*(e.length-1),r=Math.floor(n);return qe(e[r],e[Math.min(r+1,e.length-1)],n-r)}function Ye(e,t){let n=C[e],{grown:r,young:i,bloom:a}=n.dress[t],o=n.summer.map(U),s=n.autumn.map(U),c=U(n.young),l=U(n.bloom),u=U(n.barkColour).map(e=>e*(n.bark===`white`?.42:.66)),d=Object.values(n.dress).some(e=>e.bloom>0);return(e,f)=>{let[p,m,h,g]=[e[f],e[f+1],e[f+2],e[f+3]];if(p>=r+i+a)return{cell:R.twig,colour:u,leaf:0};if(p>=r+i)return{cell:R.bloom,colour:l,leaf:.8};let _=p>=r,v=_?R.young:!d&&h>.5?R.bloom:R.grown;if(t===`autumn`&&n.autumn.length>2)return{cell:v,colour:Je(s,m*.56+g*.44+h*.34-.16),leaf:1};let y=Je(o,h*.3+m*.3+g*.4);return t===`spring`&&n.autumn.length>2?{cell:v,colour:qe(c,y,_?h*.2:.45),leaf:1}:{cell:v,colour:y,leaf:1}}}function Xe(e,t){let{tint:n,leaf:r}=e.arrays,i=U(C[e.species].barkColour).map(e=>Math.round(e*255)),{first:a,dice:o}=e.cards;for(let e=0;e<a;e++)n.set(i,e*4);let s=Ye(e.species,t);for(let e=0;e<o.length/4;e++){let t=s(o,e*4),[i,c]=[t.cell%2,t.cell>>1];for(let o=0;o<4;o++){let s=a+e*4+o;for(let e=0;e<3;e++)n[s*4+e]=Math.round(t.colour[e]*255);n[s*4+3]=Math.round(t.leaf*255),r[s*3]=(i+(o===1||o===2?.995:.005))/2,r[s*3+1]=(c+(o>1?.005:.995))/2}}}var Ze=3.5,W={uLeaves:{value:null},uTime:y.uTime,uWind:y.uWind,uSun:y.uSun,uEye:{value:new a},uLamp:{value:new a(0,1,0)},uReach:{value:new s(1e6,1e6,1e6,1e6)},uFar:{value:null},uFarFace:{value:null},uSheet:{value:new o(1,1)},uLeafy:{value:1}},Qe=`
uniform vec4 uReach, uOwn;
#define plantReach min(uOwn, uReach)
`,G=`
/** A direction that faces up as much as given; it tells the weather how much snow may lie. */
vec3 plantLies(float up) { return vec3(sqrt(max(1.0 - up * up, 0.0)), up, 0.0); }
float plantDither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
/** Which of the two shows at a pixel while a living tree gives way to its picture: a grain without a
 * pattern, because an even grid of dots is seen against the sky. */
float plantSplit(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }
`,$e=`
	float plantFar = distance(uEye, iPlace.xyz);
	float plantLoss = smoothstep(plantReach.x, plantReach.y, plantFar);
	#ifdef PLANT_COARSE
		plantLoss = 1.0;
	#endif
	float plantShare = mix(1.12, ${B.toFixed(2)}, plantLoss);
	float plantRank = sway.z;
	// Sprays shrink away one after the other; the ones that stay grow to cover the crown.
	float plantSize = clamp((plantShare - plantRank) / 0.1 + step(plantRank, ${B.toFixed(2)}), 0.0, 1.0)
		* mix(1.0, 1.38, plantLoss);
	// Half of the trees are the mirror image of the others.
	vec3 plantScale = vec3(iShape.x * plantHand(iShape.z), iShape.y, iShape.x);
	vec3 plantAt = (hub + (position - hub) * plantSize) * plantScale;
	float plantTurnS = sin(iPlace.w), plantTurnC = cos(iPlace.w);
	mat3 plantTurn = mat3(plantTurnC, 0.0, -plantTurnS, 0.0, 1.0, 0.0, plantTurnS, 0.0, plantTurnC);
	plantAt = plantTurn * plantAt;
	vec3 plantUp = normalize(plantTurn * (normal / plantScale));
	// The thinnest wood is finer than a pixel and would break into dashes: it keeps half of one.
	plantAt += plantUp * min(plantFar, 60.0) * 0.0003
		* step(${(S.length-.5).toFixed(1)}, leaf.z) * step(leaf.z, ${(S.length+Ze).toFixed(1)});
	float plantFoot = plantAt.y;
	vec3 plantEgg = plantAt - vec3(0.0, iTall * 0.58, 0.0);
	plantAt.xz += plantLean(iShape.z) * plantAt.y;
	{
		float speed = length(uWind);
		vec2 to = uWind / max(speed, 0.01);
		float where = iShape.z * 6.28;
		// Gusts travel over the city with the wind.
		float gust = 0.55 + 0.3 * sin(uTime * 0.7 - dot(iPlace.xz, to) * 0.045)
			+ 0.15 * sin(uTime * 1.9 - dot(iPlace.xz, to) * 0.11 + where);
		float high = plantAt.y / 15.0;
		vec2 trunk = to * speed * speed * 0.0021 * high * high * (gust + 0.25 * sin(uTime * 1.3 + where));
		float phase = sway.x * 6.28 + where;
		float limb = sway.y * min(speed, 18.0) * 0.011 * (0.4 + gust);
		vec3 swing = vec3(to.x * sin(uTime * 1.7 + phase), 0.7 * sin(uTime * 2.3 + phase * 1.7),
			to.y * sin(uTime * 1.7 + phase + 0.9)) * limb;
		vec3 corner = position - hub;
		float flutter = sin(uTime * (4.5 + 3.0 * sway.x) + dot(hub, vec3(2.1, 1.7, 2.9)) + corner.x * 5.0)
			* min(speed, 14.0) * 0.011 * length(corner);
		plantAt += vec3(trunk.x, 0.0, trunk.y) + swing + plantUp * flutter;
	}
	plantAt += iPlace.xyz;
`,et=`
attribute vec3 hub;
attribute vec3 leaf;
attribute vec4 tint;
attribute vec4 sway;
attribute vec4 iPlace;
attribute vec4 iShape;
attribute vec3 iHue;
attribute float iTall;
uniform vec3 uEye;
${Qe}
uniform float uTime;
uniform vec2 uWind;
${ne}
`,tt=`
	// A little sharper than usual: single leaves should still glitter at thirty metres.
	vec2 plantTexel = texture(uLeaves, vLeaf, -1.25).rg;
	vec2 plantStep = max(abs(dFdx(vLeaf.xy)), abs(dFdy(vLeaf.xy))) * 215.0;
	float plantMip = max(log2(max(max(plantStep.x, plantStep.y), 1e-4)), 0.0);
	float plantMask = plantTexel.g * (1.0 + plantMip * 0.17);
`,nt=`
#undef RE_Direct
void RE_Direct_Leaf(const in IncidentLight directLight, const in vec3 geometryPosition,
	const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal,
	const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir,
		geometryClearcoatNormal, material, reflectedLight);
	float facing = dot(geometryNormal, directLight.direction);
	float wrapped = max(facing + 0.45, 0.0) / 1.45;
	float against = pow(saturate(dot(-geometryViewDir, directLight.direction)), 4.0);
	vec3 through = material.diffuseColor * vec3(1.15, 1.16, 0.58);
	reflectedLight.directDiffuse += plantLeaf * directLight.color * RECIPROCAL_PI * (
		material.diffuseColor * (wrapped - saturate(facing)) * 0.7
		+ through * (0.3 + 1.5 * against) * saturate(0.8 - 0.3 * facing) * (0.35 + 0.65 * plantLight));
}
#define RE_Direct RE_Direct_Leaf
`,rt=`
reflectedLight.indirectDiffuse *= 0.3 + 0.7 * plantLight;
reflectedLight.indirectSpecular *= plantLight * plantLight;
reflectedLight.directDiffuse *= 0.4 + 0.6 * plantLight;
reflectedLight.directSpecular *= plantLight;`;function it(e,t,n,r,i){ee(e,t);let a=e.onBeforeCompile;return e.onBeforeCompile=(t,n)=>{a.call(e,t,n),Object.assign(t.uniforms,W,i),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\nuniform vec3 uLamp;\n${r.head}`).replace(`#include <beginnormal_vertex>`,`${r.place}\n vec3 objectNormal = plantUp;`).replace(`#include <begin_vertex>`,`vec3 transformed = plantAt;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
				#ifdef USE_SHADOWMAP
					worldPosition.xyz += uLamp * plantClear;
				#endif
				${r.end??``}`),t.fragmentShader=t.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>\n${r.crown?oe:nt}`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
				normal = normalize((viewMatrix * vec4(plantUpward, 0.0)).xyz);
				nonPerturbedNormal = normal;`).replace(`#include <aomap_fragment>`,r.crown?se:rt)},e.customProgramCacheKey=()=>n,e}function at(e){let t=new l({roughness:.78,side:2});return t.alphaToCoverage=!0,it(t,{soak:.22,film:.58,head:`
				uniform mediump sampler2DArray uLeaves;
				uniform float uLeafy;
				varying vec3 vLeaf;
				varying vec4 vTint, vPlant;
				varying vec3 vFacing;
				vec3 plantUpward = vec3(0.0, 1.0, 0.0);
				vec3 plantLying = vec3(0.0, 1.0, 0.0);
				float plantLeaf = 0.0;
				float plantLight = 1.0;
				float plantSunny = 1.0;
				${G}
				${re}
				const float plantFirstBark = ${S.length.toFixed(1)};
				#define vUpward plantLying`,rough:`roughnessFactor = mix(roughnessFactor, 0.52, plantLeaf);`,colour:`
				${tt}
				plantUpward = normalize(vFacing);
				plantLeaf = vTint.a;
				plantLight = vPlant.x;
				plantSunny = vPlant.w;
				bool plantCard = vLeaf.z < ${S.length-.5} || vLeaf.z > ${S.length+Ze};
				// Little snow stays on thin twigs; a snowfall covers them too, and it bends a spruce down.
				float plantCrest = smoothstep(0.0, 0.2, -dFdy(plantTexel.g));
				bool plantNeedle = abs(vLeaf.z - ${S.indexOf(`spruce`).toFixed(1)}) < 0.5;
				plantLying = plantLies(plantLeaf < 0.4 && plantCard
					? 0.2 + 0.2 * plantUpward.y + (0.12 + 0.6 * plantCrest) * uSnow
					: min(plantUpward.y + (plantNeedle ? 0.5 * plantTexel.r : 0.12) * uSnow, 1.0));
				// A card seen from its edge would be a green blade.
				vec3 plantFlat = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
				if (plantCard)
					plantMask *= smoothstep(0.1, 0.32, abs(dot(plantFlat, normalize(vViewPosition))));
				// Leaves have an edge. Bare twigs are lines as long as a pixel can show one, and thin out
				// into a haze where many share it.
				plantMask = plantLeaf > 0.4
					? clamp((plantMask - 0.42) / max(fwidth(plantMask), 0.02) + 0.5, 0.0, 1.0)
					: clamp((plantTexel.g * (1.0 + 0.12 * plantMip) - 0.07) * 1.25, 0.0, 1.0);
				if (plantMask < 0.05 || plantSplit(gl_FragCoord.xy) < vPlant.y) discard;
				diffuseColor = vec4(vTint.rgb * vTint.rgb * plantTone(plantCard ? plantGrain(plantTexel.r, plantMip) : plantTexel.r), plantMask);
				if (plantCard) { ${ie} } else { ${ae} }`},`plants-tree`,{crown:!0,head:`${et}
				uniform float uLeafy;
				varying vec3 vLeaf;
				varying vec4 vTint, vPlant;
				varying vec3 vFacing;`,place:`${$e}
				vLeaf = leaf;
				vFacing = plantUp;
				vTint = vec4(tint.rgb * mix(vec3(1.0), iHue, tint.a), tint.a);
				vec2 plantSize2 = vec2(iShape.w, iTall * 0.44);
				// Near by the shadow map knows every spray; from afar the crown counts as one egg.
				float plantSunny = mix(1.0, plantLit(plantEgg, plantSize2, uLamp, uLeafy), 0.3 + 0.7 * plantLoss);
				// Wood has no light of its own in the model: inside a crown in leaf it is dark.
				// Without its leaves a crown lets the sky in down to the trunk.
				float plantOpen = tint.a > 0.4 ? sway.w
					: leaf.z < ${S.length-.5} ? mix(0.85, sway.w, uLeafy)
					: sway.w * (0.5 + 0.5 * plantLit(plantEgg, plantSize2, vec3(0.0, 1.0, 0.0), uLeafy));
				vPlant = vec4(plantOpen, smoothstep(plantReach.z, plantReach.w, plantFar), plantFoot, plantSunny);
				// The outer leaves are in the sun although the coarse shadow of the crown lies on them.
				float plantClear = mix(min(1.5, iShape.w * 0.32), iShape.w, plantLoss) * step(0.4, tint.a);`},e)}function ot(e){let t=new m({side:2});return t.defines={PLANT_COARSE:1},t.onBeforeCompile=t=>{Object.assign(t.uniforms,W,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${et}\nvarying vec3 vLeaf;`).replace(`#include <begin_vertex>`,`${$e}\n vLeaf = leaf;\n vec3 transformed = plantAt;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform mediump sampler2DArray uLeaves;
varying vec3 vLeaf;`).replace(`#include <map_fragment>`,`${tt}\n if (plantMask < 0.42) discard;`)},t.customProgramCacheKey=()=>`plants-tree-depth`,t}var K=256,q=e=>{let t=0;return()=>x(e,++t)};function st(e,t,n,r,i=!1){let a=[],o=(r,s,c,l,u,d)=>{let f=i?10:7,p=i?.9:1.5,m=t()<.5?1:-1,h=i?(t()-.5)*.14:0,[g,_,v]=[r,s,c];for(let r=1;r<=f;r++){v+=(t()-.5)*(i?.4:.24)-Math.sin(v)*.03+h;let[s,c]=[g+Math.sin(v)*l/f,_-Math.cos(v)*l/f],y=n*(.8+t()*.3);if(e.strokeStyle=`rgb(${y*255},${y*255},${y*255})`,e.lineWidth=Math.max(u*(1-.75*r/f),p),e.beginPath(),e.moveTo(g,_),e.lineTo(s,c),e.stroke(),[g,_]=[s,c],m=t()<.8?-m:m,i&&d>0&&r<f&&t()<.86&&o(g,_,v+m*(.45+.75*t()),l*(.66-.044*r)*(.5+.8*t()),u*.55,d-1),!i&&d>0&&r<f)for(let e of r<3?[-1,1]:[r%2?1:-1])o(g,_,v+e*(1.05-.07*r+(t()-.5)*.4),l*(.6-.05*r),u*.55,d-1);a.push({x:g,y:_,turn:v})}};return o(K/2,253,(t()-.5)*.2,K*.86,4.2*r,2),a}var J=(e,t)=>Math.min(Math.max(e,t),K-t);function ct(e,t,n,r){let i=q(n),a=st(e,i,.45,.8),o=Array.from({length:r?13:19},()=>a[Math.floor(i()*a.length)]),s=a.filter(e=>o.some(t=>Math.hypot(t.x-e.x,t.y-e.y)<24)),c=Math.round(t.count*(r?.62:1)),l=t.long*(r?.72:1),u=t.compound===`pairs`?l*5.6:l*1.05;for(let n=0;n<c;n++){let r=s[Math.floor(i()*s.length)],a=r.turn+(i()<.5?-1:1)*(.2+i()*1.75),o=.12+n/c*.22+.62*i()**1.9,d=J(r.x+(i()-.5)*9,u*.8),f=J(r.y+(i()-.5)*9,u*.8);t.compound?Ee(e,t,d,f,a,l,o,i):N(e,t.leaf,d,f,a,l*(.75+i()*.4),o,!0,.4+.6*i()**.6)}}function lt(e,t,n){let r=q(t),i=(t,n,r,i,a,o)=>{let s=Math.round(Math.min(o,1)*255);e.strokeStyle=`rgb(${s},${s},${s})`,e.lineWidth=a,e.beginPath(),e.moveTo(t,n),e.lineTo(t+Math.sin(r)*i,n-Math.cos(r)*i),e.stroke()},a=(e,t,a,o,s)=>{i(e,t,a,o,2.2,.3);for(let c=3;c<o;c+=2.3/n){let[n,o]=[e+Math.sin(a)*c,t-Math.cos(a)*c];for(let e of[-1,1]){let t=a+e*(.75+r()*.35);i(n,o,t,4.5+r()*3.5,1.4,s*(.55+.75*r()))}}},o=K*.9;for(let e=12;e<218.4;e+=17+r()*9){let t=1-e/o;for(let n of[-1,1]){let i=(18+84*t**.8)*(.55+r()*.6);a(K/2,252-e,n*(.72+r()*.25),i,.42+.4*r())}}a(K/2,252,0,o,.75)}function Y(e,t,n){e.save(),e.translate(t%2*K,(t>>1)*K),e.beginPath(),e.rect(1,1,254,254),e.clip(),n(),e.restore()}function ut(e,t){let n=j[t],r=S.indexOf(t)*10+1;if(t===`spruce`)for(let t of Object.values(R))Y(e,t,()=>lt(e,r+t,t===R.young?.6:1));else Y(e,R.grown,()=>ct(e,n,r,!1)),Y(e,R.young,()=>ct(e,n,r+1,!0)),Y(e,R.twig,()=>{st(e,q(r+2),.8,1.15,!0)}),Y(e,R.bloom,()=>{if(!n.flower)return ct(e,n,r+3,!1);let t=q(r+4),i=st(e,t,.3,.7);if(n.flower===`candle`){for(let n of[52,126,204])De(e,`candle`,n+t()*16-8,118+t()*60,t);return}let a={ball:34,dots:46}[n.flower];for(let r=0;r<a;r++){let r=i[Math.floor(t()*i.length)];De(e,n.flower,J(r.x,20),J(r.y,20),t)}})}function dt(e,t,n){for(let r of[e-512,e,e+512])for(let e of[t-512,t,t+512])n(r,e)}function ft(e,t){let n=q(z.indexOf(t)+77),r={furrowed:.72,patched:.7,white:.9,scaly:.7}[t],i=(e,t=1)=>`rgba(${e*255},${e*255},${e*255},${t})`;e.fillStyle=i(r),e.fillRect(0,0,512,512);let a={furrowed:520,patched:420,white:110,scaly:620}[t];for(let r=0;r<a;r++){let[a,o]=[n()*512,n()*512],[s,c,l,u]=[n(),n(),n(),n()];dt(a,o,(n,a)=>{e.beginPath(),t===`furrowed`?(e.strokeStyle=r%2?i(.24+u*.2,.7):i(.85+u*.15,.45),e.lineWidth=2+s*6,e.moveTo(n,a),e.bezierCurveTo(n+c*24-12,a+30,n+l*30-15,a+60,n+c*16-8,a+60+s*80),e.stroke()):(e.fillStyle={patched:i([.42,.6,.86,.98][r%4],.75),white:r%5?i(.16+u*.2,.75):i(.62,.4),scaly:r%2?i(.36+u*.2,.55):i(.8+u*.2,.45)}[t],t===`patched`?e.ellipse(n,a,7+s*s*30,9+c*26,l*.8,0,7):t===`white`?e.ellipse(n,a,8+s*s*74,1.6+c*4,(l-.5)*.1,0,7):e.ellipse(n,a,5+s*13,8+c*17,l*.5,0,7),e.fill())})}}function pt(e,t,n,r){let{data:i}=e.getImageData(0,0,512,512);for(let e=0;e<262144;e++){let a=i[e*4+3];t[n+e*2]=a>24?i[e*4]:r,t[n+e*2+1]=a}}function mt(t){let n=document.createElement(`canvas`);n.width=n.height=512;let r=n.getContext(`2d`,{willReadFrequently:!0});r.lineCap=`round`;let a=S.length,o=a+z.length,s=o+P.length,l=new Uint8Array(524288*s);for(let e=0;e<s;e++){r.clearRect(0,0,512,512);let t=S[e];t?ut(r,t):e<o?ft(r,z[e-a]):Pe(r,P[e-o],512),pt(r,l,e*512*512*2,P[e-o]===`flowers`?60:150)}let d=new e(l,512,512,s);return d.format=u,d.type=i,d.wrapS=d.wrapT=c,d.minFilter=f,d.magFilter=h,d.generateMipmaps=!0,d.anisotropy=t,d.needsUpdate=!0,d}var X=[2,36,74],ht=[80,120],[Z,Q]=[ht[0]*8,ht[1]*X.length],gt=Math.PI/180,_t=e=>{let t=[e,1],n=([e,t])=>e*t*1e6+Math.max(e*Z,t*Q)+(e*Z>8192?1e12:0);for(let r=1;r<=e;r++){let i=[r,Math.ceil(e/r)];n(i)<n(t)&&(t=i)}return t},vt=e=>{let[t,n]=_t(e);return t*n*Z*Q*6*(4/3)},yt=()=>new n({glslVersion:v,side:2,blending:0,uniforms:{uLeaves:W.uLeaves,uLeafy:W.uLeafy,uBox:{value:new o(1,1)}},vertexShader:`
			in vec3 leaf;
			in vec4 tint;
			in vec4 sway;
			out vec3 vLeaf;
			out vec4 vTint;
			out vec2 vFace;
			uniform vec2 uBox;
			uniform float uLeafy;
			${ce}
			void main() {
				float side = float(gl_InstanceID % 8), row = float(gl_InstanceID / 8);
				float turn = side / 8.0 * 6.2831853;
				float high = vec3(${X.map(e=>(e*gt).toFixed(4)).join(`, `)})[int(row)];
				vec3 back = vec3(sin(turn) * cos(high), sin(high), cos(turn) * cos(high));
				vec3 right = vec3(cos(turn), 0.0, -sin(turn));
				vec3 top = cross(back, right);
				vec3 at = position - vec3(0.0, uBox.x, 0.0);
				vec2 spot = vec2(dot(at, right) / uBox.y,
					dot(at, top) / (uBox.x * cos(high) + uBox.y * sin(high)));
				vLeaf = leaf;
				vTint = vec4(tint.rgb * sqrt(plantHeld(tint.a > 0.4 ? sway.w : mix(0.85, sway.w, uLeafy))), tint.a);
				vFace = vec2(dot(normal, right), dot(normal, top));
				vec2 frame = (vec2(side, row) + spot * 0.5 + 0.5) / vec2(8.0, ${X.length}.0);
				gl_Position = vec4(frame * 2.0 - 1.0, -dot(at, back) / 60.0, 1.0);
			}`,fragmentShader:`
			precision mediump sampler2DArray;
			uniform sampler2DArray uLeaves;
			in vec3 vLeaf;
			in vec4 vTint;
			in vec2 vFace;
			layout(location = 0) out vec4 colour;
			layout(location = 1) out vec4 face;
			${G}
			${re}
			void main() {
				// Sharper than it should be: a far crown is a grain of leaves and gaps, never smooth.
				vec2 texel = texture(uLeaves, vLeaf, vTint.a > 0.4 ? -1.75 : 0.0).rg;
				// A leaf has an edge; of a fine twig only a share of the dots is drawn.
				float mask = vTint.a > 0.4 ? step(0.32, texel.g) : step(plantDither(gl_FragCoord.xy), texel.g);
				if (mask < 0.5) discard;
				colour = vec4(vTint.rgb * sqrt(plantTone(texel.r)), 1.0);
				face = vec4(vFace / max(length(vFace), 1.0) * 0.5 + 0.5, 0.0, 1.0);
			}`}),bt=()=>new n({glslVersion:v,blending:0,depthTest:!1,depthWrite:!1,uniforms:{tColour:{value:null},tFace:{value:null},uMean:{value:new p}},vertexShader:`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
			uniform sampler2D tColour, tFace;
			uniform vec3 uMean;
			in vec2 vUv;
			layout(location = 0) out vec4 colour;
			layout(location = 1) out vec4 face;
			void main() {
				vec2 texel = 1.0 / vec2(textureSize(tColour, 0));
				vec4 here = texture(tColour, vUv);
				// Edges are averaged with nothing, so both sums are divided by what was covered.
				vec4 sum = here * 6.0;
				vec3 side = texture(tFace, vUv).rga * 6.0;
				for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
					vec2 at = vUv + vec2(x, y) * texel;
					sum += texture(tColour, at);
					side += texture(tFace, at).rga;
				}
				vec3 near = sum.a > 0.01 ? sum.rgb / sum.a : uMean;
				// Inside the crown every leaf keeps its own tone; the blur is for the edge alone.
				near = mix(near, here.rgb / max(here.a, 0.01), smoothstep(0.3, 0.8, here.a) * 0.8);
				colour = vec4(near, here.a);
				face = vec4(side.z > 0.01 ? side.xy / side.z : vec2(0.5, 0.6), 0.0, 1.0);
			}`}),$=null,xt=class{renderer;models;target;photo=yt();develop=bt();quad=new te(this.develop);raw;geometries;camera=new t;across;frame;down;constructor(e,t,n){this.renderer=e,this.models=t,this.geometries=n.map(e=>{let t=new r;return[`position`,`hub`,`normal`,`leaf`,`tint`,`sway`].forEach((n,r)=>t.setAttribute(n,e[r])),t.setIndex(e[6])}),[this.across,this.down]=_t(t.length),this.frame=[Z*b.painted,Q*b.painted],this.target=new g(this.frame[0]*this.across,this.frame[1]*this.down,{count:2,depthBuffer:!1,minFilter:f,magFilter:h,generateMipmaps:!0,anisotropy:2}),this.target.textures[1].format=u,this.raw=new g(Z,Q,{count:2,samples:4,minFilter:b.painted<1?h:_,magFilter:b.painted<1?h:_}),$=this,W.uFar.value=this.target.textures[0],W.uFarFace.value=this.target.textures[1],W.uSheet.value=new o(this.across,this.down)}take(){let{renderer:e}=this,{target:t,across:n,frame:r}=$??this,[i,a]=r,o=e.getRenderTarget(),s=e.getClearColor(new p),c=e.getClearAlpha(),l=e.autoClear,u=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.autoClear=!1,e.setClearColor(0,0),this.models.forEach((r,o)=>{this.shoot(r,this.geometries[o]),t.viewport.set(o%n*i,Math.floor(o/n)*a,i,a),t.scissor.copy(t.viewport),t.scissorTest=!0;for(let e of t.textures)e.mipmapsAutoUpdate=o===this.models.length-1;let s=this.develop.uniforms;s.tColour.value=this.raw.textures[0],s.tFace.value=this.raw.textures[1],s.uMean.value.copy(St(r)),e.setRenderTarget(t),this.quad.render(e)}),e.setRenderTarget(o),e.setClearColor(s,c),e.autoClear=l,e.shadowMap.autoUpdate=u}shoot(e,t){let{raw:n,renderer:r}=this,i=new d(t,this.photo);i.frustumCulled=!1,this.photo.uniforms.uBox.value.set(e.half,e.radius),t.setDrawRange(e.near.start,e.near.count),t.instanceCount=8*X.length,r.setRenderTarget(n),r.clear(),r.render(i,this.camera)}dispose(){$===this&&($=null),this.target.dispose(),this.raw.dispose(),this.photo.dispose(),this.develop.dispose(),this.quad.dispose()}};function St({arrays:{tint:e},cards:{first:t}}){let n=[0,0,0],r=e.length/4-t||1;for(let r=t;r<e.length/4;r++)for(let t=0;t<3;t++)n[t]+=e[r*4+t];return new p(...n.map(e=>e/r/255*.8))}export{F as _,G as a,E as b,W as c,R as d,We as f,Le as g,U as h,mt as i,ot as l,Fe as m,xt as n,Qe as o,Xe as p,vt as r,it as s,X as t,at as u,j as v,ne as x,Se as y};