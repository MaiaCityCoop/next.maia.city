import{B as e,Ot as t,U as n,Xn as r,Yn as i,_t as a,dt as o,m as s,q as c,x as l}from"./BK18iPPK.js";var u={lon:11.5755,lat:48.1374}.lat*Math.PI/180;111132.954-559.822*Math.cos(2*u)+1.175*Math.cos(4*u),111412.84*Math.cos(u)-93.5*Math.cos(3*u)+.118*Math.cos(5*u);var d={minX:-960,minZ:-1024,maxX:960,maxZ:896},f=(e,t,n)=>e>=n.minX&&e<=n.maxX&&t>=n.minZ&&t<=n.maxZ,p=[`tree`,`lamp`,`bench`,`bin`,`signal`,`bollard`,`hydrant`,`postbox`,`fountain`,`bikerack`,`stop`,`artwork`,`info`,`manhole`],m={uTime:{value:0},uWet:{value:0},uSnow:{value:0},uNight:{value:0},uWind:{value:new i},uSun:{value:new r(0,1,0)},uClouds:{value:null},uCloudSpan:{value:6e3},uCloudAt:{value:new i},uCloudDark:{value:0}};function h(e){m.uTime.value=e.time,m.uWet.value=e.air.wet,m.uSnow.value=e.air.snow,m.uNight.value=e.air.night,m.uWind.value.set(...e.air.windTo).multiplyScalar(e.air.wind),m.uSun.value.set(...e.sun.dir)}var g=`
varying vec3 vCity;
varying vec3 vUpward;
uniform float uTime, uWet, uSnow, uNight, uCloudSpan, uCloudDark;
uniform vec2 uWind, uCloudAt;
uniform vec3 uSun;
uniform sampler2D uClouds;
float cityHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cityNoise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(cityHash(i), cityHash(i + vec2(1, 0)), f.x),
		mix(cityHash(i + vec2(0, 1)), cityHash(i + vec2(1, 1)), f.x), f.y);
}
/** 1 in the sun, less under a cloud, at a point of the city. */
float cloudLight(vec3 at) {
	if (uCloudDark <= 0.0) return 1.0;
	vec2 ground = at.xz + uSun.xz / max(uSun.y, 0.12) * (1200.0 - at.y);
	return 1.0 - uCloudDark * texture2D(uClouds, (ground + uCloudAt) / uCloudSpan).r;
}
`;function _(e,t={}){let{soak:n=.35,film:r=.16,snow:i=!0}=t;return e.onBeforeCompile=e=>{Object.assign(e.uniforms,m),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCity;
varying vec3 vUpward;`).replace(`#include <project_vertex>`,`#include <project_vertex>
				vec4 cityAt = vec4(transformed, 1.0);
				vec3 cityUp = objectNormal;
				#ifdef USE_INSTANCING
					cityAt = instanceMatrix * cityAt;
					cityUp = mat3(instanceMatrix) * cityUp;
				#endif
				vCity = (modelMatrix * cityAt).xyz;
				vUpward = normalize(mat3(modelMatrix) * cityUp);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${g}\n${t.head??``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
				${t.colour??``}
				float cityLying = ${i?`smoothstep(0.35, 0.8, normalize(vUpward).y)`:`0.0`}
					* smoothstep(0.0, 0.55, uSnow * 1.5 - cityNoise(vCity.xz * 0.7) * 0.5);
				float citySoaked = uWet * (1.0 - cityLying);
				diffuseColor.rgb *= 1.0 - ${n.toFixed(3)} * citySoaked;
				diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.89, 0.93), cityLying);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
				${t.rough??``}
				roughnessFactor = mix(roughnessFactor, ${r.toFixed(3)},
					citySoaked * smoothstep(0.2, 0.95, normalize(vUpward).y));
				roughnessFactor = mix(roughnessFactor, 0.95, cityLying);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${t.glow??``}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
				float cityLit = cloudLight(vCity);
				reflectedLight.directDiffuse *= cityLit;
				reflectedLight.directSpecular *= cityLit;`)},e.customProgramCacheKey=()=>JSON.stringify(t),e}var v=p.indexOf(`tree`),y=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)};function b(t,n){let r=t.at,i=[],a=[];for(let e=0;e<r.length;e+=3){if(r[e]!==v)continue;let t=[r[e+1]/100,r[e+2]/100];(f(t[0],t[1],d)?i:a).push(t)}let o=new e;return o.name=`trees`,o.add(...x(i,n,1,!0),...x(a,n,0,!1)),o}function x(e,i,u,d){let f=_(new a({roughness:1,flatShading:!0}),{soak:.2,film:.5}),p=new a({color:5062708,roughness:1}),m=new c(new n(1,u),f,e.length),h=new c(new l(.12,.2,1,5),p,e.length),g=new o,v=new t,b=new r(0,1,0),x=new s;e.forEach(([e,t],n)=>{let a=8+y(n+1)*9,o=a*(.26+y(n+2)*.1),s=i(e,t);v.setFromAxisAngle(b,y(n+3)*6.28),g.compose(new r(e,s+a*.62,t),v,new r(o,a*.38,o)),m.setMatrixAt(n,g),m.setColorAt(n,x.setHSL(.22+y(n+4)*.05,.36,.16+y(n+5)*.07)),g.compose(new r(e,s+a*.18,t),v,new r(1,a*.4,1)),h.setMatrixAt(n,g)});let S=d?[m,h]:[m];for(let e of S)e.castShadow=d,e.receiveShadow=d,e.computeBoundingSphere();return S}var S=({data:e,height:t})=>({object:b(e.props,t),update:h});export{S as make};