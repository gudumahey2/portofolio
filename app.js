// GUDU MC - Main JS
let armors=[
 {name:"GUDU EMPEROR",price:"₹1,199",img:"assets/armor-emperor.png",color:"#facc15",power:"💪 100 DEF • 🔥 Fire Proof"},
 {name:"DRAGON ARMOR",price:"₹899",img:"assets/armor-dragon.png",color:"#a855f7",power:"🐉 90 DEF • Fly Boost"},
 {name:"SHADOW ARMOR",price:"₹699",img:"assets/armor-shadow.png",color:"#111",power:"👻 Invisible • 80 DEF"},
 {name:"GOLDEN GUDU",price:"₹499",img:"assets/armor-gold.png",color:"#f59e0b",power:"✨ 70 DEF • Coins x2"},
 {name:"ICE ARMOR",price:"₹599",img:"assets/armor-ice.png",color:"#38bdf8",power:"❄️ 75 DEF • Slow Enemy"},
 {name:"LAVA ARMOR",price:"₹799",img:"assets/armor-lava.png",color:"#ef4444",power:"🌋 85 DEF • Lava Walk"},
 {name:"GALAXY ARMOR",price:"₹999",img:"assets/armor-galaxy.png",color:"#7c3aed",power:"🌌 95 DEF • Teleport"},
 {name:"NOOB ARMOR",price:"FREE",img:"assets/armor-noob.png",color:"#22c55e",power:"🌱 20 DEF • Starter"},
];
let recent=[
 {name:"Aarav_OP",item:"EMPEROR PACK",price:"₹1,199",skin:"Aarav"},
 {name:"Gudu_YT",item:"DRAGON ARMOR",price:"₹899",skin:"Gudu"},
 {name:"Kabir_123",item:"CRATE KEY x5",price:"₹149",skin:"Kabir"},
];
function toast(m){let t=document.getElementById("toast");if(!t)return; t.innerText=m; t.style.display="block"; setTimeout(()=>t.style.display="none",3000);}
function copyIP(){let ip=document.getElementById("serverIP").value; navigator.clipboard.writeText(ip).then(()=>toast("✅ IP Copy! "+ip)).catch(()=>toast("✅ IP: "+ip));}
function goMode(m){copyIP(); toast("🎮 "+m+" select! Minecraft me join karo!");}
function renderArmors(){
 let g=document.getElementById("armorGrid"); if(!g) return;
 g.innerHTML=armors.map((a,i)=>`<div class="armor" onclick="buyArmor('${a.name}','${a.price}')"><img src="${a.img}" onerror="this.src='https://picsum.photos/300/200?random=${10+i}'"><b style="color:${a.color}">${a.name}</b><small>${a.power}</small><br><span>${a.price} • BUY</span></div>`).join("");
}
function buyArmor(n,p){ toast("🛒 "+n+" — "+p+" — Store me jao!"); location.href="store/"; }
function redeem(){
 let u=document.getElementById("mcUser").value.trim(); let c=document.getElementById("vCode").value.trim().toUpperCase(); let m=document.getElementById("vMsg"); m.style.display="block";
 if(!u||!c){m.innerHTML="⚠️ Username + Code bharo!"; return;}
 if(["GUDU100","GUDU50","WELCOME"].includes(c)){m.innerHTML=`✅ <b>${u}</b> ko mila: <b>${c==="GUDU100"?"10,000 Coins + 2 Keys":c==="GUDU50"?"5,000 Coins":"VIP 7 Din"}</b> • Game me /claim likho!`; m.style.background="#fff"; m.style.color="#111"; m.style.padding="10px"; m.style.borderRadius="8px"; toast("🎉 Voucher Redeem!");}
 else {m.innerHTML="❌ Galat Code! Try: <b>GUDU100</b>"; m.style.background="#fff"; m.style.color="#111"; m.style.padding="10px"; m.style.borderRadius="8px";}
}
function renderRecent(){let r=document.getElementById("recent"); if(!r)return; r.innerHTML=recent.map(x=>`<div style="display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:2px dashed #eee"><img src="https://mc-heads.net/avatar/${x.skin}/100" style="width:44px;height:44px;border:2px solid #000;border-radius:8px"><div><b style="font-size:13px">${x.name}</b><br><small style="color:#666">${x.item}</small></div><span style="margin-left:auto;font-weight:900;color:#22c55e">${x.price}</span></div>`).join("");}
renderArmors(); renderRecent();
setInterval(()=>{let el=document.getElementById("online"); if(el){let c=parseInt(el.innerText); c+=Math.floor(Math.random()*5)-2; el.innerText=c;}},3000);
