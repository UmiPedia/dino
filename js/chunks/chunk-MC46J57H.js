import{a as A,c as O}from"./chunk-ALNIXQVN.js";import{d as I}from"./chunk-U72PHNV5.js";A();var D=I(O(),1),b=I(O(),1),x=I(O(),1);A();var ee={data:""},te=e=>{if(typeof window=="object"){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||ee};var ae=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,re=/\/\*[^]*?\*\/|  +/g,U=/\n+/g,k=(e,t)=>{let a="",s="",i="";for(let o in e){let r=e[o];o[0]=="@"?o[1]=="i"?a=o+" "+r+";":s+=o[1]=="f"?k(r,o):o+"{"+k(r,o[1]=="k"?"":t)+"}":typeof r=="object"?s+=k(r,t?t.replace(/([^,])+/g,n=>o.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,l=>/&/.test(l)?l.replace(/&/g,n):n?n+" "+l:l)):o):r!=null&&(o=o[1]=="-"?o:o.replace(/[A-Z]/g,"-$&").toLowerCase(),i+=k.p?k.p(o,r):o+":"+r+";")}return a+(t&&i?t+"{"+i+"}":i)+s},w={},V=e=>{if(typeof e=="object"){let t="";for(let a in e)t+=a+V(e[a]);return t}return e},se=(e,t,a,s,i)=>{let o=V(e),r=w[o]||(w[o]=(l=>{let c=0,p=11;for(;c<l.length;)p=101*p+l.charCodeAt(c++)>>>0;return"go"+p})(o));if(!w[r]){let l=o!==e?e:(c=>{let p,d,u=[{}];for(;p=ae.exec(c.replace(re,""));)p[4]?u.shift():p[3]?(d=p[3].replace(U," ").trim(),u.unshift(u[0][d]=u[0][d]||{})):u[0][p[1]]=p[2].replace(U," ").trim();return u[0]})(e);w[r]=k(i?{["@keyframes "+r]:l}:l,a?"":"."+r)}let n=a&&w.g;return a&&(w.g=w[r]),((l,c,p,d)=>{d?c.data=c.data.replace(d,l):c.data.indexOf(l)===-1&&(c.data=p?l+c.data:c.data+l)})(w[r],t,s,n),r},oe=(e,t,a)=>e.reduce((s,i,o)=>{let r=t[o];if(r&&r.call){let n=r(a),l=n&&n.props&&n.props.className||/^go/.test(n)&&n;r=l?"."+l:n&&typeof n=="object"?n.props?"":k(n,""):n===!1?"":n}return s+i+(r??"")},"");function j(e){let t=this||{},a=e.call?e(t.p):e;return se(a.unshift?a.raw?oe(a,[].slice.call(arguments,1),t.p):a.reduce((s,i)=>Object.assign(s,i&&i.call?i(t.p):i),{}):a,te(t.target),t.g,t.o,t.k)}var q,S,F,He=j.bind({g:1}),y=j.bind({k:1});function Y(e,t,a,s){k.p=t,q=e,S=a,F=s}function g(e,t){let a=this||{};return function(){let s=arguments;function i(o,r){let n=Object.assign({},o),l=n.className||i.className;a.p=Object.assign({theme:S&&S()},n),a.o=/go\d/.test(l),n.className=j.apply(a,s)+(l?" "+l:""),t&&(n.ref=r);let c=e;return e[0]&&(c=n.as||e,delete n.as),F&&c[0]&&F(n),q(c,n)}return t?t(i):i}}var $=I(O(),1);var E=I(O(),1),ie=e=>typeof e=="function",P=(e,t)=>ie(e)?e(t):e,ne=(()=>{let e=0;return()=>(++e).toString()})(),Z=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),le=20,H="default",G=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(r=>r.id===t.toast.id?{...r,...t.toast}:r)};case 2:let{toast:s}=t;return G(e,{type:e.toasts.find(r=>r.id===s.id)?1:0,toast:s});case 3:let{toastId:i}=t;return{...e,toasts:e.toasts.map(r=>r.id===i||i===void 0?{...r,dismissed:!0,visible:!1}:r)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(r=>r.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let o=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(r=>({...r,pauseDuration:r.pauseDuration+o}))}}},z=[],J={toasts:[],pausedAt:void 0,settings:{toastLimit:le}},v={},K=(e,t=H)=>{v[t]=G(v[t]||J,e),z.forEach(([a,s])=>{a===t&&s(v[t])})},Q=e=>Object.keys(v).forEach(t=>K(e,t)),de=e=>Object.keys(v).find(t=>v[t].toasts.some(a=>a.id===e)),_=(e=H)=>t=>{K(t,e)},ce={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},pe=(e={},t=H)=>{let[a,s]=(0,D.useState)(v[t]||J),i=(0,D.useRef)(v[t]);(0,D.useEffect)(()=>(i.current!==v[t]&&s(v[t]),z.push([t,s]),()=>{let r=z.findIndex(([n])=>n===t);r>-1&&z.splice(r,1)}),[t]);let o=a.toasts.map(r=>{var n,l,c;return{...e,...e[r.type],...r,removeDelay:r.removeDelay||((n=e[r.type])==null?void 0:n.removeDelay)||e?.removeDelay,duration:r.duration||((l=e[r.type])==null?void 0:l.duration)||e?.duration||ce[r.type],style:{...e.style,...(c=e[r.type])==null?void 0:c.style,...r.style}}});return{...a,toasts:o}},ue=(e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:a?.id||ne()}),T=e=>(t,a)=>{let s=ue(t,e,a);return _(s.toasterId||de(s.id))({type:2,toast:s}),s.id},m=(e,t)=>T("blank")(e,t);m.error=T("error");m.success=T("success");m.loading=T("loading");m.custom=T("custom");m.dismiss=(e,t)=>{let a={type:3,toastId:e};t?_(t)(a):Q(a)};m.dismissAll=e=>m.dismiss(void 0,e);m.remove=(e,t)=>{let a={type:4,toastId:e};t?_(t)(a):Q(a)};m.removeAll=e=>m.remove(void 0,e);m.promise=(e,t,a)=>{let s=m.loading(t.loading,{...a,...a?.loading});return typeof e=="function"&&(e=e()),e.then(i=>{let o=t.success?P(t.success,i):void 0;return o?m.success(o,{id:s,...a,...a?.success}):m.dismiss(s),i}).catch(i=>{let o=t.error?P(t.error,i):void 0;o?m.error(o,{id:s,...a,...a?.error}):m.dismiss(s)}),e};var me=1e3,fe=(e,t="default")=>{let{toasts:a,pausedAt:s}=pe(e,t),i=(0,b.useRef)(new Map).current,o=(0,b.useCallback)((d,u=me)=>{if(i.has(d))return;let f=setTimeout(()=>{i.delete(d),r({type:4,toastId:d})},u);i.set(d,f)},[]);(0,b.useEffect)(()=>{if(s)return;let d=Date.now(),u=a.map(f=>{if(f.duration===1/0)return;let C=(f.duration||0)+f.pauseDuration-(d-f.createdAt);if(C<0){f.visible&&m.dismiss(f.id);return}return setTimeout(()=>m.dismiss(f.id,t),C)});return()=>{u.forEach(f=>f&&clearTimeout(f))}},[a,s,t]);let r=(0,b.useCallback)(_(t),[t]),n=(0,b.useCallback)(()=>{r({type:5,time:Date.now()})},[r]),l=(0,b.useCallback)((d,u)=>{r({type:1,toast:{id:d,height:u}})},[r]),c=(0,b.useCallback)(()=>{s&&r({type:6,time:Date.now()})},[s,r]),p=(0,b.useCallback)((d,u)=>{let{reverseOrder:f=!1,gutter:C=8,defaultPosition:R}=u||{},L=a.filter(h=>(h.position||R)===(d.position||R)&&h.height),W=L.findIndex(h=>h.id===d.id),B=L.filter((h,M)=>M<W&&h.visible).length;return L.filter(h=>h.visible).slice(...f?[B+1]:[0,B]).reduce((h,M)=>h+(M.height||0)+C,0)},[a]);return(0,b.useEffect)(()=>{a.forEach(d=>{if(d.dismissed)o(d.id,d.removeDelay);else{let u=i.get(d.id);u&&(clearTimeout(u),i.delete(d.id))}})},[a,o]),{toasts:a,handlers:{updateHeight:l,startPause:n,endPause:c,calculateOffset:p}}},ye=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,ge=y`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,be=y`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,he=g("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${ye} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${ge} 0.15s ease-out forwards;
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
    animation: ${be} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,ve=y`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,xe=g("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${ve} 1s linear infinite;
`,we=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,ke=y`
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
}`,Ee=g("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${we} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${ke} 0.2s ease-out forwards;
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
`,$e=g("div")`
  position: absolute;
`,De=g("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Ie=y`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Oe=g("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Ie} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,je=({toast:e})=>{let{icon:t,type:a,iconTheme:s}=e;return t!==void 0?typeof t=="string"?$.createElement(Oe,null,t):t:a==="blank"?null:$.createElement(De,null,$.createElement(xe,{...s}),a!=="loading"&&$.createElement($e,null,a==="error"?$.createElement(he,{...s}):$.createElement(Ee,{...s})))},Te=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,Ce=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,Ae="0%{opacity:0;} 100%{opacity:1;}",Ne="0%{opacity:1;} 100%{opacity:0;}",ze=g("div")`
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
`,Pe=g("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,_e=(e,t)=>{let a=e.includes("top")?1:-1,[s,i]=Z()?[Ae,Ne]:[Te(a),Ce(a)];return{animation:t?`${y(s)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${y(i)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},Le=x.memo(({toast:e,position:t,style:a,children:s})=>{let i=e.height?_e(e.position||t||"top-center",e.visible):{opacity:0},o=x.createElement(je,{toast:e}),r=x.createElement(Pe,{...e.ariaProps},P(e.message,e));return x.createElement(ze,{className:e.className,style:{...i,...a,...e.style}},typeof s=="function"?s({icon:o,message:r}):x.createElement(x.Fragment,null,o,r))});Y(E.createElement);var Me=({id:e,className:t,style:a,onHeightUpdate:s,children:i})=>{let o=E.useCallback(r=>{if(r){let n=()=>{let l=r.getBoundingClientRect().height;s(e,l)};n(),new MutationObserver(n).observe(r,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return E.createElement("div",{ref:o,className:t,style:a},i)},Se=(e,t)=>{let a=e.includes("top"),s=a?{top:0}:{bottom:0},i=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:Z()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(a?1:-1)}px)`,...s,...i}},Fe=j`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,N=16,Je=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:s,children:i,toasterId:o,containerStyle:r,containerClassName:n})=>{let{toasts:l,handlers:c}=fe(a,o);return E.createElement("div",{"data-rht-toaster":o||"",style:{position:"fixed",zIndex:9999,top:N,left:N,right:N,bottom:N,pointerEvents:"none",...r},className:n,onMouseEnter:c.startPause,onMouseLeave:c.endPause},l.map(p=>{let d=p.position||t,u=c.calculateOffset(p,{reverseOrder:e,gutter:s,defaultPosition:t}),f=Se(d,u);return E.createElement(Me,{id:p.id,key:p.id,onHeightUpdate:c.updateHeight,className:p.visible?Fe:"",style:f},p.type==="custom"?P(p.message,p):i?i(p):E.createElement(Le,{toast:p,position:d}))}))},Ke=m;export{Je as a,Ke as b};
