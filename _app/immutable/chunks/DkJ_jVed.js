import{t as e}from"./B170L63e.js";import{C as t,E as n,G as r,H as i,I as a,K as o,L as s,M as c,N as l,U as u,W as d,X as f,c as p,ct as m,et as h,ft as g,it as _,j as v,k as y,lt as b,m as x,nt as S,ot as C,p as w,q as T,r as E,rt as D,st as O,t as k,tt as A,y as j}from"./DRJx0MBX.js";import{t as M}from"./D_2lWnvN.js";import{n as N,r as P,t as F}from"./D7VCRJzl.js";import"./x0Jw9ZVJ.js";import{i as I,t as L}from"./C8RFT_wP.js";import{t as R}from"./CNaD6vHA.js";var z=`main`,B=e=>`${e.doc}@${e.at}`,V=class{#e=D(0);get second(){return T(this.#e)}set second(e){S(this.#e,e,!0)}#t=D(!0);get playing(){return T(this.#t)}set playing(e){S(this.#t,e,!0)}#n=D(30);get length(){return T(this.#n)}set length(e){S(this.#n,e,!0)}#r=0;step(e){let t=Math.min((e-this.#r)/1e3,.1);if(this.#r=e,!this.playing)return;let n=this.second+t;this.second=n>=this.length?0:n}go(e){this.second=Math.min(Math.max(e,0),this.length)}};function H(e){A(()=>{let t=requestAnimationFrame(function n(r){e.step(r),t=requestAnimationFrame(n)});return()=>cancelAnimationFrame(t)})}var U=class{#e=D(.62);get turn(){return T(this.#e)}set turn(e){S(this.#e,e,!0)}#t=D(.42);get up(){return T(this.#t)}set up(e){S(this.#t,e,!0)}#n=D(6);get far(){return T(this.#n)}set far(e){S(this.#n,e,!0)}#r=D(o([0,.2,0]));get look(){return T(this.#r)}set look(e){S(this.#r,e,!0)}#i=C(()=>{let e=Math.cos(this.up)*this.far,[t,n,r]=this.look;return[t+Math.sin(this.turn)*e,n+Math.sin(this.up)*this.far,r+Math.cos(this.turn)*e,t,n,r,32,1]});get camera(){return T(this.#i)}set camera(e){S(this.#i,e)}drag(e,t){this.turn-=e*.006,this.up=Math.min(Math.max(this.up+t*.005,.04),1.5)}zoom(e){this.far=Math.min(Math.max(this.far*Math.exp(e*.0012),.4),40)}},ee=l(`<button type="button"> </button>`),te=l(`<div role="group" class="svelte-1avdoeh"></div>`);function W(e,t){var n=te();j(n,21,()=>t.items,e=>e.key,(e,t)=>{var n=ee();let r;var i=d(n,!0);h(()=>{r=w(n,1,`text-xs radius-pill svelte-1avdoeh`,null,r,{on:T(t).on}),p(n,`aria-pressed`,T(t).on),y(i,T(t).label)}),s(`click`,n,function(...e){T(t).pick?.apply(this,e)}),v(e,n)}),g(n),h(()=>p(n,`aria-label`,t.label)),v(e,n)}a([`click`]);var ne=l(`<span class="hint text-xs"> </span>`),re=l(`<details class="panel svelte-19adimx"><summary class="text-sm svelte-19adimx"> <!></summary> <!> <pre class="text-xs svelte-19adimx"><code> </code></pre></details>`);function ie(e,n){m(n,!0);let a=k(n,`open`,3,!1),o=C(()=>({...n.doc.files,settings:JSON.stringify(n.doc.data,null,2)})),s=D(``),c=C(()=>T(s)in T(o)?T(s):Object.keys(T(o))[0]),l=C(()=>n.doc.build?n.doc.build.ok===null?`not compiled yet`:n.doc.build.ok?`compiled`:`does not compile`:``);var u=re(),f=i(u),p=i(f),_=r(p),b=e=>{var t=ne(),n=d(t,!0);h(()=>y(n,T(l))),v(e,t)};t(_,e=>{T(l)&&e(b)}),g(f);var x=r(f,2);{let e=C(()=>Object.keys(T(o)).map(e=>({key:e,label:e,on:e===T(c),pick:()=>S(s,e,!0)})));W(x,{label:`File`,get items(){return T(e)}})}var w=r(x,2),E=i(w),A=d(E,!0);g(w),g(u),h(()=>{u.open=a(),y(p,`Code and settings: ${n.doc.title??``} `),y(A,T(o)[T(c)])}),v(e,u),O()}var ae=l(`<p class="error text-sm" role="alert"> </p>`),oe=l(`<p class="empty text-sm flush" role="status">Comparing…</p>`),se=l(`<p class="empty text-sm flush">Nothing: both hold the same.</p>`),ce=l(`<li class="svelte-lwb87z"><code class="path svelte-lwb87z"> </code> <code class="out svelte-lwb87z"> </code> <code class="in svelte-lwb87z"> </code></li>`),le=l(`<pre class="out svelte-lwb87z"> </pre>`),ue=l(`<pre class="in svelte-lwb87z"> </pre>`),de=l(`<span class="hint"> </span> <!> <!>`,1),fe=l(`<li class="svelte-lwb87z"><code class="path svelte-lwb87z"> </code> <!></li>`),pe=l(`<ul class="list text-xs"><!> <!></ul>`);function me(e,n){m(n,!0);let a=P(()=>N(`engine.diff`,{id:n.id,from:n.from,to:n.to})),o=e=>e===void 0?`not set`:JSON.stringify(e),s=C(()=>a.value&&!a.value.data.length&&!a.value.files.length);{let l=C(()=>`From ${n.names[0]} to ${n.names[1]}`);L(e,{get heading(){return T(l)},kind:`aside-changes`,children:(e,n)=>{var l=c(),f=u(l),p=e=>{var t=ae(),n=d(t,!0);h(()=>y(n,a.error)),v(e,t)},m=e=>{var t=oe();v(e,t)},_=e=>{var t=se();v(e,t)},b=e=>{var n=pe(),s=i(n);j(s,17,()=>a.value.data,e=>e.path,(e,t)=>{var n=ce(),a=i(n),s=d(a,!0),c=r(a,2),l=d(c,!0),u=r(c,2),f=d(u,!0);g(n),h((e,n)=>{y(s,T(t).path),y(l,e),y(f,n)},[()=>o(T(t).from),()=>o(T(t).to)]),v(e,n)});var c=r(s,2);j(c,17,()=>a.value.files,e=>e.path,(e,n)=>{var a=fe(),o=i(a),s=d(o),c=r(o,2);j(c,17,()=>T(n).hunks,e=>e.line,(e,n)=>{var i=de(),a=u(i),o=d(a),s=r(a,2),c=e=>{var t=le(),r=d(t,!0);h(e=>y(r,e),[()=>T(n).out.join(`
`)]),v(e,t)};t(s,e=>{T(n).out.length&&e(c)});var l=r(s,2),f=e=>{var t=ue(),r=d(t,!0);h(e=>y(r,e),[()=>T(n).in.join(`
`)]),v(e,t)};t(l,e=>{T(n).in.length&&e(f)}),h(()=>y(o,`line ${T(n).line??``}`)),v(e,i)}),g(a),h(()=>y(s,`${T(n).path??``} (${T(n).change??``})`)),v(e,a)}),g(n),v(e,n)};t(f,e=>{a.error?e(p):a.value?T(s)?e(_,2):e(b,-1):e(m,1)}),v(e,l)},$$slots:{default:!0}})}O()}var he=l(`<span class="hint text-xs"> </span>`),ge=l(`<button type="button">Compare</button>`),_e=l(`<li><button type="button" class="ghost what text-sm svelte-9z155i"><span class="label svelte-9z155i"> </span> <!></button> <!></li>`);function ve(e,n){let a=k(n,`note`,3,``);var o=_e();let c;var l=i(o),u=i(l),f=d(u,!0),m=r(u,2),_=e=>{var t=he(),n=d(t,!0);h(()=>y(n,a())),v(e,t)};t(m,e=>{a()&&e(_)}),g(l);var b=r(l,2),x=e=>{var t=ge();let r;h(()=>{r=w(t,1,`ghost with text-xs svelte-9z155i`,null,r,{compared:n.compared}),p(t,`aria-pressed`,n.compared),p(t,`aria-label`,`Compare with ${n.label}`)}),s(`click`,t,function(...e){n.compare?.apply(this,e)}),v(e,t)};t(b,e=>{n.compare&&e(x)}),g(o),h(()=>{c=w(o,1,`radius-sm svelte-9z155i`,null,c,{on:n.on}),p(l,`title`,a()?`${n.label} (${a()})`:n.label),p(l,`aria-current`,n.on?`true`:void 0),y(f,n.label)}),s(`click`,l,function(...e){n.pick?.apply(this,e)}),v(e,o)}a([`click`]);var ye=l(`<p class="error text-sm" role="alert"> </p>`),be=l(`<ul class="list"></ul> <!>`,1),xe=l(`<p class="empty text-sm flush" role="status">Loading…</p>`),Se=l(`<!> <ol class="list"></ol>`,1),Ce=l(`<!> <!> <!> <!>`,1);function we(e,n){m(n,!0);let i=k(n,`viewed`,7),a=C(()=>i().doc),s=C(()=>T(a)?.id??null),l=C(()=>T(s)?i().at(T(s)):z),f=P(()=>T(s)?N(`engine.read`,{id:T(s)}):Promise.resolve(null),{every:5e3}),p=C(()=>f.value?.refs??[]),_=D(o({})),b=C(()=>T(p).some(e=>e.name===T(l))?T(l):(T(s)&&T(_)[T(s)])??`main`),x=C(()=>T(p).find(e=>e.name===T(b))),w=C(()=>T(x)?.version),E=C(()=>T(a)?.version),A=P(()=>T(s)&&T(w)?N(`engine.history`,{id:T(s),at:T(b),limit:50}):Promise.resolve([])),M=C(()=>A.value??[]);function F(e){T(s)&&(T(p).some(t=>t.name===e)?S(_,{...T(_),[T(s)]:e},!0):S(_,{...T(_),[T(s)]:T(b)},!0),i().pick(T(s),e===T(w)?T(b):e))}let I=e=>{if(!T(s))return;let t=i().against?.doc===T(s)&&i().against.at===e;i().against=t?null:{doc:T(s),at:e}},B=C(()=>i().against&&i().against.doc===T(s)?i().against.at:null);var V=c(),H=u(V),U=e=>{var n=Ce(),a=u(n),o=e=>{L(e,{heading:`Versions of`,kind:`aside-docs`,children:(e,t)=>{{let t=C(()=>i().docs.map(e=>({key:e.id,label:e.title,on:e.id===T(s),pick:()=>i().focus=e.id})));W(e,{label:`Versions of`,get items(){return T(t)}})}},$$slots:{default:!0}})};t(a,e=>{i().docs.length>1&&e(o)});var c=r(a,2);L(c,{heading:`Branches`,kind:`aside-branches`,children:(e,n)=>{var i=be(),a=u(i);j(a,21,()=>T(p),e=>e.name,(e,t)=>{{let n=C(()=>T(t).fixed?`fixed`:``),r=C(()=>T(t).name===T(b)),i=C(()=>T(B)===T(t).name),a=C(()=>T(t).version===T(E)?void 0:()=>I(T(t).name));ve(e,{get label(){return T(t).name},get note(){return T(n)},get on(){return T(r)},get compared(){return T(i)},pick:()=>F(T(t).name),get compare(){return T(a)}})}}),g(a);var o=r(a,2),s=e=>{var t=ye(),n=d(t,!0);h(()=>y(n,f.error??A.error)),v(e,t)};t(o,e=>{(f.error??A.error)&&e(s)}),v(e,i)},$$slots:{default:!0}});var m=r(c,2);{let e=C(()=>`History of ${T(b)}`);L(m,{get heading(){return T(e)},kind:`aside-history`,children:(e,n)=>{var i=Se(),a=u(i),o=e=>{var t=xe();v(e,t)};t(a,e=>{A.loading&&!T(M).length&&e(o)});var s=r(a,2);j(s,21,()=>T(M),e=>e.version,(e,t)=>{{let n=C(()=>`${T(t).agent??T(t).author} ${R(T(t).at)}`),r=C(()=>T(t).version===T(E)),i=C(()=>T(B)===T(t).version),a=C(()=>T(t).version===T(E)?void 0:()=>I(T(t).version));ve(e,{get label(){return T(t).message},get note(){return T(n)},get on(){return T(r)},get compared(){return T(i)},pick:()=>F(T(t).version),get compare(){return T(a)}})}}),g(s),v(e,i)},$$slots:{default:!0}})}var _=r(m,2),x=e=>{let t=C(()=>T(M).find(e=>e.version===T(B))),n=C(()=>T(M).find(e=>e.version===T(E)));{let r=C(()=>[T(t)?.message??T(B),T(l)===T(b)?T(b):T(n)?.message??`here`]);me(e,{get id(){return T(s)},get from(){return T(B)},get to(){return T(E)},get names(){return T(r)}})}};t(_,e=>{T(B)&&T(E)&&e(x)}),v(e,n)};t(H,e=>{T(a)&&T(s)&&e(U)}),v(e,V),O()}var G=5e3,Te=e=>P(()=>N(`engine.docs`,e?{kind:e}:{}),{every:G}),Ee=(e,t)=>e?N(`engine.load`,{id:e,at:t[e]??`main`,with:t}):Promise.resolve(null),De=class{#e=D(null);get root(){return T(this.#e)}set root(e){S(this.#e,e,!0)}#t=D(null);get focus(){return T(this.#t)}set focus(e){S(this.#t,e,!0)}#n=D(o({}));get picks(){return T(this.#n)}set picks(e){S(this.#n,e,!0)}#r=D(null);get against(){return T(this.#r)}set against(e){S(this.#r,e,!0)}#i=P(()=>Ee(this.root,{...this.picks}),{every:G});#a=P(()=>this.against?Ee(this.root,{...this.picks,[this.against.doc]:this.against.at}):Promise.resolve(null),{every:G});#o=C(()=>{let e=this.#i.value;return e&&e.docs[e.root].id===this.root?e:null});get manifest(){return T(this.#o)}set manifest(e){S(this.#o,e)}#s=C(()=>this.against?this.#a.value??null:null);get beside(){return T(this.#s)}set beside(e){S(this.#s,e)}#c=C(()=>this.#i.error??this.#a.error);get error(){return T(this.#c)}set error(e){S(this.#c,e)}#l=C(()=>{let e=this.manifest;if(!e)return[];let t=[e.docs[e.root],...Object.values(e.docs)];return t.filter((e,n)=>t.findIndex(t=>t.id===e.id)===n)});get docs(){return T(this.#l)}set docs(e){S(this.#l,e)}#u=C(()=>this.docs.find(e=>e.id===this.focus)??this.docs[0]??null);get doc(){return T(this.#u)}set doc(e){S(this.#u,e)}open(e){this.root=e,this.focus=e,this.picks={},this.against=null}at=e=>this.picks[e]??this.#d(e);#d(e){return(Object.entries(this.manifest?.docs??{}).find(([,t])=>t.id===e)?.[0])?.slice(B({doc:e,at:``}).length)||`main`}pick(e,t){this.picks={...this.picks,[e]:t},this.against=null}},Oe=l(`<p class="error" role="alert"> </p>`),ke=l(`<p class="empty">Nothing is here yet. Agents publish it through the MCP server.</p>`),Ae=l(`<!> <div><!> <!></div> <!> <!>`,1),je=l(`<p class="empty" role="status">Loading…</p>`),Me=l(`<section class="engine svelte-ms35hb"><!> <!></section>`);function Ne(e,a){m(a,!0);let o=e=>{we(e,{get viewed(){return a.viewed}})},s=Te(),l=C(()=>(s.value??[]).filter(e=>e.kind===a.kind));A(()=>{let e=T(l)[0]?.id;e&&!f(()=>a.viewed.root)&&a.viewed.open(e)});let _=C(()=>{let{against:e,manifest:t}=a.viewed;if(!e||!t)return null;let n=e=>e.includes(`@`)?`the older version`:e,r=a.viewed.at(e.doc);return{here:r.includes(`@`)?`the version in view`:r,there:n(e.at)}});I(()=>({right:a.viewed.manifest?o:void 0}));var x=Me(),S=i(x),E=e=>{var t=Oe(),n=d(t,!0);h(()=>y(n,s.error??a.viewed.error)),v(e,t)};t(S,e=>{(s.error??a.viewed.error)&&e(E)});var D=r(S,2),k=e=>{var t=ke();v(e,t)},j=e=>{var o=Ae(),s=u(o),d=e=>{{let t=C(()=>T(l).map(e=>({key:e.id,label:e.title,on:e.id===a.viewed.root,pick:()=>a.viewed.open(e.id)})));W(e,{get label(){return a.heading},get items(){return T(t)}})}};t(s,e=>{T(l).length>1&&e(d)});var f=r(s,2);let p;var m=i(f);n(m,()=>a.picture,()=>a.viewed.manifest,()=>T(_)?.here);var y=r(m,2),x=e=>{var t=c(),r=u(t);n(r,()=>a.picture,()=>a.viewed.beside,()=>T(_)?.there),v(e,t)};t(y,e=>{a.viewed.beside&&e(x)}),g(f);var S=r(f,2);n(S,()=>a.children??b);var E=r(S,2),D=e=>{{let t=C(()=>a.kind===`asset`);ie(e,{get doc(){return a.viewed.doc},get open(){return T(t)}})}};t(E,e=>{a.viewed.doc&&e(D)}),h(()=>p=w(f,1,`pictures svelte-ms35hb`,null,p,{two:!!a.viewed.against,film:a.kind===`timeline`})),v(e,o)},M=e=>{var t=je();v(e,t)};t(D,e=>{s.value&&!T(l).length?e(k):a.viewed.manifest?e(j,1):!s.error&&!a.viewed.error&&e(M,2)}),g(x),h(()=>{p(x,`aria-label`,a.heading),p(x,`aria-busy`,s.loading)}),v(e,x),O()}var K=e=>e.data;function q(e,t){let n=e.docs[B(t)];if(!n)throw Error(`${t.doc} at ${t.at} is not in this version`);return n}var J=(e,t)=>Object.fromEntries(Object.entries(K(e).params??{}).sort(([e],[t])=>e<t?-1:1).map(([e,n])=>[e,t[e]??n.value])),Pe=`fn surface(p: SurfaceIn, k: Params) -> SurfaceOut {
	return SurfaceOut(vec3f(0.62, 0.585, 0.53) * (0.97 + 0.06 * noise(p.world * 9.0)), 0.85, 0.0, 0.0, p.normal);
}`,Fe={sun:{height:44,turn:38,strength:3.4,warmth:.35},sky:{strength:.95}};function Ie(e){let t={wide:0,top:-1/0,low:1/0};for(let n=0;n<e.length;n+=8)t.wide=Math.max(t.wide,Math.abs(e[n]),Math.abs(e[n+2])),t.top=Math.max(t.top,e[n+1]),t.low=Math.min(t.low,e[n+1]);return t}function Le(e){let t=.12,n=e.reduce((e,n)=>e+n.wide*2+t,-.12),r=-n/2,i=e.map(e=>{let n=[r+e.wide,-e.low,0];return r+=e.wide*2+t,n}),a=Math.max(...e.map(e=>e.wide*2));return{places:i,width:Math.max(n,a),height:Math.max(...e.map(e=>e.top-e.low))}}var Re=class{#e=new Map;of(e){let t=this.#e.get(e)??this.#e.size+1;return this.#e.set(e,t),t}},ze=(e,t,[n,r,i])=>[e,t,n,r,i,0,0,0,1,1,0,0];function Be(e,t,n,[r,i,a]){let o=e.slice();for(let e=0;e<o.length;e+=12)o[e]=t[o[e]]??0,o[e+1]=n[o[e+1]]??0,o[e+2]+=r,o[e+3]+=i,o[e+4]+=a;return o}var Ve=`//! The door of program.wit, carried by hand. The engine adds this file to every program as
//! src/abi.rs; a program says \`mod abi;\` and ends with \`program!(its_function);\`.
#![allow(dead_code)]
use std::cell::RefCell;

/** What a program may know. The same input gives the same answer, always. */
pub struct Input {
    pub seed: u32,
    /** Sixtieths of a second since the world began. */
    pub tick: u32,
    params: Vec<(String, f32)>,
    pub text: String,
}
impl Input {
    /** A setting by the name its contract gives it. */
    pub fn param(&self, name: &str) -> f32 {
        self.params.iter().find(|p| p.0 == name).map_or(0.0, |p| p.1)
    }
    pub fn seconds(&self) -> f32 {
        self.tick as f32 / 60.0
    }
}

/** One shape: 8 numbers for each corner (place, normal, uv), 3 corners for each face. */
#[derive(Default, Clone)]
pub struct Part {
    pub name: u32,
    pub material: u32,
    pub corners: Vec<f32>,
    pub faces: Vec<u32>,
}

/** One part put somewhere; \`turn\` is a quaternion (x, y, z, w). */
#[derive(Clone, Copy)]
pub struct Placed {
    pub part: u32,
    pub material: u32,
    pub place: [f32; 3],
    pub turn: [f32; 4],
    pub size: f32,
    pub seed: f32,
}

pub enum Answer {
    Parts(Vec<Part>),
    Places(Vec<Placed>),
    Wrong(String),
}
impl From<Vec<Part>> for Answer {
    fn from(v: Vec<Part>) -> Self {
        Answer::Parts(v)
    }
}
impl From<Vec<Placed>> for Answer {
    fn from(v: Vec<Placed>) -> Self {
        Answer::Places(v)
    }
}
impl<T: Into<Answer>> From<Result<T, String>> for Answer {
    fn from(v: Result<T, String>) -> Self {
        v.map_or_else(Answer::Wrong, Into::into)
    }
}

#[derive(Default)]
struct Door {
    input: Vec<u8>,
    parts: Vec<Part>,
    places: Vec<f32>,
    wrong: String,
    /** What the engine reads: 0 parts, 1 places, 2 a text; then where they are. */
    head: Vec<u32>,
}
thread_local!(static DOOR: RefCell<Door> = RefCell::new(Door::default()));

fn say(wrong: String) -> *const u32 {
    DOOR.with_borrow_mut(|d| {
        d.wrong = wrong;
        d.head = vec![2, d.wrong.as_ptr() as u32, d.wrong.len() as u32];
        d.head.as_ptr()
    })
}

/** Room for an input of \`len\` bytes. */
#[no_mangle]
pub extern "C" fn door(len: usize) -> *mut u8 {
    std::panic::set_hook(Box::new(|p| {
        say(p.to_string());
    }));
    DOOR.with_borrow_mut(|d| {
        d.input = vec![0; len];
        d.input.as_mut_ptr()
    })
}
/** What it said last: after a panic, why. */
#[no_mangle]
pub extern "C" fn why() -> *const u32 {
    DOOR.with_borrow(|d| d.head.as_ptr())
}

/** Lines of \`name number\`, an empty line, then the text. */
fn read(bytes: &[u8]) -> Input {
    let all = String::from_utf8_lossy(bytes);
    let (head, text) = all.split_once("\\n\\n").unwrap_or((&all, ""));
    let mut input = Input { seed: 0, tick: 0, params: Vec::new(), text: text.to_string() };
    for (name, value) in head.lines().filter_map(|l| l.split_once(' ')) {
        match name {
            "seed" => input.seed = value.parse().unwrap_or(0),
            "tick" => input.tick = value.parse().unwrap_or(0),
            _ => input.params.push((name.to_string(), value.parse().unwrap_or(0.0))),
        }
    }
    input
}

pub fn answer<T: Into<Answer>>(run: fn(&Input) -> T) -> *const u32 {
    let input = DOOR.with_borrow(|d| read(&d.input));
    let given = run(&input).into();
    DOOR.with_borrow_mut(|d| match given {
        Answer::Parts(parts) => {
            d.parts = parts;
            d.head = vec![0, d.parts.len() as u32];
            for p in &d.parts {
                d.head.extend([p.name, p.material]);
                d.head.extend([p.corners.as_ptr() as u32, p.corners.len() as u32]);
                d.head.extend([p.faces.as_ptr() as u32, p.faces.len() as u32]);
            }
        }
        Answer::Places(places) => {
            d.places.clear();
            for p in &places {
                d.places.extend([p.part as f32, p.material as f32]);
                d.places.extend(p.place.iter().chain(&p.turn));
                d.places.extend([p.size, p.seed, 0.0]);
            }
            d.head = vec![1, places.len() as u32, d.places.as_ptr() as u32];
        }
        Answer::Wrong(why) => {
            d.wrong = why;
            d.head = vec![2, d.wrong.as_ptr() as u32, d.wrong.len() as u32];
        }
    });
    why()
}

/** Makes a function of the program its one way in. */
#[macro_export]
macro_rules! program {
    ($run:path) => {
        #[no_mangle]
        pub extern "C" fn run(_len: usize) -> *const u32 {
            $crate::abi::answer($run)
        }
    };
}
`,Y=`engine-compiling`;async function He(e,t,n){let r=e.getItem(Y);if(e.removeItem(Y),r)throw Error(`This browser ran out of memory while it compiled, and closed the page. Open it once on a computer: the result is kept, and then it plays here too. Or reload to try again.`);let i=()=>e.removeItem(Y);e.setItem(Y,`1`),t.addEventListener(`pagehide`,i);try{return await n()}finally{t.removeEventListener(`pagehide`,i),i()}}var Ue=[`analyse.wasm.gz`,`emit.wasm.gz`,`link.wasm.gz`,`sysroot.bundle.gz`],We=`${M(`/`)}engine/sabi/`,Ge=`sabi-assets-v1`;async function Ke(e){let t=await caches.open(Ge),n=e=>new URL(We+e,location.href).href;for(let[r,i]of Ue.entries()){if((await t.keys()).some(e=>e.url.startsWith(n(`assets/${i}`))))continue;e(`Fetching the compiler, once for this browser (${r+1} of ${Ue.length})…`);let{url:a,key:o}=await N(`engine.compiler`,{file:i}),s=await fetch(a);if(!s.ok)throw Error(`The compiler's ${i} did not arrive (${s.status})`);await t.put(n(o),new Response(await s.blob()))}}var qe=(e,t,n)=>new Promise((r,i)=>{e.onerror=e=>i(Error(e.message||`The compiler did not start`)),e.onmessage=({data:e})=>{e.type===`error`?i(Error(e.message)):e.type===t&&r(e)},e.postMessage(n)}),X=null;async function Je(e){await Ke(e),e(`Starting the compiler…`);let t=new Worker(`${We}alone.js`,{type:`module`});return await qe(t,`ready`,{type:`init`}),t}var Ye=3e3,Z;function Xe(){X?.then(e=>e.terminate()).catch(()=>{}),X=null}var Q=e=>typeof e==`string`?e:Array.isArray(e)?e.map(Q).join(`
`):e&&typeof e==`object`?Q(e.rendered??e.message??``):``,Ze=e=>{let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)},Qe=Promise.resolve();function $e(e,t){let n=async()=>{clearTimeout(Z),X??=Je(t).catch(e=>{throw X=null,e});let n=await X;t(`Compiling ${e.title}…`);let r=Object.entries(e.files).filter(([e])=>e.endsWith(`.rs`)),i={...Object.fromEntries(r),"src/abi.rs":Ve},a={id:`program`,name:`program`,kind:`cdylib`,edition:`2021`},o={deps:[],cfgs:[],check_cfgs:[],env:[],codegen_metadata:``},s=await qe(n,`compile-result`,{type:`compile`,optLevel:`3`,strip:`symbols`,fresh:!1,crates:[{...a,...o,root:`src/lib.rs`,files:i}]}).catch(e=>{throw Xe(),e}),c=Q(s.diagnostics).slice(0,2e4),l=s.ok===!1?void 0:s.wasmBytes,{hash:u}=await N(`engine.built`,{source:e.build.source,log:c,...l?{base64:Ze(new Uint8Array(l))}:{}});if(!l||!u)throw Error(`${e.title} does not compile:\n${c}`);return{wasm:l,hash:u}},r=Qe.then(()=>He(localStorage,window,n)).finally(()=>{clearTimeout(Z),Z=setTimeout(Xe,Ye)});return Qe=r.catch(()=>{}),r}var $=null;async function et(){let t=await e(()=>import(`${M(`/`)}engine/kernel.js`),[],import.meta.url);return await t.default(),t}async function tt(e){if(!(`gpu`in navigator))throw Error(`This browser has no WebGPU. A current Chrome, Edge or Safari has it.`);return $??=et().catch(e=>{throw $=null,e}),(await $).Kernel.open(e)}function nt(e){return new Worker(new URL(`../workers/program.worker-DVy85xXq.js`,import.meta.url).href,{name:e?.name})}var rt=1e4,it=class{#e=null;#t=new Map;#n=new Set;#r=1;#i(){let e=new nt;return e.onmessage=({data:e})=>{let t=this.#t.get(e.id);this.#t.delete(e.id),e.answer?t?.done(e.answer):t?.fail(Error(e.error))},e}run(e,t,n){return this.#a(e,t).then(t=>new Promise((r,i)=>{let a=this.#r++,o=setTimeout(()=>{i(Error(`This program takes too long`)),this.close()},rt),s=e=>t=>{clearTimeout(o),e(t)};this.#t.set(a,{done:s(r),fail:s(i)}),this.#e??=this.#i();let c={id:a,key:e,wasm:t,input:n};this.#e.postMessage(c)}))}async#a(e,t){if(this.#n.has(e))return;let n=await t();return this.#n.add(e),n}close(){this.#e?.terminate(),this.#e=null,this.#n.clear();for(let{fail:e}of this.#t.values())e(Error(`Stopped`));this.#t.clear()}},at=class e{canvas;kernel;say;#e=new it;#t={parts:new Re,materials:new Re};#n=new Map;#r=new Map;#i=null;#a=!1;#o=null;constructor(e,t,n){this.canvas=e,this.kernel=t,this.say=n}#s(e){if(this.#o)throw this.#o;try{e(this.kernel)}catch(e){throw e instanceof Error?(this.#o=e,e):Error(String(e))}}static async open(t,n){return new e(t,await tt(t),n)}async#c(e){let{build:t}=e;if(t?.hash&&t.url){let n=t.url;return{key:t.hash,wasm:()=>ot(n,e.title)}}if(t?.ok===!1)throw Error(`${e.title} does not compile:\n${t.log}`);let{wasm:n,hash:r}=await $e(e,this.say);return{key:r,wasm:async()=>n}}#l(e,t,n={}){let r=this.#t.materials.of(e),i=JSON.stringify([t,n]);return this.#r.get(e)===i||(this.#s(e=>e.material(r,t,Object.keys(n),new Float32Array(Object.values(n)))),this.#r.set(e,i)),r}#u(e,t,n){let r=q(e,n.shader);return this.#l(t,r.files[`surface.wgsl`],J(r,n.params))}async#d(e,t,n){let r=K(n),i=q(e,r.program),{parts:a,materials:o}=K(i),s=J(i,r.params),{key:c,wasm:l}=await this.#c(i),u=JSON.stringify([c,r.seed,s]),d=this.#n.get(t);if(d?.name!==u){let e={seed:r.seed,tick:0,params:s,text:``},n=await this.#e.run(c,l,e);if(!(`parts`in n))throw Error(`${i.title} grows nothing`);d={name:u,boxes:n.parts.map(e=>{let n=this.#t.parts.of(`${t} ${a[e.name]}`);return this.#s(t=>t.part(n,e.corners,e.faces)),{part:n,own:a[e.name],in:o[e.material],box:Ie(e.corners)}})},this.#n.set(t,d)}let f={};for(let{part:i,own:a,in:o,box:s}of d.boxes){let c=r.materials[o];if(!c)throw Error(`${n.title} has no material ${o}`);f[a]={part:i,material:this.#u(e,`${t} ${o}`,c),box:s}}return f}async show(e,t){let n=[],r=[];for(let r of t.nodes){let i=t.assets[r.asset],a=await this.#d(e,B(i),q(e,i));for(let e of r.parts)a[e]&&n.push(...ze(a[e].part,a[e].material,r.place))}for(let n of t.steps){let i=t.assets[n.asset],a=q(e,i),o=await this.#d(e,B(i),a),{materials:s}=K(a),c=q(e,n.program),l=K(c),u={parts:l.parts.map(e=>o[e]?.part),materials:l.materials.map(t=>s[t]&&this.#u(e,`${B(i)} ${t}`,s[t]))};r.push({...await this.#c(c),data:n,seen:u,params:J(c,n.params)})}let{sun:i,sky:a}=t,o=this.#u(e,`floor`,t.floor);this.#s(e=>e.light(i.height,i.turn,i.strength,i.warmth,a.strength,o)),this.#i={still:new Float32Array(n),steps:r}}async lay(e,t,n){let r=await this.#d(e,t.id,t),i=n.map(e=>r[e]).filter(e=>e!==void 0),{places:a,width:o,height:s}=Le(i.map(e=>e.box)),c=i.flatMap((e,t)=>ze(e.part,e.material,a[t])),l=this.#l(`floor`,Pe),{sun:u,sky:d}=Fe;return this.#s(e=>e.light(u.height,u.turn,u.strength,u.warmth,d.strength,l)),this.#i={still:new Float32Array(c),steps:[]},{width:o,height:s}}async draw(e,t){let n=this.#i;if(!n||this.#a)return!1;this.#a=!0;try{let r=Math.max(Math.round(e*60),0),i=await Promise.all(n.steps.map(async({key:e,wasm:t,data:n,params:i,seen:a})=>{let o=await this.#e.run(e,t,{seed:1,tick:r,params:i,text:n.text});if(!(`places`in o))throw Error(`${n.id} places nothing`);return Be(o.places,a.parts,a.materials,n.place)}));return this.#f(n.still,i,t),!0}finally{this.#a=!1}}#f(e,t,n){let r=new Float32Array(e.length+t.reduce((e,t)=>e+t.length,0));r.set(e);let i=e.length;for(let e of t)r.set(e,i),i+=e.length;if(r.length%12)throw Error(`A place is not whole`);let a=this.canvas.getBoundingClientRect(),o=Math.min(devicePixelRatio,2),[s,c]=[a.width,a.height].map(e=>Math.max(Math.round(e*o),1));this.canvas.width!==s&&(this.canvas.width=s),this.canvas.height!==c&&(this.canvas.height=c),this.#s(e=>e.draw(s,c,new Float32Array(n),r))}close(){this.#i=null,this.#e.close(),this.#o||this.kernel.free()}};async function ot(e,t){let n=await fetch(e);if(!n.ok)throw Error(`${t} did not arrive (${n.status})`);return n.arrayBuffer()}var st=l(`<figcaption class="chip svelte-1ssb3n8"> </figcaption>`),ct=l(`<p class="error said text-sm radius-sm svelte-1ssb3n8" role="alert"> </p>`),lt=l(`<p class="said text-sm radius-sm svelte-1ssb3n8" role="status"> </p>`),ut=l(`<figure><canvas class="svelte-1ssb3n8"></canvas> <!> <!></figure>`);function dt(e,n){m(n,!0);let a=D(void 0),o=D(null),c=D(`Starting…`),l=D(0),u=F(e=>at.open(e,e=>S(c,e,!0))),f=F(async(e,t)=>{await n.prepare(e,t),_(l)}),b=F((e,t,n)=>e.draw(t,n)),k=C(()=>u.error??f.error??b.error);A(()=>{if(!T(a))return;let e=!1,t;return u.run(T(a)).then(n=>{if(e)return n?.close();t=n,S(o,n??null)}),()=>{e=!0,S(o,null),t?.close()}});let j=Promise.resolve(),M=C(()=>n.manifest.hash);A(()=>{let e=T(o);if(!e||!T(M))return;let t=!1;return j=j.then(async()=>{t||(await f.run(e,n.manifest),S(c,``))}),()=>{t=!0}});let N=``;A(()=>{let e=T(o);if(!e||!T(l))return;let t=requestAnimationFrame(function r(){let{second:i,camera:o}=n.moment(),s=T(a)?.getBoundingClientRect(),c=JSON.stringify([T(l),i,o,s?.width,s?.height]);c!==N&&!b.busy&&b.run(e,i,o).then(e=>{e!==!1&&(N=c)}),t=requestAnimationFrame(r)});return()=>cancelAnimationFrame(t)});function P(e){e.buttons&1&&n.orbit?.drag(e.movementX,e.movementY)}function I(e){let t=e=>{e.preventDefault(),n.orbit?.zoom(e.deltaY)};return n.orbit&&e.addEventListener(`wheel`,t,{passive:!1}),()=>e.removeEventListener(`wheel`,t)}var L=ut();let R;var z=i(L);E(z,e=>S(a,e),()=>T(a)),x(z,()=>I);var B=r(z,2),V=e=>{var t=st(),r=d(t,!0);h(()=>y(r,n.tag)),v(e,t)};t(B,e=>{n.tag&&e(V)});var H=r(B,2),U=e=>{var t=ct(),n=d(t,!0);h(()=>y(n,T(k))),v(e,t)},ee=e=>{var t=lt(),n=d(t,!0);h(()=>y(n,T(c))),v(e,t)};t(H,e=>{T(k)?e(U):T(c)&&e(ee,1)}),g(L),h(()=>{R=w(L,1,`radius svelte-1ssb3n8`,null,R,{turns:!!n.orbit}),p(z,`aria-label`,n.label)}),s(`pointerdown`,z,e=>n.orbit&&e.currentTarget.setPointerCapture(e.pointerId)),s(`pointermove`,z,P),v(e,L),O()}a([`pointerdown`,`pointermove`]);export{De as a,U as c,Ne as i,H as l,K as n,W as o,q as r,V as s,dt as t};