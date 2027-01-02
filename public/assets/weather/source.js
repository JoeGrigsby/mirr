// Where the numbers come from. Turns Open-Meteo and National Weather Service answers into the shapes the page draws.
// Called from the visitor's browser, without a key. Open-Meteo is free for non-commercial sites only.
window.Source=(()=>{
  const FORECAST='https://api.open-meteo.com/v1/forecast',AIR='https://air-quality-api.open-meteo.com/v1/air-quality',
    SEARCH='https://geocoding-api.open-meteo.com/v1/search',ALERTS='https://api.weather.gov/alerts/active';
  const STEP=900; // seconds in one step of the two hour outlook
  async function get(url,params){
    const r=await fetch(`${url}?${new URLSearchParams(params)}`,{signal:AbortSignal.timeout(15e3)});
    if(!r.ok)throw new Error(`${r.status} from ${new URL(url).host}`);
    return r.json();
  }
  const has=Number.isFinite,deg=v=>has(v)?`${Math.round(v)}°`:'–',pct=v=>has(v)?`${Math.round(v)}%`:'–';
  const from=d=>has(d)?['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'][Math.round(d/22.5)%16]:'';
  const clock=(h,m)=>`${h%12||12}${m==null?'':':'+String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`;
  const SKY={45:'Fog',48:'Freezing fog',51:'Light drizzle',53:'Drizzle',55:'Heavy drizzle',56:'Light freezing drizzle',57:'Freezing drizzle',61:'Light rain',63:'Rain',65:'Heavy rain',66:'Light freezing rain',67:'Freezing rain',71:'Light snow',73:'Snow',75:'Heavy snow',77:'Snow grains',80:'Light showers',81:'Showers',82:'Heavy showers',85:'Snow showers',86:'Heavy snow showers',95:'Thunderstorm',96:'Thunderstorm, hail',97:'Heavy thunderstorm',99:'Thunderstorm, heavy hail'};
  const sky=(c,day=1)=>c===0?(day?'Sunny':'Clear'):c===1?(day?'Mostly sunny':'Mostly clear'):c===2?'Partly cloudy':c===3?'Cloudy':SKY[c]||'';
  const uv=v=>v<3?'Low':v<6?'Moderate':v<8?'High':v<11?'Very high':'Extreme';
  const aqi=v=>v<=50?'Good':v<=100?'Moderate':v<=150?'Unhealthy for some':v<=200?'Unhealthy':v<=300?'Very unhealthy':'Hazardous';

  function wind(speed,dir,gust,u){
    const v=has(speed)?Math.round(speed):null;
    return{windValue:v,wind:v==null?'–':`${v?from(dir)+' ':''}${v} ${u}`,gusts:has(gust)?`${Math.round(gust)} ${u}`:'–'};
  }

  // Rain or snow over the next two hours. Each amount covers the 15 minutes that end at its time.
  function outlook(d,epoch,imperial){
    const m=d.minutely_15,now=Date.now()/1000;if(!m?.time)return null;
    const all=m.time.map((t,i)=>({end:epoch(t),amount:m.precipitation?.[i],snow:m.snowfall?.[i]>0})).filter(s=>has(s.amount)&&s.end>now).slice(0,8);
    if(all.length<2)return null;
    const at=e=>{const t=new Date((e+d.utc_offset_seconds)*1e3);return clock(t.getUTCHours(),t.getUTCMinutes())};
    const wet=s=>s.amount>=(imperial?.004:.1),first=all.findIndex(wet);
    let summary='No rain or snow expected in the next two hours.';
    if(first>=0){const kind=all[first].snow?'Snow':'Rain',rest=all.slice(first),dry=rest.findIndex(s=>!wet(s));
      summary=first?`${kind} likely from about ${at(all[first].end-STEP)}${dry>0?`, easing around ${at(rest[dry].end-STEP)}`:''}.`:dry>0?`${kind} now, easing around ${at(rest[dry].end-STEP)}.`:`${kind} for the next two hours.`}
    return{summary,steps:all.map(s=>({amount:s.amount,label:at(s.end-STEP)})),end:at(all.at(-1).end),full:imperial?.04:1};
  }

  async function weather(p,unit){
    const imperial=unit==='imperial';
    const d=await get(FORECAST,{latitude:p.lat,longitude:p.lon,timezone:'auto',
      current:'temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,is_day,weather_code,cloud_cover,pressure_msl,visibility,uv_index,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
      hourly:'temperature_2m,precipitation_probability,precipitation,weather_code,is_day,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
      minutely_15:'precipitation,snowfall',
      daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
      past_hours:24,forecast_hours:13,forecast_minutely_15:10,forecast_days:10,
      ...(imperial?{temperature_unit:'fahrenheit',wind_speed_unit:'mph',precipitation_unit:'inch'}:{})});
    const c=d.current,h=d.hourly,y=d.daily;if(!has(c?.temperature_2m)||!h?.time||!y?.time)throw new Error('incomplete forecast');
    const speed=imperial?'mph':'km/h',epoch=t=>Date.parse(t+'Z')/1e3-d.utc_offset_seconds,nowS=Date.now()/1e3;
    const times=h.time.map(epoch),cur=times.findLastIndex(t=>t<=nowS);
    const past=(h.precipitation||[]).slice(Math.max(0,cur-23),cur+1).filter(has),sum=past.reduce((a,b)=>a+b,0);
    const was=h.pressure_msl?.[cur-3],move=c.pressure_msl-was,arrow=!has(move)?'':move>1?'↑':move<-1?'↓':'↔';
    const far=c.visibility/(imperial?1609.34:1e3),far1=far>=10?Math.round(far):Math.round(far*10)/10;
    return{zone:d.timezone,
      now:{temperature:deg(c.temperature_2m),temperatureValue:Math.round(c.temperature_2m),phrase:sky(c.weather_code,c.is_day),realFeel:deg(c.apparent_temperature),
        extended:{...wind(c.wind_speed_10m,c.wind_direction_10m,c.wind_gusts_10m,speed),humidityValue:has(c.relative_humidity_2m)?Math.round(c.relative_humidity_2m):'–',dewPoint:deg(c.dew_point_2m),
          pressure:has(c.pressure_msl)?`${arrow} ${imperial?(c.pressure_msl*.02953).toFixed(2)+' in':Math.round(c.pressure_msl)+' hPa'}`:'–',
          visibility:has(far)?`${far1} ${imperial?'mi':'km'}`:'–',cloudCover:pct(c.cloud_cover),uv:has(c.uv_index)?{value:Math.round(c.uv_index),category:uv(Math.round(c.uv_index))}:null},
        past24:past.length>=23?`${sum.toFixed(imperial?2:1)} ${imperial?'in':'mm'}`:null},
      soon:outlook(d,epoch,imperial),
      hours:h.time.slice(Math.max(0,cur),cur+12).map((t,k)=>{const i=Math.max(0,cur)+k;return{date:t+':00',epoch:times[i],dateTime:clock(+t.slice(11,13)),temperature:deg(h.temperature_2m[i]),temperatureValue:Math.round(h.temperature_2m[i]),
        precip:pct(h.precipitation_probability[i]),precipValue:h.precipitation_probability[i]??0,phrase:sky(h.weather_code[i],h.is_day[i]),extended:wind(h.wind_speed_10m[i],h.wind_direction_10m[i],h.wind_gusts_10m[i],speed)}}),
      days:y.time.map((t,i)=>{const at=new Date(t+'T12:00Z');return{date:t,dayOfWeek:at.toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'}),shortDisplayDate:String(at.getUTCDate()),
        hi:y.temperature_2m_max[i],lo:y.temperature_2m_min[i],wet:y.precipitation_probability_max[i],phrase:sky(y.weather_code[i])}})};
  }

  async function air(p){const v=(await get(AIR,{latitude:p.lat,longitude:p.lon,current:'us_aqi'})).current?.us_aqi;return has(v)?{index:Math.round(v),category:aqi(v)}:null}

  // The National Weather Service covers the United States. Elsewhere there is nothing to ask.
  const covered=p=>['US','PR','GU','VI','AS','MP'].includes(p.cc);
  const RANK=['Extreme','Severe','Moderate','Minor'];
  async function alerts(p){
    if(!covered(p))return{covered:false,list:[]};
    const d=await get(ALERTS,{point:`${(+p.lat).toFixed(4)},${(+p.lon).toFixed(4)}`});
    if(!Array.isArray(d.features))throw new Error('no alert list');
    const list=d.features.map(f=>f.properties).filter(a=>a&&a.status==='Actual'&&a.messageType!=='Cancel').map(a=>({
      id:a.id,name:a.event,rank:(RANK.indexOf(a.severity)+5)%5,ends:Date.parse(a.ends||a.expires)||null,starts:Date.parse(a.onset||a.effective)||null,
      areas:(a.areaDesc||'').split(';').map(s=>s.trim()).filter(Boolean),text:[a.description,a.instruction].filter(Boolean).join('\n\n'),source:a.senderName||'National Weather Service'}));
    return{covered:true,list:list.sort((a,b)=>a.rank-b.rank)};
  }

  async function search(q){
    const r=(await get(SEARCH,{name:q,count:1,language:'en',format:'json'})).results?.[0];
    return r?{key:`${r.latitude},${r.longitude}`,name:r.name,lat:r.latitude,lon:r.longitude,cc:r.country_code||'',full:[...new Set([r.name,r.admin1,r.country])].filter(Boolean).join(', ')}:null;
  }
  return{weather,air,alerts,search};
})();
