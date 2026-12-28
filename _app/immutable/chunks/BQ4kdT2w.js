import{H as e,I as t,On as n,at as r,rr as i}from"./Dy7uKZee.js";import{t as a}from"./DXlxdXGk.js";var o=(t={})=>new i(4,4,{type:e,minFilter:r,magFilter:r,depthBuffer:!1,...t}),s=n=>n.extensions.has(`EXT_color_buffer_float`)?t:e,c=new Set;function l(e,t,r={},i=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`){let a=new n({uniforms:t,defines:r,vertexShader:i,fragmentShader:`varying vec2 vUv;\n${e}`,depthTest:!1,depthWrite:!1,toneMapped:!1});return c.add(a),a}var u=new a,d=u._mesh;function f(e,t,n){e.setRenderTarget(n),u.material=t,u.render(e)}var p=`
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