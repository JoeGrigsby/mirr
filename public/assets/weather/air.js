// What is behind and on the glass: one light, falling rain or snow, numbers that run, and the entrance.
window.Air=(()=>{
  const Fl=window.Fluid,$=i=>document.getElementById(i),root=document.documentElement;
  // ---- the light. It rests where the photo is brightest and leans toward the pointer.
  const L=Fl.springs(38,9),rest={x:.72,y:.1};let pointer=null;
  const lit='.qi-panel,.qi-slab,.qi-well,#alerts details,footer';
  function shine(){const x=L.s.x.x,y=L.s.y.x;
    document.querySelectorAll(lit).forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;e.style.setProperty('--lx',(x-r.left).toFixed(0)+'px');e.style.setProperty('--ly',(y-r.top).toFixed(0)+'px')});
    $('sun').style.transform=`translate(${x}px,${y}px)`;
    $('photo').style.transform=`translate(${(.5-x/innerWidth)*18}px,${(.5-y/innerHeight)*14}px)`;
    const d=$('dock').getBoundingClientRect();document.querySelectorAll('#dock>.fluid fePointLight').forEach(p=>{p.setAttribute('x',x-d.left);p.setAttribute('y',Math.min(-20,y-d.top))});
    // Once the bar floats over the panels it thickens, so what scrolls under it does not show through the words.
    document.querySelector('#dock>.fluid feFuncA')?.setAttribute('slope',scrollY>20&&d.top<16?.94:.74)}
  const run=Fl.loop(dt=>{const on=L.step(dt);shine();return on});
  const aim=()=>{L.to(pointer||{x:rest.x*innerWidth,y:rest.y*innerHeight});if(Fl.still()){L.jump();shine()}else run()};
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!Fl.still()){pointer={x:e.clientX,y:e.clientY};aim()}},{passive:true});
  document.addEventListener('pointerleave',()=>{pointer=null;aim()});
  addEventListener('scroll',()=>run(),{passive:true});addEventListener('resize',aim);
  // A new place brings its own light, which travels from the button that was pressed.
  function mood(p,from){rest.x=p?.sun?.[0]??.72;rest.y=p?.sun?.[1]??.1;
    root.style.setProperty('--tint',p?.tint||'#1d2f3a');root.style.setProperty('--glow',p?.glow||'#bcdcf0');
    if(from&&L.s.x&&!Fl.still()){L.s.x.x=from.x;L.s.y.x=from.y;pointer=null}aim()}

  // ---- rain and snow, only when the current reading reports it. Drops land on the top edges of the panels.
  const cv=$('air'),cx=cv.getContext('2d');let kind='',drops=[],hits=[],tops=[],raf=0,last=0,lean=0,edge=0;
  const fresh=(d={},top)=>{const z=.4+Math.random()*.6;d.x=Math.random()*innerWidth*1.2-innerWidth*.1;d.y=top?-20:Math.random()*innerHeight;d.z=z;d.w=Math.random()*6;d.r=Math.random()<.5;return d};
  function frame(t){raf=0;if(!kind||document.hidden||Fl.still()){cx.clearRect(0,0,cv.width,cv.height);return}
    if(t-last<30){raf=requestAnimationFrame(frame);return}
    const dt=Math.min(.05,(t-last)/1000),k=cv.width/innerWidth,H=innerHeight;last=t;
    if(t-edge>300){edge=t;tops=[...document.querySelectorAll('.qi-panel,.qi-slab,#places')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.top>0&&r.top<H)}
    cx.setTransform(k,0,0,k,0,0);cx.clearRect(0,0,innerWidth,H);cx.lineCap='round';
    const rain=kind==='rain',vx=lean*(rain?260:60);
    for(const d of drops){const was=d.y;d.y+=(rain?1150:70)*d.z*dt;d.x+=(vx*d.z+(rain?0:Math.sin(t/900+d.w)*22))*dt;
      const hit=d.r&&tops.find(r=>was<=r.top&&d.y>=r.top&&d.x>r.left+18&&d.x<r.right-18);
      if(hit){hits.push({x:d.x,y:hit.top,t:0,z:d.z});fresh(d,true);continue}
      if(d.y>H+30||d.x<-innerWidth*.15||d.x>innerWidth*1.15)fresh(d,true);
      if(rain){const len=24*d.z,g=vx*d.z/1150/d.z*len;cx.strokeStyle=`rgba(235,244,255,${.2+.42*d.z})`;cx.lineWidth=.7+d.z*.8;cx.beginPath();cx.moveTo(d.x,d.y);cx.lineTo(d.x-g,d.y-len);cx.stroke()}
      else{cx.fillStyle=`rgba(255,255,255,${.35+.5*d.z})`;cx.beginPath();cx.arc(d.x,d.y,1+2*d.z,0,7);cx.fill()}}
    hits=hits.filter(h=>(h.t+=dt/(rain?.28:1.6))<1);
    for(const h of hits){const a=1-h.t;if(rain){cx.strokeStyle=`rgba(255,255,255,${a*.75})`;cx.lineWidth=1.2;cx.beginPath();for(const s of[-1,1]){const x=h.x+s*9*h.t,y=h.y-2-9*Math.sin(h.t*3)*h.z;cx.moveTo(x,y);cx.lineTo(x+s*2,y-1.5)}cx.stroke()}
      else{cx.fillStyle=`rgba(255,255,255,${a*.9})`;cx.beginPath();cx.arc(h.x,h.y-1,1+2*h.z,0,7);cx.fill()}}
    raf=requestAnimationFrame(frame)}
  const fit=()=>{const k=Math.min(1.5,devicePixelRatio||1);cv.width=innerWidth*k;cv.height=innerHeight*k};
  addEventListener('resize',fit);document.addEventListener('visibilitychange',()=>go());
  const go=()=>{if(!raf)raf=requestAnimationFrame(frame)};
  function weather(c){const w=c?.phrase||'',x=c?.extended||{};
    const k=/snow|flurr|ice|sleet/i.test(w)?'snow':/rain|shower|drizzle|storm/i.test(w)?'rain':'';
    const dir=x.wind?.match(/^[A-Z]+/)?.[0]||'';lean=(dir.includes('W')?1:dir.includes('E')?-1:0)*Math.min(1,(x.windValue||0)/30+.12);
    if(k!==kind){kind=k;fit();hits=[];const n=k?Math.round(Math.min(k==='rain'?150:110,innerWidth/8)):0;drops=Array.from({length:n},()=>fresh())}go()}

  // ---- numbers run to their value with a vertical smear, then stop sharp
  const going=new WeakMap();
  function roll(e,text){text=String(text);if(e.dataset.v===text)return;const old=parseFloat(e.dataset.v),to=parseFloat(text);e.dataset.v=text;cancelAnimationFrame(going.get(e)?.id);clearTimeout(going.get(e)?.t);
    const end=()=>{e.textContent=text;e.classList.remove('rolling')};
    if(!Number.isFinite(to)||Fl.still()||document.hidden)return end();
    const from=Number.isFinite(old)?old:0,dp=(text.match(/\.(\d+)/)||['',''])[1].length,tail=text.replace(/^-?[\d.]+/,''),T=Number.isFinite(old)?380:1150;let t0=0;
    if(from===to)return end();
    const job={};going.set(e,job);e.classList.add('rolling');e.textContent=from.toFixed(dp)+tail;
    const tick=t=>{t0||=t;const p=Math.min(1,(t-t0)/T),q=1-(1-p)**4;e.textContent=(from+(to-from)*q).toFixed(dp)+tail;if(p>.55)e.classList.remove('rolling');if(p<1)job.id=requestAnimationFrame(tick);else end()};
    job.id=requestAnimationFrame(tick);job.t=setTimeout(()=>{cancelAnimationFrame(job.id);end()},T+900)}

  // ---- letters resolve one after another
  function spell(e,text){if(e.dataset.v===text)return;e.dataset.v=text;const all=document.createElement('span'),s=document.createElement('span');s.className='sr';s.textContent=text;all.setAttribute('aria-hidden','true');let n=0;
    text.split(' ').forEach((w,i)=>{if(i)all.append(' ');const b=document.createElement('span');b.className='w';for(const c of w){const l=document.createElement('i');l.textContent=c;l.style.setProperty('--i',n++);b.append(l)}all.append(b)});e.replaceChildren(s,all)}

  // ---- entrance
  function enter(){const done=()=>{document.body.classList.remove('boot');const b=$('bud');if(b){b.style.opacity=0;setTimeout(()=>b.remove(),420)}aim()};
    if(Fl.still()||document.hidden||scrollY>40)return done();
    const H=innerHeight+scrollY,boxes=[...document.querySelectorAll('#places,#find,#units,main>.qi-panel,main>.qi-slab,.side>.qi-panel')].map(e=>{const r=e.getBoundingClientRect();return{x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:Math.min(r.height,H+60-r.top),r:Math.min(32,r.height/2)}}).filter(b=>b.w&&b.y<H);
    if(!boxes.length)return done();
    Fl.bud(boxes,{w:innerWidth,h:H},done)}
  L.to({x:rest.x*innerWidth,y:rest.y*innerHeight});L.jump();
  return{mood,weather,roll,spell,enter,shine:()=>shine(),calm:()=>{go();aim()}};
})();
