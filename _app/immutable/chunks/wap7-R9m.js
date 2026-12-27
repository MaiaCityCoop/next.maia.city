import{A as e,Cn as t,F as n,Ft as r,St as i,c as a,gt as o,it as s,pt as c,q as l,r as u,s as d,u as f,w as p,yt as m}from"./BK18iPPK.js";import{a as ee}from"./CJNXbK6L.js";import{n as h}from"./B07A6rjk.js";import{i as te}from"./DeNm2sX7.js";import{b as ne,g as re,m as g,s as _,u as ie}from"./C3HGBbHb.js";import{n as ae,r as oe}from"./DbINZfvk.js";import{n as se}from"./ZLK4GrPT.js";import{r as ce}from"./CKoVIzmj.js";var le=[.23,.018,.014],ue=[.52,.46,.35],de=[.022,.075,.04],fe=e=>[ue,de,le,le,ue][e%5],pe=[1,3,4,5,6,7,9,10,12,14,15,16,17,18],me=[.72,.4,.012],he=[.62,.05,.12],ge=[.5,.03,.22],_e=[.52,.025,.018],ve=[.012,.13,.46],ye=[.62,.62,.59],be=[.015,.05,.16],xe=[...[21,22,23].map(e=>({no:e,deck:me,hull:ye})),{no:24,deck:he,hull:ye},...[25,26].map(e=>({no:e,deck:ge,hull:ye})),...[27,28,29,30,31].map(e=>({no:e,deck:_e,hull:be})),...[32,33,34,35,36,37].map(e=>({no:e,deck:ve,hull:ye}))],Se={planks:0,inside:1,seat:2,floor:3,rail:4,stem:5,iron:6,rope:7,oar:8,leather:9,bilge:10,mould:11,second:12,rubber:13,jetty:14,post:15,hut:16,white:17,shingle:18,sign:19,dark:20,cloth:21,arch:22,under:23};Object.keys(Se).length;var v=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],y=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],b=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ce=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],x=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},S=(e,t,n)=>y(e,v(t,e),n),C=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)},w=class{faces=[];stuff=0;group=0;light=()=>1;of(e){return this.stuff=Se[e],this.group++,this}tri(e,t,n,r=[0,0],i=[0,0],a=[0,0]){let o=b(v(t,e),v(n,e));if(Math.hypot(...o)<1e-10)return this;let s=(e,t)=>({p:e,uv:t,shade:this.light(e)}),{stuff:c,group:l}=this;return this.faces.push({c:[s(e,r),s(t,i),s(n,a)],stuff:c,n:o,group:l}),this}quad(e,t,n,r,i=De){return this.tri(e,t,n,i[0],i[1],i[2]).tri(e,n,r,i[0],i[2],i[3])}skin(e,t=!1){let n=e.map(e=>Oe(e)),r=e[0].map((t,n)=>Oe(e.map(e=>e[n])));for(let i=0;i+1<e.length;i++)for(let a=0;a+1<e[i].length;a++){let o=(e,t)=>[n[e][t],r[t][e]],s=[e[i][a],e[i][a+1],e[i+1][a+1],e[i+1][a]],c=[o(i,a),o(i,a+1),o(i+1,a+1),o(i+1,a)];t||(s.reverse(),c.reverse()),this.quad(...s,c)}return this}board(e,t,n,r,i=0){let[a,o,s]=[Math.hypot(...t),Math.hypot(...n),Math.hypot(...r)],c=(i,a,o)=>y(y(y(e,t,i),n,a),r,o),l=Math.min(i/s,.9),u=Math.min(i/o,.9),d=i?[[-1,-1+l],[-1+u,-1],[1-u,-1],[1,-1+l],[1,1-l],[1-u,1],[-1+u,1],[-1,1-l]]:[[-1,-1],[1,-1],[1,1],[-1,1]],f=d.length,p=Ce(b(n,r),t)>0,m=0;for(let e=0;e<f;e++){let[t,n]=[d[e],d[(e+1)%f]],r=Math.hypot((n[0]-t[0])*o,(n[1]-t[1])*s),i=[c(-1,...t),c(-1,...n),c(1,...n),c(1,...t)],l=[[-a,m],[-a,m+r],[a,m+r],[a,m]];p||(i.reverse(),l.reverse()),this.quad(...i,l),m+=r}for(let e of[1,-1])for(let t=1;t+1<f;t++){let n=[d[0],d[t],d[t+1]].map(t=>c(e,...t));p!==e>0&&n.reverse(),this.tri(n[0],n[1],n[2],[0,0],[0,.03],[.03,.03])}return this}tube(e,t,n=8,r=!0){let i=e.map((r,i)=>{let a=x(v(e[Math.min(i+1,e.length-1)],e[Math.max(i-1,0)])),o=x(b(a,Math.abs(a[1])>.9?[0,0,1]:[0,1,0])),s=b(o,a),c=typeof t==`number`?t:t[Math.min(i,t.length-1)];return Array.from({length:n+1},(e,t)=>{let i=t%n/n*Math.PI*2;return y(y(r,o,Math.cos(i)*c),s,Math.sin(i)*c)})}),a=i[0].map((e,t)=>i.map(e=>e[t]));if(this.skin(a,!0),r)for(let[e,t]of[[i[0],!0],[i.at(-1),!1]])for(let r=1;r+1<n;r++){let[n,i,a]=[e[0],e[r],e[r+1]];t?this.tri(n,i,a):this.tri(n,a,i)}return this}mirror(e=0){let t=e=>[-e[0],e[1],e[2]];for(let n of this.faces.slice(e)){let[e,r,i]=n.c.map(e=>({...e,p:t(e.p)}));this.faces.push({...n,c:[e,i,r],n:[-n.n[0],n.n[1],n.n[2]],group:-n.group})}return this}join(e,t=e=>e){let n=++this.group;for(let r of e.faces){let e=r.c.map(e=>({...e,p:t(e.p)})),i=b(v(e[1].p,e[0].p),v(e[2].p,e[0].p));this.faces.push({...r,c:e,n:i,group:n+Math.abs(r.group)}),this.group=Math.max(this.group,n+Math.abs(r.group))}return this}get triangles(){return this.faces.length}build(e=35){let t=Math.cos(e*Math.PI/180),n=new Map;for(let e of this.faces){let t=Math.hypot(...e.n),r=[e.n[0]/t,e.n[1]/t,e.n[2]/t];for(let{p:t}of e.c){let i=we(t),a=n.get(i);a||n.set(i,a={faces:[],units:[],made:[]}),a.faces.push(e),a.units.push(r)}}let r=[[],[],[],[]],i=[];for(let e of this.faces){let a=x(e.n);for(let o of e.c){let s=n.get(we(o.p)),[c,l,u]=[0,0,0];for(let n=0;n<s.faces.length;n++){let r=s.faces[n];r.stuff!==e.stuff||Ce(s.units[n],a)<=t||(c+=r.n[0],l+=r.n[1],u+=r.n[2])}i.push(Ee(r,s,e,o,x([c,l,u])))}}let o=new a;return[`position`,`normal`,`uv`,`part`].forEach((e,t)=>o.setAttribute(e,new d(new Float32Array(r[t]),t===2?2:3))),o.setIndex(new d(new Uint32Array(i),1)),o}},we=e=>(Math.round(e[0]*2e3)+65536)*2**34+(Math.round(e[1]*2e3)+65536)*2**17+Math.round(e[2]*2e3)+65536,Te=e=>{let t=Math.sin(e*12.9898)*43758.5453;return Math.fround(t-Math.floor(t))};function Ee(e,t,n,r,i){let[a,o,s,c]=e,l=Te(n.group);for(let e of t.made)if(c[e*3]===n.stuff&&c[e*3+2]===l&&Math.abs(s[e*2]-r.uv[0])+Math.abs(s[e*2+1]-r.uv[1])<.001&&o[e*3]*i[0]+o[e*3+1]*i[1]+o[e*3+2]*i[2]>.9998)return e;let u=c.length/3;return t.made.push(u),a.push(...r.p),o.push(...i),s.push(...r.uv),c.push(n.stuff,r.shade,l),u}var De=[[0,0],[.05,0],[.05,.05],[0,.05]];function Oe(e){let t=0;return e.map((n,r)=>t+=r?Math.hypot(...v(n,e[r-1])):0)}var T=-2.15,E=2.12,ke=.72,D=.44,Ae=.17,O=e=>e<D?ke-.27*((D-e)/D)**2.1:ke*Math.max(1-((e-D)/.56)**3,0),k=e=>.34+.13*(1-e)**3+.42*e**2.8,A=e=>-.17+.05*C(.4,0,e)+.09*C(.7,1,e)**2;function j(e,t){let[n,r]=[A(e),k(e)],i=C(.5,.97,e),a=C(.3,0,e),o=t*Math.PI/2,s=Math.sin(o)**(.82+.28*a),c=s+(t**1.1-s)*i,l=1-Math.cos(o)**1.16,u=l+(t-l)*(i*.85+a*.25),d=.2*C(.82,1,e)*t-.07*C(.12,0,e)*t;return[O(e)*c,n+(r-n)*u,T+4.27*e+d]}var M={rower:[-.12,.15,.125],bow:[.98,.17,.12]},N={from:-2.05,to:-1.32,top:.13},P={z:-.47,y:.44},je=()=>O((P.z-T)/(E-T))+.03,Me=-.085,F=(e,t)=>{let n=(e-T)/(E-T),r=0;for(;r<1&&j(n,r)[1]<t;)r+=.01;return j(n,r)[0]-.02};function Ne(e,t,n,r,i,a=14){let o=x(b(i,Math.abs(i[1])>.9?[1,0,0]:[0,1,0])),s=b(i,o),c=Array.from({length:a+1},(e,r)=>{let i=r/a*Math.PI*2;return y(y(t,o,Math.cos(i)*n),s,Math.sin(i)*n)});e.tube(c,r,6,!1)}function Pe(e,t){let n=t?.007:0;for(let[r,i,a]of[M.rower,M.bow]){let o=Math.min(F(r-a,i-.026),F(r+a,i-.026));for(let t of[-1,1])e.of(`seat`).board([0,i-.013,r+t*a*.51],[o,0,0],[0,0,a*.48],[0,.013,0],n);if(t){e.of(`inside`).board([0,i-.05,r],[o*.98,0,0],[0,0,.018],[0,.024,0]),e.board([0,(i+Me)/2-.03,r],[0,0,.03],[.02,0,0],[0,(i-Me)/2-.03,0]);for(let t of[1,-1])e.of(`rail`).board([t*(o-.04),i+.09,r],[0,.085,0],[.018,0,0],[0,0,.012],.004)}}let{from:r,to:i,top:a}=N;for(let t=0;t<4;t++){let o=r+(t+.5)/4*(i-r),s=F(o,a-.02);e.of(`seat`).board([0,a-.012,o],[s,0,0],[0,0,(i-r)/4/2-.004],[0,.012,0],n)}if(e.of(`inside`).board([0,a-.09,i-.03],[F(i,a-.155),0,0],[0,0,.012],[0,.065,0]),Fe(e,n),!t)return;let o=-.98;e.of(`floor`).board([0,-.015,o],[F(o,-.02500000000000001)*.9,0,0],[0,.05,-.022],[0,.005,.012],.004)}function Fe(e,t){let[n,r,i]=[-1.93,.36,.55],a=O((n-T)/(E-T))-.03,o=(e,t)=>[-1,-.66,-.33,0,.33,.66,1].map(i=>[i*a,e-(e>.45?.045*i*i:0),n-(e-r)*.22+.05*i*i+t]),s=t?.011:.012;e.of(`rail`).skin([o(r,-s),o(r,s),o(i,s),o(i,-s),o(r,-s)],!0);for(let t of[-.7,.7])e.of(`inside`).board([t*a,.27,n+.03],[0,.16,-.03],[.022,0,0],[0,.002,.01])}function Ie(e,t){let n=t?5:1,r=t?.055:.17,i=(e,t)=>F(e,-.097)>t+r;for(let a=0;a<n;a++){let o=(a-(n-1)/2)*.118,[s,c]=[-.4,-.4];for(;s>-1.75&&i(s,Math.abs(o));)s-=.05;for(;c<1.45&&i(c,Math.abs(o));)c+=.05;e.of(`floor`).board([o,Me,(s+c)/2],[0,0,(c-s)/2],[r,0,0],[0,.009,0],t?.003:0)}if(t)for(let t of[-1.4,-.55,.35,.9])e.of(`floor`).board([0,-.10300000000000001,t],[Math.min(F(t,-.115),.29),0,0],[0,0,.022],[0,.009,0]);let a=e=>Array.from({length:13},(t,n)=>{let r=-1.95+n/12*3.3;return[e*Math.max(F(r,-.10900000000000001)+.02,0),-.10900000000000001,r]});e.of(`bilge`).skin([a(1),a(-1)])}function Le(e){let t=je(),n=k((P.z-T)/(E-T))+.012;e.of(`rail`).board([t-.03,n+.012,P.z],[0,0,.13],[.03,0,0],[0,.014,0],.006),e.of(`iron`).board([t-.028,n+.028,P.z],[0,0,.055],[.022,0,0],[0,.003,0]),e.tube([[t-.028,n-.05,P.z],[t-.028,n+.045,P.z]],.008,7);let r=P.y,i=[[-.042,.075],[-.04,.03],[-.03,-.012],[0,-.032],[.03,-.012],[.04,.03],[.042,.075]].map(([e,n])=>[t-.028,r+n,P.z+e]);e.tube(i,[.0055,.0075,.009,.01,.009,.0075,.0055],7)}function Re(e){let t=[.02,.19,1.5],n=[];for(let e=0;e<=64;e++){let r=e/64*Math.PI*8,i=.075+.016*Math.sin(e*1.7)+e/16*.007;n.push([t[0]+Math.cos(r)*i,t[1]-.275+.004*Math.floor(e/16)*3,t[2]-.32+Math.sin(r)*i*.8])}e.of(`rope`).tube(n,.007,5)}var ze=3.6,Be=.8,Ve=ze/2,He=.36,Ue=-.14,We={y:.42,z:.42,radius:.43,half:.2},I={y:.3,z:.2,arm:.13,pedals:[.31,.49]},Ge={front:{x:.42,y:.335,z:-.42},back:{x:.36,y:.28,z:-1.04}},Ke={y:.4,z:-.12},L=e=>{let t=Math.abs(e)/Ve;return Be*Math.max(1-t**7,0)**.42*(1-.05*t*t)},R=(e,t,n,r)=>C(t-r,t+r,e)*(1-C(n-r,n+r,e));function z(e,t){let n=Math.abs(e),r=L(t),i=(e,r,i,a,o=.035)=>(He-a)*R(t,e,r,o)*(1-C(i-o,i+o,n)),a=He+.018*(1-(n/Math.max(r,.1))**2);a-=i(.98,1.55,Math.min(r-.12,.62),.15),a-=i(-.17,.92,.64,.06)*C(.19,.25,n),a-=i(-1.62,-.92,Math.min(r-.1,.64),.27);let o=R(t,-.56,-.2,.05)*R(n,.2,.66,.05);a-=.045*o;let s=Math.exp(-(((t+.78)/.125)**4)),c=.4*(1-C(.5,.79,n))*(.86+.14*R(n,.2,.62,.12));return a+s*c}var qe=(e,t)=>{let n=[...new Set(e)].sort((e,t)=>e-t),r=[n[0]];for(let e of n.slice(1)){let n=r.at(-1),i=Math.max(Math.ceil((e-n)/t),1);for(let t=1;t<=i;t++)r.push(n+(e-n)*t/i)}return r},Je=(e,t)=>[e-t,e,e+t];function Ye(e,t){let n=[.98,1.55,-.17,.92,-1.62,-.92,-.56,-.2],r=.045,i=qe(t?[...n.flatMap(e=>Je(e,r)),-.92,-.85,-.78,-.71,-.64,-1.79,1.79,-1.74,1.74]:[-1.79,-1.65,-1.57,-.97,-.88,-.78,-.68,-.58,-.2,-.12,.87,.95,1.03,1.5,1.6,1.79],t?.09:1),a=qe(t?[0,.17,.22,.27,...Je(.64,r),.52,.74,.8]:[0,.19,.26,.58,.7,.8],t?.08:1).map(e=>e/Be).map(e=>i.map(t=>{let n=e*L(t);return[n,z(n,t),t]}));e.of(`mould`).skin(a.reverse())}function Xe(e,t){let n=t?36:14,r=Array.from({length:n+1},(e,t)=>-Math.cos(t/n*Math.PI)*1.79),i=(e,t,n)=>{let i=r.map(r=>[L(r)*t,e,r*n]);return[[0,e,r[0]*n],...i,[0,e,r.at(-1)*n]]};e.of(`second`).skin([i(Ue,0,.8),i(Ue,.66,.84),i(-.09000000000000001,.84,.88),i(.06,.92,.93),i(.25,.985,.985)]),e.of(`mould`).skin([i(.3,1.015,1.004),i(.33999999999999997,1.012,1.004),i(.362,1,1)]),e.of(`rubber`).skin([i(.25,.985,.985),i(.252,1.03,1.008),i(.3,1.03,1.008),i(.302,1.012,1.003)]);for(let n of[1,-1]){let[r,i]=[L(1.79),n*1.79],a=(e,t)=>[0,.5,1].map(a=>[a*r,e??z(a*r,i),i+n*t]);e.of(`mould`).skin([a(.285,.045),a(null,0)],n>0);let o=[];for(let e=0;e<=(t?12:5);e++){let r=n*(Ve-.58*(e/(t?12:5))**2);o.push([Math.max(L(r)+.028,0),.285,r+n*.03])}e.of(`mould`).tube(n>0?o:o.reverse(),t?.068:.07,t?10:5)}}function Ze(e,t){let{y:n,z:r,radius:i,half:a}=We,o=t?26:9,s=[[r+i+.02,.2]];for(let e=0;e<=o;e++){let t=e/o*(Math.PI+.35)-.1;s.push([r+Math.cos(t)*i,n+Math.sin(t)*i])}s.push([r-i-.07,n-.07],[-.3,n-.04],[-.33,.3]);let c=[.3,.3],l=(e,t)=>s.map(([n,r])=>{let i=Math.hypot(n-c[0],r-c[1])||1;return[e,r-(r-c[1])/i*t,n-(n-c[0])/i*t]}),u=t?[l(a-.05,0),l(a-.02,.008),l(a-.003,.028),l(a,.055)]:[l(a-.03,0),l(a,.04)];e.of(`mould`).skin([l(0,0),...u].reverse(),!0);let d=l(a,.055);e.of(`arch`);for(let t=0;t+1<d.length;t++)e.tri([a,c[1],c[0]],d[t+1],d[t]);if(!t)return;let f=Array.from({length:21},(e,t)=>{let n=t/20*Math.PI*2;return[a+.012,I.y+Math.sin(n)*.075,I.z+Math.cos(n)*.075]});e.of(`rubber`);for(let t=0;t<20;t++)e.tri([a+.016,I.y,I.z],f[t+1],f[t]);e.skin([f,f.map(e=>[a-.002,e[1],e[2]])]);let p=.115;e.tube([[p,n-.05,-.28],[p,n+.02,-.26],[p,n+.045,-.2],[p,n+.045,-.12],[p,n+.02,-.06],[p,n-.04,-.05]],.014,7)}function Qe(){let e=new w,[t,n]=I.pedals,r=I.arm;for(let i of[1,-1]){let a=[[We.half,0,0],[t-.065,0,0],[t-.055,r,0],[t+.055,r,0],[n-.055,-r,0],[n+.055,-r,0]];e.of(`iron`).tube(a.map(([e,t,n])=>[i*e,i*t,n]),.011,7);for(let[a,o]of[[t,r],[n,-r]])e.of(`rubber`).board([i*a,i*o,0],[.048,0,0],[0,0,.045],[0,.017,0],.006)}return e}function $e(){let e=new w;return e.of(`iron`).tube([[0,-.05,0],[0,.02,0],[0,.17,-.24]],.009,7),e.of(`rubber`).tube([[0,.158,-.222],[0,.17,-.24],[0,.188,-.268],[0,.194,-.277]],[.015,.021,.021,.012],8),e.tube([[0,-.06,0],[0,0,0],[0,.03,-.02]],[.035,.028,.014],9),e}function et(e){let t=.71;e.of(`iron`).tube([[t,.43,-1.5],[t,.43,-1]],.0085,7);for(let n of[-1.5,-1.25,-1])e.of(`rubber`).board([t,.4,n],[0,0,.022],[.02,0,0],[0,.042,0],.008)}function tt(e){let t=z(0,-.78);e.of(`rubber`).tube([[0,t-.02,-.72],[0,t+.055,-.74],[0,t+.07,-.78],[0,t+.055,-.82],[0,t-.02,-.84]],.013,7);for(let t of[1.66,-1.7])e.of(`iron`).tube([[0,.34,t],[0,.41,t]],.008,6),Ne(e,[0,.43,t],.022,.0055,[1,0,0]);e.of(`dark`).board([0,z(0,1.2)+.002,1.25],[0,0,.02],[.02,0,0],[0,.002,0])}function nt(e){let t=new w;return t.light=([e,t,n])=>{let r=L(n);return Math.abs(e)>r-.04||t>.355?t<.24?.8:1:1-(n>-.2&&n<.95?.75:.5)*C(0,.3,He-t)},Ye(t,e),Xe(t,e),Ze(t,e),e&&et(t),t.mirror(),e&&tt(t),t}y([0,.43,1.66],[0,0,0]);var B=_.width/2,rt=.22;function it(e,t){let n={px:0,pz:0},r=1e9;for(let i of _.piers)for(let a=0;a+1<i.length;a++){let[o,s]=[i[a],i[a+1]],[c,l]=[s[0]-o[0],s[1]-o[1]],u=Math.min(Math.max(((e-o[0])*c+(t-o[1])*l)/(c*c+l*l),0),1),d=Math.hypot(o[0]+c*u-e,o[1]+l*u-t);d<r&&([r,n]=[d,{px:o[0]+c*u,pz:o[1]+l*u}])}return n}function at(){return _.moorings.map((e,t)=>{let{px:n,pz:r}=it(e.x,e.z),i=Math.hypot(e.x-n,e.z-r),[a,o]=[(e.x-n)/i,(e.z-r)/i],s=B+rt-(T-.07),[c,l]=[n+a*s,r+o*s],u=h(t,71)-.5,d=e=>[n+a*(B-.12)-o*e,_.deck+.05,r+o*(B-.12)+a*e];return{kind:`row`,x:c-o*u*.1,z:l+a*u*.1,yaw:Math.atan2(a,-o)+u*.07,no:pe[t%pe.length],ties:[d(.62),d(-.62)],stern:!0}})}function ot(e,t){let n=_.piers[1].at(-1),r=0;g.forEach((e,t)=>{Math.hypot(e[0]-n[0],e[1]-n[1])<Math.hypot(g[r][0]-n[0],g[r][1]-n[1])&&(r=t)});let i=g.length,a=g[(r+8)%i][1]>g[(r-8+i)%i][1]?1:-1,o=[],[s,c,l]=[0,0,r];for(;c<t;){let[t,n]=[g[l],g[(l+a+i)%i]],r=Math.hypot(n[0]-t[0],n[1]-t[1])||1e-6,[u,d]=[(n[0]-t[0])/r,(n[1]-t[1])/r],f=s;for(;f<r;f+=e){let[e,n]=[t[0]+u*f,t[1]+d*f],r=ne(e+d*.6,n-u*.6)>ne(e-d*.6,n+u*.6)?1:-1;o.push({x:e,z:n,nx:d*r,nz:-u*r})}s=f-r,c+=r,l=(l+a+i)%i}return o}function st(e,t){let[n,r]=[0,0];for(let i=-3;i<=3;i++){let a=e[Math.min(Math.max(t+i,0),e.length-1)];n+=a.nx,r+=a.nz}let i=Math.hypot(n,r);return[n/i,r/i]}function ct(e){let t=[],n=ot(.5,62),r=0;for(let i=0;i<n.length&&t.length<xe.length+3;i++){if(i<r)continue;let a=n[i],[o,s]=st(n,i),c=t.length<3,l=c?E+.32:ze/2+.12,[u,d]=[a.x-o*(l+.12),a.z-s*(l+.12)],f=it(u+o,d+s);if(Math.hypot(f.px-u-o,f.pz-d-s)<B+1.7||ne(u,d)>-1.2||e.some(e=>Math.hypot(e.x-u,e.z-d)<3.9)||t.some(e=>[-1.5,0,1.5].some(t=>Math.hypot(e.x+Math.sin(e.yaw)*t-u-o*t,e.z-Math.cos(e.yaw)*t-d-s*t)<1.72)))continue;let p=h(i,73)-.5,m=[a.x+o*.16,.3,a.z+s*.16];t.push({kind:c?`row`:`pedal`,x:u,z:d,yaw:Math.atan2(o,-s)+p*.09,no:c?[8,2,11][t.length]:t.length-3,ties:[m],stern:!1}),r=i+3}return t}var lt=at(),ut=[...lt,...ct(lt)],dt={x:1668,z:-2650},ft=.157,[pt,mt]=[1.42,.058],V=(e,t,n)=>[e-dt.x,t,n-dt.z];function ht(e,t,n){let r=0;for(let i=0;i+1<t.length;i++){let[a,o]=[t[i],t[i+1]],s=Math.hypot(o[0]-a[0],o[1]-a[1]),[c,l]=[(o[0]-a[0])/s,(o[1]-a[1])/s],u=(e,t,n)=>V(a[0]+c*e-l*t,n,a[1]+l*e+c*t);for(let t=ft/2;t<s;t+=ft,r++){let i=e=>h(r*7+e,n)-.5,a=_.width/2-.02+i(1)*.05,o=i(2)*.006;e.of(`jetty`).board(u(t,i(3)*.03,_.deck-.018+i(4)*.007),[-l*a,o,c*a],[c*.0715,i(5)*.004,l*.0715],[0,.018,0],.005)}for(let t of[-1.18,1.18])e.of(`jetty`).board(u(s/2,t,_.deck-.125),[c*s/2,0,l*s/2],[-l*.06,0,c*.06],[0,.085,0]);for(let{x:t,z:n,k:s,side:c}of gt(a,o,i>0))vt(e,V(t,0,n),r+s*2+c)}}function gt(e,t,n){let r=Math.hypot(t[0]-e[0],t[1]-e[1]),[i,a]=[(t[0]-e[0])/r,(t[1]-e[1])/r],o=Math.max(Math.round(r/1.95),1);return Array.from({length:(o+1)*2},(t,n)=>{let[s,c]=[n>>1,n%2?1:-1],l=Math.min(Math.max(s/o*r,.12),r-.12),u=c*pt;return{x:e[0]+i*l-a*u,z:e[1]+a*l+i*u,k:s,side:c}}).filter(({k:e})=>!n||e>0)}var H=1.6,_t=()=>_.piers.flatMap(e=>e.slice(1).flatMap((t,n)=>gt(e[n],t,n>0).map(({x:e,z:t})=>ee(`pier post`,e,ie-H,t,mt,_.deck+.55+H))));function vt(e,t,n){let r=_.deck+.55+(h(n,31)-.5)*.08,i=(h(n,32)-.5)*.02,a=[t[0],(r-H)/2,t[2]];e.of(`post`).board(a,[i,(r+H)/2,i],[mt,0,0],[0,0,mt],.008),e.of(`iron`).tube([y(a,[-.066,r/2+.52,0]),y(a,[.066,r/2+.52,0])],.006,6),Ne(e,y(a,[.075,r/2+.49,0]),.03,.0055,[0,0,1],10)}function yt(e){let t=ot(2.4,60);for(let n=0;n+1<t.length;n++){let[r,i]=[t[n],t[n+1]],[a,o]=[(i.x-r.x)/2,(i.z-r.z)/2],s=Math.hypot(a,o),c=[o/s,-a/s],l=.21+(h(n,41)-.5)*.02;e.of(`jetty`).board(V((r.x+i.x)/2+r.nx*.06,l,(r.z+i.z)/2+r.nz*.06),[a*.997,0,o*.997],[c[0]*.11,0,c[1]*.11],[0,.075,0],.014),e.of(`post`).board(V(r.x,-.5,r.z),[0,.72,0],[.07,0,0],[0,0,.07],.01)}}var U={middle:[1675.1,-2660.29],along:[.467,.884],out:[-.884,.467]},[W,G]=[5.575,4.3],K=2.55;function bt(){let e=new w;_.piers.forEach((t,n)=>ht(e,t,51+n)),yt(e);let t=Math.max(re(1672,-2661)-ie,re(1675,-2660.3)-ie)+.05,n=new w;return n.light=([,e,t])=>e>2.05&&t<G+.4?.75:t<G-.3?.4:.85,xt(n),e.join(n,([e,n,r])=>V(U.middle[0]+U.along[0]*e+U.out[0]*r,n+t,U.middle[1]+U.along[1]*e+U.out[1]*r))}function xt(e){let t=G-2.1;e.of(`floor`).board([0,.04,0],[W,0,0],[0,0,G],[0,.06,0]),q(e,[-W,.1,-G],[-W,.1,t]),q(e,[W,.1,t],[W,.1,-G]),q(e,[W,.1,-G],[-W,.1,-G]),q(e,[-W,.1,t],[W,.1,t]);for(let t of[-W+.09,-W/3,W/3,W-.09]){e.of(`hut`).board([t,K/2,G-.12],[0,K/2,0],[.075,0,0],[0,0,.075],.012);for(let n of[-1,1])e.board([t+n*.26,2.2199999999999998,G-.12],[n*.22,.22,0],[0,0,.035],[-n*.03,.03,0])}e.of(`hut`).board([0,2.53,G-.12],[W,0,0],[0,0,.07],[0,.08,0]),St(e,t),Ct(e),wt(e);let[n,r,i,a]=[1.25,.56,1.9499999999999997,G+.02];e.of(`sign`).quad([-n,i-r,a],[n,i-r,a],[n,i+r,a],[-n,i+r,a],[[0,0],[1,0],[1,1],[0,1]]),e.of(`hut`).board([0,i,a-.022],[n+.04,0,0],[0,r+.04,0],[0,0,.018])}function q(e,t,n){let r=Math.hypot(n[0]-t[0],n[2]-t[2]),i=Math.round(r/.19),[a,o]=[(n[0]-t[0])/r,(n[2]-t[2])/r];for(let r=0;r<i;r++){let s=S(t,n,(r+.5)/i);e.of(`hut`).board([s[0],1.335,s[2]],[0,K/2-.05,0],[a*.094,0,o*.094],[-o*.012,0,a*.012]);let c=S(t,n,r/i);e.board([c[0]-o*.018,1.335,c[2]+a*.018],[0,K/2-.05,0],[a*.022,0,o*.022],[-o*.01,0,a*.01])}}function St(e,t){let[n,r]=[-1.75,1.75],i=G-.55;for(let t=n+.1;t<r;t+=.2)e.of(`white`).board([t,.55,i],[0,.45,0],[.097,0,0],[0,0,.012]);e.of(`rail`).board([(n+r)/2,1.02,i+.04],[(r-n)/2+.08,0,0],[0,0,.24],[0,.02,0],.008);for(let[n,r,i,a]of[[0,.85,1.55,.5],[3.2,.45,1.1,1]]){e.of(`dark`).board([n,i,t+.03],[r,0,0],[0,a,0],[0,0,.008]);for(let o of[-1,1])e.of(`white`).board([n+o*(r+.04),i,t+.045],[0,a+.08,0],[.04,0,0],[0,0,.02]),e.board([n,i+o*(a+.04),t+.045],[r,0,0],[0,.04,0],[0,0,.02])}for(let[n,r]of[-4.6,-4.4,-4.25].entries())e.of(`oar`).tube([[r,.1,t+.55-n*.05],[r+.12,2.2,t+.06]],.022,6);for(let n of[-.13,0,.13])e.of(`seat`).board([-3.4,.5,t+.5+n],[.8,0,0],[0,0,.055],[0,.017,0],.005);for(let n of[-4,-2.8])e.of(`hut`).board([n,.29,t+.5],[0,.19,0],[.03,0,0],[0,0,.17])}function Ct(e){let[t,n,r]=[.62,4.5,W-G+.15],[i,a,o]=[W+t,G+t,2.57],s=o+n,c=[[-i,o,a],[i,o,a],[i,o,-a],[-i,o,-a]],[l,u]=[[-r,s,0],[r,s,0]],d=Math.hypot(a,n),f=Math.hypot(i-r,n);e.of(`shingle`).quad(c[0],c[1],u,l,[[0,0],[2*i,0],[i+r,d],[i-r,d]]),e.quad(c[2],c[3],l,u,[[0,0],[2*i,0],[i+r,d],[i-r,d]]),e.of(`shingle`).tri(c[1],c[2],u,[0,0],[2*a,0],[a,f]),e.tri(c[3],c[0],l,[0,0],[2*a,0],[a,f]),e.of(`dark`).quad(c[3],c[2],c[1],c[0]),e.of(`shingle`).tube([[-r,s,0],[r,s,0]],.07,6)}function wt(e){let[t,n,r]=[W+.6,G+.6,2.57],i=[[-t,r,n],[t,r,n],[t,r,-n],[-t,r,-n],[-t,r,n]];for(let t=0;t<4;t++){let[n,r]=[i[t],i[t+1]],a=Math.hypot(r[0]-n[0],r[2]-n[2]),o=Math.round(a/.2)*4,s=e=>Array.from({length:o+1},(t,i)=>y(S(n,r,i/o),[0,e(i),0]));e.of(`white`).skin([s(e=>-.12-.1*Math.abs(Math.sin(e/4*Math.PI))),s(()=>.05)],!0)}}var Tt=.68,Et=1.72,Dt=1.45,Ot=.56;function kt(e){let t=new w,n=e?10:5,r=[],i=[],a=(e,t)=>{r.push([e,0,0]),i.push(t)};for(let[e,t]of[[Tt,.012],[.674,.0165],[.63,.018],[.5650000000000001,.0165],[.545,.021],[.48000000000000004,.0235],[.14,.0245],[-.16,.0235],[-.7,.0205],[-1.16,.0165]])a(e,t);return t.of(`oar`).tube(r,i,n),t.of(`leather`).tube([[.12,0,0],[.11,0,0],[-.13,0,0],[-.14,0,0]],[.0245,.0275,.027,.0235],n),e&&t.tube([[.125,0,0],[.12,0,0],[.095,0,0],[.09,0,0]],[.026,.039,.039,.026],n),At(t,e),t}function At(e,t){let n=t?12:4,r=t?[-1,-.6,-.2,0,.2,.6,1]:[-1,0,1],i=e=>r.map(t=>Array.from({length:n+1},(r,i)=>{let a=i/n,o=.017+.056*C(0,.62,a)-.012*C(.9,1,a)*Math.abs(t),s=.013*(1-C(0,.85,a))*Math.exp(-((t/.3)**2)),c=-.016*a*(1-t*t)*C(0,.5,a);return[-1.16-Ot*a,t*o,c+e*(.0045*(1-.55*t*t)+s)]})),[a,o]=[i(1),i(-1)];e.of(`oar`).skin(a.map(e=>e.slice().reverse()),!0),e.skin(o.map(e=>e.slice().reverse()));let s=e=>[a.at(e),o.at(e)];e.skin(s(-1),!0).skin(s(0));let c=e=>e.map(e=>e.at(-1));e.skin([c(a),c(o)])}var J=[0,.17,.33,.49,.64,.79,1],jt=.018,Mt=4,Nt=(e,t)=>{let n=.004,[r,i]=[j(Math.max(e-n,0),t),j(Math.min(e+n,1),t)],[a,o]=[j(e,Math.max(t-n,0)),j(e,Math.min(t+n,1))],s=x(b(v(o,a),v(i,r)));return s[0]<0||Math.abs(s[0])<.001&&s[1]>0?[-s[0],-s[1],-s[2]]:s},Pt=e=>Array.from({length:e+1},(t,n)=>1-(1-n/e)**1.25);function Y(e,t,n,r){let[i,a]=[J[t],J[t+1]],o=i+(a-i)*n,s=S(S(j(e,i),j(e,a),n),j(e,o),.45),c=r+(t?jt*(1-n)*C(1,.94,e):0);return e>.995?[.012,s[1],s[2]]:y(s,Nt(e,o),c)}function Ft(e,t,n){let r=()=>1;for(let i=0;i<J.length-1;i++){let a=n?[0,.35,.7,1]:[0,1];e.light=r,e.of(i<Mt?`under`:`planks`).skin(a.map(e=>t.map(t=>Y(t,i,e,0)))),e.light=()=>.4,i&&n&&e.of(i<=Mt?`under`:`planks`).skin([t.map(e=>Y(e,i-1,1,0)),t.map(e=>Y(e,i,0,0))])}e.light=X}function It(e,t,n){let r=(e,n)=>t.map(t=>Y(t,e,n,-.018*1.4));for(let t=0;t<J.length-1;t++)e.of(`inside`).skin((n?[0,.5,1]:[0,1]).map(e=>r(t,e)),!0),e.light=e=>X(e)*.4,t&&e.of(`dark`).skin([r(t-1,1),r(t,0)],!0),e.light=X}function Lt(e,t){let n=t?[0,.1,.2,.33,.49,.64,.79,1]:[0,.33,.64,1];for(let[t,r]of[[0,!0],[.03,!1]]){let i=n.map(e=>{let[n,r,i]=j(0,e);return[-1,-.5,0,.5,1].map(e=>[e*n,r,i+t])});e.of(r?`planks`:`inside`).skin(i,!r)}let r=j(0,1),i=(e,t=0)=>[-1,-.6,-.2,.2,.6,1].map(n=>[r[0]*n,r[1]+t+.05*(1-n*n),r[2]+e]);e.of(`rail`).skin([i(-.012),i(.042)]),e.of(`planks`).skin([i(-.012,-.1),i(-.012)],!1),e.of(`inside`).skin([i(.042,-.1),i(.042)],!0)}function Rt(e){for(let t=T+.3;t<E-.3;t+=.31){let n=(t-T)/(E-T),[r,i]=[.02,.034],a=(e,t)=>[.06,.15,.3,.45,.6,.75,.95].map(r=>y(y(j(n,r),Nt(n,r),-e),[0,0,t])),o=[a(r,-.012),a(i,-.012),a(i,.012),a(r,.012)];e.of(`inside`).skin(o)}}function zt(e,t,n){let r=(e,t,n)=>{let r=j(e,1),i=Nt(e,.97),a=x([Math.abs(i[0])+.02,0,i[2]]);return[Math.max(r[0]+a[0]*t,.012),r[1]+n,r[2]+a[2]*t]},i=n?[[.003,-.029],[.02,-.027],[.027,-.017],[.028,-.004],[.021,.008],[-.022,.012],[-.032,.004],[-.033,-.03],[-.016,-.036]]:[[.004,-.03],[.028,-.016],[.024,.01],[-.036,.012],[-.03,-.034]];e.of(`rail`).skin(i.map(([e,n])=>t.map(t=>r(t,e,n))))}function Bt(e,t){let n=[0,.15,.35,.6,.85,1,1.16].map(e=>{let t=j(1,Math.min(e,1)),n=Math.max(e-1,0);return[0,t[1]+n*.72,t[2]+n*.1-.01]}),r=.041,i=(e,t)=>n.map(n=>[e,n[1],n[2]+t]),a=[i(r,-.05),i(r,.03),i(.02,.05),i(-.02,.05)];a.push(i(-.041,.03),i(-.041,-.05),i(r,-.05)),e.of(`stem`).skin(a,!0);let o=n.at(-1);e.of(`stem`).board([0,o[1]+.004,o[2]-.004],[0,0,.046],[.035,0,0],[0,.006,0]);let s=Array.from({length:t?16:6},(e,n)=>n/(t?15:5)*.99),c=(e,t)=>s.map(n=>[e,A(n)+t,j(n,0)[2]]);if(e.of(`planks`).skin([c(-.016,.01),c(-.016,-.035),c(.016,-.035),c(.016,.01)]),!t)return;e.of(`iron`).tube([[0,o[1],o[2]],[0,o[1]+.05,o[2]]],.007,6),Ne(e,[0,o[1]+.072,o[2]],.024,.0055,[1,0,0]),Ne(e,y(j(0,.88),[-j(0,.88)[0],0,-.03]),.026,.005,[1,0,0]);let[l,u]=[j(.93,1),j(.985,1)],d=.004;e.of(`rail`).quad([l[0]-.02,l[1]+d,l[2]],[u[0],u[1]+d,u[2]],[-u[0],u[1]+d,u[2]],[-l[0]+.02,l[1]+d,l[2]],[[0,.4],[.24,.2],[.24,0],[0,-.2]])}function X([e,t,n]){let r=(n-T)/(E-T);if(r<=.01||r>=.99)return 1;let i=k(r);if(!(Math.abs(e)<F(n,Math.max(t,A(r)+.02))+.012&&t<i-.02))return 1;let a=1-.55*C(0,1,(i-t)/(i-A(r))),o=(e,r,i)=>t<i-.03?C(.16,-.12,Math.max(e-n,n-r)):0,[s,c]=[M.rower,M.bow];return a*=1-.5*o(s[0]-s[2],s[0]+s[2],s[1]),a*=1-.5*o(c[0]-c[2],c[0]+c[2],c[1]),a*(1-.72*o(N.from,N.to,N.top))}function Vt(e){let t=new w;t.light=X;let n=Pt(e?26:9),r=t.faces.length;return Ft(t,n,e),It(t,n,e),e&&Rt(t),zt(t,n,e),e&&Le(t),t.mirror(r),Lt(t,e),Bt(t,e),Pe(t,e),Ie(t,e),e&&Re(t),t}function Ht(){let e=Array.from({length:15},(e,t)=>{let n=T+.03+t/14*(E-T-.25);return[Math.max(F(n,.03),0),.03,n]});return[...e,...e.slice().reverse().map(e=>[-e[0],e[1],e[2]])]}function Ut(){let e=Pt(20).map(e=>{let t=.24+.1*e*e,n=.3;for(;n<.93&&j(e,n)[1]<t;)n+=.01;let r=j(e,n);return[Math.max(r[0]-.03,0),t,r[2]-(e>.9?.05:0)]});return e[0]=[e[0][0],e[0][1],e[0][2]+.03],[...e,...e.slice().reverse().map(e=>[-e[0],e[1],e[2]])]}var Z=te(`oak`),Wt=`
attribute vec3 part;
uniform highp sampler2D uCards;
flat varying float vStuff;
flat varying float vWhose;
flat varying vec4 vPaint;
flat varying vec4 vSecond;
varying float vShade;
varying vec3 vBody;
varying vec2 vGrain;
varying vec3 vEye;
vec4 card(int row) {
	int i = int(getIndirectIndex(gl_DrawID)) * 2 + row;
	return texelFetch(uCards, ivec2(i % 128, i / 128), 0);
}
`,Gt=`
vPaint = card(0);
vSecond = card(1);
vStuff = part.x;
vShade = part.y;
vWhose = fract(part.z + vSecond.w * 0.37);
vGrain = uv;
vBody = transformed;
`,Kt=`
flat varying float vStuff;
flat varying float vWhose;
/** Colour and number; second colour and which boat of its kind it is. */
flat varying vec4 vPaint;
flat varying vec4 vSecond;
varying float vShade;
varying vec3 vBody;
varying vec2 vGrain;
varying vec3 vEye;
uniform sampler2D uPaper;
struct Skin { vec3 colour; float rough; float metal; float coat; float coatRough; vec2 lean; };
Skin skin;
float wear(vec2 at) { return cityNoise(at) * 0.6 + cityNoise(at * 2.7 + 9.1) * 0.4; }
/** Fine scratches along a board, broken off again and again; 1 where one runs. */
float scratches(vec2 at, float seed) {
	float line = cityNoise(vec2(at.x * 1.6 + seed * 71.0, at.y * 210.0));
	float on = cityNoise(vec2(at.x * 5.0 - seed * 33.0, at.y * 24.0));
	return smoothstep(0.8, 0.95, line) * smoothstep(0.5, 0.75, on);
}
/** A piece of photographed wood of its own for every board; x of the place runs along the grain. */
CityPhoto grain(int layer, vec2 at, float metres) {
	vec2 own = at + vec2(vWhose * 7.3, vWhose * 3.1);
	return cityPhoto(layer, own.yx / metres, vec2(1.0));
}
/** The boat's number in black paint, 12 cm high, on both sides of the bow. */
float inkOf(vec3 at, vec2 corner, float side) {
	vec2 p = vec2((corner.x - at.z) * side, at.y - corner.y) / 0.15;
	// The picture jumps from digit to digit, its size on the wood does not.
	vec2 dx = dFdx(p) * vec2(0.095, 0.25), dy = dFdy(p) * vec2(0.095, 0.25);
	float n = floor(vPaint.w + 0.5);
	float two = step(10.0, n);
	float col = floor(p.x + 0.5 + two * 0.5) - two * 0.5;
	if (abs(p.x) > 0.5 + two * 0.5 || p.y < 0.0 || p.y > 1.0) return 0.0;
	float digit = two > 0.5 && col < 0.0 ? floor(n / 10.0) : mod(n, 10.0);
	vec2 cell = vec2((p.x - col) * 0.95 + 0.5, p.y);
	return textureGrad(uPaper, vec2((digit + cell.x) / 10.0, 0.75 + 0.25 * cell.y), dx, dy).r;
}
`,qt=`
void varnish(float thin) {
	CityPhoto wood = grain(${Z}, vGrain, 1.0);
	float seed = vSecond.w;
	vec3 deep = mix(vec3(0.102, 0.038, 0.0195), vec3(0.17, 0.07, 0.034), vWhose);
	float tone = photoLight(wood.tone);
	skin.colour = deep * mix(vec3(1.0), vec3(pow(tone, 0.75), pow(tone, 1.0), pow(tone, 1.2)), 0.6);
	// Where shoes, ropes and other boats rub, the varnish is gone and the wood has turned grey.
	float bare = smoothstep(0.62, 0.8, wear(vGrain * vec2(2.2, 9.0) + seed * 13.0) + thin);
	float marks = scratches(vGrain, seed + vWhose);
	skin.colour = mix(skin.colour, vec3(0.19, 0.125, 0.075) * tone, bare * 0.75);
	skin.colour = mix(skin.colour, vec3(0.42, 0.27, 0.13), marks * 0.7);
	skin.rough = mix(0.42, 0.72, bare);
	skin.coat = mix(1.0, 0.05, max(bare, marks));
	// Brushed on by hand: the gloss runs in faint streaks along the plank.
	skin.coatRough = 0.07 + 0.16 * wear(vGrain * vec2(1.4, 40.0)) + 0.14 * wear(vGrain * 6.0);
	skin.lean = wood.lean * mix(0.25, 0.9, bare)
		+ vec2(cityNoise(vGrain * vec2(5.0, 90.0)) - 0.5, 0.0) * 0.05;
}
void bottomPaint(float high) {
	vec3 red = vPaint.rgb * 1.35;
	float old = wear(vBody.zy * vec2(3.0, 9.0) + vSecond.w * 7.0);
	skin.colour = red * (0.8 + 0.4 * old);
	float gone = smoothstep(0.7, 0.8, wear(vGrain * vec2(7.0, 22.0) + vSecond.w * 31.0));
	skin.colour = mix(skin.colour, vec3(0.16, 0.09, 0.05), gone * 0.8);
	// The lake leaves a brown and green rim where the water stands.
	float rim = smoothstep(0.075, 0.0, high + 0.03 * old) * (0.55 + 0.45 * old);
	skin.colour = mix(skin.colour, vec3(0.035, 0.04, 0.016), rim * 0.75);
	skin.rough = 0.5 + 0.25 * gone;
	skin.coat = 0.8 * (1.0 - gone);
	skin.coatRough = 0.13 + 0.2 * old;
	skin.lean = vec2(old - 0.5, cityNoise(vGrain * vec2(12.0, 120.0)) - 0.5) * 0.08;
}
void waterside();
void planks() {
	varnish(0.02 - 0.16 * smoothstep(0.1, 0.3, vBody.y));
	float ink = inkOf(vBody, vec2(2.09, 0.165 + 0.42 * (vBody.z - 1.2)), sign(vBody.x)) * step(0.1, abs(vBody.x));
	ink *= 1.0 - 0.7 * smoothstep(0.6, 0.75, wear(vBody.zy * 40.0 + vSecond.w));
	skin.colour = mix(skin.colour, vec3(0.012, 0.011, 0.01), ink);
	skin.coat *= 1.0 - 0.8 * ink;
	skin.rough = mix(skin.rough, 0.7, ink);
	waterside();
}
/** The seam between two planks holds dirt and shade; near the lake the wood is wet. */
void waterside() {
	// The edge that laps over is knocked bare in places and catches the light.
	float edge = smoothstep(0.011, 0.006, vGrain.y) * smoothstep(0.3, 0.6, wear(vGrain * vec2(3.0, 1.0) + vSecond.w * 5.0));
	skin.colour = mix(skin.colour, skin.colour * 1.5 + vec3(0.05, 0.032, 0.018), edge * step(0.7, vShade));
	skin.colour *= 1.0 - 0.6 * smoothstep(0.004, 0.0, vGrain.y);
	float wet = smoothstep(0.05, 0.015, vBody.y + 0.03 * cityNoise(vBody.zz * 9.0 + uTime * 0.05));
	skin.colour *= 1.0 - 0.4 * wet;
	skin.rough = mix(skin.rough, 0.12, wet);
	skin.coat = max(skin.coat, wet * 0.7);
}
void inside() {
	varnish(0.05);
	float low = smoothstep(0.12, -0.1, vBody.y);
	float dirt = low * (0.4 + 0.6 * wear(vBody.zy * 7.0));
	skin.colour = mix(skin.colour * 0.95, vec3(0.055, 0.045, 0.032), dirt * 0.7);
	skin.coat *= 0.6 * (1.0 - dirt);
	skin.coatRough += 0.1;
	skin.rough = mix(max(skin.rough, 0.58), 0.8, dirt);
}
/** Sat on every day: varnish at the ends, pale and silky in the middle. */
void seat() {
	varnish(-0.2);
	CityPhoto wood = grain(${Z}, vGrain, 1.0);
	float sat = smoothstep(0.55, 0.15, abs(vBody.x) + 0.25 * (wear(vBody.xz * 6.0) - 0.5));
	sat *= smoothstep(0.3, 0.9, normalize(vUpward).y);
	vec3 pale = vec3(0.27, 0.155, 0.08) * mix(vec3(1.0), wood.tone, 0.65);
	skin.colour = mix(skin.colour, pale, sat * 0.8);
	skin.rough = mix(skin.rough, 0.5, sat);
	skin.coat *= 1.0 - 0.75 * sat;
	skin.lean = mix(skin.lean, wood.lean * 0.25, sat);
}
void floorboards() {
	CityPhoto wood = grain(${Z}, vGrain, 2.0);
	float worn = wear(vBody.xz * vec2(9.0, 3.0));
	skin.colour = mix(vec3(0.1, 0.082, 0.06), vec3(0.2, 0.165, 0.125), worn) * wood.tone;
	float wet = smoothstep(0.42, 0.62, cityNoise(vBody.xz * vec2(5.0, 3.0) + vSecond.w * 9.0));
	skin.colour *= 1.0 - 0.45 * wet;
	skin.rough = mix(0.82, 0.3, wet);
	skin.coat = 0.0;
	skin.lean = wood.lean * 0.9;
}
void rail() {
	varnish(-0.02);
	// Knocks from the jetty: chips along the outer edge.
	// Varnish breaks off along the fibres, so no chip has a round edge.
	float fibres = cityNoise(vGrain * vec2(26.0, 460.0) + vSecond.w * 5.0);
	float chip = smoothstep(0.6, 0.7, wear(vGrain * vec2(9.0, 110.0) + vSecond.w * 17.0) * 0.72 + fibres * 0.3);
	float tone = 0.7 + 0.6 * cityNoise(vGrain * vec2(9.0, 200.0));
	skin.colour = mix(skin.colour * 0.9, vec3(0.2, 0.122, 0.066) * tone, chip * 0.62);
	skin.coat *= 0.55 * (1.0 - chip);
	skin.rough = mix(skin.rough, 0.62, 0.6);
}
/** Paint and dark wood as on the planks beside it, and on top a sleeve of sheet metal against knocks:
 * black on most boats, bare aluminium on every third. */
void stem() {
	float sleeve = step(0.61, vBody.y);
	if (vBody.y < 0.34) { bottomPaint(vBody.y); return; }
	varnish(0.05);
	skin.colour *= mix(0.65, 1.0, sleeve);
	float chip = smoothstep(0.68, 0.76, wear(vBody.xy * 60.0 + vBody.zz * 20.0));
	float bare = step(0.66, fract(vSecond.w * 7.0 + 0.4));
	vec3 metal = mix(vec3(0.012, 0.011, 0.011), vec3(0.5, 0.49, 0.47), bare);
	skin.colour = mix(skin.colour, mix(metal, skin.colour * 1.5, chip * (1.0 - bare)), sleeve);
	skin.metal = sleeve * bare * 0.7;
	skin.rough = mix(skin.rough, 0.42, sleeve);
	skin.coat *= 1.0 - sleeve;
}
/** Silver from sun and rain: the photograph gives the grain, long cracks run along the board. */
void weatherwood(vec3 colour, float metres) {
	CityPhoto wood = grain(${Z}, vGrain, metres);
	float tone = clamp(photoLight(wood.tone), 0.45, 1.5);
	float near = 1.0 - smoothstep(0.004, 0.02, fwidth(vGrain.y));
	vec2 at = vGrain + vWhose * vec2(17.0, 5.0);
	float crack = smoothstep(0.78, 0.9, cityNoise(at * vec2(1.7, 95.0)))
		* smoothstep(0.45, 0.7, cityNoise(at * vec2(2.3, 11.0) + 4.0));
	float fibre = cityNoise(at * vec2(5.0, 260.0)) - 0.5;
	skin.colour = colour * mix(0.78, 1.2, vWhose) * mix(1.0, tone, 0.6) * (1.0 + 0.3 * fibre * near);
	// Far off, cracks finer than a pixel are only a darker board.
	float fine = 1.0 - smoothstep(0.003, 0.009, fwidth(vGrain.y));
	skin.colour *= 1.0 - mix(0.05, 0.7 * crack, fine);
	// Feet wear the middle pale and brown, moss and dirt keep to the ends.
	skin.colour *= mix(vec3(0.82, 0.85, 0.8), vec3(1.1, 1.06, 1.0), wear(vBody.xz * 1.3));
	skin.rough = 0.9;
	skin.coat = 0.0;
	skin.lean = wood.lean * 0.5 + vec2(0.0, fibre * 0.12 * near);
}
`,Jt=`
void iron() {
	float rust = smoothstep(0.55, 0.75, wear(vBody.zy * 45.0 + vBody.xx * 31.0 + vSecond.w * 5.0));
	skin.colour = mix(vec3(0.22, 0.215, 0.21), vec3(0.13, 0.05, 0.02), rust * 0.7);
	skin.metal = 1.0 - rust;
	skin.rough = mix(0.42, 0.85, rust);
	skin.coat = 0.0;
}
void ropeSkin() {
	// Three strands laid to the right.
	float lay = fract(vGrain.x / 0.03 + vGrain.y / 0.05 * 1.5);
	float strand = 1.0 - pow(abs(lay * 2.0 - 1.0), 2.0);
	skin.colour = mix(vec3(0.16, 0.12, 0.075), vec3(0.42, 0.35, 0.24), strand) * (0.8 + 0.4 * wear(vGrain * 50.0));
	skin.rough = 0.95;
	skin.coat = 0.0;
	skin.lean = vec2(lay - 0.5) * 0.6;
}
void oar() {
	CityPhoto wood = grain(${Z}, vGrain, 1.4);
	skin.colour = vec3(0.33, 0.215, 0.115) * mix(vec3(1.0), wood.tone, 0.55);
	float bare = smoothstep(0.55, 0.75, wear(vGrain * vec2(3.0, 20.0) + vWhose * 9.0));
	skin.colour = mix(skin.colour, vec3(0.3, 0.24, 0.17) * photoLight(wood.tone), bare * 0.6);
	float wet = smoothstep(-0.95, -1.2, vBody.x) * vSecond.x;
	skin.colour *= 1.0 - 0.45 * wet;
	skin.rough = mix(mix(0.45, 0.75, bare), 0.15, wet);
	skin.coat = mix(0.4 * (1.0 - bare), 0.8, wet);
	skin.coatRough = 0.2;
	skin.lean = wood.lean * 0.16;
}
void bilge() {
	float a = uTime * 0.9 + vSecond.w * 40.0;
	skin.colour = vec3(0.022, 0.02, 0.011) * (0.7 + 0.6 * wear(vBody.xz * 5.0));
	skin.rough = 0.05;
	skin.coat = 0.0;
	skin.lean = 0.035 * vec2(sin(vBody.x * 17.0 + a) + sin(vBody.z * 9.0 - a * 1.3), cos(vBody.z * 13.0 + a * 1.1));
}
/** Coloured plastic after years outside: chalky on top, scratched where feet go, dirt in corners. */
void mould(vec3 colour) {
	float up = max(normalize(vUpward).y, 0.0);
	float old = wear(vBody.xz * 3.1 + vBody.yy * 2.0 + vSecond.w * 11.0);
	float grey = dot(colour, vec3(0.3, 0.6, 0.1));
	skin.colour = mix(colour, mix(vec3(grey), vec3(0.6), 0.35), (0.1 + 0.16 * old) * up);
	float mark = scratches(vBody.zx * vec2(1.0, 0.6) + vBody.yy, vSecond.w) + scratches(vBody.xz * vec2(1.3, 0.7), vSecond.w + 0.4);
	skin.colour = mix(skin.colour, skin.colour * 0.6 + 0.12, clamp(mark, 0.0, 1.0) * 0.35);
	float dirt = (1.0 - vShade) * 0.9 + smoothstep(0.62, 0.8, wear(vBody.xz * 8.0 + 3.0)) * 0.25 * up;
	skin.colour = mix(skin.colour, vec3(0.045, 0.04, 0.026), clamp(dirt, 0.0, 0.75) * 0.6);
	float rim = smoothstep(0.1, 0.0, vBody.y + 0.05 * (old - 0.5));
	skin.colour = mix(skin.colour, vec3(0.05, 0.055, 0.02), rim * 0.6);
	skin.rough = 0.38 + 0.3 * old * up;
	skin.coat = 0.35 * (1.0 - 0.6 * old);
	skin.coatRough = 0.16 + 0.2 * old;
	skin.lean = (vec2(cityNoise(vBody.xz * 7.0), cityNoise(vBody.zx * 7.0 + 5.0)) - 0.5) * 0.05;
}
void hut(vec3 colour) {
	CityPhoto wood = grain(${Z}, vGrain, 2.0);
	float peel = smoothstep(0.7, 0.78, wear(vGrain * vec2(5.0, 18.0) + vWhose * 20.0));
	skin.colour = mix(colour * mix(1.0, photoLight(wood.tone), 0.35), vec3(0.2, 0.17, 0.13), peel * 0.6);
	skin.rough = 0.72;
	skin.coat = 0.0;
	skin.lean = wood.lean * 0.7;
}
void shingle() {
	vec2 cell = vec2(vGrain.x / 0.12, vGrain.y / 0.15);
	float row = floor(cell.y);
	cell.x += cityHash(vec2(row, vWhose)) * 5.0;
	float id = cityHash(vec2(floor(cell.x), row) + vWhose * 77.0);
	vec2 in1 = fract(cell);
	float gap = smoothstep(0.0, 0.07, in1.x) * smoothstep(1.0, 0.93, in1.x) * smoothstep(0.0, 0.12, in1.y);
	// A course lies a little darker or lighter than the next, a single shingle only a shade.
	float course = cityHash(vec2(row, 3.0 + vWhose));
	float tone = 0.4 + 0.14 * course + 0.4 * (id - 0.5) + 0.3 * (wear(vBody.xz * 0.9) - 0.5);
	skin.colour = mix(vec3(0.06, 0.051, 0.036), vec3(0.17, 0.146, 0.106), tone) * mix(0.3, 1.0, gap);
	skin.colour *= 0.86 + 0.24 * smoothstep(0.0, 0.8, in1.y);
	// From the lake the courses are finer than the picture; there only their mean is left.
	float fine = clamp(fwidth(vGrain.y) / 0.15 * 1.6 - 0.2, 0.0, 1.0);
	skin.colour = mix(skin.colour, vec3(0.092, 0.079, 0.057) * (0.75 + 0.5 * wear(vBody.xz * 2.5)), fine);
	float moss = smoothstep(0.6, 0.8, wear(vBody.xz * 1.7 + 4.0));
	skin.colour = mix(skin.colour, vec3(0.05, 0.065, 0.02), moss * 0.6);
	skin.rough = 0.93;
	skin.coat = 0.0;
	skin.lean = (vec2(0.0, (0.5 - in1.y) * 0.5) + vec2(id - 0.5) * 0.12) * (1.0 - fine);
}
void signboard() {
	vec3 ink = texture2D(uPaper, vec2(vGrain.x, vGrain.y * 0.75)).rgb;
	skin.colour = ink * (0.85 + 0.2 * wear(vGrain * 30.0));
	skin.rough = 0.45;
	skin.coat = 0.3;
}
`,Q=e=>`stuff == ${Se[e]}`,Yt=`
int stuff = int(vStuff + 0.5);
skin = Skin(vec3(0.5), 0.6, 0.0, 0.0, 0.1, vec2(0.0));
if (${Q(`planks`)}) planks();
else if (${Q(`inside`)}) inside();
else if (${Q(`seat`)}) seat();
else if (${Q(`floor`)}) floorboards();
else if (${Q(`rail`)}) rail();
else if (${Q(`stem`)}) stem();
else if (${Q(`iron`)}) iron();
else if (${Q(`rope`)}) ropeSkin();
else if (${Q(`oar`)}) oar();
else if (${Q(`leather`)}) { skin.colour = vec3(0.05, 0.026, 0.014) * (0.7 + 0.6 * wear(vGrain * 90.0)); skin.rough = 0.6; }
else if (${Q(`bilge`)}) bilge();
else if (${Q(`mould`)}) mould(vPaint.rgb);
else if (${Q(`second`)}) mould(vSecond.rgb);
else if (${Q(`under`)}) { bottomPaint(vBody.y); waterside(); }
else if (${Q(`arch`)}) {
	mould(vPaint.rgb);
	float ink = inkOf(vBody, vec2(0.52, 0.32), sign(vBody.x)) * step(0.05, abs(vBody.x));
	skin.colour = mix(skin.colour, vec3(0.012), ink * (1.0 - 0.6 * smoothstep(0.62, 0.75, wear(vBody.zy * 50.0))));
}
else if (${Q(`rubber`)}) { skin.colour = vec3(0.018) * (0.8 + 0.7 * wear(vBody.zy * 20.0)); skin.rough = 0.7; }
else if (${Q(`jetty`)}) weatherwood(vec3(0.235, 0.2, 0.158), 1.0);
else if (${Q(`post`)}) {
	weatherwood(vec3(0.2, 0.18, 0.15), 1.0);
	float wet = smoothstep(0.16, 0.02, vCity.y + 20.5 + 0.06 * wear(vBody.xz * 20.0));
	skin.colour = mix(skin.colour, vec3(0.018, 0.024, 0.009), wet * 0.85);
	skin.rough = mix(skin.rough, 0.25, wet);
}
else if (${Q(`hut`)}) hut(vec3(0.33, 0.37, 0.29));
else if (${Q(`white`)}) hut(vec3(0.66, 0.65, 0.6));
else if (${Q(`shingle`)}) shingle();
else if (${Q(`sign`)}) signboard();
else if (${Q(`dark`)}) { skin.colour = vec3(0.012, 0.011, 0.01); skin.rough = 0.8; }
else { skin.colour = mix(vec3(0.62, 0.6, 0.55), vec3(0.42, 0.022, 0.02), step(0.5, fract(vGrain.x / 0.3))) * (0.85 + 0.3 * wear(vGrain * 9.0)); skin.rough = 0.95; }
diffuseColor.rgb = skin.colour;
`,Xt=qt+Jt,$={wide:1280,high:768,digit:128,row:192};function Zt(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=$.wide,e.height=$.high;let n=e.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,e.width,e.height),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`bold 176px Arial, "Liberation Sans", sans-serif`;for(let e=0;e<10;e++)n.fillText(`${e}`,(e+.5)*$.digit,$.row/2+8,$.digit-14);Qt(n,$.row,$.wide,$.high-$.row);let r=new f(e);return r.colorSpace=t,r.minFilter=s,r.anisotropy=8,r}function Qt(e,t,n,r){e.fillStyle=`#1f3a2c`,e.fillRect(0,t,n,r),e.strokeStyle=`#e9e4d2`,e.lineWidth=6,e.strokeRect(22,t+22,n-44,r-44),e.fillStyle=`#efead9`,e.font=`bold 200px Georgia, "Liberation Serif", serif`,e.fillText(`Bootsverleih`,n/2,t+170,n-130),e.font=`84px Georgia, "Liberation Serif", serif`,e.fillText(`Ruderboote  ·  Tretboote`,n/2,t+338,n-130),e.font=`58px Georgia, "Liberation Serif", serif`,e.fillText(`Bitte am Steg warten, wir helfen beim Einsteigen.`,n/2,t+456,n-130)}var $t=class{data;texture;constructor(e){let t=Math.max(Math.ceil(e*2/128),1);this.data=new Float32Array(128*t*4),this.texture=new p(this.data,128,t,r,n),this.texture.minFilter=this.texture.magFilter=m,this.texture.needsUpdate=!0}put(e,t,n,r,i){this.data.set([...t,n,...r,i],e*8),this.texture.needsUpdate=!0}};function en(e){let t=new o({roughness:.5,metalness:0,clearcoat:1});ce(t,{soak:.18,film:.12,head:`${se}\n${Kt}\n${Xt}`,colour:Yt,rough:`roughnessFactor = skin.rough;`});let n={value:Zt()},r=t.onBeforeCompile.bind(t);t.onBeforeCompile=(t,i)=>{r(t,i),Object.assign(t.uniforms,oe,{uCards:{value:e.texture},uPaper:n}),ae(i),t.vertexShader=t.vertexShader.replace(`#include <batching_pars_vertex>`,`#include <batching_pars_vertex>\n${Wt}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${Gt}`).replace(`vCity = (modelMatrix * cityAt).xyz;`,`cityAt = batchingMatrix * cityAt;
				cityUp = mat3(batchingMatrix) * cityUp;
				vCity = (modelMatrix * cityAt).xyz;
				vEye = -mvPosition.xyz;`);let a=(e,n)=>{t.fragmentShader=t.fragmentShader.replace(`#include <${e}>`,`#include <${e}>\n${n}`)};a(`metalnessmap_fragment`,`metalnessFactor = skin.metal * (1.0 - cityLying);`),a(`normal_fragment_maps`,`normal = cityLean(normal, skin.lean, vGrain, -vViewPosition);`),a(`lights_physical_fragment`,`material.clearcoat = skin.coat * (1.0 - cityLying);
			material.clearcoatRoughness = clamp(skin.coatRough, 0.05, 1.0);
			// Light goes from the varnish into the wood without a second mirror between them.
			material.specularColor *= 1.0 - 0.7 * material.clearcoat;`),a(`aomap_fragment`,`reflectedLight.indirectDiffuse *= mix(vec3(1.0, 0.88, 0.76), vec3(1.0), vShade) * vShade;
			// The lake throws the sky's light up at the flanks.
			vec3 boatOut = inverseTransformDirection(normal, viewMatrix);
			float boatLow = smoothstep(0.9, 0.1, vCity.y + 20.5) * step(0.999, vShade);
			reflectedLight.indirectDiffuse *= 1.0 + 1.9 * boatLow * smoothstep(0.45, -0.25, boatOut.y);
			// All around stand trees and paths: only what looks well up mirrors the blue sky.
			vec3 boatBack = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
			vec3 boatSky = vShade * vShade * mix(vec3(0.62, 0.5, 0.34), vec3(1.0), smoothstep(0.1, 0.55, boatBack.y));
			// Inside, a flat look over a bench meets the other side of the boat and not the sky.
			boatSky *= mix(1.0, smoothstep(0.12, 0.62, boatBack.y), step(vShade, 0.995));
			reflectedLight.indirectSpecular *= boatSky;
			#ifdef USE_CLEARCOAT
				clearcoatSpecularIndirect *= boatSky;
			#endif`)};let i=t.customProgramCacheKey();return t.customProgramCacheKey=()=>`boats ${i}`,t}var tn={row:()=>[Vt(!0),Vt(!1)],pedal:()=>[nt(!0),nt(!1)],oar:()=>[kt(!0),kt(!1)],cranks:()=>[Qe()],tiller:()=>[$e()],hire:()=>[bt()]},nn={row:[26,900,60],pedal:[26,900,60],oar:[22,260,26],cranks:[30,30,0],tiller:[30,30,0],hire:[900,900,260]},rn=class{object=new i;cards;mesh;lids;bellies;ids=new Map;kinds=[];unshaded=new Set;open=0;constructor(t,n){let r=Object.entries(tn).map(([e,t])=>({name:e,geometries:t().map(e=>e.build())})),i=r.flatMap(e=>e.geometries),a=i.reduce((e,t)=>e+t.attributes.position.count,0),o=i.reduce((e,t)=>e+t.index.count,0);this.cards=new $t(t),this.mesh=new u(t,a,o,en(this.cards));for(let{name:e,geometries:t}of r){this.ids.set(e,t.map(e=>this.mesh.addGeometry(e)));for(let e of t)e.dispose()}let{mesh:s}=this;s.name=`boats`,s.sortObjects=!1,s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.renderOrder=-2,this.shade(),this.lids=new l(an(Ut()),new c({side:2}),n),this.lids.material.colorWrite=!1,this.lids.instanceMatrix.setUsage(e),this.lids.frustumCulled=!1,this.lids.renderOrder=-1,this.lids.name=`lids`;let d=new c({color:1182215});this.bellies=new l(an(Ht()),d,n),this.bellies.instanceMatrix=this.lids.instanceMatrix,this.bellies.frustumCulled=!1,this.bellies.renderOrder=-2,this.bellies.name=`bellies`,this.object.add(s,this.lids,this.bellies)}shade(){let{mesh:e,unshaded:t}=this,n=e.onBeforeShadow;e.onBeforeShadow=(...r)=>{for(let n of t)e.setVisibleAt(n,!1);n.apply(e,r);for(let n of t)e.setVisibleAt(n,!0)}}seen(){let e=this.kinds.filter((e,t)=>this.mesh.getVisibleAt(t)).length;return{drawn:e,shaded:e-this.unshaded.size}}add(e,t=[0,0,0],n=0,r=[0,0,0],i=0){let a=this.mesh.addInstance(this.ids.get(e)[0]);return this.kinds[a]=e,this.cards.put(a,t,n,r,i),a}put(e,t,n){let r=this.kinds[e],[i,a,o]=nn[r];if(n>=a){this.hide(e);return}this.mesh.setVisibleAt(e,!0),n<o?this.unshaded.delete(e):this.unshaded.add(e);let s=this.ids.get(r);this.mesh.setGeometryIdAt(e,s[n<i?0:s.length-1]),this.mesh.setMatrixAt(e,t)}hide(e){this.mesh.setVisibleAt(e,!1),this.unshaded.delete(e)}cover(e){this.open<this.lids.instanceMatrix.count&&this.lids.setMatrixAt(this.open++,e)}done(){this.lids.count=this.bellies.count=this.open,this.lids.instanceMatrix.needsUpdate=!0,this.open=0}dispose(){this.mesh.material.dispose(),this.mesh.dispose(),this.cards.texture.dispose();for(let e of[this.lids,this.bellies])e.geometry.dispose(),e.material.dispose(),e.dispose()}};function an(e){let t=e.length/2,n=new a;n.setAttribute(`position`,new d(new Float32Array(e.flat()),3));let r=[];for(let n=0;n+1<t;n++){let[t,i]=[e.length-1-n,e.length-2-n];r.push(n,n+1,t,n+1,i,t)}return n.setIndex(r),n}export{pe as C,xe as S,E as _,dt as a,O as b,We as c,Ge as d,Ke as f,je as g,N as h,Dt as i,I as l,P as m,Tt as n,_t as o,M as p,Et as r,ut as s,rn as t,Ve as u,Ae as v,fe as w,k as x,T as y};