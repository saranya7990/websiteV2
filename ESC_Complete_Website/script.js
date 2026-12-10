const services=[{slug:"bpm-outsourcing",title:"Business Process Management / Outsourcing",titleDe:"Geschäfts­prozess­management / Outsourcing",description:"Reliable back-office process execution and outsourcing for utility customer, billing and data operations.",descriptionDe:"Zuverlässige Back-Office-Prozessabwicklung und Outsourcing für Kunden-, Abrechnungs- und Datenprozesse in der Versorgungswirtschaft.",image:"assets/service-market-entry.jpg"},{slug:"digitalisation-market-analysis",title:"Digitalisation & Market Analysis",titleDe:"Digitalisierung & Markt­analyse",description:"Document digitisation, data analytics and market research that turn information into clear business decisions.",descriptionDe:"Dokumentendigitalisierung, Datenanalyse und Marktforschung, die Informationen in klare Geschäftsentscheidungen verwandeln.",image:"assets/service-digitalisation.jpg"},{slug:"sap-business-ai",title:"SAP Business AI",titleDe:"SAP Business AI",description:"AI-driven solutions integrated into SAP landscapes to automate and modernise enterprise processes.",descriptionDe:"KI-gestützte Lösungen, integriert in SAP-Landschaften, zur Automatisierung und Modernisierung von Unternehmensprozessen.",image:"assets/sap.jpg"},{slug:"technology-innovation",title:"Technology & Innovation",titleDe:"Technologie & Innovation",description:"Custom software, AI agents and intelligent automation built for secure, scalable operations.",descriptionDe:"Individuelle Software, KI-Agenten und intelligente Automatisierung für sichere, skalierbare Abläufe.",image:"assets/service-appdev.jpg"},{slug:"market-entry",title:"Market Entry",titleDe:"Markteintritt",description:"Strategic planning and hands-on support for Indo-German market entry and business collaboration.",descriptionDe:"Strategische Planung und praktische Unterstützung für den deutsch-indischen Markteintritt und die Geschäftszusammenarbeit.",image:"assets/careers-culture.jpg"}];
const bgs=document.getElementById("serviceBgs"),panels=document.getElementById("servicePanels");bgs.innerHTML=services.map((s,i)=>`<div class="service-bg ${i===0?"selected":""}" style="background-image:linear-gradient(180deg,#1a1b1d33 0%,#1a1b1d80 100%),url('${s.image}')"></div>`).join("");
const escAttr=v=>String(v).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const navArrow=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`;
panels.innerHTML=`<div class="service-track" id="serviceTrack">${services.map((s,i)=>`<div class="service-col${i===0?" open":""}" data-i="${i}"><div class="service-glass-card"><div class="service-content"><span class="num">0${i+1} / 0${services.length}</span><h3 data-en="${escAttr(s.title)}" data-de="${escAttr(s.titleDe)}">${escAttr(s.title)}</h3><div class="service-reveal"><p class="desc" data-en="${escAttr(s.description)}" data-de="${escAttr(s.descriptionDe)}">${escAttr(s.description)}</p><a class="service-learn-btn" href="services.html#${s.slug}"><span data-en="LEARN MORE" data-de="MEHR ERFAHREN">LEARN MORE</span> <span class="arrow-circle">→</span></a></div></div></div></div>`).join("")}</div><button type="button" class="service-nav prev" aria-label="Previous service">${navArrow}</button><button type="button" class="service-nav next" aria-label="Next service">${navArrow}</button>`;
// Selection state: hover (desktop) wins, then keyboard focus, then the active/first-visible column
const track=document.getElementById("serviceTrack"),cols=[...track.querySelectorAll(".service-col")],navPrev=panels.querySelector(".service-nav.prev"),navNext=panels.querySelector(".service-nav.next"),canHover=window.matchMedia("(hover: hover) and (pointer: fine)");
let activeService=0,hoverService=null,focusService=null;
function renderServices(){const shown=hoverService??focusService??activeService;cols.forEach((col,n)=>col.classList.toggle("open",n===shown));document.querySelectorAll(".service-bg").forEach((x,n)=>x.classList.toggle("selected",n===shown))}
function colWidth(){return cols[0].getBoundingClientRect().width||1}
function updateServiceNav(){const max=track.scrollWidth-track.clientWidth;navPrev.disabled=track.scrollLeft<=2;navNext.disabled=track.scrollLeft>=max-2}
function goToService(i){window.location.href=`services.html#${services[i].slug}`}
cols.forEach((col,i)=>{
  col.addEventListener("mouseenter",()=>{if(canHover.matches){hoverService=i;renderServices()}});
  col.addEventListener("mouseleave",()=>{if(hoverService===i){hoverService=null;renderServices()}});
  col.addEventListener("focusin",()=>{focusService=i;renderServices()});
  col.addEventListener("focusout",()=>{if(focusService===i){focusService=null;renderServices()}});
  col.addEventListener("click",e=>{
    if(e.target.closest("a"))return;
    if(!col.classList.contains("open")){activeService=i;renderServices()}else{goToService(i)}
  });
});
let serviceScrollTimer;
track.addEventListener("scroll",()=>{updateServiceNav();clearTimeout(serviceScrollTimer);serviceScrollTimer=setTimeout(()=>{if(track.scrollWidth>track.clientWidth+2){activeService=Math.min(cols.length-1,Math.round(track.scrollLeft/colWidth()));renderServices()}},80)},{passive:true});
navPrev.addEventListener("click",()=>track.scrollBy({left:-colWidth()}));
navNext.addEventListener("click",()=>track.scrollBy({left:colWidth()}));
window.addEventListener("resize",updateServiceNav);
updateServiceNav();
const modal=document.getElementById("modal");function openModal(title,body){document.getElementById("modalContent").innerHTML=`<h2>${title}</h2><p>${body}</p><a class="text-link" href="contact.html" id="modalContact">Contact ESC →</a>`;modal.showModal();document.getElementById("modalContact").addEventListener("click",()=>modal.close())}
document.getElementById("closeModal").addEventListener("click",()=>modal.close());modal.addEventListener("click",e=>{if(e.target===modal)modal.close()});
const articles=[["Building secure AI agents for utility operations","AI assistants can support knowledge retrieval, structured workflows and operational decisions when designed with appropriate access controls and human oversight. This is illustrative content."],["SAP new tech: bringing AI into SAP landscapes","SAP-connected systems can benefit from modern integration approaches, process automation and carefully governed AI capabilities. This is illustrative content."],["From paper archives to searchable data","Document digitisation can improve discoverability and operational efficiency through capture, validation and structured data management. This is illustrative content."]];
document.querySelectorAll("[data-article]").forEach(b=>b.addEventListener("click",()=>{let a=articles[Number(b.dataset.article)];openModal(a[0],a[1])}));
document.getElementById("contactForm")?.addEventListener("submit",e=>{e.preventDefault();let d=new FormData(e.target),subject=encodeURIComponent("ESC website enquiry from "+d.get("company")),body=encodeURIComponent("Name: "+d.get("name")+"\nEmail: "+d.get("email")+"\nCompany: "+d.get("company")+"\n\n"+d.get("message"));window.location.href="mailto:ceo@esc-ind.com?subject="+subject+"&body="+body});
document.getElementById("menu").addEventListener("click",()=>document.querySelector(".navrow nav").classList.toggle("open"));document.querySelectorAll(".navrow nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".navrow nav").classList.remove("open")));
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-lang]").forEach(x=>x.classList.toggle("chosen",x===b));document.documentElement.lang=b.dataset.lang;document.querySelectorAll("[data-en][data-de]").forEach(x=>x.innerHTML=x.dataset[b.dataset.lang])}));document.getElementById("year").textContent=new Date().getFullYear();
// Statistics: count up from 0 every time the section scrolls into view; reset once it has fully left
(()=>{const nums=[...document.querySelectorAll(".stats [data-count]")];if(!nums.length)return;
const show=(el,v)=>{el.textContent=v+"+"};
const finish=()=>nums.forEach(el=>show(el,+el.dataset.count));
if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){finish();return}
let raf=0,active=false;
const stop=()=>{if(raf){cancelAnimationFrame(raf);raf=0}};
const reset=()=>{stop();nums.forEach(el=>show(el,0))};
const run=()=>{stop();let t0=null;const dur=1800;const step=now=>{if(t0===null)t0=now;const p=Math.max(0,Math.min(1,(now-t0)/dur)),e=1-Math.pow(1-p,3);nums.forEach(el=>show(el,Math.round(+el.dataset.count*e)));raf=p<1?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)};
// start when 40% is visible; reset only when the section is completely out of view (no flicker at the edge)
const io=new IntersectionObserver(entries=>{entries.forEach(en=>{if(en.isIntersecting&&en.intersectionRatio>=.4){if(!active){active=true;run()}}else if(!en.isIntersecting){if(active){active=false;reset()}}})},{threshold:[0,.4]});
io.observe(nums[0].closest(".stats"))})();

// Home "Latest from ESC": duplicate the cards once so the right-to-left scroll loops without a gap.
(function () {
  var track = document.querySelector('.news-marquee .news-track');
  if (!track) return;
  var cards = Array.prototype.slice.call(track.children);
  cards.forEach(function (card) {
    var copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('a').forEach(function (a) { a.setAttribute('tabindex', '-1'); });
    track.appendChild(copy);
  });
  // about 8 seconds per card keeps the speed slow and the same whatever the number of articles
  track.style.setProperty('--news-duration', (cards.length * 8) + 's');
})();
