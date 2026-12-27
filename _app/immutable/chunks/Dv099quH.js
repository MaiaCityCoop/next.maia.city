import{C as e,Ft as t,Vn as n,Xn as r,Zn as i,_n as a,_t as o,it as s,rt as c}from"./BK18iPPK.js";import{r as l}from"./CKoVIzmj.js";import{n as u}from"./B6BF3qo5.js";var d=[`plain`,`brick`,`ashlar`,`plaster`,`tiles`,`copper`,`carved`,`lead`,`panes`,`clock`,`planks`,`flowers`,`fresco`,`rustic`],f={plain:4,brick:2.72,ashlar:3.6,plaster:6,tiles:2.88,copper:2.4,carved:1.6,lead:1.2,panes:1,clock:1,planks:1.6,flowers:1.2,fresco:5,rustic:3.6},p=e=>(e/255)**2.2,m=e=>[p(e>>16&255),p(e>>8&255),p(e&255)],h=(e,t)=>({layer:d.indexOf(e),span:f[e],tint:m(t)}),g=(e,t)=>({...e,tint:[e.tint[0]*t,e.tint[1]*t,e.tint[2]*t]}),_=h(`plain`,0xd9a63a),v=h(`plain`,4147773),y=h(`copper`,8364946),b=h(`plain`,1316122),x=h(`lead`,0xb98a4a),S=h(`panes`,0xffc277),C=h(`clock`,1778742),w=h(`planks`,4862755),T=(e,t,n=0)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},E=(e,t=0,n=1)=>e<t?t:Math.min(e,n),D=(e,t,n)=>{let r=E((n-e)/(t-e));return r*r*(3-2*r)},O=(e,t)=>(e%t+t)%t;function k(e,t,n){let r=new Float32Array(262144),i=0;for(let a=0,o=e,s=1;a<t;a++,o*=2,s/=2){i+=s;let e=Float32Array.from({length:o*o},(e,t)=>T(t%o,Math.floor(t/o),n+a));for(let t=0;t<512;t++){let n=t/512*o,i=Math.floor(n),a=D(0,1,n-i),[c,l]=[i*o,(i+1)%o*o];for(let n=0;n<512;n++){let i=n/512*o,u=Math.floor(i),d=D(0,1,i-u),f=(u+1)%o,p=e[c+u]*(1-d)+e[c+f]*d,m=e[l+u]*(1-d)+e[l+f]*d;r[t*512+n]=r[t*512+n]+(p*(1-a)+m*a)*s}}}return r.map(e=>e/i)}function A(){let[e,t]=[k(4,5,1),k(32,4,9)],n=(e,t,n)=>e[O(Math.floor(n),512)*512+O(Math.floor(t),512)];return{broad:e,fine:t,at:n,both:(r,i)=>(n(e,r,i)-.5)*.7+(n(t,r,i)-.5)*.5,course:(e,t,n,r,i)=>{let a=Math.floor(t/r),o=e+a*i,s=Math.floor(o/n),[c,l]=[o-s*n,t-a*r];return{across:Math.min(c,n-c,l,r-l),id:T(O(s,512/n),a,n)}}}}var j=({broad:e,fine:t,at:n,both:r,course:i})=>({plain:(e,i,a)=>{a[0]=.5+r(e,i)*.16,a[1]=0,a[2]=n(t,e,i)*.8},brick:(e,a,o)=>{let s=Math.floor(a/16)%2,{across:c,id:l}=i(e+(s?8:0),a,s?32:64,16,0),u=D(.6,2.2,c+(n(t,e,a)-.5)*2);o[0]=.5+(l-.5)*.34+(l>.9?-.14:0)+r(e,a)*.34,o[1]=(1-u)*.75,o[2]=u*2.2+n(t,e,a)*1.2},ashlar:(a,o,s)=>{let{across:c,id:l}=i(a,o,128,64,57),u=D(.4,2.4,c);s[0]=.5+(l-.5)*.16+r(a,o)*.26-(1-u)*.17,s[1]=E((n(e,a*2,o)-.58)*1.1),s[2]=u*1.8+n(t,a,o)*1.6},plaster:(i,a,o)=>{let s=n(e,i*3,a*.5)-.5;o[0]=.5+r(i,a)*.13+s*.06,o[1]=E((n(e,i*2+90,a*.5)-.62)*.9),o[2]=n(t,i,a)*1.1},tiles:(t,i,a)=>{let o=Math.floor(i/32),s=t+o%2*16,c=Math.floor(s/32),[l,u]=[s-c*32-16,i-o*32],d=u<9-Math.sqrt(Math.max(1-(l/17)**2,0))*9,f=T(O(d?c+(o%2?0:1)*(l>0):c,16),o-+!!d,3),p=D(0,1.6,16-Math.abs(l));a[0]=.5+(f-.5)*.09+r(t,i)*.2-(d?.24:0)-(1-p)*.14,a[1]=E((n(e,t,i)-.6)*1.4),a[2]=d?0:3.4-u*.08+p}}),M=({broad:e,fine:t,at:n,both:r})=>({copper:(i,a,o)=>{let s=Math.abs(O(i,128)-64),c=Math.abs(O(a+Math.floor(i/128)%2*128,256)-128),l=1-D(1,4,s),u=n(e,i*2,a*.25);o[0]=.5+r(i,a)*.3+l*.05-(1-D(0,2,c))*.12,o[1]=E((u-.5)*1.8+(n(t,i,a)-.5)*.5),o[2]=l*5+D(0,2,c)*.8},carved:(e,t,n)=>{let[i,a]=[(e/512-.5)*2,(t/512-.5)*2],o=Math.hypot(i,a),s=Math.min(...[[.36,0],[-.36,0],[0,.36],[0,-.36]].map(([e,t])=>Math.hypot(i-e,a-t))),c=Math.min(Math.hypot(Math.abs(i)-.86,Math.abs(a)-.86),1),l=Math.max(1-D(.29,.34,s),1-D(.13,.18,c)),u=1-D(.02,.07,Math.abs(o-.82));n[0]=.5+r(e,t)*.24-l*.37+u*.05,n[1]=l*.35,n[2]=(1-l)*7+u*4},lead:(e,t,n)=>{let[r,i]=[O(e+t,64),O(e-t,64)],a=Math.min(r,64-r,i,64-i),o=T(O(Math.floor((e+t)/64),8),O(Math.floor((e-t)/64),8),5),s=D(1.6,3.4,a);n[0]=.32+o*.36,n[1]=s,n[2]=(1-s)*2.4+o*a*.02}}),N=({broad:e,fine:t,at:n,both:r,course:i})=>({planks:(e,r,i)=>{let a=O(e,64),o=D(.5,3,Math.min(a,64-a)),s=n(t,e*3,r*.2)-.5;i[0]=.5+(T(Math.floor(e/64),0,8)-.5)*.2+s*.4-(1-o)*.3,i[1]=0,i[2]=o*3+s*2},flowers:(e,r,i)=>{let[a,o]=[n(t,e,r),n(t,e+200,r+90)];i[0]=.3+o*.6,i[1]=D(.48,.56,a),i[2]=o*16},fresco:(t,i,a)=>{let o=Math.floor(t/32+(n(e,t,i)-.5)*2),s=T(O(o,16),0,4),c=O(t,32)/32-.5,l=i<512*(.45+s*.3)*(1-c*c)&&i>40.96;a[0]=l?.25+T(O(o,16),Math.floor(i/90),6)*.5:.72,a[0]+=r(t,i)*.25,a[1]=l?T(O(o,16),Math.floor(i/120),7):.15,a[2]=0},rustic:(a,o,s)=>{let{across:c,id:l}=i(a,o,256,128,128);s[0]=.5+(l-.5)*.14+r(a,o)*.3-(1-D(0,6,c))*.16,s[1]=E((n(e,a*2,o)-.56)*1.2),s[2]=D(0,14,c)*9+n(t,a,o)*3}});function P(){let e=A();return{...j(e),...M(e),...N(e),panes:F,clock:B}}var F=(e,t,n)=>{let[r,i]=[e/512,t/512],a=[Math.min(r,1-r)-.05,Math.abs(r-.5)-.045,Math.min(i,1-i)-.03,Math.abs(i-.7)-.025,Math.abs(i-.36)-.01],o=D(0,.008,Math.min(...a)),s=D(.3,.36,Math.abs(r-.5)+.02*Math.sin(i*9));n[0]=o?.4+s*.3:.5,n[1]=o,n[2]=(1-o)*6},I=[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`],L={I:{wide:.05,lines:[[0,-.09,0,.09]]},V:{wide:.1,lines:[[-.035,.09,0,-.09],[.035,.09,0,-.09]]},X:{wide:.1,lines:[[-.035,.09,.035,-.09],[.035,.09,-.035,-.09]]}},R=I.map(e=>{let t=-[...e].reduce((e,t)=>e+L[t].wide,0)/2;return[...e].flatMap(e=>{let{wide:n,lines:r}=L[e];return t+=n,r.map(([e,r,i,a])=>[e+t-n/2,r,i+t-n/2,a])})}),z=(e,t,[n,r,i,a])=>{let[o,s]=[i-n,a-r],c=E(((e-n)*o+(t-r)*s)/(o*o+s*s));return Math.hypot(e-n-o*c,t-r-s*c)},B=(e,t,n)=>{let[r,i]=[(e/512-.5)*2,(t/512-.5)*2],a=Math.hypot(r,i),o=O(Math.atan2(r,i)/(Math.PI/6),12),s=Math.round(o)%12,c=s*Math.PI/6,[l,u]=[r*Math.cos(c)-i*Math.sin(c),r*Math.sin(c)+i*Math.cos(c)-.76],d=Math.min(...R[s].map(e=>z(l,u,e))),f=Math.abs(O(o*5+.5,1)-.5)/5,p=Math.max(1-D(.011,.02,d),1-D(.012,.018,Math.abs(a-.94)),1-D(.008,.014,Math.abs(a-.58)),a>.88&&a<.93?1-D(.02,.05,f):0);n[0]=.5,n[1]=p,n[2]=p*2};function V(){let e=new Uint8Array(1048576*d.length),t=new Float32Array(262144),n=P(),r=[0,0,0];return d.forEach((i,a)=>{let o=n[i],s=a*512*512*4;for(let n=0;n<262144;n++)o(n%512,Math.floor(n/512),r),e[s+n*4]=E(r[0])*255,e[s+n*4+1]=E(r[1])*255,t[n]=r[2];for(let n=0;n<512;n++)for(let r=0;r<512;r++){let i=n*512+r,[a,o]=[(r+1)%512,(n+1)%512],[c,l]=[(r+512-1)%512,(n+512-1)%512],u=t[n*512+a]-t[n*512+c],d=t[o*512+r]-t[l*512+r];e[s+i*4+2]=128+E(u*.125,-1,1)*127,e[s+i*4+3]=128+E(d*.125,-1,1)*127}}),e}function H(r){let i=new e(V(),512,512,d.length);return i.format=t,i.type=n,i.wrapS=i.wrapT=a,i.magFilter=c,i.minFilter=s,i.generateMipmaps=!0,i.anisotropy=r,i.needsUpdate=!0,u(i)}var U={plain:[3354667,.55,0,.5],brick:[0xa99f90,.9,0,1],ashlar:[4867647,.86,0,1],plaster:[9274741,.9,0,.6],tiles:[3748653,.8,0,1.2],copper:[3621434,.55,0,.9],carved:[2499359,.86,0,1.2],lead:[1843752,.12,0,.35],panes:[1448736,.1,0,.6],clock:[0xe8bd55,.95,0,.4],planks:[2102799,.7,0,.8],flowers:[3103268,.8,0,1.4],fresco:[4413818,.9,0,0],rustic:[4867647,.88,0,1.4]},W=e=>d.indexOf(e),G=d.length,K=`
uniform highp sampler2DArray uSkins;
uniform vec3 uSecond[${G}];
uniform vec4 uFeel[${G}];
uniform float uHour, uFlood, uBloom;
varying vec3 vSkin;
varying vec4 vTint;
float landmarkGlass;
/** 1 on a hand of the clock that points to \`turn\` (0..1 of the dial). */
float hand(vec2 p, float turn, float reach, float wide) {
	float a = turn * 6.2831853;
	vec2 q = vec2(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a));
	float w = wide * (1.0 - 0.55 * smoothstep(0.1, reach, q.y));
	float soft = fwidth(q.x) + 0.004;
	return (1.0 - smoothstep(w, w + soft, abs(q.x))) * step(-0.18, q.y) * step(q.y, reach);
}`,q=`
int skin = int(vSkin.z + 0.5);
vec4 texel = texture(uSkins, vec3(vSkin.xy, float(skin)));
vec3 tint = vTint.rgb * vTint.rgb;
bool glazed = skin == ${W(`lead`)} || skin == ${W(`panes`)};
landmarkGlass = glazed ? texel.g : 0.0;
float second = texel.g;
if (skin == ${W(`clock`)}) {
	vec2 dial = vSkin.xy * 2.0 - 1.0;
	second = max(second * step(length(dial), 1.0),
		max(hand(dial, uHour / 12.0, 0.52, 0.05), hand(dial, fract(uHour), 0.82, 0.035)));
}
vec3 first = glazed ? vec3(skin == ${W(`lead`)} ? 0.05 : 0.42) : tint;
// The window boxes hold geraniums from spring to autumn and fir twigs over the winter.
if (skin == ${W(`flowers`)}) {
	first = mix(vec3(0.012, 0.024, 0.014), first, uBloom);
	second *= mix(0.35, 1.0, uBloom);
}
diffuseColor.rgb = mix(first, uSecond[skin], second) * texel.r * 2.0;
// A roof sees only the sky; a camera set to daylight takes its blue out (facades/glsl/roofing.ts).
if (normalize(vUpward).y > 0.2) {
	if (skin == ${W(`tiles`)}) diffuseColor.rgb *= vec3(1.0, 1.04, 0.74);
	if (skin == ${W(`copper`)}) diffuseColor.rgb *= vec3(1.22, 1.02, 0.78);
}
// Rain and soot run down a wall in long streaks and gather at large in patches.
if (!glazed && skin != ${W(`clock`)}) {
	float along = vCity.x + vCity.z;
	float grime = cityNoise(vec2(along * 1.3, vCity.y * 0.09)) * 0.6
		+ cityNoise(vec2(along * 0.11, vCity.y * 0.16)) * 0.4;
	diffuseColor.rgb *= 1.0 - 0.24 * smoothstep(0.42, 0.95, grime) * (1.0 - abs(vUpward.y));
}`,J=`
roughnessFactor = mix(uFeel[skin].x, uFeel[skin].x * 0.8, texel.r);
if (glazed) roughnessFactor = mix(0.6, uFeel[skin].x, landmarkGlass);
`,Y=`
// Lit from the foot by lamps on the ground: faces that look down or out catch it, roofs do not.
float lampside = clamp(0.75 - 0.6 * normalize(vUpward).y, 0.0, 1.0);
// The lamps stand some ten metres apart, so the light climbs the wall in soft pools.
float pool = 0.62 + 0.38 * sin((vCity.x - vCity.z) * 0.45) * sin((vCity.x + vCity.z) * 0.45 + 1.0);
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.76, 0.47) * vTint.a * vTint.a
	* uFlood * lampside * pool * 2.6;
if (glazed) {
	totalEmissiveRadiance += tint * landmarkGlass * uNight * 1.1 * (0.5 + texel.r);
	#if !defined(USE_ENVMAP) && NUM_HEMI_LIGHTS > 0
		// Without a mirrored sky the panes would be black by day.
		vec3 seen = normalize(vViewPosition);
		float graze = pow(1.0 - clamp(dot(seen, normal), 0.0, 1.0), 4.0);
		totalEmissiveRadiance += hemisphereLights[0].skyColor * landmarkGlass * (0.035 + 0.4 * graze);
	#endif
}
if (skin == ${W(`clock`)})
	totalEmissiveRadiance += mix(tint, uSecond[skin], second) * uNight * 0.9;`,X=`
#include <normal_fragment_maps>
{
	// The picture's own axes on this face, from how its corners run across the screen.
	vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
	vec2 s0 = dFdx(vSkin.xy), s1 = dFdy(vSkin.xy);
	vec3 a = cross(q1, normal), b = cross(normal, q0);
	vec3 T = a * s0.x + b * s1.x, B = a * s0.y + b * s1.y;
	float size = max(dot(T, T), dot(B, B));
	vec2 slope = (texel.ba * 2.0 - 1.0) * uFeel[skin].z;
	if (size > 0.0) normal = normalize(normal - (T * slope.x + B * slope.y) * inversesqrt(size));
}`,Z=`
#include <metalnessmap_fragment>
#ifdef USE_ENVMAP
// Gold leaf is the only plain skin as yellow as this, and the only one that mirrors the sky.
if (skin == ${W(`plain`)} && tint.g > tint.b * 4.0) {
	metalnessFactor = 0.85;
	roughnessFactor = 0.34;
}
#endif`,Q=new WeakMap;function $(e){let t=Q.get(e)??{texture:H(Math.min(e.capabilities.getMaxAnisotropy(),8)),users:0};return Q.set(e,t),t.users++,{texture:t.texture,dispose:()=>{--t.users>0||(t.texture.dispose(),Q.delete(e))}}}function ee(e){let t=$(e),n={uHour:{value:12},uFlood:{value:0},uBloom:{value:1}},a=l(new o({roughness:.9}),{soak:.3,head:K,colour:q,rough:J,glow:Y}),s=a.onBeforeCompile;return a.onBeforeCompile=(e,o)=>{s.call(a,e,o),Object.assign(e.uniforms,n,{uSkins:{value:t.texture},uSecond:{value:d.map(e=>new r(...m(U[e][0])))},uFeel:{value:d.map(e=>new i(U[e][1],U[e][2],U[e][3],0))}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aSkin;
attribute vec4 aTint;
varying vec3 vSkin;
varying vec4 vTint;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSkin = aSkin;
vTint = aTint;`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,X).replace(`#include <metalnessmap_fragment>`,Z)},{material:a,lamps:n,texture:t}}export{b as a,w as c,g as d,h as f,y as i,S as l,v as n,_ as o,C as r,x as s,ee as t,m as u};