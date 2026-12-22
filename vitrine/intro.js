/* Cinematic VOLT ident. All geometry is projected in CSS pixels. */
(() => {
  'use strict';
  const get = s => document.querySelector(s);
  const root = document.documentElement, intro = get('#intro'), canvas = get('#intro canvas');
  const stage = get('#content'), skip = get('#skip'), replay = get('#replay');
  const mark = get('.mark'), shine = get('.mark i'), ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.min(1,Math.max(0,x));
  const ease = x => 1-(1-clamp(x))**3;
  const smooth = x => (x=clamp(x),x*x*(3-2*x));
  let run = 0, safety, start, replaying, width, height, size, rays;
  // A solid, concave lightning bolt. Offset each edge to make the bevel.
  const contour = [[-.045,-.95],[.565,-1.03],[.061,-.19],[.536,-.254],[-.46,1.075],[-.121,.101],[-.567,.19]];
  const normals = contour.map(([x,y],i) => {
    const [a,b] = contour[(i+1)%contour.length];
    const d = Math.hypot(a-x,b-y);
    return [(b-y)/d,(x-a)/d];
  });
  const inset = contour.map(([x,y],i) => {
    const [a,b] = normals[(i+contour.length-1)%contour.length], [c,d] = normals[i];
    const r = .035/(1+a*c+b*d);
    return [x-r*(a+c),y-r*(b+d)];
  });
  function metal(x,y,a,b,tones) {
    const g=ctx.createLinearGradient(x,y,a,b);
    tones.forEach((v,i)=>g.addColorStop(i/(tones.length-1),v));
    return g;
  }
  function polygon(points,fill,line) {
    ctx.beginPath();
    for(const [x,y] of points) ctx.lineTo(x,y);
    ctx.closePath();
    ctx.fillStyle=fill;ctx.fill();
    ctx.strokeStyle=line||fill;ctx.lineWidth=.9;ctx.stroke();
  }
  function bolt(t) {
    const p=ease(t/635), outro=smooth((t-553)/272);
    const yaw=-2.41*(1-p)+.12-.33*outro, pitch=.48*(1-p)-.08+outro*.34;
    const c=Math.cos(yaw),s=Math.sin(yaw),up=Math.cos(pitch),tilt=Math.sin(pitch);
    const scale=size*(.35+.68*p+outro*1.1);
    // View space rotation and perspective divide, near face towards the viewer.
    const project=([x,y],z)=>{
      const x1=c*x+s*z, z1=c*z-s*x;
      const depth=z1*up+tilt*y;
      const k=scale*4.4/(4.4-depth);
      return [x1*k,(y*up-z1*tilt)*k,depth];
    };
    const sign=c>0?1:-1;
    const back=contour.map(q=>project(q,-.092*sign));
    const front=contour.map(q=>project(q,.092*sign));
    const face=inset.map(q=>project(q,.137*sign));
    const edgeLight=([x,y])=>x*(.58*c+.78*s)-.5*y;
    const sides=normals.map((v,i)=>{
      const j=(i+1)%front.length;
      return {i,j,z:(front[i][2]+front[j][2])/2,v};
    }).sort((a,b)=>a.z-b.z);
    ctx.save();ctx.translate(width/2,height/2);ctx.rotate(-.29*(1-p)+outro*.13);
    ctx.globalAlpha=clamp(t/80)*(1-outro);
    ctx.lineJoin='round';
    polygon(back,'#713506');
    for(const {i,j,v} of sides){
      const lit=edgeLight(v);
      const color=lit>0?['#8d4600','#ffcf59','#653003','#ffc140']:['#291005','#883700','#ffb726','#673400'];
      polygon([back[i],back[j],front[j],front[i]],metal(...back[i].slice(0,2),...front[i].slice(0,2),color));
    }
    polygon(front,'#ebb03e');
    for(const {i,j,v} of sides) {
      const color=edgeLight(v)>0?['#eeac22','#fffce4','#ffa716']:['#ffa620','#8d3a05','#ffdc78'];
      polygon([front[i],front[j],face[j],face[i]],metal(...front[i].slice(0,2),...face[j].slice(0,2),color));
    }
    const slide=scale*(p*.8-.75);
    polygon(face,metal(-scale*.55,-scale*1.1+slide,scale*.45,scale*1.04+slide,
      ['#b65500','#ffbf23','#fffac2','#ffca39','#ed8507','#ffcf47','#fffceb','#e99616','#773502']),'#fff2a1');
    ctx.restore();
  }
  // Midpoint displacement at multiple scales creates stable branching arcs.
  function strike(a,b,amplitude,n) {
    if(!n) return [a];
    const m=[(a[0]+b[0])/2+(Math.random()-.5)*amplitude,(a[1]+b[1])/2+(Math.random()-.5)*amplitude*.38];
    return [...strike(a,m,amplitude*.56,n-1),...strike(m,b,amplitude*.56,n-1)];
  }
  function resize(){
    width=intro.clientWidth;height=intro.clientHeight;
    const dpi=Math.min(devicePixelRatio||1,2,2200/Math.max(1,width));
    canvas.width=width*dpi;canvas.height=height*dpi;
    ctx.setTransform(dpi,0,0,dpi,0,0);size=Math.min(width*.26,height*.188);
    const x=width*.5,y=height*.5;
    const path=[[x+size*.92,-8],[x+size*.18,y-size*1.18],[x+size*.49,y-size*.92],[x-.4*size,y+.93*size],[x-.19*size,y+1.23*size],[x-.97*size,height+8]];
    const main=path.slice(1).flatMap((point,i)=>strike(path[i],point,size*.56,5));
    rays=[main,...[10,23,45,68,82,107,130].map((v,i)=>{
      const a=main[v];
      return strike(a,[a[0]+size*(i%2?-1:1)*(1+Math.random()),a[1]+size*(.32+Math.random())],size*.7,6);
    })];
  }
  function drawArc(points,progress,power,thickness) {
    if(power<=0 || progress<=0)return;
    ctx.save();ctx.beginPath();
    const count=Math.floor(points.length*clamp(progress));
    for(let i=0;i<count;i++)ctx.lineTo(...points[i]);
    ctx.lineJoin='round';ctx.lineCap='round';
    for(const [color,w,alpha] of [['#ffa311',23,.027],['#ffa311',16,.045],['#ffa311',11,.07],['#ffb710',7,.13],['#ffb710',5,.25],['#ffc136',3,.55],['#fff1c4',1.5,.7],['#fffefa',.85,1]]){
      ctx.globalAlpha=power*alpha;ctx.strokeStyle=color;ctx.lineWidth=thickness*w;ctx.stroke();
    }
    ctx.restore();
  }
  function flare(x,y,r,alpha) {
    if(alpha<=.001)return;
    ctx.save();ctx.globalAlpha=clamp(alpha);
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'#fffef3');g.addColorStop(.12,'#fff2bc');g.addColorStop(.35,'#ffc34c92');g.addColorStop(1,'#ffb51500');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
  }
  const particles=Array.from({length:105},()=>{
    const a=2*Math.PI*Math.random(),v=.52+Math.random()*2.2;
    return [Math.cos(a)*v,Math.sin(a)*v*.53,.45+Math.random()*1.7,Math.random()*.4];
  });
  function sparks(t){
    if(t<0||t>1.8)return;
    ctx.save();ctx.translate(width/2,height/2);
    ctx.strokeStyle='#ffcb54';ctx.lineCap='round';
    for(const [vx,vy,r,decay] of particles){
      const d=size*(1-Math.exp(-t*3))*1.78;
      const x=vx*d,y=vy*d+t*t*size*.48;
      ctx.globalAlpha=clamp(1.2-t*.82-decay);
      ctx.lineWidth=r;ctx.beginPath();ctx.moveTo(x,y);
      ctx.lineTo(x+vx*size*.075*Math.exp(-t*4),y+vy*size*.075*Math.exp(-t*4)+r);
      ctx.stroke();
    }
    ctx.restore();
  }
  for(let i=10;i>0;i--){
    const layer=document.createElement('b');
    layer.style.cssText='transform:translateZ(-'+(i*1.4)+'px);background:hsl(37 93% '+(20+i*1.4)+'%)';
    mark.prepend(layer);
  }
  function finish(){
    cancelAnimationFrame(run);clearTimeout(safety);clearTimeout(window.introSafety);
    window.removeEventListener('resize',resize);
    root.classList.remove('starting');stage.inert=false;
    if(replaying)replay.focus({preventScroll:true});
  }
  function frame(now){
    if(!start)start=now;
    const t=now-start;
    if(t>=2530){finish();return}
    const reveal=ease((t-630)/835);
    const fade=smooth((t-2080)/450);
    ctx.clearRect(0,0,width,height);
    flare(width/2,height/2,size*2.7,.14+.11*smooth(t/500));
    if(t<830)bolt(t);
    if(t>370&&t<1120){
      const power=1-smooth((t-620)/500);
      rays.forEach((ray,i)=>drawArc(ray,(t-370-(i?112:0))/185,power,i?.78:3.1));
    }
    sparks((t-579)/1000);
    // One continuous pulse. Never alternate bright and dark frames.
    const light=Math.exp(-(((t-635)/115)**2));
    flare(width/2,height/2,Math.min(width,height)*.77,light);
    mark.style.opacity=smooth((t-632)/206);
    mark.style.transform='translate3d(0,2%,'+(-415*(1-reveal)+fade*70)+'px) rotateY('+(-66*(1-reveal))+'deg) rotateX('+(23*(1-reveal))+'deg) scale('+(.56+.44*reveal+.04*smooth((t-1250)/1000))+')';
    shine.style.backgroundPosition=(100-100*smooth((t-945)/903))+'% center';
    intro.style.opacity=1-fade;
    run=requestAnimationFrame(frame);
  }
  function play(again){
    if(!ctx){finish();return}
    clearTimeout(window.introSafety);
    root.classList.add('starting');stage.inert=true;replaying=again;
    safety=setTimeout(finish,3600);start=null;intro.style.opacity='1';mark.style.opacity='0';
    resize();window.addEventListener('resize',resize);
    if(again)skip.focus({preventScroll:true});
    run=requestAnimationFrame(frame);
  }
  skip.addEventListener('click',finish);
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('starting'))finish()});
  reduced.addEventListener('change',()=>{if(reduced.matches && root.classList.contains('starting'))finish()});
  replay.addEventListener('click',()=>play(true));
  if(root.classList.contains('starting'))play(false);
})();
