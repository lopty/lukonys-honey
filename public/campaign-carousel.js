(()=>{
 const root=document.querySelector('[data-campaign-carousel]');if(!root)return;
 const panels=[...root.querySelectorAll('[data-campaign-panel]')],dots=[...root.querySelectorAll('[data-campaign-dot]')],rotation=root.querySelector('[data-campaign-rotation]');
 let active=0,timer=null,inView=false,paused=false,touch=null;
 function clear(){if(timer!==null){clearTimeout(timer);timer=null;}root.dataset.rotating='false';}
 function schedule(){clear();rotation.hidden=false;rotation.disabled=false;rotation.setAttribute('aria-pressed',String(paused));rotation.setAttribute('aria-label',paused?'Resume automatic slides':'Pause automatic slides');rotation.querySelector('span').textContent=paused?'Play':'Pause';
  if(paused||!inView||document.hidden||document.querySelector('dialog[open]'))return;
  root.dataset.rotating='true';timer=setTimeout(()=>go(active+1,false),5000);
 }
 function go(next,manual=true){const value=(next+panels.length)%panels.length;if(value===active){schedule();return;}const previous=active,direction=next>active?1:-1,incoming=panels[value];incoming.style.transition='none';incoming.style.transform=`translateX(${direction*100}%)`;incoming.getBoundingClientRect();incoming.style.transition='';active=value;root.style.setProperty('--campaign-index',String(active));root.dataset.activeCampaign=panels[active].dataset.campaignId;root.style.setProperty('--campaign-surface',panels[active].dataset.surface);
  panels.forEach((panel,index)=>{const selected=index===active;if(selected)panel.style.transform='translateX(0)';else if(index===previous)panel.style.transform=`translateX(${-direction*100}%)`;else{panel.style.transition='none';panel.style.transform=`translateX(${direction*100}%)`;}panel.classList.toggle('is-active',selected);panel.setAttribute('aria-hidden',String(!selected));panel.inert=!selected;if(selected)dots[index].setAttribute('aria-current','true');else dots[index].removeAttribute('aria-current');});
  root.querySelector('[data-campaign-count]').textContent=(active+1)+' / '+panels.length;
  if(manual)root.querySelector('[data-campaign-status]').textContent=panels[active].getAttribute('aria-label');
  document.dispatchEvent(new CustomEvent('lukonys:campaign-change',{detail:{index:active}}));schedule();
 }
 root.querySelector('[data-campaign-prev]')?.addEventListener('click',()=>go(active-1));root.querySelector('[data-campaign-next]')?.addEventListener('click',()=>go(active+1));dots.forEach((dot,index)=>dot.addEventListener('click',()=>go(index)));
 rotation.addEventListener('click',()=>{paused=!paused;schedule();});
 root.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();go(active+1);}else if(event.key==='ArrowLeft'){event.preventDefault();go(active-1);}});
 const track=root.querySelector('.campaign-track');track.addEventListener('touchstart',event=>{if(event.target.closest('button,a,input'))return;const point=event.changedTouches[0];touch={x:point.clientX,y:point.clientY};clear();},{passive:true});
 track.addEventListener('touchend',event=>{if(!touch)return;const point=event.changedTouches[0],dx=point.clientX-touch.x,dy=point.clientY-touch.y;touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3){if(event.cancelable)event.preventDefault();go(active+(dx<0?1:-1));}else schedule();},{passive:false});track.addEventListener('touchcancel',()=>{touch=null;schedule();},{passive:true});
 document.addEventListener('visibilitychange',schedule);document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']}));
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting&&entries[0].intersectionRatio>.25;schedule();},{threshold:[0,.25,.5]}).observe(root);else inView=true;
 root.dataset.activeCampaign=panels[0].dataset.campaignId;schedule();
})();
