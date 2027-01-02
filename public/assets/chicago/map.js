/* Chicago and Vicinity: Field Guide 013. The scan is drawn as tiles; everything added sits on top of it. */
{
const PLACES=[["Deer Grove Park","t",259,191,179,236,""],["Staples Corners","t",805,135,915,105,""],["Palatine","t",625,400,575,438,""],["Arlington Hts.","t",1072,647,1012,722,""],["Prospect Heights","t",1404,536,1449,491,""],["Mt. Prospect","t",1379,845,1249,860,""],["Des Plaines","t",1735,1072,1570,1072,""],["Schaumburg","t",334,1201,249,1173,"A farm crossroads here. The village was not incorporated until 1956."],["Schnells Corners","t",1005,1191,1067,1241,""],["Elk Grove","t",1340,1411,1295,1426,"Elk Grove Village was incorporated in 1956, well after this sheet."],["Orchard Place","t",1750,1502,1805,1467,"The future site of O'Hare. The airport's code, ORD, still stands for Orchard Field."],["Roselle","t",324,1592,399,1574,""],["Medinah","t",525,1657,590,1649,""],["Itasca","t",810,1734,760,1696,""],["Wooddale","t",1054,1821,1029,1781,"Printed as one word. The city spells it Wood Dale."],["Bloomingdale","t",310,1852,200,1882,""],["Northbrook","t",2177,263,2077,236,""],["Glencoe","t",2701,197,2926,187,""],["Hubbard Woods","t",2831,354,2991,337,"A neighborhood of Winnetka, with its own railroad station."],["Techny","t",2218,366,2243,394,""],["Winnetka","t",2898,478,3103,473,""],["Northfield","t",2580,507,2525,534,""],["Kenilworth","t",2973,660,3191,613,""],["Wilmette","t",3048,754,3298,699,""],["Glenview","t",2342,783,2305,746,""],["Golf","t",2397,927,2415,900,""],["Evanston","t",3233,1054,3478,1116,""],["Morton Grove","t",2542,1146,2612,1063,""],["Niles Center","t",2699,1219,2624,1234,"The village voted to call itself Skokie in 1940, which helps date this sheet."],["Niles","t",2362,1367,2280,1337,""],["Park Ridge","t",2164,1368,2176,1438,""],["Lincolnwood","t",2805,1372,2695,1402,"Known as Tessville until 1936. The new name is already printed here."],["Bensenville","t",1339,1909,1477,1913,""],["Mannheim","t",1738,2040,1665,1994,"Absorbed into Franklin Park."],["Franklin Park","t",1857,2092,1822,2022,""],["Schiller Park","t",1941,1918,1841,1958,""],["Addison","t",987,2114,957,2147,""],["Swift","t",603,2215,563,2190,""],["South Addison","t",982,2363,922,2318,""],["North Glen Ellyn","t",445,2433,375,2403,""],["Lombard","t",742,2533,812,2458,""],["Villa Park","t",1050,2506,1040,2451,""],["Elmhurst","t",1332,2424,1454,2471,""],["Stone Park","t",1825,2378,1825,2406,""],["Bellwood","t",1826,2570,1851,2527,""],["Berkeley","t",1534,2519,1457,2544,""],["Glen Ellyn","t",414,2610,324,2550,""],["Hillside","t",1685,2625,1638,2595,""],["Wheaton","t",138,2706,210,2841,""],["York Center","t",948,2789,895,2749,""],["Westchester","t",1795,2783,1840,2751,""],["Utopia","t",1087,2868,1032,2858,"A real crossroads name. The community later became Oakbrook Terrace."],["La Grange Park","t",1812,3147,1732,3177,""],["Hinsdale","t",1412,3352,1370,3327,"Printed on the DuPage side of the county line."],["Western Springs","t",1622,3285,1547,3313,""],["La Grange","t",1834,3251,1854,3313,""],["Lisle","t",354,3364,414,3364,""],["Belmont","t",600,3392,525,3414,"Today part of Downers Grove."],["Downers Grove","t",809,3400,719,3332,""],["Westmont","t",1058,3406,1023,3430,""],["Clarendon Hills","t",1208,3405,1123,3405,""],["Hodgkins","t",1915,3668,1925,3726,""],["River Grove","t",2113,2170,2168,2140,""],["Elmwood Park","t",2239,2194,2339,2184,""],["Melrose Park","t",1945,2505,1995,2465,""],["Maywood","t",2072,2539,1982,2586,""],["River Forest","t",2171,2561,2241,2561,""],["Oak Park","t",2391,2560,2461,2565,""],["Forest Park","t",2251,2645,2176,2675,""],["Broadview","t",1969,2781,1949,2811,""],["North Riverside","t",2181,2942,2241,2957,""],["Cicero","t",2605,3050,2600,3013,""],["Riverside","t",2193,3134,2243,3169,""],["Berwyn","t",2394,3144,2491,3166,""],["Brookfield","t",2022,3191,2007,3219,""],["Lyons","t",2152,3256,2077,3304,""],["Stickney","t",2471,3240,2553,3232,""],["Forest View","t",2399,3318,2444,3293,""],["McCook","t",2065,3448,1988,3438,""],["Summit","t",2272,3482,2192,3494,""],["Argo","t",2232,3622,2182,3622,"Named for the Argo corn starch plant. Part of Summit."],["Lace","t",1127,3827,1102,3802,"Today part of Darien."],["Barbers Corners","t",363,4201,428,4234,"Today part of Bolingbrook."],["Willow Springs","t",1761,4051,1571,4011,""],["Tiedtville","t",1552,4118,1494,4138,""],["Palisades","t",1339,4214,1404,4166,""],["Sag Bridge","t",1337,4451,1282,4416,""],["Lemont","t",877,4586,982,4591,""],["Romeo","t",493,4896,571,4874,"Today Romeoville."],["Goodings Grove","t",1353,5027,1418,5069,"Today part of Homer Glen."],["Orland Park","t",1857,5023,1782,5063,""],["Lockport","t",411,5389,606,5417,"Once the headquarters of the Illinois and Michigan Canal."],["Justice","t",2021,3901,2121,3924,""],["Oaklawn","t",2613,4171,2655,4206,"Printed as one word. The village spells it Oak Lawn."],["Evergreen Park","t",3058,4164,2998,4209,""],["Chicago Ridge","t",2475,4317,2545,4350,""],["Worth","t",2343,4452,2403,4478,""],["Palos Park","t",2166,4663,2166,4715,""],["Alsip","t",2757,4659,2814,4679,""],["Blue Island","t",3200,4722,3065,4627,""],["Calumet Park","t",3320,4721,3435,4689,""],["Southmoor","t",2067,4806,2155,4829,""],["Crestwood","t",2909,4892,2834,4897,""],["Robbins","t",3001,4940,3101,4920,""],["Riverdale","t",3638,4894,3576,4927,""],["Dolton","t",3769,4968,3699,4931,""],["Posen","t",3223,5040,3155,5025,""],["Dixmoor","t",3277,5072,3282,5046,""],["Goeselville","t",2423,5089,2498,5114,""],["Midlothian","t",2911,5081,3014,5056,""],["Phoenix","t",3542,5220,3595,5180,""],["Harvey","t",3485,5206,3435,5286,""],["Oak Forest","t",2766,5282,2681,5247,""],["Markham","t",3086,5323,3166,5293,""],["South Holland","t",3739,5294,3829,5289,""],["Whiting","t",4578,4574,4818,4559,"Home of the lakefront oil refinery Standard Oil opened in 1889."],["Burnham","t",4237,4916,4160,4931,""],["Calumet City","t",4227,5100,4192,5170,""],["Hammond","t",4381,5137,4646,5317,""],["East Chicago","t",4680,5054,5000,5099,""],["Chicago (the Loop)","t",3580,2645,3925,2878,"State and Madison, the zero point of the city's street numbering."],["Pal-Waukee Airport","a",1664,386,1668,438,"Now Chicago Executive Airport."],["Ravenswood Airport","a",1420,1350,1418,1315,""],["River Road Airport","a",1817,1405,1785,1350,""],["Wilson Airport","a",1905,1828,1860,1790,""],["Curtiss Field","a",2197,577,2220,500,"Labeled as a U.S. Naval Reserve base. It grew into Naval Air Station Glenview and is now The Glen."],["Northwest Airport","a",2067,865,1975,885,""],["Elmhurst Chicago Airport","a",1180,2173,1285,2167,""],["Lombard Airport","a",667,2815,752,2818,""],["Westchester Airport","a",1645,2820,1540,2830,""],["Stinson Airport","a",1948,3508,2005,3545,""],["Chicago Municipal Airport","a",2680,3538,2810,3552,"Chicago's main airport at the time. Renamed Midway in 1949."],["Aero Club Field","a",2780,3978,2815,3940,""],["Harlem Airport","a",2366,4056,2390,4115,"Home of the Coffey School of Aeronautics, which trained many Black pilots, including future Tuskegee Airmen."],["Dixie Airport","a",3256,5404,3185,5404,""],["Lewis Lockport Airport","a",200,5223,160,5370,"Now Lewis University Airport."],["Arlington Park Race Track","l",860,582,820,570,"Horse racing ran here until 2021."],["Old Dutch Windmill","l",899,2033,930,1995,""],["Morton Arboretum","l",370,3170,290,3135,"Founded in 1922 and still open."],["Oak Brook Polo Club","l",1366,3026,1358,3026,""],["Brookfield Zoo","l",2050,3110,2060,3090,"Opened in 1934, so nearly new on this sheet."],["Hawthorne Race Track","l",2708,3153,2640,3160,""],["Union Stock Yards","l",3380,3275,3380,3275,"The center of American meatpacking. Closed in 1971."],["White Sox Park","l",3545,3115,3545,3147,"Comiskey Park, at 35th and Shields. Torn down in 1991 after the new park opened next door."],["Cubs Park","l",3397,2002,3380,1975,"Wrigley Field, though the map uses the older name."],["Riverview Park","l",3140,2060,3230,2062,"The great North Side amusement park. Closed in 1967."],["White City","l",3635,3608,3640,3595,"An amusement park at 63rd Street, past its heyday by the time of this map."],["Soldier Field","l",3665,2815,3772,2812,"Opened in 1924."],["Field Museum","l",3665,2780,3610,2755,""],["Shedd Aquarium","l",3686,2768,3785,2759,"Opened in 1930."],["Adler Planetarium","l",3732,2779,3835,2780,"Opened in 1930, the first planetarium in the country."],["Seaplane Landing","l",3700,2750,3800,2730,"Planes landed on the lake just off Grant Park."],["Navy Pier","l",3770,2543,3790,2526,""],["Museum of Science and Industry","l",3920,3499,4055,3488,"Opened in 1933 in the last great building of the 1893 World's Fair."],["University of Chicago","l",3790,3525,3775,3520,""],["Replica of Fort Dearborn","l",3712,2982,3815,2975,"A full-size copy built for the 1933 Century of Progress fair."],["Douglas Tomb","l",3720,3117,3845,3098,"The tomb of Senator Stephen A. Douglas."],["Totem Pole","l",3502,1995,3590,1983,"In Lincoln Park at Addison Street. A replacement stands there now."],["Daily News Sanitarium","l",3578,2207,3690,2210,"A lakefront fresh-air hospital for babies. The building is now Theater on the Lake."],["U.S. Marine Hospital","l",3457,1925,3625,1920,""],["Baha'i House of Worship","l",3213,800,3330,805,"Still being built at the time. Dedicated in 1953."],["Dyche Stadium","l",3168,852,3140,815,"Northwestern's football stadium, later Ryan Field. Torn down in 2024."],["Patten Gymnasium","l",3280,976,3355,1000,""],["Mundelein College","l",3410,1510,3535,1510,"Merged into Loyola in 1991."],["Saddle and Cycle Club","l",3427,1714,3555,1697,""],["Holy Ghost Academy","l",2386,491,2330,510,""],["St. Mary's Mission House","l",2335,355,2375,325,""],["North Shore Polo and Hunt Club","l",2505,860,2500,860,""],["C.C.C. Camp","l",2561,746,2630,745,"A Civilian Conservation Corps camp, whose crews dug the Skokie Lagoons."],["Municipal Tuberculosis Hospital","l",2945,1560,2920,1560,""],["Hines Hospital","l",2047,2830,2005,2840,""],["Oak Forest Infirmary","l",2860,5340,2840,5312,""],["Argonne Forest","l",1557,4267,1557,4267,"Argonne National Laboratory took its name from these woods in 1946."],["Ski Slide","l",1860,4560,1860,4575,""],["Crystal Pool","l",1698,3808,1740,3840,""],["Green Lake Swimming Pool","l",4112,5305,4022,5345,""],["Hammond Speedway","l",4456,4772,4535,4780,""],["Wolf Lake Amusement and Race Courses","l",4530,4655,4535,4655,""],["Holy Name Technical School","l",228,5187,195,5142,"Now Lewis University."],["Calvary Beach","b",3345,1255,3465,1254,""],["Rogers Park Beach","b",3365,1370,3530,1377,""],["Loyola Park Beach","b",3390,1430,3550,1437,""],["Montrose-Wilson Beach","b",3520,1830,3680,1815,""],["Diversey Beach","b",3575,2155,3680,2166,""],["North Avenue Beach","b",3610,2310,3750,2318,""],["Oak Street Beach","b",3625,2400,3765,2405,""],["49th Street Beach","b",3940,3365,4055,3373,"Printed \"49st\" on the map."],["Jackson Park Beach","b",4005,3575,4115,3530,""],["Rainbow Beach","b",4150,3825,4240,3800,""],["Calumet Park Beach","b",4310,4185,4430,4195,""],["Hammond Beach","b",4475,4420,4605,4413,""],["Whiting Beach","b",4625,4530,4740,4515,""],["East Chicago Beach","b",4985,4820,5105,4830,""],["Lincoln Park","b",3585,2290,3510,2283,""],["Grant Park","b",3655,2690,3730,2680,""],["Burnham Park","b",3750,3060,3835,3060,""],["Washington Park","b",3710,3460,3685,3365,""],["Jackson Park","b",3935,3560,4100,3580,""],["Humboldt Park","b",3065,2400,3140,2385,""],["Garfield Park","b",2940,2640,2870,2668,""],["Columbus Park","b",2570,2690,2660,2735,""],["Douglas Park","b",3070,2830,3140,2855,""],["Marquette Park","b",3045,3720,3090,3775,""],["Skokie Lagoons","b",2550,300,2650,330,"Dug out of marshland by the Civilian Conservation Corps."],["Lake Calumet","b",3870,4530,3870,4515,""],["Wolf Lake","b",4300,4690,4320,4692,""]];
const W=5554,H=5498,PPM=141.2,GEO=[[1.05520264e-06,-1.04955316e-04,42.1539190],[1.37328072e-04,3.13034545e-06,-88.1317669]];
const KIND={t:'Town',a:'Airport',l:'Landmark',b:'Beach, park or lake'};
const ROADS={
'66':'Joliet Road and Ogden Avenue, in from Plainfield to Michigan Avenue.',
'41':'Skokie Road, Lincoln Avenue, the lakefront drives and Calumet Avenue.',
'12':'Rand Road, Mannheim Road, 95th Street and the Industrial Highway.',
'20':'Lake Street, then Mannheim Road and 95th Street into Indiana.',
'45':'River Road, Mannheim Road, La Grange Road and 96th Avenue.',
'14':'Northwest Highway and Caldwell Avenue, ending at Peterson on this trace.',
'34':'Ogden Avenue nearly the whole way, joining 66 for the run downtown.',
'330':'Roosevelt Road. The map carries 330 on toward Dolton; this trace stops at Michigan Avenue.',
'6':'Wolf Road and 159th Street, traced as far as Torrence Avenue.',
'53':'Rohlwing Road and Joliet Road, down the west side of the map.',
'64':'North Avenue, almost ruler straight to the lake.',
'42A':'Waukegan Road and Harlem Avenue, top to bottom.',
'4A':'Archer Avenue, following the old canal from Lockport.'};
const US=['66','41','12','20','45','14','34','330','6'];
/* files sit beside this script, or travel inside the page in the downloaded copy */
const file=p=>window.__FILES?.[p]||'assets/chicago/'+p,LIVE=(window.__FILES?'https://storyfieldguideprojects.com':'')+'/live/';
const $=i=>document.getElementById(i),cv=$('map'),cx=cv.getContext('2d');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const P=PLACES.map(([n,k,x,y,lx,ly,note],i)=>({n,k,x,y,lx,ly,note,i}));
const red='#932b27',navy='#1d2657',paper='#ece0ce',blue='#4d679c',still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let vw=1,vh=1,dpr=1,v={x:0,y:0,k:.2},tab='find',kind='',sel=null,hover=null,anim=0,dirty=false;
let HW=null,G=null,XW=null,layers={traffic:false,weather:false},onRoads=new Set(['66']),drive={a:null,b:null,path:null},ruler=[];

/* ---------- tiles ---------- */
const tiles=new Map();
function tile(z,c,r){const id=z+'-'+c+'-'+r;let t=tiles.get(id);
 if(!t){t={im:new Image(),ok:false,z};t.im.onload=()=>{t.ok=true;$('load').hidden=true;paint()};t.im.onerror=()=>{tiles.delete(id)};t.im.src=file('t/'+id+'.webp');tiles.set(id,t)}
 t.u=performance.now();return t}
function trim(){if(tiles.size<34)return;[...tiles].filter(([,t])=>t.z<2&&t.ok).sort((a,b)=>a[1].u-b[1].u).slice(0,tiles.size-30).forEach(([i])=>tiles.delete(i))}
function level(z){const s=1<<z,T=1024*s,c0=Math.max(0,Math.floor(v.x/T)),r0=Math.max(0,Math.floor(v.y/T)),c1=Math.min(Math.ceil(W/T)-1,Math.floor((v.x+vw/v.k)/T)),r1=Math.min(Math.ceil(H/T)-1,Math.floor((v.y+vh/v.k)/T));
 for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const t=tile(z,c,r);if(!t.ok)continue;
  const X=Math.round((c*T-v.x)*v.k*dpr),Y=Math.round((r*T-v.y)*v.k*dpr),X2=Math.round((Math.min(W,(c+1)*T)-v.x)*v.k*dpr),Y2=Math.round((Math.min(H,(r+1)*T)-v.y)*v.k*dpr);
  cx.drawImage(t.im,X,Y,X2-X,Y2-Y)}}
/* ---------- drawing ---------- */
const S=(x,y)=>[(x-v.x)*v.k,(y-v.y)*v.k];
/* Everything drawn on the map goes through a red "plate": paper is knocked out of the navy first, then ink is laid
   down with a ragged fringe and the same worn speckle as the interface. */
const plate=document.createElement('canvas'),px=plate.getContext('2d');
let paperPat=null,wearPat=null,fringe=null;
const load=(u,f)=>{const i=new Image();i.onload=()=>{f(i);paint()};i.src=u};
load(file('paper.webp'),i=>paperPat=cx.createPattern(i,'repeat'));
load(file('wear.png'),i=>{wearPat=px.createPattern(i,'repeat');const c=document.createElement('canvas');c.width=c.height=i.width;const g=c.getContext('2d');g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.width);
 for(let n=0;n<d.data.length;n+=4){const on=d.data[n+3]>12;d.data[n]=147;d.data[n+1]=43;d.data[n+2]=39;d.data[n+3]=on?235:0}g.putImageData(d,0,0);fringe=px.createPattern(c,'repeat')});
const pin=(p,q)=>p.setTransform(new DOMMatrix([q,0,0,q,-v.x*v.k%(256*q),-v.y*v.k%(256*q)]));
function trace(g,p){g.beginPath();for(let i=0;i<p.length;i+=2){const[a,b]=S(p[i],p[i+1]);i?g.lineTo(a,b):g.moveTo(a,b)}}
function ink(p,w,dash){const d=dash||[];trace(cx,p);cx.strokeStyle=paper;cx.lineWidth=w+1;cx.setLineDash(d);cx.stroke();cx.setLineDash([]);
 trace(px,p);px.setLineDash(d);if(fringe){px.strokeStyle=fringe;px.lineWidth=w+1.8;px.stroke()}px.strokeStyle=red;px.lineWidth=w;px.stroke();px.setLineDash([])}
function twin(p,w){ink(p,w);px.globalCompositeOperation='destination-out';trace(px,p);px.lineWidth=w*.42;px.strokeStyle='#000';px.stroke();px.globalCompositeOperation='source-over'}
/* the five-point mileage star from the map key */
function star(x,y){const[a,b]=S(x,y),R=Math.max(10,Math.min(22,24*v.k)),shape=g=>{g.beginPath();for(let i=0;i<10;i++){const t=-Math.PI/2+i*Math.PI/5,q=i%2?R*.39:R;g.lineTo(a+Math.cos(t)*q,b+Math.sin(t)*q)}g.closePath()};
 cx.save();cx.lineJoin='miter';shape(cx);cx.fillStyle=cx.strokeStyle=paper;cx.lineWidth=5;cx.stroke();cx.fill();cx.restore();
 px.save();px.lineJoin='miter';px.globalCompositeOperation='destination-out';shape(px);px.lineWidth=5;px.strokeStyle=px.fillStyle='#000';px.stroke();px.fill();px.globalCompositeOperation='source-over';if(fringe){px.strokeStyle=fringe;px.lineWidth=1.6;px.stroke()}px.fillStyle=red;px.fill();px.restore()}
function ring(p,r,w,fill){const[a,b]=S(p.x,p.y);if(a<-40||b<-40||a>vw+40||b>vh+40)return;for(const[g,c,e]of[[cx,paper,2],[px,fringe||red,1.4],[px,red,0]]){g.beginPath();g.arc(a,b,r,0,7);if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=w+e;g.stroke()}}}
function word(g,t,a,b,font,c){g.font=font;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';cx.font=font;cx.textAlign='center';cx.textBaseline='middle';cx.strokeStyle=paper;cx.lineWidth=5;cx.strokeText(t,a,b);
 if(g===px){px.globalCompositeOperation='destination-out';px.lineWidth=5;px.strokeStyle='#000';px.strokeText(t,a,b);px.globalCompositeOperation='source-over'}g.fillStyle=c;g.fillText(t,a,b)}
const midpt=(p,f=.5)=>{let t=len(p)*PPM*f;for(let i=2;i<p.length;i+=2){const d=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);if(d>=t){const u=t/(d||1);return S(p[i-2]+(p[i]-p[i-2])*u,p[i-1]+(p[i+1]-p[i-1])*u)}t-=d}return S(p[0],p[1])};
function render(){dirty=false;
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle=paper;if(paperPat){paperPat.setTransform(new DOMMatrix([dpr/2,0,0,dpr/2,-v.x*v.k*dpr%(256*dpr),-v.y*v.k*dpr%(256*dpr)]));cx.fillStyle=paperPat}cx.fillRect(0,0,cv.width,cv.height);cx.imageSmoothingQuality='high';
 let z=0;while(z<3&&1/(1<<(z+1))>=v.k*dpr*.9)z++;
 level(3);if(z<2&&tiles.has('2-0-0'))level(2);if(z<3)level(z);trim();
 px.setTransform(1,0,0,1,0,0);px.clearRect(0,0,plate.width,plate.height);
 for(const g of[cx,px]){g.setTransform(dpr,0,0,dpr,0,0);g.lineJoin=g.lineCap='round'}
 if(fringe)pin(fringe,.5);
 if(layers.weather){sky();emblem()}
 const w=Math.max(3.2,Math.min(16,15*v.k));
 if(layers.traffic)drawTraffic();
 if(HW&&tab!=='drive')for(const r of onRoads)ink(HW[r],w);
 if(drive.path)ink(drive.path,w);
 if(ruler.length){ink(ruler.flat(),2.5,[9,7]);for(const[x,y]of ruler)ring({x,y},5,0,1)}
 if(tab==='find'&&(kind||$('q').value.trim()))for(const p of found)ring(p,Math.max(6,15*v.k),2.2);
 if(drive.a)star(drive.a.x,drive.a.y);if(drive.b)star(drive.b.x,drive.b.y);
 if(drive.path)word(px,len(drive.path).toFixed(1),...midpt(drive.path),'italic 700 19px Jost,Futura,sans-serif',red);
 if(hover&&hover!==sel)ring(hover,Math.max(9,20*v.k),2.2);
 if(sel)ring(sel,Math.max(10,22*v.k),3.4);
 if(wearPat){pin(wearPat,.5);px.globalCompositeOperation='destination-out';px.fillStyle=wearPat;px.fillRect(0,0,vw,vh);px.globalCompositeOperation='source-over'}
 cx.drawImage(plate,0,0,vw,vh);
 if(layers.weather)stations();
 placeCard();
}
const paint=()=>{if(!dirty){dirty=true;requestAnimationFrame(render)}};
/* ---------- view ---------- */
const narrow=()=>vw<=620;
function free(){const r=$('panel').getBoundingClientRect(),shut=$('panel').classList.contains('shut');
 return narrow()?{l:0,t:0,r:vw,b:r.top-8}:{l:shut?0:r.right+12,t:0,r:vw,b:vh-58}}
const minK=()=>{const f=free();return Math.min((f.r-f.l)/W,(f.b-f.t)/H)*.97};
function clamp(){v.k=Math.max(minK()*.8,Math.min(3,v.k));const f=free(),mw=(f.r-f.l)/v.k,mh=(f.b-f.t)/v.k,
 ax=(f.l+f.r)/2/v.k,ay=(f.t+f.b)/2/v.k;v.x=Math.max(-ax,Math.min(W-ax,v.x));v.y=Math.max(-ay,Math.min(H-ay,v.y))}
function scale(){const o=[.1,.25,.5,1,2,4,8,16];const mi=o.find(m=>m*PPM*v.k*4>=(narrow()?110:170))||16;
 $('bar').style.width=mi*4*PPM*v.k+'px';$('nums').innerHTML=[0,1,2,3,4].map(i=>'<span>'+ +(i*mi).toFixed(2)+(i===4?'&nbsp;mi':'')+'</span>').join('')}
function moved(){clamp();scale();paint()}
function zoomAt(f,x,y){const a=v.x+x/v.k,b=v.y+y/v.k;v.k=Math.max(minK()*.8,Math.min(3,v.k*f));v.x=a-x/v.k;v.y=b-y/v.k;moved()}
function go(t){hover=null;cancelAnimationFrame(anim);if(still){v=t;return moved()}
 const s={...v},c=(o)=>[o.x+vw/2/o.k,o.y+vh/2/o.k],[x0,y0]=c(s),[x1,y1]=c(t),t0=performance.now(),d=Math.hypot(x1-x0,y1-y0)*Math.min(s.k,t.k),D=Math.min(1100,420+d*.5),dip=Math.min(.55,d/4000);
 const f=n=>{const u=Math.min(1,(n-t0)/D),e=u<.5?4*u*u*u:1-(-2*u+2)**3/2;const k=Math.exp(Math.log(s.k)*(1-e)+Math.log(t.k)*e-Math.sin(Math.PI*e)*dip);
  v={k,x:x0+(x1-x0)*e-vw/2/k,y:y0+(y1-y0)*e-vh/2/k};if(u<1){scale();paint();anim=requestAnimationFrame(f)}else{v={...t};moved()}};anim=requestAnimationFrame(f)}
function flyTo(x,y,k){const f=free();go({k,x:x-(f.l+f.r)/2/k,y:y-(f.t+f.b)/2/k})}
function fit(p,pad=70,now){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}
 const f=free(),q=Math.min(pad,(f.r-f.l)*.1),k=Math.min(1.4,(f.r-f.l-2*q)/Math.max(200,c-a),(f.b-f.t-2*q)/Math.max(200,d-b));
 const t={k,x:(a+c)/2-(f.l+f.r)/2/k,y:(b+d)/2-(f.t+f.b)/2/k};now?(v=t,moved()):go(t)}
const whole=now=>fit([0,0,W,H],0,now);
function size(){hover=null;const r=cv.getBoundingClientRect(),first=vw===1;const cxm=v.x+vw/2/v.k,cym=v.y+vh/2/v.k;vw=r.width;vh=r.height;dpr=Math.min(2.5,devicePixelRatio||1);plate.width=cv.width=vw*dpr;plate.height=cv.height=vh*dpr;
 if(first)whole(true);else{v.x=cxm-vw/2/v.k;v.y=cym-vh/2/v.k;moved()}}
/* ---------- hit testing ---------- */
function at(x,y,touch){const mx=v.x+x/v.k,my=v.y+y/v.k;let best=null,bd=1e9;const R=(touch?26:16)/v.k;
 for(const p of P){let d=Math.hypot(p.x-mx,p.y-my);if(d<Math.max(R,18)&&d*.8<bd){best=p;bd=d*.8}
  const big=p.k==='t'&&/Evanston|Winnetka|Glencoe|Wilmette|Whiting|Hammond|East Chicago|Chicago \(/.test(p.n),hw=big?p.n.length*17+10:Math.min(90,p.n.length*(p.k==='t'?7.5:5)+8),hh=big?38:p.k==='t'?24:20,ox=Math.max(0,Math.abs(p.lx-mx)-hw),oy=Math.max(0,Math.abs(p.ly-my)-hh);
  if(!ox&&!oy){d=10+Math.hypot((p.lx-mx)*.3,p.ly-my)*.5;if(d<bd){best=p;bd=d}}}
 return best}
/* ---------- card ---------- */
function geo(x,y){return[GEO[0][0]*x+GEO[0][1]*y+GEO[0][2],GEO[1][0]*x+GEO[1][1]*y+GEO[1][2]]}
function open(p,fly){sel=p;hover=null;$('tip').hidden=true;const c=$('card');if(!p){c.hidden=true;return paint()}
 const[la,lo]=geo(p.x,p.y),d=Math.hypot(p.x-3580,p.y-2645)/PPM,far=d<.4?'':`${d.toFixed(1)} miles from the Loop, as the crow flies.`;
 c.innerHTML=`<button id="x" aria-label="Close"><svg width="14" height="14" stroke="currentColor" stroke-width="3"><path d="M1 1l12 12M13 1L1 13"/></svg></button><h2>${esc(p.n)}</h2><div class="k">${p.k?KIND[p.k]:'A spot on the map'}</div>${p.note?`<p>${esc(p.note)}</p>`:''}${far?`<p>${far}</p>`:''}<div class="row"><button class="act" id="cf">Drive from here</button><button class="act" id="ct">Drive to here</button></div><a href="https://www.openstreetmap.org/?mlat=${la.toFixed(5)}&mlon=${lo.toFixed(5)}#map=15/${la.toFixed(5)}/${lo.toFixed(5)}" target="_blank" rel="noopener">See it on today's map</a>`;
 c.hidden=false;$('x').onclick=()=>open(null);$('cf').onclick=()=>{open(null);setEnd('a',p);show('drive')};$('ct').onclick=()=>{open(null);setEnd('b',p);show('drive')};
 if(p.k)try{history.replaceState(null,'','#'+slug(p.n))}catch(e){}
 if(narrow())shut(true);
 if(fly)flyTo(p.x,p.y,Math.max(v.k,.95));paint()}
function placeCard(){const c=$('card');if(!sel||c.hidden)return;const[a,b]=S(sel.x,sel.y),w=c.offsetWidth,h=c.offsetHeight,f=free(),off=a<f.l-60||a>vw+60||b<-60||b>f.b+60;c.style.visibility=off?'hidden':'visible';
 const left=sel.lx<sel.x-10||sel.lx===undefined?a+32:a-w-32;let x=left,y=b-h/2;if(x+w>vw-70)x=a-w-32;else if(x<f.l+12&&a+32+w<vw-70){x=a+32;y=b+34}if(x<f.l+12){x=a-w/2;y=b+34;if(y+h>f.b-10)y=b-h-34}
 c.style.left=Math.max(f.l+10,Math.min(vw-w-10,x))+'px';c.style.top=Math.max(10,Math.min(f.b-h-10,y))+'px'}
/* ---------- panel ---------- */
function shut(s){const was=$('panel').classList.contains('shut');$('panel').classList.toggle('shut',s);$('fold').setAttribute('aria-expanded',!s);$('fold').setAttribute('aria-label',s?'Open the tools':'Collapse the tools');if(was!==s)moved()}
function show(t){tab=t;shut(false);for(const b of document.querySelectorAll('nav button')){const o=b.dataset.t===t;b.setAttribute('aria-selected',o);$('p-'+b.dataset.t).hidden=!o}
 if(t!=='find')open(null);if(t in layers)setLayer(t,true);cv.classList.toggle('pick',t==='drive'||t==='ruler');moved()}
let found=P;
const mark={t:'<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/>',a:'<path d="M8 1v14M1.5 6.5h13M5 13.5h6" stroke="currentColor" stroke-width="2.6"/>',l:'<path d="M3 3h10v10H3z" fill="currentColor"/>',b:'<path d="M1 6q3.500-4 7 0t7 0M1 11q3.500-4 7 0t7 0" fill="none" stroke="currentColor" stroke-width="2"/>'};
function list(){const q=$('q').value.trim().toLowerCase();found=P.filter(p=>(!kind||p.k===kind)&&(!q||(p.n+' '+p.note).toLowerCase().includes(q))).sort((a,b)=>(q?(b.n.toLowerCase().startsWith(q)-a.n.toLowerCase().startsWith(q)):0)||a.n.localeCompare(b.n));
 $('list').innerHTML=found.map(p=>`<li><button class="${p.k}" data-i="${p.i}"><svg width="16" height="16">${mark[p.k]}</svg><span>${esc(p.n)}</span></button></li>`).join('')||'<li class="none">Nothing by that name on this map.</li>';paint()}
$('kinds').innerHTML=[['','All'],['t','Towns'],['a','Airports'],['l','Landmarks'],['b','Shore and parks']].map(([k,n])=>`<button data-k="${k}" aria-pressed="${!k}">${n}</button>`).join('');
$('kinds').onclick=e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;for(const c of $('kinds').children)c.setAttribute('aria-pressed',c===b);list();if(kind)whole()};
$('q').oninput=list;$('q').onkeydown=e=>{if(e.key==='Enter'&&found[0]){e.target.blur();open(found[0],true)}};
$('list').onclick=e=>{const b=e.target.closest('button');if(b)open(P[b.dataset.i],true)};
$('signs').innerHTML=[...US].sort((a,b)=>a-b).concat('4A','42A','53','64').map(r=>`<button data-r="${r}" aria-pressed="${onRoads.has(r)}" aria-label="${US.includes(r)?'U.S.':'State'} route ${r}"><svg viewBox="0 0 44 44">${US.includes(r)?'<path d="M9 3q6 4 13 0 7 4 13 0l6 8q-4 6-1 13 2 11-18 18Q2 35 4 24 7 17 3 11z"/>':'<circle cx="22" cy="22" r="20"/>'}<text x="22" y="29">${r}</text></svg></button>`).join('');
const len=p=>{let s=0;for(let i=2;i<p.length;i+=2)s+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);return s/PPM};
let last='66';
function roadInfo(){for(const b of $('signs').children)b.setAttribute('aria-pressed',onRoads.has(b.dataset.r));
 $('roadout').innerHTML=onRoads.size&&HW?`<p class="big press">${Math.round(len(HW[last]))} miles</p><p style="margin-top:8px"><b>${US.includes(last)?'U.S.':'Route'} ${last}.</b> ${ROADS[last]}</p>${onRoads.size>1?'<button class="act" id="rc" style="margin-top:12px">Erase all</button>':''}`:'';
 const c=$('rc');if(c)c.onclick=()=>{onRoads.clear();roadInfo();paint()}}
$('signs').onclick=e=>{const b=e.target.closest('button');if(!b||!HW)return;const r=b.dataset.r;if(onRoads.delete(r))last=[...onRoads].pop();else{onRoads.add(r);last=r;fit(HW[r])}roadInfo();paint()};
/* ---------- drive ---------- */
function graph(R){const n=R.n.length/2,adj=Array.from({length:n},()=>[]);const E=R.e.map(([a,b,c,l,p],i)=>{adj[a].push(i);adj[b].push(i);const q=[R.n[2*a],R.n[2*a+1],...p,R.n[2*b],R.n[2*b+1]];return{a,b,w:l*c,q}});return{n,adj,E}}
function snap(x,y){let bd=1e18,o;G.E.forEach((e,i)=>{const q=e.q;let acc=0;for(let j=2;j<q.length;j+=2){const ax=q[j-2],ay=q[j-1],dx=q[j]-ax,dy=q[j+1]-ay,L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/L)),px=ax+t*dx,py=ay+t*dy,d=(px-x)**2+(py-y)**2;if(d<bd){bd=d;o={i,j,px,py,f:acc+t*Math.sqrt(L)}}acc+=Math.sqrt(L)}});
 const q=G.E[o.i].q;let tot=0;for(let j=2;j<q.length;j+=2)tot+=Math.hypot(q[j]-q[j-2],q[j+1]-q[j-1]);o.u=o.f/tot;return o}
const half=(s,toA)=>{const q=G.E[s.i].q;return toA?[s.px,s.py,...rev(q.slice(0,s.j))]:[s.px,s.py,...q.slice(s.j)]};
const rev=q=>{const r=[];for(let i=q.length-2;i>=0;i-=2)r.push(q[i],q[i+1]);return r};
function route(A,B){const s=snap(A.x,A.y),t=snap(B.x,B.y),es=G.E[s.i],et=G.E[t.i];
 if(s.i===t.i){const q=es.q,f=s.f<=t.f,[a,b]=f?[s,t]:[t,s],p=[a.px,a.py,...q.slice(a.j,b.j),b.px,b.py];return f?p:rev(p)}
 const D=new Float64Array(G.n).fill(Infinity),via=new Int32Array(G.n).fill(-1),hp=[];
 const push=(d,n)=>{let i=hp.push([d,n])-1;while(i){const p=(i-1)>>1;if(hp[p][0]<=d)break;hp[i]=hp[p];i=p}hp[i]=[d,n]};
 const pop=()=>{const r=hp[0],l=hp.pop();if(hp.length){let i=0;for(;;){let c=2*i+1;if(c>=hp.length)break;if(c+1<hp.length&&hp[c+1][0]<hp[c][0])c++;if(hp[c][0]>=l[0])break;hp[i]=hp[c];i=c}hp[i]=l}return r};
 const seed=(n,d)=>{if(d<D[n]){D[n]=d;push(d,n)}};seed(es.a,es.w*s.u);seed(es.b,es.w*(1-s.u));
 while(hp.length){const[d,n]=pop();if(d>D[n])continue;for(const i of G.adj[n]){const e=G.E[i],m=e.a===n?e.b:e.a;if(d+e.w<D[m]){D[m]=d+e.w;via[m]=i;push(D[m],m)}}}
 const da=D[et.a]+et.w*t.u,db=D[et.b]+et.w*(1-t.u);if(!isFinite(Math.min(da,db)))return null;
 let n=da<db?et.a:et.b,out=half(t,da<db);while(via[n]>=0){const e=G.E[via[n]];const to=e.b===n;out.push(...(to?rev(e.q):e.q));n=to?e.a:e.b}
 out.push(...rev(half(s,n===es.a)));return rev(out)}
function setEnd(w,p){drive[w]=p;$(w==='a'?'from':'to').value=p?p.n:'';solve()}
function solve(noFit){const o=$('driveout');drive.path=null;o.innerHTML='';
 if(drive.a&&drive.b&&G){drive.path=route(drive.a,drive.b);
  if(drive.path){const m=len(drive.path),c=Math.hypot(drive.a.x-drive.b.x,drive.a.y-drive.b.y)/PPM;o.innerHTML=`<p class="big press">${m.toFixed(1)} miles</p><p style="margin-top:8px">Following the printed roads, by the map's own scale. ${c.toFixed(1)} miles in a straight line.</p>`;if(!noFit)fit(drive.path)}
  else o.textContent='No printed road connects those two.'}
 else if(drive.a||drive.b)o.innerHTML=`<p>Now choose where to ${drive.a?'finish':'start'}.</p>`;
 paint()}
$('pl').innerHTML=P.map(p=>`<option value="${esc(p.n)}">`).join('');
for(const[id,w]of[['from','a'],['to','b']])$(id).onchange=e=>{const q=e.target.value.trim().toLowerCase();if(!q)return setEnd(w,null);const p=P.find(p=>p.n.toLowerCase()===q)||P.find(p=>p.n.toLowerCase().startsWith(q))||P.find(p=>p.n.toLowerCase().includes(q));if(p)setEnd(w,p);else{drive[w]=null;drive.path=null;$('driveout').textContent=`“${e.target.value}” is not one of the named places on this map. Try tapping the spot instead.`;paint()}};
$('swap').onclick=()=>{[drive.a,drive.b]=[drive.b,drive.a];$('from').value=drive.a?.n||'';$('to').value=drive.b?.n||'';solve(true)};
$('dclear').onclick=()=>{drive={a:null,b:null,path:null};$('from').value=$('to').value='';$('driveout').innerHTML='';paint()};
const TRIPS=[['Glencoe','Hammond'],['Lockport','Chicago (the Loop)'],['Palatine','White Sox Park'],['Wheaton','Oak Street Beach'],['Orland Park','Cubs Park'],['Bloomingdale','Whiting Beach']];let trip=0;
$('dtry').onclick=()=>{const[a,b]=TRIPS[trip++%TRIPS.length].map(n=>P.find(p=>p.n===n));drive.a=null;setEnd('b',b);setEnd('a',a)};
/* ---------- ruler ---------- */
function rule(){$('rmi').textContent=len(ruler.flat()).toFixed(1)+' miles';paint()}
$('undo').onclick=()=>{ruler.pop();rule()};$('rclear').onclick=()=>{ruler=[];rule()};
/* ---------- overlays ---------- */
function setLayer(n,on){layers[n]=on;const b=$(n[0]+'show');b.textContent=on?'Hide':'Show on map';if(n==='traffic'&&on&&!XW)fetch(file('expressways.json')).then(r=>r.json()).then(d=>{XW=d;paint()}).catch(()=>{});if(on&&n==='traffic'&&!tAt)getTraffic();if(on&&n==='weather'&&!wAt)getWeather();paint()}
$('tshow').onclick=()=>setLayer('traffic',!layers.traffic);$('wshow').onclick=()=>setLayer('weather',!layers.weather);
const clock=d=>d.toLocaleTimeString('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'2-digit'});
/* live data: two small functions on this site, netlify/functions/live.mjs */
const live=async n=>{const r=await fetch(LIVE+n,{signal:AbortSignal.timeout?.(15000)});const d=await r.json();if(!r.ok||d.error)throw{code:d.error||'unavailable'};return d};
const inv=(()=>{const[[a,b,c],[d,e,f]]=GEO,D=a*e-b*d;return(la,lo)=>[(e*(la-c)-b*(lo-f))/D,(a*(lo-f)-d*(la-c))/D]})();
/* traffic */
const KEY=[['stop','Stopped'],['queue','Backed up'],['slow','Slow'],['shut','Closed'],['way','Expressway'],['crash','Incident']],W_={stop:11,queue:7.5,slow:4.5};
const swatch=l=>`<svg width="38" height="14" viewBox="0 0 38 14" stroke="#932b27" fill="none">${W_[l]?`<path d="M1 7h36" stroke-width="${W_[l]}"/>`:l==='shut'?'<path d="M1 7h36" stroke-width="4" stroke-dasharray="6 4"/>':l==='way'?'<path d="M1 4.500h36M1 9.500h36" stroke-width="1.700"/>':'<path d="M14 2h10v10H14z" fill="#932b27" stroke="none"/>'}</svg>`;
$('tkey').innerHTML=KEY.map(([l,n])=>`<span>${swatch(l)}${n}</span>`).join('');
let jams=[],tAt=null,tBusy=false,tOff=false;
const kindOf=i=>i.k==='jam'?({3:'stop',2:'queue'}[i.m]||'slow'):i.k;
async function getTraffic(){if(tBusy||tOff)return;tBusy=true;const b=$('tgo'),o=$('tout');b.disabled=true;
 try{const d=await live('traffic');
  jams=d.incidents.map(i=>{const p=[];for(const[lo,la]of i.p){const[x,y]=inv(la,lo);if(!p.length||Math.hypot(x-p[p.length-2],y-p[p.length-1])>3)p.push(x,y)}if(p.length<4)p.push(p[0]+4,p[1]);return{i:{from:i.a,to:i.b,delayInSeconds:i.d,events:[i.e]},k:kindOf(i),p}}).filter(j=>j.p[0]>105&&j.p[0]<5448&&j.p[1]>85&&j.p[1]<5448);
  jams=[...jams.filter(j=>j.k==='shut'),...jams.filter(j=>j.k!=='shut').reverse()];tAt=new Date(d.at);$('tkey').hidden=b.hidden=false;tPane()}
 catch(e){if(e?.code==='not_configured'){tOff=true}else{b.hidden=false;const m='Live slowdowns did not load. Press Refresh to try again.';if(tAt)o.insertAdjacentHTML('afterbegin',`<p class="fine" style="margin-bottom:8px">${m}</p>`);else o.textContent=m}}
 tBusy=false;b.disabled=false;paint()}
function tPane(noShut){const j=jams.filter(x=>x.k!=='shut').reverse(),slow=j.filter(x=>x.k!=='crash').length,cr=j.length-slow,sh=jams.length-j.length,worst=j.slice(0,12),mins=s=>s>=60?Math.round(s/60)+' min':s?s+' sec':'';
 const nm=t=>String(t||'').replace(/\bWest\b/g,'W').replace(/\bEast\b/g,'E').replace(/\bNorth\b/g,'N').replace(/\bSouth\b/g,'S');
 $('tout').innerHTML=`<p class="big press">${slow} slowdown${slow===1?'':'s'}</p><p style="margin-top:8px">${cr?`${cr} incident${cr===1?'':'s'}. `:''}${noShut?'Closures could not be loaded. ':sh?`${sh===1?'One closure is':'The '+sh+' longest closures are'} dashed. `:''}As of ${esc(clock(tAt))}.</p>${worst.length?`<ul class="rows tr" style="margin-top:12px">${worst.map(x=>`<li><button data-j="${jams.indexOf(x)}">${swatch(x.k)}<span><b>${esc(nm(x.i.from))}</b><small>${x.i.to&&x.i.to!==x.i.from?'to '+esc(nm(x.i.to)):esc(x.i.events?.[0]||'')}${x.i.delayInSeconds?', '+mins(x.i.delayInSeconds)+' delay':''}</small></span></button></li>`).join('')}</ul>`:''}<p class="fine" style="margin-top:10px">Live traffic from TomTom. Some streets did not exist yet, so a few slowdowns sit where no road is printed.</p>`}
$('tout').onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;const p=jams[b.dataset.j].p,m=Math.floor(p.length/4)*2;if(narrow())shut(true);flyTo(p[m],p[m+1],Math.max(v.k,.9))};
$('tgo').onclick=getTraffic;
function drawTraffic(){const u=Math.max(.8,Math.min(1.7,v.k*2.6));if(XW){for(const n in XW)twin(XW[n],5.5*u)}
 for(const j of jams){if(j.k==='crash')continue;j.k==='shut'?ink(j.p,3.6*u,[6*u,6*u]):ink(j.p,W_[j.k]*u)}
 for(const j of jams)if(j.k==='crash'){const[a,b]=S(j.p[0],j.p[1]),h=6*u;cx.fillStyle=paper;cx.fillRect(a-h-2,b-h-2,2*h+4,2*h+4);px.globalCompositeOperation='destination-out';px.fillRect(a-h-2,b-h-2,2*h+4,2*h+4);px.globalCompositeOperation='source-over';px.fillStyle=red;px.fillRect(a-h,b-h,2*h,2*h)}
 if(XW&&v.k>.11)for(const n in XW)word(px,n.toUpperCase(),...midpt(XW[n],({Eisenhower:.3,'I-355':.72,'Bishop Ford':.78,'Chicago Skyway':.36})[n]||.5),'italic 700 '+(narrow()?12:14)+'px Jost,Futura,sans-serif',red)}
/* weather: airport reports (METAR), placed at the airfields on the map */
const FIELD={KMDW:['Midway',2680,3538],KORD:["O'Hare",1750,1640],KPWK:['Chicago Executive',1664,386],KLOT:['Lewis University',240,5190],KGYY:['Gary',5190,5120]};
const WX=[[/TS/,'Thunderstorms'],[/FZ(RA|DZ)/,'Freezing rain'],[/SN|SG|GS/,'Snow'],[/PL|IC/,'Sleet'],[/RA/,'Rain'],[/DZ/,'Drizzle'],[/FG/,'Fog'],[/BR/,'Mist'],[/HZ|FU/,'Haze']],PT=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
const sunUp=t=>{const r=Math.PI/180,d=t/864e5-10957.5,g=(357.529+.98560028*d)*r,L=(280.459+.98564736*d+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=23.439*r,dec=Math.asin(Math.sin(e)*Math.sin(L)),ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),h=((18.697374558+24.06570982441908*d)*15-87.7)*r-ra,la=41.85*r;return Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(h)>-.0145};
function metar(raw){const m=raw.match(/\b(K[A-Z]{3}) (\d\d)(\d\d)(\d\d)Z/);if(!m||!FIELD[m[1]])return null;const body=raw.slice(m.index+m[0].length).split(' RMK')[0],n=new Date(),t=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),+m[2],+m[3],+m[4]));if(t-n>864e5)t.setUTCMonth(t.getUTCMonth()-1,+m[2]);
 const w=body.match(/(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT/),T=raw.match(/\bT([01])(\d{3})[01]\d{3}/),q=body.match(/ (M?)(\d\d)\/(M?\d\d)?/);if(!T&&!q)return null;const c=T?(T[1]==='1'?-1:1)*T[2]/10:(q[1]?-1:1)*q[2];
 const cover=Math.max(0,...[...body.matchAll(/\b(FEW|SCT|BKN|OVC|VV)\d{3}/g)].map(x=>({FEW:.2,SCT:.45,BKN:.8,OVC:1,VV:1})[x[1]])),tok=body.split(/\s+/).find(x=>/^[-+]?(VC)?(MI|BC|PR|SH|TS|BL|DR|FZ)*(DZ|RA|SN|SG|PL|GS|GR|UP|BR|FG|FU|HZ|IC)*$/.test(x)&&/[A-Z]{2}/.test(x)),wx=tok&&WX.find(x=>x[0].test(tok))?.[1],mph=k=>Math.round(k*1.151);
 const[name,x,y]=FIELD[m[1]],kt=w?+w[2]:0,sky=wx||(cover>=1?'Cloudy':cover>=.8?'Mostly cloudy':cover>=.45?'Partly cloudy':cover>0?'Mostly clear':'Clear');
 return{id:m[1],name,x,y,at:t,f:Math.round(c*9/5+32),sky,cover,day:sunUp(Date.now()),wind:kt<1?'calm':(w[1]==='VRB'?'variable':PT[Math.round(w[1]/22.5)%16])+' '+mph(kt)+' mph',gust:w&&w[3]?mph(w[3])+' mph':'',wet:/Rain|Drizzle|Thunder/.test(sky),snow:/Snow|Sleet/.test(sky)}}
let obs=[],wAt=null,wBusy=false;
async function getWeather(){if(wBusy)return;wBusy=true;const b=$('wgo'),o=$('wout');b.disabled=true;if(!obs.length)o.textContent='Getting the latest airport reports…';
 try{const d=await live('weather'),order=Object.keys(FIELD),got=d.reports.map(metar).filter(Boolean).sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));if(!got.length)throw{};obs=got;wAt=new Date(d.at);wPane()}
 catch(e){const m='The airport reports did not load. Press Refresh to try again.';if(obs.length)o.insertAdjacentHTML('afterbegin',`<p class="fine" style="margin-bottom:8px">${m}</p>`);else o.textContent=m}
 wBusy=false;b.disabled=false;paint()}
$('wgo').onclick=getWeather;
function wPane(){const a=obs[0],old=Date.now()-a.at>9e6;$('wout').innerHTML=`<div class="press" style="display:flex;align-items:center;gap:14px"><p class="big">${a.f}°F</p>${cutSvg(CUT(a),64)}</div><p style="margin-top:8px"><b>${a.sky}</b> at ${a.name}. Wind ${a.wind}${a.gust?', gusts '+a.gust:''}.</p><p style="margin-top:4px">${old?'<b>Older report.</b> ':''}Observed at ${clock(a.at)}${old?' on '+a.at.toLocaleDateString('en-US',{timeZone:'America/Chicago',month:'long',day:'numeric'}):''}.</p><ul class="rows wx" style="margin-top:12px">${obs.slice(1).map(x=>`<li><span class="deg">${x.f}°</span><b>${x.name}</b><small>${x.sky}, wind ${x.wind}</small></li>`).join('')}</ul><p class="fine" style="margin-top:10px">Official airport reports from the National Weather Service. Sky between airports is estimated.</p>`}
setInterval(()=>{if(document.hidden)return;if(layers.traffic&&tAt&&Date.now()-tAt>3e5)getTraffic();if(layers.weather&&wAt&&Date.now()-wAt>9e5)getWeather()},3e4);
function blend(x,y){let s=0,c=0,a=0,b=0,r=0,n=0;for(const o of obs){const w=1/((o.x-x)**2+(o.y-y)**2+4e4);s+=w;c+=w*o.cover;if(o.dir!==null){a+=w*o.kt*Math.sin(o.dir*Math.PI/180);b+=w*o.kt*Math.cos(o.dir*Math.PI/180)}r+=w*o.wet;n+=w*o.snow}return{c:c/s,a:a/s,b:b/s,r:r/s,n:n/s}}
/* cloud as ruled hatching, rain as slants, snow as crosses: a second blue plate under the red one */
function sky(){if(!obs.length)return;cx.save();cx.beginPath();const[l,t]=S(112,90),[R,b]=S(5442,5442);cx.rect(l,t,R-l,b-t);const[kx,ky]=S(4155,90),[kr,kb]=S(5442,1440);cx.rect(kx,ky,kr-kx,kb-ky);cx.clip('evenodd');cx.globalCompositeOperation='multiply';cx.strokeStyle=blue;cx.lineCap='butt';
 const g=22,X0=Math.floor(v.x*v.k/g)*g-v.x*v.k,Y0=Math.floor(v.y*v.k/g)*g-v.y*v.k,bx=Math.floor(v.x*v.k/g),by=Math.floor(v.y*v.k/g);
 cx.beginPath();const wet=new Path2D();
 for(let j=0;Y0+j*g<vh+g;j++)for(let i=0;X0+i*g<vw+g;i++){const x=X0+i*g,y=Y0+j*g,o=blend(v.x+x/v.k,v.y+y/v.k),L=g*Math.min(1,o.c*1.02);if(L>3){for(const d of[0,g/3,2*g/3]){cx.moveTo(x,y+d);cx.lineTo(x+L,y+d)}}
  if((i+bx+j+by)%2===0){if(o.r>.45){wet.moveTo(x+9,y+3);wet.lineTo(x+3,y+17)}else if(o.n>.45)for(let k=0;k<3;k++){const A=k*Math.PI/3;wet.moveTo(x+10-Math.cos(A)*5,y+10-Math.sin(A)*5);wet.lineTo(x+10+Math.cos(A)*5,y+10+Math.sin(A)*5)}}}
 cx.globalAlpha=.3;cx.lineWidth=1.3;cx.stroke();cx.globalAlpha=.9;cx.lineWidth=2;cx.stroke(wet);
 cx.restore()}
/* the sky right now, drawn like a printed cut and set under the map key. Each part: [path, fill, line width, dx, dy, scale] */
const CLOUD='M24 70a16 16 0 0 1 2-32a22 22 0 0 1 42-6a19 19 0 0 1 10 38z',FLAKE='M-6 0h12M-3-5.200l6 10.400M3-5.200l-6 10.400',
 rays=(r,R,n)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n,L=i%2?R*.8:R,w=Math.PI/n*.62,p=(q,t)=>(Math.cos(t)*q).toFixed(1)+' '+(Math.sin(t)*q).toFixed(1);return`M${p(r,a-w)}L${p(L,a)}L${p(r,a+w)}z`}).join(''),
 DISC='M-17 0a17 17 0 1 0 34 0a17 17 0 1 0-34 0z',MOON='M10-34a35 35 0 1 0 22 50a29 29 0 0 1-22-50z',TWINK='M0-9l2.100 6.100h6.500l-5.200 3.900l1.900 6.300l-5.300-3.800l-5.300 3.800l1.900-6.300l-5.200-3.900h6.500z',
 sun=(x,y,s)=>[[rays(21,46,16),'ink',0,x,y,s],[DISC,'paper',4,x,y,s]],moon=(x,y,s)=>[[MOON,'ink',0,x,y,s],[TWINK,'ink',0,x+24*s,y-16*s,s]],
 cloud=(x,y,s)=>[[CLOUD,'paper',4.5,x,y,s],['M17 57h52M19 63h66M44 51h20','',2,x,y,s]];
const CUTS={sun:sun(50,50,1),moon:moon(48,50,1.15),'sun-cloud':[...sun(36,36,.72),...cloud(14,24,.84)],'moon-cloud':[...moon(38,34,.78),...cloud(14,24,.84)],cloud:cloud(0,8,1),
 rain:[...cloud(0,-9,1),['M28 68l-7 18M46 68l-7 18M64 68l-7 18M82 68l-7 18','',4.5,0,0,1]],
 snow:[...cloud(0,-9,1),...[[24,74],[50,74],[76,74],[37,90],[63,90]].map(([x,y])=>[FLAKE,'',2.6,x,y,1])],
 ice:[...cloud(0,-9,1),['M40 68l-7 18M66 68l-7 18','',4.5,0,0,1],...[[20,78],[50,80],[78,78]].map(([x,y])=>[FLAKE,'',2.6,x,y,1])],
 storm:[...cloud(0,-9,1),['M56 50L36 77h12L41 98L68 67H54L64 50z','ink',2.5,0,0,1]],
 fog:[...cloud(0,-11,1),['M14 70h72M24 80h60M12 90h58','',4.5,0,0,1]],
 wind:[['M8 38h52a12 12 0 1 0-12-12M8 52h74a13 13 0 1 1-13 13M8 66h38a11 11 0 1 1-11 11','',5.5,0,0,1]]};
const CUT=o=>{const c=o.code,p=o.sky,is=(...l)=>l.includes(c);
 if(is(15,16,17,41,42)||/thunder/i.test(p))return'storm';if(is(24,25,26,29)||/ice|sleet|freezing|mix/i.test(p))return'ice';if((c>=19&&c<=23)||is(43,44)||/snow|flurr/i.test(p))return'snow';if(is(12,13,14,18,39,40)||/rain|shower|drizzle/i.test(p))return'rain';if(is(11)||/fog|mist|haze/i.test(p))return'fog';if(is(32)||/wind/i.test(p))return'wind';
 if(is(7,8)||/^(cloudy|overcast)/i.test(p)||(!c&&o.cover>.85))return'cloud';const clear=is(1,2,30,31,33,34)||(!c&&o.cover<.25);return(o.day?'sun':'moon')+(clear?'':'-cloud')};
const cutSvg=(n,z)=>`<svg width="${z}" height="${z}" viewBox="0 0 100 100" fill="none" stroke="#1d2657" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CUTS[n].map(([d,f,w,x,y,s])=>`<path transform="translate(${x} ${y}) scale(${s})" d="${d}" fill="${f==='ink'?'#1d2657':f?'#ece0ce':'none'}" stroke-width="${w/s}"${w?'':' stroke="none"'}/>`).join('')}</svg>`;
function emblem(){if(!obs.length)return;const o=obs[0],u=v.k,Z=330*u,words=o.sky.toUpperCase().split(/\s+/),rows=[''];for(const t of words){const q=rows[rows.length-1];if(q&&(q+' '+t).length>12)rows.push(t);else rows[rows.length-1]=q?q+' '+t:t}
 px.font=`700 ${92*u}px Jost,Futura,sans-serif`;px.textAlign='left';px.textBaseline='middle';px.fillStyle=navy;const tw=Math.max(...rows.map(t=>px.measureText(t).width)),[mx,my]=S(4815,1250),x0=mx-(Z+50*u+tw)/2;
 rows.forEach((t,i)=>px.fillText(t,x0+Z+50*u,my+(i-(rows.length-1)/2)*104*u));
 for(const[d,f,w,x,y,s]of CUTS[CUT(o)]){px.save();px.translate(x0,my-Z/2);px.scale(Z/100,Z/100);px.translate(x,y);px.scale(s,s);const p=new Path2D(d);if(f){px.fillStyle=f==='ink'?navy:paper;px.fill(p)}if(w){px.strokeStyle=navy;px.lineWidth=w/s;px.stroke(p)}px.restore()}}
function stations(){const r=narrow()?19:24;for(const o of obs){const[a,b]=S(o.x,o.y);if(a<-60||b<-60||a>vw+60||b>vh+60)continue;
 cx.fillStyle=paperPat||paper;cx.strokeStyle=navy;cx.beginPath();cx.arc(a,b,r+4,0,7);cx.fill();cx.lineWidth=2.2;cx.stroke();cx.beginPath();cx.arc(a,b,r,0,7);cx.lineWidth=1;cx.stroke();
 cx.fillStyle=navy;cx.font=`700 ${r*.86}px "Libre Bodoni",Bodoni,Georgia,serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(o.f+'°',a+2,b+1);
 word(cx,o.name.toUpperCase(),a,b+r+15,'italic 700 13px Jost,Futura,sans-serif',navy)}}
/* ---------- clear everything drawn or searched ---------- */
$('clear').onclick=()=>{setLayer('traffic',false);setLayer('weather',false);onRoads.clear();roadInfo();$('dclear').onclick();ruler=[];rule();$('q').value='';kind='';for(const c of $('kinds').children)c.setAttribute('aria-pressed',!c.dataset.k);list();open(null);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}};
/* ---------- input ---------- */
const pts=new Map();let moveSum=0,vel=[0,0],lt=0,pinch=null,lastTap=0;
const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.onpointerdown=e=>{cancelAnimationFrame(anim);cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,xy(e));if(pts.size===1){moveSum=0;vel=[0,0]}else moveSum=99;lt=e.timeStamp;$('tip').hidden=true;pinch=null};
cv.onpointermove=e=>{const[x,y]=xy(e),o=pts.get(e.pointerId);
 if(!o){if(e.pointerType==='mouse'){const h=at(x,y);if(h!==hover){hover=h;cv.classList.toggle('hit',!!h&&tab!=='ruler');paint()}$('tip').hidden=!h||tab==='ruler'||h===sel;if(h){$('tip').textContent=h.n;$('tip').style.left=x+'px';$('tip').style.top=y+'px'}}return}
 if(pts.size===1){const dx=x-o[0],dy=y-o[1];moveSum+=Math.hypot(dx,dy);pts.set(e.pointerId,[x,y]);if(moveSum>5){cv.classList.add('drag');v.x-=dx/v.k;v.y-=dy/v.k;const d=Math.max(1,e.timeStamp-lt);vel=[vel[0]*.6+dx/d*.4,vel[1]*.6+dy/d*.4];moved()}lt=e.timeStamp;return}
 pts.set(e.pointerId,[x,y]);const[a,b]=[...pts.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){v.x-=(m[0]-pinch.m[0])/v.k;v.y-=(m[1]-pinch.m[1])/v.k;zoomAt(d/pinch.d,m[0],m[1])}pinch={m,d}};
const up=e=>{if(!pts.delete(e.pointerId))return;pinch=null;cv.classList.remove('drag');if(pts.size||e.type==='pointercancel')return;
 if(moveSum<=(e.pointerType==='mouse'?5:10))return tap(...xy(e),e.pointerType!=='mouse',e.timeStamp);
 if(!still&&moveSum<99999&&e.timeStamp-lt<60&&Math.hypot(...vel)>.25){let t=performance.now();const f=n=>{const d=n-t;t=n;v.x-=vel[0]*d/v.k;v.y-=vel[1]*d/v.k;const q=Math.exp(-d/220);vel=[vel[0]*q,vel[1]*q];moved();if(Math.hypot(...vel)>.03)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)}};
cv.onpointerup=cv.onpointercancel=up;cv.onpointerleave=()=>{if(hover){hover=null;$('tip').hidden=true;paint()}};
function tap(x,y,touch,t){const mx=Math.round(v.x+x/v.k),my=Math.round(v.y+y/v.k),inside=mx>105&&my>85&&mx<5450&&my<5450;
 if(t-lastTap<320&&tab!=='ruler'){lastTap=0;open(null);return zoomAt(2,x,y)}lastTap=t;
 if(tab==='ruler'){if(inside){ruler.push([mx,my]);rule()}return}
 const p=at(x,y,touch);
 if(tab==='drive'){const q=p||(inside?{n:'Spot on the map',x:mx,y:my}:null);if(!q)return;if(!drive.a)setEnd('a',q);else if(!drive.b)setEnd('b',q);else{drive.b=null;$('to').value='';setEnd('a',q)}return}
 open(p||null)}
cv.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(anim);const d=e.deltaY*(e.deltaMode===1?16:1);zoomAt(Math.exp(-Math.max(-120,Math.min(120,d))*(e.ctrlKey?.009:.0022)),...xy(e))},{passive:false});
cv.onkeydown=e=>{const s=90/v.k,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(m){v.x+=m[0];v.y+=m[1];moved()}else if(e.key==='+'||e.key==='=')mid(1.5);else if(e.key==='-')mid(1/1.5);else if(e.key==='0')whole();else return;e.preventDefault()};
/* footer: downloads and Sources & Method */
const menu=o=>{$('dlm').hidden=!o;$('dlb').setAttribute('aria-expanded',o)},method=o=>{$('sm').hidden=!o;o?$('smx').focus():$('smb').focus()};
$('dlb').onclick=()=>menu($('dlm').hidden);$('smb').onclick=()=>{menu(false);method(true)};$('smx').onclick=()=>method(false);
addEventListener('pointerdown',e=>{if(!e.target.closest('#dlm,#dlb'))menu(false)});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!$('sm').hidden)method(false);else if(!$('dlm').hidden)menu(false);else open(null)});
const mid=f=>{const r=free();cancelAnimationFrame(anim);zoomAt(f,(r.l+r.r)/2,(r.t+r.b)/2)};
$('zin').onclick=()=>mid(1.6);$('zout').onclick=()=>mid(1/1.6);$('zfit').onclick=()=>{open(null);whole()};
$('fold').onclick=()=>shut(!$('panel').classList.contains('shut'));
document.querySelector('nav').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.t)};
/* ---------- start ---------- */
list();show('roads');
const ro=new ResizeObserver(size);ro.observe(cv);
document.fonts?.ready.then(()=>{if(!sel)whole(true)});for(const f of['italic 500 14px Jost','italic 700 14px Jost','700 14px Jost'])document.fonts?.load(f).then(paint,()=>{});document.fonts?.load('700 20px "Libre Bodoni"').then(paint,()=>{});
const hash=()=>{const p=P.find(p=>slug(p.n)===location.hash.slice(1));if(p){show('find');open(p,true)}};
addEventListener('hashchange',hash);setTimeout(hash,250);
fetch(file('highways.json')).then(r=>r.json()).then(d=>{HW=d;roadInfo();paint()}).catch(()=>{$('roadout').textContent='The route tracings did not load. Reload the page to try again.'});
fetch(file('roads.json')).then(r=>r.json()).then(d=>{G=graph(d);solve()}).catch(()=>{$('driveout').textContent='The road network did not load. Reload the page to try again.'});
window.Guide={file,P,W,H,PPM,ROADS,US,len,red,navy,paper,get HW(){return HW},get on(){return[...onRoads]}};
}
