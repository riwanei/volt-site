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
  // Démo intégrée à la galerie. Aucun formulaire ou lien d’inscription.
  function permisPreview() {
    return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Autonome · Simulation du permis B</title>
    <style>
    *{box-sizing:border-box}
    body{margin:0;background:#f6f8fc;color:#102144;font:16px/1.35 system-ui,Arial,sans-serif}
    main{min-height:100dvh;display:grid;grid-template-columns:45% 55%}
    figure{background:#173359;margin:0;position:relative;isolation:isolate;overflow:hidden;color:white;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,3vw,48px)}
    img,figure:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:44% 50%;z-index:-2}
    figure:after{content:"";z-index:-1;background:linear-gradient(180deg,#07183bae,transparent 35%,transparent 48%,#07183bed)}
    .logo{display:flex;align-items:center;gap:10px;font-size:clamp(22px,2.4vw,36px);font-weight:bold;letter-spacing:-.05em}
    .logo svg{width:1.55em;color:#d4fc73}
    h1,h2,p{margin:0}
    h1{font-size:clamp(38px,4.4vw,74px);line-height:1.03;letter-spacing:-.06em}
    em{font-family:Georgia,serif;color:#d4fc73;font-weight:400}
    section{align-self:center;width:min(100%,660px);padding:clamp(20px,3vw,50px);margin:auto}
    .heading,.hours,.price{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .heading{color:#184ee5;font-weight:bold;font-size:14px}
    h2{font-size:clamp(30px,3vw,46px);margin:7px 0 20px;letter-spacing:-.06em;line-height:1.12}
    button,select{cursor:pointer;border:none;background:none;color:inherit;font:inherit;font-weight:bold;min-height:44px}
    button:focus-visible,select:focus-visible{outline:3px solid #e6671f;outline-offset:3px}
    .reset{font-size:14px;padding:0;text-decoration:underline;text-underline-offset:4px}
    label,.cap{font-weight:bold}
    select{background:white;border:1px solid #c5cfe3;border-radius:12px;padding:8px 12px;width:100%;display:block;margin:7px 0 16px}
    .gears{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:7px 0 18px}
    .gears button{border:1px solid #c5cfe3;border-radius:12px;background:white;padding:11px 6px}
    button[aria-pressed=true]{color:white;background:#184ee5;border-color:#184ee5}
    .gears span{display:block;font-weight:400;font-size:14px;margin-top:3px}
    .stepper{display:flex;gap:7px;align-items:center;font-weight:bold}
    .stepper button{min-width:42px;border-radius:50%;border:1px solid #becae1;background:white;font-size:23px}
    button:disabled{opacity:.42;cursor:default}
    #qty{min-width:34px;text-align:center;white-space:nowrap}
    .price{background:#102144;color:white;padding:15px 20px;border-radius:16px;margin:18px 0 10px;flex-wrap:wrap}
    .price b{color:#d4fc73;font-size:clamp(30px,3vw,42px);letter-spacing:-.05em;white-space:nowrap}
    small{display:block;font-size:14px;color:#516282;margin-top:3px}
    .price small{color:#c8d6f5}
    @media(max-width:710px){main{display:block}figure{height:clamp(140px,44vw,220px);padding:16px 18px}h1{font-size:clamp(26px,7vw,37px)}h1 br{display:none}figure:after{background:linear-gradient(180deg,#07183bb0,transparent 38%,#07183bbb)}section{padding:16px}h2{font-size:29px;margin:0 0 14px}.gears button{font-size:15px}.price{padding:12px 14px}.stepper{gap:4px}}
    @media(max-width:355px){.hours{flex-wrap:wrap}.gears button{font-size:14px}.price{gap:2px}}
    </style></head>
    <body><main>
      <figure><img hidden alt="Illustration d’une leçon de conduite">
        <div class="logo"><svg viewBox="0 0 50 46" fill="currentColor" aria-hidden="true"><path d="M0 43 20 3h10l20 40H36L26 12h-2L14 43Z"/><path d="M24.6 18h.8l.5 5h-1.8ZM24 27h2l.6 6h-3.2Zm-.9 10h3.8l.7 6h-5.2Z"/></svg>Autonome</div>
        <h1>Le permis, <br><em>à votre rythme.</em></h1>
      </figure>
      <section>
        <div class="heading">Permis B <button class="reset">Réinitialiser</button></div>
        <h2>Mon budget conduite</h2>
        <label for="course">Mon parcours</label>
        <select id="course"><option>Code + conduite</option><option>Code déjà obtenu</option><option>Conduite accompagnée</option></select>
        <div class="cap" id="box">Boîte de vitesses</div>
        <div class="gears" role="group" aria-labelledby="box"><button aria-pressed="true">Manuelle<span>20 leçons</span></button><button aria-pressed="false">Automatique<span>13 leçons</span></button></div>
        <div class="hours"><div><b>Heures en plus</b><small>55 € par heure</small></div>
          <div class="stepper"><button id="minus" aria-label="Retirer une heure">−</button><output id="qty">0 h</output><button id="plus" aria-label="Ajouter une heure">+</button></div>
        </div>
        <div class="price" aria-live="polite" aria-atomic="true"><div>Budget estimé<small id="breakdown"></small></div><b id="total"></b></div>
        <small id="note"></small>
        <small>Maquette non officielle · Visuel généré par IA.</small>
      </section>
    </main>
    <script>
      const q = s=>document.querySelector(s);
      window.addEventListener('message',e=>{
        if(e.source!==parent || typeof e.data!=='string' || !e.data.startsWith('data:image/webp;base64,'))return;
        const photo=q('img');
        photo.src=e.data;
        photo.hidden=false;
      });
      const course=q('#course'), gears=[...document.querySelectorAll('.gears button')];
      const prices=[[1350,1070],[1200,900],[1600,1300]];
      let box=0, hours=0;
      const euros=n=>n.toLocaleString('fr-FR')+' €';
      function update(){
        const price=prices[course.selectedIndex][box];
        gears.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===box)));
        q('#qty').textContent=hours+' h';
        q('#minus').disabled=hours===0;
        q('#plus').disabled=hours===30;
        q('#total').textContent=euros(price+hours*55);
        q('#breakdown').textContent='Forfait '+euros(price)+(hours?' + '+euros(hours*55):'');
        q('#note').textContent=course.selectedIndex===1?'Simulation indicative, code déjà obtenu.':'Examen du code en supplément (30 €).';
      }
      gears.forEach((b,i)=>b.onclick=()=>{box=i;update()});
      q('#plus').onclick=()=>{hours++;update()};
      q('#minus').onclick=()=>{hours--;update()};
      course.onchange=update;
      q('.reset').onclick=()=>{hours=box=course.selectedIndex=0;update()};
      update();
    </script></body></html>`;
  }

  // L'aperçu isolé reçoit uniquement l’illustration locale de la vignette.
  let illustration;
  function sendIllustration(){
    illustration ??= fetch('assets/conduite.webp').then(r=>{
      if(!r.ok)throw Error('Illustration indisponible');
      return r.blob();
    }).then(blob=>new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=reject;
      reader.readAsDataURL(blob);
    }));
    illustration.then(url=>{
      if(sample.hasAttribute('srcdoc'))sample.contentWindow.postMessage(url,'*');
    }).catch(()=>{illustration=null});
  }

  function visit(index){
    pos=(index+collection.length)%collection.length;
    const a=collection[pos], name=a.querySelector('h3').textContent;
    $('#sample-name').textContent=name;
    $('#viewer small').textContent='Démo fictive · '+a.querySelector('.meta span').textContent;
    $('#position').textContent=(pos+1)+' / '+collection.length;
    sample.title='Maquette '+name;
    sample.setAttribute('sandbox',a.dataset.group==='simple'?'':'allow-scripts');
    if(a.dataset.work==='autonome'){
      $('#viewer small').textContent='Simulation non officielle · Avancée';
      sample.removeAttribute('src');
      sample.onload=sendIllustration;
      sample.srcdoc=permisPreview();
    }else{
      sample.onload=null;
      sample.removeAttribute('srcdoc');
      sample.src=a.getAttribute('href')+'?apercu';
    }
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
  const autoLink=new URL(location.href);
  if(autoLink.searchParams.get('maquette')==='autonome' && viewer.showModal){
    const card=works.find(a=>a.dataset.work==='autonome');
    if(card.hidden)filter('mix',false);
    openSample(card);
    autoLink.searchParams.delete('maquette');
    autoLink.hash='projets';
    history.replaceState(history.state,'',autoLink);
  }
  viewer.addEventListener('close',()=>{
    sample.onload=null;
    sample.removeAttribute('srcdoc');
    sample.removeAttribute('src');
  });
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
