// Shared markup. The home page is written out in index.html with these; the other views use them live.
const R="../../",u=p=>R+p,shot=(p,i)=>u(`p/${p}-${i}.webp`),mmss=s=>Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0");
const WIDE=[27108,27118,27119,27123,27130,27581,27808,27912,99460];
const tied=t=>{const i=t.lastIndexOf(" ");return i<0||t.length-t.lastIndexOf(" ",i-1)>16?t:t.slice(0,i)+"&nbsp;"+t.slice(i+1)};
const T={
 use:a=>`<li><a href="#${a.id}"><i><img loading="lazy" src="${u(a.img)}" alt=""></i><span>${a.n}</span></a></li>`,
 job:id=>`<a class="job" href="#project-${id}"><img loading="lazy" src="${shot(id,PROJECTS[id].c)}" alt=""><span>${tied(PROJECTS[id].t)}</span></a>`,
 // Clips under 20 seconds only ever run as a silent background with a pause control.
 film:([id,t,k])=>SECS[id]<20?`<div class="loop"><video src="${u(`v/v${id}.mp4`)}" poster="${u(`v/v${id}.jpg`)}" muted loop playsinline autoplay aria-label="${t}"></video><button class="pause" data-pause aria-label="Pause background video">Pause</button></div>`
  :`<button class="film${WIDE.includes(id)?" wide":""}" data-film="${id}"><i><img loading="lazy" src="${u(`v/v${id}.jpg`)}" alt=""></i><b>${t}</b><small>${k}, ${mmss(SECS[id]||0)}</small></button>`,
 post:p=>`<a class="post" href="#post-${p.id}"><i><img loading="lazy" src="${u(p.img)}" alt=""></i><span><b>${tied(p.t)}</b><em>${p.d}</em></span></a>`
};
if(typeof module!="undefined")module.exports={T,u,shot};
