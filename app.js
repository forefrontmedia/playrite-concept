{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const packs={},done={};window.PIX=(s,g,d)=>done[s+"-"+g](d.map(x=>"data:image/webp;base64,"+x));
const pack=k=>packs[k]||=new Promise((ok,no)=>{done[k]=ok;const e=document.createElement("script");e.src=`b/${k}.js`;e.onerror=()=>{delete packs[k];no()};document.head.append(e)});
const pic=(s,i)=>pack(s+"-"+Math.floor(i/14)).then(d=>d[i%14]);
const near=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;near.unobserve(e.target);const b=e.target.parentNode;pic(b.dataset.p,+b.dataset.photo).then(u=>e.target.src=u).catch(()=>{})}),{rootMargin:"500px"});
const src=(p,i)=>`p/${p}-${i}.webp`, fmt=s=>Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0");
const tile=(href,img,t,sub="")=>`<a class="tile" href="${href}"><img loading="lazy" src="${img}" alt=""><span>${t}${sub?`<em>${sub}</em>`:""}</span></a>`;
const film=([id,t,k])=>`<button class="film" data-film="${id}"><i><img loading="lazy" src="v/v${id}.jpg" alt=""></i><b>${t}</b><small>${k}, ${fmt(SECS[id]||0)}</small></button>`;
const proj=id=>tile("#project-"+id,src(id,PROJECTS[id].c),PROJECTS[id].t,PROJECTS[id].k);

$("#applist").innerHTML=APPS.map((a,i)=>`<li><a href="#${a.id}" data-i="${i}"><img loading="lazy" src="${a.img}" alt="">${a.n}</a></li>`).join("");
const show=i=>{all("#applist a").forEach((a,j)=>a.classList.toggle("on",i==j));$("#apppic").href="#"+APPS[i].id;$("#apppic img").src=APPS[i].img;$("#apppic img").alt=APPS[i].n};show(0);
all("#applist a").forEach(a=>{a.onmouseenter=a.onfocus=()=>show(+a.dataset.i)});
$("#mosaic").innerHTML=["lakefront","terrace","field","evening","courtyard","hotel","garden"].map(id=>tile("#project-"+id,src(id,PROJECTS[id].c),PROJECTS[id].t)).join("");
$("#allapps").innerHTML=APPS.map(a=>tile("#"+a.id,a.img,a.n)).join("");
$("#workfilm").innerHTML=film(FILMS.find(f=>f[0]==27112));
all("[data-to]").forEach(a=>a.addEventListener("click",()=>setTimeout(()=>$("#"+a.dataset.to).scrollIntoView(),80)));
$("#reel").innerHTML=[27381,99460,27581,27866,7359,28132,27482,28074,27123].map(i=>film(FILMS.find(f=>f[0]==i))).join("");

$("#quotes").innerHTML=[
["I couldn't not be happier with my putting green. Chad was very responsive. He and his team were very friendly, kept a neat work space, very, very detail-oriented, and consulted with me every step of the way.","Adam"],
["Chad and his group helped us so very much with our preschool playground. We were starting from scratch and Chad went above and beyond with helping us in every aspect.","Shandy"],
["We have used Playrite for under our playset and just yesterday they finished a job at our lakehouse. I knew it would make a huge difference (and help with all of the mud!) but I’m floored at how fantastic it looks!","Tiffany"],
["We are repeat customers, which says a lot about the company. Would highly recommend for any turf needs.","Lisa"],
["They are professional, showed up on time for all appointments & went out of their way to do the best job possible.","Joyce"],
["My wife and I love our new backyard and are so glad we went with Play Rite. Thank you Chad and Tom!","Oscar"]].map((q,i)=>`<blockquote class="${i?"":"first"}"><p>“${q[0]}”</p><cite>${q[1]}</cite></blockquote>`).join("");
const post=p=>`<a class="post" href="#post-${p.id}"><img loading="lazy" src="${p.img}" alt=""><small>${p.k}</small><h3>${p.t}</h3><p>${p.d}</p></a>`;
$("#posts").innerHTML=POSTS.map(post).join("");$("#homeposts").innerHTML=[0,2,3].map(i=>post(POSTS[i])).join("");
$("#counties").innerHTML=COUNTIES.map(([c,t])=>`<li><h3>${c} County</h3>${t}</li>`).join("");
const postPage=p=>{const i=POSTS.indexOf(p),a=APPS.find(x=>x.id==p.app),fs=(p.films||[]).map(n=>FILMS.find(f=>f[0]==n));return `<article class="band article"><p><a href="#blog">All posts</a></p><h1>${p.t}</h1><img src="${p.img}" alt=""><div class="body">${p.b}<p class="acts"><a class="btn" href="#quote">Get a quote</a></p><p>More about <a href="#${a.id}">${a.n.toLowerCase()}</a></p></div></article>${fs.length?`<div class="band pale"><h2>See it on a job</h2><div class="films">${fs.map(film).join("")}</div></div>`:""}<div class="band"><h2>More posts</h2><div class="posts">${[1,2,3].map(n=>post(POSTS[(i+n)%POSTS.length])).join("")}</div></div>`};
$("#faq").innerHTML=[
["How much does turf cost?","Landscape turf usually runs $8 to $15 a square foot. Putting greens usually run $18 to $25. Dog areas, playgrounds, indoor floors and fields are priced after we see them."],
["Does it get hot?","Yes. In summer, expect it to run 15 to 20 degrees warmer than the air, about like sand, asphalt or stone pavers. On a 90 degree day that's 105 to 110."],
["How long does it take?","Most jobs take about a week or less. If we start on Monday, you'll most likely be using it by the weekend."],
["Is it safe for pets?","Yes. Ask for pet turf if they'll use it every day, since it's picked for drainage and easy cleaning."],
["How do I clean it?","Hose it off. For stains, use soapy water and a stiff brush. If something won't come out, call us and we'll tell you what to use."],
["Is it really no maintenance?","Not quite. Blow leaves and debris off once or twice a week. Putting greens want an occasional brushing and a check on the sand."],
["What's the warranty?","Nearly all of our turf comes with a limited lifetime warranty from the manufacturer. We also cover our own workmanship for one year."],
["Can I put a fire pit on it?","Near it, with planning. Open flame, embers and high heat will damage turf, so tell us early and we'll plan the layout around it."],
["Can you fix a field we already have?","Often, yes. We'll look at the seams, the infill and the drainage, then tell you if it needs grooming, repair or replacing."]
].map((f,i)=>`<details${i<2?" open":""}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");
$("#samples").innerHTML=[["Small putting green",300,18,25],["Putting green",800,18,25],["Side yard",400,8,15],["Pool surround or back lawn",1500,8,15]].map(([a,s,l,h])=>`<tr><th scope="row">${a}</th><td>${s.toLocaleString("en-US")} sq ft</td><td>$${(s*l).toLocaleString("en-US")} to $${(s*h).toLocaleString("en-US")}</td></tr>`).join("");
$("#q-use").innerHTML=APPS.map(a=>`<option>${a.n}</option>`).join("")+"<option>Not sure yet</option>";

const chips=(box,names,draw)=>{box.innerHTML=names.map((n,i)=>`<button aria-pressed="${!i}">${n}</button>`).join("");box.onclick=e=>{if(e.target.tagName!="BUTTON")return;[...box.children].forEach(b=>b.setAttribute("aria-pressed",b==e.target));draw(e.target.textContent)};draw(names[0])};
const kinds=a=>["All",...new Set(a)];
chips($("#workchips"),kinds(Object.values(PROJECTS).map(p=>p.k)),k=>$("#projects").innerHTML=Object.keys(PROJECTS).filter(i=>k=="All"||PROJECTS[i].k==k).map(proj).join(""));
chips($("#filmchips"),kinds(FILMS.map(f=>f[2])),k=>$("#films").innerHTML=FILMS.filter(f=>k=="All"||f[2]==k).map(film).join(""));

let set=[],at=0;const box=$("#box");
const draw=()=>{const s=set[at];$("#stage").innerHTML=s.film?`<video src="v/v${s.film}.mp4" controls autoplay playsinline></video>`:`<img alt="${s.t}">`;if(s.pid)pic(s.pid,at).then(u=>{if(set[at]==s)$("#stage img").src=u}).catch(()=>{});$("#cap").textContent=s.film?s.t:`${s.t}, ${at+1} of ${set.length}`;$("#prev").hidden=$("#next").hidden=set.length<2};
const go=d=>{at=(at+d+set.length)%set.length;draw()};
$("#prev").onclick=()=>go(-1);$("#next").onclick=()=>go(1);$("#x").onclick=()=>box.close();box.onclose=()=>$("#stage").innerHTML="";
box.onkeydown=e=>{if(e.target.tagName=="VIDEO")return;if(e.key=="ArrowLeft")go(-1);if(e.key=="ArrowRight")go(1)};
document.addEventListener("click",e=>{const f=e.target.closest("[data-film]"),p=e.target.closest("[data-photo]");
 if(f){set=[...f.parentNode.querySelectorAll("[data-film]")].map(b=>({film:b.dataset.film,t:b.querySelector("b").textContent}));at=[...f.parentNode.querySelectorAll("[data-film]")].indexOf(f)}
 else if(p){const id=p.dataset.p;set=PHOTOS[id].map(()=>({pid:id,t:PROJECTS[id].t}));at=+p.dataset.photo}else return;draw();box.showModal()});

const wall=id=>{const n=innerWidth>1100?4:innerWidth>820?3:2,cols=Array.from({length:n},()=>({h:0,s:""}));PHOTOS[id].forEach((a,i)=>{const c=cols.reduce((m,x)=>x.h<m.h-.01?x:m);c.h+=a[2]/a[1];c.s+=`<button data-p="${id}" data-photo="${i}" aria-label="Open photo ${i+1}"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${a[1]}' height='${a[2]}'/%3E" width="${a[1]}" height="${a[2]}" alt="${PROJECTS[id].t}, photo ${i+1}"></button>`});return `<div class="wall">${cols.map(c=>`<div>${c.s}</div>`).join("")}</div>`};
const appPage=a=>{const ps=Object.keys(PROJECTS).filter(i=>a.k.includes(PROJECTS[i].k)),fs=FILMS.filter(f=>a.k.includes(f[2])&&!(a.id=="indoor"&&f[0]!=27853)&&!(a.id=="fields"&&f[0]==27853)&&a.id!="playgrounds").concat(a.id=="tee-lines"?[FILMS.find(f=>f[0]==27912)]:[]);
 return `<div class="band lede"><div><h1>${a.h}</h1>${a.p.map(x=>`<p>${x}</p>`).join("")}<p class="acts"><a class="btn" href="#quote">Get a quote</a></p></div><img src="${a.img}" alt="${a.n}"></div>
 <div class="band deep"><dl><div><dt>Price</dt><dd>${a.price}</dd></div><div><dt>What changes it</dt><dd>${a.cost}</dd></div><div><dt>Upkeep</dt><dd>${a.care}</dd></div></dl></div>
 ${a.q?`<div class="band"><p class="big">“${a.q[0]}”</p><cite>${a.q[1]}</cite></div>`:""}
 ${ps.length&&a.id!="indoor"?`<div class="band"><h2>Projects</h2><div class="cards">${ps.map(proj).join("")}</div></div>`:""}
 ${fs.length?`<div class="band"><h2>Videos</h2><div class="films">${fs.map(film).join("")}</div></div>`:""}`};
const MATCH={lakefront:7359,courtyard:27130,hotel:27128,garden:27985,field:27372};
const projPage=id=>{const p=PROJECTS[id],ks=Object.keys(PROJECTS),n=ks[(ks.indexOf(id)+1)%ks.length],m=FILMS.filter(f=>f[0]==MATCH[id]);return `<div class="band"><p><a href="#work">All projects</a></p><h1>${p.t}</h1><p class="lead">${p.d}</p>${wall(id)}</div>${m.length?`<div class="band pale"><h2>Video from this job</h2><div class="films">${m.map(film).join("")}</div></div>`:""}<div class="band"><a class="next" href="#project-${n}">Next project<b>${PROJECTS[n].t}</b></a></div>`};

const route=()=>{const h=location.hash.slice(1)||"home",a=APPS.find(x=>x.id==h),id=h.startsWith("project-")&&h.slice(8),b=h.startsWith("post-")&&POSTS.find(p=>p.id==h.slice(5));
 let v=a?"app":b?"post":PROJECTS[id]?"project":h;if(b)$("#post").innerHTML=postPage(b);if(a)$("#app").innerHTML=appPage(a);if(v=="project"){$("#project").innerHTML=projPage(id);all("#project .wall img").forEach(i=>near.observe(i))}
 if(h=="quote"){if(all("[data-view]").every(s=>s.hidden||s.dataset.view=="quote"))v="home";else v=null}
 else if(!$(`[data-view="${v}"]`))v="home";
 if(v){all("[data-view]").forEach(s=>s.hidden=s.dataset.view!=v);if(h!="quote")scrollTo(0,0)}
 all("nav a").forEach(l=>(l.hash=="#"+h||(b&&l.hash=="#blog"))?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"));
 $("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded",false);
 if(a)$("#q-use").value=a.n;if(h=="quote")$("#ask").scrollIntoView()};
addEventListener("hashchange",route);route();
document.addEventListener("click",e=>{const l=e.target.closest('a[href="#quote"]');if(l&&location.hash=="#quote"){$("#ask").scrollIntoView()}});
$("#menu").onclick=()=>{const o=$("#nav").classList.toggle("open");$("#menu").setAttribute("aria-expanded",o)};

const est=()=>{const s=+$("#sqft").value,g=$("#k-green").checked,[lo,hi]=g?[18,25]:[8,15],m=n=>"$"+n.toLocaleString("en-US");$("#size").textContent=s.toLocaleString("en-US")+" square feet";$("#total").textContent=`${m(s*lo)} to ${m(s*hi)}`;$("#rate").textContent=`At ${m(lo)} to ${m(hi)} a square foot. Your quote comes after a visit.`};
$("#estimate").oninput=est;$("#estimate").onsubmit=e=>e.preventDefault();est();
$("#quoteform").onsubmit=e=>{e.preventDefault();e.target.reset();$("#sent").textContent="This is a preview, so nothing was sent. On the live site this would go to the Playrite office."};
const hv=$(".hero video"),pb=$("#pause"),lab=()=>{pb.textContent=hv.paused?"Play":"Pause";pb.setAttribute("aria-label",(hv.paused?"Play":"Pause")+" background video")};
if(matchMedia("(prefers-reduced-motion:reduce)").matches){hv.autoplay=false;hv.pause()}hv.onplay=hv.onpause=lab;lab();pb.onclick=()=>hv.paused?hv.play():hv.pause();
let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
$("#rock").innerHTML=Array.from({length:230},()=>`<ellipse cx="${82+rnd()*430}" cy="${164+rnd()*204}" rx="${7+rnd()*11}" ry="${5+rnd()*8}" fill="${["#a4a99f","#ccd0c7","#8f958b","#d9dcd4"][rnd()*4|0]}"/>`).join("");
$("#blades").innerHTML=Array.from({length:320},()=>{const x=70+rnd()*450,h=36+rnd()*16;return `<path d="M${x} 152q${rnd()*8-4} ${-h/2} ${rnd()*14-7} ${-h}" stroke="${["#71ad01","#4f8f0a","#8cc63a","#347013"][rnd()*4|0]}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`}).join("");
}
