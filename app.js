"use strict";
/* TrailBlaze Adventures — guided adventure travel across Bangladesh */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const taka=n=>"৳"+Number(Math.round(n)).toLocaleString("en-IN");
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3600)}
function modal(html){let m=$(".modal-bg");if(!m){m=document.createElement("div");m.className="modal-bg";document.body.appendChild(m)}m.innerHTML=`<div class="modal">${html}</div>`;m.classList.add("open");m.onclick=e=>{if(e.target===m)m.classList.remove("open")};return m}
function closeModal(){const m=$(".modal-bg");if(m)m.classList.remove("open")}
const todayISO=(add=0)=>{const d=new Date();d.setDate(d.getDate()+add);return d.toISOString().slice(0,10)};
const fmtDate=iso=>new Date(iso+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const daysUntil=iso=>Math.round((new Date(iso+"T00:00:00")-new Date(todayISO()+"T00:00:00"))/86400000);
const stars=n=>"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n));

const ACTIVITIES=["Trekking","Kayaking","Rafting","Caving","Cycling","Paragliding","Rock Climbing","Jungle Safari","Waterfall Chase","Island Camping"];
const REGIONS=["Bandarban","Sajek & Rangamati","Sylhet","Cox's Bazar & Saint Martin","Sundarbans","Sreemangal"];

const ADVENTURES=[
{id:"keokradong",name:"Keokradong Summit Trek",activity:"Trekking",region:"Bandarban",days:3,price:14500,diff:"Challenging",rating:4.9,reviews:1240,group:12,minAge:14,img:"images/hero-trekking.jpg",featured:true,
 highlights:["Sunrise above a sea of clouds","Boga Lake swim","Bawm village homestay"],meeting:"Bandarban town bus stand, TrailBlaze desk (6:30am pickup)",fitness:"You should be comfortable hiking 12–15 km a day on steep, uneven trails with a daypack.",
 desc:"Bangladesh's most loved summit, done properly: jeep to Ruma, boat up the Sangu, then two days of ridge trails through Bawm and Marma villages to the 986 m top of Keokradong.",
 itin:[["Day 1 — Bandarban to Boga Lake","6:30am meet in Bandarban town; 3-hour jeep to Ruma, boat ride on the Sangu river, then a 4-hour climb (9 km) to Boga Lake. Swim, dinner and homestay by the lake."],
 ["Day 2 — Summit day","5:00am headtorch start for the final 3-hour ridge climb to Keokradong (986 m). Sunrise, summit photos, slow descent with village tea stops. Night in Darjeeling Para."],
 ["Day 3 — Down to Ruma","Gentle 3-hour descent to Ruma, lunch by the river, jeep back to Bandarban by 5pm."]],
 bring:["Broken-in trekking boots","Daypack 25–30L","Rain jacket","Headtorch","2L water bottle","Warm layer for summit dawn"]},
{id:"nafakhum",name:"Nafakhum & Amiakhum Waterfall Expedition",activity:"Waterfall Chase",region:"Bandarban",days:4,price:18900,diff:"Expert",rating:4.9,reviews:860,group:10,minAge:16,img:"images/waterfall.jpg",featured:true,
 highlights:["Nafakhum, the Niagara of Bengal","Amiakhum's emerald pools","Remakri river boat journey"],meeting:"Bandarban town, TrailBlaze field office (6:00am)",fitness:"Strong fitness required: 15–18 km trekking days, river crossings and slippery rock. Previous multi-day trekking experience recommended.",
 desc:"Deep into Thanchi's wild borderlands: roaring Nafakhum, the hidden tiers of Amiakhum and nights in riverside villages where the Remakri runs green and cold.",
 itin:[["Day 1 — Thanchi to Remakri","Jeep to Thanchi, then 3 hours by boat through the Tindu gorge to Remakri village. Evening swim and homestay."],
 ["Day 2 — Nafakhum","6-hour return trek (13 km) along the Remakri to Nafakhum falls. Swim below the cascade, picnic lunch, back by dusk."],
 ["Day 3 — Amiakhum","Full-day trek (16 km) to Amiakhum and Velakhum pools, with rope-assisted rock sections. Camp dinner under the stars."],
 ["Day 4 — Return","Boat back to Thanchi, jeep to Bandarban, arrival around 6pm."]],
 bring:["Trekking boots with grip","Dry bag for electronics","Swimwear","Headtorch","Personal medication","Trekking poles (rentable)"]},
{id:"sangu-kayak",name:"Sangu River Kayak Journey",activity:"Kayaking",region:"Bandarban",days:2,price:9800,diff:"Moderate",rating:4.8,reviews:640,group:10,minAge:12,img:"images/kayak-river.jpg",featured:true,
 highlights:["Paddle 28 km of emerald river","Riverside campfire night","Village lunch in Ruma"],meeting:"Ruma ghat, Bandarban (8:00am)",fitness:"Basic swimming confidence required. No kayaking experience needed — full instruction and tandem kayaks provided.",
 desc:"Two days paddling the Sangu between forested hills, stopping at sandbars and villages, camping on a quiet bend with a campfire dinner.",
 itin:[["Day 1 — Ruma to camp","8:00am safety briefing and skills session, then paddle 15 km with swim and lunch stops. Camp on a sandbar, campfire dinner."],
 ["Day 2 — Down to Bandarban","Sunrise paddle, 13 km to Bandarban town with a village tea stop. Arrive by 3pm, gear return and farewell lunch."]],
 bring:["Swimwear and quick-dry clothes","Sun hat and sunscreen","Dry bag","Sandals with straps","Small daypack"]},
{id:"sajek-clouds",name:"Sajek Valley Cloud Trek & Cycling",activity:"Cycling",region:"Sajek & Rangamati",days:3,price:11200,diff:"Moderate",rating:4.7,reviews:980,group:14,minAge:12,img:"images/mountain-ridge.jpg",
 highlights:["Sea of clouds at dawn","Konglak hill sunset","Lusai village visit"],meeting:"Dighinala, Khagrachari (9:00am jeep convoy)",fitness:"Moderate: cycling is mostly gentle with support jeep; Konglak climb is 40 minutes uphill.",
 desc:"Ride and trek the roof of Rangamati — Sajek's famous cloud sea, Konglak summit at sunset and nights in a hilltop cottage above the mist.",
 itin:[["Day 1 — Up to Sajek","Jeep convoy from Dighinala to Sajek (1,800 ft). Afternoon cycle along the ridge road, sunset at the helipad viewpoint."],
 ["Day 2 — Konglak & villages","Dawn cloud sea, trek up Konglak hill (40 min), visit Lusai and Tripura villages, evening barbecue."],
 ["Day 3 — Descent","Sunrise, breakfast, jeep down to Dighinala by 1pm."]],
 bring:["Comfortable cycling clothes","Light jacket (cool dawns)","Camera","Walking shoes"]},
{id:"kaptai-raft",name:"Kaptai Lake & Karnaphuli Rafting",activity:"Rafting",region:"Sajek & Rangamati",days:2,price:8900,diff:"Moderate",rating:4.6,reviews:520,group:16,minAge:12,img:"images/river-boat.jpg",
 highlights:["Grade II–III rapids","Kaptai Lake island camp","Hanging bridge at sunset"],meeting:"Rangamati town jetty (8:30am)",fitness:"Swimming confidence required. All rafting gear and a certified river guide in every raft.",
 desc:"White-water fun on the Karnaphuli below Kaptai dam, then a lazy lake crossing to an island camp under the stars.",
 itin:[["Day 1 — Rapids day","Safety talk, then 12 km of rafting with swim stops. Boat transfer to island camp, sunset at the hanging bridge viewpoint."],
 ["Day 2 — Lake morning","Kayak and swim around the island, brunch, return boat to Rangamati by 2pm."]],
 bring:["Swimwear","Quick-dry clothes","Sun protection","Dry bag","Sandals"]},
{id:"sylhet-cave",name:"Ratargul & Cave Explorer",activity:"Caving",region:"Sylhet",days:2,price:7600,diff:"Moderate",rating:4.7,reviews:730,group:12,minAge:13,img:"images/forest-tunnel.jpg",
 highlights:["Ratargul swamp forest by boat","Guided cave descent with helmets","Jaflong river stones"],meeting:"Sylhet city, TrailBlaze pickup point (7:30am)",fitness:"Comfortable in enclosed spaces and on wet rock. Helmets, lamps and gloves provided; no technical climbing.",
 desc:"Paddle the flooded forest of Ratargul at dawn, then descend into a limestone cave system with our caving guides, finishing at Jaflong's crystal river.",
 itin:[["Day 1 — Ratargul dawn","Early boat through Ratargul swamp forest, birdwatching and village breakfast. Afternoon cave briefing and first descent."],
 ["Day 2 — Deep cave & Jaflong","Morning caving route (2.5 hours underground), then Jaflong river swim and stone-collecting banks. Back in Sylhet by 6pm."]],
 bring:["Clothes that can get muddy","Closed shoes with grip","Small backpack","Water bottle"]},
{id:"sreemangal-cycle",name:"Sreemangal Tea Country Cycling",activity:"Cycling",region:"Sreemangal",days:2,price:6800,diff:"Easy",rating:4.8,reviews:890,group:14,minAge:10,img:"images/cycling.jpg",featured:true,
 highlights:["Rolling tea garden roads","Lawachara rainforest walk","Seven-layer tea tasting"],meeting:"Sreemangal railway station (8:00am)",fitness:"Easy to moderate: 25–30 km a day on mostly flat garden roads, support vehicle follows.",
 desc:"Cycle emerald tea estates, walk the Lawachara rainforest with a naturalist, and taste the famous seven-layer tea where it was invented.",
 itin:[["Day 1 — Gardens & forest","Cycle 28 km through tea estates, guided Lawachara rainforest walk (gibbons, hornbills), night in an eco-cottage."],
 ["Day 2 — Lakes & tea","Morning ride to Madhabpur Lake, seven-layer tea tasting, Manipuri weaving village. Finish at Sreemangal station by 4pm."]],
 bring:["Cycling-friendly clothes","Sun hat","Camera","Light rain jacket"]},
{id:"sundarbans",name:"Sundarbans Jungle Safari",activity:"Jungle Safari",region:"Sundarbans",days:3,price:16800,diff:"Easy",rating:4.9,reviews:1510,group:18,minAge:8,img:"images/jungle.jpg",featured:true,
 highlights:["Tiger territory with forest guards","Kotka & Kochikhali watchtowers","Dolphins on the Pashur river"],meeting:"Khulna BIWTA ghat (7:00am boarding)",fitness:"Easy: boat-based with short forest walks on boardwalks and trails. Suitable for families.",
 desc:"Three days by launch through the world's largest mangrove forest — deer-filled meadows, crocodile creeks, ancient watchtowers and a real chance of tiger tracks at dawn.",
 itin:[["Day 1 — Into the mangroves","Board in Khulna, cruise the Pashur river, forest permit check, sunset anchorage near Kotka. Naturalist talk on deck."],
 ["Day 2 — Kotka & Kochikhali","Dawn watchtower session, forest walk with armed forest guards, canal safari by country boat, beach walk at Kochikhali."],
 ["Day 3 — Return to Khulna","Sunrise birdwatching, cruise back with dolphin spotting, arrive Khulna by 4pm."]],
 bring:["Binoculars (rentable)","Neutral-coloured clothes","Insect repellent","Sun hat","Camera with zoom"]},
{id:"saint-martin-camp",name:"Saint Martin Island Camping & Snorkel",activity:"Island Camping",region:"Cox's Bazar & Saint Martin",days:3,price:12400,diff:"Easy",rating:4.8,reviews:1320,group:16,minAge:10,img:"images/island-beach.jpg",featured:true,
 highlights:["Beach camp under the Milky Way","Snorkel coral gardens at Chera Dwip","Cycle the island's coconut roads"],meeting:"Teknaf ferry ghat (8:30am)",fitness:"Easy. Snorkelling is guided in calm, shallow water; non-swimmers can float with a vest and guide.",
 desc:"Bangladesh's only coral island the slow way: ferry in, pitch camp on the quiet west beach, snorkel Chera Dwip and grill the day's catch under the stars.",
 itin:[["Day 1 — Ferry & camp","Catamaran from Teknaf, set up beach camp, sunset swim and seafood barbecue."],
 ["Day 2 — Chera Dwip snorkel","Boat to Chera Dwip, guided snorkelling over coral gardens, island cycle ride, campfire night."],
 ["Day 3 — Slow morning","Sunrise swim, coconut breakfast, ferry back to Teknaf by 4pm."]],
 bring:["Swimwear","Reef-safe sunscreen","Sandals","Light clothes","Torch"]},
{id:"coxs-paraglide",name:"Cox's Bazar Paragliding & Himchari Trek",activity:"Paragliding",region:"Cox's Bazar & Saint Martin",days:1,price:9500,diff:"Moderate",rating:4.7,reviews:460,group:8,minAge:16,img:"images/cliff-view.jpg",
 highlights:["Tandem flight over the Bay of Bengal","Himchari hill trek","Beach landing"],meeting:"Himchari, Cox's Bazar (9:00am, weather permitting)",fitness:"Weight limit 40–95 kg for tandem flights. No experience needed; flights are weather-dependent and rescheduled free if cancelled.",
 desc:"Soar tandem with a certified pilot where the Himchari hills meet the world's longest sea beach, then trek the forest trail down to the shore.",
 itin:[["Full day — Fly & trek","9:00am briefing at Himchari launch, tandem flight of 12–18 minutes over the coast, beach landing. Afternoon guided trek through Himchari National Park to the waterfall, finish by 5pm."]],
 bring:["Closed shoes","Sunglasses with strap","Light jacket","Camera (pilot can film your flight)"]},
{id:"bandarban-climb",name:"Bandarban Rock Climbing Weekend",activity:"Rock Climbing",region:"Bandarban",days:2,price:10400,diff:"Challenging",rating:4.6,reviews:340,group:8,minAge:15,img:"images/rock-climb.jpg",
 highlights:["Top-rope routes grades 5a–6b","Certified climbing instructors","Riverside basecamp"],meeting:"Bandarban town, TrailBlaze field office (7:30am)",fitness:"Good general fitness and a head for heights. All technical gear included; beginners welcome on easier routes.",
 desc:"Two days on Bandarban's sandstone crags with certified instructors — learn knots, belaying and movement, then push your grade on shaded routes above the Sangu.",
 itin:[["Day 1 — Skills & first routes","Gear fitting, safety systems, top-rope climbing on beginner-friendly lines. Riverside camp and dinner."],
 ["Day 2 — Project day","Technique coaching, harder routes for those keen, abseil practice. Back in Bandarban by 5pm."]],
 bring:["Flexible sports clothes","Closed shoes for approach walks","Water bottle","Sun protection"]},
{id:"sylhet-waterfall",name:"Sylhet Waterfall Chase: Bichanakandi to Pangthumai",activity:"Waterfall Chase",region:"Sylhet",days:1,price:4200,diff:"Easy",rating:4.6,reviews:670,group:16,minAge:8,img:"images/river-lake.jpg",
 highlights:["Three waterfalls in one day","Boat ride on the Piyain river","Swim in natural pools"],meeting:"Sylhet city pickup (7:00am)",fitness:"Easy: short walks and boat rides. Bring swimwear — you will get wet.",
 desc:"A splash-filled day chasing Sylhet's border waterfalls — Bichanakandi's stone river, Pangthumai's curtain falls and a village lunch in between.",
 itin:[["Full day — Three falls","7:00am depart Sylhet, boat to Bichanakandi, swim and explore, village lunch, then Pangthumai waterfall. Return by 7pm."]],
 bring:["Swimwear","Sandals with straps","Dry change of clothes","Waterproof phone pouch"]},
{id:"rangamati-kayak",name:"Rangamati Lake Kayak & Tribal Village Stay",activity:"Kayaking",region:"Sajek & Rangamati",days:2,price:8200,diff:"Easy",rating:4.7,reviews:540,group:12,minAge:10,img:"images/camping-night.jpg",
 highlights:["Sunset paddle on Kaptai Lake","Chakma village homestay","Shuvolong waterfall"],meeting:"Rangamati town jetty (9:00am)",fitness:"Easy paddling on calm lake water. Tandem kayaks and full instruction provided.",
 desc:"Glide across Kaptai Lake's island maze, sleep in a Chakma village homestay and swim beneath Shuvolong waterfall.",
 itin:[["Day 1 — Lake crossing","Paddle 10 km between green islands to a Chakma village, traditional dinner and cultural evening."],
 ["Day 2 — Shuvolong & return","Morning paddle to Shuvolong waterfall, swim, return to Rangamati by 3pm."]],
 bring:["Swimwear","Sun hat","Small overnight bag","Sandals"]},
{id:"keokradong-night",name:"Keokradong Night Sky Camp",activity:"Island Camping",region:"Bandarban",days:2,price:8900,diff:"Moderate",rating:4.8,reviews:410,group:12,minAge:12,img:"images/tents-hills.jpg",
 highlights:["Milky Way from 986 m","Summit campfire","Astrophotography coaching"],meeting:"Bandarban town bus stand (7:00am)",fitness:"Moderate: 9 km climb to Boga Lake area with porter support for camp gear.",
 desc:"A shorter, star-focused Keokradong: climb to a high camp, learn night-sky photography with our guide, and wake above the clouds.",
 itin:[["Day 1 — Climb & stars","Jeep and boat to the trailhead, 4-hour climb, set high camp, campfire dinner and guided stargazing."],
 ["Day 2 — Cloud sea sunrise","Sunrise above the clouds, descent to Ruma, jeep to Bandarban by 4pm."]],
 bring:["Warm jacket and hat","Headtorch with red mode","Camera and tripod if you have one","Trekking boots"]}
];
const adv=id=>ADVENTURES.find(a=>a.id===id);
function departures(a){const offs=[6,13,20,34];return offs.map((o,i)=>({date:todayISO(o),seats:Math.max(2,(a.group-((a.price/100+i*3)%a.group)))}))}
const nextDep=a=>departures(a)[0];

const GUIDES=[
{name:"Rahim Uddin",home:"Bandarban",spec:["Trekking","Rock Climbing"],rating:4.9,trips:412,langs:["Bangla","English","Marma"],img:"images/guide-portrait.jpg",bio:"Twelve years on Hill Tracts trails; summited Keokradong over 300 times and still stops for every sunrise."},
{name:"Nusrat Jahan",home:"Sylhet",spec:["Caving","Waterfall Chase","Kayaking"],rating:4.9,trips:286,langs:["Bangla","English"],img:"images/guide-woman.jpg",bio:"Caving instructor and swift-water rescue certified; knows every pool between Jaflong and Bichanakandi."},
{name:"Mong Sai Marma",home:"Bandarban",spec:["Trekking","Waterfall Chase"],rating:4.8,trips:358,langs:["Bangla","Marma","English"],img:"images/hero-trekking.jpg",bio:"Born in Ruma, Mong Sai leads our Nafakhum expeditions and translates village stories along the way."},
{name:"Arif Chowdhury",home:"Cox's Bazar",spec:["Paragliding","Island Camping"],rating:4.8,trips:301,langs:["Bangla","English"],img:"images/cliff-view.jpg",bio:"Certified tandem paragliding pilot with 1,900+ flights over the Cox's Bazar coast."},
{name:"Sharmin Akter",home:"Sreemangal",spec:["Cycling","Jungle Safari"],rating:4.9,trips:244,langs:["Bangla","English","Hindi"],img:"images/cycling.jpg",bio:"Naturalist and cycling guide; can identify 120 Lawachara bird species by call alone."},
{name:"Babul Chandra",home:"Khulna",spec:["Jungle Safari","Kayaking"],rating:4.9,trips:389,langs:["Bangla","English"],img:"images/jungle.jpg",bio:"Sundarbans naturalist for 15 years; reads tiger pugmarks like a newspaper."},
{name:"Tania Rahman",home:"Rangamati",spec:["Kayaking","Rafting","Cycling"],rating:4.7,trips:198,langs:["Bangla","English","Chakma"],img:"images/kayak-river.jpg",bio:"River guide and kayak instructor who grew up on Kaptai Lake's island villages."},
{name:"Imran Hossain",home:"Dhaka",spec:["Rock Climbing","Trekking","Paragliding"],rating:4.8,trips:267,langs:["Bangla","English"],img:"images/rock-climb.jpg",bio:"Climbing instructor and wilderness first-responder; runs our Bandarban crag weekends."}];

const REVIEWS=[
{name:"Farhana Rahman",trip:"keokradong",stars:5,date:"12 Nov 2026",text:"Summit at dawn above a sea of clouds — I cried a little. Rahim set a kind pace and the homestay food was the best of our whole trip."},
{name:"Tanvir Ahmed",trip:"sundarbans",stars:5,date:"28 Oct 2026",text:"Fresh tiger tracks at Kotka, dolphins on the way home, and Babul's stories on deck. Worth every taka, book the 3-day."},
{name:"Sharmin Akter",trip:"saint-martin-camp",stars:5,date:"9 Dec 2026",text:"Sleeping on the beach under the Milky Way, then snorkelling coral gardens in the morning. Camp crew thought of everything."},
{name:"Rashedul Islam",trip:"sangu-kayak",stars:4,date:"17 Nov 2026",text:"First time kayaking and I felt safe the whole way. Campfire dinner on the sandbar was a highlight of my year."},
{name:"Mehedi Hasan",trip:"nafakhum",stars:5,date:"3 Nov 2026",text:"Hard, wet, glorious. Amiakhum's pools look unreal. Train a bit before you go and trust the guides on the rock sections."},
{name:"Priya Das",trip:"sreemangal-cycle",stars:5,date:"21 Nov 2026",text:"Tea gardens, gibbons calling in Lawachara, seven-layer tea. Sharmin is a gem of a guide. Perfect easy weekend."},
{name:"Arman Kabir",trip:"coxs-paraglide",stars:5,date:"30 Nov 2026",text:"Flying over the Bay with the beach curving away below — unreal. Arif explained everything and the landing was soft as a sofa."},
{name:"Nabila Chowdhury",trip:"sajek-clouds",stars:4,date:"15 Dec 2026",text:"Clouds below our cottage at dawn, Konglak sunset, lovely Lusai hosts. Jeep ride up is bumpy — sit in front if you get carsick."}];

const PROMOS={TRAIL10:{type:"pct",val:10,label:"10% off"},WELCOME500:{type:"flat",val:500,label:"৳500 off"},STUDENT15:{type:"pct",val:15,label:"15% student off"},SUMMIT20:{type:"pct",val:20,label:"20% off"}};
const EXTRAS=[
{id:"gear",name:"Full gear rental kit (boots, pack, poles, rain gear)",price:1200,per:"person"},
{id:"insurance",name:"Adventure travel insurance",price:650,per:"person"},
{id:"guide",name:"Private guide upgrade",price:4500,per:"booking"},
{id:"pickup",name:"Dhaka airport / hotel pickup",price:2500,per:"booking"},
{id:"photo",name:"Photographer for the trip",price:6000,per:"booking"}];
const GEAR=[["Trekking boots","৳400","Waterproof, sizes 36–46"],["60L backpack","৳350","With rain cover"],["Trekking poles (pair)","৳200","Carbon, adjustable"],["Sleeping bag (0°C)","৳450","Freshly laundered liner included"],["Headtorch","৳150","300 lumens, spare batteries"],["Dry bag 20L","৳150","For river and island trips"],["Binoculars 10×42","৳500","Ideal for Sundarbans"],["Wetsuit / rash guard","৳300","For snorkelling and rafting"]];
const groupDiscount=n=>n>=10?15:n>=6?10:n>=4?5:0;
const refundPct=days=>days>=30?90:days>=14?70:days>=7?50:days>=3?25:0;

/* ---------- auth (local only, salted hash) ---------- */
async function hashPw(pw,salt){
  const data=new TextEncoder().encode(salt+"::"+pw);
  if(crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
  let out="";for(let r=0;r<8;r++){let h=2166136261^r;const str=salt+"::"+pw+"::"+r;
    for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
    out+=(h>>>0).toString(16).padStart(8,"0")}return out;
}
const users=()=>store.get("tb_users",[]);
const saveUsers=u=>store.set("tb_users",u);
const session=()=>store.get("tb_session",null);
const currentUser=()=>users().find(u=>u.email===session())||null;
const validEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validMobile=v=>/^01[3-9]\d{8}$/.test(v.replace(/[\s-]/g,""));
function fieldErr(id,msg){const e=$("#"+id);if(e){e.textContent=msg;e.classList.toggle("show",!!msg)}return !msg}

/* ---------- chrome ---------- */
function applyTheme(){document.documentElement.dataset.theme=store.get("tb_theme","light")}
function chrome(){
  applyTheme();
  const page=location.pathname.split("/").pop()||"index.html";
  const u=currentUser();
  const links=[["index.html","Home"],["adventures.html","Adventures"],["guides.html","Guides"],["pricing.html","Pricing"],["manage.html","Manage Booking"],["about.html","About"],["faq.html","FAQ"],["contact.html","Contact"]];
  const head=document.createElement("div");
  head.innerHTML=`<div class="topbar"><div class="wrap"><span>⛰️ Bandarban · Sundarbans · Saint Martin — departures every week</span><span>Helpline <a href="tel:+8801700000000"><b>+880 1700-000000</b></a> · 8am–8pm</span></div></div>
  <header class="site"><div class="wrap nav">
    <a class="logo" href="index.html"><span class="mark">⛰️</span>Trail<em>Blaze</em>&nbsp;Adventures</a>
    <button class="iconbtn burger" id="burger" aria-label="Menu">☰</button>
    <nav class="navlinks" id="navlinks">${links.map(([h,t])=>`<a href="${h}" class="${page===h?"active":""}">${t}</a>`).join("")}
    ${u?`<a href="dashboard.html" class="${page==="dashboard.html"?"active":""}">Hi, ${esc(u.name.split(" ")[0])}</a><a href="#" id="logoutLink">Log out</a>`:`<a href="login.html">Log in</a><a class="btn sm" href="signup.html">Sign up</a>`}
    </nav>
    <button class="iconbtn" id="themeBtn" aria-label="Toggle dark mode">${store.get("tb_theme","light")==="dark"?"☀️":"🌙"}</button>
  </div></header>`;
  document.body.prepend(head);
  const foot=document.createElement("footer");foot.className="site";
  foot.innerHTML=`<div class="wrap footer-grid">
    <div><a class="logo" href="index.html" style="color:#fff"><span class="mark">⛰️</span>Trail<em>Blaze</em>&nbsp;Adventures</a>
    <p>Guided trekking, kayaking, rafting, caving and jungle adventures across Bangladesh since 2016 — small groups, local guides, honest prices.</p>
    <form id="newsForm"><label class="f" for="newsEmail" style="color:#fff">Trail mail — new departures monthly</label>
    <div style="display:flex;gap:8px"><input id="newsEmail" type="email" aria-label="Email address" style="flex:1"><button class="btn sand" type="submit">Join</button></div>
    <div class="err" id="newsErr"></div></form></div>
    <div><h4>Adventures</h4><a href="adventures.html">All adventures</a><a href="adventures.html?activity=Trekking">Trekking</a><a href="adventures.html?activity=Kayaking">Kayaking</a><a href="guides.html">Our guides</a><a href="pricing.html">Pricing &amp; TrailPoints</a></div>
    <div><h4>Company</h4><a href="about.html">About TrailBlaze</a><a href="contact.html">Contact us</a><a href="faq.html">FAQ</a><a href="manage.html">Manage booking</a><a href="dashboard.html">My account</a></div>
    <div><h4>Head office</h4><p>House 12, Road 5, Dhanmondi<br>Dhaka 1205, Bangladesh<br><a href="tel:+8801700000000">+880 1700-000000</a><a href="mailto:hello@trailblaze.example">hello@trailblaze.example</a></p></div>
  </div><div class="wrap copy">© ${new Date().getFullYear()} TrailBlaze Adventures Ltd. · Trips run subject to weather and river conditions · Licensed tour operator, Bangladesh Tourism Board.</div>`;
  document.body.appendChild(foot);
  $("#burger").onclick=()=>$("#navlinks").classList.toggle("open");
  $("#themeBtn").onclick=()=>{const n=store.get("tb_theme","light")==="dark"?"light":"dark";store.set("tb_theme",n);applyTheme();$("#themeBtn").textContent=n==="dark"?"☀️":"🌙";toast(n==="dark"?"Dark mode on":"Light mode on")};
  const lo=$("#logoutLink");if(lo)lo.onclick=e=>{e.preventDefault();store.set("tb_session",null);toast("Logged out. See you on the trail!");setTimeout(()=>location.href="index.html",600)};
  $("#newsForm").onsubmit=e=>{e.preventDefault();const v=$("#newsEmail").value.trim();
    if(!validEmail(v)){fieldErr("newsErr","Please enter a valid email address.");return}
    fieldErr("newsErr","");const list=store.get("tb_newsletter",[]);if(!list.includes(v))list.push(v);store.set("tb_newsletter",list);
    $("#newsEmail").value="";toast("You're on the list — trail mail coming to "+v)};
}

/* ---------- shared cards ---------- */
const wishlist=()=>store.get("tb_wishlist",[]);
function toggleWish(id,btn){let w=wishlist();if(w.includes(id)){w=w.filter(x=>x!==id);toast("Removed from wishlist")}else{w.push(id);toast("Saved to your wishlist ♥")}store.set("tb_wishlist",w);
  if(btn){btn.classList.toggle("on",w.includes(id));btn.textContent=w.includes(id)?"♥":"♡"}}
function advCard(a,opts={}){
  const w=wishlist().includes(a.id), nd=nextDep(a);
  return `<article class="card"><div style="position:relative"><img class="thumb" src="${a.img}" alt="${esc(a.name)}">
  <span class="tag ember" style="position:absolute;left:12px;top:12px">${a.activity}</span>
  <button class="favbtn ${w?"on":""}" data-wish="${a.id}" aria-label="Save ${esc(a.name)} to wishlist" style="position:absolute;right:10px;top:8px;background:rgba(255,253,247,.9);border-radius:50%;width:38px;height:38px">${w?"♥":"♡"}</button></div>
  <div class="pad"><div class="meta"><span>📍 ${a.region}</span><span>★ ${a.rating} (${a.reviews.toLocaleString()})</span></div>
  <h3><a href="adventure.html?id=${a.id}">${esc(a.name)}</a></h3>
  <p class="muted small">${a.highlights.join(" · ")}</p>
  <div class="meta"><span>🗓️ ${a.days} day${a.days>1?"s":""}</span><span>🥾 ${a.diff}</span><span>👥 max ${a.group}</span></div>
  <p class="small" style="margin:8px 0 0;color:${nd.seats<=4?"var(--bad)":"var(--good)"};font-weight:700">Next departure ${fmtDate(nd.date)} · ${nd.seats} seats left</p>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:10px">
    <span><span class="price">${taka(a.price)}</span> <span class="muted small">/ person</span></span>
    <a class="btn sm" href="adventure.html?id=${a.id}">View trip</a></div>
  ${opts.compare?`<label class="checkrow" style="margin-top:10px"><label><input type="checkbox" data-compare="${a.id}"> Add to compare (max 3)</label></label>`:""}
  </div></article>`;
}
function bindWish(root=document){$$("[data-wish]",root).forEach(b=>b.onclick=()=>toggleWish(b.dataset.wish,b))}
function guideCard(g){
  return `<article class="card"><img class="thumb" src="${g.img}" alt="${esc(g.name)}"><div class="pad">
  <div style="display:flex;justify-content:space-between;gap:8px"><h3>${esc(g.name)}</h3><span class="tag green">★ ${g.rating}</span></div>
  <p class="muted small">📍 ${g.home} · ${g.trips} trips led · ${g.langs.join(", ")}</p>
  <p class="small">${g.spec.map(s=>`<span class="tag">${s}</span>`).join(" ")}</p>
  <p class="muted small">${esc(g.bio)}</p>
  <button class="btn sm green" data-guide="${esc(g.name)}" type="button">Request this guide</button></div></article>`;
}
function bindGuides(root=document){$$("[data-guide]",root).forEach(b=>b.onclick=()=>{
  store.set("tb_guide_request",b.dataset.guide);
  location.href="contact.html?topic=guide&guide="+encodeURIComponent(b.dataset.guide);})}
function reviewCard(r){
  const a=adv(r.trip);
  return `<article class="card pad review"><div class="stars">${stars(r.stars)}</div>
  <p>“${esc(r.text)}”</p><div style="display:flex;gap:12px;align-items:center"><span class="avatar">${esc(r.name[0])}</span>
  <div><b>${esc(r.name)}</b><div class="muted small">${a?esc(a.name):""} · ${r.date}</div></div></div></article>`;
}
const activityOptions=sel=>`<option value="">Any activity</option>`+ACTIVITIES.map(x=>`<option ${x===sel?"selected":""}>${x}</option>`).join("");
const regionOptions=sel=>`<option value="">Any region</option>`+REGIONS.map(x=>`<option ${x===sel?"selected":""}>${x}</option>`).join("");

/* ---------- home ---------- */
function initHome(){
  $("#sActivity").innerHTML=activityOptions("");$("#sRegion").innerHTML=regionOptions("");
  const d=$("#sDate");d.min=todayISO();d.value=todayISO(7);
  $("#searchForm").onsubmit=e=>{e.preventDefault();
    const q=new URLSearchParams();const v=$("#q").value.trim();
    if(v)q.set("q",v);if($("#sActivity").value)q.set("activity",$("#sActivity").value);
    if($("#sRegion").value)q.set("region",$("#sRegion").value);if(d.value)q.set("date",d.value);
    location.href="adventures.html?"+q};
  $("#featured").innerHTML=ADVENTURES.filter(a=>a.featured).slice(0,6).map(a=>advCard(a)).join("");bindWish();
  const catImgs={Trekking:"images/hero-trekking.jpg",Kayaking:"images/kayak-river.jpg",Rafting:"images/river-boat.jpg",Caving:"images/forest-tunnel.jpg",Cycling:"images/cycling.jpg",Paragliding:"images/cliff-view.jpg","Rock Climbing":"images/rock-climb.jpg","Jungle Safari":"images/jungle.jpg","Island Camping":"images/snorkel.jpg"};
  $("#categories").innerHTML=Object.keys(catImgs).map(c=>{
    const n=ADVENTURES.filter(a=>a.activity===c).length;
    return `<a class="catcard" href="adventures.html?activity=${encodeURIComponent(c)}"><img src="${catImgs[c]}" alt="${c}"><span class="ov"><b style="font-family:Inter,system-ui,sans-serif;font-size:1.15rem">${c}</b><span class="small">${n} adventure${n===1?"":"s"} →</span></span></a>`}).join("");
  const regImgs={"Bandarban":"images/mountain-sunrise.jpg","Sajek & Rangamati":"images/mountain-ridge.jpg","Sylhet":"images/waterfall.jpg","Cox's Bazar & Saint Martin":"images/island-beach.jpg","Sundarbans":"images/safari.jpg","Sreemangal":"images/river-lake.jpg"};
  $("#regions").innerHTML=REGIONS.map(r=>{
    const list=ADVENTURES.filter(a=>a.region===r);const from=Math.min(...list.map(a=>a.price));
    return `<a class="catcard" href="adventures.html?region=${encodeURIComponent(r)}" style="min-height:200px"><img src="${regImgs[r]}" alt="${r}"><span class="ov" style="min-height:200px"><b style="font-family:Inter,system-ui,sans-serif;font-size:1.2rem">${r}</b><span class="small">${list.length} adventures · from ${taka(from)} →</span></span></a>`}).join("");
  $("#guidesPreview").innerHTML=GUIDES.slice(0,4).map(guideCard).join("");bindGuides();
  $("#reviews").innerHTML=REVIEWS.slice(0,4).map(reviewCard).join("");
  $("#newsFormHome").onsubmit=e=>{e.preventDefault();
    const name=$("#nhName").value.trim(),email=$("#nhEmail").value.trim();
    if(name.length<2){fieldErr("nhErr","Please tell us your name.");return}
    if(!validEmail(email)){fieldErr("nhErr","Please enter a valid email address.");return}
    fieldErr("nhErr","");const list=store.get("tb_newsletter",[]);if(!list.includes(email))list.push(email);store.set("tb_newsletter",list);
    e.target.reset();toast("Welcome to trail mail, "+name.split(" ")[0]+"! First edition lands soon.")};
}

/* ---------- adventures list ---------- */
function initAdventures(){
  const q=new URLSearchParams(location.search);
  $("#fActivity").innerHTML=activityOptions(q.get("activity")||"");
  $("#fRegion").innerHTML=regionOptions(q.get("region")||"");
  if(q.get("q"))$("#fQ").value=q.get("q");
  let compare=store.get("tb_compare",[]);
  function renderCompareBar(){
    const bar=$("#compareBar");
    bar.classList.toggle("show",compare.length>0);
    $("#compareText").textContent=compare.length+" trip"+(compare.length===1?"":"s")+" selected to compare";
    $("#compareBtn").disabled=compare.length<2;
  }
  function render(){
    const text=$("#fQ").value.trim().toLowerCase(),act=$("#fActivity").value,reg=$("#fRegion").value,
      diff=$("#fDiff").value,dur=$("#fDur").value,price=$("#fPrice").value,sort=$("#fSort").value;
    let list=ADVENTURES.filter(a=>
      (!text||(a.name+" "+a.activity+" "+a.region+" "+a.highlights.join(" ")).toLowerCase().includes(text))&&
      (!act||a.activity===act)&&(!reg||a.region===reg)&&(!diff||a.diff===diff)&&
      (!dur||(dur==="4"?a.days>=4:a.days===+dur))&&(!price||a.price<=+price));
    if(sort==="price-low")list.sort((a,b)=>a.price-b.price);
    else if(sort==="price-high")list.sort((a,b)=>b.price-a.price);
    else if(sort==="duration")list.sort((a,b)=>a.days-b.days||b.reviews-a.reviews);
    else list.sort((a,b)=>b.reviews-a.reviews);
    $("#matchCount").textContent=list.length+" of "+ADVENTURES.length+" adventures match";
    $("#results").innerHTML=list.map(a=>advCard(a,{compare:true})).join("");
    $("#noResults").style.display=list.length?"none":"block";
    bindWish($("#results"));
    $$("[data-compare]").forEach(cb=>{cb.checked=compare.includes(cb.dataset.compare);
      cb.onchange=()=>{const id=cb.dataset.compare;
        if(cb.checked){if(compare.length>=3){cb.checked=false;toast("You can compare up to 3 trips — remove one first.");return}compare.push(id)}
        else compare=compare.filter(x=>x!==id);
        store.set("tb_compare",compare);renderCompareBar();};});
    renderCompareBar();
  }
  ["fQ","fActivity","fRegion","fDiff","fDur","fPrice","fSort"].forEach(id=>{
    $("#"+id).addEventListener("input",render);$("#"+id).addEventListener("change",render);});
  const clear=()=>{["fQ"].forEach(id=>$("#"+id).value="");["fActivity","fRegion","fDiff","fDur","fPrice"].forEach(id=>$("#"+id).value="");$("#fSort").value="popular";render();toast("Filters cleared")};
  $("#clearFilters").onclick=clear;$("#resetBtn").onclick=clear;
  $("#compareClear").onclick=()=>{compare=[];store.set("tb_compare",compare);render()};
  $("#compareBtn").onclick=()=>{
    const trips=compare.map(adv).filter(Boolean);
    const row=(label,fn)=>`<tr><th>${label}</th>${trips.map(a=>`<td>${fn(a)}</td>`).join("")}</tr>`;
    modal(`<h2>Compare adventures</h2><div style="overflow:auto"><table class="plain">
    <tr><th></th>${trips.map(a=>`<td><img src="${a.img}" alt="${esc(a.name)}" style="height:90px;width:100%;object-fit:cover;border-radius:10px"><b>${esc(a.name)}</b></td>`).join("")}</tr>
    ${row("Activity",a=>a.activity)}${row("Region",a=>a.region)}${row("Duration",a=>a.days+" day"+(a.days>1?"s":""))}
    ${row("Difficulty",a=>a.diff)}${row("Price per person",a=>"<b>"+taka(a.price)+"</b>")}
    ${row("Group size",a=>"max "+a.group)}${row("Minimum age",a=>a.minAge+" years")}
    ${row("Rating",a=>"★ "+a.rating+" ("+a.reviews.toLocaleString()+" reviews)")}
    ${row("Next departure",a=>fmtDate(nextDep(a).date)+" · "+nextDep(a).seats+" seats left")}
    ${row("Highlights",a=>a.highlights.join("<br>"))}
    <tr><th></th>${trips.map(a=>`<td><a class="btn sm" href="adventure.html?id=${a.id}">View &amp; book</a></td>`).join("")}</tr>
    </table></div><button class="btn ghost" onclick="closeModal()" style="margin-top:16px">Close</button>`);
  };
  render();
}

/* ---------- adventure detail ---------- */
function initAdventure(){
  const id=new URLSearchParams(location.search).get("id");
  const a=adv(id)||ADVENTURES[0];
  document.title=a.name+" — TrailBlaze Adventures";
  const deps=departures(a);
  const tripReviews=REVIEWS.filter(r=>r.trip===a.id);
  const shownReviews=tripReviews.length?tripReviews:REVIEWS.slice(0,2);
  const gallery=[a.img,"images/campfire.jpg","images/mountain-sunrise.jpg","images/jungle.jpg"].filter((v,i,arr)=>arr.indexOf(v)===i);
  const w=wishlist().includes(a.id);
  $("#detail").innerHTML=`
  <p class="small"><a href="adventures.html">← All adventures</a> · ${a.region} · ${a.activity}</p>
  <div style="display:flex;justify-content:space-between;gap:16px;align-items:start;flex-wrap:wrap">
    <div><h1 style="margin:.2em 0;font-size:clamp(1.9rem,4vw,2.8rem)">${esc(a.name)}</h1>
    <div class="meta"><span>★ ${a.rating} (${a.reviews.toLocaleString()} reviews)</span><span>📍 ${a.region}</span><span>🗓️ ${a.days} day${a.days>1?"s":""}</span><span>🥾 ${a.diff}</span><span>👥 max ${a.group}</span><span>🎂 min age ${a.minAge}</span></div></div>
    <button class="favbtn ${w?"on":""}" data-wish="${a.id}" aria-label="Save to wishlist" style="font-size:2rem">${w?"♥":"♡"}</button>
  </div>
  <img class="gallery" id="galMain" src="${gallery[0]}" alt="${esc(a.name)}" style="margin-top:16px">
  <div class="thumbs">${gallery.map((g,i)=>`<img src="${g}" alt="Trip photo ${i+1}" class="${i===0?"on":""}" data-gal="${g}">`).join("")}</div>
  <div class="bookgrid" style="margin-top:28px"><div>
    <h2>About this adventure</h2><p>${esc(a.desc)}</p>
    <p>${a.highlights.map(h=>`<span class="tag green">${h}</span>`).join(" ")}</p>
    <h2 style="margin-top:34px">Day-by-day itinerary</h2>
    <div class="timeline">${a.itin.map(([t,d])=>`<div class="day"><h3>${esc(t)}</h3><p class="muted">${esc(d)}</p></div>`).join("")}</div>
    <div class="grid g2" style="margin-top:10px">
      <div class="card pad"><h3>✓ Included</h3><ul class="ticks">
        <li>Certified local guide${a.days>2?"s":""} throughout</li><li>All listed transport and boat rides</li>
        <li>${a.days>1?"Accommodation ("+(a.days-1)+" night"+(a.days>2?"s":"")+", homestay/camp)":"Day-trip logistics"}</li>
        <li>Meals as described in the itinerary</li><li>Activity gear, permits and entry fees</li><li>First-aid kit and safety equipment</li></ul></div>
      <div class="card pad"><h3>Not included</h3><ul class="cross">
        <li>Travel to the meeting point</li><li>Personal travel insurance (add at checkout)</li>
        <li>Tips for guides and crew (optional)</li><li>Personal snacks and drinks</li><li>Gear rental unless added at checkout</li></ul></div>
    </div>
    <div class="card pad" style="margin-top:18px"><h3>Meeting point, fitness &amp; what to bring</h3>
      <p><b>📍 Meeting point:</b> ${esc(a.meeting)}</p>
      <p><b>🥾 Fitness:</b> ${esc(a.fitness)} Minimum age ${a.minAge} years.</p>
      <p><b>🎒 What to bring:</b> ${a.bring.join(" · ")}</p></div>
    <h2 style="margin-top:34px">Upcoming departures</h2>
    <div class="card pad"><table class="plain"><thead><tr><th>Departure</th><th>Returns</th><th>Seats left</th><th></th></tr></thead>
    <tbody>${deps.map(d=>`<tr><td><b>${fmtDate(d.date)}</b></td><td>${fmtDate(todayISO(daysUntil(d.date)+a.days-1))}</td>
      <td style="color:${d.seats<=4?"var(--bad)":"var(--good)"};font-weight:700">${d.seats} of ${a.group}</td>
      <td><a class="btn sm green" href="booking.html?id=${a.id}&date=${d.date}">Book</a></td></tr>`).join("")}</tbody></table></div>
    <h2 style="margin-top:34px">Reviews for this trip</h2>
    <div class="grid g2">${shownReviews.map(reviewCard).join("")}</div>
  </div>
  <aside class="summary"><div class="eyebrow" style="color:#ffb38a">Book this adventure</div>
    <div style="display:flex;align-items:baseline;gap:8px"><span class="price" style="color:#ffb38a;font-size:1.9rem">${taka(a.price)}</span><span>per person</span></div>
    <p class="small">Free date change up to 14 days before departure. Cancel 30+ days ahead for a 90% refund — full policy at checkout.</p>
    <form id="stickyBook">
      <div class="field"><label class="f" for="sbDate" style="color:#fff">Departure date</label>
      <select id="sbDate">${deps.map(d=>`<option value="${d.date}">${fmtDate(d.date)} — ${d.seats} seats left</option>`).join("")}</select></div>
      <div class="field"><label class="f" for="sbTrav" style="color:#fff">Travellers</label>
      <select id="sbTrav">${[1,2,3,4,5,6,7,8].map(n=>`<option ${n===2?"selected":""}>${n}</option>`).join("")}</select></div>
      <div class="checkrow" style="flex-direction:column;gap:8px;margin:0 0 14px">
        <label><input type="checkbox" id="sbGear"> Add gear rental kit (${taka(1200)}/person)</label>
        <label><input type="checkbox" id="sbIns"> Add travel insurance (${taka(650)}/person)</label></div>
      <div class="row"><span>Trip total</span><b id="sbTotal"></b></div>
      <div class="row"><span>Due today (30% deposit)</span><b id="sbDeposit"></b></div>
      <button class="btn" type="submit" style="width:100%;margin-top:14px">Continue to booking</button>
      <p class="small" style="text-align:center">No charge yet — review everything first.</p>
    </form></aside></div>
  <section style="margin-top:48px"><div class="sec-head"><div><div class="eyebrow">Keep exploring</div><h2>You may also like</h2></div></div>
  <div class="grid g3">${ADVENTURES.filter(x=>x.id!==a.id&&(x.activity===a.activity||x.region===a.region)).concat(ADVENTURES.filter(x=>x.id!==a.id)).filter((v,i,arr)=>arr.indexOf(v)===i).slice(0,3).map(x=>advCard(x)).join("")}</div></section>`;
  bindWish();
  $$("[data-gal]").forEach(t=>t.onclick=()=>{$("#galMain").src=t.dataset.gal;$$("[data-gal]").forEach(x=>x.classList.toggle("on",x===t))});
  function sbCalc(){
    const n=+$("#sbTrav").value;
    let total=a.price*n;const disc=groupDiscount(n);total-=total*disc/100;
    if($("#sbGear").checked)total+=1200*n;
    if($("#sbIns").checked)total+=650*n;
    $("#sbTotal").textContent=taka(total)+(disc?` (incl. ${disc}% group discount)`:"");
    $("#sbDeposit").textContent=taka(total*0.3);
    return total;
  }
  ["sbDate","sbTrav","sbGear","sbIns"].forEach(id=>$("#"+id).addEventListener("change",sbCalc));sbCalc();
  $("#stickyBook").onsubmit=e=>{e.preventDefault();
    const q=new URLSearchParams({id:a.id,date:$("#sbDate").value,travellers:$("#sbTrav").value});
    if($("#sbGear").checked)q.set("gear","1");if($("#sbIns").checked)q.set("insurance","1");
    location.href="booking.html?"+q};
}

/* ---------- booking ---------- */
const bookings=()=>store.get("tb_bookings",[]);
function initBooking(){
  const q=new URLSearchParams(location.search);
  const a=adv(q.get("id"))||ADVENTURES[0];
  const u=currentUser();
  const state={step:1,date:q.get("date")||nextDep(a).date,travellers:+(q.get("travellers")||2),
    extras:new Set([q.get("gear")?"gear":null,q.get("insurance")?"insurance":null].filter(Boolean)),
    promo:null,payMethod:"bkash",payNow:"deposit",guide:store.get("tb_guide_request",null)};
  const deps=departures(a);
  if(!deps.some(d=>d.date===state.date))state.date=deps[0].date;
  function totals(){
    const base=a.price*state.travellers;
    const gDisc=Math.round(base*groupDiscount(state.travellers)/100);
    let extrasTotal=0;const lines=[];
    EXTRAS.forEach(x=>{if(state.extras.has(x.id)){const c=x.per==="person"?x.price*state.travellers:x.price;extrasTotal+=c;lines.push([x.name+(x.per==="person"?" × "+state.travellers:""),c])}});
    let subtotal=base-gDisc+extrasTotal;
    let promoOff=0;
    if(state.promo){const p=PROMOS[state.promo];promoOff=p.type==="pct"?Math.round(subtotal*p.val/100):Math.min(p.val,subtotal)}
    const total=subtotal-promoOff;
    const dueNow=state.payNow==="full"?total:Math.round(total*0.3);
    return{base,gDisc,lines,extrasTotal,subtotal,promoOff,total,dueNow,balance:total-dueNow};
  }
  function summaryHTML(){
    const t=totals();
    return `<aside class="summary"><img src="${a.img}" alt="${esc(a.name)}" style="border-radius:12px;height:150px;width:100%;object-fit:cover;margin-bottom:14px">
    <h3 style="color:#fff">${esc(a.name)}</h3>
    <p class="small">📍 ${a.region} · 🗓️ ${a.days} day${a.days>1?"s":""} · 🥾 ${a.diff}<br>Departure <b>${fmtDate(state.date)}</b> · ${state.travellers} traveller${state.travellers>1?"s":""}${state.guide?`<br>Guide requested: <b>${esc(state.guide)}</b>`:""}</p>
    <div class="row"><span>${taka(a.price)} × ${state.travellers}</span><span>${taka(t.base)}</span></div>
    ${t.gDisc?`<div class="row"><span>Group discount (${groupDiscount(state.travellers)}%)</span><span>−${taka(t.gDisc)}</span></div>`:""}
    ${t.lines.map(([n,c])=>`<div class="row"><span>${esc(n)}</span><span>${taka(c)}</span></div>`).join("")}
    ${t.promoOff?`<div class="row"><span>Promo ${state.promo}</span><span>−${taka(t.promoOff)}</span></div>`:""}
    <div class="row total"><span>Total</span><span>${taka(t.total)}</span></div>
    <div class="row"><span>Due today</span><b>${taka(t.dueNow)}</b></div>
    ${t.balance?`<div class="row"><span>Balance (due ${fmtDate(todayISO(Math.max(0,daysUntil(state.date)-7)))})</span><span>${taka(t.balance)}</span></div>`:""}
    <p class="small">Free date change up to 14 days before departure. Cancellation refunds: 90% at 30+ days, 70% at 14–29 days, 50% at 7–13 days.</p></aside>`;
  }
  function stepsHTML(){
    const labels=["Traveller details","Extras & promo","Payment","Confirmation"];
    return `<div class="steps">${labels.map((l,i)=>`<span class="${state.step===i+1?"on":state.step>i+1?"done":""}">${i+1}. ${l}</span>`).join("")}</div>`;
  }
  function render(){
    const wrap=$("#bookingWrap");
    if(state.step===1){
      wrap.innerHTML=stepsHTML()+`<div class="bookgrid"><div class="formcard"><h2>Who is travelling?</h2>
      <form id="bkStep1">
      <div class="grid g2">
        <div class="field"><label class="f" for="bkDate">Departure date</label><select id="bkDate">${deps.map(d=>`<option value="${d.date}" ${d.date===state.date?"selected":""}>${fmtDate(d.date)} — ${d.seats} seats left</option>`).join("")}</select></div>
        <div class="field"><label class="f" for="bkTrav">Travellers (max ${a.group})</label><input id="bkTrav" type="number" min="1" max="${a.group}" value="${state.travellers}"><div class="err" id="bkTravErr"></div></div>
      </div>
      <div class="grid g2">
        <div class="field"><label class="f" for="bkName">Lead traveller full name</label><input id="bkName" value="${u?esc(u.name):""}" autocomplete="name"><div class="err" id="bkNameErr"></div></div>
        <div class="field"><label class="f" for="bkAge">Lead traveller age</label><input id="bkAge" type="number" min="5" max="90"><div class="err" id="bkAgeErr"></div></div>
      </div>
      <div class="grid g2">
        <div class="field"><label class="f" for="bkEmail">Email for confirmation</label><input id="bkEmail" type="email" value="${u?esc(u.email):""}" autocomplete="email"><div class="err" id="bkEmailErr"></div></div>
        <div class="field"><label class="f" for="bkPhone">Mobile (01XXXXXXXXX)</label><input id="bkPhone" value="${u?esc(u.phone||""):""}" autocomplete="tel"><div class="err" id="bkPhoneErr"></div></div>
      </div>
      <h3>Emergency contact</h3>
      <div class="grid g2">
        <div class="field"><label class="f" for="bkEcName">Contact name</label><input id="bkEcName"><div class="err" id="bkEcNameErr"></div></div>
        <div class="field"><label class="f" for="bkEcPhone">Contact mobile</label><input id="bkEcPhone"><div class="err" id="bkEcPhoneErr"></div></div>
      </div>
      <div class="field"><label class="f" for="bkNotes">Medical notes, allergies or requests (optional)</label><textarea id="bkNotes" rows="2"></textarea></div>
      <label class="checkrow"><label><input type="checkbox" id="bkFit"> I confirm all travellers meet the minimum age (${a.minAge}) and fitness level for this trip, and will disclose relevant medical conditions to the guide.</label></label>
      <div class="err" id="bkFitErr"></div>
      <button class="btn" type="submit" style="margin-top:14px">Continue to extras →</button>
      </form></div><div id="bkSummary">${summaryHTML()}</div></div>`;
      const refresh=()=>{state.date=$("#bkDate").value;state.travellers=Math.max(1,Math.min(a.group,+$("#bkTrav").value||1));$("#bkSummary").innerHTML=summaryHTML()};
      $("#bkDate").onchange=refresh;$("#bkTrav").oninput=refresh;
      $("#bkStep1").onsubmit=e=>{e.preventDefault();let ok=true;
        ok=fieldErr("bkNameErr",$("#bkName").value.trim().length>=3?"":"Enter the lead traveller's full name.")&&ok;
        const age=+$("#bkAge").value;
        ok=fieldErr("bkAgeErr",age>=a.minAge&&age<=90?"":`Lead traveller must be at least ${a.minAge} for this trip.`)&&ok;
        ok=fieldErr("bkEmailErr",validEmail($("#bkEmail").value.trim())?"":"Enter a valid email for your confirmation.")&&ok;
        ok=fieldErr("bkPhoneErr",validMobile($("#bkPhone").value)?"":"Enter a valid Bangladeshi mobile number.")&&ok;
        ok=fieldErr("bkEcNameErr",$("#bkEcName").value.trim().length>=3?"":"Enter an emergency contact name.")&&ok;
        ok=fieldErr("bkEcPhoneErr",validMobile($("#bkEcPhone").value)?"":"Enter a valid emergency contact mobile.")&&ok;
        ok=fieldErr("bkFitErr",$("#bkFit").checked?"":"Please confirm the fitness and age declaration.")&&ok;
        const seats=deps.find(d=>d.date===state.date).seats;
        ok=fieldErr("bkTravErr",state.travellers<=seats?"":`Only ${seats} seats left on this departure.`)&&ok;
        if(!ok){toast("Please fix the highlighted fields.");return}
        state.lead={name:$("#bkName").value.trim(),age,email:$("#bkEmail").value.trim().toLowerCase(),phone:$("#bkPhone").value.trim(),
          ecName:$("#bkEcName").value.trim(),ecPhone:$("#bkEcPhone").value.trim(),notes:$("#bkNotes").value.trim()};
        state.step=2;render();window.scrollTo({top:0,behavior:"smooth"})};
    }
    else if(state.step===2){
      wrap.innerHTML=stepsHTML()+`<div class="bookgrid"><div class="formcard"><h2>Extras &amp; promo</h2>
      <p class="muted">Optional, genuinely useful, priced in the open. Skip anything you do not need.</p>
      ${EXTRAS.map(x=>`<label class="checkrow" style="justify-content:space-between;border:1.5px solid var(--line);border-radius:14px;padding:14px 16px;margin-bottom:10px">
        <label><input type="checkbox" data-extra="${x.id}" ${state.extras.has(x.id)?"checked":""}> ${esc(x.name)}</label>
        <b>${taka(x.price)}${x.per==="person"?" / person":""}</b></label>`).join("")}
      <div class="field" style="margin-top:20px"><label class="f" for="bkPromo">Promo code</label>
      <div style="display:flex;gap:8px"><input id="bkPromo" style="text-transform:uppercase" value="${state.promo||""}">
      <button class="btn green" type="button" id="applyPromo">Apply</button></div>
      <div class="err" id="promoErr"></div><p class="small muted" id="promoOk">${state.promo?"✓ "+state.promo+" applied — "+PROMOS[state.promo].label:""}</p></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" type="button" id="bkBack1">← Back</button>
      <button class="btn" type="button" id="bkToPay">Continue to payment →</button></div>
      </div><div id="bkSummary">${summaryHTML()}</div></div>`;
      $$("[data-extra]").forEach(cb=>cb.onchange=()=>{cb.checked?state.extras.add(cb.dataset.extra):state.extras.delete(cb.dataset.extra);$("#bkSummary").innerHTML=summaryHTML()});
      $("#applyPromo").onclick=()=>{
        const code=$("#bkPromo").value.trim().toUpperCase();
        if(!code){fieldErr("promoErr","Enter a promo code first.");return}
        if(!PROMOS[code]){fieldErr("promoErr","That code is not valid. Check the spelling and try again.");state.promo=null;$("#promoOk").textContent="";$("#bkSummary").innerHTML=summaryHTML();return}
        fieldErr("promoErr","");state.promo=code;$("#promoOk").textContent="✓ "+code+" applied — "+PROMOS[code].label;
        $("#bkSummary").innerHTML=summaryHTML();toast("Promo applied: "+PROMOS[code].label)};
      $("#bkBack1").onclick=()=>{state.step=1;render()};
      $("#bkToPay").onclick=()=>{state.step=3;render();window.scrollTo({top:0,behavior:"smooth"})};
    }
    else if(state.step===3){
      const t=totals();
      wrap.innerHTML=stepsHTML()+`<div class="bookgrid"><div class="formcard"><h2>Payment</h2>
      <div class="field"><label class="f">How much today?</label>
        <label class="checkrow"><label><input type="radio" name="payNow" value="deposit" ${state.payNow==="deposit"?"checked":""}> 30% deposit — ${taka(Math.round(t.total*0.3))} now, balance 7 days before departure</label></label>
        <label class="checkrow"><label><input type="radio" name="payNow" value="full" ${state.payNow==="full"?"checked":""}> Pay in full — ${taka(t.total)} now, nothing left to remember</label></label></div>
      <div class="field"><label class="f">Payment method</label>
        <div class="tabs" id="payTabs">
          <button type="button" data-pay="bkash" class="${state.payMethod==="bkash"?"on":""}">bKash</button>
          <button type="button" data-pay="nagad" class="${state.payMethod==="nagad"?"on":""}">Nagad</button>
          <button type="button" data-pay="card" class="${state.payMethod==="card"?"on":""}">Card</button>
        </div><div id="payFields"></div></div>
      <label class="checkrow"><label><input type="checkbox" id="bkTerms"> I agree to the cancellation policy and trip terms.</label></label>
      <div class="err" id="bkTermsErr"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn ghost" type="button" id="bkBack2">← Back</button>
      <button class="btn" type="button" id="bkPay">Pay ${taka(t.dueNow)} &amp; confirm booking</button></div>
      <p class="small muted">Payments are processed securely by your chosen provider. TrailBlaze never stores card details.</p>
      </div><div id="bkSummary">${summaryHTML()}</div></div>`;
      function payFields(){
        const f=$("#payFields");
        if(state.payMethod==="card"){
          f.innerHTML=`<div class="field"><label class="f" for="cardNum">Card number</label><input id="cardNum" inputmode="numeric"><div class="err" id="cardNumErr"></div></div>
          <div class="grid g2"><div class="field"><label class="f" for="cardExp">Expiry (MM/YY)</label><input id="cardExp"><div class="err" id="cardExpErr"></div></div>
          <div class="field"><label class="f" for="cardCvc">CVC</label><input id="cardCvc" inputmode="numeric" maxlength="4"><div class="err" id="cardCvcErr"></div></div></div>`;
        }else{
          const name=state.payMethod==="bkash"?"bKash":"Nagad";
          f.innerHTML=`<div class="field"><label class="f" for="walletNum">${name} account number</label><input id="walletNum"><div class="err" id="walletErr"></div></div>
          <p class="small muted">We will send a payment request to this ${name} account. Approve it with your PIN to confirm.</p>`;
        }
      }
      payFields();
      $$("#payTabs button").forEach(b=>b.onclick=()=>{state.payMethod=b.dataset.pay;$$("#payTabs button").forEach(x=>x.classList.toggle("on",x===b));payFields()});
      $$("input[name=payNow]").forEach(r=>r.onchange=()=>{state.payNow=r.value;render()});
      $("#bkBack2").onclick=()=>{state.step=2;render()};
      $("#bkPay").onclick=()=>{
        let ok=fieldErr("bkTermsErr",$("#bkTerms").checked?"":"Please agree to the cancellation policy and terms.");
        if(state.payMethod==="card"){
          const num=$("#cardNum").value.replace(/\s/g,"");
          ok=fieldErr("cardNumErr",/^\d{15,16}$/.test(num)?"":"Enter a valid 15–16 digit card number.")&&ok;
          const exp=$("#cardExp").value.trim();const m=exp.match(/^(\d{2})\/(\d{2})$/);
          let expOk=false;if(m){const mm=+m[1],yy=2000+ +m[2];const now=new Date();expOk=mm>=1&&mm<=12&&(yy>now.getFullYear()||(yy===now.getFullYear()&&mm>=now.getMonth()+1))}
          ok=fieldErr("cardExpErr",expOk?"":"Enter a future expiry date as MM/YY.")&&ok;
          ok=fieldErr("cardCvcErr",/^\d{3,4}$/.test($("#cardCvc").value.trim())?"":"Enter the 3–4 digit CVC.")&&ok;
        }else{
          ok=fieldErr("walletErr",validMobile($("#walletNum").value)?"":"Enter a valid "+(state.payMethod==="bkash"?"bKash":"Nagad")+" number.")&&ok;
        }
        if(!ok){toast("Please fix the highlighted fields.");return}
        const t2=totals();
        const ref="TB-"+Array.from({length:6},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*32)]).join("");
        const booking={ref,tripId:a.id,tripName:a.name,date:state.date,travellers:state.travellers,
          lead:state.lead,extras:[...state.extras],promo:state.promo,total:t2.total,paid:t2.dueNow,balance:t2.balance,
          payMethod:state.payMethod,status:"Confirmed",guide:state.guide,bookedOn:todayISO(),
          points:Math.floor(t2.total/100)};
        const all=bookings();all.push(booking);store.set("tb_bookings",all);
        if(u){const us=users();const me=us.find(x=>x.email===u.email);if(me){me.points=(me.points||0)+booking.points;saveUsers(us)}}
        store.set("tb_guide_request",null);
        state.booking=booking;state.step=4;render();window.scrollTo({top:0,behavior:"smooth"});
        toast("Booking confirmed — "+ref);
      };
    }
    else if(state.step===4){
      const b=state.booking;
      wrap.innerHTML=stepsHTML()+`<div class="ticket" style="max-width:760px;margin:0 auto">
      <div class="eyebrow">Booking confirmed 🎉</div><h2>See you at the trailhead, ${esc(b.lead.name.split(" ")[0])}!</h2>
      <p>Your reference is</p><p class="ref">${b.ref}</p>
      <table class="plain">
      <tr><td>Adventure</td><td><b>${esc(b.tripName)}</b></td></tr>
      <tr><td>Departure</td><td>${fmtDate(b.date)} · ${b.travellers} traveller${b.travellers>1?"s":""}</td></tr>
      <tr><td>Meeting point</td><td>${esc(a.meeting)}</td></tr>
      ${b.guide?`<tr><td>Guide requested</td><td>${esc(b.guide)} (we will confirm by email)</td></tr>`:""}
      <tr><td>Total</td><td>${taka(b.total)}</td></tr>
      <tr><td>Paid today (${b.payMethod})</td><td><b>${taka(b.paid)}</b></td></tr>
      ${b.balance?`<tr><td>Balance due</td><td>${taka(b.balance)} by ${fmtDate(todayISO(Math.max(0,daysUntil(b.date)-7)))}</td></tr>`:""}
      <tr><td>TrailPoints earned</td><td>+${b.points} points</td></tr></table>
      <p class="muted">A confirmation with your packing list and guide's phone number is on its way to <b>${esc(b.lead.email)}</b>. Keep your reference handy — you can reschedule or cancel anytime from Manage Booking.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap" class="no-print">
        <button class="btn green" onclick="window.print()" type="button">Print confirmation</button>
        <a class="btn ghost" href="manage.html?ref=${b.ref}">Manage this booking</a>
        <a class="btn ghost" href="adventures.html">Browse more adventures</a></div></div>`;
    }
  }
  render();
}

/* ---------- manage ---------- */
function initManage(){
  const q=new URLSearchParams(location.search);
  if(q.get("ref"))$("#mRef").value=q.get("ref");
  const u=currentUser();if(u)$("#mEmail").value=u.email;
  function show(b){
    const a=adv(b.tripId);const days=daysUntil(b.date);const pct=refundPct(days);
    const refund=Math.round(b.paid*pct/100);
    const deps=a?departures(a).filter(d=>d.date!==b.date):[];
    $("#manageResult").innerHTML=`<div class="ticket">
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><span class="ref">${b.ref}</span>
    <span class="tag ${b.status==="Confirmed"?"green":"ember"}">${b.status}</span></div>
    <table class="plain">
    <tr><td>Adventure</td><td><b>${esc(b.tripName)}</b></td></tr>
    <tr><td>Departure</td><td>${fmtDate(b.date)} (${days>=0?"in "+days+" days":"departed"})</td></tr>
    <tr><td>Travellers</td><td>${b.travellers} · Lead: ${esc(b.lead.name)}</td></tr>
    <tr><td>Total / paid</td><td>${taka(b.total)} / ${taka(b.paid)}${b.balance?" · balance "+taka(b.balance):""}</td></tr>
    ${b.guide?`<tr><td>Guide requested</td><td>${esc(b.guide)}</td></tr>`:""}
    </table>
    ${b.status==="Confirmed"?`
    <h3 style="margin-top:20px">Reschedule departure</h3>
    <p class="muted small">${days>=14?"Free date change — you are more than 14 days out.":"Date changes inside 14 days carry a ৳1,000 fee, added to your balance."}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><select id="reschedDate" style="flex:1;min-width:220px">
      ${deps.map(d=>`<option value="${d.date}">${fmtDate(d.date)} — ${d.seats} seats left</option>`).join("")}</select>
      <button class="btn green" id="reschedBtn" type="button">Reschedule</button></div>
    <h3 style="margin-top:24px">Cancel booking</h3>
    <p class="muted small">Cancelling ${days} days before departure refunds <b>${pct}%</b> of what you have paid: <b>${taka(refund)}</b> back to your ${b.payMethod} account within 5 working days.</p>
    <button class="btn danger" id="cancelBtn" type="button">Cancel &amp; refund ${taka(refund)}</button>`
    :`<p class="muted">This booking was cancelled${b.refund!==undefined?" with a refund of "+taka(b.refund):""}. We hope to see you on another trail soon.</p>
    <a class="btn green" href="adventures.html">Browse adventures</a>`}
    </div>`;
    const rb=$("#reschedBtn");
    if(rb)rb.onclick=()=>{
      const nd=$("#reschedDate").value;const fee=days>=14?0:1000;
      const all=bookings();const bk=all.find(x=>x.ref===b.ref);
      bk.date=nd;if(fee){bk.total+=fee;bk.balance+=fee}
      store.set("tb_bookings",all);
      toast("Rescheduled to "+fmtDate(nd)+(fee?" (৳1,000 fee added to balance)":" — no fee"));
      show(bk);};
    const cb=$("#cancelBtn");
    if(cb)cb.onclick=()=>{
      modal(`<h2>Cancel ${b.ref}?</h2><p>You will receive a refund of <b>${taka(refund)}</b> (${pct}% of ${taka(b.paid)} paid) to your ${b.payMethod} account within 5 working days. This cannot be undone.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn danger" id="confirmCancel" type="button">Yes, cancel booking</button>
      <button class="btn ghost" onclick="closeModal()" type="button">Keep my trip</button></div>`);
      $("#confirmCancel").onclick=()=>{
        const all=bookings();const bk=all.find(x=>x.ref===b.ref);
        bk.status="Cancelled";bk.refund=refund;bk.balance=0;
        store.set("tb_bookings",all);closeModal();toast("Booking cancelled — refund of "+taka(refund)+" on its way.");show(bk);};
    };
  }
  $("#lookupForm").onsubmit=e=>{e.preventDefault();
    const ref=$("#mRef").value.trim().toUpperCase(),email=$("#mEmail").value.trim().toLowerCase();
    if(!/^TB-[A-Z0-9]{6}$/.test(ref)){fieldErr("mErr","Enter your reference like TB-XXXXXX.");return}
    if(!validEmail(email)){fieldErr("mErr","Enter the email used at booking.");return}
    const b=bookings().find(x=>x.ref===ref&&x.lead.email===email);
    if(!b){fieldErr("mErr","No booking found with that reference and email. Check both and try again.");$("#manageResult").innerHTML="";return}
    fieldErr("mErr","");show(b);toast("Booking found: "+ref)};
  if(q.get("ref")&&u)$("#lookupForm").requestSubmit();
}

/* ---------- guides ---------- */
function initGuides(){
  const cats=["All guides",...new Set(GUIDES.flatMap(g=>g.spec))];
  $("#guideTabs").innerHTML=cats.map((c,i)=>`<button type="button" data-cat="${c}" class="${i===0?"on":""}">${c}</button>`).join("");
  function render(cat){
    const list=cat==="All guides"?GUIDES:GUIDES.filter(g=>g.spec.includes(cat));
    $("#guideGrid").innerHTML=list.map(guideCard).join("");bindGuides($("#guideGrid"));
  }
  $$("#guideTabs button").forEach(b=>b.onclick=()=>{$$("#guideTabs button").forEach(x=>x.classList.toggle("on",x===b));render(b.dataset.cat)});
  render("All guides");
}

/* ---------- dashboard ---------- */
function tierOf(points){return points>=5000?{name:"Summit",next:null,floor:5000}:points>=2000?{name:"Trailblazer",next:5000,floor:2000}:{name:"Explorer",next:2000,floor:0}}
function initDashboard(){
  const u=currentUser();
  if(!u){location.href="login.html?next=dashboard.html";return}
  const my=bookings().filter(b=>b.lead.email===u.email);
  const wish=wishlist().map(adv).filter(Boolean);
  const points=u.points||0,tier=tierOf(points);
  const pct=tier.next?Math.min(100,Math.round((points-tier.floor)/(tier.next-tier.floor)*100)):100;
  const alerts=store.get("tb_alerts_"+u.email,{});
  const savedTravellers=store.get("tb_travellers_"+u.email,[]);
  $("#dashWrap").innerHTML=`
  <div class="grid g3">
    <div class="card pad"><div class="eyebrow">TrailPoints</div><div class="price" style="font-size:2.2rem">${points.toLocaleString()} pts</div>
      <p class="muted small"><b>${tier.name}</b> tier · worth ${taka(Math.floor(points/100)*100)} off a future booking</p>
      <div class="progress"><i style="width:${pct}%"></i></div>
      <p class="small muted">${tier.next?`${(tier.next-points).toLocaleString()} points to ${tier.next===5000?"Summit":"Trailblazer"}`:"Top tier reached — enjoy the summit perks!"}</p></div>
    <div class="card pad"><div class="eyebrow">Bookings</div><div class="price" style="font-size:2.2rem">${my.filter(b=>b.status==="Confirmed").length}</div>
      <p class="muted small">upcoming confirmed trip${my.filter(b=>b.status==="Confirmed").length===1?"":"s"} · ${my.length} total bookings</p>
      <a class="btn sm green" href="adventures.html">Plan the next one</a></div>
    <div class="card pad"><div class="eyebrow">Wishlist</div><div class="price" style="font-size:2.2rem">${wish.length}</div>
      <p class="muted small">adventure${wish.length===1?"":"s"} saved for later</p>
      <a class="btn sm ghost" href="adventures.html">Keep exploring</a></div>
  </div>
  <h2 style="margin-top:40px">My bookings</h2>
  ${my.length?`<div class="card pad"><table class="plain"><thead><tr><th>Reference</th><th>Adventure</th><th>Departure</th><th>Status</th><th>Total</th><th></th></tr></thead>
    <tbody>${my.map(b=>`<tr><td><b>${b.ref}</b></td><td>${esc(b.tripName)}</td><td>${fmtDate(b.date)}</td>
    <td><span class="tag ${b.status==="Confirmed"?"green":"ember"}">${b.status}</span></td><td>${taka(b.total)}</td>
    <td><a class="btn sm ghost" href="manage.html?ref=${b.ref}">Manage</a></td></tr>`).join("")}</tbody></table></div>`
    :`<div class="card pad"><p class="muted">No bookings yet — the trails are waiting.</p><a class="btn" href="adventures.html">Browse adventures</a></div>`}
  <h2 style="margin-top:40px">My wishlist</h2>
  ${wish.length?`<div class="grid g3">${wish.map(a=>advCard(a)).join("")}</div>`
    :`<div class="card pad"><p class="muted">Tap the heart on any adventure to save it here.</p><a class="btn ghost" href="adventures.html">Find adventures</a></div>`}
  <div class="grid g2" style="margin-top:40px;align-items:start">
    <div class="formcard"><h3>Saved travellers</h3>
      <div id="travList">${savedTravellers.length?savedTravellers.map((t,i)=>`<p style="display:flex;justify-content:space-between;gap:10px"><span><b>${esc(t.name)}</b> <span class="muted small">age ${t.age}</span></span><button class="btn sm ghost" data-del-trav="${i}" type="button">Remove</button></p>`).join(""):'<p class="muted small">Add family and friends to speed up checkout.</p>'}</div>
      <form id="travForm"><div class="grid g2">
        <div class="field"><label class="f" for="tName">Name</label><input id="tName"></div>
        <div class="field"><label class="f" for="tAge">Age</label><input id="tAge" type="number" min="1" max="100"></div></div>
        <div class="err" id="travErr"></div><button class="btn sm green" type="submit">Add traveller</button></form></div>
    <div class="formcard"><h3>Price-drop alerts</h3>
      <p class="muted small">We email you when a watched adventure drops in price or a new departure opens.</p>
      ${ADVENTURES.slice(0,6).map(a=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid var(--line)">
        <span><b>${esc(a.name)}</b><br><span class="muted small">${taka(a.price)} · next ${fmtDate(nextDep(a).date)}</span></span>
        <span class="switch"><input type="checkbox" data-alert="${a.id}" ${alerts[a.id]?"checked":""} aria-label="Price alert for ${esc(a.name)}"><i></i></span></div>`).join("")}
    </div>
  </div>
  <div class="formcard" style="margin-top:24px;max-width:640px"><h3>Profile</h3>
    <form id="profileForm"><div class="grid g2">
      <div class="field"><label class="f" for="pName">Full name</label><input id="pName" value="${esc(u.name)}"><div class="err" id="pNameErr"></div></div>
      <div class="field"><label class="f" for="pPhone">Mobile</label><input id="pPhone" value="${esc(u.phone||"")}"><div class="err" id="pPhoneErr"></div></div></div>
      <div class="field"><label class="f" for="pEmail">Email (login)</label><input id="pEmail" value="${esc(u.email)}" disabled></div>
      <button class="btn green" type="submit">Save profile</button></form></div>`;
  bindWish();
  $$("[data-del-trav]").forEach(b=>b.onclick=()=>{
    const list=store.get("tb_travellers_"+u.email,[]);list.splice(+b.dataset.delTrav,1);
    store.set("tb_travellers_"+u.email,list);toast("Traveller removed");initDashboard();});
  $("#travForm").onsubmit=e=>{e.preventDefault();
    const name=$("#tName").value.trim(),age=+$("#tAge").value;
    if(name.length<3||!(age>=1&&age<=100)){fieldErr("travErr","Enter a name and a valid age.");return}
    fieldErr("travErr","");const list=store.get("tb_travellers_"+u.email,[]);list.push({name,age});
    store.set("tb_travellers_"+u.email,list);toast(name+" added to saved travellers");initDashboard();};
  $$("[data-alert]").forEach(cb=>cb.onchange=()=>{
    const al=store.get("tb_alerts_"+u.email,{});al[cb.dataset.alert]=cb.checked;
    store.set("tb_alerts_"+u.email,al);
    toast(cb.checked?"Price-drop alert on for "+adv(cb.dataset.alert).name:"Alert turned off");});
  $("#profileForm").onsubmit=e=>{e.preventDefault();let ok=true;
    ok=fieldErr("pNameErr",$("#pName").value.trim().length>=3?"":"Enter your full name.")&&ok;
    ok=fieldErr("pPhoneErr",validMobile($("#pPhone").value)?"":"Enter a valid Bangladeshi mobile number.")&&ok;
    if(!ok)return;
    const us=users();const me=us.find(x=>x.email===u.email);
    me.name=$("#pName").value.trim();me.phone=$("#pPhone").value.trim();saveUsers(us);
    toast("Profile saved");setTimeout(()=>location.reload(),700);};
}

/* ---------- auth pages ---------- */
function initLogin(){
  $("#loginForm").onsubmit=async e=>{e.preventDefault();
    const email=$("#lEmail").value.trim().toLowerCase(),pw=$("#lPw").value;
    let ok=fieldErr("lEmailErr",validEmail(email)?"":"Enter a valid email address.");
    ok=fieldErr("lPwErr",pw?"":"Enter your password.")&&ok;
    if(!ok)return;
    const u=users().find(x=>x.email===email);
    if(!u){fieldErr("lEmailErr","No account found with this email. Create one below.");return}
    const h=await hashPw(pw,u.salt);
    if(h!==u.hash){fieldErr("lPwErr","Incorrect password. Try again or reset it below.");return}
    store.set("tb_session",email);toast("Welcome back, "+u.name.split(" ")[0]+"!");
    const next=new URLSearchParams(location.search).get("next");
    setTimeout(()=>location.href=next||"dashboard.html",600);};
}
function initSignup(){
  $("#signupForm").onsubmit=async e=>{e.preventDefault();
    const name=$("#sName").value.trim(),email=$("#sEmail").value.trim().toLowerCase(),phone=$("#sPhone").value.trim(),
      pw=$("#sPw").value,pw2=$("#sPw2").value,q=$("#sQ").value,ans=$("#sA").value.trim();
    let ok=true;
    ok=fieldErr("sNameErr",name.length>=3?"":"Enter your full name.")&&ok;
    ok=fieldErr("sEmailErr",validEmail(email)?"":"Enter a valid email address.")&&ok;
    ok=fieldErr("sPhoneErr",validMobile(phone)?"":"Enter a valid Bangladeshi mobile number.")&&ok;
    ok=fieldErr("sPwErr",pw.length>=8?"":"Password must be at least 8 characters.")&&ok;
    ok=fieldErr("sPw2Err",pw===pw2?"":"Passwords do not match.")&&ok;
    ok=fieldErr("sQErr",q?"":"Choose a security question for password resets.")&&ok;
    ok=fieldErr("sAErr",ans.length>=2?"":"Enter your answer — you will need it to reset your password.")&&ok;
    ok=fieldErr("sTermsErr",$("#sTerms").checked?"":"Please agree to the booking terms.")&&ok;
    if(!ok){toast("Please fix the highlighted fields.");return}
    if(users().some(x=>x.email===email)){fieldErr("sEmailErr","An account with this email already exists. Log in instead.");return}
    const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
    const hash=await hashPw(pw,salt);
    const ansHash=await hashPw(ans.toLowerCase(),salt);
    const us=users();us.push({name,email,phone,salt,hash,question:q,ansHash,points:500,created:todayISO()});saveUsers(us);
    store.set("tb_session",email);
    toast("Account created — 500 TrailPoints added. Welcome, "+name.split(" ")[0]+"!");
    setTimeout(()=>location.href="dashboard.html",700);};
}
function initForgot(){
  let target=null;
  $("#forgotStep1").onsubmit=e=>{e.preventDefault();
    const email=$("#fEmail").value.trim().toLowerCase();
    if(!validEmail(email)){fieldErr("fEmailErr","Enter a valid email address.");return}
    target=users().find(x=>x.email===email);
    if(!target){fieldErr("fEmailErr","No account found with this email.");return}
    fieldErr("fEmailErr","");
    $("#fQuestion").textContent="Security question: "+target.question;
    $("#forgotStep1").style.display="none";$("#forgotStep2").style.display="block";};
  $("#forgotStep2").onsubmit=async e=>{e.preventDefault();if(!target)return;
    const ans=$("#fAnswer").value.trim().toLowerCase(),pw=$("#fNewPw").value,pw2=$("#fNewPw2").value;
    const ansHash=await hashPw(ans,target.salt);
    let ok=fieldErr("fAnswerErr",ansHash===target.ansHash?"":"That answer does not match our records.");
    ok=fieldErr("fNewPwErr",pw.length>=8?"":"Password must be at least 8 characters.")&&ok;
    ok=fieldErr("fNewPw2Err",pw===pw2?"":"Passwords do not match.")&&ok;
    if(!ok)return;
    const us=users();const me=us.find(x=>x.email===target.email);
    me.salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
    me.hash=await hashPw(pw,me.salt);
    me.ansHash=await hashPw(ans,me.salt);
    saveUsers(us);
    toast("Password reset — log in with your new password.");
    setTimeout(()=>location.href="login.html",800);};
}

/* ---------- contact / faq / pricing ---------- */
function initContact(){
  const q=new URLSearchParams(location.search);
  const guide=q.get("guide")||store.get("tb_guide_request",null);
  if(q.get("topic")==="guide"||guide){$("#cTopic").value="Guide request";
    if(guide)$("#cMsg").value="Hi TrailBlaze team, I would love "+guide+" to guide my trip. Please let me know their availability.";}
  if(q.get("topic")==="private"){$("#cTopic").value="Private departure";
    $("#cMsg").value="Hi TrailBlaze team, I am interested in a private departure. Here are my dates and group size:";}
  const u=currentUser();if(u){$("#cName").value=u.name;$("#cEmail").value=u.email;$("#cPhone").value=u.phone||""}
  $("#contactForm").onsubmit=e=>{e.preventDefault();let ok=true;
    ok=fieldErr("cNameErr",$("#cName").value.trim().length>=3?"":"Enter your name.")&&ok;
    ok=fieldErr("cEmailErr",validEmail($("#cEmail").value.trim())?"":"Enter a valid email so we can reply.")&&ok;
    const phone=$("#cPhone").value.trim();
    ok=fieldErr("cPhoneErr",!phone||validMobile(phone)?"":"Enter a valid Bangladeshi mobile number.")&&ok;
    ok=fieldErr("cMsgErr",$("#cMsg").value.trim().length>=10?"":"Tell us a little more (at least 10 characters).")&&ok;
    if(!ok){toast("Please fix the highlighted fields.");return}
    const msgs=store.get("tb_messages",[]);
    msgs.push({name:$("#cName").value.trim(),email:$("#cEmail").value.trim(),phone,topic:$("#cTopic").value,msg:$("#cMsg").value.trim(),at:todayISO()});
    store.set("tb_messages",msgs);e.target.reset();
    toast("Message sent — a guide will reply within one working day.");};
}
function initFaq(){
  const faqs=[
  ["How fit do I need to be?","Each trip page lists its difficulty and a plain-English fitness note. Easy trips suit most people; Challenging and Expert treks (Keokradong, Nafakhum) need regular hill walking. If you are unsure, message us — we would rather match you to the right trip than watch you suffer."],
  ["What is included in the price?","Guides, listed transport and boats, accommodation on multi-day trips, meals described in the itinerary, activity gear, permits and entry fees. Not included: travel to the meeting point, personal insurance, tips and personal snacks. The full list is on every trip page."],
  ["How does the deposit work?","Pay 30% to secure your place by bKash, Nagad or card, or pay in full. The balance is due 7 days before departure; we email a reminder with a payment link."],
  ["What is the cancellation policy?","Cancel 30+ days before departure for a 90% refund of what you paid, 14–29 days for 70%, 7–13 days for 50%, 3–6 days for 25%. Date changes are free up to 14 days before departure. Manage everything from the Manage Booking page with your reference."],
  ["What happens if weather cancels a trip?","Safety first, always. If we cancel for weather or river conditions you choose a free reschedule or a full refund. Paragliding is the most weather-sensitive — we confirm the evening before."],
  ["Can I book a private trip or bring a big group?","Yes. Any adventure can run privately for a supplement (৳6,000 for 1-day, ৳12,000 for multi-day). Groups of 4+ automatically save 5–15% at checkout. Corporate and school groups: contact us for a tailored plan."],
  ["Do you provide gear?","Activity gear (kayaks, rafts, helmets, life jackets, climbing kit) is included. Personal kit like boots, packs and poles can be rented at checkout or the meeting point — see the gear table on the Pricing page."],
  ["Is it safe? What about emergencies?","Guides are wilderness first-aid certified, carry radios and satellite messengers on remote routes, and check weather and river levels before departure. We collect an emergency contact at booking and recommend travel insurance, which you can add at checkout."],
  ["How do TrailPoints work?","Earn 1 point per ৳100 spent (more at higher tiers). 100 points = ৳100 off a future booking. Your balance and tier progress live on your dashboard."]];
  $("#faqWrap").innerHTML=faqs.map(([q,a])=>`<details class="faq"><summary>${q}</summary><p class="muted">${a}</p></details>`).join("")+
  `<div class="card pad" style="margin-top:20px"><h3>Still curious?</h3><p class="muted">A guide, not a call centre, answers our messages.</p><a class="btn green" href="contact.html">Contact us</a></div>`;
}
function initPricing(){
  $("#gearTable").innerHTML=GEAR.map(([n,p,note])=>`<tr><td><b>${n}</b></td><td>${p}</td><td class="muted">${note}</td></tr>`).join("");
  $("#calcTrip").innerHTML=ADVENTURES.map(a=>`<option value="${a.id}">${esc(a.name)} — ${taka(a.price)}</option>`).join("");
  function calc(){
    const a=adv($("#calcTrip").value);const n=Math.max(1,Math.min(30,+$("#calcSize").value||1));
    const disc=groupDiscount(n);const per=Math.round(a.price*(1-disc/100));
    $("#calcOut").textContent=taka(per)+" / person";
    $("#calcNote").textContent=disc?`Includes ${disc}% group discount · group total ${taka(per*n)}`:`Group total ${taka(per*n)} · add ${4-n} more traveller${4-n===1?"":"s"} for 5% off`;
    $("#calcBook").href="booking.html?id="+a.id+"&travellers="+Math.min(n,a.group);
    $("#calcBook").textContent="Book "+a.name;
  }
  $("#calcTrip").onchange=calc;$("#calcSize").oninput=calc;calc();
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded",()=>{
  chrome();
  const page=document.body.dataset.page;
  ({home:initHome,adventures:initAdventures,adventure:initAdventure,booking:initBooking,manage:initManage,
    guides:initGuides,dashboard:initDashboard,login:initLogin,signup:initSignup,forgot:initForgot,
    contact:initContact,faq:initFaq,pricing:initPricing}[page]||(()=>{}))();
});
