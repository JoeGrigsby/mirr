// Fluid navigation: shapes that stretch, part and merge like liquid. Everything stops when it reaches rest.
window.Fluid=(()=>{
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('calm');
  const NS='http://www.w3.org/2000/svg',mk=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
  let ids=0;
  // A layer that blurs its shapes together and then sharpens the edge, so neighbours join with a neck.
  function layer(host,blur,glass){
    const id='goo'+(++ids),svg=mk('svg',{class:'fluid','aria-hidden':'true'}),f=mk('filter',{id,filterUnits:'userSpaceOnUse',x:-60,y:-60,width:4000,height:900,'color-interpolation-filters':'sRGB'});
    f.append(mk('feGaussianBlur',{stdDeviation:blur}),mk('feColorMatrix',{values:'1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9'}));
    if(glass){ // thin the shape to glass, then light its bevel
      const last=f.lastChild;last.setAttribute('result','shape');
      const thin=mk('feComponentTransfer',{in:'shape',result:'thin'}),a=mk('feFuncA',{type:'linear',slope:glass});thin.append(a);
      const spec=mk('feSpecularLighting',{in:'bevel',surfaceScale:4,specularConstant:.85,specularExponent:16,'lighting-color':'#fff',result:'light'});spec.append(mk('fePointLight',{x:600,y:-60,z:120}));
      f.append(thin,mk('feGaussianBlur',{in:'shape',stdDeviation:3,result:'bevel'}),spec,mk('feComposite',{in:'light',in2:'shape',operator:'in',result:'rim'}),mk('feComposite',{in:'thin',in2:'rim',operator:'arithmetic',k1:0,k2:1,k3:.42,k4:0}))}
    const g=mk('g',{filter:`url(#${id})`});svg.append(f,g);host.prepend(svg);return{svg,g};
  }
  const put=(r,x,y,w,h)=>{r.setAttribute('x',x);r.setAttribute('y',y);r.setAttribute('width',Math.max(0,w));r.setAttribute('height',Math.max(0,h));r.setAttribute('rx',Math.max(0,Math.min(w,h)/2))};
  // One damped spring per number. step() returns true while anything is still moving.
  function springs(k,c){const s={};return{s,to(t){for(const n in t){if(!s[n])s[n]={v:0,x:t[n]};s[n].t=t[n]}},jump(){for(const n in s){s[n].x=s[n].t;s[n].v=0}},
    step(dt){let on=false;for(const n in s){const q=s[n];for(let i=0;i<6;i++){q.v+=((q.t-q.x)*k-q.v*c)*dt/6;q.x+=q.v*dt/6}if(Math.abs(q.t-q.x)>.2||Math.abs(q.v)>4)on=true;else{q.x=q.t;q.v=0}}return on}}}
  function loop(draw){let id=0,last=0;const tick=t=>{const dt=Math.min(.06,(t-last)/1000||.016);last=t;id=draw(dt)?requestAnimationFrame(tick):0};return()=>{if(!id){last=performance.now();id=requestAnimationFrame(tick)}}}

  // The selected pill inside a row of buttons. The front runs ahead, the back follows on a neck that thins and snaps.
  function pill(host){
    const {svg,g}=layer(host,5),back=mk('rect'),neck=mk('rect'),front=mk('rect'),hover=mk('rect',{class:'hover'});
    g.append(back,neck,front);svg.prepend(hover);
    const F=springs(260,27),B=springs(120,20),H=springs(300,32);let ready=false,hov=null;
    const box=b=>({x:b.offsetLeft,w:b.offsetWidth});
    const paint=()=>{const h=host.querySelector('button')?.offsetHeight||0,y=host.querySelector('button')?.offsetTop||0,f=F.s,b=B.s;if(!f.x)return;
      const gap=Math.abs(f.x.x+f.w.x/2-b.x.x-b.w.x/2),thin=Math.min(1,gap/260),fast=Math.min(.16,Math.abs(f.x.v)/9000);
      put(front,f.x.x,y+h*fast/2,f.w.x,h*(1-fast));
      const bh=h*(1-.45*thin),bw=b.w.x*(1-.5*thin);put(back,b.x.x+(b.w.x-bw)/2,y+(h-bh)/2,bw,bh);
      const a=b.x.x+b.w.x/2,z=f.x.x+f.w.x/2,nh=h*Math.max(0,.8-1.5*thin);put(neck,Math.min(a,z),y+(h-nh)/2,nh>3?Math.abs(z-a):0,nh);
      if(H.s.x)put(hover,H.s.x.x,y,H.s.w.x,h)};
    const run=loop(dt=>{const a=F.step(dt),b=B.step(dt),c=H.step(dt);paint();return a||b||c});
    function sync(jump){const b=host.querySelector('[aria-pressed=true]');if(!b||!b.offsetWidth)return;
      const z=host.querySelector('button:last-of-type');svg.setAttribute('width',z.offsetLeft+z.offsetWidth+4);svg.setAttribute('height',host.clientHeight);
      F.to(box(b));B.to(box(b));if(jump||!ready||still()){F.jump();B.jump();H.jump();paint();ready=true}else run()}
    // The highlight slides after the pointer, starting from the selected pill.
    const follow=b=>{if(!b){svg.classList.remove('over');hov=null;return}if(b===hov)return;const from=host.querySelector('[aria-pressed=true]');if(!hov&&from){H.to(box(from));H.jump()}hov=b;H.to(box(b));svg.classList.add('over');if(still()){H.jump();paint()}else run()};
    host.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')follow(e.target.closest('button'))});
    host.addEventListener('pointerleave',()=>follow(null));
    let w='';const wide=()=>{const n=[...host.querySelectorAll('button')].map(b=>b.offsetWidth).join();if(w!==n){w=n;sync(true)}};new ResizeObserver(wide).observe(host);document.fonts?.ready.then(wide);
    sync(true);return sync;
  }

  // The bar itself: one blob per child. When a child changes size its blob follows and the neck between them parts or joins.
  function bar(host,kids){
    const {svg,g}=layer(host,7,.74),R=kids.map(()=>g.appendChild(mk('rect'))),S=kids.map(()=>springs(190,21));let ready=false;
    const paint=()=>S.forEach((s,i)=>{const q=s.s;if(q.x)put(R[i],q.x.x,q.y.x,q.w.x,q.h.x)});
    const run=loop(dt=>{const on=S.map(s=>s.step(dt)).some(Boolean);paint();return on});
    const sync=()=>{svg.setAttribute('width',host.clientWidth);svg.setAttribute('height',host.clientHeight);
      kids.forEach((k,i)=>S[i].to({x:k.offsetLeft,y:k.offsetTop,w:k.offsetWidth,h:k.offsetHeight}));
      if(!ready||still()){S.forEach(s=>s.jump());paint();ready=true}else run()};
    const see=new ResizeObserver(sync);see.observe(host);kids.forEach(k=>see.observe(k));
    // A press dents the blob, as if the liquid gave way.
    kids.forEach((k,i)=>k.addEventListener('pointerdown',()=>{const q=S[i].s;if(!q.x||still())return;q.w.v-=260;q.x.v+=130;q.h.v-=130;q.y.v+=65;run()}));
    return sync;
  }
  // The entrance. Every shape starts inside one drop, pulls away on a neck and settles where its panel is.
  function bud(boxes,size,done){
    const svg=mk('svg',{id:'bud',class:'fluid','aria-hidden':'true',width:size.w,height:size.h}),f=mk('filter',{id:'budgoo',filterUnits:'userSpaceOnUse',x:-40,y:-40,width:size.w+80,height:size.h+80,'color-interpolation-filters':'sRGB'});
    const thin=mk('feComponentTransfer');thin.append(mk('feFuncA',{type:'linear',slope:.72}));
    f.append(mk('feGaussianBlur',{stdDeviation:13}),mk('feColorMatrix',{values:'1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9'}),thin);
    const g=mk('g',{filter:'url(#budgoo)'});svg.append(f,g);document.body.append(svg);
    const cx=size.w/2,cy=Math.min(size.h*.45,boxes[0].y+20),D=Math.min(110,size.w*.24);
    const S=boxes.map(b=>{const s=springs(95,15.5);s.to({x:cx-D/2,y:cy-D/2,w:D,h:D,r:D/2});s.jump();return s}),R=boxes.map(()=>g.appendChild(mk('rect')));
    let over=false;const t0=performance.now();const end=()=>{if(!over){over=true;done()}};
    const go=loop(dt=>{const t=(performance.now()-t0)/1000;let on=false;S.forEach((s,i)=>{if(t>.22+i*.07)s.to(boxes[i]);on=s.step(dt)||on;const q=s.s,a=R[i];for(const[n,v]of[['x',q.x.x],['y',q.y.x],['width',Math.max(0,q.w.x)],['height',Math.max(0,q.h.x)],['rx',Math.max(0,Math.min(q.r.x,q.w.x/2,q.h.x/2))]])a.setAttribute(n,v)});
      if(t>1.1+boxes.length*.05)end();return !over&&(on||t<1.5)});
    go();setTimeout(end,1900);
  }
  return{pill,bar,bud,springs,loop,still};
})();
