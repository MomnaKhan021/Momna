"use client";

import { useEffect } from "react";
import { Calendar } from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { skillGroups } from "@/data/skills";
import { asset, site } from "@/data/site";
import { submitForm } from "@/lib/submit";

/* The design's behaviour: project grid, booking steps, calendar and menu. */
function init(signal) {
/* ===== SETTINGS ===== */
const CONFIG={email:"connectwithmomna@gmail.com",whatsapp:"923002840087",video:site.video.src?asset(site.video.src):"",bookingLink:site.booking.url};
const PROJECTS=[{"n": "Eye of Love", "t": "Case study", "d": "Fragrance store with bundles, gift sets and a fragrance quiz.", "i": "https://www.eyeoflove.com/cdn/shop/files/3F6A6686.jpg?width=900", "u": "eyeoflove.com", "g": ["Shopify", "Bundles", "Product quiz"], "l": asset("/case-studies/eye-of-love/"), "a": "Read case study"}, {"n": "Nebuluxury", "t": "Case study", "d": "Custom popup, multiple product selection and subscriptions.", "i": "", "u": "", "g": ["Subscriptions", "Custom popup"], "l": asset("/case-studies/nebuluxury/"), "a": "Read case study"}, {"n": "BYEDIT", "t": "Case study", "d": "Product page redesign with Tabby instalment payments.", "i": "", "u": "", "g": ["Product page", "Tabby"], "l": asset("/case-studies/byedit/"), "a": "Read case study"}, {"n": "ETHNC", "t": "Case study", "d": "Collection page built in Shopify from a Figma design.", "i": "", "u": "", "g": ["Figma to Shopify"], "l": asset("/case-studies/ethnc/"), "a": "Read case study"}, {"n": "Image1993", "t": "Case study", "d": "Custom build on the Dawn 12 theme.", "i": "", "u": "", "g": ["Dawn theme", "Custom build"], "l": asset("/case-studies/image1993/"), "a": "Read case study"}, {"n": "BuyLarine", "t": "Case study", "d": "Custom newsletter module.", "i": "", "u": "", "g": ["Newsletter module"], "l": asset("/case-studies/buylarine/"), "a": "Read case study"}, {"n": "FitFuel", "t": "Live store", "d": "Live Shopify store.", "i": "https://image.thum.io/get/width/1200/crop/750/noanimate/https://fitfuel.ae/", "u": "fitfuel.ae", "g": ["Shopify"], "l": "https://fitfuel.ae/", "a": "Visit store"}, {"n": "Maju Superfoods", "t": "Live store", "d": "Live Shopify store.", "i": "https://image.thum.io/get/width/1200/crop/750/noanimate/https://majusuperfoods.com/", "u": "majusuperfoods.com", "g": ["Shopify"], "l": "https://majusuperfoods.com/", "a": "Visit store"}, {"n": "Playr Youth", "t": "Live store", "d": "Live Shopify store.", "i": "https://image.thum.io/get/width/1200/crop/750/noanimate/https://playryouth.com/", "u": "playryouth.com", "g": ["Shopify"], "l": "https://playryouth.com/", "a": "Visit store"}, {"n": "My Olivea", "t": "Live store", "d": "Live Shopify store.", "i": "https://image.thum.io/get/width/1200/crop/750/noanimate/https://www.myolivea.com/", "u": "myolivea.com", "g": ["Shopify"], "l": "https://www.myolivea.com/", "a": "Visit store"}, {"n": "Get Pure Filth", "t": "Live store", "d": "Live Shopify store.", "i": "https://image.thum.io/get/width/1200/crop/750/noanimate/https://www.getpurefilth.com/", "u": "getpurefilth.com", "g": ["Shopify"], "l": "https://www.getpurefilth.com/", "a": "Visit store"}, {"n": "SmileWhite UK", "t": "Live store", "d": "Live Shopify store.", "i": "https://image.thum.io/get/width/1200/crop/750/noanimate/https://www.smilewhite.co.uk/", "u": "smilewhite.co.uk", "g": ["Shopify"], "l": "https://www.smilewhite.co.uk/", "a": "Visit store"}];
const CLIENTS=["Nebuluxury", "BYEDIT", "ETHNC", "Image1993", "BuyLarine", "JoodLife", "Edgebaston", "FitFuel", "Maju Superfoods", "Playr Youth", "Eye of Love", "My Olivea", "Get Pure Filth", "BioLight Product", "SmileWhite UK", "Eman Labs", "Rhokea", "Alunia Jewellery", "Jade Supplements", "Yemat", "RemoBrush", "Greenhouse Girsthc", "Trueliene", "Metaboale", "TryPeptiques", "Iris Health", "Resilia", "TryVello", "Bata", "Thead & Motifs", "US Clothing", "Mumu Bath", "True Hair Growth"];
const TOOLS=Object.fromEntries(skillGroups.map(g=>[g.title,g.items]));
/* ===== end of settings ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const validEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
/* if a picture cannot load, show the name or initials instead */
const ph=$("#stage .ph");const noPhoto=()=>{const m=document.createElement("span");m.className="mono";m.textContent="MWK";ph.replaceWith(m)};
if(ph.complete&&!ph.naturalWidth)noPhoto();else ph.onerror=noPhoto;
const row=CLIENTS.map(c=>`<span>${esc(c)}</span>`).join("");$("#track").innerHTML=row+row;
$("#tools").innerHTML=Object.entries(TOOLS).map(([k,v])=>`<div class="card"><b>${k}</b>${v.map(t=>`<span class="tag">${t}</span>`).join("")}</div>`).join("");
let filter="All",all=false;
function drawProjects(){
  const list=PROJECTS.filter(p=>filter==="All"||p.t===filter),few=matchMedia("(max-width:620px)").matches?3:5,shown=all?list:list.slice(0,few);
  const box=$("#projects");box.className="show"+(all?"":" feat");
  box.innerHTML=shown.map((p,i)=>`<a class="card proj" href="${esc(p.l)}" target="_blank" rel="noopener"><div class="cover c${i%4}"><div class="win"><div class="wbar"><i></i><i></i><i></i><span>${esc(p.u||"case study")}</span></div><div class="wbody"><b>${esc(p.n)}</b><small>${p.t}</small></div>${p.i?`<img src="${esc(p.i)}" alt="" loading="lazy" onerror="this.remove()">`:""}</div><div class="ptags">${p.g.map(g=>`<span>${esc(g)}</span>`).join("")}</div></div><div class="pbody"><h3>${esc(p.n)}</h3><p>${esc(p.d)}</p><span class="go">${p.a} →</span></div></a>`).join("");
  const m=$("#more");m.hidden=list.length<=few;m.textContent=all?"Show fewer":`View all ${list.length} projects`;
}
$("#more").onclick=()=>{all=!all;drawProjects();if(!all)$("#work").scrollIntoView()};
$("#chips").innerHTML="";["All","Case study","Live store"].forEach((t,i)=>{const c=document.createElement("button");c.type="button";c.className="chip";c.textContent=["All work","Case studies","Live stores"][i];c.setAttribute("aria-pressed",i===0);c.onclick=()=>{$("#chips").querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===c));filter=t;all=false;drawProjects()};$("#chips").appendChild(c)});
drawProjects();addEventListener("resize",()=>{if(!all)drawProjects()},{signal});
if(CONFIG.video){$("#video").hidden=false;$("#video .screen").innerHTML=`<video controls playsinline preload="metadata" src="${esc(CONFIG.video)}"></video>`}
/* never says "sent" unless a form service confirms it */
async function deliver(box,subject,body){
  box.innerHTML='<p class="out">Sending…</p>';
  const result=await submitForm({subject,type:s.type,fields:{Name:s.name,Email:s.email,Store:s.store,URL:s.url,Details:body}});
  if(result==="sent"){box.innerHTML='<p class="out"><b>Sent.</b> I will reply by email.</p>';return}
  box.innerHTML=`<div class="out"><p><b>One more step: send your request.</b> Choose WhatsApp or email.</p><textarea class="in" readonly aria-label="Request text">${esc(body)}</textarea><div class="row"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(subject+"\n"+body)}">Send on WhatsApp</a><a class="btn ghost" href="mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Send by email</a></div><p style="margin:10px 0 0;font-size:13px">Email: ${esc(CONFIG.email)}</p></div>`;
}
/* one flow for audit and consultation */
const Q=[
 {k:"Conversion rate",q:"What is your store's conversion rate?",o:["Under 1%","1% to 2%","2% to 3%","Over 3%","I don't know"]},
 {k:"Monthly sales",q:"What are your monthly sales?",o:["Not selling yet","Under $5,000","$5,000 to $20,000","Over $20,000","Prefer not to say"]},
 {k:"Biggest problem",q:"What is hurting sales the most?",o:["Visitors, but few orders","Carts get abandoned","Order value is low","Site is slow or looks dated","Not enough traffic"]},
 {k:"Sales report",q:"How often do you review a sales and funnel report?",o:["Every week","Once a month","Rarely","We don't have one"]}];
const TIPS={"Visitors, but few orders":"Check product pages: offer, photos, reviews and the add to cart button.","Carts get abandoned":"Check shipping costs, express payment and recovery emails.","Order value is low":"Test bundles, upsells and a free shipping threshold.","Site is slow or looks dated":"Measure mobile speed, then review apps, images and theme code.","Not enough traffic":"Review search basics and landing pages before spending more on ads."};
let s={type:"",a:[],name:"",store:"",url:"",email:"",day:"",slot:"",time:null,step:0};
const wiz=$("#wiz"),TOTAL=7,validUrl=v=>/^(https?:\/\/)?[^\s\/]+\.[a-z]{2,}(\/\S*)?$/i.test(v);
const snapshot=()=>{const t=[TIPS[s.a[2]]];if(s.a[0]==="I don't know")t.push("Set up conversion tracking first, so changes can be measured.");if(s.a[3]==="Rarely"||s.a[3]==="We don't have one")t.push("Build a simple weekly sales and funnel report.");return t.filter(Boolean)};
function go(n){s.step=n;draw();const h=wiz.querySelector("h3");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}if(wiz.getBoundingClientRect().top<0)wiz.scrollIntoView()}
function draw(){
  const n=s.step,bar=`<div class="prog"><i style="width:${(n+1)/TOTAL*100}%"></i></div>`,back=n?'<button type="button" class="back">← Back</button>':"";
  if(n===0){wiz.innerHTML=bar+`<h3>What would you like to book?</h3><div class="opts"><button type="button" class="opt" data-v="Free store audit">Free store audit<small>We review your store together.</small></button><button type="button" class="opt" data-v="Consultation">Consultation<small>Talk through a project or a team need.</small></button></div>`}
  else if(n<=4){const q=Q[n-1];wiz.innerHTML=bar+`<span class="label">Question ${n} of 4 · ${q.k}</span><h3>${q.q}</h3><div class="opts">${q.o.map(o=>`<button type="button" class="opt" data-v="${o}" aria-pressed="${s.a[n-1]===o}">${o}</button>`).join("")}</div>${back}`}
  else if(n===5){wiz.innerHTML=bar+`<h3>Your store details</h3><form id="df" novalidate><div class="two"><label class="f">Store name<input class="in" name="store" value="${esc(s.store)}"></label><label class="f">Store URL<input class="in" name="url" inputmode="url" placeholder="yourstore.com" value="${esc(s.url)}"></label><label class="f">Your name<input class="in" name="name" autocomplete="name" value="${esc(s.name)}"></label><label class="f">Email<input class="in" name="email" type="email" autocomplete="email" value="${esc(s.email)}"></label></div><button class="btn">Choose a time →</button><p class="err" role="alert"></p></form>${back}`;
    $("#df").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);["store","url","name","email"].forEach(k=>s[k]=f.get(k).trim());
      const msg=!s.store?"Add your store name.":!validUrl(s.url)?"Add your store URL, such as yourstore.com.":!s.name?"Add your name.":!validEmail(s.email)?"Add a valid email.":"";
      if(msg){e.target.querySelector(".err").textContent=msg;return}go(6)}}
  else{wiz.innerHTML=bar+`<div class="snap"><b>Starting points for ${esc(s.store)}</b><ul>${snapshot().map(t=>`<li>${t}</li>`).join("")}</ul></div><h3>Pick a day and time</h3><p style="font-size:13px;color:var(--muted)">Times are in your time zone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}.</p><div class="cal"><div id="calendar"></div><div id="slots" role="group" aria-label="Times">Choose a weekday.</div></div><button type="button" class="btn" id="send">Request my ${s.type==="Consultation"?"consultation":"free audit"}</button><p class="err" role="alert"></p><div id="bout"></div>${back}`;
    calendar();if(s.day)pick(s.day,true);$("#send").onclick=send}
  wiz.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(n===0)s.type=b.dataset.v;else s.a[n-1]=b.dataset.v;go(n+1)});
  const bk=wiz.querySelector(".back");if(bk)bk.onclick=()=>go(n-1);
}
/* "Book a call" and "Get my free audit" buttons start at question 1 */
document.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",()=>{s.type=a.dataset.go==="audit"?"Free store audit":"Consultation";s.step=1;draw()},{signal}));

/* slots are set in Pakistan time (UTC+5) and shown in the visitor's time */
const SLOTS=[14,16,18,20];
const pad=n=>String(n).padStart(2,"0");
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=new Date(),first=new Date(today),last=new Date(today);first.setDate(first.getDate()+1);last.setDate(last.getDate()+60);
const isOpen=d=>d.getDay()%6!==0&&iso(d)>=iso(first)&&iso(d)<=iso(last);
function pick(day,keep){
  if(!isOpen(new Date(day+"T12:00:00")))return;
  if(!keep){s.slot="";s.time=null}s.day=day;
  document.querySelectorAll(".fc-daygrid-day").forEach(c=>c.classList.toggle("picked",c.dataset.date===day));
  const box=$("#slots");box.innerHTML="";
  SLOTS.forEach(h=>{const t=new Date(`${day}T${pad(h)}:00:00+05:00`),b=document.createElement("button");b.type="button";b.className="chip slot";
    b.textContent=t.toLocaleString([],{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});b.setAttribute("aria-pressed",b.textContent===s.slot);
    b.onclick=()=>{s.slot=b.textContent;s.time=t;box.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))};box.appendChild(b)});
}
function calendar(){
  if(true){
    new Calendar($("#calendar"),{plugins:[dayGridPlugin,interactionPlugin],initialView:"dayGridMonth",initialDate:s.day||first,height:"auto",firstDay:1,headerToolbar:{left:"title",right:"prev,next"},
      validRange:{start:iso(new Date(today.getFullYear(),today.getMonth(),1)),end:iso(new Date(last.getFullYear(),last.getMonth()+1,1))},
      dayCellClassNames:a=>[isOpen(a.date)?"open":"off",iso(a.date)===s.day?"picked":""],
      dayCellDidMount:a=>{if(!isOpen(a.date))return;a.el.tabIndex=0;a.el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(iso(a.date))}}},
      dateClick:a=>pick(a.dateStr)}).render();
  }else{
    $("#calendar").innerHTML=`<label class="f">Date (Monday to Friday)<input class="in" type="date" id="dfall" min="${iso(first)}" max="${iso(last)}" value="${s.day}"></label>`;
    $("#dfall").onchange=e=>pick(e.target.value);
  }
}
function send(){
  const err=wiz.querySelector(".err");
  if(!s.time){err.textContent="Choose a day and a time first.";return}err.textContent="";
  const body=`Booking: ${s.type}\nTime: ${s.slot} (${Intl.DateTimeFormat().resolvedOptions().timeZone})\nName: ${s.name}\nEmail: ${s.email}\nStore: ${s.store}\nURL: ${s.url}\n`+Q.map((q,i)=>`${q.k}: ${s.a[i]||"not answered"}`).join("\n");
  const stamp=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,""),end=new Date(+s.time+18e5);
  const g="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(s.type+" with Momna Waryam Khan")+"&dates="+stamp(s.time)+"/"+stamp(end)+(CONFIG.email?"&add="+encodeURIComponent(CONFIG.email):"");
  deliver($("#bout"),`${s.type}: ${s.store}`,body).then(()=>$("#bout").insertAdjacentHTML("beforeend",`<p style="margin-top:12px"><a href="${g}" target="_blank" rel="noopener">Add this time to Google Calendar</a>${CONFIG.bookingLink?` · <a href="${esc(CONFIG.bookingLink)}" target="_blank" rel="noopener">Confirm a live slot</a>`:""}</p>`));
}
draw();
const burger=$(".burger"),menu=$("#menu");
const setMenu=o=>{menu.classList.toggle("open",o);burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")};
burger.onclick=()=>setMenu(!menu.classList.contains("open"));
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false),{signal}));
addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open")){setMenu(false);burger.focus()}},{signal});
const seen=new Map(),watch=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.isIntersecting));$(".cta").hidden=[...seen.values()].some(Boolean)});
[$(".hero .row"),$("#book"),$("#contact")].forEach(el=>watch.observe(el));
return () => watch.disconnect();
}

export default function HomeScript() {
  useEffect(() => {
    const controller = new AbortController();
    const stop = init(controller.signal);
    return () => {
      controller.abort();
      stop();
    };
  }, []);
  return null;
}
