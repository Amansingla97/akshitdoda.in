'use strict';
const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
function navigation(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open',open);
}
menu.addEventListener('click', () => navigation(!nav.classList.contains('open')));
document.addEventListener('click',e=>{
  if (!menu.contains(e.target)) navigation(false);
});
document.addEventListener('focusin',e=>{
  if(!nav.contains(e.target) && !menu.contains(e.target)) navigation(false);
});
document.addEventListener('keydown',e=>{
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    navigation(false);
    menu.focus();
  }
});
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.remove('waiting');observer.unobserve(entry.target);
      }
    });
  },{rootMargin:'0px 0px 32px 0px'});
  document.querySelectorAll('.reveal').forEach(item=>{
    if(item.getBoundingClientRect().top>innerHeight){item.classList.add('waiting');observer.observe(item)}
  });
}
