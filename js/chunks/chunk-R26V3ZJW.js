import{b as te}from"./chunk-5UEZLHBK.js";import{c as re}from"./chunk-E7BP54UT.js";import{a as C,c as S}from"./chunk-FCUAI3IH.js";import{d as E}from"./chunk-U72PHNV5.js";C();var O="https://assets.umipedia.com";function ye(e){return e.trim().toLowerCase().replace(/^\/+|\/+$/g,"").replace(/\.\.+/g,"").replace(/[^a-z0-9/_-]+/g,"-")}function ge(e,t,r=O){let s=te(e)??"dino",i=(r||O).replace(/\/+$/,""),a=ye(t)||"default";return`${i}/${s}/${a}`}function ct(e,t,r=O){return`${ge(e,t,r)}/manifest.json`}function dt(e,t){let r=(t||"").trim();if(!r)return"";if(/^(?:https?:\/\/|data:)/i.test(r))return r;let s=(e||O).replace(/\/+$/,""),i=r.replace(/^\/+/,"").split("/").filter(a=>a&&a!=="."&&a!=="..").join("/");return i?`${s}/${i}`:s}var ut=["v1_common","v2_rare","v3_epic","v4_legendary","v5_secret"],z=[1,2,4,7];function oe(e){return e>=z[3]?3:e>=z[2]?2:e>=z[1]?1:0}var pt={v1_common:.58,v2_rare:.25,v3_epic:.115,v4_legendary:.045,v5_secret:.01};var ft={duplicateReward:{v1_common:10,v2_rare:25,v3_epic:60,v4_legendary:160,v5_secret:400},craftCost:{v1_common:40,v2_rare:100,v3_epic:260,v4_legendary:700}};function mt(e){if(!e||typeof e!="object"||Array.isArray(e))return!1;let t=e;return t.schemaVersion===2&&Array.isArray(t.packs)&&!!t.cards&&typeof t.cards=="object"&&!Array.isArray(t.cards)}C();var P=E(S(),1),b=E(S(),1),h=E(S(),1);C();var be={data:""},ve=e=>{if(typeof window=="object"){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||be};var xe=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,he=/\/\*[^]*?\*\/|  +/g,ae=/\n+/g,k=(e,t)=>{let r="",s="",i="";for(let a in e){let o=e[a];a[0]=="@"?a[1]=="i"?r=a+" "+o+";":s+=a[1]=="f"?k(o,a):a+"{"+k(o,a[1]=="k"?"":t)+"}":typeof o=="object"?s+=k(o,t?t.replace(/([^,])+/g,n=>a.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,l=>/&/.test(l)?l.replace(/&/g,n):n?n+" "+l:l)):a):o!=null&&(a=a[1]=="-"?a:a.replace(/[A-Z]/g,"-$&").toLowerCase(),i+=k.p?k.p(a,o):a+":"+o+";")}return r+(t&&i?t+"{"+i+"}":i)+s},w={},se=e=>{if(typeof e=="object"){let t="";for(let r in e)t+=r+se(e[r]);return t}return e},Ce=(e,t,r,s,i)=>{let a=se(e),o=w[a]||(w[a]=(l=>{let c=0,u=11;for(;c<l.length;)u=101*u+l.charCodeAt(c++)>>>0;return"go"+u})(a));if(!w[o]){let l=a!==e?e:(c=>{let u,d,p=[{}];for(;u=xe.exec(c.replace(he,""));)u[4]?p.shift():u[3]?(d=u[3].replace(ae," ").trim(),p.unshift(p[0][d]=p[0][d]||{})):p[0][u[1]]=u[2].replace(ae," ").trim();return p[0]})(e);w[o]=k(i?{["@keyframes "+o]:l}:l,r?"":"."+o)}let n=r&&w.g;return r&&(w.g=w[o]),((l,c,u,d)=>{d?c.data=c.data.replace(d,l):c.data.indexOf(l)===-1&&(c.data=u?l+c.data:c.data+l)})(w[o],t,s,n),o},we=(e,t,r)=>e.reduce((s,i,a)=>{let o=t[a];if(o&&o.call){let n=o(r),l=n&&n.props&&n.props.className||/^go/.test(n)&&n;o=l?"."+l:n&&typeof n=="object"?n.props?"":k(n,""):n===!1?"":n}return s+i+(o??"")},"");function I(e){let t=this||{},r=e.call?e(t.p):e;return Ce(r.unshift?r.raw?we(r,[].slice.call(arguments,1),t.p):r.reduce((s,i)=>Object.assign(s,i&&i.call?i(t.p):i),{}):r,ve(t.target),t.g,t.o,t.k)}var ie,G,H,bt=I.bind({g:1}),y=I.bind({k:1});function ne(e,t,r,s){k.p=t,ie=e,G=r,H=s}function g(e,t){let r=this||{};return function(){let s=arguments;function i(a,o){let n=Object.assign({},a),l=n.className||i.className;r.p=Object.assign({theme:G&&G()},n),r.o=/go\d/.test(l),n.className=I.apply(r,s)+(l?" "+l:""),t&&(n.ref=o);let c=e;return e[0]&&(c=n.as||e,delete n.as),H&&c[0]&&H(n),ie(c,n)}return t?t(i):i}}var _=E(S(),1);var A=E(S(),1),ke=e=>typeof e=="function",U=(e,t)=>ke(e)?e(t):e,Ae=(()=>{let e=0;return()=>(++e).toString()})(),le=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),_e=20,Y="default",ce=(e,t)=>{let{toastLimit:r}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,r)};case 1:return{...e,toasts:e.toasts.map(o=>o.id===t.toast.id?{...o,...t.toast}:o)};case 2:let{toast:s}=t;return ce(e,{type:e.toasts.find(o=>o.id===s.id)?1:0,toast:s});case 3:let{toastId:i}=t;return{...e,toasts:e.toasts.map(o=>o.id===i||i===void 0?{...o,dismissed:!0,visible:!1}:o)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(o=>o.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let a=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(o=>({...o,pauseDuration:o.pauseDuration+a}))}}},L=[],de={toasts:[],pausedAt:void 0,settings:{toastLimit:_e}},x={},ue=(e,t=Y)=>{x[t]=ce(x[t]||de,e),L.forEach(([r,s])=>{r===t&&s(x[t])})},pe=e=>Object.keys(x).forEach(t=>ue(e,t)),Te=e=>Object.keys(x).find(t=>x[t].toasts.some(r=>r.id===e)),$=(e=Y)=>t=>{ue(t,e)},Ee={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},Se=(e={},t=Y)=>{let[r,s]=(0,P.useState)(x[t]||de),i=(0,P.useRef)(x[t]);(0,P.useEffect)(()=>(i.current!==x[t]&&s(x[t]),L.push([t,s]),()=>{let o=L.findIndex(([n])=>n===t);o>-1&&L.splice(o,1)}),[t]);let a=r.toasts.map(o=>{var n,l,c;return{...e,...e[o.type],...o,removeDelay:o.removeDelay||((n=e[o.type])==null?void 0:n.removeDelay)||e?.removeDelay,duration:o.duration||((l=e[o.type])==null?void 0:l.duration)||e?.duration||Ee[o.type],style:{...e.style,...(c=e[o.type])==null?void 0:c.style,...o.style}}});return{...r,toasts:a}},Pe=(e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:r?.id||Ae()}),D=e=>(t,r)=>{let s=Pe(t,e,r);return $(s.toasterId||Te(s.id))({type:2,toast:s}),s.id},f=(e,t)=>D("blank")(e,t);f.error=D("error");f.success=D("success");f.loading=D("loading");f.custom=D("custom");f.dismiss=(e,t)=>{let r={type:3,toastId:e};t?$(t)(r):pe(r)};f.dismissAll=e=>f.dismiss(void 0,e);f.remove=(e,t)=>{let r={type:4,toastId:e};t?$(t)(r):pe(r)};f.removeAll=e=>f.remove(void 0,e);f.promise=(e,t,r)=>{let s=f.loading(t.loading,{...r,...r?.loading});return typeof e=="function"&&(e=e()),e.then(i=>{let a=t.success?U(t.success,i):void 0;return a?f.success(a,{id:s,...r,...r?.success}):f.dismiss(s),i}).catch(i=>{let a=t.error?U(t.error,i):void 0;a?f.error(a,{id:s,...r,...r?.error}):f.dismiss(s)}),e};var Ie=1e3,De=(e,t="default")=>{let{toasts:r,pausedAt:s}=Se(e,t),i=(0,b.useRef)(new Map).current,a=(0,b.useCallback)((d,p=Ie)=>{if(i.has(d))return;let m=setTimeout(()=>{i.delete(d),o({type:4,toastId:d})},p);i.set(d,m)},[]);(0,b.useEffect)(()=>{if(s)return;let d=Date.now(),p=r.map(m=>{if(m.duration===1/0)return;let M=(m.duration||0)+m.pauseDuration-(d-m.createdAt);if(M<0){m.visible&&f.dismiss(m.id);return}return setTimeout(()=>f.dismiss(m.id,t),M)});return()=>{p.forEach(m=>m&&clearTimeout(m))}},[r,s,t]);let o=(0,b.useCallback)($(t),[t]),n=(0,b.useCallback)(()=>{o({type:5,time:Date.now()})},[o]),l=(0,b.useCallback)((d,p)=>{o({type:1,toast:{id:d,height:p}})},[o]),c=(0,b.useCallback)(()=>{s&&o({type:6,time:Date.now()})},[s,o]),u=(0,b.useCallback)((d,p)=>{let{reverseOrder:m=!1,gutter:M=8,defaultPosition:Q}=p||{},V=r.filter(v=>(v.position||Q)===(d.position||Q)&&v.height),me=V.findIndex(v=>v.id===d.id),ee=V.filter((v,B)=>B<me&&v.visible).length;return V.filter(v=>v.visible).slice(...m?[ee+1]:[0,ee]).reduce((v,B)=>v+(B.height||0)+M,0)},[r]);return(0,b.useEffect)(()=>{r.forEach(d=>{if(d.dismissed)a(d.id,d.removeDelay);else{let p=i.get(d.id);p&&(clearTimeout(p),i.delete(d.id))}})},[r,a]),{toasts:r,handlers:{updateHeight:l,startPause:n,endPause:c,calculateOffset:u}}},Me=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,Oe=y`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Re=y`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,Le=g("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Me} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${Oe} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${Re} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,Ue=y`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,$e=g("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${Ue} 1s linear infinite;
`,je=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Ne=y`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,Ke=g("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${je} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${Ne} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,Ve=g("div")`
  position: absolute;
`,Be=g("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,ze=y`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Fe=g("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${ze} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,Ge=({toast:e})=>{let{icon:t,type:r,iconTheme:s}=e;return t!==void 0?typeof t=="string"?_.createElement(Fe,null,t):t:r==="blank"?null:_.createElement(Be,null,_.createElement($e,{...s}),r!=="loading"&&_.createElement(Ve,null,r==="error"?_.createElement(Le,{...s}):_.createElement(Ke,{...s})))},He=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,Ye=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,Je="0%{opacity:0;} 100%{opacity:1;}",Xe="0%{opacity:1;} 100%{opacity:0;}",Ze=g("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,We=g("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,qe=(e,t)=>{let r=e.includes("top")?1:-1,[s,i]=le()?[Je,Xe]:[He(r),Ye(r)];return{animation:t?`${y(s)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${y(i)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},Qe=h.memo(({toast:e,position:t,style:r,children:s})=>{let i=e.height?qe(e.position||t||"top-center",e.visible):{opacity:0},a=h.createElement(Ge,{toast:e}),o=h.createElement(We,{...e.ariaProps},U(e.message,e));return h.createElement(Ze,{className:e.className,style:{...i,...r,...e.style}},typeof s=="function"?s({icon:a,message:o}):h.createElement(h.Fragment,null,a,o))});ne(A.createElement);var et=({id:e,className:t,style:r,onHeightUpdate:s,children:i})=>{let a=A.useCallback(o=>{if(o){let n=()=>{let l=o.getBoundingClientRect().height;s(e,l)};n(),new MutationObserver(n).observe(o,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return A.createElement("div",{ref:a,className:t,style:r},i)},tt=(e,t)=>{let r=e.includes("top"),s=r?{top:0}:{bottom:0},i=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:le()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(r?1:-1)}px)`,...s,...i}},rt=I`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,R=16,Tt=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:s,children:i,toasterId:a,containerStyle:o,containerClassName:n})=>{let{toasts:l,handlers:c}=De(r,a);return A.createElement("div",{"data-rht-toaster":a||"",style:{position:"fixed",zIndex:9999,top:R,left:R,right:R,bottom:R,pointerEvents:"none",...o},className:n,onMouseEnter:c.startPause,onMouseLeave:c.endPause},l.map(u=>{let d=u.position||t,p=c.calculateOffset(u,{reverseOrder:e,gutter:s,defaultPosition:t}),m=tt(d,p);return A.createElement(et,{id:u.id,key:u.id,onHeightUpdate:c.updateHeight,className:u.visible?rt:"",style:m},u.type==="custom"?U(u.message,u):i?i(u):A.createElement(Qe,{toast:u,position:d}))}))},Et=f;C();var T=E(S(),1);var Z="dino_fossil_codex_v2",W="dino_collector_meta_v2",j="dino-codex-v2-updated",q=re,Mt=q.packs,fe=Object.values(q.cards),ot=fe.length,Ot=Object.keys(q.comboIndex).length,J={dust:0,freeDailyAvailable:!0,totalRolls:0,pityByPack:{},wishlistVotes:[]};function K(){try{return typeof window<"u"&&typeof window.localStorage<"u"}catch{return!1}}function X(){if(!K())return{};try{let e=window.localStorage.getItem(Z);if(!e)return{};let t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))return{};let r={};for(let[s,i]of Object.entries(t))i&&typeof i=="object"&&typeof i.cardId=="string"&&typeof i.imageUrl=="string"&&i.imageUrl.trim().length>0&&(r[s]=i);return r}catch{return{}}}function at(e){if(K())try{window.localStorage.setItem(Z,JSON.stringify(e)),window.dispatchEvent(new CustomEvent(j))}catch{}}function N(){if(!K())return{...J};try{let e=window.localStorage.getItem(W);if(!e)return{...J};let t=JSON.parse(e),r=new Date().toISOString().slice(0,10);return{dust:typeof t.dust=="number"&&Number.isFinite(t.dust)?Math.max(0,Math.floor(t.dust)):0,freeDailyAvailable:t.freeDailyDate?t.freeDailyDate!==r:!!(t.freeDailyAvailable??!0),freeDailyDate:t.freeDailyDate,totalRolls:typeof t.totalRolls=="number"?Math.max(0,Math.floor(t.totalRolls)):0,pityByPack:t.pityByPack&&typeof t.pityByPack=="object"?t.pityByPack:{},wishlistVotes:Array.isArray(t.wishlistVotes)?t.wishlistVotes:[]}}catch{return{...J}}}function st(e){let r={...N(),...e};if(K())try{window.localStorage.setItem(W,JSON.stringify(r)),window.dispatchEvent(new CustomEvent(j))}catch{}return r}function it(e){let t=N();return st({dust:typeof e.dust=="number"&&Number.isFinite(e.dust)?Math.max(0,Math.floor(e.dust)):t.dust,freeDailyAvailable:typeof e.freeDailyAvailable=="boolean"?e.freeDailyAvailable:t.freeDailyAvailable,freeDailyDate:e.freeDailyDate??t.freeDailyDate,totalRolls:typeof e.totalRolls=="number"&&Number.isFinite(e.totalRolls)?Math.max(0,Math.floor(e.totalRolls)):t.totalRolls,pityByPack:e.pityByPack&&typeof e.pityByPack=="object"?e.pityByPack:t.pityByPack,wishlistVotes:Array.isArray(e.wishlistVotes)?e.wishlistVotes:t.wishlistVotes})}function Rt(e,t){let r=X(),s=new Date().toISOString(),i=[];for(let a of e){if(!a?.cardId||!a?.imageUrl)continue;let o=r[a.cardId];o||i.push(a.cardId);let n=Math.max(a.copyCount||1,o?o.copyCount+(t?0:1):1);r[a.cardId]={cardId:a.cardId,packId:a.packId,seriesCode:a.seriesCode,comboId:a.comboId,matchKey:a.matchKey,era:a.era,diet:a.diet,locomotion:a.locomotion,rarity:a.rarity,themeAxis:a.themeAxis,cardSerial:a.cardSerial,cardNumber:a.cardNumber,imageUrl:a.imageUrl,...a.stats?{stats:a.stats}:o?.stats?{stats:o.stats}:{},lore:a.lore,copyCount:n,foilRank:a.foilRank??oe(n),unlockedAt:o?.unlockedAt||s,lastObtainedAt:s}}return at(r),t&&it(t),{newCardIds:i,totalUnlocked:Object.keys(r).length}}function Lt(){let[e,t]=(0,T.useState)(()=>X()),[r,s]=(0,T.useState)(()=>N());(0,T.useEffect)(()=>{let o=()=>{t(X()),s(N())},n=l=>{(l.key===Z||l.key===W)&&o()};return window.addEventListener(j,o),window.addEventListener("storage",n),()=>{window.removeEventListener(j,o),window.removeEventListener("storage",n)}},[]);let i=(0,T.useMemo)(()=>Object.values(e).sort((o,n)=>n.lastObtainedAt.localeCompare(o.lastObtainedAt)),[e]),a=o=>{let n=fe.filter(c=>c.packId===o),l=n.filter(c=>!!e[c.cardId]).length;return{owned:l,total:n.length,percent:n.length>0?Math.round(l/n.length*100):0}};return{unlockedMap:e,unlockedList:i,unlockedCount:i.length,totalCount:ot,collector:r,isUnlocked:o=>!!e[o],getUnlocked:o=>e[o]??null,getPackProgress:a}}export{O as a,ge as b,ct as c,dt as d,ut as e,pt as f,ft as g,mt as h,Tt as i,Et as j,q as k,fe as l,st as m,it as n,Rt as o,Lt as p};
