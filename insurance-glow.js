(() => {
 const card=document.querySelector('.insurance');if(!card)return;
 let visible=false;
 const update=()=>card.classList.toggle('light-visible',visible&&!document.hidden);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update();},{threshold:.1}).observe(card);
 document.addEventListener('visibilitychange',update);
})();
