async function loadContent(){
  let site = {};
  let items = [];
  try { site = await (await fetch('/content/site.json')).json(); } catch(e) {}
  try { items = (await (await fetch('/content/portfolio.json')).json()).items || []; } catch(e) {}
  const setText=(id,value)=>{const el=document.getElementById(id);if(el&&value)el.textContent=value;};
  setText('eyebrow',site.eyebrow);
  setText('hero-title',site.heroTitle);
  setText('hero-text',site.heroText);
  setText('about-title',site.aboutTitle);
  setText('about-text',site.aboutText);
  setText('service-intro',site.serviceIntro);
  setText('contact-title',site.contactTitle);
  setText('contact-text',site.contactText);
  setText('location',site.location);
  setText('copyright',site.copyright);
  const hero=document.getElementById('hero-image');
  if(hero&&site.heroImage)hero.style.backgroundImage=`url("${site.heroImage}")`;
  const about=document.getElementById('about-photo');
  if(about&&site.aboutImage)about.style.backgroundImage=`url("${site.aboutImage}")`;
  const email=document.getElementById('email-link');
  if(email&&site.email){email.href=`mailto:${site.email}`;email.innerHTML=`${site.email} <span>↗</span>`;}
  const grid=document.getElementById('portfolio-grid');
  function render(filter='All'){
    if(!grid)return;
    grid.innerHTML='';
    items.filter(item=>filter==='All'||item.category===filter).forEach(item=>{
      const card=document.createElement('article');card.className='work-card';
      const img=document.createElement('img');img.src=item.image;img.alt=item.alt||item.title;img.loading='lazy';
      const overlay=document.createElement('div');overlay.className='work-overlay';
      const category=document.createElement('small');category.textContent=item.category||'Portfolio';
      const title=document.createElement('h3');title.textContent=item.title||'A moment remembered';
      const desc=document.createElement('p');desc.textContent=item.description||'';
      overlay.append(category,title,desc);card.append(img,overlay);grid.append(card);
    });
  }
  render();
  document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');render(btn.dataset.filter);
  }));
  const form=document.getElementById('contact-form');
  form?.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    const subject=encodeURIComponent(`VijayClicks inquiry — ${data.get('event')}`);
    const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nEvent: ${data.get('event')}\n\n${data.get('message')}`);
    window.location.href=`mailto:${site.email||'hello@vijayclicksus.com'}?subject=${subject}&body=${body}`;
  });
}
loadContent();
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
