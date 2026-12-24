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
  const idea=$('#idea'), sms=$('#sms'), feedback=$('#feedback'), manual=$('#manual');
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
  // Simulation intégrée. Tous les tarifs sont fictifs et le calcul reste local.
  function nacrePreview() {
    return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Nacre · Soins automobiles</title>
    <style>
    *{box-sizing:border-box}body,h1,h2,p,figure{margin:0}body{background:#f9f6ec;color:#113e32;font:16px/1.35 Arial,sans-serif}
    main{display:grid;grid-template-columns:47% 53%;min-height:100svh}
    figure{position:relative;isolation:isolate;overflow:hidden;background:#061711;color:#fff4db;display:flex;flex-direction:column;justify-content:space-between;padding:7%}
    img,figure:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% 50%;z-index:-2}
    figure:after{content:"";z-index:-1;background:linear-gradient(#050f0be0,transparent 45%,#01100d30 62%,#06110ff5)}
    .label{font:bold 11px/1.3 Arial;letter-spacing:.16em;text-transform:uppercase}
    h1{font:normal 13.4vw/.98 Georgia,serif;letter-spacing:-.05em;margin:8px 0}
    .caption{font:italic 3.25vw/1.02 Georgia,serif;letter-spacing:-.04em}
    section{width:100%;max-width:740px;margin:auto;padding:clamp(23px,4vw,70px)}
    button{border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0}
    .row{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .reset{font-size:13px;text-decoration:underline;text-underline-offset:3px}
    h2{font:normal clamp(31px,4.2vw,72px)/1.03 Georgia,serif;letter-spacing:-.065em;margin:22px 0}
    .sizes{display:flex;gap:6px;margin-bottom:22px}
    .sizes button{font-weight:bold;font-size:14px;border:1px solid #12382a44;flex:1;padding:12px 0;border-radius:28px}
    [aria-pressed=true],.review{background:#103b30;color:#fff8e4}
    .option{display:flex;align-items:center;gap:13px;padding:18px 0;border-top:1px solid #183b3038;cursor:pointer}
    .option b{margin-left:auto;white-space:nowrap}strong,.option b{letter-spacing:-.025em}
    small{display:block;color:#54685e;font-size:13px;margin-top:3px}
    input{accent-color:#103b30;flex:none;width:20px;height:20px;margin:0}
    .balance{border-top:1px solid #183b3038;padding:18px 0}.balance strong{font-size:clamp(30px,3.8vw,52px);letter-spacing:-.065em}
    .review{width:100%;padding:16px;font-weight:bold;border-radius:40px}.review:hover{background:#205545}
    .note{text-align:center;font-size:12px;margin:12px 0 0}.sum{display:block;white-space:pre-line;line-height:1.75;margin-bottom:22px}
    button:focus-visible,input:focus-visible{outline:2px solid #b45823;outline-offset:3px}
    @media(max-width:720px){main{display:block}figure{padding:21px 6%;min-height:205px;height:34svh;max-height:300px}img{object-position:73% 45%}
    h1{font-size:min(21vw,100px)}.caption{font-size:25px}section{padding:25px 6%}h2{font-size:36px;margin:14px 0 20px}
    .option{gap:9px;padding:14px 0}.sizes{margin-bottom:20px}.label{font-size:10px}.option b,strong{font-size:15px}.sizes button{font-size:13px}}
    </style></head>
    <body><main><figure><img hidden alt="Reflets sur un coupé vert après lavage">
    <div><p class="label">Atelier de detailing</p><h1>Nacre</h1></div>
    <p class="caption">La brillance,<br>jusque dans les détails.</p></figure>
    <section>
    <div class="row"><span class="label">Votre estimation</span><button class="reset">Réinitialiser</button></div>
    <h2 id="title" tabindex="-1">Quels soins pour votre auto ?</h2>
    <div id="options"><div role="group" aria-label="Gabarit du véhicule" class="sizes"><button>Citadine</button><button>Berline</button><button>SUV</button></div>
    <div id="care"></div></div>
    <div id="summary" hidden><p class="sum"></p></div>
    <div class="row balance" aria-live="polite"><div>Total estimé<small id="duration"></small></div><strong id="total"></strong></div>
    <button class="review">Voir le récapitulatif</button>
    <small class="note">Simulation VOLT · Tarifs fictifs · Aucune réservation</small>
    </section></main>
    <script>
    const q=s=>document.querySelector(s);
    window.addEventListener('message',e=>{
      if(e.source!==parent || typeof e.data!=='string' || !e.data.startsWith('data:image/webp;base64,'))return;
      q('img').src=e.data;q('img').hidden=false;
    });
    const cars=[...document.querySelectorAll('.sizes button')];
    const services=[
      ['Lavage extérieur','Carrosserie, jantes et vitres',[45,55,65],[45,60,75]],
      ['Intérieur complet','Sièges, tapis et plastiques',[65,80,95],[75,90,120]],
      ['Lustrage','Finition de la peinture après lavage',[120,150,180],[120,150,180]],
      ['Cire protectrice','Protection de la carrosserie lavée',[35,45,55],[30,45,60]]
    ];
    let car=0,review=false;
    q('#care').innerHTML=services.map(s=>'<label class="option"><input type="checkbox"><span><strong>'+s[0]+'</strong><small>'+s[1]+'</small></span><b></b></label>').join('');
    const checks=[...document.querySelectorAll('input')];
    function refresh(){
      let total=0,time=0,lines=[cars[car].textContent];
      cars.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===car)));
      checks.forEach((c,i)=>{
        const [title,,prices,minutes]=services[i],price=prices[car];
        c.parentNode.querySelector('b').textContent=price+' €';
        if(c.checked){total+=price;time+=minutes[car];lines.push(title+' · '+price+' €')}
      });
      q('#total').textContent=total+' €';
      q('#duration').textContent=time?(time>=60?Math.floor(time/60)+' h ':'')+(time%60?time%60+' min':''):'Sélectionnez un soin';
      q('.sum').textContent=lines.join(String.fromCharCode(10));
      q('#summary').hidden=!review;q('#options').hidden=review;
      q('#title').textContent=review?'Votre sélection':'Quels soins pour votre auto ?';
      q('.review').disabled=!total;q('.review').style.opacity=total?1:.5;
      q('.review').textContent=review?'Modifier mes choix':'Voir le récapitulatif';
    }
    function reset(){car=0;review=false;checks.forEach((c,i)=>c.checked=i<2);refresh()}
    cars.forEach((b,i)=>b.onclick=()=>{car=i;refresh()});
    checks.forEach((c,i)=>c.onchange=()=>{
      if(i>=2&&c.checked)checks[0].checked=true;
      if(!checks[0].checked)checks[2].checked=checks[3].checked=false;
      refresh()
    });
    q('.reset').onclick=reset;q('.review').onclick=()=>{review=!review;refresh();q('#title').focus()};reset();
    </script></body></html>`;
  }

  // L'aperçu isolé reçoit uniquement l’illustration locale de la vignette.
  let illustration;
  function sendIllustration(){
    illustration ??= fetch('assets/nacre.webp').then(r=>{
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
    if(a.dataset.work==='nacre'){
      $('#viewer small').textContent='Démo fictive · Avancée';
      sample.removeAttribute('src');
      sample.onload=sendIllustration;
      sample.srcdoc=nacrePreview();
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
  const demoLink=new URL(location.href);
  if(demoLink.searchParams.get('maquette')==='nacre' && viewer.showModal){
    const card=works.find(a=>a.dataset.work==='nacre');
    if(card.hidden)filter('mix',false);
    openSample(card);
    demoLink.searchParams.delete('maquette');
    demoLink.hash='projets';
    history.replaceState(history.state,'',demoLink);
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
  const quantity=$('#quantity');
  const creation=Number($('#base-price').dataset.price);
  const service=$('#service-price').dataset;
  const monthly=Number(service.fee),months=Number(service.months);
  const money=n=>n.toLocaleString('fr-FR')+' €';
  function estimate(){
    const n=quantity.valueAsNumber;
    const count=Number.isSafeInteger(n)&&n>=0&&Number.isSafeInteger(n*40+750)?n:0;
    const range=base=>count?money(base+25*count)+' à '+money(base+40*count):money(base);
    const label=count===1?'1 option':count+' options';
    return {count,label,extras:range(0),initial:range(creation),year:range(creation+monthly*months)};
  }
  function summary(){
    const {count,label,year}=estimate();
    return 'Création à '+money(creation)+(count?' avec '+label+' à chiffrer':' sans option')+'. Abonnement obligatoire à '+money(monthly)+'/mois pendant '+months+' mois, puis résiliable chaque mois au même tarif. Budget sur un an de '+year+' hors TVA éventuelle, domaine et hébergement.';
  }
  function showEstimate(){
    const {count,label,extras,initial,year}=estimate();
    $('#extra-count').textContent=count?label:'Options';
    $('#extra-price').textContent=extras;
    $('#initial-price').textContent=initial;
    $('#year-price').textContent=year;
    $('#year-price').classList.toggle('range',count>0);
    $('#clear-extras').disabled=$('#minus').disabled=!count;
    $('#estimate-brief').textContent=summary();
  }
  function setCount(n){
    quantity.value=String(Math.max(0,n));
    showEstimate();
  }
  quantity.addEventListener('input',showEstimate);
  quantity.addEventListener('blur',()=>setCount(estimate().count));
  $('#plus').addEventListener('click',()=>setCount(estimate().count+1));
  $('#minus').addEventListener('click',()=>setCount(estimate().count-1));
  $('#clear-extras').addEventListener('click',()=>{
    setCount(0);
    quantity.focus({preventScroll:true});
  });
  $('#edit-options').addEventListener('click',()=>{
    brief.close();
    quantity.focus();
    quantity.scrollIntoView({block:'center'});
  });
  window.addEventListener('pageshow',showEstimate);
  showEstimate();
  function message(){
    const reference=inspiration?' La maquette « '+inspiration+' » m’intéresse.':'';
    return 'Bonjour, je souhaite un devis pour mon site vitrine.'+reference+'\n'+summary()+'\n'+(idea.value.trim()?idea.value.trim()+'\n':'')+'Quand seriez-vous disponible pour en parler ?';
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
    showEstimate();
    updateSMS();brief.showModal();
  }));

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
