(()=>{
 const preference=matchMedia('(prefers-reduced-motion: reduce)'),controls=[...document.querySelectorAll('[data-motion-toggle]')];
 let paused=false;try{paused=localStorage.getItem('lukonys-motion')==='paused';}catch{}
 function sync(){const stopped=paused||preference.matches||document.hidden;document.body.dataset.motion=stopped?'paused':'playing';
  controls.forEach(button=>{button.hidden=preference.matches;button.setAttribute('aria-pressed',String(paused));button.setAttribute('aria-label',paused?'Play decorative animation':'Pause decorative animation');const text=button.querySelector('span');if(text)text.textContent=paused?'Play animation':'Pause animation';});
 }
 controls.forEach(button=>button.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('lukonys-motion',paused?'paused':'playing');}catch{}sync();}));
 preference.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);sync();
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.target.matches('[data-honey-scene]'))entry.target.dataset.inView=String(entry.isIntersecting);else if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.12});
  document.querySelectorAll('[data-honey-scene]').forEach(scene=>observer.observe(scene));
  document.querySelectorAll('.gift-editorial,.story-strip,.journal-grid,.editorial-hero').forEach(section=>{section.classList.add('honey-reveal');observer.observe(section);});
 }
})();
