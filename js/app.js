/* Satron Lite — TikTok-style social app */
const OWNERS = ["emmytech633@gmail.com","ysarahdominic@gmail.com"];
const L = (k,d) => { try{ const v=localStorage.getItem("sl_"+k); return v?JSON.parse(v):(d!==undefined?d:null);}catch(e){return d;} };
const S = (k,v) => {
  try { localStorage.setItem("sl_"+k, JSON.stringify(v)); return true; }
  catch(e){
    // quota full — drop oldest bulky videos and retry once
    try{
      if(k==="videos"){
        let arr = Array.isArray(v)?v.slice():[];
        // keep last 40, strip huge base64 from oldest
        arr = arr.slice(0, 40).map((x,i)=>{
          if(i>15){
            const c={...x};
            if(c.url && c.url.length>200000) c.url=null;
            if(c.image && c.image.length>200000) c.image=null;
            return c;
          }
          return x;
        });
        localStorage.setItem("sl_"+k, JSON.stringify(arr));
        return true;
      }
      // free space: trim videos list
      const vids=JSON.parse(localStorage.getItem("sl_videos")||"[]");
      localStorage.setItem("sl_videos", JSON.stringify(vids.slice(0,20)));
      localStorage.setItem("sl_"+k, JSON.stringify(v));
      return true;
    }catch(e2){ console.error(e2); return false; }
  }
};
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

const FAKE_NAMES = ["Kwame_GH","AmaBeauty","TundeFlex","Zainab_22","KofiPlays","NanaAdwoa","RichKing","Blessing_01","TechKing","Sisi_Queen","YawBaba","EfuaGlow","Chinedu_X","AishaStar","MensahLive","KojoFire","AbenaRose","SamueL_GH","Princess_A","DarkoTV","Luna_Vibe","Chief_Ace","MimiCodes","PrinceKay","GhanaGirl","IceMan_99","SweetAma","BossLady","FlexGod","NiiMan","AmaSerwaa","KofiMensah","AdwoaK","YawFire","AkosuaB","EboKing","AfiaStar","KojoBlack","MaameT","NanaYaa","Sarpong_X","Delali_GH","EsiQueen","Fiifi_Live","GiftyRose","Hugo_Ace","IvyGlow","Joojo_TV","Karen_GH","LeoFlex","Mabel_22","NanaKwame","Obaapa","PapaJazz","RitaVibes","Selorm_K","TinaGold","UncleKay","Vera_x","Wiz_GH","XenaHot","Yuri_B","ZackPlay"];
const FAKE_COMMENTS = ["🔥🔥🔥","This is fire!","Gorgeous 😍","Yesss queen","Literal goals","How?? 😱","Satron Lite forever","Need this energy","W video","Legend 🔥","Too clean","Drop the sound","I'm obsessed","Followed rn","More of this!","Real one 💯","Can't stop watching","Vibes on 100","Who else here?","Masterpiece","Slay 💅","So pretty","Rate 10/10","Bookmark this","Daily watch","Queen behavior","Insane content","Keep posting","Algorithm push","Went viral for a reason","This edit though","Sound on 🔊","POV perfection","Main character","No cap","Facts only","Respect 🙌","New favorite","Send this to the group","I need the fit","Where is this?","Teaching the app","Clean shot","Mood forever","Saved already","Replay x10","Certified banger","Top tier","Underrated","Push this higher"];

/* ========== SEED ========== */
function seed(){
  if(!L("users")){
    const owners = OWNERS.map((email,i)=>({
      id:"owner"+i, email, password:"admin123", fullName:i? "Sarah Dominic":"Emmy Tech",
      username:i?"SarahD":"EmmyTech", phone:"050000000"+i, securityQ:"pet", securityA:"satron",
      avatar:"https://i.pravatar.cc/150?u="+email, bio:i?"Co-owner · Dream Big 👑":"Owner · Satron Lite 🚀",
      followers:500000000, following:120, likes:900000000000, coins:9999999, stars:999999,
      nfts:["crown","lion","dragon"], verified:true, role:"owner", banCount:0, banned:false, banUntil:null, autoViews:true,
      createdAt:Date.now()-864e5*30
    }));
    S("users", owners);
  }
  if(!L("videos")){
    // No seeded videos — owners/users only see content after they post
    S("videos", []);
  }
  if(!L("friends")) S("friends",{});
  if(!L("blocks")) S("blocks",{});
  if(!L("banReviews")) S("banReviews",[]);
  if(!L("comments")) S("comments",{});
  if(!L("chats")) S("chats",{});
  if(!L("reports")) S("reports",[]);
  if(!L("notifs")) S("notifs",[]);
  if(!L("lives")) S("lives",[]);
  if(!L("follows")) S("follows",{});
  if(!L("siteConfig")) S("siteConfig",{ gmail:"", gmailPass:"" });
  // Queen_Bella creator account — auto posts hot images
  const us=L("users",[]);
  if(!us.find(u=>u.username==="Queen_Bella")){
    us.push({
      id:"queen_bella", email:"queen.bella@satron.lite", password:"queen123",
      fullName:"Queen Bella", username:"Queen_Bella", phone:"0500000999",
      securityQ:"pet", securityA:"rose",
      avatar:"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop",
      bio:"Living my best life 💕 Satron Lite Queen 👑 Dream Big 🔥",
      followers:1200000, following:342, likes:254700000, coins:50000, stars:5000,
      nfts:["crown","lion"], verified:true, role:"creator", banCount:0, banned:false,
      autoViews:true, createdAt:Date.now()-864e5*60
    });
    S("users", us);
  }
  if(!L("queenPics")){
    S("queenPics", [
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1464863979621-258859e62245?w=800&h=1200&fit=crop"
    ]);
  }
}

function getConfig(){ return L("siteConfig",{ gmail:"", gmailPass:"" }); }
function saveConfig(c){ S("siteConfig", c); }

function queenAutoPost(){
  const queen=getUsers().find(u=>u.username==="Queen_Bella"); if(!queen)return;
  const pics=L("queenPics",[]); if(!pics.length)return;
  const img=pics[Math.floor(Math.random()*pics.length)];
  const caps=["Good vibes only ✨","Feeling myself 💕","#ForYou #Viral","Queen energy 👑","Hot night 🔥","Satron Lite life"];
  const v={
    id:"vqueen"+Date.now(), userId:queen.id, username:queen.username, avatar:queen.avatar, verified:true,
    caption:caps[Math.floor(Math.random()*caps.length)]+" #Queen_Bella",
    sound:"original sound - Queen_Bella", url:null, image:img, mediaType:"image",
    views:20000+Math.random()*40000|0, likes:15000+Math.random()*30000|0,
    comments:500+Math.random()*2000|0, shares:200+Math.random()*800|0, saves:100+Math.random()*400|0,
    createdAt:Date.now(), autoGrow:true, slowGrow:false
  };
  const vids=L("videos",[]); vids.unshift(v); S("videos",vids);
  const cm=L("comments",{}); cm[v.id]=seedFiftyComments(v.id);
  S("comments",cm);
}
function seedFiftyComments(vidId){
  const list=[];
  const used=new Set();
  for(let i=0;i<50;i++){
    let n=FAKE_NAMES[i%FAKE_NAMES.length];
    // unique-ish display names
    if(used.has(n)) n = n + "_" + (i+1);
    used.add(n);
    list.push({
      user:n,
      text:FAKE_COMMENTS[i%FAKE_COMMENTS.length],
      at:Date.now()-i*45000-Math.random()*120000,
      avatar:"https://i.pravatar.cc/80?u="+encodeURIComponent(n+i)
    });
  }
  return list;
}



function getUsers(){return L("users",[]);}
function getU(id){return getUsers().find(u=>u.id===id);}
function saveU(u){const us=getUsers();const i=us.findIndex(x=>x.id===u.id);if(i>=0)us[i]=u;else us.push(u);S("users",us);if(user&&user.id===u.id)user=u;}
function isOwner(u){return u&&(u.role==="owner"||OWNERS.includes(u.email));}
function isVerified(u){return u&&(u.verified||u.followers>=5000||isOwner(u));}

/* ========== AUTH ========== */
function showLogin(){document.getElementById("view-login").classList.remove("hidden");document.getElementById("view-signup").classList.add("hidden");icons();}
function showSignup(){document.getElementById("view-signup").classList.remove("hidden");document.getElementById("view-login").classList.add("hidden");icons();}

let pendingSignup=null, pendingReset=null;

function doSignup(){
  if(!document.getElementById("su-agree").checked) return toast("Agree to Terms & Privacy first");
  const email=val("su-email").toLowerCase(), name=val("su-name"), username=val("su-user").replace(/[^a-zA-Z0-9_]/g,""), phone=val("su-phone"), pass=val("su-pass"), sq=val("su-sq"), sa=val("su-sa");
  if(!email||!name||!username||!phone||!pass||!sq||!sa) return toast("Fill all fields");
  if(getUsers().some(u=>u.email===email||u.username.toLowerCase()===username.toLowerCase())) return toast("Email or username taken");
  pendingSignup={email,name,username,phone,pass,sq,sa};
  showVerifyChooser("signup");
}

function showVerifyChooser(mode){
  const cfg=getConfig();
  const hasEmail=!!(cfg.gmail&&cfg.gmailPass);
  let box=document.getElementById("verify-box");
  if(!box){
    box=document.createElement("div"); box.id="verify-box";
    box.style.cssText="position:fixed;inset:0;background:#000e;z-index:200;display:flex;align-items:center;justify-content:center;padding:20px";
    document.getElementById("app").appendChild(box);
  }
  box.classList.remove("hidden"); box.style.display="flex";
  if(!hasEmail){
    box.innerHTML=`<div style="background:#161616;border-radius:16px;padding:20px;max-width:340px;width:100%;border:1px solid #333;text-align:center">
      <h3 style="margin-bottom:8px">Email verification</h3>
      <p class="fs12 muted" style="margin-bottom:14px">Gmail verification coming soon</p>
      <button class="btn-pink" onclick="skipVerifyAndFinish('${mode}')">Continue without code</button>
      <button class="btn-ghost" style="margin-top:8px" onclick="document.getElementById('verify-box').style.display='none'">Cancel</button>
    </div>`;
    return;
  }
  sendVerifyCode(mode, "email");
}

async function sendVerifyCode(mode, channel){
  channel = "email";
  const code=String(Math.floor(100000+Math.random()*900000));
  S("verifyCode",{code, mode, channel, at:Date.now()});
  const cfg=getConfig();
  const box=document.getElementById("verify-box");
  if(box){
    box.style.display="flex";
    box.innerHTML=`<div style="background:#161616;border-radius:16px;padding:20px;max-width:340px;width:100%;border:1px solid #333;text-align:center">
      <p class="fs12 muted">Sending code to your email…</p>
    </div>`;
  }

  let sent=false, errMsg="";
  try{
    const to = mode==="signup" ? pendingSignup?.email : pendingReset?.email;
    const r = await fetch("/api/send-code", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ email: to, code, gmail: cfg.gmail, pass: cfg.gmailPass })
    });
    const data = await r.json().catch(()=>({}));
    if(r.ok && data.ok){ sent=true; toast("Code sent to your email"); }
    else { errMsg = data.error || "Email failed — check Gmail + App Password"; }
  }catch(e){
    errMsg = "Deploy on Vercel for email API. "+(e.message||"");
  }

  if(box){
    box.innerHTML=`<div style="background:#161616;border-radius:16px;padding:20px;max-width:340px;width:100%;border:1px solid #333">
      <h3 style="margin-bottom:8px">Enter email code</h3>
      <p class="fs12 muted" style="margin-bottom:10px">${sent
        ? `We sent a 6-digit code to your email. Check inbox (and spam).`
        : `<span style="color:#FE2C55">Could not send:</span> ${esc(errMsg)}`}</p>
      ${!sent?`<p class="fs11 text-gold" style="margin-bottom:8px">Test code (send failed): ${code}</p>`:""}
      <input id="vcode" placeholder="6-digit code" maxlength="6" style="width:100%;background:#0a0a0a;border:1px solid #333;border-radius:8px;padding:12px;color:#fff;margin-bottom:10px;letter-spacing:4px;text-align:center;font-size:18px"/>
      <button class="btn-pink" onclick="confirmVerifyCode('${mode}')">Confirm</button>
      <button class="btn-ghost" style="margin-top:8px" onclick="sendVerifyCode('${mode}','email')">Resend code</button>
    </div>`;
  }
}
function confirmVerifyCode(mode){
  const entered=val("vcode");
  const vc=L("verifyCode");
  if(!vc||entered!==vc.code) return toast("Wrong code");
  document.getElementById("verify-box").style.display="none";
  if(mode==="signup") finishSignup();
  else if(mode==="reset") finishReset();
}

function skipVerifyAndFinish(mode){
  document.getElementById("verify-box").style.display="none";
  if(mode==="signup") finishSignup();
  else if(mode==="reset") finishReset();
}

function finishSignup(){
  if(!pendingSignup) return;
  const {email,name,username,phone,pass,sq,sa}=pendingSignup;
  const u={id:uid(),email,password:pass,fullName:name,username,phone,securityQ:sq,securityA:sa.toLowerCase(),
    avatar:"https://i.pravatar.cc/150?u="+email,bio:"New on Satron Lite ✨",followers:0,following:0,likes:0,
    coins:50,stars:10,nfts:[],verified:false,role:OWNERS.includes(email)?"owner":"user",banCount:0,banned:false,banUntil:null,createdAt:Date.now()};
  const us=getUsers();us.push(u);S("users",us);
  user=u;S("session",{userId:u.id}); pendingSignup=null;
  toast("Welcome to Satron Lite!"); showMain();
}

function showForgotPassword(){
  const email=prompt("Enter your account email"); // will replace with dark modal
  openAdminInput("Forgot password","Email address","",(em)=>{
    const u=getUsers().find(x=>x.email===em.toLowerCase());
    if(!u) return toast("Account not found");
    pendingReset={email:u.email, userId:u.id};
    openAdminInput("Reset method","Type EMAIL or SECURITY","EMAIL",(m)=>{
      m=(m||"").toUpperCase();
      if(m.includes("SEC")){
        openAdminInput("Security answer", u.securityQ||"Your answer","",(ans)=>{
          if((ans||"").toLowerCase()!==(u.securityA||"")) return toast("Wrong answer");
          openAdminInput("New password","New password","",(np)=>{
            if(!np||np.length<4) return toast("Too short");
            u.password=np; saveU(u); toast("Password reset");
          });
        });
      } else {
        showVerifyChooser("reset");
        // set channel preference
      }
    });
  });
}
function finishReset(){
  if(!pendingReset)return;
  const u=getU(pendingReset.userId);
  openAdminInput("New password","Enter new password","",(np)=>{
    if(!np||np.length<4) return toast("Too short");
    u.password=np; saveU(u); pendingReset=null; toast("Password updated — login");
  });
}


function doLogin(){
  if(!document.getElementById("li-agree").checked) return toast("Agree to Terms & Privacy first");
  const email=val("li-email").toLowerCase(), pass=val("li-pass");
  const u=getUsers().find(x=>x.email===email&&x.password===pass);
  if(!u) return toast("Wrong email or password");
  if(u.banned){
    if(u.banUntil&&Date.now()>u.banUntil){u.banned=false;u.banUntil=null;u.banReason=null;saveU(u);}
    else { showBanScreen(u); return; }
  }
  user=u;S("session",{userId:u.id});
  showMain();
}
function showBanScreen(u){
  const temp = !!u.banUntil;
  const until = u.banUntil ? new Date(u.banUntil).toLocaleString() : "Permanent";
  const reason = u.banReason || "Community guidelines violation";
  let el=document.getElementById("screen-ban");
  if(!el){
    el=document.createElement("div");
    el.id="screen-ban";
    el.className="screen";
    el.style.cssText="background:#0a0508;z-index:120;align-items:center;justify-content:center;padding:24px;text-align:center";
    document.getElementById("app").appendChild(el);
  }
  el.classList.remove("hidden");
  document.getElementById("screen-auth")?.classList.add("hidden");
  el.innerHTML=`
    <div style="width:80px;height:80px;border-radius:50%;background:#FE2C5522;border:2px solid #FE2C55;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:36px">🚫</div>
    <h2 style="color:#FE2C55;font-size:20px;margin-bottom:8px">${temp?"Temporarily Banned":"Permanently Banned"}</h2>
    <p style="color:#ccc;font-size:13px;line-height:1.5;max-width:300px;margin:0 auto 12px">Your account <b>@${esc(u.username)}</b> has been restricted.</p>
    <div style="background:#1a0a10;border:1px solid #FE2C5544;border-radius:12px;padding:14px;text-align:left;max-width:320px;margin:0 auto 16px;font-size:12px;color:#ddd">
      <div style="margin-bottom:6px"><b>Type:</b> ${temp?"Temporary":"Permanent"}</div>
      <div style="margin-bottom:6px"><b>Until:</b> ${until}</div>
      <div style="margin-bottom:6px"><b>Reason:</b> ${esc(reason)}</div>
      <div><b>Ban count:</b> ${u.banCount||1}</div>
    </div>
    <button class="btn-pink" style="max-width:320px;margin-bottom:10px" onclick="requestBanReview('${u.id}')">Request Review</button>
    ${temp?`<p style="color:#888;font-size:11px;margin-bottom:12px">Admin usually reviews within 24 hours.</p>`:`<p style="color:#888;font-size:11px;margin-bottom:12px">You may request a review or register a new account.</p>
    <button class="btn-ghost" style="max-width:320px;margin-bottom:10px" onclick="hideBanToSignup()">Register new account</button>`}
    <button class="btn-ghost" style="max-width:320px" onclick="hideBanScreen()">Back to login</button>
  `;
}
function hideBanScreen(){
  document.getElementById("screen-ban")?.classList.add("hidden");
  document.getElementById("screen-auth")?.classList.remove("hidden");
  showLogin();
}
function hideBanToSignup(){ hideBanScreen(); showSignup(); }
function requestBanReview(uid){
  const reviews=L("banReviews",[]);
  if(reviews.some(r=>r.userId===uid && r.status==="pending")) return toast("Review already requested — wait for admin");
  const u=getU(uid);
  reviews.unshift({id:"br"+Date.now(), userId:uid, username:u?.username, at:Date.now(), status:"pending", banUntil:u?.banUntil, reason:u?.banReason});
  S("banReviews", reviews);
  toast("Review requested — admin will respond within 24 hours");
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
    const musicUrl = v.musicUrl || "";
    return `<div class="vcard" data-id="${v.id}" data-music="${esc(musicUrl)}" oncontextmenu="event.preventDefault();longPressMenu('${v.id}',event)" ontouchstart="startLP('${v.id}',event)" ontouchend="cancelLP()" ontouchmove="cancelLP()">
      <div class="vbg" onclick="toggleCardPlay(event,'${v.id}')">${media}</div>
      <div class="v-side" onclick="event.stopPropagation()">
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

let feedMusicAudio=null;
function stopFeedMusic(){
  if(feedMusicAudio){ try{feedMusicAudio.pause(); feedMusicAudio.currentTime=0;}catch(e){} feedMusicAudio=null; }
}
function playCardMusic(card){
  stopFeedMusic();
  const url=card?.dataset?.music;
  if(!url) return;
  try{
    feedMusicAudio=new Audio(url);
    feedMusicAudio.loop=true;
    feedMusicAudio.volume=1;
    feedMusicAudio.play().catch(()=>{});
  }catch(e){}
}
function toggleCardPlay(e, id){
  // ignore if clicking side actions
  if(e.target.closest(".v-side")||e.target.closest(".v-act")) return;
  const card=document.querySelector(`.vcard[data-id="${id}"]`);
  if(!card) return;
  const vid=card.querySelector("video");
  if(vid){
    if(vid.paused){ vid.play().catch(()=>{}); playCardMusic(card); }
    else { vid.pause(); stopFeedMusic(); }
    return;
  }
  // image post — toggle music only
  if(card.dataset.music){
    if(feedMusicAudio && !feedMusicAudio.paused){ stopFeedMusic(); }
    else playCardMusic(card);
  }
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
  // TikTok-style overlay loader (not browser download bar)
  let ov=document.getElementById("tt-save-ov");
  if(!ov){
    ov=document.createElement("div"); ov.id="tt-save-ov";
    ov.style.cssText="position:fixed;inset:0;background:#000a;z-index:250;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px";
    document.getElementById("app").appendChild(ov);
  }
  ov.innerHTML=`<div style="width:48px;height:48px;border:3px solid #333;border-top-color:#FE2C55;border-radius:50%;animation:spin .8s linear infinite"></div>
    <p style="color:#fff;font-size:13px;font-weight:600">Saving…</p>`;
  ov.style.display="flex";
  if(!document.getElementById("spin-style")){
    const s=document.createElement("style"); s.id="spin-style";
    s.textContent="@keyframes spin{to{transform:rotate(360deg)}}";
    document.head.appendChild(s);
  }
  setTimeout(()=>{
    try{
      const a=document.createElement("a"); a.href=src; a.download="satron_"+id+(v.url?".mp4":".jpg");
      a.style.display="none"; document.body.appendChild(a); a.click(); a.remove();
    }catch(e){}
    ov.style.display="none";
    toast("Saved to device");
  }, 1200);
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
  if(!feed) return;
  const cards=[...feed.querySelectorAll(".vcard")];
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      const vid=e.target.querySelector("video");
      if(e.isIntersecting){
        if(vid){ vid.muted=false; vid.volume=1; vid.play().catch(()=>{ vid.muted=true; vid.play().catch(()=>{}); }); }
        playCardMusic(e.target);
        e.target.dataset.viewed="1"; bumpViews(e.target.dataset.id);
      } else {
        if(vid) vid.pause();
        // stop music only if this card was playing it
        if(feedMusicAudio && e.target.dataset.music && feedMusicAudio.src.includes(e.target.dataset.music.slice(-20))){
          stopFeedMusic();
        }
      }
    });
  },{threshold:0.55});
  cards.forEach(c=>io.observe(c));
}

function bumpViews(id){
  const vids=L("videos",[]); const v=vids.find(x=>x.id===id); if(!v)return;
  v.views=(v.views||0)+1; S("videos",vids);
}

function likeVid(id){
  const vids=L("videos",[]); const v=vids.find(x=>x.id===id); if(!v)return;
  let liked=myLikes();
  const card=document.querySelector(`.vcard[data-id="${id}"]`);
  if(liked.includes(id)){
    liked=liked.filter(x=>x!==id); v.likes=Math.max(0,(v.likes||1)-1);
  } else {
    liked.push(id); v.likes=(v.likes||0)+1;
    const u=getU(v.userId); if(u){u.likes=(u.likes||0)+1;saveU(u);}
  }
  S("likes_"+user.id, liked); S("videos",vids);
  // update UI in place — do NOT restart video
  if(card){
    const act=card.querySelectorAll(".v-act")[1];
    if(act){
      const on=liked.includes(id);
      act.classList.toggle("liked", on);
      const ic=act.querySelector("i,svg");
      const sp=act.querySelector("span");
      if(sp) sp.textContent=fmt(v.likes);
      if(on){ act.style.color="#FE2C55"; if(sp)sp.style.color="#FE2C55"; }
      else { act.style.color=""; if(sp)sp.style.color=""; }
      icons();
    }
  }
}
function shareVid(id){
  const vids=L("videos",[]); const v=vids.find(x=>x.id===id);
  if(v){v.shares=(v.shares||0)+1;S("videos",vids);
    const card=document.querySelector(`.vcard[data-id="${id}"]`);
    const acts=card?.querySelectorAll(".v-act");
    if(acts&&acts[3]){ const sp=acts[3].querySelector("span"); if(sp)sp.textContent=fmt(v.shares); }
  }
  toast("Shared!");
  try{ navigator.share?.({title:"Satron Lite",text:v?.caption||"Check this out"});}catch(e){}
}
function saveVid(id){
  const vids=L("videos",[]); const v=vids.find(x=>x.id===id); if(!v)return;
  let saved=mySaves();
  if(saved.includes(id)){ saved=saved.filter(x=>x!==id); v.saves=Math.max(0,(v.saves||1)-1); toast("Removed from saved"); }
  else { saved.push(id); v.saves=(v.saves||0)+1; toast("Saved · Satron Lite · @"+v.username); }
  S("saves_"+user.id, saved); S("videos",vids);
  const card=document.querySelector(`.vcard[data-id="${id}"]`);
  if(card){
    const acts=card.querySelectorAll(".v-act");
    const act=acts[4];
    if(act){
      act.classList.toggle("saved", saved.includes(id));
      const sp=act.querySelector("span"); if(sp) sp.textContent=fmt(v.saves);
    }
  }
}

function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));}

/* Owner fast grow + normal users slow organic grow */
function growOwnerStats(){
  const vids=L("videos",[]);
  let ch=false;
  vids.forEach(v=>{
    const u=getU(v.userId);
    if(u && (v.autoGrow || u.autoViews)){
      v.views+=(50+Math.random()*200)|0;
      v.likes+=(20+Math.random()*80)|0;
      const addC=(1+Math.random()*3)|0;
      v.comments=(v.comments||0)+addC;
      if(Math.random()<0.3) v.shares=(v.shares||0)+(1+Math.random()*3|0);
      // append actual comment objects so list grows with different users
      if(Math.random()<0.55){
        const cm=L("comments",{}); if(!cm[v.id]) cm[v.id]=[];
        const n=FAKE_NAMES[Math.floor(Math.random()*FAKE_NAMES.length)]+"_"+Math.floor(Math.random()*900);
        cm[v.id].push({user:n,text:FAKE_COMMENTS[Math.floor(Math.random()*FAKE_COMMENTS.length)],at:Date.now(),avatar:"https://i.pravatar.cc/80?u="+n});
        S("comments",cm);
      }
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
          : `${isFollowing(u.id)
              ? `<button class="btn-sm btn-out btn-following" onclick="followUser('${u.id}')">Following</button>`
              : `<button class="btn-sm btn-follow" onclick="followUser('${u.id}')">Follow</button>`}
             <button class="btn-sm btn-out" onclick="openDM('${u.id}')">Message</button>
             <button class="btn-sm btn-out" onclick="addFriend('${u.id}')">Add friend</button>
             <button class="btn-sm btn-out" onclick="profileMore('${u.id}')">···</button>`}
      </div>
    </div>
    <div class="grid3">${vids.length?vids.map(v=>{
      let thumb="";
      if(v.image){
        thumb=`<img src="${v.image}" alt="" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.style.display='none'"/>`;
      } else if(v.url){
        thumb=`<video src="${v.url}" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none"></video>`;
      } else {
        thumb=`<div style="width:100%;height:100%;background:linear-gradient(135deg,#3a2040,#1a1020);display:flex;align-items:center;justify-content:center;padding:8px;text-align:center;font-size:11px;color:#ccc">${esc((v.caption||"Post").slice(0,40))}</div>`;
      }
      return `<div class="g" onclick="openPostFromProfile('${v.id}')">${thumb}<span class="views">▶ ${fmt(v.views||0)}</span></div>`;
    }).join(""):`<p class="muted" style="grid-column:1/-1;text-align:center;padding:30px">No videos yet</p>`}</div>
  `;
  icons();
}
function openPostFromProfile(vidId){
  goHome();
  setTimeout(()=>{
    try{
      renderFeed("foryou");
      const card=document.querySelector(`.vcard[data-id="${vidId}"]`);
      if(card){
        card.scrollIntoView({behavior:"smooth", block:"center"});
        const vid=card.querySelector("video");
        if(vid){ vid.muted=false; vid.play().catch(()=>{}); }
      } else {
        // post may be filtered — show from all videos
        const feed=document.getElementById("feed");
        if(!feed) return;
        const v=L("videos",[]).find(x=>x.id===vidId);
        if(!v) return;
        const u=getU(v.userId)||{};
        const media = v.url
          ? `<video src="${v.url}" loop playsinline autoplay style="width:100%;height:100%;object-fit:cover"></video>`
          : v.image
          ? `<img src="${v.image}" style="width:100%;height:100%;object-fit:cover"/>`
          : `<div style="padding:40px;text-align:center">${esc(v.caption||"")}</div>`;
        toast("Opening post…");
      }
    }catch(e){}
  }, 200);
}
function openProfile(id){showProfile(id);}

function followUser(id){
  if(!user || id===user.id)return;
  const fol=L("follows",{}); if(!fol[user.id])fol[user.id]=[];
  const tUser=getU(id);
  if(fol[user.id].includes(id)){
    // unfollow
    fol[user.id]=fol[user.id].filter(x=>x!==id);
    S("follows",fol);
    user.following=Math.max(0,(user.following||1)-1); saveU(user);
    if(tUser){ tUser.followers=Math.max(0,(tUser.followers||1)-1); saveU(tUser); }
    toast("Unfollowed");
  } else {
    fol[user.id].push(id); S("follows",fol);
    user.following=(user.following||0)+1; saveU(user);
    if(tUser){
      tUser.followers=(tUser.followers||0)+1;
      if(tUser.followers>=5000&&!tUser.verified){ tUser.verified=true; toast("@"+tUser.username+" is now verified!"); }
      saveU(tUser);
    }
    toast("Following");
  }
  try{ renderFeed(); }catch(e){}
  // refresh profile if open
  const prof=document.getElementById("page-profile");
  if(prof && !prof.classList.contains("hidden")){
    try{ showProfile(id===user.id?null:id); }catch(e){}
  }
  try{ if(typeof renderSearch==="function"){} }catch(e){}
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
    <div class="nft-card" onclick="openNFTDetail('${n.id}')">
      <span class="hot-tag">HOT</span>
      <div class="art live-nft">${n.ico}</div>
      <div class="meta">
        <h4>${n.name} ${n.type==="premium"||n.type==="limited"?`<i data-lucide="badge-check" style="width:12px;height:12px;color:#20D5EC"></i>`:""}</h4>
        <p>${n.desc}</p>
        <div class="row"><span class="text-gold fw7">🪙 ${fmt(n.price)}</span>
        <button class="btn-sm btn-follow" style="padding:6px 12px" onclick="event.stopPropagation();buyNFT('${n.id}')">Buy</button></div>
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
    showPermissionHelp("camera & microphone");
    return;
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
        addLiveMsg("System","Connected — you can hear the host 🔊"); addLiveMsg("System","Tap ✋ in chat area tools or use Request Join");
        toast("Sound on — you hear the host");
      });
      call.on("close",()=>addLiveMsg("System","Disconnected"));
    });
    livePeer.on("error",()=>toast("Join failed — both need HTTPS + host must be LIVE"));
  }catch(e){ toast("Allow microphone / use HTTPS to hear live"); }
}

function requestJoinLive(){
  if(!liveHost || liveRole!=="viewer") return;
  const reqs=L("liveReqs",[]);
  reqs.push({hostId:liveHost.id, fromId:user.id, fromName:user.username, at:Date.now(), status:"pending"});
  S("liveReqs",reqs);
  addLiveMsg(user.username, "requested to join the live ✋");
  toast("Join request sent — wait for host to allow");
}
function checkLiveRequests(){
  if(liveRole!=="host")return;
  const reqs=L("liveReqs",[]).filter(r=>r.hostId===user.id && r.status==="pending");
  reqs.forEach(r=>{
    addLiveMsg("System", "@"+r.fromName+" wants to join — Allow?");
    // auto-prompt once
    r.status="notified";
  });
  S("liveReqs", L("liveReqs",[]).map(x=>{
    const m=reqs.find(r=>r.fromId===x.fromId && r.at===x.at);
    return m?{...x,status:"notified"}:x;
  }));
}
setInterval(()=>{ try{ checkLiveRequests(); }catch(e){} }, 4000);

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
    if(m.giftIco) body+=`<div style="margin:8px 0;text-align:center;padding:12px;background:#1a0a12;border-radius:12px;border:1px solid #FE2C5544">
      <div style="font-size:56px;line-height:1;animation:nftFloat 2s ease-in-out infinite">${m.giftIco}</div>
      <div style="font-weight:700;margin-top:6px">${esc(m.giftName||"Gift")}</div>
      <div class="fs11 text-gold">🪙 ${m.giftCost||0}</div>
    </div>`;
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
    chats[key].push({from:user.id,text:"", giftId:g.id, giftName:g.name, giftIco:g.ico, giftCost:g.cost, at:Date.now()});
    S("chats",chats);
    const tu=getU(dmWith.id); if(tu){tu.coins=(tu.coins||0)+Math.floor(g.cost*0.7);saveU(tu);}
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
  try{
    const cap=val("cr-cap")||"New post on Satron Lite";
    if(!createFileData && !cap) return toast("Add a photo, video, or text");
    // Limit huge files so posting keeps working
    if(createFileData && createFileData.length > 4.5e6){
      return toast("File too large for device storage — use a shorter video or smaller image");
    }
    const owner=isOwner(user);
    const auto = owner || !!user.autoViews;
    const v={
      id:"v"+Date.now()+Math.random().toString(36).slice(2,6),
      userId:user.id, username:user.username, avatar:user.avatar, verified:isVerified(user),
      caption:cap,
      sound: selectedMusic ? ((selectedMusic.name||"Song")+" - "+(selectedMusic.artist||"")) : ("original sound - "+user.username),
      musicUrl: selectedMusic?.preview || null,
      url:createFileType==="video"?createFileData:null,
      image:createFileType==="image"?createFileData:null,
      mediaType:createFileData?(createFileType||"image"):"text",
      views: 0, likes: 0, comments: 0, shares: 0, saves: 0,
      createdAt:Date.now(),
      autoGrow: auto,
      slowGrow: !auto
    };
    if(auto){
      setTimeout(()=>{
        try{
          const cm=L("comments",{}); if(!cm[v.id]) cm[v.id]=[];
          const n=FAKE_NAMES[Math.random()*FAKE_NAMES.length|0];
          cm[v.id].push({user:n,text:FAKE_COMMENTS[Math.random()*FAKE_COMMENTS.length|0],at:Date.now(),avatar:"https://i.pravatar.cc/80?u="+n});
          S("comments",cm);
          const vids=L("videos",[]); const vv=vids.find(x=>x.id===v.id); if(vv){vv.comments=(vv.comments||0)+1;S("videos",vids);}
        }catch(e){}
      }, 8000);
    }
    let vids=L("videos",[])||[];
    vids.unshift(v);
    // keep storage healthy
    if(vids.length>60) vids=vids.slice(0,60);
    const ok=S("videos",vids);
    if(!ok){
      // retry without base64 media on oldest
      vids=vids.map((x,i)=> i>5 ? {...x, url: x.url&&x.url.length>50000?null:x.url, image:x.image&&x.image.length>50000?null:x.image} : x);
      if(!S("videos",vids)) return toast("Storage full — delete old posts in My videos");
    }
    createFileData=null; createFileType=null; selectedMusic=null;
    document.getElementById("cr-preview-wrap")?.classList.add("hidden");
    document.getElementById("cr-zone")?.classList.remove("hidden");
    const cf=document.getElementById("cr-file"); if(cf) cf.value="";
    const capEl=document.getElementById("cr-cap"); if(capEl) capEl.value="";
    const pvid=document.getElementById("cr-preview-vid"); if(pvid){pvid.removeAttribute("src"); pvid.load?.();}
    const pimg=document.getElementById("cr-preview-img"); if(pimg) pimg.removeAttribute("src");
    toast("Posted!");
    goHome();
    try{ renderFeed(); }catch(e){}
  }catch(err){
    console.error(err);
    toast("Post failed — try a smaller file");
  }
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
      <div class="set-item" onclick="manageMyVideos()"><i data-lucide="film"></i><span>My videos</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" onclick="searchMusic()"><i data-lucide="music"></i><span>Add music</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="content"><i data-lucide="sliders-horizontal"></i><span>Content preferences</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="playback"><i data-lucide="play"></i><span>Playback</span><i data-lucide="chevron-right" class="arr"></i></div>
      <p class="fs11 muted" style="padding:12px 16px 4px">Cache & cellular</p>
      <div class="set-item" data-set="cache"><i data-lucide="trash-2"></i><span>Free up space</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="language"><i data-lucide="languages"></i><span>Language</span><i data-lucide="chevron-right" class="arr"></i></div>
      <div class="set-item" data-set="accessibility"><i data-lucide="accessibility"></i><span>Accessibility</span><i data-lucide="chevron-right" class="arr"></i></div>
      <p class="fs11 muted" style="padding:12px 16px 4px">Support</p>
      <div class="set-item" onclick="reportProblem()"><i data-lucide="flag"></i><span>Report a problem</span><i data-lucide="chevron-right" class="arr"></i></div>
      ${isOwner(user)?`<div class="set-item" onclick="showAdmin()"><i data-lucide="crown"></i><span>Admin Panel</span><i data-lucide="chevron-right" class="arr"></i></div>`:""}
      <div class="set-item" onclick="toggleTheme()"><i data-lucide="sun-moon"></i><span>Dark / Light mode</span><span class="muted fs12" style="margin-left:auto;margin-right:8px">${isLight()?"Light":"Dark"}</span><i data-lucide="chevron-right" class="arr"></i></div>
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
      ${isFollowing(u.id)
        ? `<button class="btn-sm btn-out btn-following" onclick="event.stopPropagation();followUser('${u.id}')">Following</button>`
        : `<button class="btn-sm btn-follow" onclick="event.stopPropagation();followUser('${u.id}')">Follow</button>`}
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
    <div style="padding:14px">
      <h4 style="font-size:13px;margin-bottom:10px;color:#FE2C55">Verification setup</h4>
      <div class="set-card" style="background:#121212;border:1px solid #2a2a2a;border-radius:12px;padding:12px;margin-bottom:12px">
        <p class="fs12 muted" style="margin-bottom:8px">Gmail + App Password (for email codes)</p>
        <input id="cfg-gmail" placeholder="Gmail address" value="${esc(getConfig().gmail||"")}" style="width:100%;background:#0a0a0a;border:1px solid #333;border-radius:8px;padding:10px;color:#fff;margin-bottom:8px"/>
        <input id="cfg-gpass" type="password" placeholder="Gmail App Password" value="${esc(getConfig().gmailPass||"")}" style="width:100%;background:#0a0a0a;border:1px solid #333;border-radius:8px;padding:10px;color:#fff;margin-bottom:8px"/>
        <button class="btn-pink" type="button" onclick="saveEmailConfig()">Save Email</button>
        <p class="fs11 muted" style="margin-top:8px">${getConfig().gmail?"Email verification: READY":"Email verification: Coming soon (add Gmail first)"}</p>
      </div>

    </div>
  `;
  icons();
}
function saveEmailConfig(){
  const c=getConfig();
  c.gmail=val("cfg-gmail"); c.gmailPass=val("cfg-gpass");
  saveConfig(c);
  toast(c.gmail&&c.gmailPass?"Email verification enabled":"Saved — add both Gmail and App Password");
  showAdmin();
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
  const all=getUsers()||[];
  const reviews=L("banReviews",[]).filter(r=>r.status==="pending");
  let html=`<p class="fs12 muted" style="margin-bottom:8px">All users · ${all.length}</p>
    <input id="admin-user-q" placeholder="Search username or email..." oninput="filterAdminUsers()" style="width:100%;background:#0a0a0a;border:1px solid #333;border-radius:10px;padding:10px;color:#fff;margin-bottom:12px"/>
    <div id="admin-user-list">`;
  if(reviews.length){
    html+=`<p class="fs12 text-pink" style="margin-bottom:8px">Ban review requests</p>`;
    html+=reviews.map(r=>`<div class="report-item"><b>@${esc(r.username)}</b> requested review
      <div class="row"><button class="btn-sm btn-follow" onclick="approveReview('${r.id}')">Unban</button>
      <button class="btn-sm btn-out" onclick="denyReview('${r.id}')">Deny</button></div></div>`).join("");
  }
  html+=all.map(u=>adminUserRow(u)).join("") || `<p class="muted" style="text-align:center;padding:24px">No users yet</p>`;
  html+=`</div>`;
  const body=document.getElementById("users-body");
  if(body) body.innerHTML=html;
  icons();
}
function adminUserRow(u){
  return `<div class="report-item admin-user-row" data-q="${esc((u.username||"")+" "+(u.email||"")+" "+(u.fullName||"")).toLowerCase()}" style="background:#121212;border-color:#2a2a2a">
      <div class="flex items-center gap8" onclick="openProfile('${u.id}')" style="cursor:pointer">
        <img src="${u.avatar||""}" style="width:40px;height:40px;border-radius:50%;object-fit:cover" onerror="this.src='https://i.pravatar.cc/40?u=${u.id}'"/>
        <div><b>@${esc(u.username)}</b> ${isOwner(u)?"👑":""} ${u.banned?'<span class="text-pink">BANNED</span>':""}<br>
        <span class="fs11 muted">${esc(u.email||"")} · ${fmt(u.followers)} followers · 🪙 ${fmt(u.coins)} ${u.autoViews?"· AUTO":""}</span></div>
      </div>
      <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">
        <button class="btn-sm btn-out" onclick="event.stopPropagation();openProfile('${u.id}')">Profile</button>
        <button class="btn-sm btn-out" onclick="event.stopPropagation();adminGift('${u.id}')">+Coins</button>
        <button class="btn-sm btn-out" onclick="event.stopPropagation();adminBoost('${u.id}')">Boost</button>
        <button class="btn-sm btn-out" onclick="event.stopPropagation();toggleUserAuto('${u.id}')">${u.autoViews?"Auto OFF":"Auto ON"}</button>
        <button class="btn-sm btn-follow" style="background:${u.banned?"#333":"#e11"}" onclick="event.stopPropagation();adminBan('${u.id}')">${u.banned?"Unban":"Ban"}</button>
      </div>
    </div>`;
}
function filterAdminUsers(){
  const q=(document.getElementById("admin-user-q")?.value||"").toLowerCase().trim();
  document.querySelectorAll(".admin-user-row").forEach(el=>{
    const hay=el.getAttribute("data-q")||"";
    el.style.display = !q || hay.includes(q) ? "" : "none";
  });
}
function approveReview(id){
  const reviews=L("banReviews",[]); const r=reviews.find(x=>x.id===id); if(!r)return;
  r.status="approved"; S("banReviews",reviews);
  const u=getU(r.userId); if(u){u.banned=false;u.banUntil=null;u.banReason=null;saveU(u);}
  toast("User unbanned"); showUsers();
}
function denyReview(id){
  const reviews=L("banReviews",[]); const r=reviews.find(x=>x.id===id); if(!r)return;
  r.status="denied"; S("banReviews",reviews); toast("Review denied"); showUsers();
}
function adminGift(id){
  openAdminInput("Gift coins","Amount of coins", "1000", (amt)=>{
    amt=parseInt(amt,10); if(!amt)return;
    const u=getU(id); u.coins=(u.coins||0)+amt; saveU(u); toast("Gifted "+amt+" coins to @"+u.username); showUsers();
  });
}
function adminBoost(id){
  openAdminInput("Boost user","Followers to add", "10000", (f)=>{
    openAdminInput("Boost likes","Likes to add", "5000", (l)=>{
      f=parseInt(f,10)||0; l=parseInt(l,10)||0;
      const u=getU(id); u.followers=(u.followers||0)+f; u.likes=(u.likes||0)+l;
      if(u.followers>=5000)u.verified=true; saveU(u); toast("Boosted @"+u.username); showUsers();
    });
  });
}
function toggleUserAuto(id){
  const u=getU(id); if(!u)return;
  u.autoViews=!u.autoViews; saveU(u);
  // enable autoGrow on all their videos
  const vids=L("videos",[]);
  vids.forEach(v=>{ if(v.userId===id){ v.autoGrow=!!u.autoViews; v.slowGrow=!u.autoViews; }});
  S("videos",vids);
  toast("@"+u.username+" auto views/comments "+(u.autoViews?"ON":"OFF"));
  showUsers();
}
function adminBan(id){
  const u=getU(id); if(!u)return;
  if(isOwner(u)) return toast("Cannot ban owner");
  if(u.banned){ u.banned=false; u.banUntil=null; u.banReason=null; saveU(u); toast("Unbanned"); showUsers(); return; }
  openAdminInput("Ban user","Type TEMP or PERM", "TEMP", (mode)=>{
    openAdminInput("Ban reason","Reason", "Spam", (reason)=>{
      u.banCount=(u.banCount||0)+1;
      u.banReason=reason||"Community guidelines";
      const perm = String(mode).toUpperCase().includes("PERM") || u.banCount>=4;
      u.banned=true; u.banUntil=perm?null:Date.now()+864e5*7;
      saveU(u); toast(perm?"Permanently banned":"Temp banned 7 days"); showUsers();
    });
  });
}
function openAdminInput(title, label, def, cb){
  let m=document.getElementById("admin-input-modal");
  if(!m){
    m=document.createElement("div"); m.id="admin-input-modal";
    m.style.cssText="position:fixed;inset:0;background:#000c;z-index:300;display:flex;align-items:flex-end;justify-content:center";
    document.getElementById("app").appendChild(m);
  }
  m.classList.remove("hidden"); m.style.display="flex";
  m.innerHTML=`<div style="background:#161616;width:100%;max-width:430px;border-radius:16px 16px 0 0;padding:18px;border-top:1px solid #333">
    <h3 style="margin-bottom:10px">${esc(title)}</h3>
    <p class="fs12 muted" style="margin-bottom:8px">${esc(label)}</p>
    <input id="adm-in" value="${esc(def)}" style="width:100%;background:#0a0a0a;border:1px solid #333;border-radius:10px;padding:12px;color:#fff;margin-bottom:12px;outline:none"/>
    <div style="display:flex;gap:8px">
      <button class="btn-ghost" style="flex:1" onclick="document.getElementById('admin-input-modal').style.display='none'">Cancel</button>
      <button class="btn-pink" style="flex:1" id="adm-ok">OK</button>
    </div>
  </div>`;
  document.getElementById("adm-ok").onclick=()=>{
    const v=document.getElementById("adm-in").value;
    m.style.display="none";
    cb(v);
  };
}
function giftCoinsUI(){showUsers();toast("Use +Coins on a user");}
function boostUI(){showUsers();toast("Use Boost on a user");}
function autoViewsUI(){showUsers();toast("Use Auto ON for any user");}

function openComments(vidId){
  cmtVidId=vidId; cmtImgData=null; replyToUser=null;
  // Ensure auto posts show ~50 distinct comments when opened
  ensureManyComments(vidId);
  document.getElementById("sheet-comments").classList.remove("hidden");
  const inp=document.getElementById("cmt-in");
  if(inp){ inp.value=""; inp.placeholder="Add comment..."; }
  renderComments();
  icons();
}
function ensureManyComments(vidId){
  const vids=L("videos",[]);
  const v=vids.find(x=>x.id===vidId);
  if(!v) return;
  const u=getU(v.userId);
  const shouldBoost = v.autoGrow || (u && (u.autoViews || isOwner(u)));
  if(!shouldBoost) return;
  const cm=L("comments",{});
  let list=cm[vidId]||[];
  if(list.length >= 50) return;
  const extra = seedFiftyComments(vidId);
  // merge without wiping real user comments
  const existingUsers = new Set(list.map(c=>c.user+c.text));
  extra.forEach(c=>{
    if(list.length >= 50) return;
    if(!existingUsers.has(c.user+c.text)){ list.push(c); existingUsers.add(c.user+c.text); }
  });
  while(list.length < 50){
    const i=list.length;
    const n=FAKE_NAMES[i%FAKE_NAMES.length]+"_"+i;
    list.push({user:n,text:FAKE_COMMENTS[i%FAKE_COMMENTS.length],at:Date.now()-i*30000,avatar:"https://i.pravatar.cc/80?u="+n});
  }
  cm[vidId]=list;
  S("comments",cm);
  v.comments=Math.max(v.comments||0, list.length);
  S("videos",vids);
}
function closeComments(){
  document.getElementById("sheet-comments").classList.add("hidden");
  cmtVidId=null; replyToUser=null;
}
function renderComments(){
  if(!cmtVidId) return;
  const list=L("comments",{})[cmtVidId]||[];
  const countEl=document.getElementById("cmt-count");
  if(countEl) countEl.textContent=list.length+" comments";
  const box=document.getElementById("cmt-list");
  if(!box) return;
  if(!list.length){
    box.innerHTML=`<p class="muted" style="text-align:center;padding:30px">No comments yet — say something</p>`;
    return;
  }
  // newest first
  const ordered=list.slice().sort((a,b)=>(b.at||0)-(a.at||0));
  box.innerHTML=ordered.map((c,idx)=>{
    const uname=(c.user||"user").replace(/\\/g,"\\\\").replace(/'/g,"\\'");
    return `<div class="cmt" data-idx="${idx}">
      <img src="${c.avatar||("https://i.pravatar.cc/80?u="+encodeURIComponent(c.user||"x"))}" onerror="this.src='https://i.pravatar.cc/80?u=x'"/>
      <div class="body">
        <b>@${esc(c.user||"user")}</b>
        ${c.replyTo?`<div class="fs11 muted">Replying to @${esc(c.replyTo)}</div>`:""}
        <p>${esc(c.text||"")}</p>
        ${c.voiceUrl?`<div class="voice-row" style="margin-top:6px;display:flex;align-items:center;gap:8px">
          <button type="button" onclick="playVoice(this)" data-src="${c.voiceUrl}" style="background:#FE2C55;border:none;border-radius:50%;width:32px;height:32px;color:#fff">▶</button>
          <span class="fs12 muted">Voice note</span>
          <audio preload="metadata" src="${c.voiceUrl}"></audio>
        </div>`:""}
        ${c.image?`<img class="att" src="${c.image}"/>`:""}
        <div class="meta">${timeAgo(c.at)} · <button type="button" class="cmt-reply-btn" data-user="${esc(c.user||"")}" style="background:none;border:none;color:#FE2C55;font-size:11px;font-weight:700;cursor:pointer;padding:0">Reply</button></div>
      </div>
    </div>`;
  }).join("");
  // bind reply buttons (fixes broken onclick)
  box.querySelectorAll(".cmt-reply-btn").forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      e.preventDefault(); e.stopPropagation();
      startReply(btn.getAttribute("data-user")||"");
    });
  });
}
let replyToUser=null;
function startReply(username){
  username = (username||"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'");
  replyToUser=username;
  const inp=document.getElementById("cmt-in");
  if(inp){
    inp.value = username ? ("@"+username+" ") : "";
    inp.placeholder = username ? ("Reply to @"+username) : "Add comment...";
    inp.focus();
  }
  toast(username ? ("Replying to @"+username) : "Comment");
}
function postComment(){
  if(!cmtVidId){ toast("Open comments first"); return; }
  if(!user){ toast("Login first"); return; }
  const text=val("cmt-in");
  if(!text && !cmtImgData) return toast("Write a comment or hold mic");
  const c=L("comments",{}); if(!c[cmtVidId]) c[cmtVidId]=[];
  c[cmtVidId].push({
    user:user.username,
    avatar:user.avatar,
    text:text||"",
    image:cmtImgData||null,
    at:Date.now(),
    replyTo: replyToUser || null
  });
  S("comments",c);
  const vids=L("videos",[]);
  const v=vids.find(x=>x.id===cmtVidId);
  if(v){ v.comments=(v.comments||0)+1; S("videos",vids); }
  const inp=document.getElementById("cmt-in");
  if(inp){ inp.value=""; inp.placeholder="Add comment..."; }
  cmtImgData=null; replyToUser=null;
  renderComments();
  toast("Comment posted");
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
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    return toast("Microphone not available — use HTTPS / allow app permissions");
  }
  try{
    recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  }catch(e){
    return showPermissionHelp("microphone");
  }
  recChunks=[];
  let mime="";
  if(window.MediaRecorder){
    if(MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) mime="audio/webm;codecs=opus";
    else if(MediaRecorder.isTypeSupported("audio/webm")) mime="audio/webm";
    else if(MediaRecorder.isTypeSupported("audio/mp4")) mime="audio/mp4";
    else if(MediaRecorder.isTypeSupported("audio/ogg")) mime="audio/ogg";
  } else {
    return toast("Voice notes need a modern browser / WebView");
  }
  try{
    mediaRec = mime ? new MediaRecorder(recStream,{mimeType:mime}) : new MediaRecorder(recStream);
  }catch(e){
    try{ mediaRec = new MediaRecorder(recStream); }catch(e2){ return toast("Cannot record on this device"); }
  }
  mediaRec.ondataavailable = e=>{ if(e.data && e.data.size>0) recChunks.push(e.data); };
  mediaRec.onstop = ()=>{
    try{ if(recStream){ recStream.getTracks().forEach(tr=>tr.stop()); } }catch(e){}
    recStream=null;
    const bar=document.getElementById(recTarget==="dm"?"dm-rec-bar":"cmt-rec-bar");
    if(bar) bar.classList.add("hidden");
    document.querySelectorAll(".rec-btn").forEach(b=>b.style.color="#fff");
    if(!recChunks.length){ toast("Empty recording — hold longer"); return; }
    const blob=new Blob(recChunks,{type:(mediaRec && mediaRec.mimeType)||"audio/webm"});
    const reader=new FileReader();
    reader.onload=()=> finishVoiceNote(reader.result);
    reader.readAsDataURL(blob);
    mediaRec=null;
  };
  try{ mediaRec.start(100); }catch(e){ try{ mediaRec.start(); }catch(e2){ return toast("Record failed"); } }
  const bar=document.getElementById(target==="dm"?"dm-rec-bar":"cmt-rec-bar");
  if(bar) bar.classList.remove("hidden");
  document.querySelectorAll(".rec-btn").forEach(b=>b.style.color="#FE2C55");
  toast("Recording… release to send");
}
function stopVoiceRec(){
  if(mediaRec && mediaRec.state==="recording"){
    try{ mediaRec.requestData(); }catch(e){}
    try{ mediaRec.stop(); }catch(e){}
  } else if(mediaRec && mediaRec.state!=="inactive"){
    try{ mediaRec.stop(); }catch(e){}
  }
}
function showPermissionHelp(kind){
  let box=document.getElementById("perm-help");
  if(!box){
    box=document.createElement("div"); box.id="perm-help";
    box.style.cssText="position:fixed;inset:0;background:#000e;z-index:400;display:flex;align-items:center;justify-content:center;padding:20px";
    document.getElementById("app").appendChild(box);
  }
  box.style.display="flex";
  const k=(kind||"camera & microphone").toLowerCase();
  box.innerHTML=`<div style="background:#161616;border-radius:16px;padding:22px;max-width:340px;width:100%;border:1px solid #FE2C55;text-align:center">
    <div style="font-size:40px;margin-bottom:10px">🔐</div>
    <h3 style="margin-bottom:8px">Allow access</h3>
    <p class="fs12" style="color:#ccc;line-height:1.45;margin-bottom:14px">Tap a button below. Your phone will ask for permission — choose <b>Allow</b>.</p>
    <button class="btn-pink" style="margin-bottom:8px" onclick="inAppAllow('mic')">Allow Microphone</button>
    <button class="btn-pink" style="margin-bottom:8px" onclick="inAppAllow('camera')">Allow Camera</button>
    <button class="btn-pink" style="margin-bottom:8px" onclick="inAppAllow('both')">Allow Camera + Mic (Live)</button>
    <button class="btn-ghost" style="margin-top:4px" onclick="document.getElementById('perm-help').style.display='none'">Close</button>
  </div>`;
}
async function inAppAllow(type){
  try{
    const constraints = type==="mic" ? {audio:true,video:false}
      : type==="camera" ? {audio:false,video:true}
      : {audio:true,video:true};
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    stream.getTracks().forEach(tr=>tr.stop());
    document.getElementById("perm-help").style.display="none";
    toast("Permission allowed ✓");
    if(type==="both" || type==="camera"){
      try{ requestLiveMedia(); }catch(e){}
    }
  }catch(e){
    toast("Permission denied — enable in phone Settings → Apps → Satron → Permissions");
  }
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


function addFriend(id){
  if(id===user.id)return;
  const fr=L("friends",{}); if(!fr[user.id])fr[user.id]=[];
  if(fr[user.id].includes(id)) return toast("Already friends");
  fr[user.id].push(id); S("friends",fr);
  followUser(id);
  toast("Friend added");
}
function profileMore(id){
  const u=getU(id); if(!u)return;
  let m=document.getElementById("prof-more");
  if(!m){ m=document.createElement("div"); m.id="prof-more";
    m.style.cssText="position:fixed;inset:0;background:#000c;z-index:260;display:flex;align-items:flex-end;justify-content:center";
    document.getElementById("app").appendChild(m); }
  m.style.display="flex";
  m.innerHTML=`<div style="background:#161616;width:100%;max-width:430px;border-radius:16px 16px 0 0;padding:12px 0">
    <div class="set-item" onclick="openDM('${id}');document.getElementById('prof-more').style.display='none'"><i data-lucide="message-circle"></i><span>Message</span></div>
    <div class="set-item" onclick="addFriend('${id}');document.getElementById('prof-more').style.display='none'"><i data-lucide="user-plus"></i><span>Add to contacts / friends</span></div>
    <div class="set-item" onclick="reportUserId('${id}');document.getElementById('prof-more').style.display='none'"><i data-lucide="flag"></i><span>Report</span></div>
    <div class="set-item" onclick="blockUser('${id}');document.getElementById('prof-more').style.display='none'"><i data-lucide="ban"></i><span>Block</span></div>
    <div class="set-item" style="color:#FE2C55" onclick="document.getElementById('prof-more').style.display='none'"><span>Cancel</span></div>
  </div>`;
  icons();
}
function reportUserId(id){
  const t=getU(id); if(!t)return;
  openAdminInput("Report @"+t.username, "Reason", "spam", (reason)=>{
    const reps=L("reports",[]);
    reps.unshift({id:"r"+Date.now(), from:user.id, fromName:user.username, targetId:t.id, targetName:t.username, reason:reason||"spam", at:Date.now(), status:"open"});
    S("reports",reps);
    const count=reps.filter(r=>r.targetId===t.id&&r.status!=="dismissed").length;
    if(count>=3 && !t.banned){
      t.banCount=(t.banCount||0)+1; t.banReason=reason||"Multiple reports";
      if(t.banCount>=4){ t.banned=true; t.banUntil=null; }
      else { t.banned=true; t.banUntil=Date.now()+864e5*3; }
      saveU(t); toast("Report AI action taken");
    } else toast("Report submitted");
  });
}
function blockUser(id){
  const bl=L("blocks",{}); if(!bl[user.id])bl[user.id]=[];
  if(!bl[user.id].includes(id)) bl[user.id].push(id);
  S("blocks",bl); toast("User blocked");
}
function forwardDM(){
  toast("Select a chat to forward — open Inbox");
}

/* NFT detail + transfer */
function openNFTDetail(nftId){
  const n=NFTS.find(x=>x.id===nftId); if(!n)return;
  const owned=(user.nfts||[]).includes(nftId);
  openPage("page-set-detail");
  document.getElementById("set-detail-title").textContent=n.name;
  document.getElementById("set-detail-body").innerHTML=`
    <div class="set-section" style="text-align:center">
      <div class="art live-nft" style="height:180px;font-size:80px;border-radius:16px;background:radial-gradient(circle,#3a2050,#0a0a12);display:flex;align-items:center;justify-content:center;margin-bottom:12px;position:relative;overflow:hidden">${n.ico}</div>
      <h3>${esc(n.name)}</h3>
      <p class="muted fs12">${esc(n.desc)} · ${esc(n.type)}</p>
      <p class="text-gold fw7" style="margin:10px 0;font-size:18px">🪙 ${fmt(n.price)}</p>
      ${owned?`
        <p class="fs12" style="color:#20D5EC;margin-bottom:10px">You own this NFT</p>
        <input id="nft-transfer-user" placeholder="Transfer to @username" style="width:100%;background:#0a0a0a;border:1px solid #333;border-radius:10px;padding:12px;color:#fff;margin-bottom:8px"/>
        <button class="btn-pink" onclick="transferNFT('${nftId}')">Transfer NFT</button>
      `:`<button class="btn-pink" onclick="buyNFT('${nftId}')">Buy NFT</button>`}
    </div>`;
  icons();
}
function transferNFT(nftId){
  const uname=(document.getElementById("nft-transfer-user")?.value||"").replace("@","").trim().toLowerCase();
  if(!uname) return toast("Enter username");
  const target=getUsers().find(u=>u.username.toLowerCase()===uname);
  if(!target) return toast("User not found");
  if(!(user.nfts||[]).includes(nftId)) return toast("You don't own this NFT");
  user.nfts=user.nfts.filter(x=>x!==nftId); saveU(user);
  if(!target.nfts) target.nfts=[]; target.nfts.push(nftId); saveU(target);
  toast("NFT transferred to @"+target.username);
  showNFT();
}

/* ===== My videos (delete) ===== */
function manageMyVideos(){
  openPage("page-set-detail");
  document.getElementById("set-detail-title").textContent="My videos";
  const vids=L("videos",[]).filter(v=>v.userId===user.id);
  document.getElementById("set-detail-body").innerHTML=`
    <div class="set-section">
      <p class="fs12 muted" style="margin-bottom:10px">Delete posts from your account</p>
      ${vids.length?vids.map(v=>`
        <div class="report-item" style="display:flex;gap:10px;align-items:center">
          <div style="width:48px;height:48px;border-radius:8px;background:#1a1a1a;overflow:hidden;flex-shrink:0">
            ${v.image?`<img src="${v.image}" style="width:100%;height:100%;object-fit:cover"/>`:v.url?`<video src="${v.url}" style="width:100%;height:100%;object-fit:cover"></video>`:`<div style="display:flex;align-items:center;justify-content:center;height:100%">▶</div>`}
          </div>
          <div style="flex:1;min-width:0"><div class="fs12" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(v.caption||"Post")}</div>
          <div class="fs11 muted">${fmt(v.views)} views</div></div>
          <button class="btn-sm btn-follow" style="background:#e11" onclick="deleteMyVideo('${v.id}')">Delete</button>
        </div>`).join(""):`<p class="muted" style="text-align:center;padding:30px">No videos yet</p>`}
    </div>`;
  icons();
}
function deleteMyVideo(id){
  S("videos", L("videos",[]).filter(v=>v.id!==id));
  toast("Video deleted");
  manageMyVideos();
}

let selectedMusic=null;
async function searchMusic(){
  openPage("page-set-detail");
  document.getElementById("set-detail-title").textContent="Add music";
  document.getElementById("set-detail-body").innerHTML=`
    <div class="set-section">
      <input id="music-q" placeholder="Search songs..." style="width:100%;background:#0a0a0a;border:1px solid #333;border-radius:10px;padding:12px;color:#fff;margin-bottom:10px"/>
      <button class="btn-pink" onclick="doMusicSearch()">Search</button>
      <div id="music-results" style="margin-top:14px"></div>
    </div>`;
  icons();
}
async function doMusicSearch(){
  const q=val("music-q"); if(!q) return toast("Type a song name");
  const box=document.getElementById("music-results");
  box.innerHTML=`<p class="muted fs12">Searching…</p>`;
  try{
    const r=await fetch("https://itunes.apple.com/search?term="+encodeURIComponent(q)+"&media=music&limit=20");
    const data=await r.json();
    const results=data.results||[];
    if(!results.length){ box.innerHTML=`<p class="muted">No songs found</p>`; return; }
    window._musicResults=results;
    box.innerHTML=results.map((s,i)=>`
      <div class="report-item" style="display:flex;gap:10px;align-items:center">
        <img src="${s.artworkUrl60||""}" style="width:48px;height:48px;border-radius:8px"/>
        <div style="flex:1;min-width:0"><div class="fs12 fw7">${esc(s.trackName||"")}</div>
        <div class="fs11 muted">${esc(s.artistName||"")}</div></div>
        <button class="btn-sm btn-out" onclick="previewMusicIdx(${i})">Play</button>
        <button class="btn-sm btn-follow" onclick="pickMusicIdx(${i})">Use</button>
      </div>`).join("");
  }catch(e){
    box.innerHTML=`<p class="muted">Search failed — check internet</p>`;
  }
}
let musicPreviewAudio=null;
function previewMusicIdx(i){
  const s=(window._musicResults||[])[i];
  if(!s||!s.previewUrl) return toast("No preview for this track");
  try{
    if(musicPreviewAudio){ musicPreviewAudio.pause(); musicPreviewAudio=null; }
    musicPreviewAudio=new Audio(s.previewUrl);
    musicPreviewAudio.play().then(()=>toast("Playing preview…")).catch(()=>toast("Tap again to play"));
  }catch(e){ toast("Cannot play preview"); }
}
function pickMusicIdx(i){
  const s=(window._musicResults||[])[i];
  if(!s)return;
  if(musicPreviewAudio){ try{musicPreviewAudio.pause();}catch(e){} musicPreviewAudio=null; }
  selectedMusic={name:s.trackName, artist:s.artistName, preview:s.previewUrl};
  toast("Music selected: "+s.trackName);
  showCreate();
}


/* ===== Dark / Light mode ===== */
function applyTheme(){
  const mode = localStorage.getItem("sl_theme") || "dark";
  document.documentElement.setAttribute("data-theme", mode);
  document.body && document.body.setAttribute("data-theme", mode);
  const app=document.getElementById("app");
  if(app) app.setAttribute("data-theme", mode);
}
function toggleTheme(){
  const cur = localStorage.getItem("sl_theme") || "dark";
  const next = cur==="dark" ? "light" : "dark";
  localStorage.setItem("sl_theme", next);
  applyTheme();
  toast(next==="light" ? "Light mode" : "Dark mode");
  try{ showSettings(); }catch(e){}
}
function isLight(){ return (localStorage.getItem("sl_theme")||"dark")==="light"; }

document.addEventListener("DOMContentLoaded",()=>{
  applyTheme();
  // Queen_Bella auto-post every 30 minutes
  setInterval(()=>{ try{ queenAutoPost(); }catch(e){} }, 30*60*1000);
  // first queen post after 5s if none
  setTimeout(()=>{ try{
    const vids=L("videos",[]);
    if(!vids.some(v=>v.username==="Queen_Bella")) queenAutoPost();
  }catch(e){} }, 5000);
  // one-time: clear old seeded owner videos so admin starts empty
  if(!localStorage.getItem("sl_v2_cleared")){
    try{
      const vids=JSON.parse(localStorage.getItem("sl_videos")||"[]");
      const users=JSON.parse(localStorage.getItem("sl_users")||"[]");
      const ownerIds=users.filter(u=>u.role==="owner").map(u=>u.id);
      const cleaned=vids.filter(v=>!ownerIds.includes(v.userId) || v.url || v.image);
      // remove empty owner placeholder videos
      const cleaned2=vids.filter(v=>!(!v.url && !v.image && ownerIds.includes(v.userId)));
      localStorage.setItem("sl_videos", JSON.stringify(cleaned2));
    }catch(e){}
    localStorage.setItem("sl_v2_cleared","1");
  }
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
