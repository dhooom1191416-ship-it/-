(()=>{
'use strict';
if(/^#roshnjudge109=/.test(location.hash))return; // referee page never initializes attack audio
const E=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';let running=null;
const put=(id,value)=>E(id).textContent=String(value??'');
const clamp=(x)=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
const svg=(tag,attrs)=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n};
const short=s=>Array.from(String(s||'')).slice(0,18).join('');
function actor(name,color,goalie=false){const g=svg('g',{});const skin=['#c58c65','#e4b18b','#8e563d','#b97950'][E('r110Actors').childElementCount%4];const body=svg('g',{class:'r56-body'});const add=(tag,attrs)=>body.append(svg(tag,attrs));g.append(svg('ellipse',{cy:13,rx:14,ry:5,fill:'#071a10',opacity:'.38'}),body);add('path',{d:'M-5 6L-7 15L-8 20M5 6L7 15L8 20',stroke:skin,'stroke-width':5,fill:'none','stroke-linecap':'round'});add('path',{d:'M-7 13L-8 19M7 13L8 19',stroke:color,'stroke-width':5,fill:'none','stroke-linecap':'round'});add('path',{d:'M-8 20h-4M8 20h4',stroke:'#20282b','stroke-width':4,'stroke-linecap':'round'});add('path',{d:'M-8 3L-8 10L-1 11L0 6L1 11L8 10L8 3Z',fill:'#18232a',stroke:'#0b1718','stroke-width':'.7'});add('path',{d:'M-9 -8L-14 0L-13 5M9 -8L14 0L13 5',stroke:skin,'stroke-width':4,fill:'none','stroke-linecap':'round'});add('path',{d:'M-5 -11L-11 -9L-15 -3L-10 0L-8 -3L-7 5Q0 8 7 5L8 -3L10 0L15 -3L11 -9L5 -11Z',fill:color,stroke:'#142421','stroke-width':'.8','stroke-linejoin':'round'});add('path',{d:'M-5 -9L-3 -6H3L5 -9M-5 4H5',stroke:'#fff','stroke-opacity':'.55','stroke-width':'.9',fill:'none'});add('path',{d:'M-6 -5L-5 3M6 -5L5 3',stroke:'#fff','stroke-opacity':'.18','stroke-width':2});add('ellipse',{cy:-14,rx:5.5,ry:6.5,fill:skin,stroke:'#48362d','stroke-width':'.6'});add('path',{d:'M-5 -14Q-7 -22 0 -21Q7 -22 5 -14L3 -17Q0 -19 -4 -16Z',fill:'#302820'});add('path',{d:'M-2.8 -13h1M1.8 -13h1M-1.5 -10h3',stroke:'#53382c','stroke-width':'.65','stroke-linecap':'round'});if(goalie)add('path',{d:'M-13 5h-2M13 5h2',stroke:'#eee','stroke-width':4,'stroke-linecap':'round'});const tag=svg('rect',{x:-62,y:25,width:124,height:21,rx:5,fill:'#101f19','fill-opacity':'.86',stroke:color,'stroke-opacity':'.5','stroke-width':'.8'}),label=svg('text',{x:0,y:40,'text-anchor':'middle','font-size':13,'font-weight':700,fill:'#f3eee2',direction:'rtl'});label.textContent=short(name);if(name)g.append(tag,label);E('r110Actors').append(g);return g;}
// V111: independent scene choreography, 15 seconds from start to commit.
const R111_DURATION=15000,R111_SHOT=9600,R111_REVEAL=11200;
// V112: replaceable sound cue with its own timing, only for successful direct attacks.
const R112_AUDIO={id:'long-01',duration:27500,shot:10500,goal:11400,src:'roshn_attack_01_new.mp3'};
const R120_COUNTER={id:'counter-02',duration:27000,shot:7200,goal:7950,src:'roshn_attack_02.mp3'};
// V121: decode each independent commentary once and unlock audio on the HOST only.
const R112_VISUAL_LEAD=380;let r121Context=null;const r121Buffers=new Map();
function r121AudioContext(){if(!r121Context){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('AudioContext unavailable');r121Context=new AC();}return r121Context;}
function r121Decode(cue){if(r121Buffers.has(cue.id))return r121Buffers.get(cue.id);const ctx=r121AudioContext();const promise=Promise.resolve().then(async()=>{let bytes;if(cue.src.startsWith('data:')){const raw=atob(cue.src.split(',')[1].trim());const data=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);bytes=data.buffer;}else{const response=await fetch(new URL(cue.src,document.baseURI));if(!response.ok)throw Error('Audio HTTP '+response.status);bytes=await response.arrayBuffer();}return new Promise((resolve,reject)=>{const p=ctx.decodeAudioData(bytes,resolve,reject);if(p?.catch)p.catch(reject);});});r121Buffers.set(cue.id,promise);promise.catch(()=>{if(r121Buffers.get(cue.id)===promise)r121Buffers.delete(cue.id);});return promise;}
function r121Unlock(){const ctx=r121AudioContext();const ready=ctx.state==='running'?Promise.resolve():ctx.resume();for(const entry of R123_SCENES)if(entry.cue)r121Decode(entry.cue).catch(()=>{});return ready;}

const R111_TYPES=[
 {id:'tiki',title:'تيكي تاكا',a0:[[230,330],[360,130],[500,340],[640,215]],a1:[[470,310],[590,140],[700,325],[796,250]],passes:[[0,0],[1900,1],[3700,0],[5500,2],[7400,1],[9600,3]],labels:[[0,'بناء الهجمة'],[1900,'تمريرات قصيرة'],[5500,'تبادل سريع للكرة'],[8200,'تمريرة بينية']]},
 {id:'solo',title:'انفراد',a0:[[270,315],[360,130],[460,350],[520,250]],a1:[[470,310],[580,110],[660,355],[817,250]],passes:[[0,0],[2800,1],[5400,3],[9600,3]],labels:[[0,'بناء الهجمة'],[2800,'تمريرة في العمق'],[5400,'انطلاق نحو المرمى'],[8200,'مواجهة الحارس']]},
 {id:'long',title:'تسديدة بعيدة',a0:[[250,275],[385,105],[445,370],[520,205]],a1:[[425,285],[520,120],[560,365],[646,209]],passes:[[0,0],[2600,1],[5300,2],[7600,3],[9600,3]],labels:[[0,'بناء الهجمة'],[2600,'نقل اللعب'],[5300,'مساحة أمام منطقة الجزاء'],[8200,'استعداد للتسديد']]},
 {id:'cross',title:'عرضية ورأسية',a0:[[265,285],[410,100],[520,375],[600,240]],a1:[[460,290],[805,72],[690,365],[820,248]],passes:[[0,0],[2600,2],[5300,1],[7600,1],[9600,3]],labels:[[0,'بناء الهجمة'],[2600,'تحويل اللعب للجناح'],[5300,'انطلاق على الطرف'],[7600,'عرضية إلى منطقة الجزاء']]},
 {id:'post',title:'القائم ثم الهدف',a0:[[250,310],[375,145],[500,355],[620,240]],a1:[[455,320],[610,140],[710,340],[800,265]],passes:[[0,0],[2500,1],[5100,2],[7500,3],[9600,3]],labels:[[0,'بناء الهجمة'],[2500,'تمريرات متبادلة'],[5100,'تقدم داخل المنطقة'],[8200,'فرصة أمام المرمى']]},
 {id:'counter',title:'هجمة مرتدة',a0:[[120,250],[260,120],[340,365],[440,245]],a1:[[455,280],[620,105],[680,360],[820,250]],passes:[[0,0],[2000,1],[4400,2],[7000,3],[9600,3]],labels:[[0,'افتكاك الكرة'],[2000,'تحول سريع'],[4400,'هجمة مرتدة'],[7000,'انفراد أمام المرمى']]}
];
function r111Decisive(payload,idx){
 if(payload.outcome!=='correct'||!current||!Array.isArray(payload.scores))return false;
 const scores=payload.scores.map(Number),diff=scores[idx]-scores[1-idx];
 if(!Number.isFinite(diff)||Math.abs(diff)>600)return false;
 let remaining=0;
 for(let gi=0;gi<active.length;gi++)for(let qi=0;qi<6;qi++){
  const key=gi+'-'+qi;
  if((gi===current.gi&&qi===current.qi)||used[key]||!assignedQuestions[key])continue;
  remaining+=[200,400,600,200,400,600][qi];
 }
 return diff+600>remaining && diff<=remaining+600;
}
// V123: each registered scene binds one unique choreography to one matching commentary.
// Register only approved, ready-to-play scenes. The shuffle bag persists across matches/reloads.
const R124_GAP={id:'gap-03',duration:43500,shot:13700,goal:14200,src:'roshn_attack_03.mp3'};
const R125_COMEBACK={id:'comeback-04',duration:30600,shot:8250,goal:8700,src:'roshn_attack_04.mp3'};
const R127_TIE={id:'tie-05',duration:29750,shot:12150,goal:12600,src:'roshn_attack_05.mp3'};
const R128_LEAD={id:'lead-06',duration:21500,shot:4250,goal:4900,src:'roshn_attack_06.mp3'};
const R129_WIN={id:'winner-07',duration:49150,shot:17600,goal:18350,src:'roshn_attack_07.mp3'};
const R131_LEAD={id:'lead-08',duration:40100,shot:14822,goal:15300,src:'roshn_attack_08.mp3'};
const R132_LEAD={id:'lead-09',duration:36833,shot:8200,goal:8750,src:'roshn_attack_09.mp3'};
const R133_GAP={id:'gap-10',duration:38433,shot:7800,goal:8250,src:'roshn_attack_10.mp3'};
const R134_TIKI={id:'tiki-11',duration:35600,shot:12300,goal:13000,src:'roshn_attack_11.mp3'};
const R135_LEAD={id:'lead-12',duration:44660,shot:13750,goal:14250,src:'roshn_attack_12.mp3'};
const R136_EQUAL={id:'equal-13',duration:20330,shot:8550,goal:9350,src:'roshn_attack_13.mp3'};
const R137_EQUAL={id:'equal-14',duration:17400,shot:8150,goal:8750,src:'roshn_attack_14.mp3'};
const R138_EQUAL={id:'equal-15',duration:43400,shot:12650,goal:13000,src:'roshn_attack_15.mp3'};
const R139_EQUAL={id:'equal-16',duration:43560,shot:1500,goal:1875,src:'roshn_attack_16.mp3'};
const R145_RETURN={id:'comeback-22',duration:48000,shot:9700,goal:10200,src:'roshn_attack_22.mp3'};
const R144_RETURN={id:'comeback-21',duration:30167,shot:8700,goal:9100,src:'roshn_attack_21.mp3'};
const R143_FREE={id:'comeback-20',duration:46117,shot:5250,goal:6000,src:'roshn_attack_20.mp3'};
const R142_COMEBACK={id:'comeback-19',duration:29033,shot:5660,goal:6500,src:'roshn_attack_19.mp3'};
const R141_COMEBACK={id:'comeback-18',duration:46700,shot:3250,goal:3750,src:'roshn_attack_18.mp3'};
const R140_EQUAL={id:'equal-17',duration:35900,shot:7200,goal:8250,src:'roshn_attack_17.mp3'};
const R146_HEADER={id:'lead-23',duration:42650,shot:2550,goal:3000,src:'roshn_attack_23.mp3'};
const R147_BIKE={id:'lead-24',duration:48230,shot:19400,goal:20000,src:'roshn_attack_24.mp3'};
const R148_RON={id:'lead-25',duration:43700,shot:10900,goal:11600,src:'roshn_attack_25.mp3'};
const R149_COUNTER={id:"lead-26",duration:41733,shot:14300,goal:15000,src:"roshn_attack_26.mp3"};
const R150_HEADER={id:"lead-27",duration:43800,shot:28800,goal:29300,src:"roshn_attack_27.mp3"};
const R151_LONG={id:"direct-28",duration:44300,shot:4750,goal:5500,src:"roshn_attack_28.mp3"};
const R152_TIKI={id:"direct-29",duration:25233,shot:17400,goal:18000,src:"roshn_attack_29.mp3"};
const R153_JUDE={id:"direct-30",duration:46133,shot:12700,goal:13400,src:"roshn_attack_30.mp3"};
const R154_FREE={id:"direct-31",duration:44500,shot:5650,goal:6450,src:"roshn_attack_31.mp3"};
const R155_COUNTER={id:"direct-32",duration:55733,shot:18350,goal:18750,src:"roshn_attack_32.mp3"};
const R156_COUNTER={id:"lead-33",duration:19300,shot:9700,goal:10100,src:"roshn_attack_33.mp3"};
const R157_ERROR={id:"lead-34",duration:30000,shot:13400,goal:14500,src:"roshn_attack_34.mp3"};
const R158_VARDY={id:"lead-35",duration:29000,shot:20500,goal:22000,src:"roshn_attack_35.mp3"};
const R159_MALCOM={id:"lead-36",duration:40000,shot:10800,goal:11500,src:"roshn_attack_36.mp3"};
const R160_MBAPPE={id:"lead-37",duration:45200,shot:19500,goal:20200,src:"roshn_attack_37.mp3"};
const R161_MOURA={id:"winner-38",duration:45500,shot:25300,goal:25800,src:"roshn_attack_38.mp3"};
const R162_CHADLI={id:"winner-39",duration:46600,shot:21500,goal:22000,src:"roshn_attack_39.mp3"};
const R163_ROBERTO={id:"winner-40",duration:46733,shot:19800,goal:20400,src:"roshn_attack_40.mp3"};
const R164_AGUERO={id:"winner-41",duration:46767,shot:19800,goal:20200,src:"roshn_attack_41.mp3"};
const R165_INIESTA={id:"winner-42",duration:42867,shot:8250,goal:8650,src:"roshn_attack_42.mp3"};
const R166_DOUE={id:"direct-43",duration:44167,shot:11000,goal:12500,src:"roshn_attack_43.mp3"};
const R167_HAZARD={id:"direct-44",duration:41512,shot:18600,goal:19000,src:"roshn_attack_44.mp3"};
const R168_WILSHERE={id:"direct-45",duration:19000,shot:11500,goal:12000,src:"roshn_attack_45.mp3"};
const R169_RONALDO={id:"direct-46",duration:30000,shot:7450,goal:8750,src:"roshn_attack_46.mp3"};
const R170_BALE={id:"direct-47",duration:45467,shot:27550,goal:28250,src:"roshn_attack_47.mp3"};
const R171_SUAREZ={id:"direct-48",duration:26000,shot:12500,goal:13100,src:"roshn_attack_48.mp3"};
const R172_ROONEY={id:"direct-49",duration:52958,shot:4650,goal:7250,src:"roshn_attack_49.mp3"};
const R173_GIROUD={id:"direct-50",duration:59500,shot:24200,goal:24800,src:"roshn_attack_50.mp3"};
const R174_VALVERDE={id:"direct-51",duration:58100,shot:1575,goal:2225,src:"roshn_attack_51.mp3"};
const R175_AYALA={id:"direct-52",duration:59650,shot:5900,goal:7400,src:"roshn_attack_52.mp3"};
const R176_BENZEMA={id:"direct-53",duration:58667,shot:4850,goal:6500,src:"roshn_attack_53.mp3"};
const R177_SCHOLES={id:"direct-54",duration:43500,shot:10250,goal:11200,src:"roshn_attack_54.mp3"};
const R178_ROBBEN={id:"direct-55",duration:57100,shot:14000,goal:14400,src:"roshn_attack_55.mp3"};
const R179_SUAREZ={id:"direct-56",duration:32833,shot:4650,goal:5950,src:"roshn_attack_56.mp3"};
const R180_RICHARLISON={id:"direct-57",duration:58867,shot:10500,goal:10850,src:"roshn_attack_57.mp3"};
const R181_BARSHOT={id:"direct-58",duration:50000,shot:7900,goal:8400,src:"roshn_attack_58.mp3"};
const R182_RONHEADER={id:"direct-59",duration:43167,shot:6650,goal:7100,src:"roshn_attack_59.mp3"};
const R183_OSIMHEN={id:"direct-60",duration:50400,shot:17250,goal:17600,src:"roshn_attack_60.mp3"};
const R184_KANE={id:"counter-61",duration:44333,shot:18000,goal:18450,src:"roshn_attack_61.mp3"};
const R185_DIAZ={id:"counter-62",duration:38700,shot:13000,goal:13500,src:"roshn_attack_62.mp3"};
const R186_DEMBELE={id:"counter-63",duration:42367,shot:16400,goal:17000,src:"roshn_attack_63.mp3"};
const R187_STERLING={id:"counter-64",duration:51875,shot:20500,goal:20800,src:"roshn_attack_64.mp3"};
// 67. All times are relative to the untrimmed commentary.
const R225_TORRES={id:"counter-67",duration:44550,shot:9730,goal:10560,src:"roshn_attack_67.mp3"};
function r225Time(ms){
 if(ms<25900)return ms;
 if(ms<37400)return (ms-25900)*.995;
 return 7230+(ms-37400)*.566;
}
const r225Run=[[0,414,264],[1800,432,260],[3750,465,250],[4550,478,245],[5580,551,239],[6320,609,236],[7250,680,237],[7950,731,240],[8370,760,254],[8620,777,277],[8950,791,297],[9290,809,305],[9730,831,306],[10560,867,325],[11600,897,339],[12600,893,290],[14000,864,190],[15800,838,85],[17000,817,65],[19300,784,70],[22000,781,78],[25900,780,79]];
// Each row tracks a single player through clearance, retreat and finish.
const r226Times=[0,520,2100,5500,10560,14900,20500,25900];
const r226Rows=[
 [[65,243],[66,237],[72,239],[87,245],[112,250],[125,252],[121,245],[117,248]],
 [[116,113],[123,111],[148,102],[219,97],[331,87],[425,87],[548,102],[579,98]],
 [[103,183],[109,181],[125,177],[185,175],[270,160],[342,149],[429,145],[454,154]],
 [[96,268],[101,265],[121,255],[173,247],[239,244],[301,245],[356,251],[376,246]],
 [[120,338],[126,340],[161,343],[231,349],[320,346],[397,349],[471,355],[495,351]],
 [[170,410],[175,406],[212,409],[309,411],[464,405],[555,413],[602,420],[644,411]],
 [[179,319],[184,316],[237,314],[368,307],[547,315],[651,293],[715,196],[750,145]],
 [[191,247],[198,244],[252,236],[381,228],[532,235],[648,222],[716,147],[744,101]],
 [[213,140],[218,141],[272,134],[408,118],[586,110],[707,99],[823,105],[813,108]],
 [[151,188],[160,183],[192,178],[292,174],[434,163],[578,161],[705,85],[753,59]],
 [[149,83],[142,80],[165,69],[280,60],[445,58],[477,53],[461,52],[479,62]],
 [[150,142],[145,144],[171,139],[259,136],[373,130],[434,127],[419,110],[406,109]],
 [[128,224],[123,222],[147,216],[233,211],[351,218],[400,207],[390,204],[384,201]],
 [[149,282],[146,282],[174,271],[277,269],[421,275],[467,271],[453,265],[446,266]],
 [[101,384],[97,381],[113,384],[182,393],[277,396],[322,401],[305,398],[299,397]],
 [[214,369],[209,370],[249,369],[382,368],[568,369],[613,367],[581,384],[574,389]],
 [[238,287],[234,284],[293,274],[455,267],[651,278],[708,280],[690,278],[686,279]],
 [[247,202],[242,200],[298,187],[451,162],[645,160],[670,141],[610,185],[657,171]],
 [[300,331],[297,328],[352,330],[501,332],[679,336],[737,355],[728,358],[719,360]]
].map(row=>row.map(([x,y],i)=>[r226Times[i],x,y]));
function r225Frame(t){
 const G=R225_TORRES.goal,S=R225_TORRES.shot,at=p=>r124At(p,t);
 const players=r226Rows.map(at),A=players.slice(0,10),D=players.slice(10);
 A.push(at(r225Run));
 D.push(at([[0,365,183],[1300,371,190],[3100,411,199],[5500,482,208],[7900,625,219],[9600,738,230],[10600,805,250],[11100,834,259],[11750,850,266],[15000,854,268],[25900,827,270]]));
 const k=at([[0,863,250],[4500,869,250],[6600,849,246],[7600,823,245],[8160,800,230],[8580,780,211],[8980,756,225],[9430,751,253],[10200,769,295],[11300,783,314],[16000,790,312],[25900,793,310]]);
 let ball;
 if(t<520)ball=at([[0,136,233],[300,151,218],[520,167,200]]);
 else if(t<5580){
  const u=(t-520)/5060;
  ball=[167+395*u,200+55*u-89*Math.sin(Math.PI*u)];
 }else if(t<S){
  const [x,y]=A[10],b=at([[5580,11,16],[5900,18,16],[6330,11,16],[6730,19,15],[7250,11,16],[7600,18,16],[8020,10,15],[8280,15,24],[8610,13,23],[8950,16,20],[9390,14,18],[9600,11,16],[S,11,14]]);
  ball=[x+b[0],y+b[1]];
 }else ball=at([[S,842,320],[G-85,910,247],[G,918,239],[10680,933,229],[11070,922,240],[11900,924,246]]);
 const label=t<520?'ضغط برشلونة داخل المنطقة':t<4900?'إبعاد طويل خلف الدفاع':t<7030?'انفراد من منتصف الملعب':t<8380?'فرناندو توريس':t<9230?'يتجاوز الحارس':t<S?'المرمى مفتوح':t<G?'تسديدة أرضية':t<14500?'توريس يسجّل!':'فرحة الفريق عند الراية';
 return {A,D,k,ball,label};
}
const R189_KDB={id:"counter-66",duration:43400,shot:17700,goal:18400,src:"roshn_attack_66.mp3"};
const R188_SON={id:"counter-65",duration:48133,shot:16400,goal:16900,src:"roshn_attack_65.mp3"};
const R123_SCENES=[
 {id:"counter-67",group:"counter",type:"counter",cue:R225_TORRES},
 {id:"counter-66",group:"counter",type:"counter",cue:R189_KDB},
 {id:"counter-65",group:"counter",type:"counter",cue:R188_SON},
 {id:"counter-64",group:"counter",type:"counter",cue:R187_STERLING},
 {id:"counter-63",group:"counter",type:"counter",cue:R186_DEMBELE},
 {id:"counter-62",group:"counter",type:"counter",cue:R185_DIAZ},
 {id:"counter-61",group:"counter",type:"counter",cue:R184_KANE},
 {id:"direct-60",group:"direct",type:"cross",cue:R183_OSIMHEN},
 {id:"direct-59",group:"direct",type:"cross",cue:R182_RONHEADER},
 {id:"direct-58",group:"direct",type:"long",cue:R181_BARSHOT},
 {id:"direct-57",group:"direct",type:"long",cue:R180_RICHARLISON},
 {id:"direct-56",group:"direct",type:"long",cue:R179_SUAREZ},
 {id:"direct-55",group:"direct",type:"long",cue:R178_ROBBEN},
 {id:"direct-54",group:"direct",type:"long",cue:R177_SCHOLES},
 {id:"direct-53",group:"direct",type:"long",cue:R176_BENZEMA},
 {id:"direct-52",group:"direct",type:"cross",cue:R175_AYALA},
 {id:"direct-51",group:"direct",type:"long",cue:R174_VALVERDE},
 {id:"direct-50",group:"direct",type:"cross",cue:R173_GIROUD},
 {id:"direct-49",group:"direct",type:"long",excludeFinal:true,cue:R172_ROONEY},
 {id:"direct-48",group:"direct",type:"tiki",cue:R171_SUAREZ},
 {id:"direct-47",group:"direct",type:"cross",cue:R170_BALE},
 {id:"direct-46",group:"direct",type:"long",cue:R169_RONALDO},
 {id:"direct-45",group:"direct",type:"tiki",cue:R168_WILSHERE},
 {id:"direct-44",group:"direct",type:"solo",cue:R167_HAZARD},
 {id:"direct-43",group:"direct",type:"long",excludeFinal:true,cue:R166_DOUE},
 {id:"winner-42",group:"decisive",type:"long",cue:R165_INIESTA},
 {id:"winner-41",group:"decisive",type:"long",cue:R164_AGUERO},
 {id:"winner-40",group:"decisive",type:"long",cue:R163_ROBERTO},
 {id:"winner-39",group:"decisive",type:"counter",cue:R162_CHADLI},
 {id:"winner-38",group:"decisive",type:"long",cue:R161_MOURA},
 {id:"lead-37",group:"special",type:"counter",requiresAhead:true,cue:R160_MBAPPE},
 {id:"lead-36",group:"special",type:"counter",requiresAhead:true,cue:R159_MALCOM},
 {id:"lead-35",group:"special",type:"counter",requiresAhead:true,cue:R158_VARDY},
 {id:"lead-34",group:"special",type:"counter",requiresAhead:true,cue:R157_ERROR},
 {id:"lead-33",group:"special",type:"counter",requiresAhead:true,cue:R156_COUNTER},
 {id:"direct-32",group:"direct",type:"counter",cue:R155_COUNTER},
 {id:"direct-31",group:"direct",type:"long",cue:R154_FREE},
 {id:"direct-30",group:"direct",type:"long",cue:R153_JUDE},
 {id:"direct-29",group:"direct",type:"long",cue:R152_TIKI},
 {id:"direct-28",group:"direct",type:"long",cue:R151_LONG},
 {id:"lead-27",group:"special",type:"cross",requiresLead:true,cue:R150_HEADER},
 {id:"lead-26",group:"special",type:"counter",requiresLead:true,cue:R149_COUNTER},
 {id:'lead-25',group:'special',type:'cross',requiresLead:true,cue:R148_RON},
 {id:'lead-24',group:'special',type:'cross',requiresLead:true,cue:R147_BIKE},
 {id:'lead-23',group:'special',type:'cross',requiresLead:true,cue:R146_HEADER},
 {id:'comeback-22',group:'special',type:'long',requiresComeback:true,cue:R145_RETURN},
 {id:'comeback-21',group:'special',type:'cross',requiresComeback:true,minGap:601,cue:R144_RETURN},
 {id:'comeback-20',group:'special',type:'long',requiresComeback:true,minGap:601,cue:R143_FREE},
 {id:'comeback-19',group:'special',type:'cross',requiresComeback:true,minGap:601,cue:R142_COMEBACK},
 {id:'comeback-18',group:'special',type:'cross',requiresComeback:true,minGap:601,cue:R141_COMEBACK},
 {id:'equal-17',group:'special',type:'long',requiresEqual:true,cue:R140_EQUAL},
 {id:'equal-16',group:'special',type:'long',requiresEqual:true,cue:R139_EQUAL},
 {id:'equal-15',group:'special',type:'long',requiresEqual:true,cue:R138_EQUAL},
 {id:'equal-14',group:'special',type:'long',requiresEqual:true,cue:R137_EQUAL},
 {id:'equal-13',group:'special',type:'long',requiresEqual:true,cue:R136_EQUAL},
 {id:'direct-01',group:'direct',type:'long',cue:R112_AUDIO},
 {id:'counter-02',group:'counter',type:'counter',cue:R120_COUNTER},
 {id:'gap-03',group:'special',type:'counter',minGap:1200,cue:R124_GAP},
 {id:'comeback-04',group:'special',type:'cross',requiresComeback:true,cue:R125_COMEBACK},
 {id:'tie-05',group:'special',type:'cross',requiresTie:true,cue:R127_TIE},
 {id:'lead-06',group:'special',type:'long',requiresLead:true,cue:R128_LEAD},
 {id:'lead-08',group:'special',type:'long',requiresLead:true,cue:R131_LEAD},
 {id:'lead-12',group:'special',type:'counter',requiresAhead:true,cue:R135_LEAD},
 {id:'lead-09',group:'special',type:'long',requiresLead:true,cue:R132_LEAD},
 {id:'tiki-11',group:'special',type:'long',minGap:1200,requiresComfort:true,cue:R134_TIKI},
 {id:'gap-10',group:'special',type:'cross',minGap:1400,requiresComfort:true,cue:R133_GAP},
 {id:'winner-07',group:'decisive',type:'long',cue:R129_WIN},
 {id:'var-confirm',group:'decisive',type:'post',requiresVar:true,cue:null}
];
const R123_HISTORY_KEY='beit-roshn-attack-rotation-v1';
let r123History={};try{const v=JSON.parse(localStorage.getItem(R123_HISTORY_KEY)||'{}');if(v&&typeof v==='object'&&!Array.isArray(v))r123History=v;}catch(e){}
function r123Choose(group,entries=R123_SCENES,history=r123History,random=Math.random,gap=0,comeback=false,tied=false,lead=false,varAllowed=true,comfort=false,ahead=false,equal=false,finalRound=false){
 // The special scene is shared across both ordinary and rebound cases; it is never eligible below its threshold.
 let pool=entries.filter(e=>(!finalRound||!e.excludeFinal)&&(e.group===group||(group!=='decisive'&&e.group==='special'))&&(!e.requiresVar||varAllowed)&&gap>=(e.minGap||0)&&(!e.requiresComfort||comfort)&&(!e.requiresComeback||comeback)&&(e.id!=='comeback-18'||gap>600)&&(!e.requiresTie||(tied&&gap===0))&&(!e.requiresLead||lead)&&(!['lead-23','lead-24','lead-25','lead-26'].includes(e.id)||(lead&&tied&&gap===0))&&(!e.requiresAhead||ahead)&&(!e.requiresEqual||equal));if(!pool.length)return null;
 if(comeback&&group!=='decisive'){
  const newer=pool.filter(e=>e.id==='comeback-18'||e.id==='comeback-19'||e.id==='comeback-20'||e.id==='comeback-21'||e.id==='comeback-22');
  const dedicated=newer.length?newer:pool.filter(e=>e.requiresComeback);
  if(dedicated.length)pool=dedicated;
 }
 const ids=new Set(entries.map(e=>e.id));const old=history.rotation||{};
 let used=Array.isArray(old.used)?[...new Set(old.used.filter(id=>ids.has(id)))]:[...new Set(Object.values(history).flatMap(v=>Array.isArray(v?.used)?v.used:[]).filter(id=>ids.has(id)))];
 const last=typeof old.last==='string'?old.last:history[group]?.last;
 let available=pool.filter(e=>!used.includes(e.id)&&e.id!==last);
 if(!available.length){const eligible=new Set(pool.map(e=>e.id));used=used.filter(id=>!eligible.has(id));available=pool.filter(e=>e.id!==last);if(!available.length)available=pool;}
 const preferred=available.filter(e=>(equal&&e.requiresEqual)||(tied&&e.requiresTie)||(lead&&e.requiresLead)||(comeback&&e.requiresComeback));const choices=group==='decisive'&&available.some(e=>e.id==='winner-07')?available.filter(e=>e.id==='winner-07'):preferred.length?preferred:available;const entry=choices[Math.min(choices.length-1,Math.floor(random()*choices.length))];
 history.rotation={used:[...used,entry.id],last:entry.id};return entry;
}
// V191: the final is the last round for both four- and eight-team brackets. Tests bypass selection.
function r191IsFinal(){return typeof cup!=='undefined'&&typeof cupMatch!=='undefined'&&!!cupMatch&&Array.isArray(cup?.rounds)&&cup.rounds.length>0&&Number(cupMatch.r)===cup.rounds.length-1;}
function r123Pick(group,gap,comeback=false,tied=false,lead=false,varAllowed=true,comfort=false,ahead=false,equal=false){const entry=r123Choose(group,R123_SCENES,r123History,Math.random,gap,comeback,tied,lead,varAllowed,comfort,ahead,equal,r191IsFinal());if(entry){try{localStorage.setItem(R123_HISTORY_KEY,JSON.stringify(r123History));}catch(e){}}return entry;}
// V192: Hazard 44. Hand-keyframed reconstruction from the submitted broadcast clip.
const R167_A=[
 [[0,65,250],[6000,77,250],[13000,92,250],[19000,96,250]],
 [[0,215,100],[5000,255,100],[10000,365,94],[16000,450,92],[19000,490,98]],
 [[0,230,205],[6000,295,205],[13000,390,206],[19000,480,200]],
 [[0,245,305],[6000,310,315],[13000,405,316],[19000,485,314]],
 [[0,225,420],[6000,305,420],[13000,425,416],[19000,550,405]],
 [[0,380,115],[1800,403,125],[3000,420,140],[5500,495,125],[8000,550,118],[10000,605,110],[13000,680,78],[16000,752,72],[19000,772,75]],
 [[0,350,310],[4000,420,310],[8000,505,300],[13000,590,310],[19000,700,310]],
 [[0,460,78],[3000,485,78],[4000,525,85],[5500,560,99],[8000,600,78],[10500,655,72],[12000,690,76],[13000,715,80],[15000,755,68],[19000,780,65]],
 [[0,535,265],[6000,610,265],[10000,680,248],[13000,750,250],[16000,806,252],[19000,863,260]],
 [[0,480,370],[6000,550,370],[10000,640,368],[13000,708,360],[16000,770,350],[19000,840,348]],
 [[0,402,220],[1800,430,206],[3000,450,185],[4500,490,177],[6000,526,183],[6800,545,195],[7500,553,215],[8000,555,200],[8500,568,181],[9100,589,176],[10000,612,151],[11000,650,136],[12000,680,119],[13000,726,94],[14000,746,91],[15000,766,96],[15700,780,100],[16200,789,107],[16600,786,116],[16900,797,140],[17250,818,151],[17600,831,159],[18000,845,174],[18300,855,179],[18600,861,181],[19000,875,184]]
];
const R167_D=[
 [[0,442,142],[3000,468,141],[6000,522,144],[9000,585,133],[13000,735,119],[15000,773,118],[16000,802,119],[16600,801,105],[16900,796,100],[17300,795,118],[18000,811,134],[19000,834,148]],
 [[0,425,244],[3000,467,238],[6000,548,236],[7200,565,233],[8100,565,229],[9000,580,225],[13000,694,194],[16000,785,177],[16900,814,177],[17300,818,185],[17800,817,193],[19000,838,198]],
 [[0,540,180],[6000,605,172],[10000,665,165],[13000,753,171],[16000,827,167],[16900,830,170],[17400,832,183],[17800,837,193],[18300,843,204],[19000,855,220]],
 [[0,565,259],[6000,650,251],[10000,724,240],[13000,785,240],[16000,841,241],[18000,850,242],[19000,866,247]],
 [[0,540,350],[6000,630,345],[10000,700,345],[13000,750,335],[16000,815,326],[19000,866,312]],
 [[0,375,76],[6000,460,74],[10000,565,73],[13000,690,68],[16000,752,89],[19000,805,102]],
 [[0,500,400],[6000,575,405],[10000,655,399],[16000,745,405],[19000,790,400]],
 [[0,490,280],[6000,585,282],[10000,650,280],[13000,713,274],[16000,773,275],[19000,800,279]],
 [[0,395,370],[6000,470,367],[10000,555,367],[16000,670,365],[19000,726,365]],
 [[0,580,110],[6000,630,108],[10000,705,106],[13000,780,85],[16000,824,92],[16600,825,105],[17200,824,124],[18000,833,137],[19000,851,150]]
];
// Passes follow the original build-up before the final dribble. During carries, the ball stays with its owner.
const R167_PASSES=[[0,5],[1700,5],[2900,10],[3350,10],[4200,7],[5300,7],[6050,10],[9700,10],[10500,7],[12000,7],[13000,10],[18600,10]];
function r167Frame(ms){
 const S=R167_HAZARD.shot,G=R167_HAZARD.goal,t=Math.min(ms,G);
 const at=(r,u=t)=>r124At(r,u);
 const foot=(i,u)=>{const p=at(R167_A[i],u);return [p[0]+10,p[1]+3];};
 const fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 let ball;
 if(t<S){let j=0;while(j<R167_PASSES.length-2&&t>=R167_PASSES[j+1][0])j++;const [u,a]=R167_PASSES[j],[v,b]=R167_PASSES[j+1];if(a===b){ball=foot(a,t);ball[0]+=2*Math.sin(t/85);}else ball=fly(foot(a,u),foot(b,v),u,v,3);}
 else ball=fly(foot(10,S),[916,286],S,G,9);
 if(ms>G)ball=[lerp(916,925,smooth((ms-G)/180)),286];
 const A=R167_A.map((r,i)=>{let [x,y]=at(r);if(ms>G){if(i===10){[x,y]=r124At([[G,875,184],[20700,909,147],[22500,894,70],[24700,858,53],[26500,839,51],[31000,840,55],[41512,837,57]],ms);}else if(i>4){const f=smooth((ms-G-(i===8?200:400+i*90))/5600);x=lerp(x,840+Math.cos(i*2.4)*25,f);y=lerp(y,57+Math.sin(i*2.4)*17,f);if(ms>32000){x+=2*Math.sin(ms/600+i);y+=2*Math.cos(ms/700+i);}}else if(i>0){const f=smooth((ms-G)/11000);x+=95*f;y+=8*Math.sin(ms/950+i)*f;}}return [x,y];});
 const D=R167_D.map((r,i)=>{let [x,y]=at(r);if(ms>G){const f=smooth((ms-G-650-i*90)/9500);x=lerp(x,550+(i%5)*36,f);y=lerp(y,100+Math.floor(i/5)*270+(i%5)*50,f);}return [x,y];});
 const k=[895-13*smooth((t-17100)/1500)+4*smooth((t-S)/(G-S)),250-27*smooth((t-16600)/2000)+35*smooth((t-S)/(G-S))];
 if(ms>G){k[0]=lerp(k[0],885,smooth((ms-G-1800)/2500));k[1]=lerp(k[1],250,smooth((ms-G-1800)/2500));}
 return {A,D,k,ball,label:ms>=G?(ms<21800?'هدف رائع!':ms<26600?'هازارد يندفع نحو الجماهير':'فرحة جماعية عند المدرجات'):t<2900?'تشيلسي يبني اللعب على اليمين':t<6050?'تبادل الكرة في منتصف الملعب':t<9700?'هازارد يحتفظ بالكرة تحت الضغط':t<13000?'تبادل سريع للكرة على الجناح':t<16000?'هازارد يستلم وينطلق نحو المنطقة':t<16900?'تمويه وتغيير اتجاه أمام المدافع':t<18000?'اختراق بين المدافعين · تسارع':t<S?'لمسة تفتح زاوية التسديد':'تسديدة قوية نحو القائم البعيد!'};
}
// V193: goal 45. Midfield combination, seven grounded passes, first-time finish.
const R168_A=[
 [[0,65,250],[12000,82,250]],
 [[0,250,96],[4500,310,100],[12000,455,110]],
 [[0,260,205],[5000,340,215],[12000,480,205]],
 [[0,250,300],[5000,345,310],[12000,480,310]],
 [[0,250,415],[5000,340,410],[12000,510,405]],
 [[0,435,105],[2400,535,70],[4700,610,85],[7500,690,78],[12000,775,80]],
 [[0,435,365],[5000,560,355],[10000,690,335],[12000,780,340]],
 [[0,405,220],[1300,450,205],[2400,483,201],[4700,535,210],[7400,610,205],[12000,725,175]],
 [[0,505,175],[4700,615,165],[6300,655,186],[7400,677,180],[9200,715,170],[12000,788,165]],
 [[0,630,265],[4700,690,265],[7400,747,252],[8300,755,247],[9100,768,244],[9850,784,236],[11500,806,224],[12000,812,221]],
 [[0,520,285],[4700,595,276],[6300,651,264],[7400,695,249],[8300,724,265],[9100,743,278],[9850,785,278],[10500,810,281],[11500,854,270],[12000,868,265]]
];
const R168_D=[
 [[0,525,115],[4700,630,106],[7400,690,115],[12000,785,135]],
 [[0,525,228],[4700,625,224],[7400,685,216],[9100,708,230],[12000,775,245]],
 [[0,565,330],[4700,650,319],[7400,720,310],[9850,780,314],[12000,825,305]],
 [[0,620,150],[4700,697,154],[7400,735,179],[9100,758,189],[12000,822,195]],
 [[0,665,220],[4700,735,220],[7400,773,218],[8300,783,232],[9100,793,250],[9850,800,244],[11500,825,246],[12000,840,246]],
 [[0,675,302],[4700,739,299],[7400,778,283],[8300,787,277],[9100,799,289],[9850,809,292],[11500,831,299],[12000,842,292]],
 [[0,640,400],[4700,697,386],[7400,750,370],[12000,850,360]],
 [[0,695,90],[4700,749,91],[7400,775,105],[12000,845,120]],
 [[0,550,390],[4700,628,378],[7400,696,361],[12000,765,375]],
 [[0,600,55],[4700,685,57],[7400,737,65],[12000,808,70]]
];
// A carry has identical source/target; every actual pass ends exactly at the receiver's moving foot.
const R168_SEG=[[0,1300,7,7],[1300,2400,7,5],[2400,3700,5,5],[3700,4700,5,8],[4700,6300,8,8],[6300,7400,8,10],[7400,8300,10,9],[8300,9100,9,10],[9100,9850,10,9],[9850,11500,9,10]];
function r168Frame(ms){
 const S=R168_WILSHERE.shot,G=R168_WILSHERE.goal,t=Math.min(ms,G),at=(r,u=t)=>r124At(r,u);
 const foot=(i,u)=>{const p=at(R168_A[i],u);return [p[0]+10,p[1]+3];};
 const fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 let ball;if(t<S){const [u,v,a,b]=R168_SEG.find(q=>t<q[1])||R168_SEG.at(-1);ball=a===b?foot(a,t):fly(foot(a,u),foot(b,v),u,v,1.5);}else ball=fly(foot(10,S),[916,218],S,G,2);
 if(ms>G)ball=[lerp(916,925,smooth((ms-G)/170)),218];
 const A=R168_A.map((r,i)=>{let [x,y]=at(r);if(ms>G){if(i===10){[x,y]=r124At([[G,868,265],[13000,889,310],[14200,880,380],[15000,865,410]],ms);}else if(i>=5){const f=smooth((ms-G-(i===9?100:200+i*55))/2800);x=lerp(x,830+(i%3)*13,f);y=lerp(y,382+(i%3)*15,f);}else if(i>0){const f=smooth((ms-G)/3400);x+=50*f;y+=5*Math.sin(ms/700+i)*f;}}return [x,y];});
 const D=R168_D.map((r,i)=>{let [x,y]=at(r);if(ms>G){const f=smooth((ms-G-i*40)/3500);x=lerp(x,Math.max(540,x-45-i*2),f);y+=((i%2)*2-1)*10*f;}return [x,y];});
 const k=[890-9*smooth((t-10300)/1200),250+9*smooth((t-10000)/1500)+23*smooth((t-S)/(G-S))];if(ms>G){k[0]=lerp(k[0],892,smooth((ms-G)/1800));k[1]=lerp(k[1],250,smooth((ms-G-800)/1800));}
 const label=ms>=G?(ms<13000?'هدف جماعي رائع!':ms<15000?'ويلشير والزملاء يحتفلون':'فرحة الجماهير'):t<2400?'بداية من منتصف الملعب':t<4700?'فتح اللعب على الجناح الأيسر':t<7400?'كازورلا نحو ويلشير':t<8300?'ويلشير يمرر إلى جيرو':t<9100?'جيرو يعيدها بلمسة واحدة':t<9850?'ويلشير يعيدها فورًا إلى جيرو':t<S?'لمسة جيرو البينية · اختراق الدفاع':'ويلشير يسدد مباشرة من لمسة واحدة!';
 return {A,D,k,ball,label};
}

// Goal 46: midfield circulation, Ronaldo receives and strikes from long range.
const R169_A=[
 [[0,65,250],[8750,85,250]],
 [[0,300,85],[3500,335,90],[8750,395,95]],
 [[0,320,195],[3500,370,185],[8750,460,185]],
 [[0,320,310],[3500,365,310],[8750,425,315]],
 [[0,280,410],[3500,325,405],[8750,420,410]],
 [[0,480,80],[3500,535,85],[8750,640,100]],
 [[0,475,415],[3500,500,410],[8750,620,390]],
 [[0,455,220],[1200,464,214],[2700,480,205],[4300,530,200],[5500,560,210],[8750,650,185]],
 [[0,640,125],[3500,670,128],[8750,790,155]],
 [[0,650,265],[3500,660,260],[5500,690,254],[8750,805,270]],
 [[0,490,290],[2000,505,285],[4000,535,285],[5200,570,275],[5900,601,264],[6500,620,253],[7050,638,248],[7450,655,245],[8750,705,230]]
];
const R169_D=[
 [[0,520,160],[3000,565,158],[8750,655,157]],
 [[0,555,240],[3000,575,238],[5200,605,238],[7450,650,211],[8750,688,210]],
 [[0,545,345],[3000,585,338],[8750,680,320]],
 [[0,625,75],[3000,660,80],[8750,745,97]],
 [[0,645,185],[3000,675,190],[8750,753,190]],
 [[0,680,270],[3000,695,275],[7450,720,278],[8750,760,285]],
 [[0,650,395],[3000,690,395],[8750,760,370]],
 [[0,760,120],[3500,775,125],[8750,825,150]],
 [[0,780,238],[3500,785,240],[8750,850,242]],
 [[0,770,325],[3500,785,325],[8750,840,315]]
];
const R169_SEG=[[0,900,9,7],[900,1900,7,7],[1900,2850,7,2],[2850,3650,2,2],[3650,4650,2,7],[4650,5400,7,7],[5400,6000,7,10],[6000,7450,10,10]];
function r169Frame(ms){
 const S=R169_RONALDO.shot,G=R169_RONALDO.goal,t=Math.min(ms,G),at=(r,u=t)=>r124At(r,u),foot=(i,u)=>{const [x,y]=at(R169_A[i],u);return [x+11,y+3];};
 const fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 let ball;if(t<S){const [u,v,a,b]=R169_SEG.find(q=>t<q[1])||R169_SEG.at(-1);ball=a===b?foot(a,t):fly(foot(a,u),foot(b,v),u,v,1.5);}else ball=fly(foot(10,S),[916,206],S,G,8);
 if(ms>G)ball=[lerp(916,925,smooth((ms-G)/180)),206];
 const A=R169_A.map((r,i)=>{let [x,y]=at(r);if(ms>G){if(i===10){[x,y]=r124At([[G,705,230],[10800,655,175],[13000,625,120],[15200,610,95],[20000,615,99],[30000,620,102]],ms);}else if(i>4){const f=smooth((ms-G-250-i*70)/4800);x=lerp(x,625+Math.cos(i*2.4)*25,f);y=lerp(y,105+Math.sin(i*2.4)*23,f);if(ms>16000){x+=2*Math.sin(ms/520+i);y+=2*Math.cos(ms/600+i);}}else if(i>0){x+=65*smooth((ms-G)/9000);y+=5*Math.sin(ms/800+i)*smooth((ms-G)/5000);}}return [x,y];});
 const D=R169_D.map((r,i)=>{let [x,y]=at(r);if(ms>G){const f=smooth((ms-G-500-i*90)/8000);x=lerp(x,550+(i%5)*42,f);y=lerp(y,95+Math.floor(i/5)*220+(i%5)*30,f);}return [x,y];});
 const k=[891-7*smooth((t-6000)/1400),250-31*smooth((t-7700)/1050)];if(ms>G+1600){k[0]=lerp(k[0],891,smooth((ms-G-1600)/2200));k[1]=lerp(k[1],250,smooth((ms-G-1600)/2200));}
 return {A,D,k,ball,label:ms>=G?(ms<12000?'صاروخية لا تصد!':'رونالدو يحتفل مع زملائه'):t<3650?'استحواذ وتدوير في منتصف الملعب':t<5400?'تمرير نحو العمق':t<6000?'تمريرة إلى رونالدو':t<S?'رونالدو يهيئ الكرة للتسديد من بعيد':'تسديدة صاروخية نحو الزاوية العليا!'};
}

// Goal 50: Palace possession, Arsenal turnover, Giroud's backheel in buildup, Sanchez cross, scorpion kick.
// Coordinates are reconstructed from the source broadcast in the common pitch coordinate system.
const R173_T=[0,4000,7000,10000,13000,14500,16000,18000,20000,22000,23300,24200,24800];
const R173_A=[
 [[65,250],[65,250],[65,250],[67,250],[70,250],[70,250],[74,250],[78,250],[80,250],[80,250],[80,250],[80,250],[80,250]],
 [[175,85],[180,85],[155,92],[144,115],[180,122],[220,108],[275,105],[365,105],[450,108],[520,110],[555,110],[575,110],[590,110]],
 [[155,190],[150,185],[142,195],[158,198],[185,200],[220,200],[270,195],[340,190],[420,188],[490,185],[540,185],[565,185],[580,185]],
 [[155,290],[150,285],[145,285],[160,290],[185,280],[215,277],[270,285],[350,288],[425,289],[500,292],[545,290],[570,290],[590,290]],
 [[176,395],[170,395],[158,395],[175,385],[190,380],[240,375],[300,375],[380,383],[460,390],[550,390],[600,390],[625,390],[640,390]],
 [[255,100],[250,112],[230,130],[216,140],[250,130],[290,115],[360,105],[455,100],[550,98],[635,95],[695,100],[725,105],[740,106]],
 [[280,295],[270,285],[246,290],[225,300],[238,323],[280,311],[350,303],[450,305],[545,320],[635,330],[695,335],[720,335],[735,335]],
 [[300,235],[292,237],[260,239],[242,245],[268,248],[305,248],[365,235],[475,228],[575,220],[655,220],[715,225],[750,222],[760,223]],
 [[340,380],[330,374],[305,355],[285,345],[300,345],[345,355],[400,366],[510,377],[615,380],[715,370],[770,350],[800,335],[810,330]],
 [[345,87],[338,92],[310,97],[288,105],[310,105],[365,99],[420,93],[530,88],[650,83],[758,91],[811,106],[821,112],[830,118]],
 [[355,238],[348,238],[321,240],[300,245],[323,249],[356,251],[426,250],[542,246],[652,241],[750,235],[808,232],[835,234],[842,236]]
].map(r=>r.map((p,i)=>[R173_T[i],...p]));
const R173_D=[
 [[220,32],[220,32],[208,75],[230,105],[262,130],[300,135],[350,135],[440,135],[555,135],[655,145],[760,142],[792,142],[805,144]],
 [[230,140],[215,130],[180,150],[180,160],[235,175],[278,187],[338,185],[440,178],[550,168],[665,169],[760,174],[808,180],[824,185]],
 [[260,210],[250,205],[218,215],[210,230],[250,241],[282,255],[343,264],[430,260],[535,255],[645,250],[755,245],[815,252],[823,255]],
 [[290,360],[278,355],[245,350],[232,350],[270,329],[288,323],[335,335],[430,346],[540,348],[650,344],[750,310],[804,300],[818,296]],
 [[330,80],[318,91],[285,110],[265,115],[310,118],[355,113],[410,110],[520,115],[630,120],[730,112],[800,120],[835,130],[845,130]],
 [[330,260],[320,255],[300,248],[280,260],[258,312],[298,300],[390,285],[475,285],[570,285],[680,282],[780,270],[850,259],[858,262]],
 [[360,375],[350,360],[330,342],[315,335],[332,330],[365,340],[425,355],[530,360],[635,355],[735,350],[816,333],[856,316],[864,316]],
 [[420,100],[410,105],[375,120],[360,130],[375,140],[420,143],[495,148],[580,147],[680,145],[780,145],[846,157],[867,173],[875,180]],
 [[430,230],[420,225],[390,220],[370,220],[390,220],[425,220],[485,215],[575,218],[675,220],[770,221],[850,208],[865,213],[875,218]],
 [[440,385],[430,385],[400,390],[380,383],[400,375],[440,375],[505,370],[590,365],[680,365],[780,358],[850,320],[879,300],[883,295]]
].map(r=>r.map((p,i)=>[R173_T[i],...p]));
function r173Time(ms){return ms<48500?ms:ms<54000?lerp(22600,25500,clamp((ms-48500)/5500)):lerp(23000,25600,clamp((ms-54000)/5500));}
// Goal 50 only: forward-diving scorpion, NOT a backward bicycle kick.
// head, hip, striking knee, striking heel, striking toe, other knee, other heel,
// other toe, forward elbow/hand and second elbow/hand.
const R173_SCORPION=[
 [23750,[[0,-14],[0,5],[-6,13],[-9,20],[-13,20],[6,13],[8,20],[12,20],[8,-1],[12,5],[-8,-1],[-12,5]]],
 [23900,[[8,-14],[-2,1],[-13,10],[-18,11],[-23,15],[3,13],[8,18],[12,19],[15,0],[21,4],[-2,2],[-7,8]]],
 [24050,[[19,-10],[-3,-7],[-23,4],[-27,-9],[-34,-5],[-11,11],[-22,20],[-27,22],[25,2],[33,12],[10,7],[14,20]]],
 [24200,[[29,-4],[-4,-12],[-25,1],[-25,-27],[-36,-25],[-17,7],[-34,18],[-39,20],[29,5],[38,17],[14,6],[22,24]]],
 [24340,[[31,0],[-2,-11],[-23,0],[-22,-25],[-34,-25],[-17,9],[-32,19],[-37,21],[32,9],[40,20],[17,10],[25,24]]],
 [24560,[[31,8],[0,-3],[-21,9],[-27,-7],[-36,-6],[-16,16],[-30,23],[-35,24],[34,15],[39,26],[19,15],[25,27]]],
 [24800,[[28,13],[0,5],[-18,17],[-25,10],[-33,10],[-13,20],[-25,25],[-30,26],[32,20],[36,27],[18,20],[23,27]]],
 [25040,[[19,8],[0,9],[-14,17],[-24,23],[-29,24],[-2,20],[-14,25],[-20,26],[23,18],[27,26],[12,18],[15,26]]],
 [25280,[[8,-8],[0,7],[-8,16],[-13,22],[-18,23],[7,15],[12,22],[17,23],[14,5],[19,11],[-3,6],[-7,12]]],
 [25550,[[0,-14],[0,5],[-6,13],[-9,20],[-13,20],[6,13],[8,20],[12,20],[8,-1],[12,5],[-8,-1],[-12,5]]]
];
function r173Scorpion(t){let i=0;while(i<R173_SCORPION.length-2&&t>=R173_SCORPION[i+1][0])i++;const [a,P]=R173_SCORPION[i],[b,Q]=R173_SCORPION[i+1],f=smooth((t-a)/(b-a));return P.map((p,j)=>p.map((v,k)=>lerp(v,Q[j][k],f)));}
function r173Frame(ms){
 const S=R173_GIROUD.shot,G=R173_GIROUD.goal,t=Math.min(ms,G),at=(r,u=t)=>r124At(r,u);
 const a=(i,u)=>{const [x,y]=at(R173_A[i],u);return [x+9,y+4];},d=(i,u)=>{const [x,y]=at(R173_D[i],u);return [x-8,y+4];};
 const heel=u=>{const [x,y]=at(R173_A[10],u),[hx,hy]=r173Scorpion(u)[3];return [x+hx,y+hy];};
 const fly=(p,q,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(p[0],q[0],f),lerp(p[1],q[1],f)-h*Math.sin(Math.PI*f)];};
 let ball;
 if(t<3800)ball=d(0,t);
 else if(t<4700)ball=fly(d(0,3800),d(1,4700),3800,4700,23);
 else if(t<7900)ball=d(1,t);
 else if(t<9000)ball=fly(d(1,7900),d(2,9000),7900,9000,10);
 else if(t<10500)ball=d(2,t);
 else if(t<11700)ball=fly(d(2,10500),d(5,11700),10500,11700,0);
 else if(t<13300)ball=d(5,t);
 else if(t<14500)ball=fly(d(5,13300),a(6,14500),13300,14500,4);
 else if(t<15100)ball=a(6,t);
 else if(t<16000)ball=fly(a(6,15100),a(10,16000),15100,16000,0);
 else if(t<16800)ball=fly(a(10,16000),a(7,16800),16000,16800,2);
 else if(t<18000)ball=a(7,t);
 else if(t<18800)ball=fly(a(7,18000),a(5,18800),18000,18800,0);
 else if(t<19500)ball=a(5,t);
 else if(t<20500)ball=fly(a(5,19500),a(9,20500),19500,20500,2);
 else if(t<23200)ball=a(9,t);
 else if(t<S)ball=fly(a(9,23200),heel(S),23200,S,25);
 else if(t<24620)ball=fly(heel(S),[909,207],S,24620,18);
 else if(t<G)ball=fly([909,207],[914,226],24620,G,0);
 else ball=[lerp(914,925,smooth((ms-G)/230)),226];
 const A=R173_A.map((r,i)=>{let [x,y]=at(r);if(ms>G&&i>0){if(i===10){[x,y]=r124At([[G,842,236],[25900,843,238],[28400,820,308],[31900,785,390],[34500,768,419],[42500,768,419],[48500,710,380]],ms);}else if(i>=5){const f=smooth((ms-G-i*135)/10000);x=lerp(x,768+Math.cos(i*2.4)*26,f);y=lerp(y,419+Math.sin(i*2.4)*19,f);}else{x+=48*smooth((ms-G)/9000);}}return [x,y];});
 const D=R173_D.map((r,i)=>{let [x,y]=at(r);if(ms>G){const f=smooth((ms-G-i*80)/7500);x=lerp(x,Math.max(600,x-55-i*2),f);y+=((i%2)*2-1)*12*f;}return [x,y];});
 const k=r124At([[0,890,250],[23200,890,250],[S,889,244],[G,903,223],[25900,900,224],[28500,891,250]],ms);
 const label=ms>=G?(ms<27300?'عقربية جيرو · ترتطم بالعارضة وتسكن الشباك!':ms<34500?'جيرو ينطلق للاحتفال وينزلق على ركبتيه':'فرحة جيرو وزملائه'):t<4700?'الخصم يستأنف اللعب من الطرف':t<13300?'كريستال بالاس يضغط قرب منطقة أرسنال':t<14500?'أرسنال يقطع الكرة ويبدأ المرتدة':t<16000?'تمريرة نحو جيرو في وسط الملعب':t<16800?'جيرو يمرر بالكعب من لمسة واحدة':t<20500?'تمريرات سريعة وتحول إلى الجناح الأيسر':t<23200?'سانشيز يتقدم على اليسار وجيرو يندفع داخل المنطقة':t<S?'عرضية سانشيز تأتي خلف جيرو':t<24620?'جيرو يرتمي للأمام ويسدد بالكعب فوق رأسه!':'الكرة ترتطم بأسفل العارضة!';
 return {A,D,k,ball,label};
}
function r173Pose(e,t,side,color){
 const body=e.querySelector('.r56-body');if(!body)return;
 let p=e.querySelector('.r173-pose');if(!p){p=svg('g',{class:'r173-pose'});const add=(tag,attrs)=>p.append(svg(tag,attrs));
 add('path',{class:'r173-far',stroke:'#c58c65','stroke-width':5,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});
 add('path',{class:'r173-near',stroke:'#e4b18b','stroke-width':5.5,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});
 add('path',{class:'r173-socks',stroke:color,'stroke-width':6,fill:'none','stroke-linecap':'round'});
 add('path',{class:'r173-boots',stroke:'#20282b','stroke-width':5.5,fill:'none','stroke-linecap':'round'});
 add('path',{class:'r173-shorts',stroke:'#18232a','stroke-width':9,fill:'none','stroke-linecap':'round'});
 add('path',{class:'r173-shirt',stroke:color,'stroke-width':12,fill:'none','stroke-linecap':'round'});
 add('path',{class:'r173-trim',stroke:'#fff','stroke-opacity':'.75','stroke-width':1.2,fill:'none','stroke-linecap':'round'});
 add('circle',{class:'r173-head',r:6,fill:'#dba37b',stroke:'#48362d','stroke-width':'.65'});
 add('path',{class:'r173-hair',stroke:'#302820','stroke-width':3,fill:'none','stroke-linecap':'round'});
 add('circle',{class:'r173-eye',r:0.9,fill:'#48362d'});e.append(p);}
 const active=t>=23750&&t<25550,slide=t>=33200&&t<35600;body.style.visibility=active||slide?'hidden':'visible';p.setAttribute('display',active||slide?'inline':'none');if(!active&&!slide)return;
 let [head,hip,k1,h1,f1,k2,h2,f2,e1,a1,e2,a2]=slide?[[-10,-8],[0,8],[12,13],[1,19],[-5,20],[17,16],[5,22],[-1,23],[-14,-2],[-25,-12],[10,0],[18,-10]]:r173Scorpion(t);
 const chest=[lerp(hip[0],head[0],.68),lerp(hip[1],head[1],.68)],neck=[lerp(hip[0],head[0],.84),lerp(hip[1],head[1],.84)],line=(...q)=>q.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),mid=(a,b,f=.45)=>a.map((v,i)=>lerp(v,b[i],f));
 p.setAttribute('transform',`scale(${side===0?1:-1} 1)`);
 const set=(cls,d)=>p.querySelector(cls).setAttribute('d',d);
 set('.r173-far',line(hip,k2,h2)+line(chest,e2,a2));set('.r173-near',line(hip,k1,h1)+line(chest,e1,a1));
 set('.r173-socks',line(mid(k1,h1),h1)+line(mid(k2,h2),h2));set('.r173-boots',line(h1,f1)+line(h2,f2));
 set('.r173-shorts',line(hip,mid(hip,k1,.38))+line(hip,mid(hip,k2,.38)));set('.r173-shirt',line(hip,neck));
 set('.r173-trim',line([chest[0],chest[1]-5],[neck[0],neck[1]-4]));
 const circle=(cls,x,y)=>{p.querySelector(cls).setAttribute('cx',x);p.querySelector(cls).setAttribute('cy',y);};circle('.r173-head',...head);circle('.r173-eye',head[0]+(slide?-3:3),head[1]+1);set('.r173-hair',line([head[0]-4,head[1]-3],[head[0]-2,head[1]-5],[head[0]+2,head[1]-5]));
}

// Goal 52: Ayala, direct inswinging corner, no intermediate touch.
// Goal 53: Benzema intercepts Karius's attempted distribution, not a conventional shot.
const R176_A=[
 [[0,65,250],[6500,80,250],[48667,85,250]],
 [[0,330,80],[2200,415,80],[6500,490,85]],
 [[0,340,200],[2200,440,190],[6500,520,180]],
 [[0,360,330],[2200,445,335],[6500,540,330]],
 [[0,410,430],[2200,505,425],[6500,600,410]],
 [[0,490,125],[2000,590,120],[6500,675,140]],
 [[0,510,365],[2000,615,355],[6500,700,355]],
 [[0,500,215],[600,530,225],[1200,552,230],[1850,575,228],[6500,635,218]],
 [[0,575,170],[2000,640,155],[6500,720,150]],
 [[0,580,315],[2000,650,315],[6500,755,320]],
 [[0,650,270],[900,670,264],[1850,700,259],[2800,747,255],[3500,773,252],[4100,786,248],[4500,799,244],[4850,811,248],[5150,821,256],[6000,852,274],[6500,877,300],[8000,899,380],[9800,897,445],[10800,875,451],[12000,858,445],[19500,850,444],[25500,855,448],[33000,775,382],[41000,690,340],[48667,550,310]]
];
const R176_D=[
 [[0,605,92],[1900,655,110],[3800,710,115],[6500,735,130]],
 [[0,626,188],[1900,685,194],[3800,730,199],[6500,755,210]],
 [[0,650,284],[1900,700,286],[3800,746,295],[6500,764,302]],
 [[0,638,405],[1900,688,394],[3800,731,380],[6500,753,365]],
 [[0,510,138],[1900,580,139],[3800,620,141],[6500,650,143]],
 [[0,520,240],[1900,590,235],[3800,640,238],[6500,665,240]],
 [[0,525,350],[1900,605,345],[3800,645,348],[6500,673,350]],
 [[0,445,75],[1900,505,80],[6500,570,95]],
 [[0,450,280],[1900,520,280],[6500,580,288]],
 [[0,470,425],[1900,550,415],[6500,600,400]]
];
const R176_K=[[0,891,250],[1850,878,250],[2800,844,248],[3500,818,245],[3900,819,245],[4300,834,244],[4550,844,244],[4850,846,245],[5300,847,247],[6100,838,249],[6500,843,249],[8500,843,249],[11000,845,249],[16000,851,251],[22000,866,253],[28500,875,252],[48667,884,250]];
function r176Time(ms){return ms<48667?ms:ms<53667?lerp(2750,7300,clamp((ms-48667)/5000)):lerp(4150,7100,clamp((ms-53667)/5000));}
function r176Frame(t){
 const S=R176_BENZEMA.shot,G=R176_BENZEMA.goal,at=(p,u=t)=>r124At(p,u),foot=(i,u)=>{const [x,y]=at(R176_A[i],u);return [x+9,y+5]},hand=u=>{const [x,y]=at(R176_K,u);return [x-11,y-5]},hit=[823,243],fly=(a,b,u,v)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)];};
 const A=R176_A.map((p,i)=>{let [x,y]=at(p);if(i>0&&i!==10&&t>G){const q=smooth((t-G-500-i*170)/6500),a=i*2.399;const back=smooth((t-28500-i*160)/16000);x=lerp(lerp(x,856+Math.cos(a)*29,q),510+i*22,back);y=lerp(lerp(y,443+Math.sin(a)*24,q),92+(i%5)*70,back);}return [x,y]});
 const D=R176_D.map((p,i)=>{let [x,y]=at(p);const q=smooth((t-G-i*180)/7200);return [x-28*q,y+((i%3)-1)*19*q]});
 const k=at(R176_K);let ball;
 if(t<700)ball=foot(7,t);else if(t<1250)ball=fly(foot(7,700),foot(5,1250),700,1250);else if(t<1850)ball=foot(5,t);else if(t<3500)ball=fly(foot(5,1850),hand(3500),1850,3500);else if(t<4550)ball=hand(t);else if(t<S)ball=fly(hand(4550),hit,4550,S);else if(t<G)ball=fly(hit,[916,219],S,G);else ball=[lerp(916,928,smooth((t-G)/500)),219+3*smooth((t-G)/500)];
 const label=t<1850?'ريال مدريد يبني الهجمة من الوسط':t<3500?'تمريرة طويلة وبنزيما يلاحقها':t<4550?'كاريوس يلتقط الكرة وبنزيما يواصل الضغط':t<S?'كاريوس يحاول توزيع الكرة بيده':t<G?'بنزيما يعترض الرمية بقدمه! الكرة تتدحرج نحو المرمى':t<8000?'هدف! الكرة تدخل المرمى الخالي':t<12000?'بنزيما يركض ويقفز فرحًا':t<22000?'احتفال جماعي مع الزملاء والدكة':t<28500?'ذهول الحارس واعتراض لاعبي الخصم':t<33000?'اللاعبون يعودون بعد الاحتفال':t<39000?'فرحة الجماهير وصدمة الخصم':'عودة اللاعبين إلى منتصف الملعب';return {A,D,k,ball,label};
}
function r176Pose(e,t,side,color,goalie=false){const body=e.querySelector('.r56-body');if(!body)return;
 // Goal 53 only: the defending keeper reacts in disbelief, never celebrates.
 if(goalie){
  const sign=side===0?1:-1,G=R176_BENZEMA.goal;
  const throwing=t>=4350&&t<4950,upset=t>=G&&t<28500;
  const q=throwing?Math.sin(Math.PI*clamp((t-4350)/600)):0;
  const shock=smooth((t-G)/550)*(1-smooth((t-11200)/1500));
  const bow=smooth((t-11200)/1500)*(1-smooth((t-27000)/1500));
  const active=throwing||upset;
  const parts=body.children,arm=parts[4],glove=parts[11];
  if(arm)arm.setAttribute('visibility',active?'hidden':'visible');
  if(glove)glove.setAttribute('visibility',active?'hidden':'visible');
  body.setAttribute('transform',`rotate(${sign*(-17*q+7*bow)})`);
  for(const i of [8,9,10])if(parts[i])parts[i].setAttribute('transform',`translate(${sign*2*bow} ${3.8*bow})`);
  let pose=body.querySelector('.r176-keeper-regret');
  if(!pose){pose=svg('g',{class:'r176-keeper-regret'});pose.append(svg('path',{class:'r176-regret-arms',fill:'none',stroke:arm?.getAttribute('stroke')||'#dba37b','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'}),svg('path',{class:'r176-regret-gloves',fill:'none',stroke:'#eee','stroke-width':4.5,'stroke-linecap':'round'}));body.append(pose);}
  pose.setAttribute('display',active?'inline':'none');
  const arms=pose.querySelector('.r176-regret-arms'),hands=pose.querySelector('.r176-regret-gloves');
  if(throwing){pose.setAttribute('transform',`scale(${sign} 1)`);arms.setAttribute('d',`M-9 -8 L-14 -2 L${-13-8*q} ${5-8*q} M9 -8 L14 0 L13 5`);hands.setAttribute('d',`M${-13-8*q} ${5-8*q} h-3 M13 5 h2`);}
  else{pose.setAttribute('transform','');const elbowX=lerp(14,15,shock),elbowY=lerp(2,-10,shock),hx=lerp(10,5,shock),hy=lerp(10,-18,shock);arms.setAttribute('d',`M-9 -8 L${-elbowX} ${elbowY} L${-hx} ${hy} M9 -8 L${elbowX} ${elbowY} L${hx} ${hy}`);hands.setAttribute('d',`M${-hx} ${hy} l-1 -2 M${hx} ${hy} l1 -2`);}
  return;
 }
const sign=side===0?1:-1;const q=goalie?(t>=4350&&t<4950?Math.sin(Math.PI*clamp((t-4350)/600)):0):(t>=4600&&t<5250?Math.sin(Math.PI*clamp((t-4600)/650)):0);body.setAttribute('transform',`rotate(${sign*(goalie?-17:23)*q})`);let pose=e.querySelector('.r176-pose');if(!pose){pose=svg('g',{class:'r176-pose'});pose.append(svg('path',{class:'r176-limb',fill:'none',stroke:goalie?'#eee':color,'stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'}));e.append(pose);}const limb=pose.querySelector('.r176-limb');const celebrating=!goalie&&t>=7900&&t<20000;const upset=goalie&&t>=6800&&t<28500;const motion=q>.05||celebrating||upset;pose.setAttribute('display',motion?'inline':'none');pose.setAttribute('transform',`scale(${sign} 1)`);limb.setAttribute('d',goalie?(q>.05?'M-8 -7 L-16 -1 L-11 -5': 'M-8 -8 L-21 -16 M8 -8 L21 -16'):(q>.05?'M5 8 L10 10 L12 -5': 'M-8 -7 L-22 -14 M8 -7 L22 -14'));if(!goalie&&t>=10300&&t<11200){const jump=Math.sin(Math.PI*clamp((t-10300)/900))*12;body.setAttribute('transform',`translate(0 ${-jump})`);}}



// Goal 63 — PSG vs Chelsea: keeper parry, recovery, Dembele counter and low finish.
// Goal 64 — City press Real Madrid; Jesus steals from Varane and squares to Sterling.

const R189_T=[0,1800,3500,5000,6500,8000,11000,13000,14000,15300,17700,18400,24000,43400];
const R189_L=[[180,220],[180,220],[205,220],[245,230],[275,238],[350,245],[480,240],[575,235],[625,215],[645,230],[650,230],[650,230],[780,325],[780,325]];
const R189_B=[[290,340],[290,340],[300,340],[340,340],[370,340],[430,350],[530,355],[600,350],[650,350],[700,340],[750,330],[760,325],[850,385],[850,385]];
const R189_A=[R189_T.map(()=>[65,250]),...[[115,145],[120,210],[125,290],[130,350],[175,125],[185,290],[245,100],[270,390]].map(([x,y],i)=>R189_T.map(t=>[Math.min(820,x+Math.max(0,Math.min(t,18400)-3500)*(.022+i*.002)),y])),R189_L,R189_B].map(p=>p.map((v,i)=>[R189_T[i],...v]));
const R189_D=[[43,45],[120,190],[140,240],[155,290],[190,170],[210,320],[340,100],[390,260],[510,200],[580,345]].map(([x,y],i)=>R189_T.map(t=>[t,Math.min(860,x+Math.max(0,Math.min(t,18400)-3500)*(.025+i*.001)),y]));
R189_D[0]=[[0,43,45],[1800,43,45],[3500,65,70],[8000,220,100],[14000,400,130],[18400,540,150],[43400,560,150]];
R189_D[2]=[[0,140,240],[3500,180,230],[5000,237,244],[6500,265,251],[8000,328,255],[11000,435,260],[14000,550,270],[18400,660,280],[43400,690,280]];
R189_D[7]=[[0,390,260],[8000,440,260],[11000,520,250],[13000,585,250],[14000,615,236],[15300,660,260],[17700,715,280],[18400,735,280],[43400,750,280]];
function r189Frame(t){const A=R189_A.map(p=>r124At(p,t)),D=R189_D.map(p=>r124At(p,t)),k=r124At([[0,890,250],[17700,890,250],[18400,880,210],[43400,880,210]],t);const foot=(i,u)=>{const [x,y]=r124At(R189_A[i],u);return [x+9,y+12]},fly=(a,b,u,v,h=0)=>{const q=clamp((t-u)/(v-u));return [lerp(a[0],b[0],q),lerp(a[1],b[1],q)-h*Math.sin(Math.PI*q)]};let ball=t<1800?[50,50]:t<3500?fly([50,50],[145,235],1800,3500,35):t<5000?fly([145,235],foot(9,5000),3500,5000,15):t<14000?foot(9,t):t<15300?fly(foot(9,14000),foot(10,15300),14000,15300):t<17700?foot(10,t):t<18400?fly(foot(10,17700),[925,205],17700,18400,12):[925,205];return {A,D,k,ball,label:t<3500?'ركنية للبرازيل':t<5000?'تشتيت واستعادة الكرة':t<6500?'لوكاكو يحمي الكرة بجسمه':t<13000?'لوكاكو يقود المرتدة':t<14000?'لوكاكو يراوغ المدافع':t<15300?'تمريرة إلى دي بروين':t<17700?'دي بروين يهيئ الكرة':t<18400?'صاروخية من خارج المنطقة!':'هدف دي بروين!'};}
function r189Pose(e,t,idx,i){const u=t<18400?Math.min(20790,t+2000):20801+t-18400;r187Pose(e,u,idx,i===0?'ownKeeper':i===10?'scorer':'team');const body=e.querySelector('.r56-body');if(!body)return;const sign=idx===0?1:-1;if(i===9){const fall=smooth((t-14100)/850)*(1-smooth((t-18400)/3500));const shield=smooth((t-5000)/300)*(1-smooth((t-6500)/400));body.setAttribute('transform',`translate(0 ${7*fall}) rotate(${sign*(76*fall-14*shield)})`);}}

const R188_T=[0,1800,3200,5000,7000,8500,10000,11500,13000,14500,15000,18000,26000,46473];
const R188_S=[[205,170],[210,170],[235,165],[320,160],[410,170],[480,190],[565,225],[655,235],[745,235],[808,240],[835,240],[890,390],[865,420],[865,420]];
const r188Path=row=>row.map((p,i)=>[R188_T[i],...p]);
const R188_A=[r188Path(R188_T.map(()=>[65,250])),...[[115,110],[125,205],[125,290],[140,370],[185,115],[180,245],[190,330],[280,90],[310,345]].map(([x,y],i)=>r188Path(R188_T.map((t,j)=>[Math.min(850,x+Math.max(0,Math.min(t,15000)-3200)*(.025+i*.002)),y+(j>10?(j-10)*8:0)]))),r188Path(R188_S)];
const R188_D=[[[155,100],[160,110],[245,155],[300,145],[375,150],[435,165],[505,195],[590,200],[680,205],[760,215],[780,220],[810,220],[810,220],[810,220]],[[230,210],[225,190],[250,180],[340,175],[430,195],[465,215],[530,250],[620,260],[710,255],[780,265],[800,265],[820,270],[820,270],[820,270]],[[330,125],[330,125],[350,125],[385,130],[450,145],[505,165],[550,180],[620,190],[700,190],[775,205],[795,205],[820,205],[820,205],[820,205]],[[410,285],[410,285],[420,285],[450,285],[480,270],[520,255],[590,245],[640,255],[700,280],[765,285],[790,285],[820,285],[820,285],[820,285]],...[[125,250],[155,320],[210,390],[280,320],[350,75],[440,390]].map(([x,y],i)=>R188_T.map(t=>[Math.min(790,x+Math.max(0,Math.min(t,15000)-3200)*(.033+i*.001)),y]))].map(r188Path);
const R188_K=[[0,890,250],[13000,885,250],[14500,850,245],[15000,850,270],[46473,875,260]];
function r188Time(ms){return ms;}
function r188OldTime(ms){return ms<1900?ms*1800/1900:ms<5100?lerp(1800,3200,(ms-1900)/3200):ms<16400?lerp(3200,14500,(ms-5100)/11300):ms<16900?lerp(14500,15000,(ms-16400)/500):lerp(15000,26000,clamp((ms-16900)/12500));}
function r188Frame(ms){const t=r188OldTime(ms);const A=R188_A.map(p=>r124At(p,t)),D=R188_D.map(p=>r124At(p,t)),k=r124At(R188_K,t);let ball;if(t<1800){ball=[D[0][0]-9,D[0][1]+15];}else if(t<3200){const f=clamp((t-1800)/1400);ball=[lerp(151,244,f),lerp(125,180,f)-18*Math.sin(Math.PI*f)];}else if(t<14500){ball=[A[10][0]+9+3*Math.sin(t/110)*Math.sin(Math.PI*clamp((t-3200)/11300)),A[10][1]+15];}else if(t<15000){const f=clamp((t-14500)/500);ball=[lerp(817,911,f),lerp(255,225,f)];}else ball=[lerp(911,930,clamp((t-15000)/500)),225];return {A,D,k,ball,label:t<1800?'بيرنلي يهاجم':t<3200?'تشتيت الكرة نحو سون':t<7000?'سون ينطلق من نصف ملعبه':t<11500?'سون يتجاوز المدافعين':t<14500?'انفراد داخل المنطقة':t<15000?'تسديدة سون!':'هدف سون!'};}

const R187_T=[0,2200,4700,6800,9000,12000,14600,16800,18300,19100,19700,20200,20500,20800,23200,28500,43875];
const r187Paths=rows=>rows.map(row=>row.map((p,i)=>[R187_T[i],...p]));
const R187_A=r187Paths([
 [[60,250],[61,250],[62,248],[64,250],[62,250],[63,249],[65,250],[64,249],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[67,250],[65,250],[65,250]],
 [[358,100],[368,105],[376,113],[392,118],[398,115],[410,116],[423,125],[435,126],[443,128],[450,130],[455,135],[460,138],[465,140],[470,142],[500,146],[620,165],[510,155]],
 [[342,214],[350,218],[363,220],[375,220],[382,223],[390,225],[410,230],[420,230],[430,230],[437,235],[445,237],[451,240],[456,242],[460,244],[480,250],[590,275],[500,245]],
 [[349,320],[355,325],[366,328],[378,330],[390,333],[407,334],[420,335],[432,337],[440,340],[446,340],[452,341],[456,342],[460,344],[465,345],[490,350],[590,340],[500,330]],
 [[400,408],[410,405],[420,402],[432,399],[444,397],[461,390],[480,389],[493,389],[505,389],[511,388],[516,388],[521,388],[525,388],[530,387],[564,382],[670,365],[545,397]],
 [[510,113],[525,118],[550,123],[568,125],[579,132],[590,139],[605,145],[622,147],[635,149],[646,154],[655,158],[664,160],[670,165],[677,166],[712,185],[790,234],[660,143]],
 [[500,280],[510,282],[524,285],[539,282],[550,279],[561,272],[580,268],[598,262],[614,259],[626,256],[634,253],[642,250],[650,248],[657,247],[700,245],[810,280],[630,277]],
 [[575,378],[589,373],[605,370],[618,369],[632,363],[650,355],[670,346],[680,341],[692,337],[701,335],[709,332],[718,330],[725,328],[732,325],[760,330],[822,295],[684,365]],
 [[640,220],[660,219],[675,224],[686,219],[698,218],[720,220],[740,217],[756,214],[768,214],[777,217],[782,220],[788,224],[790,225],[794,225],[827,239],[847,263],[790,220]],
 [[704,146],[723,153],[739,169],[751,145],[772,120],[781,116],[797,115],[818,126],[846,146],[856,154],[864,160],[870,168],[874,172],[878,176],[860,233],[843,267],[797,177]],
 [[690,300],[707,300],[727,295],[745,288],[757,283],[770,280],[786,278],[799,276],[815,274],[827,270],[836,265],[849,251],[852,246],[856,242],[862,269],[854,284],[797,277]]
]);
const R187_D=r187Paths([
 [[670,164],[692,164],[715,166],[720,169],[725,172],[730,174],[731,172],[739,175],[744,179],[748,181],[752,184],[756,186],[760,188],[764,190],[770,193],[755,207],[726,194]],
 [[740,307],[770,305],[802,304],[825,302],[836,301],[842,303],[847,307],[850,311],[856,309],[864,306],[878,293],[897,277],[903,260],[908,249],[905,249],[894,269],[846,306]],
 [[820,118],[832,120],[849,116],[860,112],[875,110],[867,116],[858,117],[851,122],[856,144],[869,151],[878,161],[884,170],[885,174],[886,177],[887,178],[879,187],[856,176]],
 [[725,410],[736,411],[744,409],[750,406],[755,405],[760,406],[762,405],[768,403],[773,398],[777,393],[782,390],[785,388],[789,387],[792,385],[799,381],[787,380],[760,405]],
 [[590,260],[603,260],[612,257],[619,257],[627,258],[635,259],[642,260],[649,262],[656,265],[662,267],[669,268],[675,271],[680,273],[685,275],[690,277],[680,280],[660,280]],
 [[605,79],[615,83],[626,87],[635,90],[644,93],[652,95],[660,97],[665,99],[670,101],[675,103],[680,105],[685,107],[690,109],[695,111],[700,113],[685,115],[658,112]],
 [[550,165],[560,168],[570,169],[580,171],[590,172],[600,174],[610,176],[620,179],[630,180],[635,182],[640,184],[645,186],[650,188],[655,190],[660,191],[650,192],[620,191]],
 [[540,355],[550,357],[560,359],[570,361],[580,362],[590,363],[600,364],[610,365],[620,366],[625,367],[630,368],[635,369],[640,370],[645,371],[650,372],[640,372],[611,363]],
 [[475,220],[481,222],[488,224],[495,226],[502,228],[509,230],[516,232],[523,234],[530,236],[535,237],[540,238],[545,239],[550,240],[555,241],[560,242],[550,243],[523,244]],
 [[460,315],[468,317],[476,319],[484,321],[492,323],[500,325],[508,327],[516,329],[524,331],[529,332],[534,333],[539,334],[544,335],[549,336],[554,337],[544,338],[515,337]]
]);
const R187_K=[[0,882,250],[2200,869,242],[4700,883,245],[6800,880,250],[9000,868,240],[12000,873,255],[14600,878,245],[16800,876,235],[18300,888,220],[19100,885,214],[19700,879,218],[20200,876,224],[20500,878,235],[20800,887,230],[23200,888,240],[28500,890,250],[43875,886,250]];
function r187Time(ms){return ms<43875?ms:ms<48375?lerp(16800,21100,clamp((ms-43875)/4500)):lerp(19100,21200,clamp((ms-48375)/3500));}
function r187Frame(t){
 const at=(p,u=t)=>r124At(p,u),a=(i,u)=>{const [x,y]=at(R187_A[i],u);return [x+9,y+15]},d=(i,u)=>{const [x,y]=at(R187_D[i],u);return [x-9,y+15]},k=u=>{const [x,y]=at(R187_K,u);return [x-9,y+14]},fly=(p,q,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(p[0],q[0],f),lerp(p[1],q[1],f)-h*Math.sin(Math.PI*f)]};
 const A=R187_A.map(p=>at(p)),D=R187_D.map(p=>at(p));let ball;
 // Play out of defence: return to keeper, switch to the opposite centre-back, recycle again.
 if(t<1100)ball=d(0,t);else if(t<2200)ball=fly(d(0,1100),k(2200),1100,2200);else if(t<2800)ball=k(t);else if(t<4700)ball=fly(k(2800),d(1,4700),2800,4700);else if(t<5300)ball=d(1,t);else if(t<6800)ball=fly(d(1,5300),d(2,6800),5300,6800);else if(t<7850)ball=d(2,t);else if(t<9000)ball=fly(d(2,7850),k(9000),7850,9000);else if(t<10400)ball=k(t);else if(t<12000)ball=fly(k(10400),d(1,12000),10400,12000);else if(t<13100)ball=d(1,t);else if(t<14600)ball=fly(d(1,13100),k(14600),13100,14600);else if(t<15300)ball=k(t);else if(t<16800)ball=fly(k(15300),d(2,16800),15300,16800);else if(t<19100)ball=d(2,t);else if(t<19700)ball=fly(d(2,19100),a(9,19700),19100,19700);else if(t<19900)ball=a(9,t);else if(t<20200)ball=fly(a(9,19900),a(10,20200),19900,20200);else if(t<20500)ball=a(10,t);else if(t<20800)ball=fly(a(10,20500),[911,269],20500,20800);else ball=[lerp(911,930,smooth((t-20800)/550)),269];
 const label=t<5300?'ريال مدريد يبني من الخلف والسيتي يضغط':t<15300?'تدوير بين المدافعين والحارس تحت الضغط':t<19100?'فاران يستلم قرب خط المرمى وجيسوس يضغط':t<19700?'جيسوس يفتك الكرة من فاران!':t<20200?'جيسوس يمرر أرضية لستيرلينغ':t<20500?'ستيرلينغ يستعد للتسديد':t<20800?'تسديدة ومحاولة إنقاذ على الخط!':t<23200?'هدف ستيرلينغ!':t<28500?'احتفال ستيرلينغ مع جيسوس وزملائه':'حسرة فاران بعد الخطأ';
 return {A,D,k:at(R187_K),ball,label};
}
function r187Pose(e,t,side,role){const b=e.querySelector('.r56-body');if(!b)return;const p=b.children,sign=side===0?1:-1;const pulse=(a,m,z)=>smooth((t-a)/(m-a))*(1-smooth((t-m)/(z-m)));const shot=role==='scorer'?pulse(20250,20500,20900):role==='jesus'?pulse(19700,19900,20200):0,fall=role==='line'?pulse(20500,21100,24500):0,cheer=['scorer','jesus','team'].includes(role)&&t>20800&&t<31000;const sad=role==='varane'&&t>20800;const gait=(t<20800?2.8:cheer?2.6:0.7)*Math.sin(t/120+ (role==='scorer'?1:0))*(1-fall);b.setAttribute('transform',`translate(0 ${7*fall}) rotate(${sign*(70*fall-12*shot+(sad?8:0))})`);p[0].setAttribute('d',`M-5 6L${-7-gait} 15L${-8-gait} 20 M5 6L${7+gait+sign*8*shot} ${15-4*shot}L${8+gait+sign*14*shot} ${20-7*shot}`);p[1].setAttribute('d',`M${-7-gait} 13L${-8-gait} 19 M${7+gait+sign*8*shot} ${13-4*shot}L${8+gait+sign*14*shot} ${19-7*shot}`);p[2].setAttribute('d',`M${-8-gait} 20h-4 M${8+gait+sign*14*shot} ${20-7*shot}h4`);p[4].setAttribute('d',sad?'M-9 -8L-17 -13L-9 -23 M9 -8L17 -13L9 -23':cheer?'M-9 -8L-20 -14L-25 -19 M9 -8L20 -14L25 -19':'M-9 -8L-13 1L-11 7 M9 -8L13 1L11 7');}

const R186_T=[0,1800,3200,5000,7000,9000,11000,13000,14500,15500,16400,17000,19500,25000,32367];
const r186Paths=rows=>rows.map(row=>row.map((p,i)=>[R186_T[i],...p]));
const R186_A=r186Paths([
 [[62,250],[68,244],[103,231],[75,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[78,250],[90,245],[75,250]],
 [[128,127],[142,115],[135,122],[165,135],[222,125],[280,128],[335,125],[405,125],[455,125],[488,130],[520,133],[540,135],[600,139],[735,205],[840,390]],
 [[111,220],[122,224],[120,233],[163,222],[220,220],[285,216],[350,217],[430,217],[480,220],[520,222],[550,223],[570,225],[640,227],[765,260],[865,398]],
 [[126,270],[135,268],[142,263],[180,267],[236,267],[310,263],[385,265],[464,266],[510,267],[550,270],[582,270],[602,270],[680,272],[795,298],[842,417]],
 [[163,320],[158,312],[146,301],[190,307],[250,320],[325,326],[402,332],[480,335],[534,338],[574,340],[611,342],[630,343],[705,348],[815,365],[880,422]],
 [[175,175],[167,167],[165,172],[195,178],[260,175],[341,165],[420,155],[505,148],[556,145],[600,145],[642,145],[660,145],[735,148],[815,256],[855,390]],
 [[179,247],[172,240],[161,237],[211,243],[274,251],[350,253],[425,250],[510,243],[564,236],[610,235],[651,236],[670,236],[743,248],[825,304],[868,404]],
 [[220,278],[207,270],[193,263],[245,258],[307,251],[378,246],[458,245],[539,250],[598,255],[640,258],[678,260],[695,260],[767,270],[832,350],[887,406]],
 [[248,170],[242,168],[233,165],[280,168],[335,157],[425,148],[522,139],[630,142],[720,159],[755,175],[781,185],[802,195],[852,230],[870,355],[895,395]],
 [[240,355],[231,350],[221,345],[270,348],[340,352],[420,366],[502,378],[580,380],[630,380],[674,379],[711,378],[730,378],[790,379],[840,398],[856,435]],
 [[312,281],[302,278],[294,270],[325,268],[385,270],[491,278],[600,285],[704,291],[765,310],[782,326],[811,320],[830,316],[884,435],[891,445],[895,426]]
]);
const R186_D=r186Paths([
 [[125,72],[113,80],[115,92],[155,100],[216,115],[290,118],[365,120],[435,130],[485,140],[525,145],[560,147],[580,150],[620,152],[650,150],[675,148]],
 [[138,209],[123,212],[125,219],[160,228],[210,229],[285,231],[350,231],[415,231],[470,230],[505,228],[540,228],[560,226],[602,226],[625,229],[650,230]],
 [[156,261],[148,250],[137,245],[177,251],[228,252],[302,254],[380,256],[451,258],[503,260],[538,262],[571,265],[591,266],[625,264],[655,267],[680,270]],
 [[180,314],[172,301],[160,297],[195,300],[248,311],[320,318],[394,324],[467,330],[520,334],[557,335],[592,335],[610,335],[650,337],[680,338],[710,338]],
 [[210,141],[198,150],[191,155],[235,161],[287,172],[360,175],[432,177],[505,175],[560,175],[600,175],[635,175],[652,175],[690,175],[720,180],[750,182]],
 [[220,225],[211,215],[200,218],[238,225],[297,231],[367,228],[439,224],[515,220],[570,216],[607,214],[645,211],[662,211],[700,211],[735,212],[760,213]],
 [[250,330],[238,325],[225,323],[264,318],[318,320],[390,330],[465,338],[540,344],[592,344],[630,344],[669,344],[690,344],[720,344],[751,344],[780,345]],
 [[311,188],[303,185],[290,185],[318,181],[365,179],[445,170],[540,158],[633,152],[722,165],[772,183],[799,199],[817,207],[827,210],[830,214],[827,216]],
 [[411,260],[400,261],[386,263],[400,267],[442,260],[520,258],[614,258],[713,261],[773,275],[795,284],[810,297],[825,291],[842,285],[850,280],[846,278]],
 [[445,340],[430,337],[418,332],[424,325],[454,322],[530,320],[624,316],[712,318],[758,327],[771,337],[802,331],[818,332],[818,332],[829,334],[836,332]]
]);
const R186_K=[[0,892,250],[12500,892,250],[14500,882,253],[15500,875,260],[16400,866,262],[17000,878,242],[18100,880,242],[22000,884,248],[32367,887,250]];
function r186Time(ms){return ms<32367?ms:ms<38367?lerp(2500,17300,clamp((ms-32367)/6000)):lerp(14500,17600,clamp((ms-38367)/4000));}
function r186Frame(t){
 const S=R186_DEMBELE.shot,G=R186_DEMBELE.goal,at=(p,u=t)=>r124At(p,u),a=(i,u)=>{const [x,y]=at(R186_A[i],u);return [x+9,y+15]},d=(i,u)=>{const [x,y]=at(R186_D[i],u);return [x-9,y+15]},save=()=>{const [x,y]=at(R186_A[0],3200);return [x+12,y-9]},fly=(p,q,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(p[0],q[0],f),lerp(p[1],q[1],f)-h*Math.sin(Math.PI*f)]};
 const A=R186_A.map(p=>at(p)),D=R186_D.map(p=>at(p));let ball;
 if(t<1800)ball=d(0,t);
 else if(t<2650)ball=fly(d(0,1800),d(1,2650),1800,2650,25);
 else if(t<3200)ball=fly(d(1,2650),save(),2650,3200,8);
 else if(t<4250)ball=fly(save(),a(6,4250),3200,4250,10);
 else if(t<5000)ball=a(6,t);
 else if(t<5800)ball=fly(a(6,5000),a(7,5800),5000,5800,0);
 else if(t<6500)ball=a(7,t);
 else if(t<7000)ball=fly(a(7,6500),a(10,7000),6500,7000,0);
 else if(t<S)ball=a(10,t);
 else if(t<G)ball=fly(a(10,S),[910,222],S,G,5);
 else ball=[lerp(910,929,smooth((t-G)/450)),lerp(222,228,smooth((t-G)/450))];
 const label=t<1800?'تشيلسي يهاجم من الطرف':t<2650?'عرضية داخل منطقة باريس':t<3200?'تسديدة خطيرة للخصم':t<4250?'الحارس يتصدى والكرة ترتد':t<6500?'باريس يستعيد الكرة ويبدأ المرتدة':t<7000?'تمريرة إلى ديمبيلي':t<14500?'ديمبيلي ينطلق بسرعة والمدافعان يلاحقانه':t<S?'ديمبيلي يغيّر اتجاهه داخل المنطقة':t<G?'تسديدة ديمبيلي رغم التدخل!':t<19500?'هدف ديمبيلي!':'انزلاق على الركبتين واحتفال الزملاء';return {A,D,k:at(R186_K),ball,label};
}
function r186Pose(e,t,side,role){const b=e.querySelector('.r56-body');if(!b)return;const p=b.children,sign=side===0?1:-1,S=16400,G=17000;
 const pulse=(a,m,z)=>smooth((t-a)/(m-a))*(1-smooth((t-m)/(z-m)));
 const arms=(d)=>p[4].setAttribute('d',d),normal='M-9 -8L-13 1L-11 7 M9 -8L13 1L11 7',raised='M-9 -8L-20 -14L-25 -19 M9 -8L20 -14L25 -19';
 if(role==='ownKeeper'||role==='keeper'){const dive=role==='ownKeeper'?pulse(2700,3200,4300):smooth((t-S)/450)*(1-smooth((t-19000)/1700));b.setAttribute('transform',`translate(0 ${6*dive}) rotate(${sign*(role==='ownKeeper'?72:-72)*dive})`);arms(dive>.12?'M-9 -8L-21 -15L-25 -19 M9 -8L20 -16L27 -20':role==='ownKeeper'&&t>G+1100?raised:normal);return;}
 const scorer=role==='scorer',isDef=role==='defender'||role==='tackler',shot=scorer?pulse(16000,S,16800):0,fall=role==='tackler'?smooth((t-16100)/600)*(1-smooth((t-19500)/1800)):0,slide=scorer?pulse(20200,22000,23200):0,cheer=!isDef&&t>G+400;const gait=(t<G?4.8:t<25000?3:1.4)*Math.sin(t/102+(isDef?2:0))*(1-fall)*(1-slide);
 b.setAttribute('transform',`translate(0 ${8*slide+6*fall}) rotate(${sign*(-14*shot+70*fall-12*slide)})`);
 p[0].setAttribute('d',`M-5 6L${-7-gait} ${15-4*slide}L${-8-gait-4*slide} ${20-6*slide} M5 6L${7+gait+sign*9*shot} ${15-5*shot-5*slide}L${8+gait+sign*14*shot} ${20-8*shot-6*slide}`);
 p[1].setAttribute('d',`M${-7-gait} ${13-4*slide}L${-8-gait-4*slide} ${19-6*slide} M${7+gait+sign*9*shot} ${13-5*shot-5*slide}L${8+gait+sign*14*shot} ${19-8*shot-6*slide}`);
 p[2].setAttribute('d',`M${-8-gait-4*slide} ${20-6*slide}h-4 M${8+gait+sign*14*shot} ${20-8*shot-6*slide}h4`);
 arms(cheer?(scorer&&t<21000?'M-9 -8L-23 -8L-29 -10 M9 -8L23 -8L29 -10':raised):normal);
}

// Goal 62 — Liverpool vs Brentford, corner clearance and Jota–Diaz counter.
const R185_T=[0,1600,2800,4100,4900,5600,7000,8500,9400,11000,12500,13000,13500,15000,18000];
const r185Paths=rows=>rows.map(row=>row.map((p,i)=>[R185_T[i],...p]));
const R185_A=r185Paths([
 [[65,250],[60,250],[63,250],[65,250],[65,250],[66,250],[66,250],[66,250],[66,250],[66,250],[66,250],[66,250],[66,250],[66,250],[66,250]],
 [[86,202],[91,211],[113,207],[160,190],[183,185],[220,181],[294,175],[356,173],[400,172],[468,170],[530,165],[550,165],[565,165],[610,160],[655,160]],
 [[92,277],[90,268],[125,268],[158,267],[180,267],[213,263],[278,265],[348,271],[386,280],[453,282],[518,284],[539,286],[550,286],[596,290],[645,290]],
 [[112,232],[109,224],[142,222],[180,222],[189,224],[204,224],[265,220],[320,225],[358,230],[419,238],[479,245],[500,245],[520,245],[570,245],[610,245]],
 [[120,318],[118,309],[150,309],[187,315],[210,315],[250,320],[322,330],[394,338],[436,340],[502,342],[570,345],[588,345],[605,345],[670,350],[730,355]],
 [[132,163],[124,168],[153,164],[187,158],[220,152],[258,147],[315,130],[380,115],[420,107],[480,95],[543,92],[565,93],[580,94],[645,99],[690,105]],
 [[155,293],[148,290],[180,289],[224,280],[245,272],[267,268],[345,268],[410,272],[445,270],[505,270],[568,270],[588,270],[605,272],[665,278],[715,280]],
 [[170,337],[163,326],[208,322],[265,302],[271,294],[291,290],[355,290],[432,283],[471,280],[540,275],[610,274],[630,275],[650,275],[720,278],[775,280]],
 [[203,240],[200,240],[222,230],[265,244],[290,245],[314,251],[396,260],[490,255],[543,248],[629,246],[719,239],[743,240],[761,240],[815,250],[865,280]],
 [[115,366],[123,352],[148,350],[188,358],[219,365],[260,373],[325,391],[402,399],[450,402],[520,401],[585,400],[605,398],[620,396],[680,390],[735,380]],
 [[172,130],[170,131],[190,129],[235,124],[269,118],[312,113],[400,125],[492,150],[555,154],[665,158],[766,164],[798,177],[819,182],[860,98],[877,65]]
]);
const R185_D=r185Paths([
 [[50,448],[58,420],[96,400],[150,398],[185,395],[220,390],[290,386],[350,390],[390,390],[460,388],[525,380],[548,378],[560,375],[610,370],[630,365]],
 [[80,220],[88,225],[108,229],[150,236],[190,244],[232,251],[300,250],[375,252],[414,255],[480,258],[550,260],[570,262],[588,263],[640,264],[675,264]],
 [[94,280],[103,271],[132,274],[160,282],[198,289],[238,299],[300,312],[369,325],[408,334],[475,341],[545,342],[565,342],[580,342],[633,340],[661,340]],
 [[115,184],[113,183],[143,180],[183,172],[216,175],[254,173],[320,170],[390,167],[430,166],[500,167],[570,170],[591,171],[607,171],[657,171],[690,171]],
 [[130,249],[124,239],[160,235],[219,245],[262,247],[280,249],[345,247],[409,241],[446,242],[510,239],[581,237],[601,236],[620,236],[664,235],[699,234]],
 [[142,320],[139,315],[169,315],[215,318],[248,320],[280,320],[345,323],[410,326],[448,329],[513,329],[585,330],[605,330],[621,330],[665,332],[700,330]],
 [[239,249],[235,247],[254,243],[266,247],[282,255],[286,263],[355,260],[425,260],[468,260],[540,259],[615,253],[637,252],[651,253],[700,250],[735,250]],
 [[305,365],[305,364],[310,362],[330,350],[350,344],[379,332],[446,315],[516,295],[557,286],[631,276],[707,270],[729,267],[745,266],[780,269],[800,280]],
 [[371,175],[370,175],[376,170],[393,165],[417,158],[439,149],[485,145],[530,165],[563,176],[674,181],[771,187],[791,198],[803,202],[825,203],[832,207]],
 [[405,270],[405,270],[405,267],[424,257],[448,250],[469,245],[500,248],[548,246],[578,250],[650,254],[726,254],[750,252],[766,250],[804,250],[813,250]]
]);
const R185_K=[[0,892,250],[9400,892,250],[11000,887,248],[12500,856,227],[13000,841,224],[13500,847,226],[14200,847,230],[15500,867,240],[18000,880,248]];
function r185Time(ms){return ms<18000?ms:ms<32000?lerp(0,15000,clamp((ms-18000)/14000)):lerp(11200,14500,clamp((ms-32000)/6700));}
function r185Frame(t){
 const S=R185_DIAZ.shot,G=R185_DIAZ.goal,at=(p,u=t)=>r124At(p,u),foot=(p,i,u)=>{const [x,y]=at(p[i],u);return [x+(p===R185_A?9:-9),y+15];},a=(i,u)=>foot(R185_A,i,u),d=(i,u)=>foot(R185_D,i,u),fly=(p,q,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(p[0],q[0],f),lerp(p[1],q[1],f)-h*Math.sin(Math.PI*f)];};
 const A=R185_A.map((p,i)=>{let [x,y]=at(p);if(i>0&&i!==10&&t>G+1100){const f=smooth((t-G-1100-i*180)/6500),z=at(R185_A[10]),ang=i*2.399;x=lerp(x,z[0]+Math.cos(ang)*42,f);y=lerp(y,z[1]+Math.sin(ang)*27,f);}return [x,y];});
 const D=R185_D.map(p=>at(p));
 let ball;
 if(t<1600)ball=fly(d(0,0),a(2,1600),0,1600,32);
 else if(t<2800)ball=fly(a(2,1600),d(6,2800),1600,2800,16);
 else if(t<4100)ball=d(6,t);
 else if(t<4900)ball=fly(d(6,4100),a(8,4900),4100,4900,0);
 else if(t<8500)ball=a(8,t);
 else if(t<9400)ball=fly(a(8,8500),a(10,9400),8500,9400,0);
 else if(t<S)ball=a(10,t);
 else if(t<G)ball=fly(a(10,S),[910,218],S,G,16);
 else ball=[lerp(910,930,smooth((t-G)/500)),lerp(218,230,smooth((t-G)/500))];
 const label=t<1600?'ركنية برينتفورد وزحام داخل منطقة ليفربول':t<2800?'الدفاع يشتت الركنية':t<4100?'الخصم يحاول استعادة الكرة خارج المنطقة':t<4900?'التحام وافتكاك الكرة':t<8500?'جوتا يقود المرتدة من نصف ملعبه':t<9400?'تمريرة بينية نحو دياز':t<S?'دياز ينطلق والمدافع يطارده داخل المنطقة':t<G?'تسديدة دياز!':t<16000?'هدف لويس دياز!':'احتفال دياز وزملائه';
 return {A,D,k:at(R185_K),ball,label};
}
function r185Pose(e,t,side,role){const b=e.querySelector('.r56-body');if(!b)return;const p=b.children,sign=side===0?1:-1,S=13000,G=13500;
 const pulse=(a,m,z)=>smooth((t-a)/(m-a))*(1-smooth((t-m)/(z-m)));
 if(role==='keeper'){const dive=smooth((t-S)/350)*(1-smooth((t-15000)/1400));b.setAttribute('transform',`translate(0 ${6*dive}) rotate(${sign*-72*dive})`);p[4].setAttribute('d',dive>.15?'M-9 -8L-21 -15L-25 -19 M9 -8L20 -16L27 -20':'M-9 -8L-13 1L-11 7 M9 -8L13 1L11 7');return;}
 const cheer=role!=='defender'&&role!=='duel'&&t>G+400,shot=role==='scorer'?pulse(12700,S,13350):0,pass=role==='jota'?pulse(8250,8500,8900):0,fall=role==='duel'?pulse(4100,4470,5300):0,run=t<G?1:.65,gait=4*Math.sin(t/105+(role==='defender'?2:0))*run,leg=shot+pass;
 b.setAttribute('transform',`rotate(${sign*(-12*leg+65*fall)})`);
 p[0].setAttribute('d',`M-5 6L${-7-gait} 15L${-8-gait} 20 M5 6L${7+gait+sign*9*leg} ${15-5*leg}L${8+gait+sign*14*leg} ${20-8*leg}`);
 p[1].setAttribute('d',`M${-7-gait} 13L${-8-gait} 19 M${7+gait+sign*9*leg} ${13-5*leg}L${8+gait+sign*14*leg} ${19-8*leg}`);
 p[2].setAttribute('d',`M${-8-gait} 20h-4 M${8+gait+sign*14*leg} ${20-8*leg}h4`);
 p[4].setAttribute('d',cheer?'M-9 -8L-20 -14L-25 -19 M9 -8L20 -14L25 -19':'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');
}

// Goal 61 — England vs Senegal: attack against England, clearance, recovery, Bellingham–Foden–Kane.
const R184_A=[
 [[0,65,250],[4000,64,250],[5800,66,250],[8000,66,250],[11000,69,250],[14000,72,250],[15000,73,250],[16600,75,250],[18000,75,250],[18450,75,250]],
 [[0,133,112],[4000,135,128],[5800,158,118],[8000,190,110],[11000,280,100],[14000,405,90],[15000,445,87],[16600,510,90],[18000,565,91],[18450,580,92]],
 [[0,121,180],[4000,120,195],[5800,148,198],[8000,192,198],[11000,258,195],[14000,327,187],[15000,345,185],[16600,375,180],[18000,400,180],[18450,408,180]],
 [[0,130,280],[4000,136,282],[4800,151,267],[5800,173,255],[8000,208,260],[11000,267,270],[14000,332,275],[15000,348,277],[16600,380,280],[18000,400,280],[18450,410,280]],
 [[0,158,355],[4000,153,365],[5800,170,350],[8000,210,345],[11000,275,347],[14000,360,340],[15000,390,335],[16600,440,332],[18000,487,340],[18450,500,340]],
 [[0,211,325],[4000,206,326],[5800,230,325],[8000,246,315],[11000,330,310],[14000,436,331],[15000,466,337],[16600,520,342],[18000,584,344],[18450,600,344]],
 [[0,147,85],[4000,153,100],[5800,175,91],[8000,205,92],[11000,300,91],[14000,415,119],[15000,460,120],[16600,530,105],[18000,599,105],[18450,616,105]],
 [[0,220,255],[4000,220,246],[5800,235,245],[7150,249,259],[8000,267,252],[11000,390,260],[14000,519,280],[15000,567,280],[16600,640,286],[18000,697,285],[18450,708,285]],
 [[0,240,123],[4000,245,127],[5800,262,125],[8000,286,120],[11000,410,133],[14000,585,143],[15000,637,146],[16600,730,148],[18000,784,153],[18450,798,155]],
 [[0,166,414],[4000,165,407],[5800,188,400],[8000,235,414],[11000,320,423],[14000,405,422],[15000,445,417],[16600,505,412],[18000,563,409],[18450,577,408]],
 [[0,320,294],[4000,318,290],[5800,332,289],[8000,359,285],[11000,455,269],[14000,582,268],[15000,640,283],[16600,740,309],[18000,802,322],[18450,818,320],[20500,880,335],[24000,890,424],[26500,865,445],[34333,855,430]]
];
const R184_D=[
 [[0,166,436],[4000,151,431],[5800,179,416],[8000,239,411],[11000,300,405],[14000,370,375],[15000,407,363],[16600,463,356],[18000,522,350],[18450,535,350]],
 [[0,108,286],[4000,108,286],[5800,155,275],[8000,207,271],[11000,315,276],[14000,476,277],[15000,520,281],[16600,574,278],[18000,625,276],[18450,638,276]],
 [[0,140,236],[4000,136,231],[5800,178,220],[8000,240,210],[11000,365,223],[14000,507,217],[15000,550,232],[16600,614,236],[18000,665,235],[18450,679,235]],
 [[0,134,157],[4000,132,157],[5800,167,153],[8000,205,136],[11000,285,112],[14000,410,108],[15000,454,114],[16600,524,123],[18000,584,133],[18450,599,134]],
 [[0,226,250],[4000,231,242],[5800,263,243],[7150,252,244],[8000,253,248],[11000,373,270],[14000,485,290],[15000,532,294],[16600,590,291],[18000,651,292],[18450,664,292]],
 [[0,173,111],[4000,170,111],[5800,215,112],[8000,248,115],[11000,332,127],[14000,455,133],[15000,500,134],[16600,573,141],[18000,643,145],[18450,659,145]],
 [[0,311,407],[4000,310,405],[5800,311,399],[8000,320,392],[11000,385,369],[14000,497,365],[15000,533,361],[16600,594,366],[18000,655,370],[18450,671,370]],
 [[0,430,299],[4000,428,298],[5800,425,297],[8000,438,289],[11000,485,277],[14000,547,304],[15000,600,306],[16600,708,317],[18000,779,332],[18450,798,336]],
 [[0,473,173],[4000,470,170],[5800,466,170],[8000,470,170],[11000,528,165],[14000,636,173],[15000,674,177],[16600,754,177],[18000,810,180],[18450,824,182]],
 [[0,490,355],[4000,488,350],[5800,485,347],[8000,484,345],[11000,490,345],[14000,522,341],[15000,553,339],[16600,609,343],[18000,680,347],[18450,695,349]]
];
const R184_K=[[0,890,250],[14000,888,250],[15000,881,250],[16600,859,253],[18000,850,271],[18450,855,286],[19100,855,290],[22000,875,272],[34333,888,250]];
function r184Time(ms){return ms<34333?ms:ms<39333?lerp(6500,19300,clamp((ms-34333)/5000)):lerp(14900,19300,clamp((ms-39333)/5000));}
function r184Frame(t){
 const S=R184_KANE.shot,G=R184_KANE.goal,at=(p,u=t)=>r124At(p,u),foot=(p,i,u)=>{const [x,y]=at(p[i],u);return [x+(p===R184_A?9:-9),y+15];},a=(i,u)=>foot(R184_A,i,u),d=(i,u)=>foot(R184_D,i,u),fly=(p,q,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(p[0],q[0],f),lerp(p[1],q[1],f)-h*Math.sin(Math.PI*f)];};
 const A=R184_A.map((p,i)=>{let [x,y]=at(p);if(i>0&&i!==10&&t>G+1300){const f=smooth((t-G-1300-i*175)/7600),z=at(R184_A[10]),ang=i*2.399;x=lerp(x,z[0]+Math.cos(ang)*42,f);y=lerp(y,z[1]+Math.sin(ang)*28,f);}return [x,y];});
 const D=R184_D.map((p,i)=>{const [x,y]=at(p),f=smooth((t-G-700-i*150)/9000);return [x-55*f,y+(i%3-1)*14*f];});
 let ball;
 if(t<3900)ball=d(0,t);else if(t<4800)ball=fly(d(0,3900),a(3,4800),3900,4800,37);
 else if(t<6100)ball=fly(a(3,4800),d(4,6100),4800,6100,22);
 else if(t<7150)ball=d(4,t);else if(t<7750)ball=fly(d(4,7150),a(7,7750),7150,7750,0);
 else if(t<14050)ball=a(7,t);else if(t<15000)ball=fly(a(7,14050),a(8,15000),14050,15000,1);
 else if(t<15550)ball=a(8,t);else if(t<16400)ball=fly(a(8,15550),a(10,16400),15550,16400,0);
 else if(t<S)ball=a(10,t);else if(t<G)ball=fly(a(10,S),[910,228],S,G,7);
 else ball=[lerp(910,930,smooth((t-G)/500)),lerp(228,236,smooth((t-G)/500))];
 const label=t<3900?'السنغال تهاجم من الطرف أمام منطقة إنجلترا':t<4800?'عرضية أمام المرمى':t<6100?'الدفاع يبعد الكرة إلى خارج المنطقة':t<7150?'السنغال تحاول استعادة الكرة':t<7750?'بيلينغهام يفتك الكرة تحت الضغط!':t<14050?'بيلينغهام ينطلق من أمام منطقته ويخترق دائرة المنتصف':t<15550?'بيلينغهام يمرر لفودين على اليسار':t<16400?'فودين يرسل لكين في المساحة على اليمين':t<S?'كين داخل المنطقة والمدافع يطارده من الخلف':t<G?'تسديدة قوية!':t<22000?'هدف هاري كين!':t<27000?'كين يقفز ويحتفل عند الراية':'احتفال جماعي مع الزملاء';
 return {A,D,k:at(R184_K),ball,label};
}
function r184Pose(e,t,side,role){const b=e.querySelector('.r56-body');if(!b)return;const p=b.children,sign=side===0?1:-1,S=18000,G=18450;
 const pulse=(a,m,z)=>smooth((t-a)/(m-a))*(1-smooth((t-m)/(z-m)));
 if(role==='keeper'){const dive=smooth((t-S)/420)*(1-smooth((t-20400)/1300));b.setAttribute('transform',`translate(0 ${6*dive}) rotate(${sign*75*dive})`);p[4].setAttribute('d',dive>.15?'M-9 -8L-21 -15L-25 -19 M9 -8L20 -16L27 -20':t>G?'M-9 -8L-13 0L-12 8 M9 -8L13 0L12 8':'M-9 -8L-13 1L-11 7 M9 -8L13 1L11 7');return;}
 const cheer=role!=='defender'&&t>G+500,shot=role==='scorer'?pulse(17650,S,18400):0,jump=role==='scorer'?pulse(22800,23500,24200):0,pass=role==='foden'?pulse(15250,15550,15900):role==='bellingham'?pulse(13800,14050,14400):0,run=t<G?1:t<26500?.7:.15,gait=4*Math.sin(t/105+(role==='defender'?2:0))*run,leg=shot+pass;
 b.setAttribute('transform',`translate(0 ${-12*jump}) rotate(${sign*(-12*leg)})`);
 p[0].setAttribute('d',`M-5 6L${-7-gait} 15L${-8-gait} 20 M5 6L${7+gait+sign*9*leg} ${15-5*leg}L${8+gait+sign*14*leg} ${20-8*leg}`);
 p[1].setAttribute('d',`M${-7-gait} 13L${-8-gait} 19 M${7+gait+sign*9*leg} ${13-5*leg}L${8+gait+sign*14*leg} ${19-8*leg}`);
 p[2].setAttribute('d',`M${-8-gait} 20h-4 M${8+gait+sign*14*leg} ${20-8*leg}h4`);
 p[4].setAttribute('d',cheer?'M-9 -8L-20 -14L-25 -19 M9 -8L20 -14L25 -19':'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');
}

// Goal 60 — Napoli vs Roma: possession, left-side combination, cross, chest/thigh/volley.
const R183_A=[
 [[0,65,250],[10000,72,250],[17600,80,250],[42500,83,250]],
 [[0,350,100],[4000,445,104],[9000,512,108],[17600,570,112]],
 [[0,400,215],[4000,465,220],[9000,530,228],[17600,590,230]],
 [[0,380,335],[4000,465,330],[9000,515,327],[17600,585,322]],
 [[0,505,435],[4000,545,430],[9000,605,424],[17600,680,410]],
 [[0,551,245],[900,560,245],[2000,585,245],[4000,620,265],[7000,660,275],[9300,700,290],[11500,716,301],[13000,730,290],[17600,748,280]],
 [[0,611,330],[2200,632,328],[4000,665,320],[5500,705,310],[6500,723,315],[8100,738,326],[9000,733,335],[10100,747,345],[11200,759,354],[11700,755,361],[12200,750,370],[13200,762,361],[17600,785,342]],
 [[0,660,415],[4000,688,415],[6800,723,414],[7500,745,410],[8700,750,409],[10500,758,411],[12000,779,406],[13500,816,401],[14250,840,389],[15000,850,382],[17600,865,350]],
 [[0,692,170],[4000,727,171],[8000,762,185],[12000,799,200],[15000,844,234],[17600,859,250]],
 [[0,687,73],[4000,722,77],[8000,751,91],[12000,785,103],[15000,822,117],[17600,838,119]],
 [[0,703,227],[4000,745,229],[8000,785,223],[12000,810,202],[14250,832,166],[15100,842,147],[15650,850,145],[16100,852,151],[16650,849,159],[17250,854,166],[17600,866,171],[19300,875,142],[22000,874,99],[25000,853,68],[31000,850,69],[35000,843,76],[40000,810,105],[42500,792,122]]
];
const R183_D=[
 [[0,706,418],[5000,745,410],[8500,770,399],[12000,793,395],[14250,829,373],[15000,852,354],[17600,862,342]],
 [[0,738,340],[5000,765,335],[8500,790,338],[12000,802,342],[14250,834,325],[17600,860,307]],
 [[0,770,280],[5000,793,283],[8500,814,288],[12000,824,280],[14250,858,267],[17600,881,266]],
 [[0,764,212],[5000,790,219],[8500,814,221],[12000,835,220],[14250,865,217],[17600,882,223]],
 [[0,754,146],[5000,780,150],[8500,809,164],[12000,826,176],[14250,840,184],[15100,858,167],[15650,864,158],[16100,866,170],[16650,865,177],[17250,871,181],[17600,881,190]],
 [[0,715,82],[5000,744,85],[8500,777,91],[12000,807,98],[14250,829,111],[17600,860,118]],
 [[0,610,230],[4000,643,250],[7000,682,270],[10000,717,287],[12000,735,297],[17600,766,295]],
 [[0,650,350],[4000,676,342],[7000,709,340],[9500,726,350],[11000,750,361],[11700,771,367],[12500,773,383],[17600,794,390]],
 [[0,630,110],[5000,664,125],[9000,701,141],[12000,738,158],[17600,776,169]],
 [[0,570,400],[5000,618,389],[9000,664,381],[12000,713,384],[17600,744,400]]
];
const R183_K=[[0,890,250],[10000,887,251],[14250,888,279],[15100,891,259],[16650,888,240],[17250,889,224],[17600,895,203],[18400,892,200],[21000,884,218],[42500,885,247]];
function r183Time(ms){return ms<42500?ms:ms<46500?lerp(13500,18000,clamp((ms-42500)/4000)):lerp(15200,18000,clamp((ms-46500)/3900));}
function r183Frame(t){
 const S=R183_OSIMHEN.shot,G=R183_OSIMHEN.goal,at=(p,u=t)=>r124At(p,u),foot=(i,u)=>{const [x,y]=at(R183_A[i],u);return [x+9,y+16];},touch=(u,dx,dy)=>{const [x,y]=at(R183_A[10],u);return [x+dx,y+dy];},fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 const A=R183_A.map((p,i)=>{let [x,y]=at(p);if(i>0&&i!==10&&t>G+900){const f=smooth((t-G-900-i*210)/8500),z=at(R183_A[10]),angle=i*2.399;x=lerp(x,z[0]+Math.cos(angle)*40,f);y=lerp(y,z[1]+Math.sin(angle)*30,f);if(f>.99){x+=2*Math.sin(t/460+i);y+=2*Math.cos(t/500+i);}}return [x,y];});
 const D=R183_D.map((p,i)=>{const [x,y]=at(p),f=smooth((t-G-700-i*190)/10000);return [x-48*f,y+(i%3-1)*17*f];});
 let ball;
 if(t<950)ball=foot(2,t);else if(t<2100)ball=fly(foot(2,950),foot(5,2100),950,2100,0);
 else if(t<3600)ball=foot(5,t);else if(t<4500)ball=fly(foot(5,3600),foot(6,4500),3600,4500,0);
 else if(t<6500)ball=foot(6,t);else if(t<7500)ball=fly(foot(6,6500),foot(7,7500),6500,7500,1);
 else if(t<8700)ball=foot(7,t);else if(t<9500)ball=fly(foot(7,8700),foot(5,9500),8700,9500,0);
 else if(t<10100)ball=foot(5,t);else if(t<10900)ball=fly(foot(5,10100),foot(6,10900),10100,10900,0);
 else if(t<11600)ball=foot(6,t);else if(t<12300)ball=fly(foot(6,11600),foot(7,12300),11600,12300,1);
 else if(t<14250)ball=foot(7,t);else if(t<15650)ball=fly(foot(7,14250),touch(15650,7,-4),14250,15650,50);
 else if(t<16650)ball=fly(touch(15650,7,-4),touch(16650,10,7),15650,16650,17);
 else if(t<S)ball=fly(touch(16650,10,7),touch(S,18,3),16650,S,14);
 else if(t<G)ball=fly(touch(S,18,3),[910,207],S,G,7);
 else ball=[lerp(910,929,smooth((t-G)/480)),lerp(207,220,smooth((t-G)/480))];
 const label=t<3600?'نابولي يبني اللعب من منتصف الملعب':t<6500?'اختراق تحت ضغط روما':t<9500?'تمريرات على الجناح الأيسر':t<12300?'تبادل الكرة رغم التحام الدفاع':t<14250?'كفاراتسخيليا ينطلق على اليسار':t<15650?'عرضية إلى القائم البعيد':t<16650?'أوسيمين يروض الكرة بصدره':t<S?'تهيئة بالفخذ دون أن تلمس الأرض':t<G?'تسديدة صاروخية على الطاير!':t<22000?'هدف رائع لأوسيمين!':t<37000?'احتفال جماعي مع الزملاء':'أوسيمين يحتفل أمام الجماهير';
 return {A,D,k:at(R183_K),ball,label};
}
function r183Pose(e,t,side,role){const b=e.querySelector('.r56-body');if(!b)return;const p=b.children,sign=side===0?1:-1,S=17250,G=17600;
 const pulse=(a,m,z)=>smooth((t-a)/(m-a))*(1-smooth((t-m)/(z-m)));
 if(role==='keeper'){const dive=smooth((t-S)/500)*(1-smooth((t-19500)/1800));b.setAttribute('transform',`translate(0 ${5*dive}) rotate(${sign*-73*dive})`);p[4].setAttribute('d',dive>.15?'M-9 -8L-20 -13L-26 -18 M9 -8L19 -17L25 -22':t>G?'M-9 -8L-14 -17L-5 -22 M9 -8L14 -17L5 -22':'M-9 -8L-13 1L-11 7 M9 -8L13 1L11 7');return;}
 const chest=role==='scorer'?pulse(15250,15650,16050):0,thigh=role==='scorer'?pulse(16200,16650,16930):0,volley=role==='scorer'?pulse(16850,17250,17750):0,cross=role==='crosser'?pulse(13900,14250,14650):0,fall=(role==='tackled'||role==='tackler')?pulse(11500,12100,13400):0;
 const cheer=role!=='defender'&&role!=='marker'&&role!=='tackler'&&t>G+400,run=cheer&&t>30000?.35:1,gait=3*Math.sin(t/110+(role==='marker'?1:0))*run*(1-volley),lift=thigh*10+volley*13+cross*8;
 b.setAttribute('transform',`translate(0 ${-3*chest-3*volley+6*fall}) rotate(${sign*(chest*-13+volley*-14+cross*-12+fall*70)})`);
 p[0].setAttribute('d',`M-5 6L${-7-gait} 15L${-8-gait} 20 M5 6L${7+gait+sign*8*(thigh+volley+cross)} ${15-lift}L${8+gait+sign*14*(volley+cross)} ${20-lift}`);
 p[1].setAttribute('d',`M${-7-gait} 13L${-8-gait} 19 M${7+gait+sign*8*(thigh+volley+cross)} ${13-lift}L${8+gait+sign*14*(volley+cross)} ${19-lift}`);
 p[2].setAttribute('d',`M${-8-gait} 20h-4 M${8+gait+sign*14*(volley+cross)} ${20-lift}h4`);
 p[4].setAttribute('d',cheer?'M-9 -8L-19 -13L-23 -17 M9 -8L19 -13L23 -17':chest>.1||volley>.1?'M-9 -8L-18 -12L-22 -8 M9 -8L18 -12L22 -8':'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');
}

// Goal 59: Ronaldo's far-post header against Sampdoria. 11 v 11, continuous cross and aerial contact.
const R182_A=[
 [[0,68,250],[7100,74,249],[19000,82,249]],
 [[0,398,92],[2400,426,98],[7100,485,106]],
 [[0,424,208],[2400,462,213],[7100,505,220]],
 [[0,434,310],[2400,470,311],[7100,514,302]],
 [[0,515,419],[2400,548,415],[7100,603,407]],
 [[0,615,112],[2200,647,119],[4800,681,120],[7100,725,126]],
 [[0,570,247],[700,581,249],[1400,597,254],[2600,613,257],[4800,646,250],[7100,680,242]],
 [[0,615,410],[1400,641,420],[2800,665,424],[3400,678,416],[4100,690,405],[4800,710,394],[5200,720,390],[7100,740,380]],
 [[0,745,310],[2400,760,298],[4800,803,281],[6650,834,276],[7100,837,275]],
 [[0,734,205],[2400,758,218],[4800,791,230],[6650,823,237],[7100,825,239]],
 [[0,759,139],[2400,778,145],[4800,808,148],[5600,826,151],[6150,842,156],[6650,858,168],[7100,867,176],[7550,875,183],[9000,884,160],[11200,875,119],[13000,846,81],[15500,815,65],[19000,802,71]]
];
const R182_D=[
 [[0,675,393],[1400,683,399],[2800,700,403],[4100,727,399],[4800,740,382],[7100,770,367]],
 [[0,715,328],[2400,740,323],[4800,785,317],[7100,808,312]],
 [[0,751,274],[2400,773,278],[4800,818,276],[7100,847,276]],
 [[0,771,234],[2400,792,238],[4800,834,231],[7100,863,226]],
 [[0,782,149],[2400,799,154],[4800,825,166],[5600,841,174],[6150,852,180],[6650,861,184],[7100,869,187],[7550,873,190]],
 [[0,647,228],[2400,674,233],[4800,704,240],[7100,732,244]],
 [[0,661,310],[2400,687,305],[4800,718,295],[7100,745,290]],
 [[0,714,97],[2400,735,105],[4800,765,110],[7100,790,116]],
 [[0,585,120],[2400,612,126],[4800,647,133],[7100,678,141]],
 [[0,568,344],[2400,597,339],[4800,638,337],[7100,668,330]]
];
const R182_K=[[0,887,252],[2800,887,255],[4800,885,270],[5600,883,257],[6150,886,245],[6650,889,231],[7100,896,214],[7800,897,215],[10500,886,240],[19000,882,250]];
function r182Time(ms){return ms<19000?ms:ms<24000?lerp(3500,7550,clamp((ms-19000)/5000)):ms<30000?lerp(4600,7500,clamp((ms-24000)/6000)):ms<37000?lerp(5500,7500,clamp((ms-30000)/7000)):lerp(5900,7750,clamp((ms-37000)/6167));}
function r182Jump(t,role){if(role==='scorer')return 24*smooth((t-6060)/540)*(1-smooth((t-6800)/510));if(role==='marker')return 6*smooth((t-6200)/380)*(1-smooth((t-6750)/450));return 0;}
function r182Frame(t){
 const S=R182_RONHEADER.shot,G=R182_RONHEADER.goal,C=4800,at=(p,u=t)=>r124At(p,u),foot=(i,u)=>{const [x,y]=at(R182_A[i],u);return [x+9,y+16];},head=u=>{const [x,y]=at(R182_A[10],u);return [x+4,y-14-r182Jump(u,'scorer')];},fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 const A=R182_A.map((p,i)=>{let [x,y]=at(p);if(i>0&&i!==10&&t>G+1100){const f=smooth((t-G-1200-i*170)/6800),a=i*2.399,z=at(R182_A[10]);x=lerp(x,z[0]+Math.cos(a)*40,f);y=lerp(y,z[1]+Math.sin(a)*29,f);if(f>.99){x+=2*Math.sin(t/440+i);y+=2*Math.cos(t/520+i);}}return [x,y];});
 const D=R182_D.map((p,i)=>{const [x,y]=at(p),f=smooth((t-G-500-i*180)/8000);return [x-35*f,y+((i%3)-1)*15*f];});
 let ball;if(t<1400)ball=foot(6,t);else if(t<2800)ball=fly(foot(6,1400),foot(7,2800),1400,2800,1);else if(t<C)ball=foot(7,t);else if(t<S)ball=fly(foot(7,C),head(S),C,S,53);else if(t<G)ball=fly(head(S),[910,222],S,G,1);else ball=[lerp(910,928,smooth((t-G)/430)),lerp(222,236,smooth((t-G)/430))];
 const label=t<1400?'يوفنتوس يبني الهجمة':t<2800?'تمريرة إلى أليكس ساندرو على اليسار':t<C?'ساندرو يهيئ العرضية تحت الضغط':t<6060?'عرضية مرتفعة إلى القائم البعيد':t<S?'رونالدو يرتقي فوق المدافع!':t<G?'رأسية قوية نحو المرمى!':t<10000?'هدف! ارتقاء خرافي':t<14600?'احتفال رونالدو أمام الجماهير':'احتفال جماعي مع زملائه';
 return {A,D,k:at(R182_K),ball,label};
}
function r182Pose(e,t,side,role){const b=e.querySelector('.r56-body');if(!b)return;const p=b.children,sign=side===0?1:-1,S=R182_RONHEADER.shot,G=R182_RONHEADER.goal;
 if(role==='keeper'){const q=smooth((t-S)/350)*(1-smooth((t-8300)/1100));b.setAttribute('transform',`translate(0 ${-7*q}) rotate(${sign*-18*q})`);p[4].setAttribute('d',q>.1?'M-9 -8L-15 -20L-19 -28 M9 -8L16 -20L20 -27':'M-9 -8L-13 1L-11 7 M9 -8L13 1L11 7');return;}
 const jump=r182Jump(t,role),air=jump/(role==='marker'?6:24),isAttack=role!=='marker'&&role!=='defender',cheer=isAttack&&t>G+1800&&t<19000,celebration=role==='scorer'&&t>=12000&&t<13000?15*Math.sin(Math.PI*clamp((t-12000)/1000)):0;
 const tilt=role==='scorer'?12*air:role==='crosser'? -15*smooth((t-4500)/300)*(1-smooth((t-4800)/350)):0;
 b.setAttribute('transform',`translate(0 ${-jump-celebration}) rotate(${sign*tilt})`);
 const shadow=e.firstElementChild;if(shadow){shadow.setAttribute('opacity',String(.38-.20*air));shadow.setAttribute('rx',String(14-3*air));}
 const gait=Math.sin(t/100+(role==='marker'?1:0))*3*(1-air),kick=role==='crosser'?smooth((t-4550)/250)*(1-smooth((t-4800)/400)):0;
 p[0].setAttribute('d',`M-5 6L${-7-gait} ${15-4*air}L${-8-gait} ${20-6*air} M5 6L${7+gait+sign*8*kick} ${15-6*air-3*kick}L${8+gait+sign*13*kick} ${20-9*air-8*kick}`);
 p[1].setAttribute('d',`M${-7-gait} ${13-4*air}L${-8-gait} ${19-6*air} M${7+gait+sign*8*kick} ${13-6*air-3*kick}L${8+gait+sign*13*kick} ${19-9*air-8*kick}`);
 p[2].setAttribute('d',`M${-8-gait} ${20-6*air}h-4 M${8+gait+sign*13*kick} ${20-9*air-8*kick}h4`);
 p[4].setAttribute('d',air>.15?'M-9 -8L-20 -13L-24 -8 M9 -8L20 -15L23 -10':cheer?'M-9 -8L-18 -12L-23 -16 M9 -8L18 -12L23 -16':'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');
}

// Goal 58 — Ruben Neves, cutback from the flank and long-range crossbar strike.
// All positions are sampled on one timeline, including the other 20 outfield players.
const R181_A=[
 [[0,65,250],[8400,72,250],[34000,75,250]],
 [[0,410,91],[4000,440,96],[8400,475,101]],
 [[0,432,205],[4000,468,208],[8400,506,211]],
 [[0,435,306],[4000,466,303],[8400,500,302]],
 [[0,565,430],[4000,588,427],[8400,625,418]],
 [[0,705,95],[3000,722,108],[6000,750,110],[8400,769,117]],
 [[0,730,174],[3000,750,181],[6000,782,177],[8400,800,171]],
 [[0,854,346],[750,872,352],[1500,889,342],[2500,890,330],[3350,871,340],[4600,848,352],[8400,838,356]],
 [[0,810,257],[3000,821,245],[6000,827,253],[8400,855,255]],
 [[0,741,373],[2000,749,384],[3350,746,380],[4200,749,371],[4800,755,358],[5250,750,348],[7000,761,342],[8400,782,330]],
 [[0,661,223],[3000,666,233],[4800,678,238],[5950,691,242],[6650,699,247],[7300,710,251],[7900,720,251],[8400,726,250],[10300,710,310],[13000,675,406],[16000,656,448],[19000,663,451],[23000,670,440],[28000,667,439],[34000,662,422]]
];
const R181_D=[
 [[0,820,337],[1500,868,337],[2500,865,321],[3500,841,331],[5250,800,342],[7900,773,334],[8400,779,330]],
 [[0,846,290],[1500,858,303],[3500,841,294],[5250,814,284],[7900,803,282],[8400,805,282]],
 [[0,849,228],[2500,850,239],[5000,832,235],[7900,820,230],[8400,820,229]],
 [[0,784,180],[2500,788,186],[5000,780,195],[7900,786,203],[8400,790,204]],
 [[0,786,281],[2500,801,285],[4800,784,278],[6300,769,267],[7900,759,267],[8400,766,270]],
 [[0,744,300],[2500,763,311],[4600,773,324],[5250,766,334],[6650,744,309],[7900,744,296],[8400,749,295]],
 [[0,729,222],[2500,749,230],[4800,746,229],[6300,741,229],[7900,745,228],[8400,753,231]],
 [[0,760,133],[2500,774,142],[5000,775,143],[7900,783,151],[8400,786,151]],
 [[0,666,397],[2500,675,398],[5000,687,391],[7900,696,383],[8400,703,379]],
 [[0,634,125],[2500,646,127],[5000,657,128],[7900,674,139],[8400,680,140]]
];
const R181_K=[[0,884,258],[1500,882,282],[3350,884,270],[5250,888,253],[7900,887,250],[8100,892,239],[8350,899,215],[8400,899,213],[10000,899,213],[13500,891,238],[18000,899,249],[34000,887,250]];
function r181Time(ms){return ms<34000?ms:ms<40000?lerp(3750,8750,clamp((ms-34000)/6000)):ms<45000?lerp(6500,9100,clamp((ms-40000)/5000)):lerp(6850,9100,clamp((ms-45000)/5000));}
function r181Frame(t){
 const S=R181_BARSHOT.shot,G=R181_BARSHOT.goal,B=G-150,at=(p,u=t)=>r124At(p,u),foot=(i,u)=>{const [x,y]=at(R181_A[i],u);return [x+10,y+6];},fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 const A=R181_A.map((p,i)=>{let [x,y]=at(p);if(i>0&&i!==10&&t>G){const f=smooth((t-G-900-i*180)/8500),a=i*2.399;const z=at(R181_A[10]);x=lerp(x,z[0]+Math.cos(a)*34,f);y=lerp(y,z[1]+Math.sin(a)*25,f);if(f>.99){x+=1.6*Math.sin(t/420+i);y+=1.6*Math.cos(t/510+i);}}return [x,y];});
 const D=R181_D.map((p,i)=>{const [x,y]=at(p),f=smooth((t-G-i*200)/11000);return [x-52*f,y+((i%3)-1)*15*f];});
 let ball;
 if(t<3350)ball=foot(7,t);
 else if(t<4200)ball=fly(foot(7,3350),foot(9,4200),3350,4200,4);
 else if(t<5250)ball=foot(9,t);
 else if(t<5950)ball=fly(foot(9,5250),foot(10,5950),5250,5950,0);
 else if(t<S)ball=foot(10,t);
 else if(t<B)ball=fly(foot(10,S),[909,209],S,B,24);
 else if(t<G)ball=fly([909,209],[910,222],B,G,0);
 else ball=[lerp(910,928,smooth((t-G)/550)),lerp(222,235,smooth((t-G)/550))];
 const label=t<3350?'الهلال يضغط قرب خط المرمى':t<4200?'إعادة الكرة للخلف خارج المنطقة':t<5250?'استلام على الطرف وفتح زاوية التمرير':t<5950?'تمريرة أرضية إلى نيفيز':t<S?'نيفيز يهيئ الكرة أمام القوس':t<B?'صاروخية من خارج منطقة الجزاء!':t<G?'الكرة ترتطم بأسفل العارضة!':t<11000?'هدف! العارضة ثم الشباك':t<19000?'نيفيز يركض فرحًا نحو الجماهير':t<23500?'حسرة حارس الحزم':'احتفال جماعي مع الزملاء';
 return {A,D,k:at(R181_K),ball,label};
}
function r181Pose(e,t,side,role){const b=e.querySelector('.r56-body');if(!b)return;const p=b.children,S=R181_BARSHOT.shot,G=R181_BARSHOT.goal,sign=side===0?1:-1;
 if(role==='keeper'){const d=80*smooth((t-S-80)/410)*(1-smooth((t-10200)/1600)),sad=smooth((t-11000)/800);b.setAttribute('transform',`rotate(${sign*d}) translate(0 ${2*sad})`);p[4].setAttribute('d',d>15?'M-9 -8L-19 -13L-24 -10 M9 -8L19 -13L24 -10':'M-9 -8L-13 1L-11 7 M9 -8L13 1L11 7');return;}
 const w=role==='scorer'?smooth((t-S+270)/270)*(1-smooth((t-S)/400)):0,c=t>G+1300&&t<34000,run=t<G?1:(t<17000?1:.25),stride=Math.sin(t/100)*3*run*(1-w);b.setAttribute('transform',`rotate(${-sign*15*w})`);p[0].setAttribute('d',`M-5 6L${-7-stride} 15L${-8-stride} 20 M5 6L${7+stride+10*sign*w} ${15-6*w}L${8+stride+12*sign*w} ${20-10*w}`);p[1].setAttribute('d',`M${-7-stride} 13L${-8-stride} 19 M${7+stride+10*sign*w} ${13-6*w}L${8+stride+12*sign*w} ${19-10*w}`);p[2].setAttribute('d',`M${-8-stride} 20h-4 M${8+stride+12*sign*w} ${20-10*w}h4`);p[4].setAttribute('d',c?(role==='scorer'&&t<19000?'M-9 -8L-17 -2L-3 -15 M9 -8L18 -8L23 -13':'M-9 -8L-19 -12L-23 -16 M9 -8L19 -12L23 -16'):'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');}

// Goal 57: Brazil vs Serbia — Neymar drives through the middle, Vinicius shoots,
// goalkeeper saves and Richarlison finishes the rebound. Dedicated 11 v 11.
const R180_A=[
 [[0,65,250],[11000,72,250],[48867,75,250]],
 [[0,360,90],[4000,385,94],[8000,425,106],[10850,452,116]],
 [[0,378,200],[4000,409,197],[8000,460,193],[10850,485,191]],
 [[0,365,310],[4000,402,312],[8000,448,307],[10850,480,309]],
 [[0,395,430],[4000,438,425],[8000,500,416],[10850,540,406]],
 [[0,615,100],[1500,641,105],[3000,672,119],[5500,690,100],[8000,730,94],[10850,790,104]],
 [[0,588,255],[2500,623,250],[4500,648,250],[6500,680,263],[8500,704,277],[10850,739,280]],
 [[0,708,60],[2000,730,68],[4000,754,85],[7000,783,100],[10850,845,134]],
 [[0,680,250],[1000,685,251],[2500,704,254],[4000,726,263],[5000,745,278],[6000,760,294],[7000,775,302],[7750,785,307],[8250,795,314],[9000,795,323],[10850,817,316]],
 [[0,725,380],[4000,755,382],[6500,780,370],[8000,795,365],[8500,807,355],[9000,820,343],[9350,831,333],[10000,843,324],[10850,850,318]],
 [[0,769,218],[2000,778,214],[4500,790,218],[6500,808,225],[8000,823,225],[9000,838,222],[9700,855,221],[10000,866,222],[10500,878,224],[10850,890,224],[12000,890,170],[14000,878,81],[16000,835,57],[19000,820,53],[26000,823,57],[33000,817,58],[41000,806,72],[48867,760,135]]
];
const R180_D=[
 [[0,615,85],[4000,667,92],[8000,734,100],[10850,767,113]],
 [[0,620,205],[4000,680,218],[7000,725,245],[9000,747,271],[10850,767,271]],
 [[0,625,300],[4000,684,300],[6500,745,309],[7750,778,322],[8500,783,332],[10850,793,338]],
 [[0,654,415],[4000,710,401],[8000,762,386],[10850,802,373]],
 [[0,735,115],[4000,753,130],[8000,786,140],[10850,812,149]],
 [[0,733,214],[4000,752,231],[6500,781,280],[8000,803,310],[9000,818,317],[10850,829,314]],
 [[0,741,288],[4000,764,286],[6500,790,294],[8500,811,306],[10850,845,302]],
 [[0,764,377],[4000,782,365],[8000,810,369],[9350,838,350],[10850,848,342]],
 [[0,825,194],[4500,837,194],[8000,854,196],[9700,867,201],[10500,878,207],[10850,893,209]],
 [[0,824,291],[4500,835,283],[8000,851,266],[9700,866,258],[10500,879,251],[10850,889,248]]
];
const R180_K=[[0,885,250],[4500,882,254],[8000,883,263],[9350,883,270],[9750,891,280],[10000,890,282],[10500,890,282],[10850,890,282],[12200,890,282],[14000,885,275],[18000,884,251],[48867,884,250]];
function r180Time(ms){return ms<48867?ms:ms<53867?lerp(7200,11300,clamp((ms-48867)/5000)):lerp(8950,11600,clamp((ms-53867)/5000));}
function r180Frame(t){
 const S=R180_RICHARLISON.shot,G=R180_RICHARLISON.goal,at=(p,u=t)=>r124At(p,u),foot=(i,u)=>{const [x,y]=at(R180_A[i],u);return [x+10,y+5]},fly=(a,b,u,v,h=0)=>{const q=clamp((t-u)/(v-u));return [lerp(a[0],b[0],q),lerp(a[1],b[1],q)-h*Math.sin(Math.PI*q)]};
 const A=R180_A.map((p,i)=>{let [x,y]=at(p);if(t>G&&i>0&&i!==10){const q=smooth((t-G-400-i*115)/6500),ang=i*2.399;const f=smooth((t-40800-i*100)/7000);x=lerp(lerp(x,820+Math.cos(ang)*30,q),p.at(-1)[1],f);y=lerp(lerp(y,60+Math.sin(ang)*22,q),p.at(-1)[2],f);}if(t>G&&i>0){x+=1.5*Math.sin(t/450+i)*smooth((t-G)/500);y+=2*Math.cos(t/430+i)*smooth((t-G)/500);}return [x,y]});
 const D=R180_D.map((p,i)=>{let [x,y]=at(p);const q=smooth((t-G-100-i*90)/9000);return [x-28*q,y+((i%3)-1)*12*q]});
 const k=at(R180_K);let ball;
 if(t<1100)ball=foot(7,t);else if(t<1900)ball=fly(foot(7,1100),foot(5,1900),1100,1900,8);else if(t<2800)ball=foot(5,t);else if(t<3850)ball=fly(foot(5,2800),foot(8,3850),2800,3850,4);else if(t<8250)ball=foot(8,t);else if(t<8850)ball=fly(foot(8,8250),foot(9,8850),8250,8850,0);else if(t<9350)ball=foot(9,t);else if(t<9750)ball=fly(foot(9,9350),[889,278],9350,9750,9);else if(t<10050)ball=fly([889,278],[889,251],9750,10050,10);else if(t<S)ball=fly([889,251],foot(10,S),10050,S,3);else if(t<G)ball=fly(foot(10,S),[910,230],S,G,2);else ball=[lerp(910,929,smooth((t-G)/450)),230];
 const label=t<3850?'البرازيل تبني الهجمة وتبادل التمريرات':t<8250?'نيمار يخترق العمق وسط ضغط المدافعين':t<8850?'الكرة تنفلت إلى فينيسيوس على اليسار':t<9350?'فينيسيوس يتهيأ للتسديد':t<9750?'تسديدة فينيسيوس!':t<S?'تصدي الحارس والكرة ترتد لريتشارليسون!':t<G?'ريتشارليسون يتابع الكرة مباشرة!':t<12500?'هدف! الحارس على الأرض':t<16800?'ريتشارليسون يركض نحو الدكة':t<41000?'فرحة جماعية مع الزملاء':'عودة اللاعبين إلى الملعب';return {A,D,k,ball,label};
}
function r180Pose(e,t,side,role){const body=e.querySelector('.r56-body');if(!body)return;const sign=side===0?1:-1,G=R180_RICHARLISON.goal,S=role==='vinicius'?9350:R180_RICHARLISON.shot,parts=body.children;
 if(role==='keeper'){const dive=82*smooth((t-9450)/300)*(1-smooth((t-12100)/1800)),sad=smooth((t-14000)/1000);body.setAttribute('transform',`rotate(${sign*dive})`);if(parts[4])parts[4].setAttribute('d',dive>10?'M-9 -8L-19 -12L-23 -8 M9 -8L19 -12L23 -8':sad>.5?'M-9 -8L-13 1L-11 7 M9 -8L13 1L11 7':'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');return;}
 const kick=(role==='vinicius'||role==='scorer')?smooth((t-S+240)/240)*(1-smooth((t-S)/320)):0,cheer=t>G+900&&t<41000,jump=cheer&&role==='scorer'?Math.max(0,Math.sin((t-13000)/350))*5*smooth((t-13000)/1000)*(1-smooth((t-19000)/800)):0;
 body.setAttribute('transform',`translate(0 ${-jump}) rotate(${-sign*12*kick})`);if(parts[0])parts[0].setAttribute('d',`M-5 6L-7 15L-8 20 M5 6L${7+8*sign*kick} ${15-5*kick}L${8+12*sign*kick} ${20-10*kick}`);if(parts[1])parts[1].setAttribute('d',`M-7 13L-8 19 M${7+8*sign*kick} ${13-5*kick}L${8+12*sign*kick} ${19-10*kick}`);if(parts[2])parts[2].setAttribute('d',`M-8 20h-4 M${8+12*sign*kick} ${20-10*kick}h4`);if(parts[4])parts[4].setAttribute('d',cheer?'M-9 -8L-19 -12L-24 -17 M9 -8L19 -12L24 -17':'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');
}

// Goal 56: Suarez, long-range strike on the rising ball. Full 11 v 11 choreography.
const R179_A=[
 [[0,66,250],[6000,70,250],[18000,70,250]],
 [[0,273,90],[2000,295,96],[4650,325,105],[5950,345,110]],
 [[0,291,205],[2000,322,210],[4650,365,214],[5950,380,219]],
 [[0,270,331],[2000,304,325],[4650,349,316],[5950,368,310]],
 [[0,298,430],[2000,325,426],[4650,376,421],[5950,400,410]],
 [[0,390,125],[1300,432,126],[2400,455,130],[4650,515,127],[5950,542,131]],
 [[0,410,290],[2000,457,285],[4650,520,280],[5950,555,277]],
 [[0,451,82],[1000,468,86],[2000,490,90],[4650,570,92],[5950,610,92]],
 [[0,458,173],[1000,475,169],[2000,500,165],[3000,525,156],[4650,573,147],[5950,608,144]],
 [[0,482,380],[2000,521,370],[4650,600,355],[5950,638,350]],
 [[0,496,230],[1000,508,226],[2000,523,223],[2800,543,223],[3400,565,223],[3900,586,224],[4350,607,224],[4650,620,222],[4950,624,220],[5950,652,216],[7400,707,162],[9200,773,82],[11200,810,58],[15000,822,63],[18000,814,71]]
];
const R179_D=[
 [[0,416,70],[2000,445,73],[4650,480,77],[5950,501,78]],
 [[0,451,121],[1000,467,127],[2000,489,135],[2400,501,140],[2800,508,143],[4650,548,155],[5950,567,159]],
 [[0,476,246],[1200,501,244],[2000,520,240],[2350,526,234],[2800,531,232],[4650,568,238],[5950,582,243]],
 [[0,456,333],[2000,480,330],[4650,544,320],[5950,570,315]],
 [[0,546,91],[2000,565,95],[4650,622,101],[5950,646,102]],
 [[0,570,171],[2000,593,174],[4650,659,178],[5950,681,178]],
 [[0,568,282],[2000,586,276],[4650,652,268],[5950,680,265]],
 [[0,557,397],[2000,584,391],[4650,647,377],[5950,675,374]],
 [[0,630,219],[2000,650,216],[4650,695,210],[5950,714,210]],
 [[0,631,310],[2000,655,306],[4650,710,298],[5950,735,294]]
];
const R179_K=[[0,851,250],[3000,849,250],[4650,850,250],[5000,859,248],[5350,875,242],[5650,889,233],[5950,902,218],[6350,902,218],[7500,899,221],[9000,886,239],[18000,885,250]];
function r179Time(ms){return ms<18000?ms:ms<25300?lerp(1100,6500,clamp((ms-18000)/7300)):lerp(3300,6700,clamp((ms-25300)/(32833-25300)));}
function r179Frame(t){
 const S=R179_SUAREZ.shot,G=R179_SUAREZ.goal,at=(p,u=t)=>r124At(p,u),afoot=(i,u)=>{const [x,y]=at(R179_A[i],u);return [x+9,y+5]},dfoot=(i,u)=>{const [x,y]=at(R179_D[i],u);return [x-9,y+5]},fly=(a,b,u,v,h=0)=>{const q=clamp((t-u)/(v-u));return [lerp(a[0],b[0],q),lerp(a[1],b[1],q)-h*Math.sin(Math.PI*q)];};
 const A=R179_A.map((p,i)=>{let [x,y]=at(p);if(t>G&&i>0&&i!==10){const q=smooth((t-G-600-i*130)/8500),ang=i*2.399;x=lerp(x,814+Math.cos(ang)*28,q);y=lerp(y,66+Math.sin(ang)*23,q);}if(t>G&&i>0){x+=1.1*Math.sin(t/440+i)*smooth((t-G)/500);y+=1.5*Math.cos(t/460+i)*smooth((t-G)/500);}return [x,y]});
 const D=R179_D.map((p,i)=>{let [x,y]=at(p);const q=smooth((t-G-100-i*140)/6800);return [x-18*q,y+((i%3)-1)*10*q]});
 const k=at(R179_K);let ball;
 if(t<950)ball=afoot(5,t);else if(t<1900)ball=fly(afoot(5,950),dfoot(2,1900),950,1900,29);else if(t<2350)ball=dfoot(2,t);else if(t<3100)ball=fly(dfoot(2,2350),[559,228],2350,3100,35);else if(t<3900)ball=fly([559,228],[600,228],3100,3900,24);else if(t<S)ball=fly([600,228],[638,230],3900,S,10);else if(t<G)ball=fly([638,230],[916,210],S,G,75);else ball=[lerp(916,929,smooth((t-G)/450)),210+4*smooth((t-G)/450)];
 const label=t<1900?'كرة مرتفعة وصراع قرب منتصف الملعب':t<2350?'الخصم يحاول إبعاد الكرة':t<3900?'الكرة ترتد أمام سواريز':t<S?'سواريز يلاحق الكرة المرتفعة':t<G?'تسديدة مباشرة من مسافة بعيدة!':t<7400?'هدف! الكرة تعلو الحارس وتسكن الشباك':t<11200?'سواريز يركض بذراعين مفتوحتين':'الزملاء يحتفلون مع صاحب الهدف';return {A,D,k,ball,label};
}
function r179Pose(e,t,side){const body=e.querySelector('.r56-body');if(!body)return;const S=R179_SUAREZ.shot,G=R179_SUAREZ.goal,sign=side===0?1:-1,q=smooth((t-S+380)/380)*(1-smooth((t-S)/400)),parts=body.children;
 body.setAttribute('transform',`rotate(${sign*-10*q})`);if(parts[0])parts[0].setAttribute('d',`M-5 6L-7 15L-8 20 M5 6L${7+7*sign*q} ${15-8*q}L${8+10*sign*q} ${20-12*q}`);if(parts[1])parts[1].setAttribute('d',`M-7 13L-8 19 M${7+7*sign*q} ${13-8*q}L${8+10*sign*q} ${19-12*q}`);if(parts[2])parts[2].setAttribute('d',`M-8 20h-4 M${8+10*sign*q} ${20-12*q}h${4*sign}`);if(parts[4])parts[4].setAttribute('d',t>=G+500&&t<11200?'M-9 -8L-19 -10L-25 -12 M9 -8L19 -10L25 -12':'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');}

// Goal 55: Robben vs Spain. Dedicated full-pitch movement, two defenders on the line,
// goalkeeper goes to ground, Robben changes direction before the close-range finish.
const R178_A=[
 [[0,66,250],[4000,80,250],[14400,91,250],[36500,92,250]],
 [[0,145,100],[3500,169,106],[6000,253,115],[9500,359,112],[14400,478,120]],
 [[0,152,196],[3500,198,200],[6000,292,201],[9500,405,198],[14400,525,195]],
 [[0,155,302],[3500,195,297],[6000,285,295],[9500,415,298],[14400,540,300]],
 [[0,175,400],[3500,230,405],[6000,330,405],[9500,460,405],[14400,560,404]],
 [[0,215,110],[3500,279,120],[6000,395,118],[9500,524,115],[14400,650,135]],
 [[0,247,260],[3000,262,250],[3700,286,245],[6000,380,230],[9500,508,223],[14400,655,217]],
 [[0,270,175],[3500,326,157],[6000,485,145],[9500,644,172],[12000,760,195],[14400,804,204]],
 [[0,290,330],[3500,356,340],[6000,460,350],[9500,579,350],[12000,684,350],[14400,751,335]],
 [[0,340,90],[3500,398,100],[6000,507,106],[9500,640,115],[14400,736,127]],
 [[0,345,278],[2600,378,285],[3650,424,287],[4750,491,292],[5500,541,296],[6500,607,307],[7500,674,315],[8500,733,322],[9500,773,329],[10000,792,331],[10500,812,350],[11000,828,368],[11500,827,370],[12000,818,356],[12500,810,340],[13000,813,322],[13500,822,303],[14000,835,289],[14400,844,282],[16000,866,369],[19000,889,439],[22000,885,448],[26000,878,448],[36500,863,436]]
];
const R178_D=[
 [[0,218,75],[3000,255,85],[6000,355,98],[9500,465,98],[14400,591,104]],
 [[0,205,161],[3000,255,170],[6000,370,164],[9500,490,174],[14400,610,171]],
 [[0,219,317],[3000,257,320],[6000,369,320],[9500,502,311],[14400,622,311]],
 [[0,285,420],[3000,303,416],[6000,425,412],[9500,544,411],[14400,665,400]],
 [[0,330,122],[3000,349,133],[6000,474,127],[9500,610,128],[14400,715,142]],
 [[0,320,245],[3000,348,246],[6000,450,246],[9500,565,247],[14400,697,252]],
 [[0,370,375],[3500,389,373],[5500,516,351],[7000,595,342],[8500,680,340],[10000,750,336],[12000,813,300],[14400,871,256]],
 [[0,420,155],[3500,458,150],[5500,550,143],[7500,660,145],[8500,690,150],[9500,725,158],[12000,790,160],[14400,852,180]],
 [[0,400,265],[3500,450,276],[5500,535,288],[6500,595,298],[7500,657,305],[8500,715,311],[9500,761,314],[10500,804,312],[11500,846,276],[12500,892,228],[13500,902,220],[14000,902,222],[14400,901,222]],
 [[0,435,340],[3500,465,330],[5500,539,322],[7500,642,336],[9500,751,345],[10500,783,346],[11500,828,317],[12500,884,275],[13500,902,280],[14000,891,279],[14400,884,257]]
];
const R178_K=[[0,890,250],[6000,885,250],[8500,863,267],[9500,842,290],[10000,824,316],[10500,813,335],[11000,819,347],[11500,823,350],[12500,835,355],[13500,833,353],[14400,837,355],[15500,842,352],[18000,864,328],[24000,884,269],[36500,887,250]];
function r178Time(ms){return ms<37000?ms:ms<44800?lerp(0,5500,clamp((ms-37000)/7800)):lerp(5500,15100,clamp((ms-44800)/12300));}
function r178Frame(t){
 const S=R178_ROBBEN.shot,G=R178_ROBBEN.goal,at=(p,u=t)=>r124At(p,u),foot=(i,u,dx=9,dy=5)=>{const [x,y]=at(R178_A[i],u);return [x+dx,y+dy]},df=(i,u)=>{const [x,y]=at(R178_D[i],u);return [x-9,y+5]},fly=(a,b,u,v,arc=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-arc*Math.sin(Math.PI*f)];};
 const A=R178_A.map((p,i)=>{let [x,y]=at(p);if(t>G&&i>0&&i!==10){const q=smooth((t-G-700-i*230)/12500),a=i*2.399;x=lerp(x,880+Math.cos(a)*32,q);y=lerp(y,438+Math.sin(a)*23,q);}if(t>G&&i>0){x+=1.8*Math.sin(t/360+i);y+=2*Math.cos(t/440+i);}return [x,y]});
 const D=R178_D.map((p,i)=>{let [x,y]=at(p);const q=smooth((t-G-500-i*120)/7000);return [x-27*q,y+((i%3)-1)*12*q]});
 const k=at(R178_K);let ball;
 if(t<1200)ball=df(0,t);else if(t<2000)ball=fly(df(0,1200),df(1,2000),1200,2000,5);else if(t<2850)ball=df(1,t);else if(t<3500)ball=fly(df(1,2850),foot(6,3500),2850,3500);else if(t<3900)ball=foot(6,t);else if(t<5500)ball=fly(foot(6,3900),foot(10,5500),3900,5500,12);
 else if(t<S){const [x,y]=at(R178_A[10]);let dx=9,dy=5;if(t>=10100&&t<11800){const q=smooth((t-10100)/450)*(1-smooth((t-11400)/400));dx=lerp(9,3,q);dy=lerp(5,13,q);}if(t>=11800){const q=smooth((t-11800)/500)*(1-smooth((t-13500)/500));dx=lerp(9,-6,q);dy=lerp(5,-7,q);}ball=[x+dx,y+dy];}
 else if(t<G){ball=fly(foot(10,S),[916,243],S,G,5);}else ball=[lerp(916,928,smooth((t-G)/400)),243+3*smooth((t-G)/400)];
 const label=t<2850?'إسبانيا تستحوذ أمام منطقة هولندا':t<3900?'افتكاك الكرة والتحول للمرتدة':t<5500?'تمريرة طويلة خلف الدفاع':t<9500?'روبن ينطلق والمدافع يطارده':t<10500?'روبن داخل المنطقة وكاسياس يخرج':t<11800?'روبن يتجاوز كاسياس من الجانب':t<S?'روبن يغيّر اتجاهه والمدافعان يغطيان المرمى':t<G?'تسديدة قريبة بعد مراوغة الحارس!':t<16000?'هدف! الكرة داخل الشباك':t<23500?'روبن يركض إلى الزملاء':'فرحة جماعية وحسرة الخصم';
 return {A,D,k,ball,label};
}
function r178Pose(e,t,side,goalie=false){const body=e.querySelector('.r56-body');if(!body)return;const sign=side===0?1:-1;const S=R178_ROBBEN.shot,G=R178_ROBBEN.goal;
 const legs=body.children[0],socks=body.children[1],boots=body.children[2],arms=body.children[4];
 if(goalie){const fall=smooth((t-10150)/650)*(1-smooth((t-14400)/2800));const regret=smooth((t-G)/650)*(1-smooth((t-24500)/3000));body.setAttribute('transform',`translate(0 ${6*fall}) rotate(${sign*72*fall})`);arms.setAttribute('d',fall>.25?'M-9 -8 L-17 0 L-22 5 M9 -8 L17 0 L22 5':regret>.25?'M-9 -8 L-13 -13 L-5 -19 M9 -8 L13 -13 L5 -19':'M-9 -8 L-14 0 L-13 5 M9 -8 L14 0 L13 5');return;}
 const speed=t>=5500&&t<S?1: t>=G&&t<19000?.7:0.15;const kick=smooth((t-S+230)/230)*(1-smooth((t-S)/450));const stride=Math.sin(t/90)*7*speed*(1-kick),lean=(t>=10100&&t<13200?Math.sin((t-10100)/420)*8:0);const cheer=t>=G+450&&t<30000;body.setAttribute('transform',`rotate(${sign*(lean-12*kick)})`);legs.setAttribute('d',`M-5 6L${-7+stride} 15L${-8+stride} 20 M5 6L${7-stride-7*sign*kick} ${15-3*kick}L${8-stride-14*sign*kick} ${20-9*kick}`);socks.setAttribute('d',`M${-7+stride} 13L${-8+stride} 19 M${7-stride-7*sign*kick} ${13-3*kick}L${8-stride-14*sign*kick} ${19-9*kick}`);boots.setAttribute('d',`M${-8+stride} 20h-4 M${8-stride-14*sign*kick} ${20-9*kick}h4`);arms.setAttribute('d',cheer?'M-9 -8 L-19 -9 L-24 -13 M9 -8 L19 -9 L24 -13':'M-9 -8 L-14 0 L-13 5 M9 -8 L14 0 L13 5');}

// Goal 54: ground clearance to Scholes, followed by a long-range right-foot strike.
const R177_A=[
 [[0,65,250],[11200,75,250]],
 [[0,290,90],[4500,390,83],[11200,520,88]],
 [[0,285,195],[4500,405,190],[11200,550,175]],
 [[0,300,345],[4500,420,342],[11200,545,350]],
 [[0,355,420],[4500,480,420],[11200,620,418]],
 [[0,405,250],[1000,440,238],[1700,475,229],[2000,478,230],[3000,483,231],[5000,530,225],[11200,605,220]],
 [[0,440,92],[3000,535,100],[5000,630,106],[8000,700,110],[11200,748,115]],
 [[0,480,160],[2400,535,156],[3300,580,155],[5000,665,150],[6700,714,145],[7700,744,153],[8100,752,165],[9000,749,172],[11200,770,180]],
 [[0,485,286],[4000,570,278],[8000,739,249],[11200,805,245]],
 [[0,520,380],[4000,612,372],[8000,765,358],[11200,820,352]],
 [[0,362,320],[3000,480,315],[6000,581,310],[8000,627,295],[9000,660,278],[9500,681,263],[9800,693,258],[10250,711,249],[11200,728,244],[13500,780,332],[15200,840,407],[17700,862,442],[21000,858,442],[27000,850,442]]
];
const R177_D=[
 [[0,630,105],[4000,707,104],[7500,782,110],[11200,813,116]],
 [[0,620,205],[4000,720,195],[7500,785,206],[11200,810,211]],
 [[0,635,290],[4000,732,290],[7500,800,287],[11200,825,289]],
 [[0,640,375],[4000,735,373],[7500,805,370],[11200,832,368]],
 [[0,442,250],[1500,475,236],[2000,481,242],[3200,505,258],[7000,633,257],[11200,697,279]],
 [[0,525,146],[3500,593,140],[6000,699,143],[7500,750,149],[7900,759,160],[8250,754,166],[9000,750,177],[11200,769,185]],
 [[0,560,205],[3500,649,190],[7000,720,184],[8000,744,174],[8350,746,179],[11200,761,203]],
 [[0,510,325],[4500,609,327],[8000,683,329],[11200,715,318]],
 [[0,365,135],[4500,505,139],[8000,635,141],[11200,680,146]],
 [[0,380,400],[4500,510,400],[8000,640,399],[11200,690,394]]
];
const R177_K=[[0,888,250],[8000,886,246],[10250,884,245],[10650,888,230],[11200,897,212],[11900,897,211],[13700,891,239],[19000,889,247],[27000,888,250]];
function r177Time(ms){return ms<27000?ms:ms<36000?lerp(3700,12000,clamp((ms-27000)/9000)):lerp(8750,11900,clamp((ms-36000)/7500));}
function r177Frame(t){
 const S=R177_SCHOLES.shot,G=R177_SCHOLES.goal,at=(p,u=t)=>r124At(p,u),foot=(i,u)=>{const [x,y]=at(R177_A[i],u);return [x+9,y+5]},df=(i,u)=>{const [x,y]=at(R177_D[i],u);return [x-8,y+5]},fly=(a,b,u,v,arc=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-arc*Math.sin(Math.PI*f)];};
 const A=R177_A.map((p,i)=>{let [x,y]=at(p);if(t>G&&i>0&&i!==10){const q=smooth((t-G-650-i*140)/6500),a=i*2.399;x=lerp(x,852+Math.cos(a)*28,q);y=lerp(y,439+Math.sin(a)*23,q);if(q>.99){x+=2*Math.sin(t/440+i);y+=2*Math.cos(t/530+i);}}return [x,y]});
 const D=R177_D.map((p,i)=>{let [x,y]=at(p);const q=smooth((t-G-i*120)/8500);return [x-30*q,y+((i%3)-1)*14*q]});
 const k=at(R177_K);let ball;
 if(t<1700)ball=foot(5,t);else if(t<2050)ball=fly(foot(5,1700),df(4,2050),1700,2050);else if(t<3200)ball=fly(df(4,2050),foot(7,3200),2050,3200);else if(t<7700)ball=foot(7,t);else if(t<8150)ball=fly(foot(7,7700),df(5,8150),7700,8150);else if(t<9400)ball=fly(df(5,8150),foot(10,9400),8150,9400);else if(t<S)ball=foot(10,t);else if(t<G){const f=clamp((t-S)/(G-S)),a=foot(10,S);ball=[lerp(a[0],916,f),lerp(a[1],207,f)-18*Math.sin(Math.PI*f)];}else ball=[lerp(916,928,smooth((t-G)/500)),207+4*smooth((t-G)/500)];
 const label=t<1700?'يونايتد يتقدم من منتصف الملعب':t<3200?'التحام والكرة تصل إلى الجناح':t<7700?'اختراق من الجهة اليسرى أمام دفاع برشلونة':t<8150?'تدخل المدافع وقطع الكرة':t<9400?'تشتيت أرضي غير موفق نحو سكولز':t<S?'سكولز قادم من الخلف ويهيئ قدمه للتسديد':t<G?'صاروخية من خارج منطقة الجزاء!':t<13500?'هدف! الكرة في الزاوية العليا':t<17700?'سكولز ينطلق فرحًا':t<23000?'الزملاء يحتفلون مع سكولز':'فرحة المدرجات';return {A,D,k,ball,label};
}
function r177Pose(e,t,side){const body=e.querySelector('.r56-body');if(!body)return;const S=R177_SCHOLES.shot,G=R177_SCHOLES.goal,sign=side===0?1:-1,wind=smooth((t-S+450)/450)*(1-smooth((t-S)/550)),jump=t>=17200&&t<18100?Math.sin(Math.PI*clamp((t-17200)/900))*10:0;body.setAttribute('transform',`translate(0 ${-jump}) rotate(${sign*-13*wind})`);const legs=body.children[0],socks=body.children[1],boots=body.children[2],arms=body.children[4];const k=wind;legs.setAttribute('d',`M-5 6L-7 15L-8 20 M5 6L${7+8*sign*k} ${15-5*k}L${8+12*sign*k} ${20-12*k}`);socks.setAttribute('d',`M-7 13L-8 19 M${7+8*sign*k} ${13-5*k}L${8+12*sign*k} ${19-12*k}`);boots.setAttribute('d',`M-8 20h-4 M${8+12*sign*k} ${20-12*k}h4`);const cheer=t>=G+2200&&t<24000;arms.setAttribute('d',cheer?'M-9 -8L-19 -12L-24 -18 M9 -8L19 -12L24 -18':'M-9 -8L-14 0L-13 5 M9 -8L14 0L13 5');}

const R175_A0=[[65,250],[425,125],[480,310],[625,410],[682,155],[740,288],[820,194],[845,247],[854,293],[792,240],[888,45]];
const R175_D0=[[870,200],[862,226],[871,254],[872,281],[866,306],[825,217],[822,268],[791,290],[760,170],[688,323]];
function r175Time(ms){return ms<49650?ms:ms<54650?lerp(4300,8500,clamp((ms-49650)/5000)):lerp(5300,8300,clamp((ms-54650)/5000));}
function r175Frame(ms){
 const S=R175_AYALA.shot,G=R175_AYALA.goal,at=p=>r124At(p,ms),spot=[908,42];
 const A=R175_A0.map(([x,y],i)=>{if(i===10)return at([[0,875,38],[4800,880,38],[5500,891,40],[S,899,42],[6700,886,56],[G,872,70],[11000,810,140],[15500,740,310],[20500,680,455],[26000,672,455],[33000,677,446],[38500,720,380],[44000,712,325],[49650,690,300]]);if(i===0)return [x+12*smooth((ms-G)/16000),y];const f=smooth((ms-4800)/1900);x+=(i>=5?8:5)*f;y+=(i%2?9:-7)*f;if(ms>G){const q=smooth((ms-G-650-(i%4)*450)/9500);const a=i*2.399;const c=smooth((ms-19500)/6500);x=lerp(x,lerp(685+Math.cos(a)*48,672+Math.cos(a)*28,c),q);y=lerp(y,lerp(355+Math.sin(a)*35,448+Math.sin(a)*14,c),q);const back=smooth((ms-33500-(i%3)*500)/12000);x=lerp(x,520+i*17,back);y=lerp(y,125+(i%5)*57,back);}return [x,y];});
 const D=R175_D0.map(([x,y],i)=>{const f=smooth((ms-4800)/1800),back=smooth((ms-G-900)/5000);return [x+(i<5?8:14)*f-18*back,y+((i%2)*2-1)*6*f+((i%3)-1)*18*back];});
 const k=at([[0,891,249],[S,891,249],[6350,888,247],[6800,890,235],[7100,897,225],[G,904,219],[8200,897,219],[11000,887,250]]);
 let ball=spot;if(ms>=S&&ms<G){const f=clamp((ms-S)/(G-S));const u=1-f;ball=[u*u*u*908+3*u*u*f*802+3*u*f*f*872+f*f*f*916,u*u*u*42+3*u*u*f*100+3*u*f*f*205+f*f*f*220];}else if(ms>=G)ball=[lerp(916,929,smooth((ms-G)/360)),220+10*smooth((ms-G)/800)];
 const label=ms<S?'ركنية · أيالا يستعد واللاعبون يتزاحمون أمام المرمى':ms<G?'الكرة تلتف مباشرة نحو المرمى!':ms<10800?'هدف أولمبي! دخلت الركنية مباشرة':ms<20500?'أيالا يركض نحو دكة فريقه':ms<33500?'احتفال جماعي ورفع القميص':ms<41000?'فرحة الجماهير والدكة':'العودة إلى الملعب';return {A,D,k,ball,label};
}
function r175Pose(e,t,side,color){const body=e.querySelector('.r56-body');if(body){const q=t>=5450&&t<6250?Math.sin(Math.PI*clamp((t-5450)/800)):0;body.setAttribute('transform',q?`rotate(${side===0?-18*q:18*q})`:'');}let arms=e.querySelector('.r175-arms');if(!arms){arms=svg('path',{class:'r175-arms',d:'M-7 -5 L-20 -15 M7 -5 L20 -15',fill:'none',stroke:color,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('opacity',t>=8100&&t<34000?'1':'0');let shirt=e.querySelector('.r175-shirt');if(!shirt){shirt=svg('g',{class:'r175-shirt'});shirt.append(svg('path',{d:'M-15 -7 L-26 -1 L-22 9 L-14 5 L-14 23 L14 23 L14 5 L22 9 L26 -1 L15 -7 L6 -8 Q0 -1 -6 -8Z',fill:'#fafafa',stroke:'#bec6cc','stroke-width':1.2}));shirt.append(svg('path',{d:'M0 13 C-10 7 -7 0 0 5 C7 0 10 7 0 13',fill:'#c83545'}));e.append(shirt);}shirt.setAttribute('display',t>=23000&&t<29000?'inline':'none');}

// Goal 51: Valverde direct free kick; original celebration and three replay angles.
const R174_A0=[[65,250],[310,110],[290,215],[310,345],[380,415],[570,95],[625,380],[815,155],[805,315],[714,300],[624,329]];
const R174_D0=[[751,214],[751,237],[751,260],[751,283],[814,155],[830,177],[825,316],[799,340],[690,170],[675,390]];
function r174Time(ms){return ms<40000?ms:ms<46000?lerp(0,3400,clamp((ms-40000)/6000)):ms<52000?lerp(650,3400,clamp((ms-46000)/6000)):lerp(850,3300,clamp((ms-52000)/6100));}
function r174Frame(ms){
 const S=R174_VALVERDE.shot,G=R174_VALVERDE.goal,at=(p,t=ms)=>r124At(p,t),spot=[662,315],end=[924,210];
 const runner=[[0,624,329],[650,632,325],[1050,642,320],[S,652,311],[1950,666,305],[G,677,304],[3100,695,310],[5000,740,351],[7200,792,405],[8600,825,449],[10000,844,459],[11600,844,459],[14200,844,449],[23000,844,449],[25500,833,433],[28500,790,399],[30500,747,392],[32100,747,390],[34100,732,386],[35500,716,373],[38000,680,342],[40000,655,320]];
 const A=R174_A0.map(([x,y],i)=>{if(i===10)return at(runner);if(i===0)return [x,y];const f=smooth((ms-S)/1400);x+= (i>=5?13:4)*f;y+=(i%2?4:-4)*f;if(ms>=G){if(i>=5){const c=smooth((ms-3400-(10-i)*240)/7200),a=i*2.399;x=lerp(x,844+Math.cos(a)*29,c);y=lerp(y,444+Math.sin(a)*21,c);const back=smooth((ms-24500-(i%3)*500)/12000);x=lerp(x,615+i*10,back);y=lerp(y,280+(i-7)*36,back);}else{x+=45*smooth((ms-G)/12000);}}return [x,y];});
 const D=R174_D0.map(([x,y],i)=>{const f=smooth((ms-G-500)/3600);return [x-(i<4?12:20)*f,y+((i%2)*2-1)*14*f+5*Math.sin(ms/1000+i)*f];});
 const k=at([[0,890,250],[S,890,250],[1800,891,247],[G,900,218],[2800,900,211],[4100,895,220],[6500,885,250]]);
 let ball=spot;if(ms>=S&&ms<G){const f=clamp((ms-S)/(G-S));ball=[lerp(spot[0],end[0],f),lerp(spot[1],end[1],f)-17*Math.sin(Math.PI*f)];}else if(ms>=G)ball=[lerp(end[0],929,smooth((ms-G)/250)),end[1]+8*smooth((ms-G)/600)];
 const label=ms<S?'فالفيردي يستعد · الحائط والحارس في مواقعهم':ms<G?'تسديدة صاروخية فوق الحائط!':ms<4000?'هدف! صاروخية تسكن الشباك!':ms<8600?'فالفيردي ينطلق صارخًا نحو الجماهير':ms<11600?'انزلاق على الركبتين وذراعان ممدودتان!':ms<25000?'فرحة كبيرة وتجمع الزملاء':ms<30500?'فالفيردي يعود مع زملائه':ms<35500?'يرفع قبضتيه ويشعل المدرجات!':'تحية الجماهير والعودة إلى الملعب';
 return {A,D,k,ball,label};
}
function r174Pose(e,t,side,color){
 const body=e.querySelector('.r56-body');if(!body)return;
 let p=e.querySelector('.r174-pose');if(!p){p=svg('g',{class:'r174-pose'});for(const [cls,stroke,w] of [['legs','#e0ad85',5],['socks',color,5.5],['boots','#20282b',5],['arms','#e0ad85',4.8],['shirt',color,13],['shorts','#18232a',9]])p.append(svg('path',{class:'r174-'+cls,fill:'none',stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'}));p.append(svg('circle',{class:'r174-head',r:6.5,fill:'#e0ad85',stroke:'#49372b','stroke-width':'.7'}));p.append(svg('path',{class:'r174-hair',fill:'none',stroke:'#332720','stroke-width':3,'stroke-linecap':'round'}));e.append(p);}
 const active=t>=700&&t<1950||t>=R174_VALVERDE.goal&&t<38500;
 body.style.visibility=active?'hidden':'visible';p.setAttribute('display',active?'inline':'none');if(!active)return;
 const run=t<1575||t>=3100&&t<8600||t>=25000&&t<30000||t>=35500;
 const slide=t>=8600&&t<11600,pump=t>=30500&&t<35500,shot=t>=1350&&t<1950,phi=t/85,step=run?Math.sin(phi):0;
 let hip=[0,4],head=[0,-15],k1=[-6+step*9,13],k2=[6-step*9,13],f1=[-8+step*14,21],f2=[8-step*14,21],el1=[-13,-2+step*6],el2=[13,-2-step*6],hand1=[-15,6+step*10],hand2=[15,6-step*10];
 if(shot){const q=Math.sin(Math.PI*clamp((t-1350)/600));hip=[-2,3];head=[4,-15];k1=[-7,14];f1=[-9,21];k2=[8+9*q,8-7*q];f2=[10+16*q,17-15*q];el1=[-13,-5];hand1=[-23,-10];el2=[13,-2];hand2=[23,-5];}
 else if(slide){hip=[0,7];head=[-9,-10];k1=[11,17];k2=[18,17];f1=[-1,21];f2=[7,22];el1=[-14,-7];el2=[13,-4];hand1=[-26,-12];hand2=[26,-10];}
 else if(pump){const q=Math.sin((t-30500)/210);head=[0,-16];el1=[-16,-10];el2=[16,-10];hand1=[-13,-27+4*q];hand2=[13,-27-4*q];}
 else if(t>=1950&&t<3100||t>=5200&&t<8600||t>=11600&&t<14500){el1=[-15,-8];el2=[15,-8];hand1=[-25,-16];hand2=[25,-16];}
 const chest=[(hip[0]+head[0])*.5,(hip[1]+head[1])*.5],line=(...a)=>a.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),set=(cls,d)=>p.querySelector('.r174-'+cls).setAttribute('d',d),mid=(a,b)=>a.map((v,i)=>(v+b[i])/2);
 p.setAttribute('transform',`scale(${side===0?1:-1} 1)`);set('legs',line(hip,k1,f1)+line(hip,k2,f2));set('socks',line(mid(k1,f1),f1)+line(mid(k2,f2),f2));set('boots',line(f1,[f1[0]-4,f1[1]])+line(f2,[f2[0]+4,f2[1]]));set('arms',line(chest,el1,hand1)+line(chest,el2,hand2));set('shorts',line(hip,mid(hip,k1))+line(hip,mid(hip,k2)));set('shirt',line(hip,[head[0],head[1]+7]));const h=p.querySelector('.r174-head');h.setAttribute('cx',head[0]);h.setAttribute('cy',head[1]);set('hair',line([head[0]-4,head[1]-4],[head[0],head[1]-6],[head[0]+4,head[1]-4]));
}

// Goal 49: long clearance, duel on the right side of halfway, Rooney's first-time lob.
const R172_A=[
 [[0,65,250],[7250,85,250]],
 [[0,156,99],[3500,200,103],[7250,290,108]],
 [[0,145,194],[3500,200,195],[7250,285,205]],
 [[0,150,290],[3500,204,285],[7250,288,287]],
 [[0,173,394],[3500,223,390],[7250,306,390]],
 [[0,275,117],[3500,331,128],[7250,406,139]],
 [[0,245,230],[3500,330,232],[7250,419,235]],
 [[0,320,342],[3500,377,338],[7250,457,322]],
 [[0,407,97],[3500,468,108],[7250,535,120]],
 [[0,410,246],[3500,466,238],[7250,560,230]],
 [[0,435,382],[1000,450,378],[2100,463,370],[2750,470,362],[3200,478,357],[3550,483,352],[3950,497,348],[4400,515,343],[4650,526,339],[5200,545,336],[7250,585,325]]
];
const R172_D=[
 [[0,210,82],[3500,258,91],[7250,336,104]],
 [[0,218,174],[3500,282,190],[7250,359,199]],
 [[0,220,310],[3500,279,306],[7250,363,300]],
 [[0,223,438],[3500,283,427],[7250,372,423]],
 [[0,350,139],[3500,401,146],[7250,475,165]],
 [[0,348,264],[3500,420,267],[7250,490,270]],
 [[0,460,387],[1700,479,379],[2500,487,372],[3000,490,365],[3400,489,368],[3750,477,385],[4200,481,395],[4650,496,390],[7250,555,370]],
 [[0,507,118],[3500,558,130],[7250,625,151]],
 [[0,540,242],[3500,579,248],[7250,653,254]],
 [[0,596,350],[3500,641,343],[7250,700,330]]
];
function r172Time(ms){return ms<29800?ms:ms<37600?lerp(0,7800,clamp((ms-29800)/7800)):ms<45000?lerp(2800,7800,clamp((ms-37600)/7400)):lerp(4450,7950,clamp((ms-45000)/7958));}
function r172Frame(ms){
 const S=R172_ROONEY.shot,G=R172_ROONEY.goal,t=Math.min(ms,G),at=(r,u=t)=>r124At(r,u);
 const foot=(i,u)=>{const [x,y]=at(R172_A[i],u);return [x+9,y+4];};
 const flight=(a,b,u,v,h)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 let ball,z=0;
 if(t<1900){ball=flight(foot(6,0),[465,368],0,1900,40);z=12*Math.sin(Math.PI*t/1900);}
 else if(t<3050){ball=flight([465,368],[484,359],1900,3050,18);z=8*Math.sin(Math.PI*(t-1900)/1150);}
 else if(t<3750){ball=flight([484,359],foot(10,3750),3050,3750,17);z=10*Math.sin(Math.PI*(t-3050)/700);}
 else if(t<S){ball=foot(10,t);}
 else if(t<6600){ball=flight(foot(10,S),[875,231],S,6600,93);z=20*Math.sin(Math.PI*(t-S)/(6600-S));}
 else {ball=flight([875,231],[910,221],6600,G,29);z=10*Math.sin(Math.PI*(t-6600)/(G-6600));}
 if(ms>G)ball=[lerp(910,925,smooth((ms-G)/260)),221];
 const A=R172_A.map((r,i)=>{let [x,y]=at(r);if(ms>G&&i>0){const f=smooth((ms-G-i*85)/3800);if(i===10){[x,y]=r124At([[G,585,325],[9500,610,370],[13000,619,391],[29800,619,391]],ms);}else if(i>=4){x=lerp(x,619+Math.cos(i*2.4)*30,f);y=lerp(y,391+Math.sin(i*2.4)*25,f);}else{x+=45*f;}}return [x,y];});
 const D=R172_D.map((r,i)=>{let [x,y]=at(r);if(ms>G){const f=smooth((ms-G)/4500);x=lerp(x,x-32,f);y+=((i%2)*2-1)*15*f;}return [x,y];});
 const k=r124At([[0,831,252],[S,818,253],[5200,838,250],[5750,863,242],[6300,888,234],[6750,900,224],[G,902,220],[7900,903,225],[10000,891,250]],ms);
 return {A,D,k,ball,z,label:ms>=G?(ms<9500?'هدف من منتصف الملعب!':'روني يحتفل مع زملائه'):t<1900?'كرة طويلة باتجاه منتصف الملعب':t<3750?'التحام روني مع المدافع والكرة ترتد أمامه':t<S?'روني يراقب الحارس المتقدم ويتهيأ للتسديد':t<6600?'تسديدة عالية من منتصف الملعب · الحارس يتراجع': 'الكرة ترتد أمام المرمى وتتجاوز الحارس!'};
}

// Goal 48: Barcelona circulation outside the box, diagonal through ball and Suarez backheel.
const R171_A=[
 [[0,65,250],[13100,75,250]],
 [[0,465,80],[4500,480,86],[9000,505,85],[13100,540,90]],
 [[0,450,210],[4500,470,212],[9000,494,210],[13100,520,215]],
 [[0,460,350],[4500,480,348],[9000,510,340],[13100,550,335]],
 [[0,675,443],[4500,690,437],[9000,720,420],[13100,760,403]],
 [[0,690,80],[4000,720,75],[7500,742,85],[10000,763,90],[13100,800,100]],
 [[0,600,290],[1600,615,278],[3500,624,281],[6500,638,287],[8500,650,300],[11000,680,295],[13100,710,283]],
 [[0,610,175],[1800,645,176],[3500,660,171],[5000,675,178],[6200,692,205],[7000,681,225],[8500,655,236],[10000,685,223],[12000,742,220],[13100,770,222]],
 [[0,735,180],[3500,755,180],[6000,771,185],[8500,780,191],[10500,804,189],[13100,839,180]],
 [[0,697,344],[1600,688,323],[3500,706,329],[6500,730,327],[8500,716,319],[10000,743,306],[11000,768,286],[11600,787,272],[13100,821,269]],
 [[0,773,274],[2000,786,265],[4500,798,259],[6500,803,251],[8500,796,257],[10000,808,270],[11000,825,286],[11700,846,295],[12200,855,287],[12500,858,283],[13100,866,291]]
];
const R171_D=[
 [[0,625,192],[3000,654,189],[6000,680,210],[8500,680,229],[10500,712,222],[13100,757,235]],
 [[0,645,300],[3000,670,296],[6500,665,299],[8500,666,316],[10000,714,318],[13100,762,315]],
 [[0,706,108],[4500,730,115],[9000,756,121],[13100,802,125]],
 [[0,711,229],[3500,733,220],[6500,735,242],[8500,738,237],[11000,774,250],[13100,811,245]],
 [[0,723,390],[5000,749,384],[9000,765,383],[13100,805,365]],
 [[0,760,164],[5000,780,168],[9500,793,178],[13100,835,182]],
 [[0,772,235],[5000,786,232],[9500,809,233],[13100,843,239]],
 [[0,792,299],[5000,810,291],[9500,818,288],[11200,838,306],[12500,845,300],[13100,852,308]],
 [[0,760,345],[5000,780,339],[9500,795,335],[11000,818,328],[13100,835,325]],
 [[0,810,205],[5000,825,205],[9500,838,210],[13100,865,216]]
];
// Each pass terminates at the receiver's moving foot. Last is a ground through-ball, not a cross.
const R171_SEG=[[0,1100,9,7],[1100,1850,7,7],[1850,2900,7,5],[2900,3650,5,7],[3650,4900,7,7],[4900,5750,7,8],[5750,6450,8,7],[6450,7300,7,7],[7300,8500,7,6],[8500,9650,6,9],[9650,11450,9,9],[11450,12200,9,10],[12200,12500,10,10]];
function r171Time(ms){return ms<19500?ms:lerp(10900,13700,clamp((ms-19500)/6500));}
function r171Frame(ms){
 const S=R171_SUAREZ.shot,G=R171_SUAREZ.goal,t=Math.min(ms,G),at=(r,u=t)=>r124At(r,u);
 const foot=(i,u)=>{const [x,y]=at(R171_A[i],u);return i===10&&u>=12200?[x+9,y-5]:[x+9,y+4];};
 const fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 let ball;if(t<S){const [u,v,a,b]=R171_SEG.find(q=>t<q[1])||R171_SEG.at(-1);ball=a===b?foot(a,t):fly(foot(a,u),foot(b,v),u,v,0);}else ball=fly(foot(10,S),[910,216],S,G,37);
 if(ms>G)ball=[lerp(910,925,smooth((ms-G)/220)),216];
 const A=R171_A.map((r,i)=>{let [x,y]=at(r);if(ms>G){if(i===10){[x,y]=r124At([[G,866,291],[14400,886,350],[16000,875,425],[19500,875,425]],ms);}else if(i>=5){const f=smooth((ms-G-i*65)/3100);x=lerp(x,867+Math.cos(i*2.4)*23,f);y=lerp(y,414+Math.sin(i*2.4)*20,f);}else if(i>0){x+=38*smooth((ms-G)/5000);y+=5*Math.sin(ms/750+i)*smooth((ms-G)/3500);}}return [x,y];});
 const D=R171_D.map((r,i)=>{let [x,y]=at(r);if(ms>G){const f=smooth((ms-G-i*50)/4500);x=lerp(x,x-40-i*3,f);y+=((i%2)*2-1)*12*f;}return [x,y];});
 const k=[890-12*smooth((t-11600)/900)+8*smooth((t-S)/(G-S)),250+14*smooth((t-11700)/800)-34*smooth((t-S)/(G-S))];if(ms>G+1100){k[0]=lerp(k[0],891,smooth((ms-G-1100)/2000));k[1]=lerp(k[1],250,smooth((ms-G-1100)/2000));}
 return {A,D,k,ball,label:ms>=G?(ms<14700?'هدف بالكعب!':'سواريز يحتفل مع زملائه'):t<2900?'برشلونة يتبادل الكرة خارج المنطقة':t<6450?'تمريرات قصيرة أمام دفاع متكتل':t<9650?'تدوير الكرة للجهة اليمنى':t<11450?'اختراق المساحة بين المدافعين':t<12200?'تمريرة أرضية بينية نحو سواريز':t<S?'سواريز يهيئ كعبه أمام المرمى':'كعب على الطائر · كرة مرتفعة نحو الزاوية البعيدة!'};
}
function r171Pose(e,t,side,color){
 const body=e.querySelector('.r56-body');let p=e.querySelector('.r171-heel');if(!p){p=svg('g',{class:'r171-heel'});p.append(svg('path',{class:'r171-leg',fill:'none',stroke:'#dba37b','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'}),svg('path',{class:'r171-boot',fill:'none',stroke:'#222831','stroke-width':4,'stroke-linecap':'round'}));e.append(p);}
 const active=t>=12200&&t<12950,f=smooth((t-12200)/300),g=smooth((t-12500)/450),a=side===0?1:-1;
 if(body)body.setAttribute('transform',active?`rotate(${a*(22*f-40*g)})`:'');p.setAttribute('opacity',active?'1':'0');p.setAttribute('transform',`scale(${a} 1)`);p.querySelector('.r171-leg').setAttribute('d',`M5 6 L${8+4*f} ${12-9*f} L${9+6*f-9*g} ${19-24*f+18*g}`);p.querySelector('.r171-boot').setAttribute('d',`M${6+6*f-9*g} ${19-24*f+18*g}h8`);
}

// V198: Bale. Six deliberate passes, one loose-ball recovery; nine reference frames.
// A: keeper, three defenders, Modric, Marcelo, right-back, Casemiro, Ronaldo, Kroos, Bale.
const R170_A=[
 [[0,65,250],[28250,85,250]],
 [[0,340,100],[8000,385,103],[14000,435,106],[20500,485,103],[28250,560,110]],
 [[0,312,285],[1800,335,281],[3500,348,274],[8500,390,268],[14000,440,268],[20500,490,260],[28250,570,250]],
 [[0,344,195],[3500,368,190],[8500,398,183],[14000,448,190],[20500,505,195],[28250,585,195]],
 [[0,440,405],[1800,467,414],[3500,505,417],[6000,565,419],[8500,607,403],[8900,614,386],[9250,598,395],[9550,590,403],[12500,582,398],[15500,609,395],[20500,655,375],[25000,680,367],[28250,704,360]],
 [[0,466,68],[8000,540,65],[14000,620,65],[18000,698,67],[22000,745,70],[24200,780,76],[25000,796,88],[25700,800,105],[26150,789,116],[26500,793,119],[26750,805,109],[28250,815,110]],
 [[0,508,447],[6000,560,442],[10000,620,435],[15000,665,430],[20000,700,415],[25000,735,394],[28250,760,380]],
 [[0,453,253],[3500,495,256],[6000,535,273],[8500,570,292],[9550,605,296],[10000,619,283],[10450,630,272],[10800,640,280],[11200,645,294],[11800,635,299],[14000,645,284],[16500,669,284],[19000,690,290],[20700,685,303],[22000,668,309],[22900,674,307],[25000,700,303],[28250,730,302]],
 [[0,510,135],[8000,571,121],[12500,624,108],[13900,650,103],[15400,685,112],[16500,706,130],[17800,728,163],[19100,737,198],[20000,729,229],[20700,713,253],[22000,757,251],[25000,853,232],[26750,865,239],[28250,878,252]],
 [[0,407,220],[3500,430,226],[8000,481,239],[11000,508,251],[12500,536,260],[13300,553,256],[13900,570,247],[16500,593,243],[21000,625,238],[25000,675,233],[28250,700,222]],
 [[0,556,275],[8000,640,267],[14000,700,257],[19000,766,245],[23500,798,244],[25000,815,245],[26750,824,235],[27200,816,229],[27550,813,229],[28250,819,230]]
];
const R170_D=[
 [[0,472,329],[3500,538,358],[6000,591,400],[8500,633,405],[8900,636,388],[9550,621,382],[14000,641,350],[22000,723,340],[28250,782,338]],
 [[0,496,257],[8500,620,268],[9550,627,279],[10000,638,265],[10450,644,264],[10800,651,278],[11200,655,289],[11800,646,303],[14000,660,310],[20700,700,345],[28250,745,350]],
 [[0,510,190],[8000,570,219],[9550,595,243],[10450,613,252],[11200,628,275],[11800,626,271],[14000,647,251],[20500,687,251],[28250,745,235]],
 [[0,575,78],[9000,640,82],[14000,696,84],[18000,752,98],[22000,782,88],[25000,815,99],[26750,831,111],[28250,831,100]],
 [[0,581,153],[9000,638,147],[15000,712,145],[18000,751,170],[19100,756,200],[20000,749,227],[20700,737,242],[22000,770,200],[26750,832,145],[28250,837,157]],
 [[0,620,270],[9000,665,253],[15000,720,232],[18000,749,235],[19100,762,240],[20000,755,250],[20700,745,267],[22000,820,228],[26750,844,224],[28250,849,225]],
 [[0,610,370],[9000,675,370],[16000,745,365],[22000,815,341],[28250,850,345]],
 [[0,664,121],[9000,700,127],[16000,775,141],[22000,805,150],[25000,821,135],[26750,828,127],[28250,864,178]],
 [[0,688,248],[9000,728,250],[16000,799,250],[22000,862,272],[26750,874,270],[28250,883,269]],
 [[0,675,325],[9000,730,327],[16000,805,322],[22000,850,310],[28250,879,302]]
];
// Exactly six intentional passes: defender > Modric > Casemiro; Kroos > Ronaldo > Casemiro > Marcelo > Bale.
const R170_PASSES=[[1800,3500,2,4],[8900,9550,4,7],[13900,15400,9,8],[20700,22000,8,7],[22900,25000,7,5],[26750,27550,5,10]];
function r170Frame(ms){
 const S=R170_BALE.shot,G=R170_BALE.goal,C=26750,t=Math.min(ms,G),at=(r,u=t)=>r124At(r,u),foot=(i,u)=>{const [x,y]=at(R170_A[i],u);return [x+9,y+4];},oppFoot=(i,u)=>{const [x,y]=at(R170_D[i],u);return [x-6,y+4];};
 const fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)];};
 const strike=[823,202];let ball;
 const pass=R170_PASSES.find(([u,v])=>t>=u&&t<v);
 if(pass){const [u,v,a,b]=pass;ball=fly(foot(a,u),b===10?strike:foot(b,v),u,v,b===10?36:a===9?18:a===7&&b===5?25:0);}
 else if(t<1800)ball=foot(2,t);
 else if(t<8900)ball=foot(4,t);
 else if(t<11200)ball=foot(7,t);
 else if(t<11500)ball=fly(foot(7,11200),oppFoot(1,11500),11200,11500,0);
 else if(t<12500)ball=fly(oppFoot(1,11500),foot(9,12500),11500,12500,0);
 else if(t<13900)ball=foot(9,t);
 else if(t<20700)ball=foot(8,t);
 else if(t<22900)ball=foot(7,t);
 else if(t<C)ball=foot(5,t);
 else ball=fly(strike,[910,209],S,G,9);
 if(ms>G)ball=[lerp(910,925,smooth((ms-G)/180)),209];
 const A=R170_A.map((r,i)=>{let [x,y]=at(r);if(ms>G){if(i===10){[x,y]=r124At([[G,819,230],[29200,819,230],[30300,844,198],[32000,884,105],[33700,883,65],[34900,875,53],[40000,875,53],[45467,875,53]],ms);}else if(i>=5){const f=smooth((ms-G-1000-i*120)/6400);x=lerp(x,875+Math.cos(i*2.4)*22,f);y=lerp(y,62+Math.sin(i*2.4)*17,f);if(ms>37000){x+=2*Math.sin(ms/620+i);y+=2*Math.cos(ms/700+i);}}else if(i>0){const f=smooth((ms-G)/12000);x+=95*f;y+=7*Math.sin(ms/900+i)*f;}}return [x,y];});
 const D=R170_D.map((r,i)=>{let [x,y]=at(r);if(ms>G){const f=smooth((ms-G-800-i*100)/8500);x=lerp(x,Math.max(610,x-70-i*3),f);y+=((i%2)*2-1)*14*f;}return [x,y];});
 const k=[891+5*smooth((t-S)/700),250-39*smooth((t-S-100)/600)];if(ms>G+1700){k[0]=lerp(k[0],890,smooth((ms-G-1700)/2500));k[1]=lerp(k[1],250,smooth((ms-G-1700)/2500));}
 const label=ms>=G?(ms<30300?'مقصية مذهلة في الشباك!':ms<34900?'بيل ينطلق بذراعين مفتوحتين':'انزلاق أمام الراية وفرحة الزملاء'):t<3500?'مدافع ريال مدريد يناول مودريتش':t<8900?'مودريتش يتقدم على الطرف · تمويه وعودة':t<9550?'مودريتش يمرر للعمق':t<11200?'كاسيميرو يحاول تجاوز لاعبين':t<12500?'قطع الكرة من كاسيميرو · ترتد نحو كروس':t<13900?'كروس يستعيد الكرة في منتصف الملعب':t<15400?'كروس يحول اللعب إلى رونالدو يسارًا':t<19100?'رونالدو يستلم ويدخل نحو المنتصف':t<20700?'ثلاثة مدافعين يغلقون زاوية التصويب':t<22000?'رونالدو يعيد الكرة لكاسيميرو':t<22900?'كاسيميرو يرفع رأسه ويرى مارسيلو':t<25000?'كرة طويلة إلى مارسيلو في الجناح الأيسر':t<C?'مارسيلو يلف الكرة ويهيئ العرضية':t<S?'عرضية مارسيلو · بيل يرتقي للمقصية':'بيل يسدد على الطائر!';
 return {A,D,k,ball,label};
}
// Custom articulated silhouette: kick leg extends up while the other folds, then landing.
function r170Pose(e,t,side,color){
 const S=R170_BALE.shot,G=R170_BALE.goal,body=e.querySelector('.r56-body');
 let p=e.querySelector('.r170-pose');
 if(!p){p=svg('g',{class:'r170-pose'});p.append(svg('path',{class:'r170-limbs',stroke:'#dba37b','stroke-width':5,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}),svg('path',{class:'r170-shirt',fill:color,stroke:'#18232a','stroke-width':1.2}),svg('circle',{class:'r170-head',r:5.5,fill:'#dba37b',stroke:'#302820','stroke-width':1}),svg('path',{class:'r170-boots',stroke:'#20282b','stroke-width':4,fill:'none','stroke-linecap':'round'}));e.append(p);}
 const active=t>=27050&&t<29350,slide=t>=33500&&t<40000;body.style.visibility=active||slide?'hidden':'visible';p.setAttribute('display',active||slide?'inline':'none');if(!active&&!slide)return;
 // Pose coordinates are relative to the grounded player, not the camera.
 const z=t<S?clamp((t-27050)/(S-27050)):clamp((t-S)/600),q=t<S?z:1-z;
 let head,hip,k1,f1,k2,f2,arm1,arm2;
 if(slide||t>=S+600){head=[-17,7];hip=[3,10];k1=[13,8];f1=[24,11];k2=[11,15];f2=[24,17];arm1=[-25,0];arm2=[-8,21];}
 else {head=[-14*q,-15+9*q];hip=[0,5-18*q];k1=[5+4*q,13-28*q];f1=[8+2*q,20-47*q];k2=[-8,13-10*q];f2=[-12,20-8*q];arm1=[-20,-2];arm2=[12,2];}
 const chest=[(head[0]+hip[0])/2,(head[1]+hip[1])/2],path=(a,b,c)=>`M${a.join(' ')}L${b.join(' ')}L${c.join(' ')}`;
 p.setAttribute('transform',`scale(${side===0?1:-1} 1)`);p.querySelector('.r170-limbs').setAttribute('d',path(hip,k1,f1)+path(hip,k2,f2)+path(chest,[(chest[0]+arm1[0])/2,chest[1]+5],arm1)+path(chest,[(chest[0]+arm2[0])/2,chest[1]+5],arm2));
 p.querySelector('.r170-shirt').setAttribute('d',`M${head[0]+5} ${head[1]+5} L${hip[0]+5} ${hip[1]-2} L${hip[0]-5} ${hip[1]+4} L${head[0]-5} ${head[1]+9}Z`);p.querySelector('.r170-head').setAttribute('cx',head[0]);p.querySelector('.r170-head').setAttribute('cy',head[1]);p.querySelector('.r170-boots').setAttribute('d',`M${f1[0]-3} ${f1[1]}h7 M${f2[0]-3} ${f2[1]}h7`);
}

// V194: dedicated post-goal crowd cutaway for goal 45 only.
function r194Crowd(parent,color,team,reduced){
 const panel=document.createElement('div');panel.id='r194Crowd45';panel.setAttribute('aria-hidden','true');
 Object.assign(panel.style,{position:'absolute',inset:'0',zIndex:'40',display:'none',overflow:'hidden',background:'#101923',pointerEvents:'none'});
 const picture=svg('svg',{viewBox:'0 0 960 500',preserveAspectRatio:'xMidYMid slice',width:'100%',height:'100%'});panel.append(picture);
 const add=(p,t,a)=>{const e=svg(t,a);p.append(e);return e;};
 add(picture,'rect',{width:960,height:500,fill:'#172330'});
 const fans=[],flags=[];const shades=['#ead5b8','#b87c55','#85543d','#dba77c','#e5e6e9','#343b48'];
 const rng=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
 for(let row=0;row<6;row++){
  const y=65+row*75,scale=.66+row*.11;
  add(picture,'rect',{x:0,y:y+21,width:960,height:21,fill:row%2?'#293645':'#394653'});
  add(picture,'path',{d:`M0 ${y+40}H960`,stroke:'#0b141b','stroke-width':5});
  for(let col=0;col<26-row;col++){
   const n=row*31+col,x=(col+.5)*960/(26-row)+(rng(n+4)-.5)*15,skin=shades[Math.floor(rng(n+23)*4)],shirt=rng(n+1)<.68?color:rng(n+2)<.5?'#f1f3f5':'#222d39';
   const fan=add(picture,'g',{});const body=add(fan,'g',{});
   add(body,'path',{d:'M-12 12 Q0 5 12 12 L16 34 L-16 34Z',fill:shirt,stroke:'#16202b','stroke-width':1.5});
   add(body,'circle',{cx:0,cy:0,r:8.8,fill:skin});
   add(body,'path',{d:'M-8 -2 Q-5 -13 5 -9 Q10 -7 8 -1',fill:'#25212a'});
   const left=add(body,'path',{d:'M-10 14 L-20 3 L-23 -10',stroke:shirt,'stroke-width':7,'stroke-linecap':'round',fill:'none'});
   const right=add(body,'path',{d:'M10 14 L20 3 L23 -10',stroke:shirt,'stroke-width':7,'stroke-linecap':'round',fill:'none'});
   add(body,'circle',{cx:-23,cy:-10,r:3.5,fill:skin});add(body,'circle',{cx:23,cy:-10,r:3.5,fill:skin});
   fans.push({fan,body,x,y:y+(rng(n+7)-.5)*14,scale,phase:rng(n+8)*Math.PI*2});
  }
 }
 for(let i=0;i<7;i++){const x=65+i*139,y=150+(i%3)*80;const g=add(picture,'g',{transform:`translate(${x} ${y})`});add(g,'path',{d:'M0 65V-48',stroke:'#dbe1e8','stroke-width':3});const f=add(g,'path',{fill:color,stroke:'#ffffff','stroke-opacity':'.6','stroke-width':1.5});flags.push({f,i});}
 const shade=add(picture,'rect',{x:0,y:0,width:960,height:42,fill:'#0b131e','fill-opacity':'.8'});
 const badge=document.createElement('div');Object.assign(badge.style,{position:'absolute',left:'0',right:'0',bottom:'0',padding:'12px 16px',textAlign:'center',color:'#fff',background:'linear-gradient(transparent,#081019 30%)',fontFamily:'inherit',fontWeight:'800',fontSize:'clamp(16px,3vw,26px)'});badge.textContent='فرحة جماهير '+team;panel.append(badge);
 if(getComputedStyle(parent).position==='static')parent.style.position='relative';parent.append(panel);
 let last=-100;
 return {draw(ms){const visible=ms>=15000&&ms<19000;panel.style.display=visible?'block':'none';if(!visible||ms-last<45)return;last=ms;const t=reduced?0:ms-15000;
  for(const {fan,body,x,y,scale,phase} of fans){const jump=Math.max(0,Math.sin(t/140+phase))*12;fan.setAttribute('transform',`translate(${x.toFixed(1)} ${(y-jump).toFixed(1)}) scale(${scale.toFixed(2)})`);body.setAttribute('transform',`rotate(${(Math.sin(t/190+phase)*8).toFixed(1)})`);}
  for(const {f,i} of flags){const w=Math.sin(t/170+i)*15;f.setAttribute('d',`M0 -48 Q25 ${-55+w} 55 -45 T100 -48 L100 -5 Q75 ${-12+w} 50 -4 T0 -5Z`);}
 },remove(){panel.remove();}};
}

// Independent long transition: opposition attack, misplaced pass, turnover, wing run, cut inside, low shot.
const R124_ATTACK_PATHS=[
 [[0,180,235],[1500,195,225],[2900,238,220],[4400,315,180],[6200,435,165],[8000,535,145],[10500,645,165],[13700,700,190]],
 [[0,105,110],[2900,135,125],[4800,320,105],[7000,500,95],[9200,650,108],[12000,740,130],[13700,780,145]],
 [[0,155,365],[2900,190,350],[4800,365,345],[7000,520,365],[9500,660,360],[13700,785,315]],
 [[0,255,335],[2900,280,340],[4800,365,335],[6500,475,315],[8000,575,325],[9500,680,335],[11000,715,315],[12000,735,285],[12800,750,258],[13700,765,242]]
];
const R124_DEFENCE_PATHS=[
 [[0,185,100],[950,190,125],[1850,206,152],[2900,220,185],[4400,300,205],[7200,520,200],[10000,545,220],[13700,650,200]],
 [[0,295,220],[1500,285,215],[2900,280,210],[5500,430,248],[8500,550,247],[11000,640,255],[13700,720,205]],
 [[0,340,335],[2900,330,330],[4800,430,330],[6500,512,318],[8000,590,309],[9500,700,318],[11000,735,295],[12000,758,284],[12800,735,293],[13700,730,305]],
 [[0,390,145],[2900,380,150],[5500,510,145],[8500,650,170],[11000,700,175],[13700,795,180]]
];
function r124At(path,ms){let i=0;while(i<path.length-2&&ms>=path[i+1][0])i++;const [t,x,y]=path[i],[u,X,Y]=path[i+1],f=clamp((ms-t)/(u-t));return [lerp(x,X,f),lerp(y,Y,f)];}
// Fourth clip: flank progression, man-to-man marking, low cutback and quick return to halfway.
const R125_ATTACK_PATHS=[
 [[0,405,112],[1500,478,104],[3000,565,95],[4500,635,92],[5500,710,100],[6500,786,105],[7300,847,115],[7750,866,128],[8250,871,145]],
 [[0,375,370],[1500,455,365],[3000,535,363],[4500,610,355],[6000,675,345],[7300,725,330],[8250,760,318]],
 [[0,425,245],[1500,490,245],[3000,560,254],[4500,620,260],[6000,675,265],[7300,725,272],[8250,755,278]],
 [[0,485,198],[1500,545,193],[3000,605,207],[4500,665,208],[5500,710,222],[6500,750,236],[7300,791,248],[7750,820,252],[8250,857,254]]
];
const R125_DEFENCE_PATHS=[
 [[0,439,130],[1500,512,124],[3000,602,120],[4500,670,118],[5500,743,124],[6500,812,132],[7300,852,149],[8250,873,167],[10500,852,185]],
 [[0,409,348],[1500,487,342],[3000,563,338],[4500,640,330],[6000,707,320],[7300,759,305],[8250,788,298],[10500,780,302]],
 [[0,459,267],[1500,522,267],[3000,591,277],[4500,651,283],[6000,708,286],[7300,756,292],[8250,786,299],[10500,790,305]],
 [[0,513,216],[1500,574,214],[3000,634,226],[4500,693,231],[5500,736,247],[6500,772,260],[7300,810,267],[7750,835,271],[8250,848,276],[10500,852,285]]
];
const R125_RETURN_PATHS=[
 [[8700,871,145],[11000,800,125],[14500,630,123],[17500,540,140],[22000,520,160],[30600,520,160]],
 [[8700,760,318],[11000,710,330],[14500,610,340],[17500,510,350],[22000,495,350],[30600,495,350]],
 [[8700,755,278],[11000,700,287],[14500,590,290],[17500,520,300],[22000,550,300],[30600,550,300]],
 [[8700,857,254],[9300,913,246],[10100,902,247],[12500,750,235],[15000,620,240],[17500,480,250],[22000,480,250],[30600,480,250]]
];
// V127: tie-breaker, build from midfield, switch to the left flank, deep cross,
// far-post volley back across the goalmouth, close-range follow-up, crowd-side group celebration.
const R127_ATTACK_PATHS=[
 [[0,455,305],[1300,535,305],[2800,605,290],[4300,652,275],[5800,670,250],[7500,688,245],[9500,718,248],[11000,760,255],[12150,785,256]],
 [[0,480,105],[1600,550,105],[3300,630,95],[5000,710,96],[6700,768,95],[8200,820,101],[9600,840,110],[11000,849,132],[12150,856,155]],
 [[0,505,365],[2200,590,375],[4000,665,367],[6000,730,366],[8200,790,369],[9600,835,354],[10850,869,327],[12150,873,322]],
 [[0,550,205],[1900,620,205],[4000,696,207],[6200,755,217],[8200,811,218],[9900,849,204],[11000,864,208],[11550,879,216],[12150,895,223]]
];
const R127_DEFENCE_PATHS=[
 [[0,478,318],[1400,522,326],[2800,627,311],[4500,670,302],[6600,725,285],[9500,763,274],[12150,806,266]],
 [[0,547,130],[2200,615,131],[4400,698,130],[6600,786,132],[9000,835,142],[10800,865,166],[12150,879,180]],
 [[0,590,370],[2400,648,361],[4800,740,347],[7800,802,342],[10300,857,314],[11100,879,310],[11600,885,329],[12150,885,329]],
 [[0,630,235],[2400,685,239],[4800,755,239],[7500,815,240],[10000,866,246],[11100,880,249],[12150,886,251]]
];
const R127_CELEBRATE_PATHS=[
 [[12600,785,256],[16000,820,170],[20000,855,78],[24000,876,51],[29750,876,51]],
 [[12600,856,155],[15500,868,100],[18800,881,54],[22500,884,44],[29750,884,44]],
 [[12600,873,322],[15300,895,220],[19200,908,104],[23500,902,54],[29750,902,54]],
 [[12600,895,223],[14300,910,164],[16800,916,93],[20000,900,44],[24000,892,40],[29750,892,40]]
];
function r127Ball(ms,pos){
 const at=(i,t)=>{const p=r124At(R127_ATTACK_PATHS[i],t);return [p[0]+13,p[1]-6];};
 const fly=(from,to,t,u,arc=0)=>{const f=clamp((ms-t)/(u-t));return [lerp(from[0],to[0],f),lerp(from[1],to[1],f)-arc*Math.sin(Math.PI*f)];};
 const foot=i=>[pos[i][0]+13,pos[i][1]-6];
 if(ms<3200)return foot(0);
 if(ms<4050)return fly(at(0,3200),at(3,4050),3200,4050,6);
 if(ms<5700)return foot(3);
 if(ms<6600)return fly(at(3,5700),at(1,6600),5700,6600,13);
 if(ms<9650)return foot(1);
 if(ms<10850)return fly(at(1,9650),at(2,10850),9650,10850,50);
 if(ms<11480)return fly(at(2,10850),[914,250],10850,11480,18);
 if(ms<12150)return fly([914,250],at(3,12150),11480,12150,6);
 return fly(at(3,12150),[924,222],12150,12600,4);
}
const R166_ATTACK_PATHS=[
 [[0,190,245],[1800,290,245],[4200,430,242],[6600,565,240],[8600,680,236],[10200,760,230],[11250,808,225],[12150,850,220]],
 [[0,225,130],[2000,315,128],[4200,460,125],[6600,610,122],[8800,730,120],[12150,825,126]],
 [[0,230,350],[2200,340,352],[4500,500,350],[7000,645,342],[9000,760,338],[12150,852,332]],
 [[0,255,290],[1800,360,288],[4200,495,286],[6600,620,282],[8800,735,274],[12150,830,266]]
];
const R166_DEFENCE_PATHS=[
 [[0,250,215],[2000,340,220],[4300,470,220],[6600,610,218],[9000,735,215],[12150,815,210]],
 [[0,290,265],[2000,380,265],[4300,520,263],[6600,650,260],[9000,770,255],[12150,845,248]],
 [[0,270,315],[2400,365,312],[4800,505,305],[7200,640,298],[9600,760,286],[12150,835,278]],
 [[0,320,180],[2600,425,185],[5200,565,190],[7800,690,192],[10500,800,196],[12150,875,200]]
];
function r166Ball(ms,pos){
 const at=(i,t)=>{const p=r124At(R166_ATTACK_PATHS[i],t);return [p[0]+13,p[1]-6];};
 const fly=(from,to,t,u,arc=0)=>{const f=clamp((ms-t)/(u-t));return [lerp(from[0],to[0],f),lerp(from[1],to[1],f)-arc*Math.sin(Math.PI*f)];};
 const foot=i=>[pos[i][0]+13,pos[i][1]-6];
 if(ms<10900)return foot(0);
 if(ms<12150)return fly(at(0,10900),[906,188],10900,12150,62);
 return fly([906,188],[924,224],12150,12600,6);
}
// Sixth clip: diagonal pass, right-wing one-on-one, cut inside and curling shot.
const R128_A=[
 [[0,515,230],[850,550,235],[2000,583,222],[4250,650,216]],
 [[0,625,105],[1500,665,110],[3000,715,119],[4250,755,128]],
 [[0,530,342],[1500,595,326],[3000,663,320],[4250,710,317]],
 [[0,560,409],[650,650,420],[1100,695,409],[1800,700,399],[2350,678,367],[3000,693,332],[3650,719,292],[4250,748,267]]
];
const R128_D=[
 [[0,628,392],[650,684,393],[1100,720,391],[1800,718,380],[2350,705,367],[3000,715,346],[3650,737,322],[4250,769,312],[4900,790,315]],
 [[0,667,208],[1400,700,210],[3000,757,205],[4250,808,212],[4900,815,222]],
 [[0,720,116],[1400,748,130],[3000,790,138],[4250,830,151],[4900,830,151]],
 [[0,745,335],[1400,764,321],[3000,789,302],[4250,817,285],[4900,830,287]]
];
// Scorer turns toward teammates, raises arms, pauses and is surrounded in a group huddle.
const R128_C=[
 [[4900,650,216],[7200,615,240],[10000,579,303],[12500,600,355],[14500,624,364],[18000,624,364]],
 [[4900,755,128],[7200,700,190],[10000,665,282],[12500,650,337],[14500,652,350],[18000,652,350]],
 [[4900,710,317],[7200,688,344],[10000,675,380],[12500,658,383],[14500,654,383],[18000,654,383]],
 [[4900,748,267],[6200,707,295],[8200,650,340],[10000,630,374],[12500,636,370],[14500,638,366],[18000,638,366]]
];
function r128Lead(scores,idx){const a=Number(scores[idx]),b=Number(scores[1-idx]);return Number.isFinite(a)&&Number.isFinite(b)&&a<=b&&a+600>b;}
function r128Moment(ms){return ms>=18000?Math.min(4900,2100+(ms-18000)*.95):ms;}
function r128Ball(t,pos){
 if(t<1100){const f=clamp(t/1100);return [lerp(528,708,f),lerp(224,403,f)-25*Math.sin(Math.PI*f)];}
 if(t<4250)return [pos[3][0]+12,pos[3][1]-6];
 const f=clamp((t-4250)/650);return [lerp(760,924,f),lerp(261,203,f)-35*Math.sin(Math.PI*f)];
}
// Seventh clip: right-wing build-up, crowded box, clearance to the far side,
// controlled cut inside and curled finish. Two replay angles and crowd celebration.
const R129_A=[
 [[0,375,280],[2000,470,280],[4500,600,270],[7500,740,260],[9800,785,255],[11000,805,246],[13000,785,255],[16000,802,258],[17600,808,255]],
 [[0,420,102],[2000,520,100],[4500,630,108],[7500,723,112],[11000,767,110],[13500,805,125],[16000,820,145],[17600,838,155]],
 [[0,450,390],[2000,600,405],[4500,710,420],[6200,800,411],[7400,850,370],[9200,855,335],[11200,830,330],[14500,820,345],[17600,838,341]],
 [[0,410,180],[2500,535,185],[5000,646,185],[8000,725,185],[10500,739,170],[12500,737,130],[13800,760,141],[14900,779,163],[15700,763,188],[16600,793,203],[17600,807,205]]
];
const R129_D=[
 [[0,440,389],[2500,615,392],[5000,745,397],[7400,862,347],[9500,874,326],[12000,848,319],[16000,856,315],[18350,865,320]],
 [[0,515,240],[2500,610,242],[5000,724,246],[8500,812,246],[10500,842,246],[13500,820,241],[16000,817,243],[18350,833,246]],
 [[0,560,135],[3500,650,139],[7000,780,139],[11000,786,143],[13500,780,154],[14900,797,170],[15700,797,188],[16600,781,220],[18350,800,228]],
 [[0,610,195],[3500,720,203],[7000,810,206],[11000,858,205],[13500,839,190],[14900,820,195],[15700,820,198],[16600,825,220],[18350,842,220]]
];
const R129_C=[
 [[18350,808,255],[20500,762,231],[23000,705,177],[26000,666,105],[28500,655,83],[32000,655,83]],
 [[18350,838,155],[20500,770,125],[23000,720,91],[26000,685,80],[28500,677,70],[32000,677,70]],
 [[18350,838,341],[20500,799,270],[23000,730,181],[26000,690,111],[28500,683,95],[32000,683,95]],
 [[18350,807,205],[20000,755,181],[22000,703,126],[24500,666,78],[26000,666,75],[28500,665,75],[32000,665,75]]
];
function r129Moment(ms){if(ms>=44000)return Math.min(18350,14500+(ms-44000)*.75);if(ms>=32000)return Math.min(18350,6500+(ms-32000)*1.04);return ms;}
function r129Ball(t,pos){
 const foot=(i,ms)=>{const p=r124At(R129_A[i],ms);return [p[0]+12,p[1]-6];};
 const fly=(a,b,u,v,arc=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-arc*Math.sin(Math.PI*f)];};
 if(t<1350)return foot(0,t);
 if(t<2350)return fly(foot(0,1350),foot(2,2350),1350,2350,10);
 if(t<7400)return foot(2,t);
 if(t<8550)return fly(foot(2,7400),foot(0,8550),7400,8550,36);
 if(t<10100)return foot(0,t);
 if(t<10850)return fly(foot(0,10100),[890,248],10100,10850,13);
 if(t<12600)return fly([890,248],foot(1,12600),10850,12600,45);
 if(t<13200)return foot(1,t);
 if(t<14100)return fly(foot(1,13200),foot(3,14100),13200,14100,12);
 if(t<17600)return foot(3,t);
 return fly(foot(3,17600),[924,211],17600,18350,45);
}
// Eighth clip: flank circulation, central dribble and shot, then bench-side group celebration.
const R135_A=[
[[0,185,220],[1800,155,230],[2800,145,245],[4000,245,245],[5500,340,245],[7500,490,250],[10000,600,250],[13750,720,260],[14250,740,260]],
[[0,210,350],[4000,270,350],[6000,410,350],[9000,610,340],[12000,770,310],[13750,850,280],[14250,860,280]],
[[0,120,110],[4000,130,120],[14250,150,120]],
[[0,340,390],[4000,370,390],[6000,480,390],[8000,610,390],[10000,730,385],[11500,790,365],[12500,810,355],[13250,802,370],[13750,835,345],[14250,850,335]]];
const R135_D=[
[[0,360,220],[900,290,225],[1800,210,230],[2800,170,245],[3500,165,260],[4500,185,275],[7500,290,285],[14250,460,285]],
[[0,350,350],[4000,390,350],[7000,550,330],[10000,750,335],[12000,815,340],[13250,825,350],[13750,850,350],[14250,860,355]],
[[0,400,260],[4000,420,260],[7000,580,260],[10000,735,285],[12000,820,290],[13750,865,300],[14250,870,300]],
[[0,460,120],[4000,470,130],[7000,610,145],[10000,760,160],[13750,880,195],[14250,885,195]]];
function r135Moment(t){return t<29000?t:t<39000?Math.min(14250,(t-29000)*1.425):Math.min(14250,11000+(t-39000)*.65);}
function r135Ball(t){const foot=(p,i,m)=>{const a=r124At(p[i],m);return [a[0]+(p===R135_D?-12:13),a[1]-6]};const fly=(a,b,u,v)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)]};if(t<900)return foot(R135_D,1,t);if(t<1500)return fly(foot(R135_D,1,900),foot(R135_D,0,1500),900,1500);if(t<2800)return foot(R135_D,0,t);if(t<3100)return fly(foot(R135_D,0,2800),foot(R135_A,0,3100),2800,3100);if(t<5600)return foot(R135_A,0,t);if(t<9000)return fly(foot(R135_A,0,5600),foot(R135_A,3,9000),5600,9000);if(t<13750)return foot(R135_A,3,t);return fly(foot(R135_A,3,13750),[924,210],13750,14250);}
const R143_A=[[[0,660,340],[3900,660,340],[4800,680,325],[5250,700,310],[6000,715,300],[8500,650,350],[12000,570,300],[20000,480,250]],[[0,735,340],[5250,735,340],[6500,760,310],[10000,660,340],[20000,480,300]],[[0,815,170],[5250,815,170],[6500,850,185],[10000,650,200],[20000,480,200]],[[0,780,290],[5250,780,290],[6500,825,280],[10000,650,250],[20000,480,270]]];
const R143_D=[0,1,2,3].map(i=>[[0,780,235+i*23],[4800,780,235+i*23],[5250,785,230+i*23],[5500,790,220+i*23],[6000,795,235+i*23],[8500,810,190+i*35],[20000,650,170+i*45]]);
function r143Time(t){return t<20000?t:t<26000?lerp(3900,6800,(t-20000)/6000):t<30000?lerp(4800,6800,(t-26000)/4000):t<38000?lerp(3900,7500,(t-30000)/8000):t<42000?lerp(4800,6800,(t-38000)/4000):lerp(8500,16000,clamp((t-42000)/4117));}
function r143Ball(t){if(t<5250)return [710,305];if(t<6000){let f=clamp((t-5250)/750);return [lerp(710,924,f),lerp(305,205,f)-48*Math.sin(Math.PI*f)];}const u=t-6000;return [924+8*Math.exp(-u/400)*Math.sin(u/95),205+12*(1-Math.exp(-u/550))+5*Math.exp(-u/420)*Math.sin(u/80)];}
const R144_A=[[[0,735,410],[1800,710,390],[3500,690,375],[6500,690,360],[9100,740,350],[20000,480,330]],[[0,670,310],[1800,680,310],[3500,700,290],[5000,720,270],[9100,750,280],[20000,480,290]],[[0,730,115],[3500,750,105],[5000,775,90],[6500,805,95],[7800,835,110],[9100,850,130],[20000,480,180]],[[0,815,285],[3500,820,285],[6500,830,270],[7800,850,265],[8700,875,240],[9100,890,230],[10000,918,230],[11000,905,230],[15000,650,245],[20000,480,245]]];
const R144_D=[[[0,765,365],[3500,760,340],[6500,775,300],[9100,810,295],[20000,650,300]],[[0,820,125],[3500,820,130],[6500,840,145],[7800,850,160],[9100,865,175],[20000,700,180]],[[0,850,260],[3500,850,260],[6500,855,255],[8700,864,260],[9100,880,265],[20000,680,250]],[[0,790,220],[3500,795,220],[6500,810,215],[9100,830,215],[20000,630,150]]];
function r144Time(t){return t<22000?t:t<26000?6800+(t-22000)*.8:6800+(t-26000)*.8;}
function r144Ball(t){const foot=(i,u)=>{const p=r124At(R144_A[i],u);return [p[0]+9,p[1]];};const pass=(i,j,a,b,arc=0)=>{const p=foot(i,a),q=foot(j,b),f=clamp((t-a)/(b-a));return [lerp(p[0],q[0],f),lerp(p[1],q[1],f)-arc*Math.sin(Math.PI*f)];};if(t<1800)return foot(0,t);if(t<3500)return pass(0,1,1800,3500);if(t<5000)return foot(1,t);if(t<6500)return pass(1,2,5000,6500);if(t<7800)return foot(2,t);if(t<8700)return pass(2,3,7800,8700,24);if(t<9100){const p=foot(3,8700),f=clamp((t-8700)/400);return [lerp(p[0],924,f),lerp(p[1],225,f)];}if(t<10000){const u=t-9100;return [924+5*Math.exp(-u/400)*Math.sin(u/80),225+5*(1-Math.exp(-u/350))];}return foot(3,t);}
const R142_A=[[[0,650,385],[1800,700,390],[3000,755,370],[4050,790,345],[4650,805,340],[7000,730,350],[10000,620,310],[14000,480,270]],[[0,755,145],[2000,780,165],[4050,850,205],[4650,865,215],[7000,820,175],[10000,650,205],[14000,480,220]],[[0,690,260],[2000,735,260],[4050,820,255],[4650,835,250],[7000,760,230],[10000,600,240],[14000,460,245]],[[0,780,310],[1800,810,290],[3000,840,270],[4050,865,245],[4650,880,240],[6500,915,245],[8000,830,250],[11000,620,250],[14000,500,250]]];
const R142_D=[[[0,755,350],[1800,765,370],[4050,810,350],[4650,825,345],[8000,790,320],[14000,650,300]],[[0,820,180],[2000,830,190],[4050,860,210],[4650,875,215],[8000,850,200],[14000,700,180]],[[0,800,255],[2000,815,250],[4050,850,250],[4650,870,255],[8000,810,270],[14000,680,250]],[[0,740,130],[2000,765,150],[4050,810,175],[4650,830,180],[8000,780,160],[14000,630,150]]];
function r142Time(t){return t<6500?t*4650/6500:t<14000?4650+(t-6500)*9350/7500:t<18000?(t-14000)*5500/4000:t<24000?(t-18000)*5500/6000:(t-24000)*5500/5033;}
function r142Ball(t){const p=r124At(R142_A[0],t);if(t<2600)return [p[0]+9,p[1]];if(t<4050){const f=clamp((t-2600)/1450);return [lerp(740,865,f),lerp(380,245,f)-25*Math.sin(Math.PI*f)];}if(t<4650){const f=clamp((t-4050)/600);return [lerp(865,924,f),lerp(245,205,f)];}if(t<6500)return [924,205];const q=r124At(R142_A[3],t);return [q[0]+8,q[1]];}
const R141_A=[[[0,590,85],[1000,650,65],[2200,730,75],[3750,760,95],[7000,650,120],[13000,480,230]],[[0,660,330],[2000,740,310],[3750,810,300],[8000,650,290],[13000,480,280]],[[0,620,245],[2000,760,235],[3750,820,245],[8000,630,240],[13000,480,200]],[[0,735,290],[1800,790,275],[3250,855,275],[3750,885,275],[4900,925,275],[5700,875,290],[8500,700,260],[13000,480,250]]];
const R141_D=[[[0,755,270],[3250,835,280],[3750,850,280]],[[0,785,210],[3250,865,230],[3750,875,230]],[[0,750,340],[3250,830,320],[3750,850,320]],[[0,720,135],[3250,790,150],[3750,810,150]]];
function r141Time(t){return t>=39000?Math.min(3750,(t-39000)*.65):t>=24000?Math.min(3750,(t-24000)*.32):t;}
function r141Ball(t){if(t<1000){const p=r124At(R141_A[0],t);return [p[0]+10,p[1]];}if(t<3250){const f=clamp((t-1000)/2250);return [lerp(660,855,f),lerp(65,275,f)-45*Math.sin(Math.PI*f)];}if(t<3750){const f=clamp((t-3250)/500);return [lerp(855,924,f),lerp(275,280,f)];}if(t<4900)return [924,280];const p=r124At(R141_A[3],t);return [p[0]-10,p[1]];}
const R140_A=[[[0,205,230],[1800,345,230],[3500,510,240],[5500,665,245],[7200,780,245],[8250,850,240],[10500,900,110],[14000,850,55],[35900,850,55]],[[0,170,110],[3500,340,115],[7200,480,120],[12000,740,90],[18000,830,65],[35900,830,65]],[[0,130,365],[3500,300,365],[7200,440,350],[14000,720,100],[20000,815,75],[35900,815,75]],[[0,100,275],[3500,240,290],[7200,370,290],[15000,700,110],[22000,800,85],[35900,800,85]]];
const R140_D=[[[0,185,255],[1800,320,255],[3500,485,258],[5500,645,260],[7200,770,260],[8250,805,260],[10500,830,270]],[[0,145,205],[3500,450,210],[5500,610,220],[7200,740,225],[8250,785,225],[10500,800,225]],[[0,290,350],[3500,420,350],[7200,590,340],[10500,690,320]],[[0,220,90],[3500,360,95],[7200,540,110],[10500,640,120]]];
function r140Ball(t){const p=r124At(R140_A[0],Math.min(t,7200));if(t<7200)return [p[0]+13+5*Math.sin(t/110),p[1]+5];const f=clamp((t-7200)/1050);return [lerp(p[0]+13,924,f),lerp(p[1]+5,230,f)-40*Math.sin(Math.PI*f)];}
const R139_A=[[[0,690,125],[750,730,135],[1500,755,150],[1875,760,150],[6500,800,65],[12000,845,48],[43560,845,48]],[[0,790,235],[1500,810,240],[1875,815,240],[9500,835,65],[43560,835,65]],[[0,825,310],[1500,835,300],[1875,840,300],[10500,820,80],[43560,820,80]],[[0,660,350],[1500,680,340],[1875,690,335],[11000,810,65],[43560,810,65]]];
const R139_D=[[[0,780,155],[1500,795,170],[1875,800,175]],[[0,815,220],[1500,830,225],[1875,835,225]],[[0,850,285],[1500,855,275],[1875,855,275]],[[0,760,295],[1500,775,280],[1875,780,280]]];
function r139Ball(t){const p=r124At(R139_A[0],Math.min(t,1500));if(t<1500)return [p[0]+13,p[1]-6];const f=clamp((t-1500)/375);return [lerp(p[0]+13,924,f),lerp(p[1]-6,205,f)-12*Math.sin(Math.PI*f)];}
const R138_A=[
[[0,250,105],[2500,480,95],[5000,650,85],[8000,780,80],[10000,810,90],[11500,855,125],[12650,870,185],[13000,880,195],[17000,830,65],[22000,740,55],[43400,740,55]],
[[0,300,250],[3000,500,245],[6000,690,240],[9000,760,235],[11500,810,230],[13000,835,235],[19000,755,70],[43400,755,70]],
[[0,260,365],[3000,470,355],[6000,650,345],[9000,730,325],[12650,810,300],[13000,815,300],[20000,770,75],[43400,770,75]],
[[0,180,220],[3000,380,205],[6000,570,200],[9000,680,195],[11500,750,195],[13000,770,195],[21000,725,80],[43400,725,80]]];
const R138_D=[[[0,390,100],[5000,710,90],[8000,795,95],[10000,825,110],[11500,850,150],[13000,865,190]],[[0,440,230],[6000,740,225],[10000,815,225],[13000,860,225]],[[0,460,340],[6000,760,320],[10000,840,300],[13000,875,285]],[[0,500,160],[6000,760,170],[10000,850,180],[13000,885,210]]];
function r138Ball(t){const foot=(i,m)=>{const p=r124At(R138_A[i],m);return [p[0]+13,p[1]-6]};const fly=(a,b,u,v)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)]};if(t<1600)return foot(3,t);if(t<3800)return fly(foot(3,1600),foot(0,3800),1600,3800);if(t<12650)return foot(0,t);return fly(foot(0,12650),[924,285],12650,13000);}
const R137_A=[
[[0,420,390],[2000,650,405],[3200,745,410],[5000,805,395],[6200,840,370],[7000,835,350],[8750,830,350],[13000,680,410],[17400,610,425]],
[[0,380,260],[1000,490,270],[2200,590,280],[5000,735,270],[7000,810,245],[8750,820,240],[13000,700,395],[17400,630,420]],
[[0,550,125],[3000,730,145],[6000,850,180],[8750,855,180],[13000,710,380],[17400,650,410]],
[[0,390,310],[3000,540,320],[6000,670,325],[7400,710,315],[8150,730,305],[8750,735,300],[10500,690,355],[13000,610,415],[17400,600,425]]];
const R137_D=[[[0,560,390],[3200,780,390],[6200,855,350],[8750,850,345]],[[0,650,260],[5000,800,270],[8750,845,260]],[[0,690,140],[6000,850,165],[8750,875,180]],[[0,600,310],[6000,765,305],[8150,780,285],[8750,790,280]]];
function r137Ball(t){const foot=(i,m)=>{const p=r124At(R137_A[i],m);return [p[0]+13,p[1]-6]};const fly=(a,b,u,v,arc=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-arc*Math.sin(Math.PI*f)]};if(t<850)return foot(1,t);if(t<2300)return fly(foot(1,850),foot(0,2300),850,2300);if(t<6900)return foot(0,t);if(t<7850)return fly(foot(0,6900),foot(3,7850),6900,7850);if(t<8150)return foot(3,t);return fly(foot(3,8150),[924,190],8150,8750,48);}
const R136_A=[
 [[0,520,100],[2000,650,95],[4500,790,100],[6200,850,120],[7400,850,140],[9350,840,145],[15000,760,75],[20330,700,65]],
 [[0,650,260],[3000,735,240],[6200,800,230],[7400,785,245],[9350,790,245],[15000,750,95],[20330,710,80]],
 [[0,690,350],[4500,790,345],[7400,835,330],[9350,835,320],[15000,750,120],[20330,720,95]],
 [[0,540,235],[4500,640,230],[7400,715,245],[8550,760,245],[9350,770,245],[11000,720,180],[14500,690,75],[17000,690,65],[20330,690,65]]];
const R136_D=[[[0,610,120],[4500,810,130],[7400,855,155],[9350,855,155]],[[0,720,220],[4500,790,220],[7400,800,245],[9350,810,245]],[[0,760,350],[7400,850,310],[9350,850,310]],[[0,730,270],[7400,770,260],[8550,785,260],[9350,790,265]]];
function r136Ball(t){const foot=(i,m)=>{const p=r124At(R136_A[i],m);return [p[0]+13,p[1]-6]};const fly=(a,b,u,v)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)]};if(t<6200)return foot(0,t);if(t<6900)return fly(foot(0,6200),foot(1,6900),6200,6900);if(t<7400)return foot(1,t);if(t<8550)return fly(foot(1,7400),foot(3,8550),7400,8550);return fly(foot(3,8550),[924,215],8550,9350);}
const R131_A=[
 [[0,510,395],[1912,555,382],[3825,615,373],[5738,690,363],[7650,670,388],[9562,630,393],[11475,660,382],[14822,710,367]],
 [[0,660,285],[1912,705,290],[3825,720,265],[5738,780,245],[7650,790,260],[9562,745,290],[11475,776,268],[14822,815,225]],
 [[0,635,118],[1912,682,118],[3825,726,120],[5738,760,123],[7650,775,128],[9562,780,130],[11475,793,142],[14822,814,143]],
 [[0,525,252],[1912,555,250],[3825,615,275],[5738,645,285],[7650,620,277],[9562,640,267],[10997,675,260],[11953,704,268],[12814,719,286],[13770,754,269],[14439,765,248],[14822,770,240]]
];
const R131_D=[
 [[0,650,382],[1912,625,370],[3825,649,360],[5738,728,341],[7650,714,345],[9562,695,350],[11475,720,340],[14822,762,330]],
 [[0,710,290],[1912,745,285],[3825,755,274],[5738,808,248],[7650,815,270],[9562,786,286],[11475,812,274],[14822,835,235]],
 [[0,745,160],[3825,775,155],[7650,817,165],[11475,830,172],[14822,847,167]],
 [[0,600,240],[3825,660,242],[7650,690,253],[10997,712,251],[11953,737,262],[12814,735,280],[13770,775,278],[14822,790,271]]
];
const R131_C=R131_A.map((p,i)=>[[15300,...p.at(-1).slice(1)],[19500, [725,785,825,845][i], [424,446,452,457][i]],[23500,[650,675,705,690][i],[470,470,470,478][i]],[32000,[674,686,702,690][i],[474,460,476,478][i]],[40100,[675,687,701,690][i],[474,460,476,478][i]]]);
function r131Ball(t){const foot=(i,m)=>{const p=r124At(R131_A[i],m);return [p[0]+13,p[1]-6];};const fly=(a,b,u,v,arc=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-arc*Math.sin(Math.PI*f)];};
 if(t<2486)return foot(0,t);if(t<3347)return fly(foot(0,2486),foot(1,3347),2486,3347);if(t<4972)return foot(1,t);if(t<5929)return fly(foot(1,4972),foot(0,5929),4972,5929);if(t<7554)return foot(0,t);if(t<8989)return fly(foot(0,7554),foot(2,8989),7554,8989,28);if(t<9945)return foot(2,t);if(t<10997)return fly(foot(2,9945),foot(3,10997),9945,10997);if(t<14822)return foot(3,t);return fly(foot(3,14822),[924,220],14822,15300,25);}
const R133_A=[[[0,905,55],[6500,905,55],[7800,890,70],[12000,830,75],[18000,720,55]],[[0,745,215],[6500,760,200],[7800,820,225],[12000,760,100],[18000,700,55]],[[0,790,315],[6500,810,315],[7800,850,310],[12000,790,125],[18000,680,65]],[[0,705,265],[5500,760,275],[6500,790,270],[7800,865,255],[8250,870,250],[10500,790,130],[14000,700,55],[18000,690,55],[26000,705,60],[38433,490,250]]];
const R133_D=[[[0,840,205],[7800,850,220],[12000,830,240],[38433,520,220]],[[0,850,290],[7800,865,285],[12000,850,300],[38433,550,310]],[[0,790,260],[7800,850,265],[12000,800,280],[38433,560,260]],[[0,880,320],[7800,880,310],[12000,870,320],[38433,580,330]]];
const R132_A=[[[0,350,240],[1800,405,245],[3500,480,250],[5500,610,255],[8200,770,260]],[[0,410,330],[3500,550,330],[5500,680,325],[8200,845,310]],[[0,300,180],[3500,460,190],[5500,600,190],[8200,730,195]],[[0,440,95],[2500,540,100],[4000,650,100],[5500,735,105],[6500,775,112],[7200,785,130],[7700,765,153],[8200,795,185]]];
const R132_D=[[[0,475,105],[4000,680,115],[6500,795,120],[7200,800,140],[7700,790,155],[8750,825,190]],[[0,510,230],[4000,680,230],[8200,840,235]],[[0,530,330],[4000,700,330],[8200,865,300]],[[0,550,170],[4000,710,180],[8200,850,190]]];
function r132Moment(t){if(t<11000)return Math.min(t,8750);if(t<17000)return Math.min(8750,4000+(t-11000)*.85);if(t<27000)return Math.min(8750,6500+(t-17000)*.45);return Math.min(8750,5500+(t-27000)*.48);}
function r132Ball(t){const foot=(i,m)=>{const p=r124At(R132_A[i],m);return [p[0]+13,p[1]-6]};const fly=(a,b,u,v,arc=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-arc*Math.sin(Math.PI*f)]};if(t<2200)return foot(0,t);if(t<4200)return fly(foot(0,2200),foot(3,4200),2200,4200,35);if(t<8200)return foot(3,t);return fly(foot(3,8200),[924,285],8200,8750,18);}
function r125Closing(scores,idx){const gap=Number(scores[1-idx])-Number(scores[idx]);return Number.isFinite(gap)&&gap>600;}
function selectNames(roster,player){const all=Array.isArray(roster)?roster:[];const fin=Number.isInteger(player)&&all[player]!=null?all[player]:null;const rest=all.filter((_,i)=>i!==player);return {names:[rest[0]||'',rest[1]||'',rest[2]||'',fin||''],fin};}
function r145Cinema(canvas,ms,kit){const g=canvas.getContext('2d'),W=960,H=540;const V=(x,y,z)=>[x,y,z],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));let eye,forward,right,up;function cam(e,target){eye=e;forward=unit(sub(target,e));right=unit(cross(forward,[0,1,0]));up=cross(right,forward)}function p(a){let d=sub(a,eye),z=dot(d,forward);if(z<.15)return null;return [480+650*dot(d,right)/z,270-650*dot(d,up)/z,650/z]}
function poly(v,col){let q=v.map(p);if(q.some(x=>!x))return;g.fillStyle=col;g.beginPath();q.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.closePath();g.fill()}function line(a,b,col,w=.025){let x=p(a),y=p(b);if(!x||!y)return;g.strokeStyle=col;g.lineWidth=Math.max(.7,w*(x[2]+y[2])/2);g.lineCap='round';g.beginPath();g.moveTo(x[0],x[1]);g.lineTo(y[0],y[1]);g.stroke()}function ball(a,r,col){let q=p(a);if(!q)return;g.fillStyle=col;g.beginPath();g.arc(q[0],q[1],Math.max(.5,r*q[2]),0,7);g.fill()}
function stadium(){let grad=g.createLinearGradient(0,0,0,540);grad.addColorStop(0,'#15232c');grad.addColorStop(.5,'#405b58');grad.addColorStop(1,'#152e20');g.fillStyle=grad;g.fillRect(0,0,W,H);for(let x=-50;x<50;x+=5)poly([[x,0,-32],[x+5,0,-32],[x+5,0,32],[x,0,32]],x%10===0?'#387d43':'#32743c');for(let x of [-48,48]){let d=x>0?-1:1;for(let z of [-20.15,20.15])line([x,0,z],[x+d*16.5,0,z],'#e6e9dc',.065);line([x+d*16.5,0,-20.15],[x+d*16.5,0,20.15],'#e6e9dc',.065);for(let z of [-9.16,9.16])line([x,0,z],[x+d*5.5,0,z],'#e6e9dc',.065);line([x+d*5.5,0,-9.16],[x+d*5.5,0,9.16],'#e6e9dc',.065);}for(let z of [-31,31])line([-48,0,z],[48,0,z],'#e6e9dc',.07);for(let x of [-48,0,48])line([x,0,-31],[x,0,31],'#e6e9dc',.07);for(let z of [-35,35]){poly([[-55,0,z],[55,0,z],[55,13,z*1.3],[-55,13,z*1.3]],'#273238');for(let row=0;row<8;row++)for(let i=0;i<100;i++){let x=-50+i, y=1+row*1.4;ball([x,y,z*(1+row*.035)],.23,['#a9b5bd','#344c78','#c4a98c','#e0d8c9'][((i*17+row*11)%4)]);}}}
function player(x,z,phase,gesture=false,shoot=false,kit='#253c58',dir=1){let bob=.035*Math.sin(phase*2), hip=[x,.92+bob,z], chest=[x+.08*dir,1.43+bob,z],head=[x+.1*dir,1.72+bob,z];poly([[x-.4,.012,z-.22],[x+.45,.012,z-.22],[x+.45,.012,z+.22],[x-.4,.012,z+.22]],'#173d2877');for(let s of [-1,1]){let a=Math.sin(phase+s*Math.PI/2),k=[x+.27*a*dir,.52,z+s*.12],f=[x+.42*a*dir,.08+Math.max(0,-a)*.22,z+s*.13];if(shoot&&s===-1){k=[x+.36,.65,z+.14];f=[x+.72,.36,z+.14]}line(add(hip,[0,0,s*.12]),k,'#202a34',.19);line(k,f,'#c1a08a',.13);line(f,add(f,[.14*dir,0,0]),'#e5e6de',.13)}poly([add(hip,[0,0,-.17]),add(hip,[0,0,.17]),add(chest,[0,.05,.24]),add(chest,[0,.05,-.24])],kit);line(hip,chest,kit,.35);line(add(chest,[0,-.23,-.19]),add(chest,[0,-.23,.19]),'#c3a65b',.035);for(let s of [-1,1]){let shoulder=add(chest,[0,-.03,s*.22]),elbow=add(shoulder,[.17*Math.sin(phase+s)*dir,-.23,s*.09]),hand=add(elbow,[.16*dir,.02,s*.04]);if(gesture&&s===1){elbow=add(shoulder,[.1,.27,.23]);hand=add(elbow,[.28*dir,.20+.08*Math.sin(phase),.1])}line(shoulder,elbow,kit,.14);line(elbow,hand,'#c6a28a',.105);ball(hand,.065,'#c6a28a')}line(chest,head,'#c6a28a',.13);ball(head,.145,'#c6a28a');ball(add(head,[-.035*dir,.075,0]),.135,'#302922');}
function goal(impact){for(let z of [-3.66,3.66])line([48,0,z],[48,2.44,z],'#fff',.10);line([48,2.44,-3.66],[48,2.44,3.66],'#fff',.10);for(let z=-3.6;z<=3.7;z+=.3){let d=impact*.65*Math.exp(-z*z/8);line([48,2.44,z],[50+d,0,z],'#b9d0c3',.018)}for(let y=0;y<2.5;y+=.2)line([50+impact*.4,y,-3.66],[50+impact*.4,y,3.66],'#b9d0c3',.018)}
function crowd(u){g.fillStyle='#202a33';g.fillRect(0,0,W,H);for(let row=0;row<4;row++){for(let i=0;i<12;i++){let x=i*90-45+Math.sin(u*.5)*28,y=100+row*125,exc=(i+row)%3!==0;g.fillStyle=['#243e63','#303438','#586b80'][i%3];g.fillRect(x-30,y+20,65,75);g.fillStyle='#c5a18a';g.beginPath();g.arc(x,y,23,0,7);g.fill();g.strokeStyle='#c5a18a';g.lineWidth=12;g.lineCap='round';for(let s of [-1,1]){g.beginPath();g.moveTo(x+s*25,y+32);g.lineTo(x+s*39,y+(exc?-30+12*Math.sin(u*6+i):-5));g.stroke()}}} }

const u=ms/1000; const reaction=u>=13&&u<19||u>=25&&u<37; const fans=u>=19&&u<23||u>=25&&u<29; const replay=u>=39; const t=replay?Math.min(11,8+(u-39)*.42):u; const x=24+Math.min(1.7,Math.max(0,t-8))*1.15,z=-7+Math.min(1.7,Math.max(0,t-8))*.45;
if(fans){crowd(u);if(u>=25){g.fillStyle='#10151b55';g.fillRect(0,0,W,H);}}else if(reaction){let a=40-(u%12)*1.4;cam([a-4,1.65,5.5],[a,1.05,0]);stadium();player(a,0,u*10,true,false,kit,-1);}else{if(replay&&u>=44)cam([54,3.8,7],[29,1,-3]);else cam([x-8,3.1,z+9],[x+10,1.1,z+2]);stadium();goal(t>10.2?Math.exp(-(t-10.2)*2)*Math.sin((t-10.2)*16):0);player(x,z,t*9,false,t>=9.5&&t<10,kit);player(x+1.3,z+.8,t*7,false,false,'#dededb');player(34,2,t*5,false,false,'#dededb');player(36,-4,t*5,false,false,'#dededb');player(39,5,t*6,false,false,kit);player(40,-8,t*6,false,false,kit);player(47,-Math.min(2,Math.max(0,t-9.7)*4),t*3,false,false,'#b32949');let f=Math.max(0,Math.min(1,(t-9.7)/.5)), sx=24+1.7*1.15+.6, sz=-7+1.7*.45;let bx=t<9.7?x+.6:sx+(49.2-sx)*f, bz=t<9.7?z:sz+(2.6-sz)*f, by=.12+1.65*f+.42*Math.sin(Math.PI*f);if(t>10.2){let k=Math.min(1,(t-10.2)/.55);bx=49.2-.65*k;by=1.77*(1-k)+.12*k;}ball([bx,by,bz],.11,'#fff');}
g.fillStyle='#07110dc9';g.fillRect(0,0,W,38);g.fillStyle='#f1e6ce';g.font='bold 19px Arial';g.textAlign='right';g.fillText(fans?'الجمهور · فرحة وقلق':reaction?'القرينتا · العودة سريعاً':replay?'إعادة سينمائية':'كاميرا التسديد',W-20,26);
}

function scene(payload,commit){if(running)return false;const overlay=E('r110Attack'),oldFocus=document.activeElement;let raf=0,watch=0,done=false,cleanupAudio=()=>{};const state={finish:null};running=state;const locked=[];
 const finish=()=>{if(done)return;done=true;cancelAnimationFrame(raf);clearTimeout(watch);cleanupAudio();document.getElementById('r194Crowd45')?.remove();document.getElementById('r145CinemaCanvas')?.remove();E('r112Sound').hidden=true;overlay.hidden=true;document.body.classList.remove('r110-playing');E('r117Camera').classList.remove('r119-cheering');for(const [e,was] of locked){if(!was)e.removeAttribute('inert')}running=null;try{commit()}finally{if(oldFocus?.isConnected&&!oldFocus.closest('[hidden],.hidden'))oldFocus.focus();}};state.finish=finish;
 for(const el of document.body.children){if(el!==overlay&&!['SCRIPT','STYLE','LINK'].includes(el.tagName)){locked.push([el,el.hasAttribute('inert')]);el.setAttribute('inert','');}}
 try{
 const names=payload.names||[team1,team2],scores=payload.scores||[score1,score2],rosters=payload.rosters||[[],[]],attempts=payload.attempts||[];
 const side=payload.side||(attempts.length?attempts[attempts.length-1].side:turn),idx=side==='two'?1:0,other=1-idx,correct=payload.outcome==='correct',wrong=payload.outcome==='wrong';
 const decisive=r111Decisive({...payload,scores},idx),selected=selectNames(rosters[idx],payload.player),defending=Array.isArray(rosters[other])?rosters[other]:[];
 const isCounter=attempts.some(a=>a.side!==side&&a.outcome==='wrong');
 const gap=Math.abs(Number(scores[0])-Number(scores[1]));
 const entry=payload.testGoal?R123_SCENES.find(e=>(payload.testGoal===1?e.id==='direct-01':e.cue?.src===`roshn_attack_${String(payload.testGoal).padStart(2,"0")}.mp3`)):decisive?r123Pick('decisive',gap,false,false,false,!matchStats.r111Var):r123Pick(isCounter?'counter':'direct',Number.isFinite(gap)?gap:0,correct&&r125Closing(scores,idx),Number.isFinite(gap)&&gap===0,correct&&(r128Lead(scores,idx)||Number(scores[idx])>Number(scores[other])),true,correct&&Number(scores[idx])-Number(scores[other])>=1200,correct&&Number(scores[idx])>Number(scores[other]),correct&&Number(scores[other])-Number(scores[idx])===600);
 const isVar=entry?.id==='var-confirm';
 let type=R111_TYPES.find(t=>t.id===(entry?.type||(isVar?'post':isCounter?'counter':'long')));
 const sound=entry?.cue||null;
 const gapSound=sound===R124_GAP,comebackSound=sound===R125_COMEBACK,tieSound=sound===R127_TIE,leadSound=sound===R128_LEAD,winSound=sound===R129_WIN,lead8Sound=sound===R131_LEAD,lead9Sound=sound===R132_LEAD,comfortSound=sound===R133_GAP,tikiSound=sound===R134_TIKI,lead12Sound=sound===R135_LEAD,mainoo01=sound===R112_AUDIO,iniesta42=sound===R165_INIESTA,aguero41=sound===R164_AGUERO,roberto40=sound===R163_ROBERTO,chadli39=sound===R162_CHADLI,moura38=sound===R161_MOURA,mbappe37=sound===R160_MBAPPE,malcom36=sound===R159_MALCOM,vardy35=sound===R158_VARDY,error34=sound===R157_ERROR,counter33=sound===R156_COUNTER,counter32=sound===R155_COUNTER,free31=sound===R154_FREE,jude30=sound===R153_JUDE,tiki29=sound===R152_TIKI,long28=sound===R151_LONG,header27=sound===R150_HEADER,counter26=sound===R149_COUNTER,ron25=sound===R148_RON,bike24=sound===R147_BIKE,header23=sound===R146_HEADER,return22=sound===R145_RETURN,return21=sound===R144_RETURN,free20=sound===R143_FREE,return19=sound===R142_COMEBACK,return18=sound===R141_COMEBACK,equal17=sound===R140_EQUAL,equal16=sound===R139_EQUAL,equal15=sound===R138_EQUAL,equal14=sound===R137_EQUAL,equal13=sound===R136_EQUAL,doue43=sound===R166_DOUE,hazard44=sound===R167_HAZARD,wilshere45=sound===R168_WILSHERE,ronaldo46=sound===R169_RONALDO,bale47=sound===R170_BALE,suarez48=sound===R171_SUAREZ,rooney49=sound===R172_ROONEY,giroud50=sound===R173_GIROUD,valverde51=sound===R174_VALVERDE,ayala52=sound===R175_AYALA,benzema53=sound===R176_BENZEMA,scholes54=sound===R177_SCHOLES,robben55=sound===R178_ROBBEN,suarez56=sound===R179_SUAREZ,richarlison57=sound===R180_RICHARLISON,barshot58=sound===R181_BARSHOT,ronheader59=sound===R182_RONHEADER,osimhen60=sound===R183_OSIMHEN,kane61=sound===R184_KANE,diaz62=sound===R185_DIAZ,dembele63=sound===R186_DEMBELE,sterling64=sound===R187_STERLING,son65=sound===R188_SON,torres67=sound===R225_TORRES,kdb66=sound===R189_KDB;
 if(header23)type={...type,title:'هدف التقدم · رأسية من ركلة حرة',a0:[[570,385],[750,180],[740,285],[765,245]],a1:[[590,380],[840,190],[830,300],[845,245]],passes:[[0,0],[2550,3]],labels:[[0,'ركلة حرة عرضية'],[1100,'انطلاق داخل المنطقة'],[2550,'ارتقاء ورأسية!']]};
 if(return22)type={...type,title:'تقليص الفارق · تسديدة تحت الضغط',a0:[[340,100],[410,245],[470,390],[490,150]],a1:[[785,105],[760,260],[755,370],[665,205]],passes:[[0,0],[3000,1],[5300,0],[7600,3],[9700,3]],labels:[[0,'بناء الهجمة'],[3000,'تقدم نحو المنطقة'],[5300,'الدفاع يتراجع'],[7600,'استلام تحت الضغط'],[9700,'التسديدة!']]};
 const counterSound=!!sound&&entry?.group==='counter';
 const duration=sound?sound.duration:R111_DURATION,shot=sound?sound.shot:R111_SHOT,reveal=sound?sound.goal:R111_REVEAL;
 if(sound===R112_AUDIO)type={...type,a0:[[250,275],[385,105],[445,370],[520,205]],a1:[[400,282],[505,118],[602,334],[735,240]],passes:[[0,0],[850,1],[1750,0],[2700,2],[3600,1],[4550,2],[5600,3],[shot,3]],labels:[[0,'بداية منظمة'],[850,'مناولة سريعة'],[1750,'لعب من لمسة واحدة'],[2700,'تدوير نظيف للكرة'],[4550,'اختراق بين الخطوط'],[6100,'اللمسة الأخيرة قبل التسديد']]};
 if(scholes54)type={...type,title:'هدف عادي · سكولز | صاروخية من خارج المنطقة',labels:[[0,'يونايتد يبني الهجمة']]};
 if(torres67)type={...type,title:'مرتدة توريس أمام برشلونة',passes:[[0,0],[shot,3]],labels:[[0,'ضغط برشلونة']]};
 if(kdb66)type={...type,title:'مرتدة بعد خطأ الخصم · دي بروين ضد البرازيل',passes:[[0,0],[shot,0]],labels:[[0,'ركنية للبرازيل']]};
 if(son65)type={...type,title:'مرتدة بعد خطأ الخصم · سون ضد بيرنلي',passes:[[0,0],[shot,0]],labels:[[0,'بيرنلي يهاجم']]};
 if(sterling64)type={...type,title:'مرتدة بعد خطأ الخصم · ستيرلينغ | ضغط جيسوس على فاران',passes:[[0,0],[shot,3]],labels:[[0,'ريال مدريد يحاول بناء اللعب من الخلف']]};
 if(dembele63)type={...type,title:'مرتدة بعد خطأ الخصم · ديمبيلي ضد تشيلسي',passes:[[0,0],[shot,3]],labels:[[0,'تشيلسي يهاجم أمام منطقة باريس']]};
 if(diaz62)type={...type,title:'مرتدة بعد خطأ الخصم · لويس دياز ضد برينتفورد',passes:[[0,0],[shot,3]],labels:[[0,'ركنية للخصم أمام مرمى ليفربول']]};
 if(kane61)type={...type,title:'مرتدة بعد خطأ الخصم · كين ضد السنغال',passes:[[0,0],[shot,3]],labels:[[0,'السنغال تهاجم على الطرف']]};
 if(osimhen60)type={...type,title:'هدف عادي · أوسيمين | صدر وفخذ وتسديدة على الطاير',passes:[[0,0],[shot,3]],labels:[[0,'نابولي يبني اللعب']]};
 if(ronheader59)type={...type,title:'هدف عادي · رونالدو | ارتقاء ورأسية',passes:[[0,0],[shot,3]],labels:[[0,'يوفنتوس يبني الهجمة']]};
 if(barshot58)type={...type,title:'هدف عادي · نيفيز | صاروخية العارضة',passes:[[0,0],[shot,3]],labels:[[0,'الهلال يبني الهجمة على الطرف'],[2200,'تدوير اللعب أمام منطقة الجزاء'],[4700,'تهيئة الكرة عند القوس'],[7900,'تسديدة صاروخية!'],[8400,'العارضة ثم الشباك!']]};
 if(richarlison57)type={...type,title:'هدف عادي · ريتشارليسون | متابعة تصدي الحارس',passes:[[0,0],[shot,3]],labels:[[0,'البرازيل تبني الهجمة']]};
 if(suarez56)type={...type,title:'هدف عادي · سواريز | تسديدة بعيدة على الطاير',passes:[[0,0],[shot,3]],labels:[[0,'صراع على الكرة قرب منتصف الملعب']]};
 if(robben55)type={...type,title:'هدف عادي · روبن | مراوغة كاسياس والتسجيل',passes:[[0,0],[shot,3]],labels:[[0,'إسبانيا تضغط أمام منطقة هولندا']]};
 if(benzema53)type={...type,title:'هدف عادي · بنزيما | اعتراض رمية الحارس',labels:[[0,'ريال مدريد يبني الهجمة']]};
 if(ayala52)type={...type,title:'هدف عادي · أيالا | ركنية مباشرة',labels:[[0,'أيالا يستعد لتنفيذ الركنية']]};
 if(valverde51)type={...type,title:'هدف عادي · فالفيردي | فاول صاروخي',labels:[[0,'فالفيردي يستعد لتنفيذ الفاول']]};
 if(giroud50)type={...type,title:'هدف عادي · جيرو | العقرب',labels:[[0,'الخصم يستأنف اللعب من الطرف']]};
 if(rooney49)type={...type,title:'هدف عادي · روني | من منتصف الملعب',labels:[[0,'كرة طويلة نحو منتصف الملعب']]};
 if(suarez48)type={...type,title:'هدف عادي · سواريز | كعب',labels:[[0,'برشلونة يبني الهجمة أمام المنطقة']]};
 if(bale47)type={...type,title:'هدف عادي · بيل | مقصية',labels:[[0,'مدافع ريال مدريد يناول مودريتش']]};
 if(ronaldo46)type={...type,title:'هدف عادي · رونالدو | صاروخية بعيدة',labels:[[0,'بناء اللعب من منتصف الملعب']]};
 if(wilshere45)type={...type,title:'هدف عادي · ويلشير | تيكي تاكا من لمسة واحدة',passes:[[0,0],[shot,3]],labels:[[0,'بناء جماعي من منتصف الملعب']]};
 if(hazard44)type={...type,title:'هدف عادي · هازارد | اختراق مهاري وتسديدة قوية',passes:[[0,0],[shot,3]],labels:[[0,'تشيلسي يبني الهجمة على اليمين'],[3000,'تمريرات في منتصف الملعب'],[6000,'استلام تحت الضغط'],[10000,'تبادل الكرة على الطرف'],[13000,'هازارد ينطلق على الجناح'],[16000,'مواجهة المدافعين'],[17100,'اختراق بين المدافعين'],[18000,'هازارد داخل المنطقة'],[18600,'تسديدة قوية!']]};
 if(doue43)type={...type,title:'هدف عادي · انطلاقة فردية وساقطة',a0:R166_ATTACK_PATHS.map(p=>p[0].slice(1)),a1:R166_ATTACK_PATHS.map(p=>p.at(-1).slice(1)),passes:[[0,0],[shot,0]],labels:[[0,'استحواذ الخصم'],[650,'تمريرة الخصم'],[1450,'تسديدة الخصم'],[1800,'ارتطام بالدفاع'],[2450,'باريس يستعيد الكرة'],[2850,'تمريرة إلى دوي'],[3800,'انفراد دوي'],[8000,'خروج الحارس'],[11000,'ساقطة فوق الحارس!']]};
 if(sound===R120_COUNTER)type={...type,a0:[[230,265],[285,135],[330,365],[390,245]],a1:[[535,280],[682,110],[725,355],[805,248]],passes:[[0,0],[750,0],[1750,1],[2600,0],[3600,2],[4750,3],[shot,3]],labels:[[0,'افتكاك الكرة من الخصم'],[750,'تحول سريع من الدفاع للهجوم'],[1750,'مناولة من لمسة واحدة'],[3600,'انطلاق على الطرف'],[4750,'تمريرة في العمق'],[6100,'مواجهة الحارس'],[6900,'التسديدة!']]};
 if(gapSound)type={...type,title:'مرتدة من تمريرة خاطئة',a0:R124_ATTACK_PATHS.map(p=>p[0].slice(1)),a1:R124_ATTACK_PATHS.map(p=>p.at(-1).slice(1)),passes:[[0,0],[2900,0],[6000,0],[8000,3],[shot,3]],labels:[[0,'الخصم يستحوذ على الكرة'],[1150,'مناولة خاطئة من الخصم'],[2900,'افتكاك الكرة'],[4100,'تحول سريع من الدفاع للهجوم'],[6200,'تمريرة في المساحة'],[8000,'انطلاق على الطرف'],[10500,'مواجهة المدافع'],[12000,'مراوغة واختراق المنطقة'],[13000,'انفراد بالحارس']]};
 if(comebackSound)type={...type,title:'هدف العودة · رقابة رجل لرجل',a0:R125_ATTACK_PATHS.map(p=>p[0].slice(1)),a1:R125_ATTACK_PATHS.map(p=>p.at(-1).slice(1)),passes:[[0,0],[shot,0]],labels:[[0,'تقدم على الطرف · رقابة فردية'],[3000,'الجناح يتقدم بالكرة'],[5500,'تحرك المهاجم خلف المدافع'],[7300,'عرضية أرضية خلف الدفاع'],[7900,'مواجهة فردية أمام المرمى'],[8250,'التسديدة!']]};
 if(tieSound)type={...type,title:'هدف كسر التعادل',a0:R127_ATTACK_PATHS.map(p=>p[0].slice(1)),a1:R127_ATTACK_PATHS.map(p=>p.at(-1).slice(1)),passes:[[0,0],[shot,3]],labels:[[0,'ماتا ينطلق من اليمين نحو عمق الملعب'],[4300,'تمريرة إلى دروغبا'],[5800,'ماتا يتحرك خلف دروغبا'],[10000,'عرضية دروغبا إلى لينو'],[11800,'عرضية لينو الصاروخية على الطاير'],[12150,'ماتا ينهي الهجمة!']]};
 if(leadSound)type={...type,title:'هدف التقدم · تسديدة مقوسة',a0:R128_A.map(p=>p[0].slice(1)),a1:R128_A.map(p=>p.at(-1).slice(1)),passes:[[0,0],[shot,3]],labels:[[0,'تمريرة قطرية للجناح'],[1100,'مواجهة فردية مع المدافع'],[2350,'مراوغة للداخل'],[3650,'مساحة للتسديد من خارج المنطقة'],[4250,'تسديدة مقوسة!']]};
 if(winSound)type={...type,title:'هدف الحسم · تسديدة تاريخية',a0:R129_A.map(p=>p[0].slice(1)),a1:R129_A.map(p=>p.at(-1).slice(1)),passes:[[0,0],[shot,3]],labels:[[0,'لحظات الحسم · انطلاق الهجمة'],[1350,'تمريرة إلى الجناح'],[4500,'مواجهة على الطرف'],[7400,'عرضية إلى منطقة الجزاء'],[10100,'الدفاع يبعد الكرة!'],[12600,'استعادة الكرة على الطرف الآخر'],[14100,'استلام تحت ضغط مدافعين'],[15700,'مراوغة وفتح زاوية التسديد'],[17600,'التسديدة المقوسة!']]};
 if(lead12Sound)type={...type,title:'هدف التقدم · مرتدة سريعة',a0:R135_A.map(p=>p[0].slice(1)),a1:R135_A.map(p=>p.at(-1).slice(1)),passes:[[0,0],[shot,3]],labels:[[0,'الخصم يهاجم ويمرر الكرة'],[2800,'افتكاك الكرة من الخصم!'],[3100,'مرتدة سريعة بثلاثة لاعبين'],[5600,'تمريرة طويلة في المساحة'],[9000,'انطلاق الجناح'],[11500,'مواجهة المدافع'],[13250,'فتح زاوية التسديد'],[13750,'التسديدة!']]};
 if(lead8Sound)type={...type,title:'هدف التقدم · اختراق العمق',a0:R131_A.map(p=>p[0].slice(1)),a1:R131_A.map(p=>p.at(-1).slice(1)),passes:[[0,0],[shot,3]],labels:[[0,'استحواذ على الطرف'],[2486,'مناولة إلى العمق'],[4972,'إعادة الكرة للجناح'],[7554,'تغيير جهة اللعب'],[9945,'تمريرة أمام منطقة الجزاء'],[11953,'مراوغة تحت الضغط'],[13770,'فتح زاوية التسديد'],[14822,'تسديدة نحو المرمى!']]};
 if(tikiSound)type={...type,title:'تيكي تاكا · هدف جماعي',a0:[[270,245],[350,130],[390,350],[440,225]],a1:[[660,245],[790,145],[820,330],[865,245]],passes:[[0,0],[1300,1],[2500,0],[3800,2],[5100,1],[6400,0],[7700,2],[8900,3],[9800,1],[10800,2],[11700,3],[shot,3]],labels:[[0,'استحواذ هادئ'],[1300,'مثلثات التمرير'],[3800,'تبادل المراكز'],[6400,'لمسة واحدة تحت الضغط'],[8900,'اختراق بين الخطوط'],[10800,'تمريرة حاسمة'],[12300,'اللمسة الأخيرة!']]};
 if(comfortSound)type={...type,title:'تعزيز التقدم · ركنية ورأسية',a0:[[905,55],[745,215],[790,315],[705,265]],a1:[[905,55],[820,225],[850,310],[865,255]],passes:[[0,0],[shot,3]],labels:[[0,'ركنية للفريق المتقدم'],[3500,'تحركات داخل منطقة الجزاء'],[6500,'عرضية نحو القائم القريب'],[7800,'ارتقاء ورأسية!']]};
 if(lead9Sound)type={...type,title:'هدف التقدم · مراوغة وتسديدة',a0:R132_A.map(p=>p[0].slice(1)),a1:R132_A.map(p=>p.at(-1).slice(1)),passes:[[0,0],[shot,3]],labels:[[0,'بناء الهجمة'],[2200,'تمريرة طويلة للجناح'],[4200,'استلام الكرة'],[6500,'مواجهة المدافع'],[7200,'مراوغة للداخل'],[8200,'التسديدة!']]};
 if(return21)type={...type,title:'تقليص الفارق · عرضية ولمسة أمام المرمى',a0:R144_A.map(p=>p[0].slice(1)),a1:R144_A.map(p=>r124At(p,8700)),passes:[[0,0],[shot,3]],labels:[[0,'تدوير الكرة'],[1800,'تمرير للخلف'],[5000,'تحويل اللعب إلى الجناح'],[7800,'عرضية أمام المرمى'],[8700,'لمسة حاسمة!']]};
 if(free20)type={...type,title:'تقليص الفارق · ركلة حرة مباشرة',a0:R143_A.map(p=>p[0].slice(1)),a1:R143_A.map(p=>r124At(p,5250)),passes:[[0,0],[shot,0]],labels:[[0,'ركلة حرة · تجهيز الحائط'],[3900,'الاستعداد للتسديد'],[4800,'الاقتراب من الكرة'],[5250,'تسديدة مقوسة فوق الحائط!']]};
 if(return19)type={...type,title:'تقليص الفارق · الأمل مستمر',a0:R142_A.map(p=>p[0].slice(1)),a1:R142_A.map(p=>r124At(p,4050)),passes:[[0,0],[shot,3]],labels:[[0,'ضغط على الجناح'],[2600,'عرضية وسط الزحام'],[4050,'لمسة حاسمة أمام المرمى!']]};
 if(return18)type={...type,title:'تقليص الفارق · الأمل عاد!',a0:R141_A.map(p=>p[0].slice(1)),a1:R141_A.map(p=>r124At(p,3250)),passes:[[0,0],[shot,3]],labels:[[0,'عرضية نحو منطقة الجزاء'],[1000,'تحرك بين المدافعين'],[3250,'رأسية قوية!']]};
 if(equal17)type={...type,title:'هدف التعادل · انفراد ومطاردة من الخلف',a0:R140_A.map(p=>p[0].slice(1)),a1:R140_A.map(p=>r124At(p,7200)),passes:[[0,0],[shot,0]],labels:[[0,'انطلاق من الخلف'],[1800,'سباق سرعة مع المدافع'],[3500,'المدافع يطارده من الخلف'],[5500,'الحارس يخرج لمواجهة المهاجم'],[7200,'تسديدة ساقطة فوق الحارس!']]};
 if(equal16)type={...type,title:'هدف التعادل · صاروخية من حافة المنطقة',a0:R139_A.map(p=>p[0].slice(1)),a1:R139_A.map(p=>r124At(p,1500)),passes:[[0,0],[shot,0]],labels:[[0,'استلام على حافة المنطقة'],[750,'تهيئة للتسديد'],[1500,'صاروخية!']]};
 if(equal15)type={...type,title:'هدف التعادل · اختراق الجناح وتسديدة من داخل المنطقة',a0:R138_A.map(p=>p[0].slice(1)),a1:R138_A.map(p=>r124At(p,12650)),passes:[[0,3],[shot,0]],labels:[[0,'بناء الهجمة'],[1600,'تمريرة في المساحة'],[3800,'انطلاق الجناح'],[8000,'مواجهة المدافع'],[11000,'اختراق منطقة الجزاء'],[12650,'التسديدة!']]};
 if(equal14)type={...type,title:'هدف التعادل · تسديدة مقوسة من خارج المنطقة',a0:R137_A.map(p=>p[0].slice(1)),a1:R137_A.map(p=>r124At(p,8150)),passes:[[0,1],[shot,3]],labels:[[0,'تمريرة طويلة نحو الجناح'],[2300,'انطلاق الجناح'],[5000,'مواجهة المدافع'],[6900,'إعادة الكرة إلى خارج المنطقة'],[8150,'تسديدة مقوسة!']]};
 if(equal13)type={...type,title:'هدف التعادل · تمريرة للخلف وتسديدة مباشرة',a0:[[520,100],[650,260],[690,350],[540,235]],a1:[[840,100],[800,240],[840,350],[760,245]],passes:[[0,0],[shot,3]],labels:[[0,'انطلاق على الجناح'],[4500,'اختراق الطرف'],[6200,'تمريرة إلى العمق'],[7400,'إعادة الكرة إلى القادم من الخلف'],[8550,'تسديدة مباشرة!']]};
 if(entry?.choreography)type={...type,...entry.choreography};
 const r145Colors={'أبها':'#c73539','الأهلي':'#087c43','الاتفاق':'#168448','الفيصلي':'#791d39','الفتح':'#1766bd','الفيحاء':'#f08020','الحزم':'#f2ce28','الهلال':'#1555dc','الاتحاد':'#f5ce23','الخليج':'#f0d52b','الخلود':'#d52b39','النصر':'#f8df24','القادسية':'#c92835','الرياض':'#b52335','الشباب':'#f5f5f5','التعاون':'#eac82b','الدرعية':'#862f39','نيوم':'#242e48'};
 const r145Match=(!payload.testGoal&&cupMatch&&cup)?cup.rounds[cupMatch.r][cupMatch.m]:null;
 const r145Clubs=r145Match?[cup.logos?.[r145Match.a],cup.logos?.[r145Match.b]]:['',''];
 const r145Kits=r145Clubs.map((c,i)=>r145Colors[c]||['#9bbeb1','#d0b17c'][i]);
 const rgb=c=>c.slice(1).match(/../g).map(x=>parseInt(x,16));
 if(Math.hypot(...rgb(r145Kits[0]).map((v,i)=>v-rgb(r145Kits[1])[i]))<100)r145Kits[1]=rgb(r145Kits[0]).reduce((a,b)=>a+b,0)>420?'#26354b':'#f5f5f5';
 const attackColor=r145Kits[idx],defColor=r145Kits[other];
 const r145Field=E('r110Attack').querySelector('.r110-field');r145Field.querySelector('.r145-goals')?.remove();
 const r145Goals=document.createElement('div');r145Goals.className='r145-goals';
 names.forEach((name,i)=>{const tag=document.createElement('div');tag.className='r145-goal';tag.style.setProperty('--kit',r145Kits[i]);const badge=r80Badge(r145Clubs[i]);if(!badge.hidden)tag.append(badge);const label=document.createElement('span');label.textContent='مرمى '+name;tag.append(label);r145Goals.append(tag);const dot=E('r110Team'+(i+1)).parentElement.querySelector('.r110-dot');if(dot)dot.style.background=r145Kits[i];});r145Field.append(r145Goals);

 const attackers=selected.names.map(n=>actor((torres67||tiki29||jude30||free31||counter32||counter33||error34||vardy35||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01)?'':n,attackColor)),defenders=[0,1,2,3].map(i=>actor((torres67||tiki29||jude30||free31||counter32||counter33||error34||vardy35||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01)?'':defending[i]||'',defColor)),keeper=actor('', '#a2a8bd',true),keeper26=(torres67||kdb66||son65||sterling64||dembele63||diaz62||kane61||osimhen60||ronheader59||barshot58||richarlison57||suarez56||robben55||scholes54||benzema53||ayala52||valverde51||giroud50||rooney49||suarez48||bale47||ronaldo46||wilshere45||hazard44||doue43||return18||return19||free20||return21||return22||header23||bike24||ron25||counter26||header27||long28||equal13||equal14||equal15||equal16||equal17||lead8Sound||lead9Sound||comfortSound||tikiSound||lead12Sound||tieSound||leadSound||winSound||gapSound||comebackSound||sound===R120_COUNTER||counter26||header27||long28||tiki29||jude30||free31||counter32||counter33||error34||vardy35||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01)?actor('', '#e4c75c',true):null;
 const extra29A=(torres67||kdb66||son65||sterling64||dembele63||diaz62||kane61||osimhen60||ronheader59||barshot58||richarlison57||suarez56||robben55||scholes54||benzema53||ayala52||valverde51||giroud50||rooney49||suarez48||bale47||ronaldo46||wilshere45||hazard44||doue43||return18||return19||free20||return21||return22||header23||bike24||ron25||counter26||header27||long28||equal13||equal14||equal15||equal16||equal17||lead8Sound||lead9Sound||comfortSound||tikiSound||lead12Sound||tieSound||leadSound||winSound||gapSound||comebackSound||sound===R120_COUNTER||tiki29||jude30||free31||counter32||counter33||error34||vardy35||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01)?Array.from({length:6},()=>actor('',attackColor)):[],extra29D=(torres67||kdb66||son65||sterling64||dembele63||diaz62||kane61||osimhen60||ronheader59||barshot58||richarlison57||suarez56||robben55||scholes54||benzema53||ayala52||valverde51||giroud50||rooney49||suarez48||bale47||ronaldo46||wilshere45||hazard44||doue43||return18||return19||free20||return21||return22||header23||bike24||ron25||counter26||header27||long28||equal13||equal14||equal15||equal16||equal17||lead8Sound||lead9Sound||comfortSound||tikiSound||lead12Sound||tieSound||leadSound||winSound||gapSound||comebackSound||sound===R120_COUNTER||tiki29||jude30||free31||counter32||counter33||error34||vardy35||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01)?Array.from({length:6},()=>actor('',defColor)):[];
 const squad29=[keeper26,...extra29A,...attackers],opp29=[...defenders,...extra29D];
 if(tiki29){attackers.forEach((e,i)=>{const tag=svg('rect',{x:-42,y:23,width:84,height:16,rx:5,fill:'#101f19','fill-opacity':'.85'}),txt=svg('text',{x:0,y:35,'text-anchor':'middle','font-size':11,fill:'#fff'});txt.textContent=short(selected.names[i]||'');e.append(tag,txt);e._tag29=[tag,txt];});}
 const mirror=x=>idx===0?x:960-x,place=(e,x,y)=>{const v=`translate(${mirror(x).toFixed(1)} ${y.toFixed(1)})`;if(e._r117pos!==v){e.setAttribute('transform',v);e._r117pos=v;}};
 const caption=E('r110Caption'),replay=E('r111Replay'),replayBall=E('r111ReplayBall');
 replay.hidden=true;caption.classList.remove('r111-var');put('r110Team1',names[0]);put('r110Team2',names[1]);put('r110Score1',scores[0]);put('r110Score2',scores[1]);put('r110Stage',(winSound?'لحظة الحسم · ':(leadSound||lead8Sound||lead9Sound)?'هدف التقدم · ':'هجمة الـ600 · ')+(payload.testGoal?`اختبار الهدف ${payload.testGoal}`:cupRoundName(cupMatch.r)));put('r110Caption',type.labels[0][1]);E('r110Result').hidden=true;E('r110Result').className='r110-result';E('r113Sparks').replaceChildren();E('r113Trail').replaceChildren();put('r113Clock','00:00');E('r110Progress').style.width='100%';E('r110Progress').style.transform='scaleX(0)';overlay.classList.toggle('r129-winner',winSound);overlay.classList.remove('r129-impact','r129-crowd','r129-finale','r129-replay','r144-moura-crowd');if(E('r160Crowd'))E('r160Crowd').hidden=true;overlay.hidden=false;document.body.classList.add('r110-playing');E('r110Skip').onclick=finish;E('r110Skip').focus();
 const d0=counterSound?[[265,255],[440,155],[545,340],[650,220]]:type.id==='counter'?[[330,260],[490,135],[565,355],[715,225]]:[[465,205],[590,112],[675,344],[754,224]],d1=[[555,248],[660,170],[735,322],[842,287]];
 let start=performance.now(),audioClock=false,shown=false,prevCaption='',lastBall=null,trail=[],lastTrail=-100;
 const pitch=E('r110Pitch'),ballNode=E('r110Ball'),progress=E('r110Progress'),clock=E('r113Clock'),cameraLabel=E('r116Shot'),net=E('r116NetPulse'),result=E('r110Result'),trailLayer=E('r113Trail');
 const trailLines=Array.from({length:3},()=>{const line=svg('line',{opacity:0});trailLayer.append(line);return line;});
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const crowd45=(osimhen60||ronheader59||barshot58||richarlison57||suarez56||robben55||wilshere45||ronaldo46||bale47||suarez48||rooney49||giroud50||valverde51||ayala52||benzema53||scholes54)?r194Crowd(r145Field,attackColor,names[idx],reduced):null;
 const baseMirror=idx===0?'':'translate(960 0) scale(-1 1)';
 let camPhase='',lastClock='',lastMode='',lastFinal=false,lastPulse='',lastProgress=-1,lastReplay=false;const cameraWrap=E('r117Camera');cameraWrap.style.transition='none';cameraWrap.style.transform='none';cameraWrap.style.transformOrigin='center center';
 pitch.setAttribute('viewBox','0 -48 960 596');net.setAttribute('opacity','0');net.setAttribute('transform',baseMirror);const mesh=E('r148Mesh'),meshPath=E('r148MeshPath');mesh.setAttribute('opacity','0');mesh.setAttribute('transform',baseMirror);cameraWrap.classList.remove('r119-cheering');const confirmedAt=isVar?13000:reveal;const runTime=Math.min(2550,Math.max(900,duration-confirmedAt-500));
 let extraReplay=false, impactY=250;
 const phase22=t=>t<10200?0:t<16000?1:t<21000?2:t<29000?3:t<37000?4:t<44000?5:6;
 const time22=t=>{const p=phase22(t);return p===3?lerp(4800,11500,clamp((t-21000)/8000)):p===4?lerp(7600,11500,clamp((t-29000)/8000)):p===5?lerp(8900,11500,clamp((t-37000)/7000)):t;};
 const phase23=t=>t<3000?0:t<9000?1:t<16000?2:t<22000?3:t<28000?4:t<35000?5:6;
 const time23=t=>t<28000?t:t<35000?800+(t-28000)*.36:t<39500?1800+(t-35000)*.32:3000;
 const time24=t=>t<36000?t:t<41500?15000+(t-36000)*.91:t<46200?18300+(t-41500)*.42:20000;
 const time25=t=>t<11600?t:t<28000?11600:t<35000?7000+(t-28000)*4600/7000:t<43700?4000+(t-35000)*7600/8700:11600;
 const localGoalTime=ms=>torres67?r225Time(ms)-reveal:kdb66?ms-reveal:son65?r188Time(ms)-reveal:sterling64?r187Time(ms)-reveal:dembele63?r186Time(ms)-reveal:diaz62?r185Time(ms)-reveal:kane61?r184Time(ms)-reveal:osimhen60?r183Time(ms)-reveal:ronheader59?r182Time(ms)-reveal:barshot58?r181Time(ms)-reveal:richarlison57?r180Time(ms)-reveal:suarez56?r179Time(ms)-reveal:robben55?r178Time(ms)-reveal:scholes54?r177Time(ms)-reveal:benzema53?r176Time(ms)-reveal:ayala52?r175Time(ms)-reveal:valverde51?r174Time(ms)-reveal:giroud50?r173Time(ms)-reveal:rooney49?r172Time(ms)-reveal:suarez48?r171Time(ms)-reveal:ron25?time25(ms)-11600:bike24?time24(ms)-20000:header23?time23(ms)-3000:return22?time22(ms)-10200:return21?r144Time(ms)-9100:return19?r142Time(ms)-4650:return18?r141Time(ms)-3750:lead12Sound?r135Moment(ms)-reveal:lead9Sound?r132Moment(ms)-reveal:tikiSound?(ms<15000?Math.min(ms,13000):ms<29000?Math.min(13000,(ms-15000)*.94):Math.min(13000,8900+(ms-29000)*.65))-reveal:winSound?r129Moment(ms)-reveal:leadSound?r128Moment(ms)-reveal:ms-reveal;
 const camera=(ms,bx,by)=>{
 if(doue43){overlay.classList.toggle("r129-impact",!reduced&&ms>=reveal&&ms<reveal+850);cameraWrap.style.transition="transform .55s ease";cameraWrap.style.transform=reduced?"none":ms>=10400&&ms<reveal?"scale(1.08)":ms>=reveal&&ms<16500?"scale(1.1)":"none";}
 if(iniesta42){overlay.classList.toggle("r144-moura-crowd",ms>=12000&&ms<14500);overlay.classList.toggle("r129-impact",!reduced&&ms>=8650&&ms<9900);}
 if(aguero41){overlay.classList.toggle("r144-moura-crowd",ms>=30000&&ms<36000);overlay.classList.toggle("r129-impact",!reduced&&ms>=20200&&ms<21500);}
 if(roberto40){const crowd=ms>=24500&&ms<29000;overlay.classList.toggle("r144-moura-crowd",crowd);overlay.classList.toggle("r129-impact",!reduced&&ms>=20400&&ms<21250);}
 if(chadli39){const crowd=ms>=27000&&ms<30000;overlay.classList.toggle("r144-moura-crowd",crowd);overlay.classList.toggle("r129-impact",!reduced&&ms>=22000&&ms<22850);cameraWrap.style.transform=reduced?"none":crowd?"scale(1.08)":ms>=22000&&ms<27000?"scale(1.12)":"none";cameraLabel.textContent=crowd?"الجمهور · لحظة الحسم":ms>=22000?"هدف الحسم التاريخي":"البث المباشر";return;}
 if(moura38){const crowd=ms>=30000&&ms<33500;overlay.classList.toggle('r144-moura-crowd',crowd);overlay.classList.toggle('r129-impact',!reduced&&ms>=25800&&ms<26650);cameraWrap.style.transition='transform .45s ease';cameraWrap.style.transformOrigin=crowd?'50% 0%':`${idx===0?82:18}% 30%`;cameraWrap.style.transform=reduced?'none':crowd?'scale(1.08)':ms>=25800&&ms<30000?'scale(1.12)':'none';cameraLabel.textContent=crowd?'الجمهور · لحظة الحسم':ms>=33500?'فرحة اللاعبين وحسرة الخصم':ms>=25800?'هدف الحسم التاريخي':'البث المباشر';return;}

 if(counter32){cameraWrap.style.transition="transform .65s ease, transform-origin .65s ease";cameraWrap.style.transformOrigin=`${idx===0?80:20}% 50%`;cameraWrap.style.transform=reduced?"none":`scale(${ms<18750?1:ms<31000?1.10:1})`;return;}
 if(jude30){cameraWrap.style.transition="transform .65s ease";cameraWrap.style.transformOrigin=`${idx===0?78:22}% 50%`;cameraWrap.style.transform=reduced?"none":`scale(${1+.08*smooth((ms-7000)/5000)})`;return;}
 if(tiki29){const z=ms<18000?1:1.08;cameraWrap.style.transition='transform .6s ease, transform-origin .6s ease';cameraWrap.style.transformOrigin=`${idx===0?82:18}% 50%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=ms<22400?'كاميرا تكتيكية واسعة':ms<26000?'فرحة الهدف':'إعادة سينمائية';return;}
 if(long28){const z=ms<5500?1:ms<15000?1.42:ms<26000?1.12:ms<34000?1:1.18;cameraWrap.style.transition='transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?Math.min(85,bx/9.6):100-Math.min(85,bx/9.6)}% 50%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;return;}

 if(header27){const z=ms<3500?1.38:ms<10000?1.19:ms<19000?1.12:ms<27500?1.24:ms<29300?1.16:ms<35000?1.35:1.12;const x=ms<27500?Math.max(65,Math.min(90,bx/9.6)):85;const y=ms<27500?Math.max(20,Math.min(80,by/5)):50;cameraWrap.style.transition="transform .45s ease-out, transform-origin .35s ease-out";cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?"none":`scale(${z})`;return;}

 if(free20){
  const phase=ms<20000?0:ms<26000?1:ms<30000?2:ms<38000?3:ms<42000?4:5;
  if(camPhase!==('free'+phase)){
   camPhase='free'+phase;const sign=idx===0?1:-1;
   const views=[[1,50,50,0,0,0],[1.30,76,54,-13,18,12],[1.36,91,48,15,-24,-14],[1.42,81,53,-6,10,0],[1.08,76,50,0,0,0],[1,50,50,0,0,0]];
   const [z,x,y,rz,ry,rx]=views[phase];
   cameraWrap.style.transition='none';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;
   cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*sign}deg) rotateY(${ry*sign}deg) rotateX(${rx}deg)`;
   cameraLabel.textContent=['البث المباشر · ركلة حرة','إعادة 1 · منظور مائل من جهة المنفذ','إعادة 2 · منظور مائل من جهة المرمى','إعادة 3 · لقطة جانبية مقربة وبطيئة','إعادة 4 · كاميرا علوية','العودة إلى منتصف الملعب'][phase];
  }
  const gt=r143Time(ms)-6000;net.setAttribute('opacity','0');
  const active=gt>=0&&gt<1500&&!reduced;
  mesh.setAttribute('opacity',active?'1':'0');
  if(active){const a=Math.exp(-gt/420)*Math.sin(gt/75+1.2);const bend=y=>10*a*Math.exp(-Math.pow((y-205)/27,2));let d='';for(let y=195;y<=305;y+=10){d+=`M910 ${y} Q${923+bend(y)*.65} ${y} ${936+bend(y)} ${y}`;}for(let x=910;x<=936;x+=6.5){d+=`M${x} 195`;for(let y=200;y<=305;y+=5)d+=`L${x+bend(y)*(x-910)/26} ${y}`;}meshPath.setAttribute('d',d);}

  return;
 }

  const gt=localGoalTime(ms);const active=correct&&gt>=0&&gt<1500&&!reduced;
  mesh.setAttribute('opacity',active?'1':'0');net.setAttribute('opacity','0');
  if(active){const a=Math.exp(-gt/420)*Math.sin(gt/75+1.2);const bend=y=>10*a*Math.exp(-Math.pow((y-impactY)/27,2));let d='';for(let y=195;y<=305;y+=10)d+=`M910 ${y} Q${923+bend(y)*.65} ${y} ${936+bend(y)} ${y}`;for(let x=910;x<=936;x+=6.5){d+=`M${x} 195`;for(let y=200;y<=305;y+=5)d+=`L${x+bend(y)*(x-910)/26} ${y}`;}meshPath.setAttribute('d',d);}
  if(torres67){
   const t=r225Time(ms),close=ms>=37400,rp=ms>=25900;
   // Keep the original full-pitch viewBox in live play and both replays.
   cameraWrap.style.transform='none';
   const mode=close?'إعادة بطيئة · مراوغة الحارس':rp?'إعادة · المرتدة كاملة':t<4800?'البث المباشر':t<reveal?'كاميرا الانفراد':t<14500?'لحظة الهدف':'الاحتفال';
   if(mode!==lastMode){cameraLabel.textContent=mode;lastMode=mode;}
   overlay.classList.toggle('r129-impact',!reduced&&!rp&&t>=reveal&&t<reveal+600);
   return;
  }
  if(son65){const t=r188Time(ms);cameraWrap.style.transformOrigin=`${idx===0?Math.min(90,20+t/200):100-Math.min(90,20+t/200)}% 50%`;cameraWrap.style.transform=reduced?'none':`scale(${ms>=30000?1.12:1})`;cameraLabel.textContent=ms>=16900?'احتفال سون وزملائه':'مرتدة فردية';overlay.classList.toggle('r129-impact',!reduced&&t>=reveal&&t<reveal+800);return;}
  if(sterling64){const t=r187Time(ms),rp=ms>=43875,phase=ms<16800?0:ms<20800?1:ms<28500?2:ms<43875?3:ms<48375?4:5;const [z,x,y]=[[1,50,50],[1.12,88,36],[1.24,87,54],[1.26,87,36],[1.16,87,36],[1.35,91,50]][phase];cameraWrap.style.transition=rp?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['بناء من الخلف · ضغط السيتي','افتكاك جيسوس','احتفال ستيرلينغ','حسرة فاران','إعادة · الافتكاك','إعادة بطيئة · التمريرة والتسجيل'][phase];overlay.classList.toggle('r129-impact',!reduced&&t>=reveal&&t<reveal+800);return;}
 if(dembele63){const t=r186Time(ms),rp=ms>=32367,phase=ms<4250?0:ms<7000?1:ms<14500?2:ms<17000?3:ms<20200?4:ms<32367?5:ms<38367?6:7;const [z,x,y]=[[1,12,50],[1,25,50],[1,52,50],[1.08,84,60],[1.14,90,74],[1.18,91,85],[1,50,50],[1.35,86,61]][phase];cameraWrap.style.transition=rp?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['هجوم تشيلسي · تصدٍ','استعادة الكرة','انطلاقة ديمبيلي','مراوغة وتسديد','هدف!','انزلاق واحتفال','إعادة · بداية المرتدة','إعادة بطيئة · التسديد'][phase];overlay.classList.toggle('r129-impact',!reduced&&t>=reveal&&t<reveal+800);return;}
  if(diaz62){const t=r185Time(ms),rp=ms>=18000,phase=ms<4900?0:ms<9400?1:ms<13500?2:ms<18000?3:ms<32000?4:5;const [z,x,y]=[[1,15,55],[1,50,50],[1,83,43],[1.18,90,20],[1,55,50],[1.35,86,43]][phase];cameraWrap.style.transition=rp?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['ركنية الخصم','المرتدة · جوتا','دياز ينفرد','هدف واحتفال','إعادة · المرتدة كاملة','إعادة مقربة · التسديدة'][phase];overlay.classList.toggle('r129-impact',!reduced&&t>=reveal&&t<reveal+700);return;}
  if(kane61){const t=r184Time(ms),rp=ms>=34333,phase=ms<7750?0:ms<14350?1:ms<18450?2:ms<26500?3:ms<34333?4:ms<39333?5:6;const [z,x,y,rz]=[[1,20,55,0],[1,50,50,0],[1,88,55,0],[1.15,90,75,0],[1.16,86,83,0],[1,55,50,0],[1.28,89,53,0]][phase];cameraWrap.style.transition=rp?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`scale(${z}) rotate(${rz*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['هجوم الخصم','التحول السريع · بيلينغهام','فودين وكين','هدف واحتفال كين','احتفال الزملاء','إعادة · المرتدة','إعادة مقربة · التسديد'][phase];overlay.classList.toggle('r129-impact',!reduced&&t>=reveal&&t<reveal+850);return;}
  if(osimhen60){const t=r183Time(ms),rp=ms>=42500,phase=ms<6000?0:ms<12300?1:ms<14250?2:ms<15650?3:ms<17600?4:ms<22000?5:ms<42500?6:ms<46500?7:8;const [z,x,y,rz,ry]=[[1,62,55,0,0],[1.05,76,64,0,0],[1.12,85,78,0,0],[1.08,88,50,0,0],[1.24,89,32,0,0],[1.15,90,35,0,0],[1.2,87,20,0,0],[1.12,89,50,-3,8],[1.45,89,34,3,-13]][phase];cameraWrap.style.transition=rp?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['البث المباشر','تبادل الكرة تحت الضغط','انطلاق كفاراتسخيليا','عرضية إلى القائم البعيد','أوسيمين · صدر وفخذ وتسديدة','هدف!','احتفال الفريق','إعادة · العرضية والتسجيل','إعادة مقربة · اللمسات الثلاث'][phase];overlay.classList.toggle('r129-impact',!reduced&&t>=reveal&&t<reveal+850);return;}
  if(ronheader59){const t=r182Time(ms),rp=ms>=19000,phase=ms<3000?0:ms<4800?1:ms<7100?2:ms<10000?3:ms<19000?4:ms<24000?5:ms<30000?6:ms<37000?7:8;const [z,x,y,rz,ry]=[[1,70,52,0,0],[1.12,72,78,0,0],[1.16,85,42,0,0],[1.18,90,39,0,0],[1.2,86,22,0,0],[1.08,79,50,-3,0],[1.22,90,40,4,10],[1.48,90,36,0,-14],[1.65,89,34,-5,8]][phase];cameraWrap.style.transition=rp?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['البث المباشر','ساندرو على الطرف الأيسر','عرضية · ارتقاء رونالدو','رأسية وهدف!','احتفال الفريق','إعادة · بناء العرضية','إعادة · جهة المرمى','إعادة بطيئة · الارتقاء','إعادة مقربة · ضربة الرأس'][phase];overlay.classList.toggle('r129-impact',!reduced&&t>=reveal&&t<reveal+850);return;}
  if(barshot58){const rp=ms>=34000,t=r181Time(ms),phase=ms<7900?0:ms<8400?1:ms<14000?2:ms<23500?3:ms<34000?4:ms<40000?5:ms<45000?6:7;const [z,x,y,rz,ry]=[[1,75,55,0,0],[1.09,85,45,0,0],[1.13,88,48,0,0],[1.18,73,83,0,0],[1.12,75,82,0,0],[1.07,80,50,-5,0],[1.25,94,48,0,14],[1.35,85,50,5,-10]][phase];cameraWrap.style.transition=rp?'none':'transform .45s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['البث المباشر','تسديدة نيفيز','العارضة ثم الشباك','فرحة نيفيز وحسرة الحارس','احتفال الزملاء','إعادة · بناء الهجمة','إعادة · جهة المرمى','إعادة · التسديد والعارضة'][phase];overlay.classList.toggle('r129-impact',!reduced&&t>=reveal&&t<reveal+850);return;}
  if(richarlison57){const rp=ms>=48867,t=r180Time(ms),z=rp?(ms<53867?1.16:1.42):t<8250?1.03:t<reveal?1.12:t<16500?1.18:1.25,x=t<8250?72:t<reveal?88:85,y=t<reveal?52:13;cameraWrap.style.transition=rp?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rp?(idx===0?-3:3):0}deg)`;cameraLabel.textContent=(rp?'إعادة بطيئة · ':'')+(t<9350?'بناء الهجمة':t<9750?'تسديدة فينيسيوس':t<shot?'تصدي الحارس · الكرة المرتدة':t<reveal?'متابعة ريتشارليسون':'احتفال الفريق');overlay.classList.toggle('r129-impact',!reduced&&localGoalTime(ms)>=0&&localGoalTime(ms)<850);return;}
  if(suarez56){const rp=ms>=18000,t=r179Time(ms),z=rp?(ms<25300?1.10:1.24):t<shot?1:t<reveal?1.04:1.13,x=t<shot?58:t<reveal?77:88,y=t<shot?45:36;cameraWrap.style.transition=rp?'none':'transform .3s ease, transform-origin .3s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rp?(idx===0?-2:2):0}deg)`;cameraLabel.textContent=(rp?'إعادة · ':'')+(t<shot?'زاوية بناء الهجمة':t<reveal?'متابعة التسديدة البعيدة':'هدف سواريز!');overlay.classList.toggle('r129-impact',!reduced&&localGoalTime(ms)>=0&&localGoalTime(ms)<850);return;}
  if(robben55){const rp=ms>=37000,t=r178Time(ms),phase=t<3900?0:t<9500?1:t<11800?2:t<shot?3:t<reveal?4:5;const z=rp?(ms<44800?1:1.13):phase<2?1:phase<5?1.10:ms<16000?1.08:1.16;const x=phase<2?50:85,y=phase<2?50:60;cameraWrap.style.transition=rp?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rp?(idx===0?-3:3):0}deg)`;cameraLabel.textContent=(rp?'إعادة · ':'')+['البث المباشر · بناء المرتدة','انطلاق روبن','مراوغة كاسياس','فتح زاوية التسديد','التسديدة من داخل المنطقة','هدف!'][phase];overlay.classList.toggle('r129-impact',!reduced&&localGoalTime(ms)>=0&&localGoalTime(ms)<850);return;}
  if(scholes54){const phase=ms<3200?0:ms<8150?1:ms<shot?2:ms<reveal?3:ms<13500?4:ms<17500?5:ms<23000?6:ms<27000?7:ms<36000?8:9;const [z,x,y,rz,ry]=[[1,50,50,0,0],[1.04,72,45,0,0],[1.16,75,50,0,0],[1.13,90,45,0,0],[1.16,91,43,0,0],[1.24,84,70,0,0],[1.3,90,86,0,0],[1,50,50,0,0],[1.12,78,47,-4,0],[1.48,78,49,4,-12]][phase];cameraWrap.style.transition=phase>=8?'none':'transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['البث المباشر','اختراق الطرف','سكولز يستعد','مسار التسديدة','هدف!','ركضة سكولز','احتفال الزملاء','كاميرا المدرجات','إعادة · بناء الهجمة','إعادة · لحظة التسديد'][phase];overlay.classList.toggle('r129-impact',!reduced&&localGoalTime(ms)>=0&&localGoalTime(ms)<850);return;}
  if(benzema53){const phase=ms<1850?0:ms<3500?1:ms<4550?2:ms<reveal?3:ms<8000?4:ms<12000?5:ms<22000?6:ms<28500?7:ms<33000?8:ms<39000?9:ms<48667?10:ms<53667?11:12;const [z,x,y,rz,ry]=[[1,50,50,0,0],[1.03,77,50,0,0],[1.18,86,50,0,0],[1.13,91,47,0,0],[1.17,91,52,0,0],[1.24,91,83,0,0],[1.34,89,87,0,0],[1.28,91,50,0,0],[1.22,85,85,0,0],[1,50,50,0,0],[1.05,70,60,0,0],[1.18,88,50,-4,0],[1.38,88,50,4,-12]][phase];cameraWrap.style.transition=phase>=11?'none':'transform .4s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['البث المباشر','التمريرة الطويلة','كاريوس يمسك الكرة','اعتراض الرمية','الكرة في الشباك','فرحة بنزيما','احتفال الدكة','حسرة الحارس','عودة اللاعبين','كاميرا المدرجات','ردود الفعل','إعادة · زاوية واسعة','إعادة بطيئة · القدم والرمية'][phase];overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);return;}
  if(ayala52){const phase=ms<shot?0:ms<reveal?1:ms<10800?2:ms<20500?3:ms<33500?4:ms<41000?5:ms<49650?6:ms<54650?7:8;const [z,x,y,rz,ry]=[[1.12,84,32,0,0],[1.08,88,34,0,0],[1.16,91,46,0,0],[1.18,78,67,0,0],[1.32,71,89,0,0],[1.05,70,70,0,0],[1,50,50,0,0],[1.18,91,25,-6,12],[1.28,94,48,5,-17]][phase];cameraWrap.style.transition=phase>=7?'none':'transform .45s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['الركنية · تمركز اللاعبين','الكرة تلتف في الهواء','هدف أولمبي','ركضة أيالا','احتفال الدكة ورفع القميص','فرحة المدرجات','العودة إلى الملعب','إعادة · زاوية الركنية','إعادة · جهة المرمى'][phase];overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);return;}
  if(valverde51){const phase=ms<shot?0:ms<reveal?1:ms<4800?2:ms<8600?3:ms<15000?4:ms<23000?5:ms<30500?6:ms<40000?7:ms<46000?8:ms<52000?9:10;const [z,x,y,rz,ry]=[[1.08,78,55,0,0],[1.12,85,49,0,0],[1.18,91,46,0,0],[1.25,76,74,0,0],[1.40,88,88,0,0],[1,50,50,0,0],[1.26,84,85,0,0],[1.35,77,78,0,0],[1.10,80,50,-6,0],[1.35,93,48,0,15],[1.42,73,54,5,-11]][phase];cameraWrap.style.transition=phase>=8?'none':'transform .45s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['الركلة الحرة','مسار الصاروخ','لحظة الهدف','ركضة فالفيردي','انزلاق وفرحة جنونية','كاميرا المدرجات','احتفال الزملاء','فالفيردي يشعل الجماهير','إعادة · زاوية واسعة','إعادة · من جهة المرمى','إعادة · حركة التسديد'][phase];overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);return;}
  if(giroud50){const phase=ms<14500?0:ms<23200?1:ms<reveal?2:ms<36000?3:ms<40000?4:ms<48500?5:ms<54000?6:7;const [z,x,y,rz,ry]=[[1,30,50,0,0],[1,60,45,0,0],[1.18,85,46,0,0],[1.22,83,75,0,0],[1,50,50,0,0],[1.2,80,80,0,0],[1.56,87,46,0,-5],[1.62,87,46,-4,12]][phase];cameraWrap.style.transition=phase>=6?'none':'transform .45s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['البث المباشر','المرتدة السريعة','عرضية سانشيز · حركة العقرب','احتفال جيرو','كاميرا المدرجات','فرحة الزملاء','إعادة بطيئة · زاوية جانبية','إعادة بطيئة · زاوية مائلة نحو المرمى'][phase];overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);return;}
  if(rooney49){const phase=ms<3750?0:ms<reveal?1:ms<17000?2:ms<21000?3:ms<29800?4:ms<37600?5:ms<45000?6:7;const [z,x,y,rz,ry]=[[1,50,50,0,0],[1.06,Math.min(92,bx/9.6),50,0,0],[1.27,65,76,0,0],[1,50,50,0,0],[1.18,65,76,0,0],[1.06,57,56,-4,0],[1.14,72,55,7,-12],[1.28,88,48,-5,15]][phase];cameraWrap.style.transition=phase>=5?'none':'transform .4s ease, transform-origin .3s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*(idx===0?1:-1)}deg) rotateY(${ry*(idx===0?1:-1)}deg)`;cameraLabel.textContent=['البث المباشر','متابعة مسار التسديدة','احتفال روني','كاميرا المدرجات','فرحة اللاعبين','إعادة · الالتحام والتسديدة','إعادة جانبية بطيئة','إعادة · من جهة المرمى'][phase];overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+800);return;}
  if(suarez48){const phase=ms<9500?0:ms<reveal?1:ms<15500?2:ms<19500?3:ms<23500?4:5;const [z,x,y]=[[1.06,70,50],[1.19,84,57],[1.25,90,59],[1,50,50],[1.45,86,58],[1.4,91,48]][phase];if(camPhase!=='suarez48'+phase){camPhase='suarez48'+phase;cameraWrap.style.transition=phase===4?'none':'transform .45s ease, transform-origin .45s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['البث المباشر','اختراق منطقة الجزاء','احتفال سواريز','كاميرا المدرجات','إعادة مقربة · حركة الكعب','إعادة · مسار الكرة نحو المرمى'][phase];}overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+800);return;}
  if(bale47){const replay=ms>=41000,phase=ms<14000?0:ms<24000?1:ms<26750?2:ms<reveal?3:ms<30500?4:ms<35000?5:ms<37000?6:ms<41000?7:8;const [z,x,y]=[[1,50,50],[1.04,66,45],[1.12,78,35],[1.28,84,45],[1.2,89,45],[1.24,88,26],[1,50,50],[1.36,90,15],[1.44,88,45]][phase];if(camPhase!=='bale47'+phase){camPhase='bale47'+phase;cameraWrap.style.transition=replay?'none':'transform .45s ease, transform-origin .45s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':replay?`perspective(1200px) scale(${z}) rotateY(${idx===0?-13:13}deg) rotateX(8deg)`:`scale(${z})`;cameraLabel.textContent=['البث المباشر','تحويل اللعب','كاميرا الجناح','الارتقاء والمقصية','لحظة الهدف','احتفال بيل','احتفال الجمهور','الفرحة عند الراية','إعادة بطيئة · زاوية مائلة'][phase];}overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);return;}
  if(ronaldo46){const phase=ms<5400?0:ms<7450?1:ms<reveal?2:ms<12000?3:ms<16000?4:ms<20000?5:ms<24000?6:7;const [z,x,y]=[[1,50,50],[1.18,65,49],[1.1,78,48],[1.2,90,48],[1.34,65,26],[1,50,50],[1.4,64,20],[1.2,77,48]][phase];if(camPhase!=='ronaldo46'+phase){camPhase='ronaldo46'+phase;cameraWrap.style.transition='transform .35s ease, transform-origin .35s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['البث المباشر','زاوية التسديد','تتبع الصاروخية','لحظة الهدف','فرحة صاحب الهدف','الجماهير','احتفال جماعي','إعادة بطيئة'][phase];}overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);return;}
  if(wilshere45){const phase=ms<4700?0:ms<7400?1:ms<reveal?2:3;const [z,x,y]=[[1,50,50],[1.09,68,40],[1.17,83,49],[1.13,88,60]][phase];if(camPhase!=='wilshere'+phase){camPhase='wilshere'+phase;cameraWrap.style.transition='transform .5s ease, transform-origin .5s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['البث المباشر','متابعة البناء الجماعي','التمريرات من لمسة واحدة','فرحة الفريق'][phase];}overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);return;}
  if(hazard44){const phase=ms<12000?0:ms<16000?1:ms<reveal?2:ms<22000?3:ms<26700?4:ms<35000?5:6;const [z,x,y]=[[1,50,50],[1.12,74,25],[1.25,84,35],[1.17,88,36],[1.48,91,8],[1.22,86,4],[1.50,87,8]][phase];if(camPhase!=='hazard'+phase){camPhase='hazard'+phase;cameraWrap.style.transition=phase===3?'none':'transform .55s ease, transform-origin .55s ease';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['البث المباشر','متابعة الجناح','مراوغات وتسديدة','لحظة الهدف','احتفال صاحب الهدف','الجماهير','احتفال جماعي'][phase];}overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);return;}
   if(counter26){const p=ms<3500?0:ms<12500?1:ms<15000?2:ms<21000?3:ms<30000?4:5;const v=[[1.12,15,50],[1,50,50],[1.24,83,55],[1.42,85,75],[1.25,78,95],[1.12,65,65]][p];cameraWrap.style.transformOrigin=`${idx===0?v[1]:100-v[1]}% ${v[2]}%`;cameraWrap.style.transform=reduced?'none':`scale(${v[0]})`;cameraLabel.textContent=['ضغط الخصم','المرتدة السريعة','لحظة التسديد','فرحة صاحب الهدف','احتفال الزملاء','العودة للملعب'][p];return;}
  if(ron25){const p=ms<11600?0:ms<17000?1:ms<24000?2:ms<28000?3:ms<35000?4:5;const z=[1,1.28,1.48,1.35,1.12,1.45][p];cameraWrap.style.transformOrigin=`${idx===0?(p===0?50:85):(p===0?50:15)}% ${p===1||p===2?76:50}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['البث المباشر','فرحة صاحب الهدف','احتفال مع الزملاء','تحية الجماهير','إعادة · القائم البعيد','إعادة · بداية العرضية'][p];return;}
  if(bike24){const p=ms<20000?0:ms<27000?1:ms<36000?2:ms<41500?3:ms<46200?4:5;const z=[1,1.28,1.36,1.12,1.55,1.08][p];cameraWrap.style.transformOrigin=`${idx===0?85:15}% ${p===1||p===2?85:50}%`;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['البث المباشر','انزلاق صاحب الهدف','فرحة الفريق','إعادة · العرضية','إعادة بطيئة · المقصية','الجمهور'][p];return;}
  if(header23){const p=phase23(ms),v=[[1,50,50],[1.22,89,78],[1.55,91,92],[1.65,92,96],[1.30,65,0],[1.42,82,50],[1.55,88,50]][p];cameraWrap.style.transformOrigin=`${idx===0?v[1]:100-v[1]}% ${v[2]}%`;cameraWrap.style.transform=reduced?'none':`scale(${v[0]})`;cameraLabel.textContent=['البث المباشر','الانطلاق نحو الجماهير','فرحة جماعية','تحية المدرجات','ردة فعل الجمهور','إعادة بطيئة · الارتقاء','إعادة مقربة · الرأسية'][p];return;}
  if(return22){const p=phase22(ms),sign=idx===0?1:-1;const v=[[1,50,50],[1.25,65,42],[1.18,50,0],[1.08,73,45],[1.40,78,45],[1.45,91,49],[1,50,50]][p];const x=p===1?lerp(69,51,clamp((ms-10200)/5800)):p===2?lerp(20,80,clamp((ms-16000)/5000)):v[1];cameraWrap.style.transition='none';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${v[2]}%`;cameraWrap.style.transform=reduced?'none':`scale(${v[0]})`;cameraLabel.textContent=['البث المباشر','صاحب الهدف · العودة سريعاً','المدرجات · الأمل عاد','إعادة · بناء الهجمة','إعادة بطيئة · التسديدة','إعادة مقربة · الشباك','الاستعداد لاستئناف اللعب'][p];return;}
  if(return21){const phase=ms<22000?0:ms<26000?1:2;const sign=idx===0?1:-1;const t=r144Time(ms);const p=r124At(R144_A[3],t);cameraWrap.style.transition='none';cameraWrap.style.transformOrigin=`${idx===0?86:14}% 48%`;const z=phase===0?1:phase===1?1.32:1.46;cameraWrap.style.transform=reduced?'none':`scale(${z})`;cameraLabel.textContent=['البث المباشر','إعادة · متابعة العرضية','إعادة · اللمسة الأخيرة'][phase];return;}
  const replayIndex=extraReplay?1:return19&&ms>=14000?(ms<18000?1:ms<24000?2:3):return18&&ms>=24000?(ms<39000?1:2):lead12Sound&&ms>=29000?(ms<39000?1:2):lead9Sound&&ms>=11000?(ms<17000?1:ms<27000?2:3):tikiSound&&ms>=15000?(ms<29000?1:2):winSound&&ms>=32000?(ms<44000?1:2):leadSound&&ms>=18000?1:0;
  if(replayIndex){const key='upgrade'+replayIndex;if(camPhase!==key){camPhase=key;const sign=idx===0?1:-1;const views=[[1,50,50,0,0,0],[1.22,76,54,-10,14,8],[1.30,90,48,12,-20,-10],[1.35,81,53,-5,8,0]];const [z,x,y,rz,ry,rx]=views[replayIndex];cameraWrap.style.transition='none';cameraWrap.style.transformOrigin=`${idx===0?x:100-x}% ${y}%`;cameraWrap.style.transform=reduced?'none':`perspective(1200px) scale(${z}) rotateZ(${rz*sign}deg) rotateY(${ry*sign}deg) rotateX(${rx}deg)`;cameraLabel.textContent=['','إعادة · منظور مائل','إعادة · جهة المرمى','إعادة · زاوية جانبية'][replayIndex];}return;}
  // Composed camera moves: build-up, shot, then a corner-flag celebration close-up.
  const phase=lead12Sound?(ms>=39000?'shot':ms>=29000?'wide':ms>=reveal?'celebration':ms>=11000?'shot':'wide'):reduced?'wide':tikiSound?(ms>=29000?'shot':ms>=15000?'wide':ms>=reveal?'celebration':ms>=10000?'shot':ms>=4000?'build':'wide'):winSound?(ms>=44000?'winCloseReplay':ms>=32000?'winReplay':ms>=28000?'winCrowd':ms>=23000?'winHuddle':ms>=reveal?'winRun':ms>=14100?'winDuel':ms>=7400?'winBox':ms>=2350?'winWing':'wide'):lead8Sound?(ms>=32000?'eightWide':ms>=23500?'eightHuddle':ms>=19500?'eightBench':ms>=reveal?'eightRun':ms>=11500?'eightShot':ms>=2600?'eightBuild':'wide'):leadSound?(ms>=18000?'leadReplay':ms>=11000?'leadHuddle':ms>=reveal?'leadRun':ms>=2900?'leadShot':ms>=900?'leadDuel':'wide'):(comebackSound&&ms>=confirmedAt+250)?'return':(correct&&ms>=confirmedAt+250)?'corner':ms>=confirmedAt+150?'celebration':ms>=shot-1650?'shot':ms>=(gapSound?5500:120)?'build':'wide';
  if(phase!==camPhase&&winSound){camPhase=phase;const config={wide:[1,50,50],winWing:[1.17,72,76],winBox:[1.12,83,52],winDuel:[1.36,82,43],winRun:[1.27,76,39],winHuddle:[1.7,70,22],winCrowd:[1.5,65,0],winReplay:[1.06,75,49],winCloseReplay:[1.42,82,43]}[phase]||[1,50,50];cameraWrap.style.transition=['winCrowd','winReplay','winCloseReplay','winHuddle'].includes(phase)?'none':'transform .5s ease,transform-origin .5s ease';cameraWrap.style.transformOrigin=`${idx===0?config[1]:100-config[1]}% ${config[2]}%`;cameraWrap.style.transform=`scale(${config[0]})`;}
  if(phase!==camPhase&&lead8Sound){camPhase=phase;const config={wide:[1,50,50],eightBuild:[1.08,70,60],eightShot:[1.24,80,49],eightRun:[1.12,80,75],eightBench:[1.4,75,90],eightHuddle:[1.8,72,95],eightWide:[1.25,72,85]}[phase]||[1,50,50];cameraWrap.style.transition=phase==='eightBench'||phase==='eightHuddle'?'none':'transform .5s ease,transform-origin .5s ease';cameraWrap.style.transformOrigin=`${idx===0?config[1]:100-config[1]}% ${config[2]}%`;cameraWrap.style.transform=`scale(${config[0]})`;}
  if(phase!==camPhase&&leadSound){camPhase=phase;const config={wide:[1,50,50],leadDuel:[1.12,70,68],leadShot:[1.24,79,49],leadRun:[1.25,70,65],leadHuddle:[1.65,67,72],leadReplay:[1.35,79,56]}[phase]||[1,50,50];cameraWrap.style.transition=(phase==='leadReplay'||phase==='leadHuddle'||phase==='wide')?'none':'transform .4s ease,transform-origin .4s ease';cameraWrap.style.transformOrigin=`${idx===0?config[1]:100-config[1]}% ${config[2]}%`;cameraWrap.style.transform=`scale(${config[0]})`;}
  if(phase!==camPhase){camPhase=phase;const sign=idx===0?-1:1;const z=phase==='shot'?1.12:(phase==='corner'||phase==='return')?1:phase==='celebration'?1.025:phase==='build'?1.055:1;const shift=phase==='shot'?sign*4.8:(phase==='corner'||phase==='return')?0:phase==='celebration'?sign*1.2:phase==='build'?sign*1.8:0;cameraWrap.style.transition=phase==='wide'?'none':'transform '+(phase==='shot'?1.25:phase==='corner'?.65:1.65)+'s ease-in-out';cameraWrap.style.transform=`translateX(${shift}%) scale(${z})`;}
  const mode=lead12Sound?(ms>=39000?'إعادة مقربة':ms>=29000?'إعادة تكتيكية':ms>=reveal?'احتفال الهدف':'كاميرا المرتدة'):tikiSound?(ms>=29000?'إعادة مقربة':ms>=15000?'إعادة تكتيكية واسعة':ms>=reveal?'هدف جماعي':ms>=10000?'كاميرا الاختراق':'كاميرا التيكي تاكا'):winSound?(ms>=44000?'إعادة ثانية · زاوية التسديد':ms>=32000?'إعادة أولى · كاميرا علوية':ms>=28000?'كاميرا الجماهير':ms>=23000?'احتفال جماعي':ms>=reveal?'لحظة تاريخية':ms>=14100?'كاميرا المواجهة والتسديد':'كاميرا تتبع الهجمة'):lead8Sound?(ms>=32000?'لقطة واسعة للاحتفال':ms>=23500?'احتفال جماعي مع الدكة':ms>=19500?'كاميرا خط التماس':ms>=reveal?'الركض نحو الدكة':ms>=11500?'كاميرا التسديد':'كاميرا الاستحواذ'):leadSound?(ms>=18000?'إعادة الهدف · كاميرا مقربة':ms>=11000?'لقطة جماعية مقربة':ms>=reveal?'كاميرا الاحتفال':ms>=2900?'زاوية التسديدة المقوسة':'كاميرا الجناح'):isVar&&ms>=10800&&ms<13000?'إعادة تحكيمية':comebackSound&&ms>=confirmedAt+250?'كاميرا العودة للسنتر':correct&&ms>=confirmedAt+250?'احتفال عند الزاوية':ms>=confirmedAt?(correct?'كاميرا الاحتفال':'نهاية الهجمة'):ms>=shot-1650?'زاوية التسديد':'كاميرا تتبع اللعب';
  if(mode!==lastMode){cameraLabel.textContent=mode;lastMode=mode;}
  const gtime=(winSound?r129Moment(ms):leadSound?r128Moment(ms):ms)-(isVar?13000:reveal);const pulse=correct&&gtime>=0&&gtime<1000&&!reduced?Math.exp(-gtime/430)*(.65+.25*Math.cos(gtime/65)):0;
  const pulseValue=pulse.toFixed(2);if(pulseValue!==lastPulse){lastPulse=pulseValue;}
  const final=!correct&&ms>=duration-(sound?3800:1700);if(final!==lastFinal){result.classList.toggle('r116-final',final);lastFinal=final;}
 };
 let cinema22=null;
 const render=ms=>{

 const liveMs=ms;const existingReplay=torres67||kdb66||son65||sterling64||dembele63||diaz62||kane61||osimhen60||ronheader59||barshot58||richarlison57||suarez56||robben55||scholes54||benzema53||ayala52||valverde51||giroud50||rooney49||suarez48||bale47||ronaldo46||wilshere45||hazard44||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01||counter32||free31||jude30||tiki29||long28||header27||counter26||ron25||bike24||header23||return22||return21||free20||return19||return18||lead12Sound||lead9Sound||tikiSound||winSound||leadSound;
 const replayLength=Math.min(4800,Math.max(0,(duration-reveal-4500)*.65));
 extraReplay=correct&&!isVar&&!existingReplay&&replayLength>=2200&&ms>=duration-replayLength;
 if(extraReplay)ms=lerp(Math.max(0,shot-1800),reveal+900,clamp((liveMs-duration+replayLength)/replayLength));
 const tikiTime=tikiSound?(ms<15000?Math.min(ms,13000):ms<29000?Math.min(13000,(ms-15000)*.94):Math.min(13000,8900+(ms-29000)*.65)):ms;
 const winTime=winSound?r129Moment(ms):ms,winReplay=winSound&&ms>=32000;const leadTime=leadSound?r128Moment(ms):ms,leadReplay=leadSound&&ms>=18000;const t22=return22?time22(ms):ms,p22=return22?phase22(ms):0;const move=smooth((return22?t22:ms)/shot),pos=return21?R144_A.map(p=>r124At(p,r144Time(ms))):free20?R143_A.map(p=>r124At(p,r143Time(ms))):return19?R142_A.map(p=>r124At(p,r142Time(ms))):return18?R141_A.map(p=>r124At(p,r141Time(ms))):equal17?R140_A.map(p=>r124At(p,ms)):equal16?R139_A.map(p=>r124At(p,ms)):equal15?R138_A.map(p=>r124At(p,ms)):equal14?R137_A.map(p=>r124At(p,ms)):equal13?R136_A.map(p=>r124At(p,ms)):lead12Sound?R135_A.map((p,i)=>{const t=r135Moment(ms),a=r124At(p,t);if(ms>=reveal&&ms<29000){const f=smooth((ms-reveal)/3500);return [lerp(a[0],810+i*15,f),lerp(a[1],420+(i%2)*20,f)];}return a;}):tikiSound?type.a0.map((p,i)=>{const f=smooth(tikiTime/12300);return [lerp(p[0],type.a1[i][0],f),lerp(p[1],type.a1[i][1],f)+Math.sin(tikiTime/850+i*1.6)*26*Math.sin(Math.PI*f)];}):comfortSound?R133_A.map(p=>r124At(p,ms)):lead9Sound?R132_A.map(p=>r124At(p,r132Moment(ms))):lead8Sound?(ms>=reveal?R131_C:R131_A).map(p=>r124At(p,ms)):winSound?((ms>=reveal&&!winReplay)?R129_C:R129_A).map(p=>r124At(p,winTime)):leadSound?((ms>=reveal&&!leadReplay)?R128_C:R128_A).map(p=>r124At(p,leadTime)):tieSound?(ms>=reveal?R127_CELEBRATE_PATHS:R127_ATTACK_PATHS).map(p=>r124At(p,ms)):comebackSound?(ms>=reveal?R125_RETURN_PATHS:R125_ATTACK_PATHS).map(p=>r124At(p,ms)):gapSound?R124_ATTACK_PATHS.map(p=>r124At(p,ms)):type.a0.map((p,i)=>[lerp(p[0],type.a1[i][0],move),lerp(p[1],type.a1[i][1],move)+(ms<shot?Math.sin(move*Math.PI*2.3+i*.85)*(sound?14:12)*Math.sin(move*Math.PI):0)]);
 if(correct&&!header23&&!return22&&!return21&&!free20&&!return19&&!return18&&!equal17&&!equal16&&!equal15&&!equal14&&!equal13&&!lead12Sound&&!comebackSound&&!tieSound&&!leadSound&&!winSound&&!lead8Sound&&!lead9Sound&&!comfortSound&&!tikiSound&&ms>=confirmedAt){const targets=return22?[[510,130],[520,260],[530,370],[490,205]]:[[745,130],[840,160],[760,65],[884,48]];for(let i=0;i<pos.length;i++){const lag=i===3?0:100+i*85;const cheer=smooth((ms-confirmedAt-lag)/runTime);const jump=cheer>.9&&!reduced?Math.max(0,Math.sin((ms-confirmedAt)/150+i*.8))*4:0;pos[i][0]=lerp(pos[i][0],targets[i][0],cheer);pos[i][1]=lerp(pos[i][1],targets[i][1],cheer)-jump;}} if(return22&&(p22===1||p22===2||p22===6)){const f=smooth((ms-10200)/6500);pos.forEach((a,i)=>{a[0]=lerp(type.a1[i][0],490+i*14,f);a[1]=lerp(type.a1[i][1],115+i*82,f);});} attackers.forEach((e,i)=>{place(e,...pos[i]);if(lead12Sound&&i===2)e.style.visibility=ms>=reveal&&ms<29000?'visible':'hidden';});defenders.forEach((e,i)=>place(e,...(return21?r124At(R144_D[i],r144Time(ms)):free20?r124At(R143_D[i],r143Time(ms)):return19?r124At(R142_D[i],r142Time(ms)):return18?r124At(R141_D[i],r141Time(ms)):equal17?r124At(R140_D[i],ms):equal16?r124At(R139_D[i],ms):equal15?r124At(R138_D[i],ms):equal14?r124At(R137_D[i],ms):equal13?r124At(R136_D[i],ms):lead12Sound?r124At(R135_D[i],r135Moment(ms)):tikiSound?[lerp(d0[i][0],d1[i][0],smooth(tikiTime/shot)),lerp(d0[i][1],d1[i][1],smooth(tikiTime/shot))]:comfortSound?r124At(R133_D[i],ms):lead9Sound?r124At(R132_D[i],r132Moment(ms)):lead8Sound?r124At(R131_D[i],ms):winSound?r124At(R129_D[i],winTime):leadSound?r124At(R128_D[i],leadTime):tieSound?r124At(R127_DEFENCE_PATHS[i],ms):comebackSound?r124At(R125_DEFENCE_PATHS[i],ms):gapSound?r124At(R124_DEFENCE_PATHS[i],ms):[lerp(d0[i][0],d1[i][0],move),lerp(d0[i][1],d1[i][1],move)])));
 const dive=smooth(((return22?t22:lead12Sound?r135Moment(ms):tikiSound?tikiTime:lead9Sound?r132Moment(ms):winSound?winTime:leadSound?leadTime:ms)-shot)/650);place(keeper,return21?lerp(885,900,smooth((r144Time(ms)-8700)/400)):free20?lerp(885,900,smooth((r143Time(ms)-5250)/750)):return19?lerp(885,900,smooth((r142Time(ms)-4050)/600)):return18?lerp(885,900,smooth((r141Time(ms)-3250)/500)):equal17?lerp(885,805,smooth((ms-4500)/2700)):equal16?lerp(885,900,dive):equal15?lerp(885,900,dive):winSound?lerp(885,903,dive):leadSound?lerp(885,900,dive):tieSound?lerp(891,903,smooth((ms-10850)/630)):comebackSound?lerp(893,875,smooth((ms-7300)/950)):885,return21?250-35*smooth((r144Time(ms)-8700)/400):free20?250-45*smooth((r143Time(ms)-5250)/750):return19?250-45*smooth((r142Time(ms)-4050)/600):return18?250+35*smooth((r141Time(ms)-3250)/500):equal17?250-20*dive:equal16?250-45*dive:equal15?250+35*dive:lead9Sound?250+35*dive:lead8Sound?250-45*dive:winSound?250-47*dive:tieSound?250+55*smooth((ms-10850)/650):leadSound?250-43*dive:250+(correct?44:-30)*dive);
 const cheering=correct&&!torres67&&!return22&&ms>=confirmedAt&&(!winSound||!winReplay||winTime>=reveal); if(cheering!==cameraWrap.classList.contains('r119-cheering'))cameraWrap.classList.toggle('r119-cheering',cheering);
 let bx,by,label=type.labels[0][1];
 if(ms<shot){const points=type.passes;let n=0;while(n<points.length-2&&ms>=points[n+1][0])n++;const [t0,i0]=points[n],[t1,i1]=points[n+1];const raw=clamp((ms-t0)/(t1-t0));const f=i0===i1?smooth(raw):Math.min(1,raw*(sound?1.2:1.08));const from=pos[i0],to=pos[i1];bx=lerp(from[0]+13,to[0]+13,f);const arc=(i0===i1?0:(type.id==='cross'&&n===points.length-2?54:(sound?9:13)));by=lerp(from[1]-6,to[1]-6,f)-arc*Math.sin(Math.PI*f);if(counterSound&&ms<750){const steal=smooth(ms/750),dx=lerp(d0[0][0],d1[0][0],move),dy=lerp(d0[0][1],d1[0][1],move);bx=lerp(dx-13,bx,steal);by=lerp(dy-6,by,steal);}if(comebackSound){
  if(ms<7300){bx=pos[0][0]+13;by=pos[0][1]-6;}
  else if(ms<7900){const f=clamp((ms-7300)/600),from=r124At(R125_ATTACK_PATHS[0],7300),to=r124At(R125_ATTACK_PATHS[3],7900);bx=lerp(from[0]+13,to[0]+13,f);by=lerp(from[1]-6,to[1]-6,f);}
  else {bx=pos[3][0]+13;by=pos[3][1]-6;}
 }if(gapSound){
  const D=r124At(R124_DEFENCE_PATHS[0],ms),A=pos[0],F=pos[3];
  if(ms<1150){bx=D[0]-12;by=D[1]+6;}
  else if(ms<2900){const f=clamp((ms-1150)/1750),from=r124At(R124_DEFENCE_PATHS[0],1150),to=r124At(R124_ATTACK_PATHS[0],2900);bx=lerp(from[0]-12,to[0]+13,f);by=lerp(from[1]+6,to[1]-6,f);}
  else if(ms<6200){bx=A[0]+13;by=A[1]-6;}
  else if(ms<8000){const f=clamp((ms-6200)/1800),from=r124At(R124_ATTACK_PATHS[0],6200),to=r124At(R124_ATTACK_PATHS[3],8000);bx=lerp(from[0]+13,to[0]+13,f);by=lerp(from[1]-6,to[1]-6,f)-10*Math.sin(Math.PI*f);}
  else {bx=F[0]+13;by=F[1]-6;}
 }for(const [t,c] of type.labels)if(ms>=t)label=c;
 }else{
 const elapsed=ms-shot,origin=[type.a1[3][0]+13,type.a1[3][1]-6];
 if(isVar||type.id==='post'){
  const path=isVar?[[0,...origin],[540,911,215],[780,924,229],[1180,881,189]]:correct?[[0,...origin],[570,911,215],[940,925,241]]:[[0,...origin],[570,911,215],[1100,863,171]];
  let j=0;while(j<path.length-2&&elapsed>=path[j+1][0])j++;const f=clamp((elapsed-path[j][0])/(path[j+1][0]-path[j][0]));bx=lerp(path[j][1],path[j+1][1],f);by=lerp(path[j][2],path[j+1][2],f);label=elapsed<540?'التسديدة...':'بالقائم!';
 }else{const f=clamp(elapsed/(sound?reveal-shot:750)),end=comebackSound?[924,275]:correct?[924,229]:[919,168];bx=lerp(origin[0],end[0],f);by=lerp(origin[1],end[1],f)-Math.sin(Math.PI*f)*(type.id==='long'?44:18);label=ms>=reveal&&correct?'انطلاق نحو الزاوية':'التسديدة...';}
 }
 if(lead12Sound){const t=r135Moment(ms);[bx,by]=r135Ball(t);for(const [u,c] of type.labels)if(t>=u)label=c;if(t>=reveal)label='هدف التقدم!';if(ms>=29000){label='إعادة · '+label;result.hidden=true;}}
 if(tikiSound){const t=tikiTime,points=type.passes;let n=0;while(n<points.length-2&&t>=points[n+1][0])n++;const [u,i]=points[n],[v,j]=points[n+1];const foot=(k,m)=>{const f=smooth(m/12300),p=type.a0[k],q=type.a1[k];return [lerp(p[0],q[0],f)+13,lerp(p[1],q[1],f)+Math.sin(m/850+k*1.6)*26*Math.sin(Math.PI*f)-6];};const a=foot(i,u),b=foot(j,v),f=clamp((t-u)/(v-u));if(t<shot){[bx,by]=[lerp(a[0],b[0],f),lerp(a[1],b[1],f)];}else{const a=foot(3,shot),f=clamp((t-shot)/(reveal-shot));bx=lerp(a[0],924,f);by=lerp(a[1],235,f);}for(const [u,c] of type.labels)if(t>=u)label=c;if(t>=reveal)label='هدف جماعي رائع!';if(ms>=15000){label=(ms>=29000?'إعادة مقربة · ':'إعادة تكتيكية · ')+label;result.hidden=true;}}
 if(comfortSound){const f=clamp((ms-6500)/1300),g=clamp((ms-7800)/450);bx=ms<7800?lerp(905,865,f):lerp(865,924,g);by=ms<7800?lerp(55,255,f)-30*Math.sin(Math.PI*f):lerp(255,220,g);for(const [t,c] of type.labels)if(ms>=t)label=c;if(ms>=reveal)label=ms<12000?'هدف تعزيز التقدم!':ms<18000?'صاحب الهدف يركض نحو الدكة':ms<26000?'احتفال جماعي مع البدلاء':ms<33000?'الجمهور يصفق للفريق':'العودة إلى منتصف الملعب';attackers.forEach((e,i)=>{let a=e.querySelector('.r133-arms');if(!a){a=svg('path',{class:'r133-arms',d:'M-8 -7 L-20 -16 M8 -7 L20 -16',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(a);}a.setAttribute('opacity',ms>=reveal&&ms<33000&&(i===3||ms>=12000)?'1':'0');});}
 if(lead9Sound){const t=r132Moment(ms);[bx,by]=r132Ball(t);for(const [u,c] of type.labels)if(t>=u)label=c;if(t>=reveal)label='هدف التقدم!';if(ms>=11000){label='إعادة · '+label;result.hidden=true;}}
 if(lead8Sound){[bx,by]=r131Ball(ms);for(const [t,c] of type.labels)if(ms>=t)label=c;if(ms>=reveal)label=ms<19500?'هدف التقدم! انطلاق نحو الدكة':ms<23500?'زملاء الفريق يستقبلون صاحب الهدف':'احتفال جماعي مع الدكة والجمهور';
 attackers.forEach((e,i)=>{const celebrate=ms>=reveal&&(i===3||ms>=19500);let arms=e.querySelector('.r131-arms');if(celebrate&&!arms){arms=svg('path',{class:'r131-arms',d:'M-8 -7 L-18 -17 M8 -7 L18 -17',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}if(arms)arms.setAttribute('opacity',celebrate?'1':'0');});
 }
 if(winSound){[bx,by]=r129Ball(winTime,pos);for(const [t,c] of type.labels)if(winTime>=t)label=c;
 if(winReplay)label=(ms>=44000?'إعادة ثانية · ':'إعادة · ')+label;else if(ms>=reveal)label=ms<20300?'هدف الحسم!':ms<23000?'صاحب الهدف يركض بذراعين ممدودتين':ms<28000?'اللاعبون يحتفلون معًا':'المدرجات تحتفل بالفوز!';
 overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);overlay.classList.toggle('r129-crowd',ms>=28000&&ms<32000);overlay.classList.toggle('r129-replay',winReplay);overlay.classList.toggle('r129-finale',ms>=47800);
 attackers.forEach((e,i)=>{const celebrate=ms>=reveal&&!winReplay&&(i===3||ms>=22300);let arms=e.querySelector('.r129-arms');if(celebrate&&!arms){arms=svg('path',{class:'r129-arms',d:'M-8 -7 L-23 -10 M8 -7 L23 -10',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}if(arms)arms.setAttribute('opacity',celebrate?'1':'0');});
 if(winReplay&&ms<47800)result.hidden=true;else if(ms>=47800){result.hidden=false;}
 }
 if(leadSound){[bx,by]=r128Ball(leadTime,pos);for(const [t,c] of type.labels)if(leadTime>=t)label=c;if(leadReplay)label='إعادة · '+label;else if(ms>=reveal)label=ms<8200?'هدف التقدم!':ms<11000?'صاحب الهدف يتجه لزملائه':'احتفال جماعي';
 // Raise arms during the celebration; original shirt icon remains for the replay.
 attackers.forEach((e,i)=>{const celebrate=ms>=reveal&&!leadReplay&&(i===3||ms>=11500);let arms=e.querySelector('.r128-arms');if(celebrate&&!arms){arms=svg('path',{class:'r128-arms',d:'M-8 -7 L-19 -19 M8 -7 L19 -19',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}if(arms)arms.setAttribute('opacity',celebrate?'1':'0');});
 if(leadReplay)result.hidden=true;
 }
 if(tieSound){[bx,by]=r127Ball(ms,pos);for(const [t,c] of type.labels)if(ms>=t)label=c;if(ms>=reveal)label=ms<14300?'هدف كسر التعادل!':ms<20500?'انطلاق نحو الجماهير':'احتفال جماعي عند المدرجات';}
 if(doue43){
 const t=Math.min(ms,reveal);
 // 43: Metz circulate and shoot; PSG block, recover and release Doue into space.
 const A=[
 [[0,65,250],[1800,65,250],[4000,76,250],[12500,85,250]],
 [[0,110,115],[1800,125,125],[3600,155,125],[8000,305,120],[12500,440,115]],
 [[0,139,189],[1100,145,190],[1800,165,207],[2300,178,205],[3600,205,182],[8000,370,175],[12500,495,175]],
 [[0,140,320],[1800,156,315],[3600,195,315],[8000,370,320],[12500,495,330]],
 [[0,115,395],[1800,135,382],[3600,180,390],[8000,315,400],[12500,440,395]],
 [[0,192,100],[1800,205,102],[3600,285,95],[8000,520,95],[12500,690,100]],
 [[0,200,370],[1800,210,370],[3600,300,375],[8000,550,385],[12500,715,375]],
 [[0,180,260],[1300,195,255],[1900,216,253],[2450,240,249],[2850,260,245],[3600,310,235],[8000,500,215],[12500,660,205]],
 [[0,232,158],[1800,250,155],[3600,315,145],[8000,575,135],[12500,735,140]],
 [[0,238,317],[1800,250,315],[3600,320,335],[8000,590,330],[12500,750,310]],
 [[0,330,263],[1800,342,260],[2450,365,259],[2850,390,259],[3800,470,253],[6000,580,246],[8000,685,242],[9500,762,238],[11000,818,232],[12500,872,231]]];
 const D=[
 [[0,295,335],[650,285,330],[1200,280,322],[1800,285,315],[3000,340,310],[8000,580,275],[12500,735,270]],
 [[0,255,228],[650,250,231],[1250,245,236],[1800,250,238],[2850,317,273],[3800,410,279],[6000,527,273],[8000,634,266],[11000,770,262],[12500,818,260]],
 [[0,263,300],[1800,265,298],[2850,310,305],[3800,385,310],[6000,500,306],[8000,606,301],[11000,750,290],[12500,792,286]],
 [[0,235,105],[1800,245,110],[3600,325,110],[8000,480,110],[12500,640,110]],
 [[0,215,390],[1800,230,390],[3600,305,390],[8000,480,390],[12500,640,390]],
 [[0,190,175],[1800,204,170],[3600,285,170],[8000,445,170],[12500,590,170]],
 [[0,155,350],[1800,175,350],[3600,240,355],[8000,405,355],[12500,560,355]],
 [[0,280,195],[1800,302,190],[3600,380,185],[8000,550,170],[12500,690,165]],
 [[0,285,360],[1800,306,360],[3600,385,355],[8000,550,350],[12500,700,350]],
 [[0,175,280],[1800,190,280],[3600,250,280],[8000,420,270],[12500,555,270]]];
 const at=(r,u=t)=>r124At(r,u);
 const foot=(i,u)=>{const [x,y]=at(A[i],u);return [x+10,y+4]};
 const oppFoot=(i,u)=>{const [x,y]=at(D[i],u);return [x-10,y+4]};
 const fly=(a,b,u,v,h=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-h*Math.sin(Math.PI*f)]};
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>reveal&&i>0){const f=smooth((ms-reveal-i*100)/5200);x=lerp(x,850+Math.cos(i*2.4)*30,f);y=lerp(y,80+Math.sin(i*2.4)*24,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i]);if(ms>reveal){const f=smooth((ms-reveal)/8000);x=lerp(x,550+i*22,f);}place(e,x,y);});
 place(keeper,895-54*smooth((t-8000)/3000),250-12*smooth((t-8500)/2500)+23*smooth((t-shot)/(reveal-shot)));
 const block=foot(2,1800);
 if(t<650)[bx,by]=oppFoot(0,t);
 else if(t<1200)[bx,by]=fly(oppFoot(0,650),oppFoot(1,1200),650,1200,4);
 else if(t<1450)[bx,by]=oppFoot(1,t);
 else if(t<1800)[bx,by]=fly(oppFoot(1,1450),block,1450,1800,0);
 else if(t<2450)[bx,by]=fly(block,foot(7,2450),1800,2450,5);
 else if(t<2850)[bx,by]=foot(7,t);
 else if(t<3800)[bx,by]=fly(foot(7,2850),foot(10,3800),2850,3800,7);
 else if(t<shot)[bx,by]=foot(10,t);
 else [bx,by]=fly(foot(10,shot),[916,220],shot,reveal,55);
 if(ms>=reveal)bx=lerp(916,925,smooth((ms-reveal)/200));
 label=ms>=reveal?(ms<16500?'ساقطة رائعة داخل الشباك!':'فرحة صاحب الهدف وزملائه'):t<1200?'الخصم يتبادل الكرة أمام منطقة الجزاء':t<1450?'استلام وتجهيز التسديدة':t<1800?'تسديدة الخصم نحو المرمى!':t<2450?'ترتطم بالدفاع وترتد!':t<2850?'باريس يستعيد الكرة':t<3800?'تمريرة بينية إلى دوي في المساحة':t<8000?'دوي ينفرد والمدافعان يطاردانه':t<shot?'الحارس يخرج لمواجهة المهاجم':'ساقطة فوق الحارس!';
 }
 if(comebackSound&&ms>=reveal){if(ms>=9300){bx=pos[3][0]+10;by=pos[3][1]-8;}else{const f=clamp((ms-reveal)/600);bx=lerp(924,923,f);by=lerp(275,238,f);}label=ms<9300?'هدف يقلص الفارق!':ms<17500?'أخذ الكرة والعودة سريعًا للسنتر':'العودة للمباراة';}else if(!lead12Sound&&!tikiSound&&!tieSound&&!leadSound&&!winSound&&!lead8Sound&&!lead9Sound&&!comfortSound&&!doue43&&correct&&ms>=confirmedAt+250)label='اللاعبون يتجهون للزاوية';if(correct&&!lead12Sound&&!tikiSound&&!leadSound&&!winSound&&!lead8Sound&&!lead9Sound&&!comfortSound&&!doue43&&ms>=Math.max(confirmedAt+runTime*.8,duration-2600))label=comebackSound?'الجمهور يشعل أجواء العودة!':'الجمهور يحتفل!';
 if(return21){const t=r144Time(ms);[bx,by]=r144Ball(t);for(const [u,c] of type.labels)if(t>=u)label=c;if(ms>=reveal&&ms<22000)label=ms<12500?'هدف! الأمل عاد!':'العودة إلى منتصف الملعب';if(ms>=22000){label=(ms<26000?'إعادة · متابعة العرضية · ':'إعادة · اللمسة الأخيرة · ')+label;result.hidden=true;}}
 if(free20){const t=r143Time(ms);[bx,by]=r143Ball(t);for(const [u,c] of type.labels)if(t>=u)label=c;if(ms>=reveal&&ms<20000)label=ms<8500?'هدف من ركلة حرة! الأمل عاد!':ms<13000?'إشارة للزملاء · لا وقت للاحتفال':'العودة إلى منتصف الملعب';if(ms>=20000&&ms<42000){label=(ms<26000?'إعادة من جهة المنفذ · ':ms<30000?'إعادة من جهة المرمى · ':ms<38000?'إعادة جانبية بطيئة · ':'إعادة علوية · ')+label;result.hidden=true;}if(ms>=42000)label='الأمل بالعودة مستمر!';overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);}
 if(return19){const t=r142Time(ms);[bx,by]=r142Ball(t);for(const [u,c] of type.labels)if(t>=u)label=c;if(ms>=reveal&&ms<14000)label=ms<8500?'هدف! الأمل مستمر!':ms<10000?'إشارة للجماهير · العودة ممكنة':'العودة إلى منتصف الملعب';if(ms>=14000){label=(ms<18000?'إعادة تكتيكية · ':ms<24000?'إعادة خلف المرمى · ':'إعادة اللمسة الأخيرة · ')+label;result.hidden=true;}overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);}
 if(return18){const t=r141Time(ms);[bx,by]=r141Ball(t);for(const [u,c] of type.labels)if(t>=u)label=c;if(ms>=reveal&&ms<24000)label=ms<5700?'هدف! الأمل عاد!':ms<14000?'لا وقت للاحتفال! الكرة إلى السنتر': 'الجمهور يؤمن بالعودة · الفارق '+(Number(scores[other])-Number(scores[idx])-600)+' نقطة';if(ms>=24000){label=(ms>=39000?'إعادة مقربة · ':'إعادة تكتيكية · ')+label;result.hidden=true;}overlay.classList.toggle('r129-impact',!reduced&&ms>=reveal&&ms<reveal+850);}
 if(equal17){[bx,by]=r140Ball(ms);for(const [t,c] of type.labels)if(ms>=t)label=c;if(ms>=reveal)label=ms<13000?'هدف التعادل! · انفراد وتسديدة فوق الحارس':'فرحة صاحب الهدف وزملائه';}
 if(equal16){[bx,by]=r139Ball(ms);for(const [t,c] of type.labels)if(ms>=t)label=c;if(ms>=reveal)label=ms<12000?'هدف التعادل! · صاروخية لا تصد':ms<34000?'احتفال جماعي مع البدلاء':'فرحة صاحب الهدف';}
 if(equal15){[bx,by]=r138Ball(ms);for(const [t,c] of type.labels)if(ms>=t)label=c;if(ms>=reveal)label=ms<22000?'هدف التعادل! · انطلاق صاحب الهدف نحو الجماهير':ms<34000?'فرحة الجماهير والزملاء':'احتفال صاحب الهدف';}
 if(equal14){[bx,by]=r137Ball(ms);for(const [t,c] of type.labels)if(ms>=t)label=c;if(ms>=reveal)label=ms<12500?'هدف التعادل! · فرحة صاحب التسديدة':'احتفال جماعي بالعودة للمباراة';}
 if(equal13){[bx,by]=r136Ball(ms);for(const [t,c] of type.labels)if(ms>=t)label=c;if(ms>=reveal)label=ms<14500?'هدف التعادل! · احتفال صاحب الهدف':'زملاؤه يشاركونه الفرحة';attackers.forEach((e,i)=>{if(i!==3)return;let a=e.querySelector('.r136-arms');if(!a){a=svg('path',{class:'r136-arms',d:'M-10 -7 L7 3 M10 -7 L-7 3',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(a);}a.setAttribute('opacity',ms>=11000&&ms<17000?'1':'0');});}
  if(return22){const t=t22;const f=clamp((t-shot)/(reveal-shot));if(p22===1||p22===2||p22===6){bx=lerp(924,480,smooth((ms-12500)/6500));by=lerp(229,250,smooth((ms-12500)/6500));label=p22===1?'لا وقت للاحتفال · العودة سريعاً':p22===2?'الجمهور · ترقب العودة':'الاستعداد لاستئناف المباراة';}else if(t>=shot){bx=lerp(type.a1[3][0]+13,924,f);by=lerp(type.a1[3][1]-6,229,f)-12*Math.sin(Math.PI*f);label=t>=reveal?'صاروخ في الشباك!':'تسديدة من خارج المنطقة';}else{const points=type.passes;let n=0;while(n<points.length-2&&t>=points[n+1][0])n++;const [a,i]=points[n],[b,j]=points[n+1];const q=clamp((t-a)/(b-a));bx=lerp(pos[i][0]+13,pos[j][0]+13,q);by=lerp(pos[i][1]-6,pos[j][1]-6,q);label='بناء الهجمة';}if(p22>=3&&p22<=5)label='إعادة · '+label;result.hidden=!(ms>=10200&&ms<12500);}
if(return18||return19||free20||return21||return22||header23||bike24||ron25||counter26||header27||long28){
 const f=smooth(Math.min(ms,shot)/Math.max(1,shot));
 const deep=counter26, set=free20||header23||bike24||ron25||header27;
 const A=deep?[[105,85,310,85],[115,180,340,175],[105,315,330,325],[110,420,340,420],[270,125,570,110],[280,400,580,400]]:set?[[220,90,300,90],[230,190,320,185],[230,310,320,315],[220,420,300,420],[480,110,650,110],[480,390,650,390]]:[[160,85,340,85],[175,180,350,175],[175,320,350,325],[160,420,340,420],[350,100,590,100],[350,400,590,400]];
 const D=deep?[[310,80,570,80],[330,170,590,170],[330,330,590,330],[310,420,570,420],[240,120,450,120],[240,380,450,380]]:[[460,80,650,80],[470,170,680,170],[470,330,680,330],[460,420,650,420],[380,130,550,130],[380,370,550,370]];
 place(keeper26,65+15*f,250);
 extra29A.forEach((e,i)=>{const [x,y,u,v]=A[i];place(e,lerp(x,u,f),lerp(y,v,f));});
 extra29D.forEach((e,i)=>{const [x,y,u,v]=D[i];place(e,lerp(x,u,f),lerp(y,v,f));});
}
if(equal13||equal14||equal15||equal16||equal17){
 const f=smooth(Math.min(ms,shot)/shot);
 const A=equal17?[[100,85,280,85],[110,170,290,170],[100,325,280,325],[110,425,300,425],[230,135,450,145],[230,395,460,395]]:equal16?[[390,85,410,85],[400,185,420,185],[400,315,420,315],[390,420,410,420],[570,95,590,95],[570,400,590,400]]:equal15?[[100,85,300,85],[115,180,310,175],[115,315,320,325],[100,420,300,420],[280,125,590,120],[280,405,590,410]]:[[240,85,400,85],[250,180,410,175],[250,315,420,325],[240,420,400,420],[430,105,620,105],[430,405,620,405]];
 const D=equal17?[[220,70,440,70],[250,150,490,150],[240,310,480,310],[220,425,440,425],[340,115,610,110],[340,390,610,390]]:equal16?[[690,80,700,80],[700,175,710,175],[700,330,710,330],[690,420,700,420],[590,140,610,140],[590,365,610,365]]:equal15?[[390,75,660,75],[400,155,680,155],[400,335,680,335],[390,425,660,425],[280,185,500,185],[280,300,500,300]]:[[590,75,735,75],[570,170,700,165],[570,330,700,335],[590,425,735,425],[450,140,580,140],[450,365,580,365]];
 place(keeper26,65+20*f,250);
 extra29A.forEach((e,i)=>{const [x,y,u,v]=A[i];place(e,lerp(x,u,f),lerp(y,v,f));});
 extra29D.forEach((e,i)=>{const [x,y,u,v]=D[i];place(e,lerp(x,u,f),lerp(y,v,f));});
}
if(lead8Sound||lead9Sound||comfortSound||tikiSound||lead12Sound){
 const t=lead9Sound?r132Moment(ms):tikiSound?tikiTime:lead12Sound?r135Moment(ms):ms;
 const f=smooth(Math.min(t,shot)/shot);
 const A=comfortSound?[[260,100,340,95],[280,210,420,190],[280,320,420,310],[260,420,340,425],[560,100,690,110],[560,400,700,395]]:lead12Sound?[[120,90,290,85],[135,180,310,175],[135,320,310,325],[120,420,290,420],[270,110,510,100],[280,390,530,400]]:[[160,85,340,90],[170,185,350,175],[170,315,350,325],[160,420,340,420],[350,100,590,100],[350,400,590,400]];
 const D=comfortSound?[[580,80,690,80],[650,145,750,145],[650,355,750,355],[580,420,690,420],[480,185,600,185],[480,315,600,315]]:lead12Sound?[[350,80,550,80],[370,170,570,170],[370,330,570,330],[350,420,550,420],[260,130,450,130],[260,370,450,370]]:[[440,80,650,85],[450,165,630,165],[450,335,630,335],[440,420,650,415],[320,145,510,145],[320,355,510,355]];
 place(keeper26,65+20*f,250);
 extra29A.forEach((e,i)=>{const [x,y,u,v]=A[i];place(e,lerp(x,u,f),lerp(y,v,f));});
 extra29D.forEach((e,i)=>{const [x,y,u,v]=D[i];place(e,lerp(x,u,f),lerp(y,v,f));});
 if(lead12Sound&&attackers[2])attackers[2].style.visibility='visible';
}
if(tieSound||leadSound||winSound){
 const t=winSound?winTime:leadSound?leadTime:ms,f=smooth(Math.min(t,shot)/shot);
 const A=[[145,90,310,85],[150,190,330,180],[150,310,335,320],[145,420,315,420],[350,125,570,105],[350,375,580,395]];
 const D=[[470,90,680,85],[465,180,655,155],[465,320,655,345],[470,410,680,415],[340,170,510,190],[340,330,520,310]];
 place(keeper26,65+20*f,250);
 extra29A.forEach((e,i)=>{const [x,y,u,v]=A[i];place(e,lerp(x,u,f),lerp(y,v,f));});
 extra29D.forEach((e,i)=>{const [x,y,u,v]=D[i];place(e,lerp(x,u,f),lerp(y,v,f));});
}
if(gapSound||comebackSound){
 const f=smooth(Math.min(ms,shot)/shot),c=smooth((ms-reveal)/5000);
 const A=gapSound?[[115,95,320,85],[135,185,280,175],[130,310,295,315],[115,420,340,420],[245,105,530,100],[255,390,545,400]]:[[180,95,350,85],[175,190,310,180],[170,310,320,310],[180,420,360,420],[350,90,580,95],[350,410,590,410]];
 const D=gapSound?[[440,85,570,85],[460,170,600,165],[450,320,590,325],[430,420,610,420],[315,115,470,115],[320,390,490,390]]:[[510,85,745,85],[520,170,720,165],[520,330,730,335],[510,420,750,420],[380,105,550,110],[390,395,560,390]];
 place(keeper26,65+25*f,250);
 extra29A.forEach((e,i)=>{const [x,y,u,v]=A[i];place(e,lerp(lerp(x,u,f),u+70,c),lerp(y,v,f));});
 extra29D.forEach((e,i)=>{const [x,y,u,v]=D[i];place(e,lerp(x,u,f)-15*c,lerp(y,v,f));});
}
if(sound===R120_COUNTER){
 const f=smooth(Math.min(ms,shot)/shot),c=smooth((ms-reveal)/5000);
 const A=[[110,100,350,90],[125,200,295,180],[130,310,310,310],[115,410,365,410],[205,185,480,190],[220,410,510,410]];
 const D=[[430,75,690,75],[460,175,650,180],[455,310,660,310],[410,425,700,425],[300,90,500,110],[310,410,510,390]];
 place(keeper26,65+35*f,250);
 extra29A.forEach((e,i)=>{const [x,y,u,v]=A[i];place(e,lerp(lerp(x,u,f),u+90,c),lerp(y,v,f));});
 extra29D.forEach((e,i)=>{const [x,y,u,v]=D[i];place(e,lerp(x,u,f),lerp(y,v,f));});
}
if(mainoo01){
 const S=10500,G=11400,t=Math.min(ms,G),times=[0,2000,4000,6000,8000,9500,10500,11400];
 const A=[[[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250]],[[295,95],[310,95],[325,100],[335,105],[345,110],[355,110],[365,110],[370,110]],[[285,220],[295,220],[310,225],[325,225],[335,230],[345,230],[355,230],[365,230]],[[295,355],[310,355],[325,350],[335,350],[345,345],[355,345],[365,345],[375,345]],[[485,420],[495,420],[505,415],[520,410],[535,405],[550,400],[565,395],[575,390]],[[505,105],[520,110],[535,115],[550,120],[565,125],[580,130],[590,135],[595,140]],[[560,320],[575,320],[590,315],[605,310],[620,305],[635,300],[650,300],[660,300]],[[685,185],[695,190],[705,195],[720,200],[735,205],[750,210],[760,215],[770,215]],[[735,265],[740,270],[750,275],[755,280],[765,280],[775,275],[785,270],[790,265]],[[605,390],[620,380],[640,370],[650,350],[660,345],[675,340],[690,335],[700,330]],[[610,345],[625,340],[650,345],[675,335],[695,310],[715,285],[730,270],[740,265]]];
 const D=[[[670,325],[660,330],[675,345],[695,345],[700,320],[715,310],[730,300],[740,300]],[[710,355],[700,350],[690,355],[700,350],[715,345],[725,330],[740,320],[750,320]],[[720,300],[710,310],[700,320],[710,325],[725,310],[735,300],[740,290],[750,290]],[[765,320],[760,320],[755,320],[750,315],[750,305],[760,305],[770,310],[780,310]],[[785,185],[785,190],[790,195],[795,200],[800,205],[805,210],[810,215],[810,215]],[[795,245],[795,250],[800,255],[800,260],[805,265],[810,280],[815,295],[815,295]],[[770,120],[775,125],[780,130],[785,135],[790,140],[795,145],[800,150],[805,150]],[[660,180],[670,185],[680,190],[690,195],[700,200],[710,205],[720,210],[730,210]],[[610,250],[620,255],[630,260],[640,265],[650,270],[665,275],[680,280],[690,280]],[[580,400],[590,395],[600,390],[610,385],[620,380],[635,375],[650,370],[660,365]]];
 const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>G&&i>3){const f=smooth((ms-G-(i===10?0:350+i*100))/4800);x=lerp(x,890+Math.cos(i*2.4)*22,f);y=lerp(y,425+Math.sin(i*2.4)*25,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{const [x,y]=at(D[i]);place(e,x,y);});
 place(keeper,895-12*smooth(t/S)+16*smooth((t-S)/(G-S)),250-32*smooth((t-S)/(G-S)));
 if(t<S){[bx,by]=r124At([[0,560,320],[800,566,320],[2000,620,380],[2700,627,376],[4000,590,315],[4600,594,314],[6000,675,335],[6500,680,329],[7400,689,318],[8000,695,310],[9000,708,293],[9500,715,285],[10500,738,270]],t);}else{const f=clamp((t-S)/(G-S)),u=1-f;bx=u*u*u*738+3*u*u*f*800+3*u*f*f*880+f*f*f*925;by=u*u*u*270+3*u*u*f*248+3*u*f*f*188+f*f*f*218;}
 label=ms>=G?'احتفال ماينو':t<2000?'التمريرة الأولى':t<4000?'التمريرة الثانية':t<6000?'التمريرة الثالثة':t<9500?'ماينو يخترق الدفاع':t<S?'فتح زاوية التسديد':'تسديدة مقوسة إلى الزاوية البعيدة';result.hidden=!(ms>=G&&ms<G+2400);
 }
if(iniesta42){
 const G=8650,S=8250,replay=ms>=28000&&ms<39000,t=replay?Math.min(G,(ms-28000)*G/11000):Math.min(ms,G),times=[0, 700, 1800, 2700, 3900, 5200, 6500, 7400, 8250, 8650],A=[[[85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250]], [[430, 110], [440, 110], [460, 115], [470, 115], [480, 120], [490, 120], [500, 120], [505, 120], [510, 120], [510, 120]], [[470, 350], [480, 350], [490, 350], [500, 350], [510, 350], [520, 350], [530, 350], [535, 350], [540, 350], [540, 350]], [[760, 55], [765, 55], [780, 65], [790, 80], [795, 95], [800, 100], [805, 110], [810, 115], [810, 115], [810, 115]], [[680, 420], [690, 420], [710, 410], [725, 405], [740, 400], [750, 395], [760, 390], [765, 390], [770, 390], [770, 390]], [[610, 220], [620, 220], [635, 225], [650, 230], [660, 235], [670, 240], [680, 240], [690, 240], [700, 240], [700, 240]], [[820, 200], [830, 205], [845, 220], [850, 230], [840, 235], [835, 240], [840, 245], [845, 245], [850, 245], [850, 245]], [[815, 300], [825, 300], [840, 295], [845, 290], [835, 285], [830, 280], [835, 280], [840, 280], [845, 280], [845, 280]], [[750, 65], [765, 65], [780, 75], [790, 85], [800, 95], [810, 105], [815, 110], [820, 115], [825, 120], [825, 120]], [[760, 350], [770, 350], [780, 350], [790, 345], [805, 340], [815, 335], [810, 325], [805, 320], [800, 315], [800, 315]], [[690, 280], [695, 280], [700, 280], [705, 280], [710, 275], [720, 270], [735, 265], [750, 260], [765, 255], [765, 255]]],D=[[[780, 90], [785, 90], [790, 100], [800, 115], [810, 130], [815, 140], [820, 145], [825, 150], [830, 155], [830, 155]], [[830, 190], [835, 195], [840, 215], [835, 225], [825, 225], [820, 225], [815, 225], [810, 225], [810, 225], [810, 225]], [[850, 275], [850, 275], [850, 270], [845, 270], [845, 270], [850, 270], [855, 270], [855, 270], [855, 270], [855, 270]], [[810, 330], [815, 330], [820, 325], [825, 320], [820, 325], [815, 330], [805, 325], [795, 315], [790, 310], [790, 310]], [[740, 240], [745, 240], [750, 240], [755, 245], [760, 245], [765, 245], [770, 245], [775, 245], [780, 245], [780, 245]], [[720, 150], [725, 150], [730, 150], [735, 155], [740, 160], [745, 165], [750, 170], [755, 175], [760, 180], [760, 180]], [[690, 380], [700, 380], [710, 380], [720, 380], [730, 380], [740, 380], [750, 375], [755, 370], [760, 365], [760, 365]], [[650, 100], [655, 100], [660, 105], [665, 110], [670, 115], [675, 120], [680, 125], [685, 130], [690, 135], [690, 135]], [[630, 300], [635, 300], [640, 300], [645, 300], [650, 300], [655, 300], [660, 300], [665, 300], [670, 300], [670, 300]], [[860, 320], [860, 320], [860, 315], [860, 310], [855, 310], [850, 310], [845, 310], [840, 310], [835, 310], [835, 310]]];
 const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>G&&!replay){const f=smooth((ms-G-(i===0?1800:i===10?0:650))/(i===0?11000:4300));x=lerp(x,885+Math.cos(i*2.4)*25,f);y=lerp(y,445+Math.sin(i*2.4)*20,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i]);place(e,x,y);if(ms>G+1000&&!replay&&[1,3,4,9].includes(i)){e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(80)`);e._r117pos=null;}});
 place(keeper,895,250-35*smooth((t-S)/(G-S)));
 const path=[[0,750,65],[700,765,65],[1800,845,220],[2700,835,225],[3900,805,340],[5200,815,335],[6500,810,325],[7400,750,260],[S,765,255]];
 if(t<S){[bx,by]=r124At(path,t);for(const [l,r,h] of [[700,1800,38],[2700,3900,20]])if(t>=l&&t<=r)by-=h*Math.sin(Math.PI*(t-l)/(r-l));}else{const f=clamp((t-S)/(G-S));bx=lerp(765,925,f);by=lerp(255,205,f);}
 label=replay?'إعادة هدف إنييستا':ms>=G?'إنييستا! هدف الحسم':t<1800?'عرضية برشلونة':t<3900?'تشيلسي يبعد الكرة':t<6500?'ميسي يستعيد الكرة تحت الضغط':t<S?'تهيئة لإنييستا خارج المنطقة':'تسديدة مباشرة إلى الزاوية العليا';result.hidden=!(ms>=G&&ms<G+2400);
 }
if(aguero41){
 const G=20200,S=19800,t=Math.min(ms,G),times=[0, 1000, 3000, 4000, 6000, 9000, 12000, 14000, 16000, 17000, 18000, 19000, 19800, 20200],A=[[[85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250], [85, 250]], [[220, 340], [220, 340], [255, 340], [270, 340], [280, 330], [310, 320], [360, 320], [400, 330], [430, 330], [450, 330], [470, 330], [490, 330], [510, 330], [520, 330]], [[245, 190], [245, 190], [260, 190], [270, 190], [300, 190], [340, 180], [400, 180], [450, 180], [490, 180], [510, 180], [530, 180], [550, 180], [570, 180], [580, 180]], [[390, 85], [390, 85], [400, 85], [410, 85], [440, 85], [520, 85], [620, 85], [710, 90], [780, 95], [805, 95], [825, 95], [840, 95], [850, 95], [855, 95]], [[350, 420], [350, 420], [340, 420], [350, 420], [380, 420], [450, 420], [550, 420], [650, 420], [710, 420], [740, 420], [760, 420], [780, 420], [790, 420], [795, 420]], [[320, 255], [320, 255], [325, 255], [330, 255], [350, 250], [410, 250], [500, 240], [570, 235], [620, 230], [650, 230], [670, 230], [690, 230], [700, 230], [705, 230]], [[490, 145], [490, 145], [480, 145], [490, 145], [520, 145], [580, 145], [670, 145], [750, 150], [800, 155], [820, 160], [830, 165], [840, 170], [850, 170], [855, 170]], [[470, 330], [470, 330], [460, 330], [470, 330], [490, 330], [550, 330], [650, 330], [720, 335], [750, 345], [770, 345], [780, 350], [790, 350], [800, 350], [805, 350]], [[300, 350], [300, 350], [320, 355], [345, 315], [400, 300], [510, 275], [600, 260], [650, 245], [670, 245], [680, 245], [690, 245], [700, 245], [710, 245], [715, 245]], [[570, 225], [570, 225], [570, 225], [575, 225], [590, 225], [620, 225], [680, 230], [745, 240], [770, 245], [785, 250], [780, 255], [780, 255], [780, 255], [780, 255]], [[550, 280], [550, 280], [550, 280], [555, 280], [570, 280], [610, 280], [680, 280], [730, 280], [755, 280], [770, 280], [790, 290], [825, 300], [855, 300], [865, 300]]],D=[[[310, 350], [310, 350], [320, 350], [330, 365], [370, 370], [440, 375], [530, 380], [620, 380], [700, 375], [740, 365], [770, 350], [800, 340], [815, 335], [820, 335]], [[380, 480], [380, 480], [380, 475], [390, 450], [420, 440], [480, 435], [560, 430], [650, 425], [720, 415], [750, 405], [780, 395], [800, 385], [810, 380], [815, 380]], [[380, 180], [387, 180], [400, 180], [420, 180], [460, 180], [540, 180], [620, 180], [700, 180], [760, 180], [773, 180], [790, 180], [808, 180], [820, 180], [825, 180]], [[440, 245], [447, 245], [460, 245], [480, 245], [520, 245], [590, 245], [670, 245], [735, 245], [775, 240], [785, 240], [800, 240], [818, 240], [830, 240], [835, 240]], [[480, 300], [487, 300], [500, 300], [520, 300], [560, 300], [630, 300], [700, 300], [760, 295], [790, 280], [797, 277], [800, 285], [815, 290], [835, 320], [840, 325]], [[510, 130], [517, 130], [530, 130], [550, 130], [590, 130], [660, 130], [730, 130], [780, 130], [820, 130], [827, 130], [835, 130], [842, 130], [845, 130], [850, 130]], [[540, 350], [547, 350], [560, 350], [580, 350], [620, 350], [690, 350], [750, 350], [790, 350], [825, 350], [832, 350], [840, 350], [847, 350], [850, 350], [855, 350]], [[400, 410], [410, 410], [430, 410], [453, 410], [500, 410], [570, 410], [650, 410], [710, 410], [760, 410], [773, 407], [785, 402], [794, 398], [800, 395], [805, 395]], [[370, 90], [380, 90], [400, 90], [423, 90], [470, 90], [550, 90], [630, 90], [700, 100], [750, 110], [763, 113], [780, 118], [794, 122], [800, 125], [805, 125]], [[520, 260], [527, 260], [540, 260], [560, 260], [600, 260], [670, 260], [740, 260], [790, 260], [805, 255], [808, 255], [815, 258], [824, 262], [830, 265], [835, 265]]];
 const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>G){const f=smooth((ms-G-(i===0?1000:0))/ (i===0?9500:4800));x=lerp(x,850+Math.cos(i*2.4)*35,f);y=lerp(y,65+Math.sin(i*2.4)*25,f);}place(e,x,y);if(i===9&&ms>=17400&&ms<19500){e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(80)`);e._r117pos=null;}});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i]);place(e,x,y);if(i===1&&t<1000){e.setAttribute("transform",`translate(${mirror(x)} ${y}) rotate(${Math.sin(t/1000*Math.PI)*-18})`);e._r117pos=null;}if(ms>G+900+i*180&&[2,4,7,8].includes(i)){e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(85)`);e._r117pos=null;}});
 place(keeper,895-15*smooth((t-17500)/2300),250+35*smooth((t-S)/(G-S)));
 const path=[[0,380,480],[1000,380,480],[3000,320,350],[4000,345,315],[6000,400,300],[9000,510,275],[12000,600,260],[14000,730,280],[16000,755,280],[17000,785,250],[18000,790,290],[19000,825,300],[S,855,300]];
 if(t<S){[bx,by]=r124At(path,t);for(const [l,r,h] of [[1000,3000,42],[3000,4000,22]])if(t>=l&&t<=r)by-=h*Math.sin(Math.PI*(t-l)/(r-l));}else{const f=clamp((t-S)/(G-S));bx=lerp(855,925,f);by=lerp(300,275,f);}
 label=ms>=G?'أغويرو! حسم الدوري في اللحظة الأخيرة':t<3000?'رمية تماس كوينز بارك':t<4000?'تخليص بالرأس':t<12000?'سيتي يستعيد الكرة ويتقدم من ملعبه':t<14000?'تمريرة إلى خارج منطقة الجزاء':t<17000?'أغويرو يناول بالوتيلي عند خط المنطقة':t<18000?'بالوتيلي يعيد الكرة وهو يسقط':t<S?'أغويرو يخترق المنطقة':'تسديدة الحسم';result.hidden=!(ms>=G&&ms<G+2400);
 }
if(roberto40){
 const G=20400,S=19800,t=Math.min(ms,G),times=[0, 8300, 10300, 11900, 13500, 15500, 18300, 18800, 19800, 20400],A=[[[100, 250], [770, 265], [800, 265], [805, 265], [765, 270], [755, 270], [770, 270], [790, 270], [800, 270], [805, 270]], [[680, 105], [685, 105], [710, 105], [720, 110], [705, 110], [695, 110], [710, 110], [725, 115], [735, 120], [740, 120]], [[650, 255], [655, 255], [670, 255], [680, 255], [665, 255], [660, 255], [675, 255], [685, 255], [695, 255], [700, 255]], [[755, 145], [765, 145], [820, 150], [835, 155], [790, 155], [775, 150], [790, 150], [805, 150], [815, 150], [820, 150]], [[770, 190], [780, 190], [835, 195], [845, 200], [795, 195], [785, 195], [805, 195], [825, 195], [835, 195], [840, 195]], [[765, 230], [775, 230], [825, 235], [835, 235], [790, 230], [780, 230], [800, 230], [820, 230], [835, 230], [840, 230]], [[760, 300], [770, 300], [825, 300], [835, 300], [795, 300], [785, 300], [800, 300], [820, 300], [835, 300], [840, 300]], [[700, 340], [700, 340], [740, 340], [755, 340], [740, 340], [735, 340], [750, 340], [765, 340], [775, 340], [780, 340]], [[540, 210], [540, 210], [555, 210], [565, 210], [575, 205], [590, 235], [620, 240], [640, 230], [650, 230], [655, 230]], [[755, 345], [765, 345], [795, 345], [800, 345], [760, 345], [750, 345], [765, 345], [785, 345], [800, 345], [805, 345]], [[755, 300], [765, 300], [790, 300], [800, 300], [755, 300], [750, 300], [765, 300], [805, 285], [865, 265], [875, 260]]],D=[[[790, 145], [790, 145], [830, 145], [835, 145], [795, 145], [785, 145], [800, 145], [815, 145], [822, 145], [825, 145]], [[795, 185], [795, 185], [835, 185], [840, 185], [800, 185], [790, 185], [805, 185], [820, 185], [827, 185], [830, 185]], [[795, 225], [795, 225], [835, 225], [840, 225], [800, 225], [790, 225], [805, 225], [820, 225], [827, 225], [830, 225]], [[795, 265], [795, 265], [835, 265], [840, 265], [800, 265], [790, 265], [805, 265], [820, 265], [827, 265], [830, 265]], [[795, 305], [795, 305], [835, 305], [840, 305], [800, 305], [790, 305], [805, 305], [820, 305], [827, 305], [830, 305]], [[790, 345], [790, 345], [830, 345], [835, 345], [795, 345], [785, 345], [800, 345], [815, 345], [822, 345], [825, 345]], [[725, 170], [725, 170], [765, 170], [770, 170], [730, 170], [720, 170], [735, 170], [750, 170], [757, 170], [760, 170]], [[725, 310], [725, 310], [765, 310], [770, 310], [730, 310], [720, 310], [735, 310], [750, 310], [757, 310], [760, 310]], [[745, 205], [745, 205], [750, 205], [690, 205], [610, 205], [605, 210], [600, 210], [600, 210], [600, 210], [600, 210]], [[755, 365], [765, 365], [780, 365], [785, 365], [750, 365], [745, 365], [760, 365], [775, 365], [790, 365], [795, 365]]];
 const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(i===0&&t<10300){[x,y]=r124At([[0,100,250],[1800,250,250],[3800,450,255],[5800,635,260],[8300,770,265],[10300,800,265]],t);}if(ms>G&&i>=0){const f=smooth((ms-G-(10-i)*220)/4800);x=lerp(x,850+Math.cos(i*2.4)*35,f);y=lerp(y,65+Math.sin(i*2.4)*25,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i]);place(e,x,y);if(i===8&&ms>=15300&&ms<G){e.setAttribute("transform",`translate(${mirror(x)} ${y}) rotate(${85*smooth((ms-15300)/350)})`);e._r117pos=null;}if(ms>G+900+i*180&&[2,4,7,8].includes(i)){e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(85)`);e._r117pos=null;}});
 place(keeper,895-18*smooth((t-18300)/2300),250+10*smooth((t-S)/(G-S)));
 const path=[[0,540,210],[9100,540,210],[10300,835,225],[11900,565,210],[13500,575,205],[14500,586,220],[15500,590,235],[18300,620,240],[19200,643,230],[S,865,265]];
 if(t<S){[bx,by]=r124At(path,t);for(const [l,r,h] of [[9100,10300,45],[10300,11900,32],[19200,S,38]])if(t>l&&t<r)by-=h*Math.sin(Math.PI*(t-l)/(r-l));}else{const f=clamp((t-S)/(G-S));bx=lerp(865,925,f);by=lerp(265,235,f);}
 label=ms>=G?'روبيرتو! ريمونتادا تاريخية':t<9100?'تير شتيغن يتقدم · كرة ثابتة':t<10300?'عرضية نيمار':t<11900?'رأسية الدفاع تعود مباشرة':t<14500?'نيمار يستلم الكرة':t<19200?'نيمار يراوغ ويسقط المدافع':t<S?'رفع الكرة خلف الدفاع':'لمسة روبيرتو الحاسمة';result.hidden=!(ms>=G&&ms<G+2400);
 }
if(chadli39){
 const G=22000,S=21500,t=Math.min(ms,G),times=[0, 7000, 10000, 11500, 13000, 15000, 17500, 19000, 20500, 21500, 22000],A=[[[65, 250], [65, 250], [95, 245], [125, 245], [105, 245], [85, 245], [75, 245], [70, 245], [65, 245], [65, 245], [65, 245]], [[100, 145], [100, 145], [110, 155], [155, 145], [200, 140], [260, 140], [340, 140], [400, 140], [450, 140], [480, 140], [490, 140]], [[110, 195], [110, 195], [120, 200], [155, 190], [205, 190], [270, 190], [350, 190], [410, 190], [460, 190], [490, 190], [500, 190]], [[110, 300], [110, 300], [120, 300], [150, 310], [210, 310], [270, 310], [350, 310], [410, 310], [460, 310], [490, 310], [500, 310]], [[115, 355], [115, 355], [130, 350], [170, 355], [220, 355], [280, 355], [360, 355], [420, 355], [470, 355], [500, 355], [510, 355]], [[155, 175], [155, 175], [165, 175], [200, 160], [270, 155], [360, 150], [490, 150], [580, 155], [650, 160], [690, 165], [700, 165]], [[150, 320], [150, 320], [165, 320], [220, 325], [290, 330], [390, 335], [520, 340], [600, 345], [670, 350], [710, 350], [720, 350]], [[180, 250], [180, 250], [190, 250], [225, 250], [310, 245], [445, 245], [610, 245], [675, 245], [700, 240], [710, 240], [720, 240]], [[185, 100], [185, 100], [200, 100], [260, 85], [340, 75], [470, 75], [640, 80], [755, 90], [815, 110], [825, 115], [830, 115]], [[190, 280], [190, 280], [210, 280], [270, 280], [350, 280], [480, 280], [650, 280], [760, 265], [830, 250], [845, 240], [850, 235]], [[170, 365], [170, 365], [190, 365], [240, 375], [320, 385], [450, 385], [600, 375], [710, 350], [800, 320], [850, 295], [860, 290]]],D=[[[105, 115], [105, 115], [115, 115], [135, 115], [185, 115], [275, 115], [425, 115], [495, 115], [565, 115], [595, 115], [605, 115]], [[115, 180], [115, 180], [125, 180], [145, 180], [195, 180], [285, 180], [435, 180], [505, 180], [575, 180], [605, 180], [615, 180]], [[130, 225], [130, 225], [140, 225], [160, 225], [210, 225], [300, 225], [450, 225], [520, 225], [590, 225], [620, 225], [630, 225]], [[125, 275], [125, 275], [135, 275], [155, 275], [205, 275], [295, 275], [445, 275], [515, 275], [585, 275], [615, 275], [625, 275]], [[135, 335], [135, 335], [145, 335], [165, 335], [215, 335], [305, 335], [455, 335], [525, 335], [595, 335], [625, 335], [635, 335]], [[35, 35], [35, 35], [40, 45], [75, 65], [130, 80], [210, 90], [340, 100], [420, 110], [480, 120], [510, 125], [520, 125]], [[230, 200], [230, 200], [240, 200], [260, 200], [310, 200], [400, 200], [550, 200], [620, 200], [690, 200], [720, 200], [730, 200]], [[280, 300], [280, 300], [290, 300], [310, 300], [360, 300], [450, 300], [600, 300], [670, 300], [740, 300], [770, 300], [780, 300]], [[450, 180], [450, 180], [460, 180], [480, 180], [530, 180], [620, 180], [770, 180], [800, 180], [835, 180], [860, 180], [865, 180]], [[480, 350], [480, 350], [490, 350], [510, 350], [560, 350], [650, 350], [770, 350], [800, 350], [835, 350], [860, 350], [865, 350]]];
 const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>G&&i>0){const f=smooth((ms-G-(10-i)*220)/4800);x=lerp(x,850+Math.cos(i*2.4)*35,f);y=lerp(y,65+Math.sin(i*2.4)*25,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i]);place(e,x,y);if(ms>G+900+i*180&&[2,4,7,8].includes(i)){e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(85)`);e._r117pos=null;}});
 place(keeper,895-12*smooth((t-19000)/2000),250-35*smooth((t-20500)/1500));
 const path=[[0,35,35],[7000,35,35],[10000,95,245],[11500,125,245],[13000,310,245],[15000,445,245],[17500,610,245],[19000,755,90],[20500,830,250],[S,850,295]];
 if(t<S){[bx,by]=r124At(path,t);if(t>7000&&t<10000)by-=35*Math.sin(Math.PI*(t-7000)/3000);}else{const f=clamp((t-S)/(G-S));bx=lerp(850,925,f);by=lerp(295,280,f);}
 label=ms>=G?'الشاذلي! هدف الحسم التاريخي':t<7000?'ركنية اليابان':t<10000?'الكرة العرضية':t<11500?'كورتوا يمسك الكرة':t<13000?'توزيع سريع باليد':t<17500?'دي بروين يقود المرتدة':t<19000?'تمريرة إلى مونييه':t<20500?'عرضية أرضية':t<S?'لوكاكو يترك الكرة للشاذلي':'تسديدة مباشرة!';result.hidden=!(ms>=G&&ms<G+2400);
 }
 if(moura38){
 const G=25800,S=25300,t=Math.min(ms,G),times=[0, 2500, 5000, 8000, 10500, 13000, 15500, 18000, 20000, 22000, 23500, 24500, 25300, 25800];
 const A=[[[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250]],[[290,90],[280,100],[250,110],[270,105],[300,110],[320,115],[350,130],[390,140],[380,135],[420,135],[460,135],[500,135],[520,135],[530,135]],[[310,190],[290,190],[310,190],[330,170],[470,175],[510,170],[530,165],[560,165],[590,165],[630,165],[660,165],[690,165],[710,165],[720,165]],[[280,300],[270,290],[300,260],[330,255],[530,250],[550,250],[580,250],[610,250],[650,250],[680,250],[710,250],[735,250],[750,250],[760,250]],[[320,400],[310,390],[320,380],[350,380],[480,390],[520,390],[550,390],[580,390],[610,390],[650,390],[680,390],[710,390],[730,390],[740,390]],[[410,105],[370,110],[340,130],[420,125],[550,120],[570,120],[610,120],[640,120],[680,120],[720,120],[740,120],[760,120],[780,120],[790,120]],[[430,320],[365,320],[350,300],[410,310],[530,320],[570,320],[600,320],[630,320],[660,320],[700,320],[720,320],[740,320],[760,320],[770,320]],[[450,230],[400,230],[390,215],[450,220],[510,220],[475,220],[490,230],[530,230],[600,230],[650,230],[690,230],[720,230],[745,230],[755,230]],[[570,135],[510,135],[480,120],[540,130],[650,135],[660,135],[680,135],[710,135],[750,150],[710,190],[720,215],[725,220],[735,220],[740,220]],[[590,350],[530,350],[490,365],[560,370],[650,370],[660,370],[680,370],[710,370],[740,350],[705,320],[725,295],[745,260],[750,250],[755,250]],[[620,260],[570,260],[510,260],[580,265],[670,265],[680,265],[700,265],[730,265],[760,265],[710,285],[730,280],[750,285],[778,285],[785,285]]],D=[[[350,85],[320,85],[290,85],[340,85],[420,85],[440,85],[470,85],[510,85],[550,85],[590,85],[630,85],[650,85],[670,85],[680,85]],[[390,170],[340,170],[320,165],[390,165],[470,165],[490,165],[520,165],[560,165],[600,165],[640,165],[680,165],[700,165],[720,165],[730,165]],[[370,275],[330,275],[315,245],[380,245],[490,245],[510,245],[540,245],[580,245],[620,245],[660,245],[700,245],[720,245],[740,245],[750,245]],[[390,390],[350,390],[340,390],[410,390],[480,390],[500,390],[530,390],[570,390],[610,390],[650,390],[690,390],[710,390],[730,390],[740,390]],[[490,115],[450,115],[400,115],[460,115],[540,115],[560,115],[590,115],[630,115],[670,115],[710,115],[750,115],[770,115],[790,115],[800,115]],[[480,220],[420,220],[370,220],[450,220],[550,220],[540,220],[570,220],[610,220],[650,220],[690,220],[730,220],[750,220],[770,220],[780,220]],[[500,330],[440,330],[390,330],[470,330],[550,330],[570,330],[600,330],[640,330],[680,330],[720,330],[760,330],[780,330],[800,330],[810,330]],[[660,130],[620,130],[580,130],[580,130],[630,130],[650,130],[680,130],[720,130],[760,130],[800,150],[820,165],[830,165],[840,165],[845,165]],[[680,250],[640,250],[600,250],[610,250],[650,250],[670,250],[700,250],[740,250],[780,250],[810,245],[835,245],[845,245],[850,245],[855,245]],[[670,360],[630,360],[590,360],[600,360],[640,360],[660,360],[690,360],[730,360],[770,360],[800,360],[825,360],[835,360],[845,360],[850,360]]];
 const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>G&&i>0){const f=smooth((ms-G-(10-i)*260)/5000);x=lerp(x,850+Math.cos(i*2.4)*35,f);y=lerp(y,62+Math.sin(i*2.4)*25,f);}place(e,x,y);if(i===10&&ms>G+2500&&ms<G+5200){e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(${idx===0?-25:25})`);e._r117pos=null;}});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i]);if(ms>G){x-=12*smooth((ms-G)/2000);y+=Math.sin(i)*9*smooth((ms-G)/2000);}place(e,x,y);if(ms>G+1000+i*220&&[2,5,6,8].includes(i)){e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(85)`);e._r117pos=null;}});
 place(keeper,895-15*smooth((t-22000)/3000),250+32*smooth((t-S)/(G-S)));
 const passes=[[0,895,250],[2500,650,250],[5000,315,245],[6200,350,280],[8000,380,245],[10500,650,250],[13000,475,220],[15500,350,130],[18000,390,140],[22000,710,190],[23500,720,215],[24500,745,260],[25300,778,285]];
 if(t<S){[bx,by]=r124At(passes,t);const flights=[[0,5000,42],[8000,10500,32],[10500,13000,28],[18000,22000,42]];for(const [l,r,h] of flights){if(t>=l&&t<=r){by-=h*Math.sin(Math.PI*(t-l)/(r-l));break;}}}else{const f=clamp((t-S)/(G-S));bx=lerp(778,925,f);by=lerp(285,210,f);}
 label=ms>=G?(ms>=30000&&ms<33500?'المدرجات تنفجر فرحاً!':'لوكاس مورا! حسم تاريخي'):t<5000?'حارس أياكس يرسل كرة طولية':t<8000?'صراع في ملعب توتنهام':t<10500?'تشتيت توتنهام إلى ملعب أياكس':t<13000?'رأسية أياكس تعيد الكرة':t<15500?'ديلي آلي يعيد الكرة للمدافع':t<18000?'المدافع يتقدم بالكرة قبل الرفع':t<22000?'كرة طولية إلى ملعب أياكس':t<23500?'تهيئة الكرة للزميل':t<S?'تمريرة إلى لوكاس مورا':'تسديدة أرضية!';result.hidden=!(ms>=G&&ms<G+2400);
 }
 if(mbappe37){
 const G=20200,S=19500,t=Math.min(ms,G),times=[0,4000,8000,10500,13000,16000,18000,S,G];
 const A=[[[65, 250], [65, 250], [65, 250], [65, 250], [65, 250], [65, 250], [65, 250], [65, 250], [65, 250]], [[145, 100], [140, 110], [130, 120], [180, 125], [245, 130], [340, 140], [440, 145], [520, 150], [530, 150]], [[150, 190], [135, 190], [120, 190], [175, 190], [260, 200], [350, 205], [470, 210], [570, 210], [580, 210]], [[150, 310], [135, 300], [125, 290], [180, 290], [260, 300], [360, 310], [480, 315], [590, 320], [600, 320]], [[145, 390], [145, 380], [140, 365], [195, 360], [280, 350], [380, 350], [500, 350], [610, 350], [620, 350]], [[240, 130], [205, 145], [175, 155], [220, 160], [310, 165], [440, 175], [560, 190], [700, 200], [720, 200]], [[250, 240], [210, 235], [180, 230], [250, 240], [340, 250], [470, 260], [600, 270], [745, 275], [760, 275]], [[260, 355], [220, 340], [190, 330], [270, 330], [350, 330], [470, 335], [590, 340], [690, 340], [710, 340]], [[320, 90], [275, 95], [235, 105], [300, 110], [380, 115], [480, 120], [610, 125], [720, 130], [735, 130]], [[340, 280], [290, 270], [240, 260], [310, 265], [400, 275], [520, 280], [660, 290], [780, 300], [795, 300]], [[455, 155], [460, 155], [470, 150], [505, 145], [590, 135], [700, 125], [790, 135], [835, 190], [845, 195]]],D=[[[200,65],[165,80],[130,95],[205,95],[300,100],[420,105],[550,110],[660,115],[675,115]],[[250,145],[195,145],[145,150],[230,155],[330,160],[440,170],[570,180],[710,190],[730,190]],[[230,225],[180,220],[145,215],[230,220],[330,225],[450,230],[580,240],[730,245],[750,245]],[[220,320],[175,310],[135,300],[230,300],[340,305],[470,310],[600,315],[760,315],[780,315]],[[250,400],[210,380],[170,360],[250,365],[350,370],[470,375],[600,380],[700,380],[720,380]],[[330,195],[300,190],[270,180],[350,185],[440,190],[550,200],[680,210],[800,220],[815,220]],[[340,330],[310,320],[280,310],[360,315],[450,320],[570,325],[690,330],[805,330],[820,330]],[[340,85],[325,85],[315,90],[350,90],[420,90],[510,95],[610,100],[700,105],[720,105]],[[470,170],[475,170],[480,165],[515,160],[600,150],[710,140],[800,150],[855,100],[885,65]],[[350,360],[335,350],[320,340],[370,340],[440,340],[530,340],[630,340],[720,350],[740,350]]];
 const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>G&&i>0){const f=smooth((ms-G-i*220)/6500);x=lerp(x,850+Math.cos(i*2.4)*38,f);y=lerp(y,75+Math.sin(i*2.4)*30,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i]);if(i===8&&ms>G){y=lerp(65,32,smooth((ms-G)/650));x=lerp(885,920,smooth((ms-G)/650));}place(e,x,y);if(i===8&&t>=18300){e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(${idx===0?75:-75})`);e._r117pos=null;}});
 place(keeper,895-35*smooth((t-16500)/3000),250-48*smooth((t-16500)/3000)+35*smooth((t-S)/(G-S)));
 if(t<S){[bx,by]=r124At([[0,205,65],[2000,165,85],[4000,195,145],[6000,135,95],[8000,180,230],[10500,545,140],[13000,630,130],[16000,740,125],[18000,810,150],[S,843,190]],t);}else{const f=clamp((t-S)/(G-S));bx=lerp(843,925,f);by=lerp(190,280,f);}
 label=ms>=G?'مبابي يحتفل مع بيلينغهام وزملائه':t<8000?'ضغط أرسنال على منطقة جزاء مدريد':t<10500?'كرة طولية من دفاع مدريد':t<18000?'سباق مبابي والمدافع رقم 15':t<S?'مبابي يتفوق على المدافع':'تسديدة مبابي!';result.hidden=!(ms>=G&&ms<G+2400);
 }
 if(malcom36){
 const G=11500,S=10800,replay=liveMs>=25000,u=replay?Math.min(15000,liveMs-25000):liveMs,t=Math.min(u,G);
 const times=[0,2000,4000,6000,8000,9500,10800,11500];
 const A=[[[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250]],[[135,340],[145,340],[175,335],[210,330],[258,330],[292,330],[310,330],[315,330]],[[195,210],[205,210],[240,210],[280,215],[328,215],[362,215],[380,215],[385,215]],[[275,385],[285,385],[320,385],[365,380],[435,373],[484,368],[510,365],[515,365]],[[335,330],[345,330],[390,325],[450,320],[527,315],[581,312],[610,310],[615,310]],[[435,300],[445,300],[490,295],[555,290],[687,256],[780,233],[830,220],[835,220]],[[420,410],[430,410],[480,410],[540,405],[612,393],[663,384],[690,380],[695,380]],[[345,235],[365,235],[405,240],[455,245],[577,259],[664,270],[710,275],[715,275]],[[470,350],[480,350],[535,345],[610,335],[704,337],[770,339],[805,340],[810,340]],[[300,110],[310,110],[355,115],[420,120],[535,108],[617,100],[660,95],[665,95]],[[535,65],[550,65],[585,70],[650,75],[700,100],[730,135],[755,155],[760,155]]];
 const D=[[[310,225],[325,225],[350,230],[400,240],[486,245],[548,248],[580,250],[582,250]],[[330,370],[345,370],[390,365],[440,360],[522,350],[579,344],[610,340],[612,340]],[[385,315],[400,315],[440,310],[490,305],[581,295],[646,289],[680,285],[682,285]],[[590,185],[600,185],[620,170],[655,125],[700,115],[738,130],[730,125],[732,125]],[[635,310],[645,310],[660,270],[690,185],[700,190],[745,175],[765,195],[767,195]],[[675,395],[680,395],[710,390],[750,380],[798,368],[832,360],[850,355],[852,355]],[[530,345],[540,345],[590,340],[650,330],[744,287],[810,256],[845,240],[847,240]],[[560,275],[570,275],[615,270],[680,260],[735,248],[774,240],[795,235],[797,235]],[[710,235],[715,235],[735,235],[760,235],[808,266],[842,288],[860,300],[862,300]],[[460,420],[470,420],[520,415],[580,410],[640,400],[685,385],[710,350],[712,350]]];
 const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(u>=G&&i>0){const f=smooth((u-G-i*130)/6500);x=lerp(x,860+Math.cos(i*2.4)*35,f);y=lerp(y,65+Math.sin(i*2.4)*25,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i]);if(u>G){x-=18*smooth((u-G)/3500);y+=Math.sin(i)*12*smooth((u-G)/3500);}place(e,x,y);});
 place(keeper,895-22*smooth(t/9000)+15*smooth((t-S)/(G-S)),250+24*smooth((t-S)/(G-S)));
 if(t<4000){[bx,by]=r124At([[0,353,235],[2000,373,235],[4000,593,70]],t);}else if(t<S){const p=at(A[10]);bx=p[0]+8;by=p[1]+3*Math.sin(t/110);}else{const f=clamp((t-S)/(G-S));const p=at(A[10]); const x0=763,y0=155+3*Math.sin(S/110); bx=(1-f)*(1-f)*x0+2*(1-f)*f*850+f*f*925;by=(1-f)*(1-f)*y0+2*(1-f)*f*175+f*f*292;}
 label=replay?'إعادة الهدف · '+(t<S?'بناء الهجمة':'التسديدة'):u>=G?'احتفال سامرفيل وزملائه':t<2000?'استحواذ خلف منتصف الملعب':t<4000?'تمريرة قطرية إلى الطرف':t<8000?'انطلاق سامرفيل':t<S?'تجاوز مدافعين من الجانب':'تسديدة سامرفيل!';result.hidden=!(u>=G&&u<G+2400);overlay.classList.toggle('r129-replay',replay);
 }
 if(vardy35){
 const G=22000,S=20500,t=Math.min(ms,G);
 const times=[0,3000,6000,9000,12000,15000,17000,19000,20500,22000];
 const A=[[[65,250],[65,250],[72,250],[75,250],[75,250],[75,250],[75,250],[75,250],[75,250],[75,250]],[[210,85],[175,105],[130,145],[112,150],[160,150],[220,105],[260,105],[320,110],[360,115],[380,115]],[[220,185],[170,180],[125,185],[140,190],[175,195],[230,200],[280,200],[340,200],[390,200],[410,200]],[[220,290],[170,290],[130,280],[145,285],[180,290],[230,290],[280,290],[340,290],[390,290],[410,290]],[[210,405],[170,400],[145,390],[150,390],[185,390],[235,385],[290,380],[350,380],[400,375],[420,375]],[[360,95],[300,100],[220,110],[210,105],[260,100],[320,100],[380,105],[460,110],[510,115],[550,120]],[[350,390],[290,380],[230,375],[220,370],[270,365],[330,360],[390,355],[470,350],[530,345],[570,340]],[[350,235],[310,235],[280,230],[300,230],[350,225],[330,225],[345,220],[375,215],[420,215],[450,215]],[[420,310],[350,305],[270,300],[260,300],[320,300],[390,295],[470,290],[560,285],[620,280],[660,275]],[[450,130],[390,130],[310,135],[300,135],[350,135],[420,135],[500,145],[600,155],[670,165],[710,170]],[[510,340],[490,335],[470,330],[480,330],[500,330],[490,325],[550,320],[610,315],[650,305],[675,290]]];
 const D=[[[350,95],[240,105],[150,140],[120,150],[180,155],[290,160],[400,170],[440,180],[470,180],[490,180]],[[320,175],[220,175],[145,185],[150,185],[220,180],[330,180],[390,180],[440,180],[470,180],[490,180]],[[340,285],[245,280],[155,275],[145,270],[220,270],[330,270],[390,270],[440,270],[470,270],[490,270]],[[420,400],[350,390],[260,380],[240,380],[300,380],[360,380],[410,380],[460,380],[490,380],[510,380]],[[530,120],[460,120],[370,120],[350,125],[400,125],[460,130],[520,135],[580,140],[620,145],[650,150]],[[530,250],[460,245],[360,240],[340,240],[390,240],[450,240],[510,240],[570,240],[620,240],[650,240]],[[520,360],[450,350],[350,340],[330,340],[380,340],[450,340],[520,340],[590,340],[650,335],[680,330]],[[650,170],[600,170],[550,170],[530,170],[550,170],[590,175],[640,180],[690,185],[730,190],[760,195]],[[540,320],[520,320],[500,320],[510,320],[530,320],[515,320],[565,320],[620,325],[660,325],[680,335]],[[510,380],[480,380],[460,380],[470,380],[490,380],[475,370],[520,350],[565,345],[605,340],[635,340]]];
 const at=(r,u)=>r124At(r.map((p,i)=>[times[i],...p]),u);
 squad29.forEach((e,i)=>{let [x,y]=at(A[i],t);if(ms>G&&i>0){const f=smooth((ms-G)/6000);x=lerp(x,850+Math.cos(i*2.4)*30,f);y=lerp(y,420+Math.sin(i*2.4)*25,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{const p=at(D[i],t);place(e,p[0],p[1]);});
 place(keeper,895-28*smooth((t-17000)/3500)+18*smooth((t-S)/(G-S)),250+35*smooth((t-S)/(G-S)));
 const path=[[0,350,95],[3000,240,105],[6000,150,140],[8000,120,150],[9000,112,150],[10500,210,170],[12500,360,210],[15000,330,225],[16000,345,220],[20500,658,305]];
 if(t<S){[bx,by]=r124At(path,t);if(t>=16000){const f=clamp((t-16000)/(S-16000));bx=lerp(345,658,f);by=lerp(220,305,f)-45*Math.sin(Math.PI*f);}}else{const f=clamp((t-S)/(G-S));bx=lerp(658,925,f);by=lerp(305,220,f)-38*Math.sin(Math.PI*f);}
 label=ms>=G?'احتفال فاردي':t<8000?'هجمة ليفربول داخل منطقة الجزاء':t<9000?'افتكاك من طرف منطقة الجزاء':t<15000?'نقلة طولية من منطقة جزاء ليستر':t<16000?'محرز قبل منتصف الملعب':t<19000?'تمريرة محرز خلف الدفاع':t<S?'فاردي يلاحق الكرة':'تسديدة مباشرة من بعيد!';result.hidden=!(ms>=G&&ms<G+2400);
 }
 if(error34){
 const G=14500,S=13400,t=Math.min(ms,G);
 const runner=[[0,480,330],[3500,525,330],[5500,580,315],[6500,600,310],[7600,635,310],[8500,650,325],[9400,680,350],[10200,705,320],[11000,720,280],[11900,745,250],[12800,770,230],[13400,780,230],[14500,790,230]];
 const passer=[[0,175,280],[1800,185,280],[3500,320,270],[5000,465,260],[5500,490,260],[6500,500,260],[14500,650,260]];
 const p=r124At(runner,t), A=[[65,250],[170,100],[180,200],[175,300],[165,410],[310,110],[300,385],[350,245],[430,135],[460,245],[480,330]];
 squad29.forEach((e,i)=>{let [x,y]=A[i];if(i===10){[x,y]=p;}else if(i===7){[x,y]=r124At(passer,t);}else if(i===8||i===9){const f=smooth(t/5500);x=lerp(x,i===8?590:565,f);y=lerp(y,i===8?180:235,f);x+=170*smooth((t-6500)/8000);}else if(i>0){const f=smooth((t-2500)/12000);x+=Math.min(220,620-x)*f;y+=Math.sin(i*2)*22*f;}if(ms>G&&i>0){const f=smooth((ms-G-i*110)/4800);x=lerp(x,820+Math.cos(i*2.4)*35,f);y=lerp(y,85+Math.sin(i*2.4)*35,f);}place(e,x,y);});
 const D=[[650,330],[650,260],[650,160],[650,405],[410,120],[400,390],[350,180],[320,340],[470,90],[450,440]];
 const routes={0:[[0,650,330],[5500,690,330],[7600,710,330],[9400,735,310],[11000,740,275],[11900,735,285],[14500,720,300]],1:[[0,650,260],[5500,690,245],[9000,730,210],[14500,815,190]],2:[[0,650,160],[5500,690,160],[14500,810,150]],3:[[0,650,405],[5500,690,405],[14500,810,390]],4:[[0,410,120],[3500,510,230],[5500,560,285],[6500,575,295],[7600,630,285],[8500,665,310],[9400,665,320],[10200,675,335],[14500,690,350]]};
 opp29.forEach((e,i)=>{let [x,y]=routes[i]?r124At(routes[i],t):[D[i][0]+130*smooth(t/14500),D[i][1]+Math.sin(i)*18*smooth(t/9000)];if(ms>G){x-=20*smooth((ms-G)/4000);y+=12*Math.sin(i)*smooth((ms-G)/4000);}place(e,x,y);});
 place(keeper,890-8*smooth(t/9000),250-35*smooth((t-S)/(G-S)));
 const ballPath=[[0,73,250],[1800,193,280],[3500,328,270],[5000,473,260],[5500,560,285],[6500,608,310]];
 let q;if(t<6500)q=r124At(ballPath,t);else if(t<S)q=[p[0]+8,p[1]+3*Math.sin(t/120)];else{const f=clamp((t-S)/(G-S));q=[lerp(788,925,f),lerp(230,220,f)];}[bx,by]=q;
 label=ms>=G?'احتفال صاحب الهدف والزملاء':t<1800?'حارس الفريق المسجل يبدأ اللعب':t<5000?'استلام والتقدم نحو منتصف الملعب':t<5500?'مناولة خاطئة':t<6500?'الكرة تصطدم بالمدافع وترتد للزميل':t<7600?'المدافع الخامس يعود للضغط':t<10200?'مراوغة المدافع الخامس':t<11900?'مراوغة أحد المدافعين الأربعة':t<S?'الاقتراب من خط منطقة الجزاء':'تسديدة قوية!';result.hidden=!(ms>=G&&ms<G+2400);
 }
 if(counter33){
 const G=10100,S=9700,t=Math.min(ms,G),times=[0,3500,7000,9700,10100];
 const A=[[[70, 250], [75, 250], [80, 250], [85, 250], [85, 250]], [[160, 100], [200, 105], [350, 100], [470, 105], [560, 110]], [[170, 200], [210, 195], [350, 195], [490, 195], [580, 190]], [[175, 300], [215, 300], [355, 300], [490, 300], [580, 300]], [[160, 400], [205, 395], [350, 395], [470, 390], [560, 390]], [[230, 120], [320, 125], [490, 120], [650, 115], [730, 120]], [[230, 365], [310, 360], [480, 365], [650, 350], [740, 350]], [[215, 245], [330, 245], [510, 240], [640, 230], [710, 225]], [[280, 300], [390, 280], [590, 270], [760, 275], [840, 265]], [[260, 170], [380, 175], [580, 180], [730, 180], [810, 185]], [[160, 245], [330, 205], [650, 265], [820, 235], [850, 235]]],D=[[[130, 230], [240, 230], [380, 235], [500, 230], [600, 230]], [[145, 310], [240, 310], [390, 310], [500, 310], [600, 310]], [[180, 140], [280, 140], [410, 140], [540, 140], [630, 140]], [[210, 380], [310, 380], [440, 380], [560, 380], [650, 380]], [[250, 210], [340, 210], [480, 205], [600, 205], [680, 205]], [[260, 290], [350, 290], [490, 290], [610, 290], [690, 290]], [[310, 90], [400, 90], [530, 90], [650, 90], [730, 90]], [[340, 410], [430, 410], [550, 410], [650, 410], [730, 410]], [[400, 220], [480, 220], [610, 215], [740, 215], [795, 215]], [[410, 290], [490, 290], [620, 295], [745, 295], [805, 295]]];
 const at=(r,u)=>{let j=1;while(j<4&&u>times[j])j++;const f=clamp((u-times[j-1])/(times[j]-times[j-1]));return [lerp(r[j-1][0],r[j][0],f),lerp(r[j-1][1],r[j][1],f)];};
 squad29.forEach((e,i)=>{let [x,y]=at(A[i],t);if(ms>G&&i>0){const f=smooth((ms-G-i*90)/4200),ang=i*2.4;x=lerp(x,850+Math.cos(ang)*30,f);y=lerp(y,75+Math.sin(ang)*30,f);}place(e,x,y);});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i],t);if(ms>G){x-=35*smooth((ms-G)/4000);y+= (i%2?15:-15)*smooth((ms-G)/4000);}place(e,x,y);});
 const k=smooth((t-7800)/2300);place(keeper,895-65*k+20*smooth((t-S)/500),250+30*smooth((t-S)/500));
 const solo=[[0,160,245],[900,148,238],[1450,172,230],[2200,235,205],[3000,300,270],[3800,385,220],[4700,465,280],[5600,550,235],[6500,635,265],[7600,720,230],[8700,780,215],[9700,820,235],[10100,850,235]];
 const runner=u=>r124At(solo,u); if(ms<=G){const p=runner(t);place(squad29[10],p[0],p[1]);}
 const foot=u=>{const p=runner(u);return [p[0]+10+3*Math.sin(u/95),p[1]+3*Math.sin(u/130)];};
 let q;if(t<1450){const p=at(D[0],t);q=[p[0]+8,p[1]+3];}else if(t<S)q=foot(t);else{const p=foot(S),f=clamp((t-S)/(G-S));q=[lerp(p[0],925,f),lerp(p[1],220,f)];} [bx,by]=q;
 label=ms>=G?'احتفال صاحب الهدف والزملاء':t<1450?'ضغط الخصم':t<3000?'افتكاك الكرة والانطلاق':t<7600?'مراوغات ومجهود فردي':t<S?'انفراد بالحارس!':'تسديدة!';result.hidden=!(ms>=G&&ms<G+2400);
 }
   if(counter32){
 const G=18750,replay=ms>=38000,live=ms<G||replay;
 const raw=replay?clamp((ms-38000)/(duration-38000))*G:Math.min(ms,G);
 const timing=[[0,0],[6500,10000],[8000,13000],[10800,18000],[14500,23000],[16000,25000],[18350,28000],[18750,30000]];
 let j=1;while(j<timing.length-1&&raw>timing[j][0])j++;const t=lerp(timing[j-1][1],timing[j][1],clamp((raw-timing[j-1][0])/(timing[j][0]-timing[j-1][0])));
 const A=[[[0,70,250],[30000,75,250]],[[0,235,100],[10000,180,110],[13000,190,110],[23000,380,110],[30000,450,125]],[[0,240,205],[10000,190,205],[13000,205,210],[23000,390,205],[30000,470,220]],[[0,245,300],[10000,200,295],[13000,210,290],[23000,400,300],[30000,480,310]],[[0,250,410],[10000,195,400],[13000,210,405],[23000,360,400],[30000,440,410]],[[0,380,120],[10000,290,135],[13000,310,130],[18000,410,115],[23000,550,105],[30000,690,125]],[[0,380,375],[10000,300,350],[13000,320,355],[18000,430,365],[23000,560,370],[30000,720,350]],[[0,410,240],[6000,350,245],[10000,310,245],[11000,300,235],[13000,320,245],[15000,425,245],[18000,480,250],[23000,610,260],[30000,750,255]],[[0,465,250],[10000,400,245],[13000,390,240],[15000,455,235],[16000,475,245],[18000,540,240],[23000,735,240],[25000,775,245],[30000,835,250]],[[0,430,110],[10000,350,115],[12000,365,110],[15000,450,100],[18000,540,95],[23000,730,105],[25000,810,125],[26000,830,130],[27000,815,150],[28000,830,175],[30000,840,175]],[[0,480,385],[10000,390,380],[13000,405,385],[18000,540,385],[23000,710,365],[30000,835,330]]],D=[[[0,520,250],[4000,460,245],[8000,360,245],[11000,305,240],[13000,305,240],[16000,340,250],[23000,490,260],[30000,620,270]],[[0,530,335],[4000,450,330],[8000,375,320],[10000,340,270],[13000,350,265],[15000,460,250],[16000,480,250],[18000,505,270],[23000,630,280],[30000,740,280]],[[0,520,115],[10000,340,130],[13000,350,130],[18000,440,145],[23000,560,150],[30000,690,150]],[[0,630,220],[10000,480,220],[13000,490,220],[18000,610,225],[23000,755,230],[25000,790,240],[30000,850,245]],[[0,620,150],[10000,475,150],[13000,485,150],[18000,610,155],[23000,765,165],[25000,825,145],[26000,840,140],[27000,840,150],[28000,850,160],[30000,855,190]],[[0,660,80],[10000,400,85],[13000,415,85],[18000,490,85],[23000,620,80],[30000,745,100]],[[0,660,410],[10000,390,400],[13000,405,400],[18000,480,400],[23000,605,395],[30000,730,380]],[[0,780,175],[10000,420,175],[13000,430,175],[18000,490,180],[23000,620,185],[30000,750,205]],[[0,780,270],[10000,650,270],[13000,660,270],[18000,730,270],[23000,815,275],[30000,875,275]],[[0,780,365],[10000,430,365],[13000,440,365],[18000,500,365],[23000,630,360],[30000,755,350]]];
 const at=(r,u)=>{if(r.length===1)return r[0].slice(1);let j=1;while(j<r.length-1&&u>r[j][0])j++;const a=r[j-1],b=r[j],p=r[Math.max(0,j-2)],n=r[Math.min(r.length-1,j+1)],dt=b[0]-a[0],f=clamp((u-a[0])/dt);return [1,2].map(k=>{const v0=j===1?0:(b[k]-p[k])/(b[0]-p[0]),v1=j===r.length-1?0:(n[k]-a[k])/(n[0]-a[0]);return Math.max(Math.min(a[k],b[k])-8,Math.min(Math.max(a[k],b[k])+8,(2*f*f*f-3*f*f+1)*a[k]+(f*f*f-2*f*f+f)*dt*v0+(-2*f*f*f+3*f*f)*b[k]+(f*f*f-f*f)*dt*v1));});};

 const pose=(e,x,y,angle)=>{place(e,x,y);if(angle)e.setAttribute('transform',e._r117pos+` rotate(${angle})`);else e.setAttribute('transform',e._r117pos);};
 squad29.forEach((e,i)=>{let [x,y]=at(A[i],t);if(!live&&i>0){const c=ms-G, f=smooth((c-(i===9?0:500+i*120))/(i===9?2200:5500+i*170)),ang=i*2.39996;const rad=i===9?0:25+i%3*12;x=lerp(x,765+Math.cos(ang)*rad,f);y=lerp(y,65+Math.sin(ang)*rad,f);}pose(e,x,y,0);});
 opp29.forEach((e,i)=>{let [x,y]=at(D[i],t);if(!live){const f=smooth((ms-G-i*130)/6500);x=lerp(x,x-35-i*4,f);y=lerp(y,y+(i%2?12:-12),f);}const fall=i===0&&live? smooth((t-10800)/400)*(1-smooth((t-13200)/1800)):0;pose(e,x,y,75*fall);});
 const dive=smooth((t-28100)/1900);pose(keeper,890-12*smooth((t-18000)/5000)+12*dive,250-26*smooth((t-23000)/5000)-14*dive,live?65*dive:65*(1-smooth((ms-G-1800)/1800)));
 const foot=(r,u,dir=1)=>{let q=at(r,u);return [q[0]+dir*(8+2*Math.sin(u/120)),q[1]+3];};
 const pass=(r1,r2,a,b,d1=1,d2=1)=>{let f=clamp((t-a)/(b-a)),q=foot(r1,a,d1),z=foot(r2,b,d2);return [lerp(q[0],z[0],f),lerp(q[1],z[1],f)];};let q;
 if(t<2800)q=foot(D[0],t,-1);else if(t<4000)q=pass(D[0],D[1],2800,4000,-1,-1);else if(t<6500)q=foot(D[1],t,-1);else if(t<7800)q=pass(D[1],D[0],6500,7800,-1,-1);else if(t<11000)q=foot(D[0],t,-1);else if(t<13000)q=pass(D[0],A[7],11000,13000,-1,1);else if(t<14000)q=foot(A[7],t);else if(t<16000)q=pass(A[7],A[8],14000,16000);else if(t<23000)q=foot(A[8],t);else if(t<25000)q=pass(A[8],A[9],23000,25000);else if(t<28000)q=foot(A[9],t);else{const f=clamp((raw-18350)/400),z=foot(A[9],28000);q=[lerp(z[0],925,f),lerp(z[1],218,f)];} [bx,by]=live?q:[925,218];
 label=live?(t<10000?'بناء هجمة الخصم':t<13000?'التحام وافتكاك':t<18000?'الخروج من الضغط':t<23000?'انطلاق المرتدة':t<25000?'تمريرة قطرية في المساحة':t<28000?'لوزانو · مراوغة للداخل':t<30000?'تسديدة أرضية!':'هدف!'):'احتفال لوزانو والزملاء';if(replay)label='إعادة علوية · '+label;result.hidden=!(ms>=G&&ms<G+2400);
 }

 if(free31){
 const replay=ms>=39000,t=replay?clamp((ms-39000)/5500)*6450:Math.min(ms,6450),live=ms<6450||replay;
 const base=[[70,250],[340,110],[350,240],[340,380],[520,125],[550,350],[620,290],[675,315],[790,155],[805,310],[665,260]];
 squad29.forEach((e,i)=>{let [x,y]=base[i];if(i===10)x+=35*smooth((t-4850)/800);else if(i>=7){x+=35*smooth((t-5500)/950);y+=i%2?8:-8;}if(!live&&i>0){const c=ms-6450,f=smooth((c-i*130)/3500),g=smooth((c-10500)/9000),ang=i*2.4;x=lerp(x,650+Math.cos(ang)*38,f);y=lerp(y,410+Math.sin(ang)*30,f);x=lerp(x,480+i*19,g);y=lerp(y,100+i*28,g);x+=4*Math.sin(c/550+i);y+=3*Math.cos(c/620+i);}place(e,x,y);});
 const wall=[[754,215],[754,234],[754,253],[754,272],[810,145],[820,195],[825,310],[810,350],[630,390],[490,170]];
 opp29.forEach((e,i)=>{let [x,y]=wall[i];const f=smooth((t-5650)/800);x+=f*(i<4?7:15);y+=f*(i%2?8:-8);if(i<4)y-=12*Math.max(0,1-Math.pow((t-5800)/220,2));if(!live){const g=smooth((ms-6450)/9500);x=lerp(x,540+i*25,g);y=lerp(y,100+i*32,g);}place(e,x,y);});
 place(keeper,890-8*smooth((t-5650)/800),250-42*smooth((t-5850)/600));
 if(t<5650){bx=708;by=264;}else{const f=clamp((t-5650)/800);bx=lerp(708,925,f);by=lerp(264,216,f)-46*Math.sin(Math.PI*f);}
 label=t<4850?'ركلة حرة مباشرة · استعداد للتنفيذ':t<5650?'الاقتراب من الكرة':t<6450?'تسديدة فوق الحائط!':'هدف من ركلة حرة!';if(!live)label=ms<15000?'فرحة صاحب الهدف والزملاء':'فرحة الجماهير والعودة إلى منتصف الملعب';if(replay)label='إعادة · '+label;result.hidden=!(ms>=6450&&ms<9000);
 }
 if(jude30){
 const replay=ms>=22000,t=replay?clamp((ms-22000)/24133)*13400:Math.min(ms,13400),live=ms<13400||replay;
 const routes=[[[0,70,250],[13400,70,250]],[[0,210,110],[13400,340,115]],[[0,230,220],[13400,420,210]],[[0,245,340],[13400,430,340]],[[0,300,415],[13400,550,410]],[[0,400,105],[13400,690,100]],[[0,390,270],[13400,650,270]],[[0,320,345],[1400,350,345],[4500,440,350],[13400,670,365]],[[0,390,420],[2200,420,420],[3700,455,405],[13400,720,400]],[[0,470,150],[5500,560,160],[13400,820,155]],[[0,410,300],[4300,470,300],[5500,510,310],[6500,550,285],[7600,595,270],[8500,635,290],[9400,680,305],[10100,720,280],[10800,750,260],[11500,785,285],[12100,815,265],[12700,842,255],[13400,850,250]]];
 const at=(i,k)=>r124At(routes[i],k),foot=(i,k)=>{const q=at(i,k);return [q[0]+8,q[1]+4];};
 squad29.forEach((e,i)=>{let q=at(i,t);if(!live&&i>0){const c=ms-13400;const f=smooth((c-i*100)/Math.max(1800,3500-i*120));const angle=i*2.39996;const radius=i===10?0:25+(i%3)*15;const lead=smooth(c/2200);const cx=lerp(850,805,lead),cy=lerp(250,390,lead);q=[lerp(q[0],cx+Math.cos(angle)*radius,f),lerp(q[1],cy+Math.sin(angle)*radius,f)];if(c>3800){const w=smooth((c-3800)/600);q[0]+=Math.sin(c/420+i)*5*w;q[1]+=Math.cos(c/510+i)*4*w;}}place(e,...q);});
 const ds=[[[0,470,350],[2200,455,380],[5000,510,340],[13400,740,340]],[[0,480,285],[5500,535,300],[6500,560,305],[7600,580,300],[13400,760,310]],[[0,590,240],[7600,630,255],[8500,650,265],[9400,675,280],[10800,700,300],[13400,790,315]],[[0,670,310],[9400,735,300],[10100,750,305],[10800,765,300],[11500,780,310],[13400,820,320]],[[0,710,205],[10800,800,230],[11500,805,240],[12700,830,285],[13400,850,290]]];
 opp29.forEach((e,i)=>{let q=i<5?r124At(ds[i],t):[lerp(510+(i-5)*65,690+(i-5)*40,smooth(t/13400)),90+(i-5)*70];if(!live){let f=smooth((ms-13400)/9000);q=[lerp(q[0],550+i*28,f),lerp(q[1],100+i*32,f)];}place(e,...q);});
 place(keeper,890,250-42*smooth((t-12700)/700));
 const pass=(i,j,a,b)=>{const u=clamp((t-a)/(b-a)),x=foot(i,a),y=foot(j,b);bx=lerp(x[0],y[0],u);by=lerp(x[1],y[1],u);};
 if(t<1300){[bx,by]=foot(7,t);}else if(t<2200){pass(7,8,1300,2200);}else if(t<3600){[bx,by]=foot(8,t);}else if(t<5500){pass(8,10,3600,5500);}else if(t<12700){[bx,by]=foot(10,t);}else{const q=foot(10,12700),f=clamp((t-12700)/700);bx=lerp(q[0],925,f);by=lerp(q[1],220,f);}
 label=t<2200?'بناء الهجمة من الطرف':t<5500?'تمريرة إلى وسط الملعب':t<8500?'بيلينغهام ينطلق ويتجاوز الضغط':t<12700?'مراوغات واختراق منطقة الجزاء':t<13400?'تسديدة!':'هدف!';if(!live)label=ms<17000?'احتفال صاحب الهدف':'فرحة الزملاء';if(replay)label='إعادة · '+label;result.hidden=!(ms>=13400&&ms<15800);
 }
  if(tiki29){
 const replay29=false, t=Math.min(ms,18000)*22400/18000;
 const routes=[[[0,75,250],[22400,75,250]],[[0,170,380],[6000,220,390],[22400,390,380]],[[0,200,250],[8000,300,250],[22400,480,250]],[[0,180,120],[8000,310,120],[22400,450,120]],[[0,320,330],[8000,390,340],[22400,580,350]],[[0,350,150],[10000,470,150],[22400,650,120]],[[0,420,250],[11000,510,240],[22400,690,270]],[[0,480,370],[12000,580,370],[16000,690,345],[18500,755,325],[22400,790,340]],[[0,510,120],[12000,610,140],[16500,720,185],[19000,790,205],[22400,850,210]],[[0,590,270],[13000,690,260],[17500,780,250],[20000,825,260],[22400,865,265]],[[0,650,180],[14000,730,170],[19000,820,185],[21800,865,225],[22400,875,225]]];
 const passes29=[[0,0],[1900,1],[3800,2],[5800,3],[7800,5],[9800,6],[11800,4],[14300,7],[17000,8],[19500,9],[21800,10]];
 const at29=(i,k)=>r124At(routes[i],k),foot29=(i,k)=>{const q=at29(i,k);return [q[0]+8,q[1]+5];};
 squad29.forEach((e,i)=>{let q=at29(i,t);if(!replay29&&ms>=18000&&i>=7){const f=smooth((ms-18000)/3500);q=[lerp(q[0],820+(i-7)*19,f),lerp(q[1],390+(i-7)*12,f)];}place(e,...q);if(e._tag29)e._tag29.forEach(n=>n.setAttribute('opacity',t>=15300?'1':'0'));});
 // Continuous defensive tracking: blend pressure across each pass, never switch targets abruptly.
 const pressureTarget29=(k)=>{let n=0;while(n<9&&k>=passes29[n+1][0])n++;const [lo,i]=passes29[n],[hi,j]=passes29[n+1];const launch=hi-Math.min(1250,(hi-lo)*.85);const f=smooth((k-launch)/(hi-launch));const a=at29(i,k),b=at29(j,k);return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)];};
 opp29.forEach((e,i)=>{const line=i<3?0:i<7?1:2,j=i<3?i:i<7?i-3:i-7;const k=Math.max(0,t-420-i*35),target=pressureTarget29(k);const x=lerp(340+line*175,610+line*120,smooth(k/22400)),y=100+j*(line===1?95:140);const pressure=i%3===0?.24:.09;const px=lerp(x,target[0]+28,pressure)+8*Math.sin(k/1800+i),py=lerp(y,target[1]+(i%2?25:-25),pressure)+9*Math.sin(k/1500+i);const retreat=smooth((ms-18000)/6500);place(e,lerp(px,px-35,retreat),lerp(py,y,retreat*.45));});
 place(keeper,890-45*smooth((t-19500)/1800),250+36*smooth((t-21800)/600));
 if(t<0){[bx,by]=foot29(0,t);}else if(t<21800){let n=0;while(n<9&&t>=passes29[n+1][0])n++;const [lo,i]=passes29[n],[hi,j]=passes29[n+1];const launch=hi-Math.min(1250,(hi-lo)*.85);if(t<launch){[bx,by]=foot29(i,t);}else{const a=foot29(i,launch),b=foot29(j,hi),f=clamp((t-launch)/(hi-launch));bx=lerp(a[0],b[0],f);by=lerp(a[1],b[1],f)-5*Math.sin(Math.PI*f);}label='تيكي تاكا · تمريرة '+(n+1)+' / 10';}else{const a=foot29(10,21800),f=clamp((t-21800)/600);bx=lerp(a[0],925,f);by=lerp(a[1],225,f);label=t<22400?'لمسة أخيرة أمام المرمى':'هدف جماعي!';}
 if(t<0)label='بناء الهجمة من الحارس';if(replay29)label='إعادة · '+label;result.hidden=!(ms>=18000&&ms<25233);
 }
  if(long28){
 const replay=ms>=26000, t=replay?(ms<34000?clamp((ms-26000)/8000)*5500:clamp((ms-34000)/10300)*5500):Math.min(ms,5500), live=ms<5500||replay;
 const a=[[[0,590,155],[900,605,165],[5500,650,155]],[[0,620,340],[1000,635,335],[5500,720,350]],[[0,790,240],[2500,800,220],[5500,815,235]],[[0,610,265],[1000,625,270],[2000,650,272],[2750,675,260],[3300,687,246],[3650,680,272],[4050,704,292],[4750,730,280],[5500,735,280]]];
 const d=[[[0,670,245],[2000,688,250],[2750,700,255],[3300,695,250],[3650,697,260],[4050,690,270],[5500,720,270]],[[0,770,185],[5500,790,190]],[[0,795,265],[5500,820,265]],[[0,765,350],[5500,790,340]]];
 attackers.forEach((e,i)=>{let q=r124At(a[i],t);if(!live){const f=smooth((ms-5500-i*200)/4500);q=[lerp(q[0],730+i*10,f),lerp(q[1],395+i*9,f)];}place(e,...q);});
 defenders.forEach((e,i)=>place(e,...r124At(d[i],t)));place(keeper,890,250-44*smooth((t-4750)/650));place(keeper26,70,250);
 const q=r124At(a[3],t);if(t<900){const p=r124At(a[0],0),u=clamp(t/900);bx=lerp(p[0]+8,633,u);by=lerp(p[1]+4,274,u);}else if(t<4750){bx=q[0]+8+3*Math.sin(t/100);by=q[1]+4;}else if(t<5350){const u=clamp((t-4750)/600);bx=lerp(738,900,u);by=lerp(284,202,u)-13*Math.sin(Math.PI*u);}else{const u=clamp((t-5350)/150);bx=lerp(900,925,u);by=lerp(202,214,u);}
 label=!live?(ms<15000?'فرحة صاحب الهدف':ms<21000?'احتفال الزملاء':'ردة فعل الجماهير'):t<900?'تمريرة إلى مودريتش':t<2750?'استلام وتقدم خارج المنطقة':t<4050?'مراوغة وتجاوز المدافع':t<4750?'تهيئة للتسديد من بعيد':t<5350?'تسديدة صاروخية!':'القائم ثم الشباك!';if(replay)label='إعادة · '+label;result.hidden=!(ms>=5500&&ms<8000);
 }
  if(header27){
 const t=Math.min(ms,29300),live=ms<29300;
 const a=[[[0,710,405],[3270,790,405],[4200,810,382],[5000,830,402],[5800,850,367],[6600,870,350],[7400,865,350],[11000,795,375],[15000,740,390],[19000,760,365],[29300,770,340]],[[0,760,280],[7400,790,280],[10500,680,310],[12000,650,320],[13200,650,320],[14500,710,345],[16500,730,345],[18000,745,330],[22000,760,260],[25000,805,125],[26000,825,105],[27500,865,110],[29300,850,115]],[[0,730,115],[12000,740,130],[15000,780,165],[17000,800,190],[19000,800,190],[20500,835,135],[22500,865,90],[24000,865,90],[25000,850,90],[26000,840,80],[27500,850,75],[29300,850,115]],[[0,815,240],[8000,845,260],[12000,790,250],[15000,795,275],[18000,780,230],[21000,820,260],[27000,835,250],[28800,860,248],[29300,870,245]]];
 const d=[[[0,760,390],[3270,800,400],[4200,800,390],[5000,790,400],[6600,810,380],[7400,820,370],[29300,870,285]],[[0,825,390],[4200,830,390],[5000,820,390],[5800,820,400],[7400,850,360],[29300,875,240]],[[0,850,350],[5000,850,365],[5800,845,375],[6600,865,350],[7400,870,350],[8300,850,320],[29300,875,180]],[[0,875,275],[7400,850,300],[8300,835,310],[9300,830,305],[11000,800,275],[22000,850,240],[29300,890,265]]];
 const jump=live?Math.max(0,1-Math.pow((t-28800)/500,2))*27:0;
 attackers.forEach((e,i)=>{let q=r124At(a[i],t);if(!live){let f=smooth((ms-29300-i*180)/4200);q=[lerp(q[0],840+i*15,f),lerp(q[1],405+i*8,f)];}if(live&&t>11000&&t<27500){q[0]+=Math.sin(t/390+i*2)*4;q[1]+=Math.sin(t/310+i)*5;}place(e,q[0],q[1]-(i===3?jump:0)-(i===1?Math.max(0,1-Math.pow((t-12000)/420,2))*15:0));});
 defenders.forEach((e,i)=>{let q=r124At(d[i],t);if(!live){let f=smooth((ms-29300)/12000);q=[lerp(q[0],650+i*45,f),lerp(q[1],150+i*65,f)];}if(live&&t>11000&&t<27500){const pressure= i===0&&t<10000?0:i===2&&t>21500?2:1;const target=r124At(a[pressure],t);const k=(i===3?.08:.30)+.10*Math.sin(t/650+i);q=[lerp(q[0],target[0]+15,k),lerp(q[1],target[1]+(i%2?12:-12),k)];}place(e,...q);});place(keeper,890,250-30*smooth((t-28800)/500));place(keeper26,70,250);
 const at=(i,m,def=false)=>{const q=r124At((def?d:a)[i],m);return [q[0]+7,q[1]+3];};
 const carry=(i,def=false)=>{const q=at(i,t,def);bx=q[0]+3*Math.sin(t/115);by=q[1]+2*Math.sin(t/150);};
 const flight=(from,to,lo,hi,arc=0)=>{const u=clamp((t-lo)/(hi-lo));bx=lerp(from[0],to[0],u);by=lerp(from[1],to[1],u)-arc*Math.sin(Math.PI*u);};
 if(t<6600)carry(0);else if(t<7400)flight(at(0,6600),at(2,7400,true),6600,7400);else if(t<8300)flight(at(2,7400,true),at(3,8300,true),7400,8300);else if(t<9300)carry(3,true);else if(t<12000)flight(at(3,9300,true),[657,298],9300,12000,55);else if(t<13200)flight([657,298],at(0,13200),12000,13200,12);else if(t<15000)carry(0);else if(t<17000)flight(at(0,15000),[807,172],15000,17000,45);else if(t<17800)flight([807,172],at(2,17800),17000,17800);else if(t<19000)flight(at(2,17800),at(1,19000),17800,19000);else if(t<20500)flight(at(1,19000),at(2,20500),19000,20500);else if(t<24000)carry(2);else if(t<25000)flight(at(2,24000),at(1,25000),24000,25000);else if(t<27500)carry(1);else if(t<28800)flight(at(1,27500),[867,221],27500,28800,45);else flight([867,221],[925,215],28800,29300);if(!live){bx=925;by=215;}
 label=t<3270?'انطلاقة من اليسار':t<6600?'مراوغة ثلاثة مدافعين':t<7400?'افتكاك الخصم':t<9300?'مناولة الخصم':t<12000?'تشتيت الكرة':t<13200?'استعادة بالرأس':t<15000?'تثبيت الكرة':t<17000?'عرضية':t<17800?'استقبال بالصدر':t<20500?'تبادل التمريرات':t<24000?'انطلاق نحو الزاوية اليمنى':t<26000?'تمرير للخلف':t<27500?'مراوغة على الطرف':t<28800?'عرضية كارفاخال':t<29300?'ارتقاء ورأسية رودريغو!':'هدف التقدم!';if(!live)label=ms<35000?'فرحة صاحب الهدف':'احتفال الفريق والجماهير';result.hidden=!(ms>=29300&&ms<32000);
 }
  if(counter26){
 const t=Math.min(ms,15000),live=ms<15000;
 const a=[[[0,190,165],[1800,155,200],[3300,170,205],[4200,220,215],[6000,345,220],[6800,410,220],[9000,530,210],[15000,790,205]],[[0,235,260],[3300,230,260],[6800,420,265],[9000,570,275],[12000,740,280],[15000,840,260]],[[0,300,100],[3300,315,110],[6800,440,115],[10000,650,125],[15000,825,150]],[[0,260,355],[3300,285,350],[6000,350,350],[7800,470,350],[10000,650,350],[12500,790,320],[14300,865,285],[15000,885,270]]];
 const d=[[[0,245,145],[1000,205,165],[2200,175,195],[3300,170,205],[6000,300,170],[9000,510,175],[15000,800,190]],[[0,210,290],[3300,195,275],[6800,390,270],[10000,620,250],[15000,850,245]],[[0,340,340],[3300,340,340],[6800,440,335],[10000,630,320],[15000,875,310]],[[0,400,120],[3300,410,120],[6800,490,140],[10000,690,150],[15000,860,190]]];
 attackers.forEach((e,i)=>{let q=r124At(a[i],t);if(!live){let f=smooth((ms-15000-i*220)/4500),dest=[850+i*12,405+i*9];q=[lerp(q[0],dest[0],f),lerp(q[1],dest[1],f)];let k=smooth((ms-30000)/11700);q=[lerp(q[0],500+i*45,k),lerp(q[1],180+i*45,k)];}place(e,...q);});
 defenders.forEach((e,i)=>{let q=r124At(d[i],t);if(!live){let f=smooth((ms-15000)/14000);q=[lerp(q[0],490+i*55,f),lerp(q[1],130+i*65,f)];}place(e,...q);});place(keeper,890,250+32*smooth((t-14300)/700));place(keeper26,70,250+12*Math.sin(t/1200));
 const carry=p=>{bx=p[0]+8;by=p[1]+3;};const pass=(p,q,f)=>{bx=lerp(p[0]+8,q[0]+8,f);by=lerp(p[1]+3,q[1]+3,f);};
 if(t<3000)carry(r124At(d[0],t));else if(t<3500)pass(r124At(d[0],3000),r124At(a[0],3500),clamp((t-3000)/500));else if(t<6800)carry(r124At(a[0],t));else if(t<7800)pass(r124At(a[0],6800),r124At(a[3],7800),clamp((t-6800)/1000));else if(t<14300)carry(r124At(a[3],t));else pass(r124At(a[3],14300),[917,224],clamp((t-14300)/700));
 label=t<3000?'الخصم يراوغ قرب المنطقة':t<3500?'افتكاك الكرة!':t<6800?'تقدم بالكرة قبل منتصف الملعب':t<7800?'تمريرة بينية من الخلف':t<14300?'اختراق وانفراد':'هدف التقدم!';if(!live)label=ms<21000?'فرحة صاحب الهدف':ms<30000?'احتفال الزملاء':'العودة لاستئناف المباراة';result.hidden=!(ms>=15000&&ms<17300);
 }
  if(ron25){
 const t=time25(ms),live=ms<11600||ms>=28000;
 const a=[[[0,175,275],[2000,290,270],[4500,410,280],[8000,590,290],[11600,700,300]],[[0,350,115],[2000,470,95],[4000,620,85],[6500,680,90],[8500,750,100],[11600,780,115]],[[0,310,340],[3000,480,330],[6500,650,325],[9000,760,300],[11600,800,285]],[[0,440,300],[3000,565,325],[6500,730,350],[9000,805,330],[10900,862,292],[11600,870,285]]];
 const d=[[[0,410,110],[4000,645,105],[8000,735,125],[11600,825,170]],[[0,470,210],[4000,650,205],[8000,785,210],[11600,850,225]],[[0,490,310],[4000,680,315],[8000,805,310],[11600,865,270]],[[0,420,385],[4000,620,380],[8000,755,360],[11600,825,330]]];
 const jump=live?Math.max(0,1-Math.pow((t-10900)/480,2))*24:0;
 attackers.forEach((e,i)=>{let q=r124At(a[i],Math.min(t,11600));if(!live){let f=smooth((ms-11600-i*250)/3500);let dest=i===3?[880,405]:[835+i*15,390+i*12];q=[lerp(q[0],dest[0],f),lerp(q[1],dest[1],f)];if(ms>17000){let k=smooth((ms-17000)/10000);q=[lerp(q[0],730+i*28,k),lerp(q[1],350+i*12,k)];}}place(e,q[0],q[1]-(i===3?jump:0));let arms=e.querySelector('.r148-arms');if(!arms){arms=svg('path',{class:'r148-arms',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('d',ms<24000?'M-7 -6 L-20 -9 M7 -6 L20 -9':'M-7 -6 L-16 -24 M7 -6 L16 -24');arms.setAttribute('opacity',i===3&&(!live||jump>3)?'1':'0');});
 defenders.forEach((e,i)=>{let q=r124At(d[i],Math.min(t,11600));if(!live){let f=smooth((ms-11600)/12000);q=[lerp(q[0],520+i*55,f),lerp(q[1],130+i*65,f)];}place(e,...q);});place(keeper,890,250+30*smooth((t-10900)/700));
 if(t<2000){let q=r124At(a[0],t);bx=q[0]+8;by=q[1];}else if(t<4200){let f=clamp((t-2000)/2200),q=r124At(a[0],2000),r=r124At(a[1],4200);bx=lerp(q[0],r[0],f);by=lerp(q[1],r[1],f)-48*Math.sin(Math.PI*f);}else if(t<8800){let q=r124At(a[1],t);bx=q[0]+8;by=q[1]+4;}else if(t<10900){let f=clamp((t-8800)/2100),q=r124At(a[1],8800);bx=lerp(q[0],862,f);by=lerp(q[1],268,f)-42*Math.sin(Math.PI*f);}else{let f=clamp((t-10900)/700);bx=lerp(862,925,f);by=lerp(268,225,f);}if(!live){bx=925;by=225;}
 label=live?(t<2000?'بناء الهجمة من الخلف':t<4200?'كرة طويلة إلى الجناح الأيسر':t<8800?'سيطرة ومراوغة على الطرف':t<10900?'عرضية إلى القائم البعيد':t<11600?'ارتقاء ورأسية!':'هدف التقدم!'):ms<17000?'انطلاق صاحب الهدف':ms<24000?'فرحة مع الزملاء':'تحية الجماهير';if(ms>=28000)label='إعادة · '+label;result.hidden=!(ms>=11600&&ms<13900);
 }
  if(bike24){
 const t=time24(ms),live=ms<20000||ms>=36000&&ms<46200;
 const a=[[[0,380,330],[3000,510,350],[6000,650,380],[10000,720,390],[14000,780,410],[17000,860,365],[20000,865,350]],[[0,430,220],[4000,580,240],[8000,750,240],[12000,740,300],[15000,710,330],[17000,760,300],[20000,830,290]],[[0,480,120],[5000,650,120],[9000,840,130],[13000,810,145],[17000,850,165],[20000,870,175]],[[0,490,270],[5000,650,275],[10000,815,260],[15000,825,270],[18000,850,255],[19400,865,250],[20000,865,250]]];
 const d=[[[0,540,310],[8000,790,340],[17000,850,340],[20000,875,290]],[[0,560,240],[8000,820,245],[17000,865,260],[20000,880,250]],[[0,570,160],[8000,830,160],[17000,865,190],[20000,885,215]],[[0,480,380],[8000,690,380],[17000,760,330],[20000,820,310]]];
 const kick=live?Math.max(0,1-Math.pow((t-19400)/650,2)):0;
 attackers.forEach((e,i)=>{let q=r124At(a[i],Math.min(t,20000));if(!live){let f=smooth((ms-20000-i*400)/5000);q=[lerp(q[0],850+i*13,f),lerp(q[1],420+i*8,f)];if(ms>27000){q[0]+=Math.sin(ms/650+i)*4;q[1]+=Math.cos(ms/800+i)*3;}if(ms>46200){let k=smooth((ms-46200)/2000);q=[lerp(q[0],700+i*20,k),lerp(q[1],300+i*15,k)];}}place(e,q[0],q[1]-(i===3?kick*20:0));if(i===3){const tr=e.getAttribute('transform');if(kick>0)e.setAttribute('transform',tr+` rotate(${-85*kick})`);else if(!live&&ms<25500)e.setAttribute('transform',tr+` rotate(${30*Math.sin(Math.PI*clamp((ms-22500)/3000))})`);}});
 defenders.forEach((e,i)=>{let q=r124At(d[i],Math.min(t,20000));if(!live){let f=smooth((ms-20000)/9000);q=[lerp(q[0],600+i*45,f),lerp(q[1],140+i*65,f)];}place(e,...q);});place(keeper,890,250-35*smooth((t-19400)/600));
 const passes=[[0,0],[1800,1],[4200,2],[7000,3],[9500,1],[12000,0],[15000,1],[16500,0],[19400,3]];let k=0;while(k+1<passes.length&&t>=passes[k+1][0])k++;let q=r124At(a[passes[k][1]],Math.min(t,20000));if(k+1<passes.length){let end=passes[k+1][0],f=clamp((t-(end-(k===7?1600:650)))/(k===7?1600:650));let dest=r124At(a[passes[k+1][1]],end);bx=lerp(q[0],dest[0],f);by=lerp(q[1],dest[1],f)-(k===7?35:0)*Math.sin(Math.PI*f);}else{let f=clamp((t-19400)/600);bx=lerp(865,925,f);by=lerp(230,220,f);}if(!live){bx=925;by=220;}
 label=live?(t<15000?'بناء الهجمة · تمريرات متتابعة':t<17800?'فتح اللعب على الطرف':t<19000?'عرضية داخل المنطقة':t<20000?'ارتقاء ودبل مقصي!':'هدف التقدم!'):ms<27000?'انزلاق صاحب الهدف أمام الجمهور':ms<36000?'احتفال جماعي':'العودة إلى الملعب';if(ms>=36000&&ms<46200)label='إعادة · '+label;result.hidden=!(ms>=20000&&ms<22000);
 }
  if(header23){
 const t=time23(ms),p=phase23(ms),live=t<3000||ms>=28000&&ms<39500;
 const a=[[[0,570,385],[1100,590,380],[3000,590,380]],[[0,750,180],[2550,840,190],[3000,850,190]],[[0,740,285],[2550,830,300],[3000,840,300]],[[0,765,245],[1100,785,245],[2550,845,245],[3000,855,245]]];
 const d=[[[0,785,175],[3000,850,185]],[[0,785,220],[3000,860,230]],[[0,780,270],[3000,850,275]],[[0,700,340],[3000,745,340]]];
 const j=live?Math.max(0,1-Math.pow((t-2550)/520,2))*25:0;
 attackers.forEach((e,i)=>{let q=r124At(a[i],Math.min(t,3000));if(!live){const f=smooth((ms-3000-i*130)/4200);q=[lerp(q[0],870+i*13,f),lerp(q[1],440+i*8,f)];if(ms>=39500){const k=smooth((ms-39500)/3150);q=[lerp(q[0],510+i*32,k),lerp(q[1],170+i*45,k)];}else if(ms>=9000){q[0]+=Math.sin(ms/700+i)*5;q[1]+=Math.cos(ms/900+i)*4;}}place(e,q[0],q[1]-(i===3?j:0));let sh=e.querySelector('.r146-shadow');if(i===3){if(!sh){sh=svg('ellipse',{class:'r146-shadow',cx:0,cy:0,rx:11,ry:5,fill:'#000',opacity:0});e.prepend(sh);}sh.setAttribute('cy',String(j+9));sh.setAttribute('opacity',j>1?'.35':'0');}let arms=e.querySelector('.r146-arms');if(!arms){arms=svg('path',{class:'r146-arms',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('d',live?'M-7 -6 L-18 -12 M7 -6 L18 -12':'M-7 -6 L-18 -23 M7 -6 L18 -23');arms.setAttribute('opacity',(i===3&&j>3)||(!live&&ms<28000&&ms>=9000)?'1':'0');});
 defenders.forEach((e,i)=>{let q=r124At(d[i],Math.min(t,3000));if(!live){let f=smooth((ms-3000)/9000);q=[lerp(q[0],520+i*42,f),lerp(q[1],125+i*65,f)];}place(e,...q);});place(keeper,885,250-35*smooth((t-2550)/450));
 if(t<1100){bx=590;by=380;}else if(t<2550){const f=clamp((t-1100)/1450);bx=lerp(590,845,f);by=lerp(380,245-25,f)-38*Math.sin(Math.PI*f);}else{const f=clamp((t-2550)/450);bx=lerp(845,924,f);by=lerp(220,215,f);}
 if(!live){bx=924;by=215;}label=live?(t<1100?'ركلة حرة':t<2350?'عرضية مقوسة نحو منطقة الجزاء':t<3000?'ارتقاء فوق المدافع · رأسية قوية!':'هدف التقدم!'):p===1?'انطلاق نحو المدرجات':p===2?'احتفال جماعي مع الزملاء':p===3?'صاحب الهدف يحيي الجمهور':p===4?'فرحة وصدمة في المدرجات':'العودة إلى الملعب';if(ms>=28000&&ms<39500)label='إعادة · '+label;result.hidden=!(ms>=3000&&ms<5200);
 }

 if(sound===R120_COUNTER){
  const counter=sound===R120_COUNTER,t=Math.min(ms,reveal);
  const times=counter?[0,900,1750,2400,3100,4000,5500,7200,7950]:[0,2500,4500,6500,8500,10300,12150,12600];
  const A=counter?[
   [[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250]],
   [[145,150],[155,150],[175,150],[195,150],[225,150],[265,150],[335,155],[425,165],[445,165]],
   [[150,320],[165,320],[185,320],[210,320],[240,320],[285,320],[365,320],[450,315],[470,315]],
   [[190,390],[215,390],[245,390],[265,385],[300,380],[350,375],[430,365],[510,350],[530,350]],
   [[210,100],[235,100],[265,100],[285,105],[320,105],[365,110],[440,120],[530,125],[550,125]],
   [[230,195],[245,190],[270,185],[300,185],[330,180],[375,180],[455,175],[545,180],[565,180]],
   [[240,340],[260,340],[280,340],[310,340],[345,335],[390,330],[480,325],[560,320],[580,320]],
   [[300,95],[325,95],[350,95],[375,95],[410,100],[455,105],[535,105],[625,110],[645,110]],
   [[320,365],[340,365],[365,365],[395,365],[430,365],[480,365],[560,360],[650,350],[670,350]],
   [[360,155],[380,150],[405,145],[430,145],[465,140],[510,140],[590,145],[675,155],[695,155]],
   [[145,250],[215,250],[295,248],[360,247],[430,244],[520,242],[665,245],[820,245],[843,245]]
  ]:[[[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250]],...[[220,90],[220,200],[220,310],[220,420],[380,120],[380,380],[490,250],[700,250],[805,390],[815,205]].map(([x,y],i)=>i===4?[[380,120],[500,115],[635,115],[755,115],[755,115],[755,115],[780,125],[790,135]]:i===6?[[x,y],[570,250],[650,250],[665,250],[680,250],[700,250],[710,250],[715,250]]:i===7?[[x,y],[735,250],[755,250],[760,250],[765,250],[780,250],[790,250],[795,250]]:i===8?[[x,y],[810,390],[830,390],[850,390],[875,380],[880,370],[880,370],[880,370]]:i===9?[[x,y],[820,205],[830,210],[840,215],[850,220],[855,225],[865,230],[870,230]]:times.map((_,j)=>[x+j*17,y]))];
  const D=counter?[
   [[265,65],[285,65],[315,65],[340,70],[375,75],[415,80],[490,90],[570,100],[590,100]],
   [[210,175],[245,175],[285,175],[325,170],[365,165],[420,160],[500,160],[585,165],[605,165]],
   [[215,345],[245,345],[285,345],[325,345],[365,340],[420,340],[500,335],[590,330],[610,330]],
   [[345,85],[365,85],[395,85],[425,85],[455,85],[500,90],[575,95],[650,100],[670,100]],
   [[350,415],[370,410],[400,405],[430,400],[460,395],[510,390],[585,385],[660,380],[680,380]],
   [[405,125],[430,125],[455,125],[480,125],[510,125],[555,130],[630,135],[715,140],[735,145]],
   [[410,375],[430,375],[455,375],[480,375],[515,375],[560,375],[635,370],[720,365],[740,360]],
   [[470,180],[490,178],[520,175],[545,170],[570,165],[620,160],[695,165],[765,170],[780,175]],
   [[475,315],[495,315],[525,315],[550,315],[580,315],[625,315],[700,310],[775,310],[790,310]],
   [[115,278],[172,278],[244,278],[310,277],[380,276],[467,275],[611,274],[775,270],[800,270]]
  ]:[[[570,205],[620,205],[680,205],[710,210],[735,210],[770,210],[810,210],[820,210]],[[570,295],[620,295],[680,295],[710,290],[735,290],[770,290],[810,290],[820,290]],[[620,90],[660,95],[700,100],[740,110],[770,120],[800,130],[830,140],[835,140]],[[620,410],[660,405],[700,400],[740,390],[770,380],[800,370],[830,360],[835,360]],...[[740,170],[750,330],[800,180],[800,320],[440,140],[440,360]].map(([x,y])=>times.map((_,j)=>[Math.min(865,x+j*9),y]))];
  const at=r=>r124At(r.map((p,i)=>[times[i],...p]),t);
  squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>reveal&&(i>6||(!counter&&i===5))){const f=smooth((ms-reveal-i*65)/3500);x=lerp(x,880+i*2,f);y=lerp(y,420+(i-8)*10,f);}place(e,x,y);});
  opp29.forEach((e,i)=>place(e,...at(D[i])));
  place(keeper,counter?895-45*smooth((t-5800)/(shot-5800)):895,250+(counter?12*smooth((t-6500)/700):0)+35*smooth((t-shot+80)/(reveal-shot+80)));
if(counter){
   if(t<shot){const q=at(A[10]);const stride=Math.sin(Math.PI*2*t/420)*3*Math.sin(Math.PI*clamp(t/shot));bx=q[0]+10+stride;by=q[1]+3;}
   else {[bx,by]=r124At([[shot,830,248],[reveal,916,215]],t);}
  }else{
   // Keep possession attached to the actual player, including the left-edge crosser (squad slot 5).
   const foot=(i,u)=>{const [x,y]=r124At(A[i].map((p,k)=>[times[k],...p]),u);return [x+9,y+3];};
   const fly=(a,b,u,v,arc=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-arc*Math.sin(Math.PI*f)];};
   if(t<4500)[bx,by]=foot(7,t);
   else if(t<6500)[bx,by]=fly(foot(7,4500),foot(8,6500),4500,6500);
   else if(t<8500)[bx,by]=fly(foot(8,6500),foot(5,8500),6500,8500,30);
   else if(t<10300)[bx,by]=foot(5,t);
   else if(t<shot)[bx,by]=fly(foot(5,10300),foot(10,shot),10300,shot,30);
   else [bx,by]=fly(foot(10,shot),[916,225],shot,reveal);
  }
  if(ms>=reveal)bx=lerp(916,925,smooth((ms-reveal)/160));
  label=ms>=reveal?'هدف!':counter?(t<3100?'ألفاريز ينطلق من منطقة جزائه':t<5800?'انفراد من منتصف الملعب · المدافع يطارده':t<shot?'ألفاريز في مواجهة الحارس':'التسديدة!'):(t<4500?'ماتا يقود الهجمة':t<6500?'تمريرة إلى دروغبا':t<8500?'دروغبا يحول الكرة إلى اليسار':t<10300?'استلام عند خط منطقة الجزاء':t<shot?'عرضية من اليسار إلى داخل المنطقة':'التسديدة!');
 }
  if(tieSound){
  // R187: faster Mata runs; immediate first-time Lino volley cross.
  const t=Math.min(ms,reveal),times=[0,1800,3600,5000,6500,8200,9800,10800,11500,12150,12600];
  // Slots: 7 = other box attacker, 8 = Drogba, 9 = Lino, 10 = Mata (selected scorer).
  const A=[
   [[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250],[65,250]],
   [[230,85],[250,85],[275,85],[300,85],[325,85],[350,85],[375,85],[390,85],[400,85],[408,85],[415,85]],
   [[245,190],[265,190],[290,190],[320,190],[350,190],[380,190],[410,190],[430,190],[442,190],[450,190],[460,190]],
   [[245,310],[265,310],[290,310],[320,310],[350,310],[380,310],[410,310],[430,310],[442,310],[450,310],[460,310]],
   [[230,420],[250,420],[275,420],[300,420],[325,420],[350,420],[375,420],[390,420],[400,420],[408,420],[415,420]],
   [[390,100],[430,100],[480,100],[525,105],[575,110],[615,100],[650,85],[675,78],[690,75],[700,75],[708,75]],
   [[390,260],[420,260],[470,260],[515,260],[565,260],[610,280],[650,290],[675,290],[690,290],[700,290],[710,290]],
   [[665,225],[700,230],[740,235],[780,245],[813,250],[841,252],[859,253],[872,254],[880,255],[887,260],[891,265]],
   [[640,90],[670,92],[705,100],[735,115],[756,130],[760,132],[762,128],[766,123],[770,119],[774,115],[777,113]],
   [[665,407],[695,401],[735,390],[770,373],[810,352],[845,335],[875,320],[882,316],[886,310],[889,306],[891,302]],
   [[480,380],[580,333],[680,268],[714,225],[704,185],[730,151],[757,141],[779,147],[805,163],[872,220],[883,224]]
  ];
  const D=[
   [[535,344],[590,316],[650,280],[705,267],[730,252],[755,220],[778,204],[805,205],[824,207],[843,210],[850,213]],
   [[675,144],[706,148],[730,153],[751,160],[777,165],[785,169],[790,182],[801,190],[813,195],[827,198],[832,200]],
   [[740,365],[765,360],[790,350],[810,338],[833,328],[855,294],[865,280],[875,281],[879,279],[882,282],[885,284]],
   [[755,215],[775,218],[795,220],[815,224],[838,224],[850,220],[858,220],[865,235],[870,240],[879,242],[883,243]],
   ...[[520,85],[530,175],[520,435],[590,245],[630,100],[650,395]].map(([x,y])=>times.map((_,i)=>[Math.min(835,x+i*19),y]))
  ];
  const at=(r,u=t)=>r124At(r.map((p,i)=>[times[i],...p]),u);
  const foot=(i,u)=>{const [x,y]=at(A[i],u);return [x+9,y+3];};
  const fly=(a,b,u,v,arc=0)=>{const f=clamp((t-u)/(v-u));return [lerp(a[0],b[0],f),lerp(a[1],b[1],f)-arc*Math.sin(Math.PI*f)];};
  squad29.forEach((e,i)=>{let [x,y]=at(A[i]);if(ms>reveal&&i>=7){const f=smooth((ms-reveal-(10-i)*100)/3500);x=lerp(x,880+i*2,f);y=lerp(y,420+(i-8)*15,f);}place(e,x,y);});
  opp29.forEach((e,i)=>place(e,...at(D[i])));
  place(keeper,895,250-20*smooth((t-5800)/1700)+54*smooth((t-10000)/1800)-44*smooth((t-11800)/(reveal-11800)));
  const mataPass=4300,drogbaReceive=5800,drogbaCross=10000,linoVolley=11800;
  if(t<mataPass)[bx,by]=foot(10,t);
  else if(t<drogbaReceive)[bx,by]=fly(foot(10,mataPass),foot(8,drogbaReceive),mataPass,drogbaReceive,8);
  else if(t<drogbaCross)[bx,by]=foot(8,t);
  else if(t<linoVolley)[bx,by]=fly(foot(8,drogbaCross),foot(9,linoVolley),drogbaCross,linoVolley,28);
  else if(t<shot)[bx,by]=fly(foot(9,linoVolley),foot(10,shot),linoVolley,shot,8);
  else [bx,by]=fly(foot(10,shot),[916,205],shot,reveal);
  if(ms>=reveal)bx=lerp(916,925,smooth((ms-reveal)/160));
  label=ms>=reveal?'هدف ماتا!':t<3600?'ماتا ينطلق بسرعة من اليمين نحو عمق الملعب':t<mataPass?'ماتا يخترق منتصف ملعب الخصم':t<drogbaReceive?'ماتا يناول دروغبا عند الطرف الأيسر للمنطقة':t<drogbaCross?'ماتا يتحرك خلف دروغبا لفتح زاوية تمرير':t<linoVolley?'عرضية دروغبا نحو لينو · ماتا يندفع من الجانب':t<shot?'لينو يعرضها على الطاير بلمسة واحدة':'ماتا ينهي الهجمة!';
 }
 if(torres67){
  const t=r225Time(ms),f=r225Frame(t),sign=idx===0?1:-1,rp=ms>=25900;
  const place67=(e,x,y)=>{
   e._r117pos=null;
   e.setAttribute('transform','translate('+mirror(x).toFixed(2)+' '+(y+5).toFixed(2)+') scale(.59)');
  };
  const u=t<shot-250?t:t<reveal?Math.min(20790,20500+t-shot):20801+t-reveal;
  squad29.forEach((e,i)=>{
   place67(e,...f.A[i]);
   r187Pose(e,i===10?u:i===9&&t<900?19900+t-520:t<reveal?t+i*97:20801+(t-reveal)*.6,idx,i===10?'scorer':i===0?'ownKeeper':i===9&&t<900?'jesus':'team');
  });
  const focus=squad29[10];
  if(!focus._name67){
   const tag=svg('g',{'pointer-events':'none',transform:'translate(0 11) scale(1.45)'}),txt=svg('text',{x:0,y:-40,'text-anchor':'middle','font-size':12,'font-weight':700,fill:'white',direction:'rtl'});
   txt.textContent='توريس ٩';
   tag.append(svg('rect',{x:-33,y:-54,width:66,height:19,rx:6,fill:'#102235',stroke:'#ffe18a','stroke-width':1}),txt,svg('path',{d:'M-4 -34H4L0 -29Z',fill:'#ffe18a'}));
   focus.append(tag);focus._name67=tag;focus.parentNode.append(focus);
  }
  focus._name67.setAttribute('transform','translate('+(-sign*56*smooth((t-7260)/650)*(1-smooth((t-8540)/470)))+' 11) scale(1.45)');
  focus._name67.setAttribute('opacity',String(smooth((t-4800)/400)*(1-smooth((t-reveal-300)/480))));
  opp29.forEach((e,i)=>{
   place67(e,...f.D[i]);r187Pose(e,t<reveal?t+80*i:20900+t-reveal,idx,t>=reveal?'varane':'defender');
   if(i===9&&t>10800)e.querySelector('.r56-body').setAttribute('transform','translate(0 12) rotate('+(-84*sign*smooth((t-10800)/570))+')');
  });
  place67(keeper,...f.k);r187Pose(keeper,t<reveal?t:20900+t-reveal,idx,t<reveal?'keeper':'varane');
  const dive67=smooth((t-8120)/430)*(1-smooth((t-8780)/680));
  if(dive67>0){
   const b=keeper.querySelector('.r56-body');
   b.setAttribute('transform','translate(0 '+10*dive67+') rotate('+(-64*sign*dive67)+')');
   b.children[4].setAttribute('d','M-9 -8L-19 -14L-24 -19 M9 -8L19 -14L24 -19');
  }
  if(t>=reveal)impactY=239;[bx,by]=f.ball;label=(rp?'إعادة · ':'')+f.label;
  if(ms>=reveal+1900)result.hidden=true;
 }
 if(kdb66){const f=r189Frame(ms);squad29.forEach((e,i)=>{place(e,...f.A[i]);r189Pose(e,ms,idx,i);});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);[bx,by]=f.ball;label=f.label;if(ms>=20900)result.hidden=true;}
 if(son65){const t=r188Time(ms),f=r188Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);r187Pose(e,r188OldTime(t)+6000,idx,i===0?'ownKeeper':i===10?'scorer':'team');});opp29.forEach((e,i)=>{place(e,...f.D[i]);r187Pose(e,r188OldTime(t)+6000,idx,i===0?'varane':'defender');});place(keeper,...f.k);r187Pose(keeper,r188OldTime(t)+6000,idx,'line');[bx,by]=f.ball;label=f.label;if(ms>=19400)result.hidden=true;}
 if(sterling64){const rp=ms>=43875,t=r187Time(ms),f=r187Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);r187Pose(e,t,idx,i===0?'ownKeeper':i===10?'scorer':i===9?'jesus':'team');});opp29.forEach((e,i)=>{place(e,...f.D[i]);r187Pose(e,t,idx,i===2?'varane':i===1?'line':'defender');});place(keeper,...f.k);r187Pose(keeper,t,idx,'keeper');[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(dembele63){const rp=ms>=32367,t=r186Time(ms),f=r186Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);r186Pose(e,t,idx,i===0?'ownKeeper':i===10?'scorer':'team');});opp29.forEach((e,i)=>{place(e,...f.D[i]);r186Pose(e,t,idx,i===9?'tackler':'defender');});place(keeper,...f.k);r186Pose(keeper,t,idx,'keeper');[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(diaz62){const rp=ms>=18000,t=r185Time(ms),f=r185Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i>0)r185Pose(e,t,idx,i===10?'scorer':i===8?'jota':'team');});opp29.forEach((e,i)=>{place(e,...f.D[i]);r185Pose(e,t,idx,i===6?'duel':'defender');});place(keeper,...f.k);r185Pose(keeper,t,idx,'keeper');[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(kane61){const rp=ms>=34333,t=r184Time(ms),f=r184Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i>0)r184Pose(e,t,idx,i===10?'scorer':i===8?'foden':i===7?'bellingham':'team');});opp29.forEach((e,i)=>{place(e,...f.D[i]);r184Pose(e,t,idx,'defender');});place(keeper,...f.k);r184Pose(keeper,t,idx,'keeper');[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(osimhen60){const rp=ms>=42500,t=r183Time(ms),f=r183Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i>0)r183Pose(e,t,idx,i===10?'scorer':i===7?'crosser':i===6?'tackled':'team');});opp29.forEach((e,i)=>{place(e,...f.D[i]);r183Pose(e,t,idx,i===4?'marker':i===7?'tackler':'defender');});place(keeper,...f.k);r183Pose(keeper,t,idx,'keeper');[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(ronheader59){const rp=ms>=19000,t=r182Time(ms),f=r182Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i>0)r182Pose(e,t,idx,i===10?'scorer':i===7?'crosser':'team');});opp29.forEach((e,i)=>{place(e,...f.D[i]);r182Pose(e,t,idx,i===4?'marker':'defender');});place(keeper,...f.k);r182Pose(keeper,t,idx,'keeper');[bx,by]=f.ball;label=rp?'إعادة بطيئة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(barshot58){const rp=ms>=34000,t=r181Time(ms),f=r181Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i>0)r181Pose(e,t,idx,i===10?'scorer':'team');});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);r181Pose(keeper,t,idx,'keeper');[bx,by]=f.ball;label=rp?'إعادة بطيئة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(richarlison57){const rp=ms>=48867,t=r180Time(ms),f=r180Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i>0)r180Pose(e,t,idx,i===9?'vinicius':i===10?'scorer':'team');});opp29.forEach((e,i)=>{place(e,...f.D[i]);if(i===9){const body=e.querySelector('.r56-body'),slide=65*smooth((t-10300)/350)*(1-smooth((t-12200)/850));if(body)body.setAttribute('transform',`rotate(${(idx===0?1:-1)*slide})`);}});place(keeper,...f.k);r180Pose(keeper,t,idx,'keeper');[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(suarez56){const rp=ms>=18000,t=r179Time(ms),f=r179Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10)r179Pose(e,t,idx);});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);const body=keeper.querySelector('.r56-body'),dive=78*smooth((t-5200)/600)*(1-smooth((t-7800)/1200));if(body)body.setAttribute('transform',`rotate(${idx===0?-dive:dive})`);[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2500)result.hidden=true;}
 if(robben55){const rp=ms>=37000,t=r178Time(ms),f=r178Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10)r178Pose(e,t,idx);});opp29.forEach((e,i)=>{place(e,...f.D[i]);if(i===9){const body=e.querySelector('.r56-body');const slide=smooth((t-13900)/300)*(1-smooth((t-14800)/700));if(body)body.setAttribute('transform',`rotate(${(idx===0?1:-1)*-62*slide})`);}});place(keeper,...f.k);r178Pose(keeper,t,idx,true);[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2600)result.hidden=true;}
 if(scholes54){const rp=ms>=27000,t=r177Time(ms),f=r177Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10)r177Pose(e,t,idx);});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);const dive=75*smooth((t-shot-120)/480)*(1-smooth((t-12400)/1300));const body=keeper.querySelector('.r56-body');if(body)body.setAttribute('transform',`rotate(${idx===0?-dive:dive})`);[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(rp||ms>=reveal+2600)result.hidden=true;}
 if(benzema53){const rp=ms>=48667,t=r176Time(ms),f=r176Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10)r176Pose(e,t,idx,attackColor);});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);r176Pose(keeper,t,idx,defColor,true);[bx,by]=f.ball;label=rp?'إعادة بطيئة · '+f.label:f.label;if(rp||ms>=reveal+2600)result.hidden=true;}
 if(ayala52){const rp=ms>=49650,t=r175Time(ms),f=r175Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10)r175Pose(e,t,idx,attackColor);});opp29.forEach((e,i)=>{place(e,...f.D[i]);const body=e.querySelector('.r56-body');if(body&&i<5){const jump=t>=6500&&t<7450?Math.sin(Math.PI*clamp((t-6500)/950))*8:0;body.setAttribute('transform',`translate(0 ${-jump})`);}});place(keeper,...f.k);if(t>=6700&&t<8400){const tilt=55*smooth((t-6700)/600)*(1-smooth((t-7600)/800));keeper.setAttribute('transform',`translate(${mirror(f.k[0])} ${f.k[1]}) rotate(${idx===0?-tilt:tilt})`);keeper._r117pos=null;}[bx,by]=f.ball;label=rp?'إعادة بطيئة · '+f.label:f.label;if(rp||ms>=reveal+2600)result.hidden=true;}
 if(valverde51){const rp=ms>=40000,t=r174Time(ms),f=r174Frame(t);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10)r174Pose(e,t,idx,attackColor);});opp29.forEach((e,i)=>{place(e,...f.D[i]);const body=e.querySelector('.r56-body');if(body&&i<4){const j=t>=shot-100&&t<shot+650?Math.sin(Math.PI*clamp((t-shot+100)/750))*13:0;body.setAttribute('transform',`translate(0 ${-j})`);}});place(keeper,...f.k);if(t>=shot+180&&t<4000){const tilt=78*smooth((t-shot-180)/500)*(1-smooth((t-2900)/1100));keeper.setAttribute('transform',`translate(${mirror(f.k[0])} ${f.k[1]}) rotate(${idx===0?-tilt:tilt})`);keeper._r117pos=null;}[bx,by]=f.ball;label=rp?'إعادة بطيئة · '+f.label:f.label;if(rp||ms>=reveal+2600)result.hidden=true;}
 if(giroud50){const rp=ms>=48500,t50=r173Time(ms),f=r173Frame(t50);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10){r173Pose(e,t50,idx,attackColor);let arms=e.querySelector('.r173-arms');if(!arms){arms=svg('path',{class:'r173-arms',d:'M-8 -5 L-24 -12 M8 -5 L24 -12',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('opacity',!rp&&ms>=28200&&ms<33200?'1':'0');}});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);if(t50>=shot+100&&t50<reveal+1500){const tilt=75*smooth((t50-shot-100)/520);keeper.setAttribute('transform',`translate(${mirror(f.k[0])} ${f.k[1]}) rotate(${idx===0?tilt:-tilt})`);keeper._r117pos=null;}[bx,by]=f.ball;label=rp?'إعادة بطيئة · '+f.label:f.label;if(ms>=reveal+2600)result.hidden=true;}
 if(rooney49){const rp=ms>=29800,t49=r172Time(ms),f=r172Frame(t49);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10){const body=e.querySelector('.r56-body');if(body)body.setAttribute('transform',t49>=4400&&t49<5000?`rotate(${(idx===0?1:-1)*(-16*Math.sin(Math.PI*clamp((t49-4400)/600)))})`:'');let arms=e.querySelector('.r172-arms');if(!arms){arms=svg('path',{class:'r172-arms',d:'M-8 -5 L-23 -15 M8 -5 L23 -15',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('opacity',!rp&&ms>=reveal+500?'1':'0');}});opp29.forEach((e,i)=>{place(e,...f.D[i]);if(i===6&&t49>=3500&&t49<4400){const [x,y]=f.D[i];e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(${(idx===0?1:-1)*(-65*Math.sin(Math.PI*clamp((t49-3500)/900)))})`);e._r117pos=null;}});place(keeper,...f.k);if(t49>=6700&&t49<8200){const tilt=70*smooth((t49-6700)/500);keeper.setAttribute('transform',`translate(${mirror(f.k[0])} ${f.k[1]}) rotate(${idx===0?tilt:-tilt})`);keeper._r117pos=null;}[bx,by]=f.ball;label=rp?'إعادة · '+f.label:f.label;if(ms>=reveal+2300)result.hidden=true;}
 if(suarez48){const rp=ms>=19500,t48=r171Time(ms),f=r171Frame(t48);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10){r171Pose(e,t48,idx,attackColor);let arms=e.querySelector('.r171-arms');if(!arms){arms=svg('path',{class:'r171-arms',d:'M-8 -5 L-23 -13 M8 -5 L23 -13',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('opacity',!rp&&ms>=reveal+650?'1':'0');}});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);if(t48>=shot+120&&t48<reveal+1100){const tilt=72*smooth((t48-shot-120)/520);keeper.setAttribute('transform',`translate(${mirror(f.k[0])} ${f.k[1]}) rotate(${idx===0?tilt:-tilt})`);keeper._r117pos=null;}[bx,by]=f.ball;label=rp?'إعادة بطيئة · '+f.label:f.label;if(ms>=reveal+2400)result.hidden=true;}
 if(bale47){const replay47=ms>=41000,t47=replay47?lerp(26300,reveal+550,clamp((ms-41000)/(duration-41000))):ms,f=r170Frame(t47);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10){r170Pose(e,t47,idx,attackColor);let arms=e.querySelector('.r170-arms');if(!arms){arms=svg('path',{class:'r170-arms',d:'M-8 -5 L-24 -10 M8 -5 L24 -10',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('opacity',!replay47&&ms>=30300&&ms<33500?'1':'0');}});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);if(t47>=shot+100&&t47<reveal+1700){const tilt=80*smooth((t47-shot-100)/600);keeper.setAttribute('transform',`translate(${mirror(f.k[0])} ${f.k[1]}) rotate(${idx===0?tilt:-tilt})`);keeper._r117pos=null;}[bx,by]=f.ball;label=replay47?'إعادة بطيئة · '+f.label:f.label;if(ms>=reveal+2500)result.hidden=true;}
 if(ronaldo46){const replay46=ms>=24000,t46=replay46?lerp(5400,reveal+900,clamp((ms-24000)/6000)):ms,f=r169Frame(t46);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10){let arms=e.querySelector('.r169-arms');if(!arms){arms=svg('path',{class:'r169-arms',d:'M-8 -5 L-22 -16 M8 -5 L22 -16',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('opacity',!replay46&&ms>=reveal+500&&ms<16000?'1':'0');}});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);if(t46>=8000&&t46<reveal+1600){const tilt=75*smooth((t46-8000)/650);keeper.setAttribute('transform',`translate(${mirror(f.k[0])} ${f.k[1]}) rotate(${idx===0?tilt:-tilt})`);keeper._r117pos=null;}[bx,by]=f.ball;label=replay46?'إعادة · '+f.label:f.label;if(ms>=reveal+2500)result.hidden=true;}
 if(wilshere45){const f=r168Frame(ms);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10){let arms=e.querySelector('.r168-arms');if(!arms){arms=svg('path',{class:'r168-arms',d:'M-8 -5 L-22 -19 M8 -5 L22 -19',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('opacity',ms>=reveal+500?'1':'0');}});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);[bx,by]=f.ball;label=f.label;if(ms>=reveal+2500)result.hidden=true;}
 if(hazard44){const f=r167Frame(ms);squad29.forEach((e,i)=>{place(e,...f.A[i]);if(i===10){let arms=e.querySelector('.r167-arms');if(!arms){arms=svg('path',{class:'r167-arms',d:'M-9 -7 L-24 -13 M9 -7 L24 -13',fill:'none',stroke:attackColor,'stroke-width':5,'stroke-linecap':'round'});e.append(arms);}arms.setAttribute('opacity',ms>=reveal+1700&&ms<28500?'1':'0');if(ms>=24200&&ms<25800){const [x,y]=f.A[i];e.setAttribute('transform',`translate(${mirror(x)} ${y}) rotate(${idx===0?-22:22})`);e._r117pos=null;}}});opp29.forEach((e,i)=>place(e,...f.D[i]));place(keeper,...f.k);if(ms>=reveal&&ms<reveal+1800){keeper.setAttribute('transform',`translate(${mirror(f.k[0])} ${f.k[1]}) rotate(${idx===0?70:-70})`);keeper._r117pos=null;}[bx,by]=f.ball;label=f.label;if(ms>=reveal+2500)result.hidden=true;}
  if(!torres67&&!free20&&correct){const gt=localGoalTime(ms);if(gt>=0&&gt<1500&&bx>=910){impactY=clamp(by/500)*500;const u=gt;bx+=8*Math.exp(-u/400)*Math.sin(u/95);by+=5*Math.exp(-u/420)*Math.sin(u/80)+8*(1-Math.exp(-u/550));}}
  if(extraReplay){result.hidden=true;label='إعادة · '+label;}
  if(torres67){ballNode._r117pos=null;ballNode.setAttribute('transform','translate('+mirror(bx)+' '+by+') scale(.72)');}else place(ballNode,bx,by);if(crowd45){crowd45.draw(osimhen60?(liveMs>=31000&&liveMs<34000?15000+(liveMs-31000)*1.3:liveMs>=40000&&liveMs<42000?15000+(liveMs-40000)*1.9:0):ronheader59?(liveMs>=16500&&liveMs<18500?15000+(liveMs-16500)*1.99:0):barshot58?(liveMs>=14000&&liveMs<16000?15000+(liveMs-14000)*1.99:liveMs>=25000&&liveMs<27000?15000+(liveMs-25000)*1.99:0):richarlison57?(liveMs>=24500&&liveMs<28000?15000+liveMs-24500:0):suarez56?(liveMs>=15000&&liveMs<18000?15000+liveMs-15000:0):robben55?(liveMs>=16000&&liveMs<18000?15000+(liveMs-16000)*1.99:0):scholes54?(liveMs>=23000&&liveMs<27000?15000+liveMs-23000:0):benzema53?(liveMs>=33000&&liveMs<39000?15000+(liveMs-33000)*.65:0):ayala52?(liveMs>=35000&&liveMs<39000?15000+liveMs-35000:0):valverde51?(liveMs>=15000&&liveMs<23000?15000+(liveMs-15000)*.49:0):giroud50?liveMs-21000:rooney49?liveMs-2000:suarez48?liveMs-500:bale47?liveMs-20000:ronaldo46?liveMs-1000:liveMs);if(osimhen60?(liveMs>=31000&&liveMs<34000||liveMs>=40000&&liveMs<42000):ronheader59?(liveMs>=16500&&liveMs<18500):barshot58?(liveMs>=14000&&liveMs<16000||liveMs>=25000&&liveMs<27000):richarlison57?liveMs>=24500&&liveMs<28000:suarez56?liveMs>=15000&&liveMs<18000:robben55?liveMs>=16000&&liveMs<18000:scholes54?liveMs>=23000&&liveMs<27000:benzema53?liveMs>=33000&&liveMs<39000:ayala52?liveMs>=35000&&liveMs<39000:valverde51?liveMs>=15000&&liveMs<23000:giroud50?liveMs>=36000&&liveMs<40000:rooney49?liveMs>=17000&&liveMs<21000:suarez48?liveMs>=15500&&liveMs<19500:bale47?liveMs>=35000&&liveMs<39000:ronaldo46?liveMs>=16000&&liveMs<20000:liveMs>=15000){label='فرحة جماهير '+names[idx];result.hidden=true;}}const pct=Math.floor(1000*clamp(liveMs/duration))/10;if(pct!==lastProgress){progress.style.transform=`scaleX(${pct/100})`;lastProgress=pct;}const time='00:'+String(Math.min(Math.floor(duration/1000),Math.floor(liveMs/1000))).padStart(2,'0');if(time!==lastClock){clock.textContent=time;lastClock=time;}camera(ms,bx,by);if(crowd45&&(osimhen60?(liveMs>=31000&&liveMs<34000||liveMs>=40000&&liveMs<42000):ronheader59?(liveMs>=16500&&liveMs<18500):barshot58?(liveMs>=14000&&liveMs<16000||liveMs>=25000&&liveMs<27000):richarlison57?liveMs>=24500&&liveMs<28000:suarez56?liveMs>=15000&&liveMs<18000:robben55?liveMs>=16000&&liveMs<18000:scholes54?liveMs>=23000&&liveMs<27000:benzema53?liveMs>=33000&&liveMs<39000:ayala52?liveMs>=35000&&liveMs<39000:valverde51?liveMs>=15000&&liveMs<23000:giroud50?liveMs>=36000&&liveMs<40000:rooney49?liveMs>=17000&&liveMs<21000:suarez48?liveMs>=15500&&liveMs<19500:bale47?liveMs>=35000&&liveMs<39000:ronaldo46?liveMs>=16000&&liveMs<20000:liveMs>=15000))cameraLabel.textContent='كاميرا المدرجات · احتفال الجمهور';
 const crowd160=E('r160Crowd');
 if(crowd160){const active=(return18||return19||free20||return21||return22||header23||bike24||ron25||counter26||header27||long28||tiki29||jude30||free31||equal13||equal14||equal15||equal16||equal17||lead8Sound||lead9Sound||comfortSound||tikiSound||lead12Sound||tieSound||leadSound||winSound||sound===R120_COUNTER)&&liveMs>=reveal+(lead9Sound||tikiSound?700:4000)&&liveMs<((return18||return19||free20||return21||return22||header23||bike24||ron25||counter26||header27||long28||tiki29||jude30||free31)?Math.min(reveal+14500,duration-5000):winSound?32000:leadSound?18000:lead9Sound?11000:tikiSound?15000:lead12Sound?29000:duration-replayLength);crowd160.hidden=!active;
 if(active){const phase=Math.floor(Math.max(0,liveMs-reveal-(lead9Sound||tikiSound?700:4000))/3500)%3;const key=String(idx)+':'+phase+':'+attackColor+':'+defColor;if(crowd160.dataset.key!==key){crowd160.dataset.key=key;crowd160.style.setProperty('--fan',phase===1?defColor:attackColor);crowd160.classList.toggle('sad',phase===1);crowd160.classList.toggle('bench',phase===2);crowd160.querySelector('strong').textContent=phase===1?'حسرة جماهير الخصم':phase===2?'فرحة الدكة والمدرب':winSound?'جنون المدرجات · لحظة الحسم':(tieSound||equal13||equal14||equal15||equal16||equal17)?'الجماهير تشعل المدرجات · التعادل':'فرحة جماهير الفريق المسجل';}cameraLabel.textContent=crowd160.querySelector('strong').textContent;}}

 if(!torres67&&ms-lastTrail>=85){lastTrail=ms;const xy=[mirror(bx),by];if(!lastBall||Math.hypot(xy[0]-lastBall[0],xy[1]-lastBall[1])>2){trail.push(xy);if(trail.length>4)trail.shift();lastBall=xy;}else trail.shift();trailLines.forEach((line,k)=>{const j=k+1;if((winSound?winTime:leadSound?r128Moment(ms):ms)>=reveal||j>=trail.length){if(line._visible){line.setAttribute('opacity','0');line._visible=false;}return;}line._visible=true;line.setAttribute('x1',trail[j-1][0]);line.setAttribute('y1',trail[j-1][1]);line.setAttribute('x2',trail[j][0]);line.setAttribute('y2',trail[j][1]);line.setAttribute('stroke-width',1+j*.45);line.setAttribute('opacity',j/trail.length*.65);});}

 if(isVar&&ms>=10800&&ms<13000){if(!lastReplay){replay.hidden=false;caption.classList.add('r111-var');lastReplay=true;}label='VAR · مراجعة خط المرمى';const f=clamp((ms-10950)/1450);replayBall.setAttribute('cx',String(92+100*f));replayBall.setAttribute('cy',String(78+6*Math.sin(Math.PI*f)));}else if(lastReplay){replay.hidden=true;caption.classList.remove('r111-var');lastReplay=false;}
 if(label!==prevCaption){put('r110Caption',label);prevCaption=label;}
 if(ms>=(isVar?13000:reveal)&&!shown){shown=true;put('r110ResultTitle',correct?((return22||return21||free20||return18||return19)?'الأمل عاد!':(equal13||equal14||equal15||equal16||equal17)?'هدف التعادل!':winSound?'هدف الحسم!':isVar?'VAR · الهدف صحيح!':'هدف!'):'ضاعت الفرصة');put('r110ResultName',correct?(selected.fin||names[idx]):wrong?names[idx]:'لا أحد');put('r110ResultDetail',correct?names[idx]+' · +600 نقطة · '+(isVar?'هدف الحسم':(comebackSound||return22||return21||free20||return18||return19)?(Number(scores[other])-Number(scores[idx])-600===0?'هدف التعادل':'تقليص الفارق إلى '+(Number(scores[other])-Number(scores[idx])-600)+' نقطة'):type.title):wrong?'الفرصة للفريق الآخر':'لا تُحتسب نقاط');if(correct)put(idx===0?'r110Score1':'r110Score2',Number(scores[idx])+600);const result=E('r110Result');result.classList.add(correct?'r113-goal':'r113-miss');put('r113ResultKicker',correct?(winSound?'MATCH WINNER / 600 POINTS':isVar?'VAR • GOAL CONFIRMED':'GOAL / 600 POINTS'):'MATCH MOMENT');if(correct){const sparks=E('r113Sparks');for(let i=0;i<(winSound||return18?36:9);i++){const dot=document.createElement('i');dot.style.setProperty('--x',(7+(i*37)%86)+'%');dot.style.setProperty('--y',(9+(i*29)%82)+'%');dot.style.setProperty('--d',((i%7)*.13)+'s');dot.style.setProperty('--r',((i*43)%180)+'deg');sparks.append(dot);}}result.hidden=false;}
 };
 // Store the one-use marker in the match statistics, including when skipping the scene.
 if(isVar){matchStats.r111Var=true;}
 const soundButton=E('r112Sound');soundButton.hidden=true;
 let lastVisual=0,started=false,silent=false,lastAudio=0,lastAdvance=0,media=null,lastFrame=0,audioAnchor=0,anchorAt=0;
 const step=now=>{if(done)return;try{
 const dt=lastFrame?Math.max(0,now-lastFrame):0;lastFrame=now;
 let ms=Math.max(0,now-start);
 if((counter32||counter33||error34||vardy35||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01)&&media){ms=media.currentTime*1000;if(media.ended){render(duration);finish();return;}}else if(media&&!silent){const raw=media.currentTime*1000;
 if(raw>lastAudio+1){lastAudio=raw;lastAdvance=now;audioAnchor=raw;anchorAt=now;}
 if((sound===R120_COUNTER||tieSound||doue43||hazard44||wilshere45||ronaldo46||bale47||suarez48||rooney49||giroud50||valverde51||ayala52||benzema53||scholes54||robben55||suarez56||richarlison57||barshot58||ronheader59||osimhen60||kane61||diaz62||dembele63||sterling64||son65||torres67||kdb66)&&!media.ended&&(!(hazard44||wilshere45||ronaldo46||bale47||suarez48||rooney49||giroud50||valverde51||ayala52||benzema53||scholes54||robben55||suarez56||richarlison57||barshot58||ronheader59||osimhen60||kane61||diaz62||dembele63||sterling64||son65||torres67||kdb66)||now-lastAdvance<=1800)){ms=raw;}
 else if(media.ended||now-lastAdvance>1800){silent=true;start=now-lastVisual;ms=lastVisual;media.pause();soundButton.hidden=false;}
 else {const estimate=audioAnchor+Math.min(180,Math.max(0,now-anchorAt));const predicted=lastVisual+dt;const error=estimate-predicted;ms=Math.max(lastVisual,Math.min(raw+180,predicted+Math.max(-dt*.35,Math.min(dt*.35,error*.12))));if(Math.abs(raw-lastVisual)>750)ms=raw;}
 }
 lastVisual=Math.max(lastVisual,Math.min(ms,duration));if((counter32||counter33||error34||vardy35||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01)&&media)media.volume=lastVisual<18750?0.82+0.16*clamp((lastVisual-8000)/10750):1;render(lastVisual);if(lastVisual>=duration)finish();else raf=requestAnimationFrame(step);
 }catch(e){console.warn('audio frame',e);finish()}};
 const begin=()=>{if(done||started)return;started=true;start=performance.now();lastVisual=0;lastAdvance=start;lastFrame=start;anchorAt=start;audioAnchor=0;render(0);raf=requestAnimationFrame(step);if(!counter32&&!counter33&&!error34&&!vardy35&&!iniesta42&&!aguero41&&!roberto40&&!chadli39&&!moura38&&!mbappe37&&!malcom36&&!mainoo01)watch=setTimeout(finish,duration+10000);};
 if(sound){render(0);soundButton.textContent='تشغيل صوت التعليق';soundButton.hidden=false;
 media=new Audio(mainoo01?'./asset_96f76c61ad22195619c1.mp3':sound.src.trim());media.preload='auto';media.volume=1;media.muted=false;
 let timer=0,attempt=0;
 const fallback=()=>{if(done||started)return;if(counter32||counter33||error34||vardy35||iniesta42||aguero41||roberto40||chadli39||moura38||mbappe37||malcom36||mainoo01){soundButton.hidden=false;return;}silent=true;media.pause();begin();soundButton.hidden=false;};
 const launch=()=>{if(done)return;const token=++attempt;clearTimeout(timer);if(started){try{media.currentTime=lastVisual/1000;}catch(e){}}else{timer=setTimeout(fallback,3500);}
 try{const p=media.play();if(p&&p.catch)p.catch(e=>{if(token!==attempt||done)return;console.warn('commentary playback',e);fallback();soundButton.hidden=false;});}catch(e){fallback();}};
 media.addEventListener('playing',()=>{if(done){media.pause();return;}clearTimeout(timer);if(started&&silent){try{media.currentTime=lastVisual/1000;}catch(e){}}silent=false;lastAdvance=performance.now();lastAudio=media.currentTime*1000;audioAnchor=lastAudio;anchorAt=lastAdvance;soundButton.hidden=true;begin();});
 media.addEventListener('error',()=>{fallback();soundButton.hidden=false;});
 cleanupAudio=()=>{clearTimeout(timer);soundButton.onclick=null;media.pause();media.removeAttribute('src');media.load();};
 soundButton.onclick=launch;launch();
 }else begin();return true;
 }catch(e){console.warn('R111 fallback',e);finish();return true;}
}
window.r128TestGoal=(n)=>{n=Number(n);if(running)return;E('r110Actors').replaceChildren();const scores=n===3||n===10||n===11?[1800,0]:[33,34,35,36,37,12].includes(n)?[600,0]:[4,18,19,20,21,22].includes(n)?[0,1200]:[13,14,15,16,17].includes(n)?[0,600]:[0,0];scene({testGoal:n,outcome:'correct',side:'one',player:3,pts:600,names:['الفريق الأول','الفريق الثاني'],scores,rosters:[['','','',''],['','','','']],attempts:[]},()=>{const panel=E('r128TestPanel');if(panel)panel.hidden=false;});};
// V190: insert into the matching existing group, never at panel level.
function r190SyncGoalTests(){
 const panel=E('r128TestPanel');if(!panel)return;
 const norm=s=>(s||'').replace(/[٠-٩]/g,x=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(x))).trim();
 const number=e=>{const m=(e.getAttribute('onclick')||'').match(/r128TestGoal\s*\(\s*(\d+)/);if(m)return Number(m[1]);if(e.dataset.r189Goal)return Number(e.dataset.r189Goal);const hit=norm(e.textContent).match(/(?:الهدف|هدف)\s*(?:رقم\s*)?(\d+)/)||norm(e.textContent).match(/^(\d+)$/);return hit?Number(hit[1]):0;};
 const buttons=()=>Array.from(panel.querySelectorAll('button,[role="button"],a[onclick]'));
 const groups=Array.from(panel.querySelectorAll('.r132TestGroup'));
 if(!groups.length)return;
 const normal=groups.find(g=>/عادي|مباشر/.test(g.querySelector('h3')?.textContent||''))||groups.find(g=>Array.from(g.querySelectorAll('button')).some(b=>number(b)===32));
 const counterGroup=groups.find(g=>/مرتد/.test(g.querySelector('h3')?.textContent||''))||groups.find(g=>Array.from(g.querySelectorAll('button')).some(b=>number(b)===2));
 const normalGrid=normal?.querySelector('.r132TestButtons'),counterGrid=counterGroup?.querySelector('.r132TestButtons');if(!normalGrid)return;
 for(const entry of R123_SCENES){const m=entry.cue?.src?.match(/roshn_attack_(\d+)\.mp3$/);const n=m?Number(m[1]):0;if(n<43||!['direct','counter'].includes(entry.group))continue;const grid=entry.group==='counter'?counterGrid:normalGrid;if(!grid)continue;
 const all=buttons(),same=all.filter(e=>number(e)===n);let b=same.find(e=>grid.contains(e))||same[0];
 if(!b){const exemplar=grid.querySelector('button');b=document.createElement('button');b.type='button';if(exemplar)b.className=exemplar.className;b.dataset.r189Goal=String(n);b.textContent='الهدف '+n+(n===67?' · توريس – انفراد من المنتصف':n===43?' · دوي – ساقطة':n===44?' · هازارد – مراوغات':n===45?' · ويلشير – تيكي تاكا':n===46?' · رونالدو – صاروخية':n===47?' · بيل – مقصية':n===48?' · سواريز – كعب':n===49?' · روني – من منتصف الملعب':n===50?' · جيرو – العقرب':n===51?' · فالفيردي – فاول صاروخي':n===52?' · أيالا – ركنية مباشرة':n===53?' · بنزيما – اعتراض رمية الحارس':n===54?' · سكولز – صاروخية':n===55?' · روبن – مراوغة الحارس':n===56?' · سواريز – تسديدة بعيدة على الطاير':n===57?' · ريتشارليسون – متابعة تصدي الحارس':n===58?' · نيفيز – صاروخية العارضة':n===59?' · رونالدو – ارتقاء ورأسية':n===60?' · أوسيمين – صدر وفخذ وتسديدة':n===61?' · كين – مرتدة إنجلترا':n===62?' · دياز – مرتدة بعد ركنية':n===63?' · ديمبيلي – مرتدة بعد تصدٍ':n===64?' · ستيرلينغ – افتكاك قرب المرمى':'');b.addEventListener('click',()=>{if(running)return;panel.hidden=true;window.r128TestGoal(n);});}
 for(const extra of same)if(extra!==b)extra.remove();
 if(b.parentNode!==grid)grid.append(b);
 }
 for(const [group,grid] of [[normal,normalGrid],[counterGroup,counterGrid]]){const h=group?.querySelector('h3');if(h&&grid){const count=Array.from(grid.querySelectorAll('button,[role="button"],a[onclick]')).filter(b=>number(b)>0).length;const title=h.textContent.replace(/\s*·\s*[0-9٠-٩]+\s*$/,'')+' · '+count;if(h.textContent!==title)h.textContent=title;}}
 const heading=panel.querySelector('h2');if(heading){const title='اختبار الأهداف 1–'+Math.max(43,...buttons().map(number));if(heading.textContent!==title)heading.textContent=title;}
}
const r190Observer=new MutationObserver(r190SyncGoalTests);
r190Observer.observe(document.documentElement,{childList:true,subtree:true});
r190SyncGoalTests();
window.r110Busy=()=>!!running;
window.r109Animation=(payload,commit)=>{if(!r108Active()||payload.pts!==600||payload.outcome!=='correct'){commit();return;}if(running)return;E('r110Actors').replaceChildren();scene(payload,commit);};
window.r110Local=(outcome,side,player,commit)=>{if(running)return true;if(!r108Active()||!current||current.pts!==600)return false;stopGameTimer();if(outcome!=='correct'){commit();return true;}window.r109Animation({outcome,side,player,pts:600,attempts:window.r109Attempts?.()||[],names:[team1,team2],scores:[score1,score2],rosters:[r108Roster('one'),r108Roster('two')]},commit);return true;};
})();