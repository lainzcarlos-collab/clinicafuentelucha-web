// Reveal treatment cards as they enter the scroll area. No global keyboard handlers.
document.querySelectorAll('.treatment-list').forEach(list => {
  const wrapper=list.parentElement, details=list.closest('.treatment-expander');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const animations=new Map();
  function fades(){
    wrapper.style.setProperty('--fade-top',Math.min(list.scrollTop/28,1));
    wrapper.style.setProperty('--fade-bottom',Math.min(Math.max(list.scrollHeight-list.clientHeight-list.scrollTop,0)/28,1));
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting||details.hidden||reduced.matches)return;
      animations.get(entry.target)?.cancel();
      animations.set(entry.target,entry.target.animate([
        {opacity:0,transform:'scale(.85) translateY(12px)'},
        {opacity:1,transform:'scale(1) translateY(0)'}
      ],{duration:280,delay:Math.min(Number(entry.target.dataset.index)*45,150),easing:'ease-out'}));
    });
  },{root:list,threshold:.5});
  [...list.children].forEach((li,i)=>{li.dataset.index=i;observer.observe(li);});
  details.addEventListener('treatments-toggle',()=>requestAnimationFrame(fades));
  list.addEventListener('scroll',fades,{passive:true});
  new ResizeObserver(fades).observe(list);
  reduced.addEventListener('change',()=>{if(reduced.matches)animations.forEach(a=>a.cancel());});
  fades();
});