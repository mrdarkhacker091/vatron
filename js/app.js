/* Satron Lite — TikTok-style social app */
const OWNERS = ["emmytech633@gmail.com","ysarahdominic@gmail.com"];
const L = (k,d) => { try{ const v=localStorage.getItem("sl_"+k); return v?JSON.parse(v):(d!==undefined?d:null);}catch(e){return d;} };
const S = (k,v) => localStorage.setItem("sl_"+k, JSON.stringify(v));
const uid = () => "u"+Date.now()+Math.random().toString(36).slice(2,7);
const toast = (m) => { const t=document.getElementById("toast"); t.textContent=m; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2500); };
const val = (id) => (document.getElementById(id)?.value||"").trim();
const fmt = (n) => { n=+n||0; if(n>=1e9)return(n/1e9).toFixed(1)+"B"; if(n>=1e6)return(n/1e6).toFixed(1)+"M"; if(n>=1e3)return(n/1e3).toFixed(1)+"K"; return String(Math.floor(n)); };
function icons(){ try{ if(window.lucide) lucide.createIcons(); }catch(e){} }

let user=null, dmWith=null, liveHost=null, nftCat="all";

/* ========== GIFTS (50+) ========== */
const GIFTS = [
  {id:"rose",name:"Rose",ico:"🌹",cost:1},{id:"heart",name:"Heart",ico:"❤️",cost:5},
  {id:"kiss",name:"Kiss",ico:"💋",cost:10},{id:"star",name:"Star",ico:"⭐",cost:15},
  {id:"fire",name:"Fire",ico:"🔥",cost:20},{id:"diamond",name:"Diamond",ico:"💎",cost:50},
  {id:"crown",name:"Crown",ico:"👑",cost:99},{id:"car",name:"Sports Car",ico:"🏎️",cost:150},
  {id:"rocket",name:"Rocket",ico:"🚀",cost:200},{id:"universe",name:"Universe",ico:"🌌",cost:299},
  {id:"world",name:"World",ico:"🌍",cost:399},{id:"lion",name:"Lion",ico:"🦁",cost:500},
  {id:"castle",name:"Castle",ico:"🏰",cost:600},{id:"yacht",name:"Yacht",ico:"🛥️",cost:700},
  {id:"jet",name:"Private Jet",ico:"✈️",cost:800},{id:"phoenix",name:"Phoenix",ico:"🔥",cost:900},
  {id:"dragon",name:"Dragon",ico:"🐉",cost:1000},{id:"galaxy",name:"Galaxy",ico:"✨",cost:1200},
  {id:"throne",name:"Throne",ico:"🪑",cost:1500},{id:"goddess",name:"Goddess",ico:"👸",cost:2000},
  {id:"gg",name:"GG",ico:"🎮",cost:5},{id:"clap",name:"Clap",ico:"👏",cost:3},
  {id:"loveu",name:"Love You",ico:"💕",cost:25},{id:"ice",name:"Ice Cream",ico:"🍦",cost:8},
  {id:"cake",name:"Cake",ico:"🎂",cost:30},{id:"champagne",name:"Champagne",ico:"🍾",cost:80},
  {id:"ring",name:"Ring",ico:"💍",cost:120},{id:"money",name:"Money Rain",ico:"💸",cost:250},
  {id:"mic",name:"Mic",ico:"🎤",cost:40},{id:"camera",name:"Camera",ico:"📷",cost:35},
  {id:"rainbow",name:"Rainbow",ico:"🌈",cost:60},{id:"unicorn",name:"Unicorn",ico:"🦄",cost:180},
  {id:"panda",name:"Panda",ico:"🐼",cost:70},{id:"wolf",name:"Wolf",ico:"🐺",cost:160},
  {id:"eagle",name:"Eagle",ico:"🦅",cost:220},{id:"tiger",name:"Tiger",ico:"🐯",cost:350},
  {id:"shark",name:"Shark",ico:"🦈",cost:280},{id:"dolphin",name:"Dolphin",ico:"🐬",cost:90},
  {id:"sunset",name:"Sunset",ico:"🌅",cost:45},{id:"moon",name:"Moon",ico:"🌙",cost:55},
  {id:"sun",name:"Sun",ico:"☀️",cost:50},{id:"lightning",name:"Lightning",ico:"⚡",cost:75},
  {id:"confetti",name:"Confetti",ico:"🎊",cost:12},{id:"balloon",name:"Balloon",ico:"🎈",cost:7},
  {id:"giftbox",name:"Gift Box",ico:"🎁",cost:100},{id:"trophy",name:"Trophy",ico:"🏆",cost:300},
  {id:"medal",name:"Medal",ico:"🥇",cost:110},{id:"sword",name:"Sword",ico:"⚔️",cost:140},
  {id:"shield",name:"Shield",ico:"🛡️",cost:130},{id:"magic",name:"Magic",ico:"🪄",cost:170},
  {id:"crystal",name:"Crystal",ico:"🔮",cost:210},{id:"angel",name:"Angel",ico:"👼",cost:450},
  {id:"devil",name:"Devil",ico:"😈",cost:420},{id:"king",name:"King",ico:"🤴",cost:1800},
  {id:"super",name:"Super Satron",ico:"💫",cost:5000}
];

const NFTS = [
  {id:"crown",name:"Royal Crown NFT",type:"premium",price:10000,ico:"👑",desc:"Premium NFT"},
  {id:"dragon",name:"Dragon NFT",type:"limited",price:25000,ico:"🐉",desc:"Legendary NFT"},
  {id:"lion",name:"Golden Lion",type:"live",price:50000,ico:"🦁",desc:"Live Animated"},
  {id:"phoenix",name:"Phoenix Rise",type:"premium",price:18000,ico:"🔥",desc:"Premium NFT"},
  {id:"galaxy",name:"Galaxy Core",type:"limited",price:35000,ico:"🌌",desc:"Limited Edition"},
  {id:"crystal",name:"Crystal Heart",type:"live",price:12000,ico:"💎",desc:"Live Shine"},
  {id:"wolf",name:"Alpha Wolf",type:"premium",price:15000,ico:"🐺",desc:"Premium NFT"},
  {id:"throne",name:"Empire Throne",type:"limited",price:40000,ico:"🏰",desc:"Limited"}
];

const COIN_PACKS = [
  {coins:70,price:"$0.99"},{coins:350,price:"$4.99",hot:true},{coins:700,price:"$9.99"},
  {coins:1400,price:"$19.99"},{coins:3500,price:"$49.99"},{coins:7000,price:"$99.99"}
];
const STAR_PACKS = [
  {stars:100,price:"$0.99"},{stars:500,price:"$4.99"},{stars:1000,price:"$9.99"}
];

const FAKE_NAMES = ["Kwame_GH","AmaBeauty","TundeFlex","Zainab_22","KofiPlays","NanaAdwoa","RichKing","Blessing_01","TechKing","Sisi_Queen","YawBaba","EfuaGlow","Chinedu_X","AishaStar","MensahLive","KojoFire","AbenaRose","SamueL_GH","Princess_A","DarkoTV","Luna_Vibe","Chief_Ace","MimiCodes","PrinceKay","GhanaGirl","IceMan_99","SweetAma","BossLady","FlexGod","NiiMan"];
const FAKE_COMMENTS = ["🔥🔥🔥","This is fire!","Gorgeous 😍","Yesss queen","Literal goals","How?? 😱","Satron Lite forever","Need this energy","W video","Legend 🔥","Too clean","Drop the sound","I'm obsessed","Followed rn","More of this!","Real one 💯","Can't stop watching","Vibes on 100","Who else here?","Masterpiece"];

/* ========== SEED ========== */
function seed(){
  if(!L("users")){
    const owners = OWNERS.map((email,i)=>({
      id:"owner"+i, email, password:"admin123", fullName:i? "Sarah Dominic":"Emmy Tech",
      username:i?"SarahD":"EmmyTech", phone:"050000000"+i, securityQ:"pet", securityA:"satron",
      avatar:"https://i.pravatar.cc/150?u="+email, bio:i?"Co-owner · Dream Big 👑":"Owner · Satron Lite 🚀",
      followers:500000000, following:120, likes:900000000000, coins:9999999, stars:999999,
      nfts:["crown","lion","dragon"], verified:true, role:"owner", banCount:0, banned:false, banUntil:null,
      createdAt:Date.now()-864e5*30
    }));
    S("users", owners);
  }
  if(!L("videos")){
    const owners = L("users").filter(u=>u.role==="owner");
    const vids=[];
    owners.forEach(o=>{
      for(let i=0;i<4;i++){
        const views=20000+Math.floor(Math.random()*180000);
        const likes=20000+Math.floor(Math.random()*views*0.6);
        vids.push({
          id:"v"+o.id+i, userId:o.id, username:o.username, avatar:o.avatar, verified:true,
          caption:["Good vibes only ✨","Satron Lite lifestyle 👑","Living the dream 🔥","#ForYou #Viral"][i],
          sound:"original sound - "+o.username, url:"", views, likes, comments:likes/8|0, shares:likes/15|0, saves:likes/20|0,
          createdAt:Date.now()-i*3600000, autoGrow:true
        });
      }
    });
    S("videos", vids);
  }
  if(!L("comments")) S("comments",{});
  if(!L("chats")) S("chats",{});
  if(!L("reports")) S("reports",[]);
  if(!L("notifs")) S("notifs",[]);
  if(!L("lives")) S("lives",[]);
  if(!L("follows")) S("follows",{});
}

function getUsers(){return L("users",[]);}
function getU(id){return getUsers().find(u=>u.id===id);}
function saveU(u){const us=getUsers();const i=us.findIndex(x=>x.id===u.id);if(i>=0)us[i]=u;else us.push(u);S("users",us);if(user&&user.id===u.id)user=u;}
function isOwner(u){return u&&(u.role==="owner"||OWNERS.includes(u.email));}
function isVerified(u){return u&&(u.verified||u.followers>=5000||isOwner(u));}

/* ========== AUTH ========== */
function showLogin(){document.getElementById("view-login").classList.remove("hidden");document.getElementById("view-signup").classList.add("hidden");icons();}
function showSignup(){document.getElementById("view-signup").classList.remove("hidden");document.getElementById("view-login").classList.add("hidden");icons();}

function doSignup(){
  if(!document.getElementById("su-agree").checked) return toast("Agree to Terms & Privacy first");
  const email=val("su-email").toLowerCase(), name=val("su-name"), username=val("su-user").replace(/[^a-zA-Z0-9_]/g,""), phone=val("su-phone"), pass=val("su-pass"), sq=val("su-sq"), sa=val("su-sa");
  if(!email||!name||!username||!phone||!pass||!sq||!sa) return toast("Fill all fields");
  if(getUsers().some(u=>u.email===email||u.username.toLowerCase()===username.toLowerCase())) return toast("Email or username taken");
  const u={id:uid(),email,password:pass,fullName:name,username,phone,securityQ:sq,securityA:sa.toLowerCase(),
    avatar:"https://i.pravatar.cc/150?u="+email,bio:"New on Satron Lite ✨",followers:0,following:0,likes:0,
    coins:50,stars:10,nfts:[],verified:false,role:OWNERS.includes(email)?"owner":"user",banCount:0,banned:false,banUntil:null,createdAt:Date.now()};
  const us=getUsers();us.push(u);S("users",us);
  user=u;S("session",{userId:u.id});
  toast("Welcome to Satron Lite!"); showMain();
}

function doLogin(){
  if(!document.getElementById("li-agree").checked) return toast("Agree to Terms & Privacy first");
  const email=val("li-email").toLowerCase(), pass=val("li-pass");
  const u=getUsers().find(x=>x.email===email&&x.password===pass);
  if(!u) return toast("Wrong email or password");
  if(u.banned){
    if(u.banUntil&&Date.now()>u.banUntil){u.banned=false;u.banUntil=null;saveU(u);}
    else return toast(u.banUntil?"Temporarily banned":"Permanently banned");
  }
  user=u;S("session",{userId:u.id});
  showMain();
}

function logout(){
  try{ if(typeof endLive==="function" && (liveHost||liveStream||livePeer)){ try{endLive();}catch(e){} } }catch(e){}
  user=null; dmWith=null; liveHost=null;
  localStorage.removeItem("sl_session");
  document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
  document.getElementById("sheet-comments")?.classList.add("hidden");
  document.getElementById("modal-gifts")?.classList.add("hidden");
  document.getElementById("lp-menu")?.classList.add("hidden");
  document.getElementById("screen-main")?.classList.add("hidden");
  document.getElementById("screen-splash")?.classList.add("hidden");
  const auth=document.getElementById("screen-auth");
  if(auth){ auth.classList.remove("hidden"); auth.style.display=""; }
  showLogin();
  toast("Logged out");
  icons();
}

function showMain(){
  document.getElementById("screen-splash").classList.add("hidden");
  document.getElementById("screen-auth").classList.add("hidden");
  document.getElementById("screen-main").classList.remove("hidden");
  closeAllPages();
  renderFeed();
  growOwnerStats();
  icons();
}

function closeAllPages(){document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));}
function closePage(){closeAllPages();document.getElementById("screen-main").classList.remove("hidden");icons();}
function openPage(id){closeAllPages();document.getElementById(id).classList.remove("hidden");icons();}

/* ========== FEED ========== */
function setTab(t){
  ["following","foryou","explore"].forEach(x=>document.getElementById("tab-"+x)?.classList.toggle("on",x===t));
  renderFeed(t);
}
function goHome(){closePage();setTab("foryou");document.querySelectorAll(".bnav button").forEach(b=>b.classList.remove("on"));document.getElementById("nav-home").classList.add("on");}

function myLikes(){ return L("likes_"+user.id, []); }
function mySaves(){ return L("saves_"+user.id, []); }
function isFollowing(uid){ return (L("follows",{})[user.id]||[]).includes(uid); }

function renderFeed(tab="foryou"){
  const feed=document.getElementById("feed");
  let vids=L("videos",[]);
  if(tab==="following"){
    const fol=L("follows",{})[user.id]||[];
    vids=vids.filter(v=>fol.includes(v.userId)||v.userId===user.id);
  }
  vids=vids.slice().sort((a,b)=>b.createdAt-a.createdAt);
  if(!vids.length){feed.innerHTML=`<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#666">No videos yet — create one!</div>`;return;}
  const liked=myLikes();
  const saved=mySaves();
  feed.innerHTML=vids.map(v=>{
    const u=getU(v.userId)||{};
    const ver=isVerified(u)?`<i data-lucide="badge-check" class="ver" style="width:14px;height:14px;color:#20D5EC"></i>`:"";
    const media = v.url
      ? `<video src="${v.url}" loop playsinline preload="metadata"></video>`
      : v.image
      ? `<img src="${v.image}" style="width:100%;height:100%;object-fit:cover"/>`
      : `<div style="font-size:18px;opacity:.5;padding:40px;text-align:center;color:#888">${esc(v.caption||"Text post")}</div>`;
    const followed = isFollowing(v.userId) || v.userId===user.id;
    const isLiked = liked.includes(v.id);
    const isSaved = saved.includes(v.id);
    return `<div class="vcard" data-id="${v.id}" oncontextmenu="event.preventDefault();longPressMenu('${v.id}',event)" ontouchstart="startLP('${v.id}',event)" ontouchend="cancelLP()" ontouchmove="cancelLP()">
      <div class="vbg">${media}</div>
      <div class="v-side">
        <div class="v-act" onclick="openProfile('${v.userId}')">
          <div style="position:relative">
            <img class="av" src="${v.avatar||u.avatar}" onerror="this.src='https://i.pravatar.cc/80?u=${v.userId}'"/>
            ${followed?"":`<span class="plus" onclick="event.stopPropagation();followUser('${v.userId}')">+</span>`}
          </div>
        </div>
        <div class="v-act ${isLiked?"liked":""}" onclick="likeVid('${v.id}')">
          <i data-lucide="heart" style="${isLiked?"fill:#FE2C55;color:#FE2C55":""}"></i>
          <span style="${isLiked?"color:#FE2C55":""}">${fmt(v.likes)}</span>
        </div>
        <div class="v-act" onclick="openComments('${v.id}')"><i data-lucide="message-circle"></i><span>${fmt(v.comments)}</span></div>
        <div class="v-act" onclick="shareVid('${v.id}')"><i data-lucide="share-2"></i><span>${fmt(v.shares)}</span></div>
        <div class="v-act ${isSaved?"saved":""}" onclick="saveVid('${v.id}')">
          <i data-lucide="bookmark" style="${isSaved?"fill:#fff;color:#fff":""}"></i>
          <span>${fmt(v.saves)}</span>
        </div>
      </div>
      <div class="v-info">
        <div class="v-user">@${v.username} ${ver}</div>
        <div class="v-cap">${esc(v.caption||"")}</div>
        <div class="v-sound"><i data-lucide="music" style="width:12px;height:12px"></i> ${esc(v.sound||"original sound")}</div>
      </div>
    </div>`;
  }).join("");
  icons();
  setupFeedPlay();
}

let lpTimer=null, lpId=null;
function startLP(id,e){ lpId=id; lpTimer=setTimeout(()=>longPressMenu(id,e), 500); }
function cancelLP(){ if(lpTimer){ clearTimeout(lpTimer); lpTimer=null; } }
function longPressMenu(id,e){
  cancelLP();
  const v=L("videos",[]).find(x=>x.id===id); if(!v)return;
  let m=document.getElementById("lp-menu");
  if(!m){
    m=document.createElement("div"); m.id="lp-menu";
    m.style.cssText="position:fixed;z-index:200;background:#1a1a1aee;backdrop-filter:blur(12px);border-radius:14px;padding:8px;border:1px solid #333;min-width:200px;left:50%;top:40%;transform:translate(-50%,-50%);";
    document.getElementById("app").appendChild(m);
  }
  m.innerHTML=`
    <div class="set-item" style="border:none;padding:12px" onclick="saveToPhone('${id}');hideLP()"><i data-lucide="download"></i><span>Save to device</span></div>
    <div class="set-item" style="border:none;padding:12px" onclick="repostVid('${id}');hideLP()"><i data-lucide="repeat"></i><span>Repost</span></div>
    <div class="set-item" style="border:none;padding:12px" onclick="shareVid('${id}');hideLP()"><i data-lucide="share-2"></i><span>Share</span></div>
    <div class="set-item" style="border:none;padding:12px" onclick="saveVid('${id}');hideLP()"><i data-lucide="bookmark"></i><span>Add to favorites</span></div>
    <div class="set-item" style="border:none;padding:12px" onclick="reportVid('${id}');hideLP()"><i data-lucide="flag"></i><span>Report</span></div>
    <div class="set-item" style="border:none;padding:12px;color:#FE2C55" onclick="hideLP()"><span>Cancel</span></div>`;
  m.classList.remove("hidden");
  icons();
}
function hideLP(){ document.getElementById("lp-menu")?.classList.add("hidden"); }
function saveToPhone(id){
  const v=L("videos",[]).find(x=>x.id===id); if(!v)return;
  const src=v.url||v.image; if(!src) return toast("Nothing to save");
  const a=document.createElement("a"); a.href=src; a.download="satron_"+id+(v.url?".mp4":".jpg"); a.click();
  toast("Saving to device…");
}
function repostVid(id){
  const v=L("videos",[]).find(x=>x.id===id); if(!v)return;
  const nv={...v, id:"v"+Date.now(), userId:user.id, username:user.username, avatar:user.avatar,
    caption:"Repost · "+(v.caption||""), likes:0, comments:0, shares:0, saves:0, views:0,
    createdAt:Date.now(), autoGrow:false, repostOf:v.id};
  const vids=L("videos",[]); vids.unshift(nv); S("videos",vids);
  toast("Reposted to your profile");
  goHome();
}
function reportVid(id){
  const v=L("videos",[]).find(x=>x.id===id);
  if(v) reportProblem();
}

function setupFeedPlay(){
  const feed=document.getElementById("feed");
  const cards=[...feed.querySelectorAll(".vcard")];
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      const vid=e.target.querySelector("video");
      if(e.isIntersecting){
        if(vid){ vid.muted=false; vid.volume=1; vid.play().catch(()=>{ vid.muted=true; vid.play().catch(()=>{}); }); }
        e.target.dataset.viewed="1"; bumpViews(e.target.dataset.id);
      } else if(vid){vid.pause();}
    });
  },{threshold:0.6});
  cards.forEach(c=>io.observe(c));
}

function bumpViews(id){
  const vids=L("videos",[]); const v=vids.find(x=>x.id===id); if(!v)return;
  v.views=(v.views||0)+1; S("videos",vids);
}

function likeVid(id){
  const vids=L("videos",[]); const v=vids.find(x=>x.id===id); if(!v)return;
  let liked=myLikes();
  if(liked.includes(id)){
    liked=liked.filter(x=>x!==id); v.likes=Math.max(0,(v.likes||1)-1);
  } else {
    liked.push(id); v.likes=(v.likes||0)+1;
    const u=getU(v.userId); if(u){u.likes=(u.likes||0)+1;saveU(u);}
  }
  S("likes_"+user.id, liked); S("videos",vids);
  renderFeed();
}
function shareVid(id){ const vids=L("videos",[]); const v=vids.find(x=>x.id===id); if(v){v.shares=(v.shares||0)+1;S("videos",vids);} toast("Shared!"); try{ navigator.share?.({title:"Satron Lite",text:v?.caption||"Check this out"});}catch(e){} }
function saveVid(id){
  const vids=L("videos",[]); const v=vids.find(x=>x.id===id); if(!v)return;
  let saved=mySaves();
  if(saved.includes(id)){ saved=saved.filter(x=>x!==id); v.saves=Math.max(0,(v.saves||1)-1); toast("Removed from saved"); }
  else { saved.push(id); v.saves=(v.saves||0)+1; toast("Saved · Satron Lite · @"+v.username); }
  S("saves_"+user.id, saved); S("videos",vids); renderFeed();
}

function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));}

/* Owner fast grow + normal users slow organic grow */
function growOwnerStats(){
  const vids=L("videos",[]);
  let ch=false;
  vids.forEach(v=>{
    const u=getU(v.userId);
    if(u&&isOwner(u)&&v.autoGrow){
      v.views+=(50+Math.random()*200)|0;
      v.likes+=(20+Math.random()*80)|0;
      v.comments+=(1+Math.random()*5)|0;
      ch=true;
    } else if(v.slowGrow && !v.autoGrow){
      // slow trickle for normal posts
      if(Math.random()<0.35){ v.views+=(1+Math.random()*3)|0; ch=true; }
      if(Math.random()<0.12){ v.likes+=(1)|0; ch=true; }
      if(Math.random()<0.05){ v.comments+=(1)|0; ch=true; }
    }
  });
  if(ch) S("videos",vids);
}
setInterval(growOwnerStats, 15000);

/* ========== PROFILE ========== */
function showProfile(uid){
  openPage("page-profile");
  const u=uid?getU(uid):user;
  if(!u)return;
  document.getElementById("prof-title").textContent=u.username;
  const mine=u.id===user.id;
  const ver=isVerified(u)?`<i data-lucide="badge-check" style="width:16px;height:16px;color:#20D5EC"></i>`:"";
  const hasNft=(u.nfts||[]).length>0;
  const vids=L("videos",[]).filter(v=>v.userId===u.id);
  document.getElementById("profile-body").innerHTML=`
    <div class="prof-top">
      <div style="position:relative;display:inline-block">
        <img class="prof-av ${hasNft?'nft-shine':''}" src="${u.avatar}" onerror="this.src='https://i.pravatar.cc/150?u=${u.id}'"/>
        ${hasNft?`<span class="nft-badge">${(NFTS.find(n=>n.id===u.nfts[0])||{}).ico||"✨"}</span>`:""}
      </div>
      <div class="prof-name">${esc(u.fullName)} ${ver}</div>
      <div class="prof-user">@${esc(u.username)}</div>
      <div class="prof-stats">
        <div><b>${fmt(u.following)}</b><span>Following</span></div>
        <div><b>${fmt(u.followers)}</b><span>Followers</span></div>
        <div><b>${fmt(u.likes)}</b><span>Likes</span></div>
      </div>
      <div class="prof-bio">${esc(u.bio||"")}</div>
      <div class="prof-actions">
        ${mine
          ? `<button class="btn-sm btn-out" onclick="showSettings()">Edit profile</button>
             <button class="btn-sm btn-out" onclick="showCoins()">🪙 ${fmt(u.coins)}</button>
             ${isOwner(u)?`<button class="btn-sm btn-follow" onclick="showAdmin()">Admin</button>`:""}`
          : `<button class="btn-sm btn-follow" onclick="followUser('${u.id}')">Follow</button>
             <button class="btn-sm btn-out" onclick="openDM('${u.id}')">Message</button>`}
      </div>
    </div>
    <div class="grid3">${vids.map(v=>`<div class="g" onclick="goHome()"><div style="width:100%;height:100%;background:linear-gradient(135deg,#2a1020,#0a0a12);display:flex;align-items:center;justify-content:center;font-size:24px">▶</div><span class="views">▶ ${fmt(v.views)}</span></div>`).join("")||`<p class="muted" style="grid-column:1/-1;text-align:center;padding:30px">No videos yet</p>`}</div>
  `;
  icons();
}
function openProfile(id){showProfile(id);}

function followUser(id){
  if(id===user.id)return;
  const fol=L("follows",{}); if(!fol[user.id])fol[user.id]=[];
  if(fol[user.id].includes(id)){ toast("Already following"); renderFeed(); return; }
  fol[user.id].push(id); S("follows",fol);
  user.following=(user.following||0)+1; saveU(user);
  const t=getU(id); if(t){t.followers=(t.followers||0)+1; if(t.followers>=5000&&!t.verified){t.verified=true;toast("@"+t.username+" is now verified!");} saveU(t);}
  toast("Followed!");
  renderFeed(); // hides + button
}

/* ========== COINS / STARS ========== */
function showCoins(){
  openPage("page-coins");
  document.getElementById("coin-amt").textContent=fmt(user.coins||0);
  document.getElementById("coin-packs").innerHTML=COIN_PACKS.map(p=>`
    <div class="coin-pack ${p.hot?"hot":""}" onclick="buyViaDM(${p.coins})">
      ${p.hot?`<span class="tag">Popular</span>`:""}
      <div style="font-size:22px">🪙</div>
      <div class="c">${p.coins}</div>
      <div class="p">${p.price}</div>
    </div>`).join("");
  document.getElementById("star-packs").innerHTML=STAR_PACKS.map(p=>`
    <div class="coin-pack" onclick="buyViaDM(0,${p.stars})">
      <div style="font-size:22px">⭐</div>
      <div class="c">${p.stars}</div>
      <div class="p">${p.price}</div>
    </div>`).join("");
}
function buyViaDM(coins,stars){
  // Redirect to owner DM
  const owner=getUsers().find(u=>isOwner(u));
  if(!owner) return toast("Owner unavailable");
  openDM(owner.id);
  setTimeout(()=>{
    const key=chatKey(user.id,owner.id);
    const chats=L("chats",{}); if(!chats[key])chats[key]=[];
    chats[key].push({from:user.id,text:`Hi! I want to buy ${coins?coins+" coins":""}${stars?stars+" stars":""}. Please assist.`,at:Date.now()});
    S("chats",chats); renderDM();
    toast("Message sent to owner — complete payment in DM");
  },300);
}

/* ========== NFT ========== */
function showNFT(){
  openPage("page-nft"); nftCat="all"; renderNFTs();
}
function nftFilter(c,btn){
  nftCat=c; document.querySelectorAll(".pills button").forEach(b=>b.classList.remove("on")); btn.classList.add("on"); renderNFTs();
}
function renderNFTs(){
  const list=NFTS.filter(n=>nftCat==="all"||n.type===nftCat);
  document.getElementById("nft-grid").innerHTML=list.map(n=>`
    <div class="nft-card">
      <span class="hot-tag">HOT</span>
      <div class="art live-nft">${n.ico}</div>
      <div class="meta">
        <h4>${n.name} ${n.type==="premium"||n.type==="limited"?`<i data-lucide="badge-check" style="width:12px;height:12px;color:#20D5EC"></i>`:""}</h4>
        <p>${n.desc}</p>
        <div class="row"><span class="text-gold fw7">🪙 ${fmt(n.price)}</span>
        <button class="btn-sm btn-follow" style="padding:6px 12px" onclick="buyNFT('${n.id}')">Buy</button></div>
      </div>
    </div>`).join("");
  icons();
}
function buyNFT(id){
  const n=NFTS.find(x=>x.id===id); if(!n)return;
  if((user.coins||0)<n.price) return toast("Not enough coins — buy coins first");
  user.coins-=n.price; if(!user.nfts)user.nfts=[]; user.nfts.push(id); saveU(user);
  toast("NFT purchased! ✨ Equipped on profile");
}

/* ========== LIVE (camera + mic + PeerJS so others can hear) ========== */
let liveStream=null, livePeer=null, liveRole=null, liveCalls=[];
function peerIdFor(uid){ return "satron_"+String(uid).replace(/[^a-zA-Z0-9]/g,"").slice(0,24); }

function startLive(){
  if((user.followers||0)<1000 && !isOwner(user)) return toast("Need 1,000 followers to go LIVE");
  liveHost=user; liveRole="host";
  openPage("page-live");
  document.getElementById("live-bg").style.background=`radial-gradient(circle at 50% 30%, #4a1a3a, #0a0510 70%)`;
  document.getElementById("live-viewers").textContent="1";
  const hn=document.getElementById("live-host-name"); if(hn) hn.textContent="@"+user.username;
  document.getElementById("live-chat").innerHTML="";
  document.getElementById("gift-panel")?.classList.add("hidden");
  document.getElementById("live-perm")?.classList.remove("hidden");
  renderGifts(); icons();
  toast("Tap Allow — Camera & Microphone required");
}

async function requestLiveMedia(){
  document.getElementById("live-perm")?.classList.add("hidden");
  try{
    liveStream = await navigator.mediaDevices.getUserMedia({
      video:{ facingMode:"user", width:{ideal:720}, height:{ideal:1280} },
      audio:{ echoCancellation:true, noiseSuppression:true }
    });
  }catch(e){
    document.getElementById("live-perm")?.classList.remove("hidden");
    return toast("Click Allow for Camera & Microphone");
  }
  const cam=document.getElementById("live-cam");
  if(cam){ cam.srcObject=liveStream; cam.muted=true; cam.play().catch(()=>{}); }

  const lives=L("lives",[]).filter(l=>l.hostId!==user.id);
  lives.unshift({ hostId:user.id, username:user.username, avatar:user.avatar, peerId:peerIdFor(user.id), startedAt:Date.now(), viewers:1 });
  S("lives", lives);

  try{
    if(typeof Peer==="undefined"){ toast("Network voice unavailable offline"); liveChatSim(); return; }
    livePeer=new Peer(peerIdFor(user.id));
    livePeer.on("open",()=>{ addLiveMsg("System","LIVE — others can see & hear you 🔊"); toast("You are LIVE with voice"); });
    livePeer.on("call", call=>{
      call.answer(liveStream);
      liveCalls.push(call);
      const ls=L("lives",[]); const me=ls.find(l=>l.hostId===user.id);
      if(me){ me.viewers=(me.viewers||1)+1; S("lives",ls); document.getElementById("live-viewers").textContent=fmt(me.viewers); }
      addLiveMsg("System","Viewer joined — they can hear you");
    });
    livePeer.on("error", err=> console.log(err));
  }catch(e){}
  liveChatSim();
}

function joinLive(hostId){
  const host=getU(hostId); if(!host) return toast("Host not found");
  if(hostId===user.id) return startLive();
  liveHost=host; liveRole="viewer";
  openPage("page-live");
  document.getElementById("live-perm")?.classList.add("hidden");
  const hn=document.getElementById("live-host-name"); if(hn) hn.textContent="@"+host.username;
  document.getElementById("live-chat").innerHTML="";
  addLiveMsg("System","Connecting to @"+host.username+"…");
  icons();
  try{
    livePeer=new Peer();
    livePeer.on("open", async ()=>{
      let local=null;
      try{ local=await navigator.mediaDevices.getUserMedia({ audio:true, video:false }); liveStream=local; }catch(e){}
      const call=livePeer.call(peerIdFor(hostId), local||undefined);
      if(!call){ toast("Host not online — they must be LIVE first"); return; }
      liveCalls.push(call);
      call.on("stream", remote=>{
        const cam=document.getElementById("live-cam");
        if(cam){ cam.srcObject=remote; cam.muted=false; cam.volume=1; cam.play().catch(()=>{}); }
        addLiveMsg("System","Connected — you can hear the host 🔊");
        toast("Sound on — you hear the host");
      });
      call.on("close",()=>addLiveMsg("System","Disconnected"));
    });
    livePeer.on("error",()=>toast("Join failed — both need HTTPS + host must be LIVE"));
  }catch(e){ toast("Allow microphone / use HTTPS to hear live"); }
}

function endLive(){
  if(liveRole==="host") S("lives", L("lives",[]).filter(l=>l.hostId!==user.id));
  liveCalls.forEach(c=>{ try{c.close();}catch(e){} }); liveCalls=[];
  if(livePeer){ try{livePeer.destroy();}catch(e){} livePeer=null; }
  if(liveStream){ liveStream.getTracks().forEach(t=>t.stop()); liveStream=null; }
  const cam=document.getElementById("live-cam"); if(cam) cam.srcObject=null;
  liveHost=null; liveRole=null; closePage();
}
function liveChatSim(){
  if(!liveHost)return;
  const n=FAKE_NAMES[Math.random()*FAKE_NAMES.length|0];
  const c=FAKE_COMMENTS[Math.random()*FAKE_COMMENTS.length|0];
  addLiveMsg(n,c);
  setTimeout(liveChatSim, 4000+Math.random()*5000);
}
function addLiveMsg(who,text){
  const box=document.getElementById("live-chat"); if(!box)return;
  const d=document.createElement("div"); d.className="msg"; d.innerHTML=`<b>${esc(who)}</b> ${esc(text)}`;
  box.appendChild(d); box.scrollTop=box.scrollHeight;
}
function sendLiveChat(){
  const t=val("live-msg"); if(!t)return;
  addLiveMsg(user.username,t);
  document.getElementById("live-msg").value="";
  // host earns tiny coins
  if(liveHost&&liveHost.id!==user.id){ const h=getU(liveHost.id); if(h){h.coins=(h.coins||0)+1;saveU(h);} }
}
function toggleGifts(){
  giftTarget="live";
  openGiftModal();
}
function renderGifts(){
  document.getElementById("gifts-list").innerHTML=GIFTS.map(g=>`
    <div class="gift-item" onclick="sendGift('${g.id}')">
      <span class="ico">${g.ico}</span>
      <div class="nm">${g.name}</div>
      <div class="pr">🪙 ${g.cost}</div>
    </div>`).join("");
}
function sendGift(gid){
  const g=GIFTS.find(x=>x.id===gid); if(!g)return;
  if((user.coins||0)<g.cost) return toast("Not enough coins");
  user.coins-=g.cost; saveU(user);
  // host earns
  if(liveHost){ const h=getU(liveHost.id); if(h){h.coins=(h.coins||0)+Math.floor(g.cost*0.7);saveU(h);} }
  // animated overlay
  const ov=document.getElementById("gift-overlay");
  const el=document.createElement("div"); el.className="gift-fly"; el.textContent=g.ico;
  ov.appendChild(el);
  setTimeout(()=>el.remove(),2800);
  addLiveMsg(user.username, `sent ${g.name} ${g.ico} x1`);
  document.getElementById("gift-panel").classList.add("hidden");
  toast(`Sent ${g.name}!`);
}
function shareLive(){toast("Live link copied!");}

/* ========== CHAT / DM ========== */
function chatKey(a,b){return [a,b].sort().join("_");}
function showInbox(){
  openPage("page-inbox");
  document.querySelectorAll(".bnav button").forEach(b=>b.classList.remove("on"));
  document.getElementById("nav-inbox")?.classList.add("on");
  const chats=L("chats",{});
  const list=[];
  Object.keys(chats).forEach(k=>{
    const [a,b]=k.split("_");
    if(a!==user.id&&b!==user.id)return;
    const oid=a===user.id?b:a;
    const o=getU(oid); if(!o)return;
    const last=chats[k][chats[k].length-1];
    list.push({o,last,k});
  });
  // always show owners for buy coins
  getUsers().filter(u=>isOwner(u)&&u.id!==user.id).forEach(o=>{
    if(!list.some(x=>x.o.id===o.id)) list.unshift({o,last:{text:"Tap to message owner"},k:chatKey(user.id,o.id)});
  });
  document.getElementById("inbox-list").innerHTML=list.map(x=>`
    <div class="ci" onclick="openDM('${x.o.id}')">
      <img src="${x.o.avatar}" onerror="this.src='https://i.pravatar.cc/80?u=${x.o.id}'"/>
      <div class="t"><b>${esc(x.o.fullName)} ${isVerified(x.o)?"✓":""}</b><p>${esc(x.last?.text||"")}</p></div>
    </div>`).join("")||`<p class="muted" style="text-align:center;padding:40px">No messages yet</p>`;
}
function openDM(oid){
  dmWith=getU(oid); if(!dmWith)return;
  openPage("page-dm");
  document.getElementById("dm-title").textContent=dmWith.username;
  renderDM();
}
let dmAttach=null;
function onDMFile(e){
  const f=e.target.files?.[0]; if(!f)return;
  const r=new FileReader();
  r.onload=()=>{
    dmAttach={ data:r.result, name:f.name, type:f.type, isImage:f.type.startsWith("image/"), isVideo:f.type.startsWith("video/") };
    const prev=document.getElementById("dm-attach-preview");
    prev.classList.remove("hidden");
    prev.innerHTML = dmAttach.isImage
      ? `<img src="${dmAttach.data}" style="max-height:80px;border-radius:8px"/> <span>Ready to send</span>`
      : `📎 ${esc(f.name)} ready to send`;
    icons();
  };
  r.readAsDataURL(f);
}
function renderDM(){
  if(!dmWith)return;
  const key=chatKey(user.id,dmWith.id);
  const msgs=L("chats",{})[key]||[];
  document.getElementById("dm-msgs").innerHTML=msgs.map(m=>{
    let body=esc(m.text||"");
    if(m.voiceUrl) body+=`<div style="margin-top:6px;display:flex;align-items:center;gap:8px">
      <button onclick="playVoice(this,'${m.voiceUrl}')" style="background:#fff3;border:none;border-radius:50%;width:32px;height:32px;color:#fff">▶</button>
      <span class="fs12">Voice note</span>
      <audio src="${m.voiceUrl}" preload="metadata"></audio>
    </div>`;
    if(m.image) body+=`<div style="margin-top:6px"><img src="${m.image}" style="max-width:200px;border-radius:10px"/></div>`;
    if(m.video) body+=`<div style="margin-top:6px"><video src="${m.video}" controls playsinline style="max-width:220px;border-radius:10px"></video></div>`;
    if(m.fileName && !m.image && !m.video) body+=`<div style="margin-top:4px">📎 ${esc(m.fileName)}</div>`;
    return `<div class="bubble ${m.from===user.id?"me":"them"}">${body||" "}</div>`;
  }).join("")||`<p class="muted" style="text-align:center">Say hi 👋</p>`;
  document.getElementById("dm-msgs").scrollTop=99999;
  icons();
}
function sendDM(){
  if(!dmWith)return;
  const t=val("dm-in");
  if(!t && !dmAttach) return toast("Type a message or attach a file");
  const key=chatKey(user.id,dmWith.id);
  const chats=L("chats",{}); if(!chats[key])chats[key]=[];
  const msg={ from:user.id, text:t||"", at:Date.now() };
  if(dmAttach){
    if(dmAttach.isImage) msg.image=dmAttach.data;
    else if(dmAttach.isVideo) msg.video=dmAttach.data;
    else { msg.fileName=dmAttach.name; msg.fileData=dmAttach.data; }
  }
  chats[key].push(msg);
  S("chats",chats);
  document.getElementById("dm-in").value="";
  dmAttach=null;
  const prev=document.getElementById("dm-attach-preview");
  if(prev){ prev.classList.add("hidden"); prev.innerHTML=""; }
  const fi=document.getElementById("dm-file"); if(fi) fi.value="";
  renderDM();
}
let giftTarget="live"; // live | dm
function toggleGiftsDM(){
  if(!dmWith)return;
  giftTarget="dm";
  openGiftModal();
}
function openGiftModal(){
  document.getElementById("gift-bal").textContent=fmt(user.coins||0);
  document.getElementById("modal-gifts-list").innerHTML=GIFTS.map(g=>`
    <div class="gift-item" onclick="pickGift('${g.id}')">
      <span class="ico">${g.ico}</span>
      <div class="nm">${g.name}</div>
      <div class="pr">🪙 ${g.cost}</div>
    </div>`).join("");
  document.getElementById("modal-gifts").classList.remove("hidden");
  icons();
}
function closeGiftModal(){document.getElementById("modal-gifts").classList.add("hidden");}
function pickGift(gid){
  const g=GIFTS.find(x=>x.id===gid); if(!g)return;
  if((user.coins||0)<g.cost) return toast("Not enough coins");
  user.coins-=g.cost; saveU(user);
  if(giftTarget==="dm" && dmWith){
    const key=chatKey(user.id,dmWith.id);
    const chats=L("chats",{}); if(!chats[key])chats[key]=[];
    chats[key].push({from:user.id,text:`Sent ${g.name} ${g.ico}`,at:Date.now()});
    S("chats",chats);
    const t=getU(dmWith.id); if(t){t.coins=(t.coins||0)+Math.floor(g.cost*0.7);saveU(t);}
    renderDM(); toast("Gift sent!");
  } else {
    // live
    if(liveHost){ const h=getU(liveHost.id); if(h){h.coins=(h.coins||0)+Math.floor(g.cost*0.7);saveU(h);} }
    const ov=document.getElementById("gift-overlay");
    if(ov){ const el=document.createElement("div"); el.className="gift-fly"; el.textContent=g.ico; ov.appendChild(el); setTimeout(()=>el.remove(),2800); }
    addLiveMsg(user.username, `sent ${g.name} ${g.ico} x1`);
    toast(`Sent ${g.name}!`);
    document.getElementById("gift-panel")?.classList.add("hidden");
  }
  closeGiftModal();
}

/* ========== CREATE ========== */
function showCreate(){
  openPage("page-create");
  // Active lives to join (hear host voice)
  let box=document.getElementById("active-lives");
  if(!box){
    const body=document.querySelector("#page-create .page-body");
    if(body){
      const div=document.createElement("div");
      div.id="active-lives";
      div.style.marginTop="16px";
      body.appendChild(div);
      box=div;
    }
  }
  if(box){
    const lives=L("lives",[]).filter(l=>Date.now()-l.startedAt<3600000 && l.hostId!==user.id);
    box.innerHTML=`<p class="fs12 muted" style="margin-bottom:8px">Live now — join to hear them</p>`+
      (lives.length?lives.map(l=>`<div class="ci" onclick="joinLive('${l.hostId}')">
        <img src="${l.avatar||"https://i.pravatar.cc/80?u="+l.hostId}" style="width:44px;height:44px;border-radius:50%"/>
        <div class="t"><b>@${esc(l.username)}</b><p style="color:#FE2C55">● LIVE · Tap to join & hear</p></div>
      </div>`).join(""):`<p class="muted fs12">No one live yet — be the first</p>`);
  }
  icons();
}
function createVideo(){document.getElementById("cr-cap").focus();}
function createStatus(){toast("Status: add a video/photo soon");}
let createFileData=null, createFileType=null;
function onCreateFile(e){
  const f=e.target.files?.[0]; if(!f)return;
  const r=new FileReader();
  r.onload=()=>{
    createFileData=r.result;
    createFileType=f.type.startsWith("video")?"video":"image";
    document.getElementById("cr-zone").classList.add("hidden");
    document.getElementById("cr-preview-wrap").classList.remove("hidden");
    const vid=document.getElementById("cr-preview-vid");
    const img=document.getElementById("cr-preview-img");
    if(createFileType==="video"){vid.src=createFileData;vid.classList.remove("hidden");img.classList.add("hidden");}
    else{img.src=createFileData;img.classList.remove("hidden");vid.classList.add("hidden");}
  };
  r.readAsDataURL(f);
}
function postVideo(){
  const cap=val("cr-cap")||"New post on Satron Lite";
  if(!createFileData && !cap) return toast("Add a photo, video, or text");
  // Normal users: start at 0 — engagement grows slowly later
  // Owners: start high + autoGrow
  const owner=isOwner(user);
  const v={
    id:"v"+Date.now(), userId:user.id, username:user.username, avatar:user.avatar, verified:isVerified(user),
    caption:cap, sound:"original sound - "+user.username,
    url:createFileType==="video"?createFileData:null,
    image:createFileType==="image"?createFileData:null,
    mediaType:createFileData?(createFileType||"image"):"text",
    views: owner ? (20000+Math.random()*30000|0) : 0,
    likes: owner ? (20000+Math.random()*15000|0) : 0,
    comments: owner ? (500+Math.random()*2000|0) : 0,
    shares: owner ? (200+Math.random()*800|0) : 0,
    saves: owner ? (100+Math.random()*500|0) : 0,
    createdAt:Date.now(),
    autoGrow: owner,
    slowGrow: !owner  // regular posts gain slowly over time
  };
  if(owner){
    const cm=L("comments",{}); cm[v.id]=[];
    for(let i=0;i<8;i++) cm[v.id].push({user:FAKE_NAMES[i%FAKE_NAMES.length],text:FAKE_COMMENTS[i%FAKE_COMMENTS.length],at:Date.now()-i*60000,avatar:"https://i.pravatar.cc/80?u="+FAKE_NAMES[i]});
    S("comments",cm);
  }
  const vids=L("videos",[]); vids.unshift(v); S("videos",vids);
  createFileData=null; createFileType=null;
  // reset preview UI
  document.getElementById("cr-preview-wrap")?.classList.add("hidden");
  document.getElementById("cr-zone")?.classList.remove("hidden");
  const cf=document.getElementById("cr-file"); if(cf) cf.value="";
  document.getElementById("cr-cap") && (document.getElementById("cr-cap").value="");
  toast("Posted!"); goHome();
}

/* ========== SETTINGS ========== */
function showSettings(){
  openPage("page-settings");
  const body=document.getElementById("settings-body");
  if(!body) return;
  body.innerHTML=`
    <div class="set-list">
      <div class="set-item" onclick="showProfile()">
        <img src="${user.avatar}" style="width:40px;height:40px;border-radius:50%;object-fit:cover" onerror="this.src='https://i.pravatar.cc/80?u=x'"/>
        <span><b>${esc(user.fullName)}</b><br><small class="muted">@${esc(user.username)}</small></span>
        <i data-lucide="chevron-right" class="arr"></i>
      </div>
      <p class="fs11 muted" style="padding:12px 16px 4px">Account</p>
      <div class="set-item" data-set="account"><i data-lucide="user"></i><span>Account</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="privacy"><i data-lucide="lock"></i><span>Privacy</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="security"><i data-lucide="shield"></i><span>Security</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" onclick="showCoins()"><i data-lucide="coins"></i><span>Balance & Coins</span><i data-lucide="chevron-right" class="arr"></i></div>
      <p class="fs11 muted" style="padding:12px 16px 4px">Content & activity</p>
      <div class="set-item" data-set="notifs"><i data-lucide="bell"></i><span>Notifications</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="live"><i data-lucide="radio"></i><span>Live</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="creator"><i data-lucide="sparkles"></i><span>Creator tools</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" onclick="showNFT()"><i data-lucide="gem"></i><span>NFT Marketplace</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="content"><i data-lucide="sliders-horizontal"></i><span>Content preferences</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="playback"><i data-lucide="play"></i><span>Playback</span><i data-lucide="chevron-right" class="arr"></i></div>
      <p class="fs11 muted" style="padding:12px 16px 4px">Cache & cellular</p>
      <div class="set-item" data-set="cache"><i data-lucide="trash-2"></i><span>Free up space</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="language"><i data-lucide="languages"></i><span>Language</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="accessibility"><i data-lucide="accessibility"></i><span>Accessibility</span><i data-lucide="chevron-right" class="arr"></i></div>
      <p class="fs11 muted" style="padding:12px 16px 4px">Support</p>
      <div class="set-item" onclick="reportProblem()"><i data-lucide="flag"></i><span>Report a problem</span><i data-lucide="chevron-right" class="arr"></i></div>
      ${isOwner(user)?`<div class="set-item" onclick="showAdmin()"><i data-lucide="crown"></i><span>Admin Panel</span><i data-lucide="chevron-right" class="arr"></i></div>`:""}
      <div class="set-item" data-set="about"><i data-lucide="info"></i><span>About Satron Lite</span><i data-lucide="chevron-right" class="arr"></i></div>
    </div>
    <button type="button" class="set-logout btn-ghost" style="border:1px solid #FE2C55;color:#FE2C55;margin:16px;width:calc(100% - 32px)" onclick="logout()">Log Out</button>
  `;
  // bind data-set clicks (more reliable than inline openSet quotes)
  body.querySelectorAll("[data-set]").forEach(el=>{
    el.addEventListener("click",()=>openSet(el.getAttribute("data-set")));
  });
  icons();
}

function openSet(section){
  if(!user){ toast("Login first"); return; }
  openPage("page-set-detail");
  const titles={
    account:"Account", privacy:"Privacy", security:"Security", notifs:"Notifications",
    live:"Live Settings", creator:"Creator Tools", about:"About Satron Lite",
    content:"Content preferences", playback:"Playback", cache:"Free up space",
    language:"App language", accessibility:"Accessibility"
  };
  const titleEl=document.getElementById("set-detail-title");
  if(titleEl) titleEl.textContent=titles[section]||"Settings";
  const body=document.getElementById("set-detail-body");
  if(!body){ toast("Settings page missing"); return; }

  if(section==="account"){
    body.innerHTML=`
      <div class="set-section">
        <h4>Account information</h4>
        <div class="set-card">
          <div class="set-row"><span>Full name</span><input id="ed-name" value="${esc(user.fullName||"")}"/></div>
          <div class="set-row"><span>Username</span><input id="ed-user" value="${esc(user.username||"")}"/></div>
          <div class="set-row"><span>Bio</span><input id="ed-bio" value="${esc(user.bio||"")}"/></div>
          <div class="set-row"><span>Phone</span><input id="ed-phone" value="${esc(user.phone||"")}"/></div>
          <div class="set-row"><span>Email</span><span class="muted fs12">${esc(user.email||"")}</span></div>
        </div>
        <h4>Profile photo</h4>
        <div class="set-card">
          <div class="set-row">
            <img src="${user.avatar||""}" style="width:48px;height:48px;border-radius:50%;object-fit:cover" onerror="this.src='https://i.pravatar.cc/80?u=x'"/>
            <button type="button" class="btn-sm btn-out" id="btn-change-av">Change</button>
            <input type="file" id="ed-av" accept="image/*" class="hidden"/>
          </div>
        </div>
        <button type="button" class="btn-pink" id="btn-save-acc">Save changes</button>
      </div>`;
    setTimeout(()=>{
      document.getElementById("btn-change-av")?.addEventListener("click",()=>document.getElementById("ed-av").click());
      document.getElementById("ed-av")?.addEventListener("change",changeAvatar);
      document.getElementById("btn-save-acc")?.addEventListener("click",saveAccount);
    },0);
  }
  else if(section==="privacy"){
    body.innerHTML=`
      <div class="set-section">
        <h4>Discoverability</h4>
        <div class="set-card">
          <div class="set-row"><span>Private account</span><label class="switch"><input type="checkbox" id="pr-private" ${user.privateAcc?"checked":""}/><span></span></label></div>
          <div class="set-row"><span>Suggest your account to others</span><label class="switch"><input type="checkbox" id="pr-suggest" checked/><span></span></label></div>
        </div>
        <h4>Interactions</h4>
        <div class="set-card">
          <div class="set-row"><span>Who can comment</span><select id="pr-comment" style="background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;padding:6px 10px;color:#fff"><option>Everyone</option><option>Friends</option><option>No one</option></select></div>
          <div class="set-row"><span>Who can send messages</span><select style="background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;padding:6px 10px;color:#fff"><option>Everyone</option><option>Friends</option><option>No one</option></select></div>
          <div class="set-row"><span>Activity status</span><label class="switch"><input type="checkbox" id="pr-activity" checked/><span></span></label></div>
          <div class="set-row"><span>Liked videos</span><select style="background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;padding:6px 10px;color:#fff"><option>Only me</option><option>Friends</option></select></div>
        </div>
        <button type="button" class="btn-pink" id="btn-save-privacy">Save privacy</button>
      </div>`;
    setTimeout(()=>{
      document.getElementById("btn-save-privacy")?.addEventListener("click",()=>{
        user.privateAcc=!!document.getElementById("pr-private")?.checked;
        saveU(user); toast("Privacy saved");
      });
    },0);
  }
  else if(section==="security"){
    body.innerHTML=`
      <div class="set-section">
        <h4>Password</h4>
        <div class="set-card">
          <div class="set-row"><span>Change password</span></div>
          <div class="set-row"><input id="ed-pass" type="password" placeholder="New password" style="width:100%;text-align:left"/></div>
          <div class="set-row"><input id="ed-pass2" type="password" placeholder="Confirm password" style="width:100%;text-align:left"/></div>
        </div>
        <button type="button" class="btn-pink" id="btn-pass">Update password</button>
        <h4 style="margin-top:16px">Security question</h4>
        <div class="set-card">
          <div class="set-row"><span>Question</span><span class="muted fs12">${esc(user.securityQ||"Not set")}</span></div>
          <div class="set-row"><span>Used for</span><span class="muted fs12">Password recovery</span></div>
        </div>
        <h4 style="margin-top:16px">Login</h4>
        <div class="set-card">
          <div class="set-row"><span>Save login info</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
        </div>
      </div>`;
    setTimeout(()=>{
      document.getElementById("btn-pass")?.addEventListener("click",()=>{
        const p=val("ed-pass"), p2=val("ed-pass2");
        if(!p||p.length<4) return toast("Password too short");
        if(p!==p2) return toast("Passwords do not match");
        user.password=p; saveU(user); toast("Password updated");
      });
    },0);
  }
  else if(section==="notifs"){
    body.innerHTML=`
      <div class="set-section">
        <h4>Push notifications</h4>
        <div class="set-card">
          <div class="set-row"><span>Likes</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
          <div class="set-row"><span>Comments</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
          <div class="set-row"><span>New followers</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
          <div class="set-row"><span>Mentions</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
          <div class="set-row"><span>Messages</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
          <div class="set-row"><span>Live</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
          <div class="set-row"><span>Posts from following</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
        </div>
        <button type="button" class="btn-pink" onclick="toast('Notification preferences saved')">Save</button>
      </div>`;
  }
  else if(section==="live"){
    body.innerHTML=`
      <div class="set-section">
        <h4>Live requirements</h4>
        <div class="set-card">
          <div class="set-row"><span>Followers needed</span><span>1,000</span></div>
          <div class="set-row"><span>Your followers</span><span>${fmt(user.followers||0)}</span></div>
          <div class="set-row"><span>Eligible to go LIVE</span><span>${(user.followers||0)>=1000||isOwner(user)?"Yes":"Not yet"}</span></div>
        </div>
        <h4>Live options</h4>
        <div class="set-card">
          <div class="set-row"><span>Allow gifts</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
          <div class="set-row"><span>Allow comments</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
          <div class="set-row"><span>Camera & mic access</span><span class="muted fs12">Asked when you go live</span></div>
        </div>
        <button type="button" class="btn-pink" onclick="startLive()">Go LIVE</button>
      </div>`;
  }
  else if(section==="creator"){
    body.innerHTML=`
      <div class="set-section">
        <h4>Creator tools</h4>
        <div class="set-card">
          <div class="set-row"><span>Creator mode</span><label class="switch"><input type="checkbox" ${(user.followers||0)>=1000?"checked":""}/><span></span></label></div>
          <div class="set-row"><span>Total likes</span><span>${fmt(user.likes||0)}</span></div>
          <div class="set-row"><span>Followers</span><span>${fmt(user.followers||0)}</span></div>
        </div>
        <button type="button" class="btn-pink" onclick="showCreate()">Create content</button>
        <button type="button" class="btn-ghost" style="margin-top:10px" onclick="showCoins()">Balance & Coins</button>
      </div>`;
  }
  else if(section==="content"){
    body.innerHTML=`<div class="set-section"><h4>Content preferences</h4><div class="set-card">
      <div class="set-row"><span>Restricted mode</span><label class="switch"><input type="checkbox"/><span></span></label></div>
      <div class="set-row"><span>Filter keywords</span><span class="muted fs12">Off</span></div>
    </div></div>`;
  }
  else if(section==="playback"){
    body.innerHTML=`<div class="set-section"><h4>Playback</h4><div class="set-card">
      <div class="set-row"><span>Auto-scroll</span><label class="switch"><input type="checkbox" checked/><span></span></label></div>
      <div class="set-row"><span>Default quality</span><span class="muted fs12">Auto</span></div>
      <div class="set-row"><span>Data saver</span><label class="switch"><input type="checkbox"/><span></span></label></div>
    </div></div>`;
  }
  else if(section==="cache"){
    body.innerHTML=`<div class="set-section"><h4>Storage</h4><div class="set-card">
      <div class="set-row"><span>Cached media</span><span class="muted fs12">Local device</span></div>
    </div>
    <button type="button" class="btn-pink" onclick="toast('Cache cleared on this device')">Free up space</button></div>`;
  }
  else if(section==="language"){
    body.innerHTML=`<div class="set-section"><h4>Language</h4><div class="set-card">
      <div class="set-row"><span>App language</span><span>English</span></div>
    </div></div>`;
  }
  else if(section==="accessibility"){
    body.innerHTML=`<div class="set-section"><h4>Accessibility</h4><div class="set-card">
      <div class="set-row"><span>Larger text</span><label class="switch"><input type="checkbox"/><span></span></label></div>
      <div class="set-row"><span>Reduce motion</span><label class="switch"><input type="checkbox"/><span></span></label></div>
    </div></div>`;
  }
  else {
    body.innerHTML=`
      <div class="set-section" style="text-align:center;padding-top:40px">
        <div style="font-size:28px;font-weight:800">Satron<span style="color:#FE2C55">Lite</span></div>
        <p class="muted fs12 mt8">Version 1.0.0</p>
        <p class="fs12" style="margin-top:16px;color:#aaa;line-height:1.5">Watch · Create · Live · Earn<br>© Satron Lite</p>
        <p class="muted fs11" style="margin-top:24px">Support: emmytech633@gmail.com</p>
      </div>`;
  }
  icons();
}

function saveAccount(){
  user.fullName=val("ed-name")||user.fullName;
  user.username=(val("ed-user")||user.username).replace(/[^a-zA-Z0-9_]/g,"");
  user.bio=val("ed-bio");
  user.phone=val("ed-phone");
  saveU(user); toast("Account saved"); showSettings();
}
function changePass(){
  const p=val("ed-pass"); if(!p||p.length<4) return toast("Password too short");
  user.password=p; saveU(user); toast("Password updated");
}
function changeAvatar(e){
  const f=e.target.files?.[0]; if(!f)return;
  const r=new FileReader();
  r.onload=()=>{user.avatar=r.result;saveU(user);toast("Photo updated");openSet("account");};
  r.readAsDataURL(f);
}
function showSearch(){
  openPage("page-search");
  const inp=document.getElementById("search-in");
  if(inp)inp.value="";
  const box=document.getElementById("search-results");
  if(box)box.innerHTML=`<p class="muted" style="text-align:center;padding:30px">Search users or captions…</p>`;
  icons();
}
function runSearch(){
  const q=val("search-in").toLowerCase();
  const box=document.getElementById("search-results");
  if(!box)return;
  if(!q){box.innerHTML=`<p class="muted" style="text-align:center;padding:30px">Search users or captions…</p>`;return;}
  const users=getUsers().filter(u=>u.username.toLowerCase().includes(q)||(u.fullName||"").toLowerCase().includes(q));
  const vids=L("videos",[]).filter(v=>((v.caption||"").toLowerCase().includes(q)||(v.username||"").toLowerCase().includes(q)));
  let h="";
  if(users.length){
    h+=`<p class="fs12 muted" style="margin-bottom:8px">Users</p>`;
    h+=users.slice(0,15).map(u=>`<div class="ci" onclick="openProfile('${u.id}')"><img src="${u.avatar}" onerror="this.src='https://i.pravatar.cc/80?u=${u.id}'"/><div class="t"><b>@${esc(u.username)}</b><p>${esc(u.fullName)} · ${fmt(u.followers)} followers</p></div></div>`).join("");
  }
  if(vids.length){
    h+=`<p class="fs12 muted" style="margin:14px 0 8px">Videos</p>`;
    h+=vids.slice(0,20).map(v=>`<div class="ci" onclick="goHome()"><div style="width:48px;height:48px;border-radius:8px;background:#1a1a1a;display:flex;align-items:center;justify-content:center">▶</div><div class="t"><b>@${esc(v.username)}</b><p>${esc((v.caption||"").slice(0,60))}</p></div></div>`).join("");
  }
  box.innerHTML=h||`<p class="muted" style="text-align:center;padding:30px">No results</p>`;
}
function showFriends(){
  document.querySelectorAll(".bnav button").forEach(b=>b.classList.remove("on"));
  document.getElementById("nav-friends")?.classList.add("on");
  const us=getUsers().filter(u=>u.id!==user.id).slice(0,30);
  openPage("page-inbox");
  document.querySelector("#page-inbox h2").textContent="Friends";
  document.getElementById("inbox-list").innerHTML=us.map(u=>`
    <div class="ci" onclick="openProfile('${u.id}')">
      <img src="${u.avatar}" onerror="this.src='https://i.pravatar.cc/80?u=${u.id}'"/>
      <div class="t"><b>${esc(u.fullName)}</b><p>@${esc(u.username)} · ${fmt(u.followers)} followers</p></div>
      <button class="btn-sm btn-follow" onclick="event.stopPropagation();followUser('${u.id}')">Follow</button>
    </div>`).join("");
}

/* ========== REPORT AI ========== */
function reportProblem(){
  const target=prompt("Username to report (without @):");
  if(!target)return;
  const t=getUsers().find(u=>u.username.toLowerCase()===target.toLowerCase());
  if(!t) return toast("User not found");
  const reason=prompt("Reason: spam / abuse / fake / other")||"spam";
  const reps=L("reports",[]);
  reps.unshift({id:"r"+Date.now(), from:user.id, fromName:user.username, targetId:t.id, targetName:t.username, reason, at:Date.now(), status:"open"});
  S("reports",reps);
  // Report AI: 3 reports → auto temp ban
  const count=reps.filter(r=>r.targetId===t.id&&r.status!=="dismissed").length;
  if(count>=3 && !t.banned){
    t.banCount=(t.banCount||0)+1;
    if(t.banCount>=4){ t.banned=true; t.banUntil=null; toast("Report AI: @"+t.username+" permanently banned"); }
    else { t.banned=true; t.banUntil=Date.now()+864e5*3; toast("Report AI: @"+t.username+" banned 3 days ("+t.banCount+"/4)"); }
    saveU(t);
  } else toast("Report submitted ("+count+"/3 toward auto-ban)");
}

/* ========== ADMIN ========== */
function showAdmin(){
  if(!isOwner(user)) return toast("Owners only");
  openPage("page-admin");
  const us=getUsers(); const reps=L("reports",[]).filter(r=>r.status==="open");
  document.getElementById("admin-body").innerHTML=`
    <div style="text-align:center;padding:10px 0 6px">
      <img src="${user.avatar}" style="width:64px;height:64px;border-radius:50%;border:2px solid var(--pink)"/>
      <div class="fw7" style="margin-top:6px">${esc(user.fullName)} <i data-lucide="badge-check" style="width:14px;height:14px;color:#20D5EC"></i></div>
      <div class="muted fs12">@${esc(user.username)} · VIP Owner</div>
      <div class="prof-stats" style="margin-top:10px">
        <div><b>${fmt(user.followers)}</b><span>Followers</span></div>
        <div><b>${fmt(user.likes)}</b><span>Likes</span></div>
      </div>
    </div>
    <div class="admin-grid">
      <div class="admin-tile" onclick="showUsers()"><i data-lucide="users"></i><p>User Manage</p></div>
      <div class="admin-tile" onclick="showReports()"><i data-lucide="flag"></i><p>Reports (${reps.length})</p></div>
      <div class="admin-tile" onclick="showUsers()"><i data-lucide="ban"></i><p>Ban User</p></div>
      <div class="admin-tile" onclick="giftCoinsUI()"><i data-lucide="coins"></i><p>Gift Coins</p></div>
      <div class="admin-tile" onclick="boostUI()"><i data-lucide="trending-up"></i><p>Boost Tools</p></div>
      <div class="admin-tile" onclick="autoViewsUI()"><i data-lucide="eye"></i><p>Auto Views</p></div>
      <div class="admin-tile" onclick="showNFT()"><i data-lucide="gem"></i><p>NFT Manage</p></div>
      <div class="admin-tile" onclick="startLive()"><i data-lucide="radio"></i><p>Live Control</p></div>
      <div class="admin-tile" onclick="showSettings()"><i data-lucide="settings"></i><p>Settings</p></div>
    </div>
    <div class="set-item" style="margin:10px 14px;background:#161616;border-radius:12px;border:1px solid #2a2a2a">
      <i data-lucide="bot"></i>
      <span>Report AI · Auto ban after 3 reports</span>
      <label class="switch"><input type="checkbox" checked disabled/><span></span></label>
    </div>
  `;
  icons();
}
function showReports(){
  openPage("page-reports");
  const reps=L("reports",[]);
  document.getElementById("reports-body").innerHTML=reps.map(r=>`
    <div class="report-item">
      <div class="fs12 muted">${new Date(r.at).toLocaleString()}</div>
      <div><b>@${esc(r.targetName)}</b> reported by @${esc(r.fromName)}</div>
      <div class="fs12">Reason: ${esc(r.reason)} · <span class="text-pink">${r.status}</span></div>
      <div class="row">
        <button class="btn-sm btn-follow" style="background:#e11" onclick="banFromReport('${r.id}','${r.targetId}')">Ban User</button>
        <button class="btn-sm btn-out" onclick="dismissReport('${r.id}')">Dismiss</button>
      </div>
    </div>`).join("")||`<p class="muted" style="text-align:center;padding:40px">No reports</p>`;
}
function banFromReport(rid, tid){
  const t=getU(tid); if(!t)return;
  t.banCount=(t.banCount||0)+1;
  if(t.banCount>=4){t.banned=true;t.banUntil=null;}
  else {t.banned=true;t.banUntil=Date.now()+864e5*7;}
  saveU(t);
  const reps=L("reports",[]); const r=reps.find(x=>x.id===rid); if(r)r.status="banned"; S("reports",reps);
  toast("Banned @"+t.username+(t.banCount>=4?" permanently":" for 7 days"));
  showReports();
}
function dismissReport(rid){
  const reps=L("reports",[]); const r=reps.find(x=>x.id===rid); if(r)r.status="dismissed"; S("reports",reps); showReports();
}
function showUsers(){
  openPage("page-users");
  document.getElementById("users-body").innerHTML=getUsers().map(u=>`
    <div class="report-item">
      <div class="flex items-center gap8">
        <img src="${u.avatar}" style="width:40px;height:40px;border-radius:50%" onerror="this.src='https://i.pravatar.cc/40?u=${u.id}'"/>
        <div><b>@${esc(u.username)}</b> ${isOwner(u)?"👑":""}<br><span class="fs11 muted">${fmt(u.followers)} followers · 🪙 ${fmt(u.coins)}</span></div>
      </div>
      <div class="row">
        <button class="btn-sm btn-out" onclick="adminGift('${u.id}')">+Coins</button>
        <button class="btn-sm btn-out" onclick="adminBoost('${u.id}')">Boost</button>
        <button class="btn-sm btn-follow" style="background:${u.banned?"#333":"#e11"}" onclick="adminBan('${u.id}')">${u.banned?"Unban":"Ban"}</button>
      </div>
    </div>`).join("");
}
function adminGift(id){
  const amt=parseInt(prompt("Coins to gift:","1000"),10); if(!amt)return;
  const u=getU(id); u.coins=(u.coins||0)+amt; saveU(u); toast("Gifted "+amt+" coins to @"+u.username);
}
function adminBoost(id){
  const f=parseInt(prompt("Add followers:","10000"),10)||0;
  const l=parseInt(prompt("Add likes:","5000"),10)||0;
  const u=getU(id); u.followers=(u.followers||0)+f; u.likes=(u.likes||0)+l;
  if(u.followers>=5000)u.verified=true; saveU(u); toast("Boosted @"+u.username);
}
function adminBan(id){
  const u=getU(id); if(isOwner(u)) return toast("Cannot ban owner");
  if(u.banned){u.banned=false;u.banUntil=null;toast("Unbanned");}
  else {
    const perm=confirm("Permanent ban? (Cancel = 7-day temp)");
    u.banCount=(u.banCount||0)+1;
    u.banned=true; u.banUntil=perm||u.banCount>=4?null:Date.now()+864e5*7;
    toast(u.banUntil?"Temp banned 7 days":"Permanently banned");
  }
  saveU(u); showUsers();
}
function giftCoinsUI(){showUsers();toast("Use +Coins on a user");}
function boostUI(){showUsers();toast("Use Boost on a user");}
function autoViewsUI(){
  const vids=L("videos",[]).filter(v=>v.userId===user.id);
  vids.forEach(v=>{v.autoGrow=true;v.views=Math.max(v.views,20000);v.likes=Math.max(v.likes,20000);});
  S("videos",vids); toast("Auto views ON for your posts (20K+)");
}

let cmtVidId=null, cmtImgData=null;
function openComments(vidId){
  cmtVidId=vidId; cmtImgData=null;
  document.getElementById("sheet-comments").classList.remove("hidden");
  renderComments();
  icons();
}
function closeComments(){document.getElementById("sheet-comments").classList.add("hidden");cmtVidId=null;}
function renderComments(){
  const list=L("comments",{})[cmtVidId]||[];
  document.getElementById("cmt-count").textContent=`${list.length} comments`;
  document.getElementById("cmt-list").innerHTML=list.slice().reverse().map(c=>`
    <div class="cmt">
      <img src="${c.avatar||"https://i.pravatar.cc/80?u="+c.user}" onerror="this.src='https://i.pravatar.cc/80?u=x'"/>
      <div class="body">
        <b>@${esc(c.user)}</b>
        <p>${esc(c.text||"")}</p>
        ${c.voiceUrl?`<div class="voice-row" style="margin-top:6px;display:flex;align-items:center;gap:8px">
          <button onclick="playVoice(this,'${c.voiceUrl}')" style="background:#FE2C55;border:none;border-radius:50%;width:32px;height:32px;color:#fff;display:flex;align-items:center;justify-content:center">▶</button>
          <span class="fs12 muted">Voice note · tap play</span>
          <audio src="${c.voiceUrl}" preload="metadata"></audio>
        </div>`:""}
        ${c.image?`<img class="att" src="${c.image}"/>`:""}
        <div class="meta">${timeAgo(c.at)} · Reply</div>
      </div>
    </div>`).join("")||`<p class="muted" style="text-align:center;padding:30px">No comments yet — say something</p>`;
}
function postComment(){
  if(!cmtVidId)return;
  const text=val("cmt-in");
  if(!text && !cmtImgData) return toast("Write a comment or hold mic");
  const c=L("comments",{}); if(!c[cmtVidId])c[cmtVidId]=[];
  c[cmtVidId].push({user:user.username,avatar:user.avatar,text:text||"",image:cmtImgData,at:Date.now()});
  S("comments",c);
  const vids=L("videos",[]); const v=vids.find(x=>x.id===cmtVidId); if(v){v.comments=(v.comments||0)+1;S("videos",vids);}
  document.getElementById("cmt-in").value=""; cmtImgData=null;
  renderComments();
}
function onCmtImg(e){
  const f=e.target.files?.[0]; if(!f)return;
  const r=new FileReader(); r.onload=()=>{cmtImgData=r.result;toast("Image attached — tap Post");}; r.readAsDataURL(f);
}
function playVoice(btn, url){
  const audio = btn.parentElement.querySelector("audio") || new Audio(url);
  if(audio.paused){ audio.play(); btn.textContent="❚❚"; audio.onended=()=>btn.textContent="▶"; }
  else { audio.pause(); btn.textContent="▶"; }
}
function timeAgo(t){const s=(Date.now()-t)/1000;if(s<60)return"just now";if(s<3600)return Math.floor(s/60)+"m";if(s<86400)return Math.floor(s/3600)+"h";return Math.floor(s/86400)+"d";}

/* Hold-to-record voice notes (comments + DM) */
let mediaRec=null, recChunks=[], recTarget=null, recStream=null;
async function startVoiceRec(target){
  recTarget=target;
  try{
    recStream = await navigator.mediaDevices.getUserMedia({ audio:true });
  }catch(e){ return toast("Allow Microphone to record voice note"); }
  recChunks=[];
  const mime = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : (MediaRecorder.isTypeSupported("audio/mp4")?"audio/mp4":"");
  try{ mediaRec = mime ? new MediaRecorder(recStream,{mimeType:mime}) : new MediaRecorder(recStream); }
  catch(e){ return toast("Recording not supported on this device"); }
  mediaRec.ondataavailable = e=>{ if(e.data.size>0) recChunks.push(e.data); };
  mediaRec.onstop = ()=>{
    if(recStream){ recStream.getTracks().forEach(t=>t.stop()); recStream=null; }
    const bar=document.getElementById(recTarget==="dm"?"dm-rec-bar":"cmt-rec-bar");
    if(bar) bar.classList.add("hidden");
    document.querySelectorAll(".rec-btn").forEach(b=>b.style.color="#fff");
    if(!recChunks.length) return;
    const blob=new Blob(recChunks,{type:mediaRec.mimeType||"audio/webm"});
    const reader=new FileReader();
    reader.onload=()=> finishVoiceNote(reader.result);
    reader.readAsDataURL(blob);
  };
  mediaRec.start();
  const bar=document.getElementById(target==="dm"?"dm-rec-bar":"cmt-rec-bar");
  if(bar) bar.classList.remove("hidden");
  document.querySelectorAll(".rec-btn").forEach(b=>b.style.color="#FE2C55");
  toast("Recording… release to send");
}
function stopVoiceRec(){
  if(mediaRec && mediaRec.state!=="inactive"){
    try{ mediaRec.stop(); }catch(e){}
  }
  mediaRec=null;
}
function finishVoiceNote(dataUrl){
  if(recTarget==="cmt"){
    if(!cmtVidId) return;
    const c=L("comments",{}); if(!c[cmtVidId])c[cmtVidId]=[];
    c[cmtVidId].push({user:user.username,avatar:user.avatar,text:"",voiceUrl:dataUrl,at:Date.now()});
    S("comments",c);
    const vids=L("videos",[]); const v=vids.find(x=>x.id===cmtVidId); if(v){v.comments=(v.comments||0)+1;S("videos",vids);}
    renderComments(); toast("Voice note posted");
  } else if(recTarget==="dm" && dmWith){
    const key=chatKey(user.id,dmWith.id);
    const chats=L("chats",{}); if(!chats[key])chats[key]=[];
    chats[key].push({from:user.id,text:"",voiceUrl:dataUrl,at:Date.now()});
    S("chats",chats); renderDM(); toast("Voice note sent");
  }
  recTarget=null; recChunks=[];
}

/* ========== BOOT ========== */
document.addEventListener("DOMContentLoaded",()=>{
  seed();
  icons();
  setTimeout(()=>{
    document.getElementById("screen-splash").classList.add("hidden");
    const s=L("session");
    if(s&&s.userId){ user=getU(s.userId); if(user&&!user.banned){ showMain(); return; } }
    document.getElementById("screen-auth").classList.remove("hidden");
    showLogin(); icons();
  },1800);
});
