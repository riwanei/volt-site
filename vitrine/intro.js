(() => {
  'use strict';
  const box=document.querySelector('#intro'), video=box.querySelector('video');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const period=7900;
  let visible=false, failed=false, active=false, generation=0;
  video.muted=true;
  video.style.animationDuration=period+'ms';
  async function play(){
    const id=++generation;
    if(!video.src)video.src=video.dataset.src;
    try{
      video.currentTime=0;
      await video.play();
      if(id===generation && active)box.classList.add('playing');
    }catch(error){
      if(id===generation){
        failed=true;
        box.classList.remove('playing');
      }
    }
  }
  video.addEventListener('animationiteration',()=>{if(active && !failed)play()});
  function sync(){
    const next=visible && !document.hidden && !reduced.matches && !failed && !document.querySelector('dialog[open]');
    if(next===active)return;
    active=next;
    if(active)play();
    else{
      generation++;
      video.pause();
      box.classList.remove('playing');
    }
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(box);
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  const changes=new MutationObserver(sync);
  document.querySelectorAll('dialog').forEach(el=>changes.observe(el,{attributes:true,attributeFilter:['open']}));
})();
