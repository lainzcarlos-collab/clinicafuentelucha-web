// CardNav interaction adapted for a standalone static site; no React runtime required.
(() => {
  const nav=document.querySelector('.cn'), toggle=nav.querySelector('.cn-toggle'), panel=document.getElementById('cn-content');

  const cards=[...panel.querySelectorAll('.cn-card')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let opened=false, running=[];
  function setOpen(next, restore=false){
    running.forEach(a=>a.cancel());running=[];opened=next;
    toggle.setAttribute('aria-expanded',String(next));

    toggle.setAttribute('aria-label',next?'Cerrar menú':'Abrir menú');
    if(restore)toggle.focus();
    panel.inert=!next;
    if(next){
      panel.hidden=false;
      if(!reduce.matches){
        running.push(panel.animate([{height:'0px'},{height:panel.scrollHeight+'px'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'}));
        cards.forEach((c,i)=>running.push(c.animate([{opacity:0,transform:'translateY(35px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,delay:100+i*70,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'})));
      }
    }else if(!reduce.matches&&!panel.hidden){
      const a=panel.animate([{height:panel.scrollHeight+'px'},{height:'0px'}],{duration:220,easing:'ease-in-out'});running.push(a);a.onfinish=()=>{if(!opened)panel.hidden=true;};
    }else panel.hidden=true;
  }
  panel.inert=true;
  toggle.addEventListener('click',()=>setOpen(!opened));

  nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){e.preventDefault();setOpen(false,true);}});
  panel.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;setOpen(false);running.forEach(animation=>animation.cancel());running=[];panel.hidden=true;if(a.hash){const destination=document.querySelector(a.hash);if(destination){if(a.hash==="#fisioterapia"){document.dispatchEvent(new Event("open-physio-treatments"));}if(a.hash==="#psicologia"||a.hash==="#estetica")document.dispatchEvent(new CustomEvent("open-specialty-treatments",{detail:a.hash.slice(1)}));destination.tabIndex=-1;destination.focus({preventScroll:true});}}});
  document.addEventListener('click',e=>{if(opened&&!nav.contains(e.target))setOpen(false, panel.contains(document.activeElement));});
  window.addEventListener('resize',()=>{running.forEach(a=>a.cancel());running=[];panel.hidden=!opened;});
})();


const clinicTop = document.querySelector('.top');
new ResizeObserver(() => document.documentElement.style.setProperty('--top-height', clinicTop.offsetHeight + 'px')).observe(clinicTop);


