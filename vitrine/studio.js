(() => {
  'use strict';
  const $ = s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
  const bar=$('#bar'), menu=$('#menu'), links=all('#links a');
  function toggle(open){
    bar.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
  }
  menu.addEventListener('click',()=>toggle(!bar.classList.contains('open')));
  document.addEventListener('click',event=>{if(!menu.contains(event.target))toggle(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && bar.classList.contains('open')){toggle(false);menu.focus()}
  });
  const targets=links.map(a=>$(a.hash));
  function updateNav(){
    bar.classList.toggle('scrolled',scrollY>45);
    let at=0;
    targets.forEach((s,i)=>{if(s.getBoundingClientRect().top<=Math.max(108,innerHeight*.32))at=i});
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)at=links.length-1;
    links.forEach((a,i)=>{
      if(i===at)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  updateNav();
  window.addEventListener('scroll',updateNav,{passive:true});
  window.addEventListener('resize',()=>{toggle(false);updateNav()});
  const viewer=$('#viewer'), frame=$('.frame'), sample=$('iframe'), brief=$('#brief');
  const selector=$('#choice'), idea=$('#idea'), sms=$('#sms'), feedback=$('#feedback'), manual=$('#manual');
  let inspiration='';
  function setSize(size){
    frame.classList.toggle('narrow',size==='phone');
    all('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===size)));
  }
  all('[data-size]').forEach(b=>b.addEventListener('click',()=>setSize(b.dataset.size)));
  const works=all('[data-work]'), levels=all('[data-level]');
  let collection=works, pos=0, selected='mix';
  function filter(level, update){
    selected=level;
    levels.forEach(b=>b.setAttribute('aria-pressed',String(level===b.dataset.level)));
    works.forEach(a=>a.hidden=!(level==='tout'||a.dataset.group===level||(level==='mix'&&a.hasAttribute('data-pick'))));
    if(update){
      const u=new URL(location.href);
      u.searchParams.set('niveau',level);
      u.hash='projets';
      history.replaceState(history.state,'',u);
    }
  }
  const initial=new URLSearchParams(location.search).get('niveau');
  filter(levels.some(b=>b.dataset.level===initial)?initial:'mix',false);
  levels.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.level,true)));
  function visit(index){
    pos=(index+collection.length)%collection.length;
    const a=collection[pos], name=a.querySelector('h3').textContent;
    $('#sample-name').textContent=name;
    $('#viewer small').textContent='Démo fictive · '+a.querySelector('.meta span').textContent;
    $('#position').textContent=(pos+1)+' / '+collection.length;
    sample.title='Maquette '+name;
    sample.setAttribute('sandbox',a.dataset.group==='simple'?'':'allow-scripts');
    sample.src=a.getAttribute('href')+'?apercu';
  }
  function openSample(a,fromMethod=false){
    collection=fromMethod?works:works.filter(w=>!w.hidden);
    visit(collection.indexOf(a));
    setSize('wide');
    viewer.showModal();
  }
  works.forEach(a=>a.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!viewer.showModal)return;
    event.preventDefault();
    openSample(a);
  }));
  $('#sample-prev').addEventListener('click',()=>visit(pos-1));
  $('#sample-next').addEventListener('click',()=>visit(pos+1));
  $('#try-demo').addEventListener('click',()=>{
    const target=works.find(a=>a.dataset.work===$('#showcase').dataset.model);
    if(target)openSample(target,true);
  });
  viewer.addEventListener('close',()=>sample.removeAttribute('src'));
  all('dialog').forEach(d=>{
    d.querySelector('.close').addEventListener('click',()=>d.close());
    d.addEventListener('click',event=>{
      if(event.target!==d)return;
      const r=d.getBoundingClientRect();
      if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)d.close();
    });
  });
  function message(){
    const formula=selector.value?'de la formule VOLT '+selector.value:'d’une page vitrine';
    const reference=inspiration?' La maquette « '+inspiration+' » m’intéresse.':'';
    return 'Bonjour, j’aimerais vous parler '+formula+'.'+reference+'\n'+(idea.value.trim()?idea.value.trim()+'\n':'')+'Quand seriez-vous disponible pour en parler ?';
  }
  function updateSMS(){
    const separator=/iPhone|iPad|iPod/.test(navigator.userAgent)?'&':'?';
    sms.href='sms:+33749072309'+separator+'body='+encodeURIComponent(message());
    feedback.textContent=inspiration?'Le message mentionnera la maquette « '+inspiration+' ». Vous confirmez l’envoi sur votre téléphone.':'Vous relisez et envoyez le message depuis votre téléphone.';
    manual.hidden=true;
  }
  all('[data-contact]').forEach(btn=>btn.addEventListener('click',()=>{
    inspiration=viewer.open?$('#sample-name').textContent:(btn.dataset.inspiration||'');
    if(viewer.open)viewer.close();
    selector.value=btn.dataset.contact||'';
    updateSMS();brief.showModal();
  }));
  selector.addEventListener('change',updateSMS);
  idea.addEventListener('input',updateSMS);
  sms.addEventListener('click',()=>feedback.textContent='Si votre appareil ne propose pas de SMS, utilisez Copier puis envoyez le texte au 07 49 07 23 09.');
  $('#copy').addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(message());
      feedback.textContent='Message copié. Vous pouvez le coller dans un SMS au 07 49 07 23 09.';
    }catch{
      manual.value=message();manual.hidden=false;manual.focus();manual.select();
      feedback.textContent='Copiez le texte sélectionné et collez-le dans votre messagerie.';
    }
  });
})();
