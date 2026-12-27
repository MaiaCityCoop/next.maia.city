import{F as e,Ft as t,G as n,W as r,ft as i,mt as a,w as o,yt as s}from"./BK18iPPK.js";import{n as c}from"./MjZ__2w8.js";import{n as l}from"./CKoVIzmj.js";import{o as u}from"./CRbMwlRG.js";import{n as d}from"./CQaVnNL0.js";var f=`vec3 placeNow; vec3 normalNow;`,p=`#undef FLAT_SHADED
`,m=()=>c.shadowmap_pars_fragment.replace(`vec2 slope = clamp(`,`vec2 slope = 0.0 * clamp(`);function h(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,t.uniforms),r.fragmentShader.includes(`uFolds`)&&(r.uniforms.uFolds={value:u()}),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>\nuniform float uTime;\n${t.head}`).replace(`#include <beginnormal_vertex>`,`${f}\n{ ${t.body} }\nvec3 objectNormal = normalNow;`).replace(`#include <begin_vertex>`,`vec3 transformed = placeNow;`),t.clear&&(r.fragmentShader=r.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,m()),r.vertexShader=r.vertexShader.replace(`#include <shadowmap_vertex>`,`#include <shadowmap_vertex>
				#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
					vDirectionalShadowCoord[ 0 ].xyz += normalNow * ${t.clear.toFixed(3)};
				#endif`)),t.normal&&(r.fragmentShader=r.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${t.normal}`)),t.light&&(r.fragmentShader=r.fragmentShader.replace(`#include <aomap_fragment>`,`#include <aomap_fragment>\n${t.light}`)),r.vertexShader=p+r.vertexShader,r.fragmentShader=p+r.fragmentShader},e.customProgramCacheKey=()=>`${t.name}:${r}`,e}function g(e){let t=new a;return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e.uniforms,{uTime:l.uTime}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\nuniform float uTime;\n${e.head}`).replace(`#include <begin_vertex>`,`${f}\n{ ${e.body} }\nvec3 transformed = placeNow;`),e.cut&&(t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n${e.cut.head}`).replace(`#include <map_fragment>`,e.cut.body))},t.customProgramCacheKey=()=>`shadow:${e.name}`,t}var _=class{width;lay;places=new Map;length=0;laid=0;users=0;sheet;constructor(e,t){this.width=e,this.lay=t}put(e){let t=this.places.get(e);if(t!==void 0)return t;let n=this.length;return this.places.set(e,n),this.length+=e.length,n}texture(){if(this.users++,this.sheet&&this.laid===this.length)return this.sheet;let e=Math.max(Math.ceil(this.length/(this.width*4)),1),t=new Float32Array(e*this.width*4);for(let[e,n]of this.places)t.set(e,n);this.laid=this.length;let{sheet:n}=this;return n?(o.prototype.dispose.call(n),n.image={data:t,width:this.width,height:e},n.needsUpdate=!0,n):this.sheet=this.first(t,e)}first(e,t){let n=this.lay(e,this.width,t);return n.onUpdate=()=>{let{width:e,height:t}=n.image;n.image={data:null,width:e,height:t}},n.dispose=()=>{--this.users>0||(o.prototype.dispose.call(n),this.sheet===n&&(this.sheet=void 0))},n}},v=2;function y(e){let t=Math.abs(e[0])+Math.abs(e[1])+Math.abs(e[2])||1,n=e[0]/t,r=e[2]/t;if(e[1]<0){let e=n;n=(1-Math.abs(r))*(n<0?-1:1),r=(1-Math.abs(e))*(r<0?-1:1)}return Math.round((n*.5+.5)*2047)+Math.round((r*.5+.5)*2047)*2048}function b({corners:e}){let t=Math.ceil(e.length/96)*96,n=new Float32Array(t*v*4);for(let r=0;r<t;r++){let{p:t,n:i,hold:a,paint:o,mark:s=0,shade:c,told:l}=e[Math.min(r,e.length-1)],u=r*v*4;n[u]=t[0],n[u+1]=t[1],n[u+2]=t[2],n[u+3]=y(i),n[u+4]=o+s;let[d,f]=l??[0,0];n[u+5]=a[0]+a[1]*32+(Math.round(d*127)+Math.round(f*127)*128)*1024,n[u+6]=a[2],n[u+7]=c}return{triangles:e.length/3,data:n}}var x=class{shelf;models=[];count=0;pieces=[];constructor(e){this.shelf=e}add(e){let{triangles:t,data:n}=`data`in e?e:b(e),r=n.length/768,i=this.shelf?this.shelf.put(n)/768:this.count;return this.pieces.push({first:i,chunks:r,triangles:t}),this.shelf||this.models.push(n),this.count+=r,this.pieces.length-1}texture(){if(this.shelf)return this.shelf.texture();let e=Math.max(Math.ceil(this.count*96*v/768),1),t=new Float32Array(e*768*4),n=0;for(let e of this.models)t.set(e,n),n+=e.length;return d(S(t,768,e))}};function S(n,r,i){let a=new o(n,r,i,t,e);return a.minFilter=a.magFilter=s,a.generateMipmaps=!1,a.needsUpdate=!0,a}var C=new _(768,S),w=`
uniform highp sampler2D uLibrary;
/** What a corner of measured skin knows of its place, each 0 to 1 (models/shape.ts, told). */
vec2 cornerTold = vec2(0.0);
void readCorner(int corner, out vec4 a, out vec4 b) {
	int texel = corner * ${v};
	ivec2 at = ivec2(texel % 768, texel / 768);
	a = texelFetch(uLibrary, at, 0);
	b = texelFetch(uLibrary, at + ivec2(1, 0), 0);
	int told = int(b.y) / 1024;
	b.y -= float(told * 1024);
	cornerTold = vec2(float(told % 128), float(told / 128)) / 127.0;
}
/** Of a ribbon of hair what its mark says; of skin what it was told. */
vec4 lockOf(float paint, int code) {
	if (paint < 1.0 || paint > 12.9) return vec4(cornerTold, 0.0, 0.0);
	if (paint < 2.0 && code % 2 == 1) {
		// A strip of measured hair: across it, along it, and which way it runs (measured/hair-grow.ts).
		int both = int(cornerTold.x * 127.0 + 0.5);
		float turn = float(both % 64) * 0.09817477;
		return vec4(float(both / 64), cornerTold.y, cos(turn), sin(turn));
	}
	return vec4(float((code / 2) % 2), float((code / 4) % 16) / 15.0, float((code / 64) % 64), float(code % 2));
}
vec3 unpackNormal(float packedNormal) {
	int n = int(packedNormal);
	vec2 f = vec2(float(n % 2048), float(n / 2048)) / 2047.0 * 2.0 - 1.0;
	vec3 v = vec3(f.x, 1.0 - abs(f.x) - abs(f.y), f.y);
	if (v.y < 0.0) v.xz = (1.0 - abs(v.zx)) * vec2(v.x < 0.0 ? -1.0 : 1.0, v.z < 0.0 ? -1.0 : 1.0);
	return normalize(v);
}
`,T=class extends i{list;attribute;range={start:0,count:0};used=0;lost=0;constructor(e,t){let i=new n,a=new Uint32Array(t*2),o=new r(a,2);o.setUsage(35048),i.setAttribute(`aWhat`,o),i.setDrawRange(0,96),i.instanceCount=0,super(i,e),this.list=a,this.attribute=o,this.frustumCulled=!1,this.matrixAutoUpdate=!1}begin(){this.used=0,this.lost=0}put(e,t){if((this.used+t.chunks)*2>this.list.length)this.lost+=t.chunks;else for(let n=0;n<t.chunks;n++)this.list[this.used*2]=e,this.list[this.used*2+1]=t.first+n,this.used++}end(){this.geometry.instanceCount=this.used,this.visible=this.used>0,this.used&&(this.range.start=0,this.range.count=this.used*2,this.attribute.updateRanges.length=0,this.attribute.updateRanges.push(this.range),this.attribute.needsUpdate=!0)}castOnly(e,t){return this.castShadow=!0,this.customDepthMaterial=e,this.onBeforeRender=()=>{this.geometry.instanceCount=0},this.onBeforeShadow=(e,n,r,i)=>{let a=i.right>t;this.geometry.instanceCount=a?0:this.used},this}},E=`
in uvec2 aWhat;
int cornerNow() { return int(aWhat.y) * 96 + gl_VertexID; }
`;export{C as a,S as c,w as i,h as l,T as n,b as o,x as r,y as s,E as t,g as u};