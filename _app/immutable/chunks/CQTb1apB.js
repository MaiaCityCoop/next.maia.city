import{$n as e,Qn as t,Zn as n,h as r,yt as i}from"./Dy7uKZee.js";import{t as a}from"./DF6cQgUo.js";import{a as o,c as s,o as c,t as l}from"./Dc2xN6ps.js";import{n as u}from"./Ck_E6Jty.js";import{g as d,h as f,r as p}from"./C3HGBbHb.js";import{r as m}from"./DUQPgfgV.js";import{C as h,S as g,_,c as ee,t as v}from"./DJ_VV85j.js";import{t as te}from"./CyISqbwL.js";import{r as ne}from"./B-BLEP_z.js";import{i as re}from"./D3IkgAPv.js";function y(e,t,n){let r=new e.constructor(n.length*t);return n.forEach((n,i)=>r.set(e.subarray(n*t,(n+1)*t),i*t)),r}function ie(e,t){let{at:n,trees:r,bushAt:i,bushes:a}=e,o=(e,n,r)=>Array.from({length:e.length/n},(e,t)=>t).filter(i=>!t(e[i*n+r]/100,e[i*n+r+1]/100)),s=o(n,3,1),c=o(i,2,0),l=s.filter(e=>e<r.length/3);return{...e,at:y(n,3,s),trees:y(r,3,l),bushAt:y(i,2,c),bushes:y(a,3,c)}}function ae(e,t){let{plots:n,plotAt:r}=e,[i,a]=[[],[]];for(let e=0,o=0;e<n.length;){let s=e+3+n[e+2],c=n.subarray(e+3,s).reduce((e,t)=>e+t,o);t(r[o*2]/100,r[o*2+1]/100)||(i.push(...n.subarray(e,s)),a.push(...r.subarray(o*2,c*2))),[e,o]=[s,c]}return{...e,plots:Uint16Array.from(i),plotAt:Int32Array.from(a)}}var b={west:880,east:938,north:ee.north+.6},oe=.3,se=e=>_(e)+oe,ce=(e,t,n)=>Math.min(Math.max(e,t),n),le=(e,t)=>e>b.west&&e<b.east&&t>b.north&&t<se(e),ue={uWaveThere:{value:0}};function de(e){return(t,n)=>{let r=ce(t,b.west,b.east),i=ce(n,b.north,se(r)),a=Math.hypot(t-r,n-i);if(a===0)return g(t,n);let o=e(t,n);if(a>=34)return o;let s=1-a/34;return o+(g(r,i)-e(r,i))*s*s*(3-2*s)}}var fe=e=>Math.abs(e(b.east-4,-700)-g(b.east-4,-700))<.02,pe=5,me=10;function he(e){return(t,n)=>{let r=e(t,n),i=se(t);if(!le(t,n)||i-n>pe)return r;let a=Math.min(t-b.west,b.east-t)/me;return r+(e(t,i)-r)*Math.min(a,1)}}var ge={west:900,east:922,south:-654},_e={holds:(e,t)=>le(e,t)||e>ge.west&&e<ge.east&&t<ge.south&&t>b.north,waterAt:(e,t,n,r)=>h(e,t,n,r)},x={from:9.3,to:26.3,deep:7.3},[ve,ye]=v.west,S=Math.atan2(v.east[1]-ye,v.east[0]-ve),be=.45,C=e=>e.toFixed(4),xe=`
uniform float uWaveThere;
bool atWave(vec2 at, float lap) {
	if (uWaveThere < 0.5) return false;
	vec2 b = at - vec2(${C(ve)}, ${C(ye)});
	b = vec2(b.x * ${C(Math.cos(S))} + b.y * ${C(Math.sin(S))}, b.y * ${C(Math.cos(S))} - b.x * ${C(Math.sin(S))});
	if (b.x > ${C(x.from)} && b.x < ${C(x.to)} && b.y > 0.0 && b.y < ${C(x.deep)}) return lap > 0.0;
	vec2 p = at + ${C(be)} * (sin(at.yx * 0.83 + 2.0) + 0.6 * sin(at.yx * 2.9 + at * 0.7) + 0.3 * sin(at.yx * 7.3 + at * 2.1));
	return p.x > ${C(b.west)} + lap && p.x < ${C(b.east)} - lap && p.y > ${C(b.north)} + lap
		&& at.y < ${C(_(0)+oe)} + at.x * ${C(_(1)-_(0))} - lap;
}
`,Se=e=>ie(e,le),w=[[640,705,1040],[540,738,1100],[500,758,1160],[440,788,1205],[400,812,1262],[340,850,1400],[300,878,1420],[240,925,1440],[200,948,1520],[140,972,1550],[100,998,1570],[40,1030,1585],[0,1062,1588],[-60,1138,1605],[-100,1184,1622],[-160,1238,1655],[-200,1283,1672],[-260,1324,1692],[-300,1345,1700],[-360,1370,1704],[-460,1403,1706],[-560,1437,1706],[-660,1450,1706],[-760,1468,1706],[-860,1480,1712],[-940,1495,1745],[-1e3,1505,1800],[-1080,1508,1872],[-1135,1512,1898],[-1200,1560,1905],[-1300,1632,1900],[-1340,1655,1830],[-1400,1690,1850],[-1500,1745,1912],[-1600,1800,1980],[-1700,1845,2031],[-1800,1888,2094],[-1900,1935,2156],[-2e3,1985,2245],[-2080,2025,2320],[-2200,2085,2375],[-2300,2128,2406],[-2400,2172,2455],[-2500,2255,2512],[-2560,2290,2556]],Ce=[[620,925,1045,1064],[500,958,1085,1112],[430,1e3,1116,1146],[370,1036,1134,1166],[290,1118,1174,1210],[230,1168,1215,1252],[150,1217,1268,1310],[100,1248,1300,1334],[40,1281,1345,1385],[0,1296,1400,1440],[-50,1311,1445,1490],[-130,1350,1512,1556],[-190,1388,1562,1606],[-260,1425,1586,1628],[-340,1457,1590,1632],[-450,1493,1562,1592],[-560,1524,1582,1622],[-650,1545,1594,1634],[-750,1562,1598,1640],[-850,1578,1612,1656],[-940,1593,1650,1696],[-1e3,1602,1690,1738],[-1100,1638,1768,1818],[-1180,1669,1826,1880],[-1260,1712,1880,1935]],we=[[1551,-194],[1577,-226]],T={at:[1599.7,-438.5],turn:1.883,upper:-8.5,lower:-14},Te=(e,t)=>{let[n,r]=[Math.cos(T.turn),Math.sin(T.turn)];return[T.at[0]+n*e-r*t,T.at[1]+r*e+n*t]},Ee=[{at:Te(0,44),half:[98,27],turn:T.turn,high:T.lower,soft:5},{at:Te(0,-1),half:[22,13.4],turn:T.turn,high:T.upper,soft:2.4}],De=[[1008.5,517],[1034,527.5],[1020.5,548],[1003.5,524.5]];function Oe(e,t,n){let r=-1/0;return e.forEach(([i,a],o)=>{let[s,c]=e[(o+1)%e.length],[l,u]=[s-i,c-a];r=Math.max(r,((t-i)*u-(n-a)*l)/Math.hypot(l,u))}),r}function ke(e,t){let[n,r]=[e-T.at[0],t-T.at[1]],[i,a]=[Math.cos(T.turn),Math.sin(T.turn)],[o,s]=[i*n+a*r,i*r-a*n];return Math.min(Math.max(Math.abs(o)-20,Math.abs(s-5)-17),Math.hypot(o,s-45.6)-10.4)}var Ae=(e,t)=>Math.min(Oe(De,e,t),ke(e,t));function je(e,t){let n=e.length-1;if(t>=e[0][0])return[...e[0]];if(t<=e[n][0])return[...e[n]];let r=1;for(;e[r][0]>t;)r++;let[i,a]=[e[r-1],e[r]],o=(i[0]-t)/(i[0]-a[0]);return i.map((e,t)=>e+(a[t]-e)*o)}var Me=w[0][0],Ne=w.at(-1)[0];function Pe(e,t,n=0){if(t>Me-n||t<Ne)return!1;let[,r,i]=je(w,t);return e>r+n&&e<i-n}var Fe=[`grass`,`wood`,`gravel`,`trail`,`sand`],Ie=[{name:`Praterinsel`,ring:[[948,330],[960,250],[1010,150],[1075,62],[1130,-5],[1200,-70],[1262,-125],[1290,-130],[1262,-20],[1230,40],[1195,105],[1130,190],[1060,290],[1e3,335]]}],Le=e=>e.toFixed(1),Re=(e,t)=>`${t}[${e.length}](${e.map(e=>`${t}(${e.map(Le).join(`, `)})`).join(`, `)})`,ze=Ie[0].ring,Be={uWalkThere:{value:0}},Ve=`
uniform float uWalkThere;
const vec3 walkHome[${w.length}] = ${Re(w,`vec3`)};
const vec2 walkIsle[${ze.length}] = ${Re(ze,`vec2`)};
bool onIsle(vec2 at) {
	bool hit = false;
	for (int i = 0, j = ${ze.length-1}; i < ${ze.length}; j = i++) {
		vec2 a = walkIsle[i], b = walkIsle[j];
		if ((a.y > at.y) != (b.y > at.y) && at.x < (b.x - a.x) * (at.y - a.y) / (b.y - a.y) + a.x) hit = !hit;
	}
	return hit;
}
bool atWalk(vec2 at) {
	if (at.x < 700.0 || at.y > ${Le(Me)} || at.y < ${Le(Ne)}) return false;
	for (int i = 1; i < ${w.length}; i++) {
		vec3 b = walkHome[i];
		if (b.x > at.y) continue;
		vec3 a = walkHome[i - 1];
		vec3 here = mix(a, b, (a.x - at.y) / (a.x - b.x));
		return at.x > here.y && at.x < here.z;
	}
	return false;
}
bool walkBrings(int kind, vec2 at) {
	if (uWalkThere < 0.5) return false;
	if (${Fe.map(e=>`kind == ${s(e)}`).join(` || `)}) return atWalk(at);
	return kind == ${s(`pavement`)} && onIsle(at);
}
`,He=90,Ue=1.5,We=(e,t,n)=>Math.min(Math.max(e,t),n),Ge=(e,t,n=0)=>e>p.minX+n&&e<p.maxX-n&&t>p.minZ+n&&t<p.maxZ-n;function Ke(e){return(t,n)=>{let[r,i]=[We(t,p.minX,p.maxX),We(n,p.minZ,p.maxZ)],a=Math.hypot(t-r,n-i);if(a===0)return d(t,n);let o=e(t,n);if(a>=He)return o;let s=1-a/He;return o+(d(r,i)-e(r,i))*s*s*(3-2*s)}}var qe={uLakeThere:{value:0}},Je=`
uniform float uLakeThere;
bool atLake(vec2 at) {
	return at.x > ${(p.minX+Ue).toFixed(1)} && at.x < ${(p.maxX-Ue).toFixed(1)}
		&& at.y > ${(p.minZ+Ue).toFixed(1)} && at.y < ${(p.maxZ-Ue).toFixed(1)};
}
`,Ye=()=>f.filter(({x:e,z:t})=>Ge(e,t)),Xe=e=>ie(e,Ge),Ze=e=>(t,n,r)=>Ge(t,n)?e(t,n,r):u(r),E=[-76.7,2936.13],D=.30288,Qe=12.4,[$e,et]=[Math.cos(D),Math.sin(D)],tt=(e,t)=>[E[0]+e*$e-t*et,E[1]+e*et+t*$e],nt=(e,t)=>{let[n,r]=[e-E[0],t-E[1]];return[n*$e+r*et,r*$e-n*et]},rt=e=>[Math.sin(e),-Math.cos(e)],it={long:105,wide:68,line:.12,circle:9.15,corner:1,box:{deep:16.5,wide:40.32},small:{deep:5.5,wide:18.32},spot:11,goal:{wide:7.32,high:2.44,post:.12,deep:2,flare:.8},flag:1.5,grass:{minX:-67.4,maxX:59.9,minZ:-40.3,maxZ:41},stripe:5.25},at={rim:[[-46,-76],[-72,-70],[-86,-58],[-94,-42],[-98,-20],[-99,8],[-98,34],[-103,58],[-106,84]],fall:.28,foot:-15},O=[...at.rim.slice(0,7),[-100,66.2],[74.6,66.2],[86,72],[91,30],[91,-52],[82,-56],[72.4,-61.5],[64.6,-67.4],[-44,-67.4]];function ot(e,t){let[n,r]=[1/0,!1];for(let i=0,a=O.length-1;i<O.length;a=i++){let[o,s]=[O[i],O[a]],[c,l]=[s[0]-o[0],s[1]-o[1]],[u,d]=[e-o[0],t-o[1]];o[1]>t!=s[1]>t&&u<c*d/l&&(r=!r);let f=Math.min(Math.max((u*c+d*l)/(c*c+l*l),0),1);n=Math.min(n,Math.hypot(u-c*f,d-l*f))}return r?0:n}var st={uStadiumThere:{value:0}},k=e=>e.toFixed(4),[ct,lt]=[k(Math.cos(D)),k(Math.sin(D))],ut=O.length,dt=`
uniform float uStadiumThere;
const vec2 STADIUM_RIM[${ut}] = vec2[${ut}](${O.map(([e,t])=>`vec2(${k(e)}, ${k(t)})`).join(`, `)});
bool atStadium(vec2 city) {
	vec2 off = city - vec2(${k(E[0])}, ${k(E[1])});
	if (uStadiumThere < 0.5 || dot(off, off) > 19600.0) return false;
	vec2 at = vec2(off.x * ${ct} + off.y * ${lt}, off.y * ${ct} - off.x * ${lt});
	bool inner = false;
	for (int i = 0, j = ${ut-1}; i < ${ut}; j = i++) {
		vec2 a = STADIUM_RIM[i];
		vec2 b = STADIUM_RIM[j];
		if ((a.y > at.y) != (b.y > at.y) && at.x < (b.x - a.x) * (at.y - a.y) / (b.y - a.y) + a.x)
			inner = !inner;
	}
	return inner;
}
`,ft={tHoleIndex:{value:null},tHoleBed:{value:null},uHoleFrame:{value:new e},uHoleAtlas:{value:new n(1,1)},uHoles:{value:0},...ue},A=e=>e.toFixed(1),pt=`
${xe}
uniform highp sampler2D tHoleIndex;
uniform sampler2D tHoleBed;
uniform vec4 uHoleFrame;
uniform vec2 uHoleAtlas;
uniform float uHoles;
/** Whether the water's own mesh covers a place, with its gravel and its banks. */
bool inWater(vec2 at) {
	if (atWave(at, 0.3)) return true;
	if (uHoles < 0.5) return false;
	vec2 from = at - uHoleFrame.xy, cell = floor(from / ${A(32)});
	if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uHoleFrame.z || cell.y >= uHoleFrame.w) return false;
	float slot = texelFetch(tHoleIndex, ivec2(cell), 0).x;
	if (slot < -0.5) return false;
	vec2 tile = vec2(mod(slot, ${A(60)}), floor(slot / ${A(60)})) * ${A(te)} + 1.0;
	return textureLod(tHoleBed, (tile + from - cell * ${A(32)}) / uHoleAtlas, 0.0).z > 0.0;
}
`,j=[-2004.5,771],M=.1273,[N,P]=[Math.cos(M),Math.sin(M)],mt=(e,t)=>[j[0]+e*N-t*P,j[1]+e*P+t*N],F=(e,t)=>{let[n,r]=[e-j[0],t-j[1]];return[n*N+r*P,-n*P+r*N]},I={a:83.2,b:-101.8,wide:224,long:461,lean:-17.3,bow:-83.3,round:2.5};function ht(e,t){let n=(t-I.b)/I.long,r=(e-I.a-I.lean*n-I.bow*n*n)/I.wide;return(Math.abs(r)**I.round+Math.abs(n)**I.round)**(1/I.round)}function L(e,t){let n=ht(e,t);return(n-1)*(Math.hypot(e-I.a,t-I.b)/Math.max(n,.05))}var gt={a:-197.7,b:0,foot:8.92,tall:18.52},_t={a:-209,wide:66,deep:32,base:4.9,column:{n:48,tall:6.95,thick:1.25},eaves:14.2,top:16.7},R={west:-240,east:-180,half:44},z={west:-240,east:-138,north:-132,south:128},B={from:-180,to:-150,half:3.9},vt=[[-181,17,12.5,9.5],[-184,24.5,11.5,9],[-179,-14,13,10.5],[-180,-31,12.5,10],[-186,8.6,3.2,4.4],[-186,-8.4,3.3,3.9]],yt=[{name:`central`,from:[0,-520],to:[0,232],wide:25},{name:`cross`,from:[-149,0],to:[292,0],wide:21},{name:`show`,from:[151,-420],to:[151,232],wide:20},{name:`north`,from:[-60,-520],to:[120,-520],wide:12},{name:`first`,from:[-124,-425],to:[246,-425],wide:8},{name:`second`,from:[-124,-323],to:[262,-323],wide:8},{name:`third`,from:[-124,-221],to:[270,-221],wide:8},{name:`fourth`,from:[-124,-119],to:[270,-119],wide:8},{name:`fifth`,from:[-124,116.5],to:[215,116.5],wide:8},{name:`south`,from:[-124,226],to:[180,226],wide:12},{name:`west`,from:[-119,-430],to:[-124,232],wide:9},{name:`back`,from:[122,-430],to:[122,232],wide:7},{name:`east`,from:[268,-330],to:[254,120],wide:7}];function bt({from:e,to:t},n,r){let[i,a]=[t[0]-e[0],t[1]-e[1]],o=((n-e[0])*i+(r-e[1])*a)/(i*i+a*a),s=Math.min(Math.max(o,0),1);return Math.hypot(n-e[0]-i*s,r-e[1]-a*s)}var xt=21.5,V=(...[e,t,n,r,i,a,o,s,c,l])=>({name:e,side:t,b:n,wide:r,deep:i,ridge:a,front:o,wall:s,trim:c,cloth:l,eaves:5.4}),St=[V(`Zum Goldenen Hirschen`,1,-68,58,84,13.4,`sun`,0xe9dcc0,3103290,[0xe6dac2,0xe6dac2]),V(`Isarflößer`,1,-170,56,84,12.8,`chalet`,9725500,0xd8c9a4,[0xe2d6bf,0xe2d6bf]),V(`Kronenwirt`,1,-272,58,80,13.6,`crown`,0xf0e6cf,0xa5322b,[0xe9ddc6,0xe9ddc6]),V(`Zur Lindenalm`,1,-374,52,76,12.4,`house`,0xd8b25c,3891010,[8361604,8361604]),V(`Sieben Raben`,-1,-68,58,80,13.4,`castle`,0xd9d2c0,2574963,[0xdfd6c3,0xdfd6c3]),V(`Rautenburg`,-1,-170,60,80,13.8,`towers`,0xe7e3d6,3108776,[0xeadfca,0xeadfca]),V(`Himmelsleiter`,-1,-272,56,78,13,`sun`,0x9fc2dc,0xf0ead8,[0xe4dbc8,0xe4dbc8]),V(`Löwengrube`,-1,-374,54,72,12.6,`house`,0xc9a24e,5910306,[0xddd0b8,0xddd0b8]),V(`Mühlrad`,1,64,54,82,12.8,`chalet`,0x9c6b40,0xe6dcc0,[0xe7dcc4,0xe7dcc4]),V(`Fischerkönig`,1,168,50,80,12.4,`house`,0xb9d0c2,2973286,[0xe3dac8,0xe3dac8]),V(`Zwei Türme`,-1,64,58,78,13.6,`towers`,0xefe3c6,8006178,[0xe8dbc0,0xe8dbc0]),V(`Alte Post`,-1,168,50,76,12.2,`castle`,0xe2c678,4930090,[7637880,7637880])];function Ct(e,t,n,r=0){let i=t*e.side-xt;return i>-r&&i<e.deep+r&&Math.abs(n-e.b)<e.wide/2+r}var wt=[{name:`wheel`,a:190,b:134,half:[16,26]},{name:`slide`,a:177,b:58,half:[9,9]},{name:`coaster`,a:202,b:-64,half:[31,45]},{name:`drop`,a:177,b:-140,half:[9,9]},{name:`chains`,a:182,b:-176,half:[14,14]},{name:`boats`,a:182,b:-248,half:[15,9]},{name:`cars`,a:182,b:-286,half:[15,21]},{name:`mouse`,a:191,b:-376,half:[22,34]},{name:`disc`,a:178,b:-204.5,half:[10,10]},{name:`crinoline`,a:178,b:29,half:[10,10]},{name:`ghosts`,a:177,b:88,half:[9,15]}],Tt={tall:50,r:23,cabins:40,turn:.72},Et={b:-497,wide:27,tall:11},H=(e,t,n,r,i)=>{let a=[],o=n;for(let n=0;o<r-4;n++){let s=Math.abs(Math.sin((i*91+n*17.3)*12.9898)*43758.5453)%1,c=s<.35?6:s<.75?8:10;if(o+c>r)break;a.push({a:e,b:o+c/2,turn:t,long:c,kind:(i*5+n*3)%9,seed:i*64+n}),o+=c+(n%3==2?2.6:.7)}return a},Dt=(e,t,n,r,i)=>H(e,t,n,r,i).map(e=>({...e,a:e.b,b:e.a}));function Ot({a:e,b:t,long:n,turn:r}){if(Math.abs(Math.sin(r))>.7)return!0;for(let e of yt)if(Math.abs(e.from[1]-e.to[1])<1&&Math.abs(e.from[1]-t)<e.wide/2+n/2-.4)return!1;return e<160||wt.every(e=>Math.abs(e.b-t)>e.half[1]+n/2+1)}function kt(e){let t=St.filter(t=>t.side===e).sort((e,t)=>e.b-t.b);return t.slice(1).map((e,n)=>{let r=t[n];return[r.b+r.wide/2+1.5,e.b-e.wide/2-1.5]})}var U=Math.PI,At=[...[1,-1].flatMap(e=>kt(e).flatMap(([t,n],r)=>H(e*14.2,e>0?U:0,t,n,(e>0?10:30)+r))),...H(14.2,U,-484,-404,50),...H(-14.2,0,-484,-404,51),...H(139.5,0,-414,224,60),...H(163,U,-414,224,61),...H(14.2,U,196,220,62),...H(-14.2,0,196,220,63),...[1,-1].flatMap(e=>[...Dt(e*13.4,-e*U/2,25,116,70+e),...Dt(e*13.4,-e*U/2,-110,-25,73+e)])].filter(Ot),jt=[...Array.from({length:27},(e,t)=>-486+t*26).flatMap(e=>Math.abs(e)<11?[]:[[12.9,e],[-12.9,e]]),...[-136,-112,-88,-64,-40,40,64,88,112].flatMap(e=>[[e,11.4],[e,-11.4]])],W={field:-7,terrace:2.2},Mt=31,Nt=e=>{let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)},Pt={made:!1};function Ft(e){return Pt.made=!0,(t,n)=>{let r=e(t,n);if(t<-2330||t>-1560||n<60||n>1260)return r;let[i,a]=F(t,n),o=L(i,a);if(o>=Mt&&i>-120)return r;let s=W.field+(r-W.field)*Nt(o/Mt);if(i>-120||Math.abs(a)>R.half+30)return s;let c=Math.max(Math.abs(a)-R.half,0)/24,l=Math.max(i-R.east,0)/(Lt-R.east),u=Math.max(R.west-i,0)/14,d=Nt(1-Math.hypot(c,Math.max(l,u))),f=s+(W.terrace-s)*d,p=1-Nt(c);return p>0&&i>R.east?f+(It(i)-f)*p:f}}function It(e){let t=Math.min(Math.max((e-B.from)/(B.to-B.from),0),1);return W.terrace+(W.field-W.terrace)*t}var Lt=-146,Rt={uWiesnThere:{value:0}},zt=(e,t,n=0)=>e>z.west+n&&e<z.east-n&&t>z.north+n&&t<z.south-n;function Bt(e,t,n=0){if(e<-2330||e>-1560||t<60||t>1260)return!1;let[r,i]=F(e,t);return zt(r,i,n)||L(r,i)<-n}var G=e=>e.toFixed(4),Vt=`
uniform float uWiesnThere;
vec2 wiesnAt(vec2 city) {
	vec2 d = city - vec2(${G(j[0])}, ${G(j[1])});
	return vec2(d.x * ${G(Math.cos(M))} + d.y * ${G(Math.sin(M))}, d.y * ${G(Math.cos(M))} - d.x * ${G(Math.sin(M))});
}
float offWiesn(vec2 at) {
	float v = (at.y - ${G(I.b)}) / ${G(I.long)};
	float u = (at.x - ${G(I.a)} - ${G(I.lean)} * v - ${G(I.bow)} * v * v) / ${G(I.wide)};
	float o = pow(pow(abs(u), ${G(I.round)}) + pow(abs(v), ${G(I.round)}), ${G(1/I.round)});
	return (o - 1.0) * length(at - vec2(${G(I.a)}, ${G(I.b)})) / max(o, 0.05);
}
bool onWiesnHill(vec2 at, float lap) {
	return at.x > ${G(z.west)} + lap && at.x < ${G(z.east)} - lap
		&& at.y > ${G(z.north)} + lap && at.y < ${G(z.south)} - lap;
}
bool atWiesn(vec2 city, float lap) {
	if (uWiesnThere < 0.5 || city.x < -2330.0 || city.x > -1560.0 || city.y < 60.0 || city.y > 1260.0) return false;
	vec2 at = wiesnAt(city);
	return offWiesn(at) < -lap || onWiesnHill(at, lap);
}
`;function Ht(e,t){if(!Bt(e,t))return!0;let[n,r]=F(e,t);return L(n,r)>1&&Math.abs(r)>44}function Ut(e){let t=ie(e,(e,t)=>!Ht(e,t)),{bushAt:n,bushes:r}=t,i=(e,t)=>{let n=new e.constructor(e.length+t.length);return n.set(e),n.set(t,e.length),n},a=vt.filter(([,,e])=>e<5),o=a.flatMap(([e,t])=>mt(e,t).map(e=>Math.round(e*100))),s=a.flatMap(([,,e,t])=>[ne.indexOf(`bush`),e*10,t*10]);return{...t,bushAt:i(n,o),bushes:i(r,s)}}function Wt(e){let[t,n]=[e.map(e=>e[0]),e.map(e=>e[1])];return[(Math.min(...t)+Math.max(...t))/2,(Math.min(...n)+Math.max(...n))/2]}function Gt(e){return new Set(e.filter(({ring:e})=>Bt(...Wt(e),1)).map(e=>e.i))}function*Kt(e,t){for(;e()&&!t.next().done;)yield}function*qt(e){return yield,e}function Jt(e){for(;;){let{done:t,value:n}=e.next();if(t)return n}}var Yt=class{clock;jobs=[];constructor(e=()=>performance.now()){this.clock=e}add(e,t=0){return new Promise((n,r)=>{let i=this.jobs.findIndex(e=>e.rank>t);this.jobs.splice(i<0?this.jobs.length:i,0,{work:e,rank:t,done:n,failed:r})})}work(e){let t=this.clock()+e;for(;this.jobs.length&&(this.piece(this.jobs[0]),!(this.clock()>=t)););return this.jobs.length>0}finish(){for(;this.jobs.length;)this.piece(this.jobs[0])}piece(e){let t=!0;try{t=!!e.work.next().done,t&&e.done()}catch(t){e.failed(t)}t&&this.jobs.splice(this.jobs.indexOf(e),1)}},K=1024,q=K*K,J=1023;function Y(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Xt=[],Zt=0;function Qt(e=0){return Xt[Zt]??=new Float32Array(q),Xt[Zt++].fill(e)}var X=(e,t)=>({light:Qt(e),high:Qt(),steep:t});function Z(e,t,n){let r=Qt(),[i,a,o]=[e,1,0],s=Y(n);for(let e=0;e<t;e++,i*=2,a*=.5){let e=Float32Array.from({length:i*i},s);o+=a;let t=i/K;for(let n=0;n<K;n++){let o=n*t,s=Math.floor(o),c=(o-s)**2*(3-2*(o-s)),[l,u]=[s*i,(s+1)%i*i];for(let o=0;o<K;o++){let s=o*t,d=Math.floor(s),f=(s-d)*(s-d)*(3-2*(s-d)),p=d+1===i?0:d+1,m=e[l+d]*(1-f)+e[l+p]*f,h=e[u+d]*(1-f)+e[u+p]*f;r[n*K+o]+=(m*(1-c)+h*c)*a}}}for(let e=0;e<q;e++)r[e]/=o;return r}function $t(e,t,n,r,i,a){let o=Math.ceil(r);for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++){let o=(c*c+s*s)/(r*r);if(o>=1)continue;let l=(n+s&J)<<10|t+c&J,u=a*Math.sqrt(1-o);u<=e.high[l]||(e.high[l]=u,e.light[l]=i*(.82+.18*(1-o)))}}function en(e,t,n,r,i,a,o){let[s,c]=[Math.cos(r),Math.sin(r)];for(let r=0;r<i;r++){let l=r/i,u=Math.sin(l*2.2)*i*.12,d=Math.round(t+s*r-c*u),f=Math.round(n+c*r+s*u),p=o*(.35+.65*Math.sin(l*2.4));for(let t of l<.7?[0,1]:[0]){let n=(f+(Math.abs(s)>.7?t:0)&J)<<10|d+(Math.abs(s)>.7?0:t)&J;p<=e.high[n]||(e.high[n]=p,e.light[n]=a*(.62+.5*l)*(t?.86:1))}}}function tn(){let e=X(.36,2.2),t=Y(11);for(let n=0;n<95e3;n++){let n=t(),r=n<.05?.78:n<.14?.3:.42+t()*.2;$t(e,t()*K,t()*K,1.1+t()**2*2.6,r,.5+t()*.5)}return e}var nn={tile:3,arc:1.5,row:.1,stone:.098,radius:1.06};function rn(){let e=X(.24,5),{tile:t,arc:n,row:r,stone:i,radius:a}=nn,o=Math.round(t/r),s=t/K,c=Float32Array.from({length:4096},Y(5));for(let l=0;l<K;l++)for(let u=0;u<K;u++){let d=u*s,f=Math.floor(d/n),p=d-(f+.5)*n,m=Math.sqrt(a*a-p*p),h=(l*s+m+t)/r,g=(Math.floor(h)%o+o)%o,_=a*Math.asin(p/a)/i+g%2*.5+40,ee=Math.floor(_),v=g*53+ee*7+f*1301&4093,te=m/a;an(e,l*K+u,_-ee,h-Math.floor(h),i,r*te,v,c)}return e}function an(e,t,n,r,i,a,o,s){let c=.004+s[o]*.003,l=Math.abs(n-.5+(s[o+1]-.5)*.06)*i-i/2+c,u=Math.abs(r-.5+(s[o+2]-.5)*.06)*a-a/2+c,d=Math.min(i,a)*.2,f=Math.hypot(Math.max(l+d,0),Math.max(u+d,0))-d,p=Math.max(-(f+Math.min(Math.max(l,u)+d,0)),0);if(f>0&&p<=0)return;let m=Math.min(p/(d*1.4),1),h=(n-.5)*(s[o+1]-.5)*.3+(r-.5)*(s[o+2]-.5)*.3;e.high[t]=.25+.6*Math.sqrt(m)*(.8+s[o]*.2)+h,e.light[t]=(.36+s[o]*.3)*(.7+.3*m)}function on(){let e=X(.24,4),t=Float32Array.from({length:4096},Y(6)),n=.16,r=2.4/K;for(let i=0;i<K;i++)for(let a=0;a<K;a++){let o=i*r/n,s=Math.floor(o),c=a*r/n+t[s]*.9,l=s*31+Math.floor(c)%15*7+64&4093;an(e,i*K+a,c-Math.floor(c),o-s,n,n,l,t)}return e}function sn(){let e=X(.5,.8),t=Y(21),n=Z(24,4,22);for(let r=0;r<q;r++){let i=t();e.light[r]=.42+n[r]*.16+(i-.5)*.12,e.high[r]=n[r]*.5+i*.12}for(let n=0;n<6e4;n++){let[n,r,i]=[t()*K,t()*K,t()<.45],a=(r&J)<<10|n&J;for(let n of[0,1,K,1025])e.light[(a+n)%q]=i?.24+t()*.1:.62+t()*.12}return e}function cn(){let e=X(.4,3),t=Y(31),n=Z(256,2,32);for(let t=0;t<q;t++)e.light[t]=.36+n[t]*.2;for(let n=0;n<26e3;n++)$t(e,t()*K,t()*K,1.6+t()**3*7,.36+t()*.32,.3+t()*.7);return e}function ln(){let e=X(.2,2.6),t=Y(41),n=Z(20,3,42);for(let r=0;r<12e4;r++){let[r,i]=[t()*K,t()*K],a=n[(i&J)<<10|r&J],o=(.34+t()*.34)*(.75+a*.5);en(e,r,i,t()*Math.PI*2,9+t()*20,o,.35+t()*.65*a)}return e}function un(){let e=X(.32,2.4),t=Y(51),n=Z(64,3,52);for(let t=0;t<q;t++)e.light[t]=.25+n[t]*.25;for(let n=0;n<9e3;n++)$t(e,t()*K,t()*K,5+t()*9,.3+t()*.45,.2+t()*.4);for(let n=0;n<3e3;n++)en(e,t()*K,t()*K,t()*6.3,20+t()*50,.42,.8);return e}function dn({light:e,high:t,steep:n},r){let i=.5/(e.reduce((e,t)=>e+t,0)/q);for(let a=0;a<K;a++){let[o,s]=[(a-1&J)<<10,(a+1&J)<<10];for(let c=0;c<K;c++){let l=a<<10|c,u=t[a<<10|c-1&J]-t[a<<10|c+1&J],d=t[o|c]-t[s|c],f=1/Math.sqrt(1+(u*u+d*d)*n*n);r[l*4]=127.5+127.5*u*n*f,r[l*4+1]=127.5+127.5*d*n*f,r[l*4+2]=Math.min(Math.max(e[l]*i,0),1)*255,r[l*4+3]=Math.min(Math.max(t[l],0),1)*255}}}function fn(e){let t=Z(14,5,61),n=Z(5,5,62),r=Z(9,3,63),i=Y(64),a=Qt();for(let e=0;e<34;e++){let[e,t,n]=[i()*K,i()*K,i()*6.3],r=i()<.4;for(let o=0,s=120+i()*380;o<s;o++){n+=(i()-.5)*(r?.12:.55),e+=Math.cos(n),t+=Math.sin(n);let o=(t&J)<<10|e&J;a[o]=1,a[(o+1)%q]=Math.max(a[(o+1)%q],.7)}}for(let i=0;i<q;i++)e[i*4]=a[i]*255,e[i*4+1]=t[i]*255,e[i*4+2]=n[i]*255,e[i*4+3]=r[i]*255}function*pn(e=K){let t=e*e*4,n=new Uint8Array(t*c.length),r=e<1024?new Uint8Array(q*4):void 0,i={asphalt:tn,setts:rn,granite:sn,gravel:cn,grass:ln,litter:un,blocks:on};for(let[a,o]of c.entries()){let s=r??n.subarray(a*t,(a+1)*t);Zt=0,o===`wear`?fn(s):dn(i[o](),s),r&&n.set(re(r,K,K,Math.log2(K/e)),a*t),a<c.length-1&&(yield)}return Xt=[],n}var mn=(e=K)=>Jt(pn(e)),Q={courses:[.42,.4,.4],long:.58,band:4,channel:3.5,pavement:[.4,.6]},hn={square:`vec3(${Q.courses.join(`, `)}), ${Q.long}`,pavement:`vec3(${Q.pavement[0]}), ${Q.pavement[1]}`},$=(...e)=>`(${e.map(e=>`kind == ${s(e)}`).join(` || `)})`,gn=(l.size*l.step).toFixed(1),_n=`
varying vec4 vPaved;
varying vec4 vTone;
varying vec3 vPicture;
uniform highp sampler2DArray uPaving;
uniform sampler2D uField;

#define IS_TAR ${$(`road`,`trambed`,`paint`,`redlane`,`cycle`,`symbol`,`yard`,`trail`)}
#define IS_PAINT ${$(`paint`,`symbol`)}
#define IS_DRIVEN ${$(`road`,`lane`,`trambed`,`paint`,`redlane`,`gutter`,`steel`,`groove`)}
#define IS_SLAB ${$(`slabs`)}
#define IS_PLATE ${$(`pavement`,`walk`,`plates`,`platform`,`trackpad`)}
#define IS_STONE ${$(`kerb`,`rim`)}
#define IS_RIBBED ${$(`tactile`)}
#define IS_SETT ${$(`setts`,`lane`,`gutter`,`bank`)}
#define IS_STEEL ${$(`steel`,`steelflush`)}
#define IS_GROOVE ${$(`groove`,`grooveflush`)}
#define IS_GREEN ${$(`grass`,`tramgrass`)}
#define IS_LOOSE ${$(`gravel`,`sand`,`wood`,`rail`)}
#define IS_WATER ${$(`river`,`pond`,`basin`,`pool`,`foam`)}
#define IS_RIVER ${$(`river`,`foam`)}
#define IS_FOAM ${$(`foam`)}
#define IS_BASIN ${$(`basin`,`pool`)}
#define WEAR ${c.indexOf(`wear`)}.0

float grain(vec2 p) {
	vec3 q = fract(vec3(p.xyx) * 0.1031);
	q += dot(q, q.yzx + 33.33);
	return fract((q.x + q.y) * q.z);
}
float swell(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(grain(i), grain(i + vec2(1, 0)), f.x),
		mix(grain(i + vec2(0, 1)), grain(i + vec2(1, 1)), f.x), f.y);
}
/** Noise with its slope: the height in x, the slope in yz. */
vec3 wave(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
	float a = grain(i), b = grain(i + vec2(1, 0)), c = grain(i + vec2(0, 1)), d = grain(i + vec2(1, 1));
	return vec3(a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y,
		du * (vec2(b, c) - a + (a - b - c + d) * u.yx));
}
/** How much of a pixel a joint covers: \`off\` from its middle, \`wide\`, in a pixel \`px\` across. */
float joint(float off, float wide, float px) {
	return clamp((wide * 0.5 - abs(off)) / max(px, 1e-4) + 0.5, 0.0, 1.0) * min(1.0, wide / max(px, 1e-4));
}
struct Slab { float joint; float own; float row; vec2 lean; };
/** Slabs in courses of three widths, each slab with its own length; uv in metres. */
Slab slabs(vec2 uv, vec2 px, vec3 courses, float size, float gap) {
	float all = courses.x + courses.y + courses.z;
	float turns = floor(uv.y / all);
	float v = uv.y - turns * all;
	float row = turns * 3.0, tall = courses.x;
	if (v > courses.x + courses.y) { v -= courses.x + courses.y; row += 2.0; tall = courses.z; }
	else if (v > courses.x) { v -= courses.x; row += 1.0; tall = courses.y; }
	float u = uv.x / size + grain(vec2(row, 7.0)) * 5.0;
	float col = floor(u);
	// The joint between two slabs moves a little, so no two are the same length.
	float at = 0.18 * (grain(vec2(col, row)) - 0.5);
	float next = 1.0 + 0.18 * (grain(vec2(col + 1.0, row)) - 0.5);
	u -= col;
	if (u < at) { next = at; col -= 1.0; at = -1.0; } else if (u > next) { at = next; col += 1.0; next = 2.0; }
	float du = min(u - at, next - u) * size;
	float dv = min(v, tall - v);
	Slab s;
	s.own = grain(vec2(col * 1.7, row * 3.1));
	s.row = row;
	float calm = smoothstep(0.7, 0.2, max(px.x / size, px.y / tall));
	s.joint = mix(gap / size + gap / tall, max(joint(du, gap, px.x), joint(dv, gap, px.y)), calm);
	s.own = mix(0.5, s.own, calm);
	s.lean = (vec2(s.own, fract(s.own * 17.3)) - 0.5) * calm;
	return s;
}
/** Rings where drops fall into water: the slope they give it. */
vec2 rings(vec2 at) {
	vec2 slope = vec2(0);
	for (int i = 0; i < 2; i++) {
		vec2 p = at * (i == 0 ? 3.1 : 4.7) + float(i) * 11.3;
		vec2 id = floor(p);
		float beat = uTime * (1.3 + 0.7 * grain(id + 3.0)) + grain(id) * 7.0;
		float age = fract(beat);
		vec2 drop = 0.25 + 0.5 * vec2(grain(id + floor(beat)), grain(id.yx + floor(beat) + 5.0));
		vec2 to = fract(p) - drop;
		float d = length(to), front = d - age * 0.5;
		slope += to / max(d, 0.01) * sin(front * 48.0) * exp(-abs(front) * 20.0) * (1.0 - age);
	}
	return slope;
}
/** One picture of the array; \`mixed\` breaks up its repeat with a second, turned copy. */
vec4 picture(vec2 uv, float layer, bool mixed) {
	vec2 dx = dFdx(uv), dy = dFdy(uv);
	vec4 a = texture(uPaving, vec3(uv, layer));
	if (!mixed) return a;
	mat2 turn = mat2(0.62, 0.785, -0.785, 0.62) * 0.83;
	vec4 b = textureGrad(uPaving, vec3(turn * uv + 0.37, layer), turn * dx, turn * dy);
	b.rg = (mat2(0.62, -0.785, 0.785, 0.62) * (b.rg - 0.5)) + 0.5;
	return mix(a, b, smoothstep(0.35, 0.65, swell(uv * 1.9)));
}
vec4 wearAt(vec2 at) { return texture(uPaving, vec3(at / ${28 .toFixed(1)}, WEAR)); }
vec4 fieldAt(vec2 at) {
	return texture2D(uField, (at - vec2(${a.minX.toFixed(1)}, ${a.minZ.toFixed(1)})) / ${gn});
}
/** Where on its lane a point lies: 0 is the lane's middle, 0.5 the line between two lanes. */
float laneAt(float told, float px) {
	float lane = (told * 255.0 - 128.0) / 30.0;
	// Where the lanes of two streets meet, the map runs through many lanes within a few metres.
	// No wheel ever drove there: that is a line between lanes, not a fan of ruts.
	float hurry = length(vec2(dFdx(lane), dFdy(lane))) / max(px, 0.001);
	return mix(abs(fract(lane + 0.5) - 0.5), 0.5, smoothstep(0.42, 0.62, hurry));
}
`,vn=Q.channel.toFixed(2),yn=`
struct Ground { vec3 colour; float rough; float metal; vec2 slope; float wet; float pool; float snow; };

/** Tar: wheels polish two ruts in each lane, oil drips between them, old cuts are patched. */
void tar(inout Ground g, int kind, vec2 at, vec2 uv, vec4 worn, float lane, float px, float high) {
	bool road = IS_DRIVEN;
	float rut = road ? exp(-pow((lane - 0.25) / 0.085, 2.0)) : 0.0;
	float oil = road ? exp(-pow(lane / 0.05, 2.0)) : 0.0;
	vec2 cell = vec2(9.0, 3.1);
	vec2 id = floor(uv / cell + 0.13 * vec2(0.0, 1.0));
	float odd = grain(id + 0.5);
	if (odd < 0.13 && !IS_PAINT) {
		vec2 in_ = fract(uv / cell + 0.13 * vec2(0.0, 1.0)) * cell;
		vec2 size = cell * vec2(0.25 + 0.6 * grain(id + 1.5), 0.35 + 0.5 * grain(id + 2.5));
		vec2 d = min(in_ - 0.15, size - in_);
		float edge = min(d.x, d.y);
		float patch_ = clamp(edge / max(px, 0.01) + 0.5, 0.0, 1.0);
		g.colour *= mix(1.0, odd < 0.08 ? 0.8 : 1.13, patch_);
		g.colour *= 1.0 - 0.5 * joint(edge, 0.04, px);
	}
	g.colour *= 0.86 + 0.28 * worn.b;
	g.colour *= 1.0 - 0.16 * smoothstep(0.5, 0.75, worn.g);
	g.colour *= 1.0 - 0.10 * rut * (0.6 + 0.8 * worn.b) - 0.13 * oil * worn.g * 1.6;
	g.rough -= 0.16 * rut;
	g.slope *= 1.0 - 0.45 * rut;
	// Old cracks are poured out with bitumen: dark, smooth and a hand wide.
	// Only some stretches are that old.
	float seam = worn.r * (road ? 1.0 : 0.6) * smoothstep(0.54, 0.66, swell(at * 0.031 + 4.0));
	g.colour = mix(g.colour, vec3(0.018), seam * 0.8);
	g.rough = mix(g.rough, 0.5, seam);
}

/** A manhole cover: an iron lid in a concrete ring, in the lane or beside it. */
void manhole(inout Ground g, vec2 at, float px) {
	vec2 id = floor(at / 11.0);
	if (grain(id + 0.7) > 0.4 || px > 0.35) return;
	vec2 middle = (id + 0.2 + 0.6 * vec2(grain(id + 1.7), grain(id + 2.7))) * 11.0;
	float kerb = textureLod(uField, (middle - vec2(CITY_X, CITY_Z)) / CITY_SPAN, 0.0).b;
	vec2 to = at - middle;
	float d = length(to);
	if (d > 0.5 || kerb < 0.2) return;
	float lid = clamp((0.31 - d) / px + 0.5, 0.0, 1.0);
	float ring = clamp((0.41 - d) / px + 0.5, 0.0, 1.0);
	vec2 stud = abs(fract(to * 14.0) - 0.5);
	float iron = 0.075 + 0.035 * smoothstep(0.34, 0.26, max(stud.x, stud.y)) * smoothstep(0.03, 0.01, px);
	g.colour = mix(g.colour, vec3(0.19, 0.185, 0.175), ring);
	g.colour = mix(g.colour, vec3(iron, iron * 0.95, iron * 0.88), lid);
	g.rough = mix(g.rough, 0.5, lid);
	g.metal = lid * 0.6;
	g.colour *= 1.0 - 0.6 * joint(d - 0.31, 0.014, px);
	g.slope *= 1.0 - ring;
}

/** Metres to the next wall, in the middle of a strip that runs along the street. */
float wallAt(vec2 at, vec2 way, float off, float ahead) {
	return fieldAt(at + vec2(-way.y, way.x) * off + way * ahead).a * ${4 .toFixed(1)};
}
/** 1 on the channel of small setts that leads the rain along the houses of a shopping street. */
float channel(vec2 at, vec2 way, float across, float px) {
	if (px > 0.25) return 0.0;
	float strip = 0.55, middle = (floor(across / strip) + 0.5) * strip - across;
	float here = wallAt(at, way, middle, 0.0);
	if (here < ${vn} - strip * 1.6 || here > ${vn} + strip * 1.6) return 0.0;
	float left = wallAt(at, way, middle - strip, 0.0), right = wallAt(at, way, middle + strip, 0.0);
	// Only along a straight wall: round a corner it would climb in steps.
	float bend = abs(wallAt(at, way, middle, 1.5) - wallAt(at, way, middle, -1.5));
	bool last = here < ${vn} && max(left, right) >= ${vn};
	return last && bend < 0.3 ? 1.0 : 0.0;
}
/** Setts a hand wide, darker than the slabs beside them. */
void small(inout Ground g, vec2 uv, vec2 wide, float px) {
	Slab s = slabs(uv, wide, vec3(0.1, 0.11, 0.1), 0.11, 0.014);
	g.colour *= 0.62 * (1.0 + 0.45 * (s.own - 0.5)) * (1.0 - 0.6 * s.joint);
	g.rough = mix(0.72, 0.95, s.joint);
	g.slope += s.lean * 0.05;
}

void stones(inout Ground g, int kind, vec2 at, vec2 uv, vec2 way, vec2 wide, vec4 worn, float px) {
	Slab s;
	if (IS_SLAB && channel(at, way, uv.y, px) > 0.5) {
		small(g, uv, wide, px);
		return;
	}
	if (IS_SLAB) s = slabs(uv.yx, wide.yx, ${hn.square}, 0.012);
	else if (IS_STONE) s = slabs(uv, wide, vec3(40.0), 1.05, 0.008);
	else s = slabs(uv, wide, ${hn.pavement}, 0.008);
	float strong = mix(IS_SLAB ? 0.3 : 0.16, 0.1, smoothstep(0.01, 0.1, px));
	g.colour *= 1.0 + strong * (s.own - 0.5);
	// Every few metres one course of darker stone crosses the street.
	if (IS_SLAB) g.colour *= mix(1.0 - 0.38 * step(mod(s.row, ${(Q.band*3).toFixed(1)}), 0.5), 0.97, smoothstep(0.25, 0.8, px));
	// Some slabs came from another quarry, some were changed last year.
	g.colour *= mix(vec3(1.0), vec3(1.05, 1.0, 0.93), step(0.72, fract(s.own * 7.7)) * 0.5);
	g.colour *= 1.0 - (IS_SLAB ? 0.74 : 0.62) * s.joint;
	g.rough = mix(g.rough + 0.1 * (fract(s.own * 3.3) - 0.5), 0.95, s.joint);
	g.slope += s.lean * 0.018;
	// Chewing gum and drops: every pavement has them, most where people walk.
	if (px < 0.03 && !IS_STONE) {
		vec2 id = floor(uv * 4.0);
		vec2 to = fract(uv * 4.0) - 0.2 - 0.6 * vec2(grain(id + 9.1), grain(id + 4.2));
		float spot = smoothstep(0.075, 0.05, length(to)) * step(0.92, grain(id + 2.2));
		g.colour *= 1.0 - 0.2 * spot;
	}
	g.colour *= 0.88 + 0.24 * worn.b;
	g.colour *= 1.0 - 0.14 * smoothstep(0.52, 0.8, worn.g);
	if (IS_RIBBED) {
		float rib = sin(uv.x * 6.2832 / 0.05);
		float calm = smoothstep(0.03, 0.008, wide.x);
		g.colour *= 1.0 + 0.14 * rib * calm;
		g.slope.x += cos(uv.x * 6.2832 / 0.05) * 0.5 * calm;
	}
}

/** Lawn: never one green. Dry spots, clover, and the darker stripe by the last tree. */
void lawn(inout Ground g, vec2 at, vec4 worn, float px, float high) {
	float broad = swell(at * 0.045) * 0.6 + swell(at * 0.21) * 0.4;
	g.colour *= mix(vec3(0.82, 0.9, 0.75), vec3(1.22, 1.1, 1.05), broad);
	g.colour = mix(g.colour, g.colour * vec3(1.35, 1.08, 0.72), smoothstep(0.58, 0.8, worn.g) * 0.6);
	g.colour *= mix(1.0, 0.6 + 0.8 * high, smoothstep(0.05, 0.008, px));
}

/** Rain gathers in hollows, in the ruts and along the kerb; the rest is a dark film. */
void rain(inout Ground g, int kind, vec2 at, vec4 worn, float lane, float kerb, float high) {
	float thirst = IS_TAR ? 0.5 : IS_SLAB || IS_PLATE || IS_SETT || IS_STONE ? 0.48 : 0.35;
	if (IS_STEEL) thirst = 0.0;
	// The same hollows as in render/mirror.ts, so the city is mirrored where the water stands.
	float low = 0.93 - cityNoise(at * 0.35) * 0.65 - cityNoise(at * 1.9) * 0.35;
	if (IS_DRIVEN) low -= 0.07 * exp(-pow((lane - 0.25) / 0.09, 2.0)) + 0.1 * smoothstep(0.2, 0.0, kerb);
	low += (high - 0.5) * (IS_SETT || IS_LOOSE ? 0.14 : 0.05);
	float pool = smoothstep(0.5, 0.36, low) * smoothstep(0.35, 0.95, g.wet);
	if (IS_GREEN || IS_PAINT && worn.g < 0.5) pool *= 0.2;
	g.colour *= 1.0 - thirst * g.wet;
	g.colour = mix(g.colour, g.colour * 0.72, pool);
	g.rough = mix(g.rough, g.rough * 0.42 + 0.05, g.wet * (IS_GREEN || IS_LOOSE ? 0.3 : 1.0));
	g.rough = mix(g.rough, 0.035, pool);
	g.slope *= 1.0 - 0.96 * pool;
	g.pool = pool;
}

/** Snow stays white on lawns, is trodden grey where people walk and ground to slush by wheels. */
void snow(inout Ground g, int kind, vec2 at, float lane, float kerb, float wall, float high, float px) {
	if (uSnow <= 0.0 || IS_STEEL) return;
	// How it lies is one rule for the whole city: engine/snow.ts, brought along by surface.ts.
	float fall = snowLies(at, px, uSnow);
	float steps = swell(at * 2.3) * 0.55 + swell(at * 7.0) * 0.45;
	vec3 white = vec3(0.84, 0.87, 0.92);
	vec3 slush = vec3(0.36, 0.35, 0.34);
	float cover = fall;
	vec3 tone = white;
	if (IS_DRIVEN) {
		float rut = exp(-pow((lane - 0.25) / 0.12, 2.0));
		float heap = smoothstep(0.24, 0.05, kerb);
		cover *= clamp(0.62 + 0.5 * heap - 1.1 * rut + 0.5 * (steps - 0.5), 0.0, 1.0);
		tone = mix(slush, white * 0.86, clamp(heap * 0.8 + 0.25 * steps, 0.0, 1.0));
	} else if (IS_GREEN || IS_LOOSE) {
		cover *= mix(1.0, smoothstep(0.75, 0.35, high), smoothstep(0.9, 0.3, uSnow));
	} else {
		float shelter = max(smoothstep(0.3, 0.05, wall), smoothstep(0.16, 0.03, kerb));
		// Soles press it down step by step: small prints with crisp edges, not soft clouds.
		float prints = steps * 0.62 + swell(at * 17.0) * 0.24 + (1.0 - high) * 0.14;
		float trod = (1.0 - shelter) * mix(smoothstep(0.44, 0.56, prints), 0.68, smoothstep(0.03, 0.45, px));
		cover *= 1.0 - 0.62 * trod;
		tone = mix(white, slush * 1.5, trod * 0.75);
	}
	g.colour = mix(g.colour * (1.0 - 0.35 * fall), tone * (0.92 + 0.12 * steps), cover);
	g.rough = mix(mix(g.rough, 0.3, fall * 0.7), 0.92, cover);
	g.slope = mix(g.slope, (vec2(steps, swell(at.yx * 5.0)) - 0.5) * 0.35, cover);
	g.metal *= 1.0 - cover;
	g.snow = cover;
}
`,bn=`
void water(inout Ground g, int kind, vec2 at, vec2 uv, float shore, float px) {
	float t = uTime;
	float calm = smoothstep(0.6, 0.05, px);
	vec2 slope = vec2(0);
	float froth = 0.0;
	if (IS_RIVER) {
		// The pattern is carried along for a few seconds and fades out while a fresh one fades in,
		// so it follows every bend of the river and never tears.
		float speed = IS_FOAM ? 2.6 : 1.2;
		for (int i = 0; i < 2; i++) {
			float beat = t / 3.0 + 0.5 * float(i);
			float age = fract(beat), share_ = 1.0 - abs(2.0 * age - 1.0);
			vec2 p = at - vPaved.yz * speed * 3.0 * (age - 0.5) + floor(beat) * 7.3 + float(i) * 31.7;
			vec3 broad = wave(p * 0.55), fine = wave(p * 2.1 + broad.yz), curl = wave(p * 6.7 + t * 0.4);
			vec2 shiver = wave(p * 17.0 + curl.yz * 0.6).yz;
			slope += share_ * (broad.yz * 0.06 + (fine.yz * 0.08 + curl.yz * 0.06 + shiver * 0.045) * calm);
			froth += share_ * (fine.x * 0.5 + curl.x * 0.3 + swell(p * 13.0) * 0.2);
		}
	} else {
		vec2 breeze = at + uWind * t * 0.12;
		slope += wave(breeze * 1.6 + t * 0.35).yz * 0.05;
		slope += wave(breeze.yx * 3.7 - t * 0.5).zy * 0.045 * calm;
		slope += wave(breeze * 9.0 + t).yz * 0.02 * calm;
		if (IS_BASIN) slope += wave(at * 5.0 - vec2(t * 1.3, t)).yz * 0.05 * calm;
	}
	float bed = swell(at * 0.35) * 0.6 + swell(at * 1.3) * 0.4;
	float shallow = smoothstep(0.75, 0.1, shore) * 0.8 + 0.3 * smoothstep(0.55, 0.8, bed);
	vec3 pale = IS_BASIN ? vec3(0.3, 0.33, 0.31) : vec3(0.2, 0.235, 0.16);
	g.colour = mix(g.colour, pale, clamp(shallow, 0.0, 1.0) * 0.7);
	if (IS_BASIN) {
		// Light dances on a shallow floor.
		float net = abs(swell(at * 3.1 + vec2(t * 0.5, 0.0)) - swell(at.yx * 3.7 - vec2(0.0, t * 0.6)));
		g.colour *= 0.9 + 0.5 * smoothstep(0.09, 0.0, net) * calm;
	}
	float white = 0.0;
	if (IS_FOAM) white = 0.08 + 0.8 * smoothstep(0.44, 0.66, froth);
	else if (IS_RIVER) white = smoothstep(0.7, 0.82, froth) * 0.35 * smoothstep(0.35, 0.05, shore);
	g.colour = mix(g.colour, vec3(0.78, 0.83, 0.82), white);
	g.rough = mix(0.1 + 0.08 * (1.0 - calm), 0.8, white);
	g.slope = slope * (1.0 - 0.5 * white);
	g.pool = 1.0 - white;
}
`,xn=`
#define CITY_X ${a.minX.toFixed(1)}
#define CITY_Z ${a.minZ.toFixed(1)}
#define CITY_SPAN ${(l.size*l.step).toFixed(1)}
`,Sn=`
	int kind = int(vPaved.x + 0.5);
	bool upright = vPaved.w > 0.5;
	vec2 at = vCity.xz;
	vec2 grainWay = normalize(vPaved.yz);
	vec2 uv = vec2(dot(at, grainWay), dot(at, vec2(-grainWay.y, grainWay.x)));
	if (upright) uv.y = vCity.y;
	vec2 wide = fwidth(uv);
	float px = max(wide.x, wide.y);
	vec4 near = fieldAt(at);
	vec4 worn = wearAt(at);
	float lane = laneAt(near.r, px);
	bool mixed = !(IS_SETT || upright) && px < 0.6;
	vec4 pic = picture(uv / vPicture.y, vPicture.x, mixed);
	Ground g;
	g.colour = vTone.rgb * pic.b * 2.0;
	g.rough = vTone.a;
	g.metal = 0.0;
	g.slope = (pic.rg * 2.0 - 1.0) * vPicture.z;
	g.wet = uWet;
	g.pool = 0.0;
	g.snow = 0.0;
	if (IS_WATER && !upright) {
		water(g, kind, at, uv, near.b, px);
	} else {
		if (IS_TAR) {
			if (IS_PAINT) {
				// Paint wears off where wheels pass and flakes on the high grains of the tar.
				float gone = smoothstep(0.5, 0.9, pic.a * 0.5 + worn.g * 0.55 + 0.25 * swell(at * 3.0)
					- 0.12 + 0.12 * exp(-pow((lane - 0.25) / 0.09, 2.0)));
				g.colour = mix(g.colour, vec3(0.09, 0.09, 0.095) * pic.b * 2.0, gone * 0.75);
			}
			tar(g, kind, at, uv, worn, lane, px, pic.a);
			if (kind == ${o.findIndex(e=>e.name===`road`)} && !upright) manhole(g, at, max(px, 0.002));
		} else if (IS_SLAB || IS_PLATE || IS_STONE || IS_RIBBED) 
			stones(g, kind, at, uv, grainWay, wide, worn, px);
		else if (IS_GREEN) lawn(g, at, worn, px, pic.a);
		else g.colour *= 0.8 + 0.4 * worn.b;
		if (IS_SETT && !upright) g.colour *= mix(vec3(1.0), vec3(0.93, 0.98, 0.86), smoothstep(0.5, 0.2, pic.a) * worn.g);
		if (IS_STEEL) { g.metal = 0.55; g.rough = 0.3 + 0.25 * worn.g; g.colour *= 0.6 + 0.6 * worn.b; }
		if (IS_GROOVE) g.colour *= 0.6;
		// Dirt and shade where the ground meets a wall, and grit in the gutter.
		float corner = smoothstep(0.0, 0.32, near.a);
		g.colour *= mix(0.62, 1.0, corner);
		if (IS_DRIVEN) g.colour *= mix(0.8, 1.0, smoothstep(0.0, 0.2, near.b));
		if (upright) g.colour *= 0.86;
		if (g.wet > 0.0) rain(g, kind, at, worn, lane, near.b, pic.a);
		snow(g, kind, at, lane, near.b, near.a, pic.a, px);
	}
	float raining = smoothstep(0.93, 1.0, uWet);
	if (raining > 0.0 && px < 0.06 && g.pool > 0.05)
		g.slope += rings(at) * raining * 0.35 * smoothstep(0.06, 0.01, px) * g.pool;
	diffuseColor.rgb = g.colour;
`,Cn=`
	#include <normal_fragment_maps>
	{
		vec3 up = normalize(vUpward);
		vec3 along = upright ? vec3(grainWay.x, 0.0, grainWay.y) : normalize(vec3(grainWay.x, 0.0, grainWay.y) - up * dot(up, vec3(grainWay.x, 0.0, grainWay.y)));
		vec3 beside = upright ? vec3(0.0, 1.0, 0.0) : cross(along, up);
		if (IS_WATER && !upright) { along = vec3(-1.0, 0.0, 0.0); beside = vec3(0.0, 0.0, -1.0); }
		normal = normalize((viewMatrix * vec4(up + along * g.slope.x + beside * g.slope.y, 0.0)).xyz);
	}
`,wn=`
	#ifndef USE_ENVMAP
	{
		vec3 seen = normalize(cameraPosition - vCity);
		vec3 up = inverseTransformDirection(normal, viewMatrix);
		float graze = pow(1.0 - clamp(dot(seen, up), 0.0, 1.0), 5.0);
		float mirror = (0.02 + 0.98 * graze) * smoothstep(0.5, 0.05, g.rough) * (1.0 - g.metal);
		vec3 sky = vec3(0.4);
		#if NUM_HEMI_LIGHTS > 0
			sky = hemisphereLights[0].skyColor * 0.4;
		#endif
		#ifdef USE_FOG
			sky = mix(fogColor, sky, clamp(reflect(-seen, up).y * 1.6, 0.0, 1.0));
		#endif
		totalEmissiveRadiance += sky * mirror;
	}
	#endif
`,Tn=o.length;function En(){let n=new r,i=o.map(t=>(n.set(t.colour),new e(n.r,n.g,n.b,t.rough))),a=o.map(e=>new t(e.layer,e.tile,e.bump));return{uTones:{value:i},uPictures:{value:a}}}function Dn(e,t){let n=m(new i({roughness:1}),{soak:0,film:.5,snow:!1,head:`${pt}${Je}${Vt}${dt}${Ve}${xn}${_n}${yn}${bn}`,colour:`if (inWater(vCity.xz) || atWiesn(vCity.xz, 0.3) || atStadium(vCity.xz) || (uLakeThere > 0.5 && atLake(vCity.xz))
			|| (vPaved.w < 0.5 && walkBrings(int(vPaved.x + 0.5), vCity.xz))) discard;\n${Sn}`,glow:wn}),r=n.onBeforeCompile,a={...En(),uPaving:{value:e},uField:{value:t}};return n.onBeforeCompile=(e,t)=>{r.call(n,e,t),Object.assign(e.uniforms,Rt,st,a,ft,qe,Be),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
				attribute vec4 paved;
				uniform vec4 uTones[${Tn}];
				uniform vec3 uPictures[${Tn}];
				varying vec4 vPaved;
				varying vec4 vTone;
				varying vec3 vPicture;`).replace(`#include <project_vertex>`,`#include <project_vertex>
				float way = paved.y * ${(Math.PI*2/256).toFixed(9)};
				vPaved = vec4(paved.x, cos(way), sin(way), paved.z);
				vTone = uTones[int(paved.x + 0.5)];
				vPicture = uPictures[int(paved.x + 0.5)];`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,Cn).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
				roughnessFactor = clamp(g.rough, 0.03, 1.0);
				metalnessFactor = g.metal;`)},n}export{Ze as $,St as A,ae as At,ft as B,Et as C,he as Ct,wt as D,de as Dt,jt as E,se as Et,L as F,at as G,O as H,mt as I,D as J,Qe as K,F as L,Tt as M,vt as N,xt as O,ue as Ot,Ct as P,Ge as Q,bt as R,j as S,le as St,yt as T,fe as Tt,ot as U,st as V,E as W,tt as X,rt as Y,nt as Z,Gt as _,Be as _t,K as a,Ie as at,gt as b,xe as bt,Yt as c,Ee as ct,Kt as d,Pe as dt,Xe as et,Vt as f,je as ft,Pt as g,Ae as gt,zt as h,Oe as ht,_n as i,T as it,M as j,B as k,ie as kt,Jt as l,we as lt,Ut as m,ke as mt,bn as n,Ke as nt,pn as o,De as ot,Bt as p,Te as pt,it as q,yn as r,Ye as rt,mn as s,w as st,Dn as t,qe as tt,qt as u,Ce as ut,Ft as v,b as vt,_t as w,Se as wt,At as x,_e as xt,Rt as y,x as yt,pt as z};