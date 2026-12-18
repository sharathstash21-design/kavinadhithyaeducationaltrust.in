// ===== EDIT ONLY THIS BLOCK =====
const CONFIG={
  name:"Kavin Adhithya Educational Trust",
  short:"KAET",
  whatsapp:"919543356320",          // country code + number, no + or spaces
  phone:"+91 95433 56320",
  email:"radiandharampuri@gmail.com",
  address:"77/C ASTC Nagar, Pennagaram Road, Dharmapuri, Tamil Nadu",
  mapEmbed:"https://www.google.com/maps?q=77C+ASTC+Nagar+Pennagaram+Road+Dharmapuri&output=embed",                      // paste Google Maps embed src here
  sheetUrl:"",                      // paste Apps Script Web App URL here
  social:{facebook:"",instagram:"",youtube:"",linkedin:""} // paste social URLs when ready
};
// =================================
const pages=[["index.html","Home"],["about.html","About Us"],["projects.html","Previous Projects"],["gallery.html","Gallery"],["contact.html","Contact Us"]];
const cur=location.pathname.split("/").pop()||"index.html";
document.querySelector("header").innerHTML=`<div class="wrap"><a class="brand" href="index.html"><i>${CONFIG.short[0]}</i>${CONFIG.name}</a>
<button class="menu" aria-label="Menu" aria-expanded="false">Menu</button><nav>${pages.map(p=>`<a href="${p[0]}"${p[0]===cur?' aria-current="page"':""}>${p[1]}</a>`).join("")}<a class="btn" href="contact.html#apply">Enquire now</a></nav></div>`;
const SOC_ICONS={
  facebook:['Facebook','M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z'],
  instagram:['Instagram','M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z'],
  youtube:['YouTube','M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z'],
  linkedin:['LinkedIn','M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z']
};
const socHtml=Object.entries(SOC_ICONS).map(([k,[label,d]])=>{
  const u=CONFIG.social&&CONFIG.social[k];
  return `<a href="${u||'#'}" aria-label="${label}"${u?' target="_blank" rel="noopener"':' onclick="return false" title="'+label+' link coming soon"'}>`+
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg></a>`;
}).join("");
document.querySelector("footer").innerHTML=`<div class="wrap"><div><strong style="color:#fff">${CONFIG.name}</strong><br>${CONFIG.address}<div class="social" aria-label="Social media">${socHtml}</div></div>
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
wa.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.55-3.7 8.24-8.24 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.75.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.17-.48-.29z"/></svg>';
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
