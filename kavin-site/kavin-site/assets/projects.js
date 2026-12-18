// Edit the PROJECTS array only.
const PROJECTS=[
  {tag:"2015 – 2016",title:"PMKVY",detail:"Target: 2015 – 420, 2016 – 600",img:"assets/img/certificate-ceremony.webp",alt:"Certificate distribution ceremony for free vocational skill training"},
  {tag:"2022 – 2025",title:"Smarth",detail:"Target: 2022 – 300, 2023 – 400, 2024 – 800, 2025 – 300",img:"assets/img/trainee-batch.webp",alt:"Batch of skill training candidates with instructors"},
  {tag:"2016 & 2023",title:"TNSDC and PMKVY",detail:"Target: 2016 (PMKVY) – 150, 2023 (TNSDC) – 90",img:"assets/img/skill-classroom.webp",alt:"Youth computer and office skill training classroom session"},
  {tag:"2020 – 2024",title:"CSR",detail:"Target: 2020 (Infosys) – 1,000, 2021 – 2,000, 2024 – 2,000",img:"assets/img/vocational-workshop.webp",alt:"Hands-on vocational training workshop led by an instructor"}
];
(()=>{
  const grid=document.getElementById("projects-grid");
  if(!grid)return;
  grid.replaceChildren(...PROJECTS.map(p=>{
    const card=document.createElement("article");card.className="card";
    if(p.img){
      const img=document.createElement("img");img.className="thumb";img.src=p.img;img.alt=p.alt||p.title;img.loading="lazy";
      card.append(img);
    }else{
      const ph=document.createElement("div");ph.className="ph";ph.textContent="Project photo";
      card.append(ph);
    }
    if(p.tag){const t=document.createElement("span");t.className="tag";t.textContent=p.tag;card.append(t)}
    const h=document.createElement("h3");h.textContent=p.title;
    const d=document.createElement("p");d.textContent=p.detail;
    card.append(h,d);
    return card;
  }));
})();
