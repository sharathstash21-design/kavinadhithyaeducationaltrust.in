// ===== EDIT ONLY THIS BLOCK =====
const CONFIG={
  name:"Kavin Adhithya Educational Trust",
  short:"KAET",
  whatsapp:"919543356320",          // country code + number, no + or spaces
  phone:"+91 95433 56320",
  email:"radiandharampuri@gmail.com",
  address:"77/C ASTC Nagar, Pennagaram Road, Dharmapuri, Tamil Nadu",
  mapEmbed:"https://www.google.com/maps?q=77C+ASTC+Nagar+Pennagaram+Road+Dharmapuri&output=embed",                      // paste Google Maps embed src here
  sheetUrl:""                       // paste Apps Script Web App URL here
};
// =================================
const pages=[["index.html","Home"],["about.html","About Us"],["projects.html","Previous Projects"],["gallery.html","Gallery"],["contact.html","Contact Us"]];
const cur=location.pathname.split("/").pop()||"index.html";
document.querySelector("header").innerHTML=`<div class="wrap"><a class="brand" href="index.html"><i>${CONFIG.short[0]}</i>${CONFIG.name}</a>
<button class="menu" aria-label="Menu" aria-expanded="false">Menu</button><nav>${pages.map(p=>`<a href="${p[0]}"${p[0]===cur?' aria-current="page"':""}>${p[1]}</a>`).join("")}<a class="btn" href="contact.html#apply">Enquire now</a></nav></div>`;
document.querySelector("footer").innerHTML=`<div class="wrap"><div><strong style="color:#fff">${CONFIG.name}</strong><br>${CONFIG.address}</div>
<div>${CONFIG.phone}<br><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></div><div>&copy; ${new Date().getFullYear()} ${CONFIG.name}<br><a href="privacy.html">Privacy Policy</a> &middot; <a href="terms.html">Terms of Use</a><br>Website by <a href="https://www.nuera.space">NUERA Digital</a></div></div>`;
document.querySelectorAll("[data-cinfo]").forEach(el=>{
  el.textContent="";
  const tel=document.createElement("a");tel.href=`tel:${CONFIG.phone.replace(/\s+/g,"")}`;tel.textContent=CONFIG.phone;
  const mail=document.createElement("a");mail.href=`mailto:${CONFIG.email}`;mail.textContent=CONFIG.email;
  el.append(document.createTextNode(CONFIG.address),document.createElement("br"),tel,document.createElement("br"),mail);
});
document.querySelectorAll(".mapbox").forEach(box=>{
  if(!CONFIG.mapEmbed)return;
  const ifr=document.createElement("iframe");
  ifr.src=CONFIG.mapEmbed;ifr.title=`${CONFIG.name} map`;ifr.loading="lazy";ifr.referrerPolicy="no-referrer-when-downgrade";
  box.replaceChildren(ifr);box.hidden=false;
});
const wa=document.createElement("a");wa.className="wa";wa.target="_blank";wa.rel="noopener";wa.setAttribute("aria-label","Chat on WhatsApp");
wa.href=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hello, I need details about your training programmes.")}`;
wa.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.800 13.500L3 21l4.700-1.200A9 9 0 1 0 12 3Z"/></svg>';
document.body.append(wa);
const m=document.querySelector(".menu");m.onclick=()=>{const n=document.querySelector("nav");m.setAttribute("aria-expanded",n.classList.toggle("open"))};
const f=document.getElementById("enquiry");
if(f)f.addEventListener("submit",async e=>{e.preventDefault();const out=document.getElementById("msg");
  if(f.website.value)return;                       // honeypot
  if(!CONFIG.sheetUrl){out.textContent="Form is not connected yet.";return}
  const b=f.querySelector("button");b.disabled=true;out.textContent="Sending...";
  try{await fetch(CONFIG.sheetUrl,{method:"POST",mode:"no-cors",body:new URLSearchParams(new FormData(f))});
    f.reset();out.textContent="Thank you. We will call you within 1 working day."}
  catch(_){out.textContent="Could not send. Please WhatsApp us instead."}
  b.disabled=false});
