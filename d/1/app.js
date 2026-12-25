{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],view=n=>$(`[data-view="${n}"]`);
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Photos arrive in groups of 14: pic("lake",20) loads b/lake-1.js once and returns that photo.
const packs={},done={};window.PIX=(s,g,d)=>done[s+"-"+g](d.map(x=>"data:image/webp;base64,"+x));
const pack=k=>packs[k]||=new Promise((ok,no)=>{done[k]=ok;const e=document.createElement("script");e.src=`${R}b/${k}.js`;e.onerror=()=>{delete packs[k];no()};document.head.append(e)});
const pic=(s,i)=>pack(s+"-"+Math.floor(i/14)).then(d=>d[i%14]);
const near=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;near.unobserve(e.target);const b=e.target.parentNode;pic(b.dataset.p,+b.dataset.photo).then(x=>e.target.src=x).catch(()=>{})}),{rootMargin:"500px"});

/* ---------- views ---------- */
const FAQ=[
["How much does turf cost?","Landscape turf usually runs $8 to $15 a square foot. Putting greens usually run $18 to $25. Dog areas, playgrounds, indoor floors and fields are priced after we see them."],
["Does it get hot?","Yes. In summer, expect it to run 15 to 20 degrees warmer than the air, about like sand, asphalt or stone pavers. On a 90 degree day that's 105 to 110."],
["How long does it take?","Most jobs take about a week or less. If we start on Monday, you'll most likely be using it by the weekend."],
["Is it safe for pets?","Yes. Ask for pet turf if they'll use it every day, since it's picked for drainage and easy cleaning."],
["How do I clean it?","Hose it off. For stains, use soapy water and a stiff brush. If something won't come out, call us and we'll tell you what to use."],
["Is it really no maintenance?","Not quite. Blow leaves and debris off once or twice a week. Putting greens want an occasional brushing and a check on the sand."],
["What's the warranty?","Nearly all of our turf comes with a limited lifetime warranty from the manufacturer. We also cover our own workmanship for one year."],
["Can I put a fire pit on it?","Near it, with planning. Open flame, embers and high heat will damage turf, so tell us early and we'll plan the layout around it."],
["Can you fix a field we already have?","Often, yes. We'll look at the seams, the infill and the drainage, then tell you if it needs grooming, repair or replacing."]];
const money=n=>"$"+n.toLocaleString("en-US");
view("turf").innerHTML=`<section class="s pale top1 pick turfpage"><h1>Where our turf&nbsp;goes</h1><ul class="uses">${APPS.map(T.use).join("")}</ul></section>`;
view("work").innerHTML=`<section class="s green top1"><h1>Projects</h1><div class="chips" id="workchips" role="group" aria-label="Filter projects"></div><div class="yard" id="projects"></div></section>`;
view("videos").innerHTML=`<section class="s deep top1"><h1>Videos</h1><div class="chips" id="filmchips" role="group" aria-label="Filter videos"></div><div class="films" id="films"></div></section>`;
view("blog").innerHTML=`<section class="s pale top1"><h1>Turf questions,&nbsp;answered</h1><div class="posts">${POSTS.map(T.post).join("")}</div></section>`;
view("questions").innerHTML=`<section class="s pale top1"><h1>Prices and questions</h1><table><caption>Typical installed prices</caption><thead><tr><th scope="col">Job</th><th scope="col">Size</th><th scope="col">Typical range</th></tr></thead><tbody>${[["Small putting green",300,18,25],["Putting green",800,18,25],["Side yard",400,8,15],["Pool surround or back lawn",1500,8,15]].map(([a,s,l,h])=>`<tr><th scope="row">${a}</th><td>${s.toLocaleString("en-US")} sq ft</td><td>${money(s*l)} to ${money(s*h)}</td></tr>`).join("")}</tbody></table><div class="faq">${FAQ.map((f,i)=>`<details${i<2?" open":""}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div></section>`;
const kinds=a=>["All",...new Set(a)],chips=(box,names,draw)=>{box.innerHTML=names.map((n,i)=>`<button aria-pressed="${!i}">${n}</button>`).join("");box.onclick=e=>{if(e.target.tagName!="BUTTON")return;[...box.children].forEach(b=>b.setAttribute("aria-pressed",b==e.target));draw(e.target.textContent)};draw(names[0])};
chips($("#workchips"),kinds(Object.values(PROJECTS).map(p=>p.k)),k=>$("#projects").innerHTML=Object.keys(PROJECTS).filter(i=>k=="All"||PROJECTS[i].k==k).map(T.job).join(""));
const full=FILMS.filter(f=>SECS[f[0]]>=20);
chips($("#filmchips"),kinds(full.map(f=>f[2])),k=>$("#films").innerHTML=full.filter(f=>k=="All"||f[2]==k).map(T.film).join(""));

const wall=id=>{const n=innerWidth>1100?4:innerWidth>820?3:2,cols=Array.from({length:n},()=>({h:0,s:""}));PHOTOS[id].forEach((a,i)=>{const c=cols.reduce((m,x)=>x.h<m.h-.01?x:m);c.h+=a[2]/a[1];c.s+=`<button data-p="${id}" data-photo="${i}" aria-label="Open photo ${i+1}"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${a[1]}' height='${a[2]}'/%3E" width="${a[1]}" height="${a[2]}" alt="${PROJECTS[id].t}, photo ${i+1}"></button>`});return `<div class="wall">${cols.map(c=>`<div>${c.s}</div>`).join("")}</div>`};
const appPage=a=>{const ps=Object.keys(PROJECTS).filter(i=>a.k.includes(PROJECTS[i].k)),fs=full.filter(f=>a.k.includes(f[2])&&!(a.id=="indoor"&&f[0]!=27853)&&!(a.id=="fields"&&f[0]==27853)&&a.id!="playgrounds").concat(a.id=="tee-lines"?[FILMS.find(f=>f[0]==27912)]:[]);
 return `<section class="s lime top1 lede"><h1>${tied(a.h)}</h1><div class="txt">${a.p.map(x=>`<p>${x}</p>`).join("")}<p class="acts"><a class="btn dark" href="#quote">Get a quote</a></p></div></section>
 <section class="s photo bleed"><img class="bg" src="${u(a.img)}" alt="${a.n}"></section>
 <section class="s deep"><dl><div><dt>Price</dt><dd>${a.price}</dd></div><div><dt>What changes it</dt><dd>${a.cost}</dd></div><div><dt>Upkeep</dt><dd>${a.care}</dd></div></dl></section>
 ${a.q?`<section class="s pale"><blockquote class="first"><p>“${a.q[0]}”</p><cite>${a.q[1]}</cite></blockquote></section>`:""}
 ${ps.length&&a.id!="indoor"?`<section class="s green"><h2>Projects</h2><div class="yard">${ps.map(T.job).join("")}</div></section>`:""}
 ${fs.length?`<section class="s ${ps.length&&a.id!="indoor"?"deep":"pale"}"><h2>Videos</h2><div class="films">${fs.map(T.film).join("")}</div></section>`:""}`};
const MATCH={lakefront:7359,courtyard:27130,hotel:27128,garden:27985,field:27372};
const projPage=id=>{const p=PROJECTS[id],ks=Object.keys(PROJECTS),n=ks[(ks.indexOf(id)+1)%ks.length],m=FILMS.find(f=>f[0]==MATCH[id]);
 return `<section class="s pale top1"><a class="back" href="#work">All projects</a><h1>${tied(p.t)}</h1><p>${p.d}</p>${wall(id)}</section>${m?`<section class="s green"><h2>Video from this&nbsp;job</h2><div class="films">${T.film(m)}</div></section>`:""}<section class="s deep"><p>Next project</p><a class="next" href="#project-${n}">${tied(PROJECTS[n].t)}</a></section>`};
const postPage=p=>{const i=POSTS.indexOf(p),a=APPS.find(x=>x.id==p.app),fs=(p.films||[]).map(n=>FILMS.find(f=>f[0]==n));
 return `<section class="s pale top1 article"><a class="back" href="#blog">All posts</a><h1>${tied(p.t)}</h1><img class="hd" src="${u(p.img)}" alt=""><div class="body">${p.b}<p class="acts"><a class="btn" href="#quote">Get a quote</a></p><p>More about <a href="#${a.id}">${a.n.toLowerCase()}</a></p></div></section>${fs.length?`<section class="s green"><h2>See it on a&nbsp;job</h2><div class="films">${fs.map(T.film).join("")}</div></section>`:""}<section class="s ${fs.length?"pale":"deep"}"><h2>More posts</h2><div class="posts">${[1,2,3].map(n=>T.post(POSTS[(i+n)%POSTS.length])).join("")}</div></section>`};

all(".uses").forEach(l=>{const li=[...l.children],on=x=>li.forEach(y=>y.classList.toggle("on",y==x));on(li[0]);li.forEach(x=>{x.onmouseenter=()=>on(x);x.addEventListener("focusin",()=>on(x))})});

/* ---------- the line, the cuts and the ball ---------- */
const main=$("#main"),line=$("#line path"),ball=$("#ball"),dim=$("#dim");
let pts=[],cup=null,at0=null;
const tail=document.createElementNS("http://www.w3.org/2000/svg","path");
function layout(){
 const W=main.clientWidth,phone=W<821,base=parseFloat(getComputedStyle(main).getPropertyValue("--h"))||0,H=Math.min(250,Math.max(120,W*.17)),lw=phone?17:Math.min(32,W*.021),bs=phone?24:44;
 ball.style.setProperty("--b",bs+"px");
 const ss=all("#main .s").filter(s=>s.getClientRects().length),hero=ss[0].classList.contains("hero");
 const hs=ss.map((s,i)=>i==0?0:hero&&i==1&&!phone?ss[0].offsetHeight:hero&&i==1?200:s.dataset.big!==undefined?(phone?330:620):H);
 ss.forEach((s,i)=>s.style.marginTop=-hs[i]+"px");
 const tops=ss.map(s=>s.offsetTop),hgt=ss.map(s=>s.offsetHeight),xR=W-lw/2,xL=lw/2;
 // sweep i sits at the top of section i, alternating right to left, then left to right, as in the mark
 const sw=ss.map((s,i)=>{const rl=i%2==1,first=hero&&i==1&&!phone;const a=first?W*.79:rl?xR:xL,b=rl?xL:xR,h=hs[i],k=first?.74:.56;return{a,b,h,rl,c:y=>`C${a} ${y+h*k} ${b} ${y+h*(first?.74:1-k)} ${b} ${y+h}`}});
 ss.forEach((s,i)=>{const t=sw[i],n=sw[i+1],h=hgt[i],S=i?(t.rl?W:0):(n?(n.rl?0:W):0),E=W-S;
  let d=i?`M${t.a} 0${t.c(0)}L${E} ${t.h}`:`M${S} 0L${E} 0`;
  d+=n?`L${E} ${h-n.h}L${n.a} ${h-n.h}${n.c(h-n.h)}L${S} ${h}`:`L${E} ${h}L${S} ${h}`;
  s.style.clipPath=ss.length>1?`path("${d}L${S} 0Z")`:"none"});
 let d=`M${sw[1].a} 0`;for(let i=1;i<ss.length;i++)d+=`L${sw[i].a} ${tops[i]}${sw[i].c(tops[i])}`;
 const m=main.getBoundingClientRect(),f=$("#hole").getBoundingClientRect(),img=$("#hole img"),fy=f.top-m.top,fx=f.left-m.left,last=ss.length-1,end=sw[last];
 // where the real cup sits in the flag photo (720 x 1080, cup at 493, 818)
 const r=Math.max(f.width/720,f.height/1080),cx=fx+(f.width-720*r)*.62+493*r,cy=fy+(f.height-1080*r)+816*r;
 const y1=tops[last]+end.h,stop=phone?fy:y1;
 d+=`L${end.b} ${Math.max(stop,y1)}`;line.setAttribute("d",d);line.setAttribute("stroke-width",lw);
 const ty=Math.max(stop,y1),g=(cy-ty);
 tail.setAttribute("d",d+`C${end.b} ${ty+g*.6} ${cx} ${cy-g*.5} ${cx} ${cy}`);
 // y to position table, the ball stays fully on screen
 const L=tail.getTotalLength(),N=Math.min(1600,Math.ceil(L/14));pts=[];for(let i=0;i<=N;i++){const l=L*i/N,p=tail.getPointAtLength(l);pts.push([p.y,Math.min(W-bs/2-1,Math.max(bs/2+1,p.x)),l])}
 cup=cy;move(true)}
const find=y=>{let a=0,b=pts.length-1;while(b-a>1){const m=a+b>>1;pts[m][0]<y?a=m:b=m}const p=pts[a],q=pts[b],t=Math.min(1,Math.max(0,(y-p[0])/((q[0]-p[0])||1)));return[p[1]+(q[1]-p[1])*t,p[0]+(q[0]-p[0])*t,p[2]+(q[2]-p[2])*t]};
let cur=0,run=0;
const goal=()=>{const y=scrollY-main.offsetTop+innerHeight*.52,max=document.documentElement.scrollHeight-innerHeight;return scrollY>=max-4?cup:Math.min(cup,Math.max(24,y))};
const put=()=>{const[x,y,l]=find(cur);ball.style.transform=`translate(${x}px,${y}px)`;dim.setAttribute("transform",`rotate(${l*1.6%360} 20 20)`);ball.classList.toggle("in",cur>=cup-1.5)};
const step=()=>{const g=goal();cur+=(g-cur)*.16;if(Math.abs(g-cur)<.6)cur=g;put();run=cur==g?0:requestAnimationFrame(step)};
function move(jump){if(!pts.length)return;if(jump||still){cur=goal();put()}else if(!run)run=requestAnimationFrame(step)}
addEventListener("scroll",()=>move(),{passive:true});
let was="";const ro=new ResizeObserver(()=>{const k=main.clientWidth+"x"+main.offsetHeight;if(k!=was){layout();was=main.clientWidth+"x"+main.offsetHeight}});

/* ---------- photo and video viewer ---------- */
let set=[],at=0;const box=$("#box");
const draw=()=>{const s=set[at];$("#stage").innerHTML=s.film?`<video src="${u(`v/v${s.film}.mp4`)}" poster="${u(`v/v${s.film}.jpg`)}" controls autoplay playsinline></video>`:`<img alt="${s.t}">`;if(s.pid)pic(s.pid,at).then(x=>{if(set[at]==s)$("#stage img").src=x}).catch(()=>{});$("#cap").textContent=s.film?s.t:`${s.t}, ${at+1} of ${set.length}`;$("#prev").hidden=$("#next").hidden=set.length<2};
const go=d=>{at=(at+d+set.length)%set.length;draw()};
$("#prev").onclick=()=>go(-1);$("#next").onclick=()=>go(1);$("#x").onclick=()=>box.close();box.addEventListener("close",()=>{if(!box.open)$("#stage").innerHTML=""});
box.onkeydown=e=>{if(e.target.tagName=="VIDEO"||set.length<2)return;if(e.key=="ArrowLeft")go(-1);if(e.key=="ArrowRight")go(1)};
document.addEventListener("click",e=>{const f=e.target.closest("[data-film]"),p=e.target.closest("[data-photo]"),z=e.target.closest("[data-pause]");
 if(z){const v=z.parentNode.querySelector("video");v.paused?v.play():v.pause();return}
 if(f){const g=[...f.parentNode.querySelectorAll("[data-film]")];set=g.map(b=>({film:b.dataset.film,t:b.querySelector("b").textContent}));at=g.indexOf(f)}
 else if(p){const id=p.dataset.p;set=PHOTOS[id].map(()=>({pid:id,t:PROJECTS[id].t}));at=+p.dataset.photo}else return;draw();box.showModal()});
const label=e=>{const b=e.target.parentNode?.querySelector?.("[data-pause]");if(!b)return;const w=e.target.paused?"Play":"Pause";b.textContent=w;b.setAttribute("aria-label",w+" background video")};
addEventListener("play",label,true);addEventListener("pause",label,true);
if(still){const v=$("#herofilm");v.autoplay=false;v.pause();label({target:v})}

/* ---------- routes ---------- */
const route=()=>{const h=location.hash.slice(1)||"home",a=APPS.find(x=>x.id==h),id=h.startsWith("project-")&&h.slice(8),b=h.startsWith("post-")&&POSTS.find(p=>p.id==h.slice(5));
 let v=a?"app":b?"post":PROJECTS[id]?"project":h;if(b)view("post").innerHTML=postPage(b);if(a)view("app").innerHTML=appPage(a);if(v=="project"){view("project").innerHTML=projPage(id);all(".wall img").forEach(i=>near.observe(i))}
 if(h=="quote")v=all("[data-view]").every(s=>s.hidden)?"home":null;else if(!["home","turf","work","videos","story","blog","questions","app","post","project"].includes(v))v="home";
 if(v){all("[data-view]").forEach(s=>s.hidden=s.dataset.view!=v);if(still)all(".loop video").forEach(x=>{x.autoplay=false;x.pause()});if(h!="quote")scrollTo(0,0)}
 all("nav a").forEach(l=>(l.hash=="#"+h||(b&&l.hash=="#blog"))?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"));
 $("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded",false);
 if(a)$("#q-use").value=a.n;layout();was=main.clientWidth+"x"+main.offsetHeight;if(h=="quote")toAsk()};
const toAsk=()=>{const t=$(".tell").getBoundingClientRect().top+scrollY-110;scrollTo(0,t)};
let to="";document.addEventListener("click",e=>{const l=e.target.closest("a[href^='#']");if(!l)return;to=l.dataset.to||"";if(l.hash=="#quote"&&location.hash=="#quote"){e.preventDefault();toAsk();$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded",false)}});
addEventListener("hashchange",()=>{route();if(to){const t=$("#"+to+" h2");scrollTo(0,t.getBoundingClientRect().top+scrollY-120);to=""}});
$("#menu").onclick=()=>{const o=$("#nav").classList.toggle("open");$("#menu").setAttribute("aria-expanded",o)};

/* ---------- price and form ---------- */
const est=()=>{const s=+$("#sqft").value,g=$("#k-green").checked,[lo,hi]=g?[18,25]:[8,15];$("#size").textContent=s.toLocaleString("en-US")+" square feet";$("#total").textContent=`${money(s*lo)} to ${money(s*hi)}`;$("#rate").textContent=`At ${money(lo)} to ${money(hi)} a square foot. Your quote comes after a visit.`;const p=$("#plot");p.style.setProperty("--w",Math.sqrt(s/4000)*125+"%");p.classList.toggle("g",g)};
$("#estimate").oninput=est;$("#estimate").onsubmit=e=>e.preventDefault();est();
$("#quoteform").onsubmit=e=>{e.preventDefault();e.target.reset();$("#sent").textContent="This is a preview, so nothing was sent. On the live site this would go to the Playrite office."};
route();ro.observe(main);document.fonts?.ready.then(()=>layout());
}
