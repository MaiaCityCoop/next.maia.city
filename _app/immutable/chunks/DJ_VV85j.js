var e=-12.05,t=[[905.2,-670,.6],[906.5,-684.3,.6],[903.4,-688,.45],[903.6,-705.9,.45],[904.6,-730,.45]],n=[[916.5,-666.3,2.7],[917.65,-679.5,2.7],[917.66,-679.6,.45],[918.3,-687.3,.45],[919.6,-724.8,.45],[919.5,-730,.45]],r={south:-670.5,north:-730},i={west:[894.8,-673.4],east:[920.4,-665],mouth:[905.2,916.5],crown:2,side:{from:901.6,to:904.4,crown:1.2},band:2.8,footway:3.4,top:4.4,ball:[900.7,-671.5,5.1]},a=e=>-670+(e-905.2)*.3274,o={wide:1.7,from:-679,to:-684.3,top:.6,beams:-670.6},s=[[901.6,-671.2,.45],[901.1,-677.5,.45],[902,-683,.45],[903.4,-688,.45]],c={from:[904.6,-672.6],to:[905.15,-676.4],top:1.7},l={top:2.7,step:1.3,thick:.45,fence:4.55,end:-679.5,back:[919.3,-682]},u=[[919.4,-688],[920,-694],[921,-712],[921.2,-728]],d=[[899.8,-684.6,`lime`,21,11,.42],[901.3,-688.7,`maple`,20,10,.36],[896.8,-695.9,`lime`,21,11,.45],[922.4,-678.5,`chestnut`,20,11,.5],[923.3,-687,`maple`,19,10,.34],[921.1,-695.8,`hornbeam`,14,6,.13],[920.4,-697.2,`hornbeam`,13,5.5,.11],[897.2,-677.8,`robinia`,18,10,.3],[900,-674.6,`spruce`,7,5.5,.14],[899,-676.9,`bush`,4,4,.05],[902,-692.4,`bush`,2.6,3,.04],[896.1,-704.8,`maple`,18,10.5,.36],[900.8,-708.5,`hornbeam`,15,8,.22],[898.8,-722.8,`lime`,21,11,.4],[901.6,-716.4,`maple`,16,9,.28],[925.8,-682.2,`hornbeam`,16,8,.24],[926.4,-690.2,`lime`,19,9,.3],[922.6,-691.6,`hornbeam`,11,6,.12],[924.4,-697.5,`maple`,17,9,.26],[922.3,-702.2,`maple`,18,10,.3],[921.8,-710.5,`maple`,17.3,10.7,.34],[924.1,-723.4,`robinia`,16,10.7,.3],[921.6,-718.2,`hornbeam`,13,7,.16],[930,-693,`lime`,17,9.4,.3],[933,-689.5,`maple`,18,9.4,.3],[929.8,-700.8,`hornbeam`,15,8,.2],[921.6,-688.9,`bush`,2.4,3,.04],[921.4,-692.7,`bush`,2,2.6,.04],[921.8,-699.4,`bush`,3,3.6,.05],[922,-705.9,`bush`,2.6,3.4,.05],[924.6,-684.6,`bush`,2.8,3.2,.05],[925.4,-693.9,`bush`,3,3.4,.05]],f=(e,t,n,r,i=!1)=>({at:[e,t],h:n,turn:r,sits:i}),p={west:[f(905.8,-683.9,.6,1.9),f(905.6,-683.1,.6,1.6),f(905.5,-682.3,.6,1.5),f(905.4,-681.1,.6,1.7),f(904.8,-680.4,.6,1.5)],east:[f(918.35,-681.4,.47,4.6),f(918.5,-682.9,.47,4.5),f(918.55,-683.7,.47,4.9),f(918.65,-684.5,.47,4.4),f(918.9,-685.7,.47,4.2),f(918.75,-686.3,.47,4.6),f(918.9,-687.3,.47,4.3)]},m=[...[901.4,902,902.6,904.2,905,906.6,907.3,908.8,910.2,911,912.9,914.4].map(e=>f(e,a(e)+.45,i.footway,(911-e)*.05)),...[-673.3,-673.9,-674.5,-675.3,-676].map(e=>f(904.95,e,c.top,.9,!0)),f(898.4,-680.6,1.06,1.5),f(898,-681.3,1.3,1.6),f(902.7,-688.8,.5,1.2,!0),f(902.9,-689.6,.5,1.1,!0),f(921.4,-677,2.7,4.5),f(921,-676.1,2.7,4.6),f(921.8,-681,1.45,4.6)],h={at:[911.4,-680.4],down:[.02,-.9998]},g=(e,t)=>{let[n,r]=[e-h.at[0],t-h.at[1]];return[n*h.down[0]+r*h.down[1],r*h.down[0]-n*h.down[1]]},_=(e,t)=>[h.at[0]+e*h.down[0]-t*h.down[1],h.at[1]+e*h.down[1]+t*h.down[0]],v=e=>e.slice(1).map(([t,n],r)=>{let[i,a]=e[r];return{from:a,long:a-n,slope:(t-i)/(a-n)}}),y={west:v(t),east:v(n)},b=(e,t,n)=>{let r=e[0][0];for(let e of t)r+=e.slope*Math.min(Math.max(e.from-n,0),e.long);return r},x=e=>b(t,y.west,e),S=e=>b(n,y.east,e),C=(e,t)=>t>r.north&&t<a(e)&&e>x(t)&&e<S(t);[...n,...[...t].reverse(),n[0]].map(([e,t])=>[e,t]);var{exp:w,sin:T,cos:E,min:D,max:O,abs:k}=Math,A=(e,t,n)=>D(O(e,t),n),j=(e,t,n)=>e+(t-e)*n,M=(e,t,n)=>{let r=A((n-e)/(t-e),0,1);return r*r*(3-2*r)},N=(e,t)=>w(-(e*e)/(t*t)),P=(e,t)=>2.2+.063*e-.0857*e*e+.09*T(1.1*t+.5*e)+.05*T(2.3*t+1.3*e);function F(e,t,n,r){let[i,a]=[e-h.at[0],t-h.at[1]],o=i*h.down[0]+a*h.down[1],s=a*h.down[0]-i*h.down[1],[c,l]=[O(e-x(t),0),O(S(t)-e,0)],u=o-P(s,n)/(1+O(o-4,0)/6),d=j(1.2,-1.35,O(M(2.4,4,s+.35*T(.37*n)+.2*T(.83*n+1)),.85*M(2.9,4.2,-s+.25*T(.53*n+2))))+.16*T(1.9*n+2.3*s),f=.96*M(d-.45,d+.55,u)*w(-O(u-4.5,0)/8.5),p=s+2.4-.55*(o+7);r.foam=A(O(f,O((.3+.1*T(.21*n))*N(p,1.1+.08*A(o+8,0,7))*M(-11,-8,o)*(1-M(-1.6,.2,o)),O(.45*w(-c/.35),.3*w(-l/.3))*M(-12,-7,o)))*(1-M(24,36,u)),0,1),r.glass=M(-5,-3,u)*(1-M(d-.7,d+.1,u)),r.speed=(u<0?2.6+1.3*M(-6,-1.5,u):1.5+2.4*w(-u/5))*(.55+.45*M(0,1.2,D(c,l)));let m=D(k(s-.67)/5.65,1),g=.52*(1+.05*T(1.7*n+.7*s)+.035*T(2.9*n-1.3*s))*(1-.45*m*m*m*m),_=.14*(1-M(-10,-1,o))-.0046*O(o,0);_+=g*N(u,u<0?1.2:1.45)-.34*N(u+2.5,1.35),_+=.4*N(u-3.1,1.5)*(1+.12*T(1.3*n+.9*s)),_+=.16*M(4.4,6.5,u)*w(-O(u-7.4,0)/8)*E((u-7.5)*1.428);let v=T(2.3*o-3.1*n+1.7*T(1.1*s+.7*n)),y=T(1.9*s+1.3*T(.8*o+1.1*n)),b=T(4.1*o-4.3*n+2*s)*T(3.7*s+2.9*n);return _+=.06*r.foam*(v*y+.5*b),r.h=_+.012*(1-r.foam)*T(2.7*s+.7*T(.5*o-1.2*n)),r}var I=(e,t)=>{let n=(e-h.at[0])*h.down[0]+(t-h.at[1])*h.down[1],r=O(D(e-x(t),S(t)-e),0);return j(-.72,-1.2,M(1,6,n))-.0046*O(n,0)+.2*w(-r/.8)},L=(t,n)=>e+I(t,n),R=()=>({level:0,depth:0,flowX:0,flowZ:0,up:[0,1,0],foam:0,glass:0}),z=R(),[B,V]=[{h:0,foam:0,glass:0,speed:0},{h:0,foam:0,glass:0,speed:0}],H=.12;function U(t,n,r,i=z){if(!C(t,n))return null;F(t,n,r,B),i.level=e+B.h,i.depth=O(B.h-I(t,n),.05),i.flowX=B.speed*h.down[0],i.flowZ=B.speed*h.down[1],i.foam=B.foam,i.glass=B.glass;let a=(B.h-F(t+H,n,r,V).h)/H,o=(B.h-F(t,n+H,r,V).h)/H,s=Math.sqrt(a*a+1+o*o);return i.up[0]=a/s,i.up[1]=1/s,i.up[2]=o/s,i}function W(t,n){let r=2.25+(n+680)*.0158,o=n>-688?b(s,G,n):x(n),c=t<911?o-t:t-S(n),u=t>911?M(-681,l.end,n):0,d=.45+(r-.45)*M(1.1,6.5,c),f=c<0?.45:j(d,O(r,2.7),u),p=M(-3.2,.2,n-a(t));return e+j(f,i.footway,p*(1-M(18,45,n-a(t))))}var G=v(s),K=e=>e.toFixed(5),q=(e,t)=>t.reduce((e,t)=>`${e} + (${K(t.slope)}) * clamp(${K(t.from)} - z, 0.0, ${K(t.long)})`,K(e[0][0])),J=`
vec2 eisbachWalls(float z) {
	return vec2(${q(t,y.west)}, ${q(n,y.east)});
}
float eisbachBump(float u, float wide) { return exp(-(u * u) / (wide * wide)); }
vec4 eisbachSurface(vec2 at) {
	vec2 p = vec2(at.x - (${K(h.at[0])}), at.y - (${K(h.at[1])}));
	float u = p.x * ${K(h.down[0])} - p.y * ${K(-h.down[1])};
	float v = p.y * ${K(h.down[0])} + p.x * ${K(-h.down[1])};
	vec2 w = eisbachWalls(at.y);
	float dw = max(at.x - w.x, 0.0), de = max(w.y - at.x, 0.0);
	float crest = 2.2 + 0.063 * v - 0.0857 * v * v + 0.09 * sin(1.1 * uTime + 0.5 * v) + 0.05 * sin(2.3 * uTime + 1.3 * v);
	float s = u - crest / (1.0 + max(u - 4.0, 0.0) / 6.0);
	float east = smoothstep(2.4, 4.0, v + 0.35 * sin(0.37 * uTime) + 0.2 * sin(0.83 * uTime + 1.0));
	float west = smoothstep(2.9, 4.2, -v + 0.25 * sin(0.53 * uTime + 2.0));
	float broken = max(east, 0.85 * west);
	float front = mix(1.2, -1.35, broken) + 0.16 * sin(1.9 * uTime + 2.3 * v);
	float white = 0.96 * smoothstep(front - 0.45, front + 0.55, s) * exp(-max(s - 4.5, 0.0) / 8.5);
	float band = (0.3 + 0.1 * sin(0.21 * uTime)) * eisbachBump(v + 2.4 - 0.55 * (u + 7.0), 1.1 + 0.08 * clamp(u + 8.0, 0.0, 7.0)) * smoothstep(-11.0, -8.0, u) * (1.0 - smoothstep(-1.6, 0.2, u));
	float rims = max(0.45 * exp(-dw / 0.35), 0.3 * exp(-de / 0.3)) * smoothstep(-12.0, -7.0, u);
	float foam = clamp(max(white, max(band, rims)) * (1.0 - smoothstep(24.0, 36.0, s)), 0.0, 1.0);
	float glass = smoothstep(-5.0, -3.0, s) * (1.0 - smoothstep(front - 0.7, front + 0.1, s));
	float run = s < 0.0 ? 2.6 + 1.3 * smoothstep(-6.0, -1.5, s) : 1.5 + 2.4 * exp(-s / 5.0);
	float speed = run * (0.55 + 0.45 * smoothstep(0.0, 1.2, min(dw, de)));
	float side = min(abs(v - 0.67) / 5.65, 1.0);
	float breath = 1.0 + 0.05 * sin(1.7 * uTime + 0.7 * v) + 0.035 * sin(2.9 * uTime - 1.3 * v);
	float rise = 0.52 * breath * (1.0 - 0.45 * side * side * side * side);
	float h = 0.14 * (1.0 - smoothstep(-10.0, -1.0, u)) - 0.0046 * max(u, 0.0);
	h += rise * eisbachBump(s, s < 0.0 ? 1.2 : 1.45) - 0.34 * eisbachBump(s + 2.5, 1.35);
	h += 0.4 * eisbachBump(s - 3.1, 1.5) * (1.0 + 0.12 * sin(1.3 * uTime + 0.9 * v));
	h += 0.16 * smoothstep(4.4, 6.5, s) * exp(-max(s - 7.4, 0.0) / 8.0) * cos((s - 7.5) * 1.428);
	float a = sin(2.3 * u - 3.1 * uTime + 1.7 * sin(1.1 * v + 0.7 * uTime));
	float b = sin(1.9 * v + 1.3 * sin(0.8 * u + 1.1 * uTime));
	float c = sin(4.1 * u - 4.3 * uTime + 2.0 * v) * sin(3.7 * v + 2.9 * uTime);
	h += 0.06 * foam * (a * b + 0.5 * c);
	h += 0.012 * (1.0 - foam) * sin(2.7 * v + 0.7 * sin(0.5 * u - 1.2 * uTime));
	return vec4(h, foam, glass, speed);
}
float eisbachBed(vec2 at) {
	float u = (at.x - (${K(h.at[0])})) * ${K(h.down[0])} - (at.y - (${K(h.at[1])})) * ${K(-h.down[1])};
	vec2 w = eisbachWalls(at.y);
	float near = max(min(at.x - w.x, w.y - at.x), 0.0);
	return mix(-0.72, -1.2, smoothstep(1.0, 6.0, u)) - 0.0046 * max(u, 0.0) + 0.2 * exp(-near / 0.8);
}
`;export{U as C,x as E,W as S,_ as T,a as _,s as a,R as b,r as c,l as d,m as f,L as g,e as h,u as i,J as l,t as m,o as n,c as o,h as p,n as r,p as s,i as t,d as u,P as v,g as w,C as x,S as y};