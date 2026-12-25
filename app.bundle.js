var ze={name:"小窝派对",schemaVersion:1,storageKey:"cozy-nest-party.save.v1"},Ge={perPhotoRecord:{stars:5,coupons:1}},ue={maxSide:1280,jpegQuality:.82,maxInputBytes:25*1024*1024,dbName:"cozy-nest-party-photos",dbVersion:1,storeName:"photos"};var Ee=[{id:"plant",name:"龟背竹",price:5,kind:"tall",icon:"./assets/furniture/furniture-plant.svg",note:"给角落添一点绿意。"},{id:"table",name:"小边几",price:6,kind:"seat",icon:"./assets/furniture/furniture-table.svg",note:"放书和热茶刚刚好。"},{id:"lamp",name:"落地灯",price:8,kind:"tall",icon:"./assets/furniture/furniture-lamp.svg",note:"晚上亮起来会很暖。"},{id:"armchair",name:"单人沙发",price:10,kind:"seat",icon:"./assets/furniture/furniture-armchair.svg",note:"最适合发呆的座位。"},{id:"rug",name:"小地毯",price:12,kind:"rug",icon:"./assets/furniture/furniture-rug.svg",note:"让地板看起来软软的。"},{id:"bookshelf",name:"小书架",price:15,kind:"tall",icon:"./assets/furniture/furniture-bookshelf.svg",note:"把喜欢的书都放上去。"},{id:"mirror",name:"藤编穿衣镜",price:9,kind:"tall",icon:"./assets/furniture/furniture-mirror.svg",note:"出门前转一圈，看看今天有多好看。"},{id:"gramophone",name:"奶油留声机",price:14,kind:"tall",icon:"./assets/furniture/furniture-record.svg",note:"放一张旧唱片，窝里就有了音乐。"},{id:"beanbag",name:"莓果懒人沙发",price:11,kind:"seat",icon:"./assets/furniture/furniture-beanbag.svg",note:"陷进去就不想起来。"},{id:"pouf",name:"橘子软垫",price:7,kind:"seat",icon:"./assets/furniture/furniture-pouf.svg",note:"像一颗晒暖的橘子，坐下就放松。"},{id:"sunrug",name:"太阳花小毯",price:10,kind:"rug",icon:"./assets/furniture/furniture-sunrug.svg",note:"把一整个晴天铺在脚边。"},{id:"starrug",name:"云朵星星毯",price:16,kind:"rug",icon:"./assets/furniture/furniture-starrug.svg",note:"踩在软绵绵的夜空上。"}],tt=[{id:"tall-left",label:"左后",kind:"tall"},{id:"tall-right",label:"右后",kind:"tall"},{id:"seat-left",label:"左中",kind:"seat"},{id:"seat-right",label:"右中",kind:"seat"},{id:"rug",label:"地毯",kind:"rug"}],ts={tall:"高家具",seat:"桌椅",rug:"地毯"};function pe(e){return typeof e!="string"?null:Ee.find(t=>t.id===e)||null}function st(e){return typeof e!="string"?null:tt.find(t=>t.id===e)||null}function yt(e){return String(e).padStart(2,"0")}function fe(e=new Date){let t=e instanceof Date?e:new Date(e);return`${t.getFullYear()}-${yt(t.getMonth()+1)}-${yt(t.getDate())}`}function ot(e,t){let[a,l,n]=e.split("-").map(Number),w=new Date(a,l-1,n+t);return fe(w)}function ee(e){return JSON.parse(JSON.stringify(e))}function kt(e="id"){try{if(globalThis.crypto&&typeof globalThis.crypto.randomUUID=="function")return`${e}_${globalThis.crypto.randomUUID()}`}catch{}let t=Math.random().toString(36).slice(2,10);return`${e}_${Date.now().toString(36)}_${t}`}var Us=["周日","周一","周二","周三","周四","周五","周六"];function Ne(e=new Date){let t=e instanceof Date?e:new Date(e);return`${t.getMonth()+1}月${t.getDate()}日 \xB7 ${Us[t.getDay()]}`}function it(e){let t=new Date(e);return`${yt(t.getHours())}:${yt(t.getMinutes())}`}function ss(e){return!Number.isFinite(e)||e<=0?"":e<1024?`${e} B`:e<1024*1024?`${Math.round(e/1024)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}var Ws=/\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i;function nt(e){return e?typeof e.type=="string"&&e.type.startsWith("image/")?!0:typeof e.name=="string"&&Ws.test(e.name):!1}function Ke(e,t){let a=new Error(t);return a.code=e,a.userMessage=t,a}function Gs(e){return new Promise((t,a)=>{let l=URL.createObjectURL(e),n=new Image;n.onload=()=>{t({image:n,width:n.naturalWidth||n.width,height:n.naturalHeight||n.height,release:()=>URL.revokeObjectURL(l)})},n.onerror=()=>{URL.revokeObjectURL(l),a(Ke("DECODE_FAILED","这张照片打不开，请换一张 JPG / PNG / WebP 图片。"))},n.src=l})}async function ns(e){if(!e)throw Ke("NO_FILE","请选择一张照片。");if(!nt(e))throw Ke("NOT_IMAGE","请选择图片文件（JPG、PNG、WebP 等）。");if(Number.isFinite(e.size)&&e.size>ue.maxInputBytes)throw Ke("TOO_LARGE","这张照片太大了（超过 25MB），请换一张小一点的。");let t=null,a=()=>{};try{if(typeof createImageBitmap=="function")try{t=await createImageBitmap(e,{imageOrientation:"from-image"}),a=()=>{typeof t.close=="function"&&t.close()}}catch{t=null}if(!t){let G=await Gs(e);t=G.image,a=G.release}let l=t.width||t.naturalWidth||0,n=t.height||t.naturalHeight||0;if(!l||!n)throw Ke("DECODE_FAILED","这张照片打不开，请换一张 JPG / PNG / WebP 图片。");let w=Math.min(1,ue.maxSide/Math.max(l,n)),j=Math.max(1,Math.round(l*w)),L=Math.max(1,Math.round(n*w)),i=document.createElement("canvas");i.width=j,i.height=L;let b=i.getContext("2d");if(!b)throw Ke("ENCODE_FAILED","照片处理失败，请再试一次。");return b.fillStyle="#FFFDF8",b.fillRect(0,0,j,L),b.imageSmoothingEnabled=!0,b.imageSmoothingQuality="high",b.drawImage(t,0,0,j,L),{blob:await new Promise((G,_)=>{i.toBlob(z=>{z?G(z):_(Ke("ENCODE_FAILED","照片处理失败，请再试一次。"))},"image/jpeg",ue.jpegQuality)}),width:j,height:L}}finally{a()}}var Ve=new Map,At=null;function bt(){return typeof indexedDB>"u"?Promise.reject(new Error("当前浏览器不支持 IndexedDB")):(At||(At=new Promise((e,t)=>{let a=indexedDB.open(ue.dbName,ue.dbVersion);a.onupgradeneeded=()=>{let l=a.result;l.objectStoreNames.contains(ue.storeName)||l.createObjectStore(ue.storeName)},a.onsuccess=()=>e(a.result),a.onerror=()=>t(a.error||new Error("打开照片数据库失败")),a.onblocked=()=>t(new Error("照片数据库被其他页面占用"))})),At)}function Ks(e){return new Promise((t,a)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>a(e.error)})}async function rs(e,t){let l=(await bt()).transaction(ue.storeName,"readwrite");l.objectStore(ue.storeName).put(t,e),await new Promise((w,j)=>{l.oncomplete=()=>w(),l.onerror=()=>j(l.error),l.onabort=()=>j(l.error)})}async function Vs(e){let l=(await bt()).transaction(ue.storeName,"readonly").objectStore(ue.storeName);return Ks(l.get(e))}async function as(e){let a=(await bt()).transaction(ue.storeName,"readwrite");a.objectStore(ue.storeName).delete(e),await new Promise((l,n)=>{a.oncomplete=()=>l(),a.onerror=()=>n(a.error),a.onabort=()=>n(a.error)}),Ys(e)}async function os(){let t=(await bt()).transaction(ue.storeName,"readwrite");t.objectStore(ue.storeName).clear(),await new Promise((a,l)=>{t.oncomplete=()=>a(),t.onerror=()=>l(t.error),t.onabort=()=>l(t.error)});for(let[a,l]of Ve)URL.revokeObjectURL(l),Ve.delete(a)}function Ys(e){let t=Ve.get(e);t&&(URL.revokeObjectURL(t),Ve.delete(e))}async function is(e){if(Ve.has(e))return Ve.get(e);let t=await Vs(e);if(!t)return null;let a=URL.createObjectURL(t);return Ve.set(e,a),a}var Xs=1e3,Zs=64;function je(e,t=0){let a=Number(e);return!Number.isFinite(a)||a<0?t:Math.floor(a)}function Qs(){let e=new Map;return{getItem:t=>e.has(t)?e.get(t):null,setItem:(t,a)=>e.set(t,String(a)),removeItem:t=>e.delete(t)}}function en(){try{if(typeof window<"u"&&window.localStorage){let e="__cozy_storage_probe__";return window.localStorage.setItem(e,"1"),window.localStorage.removeItem(e),window.localStorage}}catch{}return Qs()}async function tn(e,t){let{blob:a}=await ns(t);await rs(e,a)}function cs(e={}){let t=e.storage||en(),a=typeof e.now=="function"?e.now:()=>new Date,l=e.photoSaver||tn,n=e.photoFetcher||(o=>is(o)),w=e.photoDeleter||(o=>as(o)),j=e.photoClearer||(()=>os()),L=new Set,i=Z();function b(){let o=a();return o instanceof Date?o:new Date(o)}function B(){return{version:ze.schemaVersion,date:fe(b()),resources:{stars:0,coupons:0},records:{},inventory:{unlocked:[],placed:[]},minigame:{active:!1,played:0,won:0},streak:{count:0,lastDate:null},settings:{}}}function G(o){let d=new Map(tt.map((u,v)=>[u.id,v]));return o.sort((u,v)=>(d.get(u.slotId)??999)-(d.get(v.slotId)??999))}function _(o){let d=o&&typeof o=="object"&&!Array.isArray(o)?o:{},u=new Set;if(Array.isArray(d.unlocked))for(let O of d.unlocked)pe(O)&&u.add(O);let v=Ee.filter(O=>u.has(O.id)).map(O=>O.id),x=[],N=new Set,C=new Set;if(Array.isArray(d.placed))for(let O of d.placed){if(!O||typeof O!="object")continue;let Y=pe(O.itemId),J=st(O.slotId);!Y||!J||!u.has(Y.id)||Y.kind===J.kind&&(N.has(Y.id)||C.has(J.id)||(x.push({itemId:Y.id,slotId:J.id}),N.add(Y.id),C.add(J.id)))}return{unlocked:v,placed:G(x)}}function z(o,d){if(!o||typeof o!="object"||Array.isArray(o))return d;let u=B();if(u.date=d.date,u.resources={stars:je(o.resources&&o.resources.stars,0),coupons:je(o.resources&&o.resources.coupons,0)},o.records&&typeof o.records=="object"&&!Array.isArray(o.records))for(let[v,x]of Object.entries(o.records)){if(!Array.isArray(x))continue;let N=[];for(let C of x){if(!C||typeof C!="object"||typeof C.id!="string")continue;let O=[];if(Array.isArray(C.stickers))try{O=ee(C.stickers)}catch{O=[]}N.push({id:C.id,photoId:typeof C.photoId=="string"?C.photoId:C.id,createdAt:Number.isFinite(Number(C.createdAt))?Number(C.createdAt):0,rewards:{stars:je(C.rewards&&C.rewards.stars,0),coupons:je(C.rewards&&C.rewards.coupons,0)},description:typeof C.description=="string"?C.description:"",stickers:O})}N.length&&(u.records[v]=N)}if(u.inventory=_(o.inventory),o.minigame&&typeof o.minigame=="object"&&(u.minigame={active:!!o.minigame.active,played:je(o.minigame.played,0),won:je(o.minigame.won,0)}),o.streak&&typeof o.streak=="object"&&(u.streak={count:je(o.streak.count,0),lastDate:typeof o.streak.lastDate=="string"?o.streak.lastDate:null}),o.settings&&typeof o.settings=="object")try{u.settings=ee(o.settings)}catch{u.settings={}}return u.version=ze.schemaVersion,u}function Z(){let o=B();try{let d=t.getItem(ze.storageKey);if(!d)return o;let u=JSON.parse(d),v=z(u,o);return v.date=fe(b()),v}catch(d){return console.warn("[store] 存档读取失败，使用空存档：",d),o}}function D(){try{return t.setItem(ze.storageKey,JSON.stringify(i)),!0}catch(o){return console.error("[store] 存档写入失败：",o),!1}}function $(){let o=ee(i);for(let d of Array.from(L))try{d(ee(o))}catch(u){console.error("[store] 订阅回调出错：",u)}}function re(o){return typeof o!="function"?()=>{}:(L.add(o),()=>L.delete(o))}function me(){return ee(i)}function U(){let o=fe(b());return i.date===o?!1:(i.date=o,!0)}function V(){return U()?(D(),$(),!0):!1}function W(o){return typeof o!="string"||!Array.isArray(i.records[o])?[]:ee(i.records[o])}function te(){return ee(i.records[fe(b())]||[])}async function ae(o){if(typeof o!="string"||!o)return null;try{return await n(o)}catch(d){return console.warn("[store] 读取照片失败：",d),null}}function y(o){for(let d of Object.values(i.records))if(Array.isArray(d)){for(let u=0;u<d.length;u+=1)if(d[u]&&d[u].id===o)return{list:d,index:u,record:d[u]}}return null}async function I(o){if(U(),!nt(o))return{ok:!1,code:"NOT_IMAGE",message:"请选择图片文件（JPG、PNG、WebP 等）。"};let d=kt("record");try{await l(d,o)}catch(C){return{ok:!1,code:C.code||"PHOTO_FAILED",message:C.userMessage||C.message||"照片处理失败，请换一张试试。"}}let u={stars:Ge.perPhotoRecord.stars,coupons:Ge.perPhotoRecord.coupons},v={id:d,photoId:d,createdAt:b().getTime(),rewards:u,description:"",stickers:[]},x=i.date,N=Array.isArray(i.records[x])?i.records[x].slice():null;if(Array.isArray(i.records[x])||(i.records[x]=[]),i.records[x].push(v),i.resources.stars+=u.stars,i.resources.coupons+=u.coupons,!D()){i.resources.stars-=u.stars,i.resources.coupons-=u.coupons,N===null?delete i.records[x]:i.records[x]=N;try{await w(d)}catch{}return{ok:!1,code:"SAVE_FAILED",message:"保存失败：浏览器存储空间可能不足，请释放一些空间后再试。"}}return $(),{ok:!0,record:ee(v),rewards:{...u}}}function F(o={}){U();let d=je(o.stars,0),u=je(o.coupons,0);if(!d&&!u)return{ok:!0,resources:ee(i.resources)};let v={...i.resources};return i.resources.stars+=d,i.resources.coupons+=u,D()?($(),{ok:!0,resources:ee(i.resources)}):(i.resources=v,{ok:!1,code:"SAVE_FAILED",message:"保存失败，请重试。"})}function S(o=1){U();let d=je(o,0);return d<=0?{ok:!1,code:"INVALID_AMOUNT",message:"消耗数量无效。"}:i.resources.stars<d?{ok:!1,code:"INSUFFICIENT_STARS",message:"星星不够。"}:(i.resources.stars-=d,D()?($(),{ok:!0,resources:ee(i.resources)}):(i.resources.stars+=d,{ok:!1,code:"SAVE_FAILED",message:"保存失败，请重试。"}))}function E(o=1){U();let d=je(o,0);return d<=0?{ok:!1,code:"INVALID_AMOUNT",message:"消耗数量无效。"}:i.resources.coupons<d?{ok:!1,code:"INSUFFICIENT_COUPONS",message:"游玩券不够。"}:(i.resources.coupons-=d,D()?($(),{ok:!0,resources:ee(i.resources)}):(i.resources.coupons+=d,{ok:!1,code:"SAVE_FAILED",message:"保存失败，请重试。"}))}function M(o){U();let d=pe(o);if(!d)return{ok:!1,code:"UNKNOWN_ITEM",message:"没有这件家具。"};if(i.inventory.unlocked.includes(d.id))return{ok:!1,code:"ALREADY_OWNED",message:`已经拥有「${d.name}」了。`};if(i.resources.stars<d.price)return{ok:!1,code:"INSUFFICIENT_STARS",message:`星星不够，还差 ${d.price-i.resources.stars} 颗。`};let u=i.resources.stars,v=i.inventory.unlocked.slice();return i.resources.stars-=d.price,i.inventory.unlocked.push(d.id),i.inventory.unlocked=Ee.filter(x=>i.inventory.unlocked.includes(x.id)).map(x=>x.id),D()?($(),{ok:!0,item:ee(d),price:d.price,resources:ee(i.resources),inventory:ee(i.inventory)}):(i.resources.stars=u,i.inventory.unlocked=v,{ok:!1,code:"SAVE_FAILED",message:"保存失败，请重试。"})}function A(o,d){U();let u=pe(o);if(!u)return{ok:!1,code:"UNKNOWN_ITEM",message:"没有这件家具。"};let v=st(d);if(!v)return{ok:!1,code:"UNKNOWN_SLOT",message:"这个位置不存在。"};if(!i.inventory.unlocked.includes(u.id))return{ok:!1,code:"NOT_OWNED",message:"还没有这件家具，先去商店买下来吧。"};if(u.kind!==v.kind)return{ok:!1,code:"SLOT_MISMATCH",message:`这里放不下「${u.name}」，换一个位置试试。`};let x=i.inventory.placed.find(Y=>Y.itemId===u.id)||null;if(x&&x.slotId===v.id)return{ok:!0,itemId:u.id,slotId:v.id,unchanged:!0,replacedItemId:null,movedFromSlotId:null,placed:ee(i.inventory.placed),inventory:ee(i.inventory)};let N=i.inventory.placed.find(Y=>Y.slotId===v.id&&Y.itemId!==u.id)||null,C=i.inventory.placed.slice(),O=i.inventory.placed.filter(Y=>Y.itemId!==u.id&&Y.slotId!==v.id);return O.push({itemId:u.id,slotId:v.id}),i.inventory.placed=G(O),D()?($(),{ok:!0,itemId:u.id,slotId:v.id,unchanged:!1,replacedItemId:N?N.itemId:null,movedFromSlotId:x?x.slotId:null,placed:ee(i.inventory.placed),inventory:ee(i.inventory)}):(i.inventory.placed=C,{ok:!1,code:"SAVE_FAILED",message:"保存失败，请重试。"})}function H(o){U();let d=pe(o);if(!d)return{ok:!1,code:"UNKNOWN_ITEM",message:"没有这件家具。"};let u=i.inventory.placed.slice(),v=i.inventory.placed.filter(x=>x.itemId!==d.id);return v.length===u.length?{ok:!1,code:"NOT_PLACED",message:"这件家具现在没有摆在房间里。"}:(i.inventory.placed=v,D()?($(),{ok:!0,itemId:d.id,placed:ee(i.inventory.placed),inventory:ee(i.inventory)}):(i.inventory.placed=u,{ok:!1,code:"SAVE_FAILED",message:"保存失败，请重试。"}))}function q(o,d={}){U();let u=y(o);if(!u)return{ok:!1,code:"NOT_FOUND",message:"没有找到这条记录。"};let v=u.record,x={...v};if(Object.prototype.hasOwnProperty.call(d,"description")){if(typeof d.description!="string")return{ok:!1,code:"INVALID_DESCRIPTION",message:"描述必须是文字。"};x.description=d.description.slice(0,Xs)}if(Object.prototype.hasOwnProperty.call(d,"stickers")){if(!Array.isArray(d.stickers))return{ok:!1,code:"INVALID_STICKERS",message:"贴纸数据必须是数组。"};try{x.stickers=ee(d.stickers).slice(0,Zs)}catch{return{ok:!1,code:"INVALID_STICKERS",message:"贴纸数据格式不正确。"}}}return u.list[u.index]=x,D()?($(),{ok:!0,record:ee(x)}):(u.list[u.index]=v,{ok:!1,code:"SAVE_FAILED",message:"保存失败，请重试。"})}function m(){let o=fe(b()),d=C=>Array.isArray(i.records[C])&&i.records[C].length>0,u=d(o),v=u?o:ot(o,-1),x=0;for(;d(v);)x+=1,v=ot(v,-1);let N=Object.keys(i.records).filter(d).sort();return{current:x,todayChecked:u,lastCheckinDate:N.length?N[N.length-1]:null,totalDays:N.length}}async function h(){try{t.removeItem(ze.storageKey)}catch(o){console.warn("[store] 清除存档失败：",o)}try{await j()}catch(o){console.warn("[store] 清除照片失败：",o)}return i=B(),D(),$(),{ok:!0}}function getStreakRewardStatus() {
  const info = m();
  const current = Math.max(0, Math.floor(Number(info.current) || 0));
  const cycleLength = 7;
  const schedule = [
    { day: 3, stars: 2, coupons: 0 },
    { day: 5, stars: 0, coupons: 1 },
    { day: 7, stars: 3, coupons: 1 }
  ];
  if (!current) {
    return {
      current: 0,
      cycle: 1,
      cycleDay: 0,
      cycleStart: null,
      cycleKey: null,
      milestones: schedule.map((item) => Object.assign({}, item, { state: "locked" }))
    };
  }
  const todayKey = fe(b());
  let runStart = info.todayChecked ? todayKey : ot(todayKey, -1);
  for (let step = 1; step < current; step += 1) runStart = ot(runStart, -1);
  const cycle = Math.floor((current - 1) / cycleLength) + 1;
  const cycleDay = ((current - 1) % cycleLength) + 1;
  const cycleStart = ot(runStart, (cycle - 1) * cycleLength);
  const cycleKey = cycleStart + "#" + cycle;
  const settings = i.settings && typeof i.settings === "object" ? i.settings : {};
  const rewardState = settings.streakRewards && typeof settings.streakRewards === "object" ? settings.streakRewards : {};
  const claims = rewardState.claims && typeof rewardState.claims === "object" && rewardState.claims[cycleKey] && typeof rewardState.claims[cycleKey] === "object" ? rewardState.claims[cycleKey] : {};
  const milestones = schedule.map((item) => Object.assign({}, item, {
    state: claims[String(item.day)] ? "claimed" : cycleDay >= item.day ? "claimable" : "locked"
  }));
  return { current, cycle, cycleDay, cycleStart, cycleKey, milestones };
}

function claimStreakReward(day) {
  U();
  const want = Number(day);
  if (!Number.isInteger(want)) {
    return { ok: false, code: "INVALID_REWARD", message: "没有这个档位的奖励。" };
  }
  const status = getStreakRewardStatus();
  const item = status.milestones.find((entry) => entry.day === want);
  if (!item) {
    return { ok: false, code: "UNKNOWN_REWARD", message: "没有这个档位的奖励。" };
  }
  if (item.state === "claimed") {
    return { ok: false, code: "ALREADY_CLAIMED", message: "这份奖励已经领取过了。" };
  }
  if (item.state !== "claimable") {
    return { ok: false, code: "NOT_CLAIMABLE", message: "还差 " + Math.max(0, want - status.cycleDay) + " 天，再坚持一下就能领啦。" };
  }
  if (!status.cycleKey) {
    return { ok: false, code: "NOT_CLAIMABLE", message: "还没有可以领取的奖励。" };
  }

  const previousSettings = ee(i.settings || {});
  const previousStars = i.resources.stars;
  const previousCoupons = i.resources.coupons;
  if (!i.settings || typeof i.settings !== "object" || Array.isArray(i.settings)) i.settings = {};
  if (!i.settings.streakRewards || typeof i.settings.streakRewards !== "object" || Array.isArray(i.settings.streakRewards)) i.settings.streakRewards = {};
  if (!i.settings.streakRewards.claims || typeof i.settings.streakRewards.claims !== "object" || Array.isArray(i.settings.streakRewards.claims)) i.settings.streakRewards.claims = {};
  if (!i.settings.streakRewards.claims[status.cycleKey] || typeof i.settings.streakRewards.claims[status.cycleKey] !== "object") {
    i.settings.streakRewards.claims[status.cycleKey] = {};
  }
  i.settings.streakRewards.claims[status.cycleKey][String(want)] = {
    stars: item.stars,
    coupons: item.coupons,
    claimedAt: Date.now()
  };
  i.resources.stars += item.stars;
  i.resources.coupons += item.coupons;

  if (!D()) {
    i.settings = previousSettings;
    i.resources.stars = previousStars;
    i.resources.coupons = previousCoupons;
    return { ok: false, code: "SAVE_FAILED", message: "保存失败，请重试。" };
  }
  $();
  return {
    ok: true,
    day: want,
    reward: { day: want, stars: item.stars, coupons: item.coupons, cycle: status.cycle },
    resources: ee(i.resources),
    inventory: ee(i.inventory)
  };
}

return{getState:me,subscribe:re,refreshDate:V,getTodayRecords:te,getRecordsByDate:W,getPhotoUrl:ae,addPhotoRecord:I,grantReward:F,spendStars:S,spendCoupons:E,buyItem:M,placeItem:A,removePlacement:H,updateJournal:q,getStreakInfo:m,getStreakRewardStatus:getStreakRewardStatus,claimStreakReward:claimStreakReward,resetAll:h}}var He=cs();function ct(e,t,a,l){return`
    <a class="menu-item" href="#/${e}" data-menu="${e}">
      <span class="menu-icon ${a}"><img src="./assets/icons/${t}.svg" alt=""></span>
      <span class="menu-label">${l}</span>
    </a>`}var ls={title:"主界面",styles:["./src/features/home.css"],mount(e,{store:t}){let a=!1;e.innerHTML=`
      <div class="home-page">
        <section class="home-hero" aria-labelledby="homeTitle">
          <p class="eyebrow">主界面 \xB7 HOME</p>
          <h1 id="homeTitle">今天，想去哪里？</h1>
          <p class="home-sub">拍下一件生活里的小事，或者回小窝坐坐。点一个图标，就可以出发。</p>
          <div class="home-meta">
            <span class="home-meta-chip" id="homeDate"></span>
            <span class="home-meta-chip home-meta-count">今天已收下 <span id="homeTodayCount">0</span> 张照片</span>
          </div>
        </section>

        <nav class="home-menu" aria-label="功能入口">
          ${ct("checkin","menu-checkin","menu-tint-checkin","打卡")}
          ${ct("room","menu-room","menu-tint-room","小窝")}
          ${ct("minigame","menu-minigame","menu-tint-game","小游戏")}
          ${ct("journal","menu-journal","menu-tint-journal","手账")}
          ${ct("streak","menu-streak","menu-tint-streak","连续奖励")}
        </nav>

        <p class="home-hint">进入功能页后，点页面上方的「退出」就能回到这里。</p>
      </div>
    `;let l=e.querySelector("#homeDate"),n=e.querySelector("#homeTodayCount");function w(){a||(l&&(l.textContent=Ne(new Date)),n&&(n.textContent=String(t.getTodayRecords().length)))}let j=t.subscribe(w);return w(),()=>{a=!0,j()}}};var sn=`
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 8.5h3l1.4-2.2h7.2L17 8.5h3a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z"/>
    <circle cx="12" cy="13.4" r="3.2"/>
  </svg>`,nn=`
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="3.5" y="4.5" width="17" height="15" rx="3"/>
    <circle cx="8.8" cy="9.4" r="1.4"/>
    <path d="m4.5 17 4.4-4.1 3.3 3 2.2-2 4.4 4"/>
  </svg>`,rn=[{x:-92,y:-92,r:-130,delay:40,color:"#f3c978",size:10,shape:"dot"},{x:118,y:-96,r:110,delay:20,color:"#e98b7c",size:9,shape:"dot"},{x:-152,y:-26,r:-190,delay:70,color:"#9db89a",size:9,shape:"bar"},{x:154,y:-22,r:160,delay:60,color:"#f3c978",size:9,shape:"dot"},{x:-138,y:58,r:-95,delay:20,color:"#e98b7c",size:9,shape:"ring"},{x:142,y:56,r:120,delay:50,color:"#a8c7cf",size:8,shape:"dot"},{x:-74,y:98,r:-150,delay:90,color:"#f3c978",size:8,shape:"dot"},{x:82,y:102,r:140,delay:80,color:"#e98b7c",size:9,shape:"ring"},{x:-42,y:-126,r:-70,delay:110,color:"#a8c7cf",size:8,shape:"dot"},{x:46,y:-128,r:75,delay:100,color:"#9db89a",size:8,shape:"bar"},{x:-168,y:20,r:-160,delay:40,color:"#e68a63",size:7,shape:"dot"},{x:172,y:20,r:170,delay:30,color:"#f3c978",size:9,shape:"ring"},{x:-106,y:88,r:-110,delay:110,color:"#9db89a",size:7,shape:"dot"},{x:112,y:92,r:100,delay:100,color:"#f3c978",size:8,shape:"dot"},{x:4,y:120,r:15,delay:120,color:"#e98b7c",size:7,shape:"dot"},{x:-122,y:-68,r:-110,delay:0,color:"#f3c978",size:8,shape:"bar"}];function vt(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var ds={title:"照片打卡",styles:["./src/features/checkin.css"],mount(e,{store:t,toast:a}){let l=Ge.perPhotoRecord,n=null,w=null,j=!1,L="",i=!1,b=0,B=0,G=()=>{},_=null;e.innerHTML=`
      <div class="checkin-page">
        <section class="checkin-hero" aria-label="照片打卡介绍">
          <div class="hero-copy">
            <p class="eyebrow">第 1 批 \xB7 照片打卡</p>
            <h1>把今天，<span class="accent">拍进小窝里。</span></h1>
            <p class="hero-sub">不用写字，也不用分类。拍下今天做过的一件小事，照片留在本机，星星和游玩券会放进你的小窝。</p>
            <div class="hero-chips">
              <span class="chip chip-date" id="ciDate"></span>
              <span class="chip chip-reward">每条 +${l.stars} 星星 \xB7 +${l.coupons} 游玩券</span>
            </div>
          </div>
          <div class="hero-doodle" aria-hidden="true">
            <div class="doodle-card">
              <div class="doodle-photo">
                <span class="doodle-hill"></span>
                <span class="doodle-leaf"></span>
              </div>
              <div class="doodle-caption">今天，也收下一点生活。</div>
            </div>
            <span class="doodle-star"><img src="./assets/icons/icon-star.svg" alt=""></span>
            <span class="doodle-coupon"><img src="./assets/icons/icon-coupon.svg" alt=""></span>
          </div>
        </section>

        <div class="checkin-grid">
          <section class="card upload-card" aria-labelledby="uploadTitle">
            <div class="card-head">
              <div>
                <p class="section-kicker">今天的打卡</p>
                <h2 id="uploadTitle">上传一张照片</h2>
              </div>
              <span class="privacy-badge">仅存本机</span>
            </div>
            <div class="upload-zone" id="uploadZone"></div>
            <p class="upload-error" id="uploadError" role="alert" hidden></p>
            <p class="upload-note">从手机相册或电脑里选一张照片；照片压缩后保存在当前浏览器里，不会上传服务器。清除浏览器数据会删除照片。</p>
            <input class="visually-hidden" id="ciGalleryInput" type="file" accept="image/*" aria-label="从相册或文件中选择照片">
          </section>

          <section class="card today-card" aria-labelledby="todayTitle">
            <div class="today-head">
              <div>
                <p class="section-kicker">今天收下的小事</p>
                <h2 id="todayTitle">今天的照片</h2>
              </div>
              <span class="count-pill" id="todayCount">0 条</span>
            </div>
            <div class="record-list" id="todayList" aria-live="polite"></div>
          </section>
        </div>
      </div>
    `;let z=e.querySelector("#ciDate"),Z=e.querySelector("#uploadZone"),D=e.querySelector("#uploadError"),$=e.querySelector("#todayCount"),re=e.querySelector("#todayList"),me=e.querySelector("#ciGalleryInput");function U(m){L=m||"",D&&(D.textContent=L,D.hidden=!L)}function V(){if(!Z)return;if(!n){Z.innerHTML=`
          <div class="upload-empty">
            <div class="upload-icon">${sn}</div>
            <h3>选一张照片，收进小窝里</h3>
            <p class="upload-sub">任何日常都可以：一顿饭、一段路、一本书、一盆绿植。</p>
            <div class="choose-actions">
              <button type="button" class="btn btn-ghost" data-action="gallery">从相册选择</button>
            </div>
            <p class="upload-hint">支持 JPG / PNG / WebP 等常见格式</p>
          </div>`;return}let m=n.name||"照片";Z.innerHTML=`
        <div class="upload-preview">
          <div class="preview-frame">
            <img src="${w}" alt="待上传的照片预览">
            ${j?'<span class="preview-busy" role="status">正在收进小窝…</span>':""}
          </div>
          <div class="preview-meta">
            <div class="preview-file">
              <strong title="${vt(m)}">${vt(m)}</strong>
              <span>${vt(ss(n.size))}</span>
            </div>
            <div class="preview-actions">
              <button type="button" class="btn btn-ghost btn-sm" data-action="cancel" ${j?"disabled":""}>取消</button>
              <button type="button" class="btn btn-primary btn-sm" data-action="confirm" ${j?"disabled":""}>${j?"正在收进小窝…":"确认打卡"}</button>
            </div>
          </div>
        </div>`}function W(){w&&(URL.revokeObjectURL(w),w=null)}function te(){j||(W(),n=null,U(""),V())}function ae(m){if(!(j||!m)){if(!nt(m)){U("请选择图片文件（JPG、PNG、WebP 等）。");return}U(""),W(),n=m,w=URL.createObjectURL(m),V()}}function y(){re&&(re.innerHTML=`
        <div class="empty-state">
          <span class="empty-icon">${nn}</span>
          <strong>今天的相册还是空的</strong>
          <p>第一张照片，随便拍点什么都可以。</p>
        </div>`)}function I(m={}){let h=[];return m.stars&&h.push(`<span class="mini-reward"><img src="./assets/icons/icon-star.svg" alt="">+${m.stars}</span>`),m.coupons&&h.push(`<span class="mini-reward coupon"><img src="./assets/icons/icon-coupon.svg" alt="">+${m.coupons}</span>`),h.join("")}function F(){if(!re)return;let m=++b,h=t.getTodayRecords().sort((o,d)=>(d.createdAt||0)-(o.createdAt||0));if($&&($.textContent=`${h.length} 条`),!h.length){y();return}re.innerHTML="";for(let o of h){let d=document.createElement("article");d.className="photo-record",d.innerHTML=`
          <div class="photo-frame"><span class="photo-loading">正在打开照片…</span></div>
          <div class="photo-meta">
            <span class="photo-time">${vt(it(o.createdAt))}</span>
            <span class="photo-rewards">${I(o.rewards)}</span>
          </div>`,re.appendChild(d);let u=d.querySelector(".photo-frame");t.getPhotoUrl(o.photoId).then(v=>{if(i||m!==b)return;if(!v){u.innerHTML='<span class="photo-missing">照片没找到</span>';return}let x=new Image;x.alt=`打卡照片，${it(o.createdAt)}`,x.decoding="async",x.onload=()=>{i||m!==b||u.replaceChildren(x)},x.onerror=()=>{i||m!==b||(u.innerHTML='<span class="photo-missing">照片读取失败</span>')},x.src=v})}}function S(){z&&(z.textContent=Ne(new Date))}function E(){if(!_)return;let m=_;_=null;for(let h of m.timers)window.clearTimeout(h);for(let h of m.animations)try{h.cancel()}catch{}for(let h of m.arrivalTargets)h.classList.remove("is-reward-arrived");m.root.remove()}function M(m={}){if(i||typeof document>"u"||!document.body)return;let h=Math.max(0,Number(m.stars)||0),o=Math.max(0,Number(m.coupons)||0);if(!h&&!o)return;let d=!1;try{d=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}if(d)return;E();let u=document.createElement("div");u.className="reward-burst",u.dataset.rewardBurst="",u.setAttribute("aria-hidden","true");let v=rn.map(O=>`<span class="reward-confetti${O.shape==="ring"?" is-ring":O.shape==="bar"?" is-bar":""}" style="--x:${O.x}px;--y:${O.y}px;--r:${O.r}deg;--delay:${O.delay}ms;--color:${O.color};--size:${O.size}px"></span>`).join(""),x=(O,Y,J,ke)=>`
        <div class="reward-burst-item is-${O}" data-reward-item="${O}">
          <span class="reward-burst-icon"><img src="${ke}" alt=""></span>
          <span class="reward-burst-copy"><strong>+${J}</strong><span>${Y}</span></span>
        </div>`;u.innerHTML=`
        <span class="reward-burst-backdrop"></span>
        <span class="reward-burst-glow"></span>
        <span class="reward-burst-particles">
          ${v}
          <img class="reward-twinkle reward-twinkle-1" src="./assets/icons/icon-star.svg" alt="">
          <img class="reward-twinkle reward-twinkle-2" src="./assets/icons/icon-star.svg" alt="">
          <img class="reward-twinkle reward-twinkle-3" src="./assets/icons/icon-star.svg" alt="">
          <img class="reward-twinkle reward-twinkle-4" src="./assets/icons/icon-star.svg" alt="">
          <img class="reward-twinkle reward-twinkle-5" src="./assets/icons/icon-star.svg" alt="">
          <img class="reward-twinkle reward-twinkle-6" src="./assets/icons/icon-star.svg" alt="">
        </span>
        <div class="reward-burst-card">
          <span class="reward-burst-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.6 4.4 4.4L19 7.4"/></svg>
            打卡成功
          </span>
          <div class="reward-burst-headline">今天的小事，收下啦！</div>
          <div class="reward-burst-items">
            ${h>0?x("stars","颗星星",h,"./assets/icons/icon-star.svg"):""}
            ${o>0?x("coupons","张游玩券",o,"./assets/icons/icon-coupon.svg"):""}
          </div>
          <div class="reward-burst-note">奖励已经放进小窝啦</div>
        </div>`,document.body.appendChild(u);let N={root:u,timers:new Set,animations:new Set,arrivalTargets:new Set};_=N;let C=(O,Y)=>{let J=window.setTimeout(()=>{N.timers.delete(J),_===N&&!i&&O()},Y);return N.timers.add(J),J};C(()=>{if(_!==N)return;let O={stars:document.querySelector('#resourceBar [data-resource="stars"]'),coupons:document.querySelector('#resourceBar [data-resource="coupons"]')};u.classList.add("is-flying");let Y={stars:{x:window.innerWidth-116,y:34},coupons:{x:window.innerWidth-48,y:34}},J=async(ye,Re,ne)=>{let Be=u.querySelector(`[data-reward-item="${ye}"]`);if(!Be)return;let Ce=Be.querySelector(".reward-burst-icon").getBoundingClientRect(),be=Ce.left+Ce.width/2,ve=Ce.top+Ce.height/2,Pe=O[ye],Me=Y[ye];if(Pe){let f=Pe.getBoundingClientRect();Me={x:f.left+f.width/2,y:f.top+f.height/2}}let ge=document.createElement("span");ge.className=`reward-flyer is-${ye}`,ge.innerHTML=`<img src="${Re}" alt="">`,ge.style.left=`${be}px`,ge.style.top=`${ve}px`,u.appendChild(ge);let r=Me.x-be,s=Me.y-ve;if(typeof ge.animate=="function"){let f=ye==="stars"?[-10,14]:[8,-12],g=ge.animate([{transform:"translate(-50%, -50%) translate(0px, 0px) scale(1) rotate(0deg)",opacity:1,offset:0},{transform:`translate(-50%, -50%) translate(${(r*.42).toFixed(1)}px, ${(s*.42-52).toFixed(1)}px) scale(1.18) rotate(${f[0]}deg)`,opacity:1,offset:.46},{transform:`translate(-50%, -50%) translate(${r.toFixed(1)}px, ${s.toFixed(1)}px) scale(0.28) rotate(${f[1]}deg)`,opacity:.16,offset:1}],{duration:880,delay:ne,easing:"cubic-bezier(0.3, 0.05, 0.25, 1)",fill:"forwards"});N.animations.add(g);try{await g.finished}catch{return}N.animations.delete(g)}else ge.style.transform=`translate(-50%, -50%) translate(${r}px, ${s}px) scale(0.3)`;ge.remove()};J("stars","./assets/icons/icon-star.svg",0),J("coupons","./assets/icons/icon-coupon.svg",90);let ke=(ye,Re)=>{C(()=>{let ne=O[ye];ne&&(ne.classList.add("is-reward-arrived"),N.arrivalTargets.add(ne),C(()=>{ne.classList.remove("is-reward-arrived"),N.arrivalTargets.delete(ne)},720))},Re)};ke("stars",850),ke("coupons",950),C(()=>{_===N&&E()},1900)},900)}async function A(){if(!n||j||i)return;j=!0,U(""),V();let m;try{m=await t.addPhotoRecord(n)}catch(h){console.error("[checkin] 上传照片失败：",h),m={ok:!1,message:"照片保存失败，请再试一次。"}}i||(j=!1,m.ok?(W(),n=null,U(""),V(),typeof a=="function"&&a(`收下了：星星 +${m.rewards.stars}，游玩券 +${m.rewards.coupons}`),M(m.rewards)):(U(m.message||"照片处理失败，请再试一次。"),V()))}function H(m){m==="gallery"&&me?.click(),m==="cancel"&&te(),m==="confirm"&&A()}Z.addEventListener("click",m=>{let h=m.target.closest("[data-action]");!h||!Z.contains(h)||h.disabled||H(h.dataset.action)});function q(m){let h=m.target.files&&m.target.files[0];m.target.value="",h&&ae(h)}return me?.addEventListener("change",q),Z.addEventListener("dragenter",m=>{Array.from(m.dataTransfer?.types||[]).includes("Files")&&(m.preventDefault(),B+=1,Z.classList.add("is-dragover"))}),Z.addEventListener("dragover",m=>{Array.from(m.dataTransfer?.types||[]).includes("Files")&&m.preventDefault()}),Z.addEventListener("dragleave",()=>{B=Math.max(0,B-1),B===0&&Z.classList.remove("is-dragover")}),Z.addEventListener("drop",m=>{if(!Array.from(m.dataTransfer?.types||[]).includes("Files")||(m.preventDefault(),B=0,Z.classList.remove("is-dragover"),j))return;let o=m.dataTransfer?.files&&m.dataTransfer.files[0];o&&ae(o)}),G=t.subscribe(()=>{i||(S(),F())}),S(),F(),V(),()=>{i=!0,E(),typeof G=="function"&&G(),W(),b+=1}}};function us(e,t,a,l){let n=pe(e),w=st(t),j=Array.isArray(a)?a:[],L=Array.isArray(l)?l:[];if(!n||!w||n.kind!==w.kind)return null;let i=L.find(_=>_.slotId===w.id);if(!i||i.itemId!==n.id)return null;let b=Ee.filter(_=>_.kind===w.kind&&j.includes(_.id)),B=new Set(L.map(_=>_.itemId)),G=b.findIndex(_=>_.id===n.id);if(G<0)return null;for(let _=1;_<b.length;_+=1){let z=b[(G+_)%b.length];if(!B.has(z.id))return z}return null}var an=`
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4.5 11a7.5 7.5 0 0 1 12.8-5.2L20 8.5"/><path d="M20 3.5v5h-5"/>
    <path d="M19.5 13a7.5 7.5 0 0 1-12.8 5.2L4 15.5"/><path d="M4 20.5v-5h5"/>
  </svg>`;function on(e,t,a,l=null){let n=t?t.item:null,w=!!a&&a.kind===e.kind,j=n?`${e.label}位置：${n.name}${w?"，可替换或移动":"，点击选中"}`:`${e.label}空位${w?"，点击摆放":""}`;return`
    <div class="room-slot-wrap ${w?"is-valid":""}" data-slot="${e.id}" data-kind="${e.kind}">
      <button class="room-slot ${n?"is-occupied":"is-empty"}" type="button" aria-label="${j}">
        ${n?`<img class="slot-art" src="${n.icon}" alt="" draggable="false">`:`<span class="slot-plus" aria-hidden="true">+</span><span class="slot-label">${e.label}</span>`}
      </button>
      ${n?`<button class="slot-remove" type="button" data-remove="${n.id}" aria-label="取下${n.name}" title="取下${n.name}">\xD7</button>`:""}
      ${n&&l?`<button class="slot-swap" type="button" data-cycle-slot="${e.id}" aria-label="把${n.name}换成${l.name}" title="换一件同类家具：${l.name}">${an}</button>`:""}
    </div>`}var ps={title:"小窝装扮",styles:["./src/features/room.css"],mount(e,{store:t,toast:a}){let l=null;e.innerHTML=`
      <div class="room-page">
        <header class="room-hero">
          <div class="room-hero-copy">
            <p class="eyebrow">第 2 批 \xB7 小窝装扮</p>
            <h1>把小窝，布置成喜欢的样子。</h1>
            <p class="room-sub">用打卡得到的星星买家具。先在我的家具里点选一件，再点房间里高亮的位置；已摆放的家具可以移动、替换或取下，也可以点位置上的「换一件」按钮，在同类家具之间轮换着放。</p>
          </div>
          <div class="room-stats" aria-label="小窝概况">
            <span class="room-stat"><img class="room-stat-icon" src="./assets/icons/icon-star.svg" alt=""><span>星星</span><b id="roomStars">0</b></span>
            <span class="room-stat"><span>已拥有</span><b id="ownedCount">0</b><span class="room-stat-unit">/ ${Ee.length}</span></span>
            <span class="room-stat"><span>已摆放</span><b id="placedCount">0</b></span>
          </div>
        </header>

        <div class="room-layout">
          <section class="room-panel card" aria-labelledby="myRoomTitle">
            <div class="room-panel-head">
              <div>
                <p class="section-kicker">MY ROOM</p>
                <h2 id="myRoomTitle">我的小窝</h2>
              </div>
              <p class="room-tip" id="roomTip" aria-live="polite">先点「我的家具」里的一件，再点房间里的位置放下；已摆放的位置可以点 ↻ 换一件同类家具。</p>
            </div>
            <div class="room-stage" id="roomStage" aria-label="小窝房间"></div>
            <div class="room-legend" aria-hidden="true">
              <span><i class="legend-box legend-tall"></i>左后 / 右后：高家具</span>
              <span><i class="legend-box legend-seat"></i>左中 / 右中：桌椅</span>
              <span><i class="legend-box legend-rug"></i>前景：地毯</span>
            </div>
          </section>

          <div class="room-side">
            <section class="owned-panel card" aria-labelledby="ownedTitle">
              <div class="room-panel-head">
                <div>
                  <p class="section-kicker">MY FURNITURE</p>
                  <h2 id="ownedTitle">我的家具</h2>
                </div>
                <div class="room-panel-tools">
                  <span class="panel-count" id="ownedBadge">0 件</span>
                  <button class="scroll-btn" type="button" data-scroll-list="owned" data-scroll-dir="-1" aria-label="看前面的家具" title="向左看前面的家具">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 6-6 6 6 6"/></svg>
                  </button>
                  <button class="scroll-btn" type="button" data-scroll-list="owned" data-scroll-dir="1" aria-label="看后面的家具" title="向右看后面的家具">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>
                  </button>
                </div>
              </div>
              <div class="owned-tray" id="ownedTray" tabindex="0" role="group" aria-label="我的家具小卡片，可左右滑动查看"></div>
              <div class="room-swipe-bar" aria-hidden="true">
                <span class="room-swipe-hint"><i class="swipe-arrows">⇆</i>左右滑动，看看全部</span>
                <span class="room-swipe-progress"><i id="ownedProgress"></i></span>
                <span class="room-swipe-position" id="ownedPosition"></span>
              </div>
            </section>

            <section class="shop-panel card" aria-labelledby="shopTitle">
              <div class="room-panel-head">
                <div>
                  <p class="section-kicker">SHOP</p>
                  <h2 id="shopTitle">家具商店</h2>
                </div>
                <div class="room-panel-tools">
                  <span class="shop-balance" title="当前星星"><img src="./assets/icons/icon-star.svg" alt=""><b id="shopStars">0</b><span>星星</span></span>
                  <button class="scroll-btn" type="button" data-scroll-list="shop" data-scroll-dir="-1" aria-label="看前面的家具商品" title="向左看前面的家具">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 6-6 6 6 6"/></svg>
                  </button>
                  <button class="scroll-btn" type="button" data-scroll-list="shop" data-scroll-dir="1" aria-label="看后面的家具商品" title="向右看后面的家具">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>
                  </button>
                </div>
              </div>
              <div class="shop-grid" id="shopGrid" tabindex="0" role="group" aria-label="家具商店小卡片，可左右滑动查看"></div>
              <div class="room-swipe-bar" aria-hidden="true">
                <span class="room-swipe-hint"><i class="swipe-arrows">⇆</i>左右滑动，看看全部</span>
                <span class="room-swipe-progress"><i id="shopProgress"></i></span>
                <span class="room-swipe-position" id="shopPosition"></span>
              </div>
              <p class="shop-foot" id="shopFoot"></p>
            </section>
          </div>
        </div>
      </div>
    `;let n=e.querySelector(".room-page"),w=e.querySelector("#roomStars"),j=e.querySelector("#ownedCount"),L=e.querySelector("#placedCount"),i=e.querySelector("#roomTip"),b=e.querySelector("#roomStage"),B=e.querySelector("#ownedBadge"),G=e.querySelector("#ownedTray"),_=e.querySelector("#shopStars"),z=e.querySelector("#shopGrid"),Z=e.querySelector("#shopFoot"),D={owned:{track:G,position:e.querySelector("#ownedPosition"),progress:e.querySelector("#ownedProgress"),bar:G.nextElementSibling,cardSelector:".owned-item"},shop:{track:z,position:e.querySelector("#shopPosition"),progress:e.querySelector("#shopProgress"),bar:z.nextElementSibling,cardSelector:".shop-card"}},$={owned:0,shop:0};function re(S){let E=D[S];if(!E||!E.track)return;let M=E.track,A=Array.from(M.querySelectorAll(E.cardSelector)),H=Array.from(n.querySelectorAll(`[data-scroll-list="${S}"]`)),q=Math.max(0,M.scrollWidth-M.clientWidth),m=q>1,h=M.scrollLeft<=4,o=M.scrollLeft>=q-4;E.bar&&(E.bar.hidden=!m);for(let N of H){let C=Number(N.dataset.scrollDir);N.disabled=!m||(C<0?h:o)}if(!A.length){E.position.textContent="",E.progress.style.width="0%";return}let d=M.getBoundingClientRect(),u=-1,v=-1;A.forEach((N,C)=>{let O=N.getBoundingClientRect();O.right>d.left+4&&O.left<d.right-4&&(u<0&&(u=C),v=C)}),E.position.textContent=u>=0?`${u+1}–${v+1} / ${A.length}`:"";let x=!m||o?100:h?0:M.scrollLeft/q*100;E.progress.style.width=`${Math.max(0,Math.min(100,x))}%`}function me(S){$[S]&&window.cancelAnimationFrame($[S]),$[S]=window.requestAnimationFrame(()=>{$[S]=0,re(S)})}function U(S,E){let M=D[S];if(!M||!M.track)return;let A=M.track,H=A.querySelector(M.cardSelector);if(!H)return;let q=window.getComputedStyle(A),m=Number.parseFloat(q.columnGap||q.gap)||0,h=H.getBoundingClientRect().width+m;if(h<=0)return;let o=Math.max(1,Math.floor((A.clientWidth+m)/h)),d=!1;try{d=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}A.scrollBy({left:E*o*h,behavior:d?"auto":"smooth"})}function V(){b&&window.requestAnimationFrame(()=>{let S=b.getBoundingClientRect();(S.top<0||S.bottom>window.innerHeight)&&b.scrollIntoView({behavior:"smooth",block:"center"})})}function W(){let S=t.getState(),E={owned:G.scrollLeft,shop:z.scrollLeft},M=Ee.filter(h=>S.inventory.unlocked.includes(h.id)),A=Array.isArray(S.inventory.placed)?S.inventory.placed:[],H=new Map,q=new Map;for(let h of A){let o=pe(h.itemId),d=st(h.slotId);if(!o||!d)continue;let u={item:o,slot:d};H.set(d.id,u),q.set(o.id,u)}l&&(!pe(l)||!S.inventory.unlocked.includes(l))&&(l=null);let m=l?pe(l):null;if(w.textContent=String(S.resources.stars),j.textContent=String(M.length),L.textContent=String(A.length),B.textContent=`${M.length} 件`,_.textContent=String(S.resources.stars),m){let h=tt.filter(d=>d.kind===m.kind).map(d=>d.label).join(" / "),o=q.has(m.id);i.textContent=`已选中「${m.name}」：点高亮位置（${h}）${o?"移动":"放下"}。`,i.classList.add("is-active")}else i.textContent="先点「我的家具」里的一件，再点房间里的位置放下；已摆放的位置可以点 ↻ 换一件同类家具。",i.classList.remove("is-active");b.classList.toggle("has-selection",!!m),b.innerHTML=tt.map(h=>{let o=H.get(h.id)||null,d=o?us(o.item.id,h.id,S.inventory.unlocked,A):null;return on(h,o,m,d)}).join(""),M.length?G.innerHTML=M.map(h=>{let o=q.get(h.id),d=h.id===l,u=d?"已选中":o?`已摆在${o.slot.label}`:"未摆放";return`
              <button class="owned-item ${d?"is-selected":""}" type="button" data-select="${h.id}" aria-pressed="${d}">
                <span class="furniture-thumb kind-${h.kind}"><img src="${h.icon}" alt="" draggable="false"></span>
                <span class="owned-copy">
                  <span class="owned-name">${h.name}</span>
                  <span class="owned-status">${u}</span>
                </span>
              </button>`}).join(""):G.innerHTML=`
          <div class="owned-empty">
            <p>还没有家具。</p>
            <p>去下面的商店用星星买一件，再回来布置吧。</p>
          </div>`,z.innerHTML=Ee.map(h=>{let o=S.inventory.unlocked.includes(h.id),d=Math.max(0,h.price-S.resources.stars);return`
          <article class="shop-card ${o?"is-owned":""}" title="${h.note}，${ts[h.kind]}">
            <div class="shop-card-top">
              <span class="furniture-thumb kind-${h.kind}"><img src="${h.icon}" alt="" draggable="false"></span>
              <div class="shop-info">
                <h3>${h.name}</h3>
                <p class="shop-price"><img src="./assets/icons/icon-star.svg" alt=""><span>${h.price}</span></p>
              </div>
            </div>
            ${o?'<span class="shop-owned">已拥有</span>':`<button class="shop-buy ${d>0?"is-short":""}" type="button" data-buy="${h.id}" aria-label="${d>0?`${h.name}，星星不够，还差 ${d} 颗`:`购买${h.name}，需要 ${h.price} 颗星星`}">${d>0?`还差 ${d} 星`:"购买"}</button>`}
          </article>`}).join(""),M.length===Ee.length?Z.textContent="家具都买齐了，随心布置小窝吧。":Z.innerHTML='星星不够？<a href="#/checkin">去照片打卡赚星星 →</a>',G.scrollLeft=Math.min(E.owned,Math.max(0,G.scrollWidth-G.clientWidth)),z.scrollLeft=Math.min(E.shop,Math.max(0,z.scrollWidth-z.clientWidth)),window.requestAnimationFrame(()=>{re("owned"),re("shop")})}function te(S){let E=S.target instanceof Element?S.target:null;if(!E)return;let M=E.closest("[data-remove]");if(M){let v=M.dataset.remove,x=t.removePlacement(v);if(!x.ok){a(x.message);return}l===v&&(l=null),W(),a(`已取下「${pe(v)?.name||"家具"}」。`);return}let A=E.closest("[data-scroll-list]");if(A){A.disabled||U(A.dataset.scrollList,Number(A.dataset.scrollDir)||0);return}let H=E.closest("[data-buy]");if(H){let v=H.dataset.buy,x=pe(v),N=t.buyItem(v);if(!N.ok){a(N.message);return}l=v,W(),a(`已买下「${x?.name||"家具"}」，点房间里高亮的位置放下吧。`),V();return}let q=E.closest("[data-select]");if(q){let v=q.dataset.select;if(!t.getState().inventory.unlocked.includes(v))return;l=l===v?null:v,W(),l&&V();return}let m=E.closest("[data-cycle-slot]");if(m){let v=m.dataset.cycleSlot,x=t.getState(),N=Array.isArray(x.inventory.placed)?x.inventory.placed:[],C=N.find(ke=>ke.slotId===v);if(!C){W();return}let O=pe(C.itemId),Y=us(C.itemId,v,x.inventory.unlocked,N);if(!O||!Y){a("同类的其他已拥有家具都已经摆出来啦，先取下或移动一件再轮换。");return}let J=t.placeItem(Y.id,v);if(!J.ok){a(J.message);return}l=null,W(),a(`已把「${O.name}」换成「${Y.name}」，「${O.name}」收回我的家具，下次还能轮换。`);return}let h=E.closest(".room-slot-wrap");if(!h)return;let o=h.dataset.slot,u=t.getState().inventory.placed.find(v=>v.slotId===o)||null;if(l){if(u&&u.itemId===l){a("这件家具已经在这里了。");return}let v=pe(l),x=t.placeItem(l,o);if(!x.ok){a(x.message);return}let N=v?.name||"家具",C=x.replacedItemId?pe(x.replacedItemId)?.name:null;l=null,W(),C?a(`已换上「${N}」，「${C}」放回我的家具。`):x.movedFromSlotId?a(`已把「${N}」移到新位置。`):a(`已摆放「${N}」。`);return}if(u){l=u.itemId,W(),a(`已选中「${pe(l)?.name||"家具"}」，点高亮位置可以移动，点 \xD7 可以取下。`);return}a("先点「我的家具」里的一件，再点这里放下。")}n.addEventListener("click",te);let ae=()=>me("owned"),y=()=>me("shop"),I=()=>{me("owned"),me("shop")};G.addEventListener("scroll",ae,{passive:!0}),z.addEventListener("scroll",y,{passive:!0}),window.addEventListener("resize",I);let F=t.subscribe(W);return W(),()=>{n.removeEventListener("click",te),G.removeEventListener("scroll",ae),z.removeEventListener("scroll",y),window.removeEventListener("resize",I);for(let S of Object.keys($))$[S]&&window.cancelAnimationFrame($[S]),$[S]=0;F()}}};var wt=Object.freeze({gameId:"cozy-drinks",couponsPerRound:1,shiftMs:75e3,maxTickets:4,ticketTickMs:100,starThresholds:Object.freeze({one:7,two:14,three:22}),basePatienceMs:23e3,patiencePerStepMs:4e3,arrivalStartMs:3800,arrivalEndMs:2200,earlyPoolUntilMs:16e3,fullPoolFromMs:36e3}),hs=Object.freeze([Object.freeze({id:"milk",name:"牛奶",hint:"顺滑奶香",color:"#eef6f7",dark:"#bfe0e8",accent:"#6f9eab",ink:"#3f6b76",icon:"./assets/minigame/ing-milk.svg"}),Object.freeze({id:"honey",name:"蜂蜜",hint:"一小勺甜",color:"#fbe3a1",dark:"#f0bf5a",accent:"#c68e3d",ink:"#7a581d",icon:"./assets/minigame/ing-honey.svg"}),Object.freeze({id:"strawberry",name:"草莓",hint:"酸甜果香",color:"#f8c5cb",dark:"#ef8d97",accent:"#c75e6c",ink:"#8c3d48",icon:"./assets/minigame/ing-strawberry.svg"}),Object.freeze({id:"matcha",name:"抹茶",hint:"清苦回甘",color:"#cfe4c0",dark:"#9fc49a",accent:"#5f8c63",ink:"#406b49",icon:"./assets/minigame/ing-matcha.svg"}),Object.freeze({id:"cocoa",name:"可可",hint:"浓郁可可",color:"#e5bca6",dark:"#c0886d",accent:"#8d553e",ink:"#6a3d29",icon:"./assets/minigame/ing-cocoa.svg"}),Object.freeze({id:"jasmine",name:"茉莉",hint:"清雅花香",color:"#e6dbf7",dark:"#bfa9e2",accent:"#9a82c2",ink:"#5f4f86",icon:"./assets/minigame/ing-jasmine.svg"})]),Ot=Object.freeze([Object.freeze({id:"honeyMilk",name:"蜜糖牛奶",tagline:"暖暖的睡前奶",recipe:Object.freeze(["milk","honey"]),tone:"honey",from:"#fff8e7",to:"#f5ce82",accent:"#8a6326"}),Object.freeze({id:"jasmineTea",name:"茉莉蜜茶",tagline:"花香加一点甜",recipe:Object.freeze(["jasmine","honey"]),tone:"lavender",from:"#fbf6ff",to:"#d9c8f1",accent:"#6d589b"}),Object.freeze({id:"berryMilk",name:"莓莓牛乳",tagline:"粉粉的莓果奶",recipe:Object.freeze(["strawberry","milk","honey"]),tone:"berry",from:"#fff3f3",to:"#f4a9b0",accent:"#a84f5c"}),Object.freeze({id:"matcha",name:"抹茶拿铁",tagline:"茶香混着暖暖奶香",recipe:Object.freeze(["matcha","honey","milk"]),tone:"matcha",from:"#f7fbf0",to:"#a9c99b",accent:"#4f7654"}),Object.freeze({id:"cocoa",name:"棉花糖热可可",tagline:"冷天里的暖乎乎",recipe:Object.freeze(["cocoa","milk","honey"]),tone:"cocoa",from:"#fff1e4",to:"#cb9477",accent:"#7c4a36"}),Object.freeze({id:"starSpecial",name:"星光特调",tagline:"招牌四层惊喜",recipe:Object.freeze(["strawberry","cocoa","milk","honey"]),tone:"signature",from:"#fbe0ea",to:"#f2bf7b",accent:"#9c4d58",signature:!0})]),Dt=Object.freeze([Object.freeze({name:"小熊",emoji:"\u{1F43B}",tint:"#f8e0bf"}),Object.freeze({name:"小兔",emoji:"\u{1F430}",tint:"#fbe7e4"}),Object.freeze({name:"小狐狸",emoji:"\u{1F98A}",tint:"#fde2c8"}),Object.freeze({name:"小熊猫",emoji:"\u{1F43C}",tint:"#ebe8e1"}),Object.freeze({name:"小猫咪",emoji:"\u{1F431}",tint:"#f9ead1"}),Object.freeze({name:"小考拉",emoji:"\u{1F428}",tint:"#e7ecec"})]),ce="./assets/icons/icon-star.svg",Nt="./assets/icons/icon-coupon.svg",cn=new Map(hs.map(e=>[e.id,e])),ln=new Map(Ot.map(e=>[e.id,e]));function gs(e){return ln.get(e)||null}function Te(e){return cn.get(e)||null}function fs(e){let t=Math.max(0,Math.floor(Number(e)||0)),{one:a,two:l,three:n}=wt.starThresholds;return t>=n?3:t>=l?2:t>=a?1:0}function dn(e,t){if(!e||!Array.isArray(e.recipe)||!Array.isArray(t)||t.length>e.recipe.length)return!1;let a=new Set;for(let l of t){if(a.has(l)||!e.recipe.includes(l))return!1;a.add(l)}return!0}function un(e,t){let a=new Set,l=[];for(let n of e){if(a.has(n))continue;a.add(n);let w=gs(n);w&&dn(w,t)&&l.push(w)}return l}function pn(e){let t=Math.max(0,Number(e)||0);return t<wt.earlyPoolUntilMs?["honeyMilk","jasmineTea","berryMilk"]:t<wt.fullPoolFromMs?["honeyMilk","jasmineTea","berryMilk","matcha","cocoa"]:Ot.map(a=>a.id)}function fn(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function ms(e){let t=Math.max(0,Math.ceil(e/1e3));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}var mn=[{x:-96,y:-94,r:-135,delay:30,color:"#f3c978",size:10,shape:"dot"},{x:114,y:-100,r:115,delay:20,color:"#a8c7cf",size:9,shape:"dot"},{x:-156,y:-30,r:-190,delay:70,color:"#e98b7c",size:9,shape:"bar"},{x:156,y:-24,r:160,delay:55,color:"#f3c978",size:9,shape:"dot"},{x:-140,y:54,r:-95,delay:25,color:"#9db89a",size:9,shape:"ring"},{x:144,y:58,r:120,delay:45,color:"#e98b7c",size:8,shape:"dot"},{x:-78,y:102,r:-150,delay:95,color:"#f3c978",size:8,shape:"dot"},{x:84,y:100,r:140,delay:85,color:"#a8c7cf",size:9,shape:"ring"},{x:-46,y:-128,r:-72,delay:105,color:"#9db89a",size:8,shape:"dot"},{x:48,y:-130,r:76,delay:100,color:"#f3c978",size:8,shape:"bar"},{x:-170,y:18,r:-160,delay:38,color:"#e68a63",size:7,shape:"dot"},{x:174,y:22,r:170,delay:32,color:"#f3c978",size:9,shape:"ring"},{x:-112,y:88,r:-110,delay:110,color:"#a8c7cf",size:7,shape:"dot"},{x:116,y:90,r:100,delay:100,color:"#9db89a",size:8,shape:"dot"},{x:2,y:122,r:15,delay:120,color:"#e98b7c",size:7,shape:"dot"},{x:-124,y:-70,r:-110,delay:0,color:"#f3c978",size:8,shape:"bar"}],ys={title:"小游戏",styles:["./src/features/minigame.css"],mount(e,{store:t,toast:a,navigate:l}){let n=wt,w=n.starThresholds,j=Ge.perPhotoRecord,L=!1,i=!1,b="idle",B=[],G=0,_=Math.floor(Math.random()*Dt.length),z=null,Z=null,D=[],$=0,re=0,me=0,U=0,V=0,W=n.shiftMs,te=n.arrivalStartMs,ae=null,y=0,I=null,F=!1,S=null,E=new Set;e.innerHTML=`
      <div class="drink-page" data-phase="idle">
        <section class="drink-hero" aria-label="小窝饮品店介绍">
          <div class="drink-hero-copy">
            <p class="eyebrow">第 3 批 \xB7 小游戏 \xB7 全新营业中</p>
            <h1>小窝饮品店，<span class="drink-accent">接单、调饮、出杯！</span></h1>
            <p class="drink-hero-sub">${Math.round(n.shiftMs/1e3)} 秒营业时间，小动物客人们会不停带着订单来。看清配方，把订单需要的原料点齐（先后不限），做好后点「出杯」把暖饮送到他们手里——出杯越多、表现越好，赚到的星星越多。</p>
            <div class="drink-chips">
              <span class="drink-chip drink-chip-clay">每局 ${n.couponsPerRound} 张游玩券</span>
              <span class="drink-chip drink-chip-honey">${Math.round(n.shiftMs/1e3)} 秒热闹营业</span>
              <span class="drink-chip drink-chip-mist">按出杯表现得 1～3 颗星</span>
              <span class="drink-chip drink-chip-sage">最多同时 ${n.maxTickets} 桌客人</span>
            </div>
          </div>
          <div class="drink-hero-art" aria-hidden="true">
            <span class="drink-art-halo"></span>
            <div class="drink-art-cup art-left">
              <span class="drink-art-liquid"></span>
              <span class="drink-art-sleeve">茉莉蜜茶</span>
            </div>
            <div class="drink-art-cup art-right">
              <span class="drink-art-liquid"></span>
              <span class="drink-art-sleeve">抹茶拿铁</span>
            </div>
            <div class="drink-art-cup art-main">
              <span class="drink-art-straw"></span>
              <span class="drink-art-lid"></span>
              <span class="drink-art-liquid"></span>
              <span class="drink-art-sleeve"><img src="${ce}" alt="">招牌 \xB7 星光特调</span>
            </div>
            <span class="drink-art-spark ds1"><img src="${ce}" alt=""></span>
            <span class="drink-art-spark ds2"><img src="./assets/minigame/ing-strawberry.svg" alt=""></span>
            <span class="drink-art-spark ds3"><img src="./assets/minigame/ing-honey.svg" alt=""></span>
          </div>
        </section>

        <div class="drink-layout">
          <section class="card drink-stage" id="drinkStage" aria-labelledby="drinkStageTitle">
            <div class="drink-hud" aria-label="营业数据">
              <div class="drink-hud-block drink-hud-time" id="drinkTimeBlock">
                <span class="drink-hud-label">营业倒计时</span>
                <strong id="drinkTime">${ms(n.shiftMs)}</strong>
                <span class="drink-timebar"><i id="drinkTimeBar"></i></span>
              </div>
              <div class="drink-hud-block drink-hud-served" id="drinkServedBlock">
                <span class="drink-hud-label">已出杯</span>
                <strong><span id="drinkServed">0</span><small> 杯</small></strong>
              </div>
              <div class="drink-hud-block drink-hud-combo" id="drinkComboBlock">
                <span class="drink-hud-label">连击</span>
                <strong id="drinkCombo">\xD70</strong>
              </div>
              <div class="drink-hud-block drink-hud-stars">
                <span class="drink-hud-label">表现星星</span>
                <div class="drink-star-preview" id="drinkStarPreview" aria-label="当前表现可得的星星预览">
                  <img src="${ce}" alt=""><img src="${ce}" alt=""><img src="${ce}" alt="">
                </div>
              </div>
            </div>

            <div class="drink-orders-head">
              <div>
                <p class="section-kicker">ORDERS \xB7 先来后到</p>
                <h2 id="drinkStageTitle">客人订单</h2>
              </div>
              <span class="drink-ticket-count" id="drinkTicketCount">0 / ${n.maxTickets} 桌</span>
            </div>
            <div class="drink-orders" id="drinkOrders" aria-live="polite"></div>

            <div class="drink-live" id="drinkLive">
              <div class="drink-workbench" id="drinkWorkbench" data-cup="empty">
                <div class="drink-cup-area">
                  <div class="drink-cup-wrap" id="drinkCupWrap"></div>
                  <div class="drink-cup-copy">
                    <strong id="drinkCupTitle">杯台准备好了</strong>
                    <span id="drinkCupHint">开始营业后，按订单配方加原料。</span>
                  </div>
                </div>
                <div class="drink-station-area">
                  <div class="drink-station-head">
                    <strong>原料台</strong>
                    <span>照着订单，点齐原料</span>
                  </div>
                  <div class="drink-ingredients" id="drinkIngredients" role="group" aria-label="原料台：点齐当前订单需要的原料，先后顺序不限">
                    ${hs.map(c=>`
                      <button type="button" class="drink-ingredient" data-ingredient="${c.id}" aria-pressed="false" style="--ing-color:${c.color};--ing-dark:${c.dark};--ing-accent:${c.accent};--ing-ink:${c.ink}" aria-label="加入${c.name}：${c.hint}" title="${c.hint}">
                        <span class="drink-ingredient-icon"><img src="${c.icon}" alt=""></span>
                        <span class="drink-ingredient-name">${c.name}</span>
                      </button>`).join("")}
                  </div>
                </div>
              </div>

              <div class="drink-serve-row">
                <button type="button" class="drink-btn drink-btn-ghost" id="drinkDumpBtn" disabled>倒掉重来</button>
                <button type="button" class="drink-btn drink-btn-primary" id="drinkServeBtn" disabled>出杯 \xB7 上给客人</button>
              </div>

              <p class="drink-notice" id="drinkNotice" role="status" aria-live="polite"></p>

              <div class="drink-actions" id="drinkActions">
                <button type="button" class="drink-btn drink-btn-primary drink-start-btn" id="drinkStartBtn">开始营业 \xB7 用 ${n.couponsPerRound} 张游玩券</button>
                <p class="drink-fineprint">开始即扣 ${n.couponsPerRound} 张游玩券；中途退出或刷新，本班次不返还、不结算。</p>
              </div>
            </div>

            <section class="drink-result" id="drinkResult" hidden aria-live="polite"></section>
          </section>

          <aside class="drink-side">
            <section class="card drink-wallet" aria-labelledby="drinkWalletTitle">
              <div class="drink-wallet-head">
                <div>
                  <p class="section-kicker">MY TICKETS</p>
                  <h2 id="drinkWalletTitle">我的游玩券</h2>
                </div>
                <span class="drink-wallet-icon" aria-hidden="true"><img src="${Nt}" alt=""></span>
              </div>
              <div class="drink-wallet-balance"><strong id="drinkCoupons">0</strong><span>张可用</span></div>
              <p class="drink-wallet-note" id="drinkWalletNote"></p>
              <p class="drink-wallet-fact">照片打卡每条可得 <b>+${j.coupons} 张游玩券</b></p>
              <button type="button" class="drink-wallet-cta" id="drinkGoCheckin" hidden>去照片打卡攒券
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </button>
            </section>

            <section class="card drink-goals" aria-labelledby="drinkGoalsTitle">
              <p class="section-kicker">SHIFT GOALS</p>
              <h2 id="drinkGoalsTitle">本班次小目标</h2>
              <ul class="drink-goal-list">
                <li><span class="drink-goal-stars"><img src="${ce}" alt=""><img class="is-off" src="${ce}" alt=""><img class="is-off" src="${ce}" alt=""></span><span>出杯 <b>≥${w.one}</b> 杯</span></li>
                <li><span class="drink-goal-stars"><img src="${ce}" alt=""><img src="${ce}" alt=""><img class="is-off" src="${ce}" alt=""></span><span>出杯 <b>≥${w.two}</b> 杯</span></li>
                <li><span class="drink-goal-stars"><img src="${ce}" alt=""><img src="${ce}" alt=""><img src="${ce}" alt=""></span><span>出杯 <b>≥${w.three}</b> 杯</span></li>
              </ul>
              <p class="drink-goal-note" id="drinkGoalNote">按出杯表现结算 1～3 颗星星；点错原料或客人等急了会断连击，但不会扣星星和券。</p>
            </section>

            <section class="card drink-menu" aria-labelledby="drinkMenuTitle">
              <div class="drink-menu-head">
                <div>
                  <p class="section-kicker">TODAY'S MENU</p>
                  <h2 id="drinkMenuTitle">今日配方 \xB7 6 款</h2>
                </div>
                <span class="drink-menu-hint">点齐这些原料即可</span>
              </div>
              <div class="drink-menu-list">
                ${Ot.map(c=>`
                  <div class="drink-menu-item tone-${c.tone}${c.signature?" is-signature":""}">
                    <span class="drink-mini-cup" style="--cup-from:${c.from};--cup-to:${c.to};--cup-accent:${c.accent}" aria-hidden="true"></span>
                    <div class="drink-menu-copy">
                      <strong>${c.name}${c.signature?"<em>招牌</em>":""}</strong>
                      <div class="drink-menu-steps" aria-label="${c.name}配方：${c.recipe.map(p=>Te(p).name).join("、")}">
                        ${c.recipe.map((p,R)=>`${R?'<span class="drink-step-plus" aria-hidden="true">+</span>':""}<span class="drink-step" title="${Te(p).name}"><img src="${Te(p).icon}" alt=""><span>${Te(p).name}</span></span>`).join("")}
                      </div>
                    </div>
                  </div>`).join("")}
              </div>
              <p class="drink-menu-note">营业越久，新配方会陆续上架；右上角「今日配方」永远可以翻看。</p>
            </section>
          </aside>
        </div>
      </div>
    `;let M=e.querySelector(".drink-page"),A=e.querySelector("#drinkStage"),H=e.querySelector("#drinkTime"),q=e.querySelector("#drinkTimeBar"),m=e.querySelector("#drinkTimeBlock"),h=e.querySelector("#drinkServed"),o=e.querySelector("#drinkServedBlock"),d=e.querySelector("#drinkCombo"),u=e.querySelector("#drinkComboBlock"),v=e.querySelector("#drinkStarPreview"),x=Array.from(v.querySelectorAll("img")),N=e.querySelector("#drinkTicketCount"),C=e.querySelector("#drinkOrders"),O=e.querySelector("#drinkLive"),Y=e.querySelector("#drinkWorkbench"),J=e.querySelector("#drinkCupWrap"),ke=e.querySelector("#drinkCupTitle"),ye=e.querySelector("#drinkCupHint"),Re=Array.from(e.querySelectorAll("[data-ingredient]")),ne=e.querySelector("#drinkDumpBtn"),Be=e.querySelector("#drinkServeBtn"),Je=e.querySelector("#drinkNotice"),Ce=e.querySelector("#drinkActions"),be=e.querySelector("#drinkStartBtn"),ve=e.querySelector("#drinkResult"),Pe=e.querySelector("#drinkCoupons"),Me=e.querySelector("#drinkWalletNote"),ge=e.querySelector(".drink-wallet"),r=e.querySelector("#drinkGoCheckin"),s=e.querySelector("#drinkGoalNote"),f="按出杯表现结算 1～3 颗星星；点错原料或客人等急了会断连击，但不会扣星星和券。";function g(c){typeof a=="function"&&c&&a(c)}function k(c,p=""){Je&&(Je.textContent=c,Je.dataset.tone=p)}function T(c,p,R){if(!c)return;c.classList.remove(p),c.offsetWidth,c.classList.add(p);let K=window.setTimeout(()=>{E.delete(K),c.classList.remove(p)},R);E.add(K)}function P(){let c=t.getState(),p=Number(c&&c.resources&&c.resources.coupons);return Number.isFinite(p)&&p>0?Math.floor(p):0}function Q(){let c=P();Pe&&(Pe.textContent=String(c)),ge&&ge.classList.toggle("is-empty",c===0),Me&&(Me.textContent=c>0?`手里的券还能开 ${c} 局，慢慢招待客人。`:`游玩券用完了。去拍一张照片，就能得 ${j.coupons} 张游玩券。`),r&&(r.hidden=c>0)}function we(c){if(s){if(b==="ended"||b==="settling"){s.textContent=c>0?`本次营业出杯 ${$} 杯，表现评价 ${c} 颗星。`:`本次营业出杯 ${$} 杯，还没达到第 1 颗星的门槛（${w.one} 杯）。`;return}if(b==="idle"){s.textContent=f;return}c>=3?s.textContent=`已经出杯 ${$} 杯，达到 3 星表现，稳住节奏！`:c===2?s.textContent=`已出杯 ${$} 杯 \xB7 再出 ${w.three-$} 杯就能拿 3 颗星！`:c===1?s.textContent=`已出杯 ${$} 杯 \xB7 再出 ${w.two-$} 杯就能升到 2 颗星！`:s.textContent=`已出杯 ${$} 杯 \xB7 再出 ${w.one-$} 杯就能拿到第 1 颗星！`}}function $e(){H&&(H.textContent=ms(W)),q&&(q.style.width=`${Math.max(0,Math.min(100,W/n.shiftMs*100))}%`),m&&m.classList.toggle("is-urgent",b==="playing"&&W<=15e3),h&&(h.textContent=String($)),d&&(d.textContent=`\xD7${U}`),u&&u.classList.toggle("is-hot",U>=3);let c=fs($);x.forEach((p,R)=>p.classList.toggle("is-earned",R<c)),v&&v.setAttribute("aria-label",`当前出杯 ${$} 杯，可获得的星星预览：${c} 颗`),N&&(N.textContent=`${B.length} / ${n.maxTickets} 桌`),we(c)}function de(){let c=Math.min(1,Math.max(0,(n.shiftMs-W)/n.shiftMs)),p=n.arrivalStartMs+(n.arrivalEndMs-n.arrivalStartMs)*c;return Math.round(p+(Math.random()*2-1)*220)}function Ae(){let c=n.shiftMs-W,p=pn(c);p.length>1&&(p=p.filter(Se=>Se!==Z));let R=p[Math.floor(Math.random()*p.length)]||"honeyMilk",K=gs(R);Z=R;let X=Dt[_%Dt.length];_+=1;let se=Math.min(1,Math.max(0,c/n.shiftMs)),oe=Math.round((n.basePatienceMs+(K.recipe.length-2)*n.patiencePerStepMs)*(1-.12*se)),xe={id:`ticket_${++G}`,drinkId:R,drink:K,customer:X,patienceTotal:oe,patienceLeft:oe};return B.push(xe),z=xe.id,xe}function at(){for(let c of B){let p=C.querySelector(`[data-ticket-id="${c.id}"]`);if(!p)continue;let R=Math.max(0,Math.min(100,c.patienceLeft/c.patienceTotal*100)),K=p.querySelector(".drink-patience-fill");K&&(K.style.width=`${R.toFixed(1)}%`),p.dataset.patience=R<28?"low":R<58?"mid":"high"}}function Fe(){if(C){if(!B.length){let c=b==="playing"?"订单都出完啦，下一桌客人马上就来～趁现在记一下配方吧！":b==="idle"?"开始营业后，小动物客人们会带着订单坐到这边。":"本班次已结束。";C.innerHTML=`<div class="drink-orders-empty"><span aria-hidden="true">\u{1F9F8}</span><p>${c}</p></div>`;return}C.innerHTML=B.map(c=>{let p=c.drink,R=Math.max(0,Math.min(100,c.patienceLeft/c.patienceTotal*100)),K=p.recipe.map(se=>{let oe=Te(se);return`<li><img src="${oe.icon}" alt=""><span>${oe.name}</span></li>`}).join(""),X=p.recipe.map(se=>Te(se).name).join("、");return`
          <article class="drink-ticket tone-${p.tone}${c.id===z?" is-new":""}${p.signature?" is-signature":""}" data-ticket-id="${c.id}" data-drink="${p.id}" data-patience="${R<28?"low":R<58?"mid":"high"}" aria-label="${c.customer.name}点了${p.name}，配方 ${X}">
            <header class="drink-ticket-head">
              <span class="drink-ticket-customer"><span class="drink-avatar" style="--avatar-tint:${c.customer.tint}" aria-hidden="true">${c.customer.emoji}</span><span>${c.customer.name}</span></span>
              ${p.signature?'<span class="drink-ticket-tag">招牌</span>':""}
            </header>
            <div class="drink-ticket-title">
              <span class="drink-mini-cup" style="--cup-from:${p.from};--cup-to:${p.to};--cup-accent:${p.accent}" aria-hidden="true"></span>
              <div><strong>${p.name}</strong><small>${p.recipe.length} 种原料 \xB7 点齐即可</small></div>
            </div>
            <div class="drink-patience" title="客人耐心，等太久会离开">
              <span class="drink-patience-track"><i class="drink-patience-fill" style="width:${R.toFixed(1)}%"></i></span>
              <span class="drink-patience-label">耐心</span>
            </div>
            <ul class="drink-ticket-steps" aria-label="所需原料（点齐即可，顺序不限）：${X}">${K}</ul>
          </article>`}).join("")}}function ut(){return B.map(c=>c.drinkId)}function Xe(){let c=un(ut(),D),p=c.find(R=>R.recipe.length===D.length)||null;return{candidates:c,complete:p}}function Ue(){if(!J)return;let{complete:c}=Xe(),p=D.length===0?"empty":c?"ready":"building";if(Y.dataset.cup=p,p==="empty")J.innerHTML='<div class="drink-cup is-empty"><span class="drink-cup-straw" aria-hidden="true"></span><span class="drink-cup-liquid" aria-hidden="true"></span><span class="drink-cup-empty-label">空杯</span></div>',ke.textContent=b==="playing"?"等着第一杯":"杯台准备好了",ye.textContent=b==="playing"?"从原料台选订单需要的原料，先加哪一味都可以。":"开始营业后，把订单配方里的原料点齐。";else{let K=D.map(X=>{let se=Te(X);return`<span class="drink-cup-layer" style="--layer-top:${se.color};--layer-dark:${se.dark}"></span>`}).join("");J.innerHTML=`<div class="drink-cup${c?" is-ready":""}"><span class="drink-cup-straw" aria-hidden="true"></span><span class="drink-cup-liquid" aria-hidden="true">${K}</span><span class="drink-cup-shine" aria-hidden="true"></span></div>`,c?(ke.textContent=`「${c.name}」做好啦！`,ye.textContent="快点下面橙色的「出杯」按钮，上给客人。"):(ke.textContent=`已加入：${D.map(X=>Te(X).name).join(" + ")}`,ye.textContent="继续点齐订单里还缺的原料，先后顺序不限；做好后按钮会亮起来。")}let R=D.map(K=>Te(K).name).join("、");J.setAttribute("aria-label",D.length?`当前杯子已加入：${R}`:"当前杯子是空的")}function Ie(){let c=b==="playing";O&&(O.hidden=b==="settling"||b==="ended"),be&&(be.hidden=b!=="idle",be.disabled=i),Ce&&(Ce.hidden=b!=="idle");let{complete:p}=c?Xe():{complete:null};Be&&(Be.disabled=!c||!p),ne&&(ne.disabled=!c||D.length===0),Re.forEach(R=>{let K=!c||!!p;R.disabled=K,R.classList.toggle("is-locked",K);let X=D.includes(R.dataset.ingredient);R.classList.toggle("is-added",X),R.setAttribute("aria-pressed",String(X))})}function Ds(c){return c>=3?["满星主厨，太棒啦！",`你一口气端出了 ${I.served} 杯，客人们都喝得暖乎乎的！`]:c===2?["好评如潮，两颗星到手！",`出杯 ${I.served} 杯，再快一点点就能拿到三颗星啦。`]:c===1?["第一颗星亮起来啦！",`出杯 ${I.served} 杯，小店顺利开张，下次试试冲两星！`]:["差一点点，再来一次吧！",`本班次只出了 ${I.served} 杯，出杯达到 ${w.one} 杯就能拿到第一颗星。`]}function Kt(){if(!ve)return;if(!I){ve.hidden=!0,ve.innerHTML="";return}ve.hidden=!1;let{earned:c,rewardStatus:p}=I,[R,K]=Ds(c),X=[0,1,2].map(xe=>`<img class="drink-result-star${xe<c?" is-earned":""}" style="--d:${xe*150}ms" src="${ce}" alt="">`).join(""),se="";p==="granted"?se=`<strong>+${c} 颗星星已到账</strong><small>已经放进小窝的星星余额里啦。</small>`:p==="failed"?se=`<strong class="is-error">奖励还没到账</strong><small>${fn(I.rewardError||"保存失败，请重新领取。")}</small>`:p==="pending"?se="<strong>正在结算奖励…</strong><small>马上就好。</small>":se=`<strong>本轮没有星星</strong><small>再试一次，出杯 ${w.one} 杯就能开张得星。</small>`;let oe="";if(p==="failed")oe='<button type="button" class="drink-btn drink-btn-primary drink-result-primary" id="drinkRetryRewardBtn">重新领取奖励</button>';else{let xe=p==="pending";oe=`<button type="button" class="drink-btn drink-btn-primary drink-result-primary" id="drinkPlayAgainBtn" ${xe?"disabled":""}>${xe?"结算中…":`再来一局 \xB7 用 ${n.couponsPerRound} 张券`}</button>`}ve.className=`drink-result earned-${c}`,ve.innerHTML=`
        <div class="drink-result-stars" aria-hidden="true">${X}</div>
        <p class="drink-result-kicker">本班次营业结算</p>
        <h3>${R}</h3>
        <p class="drink-result-sub">${K}</p>
        <div class="drink-result-metrics">
          <span>已出杯 <b>${I.served}</b> 杯</span>
          <span>不小心错过 <b>${I.missed}</b> 位客人</span>
          <span>最高连击 <b>\xD7${I.maxCombo}</b></span>
          <span>加错原料 <b>${I.mistakes}</b> 次</span>
        </div>
        <div class="drink-result-reward${p==="failed"?" is-error":""}">
          <span class="drink-result-reward-label">表现奖励</span>
          ${se}
        </div>
        ${oe}
      `}function Ze(){L||!M||(M.dataset.phase=b,Q(),$e(),Fe(),Ue(),Ie(),Kt())}function pt(){if(!S)return;let c=S;S=null;for(let p of c.timers)window.clearTimeout(p);for(let p of c.animations)try{p.cancel()}catch{}for(let p of c.arrivalTargets)p.classList.remove("is-mini-win-arrived");c.root.remove()}function Ns(c={}){if(L||typeof document>"u"||!document.body)return;let p=Math.max(0,Number(c.stars)||0),R=Math.max(0,Number(c.coupons)||0);if(!p&&!R)return;let K=!1;try{K=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}if(K)return;pt();let X=document.createElement("div");X.className="mini-win-burst",X.dataset.miniWinBurst="",X.setAttribute("aria-hidden","true");let se=mn.map(ie=>`<span class="mini-win-confetti${ie.shape==="ring"?" is-ring":ie.shape==="bar"?" is-bar":""}" style="--x:${ie.x}px;--y:${ie.y}px;--r:${ie.r}deg;--delay:${ie.delay}ms;--color:${ie.color};--size:${ie.size}px"></span>`).join(""),oe=(ie,Qe,_e,ht)=>`
        <div class="mini-win-item is-${ie}" data-win-reward-item="${ie}">
          <span class="mini-win-item-icon"><img src="${ht}" alt=""></span>
          <span class="mini-win-item-copy"><strong>+${_e}</strong><span>${Qe}</span></span>
        </div>`,xe=p>=3?"满星主厨，太棒啦！":p===2?"两颗星到手啦！":"星星到账啦！";X.innerHTML=`
        <span class="mini-win-backdrop"></span>
        <span class="mini-win-glow"></span>
        <span class="mini-win-particles">
          ${se}
          ${[1,2,3,4,5,6].map(ie=>`<img class="mini-win-twinkle mini-win-twinkle-${ie}" src="${ce}" alt="">`).join("")}
        </span>
        <div class="mini-win-card">
          <span class="mini-win-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.6 4.4 4.4L19 7.4"/></svg>
            营业成功
          </span>
          <div class="mini-win-headline">${xe}</div>
          <div class="mini-win-items">
            ${p>0?oe("stars","颗星星",p,ce):""}
            ${R>0?oe("coupons","张游玩券",R,Nt):""}
          </div>
          <div class="mini-win-note">营业奖励已经收进小窝啦</div>
        </div>`,document.body.appendChild(X);let Se={root:X,timers:new Set,animations:new Set,arrivalTargets:new Set};S=Se;let mt=(ie,Qe)=>{let _e=window.setTimeout(()=>{Se.timers.delete(_e),S===Se&&!L&&ie()},Qe);return Se.timers.add(_e),_e};mt(()=>{if(S!==Se)return;let ie={stars:document.querySelector('#resourceBar [data-resource="stars"]'),coupons:document.querySelector('#resourceBar [data-resource="coupons"]')};X.classList.add("is-flying");let Qe={stars:{x:window.innerWidth-116,y:34},coupons:{x:window.innerWidth-48,y:34}},_e=async(et,Tt,We)=>{let Xt=X.querySelector(`[data-win-reward-item="${et}"]`);if(!Xt)return;let gt=Xt.querySelector(".mini-win-item-icon").getBoundingClientRect(),Zt=gt.left+gt.width/2,Qt=gt.top+gt.height/2,es=ie[et],Lt=Qe[et];if(es){let qe=es.getBoundingClientRect();Lt={x:qe.left+qe.width/2,y:qe.top+qe.height/2}}let De=document.createElement("span");De.className=`mini-win-flyer is-${et}`,De.innerHTML=`<img src="${Tt}" alt="">`,De.style.left=`${Zt}px`,De.style.top=`${Qt}px`,X.appendChild(De);let Ct=Lt.x-Zt,Mt=Lt.y-Qt;if(typeof De.animate=="function"){let qe=De.animate([{transform:"translate(-50%, -50%) translate(0px, 0px) scale(1) rotate(0deg)",opacity:1,offset:0},{transform:`translate(-50%, -50%) translate(${(Ct*.42).toFixed(1)}px, ${(Mt*.42-54).toFixed(1)}px) scale(1.22) rotate(-12deg)`,opacity:1,offset:.46},{transform:`translate(-50%, -50%) translate(${Ct.toFixed(1)}px, ${Mt.toFixed(1)}px) scale(0.28) rotate(16deg)`,opacity:.16,offset:1}],{duration:880,delay:We,easing:"cubic-bezier(0.3, 0.05, 0.25, 1)",fill:"forwards"});Se.animations.add(qe);try{await qe.finished}catch{return}Se.animations.delete(qe)}else De.style.transform=`translate(-50%, -50%) translate(${Ct}px, ${Mt}px) scale(0.3)`;De.remove()};_e("stars",ce,0),_e("coupons",Nt,90);let ht=(et,Tt)=>{mt(()=>{let We=ie[et];We&&(We.classList.add("is-mini-win-arrived"),Se.arrivalTargets.add(We),mt(()=>{We.classList.remove("is-mini-win-arrived"),Se.arrivalTargets.delete(We)},720))},Tt)};ht("stars",850),ht("coupons",950),mt(()=>{S===Se&&pt()},1900)},900)}function ft(){ae!==null&&(window.clearInterval(ae),ae=null)}function Os(){ft(),y=performance.now(),ae=window.setInterval(Bs,n.ticketTickMs)}function Rs(){D.length&&(Xe().candidates.length>0||(D=[],k("这张订单已经不在啦，没做完的杯子只好倒掉重来。","warn")))}function Bs(){if(L||b!=="playing")return;let c=performance.now(),p=Math.max(0,c-y);y=c,W=Math.max(0,W-p);let R=!1,K=0,X="";if(B.length){let se=[];for(let oe of B)oe.patienceLeft-=p,oe.patienceLeft<=0?(K+=1,X=oe.customer.name):se.push(oe);K>0&&(B=se,re+=K,U=0,z=null,R=!0,Rs(),k(K>1?`有 ${K} 位客人等不及先走啦…下一杯要快一点哦。`:`${X}等不及先走啦…下一杯要快一点哦。`,"warn"))}W>0&&B.length<n.maxTickets&&(te-=p,te<=0&&(Ae(),te=de(),R=!0)),R?(Fe(),Ue(),Ie()):at(),$e(),W<=0&&Ps()}function Ps(){if(b!=="playing")return;ft(),b="settling",D=[],B=[],z=null;let c=fs($);I={served:$,missed:re,mistakes:me,maxCombo:V,earned:c,rewardStatus:"pending",rewardError:""},Ze(),Vt()}function Vt(){if(!I)return;let{earned:c}=I;if(c<=0){I.rewardStatus="none",b="ended",Ze(),F||(F=!0,g("营业结束！这次还没达到得星目标，再试一次吧。"));return}if(I.rewardStatus==="granted"||I.rewardStatus==="none")return;let p;try{p=t.grantReward({stars:c,coupons:0})}catch(R){console.error("[minigame] 发放营业奖励失败：",R),p={ok:!1,message:"奖励发放失败，请点「重新领取」。"}}L||(p&&p.ok?(I.rewardStatus="granted",I.rewardError="",b="ended",Ze(),F||(F=!0,g(`营业结束！出杯 ${$} 杯，星星 +${c} 已到账。`),Ns({stars:c,coupons:0}))):(I.rewardStatus="failed",I.rewardError=p&&p.message||"奖励发放失败，请点「重新领取」。",b="ended",Ze(),g(I.rewardError)))}function Fs(){ft(),pt(),b="playing",B=[],D=[],$=0,re=0,me=0,U=0,V=0,W=n.shiftMs,te=n.arrivalStartMs,Z=null,z=null,I=null,F=!1,Ae(),Ae(),te=de(),k("营业开始！看清订单配方，把需要的原料点齐（先后不限），做好后点「出杯」。","info"),Ze(),Os();try{let c=window.matchMedia("(prefers-reduced-motion: reduce)").matches;A.scrollIntoView({behavior:c?"auto":"smooth",block:"start"})}catch{}}function _s(){if(L||i||b==="playing"||b==="settling"||b==="ended"&&I&&I.rewardStatus==="failed")return;i=!0,Ie(),Kt();let c;try{c=t.spendCoupons(n.couponsPerRound)}catch(p){console.error("[minigame] 扣除游玩券失败：",p),c={ok:!1,message:"扣除游玩券失败，请再试一次。"}}if(i=!1,!L){if(!c||!c.ok){let p=c&&c.message||"游玩券不够，暂时不能营业。";b==="idle"&&k(`${p} 去拍一张照片就能得到新的游玩券。`,"warn"),Q(),Ie(),g(p);return}Fs()}}function qs(c){if(b!=="playing")return;let p=Te(c);if(!p)return;if(!B.length){k("客人们还在路上，先看看今日配方吧～","info");return}let{candidates:R,complete:K}=Xe();if(K){k(`「${K.name}」已经调好啦，快点点「出杯」上给客人！`,"good"),T(J,"is-reminding",360);return}if(D.includes(c)){k(`「${p.name}」已经在这杯里啦，换一味还缺的原料吧，先后顺序不限。`,"info"),T(J,"is-reminding",280);return}if(!R.some(oe=>oe.recipe.includes(c))){me+=1,U=0,D=[],Ue(),$e(),Ie(),T(Y,"is-spilling",440),k(`哎呀，这味「${p.name}」和当前订单对不上…这杯倒掉重洗，连击也断啦。`,"warn");return}D.push(c);let se=Xe();Ue(),$e(),Ie(),se.complete?(k(`「${se.complete.name}」做好啦！点下面亮起的「出杯」上给客人。`,"good"),T(J,"is-ready-pop",480)):k(`加上了「${p.name}」，继续点齐订单里还缺的原料，先后顺序不限。`,"info")}function zs(){if(b!=="playing")return;let{complete:c}=Xe();if(!c){k("这杯还没调好呢，看看订单还差哪味原料。","warn");return}let p=B.findIndex(K=>K.drinkId===c.id);if(p<0){D=[],Ue(),Ie();return}let[R]=B.splice(p,1);$+=1,U+=1,V=Math.max(V,U),D=[],z=null,B.length===0&&(te=Math.min(te,750)),k(`出杯成功！${R.customer.name}拿到了「${c.name}」${U>=2?` \xB7 连击 \xD7${U}`:""}`,"good"),T(o,"is-bumped",460),T(u,"is-bumped",460),Fe(),Ue(),$e(),Ie()}function Hs(){b!=="playing"||!D.length||(D=[],Ue(),Ie(),k("把这杯倒掉重新来过啦，不扣爱心也不扣星星，只是要花点时间。","info"))}function Yt(c){let p=c.target;if(!(p instanceof Element)||!M.contains(p))return;let R=p.closest("[data-ingredient]");if(R){R.disabled||qs(R.dataset.ingredient);return}if(p.closest("#drinkServeBtn")){Be.disabled||zs();return}if(p.closest("#drinkDumpBtn")){ne.disabled||Hs();return}if(p.closest("#drinkStartBtn")||p.closest("#drinkPlayAgainBtn")){_s();return}if(p.closest("#drinkRetryRewardBtn")){b==="ended"&&I&&I.rewardStatus==="failed"&&Vt();return}p.closest("#drinkGoCheckin")&&typeof l=="function"&&l("checkin")}M.addEventListener("click",Yt);let Jt=t.subscribe(()=>{L||(Q(),b==="idle"&&Ie())});return Ze(),()=>{L=!0,ft(),pt();for(let c of E)window.clearTimeout(c);E.clear(),typeof Jt=="function"&&Jt(),M.removeEventListener("click",Yt)}}};var jt=Object.freeze({maxDescriptionLength:1e3,maxStickers:64,baseStickerWidth:.2,minScale:.6,maxScale:1.8,scaleStep:.15,rotationStep:15}),vs=Object.freeze([{id:"star",label:"星星",src:"./assets/journal/sticker-star.svg"},{id:"heart",label:"爱心",src:"./assets/journal/sticker-heart.svg"},{id:"flower",label:"小花",src:"./assets/journal/sticker-flower.svg"},{id:"leaf",label:"小叶",src:"./assets/journal/sticker-leaf.svg"},{id:"cloud",label:"云朵",src:"./assets/journal/sticker-cloud.svg"},{id:"moon",label:"月亮",src:"./assets/journal/sticker-moon.svg"},{id:"rainbow",label:"彩虹",src:"./assets/journal/sticker-rainbow.svg"},{id:"mushroom",label:"小蘑菇",src:"./assets/journal/sticker-mushroom.svg"}].map(e=>Object.freeze(e))),lt=new Map(vs.map(e=>[e.id,e])),ks=[{x:.2,y:.2,rotation:-8},{x:.8,y:.2,rotation:7},{x:.2,y:.8,rotation:6},{x:.8,y:.8,rotation:-6},{x:.5,y:.17,rotation:4},{x:.5,y:.83,rotation:-4},{x:.16,y:.5,rotation:-9},{x:.84,y:.5,rotation:8}];function le(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Oe(e,t,a){return Math.min(a,Math.max(t,e))}function $t(e,t){let a=Number(e);return Number.isFinite(a)?a:t}function he(e,t=4){let a=10**t;return Math.round(e*a)/a}function xt(e){let t=((e+180)%360+360)%360-180;return Object.is(t,-0)?0:t}function hn(e,t=0,a=new Set){if(!e||typeof e!="object"||Array.isArray(e))return null;let l=lt.get(e.type);if(!l)return null;let n=typeof e.id=="string"&&e.id.trim()?e.id.trim().slice(0,120):`sticker_${t+1}`;if(a.has(n)){let w=2;for(;a.has(`${n}_${w}`);)w+=1;n=`${n}_${w}`}return a.add(n),{id:n,type:l.id,x:he(Oe($t(e.x,.5),.02,.98)),y:he(Oe($t(e.y,.5),.02,.98)),scale:he(Oe($t(e.scale,1),jt.minScale,jt.maxScale),2),rotation:he(xt($t(e.rotation,0)),1)}}function gn(e){if(!Array.isArray(e))return[];let t=new Set,a=[];for(let l=0;l<e.length&&a.length<jt.maxStickers;l+=1){let n=hn(e[l],l,t);n&&a.push(n)}return a}function Bt(e){let[t,a,l]=e.split("-").map(Number);return new Date(t,a-1,l)}function bs(e){return typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e)?!1:fe(Bt(e))===e}function St(e,t){let a=e&&e.records&&typeof e.records=="object"?e.records:{};for(let l of Object.values(a)){if(!Array.isArray(l))continue;let n=l.find(w=>w&&w.id===t);if(n)return n}return null}function Rt(e){let t=e&&e.records&&typeof e.records=="object"?e.records:{},a=[],l=0,n=0,w=0;for(let[j,L]of Object.entries(t))if(!(!Array.isArray(L)||!L.length)){a.push(j),l+=L.length;for(let i of L)i&&(typeof i.description=="string"&&i.description.trim()&&(n+=1),Array.isArray(i.stickers)&&(w+=i.stickers.length))}return a.sort(),{dates:a,photos:l,written:n,stickers:w}}var ws={title:"手账",styles:["./src/features/journal.css"],mount(e,{store:t,toast:a,navigate:l}){let n=jt,j=fe(new Date),L=new Map,i=null,b=null,B=!1,G=!1,_=0;e.innerHTML=`
      <div class="journal-page">
        <section class="journal-hero" aria-label="手账介绍">
          <div class="journal-hero-copy">
            <p class="eyebrow">第 4 批 \xB7 手账</p>
            <h1>把今天的小事，<span class="journal-accent">贴进手账里。</span></h1>
            <p class="journal-hero-sub">照片已经替你留住了那一刻。在这里写几句当时的心情，再贴上喜欢的贴纸；原图不会被改动，文字和贴纸都会保存在这台设备里。</p>
            <div class="journal-stats" id="journalStats" aria-label="手账统计"></div>
          </div>
          <div class="journal-hero-art" aria-hidden="true">
            <span class="journal-art-tape"></span>
            <div class="journal-art-page">
              <span class="journal-art-title">TODAY'S LITTLE THINGS</span>
              <div class="journal-art-photo">
                <span class="journal-art-sun"></span>
                <span class="journal-art-hill"></span>
                <span class="journal-art-window"></span>
                <img class="journal-art-sticker journal-art-rainbow" src="./assets/journal/sticker-rainbow.svg" alt="">
                <img class="journal-art-sticker journal-art-heart" src="./assets/journal/sticker-heart.svg" alt="">
              </div>
              <div class="journal-art-lines"><span></span><span></span><span></span></div>
            </div>
            <img class="journal-art-float journal-art-flower" src="./assets/journal/sticker-flower.svg" alt="">
            <img class="journal-art-float journal-art-star" src="./assets/journal/sticker-star.svg" alt="">
          </div>
        </section>

        <div class="journal-layout">
          <div class="journal-main">
            <nav class="card journal-datebar" id="journalDateBar" aria-label="选择手账日期"></nav>
            <div class="journal-entries" id="journalEntries" aria-live="polite"></div>
          </div>
          <aside class="journal-aside" aria-label="手账目录与提示">
            <section class="card journal-index" id="journalIndex" aria-labelledby="journalIndexTitle"></section>
            <section class="journal-tip">
              <p class="journal-tip-title"><span aria-hidden="true">✎</span> 手账小贴士</p>
              <p>照片、文字和贴纸只保存在当前浏览器。修改不会动原图，点击「保存这一页」后刷新或重新打开也还在。</p>
            </section>
          </aside>
        </div>
      </div>
    `;let z=e.querySelector(".journal-page"),Z=e.querySelector("#journalStats"),D=e.querySelector("#journalDateBar"),$=e.querySelector("#journalEntries"),re=e.querySelector("#journalIndex"),me=null;function U(r){typeof a=="function"&&r&&a(r)}function V(r){return St(t.getState(),r)}function W(r){return gn(r&&r.stickers)}function te(r){let s=L.get(r.id);return s||(s={description:(typeof r.description=="string"?r.description:"").slice(0,n.maxDescriptionLength),stickers:W(r)},L.set(r.id,s)),s}function ae(r,s){let f=L.get(r.id);if(f)return f;let g=s&&St(s,r.id)||r;return{description:(typeof g.description=="string"?g.description:"").slice(0,n.maxDescriptionLength),stickers:W(g)}}function y(r){return`
        <span class="journal-stat journal-stat-honey">手账天数 <b>${r.dates.length}</b> 天</span>
        <span class="journal-stat">收下照片 <b>${r.photos}</b> 张</span>
        <span class="journal-stat journal-stat-clay">提笔写下 <b>${r.written}</b> 篇</span>
        <span class="journal-stat journal-stat-sage">贴上贴纸 <b>${r.stickers}</b> 枚</span>`}function I(){let r=fe(new Date),s=j===r,f=t.getRecordsByDate(j);return`
        <button type="button" class="journal-daynav" data-day-nav="-1" aria-label="前一天" title="前一天">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>
        </button>
        <div class="journal-dayinfo">
          <span class="journal-day-badge${s?" is-today":""}">${s?"今天":"回看"}</span>
          <div class="journal-day-copy">
            <strong id="journalDateTitle">${le(Ne(Bt(j)))}</strong>
            <span class="journal-day-sub">${f.length?`这一天收下了 ${f.length} 张照片`:"这一天还没有手账页"}</span>
          </div>
        </div>
        <button type="button" class="journal-daynav" data-day-nav="1" aria-label="后一天" title="后一天" ${j<r?"":"disabled"}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg>
        </button>
        <div class="journal-daytools">
          <label class="journal-datefield" title="选择日期">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>
            <span class="visually-hidden">选择要翻看的日期</span>
            <input type="date" id="journalDateInput" value="${j}" max="${r}" aria-label="选择要翻看的日期">
          </label>
          <button type="button" class="journal-todaybtn" id="journalTodayBtn" ${s?"hidden":""}>回到今天</button>
        </div>`}function F(r){let s=fe(new Date),f=r.dates.slice().reverse(),g=f.map(T=>{let P=Bt(T),Q=t.getRecordsByDate(T),we=Q.filter(Fe=>typeof Fe.description=="string"&&Fe.description.trim()).length,$e=Q.reduce((Fe,ut)=>Fe+(Array.isArray(ut.stickers)?ut.stickers.length:0),0),de=[`${Q.length} 张照片`];$e&&de.push(`${$e} 枚贴纸`),we&&de.push(`${we} 篇有文字`);let Ae=T===j,at=(P.getDate()+P.getMonth())%4;return`
          <li>
            <button type="button" class="journal-index-item${Ae?" is-active":""}" data-pick-date="${T}" ${Ae?'aria-current="date"':""}>
              <span class="journal-index-day journal-tone-${at}"><b>${P.getDate()}</b><small>${P.getMonth()+1}月</small></span>
              <span class="journal-index-copy">
                <strong>${le(Ne(P))}${T===s?"<em>今天</em>":""}</strong>
                <small>${de.join(" \xB7 ")}</small>
              </span>
              <svg class="journal-index-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg>
            </button>
          </li>`}).join(""),k=f.length?`<ol class="journal-index-list">${g}</ol>`:`<div class="journal-index-empty">
            <span class="journal-index-empty-icon" aria-hidden="true"><img src="./assets/icons/menu-journal.svg" alt=""></span>
            <strong>目录还是空的</strong>
            <p>去照片打卡收下第一张照片，这里就会多出第一篇手账。</p>
          </div>`;return`
        <div class="journal-index-head">
          <div>
            <p class="section-kicker">JOURNAL INDEX</p>
            <h2 id="journalIndexTitle">手账目录</h2>
          </div>
          <span class="journal-index-count">${r.dates.length} 天</span>
        </div>
        ${k}`}function S(r,s){let f=lt.get(r.type);if(!f)return"";let g=!!(i&&i.recordId===s&&i.stickerId===r.id),k=n.baseStickerWidth*r.scale*100,T=`${f.label}贴纸${g?"，已选中":""}。按住拖动可以换位置。`;return`<button type="button" class="journal-sticker${g?" is-selected":""}" data-record-id="${le(s)}" data-sticker-id="${le(r.id)}" data-sticker-type="${r.type}" aria-label="${le(T)}" aria-pressed="${g?"true":"false"}" style="left:${(r.x*100).toFixed(3)}%;top:${(r.y*100).toFixed(3)}%;width:${k.toFixed(3)}%;transform:translate(-50%, -50%) rotate(${r.rotation}deg)"><img src="${f.src}" alt="" draggable="false"></button>`}function E(r){if(!i||i.recordId!==r)return'<span class="journal-tools-hint"><span class="journal-tools-dot" aria-hidden="true"></span>点选照片上的贴纸，可以拖动、缩放、旋转或取下。</span>';let s=V(r);if(!s)return'<span class="journal-tools-hint">点选照片上的贴纸，可以拖动、缩放、旋转或取下。</span>';let g=(te&&L.get(r)?.stickers||W(s)).find(T=>T.id===i.stickerId),k=g?lt.get(g.type):null;return!g||!k?'<span class="journal-tools-hint">点选照片上的贴纸，可以拖动、缩放、旋转或取下。</span>':`
        <span class="journal-tools-selected">
          <span class="journal-tools-swatch" aria-hidden="true"><img src="${k.src}" alt=""></span>
          <span class="journal-tools-copy"><strong>${k.label}贴纸</strong><small>按住可拖动换位置</small></span>
        </span>
        <span class="journal-tool-group" role="group" aria-label="调整选中的贴纸">
          <button type="button" class="journal-tool" data-sticker-tool="smaller" aria-label="缩小贴纸" title="缩小" ${g.scale<=n.minScale+1e-4?"disabled":""}>−</button>
          <button type="button" class="journal-tool" data-sticker-tool="larger" aria-label="放大贴纸" title="放大" ${g.scale>=n.maxScale-1e-4?"disabled":""}>+</button>
          <button type="button" class="journal-tool" data-sticker-tool="rotate-left" aria-label="向左旋转贴纸" title="向左转 15\xB0">↺</button>
          <button type="button" class="journal-tool" data-sticker-tool="rotate-right" aria-label="向右旋转贴纸" title="向右转 15\xB0">↻</button>
          <button type="button" class="journal-tool journal-tool-remove" data-sticker-tool="remove" aria-label="取下选中的贴纸">取下</button>
        </span>`}function M(r,s,f){let k=ae(r,null),T=L.has(r.id),P=k.description,Q=k.stickers.length,we=Q>=n.maxStickers,$e=vs.map(de=>`
        <button type="button" class="journal-palette-btn" data-sticker-add="${de.id}" aria-label="贴上${de.label}贴纸" title="贴上${de.label}贴纸" ${we?"disabled":""}>
          <img src="${de.src}" alt="" draggable="false">
          <span>${de.label}</span>
        </button>`).join("");return`
        <article class="card journal-entry" data-entry-id="${le(r.id)}" data-dirty="${T?"true":"false"}">
          <div class="journal-entry-photo">
            <div class="journal-photo" data-photo-for="${le(r.id)}">
              <span class="journal-photo-state">正在翻开照片…</span>
              <div class="journal-sticker-layer" aria-label="照片上的贴纸">${k.stickers.map(de=>S(de,r.id)).join("")}</div>
            </div>
            <div class="journal-photo-foot">
              <span class="journal-photo-time">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>
                ${le(it(r.createdAt))} 拍下
              </span>
              <span class="journal-photo-note">仅存本机 \xB7 原图不改</span>
            </div>
          </div>
          <div class="journal-entry-editor">
            <header class="journal-entry-head">
              <div>
                <p class="section-kicker">ENTRY \xB7 ${String(s+1).padStart(2,"0")}</p>
                <h2>${f>1?`这一天的第 ${s+1} 篇`:"这一天的手账"}</h2>
              </div>
              <span class="journal-save-state" data-state-for="${le(r.id)}" data-state="${T?"dirty":"saved"}" role="status">${T?"有未保存的修改":"已保存"}</span>
            </header>

            <div class="journal-desc-field">
              <div class="journal-field-head">
                <label for="desc-${le(r.id)}">这一页想写点什么？</label>
                <span class="journal-counter" data-count-for="${le(r.id)}">${P.length} / ${n.maxDescriptionLength}</span>
              </div>
              <textarea id="desc-${le(r.id)}" class="journal-desc" data-desc-for="${le(r.id)}" maxlength="${n.maxDescriptionLength}" rows="5" placeholder="今天发生了什么？写下一点心情或小发现…" spellcheck="false">${le(P)}</textarea>
            </div>

            <div class="journal-sticker-box">
              <div class="journal-field-head">
                <span class="journal-sticker-title">贴纸收藏</span>
                <span class="journal-counter" data-stickers-count-for="${le(r.id)}">已贴 ${Q} / ${n.maxStickers}</span>
              </div>
              <div class="journal-palette" role="group" aria-label="选择要贴上的贴纸">${$e}</div>
            </div>

            <div class="journal-tools" data-tools-for="${le(r.id)}" aria-live="polite">${E(r.id)}</div>

            <div class="journal-entry-actions">
              <button type="button" class="btn btn-ghost btn-sm journal-discard" data-entry-action="discard" data-record="${le(r.id)}" ${T?"":"disabled"}>还原修改</button>
              <button type="button" class="btn btn-primary btn-sm journal-save" data-entry-action="save" data-record="${le(r.id)}" ${T?"":"disabled"}>保存这一页</button>
            </div>
          </div>
        </article>`}function A(){let r=fe(new Date),s=j===r,f=Rt(t.getState()),g="";if(s){if(g+='<button type="button" class="btn btn-primary" data-empty-action="checkin">去拍一张照片</button>',f.dates.length){let k=f.dates[f.dates.length-1];g+=`<button type="button" class="btn btn-ghost" data-pick-date="${k}">翻看最近的手账</button>`}}else{g+='<button type="button" class="btn btn-primary" data-empty-action="today">回到今天</button>';let k=f.dates.slice().reverse().find(T=>T!==j);k&&(g+=`<button type="button" class="btn btn-ghost" data-pick-date="${k}">看最近有记录的一天</button>`)}return`
        <section class="card journal-empty" aria-label="空状态">
          <div class="journal-empty-art" aria-hidden="true">
            <span class="journal-empty-paper"><img src="./assets/icons/menu-journal.svg" alt=""></span>
            <img class="journal-empty-sticker journal-empty-one" src="./assets/journal/sticker-star.svg" alt="">
            <img class="journal-empty-sticker journal-empty-two" src="./assets/journal/sticker-leaf.svg" alt="">
          </div>
          <p class="section-kicker">${s?"TODAY":"THAT DAY"}</p>
          <h2>${s?"今天的手账页还空着":"这一天还没有手账页"}</h2>
          <p class="journal-empty-text">${s?"先去拍一张今天的小事，照片会自动出现在手账里，等你来写、来贴。":"没有打卡记录的日子不会生成手账。翻翻别的日期，或者回到今天记录一笔吧。"}</p>
          <div class="journal-empty-actions">${g}</div>
        </section>`}function H(r){$.querySelectorAll(".journal-photo[data-photo-for]").forEach(s=>{let f=s.dataset.photoFor,g=s.querySelector(".journal-photo-state");Promise.resolve(t.getPhotoUrl(f)).then(k=>{if(B||r!==_)return;if(!k){s.classList.add("is-missing"),g&&(g.textContent="照片没找到");return}let T=new Image;T.className="journal-photo-img",T.alt="手账照片",T.decoding="async",T.draggable=!1,T.onload=()=>{if(B||r!==_)return;let P=T.naturalWidth||4,Q=T.naturalHeight||3;s.style.aspectRatio=`${P} / ${Q}`,s.classList.add("has-image")},T.onerror=()=>{B||r!==_||(s.classList.add("is-missing"),g&&(g.textContent="照片读取失败"))},T.src=k,s.insertBefore(T,s.firstChild)}).catch(k=>{B||r!==_||(console.warn("[journal] 读取照片失败：",k),s.classList.add("is-missing"),g&&(g.textContent="照片读取失败"))})})}function q(){Z&&(Z.innerHTML=y(Rt(t.getState())))}function m(){D&&(D.innerHTML=I())}function h(){re&&(re.innerHTML=F(Rt(t.getState())))}function o(){if(!$)return;let r=++_,s=t.getRecordsByDate(j).slice().sort((f,g)=>(f.createdAt||0)-(g.createdAt||0));if(!s.length){$.innerHTML=A();return}$.innerHTML=s.map((f,g)=>M(f,g,s.length)).join(""),H(r)}function d(){B||(q(),m(),h(),o())}function u(r){return Array.from($.querySelectorAll("[data-entry-id]")).find(s=>s.dataset.entryId===r)||null}function v(r){let s=V(r),f=u(r);if(!s||!f)return;let k=!!L.get(r),T=ae(s);f.dataset.dirty=k?"true":"false";let P=f.querySelector("[data-state-for]");P&&(P.dataset.state=k?"dirty":"saved",P.textContent=k?"有未保存的修改":"已保存");let Q=f.querySelector("[data-count-for]");Q&&(Q.textContent=`${T.description.length} / ${n.maxDescriptionLength}`);let we=f.querySelector("[data-stickers-count-for]");we&&(we.textContent=`已贴 ${T.stickers.length} / ${n.maxStickers}`);let $e=T.stickers.length>=n.maxStickers;f.querySelectorAll("[data-sticker-add]").forEach(at=>{at.disabled=$e});let de=f.querySelector('[data-entry-action="save"]');de&&(de.disabled=!k);let Ae=f.querySelector('[data-entry-action="discard"]');Ae&&(Ae.disabled=!k)}function x(){$.querySelectorAll(".journal-sticker").forEach(r=>{let s=!!(i&&r.dataset.recordId===i.recordId&&r.dataset.stickerId===i.stickerId);r.classList.toggle("is-selected",s),r.setAttribute("aria-pressed",s?"true":"false");let f=lt.get(r.dataset.stickerType);f&&r.setAttribute("aria-label",`${f.label}贴纸${s?"，已选中":""}。按住拖动可以换位置。`)}),$.querySelectorAll("[data-tools-for]").forEach(r=>{(!i||r.dataset.toolsFor===i.recordId)&&(r.innerHTML=E(r.dataset.toolsFor))})}function N(r,s){let f=V(r);!f||!ae(f).stickers.some(k=>k.id===s)||(i={recordId:r,stickerId:s},x())}function C(r){let s=r.target.closest("textarea[data-desc-for]");if(!s||!$.contains(s))return;let f=s.dataset.descFor,g=V(f);if(!g)return;let k=s.value;k.length>n.maxDescriptionLength&&(k=k.slice(0,n.maxDescriptionLength),s.value=k);let T=te(g);T.description=k,v(f)}function O(r,s){let f=V(r),g=lt.get(s);if(!f||!g)return;let k=te(f);if(k.stickers.length>=n.maxStickers){U(`贴纸最多贴 ${n.maxStickers} 张，先取下几张再贴吧。`);return}let T=k.stickers.length,P=ks[T%ks.length],Q=(T%3-1)*.016,we={id:kt("sticker"),type:g.id,x:he(Oe(P.x+Q,.05,.95)),y:he(Oe(P.y+Q,.05,.95)),scale:1,rotation:P.rotation};k.stickers.push(we),i={recordId:r,stickerId:we.id},o()}function Y(r,s){let f=V(r);if(!f||!i||i.recordId!==r||!ae(f).stickers.find(Q=>Q.id===i.stickerId))return;let k=te(f),T=k.stickers.findIndex(Q=>Q.id===i.stickerId);if(T<0)return;let P=k.stickers[T];if(s==="remove"){k.stickers.splice(T,1),i=null,o();return}if(s==="smaller")P.scale=he(Oe(P.scale-n.scaleStep,n.minScale,n.maxScale),2);else if(s==="larger")P.scale=he(Oe(P.scale+n.scaleStep,n.minScale,n.maxScale),2);else if(s==="rotate-left")P.rotation=he(xt(P.rotation-n.rotationStep),1);else if(s==="rotate-right")P.rotation=he(xt(P.rotation+n.rotationStep),1);else return;o()}function J(r,s){let f=n.baseStickerWidth*s.scale*100;r.style.left=`${(s.x*100).toFixed(3)}%`,r.style.top=`${(s.y*100).toFixed(3)}%`,r.style.width=`${f.toFixed(3)}%`,r.style.transform=`translate(-50%, -50%) rotate(${s.rotation}deg)`}function ke(r,s){let f=n.baseStickerWidth*r.scale/2,g=s.width>0?f*(s.width/s.height):f;r.x=he(f>=.5?.5:Oe(r.x,f,1-f)),r.y=he(g>=.5?.5:Oe(r.y,g,1-g))}function ye(r){if(B||r.pointerType==="mouse"&&r.button!==0)return;let s=r.target.closest(".journal-sticker");if(!s||!$.contains(s))return;let f=s.dataset.recordId,g=s.dataset.stickerId;if(!V(f))return;N(f,g);let T=s.closest(".journal-photo");if(T){b={recordId:f,stickerId:g,pointerId:r.pointerId,el:s,frame:T,moved:!1,startClientX:r.clientX,startClientY:r.clientY,startX:0,startY:0};try{s.setPointerCapture(r.pointerId)}catch{}r.preventDefault()}}function Re(r){let s=b;if(!s||B||r.pointerId!==s.pointerId)return;let f=r.clientX-s.startClientX,g=r.clientY-s.startClientY;if(!s.moved&&Math.hypot(f,g)<4)return;let k=V(s.recordId);if(k){if(!s.moved){let P=te(k).stickers.find(Q=>Q.id===s.stickerId);if(!P){b=null;return}s.sticker=P,s.frameRect=s.frame.getBoundingClientRect(),s.startX=P.x,s.startY=P.y,s.moved=!0,s.el.classList.add("is-dragging")}!s.sticker||!s.frameRect||s.frameRect.width<=0||s.frameRect.height<=0||(s.sticker.x=s.startX+f/s.frameRect.width,s.sticker.y=s.startY+g/s.frameRect.height,ke(s.sticker,s.frameRect),J(s.el,s.sticker),r.preventDefault())}}function ne(r){let s=b;if(!(!s||r&&r.pointerId!==void 0&&r.pointerId!==s.pointerId)){b=null,s.el.classList.remove("is-dragging");try{s.el.releasePointerCapture(s.pointerId)}catch{}s.moved&&v(s.recordId)}}function Be(r){L.has(r)&&(L.delete(r),i&&i.recordId===r&&(i=null),o(),U("已还原到上次保存的样子。"))}function Je(r){let s=L.get(r);if(!s)return;let f={description:s.description.slice(0,n.maxDescriptionLength),stickers:s.stickers.map(k=>({id:k.id,type:k.type,x:he(k.x),y:he(k.y),scale:he(k.scale,2),rotation:he(xt(k.rotation),1)}))},g;G=!0;try{g=t.updateJournal(r,f)}catch(k){console.error("[journal] 保存手账失败：",k),g={ok:!1,message:"保存失败，请再试一次。"}}finally{G=!1}B||(g&&g.ok?(L.get(r)===s&&L.delete(r),i&&i.recordId===r&&(i=null),d(),U("手账保存好啦，刷新后也会记得。")):(v(r),U(g&&g.message||"保存失败，请再试一次。")))}function Ce(){if(!D||typeof D.scrollIntoView!="function")return;let r=!1;try{r=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}D.scrollIntoView({behavior:r?"auto":"smooth",block:"start"})}function be(r,s={}){if(!bs(r))return;let f=fe(new Date),g=r>f?f:r;g!==j&&(b&&ne(),j=g,i=null,d(),s.scroll&&Ce())}function ve(r){let s=r.target.closest("#journalTodayBtn");if(s&&z.contains(s)){be(fe(new Date));return}let f=r.target.closest("[data-day-nav]");if(f&&z.contains(f)){if(f.disabled)return;let T=Number(f.dataset.dayNav);Number.isFinite(T)&&T!==0&&be(ot(j,T));return}let g=r.target.closest("[data-pick-date]");if(g&&z.contains(g)){be(g.dataset.pickDate,{scroll:!0});return}let k=r.target.closest("[data-empty-action]");k&&z.contains(k)&&(k.dataset.emptyAction==="checkin"?typeof l=="function"&&l("checkin"):k.dataset.emptyAction==="today"&&be(fe(new Date)))}function Pe(r){let s=r.target.closest("#journalDateInput");if(!s||!D.contains(s))return;if(!s.value||!bs(s.value)){s.value=j;return}let f=fe(new Date),g=s.value>f?f:s.value;if(g===j){s.value=j;return}be(g)}function Me(r){let s=r.target;if(!$.contains(s))return;let f=s.closest("[data-sticker-add]");if(f){if(f.disabled)return;let P=f.closest("[data-entry-id]");P&&O(P.dataset.entryId,f.dataset.stickerAdd);return}let g=s.closest("[data-sticker-tool]");if(g){if(g.disabled)return;let P=g.closest("[data-tools-for]");P&&Y(P.dataset.toolsFor,g.dataset.stickerTool);return}let k=s.closest("[data-entry-action]");if(k){if(k.disabled)return;let P=k.dataset.record;k.dataset.entryAction==="save"?Je(P):k.dataset.entryAction==="discard"&&Be(P);return}let T=s.closest(".journal-sticker");T&&N(T.dataset.recordId,T.dataset.stickerId)}z.addEventListener("click",ve),D.addEventListener("change",Pe),$.addEventListener("input",C),$.addEventListener("click",Me),$.addEventListener("pointerdown",ye),$.addEventListener("pointermove",Re),$.addEventListener("pointerup",ne),$.addEventListener("pointercancel",ne),$.addEventListener("lostpointercapture",ne);let ge=t.subscribe(()=>{if(B||G)return;let r=t.getState();for(let s of Array.from(L.keys()))St(r,s)||L.delete(s);if(i){let s=St(r,i.recordId);(s?L.get(s.id)?.stickers||W(s):[]).some(g=>g.id===i.stickerId)||(i=null)}b&&ne(),d()});return d(),()=>{B=!0,_+=1,b&&ne(),typeof ge=="function"&&ge(),z.removeEventListener("click",ve),D.removeEventListener("change",Pe),$.removeEventListener("input",C),$.removeEventListener("click",Me),$.removeEventListener("pointerdown",ye),$.removeEventListener("pointermove",Re),$.removeEventListener("pointerup",ne),$.removeEventListener("pointercancel",ne),$.removeEventListener("lostpointercapture",ne)}}};var Ft=Object.freeze({cycleLength:7,rewardStateLabels:Object.freeze({claimed:"已领取",claimable:"可领取",locked:"未达成"})});function $s(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Le(e,t=0){let a=Number(e);return!Number.isFinite(a)||a<0?t:Math.floor(a)}function yn(e,t=Ft.cycleLength){if(!Array.isArray(e))return[];let a=new Set,l=[];for(let n of e){if(!n||typeof n!="object")continue;let w=Le(n.day,0);if(w<1||w>t||a.has(w))continue;a.add(w);let j=n.state==="claimed"||n.state==="claimable"?n.state:"locked";l.push({day:w,stars:Le(n.stars,0),coupons:Le(n.coupons,0),state:j})}return l.sort((n,w)=>n.day-w.day)}var Pt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.6 4.4 4.4L19 7.4"/></svg>',rt="./assets/icons/icon-star.svg",Ss="./assets/icons/icon-coupon.svg";function kn(e={}){let t=[];return Number(e.stars)>0&&t.push(`星星 +${e.stars}`),Number(e.coupons)>0&&t.push(`游玩券 +${e.coupons}`),t.join("，")}function bn(e){if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e))return"还没有记录";let[t,a,l]=e.split("-").map(Number),n=new Date(t,a-1,l);return Number.isNaN(n.getTime())?"还没有记录":Ne(n)}var xs={title:"连续奖励",styles:["./src/features/streak.css"],mount(e,{store:t,toast:a,navigate:l}){let n=Ft.cycleLength,w=!1,j=null;e.innerHTML='<div class="streak-page" id="streakPage"></div>';let L=e.querySelector("#streakPage");function i(y){typeof a=="function"&&y&&a(y)}function b(){let y=t.getState(),I={stars:Le(y&&y.resources&&y.resources.stars,0),coupons:Le(y&&y.resources&&y.resources.coupons,0)},F;try{F=t.getStreakInfo()||{}}catch(u){console.error("[streak] 读取连续天数失败：",u),F={}}let S=Le(F.current,0),E=!!F.todayChecked,M=Le(F.totalDays,0),A=typeof F.lastCheckinDate=="string"?F.lastCheckinDate:null,H=typeof t.getStreakRewardStatus=="function"&&typeof t.claimStreakReward=="function",q=!1,m=null;if(H)try{let u=t.getStreakRewardStatus();u&&typeof u=="object"&&(q=!0,m={current:Le(u.current,S),cycle:Math.max(1,Le(u.cycle,1)),cycleDay:Le(u.cycleDay,0),milestones:yn(u.milestones,n)})}catch(u){console.error("[streak] 读取连续奖励状态失败：",u)}let h=q?m.current:S,o=q?m.cycle:1,d=q?m.cycleDay:h>0?(h-1)%n+1:0;return{resources:I,current:h,todayChecked:E,totalDays:M,lastCheckinDate:A,apiReady:H,statusOk:q,cycle:o,cycleDay:d,reached:Math.min(n,Math.max(0,d)),milestones:q?m.milestones:[]}}function B(y){return`
        <section class="streak-hero" aria-label="连续奖励介绍">
          <div class="streak-hero-copy">
            <p class="eyebrow">第 5 批 \xB7 连续奖励</p>
            <h1>每天来一点，<span class="streak-accent">把奖励攒进小窝里。</span></h1>
            <p class="streak-hero-sub">每天至少拍一张照片就算打卡一天，同一天多拍不重复计天。连续天数达到奖励档位后，就能在这里手动领取额外奖励；7 天一轮，可以一轮一轮慢慢攒。</p>
            <div class="streak-stats" id="streakStats" aria-label="连签概况">
              <span class="streak-stat streak-stat-clay">当前连续 <b>${y.current}</b> 天</span>
              <span class="streak-stat ${y.todayChecked?"streak-stat-sage":"streak-stat-honey"}">${y.todayChecked?"今天已打卡":"今天还没打卡"}</span>
              <span class="streak-stat">累计打卡 <b>${y.totalDays}</b> 天</span>
              <span class="streak-stat">星星 <b>${y.resources.stars}</b> \xB7 游玩券 <b>${y.resources.coupons}</b></span>
            </div>
          </div>
          <div class="streak-hero-art" aria-hidden="true">
            <span class="streak-art-halo"></span>
            <div class="streak-art-card">
              <span class="streak-art-tape"></span>
              <img src="./assets/icons/menu-streak.svg" alt="">
              <span class="streak-art-caption">每天来一点，惊喜多一点</span>
            </div>
            <span class="streak-art-chip streak-art-star"><img src="${rt}" alt=""></span>
            <span class="streak-art-chip streak-art-coupon"><img src="${Ss}" alt=""></span>
            <span class="streak-art-dot streak-art-dot-one"></span>
            <span class="streak-art-dot streak-art-dot-two"></span>
          </div>
        </section>`}function G(y){let I=y.todayChecked&&y.cycleDay>=1&&y.cycleDay<=n?y.cycleDay:null,F=new Map(y.milestones.map(E=>[E.day,E])),S=[];for(let E=1;E<=n;E+=1){let M=E<=y.reached,A=F.get(E)||null,H=["streak-day"];M&&H.push("is-reached"),E===I&&H.push("is-today"),A&&H.push("has-reward",`is-${A.state}`);let q=`第 ${E} 天，${M?"已点亮":"未点亮"}`;if(E===I&&(q+="，今天"),A){let h=[];A.stars>0&&h.push(`星星 ${A.stars} 颗`),A.coupons>0&&h.push(`游玩券 ${A.coupons} 张`),q+=`，奖励：${h.join("、")||"无"}，${Ft.rewardStateLabels[A.state]}`}let m="&nbsp;";if(A){let h=A.state==="claimed"?"已领":A.state==="claimable"?"可领":"奖励";m=`<img src="${rt}" alt="">${h}`}S.push(`
          <li class="${H.join(" ")}" data-track-day="${E}" aria-label="${$s(q)}">
            <span class="streak-day-node" aria-hidden="true">${M?Pt:`<span>${E}</span>`}</span>
            <span class="streak-day-label" aria-hidden="true">第${E}天</span>
            <span class="streak-day-tag${A?` is-${A.state}`:" is-plain"}" aria-hidden="true">${m}</span>
          </li>`)}return`<ol class="streak-track" aria-label="本轮 7 天打卡进度">${S.join("")}</ol>`}function _(y){return y.todayChecked?`
          <div class="streak-today is-done">
            <span class="streak-today-icon" aria-hidden="true">${Pt}</span>
            <div class="streak-today-copy">
              <strong>今天已经打卡啦</strong>
              <p>${y.current>0?`已经连续点亮 ${y.current} 天，明天的同一份小事也别忘了哦。`:"今天的小事已经收下，明天再来就能接着累计连续天数。"}</p>
            </div>
          </div>`:y.current>0?`
          <div class="streak-today is-pending">
            <span class="streak-today-icon" aria-hidden="true">!</span>
            <div class="streak-today-copy">
              <strong>今天还没打卡，连续 ${y.current} 天等你守住</strong>
              <p>拍一张照片就算今天也来过；同一天多拍几张，也只算一天。</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm streak-go-btn" data-go-checkin>去打卡</button>
          </div>`:`
        <div class="streak-today is-start">
          <span class="streak-today-icon" aria-hidden="true"><img src="${rt}" alt=""></span>
          <div class="streak-today-copy">
            <strong>从今天开始，点亮连续第 1 天</strong>
            <p>拍下一件今天的小事，明天接着来，就能慢慢攒到奖励档位。</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm streak-go-btn" data-go-checkin>去打卡</button>
        </div>`}function z(y,I){if(y.state==="claimed")return"已领取";if(y.state==="claimable")return"可领取";let F=y.day-I.reached;return F>0?`还差 ${F} 天`:"待解锁"}function Z(y,I){let{state:F,day:S,stars:E,coupons:M}=y,A=z(y,I),H=[];E>0&&H.push(`<span class="streak-gift streak-gift-stars"><img src="${rt}" alt=""><span><b>+${E}</b> 颗星星</span></span>`),M>0&&H.push(`<span class="streak-gift streak-gift-coupons"><img src="${Ss}" alt=""><span><b>+${M}</b> 张游玩券</span></span>`),H.length||H.push('<span class="streak-gift streak-gift-none">本轮心意奖励</span>');let q="";return F==="claimable"?q=`<button type="button" class="btn btn-primary streak-claim-btn" data-claim-day="${S}" ${j!==null?"disabled":""}>${j===S?"领取中…":"领取奖励"}</button>`:F==="claimed"?q=`<button type="button" class="streak-claim-btn is-claimed" disabled><span aria-hidden="true">${Pt}</span>已领取</button>`:q=`<button type="button" class="streak-claim-btn is-locked" disabled>连续第 ${S} 天可领</button>`,`
        <article class="streak-reward is-${F}${j===S?" is-claiming":""}" data-reward-day="${S}" data-reward-state="${F}">
          <div class="streak-reward-head">
            <span class="streak-reward-day">连续第 <b>${S}</b> 天</span>
            <span class="streak-reward-state">${A}</span>
          </div>
          <div class="streak-reward-gifts">${H.join("")}</div>
          ${q}
        </article>`}function D(y){return y.apiReady?y.statusOk?y.milestones.length?`<div class="streak-rewards-list" aria-live="polite">${y.milestones.map(I=>Z(I,y)).join("")}</div>`:`<div class="streak-notice" role="status"><span class="streak-notice-icon" aria-hidden="true"><img src="${rt}" alt=""></span><div><strong>本轮奖励正在准备中</strong><p>继续连续打卡，达到档位后这里会出现可以领取的奖励。</p></div></div>`:`
          <div class="streak-notice is-warn" role="alert">
            <span class="streak-notice-icon" aria-hidden="true"><img src="${rt}" alt=""></span>
            <div>
              <strong>暂时读不到奖励状态</strong>
              <p>你的打卡记录和已有资源没有受影响。请稍后刷新页面再试一次。</p>
            </div>
          </div>`:`
          <div class="streak-notice" role="status">
            <span class="streak-notice-icon" aria-hidden="true"><img src="./assets/icons/menu-streak.svg" alt=""></span>
            <div>
              <strong>奖励领取功能还在准备中</strong>
              <p>现在可以先查看你的连续打卡进度；领奖通道接入后，达到档位就能在这里手动领取。已经到账的星星、游玩券、家具、照片和手账都不会受影响。</p>
            </div>
          </div>`}function $(y){let I=Math.round(y.reached/n*100);return`
        <section class="card streak-round" aria-labelledby="streakRoundTitle">
          <div class="streak-round-head">
            <div>
              <p class="section-kicker">STREAK ROUND</p>
              <h2 id="streakRoundTitle">本轮 ${n} 天进度</h2>
            </div>
            <span class="streak-cycle-pill">第 ${y.cycle} 轮</span>
          </div>

          <div class="streak-progress-row" aria-hidden="true">
            <span>已点亮 <b>${y.reached}</b> / ${n} 天</span>
            <span class="streak-progress-bar"><i style="width:${I}%"></i></span>
            <span>${I}%</span>
          </div>

          ${G(y)}
          ${_(y)}

          <div class="streak-rewards">
            <div class="streak-rewards-head">
              <div>
                <p class="section-kicker">ROUND REWARDS</p>
                <h3>本轮奖励</h3>
              </div>
              <span class="streak-rewards-hint">达标后手动领取 \xB7 每轮每档一次</span>
            </div>
            ${D(y)}
          </div>
        </section>`}function re(y){let I=bn(y.lastCheckinDate);return`
        <section class="card streak-summary" aria-labelledby="streakSummaryTitle">
          <div class="streak-summary-head">
            <div>
              <p class="section-kicker">MY STREAK</p>
              <h2 id="streakSummaryTitle">我的连签记录</h2>
            </div>
            <span class="streak-summary-icon" aria-hidden="true"><img src="./assets/icons/menu-streak.svg" alt=""></span>
          </div>
          <div class="streak-summary-main">
            <span class="streak-summary-number"><strong id="streakCurrent">${y.current}</strong><span>天</span></span>
            <p>当前连续打卡<br><span>${y.todayChecked?"今天已续上，真棒":y.current>0?"今天打卡就能继续连上":"从今天开始攒起来"}</span></p>
          </div>
          <dl class="streak-facts">
            <div><dt>今天</dt><dd class="${y.todayChecked?"is-done":"is-pending"}">${y.todayChecked?"已打卡":"还没打卡"}</dd></div>
            <div><dt>累计打卡</dt><dd>${y.totalDays} 天</dd></div>
            <div><dt>最近一次打卡</dt><dd>${$s(I)}</dd></div>
          </dl>
        </section>`}function me(){return`
        <section class="card streak-rules" aria-labelledby="streakRulesTitle">
          <p class="section-kicker">HOW IT WORKS</p>
          <h2 id="streakRulesTitle">连签小规则</h2>
          <ul class="streak-rule-list">
            <li>
              <span class="streak-rule-num">1</span>
              <div><strong>每天至少 1 张照片算 1 天</strong><p>同一天发多张只算一天，不重复累计。</p></div>
            </li>
            <li>
              <span class="streak-rule-num">2</span>
              <div><strong>达标后手动领取</strong><p>连续天数到档位后，奖励卡片会亮起「可领取」，点击才会到账；没点领取不会自动发放。</p></div>
            </li>
            <li>
              <span class="streak-rule-num">3</span>
              <div><strong>7 天一轮，可以重复攒</strong><p>每轮每个档位只能领一次。领完第 7 天奖励后，下一个连续日开启新一轮。</p></div>
            </li>
            <li>
              <span class="streak-rule-num">4</span>
              <div><strong>断签只重置连续天数</strong><p>已经到账的星星、游玩券和拥有的家具、照片、手账都不会被扣；重新连续打卡可以再次领奖。</p></div>
            </li>
          </ul>
        </section>`}function U(y){return`
        ${B(y)}
        <div class="streak-layout">
          ${$(y)}
          <aside class="streak-aside" aria-label="我的连签记录与规则">
            ${re(y)}
            ${me()}
          </aside>
        </div>`}function V(){if(w||!L)return;let y=b();L.dataset.api=y.apiReady&&y.statusOk?"ready":y.apiReady?"error":"pending",L.dataset.claiming=j===null?"":String(j),L.innerHTML=U(y)}async function W(y){if(j!==null||w||typeof t.getStreakRewardStatus!="function"||typeof t.claimStreakReward!="function")return;let I=Number(y.dataset.claimDay);if(!Number.isInteger(I))return;let F;try{F=t.getStreakRewardStatus()}catch(A){console.error("[streak] 读取连续奖励状态失败：",A),i("暂时读不到奖励状态，请稍后再试。");return}let E=(F&&Array.isArray(F.milestones)?F.milestones:[]).find(A=>A&&Number(A.day)===I);if(!E||E.state!=="claimable"){V();return}j=I,V();let M;try{M=await t.claimStreakReward(I)}catch(A){console.error("[streak] 领取连续奖励失败：",A),M={ok:!1,message:"领取失败，请稍后再试。"}}if(j=null,!w)if(V(),M&&M.ok){let A=M.reward&&typeof M.reward=="object"?M.reward:E,H=kn(A);i(H?`领取成功：${H} 已到账。`:"奖励领取成功。")}else i(M&&M.message||"领取失败，请稍后再试。")}function te(y){let I=y.target,F=I.closest("[data-go-checkin]");if(F&&L.contains(F)){typeof l=="function"&&l("checkin");return}let S=I.closest("[data-claim-day]");if(S&&L.contains(S)){if(S.disabled)return;W(S)}}L.addEventListener("click",te);let ae=t.subscribe(()=>{w||V()});return V(),()=>{w=!0,typeof ae=="function"&&ae(),L.removeEventListener("click",te)}}};var Ut=[{id:"home",label:"主界面",module:ls},{id:"checkin",label:"打卡",module:ds},{id:"room",label:"小窝",module:ps},{id:"minigame",label:"小游戏",module:ys},{id:"journal",label:"手账",module:ws},{id:"streak",label:"连续奖励",module:xs}],_t="home",qt=new Set,js=document.getElementById("subpageBar"),Is=document.getElementById("exitBtn"),Es=document.getElementById("subpageTitle"),Et=document.getElementById("view"),Ht=document.getElementById("resourceBar"),It=document.getElementById("toast"),Ye=null,zt=0,Ts=null,dt=null;function Cs(e,t=2800){!It||!e||(It.textContent=e,It.classList.add("is-visible"),window.clearTimeout(Ts),Ts=window.setTimeout(()=>{It.classList.remove("is-visible")},t))}function Wt(e){if(!Ut.some(a=>a.id===e))return;let t=`#/${e}`;window.location.hash!==t&&(window.location.hash=t)}function vn(){let e=window.location.hash.match(/^#\/([^/?#]+)/);return e?e[1]:null}function wn(){let e=vn();return Ut.find(t=>t.id===e)||null}function Ms(e){if(!Ht)return;let t=Number.isFinite(e.resources?.stars)?e.resources.stars:0,a=Number.isFinite(e.resources?.coupons)?e.resources.coupons:0,l=dt&&dt.stars!==t,n=dt&&dt.coupons!==a;Ht.innerHTML=`
    <span class="resource-pill" data-resource="stars" title="星星：以后用来买家具">
      <img src="./assets/icons/icon-star.svg" alt="">
      <span class="resource-label">星星</span><b>${t}</b>
    </span>
    <span class="resource-pill" data-resource="coupons" title="游玩券：以后用来看小游戏">
      <img src="./assets/icons/icon-coupon.svg" alt="">
      <span class="resource-label">游玩券</span><b>${a}</b>
    </span>`,dt={stars:t,coupons:a},l&&Ls("stars"),n&&Ls("coupons")}function Ls(e){let t=Ht?.querySelector(`[data-resource="${e}"]`);t&&(t.classList.add("is-bumped"),window.setTimeout(()=>t.classList.remove("is-bumped"),450))}function $n(e){if(!Array.isArray(e)||!e.length)return Promise.resolve();let t=e.map(a=>!a||qt.has(a)?Promise.resolve():(qt.add(a),new Promise(l=>{let n=document.createElement("link");n.rel="stylesheet",n.href=a,n.dataset.featureStyle=a;let w=()=>l();n.onload=w,n.onerror=()=>{qt.delete(a),w()},document.head.appendChild(n),window.setTimeout(w,2500)})));return Promise.all(t)}function Sn(e){console.error("[router] 页面加载失败：",e),Et.innerHTML=`
    <div class="error-page">
      <section class="card error-panel">
        <p class="eyebrow">小窝派对</p>
        <h1>这个页面暂时没有打开</h1>
        <p>可以刷新页面再试一次；如果还不行，请把控制台的报错发给负责这一批的同学。</p>
      </section>
    </div>`}async function As(){let e=++zt,t=wn();if(t||(t=Ut.find(l=>l.id===_t),window.location.hash!==`#/${_t}`&&window.history.replaceState(null,"",`#/${_t}`)),Ye){try{Ye()}catch(l){console.error("[router] 页面卸载失败：",l)}Ye=null}let a=t.id==="home";if(document.body.classList.toggle("home-route",a),js&&(js.hidden=a),Es&&(Es.textContent=t.module.title||t.label),document.title=`${t.module.title||t.label} \xB7 ${ze.name}`,Et.innerHTML="",await $n(t.module.styles||[]),e===zt){try{let l=t.module.mount(Et,{store:He,toast:Cs,navigate:Wt});typeof l=="function"?Ye=l:l&&typeof l.unmount=="function"?Ye=()=>l.unmount():Ye=null}catch(l){Ye=null,Sn(l)}e===zt&&Et.focus({preventScroll:!0})}}function Gt(){He.refreshDate()}Is&&Is.addEventListener("click",()=>Wt("home"));He.subscribe(e=>{Ms(e)});Ms(He.getState());window.addEventListener("hashchange",As);window.addEventListener("focus",Gt);document.addEventListener("visibilitychange",()=>{document.hidden||Gt()});window.setInterval(Gt,30*1e3);He.refreshDate();As();window.__cozyStore=He;window.__cozy={store:He,toast:Cs,navigate:Wt};
