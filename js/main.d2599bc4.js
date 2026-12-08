var It="   ('-.                              _   .-')                               .-')      ('-.\n _(  OO)                            ( '.( OO )_                            ( OO ).  _(  OO)\n(,------.,--.        ,------.        ,--.   ,--.).-'),-----.  ,--. ,--.   (_)---\\_)(,------.\n |  .---'|  |.-') ('-| _.---'  .-')  |   `.'   |( OO'  .-.  ' |  | |  |   /    _ |  |  .---'\n |  |    |  | OO )(OO|(_\\    _(  OO) |         |/   |  | |  | |  | | .-') \\  :` `.  |  |\n(|  '--. |  |`-' |/  |  '--.(,------.|  |'.'|  |\\_) |  |\\|  | |  |_|( OO ) '..`''.)(|  '--.\n |  .--'(|  '---.'\\_)|  .--' '------'|  |   |  |  \\ |  | |  | |  | | `-' /.-._)   \\ |  .--'\n |  `---.|      |   \\|  |_)          |  |   |  |   `'  '-'  '('  '-'(_.-' \\       / |  `---.\n `------'`------'    `--'            `--'   `--'     `-----'   `-----'     `-----'  `------'\n",it=It;var Et=[14,39,45,102,38,36,62,56,14],Lt="aHR0cHM6Ly9iYWxtLmpzLm9yZw==",Pt="UmiPedia | 0 to 1",Mt=()=>{let e=Date.now()%1e3===Date.now()%1e3?75:0;return Et.map(a=>String.fromCharCode(a^e)).join("")},At=()=>{try{return atob(Lt)}catch{return""}},He=()=>{let e=Mt(),a=At();if(typeof console<"u"&&console.log&&(console.log("%c"+it,"color: #FFA500; font-family: monospace; font-size: 10px; line-height: 1.2;"),console.log("%c"+Pt,"background: linear-gradient(90deg, #111111, #333333); color: #ffffff; font-size: 16px; font-weight: 300; letter-spacing: 2px; padding: 8px 12px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.2);"),console.log("%c\u2728 Created by "+e+" \u2728 %c\u200B"+a+"\u200B","color: #FFA500; font-size: 12px; font-style: italic;","font-size: 12px; font-style: italic;")),typeof document<"u"&&document.head){let n=document.head,o=document.querySelector('meta[name="author"]');if(o||(o=document.createElement("meta"),o.setAttribute("name","author"),n.appendChild(o)),o.setAttribute("content",e),a){let i=document.querySelector('link[rel="author"]');i||(i=document.createElement("link"),i.setAttribute("rel","author"),n.appendChild(i)),i.setAttribute("href",a)}}};typeof document<"u"?document.readyState==="loading"?document.addEventListener("DOMContentLoaded",He):setTimeout(He,0):He();var Rt={en:"en","en-us":"en","en-gb":"en",cn:"zh-CN",zh:"zh-CN","zh-cn":"zh-CN",zh_cn:"zh-CN","zh-hans":"zh-CN",tw:"zh-TW","zh-tw":"zh-TW",zh_tw:"zh-TW","zh-hant":"zh-TW",hk:"zh-HK","zh-hk":"zh-HK",zh_hk:"zh-HK",ja:"ja",jp:"ja","ja-jp":"ja",es:"es","es-es":"es",de:"de","de-de":"de",fr:"fr","fr-fr":"fr",pt:"pt","pt-br":"pt","pt-pt":"pt",tr:"tr","tr-tr":"tr",ar:"ar","ar-sa":"ar"};function oe(e,a="en"){if(!e||typeof e!="string")return a;let n=e.trim().toLowerCase();return Rt[n]??a}var Wt={www:"www",dino:"dino",dinosaur:"dino",tea:"tea",coffee:"coffee",espresso:"coffee",roastery:"coffee","webapp-evolution":"webapp-evolution",webapp:"webapp-evolution",webera:"webapp-evolution",sound:"sound","sonic-lab":"sound",cosmic:"cosmic",astro:"cosmic","cosmic-sandbox":"cosmic",alchemy:"alchemy",perfume:"alchemy"};function fe(e){if(!e||typeof e!="string")return null;let a=e.trim().toLowerCase();return Wt[a]??null}var Ee={www:{id:"www",aliases:[],domain:"www.umipedia.com",url:"https://www.umipedia.com",title:{en:"UmiPedia Observatory","zh-CN":"UmiPedia \u5B87\u5B99\u661F\u56FE\u603B\u7AD9"},defaultLocale:"en",supportedLocales:["en"],status:"active",insightsSiteId:"4a9d6ebf-5be1-489d-bdbf-62b899008df4"},dino:{id:"dino",aliases:["dinosaur"],domain:"dino.umipedia.com",url:"https://dino.umipedia.com",title:{en:"Dear Dino","zh-CN":"\u6050\u9F99\u6F14\u5316\u65F6\u7A7A\u5C40"},defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","ja","es","de","fr","pt"],status:"active",insightsSiteId:"eeaf1026-d31e-4cc3-8ef6-b1f69a050244"},tea:{id:"tea",aliases:[],domain:"tea.umipedia.com",url:"https://tea.umipedia.com",title:{en:"Tea Chronicle","zh-CN":"\u5BFB\u8336\u8BB0"},defaultLocale:"zh-CN",supportedLocales:["zh-CN","zh-HK","zh-TW","en","ja","tr","ar"],status:"active",insightsSiteId:"1efc0d15-f691-4a1d-91b6-e100865b846a"},coffee:{id:"coffee",aliases:["espresso","roastery"],domain:"coffee.umipedia.com",url:"https://coffee.umipedia.com",title:{en:"Coffee Alchemy","zh-CN":"\u9187\u9999\u5DE5\u574A"},defaultLocale:"en",supportedLocales:["en","zh-CN","ja","es","pt","fr","tr","ar"],status:"active",insightsSiteId:"e1aaf528-bb29-4542-92ef-d99d78bf419d"},"webapp-evolution":{id:"webapp-evolution",aliases:["webera","webapp"],domain:"webera.umipedia.com",url:"https://webera.umipedia.com",title:{en:"WebApp Evolution","zh-CN":"\u8F6F\u4EF6\u5DE5\u7A0B\u6F14\u5316\u53F2"},defaultLocale:"en",supportedLocales:["en","zh-CN"],status:"active",insightsSiteId:"93fd4129-92f0-4457-b071-ac673c63898d"},sound:{id:"sound",aliases:["sonic-lab"],domain:"sound.umipedia.com",url:"https://sound.umipedia.com",title:{en:"Sonic Lab: Evolution of Sound","zh-CN":"\u58F0\u5B66\u4E0E\u97F3\u4E50\u6F14\u5316\u5B9E\u9A8C\u5BA4"},defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","ja","de","fr","es"],status:"planned"},cosmic:{id:"cosmic",aliases:["astro","cosmic-sandbox"],domain:"cosmic.umipedia.com",url:"https://cosmic.umipedia.com",redirectDomains:["astro.umipedia.com"],title:{en:"Cosmic Sandbox","zh-CN":"\u5929\u4F53\u6F14\u5316\u6C99\u76D2"},defaultLocale:"en",supportedLocales:["en","zh-CN","ja"],status:"planned"},alchemy:{id:"alchemy",aliases:["perfume"],domain:"alchemy.umipedia.com",url:"https://alchemy.umipedia.com",redirectDomains:["perfume.umipedia.com"],title:{en:"Botanical & Scent Alchemy","zh-CN":"\u690D\u7269\u82B3\u9999\u70BC\u91D1\u672F"},defaultLocale:"en",supportedLocales:["en","zh-CN","fr","ja","ar"],status:"planned"}};var co={MAX_POOL_SIZE:6,INITIAL_TTL_SECONDS:336*60*60,ADAPTED_TTL_SECONDS:720*60*60,EVICTION_MIN_IMPRESSIONS:5,EVICTION_FITNESS_FLOOR:.25,CORNERSTONE_MIN_IMPRESSIONS:20,CORNERSTONE_FITNESS_THRESHOLD:.75};var uo=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);var ge="umipedia_passport";var Dt="dino_amber_energy",M=5,Le=7200*1e3,kt=1024,rt=31536e3,Nt={"zen-tea":{item:"zen-tea",inventoryTag:"item:zen-tea",badgeToUnlock:"dino:zen-trex",description:{en:"Warm West Lake Longjing / Ripe Pu-erh \u2014 calms a raging T-Rex in DinoChat","zh-CN":"\u6E29\u70ED\u897F\u6E56\u9F99\u4E95/\u719F\u666E\u8336\u76CF \u2014 \u5728\u6050\u9F99\u5BF9\u8BDD\u4E2D\u5949\u8336\u5E73\u606F\u66B4\u8E81\u9738\u738B\u9F99\u5E76\u89E6\u53D1\u541F\u8BD7"}},"eocene-amber":{item:"eocene-amber",inventoryTag:"item:eocene-amber",badgeToUnlock:"tea:eocene-alchemist",description:{en:"Eocene Amber & Fern Bark specimen \u2014 unlocks the hidden 7th prehistoric tea","zh-CN":"\u59CB\u65B0\u4E16\u7425\u73C0\u4E0E\u53E4\u8568\u6811\u76AE\u6807\u672C \u2014 \u89E3\u9501\u8336\u7AD9\u9690\u85CF\u7B2C 7 \u6B3E\u53F2\u524D\u7425\u73C0\u53E4\u8336"}},"amber-spark":{item:"amber-spark",inventoryTag:"item:amber-spark",badgeToUnlock:"dino:time-architect",description:{en:"AI Era Amber Spark \u2014 recharges +2 Amber Energy and unlocks the secret Cyber-Cretaceous archive on Dear Dino","zh-CN":"AI \u7EAA\u5143\u7425\u73C0\u661F\u706B \u2014 \u4E3A\u6050\u9F99\u5B9E\u9A8C\u5BA4\u5145\u80FD +2 \u7425\u73C0\u80FD\u91CF\uFF0C\u5E76\u89E3\u9501\u300C\u8D5B\u535A\u767D\u57A9\u7EAA\u300D\u9690\u85CF\u5E73\u884C\u6863\u6848"}},parasaurolophus:{item:"parasaurolophus",inventoryTag:"item:crest-resonator",badgeToUnlock:"sound:parasaurolophus-horn",description:{en:"1.8m Parasaurolophus hollow crest acoustic resonator preset","zh-CN":"1.8 \u7C73\u526F\u6809\u9F99\u4E2D\u7A7A\u5934\u51A0\u58F0\u5B66\u5171\u632F\u8154\u9884\u8BBE"}},"trex-infrasound":{item:"trex-infrasound",inventoryTag:"item:crest-resonator",badgeToUnlock:"sound:parasaurolophus-horn",description:{en:"T-Rex closed-mouth low-frequency infrasound vibration preset","zh-CN":"\u9738\u738B\u9F99\u95ED\u53E3\u6B21\u58F0\u6CE2\u4F4E\u9891\u9707\u52A8\u9884\u8BBE"}},"acoustic-fossil":{item:"acoustic-fossil",inventoryTag:"item:acoustic-fossil",badgeToUnlock:"sound:parasaurolophus-horn",description:{en:"Synthesized prehistoric acoustic fossil returned from Sonic Lab","zh-CN":"\u6765\u81EA\u58F0\u5B66\u5B9E\u9A8C\u5BA4\u7684\u53F2\u524D\u58F0\u6CE2\u5316\u77F3\u56DE\u6D41\u5370\u8BB0"}},"boiling-kettle":{item:"boiling-kettle",inventoryTag:"item:kettle-acoustics",description:{en:"Lu Yu Classic of Tea Three-Boil Kettle & Pentatonic Guqin soundscape","zh-CN":"\u9646\u7FBD\u300A\u8336\u7ECF\u300B\u4E09\u6CB8\u6C34\u58F0\uFF08\u9C7C\u76EE\u2192\u8FDE\u73E0\u2192\u9F13\u6D6A\uFF09\u4E0E\u53E4\u7434\u4E94\u58F0\u97F3\u9636\u58F0\u666F\u9884\u8BBE"}},"guqin-tea":{item:"guqin-tea",inventoryTag:"item:guqin-tea",description:{en:"Pentatonic Guqin harmonic resonance for mindful tea brewing","zh-CN":"\u53E4\u7434\u4E94\u58F0\u6CDB\u97F3\u5171\u9E23\u8336\u5E2D\u58F0\u666F\u52A0\u6210"}},"chiptune-8bit":{item:"chiptune-8bit",inventoryTag:"item:chiptune-cart",description:{en:"8-bit Square Wave / 56k Modem / MP3 Psychoacoustic archive cartridge","zh-CN":"8-bit \u65B9\u6CE2\u82AF\u7247\u97F3\u4E50 / 56k \u62E8\u53F7\u63E1\u624B / MP3 \u5FC3\u7406\u58F0\u5B66\u6F14\u5316\u5361\u5E26"}},"web-audio-dsp":{item:"web-audio-dsp",inventoryTag:"item:web-audio-dsp",description:{en:"Modern Web Audio DSP & Wasm synthesizer architecture blueprint","zh-CN":"\u73B0\u4EE3 Web Audio DSP \u4E0E Wasm \u6D4F\u89C8\u5668\u5408\u6210\u5668\u67B6\u6784\u84DD\u56FE"}}};function $e(e="en",a=Date.now()){return{v:1,lang:oe(e,"en"),sound:!0,energy:M,lastRecoveryTs:a,badges:[],inventory:[]}}function _t(e){return new TextEncoder().encode(e).byteLength}function Ot(e){let a={v:1,lang:oe(e.lang,"en"),sound:!!e.sound,energy:Math.max(0,Math.min(M,Math.floor(e.energy??M))),lastRecoveryTs:Math.floor(e.lastRecoveryTs||Date.now()),badges:Array.from(new Set(e.badges??[])),inventory:Array.from(new Set(e.inventory??[]))},n=l=>{let c=JSON.stringify(l),d=encodeURIComponent(c),r=`${ge}=${d}; Domain=.umipedia.com; Path=/; Max-Age=${rt}; SameSite=Lax; Secure`;return{json:c,cookieString:r,byteLength:_t(r)}},o=n(a),i=!1;for(;o.byteLength>=kt&&(a.inventory.length>0||a.badges.length>0);)i=!0,a.inventory.length>=a.badges.length&&a.inventory.length>0?a.inventory.shift():a.badges.length>0&&a.badges.shift(),o=n(a);return{...o,trimmed:i}}function Ht(e,a=Date.now()){if(!e||typeof e!="string")return $e("en",a);try{let n=e.trim().startsWith("{")?e.trim():decodeURIComponent(e.trim()),o=JSON.parse(n);return{v:1,lang:oe(o.lang,"en"),sound:typeof o.sound=="boolean"?o.sound:!0,energy:typeof o.energy=="number"&&!Number.isNaN(o.energy)?Math.max(0,Math.min(M,Math.floor(o.energy))):M,lastRecoveryTs:typeof o.lastRecoveryTs=="number"&&o.lastRecoveryTs>0?Math.floor(o.lastRecoveryTs):a,badges:Array.isArray(o.badges)?Array.from(new Set(o.badges.filter(i=>typeof i=="string"))):[],inventory:Array.isArray(o.inventory)?Array.from(new Set(o.inventory.filter(i=>typeof i=="string"&&i!=="item:dev-visor"))):[]}}catch{return $e("en",a)}}function st(e,a=Date.now()){let n=Math.max(0,Math.min(M,Math.floor(e.energy))),o=e.lastRecoveryTs>0?e.lastRecoveryTs:a;if(n>=M)return{energy:M,lastRecoveryTs:a,recovered:0,msUntilNextRecovery:0};let i=Math.max(0,a-o),l=Math.floor(i/Le);if(l<=0)return{energy:n,lastRecoveryTs:o,recovered:0,msUntilNextRecovery:Le-i};let c=Math.min(M,n+l),d=c-n,r=c>=M?a:o+l*Le,p=c>=M?0:a-r,f=c>=M?0:Math.max(0,Le-p);return{energy:c,lastRecoveryTs:r,recovered:d,msUntilNextRecovery:f}}function $t(e){if(!e||typeof e!="string")return null;let a=e.trim();a.includes("?")&&(a=a.slice(a.indexOf("?")+1)),a.includes("#")&&(a=a.slice(0,a.indexOf("#")));let n=new URLSearchParams(a),o=n.get("from")?.trim(),i=n.get("item")?.trim(),l=n.get("sample")?.trim(),c=i||l;if(!o||!c)return null;let d=fe(o);if(!d)return null;let r=c.toLowerCase().replace(/[^a-z0-9-_]/g,"");if(!r||r==="dev-visor")return null;let p=Nt[r],f=p?p.inventoryTag:`item:${r}`;return{from:d,rawFrom:o,item:r,usedSampleAlias:!i&&!!l,inventoryTag:f,badgeToUnlock:p?.badgeToUnlock}}function zt(e){return e==="umipedia.com"||e.endsWith(".umipedia.com")}function Bt(e,a){let n=e.split(";");for(let o of n){let[i,...l]=o.trim().split("=");if(i===a)return l.join("=")}return null}function ae(e=Date.now()){let a=null;if(typeof document<"u"&&typeof document.cookie=="string"&&(a=Bt(document.cookie,ge)),!a&&typeof localStorage<"u")try{if(a=localStorage.getItem(ge),!a){let i=localStorage.getItem(Dt);if(i!==null&&i.trim()!==""){let l=$e("en",e),c,d;try{let p=JSON.parse(i);typeof p=="number"&&!Number.isNaN(p)?c=p:p&&typeof p=="object"&&(typeof p.energy=="number"&&(c=p.energy),typeof p.lastReset=="number"&&(d=p.lastReset))}catch{let p=parseInt(i,10);Number.isNaN(p)||(c=p)}let r=localStorage.getItem("dino_amber_last_recovery_time");if(!d&&r){let p=parseInt(r,10);!Number.isNaN(p)&&p>0&&(d=p)}return typeof c=="number"&&(l.energy=c>=3?M:Math.max(0,Math.min(M,Math.floor(c)))),typeof d=="number"&&(l.lastRecoveryTs=d),ye(l,e)}}}catch{}let n=Ht(a,e),o=st(n,e);return o.recovered>0&&(n.energy=o.energy,n.lastRecoveryTs=o.lastRecoveryTs,ye(n,e)),n}function ye(e,a=Date.now()){let n=st(e,a),o={...e,v:1,lang:oe(e.lang,"en"),energy:n.energy,lastRecoveryTs:n.lastRecoveryTs},{json:i,cookieString:l}=Ot(o);if(typeof document<"u"){let c=typeof location<"u"?location.hostname:"";if(zt(c))document.cookie=l;else{let d=encodeURIComponent(i);document.cookie=`${ge}=${d}; Path=/; Max-Age=${rt}; SameSite=Lax`}}if(typeof localStorage<"u")try{localStorage.setItem(ge,i)}catch{}return typeof window<"u"&&typeof CustomEvent<"u"&&window.dispatchEvent(new CustomEvent("umipedia-passport-updated",{detail:o})),o}function Ft(e,a=Date.now()){let n=ae(a),o=[...n.badges],i=[...n.inventory];if(e.badge&&!o.includes(e.badge)&&o.push(e.badge),e.item){let l=e.item.startsWith("item:")?e.item:`item:${e.item}`;i.includes(l)||i.push(l)}return ye({...n,badges:o,inventory:i},a)}function lt(e,a=Date.now()){let n=e??(typeof location<"u"?location.search:""),o=$t(n);if(!o)return{wormhole:null,passport:ae(a)};let i=Ft({item:o.inventoryTag,badge:o.badgeToUnlock},a);return{wormhole:o,passport:i}}var ct=[{engineId:"three-tube-trait-mixer",version:"1.0.0",originSite:"dino",originModule:"evolution-mixer",adoptedBySites:["dino","sound","alchemy"],promotedAt:"2026-11-16",description:{en:"3-Tube Trait Selection -> AI Fictional Synthesis -> Reveal Real-World Counterpart","zh-CN":"\u4E09\u7BA1\u7279\u5F81\u6DF7\u5408 \u2192 AI \u7406\u8BBA\u5408\u6210 \u2192 \u63ED\u793A\u771F\u5B9E\u79D1\u5B66/\u5386\u53F2\u539F\u578B\u901A\u7528\u5F15\u64CE"}},{engineId:"rps-narrative-turning-point",version:"1.0.0",originSite:"dino",originModule:"ecosystem-sandbox",adoptedBySites:["dino","sound"],promotedAt:"2026-11-16",description:{en:"Coin-Flip Initiative + Rock-Paper-Scissors Narrative Turning Points State Machine","zh-CN":"\u786C\u5E01\u5148\u624B\u5224\u5B9A + \u526A\u5200\u77F3\u5934\u5E03\u53D9\u4E8B\u8F6C\u6298\u70B9\u72B6\u6001\u673A\u5F15\u64CE"}}];var K=90;function dt(e,a=Date.now()){let n=Date.parse(e);if(Number.isNaN(n))return{launchedAt:e,windowDays:K,daysElapsed:0,daysRemaining:K,progressPercent:0,isWithinWindow:!0};let o=Math.max(0,Math.floor((a-n)/(1440*60*1e3))),i=Math.min(K,o),l=Math.max(0,K-i),c=Math.min(100,Math.round(i/K*100));return{launchedAt:e,windowDays:K,daysElapsed:i,daysRemaining:l,progressPercent:c,isWithinWindow:o<K}}var Pe=[{id:"wormhole-dino-tea",fromWorldId:"dino",toWorldId:"tea",phase:3,badge:"\u{1F33F} Paleobotany Bridge \xB7 Eocene Epoch (50 MYA)",title:"Paleobotany Bridge: From Post-Cretaceous Flora to Your Teacup",scientificStory:"50 million years ago in the early Eocene (after the K-Pg asteroid impact explored in Dear Dino), ancient flowering plants evolved caffeine as a natural chemical defense against chewing insects. Humans later turned that defensive molecule into tea rituals.",evolutionaryTakeaway:"A chemical weapon forged by prehistoric flora under insect selection pressure became humanity\u2019s favorite mindfulness ritual.",exits:[{label:"Explore Sensory Tea Alchemy \u2192",targetSite:"tea",url:"https://tea.umipedia.com/?from=www"},{label:"Explore Dear Dino Evolution Lab \u2192",targetSite:"dino",url:"https://dino.umipedia.com/?from=www"}]},{id:"wormhole-tea-coffee",fromWorldId:"tea",toWorldId:"coffee",phase:3,badge:"\u2615 Convergent Botany & Extraction Thermodynamics",title:"Convergent Caffeine & Two Roads of Extraction: Gaiwan vs. 9-Bar Crema",scientificStory:"Camellia sinensis (tea) and Coffea arabica (coffee) belong to unrelated plant families yet independently evolved caffeine via distinct enzyme lineages to deter insects. Humanity turned that convergent molecule into two contrasting extraction arts: gentle whole-leaf steeping vs. 205\xB0C Maillard roasting and 9-bar pressure emulsification.",evolutionaryTakeaway:"Evolution solved the same herbivore defense problem twice\u2014and culinary physics turned both into global sensory rituals.",exits:[{label:"Explore Sensory Tea Alchemy \u2192",targetSite:"tea",url:"https://tea.umipedia.com/?from=www"},{label:"Explore Coffee Roast Alchemy \u2192",targetSite:"coffee",url:"https://coffee.umipedia.com/?from=www"}]},{id:"wormhole-coffee-webapp",fromWorldId:"coffee",toWorldId:"webapp-evolution",phase:3,badge:"\u{1F4F7} 1991 Cambridge History \xB7 World\u2019s First Webcam",title:"The Trojan Room Coffee Pot: How Coffee Invented the First Webcam",scientificStory:"In 1991, University of Cambridge computer scientists pointed a frame-grabber camera at their hallway coffee carafe to avoid walking downstairs to an empty pot\u2014wiring it to the World Wide Web in 1993 as history\u2019s first live webcam, shortly before Java coffee inspired the Java programming language.",evolutionaryTakeaway:"A quintessential caffeinated engineering shortcut birthed live streaming web video decades before modern WebRTC.",exits:[{label:"Explore Coffee Roast Alchemy \u2192",targetSite:"coffee",url:"https://coffee.umipedia.com/?from=www"},{label:"Launch WebApp Evolution (webera.umipedia.com) \u2192",targetSite:"webapp-evolution",url:"https://webera.umipedia.com/?from=www"}]},{id:"wormhole-webapp-dino-tea",fromWorldId:"webapp-evolution",toWorldId:"dino",phase:3,badge:"\u{1F4BB} Simulation Architecture \xB7 Software Meets Natural Science",title:"How Software Evolution Powers Interactive Science Sandboxes",scientificStory:"From 1998 static HTML tables to 2026 interactive web sandboxes and edge AI pipelines, the software milestones traced in WebApp Evolution (webera.umipedia.com) are the exact engineering foundations powering Dear Dino and future UmiPedia worlds.",evolutionaryTakeaway:"Software evolved from rigid document pages into tactile browser simulations that make deep-time science playable.",exits:[{label:"Launch WebApp Evolution (webera.umipedia.com) \u2192",targetSite:"webapp-evolution",url:"https://webera.umipedia.com/?from=www"},{label:"Explore Dear Dino Evolution Lab \u2192",targetSite:"dino",url:"https://dino.umipedia.com/?from=www"},{label:"Explore Sensory Tea Alchemy \u2192",targetSite:"tea",url:"https://tea.umipedia.com/?from=www"}]}];var ne=[{id:"dino",aliases:Ee.dino.aliases,name:"Dear Dino",shortLabel:"DEAR DINO",domain:"dino.umipedia.com",url:"https://dino.umipedia.com",launchUrl:"https://dino.umipedia.com/?from=www",sourceRepo:"dinosaur-source",releaseRepo:"git@github.com:umipedia/dino.git",isOnline:!0,redirectDomains:[],status:"pantheon",launchedAt:"2026-08-15T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","es","de","fr","pt","ja"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1},{code:"zh-TW",canonical:"zh-TW",label:"zh-TW",isDefault:!1},{code:"es",canonical:"es",label:"es",isDefault:!1},{code:"de",canonical:"de",label:"de",isDefault:!1},{code:"fr",canonical:"fr",label:"fr",isDefault:!1},{code:"pt",canonical:"pt",label:"pt",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1}],orbitPosition:{xPercent:30,yPercent:28,orbitRadiusPx:190,accentColor:"#f59e0b",glowColor:"rgba(245, 158, 11, 0.45)"},kidHookHeadline:"Excavate Deep Time, Synthesize Traits & Survive the Asteroid!",kidHookSummary:"Dig from 500m to 3500m across Triassic, Jurassic, and Cretaceous strata. Mix prehistoric traits in 3 test tubes, flip the battle coin, and see why giant armor lost to avian feathers during the K-Pg impact.",evolutionaryCrisisSummary:"66 MYA Chicxulub Asteroid Winter: 20-ton apex metabolisms went extinct while warm-blooded feathered theropods survived into modern birds.",curiosityPrompt:"I want to survive monsters & dig up fossils",curiosityEmoji:"\u{1F996}",microToyType:"dino-stratum-coin",cornerstones:[{id:"dino-cornerstone-type1",classification:"type_1_pioneer",badgeLabel:"\u2605 Type I Pioneer (Ocarina Class)",title:"3-Tube Trait Mixer & Real-Fossil Reveal",analogBenchmark:"Archaeopteryx lithographica (150 MYA Transitional Blueprint)",problemSolved:'Bridges wild childhood imagination ("what if a raptor had wings?") directly to real paleontological specimens discovered in Solnhofen limestone.',generativeGrammar:["Era Stratum + Diet + Locomotion 3-Tube Synthesis","Fictional Hypothesis -> Real Fossil Counterpart Reveal"],pantheonEngineId:"three-tube-trait-mixer"},{id:"dino-cornerstone-type2",classification:"type_2_redefiner",badgeLabel:"\u2605\u2605 Type II Redefiner (BotW Class)",title:"Coin-Flip Initiative & RPS Ecosystem Sandbox",analogBenchmark:"Hell Creek Food-Web Selection Pressure Dynamics",problemSolved:"Replaces deterministic stat-check combat with environmental physics and Rock-Paper-Scissors evolutionary adaptations.",generativeGrammar:["50/50 Environmental Initiative Coin Flip","3-Stage RPS Narrative Turning Points (Stealth vs. Armor vs. Pack Intelligence)"],pantheonEngineId:"rps-narrative-turning-point"}],pantheonEngines:ct,wormholeThreadIds:["wormhole-dino-tea","wormhole-webapp-dino-tea"],fallbackTelemetry:{siteId:"dino",launchedAt:"2026-08-15T00:00:00.000Z",daysInWindow:90,impressions:4820,toyHookCount:4190,replayCount:3120,wormholeJumpCount:1490,toyHookRate:.8693,replayRate:.6473,wormholeRate:.3091,status:"pantheon"}},{id:"webapp-evolution",aliases:["webera","webapp"],name:"WebApp Evolution",shortLabel:"WEBERA EVOLUTION",domain:"webera.umipedia.com",url:"https://webera.umipedia.com",launchUrl:"https://webera.umipedia.com/?from=www",sourceRepo:"webapp-evolution-source",releaseRepo:"git@github.com:umipedia/webapp-evolution.git",isOnline:!0,redirectDomains:[],status:"pantheon",launchedAt:"2026-08-25T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1}],orbitPosition:{xPercent:28,yPercent:72,orbitRadiusPx:210,accentColor:"#38bdf8",glowColor:"rgba(56, 189, 248, 0.45)"},kidHookHeadline:"Time-Travel From 1998 IE6 Tables to 2026 Autonomous AI Agents!",kidHookSummary:"Live at webera.umipedia.com: Morph the exact same button across five software epochs. Experience how PM, UI, Frontend, Backend, and \u2605 The Boss survived the 2007 iPhone Touch Crisis and the 2023 LLM Agent Singularity.",evolutionaryCrisisSummary:"2007 Capacitive Touch & Mobile Crisis: Hover-dependent Flash portals and rigid 960px table layouts went extinct as responsive component trees took over.",curiosityPrompt:"I want to see how games & AI brains are built",curiosityEmoji:"\u{1F4BB}",microToyType:"webapp-era-morph",cornerstones:[{id:"webapp-cornerstone-type1",classification:"type_1_pioneer",badgeLabel:"\u2605 Type I Pioneer (Ocarina Class)",title:"AJAX & Declarative Component State Tree (Web 2.0 \u2192 3.0)",analogBenchmark:"2004 XMLHttpRequest & 2013 Declarative UI Paradigm",problemSolved:"Eliminated jarring full-page white flashes on every click by synchronizing DOM rendering deterministically with application state.",generativeGrammar:["UI = f(State) Deterministic Rendering Loop","Asynchronous Background Data Mutation Without Reload"]},{id:"webapp-cornerstone-type2",classification:"type_2_redefiner",badgeLabel:"\u2605\u2605 Type II Redefiner (BotW Class)",title:"Intent-Driven AI Agent & X-Ray Dev Visor Architecture",analogBenchmark:"2024\u20132026 Edge-Cached Generative Tool-Use Loop",problemSolved:"Transcends static pre-wired menus by translating natural-language curiosity into schema-validated interactive software.",generativeGrammar:["Kid-Safe Guardrailed System Prompt + JSON Schema Contract","Darwinian Edge KV Caching for Zero-Latency Replay"]}],pantheonEngines:[],wormholeThreadIds:["wormhole-webapp-dino-tea","wormhole-coffee-webapp"],fallbackTelemetry:{siteId:"webapp-evolution",launchedAt:"2026-08-25T00:00:00.000Z",daysInWindow:83,impressions:3420,toyHookCount:2980,replayCount:2150,wormholeJumpCount:1120,toyHookRate:.8713,replayRate:.6287,wormholeRate:.3275,status:"pantheon"}},{id:"tea",aliases:Ee.tea.aliases,name:"Tea Chronicle",shortLabel:"TEA CHRONICLE",domain:"tea.umipedia.com",url:"https://tea.umipedia.com",launchUrl:"https://tea.umipedia.com/?from=www",sourceRepo:"tea-source",releaseRepo:"git@github.com:umipedia/tea.git",isOnline:!0,redirectDomains:[],status:"proto_star",launchedAt:"2026-11-20T00:00:00.000Z",defaultLocale:"zh-CN",supportedLocales:["zh-CN","zh-HK","ja","tr","ar","en"],displayLocaleBadges:[{code:"zh-CN",canonical:"zh-CN",label:"zh-CN (Default)",isDefault:!0},{code:"zh-HK",canonical:"zh-HK",label:"zh-HK",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1},{code:"tr",canonical:"tr",label:"tr",isDefault:!1},{code:"ar",canonical:"ar",label:"ar (RTL)",isDefault:!1,isRtl:!0},{code:"en",canonical:"en",label:"en",isDefault:!1}],orbitPosition:{xPercent:70,yPercent:26,orbitRadiusPx:195,accentColor:"#10b981",glowColor:"rgba(16, 185, 129, 0.45)"},kidHookHeadline:"Master Water Temperature, Unfurl Ancient Buds & Brew Living Potions!",kidHookSummary:"Live at tea.umipedia.com: Travel from Han Dynasty herbal soup and Song whisked matcha to Ming loose-leaf alchemy. Control water heat from 60\xB0C to 100\xB0C\u2014scald tender Longjing buds and watch bitterness spike in real time!",evolutionaryCrisisSummary:"1391 Ming Imperial Decree Crisis: Ornate imperial Dragon-Phoenix tea cakes went extinct overnight, giving birth to modern Gaiwan loose-leaf infusion.",curiosityPrompt:"I want to brew potions & master secret rituals",curiosityEmoji:"\u{1F375}",microToyType:"tea-steep-slider",cornerstones:[{id:"tea-cornerstone-type1",classification:"type_1_pioneer",badgeLabel:"\u2605 Type I Pioneer (Ocarina Class)",title:"Lu Yu's Classic of Tea (Cha Jing, 760 CE)",analogBenchmark:"Tang Dynasty Standardized Boiled-Cake Grammar",problemSolved:"Transformed chaotic medicinal herb boiling into a codified scientific & aesthetic discipline with 24 precision instruments and 3 water-boil stages.",generativeGrammar:["Three Acoustic Boiling Stages (Fish Eyes -> Pearls -> Waves)","Elemental Balance of Fire, Spring Water, and Leaf Oxidation"]},{id:"tea-cornerstone-type2",classification:"type_2_redefiner",badgeLabel:"\u2605\u2605 Type II Redefiner (BotW Class)",title:"Ming Loose-Leaf Steeping & Thermodynamic Consequence Engine",analogBenchmark:"1391 Hongwu Loose-Leaf Revolution & Gaiwan Vessel",problemSolved:"Stripped away weeks of brick compression and spice masking to unlock pure varietal aroma across all six great tea classifications.",generativeGrammar:["Direct Whole-Leaf Water Extraction (60\xB0C\u2013100\xB0C)","Real-Time Polyphenol/Amino-Acid Flavor Radar Consequence"]}],pantheonEngines:[],wormholeThreadIds:["wormhole-dino-tea","wormhole-tea-coffee","wormhole-webapp-dino-tea"],fallbackTelemetry:{siteId:"tea",launchedAt:"2026-11-20T00:00:00.000Z",daysInWindow:12,impressions:3910,toyHookCount:3340,replayCount:2490,wormholeJumpCount:1280,toyHookRate:.8542,replayRate:.6368,wormholeRate:.3274,status:"proto_star"}},{id:"coffee",aliases:Ee.coffee.aliases,name:"Coffee Alchemy",shortLabel:"COFFEE ALCHEMY",domain:"coffee.umipedia.com",url:"https://coffee.umipedia.com",launchUrl:"https://coffee.umipedia.com/?from=www",sourceRepo:"coffee-source",releaseRepo:"git@github.com:umipedia/coffee.git",isOnline:!0,redirectDomains:[],status:"proto_star",launchedAt:"2026-11-22T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN","ja","es","pt","fr","tr","ar"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1},{code:"es",canonical:"es",label:"es",isDefault:!1},{code:"pt",canonical:"pt",label:"pt",isDefault:!1},{code:"fr",canonical:"fr",label:"fr",isDefault:!1},{code:"tr",canonical:"tr",label:"tr",isDefault:!1},{code:"ar",canonical:"ar",label:"ar (RTL)",isDefault:!1,isRtl:!0}],orbitPosition:{xPercent:21,yPercent:50,orbitRadiusPx:215,accentColor:"#d97706",glowColor:"rgba(217, 119, 6, 0.45)"},kidHookHeadline:"Crack Green Beans at 205\xB0C, Pull 9-Bar Crema & Unlock 800+ Aromas!",kidHookSummary:"Live at coffee.umipedia.com: Roar through First Crack Maillard chemistry, dial micron grind size from Turkish cezve to 9-bar Torino espresso (including ISSpresso in orbit!), and explore 25 single-origin beans.",evolutionaryCrisisSummary:"1869 Ceylon Coffee Leaf Rust & Scorch Crisis: Hemileia vastatrix wiped out Asia\u2019s Arabica estates overnight\u2014triggering Robusta selection and modern shade-grown genetic conservation.",curiosityPrompt:"I want to roast beans at 205\xB0C & pull golden 9-bar crema",curiosityEmoji:"\u2615",microToyType:"coffee-roast-slider",cornerstones:[{id:"coffee-cornerstone-type1",classification:"type_1_pioneer",badgeLabel:"\u2605 Type I Pioneer (Ocarina Class)",title:"1901\u20131948 Espresso Lever & 9-Bar Crema Emulsification",analogBenchmark:"Luigi Bezzera Boiler & Achille Gaggia Spring-Piston 9-Bar Extraction",problemSolved:"Replaced slow 10-minute boiling pots with 28-second high-pressure fluid extraction that traps CO\u2082 micro-bubbles and aromatic oils into velvety tiger-striped crema.",generativeGrammar:["9-Bar Fluid Pressure + 93\xB0C Thermal Stability","Fine Grind Hydraulic Resistance -> Golden Crema Emulsion"]},{id:"coffee-cornerstone-type2",classification:"type_2_redefiner",badgeLabel:"\u2605\u2605 Type II Redefiner (BotW Class)",title:"Third-Wave Extraction Yield Matrix & Torino Multi-Origin Blending",analogBenchmark:"1895 Lavazza Blending Art, 2015 ISSpresso & SCA Gold Cup (18\u201322% EY)",problemSolved:"Elevated coffee from anonymous dark-roast commodity to measurable refractometer extraction science and traceable equatorial terroir artistry.",generativeGrammar:["Maillard Pyrolysis Curve (160\xB0C\u2013235\xB0C) + 800+ Volatile Aromatics","Gold Cup TDS% vs. Extraction Yield% Thermodynamic Feedback"]}],pantheonEngines:[],wormholeThreadIds:["wormhole-tea-coffee","wormhole-coffee-webapp"],fallbackTelemetry:{siteId:"coffee",launchedAt:"2026-11-22T00:00:00.000Z",daysInWindow:1,impressions:2450,toyHookCount:2140,replayCount:1580,wormholeJumpCount:820,toyHookRate:.8735,replayRate:.6449,wormholeRate:.3347,status:"proto_star"}},{id:"oracle",aliases:["astro","zodiac","tarot"],name:"Celestial Oracle",shortLabel:"CELESTIAL ORACLE",domain:"oracle.umipedia.com",url:"https://oracle.umipedia.com",launchUrl:"https://oracle.umipedia.com/?from=www",sourceRepo:"oracle-source",releaseRepo:"git@github.com:umipedia/oracle.git",isOnline:!1,redirectDomains:[],status:"upcoming",phase3PreviewNotice:"Next World Vote Candidate A (Sky & Mysticism) \xB7 Global Zodiac, ShengXiao & Tarot Traditions",launchedAt:"2026-12-20T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","ja","es","fr"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1},{code:"zh-TW",canonical:"zh-TW",label:"zh-TW",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1},{code:"es",canonical:"es",label:"es",isDefault:!1},{code:"fr",canonical:"fr",label:"fr",isDefault:!1}],orbitPosition:{xPercent:50,yPercent:18,orbitRadiusPx:235,accentColor:"#c084fc",glowColor:"rgba(192, 132, 252, 0.44)"},kidHookHeadline:"Chart Ancient Constellations, Draw Major Arcana & Compare World Destiny Traditions!",kidHookSummary:"Next World Vote Candidate: Explore Babylonian Zodiac skies, Chinese ShengXiao cycles, Renaissance Tarot archetypes, and cultural starlore through collectible cards.",evolutionaryCrisisSummary:"Cross-Cultural Star Atlas: For 5,000 years, civilizations mapped seasonal skies into zodiacs, lunar animals, and symbolic decks to tell human stories.",curiosityPrompt:"I want to explore Zodiac stars, Chinese ShengXiao & Tarot archetypes",curiosityEmoji:"\u{1F52E}",microToyType:"oracle-star-preview",cornerstones:[],pantheonEngines:[],wormholeThreadIds:[],fallbackTelemetry:{siteId:"oracle",launchedAt:"2026-12-20T00:00:00.000Z",daysInWindow:0,impressions:0,toyHookCount:0,replayCount:0,wormholeJumpCount:0,toyHookRate:0,replayRate:0,wormholeRate:0,status:"proto_star"}},{id:"ocean",aliases:["fish","reef","abyss"],name:"Abyssal Reef",shortLabel:"ABYSSAL REEF",domain:"ocean.umipedia.com",url:"https://ocean.umipedia.com",launchUrl:"https://ocean.umipedia.com/?from=www",sourceRepo:"ocean-source",releaseRepo:"git@github.com:umipedia/ocean.git",isOnline:!1,redirectDomains:[],status:"upcoming",phase3PreviewNotice:"Next World Vote Candidate B (Deep-Sea Natural History) \xB7 Sunlit Reef to 11,000m Mariana Trench Museum",launchedAt:"2026-12-20T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","ja","es","fr"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1},{code:"zh-TW",canonical:"zh-TW",label:"zh-TW",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1},{code:"es",canonical:"es",label:"es",isDefault:!1},{code:"fr",canonical:"fr",label:"fr",isDefault:!1}],orbitPosition:{xPercent:50,yPercent:84,orbitRadiusPx:235,accentColor:"#06b6d4",glowColor:"rgba(6, 182, 212, 0.44)"},kidHookHeadline:"Cast Lines in Sunlit Reefs, Dive 11,000m & Build a Bioluminescent Fish Museum!",kidHookSummary:"Next World Vote Candidate: Inspired by cozy natural-history collecting\u2014discover coral dwellers, twilight oarfish, and glowing abyssal creatures across vertical ocean zones.",evolutionaryCrisisSummary:"1,086-Atmosphere Abyssal Pressure: Every 10 meters adds an atmosphere of crushing force\u2014sculpting translucent gelatinous fish and living bioluminescent lanterns.",curiosityPrompt:"I want to fish coral reefs & dive 11,000m into the Mariana Trench",curiosityEmoji:"\u{1F41F}",microToyType:"ocean-depth-preview",cornerstones:[],pantheonEngines:[],wormholeThreadIds:[],fallbackTelemetry:{siteId:"ocean",launchedAt:"2026-12-20T00:00:00.000Z",daysInWindow:0,impressions:0,toyHookCount:0,replayCount:0,wormholeJumpCount:0,toyHookRate:0,replayRate:0,wormholeRate:0,status:"proto_star"}}];function ie(e){return ne.find(a=>a.id===e||a.aliases.includes(e))}function ut(e){return Pe.find(a=>a.id===e)}function pt(e=ne,a=Pe){let n=new Map;for(let o of e){let i=new Set,l=[];for(let r of a)r.fromWorldId===o.id?(i.add(r.toWorldId),l.push(r.id)):r.toWorldId===o.id&&(i.add(r.fromWorldId),l.push(r.id));let c=i.size,d=c===0?"isolated":c===1?"binary":"hub";n.set(o.id,{worldId:o.id,degree:c,role:d,connectedWorldIds:[...i],wormholeIds:l})}return n}var mt={zodiac:[{name:"\u2650 Sagittarius \xB7 The Celestial Archer",origin:"Babylonian & Hellenistic Ecliptic",color:"#c084fc",insight:"Aimed directly toward the Milky Way galactic center\u2014ancient navigators linked this constellation to horizon-seeking curiosity."},{name:"\u2652 Aquarius \xB7 The Starlight Bearer",origin:"Mesopotamian Seasonal Starlore",color:"#38bdf8",insight:"Symbolized rainy-season renewal along the Tigris and Euphrates, inspiring inventive cross-disciplinary imagination."},{name:"\u264C Leo \xB7 Heart of Regulus",origin:"Ancient Mediterranean Sky Atlas",color:"#fbbf24",insight:"Anchored by the royal star Regulus, Leo marked midsummer solstices and bold creative energy across ancient calendars."}],shengxiao:[{name:"\u{1F409} Chen Dragon \xB7 Azure Eastern Guardian",origin:"Chinese 12-Year Earthly Branch Cycle",color:"#f59e0b",insight:"The sole mythic creature in the Twelve ShengXiao\u2014traditionally linked to spring thunder, rainwater abundance, and transformation."},{name:"\u{1F98A} Hai Pig & Lunar Harmony",origin:"Sexagenary Stem-Branch Calendar",color:"#ec4899",insight:"Completes the 12-year lunar rotation, celebrating generosity, quiet resilience, and gathering harvest wisdom."},{name:"\u{1F405} Yin Tiger \xB7 Mountain Wind Herald",origin:"East Asian Four-Season Cosmology",color:"#fb923c",insight:"Associated with early spring awakening and fearless exploration into uncharted terrain."}],tarot:[{name:"XVII \xB7 The Star (L\u2019\xC9toile)",origin:"15th-Century Renaissance Major Arcana",color:"#a855f7",insight:"Originally illustrated in Italian courts as allegorical art\u2014symbolizing calm clarity, inspiration, and luminous navigation."},{name:"X \xB7 Wheel of Fortune",origin:"Medieval European Allegorical Deck",color:"#fbbf24",insight:"Reflects cosmic cycles and serendipity\u2014reminding explorers that turning points create fresh opportunities."},{name:"0 \xB7 The Fool (Le Mat)",origin:"Classical Marseille Iconography",color:"#34d399",insight:'The timeless archetype of "0 to 1" beginner\u2019s wonder\u2014stepping boldly off the cliff into a brand-new world.'}]};function Ut(e,a=0){let n=mt[e]||mt.zodiac,o=Math.abs(Math.floor(a))%n.length,i=n[o];return{tradition:e,traditionLabel:{zodiac:"Western Zodiac",shengxiao:"Chinese ShengXiao",tarot:"Major Arcana Tarot"}[e],drawIndex:o,archetypeName:i.name,originTag:i.origin,accentHex:i.color,culturalInsight:i.insight}}function ht(e){let a=Math.max(0,Math.min(11e3,Math.round(e))),n=Math.max(1,Math.round(1+a/10));return a<=200?{depthMeters:a,zoneName:"\u2600\uFE0F Epipelagic Sunlit Reef (0m \u2013 200m)",pressureAtm:n,speciesHighlight:"Clownfish, Giant Manta Ray & Blue Tang",zoneColor:"#38bdf8",adaptationNote:"Sunlight fuels vibrant coral gardens\u2014bright reef camouflage and schooling speed dominate cozy island shores."}:a<=1e3?{depthMeters:a,zoneName:"\u{1F306} Mesopelagic Twilight Zone (200m \u2013 1,000m)",pressureAtm:n,speciesHighlight:"Giant Oarfish, Lanternfish & Barreleye",zoneColor:"#06b6d4",adaptationNote:"Fading blue light triggers the largest nightly animal migration on Earth, alongside transparent domes and counter-illumination."}:a<=4e3?{depthMeters:a,zoneName:"\u{1F30C} Bathypelagic Midnight Zone (1,000m \u2013 4,000m)",pressureAtm:n,speciesHighlight:"Deep-Sea Anglerfish, Vampire Squid & Gulper Eel",zoneColor:"#6366f1",adaptationNote:"Zero sunlight reaches here\u2014living bioluminescent lures and expandable jaws turn scarce encounters into survival art."}:{depthMeters:a,zoneName:"\u{1F573}\uFE0F Hadal Mariana Trench (4,000m \u2013 11,000m)",pressureAtm:n,speciesHighlight:"Mariana Hadal Snailfish & Giant Amphipods",zoneColor:"#a855f7",adaptationNote:"Over 1,000 atmospheres of crushing pressure\u2014specialized TMAO molecules and flexible cartilage let translucent snailfish thrive on the abyssal floor."}}function ft(e){let a=Number(Math.max(.5,Math.min(30,e)).toFixed(1));return a<=8?{solarMass:a,remnantName:"\u2728 White Dwarf & Planetary Nebula",coreRadiusPx:14,haloColor:"#93c5fd",coreColor:"#f8fafc",evolutionNote:"After shedding glowing outer gas shells, electron degeneracy pressure stabilizes a dense Earth-sized diamond-carbon ember."}:a<=20?{solarMass:a,remnantName:"\u26A1 Spinning Neutron Pulsar",coreRadiusPx:9,haloColor:"#818cf8",coreColor:"#e0e7ff",evolutionNote:"Core iron-fusion collapse triggers a Type II Supernova, crushing protons and electrons into a city-sized cosmic lighthouse."}:{solarMass:a,remnantName:"\u{1F573}\uFE0F Stellar-Mass Black Hole",coreRadiusPx:17,haloColor:"#fbbf24",coreColor:"#020205",evolutionNote:"Gravity overwhelms even neutron degeneracy\u2014spacetime curves inward beyond the event horizon, forging a new singularity."}}function gt(e){let a=Math.max(60,Math.min(120,Math.round(e)));return a<82?{steamTempCelsius:a,noteLayer:"\u{1F34B} Top Notes \xB7 Citrus & Bergamot Vapor",volatilityScore:92,longevityHours:1,essenceColor:"#fde047",distillVerdict:"Light monoterpenes flash off immediately\u2014sparkling fresh opening, though molecules disperse quickly without heavier fixatives."}:a<=102?{steamTempCelsius:a,noteLayer:"\u{1F339} Heart Notes \xB7 Rose & Jasmine Hydrosol",volatilityScore:56,longevityHours:6,essenceColor:"#f472b6",distillVerdict:"\u2605 Distillation Sweet Spot! Gentle steam lifts delicate floral esters intact without scorching the petals."}:{steamTempCelsius:a,noteLayer:"\u{1FAB5} Base Notes \xB7 Cedarwood & Amber Resin",volatilityScore:22,longevityHours:14,essenceColor:"#f59e0b",distillVerdict:"High-heat hydro-distillation extracts heavy sesquiterpenes that anchor the fragrance pyramid for over half a day."}}function yt(e){let a=Math.max(500,Math.min(3500,Math.round(e))),n=Math.round(18+(a-500)/3e3*24);return a<=1350?{depthMeters:a,eraName:"Late Cretaceous \xB7 Hell Creek Formation",myaLabel:"66 Million Years Ago",temperatureCelsius:n,speciesHighlight:"\u{1F996} Tyrannosaurus rex & Dakotaraptor (Feathered Theropods)",stratumColor:"#f59e0b",adaptationNote:"Iridium asteroid boundary layer detected! Giant non-avian dinosaurs vanish above this line while warm-blooded avian dinosaurs survive."}:a<=2450?{depthMeters:a,eraName:"Late Jurassic \xB7 Solnhofen & Morrison Lagoons",myaLabel:"150 Million Years Ago",temperatureCelsius:n,speciesHighlight:"\u{1FAB6} Archaeopteryx lithographica & Brachiosaurus",stratumColor:"#10b981",adaptationNote:"\u2605 Type I Pioneer Benchmark: Asymmetrical flight feathers evolve from thermal insulation into aerodynamic lift surfaces."}:{depthMeters:a,eraName:"Late Triassic \xB7 Pangaea Supercontinent Rift",myaLabel:"225 Million Years Ago",temperatureCelsius:n,speciesHighlight:"\u{1F98E} Coelophysis bauri & Herrerasaurus",stratumColor:"#ef4444",adaptationNote:"Hollow pneumatic bones and upright bipedal posture allow early theropods to outlast the Carnian Pluvial Episode."}}function bt(e,a){return(a??(e%2===1?"dino":"volcano"))==="dino"?{face:"dino",flipCount:e,headline:"\u{1F996} HEADS: Theropod Pack Ambush Initiative!",tacticalOutcome:"RPS Turning Point: High Intelligence + Forest Stealth bypasses heavy ankylosaur armor before stamina depletes."}:{face:"volcano",flipCount:e,headline:"\u{1F30B} TAILS: Chicxulub Impact & Deccan Traps Winter!",tacticalOutcome:"RPS Turning Point: Atmospheric dust blocks 90% of sunlight\u201420-ton apex predators starve while small burrowing & feathered generalists endure."}}function vt(e){let a=Math.max(60,Math.min(100,Math.round(e))),n=Math.min(100,Math.max(18,Math.round((a-55)/45*100)));return a<74?{temperatureCelsius:a,boilStageLabel:"Pre-First Boil \xB7 Warm Spring Mist (<75\xB0C)",unfurlPercent:n,sweetnessScore:68,bitternessScore:12,liquorHex:"#d9f99d",sommelierVerdict:"Gentle amino-acid infusion: Delicate L-theanine sweetness emerges, though the tight West Lake Longjing spear buds remain partially asleep."}:a<=85?{temperatureCelsius:a,boilStageLabel:"Lu Yu's First Boil \xB7 Fish-Eye Bubbles (75\xB0C\u201385\xB0C \xB7 Optimal)",unfurlPercent:n,sweetnessScore:96,bitternessScore:18,liquorHex:"#a3e635",sommelierVerdict:"\u2605 Sweet Spot Achieved! Tender jade buds stand upright in the glass, releasing roasted chestnut aroma with silky zero-astringency balance."}:{temperatureCelsius:a,boilStageLabel:"Lu Yu's Third Boil \xB7 Crashing Waves (86\xB0C\u2013100\xB0C \xB7 Scalding!)",unfurlPercent:100,sweetnessScore:34,bitternessScore:95,liquorHex:"#ca8a04",sommelierVerdict:"Ouch! Boiling 100\xB0C water cooked the tender spring buds into bitter vegetable soup\u2014catechins and caffeine flooded the cup! Cool to 80\xB0C."}}function St(e){let a=Math.max(160,Math.min(235,Math.round(e)));return a<190?{roastTempC:a,roastStageLabel:"Drying Phase \xB7 Grassy Green Seed (<190\xB0C)",cremaPercent:15,sweetnessScore:32,bitternessScore:18,beanHex:"#84a955",roasterVerdict:"Underdeveloped! Maillard sugars have not caramelized yet\u2014tastes like raw snap peas. Heat toward 205\xB0C First Crack."}:a<=207?{roastTempC:a,roastStageLabel:"First Crack \xB7 Light-Medium Floral Peak (190\xB0C\u2013207\xB0C)",cremaPercent:72,sweetnessScore:94,bitternessScore:26,beanHex:"#b4692e",roasterVerdict:"Pop! Steam fractures the bean\u2014jasmine, bergamot, and bright berry acidity bloom for pour-over perfection."}:a<=220?{roastTempC:a,roastStageLabel:"\u2605 Torino Golden Crema \xB7 Sweet Caramelization (208\xB0C\u2013220\xB0C)",cremaPercent:98,sweetnessScore:96,bitternessScore:42,beanHex:"#6b3a1e",roasterVerdict:"\u2605 9-Bar Espresso Sweet Spot! Caramelized hazelnut, velvety milk chocolate, and tiger-striped golden crema."}:{roastTempC:a,roastStageLabel:"Second Crack Scorch Crisis (>220\xB0C \xB7 Carbonizing!)",cremaPercent:45,sweetnessScore:20,bitternessScore:95,beanHex:"#231710",roasterVerdict:"Scorched! Oily beans crossed 225\xB0C\u2014phenylindanes & carbon ash destroyed delicate terroir aromatics. Drop heat to 212\xB0C!"}}function qt(e,a=0){return e==="1998-ie6"?{mode:"1998-ie6",toggleCount:a,buttonLabel:"[ Adopt Dino / Buy Lemonade ]",layoutArchitecture:'<table border="2" cellpadding="4" bgcolor="#C0C0C0"> \xB7 Full-Page CGI Form POST',runtimeDiagnostic:'\u26A0\uFE0F IE6 Dialog: Line 42, Char 9 \u2014 Error: "document.all.lemonadeCart" is null or not an object.'}:{mode:"2026-ai-agent",toggleCount:a,buttonLabel:"\u2728 Adopt Dino / Buy Lemonade (Intent Verified)",layoutArchitecture:"Edge-Cached Declarative Component + Guardrailed JSON Schema Agent Loop (<40ms KV Hit)",runtimeDiagnostic:"\u2705 Dev Visor Telemetry: Intent routed -> 0ms layout shift, glassmorphic state synced across .umipedia.com."}}var B=null;function be(e=220){try{if(!ae().sound||typeof window>"u")return!1;let n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;B||(B=new n),B.state==="suspended"&&B.resume();let o=B.currentTime;return[1,1.498,2].forEach((l,c)=>{if(!B)return;let d=B.createOscillator(),r=B.createGain();d.type=c===0?"triangle":"sine",d.frequency.setValueAtTime(e*l,o);let p=.12/(c+1);r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(p,o+.02),r.gain.exponentialRampToValueAtTime(1e-4,o+.85),d.connect(r),r.connect(B.destination),d.start(o),d.stop(o+.9)}),!0}catch{return!1}}function xt(e,a,n,o=2){let i=e.getContext("2d");if(!i)return;let l=e.width||360,c=e.height||110,d=c/2;i.clearRect(0,0,l,c),i.strokeStyle="rgba(168, 85, 247, 0.14)",i.lineWidth=1,i.beginPath(),i.moveTo(0,d),i.lineTo(l,d),i.stroke(),i.strokeStyle="#c084fc",i.lineWidth=2.5,i.shadowColor="rgba(168, 85, 247, 0.8)",i.shadowBlur=12,i.beginPath();for(let r=0;r<=l;r+=4){let p=r/l,f=Math.sin(p*Math.PI),h=Math.sin(p*Math.PI*o+n)*.65+Math.sin(p*Math.PI*(o+1)-n*1.3)*.35,x=d+f*h*a;r===0?i.moveTo(r,x):i.lineTo(r,x)}i.stroke(),i.shadowBlur=0;for(let r=0;r<=o;r++){let p=r/o*(l-24)+12;i.fillStyle="#fbbf24",i.beginPath(),i.arc(p,d,3.5,0,Math.PI*2),i.fill()}}function wt(e,a){if(a==="dino-stratum-coin"){let n=950,o=bt(0,"dino"),i=()=>{let l=yt(n);e.innerHTML=`
        <div class="micro-toy-card" data-toy="dino-stratum-coin">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
            <span class="micro-toy-temp" style="color:${l.stratumColor}">${l.depthMeters}m \xB7 ${l.temperatureCelsius}\xB0C</span>
          </div>

          <div class="dino-stratum-box" style="border-left: 3px solid ${l.stratumColor};">
            <label class="toy-slider-label" for="dino-depth-slider">
              <span>Geological Excavation Depth (500m \u2192 3500m)</span>
              <strong data-testid="dino-era-label">${l.eraName} (${l.myaLabel})</strong>
            </label>
            <input
              id="dino-depth-slider"
              data-testid="dino-depth-slider"
              type="range"
              min="500"
              max="3500"
              step="50"
              value="${l.depthMeters}"
              class="toy-range-slider"
              aria-label="Geological Excavation Depth Slider"
            />
            <div class="dino-species-readout" data-testid="dino-species-readout">${l.speciesHighlight}</div>
            <p class="dino-adaptation-note">${l.adaptationNote}</p>
          </div>

          <div class="dino-coin-row">
            <button
              type="button"
              class="dino-coin-btn"
              data-testid="dino-coin-btn"
              data-face="${o.face}"
            >
              <span class="coin-icon">${o.face==="dino"?"\u{1F996}":"\u{1F30B}"}</span>
              <span>Flip 3D Battle Coin (${o.face.toUpperCase()})</span>
            </button>
            <div class="dino-coin-outcome" data-testid="dino-coin-outcome">
              <strong>${o.headline}</strong>
              <span>${o.tacticalOutcome}</span>
            </div>
          </div>
        </div>
      `,e.querySelector("#dino-depth-slider")?.addEventListener("input",r=>{n=Number(r.target.value);let p=yt(n),f=e.querySelector('[data-testid="dino-era-label"]'),h=e.querySelector('[data-testid="dino-species-readout"]'),x=e.querySelector(".micro-toy-temp"),w=e.querySelector(".dino-stratum-box"),C=e.querySelector(".dino-adaptation-note");f&&(f.textContent=`${p.eraName} (${p.myaLabel})`),h&&(h.textContent=p.speciesHighlight),x&&(x.textContent=`${p.depthMeters}m \xB7 ${p.temperatureCelsius}\xB0C`,x.style.color=p.stratumColor),w&&(w.style.borderLeftColor=p.stratumColor),C&&(C.textContent=p.adaptationNote)}),e.querySelector('[data-testid="dino-coin-btn"]')?.addEventListener("click",()=>{let r=o.flipCount+1,p=o.face==="dino"?"volcano":"dino";o=bt(r,p),i()})};i();return}if(a==="tea-steep-slider"){let n=80;(()=>{let i=vt(n),l=Math.round(8+i.unfurlPercent/100*28);e.innerHTML=`
        <div class="micro-toy-card" data-toy="tea-steep-slider">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
            <span class="micro-toy-temp" data-testid="tea-temp-readout" style="color:${i.liquorHex}">${i.temperatureCelsius}\xB0C \xB7 Unfurl ${i.unfurlPercent}%</span>
          </div>

          <label class="toy-slider-label" for="tea-temp-slider">
            <span>Water Temperature Alchemy (60\xB0C \u2192 100\xB0C)</span>
            <strong data-testid="tea-boil-stage">${i.boilStageLabel}</strong>
          </label>
          <input
            id="tea-temp-slider"
            data-testid="tea-temp-slider"
            type="range"
            min="60"
            max="100"
            step="1"
            value="${i.temperatureCelsius}"
            class="toy-range-slider"
            aria-label="Tea Water Temperature Slider"
          />

          <div class="tea-visual-row">
            <svg
              class="tea-cup-svg"
              data-testid="tea-cup-svg"
              viewBox="0 0 120 80"
              width="120"
              height="80"
              aria-label="West Lake Longjing Bud Unfurling Preview"
            >
              <rect x="14" y="18" width="92" height="50" rx="18" fill="${i.liquorHex}" fill-opacity="0.28" stroke="${i.liquorHex}" stroke-width="1.5" />
              <path
                data-testid="tea-bud-path"
                d="M60 58 C ${60-l} 42, ${60-l} 26, 60 22 C ${60+l} 26, ${60+l} 42, 60 58 Z"
                fill="#10b981"
                stroke="#d9f99d"
                stroke-width="1.2"
              />
            </svg>
            <div class="tea-meters">
              <div class="tea-meter-line">
                <span>Chestnut Sweetness</span>
                <strong data-testid="tea-sweetness-score">${i.sweetnessScore}/100</strong>
              </div>
              <div class="tea-meter-line">
                <span>Bitterness / Scald Risk</span>
                <strong data-testid="tea-bitterness-score">${i.bitternessScore}/100</strong>
              </div>
              <p class="tea-verdict" data-testid="tea-verdict">${i.sommelierVerdict}</p>
            </div>
          </div>
        </div>
      `,e.querySelector("#tea-temp-slider")?.addEventListener("input",d=>{n=Number(d.target.value);let r=vt(n),p=Math.round(8+r.unfurlPercent/100*28),f=e.querySelector('[data-testid="tea-temp-readout"]'),h=e.querySelector('[data-testid="tea-boil-stage"]'),x=e.querySelector('[data-testid="tea-sweetness-score"]'),w=e.querySelector('[data-testid="tea-bitterness-score"]'),C=e.querySelector('[data-testid="tea-verdict"]'),E=e.querySelector('[data-testid="tea-bud-path"]'),k=e.querySelector(".tea-cup-svg rect");f&&(f.textContent=`${r.temperatureCelsius}\xB0C \xB7 Unfurl ${r.unfurlPercent}%`,f.style.color=r.liquorHex),h&&(h.textContent=r.boilStageLabel),x&&(x.textContent=`${r.sweetnessScore}/100`),w&&(w.textContent=`${r.bitternessScore}/100`),C&&(C.textContent=r.sommelierVerdict),E&&E.setAttribute("d",`M60 58 C ${60-p} 42, ${60-p} 26, 60 22 C ${60+p} 26, ${60+p} 42, 60 58 Z`),k&&(k.setAttribute("fill",r.liquorHex),k.setAttribute("stroke",r.liquorHex))})})();return}if(a==="coffee-roast-slider"){let n=212;(()=>{let i=St(n);e.innerHTML=`
        <div class="micro-toy-card" data-toy="coffee-roast-slider">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
            <span class="micro-toy-temp" data-testid="coffee-temp-readout" style="color:${i.beanHex==="#231710"?"#f59e0b":i.beanHex}">${i.roastTempC}\xB0C \xB7 Crema ${i.cremaPercent}%</span>
          </div>

          <label class="toy-slider-label" for="coffee-roast-slider">
            <span>Maillard Roast Drum Alchemy (160\xB0C \u2192 235\xB0C)</span>
            <strong data-testid="coffee-roast-stage">${i.roastStageLabel}</strong>
          </label>
          <input
            id="coffee-roast-slider"
            data-testid="coffee-roast-slider"
            type="range"
            min="160"
            max="235"
            step="1"
            value="${i.roastTempC}"
            class="toy-range-slider"
            aria-label="Coffee Roast Temperature Slider"
          />

          <div class="tea-visual-row">
            <svg
              class="tea-cup-svg"
              data-testid="coffee-bean-svg"
              viewBox="0 0 120 80"
              width="120"
              height="80"
              aria-label="Coffee Bean Roast Color Preview"
            >
              <ellipse
                data-testid="coffee-bean-ellipse"
                cx="60"
                cy="40"
                rx="34"
                ry="24"
                fill="${i.beanHex}"
                stroke="#f59e0b"
                stroke-opacity="0.6"
                stroke-width="1.6"
              />
              <path
                d="M32 42 C 48 31, 72 49, 88 38"
                fill="none"
                stroke="#fef3c7"
                stroke-opacity="0.55"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <div class="tea-meters">
              <div class="tea-meter-line">
                <span>Caramel Sweetness</span>
                <strong data-testid="coffee-sweetness-score">${i.sweetnessScore}/100</strong>
              </div>
              <div class="tea-meter-line">
                <span>Roast Bitterness / Scorch</span>
                <strong data-testid="coffee-bitterness-score">${i.bitternessScore}/100</strong>
              </div>
              <p class="tea-verdict" data-testid="coffee-verdict">${i.roasterVerdict}</p>
            </div>
          </div>
        </div>
      `,e.querySelector("#coffee-roast-slider")?.addEventListener("input",c=>{n=Number(c.target.value);let d=St(n),r=e.querySelector('[data-testid="coffee-temp-readout"]'),p=e.querySelector('[data-testid="coffee-roast-stage"]'),f=e.querySelector('[data-testid="coffee-sweetness-score"]'),h=e.querySelector('[data-testid="coffee-bitterness-score"]'),x=e.querySelector('[data-testid="coffee-verdict"]'),w=e.querySelector('[data-testid="coffee-bean-ellipse"]');r&&(r.textContent=`${d.roastTempC}\xB0C \xB7 Crema ${d.cremaPercent}%`,r.style.color=d.beanHex==="#231710"?"#f59e0b":d.beanHex),p&&(p.textContent=d.roastStageLabel),f&&(f.textContent=`${d.sweetnessScore}/100`),h&&(h.textContent=`${d.bitternessScore}/100`),x&&(x.textContent=d.roasterVerdict),w&&w.setAttribute("fill",d.beanHex)})})();return}if(a==="webapp-era-morph"){let n="1998-ie6",o=0,i=()=>{let l=qt(n,o),c=l.mode==="1998-ie6";e.innerHTML=`
        <div class="micro-toy-card" data-toy="webapp-era-morph" data-era-mode="${l.mode}">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
            <button
              type="button"
              class="webapp-morph-switch-btn"
              data-testid="webapp-era-toggle-btn"
            >
              Switch to ${c?"2026 AI Agent \u2192":"\u2190 1998 IE6 Table"}
            </button>
          </div>

          <div
            class="webapp-specimen-stage ${c?"era-1998-ie6":"era-2026-ai"}"
            data-testid="webapp-specimen-stage"
          >
            <div class="webapp-era-banner">
              <strong>${c?"1998 IE6 Table Era (Web 1.0)":"2026 AI Agent Era (Stage 5.0)"}</strong>
              <span>${l.layoutArchitecture}</span>
            </div>
            <button
              type="button"
              class="webapp-demo-action-btn ${c?"ie6-bevel-btn":"ai-glass-btn"}"
              data-testid="webapp-specimen-action-btn"
            >
              ${l.buttonLabel}
            </button>
            <div class="webapp-diagnostic-line" data-testid="webapp-diagnostic-line">
              ${l.runtimeDiagnostic}
            </div>
          </div>
        </div>
      `;let d=()=>{o+=1,n=n==="1998-ie6"?"2026-ai-agent":"1998-ie6",i()};e.querySelector('[data-testid="webapp-era-toggle-btn"]')?.addEventListener("click",d),e.querySelector('[data-testid="webapp-specimen-action-btn"]')?.addEventListener("click",d)};i();return}if(a==="sound-wave-string"){let n=220,o=0,i=18,l=0,c=ae();e.innerHTML=`
      <div class="micro-toy-card" data-toy="sound-wave-string">
        <div class="micro-toy-header">
          <span class="micro-toy-badge">\u26A1 WEB AUDIO WAVEFORM STRING</span>
          <span class="micro-toy-temp" data-testid="sound-string-readout">${n} Hz \xB7 Plucks: 0</span>
        </div>

        <canvas
          class="sound-wave-canvas"
          data-testid="sound-wave-canvas"
          width="360"
          height="100"
          aria-label="Interactive Pluckable Standing-Wave String"
        ></canvas>

        <div class="sound-controls-row">
          <button
            type="button"
            class="sound-pluck-btn"
            data-testid="sound-pluck-btn"
          >
            \u{1F3B5} Pluck Harmonic String (220Hz / 330Hz / 440Hz)
          </button>
          <select
            class="sound-freq-select"
            data-testid="sound-freq-select"
            aria-label="Select Acoustic Resonance Preset"
          >
            <option value="220">220 Hz \xB7 Guqin Silk String (A3)</option>
            <option value="110">110 Hz \xB7 Deep Cello & Ocean Low-Frequency Wave (A2)</option>
            <option value="440">440 Hz \xB7 8-Bit Square Reference (A4)</option>
          </select>
          <button
            type="button"
            class="hud-sound-btn"
            data-action="toggle-sound"
            aria-label="${c.sound?"Mute Audio":"Unmute Audio"}"
            aria-pressed="${c.sound?"false":"true"}"
            title="${c.sound?"Mute Synth Audio":"Unmute Synth Audio"}"
          >${c.sound?"\u{1F50A}":"\u{1F507}"}</button>
        </div>
      </div>
    `;let d=e.querySelector('[data-testid="sound-wave-canvas"]'),r=e.querySelector('[data-testid="sound-string-readout"]'),p=e.querySelector('[data-testid="sound-pluck-btn"]'),f=e.querySelector('[data-testid="sound-freq-select"]'),h=e.querySelector('[data-action="toggle-sound"]');d&&xt(d,i,l,2);let x=()=>{o+=1,l+=.85,i=36;let w=be(n);if(r){let C=w?"\u{1F50A} Live Synth":"\u{1F507} Visual Standing-Wave";r.textContent=`${n} Hz \xB7 Plucks: ${o} (${C})`}d&&xt(d,i,l,n===440?3:2)};p?.addEventListener("click",x),d?.addEventListener("pointerdown",x),f?.addEventListener("change",w=>{n=Number(w.target.value)||220,x()}),h?.addEventListener("click",w=>{w.stopPropagation();let C=ae(),E=!C.sound;ye({...C,sound:E}),h.textContent=E?"\u{1F50A}":"\u{1F507}",h.setAttribute("aria-label",E?"Mute Audio":"Unmute Audio"),h.setAttribute("aria-pressed",E?"false":"true"),h.setAttribute("title",E?"Mute Synth Audio":"Unmute Synth Audio")});return}if(a==="cosmic-orbit-preview"){let n=12,o=ft(n);e.innerHTML=`
      <div class="micro-toy-card" data-toy="cosmic-orbit-preview">
        <div class="micro-toy-header">
          <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
          <span class="micro-toy-temp" data-testid="cosmic-mass-readout" style="color:${o.haloColor}">${o.solarMass} M\u2609</span>
        </div>

        <label class="toy-slider-label" for="cosmic-mass-slider">
          <span>Stellar Mass Simulator (0.5 M\u2609 \u2192 30 M\u2609)</span>
          <strong data-testid="cosmic-remnant-label">${o.remnantName}</strong>
        </label>
        <input
          id="cosmic-mass-slider"
          data-testid="cosmic-mass-slider"
          type="range"
          min="0.5"
          max="30"
          step="0.5"
          value="${o.solarMass}"
          class="toy-range-slider"
          aria-label="Stellar Mass Simulator Slider"
        />

        <div class="cosmic-visual-row">
          <svg class="cosmic-star-svg" viewBox="0 0 80 80" aria-hidden="true">
            <circle data-testid="cosmic-halo-circle" cx="40" cy="40" r="${o.coreRadiusPx+12}" fill="${o.haloColor}" fill-opacity="0.24" />
            <circle data-testid="cosmic-core-circle" cx="40" cy="40" r="${o.coreRadiusPx}" fill="${o.coreColor}" stroke="${o.haloColor}" stroke-width="2" />
          </svg>
          <p class="dino-adaptation-note" data-testid="cosmic-evolution-note">${o.evolutionNote}</p>
        </div>
      </div>
    `,e.querySelector("#cosmic-mass-slider")?.addEventListener("input",l=>{n=Number(l.target.value);let c=ft(n),d=e.querySelector('[data-testid="cosmic-mass-readout"]'),r=e.querySelector('[data-testid="cosmic-remnant-label"]'),p=e.querySelector('[data-testid="cosmic-evolution-note"]'),f=e.querySelector('[data-testid="cosmic-halo-circle"]'),h=e.querySelector('[data-testid="cosmic-core-circle"]');d&&(d.textContent=`${c.solarMass} M\u2609`,d.style.color=c.haloColor),r&&(r.textContent=c.remnantName),p&&(p.textContent=c.evolutionNote),f&&(f.setAttribute("r",String(c.coreRadiusPx+12)),f.setAttribute("fill",c.haloColor)),h&&(h.setAttribute("r",String(c.coreRadiusPx)),h.setAttribute("fill",c.coreColor),h.setAttribute("stroke",c.haloColor))});return}if(a==="alchemy-distill-preview"){let n=92,o=gt(n);e.innerHTML=`
      <div class="micro-toy-card" data-toy="alchemy-distill-preview">
        <div class="micro-toy-header">
          <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
          <span class="micro-toy-temp" data-testid="alchemy-temp-readout" style="color:${o.essenceColor}">${o.steamTempCelsius}\xB0C \xB7 ${o.longevityHours}h Longevity</span>
        </div>

        <label class="toy-slider-label" for="alchemy-temp-slider">
          <span>Alembic Steam Distillation (60\xB0C \u2192 120\xB0C)</span>
          <strong data-testid="alchemy-note-layer">${o.noteLayer}</strong>
        </label>
        <input
          id="alchemy-temp-slider"
          data-testid="alchemy-temp-slider"
          type="range"
          min="60"
          max="120"
          step="1"
          value="${o.steamTempCelsius}"
          class="toy-range-slider"
          aria-label="Alembic Steam Temperature Slider"
        />

        <div class="tea-meters">
          <div class="tea-meter-line">
            <span>Volatility Index</span>
            <strong data-testid="alchemy-volatility-score">${o.volatilityScore}/100</strong>
          </div>
          <p class="dino-adaptation-note" data-testid="alchemy-verdict">${o.distillVerdict}</p>
        </div>
      </div>
    `,e.querySelector("#alchemy-temp-slider")?.addEventListener("input",l=>{n=Number(l.target.value);let c=gt(n),d=e.querySelector('[data-testid="alchemy-temp-readout"]'),r=e.querySelector('[data-testid="alchemy-note-layer"]'),p=e.querySelector('[data-testid="alchemy-volatility-score"]'),f=e.querySelector('[data-testid="alchemy-verdict"]');d&&(d.textContent=`${c.steamTempCelsius}\xB0C \xB7 ${c.longevityHours}h Longevity`,d.style.color=c.essenceColor),r&&(r.textContent=c.noteLayer),p&&(p.textContent=`${c.volatilityScore}/100`),f&&(f.textContent=c.distillVerdict)});return}if(a==="oracle-star-preview"){let n="zodiac",o=0,i=()=>{let l=Ut(n,o);e.innerHTML=`
        <div class="micro-toy-card" data-toy="oracle-star-preview">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u{1F52E} VOTE CANDIDATE A \xB7 CULTURAL STAR DRAW</span>
            <span class="micro-toy-temp" data-testid="oracle-tradition-label" style="color:${l.accentHex}">${l.traditionLabel}</span>
          </div>

          <div class="sound-controls-row" style="margin-bottom:0.65rem;display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="dino-coin-btn" data-testid="oracle-tab-zodiac" style="flex:1;opacity:${n==="zodiac"?"1":"0.6"}">\u2728 Zodiac</button>
            <button type="button" class="dino-coin-btn" data-testid="oracle-tab-shengxiao" style="flex:1;opacity:${n==="shengxiao"?"1":"0.6"}">\u{1F409} ShengXiao</button>
            <button type="button" class="dino-coin-btn" data-testid="oracle-tab-tarot" style="flex:1;opacity:${n==="tarot"?"1":"0.6"}">\u{1F0CF} Tarot</button>
          </div>

          <div class="dino-stratum-visual" style="border-color:${l.accentHex}">
            <div class="dino-species-pill" data-testid="oracle-archetype-name" style="color:${l.accentHex}">${l.archetypeName}</div>
            <p class="dino-adaptation-note" data-testid="oracle-origin-tag" style="opacity:0.78;margin-bottom:0.25rem;">${l.originTag}</p>
            <p class="dino-adaptation-note" data-testid="oracle-cultural-insight">${l.culturalInsight}</p>
          </div>

          <div class="dino-coin-row" style="margin-top:0.65rem;">
            <button type="button" class="dino-coin-btn" data-testid="oracle-draw-btn">
              \u{1F52E} Draw Next Star Archetype
            </button>
          </div>
        </div>
      `,e.querySelector('[data-testid="oracle-tab-zodiac"]')?.addEventListener("click",()=>{n="zodiac",i()}),e.querySelector('[data-testid="oracle-tab-shengxiao"]')?.addEventListener("click",()=>{n="shengxiao",i()}),e.querySelector('[data-testid="oracle-tab-tarot"]')?.addEventListener("click",()=>{n="tarot",i()}),e.querySelector('[data-testid="oracle-draw-btn"]')?.addEventListener("click",()=>{o+=1,i()})};i();return}if(a==="ocean-depth-preview"){let n=120,o=ht(n);e.innerHTML=`
      <div class="micro-toy-card" data-toy="ocean-depth-preview">
        <div class="micro-toy-header">
          <span class="micro-toy-badge">\u{1F41F} VOTE CANDIDATE B \xB7 DEEP-SEA SONAR</span>
          <span class="micro-toy-temp" data-testid="ocean-depth-readout" style="color:${o.zoneColor}">${o.depthMeters}m \xB7 ${o.pressureAtm} atm</span>
        </div>

        <label class="toy-slider-label" for="ocean-depth-slider">
          <span>Dive Ocean Zones (0m Reef \u2192 11,000m Trench)</span>
          <strong data-testid="ocean-zone-label">${o.zoneName}</strong>
        </label>
        <input
          id="ocean-depth-slider"
          data-testid="ocean-depth-slider"
          type="range"
          min="0"
          max="11000"
          step="100"
          value="${o.depthMeters}"
          class="toy-range-slider"
          aria-label="Ocean Depth Sonar Slider"
        />

        <div class="dino-stratum-visual" style="border-color:${o.zoneColor}">
          <div class="dino-species-pill" data-testid="ocean-species-pill">\u{1F41F} ${o.speciesHighlight}</div>
          <p class="dino-adaptation-note" data-testid="ocean-adaptation-note">${o.adaptationNote}</p>
        </div>
      </div>
    `,e.querySelector("#ocean-depth-slider")?.addEventListener("input",l=>{n=Number(l.target.value);let c=ht(n),d=e.querySelector('[data-testid="ocean-depth-readout"]'),r=e.querySelector('[data-testid="ocean-zone-label"]'),p=e.querySelector('[data-testid="ocean-species-pill"]'),f=e.querySelector('[data-testid="ocean-adaptation-note"]'),h=e.querySelector(".dino-stratum-visual");d&&(d.textContent=`${c.depthMeters}m \xB7 ${c.pressureAtm} atm`,d.style.color=c.zoneColor),r&&(r.textContent=c.zoneName),p&&(p.textContent=`\u{1F41F} ${c.speciesHighlight}`),f&&(f.textContent=c.adaptationNote),h&&(h.style.borderColor=c.zoneColor)});return}}var jt="umipedia_intro_seen",Xt=200,Gt=1800,Kt=4200,Vt=3;function re(){try{return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Zt(){try{typeof sessionStorage<"u"&&sessionStorage.setItem(jt,"1")}catch{}}function Jt(e,a){if(!e||re())return;let n=e.getContext("2d");if(!n)return;let o=Array.from({length:90},(f,h)=>({x:h*73%100/100,y:h*41%100/100,depth:.15+h*19%80/100,radius:.6+h*13%16/10,alpha:.22+h*29%68/100,hue:h%5===0?42:h%7===0?265:210})),i=window.innerWidth||1440,l=window.innerHeight||900,c=()=>{if(!e)return;let f=Math.min(window.devicePixelRatio||1,2);i=window.innerWidth||1440,l=window.innerHeight||900,e.width=Math.round(i*f),e.height=Math.round(l*f),n.setTransform(f,0,0,f,0,0)};c(),window.addEventListener("resize",c,{passive:!0});let d=0,r=0,p=()=>{r+=.008;let f=i,h=l,x=f*.5,w=h*.5,{panX:C,panY:E,collapseStage:k}=a();n.clearRect(0,0,f,h);for(let R of o){let se=((R.x*f+C*R.depth*.25)%f+f)%f,A=((R.y*h+E*R.depth*.25)%h+h)%h;if(k>0){let le=k===1?.08:k===2?.26:.75;se+=(x-se)*le,A+=(w-A)*le}let ve=.65+.35*Math.sin(r*3+R.depth*12);n.fillStyle=`hsla(${R.hue}, 85%, 82%, ${(R.alpha*ve).toFixed(3)})`,n.beginPath(),n.arc(se,A,R.radius*R.depth,0,Math.PI*2),n.fill()}d=window.requestAnimationFrame(p)};d=window.requestAnimationFrame(p),window.addEventListener("pagehide",()=>{d&&window.cancelAnimationFrame(d)},{once:!0})}function Ct(){lt();let e={selectedWorldId:null,activeWormholeId:null,collapseStage:0,canvas:{panX:0,panY:0,zoom:1,vx:0,vy:0,targetPanX:null,targetPanY:null,targetZoom:null},wheelDiveProgress:0,wheelDecayTimerId:null,portalHoldTimerId:null,bigCrunchTimerId:null,collapseResetTimerId:null,collapseHoldTimerId:null,sparkTimerId:null,contentTimerId:null,steadyTimerId:null},a=pt(),n=document.body,o=document.getElementById("genesis-overlay"),i=document.getElementById("entity"),l=document.getElementById("content"),c=document.getElementById("eclipse"),d=document.getElementById("init-btn"),r=document.getElementById("star-map-stage"),p=document.getElementById("orbital-perspective-plane"),f=document.getElementById("offscreen-beacons-layer"),h=document.getElementById("eclipse-core"),x=document.getElementById("canvas-whisper-hint"),w=document.getElementById("interstellar-starfield-canvas"),C=()=>{x?.classList.add("whisper-dismissed")};Jt(w,()=>({panX:e.canvas.panX,panY:e.canvas.panY,collapseStage:e.collapseStage}));let E=()=>{e.sparkTimerId!==null&&(clearTimeout(e.sparkTimerId),e.sparkTimerId=null),e.contentTimerId!==null&&(clearTimeout(e.contentTimerId),e.contentTimerId=null),e.steadyTimerId!==null&&(clearTimeout(e.steadyTimerId),e.steadyTimerId=null)},k=()=>{e.collapseResetTimerId!==null&&(clearTimeout(e.collapseResetTimerId),e.collapseResetTimerId=null),e.collapseHoldTimerId!==null&&(clearTimeout(e.collapseHoldTimerId),e.collapseHoldTimerId=null),e.bigCrunchTimerId!==null&&(clearTimeout(e.bigCrunchTimerId),e.bigCrunchTimerId=null)},R={dino:{xPercent:28,yPercent:30},"webapp-evolution":{xPercent:70,yPercent:36},tea:{xPercent:28,yPercent:50},coffee:{xPercent:70,yPercent:56},oracle:{xPercent:28,yPercent:73},ocean:{xPercent:70,yPercent:81}},se={dino:{xPercent:30,yPercent:27},tea:{xPercent:70,yPercent:27},"webapp-evolution":{xPercent:30,yPercent:73},coffee:{xPercent:70,yPercent:73},oracle:{xPercent:50,yPercent:11.5},ocean:{xPercent:50,yPercent:88.5}},A=()=>typeof window<"u"&&(window.innerWidth||1440)<=768,ve=()=>A()?{xPercent:50,yPercent:13}:{xPercent:50,yPercent:50},le=t=>A()?R[t.id]??t.orbitPosition:se[t.id]??t.orbitPosition,ce=t=>{let s=ve(),u=le(t),m=e.collapseStage===1?.08:e.collapseStage===2?.22:e.collapseStage===3?.96:0;return{xPercent:+(u.xPercent+(s.xPercent-u.xPercent)*m).toFixed(2),yPercent:+(u.yPercent+(s.yPercent-u.yPercent)*m).toFixed(2)}},Se=0,Tt=t=>t<.78?"macro-orb-only":t>1.35?"orbital-closeup":"sector-label",Me=()=>{if(!f||!r||n.classList.contains("intro-active")||A()&&(e.selectedWorldId!==null||e.activeWormholeId!==null)){f&&(f.innerHTML="");return}let t=r.getBoundingClientRect();if(!t.width||!t.height)return;let{panX:s,panY:u,zoom:m}=e.canvas,v=t.width*.5,b=t.height*.5,y=32,g=66,W=[];for(let L of ne){let $=le(L),I=($.xPercent-50)/100*t.width,S=($.yPercent-50)/100*t.height,P=v+s+I*m,T=b+u+S*m;if(!(P<y||P>t.width-y||T<y||T>t.height-y))continue;let Y=Math.atan2(T-b,P-v),U=Math.max(g,Math.min(t.width-g,v+Math.cos(Y)*(v-y))),D=Math.max(y,Math.min(t.height-y,b+Math.sin(Y)*(b-y)));for(let N of W)Math.abs(N.x-U)<116&&Math.abs(N.y-D)<30&&(D=Math.min(t.height-y,N.y+32));W.push({x:U,y:D,world:L})}let F=W.map(({x:L,y:$,world:I})=>`
        <button
          type="button"
          class="offscreen-edge-beacon"
          data-testid="edge-beacon-${I.id}"
          data-beacon-world="${I.id}"
          style="left: ${L.toFixed(1)}px; top: ${$.toFixed(1)}px; --beacon-color: ${I.orbitPosition.accentColor};"
          aria-label="Pan to ${I.name}"
        >
          <span class="beacon-pulse-dot" aria-hidden="true"></span>
          <span class="beacon-emoji" aria-hidden="true">${I.curiosityEmoji}</span>
          <span class="beacon-name">${I.shortLabel}</span>
        </button>
      `);f.innerHTML=F.join(""),f.querySelectorAll("[data-beacon-world]").forEach(L=>{L.addEventListener("click",$=>{$.stopPropagation();let I=L.getAttribute("data-beacon-world");I&&Ue(I)})})},V=()=>{let{panX:t,panY:s,zoom:u}=e.canvas,m=Tt(u);p&&(p.style.setProperty("--canvas-pan-x",`${t.toFixed(2)}px`),p.style.setProperty("--canvas-pan-y",`${s.toFixed(2)}px`),p.style.setProperty("--canvas-zoom",u.toFixed(3))),r&&(r.getAttribute("data-lod")!==m&&r.setAttribute("data-lod",m),r.setAttribute("data-camera-zoom",u.toFixed(2))),Me()},ze=()=>{let t=e.canvas,s=!1;t.targetPanX!==null||t.targetPanY!==null||t.targetZoom!==null?re()?(t.targetPanX!==null&&(t.panX=t.targetPanX),t.targetPanY!==null&&(t.panY=t.targetPanY),t.targetZoom!==null&&(t.zoom=t.targetZoom),t.targetPanX=null,t.targetPanY=null,t.targetZoom=null):(t.targetPanX!==null&&(t.panX+=(t.targetPanX-t.panX)*.18,Math.abs(t.targetPanX-t.panX)<.4?(t.panX=t.targetPanX,t.targetPanX=null):s=!0),t.targetPanY!==null&&(t.panY+=(t.targetPanY-t.panY)*.18,Math.abs(t.targetPanY-t.panY)<.4?(t.panY=t.targetPanY,t.targetPanY=null):s=!0),t.targetZoom!==null&&(t.zoom+=(t.targetZoom-t.zoom)*.2,Math.abs(t.targetZoom-t.zoom)<.008?(t.zoom=t.targetZoom,t.targetZoom=null):s=!0)):Math.hypot(t.vx,t.vy)>.18?(t.panX+=t.vx,t.panY+=t.vy,t.vx*=.92,t.vy*=.92,t.panX=Math.max(-950,Math.min(950,t.panX)),t.panY=Math.max(-720,Math.min(720,t.panY)),s=!0):(t.vx=0,t.vy=0),V(),s?Se=window.requestAnimationFrame(ze):Se=0},Be=()=>{Se||(Se=window.requestAnimationFrame(ze))},j=t=>{let s=t.zoom!==void 0?Number(Math.max(.45,Math.min(1.85,t.zoom)).toFixed(2)):void 0;if(t.immediate||re()){t.panX!==void 0&&(e.canvas.panX=t.panX),t.panY!==void 0&&(e.canvas.panY=t.panY),s!==void 0&&(e.canvas.zoom=s),e.canvas.vx=0,e.canvas.vy=0,e.canvas.targetPanX=null,e.canvas.targetPanY=null,e.canvas.targetZoom=null,V();return}e.canvas.vx=0,e.canvas.vy=0,t.panX!==void 0&&(e.canvas.targetPanX=t.panX),t.panY!==void 0&&(e.canvas.targetPanY=t.panY),s!==void 0&&(e.canvas.targetZoom=s),Be()},de=!1,Ae=0,Re=0,xe=0,_=new Map,ue=0;r?.addEventListener("pointerdown",t=>{if(n.classList.contains("intro-active"))return;let s=t.target;if(!(s?.closest("button")||s?.closest("a")||s?.closest("input")||s?.closest("select")||s?.closest('[role="button"]')||s?.closest(".world-preview-dock")||s?.closest(".bridge-discovery-card"))){if(_.set(t.pointerId,{x:t.clientX,y:t.clientY}),_.size===2){let u=Array.from(_.values());ue=Math.hypot(u[1].x-u[0].x,u[1].y-u[0].y),de=!1;return}de=!0,Ae=t.clientX,Re=t.clientY,xe=0,e.canvas.vx=0,e.canvas.vy=0,e.canvas.targetPanX=null,e.canvas.targetPanY=null,e.canvas.targetZoom=null,r.classList.add("orbit-dragging")}}),window.addEventListener("pointermove",t=>{if(_.has(t.pointerId)&&_.set(t.pointerId,{x:t.clientX,y:t.clientY}),_.size===2&&r){let m=Array.from(_.values()),v=Math.hypot(m[1].x-m[0].x,m[1].y-m[0].y);if(ue>8&&v>8){let b=r.getBoundingClientRect(),y=(m[0].x+m[1].x)*.5-(b.left+b.width*.5),g=(m[0].y+m[1].y)*.5-(b.top+b.height*.5),W=e.canvas.zoom,F=Number(Math.max(.45,Math.min(1.85,W*(v/ue))).toFixed(2)),L=F/W;e.canvas.panX=y-(y-e.canvas.panX)*L,e.canvas.panY=g-(g-e.canvas.panY)*L,e.canvas.zoom=F,e.canvas.vx=0,e.canvas.vy=0,V()}ue=v;return}if(!de)return;let s=t.clientX-Ae,u=t.clientY-Re;Ae=t.clientX,Re=t.clientY,xe+=Math.hypot(s,u),e.canvas.panX=Math.max(-950,Math.min(950,e.canvas.panX+s)),e.canvas.panY=Math.max(-720,Math.min(720,e.canvas.panY+u)),xe>12&&C(),e.canvas.vx=e.canvas.vx*.35+s*.65,e.canvas.vy=e.canvas.vy*.35+u*.65,V()});let Fe=t=>{if(_.delete(t.pointerId),_.size<2&&(ue=0),!!de){if(de=!1,r?.classList.remove("orbit-dragging"),xe<5&&(e.selectedWorldId!==null||e.activeWormholeId!==null)){e.selectedWorldId=null,e.activeWormholeId=null,J(),O(),H(),A()&&j({panX:0,panY:0,zoom:1});return}Math.hypot(e.canvas.vx,e.canvas.vy)>.25&&Be()}};window.addEventListener("pointerup",Fe),window.addEventListener("pointercancel",Fe),r?.addEventListener("dblclick",t=>{if(n.classList.contains("intro-active"))return;let s=t.target;s?.closest("button")||s?.closest(".world-preview-dock")||s?.closest(".bridge-discovery-card")||j({panX:0,panY:0,zoom:1})}),r?.addEventListener("wheel",t=>{if(n.classList.contains("intro-active")||t.target?.closest(".world-preview-dock")||t.target?.closest(".bridge-discovery-card"))return;t.preventDefault();let s=r.getBoundingClientRect(),u=t.clientX-(s.left+s.width*.5),m=t.clientY-(s.top+s.height*.5),v=e.canvas.zoom,b=t.deltaY<0?1.12:.89,y=Number(Math.max(.45,Math.min(1.85,v*b)).toFixed(2)),g=y/v;e.canvas.panX=u-(u-e.canvas.panX)*g,e.canvas.panY=m-(m-e.canvas.panY)*g,e.canvas.zoom=y,e.canvas.vx=0,e.canvas.vy=0,e.canvas.targetPanX=null,e.canvas.targetPanY=null,e.canvas.targetZoom=null,V()},{passive:!1});let pe=()=>{r&&r.setAttribute("data-collapse-stage",String(e.collapseStage)),h&&h.setAttribute("data-collapse-clicks",String(e.collapseStage))},we=t=>{for(let s of[r,h])s&&(t.lensingX!==void 0&&s.style.setProperty("--lensing-x",t.lensingX),t.lensingY!==void 0&&s.style.setProperty("--lensing-y",t.lensingY),t.diveScale!==void 0&&s.style.setProperty("--dive-scale",t.diveScale))},We=()=>{e.wheelDiveProgress=0,e.wheelDecayTimerId!==null&&(clearTimeout(e.wheelDecayTimerId),e.wheelDecayTimerId=null),e.portalHoldTimerId!==null&&(clearTimeout(e.portalHoldTimerId),e.portalHoldTimerId=null),d?.classList.remove("charging"),we({lensingX:"0px",lensingY:"0px",diveScale:"1"})},me=(t=!0)=>{E(),We(),i&&(i.style.animation="none",i.style.opacity="0"),l&&(l.classList.add("show-content"),t&&l.classList.add("steady-content")),o&&(o.classList.remove("genesis-warping"),o.classList.add("genesis-steady"),o.setAttribute("data-genesis-phase","steady"))},Z=()=>{E(),We(),Zt(),e.collapseStage=0,e.selectedWorldId=null,e.activeWormholeId=null,j({panX:0,panY:0,zoom:1,immediate:!0}),pe(),X(),G(),O(),H(),n.classList.remove("intro-active","big-crunch-active"),n.classList.add("canvas-sprouted"),x?.classList.remove("whisper-dismissed"),o&&(o.classList.add("genesis-dismissed"),o.setAttribute("aria-hidden","true"),o.setAttribute("data-genesis-phase","dismissed")),Me()},De=()=>{if(E(),k(),We(),e.collapseStage=0,e.selectedWorldId=null,e.activeWormholeId=null,j({panX:0,panY:0,zoom:1,immediate:!0}),pe(),X(),G(),O(),H(),n.classList.remove("big-crunch-active","canvas-sprouted"),n.classList.add("intro-active"),o&&(o.classList.remove("genesis-dismissed","genesis-steady","genesis-warping"),o.removeAttribute("aria-hidden"),o.setAttribute("data-genesis-phase","animating")),l&&l.classList.remove("show-content","steady-content"),re()){me();return}i&&(i.style.animation="none",i.offsetWidth),e.sparkTimerId=setTimeout(()=>{i&&(i.style.animation="sparkAnim 2.0s cubic-bezier(0.7, 0, 0.3, 1) forwards")},Xt),e.contentTimerId=setTimeout(()=>{l&&l.classList.add("show-content")},Gt),e.steadyTimerId=setTimeout(()=>{me(!1)},Kt)},Ye=()=>{if(k(),e.collapseStage=3,e.selectedWorldId=null,e.activeWormholeId=null,pe(),X(),G(),O(),H(),be(55),n.classList.add("big-crunch-active"),re()){De();return}e.bigCrunchTimerId=setTimeout(()=>{De()},520)};o?.addEventListener("pointermove",t=>{if(!h||re())return;let s=(t.clientX/(window.innerWidth||1)-.5)*14,u=(t.clientY/(window.innerHeight||1)-.5)*14;we({lensingX:`${s.toFixed(1)}px`,lensingY:`${u.toFixed(1)}px`})}),o?.addEventListener("click",t=>{t.target?.closest("#init-btn")||o.classList.contains("genesis-steady")||me()}),o?.addEventListener("wheel",t=>{if(!n.classList.contains("intro-active"))return;if(!o.classList.contains("genesis-steady")){me();return}let s=Math.abs(t.deltaY);if(s<4)return;e.wheelDiveProgress=Math.min(1,e.wheelDiveProgress+Math.max(.28,s/130));let u=1-e.wheelDiveProgress*.65;if(we({diveScale:u.toFixed(2)}),e.wheelDecayTimerId!==null&&clearTimeout(e.wheelDecayTimerId),e.wheelDiveProgress>=1){Z();return}e.wheelDecayTimerId=setTimeout(()=>{e.wheelDiveProgress=0,we({diveScale:"1"})},900)},{passive:!0}),d?.addEventListener("pointerdown",()=>{o?.classList.contains("genesis-steady")&&(d.classList.add("charging"),be(196),e.portalHoldTimerId!==null&&clearTimeout(e.portalHoldTimerId),e.portalHoldTimerId=setTimeout(()=>{Z()},460))});let ke=()=>{d?.classList.remove("charging"),e.portalHoldTimerId!==null&&(clearTimeout(e.portalHoldTimerId),e.portalHoldTimerId=null)};d?.addEventListener("pointerup",ke),d?.addEventListener("pointerleave",ke),d?.addEventListener("pointercancel",ke),d?.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Z()}),c?.addEventListener("click",()=>{n.classList.contains("intro-active")&&o?.classList.contains("genesis-steady")&&Z()}),window.addEventListener("keydown",t=>{if(!n.classList.contains("intro-active")){t.key==="Escape"&&(e.selectedWorldId!==null||e.activeWormholeId!==null)&&(t.preventDefault(),e.selectedWorldId=null,e.activeWormholeId=null,J(),O(),H(),A()&&j({panX:0,panY:0,zoom:1}));return}(t.key==="Escape"||t.key===" "||t.code==="Space"||t.key==="Enter")&&(t.preventDefault(),o&&!o.classList.contains("genesis-steady")?me():Z())}),h?.addEventListener("click",t=>{if(n.classList.contains("intro-active")){o?.classList.contains("genesis-steady")&&Z();return}t.stopPropagation(),C(),e.collapseResetTimerId!==null&&(clearTimeout(e.collapseResetTimerId),e.collapseResetTimerId=null);let s=e.collapseStage+1;if(s>=Vt){Ye();return}e.collapseStage=s,pe(),X(),G(),be(s===1?110:146.8),e.collapseResetTimerId=setTimeout(()=>{e.collapseStage=0,pe(),X(),G()},5e3)}),h?.addEventListener("pointerdown",()=>{n.classList.contains("intro-active")||(e.collapseHoldTimerId!==null&&clearTimeout(e.collapseHoldTimerId),h.classList.add("holding-singularity"),e.collapseHoldTimerId=setTimeout(()=>{h.classList.remove("holding-singularity"),Ye()},1050))});let Ne=()=>{h?.classList.remove("holding-singularity"),e.collapseHoldTimerId!==null&&(clearTimeout(e.collapseHoldTimerId),e.collapseHoldTimerId=null)};h?.addEventListener("pointerup",Ne),h?.addEventListener("pointerleave",Ne),h?.addEventListener("pointercancel",Ne);let J=()=>{let t=e.selectedWorldId?a.get(e.selectedWorldId):void 0,s=new Set(t?.connectedWorldIds??[]);document.querySelectorAll("#planet-nodes-layer [data-world-id]").forEach(u=>{let m=u.getAttribute("data-world-id"),v=m===e.selectedWorldId,b=e.selectedWorldId?v?"self":s.has(m)?"neighbor":"unconnected":"neutral";u.classList.toggle("selected",v),u.classList.remove("ego-neutral","ego-self","ego-neighbor","ego-unconnected"),u.classList.add(`ego-${b}`),u.setAttribute("data-ego-relation",b),u.setAttribute("aria-pressed",v?"true":"false")}),document.querySelectorAll("#wormhole-svg-layer .wormhole-thread-group").forEach(u=>{let m=u.getAttribute("data-wormhole-id"),v=u.getAttribute("data-from-world"),b=u.getAttribute("data-to-world"),y=m===e.activeWormholeId,g=!e.selectedWorldId||v===e.selectedWorldId||b===e.selectedWorldId;u.classList.toggle("active",y),u.classList.toggle("ego-active",g),u.classList.toggle("ego-dimmed",!g&&!y),u.setAttribute("data-ego-connected",g?"true":"false")}),document.querySelectorAll("#wormhole-svg-layer .genesis-lineage-trunk").forEach(u=>{let m=u.getAttribute("data-trunk-world"),v=e.selectedWorldId===m;u.classList.toggle("trunk-active",v)})},Ue=t=>{if(C(),e.selectedWorldId=t,e.activeWormholeId=null,J(),O(),H(),A()&&r){let s=ie(t),u=r.getBoundingClientRect();if(s&&u.width&&u.height){let m=ce(s),v=u.width*.5,b=u.height*.5,y=(m.xPercent-50)/100*u.width,g=(m.yPercent-50)/100*u.height,F=u.height*.22-b-g*e.canvas.zoom,L=-(y*e.canvas.zoom*.42);j({panX:Math.round(L),panY:Math.round(F)})}}},X=()=>{let t=document.getElementById("planet-nodes-layer");if(!t)return;let s=e.selectedWorldId?a.get(e.selectedWorldId):void 0,u=new Set(s?.connectedWorldIds??[]);t.innerHTML=ne.map(m=>{let v=m.id===e.selectedWorldId,b=ce(m),y=a.get(m.id)??{role:"isolated",degree:0},g=e.selectedWorldId?v?"self":u.has(m.id)?"neighbor":"unconnected":"neutral",W=m.isOnline?"LIVE":m.status==="proto_star"?"PROTO":"VOTE SOON";return`
        <button
          type="button"
          class="planet-node ${v?"selected":""} ${m.isOnline?"node-online":"node-upcoming"} role-${y.role} ego-${g}"
          data-testid="planet-node-${m.id}"
          data-world-id="${m.id}"
          data-status="${m.status}"
          data-online="${m.isOnline?"true":"false"}"
          data-topology-role="${y.role}"
          data-topology-degree="${y.degree}"
          data-ego-relation="${g}"
          style="left: ${b.xPercent}%; top: ${b.yPercent}%; --node-accent: ${m.orbitPosition.accentColor}; --node-glow: ${m.orbitPosition.glowColor};"
          aria-pressed="${v?"true":"false"}"
        >
          <span class="planet-orb">
            <span class="planet-orb-ring" aria-hidden="true"></span>
            <span class="planet-core-dot" aria-hidden="true"></span>
            <span class="planet-emoji" aria-hidden="true">${m.curiosityEmoji}</span>
          </span>
          <span class="planet-meta">
            <span class="planet-status-dot" aria-hidden="true"></span>
            <strong class="planet-name">${m.name}</strong>
            <span class="planet-tier-tag">${W}</span>
          </span>
        </button>
      `}).join(""),t.querySelectorAll("[data-world-id]").forEach(m=>{m.addEventListener("click",v=>{v.stopPropagation();let b=m.getAttribute("data-world-id");b&&Ue(b)})})},G=()=>{let t=document.getElementById("wormhole-svg-layer");if(!t)return;let s=r?.getBoundingClientRect(),u=Math.max(320,Math.round(s?.width||(typeof window<"u"?window.innerWidth:1440)||1440)),m=Math.max(480,Math.round(s?.height||(typeof window<"u"?window.innerHeight:900)||900));t.setAttribute("viewBox",`0 0 ${u} ${m}`),t.setAttribute("preserveAspectRatio","xMidYMid meet");let v=ve(),b=+(v.xPercent/100*u).toFixed(1),y=+(v.yPercent/100*m).toFixed(1),g=A(),W=Math.round((g?52:78)+e.collapseStage*22),F=`
      <defs>
        <radialGradient id="singularityWellGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.34" />
          <stop offset="45%" stop-color="#f59e0b" stop-opacity="0.09" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="wormholeBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fde047" />
          <stop offset="50%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#c084fc" />
        </linearGradient>
      </defs>
      <circle cx="${b}" cy="${y}" r="${W}" fill="url(#singularityWellGrad)" pointer-events="none" />
    `,L=ne.map(S=>{let P=a.get(S.id);if(!P||P.role==="isolated")return"";let T=ce(S),Q=+(T.xPercent/100*u).toFixed(1),Y=+(T.yPercent/100*m).toFixed(1),U=Q-b,D=Y-y,N=+(b+U*(g?.14:.45)).toFixed(1),ee=+(y+D*(g?.52:.12)).toFixed(1),te=+(b+U*(g?.88:.72)).toFixed(1),Ce=+(y+D*(g?.56:.88)).toFixed(1),Te=e.selectedWorldId===S.id;return`
        <path
          d="M ${b} ${y} C ${N} ${ee}, ${te} ${Ce}, ${Q} ${Y}"
          pathLength="100"
          class="genesis-lineage-trunk ${Te?"trunk-active":""}"
          data-trunk-world="${S.id}"
          fill="none"
        />
      `}).join(""),$=[F,L];Pe.forEach((S,P)=>{let T=ie(S.fromWorldId),Q=ie(S.toWorldId);if(!T||!Q)return;let Y=ce(T),U=ce(Q),D=+(Y.xPercent/100*u).toFixed(1),N=+(Y.yPercent/100*m).toFixed(1),ee=+(U.xPercent/100*u).toFixed(1),te=+(U.yPercent/100*m).toFixed(1),Ce=(D+ee)*.5,Te=(N+te)*.5,qe=ee-D,je=te-N,he=Math.max(1,Math.hypot(qe,je)),q=-je/he,z=qe/he,Xe=Ce-b,Ge=Te-y,Ke=Math.hypot(Xe,Ge),Ve=q*Xe+z*Ge;Math.abs(Ve)>6?Ve<0&&(q=-q,z=-z):P%2===1&&(q=-q,z=-z),g&&S.id==="wormhole-dino-tea"&&z>0&&(q=-q,z=-z);let Ze=g?he*.14:Ke<110?Math.max(he*.22,165-Ke):he*.09,Je=Ce+q*Ze,Qe=Te+z*Ze,et=e.collapseStage===0?0:e.collapseStage===1?.38:.78,tt=+(Je+(b-Je)*et).toFixed(1),ot=+(Qe+(y-Qe)*et).toFixed(1),_e=e.activeWormholeId===S.id,Oe=!e.selectedWorldId||S.fromWorldId===e.selectedWorldId||S.toWorldId===e.selectedWorldId,Ie=`M ${D} ${N} Q ${tt} ${ot} ${ee} ${te}`,at=+(.25*D+.5*tt+.25*ee).toFixed(1),nt=+(.25*N+.5*ot+.25*te).toFixed(1);$.push(`
        <g
          class="wormhole-thread-group ${_e?"active":""} ${Oe?"ego-active":"ego-dimmed"}"
          data-wormhole-id="${S.id}"
          data-from-world="${S.fromWorldId}"
          data-to-world="${S.toWorldId}"
          data-ego-connected="${Oe?"true":"false"}"
        >
          <path
            d="${Ie}"
            class="wormhole-bezier-glow"
            fill="none"
          />
          <path
            d="${Ie}"
            pathLength="100"
            class="wormhole-bezier-pulse ${_e||Oe?"active":""}"
            fill="none"
          />
          <path
            d="${Ie}"
            class="wormhole-bezier-line ${_e?"active":""}"
            data-testid="wormhole-line-${S.id}"
            data-wormhole-id="${S.id}"
            fill="none"
            tabindex="0"
            role="button"
            aria-label="${S.title}"
          />
          <path
            d="${Ie}"
            class="wormhole-bezier-hit"
            data-wormhole-id="${S.id}"
            fill="none"
            aria-hidden="true"
          />
          <circle
            cx="${at}"
            cy="${nt}"
            r="6.5"
            class="wormhole-midpoint-halo"
            aria-hidden="true"
          />
          <circle
            cx="${at}"
            cy="${nt}"
            r="3"
            class="wormhole-midpoint-node"
            data-wormhole-id="${S.id}"
            aria-hidden="true"
          />
        </g>
      `)}),t.innerHTML=$.join("");let I=S=>{S&&(C(),e.activeWormholeId=S,e.selectedWorldId=null,J(),H(),O())};t.querySelectorAll("[data-wormhole-id]").forEach(S=>{S.addEventListener("click",P=>{P.stopPropagation(),I(S.getAttribute("data-wormhole-id"))}),S.getAttribute("role")==="button"&&(S.addEventListener("keydown",P=>{let T=P;T.key==="Enter"?(T.preventDefault(),I(S.getAttribute("data-wormhole-id"))):T.key===" "&&T.preventDefault()}),S.addEventListener("keyup",P=>{let T=P;T.key===" "&&(T.preventDefault(),I(S.getAttribute("data-wormhole-id")))}))})},O=()=>{let t=document.getElementById("bridge-discovery-card");if(!t)return;if(!e.activeWormholeId){t.hidden=!0,t.innerHTML="";return}let s=ut(e.activeWormholeId);if(!s){t.hidden=!0;return}t.hidden=!1,t.innerHTML=`
      <div class="bridge-card-header">
        <span class="bridge-card-badge">${s.badge}</span>
        <button
          type="button"
          class="bridge-card-close"
          data-testid="bridge-card-close"
          aria-label="Close Bridge Discovery Card"
        >
          \u2715
        </button>
      </div>
      <h3 class="bridge-card-title" data-testid="bridge-card-title">${s.title}</h3>
      <p class="bridge-card-story" data-testid="bridge-card-story">${s.evolutionaryTakeaway}</p>
      <div class="bridge-card-exits" data-testid="bridge-card-exits">
        ${s.exits.map(u=>{if(ie(u.targetSite)?.isOnline)return`
          <a
            href="${u.url}"
            class="wormhole-exit-btn"
            data-testid="wormhole-exit-link"
            data-target-site="${u.targetSite}"
            ${u.item?`data-wormhole-item="${u.item}"`:""}
          >
            ${u.label}
          </a>
        `;let v=u.label.replace(/\s*→\s*$/,"");return`
          <span
            class="wormhole-exit-btn exit-upcoming"
            data-testid="wormhole-exit-link"
            data-target-site="${u.targetSite}"
            ${u.item?`data-wormhole-item="${u.item}"`:""}
            aria-disabled="true"
          >
            \u23F3 ${v} \xB7 Coming Soon
          </span>
        `}).join("")}
      </div>
    `,t.querySelector('[data-testid="bridge-card-close"]')?.addEventListener("click",u=>{u.stopPropagation(),e.activeWormholeId=null,J(),O()})},H=()=>{let t=document.getElementById("world-preview-dock");if(!t)return;if(!e.selectedWorldId){t.hidden=!0,t.innerHTML="";return}let s=ie(e.selectedWorldId);if(!s){t.hidden=!0,t.innerHTML="";return}t.hidden=!1;let u=dt(s.launchedAt),m='<span class="dock-status-pill status-pantheon">\u{1F7E2} Live</span>';!s.isOnline&&s.status==="proto_star"?m=`<span class="dock-status-pill status-proto-star">\u23F3 ${u.daysRemaining}d</span>`:s.isOnline||(m='<span class="dock-status-pill status-upcoming">\u2726 Vote Candidate</span>');let v=s.displayLocaleBadges.map(g=>`
        <span
          class="locale-badge ${g.isDefault?"default-locale":""} ${g.isRtl?"rtl-locale":""}"
          data-testid="locale-badge-${g.code}"
          data-locale-code="${g.code}"
          data-default-locale="${g.isDefault?"true":"false"}"
        >
          ${g.label}
        </span>
      `).join(""),b=s.isOnline?`
            <a
              href="${s.launchUrl}"
              class="launch-world-btn btn-live"
              data-testid="launch-world-btn"
              data-launch-world="${s.id}"
            >
              Enter ${s.name} (${s.domain}) \u2192
            </a>
        `:`
            <button
              type="button"
              class="launch-world-btn btn-upcoming"
              data-testid="launch-world-btn"
              data-launch-world="${s.id}"
              aria-disabled="true"
            >
              \u2726 Next World Vote Candidate \xB7 ${s.domain} (Play Preview Above)
            </button>
        `;t.innerHTML=`
      <div class="dock-card" data-active-world="${s.id}" style="--dock-accent: ${s.orbitPosition.accentColor}">
        <div class="dock-top-bar">
          <div>
            <div class="dock-domain-tag" data-testid="dock-domain-tag">${s.curiosityEmoji} ${s.domain}</div>
            <h2 class="dock-world-title" data-testid="dock-world-title">${s.name}</h2>
          </div>
          <div class="dock-top-controls">
            ${m}
            <button
              type="button"
              class="holo-pod-toggle-btn"
              data-testid="holo-pod-toggle-btn"
              aria-label="Close Summary Card"
            >\u2715</button>
          </div>
        </div>

        <div class="dock-collapsible-body">
          <p class="dock-hook-headline">${s.kidHookHeadline}</p>

          <div
            id="world-micro-toy-slot"
            class="world-micro-toy-slot"
            data-testid="world-micro-toy-container"
          ></div>

          <div class="dock-locales-section">
            <div class="locale-badges-wrap" data-testid="preview-locale-badges">
              ${v}
            </div>
          </div>

          <div class="dock-cta-row">
            ${b}
          </div>
        </div>
      </div>
    `,t.querySelector('[data-testid="holo-pod-toggle-btn"]')?.addEventListener("click",g=>{g.stopPropagation(),e.selectedWorldId=null,J(),H(),A()&&j({panX:0,panY:0,zoom:1})}),t.querySelector('[data-testid="launch-world-btn"][aria-disabled="true"]')?.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation()});let y=t.querySelector("#world-micro-toy-slot");y&&wt(y,s.microToyType)};window.addEventListener("resize",()=>{X(),G(),Me()},{passive:!0}),V(),X(),G(),O(),H(),De()}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>Ct()):Ct());export{Vt as BLACK_HOLE_COLLAPSE_THRESHOLD,Gt as CONTENT_REVEAL_DELAY_MS,Kt as GENESIS_STEADY_DELAY_MS,jt as INTRO_SEEN_SESSION_KEY,Xt as SPARK_START_DELAY_MS,Ct as initConstellationApp};
