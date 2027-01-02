// Live weather (Field Guide 014): the page itself. source.js fetches, fluid.js and air.js move things.
{
const Q=window.QuietInstrument,Fl=window.Fluid,Air=window.Air,Source=window.Source,$=i=>document.getElementById(i);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const keep={get(k){try{return JSON.parse(localStorage.getItem('live-weather-'+k))}catch{return null}},set(k,v){try{localStorage.setItem('live-weather-'+k,JSON.stringify(v))}catch{}}};
const PRESETS=[
  {key:'nyc',name:'New York',lat:40.7143,lon:-74.006,cc:'US'},
  {key:'chi',name:'Chicago',lat:41.85,lon:-87.65,cc:'US'},
  {key:'la',name:'Los Angeles',lat:34.0522,lon:-118.2437,cc:'US'},
  {key:'sea',name:'Seattle',lat:47.6062,lon:-122.3321,cc:'US'},
  {key:'lon',name:'London',lat:51.5085,lon:-.1257,cc:'GB'}];
// Photos sit beside the page. at: latitude and longitude, so a searched place near one of these cities shows that city.
const PHOTOS={
  nyc:{file:"assets/weather/photo-ny.webp", at:[40.779, -73.969], y:"45%", by:"Michael Discenza", page:"https://unsplash.com/photos/landscape-photo-of-new-york-empire-state-building-5omwAMDxmkU", licence:"CC0", tint:"#2a1c14", glow:"#ffd3a1", sun:[0.62, 0.05]}, chi:{file:"assets/weather/photo-chi.webp", at:[41.85, -87.65], y:"45%", by:"Austin Neill", page:"https://unsplash.com/photos/birds-eye-view-of-city-H6k-1Fk3SOY", licence:"CC0", tint:"#211f2c", glow:"#f6cfe0", sun:[0.7, 0.12]}, la:{file:"assets/weather/photo-la.webp", at:[34.052, -118.244], y:"40%", by:"Henning Witzel", page:"https://unsplash.com/photos/los-angeles-skyline-at-night-ukvgqriuOgo", licence:"CC0", tint:"#0c1830", glow:"#9dcbff", sun:[0.8, 0.3]}, sea:{file:"assets/weather/photo-sea.webp", at:[47.606, -122.332], y:"50%", by:"Zhifei Zhou", page:"https://unsplash.com/photos/city-buildings-during-night-time-QEob0Fp4rdg", licence:"CC0", tint:"#171a33", glow:"#c3c4ff", sun:[0.6, 0.08]}, lon:{file:"assets/weather/photo-lon.webp", at:[51.514, -0.107], y:"40%", by:"Susan Q Yin", page:"https://unsplash.com/photos/london-bridge-ImoVrhUBeFs", licence:"CC0", tint:"#1c1b33", glow:"#d3ccff", sun:[0.72, 0.12]}};
const MIN=6e4,EVERY=10*MIN,PARTS={wx:p=>Source.weather(p,unit),air:Source.air,alerts:Source.alerts};
let data={},errs={},stamp=0,asked=0,turn=0,mode=0,pick=-1;
let extra=keep.get('extra'),unit=keep.get('unit')||(navigator.language==='en-US'?'imperial':'metric');
if(!extra?.key||!Number.isFinite(extra.lat)||!Number.isFinite(extra.lon))extra=null;
const places=()=>extra?[...PRESETS,extra]:PRESETS,place=()=>places().find(p=>p.key===key);
let key=keep.get('place');if(!place())key=PRESETS[0].key;

// ---- where the data comes from
// Each part arrives on its own. If a refresh fails, the last good answer stays and the chip
// shows its age. Alerts are the exception: an old list could hide a new warning, so it is dropped.
function load(){
  const mine=turn;asked=Date.now();
  for(const part in PARTS)PARTS[part](place()).then(r=>{if(mine!==turn)return;data[part]=r;delete errs[part];if(part==='wx'){stamp=Date.now();$('gate').hidden=true}draw()},
    e=>{if(mine!==turn)return;console.warn(`Live weather, ${part}: ${e.message}`);errs[part]=true;if(part==='alerts')delete data.alerts;if(part==='wx'&&!data.wx)gate();draw()});
}
function gate(){
  const g=$('gate');g.hidden=false;
  g.querySelector('h2').textContent=navigator.onLine===false?'You are offline':'The forecast did not arrive';
  g.querySelector('p').textContent=navigator.onLine===false?'The weather will load when you are connected again.':'The weather service may be busy. Wait a minute, then try again.';
}
// Changing place: the old readings leave, the shapes hold, and the new ones resolve into them.
let drainT=0;
function drain(next){clearTimeout(drainT);const m=$('main');if(Fl.still()||!data.wx){m.classList.remove('drain');return next()}
  m.classList.add('drain');drainT=setTimeout(()=>{next();drainT=setTimeout(()=>m.classList.remove('drain'),120)},190)}
function watch(){turn++;drain(()=>{data={};errs={};stamp=0;pick=-1;$('gate').hidden=true;fresh=0;draw();load()})}
$('gate').querySelector('button').onclick=watch;
addEventListener('online',()=>{if(!data.wx||errs.wx)load()});
// Nothing is fetched while the tab is hidden; coming back catches up.
const due=()=>{if(!document.hidden&&Date.now()-asked>=(errs.wx?2*MIN:EVERY))load()};
document.addEventListener('visibilitychange',due);

// ---- controls
const pills={};
function controls(){
  const host=$('places'),list=places(),sig=list.map(p=>p.key).join();
  if(host.dataset.sig!==sig){host.dataset.sig=sig;host.querySelectorAll('button').forEach(b=>b.remove());
    host.append(...list.map(({key:k,name:n})=>{const b=el('button','',n);b.dataset.k=k;b.onclick=()=>go(k);b.onpointerenter=()=>{if(PHOTOS[k])new Image().src=PHOTOS[k].file};return b}))}
  host.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===key));
  $('units').querySelectorAll('button').forEach((b,i)=>{const u=i?'metric':'imperial';b.setAttribute('aria-pressed',u===unit);b.onclick=()=>{if(u===unit)return;unit=u;keep.set('unit',u);controls();watch()}});
  for(const id of['places','units'])(pills[id]??=Fl.pill($(id)))();
}
function go(k){if(k===key&&data.wx)return;key=k;keep.set('place',k);$('said').textContent='';controls();watch();scenery();
  const b=$('places').querySelector('[aria-pressed=true]'),h=$('places');h.scrollTo({left:b.offsetLeft-(h.clientWidth-b.offsetWidth)/2,behavior:Fl.still()?'auto':'smooth'})}
// The photo for this place pours out from the pill that was pressed.
let scene=null;
function scenery(){
  const at0=place(),near=([a,b])=>Math.hypot((at0.lat-a)*111,(at0.lon-b)*111*Math.cos(a*Math.PI/180))<70;
  const k=PHOTOS[key]?key:Object.keys(PHOTOS).find(k=>near(PHOTOS[k].at))||'';
  if(k===scene)return;scene=k;
  const host=$('photo'),p=PHOTOS[k],credit=$('credit');
  const at=$('places').querySelector('[aria-pressed=true]')?.getBoundingClientRect();Air.mood(p,at&&{x:at.x+at.width/2,y:at.y});
  if(!p){host.replaceChildren();credit.textContent=Object.keys(PHOTOS).length?'There is no photo for this place yet.':'';return}
  const img=new Image();
  img.onload=()=>{if(scene!==k)return;const b=$('places').querySelector('[aria-pressed=true]')?.getBoundingClientRect(),d=el('div');
    d.style.backgroundImage=`url("${p.file}")`;d.style.setProperty('--y',p.y);
    if(b){d.style.setProperty('--px',b.x+b.width/2+'px');d.style.setProperty('--py',b.y+b.height/2+'px')}
    const old=[...host.children];host.append(d);setTimeout(()=>old.forEach(o=>o.remove()),1200);
    const a=el('a','',p.by);a.href=p.page;credit.replaceChildren('Photo by ',a,`, ${p.licence}, from Unsplash.`)};
  img.onerror=()=>{if(scene===k){scene=null}};
  img.src=p.file;
}
const find=$('find'),openFind=on=>{find.classList.toggle('open',on);find.lastElementChild.textContent=on?'Go':'Find a place'};
find.lastElementChild.onclick=e=>{if(!find.classList.contains('open')){e.preventDefault();openFind(true);$('q').focus()}};
find.onkeydown=e=>{if(e.key==='Escape'){openFind(false);find.lastElementChild.focus()}};
find.addEventListener('focusout',e=>{if(!find.contains(e.relatedTarget)&&!$('q').value.trim())setTimeout(()=>{if(!find.contains(document.activeElement))openFind(false)},150)});
$('find').onsubmit=async e=>{
  e.preventDefault();const q=$('q').value.trim();if(!q)return;
  const known=PRESETS.find(p=>p.name.toLowerCase()===q.toLowerCase());
  if(known){$('q').value='';openFind(false);return go(known.key)}
  const b=$('find').lastElementChild;b.disabled=true;$('said').textContent=`Looking for ${q}.`;
  try{
    const hit=await Source.search(q);
    if(!hit)$('said').textContent=`No place found for ${q}. Try the nearest larger town or a postcode.`;
    else{const {full,...p}=hit;extra=p;keep.set('extra',p);$('q').value='';openFind(false);go(p.key);$('said').textContent=`Showing ${full}. For another place with that name, add its state or country.`}
  }catch{$('said').textContent='The search did not go through. Try again in a minute.'}
  b.disabled=false;
};
const ringPill=Fl.pill($('ring'));
Q.segments($('ring'),i=>{mode=i;ring();ringPill()});
Fl.bar($('dock'),[$('places'),$('find'),$('units')]);

// ---- drawing
const num=s=>parseFloat(String(s).replace(/[^\d.-]/g,''));
const unitOf=s=>String(s??'').replace(/^[^\d-]*-?[\d.,]+\s*/,'');
const zone=()=>data.wx?.zone;
function local(opts,at=new Date()){try{return new Intl.DateTimeFormat('en-US',{...opts,timeZone:zone()}).format(at)}catch{return''}}
const wait=part=>errs[part]?'This did not arrive. It will be tried again shortly.':'Arriving';

function draw(){
  Air.spell($('name'),place().name);
  const shut=!$('gate').hidden&&!data.wx;document.querySelectorAll('.data').forEach(e=>{e.hidden=shut});
  tick();ring();alerts();soon();readings();days();Air.weather(data.wx?.now);requestAnimationFrame(Air.shine);
}
function tick(){
  const c=$('live'),age=Date.now()-stamp,ok=stamp&&age<EVERY+5*MIN;
  $('when').textContent=zone()?`${local({weekday:'long',month:'long',day:'numeric'})}, ${local({hour:'numeric',minute:'2-digit'})} local time`:'Getting the local time';
  c.className='qi-chip'+(ok?' live':'');
  const m=Math.floor(age/MIN);
  c.textContent=ok?(m<1?'Live, just updated':`Live, updated ${m} min ago`):stamp?`Last reading ${m} min ago`:errs.wx?'Not connected':'Connecting';
}
// The bars settle to new lengths like a surface finding its level.
const level=Fl.springs(120,11),bars={d:null};let fresh=0;
const pour=Fl.loop(dt=>{const on=level.step(dt);if(bars.d)$('clock').querySelectorAll('.bar').forEach((b,i)=>{const q=level.s['b'+i];if(q)b.setAttribute('d',bars.d(i,Math.max(3,q.x)))});return on});
function ring(){
  const svg=$('clock').firstElementChild,W=svg.clientWidth;if(!W)return;
  const now=data.wx?.now,hrs=data.wx?.hours||[];
  const R=W/2,small=W<420,lab=R-22,out=R-(small?46:54),inn=R*.46;
  svg.setAttribute('viewBox',`0 0 ${W} ${W}`);svg.style.height=W+'px';
  const val=h=>mode===0?h.temperatureValue:mode===1?h.precipValue:h.extended?.windValue??0;
  const show=h=>mode===0?h.temperature:mode===1?h.precip:String(val(h));
  const all=hrs.map(val),lo=Math.min(...all),hi=Math.max(...all);
  // Temperature has no true zero, so a flat night must look flat: the scale spans at least 10 degrees.
  const span=mode===0?Math.max(10,hi-lo):mode===1?100:Math.max(20,hi),base=mode===0?(hi+lo)/2-span/2:0;
  const at=(r,d)=>{const a=(d-90)*Math.PI/180;return[R+r*Math.cos(a),R+r*Math.sin(a)].map(n=>n.toFixed(1)).join(' ')};
  const H=local({hour:'numeric',hourCycle:'h23'}),M=+local({minute:'numeric'}),deg=zone()?(+H%12)*30+M/2:null;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
  const w=small?5:5.5;
  const shape=(d,len)=>{const a=inn+4,t=a+len;return`M${at(a,d-w)}L${at(t,d-w)}A${t} ${t} 0 0 1 ${at(t,d+w)}L${at(a,d+w)}A${a} ${a} 0 0 0 ${at(a,d-w)}Z`},angles=[];
  // When the hours first arrive the bars rise one after another.
  if(hrs.length&&!fresh){fresh=performance.now();for(const n in level.s)Object.assign(level.s[n],{x:3,v:0})}
  const since=performance.now()-fresh,turn=i=>240+i*60-since;
  const start=(i,len)=>{const q=level.s['b'+i]??={x:3,v:0,t:3};q.len=len;if(Fl.still()){q.t=q.x=len;q.v=0}else if(turn(i)<=0)q.t=len;else{q.t=3;setTimeout(()=>{q.t=q.len;pour()},turn(i))}return q.x};
  let s=`<defs><radialGradient id="beam" gradientUnits="userSpaceOnUse" cx="${R}" cy="${R}" r="${out}"><stop offset="${inn/out}" stop-color="#fff" stop-opacity=".05"/><stop offset="1" style="stop-color:var(--glow)" stop-opacity=".82"/></radialGradient><radialGradient id="dome" cx=".5" cy=".06" r=".95"><stop offset="0" style="stop-color:var(--glow)" stop-opacity=".34"/><stop offset=".55" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient><linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient></defs><circle class="dome rim" cx="${R}" cy="${R}" r="${inn}"/>`;
  if(!hrs.length&&!errs.wx)for(let i=0;i<12;i++)s+=`<g class="ghost" style="--i:${i}"><path class="bar" d="${shape(i*30,(out-inn)*.3)}" stroke-linejoin="round"/></g>`;
  hrs.forEach((h,i)=>{
    const d=(new Date(h.date.slice(0,19)+'Z').getUTCHours()%12)*30,f=(val(h)-base)/span;
    const top=Math.max(6,(out-inn-6)*(mode===0?.25+.75*f:f)),past=h.epoch*1e3<Date.now()-60*MIN;
    angles[i]=d;
    const [lx,ly]=at(lab,d).split(' ').map(Number);
    s+=`<g data-i="${i}" class="${i===pick?'on':''} ${past?'gone':''} ${since<1800?'in':''}" style="--d:${Math.round(turn(i))}ms"><path class="bar" d="${shape(d,Math.max(3,start(i,top)))}" stroke-linejoin="round"/><text class="v" x="${lx}" y="${ly-1}">${esc(show(h))}</text><text x="${lx}" y="${ly+15}">${esc(h.dateTime)}</text><path class="hit" d="M${at(inn*.8,d-15)}L${at(R,d-15)}A${R} ${R} 0 0 1 ${at(R,d+15)}L${at(inn*.8,d+15)}Z"/></g>`;
  });
  if(deg!=null)s+=`<path class="hand" d="M${at(inn-8,deg)}L${at(out+2,deg)}"/>`;
  svg.innerHTML=s;bars.d=(i,len)=>angles[i]==null?'':shape(angles[i],len);pour();
  svg.setAttribute('aria-label',hrs.length?`Next 12 hours on a clock face, ${['temperature','chance of rain or snow','wind'][mode]} from ${show(hrs[0])} at ${hrs[0].dateTime}. Arrow keys step through the hours.`:'Hours have not arrived');
  centre(now,hrs);
  const f=$('feel');
  if(!hrs.length)f.textContent=wait('wx');
  else if(mode===0){const a=hrs.reduce((m,h)=>h.temperatureValue<m.temperatureValue?h:m),b=hrs.reduce((m,h)=>h.temperatureValue>m.temperatureValue?h:m);f.textContent=`${now?`Feels like ${now.realFeel}. `:''}${hi-lo<3?`Holding near ${a.temperature} for 12 hours.`:a.epoch>b.epoch?`Down to ${a.temperature} by ${a.dateTime}.`:`Up to ${b.temperature} by ${b.dateTime}.`}`}
  else if(mode===1){const m=hrs.reduce((m,h)=>h.precipValue>m.precipValue?h:m);f.textContent=m.precipValue<20?`Mostly dry. No hour passes ${m.precip}.`:`Most likely at ${m.dateTime}, a ${m.precip} chance.`}
  else{const m=hrs.reduce((m,h)=>val(h)>val(m)?h:m);f.textContent=`Strongest at ${m.dateTime}, ${m.extended?.wind}, gusts to ${m.extended?.gusts}.`}
  $('hours').replaceChildren(...hrs.map(h=>{const r=el('tr');[h.dateTime,h.temperature,h.precip,h.extended?.wind,h.phrase].forEach(t=>r.append(el('td','',t)));return r}));
}
function centre(now,hrs){
  const h=hrs[pick],set=(a,b,c)=>{$('c1').textContent=a;$('c3').textContent=c;Air.roll($('c2'),b);const all=[a,b,c].filter(Boolean).join(', ');if($('c0').textContent!==all)$('c0').textContent=all};
  if(h)set(h.dateTime,mode===1?h.precip:mode===2?String(h.extended?.windValue??'–'):h.temperature,mode===1?'chance of rain or snow':mode===2?`${h.extended?.wind}, gusts ${h.extended?.gusts}`:h.phrase);
  else if(now)set('Now',now.temperature,now.phrase);
  else set('',errs.wx?'–':'',errs.wx?'No reading':'Arriving');
}
{
  const svg=$('clock').firstElementChild,n=()=>data.wx?.hours.length||0;
  const choose=i=>{pick=i;svg.querySelectorAll('g').forEach(g=>g.classList.toggle('on',+g.dataset.i===i));centre(data.wx?.now,data.wx?.hours||[])};
  const over=e=>{const g=e.target.closest('g');return g?+g.dataset.i:-1};
  svg.onpointermove=e=>{if(e.pointerType==='mouse'&&over(e)!==pick)choose(over(e))};
  svg.onpointerleave=e=>{if(e.pointerType==='mouse')choose(-1)};
  svg.onclick=e=>{if(e.pointerType!=='mouse'){const i=over(e);choose(i===pick?-1:i)}};
  svg.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d&&n()){e.preventDefault();choose(((pick<0?(d>0?-1:0):pick)+d+n())%n())}else if(e.key==='Escape')choose(-1)};
  svg.onblur=()=>choose(-1);
  const sizer=new ResizeObserver(()=>{if(+svg.dataset.w!==svg.clientWidth){svg.dataset.w=svg.clientWidth;ring()}});sizer.observe($('clock'));
}
const bone=()=>{const b=el('span','sk');b.setAttribute('aria-hidden','true');return b};
let allAlerts=false;
function alerts(){
  const got=data.alerts,host=$('alerts'),c=$('count');
  if(!got){c.hidden=true;host.dataset.sig='';errs.alerts?host.replaceChildren(el('p','qi-caption','Alerts could not be checked just now. See your national weather service.')):host.querySelector('.sk')||host.replaceChildren(bone());return}
  const live=got.list.filter(a=>!(a.ends<Date.now()));
  c.hidden=!live.length;c.className='qi-chip live';c.textContent=`${live.length} active`;
  if(!live.length){const say=got.covered?'None in force here.':'This guide only carries alerts for the United States. Check the national weather service for this place.';if(host.dataset.sig===say)return;host.dataset.sig=say;host.replaceChildren(el('p','',say));return}
  const sig=live.map(a=>a.id).join()+allAlerts+zone();if(host.dataset.sig===sig&&host.querySelector('details'))return;host.dataset.sig=sig;
  const when=t=>local({weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'},new Date(t));
  const rows=live.slice(0,allAlerts?99:3).map(a=>{
    const d=el('details'),s=el('summary'),t=el('span'),word=el('span','','Read');d.ontoggle=()=>{word.textContent=d.open?'Close':'Read'};
    t.append(el('div','',a.name),el('div','qi-caption',[a.ends&&zone()?`Until ${when(a.ends)}`:'',a.areas.length>1?`${a.areas.length} areas`:a.areas[0]||''].filter(Boolean).join('. ')));
    s.append(t,word);
    const text=(a.text||'No further text was issued.').replace(/&&\s*$/,'').replace(/\n(?!\s*\n|\s*[*-])\s*/g,' ').trim();
    d.append(s,el('pre','',`${text}\n\nIssued by ${a.source}.`));return d});
  if(live.length>3){const b=el('button','qi-button small',allAlerts?'Show three':`Show all ${live.length}`);b.onclick=()=>{allAlerts=!allAlerts;alerts()};rows.push(b)}
  rows.forEach((r,i)=>r.style.setProperty('--i',i));host.replaceChildren(...rows);
}
function soon(){
  const f=data.wx?.soon,past=data.wx?.now.past24;
  $('past').textContent=past?num(past)?`${past} fell in the last 24 hours.`:'Nothing fell in the last 24 hours.':'';
  $('soon').textContent=f?f.summary:data.wx?'No short outlook for this place.':wait('wx');
  $('rain').hidden=$('axis').hidden=!f;if(!f)return;
  const v=f.steps.map(s=>s.amount);
  Q.bars($('rain'),{values:v,now:0,max:Math.max(f.full,...v),label:'Rain or snow in each 15 minutes. '+f.summary});
  [...$('rain').children].forEach((b,i)=>b.style.setProperty('--i',i));
  $('axis').replaceChildren(...[f.steps[0].label,f.steps[f.steps.length>>1].label,f.end].map(t=>el('span','',t)));
}
function readings(){
  const x=data.wx?.now.extended,a=data.air;
  const host=$('read');
  if(!x){host.dataset.on='';host.replaceChildren(...(errs.wx?[el('p','qi-caption',wait('wx'))]:Array.from({length:6},()=>{const w=el('div','qi-well');w.append(bone(),bone(),bone());return w})));return}
  const trend={'↑':'Rising','↓':'Falling','↔':'Steady'}[x.pressure?.[0]]||'';
  const dir=x.wind?.match(/^[A-Z]+/)?.[0];
  const rows=[['Wind',String(x.windValue??'–'),unitOf(x.wind?.replace(/^[A-Z]+ /,'')),`${dir?`From ${dir}, gusts`:'Gusts'} ${x.gusts}`],
   ['Humidity',String(x.humidityValue),'%',`Dew point ${x.dewPoint}`],
   ['Pressure',x.pressure==='–'?'–':x.pressure.replace(/[^\d.]/g,''),unitOf(x.pressure),trend],
   ['Visibility',x.visibility==='–'?'–':String(num(x.visibility)),unitOf(x.visibility),`Cloud cover ${x.cloudCover}`],
   ['UV index',String(x.uv?.value??'–'),'',x.uv?.category||''],
   ['Air quality',String(a?.index??'–'),'',a?`US AQI, ${a.category.toLowerCase()}`:errs.air||'air' in data?'Not reported':'Arriving']];
  if(!host.dataset.on){host.dataset.on=1;host.replaceChildren(...rows.map((r,i)=>{const w=el('div','qi-well qi-readout'),b=el('div','value');w.style.setProperty('--i',i);b.append(el('span'),el('small'));w.append(el('p','qi-caption'),b,el('p','qi-caption'));return w}))}
  rows.forEach(([n,v,u,note],i)=>{const w=host.children[i],[a,b]=w.querySelectorAll('p'),[c,d]=w.querySelector('.value').children;a.textContent=n;b.textContent=note;d.textContent=u;d.hidden=!u;c.dataset.next=v;setTimeout(()=>Air.roll(c,c.dataset.next),Fl.still()||c.dataset.v?0:i*70)});
}
function days(){
  const host=$('days'),all=(data.wx?.days||[]).filter(d=>Number.isFinite(d.lo)&&Number.isFinite(d.hi)).map(d=>({d,lo:d.lo,hi:d.hi}));
  if(!all.length){host.dataset.sig='';if(errs.wx){host.replaceChildren(el('li','qi-caption',wait('wx')));host.firstChild.style.display='block'}else if(!host.querySelector('.sk'))host.replaceChildren(...Array.from({length:8},()=>{const l=el('li');l.style.display='block';l.style.paddingTop='18px';l.append(bone());return l}));$('warm').textContent='';return}
  const t=data.wx.now.temperatureValue;
  const today=local({year:'numeric',month:'2-digit',day:'2-digit'}).replace(/(\d+)\/(\d+)\/(\d+)/,'$3-$1-$2');
  const isNow=r=>String(r.d.date).slice(0,10)===today&&Number.isFinite(t);
  const lo=Math.min(...all.map(r=>isNow(r)?Math.min(r.lo,t):r.lo)),hi=Math.max(...all.map(r=>isNow(r)?Math.max(r.hi,t):r.hi)),pc=v=>(v-lo)/(hi-lo||1)*100;
  const top=all.reduce((m,r)=>r.hi>m.hi?r:m);$('warm').textContent=`Warmest ${top.d.dayOfWeek}, ${Math.round(top.hi)}°. Percentages are the chance of rain or snow.`;
  const sig=JSON.stringify([all.map(r=>[r.d.date,r.lo,r.hi]),t,today,unit]);if(host.dataset.sig===sig)return;host.dataset.sig=sig;
  host.replaceChildren(...all.map((r,n)=>{
    const now=isNow(r),li=el('li'),tr=el('div','track'),i=el('i');
    li.style.setProperty('--i',n);i.style.left=pc(r.lo)+'%';i.style.width=Math.max(4,pc(r.hi)-pc(r.lo))+'%';tr.append(i);
    if(now){const b=el('b');b.style.left=pc(t)+'%';b.title=`Now ${data.wx.now.temperature}`;tr.append(b)}
    const wet=Math.round(r.d.wet||0);
    const rain=el('span','n r qi-caption',wet+'%');rain.title='Chance of rain or snow';rain.setAttribute('aria-label',`${wet}% chance of rain or snow`);
    li.append(el('span','d',now?'Today':`${r.d.dayOfWeek} ${r.d.shortDisplayDate}`),el('span','p qi-caption',r.d.phrase),rain,el('span','n lo',Math.round(r.lo)+'°'),tr,el('span','n hi',Math.round(r.hi)+'°'));return li}));
}
setInterval(()=>{due();tick();if(pick<0)ring()},30e3);
// The ten days wait below the fold and load in when they are reached.
{const d=document.querySelector('.days');if('IntersectionObserver'in window){d.classList.add('later');const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){d.classList.remove('later');o.disconnect()}},{threshold:.12});o.observe(d)}}
const calm=on=>{document.documentElement.classList.toggle('calm',on);$('calm').textContent=on?'Resume motion':'Pause motion';keep.set('calm',on);Air.calm()};
$('calm').onclick=()=>calm(!document.documentElement.classList.contains('calm'));if(keep.get('calm'))calm(true);
const more=$('method');$('sources').onclick=()=>more.showModal();more.onclick=e=>{if(e.target===more)more.close()};
controls();draw();scenery();load();
requestAnimationFrame(()=>Air.enter());setTimeout(()=>document.body.classList.remove('boot'),3200);
}
