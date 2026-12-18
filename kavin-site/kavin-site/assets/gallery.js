// Add one line per photo. Shows placeholders until photos are added.
const GALLERY=[
  {src:"assets/img/certificate-ceremony.webp",caption:"Certificate distribution ceremony under Tamil Nadu skill development",tag:"Ceremony"},
  {src:"assets/img/trainee-batch.webp",caption:"Graduating youth skill training batch with instructors",tag:"Trainees"},
  {src:"assets/img/skill-classroom.webp",caption:"Computer and office skills classroom session",tag:"Classroom"},
  {src:"assets/img/soft-skills.webp",caption:"Communication and mock interview preparation",tag:"Soft skills"},
  {src:"assets/img/vocational-workshop.webp",caption:"Hands-on technical and vocational workbench training",tag:"Workshop"}
];
(()=>{
  const grid=document.getElementById("gallery-grid");
  if(!grid)return;
  const items=GALLERY.length?GALLERY:Array.from({length:6},()=>({src:"",caption:"Photo coming soon.",tag:"Gallery"}));
  grid.replaceChildren(...items.map(item=>{
    const card=document.createElement("article");card.className="card";
    if(item.src){
      const img=document.createElement("img");img.className="thumb";img.src=item.src;img.alt=item.caption||"Gallery photo";img.loading="lazy";
      card.append(img);
    }else{
      const ph=document.createElement("div");ph.className="ph";ph.textContent="Photo";
      card.append(ph);
    }
    if(item.tag){const t=document.createElement("span");t.className="tag";t.textContent=item.tag;card.append(t)}
    if(item.caption){const p=document.createElement("p");p.textContent=item.caption;card.append(p)}
    return card;
  }));
})();
