import{Dn as e,G as t,K as n,On as r,Qn as i,Tt as a,V as o,mt as s,o as c,pt as l,yt as u}from"./Dy7uKZee.js";import{n as d,r as f}from"./1K2FOMlY.js";import{Dt as p,Tt as m}from"./CxnFvcqY.js";import{r as h}from"./B07A6rjk.js";import{c as g,i as _,l as ee,n as v,t as te,u as ne}from"./Ds6Mo1Kn.js";import{n as y}from"./BFBOI09N.js";import{o as re,r as ie}from"./wtxdwMbU.js";import{s as b,t as x}from"./BiaChjX2.js";import{n as ae}from"./CUx_NUg_.js";var S={plain:0,tint:1,trim:2,lamp:3,red:4,amber:5,green:6,stop:7,walk:8,glass:9,sign:10,poster:11,wood:12,striped:13,goods:14,stair:15},C={colour:9409430,gloss:.62,metal:1},w={colour:2369322,gloss:.45,metal:.3},T={colour:2043432,gloss:.5,metal:.2},E={colour:9069113,code:S.wood,gloss:.25},oe={colour:0x9fb4b8,code:S.glass,gloss:.95},D={colour:1513498,gloss:.12},O={colour:0xe8e8e4,gloss:.4},k={colour:0xf4efe2,code:S.lamp,gloss:.7};function A(e,{colour:t,code:n=0,gloss:r=.1,metal:i=0}){let a=[n,Math.round(r*31),i];return e.with(t,a)}var se={mast:8.6,candelabra:4.35,cluster:4.6,hung:0};function ce(e){let t=A(new m,C),n=e?10:5;return t.turned([0,0,0],[[.13,0],[.13,.9],[.1,1],[.055,8.6],[0,8.62]],n),t.tube([[0,8.35,0],[0,8.75,-.35],[0,8.86,-1.25]],.035,e?6:4),t.box([0,8.86,-1.6],[.3,.09,.82]),e&&A(t,w).box([0,.62,.128],[.1,.34,.02]),A(t,k).box([0,8.808,-1.62],[.22,.02,.62]),t}function j(e,t,n,r=1){let i=n?6:4,[a,o,s]=t,c=(e,t)=>({points:p([a,o+t*r,s],e*r,e*r,i,2)});if(A(e,k).loft([c(.115,0),c(.185,.44)]),A(e,T).loft([c(.02,-.12),c(.13,-.02),c(.125,.01)]),e.loft([c(.215,.43),c(.2,.47),c(.08,.6),c(.05,.66),c(0,.76)]),n)for(let t=0;t<i;t++){let n=t/i*Math.PI*2,[c,l]=[Math.cos(n)*r,Math.sin(n)*r];e.tube([[a+l*.117,o,s+c*.117],[a+l*.188,o+.44*r,s+c*.188]],.01,3,!1)}}function le(e){let t=A(new m,T),n=e?12:6,r=[[.25,0],[.25,.14],[.2,.2],[.17,.5],[.19,.72],[.13,.8],[.085,1],[.07,2.2],[.09,2.26],[.058,2.34],[.045,3.75],[.085,3.82],[.05,3.9],[.03,4.1]];t.turned([0,0,0],e?r:r.filter((e,t)=>t%3==0||t===13),n);for(let n of[-1,1])A(t,T).tube([[0,3.3,0],[n*.2,3.22,0],[n*.42,3.36,0],[n*.5,3.6,0]],.022,e?6:3),j(t,[n*.5,3.72,0],e,.86);return j(t,[0,4.2,0],e),t}function ue(e){let t=A(new m,w);t.turned([0,0,0],[[.11,0],[.11,.7],[.075,.75],[.06,4.9],[0,4.95]],e?10:5);for(let n=0;n<4;n++){let r=n/4*Math.PI*2+.4,[i,a]=[Math.cos(r),Math.sin(r)],o=4.2+n%2*.42;A(t,w).tube([[0,o,0],[a*.5,o,i*.5]],.022,4),t.turned([a*.55,o,i*.55],[[.2,.06],[.2,.11],[.06,.16],[0,.17]],e?12:6),A(t,k).turned([a*.55,o,i*.55],[[0,-.09],[.13,-.07],[.19,0],[.19,.06]],e?12:6)}return t}function de(e){let t=A(new m,w);return t.tube([[0,0,0],[0,-.25,0]],.015,4),t.turned([0,-.56,0],[[.27,0],[.26,.05],[.11,.24],[.07,.34],[0,.35]],e?12:6),A(t,k).turned([0,-.56,0],[[0,-.1],[.14,-.08],[.22,0]],e?12:6)}function fe(){let e=Array.from({length:7},(e,t)=>{let n=t/6-.5;return[n,(.25-n*n)*-.9+.225,0]});return A(new m,w).tube(e,.012,3,!1)}var pe={colour:0xffffff,code:S.tint,gloss:.6};function me(e){let t=new m,[n,r]=[[0,.34,-.56],[0,.34,.5]],i=e?16:8;for(let a of[n,r]){A(t,D).wheel(a,.335,.017,i),A(t,C);for(let n=0;n<(e?5:2);n++){let r=n/(e?5:2)*Math.PI,[i,o]=[Math.cos(r)*.32,Math.sin(r)*.32];t.tube([[0,a[1]+o,a[2]+i],[0,a[1]-o,a[2]-i]],.0035,3,!1)}}let[a,o,s]=[[0,.3,.08],[0,.82,.24],[0,.78,-.38]];A(t,pe);let c=.017,l=e?5:3;if(t.tube([a,o],c,l).tube([a,s],.02,l).tube([o,s],c,l),t.tube([a,r],.011,l).tube([[0,.76,.22],r],.009,l),t.tube([[0,.86,-.41],[0,.6,-.47],n],.014,l),A(t,C).tube([s,[0,1.02,-.36]],.011,l),t.tube([[-.29,1.02,-.22],[-.2,1.05,-.34],[.2,1.05,-.34],[.29,1.02,-.22]],.012,l),t.tube([[0,.82,.24],[0,.93,.28]],.012,l),A(t,D).box([0,.96,.3],[.15,.05,.26]),!e)return t;t.box([0,.31,.08],[.24,.025,.07]);for(let e of[-.29,.29])t.tube([[e,1.02,-.24],[e,1.01,-.12]],.016,5);A(t,{colour:1842463,gloss:.4});for(let e of[n,r]){let n=Array.from({length:6},(t,n)=>{let r=.25+n/5*2.4;return[0,e[1]+Math.sin(r)*.37,e[2]+Math.cos(r)*.37]});t.tube(n,.02,3,!1)}return A(t,C).box([0,.72,.5],[.13,.015,.32])}function he(e){return A(new m,C).tube([[0,0,-.38],[0,.72,-.38],[0,.82,-.28],[0,.82,.28],[0,.72,.38],[0,0,.38]],.024,e?7:4)}var M=(e,t)=>({colour:t,code:e,gloss:.85}),N={colour:1844258,gloss:.4};function ge(e,[t,n,r],i,a,o){let s=Array.from({length:o},(e,s)=>{let c=s/o*Math.PI*2*a;return[t+Math.cos(c)*i,n+Math.sin(c)*i,r]});e.cap({points:s},!0)}function P(e,[t,n,r],i){A(e,N).box([t,n,r],[.34,.98,.2]),[[S.red,0xff2a1a],[S.amber,0xffa011],[S.green,1695882]].forEach(([a,o],s)=>{let c=n+.31-s*.31;if(A(e,M(a,o)),ge(e,[t,c,r+.103],.1,1,i?12:6),!i)return;A(e,N);let l=e=>Array.from({length:7},(n,i)=>{let a=i/6*Math.PI;return[t+Math.cos(a)*.12,c+Math.sin(a)*.12,r+.1+e]}),[u,d]=[l(0),l(.17)];for(let t=0;t<6;t++)e.quad(u[t],d[t],d[t+1],u[t+1]),e.quad(u[t+1],d[t+1],d[t],u[t])})}function F(e,t,n){for(let r of[-1,1]){let i=r*.2;A(e,N).box([i,t,0],[.2,.62,.3]),[[S.stop,0xff2a1a,.15],[S.walk,1695882,-.15]].forEach(([i,a,o])=>{A(e,M(i,a));let s=r*.303,c=Array.from({length:n?12:6},(e,i,a=n?12:6)=>{let c=i/a*Math.PI*2*-r;return[s,t+o+Math.sin(c)*.1,Math.cos(c)*.1]}),l=c.length;for(let t=1;t+1<l;t++)e.face(c[0],c[t],c[t+1])})}}function _e(e){let t=A(new m,C);return t.turned([0,0,0],[[.075,0],[.075,3.5],[0,3.52]],e?9:5),P(t,[0,2.95,.19],e),F(t,2.35,e),e&&A(t,{colour:0xd9b400,gloss:.4}).box([.08,1.05,0],[.09,.16,.12]),t}function ve(e){let t=A(new m,C);return t.turned([0,0,0],[[.11,0],[.09,5.4],[0,5.42]],e?9:5),t.tube([[0,5.2,0],[-1.2,5.55,0],[-4.4,5.6,0]],[.07,.06,.045],e?7:4),P(t,[-4.1,5.35,.14],e),P(t,[0,2.95,.22],e),F(t,2.35,e),t}var ye={colour:0xa8875a,gloss:.25},be={colour:0xffffff,code:S.tint,gloss:.08},xe={colour:0xffffff,code:S.goods,gloss:.3};function Se(e){let t=A(new m,w),n=e?14:7;return t.turned([0,0,0],[[.22,0],[.2,.02],[.03,.05],[.03,.7]],e?8:4),A(t,{colour:0xb9a98f,gloss:.5}),t.turned([0,0,0],[[.33,.7],[.35,.715],[.35,.73],[0,.735]],n),e?(A(t,{colour:0xe9e5da,gloss:.7}).turned([.1,.735,.08],[[.035,0],[.04,.07],[0,.07]],7),t.turned([-.12,.735,-.1],[[.06,0],[.09,.012],[0,.014]],8)):t}function Ce(e){let t=A(new m,ye);t.box([0,.45,0],[.42,.035,.42]);let n=Array.from({length:e?7:3},(t,n,r=e?6:2)=>{let i=(n/r-.5)*1.7;return[Math.sin(i)*.24,0,.02+Math.cos(i)*.22]});for(let e=0;e+1<n.length;e++){let[r,i]=[n[e],n[e+1]],[a,o]=[.56,.86],s=(e,t)=>[e[0],t,e[2]];t.quad(s(r,a),s(i,a),s(i,o),s(r,o)),t.quad(s(i,a),s(r,a),s(r,o),s(i,o))}A(t,C);for(let e of[-.18,.18])t.tube([[e,0,-.2],[e,.45,-.17]],.011,3,!1),t.tube([[e,0,.24],[e,.45,.17],[e,.84,.22]],.011,3,!1);return t}function we(e){let t=A(new m,C);t.turned([0,0,0],[[.28,0],[.28,.07],[.03,.09],[.025,2.75],[0,2.78]],e?8:5);let n=(e,t)=>({points:p([0,t,0],e,e,8,9,Math.PI/8)});return A(t,be).loft([n(1.46,2.02),n(1.48,2.2),n(.8,2.48),n(0,2.74)]),t.loft([n(0,2.72),n(.8,2.46),n(1.47,2.18),n(1.45,2.02)])}function Te(e){let t=A(new m,{...E,colour:0xa97a3f});t.box([0,.76,0],[2.2,.035,.55]);for(let e of[-.6,.6])t.box([0,.45,e],[2.2,.035,.26]);A(t,{colour:2902579,gloss:.4});for(let e of[-.75,.75]){t.box([e,.38,0],[.04,.74,.42]);for(let n of[-.6,.6])t.box([e,.22,n],[.04,.44,.2])}if(!e)return t;for(let[e,n]of[[-.8,.12],[-.3,-.14],[.25,.1],[.75,-.1]])A(t,{colour:0xd08a1c,gloss:.8}).turned([e,.778,n],[[.045,0],[.05,.15]],7),A(t,{colour:0xf6efdf,gloss:.3}).turned([e,.778,n],[[.05,.15],[.048,.18],[0,.185]],7);return t}function Ee(e){let t=A(new m,{colour:0xffffff,code:S.striped,gloss:.08}),[n,r,i]=[2.75,2.2,1.98],a=e?8:2;for(let e=0;e<a;e++){let[o,s]=[-1.2+2.4/a*e,-1.2+2.4/a*(e+1)];t.quad([s,r,-1.3],[o,r,-1.3],[o,n,0],[s,n,0]),t.quad([o,r-.01,-1.3],[s,r-.01,-1.3],[s,n-.01,0],[o,n-.01,0]),t.quad([s,i,-1.31],[o,i,-1.31],[o,r,-1.3],[s,r,-1.3]),t.quad([o,i,-1.3],[s,i,-1.3],[s,r,-1.29],[o,r,-1.29])}A(t,{...E,colour:5204810}).box([0,.42,-.42],[2.2,.84,.6]);let o=e?5:2;for(let e=0;e<2;e++)for(let n=0;n<o;n++){let r=-1.1+2.2/o*(n+.5),[i,a]=[.9-e*.36,-.42-e*.52];A(t,E).box([r,i,a],[2.2/o-.03,.14,.42]),A(t,xe).loft([{points:p([r,i+.06,a],1.02/o,.19,8,5)},{points:p([r,i+.13,a],.8/o,.14,8,4)},{points:p([r,i+.15,a],0,0,8)}])}return A(t,E).box([0,.25,-.94],[2.2,.5,.4])}function De(e){let t=A(new m,{colour:5919048,gloss:.2}),n=e?10:6;return t.turned([0,0,0],[[.24,0],[.32,.46],[.28,.47],[0,.44]],n),A(t,{colour:3099174,gloss:.2}),t.turned([0,.4,0],[[.1,0],[.34,.22],[.4,.5],[.24,.8],[0,.92]],n)}var I=(e,t,n,r)=>A(e,t).loft([{points:p([0,0,0],n,n,3)},{points:p([0,r,0],n*.7,n*.7,3)}]);function Oe(){return A(I(new m,C,.1,8.7).box([0,8.86,-.95],[.16,.08,1.9]),k).box([0,8.8,-1.62],[.22,.02,.62])}function ke(){let e=I(new m,T,.12,4.2);return A(e,k).box([0,4.45,0],[.28,.5,.28]),A(e,k).box([0,3.95,0],[1.25,.36,.2])}function Ae(){return A(I(new m,w,.1,4.9),k).box([0,4.3,0],[1.1,.16,.3]).box([0,4.65,0],[.3,.16,1.1])}var je={colour:0xffffff,code:S.tint,gloss:.08};function Me(){let e=(e,t)=>({points:p([0,t,0],e,e,6,9)});return A(I(new m,C,.03,2.7),je).loft([e(1.46,2.05),e(0,2.74)])}function Ne(){let e=A(new m,{colour:0xffffff,code:S.striped,gloss:.08});return e.quad([1.2,1.98,-1.3],[-1.2,1.98,-1.3],[-1.2,2.2,-1.3],[1.2,2.2,-1.3]),e.quad([1.2,2.2,-1.3],[-1.2,2.2,-1.3],[-1.2,2.75,0],[1.2,2.75,0]),A(e,{...E,colour:5204810}).box([0,.42,-.6],[2.2,.84,.9]),A(e,{colour:0xffffff,code:S.goods,gloss:.3}).box([0,.92,-.6],[2.1,.14,.8])}function Pe(){let e=A(new m,{...E,colour:0xa97a3f});return e.box([0,.76,0],[2.2,.05,.55]),e}var Fe={colour:0xf2b705,gloss:.55},L={colour:4869714,gloss:.4,metal:.4};function Ie(e){let t=A(new m,E),n=e?4:1;for(let r=0;r<n;r++){let i=.42/n;t.box([0,.44,-.2+i*(r+.5)],[1.8,.035,i*(e?.82:1)])}for(let n=0;n<(e?3:1);n++){let r=e?.58+n*.125:.7;t.box([0,r,.255+(r-.5)*.22],[1.8,e?.1:.34,.03])}A(t,w);for(let e of[-.72,.72])t.box([e,.21,-.16],[.05,.42,.05]),t.box([e,.21,.2],[.05,.42,.05]),t.box([e,.41,.02],[.05,.035,.44]),t.tube([[e,.42,.21],[e,.9,.34]],.022,4);return t}function Le(e){let t=A(new m,L),n=e?14:7;t.turned([0,0,0],[[.2,.04],[.21,.08],[.21,.8],[.19,.82],[.18,.78],[0,.76]],n),A(t,w).turned([0,0,0],[[.215,.94],[.22,.97],[.12,1.03],[0,1.04]],n);for(let e of[.5,2.6,4.7])t.tube([[Math.sin(e)*.19,.78,Math.cos(e)*.19],[Math.sin(e)*.19,.96,Math.cos(e)*.19]],.012,3,!1);return t}function Re(e){let t=A(new m,{colour:3356474,gloss:.5,metal:.5}),n=e?10:5;return t.turned([0,0,0],[[.055,0],[.055,.8],[.065,.82],[.065,.86],[.04,.91],[0,.92]],n),A(t,O).turned([0,0,0],[[.0565,.66],[.0565,.74]],n)}function ze(e){let t=A(new m,{colour:0xa32222,gloss:.5}),n=e?12:6;t.turned([0,0,0],[[.16,0],[.16,.06],[.1,.1],[.095,.8],[.12,.84],[.12,.92],[.07,1.02],[0,1.05]],n),A(t,C);for(let n of[-1,1])t.tube([[n*.08,.66,0],[n*.18,.64,0]],[.05,.055],e?8:5);return t}function Be(){return A(new m,{colour:3882045,gloss:.35,metal:.5}).cap({points:p([0,.012,0],.13,.19,10,2.6)},!0)}function Ve(e){let t=A(new m,L).box([0,.35,0],[.12,.7,.12]);return A(t,Fe).box([0,1.02,0],[.5,.72,.36]),t.loft([{points:p([0,1.38,0],.25,.18,12,9)},{points:p([0,1.43,0],.22,.15,12,7)},{points:p([0,1.45,0],0,0,12)}]),e?(A(t,w).box([0,1.25,-.181],[.34,.035,.01]),A(t,O).box([0,.98,-.181],[.2,.14,.008]),A(t,w).tube([[-.07,1.11,-.184],[.02,1.14,-.184],[.08,1.11,-.184],[.02,1.09,-.184]],.008,3)):t}function He(){let e=A(new m,{colour:3095109,gloss:.5,metal:.3});return e.box([0,1.12,0],[.82,2.24,.12]),A(e,{colour:2381992,gloss:.5,code:S.sign}),e.box([0,2.02,-.005],[.78,.3,.125]),A(e,{colour:0xd9dccf,code:S.poster,gloss:.85}),e.box([0,1.25,-.004],[.68,1.1,.126])}function Ue(e){let t=A(new m,{colour:7303272,gloss:.3}),n=e?24:10;return t.turned([0,0,0],[[.72,0],[.72,.42],[.66,.48]],n),A(t,{colour:0xcfc8b8,code:S.poster,gloss:.3}),t.turned([0,0,0],[[.64,.48],[.64,3.1]],n),A(t,{colour:3753020,gloss:.4}),t.turned([0,0,0],[[.65,3.08],[.8,3.16],[.8,3.26],[.5,3.46],[.16,3.6],[0,3.86]],n)}function R(e,t){return A(e,C).turned([0,0,0],[[.045,0],[.045,t],[0,t+.01]],7)}var z=(e,t,n)=>{for(let r of[-.055,.055])e.tube(t.map(([e,t])=>[r<0?-e:e,t,r]),n,4);return e},B={colour:0xf4f4f0,gloss:.4,code:S.sign};function We(){let e=R(new m,3.2);return A(e,{colour:741026,gloss:.5,code:S.sign}).box([0,3.55,0],[.75,.75,.1]),z(A(e,B),[[-.17,3.77,0],[-.17,3.5,0],[-.12,3.39,0],[0,3.34,0],[.12,3.39,0],[.17,3.5,0],[.17,3.77,0]],.045)}function Ge(){let e=R(new m,3.15);A(e,{colour:690748,gloss:.5,code:S.sign});let t=e=>Array.from({length:18},(t,n)=>{let r=n/18*Math.PI*2;return[Math.cos(r)*.4,3.55+Math.sin(r)*.4,e]});return e.loft([{points:t(-.05).reverse()},{points:t(.05).reverse()}]),e.cap({points:t(.05)},!0).cap({points:t(-.05).reverse()},!0),z(A(e,B),[[.15,3.7,0],[.07,3.77,0],[-.07,3.77,0],[-.15,3.69,0],[-.1,3.59,0],[.1,3.51,0],[.15,3.41,0],[.07,3.33,0],[-.07,3.33,0],[-.15,3.4,0]],.04)}function Ke(){let e=R(new m,2.7);A(e,{colour:0xf3c200,gloss:.5});let t=e=>Array.from({length:14},(t,n)=>{let r=n/14*Math.PI*2;return[Math.cos(r)*.25,2.62+Math.sin(r)*.25,e]});e.loft([{points:t(-.02).reverse()},{points:t(.02).reverse()}]),e.cap({points:t(.02)},!0).cap({points:t(-.02).reverse()},!0),A(e,{colour:879416,gloss:.5});for(let t of[-.075,.075])e.box([t,2.62,0],[.045,.27,.052]);return e.box([0,2.62,0],[.13,.045,.052]),A(e,{colour:1858214,gloss:.4}).box([0,2.26,0],[.5,.16,.03]),A(e,O).box([0,1.55,0],[.4,.6,.03]),e}function qe(e){let t=A(new m,{colour:3817284,gloss:.5,metal:.6});t.box([0,2.45,.1],[4.2,.12,1.5]);for(let e of[-1.95,1.95])t.box([e,1.2,.72],[.07,2.4,.07]),t.box([e,1.2,-.35],[.07,2.4,.07]);A(t,oe);let n=e?3:1;for(let e=0;e<n;e++)t.box([-1.95+3.9/n*(e+.5),1.25,.72],[3.9/n-.06,1.95,.015]);t.box([-1.95,1.25,.2],[.015,1.95,.95]),A(t,{colour:0xe6e2d6,code:S.sign,gloss:.8}).box([2,1.3,.18],[.12,1.75,1.18]),A(t,{colour:1858214,code:S.sign,gloss:.5}).box([0,2.45,-.655],[2.4,.16,.02]),A(t,E).box([-.4,.46,.5],[2.4,.05,.34]),A(t,w);for(let e of[-1.4,.6])t.box([e,.22,.5],[.05,.44,.28]);return t}var V={at:1.72,wide:.6,tall:.72};function Je(){return A(new m,{colour:2106922,code:S.stair,gloss:.9}).box([0,V.at,0],[V.wide,V.tall,.014])}var H=(e,t,n,r,i)=>({points:p([0,e,t],n,r,i,2)});function Ye(e){let t=e?10:6,n=A(new m,{colour:0xffffff,code:S.tint,gloss:.12});n.loft([H(0,.03,.075,.105,t),H(.06,.035,.09,.115,t),H(.13,.02,.075,.09,t),H(.2,-.015,.055,.062,t),H(.245,-.03,.036,.04,t)]),n.loft([H(.235,-.045,.018,.024,t),H(.255,-.05,.044,.05,t),H(.285,-.048,.05,.052,t),H(.315,-.04,.036,.036,t),H(.325,-.036,.006,.006,t)]);for(let t of[-1,1]){let[r,i,a]=[[t*.012,.312,-.045],[t*.044,.3,-.045],[t*.035,.352,-.04]];n.face(r,i,a).face(a,i,r);let o=[[t*.032,.15,-.05],[t*.03,.012,-.075]];n.tube(o,[.024,.017],e?6:4)}return n.tube([[.04,.02,.12],[.11,.018,.07],[.115,.016,-.03],[.05,.014,-.1]],[.02,.018,.016,.009],e?6:4)}var U=(e,t,n,r,i,a)=>({make:e,fine:t,seen:n,room:r,reach:i,speck:a}),W={mast:U(ce,45,900,.5,9,Oe),candelabra:U(le,30,600,.6,5,ke),cluster:U(ue,30,600,.5,5,Ae),hung:U(de,30,420,0,1),wire:U(fe,60,160,0,12),bench:U(Ie,22,260,1.1,1.2),bin:U(Le,18,220,.5,1.1),bollard:U(Re,14,170,.4,1),hydrant:U(ze,16,200,.4,1.1),lid:U(Be,30,45,0,.3),postbox:U(Ve,20,260,.6,1.5),info:U(He,30,320,.7,2.3),column:U(Ue,35,500,1.2,4),signU:U(We,60,500,.4,4),signS:U(Ge,60,500,.4,4),signH:U(Ke,30,260,.4,3),shelter:U(qe,40,500,1.6,3),signal:U(_e,26,320,.5,3.6),signalArm:U(ve,30,420,.5,6),bike:U(me,11,100,0,1),hoop:U(he,12,80,0,.9),table:U(Se,14,260,.4,.8),chair:U(Ce,14,180,.2,.9),parasol:U(we,30,900,.2,3,Me),beerset:U(Te,18,400,1.2,1.4,Pe),counter:U(Ee,26,420,1.2,3,Ne),tub:U(De,20,300,.4,1.4),stair:U(Je,1,170,0,2.2),cat:U(Ye,9,60,0,.4)},G=Object.keys(W),K=(e,t,n,r={})=>({kind:e,x:t,z:n,y:0,heading:0,long:1,tint:0xffffff,trim:0xffffff,extra:0,summer:!1,...r}),q=1024;function Xe({loop:e,home:t},{start:n}){let r=e.count*e.step;return{every:Math.round(r/e.pace),at:((t-n)%r+r)%r/e.pace}}function Ze(e,t,n,r){let{at:i,out:a,sill:o}=e,[s,c]=[i[0]+a[0]*.112,i[1]+a[1]*.112],l={y:o-t(s,c),heading:Math.atan2(a[0],-a[1])},{every:u,at:d}=Xe(n,r);return K(`stair`,s,c,{...l,trim:Math.round(d)+u*q,extra:r.rank})}var J=`vec3(1.0, 0.64, 0.33)`,Qe=`
float lensLit(int code, float plan, float time) {
	bool alone = plan >= 2000.0;
	plan = mod(plan, 2000.0);
	bool side = plan >= 1000.0;
	float t = mod(time + mod(plan, 1000.0), 80.0);
	float start = side ? ${(43+b).toFixed(1)} : 0.0;
	float green = side ? 27.0 : alone ? 52.0 : 40.0;
	bool go = t >= start && t < start + green;
	bool amber = t >= start + green && t < start + green + 3.0;
	bool ready = !go && mod(start - t, 80.0) <= 1.0;
	if (code == ${S.green}) return go ? 1.0 : 0.0;
	if (code == ${S.amber}) return amber || ready ? 1.0 : 0.0;
	if (code == ${S.red}) return !go && !amber ? 1.0 : 0.0;
	float free = side ? 0.0 : 43.0 + (alone ? 12.0 : 0.0);
	float last = side ? ${(43+b).toFixed(1)} : 80.0;
	bool walk = t > free + 1.0 && t < last - 13.0;
	return (code == ${S.walk}) == walk ? 1.0 : 0.0;
}`,$e=`
uniform float uCrowd[${x.length}];
float stairLit(float plan, float rank, float time) {
	if (plan < 1.0 || rank >= uCrowd[${x.indexOf(`yard`)}]) return 0.0;
	float every = floor(plan / ${q}.0);
	return step(mod(time - mod(plan, ${q}.0), every), 180.0);
}`,Y=`
varying vec3 vOwn;
varying vec3 vTint;
varying vec3 vTrim;
varying vec4 vStuff;
varying vec3 vRestAt;
varying float vSeed;
flat varying int vCode;
`,et=`
${te}
${_}
uniform highp sampler2D uThings;
vec4 rowOf(int thing, int n) {
	return texelFetch(uThings, ivec2((thing % 256) * 3 + n, thing / 256), 0);
}
vec3 unpackColour(float packedColour) {
	int c = int(packedColour);
	return pow(vec3(float(c / 65536), float((c / 256) % 256), float(c % 256)) / 255.0, vec3(2.2));
}
${Qe}
${$e}
${Y}`,tt=`
	vec4 a, b;
	readCorner(cornerNow(), a, b);
	int id = int(aWhat.x);
	vec4 at = rowOf(id, 0), more = rowOf(id, 1);
	vec3 rest = vec3(a.x * more.x, a.yz);
	vec3 n = unpackNormal(a.w);
	float c = cos(at.w), s = sin(at.w);
	placeNow = at.xyz + vec3(c * rest.x - s * rest.z, rest.y, s * rest.x + c * rest.z);
	normalNow = vec3(c * n.x - s * n.z, n.y, s * n.x + c * n.z);
	int codes = int(b.y);
	vCode = codes % 32;
	float lit = vCode >= ${S.red} && vCode <= ${S.walk} ? lensLit(vCode, more.w, uTime) : more.w;
	if (vCode == ${S.stair}) lit = stairLit(more.z, more.w, uTime);
	vStuff = vec4(float(codes / 32) / 31.0, b.z, lit, b.w);
	vTint = unpackColour(more.y);
	vTrim = unpackColour(more.z);
	vOwn = unpackColour(b.x);
	vRestAt = a.xyz;
	vSeed = rowOf(id, 2).x;
`,nt=`
${Y}
vec3 brightOf(float t) {
	vec3 pure = clamp(abs(fract(t + vec3(0.0, 0.67, 0.33)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
	
	return mix(vec3(dot(pure, vec3(0.3, 0.6, 0.1))), pure, 0.42 + 0.25 * fract(t * 7.0)) * 0.8;
}
 
vec3 poster(vec2 p, float seed) {
	vec2 sheet = floor(p), within = fract(p);
	float h = cityHash(sheet + seed * 91.0);
	vec3 paper = mix(vec3(0.75, 0.72, 0.64), brightOf(h) * 0.55 + 0.1, step(0.45, h));
	float block = step(0.12, within.x) * step(within.x, 0.88) * step(0.36, within.y) * step(within.y, 0.9);
	float words = step(0.14, within.x) * step(within.x, 0.5 + 0.35 * cityHash(vec2(floor(within.y * 16.0), h)))
		* step(0.08, within.y) * step(within.y, 0.3) * step(0.45, fract(within.y * 16.0));
	float disc = step(length((within - vec2(0.5, 0.63)) * vec2(1.0, 1.4)), 0.12 + 0.16 * fract(h * 9.0));
	vec3 c = mix(paper, brightOf(h * 3.7) * 0.5, block);
	c = mix(c, brightOf(h * 7.3) * 0.7 + 0.1, block * disc);
	c = mix(c, vec3(0.05), words);
	vec2 edge = min(within, 1.0 - within);
	return c * (0.6 + 0.4 * smoothstep(0.0, 0.03, min(edge.x, edge.y)));
}
 
vec3 goods(vec3 r, float seed) {
	vec2 crate = vec2(floor((r.x + 1.1) * 2.2727), step(r.y, 0.8));
	float kind = cityHash(crate + seed * 57.0);
	vec2 grid = r.xz * mix(16.0, 30.0, fract(kind * 5.0));
	float lump = length(fract(grid + 0.5 * floor(grid.yx)) - 0.5);
	vec3 fruit = kind < 0.16 ? vec3(0.62, 0.05, 0.03) : kind < 0.32 ? vec3(0.8, 0.3, 0.03)
		: kind < 0.5 ? vec3(0.16, 0.34, 0.05) : kind < 0.62 ? vec3(0.75, 0.6, 0.08)
		: kind < 0.72 ? vec3(0.2, 0.05, 0.14) : kind < 0.86 ? vec3(0.5, 0.3, 0.12) : vec3(0.75, 0.72, 0.6);
	return fruit * (1.25 - 1.5 * lump * lump) * (0.8 + 0.4 * cityHash(floor(grid)));
}
float thingGlow = 0.0;
`,rt=`
	vec3 own = vOwn;
	if (vCode == ${S.tint}) own *= vTint;
	else if (vCode == ${S.trim}) own *= vTrim;
	else if (vCode == ${S.wood}) {
		float grain = cityNoise(vec2(vRestAt.x * 3.0 + vSeed * 40.0, (vRestAt.y + vRestAt.z) * 90.0));
		own *= 0.62 + 0.5 * grain + 0.25 * (vSeed - 0.5);
	} else if (vCode == ${S.striped}) {
		own *= mix(vTint, vTrim, step(0.5, fract(vRestAt.x * 1.6667 + 0.25)));
	} else if (vCode == ${S.goods}) own = goods(vRestAt, vSeed);
	else if (vCode == ${S.poster}) {
		bool column = length(vRestAt.xz) > 0.45 && abs(abs(vRestAt.z) - 0.06) > 0.02;
		own = column
			? poster(vec2(atan(vRestAt.x, vRestAt.z) * 0.7639, (vRestAt.y - 0.48) / 1.31), vSeed)
			: poster(vec2((vRestAt.x + 0.34) / 0.68, (vRestAt.y - 0.7) / 1.1), vSeed);
	}
	if (vCode >= ${S.red} && vCode <= ${S.walk}) {
		thingGlow = vStuff.z;
		own = mix(vOwn * 0.06, vOwn, thingGlow);
	} else if (vCode == ${S.lamp}) {
		
		thingGlow = smoothstep(0.15 + vStuff.z * 0.4, 0.3 + vStuff.z * 0.4, uNight);
	} else if (vCode == ${S.stair}) thingGlow = vStuff.z * smoothstep(0.02, 0.2, uNight);
	else if (vCode == ${S.sign}) thingGlow = uNight;
	diffuseColor.rgb = own * vStuff.w;
	diffuseColor.a = vCode == ${S.glass} ? 0.3 : 1.0;
`,it=`roughnessFactor = 1.0 - vStuff.x * 0.92;`,at=`
	metalnessFactor = vStuff.y;
	if (vCode == ${S.lamp}) totalEmissiveRadiance += ${J} * thingGlow * 5.0;
	else if (vCode == ${S.stair}) totalEmissiveRadiance += vec3(1.0, 0.74, 0.44) * thingGlow * 0.9;
	else if (vCode == ${S.sign}) totalEmissiveRadiance += diffuseColor.rgb * thingGlow * 0.55;
	else if (vCode >= ${S.red} && vCode <= ${S.walk})
		totalEmissiveRadiance += vOwn * thingGlow * mix(2.6, 1.1, uNight);
`,ot={mast:[27,150],candelabra:[24,72],cluster:[24,78],hung:[18,60]},X={foot:.62,most:2.4,level:.4,from:.3},st=`
	float thrown(float down) {
		float s = max(down, 0.05);
		float sides = min(${X.foot} / (s * s * s), ${X.most.toFixed(1)});
		return mix(${X.level}, sides, smoothstep(0.0, ${X.from}, down));
	}`,ct=6;function Z(e){if(`count`in e)return e;let n=[],r=[];return e.list.forEach((t,i)=>{let a=ot[t.kind];if(!a)return;let o=i*3*4,s=t.kind===`mast`?1.6:0,c=t.kind===`hung`?-.7:se[t.kind];n.push(t.x+Math.sin(t.heading)*s,e.rows[o+1]+c,t.z-Math.cos(t.heading)*s,a[0]),r.push(a[1],t.extra,c>0?c:ct)}),{at:new t(new Float32Array(n),4),how:new t(new Float32Array(r),3),count:r.length/3}}var lt=`smoothstep(0.15 + how.y * 0.4, 0.3 + how.y * 0.4, uNight)`;function ut(e,t){let r=new n;return e?(r.setIndex(e.index),r.setAttribute(`position`,e.getAttribute(`position`))):r.setIndex([0,1,3,0,3,2]),r.setAttribute(`at`,t.at),r.setAttribute(`how`,t.how),r.instanceCount=t.count,e||r.setDrawRange(0,6),r}function dt(e){let t=new r({uniforms:{uNight:d.uNight},vertexShader:`
			attribute vec4 at;
			attribute vec3 how;
			uniform float uNight;
			varying vec2 vAt;
			varying float vOn;
			void main() {
				vec2 corner = vec2(float(gl_VertexID % 2), float(gl_VertexID / 2)) * 2.0 - 1.0;
				vOn = ${lt};
				vec4 seen = viewMatrix * vec4(at.xyz, 1.0);
				float far = -seen.z;
				
				float size = max(0.55, far * 0.0035);
				vOn *= min(1.0, 0.45 * 0.55 / size + 0.2);
				seen.xy += corner * size * step(0.01, vOn);
				seen.z += 0.45;
				vAt = corner;
				gl_Position = projectionMatrix * seen;
			}`,fragmentShader:`
			varying vec2 vAt;
			varying float vOn;
			void main() {
				float d = length(vAt);
				if (d > 1.0) discard;
				float shine = pow(1.0 - d, 3.0);
				gl_FragColor = vec4(${J} * shine * vOn * 1.4, 0.0);
			}`,blending:5,blendEquation:100,blendSrc:201,blendDst:201,depthWrite:!1,transparent:!0,side:2}),n=new s(ut(null,Z(e)),t);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.renderOrder=5,n}var ft=`0.35`,pt=`0.025`,Q={vertex:`
	attribute vec4 at;
	attribute vec3 how;
	uniform mat4 uView, uLens;
	uniform vec3 uEye;
	uniform float uNight;
	flat varying vec4 vLamp;
	flat varying float vPower, vFoot, vSpread;
	void main() {
		float on = ${lt};
		float far = distance(at.xyz, uEye);
		
		
		vLamp = vec4(at.xyz - uEye, at.w);
		vFoot = how.z;
		vSpread = ${pt} * 0.5 * uLens[1][1];
		vPower = how.x * on * smoothstep(1500.0, 900.0, far);
		vec3 place = at.xyz + position * 2.0 * at.w * step(0.01, vPower);
		gl_Position = uLens * uView * vec4(place, 1.0);
	}`,fragment:`
	uniform sampler2D tColour;
	uniform highp sampler2D tDepth, tSeen;
	uniform mat4 uBack;
	uniform vec2 uPixel;
	uniform vec3 uWalls;
	uniform float uWet, uWhiteWall;
	flat varying vec4 vLamp;
	flat varying float vPower, vFoot, vSpread;
	 
	vec3 cityAt(vec2 uv, float depth) {
		vec4 p = uBack * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
		return p.xyz / p.w;
	}
	${st}
	
	 
	vec3 along_(vec2 uv, vec3 p, vec2 off) {
		vec3 a = cityAt(uv - off, textureLod(tDepth, uv - off, 0.0).r);
		vec3 b = cityAt(uv + off, textureLod(tDepth, uv + off, 0.0).r);
		float left = distance(a, p), right = distance(b, p);
		return left < right * 0.6 ? p - a : right < left * 0.6 ? b - p : b - a;
	}
	vec3 wayOut(vec2 uv, vec3 p, vec2 off) {
		return normalize(cross(along_(uv, p, vec2(off.x, 0.0)), along_(uv, p, vec2(0.0, off.y))));
	}
	vec4 facesAt(vec2 uv, vec3 p, float spread) {
		vec2 off = max(uPixel, spread * vec2(uPixel.x / uPixel.y, 1.0));
		vec3 n = wayOut(uv, p, off);
		
		if (off.y < uPixel.y * 4.0) return vec4(n, 0.0);
		vec3 sum = n;
		float all = 1.0;
		for (int i = 0; i < 4; i++) {
			vec2 at = uv + off * 0.8 * vec2(i < 2 ? 1.0 : -1.0, (i & 1) == 0 ? 1.0 : -1.0);
			vec3 q = cityAt(at, textureLod(tDepth, at, 0.0).r);
			vec3 m = wayOut(at, q, off * 0.8);
			float same = step(abs(dot(q - p, n)), ${pt} * 0.8) * smoothstep(0.2, 0.7, dot(m, n));
			sum += m * same;
			all += same;
		}
		float whole = length(sum);
		return vec4(sum / whole, ${ft} * smoothstep(0.0004, 0.01, 1.0 - whole / all));
	}
	void main() {
		vec2 uv = gl_FragCoord.xy * uPixel;
		float depth = textureLod(tDepth, uv, 0.0).r;
		if (depth >= 1.0) discard;
		vec3 p = cityAt(uv, depth);
		vec3 way = vLamp.xyz - p;
		float far = length(way);
		if (far > vLamp.w) discard;
		way /= far;
		vec4 turned = facesAt(uv, p, vSpread / length(p));
		vec3 n = turned.xyz;
		vec3 eye = normalize(-p);
		float facing = max((dot(n, way) + turned.w) / (1.0 + turned.w), 0.0);
		float edge = 1.0 - pow(far / vLamp.w, 4.0);
		float power = thrown(way.y) * edge * edge / (far * far + 1.5);
		
		
		
		
		vec4 here = textureLod(tColour, uv, 0.0);
		vec3 seen = here.rgb;
		float bright = max(dot(seen, vec3(0.3, 0.6, 0.1)), 1e-5);
		vec3 hue = mix(vec3(1.0), clamp(seen / bright, 0.0, 2.5), 0.65);
		vec2 open = textureLod(tSeen, uv, 0.0).rb;
		float dim = mix(uWalls.g, 1.0, open.x) * max(open.y, 0.2);
		float white = uWhiteWall * mix(dim, mix(1.0, open.y, 0.33), clamp(here.a, 0.0, 1.0));
		float share = clamp(bright / white, 0.05, 0.62);
		
		
		vec3 pool = vec3(vLamp.x, vLamp.y - vFoot, vLamp.z) - p;
		float low = length(pool);
		float back = (0.5 + 0.5 * dot(n, pool / low)) * 0.17 * edge / (low * low + 26.0);
		float shiny = uWet * smoothstep(0.7, 0.95, n.y);
		vec3 light = hue * share * (facing * 0.46 * power + back);
		light += power * shiny * 0.9 * pow(max(dot(n, normalize(way + eye)), 0.0), 90.0);
		gl_FragColor = vec4(${J} * light * vPower, 0.0);
	}`},mt=class{shown;copy=re(`uniform sampler2D tFrom; void main() { gl_FragColor = textureLod(tFrom, vUv, 0.0); }`,{tFrom:{value:null}});material;scene=new e;mesh;nobody=new a;constructor(e,t){this.shown=t;let n={uView:{value:new l},uLens:{value:new l}};this.material=new r({uniforms:{...n,uBack:{value:new l},uEye:{value:new i},uPixel:{value:{x:1,y:1}},uWhiteWall:y.uWhiteWall,uWalls:y.uWalls,tSeen:{value:null},uWet:d.uWet,uNight:d.uNight,tColour:{value:null},tDepth:{value:null}},vertexShader:Q.vertex,fragmentShader:Q.fragment,side:1,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,toneMapped:!1}),this.mesh=new s(ut(new c,Z(e)),this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render=(e,{colour:t,depth:n,seen:r},i,a)=>{if(this.copy.uniforms.tFrom.value=t,ie(e,this.copy,i),a.air.night<.02||!this.shown())return;let{camera:o}=a,s=this.material.uniforms;s.tColour.value=t,s.tDepth.value=n,s.tSeen.value=r,s.uView.value.copy(o.matrixWorldInverse),s.uLens.value.copy(o.projectionMatrix),s.uBack.value.copy(o.matrixWorld).setPosition(0,0,0).multiply(o.projectionMatrixInverse),s.uEye.value.copy(o.position);let c=e.autoClear;e.autoClear=!1,e.setRenderTarget(i),e.render(this.scene,this.nobody),e.autoClear=c};size(e,t){let n=this.material.uniforms.uPixel.value;n.x=1/e,n.y=1/t}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.copy.dispose()}},ht=32,gt=50,_t=900;function*vt(e,t){let n={fine:[],plain:[],specks:[]};for(let r of new Set(e)){let{make:e,speck:i}=W[G[r]];n.fine[r]=t.pieces[t.add(e(!0))],yield,n.plain[r]=t.pieces[t.add(e(!1))],n.specks[r]=i?t.pieces[t.add(i())]:n.plain[r],yield}return n}var yt=class{stock;models;object=new o;drawn;shadows;ahead=new i;right=new i;up=new i;spot={x:0,y:0,z:0,long:1};constructor(e,t,n,r){this.stock=e,this.models=t;let i=this.material({...r,uThings:{value:n}});this.drawn=new v(i.surface,9e3),this.drawn.receiveShadow=!0,this.shadows=new v(i.surface,3500).castOnly(i.shadow,170),this.object.name=`furniture of the streets`,this.object.add(this.drawn,this.shadows)}material(e){let t={name:`things`,uniforms:e,head:et,body:tt},n=new u({metalness:1,side:2,alphaToCoverage:!0}),r=f(n,{soak:.18,film:.12,head:nt,colour:rt,rough:it,glow:at});return{surface:ee(r,t),shadow:ne(t)}}update(e){this.drawn.begin(),this.shadows.begin(),this.choose(e.camera,e.air.season===`winter`),this.drawn.end(),this.shadows.end()}choose(e,t){let n=e.matrixWorld.elements;this.right.set(n[0],n[1],n[2]),this.up.set(n[4],n[5],n[6]),this.ahead.set(-n[8],-n[9],-n[10]);let r=e.projectionMatrix.elements,i=Math.max(r[5]/2.6,.7);for(let e of this.stock.cells){let a=Math.hypot(e.x-n[12],e.z-n[14]);if(!(a-ht>_t*i)&&!(a>82&&this.ahead.y>-.3&&!this.inView(e.x,n[13],e.z,n,r,ht,!0)))for(let a=e.from;a<e.to;a++)this.consider(a,n,r,i,t)}}consider(e,t,n,r,i){let{stock:a,spot:o}=this,{fine:s,plain:c,specks:l}=this.models;if(!a.stands(e,i,o))return;let{x:u,y:d,z:f}=o,p=a.kinds[e],m=W[G[p]],h=Math.hypot(u-t[12],d-t[13],f-t[14])/r;if(h>m.seen)return;h<gt&&m.room>0&&this.shadows.put(e,c[p]);let g=Math.max(m.reach,o.long/2);if(!this.inView(u,d+m.reach/2,f,t,n,g,!1))return;let _=h<m.fine?s:h<m.fine*2.6?c:l;this.drawn.put(e,_[p])}inView(e,t,n,r,i,a,o){let s=e-r[12],c=t-r[13],l=n-r[14],u=s*this.ahead.x+c*this.ahead.y+l*this.ahead.z;return u<-a||Math.abs(s*this.right.x+c*this.right.y+l*this.right.z)*i[0]>u+a*(i[0]+1)?!1:o?!0:Math.abs(s*this.up.x+c*this.up.y+l*this.up.z)*i[5]<=u+a*(i[5]+1)}dispose(){for(let e of[this.drawn,this.shadows])e.geometry.dispose(),e.material.dispose(),e.customDepthMaterial?.dispose()}},bt=class{object;drawn;shadows;list;kinds;cells;rows;texture;own;constructor(e,t,n,r,i){this.list=[...e].sort((e,t)=>$(e)-$(t)),this.kinds=Uint8Array.from(this.list,e=>G.indexOf(e.kind)),this.cells=St(this.list);let a=Math.max(Math.ceil(this.list.length/256),1);this.rows=new Float32Array(768*a*4),this.list.forEach((e,t)=>{Ct(e,r(e.x,e.z)+n.lift(e.x,e.z)+e.y,this.rows,t)}),this.texture=g(this.rows,768,a),this.own=new yt(this,ae(vt(this.kinds,t)),this.texture,i),{object:this.object,drawn:this.drawn,shadows:this.shadows}=this.own}stands(e,t,n){let[{rows:r},i]=[this,e*3*4];return t&&r[i+9]>0?!1:([n.x,n.y,n.z,n.long]=[r[i],r[i+1],r[i+2],r[i+4]],!0)}update(e){this.own.update(e)}dispose(){this.own.dispose(),this.texture.dispose()}},$=({x:e,z:t})=>Math.floor(e/40)*4096+Math.floor(t/40),xt=e=>(Math.floor(e/40)+.5)*40;function St(e){let t=[];return e.forEach((n,r)=>{let i=t[t.length-1];i&&$(e[i.from])===$(n)?i.to=r+1:t.push({x:xt(n.x),z:xt(n.z),from:r,to:r+1})}),t}function Ct(e,t,n,r){let i=h(e.x,e.z,11),a=[e.x,t,e.z,e.heading,e.long,e.tint,e.trim,e.extra,i,Number(e.summer)];n.set(a,r*3*4)}export{mt as a,Ze as c,K as d,se as f,vt as i,W as l,Ct as n,dt as o,yt as r,Z as s,bt as t,G as u};