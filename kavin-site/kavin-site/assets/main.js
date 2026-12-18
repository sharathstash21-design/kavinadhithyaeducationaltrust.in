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
  social:{facebook:"",instagram:"",youtube:"",linkedin:""}, // paste social URLs when ready
  updates:[
    "Radian IAS Academy: Coaching for Group 1, Group 2, Group 4, Banking, Railway, PG TRB & TET",
    "Government Skill Training under PMKVY, Smarth & TNSDC — Enquire now",
    "7,000+ Candidates Trained | 11,200+ Students Coached | 7,321 Exam Results",
    "Dharmapuri Centre: 77/C ASTC Nagar, Pennagaram Road — Call +91 95433 56320"
  ]
};
// =================================
(()=>{
const pages=[["index.html","Home"],["about.html","About Us"],["projects.html","Previous Projects"],["gallery.html","Gallery"],["contact.html","Contact Us"]];
const cur=location.pathname.split("/").pop()||"index.html";
if(CONFIG.updates&&CONFIG.updates.length){
  const tk=document.createElement("div");tk.className="ticker";tk.setAttribute("aria-label","Latest updates");
  const track=CONFIG.updates.map(u=>`<span class="tk-item">${u}</span>`).join('<span class="tk-dot" aria-hidden="true"></span>');
  tk.innerHTML=`<div class="wrap tk-in"><span class="tk-lbl">Updates</span><div class="tk-view"><div class="tk-track">${track}<span class="tk-dot" aria-hidden="true"></span><span class="tk-dup" aria-hidden="true">${track}<span class="tk-dot"></span></span></div></div><button class="tk-x" type="button" aria-label="Hide updates">&times;</button></div>`;
  tk.querySelector(".tk-x").onclick=()=>tk.remove();
  document.body.prepend(tk);
}
document.querySelector("header").innerHTML=`<div class="wrap"><a class="brand" href="index.html"><i>${CONFIG.short[0]}</i>${CONFIG.name}</a>
<button class="menu" aria-label="Menu" aria-expanded="false">Menu</button><nav>${pages.map(p=>`<a href="${p[0]}"${p[0]===cur?' aria-current="page"':""}>${p[1]}</a>`).join("")}<button class="btn" type="button" id="enqBtn">Enquire now</button></nav></div>`;
const UI_ICONS={
  phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
};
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
const telHref=`tel:${CONFIG.phone.replace(/\s+/g,"")}`;
document.querySelector("footer").innerHTML=`<div class="wrap">
  <div class="ft-grid">
    <div>
      <div class="ft-title">${CONFIG.name}</div>
      <p class="ft-desc">Skill training, competitive exam coaching and placement support for youth in Tamil Nadu since 2015.</p>
      <div class="social" aria-label="Social media">${socHtml}</div>
    </div>
    <div>
      <div class="ft-head">Programmes</div>
      <ul class="ft-links">
        <li><a href="index.html#offer">Radian IAS Academy</a></li>
        <li><a href="projects.html">PMKVY &amp; Smarth Training</a></li>
        <li><a href="projects.html">TNSDC Skill Projects</a></li>
        <li><a href="projects.html">Corporate CSR Programmes</a></li>
      </ul>
    </div>
    <div>
      <div class="ft-head">Quick Links</div>
      <ul class="ft-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About Us</a></li>
        <li><a href="projects.html">Previous Projects</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html">Contact Us</a></li>
      </ul>
    </div>
    <div>
      <div class="ft-head">Contact</div>
      <ul class="ft-links">
        <li class="ft-citem">${UI_ICONS.phone}<a href="${telHref}">${CONFIG.phone}</a></li>
        <li class="ft-citem">${UI_ICONS.mail}<a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
        <li class="ft-citem">${UI_ICONS.pin}<span>${CONFIG.address}</span></li>
      </ul>
    </div>
  </div>
  <div class="ft-partner">
    <div class="ft-partner-left">
      <img src="https://assets.nuera.space/nuera-agency-full-logo.webp" alt="NUERA Digital" width="118" height="31" loading="lazy">
      <span class="ft-sep" aria-hidden="true"></span>
      <span>Digital &amp; Technology Partner</span>
    </div>
    <div class="ft-partner-right">
      <a href="mailto:hello@nuera.space">${UI_ICONS.mail}hello@nuera.space</a>
      <a href="tel:+919944152130">${UI_ICONS.phone}+91 99441 52130</a>
      <a class="ft-site" href="https://www.nuera.space" target="_blank" rel="noopener">nuera.space &#8599;</a>
    </div>
  </div>
  <div class="ft-bottom">
    <div>&copy; ${new Date().getFullYear()} ${CONFIG.name}. All rights reserved.</div>
    <div class="ft-legal"><a href="terms.html">Terms</a> &middot; <a href="privacy.html">Privacy Policy</a></div>
  </div>
</div>`;
const wa=document.createElement("a");wa.className="wa";wa.target="_blank";wa.rel="noopener";wa.setAttribute("aria-label","Chat on WhatsApp");
wa.href=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hello, I need details about your training programmes.")}`;
wa.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.55-3.7 8.24-8.24 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.75.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.17-.48-.29z"/></svg>';
document.body.append(wa);
const m=document.querySelector(".menu");m.onclick=()=>{const n=document.querySelector("nav");m.setAttribute("aria-expanded",n.classList.toggle("open"))};
const f=document.getElementById("enquiry");
async function sendEnquiry(form,out,buildPayload){
  if(form.website.value)return;                       // honeypot
  if(!CONFIG.sheetUrl){out.textContent="Form is not connected yet. Please WhatsApp us or call "+CONFIG.phone+".";return}
  const b=form.querySelector('button[type="submit"]');b.disabled=true;out.textContent="Sending...";
  try{await fetch(CONFIG.sheetUrl,{method:"POST",mode:"no-cors",body:buildPayload(form)});
    form.reset();out.textContent="Thank you. We will call you within 1 working day."}
  catch(_){out.textContent="Could not send. Please WhatsApp us instead."}
  b.disabled=false;
}
if(f)f.addEventListener("submit",e=>{e.preventDefault();sendEnquiry(f,document.getElementById("msg"),frm=>new URLSearchParams(new FormData(frm)))});
// Quick Enquiry popup modal
const qm=document.createElement("div");qm.className="qmodal";qm.hidden=true;qm.setAttribute("role","dialog");qm.setAttribute("aria-modal","true");qm.setAttribute("aria-labelledby","qtitle");
qm.innerHTML=`<div class="qbox"><button class="qclose" type="button" aria-label="Close">&times;</button><h2 id="qtitle">Quick Enquiry</h2><p class="lead">Share your course interest and we will call you back.</p>
<form id="qform" style="margin-top:16px"><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label>Course name<input name="course" placeholder="e.g. Group 4, Banking, PMKVY, Smarth" required></label>
<label>Mobile number<input name="phone" type="tel" autocomplete="tel" pattern="[0-9+ ]{10,14}" placeholder="+91 98765 43210" required></label>
<label>Remarks<textarea name="remarks" rows="3" placeholder="Questions or preferred batch timing"></textarea></label>
<button class="btn" type="submit">Send quick enquiry</button><p id="qmsg" role="status"></p></form></div>`;
document.body.append(qm);
const qf=document.getElementById("qform"),qout=document.getElementById("qmsg"),qBtn=document.getElementById("enqBtn");
function closeQ(){qm.hidden=true;qBtn&&qBtn.focus()}
if(qBtn)qBtn.onclick=()=>{document.querySelector("nav").classList.remove("open");m.setAttribute("aria-expanded","false");qm.hidden=false;qf.course.focus()};
qm.querySelector(".qclose").onclick=closeQ;
qm.onclick=e=>{if(e.target===qm)closeQ()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!qm.hidden)closeQ()});
qf.addEventListener("submit",e=>{
  e.preventDefault();
  sendEnquiry(qf,qout,frm=>{
    const d=new URLSearchParams();
    d.set("name","Quick Enquiry");d.set("phone",frm.phone.value.trim());d.set("email","");d.set("type","Quick Enquiry");
    const c=frm.course.value.trim(),r=frm.remarks.value.trim();
    d.set("message",`Course: ${c}${r?" | Remarks: "+r:""}`);
    return d;
  });
});
document.querySelectorAll(".mapbox").forEach(b=>{const q=encodeURIComponent(CONFIG.address);
  b.innerHTML=(CONFIG.mapEmbed?`<iframe title="Map to ${CONFIG.name}" loading="lazy" src="${CONFIG.mapEmbed}"></iframe>`:"")+`<p style="margin-top:10px"><a class="btn alt" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">Open in Google Maps</a></p>`});
document.querySelectorAll("[data-cinfo]").forEach(el=>{
  const row=(ico,label,val,href)=>{
    const item=document.createElement("div");item.className="cinfo-item";
    const badge=document.createElement("span");badge.className="cinfo-ico";badge.innerHTML=ico;
    const body=document.createElement("div");
    const lbl=document.createElement("span");lbl.className="cinfo-lbl";lbl.textContent=label;
    const node=document.createElement(href?"a":"span");node.className="cinfo-val";node.textContent=val;
    if(href)node.href=href;
    body.append(lbl,node);item.append(badge,body);return item;
  };
  el.replaceChildren(
    row(UI_ICONS.phone,"Mobile",CONFIG.phone,telHref),
    row(UI_ICONS.mail,"Email",CONFIG.email,`mailto:${CONFIG.email}`),
    row(UI_ICONS.pin,"Address",CONFIG.address,"")
  );
});
})();
