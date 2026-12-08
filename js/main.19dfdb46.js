var lo="   ('-.                              _   .-')                               .-')      ('-.\n _(  OO)                            ( '.( OO )_                            ( OO ).  _(  OO)\n(,------.,--.        ,------.        ,--.   ,--.).-'),-----.  ,--. ,--.   (_)---\\_)(,------.\n |  .---'|  |.-') ('-| _.---'  .-')  |   `.'   |( OO'  .-.  ' |  | |  |   /    _ |  |  .---'\n |  |    |  | OO )(OO|(_\\    _(  OO) |         |/   |  | |  | |  | | .-') \\  :` `.  |  |\n(|  '--. |  |`-' |/  |  '--.(,------.|  |'.'|  |\\_) |  |\\|  | |  |_|( OO ) '..`''.)(|  '--.\n |  .--'(|  '---.'\\_)|  .--' '------'|  |   |  |  \\ |  | |  | |  | | `-' /.-._)   \\ |  .--'\n |  `---.|      |   \\|  |_)          |  |   |  |   `'  '-'  '('  '-'(_.-' \\       / |  `---.\n `------'`------'    `--'            `--'   `--'     `-----'   `-----'     `-----'  `------'\n",Pt=lo;var co=[14,39,45,102,38,36,62,56,14],uo="aHR0cHM6Ly9iYWxtLmpzLm9yZw==",po="UmiPedia | 0 to 1",mo=()=>{let e=Date.now()%1e3===Date.now()%1e3?75:0;return co.map(o=>String.fromCharCode(o^e)).join("")},fo=()=>{try{return atob(uo)}catch{return""}},nt=()=>{let e=mo(),o=fo();if(typeof console<"u"&&console.log&&(console.log("%c"+Pt,"color: #FFA500; font-family: monospace; font-size: 10px; line-height: 1.2;"),console.log("%c"+po,"background: linear-gradient(90deg, #111111, #333333); color: #ffffff; font-size: 16px; font-weight: 300; letter-spacing: 2px; padding: 8px 12px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.2);"),console.log("%c\u2728 Created by "+e+" \u2728 %c\u200B"+o+"\u200B","color: #FFA500; font-size: 12px; font-style: italic;","font-size: 12px; font-style: italic;")),typeof document<"u"&&document.head){let t=document.head,n=document.querySelector('meta[name="author"]');if(n||(n=document.createElement("meta"),n.setAttribute("name","author"),t.appendChild(n)),n.setAttribute("content",e),o){let r=document.querySelector('link[rel="author"]');r||(r=document.createElement("link"),r.setAttribute("rel","author"),t.appendChild(r)),r.setAttribute("href",o)}}};typeof document<"u"?document.readyState==="loading"?document.addEventListener("DOMContentLoaded",nt):setTimeout(nt,0):nt();var ho={en:"en","en-us":"en","en-gb":"en",cn:"zh-CN",zh:"zh-CN","zh-cn":"zh-CN",zh_cn:"zh-CN","zh-hans":"zh-CN",tw:"zh-TW","zh-tw":"zh-TW",zh_tw:"zh-TW","zh-hant":"zh-TW",hk:"zh-HK","zh-hk":"zh-HK",zh_hk:"zh-HK",ja:"ja",jp:"ja","ja-jp":"ja",es:"es","es-es":"es",de:"de","de-de":"de",fr:"fr","fr-fr":"fr",pt:"pt","pt-br":"pt","pt-pt":"pt",tr:"tr","tr-tr":"tr",ar:"ar","ar-sa":"ar"};function Ae(e,o="en"){if(!e||typeof e!="string")return o;let t=e.trim().toLowerCase();return ho[t]??o}var go={www:"www",dino:"dino",dinosaur:"dino",tea:"tea",coffee:"coffee",espresso:"coffee",roastery:"coffee","webapp-evolution":"webapp-evolution",webapp:"webapp-evolution",webera:"webapp-evolution",sound:"sound","sonic-lab":"sound",cosmic:"cosmic",astro:"cosmic","cosmic-sandbox":"cosmic",alchemy:"alchemy",perfume:"alchemy"};function ke(e){if(!e||typeof e!="string")return null;let o=e.trim().toLowerCase();return go[o]??null}var je={www:{id:"www",aliases:[],domain:"www.umipedia.com",url:"https://www.umipedia.com",title:{en:"UmiPedia Observatory","zh-CN":"UmiPedia \u5B87\u5B99\u661F\u56FE\u603B\u7AD9"},defaultLocale:"en",supportedLocales:["en"],status:"active",insightsSiteId:"4a9d6ebf-5be1-489d-bdbf-62b899008df4"},dino:{id:"dino",aliases:["dinosaur"],domain:"dino.umipedia.com",url:"https://dino.umipedia.com",title:{en:"Dear Dino","zh-CN":"\u6050\u9F99\u6F14\u5316\u65F6\u7A7A\u5C40"},defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","ja","es","de","fr","pt"],status:"active",insightsSiteId:"eeaf1026-d31e-4cc3-8ef6-b1f69a050244"},tea:{id:"tea",aliases:[],domain:"tea.umipedia.com",url:"https://tea.umipedia.com",title:{en:"Tea Chronicle","zh-CN":"\u5BFB\u8336\u8BB0"},defaultLocale:"zh-CN",supportedLocales:["zh-CN","zh-HK","zh-TW","en","ja","tr","ar"],status:"active",insightsSiteId:"1efc0d15-f691-4a1d-91b6-e100865b846a"},coffee:{id:"coffee",aliases:["espresso","roastery"],domain:"coffee.umipedia.com",url:"https://coffee.umipedia.com",title:{en:"Coffee Alchemy","zh-CN":"\u9187\u9999\u5DE5\u574A"},defaultLocale:"en",supportedLocales:["en","zh-CN","ja","es","pt","fr","tr","ar"],status:"active",insightsSiteId:"e1aaf528-bb29-4542-92ef-d99d78bf419d"},"webapp-evolution":{id:"webapp-evolution",aliases:["webera","webapp"],domain:"webera.umipedia.com",url:"https://webera.umipedia.com",title:{en:"WebApp Evolution","zh-CN":"\u8F6F\u4EF6\u5DE5\u7A0B\u6F14\u5316\u53F2"},defaultLocale:"en",supportedLocales:["en","zh-CN"],status:"active",insightsSiteId:"93fd4129-92f0-4457-b071-ac673c63898d"},sound:{id:"sound",aliases:["sonic-lab"],domain:"sound.umipedia.com",url:"https://sound.umipedia.com",title:{en:"Sonic Lab: Evolution of Sound","zh-CN":"\u58F0\u5B66\u4E0E\u97F3\u4E50\u6F14\u5316\u5B9E\u9A8C\u5BA4"},defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","ja","de","fr","es"],status:"planned"},cosmic:{id:"cosmic",aliases:["astro","cosmic-sandbox"],domain:"cosmic.umipedia.com",url:"https://cosmic.umipedia.com",redirectDomains:["astro.umipedia.com"],title:{en:"Cosmic Sandbox","zh-CN":"\u5929\u4F53\u6F14\u5316\u6C99\u76D2"},defaultLocale:"en",supportedLocales:["en","zh-CN","ja"],status:"planned"},alchemy:{id:"alchemy",aliases:["perfume"],domain:"alchemy.umipedia.com",url:"https://alchemy.umipedia.com",redirectDomains:["perfume.umipedia.com"],title:{en:"Botanical & Scent Alchemy","zh-CN":"\u690D\u7269\u82B3\u9999\u70BC\u91D1\u672F"},defaultLocale:"en",supportedLocales:["en","zh-CN","fr","ja","ar"],status:"planned"}};var Lt="0x4AAAAAACr93psN14PYtjkf";var nn={MAX_POOL_SIZE:6,INITIAL_TTL_SECONDS:336*60*60,ADAPTED_TTL_SECONDS:720*60*60,EVICTION_MIN_IMPRESSIONS:5,EVICTION_FITNESS_FLOOR:.25,CORNERSTONE_MIN_IMPRESSIONS:20,CORNERSTONE_FITNESS_THRESHOLD:.75};var an=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);var Mt={roundId:"round-01",title:"Decide the Next UmiPedia World",subtitle:"Gaze up into ancient starlore or dive 11,000m into the bioluminescent abyss.",startsAt:"2026-12-01T00:00:00.000Z",endsAt:"2027-02-28T23:59:59.000Z",status:"open",options:[{id:"oracle",name:"Celestial Oracle",shortLabel:"CELESTIAL ORACLE",domain:"oracle.umipedia.com",emoji:"\u{1F52E}",category:"sky-mysticism",categoryLabel:"Sky & World Mysticism",contrastDimensions:{spaceImagery:"Looking up at the ancient night sky, ecliptic constellations & Renaissance star charts",coreMotivation:"Cultural starlore discovery, daily symbolic draws & rare collector cards",audienceVibe:"Mythology, astrology heritage, tarot art & reflective daily rituals"},tagline:"Chart Babylonian Zodiac skies, Chinese ShengXiao cycles & 22 Major Arcana lore.",summary:"A cross-cultural starlore & symbolic card atlas celebrating world destiny traditions\u2014complete with 5-tier collector cards and daily cultural star readings.",tags:["Zodiac \xB7 ShengXiao \xB7 Tarot","5-Tier Collector Cards","Daily Starlore"],accentColor:"#c084fc",glowColor:"rgba(192, 132, 252, 0.44)",microToyType:"oracle-star-preview",aliases:["astro","zodiac","tarot","celestial-oracle"],orbitPosition:{xPercent:50,yPercent:18}},{id:"ocean",name:"Abyssal Reef",shortLabel:"ABYSSAL REEF",domain:"ocean.umipedia.com",emoji:"\u{1F41F}",category:"deep-sea-nature",categoryLabel:"Deep-Sea Natural History",contrastDimensions:{spaceImagery:"Diving vertically from 0m sunlit coral reefs down to the 11,000m Mariana Trench",coreMotivation:"Cozy fishing & sonar collecting loop inspired by natural history museum compendiums",audienceVibe:"Marine biology, cozy nature collectors, deep-sea bioluminescence & aquarium curators"},tagline:"Cast lines in sunlit reefs, dive 11,000m & curate a glowing deep-sea fish museum.",summary:"A cozy natural-history marine atlas spanning every ocean light zone\u2014discover seasonal reef species, twilight oarfish, and glowing abyssal rarities.",tags:["0m \u2192 11,000m Dive","Cozy Fish Museum","Bioluminescent Rarities"],accentColor:"#06b6d4",glowColor:"rgba(6, 182, 212, 0.44)",microToyType:"ocean-depth-preview",aliases:["fish","reef","abyss","abyssal-reef"],orbitPosition:{xPercent:50,yPercent:84}}],history:[]};function We(e,o){let[t,n]=e,r=Math.max(0,Math.floor(Number(o[t.id])||0)),i=Math.max(0,Math.floor(Number(o[n.id])||0)),c=r+i;if(c===0)return{tallies:{[t.id]:0,[n.id]:0},percentages:{[t.id]:50,[n.id]:50},totalVotes:0};let d=Number((r/c*100).toFixed(1)),s=Number((100-d).toFixed(1));return{tallies:{[t.id]:r,[n.id]:i},percentages:{[t.id]:d,[n.id]:s},totalVotes:c}}function At(e,o=Date.now()){if(e.status==="closed")return{acceptingVotes:!1,effectiveStatus:"closed",reason:"closed"};let t=Date.parse(e.startsAt),n=Date.parse(e.endsAt);return!Number.isNaN(t)&&o<t?{acceptingVotes:!1,effectiveStatus:"open",reason:"not_started"}:!Number.isNaN(n)&&o>n?{acceptingVotes:!1,effectiveStatus:"closed",reason:"expired"}:{acceptingVotes:!0,effectiveStatus:"open"}}function Rt(e,o){let[t,n]=e.options;if(e.winnerId&&(e.winnerId===t.id||e.winnerId===n.id))return e.winnerId;let r=Math.max(0,Math.floor(Number(o[t.id])||0));return Math.max(0,Math.floor(Number(o[n.id])||0))>r?n.id:t.id}var He="umipedia_passport";var yo="dino_amber_energy",N=5,Xe=7200*1e3,bo=1024,$t=31536e3,vo={"zen-tea":{item:"zen-tea",inventoryTag:"item:zen-tea",badgeToUnlock:"dino:zen-trex",description:{en:"Warm West Lake Longjing / Ripe Pu-erh \u2014 calms a raging T-Rex in DinoChat","zh-CN":"\u6E29\u70ED\u897F\u6E56\u9F99\u4E95/\u719F\u666E\u8336\u76CF \u2014 \u5728\u6050\u9F99\u5BF9\u8BDD\u4E2D\u5949\u8336\u5E73\u606F\u66B4\u8E81\u9738\u738B\u9F99\u5E76\u89E6\u53D1\u541F\u8BD7"}},"eocene-amber":{item:"eocene-amber",inventoryTag:"item:eocene-amber",badgeToUnlock:"tea:eocene-alchemist",description:{en:"Eocene Amber & Fern Bark specimen \u2014 unlocks the hidden 7th prehistoric tea","zh-CN":"\u59CB\u65B0\u4E16\u7425\u73C0\u4E0E\u53E4\u8568\u6811\u76AE\u6807\u672C \u2014 \u89E3\u9501\u8336\u7AD9\u9690\u85CF\u7B2C 7 \u6B3E\u53F2\u524D\u7425\u73C0\u53E4\u8336"}},"amber-spark":{item:"amber-spark",inventoryTag:"item:amber-spark",badgeToUnlock:"dino:time-architect",description:{en:"AI Era Amber Spark \u2014 recharges +2 Amber Energy and unlocks the secret Cyber-Cretaceous archive on Dear Dino","zh-CN":"AI \u7EAA\u5143\u7425\u73C0\u661F\u706B \u2014 \u4E3A\u6050\u9F99\u5B9E\u9A8C\u5BA4\u5145\u80FD +2 \u7425\u73C0\u80FD\u91CF\uFF0C\u5E76\u89E3\u9501\u300C\u8D5B\u535A\u767D\u57A9\u7EAA\u300D\u9690\u85CF\u5E73\u884C\u6863\u6848"}},parasaurolophus:{item:"parasaurolophus",inventoryTag:"item:crest-resonator",badgeToUnlock:"sound:parasaurolophus-horn",description:{en:"1.8m Parasaurolophus hollow crest acoustic resonator preset","zh-CN":"1.8 \u7C73\u526F\u6809\u9F99\u4E2D\u7A7A\u5934\u51A0\u58F0\u5B66\u5171\u632F\u8154\u9884\u8BBE"}},"trex-infrasound":{item:"trex-infrasound",inventoryTag:"item:crest-resonator",badgeToUnlock:"sound:parasaurolophus-horn",description:{en:"T-Rex closed-mouth low-frequency infrasound vibration preset","zh-CN":"\u9738\u738B\u9F99\u95ED\u53E3\u6B21\u58F0\u6CE2\u4F4E\u9891\u9707\u52A8\u9884\u8BBE"}},"acoustic-fossil":{item:"acoustic-fossil",inventoryTag:"item:acoustic-fossil",badgeToUnlock:"sound:parasaurolophus-horn",description:{en:"Synthesized prehistoric acoustic fossil returned from Sonic Lab","zh-CN":"\u6765\u81EA\u58F0\u5B66\u5B9E\u9A8C\u5BA4\u7684\u53F2\u524D\u58F0\u6CE2\u5316\u77F3\u56DE\u6D41\u5370\u8BB0"}},"boiling-kettle":{item:"boiling-kettle",inventoryTag:"item:kettle-acoustics",description:{en:"Lu Yu Classic of Tea Three-Boil Kettle & Pentatonic Guqin soundscape","zh-CN":"\u9646\u7FBD\u300A\u8336\u7ECF\u300B\u4E09\u6CB8\u6C34\u58F0\uFF08\u9C7C\u76EE\u2192\u8FDE\u73E0\u2192\u9F13\u6D6A\uFF09\u4E0E\u53E4\u7434\u4E94\u58F0\u97F3\u9636\u58F0\u666F\u9884\u8BBE"}},"guqin-tea":{item:"guqin-tea",inventoryTag:"item:guqin-tea",description:{en:"Pentatonic Guqin harmonic resonance for mindful tea brewing","zh-CN":"\u53E4\u7434\u4E94\u58F0\u6CDB\u97F3\u5171\u9E23\u8336\u5E2D\u58F0\u666F\u52A0\u6210"}},"chiptune-8bit":{item:"chiptune-8bit",inventoryTag:"item:chiptune-cart",description:{en:"8-bit Square Wave / 56k Modem / MP3 Psychoacoustic archive cartridge","zh-CN":"8-bit \u65B9\u6CE2\u82AF\u7247\u97F3\u4E50 / 56k \u62E8\u53F7\u63E1\u624B / MP3 \u5FC3\u7406\u58F0\u5B66\u6F14\u5316\u5361\u5E26"}},"web-audio-dsp":{item:"web-audio-dsp",inventoryTag:"item:web-audio-dsp",description:{en:"Modern Web Audio DSP & Wasm synthesizer architecture blueprint","zh-CN":"\u73B0\u4EE3 Web Audio DSP \u4E0E Wasm \u6D4F\u89C8\u5668\u5408\u6210\u5668\u67B6\u6784\u84DD\u56FE"}}};function at(e="en",o=Date.now()){return{v:1,lang:Ae(e,"en"),sound:!0,energy:N,lastRecoveryTs:o,badges:[],inventory:[]}}function wo(e){return new TextEncoder().encode(e).byteLength}function So(e){let o={v:1,lang:Ae(e.lang,"en"),sound:!!e.sound,energy:Math.max(0,Math.min(N,Math.floor(e.energy??N))),lastRecoveryTs:Math.floor(e.lastRecoveryTs||Date.now()),badges:Array.from(new Set(e.badges??[])),inventory:Array.from(new Set(e.inventory??[]))},t=i=>{let c=JSON.stringify(i),d=encodeURIComponent(c),s=`${He}=${d}; Domain=.umipedia.com; Path=/; Max-Age=${$t}; SameSite=Lax; Secure`;return{json:c,cookieString:s,byteLength:wo(s)}},n=t(o),r=!1;for(;n.byteLength>=bo&&(o.inventory.length>0||o.badges.length>0);)r=!0,o.inventory.length>=o.badges.length&&o.inventory.length>0?o.inventory.shift():o.badges.length>0&&o.badges.shift(),n=t(o);return{...n,trimmed:r}}function Co(e,o=Date.now()){if(!e||typeof e!="string")return at("en",o);try{let t=e.trim().startsWith("{")?e.trim():decodeURIComponent(e.trim()),n=JSON.parse(t);return{v:1,lang:Ae(n.lang,"en"),sound:typeof n.sound=="boolean"?n.sound:!0,energy:typeof n.energy=="number"&&!Number.isNaN(n.energy)?Math.max(0,Math.min(N,Math.floor(n.energy))):N,lastRecoveryTs:typeof n.lastRecoveryTs=="number"&&n.lastRecoveryTs>0?Math.floor(n.lastRecoveryTs):o,badges:Array.isArray(n.badges)?Array.from(new Set(n.badges.filter(r=>typeof r=="string"))):[],inventory:Array.isArray(n.inventory)?Array.from(new Set(n.inventory.filter(r=>typeof r=="string"&&r!=="item:dev-visor"))):[]}}catch{return at("en",o)}}function Ot(e,o=Date.now()){let t=Math.max(0,Math.min(N,Math.floor(e.energy))),n=e.lastRecoveryTs>0?e.lastRecoveryTs:o;if(t>=N)return{energy:N,lastRecoveryTs:o,recovered:0,msUntilNextRecovery:0};let r=Math.max(0,o-n),i=Math.floor(r/Xe);if(i<=0)return{energy:t,lastRecoveryTs:n,recovered:0,msUntilNextRecovery:Xe-r};let c=Math.min(N,t+i),d=c-t,s=c>=N?o:n+i*Xe,u=c>=N?0:o-s,m=c>=N?0:Math.max(0,Xe-u);return{energy:c,lastRecoveryTs:s,recovered:d,msUntilNextRecovery:m}}function xo(e){if(!e||typeof e!="string")return null;let o=e.trim();o.includes("?")&&(o=o.slice(o.indexOf("?")+1)),o.includes("#")&&(o=o.slice(0,o.indexOf("#")));let t=new URLSearchParams(o),n=t.get("from")?.trim(),r=t.get("item")?.trim(),i=t.get("sample")?.trim(),c=r||i;if(!n||!c)return null;let d=ke(n);if(!d)return null;let s=c.toLowerCase().replace(/[^a-z0-9-_]/g,"");if(!s||s==="dev-visor")return null;let u=vo[s],m=u?u.inventoryTag:`item:${s}`;return{from:d,rawFrom:n,item:s,usedSampleAlias:!r&&!!i,inventoryTag:m,badgeToUnlock:u?.badgeToUnlock}}function To(e){return e==="umipedia.com"||e.endsWith(".umipedia.com")}function Io(e,o){let t=e.split(";");for(let n of t){let[r,...i]=n.trim().split("=");if(r===o)return i.join("=")}return null}function K(e=Date.now()){let o=null;if(typeof document<"u"&&typeof document.cookie=="string"&&(o=Io(document.cookie,He)),!o&&typeof localStorage<"u")try{if(o=localStorage.getItem(He),!o){let r=localStorage.getItem(yo);if(r!==null&&r.trim()!==""){let i=at("en",e),c,d;try{let u=JSON.parse(r);typeof u=="number"&&!Number.isNaN(u)?c=u:u&&typeof u=="object"&&(typeof u.energy=="number"&&(c=u.energy),typeof u.lastReset=="number"&&(d=u.lastReset))}catch{let u=parseInt(r,10);Number.isNaN(u)||(c=u)}let s=localStorage.getItem("dino_amber_last_recovery_time");if(!d&&s){let u=parseInt(s,10);!Number.isNaN(u)&&u>0&&(d=u)}return typeof c=="number"&&(i.energy=c>=3?N:Math.max(0,Math.min(N,Math.floor(c)))),typeof d=="number"&&(i.lastRecoveryTs=d),Re(i,e)}}}catch{}let t=Co(o,e),n=Ot(t,e);return n.recovered>0&&(t.energy=n.energy,t.lastRecoveryTs=n.lastRecoveryTs,Re(t,e)),t}function Re(e,o=Date.now()){let t=Ot(e,o),n={...e,v:1,lang:Ae(e.lang,"en"),energy:t.energy,lastRecoveryTs:t.lastRecoveryTs},{json:r,cookieString:i}=So(n);if(typeof document<"u"){let c=typeof location<"u"?location.hostname:"";if(To(c))document.cookie=i;else{let d=encodeURIComponent(r);document.cookie=`${He}=${d}; Path=/; Max-Age=${$t}; SameSite=Lax`}}if(typeof localStorage<"u")try{localStorage.setItem(He,r)}catch{}return typeof window<"u"&&typeof CustomEvent<"u"&&window.dispatchEvent(new CustomEvent("umipedia-passport-updated",{detail:n})),n}function _t(e=1,o=Date.now()){let t=K(o),n=Math.max(0,Math.floor(e)),r=Math.min(N,t.energy+n);return Re({...t,energy:r,lastRecoveryTs:r>=N?o:t.lastRecoveryTs},o)}function it(e,o=Date.now()){let t=K(o),n=[...t.badges],r=[...t.inventory];if(e.badge&&!n.includes(e.badge)&&n.push(e.badge),e.item){let i=e.item.startsWith("item:")?e.item:`item:${e.item}`;r.includes(i)||r.push(i)}return Re({...t,badges:n,inventory:r},o)}function Dt(e,o=Date.now()){let t=e??(typeof location<"u"?location.search:""),n=xo(t);if(!n)return{wormhole:null,passport:K(o)};let r=it({item:n.inventoryTag,badge:n.badgeToUnlock},o);return{wormhole:n,passport:r}}var Nt=[{engineId:"three-tube-trait-mixer",version:"1.0.0",originSite:"dino",originModule:"evolution-mixer",adoptedBySites:["dino","sound","alchemy"],promotedAt:"2026-11-16",description:{en:"3-Tube Trait Selection -> AI Fictional Synthesis -> Reveal Real-World Counterpart","zh-CN":"\u4E09\u7BA1\u7279\u5F81\u6DF7\u5408 \u2192 AI \u7406\u8BBA\u5408\u6210 \u2192 \u63ED\u793A\u771F\u5B9E\u79D1\u5B66/\u5386\u53F2\u539F\u578B\u901A\u7528\u5F15\u64CE"}},{engineId:"rps-narrative-turning-point",version:"1.0.0",originSite:"dino",originModule:"ecosystem-sandbox",adoptedBySites:["dino","sound"],promotedAt:"2026-11-16",description:{en:"Coin-Flip Initiative + Rock-Paper-Scissors Narrative Turning Points State Machine","zh-CN":"\u786C\u5E01\u5148\u624B\u5224\u5B9A + \u526A\u5200\u77F3\u5934\u5E03\u53D9\u4E8B\u8F6C\u6298\u70B9\u72B6\u6001\u673A\u5F15\u64CE"}}];var Ie=90;function kt(e,o=Date.now()){let t=Date.parse(e);if(Number.isNaN(t))return{launchedAt:e,windowDays:Ie,daysElapsed:0,daysRemaining:Ie,progressPercent:0,isWithinWindow:!0};let n=Math.max(0,Math.floor((o-t)/(1440*60*1e3))),r=Math.min(Ie,n),i=Math.max(0,Ie-r),c=Math.min(100,Math.round(r/Ie*100));return{launchedAt:e,windowDays:Ie,daysElapsed:r,daysRemaining:i,progressPercent:c,isWithinWindow:n<Ie}}var Ge=[{id:"wormhole-dino-tea",fromWorldId:"dino",toWorldId:"tea",phase:3,badge:"\u{1F33F} Paleobotany Bridge \xB7 Eocene Epoch (50 MYA)",title:"Paleobotany Bridge: From Post-Cretaceous Flora to Your Teacup",scientificStory:"50 million years ago in the early Eocene (after the K-Pg asteroid impact explored in Dear Dino), ancient flowering plants evolved caffeine as a natural chemical defense against chewing insects. Humans later turned that defensive molecule into tea rituals.",evolutionaryTakeaway:"A chemical weapon forged by prehistoric flora under insect selection pressure became humanity\u2019s favorite mindfulness ritual.",exits:[{label:"Explore Sensory Tea Alchemy \u2192",targetSite:"tea",url:"https://tea.umipedia.com/?from=www"},{label:"Explore Dear Dino Evolution Lab \u2192",targetSite:"dino",url:"https://dino.umipedia.com/?from=www"}]},{id:"wormhole-tea-coffee",fromWorldId:"tea",toWorldId:"coffee",phase:3,badge:"\u2615 Convergent Botany & Extraction Thermodynamics",title:"Convergent Caffeine & Two Roads of Extraction: Gaiwan vs. 9-Bar Crema",scientificStory:"Camellia sinensis (tea) and Coffea arabica (coffee) belong to unrelated plant families yet independently evolved caffeine via distinct enzyme lineages to deter insects. Humanity turned that convergent molecule into two contrasting extraction arts: gentle whole-leaf steeping vs. 205\xB0C Maillard roasting and 9-bar pressure emulsification.",evolutionaryTakeaway:"Evolution solved the same herbivore defense problem twice\u2014and culinary physics turned both into global sensory rituals.",exits:[{label:"Explore Sensory Tea Alchemy \u2192",targetSite:"tea",url:"https://tea.umipedia.com/?from=www"},{label:"Explore Coffee Roast Alchemy \u2192",targetSite:"coffee",url:"https://coffee.umipedia.com/?from=www"}]},{id:"wormhole-coffee-webapp",fromWorldId:"coffee",toWorldId:"webapp-evolution",phase:3,badge:"\u{1F4F7} 1991 Cambridge History \xB7 World\u2019s First Webcam",title:"The Trojan Room Coffee Pot: How Coffee Invented the First Webcam",scientificStory:"In 1991, University of Cambridge computer scientists pointed a frame-grabber camera at their hallway coffee carafe to avoid walking downstairs to an empty pot\u2014wiring it to the World Wide Web in 1993 as history\u2019s first live webcam, shortly before Java coffee inspired the Java programming language.",evolutionaryTakeaway:"A quintessential caffeinated engineering shortcut birthed live streaming web video decades before modern WebRTC.",exits:[{label:"Explore Coffee Roast Alchemy \u2192",targetSite:"coffee",url:"https://coffee.umipedia.com/?from=www"},{label:"Launch WebApp Evolution (webera.umipedia.com) \u2192",targetSite:"webapp-evolution",url:"https://webera.umipedia.com/?from=www"}]},{id:"wormhole-webapp-dino-tea",fromWorldId:"webapp-evolution",toWorldId:"dino",phase:3,badge:"\u{1F4BB} Simulation Architecture \xB7 Software Meets Natural Science",title:"How Software Evolution Powers Interactive Science Sandboxes",scientificStory:"From 1998 static HTML tables to 2026 interactive web sandboxes and edge AI pipelines, the software milestones traced in WebApp Evolution (webera.umipedia.com) are the exact engineering foundations powering Dear Dino and future UmiPedia worlds.",evolutionaryTakeaway:"Software evolved from rigid document pages into tactile browser simulations that make deep-time science playable.",exits:[{label:"Launch WebApp Evolution (webera.umipedia.com) \u2192",targetSite:"webapp-evolution",url:"https://webera.umipedia.com/?from=www"},{label:"Explore Dear Dino Evolution Lab \u2192",targetSite:"dino",url:"https://dino.umipedia.com/?from=www"},{label:"Explore Sensory Tea Alchemy \u2192",targetSite:"tea",url:"https://tea.umipedia.com/?from=www"}]}];var $e=[{id:"dino",aliases:je.dino.aliases,name:"Dear Dino",shortLabel:"DEAR DINO",domain:"dino.umipedia.com",url:"https://dino.umipedia.com",launchUrl:"https://dino.umipedia.com/?from=www",sourceRepo:"dinosaur-source",releaseRepo:"git@github.com:umipedia/dino.git",isOnline:!0,redirectDomains:[],status:"pantheon",launchedAt:"2026-08-15T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","es","de","fr","pt","ja"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1},{code:"zh-TW",canonical:"zh-TW",label:"zh-TW",isDefault:!1},{code:"es",canonical:"es",label:"es",isDefault:!1},{code:"de",canonical:"de",label:"de",isDefault:!1},{code:"fr",canonical:"fr",label:"fr",isDefault:!1},{code:"pt",canonical:"pt",label:"pt",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1}],orbitPosition:{xPercent:30,yPercent:28,orbitRadiusPx:190,accentColor:"#f59e0b",glowColor:"rgba(245, 158, 11, 0.45)"},kidHookHeadline:"Excavate Deep Time, Synthesize Traits & Survive the Asteroid!",kidHookSummary:"Dig from 500m to 3500m across Triassic, Jurassic, and Cretaceous strata. Mix prehistoric traits in 3 test tubes, flip the battle coin, and see why giant armor lost to avian feathers during the K-Pg impact.",evolutionaryCrisisSummary:"66 MYA Chicxulub Asteroid Winter: 20-ton apex metabolisms went extinct while warm-blooded feathered theropods survived into modern birds.",curiosityPrompt:"I want to survive monsters & dig up fossils",curiosityEmoji:"\u{1F996}",microToyType:"dino-stratum-coin",cornerstones:[{id:"dino-cornerstone-type1",classification:"type_1_pioneer",badgeLabel:"\u2605 Type I Pioneer (Ocarina Class)",title:"3-Tube Trait Mixer & Real-Fossil Reveal",analogBenchmark:"Archaeopteryx lithographica (150 MYA Transitional Blueprint)",problemSolved:'Bridges wild childhood imagination ("what if a raptor had wings?") directly to real paleontological specimens discovered in Solnhofen limestone.',generativeGrammar:["Era Stratum + Diet + Locomotion 3-Tube Synthesis","Fictional Hypothesis -> Real Fossil Counterpart Reveal"],pantheonEngineId:"three-tube-trait-mixer"},{id:"dino-cornerstone-type2",classification:"type_2_redefiner",badgeLabel:"\u2605\u2605 Type II Redefiner (BotW Class)",title:"Coin-Flip Initiative & RPS Ecosystem Sandbox",analogBenchmark:"Hell Creek Food-Web Selection Pressure Dynamics",problemSolved:"Replaces deterministic stat-check combat with environmental physics and Rock-Paper-Scissors evolutionary adaptations.",generativeGrammar:["50/50 Environmental Initiative Coin Flip","3-Stage RPS Narrative Turning Points (Stealth vs. Armor vs. Pack Intelligence)"],pantheonEngineId:"rps-narrative-turning-point"}],pantheonEngines:Nt,wormholeThreadIds:["wormhole-dino-tea","wormhole-webapp-dino-tea"],fallbackTelemetry:{siteId:"dino",launchedAt:"2026-08-15T00:00:00.000Z",daysInWindow:90,impressions:4820,toyHookCount:4190,replayCount:3120,wormholeJumpCount:1490,toyHookRate:.8693,replayRate:.6473,wormholeRate:.3091,status:"pantheon"}},{id:"webapp-evolution",aliases:["webera","webapp"],name:"WebApp Evolution",shortLabel:"WEBERA EVOLUTION",domain:"webera.umipedia.com",url:"https://webera.umipedia.com",launchUrl:"https://webera.umipedia.com/?from=www",sourceRepo:"webapp-evolution-source",releaseRepo:"git@github.com:umipedia/webapp-evolution.git",isOnline:!0,redirectDomains:[],status:"pantheon",launchedAt:"2026-08-25T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1}],orbitPosition:{xPercent:28,yPercent:72,orbitRadiusPx:210,accentColor:"#38bdf8",glowColor:"rgba(56, 189, 248, 0.45)"},kidHookHeadline:"Time-Travel From 1998 IE6 Tables to 2026 Autonomous AI Agents!",kidHookSummary:"Live at webera.umipedia.com: Morph the exact same button across five software epochs. Experience how PM, UI, Frontend, Backend, and \u2605 The Boss survived the 2007 iPhone Touch Crisis and the 2023 LLM Agent Singularity.",evolutionaryCrisisSummary:"2007 Capacitive Touch & Mobile Crisis: Hover-dependent Flash portals and rigid 960px table layouts went extinct as responsive component trees took over.",curiosityPrompt:"I want to see how games & AI brains are built",curiosityEmoji:"\u{1F4BB}",microToyType:"webapp-era-morph",cornerstones:[{id:"webapp-cornerstone-type1",classification:"type_1_pioneer",badgeLabel:"\u2605 Type I Pioneer (Ocarina Class)",title:"AJAX & Declarative Component State Tree (Web 2.0 \u2192 3.0)",analogBenchmark:"2004 XMLHttpRequest & 2013 Declarative UI Paradigm",problemSolved:"Eliminated jarring full-page white flashes on every click by synchronizing DOM rendering deterministically with application state.",generativeGrammar:["UI = f(State) Deterministic Rendering Loop","Asynchronous Background Data Mutation Without Reload"]},{id:"webapp-cornerstone-type2",classification:"type_2_redefiner",badgeLabel:"\u2605\u2605 Type II Redefiner (BotW Class)",title:"Intent-Driven AI Agent & X-Ray Dev Visor Architecture",analogBenchmark:"2024\u20132026 Edge-Cached Generative Tool-Use Loop",problemSolved:"Transcends static pre-wired menus by translating natural-language curiosity into schema-validated interactive software.",generativeGrammar:["Kid-Safe Guardrailed System Prompt + JSON Schema Contract","Darwinian Edge KV Caching for Zero-Latency Replay"]}],pantheonEngines:[],wormholeThreadIds:["wormhole-webapp-dino-tea","wormhole-coffee-webapp"],fallbackTelemetry:{siteId:"webapp-evolution",launchedAt:"2026-08-25T00:00:00.000Z",daysInWindow:83,impressions:3420,toyHookCount:2980,replayCount:2150,wormholeJumpCount:1120,toyHookRate:.8713,replayRate:.6287,wormholeRate:.3275,status:"pantheon"}},{id:"tea",aliases:je.tea.aliases,name:"Tea Chronicle",shortLabel:"TEA CHRONICLE",domain:"tea.umipedia.com",url:"https://tea.umipedia.com",launchUrl:"https://tea.umipedia.com/?from=www",sourceRepo:"tea-source",releaseRepo:"git@github.com:umipedia/tea.git",isOnline:!0,redirectDomains:[],status:"proto_star",launchedAt:"2026-11-20T00:00:00.000Z",defaultLocale:"zh-CN",supportedLocales:["zh-CN","zh-HK","ja","tr","ar","en"],displayLocaleBadges:[{code:"zh-CN",canonical:"zh-CN",label:"zh-CN (Default)",isDefault:!0},{code:"zh-HK",canonical:"zh-HK",label:"zh-HK",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1},{code:"tr",canonical:"tr",label:"tr",isDefault:!1},{code:"ar",canonical:"ar",label:"ar (RTL)",isDefault:!1,isRtl:!0},{code:"en",canonical:"en",label:"en",isDefault:!1}],orbitPosition:{xPercent:70,yPercent:26,orbitRadiusPx:195,accentColor:"#10b981",glowColor:"rgba(16, 185, 129, 0.45)"},kidHookHeadline:"Master Water Temperature, Unfurl Ancient Buds & Brew Living Potions!",kidHookSummary:"Live at tea.umipedia.com: Travel from Han Dynasty herbal soup and Song whisked matcha to Ming loose-leaf alchemy. Control water heat from 60\xB0C to 100\xB0C\u2014scald tender Longjing buds and watch bitterness spike in real time!",evolutionaryCrisisSummary:"1391 Ming Imperial Decree Crisis: Ornate imperial Dragon-Phoenix tea cakes went extinct overnight, giving birth to modern Gaiwan loose-leaf infusion.",curiosityPrompt:"I want to brew potions & master secret rituals",curiosityEmoji:"\u{1F375}",microToyType:"tea-steep-slider",cornerstones:[{id:"tea-cornerstone-type1",classification:"type_1_pioneer",badgeLabel:"\u2605 Type I Pioneer (Ocarina Class)",title:"Lu Yu's Classic of Tea (Cha Jing, 760 CE)",analogBenchmark:"Tang Dynasty Standardized Boiled-Cake Grammar",problemSolved:"Transformed chaotic medicinal herb boiling into a codified scientific & aesthetic discipline with 24 precision instruments and 3 water-boil stages.",generativeGrammar:["Three Acoustic Boiling Stages (Fish Eyes -> Pearls -> Waves)","Elemental Balance of Fire, Spring Water, and Leaf Oxidation"]},{id:"tea-cornerstone-type2",classification:"type_2_redefiner",badgeLabel:"\u2605\u2605 Type II Redefiner (BotW Class)",title:"Ming Loose-Leaf Steeping & Thermodynamic Consequence Engine",analogBenchmark:"1391 Hongwu Loose-Leaf Revolution & Gaiwan Vessel",problemSolved:"Stripped away weeks of brick compression and spice masking to unlock pure varietal aroma across all six great tea classifications.",generativeGrammar:["Direct Whole-Leaf Water Extraction (60\xB0C\u2013100\xB0C)","Real-Time Polyphenol/Amino-Acid Flavor Radar Consequence"]}],pantheonEngines:[],wormholeThreadIds:["wormhole-dino-tea","wormhole-tea-coffee","wormhole-webapp-dino-tea"],fallbackTelemetry:{siteId:"tea",launchedAt:"2026-11-20T00:00:00.000Z",daysInWindow:12,impressions:3910,toyHookCount:3340,replayCount:2490,wormholeJumpCount:1280,toyHookRate:.8542,replayRate:.6368,wormholeRate:.3274,status:"proto_star"}},{id:"coffee",aliases:je.coffee.aliases,name:"Coffee Alchemy",shortLabel:"COFFEE ALCHEMY",domain:"coffee.umipedia.com",url:"https://coffee.umipedia.com",launchUrl:"https://coffee.umipedia.com/?from=www",sourceRepo:"coffee-source",releaseRepo:"git@github.com:umipedia/coffee.git",isOnline:!0,redirectDomains:[],status:"proto_star",launchedAt:"2026-11-22T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN","ja","es","pt","fr","tr","ar"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1},{code:"es",canonical:"es",label:"es",isDefault:!1},{code:"pt",canonical:"pt",label:"pt",isDefault:!1},{code:"fr",canonical:"fr",label:"fr",isDefault:!1},{code:"tr",canonical:"tr",label:"tr",isDefault:!1},{code:"ar",canonical:"ar",label:"ar (RTL)",isDefault:!1,isRtl:!0}],orbitPosition:{xPercent:21,yPercent:50,orbitRadiusPx:215,accentColor:"#d97706",glowColor:"rgba(217, 119, 6, 0.45)"},kidHookHeadline:"Crack Green Beans at 205\xB0C, Pull 9-Bar Crema & Unlock 800+ Aromas!",kidHookSummary:"Live at coffee.umipedia.com: Roar through First Crack Maillard chemistry, dial micron grind size from Turkish cezve to 9-bar Torino espresso (including ISSpresso in orbit!), and explore 25 single-origin beans.",evolutionaryCrisisSummary:"1869 Ceylon Coffee Leaf Rust & Scorch Crisis: Hemileia vastatrix wiped out Asia\u2019s Arabica estates overnight\u2014triggering Robusta selection and modern shade-grown genetic conservation.",curiosityPrompt:"I want to roast beans at 205\xB0C & pull golden 9-bar crema",curiosityEmoji:"\u2615",microToyType:"coffee-roast-slider",cornerstones:[{id:"coffee-cornerstone-type1",classification:"type_1_pioneer",badgeLabel:"\u2605 Type I Pioneer (Ocarina Class)",title:"1901\u20131948 Espresso Lever & 9-Bar Crema Emulsification",analogBenchmark:"Luigi Bezzera Boiler & Achille Gaggia Spring-Piston 9-Bar Extraction",problemSolved:"Replaced slow 10-minute boiling pots with 28-second high-pressure fluid extraction that traps CO\u2082 micro-bubbles and aromatic oils into velvety tiger-striped crema.",generativeGrammar:["9-Bar Fluid Pressure + 93\xB0C Thermal Stability","Fine Grind Hydraulic Resistance -> Golden Crema Emulsion"]},{id:"coffee-cornerstone-type2",classification:"type_2_redefiner",badgeLabel:"\u2605\u2605 Type II Redefiner (BotW Class)",title:"Third-Wave Extraction Yield Matrix & Torino Multi-Origin Blending",analogBenchmark:"1895 Lavazza Blending Art, 2015 ISSpresso & SCA Gold Cup (18\u201322% EY)",problemSolved:"Elevated coffee from anonymous dark-roast commodity to measurable refractometer extraction science and traceable equatorial terroir artistry.",generativeGrammar:["Maillard Pyrolysis Curve (160\xB0C\u2013235\xB0C) + 800+ Volatile Aromatics","Gold Cup TDS% vs. Extraction Yield% Thermodynamic Feedback"]}],pantheonEngines:[],wormholeThreadIds:["wormhole-tea-coffee","wormhole-coffee-webapp"],fallbackTelemetry:{siteId:"coffee",launchedAt:"2026-11-22T00:00:00.000Z",daysInWindow:1,impressions:2450,toyHookCount:2140,replayCount:1580,wormholeJumpCount:820,toyHookRate:.8735,replayRate:.6449,wormholeRate:.3347,status:"proto_star"}},{id:"oracle",aliases:["astro","zodiac","tarot"],name:"Celestial Oracle",shortLabel:"CELESTIAL ORACLE",domain:"oracle.umipedia.com",url:"https://oracle.umipedia.com",launchUrl:"https://oracle.umipedia.com/?from=www",sourceRepo:"oracle-source",releaseRepo:"git@github.com:umipedia/oracle.git",isOnline:!1,redirectDomains:[],status:"upcoming",phase3PreviewNotice:"Next World Vote Candidate A (Sky & Mysticism) \xB7 Global Zodiac, ShengXiao & Tarot Traditions",launchedAt:"2026-12-20T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","ja","es","fr"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1},{code:"zh-TW",canonical:"zh-TW",label:"zh-TW",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1},{code:"es",canonical:"es",label:"es",isDefault:!1},{code:"fr",canonical:"fr",label:"fr",isDefault:!1}],orbitPosition:{xPercent:50,yPercent:18,orbitRadiusPx:235,accentColor:"#c084fc",glowColor:"rgba(192, 132, 252, 0.44)"},kidHookHeadline:"Chart Ancient Constellations, Draw Major Arcana & Compare World Destiny Traditions!",kidHookSummary:"Next World Vote Candidate: Explore Babylonian Zodiac skies, Chinese ShengXiao cycles, Renaissance Tarot archetypes, and cultural starlore through collectible cards.",evolutionaryCrisisSummary:"Cross-Cultural Star Atlas: For 5,000 years, civilizations mapped seasonal skies into zodiacs, lunar animals, and symbolic decks to tell human stories.",curiosityPrompt:"I want to explore Zodiac stars, Chinese ShengXiao & Tarot archetypes",curiosityEmoji:"\u{1F52E}",microToyType:"oracle-star-preview",cornerstones:[],pantheonEngines:[],wormholeThreadIds:[],fallbackTelemetry:{siteId:"oracle",launchedAt:"2026-12-20T00:00:00.000Z",daysInWindow:0,impressions:0,toyHookCount:0,replayCount:0,wormholeJumpCount:0,toyHookRate:0,replayRate:0,wormholeRate:0,status:"proto_star"}},{id:"ocean",aliases:["fish","reef","abyss"],name:"Abyssal Reef",shortLabel:"ABYSSAL REEF",domain:"ocean.umipedia.com",url:"https://ocean.umipedia.com",launchUrl:"https://ocean.umipedia.com/?from=www",sourceRepo:"ocean-source",releaseRepo:"git@github.com:umipedia/ocean.git",isOnline:!1,redirectDomains:[],status:"upcoming",phase3PreviewNotice:"Next World Vote Candidate B (Deep-Sea Natural History) \xB7 Sunlit Reef to 11,000m Mariana Trench Museum",launchedAt:"2026-12-20T00:00:00.000Z",defaultLocale:"en",supportedLocales:["en","zh-CN","zh-TW","ja","es","fr"],displayLocaleBadges:[{code:"en",canonical:"en",label:"en (Default)",isDefault:!0},{code:"zh-CN",canonical:"zh-CN",label:"zh-CN",isDefault:!1},{code:"zh-TW",canonical:"zh-TW",label:"zh-TW",isDefault:!1},{code:"ja",canonical:"ja",label:"ja",isDefault:!1},{code:"es",canonical:"es",label:"es",isDefault:!1},{code:"fr",canonical:"fr",label:"fr",isDefault:!1}],orbitPosition:{xPercent:50,yPercent:84,orbitRadiusPx:235,accentColor:"#06b6d4",glowColor:"rgba(6, 182, 212, 0.44)"},kidHookHeadline:"Cast Lines in Sunlit Reefs, Dive 11,000m & Build a Bioluminescent Fish Museum!",kidHookSummary:"Next World Vote Candidate: Inspired by cozy natural-history collecting\u2014discover coral dwellers, twilight oarfish, and glowing abyssal creatures across vertical ocean zones.",evolutionaryCrisisSummary:"1,086-Atmosphere Abyssal Pressure: Every 10 meters adds an atmosphere of crushing force\u2014sculpting translucent gelatinous fish and living bioluminescent lanterns.",curiosityPrompt:"I want to fish coral reefs & dive 11,000m into the Mariana Trench",curiosityEmoji:"\u{1F41F}",microToyType:"ocean-depth-preview",cornerstones:[],pantheonEngines:[],wormholeThreadIds:[],fallbackTelemetry:{siteId:"ocean",launchedAt:"2026-12-20T00:00:00.000Z",daysInWindow:0,impressions:0,toyHookCount:0,replayCount:0,wormholeJumpCount:0,toyHookRate:0,replayRate:0,wormholeRate:0,status:"proto_star"}}];function Oe(e){return $e.find(o=>o.id===e||o.aliases.includes(e))}function Wt(e){return Ge.find(o=>o.id===e)}function Ht(e=$e,o=Ge){let t=new Map;for(let n of e){let r=new Set,i=[];for(let s of o)s.fromWorldId===n.id?(r.add(s.toWorldId),i.push(s.id)):s.toWorldId===n.id&&(r.add(s.fromWorldId),i.push(s.id));let c=r.size,d=c===0?"isolated":c===1?"binary":"hub";t.set(n.id,{worldId:n.id,degree:c,role:d,connectedWorldIds:[...r],wormholeIds:i})}return t}var zt={zodiac:[{name:"\u2650 Sagittarius \xB7 The Celestial Archer",origin:"Babylonian & Hellenistic Ecliptic",color:"#c084fc",insight:"Aimed directly toward the Milky Way galactic center\u2014ancient navigators linked this constellation to horizon-seeking curiosity."},{name:"\u2652 Aquarius \xB7 The Starlight Bearer",origin:"Mesopotamian Seasonal Starlore",color:"#38bdf8",insight:"Symbolized rainy-season renewal along the Tigris and Euphrates, inspiring inventive cross-disciplinary imagination."},{name:"\u264C Leo \xB7 Heart of Regulus",origin:"Ancient Mediterranean Sky Atlas",color:"#fbbf24",insight:"Anchored by the royal star Regulus, Leo marked midsummer solstices and bold creative energy across ancient calendars."}],shengxiao:[{name:"\u{1F409} Chen Dragon \xB7 Azure Eastern Guardian",origin:"Chinese 12-Year Earthly Branch Cycle",color:"#f59e0b",insight:"The sole mythic creature in the Twelve ShengXiao\u2014traditionally linked to spring thunder, rainwater abundance, and transformation."},{name:"\u{1F98A} Hai Pig & Lunar Harmony",origin:"Sexagenary Stem-Branch Calendar",color:"#ec4899",insight:"Completes the 12-year lunar rotation, celebrating generosity, quiet resilience, and gathering harvest wisdom."},{name:"\u{1F405} Yin Tiger \xB7 Mountain Wind Herald",origin:"East Asian Four-Season Cosmology",color:"#fb923c",insight:"Associated with early spring awakening and fearless exploration into uncharted terrain."}],tarot:[{name:"XVII \xB7 The Star (L\u2019\xC9toile)",origin:"15th-Century Renaissance Major Arcana",color:"#a855f7",insight:"Originally illustrated in Italian courts as allegorical art\u2014symbolizing calm clarity, inspiration, and luminous navigation."},{name:"X \xB7 Wheel of Fortune",origin:"Medieval European Allegorical Deck",color:"#fbbf24",insight:"Reflects cosmic cycles and serendipity\u2014reminding explorers that turning points create fresh opportunities."},{name:"0 \xB7 The Fool (Le Mat)",origin:"Classical Marseille Iconography",color:"#34d399",insight:'The timeless archetype of "0 to 1" beginner\u2019s wonder\u2014stepping boldly off the cliff into a brand-new world.'}]};function Po(e,o=0){let t=zt[e]||zt.zodiac,n=Math.abs(Math.floor(o))%t.length,r=t[n];return{tradition:e,traditionLabel:{zodiac:"Western Zodiac",shengxiao:"Chinese ShengXiao",tarot:"Major Arcana Tarot"}[e],drawIndex:n,archetypeName:r.name,originTag:r.origin,accentHex:r.color,culturalInsight:r.insight}}function Bt(e){let o=Math.max(0,Math.min(11e3,Math.round(e))),t=Math.max(1,Math.round(1+o/10));return o<=200?{depthMeters:o,zoneName:"\u2600\uFE0F Epipelagic Sunlit Reef (0m \u2013 200m)",pressureAtm:t,speciesHighlight:"Clownfish, Giant Manta Ray & Blue Tang",zoneColor:"#38bdf8",adaptationNote:"Sunlight fuels vibrant coral gardens\u2014bright reef camouflage and schooling speed dominate cozy island shores."}:o<=1e3?{depthMeters:o,zoneName:"\u{1F306} Mesopelagic Twilight Zone (200m \u2013 1,000m)",pressureAtm:t,speciesHighlight:"Giant Oarfish, Lanternfish & Barreleye",zoneColor:"#06b6d4",adaptationNote:"Fading blue light triggers the largest nightly animal migration on Earth, alongside transparent domes and counter-illumination."}:o<=4e3?{depthMeters:o,zoneName:"\u{1F30C} Bathypelagic Midnight Zone (1,000m \u2013 4,000m)",pressureAtm:t,speciesHighlight:"Deep-Sea Anglerfish, Vampire Squid & Gulper Eel",zoneColor:"#6366f1",adaptationNote:"Zero sunlight reaches here\u2014living bioluminescent lures and expandable jaws turn scarce encounters into survival art."}:{depthMeters:o,zoneName:"\u{1F573}\uFE0F Hadal Mariana Trench (4,000m \u2013 11,000m)",pressureAtm:t,speciesHighlight:"Mariana Hadal Snailfish & Giant Amphipods",zoneColor:"#a855f7",adaptationNote:"Over 1,000 atmospheres of crushing pressure\u2014specialized TMAO molecules and flexible cartilage let translucent snailfish thrive on the abyssal floor."}}function Vt(e){let o=Number(Math.max(.5,Math.min(30,e)).toFixed(1));return o<=8?{solarMass:o,remnantName:"\u2728 White Dwarf & Planetary Nebula",coreRadiusPx:14,haloColor:"#93c5fd",coreColor:"#f8fafc",evolutionNote:"After shedding glowing outer gas shells, electron degeneracy pressure stabilizes a dense Earth-sized diamond-carbon ember."}:o<=20?{solarMass:o,remnantName:"\u26A1 Spinning Neutron Pulsar",coreRadiusPx:9,haloColor:"#818cf8",coreColor:"#e0e7ff",evolutionNote:"Core iron-fusion collapse triggers a Type II Supernova, crushing protons and electrons into a city-sized cosmic lighthouse."}:{solarMass:o,remnantName:"\u{1F573}\uFE0F Stellar-Mass Black Hole",coreRadiusPx:17,haloColor:"#fbbf24",coreColor:"#020205",evolutionNote:"Gravity overwhelms even neutron degeneracy\u2014spacetime curves inward beyond the event horizon, forging a new singularity."}}function Ft(e){let o=Math.max(60,Math.min(120,Math.round(e)));return o<82?{steamTempCelsius:o,noteLayer:"\u{1F34B} Top Notes \xB7 Citrus & Bergamot Vapor",volatilityScore:92,longevityHours:1,essenceColor:"#fde047",distillVerdict:"Light monoterpenes flash off immediately\u2014sparkling fresh opening, though molecules disperse quickly without heavier fixatives."}:o<=102?{steamTempCelsius:o,noteLayer:"\u{1F339} Heart Notes \xB7 Rose & Jasmine Hydrosol",volatilityScore:56,longevityHours:6,essenceColor:"#f472b6",distillVerdict:"\u2605 Distillation Sweet Spot! Gentle steam lifts delicate floral esters intact without scorching the petals."}:{steamTempCelsius:o,noteLayer:"\u{1FAB5} Base Notes \xB7 Cedarwood & Amber Resin",volatilityScore:22,longevityHours:14,essenceColor:"#f59e0b",distillVerdict:"High-heat hydro-distillation extracts heavy sesquiterpenes that anchor the fragrance pyramid for over half a day."}}function Yt(e){let o=Math.max(500,Math.min(3500,Math.round(e))),t=Math.round(18+(o-500)/3e3*24);return o<=1350?{depthMeters:o,eraName:"Late Cretaceous \xB7 Hell Creek Formation",myaLabel:"66 Million Years Ago",temperatureCelsius:t,speciesHighlight:"\u{1F996} Tyrannosaurus rex & Dakotaraptor (Feathered Theropods)",stratumColor:"#f59e0b",adaptationNote:"Iridium asteroid boundary layer detected! Giant non-avian dinosaurs vanish above this line while warm-blooded avian dinosaurs survive."}:o<=2450?{depthMeters:o,eraName:"Late Jurassic \xB7 Solnhofen & Morrison Lagoons",myaLabel:"150 Million Years Ago",temperatureCelsius:t,speciesHighlight:"\u{1FAB6} Archaeopteryx lithographica & Brachiosaurus",stratumColor:"#10b981",adaptationNote:"\u2605 Type I Pioneer Benchmark: Asymmetrical flight feathers evolve from thermal insulation into aerodynamic lift surfaces."}:{depthMeters:o,eraName:"Late Triassic \xB7 Pangaea Supercontinent Rift",myaLabel:"225 Million Years Ago",temperatureCelsius:t,speciesHighlight:"\u{1F98E} Coelophysis bauri & Herrerasaurus",stratumColor:"#ef4444",adaptationNote:"Hollow pneumatic bones and upright bipedal posture allow early theropods to outlast the Carnian Pluvial Episode."}}function Ut(e,o){return(o??(e%2===1?"dino":"volcano"))==="dino"?{face:"dino",flipCount:e,headline:"\u{1F996} HEADS: Theropod Pack Ambush Initiative!",tacticalOutcome:"RPS Turning Point: High Intelligence + Forest Stealth bypasses heavy ankylosaur armor before stamina depletes."}:{face:"volcano",flipCount:e,headline:"\u{1F30B} TAILS: Chicxulub Impact & Deccan Traps Winter!",tacticalOutcome:"RPS Turning Point: Atmospheric dust blocks 90% of sunlight\u201420-ton apex predators starve while small burrowing & feathered generalists endure."}}function qt(e){let o=Math.max(60,Math.min(100,Math.round(e))),t=Math.min(100,Math.max(18,Math.round((o-55)/45*100)));return o<74?{temperatureCelsius:o,boilStageLabel:"Pre-First Boil \xB7 Warm Spring Mist (<75\xB0C)",unfurlPercent:t,sweetnessScore:68,bitternessScore:12,liquorHex:"#d9f99d",sommelierVerdict:"Gentle amino-acid infusion: Delicate L-theanine sweetness emerges, though the tight West Lake Longjing spear buds remain partially asleep."}:o<=85?{temperatureCelsius:o,boilStageLabel:"Lu Yu's First Boil \xB7 Fish-Eye Bubbles (75\xB0C\u201385\xB0C \xB7 Optimal)",unfurlPercent:t,sweetnessScore:96,bitternessScore:18,liquorHex:"#a3e635",sommelierVerdict:"\u2605 Sweet Spot Achieved! Tender jade buds stand upright in the glass, releasing roasted chestnut aroma with silky zero-astringency balance."}:{temperatureCelsius:o,boilStageLabel:"Lu Yu's Third Boil \xB7 Crashing Waves (86\xB0C\u2013100\xB0C \xB7 Scalding!)",unfurlPercent:100,sweetnessScore:34,bitternessScore:95,liquorHex:"#ca8a04",sommelierVerdict:"Ouch! Boiling 100\xB0C water cooked the tender spring buds into bitter vegetable soup\u2014catechins and caffeine flooded the cup! Cool to 80\xB0C."}}function jt(e){let o=Math.max(160,Math.min(235,Math.round(e)));return o<190?{roastTempC:o,roastStageLabel:"Drying Phase \xB7 Grassy Green Seed (<190\xB0C)",cremaPercent:15,sweetnessScore:32,bitternessScore:18,beanHex:"#84a955",roasterVerdict:"Underdeveloped! Maillard sugars have not caramelized yet\u2014tastes like raw snap peas. Heat toward 205\xB0C First Crack."}:o<=207?{roastTempC:o,roastStageLabel:"First Crack \xB7 Light-Medium Floral Peak (190\xB0C\u2013207\xB0C)",cremaPercent:72,sweetnessScore:94,bitternessScore:26,beanHex:"#b4692e",roasterVerdict:"Pop! Steam fractures the bean\u2014jasmine, bergamot, and bright berry acidity bloom for pour-over perfection."}:o<=220?{roastTempC:o,roastStageLabel:"\u2605 Torino Golden Crema \xB7 Sweet Caramelization (208\xB0C\u2013220\xB0C)",cremaPercent:98,sweetnessScore:96,bitternessScore:42,beanHex:"#6b3a1e",roasterVerdict:"\u2605 9-Bar Espresso Sweet Spot! Caramelized hazelnut, velvety milk chocolate, and tiger-striped golden crema."}:{roastTempC:o,roastStageLabel:"Second Crack Scorch Crisis (>220\xB0C \xB7 Carbonizing!)",cremaPercent:45,sweetnessScore:20,bitternessScore:95,beanHex:"#231710",roasterVerdict:"Scorched! Oily beans crossed 225\xB0C\u2014phenylindanes & carbon ash destroyed delicate terroir aromatics. Drop heat to 212\xB0C!"}}function Lo(e,o=0){return e==="1998-ie6"?{mode:"1998-ie6",toggleCount:o,buttonLabel:"[ Adopt Dino / Buy Lemonade ]",layoutArchitecture:'<table border="2" cellpadding="4" bgcolor="#C0C0C0"> \xB7 Full-Page CGI Form POST',runtimeDiagnostic:'\u26A0\uFE0F IE6 Dialog: Line 42, Char 9 \u2014 Error: "document.all.lemonadeCart" is null or not an object.'}:{mode:"2026-ai-agent",toggleCount:o,buttonLabel:"\u2728 Adopt Dino / Buy Lemonade (Intent Verified)",layoutArchitecture:"Edge-Cached Declarative Component + Guardrailed JSON Schema Agent Loop (<40ms KV Hit)",runtimeDiagnostic:"\u2705 Dev Visor Telemetry: Intent routed -> 0ms layout shift, glassmorphic state synced across .umipedia.com."}}var ce=null;function Ee(e=220){try{if(!K().sound||typeof window>"u")return!1;let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;ce||(ce=new t),ce.state==="suspended"&&ce.resume();let n=ce.currentTime;return[1,1.498,2].forEach((i,c)=>{if(!ce)return;let d=ce.createOscillator(),s=ce.createGain();d.type=c===0?"triangle":"sine",d.frequency.setValueAtTime(e*i,n);let u=.12/(c+1);s.gain.setValueAtTime(.001,n),s.gain.exponentialRampToValueAtTime(u,n+.02),s.gain.exponentialRampToValueAtTime(1e-4,n+.85),d.connect(s),s.connect(ce.destination),d.start(n),d.stop(n+.9)}),!0}catch{return!1}}function Xt(e,o,t,n=2){let r=e.getContext("2d");if(!r)return;let i=e.width||360,c=e.height||110,d=c/2;r.clearRect(0,0,i,c),r.strokeStyle="rgba(168, 85, 247, 0.14)",r.lineWidth=1,r.beginPath(),r.moveTo(0,d),r.lineTo(i,d),r.stroke(),r.strokeStyle="#c084fc",r.lineWidth=2.5,r.shadowColor="rgba(168, 85, 247, 0.8)",r.shadowBlur=12,r.beginPath();for(let s=0;s<=i;s+=4){let u=s/i,m=Math.sin(u*Math.PI),f=Math.sin(u*Math.PI*n+t)*.65+Math.sin(u*Math.PI*(n+1)-t*1.3)*.35,L=d+m*f*o;s===0?r.moveTo(s,L):r.lineTo(s,L)}r.stroke(),r.shadowBlur=0;for(let s=0;s<=n;s++){let u=s/n*(i-24)+12;r.fillStyle="#fbbf24",r.beginPath(),r.arc(u,d,3.5,0,Math.PI*2),r.fill()}}function Ke(e,o){if(o==="dino-stratum-coin"){let t=950,n=Ut(0,"dino"),r=()=>{let i=Yt(t);e.innerHTML=`
        <div class="micro-toy-card" data-toy="dino-stratum-coin">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
            <span class="micro-toy-temp" style="color:${i.stratumColor}">${i.depthMeters}m \xB7 ${i.temperatureCelsius}\xB0C</span>
          </div>

          <div class="dino-stratum-box" style="border-left: 3px solid ${i.stratumColor};">
            <label class="toy-slider-label" for="dino-depth-slider">
              <span>Geological Excavation Depth (500m \u2192 3500m)</span>
              <strong data-testid="dino-era-label">${i.eraName} (${i.myaLabel})</strong>
            </label>
            <input
              id="dino-depth-slider"
              data-testid="dino-depth-slider"
              type="range"
              min="500"
              max="3500"
              step="50"
              value="${i.depthMeters}"
              class="toy-range-slider"
              aria-label="Geological Excavation Depth Slider"
            />
            <div class="dino-species-readout" data-testid="dino-species-readout">${i.speciesHighlight}</div>
            <p class="dino-adaptation-note">${i.adaptationNote}</p>
          </div>

          <div class="dino-coin-row">
            <button
              type="button"
              class="dino-coin-btn"
              data-testid="dino-coin-btn"
              data-face="${n.face}"
            >
              <span class="coin-icon">${n.face==="dino"?"\u{1F996}":"\u{1F30B}"}</span>
              <span>Flip 3D Battle Coin (${n.face.toUpperCase()})</span>
            </button>
            <div class="dino-coin-outcome" data-testid="dino-coin-outcome">
              <strong>${n.headline}</strong>
              <span>${n.tacticalOutcome}</span>
            </div>
          </div>
        </div>
      `,e.querySelector("#dino-depth-slider")?.addEventListener("input",s=>{t=Number(s.target.value);let u=Yt(t),m=e.querySelector('[data-testid="dino-era-label"]'),f=e.querySelector('[data-testid="dino-species-readout"]'),L=e.querySelector(".micro-toy-temp"),T=e.querySelector(".dino-stratum-box"),A=e.querySelector(".dino-adaptation-note");m&&(m.textContent=`${u.eraName} (${u.myaLabel})`),f&&(f.textContent=u.speciesHighlight),L&&(L.textContent=`${u.depthMeters}m \xB7 ${u.temperatureCelsius}\xB0C`,L.style.color=u.stratumColor),T&&(T.style.borderLeftColor=u.stratumColor),A&&(A.textContent=u.adaptationNote)}),e.querySelector('[data-testid="dino-coin-btn"]')?.addEventListener("click",()=>{let s=n.flipCount+1,u=n.face==="dino"?"volcano":"dino";n=Ut(s,u),r()})};r();return}if(o==="tea-steep-slider"){let t=80;(()=>{let r=qt(t),i=Math.round(8+r.unfurlPercent/100*28);e.innerHTML=`
        <div class="micro-toy-card" data-toy="tea-steep-slider">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
            <span class="micro-toy-temp" data-testid="tea-temp-readout" style="color:${r.liquorHex}">${r.temperatureCelsius}\xB0C \xB7 Unfurl ${r.unfurlPercent}%</span>
          </div>

          <label class="toy-slider-label" for="tea-temp-slider">
            <span>Water Temperature Alchemy (60\xB0C \u2192 100\xB0C)</span>
            <strong data-testid="tea-boil-stage">${r.boilStageLabel}</strong>
          </label>
          <input
            id="tea-temp-slider"
            data-testid="tea-temp-slider"
            type="range"
            min="60"
            max="100"
            step="1"
            value="${r.temperatureCelsius}"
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
              <rect x="14" y="18" width="92" height="50" rx="18" fill="${r.liquorHex}" fill-opacity="0.28" stroke="${r.liquorHex}" stroke-width="1.5" />
              <path
                data-testid="tea-bud-path"
                d="M60 58 C ${60-i} 42, ${60-i} 26, 60 22 C ${60+i} 26, ${60+i} 42, 60 58 Z"
                fill="#10b981"
                stroke="#d9f99d"
                stroke-width="1.2"
              />
            </svg>
            <div class="tea-meters">
              <div class="tea-meter-line">
                <span>Chestnut Sweetness</span>
                <strong data-testid="tea-sweetness-score">${r.sweetnessScore}/100</strong>
              </div>
              <div class="tea-meter-line">
                <span>Bitterness / Scald Risk</span>
                <strong data-testid="tea-bitterness-score">${r.bitternessScore}/100</strong>
              </div>
              <p class="tea-verdict" data-testid="tea-verdict">${r.sommelierVerdict}</p>
            </div>
          </div>
        </div>
      `,e.querySelector("#tea-temp-slider")?.addEventListener("input",d=>{t=Number(d.target.value);let s=qt(t),u=Math.round(8+s.unfurlPercent/100*28),m=e.querySelector('[data-testid="tea-temp-readout"]'),f=e.querySelector('[data-testid="tea-boil-stage"]'),L=e.querySelector('[data-testid="tea-sweetness-score"]'),T=e.querySelector('[data-testid="tea-bitterness-score"]'),A=e.querySelector('[data-testid="tea-verdict"]'),$=e.querySelector('[data-testid="tea-bud-path"]'),O=e.querySelector(".tea-cup-svg rect");m&&(m.textContent=`${s.temperatureCelsius}\xB0C \xB7 Unfurl ${s.unfurlPercent}%`,m.style.color=s.liquorHex),f&&(f.textContent=s.boilStageLabel),L&&(L.textContent=`${s.sweetnessScore}/100`),T&&(T.textContent=`${s.bitternessScore}/100`),A&&(A.textContent=s.sommelierVerdict),$&&$.setAttribute("d",`M60 58 C ${60-u} 42, ${60-u} 26, 60 22 C ${60+u} 26, ${60+u} 42, 60 58 Z`),O&&(O.setAttribute("fill",s.liquorHex),O.setAttribute("stroke",s.liquorHex))})})();return}if(o==="coffee-roast-slider"){let t=212;(()=>{let r=jt(t);e.innerHTML=`
        <div class="micro-toy-card" data-toy="coffee-roast-slider">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
            <span class="micro-toy-temp" data-testid="coffee-temp-readout" style="color:${r.beanHex==="#231710"?"#f59e0b":r.beanHex}">${r.roastTempC}\xB0C \xB7 Crema ${r.cremaPercent}%</span>
          </div>

          <label class="toy-slider-label" for="coffee-roast-slider">
            <span>Maillard Roast Drum Alchemy (160\xB0C \u2192 235\xB0C)</span>
            <strong data-testid="coffee-roast-stage">${r.roastStageLabel}</strong>
          </label>
          <input
            id="coffee-roast-slider"
            data-testid="coffee-roast-slider"
            type="range"
            min="160"
            max="235"
            step="1"
            value="${r.roastTempC}"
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
                fill="${r.beanHex}"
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
                <strong data-testid="coffee-sweetness-score">${r.sweetnessScore}/100</strong>
              </div>
              <div class="tea-meter-line">
                <span>Roast Bitterness / Scorch</span>
                <strong data-testid="coffee-bitterness-score">${r.bitternessScore}/100</strong>
              </div>
              <p class="tea-verdict" data-testid="coffee-verdict">${r.roasterVerdict}</p>
            </div>
          </div>
        </div>
      `,e.querySelector("#coffee-roast-slider")?.addEventListener("input",c=>{t=Number(c.target.value);let d=jt(t),s=e.querySelector('[data-testid="coffee-temp-readout"]'),u=e.querySelector('[data-testid="coffee-roast-stage"]'),m=e.querySelector('[data-testid="coffee-sweetness-score"]'),f=e.querySelector('[data-testid="coffee-bitterness-score"]'),L=e.querySelector('[data-testid="coffee-verdict"]'),T=e.querySelector('[data-testid="coffee-bean-ellipse"]');s&&(s.textContent=`${d.roastTempC}\xB0C \xB7 Crema ${d.cremaPercent}%`,s.style.color=d.beanHex==="#231710"?"#f59e0b":d.beanHex),u&&(u.textContent=d.roastStageLabel),m&&(m.textContent=`${d.sweetnessScore}/100`),f&&(f.textContent=`${d.bitternessScore}/100`),L&&(L.textContent=d.roasterVerdict),T&&T.setAttribute("fill",d.beanHex)})})();return}if(o==="webapp-era-morph"){let t="1998-ie6",n=0,r=()=>{let i=Lo(t,n),c=i.mode==="1998-ie6";e.innerHTML=`
        <div class="micro-toy-card" data-toy="webapp-era-morph" data-era-mode="${i.mode}">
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
              <span>${i.layoutArchitecture}</span>
            </div>
            <button
              type="button"
              class="webapp-demo-action-btn ${c?"ie6-bevel-btn":"ai-glass-btn"}"
              data-testid="webapp-specimen-action-btn"
            >
              ${i.buttonLabel}
            </button>
            <div class="webapp-diagnostic-line" data-testid="webapp-diagnostic-line">
              ${i.runtimeDiagnostic}
            </div>
          </div>
        </div>
      `;let d=()=>{n+=1,t=t==="1998-ie6"?"2026-ai-agent":"1998-ie6",r()};e.querySelector('[data-testid="webapp-era-toggle-btn"]')?.addEventListener("click",d),e.querySelector('[data-testid="webapp-specimen-action-btn"]')?.addEventListener("click",d)};r();return}if(o==="sound-wave-string"){let t=220,n=0,r=18,i=0,c=K();e.innerHTML=`
      <div class="micro-toy-card" data-toy="sound-wave-string">
        <div class="micro-toy-header">
          <span class="micro-toy-badge">\u26A1 WEB AUDIO WAVEFORM STRING</span>
          <span class="micro-toy-temp" data-testid="sound-string-readout">${t} Hz \xB7 Plucks: 0</span>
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
    `;let d=e.querySelector('[data-testid="sound-wave-canvas"]'),s=e.querySelector('[data-testid="sound-string-readout"]'),u=e.querySelector('[data-testid="sound-pluck-btn"]'),m=e.querySelector('[data-testid="sound-freq-select"]'),f=e.querySelector('[data-action="toggle-sound"]');d&&Xt(d,r,i,2);let L=()=>{n+=1,i+=.85,r=36;let T=Ee(t);if(s){let A=T?"\u{1F50A} Live Synth":"\u{1F507} Visual Standing-Wave";s.textContent=`${t} Hz \xB7 Plucks: ${n} (${A})`}d&&Xt(d,r,i,t===440?3:2)};u?.addEventListener("click",L),d?.addEventListener("pointerdown",L),m?.addEventListener("change",T=>{t=Number(T.target.value)||220,L()}),f?.addEventListener("click",T=>{T.stopPropagation();let A=K(),$=!A.sound;Re({...A,sound:$}),f.textContent=$?"\u{1F50A}":"\u{1F507}",f.setAttribute("aria-label",$?"Mute Audio":"Unmute Audio"),f.setAttribute("aria-pressed",$?"false":"true"),f.setAttribute("title",$?"Mute Synth Audio":"Unmute Synth Audio")});return}if(o==="cosmic-orbit-preview"){let t=12,n=Vt(t);e.innerHTML=`
      <div class="micro-toy-card" data-toy="cosmic-orbit-preview">
        <div class="micro-toy-header">
          <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
          <span class="micro-toy-temp" data-testid="cosmic-mass-readout" style="color:${n.haloColor}">${n.solarMass} M\u2609</span>
        </div>

        <label class="toy-slider-label" for="cosmic-mass-slider">
          <span>Stellar Mass Simulator (0.5 M\u2609 \u2192 30 M\u2609)</span>
          <strong data-testid="cosmic-remnant-label">${n.remnantName}</strong>
        </label>
        <input
          id="cosmic-mass-slider"
          data-testid="cosmic-mass-slider"
          type="range"
          min="0.5"
          max="30"
          step="0.5"
          value="${n.solarMass}"
          class="toy-range-slider"
          aria-label="Stellar Mass Simulator Slider"
        />

        <div class="cosmic-visual-row">
          <svg class="cosmic-star-svg" viewBox="0 0 80 80" aria-hidden="true">
            <circle data-testid="cosmic-halo-circle" cx="40" cy="40" r="${n.coreRadiusPx+12}" fill="${n.haloColor}" fill-opacity="0.24" />
            <circle data-testid="cosmic-core-circle" cx="40" cy="40" r="${n.coreRadiusPx}" fill="${n.coreColor}" stroke="${n.haloColor}" stroke-width="2" />
          </svg>
          <p class="dino-adaptation-note" data-testid="cosmic-evolution-note">${n.evolutionNote}</p>
        </div>
      </div>
    `,e.querySelector("#cosmic-mass-slider")?.addEventListener("input",i=>{t=Number(i.target.value);let c=Vt(t),d=e.querySelector('[data-testid="cosmic-mass-readout"]'),s=e.querySelector('[data-testid="cosmic-remnant-label"]'),u=e.querySelector('[data-testid="cosmic-evolution-note"]'),m=e.querySelector('[data-testid="cosmic-halo-circle"]'),f=e.querySelector('[data-testid="cosmic-core-circle"]');d&&(d.textContent=`${c.solarMass} M\u2609`,d.style.color=c.haloColor),s&&(s.textContent=c.remnantName),u&&(u.textContent=c.evolutionNote),m&&(m.setAttribute("r",String(c.coreRadiusPx+12)),m.setAttribute("fill",c.haloColor)),f&&(f.setAttribute("r",String(c.coreRadiusPx)),f.setAttribute("fill",c.coreColor),f.setAttribute("stroke",c.haloColor))});return}if(o==="alchemy-distill-preview"){let t=92,n=Ft(t);e.innerHTML=`
      <div class="micro-toy-card" data-toy="alchemy-distill-preview">
        <div class="micro-toy-header">
          <span class="micro-toy-badge">\u26A1 5-SECOND ZERO-AI MICRO-TOY</span>
          <span class="micro-toy-temp" data-testid="alchemy-temp-readout" style="color:${n.essenceColor}">${n.steamTempCelsius}\xB0C \xB7 ${n.longevityHours}h Longevity</span>
        </div>

        <label class="toy-slider-label" for="alchemy-temp-slider">
          <span>Alembic Steam Distillation (60\xB0C \u2192 120\xB0C)</span>
          <strong data-testid="alchemy-note-layer">${n.noteLayer}</strong>
        </label>
        <input
          id="alchemy-temp-slider"
          data-testid="alchemy-temp-slider"
          type="range"
          min="60"
          max="120"
          step="1"
          value="${n.steamTempCelsius}"
          class="toy-range-slider"
          aria-label="Alembic Steam Temperature Slider"
        />

        <div class="tea-meters">
          <div class="tea-meter-line">
            <span>Volatility Index</span>
            <strong data-testid="alchemy-volatility-score">${n.volatilityScore}/100</strong>
          </div>
          <p class="dino-adaptation-note" data-testid="alchemy-verdict">${n.distillVerdict}</p>
        </div>
      </div>
    `,e.querySelector("#alchemy-temp-slider")?.addEventListener("input",i=>{t=Number(i.target.value);let c=Ft(t),d=e.querySelector('[data-testid="alchemy-temp-readout"]'),s=e.querySelector('[data-testid="alchemy-note-layer"]'),u=e.querySelector('[data-testid="alchemy-volatility-score"]'),m=e.querySelector('[data-testid="alchemy-verdict"]');d&&(d.textContent=`${c.steamTempCelsius}\xB0C \xB7 ${c.longevityHours}h Longevity`,d.style.color=c.essenceColor),s&&(s.textContent=c.noteLayer),u&&(u.textContent=`${c.volatilityScore}/100`),m&&(m.textContent=c.distillVerdict)});return}if(o==="oracle-star-preview"){let t="zodiac",n=0,r=()=>{let i=Po(t,n);e.innerHTML=`
        <div class="micro-toy-card" data-toy="oracle-star-preview">
          <div class="micro-toy-header">
            <span class="micro-toy-badge">\u{1F52E} VOTE CANDIDATE A \xB7 CULTURAL STAR DRAW</span>
            <span class="micro-toy-temp" data-testid="oracle-tradition-label" style="color:${i.accentHex}">${i.traditionLabel}</span>
          </div>

          <div class="sound-controls-row" style="margin-bottom:0.65rem;display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="dino-coin-btn" data-testid="oracle-tab-zodiac" style="flex:1;opacity:${t==="zodiac"?"1":"0.6"}">\u2728 Zodiac</button>
            <button type="button" class="dino-coin-btn" data-testid="oracle-tab-shengxiao" style="flex:1;opacity:${t==="shengxiao"?"1":"0.6"}">\u{1F409} ShengXiao</button>
            <button type="button" class="dino-coin-btn" data-testid="oracle-tab-tarot" style="flex:1;opacity:${t==="tarot"?"1":"0.6"}">\u{1F0CF} Tarot</button>
          </div>

          <div class="dino-stratum-visual" style="border-color:${i.accentHex}">
            <div class="dino-species-pill" data-testid="oracle-archetype-name" style="color:${i.accentHex}">${i.archetypeName}</div>
            <p class="dino-adaptation-note" data-testid="oracle-origin-tag" style="opacity:0.78;margin-bottom:0.25rem;">${i.originTag}</p>
            <p class="dino-adaptation-note" data-testid="oracle-cultural-insight">${i.culturalInsight}</p>
          </div>

          <div class="dino-coin-row" style="margin-top:0.65rem;">
            <button type="button" class="dino-coin-btn" data-testid="oracle-draw-btn">
              \u{1F52E} Draw Next Star Archetype
            </button>
          </div>
        </div>
      `,e.querySelector('[data-testid="oracle-tab-zodiac"]')?.addEventListener("click",()=>{t="zodiac",r()}),e.querySelector('[data-testid="oracle-tab-shengxiao"]')?.addEventListener("click",()=>{t="shengxiao",r()}),e.querySelector('[data-testid="oracle-tab-tarot"]')?.addEventListener("click",()=>{t="tarot",r()}),e.querySelector('[data-testid="oracle-draw-btn"]')?.addEventListener("click",()=>{n+=1,r()})};r();return}if(o==="ocean-depth-preview"){let t=120,n=Bt(t);e.innerHTML=`
      <div class="micro-toy-card" data-toy="ocean-depth-preview">
        <div class="micro-toy-header">
          <span class="micro-toy-badge">\u{1F41F} VOTE CANDIDATE B \xB7 DEEP-SEA SONAR</span>
          <span class="micro-toy-temp" data-testid="ocean-depth-readout" style="color:${n.zoneColor}">${n.depthMeters}m \xB7 ${n.pressureAtm} atm</span>
        </div>

        <label class="toy-slider-label" for="ocean-depth-slider">
          <span>Dive Ocean Zones (0m Reef \u2192 11,000m Trench)</span>
          <strong data-testid="ocean-zone-label">${n.zoneName}</strong>
        </label>
        <input
          id="ocean-depth-slider"
          data-testid="ocean-depth-slider"
          type="range"
          min="0"
          max="11000"
          step="100"
          value="${n.depthMeters}"
          class="toy-range-slider"
          aria-label="Ocean Depth Sonar Slider"
        />

        <div class="dino-stratum-visual" style="border-color:${n.zoneColor}">
          <div class="dino-species-pill" data-testid="ocean-species-pill">\u{1F41F} ${n.speciesHighlight}</div>
          <p class="dino-adaptation-note" data-testid="ocean-adaptation-note">${n.adaptationNote}</p>
        </div>
      </div>
    `,e.querySelector("#ocean-depth-slider")?.addEventListener("input",i=>{t=Number(i.target.value);let c=Bt(t),d=e.querySelector('[data-testid="ocean-depth-readout"]'),s=e.querySelector('[data-testid="ocean-zone-label"]'),u=e.querySelector('[data-testid="ocean-species-pill"]'),m=e.querySelector('[data-testid="ocean-adaptation-note"]'),f=e.querySelector(".dino-stratum-visual");d&&(d.textContent=`${c.depthMeters}m \xB7 ${c.pressureAtm} atm`,d.style.color=c.zoneColor),s&&(s.textContent=c.zoneName),u&&(u.textContent=`\u{1F41F} ${c.speciesHighlight}`),m&&(m.textContent=c.adaptationNote),f&&(f.style.borderColor=c.zoneColor)});return}}var Mo="https://api.umipedia.com",Kt="umipedia_poll_votes_v1",st="umipedia_poll_pill_collapsed",Ao=4500,Ro=5500;function Zt(){if(typeof window<"u"){let e=window.__UMIPEDIA_TURNSTILE_SITE_KEY__;if(typeof e=="string")return e.trim()}return"0x4AAAAAACr93psN14PYtjkf".trim()}function Jt(){if(typeof window<"u"){let e=window.__UMIPEDIA_POLL_API_BASE__;if(typeof e=="string"&&e.trim())return e.trim().replace(/\/+$/,"")}return Mo}function Qt(){if(typeof localStorage>"u")return{};try{let e=localStorage.getItem(Kt);if(!e)return{};let o=JSON.parse(e);return!o||typeof o!="object"||Array.isArray(o)?{}:o}catch{return{}}}function rt(e,o){if(!(typeof localStorage>"u"))try{let t=Qt();t[e]=o,localStorage.setItem(Kt,JSON.stringify(t))}catch{}}function Ze(e){let t=Qt()[e];return!t||typeof t.choiceId!="string"||!t.choiceId.trim()?null:t}function eo(e){let o=e??(typeof location<"u"?location.search:"");if(!o)return null;let t=o.trim();t.includes("?")&&(t=t.slice(t.indexOf("?")+1)),t.includes("#")&&(t=t.slice(0,t.indexOf("#")));let r=new URLSearchParams(t).get("poll")?.trim().toLowerCase();return r&&r.replace(/[^a-z0-9-]/g,"")||null}function lt(e,o){if(!o)return null;let t=o.trim().toLowerCase();if(!t)return null;for(let n of e)if(n.id.toLowerCase()===t||n.aliases?.some(r=>r.toLowerCase()===t))return n;return null}function Je(e){let o=e.trim().toLowerCase().replace(/[^a-z0-9-]/g,"");return`https://www.umipedia.com/?poll=${encodeURIComponent(o||"oracle")}`}function ze(e=Date.now()){let o=Mt,t=Ze(o.roundId),n={[o.options[0].id]:0,[o.options[1].id]:0},r;t&&o.options.some(m=>m.id===t.choiceId)&&(r=t.choiceId,n[r]=1);let{tallies:i,percentages:c,totalVotes:d}=We(o.options,n),s=At(o,e),u=s.effectiveStatus==="closed"?Rt(o,i):void 0;return{roundId:o.roundId,title:o.title,subtitle:o.subtitle,startsAt:o.startsAt,endsAt:o.endsAt,status:s.effectiveStatus,options:o.options,tallies:i,percentages:c,totalVotes:d,...r?{viewerVote:r}:{},...u?{winnerId:u}:{},history:o.history}}function Gt(e,o,t){let n=Ze(e),r=!!n?.energyRewarded;if(!t||r){let d=K();return rt(e,{choiceId:o,votedAt:n?.votedAt??new Date().toISOString(),energyRewarded:r}),{rewardedNow:!1,gained:0,energy:d.energy,maxEnergy:N}}let i=K(),c=_t(1);return it({badge:"www:voter"}),rt(e,{choiceId:o,votedAt:new Date().toISOString(),energyRewarded:!0}),{rewardedNow:!0,gained:Math.max(0,c.energy-i.energy),energy:c.energy,maxEnergy:N}}async function to(e,o,t,n){let r=n??fetch,i=new AbortController,c=setTimeout(()=>i.abort(),t);try{return await r(e,{...o,signal:i.signal})}finally{clearTimeout(c)}}function $o(e){if(!e||typeof e!="object"||Array.isArray(e))return!1;let o=e;return typeof o.roundId=="string"&&o.roundId.trim().length>0&&typeof o.title=="string"&&Array.isArray(o.options)&&o.options.length===2&&typeof o.tallies=="object"&&o.tallies!==null}async function oo(e={}){let t=`${(e.apiBaseUrl??Jt()).replace(/\/+$/,"")}/v1/poll/active`;try{let n=await to(t,{method:"GET",credentials:"include",headers:{Accept:"application/json"}},Ao,e.customFetch);if(!n.ok)return{data:ze(),offline:!0};let r=await n.json();if(!$o(r))return{data:ze(),offline:!0};let{tallies:i,percentages:c,totalVotes:d}=We(r.options,r.tallies),s=Ze(r.roundId),u=new Set(r.options.map(T=>T.id)),m=typeof r.viewerVote=="string"&&u.has(r.viewerVote)?r.viewerVote:void 0,f=s&&u.has(s.choiceId)?s.choiceId:void 0,L=m??f;return m&&!s&&rt(r.roundId,{choiceId:m,votedAt:new Date().toISOString(),energyRewarded:!0}),{data:{...r,tallies:i,percentages:c,totalVotes:d,...L?{viewerVote:L}:{},history:Array.isArray(r.history)?r.history:[]},offline:!1}}catch{return{data:ze(),offline:!0}}}async function no(e){let{roundId:o,choiceId:t,currentState:n}=e,i=`${(e.apiBaseUrl??Jt()).replace(/\/+$/,"")}/v1/poll/vote`,c=e.turnstileToken?.trim()||"";try{let d={"Content-Type":"application/json",Accept:"application/json"};c&&(d["X-Turnstile-Token"]=c);let s=await to(i,{method:"POST",credentials:"include",headers:d,body:JSON.stringify({roundId:o,choiceId:t,...c?{turnstileToken:c}:{}})},Ro,e.customFetch);if(s.status===403)return{ok:!1,reason:"turnstile_required",message:"Complete the quick security check below to ignite your spark."};if(s.status===409)return{ok:!1,reason:"closed",message:"This voting round has concluded."};if(s.status===429)return{ok:!1,reason:"rate_limited",message:"Too many sparks at once\u2014please wait a moment and try again."};if(s.status===400)return{ok:!1,reason:"invalid",message:"Unable to match that world choice. Please refresh and try again."};if(!s.ok)throw new Error(`HTTP ${s.status}`);let u=await s.json(),m=u.viewerVote||u.choiceId||t,{tallies:f,percentages:L,totalVotes:T}=We(n.options,u.tallies??n.tallies),A=Gt(o,m,!!(u.energyRewarded&&!u.alreadyVoted));return{ok:!0,response:{...u,choiceId:m,viewerVote:m,tallies:f,percentages:L,totalVotes:T},offline:!1,energyOutcome:A}}catch{let d=Ze(o),s=!!d,u=d?.choiceId||t,m={...n.tallies};s||(m[u]=(m[u]??0)+1);let{tallies:f,percentages:L,totalVotes:T}=We(n.options,m),A=Gt(o,u,!s);return{ok:!0,response:{roundId:o,choiceId:u,viewerVote:u,status:n.status,tallies:f,percentages:L,totalVotes:T,alreadyVoted:s,energyRewarded:!s},offline:!0,energyOutcome:A}}}var Oo=new Set(["dino-stratum-coin","tea-steep-slider","coffee-roast-slider","webapp-era-morph","sound-wave-string","cosmic-orbit-preview","alchemy-distill-preview","oracle-star-preview","ocean-depth-preview"]),_o=[{id:"dino-mixer",emoji:"\u{1F9EC}",label:"Dear Dino \xB7 Evolution Mixer",url:"https://dino.umipedia.com/evolution-mixer/?from=www",featured:!0},{id:"dino",emoji:"\u{1F996}",label:"Dear Dino",url:"https://dino.umipedia.com/?from=www",featured:!1},{id:"webapp-evolution",emoji:"\u{1F310}",label:"WebApp Evolution",url:"https://webera.umipedia.com/?from=www",featured:!1},{id:"tea",emoji:"\u{1F375}",label:"Tea Chronicle",url:"https://tea.umipedia.com/?from=www",featured:!1},{id:"coffee",emoji:"\u2615",label:"Coffee Alchemy",url:"https://coffee.umipedia.com/?from=www",featured:!1}],Qe;function Do(){if(Qe!==void 0)return Qe;if(typeof window>"u"||!window.CSS?.supports?.("transition-behavior","allow-discrete")||!document.body)return!1;let e=document.createElement("div");return e.style.cssText="transition: display 1s allow-discrete !important; display: block;",document.body.appendChild(e),getComputedStyle(e).display,e.style.display="none",Qe=getComputedStyle(e).display==="block",e.remove(),Qe}function ao(){return!!(typeof window<"u"&&window.CSS?.supports?.("overlay","auto")&&Do())}function dt(){try{return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function w(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function No(e){let o=Date.parse(e);if(Number.isNaN(o))return"Open Now";let t=Math.ceil((o-Date.now())/(1440*60*1e3));if(t<=0)return"Voting Closed";if(t===1)return"Ends in 1 day";if(t<=14)return`${t}d left`;try{return`Ends ${new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}).format(new Date(o))}`}catch{return`${t}d left`}}function ct(e){let o=e.match(/(\d+)/);return o?`ROUND ${o[1].padStart(2,"0")}`:e.toUpperCase()}function ko(){if(typeof localStorage>"u")return!1;try{return localStorage.getItem(st)==="1"}catch{return!1}}function io(e){if(!(typeof localStorage>"u"))try{localStorage.setItem(st,e?"1":"0")}catch{}}function Wo(e,o,t){if(!e||dt())return;let n=e.getContext("2d");if(!n)return;let r=e.getBoundingClientRect();if(!r.width||!r.height)return;let i=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(r.width*i),e.height=Math.round(r.height*i),n.setTransform(i,0,0,i,0,0);let c=r.width*.5,d=r.height*.42,s=Array.from({length:44},(L,T)=>({angle:Math.PI*2*T/44+T%3*.08,radius:130+T%7*26,targetRadius:12+T%5*18,speed:.75+T%4*.16,size:1.8+T%3*1.1,color:T%3===0?"#ffffff":T%4===0?t:o,phase:T%6*.3})),u=performance.now(),m=920,f=L=>{let T=Math.min(1,(L-u)/m);n.clearRect(0,0,r.width,r.height);for(let A of s){let $,O;if(T<.48){let V=T/.48,W=V*V;$=A.radius*(1-W)+A.targetRadius*W,O=.35+.65*V}else{let V=(T-.48)/.52,W=1-Math.pow(1-V,3);$=A.targetRadius+W*(170*A.speed),O=Math.max(0,1-V)}let k=A.angle+T*1.8+A.phase*.2,Y=c+Math.cos(k)*$,Z=d+Math.sin(k)*$;n.globalAlpha=O,n.fillStyle=A.color,n.beginPath(),n.arc(Y,Z,A.size*(1-T*.35),0,Math.PI*2),n.fill()}n.globalAlpha=1,T<1?window.requestAnimationFrame(f):n.clearRect(0,0,r.width,r.height)};window.requestAnimationFrame(f)}function Ho(e,o){if(Oo.has(o.microToyType)){Ke(e,o.microToyType);return}e.innerHTML=`
    <div class="micro-toy-card poll-generic-preview" style="border-color: ${w(o.accentColor)}55">
      <div class="micro-toy-header">
        <span class="micro-toy-badge">${w(o.emoji)} ${w(o.categoryLabel||o.category)}</span>
      </div>
      <p class="dino-adaptation-note">${w(o.summary)}</p>
    </div>
  `}function ro(e){let{pillContainer:o,modalElement:t,onPollDataUpdated:n,onModalVisibilityChange:r}=e,i=ze(),c=!1,d=ko(),s=null,u=null,m=null,f=null,L=null,T=null,A=null,$=null,O=null,k=!1,Y=()=>{let g=typeof window<"u"?window:null;if($&&g?.turnstile?.remove)try{g.turnstile.remove($)}catch{}$=null;let h=t?.querySelector('[data-testid="poll-turnstile-slot"]');h&&(h.innerHTML="")},Z=()=>{if(typeof window>"u"||typeof document>"u"||!t?.open)return;if(!(!c&&i.status==="open"&&!i.viewerVote&&(!!i.turnstileRequired||k))){Y();return}let h=Zt();if(!h||!t.querySelector('[data-testid="poll-turnstile-slot"]')||$)return;let x=()=>{if(!t?.open||i.viewerVote||$)return;let _=window;if(!_.turnstile?.render)return;let D=t.querySelector('[data-testid="poll-turnstile-slot"]');if(D)try{$=_.turnstile.render(D,{sitekey:h,theme:"dark",appearance:"interaction-only",callback:G=>{if(A=G,O&&!u&&!i.viewerVote){let J=O;O=null,m=null,ve(J)}},"expired-callback":()=>{A=null},"error-callback":()=>{A=null}})}catch{}};if(window.turnstile?.render){x();return}let M=document.querySelector('script[src*="challenges.cloudflare.com/turnstile/v0/api.js"]');if(M){M.addEventListener("load",x,{once:!0});return}let P=document.createElement("script");P.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",P.async=!0,P.defer=!0,P.addEventListener("load",x,{once:!0}),document.head.appendChild(P)},V=async()=>{if(!(!t||!t.open)){if(!ao()&&!dt()){t.setAttribute("data-closing","");let g=t.getAnimations?t.getAnimations({subtree:!0}):[];if(g.length>0&&await Promise.race([Promise.allSettled(g.map(h=>h.finished)),new Promise(h=>setTimeout(h,420))]),!t.hasAttribute("data-closing"))return;t.removeAttribute("data-closing")}t.open&&t.close()}};if(t&&(t.addEventListener("cancel",g=>{!ao()&&!dt()&&(g.preventDefault(),V())}),t.addEventListener("close",()=>{t.removeAttribute("data-closing"),t.returnValue="",O=null,Y(),r?.(!1)}),typeof HTMLDialogElement<"u"&&!("closedBy"in HTMLDialogElement.prototype))){let g=!1,h=S=>{let x=t.getBoundingClientRect();return S.clientX<x.left||S.clientX>x.right||S.clientY<x.top||S.clientY>x.bottom};t.addEventListener("pointerdown",S=>{g=h(S)}),t.addEventListener("pointerup",S=>{g&&h(S)&&V(),g=!1})}let W=()=>{if(!o)return;let[g,h]=i.options,S=i.viewerVote?i.options.find(P=>P.id===i.viewerVote):void 0,x=i.status==="closed"?i.options.find(P=>P.id===i.winnerId)??g:void 0;if(o.style.setProperty("--pill-accent-a",g.accentColor),o.style.setProperty("--pill-accent-b",h.accentColor),o.classList.toggle("is-collapsed",d),o.setAttribute("data-poll-status",i.status),o.setAttribute("data-viewer-voted",i.viewerVote?"true":"false"),d){o.innerHTML=`
        <button
          type="button"
          class="poll-pill-expand-btn"
          data-testid="planet-poll-pill-expand"
          aria-label="Open Next World Vote"
        >
          <span class="poll-pill-orb" aria-hidden="true"></span>
          <span>\u2726 Vote</span>
        </button>
      `,o.querySelector('[data-testid="planet-poll-pill-expand"]')?.addEventListener("click",P=>{P.stopPropagation(),d=!1,io(!1),W(),ue()});return}let y=`\u2726 <span class="poll-pill-prefix">Next World Vote \xB7 </span><strong>${w(g.name)}</strong> <span class="poll-pill-vs">vs</span> <strong>${w(h.name)}</strong>`;x?y=`\u{1F451} <span class="poll-pill-prefix">Next World Crowned \xB7 </span><strong>${w(x.name)}</strong>`:S&&(y=`\u2726 Voted <strong>${w(S.name)}</strong><span class="poll-pill-prefix"> \xB7 View Live Standings</span>`);let M=i.totalVotes>0&&!c?`<span class="poll-pill-count" data-testid="planet-poll-pill-count">${i.totalVotes.toLocaleString("en-US")}</span>`:"";o.innerHTML=`
      <div class="poll-pill-shell">
        <button
          type="button"
          class="poll-pill-trigger"
          data-testid="planet-poll-pill-btn"
          aria-haspopup="dialog"
        >
          <span class="poll-pill-orb" aria-hidden="true"></span>
          <span class="poll-pill-label">${y}</span>
          ${M}
        </button>
        <button
          type="button"
          class="poll-pill-collapse-btn"
          data-testid="planet-poll-pill-collapse"
          aria-label="Collapse Next World Vote capsule"
          title="Minimize"
        >\u2013</button>
      </div>
    `,o.querySelector('[data-testid="planet-poll-pill-btn"]')?.addEventListener("click",P=>{P.stopPropagation(),ue()}),o.querySelector('[data-testid="planet-poll-pill-collapse"]')?.addEventListener("click",P=>{P.stopPropagation(),d=!0,io(!0),W()})},de=()=>{let[g,h]=i.options,S=i.percentages[g.id]??50,x=i.percentages[h.id]??50,y=!!i.viewerVote||i.status==="closed"||i.totalVotes>0,M="Cast your spark to reveal live global standings";if(c)M=i.viewerVote?`${S}% vs ${x}% \xB7 Preview Mode (saved on this device)`:"Preview Mode \xB7 Explore both worlds & save your favorite";else if(i.totalVotes>0){let P=i.totalVotes===1?"Explorer":"Explorers";M=`${S}% vs ${x}% \xB7 ${i.totalVotes.toLocaleString("en-US")} ${P} Voted`}else M="Be the first explorer to ignite a spark for this round!";return`
      <div class="poll-standings-head">
        <span class="poll-standings-side side-a" style="color:${w(g.accentColor)}">
          ${w(g.emoji)} ${w(g.name)}
          <strong data-testid="poll-pct-${w(g.id)}">${y?`${S}%`:"\u2014"}</strong>
        </span>
        <span class="poll-standings-side side-b" style="color:${w(h.accentColor)}">
          <strong data-testid="poll-pct-${w(h.id)}">${y?`${x}%`:"\u2014"}</strong>
          ${w(h.name)} ${w(h.emoji)}
        </span>
      </div>
      <div
        class="poll-standings-track"
        role="img"
        aria-label="${w(g.name)} ${S} percent versus ${w(h.name)} ${x} percent"
      >
        <div
          class="poll-standings-fill fill-a"
          style="width: ${y?S:50}%; background: linear-gradient(90deg, ${w(g.accentColor)}, ${w(g.accentColor)}cc);"
        ></div>
        <div
          class="poll-standings-fill fill-b"
          style="width: ${y?x:50}%; background: linear-gradient(90deg, ${w(h.accentColor)}cc, ${w(h.accentColor)});"
        ></div>
      </div>
      <p class="poll-standings-caption" data-testid="poll-standings-caption">${w(M)}</p>
    `},Be=()=>{let[g,h]=i.options,S=i.viewerVote||s||g.id,x=i.options.find(G=>G.id===S)??g,y=K(),M="";if(i.viewerVote)if(f?.rewardedNow){let G=f.gained>0?`\u26A1 +1 Star-Dust Energy charged (${f.energy}/${N}) \u2014 ready in any live world!`:`\u26A1 Star-Dust Energy is at full capacity (${f.energy}/${N}) \u2014 ready in any live world!`;M=`
          <div class="poll-energy-reward is-fresh" data-testid="poll-energy-reward" data-rewarded="true">
            ${w(G)}
          </div>
        `}else M=`
          <div class="poll-energy-reward" data-testid="poll-energy-reward" data-rewarded="saved">
            \u26A1 Passport Energy: ${y.energy}/${N} \xB7 Your spark is locked in for ${w(x.name)}
          </div>
        `;let P=m?`<div class="poll-transient-notice" data-testid="poll-transient-notice" role="status">${w(m)}</div>`:"",_=`\u{1F517} Copy Rally Link for ${x.name}`,D=x.id===g.id?h:g;return`
      ${P}
      ${M}
      <div class="poll-share-row">
        <button
          type="button"
          class="poll-share-btn"
          data-testid="poll-share-btn"
          data-share-id="${w(x.id)}"
          data-share-url="${w(Je(x.id))}"
          style="--share-accent: ${w(x.accentColor)}"
        >
          ${w(_)}
        </button>
        ${i.viewerVote?"":`<button
                type="button"
                class="poll-share-btn poll-share-btn-secondary"
                data-testid="poll-share-btn-alt"
                data-share-id="${w(D.id)}"
                data-share-url="${w(Je(D.id))}"
                style="--share-accent: ${w(D.accentColor)}"
              >
                \u{1F517} Rally for ${w(D.name)}
              </button>`}
      </div>
    `},te=()=>{let g=i.history??[];if(g.length===0)return`
        <details class="poll-history-details" data-testid="poll-history-section">
          <summary>\u2726 Past Winners Archive (Genesis Round)</summary>
          <p class="poll-history-empty">
            Round 01 is the inaugural UmiPedia World Vote\u2014the crowned champion will be enshrined here and enter active creation.
          </p>
        </details>
      `;let h=g.map(S=>{let x=S.launchStatus==="live"?"\u{1F7E2} Live Now":S.launchStatus==="announced"?"\u2726 Announced":"\u{1F6E0}\uFE0F In Development",y=S.launchUrl?`<a href="${w(S.launchUrl)}" class="poll-history-link">${w(S.winnerEmoji)} ${w(S.winnerName)}</a>`:`<span>${w(S.winnerEmoji)} ${w(S.winnerName)}</span>`;return`
          <li class="poll-history-item" style="--winner-accent: ${w(S.winnerAccentColor)}">
            <div class="poll-history-main">
              <span class="poll-history-round">${w(ct(S.roundId))}</span>
              <strong>${y}</strong>
              <span class="poll-history-domain">${w(S.winnerDomain)}</span>
            </div>
            <div class="poll-history-meta">
              <span>${S.winnerSharePercent}% (${S.totalVotes.toLocaleString("en-US")} votes)</span>
              <span class="poll-history-status">${x}</span>
            </div>
          </li>
        `}).join("");return`
      <details class="poll-history-details" data-testid="poll-history-section">
        <summary>\u{1F451} Past Winners Archive (${g.length})</summary>
        <ul class="poll-history-list">${h}</ul>
      </details>
    `},De=(g,h)=>{let S=i.status==="closed",x=S&&i.winnerId===g.id,y=i.viewerVote===g.id,M=!!(i.viewerVote&&i.viewerVote!==g.id),P=u===g.id;return S?x?{label:"\u{1F451} Crowned Next World \xB7 In Development",disabled:!0,variant:"is-winner"}:{label:"\u2726 Saved for a Future Round",disabled:!0,variant:"is-muted"}:P?{label:"\u2726 Igniting Spark...",disabled:!0,variant:"is-submitting"}:y?{label:`\u2713 Your Spark Lit \xB7 ${g.name}`,disabled:!0,variant:"is-voted"}:M?{label:`Voted for ${h.name}`,disabled:!0,variant:"is-muted"}:{label:`\u2726 Ignite Spark \xB7 Vote ${g.name}`,disabled:!1,variant:"is-action"}},ie=()=>{if(!t)return;let[g,h]=i.options,S=i.status==="closed",x=t.querySelector('[data-testid="poll-modal-eyebrow"]');x&&(x.textContent=S?`\u{1F451} NEXT WORLD CROWNED \xB7 ${ct(i.roundId)}`:`\u2726 NEXT WORLD DUEL \xB7 ${ct(i.roundId)}`);let y=t.querySelector('[data-testid="poll-modal-timing"]');y&&(y.textContent=S?"Voting Closed":No(i.endsAt));let M=t.querySelector('[data-testid="poll-standings"]');M&&(M.innerHTML=de(),M.classList.toggle("is-revealed",!!i.viewerVote||S||i.totalVotes>0));let P=t.querySelector('[data-testid="poll-post-vote-strip"]');P&&(P.innerHTML=Be(),be(P));let _=t.querySelector('[data-testid="poll-history-wrap"]');_&&(_.innerHTML=te()),i.options.forEach((D,G)=>{let J=G===0?h:g,U=t.querySelector(`[data-testid="poll-card-${D.id}"]`);if(!U)return;let we=s===D.id,re=i.viewerVote===D.id,Q=S&&i.winnerId===D.id;U.setAttribute("data-spotlight",we?"true":"false"),U.setAttribute("data-voted",re?"true":"false"),U.setAttribute("data-winner",Q?"true":"false"),U.classList.toggle("is-spotlight",we),U.classList.toggle("is-voted",re),U.classList.toggle("is-winner",Q);let X=U.querySelector(".poll-card-ribbon");X&&(Q?(X.textContent="\u{1F451} Crowned Next World",X.hidden=!1):re?(X.textContent="\u2713 Your Choice",X.hidden=!1):we?(X.textContent="\u2726 Rally Spotlight",X.hidden=!1):(X.textContent="",X.hidden=!0));let Se=U.querySelector(`[data-testid="poll-vote-btn-${D.id}"]`);if(Se){let Ce=De(D,J);Se.textContent=Ce.label,Se.disabled=Ce.disabled,Se.className=`poll-vote-btn ${Ce.variant}`}})},be=g=>{g.querySelectorAll("[data-share-id]").forEach(h=>{h.addEventListener("click",async()=>{let S=h.getAttribute("data-share-id")||i.options[0].id,x=Je(S),y=h.textContent||"\u{1F517} Copy Rally Link";h.setAttribute("data-copied-url",x);let M=!1;try{typeof navigator<"u"&&navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(x),M=!0)}catch{M=!1}if(!M&&typeof document<"u")try{let P=document.createElement("textarea");P.value=x,P.setAttribute("readonly",""),P.style.position="fixed",P.style.opacity="0",document.body.appendChild(P),P.select(),document.execCommand("copy"),P.remove(),M=!0}catch{M=!1}h.setAttribute("data-copied","true"),h.textContent=M?"\u2713 Rally Link Copied!":`\u{1F517} ${x}`,T&&clearTimeout(T),T=setTimeout(()=>{h.textContent=y,h.removeAttribute("data-copied")},2600)})})},ve=async g=>{if(u||i.status==="closed"||i.viewerVote)return;u=g,m=null,ie();let h=await no({roundId:i.roundId,choiceId:g,currentState:i,turnstileToken:A});if(u=null,!h.ok){if(m=h.message,h.reason==="closed")i={...i,status:"closed"};else if(h.reason==="turnstile_required"){k=!0,O=g,A=null;let y=typeof window<"u"?window:null;if($&&y?.turnstile?.reset)try{y.turnstile.reset($)}catch{Y()}Z()}W(),ie();return}O=null,k=!1,Y(),c=h.offline,f=h.energyOutcome,i={...i,status:h.response.status,tallies:h.response.tallies,percentages:h.response.percentages,totalVotes:h.response.totalVotes,viewerVote:h.response.viewerVote};let S=i.options.find(y=>y.id===i.viewerVote),x=i.options.find(y=>y.id!==i.viewerVote);if(S){Ee(S.id===i.options[0].id?261.63:329.63);let y=t?.querySelector(".poll-burst-canvas")??null;Wo(y,S.accentColor,x?.accentColor??"#fbbf24")}W(),ie(),n?.(i,c)},Ve=()=>{if(!t)return;let[g,h]=i.options;L=i.roundId;let S=i.options.map((y,M)=>{let _=De(y,M===0?h:g),D=(y.tags??[]).map(J=>`<span class="poll-tag">${w(J)}</span>`).join(""),G=y.categoryLabel||y.category;return`
          <article
            class="poll-candidate-card"
            data-testid="poll-card-${w(y.id)}"
            data-candidate-id="${w(y.id)}"
            style="--candidate-accent: ${w(y.accentColor)}; --candidate-glow: ${w(y.glowColor)}"
          >
            <div class="poll-card-ribbon" hidden></div>

            <div class="poll-card-header">
              <div class="poll-card-orb" aria-hidden="true">${w(y.emoji)}</div>
              <div class="poll-card-title-group">
                <div class="poll-card-meta-row">
                  <span class="poll-card-category">${w(G)}</span>
                  <span class="poll-card-domain">${w(y.domain)}</span>
                </div>
                <h2 class="poll-card-name">${w(y.name)}</h2>
              </div>
            </div>

            <p class="poll-card-tagline">${w(y.tagline)}</p>

            ${D?`<div class="poll-card-tags">${D}</div>`:""}

            <div
              class="poll-card-toy-slot"
              data-testid="poll-toy-slot-${w(y.id)}"
            ></div>

            <div class="poll-card-actions">
              <button
                type="button"
                class="poll-vote-btn ${_.variant}"
                data-testid="poll-vote-btn-${w(y.id)}"
                data-choice-id="${w(y.id)}"
                ${_.disabled?"disabled":""}
              >
                ${w(_.label)}
              </button>
            </div>
          </article>
        `}).join(""),x=_o.map(y=>`
        <a
          href="${y.url}"
          class="poll-live-world-chip ${y.featured?"is-featured":""}"
          data-testid="poll-live-link-${y.id}"
        >
          <span>${y.emoji}</span>
          <span>${w(y.label)}</span>
        </a>
      `).join("");t.innerHTML=`
      <div class="poll-duel-surface">
        <canvas class="poll-burst-canvas" aria-hidden="true"></canvas>

        <header class="poll-duel-header">
          <div class="poll-duel-header-copy">
            <div class="poll-duel-badges">
              <span class="poll-duel-eyebrow" data-testid="poll-modal-eyebrow"></span>
              <span class="poll-duel-timing" data-testid="poll-modal-timing"></span>
            </div>
            <h1 id="planet-duel-title" class="poll-duel-title">${w(i.title)}</h1>
            ${i.subtitle?`<p class="poll-duel-subtitle">${w(i.subtitle)}</p>`:""}
          </div>
          <button
            type="button"
            class="poll-duel-close-btn"
            data-testid="planet-duel-close"
            aria-label="Close Next World Vote"
            autofocus
          >\u2715</button>
        </header>

        <section
          class="poll-standings"
          data-testid="poll-standings"
          aria-live="polite"
        ></section>

        <section class="poll-duel-grid" aria-label="Candidate Worlds">
          ${S}
        </section>

        <div class="poll-turnstile-slot" data-testid="poll-turnstile-slot"></div>

        <section class="poll-post-vote-strip" data-testid="poll-post-vote-strip"></section>

        <div class="poll-history-wrap" data-testid="poll-history-wrap"></div>

        <footer class="poll-live-worlds" data-testid="poll-live-worlds">
          <span class="poll-live-worlds-label">Explore live worlds right now:</span>
          <div class="poll-live-worlds-row">${x}</div>
        </footer>
      </div>
    `,t.querySelector('[data-testid="planet-duel-close"]')?.addEventListener("click",y=>{y.stopPropagation(),V()}),i.options.forEach(y=>{let M=t.querySelector(`[data-testid="poll-toy-slot-${y.id}"]`);M&&Ho(M,y),t.querySelector(`[data-testid="poll-vote-btn-${y.id}"]`)?.addEventListener("click",_=>{_.stopPropagation(),ve(y.id)})}),ie()},ue=g=>{if(t){if(m=null,g){let h=lt(i.options,g);s=h?h.id:null}else s=null;L!==i.roundId?Ve():ie(),t.open||(typeof t.showModal=="function"?t.showModal():t.setAttribute("open",""),r?.(!0)),s&&t.querySelector(`[data-testid="poll-card-${s}"]`)?.scrollIntoView?.({behavior:"smooth",block:"nearest"}),Z()}},pe=async()=>{let g=await oo(),h=g.data.roundId!==i.roundId;return i=g.data,c=g.offline,W(),L!==null&&(h?(Y(),Ve()):ie()),t?.open&&Z(),n?.(i,c),i};return W(),{getState:()=>i,isOffline:()=>c,isModalOpen:()=>!!t?.open,openModal:ue,closeModal:V,refreshFromGateway:pe,isCandidateWorldId:g=>i.options.some(h=>h.id===g),resolveSpotlightFromQuery:g=>lt(i.options,g)?.id??null}}var zo="umipedia_intro_seen",Bo=200,Vo=1800,Fo=4200,Yo=3;function _e(){try{return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Uo(){try{typeof sessionStorage<"u"&&sessionStorage.setItem(zo,"1")}catch{}}function qo(e,o){if(!e||_e())return;let t=e.getContext("2d");if(!t)return;let n=Array.from({length:90},(m,f)=>({x:f*73%100/100,y:f*41%100/100,depth:.15+f*19%80/100,radius:.6+f*13%16/10,alpha:.22+f*29%68/100,hue:f%5===0?42:f%7===0?265:210})),r=window.innerWidth||1440,i=window.innerHeight||900,c=()=>{if(!e)return;let m=Math.min(window.devicePixelRatio||1,2);r=window.innerWidth||1440,i=window.innerHeight||900,e.width=Math.round(r*m),e.height=Math.round(i*m),t.setTransform(m,0,0,m,0,0)};c(),window.addEventListener("resize",c,{passive:!0});let d=0,s=0,u=()=>{s+=.008;let m=r,f=i,L=m*.5,T=f*.5,{panX:A,panY:$,collapseStage:O}=o();t.clearRect(0,0,m,f);for(let k of n){let Y=((k.x*m+A*k.depth*.25)%m+m)%m,Z=((k.y*f+$*k.depth*.25)%f+f)%f;if(O>0){let W=O===1?.08:O===2?.26:.75;Y+=(L-Y)*W,Z+=(T-Z)*W}let V=.65+.35*Math.sin(s*3+k.depth*12);t.fillStyle=`hsla(${k.hue}, 85%, 82%, ${(k.alpha*V).toFixed(3)})`,t.beginPath(),t.arc(Y,Z,k.radius*k.depth,0,Math.PI*2),t.fill()}d=window.requestAnimationFrame(u)};d=window.requestAnimationFrame(u),window.addEventListener("pagehide",()=>{d&&window.cancelAnimationFrame(d)},{once:!0})}function so(){Dt();let e={selectedWorldId:null,activeWormholeId:null,collapseStage:0,canvas:{panX:0,panY:0,zoom:1,vx:0,vy:0,targetPanX:null,targetPanY:null,targetZoom:null},wheelDiveProgress:0,wheelDecayTimerId:null,portalHoldTimerId:null,bigCrunchTimerId:null,collapseResetTimerId:null,collapseHoldTimerId:null,sparkTimerId:null,contentTimerId:null,steadyTimerId:null},o=Ht(),t=document.body,n=document.getElementById("genesis-overlay"),r=document.getElementById("entity"),i=document.getElementById("content"),c=document.getElementById("eclipse"),d=document.getElementById("init-btn"),s=document.getElementById("star-map-stage"),u=document.getElementById("orbital-perspective-plane"),m=document.getElementById("offscreen-beacons-layer"),f=document.getElementById("eclipse-core"),L=document.getElementById("canvas-whisper-hint"),T=document.getElementById("planet-poll-pill"),A=document.getElementById("planet-duel-modal"),$=document.getElementById("interstellar-starfield-canvas"),O=()=>{L?.classList.add("whisper-dismissed")};qo($,()=>({panX:e.canvas.panX,panY:e.canvas.panY,collapseStage:e.collapseStage}));let k=()=>{e.sparkTimerId!==null&&(clearTimeout(e.sparkTimerId),e.sparkTimerId=null),e.contentTimerId!==null&&(clearTimeout(e.contentTimerId),e.contentTimerId=null),e.steadyTimerId!==null&&(clearTimeout(e.steadyTimerId),e.steadyTimerId=null)},Y=()=>{e.collapseResetTimerId!==null&&(clearTimeout(e.collapseResetTimerId),e.collapseResetTimerId=null),e.collapseHoldTimerId!==null&&(clearTimeout(e.collapseHoldTimerId),e.collapseHoldTimerId=null),e.bigCrunchTimerId!==null&&(clearTimeout(e.bigCrunchTimerId),e.bigCrunchTimerId=null)},Z={dino:{xPercent:28,yPercent:30},"webapp-evolution":{xPercent:70,yPercent:36},tea:{xPercent:28,yPercent:50},coffee:{xPercent:70,yPercent:56},oracle:{xPercent:28,yPercent:70},ocean:{xPercent:72,yPercent:78}},V={dino:{xPercent:30,yPercent:27},tea:{xPercent:70,yPercent:27},"webapp-evolution":{xPercent:30,yPercent:73},coffee:{xPercent:70,yPercent:73},oracle:{xPercent:50,yPercent:14},ocean:{xPercent:50,yPercent:82.5}},W={mobile:[{xPercent:28,yPercent:70},{xPercent:72,yPercent:78}],desktop:[{xPercent:50,yPercent:14},{xPercent:50,yPercent:82.5}]},de=null,Be=()=>{let a=$e.filter(v=>v.isOnline).map(v=>({id:v.id,name:v.name,shortLabel:v.shortLabel,curiosityEmoji:v.curiosityEmoji,isOnline:!0,status:v.status,accentColor:v.orbitPosition.accentColor,glowColor:v.orbitPosition.glowColor,isVoteCandidate:!1,defaultOrbitPosition:{xPercent:v.orbitPosition.xPercent,yPercent:v.orbitPosition.yPercent}})),l=de?.getState();if(!l){let v=$e.filter(C=>!C.isOnline).map((C,E)=>({id:C.id,name:C.name,shortLabel:C.shortLabel,curiosityEmoji:C.curiosityEmoji,isOnline:!1,status:C.status,accentColor:C.orbitPosition.accentColor,glowColor:C.orbitPosition.glowColor,partnerAccentColor:E===0?"#06b6d4":"#c084fc",candidateSlot:E===0?0:1,isVoteCandidate:!0,defaultOrbitPosition:{xPercent:C.orbitPosition.xPercent,yPercent:C.orbitPosition.yPercent}}));return[...a,...v]}let[p,I]=l.options,b=l.options.map((v,C)=>{let E=C===0?0:1,q=C===0?I:p;return{id:v.id,name:v.name,shortLabel:v.shortLabel||v.name.toUpperCase(),curiosityEmoji:v.emoji,isOnline:!1,status:"upcoming",accentColor:v.accentColor,glowColor:v.glowColor,partnerAccentColor:q.accentColor,candidateSlot:E,isVoteCandidate:!0,isWinner:l.status==="closed"&&l.winnerId===v.id,isViewerChoice:l.viewerVote===v.id,defaultOrbitPosition:v.orbitPosition??(E===0?{xPercent:50,yPercent:18}:{xPercent:50,yPercent:84})}});return[...a,...b]},te=()=>typeof window<"u"&&(window.innerWidth||1440)<=768,De=()=>te()?{xPercent:50,yPercent:13}:{xPercent:50,yPercent:50},ie=a=>{let l=te();if("isVoteCandidate"in a&&a.isVoteCandidate&&a.candidateSlot!==void 0)return l?W.mobile[a.candidateSlot]:W.desktop[a.candidateSlot];let p="orbitPosition"in a?a.orbitPosition:a.defaultOrbitPosition;return l?Z[a.id]??p:V[a.id]??p},be=a=>{let l=De(),p=ie(a),I=e.collapseStage===1?.08:e.collapseStage===2?.22:e.collapseStage===3?.96:0;return{xPercent:+(p.xPercent+(l.xPercent-p.xPercent)*I).toFixed(2),yPercent:+(p.yPercent+(l.yPercent-p.yPercent)*I).toFixed(2)}},ve=0,Ve=a=>a<.78?"macro-orb-only":a>1.35?"orbital-closeup":"sector-label",ue=()=>{if(!m||!s||t.classList.contains("intro-active")||te()&&(e.selectedWorldId!==null||e.activeWormholeId!==null)){m&&(m.innerHTML="");return}let a=s.getBoundingClientRect();if(!a.width||!a.height)return;let{panX:l,panY:p,zoom:I}=e.canvas,b=a.width*.5,v=a.height*.5,C=32,E=66,q=[];for(let B of Be()){let se=ie(B),H=(se.xPercent-50)/100*a.width,R=(se.yPercent-50)/100*a.height,j=b+l+H*I,z=v+p+R*I;if(!(j<C||j>a.width-C||z<C||z>a.height-C))continue;let he=Math.atan2(z-v,j-b),ge=Math.max(E,Math.min(a.width-E,b+Math.cos(he)*(b-C))),ee=Math.max(C,Math.min(a.height-C,v+Math.sin(he)*(v-C)));for(let ae of q)Math.abs(ae.x-ge)<116&&Math.abs(ae.y-ee)<30&&(ee=Math.min(a.height-C,ae.y+32));q.push({x:ge,y:ee,world:B})}let F=q.map(({x:B,y:se,world:H})=>`
        <button
          type="button"
          class="offscreen-edge-beacon"
          data-testid="edge-beacon-${H.id}"
          data-beacon-world="${H.id}"
          style="left: ${B.toFixed(1)}px; top: ${se.toFixed(1)}px; --beacon-color: ${H.accentColor};"
          aria-label="Pan to ${H.name}"
        >
          <span class="beacon-pulse-dot" aria-hidden="true"></span>
          <span class="beacon-emoji" aria-hidden="true">${H.curiosityEmoji}</span>
          <span class="beacon-name">${H.shortLabel}</span>
        </button>
      `);m.innerHTML=F.join(""),m.querySelectorAll("[data-beacon-world]").forEach(B=>{B.addEventListener("click",se=>{se.stopPropagation();let H=B.getAttribute("data-beacon-world");H&&(de?.isCandidateWorldId(H)?pt(H):ut(H))})})},pe=()=>{let{panX:a,panY:l,zoom:p}=e.canvas,I=Ve(p);u&&(u.style.setProperty("--canvas-pan-x",`${a.toFixed(2)}px`),u.style.setProperty("--canvas-pan-y",`${l.toFixed(2)}px`),u.style.setProperty("--canvas-zoom",p.toFixed(3))),s&&(s.getAttribute("data-lod")!==I&&s.setAttribute("data-lod",I),s.setAttribute("data-camera-zoom",p.toFixed(2))),ue()},g=()=>{let a=e.canvas,l=!1;a.targetPanX!==null||a.targetPanY!==null||a.targetZoom!==null?_e()?(a.targetPanX!==null&&(a.panX=a.targetPanX),a.targetPanY!==null&&(a.panY=a.targetPanY),a.targetZoom!==null&&(a.zoom=a.targetZoom),a.targetPanX=null,a.targetPanY=null,a.targetZoom=null):(a.targetPanX!==null&&(a.panX+=(a.targetPanX-a.panX)*.18,Math.abs(a.targetPanX-a.panX)<.4?(a.panX=a.targetPanX,a.targetPanX=null):l=!0),a.targetPanY!==null&&(a.panY+=(a.targetPanY-a.panY)*.18,Math.abs(a.targetPanY-a.panY)<.4?(a.panY=a.targetPanY,a.targetPanY=null):l=!0),a.targetZoom!==null&&(a.zoom+=(a.targetZoom-a.zoom)*.2,Math.abs(a.targetZoom-a.zoom)<.008?(a.zoom=a.targetZoom,a.targetZoom=null):l=!0)):Math.hypot(a.vx,a.vy)>.18?(a.panX+=a.vx,a.panY+=a.vy,a.vx*=.92,a.vy*=.92,a.panX=Math.max(-950,Math.min(950,a.panX)),a.panY=Math.max(-720,Math.min(720,a.panY)),l=!0):(a.vx=0,a.vy=0),pe(),l?ve=window.requestAnimationFrame(g):ve=0},h=()=>{ve||(ve=window.requestAnimationFrame(g))},S=a=>{let l=a.zoom!==void 0?Number(Math.max(.45,Math.min(1.85,a.zoom)).toFixed(2)):void 0;if(a.immediate||_e()){a.panX!==void 0&&(e.canvas.panX=a.panX),a.panY!==void 0&&(e.canvas.panY=a.panY),l!==void 0&&(e.canvas.zoom=l),e.canvas.vx=0,e.canvas.vy=0,e.canvas.targetPanX=null,e.canvas.targetPanY=null,e.canvas.targetZoom=null,pe();return}e.canvas.vx=0,e.canvas.vy=0,a.panX!==void 0&&(e.canvas.targetPanX=a.panX),a.panY!==void 0&&(e.canvas.targetPanY=a.panY),l!==void 0&&(e.canvas.targetZoom=l),h()},x=!1,y=0,M=0,P=0,_=new Map,D=0;s?.addEventListener("pointerdown",a=>{if(t.classList.contains("intro-active"))return;let l=a.target;if(!(l?.closest("button")||l?.closest("a")||l?.closest("input")||l?.closest("select")||l?.closest('[role="button"]')||l?.closest(".world-preview-dock")||l?.closest(".bridge-discovery-card")||l?.closest(".planet-poll-pill")||l?.closest(".planet-duel-modal"))){if(_.set(a.pointerId,{x:a.clientX,y:a.clientY}),_.size===2){let p=Array.from(_.values());D=Math.hypot(p[1].x-p[0].x,p[1].y-p[0].y),x=!1;return}x=!0,y=a.clientX,M=a.clientY,P=0,e.canvas.vx=0,e.canvas.vy=0,e.canvas.targetPanX=null,e.canvas.targetPanY=null,e.canvas.targetZoom=null,s.classList.add("orbit-dragging")}}),window.addEventListener("pointermove",a=>{if(_.has(a.pointerId)&&_.set(a.pointerId,{x:a.clientX,y:a.clientY}),_.size===2&&s){let I=Array.from(_.values()),b=Math.hypot(I[1].x-I[0].x,I[1].y-I[0].y);if(D>8&&b>8){let v=s.getBoundingClientRect(),C=(I[0].x+I[1].x)*.5-(v.left+v.width*.5),E=(I[0].y+I[1].y)*.5-(v.top+v.height*.5),q=e.canvas.zoom,F=Number(Math.max(.45,Math.min(1.85,q*(b/D))).toFixed(2)),B=F/q;e.canvas.panX=C-(C-e.canvas.panX)*B,e.canvas.panY=E-(E-e.canvas.panY)*B,e.canvas.zoom=F,e.canvas.vx=0,e.canvas.vy=0,pe()}D=b;return}if(!x)return;let l=a.clientX-y,p=a.clientY-M;y=a.clientX,M=a.clientY,P+=Math.hypot(l,p),e.canvas.panX=Math.max(-950,Math.min(950,e.canvas.panX+l)),e.canvas.panY=Math.max(-720,Math.min(720,e.canvas.panY+p)),P>12&&O(),e.canvas.vx=e.canvas.vx*.35+l*.65,e.canvas.vy=e.canvas.vy*.35+p*.65,pe()});let G=a=>{if(_.delete(a.pointerId),_.size<2&&(D=0),!!x){if(x=!1,s?.classList.remove("orbit-dragging"),P<5&&(e.selectedWorldId!==null||e.activeWormholeId!==null)){e.selectedWorldId=null,e.activeWormholeId=null,xe(),oe(),ne(),te()&&S({panX:0,panY:0,zoom:1});return}Math.hypot(e.canvas.vx,e.canvas.vy)>.25&&h()}};window.addEventListener("pointerup",G),window.addEventListener("pointercancel",G),s?.addEventListener("dblclick",a=>{if(t.classList.contains("intro-active"))return;let l=a.target;l?.closest("button")||l?.closest(".world-preview-dock")||l?.closest(".bridge-discovery-card")||l?.closest(".planet-poll-pill")||l?.closest(".planet-duel-modal")||S({panX:0,panY:0,zoom:1})}),s?.addEventListener("wheel",a=>{if(t.classList.contains("intro-active")||a.target?.closest(".world-preview-dock")||a.target?.closest(".bridge-discovery-card")||a.target?.closest(".planet-poll-pill")||a.target?.closest(".planet-duel-modal"))return;a.preventDefault();let l=s.getBoundingClientRect(),p=a.clientX-(l.left+l.width*.5),I=a.clientY-(l.top+l.height*.5),b=e.canvas.zoom,v=a.deltaY<0?1.12:.89,C=Number(Math.max(.45,Math.min(1.85,b*v)).toFixed(2)),E=C/b;e.canvas.panX=p-(p-e.canvas.panX)*E,e.canvas.panY=I-(I-e.canvas.panY)*E,e.canvas.zoom=C,e.canvas.vx=0,e.canvas.vy=0,e.canvas.targetPanX=null,e.canvas.targetPanY=null,e.canvas.targetZoom=null,pe()},{passive:!1});let J=()=>{s&&s.setAttribute("data-collapse-stage",String(e.collapseStage)),f&&f.setAttribute("data-collapse-clicks",String(e.collapseStage))},U=a=>{for(let l of[s,f])l&&(a.lensingX!==void 0&&l.style.setProperty("--lensing-x",a.lensingX),a.lensingY!==void 0&&l.style.setProperty("--lensing-y",a.lensingY),a.diveScale!==void 0&&l.style.setProperty("--dive-scale",a.diveScale))},we=()=>{e.wheelDiveProgress=0,e.wheelDecayTimerId!==null&&(clearTimeout(e.wheelDecayTimerId),e.wheelDecayTimerId=null),e.portalHoldTimerId!==null&&(clearTimeout(e.portalHoldTimerId),e.portalHoldTimerId=null),d?.classList.remove("charging"),U({lensingX:"0px",lensingY:"0px",diveScale:"1"})},re=(a=!0)=>{k(),we(),r&&(r.style.animation="none",r.style.opacity="0"),i&&(i.classList.add("show-content"),a&&i.classList.add("steady-content")),n&&(n.classList.remove("genesis-warping"),n.classList.add("genesis-steady"),n.setAttribute("data-genesis-phase","steady"))},Q=()=>{k(),we(),Uo(),e.collapseStage=0,e.selectedWorldId=null,e.activeWormholeId=null,S({panX:0,panY:0,zoom:1,immediate:!0}),J(),me(),Te(),oe(),ne(),t.classList.remove("intro-active","big-crunch-active"),t.classList.add("canvas-sprouted"),L?.classList.remove("whisper-dismissed"),n&&(n.classList.add("genesis-dismissed"),n.setAttribute("aria-hidden","true"),n.setAttribute("data-genesis-phase","dismissed")),ue()},X=()=>{if(k(),Y(),we(),e.collapseStage=0,e.selectedWorldId=null,e.activeWormholeId=null,S({panX:0,panY:0,zoom:1,immediate:!0}),J(),me(),Te(),oe(),ne(),t.classList.remove("big-crunch-active","canvas-sprouted"),t.classList.add("intro-active"),n&&(n.classList.remove("genesis-dismissed","genesis-steady","genesis-warping"),n.removeAttribute("aria-hidden"),n.setAttribute("data-genesis-phase","animating")),i&&i.classList.remove("show-content","steady-content"),_e()){re();return}r&&(r.style.animation="none",r.offsetWidth),e.sparkTimerId=setTimeout(()=>{r&&(r.style.animation="sparkAnim 2.0s cubic-bezier(0.7, 0, 0.3, 1) forwards")},Bo),e.contentTimerId=setTimeout(()=>{i&&i.classList.add("show-content")},Vo),e.steadyTimerId=setTimeout(()=>{re(!1)},Fo)},Se=()=>{if(Y(),e.collapseStage=3,e.selectedWorldId=null,e.activeWormholeId=null,J(),me(),Te(),oe(),ne(),Ee(55),t.classList.add("big-crunch-active"),_e()){X();return}e.bigCrunchTimerId=setTimeout(()=>{X()},520)};n?.addEventListener("pointermove",a=>{if(!f||_e())return;let l=(a.clientX/(window.innerWidth||1)-.5)*14,p=(a.clientY/(window.innerHeight||1)-.5)*14;U({lensingX:`${l.toFixed(1)}px`,lensingY:`${p.toFixed(1)}px`})}),n?.addEventListener("click",a=>{a.target?.closest("#init-btn")||n.classList.contains("genesis-steady")||re()}),n?.addEventListener("wheel",a=>{if(!t.classList.contains("intro-active"))return;if(!n.classList.contains("genesis-steady")){re();return}let l=Math.abs(a.deltaY);if(l<4)return;e.wheelDiveProgress=Math.min(1,e.wheelDiveProgress+Math.max(.28,l/130));let p=1-e.wheelDiveProgress*.65;if(U({diveScale:p.toFixed(2)}),e.wheelDecayTimerId!==null&&clearTimeout(e.wheelDecayTimerId),e.wheelDiveProgress>=1){Q();return}e.wheelDecayTimerId=setTimeout(()=>{e.wheelDiveProgress=0,U({diveScale:"1"})},900)},{passive:!0}),d?.addEventListener("pointerdown",()=>{n?.classList.contains("genesis-steady")&&(d.classList.add("charging"),Ee(196),e.portalHoldTimerId!==null&&clearTimeout(e.portalHoldTimerId),e.portalHoldTimerId=setTimeout(()=>{Q()},460))});let Ce=()=>{d?.classList.remove("charging"),e.portalHoldTimerId!==null&&(clearTimeout(e.portalHoldTimerId),e.portalHoldTimerId=null)};d?.addEventListener("pointerup",Ce),d?.addEventListener("pointerleave",Ce),d?.addEventListener("pointercancel",Ce),d?.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation(),Q()}),c?.addEventListener("click",()=>{t.classList.contains("intro-active")&&n?.classList.contains("genesis-steady")&&Q()}),window.addEventListener("keydown",a=>{if(!de?.isModalOpen()){if(!t.classList.contains("intro-active")){a.key==="Escape"&&(e.selectedWorldId!==null||e.activeWormholeId!==null)&&(a.preventDefault(),e.selectedWorldId=null,e.activeWormholeId=null,xe(),oe(),ne(),te()&&S({panX:0,panY:0,zoom:1}));return}(a.key==="Escape"||a.key===" "||a.code==="Space"||a.key==="Enter")&&(a.preventDefault(),n&&!n.classList.contains("genesis-steady")?re():Q())}}),f?.addEventListener("click",a=>{if(t.classList.contains("intro-active")){n?.classList.contains("genesis-steady")&&Q();return}a.stopPropagation(),O(),e.collapseResetTimerId!==null&&(clearTimeout(e.collapseResetTimerId),e.collapseResetTimerId=null);let l=e.collapseStage+1;if(l>=Yo){Se();return}e.collapseStage=l,J(),me(),Te(),Ee(l===1?110:146.8),e.collapseResetTimerId=setTimeout(()=>{e.collapseStage=0,J(),me(),Te()},5e3)}),f?.addEventListener("pointerdown",()=>{t.classList.contains("intro-active")||(e.collapseHoldTimerId!==null&&clearTimeout(e.collapseHoldTimerId),f.classList.add("holding-singularity"),e.collapseHoldTimerId=setTimeout(()=>{f.classList.remove("holding-singularity"),Se()},1050))});let et=()=>{f?.classList.remove("holding-singularity"),e.collapseHoldTimerId!==null&&(clearTimeout(e.collapseHoldTimerId),e.collapseHoldTimerId=null)};f?.addEventListener("pointerup",et),f?.addEventListener("pointerleave",et),f?.addEventListener("pointercancel",et);let xe=()=>{let a=e.selectedWorldId?o.get(e.selectedWorldId):void 0,l=new Set(a?.connectedWorldIds??[]);document.querySelectorAll("#planet-nodes-layer [data-world-id]").forEach(p=>{let I=p.getAttribute("data-world-id"),b=I===e.selectedWorldId,v=e.selectedWorldId?b?"self":l.has(I)?"neighbor":"unconnected":"neutral";p.classList.toggle("selected",b),p.classList.remove("ego-neutral","ego-self","ego-neighbor","ego-unconnected"),p.classList.add(`ego-${v}`),p.setAttribute("data-ego-relation",v),p.setAttribute("aria-pressed",b?"true":"false")}),document.querySelectorAll("#wormhole-svg-layer .wormhole-thread-group").forEach(p=>{let I=p.getAttribute("data-wormhole-id"),b=p.getAttribute("data-from-world"),v=p.getAttribute("data-to-world"),C=I===e.activeWormholeId,E=!e.selectedWorldId||b===e.selectedWorldId||v===e.selectedWorldId;p.classList.toggle("active",C),p.classList.toggle("ego-active",E),p.classList.toggle("ego-dimmed",!E&&!C),p.setAttribute("data-ego-connected",E?"true":"false")}),document.querySelectorAll("#wormhole-svg-layer .genesis-lineage-trunk").forEach(p=>{let I=p.getAttribute("data-trunk-world"),b=e.selectedWorldId===I;p.classList.toggle("trunk-active",b)})},ut=a=>{if(O(),e.selectedWorldId=a,e.activeWormholeId=null,xe(),oe(),ne(),te()&&s){let l=Oe(a),p=s.getBoundingClientRect();if(l&&p.width&&p.height){let I=be(l),b=p.width*.5,v=p.height*.5,C=(I.xPercent-50)/100*p.width,E=(I.yPercent-50)/100*p.height,F=p.height*.22-v-E*e.canvas.zoom,B=-(C*e.canvas.zoom*.42);S({panX:Math.round(B),panY:Math.round(F)})}}},pt=a=>{O(),e.selectedWorldId=null,e.activeWormholeId=null,xe(),oe(),ne(),de?.openModal(a)},me=()=>{let a=document.getElementById("planet-nodes-layer");if(!a)return;let l=e.selectedWorldId?o.get(e.selectedWorldId):void 0,p=new Set(l?.connectedWorldIds??[]),I=de?.getState().status??"open";a.innerHTML=Be().map(b=>{let v=b.id===e.selectedWorldId,C=be(b),E=o.get(b.id)??{role:"isolated",degree:0},q=e.selectedWorldId?v?"self":p.has(b.id)?"neighbor":"unconnected":"neutral",F="LIVE";b.isOnline||(b.isWinner?F="\u{1F451} WINNER":I==="closed"?F="VAULT":b.isViewerChoice?F="\u2713 VOTED":b.isVoteCandidate?F="VOTE":F="PROTO");let B=b.isVoteCandidate?`node-vote-candidate${b.isWinner?" node-vote-winner":""}${b.isViewerChoice?" node-vote-chosen":""}`:"";return`
        <button
          type="button"
          class="planet-node ${v?"selected":""} ${b.isOnline?"node-online":"node-upcoming"} ${B} role-${E.role} ego-${q}"
          data-testid="planet-node-${b.id}"
          data-world-id="${b.id}"
          data-status="${b.status}"
          data-online="${b.isOnline?"true":"false"}"
          data-vote-candidate="${b.isVoteCandidate?"true":"false"}"
          data-topology-role="${E.role}"
          data-topology-degree="${E.degree}"
          data-ego-relation="${q}"
          style="left: ${C.xPercent}%; top: ${C.yPercent}%; --node-accent: ${b.accentColor}; --node-glow: ${b.glowColor}; --node-partner-accent: ${b.partnerAccentColor??b.accentColor};"
          aria-pressed="${v?"true":"false"}"
          aria-haspopup="${b.isVoteCandidate?"dialog":"false"}"
        >
          <span class="planet-orb">
            <span class="planet-orb-ring" aria-hidden="true"></span>
            ${b.isVoteCandidate?'<span class="planet-nebula-aura" aria-hidden="true"></span>':""}
            <span class="planet-core-dot" aria-hidden="true"></span>
            <span class="planet-emoji" aria-hidden="true">${b.curiosityEmoji}</span>
          </span>
          <span class="planet-meta">
            <span class="planet-status-dot" aria-hidden="true"></span>
            <strong class="planet-name">${b.name}</strong>
            <span class="planet-tier-tag">${F}</span>
          </span>
        </button>
      `}).join(""),a.querySelectorAll("[data-world-id]").forEach(b=>{b.addEventListener("click",v=>{v.stopPropagation();let C=b.getAttribute("data-world-id");if(C){if(b.getAttribute("data-vote-candidate")==="true"){pt(C);return}ut(C)}})})},Te=()=>{let a=document.getElementById("wormhole-svg-layer");if(!a)return;let l=s?.getBoundingClientRect(),p=Math.max(320,Math.round(l?.width||(typeof window<"u"?window.innerWidth:1440)||1440)),I=Math.max(480,Math.round(l?.height||(typeof window<"u"?window.innerHeight:900)||900));a.setAttribute("viewBox",`0 0 ${p} ${I}`),a.setAttribute("preserveAspectRatio","xMidYMid meet");let b=De(),v=+(b.xPercent/100*p).toFixed(1),C=+(b.yPercent/100*I).toFixed(1),E=te(),q=Math.round((E?52:78)+e.collapseStage*22),F=`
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
      <circle cx="${v}" cy="${C}" r="${q}" fill="url(#singularityWellGrad)" pointer-events="none" />
    `,B=$e.map(R=>{let j=o.get(R.id);if(!j||j.role==="isolated")return"";let z=be(R),Pe=+(z.xPercent/100*p).toFixed(1),he=+(z.yPercent/100*I).toFixed(1),ge=Pe-v,ee=he-C,ae=+(v+ge*(E?.14:.45)).toFixed(1),Le=+(C+ee*(E?.52:.12)).toFixed(1),Me=+(v+ge*(E?.88:.72)).toFixed(1),Ye=+(C+ee*(E?.56:.88)).toFixed(1),Ue=e.selectedWorldId===R.id;return`
        <path
          d="M ${v} ${C} C ${ae} ${Le}, ${Me} ${Ye}, ${Pe} ${he}"
          pathLength="100"
          class="genesis-lineage-trunk ${Ue?"trunk-active":""}"
          data-trunk-world="${R.id}"
          fill="none"
        />
      `}).join(""),se=[F,B];Ge.forEach((R,j)=>{let z=Oe(R.fromWorldId),Pe=Oe(R.toWorldId);if(!z||!Pe)return;let he=be(z),ge=be(Pe),ee=+(he.xPercent/100*p).toFixed(1),ae=+(he.yPercent/100*I).toFixed(1),Le=+(ge.xPercent/100*p).toFixed(1),Me=+(ge.yPercent/100*I).toFixed(1),Ye=(ee+Le)*.5,Ue=(ae+Me)*.5,mt=Le-ee,ft=Me-ae,Ne=Math.max(1,Math.hypot(mt,ft)),ye=-ft/Ne,le=mt/Ne,ht=Ye-v,gt=Ue-C,yt=Math.hypot(ht,gt),bt=ye*ht+le*gt;Math.abs(bt)>6?bt<0&&(ye=-ye,le=-le):j%2===1&&(ye=-ye,le=-le),E&&R.id==="wormhole-dino-tea"&&le>0&&(ye=-ye,le=-le);let vt=E?Ne*.14:yt<110?Math.max(Ne*.22,165-yt):Ne*.09,wt=Ye+ye*vt,St=Ue+le*vt,Ct=e.collapseStage===0?0:e.collapseStage===1?.38:.78,xt=+(wt+(v-wt)*Ct).toFixed(1),Tt=+(St+(C-St)*Ct).toFixed(1),tt=e.activeWormholeId===R.id,ot=!e.selectedWorldId||R.fromWorldId===e.selectedWorldId||R.toWorldId===e.selectedWorldId,qe=`M ${ee} ${ae} Q ${xt} ${Tt} ${Le} ${Me}`,It=+(.25*ee+.5*xt+.25*Le).toFixed(1),Et=+(.25*ae+.5*Tt+.25*Me).toFixed(1);se.push(`
        <g
          class="wormhole-thread-group ${tt?"active":""} ${ot?"ego-active":"ego-dimmed"}"
          data-wormhole-id="${R.id}"
          data-from-world="${R.fromWorldId}"
          data-to-world="${R.toWorldId}"
          data-ego-connected="${ot?"true":"false"}"
        >
          <path
            d="${qe}"
            class="wormhole-bezier-glow"
            fill="none"
          />
          <path
            d="${qe}"
            pathLength="100"
            class="wormhole-bezier-pulse ${tt||ot?"active":""}"
            fill="none"
          />
          <path
            d="${qe}"
            class="wormhole-bezier-line ${tt?"active":""}"
            data-testid="wormhole-line-${R.id}"
            data-wormhole-id="${R.id}"
            fill="none"
            tabindex="0"
            role="button"
            aria-label="${R.title}"
          />
          <path
            d="${qe}"
            class="wormhole-bezier-hit"
            data-wormhole-id="${R.id}"
            fill="none"
            aria-hidden="true"
          />
          <circle
            cx="${It}"
            cy="${Et}"
            r="6.5"
            class="wormhole-midpoint-halo"
            aria-hidden="true"
          />
          <circle
            cx="${It}"
            cy="${Et}"
            r="3"
            class="wormhole-midpoint-node"
            data-wormhole-id="${R.id}"
            aria-hidden="true"
          />
        </g>
      `)}),a.innerHTML=se.join("");let H=R=>{R&&(O(),e.activeWormholeId=R,e.selectedWorldId=null,xe(),ne(),oe())};a.querySelectorAll("[data-wormhole-id]").forEach(R=>{R.addEventListener("click",j=>{j.stopPropagation(),H(R.getAttribute("data-wormhole-id"))}),R.getAttribute("role")==="button"&&(R.addEventListener("keydown",j=>{let z=j;z.key==="Enter"?(z.preventDefault(),H(R.getAttribute("data-wormhole-id"))):z.key===" "&&z.preventDefault()}),R.addEventListener("keyup",j=>{let z=j;z.key===" "&&(z.preventDefault(),H(R.getAttribute("data-wormhole-id")))}))})},oe=()=>{let a=document.getElementById("bridge-discovery-card");if(!a)return;if(!e.activeWormholeId){a.hidden=!0,a.innerHTML="",t.classList.toggle("dock-open",!!e.selectedWorldId);return}let l=Wt(e.activeWormholeId);if(!l){a.hidden=!0,t.classList.toggle("dock-open",!!e.selectedWorldId);return}a.hidden=!1,t.classList.add("dock-open"),a.innerHTML=`
      <div class="bridge-card-header">
        <span class="bridge-card-badge">${l.badge}</span>
        <button
          type="button"
          class="bridge-card-close"
          data-testid="bridge-card-close"
          aria-label="Close Bridge Discovery Card"
        >
          \u2715
        </button>
      </div>
      <h3 class="bridge-card-title" data-testid="bridge-card-title">${l.title}</h3>
      <p class="bridge-card-story" data-testid="bridge-card-story">${l.evolutionaryTakeaway}</p>
      <div class="bridge-card-exits" data-testid="bridge-card-exits">
        ${l.exits.map(p=>{if(Oe(p.targetSite)?.isOnline)return`
          <a
            href="${p.url}"
            class="wormhole-exit-btn"
            data-testid="wormhole-exit-link"
            data-target-site="${p.targetSite}"
            ${p.item?`data-wormhole-item="${p.item}"`:""}
          >
            ${p.label}
          </a>
        `;let b=p.label.replace(/\s*→\s*$/,"");return`
          <span
            class="wormhole-exit-btn exit-upcoming"
            data-testid="wormhole-exit-link"
            data-target-site="${p.targetSite}"
            ${p.item?`data-wormhole-item="${p.item}"`:""}
            aria-disabled="true"
          >
            \u23F3 ${b} \xB7 Coming Soon
          </span>
        `}).join("")}
      </div>
    `,a.querySelector('[data-testid="bridge-card-close"]')?.addEventListener("click",p=>{p.stopPropagation(),e.activeWormholeId=null,xe(),oe()})},ne=()=>{let a=document.getElementById("world-preview-dock");if(!a)return;if(!e.selectedWorldId){a.hidden=!0,a.innerHTML="",t.classList.toggle("dock-open",!!e.activeWormholeId);return}let l=Oe(e.selectedWorldId);if(!l){a.hidden=!0,a.innerHTML="",t.classList.toggle("dock-open",!!e.activeWormholeId);return}a.hidden=!1,t.classList.add("dock-open");let p=kt(l.launchedAt),I='<span class="dock-status-pill status-pantheon">\u{1F7E2} Live</span>';!l.isOnline&&l.status==="proto_star"?I=`<span class="dock-status-pill status-proto-star">\u23F3 ${p.daysRemaining}d</span>`:l.isOnline||(I='<span class="dock-status-pill status-upcoming">\u2726 Vote Candidate</span>');let b=l.displayLocaleBadges.map(E=>`
        <span
          class="locale-badge ${E.isDefault?"default-locale":""} ${E.isRtl?"rtl-locale":""}"
          data-testid="locale-badge-${E.code}"
          data-locale-code="${E.code}"
          data-default-locale="${E.isDefault?"true":"false"}"
        >
          ${E.label}
        </span>
      `).join(""),v=l.isOnline?`
            <a
              href="${l.launchUrl}"
              class="launch-world-btn btn-live"
              data-testid="launch-world-btn"
              data-launch-world="${l.id}"
            >
              Enter ${l.name} (${l.domain}) \u2192
            </a>
        `:`
            <button
              type="button"
              class="launch-world-btn btn-upcoming"
              data-testid="launch-world-btn"
              data-launch-world="${l.id}"
              aria-disabled="true"
            >
              \u2726 Next World Vote Candidate \xB7 ${l.domain} (Play Preview Above)
            </button>
        `;a.innerHTML=`
      <div class="dock-card" data-active-world="${l.id}" style="--dock-accent: ${l.orbitPosition.accentColor}">
        <div class="dock-top-bar">
          <div>
            <div class="dock-domain-tag" data-testid="dock-domain-tag">${l.curiosityEmoji} ${l.domain}</div>
            <h2 class="dock-world-title" data-testid="dock-world-title">${l.name}</h2>
          </div>
          <div class="dock-top-controls">
            ${I}
            <button
              type="button"
              class="holo-pod-toggle-btn"
              data-testid="holo-pod-toggle-btn"
              aria-label="Close Summary Card"
            >\u2715</button>
          </div>
        </div>

        <div class="dock-collapsible-body">
          <p class="dock-hook-headline">${l.kidHookHeadline}</p>

          <div
            id="world-micro-toy-slot"
            class="world-micro-toy-slot"
            data-testid="world-micro-toy-container"
          ></div>

          <div class="dock-locales-section">
            <div class="locale-badges-wrap" data-testid="preview-locale-badges">
              ${b}
            </div>
          </div>

          <div class="dock-cta-row">
            ${v}
          </div>
        </div>
      </div>
    `,a.querySelector('[data-testid="holo-pod-toggle-btn"]')?.addEventListener("click",E=>{E.stopPropagation(),e.selectedWorldId=null,xe(),ne(),te()&&S({panX:0,panY:0,zoom:1})}),a.querySelector('[data-testid="launch-world-btn"][aria-disabled="true"]')?.addEventListener("click",E=>{E.preventDefault(),E.stopPropagation()});let C=a.querySelector("#world-micro-toy-slot");C&&Ke(C,l.microToyType)};window.addEventListener("resize",()=>{me(),Te(),ue()},{passive:!0});let fe=ro({pillContainer:T,modalElement:A,onPollDataUpdated:()=>{me(),ue()},onModalVisibilityChange:a=>{a&&O()}});de=fe,pe(),me(),Te(),oe(),ne();let Fe=eo();if(Fe){Q();let a=fe.resolveSpotlightFromQuery(Fe)??Fe;fe.openModal(a),fe.refreshFromGateway().then(()=>{if(fe.isModalOpen()){let l=fe.resolveSpotlightFromQuery(Fe);l&&fe.openModal(l)}})}else X(),fe.refreshFromGateway()}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>so()):so());export{Yo as BLACK_HOLE_COLLAPSE_THRESHOLD,Vo as CONTENT_REVEAL_DELAY_MS,Fo as GENESIS_STEADY_DELAY_MS,zo as INTRO_SEEN_SESSION_KEY,Bo as SPARK_START_DELAY_MS,so as initConstellationApp};
