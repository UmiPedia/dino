import{C as T,o as N,q as C,u as S,v as E,x as w}from"./chunk-B2OFIGB5.js";import{a as A,b as v}from"./chunk-ALNIXQVN.js";A();var I=(v?.UMIPEDIA_API_URL||"https://api.umipedia.com").replace(/\/$/,""),O=3e4,x="ai_settings",P="dino_byok_tier_models",k=class extends Error{constructor(e="Out of Amber Energy! Answer trivia to restore +1 Amber."){super(e),this.name="OutOfEnergyError"}};function $(t){let e=(t||"").trim(),r=e.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);return r&&r[1]?r[1].trim():e.replace(/```json/gi,"").replace(/```/g,"").trim()}function z(t){try{let e=$(t);return e?JSON.parse(e):null}catch{return null}}function M(){if(typeof localStorage>"u")return{};try{let t=localStorage.getItem(P);if(t)return JSON.parse(t)}catch{}return{}}function B(t){if(!(typeof localStorage>"u"))try{localStorage.setItem(P,JSON.stringify(t))}catch{}}function K(){let t=E();if(t?.apiKey||typeof localStorage>"u")return t;try{let e=localStorage.getItem(x);if(!e)return t;let r=JSON.parse(e);if(r.apiKey&&r.apiKey.trim().length>=6){let a=r.provider==="gemini"?"gemini":"openai-compatible",o={apiKey:r.apiKey.trim(),provider:a,baseUrl:r.apiUrl?.trim()||"",model:r.modelFlash?.trim()||r.modelPro?.trim()||"",shareAcrossUmiPedia:!1};return S(o),B({modelPro:r.modelPro?.trim()||"",modelFlash:r.modelFlash?.trim()||"",modelImage:r.modelImage?.trim()||""}),localStorage.removeItem(x),o}}catch{}return t}function b(){let t=K(),e=M(),r=!!(t?.apiKey&&t.apiKey.trim().length>=6),a=t?.provider||"default";return{provider:r?a==="gemini"?"gemini":a==="openai"?"openai":"openai-compatible":"default",apiKey:t?.apiKey||"",apiUrl:t?.baseUrl||"",modelPro:e.modelPro||"",modelFlash:e.modelFlash||t?.model||"",modelImage:e.modelImage||"",shareAcrossUmiPedia:!!t?.shareAcrossUmiPedia}}function J(t){let e=t.provider==="default"?"":t.apiKey.trim(),r=t.provider==="gemini"?"gemini":"openai-compatible";S({apiKey:e,provider:r,baseUrl:t.apiUrl.trim(),model:t.modelFlash.trim()||t.modelPro.trim(),shareAcrossUmiPedia:!!(t.shareAcrossUmiPedia&&e)}),B({modelPro:t.modelPro.trim(),modelFlash:t.modelFlash.trim(),modelImage:t.modelImage.trim()})}function W(){let t=b();return!!(t.apiKey&&t.apiKey.trim().length>=6)}function _(t=b()){return t.apiKey.trim().length>=6&&t.modelImage.trim().length>0}function R(t){if(t&&t.trim())return t.trim();if(typeof window<"u"){let e=window.turnstileToken;if(e&&typeof e=="string"&&e.trim())return e.trim()}return null}function D(t){let e=t.data??t.result;if(typeof e=="string")return e.trim();if(e&&typeof e=="object"){let r=e;return typeof r.text=="string"?r.text.trim():JSON.stringify(e)}return""}function F(t){let e=t.data??t.result;if(typeof e=="string")return e.trim();if(e&&typeof e=="object"){let r=e;if(typeof r.url=="string")return r.url.trim()}return""}function L(t,e){return e==="image"?t.modelImage.trim():e==="pro"?t.modelPro.trim():t.modelFlash.trim()}function G(t,e,r){let a={"Content-Type":"application/json"};if(!!(t.apiKey&&t.apiKey.trim().length>=6)){a["X-BYOK-Key"]=t.apiKey.trim(),a["X-BYOK-Provider"]=t.provider==="gemini"?"gemini":"openai-compatible",t.apiUrl.trim()&&(a["X-BYOK-Url"]=t.apiUrl.trim());let i=L(t,e);i&&(a["X-BYOK-Model"]=i)}let d=R(r.turnstileToken);return d&&(a["X-Turnstile-Token"]=d),r.forceNew&&(a["X-Force-New"]="true"),r.devVisorEnabled&&(a["X-Dev-Visor"]="true"),a}var V=new Set(["dino-chat","free-chat"]);async function q(t,e){let r=b(),a=!!(r.apiKey&&r.apiKey.trim().length>=6),o=w(T.language),d=!V.has(e.module.toLowerCase());if(!e.skipEnergy&&!a&&(e.forceNew||!d)&&N().energy<=0)throw typeof window<"u"&&window.dispatchEvent(new Event("out-of-amber-energy")),new k;let i=R(e.turnstileToken),c={site:"dino",module:e.module,action:e.jsonMode?"json":"text",prompt:t,lang:o,forceNew:!!e.forceNew,...i?{turnstileToken:i}:{},...e.assetRoll?{assetRoll:e.assetRoll}:{},options:{modelType:e.modelType,jsonMode:!!e.jsonMode,...e.temperature!==void 0?{temperature:e.temperature}:{},...e.systemInstruction?{systemInstruction:e.systemInstruction}:{},...e.messages?.length?{messages:e.messages}:{}}},p=G(r,e.modelType,{forceNew:e.forceNew,turnstileToken:i,devVisorEnabled:e.devVisorEnabled}),m=typeof AbortController<"u"?new AbortController:null,u=m?setTimeout(()=>m.abort(),O):null;try{let s=await fetch(`${I}/v1/generate`,{method:"POST",headers:p,credentials:"include",body:JSON.stringify(c),...m?{signal:m.signal}:{}}),n=await s.json().catch(()=>({}));if(!s.ok){let f=n.type||n.error?.type||"",l=n.error?.message||`Gateway Error (${s.status})`;return s.status===429?{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:l,notice:{type:"rate_limit",message:f||l}}:s.status===403?{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:l,notice:{type:"turnstile_needed",message:f||l}}:{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:l,notice:{type:"gateway_error",message:l}}}let h=!!n.cached,y=h||a||e.skipEnergy?0:n.energySpent??1;return y===1&&!e.skipEnergy&&!a&&!C(1).ok&&typeof window<"u"&&window.dispatchEvent(new Event("out-of-amber-energy")),{data:D(n),isCached:h,isCornerstone:!!n.isCornerstone,poolSize:n.poolSize??(h?1:0),variantId:n.variantId,cacheKey:n.cacheKey,energySpent:y,contributorWriteBack:!!n.contributorWriteBack,devVisor:n.devVisor,...n.rolledAsset?{rolledAsset:n.rolledAsset}:{},...n.rollNotice?{rollNotice:n.rollNotice}:{}}}catch(s){let n=typeof s=="object"&&s!==null&&"name"in s&&s.name==="AbortError";return{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:n?"Gateway request timed out (>30s)":"Gateway unreachable",notice:{type:"offline_fallback",message:n?"Gateway request timed out (>30s)":"Gateway unreachable"}}}finally{u&&clearTimeout(u)}}async function H(t,e){let r=b();if(!_(r))return{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:r.apiKey.trim().length>=6?"byok_image_model_required":"official_image_gen_disabled"};let a=w(T.language),o=R(e.turnstileToken),d={site:"dino",module:e.module,action:"image",prompt:t,lang:a,forceNew:!!e.forceNew,...o?{turnstileToken:o}:{},...e.assetRoll?{assetRoll:e.assetRoll}:{},options:{modelType:"image",aspectRatio:e.aspectRatio||"16:9"}},i=G(r,"image",{forceNew:e.forceNew,turnstileToken:o,devVisorEnabled:e.devVisorEnabled}),c=typeof AbortController<"u"?new AbortController:null,p=c?setTimeout(()=>c.abort(),O):null;try{let m=await fetch(`${I}/v1/generate`,{method:"POST",headers:i,credentials:"include",body:JSON.stringify(d),...c?{signal:c.signal}:{}}),u=await m.json().catch(()=>({}));return m.ok?{data:F(u),isCached:!1,isCornerstone:!1,poolSize:0,variantId:u.variantId,cacheKey:u.cacheKey,energySpent:0,contributorWriteBack:!1,devVisor:u.devVisor}:{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:u.error?.message||`Image Gateway Error (${m.status})`}}catch{return{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:"Image gateway unreachable"}}finally{p&&clearTimeout(p)}}async function X(t,e,r){if(!t||!e)return!1;try{let a={cacheKey:t,variantId:e,signal:r};return(await fetch(`${I}/v1/feedback`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a),keepalive:!0})).ok}catch{return!1}}function Q(t,e,r){let a=r==="heads"?"Specimen Alpha (Player)":"Specimen Beta (Opponent)",o=`You are a World-Class Game Designer and Paleontology Expert.
Create a "Bullet-Screen" style battle script between two dinosaurs, where the user controls Specimen Alpha.
This is an interactive narrative with 1 to 3 "Rock-Paper-Scissors" (RPS) turning points.

Specimen Alpha (Player's side):
Name: ${t.name}
Stats: ${t.stats.length}, ${t.stats.weight}, ${t.stats.diet}
Behavior: ${t.behavior}

Specimen Beta (Opponent's side):
Name: ${e.name}
Stats: ${e.stats.length}, ${e.stats.weight}, ${e.stats.diet}
Behavior: ${e.behavior}

Return a valid JSON object following this exact structure.
CRITICAL: The text values in this structure are just PLACEHOLDERS. DO NOT copy them. You MUST write original, dynamic, and highly creative narrative text for EVERY line, tailored to the specific dinosaurs fighting!

{
  "alphaAdvantage": 0,
  "opening": [
    { "speaker": "narrator", "text": "<Generate a highly creative, unique opening scene description>" },
    { "speaker": "alpha", "text": "<Generate Alpha's unique opening action/roar>" }
  ],
  "turningPoints": [
    {
      "promptText": "<Generate a unique turning point event! e.g., Beta lunges for the neck!>",
      "opponentMove": "rock",
      "winOutcome": [ { "speaker": "alpha", "text": "<Creative outcome if Alpha successfully counters>" } ],
      "loseOutcome": [ { "speaker": "beta", "text": "<Creative outcome if Beta lands the hit>" } ],
      "drawOutcome": [ { "speaker": "narrator", "text": "<Creative outcome for a struggling draw>" } ]
    }
  ],
  "endingAlphaWins": [ { "speaker": "narrator", "text": "<Creative epic victory scene for Alpha!>" } ],
  "endingBetaWins": [ { "speaker": "narrator", "text": "<Creative epic victory scene for Beta!>" } ]
}

REQUIREMENTS:
1. alphaAdvantage: Use -1 if Alpha is naturally weaker, +1 if stronger, 0 if even.
2. turningPoints: Must contain 1 to 3 items. opponentMove must be "rock", "paper", or "scissors". Randomize it.
3. Lines must be short, punchy (max 10-15 words per line).
4. speaker must be "narrator", "alpha", or "beta".
5. IF ALPHA NORMALLY CANNOT WIN, provide an endingAlphaWins anyway! It should represent a lucky or miraculous victory against the odds. IF BETA NORMALLY CANNOT WIN, provide endingBetaWins!
6. Provide ONLY the JSON object, ensure it can be parsed.
7. CRITICAL: The coin flip was won by ${a}. This dinosaur MUST take the VERY FIRST physical action or attack in the opening scene!`;return{prompt:`Simulate a completely UNIQUE and cinematic encounter between ${t.name} and ${e.name}. Be extremely creative with the environment and actions. Do NOT copy the JSON placeholder texts. Return the localized JSON script.`,systemInstruction:o}}function Z(t,e,r,a,o){let d=`${t},${e},${r}`,i=["12,56,43","22,75,32","45,100,100"];try{let l=v?.GOLDEN_RATIOS;if(l){let g=JSON.parse(l);Array.isArray(g)&&(i=g)}}catch{}if(i.includes(d))return{prob:100,isGolden:!0};let c=a.split("").reduce((l,g)=>l+g.charCodeAt(0),0),p=o.split("").reduce((l,g)=>l+g.charCodeAt(0),0),m=10+c*p%35,u=1+c*p*2%100,s=1+c*p*3%160,n=Math.abs(t-m)/35,h=Math.abs(e-u)/100,y=Math.abs(r-s)/160,f=95-(n+h+y)/3*90;return{prob:Math.max(1,Math.min(95,Math.round(f))),isGolden:!1}}function ee(t,e,r,a,o,d,i){let c=i?`
CRITICAL INSTRUCTION: The player has triggered a SECRET ENDING. They execute a flawless, legendary, and mind-bendingly perfect maneuver that completely baffles the dinosaur. They survive with 100% certainty in the most spectacular, epic, and hilarious way possible. Make it feel like a secret easter egg unlocked! DO NOT mention any numbers or ratios.`:"";return`
You are a highly imaginative and entertaining RPG Game Master.
The player has encountered a ${t.name} in the bizarre and fantastical ${e.name}.

PLAYER STATS (For your reference to shape the narrative tone, DO NOT explicitly mention these numbers):
- Top Speed: ${r} km/h (High speed means agile/fast escapes, low means sluggish)
- Stealth/Agility: ${a}/100 (High stealth means sneaky/ninja-like, low means clumsy)
- Intelligence/Wit: ${o}/100 (High int means clever traps/solutions, low means brute force/panic)

ENCOUNTER DATA:
- Dinosaur Threat: ${t.name} (Era: ${t.era}, Behavior: ${t.behavior})
- Environment: ${e.name} (${e.desc})
- Calculated Survival Probability: ${d}% (Use this to determine the outcome, DO NOT explicitly state this percentage)

YOUR TASK:
Deliver a highly entertaining, imaginative, and slightly absurd narrative as a sequence of short RPG log entries.
DO NOT write a traditional short story. Write 5 to 8 bite-sized paragraphs (each 1-2 sentences).
1. Describe the surreal environment and the sudden appearance of the dinosaur.
2. The player attempts to interact with or escape the dinosaur using methods inspired by their stats (e.g., if speed is high, they sprint; if int is high, they build a trap). DO NOT mention the exact stat numbers.
3. The decisive moment based on the survival probability.
4. If probability > 60%, a hilarious or epic narrow escape. If < 40%, a comical or brutal demise. If middle, a weird cliffhanger.${c}

Tone: Fun, imaginative, slightly absurd, formatted like a retro text RPG.
Separate each entry with a single newline. DO NOT include formatting like bolding or prefixes like "[System]" in the actual output, just write the raw text paragraph by paragraph. DO NOT explicitly mention the raw stat numbers, percentages, or hidden combos.
`}function te(t,e,r){return`
You are a dramatic, highly knowledgeable Paleontologist and Evolutionary Biologist. 
Your task is to take three evolutionary traits chosen by the user and create a two-part narrative.

THE USER'S CHOSEN TRAITS:
- Era: ${t}
- Diet: ${e}
- Locomotion: ${r}

Create a fictional apex creature based on these traits, then pivot to the real prehistoric creature that most closely matches them.

Return a JSON object with the following structure:
{
  "fictionalName": "A cool, dramatic name for the fictional creature.",
  "fictionalDescription": "Dramatic, cinematic description of this hypothetical perfect creature.",
  "transitionPhrase": "A dramatic pivot phrase, e.g., 'But nature is often stranger than fiction...'",
  "realCreatureName": "The actual scientifically accurate prehistoric creature that matches the tags.",
  "realCreatureDescription": "Explanation of how it perfectly adapted to these traits.",
  "realCreatureFacts": ["Fact 1", "Fact 2", "Fact 3"]
}
`}function re(t,e,r){return`A dramatic, cinematic, highly detailed concept art of a fictional perfect prehistoric creature with the following traits: Era: ${t}, Diet: ${e}, Locomotion: ${r}. Terrifying, apex predator, realistic textures, dramatic lighting, masterpiece.`}export{I as a,k as b,z as c,b as d,J as e,W as f,_ as g,q as h,H as i,X as j,Q as k,Z as l,ee as m,te as n,re as o};
