(() => {
  'use strict';
  const demo = document.querySelector('#showcase');
  const dialog = document.querySelector('#presentation');
  const holder = document.querySelector('#methode');
  const play = demo.querySelector('#walk');
  const expand = demo.querySelector('#enlarge');
  const steps = [...demo.querySelectorAll('[data-phase]')];
  const colors = [...demo.querySelectorAll('[data-palette]')];
  const captions = [
    ['La photo', 'Pour cette fleuriste, je pars de deux pavots. Je choisis un fond uni pour faire ressortir la texture des pétales.'],
    ['Le nom', 'J’agrandis le nom de la boutique pour qu’il se lise dès le premier regard, même sur téléphone.'],
    ['Le relief', 'Je fais passer quelques pétales devant les lettres. La photo et le nom forment une seule composition.'],
    ['La prise de contact', 'J’indique le métier, la ville et les prestations. Pour les futurs mariés, je mets la demande de devis à portée de main.'],
    ['La touche finale', 'J’ajuste les ombres et le grain du papier. Essayez les trois palettes pour voir comment la même page change de ton.']
  ];
  const models = {
    match: {
      name:'MATCH', subject:'Raquettes de tennis et balles jaunes', sector:'Tennis',
      image:[736,981,'translate(252 0) scale(.675)'], front:'tennis-front',
      type:[500,431,305,910], mast:['✳','Tennis club','Lyon · 69'], foot:['Cours et stages','Tous niveaux','Réserver un cours'],
      colors:[['Balle','#dbff34','#08080b'],['Glace','#9be9ff','#06090c'],['Blanc','#ffffff','#0c0b10']],
      copy:[
        'Je pars de ces raquettes en équilibre. Les balles jaunes dessinent une ligne qui traverse toute la photo.',
        'J’incline les lettres de MATCH dans le sens des raquettes et je choisis une couleur qui tranche sur le noir.',
        'Je fais passer les balles devant les lettres. Le cordage reste en arrière-plan.',
        'Un joueur qui découvre le club voit tout de suite où réserver son premier cours.',
        'Je fonds les bords de la photo dans le noir. Le jaune rappelle les balles, le bleu reprend le cadre de la raquette.'
      ]
    },
    outfit: {
      name:'OUTFIT',subject:'Pull torsadé bordeaux, chemise blanche, pantalon et baskets',sector:'Mode',
      image:[735,813,'translate(314 205) scale(.51)'], clip:'look-cut',
      type:[500,275,250,912],mast:['O.','Vestiaire homme','Automne / Hiver'],foot:['La maille torsadée','Silhouette N° 01','Voir la tenue'],
      colors:[['Lin','#57151f','#eee3d2'],['Brume','#253647','#c2d2da'],['Bordeaux','#ffebd4','#4e0a1d']],
      copy:[
        'La chemise, le pull, le pantalon et les baskets sont déjà assortis. Je garde cette tenue à plat pour la montrer en entier.',
        'J’écris OUTFIT en capitales fines, comme sur une couverture de magazine.',
        'Je détoure la silhouette et je glisse le haut du pantalon et le col devant le titre.',
        'Je propose de découvrir la tenue complète. Le visiteur peut ensuite choisir les pièces qui lui plaisent.',
        'Une ombre légère détache les vêtements du fond. Entre le lin et le bordeaux, le même ensemble passe du jour au soir.'
      ]
    },
    mc20: {
      name:'MC20',subject:'Coupé rouge bordeaux',sector:'Automobile',
      image:[736,920,'translate(205 154) scale(.8)'],clip:'coupe-cut',
      type:[500,273,239,890],mast:['◈','Gran Turismo','Collection GT'],foot:['Coupé sport','Sur rendez-vous','Demander un essai'],
      colors:[['Argent','#211e21','#dbd9d7'],['Carmin','#fff5e4','#800e20'],['Nuit','#e2e7ec','#18212f']],
      copy:[
        'La photo réunit deux vues du coupé. Je les sépare pour que le visiteur puisse passer de l’une à l’autre.',
        'J’étire le nom du modèle sur toute la largeur, dans l’axe des phares.',
        'Le toit passe devant le bas des lettres. Je garde le pare-brise et les contours de la carrosserie bien dégagés.',
        'Pour le garage, je mets en avant une action simple, la demande d’essai sur rendez-vous.',
        'Une ombre sous les roues pose la voiture au sol. Changez de vue pour découvrir les lignes de l’arrière.'
      ]
    },
    ciao: {
      name:'CIAO',subject:'Six canettes Ciao Energy, fruits frais et éclaboussures',sector:'Boisson',
      image:[675,675,'translate(0 -61) scale(1.482)'],front:'cans-cut',
      type:[500,330,327,885],mast:['✹','Ciao Energy','Les saveurs'],foot:['Six saveurs','À boire frais','Où nous trouver'],
      colors:[['Neige','#fffefa','#09345d'],['Soleil','#fff25b','#112640'],['Menthe','#9fffe0','#072f39']],
      copy:[
        'Je resserre le cadre autour des six canettes et je garde le ciel pour le nom de la marque.',
        'Les quatre lettres de CIAO occupent le ciel. Leur forme ronde rappelle le lettrage des canettes.',
        'Je fais passer les canettes devant le bas du titre. Chacune garde sa couleur et son étiquette.',
        'Une fois les saveurs présentées, je propose au visiteur de trouver un point de vente.',
        'J’assombris le bas de la photo pour que le texte reste lisible sur les canettes. Le ciel garde tout son éclat.'
      ]
    },
    trame:{
      name:'TRAME',subject:'Villa contemporaine',sector:'Architecture',
      mast:['◩','Atelier d’architecture','01 / Façade'],foot:['Villa Horizon','Maison individuelle','Parler du projet ↗'],
      colors:[['Calque','#252622','#f6f3e9'],['Bleu','#f2f7ff','#123f7b'],['Sable','#482718','#e8c094']],
      copy:[
        'Sur cette feuille, on voit la maison de face et les pièces vues du dessus. Je garde les deux dessins et je les présente séparément.',
        'Sur la façade, TRAME reprend les lignes horizontales de la maison. Sur le plan, je tourne le nom pour libérer la surface du dessin.',
        'Je glisse le nom de l’atelier derrière le toit. Sur le plan intérieur, je dégage la marge pour laisser apparaître les murs et les ouvertures.',
        'Sous les deux dessins, le nom de la villa et le bouton de contact restent à la même place.',
        'Je reprends les repères du papier quadrillé. Passez de la façade au plan, puis activez la loupe pour explorer les détails.'
      ]
    },
    flora:{
      name:'Flora',subject:'Deux pavots orange',sector:'Fleurs',
      colors:[['Ivoire','#38170e','#f6e5c9'],['Forêt','#fff1cf','#0e3329'],['Moka','#f4d9a0','#5b4632']],
      copy:captions.map(pair=>pair[1])
    }
  };
  const q = s=>demo.querySelector(s);
  const examples = [...demo.querySelectorAll('[data-example]')];
  const base=q('.poster:not(.concept)'), custom=q('.concept'), flip=q('#flip-car');
  let current, model, back=false;
  const changeView=q('#change-view'), zoom=q('#magnify'), sheet=q('.sheet');
  let plan=false, magnified=false, point;
  function setView(showPlan){
    plan=showPlan;
    sheet.querySelectorAll('.tracing').forEach(layer=>layer.setAttribute('href',plan?'#drawing-plan':'#drawing-elevation'));
    demo.dataset.drawing=plan?'plan':'facade';
    changeView.textContent=plan?'Voir la façade':'Voir le plan';
    q('.concept .mast span:last-child').textContent=plan?'02 / Plan':'01 / Façade';
    setLens(false);
  }
  function focusDetail(x,y){
    x=Math.max(63,Math.min(x,937));
    y=Math.max(110,Math.min(y,536));
    point={x,y};
    const cx=Math.max(146,Math.min(x,854)),cy=Math.max(146,Math.min(y,499));
    for(const circle of [q('#glass-spot'),q('#glass-rim')]){
      circle.setAttribute('cx',cx);
      circle.setAttribute('cy',cy);
    }
    q('#enlarged').setAttribute('transform','translate('+cx+' '+cy+') scale(2.2) translate('+(-x)+' '+(-y)+')');
  }
  function setLens(on){
    magnified=on;
    demo.classList.toggle('magnified',on);
    zoom.setAttribute('aria-pressed',String(on));
    if(on)focusDetail(plan?688:502,plan?338:373);
  }
  changeView.addEventListener('click',()=>{
    setView(!plan);
    describe();
  });
  zoom.addEventListener('click',()=>setLens(!magnified));
  function follow(e){
    if(!magnified)return;
    const rect=sheet.getBoundingClientRect();
    focusDetail((e.clientX-rect.left)*1000/rect.width,(e.clientY-rect.top)*645/rect.height);
  }
  sheet.addEventListener('pointermove',follow);
  sheet.addEventListener('pointerdown',e=>{
    if(!magnified)return;
    sheet.setPointerCapture(e.pointerId);
    follow(e);
  });
  zoom.addEventListener('keydown',e=>{
    if(!magnified || !['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    e.stopPropagation();
    focusDetail(point.x+({ArrowRight:32,ArrowLeft:-32}[e.key]||0),
                point.y+({ArrowDown:32,ArrowUp:-32}[e.key]||0));
  });
  demo.addEventListener('keydown',e=>{
    if(magnified && e.key==='Escape'){e.preventDefault();setLens(false)}
  });
  function paint(index) {
    demo.dataset.blueprint=String(current==='trame' && index===1);
    const [,ink,paper]=model.colors[index];
    demo.style.setProperty('--paper',paper);
    demo.style.setProperty('--print',ink);
    colors.forEach((b,i)=>{
      const [name,letter,page]=model.colors[i];
      b.textContent=name;
      b.style.setProperty('--tone',['match','ciao'].includes(current)?letter:page);
      b.setAttribute('aria-pressed',String(i===index));
    });
  }
  function positionPhoto() {
    const [width,height,transform]=model.image;
    const source=q('.source-image');
    source.setAttribute('width',width);
    source.setAttribute('height',height);
    const clip=back?'back-cut':model.clip;
    const cut=id=>id?'url(#'+id+')':'none';
    source.setAttribute('clip-path',cut(clip));
    source.setAttribute('mask',cut(current==='match'?'feather':''));
    demo.querySelectorAll('.position').forEach(g=>g.setAttribute('transform',back?'translate(205 -190) scale(.8)':transform));
    q('.foreground use').setAttribute('clip-path',cut(model.front));
    flip.textContent=back?'Voir l’avant ↻':'Voir l’arrière ↻';
  }
  function select(key,link=false) {
    stop();
    model=models[key];
    current=key;
    demo.dataset.model=key;
    back=false;
    setLens(false);
    const isFlora=key==='flora';
    base.hidden=!isFlora;
    custom.hidden=isFlora;
    if(!isFlora) {
      const url='assets/'+key+'.webp';
      q('.original').src=url;
      if(key==='trame'){
        setView(false);
      }else{
        q('.source-image').setAttribute('href',url);
        positionPhoto();
        const title=q('.word');
        title.textContent=model.name;
        ['x','y','font-size','textLength'].forEach((a,i)=>title.setAttribute(a,model.type[i]));
      }
      demo.querySelectorAll('.concept .mast > *').forEach((el,i)=>el.textContent=model.mast[i]);
      ['.signature strong','.signature i','.signature b'].forEach((s,i)=>q('.concept '+s).textContent=model.foot[i]);
    }
    q('.eyebrow').textContent='Galerie · '+model.sector;
    q('.fiction').textContent=model.name+' · Concept fictif';
    q('#use-style').dataset.inspiration=model.name+' / '+model.sector;
    dialog.setAttribute('aria-label','Présentation · '+model.name);
    examples.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.example===key)));
    paint(0);
    show(5);
    if(link) {
      const url=new URL(location.href);
      url.searchParams.set('style',key);
      url.hash='methode';
      history.replaceState(history.state,'',url);
    }
  }
  examples.forEach(b=>b.addEventListener('click',()=>select(b.dataset.example,true)));
  flip.addEventListener('click',()=>{
    back=!back;
    positionPhoto();
    describe();
  });
  function describe(){
    let view='';
    if(current==='mc20' && phase!==1)view=back?', vue arrière':', vue avant';
    if(current==='trame')view=phase===1?', photo du plan et de la façade':plan?', plan du rez-de-chaussée':', façade principale';
    (current==='flora'?base:custom).setAttribute('aria-label',model.name+', concept fictif. '+model.subject+view+'. '+model.copy[phase-1]);
  }
  let timer = null, phase = 5, paused = false;
  function show(n) {
    phase = n;
    demo.dataset.step = n;
    steps.forEach((btn, i) => {
      btn.setAttribute('aria-pressed',String(i+1 === n));
      btn.classList.toggle('seen',i < n);
    });
    demo.querySelector('#stage-label').textContent = n + ' / 5 · ' + captions[n-1][0];
    demo.querySelector('#stage-copy').textContent = model.copy[n-1];
    flip.hidden=current!=='mc20'||n===1;
    changeView.hidden=current!=='trame'||n===1;
    zoom.hidden=current!=='trame'||n<4;
    if(magnified)setLens(false);
    describe();
  }
  function stop(resume = false) {
    clearInterval(timer);
    timer = null;
    paused = resume;
    play.querySelector('span').textContent = paused ? 'Reprendre' : 'Voir les 5 étapes';
    play.querySelector('path').setAttribute('d','M3 1 15 8 3 15Z');
  }
  play.addEventListener('click', () => {
    if(timer !== null) return stop(true);
    if(!paused) show(1);
    paused = false;
    play.querySelector('span').textContent = 'Pause';
    play.querySelector('path').setAttribute('d','M3 1h4v14H3ZM9 1h4v14H9Z');
    timer = setInterval(() => {
      show(phase+1);
      if(phase === 5) stop();
    }, 4700);
  });
  steps.forEach((button,i) => button.addEventListener('click', () => {
    stop(); show(i+1);
  }));
  colors.forEach((button,i)=>button.addEventListener('click',()=>paint(i)));
  document.addEventListener('visibilitychange', () => {
    if(document.hidden && timer !== null) stop(true);
  });
  expand.addEventListener('click', () => {
    holder.style.minHeight = holder.offsetHeight+'px';
    dialog.append(demo);
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    holder.append(demo);
    holder.style.minHeight = '';
    if(timer !== null) stop(true);
    expand.focus({preventScroll:true});
  });
  dialog.addEventListener('keydown', e => {
    if(e.altKey || e.metaKey || e.ctrlKey || !['ArrowRight','ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    if(e.target.closest('.examples')){
      const index=examples.indexOf(e.target.closest('button'));
      const next=examples[(index+(e.key==='ArrowRight'?1:-1)+examples.length)%examples.length];
      next.click();
      next.focus();
      return;
    }
    stop();
    show((phase + (e.key === 'ArrowRight' ? 0 : 3)) % 5 + 1);
  });
  if ("IntersectionObserver" in window && matchMedia("(hover:none)").matches) {
    const observation = new IntersectionObserver(items => {
      items.forEach(item => item.target.classList.toggle("lit", item.isIntersecting));
    }, {rootMargin:"-20% 0px -24% 0px"});
    document.querySelectorAll(".offers article").forEach(article => observation.observe(article));
  }
  const requested=new URLSearchParams(location.search).get('style');
  select(Object.hasOwn(models,requested)?requested:'match');
})();
