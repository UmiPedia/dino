import{j as C,l as R,p as S,q as A,s as T,x as w}from"./chunk-5UEZLHBK.js";import{a as x,b as v}from"./chunk-FCUAI3IH.js";x();var I=(v?.UMIPEDIA_API_URL||"https://api.umipedia.com").replace(/\/$/,""),O=3e4,E="ai_settings",P="dino_byok_tier_models",k=class extends Error{constructor(t="Out of Amber Energy! Answer trivia to restore +1 Amber."){super(t),this.name="OutOfEnergyError"}};function G(e){let t=(e||"").trim(),r=t.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);return r&&r[1]?r[1].trim():t.replace(/```json/gi,"").replace(/```/g,"").trim()}function z(e){try{let t=G(e);return t?JSON.parse(t):null}catch{return null}}function U(){if(typeof localStorage>"u")return{};try{let e=localStorage.getItem(P);if(e)return JSON.parse(e)}catch{}return{}}function $(e){if(!(typeof localStorage>"u"))try{localStorage.setItem(P,JSON.stringify(e))}catch{}}function M(){let e=A();if(e?.apiKey||typeof localStorage>"u")return e;try{let t=localStorage.getItem(E);if(!t)return e;let r=JSON.parse(t);if(r.apiKey&&r.apiKey.trim().length>=6){let a=r.provider==="gemini"?"gemini":"openai-compatible",i={apiKey:r.apiKey.trim(),provider:a,baseUrl:r.apiUrl?.trim()||"",model:r.modelFlash?.trim()||r.modelPro?.trim()||"",shareAcrossUmiPedia:!1};return S(i),$({modelPro:r.modelPro?.trim()||"",modelFlash:r.modelFlash?.trim()||"",modelImage:r.modelImage?.trim()||""}),localStorage.removeItem(E),i}}catch{}return e}function b(){let e=M(),t=U(),r=!!(e?.apiKey&&e.apiKey.trim().length>=6),a=e?.provider||"default";return{provider:r?a==="gemini"?"gemini":a==="openai"?"openai":"openai-compatible":"default",apiKey:e?.apiKey||"",apiUrl:e?.baseUrl||"",modelPro:t.modelPro||"",modelFlash:t.modelFlash||e?.model||"",modelImage:t.modelImage||"",shareAcrossUmiPedia:!!e?.shareAcrossUmiPedia}}function J(e){let t=e.provider==="default"?"":e.apiKey.trim(),r=e.provider==="gemini"?"gemini":"openai-compatible";S({apiKey:t,provider:r,baseUrl:e.apiUrl.trim(),model:e.modelFlash.trim()||e.modelPro.trim(),shareAcrossUmiPedia:!!(e.shareAcrossUmiPedia&&t)}),$({modelPro:e.modelPro.trim(),modelFlash:e.modelFlash.trim(),modelImage:e.modelImage.trim()})}function W(){let e=b();return!!(e.apiKey&&e.apiKey.trim().length>=6)}function K(e=b()){return e.apiKey.trim().length>=6&&e.modelImage.trim().length>0}function N(e){if(e&&e.trim())return e.trim();if(typeof window<"u"){let t=window.turnstileToken;if(t&&typeof t=="string"&&t.trim())return t.trim()}return null}function _(e){let t=e.data??e.result;if(typeof t=="string")return t.trim();if(t&&typeof t=="object"){let r=t;return typeof r.text=="string"?r.text.trim():JSON.stringify(t)}return""}function F(e){let t=e.data??e.result;if(typeof t=="string")return t.trim();if(t&&typeof t=="object"){let r=t;if(typeof r.url=="string")return r.url.trim()}return""}function L(e,t){return t==="image"?e.modelImage.trim():t==="pro"?e.modelPro.trim():e.modelFlash.trim()}function B(e,t,r){let a={"Content-Type":"application/json"};if(!!(e.apiKey&&e.apiKey.trim().length>=6)){a["X-BYOK-Key"]=e.apiKey.trim(),a["X-BYOK-Provider"]=e.provider==="gemini"?"gemini":"openai-compatible",e.apiUrl.trim()&&(a["X-BYOK-Url"]=e.apiUrl.trim());let o=L(e,t);o&&(a["X-BYOK-Model"]=o)}let d=N(r.turnstileToken);return d&&(a["X-Turnstile-Token"]=d),r.forceNew&&(a["X-Force-New"]="true"),r.devVisorEnabled&&(a["X-Dev-Visor"]="true"),a}var V=new Set(["dino-chat","free-chat"]);async function H(e,t){let r=b(),a=!!(r.apiKey&&r.apiKey.trim().length>=6),i=T(w.language),d=!V.has(t.module.toLowerCase());if(!t.skipEnergy&&!a&&(t.forceNew||!d)&&C().energy<=0)throw typeof window<"u"&&window.dispatchEvent(new Event("out-of-amber-energy")),new k;let o=N(t.turnstileToken),c={site:"dino",module:t.module,action:t.jsonMode?"json":"text",prompt:e,lang:i,forceNew:!!t.forceNew,...o?{turnstileToken:o}:{},...t.assetRoll?{assetRoll:t.assetRoll}:{},options:{modelType:t.modelType,jsonMode:!!t.jsonMode,...t.temperature!==void 0?{temperature:t.temperature}:{},...t.systemInstruction?{systemInstruction:t.systemInstruction}:{},...t.messages?.length?{messages:t.messages}:{}}},p=B(r,t.modelType,{forceNew:t.forceNew,turnstileToken:o,devVisorEnabled:t.devVisorEnabled}),m=typeof AbortController<"u"?new AbortController:null,u=m?setTimeout(()=>m.abort(),O):null;try{let s=await fetch(`${I}/v1/generate`,{method:"POST",headers:p,credentials:"include",body:JSON.stringify(c),...m?{signal:m.signal}:{}}),n=await s.json().catch(()=>({}));if(!s.ok){let f=n.type||n.error?.type||"",l=n.error?.message||`Gateway Error (${s.status})`;return s.status===429?{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:l,notice:{type:"rate_limit",message:f||l}}:s.status===403?{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:l,notice:{type:"turnstile_needed",message:f||l}}:{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:l,notice:{type:"gateway_error",message:l}}}let h=!!n.cached,y=h||a||t.skipEnergy?0:n.energySpent??1;return y===1&&!t.skipEnergy&&!a&&!R(1).ok&&typeof window<"u"&&window.dispatchEvent(new Event("out-of-amber-energy")),{data:_(n),isCached:h,isCornerstone:!!n.isCornerstone,poolSize:n.poolSize??(h?1:0),variantId:n.variantId,cacheKey:n.cacheKey,energySpent:y,contributorWriteBack:!!n.contributorWriteBack,devVisor:n.devVisor,...n.rolledAsset?{rolledAsset:n.rolledAsset}:{},...n.rollNotice?{rollNotice:n.rollNotice}:{}}}catch(s){let n=typeof s=="object"&&s!==null&&"name"in s&&s.name==="AbortError";return{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:n?"Gateway request timed out (>30s)":"Gateway unreachable",notice:{type:"offline_fallback",message:n?"Gateway request timed out (>30s)":"Gateway unreachable"}}}finally{u&&clearTimeout(u)}}async function q(e,t){let r=b();if(!K(r))return{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:r.apiKey.trim().length>=6?"byok_image_model_required":"official_image_gen_disabled"};let a=T(w.language),i=N(t.turnstileToken),d={site:"dino",module:t.module,action:"image",prompt:e,lang:a,forceNew:!!t.forceNew,...i?{turnstileToken:i}:{},...t.assetRoll?{assetRoll:t.assetRoll}:{},options:{modelType:"image",aspectRatio:t.aspectRatio||"16:9"}},o=B(r,"image",{forceNew:t.forceNew,turnstileToken:i,devVisorEnabled:t.devVisorEnabled}),c=typeof AbortController<"u"?new AbortController:null,p=c?setTimeout(()=>c.abort(),O):null;try{let m=await fetch(`${I}/v1/generate`,{method:"POST",headers:o,credentials:"include",body:JSON.stringify(d),...c?{signal:c.signal}:{}}),u=await m.json().catch(()=>({}));return m.ok?{data:F(u),isCached:!1,isCornerstone:!1,poolSize:0,variantId:u.variantId,cacheKey:u.cacheKey,energySpent:0,contributorWriteBack:!1,devVisor:u.devVisor}:{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:u.error?.message||`Image Gateway Error (${m.status})`}}catch{return{data:"",isCached:!1,isCornerstone:!1,poolSize:0,energySpent:0,error:"Image gateway unreachable"}}finally{p&&clearTimeout(p)}}async function X(e,t,r){if(!e||!t)return!1;try{let a={cacheKey:e,variantId:t,signal:r};return(await fetch(`${I}/v1/feedback`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a),keepalive:!0})).ok}catch{return!1}}function Q(e,t,r){let a=r==="heads"?"Specimen Alpha (Player)":"Specimen Beta (Opponent)",i=`You are a World-Class Game Designer and Paleontology Expert.
Create a "Bullet-Screen" style battle script between two dinosaurs, where the user controls Specimen Alpha.
This is an interactive narrative with 1 to 3 "Rock-Paper-Scissors" (RPS) turning points.

Specimen Alpha (Player's side):
Name: ${e.name}
Stats: ${e.stats.length}, ${e.stats.weight}, ${e.stats.diet}
Behavior: ${e.behavior}

Specimen Beta (Opponent's side):
Name: ${t.name}
Stats: ${t.stats.length}, ${t.stats.weight}, ${t.stats.diet}
Behavior: ${t.behavior}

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
7. CRITICAL: The coin flip was won by ${a}. This dinosaur MUST take the VERY FIRST physical action or attack in the opening scene!`;return{prompt:`Simulate a completely UNIQUE and cinematic encounter between ${e.name} and ${t.name}. Be extremely creative with the environment and actions. Do NOT copy the JSON placeholder texts. Return the localized JSON script.`,systemInstruction:i}}function Z(e,t,r,a,i){let d=`${e},${t},${r}`,o=["12,56,43","22,75,32","45,100,100"];try{let l=v?.GOLDEN_RATIOS;if(l){let g=JSON.parse(l);Array.isArray(g)&&(o=g)}}catch{}if(o.includes(d))return{prob:100,isGolden:!0};let c=a.split("").reduce((l,g)=>l+g.charCodeAt(0),0),p=i.split("").reduce((l,g)=>l+g.charCodeAt(0),0),m=10+c*p%35,u=1+c*p*2%100,s=1+c*p*3%160,n=Math.abs(e-m)/35,h=Math.abs(t-u)/100,y=Math.abs(r-s)/160,f=95-(n+h+y)/3*90;return{prob:Math.max(1,Math.min(95,Math.round(f))),isGolden:!1}}function ee(e,t,r,a,i,d,o){let c=o?`
CRITICAL INSTRUCTION: The player has triggered a SECRET ENDING. They execute a flawless, legendary, and mind-bendingly perfect maneuver that completely baffles the dinosaur. They survive with 100% certainty in the most spectacular, epic, and hilarious way possible. Make it feel like a secret easter egg unlocked! DO NOT mention any numbers or ratios.`:"";return`
You are a highly imaginative and entertaining RPG Game Master.
The player has encountered a ${e.name} in the bizarre and fantastical ${t.name}.

PLAYER STATS (For your reference to shape the narrative tone, DO NOT explicitly mention these numbers):
- Top Speed: ${r} km/h (High speed means agile/fast escapes, low means sluggish)
- Stealth/Agility: ${a}/100 (High stealth means sneaky/ninja-like, low means clumsy)
- Intelligence/Wit: ${i}/100 (High int means clever traps/solutions, low means brute force/panic)

ENCOUNTER DATA:
- Dinosaur Threat: ${e.name} (Era: ${e.era}, Behavior: ${e.behavior})
- Environment: ${t.name} (${t.desc})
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
`}function te(e,t,r){return`
You are a dramatic, highly knowledgeable Paleontologist and Evolutionary Biologist. 
Your task is to take three evolutionary traits chosen by the user and create a two-part narrative.

THE USER'S CHOSEN TRAITS:
- Era: ${e}
- Diet: ${t}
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
`}function re(e,t,r){return`A dramatic, cinematic, highly detailed concept art of a fictional perfect prehistoric creature with the following traits: Era: ${e}, Diet: ${t}, Locomotion: ${r}. Terrifying, apex predator, realistic textures, dramatic lighting, masterpiece.`}function ae(e){return`You are a master Paleobiologist & Sci-Fi Storyteller for Dear Dino TCG.
Write an exclusive deep-dive field encounter & evolutionary expansion strictly tailored to THIS exact specimen card (do NOT invent a different creature):
- Card ID: ${e.cardId}
- Name: ${e.name} (${e.epithet})
- Traits: ${e.era} | ${e.diet} | ${e.locomotion}
- Rarity & Theme Axis: ${e.rarity} / ${e.themeAxis}
- Real Fossil Counterpart / Inspiration: ${e.realCounterpartName}
- Base Dossier: ${e.description}

Return strict JSON ONLY:
{
  "headline": "Short evocative mission headline (max 10 words)",
  "fieldEncounter": "Vivid 2-3 sentence cinematic field encounter featuring this exact creature in action",
  "evolutionHypothesis": "1-2 sentences explaining the real evolutionary or sci-fi biomechanical principle behind its signature trait",
  "secretFieldNote": "1 memorable hidden paleobiology trivia nugget"
}`}export{I as a,k as b,z as c,b as d,J as e,W as f,K as g,H as h,q as i,X as j,Q as k,Z as l,ee as m,te as n,re as o,ae as p};
