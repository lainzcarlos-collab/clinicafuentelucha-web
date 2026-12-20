(() => {
 const button=document.querySelector('.top-appointment');
 const cards=document.querySelector('#especialidades .grid');
 const bar=document.querySelector('.top');
 if(!button||!cards)return;
 button.addEventListener('click',event=>{
  event.preventDefault();
  const top=cards.getBoundingClientRect().top+window.scrollY-(bar?.getBoundingClientRect().height||0)-12;
  window.scrollTo({top:Math.max(0,top),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  cards.setAttribute('tabindex','-1');
  cards.focus({preventScroll:true});
 });
})();
