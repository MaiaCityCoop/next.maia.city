import{En as e,F as t,V as n,rt as r,tr as i}from"./BK18iPPK.js";import{t as a}from"./Dq0JXqK_.js";var o=(e={})=>new i(4,4,{type:n,minFilter:r,magFilter:r,depthBuffer:!1,...e}),s=e=>e.extensions.has(`EXT_color_buffer_float`)?t:n,c=new Set;function l(t,n,r={},i=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`){let a=new e({uniforms:n,defines:r,vertexShader:i,fragmentShader:`varying vec2 vUv;\n${t}`,depthTest:!1,depthWrite:!1,toneMapped:!1});return c.add(a),a}var u=new a,d=u._mesh;function f(e,t,n){e.setRenderTarget(n),u.material=t,u.render(e)}var p=`
uniform vec2 uRange;
float metres(float depth) {
	return uRange.x * uRange.y / (uRange.y - depth * (uRange.y - uRange.x));
}
/** 0..1, each value once in every square of four by four pixels. */
float turned(vec2 at) {
	ivec2 p = ivec2(at) & 3;
	int bits = ((p.x ^ p.y) & 1) << 3 | (p.y & 1) << 2 | ((p.x ^ p.y) & 2) | (p.y & 2) >> 1;
	return (float(bits) + 0.5) / 16.0;
}
`;export{d as a,o as i,s as n,l as o,f as r,c as s,p as t};