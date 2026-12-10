document.getElementById('menu')?.addEventListener('click',()=>document.querySelector('.navrow nav').classList.toggle('open'));document.querySelectorAll('.navrow nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.navrow nav').classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();document.getElementById('contactForm')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);location.href='mailto:support@esc-ind.com?subject='+encodeURIComponent('ESC website enquiry from '+d.get('company'))+'&body='+encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nCompany: '+d.get('company')+'\nArea of interest: '+d.get('interest')+'\n\n'+d.get('message'))});
const offices={india:{coordinates:'8.5468° N, 76.8790° E',tz:'IST (UTC+5:30)',tag:'INDIA OFFICE',tagDe:'BÜRO INDIEN',name:'ESC Utility Services Pvt. Ltd.',nameDe:'ESC Utility Services Pvt. Ltd.',address:'Module 2605, 6th Floor<br>Yamuna Building<br>Technopark Phase 3 Campus<br>Trivandrum, Kerala – 695583<br>',country:'India',countryDe:'Indien',email:'support@esc-ind.com',phone:'+91 8086 22 8000',tel:'+918086228000',map:'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1200!2d76.879005!3d8.546812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOMKwMzInNDguNSJOIDc2wrA1Mic0NC40IkU!5e0!3m2!1sen!2sin!4v1765350000000',directions:'https://www.google.com/maps/dir/?api=1&destination=8.546812%2C76.879005'},germany:{coordinates:'51.2285° N, 6.7870° E',tz:'CET / CEST',tag:'GERMANY OFFICE',tagDe:'BÜRO DEUTSCHLAND',name:'Group Head Office',nameDe:'Konzernzentrale',address:'Goltsteinstraße 30–31<br>40211 Düsseldorf<br>',country:'Germany',countryDe:'Deutschland',email:'',phone:'+49 (211) 138 66 454',tel:'+4921113866454',map:'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1200!2d6.786966!3d51.228531!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNTHCsDEzJzQyLjciTiA2wrA0NycxMy4xIkU!5e0!3m2!1sen!2sde!4v1765350000000',directions:'https://www.google.com/maps/dir/?api=1&destination=51.228531%2C6.786966'}};
document.querySelectorAll('[data-office]').forEach(btn=>btn.addEventListener('click',()=>{let o=offices[btn.dataset.office];document.querySelectorAll('[data-office]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-selected',String(b===btn))});const de=document.documentElement.lang==='de',tr=(en,deTxt)=>`data-en="${en}" data-de="${deTxt}">${de?deTxt:en}`;document.getElementById('locationDetails').innerHTML=`<div class="location-micro"><span>${o.coordinates}</span><span>${o.tz}</span></div><h3 ${tr(o.name,o.nameDe)}</h3><p>${o.address}<span ${tr(o.country,o.countryDe)}</span></p><div class="location-contact">${o.email?`<a href="mailto:${o.email}">✉ &nbsp;${o.email}</a>`:''}<a href="tel:${o.tel}">☎ &nbsp;${o.phone}</a></div><a class="btn location-directions" href="${o.directions}" target="_blank" rel="noopener" ${tr('GET DIRECTIONS IN GOOGLE MAPS ↗','ROUTE IN GOOGLE MAPS ANZEIGEN ↗')}</a>`;let map=document.getElementById('officeMap');map.src=o.map;map.title='Map of ESC '+btn.dataset.office+' office'}));
const preselectedService=new URLSearchParams(window.location.search).get('service');if(preselectedService){const sel=document.querySelector('#contactForm select[name="interest"]');if(sel){Array.from(sel.options).forEach(opt=>{if(opt.text.trim()===preselectedService.trim())sel.value=opt.value})}}

document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-lang]').forEach(x=>x.classList.toggle('chosen',x===b));document.documentElement.lang=b.dataset.lang;document.querySelectorAll('[data-en][data-de]').forEach(x=>x.innerHTML=x.dataset[b.dataset.lang])}));

// More About Us toggle
const moreAboutBtn = document.getElementById('moreAboutBtn');
const moreAboutSection = document.getElementById('moreAboutSection');
if (moreAboutBtn && moreAboutSection) {
  moreAboutBtn.addEventListener('click', () => {
    const isHidden = moreAboutSection.hasAttribute('hidden');
    if (isHidden) {
      moreAboutSection.removeAttribute('hidden');
      moreAboutBtn.setAttribute('aria-expanded', 'true');
      moreAboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      moreAboutSection.setAttribute('hidden', '');
      moreAboutBtn.setAttribute('aria-expanded', 'false');
    }
  });
}
