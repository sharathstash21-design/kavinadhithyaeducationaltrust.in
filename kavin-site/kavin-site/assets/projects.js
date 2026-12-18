// ===== EDIT DATA HERE ONLY. Add or change rows; charts update automatically. =====
const PROJECTS=[
  {scheme:"PMKVY",year:2015,target:420},
  {scheme:"PMKVY",year:2016,target:600},
  {scheme:"PMKVY",year:2016,target:150},
  {scheme:"Smarth",year:2022,target:300},
  {scheme:"Smarth",year:2023,target:400},
  {scheme:"Smarth",year:2024,target:800},
  {scheme:"Smarth",year:2025,target:300},
  {scheme:"TNSDC",year:2023,target:90},
  {scheme:"CSR",year:2020,target:1000,note:"Infosys"},
  {scheme:"CSR",year:2021,target:2000},
  {scheme:"CSR",year:2024,target:2000}
];
(()=>{
  const COLORS={PMKVY:"#1f5fbf",Smarth:"#0e2a47",TNSDC:"#2f8f6b",CSR:"#d98e04"};
  const fmt=n=>n.toLocaleString("en-IN");
  const schemes=[...new Set(PROJECTS.map(p=>p.scheme))];
  let active="All";
  // scheme summary cards
  document.getElementById("sum").innerHTML=schemes.map(s=>{const r=PROJECTS.filter(p=>p.scheme===s);const t=r.reduce((a,p)=>a+p.target,0);const ys=r.map(p=>p.year);const mn=Math.min(...ys),mx=Math.max(...ys);
   return `<div class="card" style="border-top:5px solid ${COLORS[s]}"><span class="tag">${mn===mx?mn:`${mn} to ${mx}`}</span><h3>${s}</h3><p style="font-size:2rem;font-weight:700;color:var(--ink);font-family:'Bricolage Grotesque'">${fmt(t)}</p><p>${r.length} project ${r.length>1?"years":"year"}, candidates targeted</p></div>`}).join("");
  // year column chart
  const years={};PROJECTS.forEach(p=>years[p.year]=(years[p.year]||0)+p.target);
  const max=Math.max(...Object.values(years));
  document.getElementById("cols").innerHTML=Object.keys(years).sort().map(y=>`<div class="col"><span>${fmt(years[y])}</span><i style="height:${Math.max(6,years[y]/max*100)}%"></i><b>${y}</b></div>`).join("");
  // filter + bars
  const flt=document.getElementById("flt");
  flt.innerHTML=["All",...schemes].map(s=>`<button class="chip" aria-pressed="${s==="All"}" data-s="${s}">${s}</button>`).join("");
  flt.onclick=e=>{const b=e.target.closest("button");if(!b)return;active=b.dataset.s;flt.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};
  function draw(){const rows=PROJECTS.filter(p=>active==="All"||p.scheme===active).sort((a,b)=>a.year-b.year);const m=Math.max(...rows.map(p=>p.target));
   document.getElementById("bars").innerHTML=rows.map(p=>`<div class="brow"><div class="bl"><strong>${p.scheme}</strong> ${p.year}${p.note?" ("+p.note+")":""}</div><div class="bt"><i style="width:${p.target/m*100}%;background:${COLORS[p.scheme]}"></i></div><div class="bv">${fmt(p.target)}</div></div>`).join("")}
  draw();
})();
