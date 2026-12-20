/* Adapted from React Bits DepthCarousel for a standalone static site. */
(() => {
 const root=document.getElementById('galeria'),track=root.querySelector('.gallery-track'),cards=[...track.children];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');const n=cards.length;
 let pos=0,active=0,scale=1,frame=0,drag=null,suppressClick=false;
 track.classList.add('depth-carousel');
 const dialog=document.createElement('dialog');dialog.className='gallery-lightbox';dialog.setAttribute('aria-label','Foto ampliada de la galería');
 const large=document.createElement('img'),close=document.createElement('button');close.type='button';close.className='gallery-lightbox-close';close.setAttribute('aria-label','Cerrar foto ampliada');close.textContent='×';dialog.append(large,close);document.body.append(dialog);
 let previousOverflow='';
 function openPhoto(i){const source=cards[i].querySelector('img');large.src=source.src;large.alt=source.alt;previousOverflow=document.body.style.overflow;dialog.showModal();document.body.style.overflow='hidden';close.focus();}
 close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;track.focus({preventScroll:true});});
 track.setAttribute('aria-label','Fotos de la clínica. Usa las flechas para cambiar y pulsa Intro para ampliar.');
 track.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPhoto(active);}});
 const wrap=x=>((x%n)+n)%n;
 function layout(p){cards.forEach((card,i)=>{let d=wrap(i-p);if(d>n/2)d-=n;const back=Math.max(0,d);const opacity=d<0?Math.max(0,1+d):1;card.style.transform=`translate(-50%,-50%) scale(${scale}) translateX(${100*d}px) translateZ(${-230*d}px) rotateY(${24*Math.min(Math.max(d,0),1)}deg)`;card.style.opacity=opacity;card.style.filter=`brightness(${Math.max(.25,1-back*.2)}) blur(${Math.min(7,back*2.4)}px)`;card.style.zIndex=Math.round(200-d*20);card.style.pointerEvents=opacity>.05?'auto':'none';card.setAttribute('aria-hidden',String(i!==active));card.setAttribute('aria-label',`Foto ${i+1} de ${n}`);});}
 function focus(raw,animate=true){cancelAnimationFrame(frame);active=wrap(raw);let delta=wrap(active-pos);if(delta>n/2)delta-=n;const from=pos,to=pos+delta,start=performance.now();if(reduced.matches||!animate){pos=active;layout(pos);return;}function tick(now){const t=Math.min(1,(now-start)/650);pos=from+(to-from)*(1-Math.pow(1-t,4));layout(pos);if(t<1)frame=requestAnimationFrame(tick);else{pos=active;layout(pos);}}frame=requestAnimationFrame(tick);}
 root.querySelector('[data-gallery="prev"]').addEventListener('click',()=>focus(active-1));root.querySelector('[data-gallery="next"]').addEventListener('click',()=>focus(active+1));
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();focus(active+(e.key==='ArrowRight'?1:-1));}});
 track.addEventListener('pointerdown',e=>{if(e.button!==0)return;cancelAnimationFrame(frame);drag={x:e.clientX,y:e.clientY,pos,id:e.pointerId,moved:false};suppressClick=false;});
 track.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved){if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){drag=null;return;}if(Math.abs(dx)<6)return;drag.moved=true;track.setPointerCapture(e.pointerId);}pos=drag.pos-dx/Math.max(160*scale,60);layout(pos);});
 function end(e){if(!drag)return;const moved=drag.moved;drag=null;if(track.hasPointerCapture(e.pointerId))track.releasePointerCapture(e.pointerId);if(moved){suppressClick=true;focus(Math.round(pos));setTimeout(()=>suppressClick=false,0);}else focus(active);}
 track.addEventListener('pointerup',end);track.addEventListener('pointercancel',end);
 cards.forEach((card,i)=>{card.addEventListener('click',()=>{if(!suppressClick){focus(i);openPhoto(i);}});card.querySelector('img').draggable=false;});
 new ResizeObserver(()=>{scale=Math.min(1,Math.max(.4,track.clientWidth/520));layout(pos);}).observe(track);
 reduced.addEventListener('change',()=>{if(reduced.matches)focus(active,false);});layout(pos);
})();
