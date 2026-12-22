/* A branching discharge over two moving cloud layers. No frame loop while idle. */
(() => {
  'use strict';
  const root = document.documentElement;
  const scene = document.querySelector('.landscape');
  const control = document.querySelector('#weather-toggle');
  const canvas = scene.querySelector('.discharge');
  const impact = scene.querySelector('.impact');
  const ctx = canvas.getContext('2d');
  if (!ctx || !canvas.animate || !CSS.supports('width','1cqw') || !CSS.supports('clip-path','polygon(0 0,0 100%,100% 0)')) return;

  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const random = (lo,hi) => lo + Math.random() * (hi - lo);
  const clamp = (x,lo,hi) => Math.max(lo,Math.min(x,hi));
  const offset = 860;
  const W = 1881, H = 836;
  // Coordinates on the ridge, with the brightest strike reserved for the summit.
  const peaks = [[1366,490],[1225,577],[1508,553],[1591,571],[1418,530],[1309,535]];
  let visible = false, running = false, ready = false, paused = media.matches;
  let stroke = null, glow = null, count = 0, previous = 0;

  // Midpoint displacement perpendicular to each segment, with finer deviations
  // near the tips. Forks start exactly on their parent channel.
  function channel(a,b,amplitude,depth,out = [a]) {
    if (!depth) { out.push(b); return out; }
    const dx = b[0]-a[0], dy = b[1]-a[1];
    const d = random(-amplitude,amplitude) / (Math.hypot(dx,dy) || 1);
    const mid = [(a[0]+b[0])/2-d*dy, (a[1]+b[1])/2+d*dx];
    channel(a,mid,amplitude*.555,depth-1,out);
    return channel(mid,b,amplitude*.555,depth-1,out);
  }

  function trace(points, from=0, to=points.length-1) {
    const path = new Path2D();
    path.moveTo(...points[from]);
    for (let i=from+1;i<=to;i++) path.lineTo(...points[i]);
    return path;
  }
  function line(path,width,color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(path);
  }
  function fork(points,width,level) {
    const p = trace(points);
    line(p,width*4,'rgba(255,157,49,.09)');
    for (let k=0;k<4;k++) {
      const n = (points.length-1)/4;
      line(trace(points,k*n,(k+1)*n),width*(1-k*.22),'rgba(255,223,155,.78)');
    }
    if (!level) return;
    for (let j=0;j<3;j++){
      const origin = points[Math.floor(random(.18,.85)*points.length)];
      const target = [origin[0]+random(-88,88),origin[1]+random(24,118)];
      fork(channel(origin,target,16,5),width*.43,0);
    }
  }
  function light(x,y,r,alpha) {
    const grad = ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,'rgba(255,237,174,'+alpha+')');
    grad.addColorStop(.24,'rgba(255,179,73,'+alpha*.53+')');
    grad.addColorStop(1,'rgba(234,126,38,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x-r,y-r,r*2,r*2);
  }

  function strike(){
    if(!running) return;
    const rect = scene.getBoundingClientRect();
    const left = -rect.left / rect.width * W;
    const width = scene.parentElement.clientWidth / rect.width * W;
    const mobile = scene.parentElement.clientWidth <= 650;
    const far = count%3===1;
    const candidates = peaks.filter(([x],i)=>i && i!==previous &&
      x > left+width*(mobile ? .14 : .59) && x < left+width*.93);
    const peak = far && candidates.length ? candidates[Math.floor(random(0,candidates.length))] : peaks[0];
    previous = peaks.indexOf(peak);
    const [x,y] = peak;
    const reach = Math.min(290,width*.38);
    const dx = count===0 ? reach*.78 : random(-reach,reach);
    const originX = clamp(x+dx,Math.max(left+width*(mobile ? .07 : .59),offset+55),Math.min(left+width*.97,W-27));
    const originY = far ? random(53,155) : -15;
    const path = channel([originX,originY],[x,y],Math.min(96,width*.15),8);
    const strength = far ? .77 : 1;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.save();
    ctx.translate(-offset,0);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    light(originX,originY,280,.54);
    for(let i=0;i<6;i++) {
      const [u,v] = path[24+i*40];
      light(u,v,random(78,167),.21);
    }
    for (let j=0;j<11;j++) {
      const start = path[Math.floor(random(12,225))];
      const side = j%2===0 ? 1 : -1;
      const span = random(52,228);
      const end = [start[0]+side*span,start[1]+random(-.23,1)*span];
      fork(channel(start,end,span*.21,6),random(.7,1.8)*strength,j<7?1:0);
    }
    const trunk = trace(path);
    for (const [w,c] of [[45,'#ff9b1808'],[26,'#ff961d14'],[15,'#ff9e1d30'],[8,'#ffb2347f'],[4.4,'#ffe196'],[2.2,'#fffde1']]){
      line(trunk,w*strength,c);
    }
    light(x,y,130,.75);
    light(x,y,38,1);
    for (let j=0;j<58;j++){
      const a = random(.23,Math.PI-.23);
      const len = random(8,99);
      const u = Math.cos(a)*len, v = -Math.sin(a)*len*.6;
      line(trace([[x+u*.72,y+v*.72],[x+u,y+v]]),random(.28,1.4),'#ffdf8c99');
    }
    ctx.restore();

    const cycle = random(2190,3120);
    const leader = 164/cycle;
    const cut = (py) => 'inset(0 0 '+clamp(100-py/7.4,0,100)+'% 0)';
    // One warm, local pulse per strike. The glow and filament decay separately.
    stroke = canvas.animate([
      {clipPath:cut(0),opacity:0,offset:0},
      {clipPath:cut(y*.56),opacity:.65*strength,offset:leader*.6},
      {clipPath:cut(y+3),opacity:strength,offset:leader},
      {clipPath:cut(740),opacity:strength,offset:leader+.035},
      {clipPath:cut(740),opacity:.78*strength,offset:.25},
      {clipPath:cut(740),opacity:.42*strength,offset:.47},
      {clipPath:cut(740),opacity:.10,offset:.71},
      {clipPath:cut(740),opacity:0,offset:.87},
      {clipPath:cut(740),opacity:0,offset:1}
    ],{duration:cycle,fill:'both'});
    impact.style.background = 'radial-gradient(circle at '+x/W*100+'% '+y/H*100+'%, #fffef1 0%, #ffdf97 0.6%, #ffbd4970 2%, #e9942430 7%, transparent 15%)';
    glow = impact.animate([
      {opacity:0,offset:0},{opacity:0,offset:leader*.89},
      {opacity:strength,offset:leader+.028},
      {opacity:.40,offset:.23},{opacity:.04,offset:.5},{opacity:0,offset:1}
    ],{duration:cycle,fill:'both'});
    count++;
    const current = stroke;
    current.onfinish = () => {
      if (current !== stroke) return;
      stroke.cancel(); glow.cancel();
      stroke = glow = null;
      strike();
    };
  }

  function sync(){
    const active = ready && visible && !paused && !document.hidden &&
      !root.classList.contains('starting') && !document.querySelector('dialog[open]');
    if(active===running) return;
    running = active;
    scene.classList.toggle('blowing',running);
    if(!running){
      stroke?.pause();
      glow?.pause();
      return;
    }
    scene.hidden = false;
    if(stroke && stroke.currentTime < stroke.effect.getTiming().duration){
      stroke.play(); glow.play();
    } else {
      stroke?.cancel(); glow?.cancel();
      strike();
    }
  }
  function updateButton(){
    const label = paused ? 'Animer l’orage' : 'Mettre l’orage en pause';
    control.setAttribute('aria-label',label);
    control.title = label;
    control.classList.toggle('stopped',paused);
  }
  function load(){
    if(ready) return;
    const clouds = new Image();
    clouds.onload = () => {ready=true;control.hidden=false;sync()};
    clouds.src = 'assets/nuages.webp';
  }
  control.addEventListener('click',()=>{
    paused = !paused;
    updateButton();
    if(!ready) load();
    sync();
  });
  media.addEventListener('change',()=>{
    paused = media.matches;
    if(paused) scene.hidden=true;
    updateButton();
    sync();
  });
  document.addEventListener('visibilitychange',sync);
  const changes = new MutationObserver(sync);
  changes.observe(root,{attributes:true,attributeFilter:['class']});
  document.querySelectorAll('dialog').forEach(el=>changes.observe(el,{attributes:true,attributeFilter:['open']}));
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(scene.parentElement);
  updateButton();
  load();
})();
