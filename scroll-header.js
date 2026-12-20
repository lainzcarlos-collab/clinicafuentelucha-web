(() => {
 const bar=document.querySelector('.top'),logo=document.querySelector('.clinic-header .logo');
 if(!bar||!logo)return;
 const update=()=>{const visible=logo.getBoundingClientRect().bottom<=0;bar.classList.toggle('is-visible',visible);bar.inert=!visible;bar.setAttribute('aria-hidden',String(!visible));};
 new IntersectionObserver(update,{threshold:[0,1]}).observe(logo);
 window.addEventListener('pageshow',update);
 window.addEventListener('resize',update);
 update();
})();
