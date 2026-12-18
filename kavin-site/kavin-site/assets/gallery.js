// ===== ADD PHOTOS HERE ONLY =====
// 1. Put image in assets/img/ (WebP, under 150 KB).  2. Add one line below.  3. Redeploy.
// cat must be one of: "Skill training","Radian IAS Academy","Events","CSR"
const PHOTOS=[
  {src:"assets/img/certificate-ceremony.webp", title:"TNSDC certificate distribution ceremony", cat:"Events"},
  {src:"assets/img/trainee-batch.webp", title:"Youth skill training batch", cat:"Skill training"},
  {src:"assets/img/skill-classroom.webp", title:"Classroom computer & office training", cat:"Skill training"},
  {src:"assets/img/soft-skills.webp", title:"Communication & interview preparation", cat:"Radian IAS Academy"},
  {src:"assets/img/vocational-workshop.webp", title:"Hands-on practical workbench training", cat:"Skill training"}
];
(()=>{
  const CATS=["Skill training","Radian IAS Academy","Events","CSR"];
  const list=PHOTOS.length?PHOTOS:CATS.flatMap(c=>[{title:"Photo coming soon",cat:c},{title:"Photo coming soon",cat:c}]);
  let cat="All";
  const g=document.getElementById("gal"),f=document.getElementById("gf"),lb=document.getElementById("lb");
  if(!g||!f||!lb)return;
  f.innerHTML=["All",...CATS].map(c=>`<button class="chip" aria-pressed="${c==="All"}" data-c="${c}">${c}</button>`).join("");
  f.onclick=e=>{const b=e.target.closest("button");if(!b)return;cat=b.dataset.c;f.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};
  function draw(){
    const matched=list.filter(p=>cat==="All"||p.cat===cat);
    const r=matched.length?matched:[{title:"Photo coming soon",cat}];
    g.innerHTML=r.map((p,i)=>p.src?`<button class="tile" type="button" data-i="${i}"><img loading="lazy" src="${p.src}" alt="${p.title}"><span>${p.title}</span></button>`:`<div class="tile ph0"><b>${p.cat}</b><span>${p.title}</span></div>`).join("");
    g.onclick=e=>{const t=e.target.closest(".tile[data-i]");if(!t)return;const p=r[t.dataset.i];lb.querySelector("img").src=p.src;lb.querySelector("img").alt=p.title;lb.querySelector("p").textContent=p.title;lb.hidden=false};
  }
  lb.onclick=e=>{if(e.target!==lb.querySelector("img"))lb.hidden=true};
  document.addEventListener("keydown",e=>{if(e.key==="Escape")lb.hidden=true});
  draw();
})();
