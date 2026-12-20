document.querySelectorAll('.treatment-toggle').forEach(trigger => {
 const panel=document.getElementById(trigger.getAttribute('aria-controls'));
 const card=trigger.closest('article');
 card.after(panel);
 const close=panel.querySelector('.treatment-close');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let animation=null, opened=!panel.hidden;
 const collapsed={height:'0px',opacity:'0',transform:'scaleX(.35)',paddingTop:'0px',paddingBottom:'0px',marginTop:'0px',borderTopWidth:'0px',borderBottomWidth:'0px'};
 const snapshot=()=>{const s=getComputedStyle(panel);return Object.fromEntries(Object.keys(collapsed).map(k=>[k,s[k]]));};
 function finish(){panel.hidden=!opened;if(!opened)card.classList.remove('treatment-connected');animation=null;panel.dispatchEvent(new Event('treatments-toggle'));}
 function setOpen(next){
  if(next===opened)return;
  const start=panel.hidden?collapsed:snapshot();
  animation?.cancel();animation=null;opened=next;
  if(next){document.dispatchEvent(new CustomEvent('connect-specialty',{detail:panel.id}));card.classList.add('treatment-connected');}
  trigger.setAttribute('aria-expanded',String(next));trigger.querySelector('span').textContent=next?'−':'+';
  if(!next&&panel.contains(document.activeElement))trigger.focus();
  panel.hidden=false;panel.inert=!next;
  const target=next?snapshot():collapsed;
  if(reduced.matches){finish();return;}
  const current=panel.animate([start,target],{duration:next?480:380,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
  animation=current;
  current.onfinish=()=>{if(animation!==current)return;panel.hidden=!opened;current.cancel();finish();};
  panel.dispatchEvent(new Event('treatments-toggle'));
 }
 document.addEventListener('connect-specialty',e=>{if(e.detail!==panel.id&&opened){animation?.cancel();animation=null;opened=false;panel.hidden=true;panel.inert=true;card.classList.remove('treatment-connected');trigger.setAttribute('aria-expanded','false');trigger.querySelector('span').textContent='+';}});
 trigger.addEventListener('click',()=>setOpen(!opened));
 close.addEventListener('click',()=>setOpen(false));
 panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();setOpen(false);}});
 document.addEventListener('open-physio-treatments',()=>{if(panel.id==='treatment-panel')setOpen(true);});
 document.addEventListener('open-specialty-treatments',e=>{if(panel.id==='treatment-'+e.detail)setOpen(true);});
 function settle(){if(animation){animation.cancel();finish();}}
 window.addEventListener('resize',settle);
 reduced.addEventListener('change',()=>{if(reduced.matches)settle();});
});