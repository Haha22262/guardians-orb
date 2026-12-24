window.GAME_ON=1;if(window.GV!=='a9bad658'){let o={};try{o=JSON.parse(localStorage.t3st||'{}')}catch{}const n=o.v==='a9bad658'?o.n:0;if(n<3){try{localStorage.t3st=JSON.stringify({v:'a9bad658',n:n+1})}catch{}const u=location.origin+location.pathname+location.search;let done=0;const go=()=>{if(!done++){if(n)location.replace(location.pathname+'?u=a9bad658');else location.reload()}};if(localStorage.t3st){fetch(u,{cache:'reload'}).then(r=>r.text()).then(go,go);setTimeout(go,6000);throw Error('new version')}}}

/* キャラクターの絵(3Dモデルから作った画像) */const PICS=PACK.pics;
/* ===== ゲームのルール（数字を変えると強さが変わります） ===== */
/* 属性: beats は「この属性に強い」 */
const TYPES={
  fire: {name:'火',color:'#e2412c',beats:'leaf'},
  water:{name:'水',color:'#2463d6',beats:'fire'},
  leaf: {name:'自然',color:'#17803d',beats:'water'},
  plain:{name:'無',color:'#5b5470',beats:''}};
/* ===== 技 =====  r=レア度(星) cost=使うエネルギー gain=たまるエネルギー pow=威力(1回分) hits=回数 act=動き。効果は note に書いた文のとおり */
const MOVES={
  tackle:{name:'たいあたり',    type:'plain',r:3,cost:0,gain:1,pow:13,act:'lunge',note:'エネルギーが1たまる'},
  guard: {name:'まもる',        type:'plain',r:3,cost:0,gain:1,guard:1,act:'guard',note:'ダメージを大きくへらす。エネルギーが1たまる'},
  rest:  {name:'ひとやすみ',    type:'plain',r:3,cost:2,heal:.26,act:'aura',note:'体力を26%回復'},
  spark: {name:'パチパチ火花',  type:'fire', r:3,cost:1,pow:19,act:'shots',note:''},
  dash:  {name:'かえんダッシュ',type:'fire', r:3,cost:3,pow:36,act:'lunge',note:''},
  cheer: {name:'もえるエール',  type:'fire', r:3,cost:1,up:1.3,act:'aura',note:'3ターン、こうげき1.3倍'},
  bubble:{name:'あわマシンガン',type:'water',r:3,cost:1,pow:6.5,hits:3,act:'shots',note:''},
  wave:  {name:'おおなみ',      type:'water',r:3,cost:3,pow:36,act:'wave',note:''},
  salt:  {name:'しおかぜ回復',  type:'water',r:3,cost:1,heal:.16,act:'aura',note:'体力を16%回復'},
  seed:  {name:'タネショット',  type:'leaf', r:3,cost:1,pow:19,act:'shots',note:''},
  storm: {name:'このはあらし',  type:'leaf', r:3,cost:3,pow:12.5,hits:3,act:'shots',note:''},
  pollen:{name:'うとうと花粉',  type:'leaf', r:3,cost:2,pow:14,stun:.4,act:'rain',note:'40%で相手が1回休み'},
  star:  {name:'ながれぼし',    type:'plain',r:3,cost:3,pow:36,act:'rain',note:''},
  jab:   {name:'ダブルパンチ',  type:'plain',r:3,cost:1,pow:10,hits:2,act:'lunge',note:''},
  focus: {name:'気合いため',    type:'plain',r:3,cost:0,gain:3,act:'aura',note:'エネルギーが3たまる'},
  magma: {name:'マグマボール',  type:'fire', r:4,cost:3,pow:32,burn:3,act:'shots',note:'3ターンやけどさせる'},
  volcano:{name:'火山キック',   type:'fire', r:4,cost:2,pow:27,act:'quake',note:''},
  mist:  {name:'きりのころも',  type:'water',r:4,cost:2,df:1.5,act:'aura',note:'3ターン、まもり1.5倍'},
  whirl: {name:'うずしおドリル',type:'water',r:4,cost:2,pow:25,pierce:1,act:'beam',note:'「まもる」をつらぬく'},
  drain: {name:'養分ドレイン',  type:'leaf', r:4,cost:3,pow:30,drain:.5,act:'beam',note:'ダメージの半分を回復'},
  thorn: {name:'トゲトゲの庭',  type:'leaf', r:4,cost:2,pow:9.5,hits:3,act:'quake',note:''},
  breaker:{name:'ガードくずし', type:'plain',r:4,cost:2,pow:26,pierce:1,act:'lunge',note:'「まもる」をつらぬく'},
  counter:{name:'カウンター',   type:'plain',r:4,cost:1,guard:1,counter:.8,act:'guard',note:'まもりながら、受けるはずのダメージの80%を返す'},
  rage:  {name:'ピンチパンチ',  type:'plain',r:4,cost:2,pow:20,low:1,act:'lunge',note:'体力が少ないほど強い（最大2倍）'},
  thief: {name:'ちからドロボウ',type:'plain',r:4,cost:1,pow:12,steal:2,act:'lunge',note:'相手のエネルギーを2うばう'},
  flare: {name:'太陽フレア',    type:'fire', r:5,cost:5,pow:68,burn:3,act:'beam',note:'3ターンやけどさせる'},
  castle:{name:'こおりの城',    type:'water',r:5,cost:4,pow:46,stun:.6,act:'quake',note:'60%で相手が1回休み'},
  world: {name:'世界樹のいのり',type:'leaf', r:5,cost:3,heal:.5,df:1.3,act:'aura',note:'体力を50%回復。3ターン、まもり1.3倍'},
  meteor:{name:'流星群',        type:'plain',r:5,cost:5,pow:15,hits:5,act:'rain',note:''},
  hero:  {name:'ヒーロータイム',type:'plain',r:5,cost:2,up:1.6,act:'aura',note:'3ターン、こうげき1.6倍'},
  gamble:{name:'いちかばちか',  type:'plain',r:5,cost:2,pow:62,miss:.4,act:'lunge',note:'40%で外れる'},
  /* ここから下はボスを倒すと手に入る技。ガシャでは出ません */
  erupt: {name:'大噴火',        type:'fire', r:5,boss:1,cost:4,pow:52,burn:3,act:'quake',note:'3ターンやけどさせる'},
  tentacle:{name:'千本の触手',  type:'water',r:5,boss:1,cost:4,pow:8,hits:7,act:'shots',note:''},
  judge: {name:'森のさばき',    type:'leaf', r:5,boss:1,cost:4,pow:42,drain:.6,act:'rain',note:'ダメージの60%を回復'},
  hole:  {name:'ブラックホール',type:'plain',r:5,boss:1,cost:5,pow:54,steal:5,act:'beam',note:'相手のエネルギーを全部うばう'},
  /* 第2章のボスを倒すと手に入る技 */
  blizzard:{name:'氷狼の大吹雪',type:'water',r:5,boss:1,cost:4,pow:12.5,hits:4,stun:.35,act:'rain',note:'35%で相手が1回休み'},
  skyfall:{name:'天空の裁き',   type:'plain',r:5,boss:1,cost:4,pow:54,pierce:1,act:'beam',note:'「まもる」をつらぬく'},
  /* 爬虫類ガシャのキャラのとくい技 */
  hinoto:{name:'炎刃の舞',      type:'fire', r:3,boss:1,cost:3,pow:12.5,hits:3,act:'lunge',note:''},
  doku:  {name:'しびれ水弾',    type:'water',r:3,boss:1,cost:2,pow:14,stun:.4,act:'shots',note:'40%で相手が1回休み'},
  taiga: {name:'大河のうねり',  type:'water',r:4,boss:1,cost:3,pow:30,drain:.5,act:'wave',note:'ダメージの半分を回復'},
  kakure:{name:'葉がくれ連斬',  type:'leaf', r:4,boss:1,cost:2,pow:9.5,hits:3,act:'lunge',note:''},
  guren: {name:'紅蓮とぐろ',    type:'fire', r:5,boss:1,cost:4,pow:52,burn:3,act:'quake',note:'3ターンやけどさせる'},
  ikkaku:{name:'黒鉄一角突き',  type:'plain',r:5,boss:1,cost:4,pow:54,pierce:1,act:'lunge',note:'「まもる」をつらぬく'},
  agito: {name:'太古の大顎',    type:'leaf', r:5,boss:1,cost:4,pow:64,drain:.3,act:'quake',note:'ダメージの30%を回復'},
  yakumo:{name:'八雲日輪',      type:'fire', r:6,boss:1,cost:4,pow:17,hits:5,burn:3,wound:3,act:'rain',note:'3ターンやけどさせ、その間は体力を回復できなくする'},
  /* 紫煙ガシャのキャラのとくい技 */
  haikiba:{name:'灰狼三連牙',    type:'plain',r:3,boss:1,cost:3,pow:12.5,hits:3,act:'lunge',note:''},
  kagaribi:{name:'篝火つばさ',   type:'fire', r:3,boss:1,cost:2,pow:19,burn:2,act:'rain',note:'2ターンやけどさせる'},
  oborobi:{name:'朧の煙幻',      type:'water',r:4,boss:1,cost:2,pow:24,stun:.3,act:'beam',note:'30%で相手が1回休み'},
  raika: {name:'着火大爆炎',     type:'fire', r:4,boss:1,cost:3,pow:36,burn:2,act:'quake',note:'2ターンやけどさせる'},
  shienso:{name:'紫煙一閃',      type:'leaf', r:5,boss:1,cost:4,pow:54,pierce:1,act:'lunge',note:'「まもる」をつらぬく'},
  okibuki:{name:'熾火の息吹',    type:'fire', r:5,boss:1,cost:4,pow:52,burn:3,act:'beam',note:'3ターンやけどさせる'},
  kaijin:{name:'灰燼帝の裁き',   type:'plain',r:5,boss:1,cost:4,pow:16.5,hits:4,burn:3,act:'rain',note:'3ターンやけどさせる'},
  sekirai:{name:'黒煙赤雷',      type:'plain',r:6,boss:1,cost:4,pow:84,burn:3,pierce:1,seal:2,act:'rain',note:'「まもる」をつらぬき、3ターンやけどさせ、2ターン大技を封じる'},
  /* 技ガシャ第二弾。gx=出るガシャ t=5.5 は1%で出る「極」 */
  shed:  {name:'脱皮',           type:'leaf', r:3,gx:'mv2',cost:2,heal:.2,df:1.2,act:'aura',note:'体力を20%回復。3ターン、まもり1.2倍'},
  sting: {name:'毒針しぐれ',     type:'leaf', r:3,gx:'mv2',cost:1,pow:6.5,hits:3,act:'shots',note:''},
  rinka: {name:'燐火',           type:'fire', r:3,gx:'mv2',cost:1,pow:15,burn:2,act:'shots',note:'2ターンやけどさせる'},
  kemuri:{name:'けむり玉',       type:'plain',r:3,gx:'mv2',cost:1,pow:15,stun:.25,act:'shots',note:'25%で相手が1回休み'},
  dokuga:{name:'蛇王の毒牙',     type:'leaf', r:4,gx:'mv2',cost:3,pow:31,drain:.5,act:'lunge',note:'ダメージの半分を回復'},
  kokaku:{name:'甲殻の構え',     type:'plain',r:4,gx:'mv2',cost:1,df:1.4,act:'aura',note:'3ターン、まもり1.4倍'},
  enmaku:{name:'紫の煙幕',       type:'water',r:4,gx:'mv2',cost:2,up:1.25,df:1.25,act:'aura',note:'3ターン、こうげきとまもり1.25倍'},
  kagura:{name:'灰神楽',         type:'fire', r:4,gx:'mv2',cost:3,pow:11.5,hits:3,burn:2,act:'rain',note:'2ターンやけどさせる'},
  chugun:{name:'甲虫大進軍',     type:'leaf', r:5,gx:'mv2',cost:4,pow:11,hits:5,act:'shots',note:''},
  suiryu:{name:'水龍の大顎',     type:'water',r:5,gx:'mv2',cost:4,pow:48,drain:.3,act:'wave',note:'ダメージの30%を回復'},
  okibaku:{name:'熾火大爆発',    type:'fire', r:5,gx:'mv2',cost:4,pow:51,burn:3,act:'quake',note:'3ターンやけどさせる'},
  enryu: {name:'煙龍昇天',       type:'plain',r:5,t:5.5,gx:'mv2',cost:5,pow:80,pierce:1,act:'beam',note:'「まもる」をつらぬく'},
  kokuen:{name:'黒焔終幕',       type:'fire', r:6,gx:'mv2',cost:5,pow:100,burn:3,steal:3,wound:3,act:'rain',note:'3ターンやけどと回復できない効果をあたえ、エネルギーを3うばう'},
  susu:  {name:'万年の煤けむり', type:'fire', r:5,boss:1,cost:4,pow:47,burn:2,steal:2,act:'quake',note:'2ターンやけどさせ、相手のエネルギーを2うばう'},
  /* 武将ガシャのキャラのとくい技。halt=次のターンを必ず止める evade=次の攻撃をかわす seal=大技を封じる wound=回復できなくする wipe=相手の強化を消す */
  takeyari:{name:'竹槍三段突き', type:'leaf', r:3,boss:1,cost:3,pow:12.5,hits:3,act:'lunge',note:''},
  sazanami:{name:'さざなみ薙ぎ', type:'water',r:3,boss:1,cost:2,pow:19,drain:.3,act:'wave',note:'ダメージの30%を回復'},
  taikobi:{name:'陣太鼓・火の粉',type:'fire', r:3,boss:1,cost:2,pow:18,burn:2,act:'rain',note:'2ターンやけどさせる'},
  kagenui:{name:'影ぬい',        type:'plain',r:3,boss:1,cost:2,pow:20,stun:.25,act:'shots',note:'25%で相手が1回休み'},
  yamakudaki:{name:'山くだき',   type:'leaf', r:3,boss:1,cost:3,pow:35,act:'quake',note:''},
  onibi: {name:'鬼火大筒',       type:'fire', r:4,boss:1,cost:3,pow:36,wipe:1,act:'beam',note:'相手の強化を消してから攻撃'},
  tsubakio:{name:'椿落とし',     type:'plain',r:4,boss:1,cost:2,pow:23,pierce:1,act:'shots',note:'「まもる」をつらぬく'},
  joheki:{name:'城壁くずし',     type:'leaf', r:4,boss:1,cost:2,pow:21,df:1.25,act:'lunge',note:'3ターン、まもり1.25倍'},
  ginga: {name:'銀狼双牙',       type:'water',r:4,boss:1,cost:3,pow:17.5,hits:2,drain:.2,act:'lunge',note:'ダメージの20%を回復'},
  akajuji:{name:'暁十文字',      type:'fire', r:5,boss:1,cost:4,pow:50,pierce:1,burn:2,act:'lunge',note:'「まもる」をつらぬき、2ターンやけどさせる'},
  soryu: {name:'蒼龍大太刀',     type:'water',r:5,boss:1,cost:4,pow:52,seal:1,act:'wave',note:'次のターン、エネルギー3以上の技を封じる'},
  shigure:{name:'時雨・無明斬り',type:'plain',r:5,boss:1,cost:4,pow:62,pierce:1,evade:1,act:'lunge',note:'「まもる」をつらぬき、次の攻撃をかわす'},
  mugenjin:{name:'夢幻千刃',     type:'plain',r:6,boss:1,cost:4,pow:80,pierce:1,wipe:1,halt:1,act:'rain',note:'強化を消し、「まもる」をつらぬき、次のターン相手を必ず止める'},
  /* クリスマスガシャのキャラのとくい技 */
  yukiku:{name:'雪塊くずし',    type:'water',r:3,boss:1,cost:3,pow:35,act:'quake',note:''},
  kurumi:{name:'胡桃わり',      type:'plain',r:3,boss:1,cost:2,pow:21,pierce:1,act:'lunge',note:'「まもる」をつらぬく'},
  syuri: {name:'柊手裏剣',      type:'leaf', r:3,boss:1,cost:3,pow:12.5,hits:3,act:'shots',note:''},
  tomosi:{name:'灯火の礼拝',    type:'fire', r:3,boss:1,cost:2,pow:18,burn:2,act:'rain',note:'2ターンやけどさせる'},
  okuri: {name:'宝袋ふりおろし',type:'leaf', r:3,boss:1,cost:2,pow:19,drain:.3,act:'lunge',note:'ダメージの30%を回復'},
  siraha:{name:'白羽の吹雪',    type:'water',r:4,boss:1,cost:3,pow:17.5,hits:2,drain:.2,act:'shots',note:'ダメージの20%を回復'},
  oogane:{name:'大鐘の響き',    type:'plain',r:4,boss:1,cost:3,pow:34,stun:.25,act:'quake',note:'25%で相手が1回休み'},
  gouka: {name:'業火の鎖',      type:'fire', r:4,boss:1,cost:3,pow:35,burn:2,act:'lunge',note:'2ターンやけどさせる'},
  hosie: {name:'千灯の大枝',    type:'leaf', r:4,boss:1,cost:2,pow:21,df:1.25,act:'lunge',note:'3ターン、まもり1.25倍'},
  hyobaku:{name:'氷瀑の咆哮',   type:'water',r:5,boss:1,cost:4,pow:52,seal:1,act:'beam',note:'次のターン、エネルギー3以上の技を封じる'},
  seika: {name:'聖火の羽ばたき',type:'fire', r:5,boss:1,cost:4,pow:49,burn:2,drain:.2,act:'rain',note:'2ターンやけどさせ、ダメージの20%を回復'},
  seikan:{name:'星環の大吹雪',  type:'water',r:5,boss:1,cost:4,pow:60,pierce:1,seal:1,act:'beam',note:'「まもる」をつらぬき、次のターン、エネルギー3以上の技を封じる'},
  tenrin:{name:'天輪の裁き',    type:'plain',r:5,boss:1,cost:4,pow:60,pierce:1,wipe:1,act:'rain',note:'相手の強化を消し、「まもる」をつらぬく'},
  kyokuya:{name:'極夜の天蓋',   type:'leaf', r:6,boss:1,cost:4,pow:80,pierce:1,halt:1,wound:2,act:'beam',note:'「まもる」をつらぬき、次のターン相手を必ず止め、2ターン回復させない'},
  tensho:{name:'天翼の聖剣',    type:'leaf', r:5,boss:1,cost:4,pow:58,pierce:1,drain:.3,act:'lunge',note:'「まもる」をつらぬき、ダメージの30%を回復'},
  /* クリスマスの技ガシャ */
  yukida:{name:'雪つぶて',      type:'water',r:3,gx:'xmm',cost:1,pow:8.5,hits:2,act:'shots',note:''},
  hibana:{name:'灯の火花',      type:'fire', r:3,gx:'xmm',cost:2,pow:23,burn:2,act:'rain',note:'2ターンやけどさせる'},
  hiragi:{name:'柊の矢',        type:'leaf', r:3,gx:'xmm',cost:1,pow:17,act:'shots',note:''},
  suzune:{name:'澄んだ鈴の音',  type:'plain',r:3,gx:'xmm',cost:1,heal:.12,df:1.15,act:'aura',note:'体力を12%回復し、3ターン、まもり1.15倍'},
  sori:  {name:'そりの突進',    type:'plain',r:3,gx:'xmm',cost:3,pow:35,act:'lunge',note:''},
  turara:{name:'つららの雨',    type:'water',r:4,gx:'xmm',cost:2,pow:9,hits:3,act:'rain',note:''},
  danro: {name:'暖炉の炎',      type:'fire', r:4,gx:'xmm',cost:2,heal:.16,up:1.2,act:'aura',note:'体力を16%回復し、3ターン、こうげき1.2倍'},
  yadori:{name:'宿り木の檻',    type:'leaf', r:4,gx:'xmm',cost:3,pow:32,stun:.25,act:'quake',note:'25%で相手が1回休み'},
  hosino:{name:'星の道しるべ',  type:'plain',r:4,gx:'xmm',cost:2,up:1.25,evade:1,act:'aura',note:'次の攻撃をかわし、3ターン、こうげき1.25倍'},
  daifub:{name:'聖夜の大吹雪',  type:'water',r:5,gx:'xmm',cost:4,pow:10.5,hits:5,seal:1,act:'rain',note:'次のターン、エネルギー3以上の技を封じる'},
  seiza: {name:'聖火の行進',    type:'fire', r:5,gx:'xmm',cost:4,pow:50,burn:3,act:'beam',note:'3ターンやけどさせる'},
  taiju: {name:'大樹の祝福',    type:'leaf', r:5,gx:'xmm',cost:3,heal:.22,up:1.25,df:1.3,act:'aura',note:'体力を22%回復し、3ターン、こうげき1.25倍とまもり1.3倍'},
  hakugin:{name:'白銀の誓い',   type:'water',r:5,t:5.5,gx:'xmm',cost:5,pow:74,pierce:1,evade:1,act:'lunge',note:'「まもる」をつらぬき、次の攻撃をかわす'},
  kiseki:{name:'星降る奇跡',    type:'plain',r:6,gx:'xmm',cost:5,pow:98,pierce:1,halt:1,drain:.35,act:'rain',note:'「まもる」をつらぬき、次のターン相手を必ず止め、ダメージの35%を回復'},
  /* 武将の技ガシャ */
  ittosen:{name:'一刀閃',        type:'plain',r:3,gx:'mv3',cost:1,pow:17,act:'lunge',note:''},
  tsubute:{name:'石つぶて',      type:'leaf', r:3,gx:'mv3',cost:1,pow:8.5,hits:2,act:'shots',note:''},
  hiya:  {name:'火矢',           type:'fire', r:3,gx:'mv3',cost:2,pow:23,burn:2,act:'shots',note:'2ターンやけどさせる'},
  mizukiri:{name:'水切り',       type:'water',r:3,gx:'mv3',cost:1,pow:14,drain:.25,act:'shots',note:'ダメージの25%を回復'},
  tokkoe:{name:'鬨の声',         type:'plain',r:3,gx:'mv3',cost:1,up:1.3,act:'aura',note:'3ターン、こうげき1.3倍'},
  kama:  {name:'鎌いたち',       type:'leaf', r:4,gx:'mv3',cost:2,pow:9,hits:3,act:'shots',note:''},
  takiotoshi:{name:'滝落とし',   type:'water',r:4,gx:'mv3',cost:3,pow:34,stun:.25,act:'wave',note:'25%で相手が1回休み'},
  hinawa:{name:'火縄三段撃ち',   type:'fire', r:4,gx:'mv3',cost:3,pow:12.5,hits:3,act:'shots',note:''},
  bunshin:{name:'影分け',        type:'plain',r:4,gx:'mv3',cost:2,up:1.2,evade:1,act:'aura',note:'次の攻撃をかわし、3ターン、こうげき1.2倍'},
  fuurin:{name:'風林の陣',       type:'leaf', r:5,gx:'mv3',cost:3,heal:.2,up:1.3,df:1.3,act:'aura',note:'体力を20%回復し、3ターン、こうげきとまもり1.3倍'},
  suiro: {name:'水牢封じ',       type:'water',r:5,gx:'mv3',cost:4,pow:47,seal:2,act:'wave',note:'2ターン、エネルギー3以上の技を封じる'},
  homura:{name:'焔車',           type:'fire', r:5,gx:'mv3',cost:4,pow:10.5,hits:5,wound:2,act:'rain',note:'2ターン、相手は体力を回復できない'},
  fudo:  {name:'不動の刻',       type:'plain',r:5,t:5.5,gx:'mv3',cost:5,pow:72,pierce:1,halt:1,act:'lunge',note:'「まもる」をつらぬき、次のターン相手を必ず止める'},
  tenrai:{name:'天下布雷',       type:'plain',r:6,gx:'mv3',cost:5,pow:102,pierce:1,halt:1,seal:2,act:'rain',note:'「まもる」をつらぬき、次のターン相手を必ず止め、2ターン大技も封じる'},
  hoshi: {name:'夢見の胞子嵐', type:'leaf', r:5,boss:1,cost:4,pow:12.5,hits:4,wound:2,act:'rain',note:'2ターン、相手は体力を回復できない'},
  shoran:{name:'晶嵐のブレス',   type:'water',r:5,boss:1,cost:4,pow:50,steal:3,act:'beam',note:'相手のエネルギーを3うばう'},
  kaimon:{name:'機神開門砲',     type:'plain',r:5,boss:1,cost:4,pow:51,pierce:1,wipe:1,act:'beam',note:'相手の強化を消し、「まもる」をつらぬく'},
  seiya: {name:'聖夜の氷鐘',     type:'water',r:5,boss:1,cost:4,pow:49,stun:.4,act:'pillar',note:'40%で相手を1回休みにする'},
  /* ポポロンだけの技 */
  breeze:{name:'わたげの大合唱',type:'leaf', r:5,boss:1,cost:4,pow:13,hits:4,drain:.3,act:'rain',note:'ダメージの30%を回復'},
  /* 幻の技。技ガシャから0.1%で出る */
  zenith:{name:'星天開闢',type:'plain',r:6,cost:5,pow:104,pierce:1,drain:.25,wipe:1,evade:1,act:'rain',note:'強化を消して「まもる」をつらぬき、25%を回復し、次の攻撃をかわす'},
  /* 幻のキャラだけの技 */
  genesis:{name:'はじまりの刻',type:'plain',r:6,boss:1,cost:4,pow:84,pierce:1,halt:1,act:'rain',note:'「まもる」をつらぬき、次のターン相手を必ず止める'}};
for(const k in MOVES)MOVES[k].id=k;
/* ===== キャラクター =====  sig=とくい技(仲間になると一緒にもらえる) evo=進化に必要なレベルと、進化後の名前 */
const CHARS={
  cat:   {name:'ヒノコネ',  type:'fire', r:3,sig:'dash',  evo:{lv:6,name:'カグラネ'},st:{hp:.95,atk:1.1,def:.95}},
  bear:  {name:'シズクマ',  type:'water',r:3,sig:'wave',  evo:{lv:8,name:'タキグマ'},st:{hp:1.1,atk:.95,def:.95}},
  turtle:{name:'モリガメ',  type:'leaf', r:3,sig:'storm', evo:{lv:9,name:'ジュカイガメ'},st:{hp:1,atk:.92,def:1.08}},
  mochi: {name:'コロモチ',  type:'plain',r:3,sig:'star',  evo:{lv:7,name:'モチヅキ'},st:{hp:1.08,atk:1,def:.92}},
  rabbit:{name:'ホムラビ',  type:'fire', r:4,sig:'volcano',evo:{lv:10,name:'ゴウカラビ'},st:{hp:.96,atk:1.2,def:1}},
  pen:   {name:'アワペン',  type:'water',r:4,sig:'whirl', evo:{lv:11,name:'ウミペラー'},st:{hp:1.05,atk:1.04,def:1.08}},
  mush:  {name:'キノポン',  type:'leaf', r:4,sig:'drain', evo:{lv:12,name:'アカリダケ'},st:{hp:1.14,atk:.98,def:1.04}},
  sheep: {name:'ホシヒツジ',type:'plain',r:4,sig:'thief', evo:{lv:13,name:'ギンガヒツジ'},st:{hp:1.08,atk:1,def:1.1}},
  dragon:{name:'カグドラ',  type:'fire', r:5,sig:'flare', evo:{lv:18,name:'マツリュウ'},st:{hp:1.08,atk:1.25,def:1.05}},
  whale: {name:'ナミクジ',  type:'water',r:5,sig:'castle',evo:{lv:19,name:'オオナミクジ'},st:{hp:1.28,atk:1.05,def:1.05}},
  deer:  {name:'モリオウ',  type:'leaf', r:5,sig:'world', evo:{lv:20,name:'シキモリオウ'},st:{hp:1.12,atk:1.1,def:1.16}},
  moon:  {name:'ツキミミ',  type:'plain',r:5,sig:'meteor',evo:{lv:21,name:'マンゲツミミ'},st:{hp:1.05,atk:1.22,def:1.1}},
  /* 幻のキャラ。en=最初のエネルギーのおまけ duel=友達対戦のときだけ使う強さ(星5と同じくらい) */
  toki:  {name:'アマトキ',  type:'plain',r:6,sig:'genesis',en:2,evo:{lv:25,name:'アマノトキワ'},st:{hp:1.7,atk:1.75,def:1.5},duel:{hp:1.12,atk:.98,def:1.1}},
  /* ここから下は冒険でだけ仲間になる限定キャラ。ガシャでは出ません */
  poco:  {name:'ポコガン',  type:'fire', r:5,lim:1,sig:'erupt',   evo:{lv:14,name:'ドカガン'},st:{hp:1.16,atk:1.12,def:1.1}},
  ruri:  {name:'ルリネ',    type:'water',r:5,lim:1,sig:'tentacle',evo:{lv:15,name:'ルリヒメ'},st:{hp:1.1,atk:1.16,def:1.1}},
  koda:  {name:'コダモ',    type:'leaf', r:5,lim:1,sig:'judge',   evo:{lv:16,name:'コダイジュ'},st:{hp:1.2,atk:1.06,def:1.12}},
  yoru:  {name:'ヨルノ',    type:'plain',r:5,lim:1,sig:'hole',    evo:{lv:17,name:'ヨルオウジ'},st:{hp:1.06,atk:1.24,def:1.08}},
  popo:  {name:'ポポロン',  type:'leaf', r:5,lim:1,sig:'breeze',  evo:{lv:22,name:'ポポロンド'},st:{hp:1.14,atk:1.1,def:1.16}},
  /* 第2章で仲間になる限定キャラ */
  yuki:  {name:'ユキガル',  type:'water',r:5,lim:1,sig:'blizzard',evo:{lv:23,name:'ヒョウロウガ'},st:{hp:1.1,atk:1.24,def:1.08}},
  sora:  {name:'グリノ',    type:'plain',r:5,lim:1,sig:'skyfall', evo:{lv:24,name:'グリフォード'},st:{hp:1.14,atk:1.18,def:1.18}},
  /* 爬虫類ガシャでだけ出るキャラ。gx=出るガシャ  t=5.5 は1%で出る「極」(星5と幻のあいだ) */
  hino:  {name:'ヒノツルギ',type:'fire', r:3,gx:'rep',sig:'hinoto',evo:{lv:8,name:'エンジンロウ'},st:{hp:.98,atk:1.12,def:.92}},
  aoga:  {name:'アオガシラ',type:'water',r:3,gx:'rep',sig:'doku',  evo:{lv:9,name:'ドクガシラ'},st:{hp:1.04,atk:.98,def:1}},
  kawa:  {name:'カワヌシ',  type:'water',r:4,gx:'rep',sig:'taiga', evo:{lv:13,name:'タイガヌシ'},st:{hp:1.16,atk:1,def:1.02}},
  shino: {name:'シノレオン',type:'leaf', r:4,gx:'rep',sig:'kakure',evo:{lv:12,name:'カゲレオン'},st:{hp:.98,atk:1.2,def:.98}},
  enja:  {name:'エンジャ',  type:'fire', r:5,gx:'rep',sig:'guren', evo:{lv:19,name:'グレンジャ'},st:{hp:1.08,atk:1.24,def:1.06}},
  kuro:  {name:'クロガネ',  type:'plain',r:5,gx:'rep',sig:'ikkaku',evo:{lv:20,name:'クロガネ将軍'},st:{hp:1.1,atk:1.12,def:1.18}},
  garu:  {name:'ガルゾード',type:'leaf', r:5,t:5.5,gx:'rep',sig:'agito',en:1,evo:{lv:23,name:'鎧王ガルゾード'},st:{hp:1.4,atk:1.42,def:1.32},duel:{hp:1.16,atk:1.02,def:1.12}},
  yaku:  {name:'ヤクモ',    type:'fire', r:6,gx:'rep',sig:'yakumo',en:2,evo:{lv:26,name:'ヤクモオロチ'},st:{hp:1.72,atk:1.76,def:1.46},duel:{hp:1.12,atk:.98,def:1.08}},
  /* 紫煙ガシャでだけ出るキャラ。hk=覇気(1=極 2=幻)。凸のオーラとは別に、いつもまとっている */
  haro:  {name:'ハイロウ',  type:'plain',r:3,gx:'smk',sig:'haikiba', evo:{lv:8,name:'カイジンロウ'},st:{hp:1,atk:1.1,def:.94}},
  sumi:  {name:'スミガラス',type:'fire', r:3,gx:'smk',sig:'kagaribi',evo:{lv:9,name:'カガリガラス'},st:{hp:.98,atk:1.2,def:.96}},
  kasu:  {name:'ユラギツネ',type:'water',r:4,gx:'smk',sig:'oborobi', evo:{lv:12,name:'オボロキュウビ'},st:{hp:1.04,atk:1.1,def:1.02}},
  kun:   {name:'ライガ',    type:'fire', r:4,gx:'smk',sig:'raika',   evo:{lv:13,name:'ライガード'},st:{hp:1.14,atk:1,def:1.06}},
  shien: {name:'シエン',    type:'leaf', r:5,gx:'smk',sig:'shienso', evo:{lv:20,name:'紫煙卿シエン'},st:{hp:1.04,atk:1.24,def:1.12}},
  okibi: {name:'オキビ',    type:'fire', r:5,gx:'smk',sig:'okibuki', evo:{lv:19,name:'熾竜オキビ'},st:{hp:1.14,atk:1.2,def:1.04}},
  kaio:  {name:'カイオウ',  type:'plain',r:5,t:5.5,hk:1,gx:'smk',sig:'kaijin',en:1,evo:{lv:23,name:'灰燼帝カイオウ'},st:{hp:1.38,atk:1.44,def:1.32},duel:{hp:1.02,atk:.96,def:1.04}},
  koku:  {name:'コクエン',  type:'plain',r:6,hk:2,gx:'smk',sig:'sekirai',en:2,evo:{lv:26,name:'黒煙王コクエン'},st:{hp:1.7,atk:1.78,def:1.46},duel:{hp:1.05,atk:.96,def:1.03}},
  hoku:  {name:'ホクチ',    type:'fire', r:5,lim:1,sig:'susu',    evo:{lv:25,name:'ホムラオウ'},st:{hp:1.12,atk:1.24,def:1.12}},
  tomo:  {name:'トモリ',    type:'leaf', r:5,lim:1,sig:'hoshi',   evo:{lv:27,name:'ホタルギミ'},st:{hp:1.2,atk:1.18,def:1.14}},
  kirara:{name:'キララン',  type:'water',r:5,lim:1,sig:'shoran',  evo:{lv:28,name:'セイショウリュウ'},st:{hp:1.12,atk:1.28,def:1.1}},
  neji:  {name:'ネジマル',  type:'plain',r:5,lim:1,sig:'kaimon',  evo:{lv:30,name:'ネジカイザー'},st:{hp:1.18,atk:1.2,def:1.2}},
  noel:  {name:'ノエルン',  type:'water',r:5,lim:1,ev:1,sig:'seiya',   evo:{lv:25,name:'セイヤノエル'},st:{hp:1.16,atk:1.24,def:1.14}},
  /* 武将ガシャでだけ出るキャラ。星の低いキャラを多めにした */
  take:  {name:'タケマル',  type:'leaf', r:3,gx:'bus',sig:'takeyari',evo:{lv:8,name:'青竹のタケマル'},st:{hp:.98,atk:1.12,def:.95}},
  nagi:  {name:'ナギ',      type:'water',r:3,gx:'bus',sig:'sazanami',evo:{lv:9,name:'波舞のナギ'},st:{hp:1.02,atk:1.06,def:.98}},
  don:   {name:'ドンタ',    type:'fire', r:3,gx:'bus',sig:'taikobi',evo:{lv:8,name:'雷鼓のドンタ'},st:{hp:1.06,atk:1.12,def:.94}},
  haya:  {name:'ハヤテ',    type:'plain',r:3,gx:'bus',sig:'kagenui',evo:{lv:9,name:'影走のハヤテ'},st:{hp:.92,atk:1.18,def:.92}},
  gan:   {name:'ガンテツ',  type:'leaf', r:3,gx:'bus',sig:'yamakudaki',evo:{lv:10,name:'山神ガンテツ'},st:{hp:1.12,atk:1.04,def:.98}},
  gouz:  {name:'ゴウザン',  type:'fire', r:4,gx:'bus',sig:'onibi',evo:{lv:13,name:'鬼砲ゴウザン'},st:{hp:1.12,atk:1.08,def:1.02}},
  tsuba: {name:'ツバキ',    type:'plain',r:4,gx:'bus',sig:'tsubakio',evo:{lv:12,name:'百花のツバキ'},st:{hp:1.02,atk:1.14,def:.98}},
  tate:  {name:'タテワキ',  type:'leaf', r:4,gx:'bus',sig:'joheki',evo:{lv:13,name:'天守タテワキ'},st:{hp:1.14,atk:.98,def:1.14}},
  gin:   {name:'ギンロウ',  type:'water',r:4,gx:'bus',sig:'ginga',evo:{lv:12,name:'白銀ギンロウ'},st:{hp:1.04,atk:1.12,def:1}},
  akat:  {name:'アカツキ',  type:'fire', r:5,gx:'bus',sig:'akajuji',evo:{lv:20,name:'鳳翼アカツキ'},st:{hp:1.1,atk:1.24,def:1.06}},
  ryuz:  {name:'リュウゼン',type:'water',r:5,gx:'bus',sig:'soryu',evo:{lv:21,name:'蒼龍リュウゼン'},st:{hp:1.12,atk:1.2,def:1.1}},
  sigu:  {name:'シグレ',    type:'plain',r:5,t:5.5,hk:3,gx:'bus',sig:'shigure',en:1,evo:{lv:24,name:'黒傘鬼将シグレ'},st:{hp:1.36,atk:1.46,def:1.32},duel:{hp:1,atk:.96,def:1.02}},
  mugen: {name:'ムゲン',    type:'plain',r:6,hk:4,gx:'bus',sig:'mugenjin',en:2,evo:{lv:27,name:'千刃羅刹ムゲン'},st:{hp:1.7,atk:1.78,def:1.46},duel:{hp:1.07,atk:1.01,def:1.03}},
  yumo:{name:'ユキモリ',type:'water',r:3,gx:'xmc',sig:'yukiku',evo:{lv:9,name:'雪塊のユキモリ'},st:{hp:1.12,atk:1.02,def:1}},
  kurum:{name:'クルミル',type:'plain',r:3,gx:'xmc',sig:'kurumi',evo:{lv:8,name:'近衛隊長クルミル'},st:{hp:1.0,atk:1.1,def:1.02}},
  hiira:{name:'ヒイラギ',type:'leaf',r:3,gx:'xmc',sig:'syuri',evo:{lv:9,name:'紅実のヒイラギ'},st:{hp:0.92,atk:1.18,def:0.92}},
  roso:{name:'ロウソ',type:'fire',r:3,gx:'xmc',sig:'tomosi',evo:{lv:9,name:'聖灯のロウソ'},st:{hp:1.02,atk:1.1,def:0.94}},
  tont:{name:'トントル',type:'leaf',r:3,gx:'xmc',sig:'okuri',evo:{lv:8,name:'宝袋のトントル'},st:{hp:1.1,atk:1.02,def:1.02}},
  fuku:{name:'シロフクロ',type:'water',r:4,gx:'xmc',sig:'siraha',evo:{lv:12,name:'吹雪王シロフクロ'},st:{hp:1.02,atk:1.14,def:0.98}},
  cari:{name:'カリヨン',type:'plain',r:4,gx:'xmc',sig:'oogane',evo:{lv:13,name:'大聖鐘カリヨン'},st:{hp:1.14,atk:1.02,def:1.12}},
  kram:{name:'クランガ',type:'fire',r:4,gx:'xmc',sig:'gouka',evo:{lv:13,name:'獄鎖クランガ'},st:{hp:1.08,atk:1.12,def:1.02}},
  momi:{name:'モミノオウ',type:'leaf',r:4,gx:'xmc',sig:'hosie',evo:{lv:13,name:'千灯の樹王'},st:{hp:1.14,atk:1,def:1.12}},
  hiro:{name:'グラキオン',type:'water',r:5,gx:'xmc',sig:'hyobaku',evo:{lv:21,name:'氷瀑竜グラキオン'},st:{hp:1.14,atk:1.2,def:1.1}},
  homu:{name:'ルミナス',type:'fire',r:5,gx:'xmc',sig:'seika',evo:{lv:20,name:'聖炎鳥ルミナス'},st:{hp:1.08,atk:1.26,def:1.04}},
  rein:{name:'レグナス',type:'water',r:5,gx:'xmc',t:5.5,hk:3,en:1,sig:'seikan',evo:{lv:24,name:'星環騎士レグナス'},st:{hp:1.36,atk:1.44,def:1.34},duel:{hp:1,atk:.96,def:1.02}},
  orfe:{name:'オルフェ',type:'plain',r:5,gx:'xmc',t:5.5,hk:3,en:1,sig:'tenrin',evo:{lv:24,name:'天輪皇オルフェ'},st:{hp:1.34,atk:1.48,def:1.32},duel:{hp:1,atk:.96,def:1.02}},
  auro:{name:'アウロラ',type:'leaf',r:6,gx:'xmc',hk:4,en:2,sig:'kyokuya',evo:{lv:27,name:'極光天龍アウロラ'},st:{hp:1.7,atk:1.78,def:1.46},duel:{hp:1.07,atk:1.01,def:1.03}},
  sera:{name:'セラフィ',type:'leaf',r:5,lim:1,ev:1,t:5.5,hk:3,en:1,sig:'tensho',evo:{lv:24,name:'極光天使セラフィ'},/* 追加の進化。up=進化で増える分(ふつうの EVO のかわり)。どれも EVO よりはっきり大きくする(第二形態より必ず強く)。レベルの進化をすませてから使える。姿は S.chars.sera.dk: なし=まだ 0=極光天使 1=堕天使 */alt:{look:'serad',name:'堕天使セラフィ',evo:'堕天進化',item:'kuro',up:{hp:27,atk:28,def:20}},st:{hp:1.38,atk:1.42,def:1.36},duel:{hp:1,atk:.96,def:1.02}}};
/* ===== ボス =====  ワールドの最後に出ます */
const BOSSES=[
  {id:'golem',name:'マグマ大王ボルガン',type:'fire', sig:'erupt',   moves:['tackle','spark','guard','volcano'],st:{hp:1,atk:1,def:1.05}},
  {id:'jelly',name:'深海女王メデューラ',type:'water',sig:'tentacle',moves:['tackle','bubble','mist','whirl'],  st:{hp:1,atk:1,def:1}},
  {id:'tree', name:'古樹の王ジュモン',  type:'leaf', sig:'judge',   moves:['tackle','seed','pollen','thorn'],  st:{hp:1.08,atk:.97,def:1}},
  {id:'dark', name:'くらやみ魔王ノクス',type:'plain',sig:'hole',    moves:['tackle','jab','thief','star'],     st:{hp:.95,atk:.9,def:.95}},
  /* 第2章 */
  {id:'frost',name:'氷河の獣王ヒョウガ',type:'water',sig:'blizzard',moves:['tackle','whirl','mist','bubble'],st:{hp:1,atk:1,def:1}},
  {id:'griff',name:'天空の番人グリフォス',type:'plain',sig:'skyfall',moves:['jab','breaker','thief','star'],st:{hp:1.05,atk:.95,def:1.05}},
  {id:'iburi',name:'燻る炉の王イブリオス',type:'fire',sig:'susu',moves:['tackle','rinka','spark','volcano'],st:{hp:1,atk:.95,def:1.02}},
  {id:'myco',name:'夢見の女王マイセリア',type:'leaf',sig:'hoshi',moves:['tackle','seed','drain','pollen'],st:{hp:1.04,atk:.96,def:1}},
  {id:'crys',name:'晶洞竜クリスタロス',type:'water',sig:'shoran',moves:['jab','bubble','whirl','castle'],st:{hp:1,atk:.98,def:1.06}},
  {id:'kishin',name:'古代機神ガルドギア',type:'plain',sig:'kaimon',moves:['jab','breaker','star','rage'],st:{hp:1.06,atk:.94,def:1.1}}];
/* イベントのボス。協力ボス戦には出ない */
const EVBOSS=[
  {id:'norg',name:'凍夜の魔王ノルグレイド',type:'water',sig:'seiya',moves:['jab','bubble','whirl','star'],st:{hp:1.04,atk:.98,def:1.04}},
  {id:'serad',name:'堕天使セラフィ',type:'leaf',sig:'tensho',hk:5,moves:['jab','drain','thorn','star'],st:{hp:1.1,atk:1.04,def:1.08}}];
const bossOf=id=>BOSSES.find(b=>b.id===id)||EVBOSS.find(b=>b.id===id);
const BOSS_EVERY=5,MAX_EN=5,GUARD=.25,STRONG=1.35,WEAK=.75;
/* 対戦のたびにランダムで決まるステージ */
const FIELDS={
  grass:{name:'くさち',      type:'leaf', color:'#8fd36b',note:'自然の技アップ'},
  water:{name:'みずべ',      type:'water',color:'#8fd0ff',note:'水の技アップ'},
  hot:  {name:'あつい大地',  type:'fire', color:'#ff9d6b',note:'火の技アップ'},
  dark: {name:'くらやみ',    big:1.2,     color:'#8d86b8',note:'エネルギー3以上の技アップ'},
  open: {name:'ひらけた場所',heal:1.4,    color:'#fffdf4',note:'回復の量アップ'},
  snow: {name:'こおりの山',  type:'water',color:'#cfeaff',note:'水の技アップ'},
  ruin: {name:'天空の遺跡',  type:'plain',color:'#ffe9b0',note:'無の技アップ'},
  ash:  {name:'灰の都',      type:'fire', color:'#ff9a6a',note:'火の技アップ'},
  glow: {name:'灯りキノコの森',type:'leaf',color:'#7fe8c0',note:'自然の技アップ'},
  geode:{name:'水晶の大空洞',type:'water',color:'#b8d0ff',note:'水の技アップ'},
  mech: {name:'眠れる機械の都',type:'plain',color:'#ffd89a',note:'無の技アップ'},
  xmas: {name:'聖夜の雪の村',type:'water',color:'#cfe4ff',note:'水の技アップ'},
  holy: {name:'暗夜の大聖堂',type:'leaf', color:'#ff9aa8',note:'自然の技アップ'}};
/* ごほうび。もっている数だけ、コンピューター戦で効く */
const ITEMS={
  fang: {name:'するどいキバ',note:'こうげき+8%'},
  stone:{name:'かたい石',    note:'まもり+8%'},
  berry:{name:'体力のみ',    note:'体力+10%'},
  cell: {name:'ひかる電池',  note:'最初のエネルギー+1',max:2},
  lunch:{name:'おべんとう',  note:'経験値+40'},
  /* 冒険の宝箱から出る宝物(1つずつ) */
  pot:  {name:'焼きいも鍋',    note:'体力+8%',        gift:1},
  pearl:{name:'歌うしんじゅ',  note:'まもり+8%',      gift:1},
  acorn:{name:'虹のどんぐり',  note:'こうげき+8%',    gift:1},
  lamp: {name:'星のランタン',  note:'最初のエネルギー+1', gift:1},
  frostgem:{name:'とけない氷の宝石',note:'まもり+8%',gift:1},
  wind: {name:'空の風切り羽',  note:'こうげき+8%',    gift:1},
  cinder:{name:'消えない残り火',note:'体力+8%',    gift:1},
  shroom:{name:'灯りの傘',note:'まもり+8%',gift:1},
  geoheart:{name:'星晶の心臓',note:'こうげき+8%',gift:1},
  spring:{name:'いにしえのゼンマイ',note:'体力+8%',gift:1},
  suzu:  {name:'聖夜の鈴',note:'体力+8%',gift:1},
  hane:  {name:'大天使の羽根',note:'こうげき+8%',gift:1},
  /* 数は S.kuro(1つだけ。使ってもなくならない)。S.bag には入れない */
  kuro:  {name:'堕天の黒羽',note:'セラフィの堕天進化に使う',gift:1}};
/* 育てるアイテム。成長のしずくはキャラ用、技の巻物は技用 */
const GROW={drop:{name:'成長のしずく',xp:50,note:'キャラの経験値+50'},scroll:{name:'技の巻物',note:'技のレベルを上げる。1レベルで威力や回復+3%'},ore:{name:'鍛錬石',note:'装備のレベルを上げる。1レベルで、上がる強さが5%ふえる'}},MAX_SKILL=10,scrollCost=lv=>Math.ceil(lv/2);
/* ステージに勝つともらえる数 [しずく,巻物]。初めて勝ったときと、2回目からで変える */
const growDrop=(first,boss,rnd=Math.random)=>boss?first?[3,2,3]:[1,1,1]:first?[1,rnd()<.4?1:0,rnd()<.5?1:0]:[...(rnd()<.5?[1,0]:[0,1]),rnd()<.35?1:0];
/* 技の強さ: かぶって強化したぶん × 技のレベルのぶん */
const movePower=(s,m)=>(1+.08*((s.mlv[m.id]||1)-1))*(1+.03*((s.skl?.[m.id]||1)-1));
/* ===== 装備 =====
   1体に1個だけつけられる。hp/atk/def は上がる割合(%)、el があるとその属性のキャラだけがつけられる。
   tr = 特性(星4から)。bt/bst=その属性の技が強くなる en=最初のエネルギー regen=毎ターン回復 drain=与えたダメージで回復
   endure=1回だけ体力1でこらえる revive=1回だけ復活 first=最初の攻撃の倍率 cool=やけどしない
   引きつぎコードには名前(id)で入るので、id は変えない。友達との対戦では、レベルと同じように使わない */
const GEARS={
  sword3: {name:'鉄の剣',        r:3,atk:6},
  shield3:{name:'木の盾',        r:3,def:6},
  cloak3: {name:'旅人のマント',  r:3,hp:7},
  gaunt3: {name:'革の小手',      r:3,atk:3,def:3},
  medal3: {name:'銀のメダル',    r:3,hp:4,atk:3},
  wand3:  {name:'見習いの杖',    r:3,hp:4,def:3},
  ring4:  {name:'火山の腕輪',    r:4,el:'fire', atk:10,tr:{name:'火のいぶき',  note:'火の技が8%強くなる',bt:'fire',bst:.08}},
  drop4:  {name:'水鏡の首飾り',  r:4,el:'water',def:10,tr:{name:'水のいぶき',  note:'水の技が8%強くなる',bt:'water',bst:.08}},
  crown4: {name:'若葉の冠',      r:4,el:'leaf', hp:12, tr:{name:'自然のいぶき',  note:'自然の技が8%強くなる',bt:'leaf',bst:.08}},
  mask4:  {name:'月影の仮面',    r:4,el:'plain',atk:6,def:5,tr:{name:'無のいぶき',note:'無の技が8%強くなる',bt:'plain',bst:.08}},
  sword4: {name:'騎士の剣',      r:4,atk:9,def:3,tr:{name:'先手',  note:'最初の攻撃が1.2倍',first:1.2}},
  shield4:{name:'騎士の盾',      r:4,def:12,tr:{name:'耐火',  note:'やけどしない',cool:1}},
  bell4:  {name:'守りの鈴',      r:4,hp:12,tr:{name:'いやしの音',note:'毎ターン体力が2%回復',regen:.02}},
  blade5: {name:'紅蓮の大剣',    r:5,el:'fire', atk:18,tr:{name:'紅蓮',    note:'火の技が20%強くなり、やけどしない',bt:'fire',bst:.2,cool:1}},
  spear5: {name:'蒼海の三叉槍',  r:5,el:'water',atk:10,hp:10,tr:{name:'潮の満ち引き',note:'水の技が10%強くなり、毎ターン体力が4%回復',bt:'water',bst:.1,regen:.04}},
  bow5:   {name:'世界樹の弓',    r:5,el:'leaf', atk:12,hp:8, tr:{name:'大樹のめぐみ',note:'与えたダメージの15%だけ体力が回復',drain:.15}},
  crown5: {name:'月光の王冠',    r:5,el:'plain',atk:10,def:10,tr:{name:'月の導き',note:'無の技が10%強くなり、最初のエネルギー+1',bt:'plain',bst:.1,en:1}},
  shield5:{name:'竜王の盾',      r:5,def:18,tr:{name:'不屈',    note:'倒れる攻撃を受けても、1回だけ体力1でこらえる',endure:1}},
  boots5: {name:'疾風の靴',      r:5,atk:8,def:8,spd:20,tr:{name:'電光石火',note:'最初の攻撃が1.5倍で、最初のエネルギー+1',first:1.5,en:1}},
  /* 装備ガシャ第二弾 */
  scale3: {name:'うろこの小手',  r:3,gx:'gr2',atk:2,def:4},
  scarf3: {name:'灰の首巻き',    r:3,gx:'gr2',hp:6,def:1},
  match3: {name:'火打ちの小箱',  r:3,gx:'gr2',atk:5,hp:2},
  horn4:  {name:'甲虫の角兜',    r:4,gx:'gr2',atk:7,def:5,tr:{name:'一番角',  note:'最初の攻撃が1.2倍',first:1.2}},
  lamp4:  {name:'残り火の灯籠',  r:4,gx:'gr2',hp:10,atk:2,tr:{name:'消えない火',note:'やけどせず、毎ターン体力が1%回復',regen:.01,cool:1}},
  fan4:   {name:'煙龍の扇',      r:4,gx:'gr2',atk:5,def:4,tr:{name:'煙まとい',note:'最初のエネルギー+1',en:1}},
  fang5:  {name:'大蛇の牙剣',    r:5,gx:'gr2',el:'leaf',atk:15,hp:5,tr:{name:'丸のみ',note:'与えたダメージの15%だけ体力が回復',drain:.15}},
  pipe5:  {name:'紫煙の長煙管',  r:5,gx:'gr2',atk:9,def:9,tr:{name:'紫煙',note:'すべての技が6%強くなり、毎ターン体力が2%回復',bt:'all',bst:.06,regen:.02}},
  shell5: {name:'覇王の甲殻',    r:5,t:5.5,gx:'gr2',def:20,hp:14,tr:{name:'覇王の誇り',note:'1回だけ体力1でこらえ、最初の攻撃が1.3倍',endure:1,first:1.3}},
  crown6: {name:'黒煙の冠',      r:6,gx:'gr2',hp:20,atk:34,def:20,tr:{name:'黒煙赤雷',note:'すべての技が20%強くなり、最初の攻撃が1.5倍で、1回だけ体力1でこらえる',bt:'all',bst:.2,first:1.5,endure:1}},
  /* 武将の装備ガシャ。evade=戦いのはじめに、最初の攻撃を1回かわす */
  kote3:  {name:'鉄の籠手',      r:3,gx:'gr3',atk:4,def:2},
  jin3:   {name:'陣羽織',        r:3,gx:'gr3',hp:5,def:2},
  hachi3: {name:'鉢がね',        r:3,gx:'gr3',hp:2,def:5},
  waraji3:{name:'早足のわらじ',  r:3,gx:'gr3',atk:6,hp:1,spd:8},
  omamori3:{name:'武運のお守り', r:3,gx:'gr3',hp:4,atk:2,def:1},
  horagai4:{name:'出陣のほら貝', r:4,gx:'gr3',atk:6,hp:4,tr:{name:'出陣の合図',note:'最初のエネルギー+1',en:1}},
  menpo4: {name:'赤鬼の面',      r:4,gx:'gr3',atk:8,def:4,tr:{name:'鬼の気迫',note:'最初の攻撃が1.25倍',first:1.25}},
  hata4:  {name:'本陣の旗',      r:4,gx:'gr3',hp:8,def:4,tr:{name:'本陣の守り',note:'毎ターン体力が1.5%回復',regen:.015}},
  yumi4:  {name:'白羽の弓',      r:4,gx:'gr3',el:'plain',atk:10,def:1,tr:{name:'必中のかまえ',note:'無の技が8%強くなる',bt:'plain',bst:.08}},
  tachi5: {name:'暁の大太刀',    r:5,gx:'gr3',el:'fire',atk:16,hp:4,tr:{name:'日の出の一太刀',note:'火の技が12%強くなり、最初の攻撃が1.3倍',bt:'fire',bst:.12,first:1.3}},
  yoroi5: {name:'蒼龍の大鎧',    r:5,gx:'gr3',el:'water',def:12,hp:12,tr:{name:'龍のうろこ',note:'1回だけ体力1でこらえ、毎ターン体力が2%回復',endure:1,regen:.02}},
  yari5:  {name:'竹林の十文字槍',r:5,gx:'gr3',el:'leaf',atk:13,def:7,tr:{name:'千の竹',note:'自然の技が10%強くなり、与えたダメージの8%だけ回復',bt:'leaf',bst:.1,drain:.08}},
  kasa5:  {name:'黒傘と妖刀',    r:5,t:5.5,gx:'gr3',atk:17,def:15,tr:{name:'時雨のかまえ',note:'相手の最初の攻撃をかわし、自分の最初の攻撃が1.3倍',evade:1,first:1.3}},
  senjin6:{name:'天魔の千刃',    r:6,gx:'gr3',hp:18,atk:32,def:22,tr:{name:'千刃乱舞',note:'すべての技が18%強くなり、相手の最初の攻撃をかわし、1回だけ体力1でこらえる',bt:'all',bst:.18,evade:1,endure:1}},
  /* クリスマスの装備ガシャ */
  tebuk3:{name:'雪よけの手袋',r:3,gx:'xmg',atk:3,def:4},
  eri3:{name:'白狐のえりまき',r:3,gx:'xmg',hp:5,def:2},
  tama3:{name:'硝子の飾り玉',r:3,gx:'xmg',hp:4,atk:3},
  rosok3:{name:'聖夜の燭台',r:3,gx:'xmg',atk:6,hp:1},
  suzu3:{name:'銀の足鈴',r:3,gx:'xmg',hp:3,def:1,spd:8},
  rease4:{name:'柊の輪飾り',r:4,gx:'xmg',hp:9,def:3,tr:{name:'常緑の守り',note:'毎ターン体力が1.5%回復',regen:.015}},
  fukuro4:{name:'贈り物の大袋',r:4,gx:'xmg',hp:4,atk:6,tr:{name:'とっておき',note:'最初のエネルギー+1',en:1}},
  tuno4:{name:'雪鹿の角飾り',r:4,gx:'xmg',atk:9,def:3,tr:{name:'雪原のひと駆け',note:'最初の攻撃が1.25倍',first:1.25}},
  turara4:{name:'氷柱の杖',r:4,gx:'xmg',el:'water',atk:10,hp:2,tr:{name:'冬の声',note:'水の技が8%強くなる',bt:'water',bst:.08}},
  ono5:{name:'霜巨人の大斧',r:5,gx:'xmg',el:'water',atk:16,def:4,tr:{name:'霜の一撃',note:'水の技が12%強くなり、最初の攻撃が1.3倍',bt:'water',bst:.12,first:1.3}},
  ken5:{name:'灯火の聖剣',r:5,gx:'xmg',el:'fire',atk:14,hp:6,tr:{name:'消えない灯',note:'火の技が10%強くなり、毎ターン体力が2%回復',bt:'fire',bst:.1,regen:.02}},
  koromo5:{name:'深緑の聖衣',r:5,gx:'xmg',el:'leaf',hp:13,def:11,tr:{name:'森の加護',note:'1回だけ体力1でこらえ、自然の技が8%強くなる',endure:1,bt:'leaf',bst:.08}},
  hosi5:{name:'聖夜の一番星',r:5,t:5.5,gx:'xmg',hp:8,atk:14,def:10,tr:{name:'みちびきの光',note:'すべての技が8%強くなり、最初のエネルギー+1',bt:'all',bst:.08,en:1}},
  kan6:{name:'世界樹の星冠',r:6,gx:'xmg',hp:24,atk:28,def:22,tr:{name:'聖夜の奇跡',note:'倒れても1回だけ体力40%で復活し、すべての技が15%強くなる',revive:.4,bt:'all',bst:.15}},
  orb6:   {name:'創世のオーブ',  r:6,hp:25,atk:25,def:25,tr:{name:'天地創世',note:'倒れても1回だけ体力半分で復活。すべての技が15%強くなる',revive:.5,bt:'all',bst:.15}}};
for(const k in GEARS)GEARS[k].type=GEARS[k].el||'plain';
/* かぶって強化すると、上がる割合が1段階ごとに1割ずつ大きくなる */
/* lv=かぶった数(1つで1割ずつ) gl=育てたレベル(1つで5%ずつ) */
const MAX_GEAR=10,gearUp=(id,k,lv=1,gl=1)=>(GEARS[id]?.[k]||0)*(1+.1*(lv-1)+.05*(gl-1)),canWear=(id,c)=>!GEARS[id].el||GEARS[id].el===CHARS[c].type;
/* 倒れそうなとき、特性でこらえる */
function rescue(s){const t=s.tr;if(s.hp||s.saved||!t||!(t.endure||t.revive))return 0;s.saved=1;s.hp=t.revive?Math.round(s.max*t.revive):1;return s.hp}
/* ===== 進化の素材 =====
   S.mat に数を入れる。かけら(k+属性)=同じ属性の敵のステージ 結晶(c+属性)=同じ属性のボス 核(hs)=極と幻がかぶった時、最難関のボスで1%。
   はじめて勝った時は必ず1個、2回目からは40%。id は保存データに入っているので変えない */
const MATEL={fire:'f',water:'w',leaf:'l',plain:'p'},MATS={hs:{name:'極星の核'}},T_MAT=['kf','kw','kl','kp','cf','cw','cl','cp','hs'],MATP=.4,COREP=.01;
for(const t in MATEL){MATS['k'+MATEL[t]]={name:TYPES[t].name+'のかけら',t};MATS['c'+MATEL[t]]={name:TYPES[t].name+'の結晶',t}}
/* 進化にいる素材と数 */
const evoNeed=id=>{const c=CHARS[id],e=MATEL[c.type];return c.r===6||c.t===5.5?['hs',1]:c.r===5?['c'+e,3]:c.r===4?['k'+e,6]:['k'+e,3]};
/* 勝った時に落ちるもの。type=相手の属性 first=はじめての勝ち top=最難関のボス */
const matDrop=(type,boss,first,top,rnd=Math.random)=>[...(first||rnd()<MATP?[(boss?'c':'k')+MATEL[type]]:[]),...(top&&rnd()<COREP?['hs']:[])];
const addMat=(S,k,n=1)=>{(S.mat||={})[k]=(S.mat[k]||0)+n};
/* 素材ができる前のデータ: もうレベルが届いているキャラは素材なしで進化でき(ef)、極と幻のかぶりは、その数だけ核になる */
function seedMat(s){if(s.mat&&typeof s.mat==='object'&&!Array.isArray(s.mat))return s;s.mat={};let n=0;for(const k in s.chars||{}){const c=s.chars[k],q=CHARS[k];if(!q||!c)continue;if(!c.evo&&c.lv>=q.evo.lv)c.ef=1;if(evoNeed(k)[0]==='hs')n+=Math.min(k==='sera'?1:9,Math.max(0,(c.n|0)-1))}if(n)s.mat.hs=n;return s}
/* ---------- ランク(遊ぶ人のレベル) ----------
   戦いの経験値と同じ数が S.rx にたまり、ランクが上がる。1から1000まで。ランクだけで強さは変わらない。
   いつも S.rx から計算する(ランクそのものは保存しない)。次までに必要な数は 60 から始まり、12 ずつふえる */
const RANKMAX=1000,rankNeed=r=>60+12*(r-1),rankSum=r=>(r-1)*60+6*(r-1)*(r-2);
/* ためた数 → {r:ランク, x:このランクでたまった数, n:次までの数} */
function rankAt(v){v=Math.max(0,Math.floor(v)||0);let r=Math.min(RANKMAX,Math.floor((-42+Math.sqrt(1764+24*v))/12)+1);while(r<RANKMAX&&rankSum(r+1)<=v)r++;while(r>1&&rankSum(r)>v)r--;const n=rankNeed(r);return r>=RANKMAX?{r,x:n,n,max:1}:{r,x:v-rankSum(r),n}}
const RXCAP=rankSum(RANKMAX),addRank=(s,n)=>{s.rx=Math.min(RXCAP,(s.rx||0)+n)};
/* ランクができる前のデータ: 勝ったことのあるステージの分を、はじめに入れる */
function seedRank(s){if(Number.isFinite(s.rx))return s;let v=0;const w=st=>v+=30+rankOf(st)*8;for(let i=1;i<Math.min(s.stage|0,400);i++)w(i);for(let i=1;i<Math.min(s.stage2|0,400);i++)w(CH2+i);s.rx=Math.min(RXCAP,v);return s}
/* 結果の窓の1行。a=前の数 b=後の数 */
const rankRow=(a,b)=>{const p=rankAt(a),q=rankAt(b),up=q.r>p.r,k=o=>Math.round(o.x/o.n*100);return`<div class="rzr${up?' up':''}"><b>ランク<strong>${q.r}</strong></b><i style="--a:${up?0:k(p)}%;--b:${k(q)}%"></i><small>${q.max?'最大':up?'ランクアップ！':`あと${q.n-q.x}`}</small></div>`};
/* ===== ガシャ =====  キャラ、技、装備の3種類。RATE は出る確率(%)。ゲーム内のコインだけで回します */
/* 6=幻。どのガシャにも、0.1%で出ます */
const RATE={char:{6:.1,5:6,4:24,3:69.9},move:{6:.1,5:6,4:24,3:69.9},gear:{6:.1,5:6,4:24,3:69.9},rep:{6:.1,5.5:1,5:5,4:24,3:69.9},smk:{6:.1,5.5:1,5:5,4:24,3:69.9},mv2:{6:.1,5.5:1,5:5,4:24,3:69.9},gr2:{6:.1,5.5:1,5:5,4:24,3:69.9},bus:{6:.1,5.5:1,5:5,4:24,3:69.9},mv3:{6:.1,5.5:1,5:5,4:24,3:69.9},gr3:{6:.1,5.5:1,5:5,4:24,3:69.9},xmc:{6:.1,5.5:1,5:5,4:24,3:69.9},xmm:{6:.1,5.5:1,5:5,4:24,3:69.9},xmg:{6:.1,5.5:1,5:5,4:24,3:69.9}},COST1=100,COST10=1000,PITY=50,MAX_DUP=5;
/* 凸: 同じキャラがかぶるたびに1段階。1段階ごとに TOTSU ぶん強くなる  EVO=進化したときに上がる割合(%) */
const MAX_TOTSU=5,TOTSU=.04,EVO={hp:15,atk:12,def:10};
/* 「限定」と出すのは、クリスマスなど期間限定のものだけ(gx が xm〜 のガシャと、ev:1 のキャラ)。lim は「ガシャから出さない」の印で、物語で仲間になるキャラにもついている */
const evOnly=c=>!!c&&(!!c.ev||/^xm/.test(c.gx||'')),evTag=c=>evOnly(c)?' <span class="lim">期間限定</span>':'';
const POOLS={char:Object.keys(CHARS).filter(id=>!CHARS[id].lim&&!CHARS[id].gx).map(id=>({k:'char',id,r:CHARS[id].r})),move:Object.keys(MOVES).filter(id=>!MOVES[id].boss&&!MOVES[id].gx&&!['tackle','guard','rest'].includes(id)).map(id=>({k:'move',id,r:MOVES[id].r})),gear:Object.keys(GEARS).filter(id=>!GEARS[id].gx).map(id=>({k:'gear',id,r:GEARS[id].r})),...Object.fromEntries([['rep','char',CHARS],['smk','char',CHARS],['mv2','move',MOVES],['gr2','gear',GEARS],['bus','char',CHARS],['mv3','move',MOVES],['gr3','gear',GEARS],['xmc','char',CHARS],['xmm','move',MOVES],['xmg','gear',GEARS]].map(([g,k,tb])=>[g,Object.keys(tb).filter(id=>tb[id].gx===g).map(id=>({k,id,r:tb[id].r,t:tb[id].t}))]))};
/* 確率の段。1%の「極」だけ 5.5、ほかは星の数と同じ */
const tierOf=p=>p.t||p.r;
/* ラインナップに出す、1つずつの確率(%) */
const oddsOf=(k,r)=>RATE[k][r]/POOLS[k].filter(p=>tierOf(p)===r).length;
/* 1回引く。k=どちらのガシャか min=最低のレア度 */
function draw(k,min=3,rnd=Math.random){let x=rnd()*100,r=3;for(const q of[6,5.5,5,4]){x-=RATE[k][q]||0;if(x<0){r=q;break}}r=Math.max(r,min);const l=POOLS[k].filter(p=>tierOf(p)===r);return l[rnd()*l.length|0]}
/* n回引いて、もちもの S に入れる。10回なら星4以上が1つ確定、50回以内に星5が確定(ガシャごとに数える) */
/* 最初の10連は、ガシャごとに1回だけ無料 */
const freeTen=(S,k)=>!S.free?.[k];
function pull(S,k,n,rnd=Math.random){const out=[];if(n>=10&&freeTen(S,k))(S.free||={})[k]=1;else S.coins-=n>=10?COST10:COST1*n;
  S.pt||={};for(let i=0;i<n;i++){S.pt[k]=(S.pt[k]||0)+1;S.pity[k]=(S.pity[k]||0)+1;const sure=n>=10&&i===n-1&&!out.some(o=>o.r>3),p=draw(k,S.pity[k]>=PITY?5:sure?4:3,rnd);if(p.r>=5)S.pity[k]=0;out.push({...p,...gain(S,p)})}return out}
function gain(S,p){if(p.k==='char'){const c=S.chars[p.id];if(!c){addChar(S,p.id);return{isNew:true}}const core=evoNeed(p.id)[0]==='hs'?{core:1}:{};if(core.core)addMat(S,'hs');if(c.n<=MAX_TOTSU){c.n++;return{totsu:c.n-1,...core}}}
  else{const o=p.k==='gear'?S.gear||={}:S.moves,v=o[p.id];if(!v){o[p.id]=1;return{isNew:true}}if(v<MAX_DUP){o[p.id]++;return{lv:v+1}}}
  /* もう最大のもの: 育成アイテムになる(キャラと装備=しずく、技=巻物) */
  const g=p.k==='move'?'scroll':'drop',n=OVER[tierOf(p)];S.grow||={drop:0,scroll:0};S.grow[g]=(S.grow[g]||0)+n;return{full:true,gk:g,gn:n}}
/* 天井: 1回引くごとに1ポイント(ガシャごと)。ためると、極か幻と交換できる */
const TRADE={5.5:200,6:500};
const OVER={3:1,4:2,5:5,5.5:20,6:50};
const canGrow=(S,p)=>p.k==='char'?!S.chars[p.id]||S.chars[p.id].n<=MAX_TOTSU:((p.k==='gear'?S.gear?.[p.id]:S.moves[p.id])||0)<MAX_DUP;
function trade(S,k,p){const c=TRADE[tierOf(p)];if(!c||(S.pt?.[k]||0)<c||!canGrow(S,p))return null;S.pt[k]-=c;return{...p,...gain(S,p)}}
function addChar(S,id){const g=CHARS[id].sig;S.chars[id]={lv:1,xp:0,n:1,set:['tackle',g,'guard','rest']};S.moves[g]??=1}
const newSave=()=>{const S={chars:{},moves:{tackle:1,guard:1,rest:1},coins:2000,stage:1,bag:{},grow:{drop:3,scroll:2},skill:{},free:{},gear:{},sel:'cat',mat:{},pity:{char:0,move:0,gear:0,rep:0,smk:0,mv2:0,gr2:0,bus:0,mv3:0,gr3:0,xmc:0,xmm:0,xmg:0},seen:{}};addChar(S,'cat');return S};
const winCoins=(stage,boss)=>boss?700:Math.round(78+Math.min(stage,20)*2.7);
/* 技セットの条件: エネルギー0の技と、攻撃の技が1つずつは必要 */
const setOk=l=>new Set(l).size===4&&l.some(i=>!MOVES[i].cost)&&l.some(i=>MOVES[i].pow);

const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
/* MAX_LV=キャラのレベルの上限。上限ができる前に99をこえた人は、そのまま残す(下げない) */
const MAX_LV=99,needXp=lv=>30+lv*15;
/* 高いレベルほど、上がるのに経験値が多くいる(レベル10までは同じ、99までの合計で約1.3倍)。needXp は引きつぎコードが使うので変えず、入る量のほうを小さくする。画面に出す数は、いる量のほうを大きくして見せる */
const xpMul=lv=>1+.42*clamp((lv-10)/70),xpShow=(lv,x)=>Math.round(x*xpMul(lv)),xpLeft=c=>Math.ceil((needXp(c.lv)-c.xp)*xpMul(c.lv)-1e-6);
function gainXp(c,n){let up=0;while(n>0&&c.lv<MAX_LV){const q=xpLeft(c);if(n>=q){n-=q;c.xp=0;c.lv++;up++}else{c.xp=Math.min(needXp(c.lv)-1,c.xp+Math.max(1,Math.round(n/xpMul(c.lv))));n=0}}if(c.lv>=MAX_LV)c.xp=0;return up}
function newSide(id,o={}){const c=o.def||CHARS[id],st=o.duel&&c.duel||c.st,lv=o.lv||1,up=1+.06*(lv-1),bag=o.bag||{},n=k=>bag[k]||0,wn=k=>o.wb?.[k]||0,dup=1+TOTSU*((o.n||1)-1),dk=o.dk===1&&o.evo&&c.alt||null,ev=k=>(o.evo&&!o.look?1+(dk?.up||EVO)[k]/100:1)*(1+gearUp(w?.id,k,w?.lv,w?.gl)/100),w=o.wear,tr=GEARS[w?.id]?.tr,
  hp=Math.round(100*ev('hp')*st.hp*up*dup*(1+.04*n('berry')+.1*wn('berry')+.08*n('pot')+.08*n('cinder')+.08*n('suzu')+.08*n('spring'))*(o.hp||1));
  return{id,look:dk?.look||id+(o.evo?'+':''),au:o.au,totsu:o.totsu??(o.n?Math.min(MAX_TOTSU,o.n-1):0),type:c.type,name:dk?.name||(o.evo&&c.evo?c.evo.name:c.name),lv,max:hp,hp,atk:ev('atk')*st.atk*up*dup*(1+.03*n('fang')+.08*wn('fang')+.08*n('acorn')+.08*n('wind')+.08*n('geoheart'))*(o.atk||1),def:ev('def')*st.def*(1+.03*(lv-1))*dup*(1+.03*n('stone')+.08*wn('stone')+.08*n('pearl')+.08*n('frostgem')+.08*n('shroom')),spd:(c.st.spd||1)*(1+.006*(lv-1))*(1+gearUp(w?.id,'spd',w?.lv,w?.gl)/100),gear:w?.id,tr,saved:0,struck:0,en:Math.min(MAX_EN,1+(tr?.en||0)+Math.min(2,n('cell')+wn('cell'))+n('lamp')+(!o.duel&&c.en||0)),
    moves:o.moves,mlv:o.mlv||{},skl:o.skl||{},guard:false,counter:0,burn:0,up:1,upT:0,df:1,dfT:0,stun:false,evade:tr?.evade?99:0,seal:0,wound:0,ward:0,rest:0,boss:!!o.boss,duel:!!o.duel,sig:c.sig,angry:false,turn:0}}
/* 止める効果(休み、封じる)を受けたり、攻撃をかわされたりした側には「守り(ward)」がつく。守りの間は、止める技もかわす技もきかず、必ず動ける。
   キャラや技に関係なく、useMove の中だけで決めるので、これから足す技にも効く。HOLD=止められた時 DODGE=かわされた時の、守りの長さ(かかった番も数える) */
/* クリティカルの起きやすさと強さ。装備の特性 tr.crit があれば足す(ナイトの装備から) */
const CRIT=.08,CRITX=1.5;
const HOLD=5,DODGE=4,guardUp=(s,n)=>{s.ward=Math.max(s.ward||0,n)};
/* 相手に攻撃させない技(休み、封じる、かわす)。使った次の自分の番は、この仲間の技をどれも使えない */
const holds=m=>!!(m.halt||m.stun||m.seal||m.evade)&&m.cost>0;for(const m of Object.values(MOVES))if(holds(m)&&m.note)m.note+='。次の自分の番は、止める技、封じる技、かわす技を使えない。一度きいた相手には、しばらくきかない';
/* 大技を封じられている間は、エネルギー3以上の技を使えない */
const canUse=(s,m)=>s.en>=m.cost&&!(s.seal&&m.cost>=3&&!m.free)&&!(s.rest&&holds(m)&&!m.free);
const match=(a,b)=>TYPES[a].beats===b?STRONG:TYPES[b].beats===a?WEAK:1;
/* 技を1つ使う。使った結果を返す */
function useMove(a,b,m,timing=1,field='open',rnd=Math.random){
  const f=FIELDS[field],r={hits:[],t:1};if(holds(m))a.rest=2;a.en=clamp(a.en-(m.free?0:m.cost)+(m.gain||0),0,MAX_EN);
  if(m.guard){a.guard=true;a.counter=m.counter||0}
  if(m.up){a.up=m.up;a.upT=3}if(m.df){a.df=m.df;a.dfT=3}
  if(m.evade&&!m.pow)a.evade=2;
  if(m.heal&&!a.wound){r.heal=Math.min(Math.round(a.max*m.heal*movePower(a,m)*(f.heal||1)*(a.boss?.3:1)),a.max-a.hp);a.hp+=r.heal}
  if(!m.pow)return r;
  if(m.wipe){r.wiped=b.upT||b.dfT||b.evade;b.up=b.df=1;b.upT=b.dfT=b.evade=0}
  if(m.evade)a.evade=2;
  if(m.miss&&rnd()<m.miss){r.miss=true;return r}
  if(b.evade){/* 99=装備の「最初の攻撃をかわす」。守りがあっても、1回はかわせる */if(!a.ward||b.evade>9){b.evade=0;r.miss=r.dodged=true;guardUp(a,DODGE);return r}r.read=true;b.evade=0}
  {const q=slipOf(a,b,m);if(q&&rnd()<q){r.miss=r.slip=true;return r}}
  r.t=match(m.type,b.type);r.blocked=b.guard&&!m.pierce;
  /* クリティカル: どちら側にも起きる。ボスがためて出す大技だけは起きない(まもりで受ける前提の強さなので) */if(!m.mega&&rnd()<CRIT+(a.tr?.crit||0))r.crit=true;
  const base=m.pow*(r.crit?CRITX:1)*movePower(a,m)*timing*r.t*(m.type===a.type?1.15:1)*(f.type===m.type?1.2:1)*(m.cost>=3&&f.big||1)*(m.low?2-a.hp/a.max:1)*a.up*(a.angry?1.15:1)*(m.mega?a.seal?.8:m.mega:1)*(m.r===6&&a.duel?.72:1)*(a.tr?.bst&&(a.tr.bt===m.type||a.tr.bt==='all')?1+a.tr.bst:1)*(!a.struck&&a.tr?.first||1)*a.atk/(b.def*b.df);if(!a.struck&&a.tr?.first)r.first=true;a.struck=1;
  let full=0;for(let i=0;i<(m.hits||1);i++){const raw=base*(.9+rnd()*.2),d=Math.max(1,Math.round(raw*(r.blocked?GUARD:1)));full+=raw;b.hp=Math.max(0,b.hp-d);r.hits.push(d)}
  const sum=r.hits.reduce((x,y)=>x+y,0);
  if(!b.hp)r.saved=rescue(b);
  const suck=(m.drain||0)*(a.boss?.5:1)+(a.tr?.drain||0);if(suck&&!a.wound){r.heal=Math.min(Math.round(sum*suck),a.max-a.hp);a.hp+=r.heal}
  if(m.steal&&!r.blocked){r.stole=Math.min(m.steal,b.en);b.en-=r.stole;a.en=Math.min(MAX_EN,a.en+r.stole)}
  if(m.burn&&!r.blocked&&b.hp&&!b.tr?.cool){b.burn=m.burn;r.burn=true}
  /* 必ず止める技は、つづけて効かない(ward の間は休みにならない)。友達との対戦では1回だけ */
  const free=b.ward;if(!r.blocked&&b.hp&&(m.halt||m.stun&&rnd()<m.stun*(b.boss?.5:1))){if(free)r.warded=true;else{b.stun=r.stun=true;b.stunBy=m.type;guardUp(b,m.halt&&b.duel?99:HOLD)}}
  if(m.seal&&!r.blocked&&b.hp&&!free){b.seal=m.seal+1;r.seal=true;guardUp(b,m.seal+HOLD-1)}else if(m.seal&&free&&!r.blocked&&b.hp)r.warded=true;if(m.wound&&!r.blocked&&b.hp){b.wound=m.wound+1;r.wound=true}
  if(b.counter&&r.blocked){r.back=Math.round(full*b.counter*(a.boss?.6:1));a.hp=Math.max(0,a.hp-r.back);if(!a.hp)r.rose=rescue(a)}
  return r}
/* ターンの終わり: やけどのダメージと、効果の残りターン */
function endTurn(s){let d=0;s.guard=false;s.counter=0;s.rose=s.mend=0;if(s.burn&&s.hp){s.burn--;d=Math.max(1,Math.round(s.max*(s.boss?.02:.06)));s.hp=Math.max(0,s.hp-d);if(!s.hp)s.rose=rescue(s)}
  if(s.tr?.regen&&s.hp&&!s.wound){s.mend=Math.min(Math.round(s.max*s.tr.regen),s.max-s.hp);s.hp+=s.mend}
  if(s.upT&&!--s.upT)s.up=1;if(s.dfT&&!--s.dfT)s.df=1;for(const k of['seal','wound','ward','evade','rest'])if(s[k]&&s[k]<99)s[k]--;return d}
/* コンピューターの考え方。ボスは4ターンごとに力をためて、次のターンに必殺技を出す */
const CHARGE={id:'charge',name:'力をためる',charge:1,cost:0,act:'aura'};
/* エネルギーを使わない技がない技の組(相手だけ)。「たいあたり」を足して動けるようにした分、foeFor でこうげきを少し下げてある */
const noFree=l=>l.every(i=>MOVES[i].cost);
function foeThink(f,p,rnd=Math.random){
  if(f.boss){f.turn++;if(f.turn%4===3)return CHARGE;if(f.turn%4===0)return{...MOVES[f.sig],free:1,mega:1.45}}
  /* エネルギーを使わない技がない相手は、「たいあたり」も使える。ないと、エネルギーが0になった時に、ずっと何もできなくなる(確認は nomove.js) */
  const l=(noFree(f.moves)?[...f.moves,'tackle']:f.moves).map(i=>MOVES[i]).filter(m=>canUse(f,m)),w=l.map(m=>{
    if(m.pow)return m.pow*(m.hits||1)*match(m.type,p.type)*(1+m.cost*.35);
    if(m.heal&&!f.wound)return f.hp<f.max*.45?70:0;if(m.guard)return p.en>=3?22:3;if(m.up||m.df)return(m.up?f.upT:f.dfT)?0:18;return 4});
  let x=rnd()*w.reduce((a,b)=>a+b,0);for(let i=0;i<l.length;i++)if((x-=w[i])<=0)return l[i];return l[0]}
const isBoss=st=>nodeAt(st)===nodesOf(st)-1;
/* ===== 冒険の物語 =====  ここの文章を書きかえると、物語が変わります
   [だれが話すか, せりふ]。だれが: popo=ポポロン(案内役) / キャラのid / ボスのid
   open=ワールドに着いたとき  before=ボス戦の前  after=ボスに勝ったあと
   foes=ステージ1〜4の相手  fields=ステージ1〜5の場所  boss=ボスのid  join=仲間になる限定キャラ  gift=宝箱の中身 */
const WORLDS=[
 {name:'ほかほか火山',land:'hot',foes:['mochi','turtle','bear','cat'],fields:['open','open','hot','hot','hot'],boss:'golem',join:'poco',gift:'pot',
  open:[['popo','やっと会えた！ぼくはポポロン。このゆらゆら島で、わたげを飛ばしてるよ。'],['popo','たいへんなんだ。黒いモヤが島に広がって、4人の守り神があばれだしちゃった。'],['popo','本当はみんな、やさしい子なんだ。いっしょに助けに行ってくれる？']],
  before:[['golem','グオオオ！オレの山に、だれも近づくなー！'],['popo','火山の守り神だ！モヤのせいで、熱くなりすぎてるみたい。'],['popo','力をためたら、大技の合図。「まもる」でふせごう！']],
  after:[['poco','……あれ？オレ、なにしてたんだ？'],['popo','モヤが消えて、本当のすがたに戻ったよ！'],['poco','オレ、ポコガン！こわい夢を見てたみたいだ。助けてくれて、ありがとな！'],['poco','おれいに、頭の火山で焼きいもを焼いてやる。オレもいっしょに連れてってくれ！']]},
 {name:'きらきらの海',land:'water',foes:['pen','sheep','bear','whale'],fields:['water','water','water','water','water'],boss:'jelly',join:'ruri',gift:'pearl',
  open:[['popo','わあ、海だ！でも、いつもの歌が聞こえないね。'],['poco','モヤは海の底から来てるぞ。オレ、泳げないけどがんばる！']],
  before:[['jelly','しずかに……。わたくしの海で、音を立てないで。'],['popo','歌が大好きだった、海の守り神なのに……。'],['poco','目をさましてもらおうぜ！']],
  after:[['ruri','まあ……。わたくし、ずっと耳をふさいでいたのね。'],['ruri','だれも歌を聞きに来ない夢を見て、さみしくなってしまったの。'],['popo','みんな、また聞きたがってるよ！'],['ruri','うれしい！わたくしはルリネ。これからは、あなたのとなりで歌うわね。']]},
 {name:'まよいの大森林',land:'grass',foes:['mush','rabbit','turtle','deer'],fields:['grass','grass','grass','grass','grass'],boss:'tree',join:'koda',gift:'acorn',
  open:[['popo','木が大きすぎて、空が見えないよ。'],['ruri','同じ道を、ぐるぐる回っている気がするわ。'],['popo','森の守り神が、道をかくしてるんだ。気をつけて進もう。']],
  before:[['tree','立ち去れ。この森には、もうだれも入れぬ。'],['popo','むかしは、みんなの遊び場だったんだよ。'],['tree','遊んだあとは、だれもが帰ってしまう。ならば、はじめから来なければよい！']],
  after:[['koda','うう……ごめんなさい。ぼく、おいていかれるのが、いやだったんだ。'],['poco','なんだ、それならいっしょに来ればいいじゃんか！'],['koda','いいの？ぼく、コダモ。頭の葉っぱで、あしたの天気がわかるよ！']]},
 {name:'ほしぞらの城',land:'dark',foes:['mochi','pen','moon','dragon'],fields:['dark','dark','dark','dark','dark'],boss:'dark',join:'yoru',gift:'lamp',
  open:[['koda','ここから先は、ずっと夜だよ。あしたの天気は……わからない。'],['popo','黒いモヤは、あのお城から出てる。'],['popo','きっと、最後の守り神がいるんだ。みんなで行こう！']],
  before:[['dark','よく来たな。だが、夜になれば、みな眠ってしまう。'],['dark','だれもおれを見ない。ならば島じゅうを、ずっと夜にしてやる！'],['popo','モヤの正体は、さみしい気持ちだったんだ……！']],
  after:[['yoru','……ばれちゃった。ぼくはヨルノ。本当は、暗いのがこわいんだ。'],['yoru','みんなが寝たあと、ひとりで夜を見はるのが、さみしくて。'],['ruri','それなら、夜はわたくしが子守歌を歌うわ。'],['poco','オレは夜食の焼きいも係な！'],['yoru','うん……！もう、こわくない。ぼくも仲間に入れて！'],['popo','モヤが晴れたよ！見て、流れ星があんなに！'],['popo','決めた。ぼくも、きみの仲間になる。これからもずっといっしょだよ！']]}];
/* ===== 第2章 =====  ステージは S.stage2 に、第1章(S.stage)とは別に数える。番号は CH2+1 から。周回はない
   foes の gear は、相手がつけている装備。moves を書くと、技の組み合わせを変えられる */
const WORLDS2=[
 {name:'こおりの霊峰',land:'snow',join:'yuki',gift:'frostgem',boss:'frost',fields:['snow','snow','snow','snow','snow'],
  foes:[{id:'pen',gear:['drop4',1],moves:['tackle','whirl','mist','bubble']},{id:'sheep',gear:['drop4',2],moves:['jab','thief','breaker','star']},{id:'whale',gear:['shield4',2],moves:['tackle','wave','whirl','bubble']},{id:'moon',gear:['mask4',3],moves:['jab','meteor','focus','breaker']}],
  open:[['popo','たいへん！モヤが晴れたら、海の向こうに、見たことのない島があらわれたんだ。'],['yoru','あの高い山……ぼくが夜を見はっていたころから、ずっと雲にかくれていたよ。'],['popo','だれかが、助けを呼んでる声がする。行ってみよう！'],['popo','ゆらゆら島の冒険は、上の「島の地図」から、いつでもつづきができるからね。']],
  before:[['frost','帰れ……。この山は、もう春を待たぬ。'],['popo','すごい寒さ！山のあるじまで、こおりついちゃってる。'],['poco','オレの火で、とかしてやる！あつくなりすぎるなよ、オレ！']],
  after:[['yuki','……あったかい。オイラ、ねむってたのか？'],['ruri','まあ、こんなに小さな子が、山のあるじだったのね。'],['yuki','雲の上から灰がふってきて、それから、なにも聞こえなくなったんだ。'],['yuki','オイラはユキガル。はなは利くぞ。灰のにおいを、たどってやる！']]},
 {name:'雲の上の遺跡',land:'ruin',join:'sora',gift:'wind',boss:'griff',fields:['ruin','ruin','ruin','ruin','ruin'],
  foes:[{id:'deer',gear:['crown4',3],moves:['seed','drain','world','thorn']},{id:'rabbit',gear:['ring4',4],moves:['spark','volcano','cheer','breaker']},{id:'mush',gear:['bow5',1],moves:['seed','drain','pollen','thorn']},{id:'dragon',gear:['blade5',1],moves:['spark','magma','volcano','flare']}],
  open:[['popo','わあ……雲の上に、町のあとがある！'],['yuki','くんくん。灰のにおいは、もっと上からだ。'],['koda','石のかべに、なにか書いてある。「空の番人、門を守りて千年」だって。']],
  before:[['griff','シンニュウシャ、カクニン。門ヲ、守ル。'],['yuki','こいつ、よろいの中から、泣いてる声がするぞ！'],['popo','千年も、ひとりで門を守ってたのかな……。もう休んでいいって、つたえよう！']],
  after:[['sora','……交代の時間、ですか？わたし、ちゃんと守れましたか？'],['popo','うん。千年間、おつかれさま！'],['sora','よかった……。わたしはグリノ。門の向こうから、黒いけむりが来るのを止めていたのです。'],['yuki','灰のにおいは、その門の向こうだ。'],['sora','門を開けるには、まだ準備がいります。それまで、いっしょに力をつけましょう！']]},
 {name:'門の向こうの灰の都',land:'ash',join:'hoku',gift:'cinder',boss:'iburi',fields:['ash','ash','ash','ash','ash'],
  foes:[{id:'haro',gear:['scarf3',4],moves:['jab','star','breaker','focus']},{id:'kasu',gear:['fan4',2],moves:['bubble','whirl','thief','wave']},{id:'kun',gear:['lamp4',3],moves:['spark','rinka','volcano','magma']},{id:'okibi',gear:['lamp4',3],a:.6,moves:['rinka','magma','kagura','flare']}],
  open:[['sora','みなさん、おまたせしました。門が、開きます！'],['popo','わっ、灰だらけだ……。でも、大きな町だったみたい。'],['yuki','くんくん。灰のにおいの、もとはここだ。'],['ruri','建物のおくで、赤い火がひとつだけ、くすぶっているわ。']],
  before:[['iburi','……まだ、消えてはならぬ。わが火が消えれば、この都は、本当に終わる……。'],['poco','こいつ、燃えるものがもうないのに、無理に燃えつづけてる！'],['sora','その煙が、雲の下までとどいて、守り神たちをくるしめていたのですね。'],['popo','ひとりで火を守らなくていいって、つたえよう！']],
  after:[['hoku','……あれ？ぼく、小さくなってる。火は？都の火は、消えちゃった？'],['poco','消えてないぞ。ほら、おまえの中で、ちゃんと燃えてる！'],['hoku','ほんとだ……あったかい。ぼくはホクチ。みんなの家をあたためる、炉の火だったんだ。'],['yoru','見て。灰の下から、草の芽が出てる。'],['sora','千年ぶりの、春ですね。'],['popo','これで、空も海も、門の向こうも元どおり！ホクチ、いっしょに島へ帰ろう！']]},
 {name:'灯りキノコの森',land:'glow',join:'tomo',gift:'shroom',boss:'myco',fields:['glow','glow','glow','glow','glow'],
  foes:[{id:'aoga',gear:['drop4',4],moves:['bubble','doku','whirl','mist']},{id:'shino',gear:['fang5',1],moves:['seed','kakure','thorn','drain']},{id:'mush',gear:['bow5',3],moves:['seed','pollen','drain','judge']},{id:'shien',gear:['pipe5',2],moves:['seed','shienso','drain','world']}],
  open:[['hoku','ねえ、みんな。都の炉の下から、だれかの寝息が聞こえるんだ。'],['popo','ほんとだ！床に、階段がある……。すごく深いよ。'],['yuki','くんくん。土と、水と……光のにおいがするぞ。'],['popo','光のにおいって、なに！？よし、下りてみよう！']],
  before:[['myco','しずかに……。わたしの森は、いま、夢を見ているの。'],['koda','木もキノコも、みんな眠ってる。起きられないみたい。'],['myco','起きれば、地の底が真っ暗なことを思い出してしまう。だから、ずっと夢の中にいればよいのです。'],['popo','でも、夢の中じゃ、いっしょに遊べないよ！']],
  after:[['tomo','……ふわぁ。おはよう。ぼく、また寝すごしちゃった？'],['ruri','まあ、女王さまの正体は、こんなに小さな灯りの子だったのね。'],['tomo','ぼくはトモリ。地の底のみんなに、灯りをくばる係なんだ。'],['tomo','でも、だれも帰ってこなくなって……ひとりで灯しているのが、つらくなって。'],['hoku','わかるよ。ぼくも、ひとりで燃えてたから。ふたりなら、二倍明るいね！']]},
 {name:'水晶の大空洞',land:'geode',join:'kirara',gift:'geoheart',boss:'crys',fields:['geode','geode','geode','geode','geode'],
  foes:[{id:'pen',gear:['sword4',5],moves:['bubble','whirl','thief','wave']},{id:'haro',gear:['mask4',5],moves:['jab','haikiba','star','focus']},{id:'kawa',gear:['drop4',5],moves:['bubble','taiga','whirl','castle']},{id:'whale',gear:['shield5',3],moves:['bubble','castle','whirl','tentacle']}],
  open:[['tomo','この先が、大空洞だよ。むかしは、灯りがいっぱい映ってきれいだったんだ。'],['poco','うわっ、まぶしい！右も左も、オレだらけだ！'],['tomo','水晶が、姿を映しているんだよ。……あれ？映ってるのに、動かない影がある。'],['yoru','影じゃない。水晶の中で、竜が眠ってる！']],
  before:[['crys','ダレダ……。ワレノ宝ヲ、奪イニ来タノカ。'],['popo','ちがうよ！きみの声が聞こえたから、来たんだ。'],['crys','ミンナ、ソウ言ッタ。ソウ言ッテ、水晶ダケヲ持チ去ッタ！'],['sora','……傷だらけです。千年も、ひとりで守っていたのですね。わたしと同じ。']],
  after:[['kirara','……ぬすまないの？ほんとうに？'],['popo','うん。宝ものより、きみと友だちになりたい！'],['kirara','あたし、キララン。ほんとはね、この水晶、だれかに見せたかったの。'],['kirara','ほら、灯りを近づけて。いちばん奥の壁に、絵がうかぶでしょ？'],['tomo','大きな都の絵だ……。歯車でできた、眠ってる都だよ！']]},
 {name:'眠れる機械の都',land:'mech',join:'neji',gift:'spring',boss:'kishin',fields:['mech','mech','mech','mech','mech'],
  foes:[{id:'kuro',gear:['sword4',5],moves:['jab','ikkaku','breaker','star']},{id:'kun',gear:['blade5',3],moves:['spark','raika','volcano','magma']},{id:'sheep',gear:['crown5',3],moves:['jab','thief','meteor','breaker']},{id:'enja',gear:['blade5',4],moves:['spark','guren','magma','flare']}],
  open:[['kirara','絵とおんなじ！ここが、歯車の都だよ。'],['yuki','だれもいない。でも、ホコリひとつ落ちてないぞ。'],['tomo','まだ、だれかがそうじをしているんだ……。みんなが帰ってくると、信じて。'],['hoku','あっ、いちばん奥で、大きな歯車が動きだした！']],
  before:[['kishin','住民ノ帰還ヲ確認。……照合、不一致。侵入者ト判断スル。'],['popo','待って！この都の人たちは、どこへ行ったの？'],['kishin','不明。命令ハ、ヒトツ。「帰ルマデ、都ヲ守レ」。ワレハ、守リツヅケル。'],['sora','命令した人は、もういないのです。その命令、わたしたちが終わらせます！']],
  after:[['neji','ピ……ポ。シンキ命令ヲ、マッテイマス。'],['popo','じゃあ、ぼくから！「いっしょに遊ぼう」！'],['neji','「アソブ」……。ワカラナイ。デモ、胸ノ歯車ガ、アタタカイ。ボクハ、ネジマル！'],['neji','都ノ記録ヲ、思イダシマシタ。住民ハ、逃ゲタノデハアリマセン。時ガ、止マッタノデス。'],['yoru','時が、止まった？'],['neji','地上ノ砂漠ニ、時ノ砂時計ガアリマス。ソレガ止マッタ日カラ、黒イモヤガ生マレタノデス。'],['popo','ぜんぶのはじまりが、そこにあるんだ。みんな、次は砂漠だ！']]}];
/* 2周め以降の、はじめのせりふ */
const LAPTALK=[['yoru','守り神たちが「もう一度、力くらべがしたい」って。夢の中で待ってるよ。'],['popo','夢の中では、みんなもっと強いんだ。勝つたびに、きずなも深まるよ！']];
/* 前の版から続けて遊ぶ人への、最初のせりふ */
const CATCHUP=[['popo','はじめまして！ぼくはポポロン。このゆらゆら島の案内役だよ。'],['popo','きみが前に勝ったボスたちは、黒いモヤにあやつられた守り神だったんだ。'],['popo','本当のすがたに戻って、きみの仲間になりたいんだって！']];
/* ---------- 期間限定イベント ----------  ステージは 20001〜20005、進み具合は S.xm(1〜6)。終わったあとも、仲間とアイテムは残る */
/* login=イベントのログインボーナス。k=しるし(ほかのイベントと同じにしない) days=7日分 [c=コイン, g=[しずく,巻物]]。日づけは日本時間 */
const EVLOGIN=['xmas26'];/* 【大事】引きつぎコードが使うので、うしろに足す */
const EV=20000,EVENT={name:'クリスマス',login:{k:'xmas26',days:[{c:100,g:[3,0]},{c:150,g:[0,3]},{c:200,g:[4,0]},{c:200,g:[0,4]},{c:250,g:[5,0]},{c:300,g:[0,5]},{c:500,g:[8,5]}]},until:Date.UTC(2026,11,31,15),word:'12/31まで',W:{name:'聖夜の雪の村',land:'xmas',join:'noel',gift:'suzu',boss:'norg',fields:Array(7).fill('xmas'),
  foes:[{id:'pen',gear:['drop4',1],moves:['bubble','jab','wave','rest']},{id:'mochi',gear:['mask4',2],moves:['jab','star','thief','rest']},{id:'sheep',gear:['mask4',1],moves:['jab','star','thief','rest']},{id:'bear',gear:['drop4',2],moves:['bubble','jab','wave','rest']},{id:'yuki',gear:['drop4',2],moves:['bubble','whirl','jab','wave']},{id:'moon',gear:['mask4',2],moves:['jab','star','meteor','breaker']}],
  open:[['popo','わあ、見て見て！雪の村だよ！家も木も、キラキラ光ってる！'],['yoru','今夜は聖夜。空からおくりものがとどく、特別な夜なんだ。'],['popo','……あれ？でも、村の人たち、みんな下を向いてるよ。'],['poco','たいへんだ！星の光が、村からどんどん消えていくぞ！'],['popo','だれかが、聖夜をぬすもうとしてるんだ。行こう！']],
  before:[['norg','フハハハ！今年の星も、鐘の音も、すべてワシの袋の中よ。'],['popo','おくりものを待ってる子が、たくさんいるんだよ！返して！'],['norg','待つ、だと？……ワシの家の戸をたたく者は、千年、だれもいなかったわ！'],['norg','ならば今夜は、だれにも来ない夜にしてくれる。凍れ！']],
  after:[['noel','……けほっ。袋の中、まっくらだったの。出してくれて、ありがとう！'],['poco','袋の中に、トナカイの子がいたのか！'],['noel','ノエルンだよ。あのね、おじいさんは、さみしかっただけなの。ほら、見て。'],['norg','……フン。戸の前に、だれかがケーキを置いていきおった。あたたかい、な。'],['popo','えへへ。来年は、いっしょにおいわいしようね！'],['noel','みんな、メリークリスマス！わたしも、いっしょに行くね！']]}};
/* 追加の7戦(20008〜20014)。クリスマスガシャのキャラ、技、装備のどれかがいる。W2ON=0 で隠せる(holdx.txt) */
const W2ON=1;EVENT.W2={name:'暗夜の大聖堂',land:'holy',join:'sera',gift:'hane',boss:'serad',need:1,fields:Array(7).fill('holy'),
  foes:[{id:'fuku',gear:['turara4',2],moves:['bubble','siraha','wave','rest']},{id:'roso',gear:['rosok3',3],moves:['spark','tomosi','danro','rest']},{id:'kram',gear:['fukuro4',2],moves:['jab','gouka','guard','rest']},{id:'momi',gear:['tuno4',2],moves:['thorn','hosie','jab','rest']},{id:'homu',gear:['ken5',1],moves:['spark','seika','guard','rest']},{id:'hiro',gear:['ono5',2],moves:['bubble','hyobaku','guard','rest']}],
  open:[['noel','ねえ、空を見て！雲の上に、まっ黒な聖堂がうかんでる……。'],['yoru','オーロラの光が、赤い。あれは、聖夜を守ってきた天使の聖堂だよ。'],['noel','きっと、天使のセラフィさまに、なにかあったんだ。'],['popo','いやな音がする……。ふつうのキャラじゃ、黒いモヤにはじかれちゃうよ！'],['yoru','聖夜の力をもつキャラか、技か、装備。どれか1つがあれば、中へ入れる。']],
  before:[['noel','セラフィさま！わたしです、ノエルンです！'],['serad','……その名を、よぶな。'],['serad','千の聖夜、わたしは光をくばりつづけた。その光で、影がこれほど深くなるとも知らずに。'],['yoru','背中の黒いモヤ……。とりつかれているんだ。声が、とどいていない。'],['serad','聖夜は、今夜で終わる。鐘も、星も、おまえたちも……すべて、赤い闇にしずめ！']],
  /* 1回目に勝った時(まだ仲間にならない)と、あとで仲間になった時 */
  after0:[['sera','……あたたかい。これは、あなたたちの光、ですか。'],['noel','セラフィさま！もどってきてくれた！'],['sera','いいえ……影は、まだわたしの中にいます。もうすぐ、また赤い闇にのまれるでしょう。'],['yoru','モヤが、空の裂け目からもどってくる……！'],['sera','おねがいです。何度でも、わたしをよんでください。いつか、影がはなれる時まで。'],['popo','うん！ぜったい、また来るからね！']],
  back:[['sera','影が……消えていく。あなたたちが、何度もよんでくれたから。'],['noel','セラフィさま！こんどこそ、おかえりなさい！'],['sera','次に光をくばる時は、ひとりではなく、みなさんといっしょに。この翼は、もうおれません。'],['popo','えへへ。じゃあ、いっしょに帰ろう！最高の聖夜だね！']],
  after:[['sera','……あたたかい。これは、あなたたちの光、ですか。'],['noel','セラフィさま！もどってきてくれた！'],['sera','ずっと、暗い夢の中にいました。だれかが、わたしの名前をよんでくれるまで。'],['yoru','モヤは、空の裂け目へにげていったよ。……どこから来たんだろう。'],['sera','次に光をくばる時は、ひとりではなく、みなさんといっしょに。この翼は、もうおれません。'],['popo','えへへ。じゃあ、いっしょに帰ろう！最高の聖夜だね！']]};
const eventOn=()=>Date.now()<EVENT.until;
/* 1ワールドの数。第1章〜第3章は5(敵4体とボス)、イベントと第4章からは7(敵6体とボス)。前からのステージの番号は変えない */
const NODES=5,LONG=7,OLD2=6,CH2=10000,chOf=st=>st>CH2?1:0,at2=i=>CH2+i*NODES+Math.max(0,i-OLD2)*(LONG-NODES),w2=st=>{const l=st-CH2-1;return l<OLD2*NODES?l/NODES|0:OLD2+((l-OLD2*NODES)/LONG|0)};
const worldAt=st=>((st-1)/NODES|0)%WORLDS.length,nodesOf=st=>st>EV||chOf(st)&&w2(st)>=OLD2?LONG:NODES,giftAt=n=>n>NODES?4:3,nodeAt=st=>st>EV?(st-EV-1)%LONG:chOf(st)?st-1-at2(w2(st)):(st-1)%NODES,locOf=st=>st>EV?st-EV:st>CH2?st-CH2:st,lapAt=st=>chOf(st)?0:(st-1)/(NODES*WORLDS.length)|0,evW=st=>(st-EV-1)/LONG|0,worldOf=st=>st>EV?(evW(st)>0?W2ON&&evW(st)<2?EVENT.W2:undefined:EVENT.W):chOf(st)?WORLDS2[w2(st)]:WORLDS[worldAt(st)];
/* クリスマスの力: ガシャのキャラか、つけている技か、着けている装備のどれか。あれば、その名前を返す */
const xmPow=(S,k)=>{const c=S.chars[k];if(!c)return'';if(CHARS[k].gx==='xmc')return'キャラ';if((c.set||[]).some(m=>MOVES[m]?.gx==='xmm'))return'技';return c.gear&&S.gear?.[c.gear]&&GEARS[c.gear]?.gx==='xmg'?'装備':''};
const needX=st=>st>EV+LONG&&st<=EV+LONG*2;
/* 章の名前。第2章からは、3ワールドずつ */
const CHAPS=['ゆらゆら島','雲の上の門','地の底の灯り'];
const numOf=st=>st>EV?st-EV:chOf(st)?st-at2(w2(st)-w2(st)%3):st;
const chapAt=st=>st>EV?1:chOf(st)?2+(w2(st)/3|0):1;
/* 章ごとの、いちばん先のステージ。第2章は、第1章の4つのワールドを終えると開く */
const open2=S=>S.stage>NODES*WORLDS.length,frontOf=(S,st)=>st>EV?S.xm?EV+S.xm:0:chOf(st)?open2(S)?CH2+(S.stage2||1):0:S.stage;
/* 経験値とコインの計算に使う、ステージの重さ */
const rankOf=st=>st>EV?needX(st)?34:16:chOf(st)?24+2*locOf(st):st;
/* 全部のワールド。k=見た場面のしるしの番号 at=最初のステージの1つ前 */
const PLACES=[...WORLDS.map((W,i)=>({W,k:i,at:i*NODES,n:NODES})),...WORLDS2.map((W,i)=>({W,k:10+i,at:at2(i),n:nodesOf(at2(i)+1)})),{W:EVENT.W,k:90,at:EV,n:LONG},...(W2ON?[{W:EVENT.W2,k:91,at:EV+LONG,n:LONG}]:[])];
/* 進んだところまでの仲間と宝物を渡す。何回呼んでも1つずつ */
/* セラフィは、1回目の勝ちでは仲間にならない。2回目からの勝ちで SERA.p、SERA.n 回目で必ず(はるさんの決定 12/24)。数は S.sw */
const SERA={p:.1,n:10},seraLeft=S=>Math.max(1,SERA.n-(S.sw||0));
const seraTry=(S,r=Math.random())=>{S.sw=(S.sw||0)+1;if(r>=SERA.p&&S.sw<SERA.n)return false;addChar(S,'sera');return true};
/* 堕天の黒羽: ラスボスに2回目から勝つと SERA.p、SERA.n 回目で必ず。仲間になったかとは別に数える。S.kw=数 S.kuro=持っている */
const kuroTry=(S,r=Math.random())=>{if(S.kuro)return false;S.kw=(S.kw||0)+1;if(r>=SERA.p&&S.kw<SERA.n)return false;S.kuro=1;return true};
const oddsWord=(n)=>`${SERA.p*100}%（${n>=SERA.n-1?'次の勝ちで必ず':`あと${SERA.n-n}勝で必ず`}）`,dropWord=S=>[!S.chars.sera&&`仲間になる ${oddsWord(S.sw||0)}`,!S.kuro&&`堕天の黒羽 ${oddsWord(S.kw||0)}`].filter(Boolean).join('<br>');
const seraWord=S=>`${SERA.p*100}%で仲間になる（${seraLeft(S)===1?'次の勝ちで必ず':`あと${seraLeft(S)}勝で必ず`}）`;
function award(S){const got=[];PLACES.forEach(({W:w,at,n})=>{const f=frontOf(S,at+1);if(f>at+giftAt(n)&&!S.bag[w.gift]){S.bag[w.gift]=1;got.push(w.gift)}if(f>at+n&&w!==EVENT.W2&&!S.chars[w.join]){addChar(S,w.join);got.push(w.join)}});if(S.stage>NODES*WORLDS.length&&!S.chars.popo){addChar(S,'popo');got.push('popo')}return got}
/* ===== 素早さ =====
   先に動く順番と、攻撃をよける確率に使う。1 がふつう。ここの数だけで決まり、保存データや引きつぎコードには入らない */
const SPD={cat:1.08,bear:.86,turtle:.76,mochi:.96,rabbit:1.22,pen:.98,mush:.84,sheep:.94,dragon:1.08,whale:.82,deer:1.12,moon:1.28,toki:1.34,poco:.92,ruri:1.08,koda:.88,yoru:1.24,popo:1.14,yuki:1.16,sora:1.24,
  hino:1.14,aoga:1.02,kawa:.8,shino:1.26,enja:1.18,kuro:.94,garu:1.22,yaku:1.18,haro:1.16,sumi:1.24,kasu:1.18,kun:.98,shien:1.12,okibi:1.02,kaio:1.16,koku:1.32,hoku:1.06,tomo:1.16,kirara:1.1,neji:1.02,noel:1.14,yumo:0.8,kurum:1.06,hiira:1.3,roso:0.96,tont:0.9,fuku:1.26,cari:0.78,kram:1.0,momi:0.86,hiro:0.98,homu:1.24,rein:1.2,orfe:1.24,auro:1.22,sera:1.26,
  take:1.06,nagi:1.1,don:.88,haya:1.34,gan:.78,gouz:.84,tsuba:1.18,tate:.8,gin:1.22,akat:1.2,ryuz:1.12,sigu:1.3,mugen:1.26,
  golem:.72,jelly:.96,tree:.74,dark:1.12,frost:1.14,griff:1.24,iburi:.9,myco:1,crys:.98,kishin:.92,norg:1.02,serad:1.16};
for(const[k,c]of[...Object.entries(CHARS),...[...BOSSES,...EVBOSS].map(b=>[b.id,b])])c.st.spd=SPD[k]||1;
/* 相手の素早さが上回っているほど、攻撃がはずれやすい。1.1倍までは0、いちばん開いても8%(友達との対戦は運で決まりすぎないように4%)。ボスの必殺技は、はずれない */
const SLIP=.08,slipOf=(a,b,m)=>m.free||m.mega?0:clamp((b.spd/a.spd-1.1)*.25,0,a.duel?SLIP/2:SLIP);
/* 同じ素早さなら、左(自分、1人目)が先 */
const goesFirst=(p,f)=>p.spd>=f.spd;
/* ===== ワールドのアイテム =====
   ステージに勝って選ぶアイテムは、そのワールドの中だけで使える。次のワールドへ進むと0から。
   S.wb = {a:第1章, b:第2章から, x:イベント}。w=何番目のワールドの分か */
const WITEM=['fang','stone','berry','cell'],wbT=st=>st>EV?'x':chOf(st)?'b':'a',wbW=st=>st>EV?evW(st):chOf(st)?w2(st):(st-1)/NODES|0,
  wbFront=(S,t)=>t==='a'?S.stage||1:t==='b'?CH2+(S.stage2||1):EV+(S.xm||1),
  wbAt=(S,st)=>{const q=S.wb?.[wbT(st)];return q&&(q.w||0)===wbW(st)?q:{}};
function wbAdd(S,st,k){const t=wbT(st),w=wbW(st);let q=(S.wb||={})[t];if(!q||(q.w||0)!==w)q=S.wb[t]={w};return q[k]=Math.min(9,(q[k]||0)+1)}
/* 進んだワールドの分だけを残す */
function wbTidy(S){const o=S.wb&&typeof S.wb==='object'?S.wb:{},r={};for(const t of['a','b','x']){const q=o[t],w=wbW(wbFront(S,t));if(q&&typeof q==='object'&&(q.w||0)===w){const n={w};for(const k of WITEM)if(q[k]>0)n[k]=Math.min(9,Math.trunc(q[k])||0);if(Object.keys(n).length>1)r[t]=n}}if(Object.keys(r).length)S.wb=r;else delete S.wb}
/* ===== 友達とのコード =====
   チーム3体と、対戦したときの点数を、短い文字にまとめる。並び順は変えないこと(新しいキャラや技は、うしろに足す) */
const CODE_CHARS=['cat','bear','turtle','mochi','rabbit','pen','mush','sheep','dragon','whale','deer','moon','poco','ruri','koda','yoru','popo','toki','yuki','sora','hino','aoga','kawa','shino','enja','kuro','garu','yaku','haro','sumi','kasu','kun','shien','okibi','kaio','koku','hoku','take','nagi','don','haya','gan','gouz','tsuba','tate','gin','akat','ryuz','sigu','mugen','tomo','kirara','neji','noel','yumo','kurum','hiira','roso','tont','fuku','cari','kram','momi','hiro','homu','rein','orfe','auro','sera'];
const CODE_MOVES=['tackle','guard','rest','spark','dash','cheer','bubble','wave','salt','seed','storm','pollen','star','jab','focus','magma','volcano','mist','whirl','drain','thorn','breaker','counter','rage','thief','flare','castle','world','meteor','hero','gamble','erupt','tentacle','judge','hole','breeze','zenith','genesis','blizzard','skyfall','hinoto','doku','taiga','kakure','guren','ikkaku','agito','yakumo','haikiba','kagaribi','oborobi','raika','shienso','okibuki','kaijin','sekirai','shed','sting','rinka','kemuri','dokuga','kokaku','enmaku','kagura','chugun','suiryu','okibaku','enryu','kokuen','susu','takeyari','sazanami','taikobi','kagenui','yamakudaki','onibi','tsubakio','joheki','ginga','akajuji','soryu','shigure','mugenjin','ittosen','tsubute','hiya','mizukiri','tokkoe','kama','takiotoshi','hinawa','bunshin','fuurin','suiro','homura','fudo','tenrai','hoshi','shoran','kaimon','seiya','yukiku','kurumi','syuri','tomosi','okuri','siraha','oogane','gouka','hosie','hyobaku','seika','seikan','tenrin','kyokuya','tensho','yukida','hibana','hiragi','suzune','sori','turara','danro','yadori','hosino','daifub','seiza','taiju','hakugin','kiseki'];
const CODE_HEAD='TB1-',ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const hash24=b=>{let h=2166136261;for(const v of b)h=Math.imul(h^v,16777619)>>>0;return(h^h>>>24)&0xffffff};
const pack=b=>{let s='';for(let i=0;i<b.length;i+=3){const n=b[i]<<16|(b[i+1]||0)<<8|(b[i+2]||0),k=Math.min(3,b.length-i)+1;for(let j=0;j<k;j++)s+=ABC[n>>18-6*j&63]}return s};
const unpack=s=>{const o=[];for(let i=0;i<s.length;i+=4){const q=[...s.slice(i,i+4)].map(c=>ABC.indexOf(c)),n=q.reduce((a,v,j)=>a|v<<18-6*j,0);for(let j=0;j<q.length-1;j++)o.push(n>>16-8*j&255)}return o};
/* team=[{id,evo,totsu,set}] ×3  res={score,vs}: vsは戦った相手のチームの番号 */
function teamBytes(nick,team){const n=[...new TextEncoder().encode(nick)];return[n.length,...n,...team.flatMap(t=>[CODE_CHARS.indexOf(t.id),(t.evo?1:0)|t.totsu<<1|(t.dk?16:0),...t.set.map(m=>CODE_MOVES.indexOf(m))])]}
const teamTag=(nick,team)=>hash24(teamBytes(nick,team));
function makeCode(nick,team,res,icon){const ic=CODE_CHARS.indexOf((icon||'').replace('+','')),b=[(res?1:0)|(ic>=0?2:0),...teamBytes(nick,team)];if(res)b.push(res.score>>8,res.score&255,res.vs>>16,res.vs>>8&255,res.vs&255);if(ic>=0)b.push(ic,icon.endsWith('+')?1:0);const h=hash24(b);return CODE_HEAD+pack([...b,h>>8&255,h&255])}
/* 送られてきた文章の中からコードを見つけて読む。こわれていたら null */
function readCode(text,why={}){const m=/TB1-([A-Za-z0-9_-]{14,120})/.exec(String(text).normalize('NFKC').replace(/\u2014/g,'--').replace(/[\u2010-\u2013\u2212]/g,'-'));if(!m)return null;why.k='cut';const all=unpack(m[1]),b=all.slice(0,-2),h=hash24(b);if((h>>8&255)!==all[all.length-2]||(h&255)!==all[all.length-1])return null;why.k='new';
  /* z=チームの数。始めたばかりの人は1体か2体。3戦できるように、同じキャラをくり返して3体にする */
  const f=b[0],k=f&1,ic=f&2?b.splice(-2):null,n=b[1],z=(b.length-2-n-(k?5:0))/6;if(f>3||ic&&!CHARS[CODE_CHARS[ic[0]]]||n>24||![1,2,3].includes(z))return null;const nick=new TextDecoder().decode(new Uint8Array(b.slice(2,2+n))).slice(0,8),team=[];
  for(let i=0;i<z;i++){const q=b.slice(2+n+i*6,8+n+i*6),id=CODE_CHARS[q[0]],set=q.slice(2).map(v=>CODE_MOVES[v]),totsu=q[1]>>1&7,dk=q[1]>>4;if(!CHARS[id]||totsu>MAX_TOTSU||dk>1||dk&&!CHARS[id].alt||!set.every(x=>MOVES[x])||!setOk(set))return null;team.push({id,evo:q[1]&1,...(dk?{dk:1}:{}),totsu,set})}
  if(new Set(team.map(t=>t.id)).size!==z)return null;const e=2+n+z*6,r=b.slice(e);for(let i=z;i<3;i++)team.push({...team[i%z],set:[...team[i%z].set]});return{nick:nick||'友達',...(ic?{icon:CODE_CHARS[ic[0]]+(ic[1]?'+':'')}:{}),team,tag:hash24(b.slice(1,e)),res:k?{score:r[0]<<8|r[1],vs:r[2]<<16|r[3]<<8|r[4]}:null}}
/* スコア勝負: 1戦の点数。勝つと 1000+残り体力(最大500)+早さ(最大500)、負けても あたえたダメージぶん(最大500) */
const roundScore=(win,p,f,turns)=>win?1000+Math.round(500*p.hp/p.max)+Math.max(0,Math.min(500,(13-turns)*50)):Math.round(500*(1-f.hp/f.max));
/* 協力ボス戦: 助っ人は、きみのキャラと同じレベルになる。強さは3段階 */
const COOP=[{name:'ふつう',lv:1,hp:2.5,atk:.86,coins:250},{name:'つよい',lv:1.18,hp:3,atk:.96,coins:400},{name:'げきむず',lv:1.38,hp:3.5,atk:1.06,coins:650}],ALLY=.5,BOND=4;
const coopFoe=(b,lv,k)=>{const c=COOP[k];return newSide(b.id,{def:b,lv:Math.max(1,Math.round(lv*c.lv)),hp:c.hp,atk:c.atk*(1+Math.min(.5,lv*.012)),boss:1,moves:b.moves})};
const allySide=(t,lv)=>newSide(t.id,{lv,evo:t.evo,dk:t.dk,n:t.totsu+1,moves:t.set,atk:ALLY});
/* 助っ人が毎ターン選ぶ技 */
const allyMove=(a,f,rnd=Math.random)=>{const l=a.moves.map(i=>MOVES[i]).filter(m=>m.pow&&canUse(a,m)),w=l.map(m=>m.pow*(m.hits||1)*match(m.type,f.type)*(1+m.cost*.3));let x=rnd()*w.reduce((p,q)=>p+q,0);for(let i=0;i<l.length;i++)if((x-=w[i])<=0)return l[i];return l[0]};
/* きずなの合体技。ゲージがたまると使える。エネルギーは使わない */
const COMBO={id:'combo',name:'きずなの合体技',type:'plain',r:5,cost:0,gain:0,pow:70,pierce:1,act:'beam',note:'助っ人といっしょに攻撃'};
/* ステージごとの相手。相手の強さはここで調整します */
/* 第2章: 装備の特性と、進化した姿と、考えた技の組み合わせで、第1章の終わりより強い */
/* 第2章からのボスの[体力, こうげき]の倍率。2体で戦う前提。ワールドの順 */
const BOSS2=[[2.4,1.22],[2.1,.93],[2.35,1.1],[2.85,1.4],[3.9,1.7],[3.6,1.55]];
function foeFor2(st){const l=locOf(st),lv=Math.round(l<16?23+2.3*l+.08*l*l:76+(l-15)*1.1),W=worldOf(st),w0=w2(st),w=w0<3?w0:2+(w0-2)*.35;if(isBoss(st)){const d=bossOf(W.boss);const[hp,atk]=BOSS2[w0]||BOSS2.at(-1);return newSide(d.id,{def:d,lv,hp,atk,boss:1,moves:d.moves})}
  const q=W.foes[nodeAt(st)],c=CHARS[q.id];return newSide(q.id,{lv,evo:lv>=c.evo.lv,look:1,hp:1.12+.06*w,atk:((c.r===3?1.3:c.r===4?1.24:1.16)+.06*w)*(noFree(q.moves)?q.a||.74:1),moves:q.moves,wear:{id:q.gear[0],lv:q.gear[1]}})}
/* 相手のレベルは、99をこえたら伸びをゆるやかにする(きみの上限が99なので) */
/* イベントの相手は、戦うキャラと同じくらいのレベルになる。始めたばかりの人も遊べる */
let evLv=()=>10;
/* 追加ステージの相手。きみのレベル(低くても20)より高く、体力もこうげきも上。最後のボスは、とてつもなく強い */
const EV2={hp:1.4,hp1:.08,atk:1.25,atk1:.045,bh:3.4,ba:1.95,/* ラスボスは、レベル55から上でさらに強くなる */top:.012};
function foeEv2(st){const n=nodeAt(st),L=Math.max(20,evLv(st)),W=EVENT.W2,g=1+Math.min(L,60)*.007+(isBoss(st)?Math.max(0,L-55)*EV2.top:0);if(isBoss(st)){const d=bossOf(W.boss);return newSide(d.id,{def:d,lv:L+8,hp:EV2.bh*g,atk:EV2.ba*g,boss:1,moves:d.moves})}
  const q=W.foes[n],c=CHARS[q.id];return newSide(q.id,{lv:L+1+n,evo:1,look:1,hp:(EV2.hp+EV2.hp1*n)*g,atk:(c.r===3?1.12:c.r===4?1.05:1)*(EV2.atk+EV2.atk1*n)*g*(noFree(q.moves)?n?.74:.58:1),moves:q.moves,wear:{id:q.gear[0],lv:q.gear[1]}})}
function foeEv(st){if(needX(st))return foeEv2(st);const n=nodeAt(st),L=evLv(st),W=EVENT.W,g=1+Math.min(L,60)*.007;if(isBoss(st)){const d=bossOf(W.boss);return newSide(d.id,{def:d,lv:L+2,hp:2.35*g,atk:.76*g,boss:1,moves:d.moves})}
  const q=W.foes[n],c=CHARS[q.id];return newSide(q.id,{lv:Math.max(1,L-2+n),evo:L>=c.evo.lv,look:1,hp:(.92+.06*n)*g,atk:(c.r===3?1:.9)*[.78,.76,.74,.72,.64,.56][n]*g,moves:q.moves,wear:{id:q.gear[0],lv:q.gear[1]}})}
function foeFor(st){if(st>EV)return foeEv(st);if(chOf(st))return foeFor2(st);const lv0=Math.round(st*1.02+st*st*.017),lv=lv0>MAX_LV?Math.round(MAX_LV+(lv0-MAX_LV)*.3):lv0,W=WORLDS[worldAt(st)],n=Math.min(6,(st-1)/NODES|0);if(isBoss(st)){const d=bossOf(W.boss);return newSide(d.id,{def:d,lv:Math.max(1,lv-1),hp:1.85+.2*n,atk:.85+.09*n,boss:1,moves:d.moves})}
  const id=W.foes[nodeAt(st)],c=CHARS[id];
  return newSide(id,{lv,evo:lv>=c.evo.lv,look:1,hp:.88+.05*n,atk:(c.r===3?1:c.r===4?.95:.86)*(1+.03*n),moves:['tackle',c.sig,'guard',st>5?{fire:'spark',water:'bubble',leaf:'seed',plain:'jab'}[c.type]:'rest']})}

{
const $=i=>document.getElementById(i),T=window.THREE,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v);return localStorage.getItem(k)===v}catch{return false}}};
if(!T){window.LOADED?.();$('note').textContent='3Dの部品を読みこめませんでした。通信を確認して、開き直してください。';$('home').hidden=false;$('home').className='list';$('gocpu').hidden=$('title').hidden=true}
else{
/* ---------- 3Dの舞台 ---------- */
const R=new T.WebGLRenderer({canvas:$('cv'),antialias:true});
const MAXR=Math.min(devicePixelRatio||1,3);R.setPixelRatio(MAXR);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,140/* 空の玉(半径42)が、カメラを引いても切れない遠さ */),arena=new T.Group();scene.add(arena);
const hemi=new T.HemisphereLight(0xffffff,0xffe2b0,1.75);scene.add(hemi);
const sun=new T.DirectionalLight(0xffffff,2.4);sun.position.set(-3,6,3);sun.castShadow=true;sun.shadow.mapSize.setScalar(1024);sun.shadow.radius=1.6;
Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4});arena.add(sun,sun.target);
/* 技の光。キャラクターや地面を照らす */
const fxLight=new T.PointLight(0xffffff,0,7,1.4);arena.add(fxLight);
const ramp=new T.DataTexture(new Uint8Array([150,150,150,255,215,215,215,255,255,255,255,255]),3,1);ramp.needsUpdate=true;
const mats={},mat=c=>mats[c]??=new T.MeshToonMaterial({color:c,gradientMap:ramp});
const line=new T.MeshBasicMaterial({color:0x20243a,side:T.BackSide});
line.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.022;')};
const ball=new T.SphereGeometry(1,32,24);
/* 部品を1つ足す: 形, 色, 位置, 大きさ, 回転 */
function part(g,geo,c,p,s=[1,1,1],r=[0,0,0],edge=true){
  const m=new T.Mesh(geo,mat(c));m.position.set(...p);m.scale.set(...s);m.rotation.set(...r);m.castShadow=true;
  if(edge)m.add(new T.Mesh(geo,line));g.add(m);return m}
const flame=new T.LatheGeometry(new T.SplineCurve([[0,0],[.2,.06],[.29,.2],[.26,.36],[.15,.55],[.05,.74],[0,.84]].map(p=>new T.Vector2(...p))).getPoints(28).map(p=>(p.x=Math.max(0,p.x),p)),32);
const dome=new T.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI*.55);
const ringC=new T.MeshToonMaterial({color:'#fff',gradientMap:ramp}),rings=[],stage=new T.Mesh(new T.CylinderGeometry(2.05,2.05,.16,64),[mat('#e2412c'),new T.MeshToonMaterial({color:'#fffdf4',gradientMap:ramp}),mat('#e2412c')]);
/* 舞台の彫りもの: 石を敷きつめた輪と、目もり。色は場所ごとの色にかけ合わせる */
{const n=1024,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);x.translate(n/2,n/2);const rn=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})();
  for(const[a,b,k]of[[60,150,10],[150,262,18],[262,372,26],[372,448,34]])for(let i=0;i<k;i++){const g=i/k*6.2832+a*.013,h=g+6.2832/k,v=232+rn()*23|0;x.fillStyle=`rgb(${v},${v},${v})`;x.beginPath();x.arc(0,0,b,g,h);x.arc(0,0,a,h,g,true);x.fill();x.strokeStyle='#a4a4ae';x.lineWidth=2.5;x.stroke()}
  x.strokeStyle='#8c8c9a';for(const[r,w]of[[452,4],[504,5],[60,4]]){x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}x.fillStyle='#8c8c9a';for(let i=0;i<96;i++){x.save();x.rotate(i/96*6.2832);x.fillRect(-2,-498,4,i%8?14:34);x.restore()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;stage.material[1].map=t;stage.material[1].needsUpdate=true}
stage.position.y=-.08;stage.receiveShadow=true;arena.add(stage);
for(const [r,c] of [[1.8],[.5]]){const m=new T.Mesh(new T.RingGeometry(r-.06,r,64),ringC);m.rotation.x=-Math.PI/2;m.position.y=.004;m.receiveShadow=true;arena.add(m);rings.push(m)}
const floor=new T.Mesh(new T.PlaneGeometry(9,9),new T.ShadowMaterial({opacity:.28}));floor.rotation.x=-Math.PI/2;floor.position.y=-.165;floor.receiveShadow=true;arena.add(floor);

/* ---------- 絵と形の読みこみ ----------
   電波がとぎれて読めなかったら、間をあけて読み直す。GitHub版(SITE)では、一度読んだものをスマホの中(Cache)に残し、次からは通信しない。
   ファイルの名前のうしろの ?v= は、1つずつの中身から作る(pages.py)。変わっていないものは、新しい版でも読み直さない。
   Cache が使えない所や、いっぱいの時は、残さずにふつうに読む */
const NETC='guardians-files',napMs=ms=>new Promise(r=>setTimeout(r,ms));
const online=ms=>navigator.onLine!==false?napMs(ms):new Promise(r=>{const f=()=>{clearTimeout(t);removeEventListener('online',f);r()},t=setTimeout(f,8000);addEventListener('online',f)});
/* 中身を最後まで読めた時だけ、成功にする。max=1回に待つ時間 */
async function grab(u,n=5,max=25000){for(let i=0;;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),max*(1+i*.5));let gone=0;
  try{const r=await fetch(u,{signal:c.signal});if(!r.ok){gone=r.status===404;throw Error('HTTP '+r.status)}return await r.blob()}catch(e){if(gone||i>=n-1)throw e}finally{clearTimeout(t)}await online([400,1200,3000,6000][i]||6000)}}
const shelf=async()=>{try{return SITE&&window.caches?await caches.open(NETC):null}catch{return null}};
async function fileOf(u,n){const c=await shelf();try{const h=await c?.match(u);if(h){const b=await h.blob();if(b.size)return b}}catch{}const b=await grab(u,n);if(c)c.put(u,new Response(b)).catch(()=>{});return b}
/* <img> が読めなかった時: 同じ絵をもう一度読む */
document.addEventListener('error',e=>{const m=e.target;if(m?.tagName!=='IMG'||!/(^|\/)pic\//.test(m.getAttribute('src')||''))return;const u=m.getAttribute('src'),n=m._rt=(m._ru===u?m._rt|0:0)+1;m._ru=u;if(n>8)return;online([400,1000,2500,5000][n-1]||8000).then(()=>{if(m.getAttribute('src')===u)m.src=PICS[Object.keys(PICSRC).find(k=>PICSRC[k]===u)]||u})},true);
/* 遊んでいるうちに、全部の絵を先に読んでおく(約5MB。はじめの1回だけ)。持っているキャラから。読めたら、画面の絵もすぐ出せる形に入れかえる */
const PICSRC={...PICS};
async function picsReady(){if(!SITE)return;keepAsk();const l=Object.keys(PICSRC).filter(k=>/^pic\//.test(PICSRC[k])),own=k=>{const b=k.replace('+','');return S.chars[b]?0:k[0]==='#'?1:2};l.sort((a,b)=>own(a)-own(b));let i=0;
  const one=async()=>{while(i<l.length){const k=l[i++],u=PICSRC[k];try{const b=await fileOf(u,4),o=URL.createObjectURL(b.type.startsWith('image/')?b:new Blob([b],{type:'image/webp'}));PICS[k]=o;for(const m of document.images)if(m.getAttribute('src')===u&&!(m.complete&&m.naturalWidth))m.src=o}catch{}}};
  await Promise.all([one(),one(),one()]);
  /* 前の版の、もう使わない分を片づける */
  try{const c=await shelf();if(c){const ok=new Set([...Object.values(PICSRC),...Object.keys(MTOP).map(modelFile)].map(u=>new URL(u,location.href).href));for(const r of await c.keys())if(!ok.has(r.url))c.delete(r)}}catch{}}
/* スマホの空きが少ない時に、保存データごと消されにくいようにお願いする(聞く窓は出ない。Firefoxだけは窓が出るのでしない) */
const keepAsk=()=>{if(SITE&&!/Firefox|FxiOS/.test(navigator.userAgent))try{navigator.storage?.persist?.().catch(()=>{})}catch{}};
/* ===== キャラクターを作る仕組み =====
   丸や棒の部品をなめらかにつなげて、1つの体にします。
   e=だ円 [中心],[半径],色   c=棒 [始点],[終点],太さ1,太さ2,色   e2/c2=左右おそろい   p/p2=色だけぬる */
const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
const lin=v=>v<.04045?v/12.92:((v+.055)/1.055)**2.4;
const rotOf=r=>{if(!r)return null;const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...r)).invert().elements;return[m[0],m[4],m[8],m[1],m[5],m[9],m[2],m[6],m[10]]};
function kit(){const S=[],P=[];
  const E=(l,m)=>(c,r,col,o={})=>{l.push({t:0,c,r,col,m,rot:rotOf(o.r),R:Math.max(...r),k:o.k??.09,s:o.s||0,g:o.g||0,w:o.w??.008,y:o.y})};
  const C=(l,m)=>(a,b,r1,r2,col,o={})=>{const s=Array.isArray(o.s)?o.s:[o.s||0,o.s||0];l.push({t:1,a,b,r1,r2,col,m,c:a.map((v,i)=>(v+b[i])/2),R:Math.hypot(...a.map((v,i)=>v-b[i]))/2+Math.max(r1,r2),k:o.k??.09,s0:s[0],s1:s[1],s:0,g:o.g||0,w:o.w??.008,grp:o.grp||0})};
  const c=C(S,0),c2=C(S,1);
  /* 角のある板: 中心, 半分の大きさ */
  const B=(l,m)=>(c,r,col,o={})=>{l.push({t:2,c,r,col,m,rot:rotOf(o.r),R:Math.hypot(...r)+.02,rd:o.rd??.012,k:o.k??.004,s:o.s||0,g:o.g||0,w:o.w??.008})};
  /* たてじくのまわりにまわした板(かぶと、草ずり、かさ): 中心, 半径と高さの組を2つ, 厚み。a=向き w=開きの半分 z=おくゆき j=やぶれ */
  const V=(l,m)=>(c,[r0,y0],[r1,y1],th,col,o={})=>{l.push({t:3,c,r0,y0,r1,y1,th,a:o.a||0,ww:o.w??9,z:o.z||1,j:o.j||0,col,m,rot:rotOf(o.r),R:Math.max(Math.hypot(r0,y0),Math.hypot(r1*(1+(o.j||0)),y1))+th,k:o.k??.004,s:o.s||0,g:o.g||0,w:.008})};
  const no=()=>{};/* かたい部品は、作り置きする時だけ使う(hard.js) */
  return{S,P,H:[],rope:no,blade:no,plate:no,plate2:no,sheet:no,b:B(S,0),b2:B(S,1),v:V(S,0),v2:V(S,1),pb:B(P,0),pb2:B(P,1),pv:V(P,0),pv2:V(P,1),e:E(S,0),e2:E(S,1),c,c2,p:E(P,0),p2:E(P,1),q:C(P,0),q2:C(P,1),
    /* 曲がった棒: 点をつないでいく */
    path(pts,r0,r1,col,o={},two){const n=pts.length-1,cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),N=Math.max(o.n||0,n*5),G=++PG;let a=cu.getPoint(0).toArray();for(let i=1;i<=N;i++){const b=cu.getPoint(i/N).toArray(),f=(i-1)/N,g=i/N,s=o.s||0;(two?c2:c)(a,b,r0+(r1-r0)*f,r0+(r1-r0)*g,typeof col==='function'?col(g):col,{k:o.k??.05,s:[s*f,s*g],g:o.g,grp:G});a=b}}}}
let H=0,PG=0;
function dist(q,x,y,z){if(q.m&&x<0)x=-x;
  if(q.t>1){x-=q.c[0];y-=q.c[1];z-=q.c[2];const R=q.rot;if(R){const X=R[0]*x+R[1]*y+R[2]*z,Y=R[3]*x+R[4]*y+R[5]*z;z=R[6]*x+R[7]*y+R[8]*z;x=X;y=Y}H=q.s;
    if(q.t===2){const[a,b,c]=q.r,d=q.rd,X=Math.abs(x)-a+d,Y=Math.abs(y)-b+d,Z=Math.abs(z)-c+d;return Math.hypot(Math.max(X,0),Math.max(Y,0),Math.max(Z,0))+Math.min(Math.max(X,Y,Z),0)-d}
    z/=q.z;const p=Math.hypot(x,z);let A=Math.atan2(x,z)-q.a,r1=q.r1;if(A>Math.PI)A-=6.2832;if(A<-Math.PI)A+=6.2832;if(q.j)r1*=1+q.j*(Math.sin(A*3+1)*.35+Math.abs(Math.sin(A*5.5+.6))**6*-1.1+Math.sin(A*17)*.18-.2);
    const u=r1-q.r0,v=q.y1-q.y0,h=Math.min(1,Math.max(0,((p-q.r0)*u+(y-q.y0)*v)/(u*u+v*v)));let d=Math.hypot(p-q.r0-u*h,y-q.y0-v*h)-q.th;if(q.ww<3.1)d=Math.max(d,(Math.abs(A)-q.ww)*p);return d*Math.min(1,q.z)}
  if(q.t===0){x-=q.c[0];y-=q.c[1];z-=q.c[2];const R=q.rot;if(R){const X=R[0]*x+R[1]*y+R[2]*z,Y=R[3]*x+R[4]*y+R[5]*z;z=R[6]*x+R[7]*y+R[8]*z;x=X;y=Y}
    const[a,b,c]=q.r,k0=Math.sqrt((x/a)**2+(y/b)**2+(z/c)**2),k1=Math.sqrt((x/a/a)**2+(y/b/b)**2+(z/c/c)**2);H=q.s;return k1<1e-6?-Math.min(a,b,c):k0*(k0-1)/k1}
  const[ax,ay,az]=q.a,[bx,by,bz]=q.b,ux=bx-ax,uy=by-ay,uz=bz-az,l=ux*ux+uy*uy+uz*uz,h=Math.min(1,Math.max(0,((x-ax)*ux+(y-ay)*uy+(z-az)*uz)/l));
  H=q.s0+(q.s1-q.s0)*h;return Math.sqrt((x-ax-ux*h)**2+(y-ay-uy*h)**2+(z-az-uz*h)**2)-(q.r1+(q.r2-q.r1)*h)}
const near={q:null,s:0,g:0};
/* 1本の棒(grp)の中は、ふくらまないように、いちばん近い所だけを使う */
function field3(S,x,y,z,full){let d=9,best=9;near.s=near.g=0;for(let i=0;i<S.length;i++){let q=S[i];if(q.grp){const G=q.grp;let v=9,s=0,hit=-1;for(;i<S.length&&S[i].grp===G;i++){const p=S[i],X=p.m&&x<0?-x:x,b=Math.sqrt((X-p.c[0])**2+(y-p.c[1])**2+(z-p.c[2])**2)-p.R;if(b>v||b>d+p.k&&b>best)continue;const w=dist(p,x,y,z);if(w<v){v=w;s=H;hit=i}}i--;if(hit<0)continue;q=S[hit];if(v<best){best=v;near.q=q}const k=q.k||1e-4,h=Math.min(1,Math.max(0,.5+.5*(d-v)/k));d=d*(1-h)+v*h-k*h*(1-h);if(full){near.s=near.s*(1-h)+s*h;near.g=near.g*(1-h)+q.g*h}continue}
    const X=q.m&&x<0?-x:x,b=Math.sqrt((X-q.c[0])**2+(y-q.c[1])**2+(z-q.c[2])**2)-q.R;if(b>d+q.k&&b>best)continue;
    const v=dist(q,x,y,z),s=H;if(v<best){best=v;near.q=q}const k=q.k||1e-4,h=Math.min(1,Math.max(0,.5+.5*(d-v)/k));d=d*(1-h)+v*h-k*h*(1-h);if(full){near.s=near.s*(1-h)+s*h;near.g=near.g*(1-h)+q.g*h}}return d>-y?d:-y}
/* 部品 → 3Dの形。cell が小さいほどなめらか */
/* 近くにある部品だけをえらぶ(計算を軽くする) */
const nearBy=(S,x,y,z,r)=>S.filter(q=>Math.sqrt(((q.m&&(q.c[0]<0)!==(x<0)?-x:x)-q.c[0])**2+(y-q.c[1])**2+(z-q.c[2])**2)-q.R<r+q.k||q.m&&Math.abs(x)<r);
function sculpt(K,cell=.027){const S=K.S;for(const q of S)q.rgb=hex(q.col);const cache=new Map(),around=(x,y,z)=>{const a=Math.floor(x*4),b=Math.floor(y*4),c=Math.floor(z*4),k=(a+50)*1e4+(b+50)*100+c+50;let l=cache.get(k);if(!l)cache.set(k,l=nearBy(S,a/4+.125,b/4+.125,c/4+.125,.62));return l};
  const lo=[9,9,9],hi=[-9,-9,-9];for(const q of S)for(let i=0;i<3;i++){let a=q.c[i]-q.R,b=q.c[i]+q.R;if(q.m&&i===0){b=Math.max(b,-a);a=-b}lo[i]=Math.min(lo[i],a);hi[i]=Math.max(hi[i],b)}
  const o=lo.map(v=>v-cell*2),n=hi.map((v,i)=>Math.ceil((v-o[i])/cell/4+1)*4+1),[nx,ny,nz]=n,G=new Float32Array(nx*ny*nz).fill(9),at=(i,j,k)=>i+nx*(j+ny*k);
  for(let k=0;k<nz-1;k+=4)for(let j=0;j<ny-1;j+=4)for(let i=0;i<nx-1;i+=4){const bx=o[0]+(i+2)*cell,by=o[1]+(j+2)*cell,bz=o[2]+(k+2)*cell,c=field3(S,bx,by,bz),far=Math.abs(c)>cell*3.6+.1,Q=far?S:nearBy(S,bx,by,bz,cell*8+.2);
    for(let c2=0;c2<=4;c2++)for(let b=0;b<=4;b++)for(let a=0;a<=4;a++){const t=at(i+a,j+b,k+c2);if(G[t]!==9)continue;if(!far)G[t]=field3(Q,o[0]+(i+a)*cell,o[1]+(j+b)*cell,o[2]+(k+c2)*cell);else if(a<4&&b<4&&c2<4)G[t]=c}}
  const id=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[],off=[0,1,nx,nx+1,nx*ny,nx*ny+1,nx*ny+nx,nx*ny+nx+1],ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const t=at(i,j,k);let m=0;for(let c=0;c<8;c++)if(G[t+off[c]]<0)m|=1<<c;if(!m||m===255)continue;let x=0,y=0,z=0,e=0;
    for(const[a,b]of ed){if((m>>a&1)===(m>>b&1))continue;const u=G[t+off[a]],v=G[t+off[b]],f=u/(u-v);x+=(a&1)+((b&1)-(a&1))*f;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*f;z+=(a>>2)+((b>>2)-(a>>2))*f;e++}
    id[t]=pos.length/3;pos.push(o[0]+(i+x/e)*cell,o[1]+(j+y/e)*cell,o[2]+(k+z/e)*cell)}
  const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?idx.push(a,b,c,a,c,d):idx.push(a,c,b,a,d,c)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const t=at(i,j,k),s=G[t]<0;if(s!==G[t+1]<0)quad(id[t-nx-nx*ny],id[t-nx*ny],id[t],id[t-nx],s);if(s!==G[t+nx]<0)quad(id[t-1-nx*ny],id[t-1],id[t],id[t-nx*ny],s);if(s!==G[t+nx*ny]<0)quad(id[t-1-nx],id[t-nx],id[t],id[t-1],s)}
  /* 1点ごとの向き・色・かげを決める */
  const nor=[],col=[],fx=[],key=[],pp=K.P.map(q=>hex(q.col)),e=.012;
  const shade=v=>{let x=pos[v*3],y=pos[v*3+1],z=pos[v*3+2],a,b,c,l;const S=around(x,y,z);for(let r=0;r<3;r++){const A=field3(S,x+e,y-e,z-e),B=field3(S,x-e,y-e,z+e),C=field3(S,x-e,y+e,z-e),D=field3(S,x+e,y+e,z+e);a=A-B-C+D;b=C+D-A-B;c=B+D-A-C;l=Math.hypot(a,b,c)||1;a/=l;b/=l;c/=l;if(r<2){const d=Math.max(-cell,Math.min(cell,(A+B+C+D)/4))*Math.min(1.2,4*e/l);x-=a*d;y-=b*d;z-=c*d}}
    pos[v*3]=x;pos[v*3+1]=y;pos[v*3+2]=z;nor.push(a,b,c);const ao=Math.min(1,Math.max(0,field3(S,x+a*.13,y+b*.13,z+c*.13)/.13)),ao2=Math.min(1,Math.max(0,field3(S,x+a*.3,y+b*.3,z+c*.3)/.3));
    field3(S,x,y,z,true);let g=near.g,[R,Gn,B]=near.q.rgb;const sway=near.s;
    K.P.forEach((q,i)=>{const d=dist(q,x,y,z),h=Math.min(1,Math.max(0,.5-d/q.w/2));if(h){const f=h*h*(3-2*h),u=pp[i];R+=(u[0]-R)*f;Gn+=(u[1]-Gn)*f;B+=(u[2]-B)*f;if(q.g)g=Math.max(g,q.g*f)}});
    key.push([R,Gn,B]);fx.push(sway,g);const s=g>.5?1:(.62+.38*ao)*(.86+.14*ao2),w=1-s;col.push(lin(R)*(1-w*.95),lin(Gn)*(1-w*1.25),lin(B)*(1-w*.8))};
  for(let v=0;v<pos.length/3;v++)shade(v);
  /* もようの境目だけ三角形を細かく割って、くっきりさせる */
  for(let pass=0;pass<3;pass++){const mid=new Map(),out=[],m=(a,b)=>{const A=key[a],B=key[b];if(Math.abs(A[0]-B[0])+Math.abs(A[1]-B[1])+Math.abs(A[2]-B[2])<.09)return -1;const k=a<b?a*1e6+b:b*1e6+a;let r=mid.get(k);if(r===undefined){r=pos.length/3;mid.set(k,r);for(let i=0;i<3;i++)pos.push((pos[a*3+i]+pos[b*3+i])/2);shade(r)}return r};
    for(let t=0;t<idx.length;t+=3){let a=idx[t],b=idx[t+1],c=idx[t+2],x=m(a,b),y=m(b,c),z=m(c,a),n=(x>=0)+(y>=0)+(z>=0);if(!n)out.push(a,b,c);else if(n===3)out.push(a,x,z,x,b,y,z,y,c,x,y,z);
      else{while(n===1?x<0:z>=0){[a,b,c]=[b,c,a];[x,y,z]=[y,z,x]}n===1?out.push(a,x,c,x,b,c):out.push(x,b,y,a,x,y,a,y,c)}}
    idx.length=0;for(const v of out)idx.push(v)}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setAttribute('fx',new T.Float32BufferAttribute(fx,2));geo.setIndex(idx);return geo}
/* ぬり方: アニメ風のかげ + ふちの光。fx.x=ゆれ fx.y=光る */
const beat={value:0};
/* 肌の細かいでこぼこ。最初に1回だけ計算した小さな画像(赤と緑=かたむき、青=明るさ) */
const grainTex=(()=>{const n=128,h=new Float32Array(n*n),d=new Uint8Array(n*n*4);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<520;i++){const x=r()*n,y=r()*n,R=2+r()*4,a=.4+r()*.6,q=Math.ceil(R);for(let v=-q;v<=q;v++)for(let u=-q;u<=q;u++){const e=1-Math.hypot(u,v)/R;if(e>0){const k=((x+u+n|0)%n)+((y+v+n|0)%n)*n;h[k]=Math.max(h[k],e*a)}}}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=y*n+x,g=(a,b)=>h[(a+n)%n+((b+n)%n)*n];d[k*4]=128+(g(x-1,y)-g(x+1,y))*150;d[k*4+1]=128+(g(x,y-1)-g(x,y+1))*150;d[k*4+2]=h[k]*255;d[k*4+3]=255}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();
/* 体の姿勢。pose=(前かがみ, ひねり, のびちぢみ, 息のずれ)。頭に近いほど大きく動く */
const limbOf=p=>p.limb??=new T.Vector4(0,0,.3,1);
const poseCode='uniform vec4 pose,limb;void poseIt(inout vec3 p){{float ax=abs(p.x),w=smoothstep(limb.z,limb.z+.2,ax)*smoothstep(abs(limb.w)-.75,abs(limb.w)-.45,p.y)*(limb.w<0.?1.:1.-smoothstep(limb.w+.06,limb.w+.26,p.y)),q=(p.x<0.?limb.x:limb.y)*w;if(q!=0.){float c=cos(q),s=sin(q),dx=ax-limb.z*.8,dy=p.y-abs(limb.w);p.x=sign(p.x)*(limb.z*.8+dx*c-dy*s);p.y=abs(limb.w)+dx*s+dy*c;}}p.xz*=1.+sin(beat*2.6+pose.w)*.014*(1.-p.y*.3);p.y*=1.+sin(beat*2.6+1.57+pose.w)*.016;p.y*=1.+pose.z;p.xz*=1.-pose.z*.5;float h=clamp(p.y/1.7,0.,1.3),t=pose.y*h,l=pose.x*h,c=cos(t),s=sin(t);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);c=cos(l);s=sin(l);p.yz=vec2(p.y*c-p.z*s,p.z*c+p.y*s);}\n';
/* ---- 骨 ----  リアルなキャラの腕、ひじ、手首、首、背中を、別々に回す。rq=回し方(じくと角度) rp=回す中心。
   0背中 1首 2〜4=xのマイナスがわの(肩、ひじ、手首) 5〜7=反対がわ。rg=(がわ, 肩, ひじ, 手首)のききぐあい。動かし方は rig.js */
const rigCode='attribute vec4 rg;uniform vec4 rq[8];uniform vec3 rp[8];vec3 rgR(vec3 v,vec4 q,float w){float a=q.w*w;return v*cos(a)+cross(q.xyz,v)*sin(a)+q.xyz*dot(q.xyz,v)*(1.-cos(a));}vec3 rgT(vec3 p,int i,float w){return rp[i]+rgR(p-rp[i],rq[i],w);}\nvoid rigIt(inout vec3 p,inout vec3 n){vec3 o=p;if(abs(rg.x)>.75){int k=rg.x<0.?2:5;p=rgT(p,k+2,rg.w);n=rgR(n,rq[k+2],rg.w);p=rgT(p,k+1,rg.z);n=rgR(n,rq[k+1],rg.z);p=rgT(p,k,rg.y);n=rgR(n,rq[k],rg.y);}else if(abs(rg.x)<.25){float h=smoothstep(rp[1].y-.045,rp[1].y+.035,o.y)*smoothstep(-.26,-.18,o.z-rp[1].z)*(1.-smoothstep(.24,.34,abs(o.x-rp[1].x)));p=rgT(p,1,h);n=rgR(n,rq[1],h);}float b=abs(rg.x)>.25?1.:smoothstep(rp[0].y-.06,rp[0].y+.34,o.y);p=rgT(p,0,b);n=rgR(n,rq[0],b);}\n';
const newRig=()=>({q:Array.from({length:8},()=>new T.Vector4(0,1,0,0)),p:Array.from({length:8},()=>new T.Vector3()),sk:null}),NORIG=newRig();
/* 骨の印(0〜7)と場所から、点ごとのききぐあいを決める。関節の近くは、なめらかにつなぐ */
function rigGeo(g,bn,sk){const P=g.attributes.position.array,n=bn.length,W=new Int8Array(n*4),V=(a,b)=>a.map((v,i)=>b[i]-v),N=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},J=['L','R'].map(k=>{const[s,e,w]=sk[k],u=N(V(s,e)),f=N(V(e,w));return{s,e,u,m:N(u.map((v,i)=>v+f[i]))}});
  for(let i=0;i<n;i++){const b=bn[i];if(!b)continue;const o=i*4;if(b===7){W[o]=64;continue}const k=1-b%2,j=J[k],x=P[i*3],y=P[i*3+1],z=P[i*3+2],d=(c,a)=>(x-c[0])*a[0]+(y-c[1])*a[1]+(z-c[2])*a[2];W[o]=k?127:-127;W[o+1]=127*(b>4?.42:b>2?1:ss(-.07,.06,d(j.s,j.u)));W[o+2]=b>4?0:b>2?127:127*ss(-.045,.045,d(j.e,j.m));W[o+3]=b===3||b===4?127:0}
  g.setAttribute('rg',new T.BufferAttribute(W,4,true))}
const swayCode='attribute vec2 fx;varying float vGlow;varying vec3 vP,vN;uniform float beat;\n'+poseCode+'void main(){vGlow=fx.y;vP=position;vN=normal;',moveCode='vec3 transformed=position;float sw=fx.x;transformed.x+=sin(beat*3.1+position.y*2.2+position.z)*.075*sw;transformed.y+=sin(beat*4.3+position.x*3.)*.03*sw;';
const ramp4=new T.DataTexture(new Uint8Array([96,96,96,255,128,128,128,255,205,205,205,255,250,250,250,255,255,255,255,255,255,255,255,255]),6,1);ramp4.minFilter=ramp4.magFilter=T.LinearFilter;ramp4.needsUpdate=true;
/* 夜空のもよう: 光る強さ(g)を2にした部品に、星雲と星がうつる(幻のキャラ用) */
const cosmos=`float ch(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 starry(vec3 p,float fr){vec2 q=vec2(p.x*sign(p.x)+p.z*.6,p.y-p.z*.35);float w=sin(q.x*4.2+beat*.7+sin(q.y*5.+beat*.4))*.5+.5,z=sin(q.y*6.-beat*.9+q.x*3.)*.5+.5;
 vec3 c=mix(vec3(.018,.02,.16),vec3(.16,.05,.48),w);c=mix(c,vec3(.02,.42,.62),z*z*.75);c+=vec3(.85,.12,.5)*pow(w*z,3.)*.55;
 for(int i=0;i<2;i++){vec2 g=q*(i==0?13.:24.),n=floor(g),f=fract(g)-.5;float r=ch(n+float(i)*7.);c+=step(.72,r)*smoothstep(.34*r,.0,length(f)+abs(f.x*f.y)*5.)*(.5+.5*sin(beat*3.+r*80.))*1.5;}
 return c+vec3(.35,.75,1.)*smoothstep(.45,.95,fr)*.8;}`;
/* 1体ごとに材質を分ける。flash=ダメージで白く光る強さ */
/* まわりの色。場所が変わると、体に映る空と地面の色も変わる(scenery.js の setLand が入れる) */
const envU={eS:{value:new T.Vector3(.74,.88,1.12)},eG:{value:new T.Vector3(.30,.26,.34)}};
/* リアルな形のキャラ。目や口の設定は realui.js が入れる */
const REALF={};
/* リアルなぬり方。材質の番号: 0肌 1布 2革 3髪 4毛皮 5鉄 6金 7氷 8うろこ 9羽 */
const realPaint=`
   #ifdef FACEX
   #define SKG 0.
   #else
   #define SKG .10
   #endif
   vec3 V=normalize(vViewPosition),N0=normalize(normal);float mt=floor(vGlow*100.+.5);vec3 an=abs(vN);vec2 gu=an.x>an.z?vP.zy:vP.xy;if(an.y>.75)gu=vP.xz;
   vec4 g1=texture2D(grain,gu*5.),g2=texture2D(grain,gu*vec2(23.,2.3)+vec2(gu.y*3.,0.));
   float me=step(4.5,mt)*step(mt,6.5),go=step(5.5,mt)*step(mt,6.5),ic=step(6.5,mt)*step(mt,7.5),cl=step(.5,mt)*step(mt,1.5),le=step(1.5,mt)*step(mt,2.5),ha=step(2.5,mt)*step(mt,3.5),fu=step(3.5,mt)*step(mt,4.5),sc=step(7.5,mt)*step(mt,8.5),fe=step(8.5,mt)*step(mt,9.5),sk=step(mt,.5),ey=step(9.5,mt)*step(mt,10.5);
   vec3 N=normalize(N0+vec3(g1.rg-.5,0.)*(.05*sk+.16*cl+.3*le+.10*me+.2*fu+.12*sc)+vec3(g2.rg-.5,0.)*(.10*me+.22*fe));
   vec3 L=directionalLights[0].direction,dc=diffuseColor.rgb;float nl=dot(N,L),nv=max(0.,dot(N,V)),fr=1.-max(0.,dot(N0,V));
   float day=clamp(dot(outgoingLight,vec3(.4))/max(.02,dot(dc,vec3(.4))),.35,1.3);day=mix(1.,day,.35);
   #ifdef FACEX
   /* まばたき: 閉じたまぶたでは、のびたアイラインを肌の色にもどす(線は、まつげが受けもつ) */
   if(vMapUv.y<.79){vec3 sc0=texture2D(map,vec2(.5,.222)).rgb*vec3(.93,.84,.82);dc=mix(dc,sc0,smoothstep(.0015,.006,vDl)*.96);}
   #endif
   vec3 rf=reflect(-V,N),hv=normalize(V+L);float hs=max(0.,dot(N,hv)),up=N.y*.5+.5;
   /* 肌、布、革、毛: 影に色をのこす、やわらかい光 */
   float w=.30*sk+.08*cl+.34*fu+.2*ha+.2*fe,lit=clamp((nl+w)/(1.+w),0.,1.);
   vec3 amb=mix(eG*vec3(1.05,.95,1.),eS*.62,up)*.62;vec3 o=dc*(amb+vec3(1.32,1.22,1.08)*lit);
   o+=sk*dc*dc*vec3(.55,.16,.08)*smoothstep(.42,0.,abs(nl+.02));
   o+=dc*eS*pow(fr,2.6)*(.55*cl+.9*fu+.5*fe+.25*le)*(.35+.65*lit);
   o*=1.-cl*(.10*g1.b)+fu*(g1.b*.18-.06);
   #ifdef FACEX
   /* 顔: 赤い光ほど深くまわりこむ(肌の中で光がにじむ感じ)。鼻すじとくちびるに、うすいつや */
   {vec3 wl=clamp((vec3(nl)+vec3(.46,.30,.22))/vec3(1.46,1.30,1.22),0.,1.);wl=mix(wl,vec3(smoothstep(-.12,.30,nl))*vec3(1.,.98,.97)+vec3(.05,.01,.02)*smoothstep(.30,-.12,nl),.78);vec3 fo=dc*(amb*.98+vec3(1.26,1.17,1.05)*wl)+dc*vec3(.16,.05,.02)*smoothstep(.55,0.,abs(nl-.05));fo+=vec3(1.,.96,.9)*(.085*pow(hs,14.)+.11*pow(hs,46.))*(.6+.8*g1.b)*smoothstep(-.1,.3,nl)+eS*pow(fr,3.4)*.10;o=mix(o,fo,sk);
   vec3 eo=dc*step(1.35*dc.b,dc.r)*.28+dc*(amb*.95+vec3(.92)*clamp(nl*.5+.5,0.,1.))+vec3(1.)*(.85*pow(hs,240.)+.10*pow(hs,20.));o=mix(o,eo,ey);}
   #endif
   /* つや */
   o+=vec3(1.,.95,.88)*(sk*SKG*pow(hs,18.)+le*(.10*pow(hs,14.)+.25*pow(hs,70.)*g1.b)+sc*(.35*pow(hs,30.)+.5*pow(hs,160.))+fe*.22*pow(hs,16.));
   /* 髪: 流れにそった光の輪 */
   vec3 tg=normalize(vec3(0.,1.,0.)-N*N.y+vec3(.001));float jt=(g2.b-.4)*.34,s1=dot(normalize(tg+N*(jt-.12)),hv),s2=dot(normalize(tg+N*(jt+.22)),hv);
   {float g3=texture2D(grain,gu*vec2(61.,3.1)+vec2(gu.y*5.,.3)).r,g4=texture2D(grain,gu*vec2(37.,1.7)+vec2(gu.y*4.,.7)).b;o*=1.-ha*(.42*smoothstep(.62,.30,g3)+.20*smoothstep(.6,.25,g4)-.06);}
   o+=ha*(vec3(1.,.98,1.05)*.55*pow(max(0.,1.-s1*s1),42.)*smoothstep(-.2,.5,nl)+dc*.75*pow(max(0.,1.-s2*s2),13.)*smoothstep(-.3,.6,nl)+dc*eS*pow(fr,3.)*.5);
   /* 金属: 空と地平線と地面を映す。こすれた線と、くもり */
   float ry=rf.y+(g2.r-.5)*.22,hz=exp(-ry*ry*26.);vec3 env=mix(eG*.40,eS*1.02,smoothstep(-.08,.75,ry))*(1.-.45*smoothstep(-.05,-.5,ry))+vec3(.62,.60,.62)*hz*.55+vec3(1.5,1.38,1.2)*pow(max(0.,dot(rf,L)),14.)*.9+vec3(.34,.5,.8)*pow(max(0.,dot(rf,normalize(vec3(.75,.1,-.45)))),5.)*.9;
   vec3 mc=mix(dc,vec3(1.),pow(1.-nv,5.)*.7);vec3 m=mc*env*(1.45+.45*go)*(.84+.26*g2.b-.10*g1.b)+dc*(.18+.42*max(0.,nl))+vec3(1.,.95,.88)*pow(hs,120.)*(.7+.5*go);
   o=mix(o,m,me);
   /* 氷: 中で光が折れて、角度で色が変わる */
   vec3 ir=.5+.5*cos(6.2832*(nv*1.15+vP.y*.55+vP.x*.35+vec3(0.,.33,.67)));float fc=abs(fract(dot(vP,vec3(5.3,7.1,3.7))+nv*1.7)-.5)*2.;
   vec3 ice=dc*(.42+.55*lit)+dc*env*.5+mix(vec3(.62,.86,1.),ir,.42)*(pow(fr,1.7)*.75+.20*smoothstep(.55,1.,fc))+vec3(1.)*pow(hs,60.)*.9+dc*smoothstep(.2,-.6,nl)*.35;o=mix(o,ice,ic);
   /* うろこ: 角度で色がゆれる */
   o+=sc*mix(vec3(.2,.8,.7),ir,.6)*pow(fr,2.2)*.55;
   /* うしろからの、つめたいふちの光 */
   o+=(1.-ey)*vec3(.42,.58,.92)*pow(fr,3.)*smoothstep(.1,.9,dot(N0,normalize(vec3(.6,.35,-.6)))+.55)*(.42*(1.-me)+.7*me)*(.25+.75*min(1.,dot(vColor,vec3(.6))+.35));
   outgoingLight=o*day*(1.-smoothstep(.55,0.,vP.y)*.12);
   #if NUM_POINT_LIGHTS > 0
   {vec3 pl=pointLights[0].position+vViewPosition;float pd=length(pl);outgoingLight+=(dc*.8+.1)*pointLights[0].color*smoothstep(-.1,.35,dot(N,pl/pd))*.085/(1.+pd*pd*.55);}
   #endif
   outgoingLight=mix(outgoingLight,.8+.2*(1.-exp((.8-outgoingLight)*2.6)),step(.8,outgoingLight));
   float gw=step(.15,vGlow);outgoingLight=mix(outgoingLight,dc*(1.2+.25*sin(beat*2.+vP.y*3.))+.06,gw*min(1.,vGlow));
   outgoingLight=mix(outgoingLight,flash<0.?vec3(.012,.004,.03):vec3(1.),min(1.,abs(flash)*(flash<0.?1.:.85)));
   #include <opaque_fragment>`;
/* face={map,bk}: 本物に近い顔。絵をはり、bk(0〜1)でまぶたをとじる */
function makeSkin(pose={value:new T.Vector4()},real,flash={value:0},face,rig){const skin=new T.MeshToonMaterial({vertexColors:true,gradientMap:ramp4});if(real)skin.customProgramCacheKey=()=>face?'realf':'real';if(face){skin.map=face.map;skin.alphaTest=.38;skin.side=T.DoubleSide;skin.defines={...skin.defines,FACEX:''}}skin.userData.flash=flash;
skin.userData.pose=pose;skin.onBeforeCompile=s=>{s.uniforms.beat=beat;s.uniforms.pose=pose;s.uniforms.limb={value:limbOf(pose.value)};s.uniforms.flash=flash;if(real){s.uniforms.rq={value:(rig||NORIG).q};s.uniforms.rp={value:(rig||NORIG).p}}if(face)s.uniforms.bk=face.bk;s.vertexShader=s.vertexShader.replace('void main() {',(face?'attribute vec3 dl;uniform float bk;varying float vDl;':'')+(real?rigCode:'')+swayCode).replace('#include <beginnormal_vertex>',real?'vec3 objectNormal=normal;{vec3 q0=position;rigIt(q0,objectNormal);}':'#include <beginnormal_vertex>').replace('#include <begin_vertex>',moveCode+(face?'transformed+=dl*bk;vDl=length(dl)*bk;':'')+(real?'{vec3 q1=normal;rigIt(transformed,q1);}':'')+'poseIt(transformed);');
  s.uniforms.grain={value:grainTex};Object.assign(s.uniforms,envU);s.fragmentShader=s.fragmentShader.replace('void main() {',(face?'varying float vDl;':'')+'varying float vGlow;varying vec3 vP,vN;uniform float flash,beat;uniform sampler2D grain;uniform vec3 eS,eG;'+cosmos+'\nvoid main(){').replace('#include <opaque_fragment>',real?realPaint:`vec3 an=abs(vN);vec2 gu=an.x>an.z?vP.zy:vP.xy;if(an.y>.75)gu=vP.xz;vec4 gt=texture2D(grain,gu*3.4);
   vec3 V=normalize(vViewPosition),N=normalize(normal+vec3(gt.rg-.5,0.)*.13);float nv=max(0.,dot(V,N)),fr=1.-max(0.,dot(V,normal)),L0=dot(N,directionalLights[0].direction),low=smoothstep(.75,0.,vP.y);
   float day=clamp(dot(outgoingLight,vec3(.4))/max(.02,dot(diffuseColor.rgb,vec3(.4))),.35,1.3);
   /* 光と影: 境目だけやわらかくぼかし、影に色をのこす。境目には体の色が少しすける */
   float lit=smoothstep(-.12,.34,L0)*.6+clamp(L0*.55+.45,0.,1.)*.4;vec3 dc=diffuseColor.rgb*(.965+gt.b*.07),sh=dc*mix(vec3(.42,.36,.60),vec3(.66,.60,.80),dc);
   vec3 o=mix(sh,dc*vec3(1.08,1.03,.96),lit)+dc*dc*vec3(.30,.10,.05)*smoothstep(.3,.0,abs(L0-.06));
   /* 空と地面の映りこみ */
   vec3 rf=reflect(-V,N);float f5=.035+.42*pow(1.-nv,3.6);vec3 env=mix(eG,eS,smoothstep(-.35,.65,rf.y));o+=env*f5*(.55+.45*lit);
   /* 地面からの照り返しと、ふちの光 */
   o+=dc*eG*.42*smoothstep(.25,-.9,N.y)+eS*pow(fr,3.2)*smoothstep(-.35,.6,N.y)*.34*(.5+.5*lit);
   /* つや: 広い光と、するどい光 */
   vec3 hv=normalize(V+directionalLights[0].direction);float hs=max(0.,dot(N,hv)),cl=step(.01,vGlow)*step(vGlow,.035),me=step(.035,vGlow)*step(vGlow,.08);o=mix(o,o*.94+env*smoothstep(.2,.9,rf.y)*(.10+dc*.55),me);o=mix(o,mix(sh,dc*vec3(1.04,1.,.96),lit)+eS*pow(fr,4.)*.10*lit,cl);if(cl<.5)o+=(dc*.35+.10)*pow(hs,26.)*.55+(dc*.25+.55)*smoothstep(.55,1.,pow(hs,190.))*(.75+gt.b*.5);
   outgoingLight=o*day*(1.-low*.16);
   #if NUM_POINT_LIGHTS > 0
   {vec3 pl=pointLights[0].position+vViewPosition;float pd=length(pl);outgoingLight+=(dc*.8+.12)*pointLights[0].color*smoothstep(-.1,.35,dot(N,pl/pd))*.085/(1.+pd*pd*.55);}
   #endif
   outgoingLight=mix(outgoingLight,.8+.2*(1.-exp((.8-outgoingLight)*3.)),step(.8,outgoingLight));
   outgoingLight=mix(outgoingLight,dc*1.25+.06,min(1.,vGlow));if(vGlow>1.02)outgoingLight=mix(outgoingLight,starry(vP,fr),min(1.,(vGlow-1.)*1.4));outgoingLight=mix(outgoingLight,flash<0.?vec3(.012,.004,.03):vec3(1.),min(1.,abs(flash)*(flash<0.?1.:.85)));
   #include <opaque_fragment>`)};return skin}
function rimReal(s){rimHook.call(this,s);s.vertexShader=s.vertexShader.replace('normal*.0115','normal*(fx.y>.09||abs(fx.y-.035)<.009?0.:.0034)')}
function rimHook(s){s.uniforms.beat=beat;s.uniforms.pose=this.userData.pose;s.uniforms.limb={value:limbOf(this.userData.pose.value)};s.vertexShader=s.vertexShader.replace('void main() {',swayCode).replace('#include <begin_vertex>',moveCode+'transformed+=normal*.0115;poseIt(transformed);');s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=outgoingLight*outgoingLight*.35+vec3(.012,.006,.03);\n#include <opaque_fragment>')}
/* リアルな人の輪郭線: 顔と髪だけを、少しふくらませた裏がわの面でふちどる。遠くても近くても、同じくらいの太さに見せる */
const inkOf=(pose,col,bk,rig=NORIG)=>{const m=new T.MeshBasicMaterial({color:col,side:T.BackSide});m.customProgramCacheKey=()=>bk?'inkf':'ink';m.onBeforeCompile=s=>{s.uniforms.beat=beat;s.uniforms.pose=pose;s.uniforms.limb={value:limbOf(pose.value)};s.uniforms.rq={value:rig.q};s.uniforms.rp={value:rig.p};if(bk)s.uniforms.bk=bk;s.vertexShader=s.vertexShader.replace('void main() {',(bk?'attribute vec3 dl;uniform float bk;':'')+rigCode+swayCode).replace('#include <begin_vertex>',moveCode+(bk?'transformed+=dl*bk;':'')+'transformed+=normal*clamp(-(modelViewMatrix*vec4(position,1.)).z*.00055,.0016,.0034);{vec3 q1=normal;rigIt(transformed,q1);}poseIt(transformed);').replace('#include <project_vertex>','#include <project_vertex>\nmvPosition.z-='+(bk?'.018':'.004')+';gl_Position=projectionMatrix*mvPosition;')};return m};
/* 影も、腕の動きに合わせる */
const shadowOf=(pose,rig)=>{const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.customProgramCacheKey=()=>'rigsh';m.onBeforeCompile=s=>{s.uniforms.beat=beat;s.uniforms.pose=pose;s.uniforms.limb={value:limbOf(pose.value)};s.uniforms.rq={value:rig.q};s.uniforms.rp={value:rig.p};s.vertexShader=s.vertexShader.replace('void main() {',rigCode+'uniform float beat;\n'+poseCode+'void main(){').replace('#include <begin_vertex>','vec3 transformed=position;{vec3 q1=normal;rigIt(transformed,q1);}poseIt(transformed);')};return m};
/* 印(fx.y)が合う三角形だけを、同じ点を使って取り出す */
const partGeo=(g,f)=>{const I=g.index.array,F=g.attributes.fx.array,o=[];for(let i=0;i<I.length;i+=3)if(f(Math.round(F[I[i]*2+1]*100)))o.push(I[i],I[i+1],I[i+2]);const r=new T.BufferGeometry();for(const k in g.attributes)r.setAttribute(k,g.attributes[k]);r.setIndex(new T.BufferAttribute(I.constructor.from(o),1));return r};
const rimOf=(pose,real)=>{const m=new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide});m.userData.pose=pose;m.onBeforeCompile=real?rimReal:rimHook;if(real)m.customProgramCacheKey=()=>'rimreal';return m};
/* 目と口も、体と同じ姿勢で動かす */
function faceHook(s){s.uniforms.beat=beat;s.uniforms.pose=this.userData.pose;s.uniforms.limb={value:limbOf(this.userData.pose.value)};s.vertexShader=s.vertexShader.replace('void main() {','uniform float beat;\n'+poseCode+'void main(){').replace('#include <begin_vertex>','vec3 transformed=position;poseIt(transformed);')}
const skinFace=(m,pose)=>{const c=m.clone();c.userData={pose};c.onBeforeCompile=faceHook;return c};
/* ---- 目と口: 絵を描いて顔の丸みにはりつける ---- */
/* リアルなキャラの目。まゆ、まぶた、まつげ、ひとみ(左が目じり、右が目がしら) */
function eyeReal(x,c,o,shut){const K=o.line||'#241a20',lid=()=>{x.moveTo(16,96);x.bezierCurveTo(40,70,92,66,146,116)},low=()=>x.bezierCurveTo(118,128,60,132,16,96);
  /* まゆ */x.fillStyle=o.brow;x.globalAlpha=.92;x.beginPath();x.moveTo(2,54);x.bezierCurveTo(40,20,96,34,156,72);x.lineTo(154,86);x.bezierCurveTo(100,54,46,40,2,54);x.fill();x.globalAlpha=.35;x.fillStyle=K;x.beginPath();x.moveTo(20,46);x.bezierCurveTo(60,34,104,50,154,82);x.lineTo(154,86);x.bezierCurveTo(100,58,52,46,20,46);x.fill();x.globalAlpha=1;
  /* まぶたの影 */const sg=x.createLinearGradient(0,66,0,108);sg.addColorStop(0,'rgba(90,40,44,0)');sg.addColorStop(1,'rgba(90,40,44,.42)');x.fillStyle=sg;x.beginPath();x.moveTo(8,96);x.bezierCurveTo(36,52,100,54,152,108);x.lineTo(146,118);x.bezierCurveTo(92,68,40,70,14,98);x.fill();
  if(shut){x.strokeStyle=K;x.lineWidth=7;x.beginPath();x.moveTo(14,102);x.bezierCurveTo(48,126,104,132,146,120);x.stroke();return c}
  x.save();x.beginPath();lid();low();x.closePath();x.fillStyle='#f4eff0';x.fill();x.clip();let g=x.createLinearGradient(0,72,0,122);g.addColorStop(0,'rgba(70,40,60,.62)');g.addColorStop(.45,'rgba(70,40,60,.12)');g.addColorStop(1,'rgba(70,40,60,.05)');
  const px=88,py=101,r=25;x.fillStyle=o.iris;x.beginPath();x.arc(px,py,r,0,7);x.fill();let q=x.createRadialGradient(px,py+12,2,px,py,r);q.addColorStop(0,o.lite);q.addColorStop(.6,o.iris);q.addColorStop(.86,o.iris);q.addColorStop(1,K);x.fillStyle=q;x.beginPath();x.arc(px,py,r,0,7);x.fill();x.strokeStyle=o.lite;x.globalAlpha=.35;x.lineWidth=1.2;for(let i=0;i<18;i++){const a=i*.349;x.beginPath();x.moveTo(px+Math.cos(a)*11,py+Math.sin(a)*11);x.lineTo(px+Math.cos(a)*21,py+Math.sin(a)*21);x.stroke()}x.globalAlpha=1;x.fillStyle='#120a10';x.beginPath();x.arc(px,py,9.5,0,7);x.fill();x.fillStyle=g;x.fillRect(0,60,160,80);x.fillStyle='#fff';x.beginPath();x.ellipse(px-9,py-9,5.5,4.5,-.4,0,7);x.fill();x.globalAlpha=.6;x.beginPath();x.arc(px+9,py+9,2.6,0,7);x.fill();x.globalAlpha=1;x.restore();
  /* 上のまつげの線、下の線、二重の線 */x.fillStyle=K;x.beginPath();x.moveTo(2,86);x.bezierCurveTo(36,58,98,56,152,120);x.bezierCurveTo(98,72,48,72,18,98);x.closePath();x.fill();x.strokeStyle=K;x.globalAlpha=.6;x.lineWidth=2.6;x.beginPath();x.moveTo(20,100);x.bezierCurveTo(60,133,112,130,148,118);x.stroke();x.globalAlpha=.45;x.lineWidth=2.2;x.beginPath();x.moveTo(12,78);x.bezierCurveTo(44,48,100,52,146,98);x.stroke();x.globalAlpha=1;return c}
function eyeArt(o,flip,shut){const c=document.createElement('canvas');c.width=320;c.height=o.st==='real'?320:384;const x=c.getContext('2d');x.scale(2,2);if(flip){x.translate(160,0);x.scale(-1,1)}x.lineCap='round';x.lineJoin='round';if(o.st==='real')return eyeReal(x,c,o,shut);const K=o.line||'#1d1430',mx=(a,b,t)=>{const A=hex(a),B=hex(b);return`rgb(${A.map((v,i)=>Math.round((v+(B[i]-v)*t)*255))})`};
  if(shut){x.strokeStyle=K;x.lineWidth=13;x.beginPath();x.moveTo(18,92);x.quadraticCurveTo(80,142,142,92);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(26,104);x.lineTo(12,116);x.moveTo(44,116);x.lineTo(34,132);x.stroke();return c}
  const sam=o.st==='sam',cool=o.st==='cool'||sam,boss=o.st==='boss',shape=()=>{x.beginPath();if(boss){x.moveTo(8,58);x.quadraticCurveTo(70,64,152,112);x.quadraticCurveTo(110,160,60,142);x.quadraticCurveTo(18,118,8,58)}
    else if(sam){x.moveTo(6,72);x.quadraticCurveTo(72,60,152,112);x.quadraticCurveTo(112,146,66,138);x.quadraticCurveTo(22,122,6,72)}
    else if(cool){x.moveTo(14,62);x.quadraticCurveTo(70,34,146,84);x.quadraticCurveTo(146,168,84,176);x.quadraticCurveTo(18,166,14,62)}else x.ellipse(80,96,62,82,0,0,7);x.closePath()};
  x.save();shape();if(boss){x.fillStyle=o.iris;x.fill();x.clip();const g=x.createRadialGradient(84,108,4,84,108,70);g.addColorStop(0,'#fff');g.addColorStop(.5,o.iris);g.addColorStop(1,mx(o.iris,K,.35));x.fillStyle=g;x.fillRect(0,0,160,192);x.fillStyle=K;x.beginPath();x.ellipse(88,108,9,34,0,0,7);x.fill();x.fillStyle='#ffffffe6';x.beginPath();x.ellipse(64,88,7,9,-.4,0,7);x.fill()}
  else{const px=sam?82:cool?86:83,py=sam?102:cool?112:101,rx=sam?27:cool?44:51,ry=sam?34:cool?60:72,lite=o.lite||'#fff',s=flip?-1:1,E=(X,Y,a,b,r=0)=>{x.beginPath();x.ellipse(X,Y,a,b,r,0,7)};
    /* 白目: 上は、まぶたの影で青みがかる */let g=x.createRadialGradient(px,py+18,20,px,py+10,92);g.addColorStop(0,o.white||'#fff');g.addColorStop(.6,mx(o.white||'#ffffff','#d4d6ee',.25));g.addColorStop(1,mx(o.white||'#ffffff','#9a9ac8',.42));x.fillStyle=g;x.fill();x.clip();
    x.save();E(px,py,rx,ry);x.fillStyle=mx(o.iris,K,.82);x.fill();x.clip();
    g=x.createLinearGradient(0,py-ry,0,py+ry);g.addColorStop(0,mx(o.iris,K,.88));g.addColorStop(.32,mx(o.iris,K,.5));g.addColorStop(.6,o.iris);g.addColorStop(1,mx(o.iris,lite,.7));x.fillStyle=g;E(px,py+1,rx-5,ry-6);x.fill();
    /* 虹彩のすじ: 長さと太さをばらつかせて、奥行きを出す */
    for(let i=0;i<72;i++){const a=i/72*6.283+Math.sin(i*7.3)*.05,q=Math.abs(Math.sin(i*12.9898)),r=.7+q*.22,u=.4+q*.1,dn=Math.sin(a)>-.25;x.globalAlpha=(dn?.2:.12)+q*.2;x.lineWidth=.9+q*1.7;x.strokeStyle=i%3?(dn?lite:o.iris):mx(o.iris,K,.6);x.beginPath();x.moveTo(px+Math.cos(a)*rx*u,py+Math.sin(a)*ry*u);x.lineTo(px+Math.cos(a)*rx*r,py+Math.sin(a)*ry*r);x.stroke()}x.globalAlpha=1;
    /* ひとみのまわりの明るい輪と、外がわの濃い輪 */
    x.save();x.translate(px,py+2);x.scale(rx,ry);g=x.createRadialGradient(0,0,.36,0,0,1);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.12,'rgba(255,255,255,.3)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(.74,'rgba(20,8,40,0)');g.addColorStop(1,'rgba(20,8,40,.7)');x.fillStyle=g;x.fillRect(-1,-1,2,2);
    /* 下からの反射光 */g=x.createRadialGradient(0,.62,0,0,.62,.62);g.addColorStop(0,'rgba(255,255,255,.72)');g.addColorStop(.5,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-1,-1,2,2);
    /* ひとみ */g=x.createRadialGradient(0,-.02,.3,0,-.02,.45);g.addColorStop(0,K);g.addColorStop(.75,K);g.addColorStop(1,'rgba(20,8,40,0)');x.fillStyle=g;x.beginPath();x.arc(0,-.02,.45,0,7);x.fill();x.restore();x.restore();
    /* まぶたの影と、光の点。大きい光は、窓が映ったような形 */g=x.createLinearGradient(0,cool?44:14,0,cool?112:78);g.addColorStop(0,'rgba(30,14,64,.68)');g.addColorStop(.5,'rgba(30,14,64,.25)');g.addColorStop(1,'rgba(30,14,64,0)');x.fillStyle=g;x.fillRect(0,0,160,192);
    if(sam){x.fillStyle='#fff';E(px-9*s,py-9,6,7);x.fill()}else{x.save();x.shadowColor='rgba(255,255,255,.9)';x.shadowBlur=7;g=x.createLinearGradient(0,py-52,0,py-2);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(236,246,255,.93)');x.fillStyle=g;E(px-18*s,py-27,17,22,-.32*s);x.fill();x.restore();
    x.fillStyle='#fff';E(px+19*s,py+31,7,9.5,.3*s);x.fill();E(px+25*s,py-20,3.8,3.8);x.fill();x.globalAlpha=.55;E(px+8*s,py+45,3,3.6);x.fill();x.globalAlpha=1}}
  x.restore();x.strokeStyle=x.fillStyle=K;x.beginPath();if(boss){x.lineWidth=17;x.moveTo(8,56);x.quadraticCurveTo(70,62,152,110);x.stroke()}
  else if(sam){x.moveTo(0,56);x.quadraticCurveTo(74,40,158,108);x.quadraticCurveTo(156,122,148,116);x.quadraticCurveTo(76,68,14,84);x.closePath();x.fill();x.lineWidth=3.5;x.beginPath();x.moveTo(148,116);x.quadraticCurveTo(110,148,66,140);x.quadraticCurveTo(30,128,14,96);x.stroke()}
  else if(cool){x.moveTo(3,52);x.quadraticCurveTo(70,16,153,84);x.quadraticCurveTo(150,92,142,88);x.quadraticCurveTo(76,42,18,72);x.closePath();x.fill();x.lineWidth=4;x.beginPath();x.moveTo(146,86);x.quadraticCurveTo(144,166,84,175);x.quadraticCurveTo(20,166,14,66);x.stroke()}
  else{x.moveTo(12,84);x.bezierCurveTo(20,14,58,3,82,4);x.bezierCurveTo(112,4,140,26,149,82);x.bezierCurveTo(134,38,112,21,80,21);x.bezierCurveTo(48,21,28,44,12,84);x.fill();x.lineWidth=3.6;x.beginPath();x.ellipse(80,96,62,82,0,0,7);x.stroke();x.lineWidth=9;x.beginPath();x.moveTo(22,58);x.lineTo(5,44);x.moveTo(14,78);x.lineTo(1,69);x.stroke()}return c}
function mouthArt(k,K='#3a1626',o){const c=document.createElement('canvas');c.width=384;c.height=256;const x=c.getContext('2d');x.scale(2,2);
  /* リアルな口: 上くちびる、下くちびるの光と影、とじた線 */if(k==='real'){const f=o.fem;x.fillStyle=o.c;x.globalAlpha=f?.9:.42;x.beginPath();x.moveTo(50,64);x.bezierCurveTo(70,58,82,50,90,51);x.quadraticCurveTo(96,55,102,51);x.bezierCurveTo(110,50,122,58,142,64);x.bezierCurveTo(120,69,72,69,50,64);x.fill();x.globalAlpha=f?.8:.26;x.beginPath();x.moveTo(54,65);x.bezierCurveTo(74,71,118,71,138,65);x.bezierCurveTo(122,85,70,85,54,65);x.fill();x.globalAlpha=f?.5:.2;x.fillStyle='#fff';x.beginPath();x.ellipse(96,74,15,2.6,0,0,7);x.fill();x.globalAlpha=.22;x.fillStyle='#6a3030';x.beginPath();x.ellipse(96,90,22,4.5,0,0,7);x.fill();x.globalAlpha=.9;x.strokeStyle='#4a2226';x.lineCap='round';x.lineWidth=2.6;x.beginPath();x.moveTo(47,66);x.bezierCurveTo(66,63,84,66,96,65);x.bezierCurveTo(108,66,126,63,145,66);x.stroke();return c}
  x.lineCap=x.lineJoin='round';x.strokeStyle=K;x.lineWidth=8;const P=new Path2D();
  /* 口の中: 奥が暗く、舌に光。ふちの線は最後にかく */
  const inside=(a,b,y0,y1)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fill(P);x.save();x.clip(P)};
  if(k==='cat'){P.moveTo(48,48);P.quadraticCurveTo(70,86,96,52);P.quadraticCurveTo(122,86,144,48)}
  else if(k==='open'){P.moveTo(50,38);P.quadraticCurveTo(96,56,142,38);P.quadraticCurveTo(138,114,96,114);P.quadraticCurveTo(54,114,50,38);P.closePath();inside('#4a0d20','#a32a44',38,114);x.fillStyle='#ff8794';x.beginPath();x.ellipse(96,114,33,27,0,0,7);x.fill();x.fillStyle='#ffc0c4';x.beginPath();x.ellipse(88,98,11,5,-.2,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(58,38);x.quadraticCurveTo(96,54,134,38);x.lineTo(132,50);x.quadraticCurveTo(96,63,60,50);x.fill();x.restore()}
  else if(k==='fang'){P.moveTo(40,46);P.quadraticCurveTo(96,86,152,46);x.fillStyle='#fff';x.lineWidth=5;for(const s of[62,130]){x.beginPath();x.moveTo(s-11,60);x.lineTo(s,88);x.lineTo(s+11,60);x.closePath();x.fill();x.stroke()}x.lineWidth=8}
  else if(k==='jag'){P.moveTo(14,40);P.quadraticCurveTo(96,70,178,40);P.quadraticCurveTo(150,116,96,116);P.quadraticCurveTo(42,116,14,40);P.closePath();inside('#1c0610','#7a1c2c',40,116);for(let i=0;i<7;i++)for(const[a,b,d]of[[14,34,82],[24,122,92]]){const X=a+i*25,g=x.createLinearGradient(X,0,X+25,0);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#fff4d6');g.addColorStop(1,'#c9ab80');x.fillStyle=g;x.beginPath();x.moveTo(X,b);x.lineTo(X+12,d);x.lineTo(X+25,b);x.fill()}x.restore()}
  else if(k==='flat'){P.moveTo(66,66);P.quadraticCurveTo(96,54,126,68)}else{P.moveTo(62,50);P.quadraticCurveTo(96,86,130,50)}x.stroke(P);return c}
/* 目と口をはる面。正面からまっすぐ当て、あごの下など回りこむ所は、となりの点から表面をつたって進む */
const DN=9;
function decalGeo(K,x,y,w,h,a=0,rot=0,pz=0){const S=nearBy(K.S,x,y,pz,Math.max(w,h)+.62),n=DN,dir=[Math.sin(a),0,Math.cos(a)],u=[Math.cos(a),0,-Math.sin(a)],march=(px,py,pz)=>{let t=0;for(let i=0;i<70;i++){const d=field3(S,px-dir[0]*t,py,pz-dir[2]*t);if(d<.0025)return t;t+=Math.max(.0025,d*.75);if(t>3)return -1}return t};
  const nrm=P=>{const e=.012,N=[0,1,2].map(m=>{const A=[...P],B=[...P];A[m]+=e;B[m]-=e;return field3(S,...A)-field3(S,...B)}),l=Math.hypot(...N)||1;return N.map(v=>v/l)};
  const t0=march(x+dir[0]*1.5,y,pz+dir[2]*1.5),z0=pz+dir[2]*(1.5-t0),x0=x+dir[0]*(1.5-t0),G=[],off=(i,j)=>{const p=(i/n-.5)*w,q=(j/n-.5)*h,X=p*Math.cos(rot)-q*Math.sin(rot);return[u[0]*X,p*Math.sin(rot)+q*Math.cos(rot),u[2]*X]},mid=[Math.floor(n/2),Math.ceil(n/2)],order=[];
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)order.push([i,j]);order.sort((a,b)=>Math.hypot(a[0]-n/2,a[1]-n/2)-Math.hypot(b[0]-n/2,b[1]-n/2));
  for(const[i,j]of order){const o=off(i,j),sx=x0+o[0]+dir[0]*.35,sy=y+o[1],sz=z0+o[2]+dir[2]*.35,t=march(sx,sy,sz);let P=null,N;if(t>=0&&t<.8){P=[sx-dir[0]*t,sy,sz-dir[2]*t];N=nrm(P);if(N[0]*dir[0]+N[2]*dir[2]<.42)P=null}
    const pi=i+Math.sign(n/2-i)*(Math.abs(i-n/2)>.6?1:0),pj=j+Math.sign(n/2-j)*(Math.abs(j-n/2)>.6?1:0),Q=G[pj*(n+1)+pi];
    if(Q&&(!P||Math.hypot(P[0]-Q[0],P[1]-Q[1],P[2]-Q[2])>Math.hypot(...o.map((v,k)=>v-off(pi,pj)[k]))*2.2)){const f=off(pi,pj),d=o.map((v,k)=>v-f[k]),L=Math.hypot(...d),M=Q[3],k=d[0]*M[0]+d[1]*M[1]+d[2]*M[2],g=d.map((v,q)=>v-M[q]*k),l=Math.hypot(...g)||1;P=g.map((v,q)=>Q[q]+v/l*L);for(let r=0;r<4;r++){const D=field3(S,...P),m=nrm(P);P=P.map((v,q)=>v-m[q]*D)}N=nrm(P)}
    P||=[sx-dir[0]*.35,sy,sz-dir[2]*.35];N||=nrm(P);G[j*(n+1)+i]=[...P,N]}
  return G.flatMap(q=>[q[0]+q[3][0]*.006,q[1]+q[3][1]*.006,q[2]+q[3][2]*.006])}
function decal(pos,cv){const n=DN,uv=[],idx=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)uv.push(i/n,j/n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const s=j*(n+1)+i;idx.push(s,s+1,s+n+2,s,s+n+2,s+n+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
  const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;return new T.Mesh(g,new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}
/* ---- キャラの形を用意する ----
   bake.js で計算しておいたファイル(mdl/)を読む。読めないときだけ、その場で計算する(1体0.3〜1秒かかる) */
const made={},MTOP={"cat":1.583,"bear":1.7633,"turtle":1.4591,"mochi":1.2739,"rabbit":2.0274,"pen":1.6586,"mush":1.6814,"sheep":1.2261,"dragon":1.9262,"whale":1.7021,"deer":2.1443,"moon":1.6738,"golem":2.3177,"jelly":2.4776,"tree":2.9465,"dark":2.5407,"poco":1.6263,"ruri":1.6595,"koda":1.7098,"yoru":1.5053,"popo":1.6913,"toki":1.7842,"yuki":1.5153,"sora":1.6643,"frost":2.6751,"griff":2.8169,"hino":1.6139,"aoga":1.3408,"kawa":1.3936,"shino":1.685,"enja":1.7633,"kuro":2.261,"garu":1.9052,"yaku":2.3006,"haro":1.4346,"sumi":1.4541,"kasu":1.8624,"kun":2.1016,"shien":2.7233,"okibi":2.0996,"kaio":2.5035,"koku":2.7191,"iburi":2.6076,"hoku":1.8412,"sigu":2.4459,"take":2.308,"nagi":1.8442,"gouz":2.0682,"tsuba":2.1604,"akat":2.215,"ryuz":3.1287,"mugen":3.0823,"don":2.0777,"haya":1.8497,"gan":2.1996,"tate":2.4467,"gin":1.9726,"myco":2.7318,"tomo":1.7014,"crys":2.8,"kirara":1.62,"kishin":2.558,"neji":1.542,"norg":2.56,"noel":1.795,"rein":2.0881,"orfe":3.0052,"sera":3.1363,"serad":3.1363,"yumo":1.58,"kurum":1.7887,"hiira":1.4311,"roso":1.6439,"tont":1.5714,"fuku":1.6763,"cari":2.15,"kram":1.6259,"momi":2.024,"hiro":2.5506,"homu":3.355,"auro":4.5561,"toki+":2.3013,"yuki+":2.1536,"sora+":1.9872,"hino+":1.9075,"aoga+":1.7775,"kawa+":1.9716,"shino+":1.9855,"enja+":2.0159,"kuro+":2.4538,"garu+":2.6088,"yaku+":3.0278,"haro+":1.7735,"sumi+":1.8837,"kasu+":2.3796,"kun+":2.7836,"shien+":2.7851,"okibi+":2.3727,"kaio+":2.6133,"koku+":2.8246,"hoku+":2.0713,"take+":2.4146,"nagi+":2.163,"don+":2.314,"haya+":2.0235,"gan+":2.502,"tate+":2.5196,"gin+":1.9726,"gouz+":2.3886,"tsuba+":2.4535,"akat+":2.4644,"ryuz+":3.1287,"sigu+":2.4459,"mugen+":3.5596,"noel+":2.576,"tomo+":2.247,"kirara+":2.048,"neji+":1.9808,"yumo+":1.6464,"kurum+":1.8737,"hiira+":1.5567,"roso+":2.017,"tont+":1.684,"fuku+":2.3412,"cari+":2.3952,"kram+":1.9938,"momi+":2.1918,"hiro+":2.5506,"homu+":3.355,"auro+":4.5562,"rein+":2.7,"orfe+":3.13,"sera+":3.2736,"cat+":1.9728,"bear+":2.1241,"turtle+":1.8206,"mochi+":1.7485,"rabbit+":2.3597,"pen+":1.8848,"mush+":2.3386,"sheep+":1.7459,"dragon+":2.376,"whale+":2.268,"deer+":2.8925,"moon+":2.0118,"poco+":1.9939,"ruri+":1.9952,"koda+":2.0676,"yoru+":1.825,"popo+":1.9894},MQ='?v=1a9d865f',wait4={};
const MV={"akat":"1e0803","akat_evo":"17945a","aoga":"3aaa0a","aoga_evo":"6923f6","auro":"5112e1","auro_evo":"fd7e6d","bear":"284aa9","bear_evo":"7556f0","cari":"fb7453","cari_evo":"d31f41","cat":"32be9a","cat_evo":"19a9b6","crys":"f424d0","dark":"688a20","deer":"aa50bc","deer_evo":"1f3e7c","don":"2e3c9d","don_evo":"7aca2e","dragon":"d187ff","dragon_evo":"b4bc0c","enja":"255d72","enja_evo":"5f7c3d","frost":"348af3","fuku":"532119","fuku_evo":"e989de","gan":"3f4ec8","gan_evo":"582df6","garu":"58f0c7","garu_evo":"d7cf1f","gin":"3a30af","gin_evo":"326ea2","golem":"030f62","gouz":"472461","gouz_evo":"0f390e","griff":"6cbe73","haro":"971759","haro_evo":"25c53e","haya":"07a435","haya_evo":"364a2d","hiira":"b7041b","hiira_evo":"8a40d7","hino":"5727d1","hino_evo":"75bb06","hiro":"91610f","hiro_evo":"711b92","hoku":"777e44","hoku_evo":"7e66c3","homu":"4c1af7","homu_evo":"8f079a","iburi":"12189d","jelly":"ef69bd","kaio":"7a3d97","kaio_evo":"eb4e5e","kasu":"eea2a8","kasu_evo":"e11081","kawa":"a843fc","kawa_evo":"73f5d2","kirara":"2834a2","kirara_evo":"d06a24","kishin":"11b945","koda":"20dd29","koda_evo":"844a0c","koku":"99f525","koku_evo":"28c806","kram":"9e391f","kram_evo":"ac8539","kun":"42f360","kun_evo":"ec76f2","kuro":"e5e485","kuro_evo":"5262e0","kurum":"a43892","kurum_evo":"a3cec5","mochi":"fda1d4","mochi_evo":"06ba4d","momi":"6b673c","momi_evo":"b0c292","moon":"4b0f8c","moon_evo":"0c13d8","mugen":"61bc95","mugen_evo":"ac25f8","mush":"9e8d49","mush_evo":"bae310","myco":"dde60c","nagi":"a90bd3","nagi_evo":"16f152","neji":"8e4163","neji_evo":"8e0687","noel":"8fee17","noel_evo":"0f9cce","norg":"99e693","okibi":"2693d0","okibi_evo":"b95737","orfe":"8232b8","orfe_evo":"a8ab7e","pen":"2a34f3","pen_evo":"d3170f","poco":"299b28","poco_evo":"dfb582","popo":"d9700b","popo_evo":"82c569","rabbit":"142ea6","rabbit_evo":"274ca4","rein":"8a04df","rein_evo":"a9500d","roso":"f177b9","roso_evo":"870f7d","ruri":"478f45","ruri_evo":"55da22","ryuz":"5ccb9e","ryuz_evo":"6f3d57","sera":"f1dd53","sera_evo":"c08f05","serad":"0c3446","sheep":"5b3d98","sheep_evo":"8859ec","shien":"f34f3f","shien_evo":"2cc90c","shino":"671508","shino_evo":"062270","sigu":"4d8be8","sigu_evo":"df99b5","sora":"0a05a9","sora_evo":"d2e2ba","sumi":"0d39bc","sumi_evo":"0051a1","take":"9c5740","take_evo":"1204d4","tate":"34d279","tate_evo":"0aee64","toki":"2d6267","toki_evo":"267462","tomo":"8ce381","tomo_evo":"6ee506","tont":"fdff0c","tont_evo":"199313","tree":"617d24","tsuba":"706023","tsuba_evo":"e9063c","turtle":"4086b3","turtle_evo":"b9a0ec","whale":"d20846","whale_evo":"f236bb","yaku":"0a852c","yaku_evo":"086c40","yoru":"820ee7","yoru_evo":"26deef","yuki":"efc7ae","yuki_evo":"e0b3d4","yumo":"4dc94e","yumo_evo":"bd77b6"},modelFile=id=>{const f=id.replace('+','_evo');return`mdl/${f}.json${MV[f]?'?v='+MV[f]:MQ}`};
function modelOf(id){if(made[id])return made[id];const K=kit(),f=MODELS[id](K)||{},geo=sculpt(K,(f.cell||.03)*.9),dec=[];if(f.eye){const y=f.eye;for(const q of y.at||[])dec.push(decalGeo(K,q[0],q[1],y.w,y.h,q[3],q[4],q[2]));if(!y.at)for(const s of y.one?[y.one]:[-1,1])dec.push(decalGeo(K,s*y.x,y.y,y.w,y.h,s*(y.a||0),s*(y.rot||0),y.z||0))}if(f.mouth){const m=f.mouth,q=m.at||[0,m.y,0,0];dec.push(decalGeo(K,q[0],q[1],m.w,m.w*.67,q[3],0,q[2]))}geo.computeBoundingBox();return made[id]={geo,pos:dec,f,top:geo.boundingBox.max.y}}
/* つめた数字の列を、3Dの形にもどす */
async function unpackModel(J){const q=atob(J.b),raw=new Uint8Array(q.length);for(let i=0;i<raw.length;i++)raw[i]=q.charCodeAt(i);const B=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()),n=J.n,m=J.m;let at=0;/* 重い計算の前に、画面を1回動かす */await new Promise(r=>setTimeout(r));
  const c16=()=>{const o=new Int32Array(n);let p=0;for(let i=0;i<n;i++){const v=B[at+i]|B[at+n+i]<<8;p+=v>>1^-(v&1);o[i]=p}at+=n*2;return o},c8=()=>{const o=new Uint8Array(n);let p=0;for(let i=0;i<n;i++)o[i]=p=p+B[at+i]&255;at+=n;return o};
  const X=[c16(),c16(),c16()],O=[c16(),c16()],C=[c8(),c8(),c8()],H=c8(),W=c8(),L=c8(),P=new Float32Array(n*3),N=new Float32Array(n*3),K=new Float32Array(n*3),F=new Float32Array(n*2),LN=Float32Array.from({length:256},(_,i)=>lin(i/255));
  for(let i=0;i<n;i++){const a=i*3;for(let k=0;k<3;k++)P[a+k]=J.mn[k]+X[k][i]*J.s;let x=O[0][i]/511.5-1,y=O[1][i]/511.5-1,z=1-Math.abs(x)-Math.abs(y);if(z<0){const q=x;x=(1-Math.abs(y))*(x<0?-1:1);y=(1-Math.abs(q))*(y<0?-1:1)}const l=Math.hypot(x,y,z)||1;N[a]=x/l;N[a+1]=y/l;N[a+2]=z/l;const w=1-H[i]/255,q=J.id in REALF;K[a]=LN[C[0][i]]*(1-w*.95);K[a+1]=LN[C[1][i]]*(1-w*(q?1:1.25));K[a+2]=LN[C[2][i]]*(1-w*(q?.93:.8));F[i*2]=W[i]/200;F[i*2+1]=L[i]/100}
  const I=n<65536?new Uint16Array(m):new Uint32Array(m);let hi=0;for(let i=0;i<m;i++){const d=(B[at+i]|B[at+m+i]<<8|B[at+m*2+i]<<16|B[at+m*3+i]<<24)-1;I[i]=hi-d;if(!d)hi++}at+=m*4;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(K,3));g.setAttribute('fx',new T.BufferAttribute(F,2));g.setIndex(new T.BufferAttribute(I,1));
  if(J.sk)rigGeo(g,c8(),J.sk);
  return made[J.id]={geo:g,sk:J.sk,pos:J.dec.map(d=>d.map(v=>v/1e4)),f:MODELS[J.id](kit())||{},top:J.top,face:J.face&&await unpackFace(J.face)}}
/* 本物に近い顔: 形、絵、まぶたのとじ方。絵はファイルの中に入っている */
async function unpackFace(F){const q=atob(F.b),raw=new Uint8Array(q.length);for(let i=0;i<raw.length;i++)raw[i]=q.charCodeAt(i);const D=new DataView(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()),n=F.n;let at=0;const rd=k=>{const o=new Float32Array(n*k);for(let c=0;c<k;c++){let p=0;for(let i=0;i<n;i++){p=p+D.getInt16(at,true)<<16>>16;o[i*k+c]=p;at+=2}}return o};
  const P=rd(3),N=rd(3),U=rd(2),L=rd(3),H=rd(2),C=new Float32Array(n*3),X=new Float32Array(n*2),I=new Uint16Array(F.m);for(let i=0;i<F.m;i++){I[i]=D.getUint16(at,true);at+=2}
  for(let i=0;i<n;i++){for(let k=0;k<3;k++){P[i*3+k]=F.o[k]+P[i*3+k]*F.s;N[i*3+k]/=32000;L[i*3+k]*=F.s}U[i*2]/=16000;U[i*2+1]/=16000;const w=1-H[i*2]/1000,sk=H[i*2+1]===0;C[i*3]=1-w*(sk?.80:.95);C[i*3+1]=1-w*(sk?.98:.95);C[i*3+2]=1-w*(sk?1.:.95);X[i*2+1]=H[i*2+1]?.09+H[i*2+1]*.01:0}
  const g=new T.BufferGeometry();for(const[k,a,s]of[['position',P,3],['normal',N,3],['uv',U,2],['dl',L,3],['color',C,3],['fx',X,2]])g.setAttribute(k,new T.BufferAttribute(a,s));g.setIndex(new T.BufferAttribute(I,1));
  const im=new Image;await new Promise((r,x)=>{im.onload=r;im.onerror=x;im.src=F.map});const t=new T.Texture(im);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return{geo:g,map:t}}
/* 1体ぶんを用意する。同じものを2回は読まない */
const loadModel=id=>made[id]?Promise.resolve(made[id]):wait4[id]??=(async()=>{try{if(!(id in MTOP))throw 0;const u=modelFile(id),get=async()=>unpackModel(JSON.parse(await(await fileOf(u)).text())[0]);try{return await get()}catch(e){/* 残しておいた分がこわれていたら、捨てて読み直す */if(!await(await shelf())?.delete(u))throw e;return await get()}}catch{return modelOf(id)}finally{delete wait4[id]}})();
/* すぐ使いそうなキャラを、先に用意しておく */
const preload=ids=>Promise.all([...new Set(ids)].filter(i=>MODELS[i]).map(loadModel));
/* 画面に置く1体を作る。まだ読めていなければ、読めたときに中身が入る */
function creature(id,g){const M=made[id],pose={value:new T.Vector4()},rl=id in REALF,rig=rl&&newRig(),skin=makeSkin(pose,rl,undefined,undefined,rig),eyes=[],fill=M=>{const b=new T.Mesh(M.geo,skin);b.castShadow=true;if(rl&&M.sk){const s=rig.sk=M.sk;[[0,1.02,0],s.hd,...s.L,...s.R].forEach((v,i)=>rig.p[i].set(...v));b.customDepthMaterial=shadowOf(pose,rig)}if(!rl)b.add(new T.Mesh(M.geo,rimOf(pose)));g.add(b);
    if(M.face){const bk={value:0},f=new T.Mesh(M.face.geo,makeSkin(pose,rl,skin.userData.flash,{map:M.face.map,bk},rig));f.onBeforeRender=()=>{bk.value+=((g.userData.shutEye?1:0)-bk.value)*.5};g.add(f);M.ink??=[partGeo(M.geo,k=>k>0&&k<7&&k!==4),partGeo(M.face.geo,k=>k<3)];g.add(new T.Mesh(M.ink[0],inkOf(pose,0x2a2c3e,0,rig)),new T.Mesh(M.ink[1],inkOf(pose,0x3a1c20,bk,rig)));return}
    if(!M.dec){M.dec=[];const y=M.f.eye;let i=0;if(y)for(const s of y.one?[y.one]:[-1,1]){const p=M.pos[i++];for(const shut of[0,1]){const m=decal(p,eyeArt(y,s>0,shut));m.userData.shut=shut;M.dec.push(m)}}if(M.f.mouth)M.dec.push(decal(M.pos[i],mouthArt(M.f.mouth.k,M.f.mouth.line,M.f.mouth)))}
    for(const m of M.dec){const c=new T.Mesh(m.geometry,skinFace(m.material,pose));c.userData=m.userData;if('shut'in m.userData){eyes.push(c);c.visible=!m.userData.shut}g.add(c)}};
  g.userData.pose=pose.value;g.userData.rig=rig;g.userData.top=M?.top??MTOP[id]??1.7;g.userData.flash=skin.userData.flash;g.userData.blink=on=>(g.userData.shutEye=on,0)||eyes.forEach(e=>e.visible=!!e.userData.shut===on);
  if(M||!(id in MTOP))fill(M||modelOf(id));else loadModel(id).then(fill)}
/* ===== 12体のキャラクターとボス4体の設計図 =====  x=左右 y=高さ z=前。数字や色を変えると形が変わります */
const MODELS={
/* ヒノコネ: 二またのしっぽに火をともす子ねこ */
cat({e,e2,c,c2,p,p2,path}){const W='#fff0d6',R='#e8492f',D='#a82a24',Y='#ffc93a';
  e([0,.42,-.06],[.27,.33,.27],W);e([0,.62,.04],[.2,.2,.18],W);e([0,1.02,.08],[.43,.35,.36],W,{k:.06});e2([.22,.9,.22],[.16,.13,.14],W);
  c2([.24,1.22,.04],[.37,1.55,0],.16,.035,R,{k:.05,s:[0,.35]});p2([.285,1.33,.13],[.075,.15,.09],'#ffb79a',{r:[0,0,-.36]});
  c2([.13,.34,.12],[.14,.07,.22],.095,.1,W,{k:.05});e2([.14,.06,.27],[.1,.07,.12],R,{k:.03});e2([.25,.16,-.06],[.15,.17,.2],W);e2([.27,.06,.08],[.1,.065,.14],R,{k:.03});
  path([[.06,.2,-.28],[.32,.22,-.52],[.46,.55,-.52],[.36,.86,-.46]],.07,.055,W,{s:.7},1);
  for(const[y,r]of[[.92,.12],[1.03,.09]])e2([.36,y,-.46],[r,r*1.1,r],R,{k:.05,g:1,s:.9});c2([.36,1.0,-.46],[.42,1.26,-.44],.075,.012,Y,{k:.04,g:1,s:[.9,1.3]});
  p([0,1.36,.1],[.2,.2,.4],R,{w:.02});p2([.4,1.05,.18],[.09,.035,.2],R,{r:[0,0,.2]});p2([.4,.94,.18],[.09,.03,.2],R,{r:[0,0,-.1]});p([0,1.14,.3],[.055,.12,.3],Y);
  p2([.27,.88,.38],[.075,.045,.12],'#ffb3a0',{w:.05});c([0,.71,.02],[0,.712,.03],.215,.215,D,{k:.01});e([0,.6,.26],[.07,.07,.06],Y,{k:.01});p([0,.945,.46],[.035,.025,.06],D);
  return{eye:{x:.185,y:1.03,w:.2,h:.25,a:.32,iris:'#f0812a',lite:'#ffe07a'},mouth:{k:'open',y:.85,w:.19}}},
/* シズクマ: 頭がしずくの形をした、雨ふらしのこぐま */
bear({e,e2,c,c2,p,p2,path}){const B='#4b9df0',L='#dff6ff',N='#1f4f9e',M='#8fd8ff';
  e([0,.42,0],[.36,.38,.32],B);e([0,.98,.03],[.45,.38,.38],B,{k:.07});path([[0,1.2,0],[0,1.45,-.03],[.07,1.64,-.06],[.21,1.7,-.06]],.27,.045,B,{k:.1,s:.4});e([.25,1.69,-.06],[.075,.075,.075],M,{k:.03,s:.5});
  e2([.4,1.2,-.05],[.14,.14,.08],B,{k:.05});p2([.41,1.2,.03],[.085,.085,.07],M);
  p([0,.93,.36],[.33,.25,.22],L,{w:.02});e([0,.87,.35],[.14,.1,.11],L,{k:.06});p([0,.4,.28],[.25,.27,.2],L,{w:.02});
  c2([.3,.6,.05],[.46,.36,.2],.12,.12,B,{k:.05});e2([.48,.32,.23],[.12,.12,.12],N,{k:.03});e2([.2,.1,.08],[.17,.13,.2],B,{k:.05});e2([.21,.07,.18],[.14,.09,.14],N,{k:.03});
  e([0,.3,-.33],[.12,.12,.1],B);p2([.3,1.36,.12],[.05,.085,.4],M,{r:[0,0,-.5]});p2([.17,1.52,.1],[.035,.06,.4],M,{r:[0,0,-.3]});p([0,.945,.5],[.055,.035,.09],N);p2([.29,.85,.35],[.07,.045,.1],'#ffb9c6',{w:.05});p([0,.52,.4],[.04,.06,.2],M);p2([.1,.44,.4],[.035,.05,.2],M);
  return{eye:{x:.19,y:1.02,w:.17,h:.22,a:.26,iris:'#2e6fd8',lite:'#9fe6ff'},mouth:{k:'open',y:.835,w:.2}}},
/* モリガメ: こうらに小さな森と池を育てるカメ */
turtle({e,e2,c,c2,p,p2,path}){const S='#f0d79c',G='#4f9f4a',D='#2f6f3c',T='#8a5a35';
  e([0,.36,0],[.4,.24,.46],S);e([0,.52,-.06],[.55,.36,.58],G,{k:.03});p([0,.37,-.06],[.7,.075,.75],T,{w:.02});e([0,.36,-.06],[.57,.07,.6],T,{k:.03});
  path([[0,.42,.4],[0,.58,.58],[0,.72,.64]],.16,.17,S);e([0,.83,.64],[.3,.27,.28],S,{k:.08});e2([.12,.75,.8],[.12,.09,.1],S);
  c2([.36,.3,.32],[.42,.08,.4],.13,.14,S,{k:.05});c2([.36,.3,-.36],[.42,.08,-.42],.13,.14,S,{k:.05});c([0,.3,-.56],[0,.2,-.82],.09,.03,S,{s:[0,.8]});
  c([-.16,.8,-.12],[-.18,1.12,-.14],.05,.045,T,{k:.05});e([-.18,1.26,-.14],[.24,.2,.23],G,{k:.03,s:.15});e([-.32,1.16,-.08],[.14,.12,.14],D,{k:.05,s:.15});e([-.05,1.18,-.02],[.13,.11,.13],D,{k:.05,s:.15});
  c([.2,.8,-.28],[.21,.95,-.29],.035,.03,T,{k:.04});e([.21,1.05,-.29],[.14,.13,.14],D,{k:.02,s:.15});p([.2,.86,.1],[.17,.12,.17],'#8fdcff',{w:.015});p2([.44,.62,.15],[.08,.08,.12],'#8fce6a');p2([.42,.6,-.3],[.1,.09,.12],'#8fce6a');e([.05,.9,.1],[.035,.035,.035],'#ff8fb0',{k:.01});e([.34,.79,-.06],[.035,.035,.035],'#fff2a8',{k:.01});
  p([0,1.06,.62],[.2,.09,.2],G,{w:.02});p2([.3,.72,.7],[.07,.05,.1],'#ffb58c',{w:.05});p2([.03,.81,.92],[.012,.014,.04],T);
  return{eye:{x:.15,y:.87,z:.64,w:.17,h:.21,a:.4,iris:'#4a9a3c',lite:'#d4f08a'},mouth:{k:'open',y:.745,w:.17}}},
/* コロモチ: おもちのように のびる、星をくわえた子 */
mochi({e,e2,c,c2,p,p2,path}){const W='#fff7e8',P='#ffc9bd',B='#b98cff',Y='#ffd23a';
  e([0,.44,0],[.52,.42,.46],W);e([0,.72,.02],[.42,.34,.38],W,{k:.16});c2([.24,.98,0],[.33,1.2,-.03],.12,.075,W,{k:.1,s:[0,.4]});p2([.32,1.18,0],[.1,.1,.12],B,{w:.04});
  c2([.42,.5,.14],[.58,.38,.24],.11,.08,W,{k:.09});e2([.24,.06,.16],[.17,.09,.2],W,{k:.06});c([0,.32,-.42],[.05,.42,-.66],.1,.05,W,{k:.1,s:[0,.7]});e([.07,.46,-.7],[.1,.1,.1],B,{k:.04,s:.8});
  p2([.33,.6,.36],[.1,.065,.14],P,{w:.06});p([0,1.04,.12],[.16,.09,.3],B,{w:.03});p([0,.92,.32],[.04,.06,.2],B);
  for(let i=0;i<5;i++){const a=i/5*6.283+1.571;c([0,.27,.5],[Math.cos(a)*.13,.27+Math.sin(a)*.13,.5],.06,.028,Y,{k:.03})}c2([.05,.31,.5],[.2,.36,.4],.055,.09,W,{k:.03});
  return{eye:{x:.17,y:.72,w:.17,h:.21,a:.25,iris:'#8b5be0',lite:'#ffd3f0'},mouth:{k:'cat',y:.56,w:.24}}},
/* ホムラビ: 耳が炎になる、熱い足わざのうさぎ */
rabbit({e,e2,c,c2,p,p2,path}){const K='#4a2433',O='#ff6a2b',Y='#ffcf45',C='#ffe6cf';
  e([0,.62,0],[.23,.28,.2],K);e([0,.8,.08],[.2,.14,.16],C,{k:.06});e([0,1.1,.06],[.31,.28,.29],K,{k:.05});p([0,1.0,.3],[.21,.16,.2],C,{w:.02});e([0,1.02,.29],[.12,.09,.1],C);
  path([[.13,1.3,0],[.22,1.62,-.05],[.42,1.86,-.16]],.095,.06,K,{s:.6},1);c2([.4,1.84,-.15],[.62,2.02,-.26],.1,.015,O,{k:.05,g:1,s:[.6,1.2]});c2([.42,1.86,-.15],[.52,1.95,-.2],.055,.01,Y,{k:.01,g:1,s:[.6,1]});p2([.22,1.58,.05],[.045,.22,.1],O,{r:[0,0,-.4],w:.02});
  c2([.2,.76,.04],[.36,.56,.18],.065,.06,K,{k:.05});e2([.39,.5,.23],[.09,.085,.09],O,{k:.02});
  c2([.16,.46,0],[.27,.3,.12],.15,.11,K,{k:.07});c2([.27,.3,.1],[.25,.1,.02],.09,.07,K,{k:.05});e2([.25,.07,.12],[.12,.075,.24],O,{k:.03});p2([.25,.05,.32],[.14,.05,.08],Y,{w:.02});
  c([0,.5,-.2],[0,.62,-.36],.09,.07,O,{g:1,s:[.2,.6]});c([0,.62,-.36],[0,.86,-.42],.08,.01,Y,{g:1,k:.04,s:[.6,1]});p([0,1.28,.24],[.05,.14,.2],O);p2([.09,1.33,.2],[.03,.09,.2],O,{r:[0,0,-.4]});p([0,1.06,.45],[.035,.025,.06],O);p([0,.6,.2],[.03,.2,.1],O,{r:[0,0,.6]});
  return{eye:{x:.155,y:1.13,w:.2,h:.22,a:.34,st:'cool',iris:'#ff7a1f',lite:'#ffe07a'},mouth:{k:'fang',y:.95,w:.2}}},
/* アワペン: あわのえりまきをした、波のりペンギン */
pen({e,e2,c,c2,p,p2,path}){const T='#1f8f9c',D='#125a72',W='#fbfdf6',O='#ff8a5c',A='#b9f3f2';
  e([0,.46,0],[.34,.42,.32],T);e([0,1.04,.03],[.33,.31,.31],T,{k:.06});p([0,.42,.26],[.25,.34,.2],W,{w:.015});p2([.12,1.0,.28],[.15,.17,.16],W,{w:.015});p([0,.92,.3],[.14,.09,.16],W,{w:.015});
  e([0,.965,.37],[.1,.055,.13],O,{k:.01});path([[0,1.3,.04],[0,1.5,-.02],[.02,1.6,-.18],[.03,1.54,-.33]],.12,.03,D,{k:.07,s:.5});path([[.08,1.27,0],[.15,1.4,-.1],[.17,1.38,-.24]],.07,.02,D,{k:.05,s:.4},1);
  for(let i=0;i<11;i++){const a=i/11*6.283,r=.27;e([Math.sin(a)*r,.77+Math.cos(i*2.3)*.02,Math.cos(a)*r*.95+.02],[.09+.025*Math.sin(i*4),.085,.09],i%3?A:W,{k:.02,s:.06})}
  c2([.32,.66,0],[.56,.4,.06],.1,.05,T,{k:.05,s:[0,.4]});p2([.56,.4,.05],[.12,.12,.14],D,{w:.05});e2([.16,.05,.14],[.13,.06,.19],O,{k:.02});c([0,.2,-.28],[0,.13,-.5],.12,.05,D,{k:.06,s:[0,.5]});p2([.25,.9,.28],[.06,.04,.12],'#ffb7a8',{w:.05});p([0,1.24,.2],[.05,.1,.2],A);
  return{eye:{x:.145,y:1.07,w:.17,h:.21,a:.32,iris:'#0f8a94',lite:'#a6fff0'}}},
/* キノポン: かさの下がランプのように光る、森の案内役 */
mush({e,e2,c,c2,p,p2,path}){const C='#2f9a6a',D='#1c6a58',W='#fff3d9',Y='#ffe27a',S='#c8f29a';
  e([0,.4,0],[.29,.36,.27],W);e([0,.72,.04],[.31,.27,.28],W,{k:.1});e([0,1.08,0],[.62,.3,.6],C,{k:.04});e([.04,1.3,-.03],[.36,.24,.34],C,{k:.12});c([.06,1.44,-.04],[.18,1.66,-.08],.12,.03,C,{k:.1,s:[0,.3]});p([0,.9,0],[.6,.085,.6],Y,{w:.03,g:.6});
  p([-.2,1.3,.3],[.13,.11,.2],S,{w:.012});p([.27,1.2,.36],[.1,.09,.2],S,{w:.012});p([-.47,1.12,.1],[.12,.1,.15],S,{w:.012});p([.06,1.46,.24],[.07,.06,.15],S,{w:.012});p([.5,1.14,-.06],[.1,.09,.2],S,{w:.012});p([-.1,1.4,-.3],[.13,.1,.2],S);p([0,1.09,.56],[.075,.06,.12],S);
  c2([.24,.5,.06],[.42,.34,.16],.07,.075,W,{k:.05});e2([.13,.05,.08],[.13,.075,.17],D,{k:.02});path([[-.42,.36,.2],[-.44,.62,.24],[-.42,.8,.26]],.028,.024,'#8a5a35',{k:.01});e([-.42,.24,.22],[.085,.1,.085],Y,{k:.01,g:1});e([-.42,.35,.22],[.06,.03,.06],D,{k:.01});
  p([0,.36,.26],[.06,.06,.1],D);p([0,.22,.26],[.05,.05,.1],D);p2([.2,.65,.28],[.065,.04,.1],'#ffb09a',{w:.05});path([[.2,.2,-.2],[0,.3,-.3],[-.2,.2,-.2]],.05,.05,D);
  return{eye:{x:.135,y:.74,w:.15,h:.2,a:.3,iris:'#2c9a62',lite:'#e6ff9a'},mouth:{k:'open',y:.6,w:.17}}},
/* ホシヒツジ: 毛の中に夜空をしまっている、ゆめのひつじ */
sheep({e,e2,c,c2,p,p2,path}){const N='#3c3a86',V='#6f62c9',F='#ffe3cf',Y='#ffe07a',H='#f2b75a';
  e([0,.52,-.08],[.42,.34,.44],N);for(let i=0;i<16;i++){const y=1-(i+.5)/8,r=Math.sqrt(1-y*y),a=i*2.4;e([Math.sin(a)*r*.36,.54+y*.27,-.1+Math.cos(a)*r*.4],[.17,.16,.17],y>.1?V:N,{k:.05})}
  e([0,.86,.32],[.25,.25,.23],F,{k:.03});for(const[x,y,z,r]of[[0,1.1,.26,.15],[-.15,1.05,.24,.13],[.15,1.05,.24,.13],[0,1.04,.42,.1]])e([x,y,z],[r,r*.85,r],V,{k:.04});
  path([[.2,1.02,.22],[.4,1.1,.16],[.5,.94,.22],[.4,.82,.32],[.34,.92,.4]],.08,.03,H,{k:.03},1);c2([.22,.86,.24],[.4,.74,.24],.06,.035,F,{k:.03,s:[0,.5]});
  c2([.2,.26,.16],[.21,.08,.2],.07,.075,F,{k:.03});c2([.2,.26,-.34],[.21,.08,-.36],.07,.075,F,{k:.03});e2([.21,.045,.22],[.085,.05,.1],N,{k:.02});e2([.21,.045,-.34],[.085,.05,.1],N,{k:.02});
  for(const[x,y,z]of[[.36,.62,.1],[-.4,.5,-.05],[-.28,.76,-.02],[.2,.84,-.1],[.42,.46,-.25],[-.36,.68,-.3],[.3,.72,-.34],[0,.88,-.3],[-.2,.4,.28]])e([x*1.14,(y-.54)*1.12+.55,(z+.1)*1.12-.1],[.034,.034,.034],Y,{k:.004,g:1});
  c([0,.6,-.5],[0,.7,-.68],.09,.07,V,{s:[0,.5]});for(let i=0;i<5;i++){const a=i/5*6.283+1.571;c([0,.8,-.74],[Math.cos(a)*.13,.8+Math.sin(a)*.13,-.74],.05,.02,Y,{k:.02,g:1,s:.7})}p2([.16,.79,.5],[.05,.035,.1],'#ff9fae',{w:.05});p([0,.83,.55],[.03,.02,.05],N);
  return{eye:{x:.115,y:.9,z:.32,w:.135,h:.17,a:.42,iris:'#7a62e8',lite:'#ffd8f4'},mouth:{k:'cat',y:.77,w:.17}}},
/* カグドラ: 祭りの火をまとって空をまう竜 */
dragon({e,e2,c,c2,p,p2,path}){const R='#d8322c',D='#8c1a2a',G='#ffc845',W='#fff3dc',O='#ff7a2b';
  path([[0,.16,-.1],[.42,.14,-.2],[.46,.18,.25],[0,.18,.4],[-.44,.24,.2],[-.4,.42,-.22],[0,.56,-.26],[.12,.84,-.06],[0,1.12,.06]],.13,.19,R,{k:.05,n:26});path([[0,.16,-.1],[-.32,.16,-.42],[-.3,.42,-.7],[-.08,.62,-.78]],.12,.03,R,{k:.05,s:.7});
  for(const[x,y,z,X,Y,Z]of[[-.1,.6,-.76,.1,.94,-.82],[-.12,.56,-.76,-.3,.82,-.84],[-.08,.56,-.78,.22,.66,-.88]])c([x,y,z],[X,Y,Z],.08,.01,O,{k:.04,g:1,s:[.7,1.1]});
  e([0,1.3,.12],[.29,.24,.28],R,{k:.07});e([0,1.2,.36],[.17,.12,.18],R,{k:.07});p([0,1.12,.38],[.19,.075,.26],W,{w:.02});p([0,.9,.12],[.13,.32,.16],G,{w:.02});for(const y of[.78,.88,.98])p([0,y,.16],[.16,.012,.2],D);p([.1,.3,.52],[.6,.05,.14],G,{w:.02});
  path([[.14,1.48,0],[.22,1.72,-.08],[.2,1.9,-.02]],.055,.03,G,{k:.03},1);c2([.22,1.68,-.07],[.4,1.8,-.14],.04,.015,G,{k:.02});
  for(const[x,y,z,X,Y,Z,r]of[[0,1.44,-.06,0,1.6,-.42,.13],[.16,1.36,-.08,.3,1.44,-.44,.12],[.24,1.24,-.02,.44,1.14,-.34,.11],[.16,1.1,-.08,.3,.92,-.32,.1]])(x?c2:c)([x,y,z],[X,Y,Z],r,.015,W,{k:.05,s:[0,.4]});
  path([[.12,1.19,.48],[.3,1.14,.56],[.42,1.24,.58],[.54,1.2,.54]],.032,.022,G,{k:.01,s:.6},1);c2([.1,.86,.02],[.34,.76,.2],.06,.05,R,{k:.05});e2([.38,.74,.24],[.075,.06,.075],G,{k:.02});
  e([.4,.92,.3],[.12,.12,.12],O,{k:.004,g:1,s:.1});p([.4,.95,.4],[.06,.06,.06],'#fff0a0',{w:.05,g:1});p2([.06,1.27,.52],[.02,.018,.05],D);for(let i=0;i<4;i++)e([[.1,.3,.05,-.2][i],[1.0,.74,.66,.62][i]-.02,-.2-.05*i],[.05,.1,.07],G,{k:.03});
  return{cell:.032,eye:{x:.16,y:1.36,z:.1,w:.2,h:.21,a:.42,st:'cool',iris:'#ffae1f',lite:'#fff3a0'},mouth:{k:'fang',y:1.13,w:.24}}},
/* ナミクジ: 背中に波を立てて空を泳ぐ、大きなくじら */
whale({e,e2,c,c2,p,p2,path}){const B='#2b62d9',N='#173a94',W='#f2fbff',A='#7fe3ee',C='#ff9f86';
  e([0,.78,.02],[.56,.47,.6],B);e([0,.8,-.4],[.36,.32,.4],B,{k:.2});path([[0,.78,-.62],[0,.88,-.92],[0,1.12,-1.08]],.22,.09,B,{k:.1,s:.6});c2([.02,1.12,-1.08],[.4,1.32,-1.1],.11,.03,A,{k:.06,s:[.6,1]});
  p([0,.5,.16],[.5,.27,.62],W,{w:.02});for(const x of[.09,.22,.34])p2([x,.44,.35],[.014,.25,.6],'#b7d9ee',{w:.015});
  path([[0,1.1,.3],[0,1.42,.12],[0,1.62,.26],[0,1.52,.44]],.17,.04,A,{k:.1,s:.35});path([[0,1.14,-.05],[0,1.38,-.24],[0,1.52,-.12],[0,1.42,.02]],.13,.03,A,{k:.08,s:.35});e([0,1.52,.48],[.07,.06,.06],W,{k:.03,s:.35});e([0,1.42,.05],[.05,.05,.05],W,{k:.03,s:.35});p([0,1.18,.1],[.12,.14,.5],A,{w:.05});
  path([[.44,.62,.12],[.74,.46,.1],[.98,.6,-.02]],.15,.04,N,{k:.08,s:.7},1);p2([.95,.58,0],[.13,.12,.14],A,{w:.05});
  for(const[x,y,z]of[[.44,1.02,-.1],[.36,1.1,-.22],[.52,.92,-.2],[.3,1.14,.1]])p2([x,y,z],[.045,.045,.07],W);for(let i=0;i<5;i++){const t=i*1.257;c([.3,1.17,.3],[.3+Math.cos(t)*.1+Math.sin(t)*.012,1.17+Math.sin(t)*.095,.3-Math.cos(t)*.055+Math.sin(t)*-.05],.042,.02,C,{k:.02})}p2([.42,.72,.42],[.08,.05,.12],'#ff9fb8',{w:.06});
  return{eye:{x:.33,y:.86,w:.18,h:.23,a:.62,iris:'#3aa0e8',lite:'#c8fff6'},mouth:{k:'open',y:.66,w:.44}}},
/* モリオウ: 角に四季の実をつける、森の若き王 */
deer({e,e2,c,c2,p,p2,path}){const G='#2d7f63',D='#16463f',C='#fff1d2',Y='#e9b949',L='#8ed35a',P='#ff8fa8';
  e([0,.62,-.14],[.27,.25,.36],G);path([[0,.72,.08],[0,.9,.16],[0,1.04,.18]],.22,.2,G);e([0,1.2,.2],[.34,.31,.31],G,{k:.06});e([0,1.1,.4],[.19,.14,.17],C,{k:.07});p([0,1.08,.4],[.22,.14,.25],C);
  for(const[x,y,z,X,Y2,Z,r]of[[0,.9,.3,0,.5,.4,.14],[.13,.92,.24,.2,.56,.32,.13],[.2,.96,.1,.3,.66,.14,.12]])(x?c2:c)([x,y,z],[X,Y2,Z],r,.025,C,{k:.04,s:[0,.15]});
  for(const z of[.12,-.36]){c2([.16,.48,z],[.18,.26,z],.11,.075,G,{k:.05});c2([.18,.26,z],[.18,.09,z+.02],.07,.07,C,{k:.03});e2([.18,.055,z+.04],[.085,.06,.1],Y,{k:.02})}
  path([[.12,1.44,.14],[.24,1.62,.08],[.46,1.72,.06],[.56,1.9,.08]],.055,.035,Y,{k:.03},1);c2([.26,1.64,.08],[.22,1.86,.1],.042,.03,Y,{k:.03});c2([.42,1.7,.06],[.64,1.66,.04],.04,.028,Y,{k:.03});
  for(const[x,y,z,X,Y2]of[[.56,1.86,.1,.52,2.14],[.56,1.88,.1,.72,2.08],[.22,1.82,.12,.14,2.06],[.22,1.82,.12,.31,2.04],[.62,1.66,.06,.84,1.76],[.62,1.66,.06,.82,1.58]])c2([x+(X-x)*.35,y+(Y2-y)*.35,z],[X,Y2,z+.03],.075,.015,L,{k:.03,s:[.1,.5]});
  e2([.42,1.6,.08],[.065,.075,.065],'#ffd23a',{k:.01,g:.8,s:.3});e2([.4,1.82,.12],[.055,.055,.055],P,{k:.01,s:.3});
  c2([.26,1.3,.12],[.54,1.3,.02],.085,.025,G,{k:.05,s:[0,.4]});p2([.42,1.3,.1],[.1,.035,.09],'#ffc9a8',{w:.03});c([0,.72,-.46],[0,.84,-.62],.11,.035,C,{k:.05,s:[0,.6]});
  for(const[y,z,r]of[[.72,-.1,.06],[.62,-.24,.05],[.74,-.32,.045]])p2([.25,y,z],[.1,r*.6,r],L);p([0,1.38,.4],[.05,.1,.2],Y);p2([.085,1.34,.42],[.03,.05,.2],Y,{r:[0,0,-.6]});p([0,1.175,.58],[.055,.035,.07],D);p2([.22,1.07,.36],[.07,.045,.1],'#ffb59a',{w:.05});
  return{eye:{x:.175,y:1.2,z:.16,w:.165,h:.19,a:.4,st:'cool',iris:'#e2a52a',lite:'#fff2a8'},mouth:{k:'smile',y:1.075,w:.18}}},
/* ツキミミ: 三日月にのって夜をとびはねる、月の子 */
moon({e,e2,c,c2,p,p2,path}){const L='#cbb8ff',V='#6b4fc4',W='#fff8ef',Y='#ffdf6b',K='#2f2768';
  path([[-.62,.62,.1],[-.42,.24,.12],[0,.08,.12],[.42,.24,.12],[.62,.62,.1]],.05,.05,Y,{k:.16,g:.75});e([0,.17,.1],[.36,.14,.16],Y,{k:.12,g:.75});e([0,.48,0],[.24,.24,.22],W,{k:.03});e([0,.88,.03],[.33,.29,.3],W,{k:.06});p([0,1.1,-.12],[.4,.26,.32],L,{w:.02});
  path([[.13,1.1,-.02],[.24,1.44,-.06],[.5,1.6,-.1],[.72,1.38,-.08]],.105,.06,L,{k:.05,s:.7},1);p2([.72,1.4,-.08],[.15,.15,.15],V,{w:.08});path([[.17,1.2,.07],[.27,1.45,.03],[.48,1.55,-.02]],.03,.03,V,{k:.004,s:.5},1);
  c2([.18,.58,.08],[.3,.44,.22],.07,.065,W,{k:.05});e2([.16,.32,.2],[.1,.08,.14],V,{k:.03});for(let i=0;i<9;i++){const a=i/9*6.283;e([Math.sin(a)*.2,.66,Math.cos(a)*.2],[.085,.065,.085],L,{k:.03})}
  path([[.14,.56,-.18],[.42,.74,-.36],[.7,.92,-.34]],.07,.02,V,{k:.05,s:.9},1);path([[.14,.5,-.18],[.44,.54,-.38],[.7,.62,-.4]],.06,.02,L,{k:.05,s:.9},1);e([0,.46,-.26],[.13,.13,.12],L,{k:.03,s:.2});
  path([[.085,1.18,.24],[.0,1.1,.3],[-.085,1.18,.24]],.026,.026,Y,{k:.004,g:1});p2([.2,.8,.28],[.06,.04,.1],'#ff9fc6',{w:.05});p([0,.86,.35],[.025,.018,.05],K);
  return{cell:.032,eye:{x:.135,y:.91,w:.145,h:.185,a:.26,iris:'#8a4fe0',lite:'#ffe28a'},mouth:{k:'cat',y:.79,w:.13}}},
/* ---- ボス ---- */
/* マグマ大王ボルガン: 火山がそのまま歩きだした巨人 */
golem({e,e2,c,c2,p,p2,path}){const K='#54424c',D='#33262f',L='#ff6a1a',Y='#ffd84a';
  e([0,.92,-.04],[.6,.52,.46],K);c([0,1.2,-.08],[0,1.78,-.14],.56,.27,K,{k:.12});e([0,1.86,-.14],[.24,.09,.24],L,{k:.03,g:1});for(const[x,z,h,r]of[[0,-.14,.44,.15],[-.13,-.08,.28,.1],[.14,-.2,.32,.1]])c([x,1.86,z],[x*1.6,1.88+h,z],r,.012,x?L:Y,{k:.05,g:1,s:[0,.9]});
  e([0,1.24,.3],[.36,.27,.26],K,{k:.1});c2([.05,1.38,.52],[.34,1.52,.38],.075,.06,D,{k:.03});e([0,1.02,.4],[.3,.13,.22],D,{k:.06});
  e2([.72,1.3,-.02],[.32,.29,.3],K,{k:.04});for(const[x,y,z]of[[.66,1.6,-.04],[.86,1.52,-.06],[.76,1.52,.16]])c2([x,y-.08,z],[x*1.05,y+.1,z],.085,.03,D,{k:.03});c2([.82,1.1,.06],[.92,.76,.26],.16,.2,K,{k:.06});e2([.94,.56,.34],[.27,.25,.27],D,{k:.05});for(const[x,z]of[[.8,.56],[.95,.6],[1.09,.52]])e2([x,.48,z],[.08,.1,.08],D,{k:.03});
  c2([.3,.56,0],[.36,.2,.06],.23,.22,K,{k:.08});e2([.38,.12,.14],[.25,.14,.3],D,{k:.05});
  for(const[a,b,r]of[[[0,1.0,.6],[0,.74,.62],.035],[[0,.86,.6],[.24,.72,.6],.03],[[0,.8,.6],[-.26,.92,.6],.03],[[.24,.72,.6],[.36,.84,.6],.024],[[-.26,.92,.6],[-.38,.8,.6],.024]])e(a.map((v,i)=>(v+b[i])/2),[0.001,.001,.001],L,{k:0});
  p([0,.82,.5],[.05,.22,.4],L,{w:.03,g:1});p([.17,.76,.5],[.17,.035,.4],L,{r:[0,0,-.45],w:.03,g:1});p([-.17,.9,.5],[.17,.035,.4],L,{r:[0,0,-.4],w:.03,g:1});p([.3,.66,.4],[.03,.12,.4],Y,{r:[0,0,.3],w:.03,g:1});p2([.78,1.22,.3],[.035,.2,.2],L,{r:[0,0,.4],w:.03,g:1});p2([.96,.6,.56],[.18,.03,.2],L,{r:[0,0,.3],w:.03,g:1});p2([.4,1.62,.14],[.03,.2,.3],L,{r:[0,0,.35],w:.03,g:1});p([.05,1.66,.2],[.035,.2,.3],Y,{r:[0,0,-.15],w:.03,g:1});p2([.38,.2,.38],[.15,.03,.2],L,{w:.03,g:1});
  return{cell:.036,eye:{x:.17,y:1.32,w:.24,h:.24,a:.22,st:'boss',iris:'#ffd23a',line:'#24121a'},mouth:{k:'jag',y:1.07,w:.4,line:'#2a0f12'}}},
/* 深海女王メデューラ: 光のドレスをまとったクラゲの女王 */
jelly({e,e2,c,c2,p,p2,path}){const V='#5a35b8',P='#b06cf0',A='#74f2ff',N='#28145e',K='#ff8fd0';
  e([0,1.68,-.08],[.7,.46,.62],V);e([0,1.47,-.06],[.74,.17,.66],P,{k:.08});for(let i=0;i<14;i++){const a=i/14*6.283;e([Math.sin(a)*.69,1.4,Math.cos(a)*.6-.06],[.1,.1,.1],i%2?A:K,{k:.05,g:i%2?.6:0})}
  e([0,1.1,.1],[.42,.36,.37],'#f3e8ff',{k:.02});c([0,.86,0],[0,.36,-.02],.24,.38,P,{k:.08});c([0,.4,-.02],[0,.16,-.02],.4,.5,N,{k:.08});for(let i=0;i<12;i++){const a=i/12*6.283;e([Math.sin(a)*.5,.14,Math.cos(a)*.5-.02],[.12,.12,.12],i%2?V:P,{k:.06})}
  for(let i=0;i<4;i++){const s=.52+i*.05,z=.3-i*.24;path([[.46,1.32,z],[.74+i*.05,.94,z+.05],[.7,.5,z+.1],[.98,.24+i*.1,z+.12]],.085,.03,i%2?P:V,{k:.05,s:.9},1);e2([.98,.24+i*.1,z+.12],[.06,.06,.06],A,{k:.02,g:1,s:.9})}
  for(const[x,h,r]of[[0,.36,.07],[.2,.27,.06],[.38,.16,.05]])(x?c2:c)([x,2.04-x*.28,.06],[x*1.35,2.1-x*.2+h,.06],r,.026,'#ffd76a',{k:.03});e([0,2.15,.13],[.075,.09,.05],K,{k:.01,g:.8});
  for(const[x,y,z,r]of[[.34,1.8,.38,.085],[.5,1.66,.36,.06],[.17,1.93,.4,.055],[.56,1.74,.06,.08]])p2([x,y,z],[r,r,.2],A,{w:.03,g:1});p([0,1.74,.5],[.1,.13,.2],K,{w:.03,g:.7});p([0,.5,.4],[.045,.17,.2],A,{w:.02,g:.7});p2([.13,.46,.4],[.03,.12,.2],A,{w:.02,g:.7});p2([.26,1.0,.4],[.06,.04,.1],K,{w:.05});
  return{cell:.036,eye:{x:.175,y:1.12,w:.27,h:.25,a:.32,st:'boss',iris:'#74f2ff',line:'#28145e'},mouth:{k:'fang',y:.92,w:.24}}},
/* 古樹の王ジュモン: 千年生きた木の王。ひげは苔 */
tree({e,e2,c,c2,p,p2,path}){const T='#80532f',D='#553420',G='#2c8a4a',L='#5cba4e',M='#b7d86a',Y='#ffcf4a';
  path([[0,.2,0],[0,.7,-.02],[0,1.2,0],[0,1.6,-.04]],.44,.34,T,{k:.1});for(let i=0;i<7;i++){const a=i/7*6.283+.4;path([[Math.sin(a)*.26,.3,Math.cos(a)*.26],[Math.sin(a)*.56,.12,Math.cos(a)*.56],[Math.sin(a)*.82,.05,Math.cos(a)*.78]],.17,.05,i%2?T:D,{k:.1})}
  for(const[x,y,z,r,q]of[[0,2.1,-.1,.5,G],[-.5,1.92,-.06,.38,G],[.5,1.92,-.06,.38,G],[-.26,2.0,.26,.32,L],[.28,2.02,.24,.33,L],[0,1.94,-.5,.38,G],[0,2.36,.02,.32,L],[-.74,1.74,.02,.24,L],[.74,1.74,.02,.24,L]])e([x,y,z],[r,r*.8,r],q,{k:.07,s:.1});
  path([[.34,1.24,.02],[.66,1.1,.1],[.88,1.3,.24],[.98,1.56,.3]],.13,.06,T,{k:.07},1);for(const[x,y,z]of[[1.12,1.76,.32],[.94,1.8,.36],[.84,1.66,.4]])c2([.96,1.54,.3],[x,y,z],.05,.02,T,{k:.03});e2([1.02,1.44,.2],[.14,.12,.13],L,{k:.03,s:.2});
  c2([.06,1.36,.36],[.3,1.48,.3],.07,.05,D,{k:.04});c([0,1.24,.36],[0,1.1,.5],.08,.075,T,{k:.05});for(const[x,y,z,X,Y2,Z,r]of[[0,.9,.36,0,.42,.52,.15],[.14,.92,.34,.2,.5,.46,.13],[.26,1.0,.24,.33,.64,.36,.11]])(x?c2:c)([x,y,z],[X,Y2,Z],r,.03,M,{k:.05,s:[0,.2]});
  for(const[x,h]of[[0,.36],[.17,.28],[.32,.2]])(x?c2:c)([x,2.5-x*.5,.1],[x*1.4,2.56-x*.45+h,.1],.075,.03,Y,{k:.03});for(const[x,y,z]of[[-.42,2.02,.4],[.5,2.0,.34],[.08,2.18,.5],[-.7,1.68,.24],[.72,1.8,.24]])e([x,y,z],[.085,.085,.085],'#ff5a6a',{k:.01});p2([.24,.66,.3],[.02,.3,.3],D,{w:.02});p2([.34,.5,.2],[.02,.3,.3],D,{w:.02});
  return{cell:.036,eye:{x:.165,y:1.28,w:.24,h:.23,a:.3,st:'boss',iris:'#c9ff5a',line:'#2c160a'},mouth:{k:'jag',y:.98,w:.3,line:'#2c160a'}}},
/* くらやみ魔王ノクス: 星を食べる夜のマントの王 */
dark({e,e2,c,c2,p,p2,path}){const K='#2a2152',N='#171131',V='#6a4bd8',R='#ff3f6e',W='#efe9ff',Y='#ffce4a';
  c([0,1.3,-.02],[0,.3,-.04],.3,.62,K,{k:.1});for(let i=0;i<11;i++){const a=i/11*6.283;c([Math.sin(a)*.5,.34,Math.cos(a)*.5-.04],[Math.sin(a)*.72,.06,Math.cos(a)*.7-.04],.16,.03,i%2?K:N,{k:.07,s:[0,.3]})}p([0,.72,.44],[.2,.6,.3],V,{w:.05});for(const[x,y]of[[-.06,.92],[.07,.76],[-.03,.6],[.09,.5],[-.1,.45],[.02,1.04]])p([x,y,.55],[.028,.028,.2],Y,{w:.02,g:1});
  path([[.18,1.4,-.12],[.5,1.72,-.26],[.86,1.8,-.34],[1.12,1.5,-.36]],.1,.03,N,{k:.06,s:.4},1);for(const[X,Y2]of[[.98,1.02],[.72,.86],[.48,.9]])path([[.62,1.7,-.3],[X*.95,1.4,-.36],[X,Y2,-.36]],.12,.03,V,{k:.1,s:.5},1);
  e([0,1.66,.06],[.4,.36,.36],N,{k:.05});p([0,1.58,.34],[.32,.24,.24],W,{w:.02});p([0,1.86,.36],[.1,.14,.3],N,{w:.02});
  path([[.26,1.86,0],[.52,2.1,-.04],[.5,2.42,.04],[.3,2.52,.1]],.11,.025,W,{k:.05},1);p2([.34,2.5,.08],[.14,.12,.16],R,{w:.1,g:.6});for(const[x,h]of[[0,.24],[.13,.17]])(x?c2:c)([x,2.0,.12],[x*1.3,2.02+h,.14],.065,.028,Y,{k:.02});e([0,2.02,.24],[.05,.06,.04],R,{k:.01,g:1});
  for(const i of[0,1,2,3])c2([.86,1.06,.42],[.8+i*.09,1.26-Math.abs(i-1.5)*.04,.48],.1,.03,V,{k:.03,s:.25});e2([.86,1.0,.4],[.18,.15,.15],V,{k:.05,s:.25});e2([.88,1.44,.5],[.1,.1,.1],R,{k:.004,g:1,s:.3});c2([.3,1.3,.06],[.6,1.42,-.02],.17,.03,Y,{k:.03});
  return{cell:.036,eye:{x:.165,y:1.63,w:.26,h:.25,a:.28,st:'boss',iris:'#ff3f6e',line:'#171131'},mouth:{k:'fang',y:1.45,w:.25}}}};
/* ---- 冒険でだけ仲間になる限定キャラ(ボスの本当の姿) ---- */
Object.assign(MODELS,{
/* ポコガン: ボルガンの本当の姿。頭の火口で焼きいもが焼ける、岩の赤ちゃん */
poco({e,e2,c,c2,p,p2,path}){const K='#8a6a66',D='#5e444a',L='#ff7a2a',Y='#ffd84a',C='#ffe0c0';
  e([0,.52,0],[.5,.46,.44],K);e([0,.9,-.02],[.4,.3,.36],K,{k:.14});c([0,1.08,-.02],[0,1.22,-.02],.25,.2,D,{k:.05});e([0,1.27,-.02],[.17,.05,.17],L,{k:.02,g:1});c([0,1.28,-.02],[.03,1.62,-.04],.13,.015,L,{k:.05,g:1,s:[.2,1.1]});c([0,1.28,.03],[.02,1.46,.03],.07,.012,Y,{k:.01,g:1,s:[.2,.9]});
  p([0,.62,.4],[.3,.25,.25],C,{w:.02});c2([.42,.6,.06],[.62,.42,.2],.12,.15,K,{k:.07});e2([.64,.38,.22],[.16,.15,.16],D,{k:.05});e2([.22,.09,.08],[.2,.12,.24],D,{k:.05});
  e2([.34,1.06,-.02],[.13,.11,.11],D,{k:.05});e2([.44,.86,-.1],[.1,.09,.1],D,{k:.05});p([0,.3,.4],[.03,.12,.2],L,{g:1,w:.02});p2([.1,.24,.4],[.09,.025,.2],L,{r:[0,0,.6],g:1,w:.02});p2([.46,.72,.16],[.03,.13,.2],L,{r:[0,0,.5],g:1,w:.02});p2([.25,.55,.4],[.075,.05,.14],'#ff9a7a',{w:.05});c([0,.4,-.4],[0,.5,-.58],.1,.06,D,{k:.05,s:[0,.4]});
  return{eye:{x:.17,y:.72,w:.19,h:.24,a:.3,iris:'#f2701e',lite:'#ffe07a'},mouth:{k:'open',y:.52,w:.2}}},
/* ルリネ: メデューラの本当の姿。海の光をあつめる、小さなクラゲの姫 */
ruri({e,e2,c,c2,p,p2,path}){const V='#7a6af0',P='#c8a8ff',A='#7ff2ff',W='#fbf4ff',K='#ff9fd4';
  e([0,1.14,-.03],[.48,.34,.45],V);e([0,.99,-.02],[.51,.12,.47],P,{k:.06});for(let i=0;i<12;i++){const a=i/12*6.283;e([Math.sin(a)*.47,.94,Math.cos(a)*.43-.02],[.075,.075,.075],i%2?A:K,{k:.04,g:i%2?.6:0})}
  e([0,.76,.05],[.33,.29,.3],W,{k:.03});c([0,.58,.02],[0,.24,0],.17,.32,P,{k:.08});for(let i=0;i<10;i++){const a=i/10*6.283;e([Math.sin(a)*.31,.16,Math.cos(a)*.31],[.095,.09,.095],i%2?W:P,{k:.04})}e([0,.12,0],[.28,.1,.28],V,{k:.05});
  path([[.3,.98,-.1],[.5,.76,-.12],[.44,.5,-.06],[.64,.3,-.02]],.075,.03,V,{k:.05,s:1},1);path([[.34,.98,.02],[.62,.84,.02],[.62,.6,.08],[.82,.48,.12]],.06,.03,P,{k:.05,s:1},1);e2([.65,.29,-.02],[.055,.055,.055],A,{k:.02,g:1,s:1});e2([.83,.48,.12],[.05,.05,.05],A,{k:.02,g:1,s:1});c2([.17,.5,.12],[.28,.38,.3],.055,.05,W,{k:.04});
  for(const[x,h,r]of[[0,.17,.05],[.12,.12,.042]])(x?c2:c)([x,1.42-x*.3,.06],[x*1.4,1.47-x*.2+h,.06],r,.024,'#ffd76a',{k:.02});e([0,1.47,.12],[.05,.06,.04],K,{k:.01,g:.8});p2([.24,1.24,.3],[.06,.06,.2],A,{w:.02,g:1});p2([.36,1.12,.24],[.04,.04,.2],A,{w:.02,g:1});p([0,1.2,.4],[.07,.09,.2],K,{w:.02});p2([.19,.68,.3],[.06,.04,.1],'#ff9fc0',{w:.05});p([0,.38,.3],[.03,.09,.2],A,{g:.7,w:.02});
  return{eye:{x:.14,y:.78,w:.16,h:.21,a:.3,iris:'#3aa0e8',lite:'#c8fff6'},mouth:{k:'smile',y:.63,w:.15}}},
/* コダモ: ジュモンの本当の姿。頭の若葉で天気がわかる、どんぐりの子 */
koda({e,e2,c,c2,p,p2,path}){const T='#c08a52',D='#8a5a35',G='#4fae4a',L='#a8e05a',C='#ffeecb';
  e([0,.44,0],[.4,.38,.36],T);e([0,.86,.02],[.42,.36,.38],T,{k:.1});p([0,.8,.36],[.33,.27,.22],C,{w:.02});e([0,1.08,-.02],[.46,.2,.42],D,{k:.02});for(let i=0;i<12;i++){const a=i/12*6.283;e([Math.sin(a)*.4,1.03,Math.cos(a)*.37-.02],[.09,.07,.09],D,{k:.04})}
  path([[0,1.24,0],[.02,1.4,-.01],[0,1.52,-.02]],.05,.035,G,{k:.03,s:.4});for(const s of[-1,1]){e([s*.2,1.6,-.02],[.22,.06,.13],L,{r:[0,0,s*.45],k:.03,s:.7});p([s*.2,1.62,-.02],[.2,.1,.018],G,{r:[0,0,s*.45]})}
  for(let i=0;i<9;i++){const a=i/9*6.283;e([Math.sin(a)*.3,.61,Math.cos(a)*.28+.01],[.11,.085,.1],i%2?L:G,{k:.04,s:.08})}e([.12,.48,.32],[.1,.14,.06],L,{k:.03,s:.4});
  c2([.32,.46,.06],[.5,.3,.2],.085,.08,D,{k:.05});e2([.52,.27,.22],[.09,.09,.09],D,{k:.03});e2([.18,.07,.08],[.15,.09,.2],D,{k:.04});p([0,.36,.34],[.16,.15,.14],C,{w:.02});e([.27,1.16,.24],[.055,.055,.055],'#ff5a6a',{k:.005});e([.18,1.19,.29],[.05,.05,.05],'#ff5a6a',{k:.005});p2([.26,.75,.34],[.07,.045,.12],'#ff9a7a',{w:.05});p([0,.8,.4],[.04,.03,.09],D);
  return{eye:{x:.165,y:.88,w:.17,h:.22,a:.3,iris:'#3f9a3c',lite:'#e6ff9a'},mouth:{k:'cat',y:.715,w:.18}}},
/* ヨルノ: ノクスの本当の姿。暗いところが苦手な、夜の国のちび王子 */
yoru({e,e2,c,c2,p,p2,path}){const K='#3a3178',N='#241c50',V='#8a6ae8',W='#f6f0ff',Y='#ffd84a',R='#ff6a94';
  c([0,.66,0],[0,.2,-.02],.22,.4,K,{k:.08});for(let i=0;i<9;i++){const a=i/9*6.283;c([Math.sin(a)*.32,.24,Math.cos(a)*.32-.02],[Math.sin(a)*.46,.05,Math.cos(a)*.45-.02],.11,.03,i%2?K:N,{k:.05,s:[0,.4]})}
  e([0,.98,.02],[.42,.37,.38],K,{k:.05});p([0,.92,.34],[.33,.25,.24],W,{w:.02});p([0,1.17,.36],[.075,.11,.3],K,{w:.015});c2([.24,1.22,-.02],[.36,1.44,-.02],.1,.02,W,{k:.03});p2([.35,1.43,-.02],[.07,.07,.08],R,{w:.05});
  for(const[x,h]of[[0,.16],[.09,.11]])(x?c2:c)([x,1.3,.06],[x*1.3,1.33+h,.07],.042,.02,Y,{k:.02});path([[.2,.7,-.2],[.46,.9,-.3],[.66,.84,-.32]],.07,.03,N,{k:.04,s:.8},1);c2([.44,.86,-.3],[.42,.6,-.3],.09,.03,V,{k:.08,s:.8});c2([.6,.82,-.32],[.6,.6,-.32],.07,.02,V,{k:.08,s:.9});
  for(let i=0;i<5;i++){const a=i/5*6.283+1.571;c([0,.5,.42],[Math.cos(a)*.15,.5+Math.sin(a)*.15,.42],.07,.03,Y,{k:.03,g:.8})}c2([.24,.62,.14],[.17,.46,.42],.07,.065,K,{k:.05});e2([.16,.45,.44],[.075,.07,.07],W,{k:.02});p2([.24,.84,.34],[.07,.045,.12],'#ff9fc0',{w:.05});p([.16,.3,.3],[.025,.025,.3],Y,{g:1,w:.02});p([-.2,.24,.3],[.022,.022,.3],Y,{g:1,w:.02});p([-.1,.36,.3],[.02,.02,.3],Y,{g:1,w:.02});p([.28,.2,.2],[.02,.02,.3],Y,{g:1,w:.02});
  return{eye:{x:.165,y:.96,w:.175,h:.22,a:.3,iris:'#8a4fe0',lite:'#ffb0d4'},mouth:{k:'fang',y:.8,w:.16}}},
/* ポポロン: 冒険を案内する、わたげの妖精。最後に仲間になる */
popo({e,e2,c,c2,p,p2,path}){const W='#fffdf2',F='#f1ecff',G='#5fbf52',L='#b6ec6a',Y='#ffd84a',O='#ff9a4a';
  e([0,.86,0],[.4,.38,.37],W,{k:.05});for(let i=0;i<26;i++){const y=1-(i+.5)/26*1.75,r=Math.sqrt(1-y*y),a=i*2.4,x=Math.sin(a)*r,z=Math.cos(a)*r;if(z>.45&&y<.62)continue;e([x*.42,.9+y*.4,z*.4-.02],[.13,.13,.13],i%3?W:F,{k:.05,s:.12})}
  p([0,.82,.36],[.27,.23,.24],'#fff3dc',{w:.03});path([[0,1.28,0],[.03,1.42,0],[.12,1.52,.02]],.035,.02,G,{k:.02,s:.4});for(let i=0;i<6;i++){const a=i*1.047;e([.14+Math.cos(a)*.085,1.56+Math.sin(a)*.085,.03],[.06,.06,.045],Y,{k:.02,s:.4})}e([.14,1.56,.06],[.055,.055,.05],O,{k:.01,s:.4});
  c([0,.5,0],[0,.24,0],.13,.19,L,{k:.05});for(let i=0;i<7;i++){const a=i/7*6.283;c([Math.sin(a)*.12,.42,Math.cos(a)*.12],[Math.sin(a)*.27,.16,Math.cos(a)*.27],.06,.025,G,{k:.03,s:[0,.3]})}
  e2([.42,.62,-.14],[.24,.09,.13],L,{r:[0,.3,.5],k:.02,s:.8});c2([.13,.42,.08],[.27,.36,.2],.045,.045,W,{k:.03});e2([.09,.05,.05],[.075,.05,.1],G,{k:.03});p2([.21,.75,.34],[.06,.04,.12],'#ffa9b8',{w:.05});p([0,.3,.2],[.045,.045,.1],Y);
  return{eye:{x:.135,y:.86,w:.145,h:.19,a:.28,iris:'#7a52d8',lite:'#ffd0f0'},mouth:{k:'open',y:.715,w:.14}}}});
/* ---- 幻のキャラ ----  g:2 を付けた部品には、動く夜空がうつる(engine.js の starry) */
/* アマトキ: 世界のはじまりから時を見てきた、星空の羽をもつ鳥 */
MODELS.toki=({e,e2,c,c2,p,p2,path})=>{const W='#fbf8ff',L='#d9d2ff',N='#3a3aa8',Y='#ffcf3a',A='#8ff4ff',P='#8a7cf0';
  e([0,.5,0],[.36,.42,.34],W);e([0,1.02,.03],[.41,.36,.37],W,{k:.08});p([0,1.34,-.1],[.36,.2,.42],N,{g:2,w:.02});p([0,1.24,.3],[.07,.14,.2],N,{g:2,w:.015});
  for(let i=0;i<11;i++){const a=(i/10-.5)*4.2;c([Math.sin(a)*.24,.77,Math.cos(a)*.22],[Math.sin(a)*.37,.62+(i%2)*.05,Math.cos(a)*.35],.085,.03,i%2?L:W,{k:.03,s:[0,.1]})}
  c2([.24,1.26,-.02],[.46,1.62,-.18],.1,.018,N,{k:.06,g:2,s:[.1,.5]});c2([.32,1.16,-.08],[.58,1.36,-.26],.07,.015,Y,{k:.04,s:[.1,.5]});
  c([0,1.34,.14],[0,1.62,.1],.045,.018,Y,{k:.02});c2([.1,1.33,.13],[.17,1.52,.09],.038,.015,Y,{k:.02});e([0,1.66,.1],[.06,.075,.05],A,{k:.004,g:1});
  e([0,.95,.4],[.055,.045,.06],Y,{k:.01});c([0,.95,.42],[0,.87,.49],.038,.012,Y,{k:.02});p2([.24,.93,.32],[.075,.045,.12],'#ffa6cc',{w:.05});
  for(const[X,Y1,Z,r]of[[.86,1.4,-.32,.105],[1.02,1.16,-.32,.11],[1.04,.88,-.3,.1],[.92,.63,-.26,.09],[.72,.45,-.2,.075]]){const m=[.3+(X-.3)*.42,.74+(Y1-.74)*.36,-.1+(Z+.1)*.5];c2([.28,.74,-.1],m,.1,r*.95,W,{k:.05,s:[0,.25]});c2(m,[X,Y1,Z],r,.066,N,{k:.014,g:2,s:[.25,.8]});e2([X*1.05,Y1+(Y1-.8)*.07,Z],[.05,.05,.045],Y,{k:.012,g:.9,s:.8})}
  path([[.2,.78,-.02],[.34,.84,-.02],[.44,.8,-.06]],.05,.05,Y,{k:.02},1);
  for(const x of[-1,0,1]){c([x*.08,.32,-.3],[x*.26,.2,-.62],.08,.1,L,{k:.05,s:[0,.3]});c([x*.26,.2,-.62],[x*.46,.3-Math.abs(x)*.05,-.95],.1,.06,N,{k:.03,g:2,s:[.3,.8]})}
  e([0,.58,.34],[.085,.085,.045],Y,{k:.01});e([0,.58,.375],[.05,.05,.035],A,{k:.004,g:1});e2([.15,.06,.08],[.11,.065,.15],Y,{k:.04});
  path(Array.from({length:17},(_,i)=>{const a=i/16*6.283;return[Math.sin(a)*.6,1.1+Math.cos(a)*.6,-.42]}),.036,.036,Y,{k:.004,g:.6,n:40});for(let i=0;i<12;i++){const a=i/12*6.283,b=i%3?.055:.085;e([Math.sin(a)*.6,1.1+Math.cos(a)*.6,-.42],[b,b,b],i%3?Y:A,{k:.004,g:i%3?.6:1})}
  return{cell:.03,eye:{x:.165,y:1.04,w:.185,h:.235,a:.32,iris:'#4a4af0',lite:'#8ffcff'}}};
/* アマノトキワ: 時計の光輪と、六枚の銀河の翼をひろげた姿 */
const MYTHFORM={toki:{neck:.76,leg:1.34,head:.9,col:{'#8a7cf0':'#6a5af0'},eye:{st:'cool',iris:'#5a3af0'},add({e,e2,c,c2,p,p2,path}){const W='#fbf8ff',N='#3a3aa8',Y='#ffcf3a',A='#8ff4ff',K='#ffa8e4';
  for(const[X,Y1,Z,r]of[[.98,1.74,-.4,.1],[1.24,1.5,-.42,.11],[1.36,1.2,-.42,.11],[1.32,.9,-.4,.1]]){const m=[.3+(X-.3)*.46,.78+(Y1-.78)*.4,-.14+(Z+.14)*.5];c2([.24,.76,-.14],m,.09,r*.95,W,{k:.04,s:[0,.3]});c2(m,[X,Y1,Z],r,.064,N,{k:.014,g:2,s:[.3,1]});e2([X*1.045,Y1+(Y1-.8)*.06,Z],[.055,.055,.05],A,{k:.01,g:1,s:1})}
  for(const[X,Y1]of[[.62,.2],[.8,.06]])c2([.26,.5,-.16],[X,Y1,-.44],.09,.02,N,{k:.05,g:2,s:[.1,.7]});
  path(Array.from({length:25},(_,i)=>{const a=i/24*6.283;return[Math.sin(a)*.86,1.12+Math.cos(a)*.86,-.52]}),.04,.04,Y,{k:.004,g:.7,n:60});for(let i=0;i<12;i++){const a=i/12*6.283,R=i%3?.86:.94;c([Math.sin(a)*.78,1.12+Math.cos(a)*.78,-.52],[Math.sin(a)*(R+.1),1.12+Math.cos(a)*(R+.1),-.52],.045,.03,i%3?Y:A,{k:.004,g:.9})}
  c([0,1.12,-.5],[.36,1.72,-.5],.04,.025,Y,{k:.004,g:.8});c([0,1.12,-.5],[-.44,1.34,-.5],.04,.025,A,{k:.004,g:1});
  for(const[x,h]of[[0,.34],[.13,.25],[.24,.15]])(x?c2:c)([x,1.33,.08],[x*1.4,1.36+h,.04],.05,.016,Y,{k:.02,g:.3});for(let i=0;i<7;i++){const a=(i-3)*.42;c([Math.sin(a)*.2,.34,Math.cos(a)*.2],[Math.sin(a)*.4,.08,Math.cos(a)*.38],.1,.03,i%2?N:W,{k:.04,g:i%2?2:0,s:[0,.3]})}
  for(let i=0;i<8;i++){const a=i/8*6.283+.3;e([Math.sin(a)*1.0,.42+Math.sin(a*2)*.2,Math.cos(a)*.8],[.05,.065,.05],[A,K,Y][i%3],{k:.002,g:1,s:.8})}}}};
/* ===== 第2章のキャラクターとボス ===== */
/* ユキガル: 雪雲のえりまきをした、小さな白いおおかみ */
MODELS.yuki=({e,e2,c,c2,p,p2,path})=>{const W='#f4faff',B='#8fc4ee',N='#2c4f86',A='#c8f4ff',D='#1c2f5a';
  e([0,.46,-.12],[.24,.25,.32],W);e([0,.56,.12],[.24,.26,.2],W,{k:.08});e([0,.98,.16],[.31,.27,.29],W,{k:.06});e([0,.88,.42],[.14,.11,.16],W,{k:.06});e([0,.93,.57],[.05,.038,.035],D,{k:.01});
  c2([.17,1.12,.08],[.31,1.5,.02],.13,.02,B,{k:.05,s:[0,.3]});p2([.225,1.27,.15],[.05,.13,.09],'#dff2ff',{r:[0,0,-.3]});for(const[x,y,X,Y]of[[.26,.92,.48,.86],[.24,.82,.42,.7]])c2([x,y,.1],[X,Y,.02],.09,.015,W,{k:.05,s:[0,.4]});
  for(let i=0;i<11;i++){const a=i/11*6.283;c([Math.sin(a)*.17,.72,.08+Math.cos(a)*.15],[Math.sin(a)*(i%2?.37:.31),.56+(i%2)*.07,.08+Math.cos(a)*(i%2?.33:.28)],.1,.025,i%2?A:W,{k:.05,s:[0,.2]})}
  p([0,1.2,.3],[.045,.14,.2],N);p2([.1,1.17,.3],[.025,.09,.2],N,{r:[0,0,-.4]});
  for(const z of[.16,-.32]){c2([.15,.34,z],[.17,.1,z+.03],.085,.075,W,{k:.05});e2([.17,.065,z+.08],[.095,.07,.13],B,{k:.03})}
  path([[0,.52,-.38],[0,.62,-.62],[.1,.92,-.76],[.12,1.22,-.62]],.1,.13,W,{k:.05,s:.5});c([.12,1.18,-.62],[.06,1.46,-.46],.12,.02,B,{k:.07,s:[.5,.9]});e([0,.6,.32],[.05,.06,.04],A,{k:.01,g:.8});
  return{eye:{x:.155,y:1.02,z:.02,w:.15,h:.18,a:.34,st:'cool',iris:'#2f8fe8',lite:'#c8f8ff'},mouth:{k:'fang',y:.835,w:.13}}};
/* グリノ: 遺跡で生まれた、わしの頭と獅子の体の子 */
MODELS.sora=({e,e2,c,c2,p,p2,path})=>{const W='#fff8ea',G='#d9a441',S='#4a63c8',Y='#ffcf4a',T='#7fe8e0',B='#e8c890';
  e([0,.42,-.16],[.24,.23,.32],B);e([0,.58,.1],[.24,.26,.21],W,{k:.08});e([0,1.02,.12],[.31,.3,.3],W,{k:.05});
  c([0,.98,.36],[0,.9,.56],.1,.03,Y,{k:.02});c([0,.93,.52],[0,.83,.54],.04,.012,'#f0a82a',{k:.02});
  for(const[x,X,Y1,Z]of[[0,0,1.66,-.22],[.1,.16,1.56,-.28],[.18,.34,1.4,-.28]])(x?c2:c)([x,1.22,.02],[X,Y1,Z],.1,.015,S,{k:.05,s:[.1,.5]});c2([.24,1.0,.04],[.46,1.1,-.16],.08,.015,S,{k:.04,s:[.1,.5]});
  for(let i=0;i<9;i++){const a=(i/8-.5)*4;c([Math.sin(a)*.17,.76,.08+Math.cos(a)*.16],[Math.sin(a)*.33,.55+(i%2)*.06,.1+Math.cos(a)*.29],.085,.025,i%2?'#e3e9ff':W,{k:.03,s:[0,.2]})}
  for(const[X,Y1,Z,r,q]of[[.86,1.28,-.42,.09,S],[.92,1.04,-.44,.09,S],[.84,.82,-.42,.08,W],[.66,.66,-.36,.07,W]])c2([.2,.68,-.14],[X,Y1,Z],.09,r*.5,q,{k:.04,s:[0,.6]});c2([.2,.72,-.12],[.58,1.1,-.3],.08,.05,Y,{k:.03});
  for(const z of[.14,-.36]){c2([.15,.34,z],[.17,.09,z+.03],.085,.07,z>0?Y:B,{k:.05});e2([.17,.06,z+.09],[.09,.06,.13],z>0?Y:B,{k:.03})}
  path([[0,.46,-.44],[.06,.4,-.7],[.18,.62,-.86],[.16,.88,-.8]],.05,.04,B,{k:.03});e([.16,.96,-.78],[.1,.13,.1],S,{k:.04,s:.7});e([0,.6,.33],[.07,.07,.04],G,{k:.01});e([0,.6,.36],[.04,.04,.035],T,{k:.004,g:1});
  return{eye:{x:.17,y:1.07,w:.155,h:.19,a:.36,st:'cool',iris:'#3a62e0',lite:'#a8fff0'}}};
/* 氷河の獣王ヒョウガ: 氷の角と、ふぶきのたてがみ */
MODELS.frost=({e,e2,c,c2,p,p2,path})=>{const W='#e8f4ff',B='#5f9fdc',N='#1f3a78',A='#a8f2ff',D='#101c40',I='#d0f8ff';
  e([0,.86,-.3],[.42,.42,.62],W);e([0,1.04,.18],[.46,.5,.38],W,{k:.12});e([0,1.52,.36],[.36,.32,.34],W,{k:.1});c([0,1.42,.54],[0,1.32,.86],.2,.13,W,{k:.06});e([0,1.4,.97],[.075,.055,.05],D,{k:.01});c([0,1.28,.5],[0,1.18,.76],.13,.08,B,{k:.04});
  for(const x of[.08,.045])c2([x,1.24,.86-(.08-x)],[x*1.05,1.08,.88],.03,.006,'#ffffff',{k:.01});
  for(let r=0;r<3;r++)for(let i=0;i<11;i++){const a=i/11*6.283+r*.3,R=.3+r*.07;c([Math.sin(a)*R*.9,1.36-r*.18,.2+Math.cos(a)*R*.7],[Math.sin(a)*(R+.3),1.2-r*.24+Math.max(0,Math.cos(a+3.14))*.18,.08+Math.cos(a)*(R+.12)],.12,.015,[W,A,B][(i+r)%3],{k:.05,s:[0,.25]})}
  c2([.2,1.74,.28],[.36,2.02,.18],.1,.02,B,{k:.05});path([[.12,1.76,.34],[.26,2.1,.14],[.5,2.36,.0],[.6,2.66,.08]],.085,.02,I,{k:.02,g:.35},1);for(const[a,b]of[[[.26,2.08,.14],[.5,2.12,.32]],[[.42,2.28,.04],[.34,2.62,-.04]],[[.5,2.4,.02],[.78,2.52,.0]]])c2(a,b,.05,.01,I,{k:.02,g:.35});
  for(const[z,Z]of[[.26,.34],[-.68,-.62]]){c2([.3,.74,z],[.36,.4,z+.04],.2,.14,W,{k:.08});c2([.36,.4,z+.04],[.36,.12,Z],.13,.12,B,{k:.05});e2([.37,.09,Z+.1],[.17,.09,.2],N,{k:.03});for(const d of[-.09,0,.09])c2([.37+d,.07,Z+.26],[.37+d*1.2,.03,Z+.38],.035,.006,I,{k:.01})}
  for(const[x,z,h]of[[0,-.1,.5],[0,-.42,.42],[0,-.7,.3],[.2,-.24,.34],[.2,-.56,.28]])(x?c2:c)([x,1.16,z],[x*1.5,1.2+h,z-.12],.1,.012,I,{k:.03,g:.4});path([[0,1.0,-.86],[.1,1.1,-1.2],[.34,1.46,-1.34],[.3,1.9,-1.1]],.15,.16,W,{k:.06,s:.6});c([.3,1.84,-1.12],[.16,2.2,-.86],.15,.02,A,{k:.08,s:[.5,1]});
  p([0,1.74,.62],[.04,.17,.3],N);p2([.12,1.72,.6],[.03,.12,.3],N,{r:[0,0,-.4]});p2([.24,1.36,.6],[.1,.025,.2],B,{r:[0,0,.3]});p2([.4,.9,.0],[.2,.03,.16],A,{r:[0,0,.7],w:.02,g:.8});
  return{cell:.036,eye:{x:.19,y:1.58,w:.19,h:.18,a:.36,st:'boss',iris:'#6af0ff',line:'#101c40'}}};
/* 天空の番人グリフォス: 遺跡の石と嵐でできた、よろいのグリフォン */
MODELS.griff=({e,e2,c,c2,p,p2,path})=>{const M='#7a86b4',D='#3c4676',G='#e2ad48',W='#f3f0ff',T='#6ff5e4',S='#4058c8',K='#20264c';
  e([0,.84,-.34],[.4,.4,.6],M);e([0,1.08,.16],[.46,.5,.38],D,{k:.12});for(const[y,r]of[[.86,.36],[1.02,.42],[1.2,.42]])p([0,y,.4],[r,.035,.3],G,{w:.02});e([0,1.66,.3],[.36,.34,.36],W,{k:.08});
  c([0,1.64,.58],[0,1.5,.98],.16,.05,G,{k:.03});c([0,1.54,.9],[0,1.34,.92],.065,.012,G,{k:.03});c([0,1.5,.56],[0,1.42,.82],.09,.04,K,{k:.02});
  p([0,1.88,.3],[.4,.1,.5],D,{w:.02});c2([.2,1.9,.2],[.44,2.3,-.1],.1,.015,G,{k:.03});for(const[x,X,Y,Z]of[[0,0,2.42,-.12],[.1,.18,2.3,-.24],[.2,.36,2.04,-.34]])(x?c2:c)([x,1.92,.12],[X,Y,Z],.12,.02,S,{k:.05,s:[.1,.6]});
  for(let i=0;i<11;i++){const a=(i/10-.5)*4.4;c([Math.sin(a)*.28,1.4,.2+Math.cos(a)*.24],[Math.sin(a)*.52,1.1+(i%2)*.08,.2+Math.cos(a)*.44],.12,.03,i%2?M:W,{k:.03,s:[0,.2]})}
  for(const[X,Y,Z,r,q]of[[1.5,2.3,-.7,.1,S],[1.66,1.96,-.74,.11,S],[1.68,1.6,-.74,.11,S],[1.52,1.26,-.7,.1,S],[1.2,1.02,-.62,.09,M]]){const m=[.36+(X-.36)*.5,1.2+(Y-1.2)*.5,-.2+(Z+.2)*.55];c2([.3,1.18,-.16],m,.13,r,W,{k:.04});c2(m,[X,Y,Z],r,.035,q,{k:.03,s:[.1,.7]});e2([X*1.01,Y,Z],[.045,.045,.04],T,{k:.01,g:1,s:.7})}
  path([[.32,1.24,-.12],[.8,1.86,-.4],[1.1,2.2,-.56]],.12,.07,G,{k:.03},1);
  for(const[z,q]of[[.28,G],[-.72,M]]){c2([.28,.74,z],[.34,.36,z+.06],.19,.13,z>0?D:M,{k:.07});c2([.34,.36,z+.06],[.34,.12,z+.06],.12,.11,q,{k:.03});e2([.34,.09,z+.16],[.17,.09,.2],q,{k:.03});for(const d of[-.09,0,.09])c2([.34+d,.08,z+.32],[.34+d*1.3,.03,z+.46],.04,.008,K,{k:.01})}
  path([[0,.9,-.9],[.08,.7,-1.24],[.3,.96,-1.46],[.26,1.36,-1.38]],.09,.06,M,{k:.04});for(const a of[-.5,0,.5])c([.26,1.34,-1.38],[.26+a*.5,1.68-Math.abs(a)*.2,-1.38],.08,.015,S,{k:.05,s:[.2,.8]});
  e([0,1.1,.54],[.13,.13,.06],G,{k:.01});e([0,1.1,.59],[.085,.085,.05],T,{k:.004,g:1});p2([.38,.98,.2],[.16,.025,.2],T,{r:[0,0,.6],w:.02,g:1});p2([.4,.8,-.4],[.18,.025,.2],T,{r:[0,0,-.4],w:.02,g:1});
  path(Array.from({length:21},(_,i)=>{const a=i/20*6.283;return[Math.sin(a)*.74,2.0+Math.cos(a)*.74,-.5]}),.035,.035,T,{k:.004,g:.9,n:44});for(let i=0;i<8;i++){const a=i/8*6.283;e([Math.sin(a)*.74,2+Math.cos(a)*.74,-.5],[.08,.08,.06],i%2?G:M,{k:.004})}
  return{cell:.038,eye:{x:.18,y:1.74,w:.17,h:.16,a:.4,st:'boss',iris:'#6ff5e4',line:'#20264c'}}};
/* 進化後 */
const FORMS5={
/* ヒョウロウガ: 氷の角がのび、吹雪のたてがみをまとう */
yuki:{neck:.62,leg:1.45,head:.95,col:{'#8fc4ee':'#5f9fe0'},eye:{iris:'#4ad8ff'},add({e,e2,c,c2,p,p2,path}){const I='#d0f8ff',A='#8feaff',B='#3f78c8',W='#ffffff';
  path([[.1,1.22,.2],[.2,1.5,.06],[.4,1.68,-.02],[.46,1.94,.04]],.055,.012,I,{k:.02,g:.4},1);c2([.22,1.52,.05],[.4,1.52,.22],.032,.008,I,{k:.02,g:.4});c2([.34,1.62,0],[.26,1.9,-.08],.032,.008,I,{k:.02,g:.4});
  for(let i=0;i<13;i++){const a=i/13*6.283,b=Math.cos(a)<0?1.25:1;c([Math.sin(a)*.2,.74,.06+Math.cos(a)*.17],[Math.sin(a)*.54*b,.66+(Math.cos(a)<0?.2:0),.02+Math.cos(a)*.42*b],.11,.012,[W,A,B][i%3],{k:.05,s:[0,.3]})}
  for(const[z,h]of[[-.02,.34],[-.2,.28],[-.36,.2]])c([0,.68,z],[0,.74+h,z-.14],.07,.01,I,{k:.03,g:.4});c2([.18,.34,.18],[.36,.42,.08],.07,.012,A,{k:.04});c2([.18,.34,-.3],[.36,.44,-.44],.07,.012,A,{k:.04});
  c([.1,1.14,-.7],[-.1,1.56,-.6],.11,.015,A,{k:.06,s:[.4,.9]});c([.12,1.0,-.74],[.4,1.32,-.86],.1,.015,B,{k:.06,s:[.4,.9]});for(let i=0;i<8;i++){const a=i/8*6.283;e([Math.sin(a)*.84,.6+Math.sin(a*2)*.24,Math.cos(a)*.78],[.045,.07,.045],i%2?I:W,{k:.002,g:.7,s:.5})}}},
/* グリフォード: 光る輪を背負い、大きな翼で空をかける */
sora:{neck:.72,leg:1.4,head:.94,col:{'#4a63c8':'#3348b8','#e8c890':'#dcb060'},eye:{iris:'#2f6af0'},add({e,e2,c,c2,p,p2,path}){const S='#3348b8',Y='#ffcf4a',T='#7fe8e0',W='#fff8ea',D='#4a5590';
  for(const[X,Y1,Z,r,q]of[[1.06,1.72,-.5,.1,S],[1.26,1.46,-.54,.11,S],[1.3,1.14,-.54,.1,S],[1.14,.86,-.5,.09,W]]){c2([.24,.76,-.18],[X,Y1,Z],.11,r*.4,q,{k:.04,s:[0,.6]});e2([X,Y1,Z],[.045,.045,.04],T,{k:.01,g:1,s:.6})}path([[.2,.78,-.14],[.62,1.3,-.36],[.84,1.56,-.44]],.09,.05,Y,{k:.03},1);
  c2([.16,1.24,.1],[.34,1.62,-.12],.06,.01,Y,{k:.03});p([0,1.24,.24],[.24,.045,.3],Y,{w:.015});e([0,1.25,.4],[.05,.055,.04],T,{k:.01,g:1});e2([.24,.62,.1],[.13,.1,.16],D,{k:.02});p2([.24,.62,.1],[.15,.025,.18],Y,{w:.01});
  path(Array.from({length:21},(_,i)=>{const a=i/20*6.283;return[Math.sin(a)*.54,1.12+Math.cos(a)*.54,-.46]}),.028,.028,T,{k:.004,g:.9,n:40});for(let i=0;i<6;i++){const a=i/6*6.283;e([Math.sin(a)*.54,1.12+Math.cos(a)*.54,-.46],[.06,.06,.05],Y,{k:.004,g:.4})}c([.16,.98,-.78],[.36,1.2,-.9],.09,.012,S,{k:.05,s:[.3,.9]});c([.16,.98,-.78],[-.04,1.22,-.84],.09,.012,S,{k:.05,s:[.3,.9]})}}};
/* ===== 爬虫類、両生類、虫のガシャのキャラクター ===== */
/* ヒノツルギ: 腕と尾が炎の刃になった、火のトカゲ */
MODELS.hino=({e,e2,c,c2,p,p2,path})=>{const R='#e8481f',D='#3a1a24',Y='#ffc13a',B='#ffe6b8',F='#ff8a1e';
  e([0,.52,-.02],[.24,.32,.23],R);e([0,.48,.12],[.17,.27,.13],B,{k:.05});c([0,.74,0],[0,.96,.04],.17,.2,R,{k:.08});e([0,1.08,.08],[.29,.24,.3],R,{k:.08});e([0,1.0,.33],[.19,.13,.2],R,{k:.07});e([0,.93,.34],[.16,.07,.17],B,{k:.04});p2([.06,1.05,.52],[.02,.018,.04],D);
  for(const[x,y,X,Y1,Z,r]of[[.1,1.27,.2,1.62,-.32,.075],[.22,1.18,.42,1.38,-.3,.06],[.26,1.02,.48,1.06,-.2,.05]])c2([x,y,-.02],[X,Y1,Z],r,.012,D,{k:.04});c([0,1.3,.06],[0,1.5,-.3],.07,.012,Y,{k:.03,g:.3});
  c2([.2,.74,.02],[.36,.54,.14],.085,.07,R,{k:.05});c2([.36,.54,.14],[.4,.5,.36],.065,.055,D,{k:.04});c2([.4,.6,.12],[.55,.94,-.16],.075,.012,F,{k:.03,g:.5});for(const d of[-.05,.02,.09])c2([.4+d,.49,.38],[.42+d*1.4,.44,.5],.026,.006,B,{k:.01});
  c2([.14,.34,0],[.24,.2,.06],.12,.09,R,{k:.06});c2([.24,.2,.06],[.23,.07,.08],.07,.06,D,{k:.04});e2([.24,.05,.17],[.1,.05,.15],D,{k:.03});for(const d of[-.06,0,.06])c2([.24+d,.05,.3],[.24+d*1.3,.02,.4],.024,.006,B,{k:.01});
  path([[0,.4,-.18],[0,.24,-.5],[.1,.34,-.8],[.24,.68,-.92]],.14,.06,R,{k:.05});for(const[a,b,r,q]of[[[.24,.66,-.92],[.3,1.36,-.9],.15,F],[[.26,.7,-.92],[.12,1.06,-1.0],.09,Y],[[.26,.7,-.92],[.5,1.04,-.92],.09,Y]])c(a,b,r,.012,q,{k:.05,g:.7,s:[.2,.9]});
  for(const[y,z]of[[.9,-.16],[.72,-.22],[.52,-.26]])c([0,y,z],[0,y+.1,z-.18],.06,.01,Y,{k:.03,g:.3});p2([.2,1.02,.24],[.1,.025,.2],D,{r:[0,0,.35]});p([0,.62,.22],[.2,.02,.12],F);p([0,.5,.24],[.2,.02,.12],F);
  return{eye:{x:.15,y:1.12,w:.15,h:.13,a:.5,st:'cool',iris:'#ffb01e',line:'#2a0f18'},mouth:{k:'jag',y:.94,w:.17}}};
/* アオガシラ: 毒の水晶を背負った、青いカエルの若がしら */
MODELS.aoga=({e,e2,c,c2,p,p2,path})=>{const B='#1f6fe8',D='#0e1d4a',Y='#ffd23a',W='#dff4ff',P='#a04af0';
  e([0,.42,-.08],[.36,.32,.36],B);e([0,.36,.14],[.27,.25,.2],W,{k:.06});e([0,.78,.12],[.41,.26,.34],B,{k:.08});e([0,.66,.2],[.35,.12,.28],W,{k:.05});e2([.24,1.0,.14],[.16,.17,.16],B,{k:.05});
  p([0,.96,-.05],[.12,.3,.34],D,{w:.015});p2([.24,.62,-.26],[.1,.08,.2],D,{w:.01});p2([.34,.84,.0],[.09,.06,.16],D,{w:.01});p2([.18,.34,-.4],[.08,.09,.1],D,{w:.01});p2([.05,.76,.45],[.018,.014,.05],D);
  for(const[x,y,z,h]of[[0,.74,-.3,.5],[.14,.68,-.32,.38],[.25,.56,-.3,.26]])(x?c2:c)([x,y,z],[x*1.6,y+h,z-.22],.085,.014,P,{k:.02,g:.55});c2([.3,1.1,.04],[.5,1.34,-.16],.06,.01,Y,{k:.03});
  c2([.32,.36,-.12],[.54,.42,.04],.17,.12,B,{k:.05});c2([.54,.4,.06],[.42,.1,-.12],.09,.06,D,{k:.04});e2([.46,.05,.1],[.13,.05,.2],B,{k:.03});for(const d of[-.1,0,.1])e2([.46+d,.05,.3],[.05,.045,.06],Y,{k:.02});
  c2([.26,.44,.2],[.36,.2,.36],.08,.06,B,{k:.04});for(const d of[-.09,0,.09]){c2([.36,.18,.36],[.36+d,.05,.48],.045,.035,B,{k:.02});e2([.36+d,.045,.49],[.045,.04,.05],Y,{k:.02})}
  for(let i=0;i<7;i++){const a=(i/6-.5)*2.6;c([Math.sin(a)*.3,.55,.05+Math.cos(a)*.28],[Math.sin(a)*.44,.42+(i%2)*.05,.05+Math.cos(a)*.42],.07,.02,i%2?D:'#e23a5a',{k:.03,s:[0,.2]})}
  return{eye:{x:.245,y:1.03,w:.17,h:.17,a:.35,st:'cool',iris:'#ffc21e',line:'#0a1230'},mouth:{k:'jag',y:.7,w:.34}}};
/* カワヌシ: 川の主。火のようなえらを広げた、大きなサンショウウオ */
MODELS.kawa=({e,e2,c,c2,p,p2,path})=>{const T='#1f5f6a',D='#0d2a38',O='#ff8a4a',L='#8ff0dc',B='#f4d8b0';
  e([0,.4,-.2],[.36,.28,.5],T);e([0,.3,-.12],[.3,.2,.42],B,{k:.06});e([0,.56,.2],[.34,.26,.3],T,{k:.1});e([0,.76,.34],[.42,.21,.36],T,{k:.09});e([0,.66,.4],[.37,.12,.34],B,{k:.05});p2([.07,.8,.69],[.025,.018,.05],D);
  for(const[y,X,Y1,Z,r]of[[.86,.72,1.3,-.02,.085],[.78,.86,1.0,-.06,.085],[.68,.82,.7,-.08,.075]]){const m=[.36+(X-.36)*.5,y+(Y1-y)*.4+.03,.18];c2([.34,y,.22],m,.07,r*.8,T,{k:.05});c2(m,[X,Y1,Z],r,.012,O,{k:.03,g:.45,s:[.2,.9]});for(const t of[.35,.7])c2([m[0]+(X-m[0])*t,m[1]+(Y1-m[1])*t,m[2]+(Z-m[2])*t],[m[0]+(X-m[0])*t+.04,m[1]+(Y1-m[1])*t+.17,m[2]+(Z-m[2])*t-.05],.04,.008,'#ffd06a',{k:.02,g:.5,s:.6})}
  for(let i=0;i<6;i++){const z=.12-i*.17;c([0,.68-i*.03,z],[0,.95-i*.06,z-.13],.075,.012,i%2?L:O,{k:.03,g:.4,s:[0,.2]})}
  for(const[x,y,z,r]of[[.2,.62,-.1,.08],[.28,.46,-.34,.07],[.16,.6,-.4,.06],[.26,.92,.24,.055],[.12,.95,.34,.04]])p2([x,y,z],[r,r,r],D,{w:.01});p2([.3,.42,-.1],[.1,.02,.3],L,{w:.01,g:.8});
  for(const z of[.22,-.42]){c2([.28,.38,z],[.46,.2,z+.06],.12,.09,T,{k:.05});c2([.46,.2,z+.06],[.46,.07,z+.12],.085,.075,D,{k:.04});for(const d of[-.08,0,.08])c2([.46+d*.7,.06,z+.18],[.46+d*1.3,.03,z+.32],.035,.012,B,{k:.02})}
  path([[0,.38,-.62],[0,.34,-.9],[.14,.44,-1.16],[.32,.66,-1.2]],.18,.07,T,{k:.05});for(const[a,b]of[[[.1,.5,-1.08],[.0,.86,-1.16]],[[.24,.6,-1.2],[.2,.98,-1.24]],[[.32,.66,-1.2],[.54,.92,-1.2]]])c(a,b,.09,.012,O,{k:.04,g:.45,s:[.2,.8]});
  c2([.2,.94,.4],[.3,1.12,.28],.05,.012,L,{k:.03,g:.3});
  return{eye:{x:.225,y:.86,w:.14,h:.12,a:.55,st:'cool',iris:'#8ff0dc',line:'#071822'},mouth:{k:'jag',y:.7,w:.36}}};
/* シノレオン: かげにひそむ、カメレオンのしのび */
MODELS.shino=({e,e2,c,c2,p,p2,path})=>{const G='#3aa84a',D='#17243a',P='#7a3ad8',L='#c8f06a',Y='#ffcf3a';
  e([0,.48,-.02],[.24,.3,.25],G);e([0,.42,.12],[.17,.22,.14],L,{k:.05});e([0,.98,.06],[.27,.26,.3],G,{k:.07});e([0,.88,.3],[.17,.13,.19],G,{k:.07});e2([.2,1.02,.18],[.13,.14,.13],L,{k:.03});
  path([[0,1.12,.22],[0,1.4,.06],[0,1.62,-.26],[0,1.58,-.5]],.14,.03,D,{k:.06});c([0,1.22,.2],[0,1.5,-.02],.05,.02,Y,{k:.02,g:.4});c2([.12,1.2,.04],[.24,1.46,-.26],.07,.012,P,{k:.04,g:.25});c2([.2,1.1,-.04],[.4,1.24,-.3],.06,.012,P,{k:.04,g:.25});
  p([0,.86,.3],[.4,.085,.4],D,{w:.012});for(let i=0;i<9;i++){const a=i/9*6.283;c([Math.sin(a)*.17,.75,Math.cos(a)*.16],[Math.sin(a)*.27,.68,Math.cos(a)*.26],.075,.06,P,{k:.03})}
  path([[.1,.76,-.2],[.3,.86,-.52],[.24,.7,-.84],[.44,.82,-1.08]],.08,.03,P,{k:.03,s:.8});path([[-.08,.74,-.2],[-.26,.66,-.5],[-.16,.52,-.8],[-.36,.56,-1.0]],.075,.025,P,{k:.03,s:.8});
  c2([.2,.62,.02],[.36,.46,.16],.075,.06,G,{k:.04});c2([.36,.46,.16],[.3,.52,.36],.07,.06,D,{k:.03});e2([.29,.53,.4],[.065,.07,.06],G,{k:.02});c2([.3,.48,.44],[.34,.94,.62],.022,.012,'#e8f0ff',{k:.005,g:.2});c2([.22,.55,.42],[.38,.52,.42],.02,.02,Y,{k:.005});
  c2([.13,.3,0],[.27,.22,.08],.11,.085,G,{k:.05});c2([.27,.22,.08],[.23,.07,.06],.075,.06,D,{k:.03});e2([.24,.05,.14],[.1,.05,.14],D,{k:.03});
  path([[0,.36,-.2],[0,.22,-.46],[.02,.3,-.76],[.04,.6,-.86],[.04,.74,-.66],[.04,.6,-.52],[.04,.5,-.62],[.04,.56,-.7]],.12,.04,G,{k:.012});p([0,.3,-.5],[.2,.2,.04],D);p([0,.36,-.72],[.2,.2,.03],D);
  p([0,.5,.1],[.3,.035,.3],D,{w:.01});e([0,.5,.27],[.06,.06,.035],Y,{k:.01});p2([.2,1.02,.2],[.05,.2,.03],G,{r:[0,0,.5]});
  return{eye:{x:.195,y:1.03,w:.15,h:.14,a:.52,st:'cool',iris:'#ff5a3a',line:'#101828'}}};
/* エンジャ: 炎のもようの頭巾を広げた、炎の大蛇 */
MODELS.enja=({e,e2,c,c2,p,p2,path})=>{const K='#4a1420',R='#d8261e',Y='#ffc42a',O='#ff7a1e',B='#ffdf9a';
  path([[.0,.12,.1],[.46,.13,-.06],[.34,.14,-.56],[-.3,.14,-.58],[-.5,.15,-.06],[-.12,.2,.2],[.1,.4,.06],[.03,.72,-.16],[0,1.06,-.06]],.14,.17,K,{k:.03,n:46});
  e([0,.86,-.06],[.44,.42,.13],R,{k:.07});e([0,1.02,-.04],[.4,.3,.14],R,{k:.06});e([0,.8,.03],[.16,.42,.13],B,{k:.04});for(let i=0;i<5;i++)p([0,.52+i*.13,.12],[.2,.014,.14],O);
  for(let i=0;i<5;i++){const a=.1+i*.42;c2([Math.cos(a)*.34,.84+Math.sin(a)*.26,-.08],[Math.cos(a)*(.62+(i===2?.08:0)),.84+Math.sin(a)*.56,-.2],.085,.012,i%2?O:Y,{k:.05,g:.55,s:[0,.4]})}
  p2([.27,.92,.04],[.07,.1,.2],Y,{w:.012,g:.6});p2([.27,.92,.04],[.035,.06,.24],K,{w:.01});p2([.24,.68,.04],[.1,.025,.2],Y,{r:[0,0,.6],w:.01,g:.6});
  e([0,1.3,.1],[.24,.2,.27],K,{k:.08});e([0,1.24,.32],[.17,.12,.19],K,{k:.07});e([0,1.17,.3],[.15,.06,.17],B,{k:.03});p([0,1.42,.2],[.06,.2,.3],R);p2([.06,1.28,.5],[.018,.014,.05],Y,{g:.5});
  c([0,1.44,.12],[0,1.76,-.06],.07,.012,Y,{k:.03,g:.4});c2([.12,1.42,.06],[.26,1.68,-.1],.06,.012,Y,{k:.03,g:.4});c2([.2,1.34,.02],[.42,1.46,-.14],.055,.01,Y,{k:.03,g:.4});for(const x of[.07])c2([x,1.16,.42],[x*1.05,1.03,.43],.024,.006,'#ffffff',{k:.008});
  path([[-.02,.12,.12],[.36,.1,.32],[.55,.12,.22],[.7,.3,.08]],.12,.05,K,{k:.03});c([.7,.28,.08],[.74,.66,.0],.09,.01,O,{k:.03,g:.7,s:[.2,.8]});c([.7,.3,.08],[.9,.5,.06],.06,.01,Y,{k:.03,g:.7,s:[.2,.8]});
  for(const[x,z]of[[.46,-.2],[.05,-.62],[-.46,-.26],[-.3,.12]])p([x,.26,z],[.1,.06,.1],O,{w:.01,g:.4});
  return{cell:.027,eye:{x:.135,y:1.33,w:.14,h:.12,a:.55,st:'cool',iris:'#ffd02e',line:'#24060c'},mouth:{k:'jag',y:1.19,w:.15}}};
/* クロガネ: 黒鉄のよろいをまとった、かぶと虫の武者 */
MODELS.kuro=({e,e2,c,c2,p,p2,path})=>{const K='#232a42',S='#4a5678',G='#f0b83a',R='#c8242e',E='#ff9a2e';
  e([0,.62,0],[.31,.34,.26],K);e([0,.9,.02],[.36,.2,.28],S,{k:.05});e([0,.62,.16],[.21,.26,.14],S,{k:.03});for(const y of[.52,.64,.76])p([0,y,.22],[.26,.016,.12],G);e([0,.82,.26],[.09,.09,.05],G,{k:.01});e([0,.82,.3],[.055,.055,.035],E,{k:.004,g:1});
  e([0,1.22,.06],[.28,.24,.27],K,{k:.05});e([0,1.12,.2],[.2,.12,.15],S,{k:.04});p([0,1.21,.2],[.3,.075,.3],'#0c1020',{w:.01});
  path([[0,1.34,.2],[0,1.62,.3],[0,1.96,.22],[0,2.16,.02]],.1,.06,K,{k:.04});c([0,2.1,.08],[.0,2.24,-.08],.07,.02,G,{k:.03});for(const s of[1])c2([0,2.0,.18],[.22,2.26,.1],.06,.012,G,{k:.03});c2([.03,1.62,.3],[.2,1.82,.34],.045,.01,K,{k:.03});p([0,1.7,.3],[.12,.03,.14],G);
  c2([.18,1.36,.06],[.4,1.62,-.08],.07,.014,K,{k:.04});c2([.38,1.58,-.06],[.5,1.6,.08],.035,.01,G,{k:.02});
  e2([.4,.98,0],[.2,.15,.2],K,{r:[0,0,-.4],k:.03});p2([.42,.96,0],[.24,.02,.24],G,{r:[0,0,-.4]});c2([.48,.9,.04],[.6,1.12,-.06],.05,.01,G,{k:.02});c2([.42,.86,.02],[.5,.6,.12],.085,.075,S,{k:.03});e2([.5,.56,.2],[.11,.12,.13],K,{k:.03});for(const d of[-.05,.03])c2([.5+d,.52,.3],[.48+d,.44,.42],.03,.008,G,{k:.01});
  e([0,.68,-.26],[.34,.42,.2],R,{k:.03});p([0,.68,-.44],[.02,.44,.14],'#1a0a14');p([0,.98,-.34],[.36,.03,.24],G);p2([.18,.7,-.36],[.03,.34,.2],G,{r:[0,0,.18]});
  c2([.15,.34,.0],[.22,.2,.04],.13,.11,K,{k:.04});e2([.24,.26,.12],[.09,.1,.06],G,{k:.02});e2([.23,.08,.08],[.14,.085,.2],K,{k:.03});c2([.23,.08,.26],[.23,.06,.36],.05,.012,G,{k:.02});c2([.26,.46,0],[.4,.3,.02],.1,.05,S,{k:.03});
  return{eye:{x:.12,y:1.21,w:.15,h:.095,a:.62,st:'cool',iris:'#ffb01e',lite:'#ffe27a',line:'#080a14'}}};
/* 鎧王ガルゾード: 太古の森の鎧をまとう、二本足の大ワニ */
MODELS.garu=({e,e2,c,c2,p,p2,path})=>{const G='#1f6a4a',D='#0f2e2c',Y='#ffc83a',B='#e8dcb0',M='#8ff0a8',K='#5a4a2a';
  e([0,.66,-.06],[.42,.42,.38],G);e([0,.6,.14],[.3,.38,.24],B,{k:.06});for(let i=0;i<5;i++)p([0,.36+i*.13,.3],[.36,.014,.2],K);e([0,.98,0],[.46,.26,.34],G,{k:.08});e([0,1.3,.12],[.31,.24,.32],G,{k:.08});
  c([0,1.26,.3],[0,1.16,.86],.2,.13,G,{k:.06});e([0,1.2,.88],[.15,.1,.11],G,{k:.05});c([0,1.08,.28],[0,1.0,.78],.16,.1,B,{k:.03});p([0,1.14,.6],[.4,.026,.5],D,{w:.01});p2([.06,1.28,.96],[.025,.02,.05],D);
  for(let i=0;i<4;i++){const z=.46+i*.13;c2([.15-i*.012,1.15,z],[.16-i*.012,1.05,z+.015],.03,.006,'#ffffff',{k:.008})}for(let i=0;i<3;i++){const z=.52+i*.13;c2([.12-i*.01,1.06,z],[.13-i*.01,1.15,z],.024,.006,'#ffffff',{k:.008})}
  c2([.18,1.48,.06],[.34,1.9,-.24],.095,.014,Y,{k:.04,g:.25});c2([.27,1.36,.0],[.56,1.56,-.26],.08,.012,Y,{k:.04,g:.25});c([0,1.5,.14],[0,1.74,-.08],.08,.014,Y,{k:.03,g:.25});p([0,1.42,.36],[.09,.1,.14],M,{w:.01,g:1});
  e2([.52,1.08,-.02],[.25,.18,.25],D,{r:[0,0,-.35],k:.03});p2([.52,1.06,-.02],[.3,.025,.3],Y,{r:[0,0,-.35]});c2([.56,1.14,-.02],[.78,1.5,-.16],.085,.012,Y,{k:.03});c2([.68,1.06,0],[.92,1.22,-.1],.07,.012,Y,{k:.03});
  c2([.54,.98,.04],[.68,.64,.2],.14,.12,G,{k:.05});c2([.68,.66,.18],[.64,.5,.42],.13,.12,D,{k:.04});for(const d of[-.09,0,.09])c2([.63+d,.47,.5],[.62+d*1.2,.38,.68],.04,.007,Y,{k:.01});p2([.68,.62,.24],[.18,.025,.2],M,{w:.01,g:.8});
  c2([.24,.38,-.02],[.36,.22,.08],.19,.14,G,{k:.06});e2([.36,.09,.14],[.17,.09,.24],D,{k:.04});for(const d of[-.09,0,.09])c2([.36+d,.07,.34],[.36+d*1.2,.03,.48],.04,.008,Y,{k:.01});
  for(let i=0;i<4;i++){const y=1.16-i*.22,z=-.3-i*.05;c([0,y,z],[0,y+.26,z-.3],.11,.014,i%2?M:Y,{k:.04,g:i%2?.8:.25});c2([.2,y-.04,z+.03],[.3,y+.16,z-.2],.08,.012,D,{k:.04})}
  path([[0,.5,-.3],[0,.26,-.7],[.12,.22,-1.06],[.36,.44,-1.28]],.25,.08,G,{k:.06});for(const[a,b]of[[[0,.42,-.66],[0,.7,-.84]],[[.08,.36,-.94],[.06,.62,-1.14]],[[.24,.4,-1.16],[.22,.68,-1.34]]])c(a,b,.08,.012,Y,{k:.03,g:.25});
  p2([.2,1.0,.24],[.2,.02,.16],M,{r:[0,0,-.5],w:.01,g:.8});p2([.24,1.3,.38],[.1,.02,.14],M,{r:[0,0,.5],w:.01,g:.8});
  return{cell:.034,eye:{x:.17,y:1.37,w:.17,h:.13,a:.6,st:'boss',iris:'#8ff0a8',line:'#081a18'}}};
/* ヤクモオロチ: 夜空の体と三つの首をもつ、雲をよぶ大蛇の神 */
MODELS.yaku=({e,e2,c,c2,p,p2,path})=>{const W='#fff6ea',N='#4a1a7a',Y='#ffcf3a',R='#ff4a3a',A='#ffb46a',K='#2a1040';
  path([[.1,.16,.2],[.55,.17,.0],[.5,.18,-.6],[-.34,.18,-.66],[-.66,.18,-.08],[-.2,.24,.16],[.06,.5,-.02],[.02,.86,-.18],[0,1.2,-.04]],.17,.16,N,{k:.03,n:52,g:2});
  for(const[x,z]of[[.55,-.06],[.3,-.66],[-.3,-.68],[-.66,-.1]])c([x,.28,z],[x*1.1,.52,z*1.1],.08,.012,Y,{k:.03,g:.4});e([0,.84,-.02],[.15,.4,.13],W,{k:.05});for(let i=0;i<6;i++)p([0,.52+i*.11,.08],[.2,.012,.14],A);
  /* まんなかの首 */
  e([0,1.42,.12],[.26,.22,.29],W,{k:.08});e([0,1.36,.36],[.18,.13,.2],W,{k:.07});p([0,1.56,.12],[.08,.2,.42],R,{w:.015});p2([.2,1.4,.24],[.1,.03,.16],R,{r:[0,0,.5],w:.012});p2([.06,1.4,.56],[.02,.016,.05],K);
  path([[.13,1.56,.06],[.28,1.82,-.1],[.24,2.1,-.26],[.4,2.3,-.24]],.075,.015,Y,{k:.03,g:.5},1);c2([.26,1.82,-.1],[.5,1.94,-.12],.045,.01,Y,{k:.02,g:.5});c([0,1.6,.16],[0,1.86,.04],.06,.012,Y,{k:.03,g:.5});e([0,1.58,.3],[.055,.075,.05],R,{k:.004,g:1});
  c2([.2,1.38,.0],[.5,1.44,-.24],.1,.014,A,{k:.05,g:.4,s:[.1,.5]});c2([.18,1.3,-.02],[.46,1.22,-.22],.09,.014,W,{k:.05,s:[.1,.5]});path([[.12,1.33,.5],[.34,1.26,.6],[.5,1.4,.5]],.022,.008,Y,{k:.01,s:.8,g:.4},1);
  /* 左右の首 */
  path([[.16,.5,-.18],[.46,.72,-.3],[.7,1.02,-.16],[.74,1.2,.06]],.11,.1,N,{k:.03,g:2},1);e2([.75,1.28,.14],[.15,.12,.19],W,{k:.05});e2([.76,1.24,.3],[.1,.07,.12],W,{k:.04});p2([.75,1.38,.12],[.05,.1,.24],R,{w:.012});e2([.68,1.31,.27],[.026,.03,.03],R,{k:.004,g:1});e2([.83,1.31,.26],[.026,.03,.03],R,{k:.004,g:1});c2([.68,1.38,.06],[.55,1.64,-.14],.042,.01,Y,{k:.02,g:.5});c2([.82,1.38,.06],[.94,1.6,-.14],.042,.01,Y,{k:.02,g:.5});
  path([[.12,.16,.22],[.46,.13,.44],[.78,.16,.3],[.86,.42,.1]],.13,.05,N,{k:.03,g:2});for(const[a,b,q]of[[[.86,.4,.1],[.8,.86,.0],R],[[.86,.42,.1],[1.04,.72,.04],A],[[.86,.42,.1],[.98,.52,.2],Y]])c(a,b,.075,.01,q,{k:.03,g:.8,s:[.2,.8]});
  /* 雲 */
  for(let i=0;i<9;i++){const a=i/9*6.283,r=.92+(i%2)*.1;e([Math.sin(a)*r,.12+(i%3)*.03,Math.cos(a)*r-.2],[.15,.085,.13],i%2?W:'#ffe0d0',{k:.05,s:.5})}
  return{cell:.03,eye:{x:.145,y:1.45,w:.15,h:.13,a:.56,st:'cool',iris:'#ff5a2a',lite:'#ffd84a',line:'#2a1040'}}};
/* 進化後 */
const FORMS6={
hino:{neck:.7,leg:1.35,head:.95,col:{'#e8481f':'#d8301a'},eye:{iris:'#ffd02e'},add({e,e2,c,c2,p,p2,path}){const F='#ff8a1e',Y='#ffc13a',D='#3a1a24';
  c2([.42,.62,.14],[.9,1.36,-.3],.1,.012,F,{k:.03,g:.6});c2([.46,.66,.1],[.96,.98,-.3],.08,.012,Y,{k:.03,g:.6});c2([.2,.92,-.04],[.44,1.18,-.2],.1,.014,D,{k:.04});p2([.3,1.0,-.1],[.2,.02,.2],Y);
  c([0,1.0,-.18],[0,1.5,-.56],.09,.012,F,{k:.04,g:.6,s:[.1,.7]});c([0,.8,-.24],[0,1.16,-.66],.09,.012,Y,{k:.04,g:.6,s:[.1,.7]});c2([.08,.9,-.2],[.3,1.36,-.58],.07,.012,F,{k:.04,g:.6,s:[.1,.7]});c([.26,.8,-.92],[.34,1.74,-.86],.14,.012,Y,{k:.05,g:.7,s:[.3,1]});c([.26,.8,-.92],[.55,1.4,-.9],.1,.012,F,{k:.05,g:.7,s:[.3,1]});for(let i=0;i<6;i++){const a=i*1.05;e([Math.sin(a)*.8,.5+(i%3)*.4,Math.cos(a)*.6-.2],[.04,.06,.04],i%2?Y:F,{k:.002,g:1,s:.9})}}},
aoga:{neck:.5,leg:1.5,head:.92,col:{'#1f6fe8':'#1a52d8'},eye:{iris:'#ffe04a'},add({e,e2,c,c2,p,p2,path}){const P='#a04af0',L='#d88aff',D='#0e1d4a',Y='#ffd23a',R='#e23a5a';
  for(const[x,h,z]of[[0,.9,-.5],[.2,.72,-.5],[.38,.5,-.46]])(x?c2:c)([x*.8,.72,-.28],[x*1.7,.72+h,z],.11,.014,x===.2?L:P,{k:.02,g:.6});c2([.4,.62,.02],[.66,.9,-.1],.13,.014,D,{k:.04});p2([.46,.7,0],[.18,.02,.2],Y);c2([.2,1.16,.1],[.34,1.56,-.12],.06,.01,Y,{k:.03,g:.3});c([0,1.0,.24],[0,1.34,.02],.06,.012,Y,{k:.03,g:.3});
  path([[.12,.7,-.26],[.44,.84,-.62],[.36,.6,-.96],[.55,.72,-1.2]],.08,.025,R,{k:.03,s:.9});path([[-.1,.7,-.26],[-.4,.7,-.6],[-.34,.5,-.9],[-.6,.5,-1.08]],.08,.025,R,{k:.03,s:.9});for(let i=0;i<7;i++){const a=i*.9;e([Math.sin(a)*.82,.34+(i%3)*.4,Math.cos(a)*.7],[.05,.065,.05],i%2?L:'#8fd8ff',{k:.002,g:.8,s:.8})}}},
kawa:{neck:.4,leg:1.6,head:.98,col:{'#1f5f6a':'#184c62'},eye:{iris:'#b8fff0'},add({e,e2,c,c2,p,p2,path}){const O='#ff8a4a',Y='#ffd06a',L='#8ff0dc',D='#0d2a38';
  for(const[X,Y1,Z]of[[.86,1.76,-.2],[1.12,1.4,-.24],[1.14,1.02,-.22]]){c2([.4,.86,.14],[X,Y1,Z],.1,.014,O,{k:.03,g:.55,s:[.1,1]});for(const t of[.45,.75])c2([.4+(X-.4)*t,.86+(Y1-.86)*t,.14+(Z-.14)*t],[.4+(X-.4)*t+.02,.86+(Y1-.86)*t+.24,.1+(Z-.14)*t],.045,.008,Y,{k:.02,g:.6,s:.8})}
  for(let i=0;i<4;i++)c([0,.74-i*.04,.04-i*.2],[0,1.24-i*.12,-.16-i*.22],.1,.012,i%2?O:L,{k:.03,g:.5,s:[0,.4]});c2([.22,1.0,.36],[.36,1.4,.1],.065,.012,L,{k:.03,g:.4});c([0,.98,.46],[0,1.3,.24],.065,.012,L,{k:.03,g:.4});e2([.34,.56,.1],[.18,.12,.2],D,{k:.03});p2([.34,.56,.1],[.22,.02,.24],L,{w:.01,g:.8});
  path(Array.from({length:15},(_,i)=>{const a=i/14*6.283;return[Math.sin(a)*.95,.16,Math.cos(a)*.95-.16]}),.035,.035,'#6fd8ff',{k:.004,g:.7,n:36})}},
shino:{neck:.75,leg:1.42,head:.92,col:{'#3aa84a':'#1f8a52','#7a3ad8':'#5a22c8'},eye:{iris:'#ff3a4a'},add({e,e2,c,c2,p,p2,path}){const P='#5a22c8',D='#17243a',Y='#ffcf3a',L='#b88aff',S='#e8f0ff';
  c2([.16,.68,-.16],[.74,1.4,-.5],.03,.02,D,{k:.01});for(const[r,X,Y1]of[[.2,.8,1.5]])for(let i=0;i<4;i++){const a=i*1.571+.4;c2([X,Y1,-.54],[X+Math.cos(a)*r*1.5,Y1+Math.sin(a)*r*1.5,-.54],.06,.008,i%2?S:L,{k:.02,g:.3})}e2([.8,1.5,-.52],[.05,.05,.05],Y,{k:.01});
  path([[.12,.8,-.2],[.5,1.0,-.64],[.4,.8,-1.04],[.76,1.0,-1.34]],.1,.03,P,{k:.03,s:1});path([[-.1,.8,-.2],[-.46,.8,-.6],[-.36,.56,-.98],[-.7,.66,-1.24]],.1,.03,P,{k:.03,s:1});e2([.28,.76,0],[.14,.09,.15],D,{k:.03});p2([.28,.76,0],[.18,.018,.19],Y);c2([.1,1.24,.06],[.3,1.72,-.28],.07,.012,L,{k:.04,g:.4});
  for(let i=0;i<6;i++){const a=i*1.05+.4;e([Math.sin(a)*.76,.3+(i%3)*.42,Math.cos(a)*.6-.1],[.05,.03,.05],i%2?L:'#c8f06a',{k:.002,g:.8,s:.8})}}},
enja:{neck:.6,leg:1.1,head:1,col:{'#d8261e':'#c01226'},eye:{iris:'#ffe27a'},add({e,e2,c,c2,p,p2,path}){const Y='#ffc42a',O='#ff7a1e',R='#c01226',K='#4a1420';
  for(let i=0;i<7;i++){const a=-.3+i*.36,r=.86+(i%2)*.2;c2([Math.cos(a)*.3,.92+Math.sin(a)*.26,-.14],[Math.cos(a)*r,.92+Math.sin(a)*r*.98,-.4],.11,.012,[Y,O,R][i%3],{k:.05,g:.6,s:[0,.7]});}
  path(Array.from({length:19},(_,i)=>{const a=i/18*6.283;return[Math.sin(a)*.62,1.1+Math.cos(a)*.62,-.34]}),.035,.035,Y,{k:.004,g:.8,n:44});for(const[x,h]of[[0,.44],[.12,.34],[.22,.22]])(x?c2:c)([x,1.44,.06],[x*1.5,1.5+h,-.14],.065,.012,x===.12?O:Y,{k:.03,g:.5});
  e([0,.98,.13],[.08,.1,.05],Y,{k:.01});e([0,.98,.17],[.05,.065,.035],O,{k:.004,g:1});for(let i=0;i<8;i++){const a=i*.785;e([Math.sin(a)*.86,.3+(i%3)*.34,Math.cos(a)*.76],[.045,.07,.045],i%2?Y:O,{k:.002,g:1,s:.9})}}},
kuro:{neck:.6,leg:1.3,head:.95,col:{'#232a42':'#181c30','#c8242e':'#d81a2a'},eye:{iris:'#ff5a1e'},add({e,e2,c,c2,p,p2,path}){const G='#f0b83a',K='#181c30',E='#ff9a2e',R='#d81a2a';
  for(const[X,Y1,Z,r]of[[1.02,1.6,-.5,.12],[1.16,1.16,-.54,.13],[.98,.74,-.5,.11]]){c2([.2,.96,-.26],[X,Y1,Z],.1,r*.3,R,{k:.04,g:.2,s:[0,.5]});c2([.3,1.0,-.28],[X*.96,Y1+.04,Z-.02],.03,.012,G,{k:.01,g:.6,s:[0,.5]})}
  c2([.4,1.04,0],[.76,1.5,-.12],.09,.012,G,{k:.03,g:.3});c2([.42,.98,0],[.84,1.1,-.08],.08,.012,G,{k:.03,g:.3});c2([.14,1.36,.12],[.34,1.94,.06],.065,.012,G,{k:.03,g:.3});p2([.16,.66,.24],[.12,.016,.1],E,{r:[0,0,.7],w:.01,g:1});
  c([.47,.0,.36],[.47,1.9,.36],.035,.03,K,{k:.004});c([.47,1.86,.36],[.47,2.4,.36],.11,.008,'#e8f0ff',{k:.01,g:.2});c([.47,1.86,.36],[.84,2.08,.36],.05,.008,G,{k:.01,g:.3});c([.47,1.86,.36],[.4,2.08,.36],.05,.008,G,{k:.01,g:.3})}},
garu:{neck:.5,leg:1.2,head:1,col:{'#1f6a4a':'#14563f'},eye:{iris:'#d8ff8a'},add({e,e2,c,c2,p,p2,path}){const Y='#ffc83a',M='#8ff0a8',D='#0f2e2c',L='#5fcc6a';
  path([[.2,1.5,.04],[.42,1.86,-.12],[.4,2.24,-.3],[.55,2.5,-.3]],.095,.016,Y,{k:.03,g:.4},1);c2([.4,1.9,-.14],[.72,2.04,-.14],.055,.01,Y,{k:.02,g:.4});c2([.6,1.14,-.04],[1.1,1.76,-.3],.12,.014,Y,{k:.03,g:.35});c2([.72,1.06,-.02],[1.24,1.36,-.26],.1,.014,M,{k:.03,g:.8});
  for(let i=0;i<4;i++)c([0,1.14-i*.2,-.34],[0,1.7-i*.24,-.86-i*.08],.13,.014,i%2?Y:M,{k:.04,g:.7});c2([.12,1.06,-.32],[.4,1.6,-.76],.1,.014,L,{k:.04,g:.5});
  path(Array.from({length:21},(_,i)=>{const a=i/20*6.283;return[Math.sin(a)*.98,1.1+Math.cos(a)*.98,-.7]}),.045,.045,M,{k:.004,g:1,n:52});for(let i=0;i<8;i++){const a=i*.785;c([Math.sin(a)*.98,1.1+Math.cos(a)*.98,-.7],[Math.sin(a)*1.24,1.1+Math.cos(a)*1.24,-.7],.07,.01,Y,{k:.004,g:.6})}}},
yaku:{neck:.5,leg:1.15,head:1,col:{'#4a1a7a':'#3a1a8a'},eye:{iris:'#ff3a2a'},add({e,e2,c,c2,p,p2,path}){const Y='#ffcf3a',R='#ff4a3a',A='#ffb46a',N='#3a1a8a',W='#fff6ea';
  /* さらに2つの首と、日輪 */
  path([[.1,.66,-.3],[.42,1.16,-.56],[.68,1.66,-.5],[.7,1.9,-.28]],.1,.09,N,{k:.03,g:2},1);e2([.71,1.97,-.2],[.14,.11,.18],W,{k:.05});e2([.72,1.93,-.04],[.095,.065,.11],W,{k:.04});p2([.71,2.06,-.22],[.05,.09,.22],R,{w:.012});e2([.645,2.0,-.08],[.026,.03,.03],R,{k:.004,g:1});e2([.79,2.0,-.08],[.026,.03,.03],R,{k:.004,g:1});c2([.65,2.06,-.28],[.58,2.34,-.46],.042,.01,Y,{k:.02,g:.6});c2([.78,2.06,-.28],[.9,2.32,-.46],.042,.01,Y,{k:.02,g:.6});
  for(const r of[.92,1.1])path(Array.from({length:25},(_,i)=>{const a=i/24*6.283;return[Math.sin(a)*r,1.5+Math.cos(a)*r,-.76]}),r>1?.022:.045,r>1?.022:.045,r>1?A:Y,{k:.004,g:.9,n:60});for(let i=0;i<16;i++){const a=i*.3927;c([Math.sin(a)*1.12,1.5+Math.cos(a)*1.12,-.76],[Math.sin(a)*(i%2?1.26:1.46),1.5+Math.cos(a)*(i%2?1.26:1.46),-.76],.06,.008,i%2?A:R,{k:.004,g:.9})}
  for(let i=0;i<8;i++){const a=i*.785;e([Math.sin(a)*1.1,.2+(i%3)*.1,Math.cos(a)*.96-.1],[.18,.1,.15],i%2?W:A,{k:.05,s:.7})}}}};
/* ===== 煙、灰、残り火のガシャのキャラクター ===== */
/* 炭のひび: 体の表面にそって、折れ線の光をのせる */
const ember=(q,pts,col,w=.02,o={})=>{for(let i=1;i<pts.length;i++)q(pts[i-1],pts[i],w,w*(i===pts.length-1?.4:.85),col,{k:.004,g:1,...o})};
/* ハイロウ: 燃えつきない火をむねに抱く、灰のオオカミ */
MODELS.haro=({e,e2,c,c2,p,p2,path})=>{const A='#8a8f9e',D='#3a3d4c',L='#d6d9e2',E='#ff7a2a',Y='#ffc04a';
  e([0,.54,-.16],[.26,.27,.44],A);e([0,.62,.14],[.27,.3,.26],L,{k:.08});e([0,.96,.24],[.25,.22,.25],A,{k:.09});e([0,.88,.48],[.12,.1,.17],L,{k:.06});p([0,.95,.63],[.05,.035,.05],D);
  c2([.13,1.1,.18],[.22,1.44,.06],.085,.012,A,{k:.05});p2([.18,1.24,.18],[.04,.12,.06],D);for(const[x,y,z,X,Y1,Z]of[[.2,.98,.12,.42,.94,-.06],[.2,.86,.12,.42,.76,-.02],[.17,.74,.16,.34,.58,.1]])c2([x,y,z],[X,Y1,Z],.09,.012,L,{k:.05,s:[0,.25]});
  c([0,1.14,.06],[0,1.36,-.2],.1,.012,D,{k:.05});c([0,1.0,-.06],[0,1.16,-.36],.11,.012,D,{k:.05});c([0,.82,-.22],[0,.98,-.5],.1,.012,D,{k:.05});
  for(const z of[.16,-.42]){c2([.17,.46,z],[.21,.22,z+.03],.105,.07,A,{k:.05});c2([.21,.24,z+.03],[.21,.09,z+.05],.075,.07,D,{k:.04});e2([.21,.055,z+.1],[.09,.055,.12],D,{k:.03});for(const d of[-.045,0,.045])c2([.21+d,.05,z+.19],[.21+d,.02,z+.26],.02,.005,L,{k:.008})}
  path([[0,.6,-.5],[.04,.72,-.76],[.1,.8,-1.0]],.07,.14,A,{k:.05,s:.4});c([.1,.8,-1.0],[.2,1.12,-1.34],.14,.012,E,{k:.05,g:.8,s:[.4,1]});c([.08,.8,-.98],[.02,1.16,-1.12],.11,.012,Y,{k:.05,g:.8,s:[.4,1]});c([.1,.74,-1.0],[.24,.82,-1.4],.1,.012,E,{k:.05,g:.8,s:[.4,1]});c([.06,.76,-.84],[-.04,1.02,-.98],.09,.012,D,{k:.05,s:[.3,.6]});
  e([0,.62,.36],[.075,.09,.06],E,{k:.01,g:1});p2([.09,.68,.36],[.07,.014,.08],E,{r:[0,0,.6],g:1,w:.004});p2([.1,.55,.34],[.08,.014,.08],E,{r:[0,0,-.5],g:1,w:.004});p2([.24,.56,-.2],[.08,.016,.16],E,{r:[.5,0,0],g:1,w:.004});p2([.24,.6,-.36],[.06,.016,.12],E,{r:[-.7,0,0],g:1,w:.004});p2([.2,.93,.36],[.05,.014,.1],E,{r:[.2,0,0],g:1,w:.004});
  return{eye:{x:.125,y:1.03,w:.14,h:.115,a:.6,st:'cool',iris:'#ff8a2a',line:'#14141c'},mouth:{k:'jag',y:.85,w:.14}}};
/* スミガラス: マッチの羽の先に、火がともる炭のカラス */
MODELS.sumi=({e,e2,c,c2,p,p2,path})=>{const K='#262430',D='#4a4658',E='#ff6a1e',Y='#ffc43a',R='#c8321e';
  e([0,.56,-.02],[.27,.32,.27],K);e([0,.56,.14],[.19,.25,.16],D,{k:.05});e([0,.96,.06],[.24,.22,.24],K,{k:.07});c([0,.95,.24],[0,.88,.6],.095,.014,Y,{k:.02});p([0,.905,.45],[.12,.012,.2],D,{w:.006});
  for(const[X,Y1,Z]of[[0,1.42,-.24],[.1,1.34,-.3],[.18,1.22,-.32]])(X?c2:c)([X*.5,1.1,0],[X,Y1,Z],.07,.012,X===.1?E:K,{k:.04,g:X===.1?.6:0,s:[0,.2]});
  for(const[X,Y1,Z,q]of[[.98,1.34,-.32,0],[1.08,1.06,-.32,1],[1.02,.8,-.28,0],[.84,.6,-.22,1],[.64,.46,-.14,0]]){const a=[.24,.76,-.02],m=a.map((v,i)=>v+([X,Y1,Z][i]-v)*.68);c2(a,m,.1,.07,q?D:K,{k:.03,s:[0,.35]});c2(m,[X,Y1,Z],.036,.034,'#f0d49a',{k:.012,s:[.35,.55]});e2([X,Y1,Z],[.075,.085,.07],R,{k:.012,s:.55});c2([X,Y1,Z],[X*1.09,Y1+.12,Z],.05,.008,E,{k:.02,g:1,s:[.55,.8]})}
  c2([.22,.8,.0],[.66,1.12,-.14],.09,.05,R,{k:.05,s:[0,.3]});for(const t of[-.05,0,.05])c([t*2,.4,-.2],[t*5,.24,-.72],.08,.012,t?K:E,{k:.04,g:t?0:.7,s:[0,.4]});
  c2([.1,.3,.02],[.13,.12,.05],.05,.035,Y,{k:.03});for(const d of[-.07,0,.07])c2([.13,.05,.06],[.13+d,.03,.2],.034,.01,Y,{k:.02});c2([.13,.05,.04],[.13,.03,-.08],.03,.01,Y,{k:.02});
  for(let i=0;i<4;i++)c2([.06+i*.025,.72-i*.1,.27],[.13+i*.01,.67-i*.1,.23],.022,.006,E,{k:.006,g:1});e([0,.76,.24],[.055,.055,.04],Y,{k:.006,g:1});
  return{eye:{x:.13,y:1.02,w:.14,h:.115,a:.55,st:'cool',iris:'#ffb02e',line:'#0c0a10',lite:'#ffe27a'}}};
/* ユラギツネ: 煙からうまれた、青白いキツネ */
MODELS.kasu=({e,e2,c,c2,p,p2,path})=>{const W='#e6ecf8',B='#7a96d8',D='#2c3a6a',M='#aab8ea',T='#7ff0ff';
  e([0,.52,.0],[.23,.3,.24],W);e([0,.62,.12],[.2,.2,.18],'#ffffff',{k:.05});e([0,1.02,.12],[.26,.22,.24],W,{k:.07});c([0,.97,.28],[0,.92,.58],.13,.03,W,{k:.05});p([0,.95,.58],[.035,.03,.04],D);
  c2([.14,1.14,.08],[.32,1.6,-.02],.115,.012,W,{k:.04});p2([.25,1.4,.1],[.045,.16,.08],B);c2([.29,1.52,0],[.33,1.62,-.03],.03,.008,D,{k:.01});c2([.2,.96,.14],[.38,.84,.06],.08,.012,W,{k:.05});p([0,1.16,.32],[.035,.06,.05],T,{g:1});p2([.09,1.17,.3],[.025,.045,.05],T,{g:1,r:[0,0,-.4]});
  for(const[a,b]of[[[.13,.5,.16],[.15,.1,.2]],[[.17,.38,-.14],[.2,.1,-.1]]]){c2(a,b,.085,.06,W,{k:.05});e2([b[0],.05,b[2]+.05],[.08,.055,.11],B,{k:.03});for(const d of[-.035,.035])p2([b[0]+d,.05,b[2]+.16],[.008,.05,.04],D)}
  const tail=(pts,two,q)=>path(pts,.05,.17,q,{k:.04,s:.9},two);tail([[0,.42,-.2],[0,.62,-.5],[0,1.04,-.66],[0,1.44,-.56]],0,M);tail([[.06,.4,-.2],[.32,.52,-.5],[.6,.86,-.62],[.68,1.2,-.5]],1,B);
  c([0,1.4,-.58],[.05,1.86,-.34],.17,.012,W,{k:.06,s:[.9,1.3]});c([0,1.42,-.58],[-.18,1.68,-.72],.1,.012,M,{k:.06,s:[.9,1.3]});c2([.68,1.16,-.5],[.58,1.58,-.32],.17,.012,W,{k:.06,s:[.9,1.3]});c2([.68,1.16,-.52],[.92,1.36,-.54],.1,.012,M,{k:.06,s:[.9,1.3]});
  e([0,.74,.06],[.23,.07,.22],D,{k:.02});e([0,.7,.28],[.06,.06,.04],T,{k:.005,g:1});c2([.05,.72,-.16],[.24,.56,-.52],.055,.012,D,{k:.02,s:[.1,.8]});
  return{eye:{x:.135,y:1.05,w:.145,h:.11,a:.5,st:'cool',iris:'#4fd8ff',line:'#141c3c'},mouth:{k:'cat',y:.88,w:.1}}};
/* ライガ: 着火ばこのよろいを着た、火の番人 */
MODELS.kun=({e,e2,c,c2,p,p2,path})=>{const S='#aeb6c8',D='#5a6278',O='#d8a640',E='#ff7a1e',Y='#ffd04a',K='#20222e',B='#6ad0ff';
  /* 胴: 角のまるい金属の箱 */
  for(const z of[.1,-.12]){c2([.25,.4,z],[.25,.94,z],.13,.13,S,{k:.05});c([-.2,.42,z],[.2,.42,z],.15,.15,S,{k:.05});c([-.2,.92,z],[.2,.92,z],.15,.15,S,{k:.05});c2([.1,.4,z],[.1,.94,z],.165,.165,S,{k:.08})}
  p([0,.9,0],[.6,.018,.5],K);for(const x of[0])p([x,.62,.28],[.19,.15,.1],O,{w:.012});p([0,.62,.3],[.1,.1,.1],E,{g:1});p([0,.6,.3],[.05,.06,.12],Y,{g:1});p2([.28,.5,.2],[.02,.22,.2],D);
  /* 風よけの中の顔 */
  for(const z of[.06,-.08])c([-.1,1.16,z],[.1,1.16,z],.15,.15,D,{k:.03});c([0,1.08,0],[0,1.3,0],.22,.21,D,{k:.03});p([0,1.2,.2],[.2,.085,.16],K);for(let i=-2;i<=2;i++)p([i*.085,1.36,.17],[.024,.024,.1],K);for(let i=-1;i<=1;i++)p([i*.1,1.06,.2],[.026,.026,.1],K);e([0,1.4,0],[.2,.03,.18],O,{k:.01});
  /* 頭の炎 */
  for(const[x,z,X,Y1,Z,w,q]of[[0,0,0,2.12,-.06,.17,E],[.1,0,.24,1.86,-.08,.11,E],[.04,.08,.06,1.8,.1,.1,Y]])(x?c2:c)([x,1.44,z],[X,Y1,Z],w,.01,q,{k:.05,g:.85,s:[.3,1.1]});c([0,1.46,.06],[0,1.68,.1],.08,.01,B,{k:.02,g:1,s:[.2,.6]});
  /* ひらいたふた(かたの盾)と、火をおこす歯車 */
  for(const z of[.08,-.14]){c([.5,1.02,z],[.74,1.34,z],.13,.13,S,{k:.05});c([.6,.98,z],[.84,1.28,z],.12,.12,S,{k:.05})}p([.72,1.14,.18],[.12,.1,.08],O,{r:[0,0,-.9],w:.01});e([-.5,1.04,-.02],[.2,.2,.13],O,{k:.02});for(let i=0;i<9;i++){const a=i*.698;c([-.5+Math.cos(a)*.16,1.04+Math.sin(a)*.16,-.02],[-.5+Math.cos(a)*.25,1.04+Math.sin(a)*.25,-.02],.04,.026,D,{k:.01})}
  c2([.44,.92,.02],[.62,.6,.14],.085,.08,K,{k:.03});c2([.62,.62,.13],[.6,.46,.32],.12,.13,S,{k:.03});p2([.61,.54,.2],[.2,.022,.2],O);for(const d of[-.06,.02,.09])c2([.58+d,.42,.4],[.57+d,.34,.48],.04,.03,D,{k:.01});
  c2([.18,.34,0],[.22,.18,.02],.12,.11,K,{k:.03});for(const z of[-.02,.14])c([.14,.09,z],[.32,.09,z],.09,.09,S,{k:.04});for(const z of[-.02,.14])c([-.14,.09,z],[-.32,.09,z],.09,.09,S,{k:.04});p2([.23,.1,.2],[.2,.02,.1],O);
  return{cell:.032,eye:{x:.085,y:1.205,w:.12,h:.08,a:.55,st:'cool',iris:'#ffc02e',lite:'#fff0a0',line:'#0c0e16'}}};
/* シエン: 紫の煙をまとい、先が燃える白い槍をもつ旅の男 */
MODELS.shien=({e,e2,c,c2,p,p2,path})=>{const K='#241c38',C='#3c2c62',S='#f2cfb6',H='#dcd6f0',P='#9a5af0',L='#d8b0ff',G='#d8a640',E='#ff5a1a',Y='#ffc84a',W='#f8f6f2',T='#d99a4e';
  /* 脚とブーツ */
  c2([.095,.86,0],[.12,.46,.02],.092,.068,K,{k:.04});c2([.12,.48,.02],[.13,.1,.0],.075,.06,'#17121f',{k:.02});e2([.13,.05,.06],[.065,.05,.14],'#17121f',{k:.02});e2([.12,.46,.03],[.082,.04,.082],G,{k:.01});
  /* 胴と長いコート */
  e([0,1.02,0],[.17,.22,.13],K,{k:.05});e([0,1.24,.0],[.24,.17,.15],C,{k:.05});p([0,1.16,.14],[.07,.3,.08],W);p([0,1.1,.16],[.022,.22,.08],P);p([0,.92,.0],[.24,.032,.24],G,{w:.01});e([0,.92,.13],[.05,.042,.03],E,{k:.004,g:1});
  for(const[x,X,Y1,Z,q,w]of[[.0,.0,.22,-.46,C,.14],[.11,.2,.2,-.42,C,.14],[.17,.36,.3,-.3,C,.12],[.17,.33,.42,.0,C,.09]])(x?c2:c)([x,.98,-.06],[X,Y1,Z],.1,w,q,{k:.05,s:[0,.45]});for(const[x,y,z,X,Y1,Z,q]of[[0,.24,-.46,.06,.05,-.78,P],[.2,.22,-.42,.34,.06,-.7,L],[.36,.32,-.3,.6,.14,-.44,P]])(x?c2:c)([x,y,z],[X,Y1,Z],.11,.01,q,{k:.05,g:.35,s:[.45,1]});
  /* えりと、煙のマフラー */
  c2([.09,1.36,.02],[.2,1.52,-.05],.06,.02,C,{k:.02});e([0,1.4,.03],[.15,.06,.14],P,{k:.03,g:.25});path([[-.1,1.4,-.08],[-.26,1.34,-.36],[-.2,1.52,-.7],[-.42,1.46,-1.0]],.075,.012,P,{k:.03,g:.35,s:1});path([[-.04,1.4,-.1],[-.1,1.2,-.4],[-.02,1.3,-.72],[-.16,1.14,-.98]],.065,.012,L,{k:.03,g:.35,s:1});
  /* 顔、長い髪、帽子 */
  c([0,1.36,.0],[0,1.5,.02],.055,.055,S,{k:.02});e([0,1.64,.03],[.125,.15,.13],S,{k:.02});e([0,1.55,.07],[.075,.065,.08],S,{k:.04});e([0,1.62,.165],[.015,.03,.02],S,{k:.02});c2([.008,1.575,.165],[.062,1.545,.135],.016,.006,'#b8b0d0',{k:.012});c([0,1.505,.13],[0,1.42,.14],.034,.008,'#b8b0d0',{k:.02});p2([.1,1.53,.07],[.03,.07,.07],'#b8b0d0');
  for(const[x,y,z,X,Y1,Z,w]of[[.1,1.72,-.02,.15,1.42,.02,.05],[.06,1.7,-.1,.12,1.2,-.16,.08],[.0,1.7,-.12,.0,1.1,-.2,.09],[.11,1.74,.1,.135,1.56,.12,.028]])(x?c2:c)([x,y,z],[X,Y1,Z],w,.01,H,{k:.02,s:[0,.3]});c([.03,1.76,.13],[-.05,1.64,.17],.035,.008,H,{k:.02});
  e([0,1.78,.01],[.33,.03,.3],K,{k:.02,r:[.08,0,0]});c([0,1.8,0],[0,1.92,-.02],.15,.135,K,{k:.03});e([0,1.82,0],[.162,.03,.16],P,{k:.006,g:.4});c([.14,1.84,-.02],[.3,2.02,-.2],.03,.008,L,{k:.01,g:.4});
  /* 腕 */
  c2([.25,1.3,0],[.36,1.06,.04],.075,.062,C,{k:.04});e2([.26,1.33,0],[.11,.075,.11],G,{k:.02});c([.36,1.06,.04],[.44,1.04,.28],.06,.055,C,{k:.03});e([.45,1.04,.32],[.055,.06,.06],'#17121f',{k:.02});c([-.36,1.06,.04],[-.33,.84,.14],.06,.055,C,{k:.03});e([-.33,.79,.16],[.05,.065,.055],'#17121f',{k:.02});
  /* 白い槍: 持ち手は琥珀色、先は燃えて灰になっていく */
  c([.46,.16,.36],[.46,.86,.33],.05,.05,T,{k:.003});c([.46,.86,.33],[.46,1.86,.29],.05,.05,W,{k:.003});for(const y of[.86,.92])e([.46,y,.33],[.056,.012,.056],G,{k:.002});c([.46,1.86,.29],[.46,1.94,.287],.051,.047,'#8a8790',{k:.003});e([.46,1.96,.286],[.052,.045,.052],E,{k:.006,g:1});c([.46,1.98,.286],[.46,2.36,.24],.06,.006,Y,{k:.03,g:1,s:[.1,.5]});c([.46,1.98,.286],[.56,2.2,.26],.04,.006,E,{k:.03,g:1,s:[.1,.5]});path([[.46,2.2,.26],[.34,2.36,.16],[.46,2.52,.06],[.36,2.68,-.04]],.022,.045,L,{k:.03,g:.35,s:.9});c([.46,.16,.36],[.46,.02,.366],.03,.008,G,{k:.004});
  return{cell:.027,eye:{x:.05,y:1.655,w:.078,h:.05,a:.16,st:'cool',iris:'#b46aff',lite:'#ecd0ff',line:'#2a1c3a'}}};
/* オキビ: 炭のうろこの下で、火がねむる竜 */
MODELS.okibi=({e,e2,c,c2,p,p2,path})=>{const K='#2a2228',D='#4c3e44',E='#ff6a1a',Y='#ffc23a',R='#b8260e';
  e([0,.6,-.04],[.34,.38,.34],K);e([0,.56,.14],[.23,.32,.22],D,{k:.05});for(let i=0;i<5;i++)p([0,.34+i*.11,.28],[.2,.016,.14],E,{g:1,w:.004});path([[0,.86,.04],[0,1.08,.02],[0,1.26,.12]],.2,.16,K,{k:.06});e([0,1.38,.16],[.24,.2,.24],K,{k:.06});c([0,1.34,.3],[0,1.26,.72],.15,.09,K,{k:.05});c([0,1.22,.3],[0,1.17,.66],.11,.06,R,{k:.02});p2([.05,1.33,.78],[.02,.018,.05],E,{g:1});p([0,1.24,.52],[.24,.02,.34],E,{g:1,w:.004});
  for(let i=0;i<3;i++)c2([.1-i*.01,1.24,.46+i*.11],[.105-i*.01,1.15,.475+i*.11],.024,.005,'#fff3e0',{k:.006});
  path([[.13,1.5,.1],[.28,1.72,-.08],[.3,1.96,-.32],[.46,2.1,-.44]],.075,.012,D,{k:.03},1);c2([.27,1.72,-.08],[.36,1.88,-.24],.035,.01,E,{k:.006,g:1});c2([.2,1.36,.04],[.44,1.44,-.2],.07,.01,D,{k:.03});c([0,1.54,.24],[0,1.76,.02],.06,.01,E,{k:.03,g:.8});
  /* つばさ: 炭の骨と、残り火の膜 */
  c2([.2,.96,-.2],[.62,1.56,-.44],.08,.05,K,{k:.04,s:[0,.4]});c2([.62,1.56,-.44],[.8,1.86,-.5],.05,.01,D,{k:.02,s:[.4,.4]});for(const[X,Y1,Z]of[[1.3,1.38,-.6],[1.2,1.0,-.58],[.92,.7,-.5]]){c2([.62,1.54,-.44],[X,Y1,Z],.045,.012,K,{k:.02,s:[.4,.8]});}for(const[x,y,X,Y1,w,q]of[[.62,1.5,1.22,1.24,.1,R],[.6,1.44,1.06,.98,.11,R],[.52,1.32,.84,.72,.11,R],[.42,1.16,.62,.62,.1,R],[.62,1.46,1.0,1.18,.05,E],[.56,1.38,.86,.9,.05,E]])c2([x,y,-.42],[X,Y1,-.56],w,.012,q,{k:.03,g:q===E?.9:.35,s:[.4,.8]});
  c2([.3,.82,.04],[.46,.6,.2],.09,.075,K,{k:.05});c2([.46,.6,.2],[.42,.58,.4],.07,.06,D,{k:.03});for(const d of[-.05,0,.05])c2([.42+d,.58,.42],[.42+d*1.4,.5,.54],.026,.005,Y,{k:.008,g:.4});
  c2([.2,.36,-.02],[.32,.22,.08],.17,.12,K,{k:.05});c2([.32,.22,.08],[.3,.08,.1],.1,.09,D,{k:.03});e2([.3,.065,.2],[.12,.065,.18],K,{k:.03});for(const d of[-.07,0,.07])c2([.3+d,.05,.34],[.3+d*1.2,.02,.46],.03,.006,Y,{k:.008,g:.4});
  path([[0,.44,-.3],[0,.22,-.66],[.14,.2,-1.0],[.36,.46,-1.14]],.19,.06,K,{k:.05});c([.34,.44,-1.13],[.46,.86,-1.1],.13,.01,E,{k:.04,g:.9,s:[.2,.9]});c([.34,.44,-1.13],[.6,.62,-1.08],.08,.01,Y,{k:.04,g:.9,s:[.2,.9]});for(const[y,z,h]of[[1.16,-.12,.2],[.94,-.28,.22],[.7,-.36,.2],[.42,-.58,.18],[.34,-.84,.14]])c([0,y,z],[0,y+h,z-h*.8],.075,.01,E,{k:.03,g:.8});
  for(const[y,z,a]of[[.74,.02,.6],[.56,-.14,-.6],[.7,-.24,.4]])p2([.34,y,z],[.1,.016,.14],E,{r:[a,0,0],g:1,w:.004});p2([.23,.3,.12],[.12,.016,.14],E,{r:[0,0,.5],g:1,w:.004});
  return{cell:.032,eye:{x:.135,y:1.43,w:.145,h:.11,a:.6,st:'cool',iris:'#ffb01e',lite:'#fff0a0',line:'#120a0c'}}};
/* カイオウ(極): 灰の玉座からたちあがった、獅子の王 */
MODELS.kaio=({e,e2,c,c2,p,p2,path})=>{const A='#c8c4c8',D='#34303a',G='#e8b040',E='#ff5a1a',Y='#ffc84a',W='#f4f0ee',K='#1c1a22';
  e([0,.74,-.02],[.38,.42,.33],D);e([0,1.0,.04],[.46,.27,.33],G,{k:.03});p([0,1.0,.24],[.05,.26,.2],K);p2([.2,1.04,.26],[.17,.02,.16],K,{r:[0,0,.45]});e([0,1.0,.34],[.1,.11,.05],E,{k:.006,g:1});for(let i=0;i<4;i++)p([0,.48+i*.1,.24],[.28,.016,.18],E,{g:1,w:.004});
  /* たてがみ: 内は灰、外は火 */
  for(let i=0;i<13;i++){const a=-2.45+i*4.9/12,s=Math.sin(a),k=Math.cos(a);const m=i%2?.62:.74,X=s*m,Q=1.46+k*m,z=-.16-m*.16;c([s*.2,1.48+k*.18,-.02],[s*.5,1.46+k*.5,-.18],.15,.014,i%2?A:'#8e8a92',{k:.05,s:[0,.2]});c([s*.3,1.47+k*.3,-.1],[X,Q,z],.052,.05,W,{k:.006,s:[.1,.3]});c([X,Q,z],[X+s*.04,Q+k*.04,z-.01],.052,.05,'#77737c',{k:.004,s:.3});e([X+s*.06,Q+k*.06,z-.012],[.055,.055,.055],E,{k:.006,g:1,s:.3});c([X+s*.06,Q+k*.06,z-.012],[s*(m+.34),1.46+k*(m+.34)+.05,z-.12],.06,.008,i%2?Y:E,{k:.02,g:.9,s:[.3,1]})}
  e([0,1.46,.12],[.28,.26,.26],A,{k:.05});e([0,1.36,.36],[.16,.12,.14],W,{k:.05});p([0,1.43,.47],[.065,.045,.07],K);e([0,1.26,.32],[.1,.09,.1],W,{k:.03});for(const x of[.06])c2([x,1.32,.46],[x,1.22,.49],.022,.005,'#ffffff',{k:.004});
  /* 王冠 */
  e([0,1.71,.1],[.19,.05,.18],G,{k:.01});for(const[x,h]of[[0,.26],[.1,.2],[.18,.14]]){const q=x?c2:c;q([x,1.72,.14-x*.5],[x*1.3,1.72+h,.12-x*.5],.034,.033,'#d99a4e',{k:.006});q([x*1.3,1.72+h,.12-x*.5],[x*1.5,1.72+h*1.7,.1-x*.5],.033,.03,W,{k:.003});(x?e2:e)([x*1.5,1.73+h*1.7,.1-x*.5],[.036,.034,.036],E,{k:.004,g:1})}e([0,1.76,.28],[.035,.045,.025],E,{k:.004,g:1});
  e2([.56,1.1,-.02],[.26,.19,.26],G,{r:[0,0,-.35],k:.02});p2([.56,1.08,-.02],[.3,.028,.3],K,{r:[0,0,-.35]});for(const[X,Y1]of[[.8,1.5],[.96,1.28]])c2([.6,1.14,-.02],[X,Y1,-.14],.085,.01,E,{k:.02,g:.8,s:[0,.3]});
  c2([.56,1.0,.02],[.68,.7,.16],.13,.11,D,{k:.04});c2([.68,.72,.16],[.62,.56,.4],.13,.12,G,{k:.02});e2([.61,.54,.46],[.13,.13,.13],A,{k:.03});for(const d of[-.08,0,.08])c2([.61+d,.52,.56],[.6+d*1.2,.42,.68],.034,.006,E,{k:.008,g:.8});
  c2([.2,.44,-.0],[.28,.24,.06],.17,.13,D,{k:.05});e2([.28,.26,.14],[.12,.14,.09],G,{k:.02});e2([.29,.085,.14],[.16,.09,.22],A,{k:.03});for(const d of[-.08,0,.08])c2([.29+d,.06,.32],[.29+d*1.2,.02,.44],.034,.006,E,{k:.008,g:.8});
  /* やぶれた灰のマント */
  for(const[x,X,Y1,Z,q]of[[0,0,.12,-.74,D],[.16,.26,.18,-.7,K],[.3,.54,.3,-.6,D],[.38,.8,.5,-.5,K]]){(x?c2:c)([x,1.1,-.24],[X,Y1,Z],.12,.1,q,{k:.05,s:[0,.6]});(x?c2:c)([X,Y1+.02,Z],[X*1.1,Y1-.02,Z-.16],.09,.02,E,{k:.03,g:.8,s:[.6,.8]})}
  return{cell:.04,eye:{x:.13,y:1.52,w:.16,h:.12,a:.6,st:'boss',iris:'#ff7a1e',lite:'#ffe07a',line:'#120c12'}}};
/* コクエン(幻): 赤い雷をまとう、黒い煙の魔王 */
MODELS.koku=({e,e2,c,c2,p,p2,path})=>{const K='#14101c',D='#2e2440',S='#4a3a5c',R='#ff1e3a',L='#ff8a9a',W='#f4eefc',P='#6a2a9a';
  /* 下半身は、うずまく煙 */
  path([[0,.92,-.02],[.1,.66,-.12],[-.12,.42,-.16],[.16,.22,-.1],[-.1,.1,.04]],.27,.42,K,{k:.08,s:.4});for(let i=0;i<9;i++){const a=i/9*6.283+.3,r=.52+(i%2)*.2;const q=i%3===0?P:i%3===1?D:S,X=Math.sin(a),Z=Math.cos(a);path([[X*.3,.2,Z*.3-.08],[X*r,.1,Z*r-.08],[X*(r+.22)+Z*.16,.16+(i%3)*.05,Z*(r+.22)-X*.16-.08],[X*(r+.26)+Z*.32,.36+(i%3)*.1,Z*(r+.26)-X*.32-.08]],.17,.012,q,{k:.07,s:1})}for(const[x,X,Y1,Z]of[[.2,.8,.46,.12],[.2,.9,.3,-.4]])c2([x,.3,-.1],[X,Y1,Z],.15,.012,D,{k:.08,s:[.3,1.2]});
  e([0,1.1,0],[.31,.33,.24],K,{k:.08});e([0,1.26,.04],[.4,.18,.24],S,{k:.04});p([0,1.16,.2],[.018,.22,.14],R,{g:1,w:.004});for(const[y,a]of[[1.24,.5],[1.12,.35],[1.0,.2]])p2([.14,y,.18],[.13,.014,.14],R,{r:[0,0,a],g:1,w:.004});e([0,1.26,.24],[.085,.1,.05],R,{k:.004,g:1});e([0,1.26,.28],[.04,.06,.03],'#fff0f0',{k:.002,g:1});
  e([0,1.66,.04],[.22,.24,.23],K,{k:.03});c([0,1.6,.2],[0,1.44,.24],.09,.03,W,{k:.02});e2([.09,1.68,.2],[.1,.11,.07],W,{k:.04});p([0,1.57,.26],[.12,.012,.1],K);for(const x of[.03,.075])p2([x,1.56,.26],[.007,.05,.08],K);p2([.17,1.6,.2],[.018,.13,.1],R,{r:[0,0,-.2],g:1,w:.004});
  /* 角: ねじれた4本と、赤い芯 */
  path([[.14,1.82,.04],[.34,1.98,-.08],[.44,2.26,-.06],[.3,2.56,.04]],.085,.01,S,{k:.03,g:.05},1);path([[.17,1.74,-.04],[.46,1.78,-.16],[.68,1.96,-.18],[.74,2.2,-.1]],.07,.01,K,{k:.03},1);ember(c2,[[.3,1.94,.0],[.42,2.14,.0],[.41,2.34,.03]],R,.022);c([0,1.86,.12],[0,2.18,-.06],.06,.01,R,{k:.02,g:.9});
  /* 肩と腕 */
  e2([.5,1.34,-.02],[.23,.16,.22],K,{r:[0,0,-.4],k:.03});p2([.5,1.32,-.02],[.27,.02,.27],R,{r:[0,0,-.4],g:1,w:.006});for(const[X,Y1,Z]of[[.7,1.78,-.16],[.9,1.6,-.18],[.98,1.36,-.14]])c2([.54,1.38,-.04],[X,Y1,Z],.08,.008,X===.9?R:S,{k:.02,g:X===.9?.8:0});
  c2([.52,1.24,.02],[.72,.98,.14],.1,.075,D,{k:.04});c2([.72,.98,.14],[.7,.92,.4],.075,.08,K,{k:.03});e2([.7,.92,.44],[.1,.09,.1],S,{k:.02});for(const[d,y]of[[-.08,.0],[-.03,-.03],[.03,-.03],[.09,0]])c2([.7+d,.92+y,.5],[.7+d*1.9,.86+y*2,.72],.032,.005,R,{k:.006,g:.9});
  /* キセルの杖: 火皿の残り火から、黒い煙が立ちのぼる */
  c([.7,.3,.52],[.72,1.9,.44],.028,.032,'#5a1a22',{k:.004});for(const[y,h]of[[.3,.2],[1.6,.36]])c([.7+(y-.3)*.0125,y,.52-(y-.3)*.05],[.7+(y+h-.3)*.0125,y+h,.52-(y+h-.3)*.05],.038,.04,'#e0ac44',{k:.004});path([[.72,1.94,.44],[.72,2.08,.46],[.72,2.14,.58]],.04,.045,'#e0ac44',{k:.01});c([.72,2.13,.6],[.72,2.26,.61],.06,.1,'#e0ac44',{k:.02});e([.72,2.28,.61],[.08,.035,.08],R,{k:.004,g:1});path([[.72,2.3,.6],[.82,2.44,.52],[.66,2.6,.44],[.8,2.8,.3]],.06,.012,D,{k:.04,s:1.1});
  /* せなかの、煙のつばさ */
  for(const[X,Y1,Z,q,r]of[[.92,2.3,-.62,K,.16],[1.2,1.98,-.66,P,.15],[1.3,1.6,-.64,D,.14],[1.16,1.24,-.56,K,.12]]){const a=[.18,1.3,-.2],m=a.map((v,i)=>v+([X,Y1,Z][i]-v)*.6);c2(a,m,.1,r,q,{k:.05,s:[0,.6]});c2(m,[X,Y1,Z],r,.01,q,{k:.05,s:[.6,1.2]});ember(c2,[[a[0]+.1,a[1]+(Y1-a[1])*.2,-.2],m.map((v,i)=>v+[0,.02,.13][i]),[X*.92,a[1]+(Y1-a[1])*.86,Z+.1]],R,.02,{s:[.3,.9]})}
  return{cell:.038,eye:{x:.095,y:1.7,w:.15,h:.1,a:.7,st:'boss',iris:'#ff1e3a',lite:'#ffb0b8',line:'#0a0410'}}};
/* 進化後 */
const loop=(r,y,z,n=24)=>Array.from({length:n+1},(_,i)=>{const a=i/n*6.283;return[Math.sin(a)*r,y+Math.cos(a)*r,z]});
const FORMS7={
haro:{neck:.7,leg:1.25,head:1,col:{'#8a8f9e':'#6c7184'},eye:{iris:'#ffc02e'},add({e,e2,c,c2,p,p2,path}){const E='#ff7a2a',Y='#ffc04a',D='#3a3d4c',L='#d6d9e2';
  for(const[y,z,h]of[[1.2,.06,.5],[1.06,-.12,.5],[.86,-.3,.44],[.7,-.48,.34]])c([0,y,z],[0,y+h*.8,z-h],.12,.012,E,{k:.04,g:.8,s:[.1,.8]});for(const[X,Y1,Z]of[[.52,1.16,-.22],[.56,.86,-.18],[.46,.6,-.02]])c2([.2,.92,.08],[X,Y1,Z],.11,.012,L,{k:.05,s:[0,.4]});c2([.2,1.16,.12],[.46,1.5,-.18],.07,.01,D,{k:.03});
  path([[.04,.6,-.5],[.26,.72,-.8],[.46,.86,-.98]],.06,.12,D,{k:.05,s:.5},1);c2([.46,.86,-.98],[.7,1.3,-1.22],.12,.012,E,{k:.05,g:.8,s:[.5,1.1]});c2([.44,.86,-.98],[.4,1.26,-1.08],.09,.012,Y,{k:.05,g:.8,s:[.5,1.1]});c2([.46,.82,-.98],[.82,.98,-1.2],.08,.012,E,{k:.05,g:.8,s:[.5,1.1]});for(const z of[.24,-.34])c2([.26,.2,z],[.42,.4,z-.2],.055,.008,E,{k:.02,g:.8,s:[0,.4]})}},
sumi:{neck:.72,leg:1.2,head:.95,col:{'#c8321e':'#ff3a1e'},eye:{iris:'#ff4a1e'},add({e,e2,c,c2,p,p2,path}){const E='#ff6a1e',Y='#ffc43a',K='#262430';
  for(const[X,Y1,Z,q]of[[1.2,1.8,-.42,Y],[1.4,1.44,-.46,E],[1.38,1.04,-.42,Y]]){c2([.3,.9,-.06],[X*.72,.9+(Y1-.9)*.72,Z*.8],.1,.09,K,{k:.03,s:[0,.5]});c2([X*.72,.9+(Y1-.9)*.72,Z*.8],[X,Y1,Z],.09,.01,q,{k:.02,g:.9,s:[.5,1]})}
  for(const[x,X,Y1,Z]of[[.03,.16,.36,-1.1],[.06,.42,.3,-.98],[.0,.0,.5,-1.2]])(x?c2:c)([x,.44,-.2],[X,Y1,Z],.085,.012,x===.06?E:K,{k:.04,g:x===.06?.7:0,s:[0,.9]});c2([.13,.44,-.94],[.18,.36,-1.16],.05,.01,Y,{k:.02,g:.9,s:[.7,.9]});c([0,1.16,.1],[0,1.72,-.24],.08,.012,E,{k:.04,g:.8,s:[0,.4]});c2([.12,1.1,.06],[.3,1.56,-.28],.07,.012,Y,{k:.04,g:.8,s:[0,.4]});for(let i=0;i<6;i++){const a=i*1.05;e([Math.sin(a)*.8,.3+(i%3)*.4,Math.cos(a)*.6],[.035,.055,.035],i%2?Y:E,{k:.002,g:1,s:1})}}},
kasu:{neck:.72,leg:1.35,head:.95,col:{'#2c3a6a':'#3a2a7a'},eye:{iris:'#b48cff'},add({e,e2,c,c2,p,p2,path}){const W='#e6ecf8',B='#7a96d8',M='#aab8ea',T='#7ff0ff',V='#b48cff';
  for(const[pts,q,t]of[[[[.06,.44,-.24],[.5,.5,-.56],[.96,.7,-.66],[1.16,1.0,-.56]],M,[1.06,1.4,-.36]],[[[.04,.46,-.24],[.3,.78,-.66],[.44,1.3,-.86],[.42,1.62,-.78]],V,[.5,2.08,-.5]],[[[.06,.4,-.22],[.42,.32,-.5],[.86,.3,-.6],[1.1,.44,-.56]],B,[1.3,.7,-.4]]]){path(pts,.08,.15,q,{k:.04,s:1},1);c2(pts[3],t,.15,.012,W,{k:.06,s:[1,1.5]})}
  for(let i=0;i<5;i++){const a=(i-2)*.62;e([Math.sin(a)*.78,1.62+Math.cos(a)*.5,-.2],[.06,.085,.06],T,{k:.002,g:1,s:.9})}c2([.09,1.2,.18],[.16,1.46,.1],.03,.008,T,{k:.01,g:1})}},
kun:{neck:.42,leg:1.4,head:1,col:{'#aeb6c8':'#33384e','#5a6278':'#191b28'},eye:{iris:'#ffe04a'},add({e,e2,c,c2,p,p2,path}){const E='#ff7a1e',Y='#ffd04a',O='#d8a640',B='#6ad0ff',S='#33384e';
  for(const[X,Y1,Z,w,q]of[[.46,2.1,-.14,.12,E],[.66,1.8,-.16,.1,Y],[.2,2.36,-.1,.12,Y]])c2([.08,1.46,-.04],[X,Y1,Z],w,.01,q,{k:.05,g:.9,s:[.3,1.3]});c([0,1.5,0],[0,2.62,-.12],.14,.01,E,{k:.05,g:.9,s:[.3,1.4]});c2([.08,1.4,.1],[.3,1.62,.12],.05,.01,O,{k:.02});
  for(const z of[.08,-.14]){c([-.5,1.02,z],[-.74,1.34,z],.13,.13,S,{k:.05});c([-.6,.98,z],[-.84,1.28,z],.12,.12,S,{k:.05})}p([-.72,1.14,.18],[.12,.1,.08],O,{r:[0,0,.9],w:.01});c2([.84,1.36,-.04],[1.0,1.78,-.1],.1,.01,E,{k:.03,g:.9,s:[.1,.9]});c2([.92,1.3,-.04],[1.2,1.5,-.1],.08,.01,Y,{k:.03,g:.9,s:[.1,.9]});c2([.6,.5,.38],[.62,.62,.78],.09,.01,B,{k:.03,g:1,s:[.1,.7]})}},
shien:{neck:.8,leg:1.08,head:1,col:{'#241c38':'#1a1230','#3c2c62':'#4a2a8a'},eye:{iris:'#ff6ad8'},add({e,e2,c,c2,p,p2,path}){const P='#9a5af0',L='#d8b0ff',G='#d8a640',E='#ff5a1a',Y='#ffc84a',V='#6a3ac8';
  /* 煙のつばさ */
  for(const[X,Y1,Z,q]of[[.72,2.1,-.5,P],[.98,1.76,-.56,L],[1.04,1.38,-.54,P],[.9,1.0,-.5,V],[.66,.7,-.44,L]]){c2([.1,1.3,-.12],[X*.62,1.3+(Y1-1.3)*.62,Z*.8],.06,.1,q,{k:.05,g:.25,s:[0,.7]});c2([X*.62,1.3+(Y1-1.3)*.62,Z*.8],[X,Y1,Z],.1,.01,q,{k:.05,g:.35,s:[.7,1.4]})}
  c2([.3,1.38,0],[.5,1.6,-.08],.06,.01,G,{k:.02});c2([.14,1.8,-.02],[.4,2.1,-.18],.05,.01,G,{k:.02,g:.2});path(loop(.3,1.86,-.16,18),.016,.016,'#ff6ad8',{k:.004,g:1,n:36});
  for(const[X,Y1,Z]of[[.72,2.36,.24],[.2,2.36,.3]])c([.46,1.98,.286],[X,Y1,Z],.05,.006,E,{k:.03,g:1,s:[.1,.7]});c([.46,1.98,.286],[.46,2.62,.22],.07,.006,Y,{k:.03,g:1,s:[.1,.7]});path([[.46,1.2,.32],[.6,1.36,.36],[.46,1.52,.42],[.32,1.68,.32],[.46,1.84,.22]],.03,.012,P,{k:.01,g:.6,s:.5})}},
okibi:{neck:.5,leg:1.2,head:1,col:{'#2a2228':'#1e181e','#b8260e':'#e83a10'},eye:{iris:'#ffe04a'},add({e,e2,c,c2,p,p2,path}){const E='#ff6a1a',Y='#ffc23a',K='#1e181e',D='#4c3e44';
  for(const[X,Y1,Z]of[[1.5,1.94,-.7],[1.62,1.5,-.7]]){c2([.62,1.56,-.46],[X,Y1,Z],.07,.012,E,{k:.03,g:.9,s:[.4,1.1]})}c2([.8,1.84,-.5],[.96,2.3,-.5],.06,.01,Y,{k:.02,g:.8,s:[.4,.7]});c2([.16,1.5,.06],[.52,1.78,-.3],.07,.01,E,{k:.03,g:.7});c([0,1.58,.18],[0,2.04,-.14],.075,.012,Y,{k:.03,g:.9});c2([.36,.94,-.02],[.66,1.2,-.16],.1,.012,D,{k:.03});
  for(let i=0;i<4;i++)c([0,1.2-i*.24,-.14-i*.12],[0,1.66-i*.26,-.56-i*.14],.1,.012,i%2?Y:E,{k:.03,g:.9,s:[0,.4]});c([.36,.46,-1.13],[.5,1.2,-1.04],.13,.01,Y,{k:.04,g:.9,s:[.2,1.2]});e([0,.84,.24],[.08,.1,.05],Y,{k:.01,g:1});for(let i=0;i<8;i++){const a=i*.785;e([Math.sin(a)*.9,.24+(i%3)*.36,Math.cos(a)*.76],[.04,.06,.04],i%2?Y:E,{k:.002,g:1,s:1})}}},
kaio:{neck:.5,leg:1.2,head:1,col:{'#34303a':'#26222c','#c8c4c8':'#e6e2e6'},eye:{iris:'#ffd04a'},add({e,e2,c,c2,p,p2,path}){const E='#ff5a1a',Y='#ffc84a',G='#e8b040',K='#1c1a22',W='#f4f0ee';
  for(let i=0;i<11;i++){const a=-2.2+i*.44;c([Math.sin(a)*.4,1.47+Math.cos(a)*.42,-.26],[Math.sin(a)*(i%2?1.0:1.14),1.47+Math.cos(a)*(i%2?1.02:1.18),-.62],.13,.012,i%2?Y:E,{k:.04,g:.85,s:[.2,1.1]})}
  for(const[x,h]of[[0,.62],[.12,.46],[.22,.32]])(x?c2:c)([x,1.74,.1-x*.5],[x*1.9,1.74+h,-.02-x*.5],.05,.008,G,{k:.01,g:.4});c2([.6,1.16,-.02],[1.06,1.78,-.2],.11,.012,G,{k:.02,g:.2});c2([.66,1.08,-.02],[1.2,1.36,-.2],.1,.012,G,{k:.02,g:.2});
  /* 大剣 */
  c([.62,.54,.5],[.62,.5,.24],.04,.036,K,{k:.004});c([.42,.56,.58],[.82,.56,.58],.045,.045,G,{k:.01});c([.62,.56,.56],[.66,1.16,1.6],.12,.012,W,{k:.01,g:.15});c([.62,.6,.6],[.655,1.1,1.48],.045,.008,E,{k:.002,g:1})}},
koku:{neck:.8,leg:1.1,head:1,col:{'#6a2a9a':'#8a1a4a'},eye:{iris:'#ffffff'},add({e,e2,c,c2,p,p2,path}){const K='#14101c',R='#ff1e3a',S='#4a3a5c',D='#2e2440',P='#8a1a4a';
  for(const[X,Y1,Z,q]of[[1.24,2.76,-.78,K],[1.62,2.3,-.82,P],[1.72,1.8,-.8,K]]){const a=[.24,1.4,-.28],m=a.map((v,i)=>v+([X,Y1,Z][i]-v)*.6);c2(a,m,.1,.16,q,{k:.05,s:[0,.7]});c2(m,[X,Y1,Z],.16,.01,q,{k:.05,s:[.7,1.4]});ember(c2,[[a[0]+.14,a[1]+(Y1-a[1])*.24,-.26],m.map((v,i)=>v+[0,.02,.14][i]),[X*.93,a[1]+(Y1-a[1])*.88,Z+.1]],R,.024,{s:[.3,1.1]})}
  /* うしろの、欠けた赤い輪と、とげ */
  path(loop(.86,1.66,-.5).slice(3,23),.045,.012,R,{k:.004,g:1,n:44});for(let i=0;i<9;i++){const a=.6+i*.63;c([Math.sin(a)*.86,1.66+Math.cos(a)*.86,-.5],[Math.sin(a)*(i%2?1.02:1.16),1.66+Math.cos(a)*(i%2?1.02:1.16),-.52],.055,.006,R,{k:.004,g:1})}
  c([0,1.86,.06],[0,2.62,-.14],.085,.01,S,{k:.03});ember(c,[[0,2.0,.12],[0,2.24,.05],[0,2.46,-.02]],R,.024);path([[.13,1.86,.08],[.2,2.16,.12],[.16,2.42,.2]],.06,.01,K,{k:.03},1);for(let i=0;i<6;i++){const a=i*1.05+.3;c([Math.sin(a)*.95,.5+(i%3)*.36,Math.cos(a)*.8],[Math.sin(a)*1.0,.74+(i%3)*.36,Math.cos(a)*.8],.05,.006,i%2?R:D,{k:.002,g:i%2?1:0,s:1})}}}};
/* ===== 第2章ワールド3「門の向こうの灰の都」 ===== */
/* 燻る炉の王イブリオス: 胴が炉になった鉄の巨人。煙突の冠と、石炭のかた */
MODELS.iburi=({e,e2,c,c2,p,p2,path})=>{const I='#4a4452',D='#2a2530',G='#c8862e',E='#ff6a1a',Y='#ffd04a',C='#1c181f',R='#7a2e28',A='#8a828c';
  /* 胴の炉 */
  e([0,.98,0],[.62,.62,.52],I,{k:.08});e([0,1.36,-.02],[.56,.3,.46],D,{k:.1});e([0,.62,0],[.54,.24,.46],D,{k:.08});
  p([0,.94,.46],[.36,.36,.3],G,{w:.02});p([0,.94,.5],[.3,.3,.3],E,{g:1});p([0,.86,.52],[.19,.2,.3],Y,{g:1});for(const x of[-.2,-.07,.07,.2])c([x,.7,.53],[x,1.2,.53],.022,.022,C,{k:.004});c([-.27,.95,.54],[.27,.95,.54],.022,.022,C,{k:.004});
  for(let i=0;i<9;i++){const a=(i/8-.5)*3.4;e([Math.sin(a)*.6,1.26,Math.cos(a)*.48],[.04,.04,.04],G,{k:.004})}
  /* 頭: かぶとと、煙突の冠 */
  e([0,1.72,.12],[.3,.3,.3],D,{k:.06});c([-.17,1.62,.34],[.17,1.62,.34],.08,.08,I,{k:.05});for(let i=-2;i<=2;i++)p([i*.07,1.58,.42],[.016,.07,.1],E,{g:1});e([0,1.86,.1],[.32,.07,.31],G,{k:.01});
  for(const[x,z,h,r]of[[0,-.02,.62,.1],[.2,-.04,.44,.08],[.33,-.12,.28,.065]])(x?(a,b,...q)=>c2(a,b,...q):c)([x,1.88,z],[x*1.25,1.88+h,z-.04],r,r*1.1,I,{k:.02});
  e([0,2.5,-.06],[.13,.04,.13],G,{k:.01});e2([.25,2.32,-.08],[.105,.035,.105],G,{k:.01});e2([.41,2.16,-.16],[.085,.03,.085],G,{k:.01});e([0,2.54,-.06],[.075,.03,.075],E,{k:.004,g:1});e2([.25,2.355,-.08],[.06,.025,.06],E,{k:.004,g:1});
  /* かた: 石炭と火 */
  e2([.68,1.4,0],[.3,.24,.3],D,{k:.05});for(const[x,y,z,r]of[[.62,1.62,.08,.12],[.8,1.56,-.06,.11],[.72,1.64,-.14,.1],[.86,1.48,.12,.09]])e2([x,y,z],[r,r*.85,r],C,{k:.015});for(const[x,z,X,Y1]of[[.7,.02,.76,1.98],[.84,.02,.98,1.8],[.6,-.1,.58,1.9]])c2([x,1.6,z],[X,Y1,z-.06],.075,.01,E,{k:.03,g:.9,s:[.3,1]});p2([.7,1.3,.24],[.24,.035,.2],G,{r:[0,0,-.3],w:.01});
  /* うで */
  c2([.78,1.3,.02],[.98,.92,.12],.13,.12,I,{k:.04});c2([.98,.92,.12],[.94,.56,.34],.17,.2,D,{k:.04});p2([.96,.76,.28],[.24,.05,.26],G,{w:.01});p2([.95,.64,.4],[.12,.12,.16],E,{g:1});for(const d of[-.13,0,.13]){c2([.94+d,.44,.44],[.92+d*1.2,.24,.58],.07,.05,I,{k:.02});c2([.92+d*1.2,.24,.58],[.9+d*1.2,.1,.6],.045,.008,G,{k:.01})}
  /* 足 */
  c2([.28,.5,0],[.34,.2,.04],.2,.18,D,{k:.05});e2([.35,.1,.12],[.22,.12,.3],I,{k:.03});p2([.35,.13,.3],[.24,.025,.2],G,{w:.01});for(const d of[-.1,0,.1])c2([.35+d,.06,.36],[.35+d*1.2,.03,.5],.045,.012,G,{k:.01});
  /* 背中の、煙のマント */
  for(const[x,X,Y1,Z,r]of[[0,0,.1,-.86,.2],[.24,.42,.14,-.8,.18],[.46,.8,.3,-.66,.15]])(x?(a,b,...q)=>c2(a,b,...q):c)([x,1.44,-.32],[X,Y1,Z],r,r*.45,x===.24?A:'#5a525e',{k:.07,s:[.4,1]});e([0,1.42,-.34],[.6,.14,.16],R,{k:.05});
  return{cell:.036,eye:{x:.115,y:1.755,w:.13,h:.085,a:.5,st:'boss',iris:'#ffb02e',line:'#120c10'}}};
/* ホクチ: 灰の衣をまとい、小さな炉をだいた火の子 */
MODELS.hoku=({e,e2,c,c2,p,p2,path})=>{const F='#ffd9a8',H='#ff8a2e',Y='#ffd04a',E='#ff5a1a',K='#4a424e',A='#b8b0ba',G='#d8983a',D='#2e2832';
  /* 頭と、炎のかみ */
  e([0,1.0,.06],[.34,.31,.31],F,{k:.05});for(const[x,y,z,X,Y1,Z,w]of[[0,1.2,0,.02,1.84,-.1,.17],[.13,1.18,0,.3,1.66,-.08,.13],[.24,1.08,-.02,.48,1.4,-.08,.11],[.08,1.24,.16,.16,1.46,.22,.08]])(x?(a,b,...q)=>c2(a,b,...q):c)([x,y,z],[X,Y1,Z],w,.012,x===.13?Y:H,{k:.06,g:.7,s:[.35,1]});e([0,1.1,-.12],[.3,.26,.24],H,{k:.06});c([0,1.3,.06],[0,1.6,.02],.09,.01,Y,{k:.03,g:.9});
  c2([.28,1.0,-.06],[.44,.94,-.1],.06,.012,H,{k:.04,g:.6});p2([.2,.9,.3],[.06,.035,.2],'#ff9a7a');
  /* 灰の衣 */
  c([0,.74,0],[0,.3,0],.19,.31,K,{k:.05});for(let i=0;i<10;i++){const a=i/10*6.283;c([Math.sin(a)*.26,.36,Math.cos(a)*.25],[Math.sin(a)*.36,.13+(i%2)*.05,Math.cos(a)*.34],.075,.025,i%2?A:K,{k:.05})}
  for(let i=0;i<9;i++){const a=i/9*6.283;e([Math.sin(a)*.21,.75+(i%2)*.02,Math.cos(a)*.19],[.1,.06,.09],A,{k:.05})}p([0,.44,.2],[.4,.026,.4],G,{w:.01});
  /* だいている小さな炉 */
  e([0,.52,.35],[.14,.13,.11],D,{k:.01});p([0,.52,.45],[.08,.075,.08],E,{g:1});p([0,.5,.46],[.045,.04,.08],Y,{g:1});e([0,.65,.35],[.1,.025,.08],G,{k:.006});c([0,.66,.35],[0,.76,.34],.03,.04,D,{k:.004});
  c2([.2,.66,.08],[.26,.52,.24],.075,.07,K,{k:.03});c2([.26,.52,.24],[.13,.48,.38],.062,.055,F,{k:.02});e2([.11,.08,.07],[.1,.075,.14],D,{k:.02});
  return{eye:{x:.15,y:1.0,w:.15,h:.19,a:.32,iris:'#ff6a1a',lite:'#ffe27a'},mouth:{k:'fang',y:.86,w:.11}}};
const FORMS8={
/* ホムラオウ: 炎の翼と、炉の冠をいただく火の王 */
hoku:{neck:.66,leg:1.5,head:.92,col:{'#4a424e':'#7a2430','#b8b0ba':'#e8c070','#2e2832':'#3a2a34'},eye:{iris:'#ff3a1a'},add({e,e2,c,c2,p,p2,path}){const E='#ff5a1a',Y='#ffd04a',H='#ff8a2e',G='#e0a83a',R='#7a2430';
  for(const[X,Y1,Z,r,q]of[[1.02,1.74,-.5,.1,H],[1.24,1.42,-.54,.11,E],[1.22,1.08,-.52,.1,H],[1.0,.8,-.48,.09,E],[.74,.6,-.42,.08,H]])c2([.2,.8,-.18],[X,Y1,Z],.11,.012,q,{k:.05,g:.75,s:[.25,1]});path([[.18,.84,-.16],[.56,1.32,-.36],[.8,1.56,-.44]],.06,.02,Y,{k:.03,g:.9},1);
  p([0,1.2,.2],[.4,.04,.4],G,{w:.02});for(const[x,h]of[[0,.24],[.14,.18],[.25,.12]])(x?(a,b,...q)=>c2(a,b,...q):c)([x,1.22,.24-x*.5],[x*1.15,1.22+h,.26-x*.5],.04,.008,G,{k:.01});e([0,1.27,.3],[.045,.05,.035],E,{k:.004,g:1});
  e2([.26,.76,.02],[.15,.09,.14],G,{k:.03});c2([.3,.8,.0],[.5,.98,-.06],.06,.01,Y,{k:.03,g:.8});c([0,.56,-.26],[0,.16,-.7],.2,.1,R,{k:.07});c2([.14,.54,-.24],[.36,.14,-.62],.15,.07,R,{k:.07});
  for(let i=0;i<8;i++){const a=i/8*6.283;e([Math.sin(a)*.72,.62+Math.sin(a*2)*.24,Math.cos(a)*.64],[.05,.08,.05],i%2?Y:E,{k:.002,g:1,s:.6})}}}};
/* ===== 武将のガシャのキャラクター ===== */
/* 棒にはめる輪(つば、ふち): 場所, 棒の向き, 半径, 厚みの半分 */
const turnTo=d=>{const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...d).normalize()));return[e.x,e.y,e.z]};
const ringAt=(K,p,d,r,h,col,o={})=>K.v(p,[0,0],[r-h,0],h,col,{r:turnTo(d),...o});
/* よろいの体。I=鉄 G=ふちの金 L=おどし糸 N=布 R=帯ひも。手の場所をもらって、腕をつなぐ */
/* 足もとの魔法陣など、構えの影響をうけない部品 */
const FLOOR={floor:1},BODY={body:1};
const gtag=(K,g,fn)=>{const n=[K.S,K.P,K.H].map(l=>l.length),o=fn();[K.S,K.P,K.H].forEach((l,i)=>{for(let j=n[i];j<l.length;j++)l[j].G??=g});return o},HEAD={head:1},BACK={a:[0,.82,-.16]},held=(K,a,fn)=>gtag(K,{a},fn);
/* 顔: ほおを引きしめ、鼻すじ、まゆ、目のくぼみの影を入れる。C=まゆの色 */
const face9=(K,{S='#f0c8a4',y=1.13,C='#1c1a22',old=0}={})=>gtag(K,HEAD,()=>{const{e,c,c2,p2}=K,D=mix9(S,'#6a2e2a',.3);e([0,y+.02,0],[.232,.225,.228],S,{k:.02});e([0,y-.09,.035],[.178,.13,.182],S,{k:.07});e([0,y-.178,.1],[.075,.05,.075],S,{k:.05});c([0,y+.0,.222],[0,y-.052,.258],.011,.017,S,{k:.03});c([0,y-.16,0],[0,y-.3,0],.08,.09,S,{k:.03});
  p2([.09,y+.045,.21],[.075,.026,.08],D);const f=(x,q)=>Math.sqrt(Math.max(.01,1-(x/.232)**2-((q-.02)/.225)**2))*.228+.004,b=(x,q)=>[x,y+q,f(x,q)];c2(b(.028,.052),b(.095,.088),.012,.0165,C,{k:.002,sd:6});c2(b(.095,.088),b(.165,.098),.0165,.005,C,{k:.002,sd:6});if(old)for(const q of[-.03,-.05])c2(b(.13,q),b(.19,q+.012),.004,.002,D,{k:.002})});
const mix9=(a,b,t)=>'#'+hex(a).map((q,i)=>Math.round((q+(hex(b)[i]-q)*t)*255).toString(16).padStart(2,'0')).join('');
const yoroi=(K,{I='#23252e',I2='#343844',G='#e2b64c',L='#e8dcc0',N='#33507e',N2='#1c2436',R='#b4502c',S='#f0c8a4',hr=[-.4,.44,.2],hl=[.4,.46,.22],sode=1})=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,path,rope}=K;K.hr=hr;K.hl=hl;
  /* 糸のかざり: 板の面に、こまかくならべる。[角度のずれ, 高さ, はば, 高さの半分] */
  const ito=(at,l)=>{for(const[t,y,w,h]of l)at(t,y,w,h)};
  /* 足: わらじ、すね当て、はかま */
  e2([.17,.05,.07],[.09,.05,.145],N2,{k:.02});b2([.17,.016,.075],[.1,.016,.165],'#b89a5e',{rd:.008});c2([.13,.09,.19],[.17,.075,.1],.012,.012,'#e8dcc0',{k:.002});c2([.21,.09,.19],[.17,.075,.1],.012,.012,'#e8dcc0',{k:.002});c2([.17,.05,.0],[.165,.24,-.02],.075,.085,N2,{k:.03});v2([.168,.17,-.008],[.098,-.075],[.108,.085],.012,I,{w:1.45});for(const y of[-.045,.04])v2([.168,.17+y,-.008],[.112,-.007],[.113,.007],.008,G,{w:1.5});
  e2([.15,.32,-.01],[.155,.14,.15],N2,{k:.05});e([0,.4,-.01],[.24,.14,.18],N,{k:.05});
  /* 草ずり: 6まいの板を3だんずつ。上の段は糸がならび、下の段は2つずつ */
  for(const[a,w]of[[0,.44],[1.06,.42],[-1.06,.42],[2.12,.4],[-2.12,.4],[3.1416,.4]])for(let i=0;i<3;i++){const y=.545-i*.088,r=.262+i*.034;v([0,y,0],[r,.025],[r+.04,-.072],.0125,i%2?I2:I,{a,w:w+i*.012,z:.86,top:.5});v([0,y,0],[r+.0385,-.066],[r+.0425,-.079],.0155,G,{a,w:w+i*.012+.006,z:.86});
    ito((t,h,q,H)=>{const A=a+t*w,k=r+.018-h*.4+.013;b([Math.sin(A)*k,y+h-.012,Math.cos(A)*k*.86],[q,H,.006],L,{r:[-.38,0,0].map((_,j)=>j===1?A:0),chip:1})},i?[-.62,-.5,-.06,.06,.5,.62].map(t=>[t,.002,.0085,.013]):[-.78,-.6,-.42,-.24,-.06,.12,.3,.48,.66,.84].map(t=>[t-.03,-.004,.0095,.027]))}
  /* 胴: 上の胸板と、横の段 */
  c([0,.6,0],[0,.84,-.01],.2,.215,N2,{k:.04});v([0,.72,0],[.236,-.13],[.268,-.045],.018,I,{z:.86});v([0,.72,0],[.27,-.045],[.27,.045],.018,I2,{z:.86});v([0,.72,0],[.27,.045],[.246,.125],.018,I,{z:.86});for(const y of[-.045,.045])v([0,.72+y,0],[.289,-.005],[.289,.005],.006,G,{z:.86});
  const chest=(t,y,q,H)=>b([Math.sin(t)*.29,.72+y,Math.cos(t)*.29*.86],[q,H,.006],L,{r:[0,t,0],chip:1});for(let i=-8;i<=8;i++)chest(i*.125,.0,.011,.03);for(const i of[-2.5,-1.5,-.5,.5,1.5,2.5])for(const d of[-.05,.05]){const t=i*.34+d;b([Math.sin(t)*.273,.646,Math.cos(t)*.273*.86],[.0085,.014,.006],L,{r:[0,t,0],chip:1})}
  v([0,.865,.0],[.24,-.03],[.205,.04],.017,I2,{z:.86,a:0,w:1.2});v([0,.865,.0],[.24,-.03],[.205,.04],.017,I2,{z:.86,a:Math.PI,w:1.2});v([0,.905,0],[.208,-.004],[.205,.01],.019,G,{z:.86,w:1.22});
  /* 帯ひも: ねじった縄と、結び目 */
  const O=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r*.86];rope(Array.from({length:16},(_,i)=>O(i/16*6.283,.29,.592)),.032,R,{closed:1,n:72,twist:44});rope([O(.12,.325,.592),O(.34,.35,.61),O(.4,.36,.58),O(.2,.35,.565),O(.1,.34,.6)],.021,R,{n:22,twist:14});rope([O(.42,.33,.6),O(.2,.355,.612),O(.1,.36,.585),O(.3,.36,.572)],.021,R,{n:18,twist:12});rope([O(.2,.33,.57),O(.16,.36,.5),O(.13,.375,.43)],.014,R,{n:10,twist:10});rope([O(.3,.33,.57),O(.36,.365,.51),O(.38,.38,.455)],.014,R,{n:10,twist:10});
  /* 肩から胸へのひも */
  for(const s of[-1,1]){rope([[s*.13,.93,.13],[s*.15,.9,.2],[s*.145,.86,.222]],.013,R,{n:8,twist:8});b([s*.145,.852,.222],[.03,.024,.01],G,{rd:.008,r:[-.35,s*.5,0]})}
  /* 腕、こて、そで */
  for(const[s,h]of[[-1,hr],[1,hl]]){const sh=[s*.27,.85,-.01],el=[(sh[0]+h[0])/2+s*.075,(sh[1]+h[1])/2-.01,(sh[2]+h[2])/2-.06];c(sh,el,.09,.075,N,{k:.03});c(el,h,.068,.06,N2,{k:.02});const d=[0,1,2].map(i=>h[i]-el[i]),l=Math.hypot(...d),t=k=>[0,1,2].map(i=>el[i]+d[i]*k),r=turnTo(d);v(t(.42),[.088,-.24*l],[.076,.34*l],.011,I,{r});for(const k of[-.25,.05,.35])v(t(.42+k),[.093-k*.018,-.006],[.093-k*.018,.006],.009,k===.05?R:G,{r});e(h,[.062,.06,.062],S,{k:.02});for(let i=0;i<3;i++)c(h.map((q,j)=>q+[s*-.03,-.018+i*.024,.04][j]),h.map((q,j)=>q+[s*.03,-.022+i*.024,.052][j]),.02,.02,S,{k:.004});
    if(sode)for(let i=0;i<4;i++){const o={a:s*1.5708,w:1.08-i*.02,z:1.18,r:[0,0,s*(.36+i*.06)],top:i?.5:1},C=[s*(.2+i*.026),.975-i*.078,0],r0=.172+i*.012;v(C,[r0,.03],[r0+.026,-.058],.0125,i%2?I2:I,o);v(C,[r0+.0245,-.053],[r0+.0275,-.065],.0155,G,{...o,top:1});if(!i)v(C,[r0-.01,.03],[r0+.006,.046],.014,G,{...o,top:1});
      const W=(A,y,q,H)=>{const k=r0+.012-y*.3+.014,m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...o.r)),z=new T.Vector3(Math.sin(A)*k,y-.012,Math.cos(A)*k*1.12).applyMatrix4(m);b([z.x+C[0],z.y+C[1],z.z+C[2]],[q,H,.006],L,{r:[0,A,s*.2],chip:1})};for(const j of i===1?[-.8,-.57,-.34,-.11,.12,.35,.58,.81]:[-.6,-.48,-.06,.06,.48,.6])W(s*1.5708+j,0,.009,i===1?.024:.013)}}
  return{S,I,I2,G,L,R,N,N2}};
/* かぶと。y=頭のまん中 F=めんぽう(顔の下半分のお面)の色 M=目のまわりの布 */
const kabuto=(K,o)=>gtag(K,HEAD,()=>kabuto0(K,o||{}));
const kabuto0=(K,{I='#23252e',I2='#343844',G='#e2b64c',L='#e8dcc0',S='#f0c8a4',M,F,W='#3c424e',y=1.13,fuki=1})=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,path,plate2}=K;const y0=y;y-=.045;/* 顔はかぶとより少し下げて、目を見せる */
  face9(K,{S,y,C:M||'#1c1a22'});if(M){e([0,y-.19,-.01],[.215,.09,.195],M,{k:.02});p([0,y+.09,.2],[.3,.07,.3],mix9(M,'#000000',.2))}
  if(F){v([0,y-.09,.03],[.262,.05],[.19,-.11],.02,F,{w:1.35,z:.95,n:12});c([0,y-.03,.27],[0,y-.075,.32],.034,.03,F,{k:.004});b([0,y-.135,.252],[.085,.014,.012],'#120c12',{rd:.006});for(const x of[.03,.07])c2([x,y-.12,.265],[x*1.05,y-.155,.272],.011,.004,'#fff6e0',{k:.002});c2([.07,y-.045,.28],[.16,y-.025,.235],.016,.006,G,{k:.006})}
  /* はち: すじの入った丸い鉄 */y=y0;
  v([0,y+.0,-.01],[.305,.09],[.3,.16],.018,I,{n:24});e([0,y+.12,-.01],[.302,.245,.3],I,{k:.004});for(let i=0;i<12;i++){const a=i/12*6.283+.262,P=(t)=>[Math.sin(a)*Math.cos(t)*.303,y+.12+Math.sin(t)*.246,Math.cos(a)*Math.cos(t)*.301-.01];path([P(.1),P(.5),P(.9),P(1.3)],.0075,.006,I2,{k:.003,n:9})}
  v([0,y+.35,-.01],[.0,.022],[.055,.012],.012,G);c([0,y+.36,-.01],[0,y+.385,-.01],.026,.02,G,{k:.004});v([0,y+.105,-.01],[.309,-.012],[.309,.012],.012,G,{n:24});for(let i=0;i<14;i++){const a=i*.449+.22;e([Math.sin(a)*.32,y+.105,Math.cos(a)*.32-.01],[.012,.012,.01],G,{k:.002})}
  /* まびさしと、しころ */
  v([0,y+.125,-.01],[.31,.012],[.39,-.03],.012,I2,{w:1.08,n:20});v([0,y+.125,-.01],[.385,-.028],[.398,-.036],.0155,G,{w:1.1,n:20});
  for(let i=0;i<4;i++){const Y=y+.055-i*.07,r=.322+i*.034,o={a:3.1416,w:1.92,n:18};v([0,Y,-.02],[r,.03],[r+.034,-.052],.0125,i%2?I2:I,{...o,top:.5});v([0,Y,-.02],[r+.0325,-.047],[r+.0365,-.06],.0155,G,{...o,w:1.93});if(i)for(let j=-5;j<=5;j++)for(const d of[-.045,.045]){const a=3.1416+j*.34+d,k=r+.03;b([Math.sin(a)*k,Y-.004,Math.cos(a)*k-.02],[.009,.014,.006],L,{r:[0,a,0],chip:1})}}
  /* 吹きかえし: 外へそり返る板 */
  if(fuki){const X=(a,q,h)=>{const u=a*1.05,k=.13+h;return[.335+Math.sin(u)*.17+Math.sin(u)*h*1+a*.02,y+.1+q+a*.055,.2-(1-Math.cos(u))*.13+Math.cos(u)*h]},F=(w,t,h,q,cs,ci)=>{for(const m of[-1,1])K.sheet((u,k)=>{const a=t+(1-2*t)*u,[x,Y,z]=X(a,(k*2-1)*(w+a*.018),h);return[x*m,Y,z]},6,2,q,cs,ci||(()=>0))};F(.082,0,0,.011,[G]);F(.062,.09,.006,.011,[W]);}};
/* 刀。a=つか頭 d=刃先への向き(長さ1)。刃は d に直角で下むきの側 */
const katana=(K,a,d,len,{col='#aebaca',G='#e2b64c',T:T0='#1b1c24',w=.04,grip=.24,glow=0,e:ed='#f6fbff',side}={})=>{const{c,e,b,v,blade}=K,P=t=>[a[0]+d[0]*t,a[1]+d[1]*t,a[2]+d[2]*t],r=turnTo(d);let E=side||[d[0]*d[1],d[1]*d[1]-1,d[2]*d[1]];if(Math.hypot(...E)<.3)E=[0,0,1];{const l=Math.hypot(...E);E=E.map(q=>q/l)}
  const n=new T.Vector3(...d).cross(new T.Vector3(...E));c(P(0),P(grip),.028,.028,T0,{k:.002,sd:10});c(P(-.016),P(.018),.034,.034,G,{k:.002});c(P(grip-.022),P(grip),.033,.033,G,{k:.002});
  /* つか巻きのひし形 */for(let i=1;i<6;i++)for(const s of[-1,1]){const q=P(grip*(i+.1)/6.1);e(q.map((z,j)=>z+n.getComponent(j)*s*.024),[.012,.017,.012],G,{k:.001,r})}
  v(P(grip+.014),[0,0],[w*2.1,0],.01,G,{r,n:20});v(P(grip+.014),[w*1.75,0],[w*2.2,0],.0135,G,{r,n:20});c(P(grip+.02),P(grip+.07),w*.72,w*.66,G,{k:.002});
  const N=16;blade(Array.from({length:N+1},(_,i)=>{const t=i/N,z=P(grip+.05+len*t),q=Math.sin(t*Math.PI*.92)*.085*len-w*.8;return z.map((m,j)=>m+E[j]*q)}),t=>w*1.7*(1-t*.18)*(t>.86?Math.sqrt(Math.max(0,1-((t-.86)/.14)**2)):1),E,.0135,col,ed,{g:glow})};
/* シグレ(極): やぶれた和傘をせおった、黒いよろいのさむらい */
const kasaOn=(K,{C='#b4bdca',C2='#7d776e',W='#e4d9bc',at=[.12,2.14,-.2],r=[-.22,0,-.2],R=.95}={})=>{const{v,c,sheet}=K,m=rotOf(r),rot=(x,y,z)=>[at[0]+m[0]*x+m[3]*y+m[6]*z,at[1]+m[1]*x+m[4]*y+m[7]*z,at[2]+m[2]*x+m[5]*y+m[8]*z],n=22,Y=k=>-.36*k-.05*k*k;
  /* 紙: 骨の間で少したるみ、ふちが所々やぶれている */
  const cut=[0,.02,.16,.03,0,.05,.01,.2,.04,.0,.02,.13,.24,.05,0,.03,.09,0,.02,.18,.06,.01],edge=u=>{const q=u*n,i=Math.floor(q)%n,f=q-Math.floor(q),zig=[0,.55,1,.35][Math.round(f*4)%4];return 1-cut[i]*zig-(Math.round(q*4)%2?.012:0)};
  
  sheet((u,w)=>{const A=u*6.28319,k=.04+w*.96*edge(u),f=u*n%1,s=Math.sin(f*Math.PI)*.016*k;return rot(Math.sin(A)*R*k,Y(k)-s,Math.cos(A)*R*k)},n*4,5,.005,[C,mix9(C,'#ffffff',.22),mix9(C,C2,.55),C2,mix9(C2,'#000000',.35)],(u,w,s)=>{const i=Math.floor(u*n);return s<0?(w>.79?2:(i*7%5>2?3:4)):w<.2?3:cut[i%n]>.1&&w>.79?2:i*3%4>1?1:0},{closed:1,ny:.75,sh:(u,w,s)=>s>0?.55+.45*w:.95});
  for(let i=0;i<n;i++){const a=i/n*6.283,s=Math.sin(a),k=Math.cos(a),q=(t,h=0)=>rot(s*R*t,Y(t)+h,k*R*t);c(q(.05,.008),q(.55,.009),.0095,.0095,W,{k:.002,sd:5});c(q(.54,.009),q(1.075,.007),.0095,.0085,W,{k:.002,sd:5});c(rot(s*.055,-.24,k*.055),q(.5,-.012),.007,.007,'#5a4434',{k:.002,sd:4})}
  v(rot(0,0,0),[0,.05],[.085,-.03],.014,W,{r});v(rot(0,0,0),[.0,.075],[.05,.04],.014,W,{r});c(rot(0,.03,0),rot(0,.2,0),.027,.024,W,{k:.004});c(rot(0,-.2,0),rot(0,-.3,0),.062,.05,'#17181e',{k:.004});c(rot(0,-.225,0),rot(0,-.245,0),.068,.066,'#c8a060',{k:.004});return rot};
MODELS.sigu=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,path,plate,rope}=K,G='#d9a83c',GL='#ffe9a8',R='#b8512a';
  yoroi(K,{hr:[-.44,.5,.16],hl:[.45,.5,.26]});kabuto(K,{M:'#14151c',W:'#5a6270'});gtag(K,HEAD,()=>{p2([.115,1.092,.18],[.175,.056,.16],'#101118');p([0,1.105,.2],[.3,.045,.3],'#101118')});
  /* 大きな金の前立て: 先が3つに分かれた1まいの板と、花の彫り物、うず巻きの彫り */
  const y=1.285,half=[[.0,-.062],[.09,-.052],[.175,-.02],[.26,.075],[.325,.21],[.375,.33],[.43,.385],[.525,.43],[.545,.5],[.47,.505],[.43,.58],[.36,.64],[.325,.56],[.3,.5],[.2,.52],[.225,.44],[.235,.35],[.19,.21],[.115,.085],[.05,.05]],Z=(x,q)=>.352-.85*Math.min(.3,Math.abs(x))**2-Math.max(0,Math.abs(x)-.3)*.4-Math.max(0,q)*.05,at=(x,q,h)=>[x,y+q,Z(x,q)+h];
  plate([...half,...half.slice(1).reverse().map(([x,q])=>[-x,q])],at,.017,G,GL,{bv:.013});
  for(const s of[-1,1])for(const[x,q,r,f]of[[.115,.008,.034,1],[.19,.068,.034,-1],[.255,.165,.034,1],[.3,.285,.036,-1],[.35,.4,.036,1]])path(Array.from({length:9},(_,i)=>{const t=i/8,A=t*8.2*f+1,k=r*(1-t*.8);return at(s*(x+Math.cos(A)*k),q+Math.sin(A)*k,.017)}),.0048,.0035,'#8a5a18',{k:.001,n:15,sd:4});
  const K0=Z(0,0)+.018;for(let i=0;i<8;i++){const a=i*.7854;e([Math.sin(a)*.052,y+.0+Math.cos(a)*.052,K0],[.026,.03,.016],i%2?G:'#f0c864',{k:.004,r:[0,0,-a]})}e([0,y,K0+.008],[.037,.037,.02],'#f4d27a',{k:.004});e([0,y,K0+.022],[.018,.018,.013],R,{k:.004});c([0,y+.06,K0],[0,y+.115,K0-.005],.026,.003,'#f0c864',{k:.002});
  rope([[-.13,.9,.2],[-.03,.84,.262],[.08,.74,.272],[.13,.65,.26]],.0115,R,{n:16,twist:16});
  /* せなかの和傘と、長い柄 */
  gtag(K,BACK,()=>{const rot=kasaOn(K);c(rot(0,-.22,0),[-.3,-.02,-.38],.025,.023,'#cdb98e',{k:.004})});
  /* 抜いた刀と、腰のさや */
  held(K,[.45,.5,.26],()=>katana(K,[.36,.6,.17],[.55,-.6,.58],.9));c([-.2,.56,-.16],[-.66,.62,-.44],.034,.03,'#17181f',{k:.004});c([-.64,.617,-.428],[-.7,.625,-.465],.036,.036,G,{k:.002});c([-.52,.602,-.355],[-.56,.607,-.38],.037,.037,R,{k:.002});c([.2,.56,.1],[-.2,.56,-.16],.03,.034,'#17181f',{k:.004});
  return{cell:.026,lock:[.655,.775,.1],eye:{one:-1,x:.094,y:1.088,w:.155,h:.128,a:.3,st:'sam',iris:'#ffab1e',lite:'#ffe27a',line:'#0b0b10'},mouth:{k:'flat',y:.99,w:.085}}};
/* かぶとをつけない顔。H=かみの色 */
const kao=(K,{S='#f0c8a4',H='#1c2030',y=1.13,B='#d83a3a',G='#e2b64c',old=0,wild=0}={})=>{face9(K,{S,y,C:mix9(H,'#000000',.25),old});gtag(K,HEAD,()=>{const{e,c,c2,v}=K,H2=mix9(H,'#ffffff',.14);e([0,y+.085,-.045],[.262,.2,.25],H,{k:.012});
  /* 前がみ: とがった束を、長さを変えてならべる */for(const[a,l,t]of[[-.98,.2,.1],[-.72,.13,.05],[-.46,.075,-.05],[-.22,.13,.07],[.02,.06,-.03],[.24,.1,.08],[.5,.07,-.04],[.76,.15,-.06],[1.0,.21,-.1]])c([Math.sin(a)*.205,y+.2,Math.cos(a)*.2],[Math.sin(a+t)*.262,y+.13-l,Math.cos(a+t)*.262],.052,.004,Math.abs(a)>.6?H:H2,{k:.012});
  /* えりあしと、つんつんした後ろ */for(const[a,l,u]of[[1.5,.2,-.24],[2.1,.24,-.2],[2.7,.26,-.16],[3.4,.26,-.18],[4.0,.24,-.2],[4.7,.2,-.24],...(wild?[[.9,.3,.3],[2.2,.34,.24],[3.1,.36,.3],[4.1,.34,.24],[5.4,.3,.3],[0,.24,.38]]:[])])c([Math.sin(a)*.19,y+.06+u*.3,Math.cos(a)*.18-.04],[Math.sin(a)*(.2+l*.5),y+.05+u,Math.cos(a)*(.2+l*.5)-.04],.075,.005,H,{k:.02});
  v([0,y+.115,.0],[.262,-.02],[.265,.02],.016,B,{z:.98,k:.004})});K.kaoH=H};
/* 長い柄。a=下 b=上 */
const pole=(K,a,b,col,G='#e2b64c')=>{K.c(a,b,.026,.026,col,{k:.002});const d=b.map((q,i)=>q-a[i]),l=Math.hypot(...d);for(const t of[.06,.55,.62,.96])ringAt(K,a.map((q,i)=>q+d[i]*t),d,.036,.012,G);return d.map(q=>q/l)};
const hata=(K,col,mark,G)=>gtag(K,BACK,()=>hata0(K,col,mark,G));
const hata0=(K,col,mark,G='#e2b64c')=>{const{b,c,pb,p}=K;c([-.1,.6,-.3],[-.16,1.98,-.36],.018,.016,'#2a2430',{k:.002});c([-.17,1.95,-.36],[.22,1.95,-.36],.014,.014,'#2a2430',{k:.002});b([.03,1.62,-.36],[.17,.32,.016],col,{s:.25,rd:.012});K.e([.03,1.72,-.36],[.09,.09,.022],mark,{k:.002,s:.25});pb([.03,1.36,-.36],[.172,.02,.02],G,{s:.25});pb([.03,1.41,-.36],[.172,.01,.02],mark,{s:.25})};
/* タケマル: 青竹のやりと陣笠の、足のはやい若武者 */
MODELS.take=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,pb,pb2,pv,path}=K,T='#6fae3a',T2='#a8d860',hr=[-.36,.5,.3],hl=[.36,.9,.36];
  yoroi(K,{I:'#2f5a3a',I2:'#3f7248',L:'#f0e2a0',N:'#e8e0cc',N2:'#2c3a30',R:'#e2a03a',hr,hl});kao(K,{H:'#2a2018',B:'#e8f0d0'});
  gtag(K,HEAD,()=>{const o={r:[-.16,0,.1]};v([0,1.53,-.03],[.03,.0],[.5,-.23],.018,'#2b3a30',{...o,n:26});v([0,1.53,-.03],[.47,-.216],[.52,-.242],.022,'#e2b64c',{...o,n:26});v([0,1.53,-.03],[0,.028],[.07,-.005],.014,'#e2b64c',o);for(const s of[-1,0,1])e([s*.05-.005,1.45+(s?-.012:.02),.25],[.021,.05,.014],'#f4e6a0',{r:[-1.12,0,-s*.55+.1],k:.002})});
  held(K,hl,()=>{const a=[-.84,.1,.25],q=[.84,1.36,.41],d=pole(K,a,q,T),P=t=>q.map((w,i)=>w+d[i]*t);for(let i=1;i<9;i++)ringAt(K,a.map((w,j)=>w+(q[j]-w)*i/9),d,.034,.01,T2);K.blade([0,.12,.26,.4,.52].map(P),t=>.075*(1-t**1.6)+.002,[-.55,.8,0],.024,T2,'#f4ffd0',{two:1});for(const s of[-1,1]){const n=[-d[1]*s,d[0]*s,0];K.blade([[-.02,0],[.06,.1],[.2,.2]].map(([t,w])=>P(t).map((z,i)=>z+n[i]*w)),t=>.036*(1-t)+.002,d,.016,'#8fd04a','#e8ffb0',{two:1})}for(const s of[.05,.12])c(P(-.06),[q[0]-.12-s,q[1]-.4-s*.6,q[2]-.06+s],.02,.006,'#e2a03a',{k:.004,s:[0,.9]})});
  hata(K,'#4f9a3a','#fff6d0');return{cell:.026,eye:{x:.078,y:1.128,w:.128,h:.112,a:.26,st:'sam',iris:'#7ac83a',line:'#1c1a14'},mouth:{k:'flat',y:1.01,w:.1}}};
/* ナギ: 波のなぎなたを舞わせる、長い髪の武者 */
MODELS.nagi=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,pb,pb2,pv,path}=K,H='#22346a',H2='#3f6ac8';
  yoroi(K,{I:'#2a5fa8',I2:'#3f7cc8',L:'#eaf6ff',N:'#eef4fc',N2:'#1f3260',R:'#f07a8a',G:'#dfe6f0',hr:[-.4,.99,.27],hl:[.3,.64,.4]});kao(K,{H,B:'#f4f8ff'});
  for(const s of[-1,1])c([0,1.255,.27],[s*.13,1.4,.26],.024,.006,'#ffd76a',{k:.006});e([0,1.25,.28],[.035,.035,.025],'#6fe0ff',{k:.004,g:.5});
  e([0,1.36,-.2],[.09,.08,.09],H,{k:.03});ringAt(K,[0,1.37,-.25],[0,.3,-1],.075,.02,'#f07a8a');path([[0,1.38,-.26],[.04,1.44,-.5],[.12,1.1,-.66],[.06,.72,-.6],[.2,.42,-.74]],.1,.02,H,{k:.02,s:.8});path([[.02,1.38,-.28],[.12,1.4,-.52],[.24,1.06,-.6],[.22,.78,-.56]],.06,.01,H2,{k:.02,s:.8});path([[-.02,1.38,-.28],[-.1,1.36,-.5],[-.12,1.02,-.6],[-.2,.74,-.6]],.06,.01,H,{k:.02,s:.8});
  held(K,[.3,.66,.4],()=>{const a=[.7,.44,.47],q=[-.82,1.2,.2],d=pole(K,a,q,'#a03a4a','#dfe6f0'),P=(t,w=0)=>q.map((z,i)=>z+d[i]*t+[-.62,-.78,0][i]*w);K.blade([[0,0],[.12,-.012],[.26,-.03],[.4,-.02],[.54,.03],[.66,.12]].map(([t,w])=>P(t,w)),t=>[.075,.085,.095,.095,.07,.002][Math.round(t*5)],[-.62,-.78,0],.018,'#c2d2e6','#ffffff');c(P(-.03),P(.03),.045,.045,'#dfe6f0',{k:.002});for(const w of[.05,.12])c(P(-.05),[q[0]+.1-w,q[1]-.38-w,q[2]+.1],.024,.012,'#6fe0ff',{k:.004,s:[0,.9]})});
  return{cell:.026,eye:{x:.078,y:1.128,w:.128,h:.112,a:.26,st:'sam',iris:'#2f8fe8',lite:'#d0f6ff',line:'#141c3c'},mouth:{k:'flat',y:1.012,w:.085}}};
/* ゴウザン: 大筒をかついだ、赤鬼の面の大男 */
MODELS.gouz=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,pb,pb2,pv,path}=K,G='#d89a34',E='#ff7a1e',I='#3a2a2a';
  yoroi(K,{I:'#4a2420',I2:'#6a322a',G,L:'#ffb04a',N:'#2e2a34',N2:'#201c24',R:'#e8c070',hr:[-.46,.72,.3],hl:[.46,.5,.24]});kabuto(K,{I:'#4a2420',I2:'#6a322a',G,L:'#ffb04a',F:'#c8321e',S:'#8a3a28',W:'#2e2226'});e2([.36,.92,-.02],[.13,.1,.14],'#4a2420',{k:.02});
  path([[.17,1.33,.18],[.3,1.42,.2],[.38,1.6,.16],[.3,1.78,.12]],.06,.008,'#f0e0c0',{k:.012},1);for(const t of[.2,.5])e2([.3+t*.1,1.42+t*.22,.19],[.055,.018,.055],G,{k:.003});c([0,1.3,.31],[0,1.46,.33],.05,.02,G,{k:.01});e([0,1.29,.34],[.04,.04,.03],E,{k:.004,g:1});
  /* 大筒 */held(K,[-.44,.8,.2],()=>{const a=[-.46,.98,-.62],q=[-.44,.92,.86],d=q.map((w,i)=>w-a[i]);c(a,q,.15,.13,I,{k:.004});for(const t of[.02,.3,.62,.94])ringAt(K,a.map((w,i)=>w+d[i]*t),d,.178,.026,G);e([-.44,.916,.875],[.112,.112,.016],'#140c0c',{k:.002});e([-.44,.916,.886],[.07,.07,.016],E,{k:.002,g:1});c([-.46,.86,.14],[-.46,.72,.26],.05,.045,'#7a4a2a',{k:.01});c([-.45,1.12,-.44],[-.47,1.24,-.5],.025,.012,'#e8dcc0',{k:.004});c([-.47,1.24,-.5],[-.5,1.42,-.54],.05,.006,E,{k:.006,g:1,s:[.1,.5]})});
  return{cell:.027,eye:{x:.082,y:1.084,w:.128,h:.1,a:.42,st:'boss',iris:'#ffc02e',line:'#180808'}}};
/* ツバキ: 椿の花をさした、白いよろいの弓の名手 */
MODELS.tsuba=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,pb,pb2,pv,path}=K,R='#d8283e',W='#f4f0f2',H='#241c28',Y='#ffd84a';
  yoroi(K,{I:'#e6e0e6',I2:'#cfc6d2',L:R,N:'#a81e38',N2:'#2a1c28',R:'#d8283e',hr:[-.31,.88,.28],hl:[.7,.9,.42]});kao(K,{H,B:'#d8283e'});
  const hana=(x,y,z,s)=>{for(let i=0;i<5;i++){const a=i*1.257;e([x+Math.cos(a)*.055*s,y+Math.sin(a)*.055*s,z],[.05*s,.05*s,.032*s],R,{k:.004})}e([x,y,z+.02*s],[.03*s,.03*s,.03*s],Y,{k:.003})};hana(.2,1.32,.16,1.15);hana(.28,1.2,.12,.8);for(const s of[-1,1])c([0,1.25,.27],[s*.1,1.36,.27],.02,.005,'#e2b64c',{k:.006});
  path([[0,1.3,-.24],[.02,1.05,-.36],[-.03,.7,-.4],[.04,.34,-.5]],.15,.05,H,{k:.03,s:.5});for(const y of[.92,.6])ringAt(K,[0,y,-.385],[0,1,-.1],.13,.018,R);
  /* 弓をひきしぼる */held(K,[.7,.9,.42],()=>{const o=[.72,.9,.43],h=[-.29,.88,.27],d=[.985,0,.17],B=(t,y)=>[o[0]+d[0]*t,o[1]+y,o[2]+d[2]*t];path([B(-.3,.86),B(-.2,.74),B(-.03,.42),B(.02,0),B(-.03,-.42),B(-.2,-.74),B(-.3,-.86)],.026,.026,'#2a1a22',{k:.002,n:30});for(const y of[.6,.3,.12,-.12,-.3,-.6])ringAt(K,B(-.0-.33*Math.abs(y)**2.1,y),[0,1,0],.038,.013,R);for(const s of[-1,1]){e(B(-.3,s*.86),[.034,.034,.034],'#e2b64c',{k:.004});c(B(-.3,s*.86),h,.006,.006,'#fff8e8',{k:.001})}
    c(h,B(.26,0),.012,.012,'#f0e2c0',{k:.002});K.blade([.24,.3,.4].map(t=>B(t,0)),t=>[.04,.034,.002][Math.round(t*2)],[0,1,0],.012,'#dfe6f0','#ffffff',{two:1});for(const s of[-1,1])K.blade([[-.02,0],[.05,.035],[.16,.03],[.2,.0]].map(([t,w])=>[h[0]+d[0]*t,h[1]+s*w,h[2]+d[2]*t]),t=>.03,[0,s,0],.004,W,R)});
  /* 矢筒 */
  gtag(K,BACK,()=>{c([.16,.72,-.3],[.3,1.12,-.3],.075,.085,R,{k:.006});for(const[x,z]of[[.28,-.3],[.34,-.27],[.33,-.34]]){c([x,1.12,z],[x+.07,1.34,z],.012,.012,'#f0e2c0',{k:.002});c([x+.04,1.26,z],[x+.08,1.38,z],.034,.02,W,{k:.002})}});
  return{cell:.026,eye:{x:.078,y:1.128,w:.128,h:.112,a:.26,st:'sam',iris:'#d8283e',lite:'#ffc0c8',line:'#241018'},mouth:{k:'flat',y:1.012,w:.08}}};
/* アカツキ: 夜明けの炎をまとう、赤ぞなえの大将 */
MODELS.akat=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,pb,pb2,pv,path}=K,G='#f0c04a',E='#ff6a1a',Y='#ffc84a',R='#b81e22';
  yoroi(K,{I:R,I2:'#d8342c',G,L:'#fff0c8',N:'#2a1a20',N2:'#1e1418',R:G,hr:[-.46,1.09,.05],hl:[.3,.7,.42]});kabuto(K,{I:R,I2:'#d8342c',G,L:'#fff0c8',M:'#2a1216',W:'#f4e6c8'});
  /* しかの角の前立てと、朝日 */
  path([[.1,1.31,.26],[.26,1.46,.24],[.34,1.7,.16],[.3,1.96,.08]],.05,.012,'#f4e0b0',{k:.012},1);path([[.29,1.52,.22],[.46,1.6,.2],[.56,1.78,.14]],.04,.008,'#f4e0b0',{k:.012},1);path([[.33,1.72,.15],[.46,1.86,.1],[.5,2.02,.06]],.034,.007,'#f4e0b0',{k:.012},1);path([[.32,1.68,.17],[.22,1.8,.2]],.03,.007,'#f4e0b0',{k:.012},1);
  for(let i=-3;i<=3;i++){const a=i*.42;c([Math.sin(a)*.07,1.31+Math.cos(a)*.07,.34],[Math.sin(a)*.2,1.31+Math.cos(a)*.2,.335],.024,.006,G,{k:.006})}e([0,1.31,.345],[.085,.085,.03],E,{k:.006,g:.8});
  /* 炎の陣羽織 */
  manto(K,R,Y,{r:.58});
  /* 十文字のやり */
  held(K,[.3,.7,.42],()=>{const a=[-.98,1.36,-.22],t=[.78,.44,.72],d=pole(K,a,t,'#2a1418',G),n=[.42,.88,-.2],P=(u,w=0)=>t.map((q,i)=>q+d[i]*u+n[i]*w);K.blade([0,.16,.32,.46,.58].map(u=>P(u)),u=>[.06,.066,.06,.04,.002][Math.round(u*4)],n,.024,'#c8d2e0','#ffffff',{two:1});for(const s of[-1,1])K.blade([[.08,.04],[.12,.16],[.2,.26],[.33,.33]].map(([u,w])=>P(u,w*s)),u=>[.055,.05,.036,.002][Math.round(u*3)],d,.02,'#c8d2e0','#ffffff',{two:1});e(P(.1),[.05,.05,.05],E,{k:.004,g:1});for(const w of[-.06,.07])c(P(-.04),P(-.3,w-.2),.05,.01,'#ff3a2a',{k:.01,s:[0,.9]})});
  return{cell:.027,eye:{x:.082,y:1.084,w:.128,h:.112,a:.26,st:'sam',iris:'#ff7a1e',lite:'#ffe07a',line:'#1c0a0c'},mouth:{k:'flat',y:1.02,w:.1}}};
/* リュウゼン: 青い龍を宿す、大太刀の剣豪 */
MODELS.ryuz=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,pb,pb2,pv,path}=K,G='#cfd8e6',B='#1f3f8a',T='#5fe0f0',N='#141c34';
  yoroi(K,{I:'#1f3568',I2:'#2f4f94',G,L:T,N:'#dfe8f4',N2:N,R:T,hr:[-.42,.92,.33],hl:[-.33,.72,.38]});kabuto(K,{I:'#1f3568',I2:'#2f4f94',G,L:T,F:'#aebcd2',M:N,W:'#dfe8f4'});
  /* 龍の前立て */
  path([[0,1.28,.33],[0,1.4,.36],[.05,1.52,.3],[-.02,1.62,.24]],.06,.05,B,{k:.01});e([-.02,1.64,.28],[.075,.06,.1],B,{k:.02});c([-.02,1.62,.34],[-.02,1.6,.45],.045,.03,'#2f5fb8',{k:.01});for(const s of[-1,1]){path([[-.02+s*.04,1.68,.24],[-.02+s*.12,1.8,.14],[-.02+s*.1,1.94,.06]],.026,.006,G,{k:.004});c([-.02+s*.03,1.6,.42],[-.02+s*.2,1.56,.42],.012,.004,T,{k:.003,g:.5});e([-.02+s*.05,1.66,.35],[.018,.018,.018],'#fff27a',{k:.002,g:1})}
  path([[.14,1.3,.27],[.34,1.4,.26],[.52,1.62,.2],[.56,1.88,.12]],.045,.008,G,{k:.01},1);
  /* 肩にかついだ大太刀 */
  held(K,[-.38,.9,.3],()=>{katana(K,[-.36,.68,.38],[-.26,.95,-.17],1.62,{w:.06,grip:.38,G,T:B,side:[-.96,-.26,.1]});c([-.36,.68,.38],[-.3,.44,.42],.02,.01,T,{k:.004,s:[0,.8]})});
  /* 流れる水の首巻き */
  path([[.06,.93,-.2],[.3,.96,-.44],[.42,.78,-.7],[.72,.9,-.86],[.9,.74,-1.0]],.085,.012,T,{k:.02,g:.15,s:.9});path([[-.04,.93,-.2],[.08,.78,-.5],[.26,.62,-.68],[.4,.66,-.9]],.075,.012,'#2f8fd8',{k:.02,s:.9});v([0,.93,0],[.2,-.02],[.21,.04],.04,T,{k:.02});
  return{cell:.027,eye:{x:.082,y:1.084,w:.128,h:.112,a:.26,st:'sam',iris:'#4fe0ff',lite:'#e0ffff',line:'#0a1020'}}};
/* ムゲン(幻): 千の刃を背おう、白い骨のよろいの天魔 */
MODELS.mugen=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,pb,pb2,pv,path}=K,I='#e4dcee',G='#d8b04a',V='#7a3af0',L='#c8a0ff',T='#8ff0ff',N='#160e28';
  yoroi(K,{I,I2:'#b8acd0',G,L:V,N,N2:'#0e0818',R:V,S:'#2a1c40',hr:[-.52,.62,.3],hl:[.52,.7,.3]});kabuto(K,{I,I2:'#b8acd0',G,L:V,F:'#1c1230',S:'#120a20',W:'#1c1230'});
  /* 白い毛 */
  for(const[x,X,Y1,Z,w]of[[0,.04,.3,-.7,.16],[.14,.36,.36,-.62,.13],[.24,.6,.6,-.5,.1]])(x?c2:c)([x,1.42-x*.4,-.22],[X,Y1,Z],w,.014,'#f6f2ff',{k:.05,s:[0,1]});
  /* 三日月と、ねじれた大きな角 */
  for(const s of[-1,1])path([[0,1.28,.33],[s*.2,1.36,.31],[s*.34,1.58,.25],[s*.3,1.84,.2]],.05,.006,G,{k:.01});e([0,1.32,.34],[.06,.075,.04],V,{k:.004,g:1});e([0,1.32,.37],[.028,.045,.025],'#ffffff',{k:.002,g:1});
  path([[.2,1.42,.04],[.46,1.56,-.04],[.62,1.86,-.1],[.5,2.18,-.04],[.34,2.3,.06]],.085,.01,N,{k:.02},1);path([[.45,1.62,.03],[.58,1.86,-.03],[.5,2.1,.03]],.02,.008,V,{k:.004,g:1},1);
  c([0,1.37,.0],[0,1.4,.0],.04,.04,G,{k:.004});
  /* せなかの、うかぶ刃の輪 */
  for(let i=0;i<9;i++){const a=-1.72+i*.43,s=Math.sin(a),k=Math.cos(a),q=r=>[s*r,1.12+k*r,-.5];c(q(.5),q(.66),.024,.024,N,{k:.002});ringAt(K,q(.67),[s,k,0],.055,.012,G);K.blade([.7,.9,1.08,1.2,1.3,1.42].map(q),t=>[.05,.052,.056,.05,.032,.001][Math.round(t*5)],[k,-s,0],.016,'#c4cfe6','#ffffff',{two:1,g:.15});c([q(.74)[0],q(.74)[1],-.468],[q(1.24)[0],q(1.24)[1],-.468],.013,.004,i%2?L:T,{k:.001,g:1})}
  path(Array.from({length:25},(_,i)=>{const a=-2.1+i*.175;return[Math.sin(a)*.48,1.12+Math.cos(a)*.48,-.48]}),.026,.026,G,{k:.003,n:44});
  /* 紫の陣羽織 */
  manto(K,'#2a1650',V,{r:.62,j:.22});
  e([0,.79,.24],[.06,.07,.03],V,{k:.004,g:1});
  held(K,[-.52,.62,.3],()=>katana(K,[-.5,.72,.2],[-.5,-.62,.6],1.1,{w:.05,G,T:N,col:'#c8b8f0',glow:.2}));/* 手のひらの雷玉 */e([.55,.86,.36],[.085,.085,.085],T,{k:.002,g:1});for(let i=0;i<6;i++){const a=i*1.047;path([[.55+Math.cos(a)*.08,.86+Math.sin(a)*.08,.36],[.55+Math.cos(a+.3)*.14,.86+Math.sin(a+.3)*.14,.4],[.55+Math.cos(a)*.21,.86+Math.sin(a)*.21,.36]],.014,.004,L,{k:.002,g:1})}
  return{cell:.03,eye:{x:.082,y:1.084,w:.128,h:.11,a:.42,st:'boss',iris:'#b06aff',lite:'#ffffff',line:'#0a0414'}}};
/* ドンタ: 陣太鼓をせおった、火の玉小僧 */
MODELS.don=K=>{const{e,e2,c,c2,p,p2,b,v,pb,pv,path}=K,G='#e2b64c',E='#ff6a1e';
  yoroi(K,{I:'#8a2a1e',I2:'#a83a28',L:'#ffe0a0',N:'#f0e2c8',N2:'#3a1e1c',R:'#f4f0e8',hr:[-.5,1.16,.22],hl:[.48,.84,.4]});kao(K,{H:'#7a2a16',B:'#f4f0e8',S:'#e8b088',wild:1});for(const[x,X,Y,Z]of[[0,0,1.62,-.02],[.1,.2,1.56,-.06],[.18,.36,1.42,-.08]])(x?c2:c)([x,1.32,-.03],[X,Y,Z],.09,.01,'#a83a1e',{k:.03});
  /* 太鼓 */
  const o=[0,.86,-.46];c([0,.86,-.34],[0,.86,-.58],.33,.33,'#a8322a',{k:.004});v(o,[.0,0],[.33,0],.022,'#f4e8d0',{r:[1.571,0,0],k:.004});e([0,.86,-.86],[.3,.3,.02],'#f4e8d0',{k:.006});for(let i=0;i<14;i++){const a=i*.4488;e([Math.sin(a)*.32,.86+Math.cos(a)*.32,-.75],[.026,.026,.03],G,{k:.003})}for(const s of[-1,1])path([[s*.3,1.02,-.4],[s*.24,.96,-.14],[s*.2,.9,.1]],.026,.026,'#f4f0e8',{k:.006});
  /* 火のついたばち */
  for(const[h,q]of[[[-.5,1.16,.22],[-.74,1.46,.1]],[[.48,.84,.4],[.66,1.14,.62]]])held(K,h,()=>{c(h,q,.03,.034,'#e8c890',{k:.002});e(q,[.06,.06,.06],'#8a2a1e',{k:.004});c(q,[q[0]*1.1,q[1]+.3,q[2]],.07,.006,E,{k:.02,g:1,s:[.1,.6]});c(q,[q[0]*1.02,q[1]+.17,q[2]+.05],.045,.006,'#ffd04a',{k:.01,g:1,s:[.1,.5]})});
  return{cell:.026,eye:{x:.078,y:1.128,w:.128,h:.112,a:.26,st:'sam',iris:'#e2601e',line:'#2a100c'},mouth:{k:'fang',y:1.012,w:.12}}};
/* ハヤテ: 風のように走る、影の忍び */
MODELS.haya=K=>{const{e,e2,c,c2,p,p2,b,b2,v,pb,path}=K,N='#2a2c44',N3='#40446a',R='#d83a4a',S='#e8c0a0',G='#aab4c8';
  e2([.17,.045,.07],[.09,.05,.15],N,{k:.02});c2([.17,.05,0],[.15,.34,-.01],.07,.105,N,{k:.03});for(const y of[.12,.18,.24])ringAt(K,[.166,y,-.004],[0,1,0],.098,.012,'#d8d4e0');for(const y of[.12,.18,.24])ringAt(K,[-.166,y,-.004],[0,1,0],.098,.012,'#d8d4e0');
  e([0,.44,0],[.23,.15,.18],N,{k:.05});c([0,.55,0],[0,.82,-.01],.19,.215,N,{k:.04});v([0,.7,0],[.225,-.13],[.25,.14],.016,N3,{z:.84,a:0,w:1.1});for(const s of[-1,1])c([s*.16,.9,.16],[-s*.08,.6,.24],.022,.022,G,{k:.004});v([0,.55,0],[.228,-.03],[.235,.03],.022,R,{z:.86});
  for(const[s,h]of[[-1,[-.5,.94,.18]],[1,[.34,.74,.5]]]){const el=[s*.42,.68,.02];c([s*.25,.86,0],el,.088,.07,N,{k:.03});c(el,h,.066,.055,'#d8d4e0',{k:.02});e(h,[.06,.058,.06],S,{k:.02});/* くない */held(K,h,()=>{c([h[0],h[1]-.06,h[2]-.03],[h[0],h[1]+.1,h[2]+.06],.022,.022,'#1c1c28',{k:.002});c([h[0],h[1]+.1,h[2]+.06],[h[0]*1.02,h[1]+.18,h[2]+.12],.05,.045,'#e8eef8',{k:.004});c([h[0]*1.02,h[1]+.18,h[2]+.12],[h[0]*1.06,h[1]+.42,h[2]+.3],.045,.004,'#e8eef8',{k:.004})})}
  face9(K,{S,C:'#16162a'});e([0,1.2,-.04],[.268,.225,.262],N,{k:.008});e([0,1.0,.02],[.225,.1,.235],N,{k:.02});c([0,1.3,-.2],[.05,1.36,-.42],.07,.01,N,{k:.03});path([[-.13,1.36,.22],[-.07,1.27,.255],[0,1.245,.262],[.07,1.27,.255],[.13,1.36,.22]],.02,.02,G,{k:.004});e([0,1.245,.27],[.034,.034,.024],R,{k:.004});
  /* 長いえりまき */
  v([0,.93,0],[.21,-.03],[.225,.05],.045,R,{k:.02});path([[-.08,.95,-.2],[-.3,1.06,-.46],[-.2,1.26,-.74],[-.5,1.3,-.98],[-.56,1.52,-1.16]],.09,.02,R,{k:.015,s:1});path([[.0,.93,-.2],[.02,.94,-.5],[-.16,1.02,-.78],[-.1,.96,-1.06]],.08,.02,'#a8283a',{k:.015,s:1});
  /* せなかの忍び刀 */
  gtag(K,BACK,()=>katana(K,[.4,1.36,-.26],[-.6,-.74,-.0].map(q=>q/.953),.72,{G,T:'#1c1c28',col:'#3a3c50',w:.045}));
  return{cell:.026,eye:{x:.078,y:1.128,w:.128,h:.112,a:.26,st:'sam',iris:'#9a6af0',line:'#0e0e1c'}}};
/* ガンテツ: 御神木の大木槌をふるう、山のちから持ち */
MODELS.gan=K=>{const{e,e2,c,c2,p,p2,b,v,pb,path}=K,W='#8a5a34',W2='#b8824e',L='#6ab04a',G='#d8b060';
  yoroi(K,{I:'#5a4a34',I2:'#6e5c42',L:'#d8f0a0',N:'#d8a878',N2:'#3a3226',R:'#f0e4c0',G,S:'#d8a078',hr:[-.3,.86,.38],hl:[.48,.56,.26]});kao(K,{H:'#3a3a2a',B:'#6ab04a',S:'#d8a078',old:1});for(let i=-3;i<=3;i++)c([i*.055,.99,.21],[i*.075,.84-Math.abs(i)*-.02,.26],.05,.012,'#3a3a2a',{k:.02});c([0,1.36,-.08],[0,1.48,-.12],.06,.08,'#3a3a2a',{k:.02});e([0,1.5,-.12],[.1,.08,.1],'#3a3a2a',{k:.02});
  /* 大木槌 */
  held(K,[-.3,.86,.38],()=>{const a=[-.16,.62,.62],q=[-.62,1.36,-.42],d=q.map((w,i)=>w-a[i]),l=Math.hypot(...d);c(a,q,.036,.036,W,{k:.002});for(const t of[.1,.2,.3])ringAt(K,a.map((w,i)=>w+d[i]*t),d,.048,.014,'#f0e4c0');
    /* 頭は、柄に直角。横むきの丸太 */const u=[.86,.5,-.08],h=q,H=(t,z=0)=>h.map((w,i)=>w+u[i]*t);c(H(-.36),H(.36),.23,.23,W2,{k:.004});for(const t of[-.3,-.1,.1,.3])ringAt(K,H(t),u,.252,.024,t*t>.05?G:'#5a3a20');for(const t of[-1,1])for(const[r0,C]of[[.2,'#e8c890'],[.13,'#c89a5a'],[.07,'#e8c890']])K.v(H(t*(.362+(.2-r0)*.03)),[0,0],[r0,0],.006,C,{r:turnTo(u)});for(let i=0;i<8;i++){const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...turnTo(u))),z=new T.Vector3(Math.cos(i*.785)*.25,0,Math.sin(i*.785)*.25).applyMatrix4(m);for(const t of[-.3,.3])e(H(t).map((w,j)=>w+z.getComponent(j)),[.024,.024,.024],'#5a3a20',{k:.002})}for(const[t,y]of[[-.2,.25],[.02,.26],[.2,.25]])e([H(t)[0],H(t)[1]+y,H(t)[2]],[.09,.024,.05],L,{r:[.4,t*9,.5],k:.004})});
  return{cell:.026,eye:{x:.078,y:1.128,w:.128,h:.112,a:.26,st:'sam',iris:'#6a8a2a',line:'#1c1810'},mouth:{k:'flat',y:1.0,w:.12}}};
/* タテワキ: 城門の大盾をかまえる、守りの武者 */
MODELS.tate=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,pb,pb2,pv,path}=K,I='#2c5a4a',I2='#3a7460',G='#e2b64c';
  yoroi(K,{I,I2,L:'#e8f4d0',N:'#4a4030',N2:'#1c2a26',R:'#c8a03a',hr:[-.42,.52,.2],hl:[.44,.62,.36]});kabuto(K,{I,I2,L:'#e8f4d0',F:'#8a6a3a',W:'#c8a03a'});
  /* やぐらの前立て */
  for(const s of[-1,1])b([s*.1,1.42,.3],[.028,.14,.02],G,{rd:.01});for(const[y,w]of[[1.36,.16],[1.46,.15],[1.56,.2]])b([0,y,.3],[w,.024,.03],G,{rd:.01});for(const s of[-1,1])c([s*.19,1.57,.3],[s*.27,1.64,.3],.026,.006,G,{k:.01});
  /* 大盾 */
  gtag(K,{a:[.46,.56,.4],s:[.95,.84,.95]},()=>{const r=[0,-.08,0];b([.42,.7,.52],[.38,.62,.045],'#5a4632',{r,rd:.03});for(const x of[-.25,0,.25])pb([.42+x,.7,.52],[.012,.62,.1],'#3a2c20',{r});for(const y of[.18,.7,1.22])b([.42,y,.53],[.4,.05,.055],I2,{r,rd:.015});for(const y of[.18,.7,1.22])for(const x of[-.3,-.1,.1,.3])e([.42+x,y,.59],[.028,.028,.02],G,{k:.003});ringAt(K,[.42,.95,.575],[0,0,1],.17,.022,G);e([.42,.95,.58],[.1,.1,.03],G,{k:.004});for(let i=0;i<5;i++){const a=i*1.257;e([.42+Math.sin(a)*.09,.95+Math.cos(a)*.09,.59],[.045,.045,.025],'#a8e070',{k:.004})}});
  held(K,[-.42,.52,.2],()=>{pole(K,[-.42,-.1,.3],[-.44,1.62,.12],'#3a2418');c([-.44,1.62,.12],[-.44,1.76,.11],.05,.055,'#f2f8ff',{k:.002});c([-.44,1.76,.11],[-.44,2.04,.08],.055,.004,'#f2f8ff',{k:.002});for(const x of[-.05,.05])c([-.44,1.6,.13],[-.44+x*2.4,1.4,.18],.04,.012,'#6ab04a',{k:.01,s:[0,.6]})});
  return{cell:.027,eye:{one:-1,x:.082,y:1.084,w:.128,h:.112,a:.26,st:'sam',iris:'#4ab06a',line:'#0c1814'}}};
/* ギンロウ: 銀の狼の面をつけた、二刀流の剣客 */
MODELS.gin=K=>{const{e,e2,c,c2,p,p2,b,v,pb,pv,path}=K,W='#dfe8f2',W2='#a8b8cc',B='#3a5a8a',T='#6fd8ff',N='#1c2438';
  yoroi(K,{I:'#3a4a68',I2:'#4e6288',L:W,N:'#22304e',N2:N,R:'#7ab8e8',G:'#cfd8e6',hr:[-.4,1.16,.2],hl:[.5,.66,.4]});
  /* 狼の面と毛なみ */
  gtag(K,HEAD,()=>{e([0,1.12,.0],[.27,.25,.26],W,{k:.03});c([0,1.08,.2],[0,1.02,.42],.13,.075,W,{k:.05});p([0,1.05,.5],[.045,.035,.05],N);p([0,.985,.36],[.09,.011,.16],N);for(const x of[.05])c2([x,.99,.42],[x,.94,.43],.014,.003,'#ffffff',{k:.002});c2([.15,1.28,.0],[.24,1.6,-.04],.1,.012,W,{k:.04});p2([.2,1.4,.08],[.05,.13,.07],B);for(const[X,Y,Z]of[[.46,1.02,-.1],[.44,.88,-.08],[.36,.8,.0]])c2([.2,1.06,.0],[X,Y,Z],.11,.012,W2,{k:.04});for(const[Y,Z]of[[1.44,-.26],[1.26,-.44],[1.02,-.48],[.8,-.46]])c([0,1.16,-.1],[0,Y,Z],.13,.012,W2,{k:.05});p2([.13,1.2,.22],[.09,.02,.08],B,{r:[0,0,.35]});e([0,1.25,.22],[.04,.055,.03],T,{k:.004,g:.8});});
  /* 尾 */
  path([[0,.52,-.22],[.1,.4,-.5],[.3,.56,-.76],[.34,.86,-.86]],.08,.13,W,{k:.03,s:.8});c([.34,.84,-.86],[.3,1.14,-.84],.13,.01,W2,{k:.04,s:[.8,1]});
  held(K,[-.4,1.16,.2],()=>katana(K,[-.34,1.12,.3],[-.82,.42,-.38],.9,{G:'#cfd8e6',T:B,side:[-.42,-.8,0]}));held(K,[.5,.66,.4],()=>katana(K,[.42,.7,.33],[.72,-.32,.6],.9,{G:'#cfd8e6',T:B}));
  return{cell:.027,eye:{x:.105,y:1.14,w:.13,h:.105,a:.5,st:'sam',iris:'#4fd0ff',lite:'#e0ffff',line:'#101a30'}}};
/* 風にふくらむマント。C=外 C2=ふち */
const manto=(K,C,C2,{r=.6,h=.74,w=1.25,j=.16,y=.94}={})=>gtag(K,{a:[0,.94,-.04],s:[1.08,1.2,1.12]},()=>K.sheet((u,t)=>{const q=(u*2-1)*w,A=Math.PI+q,tear=Math.abs(Math.sin(u*23+1))**3*j+Math.abs(Math.sin(u*9.3))*j*.45,k=t*(1-tear*t),R=k<.35?.235+(.37-.235)*(k/.35):.37+(r*1.08-.37)*((k-.35)/.65)**.85,f=Math.sin(q*8.5+.6)*.034*k+Math.sin(q*4+1)*.02*k,Y=y-k*h,z=-.04+Math.cos(A)*(R+f)*1.12;return[Math.sin(A)*(R+f),Y,z-k*.07]},44,9,.009,[C,C2,'#'+hex(C2).map(q=>Math.round(q*150).toString(16).padStart(2,'0')).join('')],(u,t,s)=>s<0?2:t>.9||u<.03||u>.97?1:0,{sw:(u,t)=>t*.4,sh:(u,t)=>1-.38*(.5+.5*Math.sin((u*2-1)*w*8.5+3.7))*t}));
/* 進化後 */
const ember9=(q,pts,col,w=.02)=>{for(let i=1;i<pts.length;i++)q(pts[i-1],pts[i],w,w*(i===pts.length-1?.3:.85),col,{k:.004,g:1})};
const FORMS9={
take:{neck:.95,leg:1.12,head:.97,col:{'#2f5a3a':'#1f4a36','#3f7248':'#2c6248','#2b3a30':'#1c2f2a'},eye:{iris:'#7ac82a'},add(K){const{e,e2,c,c2,p,p2,b,b2,v,path}=K,T='#6fae3a',L='#a8d860',G='#e2b64c';
  for(const[X,Y1,Z]of[[.4,1.86,-.52],[.56,1.62,-.5],[.62,1.34,-.46]]){c2([.12,.8,-.26],[X,Y1,Z],.03,.028,T,{k:.004});c2([X,Y1,Z],[X*1.22,Y1+.24,Z],.042,.004,L,{k:.004});for(const t of[.45,.75])e2([.12+(X-.12)*t,.8+(Y1-.8)*t,-.26+(Z+.26)*t],[.04,.014,.04],L,{k:.002})}
  c2([.16,1.36,.26],[.42,1.66,.16],.045,.008,G,{k:.01});e2([.36,.93,-.02],[.13,.08,.15],'#2c6248',{k:.01});manto(K,'#e8e0cc',L,{r:.5,h:.6});for(let i=0;i<7;i++){const a=i*.9;e([Math.sin(a)*.72,.4+(i%3)*.36,Math.cos(a)*.6],[.07,.016,.03],L,{r:[a,a,.5],k:.002,s:1})}}},
nagi:{neck:.95,leg:1.12,head:.97,col:{'#2a5fa8':'#1f4a9a','#3f7cc8':'#3a8ad8'},eye:{iris:'#1fc0e8'},add(K){const{e,e2,c,c2,p,v,path}=K,T='#6fe0ff',W='#f2faff',G='#ffd76a';
  /* 水の羽衣 */
  path([[-.3,.98,-.2],[-.62,1.3,-.44],[-.2,1.78,-.6],[.4,1.72,-.6],[.76,1.3,-.44],[.86,.8,-.3],[1.06,.6,-.2]],.045,.05,T,{k:.01,g:.3,n:44,s:.6});path([[.3,.6,-.22],[.62,.4,-.4],[.9,.5,-.44],[1.1,.34,-.36]],.05,.01,W,{k:.01,s:.8});path([[-.3,.6,-.22],[-.6,.34,-.4],[-.86,.42,-.44],[-1.04,.26,-.36]],.05,.01,W,{k:.01,s:.8});
  for(const[x,X,Y1]of[[.06,.22,1.66],[.13,.4,1.52]])c2([x,1.26,.27],[X,Y1,.2],.026,.005,G,{k:.006});for(let i=0;i<8;i++){const a=i*.785;e([Math.sin(a)*.78,.36+(i%4)*.32,Math.cos(a)*.66],[.045,.055,.045],i%2?T:W,{k:.002,g:.5,s:1})}held(K,[.3,.66,.4],()=>{for(const[x,q]of[[-1.05,1.34],[-1.2,1.5],[-.92,1.28]])c([x,q,.12],[x-.22,q-.2,.1],.034,.004,T,{k:.006,g:.4,s:[0,.5]})})}},
don:{neck:.95,leg:1.12,head:.97,col:{'#8a2a1e':'#6a1418','#a83a28':'#8a1e20','#a8322a':'#8a1a1e'},eye:{iris:'#ffb01e'},add(K){const{e,e2,c,c2,path}=K,E='#ff6a1e',Y='#ffd04a',G='#e2b64c';
  /* 雷神のような太鼓の輪 */
  path(Array.from({length:17},(_,i)=>{const a=-1.7+i*.2125;return[Math.sin(a)*.86,1.0+Math.cos(a)*.86,-.6]}),.026,.026,G,{k:.003,n:40});for(let i=0;i<5;i++){const a=-1.5+i*.75,x=Math.sin(a)*.86,y=1+Math.cos(a)*.86;c([x,y,-.54],[x,y,-.66],.14,.14,'#8a1a1e',{k:.004});e([x,y,-.41],[.12,.12,.014],'#f4e8d0',{k:.004});for(let j=0;j<3;j++){const b=j*2.094;e([x+Math.sin(b)*.04,y+Math.cos(b)*.04,-.4],[.03,.045,.014],E,{k:.003,g:.5,r:[0,0,-b]})}}
  for(const[x,X,Y1]of[[0,0,1.92],[.1,.26,1.78],[.18,.46,1.56]])(x?c2:c)([x,1.34,-.04],[X,Y1,-.12],.09,.008,x===.1?Y:E,{k:.03,g:.9,s:[.1,.8]});for(const z of[-.06,.08])c2([.36,.94,z],[.54,1.1,z*1.4],.05,.006,G,{k:.004})}},
haya:{neck:.93,leg:1.16,head:.97,col:{'#2a2c44':'#1a1a30','#40446a':'#3a2a6a','#d83a4a':'#8a4af0','#a8283a':'#6a2ac8'},eye:{iris:'#ff5a7a'},add(K){const{e,e2,c,c2,v,path}=K,P='#8a4af0',L='#c8a0ff',G='#aab4c8';
  /* 大手裏剣 */
  const o=[0,.98,-.42];for(let i=0;i<4;i++){const a=i*1.5708+.785,s=Math.sin(a),k=Math.cos(a);c([s*.1,.98+k*.1,-.42],[s*.44,.98+k*.44,-.44],.1,.085,'#dfe6f2',{k:.01});c([s*.44,.98+k*.44,-.44],[s*.92+k*.12,.98+k*.92-s*.12,-.46],.085,.004,'#dfe6f2',{k:.01});c([s*.2,.98+k*.2,-.5],[s*.72+k*.06,.98+k*.72-s*.06,-.5],.03,.006,P,{k:.003,g:.7})}ringAt(K,[0,.98,-.42],[0,0,1],.15,.03,'#1a1a30');
  path([[.08,.95,-.2],[.34,1.1,-.5],[.3,1.36,-.8],[.62,1.44,-.98],[.72,1.7,-1.1]],.09,.02,P,{k:.015,s:1});c2([.08,1.29,.24],[.2,1.5,.2],.03,.005,G,{k:.006});for(const z of[-.05,.09])c2([.34,.9,z],[.52,1.08,z],.05,.006,'#3a2a6a',{k:.006});for(let i=0;i<5;i++){const a=i*1.257;c([Math.sin(a)*.7,.3+(i%3)*.3,Math.cos(a)*.6],[Math.sin(a+.4)*.74,.34+(i%3)*.3,Math.cos(a+.4)*.64],.035,.005,L,{k:.002,g:.8,s:1})}}},
gan:{neck:.95,leg:1.1,head:.98,col:{'#5a4a34':'#3a4a2e','#6e5c42':'#4c6238','#b8824e':'#9a6236'},eye:{iris:'#b8e04a'},add(K){const{e,e2,c,c2,path}=K,L='#6ab04a',L2='#a8e070',W='#7a4e2c',G='#d8b060';
  for(const s of[-1,1])path([[s*.16,1.34,.0],[s*.36,1.56,-.04],[s*.4,1.84,.0],[s*.58,2.0,.02]],.05,.012,W,{k:.01});for(const[x,y]of[[.38,1.6],[.42,1.86],[.58,2.02],[.3,1.74]])for(const s of[0,1.6])e2([x+Math.cos(s*2)*.05,y+s*.03,.0],[.1,.03,.07],s?L2:L,{r:[.3,s*2,.4],k:.004});
  for(const[X,Y1,Z,q]of[[.36,1.14,-.42,L],[.52,.92,-.44,L2],[.5,.66,-.42,L],[.0,1.0,-.62,L2]])(X?c2:c)([X*.3,.94,-.16],[X,Y1-.3,Z],.12,.02,q,{k:.03,s:[0,.6]});e2([.36,.93,-.01],[.14,.09,.15],'#4c6238',{k:.01});e2([.36,.99,-.01],[.1,.05,.11],L,{k:.02});held(K,[-.3,.86,.38],()=>{const u=[.86,.5,-.08],m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...turnTo(u)));for(const t of[-.2,.2])for(let i=0;i<6;i++){const a=i*1.047,P=r=>{const z=new T.Vector3(Math.cos(a)*r,0,Math.sin(a)*r).applyMatrix4(m);return[-.62+u[0]*t+z.x,1.36+u[1]*t+z.y,-.42+u[2]*t+z.z]};c(P(.22),P(.38),.045,.005,G,{k:.004})}})}},
tate:{neck:.95,leg:1.1,head:.98,col:{'#2c5a4a':'#1e4438','#3a7460':'#2c6a54','#8a6a3a':'#c8a03a'},eye:{iris:'#a8ff8a'},add(K){const{e,e2,c,c2,p,b,b2,pb,path}=K,G='#e2b64c',T='#7af0a0',I='#2c6a54';
  /* せなかに天守の屋根と、もう1まいの盾 */
  for(const[y,w]of[[.96,.62],[1.3,.5],[1.64,.36]]){b([0,y,-.5],[w,.035,.16],I,{rd:.02});for(const s of[-1,1])c([s*w,y,-.5],[s*(w+.16),y+.1,-.5],.045,.008,G,{k:.01});b([0,y+.15,-.5],[w*.62,.12,.1],'#efe6d0',{rd:.01});for(const x of[-.3,0,.3])pb([x*w*1.2,y+.15,-.42],[.05,.05,.06],'#2a2418')}c([0,1.9,-.5],[0,2.06,-.5],.05,.008,G,{k:.006});for(const s of[-1,1])path([[s*.2,1.82,-.5],[s*.24,1.98,-.5],[s*.14,2.08,-.5]],.045,.008,G,{k:.006});
  gtag(K,{a:[.46,.56,.4],s:[.95,.84,.95]},()=>{c([.42,.95,.62],[.42,.95,.74],.05,.008,G,{k:.01});for(const[x,y]of[[-.28,.4],[.28,.4],[-.28,1.0],[.28,1.0]])c([.42+x,y+.05,.56],[.42+x*1.1,y+.05,.7],.045,.006,G,{k:.004});for(const x of[-.2,.2])e([.42+x,.5,.585],[.03,.12,.014],T,{k:.002,g:.8})})}},
gin:{neck:.95,leg:1.14,head:.98,col:{'#3a4a68':'#22304e','#4e6288':'#36507e','#dfe8f2':'#f4faff'},eye:{iris:'#a0f4ff'},add(K){const{e,e2,c,c2,path}=K,W='#f4faff',T='#6fd8ff',B='#a8b8cc';
  for(const[pts,t]of[[[[.04,.5,-.24],[.46,.5,-.54],[.8,.74,-.66],[.92,1.04,-.6]],[.84,1.42,-.46]],[[[-.04,.5,-.24],[-.4,.44,-.54],[-.74,.6,-.7],[-.9,.86,-.66]],[-.86,1.24,-.5]]]){path(pts,.07,.13,W,{k:.03,s:.8});c(pts[3],t,.13,.01,T,{k:.05,g:.3,s:[.8,1.2]})}
  for(const[Y,Z]of[[1.74,-.2],[1.62,-.46],[1.36,-.64]])c([0,1.2,-.1],[0,Y,Z],.12,.01,B,{k:.05,s:[0,.4]});c([0,1.28,.2],[0,1.62,.24],.04,.006,T,{k:.01,g:.8});for(const s of[-1,1])path([[s*.06,1.28,.21],[s*.24,1.44,.2],[s*.26,1.66,.12]],.03,.006,'#cfd8e6',{k:.008});c2([.4,.96,.04],[.62,1.18,.04],.055,.006,T,{k:.01,g:.5});for(let i=0;i<7;i++){const a=i*.9;for(let j=0;j<3;j++){const b=j*1.047,x=Math.sin(a)*.84,y=.4+(i%3)*.4,z=Math.cos(a)*.7;c([x-Math.sin(b)*.06,y-Math.cos(b)*.06,z],[x+Math.sin(b)*.06,y+Math.cos(b)*.06,z],.013,.013,W,{k:.002,g:.7,s:1})}}}},
gouz:{neck:.95,leg:1.1,head:.98,col:{'#4a2420':'#2a1a1e','#6a322a':'#3f2428','#c8321e':'#e8401e'},eye:{iris:'#ffe04a'},add(K){const{e,e2,c,c2,p,v,path}=K,E='#ff6a1a',Y='#ffc84a',G='#d89a34',I='#2a2226';
  /* 左の肩にも大筒、せなかに火薬の炎 */
  held(K,[.44,.8,.0],()=>{const a=[.5,1.0,-.62],q=[.54,.94,.7],d=q.map((w,i)=>w-a[i]);c(a,q,.13,.115,I,{k:.004});for(const t of[.02,.4,.94])ringAt(K,a.map((w,i)=>w+d[i]*t),d,.155,.024,G);e([.541,.937,.713],[.096,.096,.016],'#140c0c',{k:.002});e([.541,.937,.724],[.06,.06,.016],E,{k:.002,g:1})});
  path([[.12,1.4,.1],[.2,1.74,.02],[.1,2.06,.06]],.06,.008,'#f0e0c0',{k:.01},1);for(const[X,Y1,Z,w,q]of[[.26,1.9,-.62,.12,E],[.5,1.68,-.66,.1,Y],[.7,1.4,-.62,.09,E]])c2([.12,1.0,-.28],[X,Y1,Z],w,.01,q,{k:.04,g:.9,s:[.1,.9]});held(K,[-.44,.8,.2],()=>{c([-.44,.915,.98],[-.42,1.02,1.4],.08,.008,Y,{k:.02,g:1,s:[.1,.6]});c([-.44,.915,.98],[-.54,.94,1.3],.07,.008,E,{k:.02,g:1,s:[.1,.6]})});for(const z of[-.08,.1])c2([.42,.96,z],[.62,1.14,z*1.6],.04,.005,G,{k:.004})}},
tsuba:{neck:.95,leg:1.14,head:.97,col:{'#241c28':'#f0eaf2'},eye:{iris:'#ff3a5a'},add(K){const{e,e2,c,c2,p,v,path}=K,R='#d8283e',W='#ffffff',Y='#ffd84a',P='#ff9ab0';
  const hana=(x,y,z,s,q=R)=>{for(let i=0;i<5;i++){const a=i*1.257;e([x+Math.cos(a)*.055*s,y+Math.sin(a)*.055*s,z],[.05*s,.05*s,.032*s],q,{k:.004})}e([x,y,z+.02*s],[.03*s,.03*s,.03*s],Y,{k:.003})};hana(-.24,1.3,.14,1);hana(.2,.84,.24,.8,R);
  /* 椿の枝の光背 */
  path(Array.from({length:19},(_,i)=>{const a=-2+i*.222;return[Math.sin(a)*.74,1.2+Math.cos(a)*.74,-.5]}),.024,.02,'#5a3a30',{k:.003,n:40});for(let i=0;i<7;i++){const a=-1.8+i*.6;hana(Math.sin(a)*.74,1.2+Math.cos(a)*.74,-.46,1.5,i%2?R:W);e([Math.sin(a+.28)*.78,1.2+Math.cos(a+.28)*.78,-.5],[.1,.03,.05],'#3f8a4a',{r:[0,0,-a],k:.004})}
  manto(K,W,R,{r:.6});for(let i=0;i<6;i++){const a=i*1.05+.4;e([Math.sin(a)*.82,.3+(i%3)*.4,Math.cos(a)*.66],[.055,.014,.04],i%2?R:P,{r:[a,a,.4],k:.002,s:1})}}},
akat:{neck:.95,leg:1.12,head:.98,col:{'#b81e22':'#9a1220','#d8342c':'#c8242a'},eye:{iris:'#ffc02e'},add(K){const{e,e2,c,c2,p,v,path}=K,E='#ff6a1a',Y='#ffc84a',G='#f0c04a';
  /* 火の鳥のつばさ */
  for(const[X,Y1,Z,q]of[[.7,2.02,-.56,Y],[1.0,1.78,-.6,E],[1.16,1.46,-.6,Y],[1.12,1.12,-.56,E],[.92,.82,-.5,Y]]){c2([.14,.98,-.22],[X*.6,.98+(Y1-.98)*.6,Z*.85],.07,.09,q===Y?'#d8342c':'#9a1220',{k:.04,s:[0,.4]});c2([X*.6,.98+(Y1-.98)*.6,Z*.85],[X,Y1,Z],.09,.008,q,{k:.03,g:.9,s:[.4,1.1]})}
  c2([.3,1.94,.08],[.36,2.24,.0],.045,.006,E,{k:.01,g:1,s:[.1,.5]});c2([.55,1.76,.14],[.68,1.98,.08],.04,.006,Y,{k:.01,g:1,s:[.1,.5]});held(K,[.3,.7,.42],()=>{for(const[t,w,q,l]of[[.0,.09,E,.52],[.14,.07,Y,.4],[.3,.055,E,.3]]){const p0=[.78+.84*t,.44-.44*t,.72+.45*t];c(p0,[p0[0]-.12,p0[1]+l,p0[2]-.1],w,.006,q,{k:.02,g:1,s:[.1,.9]})}});for(const z of[-.08,.08])c2([.42,.94,z],[.62,1.16,z*1.5],.05,.006,G,{k:.004});v([0,.94,-.02],[.24,-.02],[.32,.12],.018,G,{a:3.14,w:1.9})}},
ryuz:{neck:.95,leg:1.12,head:.98,col:{'#1f3568':'#152a5a','#2f4f94':'#23479a'},eye:{iris:'#a0ffff'},add(K){const{e,e2,c,c2,p,v,path}=K,T='#5fe0f0',B='#2f7ad8',W='#e8fbff',G='#cfd8e6';
  /* 体をめぐる水の龍 */
  path([[-.1,.16,-.62],[.62,.24,-.5],[.86,.5,.0],[.5,.74,.5],[-.2,.62,.62]].slice(0,3).concat([[.92,.96,-.3],[.5,1.42,-.62],[-.2,1.7,-.62],[-.52,2.0,-.36],[-.3,2.2,.0]]),.045,.115,B,{k:.01,g:.12,n:56,s:.5});for(let i=0;i<9;i++){const t=[[.62,.34,-.52],[.9,.62,-.06],[1.0,1.0,-.32],[.76,1.28,-.54],[.48,1.52,-.66],[.1,1.68,-.72],[-.22,1.82,-.68],[-.46,2.06,-.46],[-.5,2.2,-.2]][i];e(t,[.045,.09,.05],T,{k:.02,g:.4,s:.5})}
  e([-.24,2.22,.08],[.13,.11,.15],B,{k:.02,g:.12,s:.6});c([-.22,2.2,.18],[-.18,2.14,.38],.09,.055,B,{k:.02,g:.12,s:.6});for(const s of[-1,1]){path([[-.24+s*.07,2.3,.04],[-.24+s*.16,2.46,-.1],[-.24+s*.14,2.62,-.2]],.032,.006,W,{k:.006,s:.6});c([-.19+s*.05,2.15,.36],[-.16+s*.3,2.08,.4],.014,.004,T,{k:.003,g:.6,s:.7});e([-.22+s*.085,2.26,.18],[.024,.024,.024],'#fff27a',{k:.002,g:1,s:.6})}
  c2([.34,1.5,.24],[.7,1.78,.1],.04,.006,G,{k:.006});for(const z of[-.08,.08])c2([.42,.94,z],[.64,1.1,z*1.5],.05,.006,T,{k:.004,g:.4})}},
sigu:{neck:.95,leg:1.14,head:.98,col:{'#23252e':'#15161e','#343844':'#262a38','#33507e':'#5a1a24','#b4bdca':'#7a1220','#7d776e':'#4a1a22',[mix9('#b4bdca','#ffffff',.22)]:'#8c1a28',[mix9('#b4bdca','#7d776e',.55)]:'#6a1a26',[mix9('#7d776e','#000000',.35)]:'#34101a','#b8512a':'#e03a24','#b4502c':'#e03a24'},eye:{iris:'#ffd02e'},add(K){const{e,e2,c,c2,p,p2,b2,v,path}=K,G='#e6b84a',Y='#fff0a0',D='#15161e',R='#8e2430';
  /* ひるがえる黒いマントと、金の稲妻もよう */
  manto(K,D,R,{r:.74,h:.7,w:1.35,j:.22});
  /* 前立てを大きく、額に金の鬼 */
  for(const s of[-1,1]){path([[s*.12,1.29,.3],[s*.36,1.36,.28],[s*.56,1.58,.22],[s*.62,1.86,.14]],.045,.006,G,{k:.01});c([s*.05,1.33,.33],[s*.1,1.5,.33],.028,.005,G,{k:.006})}
  /* 肩の角と、右手でにぎる二本目の刀(両手に一本ずつ) */
  for(const[X,Y1,z]of[[.62,1.12,.08],[.68,1.02,-.08]])c2([.42,.94,z],[X,Y1,z*1.6],.05,.006,G,{k:.004});held(K,[-.44,.5,.16],()=>katana(K,[-.36,.40,.05],[-.5,.62,.6],.95,{G,col:'#fff2c0',glow:.3}));}},
mugen:{neck:.95,leg:1.12,head:.98,col:{'#7a3af0':'#5a2aff','#2a1650':'#1c1a6a'},eye:{iris:'#8ff0ff'},add(K){const{e,e2,c,c2,p,p2,v,path}=K,G='#d8b04a',V='#5a2aff',L='#c8a0ff',T='#8ff0ff',N='#160e28',W='#e8f2ff';
  /* 外がわの大きな刃の輪 */
  for(let i=0;i<8;i++){const a=-1.75+i*.5,s=Math.sin(a),k=Math.cos(a),q=r=>[s*r,1.16+k*r,-.66];c(q(1.0),q(1.14),.03,.03,N,{k:.002});ringAt(K,q(1.15),[s,k,0],.07,.014,G);K.blade([1.18,1.34,1.5,1.62,1.74,1.88].map(q),t=>[.062,.066,.07,.06,.038,.001][Math.round(t*5)],[k,-s,0],.018,'#c4cfe6','#ffffff',{two:1,g:.15});c([q(1.2)[0],q(1.2)[1],-.62],[q(1.66)[0],q(1.66)[1],-.62],.017,.004,i%2?T:L,{k:.001,g:1})}
  path([[.14,1.44,.02],[.3,1.78,-.06],[.24,2.2,-.02],[.1,2.42,.08]],.07,.008,G,{k:.012},1);c([0,1.36,.33],[0,1.74,.28],.04,.005,G,{k:.01});
  /* うかぶ大きなこて */
  for(const s of[-1,1]){e([s*.98,.72,.16],[.15,.17,.15],'#e4dcee',{k:.02,s:.7});ringAt(K,[s*.98,.84,.12],[0,1,-.2],.17,.03,G,{s:.7});for(const d of[-.1,-.03,.04,.11])c([s*(.98+d),.64,.24],[s*(.98+d*1.3),.44,.34],.045,.006,N,{k:.006,s:[.7,.9]});e([s*.98,.74,.29],[.05,.05,.03],V,{k:.003,g:1,s:.7})}
  for(const z of[-.08,.08])c2([.42,.94,z],[.7,1.2,z*1.6],.055,.006,G,{k:.004});}}};
/* ---------- 構えと頭身 ----------
   形は、まっすぐ立った姿で作っておき、ここで足をのばし、腰をひねり、頭を小さくする。
   hd=頭 leg=足の長さ tor=胴の長さ sh=肩はば big=全体 sp=足の開き[左,右] fz=足の前後 bend=ひざ tw=腰のひねり hy=顔の向き lean=かたむき[横,前] */
const POSE9={
take:{sp:[.16,.2],fz:[.2,-.22],bend:.09,tw:-.32,hy:.12,lean:[.06,.1]},
nagi:{sp:[.14,.2],fz:[.18,-.2],bend:.08,tw:.3,hy:-.05,lean:[-.1,.04]},
don:{sp:[.2,.2],fz:[.12,-.08],bend:.09,tw:.18,hy:.02,lean:[-.05,.06],sh:1.2},
haya:{sp:[.2,.26],fz:[.24,-.3],bend:.14,tw:-.4,hy:.2,lean:[.1,.26],hd:.74,sh:1.16},
gan:{sp:[.2,.2],fz:[.14,-.1],bend:.06,tw:.22,hy:0,lean:[.04,0],sh:1.34,big:1.05},
gouz:{sp:[.24,.24],fz:[.18,-.18],bend:.1,tw:.12,hy:0,lean:[.02,.08],sh:1.36,big:1.08},
tsuba:{sp:[.16,.18],fz:[.12,-.14],bend:.03,tw:-.42,hy:.42,lean:[-.05,-.03],leg:1.72},
tate:{sp:[.18,.24],fz:[.22,-.22],bend:.1,tw:-.2,hy:.02,lean:[.05,.1],sh:1.3,big:1.05},
gin:{sp:[.2,.26],fz:[.26,-.26],bend:.13,tw:-.25,hy:.1,lean:[.05,.2],hd:.86},
akat:{sp:[.2,.24],fz:[.2,-.24],bend:.1,tw:.28,hy:-.05,lean:[0,.1],sh:1.3,big:1.06},
ryuz:{sp:[.18,.22],fz:[.2,-.2],bend:.08,tw:.2,hy:-.02,lean:[-.02,.03],sh:1.28,big:1.06},
sigu:{sp:[.08,.12],fz:[.1,-.08],bend:.02,tw:.1,hy:-.04,lean:[0,.02],leg:1.16,tor:1.05,hd:.97,sh:1.1},
mugen:{sp:[.16,.2],fz:[.16,-.14],bend:.05,tw:-.12,hy:.08,lean:[0,.02],leg:1.62,hd:.76,sh:1.36,big:1.08}};
function pose9(K,f,o){const{up=0,hd=.8,leg=1.62,tor=1.08,sh=1.2,big=1,sp=[.1,.1],fz=[0,0],bend=0,tw=0,hy=0,lean=[0,0]}=o,HIP=.46,NK=.92,sm=t=>{t=clamp(t);return t*t*(3-2*t)},ang=y=>tw*sm((y-.36)/.36);
  const B=([x,y,z])=>{const k=sm((y-.56)/.3);x*=(1+(sh-1)*k)*(1-.07*Math.exp(-(((y-.6)/.07)**2)));const t=Math.max(0,1-y/HIP),q=Math.tanh(x/.07),L=q>0?0:1;x+=q*sp[L]*t;z+=Math.abs(q)*(fz[L]*t+Math.sin(Math.PI*Math.min(1,t))*bend);const a=ang(y),u=Math.max(0,y-HIP+.1),X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a);return[(X+lean[0]*u)*big,(y<HIP?y*leg:HIP*leg+(y-HIP)*tor)*big+up,(Z+lean[1]*u)*big]};
  const rig=(A,th,s)=>{const b=B(A),c=Math.cos(th),d=Math.sin(th);return{th,s:s[0],f:p=>{const x=(p[0]-A[0])*s[0],y=(p[1]-A[1])*s[1],z=(p[2]-A[2])*s[2];return[b[0]+x*c+z*d,b[1]+y,b[2]+z*c-x*d]}}};
  const H=rig([0,NK,0],hy,[hd*big,hd*big,hd*big]),bk=rig(BACK.a,ang(.8),[big,big,big]),body={th:0,s:big,f:B},memo=new Map();
  const flr={th:0,s:1,f:p=>p},of=q=>{if(q.G===FLOOR)return flr;if(q.G===BODY)return body;const c=q.c,g=q.G||(c[1]>1&&c[2]>-.32&&Math.abs(c[0])<.62?HEAD:c[2]<-.3||Math.abs(c[0])>.62||c[1]>1.3?BACK:null);if(g===HEAD)return H;if(g===BACK)return bk;if(!g)return body;if(!memo.has(g))memo.set(g,rig(g.a,ang(g.a[1]),(g.s||[1,1,1]).map(v=>v*big)));return memo.get(g)};
  /* 左右対称の部品は、片方ずつに分ける */
  const two=l=>l.flatMap(q=>q.m?[{...q,m:0},{...q,m:0,c:[-q.c[0],q.c[1],q.c[2]],...(q.a?{a:[-q.a[0],q.a[1],q.a[2]],b:[-q.b[0],q.b[1],q.b[2]]}:{}),...(q.rot?{rot:q.rot.map((v,i)=>i%3?v:-v)}:{})}]:[q]);
  K.H=K.H.flatMap(h=>h.m?[{...h,m:0},{...h,m:0,v:h.v.map(p=>[-p[0],p[1],p[2]]),t:h.t.map(([a,b,c,k])=>[a,c,b,k])}]:[h]);for(const h of K.H){h.c=[0,1,2].map(i=>h.v.reduce((s,p)=>s+p[i],0)/h.v.length);const t=of(h);h.v=h.v.map(t.f)}
  const S=two(K.S),P=two(K.P);K.S.length=K.P.length=0;K.S.push(...S);K.P.push(...P);const grp=new Map();for(const q of S)if(q.grp){const g=grp.get(q.grp)||[];g.push(q);grp.set(q.grp,g)}const gof=new Map();for(const[k,l]of grp)gof.set(k,of({G:l[0].G,c:[0,1,2].map(i=>l.reduce((s,q)=>s+q.c[i],0)/l.length)}));
  for(const q of[...S,...P]){const t=q.grp?gof.get(q.grp):of(q),y0=q.c[1],th=t===body?ang(y0):t.th;if(q.t===1){q.a=t.f(q.a);q.b=t.f(q.b);q.r1*=t.s;q.r2*=t.s;q.c=q.a.map((v,i)=>(v+q.b[i])/2);q.R=Math.hypot(...q.a.map((v,i)=>v-q.b[i]))/2+Math.max(q.r1,q.r2);continue}
    q.c=t.f(q.c);if(!q.r){for(const n of['r0','y0','r1','y1','R'])q[n]*=t.s;continue}q.r=[q.r[0]*t.s*(t===body?1+(sh-1)*sm((y0-.56)/.3):1),q.r[1]*t.s*(t===body&&y0<HIP?(leg-1)*.7+1:1),q.r[2]*t.s];q.R=Math.max(...q.r);if(th){const R=q.rot||[1,0,0,0,1,0,0,0,1],c=Math.cos(th),d=Math.sin(th),M=[c,0,-d,0,1,0,d,0,c];q.rot=[0,1,2].flatMap(i=>[0,1,2].map(j=>R[i*3]*M[j]+R[i*3+1]*M[3+j]+R[i*3+2]*M[6+j]))}}
  const y=f.eye,out={...f};if(y){out.eye={...y,w:y.w*H.s,h:y.h*H.s,at:(y.one?[y.one]:[-1,1]).map(s=>{const p=H.f([s*y.x,y.y,y.z||0]);return[p[0],p[1],p[2],s*(y.a||0)+hy,s*(y.rot||0)]})}}if(f.mouth){const p=H.f([0,f.mouth.y,0]);out.mouth={...f.mouth,w:f.mouth.w*H.s,at:[p[0],p[1],p[2],hy]}}return out}
for(const id in POSE9){const M0=MODELS[id];MODELS[id]=K=>{const f=M0(K);return K.raw?f:pose9(K,f,POSE9[id])}}
/* ===== 第3章「地の底の灯り」 ===== */
/* 水晶のかけら: a=根もと b=先 r=太さ。面ごとに色を変えて、角をはっきり見せる */
const shard=(K,a,b,r,cols,{m=0,g=.05,n=6,tip=.36,s=0}={})=>{const d=new T.Vector3(...b).sub(new T.Vector3(...a)),w=d.clone().normalize(),q=Math.abs(w.y)>.9?new T.Vector3(0,0,1):new T.Vector3(0,1,0),u=q.cross(w).normalize(),h=w.clone().cross(u),A=new T.Vector3(...a),at=(k,R,i)=>{const t=i/n*6.283+.3;return A.clone().addScaledVector(d,k).addScaledVector(u,Math.cos(t)*R).addScaledVector(h,Math.sin(t)*R).toArray()},v=[],t=[],N=cols.length;for(let i=0;i<n;i++){const o=v.length,c=[0,2,1,0,1,2][i%6]%N;v.push(at(0,r*.72,i),at(0,r*.72,i+1),at(1-tip,r,i+1),at(1-tip,r,i));t.push([o,o+1,o+2,c],[o,o+2,o+3,c]);const e=v.length,c1=[1,0,2,1,2,0][i%6]%N;v.push(at(1-tip,r,i),at(1-tip,r,i+1),b.slice());t.push([e,e+1,e+2,c1])}K.H.push({v,t,cols,sh:v.map(()=>1),sw:v.map(()=>s),g,m})};
/* 歯車: 中心 半径 厚みの半分 歯の数。ry=たてじくの向き */
const cog=(K,c,R,h,n,col,rim,{ry=0,rx=0,m=0,hub,g}={})=>{const poly=[];for(let i=0;i<n;i++)for(const[t,r]of[[.04,.84],[.2,1],[.48,1],[.64,.84]]){const a=(i+t)/n*6.283;poly.push([Math.cos(a)*R*r,Math.sin(a)*R*r])}const M=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,0)),P=new T.Vector3(),at=(x,y,z)=>{P.set(x,y,z).applyMatrix4(M);return[P.x+c[0],P.y+c[1],P.z+c[2]]};(m?K.plate2:K.plate)(poly,at,h,col,rim||col,{bv:R*.05,g});if(hub){const z=[0,0,1],ax=new T.Vector3(...z).applyMatrix4(M).toArray(),f=m?K.v2:K.v,r=turnTo(ax);f(c,[0,h*1.05],[R*.62,h*1.05],h*.18,hub[0],{r});f(c,[0,h*1.3],[R*.3,h*1.3],h*.35,hub[1],{r,g:hub[2]||0})}};
/* 胞子の女王マイセリア: 光るかさをかぶり、レースのベールをまとう、森の女王 */
MODELS.myco=K=>{const{e,e2,c,c2,p,p2,path,v,b}=K,I='#27306e',I2='#3b4aa0',W='#f3ecdc',C='#6ff0e0',M='#e07ad0',D='#141a44',S='#e6dcef';
  /* 根のドレス: ひだを何段も重ねる */
  c([0,1.18,0],[0,.72,-.02],.17,.27,W,{k:.05});c([0,.72,-.02],[0,.12,-.05],.27,.5,S,{k:.06});for(let r=0;r<3;r++)for(let i=0;i<12;i++){const a=i/12*6.283+r*.26,R=.3+r*.11,y=.78-r*.24;c([Math.sin(a)*R*.8,y,Math.cos(a)*R*.78-.03],[Math.sin(a)*(R+.16),y-.3,Math.cos(a)*(R+.14)-.04],.09,.028,[W,S,'#cfc4e8'][(i+r)%3],{k:.03,s:[0,.18]})}
  for(let i=0;i<14;i++){const a=i/14*6.283;e([Math.sin(a)*(.52+(i%2)*.09),.12+(i%2)*.16,Math.cos(a)*(.5+(i%2)*.08)-.04],[.034,.034,.034],i%2?C:M,{k:.004,g:1,s:.15})}
  /* 胴と肩: きのこの板のえり */
  e([0,1.2,0],[.22,.2,.18],I2,{k:.05});p([0,1.12,.18],[.045,.16,.12],C,{g:.9});for(let i=0;i<9;i++){const a=(i-4)*.36+3.1416;c([Math.sin(a)*.16,1.34,Math.cos(a)*.12],[Math.sin(a)*.46,1.62-Math.abs(i-4)*.05,Math.cos(a)*.34-.04],.07,.035,i%2?I:I2,{k:.02});e([Math.sin(a)*.47,1.64-Math.abs(i-4)*.05,Math.cos(a)*.35-.04],[.04,.04,.04],C,{k:.004,g:1})}
  e2([.26,1.33,0],[.13,.085,.12],I,{k:.02});for(const[x,z]of[[.22,.06],[.31,.04],[.28,-.05]])p2([x,1.4,z],[.028,.05,.028],C,{g:1});
  /* うで: 長くてほっそり。手から胞子の糸 */
  c2([.28,1.28,.02],[.46,1.0,.12],.052,.042,W,{k:.03});c2([.46,1.0,.12],[.62,1.14,.36],.042,.032,W,{k:.03});c2([.5,1.0,.14],[.62,.7,.1],.075,.02,I2,{k:.03,s:[0,.4]});for(const[X,Y,Z]of[[.7,1.24,.42],[.74,1.16,.46],[.72,1.07,.47]])c2([.62,1.14,.36],[X,Y,Z],.022,.008,W,{k:.01});e2([.72,1.36,.44],[.085,.085,.085],C,{k:.004,g:1,s:.12});e2([.72,1.36,.44],[.05,.12,.05],'#e8fffa',{k:.004,g:1,s:.12});
  /* 顔と、長い髪のような菌糸 */
  c([0,1.32,0],[0,1.5,.02],.07,.065,S,{k:.03});e([0,1.64,.06],[.2,.215,.19],S,{k:.03});e([0,1.55,.1],[.14,.11,.14],S,{k:.05});p2([.135,1.57,.17],[.032,.014,.1],'#d8a8e0');p([0,1.525,.24],[.036,.013,.08],'#9a3f8a');
  for(const[x,z,X,Y,Z,w]of[[.17,.05,.27,1.1,.1,.055],[.2,-.02,.36,1.0,-.1,.06],[.15,-.1,.28,.86,-.3,.07],[.05,-.13,.1,.76,-.36,.08]])path([[x,1.72,z],[x*1.3,1.5,z*1.1],[X,Y,Z]],w,.012,'#c9bdf0',{k:.03,s:.4},1);
  /* かさ: 二重の大きなかさと、ひだ、光る水玉 */
  e([0,2.0,-.04],[.66,.3,.62],I,{k:.02,y:1});e([0,1.9,-.05],[.6,.09,.56],D,{k:.02});e([0,2.2,-.05],[.34,.22,.32],I2,{k:.09});c([0,2.32,-.06],[0,2.62,-.12],.12,.03,I2,{k:.08});e([0,2.66,-.13],[.065,.075,.065],C,{k:.01,g:1});
  for(let i=0;i<22;i++){const a=i/22*6.283;b([Math.sin(a)*.4,1.835,Math.cos(a)*.37-.02],[.008,.035,.17],i%2?'#b9aee8':'#8f86cc',{r:[0,a,0],k:.002})}
  for(let i=0;i<11;i++){const a=i/11*6.283+.2;p([Math.sin(a)*.54,2.08,Math.cos(a)*.5-.02],[.085,.09,.085],i%3?C:M,{g:1})}for(let i=0;i<7;i++){const a=i/7*6.283;p([Math.sin(a)*.27,2.3,Math.cos(a)*.25-.05],[.055,.06,.055],C,{g:1})}
  /* ベールのしずく */
  for(let i=0;i<16;i++){const a=i/16*6.283,x=Math.sin(a)*.63,z=Math.cos(a)*.59-.02,l=.14+(i%3)*.09;if(Math.cos(a)>.55)continue;c([x,1.92,z],[x*1.03,1.9-l,z*1.03],.012,.006,'#d8f8ff',{k:.002,s:[0,.25],g:.4});e([x*1.03,1.88-l,z*1.03],[.026,.034,.026],i%2?C:'#fff0b0',{k:.002,g:1,s:.25})}
  return{cell:.034,eye:{x:.088,y:1.645,w:.115,h:.125,a:.36,st:'boss',iris:'#c23ad0',line:'#1a1238'}}};
/* トモリ: ちょうちんを持つ、灯りキノコの子 */
MODELS.tomo=K=>{const{e,e2,c,c2,p,p2,path,b,v}=K,S='#ffe9d0',G='#2f9a78',G2='#1f6e5e',Y='#ffe27a',C='#8ffcd8',W='#fff8ea',B='#8a5a35';
  /* 体と、葉っぱの服 */
  c([0,.62,0],[0,.36,0],.16,.23,W,{k:.05});for(let i=0;i<9;i++){const a=i/9*6.283;c([Math.sin(a)*.15,.62,Math.cos(a)*.14],[Math.sin(a)*.32,.3+(i%2)*.05,Math.cos(a)*.3],.08,.02,i%2?G:G2,{k:.03,s:[0,.15]})}
  e2([.11,.07,.05],[.095,.07,.135],B,{k:.02});c2([.1,.3,0],[.11,.1,.02],.07,.065,S,{k:.03});for(let i=0;i<7;i++){const a=i/7*6.283;e([Math.sin(a)*.15,.67,Math.cos(a)*.14],[.075,.04,.065],W,{k:.03})}e([0,.64,.17],[.035,.045,.03],Y,{k:.004,g:1});
  /* 顔 */
  e([0,.95,.03],[.33,.29,.3],S,{k:.04});p2([.2,.865,.28],[.06,.032,.2],'#ff9a8a');for(const[x,X,Y1]of[[.24,.36,.82],[.28,.4,.98]])c2([x,1.02,.06],[X,Y1,.06],.07,.012,'#d8f0c8',{k:.03,s:[0,.2]});for(const[x,y]of[[0,1.1],[.1,1.1],[-.11,1.09]])c([x*.5,1.2,.24],[x*1.5,y,.33],.06,.012,'#d8f0c8',{k:.03});
  /* かさ */
  e([0,1.24,-.01],[.47,.24,.45],G,{k:.02});e([0,1.15,0],[.43,.06,.41],'#fff3cc',{k:.02,g:.35});c([0,1.4,-.02],[.03,1.62,-.08],.17,.03,G,{k:.08});e([.03,1.65,-.09],[.05,.055,.05],Y,{k:.01,g:1,s:.2});
  for(const[a,y,r]of[[.45,1.32,.09],[-.5,1.3,.075],[1.5,1.31,.08],[-1.5,1.33,.085],[2.6,1.32,.09],[-2.6,1.3,.08],[-.02,1.42,.06]])p([Math.sin(a)*.38,y,Math.cos(a)*.36],[r,r*.8,r],C,{g:1});
  /* つえと、ちょうちん */
  c2([.17,.6,.03],[.29,.5,.14],.062,.055,W,{k:.03});e([.32,.5,.19],[.055,.055,.055],S,{k:.02});e([-.32,.5,.19],[.055,.055,.055],S,{k:.02});path([[.35,.05,.2],[.33,.5,.21],[.36,.95,.18],[.46,1.13,.2],[.55,1.06,.24]],.024,.018,B,{k:.003});e([.36,.98,.18],[.04,.03,.04],G,{k:.002});
  c([.55,1.06,.24],[.55,.98,.24],.006,.006,B,{k:.002});for(const y of[.965,.73])v([.55,y,.24],[0,0],[.06,0],.014,B);e([.55,.85,.24],[.095,.115,.095],Y,{k:.004,g:1});for(let i=0;i<6;i++){const a=i/6*6.283;path([[.55+Math.sin(a)*.05,.96,.24+Math.cos(a)*.05],[.55+Math.sin(a)*.1,.85,.24+Math.cos(a)*.1],[.55+Math.sin(a)*.05,.74,.24+Math.cos(a)*.05]],.007,.007,B,{k:.002})}
  return{eye:{x:.145,y:.945,w:.15,h:.19,a:.34,iris:'#1fa07a',lite:'#d8ffb0'},mouth:{k:'cat',y:.83,w:.1}}};
/* 晶洞竜クリスタロス: 体じゅうから水晶が生えた、四つ足の竜 */
MODELS.crys=K=>{const{e,e2,c,c2,p,p2,path,b,b2}=K,B='#2f3f78',D='#1c2652',L='#5f7cc8',Q=['#7fdcff','#4aa8f0','#d8faff'],V=['#c8a0ff','#8a6ae8','#f0e0ff'],G='#c8f4ff';
  e([0,.88,-.34],[.42,.4,.6],B);e([0,1.04,.16],[.44,.46,.4],B,{k:.12});e([0,.74,-.1],[.3,.3,.62],L,{k:.08});for(let i=0;i<6;i++)b([0,1.0-i*.085,.54-i*.06-(i>3?.1:0)],[.2-i*.012,.034,.03],i%2?'#8fb0e8':'#7596d8',{r:[-.35-i*.12,0,0],k:.002});
  /* 首と頭 */
  c([0,1.2,.22],[0,1.76,.5],.3,.23,B,{k:.08});e([0,1.92,.58],[.31,.27,.33],B,{k:.05});c([0,1.86,.74],[0,1.73,1.18],.17,.105,L,{k:.05});c([0,1.72,.68],[0,1.6,1.02],.15,.085,D,{k:.04});b2([.16,2.1,.76],[.07,.022,.15],D,{r:[.3,-.25,-.4],k:.002});p2([.055,1.83,1.25],[.02,.016,.06],D);for(const[z,s]of[[.92,.04],[1.02,.034],[1.1,.028]])c2([.115-(z-.92)*.15,1.7,z],[.105-(z-.92)*.15,1.6,z+.01],s*.6,.003,'#ffffff',{k:.002});
  /* 角と、水晶のかんむり */
  shard(K,[.17,2.08,.48],[.56,2.8,-.06],.1,Q,{m:1,g:.3});shard(K,[.26,1.98,.44],[.76,2.34,.06],.075,Q,{m:1,g:.3});shard(K,[0,2.12,.58],[0,2.72,.34],.085,V,{g:.35});shard(K,[.1,2.1,.54],[.28,2.54,.24],.06,V,{m:1,g:.3});shard(K,[.25,1.78,.46],[.56,1.7,.2],.06,Q,{m:1,g:.2});shard(K,[.16,1.66,.6],[.34,1.42,.5],.045,V,{m:1,g:.2});
  /* 背中の水晶 */
  for(const[x,y,z,X,Y,Z,r,q]of[[0,1.36,.12,0,2.06,-.22,.13,Q],[0,1.26,-.2,.02,2.0,-.56,.15,V],[0,1.2,-.52,-.02,1.76,-.92,.13,Q],[0,1.1,-.8,0,1.46,-1.12,.09,V]])shard(K,[x,y,z],[X,Y,Z],r,q,{g:.3});
  for(const[x,y,z,X,Y,Z,r,q]of[[.2,1.3,.02,.46,1.86,-.26,.1,Q],[.24,1.22,-.3,.56,1.7,-.62,.1,Q],[.22,1.12,-.62,.46,1.44,-.94,.08,V],[.36,1.1,.18,.74,1.4,.04,.08,V]])shard(K,[x,y,z],[X,Y,Z],r,q,{m:1,g:.3});
  /* 水晶のつばさ */
  path([[.28,1.24,-.1],[.8,1.86,-.34],[1.24,2.2,-.52]],.085,.045,D,{k:.03},1);for(const[k,X,Y,Z,r]of[[1,1.78,2.42,-.7,.09],[.86,1.86,2.02,-.74,.1],[.7,1.76,1.62,-.72,.1],[.52,1.5,1.3,-.66,.095],[.34,1.16,1.08,-.56,.08]]){const P=[.28+.96*k,1.24+.98*k-(1-k)*k*.1,-.1-.42*k];shard(K,P,[X,Y,Z],r,k===.7||k===1?V:Q,{m:1,g:.3,n:4,tip:.55,s:.06})}
  /* 足 */
  for(const[z,Z]of[[.26,.36],[-.66,-.58]]){c2([.3,.78,z],[.38,.42,z+(z>0?.08:-.06)],.2,.14,B,{k:.08});c2([.38,.42,z+(z>0?.08:-.06)],[.38,.12,Z],.12,.11,D,{k:.05});e2([.38,.09,Z+.1],[.17,.09,.2],L,{k:.03});shard(K,[.44,.5,z+.02],[.62,.76,z-.14],.055,Q,{m:1,g:.25});for(const d of[-.1,0,.1])shard(K,[.38+d,.08,Z+.24],[.38+d*1.3,.03,Z+.44],.034,Q,{m:1,g:.2,n:5})}
  /* 尾 */
  path([[0,.92,-.86],[.06,.7,-1.22],[.3,.6,-1.44],[.56,.84,-1.44]],.19,.07,B,{k:.05});shard(K,[.54,.82,-1.44],[.76,1.42,-1.3],.12,Q,{g:.35});shard(K,[.5,.8,-1.44],[.38,1.18,-1.52],.07,V,{g:.3});shard(K,[.6,.8,-1.42],[1.0,1.02,-1.36],.07,V,{g:.3});
  /* 胸の核 */
  shard(K,[0,1.02,.5],[0,1.24,.7],.085,V,{g:1,n:6,tip:.5});for(const y of[.86,1.02,1.18])p2([.3,y,.36],[.1,.018,.14],G,{r:[0,0,.5],g:.9});
  return{cell:.034,eye:{x:.195,y:1.95,z:.5,w:.2,h:.18,a:.36,st:'boss',iris:'#a86aff',line:'#0e1434'}}};
/* キララン: 水晶のたまごから生まれた、小さな竜 */
MODELS.kirara=K=>{const{e,e2,c,c2,p,p2,path,b}=K,B='#8fc0f4',D='#4a78d0',W='#f0faff',Q=['#a8f0ff','#6ac8fa','#ffffff'],V=['#d8b8ff','#a888f4','#ffffff'];
  e([0,.42,-.06],[.26,.28,.27],B);e([0,.4,.1],[.19,.22,.17],W,{k:.05});for(let i=0;i<4;i++)p([0,.52-i*.075,.25],[.14-i*.01,.009,.1],'#bcd8f4');
  e([0,.98,.06],[.34,.3,.31],B,{k:.05});e([0,.88,.28],[.2,.13,.15],W,{k:.06});p2([.05,.925,.43],[.014,.011,.05],D);p2([.23,.86,.24],[.055,.028,.2],'#c8a0ff');
  /* 角、耳、ひたいの石 */
  shard(K,[.13,1.2,.06],[.27,1.62,-.1],.06,Q,{m:1,g:.35});shard(K,[.2,1.14,.02],[.42,1.36,-.12],.042,V,{m:1,g:.3});shard(K,[0,1.2,.2],[0,1.44,.18],.05,V,{g:.6});c2([.27,.98,.02],[.5,1.02,-.08],.075,.012,D,{k:.03,s:[0,.3]});
  for(const[y,z,Y,Z,r]of[[1.24,-.12,1.5,-.32,.055],[1.06,-.24,1.24,-.48,.05],[.58,-.3,.84,-.5,.065],[.4,-.34,.58,-.56,.05]])shard(K,[0,y,z],[0,Y,Z],r,Q,{g:.3});
  /* 小さなつばさ */
  path([[.16,.62,-.16],[.36,.86,-.28],[.5,.94,-.34]],.04,.022,D,{k:.02},1);for(const[a,X,Y,Z]of[[1,.74,1.0,-.42],[.7,.74,.8,-.42],[.4,.6,.62,-.38]])shard(K,[.16+.34*a,.62+.32*a,-.16-.18*a],[X,Y,Z],.05,a===.7?V:Q,{m:1,g:.3,n:4,tip:.55,s:.1});
  c2([.2,.52,.1],[.27,.4,.25],.062,.05,B,{k:.03});for(const d of[-.03,0,.03])c2([.28+d*.6,.38,.28],[.285+d,.33,.33],.014,.004,D,{k:.002});c2([.16,.32,-.04],[.18,.12,.02],.13,.11,B,{k:.05});e2([.18,.1,.04],[.12,.1,.15],B,{k:.04});e2([.19,.06,.14],[.09,.06,.11],W,{k:.03});for(const d of[-.045,0,.045])shard(K,[.19+d,.05,.23],[.19+d*1.3,.03,.31],.018,Q,{m:1,g:.2,n:5});
  path([[0,.26,-.28],[.04,.16,-.52],[.2,.2,-.7],[.32,.4,-.7]],.11,.04,B,{k:.04,s:.3});shard(K,[.31,.38,-.7],[.42,.74,-.64],.07,V,{g:.4,s:.3});shard(K,[.33,.38,-.7],[.56,.52,-.68],.045,Q,{g:.3,s:.3});
  return{eye:{x:.165,y:1.0,w:.16,h:.2,a:.4,iris:'#8a5af0',lite:'#c8f8ff'},mouth:{k:'fang',y:.83,w:.12}}};
/* 古代機神ガルドギア: 胸に動力の炉、背中に大きな歯車を負う、地底の番人 */
MODELS.kishin=K=>{const{e,e2,c,c2,p,p2,path,b,b2,v,v2,plate2}=K,A='#b8803c',A2='#8a5a2a',I='#3f4a5a',I2='#5a687c',D='#1e242e',L='#e8c884',T1='#4ff0e0';
  /* 胴 */
  e([0,1.32,0],[.3,.3,.3],D,{k:.02});b([0,1.32,0],[.5,.34,.36],I,{rd:.07});b([0,1.42,.3],[.42,.2,.1],A,{rd:.05,r:[-.16,0,0]});b2([.27,1.44,.38],[.17,.15,.04],A2,{rd:.03,r:[-.16,.16,0]});v([0,1.2,.36],[0,0],[.21,0],.05,L,{r:[1.5708,0,0]});v([0,1.2,.41],[0,0],[.155,0],.03,D,{r:[1.5708,0,0]});e([0,1.2,.44],[.115,.115,.06],T1,{k:.002,g:1});for(let i=0;i<8;i++){const a=i/8*6.283;b([Math.sin(a)*.185,1.2+Math.cos(a)*.185,.425],[.022,.022,.016],A2,{r:[0,0,-a]})}
  for(const y of[1.36,1.44,1.52])b2([.27,y,.43],[.1,.012,.012],T1,{r:[-.16,.16,0],g:1});c([0,1.0,0],[0,.78,0],.2,.24,D,{k:.004});for(let i=0;i<4;i++)v([0,.84+i*.055,0],[.24,0],[.25,0],.018,i%2?A:I2);b([0,.72,0],[.34,.12,.26],I,{rd:.05});b([0,.72,.24],[.13,.12,.05],A,{rd:.03});b([0,.72,.29],[.05,.06,.015],T1,{g:1});
  /* 頭: 兜のような面と、ひとつながりの光る目 */
  c([0,1.64,.02],[0,1.8,.04],.13,.11,D,{k:.004});b([0,1.92,.08],[.2,.17,.2],I2,{rd:.06});b([0,2.03,.06],[.23,.07,.22],A,{rd:.04});b([0,1.8,.24],[.13,.07,.05],A,{rd:.025});for(const x of[-.07,-.023,.023,.07])b([x,1.8,.292],[.009,.045,.006],D);b([0,1.93,.27],[.17,.04,.025],D,{rd:.015});b2([.085,1.93,.288],[.058,.017,.016],T1,{g:1,r:[0,0,.2]});
  plate2([[0,0],[.12,-.03],[.42,.3],[.5,.62],[.32,.4],[.1,.16]],(x,y,h)=>[.17+x*.8,2.0+y*.9,.02+h-x*.25],.03,L,A);b([0,2.16,.12],[.035,.14,.14],L,{rd:.02});e([0,2.12,.27],[.032,.05,.02],T1,{k:.002,g:1});
  /* 肩と、横の歯車 */
  b2([.72,1.56,0],[.26,.2,.3],I,{rd:.08,r:[0,0,-.2]});b2([.74,1.7,0],[.25,.09,.31],A,{rd:.05,r:[0,0,-.2]});cog(K,[.98,1.52,.02],.25,.045,12,L,A2,{ry:1.5708,m:1,hub:[I,T1,1]});for(const z of[-.16,0,.16])shard(K,[.72+Math.abs(z)*.2,1.74,z],[.86+Math.abs(z)*.2,1.98-Math.abs(z)*.5,z*1.4],.045,[L,A,'#fff0c0'],{m:1,n:4,tip:.8});
  /* うで: 油圧の棒と、大きなこぶし */
  c2([.8,1.4,.02],[.92,1.08,.1],.1,.1,D,{k:.004});c2([.72,1.36,.12],[.82,1.06,.22],.028,.028,L,{k:.002});c2([1.0,1.36,.1],[1.04,1.06,.2],.028,.028,L,{k:.002});b2([.95,.84,.2],[.19,.26,.2],I,{rd:.06,r:[-.3,0,.06]});b2([1.04,.86,.24],[.13,.22,.19],A,{rd:.04,r:[-.3,0,.06]});for(const y of[.76,.86,.96])b2([1.175,y,.23+(.86-y)*.3],[.012,.02,.1],T1,{g:1,r:[-.3,0,.06]});v2([.95,.6,.29],[.13,-.03],[.15,.03],.03,L,{r:[-.3,0,.06]});b2([.95,.44,.36],[.15,.13,.14],D,{rd:.04});for(const d of[-.105,-.035,.035,.105]){b2([.95+d,.4,.49],[.03,.06,.06],I2,{rd:.014});b2([.95+d,.31,.46],[.028,.04,.06],A2,{rd:.012})}b2([.79,.42,.42],[.035,.05,.09],I2,{rd:.015,r:[0,.4,0]});
  /* 足 */
  c2([.24,.68,0],[.32,.42,.05],.12,.11,D,{k:.004});b2([.33,.38,.07],[.15,.13,.16],A,{rd:.05});v2([.33,.4,.23],[0,0],[.08,0],.025,L,{r:[1.5708,0,0]});b2([.35,.2,.03],[.17,.15,.18],I,{rd:.05});b2([.36,.07,.12],[.2,.07,.29],I2,{rd:.04});b2([.36,.1,.34],[.17,.06,.1],A,{rd:.03,r:[.25,0,0]});for(const x of[-.09,.0,.09])b2([.36+x,.05,.43],[.032,.045,.04],L,{rd:.012});for(const y of[.16,.24])b2([.35,y,.215],[.1,.012,.012],T1,{g:1});
  /* 背中の大きな歯車と、けむり出し */
  cog(K,[0,1.62,-.5],.86,.06,18,A,A2,{hub:[I,L]});cog(K,[0,1.62,-.42],.5,.04,12,L,A,{});for(let i=0;i<6;i++){const a=i/6*6.283+.26;e([Math.sin(a)*.66,1.62+Math.cos(a)*.66,-.43],[.06,.06,.03],T1,{k:.002,g:1})}c([0,1.5,-.3],[0,1.5,-.6],.16,.16,D,{k:.004});for(const[x,h]of[[.3,.5],[.44,.34]]){c2([x,1.56,-.26],[x*1.3,1.78+h,-.4],.07,.075,I2,{k:.004});v2([x*1.3,1.78+h,-.4],[.05,0],[.09,0],.025,L)}
  return{cell:.034}};
/* ネジマル: 背中のネジで動く、小さな番人 */
MODELS.neji=K=>{const{e,e2,c,c2,p,p2,path,b,b2,v,v2,plate}=K,A='#d89a48',A2='#9a6230',I='#4a5668',I2='#74849c',D='#1e2430',L='#ffe0a0',T1='#5ff4e4',W='#f4ecdc';
  /* まるい体 */
  e([0,.46,0],[.27,.245,.24],W,{k:.02});v([0,.46,0],[.27,-.03],[.27,.03],.016,A,{z:.9});b([0,.46,.225],[.1,.1,.025],I,{rd:.03});e([0,.46,.25],[.058,.058,.03],T1,{k:.002,g:1});for(const x of[-1,1])for(const y of[-1,1])e([x*.075,.46+y*.075,.25],[.012,.012,.01],L,{k:.002});b([0,.25,0],[.18,.05,.16],I,{rd:.03});
  /* 頭: ガラス窓のある、まるい兜 */
  c([0,.66,0],[0,.74,0],.1,.1,D,{k:.004});e([0,.98,0],[.37,.3,.315],W,{k:.02});p([0,.96,.3],[.29,.17,.3],A);p([0,.96,.3],[.268,.15,.3],D);v([0,1.0,0],[.37,-.02],[.37,.02],.014,A,{z:.86,w:2.1,a:3.1416});b([0,1.265,0],[.045,.04,.2],A,{rd:.03});b([0,1.225,.21],[.075,.045,.05],A,{rd:.025});e([0,1.23,.26],[.026,.026,.02],T1,{k:.002,g:1});
  cog(K,[.37,.98,0],.13,.035,8,A,A2,{ry:1.5708,m:1,hub:[I,L]});c([.1,1.26,-.02],[.16,1.46,-.06],.012,.012,I,{k:.002,s:[0,.3]});e([.165,1.5,-.065],[.042,.042,.042],'#ff7a4a',{k:.002,g:1,s:.35});
  /* うでと足 */
  for(let i=0;i<3;i++)v2([.27+i*.035,.52-i*.045,.03+i*.03],[.045,0],[.055,0],.018,i%2?I:I2,{r:[.4,0,-.9]});b2([.39,.36,.15],[.075,.085,.08],A,{rd:.035});for(const d of[-.035,.035])b2([.39+d,.27,.2],[.024,.045,.035],I,{rd:.012});c2([.12,.24,0],[.13,.12,.02],.055,.055,D,{k:.004});b2([.135,.065,.06],[.1,.065,.145],I,{rd:.035});b2([.135,.09,.13],[.085,.05,.085],A,{rd:.03});
  /* 背中のネジ */
  c([0,.5,-.2],[0,.5,-.42],.035,.035,I2,{k:.004});v([0,.5,-.24],[0,0],[.08,0],.02,L,{r:[1.5708,0,0]});plate([[-.05,-.04],[.05,-.04],[.16,-.12],[.27,-.09],[.31,0],[.27,.09],[.16,.12],[.05,.04],[-.05,.04],[-.16,.12],[-.27,.09],[-.31,0],[-.27,-.09],[-.16,-.12]],(x,y,h)=>[x*.94-y*.34,.5+y*.94+x*.34,-.43+h],.03,L,A);
  return{eye:{x:.12,y:.965,w:.145,h:.19,a:.3,iris:'#1fe0d0',lite:'#ffffff',line:'#0a1a24'}}};
/* ===== クリスマスイベント ===== */
/* 凍夜の魔王ノルグレイド: 氷の角とひげ、星の光をつめこんだ袋、鐘のついた大鎌 */
MODELS.norg=K=>{const{e,e2,c,c2,p,p2,path,b,b2,v,v2,plate}=K,R='#741430',R2='#480c24',W='#eaf4ff',W2='#bcd4f0',D='#1a1830',I='#26264a',G='#e8b84a',Q=['#8fe4ff','#4aa8f0','#e4fbff'],C='#7ff4ff',S='#6a76a4';
  /* 長いコート: 前が開いて、中は暗い鎧 */
  c([0,1.38,0],[0,.9,0],.3,.36,R,{k:.05});c([0,.92,-.02],[0,.16,-.05],.36,.6,R,{k:.06});c([0,1.0,.16],[0,.14,.3],.2,.3,I,{k:.03});for(let i=0;i<12;i++){const a=.62+i/11*5.04;c([Math.sin(a)*.4,.8,Math.cos(a)*.38-.03],[Math.sin(a)*(.66+(i%2)*.05),.12,Math.cos(a)*(.62+(i%2)*.05)-.05],.12,.1,i%2?R:R2,{k:.05,s:[0,.12]})}
  for(let i=0;i<17;i++){const a=.55+i/16*5.18;e([Math.sin(a)*.7,.13+(i%2)*.03,Math.cos(a)*.66-.05],[.12,.09,.12],i%2?W:W2,{k:.05,s:.1})}for(let i=0;i<6;i++)e2([.24+i*.035,1.12-i*.18,.26+i*.045],[.085,.11,.08],i%2?W:W2,{k:.05});
  /* 胸当てと帯、鐘 */
  b([0,1.24,.27],[.17,.16,.07],I,{rd:.05,r:[-.1,0,0]});shard(K,[0,1.14,.32],[0,1.4,.36],.07,Q,{g:.9});v([0,.92,0],[.375,-.045],[.385,.045],.03,D,{z:.98});b([0,.92,.39],[.11,.085,.03],G,{rd:.025});e([0,.92,.42],[.045,.045,.025],C,{k:.002,g:1});for(const x of[.2,.33]){c2([x,.88,.36-x*.2],[x+.03,.76,.4-x*.2],.01,.01,G,{k:.002});c2([x+.03,.78,.4-x*.2],[x+.04,.66,.41-x*.2],.03,.07,G,{k:.002});e2([x+.04,.65,.41-x*.2],[.024,.024,.024],D,{k:.002})}
  /* 肩の毛皮と、氷のとげ */
  for(let i=0;i<9;i++){const a=i/9*6.283;e2([.42+Math.cos(a)*.17,1.44+Math.sin(a)*.07,Math.sin(a)*.19],[.13,.11,.12],i%2?W:W2,{k:.06})}for(const[x,z,X,Y,Z,r]of[[.42,0,.62,2.0,-.1,.075],[.5,.12,.82,1.82,.12,.06],[.5,-.14,.8,1.76,-.3,.06]])shard(K,[x,1.46,z],[X,Y,Z],r,Q,{m:1,g:.35});
  /* うで: 大きなこて */
  c2([.5,1.36,.02],[.72,1.02,.14],.15,.14,R,{k:.05});for(let i=0;i<7;i++){const a=i/7*6.283;e2([.73+Math.cos(a)*.1,1.0+Math.sin(a)*.05,.16+Math.sin(a)*.1],[.075,.065,.075],i%2?W:W2,{k:.04})}c2([.75,.96,.18],[.82,.76,.34],.11,.1,I,{k:.03});b2([.83,.72,.39],[.12,.09,.12],I,{rd:.05,r:[.5,0,0]});for(const d of[-.08,0,.08])shard(K,[.84+d,.7,.47],[.85+d*1.1,.58,.62],.034,Q,{m:1,g:.2,n:5});
  /* 顔: 影の中の光る目と、氷のひげ */
  e([0,1.66,.06],[.23,.24,.21],I,{k:.03});e([0,1.62,.2],[.15,.1,.1],S,{k:.04});e([0,1.63,.31],[.045,.05,.05],'#808cb8',{k:.02});for(const[x,X,Y,r]of[[0,0,1.0,.085],[.08,.09,1.08,.075],[.15,.2,1.18,.065],[.2,.3,1.3,.05]])for(const m of x?[1,-1]:[1])shard(K,[x*m,1.56,.2],[X*m,Y,.42],r,[W,'#cfeaff','#a8d0f4'],{g:.1,n:5,tip:.5});c2([.02,1.575,.31],[.2,1.5,.29],.045,.015,W,{k:.02});
  /* ずきんと、うず巻く氷の角 */
  e([0,1.8,-.05],[.29,.25,.28],R,{k:.05});c([0,1.98,-.12],[.06,2.26,-.42],.17,.05,R,{k:.08});c([.06,2.26,-.42],[.16,2.06,-.62],.05,.03,R2,{k:.03,s:[0,.3]});e([.17,2.02,-.63],[.08,.08,.08],W,{k:.004,s:.3});for(let i=0;i<13;i++){const a=(i-6)*.33;e([Math.sin(a)*.275,1.79-Math.abs(i-6)*.028,Math.cos(a)*.24-.02],[.07,.062,.06],i%2?W:W2,{k:.04})}
  for(const[a,z,r]of[[[.24,1.9,-.02],[.46,2.04,-.1],.09],[[.46,2.04,-.1],[.66,1.96,.02],.078],[[.66,1.96,.02],[.7,1.76,.2],.062]])c2(a,z,r,r*.86,'#5fb8f0',{k:.02,g:.12});shard(K,[.7,1.8,.17],[.6,1.62,.5],.06,Q,{m:1,g:.4,tip:.7});for(const[x,y,z,X,Y,Z]of[[.36,2.02,-.07,.4,2.34,-.16],[.56,2.04,-.04,.68,2.32,-.1]])shard(K,[x,y,z],[X,Y,Z],.045,Q,{m:1,g:.4});
  p2([.09,1.715,.27],[.052,.028,.1],C,{g:1,r:[0,0,.42]});p2([.095,1.715,.29],[.02,.014,.08],'#ffffff',{g:1,r:[0,0,.42]});p2([.1,1.768,.27],[.085,.022,.1],'#0c0c20',{r:[0,0,.5]});
  /* 背中の袋: ぬすんだ星の光 */
  e([-.2,1.22,-.52],[.42,.46,.34],R2,{k:.05});e([-.24,1.0,-.52],[.4,.34,.33],'#4a0c22',{k:.1});c([-.12,1.58,-.46],[0,1.82,-.4],.16,.1,R2,{k:.05});v([-.07,1.7,-.44],[.13,-.02],[.13,.02],.025,G,{k:.004});for(const[x,y,z,r,q]of[[-.02,1.9,-.42,.085,'#ffe27a'],[.1,1.86,-.44,.06,C],[-.14,1.88,-.46,.065,'#ff9ad0'],[-.02,2.02,-.46,.05,'#b8ffd0']])e([x,y,z],[r,r,r],q,{k:.004,g:1});for(const[x,y,z]of[[-.44,1.3,-.74],[-.2,1.4,-.84],[-.3,1.04,-.86],[-.55,1.06,-.62]])e([x,y,z],[.04,.04,.03],'#ffe27a',{k:.004,g:.9});
  /* 大鎌: 紅白のしま、氷の刃、鐘 */
  for(let i=0;i<13;i++)c([.86-(i*.004),.1+i*.165,.44],[.86-((i+1)*.004),.1+(i+1)*.165,.44],.04,.04,i%2?W:'#d8304a',{k:.003});plate([[0,-.08],[.02,.12],[-.2,.24],[-.52,.22],[-.86,-.02],[-1.04,-.36],[-.78,-.1],[-.5,.04],[-.2,.04]],(x,y,h)=>[.82+x,2.22+y,.44+h],.035,'#9fe8ff','#ffffff',{g:.35});shard(K,[.84,2.24,.44],[1.16,2.56,.44],.07,Q,{g:.4});shard(K,[.86,2.2,.44],[1.2,2.18,.44],.05,Q,{g:.4});b([.82,2.2,.44],[.08,.1,.075],G,{rd:.03});e([.82,2.2,.52],[.04,.04,.03],C,{k:.002,g:1});
  c([1.02,2.12,.46],[1.02,1.98,.46],.012,.012,G,{k:.002});c([1.02,1.98,.46],[1.02,1.82,.46],.045,.1,G,{k:.002});e([1.02,1.8,.46],[.034,.034,.034],D,{k:.002});
  return{cell:.034}};
/* ノエルン: 大きな鐘を首にさげた、トナカイの子 */
MODELS.noel=K=>{const{e,e2,c,c2,p,p2,path,b,v}=K,B='#b8784a',L='#fff0dc',D='#6a4028',R='#e23a4a',R2='#b01f38',G='#ffcf4a',W='#ffffff',C='#a8f0ff',N='#2f8a5a';
  e([0,.44,-.02],[.23,.25,.21],B);e([0,.42,.1],[.16,.19,.13],L,{k:.05});c2([.11,.28,.02],[.13,.12,.03],.095,.08,B,{k:.04});c2([.13,.12,.03],[.135,.04,.05],.085,.09,D,{k:.008});c2([.2,.52,.06],[.31,.36,.17],.065,.06,B,{k:.03});c2([.31,.37,.17],[.335,.3,.2],.062,.062,D,{k:.008});c([0,.42,-.2],[0,.54,-.36],.08,.04,L,{k:.03,s:[0,.4]});
  /* 顔 */
  e([0,.95,.03],[.335,.29,.29],B,{k:.05});e([0,.85,.22],[.19,.13,.16],L,{k:.06});e([0,.925,.375],[.062,.052,.045],R,{k:.004});e([.018,.945,.41],[.016,.014,.012],W,{k:.002});p2([.22,.845,.24],[.055,.03,.2],'#ff8a80');for(const[x,y]of[[0,1.12],[.09,1.13],[-.09,1.13]])c([x*.4,1.22,.16],[x*1.4,y,.29],.055,.012,L,{k:.03});c2([.27,1.05,-.02],[.52,1.06,-.06],.085,.03,B,{k:.03,s:[0,.3]});c2([.31,1.05,.02],[.47,1.06,-.02],.045,.015,'#ffc0b0',{k:.004,s:[0,.3]});
  /* 角: 先に小さな灯り */
  path([[.14,1.2,.0],[.24,1.4,-.04],[.4,1.54,-.02],[.42,1.72,.02]],.042,.026,D,{k:.01},1);c2([.27,1.43,-.03],[.2,1.62,.0],.028,.02,D,{k:.01});c2([.39,1.54,-.02],[.56,1.6,-.02],.026,.018,D,{k:.01});for(const[x,y,z,q]of[[.42,1.75,.02,G],[.2,1.65,0,C],[.585,1.61,-.02,'#ff8ab0']])e2([x,y,z],[.045,.045,.045],q,{k:.003,g:1});
  /* 赤いマフラーと鐘 */
  for(let i=0;i<12;i++){const a=i/12*6.283;e([Math.sin(a)*.19,.67+(i%2)*.012,Math.cos(a)*.18],[.075,.06,.07],i%3?R:W,{k:.02})}c([-.12,.64,-.16],[-.3,.42,-.36],.07,.085,R,{k:.02,s:[0,.5]});c([-.3,.42,-.36],[-.33,.36,-.39],.088,.09,W,{k:.004,s:[.5,.6]});
  c([0,.62,.22],[0,.5,.27],.045,.115,G,{k:.003});v([0,.485,.275],[.112,-.01],[.118,.01],.016,'#e09a20',{r:[-.2,0,0]});e([0,.46,.28],[.034,.034,.034],D,{k:.002});e([0,.645,.21],[.05,.03,.03],R2,{k:.003});e2([.07,.655,.22],[.055,.04,.03],N,{k:.003});
  return{eye:{x:.15,y:.965,w:.15,h:.195,a:.36,iris:'#c86a1e',lite:'#ffe9a0'},mouth:{k:'cat',y:.815,w:.1}}};
const FORMS10={
/* セイヤノエル: 星の角と、氷の光のマントをまとった、聖夜の使い */
noel:{neck:.72,leg:1.5,head:.88,col:{'#b8784a':'#f0f4fc','#6a4028':'#c8963a','#e23a4a':'#c81f3c'},eye:{st:'cool',iris:'#2f9ae8',lite:'#d8f8ff'},add(K){const{e,e2,c,c2,p,p2,path,b,v}=K,G='#e8b84a',G2='#ffe9a8',C='#a8f0ff',W='#ffffff',R='#a81832',Q=['#bff4ff','#6ac8fa','#ffffff'],Y=['#ffe9a0','#ffc83a','#fffbe0'];
  /* 大きな星の角 */
  path([[.15,1.32,-.02],[.34,1.66,-.12],[.74,1.86,-.14],[.92,2.24,-.06]],.05,.022,G,{k:.006},1);for(const[x,y,z,X,Y1,Z]of[[.32,1.62,-.1,.22,2.08,-.02],[.55,1.78,-.13,.52,2.2,-.04],[.74,1.86,-.14,1.12,1.92,-.12],[.86,2.08,-.1,1.16,2.24,-.1]]){c2([x,y,z],[X,Y1,Z],.032,.014,G,{k:.006});shard(K,[X,Y1-.05,Z],[X+(X-x)*.25,Y1+.13,Z],.034,Q,{m:1,g:.8,n:4,tip:.5})}shard(K,[.92,2.2,-.06],[.95,2.42,-.04],.04,Y,{m:1,g:.9,n:4,tip:.5});
  shard(K,[0,1.2,.26],[0,1.42,.24],.045,Q,{g:.9,n:4,tip:.5});
  /* 氷の光のマント */
  for(const[a,X,Y1,Z,r,q]of[[.16,.98,1.16,-.6,.1,Q],[.13,1.08,.84,-.66,.11,Y],[.1,1.0,.5,-.64,.11,Q],[.08,.78,.22,-.58,.1,Y],[.05,.5,.04,-.52,.09,Q]])shard(K,[a,.84,-.18],[X,Y1,Z],r,q,{m:1,g:.35,n:4,tip:.42,s:.3});
  /* 肩と胸 */
  for(let i=0;i<7;i++){const a=i/7*6.283;e2([.27+Math.cos(a)*.07,.78+Math.sin(a)*.03,Math.sin(a)*.09],[.075,.065,.07],W,{k:.04})}b([0,.5,.2],[.13,.05,.03],G,{rd:.02});for(let i=0;i<9;i++){const a=.7+i/8*4.88;c([Math.sin(a)*.2,.5,Math.cos(a)*.18],[Math.sin(a)*.36,.2,Math.cos(a)*.34],.085,.03,i%2?R:W,{k:.03,s:[0,.2]})}
  e2([.34,.36,.2],[.085,.07,.085],W,{k:.03});for(let i=0;i<10;i++){const a=i/10*6.283;e([Math.sin(a)*.92,.72+Math.sin(a*2+1)*.32,Math.cos(a)*.82],[.03,.03,.03],i%2?G2:C,{k:.002,g:1,s:.6})}}},
/* ホタルギミ: 光の羽が生えた、灯りの森の守り手 */
tomo:{neck:.7,leg:1.5,head:.9,col:{'#2f9a78':'#1f8a86','#1f6e5e':'#12505a'},eye:{iris:'#0fb08a'},add(K){const{e,e2,c,c2,p,p2,path,v}=K,Y='#ffe27a',C='#8ffcd8',G='#e0b050',W='#fff8ea';
  for(const[X,Y1,Z,r,q]of[[.86,1.56,-.42,.13,C],[1.04,1.24,-.46,.13,'#c8fff0'],[.92,.9,-.42,.11,C],[.62,.62,-.36,.09,'#c8fff0']]){c2([.12,.86,-.16],[X,Y1,Z],.035,r,q,{k:.02,g:.55,s:[.1,.8]});c2([.12,.86,-.15],[X*.94,Y1*.98,Z+.05],.012,.012,W,{k:.002,g:1,s:[.1,.8]});e2([X*1.04,Y1*1.02,Z+.02],[.05,.05,.04],Y,{k:.004,g:1,s:.8})}
  for(const[x,X,Y1]of[[.12,.32,1.98],[.2,.56,1.76]]){path([[x,1.46,.14],[x*1.5,Y1-.16,.2],[X,Y1,.16]],.018,.01,G,{k:.003,s:.3},1);e2([X,Y1,.16],[.05,.05,.05],Y,{k:.003,g:1,s:.3})}
  v([0,1.17,0],[.455,-.012],[.455,.012],.016,G,{z:.96});for(let i=0;i<10;i++){const a=i/10*6.283;e([Math.sin(a)*.47,1.15,Math.cos(a)*.45],[.024,.034,.024],i%2?Y:C,{k:.002,g:1})}
  for(let i=0;i<10;i++){const a=i/10*6.283;c([Math.sin(a)*.22,.56,Math.cos(a)*.2-.02],[Math.sin(a)*.46,.12+(i%2)*.06,Math.cos(a)*.44-.05],.09,.02,i%2?'#1f8a86':W,{k:.03,s:[0,.3]})}e([0,.7,.19],[.06,.06,.03],G,{k:.004});e([0,.7,.215],[.035,.035,.02],C,{k:.002,g:1});
  for(let i=0;i<9;i++){const a=i/9*6.283;e([Math.sin(a)*.8,.7+Math.sin(a*2)*.28,Math.cos(a)*.72],[.035,.035,.035],i%2?Y:C,{k:.002,g:1,s:.6})}}},
/* セイショウリュウ: 水晶の翼を広げた、星の竜 */
kirara:{neck:.7,leg:1.28,head:.9,col:{'#8fc0f4':'#4f7ad8','#4a78d0':'#28489c'},eye:{st:'cool',iris:'#a05aff'},add(K){const{e,e2,c,c2,p,p2,path}=K,D='#28489c',Q=['#a8f0ff','#5ab8f8','#ffffff'],V=['#d8b8ff','#9a70f4','#ffffff'],G='#ffe9ad';
  path([[.18,.86,-.18],[.6,1.42,-.36],[.98,1.72,-.5]],.06,.03,D,{k:.02},1);for(const[k,X,Y,Z,r]of[[1,1.44,1.96,-.64,.075],[.82,1.52,1.6,-.68,.085],[.62,1.42,1.24,-.64,.085],[.42,1.14,.98,-.56,.075],[.24,.82,.8,-.46,.06]])shard(K,[.18+.8*k,.86+.88*k,-.18-.32*k],[X,Y,Z],r,k===.82||k===.42?V:Q,{m:1,g:.35,n:4,tip:.55,s:.12});
  shard(K,[.12,1.3,.06],[.4,1.98,-.3],.065,Q,{m:1,g:.4});shard(K,[.22,1.2,.0],[.66,1.56,-.28],.05,V,{m:1,g:.35});shard(K,[.05,1.34,.2],[.12,1.66,.12],.036,V,{m:1,g:.5});
  shard(K,[0,.72,.24],[0,.94,.36],.055,V,{g:1});for(const[x,y,z,X,Y,Z]of[[.24,.72,.04,.46,.96,-.06],[.28,.62,-.02,.54,.72,-.12]])shard(K,[x,y,z],[X,Y,Z],.055,Q,{m:1,g:.3});shard(K,[.24,.3,.1],[.4,.5,.02],.045,Q,{m:1,g:.3});
  shard(K,[0,.9,-.26],[0,1.36,-.62],.085,V,{g:.35});shard(K,[.09,.8,-.28],[.2,1.12,-.58],.06,Q,{m:1,g:.3});for(let i=0;i<8;i++){const a=i/8*6.283,x=Math.sin(a)*.86,z=Math.cos(a)*.78,y=.6+Math.sin(a*2)*.26;shard(K,[x,y-.07,z],[x,y+.09,z],.032,i%2?V:Q,{g:.8,n:4,tip:.5,s:.6})}e([0,.7,.23],[.09,.09,.03],G,{k:.004})}},
/* ネジカイザー: 歯車の光輪を負い、古代の力を取りもどした番人 */
neji:{neck:.7,leg:1.55,head:.86,col:{'#f4ecdc':'#e8edf6','#d89a48':'#e0a83a'},eye:{st:'cool',iris:'#10f0e0'},add(K){const{e,e2,c,c2,b,b2,v,v2,plate2}=K,A='#e0a83a',A2='#9a6230',I='#3a4660',D='#1a2030',L='#ffe9b0',T1='#5ff4e4',W='#e8edf6';
  cog(K,[0,1.02,-.4],.7,.04,16,A,A2,{hub:[I,T1,1]});for(let i=0;i<8;i++){const a=i/8*6.283;e([Math.sin(a)*.54,1.02+Math.cos(a)*.54,-.355],[.045,.045,.02],T1,{k:.002,g:1})}
  b2([.4,.94,.0],[.15,.12,.17],W,{rd:.06,r:[0,0,-.3]});b2([.43,1.02,0],[.15,.05,.18],A,{rd:.035,r:[0,0,-.3]});shard(K,[.46,1.04,0],[.68,1.34,-.04],.05,[L,A,'#fff6d8'],{m:1,n:4,tip:.8});
  b2([.44,.5,.18],[.11,.15,.11],W,{rd:.04,r:[-.3,0,0]});b2([.545,.52,.18],[.014,.09,.05],T1,{g:1,r:[-.3,0,0]});b2([.15,.34,.1],[.1,.1,.08],A,{rd:.035});b2([.15,.34,.185],[.04,.05,.008],T1,{g:1});b([0,.84,.2],[.16,.05,.05],A,{rd:.025});
  plate2([[0,0],[.1,-.02],[.3,.26],[.34,.56],[.22,.34],[.06,.14]],(x,y,h)=>[.14+x*.9,1.26+y*.86,.14+h-x*.5],.022,L,A);b([0,1.38,.12],[.022,.12,.12],A,{rd:.014});
  /* 剣のような右腕 */
  shard(K,[-.46,.34,.3],[-.62,-.0+.98,1.0],.06,['#dffcff','#8ff0ea','#ffffff'],{g:.6,n:4,tip:.4})}}};
/* ===== 聖夜のガシャのキャラクター ===== */
/* 西洋の騎士の体。I=鉄 G=ふちの金 C=上着 C2=上着の裏 F=毛皮 N=中の服 */
const star4=(K,o,R,r,h,col,{n=4,a0=0,g=.3,rim,tilt}={})=>{const pts=Array.from({length:n*2},(_,i)=>{const a=a0+i*Math.PI/n,q=i%2?r:R;return[Math.sin(a)*q,Math.cos(a)*q]});K.plate(pts,(x,y,d)=>{const p=tilt?tilt(x,y,d):[x,y,d];return[o[0]+p[0],o[1]+p[1],o[2]+p[2]]},h,col,rim||col,{g,bv:Math.min(.012,r*.4)})};
/* 雪の結晶のもよう */
const flake=(K,o,R,col,{g=.8,w=.006}={})=>{for(let i=0;i<6;i++){const a=i*1.0472,s=Math.sin(a),k=Math.cos(a),P=(r,d=0)=>[o[0]+s*r+k*d,o[1]+k*r-s*d,o[2]];K.c(P(0),P(R),w,w*.7,col,{k:.001,g});for(const d of[-1,1])K.c(P(R*.55),P(R*.82,d*R*.24),w*.8,w*.5,col,{k:.001,g})}};
/* 中があいた輪 */
const hoop=(K,p,d,r,w,col,o={})=>K.v(p,[r-w,0],[r+w,0],w*.8,col,{r:turnTo(d),n:28,k:.002,...o});
/* 毛皮のふち: やわらかい帯に、とがった毛を足す */
const furLine=(K,pts,r,W,W2,o={})=>{K.path(pts,r*.8,r,W,{k:.03,s:o.s||0,n:pts.length*3});for(let i=0;i<pts.length*3;i++){const f=i/3,a=pts[Math.min(pts.length-1,Math.floor(f))],b=pts[Math.min(pts.length-1,Math.floor(f)+1)],t=f%1,p=a.map((q,j)=>q+(b[j]-q)*t),x=(i%2?1:-1)*r;K.c([p[0],p[1],p[2]],[p[0]+x*1.15,p[1]-r*.95,p[2]+r*.55],r*.62,r*.1,i%3?W:W2,{k:.02,s:o.s||0})}};
/* 毛皮のえり: 小さな束をならべる */
const furRing=(K,pts,r,W,W2)=>pts.forEach((p,i)=>K.e(p,[r*(1+(i%3)*.1),r*.86,r],i%2?W:W2,{k:.03}));
const kishi=(K,{I='#c4ccd8',I2='#98a4b6',G='#dcae48',C='#8e1a26',C2='#5a0e1a',F='#f6f3ee',F2='#dcdfe8',N='#1c1c26',N2='#2a2a36',L='#5a3a28',hr=[-.4,.5,.2],hl=[.4,.5,.2],pal,pal2,coat=1,fur=1,cw=1.15,ch=.52,glove}={})=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,path,sheet}=K;K.hr=hr;K.hl=hl;pal=pal||I;pal2=pal2||I2;glove=glove||N2;
  /* 足: 鉄のくつ、すね当て、ひざ当て */
  e2([.17,.05,.08],[.082,.05,.15],I2,{k:.01});c2([.17,.05,.07],[.17,.04,.2],.066,.035,I,{k:.004});for(const[z,y,w]of[[.075,.103,.058],[.125,.088,.05],[.17,.07,.04]])b2([.17,y,z],[w,.008,.018],I2,{r:[.32,0,0],rd:.006});e2([.17,.035,-.03],[.07,.045,.06],I,{k:.004});c2([.17,.06,.0],[.165,.27,-.01],.07,.088,N,{k:.02});v2([.168,.17,-.005],[.09,-.1],[.112,.09],.014,I,{w:1.9});v2([.168,.17,-.005],[.108,.084],[.114,.1],.017,G,{w:1.9});v2([.168,.17,-.005],[.088,-.106],[.092,-.09],.016,G,{w:1.9});
  c2([.168,.09,.098],[.168,.255,.112],.012,.014,I2,{k:.003});e2([.165,.285,.075],[.062,.06,.05],I,{k:.004});e2([.165,.285,.118],[.022,.03,.016],G,{k:.003});
  c2([.155,.27,-.01],[.13,.46,-.01],.088,.12,N,{k:.03});e([0,.47,-.01],[.225,.13,.17],N,{k:.04});for(const y of[.35,.4])v2([.142,y,-.01],[.112,-.01],[.112,.01],.009,L,{});
  /* 胴: 胸当て */
  c([0,.56,0],[0,.84,-.01],.185,.21,N,{k:.04});v([0,.72,0],[.222,-.12],[.262,-.03],.018,I,{z:.84});v([0,.72,0],[.264,-.03],[.24,.14],.018,I,{z:.84});c([0,.61,.2],[0,.84,.222],.01,.016,I2,{k:.004});v([0,.875,0],[.226,-.006],[.216,.012],.02,G,{z:.86});c([0,.86,0],[0,.97,0],.1,.09,N,{k:.03});
  /* ベルト */
  v([0,.575,0],[.243,-.03],[.24,.03],.018,L,{z:.88});for(const y of[-.03,.03])v([0,.575+y,0],[.25,-.004],[.25,.004],.018,G,{z:.88});v([0,.525,0],[.27,-.02],[.262,.02],.013,N2,{z:.88,r:[0,0,.14]});star4(K,[0,.575,.24],.07,.032,.014,G,{g:.1});e([0,.575,.258],[.02,.02,.012],'#fff2c0',{k:.002,g:.5});
  /* 上着: 前が開いた長いすそ */
  if(coat)gtag(K,BODY,()=>{for(const s of[-1,1])sheet((u,t)=>{const A=s*(.4+u*(Math.PI-.46)),f=Math.sin(u*15+s)*.028*t+Math.sin(u*6)*.02*t,R=.262+t*.27*cw+f;return[Math.sin(A)*R,.6-t*ch-Math.abs(Math.sin(u*9+1))*.025*t,Math.cos(A)*R*.94-t*.05]},30,20,.009,[C,G,C2,mix9(C,'#000000',.2)],(u,t,q)=>q*s<0?2:t>.95||u<.034||u>.966?1:t>.85&&t<.9?1:0,{sw:(u,t)=>t*.35,sh:(u,t)=>1-.32*(.5+.5*Math.sin(u*15+s+3))*t});
    /* すその、金のつる草もよう */for(const s of[-1,1]){const at=(u,t)=>{const A=s*(.4+u*(Math.PI-.46)),f=Math.sin(u*15+s)*.028*t+Math.sin(u*6)*.02*t,R=.262+t*.27*cw+f+.013;return[Math.sin(A)*R,.6-t*ch-Math.abs(Math.sin(u*9+1))*.025*t,Math.cos(A)*R*.94-t*.05]};for(const[u0,t0,k,f]of[[.13,.7,.11,1],[.3,.62,.13,-1],[.47,.7,.11,1],[.64,.62,.12,-1],[.82,.7,.11,1]]){path(Array.from({length:11},(_,i)=>{const q=i/10,a=q*8*f+1.2,r=k*(1-q*.85);return at(u0+Math.cos(a)*r*.5,t0+Math.sin(a)*r)}),.006,.004,G,{k:.001,n:22,s:.25});path([at(u0-.06,t0+.1),at(u0+.01,t0-.06),at(u0-.01*f,t0-.26)],.006,.002,G,{k:.001,n:8,s:.2})}}
    if(fur)for(const s of[-1,1])furLine(K,Array.from({length:7},(_,i)=>{const t=i/6,A=s*(.4-t*.02),R=.272+t*.27*cw;return[Math.sin(A)*R,.61-t*ch,Math.cos(A)*R*.94-t*.05+.012]}),.036,F,F2,{s:.3})});
  /* 上着の胸: 前みごろと毛のふち */
  if(coat){for(const s of[-1,1])v([0,.72,0],[.252,-.13],[.27,.0],.016,C,{z:.88,a:s*1.62,w:1.12});for(const s of[-1,1])v([0,.72,0],[.27,0],[.235,.165],.016,C,{z:.88,a:s*1.62,w:1.12});for(const s of[-1,1]){path([[s*.13,.61,.236],[s*.145,.72,.248],[s*.12,.86,.215]],.012,.012,G,{k:.003});if(fur)furLine(K,[[s*.15,.87,.205],[s*.165,.78,.238],[s*.158,.69,.25],[s*.15,.61,.25]],.028,F,F2)}
    for(const s of[-1,1])for(let i=0;i<4;i++)e([s*.2,.62+i*.055,.215-(i>2?.01:0)],[.012,.012,.01],G,{k:.002})}
  /* 腕、こて、肩当て */
  for(const[s,h]of[[-1,hr],[1,hl]]){const sh=[s*.26,.85,-.01],el=[(sh[0]+h[0])/2+s*.07,(sh[1]+h[1])/2-.01,(sh[2]+h[2])/2-.05];c(sh,el,.085,.07,coat?C:N,{k:.03});c(el,h,.062,.054,N,{k:.02});const d=[0,1,2].map(i=>h[i]-el[i]),l=Math.hypot(...d),t=k=>[0,1,2].map(i=>el[i]+d[i]*k),r=turnTo(d);v(t(.42),[.088,-.26*l],[.07,.36*l],.013,I,{r});for(const k of[-.27,.35])v(t(.42+k),[.09-k*.028,-.008],[.09-k*.028,.008],.011,G,{r});e(el,[.07,.066,.07],I2,{k:.005});e(h,[.056,.055,.056],glove,{k:.02});for(let i=0;i<3;i++)c(h.map((q,j)=>q+[s*-.026,-.016+i*.022,.036][j]),h.map((q,j)=>q+[s*.026,-.02+i*.022,.048][j]),.018,.017,glove,{k:.004});
    for(let i=0;i<3;i++){const C0=[s*(.215+i*.03),.945-i*.06,0],o={a:s*1.5708,w:1.45,z:1.12,r:[0,0,s*(.42+i*.1)]},r0=.135+i*.014;v(C0,[i?r0:.02,i?.02:.075],[r0+.035,-.05],.014,i%2?pal2:pal,o);v(C0,[r0+.032,-.044],[r0+.037,-.058],.017,G,o)}star4(K,[s*.36,.9,.125],.04,.018,.01,G,{g:.1})}
  /* 毛皮のえり */
  if(fur)furRing(K,Array.from({length:15},(_,i)=>{const a=.72+i/14*4.84;return[Math.sin(a)*(.215+(i%2)*.012),.885+(1-Math.cos(a))*.022+(i%2)*.008,Math.cos(a)*.185-.025]}),.056,F,F2)};
/* 髪: 前がみはとがった束。long=後ろへ流れる長さ */
const kami=(K,{H='#d8dde8',S='#f2d2b6',y=1.13,long=0,wave=0,old=0}={})=>{face9(K,{S,y,C:mix9(H,'#404a60',.45),old});gtag(K,HEAD,()=>{const{e,c,path}=K,H2=mix9(H,'#ffffff',.5),H3=mix9(H,'#6a78a0',.35);e([0,y+.085,-.045],[.262,.2,.25],H,{k:.012});e([0,y+.15,-.03],[.215,.185,.215],H,{k:.03});
  for(const[a,l,t]of[[-1.02,.2,.08],[-.76,.12,.05],[-.5,.08,-.05],[-.24,.13,.09],[.0,.08,-.05],[.22,.12,.1],[.48,.075,-.03],[.76,.14,-.06],[1.04,.21,-.1]])c([Math.sin(a)*.2,y+.21,Math.cos(a)*.19],[Math.sin(a+t)*.266,y+.13-l,Math.cos(a+t)*.264],.054,.004,Math.abs(a)>.6?H3:t>0?H2:H,{k:.012});
  if(!long)for(const[a,l,u]of[[1.5,.2,-.24],[2.1,.24,-.2],[2.7,.26,-.14],[3.4,.26,-.16],[4.0,.24,-.2],[4.7,.2,-.24],[2.6,.16,.12],[3.7,.16,.12],[1.9,.14,.1],[4.4,.14,.1],[.5,.02,.2],[5.6,.0,.2],[1.4,.04,.17],[4.9,.04,.17],[3.1,.08,.19]])c([Math.sin(a)*.19,y+.06+u*.3,Math.cos(a)*.18-.04],[Math.sin(a)*(.2+l*.5),y+.05+u,Math.cos(a)*(.2+l*.5)-.04],.075,.005,a>3?H3:H,{k:.02});
  else{for(const s of[-1,1])path([[s*.2,y+.1,.1],[s*.265,y-.08,.1],[s*(.27+wave*.05),y-.3,.13],[s*(.23+wave*.02),y-.3-long*.45,.17]],.05,.006,H,{k:.012});for(let i=0;i<9;i++){const a=1.35+i/8*3.58,s=Math.sin(a),k=Math.cos(a),q=(i%3-1)*.05;path([[s*.2,y+.12,k*.18-.05],[s*.28,y-.1,k*.27-.05],[s*(.3+wave*.1)+q,y-.1-long*.5,k*.34-.08],[s*(.36+wave*.22)+q*2,y-.1-long*(1+(i%2)*.12),k*.4-.14]],.075,.008,i%3?H:H2,{k:.02,s:.5})}}})};
/* 輪のついた光の玉。r=玉 */
const orbR=(K,o,r,{col='#dff4ff',in1='#ffe9a0',a='#ffd66a',b='#8fe0ff',s=.4,R=1.75}={})=>{K.e(o,[r,r,r],col,{k:.002,g:.45,s});star4(K,[o[0],o[1],o[2]+r*.98],r*.72,r*.16,.006,'#fffbe0',{g:1,rim:in1});for(let i=0;i<6;i++){const t=i*1.047+.4;K.c([o[0]+Math.sin(t)*r*.7,o[1]+Math.cos(t)*r*.7,o[2]+r*.7],[o[0]+Math.sin(t+1.047)*r*.7,o[1]+Math.cos(t+1.047)*r*.7,o[2]+r*.7],r*.045,r*.045,'#ffffff',{k:.001,g:.7,s})}hoop(K,o,[.32,1,.45],r*R,r*.06,a,{g:.9,s,n:36});if(b)hoop(K,o,[-.55,1,.5],r*R*1.16,r*.05,b,{g:.9,s,n:36})};
/* 氷の羽のつばさ。dir=根もとから先への角度の列[角度, 長さ, はば] */
const wing=(K,root,list,{cols=['#cfeaff','#ffffff'],fr='#dcae48',g=.16,z=-.1,two=1,frame=1,n0=0}={})=>gtag(K,BACK,()=>{for(const s of two?[1,-1]:[1]){const tip=([a,l],k=1)=>[s*(root[0]+Math.cos(a)*l*k),root[1]+Math.sin(a)*l*k,root[2]+z*l*k*.8];
  list.forEach(([a,l,w],i)=>{const A=tip([a,l],.12+.05*(i%2)),B=tip([a,l]),d=B.map((q,j)=>q-A[j]),E=[-Math.sin(a)*s,Math.cos(a),0],P=t=>A.map((q,j)=>q+d[j]*t+[0,0,(i%2?.014:-.014)][j]);K.blade([0,.25,.55,.82,1].map(P),t=>w*[.5,.86,1,.62,.02][Math.round(t*4)],E.map(q=>q),.011,cols[i%2?1:0]===undefined?cols[0]:cols[(i+n0)%(cols.length-(cols.length>3?1:0))],cols[cols.length-1],{two:1,g,s:.25});const p=P(.12),q=P(.72);K.c([p[0],p[1],p[2]+.012],[q[0],q[1],q[2]+.012],.006,.002,'#ffffff',{k:.001,g:.9,s:.25});
    if(frame>1){const h=P(.5);K.c(P(0),h,.009,.004,fr,{k:.001,s:.2})}});
  if(frame){const L=list.map(q=>tip(q,.34)),F0=[s*root[0],root[1],root[2]];K.path([F0,...L.slice(0,Math.ceil(L.length*.6)).reverse()],.04,.02,fr,{k:.004,n:26});K.path([F0,...L.slice(0,2).reverse(),tip([list[0][0]+.12,list[0][1]],.56)],.045,.006,fr,{k:.004,n:20});K.e(F0,[.055,.055,.04],fr,{k:.004})}}});
/* 頭のうしろの光輪 */
const halo=(K,o,R,{G='#e8c05a',g=.35,n=12,in1=.66,spike=.2,glass}={})=>gtag(K,BACK,()=>{const at=(a,r,z=0)=>[o[0]+Math.sin(a)*r,o[1]+Math.cos(a)*r,o[2]+z],circ=(r,w)=>K.v(o,[r-w,0],[r+w,0],w*.7,G,{r:[1.5708,0,0],g,n:44});circ(R,.018);circ(R*in1,.013);circ(R*.87,.007);
  for(let i=0;i<n;i++){const a=i/n*6.2832,big=i%3===0;K.c(at(a,R*in1),at(a,R),.009,.009,G,{k:.001,g});K.c(at(a,R*1.0),at(a,R*(1+spike*(big?1.5:.6))),big?.04:.026,.002,G,{k:.002,g});if(glass){const m=a+Math.PI/n;K.e(at(m,R*(in1+1)/2,-.004),[R*.12,R*.12,.006],glass[i%glass.length],{k:.001,g:.45});flake(K,at(m,R*(in1+1)/2,.012),R*.085,'#ffffff',{w:.0045})}else if(i%2===0)star4(K,at(a+Math.PI/n,R*(in1+1)/2),R*.08,R*.035,.006,'#fff2c0',{g:.9})}});
/* 足もとの魔法陣 */
const circleF=(K,R,col,{n=8}={})=>gtag(K,FLOOR,()=>{const y=.012,at=(a,r)=>[Math.sin(a)*r,y,Math.cos(a)*r],o={g:1,n:44,k:.001};for(const[r,w]of[[R,.014],[R*.9,.006],[R*.62,.01],[R*.3,.007]])K.v([0,y,0],[r-w,0],[r+w,0],.003,col,o);for(let i=0;i<n;i++){const a=i/n*6.2832,q=(i+3)/n*6.2832;K.c(at(a,R*.9),at(q,R*.9),.006,.006,col,{k:.001,g:1,sd:4});K.c(at(a,R),at(a,R*1.1),.018,.002,col,{k:.001,g:1,sd:4})}});
const RED='#8e1a26',GD='#dcae48',ICE=['#bfe4ff','#e8f6ff','#ffffff'],IRI=['#bfe8ff','#e2d2ff','#c8ffe8','#ffffff'];
/* レグナス(極): 水晶のオーブをあやつる、赤いコートの騎士 */
MODELS.rein=K=>{const{e,e2,c,c2,p,b,v,path}=K,hr=[-.5,1.0,.3],hl=[.42,.46,.12];
  kishi(K,{hr,hl});kami(K,{});
  cape(K,RED,GD,'#5a0e1a',{r:.6,h:.7,w:.95,j:.1});
  /* すね当てとこての、雪の結晶 */
  for(const s of[-1,1])flake(K,[s*.168,.185,.125],.05,'#dff6ff');
  /* 金のくさり */
  for(const[y,d]of[[.86,.07],[.83,.1]]){const P=Array.from({length:11},(_,i)=>{const t=i/10*2-1;return[t*.17,y-(1-t*t)*d,.245+(1-t*t)*.012]});for(let i=0;i<11;i++)e(P[i],i%2?[.014,.009,.008]:[.009,.013,.008],GD,{k:.002})}
  star4(K,[.17,.86,.25],.045,.016,.01,'#eef6ff',{n:6,g:.4});
  /* 右手の上のオーブと、めぐる光 */
  held(K,hr,()=>{const o=[-.53,1.3,.34];orbR(K,o,.155,{R:1.55});path([[o[0]-.05,o[1]-.24,o[2]],[o[0]-.3,o[1]-.1,o[2]+.1],[o[0]-.26,o[1]+.24,o[2]],[o[0]+.12,o[1]+.36,o[2]-.1],[o[0]+.36,o[1]+.22,o[2]]],.016,.003,'#ffd66a',{k:.002,g:1,s:.6,n:30});path([[o[0]+.1,o[1]-.22,o[2]],[o[0]+.36,o[1]-.06,o[2]+.1],[o[0]+.3,o[1]+.3,o[2]],[o[0]-.04,o[1]+.4,o[2]-.1]],.013,.003,'#8fe0ff',{k:.002,g:1,s:.6,n:26})});
  for(const[x,y,z,r]of[[.6,1.2,.1,.05],[.72,.8,.2,.038],[-.78,.8,.2,.04]])flake(K,[x,y,z],r,'#dff6ff');
  return{cell:.026,eye:{x:.078,y:1.128,w:.13,h:.11,a:.24,st:'sam',iris:'#f0b02a',lite:'#ffe99a',line:'#26222c'},mouth:{k:'flat',y:1.01,w:.085}}};
/* マント。inner=裏の色 */
const cape=(K,C,C2,inner,o)=>{manto(K,C,C2,o);const h=K.H?.[K.H.length-1];if(h)h.cols[2]=inner};
/* 王冠 */
const crown=(K,y,{G=GD,J='#8fe0ff',r=.255,n=9,h=.13}={})=>gtag(K,HEAD,()=>{K.v([0,y,-.03],[r,-.022],[r+.004,.022],.014,G,{n:28});for(let i=0;i<n;i++){const a=i/n*6.2832,s=Math.sin(a),k=Math.cos(a),q=i%2?.6:1,H=i===0?1.35:q;K.c([s*r,y+.015,k*r-.03],[s*(r+.02),y+h*H,k*(r+.02)-.03],.032,.004,G,{k:.004});K.e([s*(r+.016),y+.004,k*(r+.016)-.03],[.014,.016,.012],i%2?J:'#c8203a',{k:.002,g:.5})}});
/* 稲妻: 点をつないだ、折れた線 */
const zig=(K,pts,r,col)=>{for(let i=1;i<pts.length;i++)K.c(pts[i-1],pts[i],r,r*.7,col,{k:.001,g:1,sd:4,s:.2})};
/* 大きな槍斧。a=下 q=上 */
const halberd=(K,a,q,{G='#f0c04a',P='#a87828',E='#fff6d0'}={})=>{const d=pole(K,a,q,P,G),o=q.map((w,i)=>w+d[i]*.1),u=[-d[1],d[0],0],at=(x,y,h)=>[o[0]+u[0]*x+d[0]*y,o[1]+u[1]*x+d[1]*y,o[2]+d[2]*y+h];
  K.plate([[0,-.12],[.06,-.03],[.24,-.17],[.2,-.02],[.4,.0],[.21,.07],[.23,.2],[.09,.12],[.05,.36],[0,.68],[-.05,.36],[-.09,.12],[-.23,.2],[-.21,.07],[-.4,.0],[-.2,-.02],[-.24,-.17],[-.06,-.03]].map(([x,y])=>[x*.86,y*.86]),at,.022,G,E,{bv:.018,g:.18});star4(K,at(0,.04,.03),.13,.04,.012,'#fffbe0',{g:1});K.c([a[0],a[1],a[2]],a.map((w,i)=>w-d[i]*.14),.032,.003,G,{k:.003});return{d,at}};
/* オルフェ(極): 氷の翼と光輪をもつ、天の王 */
MODELS.orfe=K=>{const{e,e2,c,c2,p,b,v,path}=K,hr=[-.47,.66,.26],hl=[.5,.62,.26];
  kishi(K,{hr,hl,I:'#2c2a34',I2:'#1c1a24',pal:'#34323e',pal2:'#24222c',G:'#e8bc50',C:'#7e1422',C2:'#1a1c4a'});kami(K,{H:'#e6e9f2',long:.5,wave:.8});crown(K,1.315);
  cape(K,'#8a1826','#e8bc50','#1a1c4a',{r:.78,h:.86,w:1.4,j:.24});gtag(K,BACK,()=>{for(let i=0;i<14;i++)e([Math.sin(i*2.4)*.5,.3+(i*.13)%.5,-.42-(i%3)*.04],[.012,.012,.012],i%3?'#cfe4ff':'#ffe9a0',{k:.001,g:1})});
  b([0,.79,.225],[.07,.055,.012],'#cfd8e6',{rd:.01});flake(K,[0,.79,.245],.045,'#dff6ff');flake(K,[-.2,.42,.33],.05,'#ffe9a0');flake(K,[.2,.42,.33],.05,'#ffe9a0');
  halo(K,[0,1.5,-.4],.56,{G:'#f2cc62',g:.5});
  wing(K,[.16,1.02,-.34],[[1.02,1.6,.1],[.87,1.66,.105],[.71,1.6,.105],[.54,1.5,.1],[.37,1.34,.1],[.19,1.16,.095],[0,.96,.09],[-.2,.76,.08]],{cols:ICE,g:.2});
  /* ひいらぎ */gtag(K,BACK,()=>{for(const s of[-1,1]){for(const[x,y,a]of[[.4,1.2,.4],[.5,1.12,-.5],[.36,1.08,1.6]])e([s*x,y,-.3],[.075,.03,.02],'#2f7a4a',{r:[0,0,s*a],k:.003});for(const[x,y]of[[.42,1.13],[.46,1.17],[.45,1.09]])e([s*x,y,-.275],[.022,.022,.022],'#e02a3a',{k:.002,g:.2})}});
  held(K,hr,()=>{const a=[-.36,.06,.34],q=[-.62,1.5,.24],{at}=halberd(K,a,q);zig(K,[at(.1,.5,.05),at(.17,.3,.06),at(.06,.2,.05),at(.16,-.1,.06),at(.03,-.3,.05),at(.12,-.55,.05),at(.02,-.8,.05)],.009,'#fff0a0');zig(K,[at(-.12,.3,.05),at(-.2,.1,.06),at(-.08,-.1,.05),at(-.15,-.36,.05)],.007,'#fff0a0')});
  held(K,hl,()=>orbR(K,[.66,.6,.5],.085,{b:0,R:2}));gtag(K,BACK,()=>{orbR(K,[.86,1.0,-.1],.05,{b:0,R:2});orbR(K,[-.9,.62,-.06],.06,{b:0,R:2})});
  circleF(K,.82,'#ffd66a');
  return{cell:.026,eye:{x:.078,y:1.128,w:.13,h:.105,a:.2,st:'sam',iris:'#f6c02a',lite:'#fff0a8',line:'#26222c'},mouth:{k:'flat',y:1.01,w:.08}}};
/* セラフィ: 天使の一族。bad=取り憑かれた姿 */
const angel=(K,bad)=>{const{e,e2,c,c2,p,b,b2,v,v2,path,sheet}=K,G=bad?'#a8782c':'#ecc45a',GR=bad?'#163026':'#1d5a3e',GR2=bad?'#0c1a16':'#133c2c',W=bad?'#c8c0c4':'#fbf9f4',W2=bad?'#8e8088':'#dfe4ee',hr=[-.45,.62,.26],hl=[.48,.66,.3],E1=bad?'#ff2a3a':'#fff2b0',WG=bad?['#3a0814','#5e0c1e','#22060e','#e03848']:IRI;
  kishi(K,{hr,hl,I:GR,I2:GR2,G,C:GR,C2:bad?'#1a0810':'#1a2a5a',F:W,F2:W2,N:'#15161c',N2:'#22242c',pal:GR,pal2:GR2,L:'#3a2a20',cw:1.02,ch:.56,glove:'#1c1a20'});
  kami(K,{H:bad?'#cfd0dc':'#eceaf6',S:bad?'#d8c4c4':'#f6dcc6',long:.72,wave:1});
  /* 胸の鎧の、金の葉 */
  for(const s of[-1,1]){path([[0,.63,.262],[s*.1,.7,.262],[s*.15,.8,.235],[s*.2,.88,.18]],.012,.008,G,{k:.003});path([[0,.7,.268],[s*.07,.78,.252],[s*.1,.86,.225]],.009,.006,G,{k:.003})}e([0,.86,.225],[.026,.034,.016],E1,{k:.002,g:.7});
  /* 額かざりと、シカの角、ひいらぎ */
  gtag(K,HEAD,()=>{for(const s of[-1,1])path([[0,1.21,.25],[s*.12,1.26,.225],[s*.23,1.26,.1]],.011,.008,G,{k:.003});e([0,1.22,.262],[.018,.03,.012],bad?'#ff2a3a':'#9fe8ff',{k:.002,g:.9});if(!bad)star4(K,[0,1.36,.14],.13,.045,.014,'#f4fbff',{n:4,g:.8,rim:'#bfe8ff'});
    const A=bad?'#5a3a24':'#a87a3e',A2=bad?'#7a4a2a':'#dcae5a';for(const s of[-1,1]){path([[s*.13,1.32,-.02],[s*.23,1.46,-.05],[s*.3,1.6,-.02],[s*.26,1.76,.03]],.026,.007,A,{k:.004,n:18});path([[s*.22,1.45,-.05],[s*.36,1.52,-.02],[s*.44,1.64,.0]],.02,.006,A,{k:.004});path([[s*.3,1.59,-.02],[s*.4,1.7,-.03]],.016,.005,A2,{k:.004});path([[s*.18,1.4,-.03],[s*.13,1.54,.02]],.015,.005,A2,{k:.004});
      for(const[x,y,a]of[[.2,1.33,.5],[.26,1.28,-.4]])e([s*x,y,.1],[.07,.028,.02],bad?'#1c3a2a':'#2f8a50',{r:[0,s*.4,s*a],k:.003});for(const[x,y]of[[.2,1.29],[.225,1.315]])e([s*x,y,.13],[.02,.02,.02],'#e0263a',{k:.002,g:.25})}});
  /* 腰のポインセチア */
  for(const s of[-1,1]){const o=[s*.21,.5,.27];for(let i=0;i<7;i++){const a=i*.8976;e([o[0]+Math.sin(a)*.045,o[1]+Math.cos(a)*.045,o[2]+.01],[.021,.042,.012],i%2?'#c81e34':'#e83a48',{r:[0,0,-a],k:.002})}for(const[x,y]of[[-.01,0],[.012,.008],[0,-.012]])e([o[0]+x,o[1]+y,o[2]+.024],[.011,.011,.01],'#ffd84a',{k:.002,g:.3})}
  cape(K,GR,G,bad?'#1a0810':'#1a2a5a',{r:.8,h:.86,w:1.45,j:bad?.34:.2});
  /* 両わきへ流れる、白い毛皮 */
  gtag(K,BACK,()=>{for(const s of[-1,1])path([[s*.24,.92,-.2],[s*.5,.7,-.3],[s*.62,.4,-.3],[s*.6,.12,-.16]],.075,.03,(t)=>W,{k:.02,s:.5,n:12})});
  /* ステンドグラスの光輪と、4まいの翼 */
  halo(K,[0,1.5,-.42],.74,{G:bad?'#b07a2c':'#f4cf66',g:bad?.15:.5,n:12,in1:.6,glass:bad?['#8a1428','#c02a40']:['#bfe8ff','#ffe2f2','#d8ffec']});
  wing(K,[.16,1.02,-.36],[[.98,1.72,.105],[.83,1.78,.11],[.68,1.72,.11],[.52,1.6,.105],[.36,1.44,.1],[.19,1.24,.095]],{cols:WG,fr:G,g:bad?.12:.3,frame:2});wing(K,[.16,.86,-.4],[[-.02,1.16,.1],[-.22,1.14,.1],[-.42,1.02,.095],[-.62,.86,.085]],{cols:WG,fr:G,g:bad?.12:.3,frame:2,n0:1});
  /* 大剣 */
  held(K,hr,()=>{const a=[-.42,.82,.2],d=[-.16,-.93,.33].map(q=>q/1.0),P=t=>a.map((q,i)=>q+d[i]*t);c(P(-.02),P(.26),.024,.024,'#3a2418',{k:.002});e(P(-.05),[.035,.035,.035],G,{k:.002});star4(K,P(.29),.14,.05,.03,G,{g:.2});e(P(.29).map((q,i)=>q+[0,0,.035][i]),[.034,.034,.02],E1,{k:.002,g:1});for(const s of[-1,1])c(P(.29),P(.25).map((q,i)=>q+[s*.26,0,0][i]),.03,.006,G,{k:.003});
    K.blade([.32,.42,.7,1.0,1.12].map(P),t=>[.075,.066,.07,.05,.002][Math.round(t*4)],[1,0,0],.022,bad?'#a01626':'#ffe9a8',bad?'#ff6a70':'#ffffff',{two:1,g:bad?.4:.6});c(P(.36).map((q,i)=>q+(i===2?.02:0)),P(1.0).map((q,i)=>q+(i===2?.02:0)),.012,.003,bad?'#ffb0a0':'#fffbe0',{k:.001,g:1});zig(K,[.4,.52,.62,.76,.9,1.04].map((t,i)=>P(t).map((q,j)=>q+[(i%2?.1:-.09),0,.03][j])),.007,bad?'#ff3a4a':'#fff0a0')});
  /* めぐるオーブ */
  const O=bad?{col:'#8a1020',in1:'#ff6a5a',a:'#ff4a4a',b:0,R:1.9}:{b:0,R:1.9};held(K,hl,()=>orbR(K,[.68,.52,.42],.085,O));gtag(K,BACK,()=>{orbR(K,[.92,.98,-.06],.055,O);orbR(K,[-.94,.96,-.08],.06,O)});
  circleF(K,.86,bad?'#ff2a34':'#ffd66a',{n:6});
  if(bad){/* 顔のひび、切れた鎖、うしろの黒い影 */
    gtag(K,HEAD,()=>{zig(K,[[.06,1.225,.234],[.1,1.17,.226],[.088,1.12,.226],[.13,1.06,.196],[.11,1.0,.178]],.005,'#ff3a44');zig(K,[[.1,1.17,.226],[.16,1.16,.19]],.004,'#ff3a44');zig(K,[[-.13,1.05,.198],[-.1,1.0,.19],[-.11,.96,.16]],.004,'#ff3a44')});
    for(const h of[hr,hl])held(K,h,()=>{const s=Math.sign(h[0]);hoop(K,[h[0]-s*.03,h[1]+.07,h[2]-.03],[s*.5,1,0],.085,.018,'#3a3a44');for(let i=0;i<6;i++)hoop(K,[h[0]+s*.05*Math.sin(i),h[1]+.02-i*.052,h[2]-.06-i*.012],i%2?[1,0,0]:[0,0,1],.026,.008,i===5?'#ff3a2a':'#4a4a56')});
    gtag(K,BACK,()=>{const D='#120410';e([0,1.9,-.6],[.2,.23,.12],D,{k:.05,s:.5});c([0,1.8,-.62],[0,1.68,-.6],.12,.17,D,{k:.05});c2([0,1.62,-.6],[.42,1.5,-.58],.14,.1,D,{k:.06});for(let i=0;i<5;i++)c2([.06+i*.09,1.6,-.6],[.1+i*.13,1.16+(i%2)*.1,-.58],.1,.01,D,{k:.04});for(const s of[-1,1]){path([[s*.13,2.04,-.6],[s*.28,2.16,-.58],[s*.31,2.36,-.56],[s*.22,2.5,-.52]],.06,.008,D,{k:.03,s:.6});e([s*.085,1.92,-.48],[.055,.02,.02],'#ff2030',{r:[0,0,s*.45],k:.002,g:1});path([[s*.3,1.5,-.62],[s*.62,1.66,-.56],[s*.74,1.4,-.46],[s*.6,1.2,-.34]],.1,.03,D,{k:.05,s:.6});for(let i=0;i<3;i++)c([s*.6,1.2,-.34],[s*(.52+i*.08),1.04+i*.02,-.22],.022,.003,D,{k:.01})}path([[-.08,1.8,-.487],[0,1.775,-.48],[.08,1.8,-.487]],.012,.012,'#ff2030',{k:.002,g:1})})}
  return{cell:.026,eye:{x:.078,y:1.128,w:.13,h:.11,a:.24,st:'sam',iris:bad?'#ff1a2a':'#f0b428',lite:bad?'#ff8a8a':'#fff0a8',line:'#241c28'},mouth:{k:'flat',y:1.012,w:.07}}};
MODELS.sera=K=>angel(K,0);MODELS.serad=K=>angel(K,1);

/* ---------- 聖夜のなかま(★3〜幻) ---------- */
const XE={G:'#dcae48',W:'#f6f8ff',W2:'#cfdcf2',R:'#c02236',V:'#2f7a4a',K:'#1c1a26',B:'#8fe0ff'};
const holly=(K,o,r=1,two)=>{const e=two?K.e2:K.e;for(const[x,y,a]of[[-.055,.01,.5],[.055,.01,-.5],[0,.05,1.57]])e([o[0]+x*r,o[1]+y*r,o[2]],[.06*r,.026*r,.02*r],XE.V,{r:[0,0,a],k:.002});for(const[x,y]of[[-.014,-.01],[.016,-.006],[0,.016]])e([o[0]+x*r,o[1]+y*r,o[2]+.02*r],[.018*r,.018*r,.018*r],'#e02a3a',{k:.002,g:.2})};
/* 鐘。o=つり下げる点 */
const bell=(K,o,r,col=XE.G,o2={})=>{K.v(o,[r*.12,0],[r*.62,-r*.35],r*.07,col,o2);K.v(o,[r*.62,-r*.35],[r*.74,-r*1.1],r*.07,col,o2);K.v(o,[r*.74,-r*1.1],[r*1.0,-r*1.42],r*.08,col,o2);K.v(o,[r*.76,-r*1.02],[r*.8,-r*1.1],r*.08,'#fff0b8',o2);K.e([o[0],o[1]-r*1.42,o[2]],[r*.24,r*.24,r*.24],'#4a3420',{k:.002});hoop(K,[o[0],o[1]+r*.06,o[2]],[1,0,0],r*.14,r*.05,col)};
/* ユキモリ: 雪のよろいを着た、小さな雪の番人 */
MODELS.yumo=K=>{const{e,e2,c,c2,p,p2,b,v,path}=K,{W,W2,G,R,B}=XE;
  e([0,.36,0],[.4,.36,.37],W,{k:.04});e([0,.2,.0],[.43,.2,.4],W2,{k:.05});e([0,.98,.02],[.32,.3,.3],W,{k:.03});
  /* 氷の胸当てと、赤い肩かけ */
  shard(K,[0,.24,.34],[0,.58,.37],.09,ICE,{g:.4});for(const s of[-1,1]){shard(K,[s*.1,.3,.34],[s*.19,.54,.31],.055,ICE,{g:.3});}
  v([0,.7,0],[.24,.04],[.34,-.06],.03,R,{z:.95});v([0,.7,0],[.33,-.055],[.35,-.075],.034,G,{z:.95});path([[.16,.68,.24],[.24,.5,.36],[.22,.32,.42]],.06,.075,R,{k:.01,s:.5});b([.22,.29,.42],[.075,.02,.03],G,{rd:.01,s:.5});star4(K,[0,.68,.33],.08,.034,.02,G,{g:.3});
  /* 腕と、氷のやり */
  for(const s of[-1,1]){c([s*.34,.56,.04],[s*.5,.44,.2],.1,.09,W,{k:.03});e([s*.52,.42,.23],[.1,.095,.1],W2,{k:.02})}c([.52,-.0,.3],[.52,1.0,.24],.022,.022,'#6a4a34',{k:.002});shard(K,[.52,.95,.24],[.52,1.5,.2],.09,ICE,{g:.5});for(const s of[-1,1])shard(K,[.52,.98,.24],[.52+s*.2,1.14,.22],.045,ICE,{g:.4});hoop(K,[.52,.95,.24],[0,1,0],.05,.016,G);
  /* 氷のかんむりとにんじんの鼻 */
  for(let i=0;i<7;i++){const a=-1.35+i*.45;shard(K,[Math.sin(a)*.24,1.18,Math.cos(a)*.12],[Math.sin(a)*.34,1.42+(i===3?.16:i%2?.07:0),Math.cos(a)*.1],.05,ICE,{g:.35})}v([0,1.16,.02],[.29,-.02],[.285,.02],.02,G);
  c([0,.93,.3],[.02,.91,.52],.042,.006,'#f0823a',{k:.003});for(const s of[-1,1])e([s*.2,.86,.235],[.05,.028,.02],'#ffc0c8',{k:.02});
  return{cell:.03,eye:{x:.115,y:1.0,w:.13,h:.15,a:.32,st:'cool',iris:'#2f8fe0',lite:'#c8f4ff'},mouth:{k:'flat',y:.84,w:.09}}};
/* クルミル: くるみ割りの近衛兵 */
MODELS.kurum=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,path}=K,{G,R,W}=XE,N='#1d2a4e',S='#e8b48a',D='#6a3a24';
  c2([.11,.04,.02],[.11,.34,.0],.085,.08,'#17171f',{k:.004});e2([.11,.04,.08],[.09,.05,.13],'#17171f',{k:.004});v2([.11,.32,0],[.086,-.01],[.09,.015],.014,G);
  c([0,.34,0],[0,.72,0],.2,.215,R,{k:.004});v([0,.36,0],[.27,-.05],[.21,.06],.02,R);v([0,.31,0],[.268,-.01],[.27,.008],.024,G);b([0,.42,0],[.215,.03,.205],W,{rd:.02});b([0,.42,.21],[.045,.04,.016],G,{rd:.008});
  for(let i=0;i<4;i++){const y=.5+i*.06;c([-.12,y,.2-(i>2?.01:0)],[.12,y,.2-(i>2?.01:0)],.012,.012,G,{k:.002});for(const x of[-.12,0,.12])e([x,y,.21-Math.abs(x)*.12],[.018,.018,.012],G,{k:.002})}
  for(const s of[-1,1]){v([s*.23,.72,0],[.0,.05],[.11,.0],.018,G,{z:1});for(let i=0;i<7;i++){const a=i*.9;c([s*.23+Math.sin(a)*.1,.72,Math.cos(a)*.1],[s*.24+Math.sin(a)*.115,.63,Math.cos(a)*.115],.013,.011,'#f4d47a',{k:.002})}c([s*.25,.68,0],[s*.33,.5,.1],.07,.06,R,{k:.01});v([s*.33,.49,.11],[.068,-.02],[.068,.02],.014,W,{r:[.6,0,0]});e([s*.34,.45,.14],[.06,.058,.06],W,{k:.004})}
  /* 顔: 四角いあご */
  e([0,.94,.01],[.205,.205,.2],S,{k:.02});e([0,.84,.05],[.17,.1,.15],S,{k:.04});b([0,.8,.09],[.12,.06,.12],D,{rd:.02});b([0,.845,.205],[.1,.022,.012],W,{rd:.004});for(const x of[-.06,-.02,.02,.06])c([x,.825,.216],[x,.865,.216],.003,.003,'#5a3020',{k:.001});for(const s of[-1,1]){path([[0,.895,.22],[s*.08,.885,.225],[s*.15,.93,.19]],.024,.006,'#f0eee8',{k:.004});e([s*.19,.95,.0],[.03,.05,.045],S,{k:.004})}e([0,.93,.205],[.03,.034,.034],'#d89468',{k:.004});for(let i=0;i<7;i++)c([(-.09+i*.03),.78,.18],[(-.1+i*.033),.66+Math.abs(i-3)*.02,.22],.026,.005,'#f0eee8',{k:.01});
  /* 高いぼうし */
  c([0,1.1,.0],[0,1.42,-.01],.2,.225,N,{k:.003});v([0,1.12,0],[.21,-.02],[.21,.02],.016,G);v([0,1.42,-.01],[.226,-.02],[.226,.012],.018,G);v([0,1.1,.03],[.19,.01],[.29,-.02],.012,'#17171f',{w:1.1});star4(K,[0,1.27,.215],.09,.036,.018,G,{g:.3});c([0,1.44,.12],[0,1.72,.08],.035,.05,R,{k:.004,s:[0,.3]});e([0,1.74,.08],[.055,.05,.055],'#ff6a6a',{k:.01,s:.3});
  /* 剣 */
  c([-.34,.4,.12],[-.34,.52,.17],.02,.02,D,{k:.002});hoop(K,[-.34,.52,.17],[0,.95,.3],.05,.018,G);K.blade([[-.34,.54,.18],[-.35,.8,.26],[-.36,1.06,.34],[-.36,1.2,.38]],t=>.034*(t>.8?1-(t-.8)*4.8:1),[1,0,0],.01,'#c8d2e0','#ffffff',{two:1});
  return{cell:.028,eye:{x:.08,y:.985,w:.115,h:.11,a:.28,st:'sam',iris:'#3a78c8',line:'#1a1420'}}};
/* ヒイラギ: とげの葉をまとう、すばやい剣士の妖精 */
MODELS.hiira=K=>{const{e,e2,c,c2,p,p2,b,v,path,plate}=K,{G}=XE,V='#1f6a40',V2='#3f9a5a',S='#e8f0d8',R='#e02a3a';
  const leaf=(o,d,w,col=V)=>{const u=new T.Vector3(...d),l=u.length();u.normalize();const q=new T.Vector3(0,0,1).cross(u).normalize(),n=u.clone().cross(q);plate([[0,-.5],[.22,-.36],[.62,-.42],[.4,-.12],[.8,-.02],[.4,.12],[.52,.34],[.16,.3],[0,.62],[-.16,.3],[-.52,.34],[-.4,.12],[-.8,-.02],[-.4,-.12],[-.62,-.42],[-.22,-.36]],(x,y,h)=>[0,1,2].map(i=>o[i]+q.getComponent(i)*x*w+u.getComponent(i)*(y+.5)*l*.9+n.getComponent(i)*h),.014,col,V2,{bv:.01})};
  c2([.09,.02,.04],[.08,.36,.0],.045,.06,V,{k:.01});e2([.09,.03,.09],[.055,.035,.11],'#4a2a1c',{k:.006});c([0,.36,0],[0,.62,0],.11,.14,V,{k:.02});
  for(let i=0;i<7;i++){const a=i*.8976;leaf([Math.sin(a)*.09,.46,Math.cos(a)*.09],[Math.sin(a)*.24,-.27,Math.cos(a)*.24],.2,i%2?V:'#2a7a4a')}for(const s of[-1,1])leaf([s*.1,.64,.02],[s*.28,.05,.02],.19);
  c2([.13,.6,.02],[.3,.5,.16],.045,.04,V2,{k:.01});e2([.32,.5,.19],[.05,.05,.05],S,{k:.004});
  /* 顔とかみの葉 */e([0,.86,.02],[.215,.205,.2],S,{k:.02});e([0,.93,-.03],[.225,.17,.205],V,{k:.01});for(const[a,l]of[[-1.2,.34],[-.7,.42],[-.2,.36],[.25,.44],[.75,.4],[1.2,.32]])leaf([Math.sin(a)*.1,1.0,-.05],[Math.sin(a)*l*1.1,Math.cos(a)*l,-.1],.17,a>0?V:'#2a7a4a');for(const x of[-.16,-.06,.05,.15])c([x,1.04,.15],[x*1.15,.93,.215],.05,.006,V2,{k:.01});for(const[x,y,z]of[[.13,1.08,.15],[.18,1.04,.12],[.12,1.02,.18]])e([x,y,z],[.04,.04,.04],R,{k:.002,g:.2});c2([.2,.86,0],[.34,.92,-.06],.04,.006,S,{k:.01});
  /* 細い剣: 赤い実のつか */
  for(const s of[-1,1]){const a=[s*.32,.5,.19],d=[s*.45,.62,.34];K.blade([.06,.3,.55,.72].map(t=>a.map((q,i)=>q+d[i]*t*1.25)),t=>.03*(1-t*.9),[1,0,0],.009,'#a8e0b0','#f4fff0',{two:1,g:.15});e(a.map((q,i)=>q+d[i]*.04),[.045,.045,.045],R,{k:.002,g:.2})}
  return{cell:.026,eye:{x:.085,y:.86,w:.105,h:.12,a:.3,st:'cool',iris:'#d8283a',lite:'#ffb0a0'},mouth:{k:'smile',y:.765,w:.06}}};
/* ロウソ: 炎をともす、ろうそくの魔術師 */
MODELS.roso=K=>{const{e,e2,c,c2,p,b,v,path}=K,{G}=XE,W='#f6ead0',W2='#dcc8a0',E='#ff7a1e',Y='#ffd860',D='#3a2430';
  v([0,.06,0],[.0,.0],[.42,.03],.03,G);v([0,.09,0],[.4,0],[.44,.05],.022,G);path([[.38,.1,.0],[.58,.16,.0],[.56,.34,.0],[.42,.3,0]],.026,.022,G,{k:.004});
  c([0,.1,0],[0,.98,0],.27,.235,W,{k:.01});v([0,.98,0],[.17,.03],[.235,-.01],.05,W,{k:.01});for(let i=0;i<11;i++){const a=i*.571+.2,l=.14+(i*37%10)*.036;c([Math.sin(a)*.235,.96,Math.cos(a)*.235],[Math.sin(a)*(.26),.96-l,Math.cos(a)*(.26)],.045,.036,i%3?W:'#fff6e2',{k:.012});}
  e([0,.62,.25],[.0101,.0101,.0101],W);v([0,.36,0],[.275,-.03],[.27,.03],.02,'#8a1a2a');holly(K,[0,.37,.3],1.3);
  /* 芯と炎 */
  c([0,1.0,0],[.02,1.12,0],.02,.016,D,{k:.002});e([.01,1.24,0],[.13,.17,.12],E,{k:.04,g:.9,s:.4});c([.01,1.28,0],[.05,1.66,0],.11,.006,E,{k:.05,g:1,s:[.4,1]});c([-.05,1.26,.02],[-.12,1.52,0],.07,.006,Y,{k:.04,g:1,s:[.4,1]});e([.01,1.2,.05],[.075,.1,.08],'#fff6c0',{k:.02,g:1,s:.3});
  /* 腕: とけたろう と しょくだいの杖 */
  for(const s of[-1,1]){path([[s*.24,.72,.04],[s*.42,.6,.1],[s*.46,.76,.22]],.06,.045,W2,{k:.02});e([s*.46,.8,.24],[.06,.06,.06],W,{k:.01})}
  for(const s of[-1,1]){const x=s*.47;v([x,.86,.25],[.0,0],[.07,.03],.014,G);c([x,.88,.25],[x,1.02,.25],.032,.03,W,{k:.003});c([x,1.04,.25],[x+s*.02,1.22,.25],.045,.004,E,{k:.01,g:1,s:[.4,1]});e([x,1.07,.26],[.026,.036,.026],Y,{k:.004,g:1})}
  return{cell:.028,eye:{x:.082,y:.68,w:.12,h:.13,a:.3,st:'cool',iris:'#e05a1e',lite:'#ffe08a'},mouth:{k:'smile',y:.56,w:.08}}};
/* トントル: 大きな袋をかついだ、森の小人 */
MODELS.tont=K=>{const{e,e2,c,c2,p,b,b2,v,path}=K,{G,W}=XE,C='#2f6a44',R='#b8283a',S='#eebc94',B='#d8d4cc';
  e2([.13,.06,.08],[.1,.07,.16],'#4a2c1e',{k:.01});c2([.12,.08,0],[.1,.26,0],.09,.12,'#5a4638',{k:.02});c([0,.24,0],[0,.6,0],.27,.2,C,{k:.02});for(const s of[-1,1])for(let i=0;i<4;i++)e([s*.03+.02,.28+i*.09,.27-i*.018],[.018,.018,.012],G,{k:.002});v([0,.4,0],[.268,-.03],[.26,.03],.02,'#4a2c1e');b([0,.4,.28],[.05,.045,.014],G,{rd:.01});v([0,.2,0],[.285,-.03],[.28,.03],.034,B,{k:.01});
  c2([.2,.56,.02],[.34,.46,.14],.075,.065,C,{k:.02});e2([.36,.44,.17],[.068,.064,.068],'#5a3a28',{k:.006});
  /* 顔、ひげ、大きなぼうし */
  e([0,.74,.05],[.19,.17,.17],S,{k:.02});e([0,.725,.23],[.055,.048,.05],'#e09478',{k:.006});for(const[x,l]of[[0,.36],[.08,.33],[.15,.26],[.2,.17]])(x?c2:c)([x,.67,.14],[x*1.2,.67-l,.27-x*.3],.08,.008,x%.1?B:'#efeae0',{k:.02});for(const s of[-1,1])path([[0,.69,.25],[s*.09,.68,.25],[s*.18,.73,.2]],.036,.006,'#f6f2ea',{k:.006});c2([.18,.76,.02],[.34,.82,-.02],.05,.008,S,{k:.01});
  path([[0,.88,.02],[.02,1.12,-.02],[-.05,1.36,-.08],[-.22,1.5,-.12],[-.36,1.42,-.08]],.2,.03,R,{k:.02,s:.3});v([0,.86,.02],[.215,-.03],[.2,.04],.036,B,{k:.01});e([-.38,1.39,-.07],[.055,.055,.055],G,{k:.003,s:.4});holly(K,[.1,.9,.23],.9);
  /* せなかの袋: 贈り物がのぞく */
  e([.12,.72,-.42],[.38,.42,.32],'#8a6a48',{k:.04});e([.1,.48,-.4],[.36,.26,.3],'#7a5a3c',{k:.06});v([.06,1.06,-.36],[.16,-.02],[.2,.05],.03,'#a4835a',{k:.01});path([[-.1,.98,-.3],[-.2,.86,-.02],[-.3,.5,.14]],.02,.02,'#d8b878',{k:.004});b([.02,1.16,-.36],[.09,.09,.09],'#2a4a8a',{rd:.012,r:[.2,.5,.2]});b([.02,1.16,-.36],[.025,.095,.095],G,{rd:.006,r:[.2,.5,.2]});b([.2,1.14,-.38],[.07,.07,.07],'#c02a3a',{rd:.012,r:[-.2,.2,-.3]});star4(K,[.14,1.3,-.34],.1,.045,.02,'#ffe27a',{g:.8});b([.3,.74,-.14],[.07,.07,.02],'#a4835a',{rd:.01,r:[0,-.4,.2]});
  return{cell:.028,eye:{x:.08,y:.785,w:.085,h:.09,a:.3,st:'cool',iris:'#5a8a3a'}}};
/* シロフクロ: 氷の羽の、月夜のフクロウ */
MODELS.fuku=K=>{const{e,e2,c,c2,p,p2,b,v,path}=K,{W,W2,G}=XE,B='#8fb4e0',D='#33507e';
  e([0,.62,0],[.31,.4,.28],W,{k:.03});e([0,.5,.1],[.24,.3,.2],'#ffffff',{k:.04});e([0,1.08,.02],[.31,.27,.27],W,{k:.05});
  for(let j=0;j<4;j++)for(let i=0;i<5-j%2;i++){const x=(i-(4-j%2)/2)*.09;e([x,.36+j*.11,.285-Math.abs(x)*.25-Math.abs(j-1.5)*.012],[.02,.032,.012],B,{k:.002})}
  /* 顔の円ばん */for(const s of[-1,1]){v([s*.125,1.08,.2],[.0,0],[.14,.02],.022,'#eaf2ff',{r:[1.35,s*.35,0],k:.006});hoop(K,[s*.125,1.085,.235],[s*.32,.1,1],.142,.01,B)}
  c([0,1.05,.27],[0,.96,.33],.04,.006,'#e8a83a',{k:.003});
  for(const s of[-1,1]){shard(K,[s*.17,1.26,.02],[s*.33,1.6,-.02],.075,[W,'#dcebff',W2],{g:.1});shard(K,[s*.12,1.28,.05],[s*.19,1.5,.05],.045,ICE,{g:.4})}
  /* つばさ */
  for(const s of[1,-1])for(let i=0;i<8;i++){const a=.95-i*.24,l=1.0-i*.045,A=[s*.24,.86-i*.02,-.1],d=[Math.cos(a)*s*l,Math.sin(a)*l,-.18],P=t=>A.map((q,j)=>q+d[j]*t+(j===2?(i%2?.012:-.012):0));K.blade([0,.3,.6,.85,1].map(P),t=>.1*[.6,.9,1,.7,.05][Math.round(t*4)],[-Math.sin(a)*s,Math.cos(a),0],.014,i%2?W:W2,'#7fa8dc',{two:1,s:.3,g:.05})}
  for(let i=0;i<5;i++){const a=(i-2)*.2;K.blade([[a*.2,.34,-.2],[a*.6,.12,-.36],[a*.9,-.0+.03,-.46]],t=>.06*(1-t*.6),[1,0,0],.012,W2,'#7fa8dc',{two:1})}
  for(const s of[-1,1]){c([s*.12,.3,.04],[s*.13,.08,.08],.06,.04,W2,{k:.02});for(const q of[-.05,0,.05])c([s*.13+q*.5,.07,.1],[s*.13+q,.02,.24],.026,.006,D,{k:.004})}
  /* 額の月と首の鐘 */
  path([[-.07,1.3,.24],[-.045,1.24,.265],[.0,1.22,.275],[.045,1.24,.265],[.07,1.3,.24]],.012,.012,G,{k:.002});e([0,1.27,.262],[.02,.026,.014],XE.B,{k:.002,g:.9});v([0,.86,.0],[.25,-.02],[.25,.02],.02,D,{z:.92});bell(K,[0,.86,.27],.075);
  return{cell:.03,eye:{x:.122,y:1.085,w:.17,h:.17,a:.26,st:'cool',iris:'#f0b020',lite:'#fff2a0',line:'#1c2440'}}};
/* カリヨン: 大きな鐘のからだの守護者 */
MODELS.cari=K=>{const{e,e2,c,c2,p,p2,b,b2,v,v2,path}=K,{G,B}=XE,I='#4a4e62',I2='#33364a',S='#8a90a8';
  b2([.2,.07,.05],[.13,.07,.18],I2,{rd:.03});c2([.2,.12,0],[.19,.34,0],.1,.09,I,{k:.004});v2([.2,.22,0],[.12,-.02],[.12,.02],.016,G);
  bell(K,[0,1.12,0],.52,'#c8983a');for(const[y,r]of[[.86,.36],[.62,.41]])v([0,y,0],[r,-.012],[r+.006,.012],.03,'#f0cc70');for(let i=0;i<8;i++){const a=i*.785;star4(K,[Math.sin(a)*.415,.74,Math.cos(a)*.415],.05,.02,.012,'#fff0b0',{g:.5,tilt:(x,y,h)=>[x*Math.cos(a)+h*Math.sin(a),y,-x*Math.sin(a)+h*Math.cos(a)]})}
  e([0,.62,.2],[.0101,.0101,.0101],G);
  /* 塔の頭 */
  b([0,1.32,0],[.22,.19,.2],I,{rd:.03});b([0,1.31,.19],[.16,.11,.03],'#10121e',{rd:.03});v([0,1.5,0],[.3,.0],[.02,.42],.02,I2,{n:4,r:[0,.785,0]});v([0,1.5,0],[.3,-.015],[.31,.015],.02,G,{n:4,r:[0,.785,0]});c([0,1.9,0],[0,2.06,0],.02,.004,G,{k:.002});star4(K,[0,2.06,0],.09,.03,.014,'#fff0b0',{g:.9});for(const s of[-1,1]){v([s*.24,1.46,.14],[.05,0],[.004,.2],.01,G,{n:6});v([s*.24,1.46,-.14],[.05,0],[.004,.2],.01,G,{n:6})}
  /* 石の腕 */
  for(const s of[-1,1]){b([s*.52,1.06,0],[.15,.13,.17],I,{rd:.04,r:[0,0,s*-.2]});v([s*.52,1.18,0],[.0,.05],[.2,-.02],.018,G);c([s*.58,.95,.02],[s*.66,.7,.08],.085,.09,S,{k:.004});b([s*.68,.52,.12],[.14,.17,.15],I,{rd:.05});v([s*.68,.66,.1],[.15,-.02],[.15,.02],.018,G);for(const x of[-.08,0,.08])b([s*.68+x,.4,.22],[.034,.05,.07],I2,{rd:.012})}
  bell(K,[-.68,.36,.12],.12);bell(K,[.68,.36,.12],.12);
  holly(K,[0,1.12,.3],1.4);
  for(const s of[-1,1])e([s*.07,1.33,.222],[.042,.02,.012],'#ffe27a',{r:[0,0,s*.35],k:.002,g:1});return{cell:.032}};
/* クランガ: 鎖を引きずる、冬の夜の魔物 */
MODELS.kram=K=>{const{e,e2,c,c2,p,p2,b,v,path}=K,F='#3a2a30',F2='#57404a',E='#ff6a1e',Y='#ffc84a',H='#2a2024',R='#a01e2a',G='#c08a34';
  for(const s of[-1,1]){path([[s*.16,.52,-.02],[s*.24,.34,.1],[s*.2,.18,-.06],[s*.22,.06,.03]],.14,.055,F,{k:.03});b([s*.22,.045,.07],[.075,.045,.1],H,{rd:.02})}
  c([0,.5,-.02],[0,.92,-.04],.22,.31,F,{k:.05});e([0,.8,.12],[.24,.2,.16],F2,{k:.05});for(const s of[-1,1])for(let i=0;i<5;i++)c([s*.2,.98-i*.1,-.1],[s*(.42-i*.02),.92-i*.13,-.2],.1,.006,i%2?F2:F,{k:.03});
  v([0,.52,0],[.25,-.04],[.27,.05],.024,'#5a2a1e');for(let i=0;i<9;i++){const a=i*.698;c([Math.sin(a)*.26,.5,Math.cos(a)*.24],[Math.sin(a)*.32,.26-(i%2)*.05,Math.cos(a)*.3],.08,.01,i%2?R:'#7a1420',{k:.01,s:[0,.4]})}
  /* 頭: ヤギの角 */
  e([0,1.18,.06],[.21,.2,.2],F,{k:.04});e([0,1.09,.22],[.12,.1,.13],F2,{k:.03});p2([.045,1.1,.34],[.018,.014,.03],'#140a0c');for(const s of[-1,1]){path([[s*.12,1.32,.02],[s*.3,1.54,-.1],[s*.5,1.5,-.12],[s*.56,1.26,.0],[s*.44,1.14,.08]],.075,.012,'#d8c8a8',{k:.006,n:22});for(const[x,y,z]of[[.2,1.43,-.04],[.36,1.55,-.12],[.52,1.44,-.1],[.55,1.28,-.0]])hoop(K,[s*x,y,z],[s*(x<.3?.6:x<.45?.9:-.2),x<.3?.7:x<.45?-.1:-.9,-.2],x<.45?.062:.045,.014,'#8a7050');c([s*.18,1.2,0],[s*.38,1.22,-.04],.06,.01,F2,{k:.01});c([s*.05,1.01,.3],[s*.07,.9,.36],.02,.003,'#fff0d8',{k:.002})}
  c([0,1.0,.24],[0,.78,.3],.08,.008,H,{k:.02});for(const x of[-.1,0,.1])c([x,1.34,.05],[x*1.6,1.56-Math.abs(x),-.02],.06,.004,E,{k:.02,g:.9,s:[.2,.9]});
  /* 腕と鎖、火のランタン */
  for(const s of[-1,1]){path([[s*.28,.92,-.02],[s*.5,.78,.04],[s*.52,.54,.2]],.115,.085,F,{k:.03});e([s*.52,.48,.24],[.095,.085,.095],F2,{k:.02});for(const q of[-.05,0,.05])c([s*.52+q,.44,.3],[s*.52+q*1.3,.33,.36],.022,.004,H,{k:.004});hoop(K,[s*.52,.6,.17],[0,1,-.7],.105,.028,'#6a6a78')}
  for(const s of[-1,1])for(let i=0;i<7;i++)hoop(K,[s*(.52+Math.sin(i*.6)*.05),.52-i*.058,.14-i*.008],i%2?[1,0,.2]:[.2,0,1],.034,.011,i===6?E:'#7a7a88');
  c([.52,.36,.36],[.56,.26,.4],.01,.01,G,{k:.002});b([.56,.14,.4],[.085,.11,.085],'#ffb04a',{rd:.01,g:.8});for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])c([.56+x*.085,.03,.4+z*.085],[.56+x*.085,.26,.4+z*.085],.014,.014,G,{k:.002});v([.56,.27,.4],[.13,-.02],[.01,.07],.012,G,{n:4,r:[0,.785,0]});b([.56,.03,.4],[.1,.016,.1],G,{rd:.006});
  return{cell:.03,eye:{x:.09,y:1.21,w:.12,h:.11,a:.4,z:.06,st:'boss',iris:'#ffb01e',lite:'#fff0a0',line:'#120a0c'}}};
/* モミノオウ: 灯りをともす、もみの木の王 */
MODELS.momi=K=>{const{e,e2,c,c2,p,p2,b,v,path}=K,{G,W}=XE,B='#6a4630',B2='#8a6242',V='#1f5a3c',V2='#2f7a50';
  /* 四本の足と胴 */
  for(const s of[-1,1])for(const z of[.24,-.28]){path([[s*.15,.52,z],[s*.17,.3,z+.03],[s*.165,.08,z]],.085,.055,B,{k:.03});b([s*.165,.045,z+.03],[.06,.045,.08],'#2c2024',{rd:.02})}
  c([0,.62,.22],[0,.62,-.3],.22,.21,B,{k:.04});e([0,.54,.0],[.17,.15,.32],B2,{k:.05});c([0,.72,.24],[0,1.0,.36],.17,.12,B,{k:.05});
  /* もみの葉のたてがみ */
  for(let j=0;j<4;j++)for(let i=0;i<9;i++){const a=.7+i/8*4.88,y=1.02-j*.14,r=.13+j*.045,z=.33-j*.09;c([Math.sin(a)*r,y,z+Math.cos(a)*r*.8],[Math.sin(a)*(r+.16),y-.13,z+Math.cos(a)*(r+.14)*.85],.062,.005,(i+j)%2?V:V2,{k:.008,s:[0,.25]})}
  for(let i=0;i<12;i++){const a=i/12*6.283;c([Math.sin(a)*.12,.8,-.1+Math.cos(a)*.18],[Math.sin(a)*.32,.6-(i%2)*.05,-.12+Math.cos(a)*.34],.075,.006,i%2?V:V2,{k:.01})}for(let i=0;i<6;i++)c([0,.66,-.38],[(i-2.5)*.06,.42-(i%2)*.08,-.62],.06,.006,i%2?V:V2,{k:.01,s:[0,.4]});
  /* 顔 */
  e([0,1.14,.42],[.16,.155,.17],B,{k:.03});e([0,1.07,.57],[.09,.08,.11],B2,{k:.03});e([0,1.1,.675],[.04,.03,.025],'#2a1a1c',{k:.004});for(const s of[-1,1]){c([s*.13,1.22,.36],[s*.32,1.24,.28],.05,.01,B,{k:.01})}for(let i=0;i<5;i++)c([(i-2)*.035,1.02,.56],[(i-2)*.05,.86-(2-Math.abs(i-2))*.04,.56],.035,.005,'#e8e0d0',{k:.01});
  /* 枝の角。灯りつき */
  for(const s of[-1,1]){path([[s*.08,1.26,.36],[s*.22,1.46,.3],[s*.42,1.62,.28],[s*.48,1.9,.3]],.045,.016,B,{k:.004,n:20});for(const[x,y,X,Y]of[[.17,1.4,.12,1.66],[.27,1.51,.28,1.8],[.42,1.62,.64,1.7],[.46,1.78,.6,1.94]]){c([s*x,y,.3],[s*X,Y,.3],.026,.01,B,{k:.004});for(const t of[.45,.8]){const q=[s*(x+(X-x)*t),y+(Y-y)*t,.3];for(const d of[-1,1])c(q,[q[0]+d*.075,q[1]+.02,q[2]+.03*d],.026,.003,V2,{k:.002})}}
    for(const[x,y,q]of[[.12,1.7,'#ffd84a'],[.28,1.85,'#ff6a6a'],[.67,1.72,'#8fe0ff'],[.62,1.98,'#ffd84a'],[.49,1.94,'#a8ffb0']])e([s*x,y,.3],[.036,.044,.036],q,{k:.002,g:1})}
  star4(K,[0,1.5,.34],.15,.06,.025,'#ffe27a',{n:5,g:.9});c([0,1.28,.38],[0,1.4,.35],.018,.018,G,{k:.002});
  v([0,.86,.28],[.2,-.02],[.21,.02],.02,'#a01e30',{r:[.4,0,0]});bell(K,[0,.8,.5],.1);path([[-.3,.72,-.1],[-.2,.56,.1],[0,.5,.2],[.2,.56,.1],[.3,.72,-.1]].map(q=>[q[0],q[1],q[2]]),.016,.016,G,{k:.002});
  return{cell:.032,eye:{x:.085,y:1.19,w:.115,h:.11,a:.5,z:.42,st:'cool',iris:'#e0a020',lite:'#fff2a0'}}};
/* ---------- 竜の体の道具 ---------- */
/* 皮のつばさ: 骨と、間のまく */
const dwing=(K,s,root,tips,C,C2,B,g=.1,sw=.5)=>{const n=tips.length;for(const t of tips)K.path([root,[(root[0]+t[0])/2,(root[1]+t[1])/2+.08,(root[2]+t[2])/2],t].map(q=>[q[0]*s,q[1],q[2]]),.036,.008,B,{k:.003,s:sw});for(let i=0;i<n-1;i++){const a=tips[i],b=tips[i+1];K.sheet((u,v)=>{const P=u*(1),t=v,m=j=>{const A=root[j]+(a[j]-root[j])*t,D=root[j]+(b[j]-root[j])*t;return A+(D-A)*P},sag=Math.sin(P*Math.PI)*t*t*.16,h=.08*4*t*(1-t)*.5;const q=[m(0),m(1),m(2)],c=[root[0],root[1],root[2]];return[s*(q[0]+(c[0]-q[0])*sag),q[1]+(c[1]-q[1])*sag+h,q[2]+.02*Math.sin(P*3.1)]},8,8,.008,[C,C2,mix9(C,'#000000',.2)],(u,v,q)=>v>.86?1:q>0?0:2,{sw:(u,v)=>v*sw,sh:(u,v)=>.72+.28*v})}};
/* グラキオン: 氷の滝をまとう竜 */
MODELS.hiro=K=>{const{e,e2,c,c2,p,p2,b,v,path}=K,D='#1f4f8a',D2='#3a7ac0',L='#d8f0ff',G='#cfe4f6';
  for(const s of[-1,1]){path([[s*.2,.58,-.12],[s*.36,.4,.04],[s*.3,.18,-.1],[s*.32,.07,.06]],.17,.075,D,{k:.03});for(const q of[-.06,.0,.06])shard(K,[s*.32+q,.05,.1],[s*.33+q*1.5,.03,.28],.03,ICE,{g:.3})}
  c([0,.55,-.1],[0,1.0,.02],.26,.24,D,{k:.06});e([0,.72,.14],[.2,.32,.14],L,{k:.04});for(let i=0;i<5;i++)c([-.15+i*.004,.5+i*.1,.262+Math.sin(i*.8)*.012],[.15-i*.004,.5+i*.1,.262+Math.sin(i*.8)*.012],.007,.007,D2,{k:.001});
  c([0,1.0,.02],[0,1.32,.14],.18,.14,D,{k:.06});e([0,1.42,.2],[.18,.16,.2],D,{k:.05});e([0,1.36,.4],[.115,.085,.16],D2,{k:.04});e([0,1.3,.36],[.1,.05,.15],L,{k:.02});for(const s of[-1,1]){e([s*.05,1.41,.53],[.018,.014,.018],'#0c1c3a',{k:.002});c([s*.07,1.31,.48],[s*.075,1.23,.5],.018,.003,'#ffffff',{k:.002})}
  /* 氷の角とせびれ */
  for(const s of[-1,1]){shard(K,[s*.1,1.52,.12],[s*.34,1.98,-.24],.065,ICE,{g:.4});shard(K,[s*.15,1.44,.1],[s*.44,1.66,-.12],.048,ICE,{g:.35});shard(K,[s*.15,1.36,.14],[s*.36,1.36,.0],.036,ICE,{g:.3})}shard(K,[0,1.56,.24],[0,1.8,.2],.045,ICE,{g:.6});
  for(const[y,z,l]of[[1.36,-.02,.26],[1.18,-.14,.32],[.98,-.24,.36],[.78,-.32,.34]])shard(K,[0,y,z],[0,y+l*.62,z-l*.75],.07,ICE,{g:.35});
  const TL=[[0,.5,-.3],[.12,.3,-.6],[.42,.2,-.74],[.72,.34,-.6],[.82,.6,-.44]];path(TL,.17,.04,D,{k:.03,s:.5});shard(K,[.8,.56,-.46],[.96,1.0,-.36],.1,ICE,{g:.5,s:.5});shard(K,[.8,.58,-.46],[1.08,.7,-.36],.06,ICE,{g:.4,s:.5});for(const[i,t]of[[1,.2],[2,.2],[3,.2]])shard(K,TL[i],[TL[i][0]+.04,TL[i][1]+.3,TL[i][2]-.06],.05,ICE,{g:.35,s:.4});
  for(const s of[-1,1]){path([[s*.2,.94,.08],[s*.38,.8,.2],[s*.36,.72,.38]],.08,.05,D,{k:.03});for(const q of[-.045,0,.045])shard(K,[s*.36+q,.7,.4],[s*.36+q*1.7,.62,.56],.024,ICE,{g:.4})}
  for(const s of[-1,1])dwing(K,s,[.16,1.0,-.16],[[1.0,1.98,-.4],[1.36,1.42,-.46],[1.22,.9,-.44],[.7,.62,-.36]],'#7fc0f0','#f0faff',D2);for(const s of[-1,1])for(const[x,y,z,l]of[[1.0,1.98,-.4,.26],[1.36,1.42,-.46,.24],[1.22,.9,-.44,.2]])shard(K,[s*x*.97,y-.02,z],[s*(x+l*.5),y+l*(y>1.2?.7:-.4),z],.04,ICE,{g:.5,s:.5});
  shard(K,[0,.84,.27],[0,1.02,.29],.05,ICE,{g:1});
  return{cell:.032,eye:{x:.115,y:1.46,w:.13,h:.12,a:.62,z:.2,st:'boss',iris:'#5fe8ff',lite:'#ffffff',line:'#081428'}}};
/* ルミナス: 聖なる炎の鳥 */
MODELS.homu=K=>{const{e,e2,c,c2,p,b,v,path}=K,{G}=XE,W='#fff4e0',E='#ff7a2a',Y='#ffd25a',R='#d8323a';
  e([0,.78,0],[.24,.32,.24],W,{k:.04});e([0,.66,.08],[.19,.24,.18],'#ffe2b0',{k:.05});c([0,.98,.06],[0,1.24,.16],.14,.11,W,{k:.06});e([0,1.34,.2],[.155,.15,.165],W,{k:.04});c([0,1.33,.34],[0,1.28,.54],.055,.006,G,{k:.004});c([0,1.29,.34],[0,1.25,.46],.035,.005,'#a87828',{k:.004});
  /* とさか */for(const[x,X,Y1,Z,q]of[[0,0,1.88,-.1,Y],[.05,.16,1.78,-.14,E],[-.05,-.16,1.78,-.14,E],[.09,.3,1.6,-.14,R],[-.09,-.3,1.6,-.14,R]])path([[x,1.44,.16],[(x+X)/2,1.56,.06],[X,Y1,Z]],.045,.006,q,{k:.012,g:.8,s:.6});
  crown(K,1.45,{r:.13,h:.05,n:7});
  /* つばさ: 光の羽が三段 */
  for(const s of[1,-1])for(const[n,l0,w,z,cols,r0]of[[8,1.34,.1,-.12,[E,R],0],[7,.98,.095,-.07,[Y,E],0],[5,.6,.09,-.03,[W,Y],0]])for(let i=0;i<n;i++){const a=1.22-i*(1.5/n),l=l0*(1-Math.abs(i-1.5)*.045),A=[s*.16,.98-i*.02,z],d=[Math.cos(a)*s*l,Math.sin(a)*l,z*1.6],P=t=>A.map((q,j)=>q+d[j]*t+(j===2?(i%2?.012:-.012):0));K.blade([0,.3,.6,.85,1].map(P),t=>w*[.5,.9,1,.66,.03][Math.round(t*4)],[-Math.sin(a)*s,Math.cos(a),0],.012,cols[0],cols[1],{two:1,s:.35,g:.45})}
  /* 長い尾 */
  for(const[x,Y1,q]of[[0,-.02,Y],[.2,.06,E],[-.2,.06,E],[.4,.2,R],[-.4,.2,R]]){path([[x*.2,.56,-.18],[x*.6,.34,-.5],[x*1.3,.22+Y1,-.84],[x*1.9,.42+Y1*1.5,-1.04]],.05,.014,q,{k:.01,g:.5,s:.8});star4(K,[x*1.95,.48+Y1*1.5,-1.04],.12,.045,.014,'#ffe9a0',{g:1})}
  for(const s of[-1,1]){c([s*.1,.5,.02],[s*.12,.2,.05],.055,.026,G,{k:.01});for(const q of[-.05,0,.05])c([s*.12,.16,.05],[s*.12+q,.05,.18],.022,.005,G,{k:.003})}v([0,.98,.06],[.17,-.015],[.165,.015],.016,G,{r:[.35,0,0]});star4(K,[0,.93,.24],.07,.026,.016,'#fff2b0',{g:.9});
  halo(K,[0,1.38,-.2],.36,{G:'#ffd76a',g:.7,n:8,in1:.8,spike:.26});
  return{cell:.03,eye:{x:.09,y:1.375,w:.115,h:.11,a:.6,z:.2,st:'cool',iris:'#ff8a1e',lite:'#fff0a0',line:'#3a1420'}}};
/* アウロラ(幻): 極光をまとう天の竜 */
MODELS.auro=K=>{const{e,e2,c,c2,p,p2,b,v,path}=K,D='#0f2a3a',D2='#1c4a56',L='#dff8f0',G='#e8c86a',A=['#5affc0','#5ad8ff','#a88cff','#ff9ae0'];
  /* うねる長い体 */
  const BD=[[.3,.2,-.6],[-.36,.24,-.42],[-.5,.5,.0],[-.1,.66,.3],[.4,.72,.14],[.42,1.0,-.16],[.06,1.22,-.14],[0,1.5,.12]];path(BD,.1,.17,D,{k:.01,n:64,s:.12});const cu=new T.CatmullRomCurve3(BD.map(q=>new T.Vector3(...q)));for(let i=2;i<40;i++){const t=i/41,q=cu.getPointAt(t),d=cu.getTangentAt(t),r=.1+.07*t,n=new T.Vector3(0,1,0).addScaledVector(d,-d.y).normalize(),z=n.clone().multiplyScalar(-1).add(new T.Vector3(0,0,.7)).normalize();e(q.clone().addScaledVector(z,r*.62).toArray(),[r*.6,r*.2,r*.55],i%2?L:'#b8f0dc',{k:.004,r:turnTo([d.x,d.y,d.z])});const h=q.clone().addScaledVector(n,r*.8),m=q.clone().addScaledVector(n,r*2.3).addScaledVector(d,-r*1.1);c(h.toArray(),m.toArray(),.034,.004,A[i%4],{k:.002,g:.9,s:.3});if(i%4===0)star4(K,q.clone().add(new T.Vector3(0,0,r*1.0)).toArray(),.026,.01,.008,'#ffffff',{g:1})}
  /* 尾の先の、光のふさ */
  for(const[a,l,q]of[[0,.5,0],[.5,.44,1],[-.5,.44,2],[1,.34,3]])path([[.32,.2,-.62],[.5+a*.1,.3+a*.2,-.8],[.62+l*.4,.4+a*.36,-.86]],.055,.005,A[q],{k:.008,g:.9,s:.9});
  /* 頭 */
  e([0,1.62,.2],[.2,.175,.23],D,{k:.04});e([0,1.56,.43],[.13,.095,.18],D2,{k:.04});e([0,1.49,.4],[.115,.05,.16],L,{k:.02});for(const s of[-1,1]){e([s*.055,1.62,.58],[.02,.016,.02],'#04121a',{k:.002});c([s*.08,1.5,.53],[s*.085,1.41,.55],.019,.003,'#ffffff',{k:.002});path([[s*.1,1.54,.56],[s*.36,1.44,.66],[s*.56,1.6,.56],[s*.72,1.5,.5]],.016,.003,A[0],{k:.003,g:.9,s:.9});
    path([[s*.1,1.76,.12],[s*.24,1.98,-.02],[s*.4,2.12,-.1],[s*.42,2.42,-.12]],.042,.008,G,{k:.004,n:20});path([[s*.27,2.0,-.03],[s*.44,2.04,.06],[s*.58,2.2,.06]],.028,.006,G,{k:.004});path([[s*.16,1.86,.06],[s*.12,2.06,.08]],.024,.005,G,{k:.004});for(const[x,y]of[[.42,2.46],[.6,2.23],[.115,2.1]])e([s*x,y,x>.5?.06:x<.2?.08:-.12],[.028,.036,.028],'#eafff6',{k:.002,g:1});
    for(let i=0;i<6;i++)c([s*.14,1.68-i*.05,.06-i*.02],[s*(.42-i*.015),1.82-i*.14,-.2],.06,.004,A[(i+(s>0?0:2))%4],{k:.008,g:.8,s:[.1,.7]})}
  star4(K,[0,1.77,.36],.085,.03,.02,'#eafff6',{g:1,rim:G});
  /* 極光のカーテンのつばさ */
  for(const s of[-1,1])for(const[j,R,y0]of[[0,1.0,1.18],[1,.78,1.02]])K.sheet((u,t)=>{const a=(j?-.1:.35)+u*(j?1.0:1.05),r=.16+t*(R+.34*u),wv=Math.sin(u*13+j)*.07*t;return[s*(.12+Math.cos(a)*r),y0+Math.sin(a)*r-(1-u)*.05+Math.sin(u*22)*.05*t,-.3-t*.18+wv]},24,8,.007,[A[0],A[1],A[2],A[3],'#eafff6'],(u,t)=>t>.9?4:Math.min(3,Math.floor((t*.55+u*.45)*4.2)),{sw:(u,t)=>t*.9,sh:(u,t)=>.6+.4*t});for(const h of K.H.slice(-4))h.g=.55;
  /* 前足と宝玉 */
  for(const s of[-1,1]){path([[s*.12,1.18,.02],[s*.36,1.06,.2],[s*.32,.98,.42]],.07,.045,D,{k:.02});for(const q of[-.045,0,.045])c([s*.32+q,.96,.44],[s*.3+q*1.5,.9,.58],.02,.003,G,{k:.003});hoop(K,[s*.35,1.03,.3],[-s*.2,-.3,1],.062,.016,G)}orbR(K,[0,.96,.62],.13,{col:'#c8fff0',a:'#5affc0',b:'#a88cff',R:1.5});
  halo(K,[0,1.66,-.22],.62,{G:'#e8d88a',g:.6,n:12,in1:.8,spike:.22});circleF(K,.8,'#6affd0',{n:7});
  return{cell:.03,eye:{x:.125,y:1.67,w:.15,h:.13,a:.6,z:.2,st:'boss',iris:'#6affc8',lite:'#ffffff',line:'#04121a'}}};
/* 進化後 */
const FORMS11={
yumo:{neck:.7,leg:1.12,head:.98,col:{'#cfdcf2':'#a8c8f0','#c02236':'#2a4a9a'},eye:{iris:'#5fd8ff'},add(K){for(const s of[-1,1])for(const[x,y,z,X,Y,Z,r]of[[.3,.72,.0,.6,1.12,-.06,.1],[.36,.6,-.02,.74,.8,-.06,.08],[.28,.8,-.1,.42,1.24,-.2,.08]])shard(K,[s*x,y,z],[s*X,Y,Z],r,ICE,{g:.35});for(let i=0;i<6;i++){const a=2.1+i*.42;shard(K,[Math.sin(a)*.34,.3,Math.cos(a)*.32],[Math.sin(a)*.62,.62+(i%2)*.16,Math.cos(a)*.6],.08,ICE,{g:.3})}circleF(K,.6,'#8fe0ff',{n:6})}},
kurum:{neck:.7,leg:1.2,head:.95,col:{'#c02236':'#f2f4fa','#1d2a4e':'#8a1426','#17171f':'#2a2438'},add(K){const{e,c,b,path}=K,G='#f2c456';cape(K,'#8a1426',G,'#4a0a16',{r:.5,h:.62,w:1.1,j:.06,y:.74});star4(K,[0,1.27,.24],.13,.045,.02,'#fff0b0',{g:.7});path([[-.2,.72,.14],[0,.6,.22],[.2,.44,.14]],.022,.022,'#2a4a9a',{k:.002});c([.34,.2,.2],[.34,1.5,.12],.016,.016,'#6a3a24',{k:.002});K.sheet((u,t)=>[.34+t*.5,1.42-u*.36+Math.sin(t*5)*.02,.13-Math.sin(t*6)*.06],8,12,.007,['#8a1426',G],(u,t)=>t>.92||u<.12||u>.88?1:0,{sw:(u,t)=>t*.6});star4(K,[.34,1.56,.12],.08,.03,.014,G,{g:.4})}},
hiira:{neck:.68,leg:1.24,head:.95,col:{'#1f6a40':'#164a38','#e8f0d8':'#f6e8d8'},eye:{iris:'#ff3a3a'},add(K){const{e,c,path}=K,R='#e02a3a';for(const s of[-1,1])for(let i=0;i<4;i++){const a=.95-i*.42,P=t=>[s*(.08+Math.cos(a)*.86*t),.62+Math.sin(a)*.86*t,-.12-t*.1];K.blade([0,.3,.6,.85,1].map(P),t=>[.03,.09,.07,.075,.004][Math.round(t*4)],[-Math.sin(a)*s,Math.cos(a),0],.01,i%2?'#2f9a5a':'#1f6a40','#a8f0a0',{two:1,s:.5,g:.15});e(P(.32),[.028,.028,.028],R,{k:.002,g:.4,s:.2})}for(let i=0;i<5;i++)e([(i-2)*.07,1.08-Math.abs(i-2)*.02,.19],[.034,.034,.034],R,{k:.002,g:.4})}},
roso:{neck:.9,leg:1.12,head:1,col:{'#8a1a2a':'#2a3a8a','#ff7a1e':'#5a8aff','#ffd860':'#c8f0ff','#f6ead0':'#f4f6ff','#dcc8a0':'#c4cce8'},eye:{iris:'#5a7aff'},add(K){const{c,e}=K,E='#5a8aff',Y='#c8f0ff',G='#f2c456';halo(K,[0,1.3,-.1],.42,{G,g:.7,n:8,in1:.82,spike:.3});for(const s of[-1,1]){c([s*.2,1.1,-.1],[s*.42,1.44,-.16],.09,.006,E,{k:.03,g:.9,s:[.3,1]});K.path([[s*.3,.12,.1],[s*.62,.3,.1],[s*.74,.62,.06]],.024,.02,G,{k:.004});K.v([s*.74,.64,.06],[0,0],[.08,.03],.014,G);c([s*.74,.66,.06],[s*.74,.84,.06],.036,.034,'#f4f6ff',{k:.003});c([s*.74,.87,.06],[s*.76,1.1,.06],.052,.004,E,{k:.01,g:1,s:[.4,1]});e([s*.74,.9,.07],[.03,.04,.03],Y,{k:.004,g:1})}}},
tont:{neck:.7,leg:1.14,head:1,col:{'#2f6a44':'#7a1a2c','#b8283a':'#1f5a3c'},eye:{iris:'#ffc83a'},add(K){const{e,b,c}=K,G='#f2c456';for(const[x,y,z,q,r]of[[-.16,1.2,-.4,'#8a2a9a',.09],[.3,1.02,-.5,'#2a6a9a',.1],[.02,1.38,-.42,'#c8a03a',.08]]){b([x,y,z],[r,r,r],q,{rd:.012,r:[.2,y,.2]});b([x,y,z],[r*.28,r*1.05,r*1.05],G,{rd:.005,r:[.2,y,.2]})}for(let i=0;i<7;i++)e([Math.sin(i*2.1)*.6,.9+(i%4)*.22,-.3+Math.cos(i*1.7)*.2],[.026,.026,.026],['#ffe27a','#8fe0ff','#ff9ac0'][i%3],{k:.002,g:1,s:.5});star4(K,[.36,.62,.24],.12,.05,.02,'#ffe27a',{g:.9});c([.36,.2,.2],[.36,.56,.22],.018,.018,'#6a4030',{k:.002});circleF(K,.55,'#ffd66a',{n:6})}},
fuku:{neck:.9,leg:1.12,head:1,col:{'#8fb4e0':'#5a7ad0','#33507e':'#2a2a6a'},eye:{iris:'#ffd83a'},add(K){for(const s of[-1,1])for(let i=0;i<4;i++){const a=1.3-i*.2,P=t=>[s*(.16+Math.cos(a)*1.3*t),.98+Math.sin(a)*1.3*t,-.18-t*.16];K.blade([0,.3,.6,.85,1].map(P),t=>.075*[.5,.9,1,.6,.03][Math.round(t*4)],[-Math.sin(a)*s,Math.cos(a),0],.012,'#a8c4ff','#ffffff',{two:1,s:.4,g:.35})}crown(K,1.27,{r:.2,h:.12,n:7,G:'#f2c456'});K.path(Array.from({length:15},(_,i)=>{const a=-2.2+i*.314;return[Math.sin(a)*.5,1.34+Math.cos(a)*.5,-.3]}),.03,.03,'#fff0a8',{k:.003,g:.9,n:30});for(const[x,y]of[[.62,.4],[-.66,.5],[.5,1.7]])flake(K,[x,y,.1],.07,'#eaf8ff')}},
cari:{neck:1.1,leg:1.12,head:1,col:{'#4a4e62':'#f0ecf8','#33364a':'#c8a040','#8a90a8':'#d8d4e8','#c8983a':'#f2c456'},add(K){const G='#f2c456';halo(K,[0,1.42,-.24],.62,{G,g:.6,n:12,in1:.8,spike:.24});wing(K,[.3,1.1,-.26],[[.95,.96,.09],[.72,1.04,.09],[.5,1.0,.09],[.28,.9,.085],[.06,.76,.08]],{cols:['#fff4d8','#ffe0a0','#ffffff'],fr:G,g:.3});for(const s of[-1,1])bell(K,[s*.98,1.24,-.1],.13);circleF(K,.78,'#ffd66a')}},
kram:{neck:1.0,leg:1.12,head:.98,col:{'#3a2a30':'#2a1a28','#57404a':'#4a2a3a','#d8c8a8':'#3a2a34','#8a7050':'#ff7a2a'},eye:{iris:'#ff5a1e'},add(K){const{c,path,e}=K,E='#ff6a1e',Y='#ffd05a';for(const[x,X,Y1,q]of[[.1,.3,1.9,E],[.2,.56,1.72,Y],[.24,.74,1.44,E]])K.c2([x,1.0,-.22],[X,Y1,-.42],.12,.008,q,{k:.05,g:.9,s:[.2,1]});for(const s of[-1,1]){for(let i=0;i<8;i++){const a=i/7*2.2-.3;hoop(K,[s*(.5+Math.sin(a)*.5),.7+Math.cos(a)*.55,-.2-i*.02],i%2?[1,0,.3]:[0,1,.3],.055,.016,i>5?E:'#7a7a88',{s:.3})}path([[s*.2,1.3,-.02],[s*.3,1.5,-.12]],.05,.01,'#1a1016',{k:.01})}e([0,.86,.27],[.06,.09,.03],Y,{k:.01,g:1});circleF(K,.68,'#ff6a1e',{n:5})}},
momi:{neck:.95,leg:1.16,head:.98,col:{'#1f5a3c':'#d8ecf4','#2f7a50':'#a8d0e8','#6a4630':'#4a3a4a','#8a6242':'#6a5a6a'},eye:{iris:'#ffe04a'},add(K){const{e,c,path}=K,G='#f2c456';for(const s of[-1,1]){path([[s*.12,.86,-.1],[s*.4,1.2,-.3],[s*.72,1.36,-.4]],.05,.014,'#4a3a4a',{k:.006});path([[s*.14,.8,-.2],[s*.5,.96,-.4],[s*.84,1.0,-.5]],.045,.012,'#4a3a4a',{k:.006});for(const[x,y,z,q]of[[.4,1.24,-.3,'#ffd84a'],[.72,1.42,-.4,'#ff8ab0'],[.56,1.32,-.36,'#8fe0ff'],[.5,.9,-.4,'#a8ffb0'],[.84,1.06,-.5,'#ffd84a']])e([s*x,y,z],[.04,.05,.04],q,{k:.002,g:1});for(let i=0;i<6;i++){const t=i/5,x=.2+t*.5,y=.92+t*.4;c([s*x,y,-.16-t*.22],[s*(x+.06),y-.16,-.2-t*.22],.036,.004,'#d8ecf4',{k:.004,s:.3})}}star4(K,[0,1.62,.32],.2,.07,.03,'#fff0a0',{n:8,g:1});halo(K,[0,1.62,.2],.34,{G,g:.7,n:8,in1:.84,spike:.2})}},
hiro:{neck:1.0,leg:1.12,head:.98,col:{'#1f4f8a':'#16306a','#3a7ac0':'#2a6ad0','#7fc0f0':'#a8e4ff'},eye:{iris:'#a8ffff'},add(K){for(const s of[-1,1]){for(const[x,y,z,X,Y,Z,r]of[[.2,1.04,.0,.5,1.4,.06,.09],[.26,.94,.0,.62,1.12,.1,.07],[.08,1.54,.06,.16,2.14,-.2,.06],[.2,.5,.1,.46,.62,.24,.07]])shard(K,[s*x,y,z],[s*X,Y,Z],r,ICE,{g:.45});dwing(K,s,[.12,.82,-.22],[[.82,1.0,-.56],[.96,.62,-.56],[.7,.3,-.48]],'#cfeeff','#ffffff','#2a6ad0')}for(const[x,y,z,h]of[[-.5,0,.3,.42],[.5,0,.36,.36],[-.62,0,-.1,.55],[.66,0,-.06,.5]])shard(K,[x,y,z],[x*1.15,h,z*1.1],.09,ICE,{g:.4});circleF(K,.8,'#8fe0ff',{n:6})}},
homu:{neck:.95,leg:1.12,head:.98,col:{'#fff4e0':'#ffffff','#ff7a2a':'#ffb03a','#d8323a':'#ff5a8a','#ffe2b0':'#ffe9f2'},eye:{iris:'#ffc02e'},add(K){const G='#ffd76a';for(const s of[-1,1])for(let i=0;i<4;i++){const a=1.42-i*.16,P=t=>[s*(.12+Math.cos(a)*1.55*t),1.0+Math.sin(a)*1.55*t,-.24-t*.1];K.blade([0,.3,.6,.85,1].map(P),t=>.085*[.4,.9,1,.6,.03][Math.round(t*4)],[-Math.sin(a)*s,Math.cos(a),0],.012,'#fff0b0','#ff9ac0',{two:1,s:.4,g:.6})}halo(K,[0,1.4,-.3],.6,{G,g:.8,n:12,in1:.88,spike:.24});circleF(K,.7,'#ffc84a');for(let i=0;i<8;i++){const a=i*.785;star4(K,[Math.sin(a)*.8,.3+(i%4)*.34,Math.cos(a)*.5],.05,.018,.008,'#fff0b0',{g:1})}}},
auro:{neck:1.0,leg:1.1,head:.98,col:{'#0f2a3a':'#e8f6ff','#1c4a56':'#a8d8f0','#dff8f0':'#5affc0','#b8f0dc':'#ffd9f4'},eye:{iris:'#ff9ae0'},add(K){const A=['#5affc0','#5ad8ff','#a88cff','#ff9ae0','#ffe08a'];const n0=K.H.length;for(const s of[-1,1])for(const[j,R,y0]of[[0,1.36,1.24],[1,.9,.86]])K.sheet((u,t)=>{const a=(j?-.62:.95)+u*(j?.75:.62),r=.2+t*(R+.2*Math.sin(u*9)),wv=Math.sin(u*11+j)*.08*t;return[s*(.1+Math.cos(a)*r),y0+Math.sin(a)*r,-.42-t*.14+wv]},18,8,.007,[A[3],A[4],A[1],A[0],'#ffffff'],(u,t)=>t>.92?4:Math.min(3,Math.floor((t*.6+u*.4)*4.2)),{sw:(u,t)=>t*.9});for(const h of K.H.slice(n0))h.g=.65;halo(K,[0,1.66,-.32],.98,{G:'#ffe9a0',g:.8,n:16,in1:.9,spike:.22});circleF(K,1.05,'#ff9ae0',{n:12});for(const s of[-1,1])orbR(K,[s*.86,.7,.3],.09,{col:'#ffe9ff',a:A[3],b:A[1]})}},

rein:{neck:.95,leg:1.12,head:.97,col:{'#8e1a26':'#f2f4fa','#5a0e1a':'#7e1422','#dcae48':'#f2c456'},eye:{iris:'#ffd02a'},add(K){const{e,c,path}=K;crown(K,1.33,{r:.262,h:.09,n:11,G:'#f2c456'});
  gtag(K,BACK,()=>{for(const[r,w,q]of[[.86,.016,'#ffd66a'],[.98,.012,'#8fe0ff']])K.v([0,1.02,-.5],[r-w,0],[r+w,0],w*.7,q,{r:[1.45,0,r>.9?.25:-.2],g:1,n:48,s:.2});for(let i=0;i<6;i++){const a=i*1.047,s=Math.sin(a),k=Math.cos(a);if(i%2)flake(K,[s*.86,1.02+k*.86,-.46],.12,'#dff6ff',{w:.012});else star4(K,[s*.86,1.02+k*.86,-.46],.13,.045,.016,'#ffe9a0',{g:.9})}});
  gtag(K,BACK,()=>orbR(K,[.92,1.06,.0],.1));circleF(K,.7,'#8fe0ff')}},
orfe:{neck:.95,leg:1.12,head:.97,col:{'#7e1422':'#f0f0f8','#8a1826':'#f0f0f8','#2c2a34':'#8a6a24','#1c1a24':'#5a4418','#34323e':'#b8902e','#24222c':'#8a6a24'},eye:{iris:'#fff06a'},add(K){halo(K,[0,1.42,-.5],.82,{G:'#ffe08a',g:.7,n:12,in1:.88,spike:.24});wing(K,[.16,.86,-.4],[[-.06,1.24,.1],[-.26,1.2,.1],[-.46,1.06,.095],[-.66,.88,.085]],{cols:ICE,g:.25,n0:1});gtag(K,BACK,()=>orbR(K,[-.72,1.86,-.2],.08,{b:0}));circleF(K,1.0,'#ffd66a',{n:12})}},
sera:{neck:.95,leg:1.12,head:.97,col:{'#1d5a3e':'#f2f4fa','#133c2c':'#c9a24a'},eye:{iris:'#ffe06a'},add(K){wing(K,[.12,1.12,-.44],[[1.46,1.5,.11],[1.34,1.86,.12]],{cols:IRI,fr:'#f4cf66',g:.45,frame:2});halo(K,[0,1.44,-.56],1.0,{G:'#ffe08a',g:.7,n:12,in1:.93,spike:.2});circleF(K,1.02,'#bfe8ff',{n:12});gtag(K,BACK,()=>{for(let i=0;i<7;i++){const a=-1.5+i*.5;K.e([Math.sin(a)*1.0,1.44+Math.cos(a)*1.0,-.5],[.045,.06,.03],['#ff9ac0','#ffd08a','#fff29a','#a8ffc0','#9ae8ff','#b0b8ff','#e8a8ff'][i],{k:.002,g:.8})}})}}};
Object.assign(POSE9,{
rein:{sp:[.16,.24],fz:[.22,-.2],bend:.06,tw:-.28,hy:.1,lean:[.03,.02],leg:1.66,hd:.78},
orfe:{sp:[.02,.03],fz:[.12,-.08],bend:.06,tw:.12,hy:-.04,lean:[0,.02],leg:1.7,hd:.76,up:.16,big:1.02},
sera:{sp:[-.02,.0],fz:[.12,-.06],bend:.05,tw:.1,hy:-.03,lean:[0,.02],leg:1.74,hd:.75,sh:1.02,up:.16},
serad:{sp:[-.02,.0],fz:[.12,-.06],bend:.05,tw:.1,hy:-.03,lean:[0,.05],leg:1.74,hd:.75,sh:1.02,up:.16,big:1.06}});
for(const id of['rein','orfe','sera','serad']){const M0=MODELS[id];MODELS[id]=K=>{const f=M0(K);return K.raw?f:pose9(K,f,POSE9[id])}}
/* ---- 進化後のすがた ----
   進化前の設計図をもとに、背をのばし(leg)、頭の大きさ(head)を変え、色をかえて(col)、新しい部品(add)を足す。neck=頭と体の境目の高さ */
const FORMS={...MYTHFORM,...FORMS5,...FORMS6,...FORMS7,...FORMS8,...FORMS9,...FORMS10,...FORMS11,
/* カグラネ: 3本のしっぽと炎のたてがみで舞う */
cat:{neck:.74,leg:1.3,head:.94,col:{'#fff0d6':'#fff8ea','#e8492f':'#d42c1f'},eye:{st:'cool',iris:'#ff8a1e'},mouth:'fang',add({e,e2,c,c2,p,p2,path}){const R='#ff5a24',Y='#ffc93a',G='#ffe27a';
  for(let i=0;i<11;i++){const a=i/11*6.283,z=Math.cos(a);c([Math.sin(a)*.2,.68,z*.18],[Math.sin(a)*(i%2?.44:.52),.62+(i%2)*.08,z*(i%2?.4:.46)],.11,.015,i%2?Y:R,{k:.04,g:.9,s:[.1,.8]})}
  path([[0,.22,-.3],[0,.3,-.6],[0,.8,-.74],[0,1.2,-.66]],.07,.06,'#fff8ea',{s:.7});e([0,1.28,-.64],[.14,.16,.14],R,{k:.05,g:1,s:.9});c([0,1.34,-.64],[.02,1.72,-.6],.09,.012,Y,{k:.05,g:1,s:[.9,1.4]});
  c2([.33,1.42,0],[.5,1.82,-.06],.09,.012,Y,{k:.05,g:1,s:[.3,1.1]});c([0,1.28,.3],[0,1.56,.36],.055,.012,G,{k:.03,g:1,s:[0,.6]});for(const z of[.27])c2([.2,.14,z-.06],[.34,.26,z-.14],.05,.012,Y,{k:.03,g:1,s:[.1,.8]});e([0,.58,.36],[.085,.085,.05],'#ffd84a',{k:.01,g:.6})}},
/* タキグマ: 雨雲のえりまきと、滝のたてがみを持つ */
bear:{neck:.66,leg:1.34,head:.95,col:{'#4b9df0':'#2f7be0','#dff6ff':'#eefbff'},eye:{st:'cool',iris:'#1f62d8'},add({e,e2,c,c2,p,p2,path}){const W='#ffffff',A='#9fe8ff',N='#1f4f9e';
  for(let i=0;i<12;i++){const a=i/12*6.283;e([Math.sin(a)*.36,.68+Math.sin(i*2.1)*.03,Math.cos(a)*.32],[.14,.115,.13],i%3?W:'#dbe9ff',{k:.05,s:.08})}
  for(const[x,h,r]of[[.0,1.95,.1],[.3,1.74,.075]])(x?c2:c)([x*.7,1.36,-.04],[x*1.4,h,-.1],r,.02,A,{k:.05,s:[.1,.6]});c2([.4,.58,-.06],[.76,.78,-.2],.1,.02,A,{k:.05,s:[.1,.7]});c2([.4,.5,-.08],[.72,.54,-.26],.08,.02,'#5fc0ff',{k:.05,s:[.1,.7]});
  c([0,.3,-.34],[0,.5,-.66],.12,.03,A,{k:.05,s:[.1,.8]});e2([.52,.3,.24],[.145,.145,.145],N,{k:.03});e([0,.66,.4],[.09,.11,.06],'#ffe27a',{k:.01,g:.6})}},
/* ジュカイガメ: 背中の森が山になり、滝が流れる */
turtle:{neck:.3,leg:1.5,head:1.08,col:{'#4f9f4a':'#3a8c46'},eye:{st:'cool',iris:'#3f8f30'},add({e,e2,c,c2,p,p2,path}){const G='#4fae4e',D='#256238',T='#8a5a35',S='#fffdf4';
  c([.02,.78,-.2],[.02,1.5,-.24],.36,.05,'#7d8a78',{k:.1});c([.02,1.36,-.23],[.02,1.52,-.24],.12,.04,S,{k:.02});p([.04,1.02,.06],[.055,.34,.3],'#a8ecff',{w:.02,g:.5});
  for(const[x,z,h,r]of[[.36,.02,1.18,.19],[-.4,-.34,1.28,.2],[.32,-.46,1.2,.18],[-.02,-.58,1.12,.17]]){c([x*.9,.78,z],[x,h,z],.045,.04,T,{k:.04});e([x,h+.1,z],[r,r*.95,r],G,{k:.03,s:.12});e([x+r*.6,h,z+.05],[r*.6,r*.55,r*.6],D,{k:.05,s:.12})}
  c2([.14,1.02,.6],[.3,1.3,.52],.05,.03,T,{k:.03});c2([.24,1.2,.55],[.4,1.24,.56],.03,.018,T,{k:.02});e2([.31,1.32,.52],[.08,.06,.08],G,{k:.02,s:.3});for(const y of[0,1,2])e2([.54,.5+y*.02,.25-y*.32],[.09,.07,.11],'#8fce6a',{k:.03})}},
/* モチヅキ: 三段がさねの体と、星の冠をもつ */
mochi:{neck:.6,leg:1.25,head:.98,col:{'#fff7e8':'#fffdf6','#b98cff':'#9a62f5'},eye:{iris:'#7a3fe0'},add({e,e2,c,c2,p,p2,path}){const W='#fffdf6',B='#9a62f5',Y='#ffd23a';
  e([0,.16,-.04],[.62,.18,.48],W,{k:.05});c2([.33,1.16,-.03],[.5,1.52,-.1],.085,.05,W,{k:.08,s:[.3,.7]});e2([.5,1.52,-.1],[.1,.1,.1],B,{k:.04,s:.7});path([[-.3,.5,.34],[0,.42,.46],[.3,.5,.34]],.045,.045,B,{k:.01});
  for(let i=0;i<5;i++){const a=i/5*6.283+1.571;c([0,1.24,.12],[Math.cos(a)*.18,1.24+Math.sin(a)*.18,.12],.075,.03,Y,{k:.03,g:.6})}for(let i=0;i<9;i++){const a=i/9*6.283;e([Math.sin(a)*.78,.42+Math.sin(a*2)*.08,Math.cos(a)*.72],[.06,.06,.06],i%2?Y:'#ffb3dc',{k:.002,g:.9,s:.4})}
  c([.05,.42,-.6],[.2,.72,-.86],.08,.05,W,{k:.08,s:[.5,.9]});e([.2,.74,-.88],[.12,.12,.12],B,{k:.04,s:.9})}},
/* ゴウカラビ: 炎のマフラーをなびかせる、足わざの達人 */
rabbit:{neck:.9,leg:1.26,head:.9,col:{'#4a2433':'#3a1a2c','#ff6a2b':'#ff5a1e'},eye:{iris:'#ff5a1e'},add({e,e2,c,c2,p,p2,path}){const O='#ff5a1e',Y='#ffcf45',G='#ffb43a';
  for(let i=0;i<9;i++){const a=i/9*6.283;e([Math.sin(a)*.2,.88,Math.cos(a)*.18+.03],[.1,.075,.1],G,{k:.05,g:.4})}path([[.1,.88,-.16],[.3,.96,-.44],[.52,.82,-.62],[.76,.94,-.74]],.1,.025,O,{k:.05,g:.8,s:.9},1);
  c2([.54,1.96,-.22],[.82,2.26,-.38],.09,.012,O,{k:.06,g:1,s:[1,1.6]});c2([.52,1.94,-.2],[.7,2.1,-.3],.05,.01,Y,{k:.01,g:1,s:[1,1.4]});
  for(const[x,y,z,X,Y2,Z]of[[.3,.32,.02,.5,.48,-.16],[.28,.18,0,.46,.3,-.2]])c2([x,y,z],[X,Y2,Z],.075,.012,O,{k:.04,g:1,s:[.2,1]});e2([.39,.5,.23],[.13,.12,.13],O,{k:.03,g:.5});c2([.42,.56,.18],[.56,.78,.08],.06,.012,Y,{k:.03,g:1,s:[.3,1]});c([0,.76,-.4],[0,1.14,-.5],.1,.012,O,{k:.05,g:1,s:[.6,1.2]})}},
/* ウミペラー: 波のマントとサンゴの冠の、海の王さま */
pen:{neck:.74,leg:1.3,head:.92,col:{'#1f8f9c':'#127a94','#125a72':'#0c4664'},eye:{st:'cool',iris:'#0f7a94'},add({e,e2,c,c2,p,p2,path}){const A='#a8f0f6',W='#ffffff',D='#0c4664',C='#ff7f72',Y='#ffd76a';
  for(const[x,h,r]of[[0,1.72,.05],[.13,1.62,.045],[.24,1.5,.038]])(x?c2:c)([x,1.28,.1],[x*1.35,h,.1],r,.028,C,{k:.02});e([0,1.36,.29],[.055,.06,.04],Y,{k:.01,g:.6});
  for(let i=0;i<5;i++){const x=(i-2)*.17;c([x*.7,.74,-.22],[x*1.5,.14,-.52-(2-Math.abs(i-2))*.05],.13,.09,i%2?'#3aa8d0':'#1f86c0',{k:.08,s:[0,.4]});e([x*1.55,.12,-.54-(2-Math.abs(i-2))*.05],[.09,.07,.08],W,{k:.04,s:.4})}
  for(let i=0;i<12;i++){const a=i/12*6.283;e([Math.sin(a)*.33,.7,Math.cos(a)*.3+.02],[.09,.08,.09],i%3?A:W,{k:.02,s:.08})}c2([.54,.44,.05],[.76,.3,.12],.07,.03,D,{k:.05,s:[.4,.7]});p([0,.42,.36],[.05,.05,.1],Y,{g:.5});p([0,.28,.36],[.045,.045,.1],Y,{g:.5})}},
/* アカリダケ: 二段のかさに灯をともす、森の賢者 */
mush:{neck:.62,leg:1.36,head:.96,col:{'#2f9a6a':'#1f7f66','#1c6a58':'#12505a'},eye:{iris:'#1f8f6a'},add({e,e2,c,c2,p,p2,path}){const C='#1f7f66',Y='#ffe27a',S='#c8f29a',D='#12505a';
  e([.04,1.6,-.05],[.4,.17,.38],C,{k:.05});e([.05,1.74,-.06],[.24,.2,.23],C,{k:.1});p([.04,1.52,-.04],[.4,.05,.4],Y,{w:.02,g:.8});c([.08,1.84,-.07],[.3,2.12,-.14],.1,.02,C,{k:.08,s:[.1,.5]});e([.31,2.12,-.14],[.06,.06,.06],Y,{k:.02,g:1,s:.5});
  for(const[x,z]of[[.56,.16],[.5,-.28]]){c2([x,1.0,z],[x,.8,z],.014,.014,D,{k:.004,s:[0,.3]});e2([x,.74,z],[.075,.09,.075],Y,{k:.005,g:1,s:.4})}p([-.12,1.7,.16],[.07,.06,.15],S,{w:.012});p([.2,1.64,.24],[.08,.06,.15],S,{w:.012});
  c([0,.54,0],[0,.12,0],.24,.4,D,{k:.05});for(let i=0;i<9;i++){const a=i/9*6.283;e([Math.sin(a)*.4,.1,Math.cos(a)*.4],[.1,.09,.1],i%2?S:C,{k:.04})}p([0,.34,.38],[.05,.12,.2],Y,{g:.7,w:.02})}},
/* ギンガヒツジ: 星の輪をまとい、銀河の毛をなびかせる */
sheep:{neck:.3,leg:1.45,head:1.1,col:{'#3c3a86':'#2c2670','#6f62c9':'#5a48c8','#f2b75a':'#ffd064'},eye:{st:'cool',iris:'#6a48e8'},add({e,e2,c,c2,p,p2,path}){const Y='#ffe07a',P='#ff9fdc',V='#8f7cf0',H='#ffd064';
  for(let i=0;i<30;i++){const a=i/30*6.283;e([Math.sin(a)*.78,.62+Math.sin(a)*.14,-.08+Math.cos(a)*.78],[.03,.02,.03],i%5?'#c8b8ff':Y,{k:.05,g:.9})}for(let i=0;i<4;i++){const a=i*1.571+.6;e([Math.sin(a)*.78,.62+Math.sin(a)*.14,-.08+Math.cos(a)*.78],[.085,.085,.085],[Y,P,'#8fe8ff',Y][i],{k:.01,g:.9})}
  path([[.24,1.08,.2],[.52,1.26,.06],[.72,1.0,.12],[.56,.74,.34],[.42,.84,.44]],.095,.025,H,{k:.03},1);for(const[x,y,z,r]of[[0,1.2,.12,.17],[-.2,1.14,.1,.14],[.2,1.14,.1,.14],[0,.98,-.12,.2]])e([x,y,z],[r,r*.85,r],V,{k:.05});
  for(let i=0;i<5;i++){const a=i/5*6.283+1.571;c([0,1.36,.24],[Math.cos(a)*.12,1.36+Math.sin(a)*.12,.24],.05,.018,Y,{k:.02,g:1})}path([[0,.66,-.5],[.06,.92,-.78],[-.04,1.2,-.9]],.14,.04,V,{k:.06,s:.8})}},
/* マツリュウ: 祭りの火を8つしたがえる大竜 */
dragon:{neck:.5,leg:1.1,head:1.04,col:{'#d8322c':'#c01f2c','#8c1a2a':'#701028'},eye:{iris:'#ffd02e'},add({e,e2,c,c2,p,p2,path}){const G='#ffc845',O='#ff7a2b',W='#fff3dc',R='#c01f2c';
  path([[.2,1.86,-.03],[.36,2.06,-.08],[.32,2.24,0]],.045,.02,G,{k:.03},1);c2([.38,1.78,-.13],[.62,1.92,-.18],.035,.014,G,{k:.02});for(const[x,y,z,X,Y,Z]of[[0,1.5,-.08,0,1.9,-.5],[.2,1.42,-.1,.46,1.64,-.54],[.26,1.2,-.06,.6,1.22,-.44]])(x?c2:c)([x,y,z],[X,Y,Z],.13,.012,O,{k:.05,g:.9,s:[.1,.9]});
  for(let i=0;i<8;i++){const a=i/8*6.283;e([Math.sin(a)*.86,.8+Math.sin(a*2)*.16,Math.cos(a)*.76],[.075,.085,.075],O,{k:.002,g:1,s:.6});c([Math.sin(a)*.86,.84+Math.sin(a*2)*.16,Math.cos(a)*.76],[Math.sin(a)*.86,1.02+Math.sin(a*2)*.16,Math.cos(a)*.76],.045,.008,G,{k:.03,g:1,s:[.6,1]})}
  path([[.16,1.0,-.1],[.5,1.36,-.4],[.84,1.3,-.56]],.07,.02,G,{k:.04,s:.5},1);c2([.44,1.28,-.34],[.62,.94,-.46],.1,.02,R,{k:.09,s:[.4,.7]});c2([.66,1.32,-.48],[.84,1.0,-.56],.09,.02,R,{k:.09,s:[.5,.8]});e([0,.72,.24],[.1,.1,.05],G,{k:.01,g:.6})}},
/* オオナミクジ: 金の角と4枚のひれを持つ、空の海の主 */
whale:{neck:.4,leg:1.15,head:1.08,col:{'#2b62d9':'#2050c4','#173a94':'#142c7c'},eye:{iris:'#2f8fe8'},add({e,e2,c,c2,p,p2,path}){const A='#7fe3ee',Y='#ffd257',W='#f2fbff',N='#142c7c';
  c([0,1.14,.48],[0,1.52,.94],.085,.012,Y,{k:.03});for(const k of[.25,.5,.72])e([0,1.14+.38*k,.48+.46*k],[.085*(1-k*.7),.03,.085*(1-k*.7)],'#ffb52e',{k:.01});
  path([[.5,.7,-.2],[.86,.86,-.36],[1.14,1.16,-.5]],.12,.03,A,{k:.07,s:.8},1);path([[.44,.6,.14],[.86,.4,.16],[1.2,.62,.02]],.16,.04,N,{k:.08,s:.7},1);path([[0,1.1,.1],[0,1.66,-.08],[0,1.98,.1],[0,1.8,.36]],.2,.045,A,{k:.1,s:.35});e([0,1.76,.4],[.09,.08,.08],W,{k:.03,s:.35});
  c2([.02,1.12,-1.08],[.62,1.5,-1.2],.12,.03,A,{k:.06,s:[.6,1.1]});for(let i=0;i<8;i++){const a=i/8*6.283;e([Math.sin(a)*.94,.34+Math.sin(a*3)*.06,Math.cos(a)*.94-.1],[.05,.05,.05],i%2?A:W,{k:.002,g:.5,s:.5})}p2([.3,1.06,.34],[.1,.035,.2],Y,{r:[0,0,.4],w:.02,g:.4})}},
/* シキモリオウ: 春夏秋冬の角と、葉のマントをまとう王 */
deer:{neck:.3,leg:1.42,head:1.05,col:{'#2d7f63':'#1f6a58','#e9b949':'#f2c64a'},eye:{iris:'#f0a81f'},add({e,e2,c,c2,p,p2,path}){const Y='#f2c64a',C='#fff1d2',L='#8ed35a';
  path([[.5,1.84,.08],[.72,2.1,.02],[.66,2.44,.06]],.045,.025,Y,{k:.03},1);path([[.6,1.68,.05],[.92,1.84,0],[1.06,2.12,.02]],.04,.022,Y,{k:.03},1);const q=[['#ff9fc0',.66,2.46],['#6fcf4a',1.07,2.14]],r=[['#ff8a2e',-.66,2.46],['#dff6ff',-1.07,2.14]];for(const[k,x,y]of[...q,...r])for(let i=0;i<5;i++){const a=i*1.257;e([x+Math.cos(a)*.1,y+Math.sin(a)*.1,.05],[.095,.095,.095],k,{k:.03,g:.25,s:.3})}
  for(let i=0;i<5;i++){const x=(i-2)*.17;c([x*.9,.9,-.12],[x*1.7,.52,-.68],.11,.035,i%2?L:'#4fae5a',{k:.05,s:[.05,.5]})}for(const[x,X,Y2,z]of[[.18,.42,.76,.2],[.1,.26,.62,.38]])c2([x,1.0,z-.02],[X,Y2,z],.13,.02,C,{k:.05,s:[0,.3]});c([0,.94,.36],[0,.5,.5],.14,.02,C,{k:.05,s:[0,.3]});e([0,1.0,.44],[.08,.08,.05],'#ff5a6a',{k:.01,g:.6})}},
/* マンゲツミミ: 満月を背負い、星のリボンをひく */
moon:{neck:.6,leg:1.14,head:1,col:{'#cbb8ff':'#b89cff','#6b4fc4':'#5836c0'},eye:{st:'cool',iris:'#8a3fe8'},mouth:'smile',add({e,e2,c,c2,p,p2,path}){const Y='#ffdf6b',V='#5836c0',L='#b89cff';
  e([0,1.02,-.42],[.78,.78,.1],Y,{k:.02,g:.8});for(const[x,y,r]of[[-.4,1.4,.12],[.46,1.24,.09],[-.5,.86,.08],[.3,1.56,.07]])p([x,y,-.34],[r,r,.06],'#ffc93a',{w:.02,g:.8});
  path([[.7,1.4,-.08],[.92,1.12,-.02],[.86,.8,.06]],.065,.03,L,{k:.05,s:.9},1);e2([.86,.78,.06],[.09,.09,.09],V,{k:.04,s:.9});path([[.14,.5,-.2],[.6,.3,-.46],[1.0,.44,-.5]],.07,.02,V,{k:.05,s:1},1);
  for(const[x,h]of[[0,.24],[.1,.17],[.19,.1]])(x?c2:c)([x,1.18,.12],[x*1.3,1.2+h,.14],.042,.018,Y,{k:.02,g:.8});for(let i=0;i<6;i++){const a=i/6*6.283;e([Math.sin(a)*.86,1.02+Math.cos(a)*.86,-.34],[.05,.05,.04],'#ffffff',{k:.002,g:1,s:.2})}}},
/* ドカガン: 両かたにも火山ができた、たのもしい兄貴分 */
poco:{neck:.5,leg:1.25,head:.96,col:{'#8a6a66':'#6f4f52','#5e444a':'#46303a'},eye:{st:'cool',iris:'#ff6a1a'},mouth:'fang',add({e,e2,c,c2,p,p2,path}){const D='#46303a',L='#ff7a2a',Y='#ffd84a';
  c2([.46,.68,-.04],[.62,.98,-.08],.22,.12,D,{k:.06});e2([.63,1.0,-.08],[.1,.04,.1],L,{k:.02,g:1});c2([.63,1.0,-.08],[.68,1.3,-.1],.08,.012,L,{k:.04,g:1,s:[.2,1.1]});c2([.6,.5,.12],[.78,.3,.26],.15,.2,D,{k:.06});e2([.8,.26,.3],[.21,.2,.21],D,{k:.05});for(const x of[.7,.82,.94])e2([x,.2,.46],[.065,.08,.065],'#6f4f52',{k:.02});
  p2([.8,.3,.46],[.16,.025,.2],L,{g:1,w:.02});c([0,1.3,-.02],[0,1.92,-.06],.18,.015,L,{k:.05,g:1,s:[.2,1.3]});c2([.08,1.3,-.02],[.24,1.66,-.06],.1,.012,Y,{k:.04,g:1,s:[.2,1.2]});for(const y of[.3,.62])c([0,y+.1,-.4],[0,y+.24,-.64],.11,.02,L,{k:.04,g:.8,s:[0,.5]});p2([.28,.36,.36],[.03,.14,.2],Y,{r:[0,0,.6],g:1,w:.02})}},
/* ルリヒメ: 光のベールと長いドレスの歌姫 */
ruri:{neck:.6,leg:1.42,head:.94,col:{'#7a6af0':'#5a5ae8','#c8a8ff':'#b8a0ff'},eye:{iris:'#2f8fe8'},add({e,e2,c,c2,p,p2,path}){const A='#7ff2ff',W='#fbf4ff',K='#ff9fd4',V='#5a5ae8',Y='#ffd76a';
  c([0,.34,0],[0,.08,0],.34,.5,W,{k:.06});for(let i=0;i<14;i++){const a=i/14*6.283;e([Math.sin(a)*.5,.08,Math.cos(a)*.5],[.09,.075,.09],i%2?A:K,{k:.04,g:i%2?.5:0})}for(let i=0;i<9;i++){const a=(i-4)*.32;e([Math.sin(a)*.2,.56-Math.cos(a)*.03,Math.cos(a)*.2],[.032,.032,.032],Y,{k:.004,g:.5})}
  path([[.3,1.0,-.24],[.62,.8,-.36],[.72,.46,-.4],[.98,.3,-.3]],.09,.03,A,{k:.05,g:.4,s:1},1);path([[.2,1.0,-.32],[.36,.7,-.5],[.42,.36,-.54],[.6,.14,-.46]],.09,.03,V,{k:.05,s:1},1);for(const[x,h]of[[0,.32],[.13,.24],[.25,.16]])(x?c2:c)([x,1.42-x*.3,.06],[x*1.35,1.48-x*.2+h,.06],.055,.022,Y,{k:.02});e([0,1.52,.13],[.06,.075,.045],K,{k:.01,g:.9});
  e2([.42,1.24,.06],[.1,.1,.06],K,{k:.03});e2([.42,1.24,.1],[.045,.045,.05],Y,{k:.01})}},
/* コダイジュ: 枝の角と葉のマントをもつ、森の守り神 */
koda:{neck:.6,leg:1.3,head:.95,col:{'#c08a52':'#a8743f','#8a5a35':'#6f4526'},eye:{st:'cool',iris:'#2f8a34'},add({e,e2,c,c2,p,p2,path}){const D='#6f4526',G='#3f9f46',L='#a8e05a',R='#ff5a6a';
  path([[.26,1.12,-.02],[.42,1.4,-.04],[.68,1.5,-.02],[.74,1.76,0]],.07,.035,D,{k:.04},1);c2([.44,1.42,-.04],[.4,1.7,-.02],.045,.025,D,{k:.03});for(const[x,y,r]of[[.74,1.82,.15],[.4,1.76,.13],[.62,1.6,.1]]){e2([x,y,0],[r,r*.8,r],G,{k:.04,s:.25});e2([x+.06,y+.06,.05],[r*.6,r*.5,r*.6],L,{k:.04,s:.25})}e2([.76,1.74,.12],[.05,.05,.05],R,{k:.005,s:.25});
  for(let i=0;i<7;i++){const x=(i-3)*.15;c([x*.9,.68,-.24],[x*1.6,.16,-.52+Math.abs(x)*.3],.12,.035,i%2?L:G,{k:.05,s:[0,.4]})}for(const[x,X,Y,z]of[[.12,.2,.42,.38],[.0,0,.36,.44]])(x?c2:c)([x,.6,z-.04],[X,Y,z],.09,.02,L,{k:.04,s:[0,.3]});path([[.62,.06,.3],[.62,.7,.3],[.6,1.0,.3]],.035,.045,D,{k:.01});e([.6,1.08,.3],[.12,.12,.12],L,{k:.02,g:.6,s:.1})}},
/* ヨルオウジ: 星の杖で夜をやさしく照らす王子 */
yoru:{neck:.66,leg:1.42,head:.92,col:{'#3a3178':'#2c2468','#241c50':'#191340'},eye:{st:'cool',iris:'#8a3fe8'},mouth:'smile',add({e,e2,c,c2,p,p2,path}){const N='#191340',V='#8a6ae8',Y='#ffd84a',W='#f6f0ff';
  path([[.24,.72,-.22],[.62,1.16,-.36],[1.02,1.16,-.42]],.085,.03,N,{k:.05,s:.8},1);for(const[a,b,x,y]of[[.52,1.06,.5,.5],[.74,1.16,.78,.6],[.98,1.14,1.06,.78]])c2([a,b,-.36],[x,y,-.36],.1,.025,V,{k:.1,s:[.6,.9]});
  for(const[x,h]of[[0,.3],[.12,.22],[.22,.13]])(x?c2:c)([x,1.27,.06],[x*1.3,1.31+h,.07],.055,.022,Y,{k:.02,g:.3});e([0,1.34,.14],[.05,.06,.035],'#ff6a94',{k:.01,g:.9});path([[.6,.12,.4],[.6,1.0,.4]],.026,.026,Y,{k:.004});for(let i=0;i<5;i++){const a=i/5*6.283+1.571;c([.6,1.16,.4],[.6+Math.cos(a)*.17,1.16+Math.sin(a)*.17,.4],.07,.025,Y,{k:.03,g:1})}
  for(let i=0;i<9;i++){const a=i/9*6.283;e([Math.sin(a)*.25,.66,Math.cos(a)*.24],[.095,.07,.095],W,{k:.04})}}},
/* ポポロンド: 花の冠と4枚の葉の羽で、島じゅうに春をはこぶ */
popo:{neck:.5,leg:1.6,head:1,col:{'#fffdf2':'#ffffff','#f1ecff':'#ffe3f0'},eye:{iris:'#9a4fe0'},add({e,e2,c,c2,p,p2,path}){const L='#b6ec6a',G='#4fae4a',Y='#ffd84a',P='#ff9fc8',W='#ffffff';
  e2([.62,.86,-.26],[.4,.12,.2],L,{r:[0,.3,.75],k:.03,s:1});e2([.58,.46,-.24],[.32,.09,.16],G,{r:[0,.3,-.1],k:.03,s:1});for(let i=0;i<9;i++){const a=i/9*6.283,x=Math.sin(a)*.34,z=Math.cos(a)*.3;for(let j=0;j<4;j++){const b=j*1.571+a;e([x+Math.cos(b)*.055,1.2,z+Math.sin(b)*.055],[.05,.04,.05],[P,Y,W][i%3],{k:.02})}e([x,1.235,z],[.035,.03,.035],i%3===1?'#ff9a4a':Y,{k:.01,g:.5})}
  for(let i=0;i<10;i++){const a=i/10*6.283;c([Math.sin(a)*.12,.42,Math.cos(a)*.12],[Math.sin(a)*.34,.14,Math.cos(a)*.34],.09,.13,i%2?P:W,{k:.03,s:[0,.3]})}for(let i=0;i<7;i++){const a=i/7*6.283+.45;if(Math.cos(a)>.5)continue;e([Math.sin(a)*.86,.9+Math.sin(a*2)*.24,Math.cos(a)*.8],[.055,.055,.055],W,{k:.002,g:.6,s:1});c([Math.sin(a)*.86,.86+Math.sin(a*2)*.24,Math.cos(a)*.8],[Math.sin(a)*.84,.72+Math.sin(a*2)*.24,Math.cos(a)*.78],.012,.008,'#c8b88a',{k:.004,s:[1,1]})}}}};
/* 進化後の設計図を MODELS に足す。名前は「id+」 */
for(const id in FORMS){const F=FORMS[id];MODELS[id+'+']=K=>{const po=POSE9[id];K.raw=po;let f=MODELS[id](K);for(const q of[...K.S,...K.P])q.col=F.col?.[q.col]||q.col;for(const h of K.H)h.cols=h.cols.map(c=>F.col?.[c]||c);F.add(K);
  if(po){f=pose9(K,f,po);return{...f,eye:{...f.eye,...F.eye},mouth:f.mouth&&{...f.mouth,k:F.mouth||f.mouth.k}}}
  const n=F.neck,lg=F.leg,hd=F.head,k=y=>clamp((y-n+.12)/.24),Y=y=>y<n?y*lg:n*lg+(y-n)*hd,w=p=>{const s=1+(hd-1)*k(p[1]);return[p[0]*s,Y(p[1]),p[2]*s]};
  for(const q of[...K.S,...K.P]){const y=q.c[1],h=1+(hd-1)*k(y);if(q.t===3){q.c=w(q.c);for(const n of['r0','y0','r1','y1','th','R'])q[n]*=h}else if(q.t!==1){const v=1+(Math.min(lg,1.3)-1)*.75*(1-k(y));q.c=w(q.c);q.r=[q.r[0]*h,q.r[1]*(q.rot?h:h*v),q.r[2]*h];q.R=q.t===2?Math.hypot(...q.r)+.02:Math.max(...q.r)}else{q.a=w(q.a);q.b=w(q.b);q.r1*=h;q.r2*=h;q.c=q.a.map((v,i)=>(v+q.b[i])/2);q.R=Math.hypot(...q.a.map((v,i)=>v-q.b[i]))/2+Math.max(q.r1,q.r2)}}
  for(const h of K.H)h.v=h.v.map(w);
  const y=f.eye;return{cell:Math.max(.032,f.cell||0),lock:f.lock&&[Y(f.lock[0]),Y(f.lock[1]),f.lock[2]],eye:y&&{...y,...F.eye,x:y.x*hd,y:Y(y.y),w:y.w*hd,h:y.h*hd*(F.eye?.st==='cool'&&y.st!=='cool'?.92:1),z:(y.z||0)*hd},mouth:f.mouth&&{...f.mouth,k:F.mouth||f.mouth.k,y:Y(f.mouth.y),w:f.mouth.w*hd}}}}
/* ===== リアルな形のキャラの、目など(形は real1.js で作って mdl/ に入っている) ===== */
Object.assign(REALF,{rein:{eye:{st:'real',iris:'#d8901c',lite:'#ffd878',brow:'#8b8f9e',line:'#2a1f24'},mouth:{k:'real',c:'#b06a60'}}});
REALF['rein+']={...REALF.rein,eye:{...REALF.rein.eye,iris:'#f0b020'}};
for(const id in REALF)MODELS[id]=K=>{K.e([0,.9,0],[.2,.6,.2],'#8890a8');return REALF[id]};
Object.assign(REALF,{orfe:{...REALF.rein,eye:{...REALF.rein.eye,iris:'#e8a818',lite:'#ffe89a'}}});REALF['orfe+']=REALF.orfe;for(const id of['orfe','orfe+'])MODELS[id]=()=>REALF[id];
{const f=(iris,lite,c)=>({eye:{st:'real',iris,lite,brow:'#7e8296',line:'#241a24',fem:1},mouth:{k:'real',c,fem:1}});Object.assign(REALF,{sera:f('#e0a020','#fff0a0','#b8505a'),'sera+':f('#f0b020','#fff4b0','#c0585c'),serad:f('#d81828','#ff8a80','#6a1826')});for(const id of['sera','sera+','serad'])MODELS[id]=()=>REALF[id]}
for(const id of['hiro','hiro+','homu','homu+','auro','auro+']){REALF[id]={};MODELS[id]=()=>REALF[id]}
let me,foe,acts=[];
const SIZE=.92,BOSS_SIZE=1.12;
function actor(q,mine){const root=new T.Group(),body=new T.Group(),z=q.boss?BOSS_SIZE:SIZE;creature(q.look||q.id,body);addAura(body,q.look||q.id,q.au??q.totsu);addHaki(body,q.look||q.id);root.add(body);root.scale.setScalar(z);
  root.position.set(mine?-.46:.46,0,mine?1.34:q.boss?-1.2:-1.34);root.rotation.y=mine?Math.PI+.2:.2;arena.add(root);
  if(q.gear)root.add(gearFloat(q.gear,body.userData.top));
  return{id:q.id,look:q.look||q.id,color:TYPES[q.type].color,root,body,z,h:body.userData.top*z,flash:body.userData.flash,home:root.position.clone(),yaw:root.rotation.y,t:Math.random()*6,wink:1+Math.random()*3}}
function cast(a,b){sweep();acts.forEach(x=>arena.remove(x.root));aim();dim(0);bits.length=0;me=actor(a,true);foe=actor(b,false);acts=[me,foe];mateReady(pair&&a===P);ringOn(true,STAGE_K);mapG.visible=false;showMachine()}
/* 1体だけ立たせる(p=地図の上の場所) */
function solo(id,p){sweep();acts.forEach(x=>arena.remove(x.root));aim();dim(0);bits.length=0;me=actor(mine(id),true);foe=null;acts=[me];me.root.position.set(0,0,0);me.yaw=-Math.PI/2+.25;if(p){me.root.position.copy(p).setY(.02);me.root.scale.setScalar(.5);me.yaw=VIEW}ringOn(!p);mapG.visible=!!p;showMachine()}
/* 丸い舞台。戦いの時は k>1 で広げ、まわりの景色も少し大きくして、間を空ける */
const STAGE_K=1.5,LAND_K=1.22,ringOn=(v,k=1)=>{stage.visible=v;stage.scale.set(k,1,k);shade.scale.setScalar(k);world3.scale.setScalar(k>1?LAND_K:1);rings.forEach(o=>{o.visible=v;o.scale.setScalar(k)})};
/* 対戦する場所を決める */
function setField(id){field=id;const f=FIELDS[id];setLand(id);
  $('field').firstElementChild.textContent=`${f.name}: ${f.note}`}
/* ---------- 動き ---------- */
const jobs=new Set();
const tween=(ms,f)=>new Promise(r=>{const j={t:0,ms,f,r};jobs.add(j)});
/* ===== 技の演出 =====
   puff()=光や葉っぱなどの粒を出す  aim()=カメラを寄せる  dim()=まわりを暗くする  MOVEFX=技ごとの動き */
const V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),rnd=(a=1,b=-a)=>b+Math.random()*(a-b),any1=l=>l[Math.random()*l.length|0];
const TILE={glow:0,flame:1,drop:2,leaf:3,star:4,ring:5,smoke:6,slash:7,spark:8,bubble:9,rock:10,petal:11,snow:12,streak:13,plus:14,bolt:15};
/* 粒の絵。16マスに1つずつ描く */
const sheet=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.scale(2,2);const 
  rad=(r,...s)=>{const g=x.createRadialGradient(0,0,0,0,0,r);s.forEach(([p,a])=>g.addColorStop(p,`rgba(255,255,255,${a})`));return g},P=(...p)=>{x.beginPath();p.forEach((q,i)=>i?q.length===2?x.lineTo(...q):x.quadraticCurveTo(...q):x.moveTo(...q));x.closePath();x.fill()};
  [()=>{x.fillStyle=rad(62,[0,1],[.18,.85],[.45,.3],[1,0]);x.fillRect(-64,-64,128,128)},
   ()=>{x.fillStyle=rad(62,[0,1],[.55,1],[1,.8]);P([2,-60],[30,-34,26,-12],[34,-18,34,-34],[56,-4,46,28],[36,58,0,58],[-38,58,-46,26],[-52,2,-34,-24],[-30,-8,-20,-4],[-24,-36,2,-60])},
   ()=>{x.fillStyle='#e4e4e4';P([0,-54],[36,4,36,20],[34,52,0,54],[-34,52,-36,20],[-36,4,0,-54]);x.fillStyle='#fff';x.beginPath();x.ellipse(-14,18,8,16,.3,0,7);x.fill()},
   ()=>{x.fillStyle='#fff';P([0,-58],[42,-14,28,22],[18,46,0,58],[-18,46,-28,22],[-42,-14,0,-58]);x.strokeStyle='#b4b4b4';x.lineWidth=5;x.beginPath();x.moveTo(0,-36);x.lineTo(0,50);for(const y of[-10,12,32]){x.moveTo(0,y);x.lineTo(16,y-13);x.moveTo(0,y);x.lineTo(-16,y-13)}x.stroke()},
   ()=>{x.fillStyle=x.strokeStyle='#fff';x.lineWidth=12;x.lineJoin='round';x.beginPath();for(let i=0;i<10;i++){const r=i%2?24:50,a=i/10*6.283-1.571;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();x.stroke()},
   ()=>{x.fillStyle=rad(62,[0,0],[.68,0],[.8,1],[.88,1],[1,0]);x.fillRect(-64,-64,128,128)},
   ()=>{for(const[a,b,r]of[[-18,12,34],[20,14,32],[0,-14,36],[-26,-10,24],[28,-8,24]]){x.save();x.translate(a,b);x.fillStyle=rad(r,[0,.95],[.6,.75],[1,0]);x.fillRect(-r,-r,r*2,r*2);x.restore()}},
   ()=>{x.fillStyle='#fff';P([-56,26],[-20,-52,56,-26],[-2,-26,-56,26])},
   ()=>{x.fillStyle='#fff';P([0,-62],[6,-6,62,0],[6,6,0,62],[-6,6,-62,0],[-6,-6,0,-62]);x.fillStyle=rad(30,[0,.8],[1,0]);x.fillRect(-64,-64,128,128)},
   ()=>{x.fillStyle='rgba(255,255,255,.28)';x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.arc(0,0,50,0,7);x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.ellipse(-20,-22,12,8,-.7,0,7);x.fill()},
   ()=>{x.fillStyle='#8c8c8c';P([-46,-18],[-16,-50],[30,-44],[52,-4],[34,42],[-14,50],[-50,20]);x.fillStyle='#fff';P([-46,-18],[-16,-50],[30,-44],[4,-10]);x.fillStyle='#c0c0c0';P([4,-10],[30,-44],[52,-4],[34,42])},
   ()=>{x.fillStyle='#fff';P([0,56],[-52,14,-30,-34],[-18,-56,0,-34],[18,-56,30,-34],[52,14,0,56])},
   ()=>{x.strokeStyle='#fff';x.lineWidth=8;x.lineCap='round';for(let i=0;i<6;i++){x.rotate(1.0472);x.beginPath();x.moveTo(0,0);x.lineTo(0,-54);x.moveTo(0,-32);x.lineTo(14,-46);x.moveTo(0,-32);x.lineTo(-14,-46);x.stroke()}},
   ()=>{x.scale(.22,1);x.fillStyle=rad(62,[0,1],[.5,.7],[1,0]);x.fillRect(-300,-64,600,128)},
   ()=>{x.fillStyle='#fff';x.beginPath();x.roundRect?.(-16,-50,32,100,10);x.roundRect?.(-50,-16,100,32,10);x.fill()},
   ()=>{x.fillStyle='#fff';P([12,-60],[-34,10],[-4,6],[-16,60],[36,-14],[6,-10])}
  ].forEach((f,i)=>{x.save();x.beginPath();x.rect(i%4*128,(i>>2)*128,128,128);x.clip();x.translate(i%4*128+64,(i>>2)*128+64);f();x.restore()});return c})();
const PMAX=900,pg=new T.InstancedBufferGeometry(),pa={};pg.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));pg.setIndex([0,1,2,0,2,3]);
for(const[n,s]of[['iPos',3],['iVel',3],['iA',4],['iC',4],['iAdd',1]]){pa[n]=new T.InstancedBufferAttribute(new Float32Array(PMAX*s),s);pa[n].setUsage(T.DynamicDrawUsage);pg.setAttribute(n,pa[n])}pg.instanceCount=0;
/* 粒の絵を、すきとおりのない2色の画像に直す(赤=明るさ、緑=こさ)。うすい所を、そのまま3Dに渡すと、色がざらつくため */
const flat=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,n,n);f(x,n);return c};
const sheetTex=new T.CanvasTexture((()=>{const n=1024,w=document.createElement('canvas');w.width=w.height=n;const y=w.getContext('2d');y.drawImage(sheet,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,n,n);
  const tint=(im,c)=>flat(n,x=>{x.drawImage(im,0,0);x.globalCompositeOperation='multiply';x.fillStyle=c;x.fillRect(0,0,n,n)}),r=tint(sheet,'#f00'),x=r.getContext('2d');x.globalCompositeOperation='lighter';x.drawImage(tint(w,'#0f0'),0,0);return r})());
const cloud=new T.Mesh(pg,new T.ShaderMaterial({uniforms:{map:{value:sheetTex}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  vertexShader:`attribute vec3 iPos,iVel;attribute vec4 iA,iC;attribute float iAdd;varying vec2 u;varying vec4 c;varying float ad;
   void main(){vec4 m=modelViewMatrix*vec4(iPos,1.);vec2 p=position.xy*iA.x;float s=sin(iA.y),k=cos(iA.y);
    if(iA.z>0.){vec2 d=(modelViewMatrix*vec4(iVel,0.)).xy;float l=length(d);d=l>.001?d/l:vec2(0.,1.);p.y*=1.+iA.z*l;p=vec2(d.y,-d.x)*p.x+d*p.y;}else p=vec2(p.x*k-p.y*s,p.x*s+p.y*k);
    m.xyz*=1.-(.2+min(iA.x,3.)*.5)/max(1.5,-m.z);m.xy+=p;gl_Position=projectionMatrix*m;float t=iA.w;u=(vec2(mod(t,4.),3.-floor(t/4.))+position.xy*.97+.5)/4.;c=iC;ad=iAdd;}`,
  fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec4 c;varying float ad;void main(){vec4 t=texture2D(map,u);gl_FragColor=vec4(c.rgb*(t.r*c.a),t.g*c.a*(1.-ad));}`}));
cloud.frustumCulled=false;cloud.renderOrder=9;arena.add(cloud);
const bits=[],rgb={},toRGB=c=>rgb[c]??=hex(c);
/* 粒を出す。at=場所 r=ばらつき v=速さ dir=向き spread=ひろがり size=[はじめ,おわり] life=秒 g=落ちる力 add=1で光る to=集まる先 */
function puff({at,n=8,r=0,tile='glow',col=['#ffffff'],v=0,dir=[0,1,0],spread=1,size=[.3,0],life=.6,g=0,drag=2,add=0,vr=0,rot,stretch=0,to,delay=0,a=1}){
  if(calm)n=Math.ceil(n/3);for(let i=0;i<n&&bits.length<PMAX;i++){let x,y,z;do{x=rnd();y=rnd();z=rnd()}while(x*x+y*y+z*z>1);const s=v*(.5+Math.random()*.7);
    bits.push({x:at.x+x*r,y:at.y+y*r,z:at.z+z*r,vx:(x*spread*1.4+dir[0]*(1-spread))*s,vy:(y*spread*1.4+dir[1]*(1-spread))*s,vz:(z*spread*1.4+dir[2]*(1-spread))*s,t:-delay*Math.random(),L:life*(.7+Math.random()*.6),s0:size[0]*(.7+Math.random()*.6),s1:size[1],ti:TILE[Array.isArray(tile)?any1(tile):tile],c0:toRGB(any1(col)),c1:toRGB(any1(col)),g,drag,add,ro:rot??rnd(3.14),vr:rnd(vr),st:stretch,to,a})}}
function runBits(dt){let n=0;for(let i=bits.length;i--;){const b=bits[i];b.t+=dt;if(b.t>=b.L){bits[i]=bits[bits.length-1];bits.pop();continue}/* 線の粒は puff を通らないので、上限をこえた分はここで描かない(こえると画面が止まる) */if(b.t<0||n>=PMAX)continue;const k=b.t/b.L,d=Math.exp(-b.drag*dt);
    b.vx*=d;b.vy=b.vy*d-b.g*dt;b.vz*=d;if(b.to){const q=dt/Math.max(.02,b.L-b.t)*1.3;b.x+=(b.to.x-b.x)*Math.min(1,q);b.y+=(b.to.y-b.y)*Math.min(1,q);b.z+=(b.to.z-b.z)*Math.min(1,q)}b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(b.g&&b.y<.05){b.y=.05;b.vy*=-.35}b.ro+=b.vr*dt;
    const f=Math.min(1,k*8)*Math.min(1,(1-k)*2.6)*b.a,o=n*4;pa.iPos.setXYZ(n,b.x,b.y,b.z);pa.iVel.setXYZ(n,b.vx,b.vy,b.vz);pa.iA.array.set([b.s0+(b.s1-b.s0)*k,b.ro,b.st,b.ti],o);pa.iC.array.set([b.c0[0]+(b.c1[0]-b.c0[0])*k,b.c0[1]+(b.c1[1]-b.c0[1])*k,b.c0[2]+(b.c1[2]-b.c0[2])*k,f],o);pa.iAdd.setX(n,b.add);n++}
  pg.instanceCount=n;for(const k in pa)pa[k].needsUpdate=true}
const burst=(p,c,n=14)=>{puff({at:p,n,tile:['star','spark'],col:[c,'#fffdf4','#ffe27a'],v:4,size:[.26,.05],life:.8,g:5,drag:1.2,vr:6})};
/* ---- カメラ・光 ---- */
const cam2={p:V3(0,.8,0),t:null,w:0,z:.66};/* kickA=当たった瞬間の寄り lowT=ためる時に、下から見上げる角度 */
let kickA=0,lowT=0,lowV=0,shakeA=0,roll=0,slowT=0,dimT=0,dimV=0;
const aim=(p,z=.66)=>{if(p){cam2.t=p.clone();cam2.z=z;if(cam2.w<.02)cam2.p.copy(p)}else cam2.t=null};
const shake=s=>{if(!calm)shakeA=Math.max(shakeA,s)},stopFor=s=>{if(!calm)slowT=s},dim=(v,c)=>{dimT=v;if(c){dimQuad.material.uniforms.c.value.set(c);shade.material.color.set(c)}};
/* 大技のとき、床も暗くする */
const shade=new T.Mesh(new T.CircleGeometry(2.05,64),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));shade.rotation.x=-Math.PI/2;shade.position.y=.008;arena.add(shade);
function flashScreen(c='#fff',a=.55){const f=$('flash');f.style.background=c;f.animate([{opacity:calm?a*.3:a},{opacity:0}],{duration:320,easing:'ease-out'})}
function runLight(dt){dimV+=(dimT-dimV)*Math.min(1,dt*9);dimQuad.material.uniforms.o.value=dimV;dimQuad.material.uniforms.r.value=cam.aspect;dimQuad.visible=dimV>.01;/* 暗くしない時は、手前のものから先に描く(かくれる背景を計算しないですむ) */{const b=dimQuad.visible;world3.renderOrder=b?-10:10;sky.renderOrder=b?-20:20}shade.material.opacity=dimV*.72;hemi.intensity=1.75*(1-dimV*.5);sun.intensity=2.4*(1-dimV*.45);shakeA*=Math.exp(-dt*7);roll*=Math.exp(-dt*6);kickA*=Math.exp(-dt*(slowT>0?1.5:9));lowV+=((calm?0:lowT)-lowV)*Math.min(1,dt*7);runGhosts(dt);fxLight.intensity*=Math.exp(-dt*(slowT>0?1:6));const w=cam2.t&&!calm?1:0;cam2.w+=(w-cam2.w)*Math.min(1,dt*6);if(cam2.t)cam2.p.lerp(cam2.t,Math.min(1,dt*8))}
/* ---- 光る球・光の柱・ビーム ---- */
const glowMat=(inner,rim,{ai=.9,ar=1,add=0,fade=0,flow=2,p=1.4}={})=>new T.ShaderMaterial({uniforms:{A:{value:new T.Vector3(...hex(inner))},B:{value:new T.Vector3(...hex(rim))},q:{value:new T.Vector4(ai,ar,add,fade)},t:beat,o:{value:1},f:{value:flow},p:{value:p}},transparent:true,depthWrite:false,side:fade?T.DoubleSide:T.FrontSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  vertexShader:'varying vec3 n,v;varying vec2 u;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
  fragmentShader:`uniform vec3 A,B;uniform vec4 q;uniform float t,o,f,p;varying vec3 n,v;varying vec2 u;void main(){float e=pow(1.-abs(dot(normalize(n),normalize(v))),p);
   float w=sin(u.x*18.85+u.y*9.-t*f*4.)*.5+sin(u.x*31.4-u.y*17.-t*f*6.)*.35;float k=smoothstep(.15,.85,e+w*.16);float a=mix(q.x,q.y,k)*o;if(q.w>0.){a*=pow(1.-u.y,q.w)*(.65+.35*sin(u.x*62.8+t*5.))*smoothstep(0.,.04,u.y);}gl_FragColor=vec4(mix(A,B,k)*a,a*(1.-q.z));}`});
const sph=new T.SphereGeometry(1,32,24),tube=new T.CylinderGeometry(1,1,1,40,1,true);
/* temps=演出で一時的に置いたもの。対戦をやめたときは sweep でまとめて片づける */
const temps=new Set(),sweep=()=>{for(const m of temps)arena.remove(m);temps.clear();ghosts.length=0;fxLight.intensity=0;roll=kickA=lowT=0;inkT=0};
const add3=(g,m,p)=>{const o=new T.Mesh(g,m);if(p)o.position.copy(p);o.renderOrder=5;arena.add(o);temps.add(o);return o},drop=(...l)=>l.flat().forEach(m=>{arena.remove(m);temps.delete(m);m.material.uniforms&&m.material.dispose()});
const circleTex=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillRect(0,0,512,512);x.scale(2,2);x.translate(128,128);x.strokeStyle=x.fillStyle='#fff';for(const[r,w]of[[122,5],[104,3],[62,4]]){x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}x.lineWidth=4;for(const o of[0,Math.PI/5]){x.beginPath();for(let i=0;i<=5;i++){const a=i*2*6.283/5+o;x.lineTo(Math.cos(a)*103,Math.sin(a)*103)}x.stroke()}for(let i=0;i<20;i++){x.save();x.rotate(i*.3142);x.fillRect(-3,-118,6,10);x.restore()}return new T.CanvasTexture(c)})();
/* 地面に出る魔法円 */
async function circle(at,c,size=1.1,ms=900){const m=add3(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({alphaMap:circleTex,color:c,transparent:true,depthWrite:false}),V3(at.x,.03,at.z));m.rotation.x=-Math.PI/2;await tween(ms,k=>{m.scale.setScalar(size*Math.min(1,k*5)*(1+k*.08));m.rotation.z=k*1.6;m.material.opacity=Math.min(1,(1-k)*4)});drop(m)}
async function pillar(at,c,w=.8,h=3,ms=800){lit(V3(at.x,.8,at.z),c,10);const m=add3(tube,glowMat('#ffffff',c,{ai:.35,ar:.95,add:.85,fade:1.3}),V3(at.x,h/2,at.z));await tween(ms,k=>{const q=Math.min(1,k*6)*Math.min(1,(1-k)*4);m.scale.set(w*(.4+q*.6),h,w*(.4+q*.6));m.material.uniforms.o.value=q});drop(m)}
/* 技の光で、まわりを照らす */
const lit=(p,c,v=6)=>{fxLight.position.copy(p).add(V3(0,.25,0));fxLight.color.set(c);fxLight.intensity=Math.max(fxLight.intensity,v)};
/* 残像: いまの姿と同じ形を、うすい色で置いて消していく */
const ghosts=[];
function ghost(a,c){if(calm||ghosts.length>9)return;const src=a.body.children.find(o=>o.isMesh);if(!src)return;src.updateWorldMatrix(true,false);const m=add3(src.geometry,new T.MeshBasicMaterial({color:c,transparent:true,opacity:.42,depthWrite:false}));m.matrixAutoUpdate=false;m.matrix.copy(arena.matrixWorld).invert().multiply(src.matrixWorld);m.renderOrder=2;ghosts.push({m,t:0})}
function runGhosts(dt){for(let i=ghosts.length;i--;){const g=ghosts[i];g.t+=dt;g.m.material.opacity=.42*(1-g.t/.32);if(g.t>.32){drop(g.m);g.m.material.dispose();ghosts.splice(i,1)}}}
/* 大技のあとに残る、地面のひび割れ */
const crackTex=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillRect(0,0,512,512);const _=0,r=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})();x.translate(256,256);const g=x.createRadialGradient(0,0,10,0,0,250);g.addColorStop(0,'rgba(255,255,255,.6)');g.addColorStop(.3,'rgba(255,255,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-256,-256,512,512);x.fillStyle='#fff';
  const arm=(a,l,w,X,Y,d)=>{let px=X,py=Y;const L=[[X,Y,w]];for(let i=1;i<=6;i++){a+=(r()-.5)*.75;px+=Math.cos(a)*l/6;py+=Math.sin(a)*l/6;L.push([px,py,w*(1-i/6)]);if(d&&i>1&&r()<.55)arm(a+(r()<.5?-.8:.8),l*.45,w*.55,px,py,d-1)}x.beginPath();L.forEach(([p,q,s],i)=>i?x.lineTo(p+s,q+s*.6):x.moveTo(p,q));L.reverse().forEach(([p,q,s])=>x.lineTo(p-s,q-s*.6));x.fill()};for(let i=0;i<9;i++)arm(i/9*6.283+r()*.3,170+r()*70,8,0,0,2);return new T.CanvasTexture(c)})();
async function crack(at,c,size=1.25){const m=add3(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({alphaMap:crackTex,color:c,transparent:true,depthWrite:false}),V3(at.x,.014,at.z));m.rotation.set(-Math.PI/2,0,rnd(3));m.renderOrder=1;const a=new T.Color(c),b=new T.Color('#1a1020');await tween(1500,k=>{m.scale.setScalar(size*Math.min(1,.4+k*9));m.material.color.lerpColors(a,b,Math.min(1,k*2.2));m.material.opacity=Math.min(1,(1-k)*2.2)*.9});drop(m);m.material.dispose()}
/* ふくらむ光の球と、画面の集中線 */
async function blast(p,c,z=2.2,ms=380){const m=add3(sph,glowMat('#ffffff',c,{ai:.05,ar:.95,add:.9,p:2.4}),p);await tween(ms,k=>{const q=1-(1-k)**3;m.scale.setScalar(.2+q*z);m.material.uniforms.o.value=(1-k)**1.3});drop(m)}
const speedLines=(ms=300)=>{if(!calm)$('lines').animate([{opacity:.85,transform:'scale(1)'},{opacity:.5,transform:'scale(1.12) rotate(3deg)',offset:.5},{opacity:0,transform:'scale(1.3) rotate(5deg)'}],{duration:ms,easing:'ease-out'})};
/* ---- 属性ごとの色と粒 ---- */
const THEME={fire:{col:['#fff3a0','#ffb42e','#ff6a1e','#e2321c'],tile:'flame',c:'#ff6a1e',lite:'#ffd84a',dark:'#5a1408',add:.55},water:{col:['#ffffff','#a8ecff','#4aa8ff','#2463d6'],tile:'drop',c:'#3a94ff',lite:'#b8f2ff',dark:'#0c2a63',add:0},
  leaf:{col:['#e9ff9a','#8fe04a','#3fae4a','#17803d'],tile:'leaf',c:'#4cc04a',lite:'#e4ff8a',dark:'#0d3a24',add:0},plain:{col:['#ffffff','#ffe27a','#ff9fd0','#b79cff'],tile:'star',c:'#a98cff',lite:'#fff0a8',dark:'#2a1c52',add:0}};
const mid=a=>a.root.position.clone().add(V3(0,a.h*.48,0)),foot=a=>V3(a.root.position.x,.05,a.root.position.z),toward=(a,b)=>b.home.clone().sub(a.home).normalize();
/* 当たった瞬間: ひかり、輪、すじ、一瞬の停止 */
function impact(b,th,strong,blocked){const p=mid(b),z=Math.max(1,b.h/1.7);if(blocked){puff({at:p,n:1,tile:'ring',col:['#fffdf4'],size:[.4,2.2],life:.35,drag:0});puff({at:p,n:10,tile:'spark',col:['#ffffff','#bfe8ff'],v:3,size:[.3,0],life:.4});shake(.03);if(b.sh)b.sh.material.uniforms.o.value=2.2;return}
  puff({at:p,n:2,tile:'glow',col:['#ffffff',th.lite],size:[(strong?2.3:1.6)*z,.3],life:.2,add:1,drag:0});puff({at:p,n:1,tile:'spark',col:['#ffffff'],size:[(strong?2.3:1.7)*z,.4],life:.24,rot:.5,add:.6});puff({at:p,n:1,tile:'ring',col:[th.lite],size:[.5,(strong?4:2.6)*z],life:.42,drag:0,add:.15});
  puff({at:p,n:strong?20:10,tile:'streak',col:['#ffffff',th.lite,th.c],v:strong?8:6,size:[.3,.05],life:.34,stretch:.5,drag:3,add:.7});puff({at:p,n:strong?20:9,r:.2,tile:th.tile,col:th.col,v:strong?4.4:3.2,size:[strong?.36:.28,.04],life:.75,g:th.tile==='flame'?-1.5:4,vr:6,add:th.add});
  puff({at:foot(b),n:strong?8:4,r:.4,tile:'smoke',col:['#fffdf4','#e8ddc4'],v:1.6,dir:[0,.4,0],size:[.3,.8],life:.6,a:.7});b.flash.value=1;lit(p,th.lite,strong?16:8);shake(strong?.15:.05);stopFor(strong?.14:.055);kickA=calm?0:strong?.17:.05;if(strong){ink(th.lite);flashScreen(th.lite,.45);speedLines(360);blast(p,th.lite,2.1*z);crack(foot(b),th.lite,1.2*z);roll=calm?0:(Math.random()<.5?-1:1)*.055;
    puff({at:p,n:1,tile:'streak',col:['#ffffff'],size:[4.4*z,1],life:.26,rot:1.2,drag:0,add:.9});puff({at:foot(b),n:20,r:.8,tile:['glow',th.tile],col:th.col,v:1.1,dir:[0,1,0],spread:.3,size:[.17,.03],life:1.5,drag:.4,add:.6,delay:.4,vr:3})}}
/* 大きな技が当たった一瞬だけ、画面を1色にして、2体を黒い影で見せる(漫画の「決めごま」) */
let inkT=0,inkC='#ffffff';const ink=c=>{if(!calm){inkT=.085;inkC=c}};
function runInk(real){if(inkT<=0)return;inkT-=real;const on=inkT>0,u=dimQuad.material.uniforms;if(on){dimQuad.visible=true;u.o.value=1.08;u.c.value.set(inkC);world3.renderOrder=-10;sky.renderOrder=-20}else u.c.value.set(shade.material.color);for(const a of acts)a.flash.value=on?-1:.9}
/* 力をためる */
async function gather(a,th,big){const p=mid(a);aim(p,big?.6:.78);if(big)speedLines(620);if(big){circle(foot(a),th.lite,1.05,1000);lowT=1}let n=0;/* ため: 体をひねって後ろへ引く → 打ち出しで前へふる */nudge(a,-.26,big?.42:.22,-.07,big?600:240);await tween(big?620:260,k=>{a.body.scale.set(1+k*.05,1-k*.07,1+k*.05);if(big&&k>.55)a.body.position.x=Math.sin(k*140)*.012*k;lit(p,th.lite,k*(big?9:4));if(++n%2)return;for(let i=0;i<(big?3:1);i++){const t=Math.random()*6.28,s=V3(p.x+Math.cos(t)*1.3,p.y+rnd(.8),p.z+Math.sin(t)*1.3);puff({at:s,n:1,tile:[th.tile,'glow'],col:th.col,size:[.24,.06],life:.36,to:p,add:.5,vr:5})}});a.body.scale.set(1,1,1);a.body.position.x=0;lowT=0;if(big)kickA=calm?0:-.1;nudge(a,.42,-.3,.09,big?300:170);puff({at:p,n:1,tile:'ring',col:[th.lite],size:[.3,2.2],life:.3,add:.5,drag:0})}
const spring=(a,k)=>{a.body.scale.set(1-Math.sin(k*9)*.1*(1-k),1+Math.sin(k*9)*.14*(1-k),1)};
/* 飛んでいく弾。trail(場所,向き)で1こまごとに粒を出す */
async function fly(a,b,{n=1,ms=520,gap=.12,arc=.5,side=.4,size=.4,trail,hit}){const A=mid(a),B=mid(b),o=Array.from({length:n},(_,i)=>({d:i*gap/Math.max(1,n*gap+.6),s:(i%2?1:-1)*side*(.4+Math.random()*.6),y:rnd(.25),x:rnd(.25),h:0})),span=1-(n-1)*(o[1]?.d||0),q=V3(),r=toward(a,b),s=V3(r.z,0,-r.x);aim(A.clone().lerp(B,.55),.86);
  await tween(ms*(1+(n-1)*gap*1.6),k=>{spring(a,k);for(const e of o){const t=(k-e.d)/span;if(t<0||t>1){if(t>1&&!e.h){e.h=1;hit?.(B)}continue}q.lerpVectors(A,B,t);const w=Math.sin(t*Math.PI);q.y+=w*arc+e.y*t;q.addScaledVector(s,w*e.s+e.x*t);trail(q,size,t)}})}
const MESH={ice:new T.OctahedronGeometry(1,0),rock:new T.IcosahedronGeometry(1,0),spike:(()=>{const g=new T.ConeGeometry(.2,1,9,8);g.translate(0,.5,0);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+p.getY(i)**2*.28);g.computeVertexNormals();return g})(),
  wave:(()=>{const s=new T.Shape();s.moveTo(-1,0);s.bezierCurveTo(-.55,.1,-.35,1.05,.1,1.3);s.bezierCurveTo(.5,1.5,.85,1.15,.78,.82);s.bezierCurveTo(.68,1.05,.35,1.02,.32,.66);s.bezierCurveTo(.3,.3,.45,.05,.6,0);const g=new T.ExtrudeGeometry(s,{depth:1.9,bevelSize:.12,bevelThickness:.25,bevelSegments:5,curveSegments:14});g.translate(0,0,-.95);return g})()};
const gem=(c,e='#000000',o=.9)=>new T.MeshPhongMaterial({color:c,emissive:e,flatShading:true,transparent:o<1,opacity:o,shininess:90});
/* 地面から生えるもの: ice / spike */
async function grow(b,geo,m,{n=8,r=.75,h=1.3,w=1,ms=520,line:ed,out=.35}){const z=Math.max(1,b.h/1.7);r*=z;h*=z;w*=z;const l=Array.from({length:n},(_,i)=>{const t=i/n*6.283+rnd(.2),o=add3(geo,m,V3(b.home.x+Math.sin(t)*r,0,b.home.z+Math.cos(t)*r));if(ed)o.add(new T.Mesh(geo,line));o.castShadow=true;o.rotation.set(Math.cos(t)*out,-t,-Math.sin(t)*out);o.userData={h:h*(.7+Math.random()*.6),d:Math.random()*.35};return o});
  await tween(ms,k=>l.forEach(o=>{const q=clamp((k-o.userData.d)/.5),s=q<1?1-(1-q)**3*(1+Math.sin(q*6)*.2):1;o.scale.set(w*(.4+s*.6),Math.max(.01,o.userData.h*s),w*(.4+s*.6))}));return l}
const sink=(l,ms=260)=>tween(ms,k=>l.forEach(o=>o.scale.multiplyScalar(1-k*.35))).then(()=>drop(l));
const trails={fire:(p,s)=>{lit(p,'#ff9a3a',7);puff({at:p,n:1,tile:'glow',col:['#ffd84a'],size:[s*2,s],life:.12,add:1});puff({at:p,n:2,r:s*.25,tile:'flame',col:THEME.fire.col,size:[s,.05],life:.34,v:.5,add:.55,vr:3})},
  water:(p,s)=>{lit(p,'#6fd0ff',5);puff({at:p,n:1,tile:'bubble',col:['#d6f6ff','#8fd8ff'],size:[s*1.5,s*1.4],life:.09});puff({at:p,n:1,r:s*.3,tile:['drop','bubble'],col:THEME.water.col,size:[s*.5,.04],life:.4,v:.7,g:2})},
  leaf:(p,s)=>{lit(p,'#b8f06a',5);puff({at:p,n:1,r:s*.3,tile:'leaf',col:THEME.leaf.col,size:[s,.08],life:.4,v:.6,vr:9});puff({at:p,n:1,tile:'glow',col:['#d8ff7a'],size:[s*1.3,.1],life:.16,add:.8})},
  plain:(p,s)=>{lit(p,'#ffe9a0',6);puff({at:p,n:1,tile:'star',col:['#fff6c0','#ffe27a'],size:[s*1.4,s],life:.1,rot:p.y*9});puff({at:p,n:2,r:s*.3,tile:'spark',col:THEME.plain.col,size:[s*.8,.02],life:.42,v:.5,add:.4})}};
/* たいあたり系 */
async function ram(a,b,th,{back=.3,jump=.45,tr,ms=190}={}){const to=b.home.clone().lerp(a.home,.32),s=a.home.clone().addScaledVector(toward(a,b),-back);aim(mid(a),.72);/* 後ろへ引いて、低くかまえる */nudge(a,-.1,.3,-.2,290);await tween(290,k=>{const q=1-(1-k)**3;a.root.position.lerpVectors(a.home,s,q);a.body.rotation.x=-.2*q});nudge(a,.3,-.2,.16,ms);aim(mid(b),.7);
  puff({at:foot(a),n:7,r:.2,tile:'smoke',col:['#fffdf4','#eadfc6'],v:1.4,size:[.3,.7],life:.5,a:.8});await tween(ms,k=>{const q=k*k;a.root.position.lerpVectors(s,to,q);a.root.position.y=Math.sin(k*Math.PI)*jump;a.body.rotation.x=.3*k;const p=mid(a);if((k*7|0)!==((k-.09)*7|0))ghost(a,th.c);lit(p,th.lite,4);puff({at:p,n:2,r:.3,tile:'streak',col:['#ffffff',th.lite],v:.1,size:[.3,.1],life:.2,a:.8,rot:1.5});tr?.(p)});a.body.rotation.x=0}
const slash=(b,c,r=0)=>puff({at:mid(b),n:1,tile:'slash',col:[c],size:[2.2,2.7],life:.22,rot:r,drag:0,add:.4});
const FX={
  lunge:(a,b,th)=>ram(a,b,th),
  async shots(a,b,th,big){await gather(a,th,big);await fly(a,b,{n:big?6:3,size:big?.46:.36,trail:trails[th.k],hit:p=>puff({at:p,n:5,tile:th.tile,col:th.col,v:2.4,size:[.24,0],life:.4,add:th.add})})},
  async rain(a,b,th,big){await gather(a,th,big);await starfall(b,big?9:5,(p,s)=>trails[th.k](p,s),.42)},
  async beam(a,b,th,big){await gather(a,th,big);await ray(a,b,th,big?.42:.26,big?760:480)},
  async wave(a,b,th){await gather(a,th,true);await surf(a,b,1)},
  async quake(a,b,th,big){await stomp(a,b,th);const l=await grow(b,MESH.spike,mat(th.c),{n:8,line:1,h:big?1.6:1.1});sink(l)},
  async aura(a,b,th){await glory(a,th,{})}};
async function starfall(b,n,tr,size,o={}){const B=foot(b);aim(mid(b),.8);const l=Array.from({length:n},(_,i)=>({x:rnd(.75),z:rnd(.6),d:i/n*.55,h:0}));const q=V3();await tween(o.ms||780,k=>{for(const e of l){const t=(k-e.d)/.45;if(t<0)continue;if(t>=1){if(!e.h){e.h=1;const p=V3(B.x+e.x,.1,B.z+e.z);puff({at:p,n:1,tile:'ring',col:['#fff6c0'],size:[.2,1.2],life:.3,drag:0,add:.4});puff({at:p,n:5,tile:['spark','smoke'],col:['#ffffff','#ffe27a'],v:2.2,dir:[0,1,0],spread:.6,size:[.26,.05],life:.4,g:3});shake(o.shake||.035);o.hit?.(p)}continue}
    q.set(B.x+e.x+(1-t)*1.7,3.7*(1-t)+.1,B.z+e.z-(1-t)*.6);puff({at:q,n:1,tile:'streak',col:['#ffffff',o.c||'#ffe27a'],v:0,size:[size*.9,.1],life:.2,rot:-.5,add:.8});tr(q,size)}})}
async function ray(a,b,th,w,ms,o={}){const A=o.from||mid(a),B=mid(b),d=B.clone().sub(A),L=d.length(),u=d.clone().normalize(),r=add3(tube,glowMat('#ffffff',o.c||th.c,{ai:1,ar:.9,flow:4})),h=add3(tube,glowMat(th.lite,th.c,{ai:.12,ar:.55,add:.9,flow:3}));for(const m of[r,h])m.quaternion.setFromUnitVectors(V3(0,1,0),u);const cap=add3(sph,glowMat('#ffffff',th.lite,{ai:1,ar:.7}),A),end=add3(sph,glowMat('#ffffff',th.lite,{ai:1,ar:.6}),B);
  aim(A.clone().lerp(B,.6),.8);const s=V3(u.z,0,-u.x),up=V3(0,1,0);await tween(ms,k=>{const q=clamp(k*5),f=w*clamp((1-k)*6)*(1+Math.sin(k*70)*.08),e=A.clone().addScaledVector(d,q);for(const[m,z]of[[r,1],[h,1.9]]){m.position.copy(A).add(e).multiplyScalar(.5);m.scale.set(f*z,L*q+.01,f*z)}cap.scale.setScalar(f*1.5);end.position.copy(e);end.scale.setScalar(f*1.7);
    for(let i=0;i<2;i++){const t=Math.random()*q,g=t*9+k*20+i*3.14,p=A.clone().addScaledVector(d,t).addScaledVector(s,Math.cos(g)*w*1.7).addScaledVector(up,Math.sin(g)*w*1.7);puff({at:p,n:1,tile:o.tile||th.tile,col:th.col,size:[.26,.03],life:.35,v:.3,add:th.add,vr:5})}
    lit(q>=1?B:A,th.lite,11);if(q>=1){shake(.05);puff({at:B,n:2,tile:['streak',th.tile],col:th.col,v:5,size:[.22,.03],life:.35,stretch:.3,add:.6})}});drop(r,h,cap,end)}
async function surf(a,b,s){const r=toward(a,b),m=add3(MESH.wave,mat('#3f97f2')),f=add3(MESH.wave,mat('#8fd4ff'));m.add(new T.Mesh(MESH.wave,line));for(const o of[m,f])o.rotation.y=Math.atan2(-r.z,r.x);const foam=Array.from({length:9},(_,i)=>{const o=add3(ball,mat(i%3?'#ffffff':'#d9f6ff'));o.add(new T.Mesh(ball,line));o.userData={z:(i/8-.5)*2.3,s:.17+(i*7%4)*.035};return o});aim(mid(b),.95);
  await tween(860,k=>{const h=Math.sin(Math.min(1,k*1.35)*Math.PI*.5)*(k>.85?(1-k)/.15:1)*s,p=a.home.clone().addScaledVector(r,-.2+k*(a.home.distanceTo(b.home)+.25));m.position.copy(p);m.scale.set(s*.8,Math.max(.01,h*1.15),s);f.position.copy(p).addScaledVector(r,.07);f.position.y=h*.09;f.scale.set(s*.74,Math.max(.01,h*1.1),s*.82);foam.forEach((o,i)=>{const q=o.userData;o.position.set(p.x+r.x*.42*s-r.z*q.z*s,h*1.42+Math.sin(k*26+i*1.7)*.06,p.z+r.z*.42*s+r.x*q.z*s);o.scale.setScalar(Math.max(.01,q.s*s*Math.min(1,h*1.6)))});for(let i=0;i<4;i++){const z=rnd(1);puff({at:V3(p.x+r.x*.5-r.z*z,h*1.35,p.z+r.z*.5+r.x*z),n:1,tile:['bubble','drop','glow'],col:['#ffffff','#c8f4ff','#7cc8ff'],v:1.6,dir:[r.x,.8,r.z],spread:.5,size:[.24,.05],life:.5,g:3})}shake(.03)});drop(m,f,foam)}
async function stomp(a,b,th){aim(mid(a),.74);await tween(360,k=>{a.root.position.y=Math.sin(k*Math.PI)*1.1;a.body.rotation.x=-.15*Math.sin(k*3.14)});a.root.position.y=0;a.body.rotation.x=0;shake(.12);puff({at:foot(a),n:1,tile:'ring',col:['#fffdf4'],size:[.5,3],life:.4,drag:0});puff({at:foot(a),n:12,r:.3,tile:['smoke','rock'],col:['#fffdf4','#cbb48c'],v:2.4,dir:[0,.6,0],size:[.3,.3],life:.6,g:3});aim(mid(b),.76);
  const A=foot(a),B=foot(b);await tween(200,k=>{const p=A.clone().lerp(B,k);puff({at:p,n:3,r:.15,tile:['rock',th.tile],col:th.col,v:2,dir:[0,1,0],spread:.4,size:[.26,.06],life:.5,g:6,vr:6})})}
/* 光の柱につつまれる(回復・強化) */
async function glory(a,th,{tile=th.tile,col=th.col,c=th.lite,w=.95,h=2.8,ms=850,rise=1,n=2}){aim(mid(a),.7);circle(foot(a),c,1.1,ms);pillar(foot(a),c,w,h,ms);const p=foot(a);let i=0;await tween(ms,k=>{a.body.scale.setScalar(1+Math.sin(k*Math.PI)*.07);for(let j=0;j<n;j++){const t=i++*.7+k*5;puff({at:V3(p.x+Math.cos(t)*w*.9,rise>0?.1+k*.8:2.2,p.z+Math.sin(t)*w*.9),n:1,tile,col,v:rise*2.2,dir:[0,1,0],spread:.12,size:[.3,.08],life:.7,drag:.5,add:.25,vr:3})}});a.body.scale.set(1,1,1)}
const PH=THEME;
/* 技1つずつの特別な動き。ここに無い技は上の FX を使います */
/* 煙の色。紫煙ガシャと技ガシャ第二弾で使う */
const SMOKE=['#efe6ff','#b48cff','#7a5ac0','#5a4a78'],ASH=['#e8e4e8','#a8a4ac','#6a6670'],SOOT=['#08040c','#2a1028','#1a0a14'];
const veil=(p,n,col=SMOKE,z=1,v=1.2)=>puff({at:p,n,r:.3*z,tile:'smoke',col,v,dir:[0,.6,0],spread:.7,size:[.45*z,1.1*z],life:.8,a:.75,vr:1.5});
const MOVEFX={
  /* 紫煙ガシャのキャラの技 */
  async haikiba(a,b,th){await gather(a,th,true);await ram(a,b,{...th,lite:'#ffb87a',c:'#a8a4ac'},{jump:.2,tr:p=>{veil(p,1,ASH,.6);puff({at:p,n:1,tile:'spark',col:['#ff7a2a'],size:[.2,.02],life:.4,add:.8})}});for(let i=0;i<3;i++){for(const d of[-.22,0,.22])slash(b,i===1?'#ffffff':'#ff8a3a',i*1.25-.9+d);puff({at:mid(b),n:9,tile:['petal','spark'],col:['#e8e4e8','#ff7a2a','#ffc04a'],v:4.5,size:[.2,.04],life:.6,g:2,vr:6});shake(.06);await wait(115)}},
  async kagaribi(a,b,th){await gather(a,th);const B=foot(b);await starfall(b,8,(p,s)=>{puff({at:p,n:1,tile:'streak',col:['#f0d49a'],size:[s*1.6,s],life:.08,rot:.3});puff({at:p,n:2,r:.05,tile:'flame',col:th.col,size:[s,.05],life:.3,v:.6,add:.6})},.4,{hit:p=>puff({at:p,n:5,tile:'flame',col:th.col,v:2.6,dir:[0,1,0],spread:.4,size:[.45,.05],life:.5,add:.5})});circle(B,'#ff8a3a',1.1,500);await pillar(B,'#ffb02e',.8,3,420)},
  async oborobi(a,b,th){const C=['#e6ecf8','#aab8ea','#7ff0ff','#b48cff'];await gather(a,{...th,col:C},true);const B=foot(b),n=calm?3:7;let last=-1;aim(mid(b),.6);await tween(900,k=>{for(let i=0;i<n;i++){const t=i*6.283/n+k*5,r=1.5*(1-k*.75),p=V3(B.x+Math.cos(t)*r,.35+Math.sin(k*9+i)*.25+k*.7,B.z+Math.sin(t)*r);puff({at:p,n:1,tile:'flame',col:['#ffffff','#7ff0ff','#6a8aff'],size:[.42,.1],life:.22,add:.7});if((k*20|0)!==last)veil(p,1,C,.6,.3)}last=k*20|0;lit(mid(b),'#7ff0ff',k*9)});flashScreen('#d8f4ff',.4);puff({at:mid(b),n:24,tile:['flame','smoke'],col:C,v:4.5,size:[.6,.1],life:.7,add:.3})},
  async raika(a,b,th){/* 火打ちの火花が2回はじけ、3回めに大きく燃えあがる */aim(mid(a),.6);for(let i=0;i<3;i++){se(i<2?'tap':'charge');puff({at:mid(a),n:i<2?10:26,tile:['spark','streak'],col:['#ffffff','#ffd84a','#ff8a1e'],v:4,size:[.26,.03],life:.35,add:.9,stretch:.3});lit(mid(a),'#ffd84a',i<2?8:14);await wait(i<2?170:120)}await gather(a,th,true);await ray(a,b,{...th,lite:'#6ad0ff'},.4,520);const B=foot(b);for(let i=0;i<5;i++)pillar(V3(B.x+Math.cos(i*1.257)*.7,0,B.z+Math.sin(i*1.257)*.7),i%2?'#ffd84a':'#ff5a1e',.3,3.4,520);blast(mid(b),'#ff8a1e',2.6,460);puff({at:mid(b),n:36,tile:['flame','spark'],col:th.col,v:6.5,size:[.7,.06],life:.8,add:.5,vr:4});shake(.14);await pillar(B,'#ffb02e',1,4.2,480)},
  async shienso(a,b,th){const C={...th,col:SMOKE,lite:'#d8b0ff',c:'#9a5af0',tile:'smoke',dark:'#160a30'};dim(.95,C.dark);await gather(a,C,true);for(let i=0;i<3;i++)veil(mid(a),6);a.root.visible=false;try{const r=toward(a,b),s=V3(r.z,0,-r.x),M=mid(b);await wait(260);aim(M,.8);/* 煙の中から、赤い火の線だけが走る */for(let i=0;i<4;i++){const w=[1,-1,.6,-.6][i],p=M.clone().addScaledVector(s,w*1.7).add(V3(0,rnd(.5),0)),q=M.clone().addScaledVector(s,-w*1.7).add(V3(0,rnd(.5),0));await tween(80,k=>{const t=p.clone().lerp(q,k);puff({at:t,n:2,r:.03,tile:'glow',col:['#ffffff','#ff5a1a'],size:[.34,.05],life:.4,add:.9});veil(t,1,SMOKE,.5,.3)});slash(b,i%2?'#ffffff':'#d8b0ff',i*1.1-.8);shake(.05);se('hit');await wait(60)}await wait(200);a.root.position.copy(b.home.clone().addScaledVector(r,.9));a.root.visible=true;ghost(a,'#b48cff');se('big');flashScreen('#d8b0ff',.7);for(let i=0;i<5;i++)slash(b,['#ffffff','#ff6ad8','#d8b0ff','#ff5a1a','#ffffff'][i],i*.63);blast(M,'#9a5af0',2.8,480);veil(M,18,SMOKE,1.5,4);shake(.18);await wait(220)}finally{a.root.visible=true;a.root.position.copy(a.home)}},
  async okibuki(a,b,th){const C={...th,col:['#fff0a0','#ff8a1a','#e83a10','#3a1a18']};await gather(a,C,true);veil(mid(a),8,SOOT,1);await ray(a,b,C,.62,900);const B=foot(b);crack(B,'#ff6a1a',2);for(let i=0;i<4;i++)puff({at:V3(B.x+rnd(.9),.1,B.z+rnd(.8)),n:8,tile:['rock','flame'],col:['#2a1a1c','#ff6a1a','#ffc23a'],v:5,dir:[0,1,0],spread:.35,size:[.42,.06],life:.9,g:4,vr:6});flashScreen('#ff7a2a',.6);shake(.18);await pillar(B,'#ff5a1a',1.3,4.8,620);veil(mid(b),10,SOOT,1.3,2)},
  async kaijin(a,b,th){const C={...th,col:['#ffffff','#ffc84a','#ff5a1a','#c8c4c8'],lite:'#ffe08a',c:'#ff7a1e',dark:'#1a1210'};dim(.95,C.dark);await gather(a,C,true);hakiBurst(foot(a),1);await wait(260);const B=foot(b),z=Math.max(1,b.h/1.7);aim(mid(b),.95);circle(B,'#ffc84a',1.7,2200);/* 先が燃える白い槍が、輪になって浮かび、いっせいに落ちる */
    const wm=new T.MeshBasicMaterial({color:'#f8f4f0'}),em=glowMat('#fff0c0','#ff4a10',{ai:1,ar:1,add:.6}),geo=new T.CylinderGeometry(.055,.055,1.1,10),l=Array.from({length:8},(_,i)=>{const t=i*.785,m=add3(geo,wm,V3(B.x+Math.cos(t)*1.1*z,2.7,B.z+Math.sin(t)*1.1*z)),h=new T.Mesh(sph,em);h.scale.set(.085,.16,.085);h.position.y=-.6;m.add(h);m.userData.t=t;return m});
    await tween(760,k=>l.forEach(m=>{const t=m.userData.t+k*2.4,r=1.1*z;m.position.set(B.x+Math.cos(t)*r,2.7+Math.sin(k*6+t)*.06,B.z+Math.sin(t)*r);m.scale.setScalar(Math.min(1,k*3));m.rotation.set(Math.sin(t)*-.25,0,Math.cos(t)*.25);if(Math.random()<.4)puff({at:m.position.clone().add(V3(0,-.6,0)),n:1,tile:'smoke',col:ASH,v:.5,size:[.2,.5],life:.7,a:.5});lit(V3(B.x,2,B.z),'#ff8a3a',k*9)}));
    await tween(260,k=>l.forEach(m=>{const q=k*k;m.position.x+=(B.x-m.position.x)*q*.25;m.position.z+=(B.z-m.position.z)*q*.25;m.position.y=2.7-q*2.1;puff({at:m.position,n:1,tile:'flame',col:C.col,size:[.4,.05],life:.25,add:.6})}));drop(l);wm.dispose();em.dispose();geo.dispose();se('big');flashScreen('#ffe08a',.8);crack(B,'#ff6a1a',2.1*z);for(let i=0;i<3;i++)blast(mid(b),['#ffc84a','#ff5a1a','#ffffff'][i],2.4*z+i*.7,460+i*130);puff({at:mid(b),n:56,tile:['flame','petal','spark'],col:C.col,v:7.5,size:[.55,.06],life:1.1,g:1,vr:6,add:.35});shake(.24);await pillar(B,'#ffb03a',1.4*z,5,640)},
  /* 幻: 光が消え、黒い煙の柱から赤い雷が落ちつづける */
  async sekirai(a,b,th){const C={...th,col:['#ff1e3a','#ff8a5a','#2a1028','#ffffff'],lite:'#ff5a6a',c:'#ff1e3a',tile:'smoke',dark:'#050006'},B=foot(b),z=Math.max(1,b.h/1.7),M=mid(b);dim(1,C.dark);await gather(a,C,true);hakiBurst(foot(a),2);await wait(320);aim(M.clone().add(V3(0,.45,0)),1.12);circle(B,'#ff1e3a',1.8,2600);se('charge');
    let n=0;await tween(1300,k=>{for(let i=0;i<3;i++){const t=k*13+i*2.09,r=(1.55-k*.7)*z,y=(k*2.9+i*.25)%2.9;puff({at:V3(B.x+Math.cos(t)*r,y,B.z+Math.sin(t)*r),n:1,tile:'smoke',col:SOOT,size:[.8,1.5],life:.8,v:.5,a:.85,vr:2})}puff({at:V3(B.x+rnd(1.3),.1,B.z+rnd(1.1)),n:1,tile:'spark',col:['#ff1e3a','#ff8a5a'],v:3,dir:[0,1,0],spread:.05,size:[.26,.02],life:.7,add:.9});if((k*11|0)>n){n=k*11|0;const p=V3(B.x+rnd(.9),.05,B.z+rnd(.8));zap(V3(p.x+rnd(.5),3.6,p.z),p,'#ff1e3a',9);puff({at:p,n:7,tile:'spark',col:['#ffffff','#ff1e3a'],v:4,dir:[0,1,0],spread:.5,size:[.3,.02],life:.35,add:.9});lit(p,'#ff2a4a',14);shake(.05+k*.06);beep(140+n*22,.09,60,'sawtooth')}});
    se('hush');dim(1,'#000000');await wait(230);se('myth');flashScreen('#ff1e3a',.95);for(let i=0;i<9;i++){const t=i*.7;zap(V3(B.x+Math.cos(t)*.4,4,B.z+Math.sin(t)*.4),V3(B.x+Math.cos(t)*.9,.05,B.z+Math.sin(t)*.8),i%3?'#ff1e3a':'#ffffff',10)}crack(B,'#ff1e3a',2.3*z);for(let i=0;i<3;i++)blast(M,['#ffffff','#ff1e3a','#5a1430'][i],2.8*z+i*.9,440+i*170);puff({at:M,n:34,tile:'smoke',col:SOOT,v:6.5,size:[.9,1.9],life:1.2,a:.8,vr:2});puff({at:M,n:50,tile:['spark','streak','flame'],col:C.col,v:9,size:[.5,.05],life:.9,add:.6,vr:5});shake(.3);await pillar(B,'#ff1e3a',1.6*z,5.4,760)},
  /* 技ガシャ第二弾 */
  async shed(a,b,th){await glory(a,th,{});ghost(a,'#e9ff9a');puff({at:mid(a),n:18,r:.4,tile:'petal',col:['#e8ffc8','#ffffff','#b8e08a'],v:3,size:[.26,.1],life:.9,g:2,vr:5})},
  async sting(a,b,th){await gather(a,th);await fly(a,b,{n:6,ms:360,gap:.1,arc:.15,side:.35,size:.3,trail:(p,s)=>{puff({at:p,n:1,tile:'spark',col:['#f0ffc0','#b06af0'],size:[s*1.5,s*.4],life:.12,add:.5});puff({at:p,n:1,tile:'drop',col:['#b06af0','#8fe04a'],size:[s*.5,.03],life:.35,v:.4,g:2})},hit:p=>{puff({at:p,n:7,tile:['spark','drop'],col:['#b06af0','#e9ff9a'],v:3.4,size:[.24,.03],life:.4,g:3});shake(.03)}})},
  async rinka(a,b,th){await gather(a,th);await fly(a,b,{n:4,ms:600,gap:.16,arc:.7,side:.7,size:.4,trail:(p,s)=>{lit(p,'#6ae8ff',6);puff({at:p,n:1,tile:'glow',col:['#dffcff'],size:[s*1.6,s],life:.1,add:1});puff({at:p,n:2,r:.05,tile:'flame',col:['#aef6ff','#4ab8ff','#6a6aff'],size:[s,.05],life:.34,v:.5,add:.6,vr:3})},hit:p=>puff({at:p,n:12,tile:'flame',col:['#aef6ff','#4ab8ff','#ff8a3a'],v:3.2,size:[.45,.05],life:.5,add:.5})})},
  async kemuri(a,b,th){await gather(a,th);await fly(a,b,{n:1,ms:460,arc:1.1,side:0,size:.4,trail:(p,s)=>{puff({at:p,n:1,tile:'rock',col:['#4a4258'],size:[s*1.2,s],life:.08,vr:9});veil(p,1,SMOKE,.4,.2)},hit:p=>{veil(p,20,SMOKE,1.3,3.4);shake(.06);se('hit')}})},
  async dokuga(a,b,th){await gather(a,th,true);const M=mid(b),z=Math.max(1,b.h/1.7);await ram(a,b,th,{jump:.15,tr:p=>puff({at:p,n:2,r:.2,tile:['drop','smoke'],col:['#b06af0','#8fe04a','#3a1a5a'],size:[.4,.1],life:.4})});const g=glowMat('#ffffff','#b06af0',{ai:.8,ar:1,add:.35}),U=V3(1,0,0).applyQuaternion(cam.quaternion),l=[-.32,.32,-.24,.24].map((x,i)=>{const o=add3(MESH.spike,g);o.userData={x:x*z,s:i<2?1:-1,h:i<2?1.3:.8};return o}),put=k=>l.forEach(o=>{const{x,s,h}=o.userData;o.position.copy(M).addScaledVector(U,x);o.position.y=M.y+s*(1.3-k*1.25)*z;o.rotation.set(0,Math.atan2(-U.z,U.x),s>0?Math.PI:0);o.scale.set(1.3*z,h*z,1.3*z)});await tween(170,k=>put(k*k));se('big');shake(.13);flashScreen('#c88aff',.4);puff({at:M,n:26,tile:['drop','bubble'],col:['#b06af0','#d8a8ff','#8fe04a'],v:5,size:[.34,.05],life:.8,g:4});await tween(240,k=>{put(1);l.forEach(o=>o.scale.multiplyScalar(1-k*.7))});drop(l)},
  async kokaku(a,b,th){await glory(a,{...th,col:['#ffcf3a','#8a94b8','#ffffff'],lite:'#ffe27a'},{});const g=gem('#3a4468','#2a1a08',.95),l=Array.from({length:6},(_,i)=>{const o=add3(MESH.ice,g);o.userData.t=i*1.047;return o}),p=mid(a);await tween(520,k=>l.forEach(o=>{const t=o.userData.t+k*2,r=1.5-k*.75;o.position.set(p.x+Math.cos(t)*r,p.y,p.z+Math.sin(t)*r);o.scale.set(.3,.42,.1);o.rotation.y=-t+1.571}));se('guard');puff({at:p,n:1,tile:'ring',col:['#ffe27a'],size:[.5,3],life:.4,drag:0,add:.4});puff({at:p,n:16,tile:'spark',col:['#ffffff','#ffcf3a'],v:4,size:[.3,.03],life:.4,add:.7});shake(.05);await sink(l,200);g.dispose()},
  async enmaku(a,b,th){se('hush');const p=mid(a);await tween(720,k=>{for(let i=0;i<2;i++){const t=k*14+i*3.14;veil(V3(p.x+Math.cos(t)*(1.2-k*.6),.15+k*1.7,p.z+Math.sin(t)*(1.2-k*.6)),1,SMOKE,.8,.3)}if(Math.random()<.3)puff({at:p,n:1,r:.7,tile:'spark',col:['#ff8a3a','#ffd84a'],v:1,size:[.16,.02],life:.6,add:.9});lit(p,'#b48cff',k*7)});ghost(a,'#b48cff');puff({at:p,n:1,tile:'ring',col:['#d8b0ff'],size:[.4,3.2],life:.45,drag:0,add:.3})},
  async kagura(a,b,th){await gather(a,th,true);const B=foot(b);await starfall(b,11,(p,s)=>{puff({at:p,n:1,tile:'petal',col:ASH,size:[s*.6,s*.3],life:.4,vr:6});puff({at:p,n:1,tile:'flame',col:th.col,size:[s,.06],life:.26,add:.6})},.44,{ms:1000,hit:p=>{puff({at:p,n:6,tile:['petal','flame'],col:['#e8e4e8','#ff8a3a','#ffd84a'],v:3.6,dir:[0,1,0],spread:.5,size:[.3,.05],life:.7,g:1,vr:6})}});veil(V3(B.x,.5,B.z),12,ASH,1.2,2.4);await pillar(B,'#ff8a3a',1,3.8,460)},
  async chugun(a,b,th){await gather(a,th,true);se('charge');await fly(a,b,{n:16,ms:760,gap:.09,arc:.5,side:1.3,size:.34,trail:(p,s)=>{puff({at:p,n:1,tile:'rock',col:['#1f2a3a','#2f5a3a','#f0b83a'],size:[s,s*.8],life:.07,rot:p.x*4});puff({at:p,n:1,tile:'glow',col:['#d8ff7a','#ffcf3a'],size:[s*.7,.04],life:.24,add:.8})},hit:p=>{slash(b,any1(['#e9ffb0','#ffcf3a','#ffffff']),rnd(3));puff({at:p,n:3,tile:['spark','rock'],col:['#ffcf3a','#8fe04a'],v:4,size:[.24,.04],life:.35});shake(.035)}});crack(foot(b),'#ffcf3a',1.4);blast(mid(b),'#8fe04a',2.4,420);shake(.13)},
  async suiryu(a,b,th){await gather(a,th,true);const B=foot(b),A=foot(a),M=mid(b);surf(a,b,.9);/* 水の龍が、らせんを描いてかみつく */aim(M,.95);await tween(900,k=>{for(let i=0;i<9;i++){const q=Math.max(0,k-i*.028),t=q*9,p=A.clone().lerp(B,Math.min(1,q*1.25)),r=.75*(1-q*.4);puff({at:V3(p.x+Math.cos(t)*r,.5+q*1.9+Math.sin(t)*.3,p.z+Math.sin(t)*r),n:1,tile:i?['drop','bubble']:'glow',col:i?th.col:['#ffffff'],size:[i?.62-i*.035:.95,.08],life:.24,v:.4,add:i?0:.6})}lit(M,'#6fd8ff',k*9)});flashScreen('#a8ecff',.6);for(const s of[-1,1])slash(b,'#ffffff',s*.7);puff({at:M,n:46,tile:['drop','bubble','streak'],col:th.col,v:7.5,size:[.5,.06],life:.9,g:4});blast(M,'#4aa8ff',2.8,480);shake(.17);await pillar(B,'#6fd8ff',1.2,4.4,560)},
  async okibaku(a,b,th){await gather(a,th,true);const B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7),core=add3(sph,glowMat('#fff6d0','#ff4a10',{ai:1,ar:1,flow:3}),M.clone());aim(M,.9);circle(B,'#ff6a1a',1.6,1300);/* 残り火が集まって小さくなり、はじける */await tween(900,k=>{const q=1.2-k*.95;core.scale.setScalar((.2+q*.35*(1+Math.sin(k*50)*.1*k))*z);for(let i=0;i<3;i++){const t=Math.random()*6.283,r=1.7;puff({at:V3(M.x+Math.cos(t)*r,M.y+rnd(1),M.z+Math.sin(t)*r),n:1,tile:['spark','flame'],col:th.col,size:[.3,.04],life:.32,to:M,add:.7})}lit(M,'#ff7a2a',k*14);shake(.01+k*.05)});drop(core);await wait(90);se('big');flashScreen('#fff0c0',.95);for(let i=0;i<4;i++)blast(M,['#ffffff','#ffc23a','#ff6a1a','#b8260e'][i],2.2*z+i*.8,380+i*130);crack(B,'#ff6a1a',2.1*z);puff({at:M,n:70,tile:['flame','rock','spark'],col:[...th.col,'#2a1a1c'],v:9,size:[.65,.06],life:1,g:2,vr:7,add:.35});veil(M,12,SOOT,1.5,3.5);shake(.26);await wait(260)},
  /* 極: 白い煙の龍が、天へのぼってから落ちてくる */
  async enryu(a,b,th){const C={...th,col:['#ffffff','#d8d0f0','#9a8ac8'],lite:'#efe6ff',c:'#b48cff',dark:'#120a24'};dim(.95,C.dark);await gather(a,C,true);const A=foot(a),B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(V3((A.x+B.x)/2,1.7,(A.z+B.z)/2),1.25);
    const head=(p,d)=>{puff({at:p,n:1,tile:'glow',col:['#ffffff'],size:[1.1,.7],life:.1,add:.7});for(const s of[-1,1]){const e=p.clone().addScaledVector(d,.2);e.y+=.1;e.x+=s*.12*-d.z;e.z+=s*.12*d.x;puff({at:e,n:1,tile:'spark',col:['#ff4a2a'],size:[.3,.2],life:.09,add:1})}},path=k=>{const t=k*13;return k<.55?V3(A.x+Math.cos(t)*.8*(1-k),.3+k*6.2,A.z+Math.sin(t)*.8*(1-k)):(()=>{const q=(k-.55)/.45;return V3(A.x+(B.x-A.x)*q+Math.sin(q*9)*.4*(1-q),3.7*(1-q*q)+M.y*q*q+Math.sin(q*3.14)*.7,A.z+(B.z-A.z)*q+Math.cos(q*9)*.4*(1-q))})()};
    let pk=0;await tween(1500,k=>{for(let i=0;i<4;i++){const q=pk+(k-pk)*i/4,p=path(q);puff({at:p,n:1,r:.05,tile:'smoke',col:C.col,size:[.85*z,.35],life:.75,v:.15,a:.95,vr:1});if(i%2)puff({at:p,n:1,r:.25,tile:'streak',col:['#ffffff','#b48cff'],size:[.4,.05],life:.3,v:1,stretch:.3,add:.6})}const p=path(k),d=p.clone().sub(path(Math.max(0,k-.02))).normalize();head(p,d);lit(p,'#d8c8ff',9);if(k>.55&&pk<=.55)se('roar');pk=k});
    se('big');flashScreen('#ffffff',.9);crack(B,'#d8b0ff',2.2*z);for(let i=0;i<3;i++)blast(M,['#ffffff','#b48cff','#ff6a3a'][i],2.6*z+i*.8,430+i*150);veil(M,26,C.col,1.7,5.5);puff({at:M,n:34,tile:['spark','streak'],col:['#ffffff','#ff6a3a','#b48cff'],v:8.5,size:[.45,.04],life:.8,add:.7});shake(.26);await pillar(B,'#efe6ff',1.4*z,5.2,680)},
  /* 幻: 火がすべて消えたあと、黒い炎の花が開く */
  async kokuen(a,b,th){const K=['#0a0206','#3a0614','#ff2a1a','#ff8a2a'],C={...th,col:K,lite:'#ff5a3a',c:'#ff2a1a',dark:'#040002'},B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);dim(1,C.dark);await gather(a,C,true);se('hush');aim(M,1.05);
    await tween(800,k=>{for(let i=0;i<2;i++){const t=Math.random()*6.283,r=2.2*(1-k*.5);puff({at:V3(B.x+Math.cos(t)*r,Math.random()*2.4,B.z+Math.sin(t)*r),n:1,tile:['spark','flame'],col:['#ff8a2a','#ff2a1a'],size:[.26,.02],life:.5,to:M,add:.8})}veil(V3(B.x+rnd(1.2),.1,B.z+rnd(1)),1,SOOT,1,.4)});
    const petals=Array.from({length:12},(_,i)=>{const m=add3(MESH.spike,i%2?glowMat('#2a0008','#ff2a1a',{ai:1,ar:1,add:.1}):glowMat('#000000','#ff8a2a',{ai:1,ar:.9,add:0}),V3(B.x,.05,B.z));m.userData.t=i*.5236;return m}),put=(o,k)=>petals.forEach((m,i)=>{const q=(i%2?1:.72)*k*z,t=m.userData.t+o*.5;m.scale.set(1.9*q,(2.5-o*.5)*q,1.9*q);m.rotation.set(Math.cos(t)*o*1.15,-t,-Math.sin(t)*o*1.15);});
    se('charge');circle(B,'#ff2a1a',1.9,1600);await tween(620,k=>{put(.08,1-(1-k)**3);lit(M,'#ff3a1a',k*12);shake(.02+k*.04)});await wait(130);se('myth');flashScreen('#ff2a0a',.9);for(let i=0;i<3;i++)blast(M,['#ffffff','#ff5a1a','#5a0a14'][i],2.8*z+i*.9,430+i*170);crack(B,'#ff2a1a',2.4*z);puff({at:M,n:60,tile:['flame','petal','spark'],col:[...K,'#ffffff'],v:8.5,size:[.75,.06],life:1.2,vr:6,add:.25});pillar(B,'#ff2a1a',1.7*z,5.4,900);for(let i=0;i<7;i++){const t=i*.9;zap(V3(B.x+Math.cos(t)*.5,4,B.z+Math.sin(t)*.5),V3(B.x+Math.cos(t)*1.3,.05,B.z+Math.sin(t)*1.1),i%3?'#ff2a1a':'#ff8a2a',9)}puff({at:V3(B.x,.3,B.z),n:26,r:.7,tile:'flame',col:['#ff2a1a','#ff8a2a','#1a0206'],v:5,dir:[0,1,0],spread:.25,size:[1.3,.1],life:1,add:.25,vr:2});veil(M,16,SOOT,1.8,5);shake(.32);await tween(620,k=>{put(.08+(1-(1-k)**3)*.95,1);lit(M,'#ff4a1a',14*(1-k));puff({at:V3(B.x+rnd(1.4),.1,B.z+rnd(1.2)),n:1,tile:'flame',col:['#ff2a1a','#0a0206'],v:3,dir:[0,1,0],spread:.08,size:[.6,.06],life:.7,add:.3})});await tween(260,k=>petals.forEach(m=>m.scale.multiplyScalar(1-k*.35)));drop(petals)},
  /* 爬虫類ガシャの技 */
  async hinoto(a,b,th){await gather(a,th,true);await ram(a,b,th,{tr:p=>trails.fire(p,.4)});for(let i=0;i<3;i++){slash(b,['#ffd84a','#ff6a1e','#fff3a0'][i],i*1.1-.7);slash(b,'#ffffff',i*1.1-.6);puff({at:mid(b),n:14,tile:['flame','spark'],col:th.col,v:5,size:[.45,.05],life:.5,add:.5,vr:5});lit(mid(b),'#ff9a3a',12);shake(.06);await wait(120)}},
  async doku(a,b,th){await gather(a,th);await fly(a,b,{n:4,ms:560,gap:.16,arc:.8,side:.5,size:.44,trail:(p,s)=>{lit(p,'#b07aff',6);puff({at:p,n:1,tile:'bubble',col:['#d8a8ff','#8fd8ff'],size:[s*1.6,s*1.3],life:.1});puff({at:p,n:2,r:s*.3,tile:['drop','bubble'],col:['#a04af0','#d88aff','#4aa8ff'],size:[s*.6,.04],life:.45,v:.6,g:2})},hit:p=>{puff({at:p,n:16,tile:['bubble','drop','bolt'],col:['#a04af0','#d88aff','#8fd8ff'],v:3.4,size:[.34,.05],life:.6,g:3,vr:4});shake(.05)}})},
  async taiga(a,b,th){await gather(a,th,true);const B=foot(b);surf(a,b,1.15);await wait(560);let i=0;await tween(700,k=>{for(let j=0;j<4;j++){const t=i++*.6+k*8,r=1.2-k*.3;puff({at:V3(B.x+Math.cos(t)*r,.1+k*2.6,B.z+Math.sin(t)*r),n:1,tile:any1(['drop','bubble','streak']),col:th.col,v:2.4,dir:[-Math.sin(t),.5,Math.cos(t)],spread:.15,size:[.42,.08],life:.6,stretch:.3})}lit(mid(b),'#8ff0dc',9);shake(.03)});pillar(B,'#6fd8ff',1.1,3.6,520)},
  async kakure(a,b,th){await gather(a,th);const p0=a.home.clone(),r=toward(a,b),s=V3(r.z,0,-r.x);puff({at:mid(a),n:26,r:.3,tile:['leaf','smoke'],col:['#8fe04a','#3fae4a','#5a3a8a'],v:3,size:[.5,.1],life:.6,vr:7});a.root.visible=false;try{await wait(170);aim(mid(b),.8);for(let i=0;i<3;i++){const q=b.home.clone().addScaledVector(s,[1,-1,0][i]*.95).addScaledVector(r,[-.3,.2,-.8][i]);a.root.position.copy(q);a.root.visible=true;ghost(a,'#8ff06a');puff({at:mid(a),n:8,tile:'leaf',col:th.col,v:2.4,size:[.34,.08],life:.4,vr:8});slash(b,i%2?'#c8a8ff':'#e9ffb0',i*1.3-.9);puff({at:mid(b),n:1,tile:'streak',col:['#ffffff'],size:[3.4,.8],life:.2,rot:i*1.2-.6,drag:0,add:.9});shake(.06);await wait(110);a.root.visible=false;await wait(50)}}finally{a.root.visible=true;a.root.position.copy(p0)}},
  async guren(a,b,th){await gather(a,th,true);const B=foot(b),z=Math.max(1,b.h/1.7);aim(mid(b),.84);circle(B,'#ff7a1e',1.4,1700);let i=0;await tween(980,k=>{for(let j=0;j<5;j++){const t=k*15+j*.16,R=(1.25-k*.45)*z,y=.1+k*2.5-j*.07;puff({at:V3(B.x+Math.cos(t)*R,y,B.z+Math.sin(t)*R),n:1,tile:j?'flame':'glow',col:j?th.col:['#fff3a0'],size:[j?.62:.9,.1],life:.5,v:.4,add:.5,vr:3})}lit(V3(B.x,1.2,B.z),'#ff8a3a',6+k*8);if(i++%5===0)shake(.03+k*.05)});flashScreen('#ff9a3a',.5);for(let n=0;n<4;n++)pillar(V3(B.x+Math.cos(n*1.57)*.7,0,B.z+Math.sin(n*1.57)*.7),'#ff5a1e',.3,3.8,560);puff({at:mid(b),n:46,tile:['flame','spark'],col:th.col,v:7,size:[.7,.06],life:.8,add:.4,vr:5});blast(mid(b),'#ff6a1e',2.8*z,520);shake(.18);await pillar(B,'#ffb02e',1.1*z,4.6,620)},
  async ikkaku(a,b,th){const t2={...PH.plain,k:'plain',lite:'#ffe27a',col:['#ffffff','#ffcf3a','#8a94b8','#ff9a2e']};await gather(a,t2,true);puff({at:foot(a),n:18,r:.5,tile:['rock','bolt'],col:['#ffcf3a','#5a6688'],v:3,dir:[0,1,0],size:[.32,.08],life:.6,g:4,vr:5});speedLines(520);await ram(a,b,t2,{back:.6,jump:.06,ms:170,tr:p=>puff({at:p,n:3,r:.25,tile:['streak','bolt'],col:t2.col,size:[.6,.1],life:.28,add:.5})});const p=mid(b),r=toward(a,b);flashScreen('#ffe27a',.6);for(let i=0;i<3;i++)puff({at:p.clone().addScaledVector(r,i*.35),n:1,tile:'ring',col:['#ffffff','#ffcf3a'],size:[.4,3-i*.6],life:.4+i*.08,drag:0,add:.6});puff({at:p,n:34,tile:['streak','spark'],col:t2.col,v:9,dir:[r.x,.1,r.z],spread:.35,size:[.5,.05],life:.5,stretch:.4,add:.6});crack(foot(b),'#ffcf3a',1.6);shake(.2);await wait(240)},
  async agito(a,b,th){await gather(a,{...th,lite:'#d8ff8a'},true);const B=foot(b),z=Math.max(1,b.h/1.7),M=mid(b);aim(M,.95);circle(B,'#8ff0a8',1.5,1700);const g1=glowMat('#eaffc8','#2fd07a',{ai:.75,ar:1,add:.35}),l=[];for(const s of[1,-1])for(let i=0;i<7;i++){const o=add3(MESH.spike,g1);o.userData={s,x:(i-3)*.3*z,h:(i%2?.55:.95)*z*(1.15-Math.abs(i-3)*.09)};l.push(o)}const U=V3(1,0,0).applyQuaternion(cam.quaternion),put=k=>{for(const o of l){const{s,x,h}=o.userData;o.position.copy(M).addScaledVector(U,x);o.position.y=M.y+s*(1.65-k*1.62)*z+(s>0?.1:-.1);o.position.y-=Math.abs(x)*.22*s;o.rotation.set(0,Math.atan2(-U.z,U.x),s>0?Math.PI:0);o.scale.set(1.15*z,h,1.15*z)}};
    await tween(560,k=>{put(0);for(const o of l)o.scale.multiplyScalar(Math.min(1,k*2.2));lit(M,'#8ff0a8',4+k*8);shake(.02+k*.03);puff({at:V3(B.x+rnd(1.4),.1,B.z+rnd(1.2)),n:2,tile:['leaf','rock'],col:['#8ff0a8','#ffc83a','#5fcc6a'],v:2.6,dir:[0,1,0],spread:.2,size:[.36,.08],life:.7,vr:5})});await tween(130,k=>put(k*k));flashScreen('#d8ff8a',.75);se('big');shake(.24);speedLines(420);blast(M,'#2fd07a',3*z,520);crack(B,'#8ff0a8',1.8*z);puff({at:M,n:50,tile:['leaf','spark','rock'],col:['#eaffc8','#8ff0a8','#ffc83a'],v:8,size:[.5,.06],life:.9,vr:6,add:.2});await tween(300,k=>{put(1);for(const o of l)o.scale.multiplyScalar(1-k*.6)});drop(l)},
  /* 幻: 八つの雲がひらき、日輪が降りて、五つの首の光が落ちる */
  async yakumo(a,b,th){const C=['#ffffff','#ffcf3a','#ff7a3a','#ff4a3a','#b48cff'];await gather(a,{...th,col:C,lite:'#ffe9a0'},true);const B=foot(b),z=Math.max(1,b.h/1.7),Q=V3(B.x,2.15*z,B.z);aim(mid(b).add(V3(0,.55,0)),1.2);se('charge');
    const sun=add3(sph,glowMat('#fffbe0','#ff7a1e',{ai:1,ar:1,flow:2}),Q),ring=[1.15,1.5].map((s,i)=>{const m=add3(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({alphaMap:circleTex,color:i?'#ff5a3a':'#ffcf3a',transparent:true,depthWrite:false,blending:T.AdditiveBlending}),Q);m.userData.z=s*z;return m});
    await tween(1150,k=>{const o=Math.min(1,k*1.4);sun.scale.setScalar(.02+.5*o*z);ring.forEach((m,i)=>{m.quaternion.copy(cam.quaternion);m.rotateZ((i?-1:1)*k*3);m.scale.setScalar(m.userData.z*o);m.material.opacity=o*.9});for(let i=0;i<2;i++){const t=(Math.random()*8|0)*.785+k,r=(.5+k*1.9)*z;puff({at:V3(Q.x+Math.cos(t)*r,Q.y+Math.sin(t*2)*.12,Q.z+Math.sin(t)*r),n:1,tile:'smoke',col:['#fff6ea','#ffc8a0','#b48cff'],size:[.95,1.3],life:.55,v:.3,a:.8})}lit(Q,'#ffb04a',k*12)});
    for(let i=0;i<5;i++){const t=i*1.257+.4,p=V3(B.x+Math.cos(t)*.62*z,0,B.z+Math.sin(t)*.55*z);let h=0;await tween(150,k=>{const y=Q.y*(1-k*k);puff({at:V3(p.x+(Q.x-p.x)*(1-k)+Math.sin(k*12)*.14,y,p.z),n:3,r:.06,tile:['flame','glow','spark'],col:C,size:[.62,.08],life:.32,add:.55})});pillar(p,C[1+i%4],.34,3.6,460);puff({at:p,n:14,tile:['flame','star','spark'],col:C,v:6,dir:[0,1,0],spread:.5,size:[.5,.06],life:.6,add:.4,vr:5});shake(.1);beep(260+i*90,.14,700,'triangle')}
    speedLines(500);await tween(240,k=>{sun.position.y=Q.y+(mid(b).y-Q.y)*k*k;for(const m of ring){m.position.copy(sun.position);m.scale.setScalar(m.userData.z*(1-k*.7))}sun.scale.setScalar(.52*z*(1+k*.5))});drop(sun,ring);flashScreen('#fff0c8',.95);se('big');shake(.28);crack(B,'#ff8a3a',2*z);for(let i=0;i<4;i++)blast(mid(b),C[1+i%4],2+i*.9,420+i*150);puff({at:mid(b),n:80,tile:['flame','star','spark','streak'],col:C,v:9,size:[.6,.06],life:1.1,vr:6,add:.4,drag:1.5,g:1});await pillar(B,'#ffb03a',1.6*z,5.4,760)},
  /* 幻の技: 空に3枚の魔法陣がひらき、大きな星が落ちてくる */
  async zenith(a,b,th){const t2={...PH.plain,k:'plain',lite:'#ffe9ad'},C=['#ffffff','#ffe27a','#ff9f6a','#ff9fe0','#b48cff'];await gather(a,t2,true);const B=foot(b),z=Math.max(1,b.h/1.7);aim(mid(b).add(V3(0,.9,0)),1.35);
    const rs=[0,1,2].map(i=>{const m=add3(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({alphaMap:circleTex,color:['#ffcf3a','#ff9fe0','#8ff4ff'][i],transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}),V3(B.x,1.9+i*.62,B.z));m.rotation.x=-Math.PI/2;return m});flashScreen('#ffe9ad',.4);se('charge');
    await tween(1000,k=>rs.forEach((m,i)=>{const s=clamp(k*3-i*.6);m.scale.setScalar((1.1+i*.42)*s);m.rotation.z=(i%2?-1:1)*k*4;m.material.opacity=s;if(Math.random()<.5)puff({at:V3(B.x+rnd(1.6),m.position.y,B.z+rnd(1.6)),n:1,tile:'spark',col:C,size:[.3,0],life:.5,add:.8,v:.6});lit(V3(B.x,2,B.z),'#ffcf7a',k*9)}));
    const core=add3(sph,glowMat('#fffbe0','#ffb03a',{ai:1,ar:1,flow:1.6})),halo=add3(sph,glowMat('#ffe27a','#ff5a9a',{ai:.08,ar:.6,add:1,p:.9}));speedLines(700);
    await tween(620,k=>{const y=5.4-(5.4-b.h*.45)*k*k;core.position.set(B.x,y,B.z);halo.position.copy(core.position);core.scale.setScalar(.62*z);halo.scale.setScalar(z*(.95+Math.sin(k*50)*.05));rs.forEach((m,i)=>{if(y<m.position.y&&!m.userData.hit){m.userData.hit=1;shake(.08);beep(300+i*160,.15,900,'triangle');puff({at:m.position,n:1,tile:'ring',col:[C[1+i]],size:[.5,3.6],life:.4,drag:0,add:.7})}if(m.userData.hit)m.material.opacity*=.82});puff({at:core.position,n:4,r:.4*z,tile:['star','flame','spark'],col:C,size:[.55,.06],life:.55,v:1,dir:[0,1,0],spread:.4,add:.55,vr:5});lit(core.position,'#ffd98a',14)});drop(core,halo,rs);
    flashScreen('#fff6dc',.95);se('big');shake(.26);crack(B,'#ffb03a',1.9*z);for(let i=0;i<4;i++)blast(mid(b),C[1+i],1.8+i,400+i*150);for(let i=0;i<6;i++){const t=i*1.047;pillar(V3(B.x+Math.cos(t)*1.05*z,0,B.z+Math.sin(t)*.95*z),C[1+i%4],.2,3.4,700+i*50)}puff({at:mid(b),n:80,tile:['star','spark','streak','rock'],col:C,v:9,size:[.5,.06],life:1.1,vr:6,add:.4,drag:1.5,g:2});await pillar(B,'#ffd978',1.6*z,5.4,760)},
  /* 幻のキャラの技: 時を止め、12の星を時計のようにならべて、いっせいに落とす */
  async genesis(a,b,th){const t2={...PH.plain,k:'plain',lite:'#cfe8ff'},C=['#ffffff','#8ff4ff','#ffcf3a','#ff9fe0','#b48cff'];await gather(a,t2,true);const B=foot(b),q=V3(B.x,1.35,B.z),face=o=>o.quaternion.copy(cam.quaternion);
    const ring=(z,c)=>{const m=add3(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({alphaMap:circleTex,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),q);m.userData.z=z;return m},r1=ring(1.9,'#ffcf3a'),r2=ring(1.25,'#8ff4ff'),st=Array.from({length:12},(_,i)=>{const m=add3(MESH.ice,glowMat('#ffffff',C[1+i%4],{ai:1,ar:1,p:1}));m.scale.setScalar(.001);return m});
    aim(mid(b).add(V3(0,.35,0)),1.05);flashScreen('#8ff4ff',.35);const U=V3(),W2=V3();
    const put=(m,i,R)=>{U.set(1,0,0).applyQuaternion(cam.quaternion);W2.set(0,1,0).applyQuaternion(cam.quaternion);const t=i/12*6.283;m.position.copy(q).addScaledVector(U,Math.sin(t)*R).addScaledVector(W2,Math.cos(t)*R)};
    await tween(1250,k=>{for(const[m,s]of[[r1,1],[r2,-1.6]]){face(m);m.rotateZ(s*k*1.5);m.scale.setScalar(m.userData.z*Math.min(1,k*4));m.material.opacity=Math.min(1,k*4)*.9}st.forEach((m,i)=>{const s=clamp(k*14-i);put(m,i,1.75);m.scale.set(.09*s,.2*s,.09*s);if(s>0&&!m.userData.on){m.userData.on=1;beep(500+i*70,.09,500+i*70,'sine');puff({at:m.position,n:5,tile:'spark',col:C,v:1.5,size:[.4,0],life:.4,add:.8})}});lit(q,'#8ff4ff',4+k*6)});
    b.body.scale.setScalar(1);speedLines(500);await tween(330,k=>{const e=k*k;st.forEach((m,i)=>{put(m,i,1.75*(1-e));puff({at:m.position,n:1,tile:'glow',col:[C[1+i%4]],size:[.3,.04],life:.3,add:.9})});for(const m of[r1,r2]){face(m);m.scale.setScalar(m.userData.z*(1-e*.85))}});drop(st,r1,r2);
    flashScreen('#ffffff',.85);se('big');shake(.22);for(let i=0;i<3;i++)blast(mid(b),C[1+i],2+i*1.1,420+i*170);for(let i=0;i<4;i++)puff({at:mid(b),n:1,tile:'ring',col:[C[1+i]],size:[.3,3.4+i*1.4],life:.5+i*.14,drag:0,add:.6});puff({at:mid(b),n:70,tile:['star','spark','streak'],col:C,v:8.5,size:[.44,.05],life:1,vr:5,add:.5,drag:1.6});pillar(B,'#b48cff',1.5,5,900);await pillar(B,'#ffffff',.9,5,620)},
  async jab(a,b,th){await ram(a,b,th,{jump:.2});slash(b,'#fff6c0',.2);puff({at:mid(b),n:1,tile:'glow',col:['#ffffff'],size:[1.4,.2],life:.15,add:1});await tween(130,k=>a.body.rotation.y=Math.sin(k*6.28)*.6);a.body.rotation.y=0;slash(b,'#ffd84a',2.2)},
  async dash(a,b,th){await gather(a,th,true);await ram(a,b,th,{back:.5,jump:.12,ms:260,tr:p=>{puff({at:p,n:6,r:.42,tile:'flame',col:th.col,v:.8,size:[.62,.08],life:.45,add:.5});puff({at:V3(p.x,.06,p.z),n:2,r:.2,tile:'flame',col:th.col,size:[.4,.05],life:.8,add:.4,rot:0})}})},
  async breaker(a,b,th){await gather(a,th,false);await ram(a,b,th,{back:.45,jump:.9,ms:300});for(let i=0;i<3;i++)puff({at:mid(b),n:1,tile:'ring',col:['#ffffff','#ffcf4a'],size:[.3,2+i],life:.3+i*.1,drag:0});puff({at:mid(b),n:14,tile:'rock',col:['#fff3c4','#ffcf4a','#d9a441'],v:4.5,size:[.3,.1],life:.7,g:6,vr:8})},
  async rage(a,b){const th={...PH.fire,k:'fire'};aim(mid(a),.66);a.flash.value=.6;await tween(420,k=>{a.body.position.x=Math.sin(k*70)*.05;puff({at:mid(a),n:2,r:.4,tile:['smoke','flame'],col:['#ff5a3a','#ffd0c0','#ffb02e'],v:1.6,dir:[0,1,0],spread:.4,size:[.35,.1],life:.5,g:-1})});a.body.position.x=0;await ram(a,b,th,{jump:.2,ms:180,tr:p=>puff({at:p,n:3,r:.3,tile:'flame',col:['#ff5a3a','#ff9a5a'],size:[.45,.05],life:.3,add:.4})})},
  async thief(a,b,th){await ram(a,b,th,{jump:.7,tr:p=>puff({at:p,n:2,r:.3,tile:'smoke',col:['#6a4bd8','#2a1c52'],size:[.45,.6],life:.4,a:.8})});slash(b,'#c9a8ff',-.4);const A=a.home.clone().add(V3(0,.8,0));puff({at:mid(b),n:9,r:.3,tile:'spark',col:['#fff0a8','#c9a8ff'],size:[.4,.15],life:.55,to:A,add:.5})},
  async gamble(a,b,th){aim(mid(a),.68);const p=mid(a);await tween(720,k=>{for(let i=0;i<3;i++){const t=k*14+i*2.09;puff({at:V3(p.x+Math.cos(t)*.95,p.y+.5+Math.sin(t*2)*.15,p.z+Math.sin(t)*.95),n:1,tile:any1(['star','bolt','spark']),col:['#ffe27a','#ff7fb0','#7fe0ff'],size:[.5,.2],life:.18,rot:0})}});await ram(a,b,th,{back:.5,jump:1.2,ms:300,tr:q=>puff({at:q,n:3,r:.3,tile:['star','bolt'],col:['#ffe27a','#ff7fb0','#7fe0ff'],size:[.4,.05],life:.4,vr:6})})},
  async bubble(a,b,th){await gather(a,th,false);await fly(a,b,{n:9,ms:480,gap:.07,arc:.3,side:.7,size:.3,trail:(p,s,t)=>puff({at:p,n:1,tile:'bubble',col:['#ffffff','#b8f0ff','#ffd0f0'],size:[s*1.7,s*1.7],life:.08}),hit:p=>puff({at:p,n:4,r:.3,tile:['bubble','spark'],col:['#ffffff','#9fe4ff'],v:1.8,size:[.25,.3],life:.3})})},
  async magma(a,b,th){await gather(a,th,true);const o=add3(sph,glowMat('#fff0a0','#ff4a12',{ai:1,ar:1,flow:1.5})),A=mid(a),B=mid(b);aim(A.clone().lerp(B,.5),.85);await tween(560,k=>{const p=A.clone().lerp(B,k);p.y+=Math.sin(k*Math.PI)*1.1;o.position.copy(p);o.scale.setScalar(.18+Math.min(1,k*3)*.24);trails.fire(p,.6);puff({at:p,n:1,tile:'rock',col:['#6a2a18','#3a1a14'],size:[.2,.05],life:.5,v:1,g:4})});drop(o);puff({at:B,n:16,tile:['flame','rock'],col:['#ffd84a','#ff6a1e','#6a2a18'],v:4,size:[.45,.08],life:.7,g:4,add:.2,vr:5})},
  async seed(a,b,th){await gather(a,th,false);await fly(a,b,{n:4,ms:380,gap:.16,arc:.15,side:.15,size:.3,trail:(p,s)=>{puff({at:p,n:1,tile:'drop',col:['#c98a4a','#8a5a2a'],size:[s*1.2,s],life:.09});puff({at:p,n:1,tile:'leaf',col:th.col,size:[.2,.03],life:.35,v:.5,vr:6})},hit:p=>puff({at:p,n:5,tile:['leaf','petal'],col:['#8fe04a','#3fae4a','#ff9fc4'],v:2.5,size:[.3,.05],life:.55,g:2,vr:7})})},
  async storm(a,b,th){await gather(a,th,true);aim(mid(b),.74);const B=foot(b);let i=0;await tween(980,k=>{for(let j=0;j<6;j++){const h=Math.random(),t=i++*1.3+k*22,r=.35+h*.75;puff({at:V3(B.x+Math.cos(t)*r,h*2.3,B.z+Math.sin(t)*r),n:1,tile:j%3?'leaf':'streak',col:j%3?th.col:['#f4ffd0','#ffffff'],size:[j%3?.32:.2,.12],life:.3,vr:9,dir:[-Math.sin(t),.2,Math.cos(t)],spread:.05,v:3.4,stretch:j%3?0:.5,add:j%3?0:.5})}shake(.03)})},
  async tentacle(a,b,th){await gather(a,th,true);const B=foot(b),l=Array.from({length:7},(_,i)=>{const t=i/7*6.283,m=new T.Mesh(new T.CylinderGeometry(.03,.13,1,10,10),mat(i%2?'#7a4be0':'#b06cf0'));m.geometry.translate(0,.5,0);m.add(new T.Mesh(m.geometry,line));m.position.set(B.x+Math.cos(t)*.95,0,B.z+Math.sin(t)*.95);m.rotation.y=-t+Math.PI;m.castShadow=true;arena.add(m);m.userData.o=m.geometry.attributes.position.array.slice();return m});aim(mid(b),.82);
    await tween(1100,k=>{const g=Math.min(1,k*4)*Math.min(1,(1-k)*6);l.forEach((m,i)=>{const p=m.geometry.attributes.position,o=m.userData.o,w=Math.max(0,Math.sin(k*16+i*2.2));for(let j=0;j<p.count;j++){const y=o[j*3+1];p.array[j*3]=o[j*3]+y*y*(.15+w*1.05)+Math.sin(y*6+k*20+i)*.05*y;p.array[j*3+1]=y*(2.1-w*.8)*g}p.needsUpdate=true;if(w>.96){puff({at:mid(b),n:2,r:.4,tile:['drop','spark'],col:['#ffffff','#74f2ff','#b06cf0'],v:3,size:[.3,.04],life:.35,g:3});shake(.04)}})});l.forEach(m=>{arena.remove(m);m.geometry.dispose()})},
  async pollen(a,b,th){await gather(a,th,false);aim(mid(b),.76);const B=foot(b);await tween(950,k=>{puff({at:V3(B.x+rnd(.9),2.6,B.z+rnd(.8)),n:2,r:.3,tile:['petal','glow'],col:['#fff2a0','#ffd84a','#ffb0d0'],v:1.1,dir:[0,-1,0],spread:.35,size:[.28,.16],life:1.1,drag:.3,vr:3})});puff({at:mid(b),n:4,r:.3,tile:'smoke',col:['#fff2a0','#ffe9b8'],size:[.6,1.3],life:.7,a:.7})},
  async star(a,b,th){await gather(a,th,true);await starfall(b,7,(p,s)=>{trails.plain(p,s)},.46)},
  async meteor(a,b,th){await gather(a,th,true);const B=foot(b),rocks=Array.from({length:9},(_,i)=>{const m=add3(MESH.rock,gem('#8a5a4a','#3a1006',1));m.visible=false;m.userData={x:rnd(.9),z:rnd(.7),d:i/9*.62,s:i===8?.42:.17+Math.random()*.12};return m});aim(mid(b).add(V3(0,.4,0)),1);
    await tween(1450,k=>rocks.forEach((m,i)=>{const t=(k-m.userData.d)/(i===8?.38:.3);if(t<0||m.userData.h)return;const e=m.userData;if(t>=1){e.h=1;m.visible=false;const p=V3(B.x+e.x*(i===8?0:1),.1,B.z+e.z*(i===8?0:1));puff({at:p,n:1,tile:'ring',col:['#ffd84a'],size:[.3,i===8?4:1.8],life:.35,drag:0,add:.5});puff({at:p,n:i===8?16:6,tile:['flame','rock','smoke'],col:['#ffd84a','#ff6a1e','#7a4a3a'],v:3.4,dir:[0,1,0],spread:.6,size:[.42,.1],life:.6,g:4,vr:5});shake(i===8?.16:.07);return}
      m.visible=true;m.scale.setScalar(e.s);m.position.set(B.x+e.x*(i===8?0:1)+(1-t)*2.1,4.2*(1-t)+.1,B.z+e.z*(i===8?0:1)-(1-t)*.8);m.rotation.set(k*20+i,k*14,0);trails.fire(m.position,e.s*2.2)}));drop(rocks)},
  async judge(a,b,th){await gather(a,th,true);const B=foot(b);aim(mid(b),.86);for(let i=0;i<3;i++)pillar(V3(B.x+Math.cos(i*2.1+.4)*.75,0,B.z+Math.sin(i*2.1+.4)*.6),'#a8e85a',.26,3.4,520+i*170);await tween(520,k=>puff({at:V3(B.x+rnd(1),2.8,B.z+rnd(.8)),n:2,tile:'leaf',col:th.col,v:2.4,dir:[0,-1,0],spread:.2,size:[.3,.1],life:.8,vr:6}));flashScreen('#e9ff9a',.35);shake(.1);await pillar(B,'#d8ff7a',1,3.8,620)},
  async spark(a,b,th){await gather(a,th,false);await fly(a,b,{n:4,ms:380,gap:.13,arc:.25,side:.6,size:.32,trail:(p,s)=>{trails.fire(p,s);puff({at:p,n:1,tile:'spark',col:['#ffffff','#fff3a0'],size:[.3,0],life:.25,v:1.2,add:.8})},hit:p=>puff({at:p,n:8,tile:'spark',col:['#ffffff','#ffd84a','#ff6a1e'],v:4,size:[.34,0],life:.4,add:.6})})},
  async flare(a,b,th){await gather(a,th,true);const c=a.home.clone().add(V3(0,a.h+.75,0)),s=add3(sph,glowMat('#fffbe0','#ff8a1e',{ai:1,ar:1,flow:1.2}),c),h=add3(sph,glowMat('#ffd84a','#ff5a1e',{ai:.1,ar:.5,add:1,p:.8}),c);aim(c,.7);
    await tween(780,k=>{const q=1-(1-k)**3;s.scale.setScalar(q*.62);h.scale.setScalar(q*.62*(1.35+Math.sin(k*30)*.06));const t=k*16;for(let i=0;i<3;i++)puff({at:V3(c.x+Math.cos(t+i*2.1)*q*.75,c.y+Math.sin(t*1.3+i)*q*.6,c.z+Math.sin(t+i*2.1)*q*.75),n:1,tile:'flame',col:th.col,v:.8,size:[.4,.05],life:.4,add:.6})});flashScreen('#fff0a0',.5);await ray(a,b,th,.5,820,{from:c});drop(s,h)},
  async whirl(a,b,th){await gather(a,th,true);const A=mid(a),B=mid(b),d=B.clone().sub(A),u=d.clone().normalize(),s=V3(u.z,0,-u.x),co=[add3(new T.CylinderGeometry(1,.12,1,40,1,true),glowMat('#d8f6ff','#2f86f0',{ai:.75,ar:1,flow:7})),add3(new T.CylinderGeometry(1,.12,1,40,1,true),glowMat('#ffffff','#a8ecff',{ai:.15,ar:.6,add:.6,flow:-6}))];co.forEach(m=>{m.material.side=T.DoubleSide;m.quaternion.setFromUnitVectors(V3(0,-1,0),u)});aim(A.clone().lerp(B,.55),.84);await tween(700,k=>{const e=clamp(k*1.6);co.forEach((m,i)=>{const l=d.length()*.75*Math.min(1,k*3),w=(.4+i*.14)*Math.min(1,k*4)*Math.min(1,(1-k)*7);m.scale.set(w,l,w);m.position.copy(A).addScaledVector(d,e).addScaledVector(u,-l*.45);m.rotateY(.5)});for(let i=0;i<9;i++){const t=Math.random()*e,g=t*15-k*40+i*2.094,r=.1+t*.42,p=A.clone().addScaledVector(d,t).addScaledVector(s,Math.cos(g)*r);p.y+=Math.sin(g)*r;puff({at:p,n:1,tile:i%4?'glow':'drop',col:['#ffffff','#a8ecff','#4aa8ff','#2463d6'],size:[.3,.1],life:.2,add:i%4?.35:0,v:.3})}if(e>=1)puff({at:B,n:2,tile:'drop',col:th.col,v:4,size:[.26,.04],life:.4,g:3})});drop(co)},
  async drain(a,b,th){await gather(a,th,true);const A=mid(a),B=mid(b),s=toward(a,b);aim(A.clone().lerp(B,.5),.85);circle(foot(b),'#b8f06a',1,950);await tween(950,k=>{for(let i=0;i<3;i++){const t=Math.random(),w=Math.sin(t*Math.PI),g=i*2.1+t*7-k*14,p=B.clone().lerp(A,t);p.x+=s.z*Math.cos(g)*w*.35;p.z-=s.x*Math.cos(g)*w*.35;p.y+=Math.sin(g)*w*.35;puff({at:p,n:1,tile:i?'glow':'leaf',col:['#e9ff9a','#8fe04a','#ff9fc4'],size:[.32,.08],life:.24,add:i?.7:0})}puff({at:B,n:1,r:.5,tile:'spark',col:['#e9ff9a'],size:[.3,.1],life:.5,to:A,add:.6})})},
  async hole(a,b,th){const t2={...PH.plain,k:'plain'};await gather(a,t2,true);const p=mid(b).add(V3(0,.45,0)),s=add3(sph,glowMat('#05020c','#9a5cff',{ai:1,ar:1,p:3,flow:.6}),p),h=add3(sph,glowMat('#2a0f5a','#ff6ad0',{ai:0,ar:.7,add:.8,p:2.2}),p),d=add3(new T.RingGeometry(1.25,2.2,64),new T.MeshBasicMaterial({color:'#ffb0f0',transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false}),p);d.rotation.x=1.25;aim(p,.74);let i=0;
    await tween(1350,k=>{const q=Math.min(1,k*3)*(k>.88?(1-k)/.12:1);s.scale.setScalar(q*.6+.001);h.scale.setScalar(q*.85+.001);d.scale.setScalar(q*.55+.001);d.rotation.z=k*9;b.body.scale.setScalar(1-Math.min(.35,k*.4));b.body.rotation.y=k*k*5;for(let j=0;j<4;j++){const t=i++*2.4,r=1.9;puff({at:V3(p.x+Math.cos(t)*r,p.y+Math.sin(t*1.7)*.8,p.z+Math.sin(t)*r),n:1,tile:any1(['streak','star','spark']),col:['#ffffff','#c9a8ff','#ff9fd0','#7fe0ff'],size:[.3,.04],life:.5,to:p,add:.6,vr:4})}shake(.04)});b.body.scale.set(1,1,1);b.body.rotation.y=0;drop(s,h,d);flashScreen('#d8b8ff',.5);puff({at:p,n:2,tile:'ring',col:['#ffffff','#c9a8ff'],size:[.2,5],life:.5,drag:0,add:.6});puff({at:p,n:26,tile:['star','spark'],col:['#ffffff','#c9a8ff','#ff9fd0'],v:7,size:[.4,.05],life:.7,vr:5,add:.3})},
  async volcano(a,b,th){await stomp(a,b,th);const B=foot(b);pillar(B,'#ff8a1e',.55,3,620);await tween(480,k=>{puff({at:B,n:5,r:.25,tile:['flame','rock'],col:['#ffd84a','#ff6a1e','#e2321c','#5a2018'],v:6,dir:[0,1,0],spread:.25,size:[.5,.1],life:.6,g:6,drag:.8,add:.25,vr:5});shake(.06)})},
  async erupt(a,b,th){await gather(a,th,true);await stomp(a,b,th);const B=foot(b);circle(B,'#ff8a1e',1.3,1300);for(let i=0;i<5;i++){const t=i*1.256;setTimeout(()=>pillar(V3(B.x+Math.cos(t)*.85,0,B.z+Math.sin(t)*.7),'#ff6a1e',.3,3,520),i*90)}await tween(620,k=>{const t=Math.random()*6.28;puff({at:V3(B.x+Math.cos(t)*.8,.1,B.z+Math.sin(t)*.7),n:4,tile:['flame','rock'],col:['#ffd84a','#ff6a1e','#5a2018'],v:5.5,dir:[0,1,0],spread:.2,size:[.42,.1],life:.6,g:6,drag:.8,vr:5});shake(.07)});flashScreen('#ffb02e',.45);pillar(B,'#ffb02e',1.1,4,640);await tween(420,k=>{puff({at:B,n:9,r:.5,tile:['flame','flame','rock'],col:['#fff3a0','#ffb42e','#ff5a1e','#5a2018'],v:8,dir:[0,1,0],spread:.3,size:[.75,.15],life:.75,g:6,drag:.8,add:.25,vr:5});shake(.13)})},
  async thorn(a,b,th){await gather(a,th,false);await stomp(a,b,th);const l=await grow(b,MESH.spike,mat('#3f9a4a'),{n:11,r:.72,h:1.5,w:.8,line:1,out:.5});puff({at:foot(b),n:12,r:.6,tile:['petal','leaf'],col:['#ff7fa8','#ffb0d0','#8fe04a'],v:3,dir:[0,1,0],spread:.5,size:[.3,.08],life:.8,g:3,vr:6});sink(l,420)},
  async castle(a,b,th){await gather(a,th,true);aim(mid(b),.8);const B=foot(b);circle(B,'#d8f8ff',1.3,1300);await tween(420,k=>puff({at:V3(B.x+rnd(1.2),2.4,B.z+rnd(1)),n:3,tile:['snow','glow'],col:['#ffffff','#c8f4ff'],v:1.6,dir:[0,-1,0],spread:.4,size:[.28,.16],life:.7,vr:3}));
    const m=gem('#a8e8ff','#2a78c8',.82),l=[...await grow(b,MESH.ice,m,{n:9,r:.95,h:1.15,w:.24,out:.22,ms:420}),...await grow(b,MESH.ice,m,{n:6,r:.55,h:2,w:.3,out:.1,ms:360})];shake(.08);puff({at:mid(b),n:10,r:.8,tile:'spark',col:['#ffffff'],size:[.55,0],life:.5,add:.8});await tween(300,()=>{});drop(l);flashScreen('#e0faff',.5);puff({at:mid(b),n:34,r:.7,tile:['rock','snow','spark'],col:['#ffffff','#c8f4ff','#8fdcff'],v:5.5,size:[.4,.08],life:.8,g:5,vr:7});shake(.14)},
  /* 氷狼の大吹雪: 渦をまく吹雪のあと、するどい氷が次々とつきささる */
  async blizzard(a,b,th){await gather(a,{...th,tile:'snow'},true);const B=foot(b),c=mid(b);aim(c,.82);circle(B,'#d8f8ff',1.4,1700);let i=0;await tween(760,k=>{for(let j=0;j<4;j++){const t=i++*.55+k*7,r=1.5-k*.5;puff({at:V3(B.x+Math.cos(t)*r,.1+(i%9)/9*2.5,B.z+Math.sin(t)*r),n:1,tile:any1(['snow','streak','smoke']),col:['#ffffff','#c8f4ff','#8fdcff'],v:2.6,dir:[-Math.sin(t),.15,Math.cos(t)],spread:.15,size:[.36,.12],life:.5,vr:5})}lit(c,'#a8f0ff',7);shake(.03)});
    const m=gem('#b8f2ff','#2f86d8',.86),l=[];for(let n=0;n<5;n++){const t=n*2.5,o=add3(MESH.ice,m,V3(0,-9,0)),to=V3(c.x+Math.cos(t)*.35,c.y+rnd(.3),c.z+Math.sin(t)*.35),s=V3(to.x+Math.cos(t)*1.9,to.y+1.7,to.z+Math.sin(t)*1.9);o.scale.set(.13,.62,.13);o.quaternion.setFromUnitVectors(V3(0,1,0),to.clone().sub(s).normalize());l.push(o);setTimeout(()=>{se('hit');shake(.06)},n*100+150);tween(150+n*100,k=>{const q=clamp((k*(150+n*100)-n*100)/150);o.position.lerpVectors(s,to,q*q)})}
    await tween(780,k=>puff({at:c,n:2,r:.7,tile:['snow','spark'],col:['#ffffff','#c8f4ff'],v:1.5,size:[.3,.05],life:.4,vr:4}));drop(l);flashScreen('#e0faff',.55);pillar(B,'#a8f0ff',.9,3.6,560);puff({at:c,n:40,r:.6,tile:['rock','snow','spark'],col:['#ffffff','#c8f4ff','#8fdcff'],v:6.5,size:[.42,.07],life:.85,g:4,vr:7});shake(.15)},
  /* 天空の裁き: 空に光の門が開き、まっすぐな光の柱が落ちる */
  /* 炉の王: 煤の煙が地面をはって集まり、赤く燃える炉が、下から口をあける */
  async susu(a,b,th){const C={...th,col:['#fff0a0','#ff8a1a','#e83a10','#3a2a30'],lite:'#ffb04a',c:'#ff5a1a',dark:'#120a0c'};await gather(a,C,true);const A=foot(a),B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(M,.95);await tween(620,k=>{for(let i=0;i<2;i++){const p=A.clone().lerp(B,k);veil(V3(p.x+rnd(.7),.15,p.z+rnd(.7)),1,SOOT,1.1,.5)}puff({at:V3(A.x+(B.x-A.x)*k,.1,A.z+(B.z-A.z)*k),n:1,tile:'spark',col:['#ff8a1a','#ffd84a'],v:2,dir:[0,1,0],spread:.4,size:[.2,.02],life:.5,add:.9})});circle(B,'#ff6a1a',1.6,1500);
    let n=0;await tween(760,k=>{const r=1.45*z*(1-k*.3);for(let i=0;i<3;i++){const t=k*11+i*2.09;puff({at:V3(B.x+Math.cos(t)*r,.1+k*2.2,B.z+Math.sin(t)*r),n:1,tile:'smoke',col:SOOT,size:[.7,1.3],life:.7,a:.85,v:.4,vr:2})}if((k*8|0)>n){n=k*8|0;shake(.05);puff({at:V3(B.x+rnd(.9),.05,B.z+rnd(.8)),n:7,tile:['flame','rock'],col:C.col,v:4,dir:[0,1,0],spread:.3,size:[.4,.05],life:.5,add:.3})}lit(M,'#ff5a1a',k*13)});
    se('big');flashScreen('#ff8a3a',.75);crack(B,'#ff6a1a',2.1*z);for(let i=0;i<3;i++)blast(M,['#ffd84a','#ff5a1a','#3a1a1c'][i],2.3*z+i*.8,430+i*150);puff({at:M,n:46,tile:['flame','spark','rock'],col:C.col,v:7.5,size:[.6,.06],life:1,g:2,vr:6,add:.3});veil(M,14,SOOT,1.6,4);shake(.22);await pillar(B,'#ff6a1a',1.4*z,4.8,600)},
  /* 胞子の女王: 地面から光るキノコがはえ、胞子がうずをまいて、夢の花がひらく */
  async hoshi(a,b,th){const C={...th,col:['#e8fff4','#8ffcd8','#e07ad0','#ffe27a'],lite:'#a8ffe4',c:'#2fd0a8',dark:'#061822'};dim(.85,C.dark);await gather(a,C,true);const B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(M,.88);circle(B,'#8ffcd8',1.5*z,1900);
    const cap=new T.SphereGeometry(.34,18,10,0,6.283,0,1.7),st=new T.CylinderGeometry(.07,.12,1,10),l=[];for(let i=0;i<7;i++){const t=i*.9,R=(.75+(i%2)*.4)*z,g=add3(st,new T.MeshBasicMaterial({color:'#fff3d8'}),V3(B.x+Math.cos(t)*R,0,B.z+Math.sin(t)*R)),k=new T.Mesh(cap,glowMat(i%2?'#2f8ad0':'#7a4ad0','#8ffcd8',{ai:1,ar:.9}));k.position.y=.5;g.add(k);g.userData.h=.6+(i%3)*.35;g.scale.setScalar(.001);l.push(g)}
    await tween(520,k=>l.forEach((g,i)=>{const q=clamp(k*1.8-i*.1),e=1-(1-q)**3,s=e*(1+Math.sin(q*9)*.2*(1-q));g.scale.set(s+.001,g.userData.h*s+.001,s+.001);g.position.y=g.userData.h*s*.5}));se('charge');
    await tween(900,k=>{for(let i=0;i<4;i++){const t=k*9+i*1.57,R=1.25*z*(1-k*.35);puff({at:V3(B.x+Math.cos(t)*R,.2+(i*.3+k*1.6)%2.1,B.z+Math.sin(t)*R),n:1,tile:i%2?'glow':'petal',col:C.col,v:.8,size:[.3,.08],life:.8,add:.7,vr:3})}if(Math.random()<.4)l.forEach(g=>puff({at:V3(g.position.x,g.userData.h,g.position.z),n:1,tile:'glow',col:['#8ffcd8','#ffe27a'],v:1.4,size:[.16,.02],life:.7,add:1}));lit(M,'#8ffcd8',4+k*8);shake(.02)});
    se('big');flashScreen('#c8ffe8',.6);for(let i=0;i<3;i++)blast(M,['#ffffff','#8ffcd8','#e07ad0'][i],2*z+i*.8,430+i*150);puff({at:M,n:54,tile:['petal','glow','spark'],col:C.col,v:6,size:[.42,.05],life:1.1,g:1,vr:6,add:.5,drag:1.6});shake(.16);await pillar(B,'#8ffcd8',1.1*z,4.2,620);await sink(l)},
  /* 晶洞竜: 口もとに水晶の光を集め、七色の息をはき、水晶の柱が相手をとじこめて、くだける */
  async shoran(a,b,th){const C={...th,col:['#ffffff','#a8f0ff','#c8a0ff','#ffd0f4'],lite:'#c8f8ff',c:'#5ab8ff',dark:'#0a0c28'};dim(.8,C.dark);await gather(a,C,true);const A=mid(a),B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(A,.7);const s=toward(a,b),P=A.clone().addScaledVector(s,.55).add(V3(0,.25,0));
    const m=gem('#d8f4ff','#4a78e0',.9),orb=Array.from({length:6},()=>add3(MESH.ice,m,P));se('charge');await tween(560,k=>{orb.forEach((o,i)=>{const t=i*1.047+k*9,R=.75*(1-k)+.12;o.position.set(P.x+Math.cos(t)*R*s.z,P.y+Math.sin(t)*R,P.z-Math.cos(t)*R*s.x);o.scale.set(.05,.16,.05);o.rotation.z=t});lit(P,'#a8d8ff',k*12);puff({at:P,n:2,r:.8,tile:'spark',col:C.col,to:P,size:[.24,.02],life:.3,add:.9})});drop(orb);
    aim(A.clone().lerp(M,.6),.9);speedLines(700);se('big');await ray(a,b,C,.3*z,760,{from:P,c:'#7ab8ff'});const m2=gem('#c8ecff','#5a5ae0',.88);const l=grow(b,MESH.ice,m2,{n:9,r:.62,h:.85,w:.8,ms:420});circle(B,'#c8f8ff',1.4*z,1200);await tween(420,()=>puff({at:V3(M.x+rnd(.8),rnd(1.8,.1),M.z+rnd(.8)),n:2,tile:['spark','snow'],col:C.col,v:1.6,size:[.28,.03],life:.5,add:.6}));const got=await l;
    await wait(120);se('big');flashScreen('#e8f4ff',.7);for(let i=0;i<2;i++)blast(M,['#ffffff','#a888ff'][i],2.2*z+i,460+i*160);puff({at:M,n:52,r:.5,tile:['rock','spark','star'],col:C.col,v:7.5,size:[.4,.06],life:1,g:5,vr:9});crack(B,'#a8d8ff',1.8*z);shake(.2);if(Array.isArray(got))await sink(got);else await wait(260)},
  /* 古代機神: 背中の歯車が回って重なり、砲門が開いて、まっすぐな光を放つ */
  async kaimon(a,b,th){const C={...th,col:['#ffffff','#5ff4e4','#ffd84a'],lite:'#c8fff8',c:'#2fd8d0',dark:'#0a1218'};dim(.85,C.dark);await gather(a,C,true);const A=mid(a),M=mid(b),B=foot(b),z=Math.max(1,b.h/1.7),s=toward(a,b),P=A.clone().addScaledVector(s,.75),gw=(R,n)=>{const h=new T.Shape();for(let i=0;i<n;i++)for(const[t,q]of[[.04,.84],[.2,1],[.48,1],[.64,.84]]){const u=(i+t)/n*6.283;h[i||t>.05?'lineTo':'moveTo'](Math.cos(u)*R*q,Math.sin(u)*R*q)}const o=new T.Path();o.absarc(0,0,R*.62,0,6.283,true);h.holes.push(o);return new T.ShapeGeometry(h,8)};
    const l=[[.95,16,'#ffd84a'],[.66,12,'#5ff4e4'],[.4,9,'#ffffff']].map(([R,n,c],i)=>{const o=add3(gw(R,n),new T.MeshBasicMaterial({color:c,transparent:true,side:T.DoubleSide,opacity:.92}),P.clone().addScaledVector(s,i*.28));o.rotation.y=Math.atan2(s.x,s.z);o.rotation.order='YXZ';return o});aim(A,.72);let n=0;await tween(880,k=>{l.forEach((o,i)=>{const q=clamp(k*3-i*.5),e=1-(1-q)**3;o.scale.setScalar(e+.001);o.rotation.z+=(i%2?-1:1)*(.03+k*.16)});if((k*6|0)>n){n=k*6|0;se('hit');shake(.03)}puff({at:P,n:2,r:1.1,tile:['spark','bolt'],col:C.col,to:P,size:[.26,.03],life:.3,add:.9});lit(P,'#5ff4e4',k*13)});
    se('big');speedLines(800);flashScreen('#d8fff8',.5);aim(A.clone().lerp(M,.65),.95);const f=tween(860,()=>l.forEach((o,i)=>o.rotation.z+=(i%2?-1:1)*.24));await ray(a,b,C,.42*z,860,{from:P,c:'#2fd8d0'});await f;drop(l);for(let i=0;i<3;i++)blast(M,['#ffffff','#5ff4e4','#ffd84a'][i],2.2*z+i*.8,420+i*150);puff({at:M,n:50,tile:['spark','streak','rock'],col:C.col,v:8,size:[.42,.05],life:.9,g:2,vr:6,add:.4,stretch:.1});crack(B,'#5ff4e4',2*z);shake(.24);await pillar(B,'#5ff4e4',1.2*z,4.6,560)},
  /* 凍夜の魔王: 夜空から氷の大鐘がおり、三度鳴るたびに光の輪がひろがり、星と氷がふりそそぐ */
  async seiya(a,b,th){const C={...th,col:['#ffffff','#a8ecff','#ffe27a','#ff9ab8'],lite:'#c8f4ff',c:'#4ab0ff',dark:'#0a1030'};dim(.86,C.dark);await gather(a,{...C,tile:'snow'},true);const B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(M,.86);circle(B,'#c8f4ff',1.6*z,2300);
    const pts=[[0,.98],[.14,.96],[.3,.86],[.38,.62],[.42,.34],[.54,.12],[.68,0],[.6,-.02],[.36,.3],[.3,.6],[0,.8]].map(([x,y])=>new T.Vector2(x*1.35,y*1.7)),bell=new T.Group(),bm=new T.Mesh(new T.LatheGeometry(pts,28),gem('#d8f4ff','#3a86e0',.92)),rim=new T.Mesh(new T.TorusGeometry(.9,.06,8,36),new T.MeshBasicMaterial({color:'#ffd84a'})),tongue=new T.Mesh(sph,new T.MeshBasicMaterial({color:'#ffe9a0'}));rim.rotation.x=Math.PI/2;rim.position.y=.02;tongue.scale.setScalar(.17);tongue.position.y=-.04;bell.add(bm,rim,tongue);for(const o of[bm,rim,tongue])o.position.y-=1.66;const H=B.y+b.h+2.5;arena.add(bell);bell.scale.setScalar(.72*z);bell.position.set(M.x,H+3,M.z);
    try{await tween(460,k=>{bell.position.y=H+3*(1-k)**2;puff({at:V3(M.x+rnd(1.2),H-.4,M.z+rnd(1.2)),n:2,tile:['snow','spark'],col:C.col,v:1.4,dir:[0,-1,0],spread:.4,size:[.28,.06],life:.7,add:.6})});
      for(let i=0;i<3;i++){const d=i%2?-1:1;await tween(300,k=>{bell.rotation.z=d*.5*Math.sin(k*Math.PI);bell.rotation.x=.12*Math.sin(k*6.28);tongue.position.x=-d*.3*Math.sin(k*Math.PI)});se(i<2?'coin':'big');flashScreen(['#c8f4ff','#ffe9ad','#ffffff'][i],.3+i*.15);blast(V3(M.x,H-1.1*z,M.z),['#a8ecff','#ffd84a','#ffffff'][i],1.8*z+i*.7,460);circle(B,['#a8ecff','#ffd84a','#ffffff'][i],(1+i*.4)*z,700);shake(.05+i*.05);puff({at:V3(M.x,H-1.2,M.z),n:14,r:.8,tile:['star','snow'],col:C.col,v:4.5,dir:[0,-1,0],spread:.7,size:[.34,.08],life:.8,g:4,vr:6,add:.5})}
      const m=gem('#c8f0ff','#3a78d8',.88),l=grow(b,MESH.ice,m,{n:10,r:.85,h:1.25,w:.26,out:.2,ms:320});await tween(420,()=>puff({at:V3(M.x+rnd(1.4),H-.6,M.z+rnd(1.2)),n:3,tile:['star','spark'],col:['#ffe27a','#ffffff'],v:7,dir:[0,-1,0],spread:.12,size:[.34,.1],life:.4,add:.9,stretch:.1}));const got=await l;se('big');flashScreen('#e8f8ff',.7);for(let i=0;i<3;i++)blast(M,['#ffffff','#6ac8ff','#ffd84a'][i],2.1*z+i*.8,430+i*150);puff({at:M,n:54,r:.5,tile:['rock','star','snow'],col:C.col,v:7,size:[.42,.06],life:1.1,g:4,vr:8,add:.3});shake(.2);tween(300,k=>bell.position.y=H+4*k*k);await pillar(B,'#a8ecff',1.2*z,4.6,560);if(Array.isArray(got))drop(got)}finally{arena.remove(bell)}},
  async skyfall(a,b,th){await gather(a,{...th,col:['#ffffff','#ffe27a','#8ff4e8'],lite:'#c8fff4'},true);const B=foot(b),R=[1.5,1.05,.6].map((r,i)=>{const o=add3(new T.TorusGeometry(r,.035,8,6+i*24),new T.MeshBasicMaterial({color:['#ffe27a','#8ff4e8','#ffffff'][i],transparent:true}),V3(B.x,3.1-i*.25,B.z));o.rotation.x=Math.PI/2;return o});aim(mid(b),1.02);circle(B,'#ffe9ad',1.35,1900);
    await tween(760,k=>{R.forEach((o,i)=>{o.scale.setScalar(Math.min(1,k*2.2-i*.25>0?k*2.2-i*.25:.001));o.rotation.z+=.05*(i%2?-1:1)});puff({at:V3(B.x+rnd(1.4),3.2,B.z+rnd(1.4)),n:2,tile:['spark','streak'],col:['#ffffff','#ffe27a','#8ff4e8'],size:[.3,.04],life:.5,to:V3(B.x,3,B.z),add:.7});lit(mid(b),'#ffe9ad',k*9)});aim(mid(b),.74);speedLines(700);flashScreen('#fff6dc',.7);se('big');
    const s=add3(tube,glowMat('#ffffff','#ffe27a',{ai:1,ar:.9,flow:6}),V3(B.x,2,B.z)),h=add3(tube,glowMat('#c8fff4','#4fd8d0',{ai:.15,ar:.6,add:.9,flow:4}),V3(B.x,2,B.z));await tween(820,k=>{const f=clamp(k*9)*clamp((1-k)*5);s.scale.set(.42*f+.001,4.6,.42*f+.001);h.scale.set(.86*f+.001,4.6,.86*f+.001);R.forEach((o,i)=>{o.rotation.z+=.12*(i%2?-1:1);o.material.opacity=clamp((1-k)*3)});puff({at:B,n:5,r:.5,tile:['streak','spark','star'],col:['#ffffff','#ffe27a','#8ff4e8'],v:6,dir:[0,.6,0],spread:.8,size:[.34,.05],life:.5,stretch:.2,add:.5});shake(.1)});drop(s,h,...R)},
  cheer:(a,b,th)=>glory(a,th,{tile:'flame',c:'#ff9a3a',n:3}),
  rest:(a,b,th)=>glory(a,th,{tile:['plus','spark'],col:['#9ff0b0','#e6ffd8','#ffffff'],c:'#9ff0b0'}),
  salt:(a,b,th)=>glory(a,th,{tile:['plus','bubble','drop'],col:['#ffffff','#a8ecff','#7cd0ff'],c:'#8fe4ff'}),
  async focus(a,b,th){await gather(a,{...th,tile:'bolt',col:['#fff6c0','#ffd84a','#ffffff']},true);puff({at:mid(a),n:14,tile:'bolt',col:['#fff6c0','#ffd84a'],v:3.4,size:[.4,.08],life:.5,add:.3});a.flash.value=.7;shake(.05)},
  async mist(a,b,th){const p=foot(a);await glory(a,th,{tile:'smoke',col:['#ffffff','#d8f4ff','#a8dcff'],c:'#c8f0ff',h:1.8,n:3});puff({at:p,n:12,r:.8,tile:'smoke',col:['#ffffff','#d8f4ff'],v:.6,size:[.8,1.2],life:.9,a:.55})},
  async world(a,b,th){const p=foot(a);aim(mid(a),.85);circle(p,'#c8ff7a',1.5,1500);const l=await grow(a,MESH.spike,mat('#5cae4a'),{n:9,r:1,h:1.5,w:.7,line:1,out:-.35,ms:420});pillar(p,'#d8ff8a',1.2,4,1000);await tween(1000,k=>{puff({at:V3(p.x+rnd(1.2),2.9,p.z+rnd(1.2)),n:2,tile:['petal','leaf','plus'],col:['#ffb0d0','#ff8fb8','#c8ff7a','#ffffff'],v:1.4,dir:[0,-1,0],spread:.3,size:[.3,.16],life:1.1,drag:.3,vr:3});puff({at:mid(a),n:1,r:.8,tile:'glow',col:['#e9ff9a'],v:.6,size:[.4,.1],life:.5,add:.8})});sink(l,300)},
  async hero(a,b,th){aim(mid(a),.62);circle(foot(a),'#ffd84a',1.3,1400);pillar(foot(a),'#ffcf3a',1.05,4,1250);await tween(620,k=>{a.root.position.y=Math.sin(k*Math.PI)*.9;a.body.rotation.y=k*6.283;puff({at:mid(a),n:2,r:.6,tile:['star','spark'],col:['#ffffff','#ffe27a','#ffb02e'],v:1.8,size:[.4,.08],life:.5,add:.3,vr:4})});a.root.position.y=0;a.body.rotation.y=0;flashScreen('#ffe27a',.45);shake(.1);puff({at:mid(a),n:30,tile:['star','streak'],col:['#ffffff','#ffe27a','#ff9fd0','#7fe0ff'],v:6.5,size:[.42,.05],life:.7,vr:5});await tween(420,k=>{const t=k*20;puff({at:V3(a.home.x+Math.cos(t)*.9,.2+k*1.8,a.home.z+Math.sin(t)*.9),n:2,tile:'star',col:['#ffe27a'],size:[.35,.05],life:.5})})}};
/* まもるの盾 */
const shieldOn=a=>{const m=new T.Mesh(sph,glowMat('#e8fbff','#5ab8ff',{ai:.1,ar:.85,flow:.8,p:1.6}));m.renderOrder=6;m.position.y=a.h*.48/a.root.scale.x;m.scale.setScalar(.01);a.root.add(m);a.sh=m;const s=a.h*.62/a.root.scale.x;tween(260,k=>m.scale.setScalar(s*(k<.7?k/.7*1.1:1.1-(k-.7)/.3*.1)));puff({at:mid(a),n:1,tile:'ring',col:['#d8f6ff'],size:[.3,2.8],life:.35,drag:0,add:.4});puff({at:mid(a),n:9,r:.8,tile:'spark',col:['#ffffff','#bfe8ff'],size:[.35,0],life:.5,add:.5})};
/* ===== 武将の技 ===== */
/* 刀のひとふり: 光の線が相手を横切り、切り口がひらく。t=角度 */
async function cut(a,b,c,t,{len=1.7,ms=80,w=.34}={}){const r=toward(a,b),s=V3(r.z,0,-r.x),M=mid(b),d=s.clone().multiplyScalar(Math.cos(t)*len).add(V3(0,Math.sin(t)*len*.75,0)),p=M.clone().sub(d),q=M.clone().add(d);await tween(ms,k=>{const m=p.clone().lerp(q,k);puff({at:m,n:2,r:.03,tile:'glow',col:['#ffffff',c],size:[w,.04],life:.34,add:.9});puff({at:m,n:1,tile:'spark',col:[c],v:2,size:[.22,.02],life:.35,add:.7})});slash(b,c,t);se('hit');shake(.05)}
/* n本の刀が、輪になって浮かび、いっせいに落ちる */
async function blades(b,n,c,{r=1.15,h=2.7,ms=700,turn=2.2}={}){const B=foot(b),z=Math.max(1,b.h/1.7),steel=gem('#e8eefc',c,1),gold=mat('#e2b64c'),bg=new T.OctahedronGeometry(1,0),hg=new T.BoxGeometry(.2,.035,.09),gg=new T.CylinderGeometry(.022,.022,.26,6),l=Array.from({length:n},(_,i)=>{const t=i*6.283/n,m=add3(bg,steel,V3(B.x,h,B.z)),g=new T.Mesh(hg,gold),k=new T.Mesh(gg,gold);m.scale.set(.001,.001,.001);const o=new T.Group();o.add(m);arena.add(o);temps.add(o);g.position.y=.5;k.position.y=.64;o.add(g,k);o.userData={t,m};m.position.set(0,0,0);m.scale.set(.075,.52,.022);return o});
  await tween(ms,k=>l.forEach(o=>{const t=o.userData.t+k*turn,R=r*z;o.position.set(B.x+Math.cos(t)*R,h+Math.sin(k*6+t)*.06,B.z+Math.sin(t)*R);o.scale.setScalar(Math.min(1,k*3)+.001);o.rotation.set(Math.sin(t)*-.25,-t,Math.cos(t)*.25);lit(V3(B.x,2,B.z),c,k*8)}));
  await tween(230,k=>l.forEach(o=>{const q=k*k;o.position.x+=(B.x-o.position.x)*q*.22;o.position.z+=(B.z-o.position.z)*q*.22;o.position.y=h-q*(h-.55);puff({at:o.position,n:1,tile:'streak',col:[c,'#ffffff'],size:[.3,.04],life:.2,add:.7})}));l.forEach(o=>{arena.remove(o);temps.delete(o)});steel.dispose();bg.dispose();hg.dispose();gg.dispose();se('big')}
/* いなずまが、まわりにバリバリ落ちる */
const storm=(at,c,n,r=1.2)=>{for(let i=0;i<(calm?2:n);i++)setTimeout(()=>{const x=at.x+rnd(r),z=at.z+rnd(r*.8);zap(V3(x+rnd(.6),3.4,z),V3(x,.05,z),c);puff({at:V3(x,.1,z),n:5,tile:['spark','bolt'],col:['#ffffff',c],v:3.4,size:[.28,.03],life:.4,add:.8});shake(.05)},i*70)};
Object.assign(MOVEFX,{
  async takeyari(a,b,th){await gather(a,th);await ram(a,b,th,{jump:.15,tr:p=>puff({at:p,n:1,tile:'leaf',col:th.col,size:[.26,.06],life:.4,vr:5})});for(let i=0;i<3;i++){await cut(a,b,i<2?'#a8f06a':'#f4ffc8',(i-1)*.22,{ms:55});puff({at:mid(b),n:8,tile:['leaf','streak'],col:['#8fe04a','#e9ff9a','#ffffff'],v:4.5,size:[.3,.05],life:.5,vr:6});await wait(50)}},
  async sazanami(a,b,th){await gather(a,th);await cut(a,b,'#8fe4ff',.5,{ms:110});const B=foot(b);puff({at:B,n:1,tile:'ring',col:['#d8f6ff'],size:[.4,3.4],life:.5,drag:0});puff({at:mid(b),n:24,tile:['drop','bubble'],col:th.col,v:4.5,dir:[0,1,0],spread:.6,size:[.34,.08],life:.7,g:6});await cut(a,b,'#ffffff',-.45,{ms:110});puff({at:mid(b),n:8,r:.5,tile:'glow',col:['#b8f2ff'],size:[.3,.08],life:.6,to:mid(a),add:.7});await wait(260)},
  async taikobi(a,b,th){const A=foot(a);for(let i=0;i<3;i++){se(i<2?'hit':'big');nudge(a,-.12,.1,-.1,130);puff({at:V3(A.x,.9,A.z),n:1,tile:'ring',col:['#ffd84a'],size:[.3,2.2+i*.7],life:.4,drag:0,add:.4});shake(.04+i*.02);await wait(i<2?190:120)}await starfall(b,9,(p,s)=>{puff({at:p,n:2,r:.04,tile:'flame',col:th.col,size:[s,.05],life:.3,add:.6})},.38,{hit:p=>puff({at:p,n:5,tile:['flame','spark'],col:th.col,v:3,dir:[0,1,0],spread:.5,size:[.4,.05],life:.5,add:.5})})},
  async kagenui(a,b,th){dim(.7,'#0c0820');a.root.visible=false;try{veil(mid(a),8,['#1a1430','#3a2a60','#7a5ac0']);se('dash');await wait(180);const t={...th,col:['#ffffff','#b48cff','#d8c8ff'],lite:'#d8c8ff'};await fly(a,b,{n:4,ms:300,gap:.14,arc:.1,side:.3,size:.26,trail:(p,s)=>puff({at:p,n:1,tile:'streak',col:t.col,size:[s*1.5,.05],life:.18,add:.6}),hit:p=>puff({at:p,n:5,tile:'spark',col:t.col,v:3,size:[.25,.02],life:.35,add:.7})})}finally{a.root.visible=true}const B=foot(b);circle(B,'#7a4ae0',.9,800);for(let i=0;i<4;i++){const q=i*1.571+.6;puff({at:V3(B.x+Math.cos(q)*.6,.25,B.z+Math.sin(q)*.6),n:1,tile:'streak',col:['#d8c8ff'],size:[.7,.4],life:.6,rot:0})}ghost(a,'#7a5ac0');await wait(300)},
  async yamakudaki(a,b,th){await gather(a,th,true);await tween(420,k=>{a.root.position.y=Math.sin(k*Math.PI*.5)*1.2;a.body.rotation.x=-.4*k});se('big');await tween(130,k=>{a.root.position.y=1.2*(1-k*k);a.body.rotation.x=-.4+.9*k});a.root.position.y=0;a.body.rotation.x=0;const B=foot(b);shake(.2);crack(B,'#8fe04a',2);puff({at:B,n:26,r:.5,tile:['rock','leaf'],col:['#8a6a4a','#5a4630','#8fe04a'],v:6,dir:[0,1,0],spread:.4,size:[.46,.08],life:.9,g:7,vr:6});sink(await grow(b,MESH.rock,mat('#7a6a50'),{n:8,r:.8,h:.7,w:.45,line:1,out:.4,ms:260}),380)},
  async onibi(a,b,th){const C={...th,col:['#ffffff','#ffd04a','#ff6a1e','#6a3ad8']};await gather(a,C,true);a.flash.value=.6;se('big');flashScreen('#ffd84a',.45);veil(mid(a),6,SOOT,1);nudge(a,.2,-.3,0,260);await ray(a,b,C,.42,520);const M=mid(b);blast(M,'#ff6a1e',2.6,460);for(let i=0;i<8;i++){const t=i*.785;puff({at:V3(M.x+Math.cos(t)*.9,M.y+Math.sin(t)*.7,M.z),n:2,tile:'flame',col:['#d8b0ff','#8a4ae0','#ff8a3a'],v:1.2,size:[.5,.08],life:.7,add:.5})}veil(M,7,SOOT,1.2);shake(.15);await wait(260)},
  async tsubakio(a,b,th){await gather(a,{...th,col:['#ffffff','#ff6a8a','#d8283e'],lite:'#ffb0c0'});const A=mid(a),B=mid(b);aim(B,.7);se('dash');await tween(130,k=>{const p=A.clone().lerp(B,k);puff({at:p,n:3,r:.03,tile:'streak',col:['#ffffff','#ff5a78'],size:[.5,.05],life:.25,add:.7});puff({at:p,n:1,r:.15,tile:'petal',col:['#d8283e','#ff8aa0'],size:[.26,.14],life:.9,g:1,vr:4})});blast(B,'#ff5a78',1.8,340);await wait(90);puff({at:B,n:34,tile:'petal',col:['#d8283e','#ff5a78','#ffffff'],v:5,size:[.34,.1],life:1,g:2.4,vr:6});const f=B.clone().add(V3(0,.9,0));await tween(420,k=>puff({at:V3(f.x,f.y-k*k*1.6,f.z),n:2,r:.08,tile:'petal',col:['#e0203a','#ff5a78'],size:[.5,.3],life:.12,vr:3}))},
  async joheki(a,b,th){await gather(a,th);const A=foot(a);se('guard');circle(A,'#8fe04a',1.2,1000);puff({at:mid(a),n:12,r:.8,tile:['rock','spark'],col:['#c8e8a0','#6ab04a'],size:[.3,.04],life:.6});await ram(a,b,th,{jump:.05,back:.6,ms:240,tr:p=>puff({at:V3(p.x,.1,p.z),n:2,tile:['smoke','rock'],col:['#c8b890','#6a5a40'],v:1.5,size:[.4,.1],life:.5})});const B=foot(b);crack(B,'#b8f06a',1.6);blast(mid(b),'#b8f06a',2,360);puff({at:mid(b),n:18,tile:'rock',col:['#8a7a5a','#c8b890'],v:5.5,size:[.4,.08],life:.8,g:6,vr:6});shake(.15)},
  async ginga(a,b,th){await gather(a,{...th,tile:'snow',lite:'#d8f8ff'},true);for(const s of[1,-1]){ghost(a,'#8fe4ff');await cut(a,b,s>0?'#ffffff':'#6fd8ff',s*.75,{ms:85,len:1.9});puff({at:mid(b),n:14,tile:['snow','spark'],col:['#ffffff','#a8ecff'],v:4.5,size:[.32,.05],life:.7,vr:5});await wait(110)}const M=mid(b);for(const x of[-.35,-.12,.12,.35])puff({at:V3(M.x+x,M.y+.5,M.z+.3),n:1,tile:'streak',col:['#ffffff'],size:[.6,.2],life:.35,dir:[0,-1,0],v:4,spread:0,add:.6});await wait(200)},
  async akajuji(a,b,th){dim(.75,'#2a0606');await gather(a,th,true);await ram(a,b,{...th,lite:'#ffe08a'},{jump:.3,tr:p=>puff({at:p,n:3,r:.15,tile:'flame',col:th.col,size:[.5,.05],life:.4,add:.6})});await cut(a,b,'#ffd84a',0,{len:2.2,ms:110,w:.5});await cut(a,b,'#ff5a2a',1.571,{len:2.2,ms:110,w:.5});await wait(140);const M=mid(b),B=foot(b);flashScreen('#ff8a3a',.55);for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])puff({at:M,n:12,tile:['flame','streak'],col:th.col,v:8,dir:[x,y,0],spread:.08,size:[.6,.06],life:.6,add:.6});blast(M,'#ff6a1e',2.8,460);crack(B,'#ff6a1a',1.9);shake(.2);await pillar(B,'#ffb02e',1,4.4,480)},
  async soryu(a,b,th){dim(.75,'#04122e');await gather(a,th,true);const A=mid(a),M=mid(b),s=toward(a,b);aim(A.clone().lerp(M,.55),.95);let i=0;/* 水の龍が、うねりながら空へのぼり、相手にくらいつく */await tween(900,k=>{for(let j=0;j<4;j++){const t=Math.max(0,k-j*.02),h=Math.sin(t*Math.PI)*2.1,p=A.clone().lerp(M,t).add(V3(s.z*Math.sin(t*12)*.45,h,-s.x*Math.sin(t*12)*.45));puff({at:p,n:2,r:.08,tile:j?'drop':'glow',col:j?th.col:['#d8f8ff'],size:[.75-j*.08,.12],life:.5,add:j?.1:.6})}if(!(i++%4))puff({at:A.clone().lerp(M,k),n:2,tile:'bubble',col:['#ffffff'],v:1.5,size:[.2,.1],life:.6});lit(M,'#5ab8ff',k*9)});se('big');flashScreen('#a8e8ff',.5);await cut(a,b,'#ffffff',-1.1,{len:2.3,ms:90,w:.55});const B=foot(b);puff({at:M,n:44,tile:['drop','bubble','spark'],col:th.col,v:7,size:[.45,.08],life:.9,g:5});circle(B,'#5ab8ff',1.5,900);shake(.2);await pillar(B,'#5ab8ff',1.1,4.4,480)},
  /* 極: 雨がやみ、音が消え、すれちがいざまに一太刀 */
  async shigure(a,b,th){const C={...th,col:['#ffffff','#ffcf5a','#8ab8e8'],lite:'#ffe9a0',c:'#e2a83a',dark:'#04060c'};dim(1,C.dark);aim(mid(a),.62);se('charge');const rain=(k,n)=>{for(let i=0;i<n;i++)puff({at:V3(rnd(2.4),3.2,rnd(1.6)),n:1,tile:'streak',col:['#8ab8e8','#c8dcf4'],v:9,dir:[-.12,-1,0],spread:.01,size:[.28,.2],life:.4,drag:0,a:.7})};await tween(900,k=>{rain(k,3);a.body.scale.set(1+k*.05,1-k*.08,1+k*.05);if(Math.random()<.2)puff({at:mid(a),n:2,r:.6,tile:'bolt',col:['#ffd84a','#ffffff'],v:2,size:[.3,.04],life:.25,add:.8})});a.body.scale.set(1,1,1);hakiBurst(foot(a),3);await wait(240);const r=toward(a,b);ghost(a,'#ffcf5a');a.root.visible=false;se('dash');await wait(130);aim(mid(b),.8);await cut(a,b,'#ffffff',.38,{len:3,ms:70,w:.6});a.root.position.copy(b.home.clone().addScaledVector(r,1));a.root.visible=true;await wait(430);/* ひと呼吸おいて、切れる */flashScreen('#ffffff',.85);se('big');const M=mid(b),B=foot(b);for(const[t,c]of[[.38,'#ffcf5a'],[.3,'#ffffff'],[.46,'#8ab8e8']])slash(b,c,t);storm(B,'#ffd84a',7);blast(M,'#ffcf5a',3,480);puff({at:M,n:50,tile:['spark','streak','petal'],col:C.col,v:8,size:[.5,.05],life:1,add:.5,stretch:.2,vr:4});crack(B,'#ffcf5a',2.1);shake(.24);await tween(520,k=>rain(k,2))},
  /* 幻: 千の刀が空をうめ、いっせいにふる */
  async mugenjin(a,b,th){const C={...th,col:['#ffffff','#b48cff','#6fe8ff'],lite:'#d8c8ff',c:'#8a5af0',dark:'#0a0420'};dim(1,C.dark);await gather(a,C,true);hakiBurst(foot(a),4);await wait(220);aim(mid(b),1.02);circle(foot(b),'#8a5af0',1.8,2600);await blades(b,8,'#7a4ae8',{ms:760});blast(mid(b),'#b48cff',2.4,380);shake(.14);let n=0;await tween(780,k=>{const m=k*(calm?10:26)|0;while(n<m){n++;const M=mid(b),x=M.x+rnd(1),z=M.z+rnd(.8);puff({at:V3(x+.5,3.1,z),n:1,tile:'streak',col:['#ffffff','#b48cff','#6fe8ff'],v:17,dir:[-.16,-1,0],spread:.005,size:[.85,.5],life:.2,drag:0,add:.7});puff({at:V3(x,.1,z),n:3,tile:'spark',col:C.col,v:3,dir:[0,1,0],spread:.5,size:[.28,.02],life:.4,add:.7});if(n%4===0){slash(b,n%8?'#b48cff':'#6fe8ff',rnd(3));se('hit')}}shake(.05)});storm(foot(b),'#a86aff',9,1.5);flashScreen('#d8c8ff',.85);se('big');for(let i=0;i<3;i++)blast(mid(b),['#b48cff','#6fe8ff','#ffffff'][i],2.6+i*.7,460+i*130);crack(foot(b),'#a86aff',2.3);shake(.26);await pillar(foot(b),'#a86aff',1.4,5,680)},
  /* --- 武将の技ガシャ --- */
  async ittosen(a,b,th){await gather(a,th);ghost(a,'#ffffff');await ram(a,b,th,{jump:.05,ms:130});await cut(a,b,'#ffffff',.35,{len:2,ms:70})},
  async mizukiri(a,b,th){const A=foot(a),B=foot(b);await gather(a,th);for(let i=1;i<=3;i++){const p=A.clone().lerp(B,i/3),q=A.clone().lerp(B,(i-1)/3);await tween(130,k=>{const t=q.clone().lerp(p,k);t.y+=Math.sin(k*3.14)*.6+.1;puff({at:t,n:2,r:.04,tile:'drop',col:th.col,size:[.4,.08],life:.25})});se('tap');puff({at:p,n:1,tile:'ring',col:['#d8f6ff'],size:[.2,1.5],life:.4,drag:0});puff({at:p,n:7,tile:'drop',col:th.col,v:3,dir:[0,1,0],spread:.4,size:[.26,.06],life:.5,g:7})}await cut(a,b,'#8fe4ff',.1,{ms:70})},
  async tokkoe(a,b,th){se('roar');shake(.1);for(let i=0;i<3;i++){puff({at:mid(a),n:1,tile:'ring',col:['#ffd84a'],size:[.3,3],life:.5,drag:0,add:.4});await wait(110)}await glory(a,th,{tile:['flame','star'],col:['#ffffff','#ffd84a','#ff8a3a'],c:'#ffb03a',n:3})},
  async kama(a,b,th){await gather(a,th);const A=mid(a),B=mid(b),s=toward(a,b);for(let i=0;i<3;i++){const w=[1,-1,.3][i];await tween(170,k=>{const p=A.clone().lerp(B,k);p.x+=s.z*w*Math.sin(k*3.14)*.8;p.z-=s.x*w*Math.sin(k*3.14)*.8;puff({at:p,n:1,tile:'slash',col:['#d8ffc0','#8fe04a'],size:[.9,.6],life:.12,rot:k*14+i});puff({at:p,n:1,r:.2,tile:'leaf',col:th.col,size:[.2,.05],life:.5,vr:6})});slash(b,i%2?'#ffffff':'#b8f06a',i*1.2-.7);se('hit');shake(.05)}},
  async takiotoshi(a,b,th){await gather(a,th,true);const B=foot(b);aim(mid(b),.9);await tween(620,k=>{for(let i=0;i<4;i++)puff({at:V3(B.x+rnd(.7),3.4,B.z+rnd(.5)),n:1,tile:['drop','streak'],col:th.col,v:9,dir:[0,-1,0],spread:.03,size:[.6,.4],life:.42,drag:0});puff({at:B,n:3,r:.6,tile:['bubble','smoke'],col:['#ffffff','#d8f4ff'],v:3,dir:[0,1,0],spread:.8,size:[.45,.15],life:.5});shake(.04)});await pillar(B,'#5ab8ff',.9,4,360)},
  async hinawa(a,b,th){await gather(a,th);const A=mid(a),B=mid(b),s=toward(a,b);for(let i=0;i<3;i++){const o=A.clone().add(V3(s.z*(i-1)*.5,.1,-s.x*(i-1)*.5));se('hit');puff({at:o,n:9,tile:['flame','smoke'],col:['#ffe27a','#ff8a1e','#a8a4ac'],v:3,dir:s.toArray(),spread:.3,size:[.5,.1],life:.4,add:.3});lit(o,'#ffd84a',10);nudge(a,.08,-.1,0,100);await tween(90,k=>puff({at:o.clone().lerp(B,k),n:2,tile:'streak',col:['#ffffff','#ffb02e'],size:[.36,.04],life:.12,add:.9}));puff({at:B,n:10,tile:['spark','flame'],col:th.col,v:5,size:[.35,.04],life:.45,add:.6});shake(.06);await wait(110)}},
  async bunshin(a,b,th){se('dash');dim(.55,'#0c0820');const A=a.home.clone();aim(mid(a),.85);await tween(760,k=>{const t=k*k*22;a.root.position.x=A.x+Math.sin(t)*.7*(1-k);a.root.position.z=A.z+Math.cos(t*.7)*.3*(1-k);if(Math.random()<.5)ghost(a,Math.random()<.5?'#b48cff':'#8ab8ff')});a.root.position.copy(A);puff({at:mid(a),n:1,tile:'ring',col:['#d8c8ff'],size:[.4,2.6],life:.4,drag:0,add:.4});veil(mid(a),6,['#3a2a60','#7a5ac0','#d8c8ff'])},
  fuurin:(a,b,th)=>{const p=foot(a);circle(p,'#d8ff8a',1.6,1100);let i=0;tween(1000,k=>{for(let j=0;j<3;j++){const t=i++*.5+k*9,r=1.5-k*.4;puff({at:V3(p.x+Math.cos(t)*r,.1+(i%8)/8*2.6,p.z+Math.sin(t)*r),n:1,tile:['leaf','streak'],col:['#8fe04a','#e9ff9a','#ffffff'],v:2.4,dir:[-Math.sin(t),.2,Math.cos(t)],spread:.1,size:[.34,.1],life:.5,vr:4})}});return glory(a,th,{tile:['leaf','plus'],c:'#b8f06a',w:1.1,h:3.4,n:2,ms:1050})},
  async suiro(a,b,th){await gather(a,th,true);const M=mid(b),z=Math.max(1,b.h/1.7),m=add3(sph,glowMat('#a8ecff','#2f86f0',{ai:.28,ar:.95,flow:3,p:1.6}),M);aim(M,.8);await tween(900,k=>{m.scale.setScalar(z*(.2+.95*Math.min(1,k*2.4))*(1+Math.sin(k*30)*.02));for(let i=0;i<2;i++)puff({at:M,n:1,r:.8*z,tile:'bubble',col:['#ffffff','#b8f2ff'],v:1.2,dir:[0,1,0],spread:.2,size:[.2,.1],life:.5});if(k>.5&&Math.random()<.4)puff({at:M,n:1,tile:'ring',col:['#ffffff'],size:[1.4*z,1.9*z],life:.25,drag:0,add:.3})});await tween(140,k=>m.scale.setScalar(z*(1.15-.55*k)));drop(m);se('big');flashScreen('#a8e8ff',.45);puff({at:M,n:44,tile:['drop','bubble'],col:th.col,v:7,size:[.45,.08],life:.9,g:6});circle(foot(b),'#5ab8ff',1.4,900);shake(.18);await wait(260)},
  async homura(a,b,th){await gather(a,th,true);const A=mid(a),M=mid(b),w=add3(new T.TorusGeometry(.62,.09,10,28),glowMat('#fff0c0','#ff4a10',{ai:1,ar:1,add:.5}),A);w.rotation.y=Math.atan2(toward(a,b).x,toward(a,b).z)+1.571;aim(A.clone().lerp(M,.6),.85);const roll=(k,p)=>{w.position.copy(p);w.rotation.z=-k*20;for(let i=0;i<4;i++){const t=k*20+i*1.571;puff({at:V3(p.x+Math.cos(t)*.6*.4,p.y+Math.sin(t)*.62,p.z+Math.cos(t)*.5),n:1,tile:'flame',col:th.col,size:[.5,.06],life:.32,add:.55})}lit(p,'#ff8a1e',9)};await tween(380,k=>roll(k,A.clone().lerp(M,k*k)));let n=0;await tween(720,k=>{roll(1+k*2,M);if((k*5|0)>=n){n++;slash(b,n%2?'#ffd84a':'#ff6a1e',n*1.1);se('hit');shake(.07);puff({at:M,n:9,tile:['flame','spark'],col:th.col,v:5.5,size:[.45,.05],life:.5,add:.5})}});drop(w);blast(M,'#ff6a1e',2.6,440);flashScreen('#ff8a3a',.45);await pillar(foot(b),'#ff8a1e',.9,4,400)},
  /* 極: 時が灰色に止まり、動けない相手に、ただ一太刀 */
  async fudo(a,b,th){const C={...th,col:['#ffffff','#ffcf5a','#d8dce8'],lite:'#ffe9a0',c:'#ffcf5a',dark:'#101218'};await gather(a,C,true);dim(1,C.dark);se('hush');const B=foot(b),M=mid(b);circle(B,'#ffcf5a',1.7,2200);const dust=Array.from({length:18},()=>V3(B.x+rnd(1.5),.3+Math.random()*2.2,B.z+rnd(1)));aim(M,.95);await tween(700,()=>dust.forEach(p=>{if(Math.random()<.35)puff({at:p,n:1,tile:'spark',col:['#d8dce8','#ffcf5a'],size:[.13,.1],life:.18,add:.5})}));for(let i=0;i<5;i++){cut(a,b,i%2?'#ffffff':'#ffcf5a',i*.63-1.2,{len:2.2,ms:60});await wait(75)}await wait(420);se('big');flashScreen('#fff6dc',.85);storm(B,'#ffd84a',8);for(let i=0;i<5;i++)slash(b,i%2?'#ffffff':'#ffcf5a',i*.63-1.2);for(let i=0;i<2;i++)blast(M,['#ffcf5a','#ffffff'][i],2.8+i*.8,460+i*140);puff({at:M,n:50,tile:['spark','streak','star'],col:C.col,v:8,size:[.45,.05],life:1,add:.5,vr:5});crack(B,'#ffcf5a',2.1);shake(.24);await pillar(B,'#ffcf5a',1.1,4.8,560)},
  /* 幻: 天をおおう雷が、一本の大きな刀になって落ちる */
  async tenrai(a,b,th){const C={...th,col:['#ffffff','#8ff4ff','#b48cff'],lite:'#c8f4ff',c:'#5a8af0',dark:'#04061c'};dim(1,C.dark);await gather(a,C,true);hakiBurst(foot(a),4);const B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(M,1.05);circle(B,'#8ff4ff',1.9,3000);veil(V3(B.x,3,B.z),calm?4:12,['#1a1e40','#3a3a78','#6a5ab8'],2,.6);for(let i=0;i<5;i++){storm(B,i%2?'#b48cff':'#8ff4ff',3,1.7);se(i%2?'hit':'tap');await wait(190)}
    const m=gem('#eafcff','#4a7af0',1),g=new T.OctahedronGeometry(1,0),s=add3(g,m,V3(B.x,5,B.z));await tween(620,k=>{const q=Math.min(1,k*1.6);s.scale.set(.26*z*q+.001,1.7*q+.001,.07*z*q+.001);s.position.y=3.5;s.rotation.y=k*9;if(Math.random()<.7)zap(V3(B.x+rnd(1.6),3.9,B.z+rnd(1)),V3(B.x,3,B.z),any1(['#8ff4ff','#b48cff']));lit(V3(B.x,2.4,B.z),'#8ff4ff',k*14)});speedLines(420);await tween(130,k=>{s.position.y=3.5-k*k*2.6;puff({at:s.position,n:3,r:.2,tile:'streak',col:C.col,size:[.7,.1],life:.25,add:.8})});se('big');navigator.vibrate?.(140);flashScreen('#ffffff',1);storm(B,'#8ff4ff',12,1.8);for(let i=0;i<3;i++)blast(M,['#8ff4ff','#b48cff','#ffffff'][i],2.8*z+i*.8,480+i*150);puff({at:M,n:64,tile:['bolt','spark','streak'],col:C.col,v:9,size:[.6,.05],life:1.1,add:.6,vr:5});crack(B,'#8ff4ff',2.4*z);shake(.3);await pillar(B,'#8ff4ff',1.5*z,5.4,720);drop(s);m.dispose();g.dispose()}});
/* ---------- クリスマスの技の演出 ---------- */
Object.assign(MOVEFX,{
  async yukida(a,b,th){await gather(a,th);await fly(a,b,{n:2,ms:420,size:.4,trail:(p,q)=>puff({at:p,n:2,r:.08,tile:['snow','smoke'],col:['#ffffff','#cfeaff'],size:[.32,.05],life:.3}),hit:p=>{se('hit');puff({at:p,n:12,tile:['snow','smoke','rock'],col:['#ffffff','#d8f0ff'],v:4,size:[.34,.08],life:.6,g:5});shake(.05)}})},
  async hibana(a,b,th){await gather(a,th);const B=foot(b);for(let i=0;i<3;i++){const p=V3(B.x+rnd(.6),.6+i*.4,B.z+rnd(.4));se('tap');lit(p,'#ffb03a',9);puff({at:p,n:16,tile:['spark','star'],col:['#fff6c8','#ffb03a','#ff6a1e'],v:5,size:[.3,.03],life:.6,g:4,add:.8});await wait(130)}await pillar(B,'#ff8a1e',.6,2.6,320)},
  async hiragi(a,b,th){await gather(a,th);const A=mid(a),B=mid(b);se('dash');await tween(150,k=>puff({at:A.clone().lerp(B,k),n:3,r:.05,tile:['leaf','streak'],col:['#d8ffb0','#3aa85a','#ffffff'],size:[.5,.08],life:.25,add:.4}));slash(b,'#c8ffa0',.3);puff({at:B,n:14,tile:['leaf','spark'],col:['#3aa85a','#e23a4a','#ffffff'],v:5,size:[.3,.05],life:.7,vr:6})},
  suzune:(a,b,th)=>{se('coin');const p=mid(a);for(let i=0;i<3;i++)tween(200+i*180,()=>{}).then(()=>{se('coin');puff({at:p,n:1,tile:'ring',col:['#ffe9ad'],size:[.3,2.4],life:.6,drag:0,add:.5})});return glory(a,th,{tile:['star','snow'],col:['#ffffff','#ffe27a','#cfeaff'],c:'#ffe9ad',n:2})},
  async sori(a,b,th){await gather(a,th);circle(foot(a),'#ffe27a',1.2,700);await ram(a,b,{...th,col:['#ffffff','#ffe27a','#ff9ab8']},{back:.6,jump:.8,ms:210,tr:p=>puff({at:p,n:4,r:.2,tile:['star','snow','spark'],col:['#ffe27a','#ffffff','#a8ecff'],size:[.34,.05],life:.6,add:.5})});blast(mid(b),'#ffd84a',2,340);shake(.12)},
  async turara(a,b,th){await gather(a,th);const B=foot(b),m=gem('#d8f6ff','#3a86e0',.92),l=Array.from({length:6},(_,i)=>{const o=add3(MESH.ice,m,V3(B.x+rnd(.7),3.4,B.z+rnd(.5)));o.scale.set(.09,.42,.09);o.userData.d=i*.12;return o});aim(mid(b),.85);await tween(760,k=>{for(const o of l){const t=clamp((k-o.userData.d)/.3);if(o.userData.x)continue;o.position.y=3.4-t*t*3;if(t>=1){o.userData.x=1;o.visible=false;se('tap');shake(.03);puff({at:o.position,n:8,tile:['rock','snow'],col:['#ffffff','#a8ecff'],v:4,dir:[0,1,0],spread:.8,size:[.24,.05],life:.5,g:7})}}});l.forEach(o=>drop(o));m.dispose()},
  danro:(a,b,th)=>{const p=foot(a);let i=0;tween(950,k=>{for(let j=0;j<3;j++){const t=i++*.7;puff({at:V3(p.x+Math.cos(t)*.95,.05,p.z+Math.sin(t)*.95),n:1,tile:'flame',col:['#fff0b0','#ffa83a','#ff6a1e'],v:1.8,dir:[0,1,0],spread:.1,size:[.42,.06],life:.6,add:.5})}lit(V3(p.x,.6,p.z),'#ffa83a',7)});return glory(a,th,{tile:['spark'],col:['#ffd8a0','#ff8a5a','#ffffff'],c:'#ffb85a',n:1,ms:950})},
  async yadori(a,b,th){await gather(a,th,true);const B=foot(b),z=Math.max(1,b.h/1.7);aim(mid(b),.85);circle(B,'#8ff08a',1.4*z,1500);const m=mat('#2f7a4a'),l=grow(b,MESH.spike,m,{n:11,r:.72,h:1.5,w:.5,out:-.35,ms:480});se('shot');const g=await l;puff({at:mid(b),n:26,tile:['leaf','petal','spark'],col:['#3aa85a','#e23a4a','#ffffff'],v:4,size:[.32,.06],life:.9,vr:6,g:2});shake(.12);await wait(240);if(Array.isArray(g))drop(g)},
  hosino:(a,b,th)=>{const p=mid(a),q=V3(p.x,p.y+1.7,p.z);let i=0;tween(1000,k=>{lit(q,'#ffe27a',6);for(let j=0;j<2;j++){const t=i++*.6;puff({at:V3(p.x+Math.cos(t)*1.1,q.y-(i%10)*.22,p.z+Math.sin(t)*1.1),n:1,tile:['star','spark'],col:['#ffe27a','#ffffff','#b8a8ff'],size:[.3,.05],life:.6,add:.6,vr:4})}});puff({at:q,n:1,tile:'spark',col:['#fffbe0'],size:[1.6,.4],life:1,drag:0,add:.9});return glory(a,th,{tile:['star','streak'],col:['#ffffff','#ffe27a'],c:'#ffe27a',n:1,ms:1000})},
  async daifub(a,b,th){const C={...th,col:['#ffffff','#a8ecff','#e8f8ff'],lite:'#e8f8ff',c:'#5ab8ff',dark:'#081434'};await gather(a,C,true);dim(.8,C.dark);const B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(M,.95);circle(B,'#a8ecff',1.7*z,1700);let i=0,n=0;await tween(1050,k=>{for(let j=0;j<5;j++){const t=i++*.41+k*16,y=(i%12)/12*2.8*z,r=(.35+y*.32)*z;puff({at:V3(B.x+Math.cos(t)*r,y,B.z+Math.sin(t)*r),n:1,tile:['snow','smoke','streak'],col:C.col,v:3.4,dir:[-Math.sin(t),.25,Math.cos(t)],spread:.05,size:[.42,.12],life:.4,vr:4})}if((k*5|0)>=n){n++;se('hit');slash(b,n%2?'#ffffff':'#8fdcff',n*1.2);shake(.06)}});flashScreen('#e8f8ff',.5);blast(M,'#8fdcff',2.6*z,440);puff({at:M,n:40,tile:['snow','rock'],col:C.col,v:7,size:[.4,.06],life:.9,g:3,vr:6});await pillar(B,'#a8ecff',1.1*z,4.2,420)},
  async seiza(a,b,th){await gather(a,th,true);const A=foot(a),B=foot(b);dim(.6,th.dark);for(let i=1;i<=5;i++){const p=A.clone().lerp(B,i/5);se(i<5?'tap':'big');lit(V3(p.x,.8,p.z),'#ffa83a',9);pillar(p,i%2?'#ffb03a':'#ff6a1e',.32+i*.1,1.5+i*.6,520);puff({at:p,n:8,tile:['flame','spark'],col:th.col,v:4,dir:[0,1,0],spread:.5,size:[.45,.05],life:.6,add:.5});await wait(120)}flashScreen('#ffb86a',.45);blast(mid(b),'#ff8a1e',2.7,440);circle(B,'#ffcf5a',1.5,800);shake(.18);puff({at:mid(b),n:36,tile:['flame','star','spark'],col:th.col,v:7,size:[.45,.05],life:.9,add:.4});await wait(260)},
  taiju:(a,b,th)=>{const p=foot(a);circle(p,'#c8ff9a',1.7,1300);let i=0;tween(1150,k=>{for(let j=0;j<4;j++){const y=(i++%14)/14,t=i*.83,r=(1-y)*1.05*Math.min(1,k*2.4);puff({at:V3(p.x+Math.cos(t)*r,.2+y*2.9,p.z+Math.sin(t)*r),n:1,tile:i%4?'leaf':'glow',col:i%4?['#2f9a5a','#8fe06a']:['#ffd84a','#ff6a6a','#8fe0ff'],size:[.3,.12],life:.55,add:i%4?0:.8,vr:2})}});puff({at:V3(p.x,3.25,p.z),n:1,tile:'star',col:['#ffe27a'],size:[.3,.9],life:1.1,drag:0,add:.7,vr:2});return glory(a,th,{tile:['leaf','plus'],c:'#d8ffb0',w:1.1,h:3.6,n:1,ms:1150})},
  /* 極: 雪も音も止まり、銀の剣が一本、しずかにふりおろされる */
  async hakugin(a,b,th){const C={...th,col:['#ffffff','#cfe8ff','#8fdcff'],lite:'#ffffff',c:'#a8dcff',dark:'#0a1230'};await gather(a,C,true);dim(1,C.dark);se('hush');const B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(M,1);circle(B,'#cfe8ff',1.8*z,2600);const snow=Array.from({length:22},()=>V3(B.x+rnd(1.7),.2+Math.random()*2.8,B.z+rnd(1)));
    const m=gem('#f4faff','#8ab8f0',1),g=mat('#e2b64c'),s=new T.Group(),bl=new T.Mesh(new T.OctahedronGeometry(1,0),m),hg=new T.Mesh(new T.BoxGeometry(.72,.09,.12),g),gr=new T.Mesh(new T.CylinderGeometry(.045,.045,.4,8),g);bl.scale.set(.2,1.35,.06);hg.position.y=1.12;gr.position.y=1.36;s.add(bl,hg,gr);s.position.set(B.x,4.6,B.z);arena.add(s);
    try{await tween(820,k=>{s.position.y=4.6-1.3*(1-(1-k)**3);s.rotation.y=k*6.28;snow.forEach(p=>{if(Math.random()<.3)puff({at:p,n:1,tile:'snow',col:['#ffffff'],size:[.15,.13],life:.2})});lit(V3(B.x,2.6,B.z),'#cfe8ff',k*10)});await wait(260);se('dash');await tween(110,k=>{s.position.y=3.3-k*k*2.2;puff({at:s.position,n:3,r:.15,tile:'streak',col:C.col,size:[.7,.1],life:.25,add:.8})});se('big');flashScreen('#ffffff',.9);const im=gem('#dff2ff','#5aa0f0',.9),l=grow(b,MESH.ice,im,{n:12,r:.95,h:1.5,w:.26,out:.3,ms:260});for(let i=0;i<3;i++)blast(M,['#ffffff','#8fdcff','#ffd978'][i],2.4*z+i*.8,440+i*140);crack(B,'#cfe8ff',2.2*z);puff({at:M,n:54,tile:['snow','spark','rock'],col:C.col,v:8,size:[.42,.05],life:1.1,g:3,vr:6,add:.3});shake(.26);await pillar(B,'#cfe8ff',1.2*z,5,600);const got=await l;if(Array.isArray(got))drop(got)}finally{arena.remove(s);m.dispose()}},
  /* 幻: オーロラがかかった夜空から、数えきれない星がこぼれおちる */
  async kiseki(a,b,th){const C={...th,col:['#ffffff','#ffe27a','#8ff4d0','#b48cff'],lite:'#fff6c8',c:'#ffe27a',dark:'#030a22'};dim(1,C.dark);await gather(a,C,true);hakiBurst(foot(a),4);const B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(M,1.08);circle(B,'#ffe27a',2*z,3200);const s=toward(a,b);let i=0;
    await tween(980,k=>{for(let j=0;j<4;j++){const u=(i++%30)/30*2-1,w=Math.sin(u*4+k*5)*.35;puff({at:V3(B.x+s.z*u*2.6+s.x*w,2.75+w*.6,B.z-s.x*u*2.6+s.z*w),n:1,tile:'streak',col:['#5affb8','#6ad8ff','#b08aff'],size:[.95,.7],life:.55,drag:0,rot:1.57,add:.55,a:.55})}});
    let n=0;await tween(1050,k=>{const N=k*(calm?10:28)|0;while(n<N){n++;const x=M.x+rnd(1.1),y=n%4===0?mid(b).y:.1,z0=M.z+rnd(.8);puff({at:V3(x+.9,3.5,z0),n:1,tile:'streak',col:['#ffffff','#ffe27a'],v:15,dir:[-.26,-1,0],spread:.01,size:[.8,.4],life:.22,drag:0,add:.8});puff({at:V3(x,y,z0),n:4,tile:['star','spark'],col:C.col,v:4,dir:[0,1,0],spread:.9,size:[.32,.04],life:.6,g:5,vr:6,add:.5});if(n%5===0){se('hit');shake(.05)}}lit(M,'#ffe27a',10)});
    se('hush');const big=add3(new T.OctahedronGeometry(1,0),glowMat('#ffffff','#ffe27a',{ai:1,ar:1,add:.6}),V3(B.x,4.4,B.z));await tween(420,k=>{big.scale.set(.5*k+.01,.9*k+.01,.5*k+.01);big.rotation.y=k*8});await tween(150,k=>big.position.y=4.4-k*k*(4.4-M.y));drop(big);se('big');navigator.vibrate?.(140);flashScreen('#fffbe0',1);for(let i=0;i<4;i++)blast(M,['#ffffff','#ffe27a','#5affb8','#b48cff'][i],2.6*z+i*.7,460+i*130);puff({at:M,n:64,tile:['star','spark','streak'],col:C.col,v:9,size:[.55,.05],life:1.2,add:.55,vr:6});crack(B,'#ffe27a',2.4*z);shake(.3);await pillar(B,'#ffe9a0',1.5*z,5.6,720)}
});
/* ---------- 聖夜のキャラの、専用の技の演出 ---------- */
Object.assign(MOVEFX,{
  async yukiku(a,b,th){await gather(a,th);aim(mid(b),.95);const B=foot(b),m=gem('#ffffff','#b8d8f4',1),o=add3(MESH.ice,m,V3(B.x,3.6,B.z));o.scale.set(.62,.5,.62);se('dash');await tween(330,k=>{o.position.y=3.6-k*k*3.1;o.rotation.y=k*3});drop(o);m.dispose();se('big');blast(foot(b),'#cfeaff',1.7,360);puff({at:mid(b),n:30,tile:['snow','rock','smoke'],col:['#ffffff','#cfe8ff'],v:6,dir:[0,1,0],spread:.9,size:[.42,.06],life:.8,g:7,vr:5});crack(B,'#dff2ff',1.4);shake(.14);await wait(160)},
  async kurumi(a,b,th){await gather(a,th);await ram(a,b,{...th,col:['#ffffff','#e0b060','#c02236']},{back:.4,ms:170});const M=mid(b);se('hit');slash(b,'#ffe0a0',.2);await wait(90);slash(b,'#ffffff',-1.2);se('big');puff({at:M,n:22,tile:['rock','spark'],col:['#a8703a','#e0b060','#ffffff'],v:6,size:[.3,.04],life:.7,g:7,vr:8});shake(.1);await wait(140)},
  async syuri(a,b,th){await gather(a,th);aim(mid(b),.95);for(let i=0;i<3;i++){se('dash');const A=mid(a),B=mid(b),s=i-1;await tween(150,k=>{const p=A.clone().lerp(B,k);p.x+=Math.sin(k*3.14)*s*.7;p.y+=Math.sin(k*3.14)*.35;puff({at:p,n:3,r:.05,tile:['leaf','streak'],col:['#2f9a5a','#c8ffa0','#e23a4a'],size:[.46,.08],life:.22,vr:14,add:.3})});slash(b,i%2?'#c8ffa0':'#ff8a90',i*1.1);se('hit');puff({at:B,n:9,tile:['leaf','spark'],col:['#3aa85a','#e23a4a','#ffffff'],v:5,size:[.28,.04],life:.55,vr:7});shake(.05)}await wait(100)},
  async tomosi(a,b,th){await gather(a,th);aim(mid(b),.95);const B=foot(b);circle(B,'#ffcf7a',1.3,1100);for(let i=0;i<6;i++){const t=i/6*6.28,p=V3(B.x+Math.cos(t)*.9,.1,B.z+Math.sin(t)*.7);se('tap');lit(p,'#ffb03a',7);puff({at:p,n:7,tile:['flame','spark'],col:['#fff6c8','#ffb03a','#ff6a1e'],v:2.2,dir:[0,1,0],spread:.2,size:[.4,.05],life:.7,add:.6});await wait(80)}await pillar(B,'#ffb03a',.85,3.2,380);blast(mid(b),'#ff8a1e',1.6,320);shake(.1)},
  async okuri(a,b,th){await gather(a,th);await ram(a,b,{...th,col:['#ffffff','#c02236','#ffd84a']},{back:.7,jump:1.1,ms:230});const M=mid(b);se('big');blast(M,'#ffd84a',1.6,320);puff({at:M,n:26,tile:['star','spark','rock'],col:['#ffd84a','#ff6a7a','#5ae0a0','#ffffff'],v:6,dir:[0,1,0],spread:.9,size:[.36,.06],life:.9,g:6,vr:7});shake(.13);const A=mid(a);await tween(260,k=>puff({at:M.clone().lerp(A,k),n:2,r:.1,tile:['plus','star'],col:['#8fffc0','#ffffff'],size:[.3,.05],life:.4,add:.6}))},
  async siraha(a,b,th){await gather(a,th);const M=mid(b),z=Math.max(1,b.h/1.7),B=foot(b);aim(M,.9);let i=0;for(let r=0;r<2;r++){se('dash');await tween(330,k=>{for(let j=0;j<4;j++){const t=i++*.5+k*9*(r?-1:1),y=(i%10)/10*2*z;puff({at:V3(B.x+Math.cos(t)*z*.95,y,B.z+Math.sin(t)*z*.95),n:1,tile:['leaf','snow','streak'],col:['#ffffff','#cfe8ff','#8fdcff'],v:3,dir:[-Math.sin(t),.2,Math.cos(t)],spread:.05,size:[.5,.1],life:.4,vr:5})}});slash(b,r?'#ffffff':'#8fdcff',r?-.8:.8);se('hit');shake(.08)}blast(M,'#cfe8ff',2*z,360);await wait(140)},
  async oogane(a,b,th){await gather(a,th);const A=mid(a),B=foot(b),g=mat('#e2b64c'),o=new T.Mesh(new T.CylinderGeometry(.32,.72,1.1,18),g);o.position.set(B.x,2.75,B.z);arena.add(o);aim(mid(b),.9);try{for(let i=0;i<3;i++){await tween(170,k=>o.rotation.z=Math.sin(k*3.14)*(i%2?-.5:.5));se(i<2?'coin':'big');for(let j=0;j<3;j++)puff({at:o.position,n:1,tile:'ring',col:['#ffd86a'],size:[.3,1.3+j*.5],life:.55+.12*j,drag:0,add:.5});blast(mid(b),'#ffe27a',1+i*.5,300);shake(.06+.05*i);await wait(90)}crack(B,'#ffe27a',1.7);puff({at:mid(b),n:20,tile:['star','spark'],col:['#ffe27a','#ffffff'],v:6,size:[.36,.04],life:.7,add:.5,vr:6})}finally{drop(o)}},
  async gouka(a,b,th){await gather(a,th);aim(mid(b),.95);const A=mid(a),B=mid(b),z=Math.max(1,b.h/1.7);dim(.45,'#1a0508');se('dash');await tween(240,k=>{const p=A.clone().lerp(B,k);p.y+=Math.sin(k*9)*.18;puff({at:p,n:2,tile:'ring',col:['#ffb060','#8a3a1a'],size:[.34,.2],life:.55,drag:0,add:.3});puff({at:p,n:2,tile:'flame',col:['#ffb03a','#ff3a1e'],size:[.35,.05],life:.4,add:.6})});let i=0;await tween(460,k=>{for(let j=0;j<4;j++){const t=i++*.6+k*8;puff({at:V3(B.x+Math.cos(t)*.75*z,.2+(i%9)*.22*z,B.z+Math.sin(t)*.75*z),n:1,tile:i%2?'ring':'flame',col:['#ff6a1e','#ffd08a','#c81e1e'],size:[.34,.12],life:.35,add:.5})}});se('big');blast(B,'#ff4a1e',2*z,380);slash(b,'#ffb060',.6);puff({at:B,n:28,tile:['flame','spark','rock'],col:['#fff0b0','#ff6a1e','#3a1a18'],v:7,size:[.45,.05],life:.8,add:.3,g:3});shake(.17);await wait(170)},
  async hosie(a,b,th){await gather(a,th);await ram(a,b,{...th,col:['#8fe06a','#ffd84a','#ffffff']},{back:.6,ms:210});const M=mid(b),B=foot(b);se('big');slash(b,'#c8ff9a',.9);for(let i=0;i<12;i++)puff({at:V3(M.x+rnd(.8),M.y+rnd(.8),M.z+rnd(.4)),n:1,tile:['glow','star'],col:['#ffd84a','#ff6a6a','#8fe0ff','#8fff9a'],size:[.1,.6],life:.5+i*.04,drag:0,add:.9});puff({at:M,n:24,tile:['leaf','spark'],col:['#2f9a5a','#8fe06a','#ffe27a'],v:6,size:[.34,.05],life:.8,g:3,vr:6});circle(foot(a),'#c8ff9a',1.3,800);shake(.13);await wait(220)},
  /* 星5: 氷の竜。息をすいこみ、氷の滝を一気にはき出す */
  async hyobaku(a,b,th){const C={...th,col:['#ffffff','#bfeaff','#5ab8ff'],lite:'#e8f8ff',c:'#8fd8ff',dark:'#06142e'};await gather(a,C,true);dim(.8,C.dark);const A=mid(a),M=mid(b),B=foot(b),s=toward(a,b),z=Math.max(1,b.h/1.7);A.y+=.4;aim(M,.95);se('dash');await tween(260,k=>puff({at:V3(A.x+rnd(1),A.y+rnd(.8),A.z+rnd(1)),to:A,n:3,tile:['snow','spark'],col:C.col,size:[.3,.05],life:.3,add:.5}));se('shot');let n=0;await tween(820,k=>{for(let j=0;j<5;j++){const u=Math.random(),p=A.clone().lerp(M,u);puff({at:p,n:1,r:.08+u*.35,tile:['smoke','snow','streak','rock'],col:C.col,v:7,dir:[s.x,-.05,s.z],spread:.12,size:[.3+u*.5,.1],life:.35,vr:4,add:.15})}lit(M,'#8fd8ff',8);if((k*6|0)>n){n++;shake(.06);se('hit')}});const im=gem('#e8f8ff','#3a90e8',.92),l=grow(b,MESH.ice,im,{n:14,r:.95*z,h:1.8*z,w:.27,out:.32,ms:260});se('big');flashScreen('#e8f8ff',.6);blast(M,'#8fd8ff',2.7*z,440);puff({at:M,n:40,tile:['rock','snow','spark'],col:C.col,v:8,size:[.42,.05],life:1,g:5,vr:6});crack(B,'#bfeaff',2*z);shake(.22);await wait(320);const g=await l;if(Array.isArray(g))drop(g)},
  /* 星5: 炎の鳥。火の羽が空からふりそそぎ、最後に火の柱 */
  async seika(a,b,th){const C={...th,col:['#fff6c8','#ffb03a','#ff5a1e'],lite:'#fff0c0',c:'#ffb03a',dark:'#240608'};await gather(a,C,true);dim(.65,C.dark);const A=mid(a),B=foot(b),M=mid(b),z=Math.max(1,b.h/1.7);aim(M,.98);for(const q of[-1,1])tween(420,k=>{for(let j=0;j<3;j++){const t=k*2.2-.3+j*.05;puff({at:V3(A.x+q*Math.cos(t)*1.4,A.y+.2+Math.sin(t)*1.2,A.z),n:1,tile:['flame','leaf'],col:C.col,v:1,size:[.55,.1],life:.5,add:.6})}});se('dash');await wait(380);let n=0;await tween(820,k=>{const N=k*(calm?9:22)|0;while(n<N){n++;const x=B.x+rnd(1.1),y=B.z+rnd(.8);puff({at:V3(x-.5,3.4,y),n:1,tile:'leaf',col:['#ffd070','#ff7a2a'],v:13,dir:[.16,-1,0],spread:.02,size:[.6,.35],life:.25,drag:0,add:.6});puff({at:V3(x,.1,y),n:3,tile:['flame','spark'],col:C.col,v:3.4,dir:[0,1,0],spread:.5,size:[.42,.05],life:.55,add:.6});if(n%4===0){se('tap');shake(.04)}}lit(M,'#ffa83a',10)});se('big');flashScreen('#ffd890',.55);circle(B,'#ffcf5a',1.7*z,1100);blast(M,'#ff7a1e',2.7*z,440);puff({at:M,n:34,tile:['flame','leaf','spark'],col:C.col,v:7,size:[.5,.05],life:1,add:.45});shake(.2);const q=mid(a);tween(420,k=>puff({at:M.clone().lerp(q,k),n:2,r:.12,tile:['plus','spark'],col:['#ffe9a0','#ffffff'],size:[.32,.05],life:.4,add:.7}));await pillar(B,'#ffb03a',1.2*z,4.8,460)},
  /* 極 レグナス: 宝玉に吹雪をあつめ、星の輪ごと、うちぬく */
  async seikan(a,b,th){const C={...th,col:['#ffffff','#a8e4ff','#ffe29a'],lite:'#ffffff',c:'#a8e4ff',dark:'#06102a'};dim(1,C.dark);await gather(a,C,true);hakiBurst(foot(a),3);const A=mid(a),M=mid(b),B=foot(b),s=toward(a,b),z=Math.max(1,b.h/1.7);A.y+=.55;circle(foot(a),'#ffe29a',1.6,2400);aim(M,1.02);const m=glowMat('#ffffff','#8fd8ff',{ai:1,ar:1,add:.6}),o=add3(new T.SphereGeometry(1,20,14),m,A.clone());let i=0;se('hush');await tween(760,k=>{o.scale.setScalar(.08+.42*k);for(let j=0;j<5;j++){const t=i++*.7+k*12,r=1.5*(1-k)+.55;puff({at:V3(A.x+Math.cos(t)*r,A.y+Math.sin(t*1.3)*r*.4,A.z+Math.sin(t)*r),n:1,tile:j%2?'snow':'spark',col:C.col,size:[.3,.05],life:.3,add:.6})}lit(A,'#a8e4ff',10*k)});se('shot');await tween(210,k=>{o.position.copy(A).lerp(M,k*k);puff({at:o.position,n:4,r:.2,tile:['streak','snow','star'],col:C.col,v:2,size:[.6,.08],life:.4,add:.6})});drop(o);se('big');flashScreen('#ffffff',.8);let n=0;await tween(800,k=>{for(let j=0;j<6;j++){const t=i++*.42+k*15,y=(i%12)/12*2.8*z,r=(.4+y*.35)*z;puff({at:V3(B.x+Math.cos(t)*r,y,B.z+Math.sin(t)*r),n:1,tile:['snow','streak','smoke'],col:C.col,v:4,dir:[-Math.sin(t),.3,Math.cos(t)],spread:.05,size:[.5,.12],life:.4,vr:4,add:.2})}for(let j=0;j<2;j++){const t=i*.3+j*3.14;puff({at:V3(M.x+Math.cos(t)*1.3*z,M.y+Math.sin(t)*.35,M.z+Math.sin(t)*1.3*z),n:1,tile:'spark',col:['#ffe29a'],size:[.34,.1],life:.4,drag:0,add:.9})}if((k*5|0)>n){n++;se('hit');shake(.08);slash(b,n%2?'#ffffff':'#a8e4ff',n*1.3)}});for(let q=0;q<3;q++)blast(M,['#ffffff','#8fd8ff','#ffe29a'][q],2.4*z+q*.8,430+q*130);puff({at:M,n:52,tile:['snow','star','rock'],col:C.col,v:9,size:[.45,.05],life:1.1,g:2,vr:6,add:.3});crack(B,'#cfeaff',2.2*z);shake(.27);await pillar(B,'#a8e4ff',1.2*z,5.2,560)},
  /* 極 オルフェ: 金の光輪が空にひらき、光の槍がおりそそぐ */
  async tenrin(a,b,th){const C={...th,col:['#ffffff','#ffe27a','#a8e4ff'],lite:'#fffbe0',c:'#ffe27a',dark:'#0c0a22'};dim(1,C.dark);await gather(a,C,true);hakiBurst(foot(a),3);const M=mid(b),B=foot(b),z=Math.max(1,b.h/1.7);aim(M,1.06);circle(B,'#ffe27a',2*z,2900);const g=mat('#ffd86a',{}),R=new T.Group(),r1=new T.Mesh(new T.TorusGeometry(1,.035,8,48),g),r2=new T.Mesh(new T.TorusGeometry(.74,.022,8,40),g);R.add(r1,r2);for(let i=0;i<12;i++){const c=new T.Mesh(new T.ConeGeometry(.05,i%3?.22:.42,6),g),t=i/12*6.283;c.position.set(Math.cos(t)*1.12,Math.sin(t)*1.12,0);c.rotation.z=t-1.571;R.add(c)}R.position.set(B.x,3.15,B.z);R.rotation.x=1.35;arena.add(R);const m=glowMat('#ffffff','#ffe27a',{ai:1,ar:1,add:.5}),geo=new T.OctahedronGeometry(1,0),L=[];try{se('hush');await tween(560,k=>{R.scale.setScalar((.2+.95*k)*z);R.rotation.z=k*2;lit(R.position,'#ffe27a',9*k)});for(let i=0;i<7;i++){const t=i/7*6.283,o=add3(geo,m,V3(B.x+Math.cos(t)*.85*z*(i?1:0),3.2,B.z+Math.sin(t)*.7*z*(i?1:0)));o.scale.set(.07,.7,.07);o.userData.d=i?i*.09:.72;L.push(o)}await tween(1050,k=>{R.rotation.z=2+k*2.4;for(const o of L){const t=clamp((k-o.userData.d)/.13);if(o.userData.x)continue;o.position.y=3.2-t*t*2.7;if(t>=1){o.userData.x=1;const f=o===L[0];se(f?'big':'hit');shake(f?.24:.07);puff({at:o.position,n:f?40:8,tile:['spark','star','streak'],col:C.col,v:f?8:5,dir:[0,1,0],spread:.9,size:[.42,.04],life:.7,add:.6});pillar(V3(o.position.x,0,o.position.z),'#ffe9a0',f?1.1*z:.22,f?5:2.4,f?620:340);if(f)o.visible=false}}lit(M,'#ffe27a',9)});flashScreen('#fffbe0',.85);for(let q=0;q<3;q++)blast(M,['#ffffff','#ffe27a','#a8e4ff'][q],2.4*z+q*.8,430+q*130);crack(B,'#ffe27a',2.2*z);await wait(420)}finally{drop(L);arena.remove(R);g.dispose?.();geo.dispose();m.dispose()}},
  /* 極 セラフィ: 光の羽が舞い、天の聖剣で十字に切る。取り憑かれている時は赤と黒 */
  async tensho(a,b,th){const bad=a.id==='serad'||a.look==='serad',C={...th,col:bad?['#ff5a5a','#c81e2e','#2a0810']:['#ffffff','#ffe29a','#a8ffd8'],lite:bad?'#ff9a8a':'#ffffff',c:bad?'#ff3a4a':'#c8ffe4',dark:bad?'#160206':'#061a1c'};dim(1,C.dark);await gather(a,C,true);hakiBurst(foot(a),bad?4:3);const M=mid(b),B=foot(b),A=mid(a),z=Math.max(1,b.h/1.7);aim(M,1);circle(B,C.c,1.9*z,2700);let i=0;await tween(620,k=>{for(let j=0;j<4;j++){const t=i++*.62+k*6;puff({at:V3(A.x+Math.cos(t)*1.2,A.y-.8+(i%12)*.18,A.z+Math.sin(t)*1.2),n:1,tile:'leaf',col:C.col,v:.8,dir:[0,1,0],size:[.42,.12],life:.6,vr:3,add:bad?.15:.5})}lit(A,C.c,8*k)});nudge(a,.3,-.2,.16,190);se('dash');for(const q of[-1,1]){tween(230,k=>{for(let j=0;j<7;j++){const u=(j/6*2-1)*.9,p=A.clone().lerp(M,k);puff({at:V3(p.x+u*.35*q,p.y+u,p.z),n:1,tile:'streak',col:C.col,size:[.7,.12],life:.24,drag:0,rot:1.2*q,add:bad?.35:.8})}});await wait(110)}await wait(120);se('hush');await wait(120);for(let q=0;q<4;q++){se('hit');slash(b,q%2?C.c:'#ffffff',[.8,-.8,0,1.57][q]);puff({at:M,n:10,tile:['streak','leaf'],col:C.col,v:8,size:[.6,.06],life:.4,add:.5});shake(.09);await wait(q<3?85:160)}se('big');navigator.vibrate?.(90);flashScreen(bad?'#ff6a6a':'#ffffff',.7);for(let q=0;q<3;q++)blast(M,[C.lite,C.c,bad?'#4a0a16':'#ffe29a'][q],2.4*z+q*.8,430+q*130);puff({at:M,n:50,tile:['leaf','star','spark'],col:C.col,v:8,size:[.48,.06],life:1.2,g:1,vr:5,add:bad?.2:.5});crack(B,C.c,2.2*z);shake(.26);tween(460,k=>puff({at:M.clone().lerp(A,k),n:2,r:.14,tile:['plus','leaf'],col:C.col,size:[.34,.05],life:.45,add:.6}));await pillar(B,C.c,1.15*z,5.2,560)},
  /* 幻 アウロラ: 夜空いちめんの極光が、うずをまいて、天蓋ごと落ちてくる */
  async kyokuya(a,b,th){const N=['#5affc0','#5ad8ff','#a88aff','#ff8ae0'],C={...th,col:['#ffffff',...N],lite:'#eafff6',c:'#5affc0',dark:'#02060f'};dim(1,C.dark);await gather(a,C,true);hakiBurst(foot(a),4);const M=mid(b),B=foot(b),A=mid(a),z=Math.max(1,b.h/1.7);aim(M,1.1);circle(B,'#5affc0',2.1*z,3800);let i=0;const veil=(k,w)=>{for(let j=0;j<(calm?3:6);j++){const u=i++*.381966%1,t=u*6.283,q=Math.sin(t*3+k*7)*.16;puff({at:V3(B.x+Math.cos(t+k*w)*(1.55*z+q),2.75+q,B.z+Math.sin(t+k*w)*(1.55*z+q)),n:1,tile:'streak',col:[N[(u*4|0)%4]],size:[.95,.75],life:.5,drag:0,rot:1.57,add:.5,a:.6})}};se('hush');await tween(900,k=>{veil(k,1);lit(V3(B.x,2.8,B.z),N[(k*4|0)%4],8)});let n=0;const s=toward(a,b);se('shot');await tween(900,k=>{veil(1+k,3);for(let j=0;j<4;j++){const u=Math.random(),p=A.clone().lerp(M,u),t=u*14+k*18;p.y+=Math.sin(t)*.28;p.x+=s.z*Math.cos(t)*.28;p.z-=s.x*Math.cos(t)*.28;puff({at:p,n:1,tile:['streak','spark'],col:[N[(u*4|0)%4],'#ffffff'],v:5,dir:[s.x,0,s.z],spread:.05,size:[.6,.12],life:.35,add:.7})}if((k*6|0)>n){n++;se('hit');shake(.07);slash(b,N[n%4],n*1.1)}lit(M,N[n%4],10)});se('hush');await wait(210);await tween(190,k=>{for(let j=0;j<10;j++){const t=j/10*6.283,r=(1.6-1.1*k)*z;puff({at:V3(B.x+Math.cos(t)*r,2.9-2.6*k*k,B.z+Math.sin(t)*r),n:1,tile:'streak',col:[N[j%4],'#ffffff'],v:9,dir:[0,-1,0],spread:.02,size:[.9,.2],life:.3,rot:1.57,add:.8})}});se('big');navigator.vibrate?.(140);flashScreen('#eafff6',.95);for(let q=0;q<5;q++)blast(M,['#ffffff',...N][q],2.4*z+q*.7,440+q*120);puff({at:M,n:64,tile:['star','spark','streak'],col:C.col,v:9,size:[.55,.05],life:1.3,add:.55,vr:6});crack(B,'#5affc0',2.5*z);shake(.3);N.slice(1).forEach((c,q)=>wait(110*q).then(()=>pillar(V3(B.x+(q-1)*.75*z,0,B.z),c,.45*z,4.6,520)));await pillar(B,'#5affc0',1.4*z,5.6,780)}
});
/* キャラの絵の中の、目の位置[左から%, 上から%, 目の間の%]。faces-make.js で作る */
const FACE={"rein":[50,40,15],"serad":[50,40,15],"sera+":[50,40,15],"orfe":[50,40,15],"rein+":[50,40,15],"sera":[50,40,15],"orfe+":[50,40,15],"kurum":[52,46,12],"tont":[55,52,15],"kram":[51,30,17],"homu":[50,40,15],"kurum+":[47,42,11],"tont+":[54,49,14],"kram+":[52,38,10],"homu+":[50,40,15],"yumo":[51,40,21],"roso":[51,59,17],"cari":[50,40,15],"hiro":[50,40,15],"yumo+":[54,38,20],"roso+":[53,62,13],"cari+":[50,40,15],"hiro+":[50,40,15],"hiira":[51,43,15],"fuku":[54,42,14],"momi":[56,45,10],"auro":[50,40,15],"hiira+":[51,40,12],"fuku+":[53,51,14],"momi+":[56,43,9],"auro+":[50,40,15],"sigu+":[47,52,15],"noel":[54,48,22],"noel+":[52,51,14],"norg":[50,40,15],"tomo":[50,47,23],"kishin":[50,40,15],"kirara+":[52,47,14],"crys":[56,41,11],"neji":[56,41,22],"neji+":[50,37,15],"myco":[52,42,10],"kirara":[57,42,27],"tomo+":[52,46,15],"sigu":[47,52,15],"gouz":[52,32,11],"ryuz":[59,54,6],"haya":[64,30,10],"gin":[55,37,10],"don+":[57,41,8],"tate+":[45,45,15],"tsuba+":[49,42,6],"nagi":[62,33,8],"akat":[45,40,7],"don":[54,35,9],"tate":[46,43,15],"nagi+":[58,40,7],"gan+":[61,43,8],"gouz+":[46,40,10],"ryuz+":[55,54,6],"take":[45,41,8],"tsuba":[44,35,7],"mugen":[50,52,6],"gan":[63,36,9],"take+":[47,44,7],"haya+":[51,37,8],"gin+":[52,38,10],"akat+":[49,45,6],"mugen+":[50,57,5],"cat":[57,39,32],"mochi":[58,48,28],"mush":[54,58,22],"whale":[56,57,36],"golem":[54,46,18],"dark":[54,39,17],"koda":[56,51,26],"toki":[56,46,18],"frost":[57,44,21],"aoga":[54,31,37],"enja":[49,29,21],"yaku":[56,41,16],"kasu":[54,46,20],"okibi":[54,39,14],"iburi":[55,36,17],"yuki+":[54,43,19],"aoga+":[56,36,26],"enja+":[52,37,16],"yaku+":[53,51,13],"kasu+":[54,48,14],"okibi+":[53,42,12],"hoku+":[54,42,15],"turtle+":[62,49,22],"pen+":[55,36,19],"dragon+":[53,42,16],"moon+":[55,52,17],"koda+":[55,52,21],"bear":[55,45,27],"rabbit":[53,46,19],"sheep":[62,36,22],"deer":[55,47,21],"jelly":[54,56,20],"poco":[57,57,26],"yoru":[55,41,29],"yuki":[58,37,28],"griff":[55,44,14],"kawa":[58,45,32],"kuro":[52,48,19],"haro":[61,33,31],"kun":[47,44,15],"kaio":[54,41,18],"hoku":[53,48,22],"sora+":[54,40,16],"kawa+":[56,49,25],"kuro+":[52,46,17],"haro+":[58,38,22],"kun+":[49,52,12],"kaio+":[48,41,16],"cat+":[57,41,24],"mochi+":[56,53,22],"mush+":[53,60,15],"whale+":[54,60,30],"poco+":[55,59,21],"yoru+":[53,39,20],"turtle":[64,49,24],"pen":[54,39,23],"dragon":[56,33,19],"moon":[55,48,21],"tree":[53,57,15],"ruri":[54,54,20],"popo":[56,52,23],"sora":[55,42,20],"hino":[58,34,27],"shino":[57,42,31],"garu":[54,35,20],"sumi":[52,40,14],"shien":[55,41,5],"koku":[53,40,12],"toki+":[54,48,14],"hino+":[56,35,19],"shino+":[57,39,21],"garu+":[53,46,16],"sumi+":[54,45,12],"shien+":[54,40,4],"koku+":[52,41,10],"bear+":[56,45,21],"rabbit+":[54,45,15],"sheep+":[58,44,16],"deer+":[54,54,17],"ruri+":[53,51,16],"popo+":[57,45,19]};
/* ---------- 大技のカットイン ----------
   ななめの光が走る → 帯が開いて、目もとのアップが飛びこむ → 目が光る → 技の名前が1文字ずつ打ちつけられる → 光って閉じる
   属性ごとに、帯の中の模様(火、水、草、無、幻)が変わる。絵の目の位置は faces.js */
const CUT={fire:['#fff3a0','#ffb42e','#ff5a1e','#a8141c','#2a0508'],water:['#ffffff','#a8ecff','#3a94ff','#1c3fb4','#050c2e'],leaf:['#f4ffb8','#a8f04a','#2fae4a','#0f5a3a','#03180f'],plain:['#ffffff','#ffe27a','#b26aff','#4a2aa8','#0e0626'],myth:['#ffffff','#8ff4ff','#ff6ad0','#2a1452','#020208']};
/* 帯の中の動く模様を1こま描く。k=0〜1 d=進む向き */
function cutDraw(x,W,H,k,kind,d,L){const C=CUT[kind],t=k*1.5,g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,C[4]);g.addColorStop(.35,C[3]);g.addColorStop(.62,C[2]);g.addColorStop(1,C[4]);x.globalCompositeOperation='source-over';x.fillStyle=g;x.fillRect(0,0,W,H);x.save();if(d<0){x.translate(W,0);x.scale(-1,1)}
  x.globalCompositeOperation='lighter';
  /* 流れる光のすじ */
  for(const l of L){const X=((l.x+t*l.v)%1.6-.3)*W,Y=l.y*H,w=l.w*W;const q=x.createLinearGradient(X-w,0,X,0);q.addColorStop(0,'#0000');q.addColorStop(1,C[l.c]);x.globalAlpha=l.a;x.fillStyle=q;x.fillRect(X-w,Y,w,l.h*H)}
  x.globalAlpha=1;
  if(kind==='fire')for(let j=0;j<3;j++){x.fillStyle=[C[3],C[2],C[1]][j];x.globalAlpha=[.8,.6,.45][j];x.beginPath();x.moveTo(0,H);for(let i=0;i<=26;i++){const p=i/26,n=Math.sin(p*17+j*2-t*9)*.5+Math.sin(p*39-t*17+j)*.3;x.lineTo(p*W,H-H*(.2-j*.045)*(1.1+n)-(i%2)*H*.13)}x.lineTo(W,H);x.fill()}
  if(kind==='water')for(let j=0;j<4;j++){x.strokeStyle=C[j%3];x.lineWidth=H*(.05-j*.009);x.globalAlpha=.5;x.beginPath();for(let i=0;i<=40;i++){const p=i/40,Y=H*(.72+j*.07)+Math.sin(p*7-t*7+j)*H*.09;i?x.lineTo(p*W,Y):x.moveTo(0,Y)}x.stroke()}
  if(kind==='leaf')for(let i=0;i<22;i++){const p=(i*.137+t*(.5+i%4*.16))%1.2-.1,s=H*(.05+i%3*.03);x.save();x.translate(p*W,H*((i*.317)%1)+Math.sin(t*5+i)*H*.05);x.rotate(t*5+i);x.fillStyle=C[1+i%2];x.globalAlpha=.6;x.beginPath();x.ellipse(0,0,s,s*.36,0,0,7);x.fill();x.restore()}
  if(kind==='plain'||kind==='myth')for(let i=0;i<26;i++){const p=(i*.173+t*(.3+i%5*.12))%1.2-.1,s=H*(.012+i%4*.012)*(1+.5*Math.sin(t*14+i*2));x.save();x.translate(p*W,H*((i*.271)%1));x.fillStyle=kind==='myth'?`hsl(${(i*31+t*200)%360} 100% 75%)`:C[i%2];x.globalAlpha=.85;x.beginPath();for(let a=0;a<8;a++){const r=a%2?s*.28:s*1.6;x.lineTo(Math.cos(a*.7854)*r,Math.sin(a*.7854)*r)}x.fill();x.restore()}
  if(kind==='myth')for(let j=0;j<3;j++){if(((t*11+j*1.7)|0)%3)continue;const r=seedRnd((t*22|0)*7+j);x.strokeStyle=C[j%3];x.lineWidth=H*.012;x.shadowColor=C[1];x.shadowBlur=H*.08;x.globalAlpha=1;x.beginPath();let X=W*r();x.moveTo(X,0);for(let i=1;i<9;i++){X+=(r()-.5)*W*.2;x.lineTo(X,H*i/8)}x.stroke();x.shadowBlur=0}
  x.restore();x.globalAlpha=1}
async function cutin(q,m){const el=$('cutin'),foe=q===F,d=foe?-1:1,myth=m.r===6,kind=myth?'myth':m.type,C=CUT[kind],id=q.look in PICS?q.look:q.id,pic=PICS[id],D=myth?1750:m.mega?1450:1250,W=innerWidth,H=fullH(),B=Math.min(H*.46,W*.86,380);
  let[fx,fy,gap]=FACE[id]||[50,42,20];const iw=clamp(Math.min(W,520)*.25/(gap/100),B*1.15,B*2.1),cx=W*(foe?.62:.38),ex=foe?100-fx:fx,left=cx-iw*ex/100,top=B*.44-iw*fy/100,mask=`-webkit-mask:url(${pic}) center/100% 100%;mask:url(${pic}) center/100% 100%`,box=`left:${left}px;top:${top}px;width:${iw}px;height:${iw}px`,name=[...m.name],fs=Math.min(W*.85/(name.length+.4),B*.27,78);
  el.className=(foe?'foe ':'')+(myth?'myth':'');el.style.setProperty('--a',C[0]);el.style.setProperty('--b',C[1]);el.style.setProperty('--c',C[2]);el.style.setProperty('--d',C[3]);
  el.innerHTML=`<i class="cb"></i><div class="cw" style="height:${B}px"><div class="cc"><canvas></canvas><div class="cg" style="${box};${mask};background:${C[2]}"></div><div class="cg" style="${box};${mask};background:${C[0]}"></div><img alt="" src="${pic}" style="${box}"><i class="cs"></i></div><i class="ce"></i><i class="ce lo"></i><i class="cf" style="left:${cx+(foe?-1:1)*iw*gap/200}px;top:${B*.44}px"></i><p style="font-size:${fs}px"><small>${q.name}</small><b>${name.map(c=>`<span>${c}</span>`).join('')}</b></p></div><i class="cl"></i>`;
  el.hidden=false;se('charge');if(calm){await wait(900);el.hidden=true;return}
  const g=s=>el.querySelector(s),an=(e,f,o)=>e.animate(f,{fill:'both',easing:'cubic-bezier(.1,.8,.2,1)',...o}),T0=140,mir=foe?' scaleX(-1)':'',cv=g('canvas'),r=Math.min(devicePixelRatio||1,1.5);cv.width=W*1.1*r;cv.height=B*r;const x=cv.getContext('2d'),R=seedRnd(name.length*13+3),L=Array.from({length:46},()=>({x:R()*1.6,y:R(),v:1.1+R()*2.6,w:.2+R()*.7,h:.004+R()**3*.05,c:R()*3|0,a:.25+R()*.5}));
  /* 光が走る */
  an(g('.cl'),[{transform:`rotate(-8deg) translateX(${-120*d}%) scaleY(1)`},{transform:`rotate(-8deg) translateX(0) scaleY(1)`,offset:.55},{transform:'rotate(-8deg) translateX(0) scaleY(14)',opacity:.9,offset:.8},{transform:'rotate(-8deg) translateX(0) scaleY(30)',opacity:0}],{duration:300,easing:'ease-in'});
  an(g('.cb'),[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.88},{opacity:0}],{duration:D,easing:'linear'});
  an(g('.cw'),[{transform:'rotate(-8deg) scale(1.1,0)'},{transform:'rotate(-8deg) scale(1.1,1.08)',offset:.13},{transform:'rotate(-8deg) scale(1.1,1)',offset:.2},{transform:'rotate(-8deg) scale(1.1,1)',offset:.9},{transform:'rotate(-8deg) scale(1.3,.01)'}],{duration:D-T0,delay:T0,easing:'linear'});
  /* 顔のアップ。色の影が、おくれて重なる */
  const im=g('img'),[g1,g2]=el.querySelectorAll('.cg'),K=(a,b,c)=>[{transform:`rotate(8deg) translateX(${-a*d}px) scale(1.5)${mir}`,opacity:0},{transform:`rotate(8deg) translateX(${b*d}px) scale(1.06)${mir}`,opacity:1,offset:.24},{transform:`rotate(8deg) translateX(${(b+c)*d}px) scale(1)${mir}`,opacity:1,offset:.9},{transform:`rotate(8deg) translateX(${(b+W*.7)*d}px) scale(1.1)${mir}`,opacity:1}],o={duration:D-T0,easing:'linear'};
  an(im,K(W*.9,-6,12),{...o,delay:T0});an(g2,K(W*.9,-20,8),{...o,delay:T0+30});an(g1,K(W*.9,-40,-6),{...o,delay:T0+60});
  /* 目が光る */
  an(g('.cf'),[{transform:'translate(-50%,-50%) scale(0) rotate(0)',opacity:1},{transform:'translate(-50%,-50%) scale(1.25) rotate(50deg)',opacity:1,offset:.4},{transform:'translate(-50%,-50%) scale(0) rotate(110deg)',opacity:0}],{duration:420,delay:D*.33,easing:'ease-out'});
  an(g('.cs'),[{transform:'translateX(-130%) skewX(-20deg)'},{transform:'translateX(330%) skewX(-20deg)'}],{duration:420,delay:D*.36,easing:'ease-in'});
  /* 技の名前 */
  an(g('small'),[{opacity:0,transform:`translateX(${-40*d}px)`},{opacity:1,transform:'none'}],{duration:180,delay:T0+150});
  const gapT=Math.min(45,260/name.length);el.querySelectorAll('p span').forEach((e,i)=>an(e,[{opacity:0,transform:'scale(3.4) rotate(-14deg)'},{opacity:1,transform:'scale(.88)',offset:.65},{opacity:1,transform:'none'}],{duration:210,delay:T0+200+i*gapT,easing:'ease-in'}));
  const hitAt=T0+200+(name.length-1)*gapT+140;setTimeout(()=>{if(el.hidden)return;se('hit');flashScreen(C[0],.35);g('.cw').style.setProperty('--g','1');an(el,[{translate:'0 0'},{translate:'7px -6px'},{translate:'-6px 5px'},{translate:'3px -2px'},{translate:'0 0'}],{duration:200,easing:'linear'})},hitAt);
  const t0=performance.now();await new Promise(z=>{const f=()=>{const k=(performance.now()-t0)/D;if(k>=1||el.hidden)return z();cutDraw(x,cv.width,cv.height,k,kind,d,L);requestAnimationFrame(f)};f();setTimeout(z,D+80)});
  if(!el.hidden)flashScreen(C[0],.6);el.hidden=true;el.innerHTML=''}
/* ===== 風景 =====  場所ごとに、空・地面・木や山を作る。部品は1つにまとめて軽くしています */
const seedRnd=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* 向こう側(相手の後ろ)の向きと、右の向き。地図と対戦のカメラはこの向きを見る */
const VIEW=.62,FAR=V3(-Math.sin(VIEW),0,-Math.cos(VIEW)),SIDE=V3(Math.cos(VIEW),0,-Math.sin(VIEW)),spot=(s,t,y=0)=>V3(SIDE.x*s+FAR.x*t,y,SIDE.z*s+FAR.z*t);
const world3=new T.Group();world3.renderOrder=-10;scene.add(world3);
const fogU={fogC:{value:new T.Color()},far:{value:26}};
const landMove='attribute vec2 fx;varying float vGlow;varying float vD;uniform float beat;\nvoid main(){vGlow=fx.y;',landPos='vec3 transformed=position;transformed.x+=sin(beat*1.5+position.x*.7+position.z)*.05*fx.x*max(0.,position.y);transformed.z+=cos(beat*1.2+position.z*.8)*.03*fx.x*max(0.,position.y);vD=length(position.xz);';
const landSkin=new T.MeshToonMaterial({vertexColors:true,gradientMap:ramp4});landSkin.customProgramCacheKey=()=>'land';
landSkin.onBeforeCompile=s=>{s.uniforms.beat=beat;Object.assign(s.uniforms,fogU);s.vertexShader=s.vertexShader.replace('void main() {',landMove).replace('#include <begin_vertex>',landPos);s.fragmentShader=s.fragmentShader.replace('void main() {','varying float vGlow;varying float vD;uniform vec3 fogC;uniform float far;\nvoid main(){').replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.3+.05,vGlow);outgoingLight=mix(outgoingLight,fogC,smoothstep(7.,far,vD)*.72);\n#include <opaque_fragment>')};
const landLine=new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide});landLine.customProgramCacheKey=()=>'landline';
landLine.onBeforeCompile=s=>{s.uniforms.beat=beat;Object.assign(s.uniforms,fogU);s.vertexShader=s.vertexShader.replace('void main() {',landMove).replace('#include <begin_vertex>',landPos+'transformed+=normal*(.014+vD*.0022);');s.fragmentShader=s.fragmentShader.replace('void main() {','varying float vD;uniform vec3 fogC;uniform float far;\nvoid main(){').replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight*outgoingLight*.4+vec3(.012,.008,.03),fogC,smoothstep(7.,far,vD)*.75);\n#include <opaque_fragment>')};
/* 形をためて、最後に1つのメッシュにする */
function baker(){const P=[],N=[],C=[],F=[],I=[],m=new T.Matrix4(),nm=new T.Matrix3(),v=V3(),q=new T.Quaternion(),e=new T.Euler();
  const add=(geo,col,p,s=1,r=[0,0,0],o={})=>{const S=typeof s==='number'?V3(s,s,s):V3(...s);m.compose(p.isVector3?p:V3(...p),q.setFromEuler(e.set(...r)),S);nm.getNormalMatrix(m);const a=geo.attributes.position,n=geo.attributes.normal,b=P.length/3,c=hex(col).map(lin),d=o.to?hex(o.to).map(lin):c;let lo=1e9,hi=-1e9;if(o.to)for(let i=0;i<a.count;i++){lo=Math.min(lo,a.getY(i));hi=Math.max(hi,a.getY(i))}
    for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);const k=o.to?(v.y-lo)/(hi-lo):0;v.applyMatrix4(m);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);C.push(c[0]+(d[0]-c[0])*k,c[1]+(d[1]-c[1])*k,c[2]+(d[2]-c[2])*k);F.push(o.s||0,o.g||0)}
    if(geo.index)for(let i=0;i<geo.index.count;i++)I.push(geo.index.getX(i)+b);else for(let i=0;i<a.count;i++)I.push(i+b)};
  return{add,mesh(edge=true){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('fx',new T.Float32BufferAttribute(F,2));g.setIndex(I);const o=new T.Mesh(g,landSkin);o.frustumCulled=false;if(edge){const l=new T.Mesh(g,landLine);l.frustumCulled=false;o.add(l)}return o}}}
const G3={ball:new T.IcosahedronGeometry(1,3),rock:(()=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1+Math.sin(p.getX(i)*5+p.getY(i)*7+p.getZ(i)*3)*.13;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}g.computeVertexNormals();return g})(),cone:new T.ConeGeometry(1,1,18,4),cyl:new T.CylinderGeometry(1,1,1,16,3),trunk:new T.CylinderGeometry(.6,1,1,12,4),box:new T.BoxGeometry(1,1,1),gem:new T.OctahedronGeometry(1,0),
  peak:(()=>{const g=new T.LatheGeometry([[1,0],[.8,.16],[.58,.42],[.4,.72],[.29,.95],[.26,1],[.2,.96],[.16,.86],[0,.84]].map(p=>new T.Vector2(...p)),34),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+Math.sin(a*6)*.06+Math.sin(a*11+2)*.04;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();return g})(),
  frond:(()=>{const g=new T.SphereGeometry(1,10,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setXYZ(i,x+1,p.getY(i)*.12-(x+1)**2*.18,p.getZ(i)*.26*(1-Math.abs(x)*.4))}g.computeVertexNormals();return g})()};
/* 雲のもよう。毎回計算せず、最初に1回だけ画像にしておく */
const noiseTex=(()=>{const n=512,k=64,z=n/k,r=seedRnd(11),q=Array.from({length:k*k},()=>r()),d=new Uint8Array(n*n*4),e=v=>v*v*(3-2*v);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=x/z|0,j=y/z|0,u=e(x/z-i),v=e(y/z-j),I=(i+1)%k,J=(j+1)%k,o=(y*n+x)*4,a=q[i+j*k]*(1-u)+q[I+j*k]*u,b=q[i+J*k]*(1-u)+q[I+J*k]*u;d[o]=d[o+1]=d[o+2]=255*(a*(1-v)+b*v);d[o+3]=255}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
/* 空: 色の移りかわり、雲、太陽や星 */
const sky=new T.Mesh(new T.SphereGeometry(42,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{t:beat,nz:{value:noiseTex},a:{value:new T.Vector3()},b:{value:new T.Vector3()},c:{value:new T.Vector3()},cl:{value:new T.Vector3()},k:{value:new T.Vector4()},md:{value:new T.Vector4()},sd:{value:V3()},sc:{value:new T.Vector3()}},
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float t;uniform sampler2D nz;uniform vec3 a,b,c,cl,sd,sc;uniform vec4 k,md;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){return texture2D(nz,p/64.).r;}
  void main(){vec3 v=normalize(d);float y=v.y;vec3 col=mix(c,b,smoothstep(-.02,.22,y));col=mix(col,a,smoothstep(.2,.75,y));float s=dot(v,normalize(sd));col=mix(col,sc,smoothstep(k.z,k.z+.004,s));col+=sc*.22*pow(max(0.,s),14.);
   vec2 p=v.xz/(abs(y)+.22)*1.5+vec2(t*.02,t*.008);float f=n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3)*.15;float m=smoothstep(.52,.56,f)*smoothstep(.02,.16,y)*k.x;float e=smoothstep(.6,.66,f);col=mix(col,mix(mix(cl,b,.32),cl,e),m);
   if(k.y>0.){vec2 g=vec2(atan(v.x,v.z)*22.,y*34.);vec2 i=floor(g);float r=h(i);vec2 q=fract(g)-.5;float st=step(.86,r)*smoothstep(.2,.0,length(q)+abs(q.x*q.y)*8.)*(.55+.45*sin(t*3.+r*90.));col+=st*k.y*smoothstep(.0,.15,y);float au=smoothstep(.3,.0,abs(y-.34-sin(v.x*5.+t*.3)*.07))*(.5+.5*sin(v.x*26.+v.z*14.+t))*k.w;col+=vec3(.15,.8,.75)*au*.35+vec3(.5,.2,.9)*au*.25*y*2.;}
   float sm=n(p*.8+vec2(t*.12,0.));col=mix(col,md.rgb*(.45+col*.8+sm*.5),md.a*(.75+sm*.4));gl_FragColor=vec4(col,1.);}`}));sky.renderOrder=-20;world3.add(sky);
/* 海や溶岩のゆれる面 */
/* 水面のもよう。最初に1回だけ計算して画像にしておく(毎回計算すると重いため) */
const cellTex=(()=>{const n=256,k=8,r=seedRnd(5),q=Array.from({length:k*k},()=>[r(),r()]),d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*k,v=y/n*k,i=u|0,j=v|0;let m=9;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const c=q[(i+a+k)%k+(j+b+k)%k*k];m=Math.min(m,Math.hypot(i+a+c[0]-u,j+b+c[1]-v))}const o=(y*n+x)*4;d[o]=d[o+1]=d[o+2]=Math.min(255,m*200);d[o+3]=255}
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
const liquid=(a,b,f,sp=1,sc=1)=>new T.ShaderMaterial({uniforms:{t:beat,m0:{value:cellTex},a:{value:new T.Vector3(...hex(a))},b:{value:new T.Vector3(...hex(b))},f:{value:new T.Vector3(...hex(f))},g:{value:new T.Vector3()},q:{value:new T.Vector2(sp,sc)}},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader:`uniform float t;uniform sampler2D m0;uniform vec3 a,b,f,g;uniform vec2 q;varying vec3 w;
  void main(){float d=length(w.xz);vec2 p=w.xz*q.y;p+=.22*vec2(sin(t*q.x+p.y*1.3),cos(t*q.x*.8+p.x*1.1));float m=texture2D(m0,p/8.+t*q.x*.006).r*1.275,m2=texture2D(m0,p/17.-t*q.x*.004+.3).r;vec3 col=mix(a,b,smoothstep(3.,17.,d)*.7+m2*.45);col=mix(col,f,smoothstep(.62,.72,m)*.85*(1.-smoothstep(9.,24.,d)));gl_FragColor=vec4(mix(col,g,smoothstep(12.,34.,d)*.85),1.);}`});
const dimQuad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:beat,o:{value:0},c:{value:new T.Color('#120b26')},r:{value:1}},blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:'varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,.99,1.);}',
  fragmentShader:'uniform float t,o,r;uniform vec3 c;varying vec2 u;void main(){vec2 p=vec2(u.x*r,u.y-.12);float a=atan(p.y,p.x)*22.,k=floor(a),h=fract(sin(k*91.7+floor(t*9.)*7.3)*4375.5);float l=step(.72,h)*smoothstep(.5,.2,abs(fract(a)-.5))*smoothstep(.45+h*.4,1.5,length(p));vec3 q=mix(pow(c,vec3(.4545)),vec3(1.),l*.4);gl_FragColor=vec4(q,o*.93);}'}));dimQuad.frustumCulled=false;{const g=new T.Group();g.renderOrder=-5;g.add(dimQuad);scene.add(g)}
/* ---- 場所ごとの設計 ----  sky=[上,中,地平線,雲] k=[雲の量,星,太陽の大きさ,オーロラ] */
const LAND={
  open:{sky:['#3f9bf0','#8fd3ff','#e6f8ff','#ffffff'],k:[1,0,.985,0],sun:'#fff6c8',ground:['#8fdc5a','#6cc24a','#b8ee7a'],rim:'#e8b04a',amb:['petal',['#ffffff','#ffd0e4','#fff2a8']]},
  grass:{sky:['#2f8f7a','#7fd0a0','#e2f8c0','#f2ffe0'],k:[.5,0,.985,0],sun:'#fffbd0',ground:['#4fa54a','#3a8a44','#86cc5a'],rim:'#8a5a35',amb:['leaf',['#c8f06a','#8fe04a','#fff2a8']]},
  water:{sky:['#1f8fe8','#6fd0ff','#e0fbff','#ffffff'],k:[1,0,.982,0],sun:'#fffbe0',ground:['#f7d992','#efc878','#ffe9b4'],rim:'#f2a07a',amb:['bubble',['#ffffff','#d0f6ff']]},
  hot:{sky:['#4a1030','#b8322e','#ff9a4a','#6a2030'],k:[.9,0,.99,0],sun:'#ffd84a',ground:['#6a4048','#543039','#8a5548'],rim:'#8c2a20',amb:['glow',['#ffd84a','#ff8a2e','#ff5a1e']]},
  shrine:{sky:['#060a26','#1a2263','#6a58b8','#3a3480'],k:[.3,1,.9915,.6],sun:'#fff4d0',ground:['#5a62a0','#525a98','#646cac'],rim:'#d9a94a',amb:['spark',['#ffe9ad','#ffffff','#b8ecff']]},
  dark:{sky:['#0d0a33','#2c1f6b','#7a4fc0','#4a3a94'],k:[.35,1,.991,1],sun:'#fff2c0',ground:['#5a4aa8','#463a90','#7a66cc'],rim:'#3a2c80',amb:['spark',['#ffffff','#ffe27a','#a8ecff']]},
  /* 第2章 */
  snow:{sky:['#1f4fa8','#7ab8ee','#eaf6ff','#ffffff'],k:[.8,.25,.986,.35],sun:'#fff6e0',ground:['#b9cfe8','#9dbbe0','#d0e0f2'],rim:'#7fb4e0',amb:['snow',['#ffffff','#e0f4ff']]},
  ruin:{sky:['#2450b0','#7fb0f4','#ffe3c0','#fff6ea'],k:[1,0,.982,0],sun:'#fff0b8',ground:['#a8cf7a','#d8ccb0','#c4dc90'],rim:'#d9a94a',amb:['petal',['#ffffff','#ffe9ad','#c8fff4']]},
  ash:{sky:['#1a1222','#5a3038','#e2783e','#4a343c'],k:[1.1,.15,.988,0],sun:'#ffb45a',ground:['#6e6670','#59525e','#837a80'],rim:'#c8702a',amb:['petal',['#d8d4da','#a8a2aa','#ff8a3a']]},
  /* 第3章 */
  glow:{sky:['#04101c','#0c2c3c','#1d6a6c','#123c4c'],k:[.35,.8,2,.5],sun:'#8ffcd8',ground:['#1f4a56','#183a4a','#2c6a66'],rim:'#3e3450',amb:['glow',['#8ffcd8','#ffe27a','#e0a0ff']]},
  geode:{sky:['#0a0a2a','#2a2a70','#6a78d0','#3a3a8c'],k:[.3,1,2,.7],sun:'#d8c8ff',ground:['#525c96','#454c84','#6874b4'],rim:'#6a5ac0',amb:['spark',['#ffffff','#a8ecff','#e0c0ff']]},
  mech:{sky:['#101626','#2f4458','#c89a5a','#4a5264'],k:[.7,.4,2,0],sun:'#ffd89a',ground:['#6a6658','#5a5850','#7e7866'],rim:'#8a5a2a',amb:['spark',['#ffd84a','#8ff4e8','#ffb45a']]},
  /* クリスマスイベント */
  xmas:{sky:['#060a28','#1a2a6a','#4a6ab8','#26346e'],k:[.55,.9,2,.8],sun:'#ffe9c0',ground:['#e4eeff','#cddcf6','#f4f8ff'],rim:'#5a6ab0',amb:['snow',['#ffffff','#d8ecff','#ffe9ad']]},
  /* クリスマスの追加ステージ: 赤いオーロラの夜 */
  holy:{sky:['#07030f','#2a0a24','#8a2436','#2e1026'],k:[.5,.7,2,1],sun:'#ffb0a0',ground:['#2c2734','#221e2a','#3a3342'],rim:'#7a5a2a',amb:['petal',['#3a0c16','#a01c30','#ffd0a0']]},
  /* クリスマスのガシャの神殿(形は yule.js) */
  yule:{sky:['#03061a','#0a1546','#2c4a92','#18265c'],k:[.35,.95,1.6,.7],sun:'#ffe9c0',ground:['#7f96cc','#6a80b8','#a6bae4'],rim:'#c8963c',amb:['snow',['#ffffff','#d8ecff','#ffffff']]}};
const HILL={open:[6.2,1.6,1,3],grass:[6.2,1.8,2,8],water:[2.75,-7,0,12],hot:[6.2,1.5,4,21],dark:[6.2,1.2,5,30],shrine:[6.2,.5,3,7],snow:[6.2,2.1,1.6,44],ruin:[4.6,-9,0,52],ash:[6.2,1.1,2.4,61],glow:[6.2,1.6,3,71],geode:[4.4,-3,0,73],mech:[6.2,.6,2,79],xmas:[6.2,2,1.6,83],holy:[6.2,.3,2,89],yule:[6.2,.5,3,7]};/* 平らな広さ、起伏、形の種、置く物の種 */
const LAMPX=[-1.6,1,3.6,6.2,8.8],LAMPZ=2.35;
const lands={};let land=null,spins=[];
const hAt=(x,z,flat,amp,r)=>{const d=Math.hypot(x,z),k=clamp((d-flat)/7);if(amp<0)return-.17+k*k*amp*(.6+.2*Math.sin(Math.atan2(z,x)*3));return-.17+k*k*amp*(.5+.5*Math.sin(x*.42+r)*Math.cos(z*.37+r*2)+.25*Math.sin(x*.9+z*.7))};
/* まるい場所(flat)の外に、ばらばらに置く */
function scatter(r,n,a,b,f,skip=0){for(let i=0;i<n;i++){const t=i/n*6.283+r()*.5,d=a+(b-a)*r(),x=Math.cos(t)*d,z=Math.sin(t)*d;if(skip&&x*FAR.x+z*FAR.z>d*skip)continue;if(d>3.6&&(-x>d*.72||-(x*FAR.x+z*FAR.z)>d*.72))continue;f(x,z,.75+r()*.6,r)}}
const PROP={
  tree(b,x,y,z,s,c=['#3fae4a','#5fcc52','#2f8f44'],t='#8a5a35'){b.add(G3.trunk,t,[x,y+.45*s,z],[.13*s,1*s,.13*s]);for(const[X,Y,Z,r,i]of[[0,1.35,0,.62,0],[-.38,1.12,.18,.42,2],[.4,1.16,.1,.44,2],[.05,1.72,.05,.42,1]])b.add(G3.ball,c[i],[x+X*s,y+Y*s,z+Z*s],[r*s,r*.88*s,r*s],[0,0,0],{s:.7})},
  pine(b,x,y,z,s,c='#2f8a55',l='#5fc07a'){b.add(G3.trunk,'#7a4e30',[x,y+.25*s,z],[.12*s,.6*s,.12*s]);for(let i=0;i<3;i++)b.add(G3.cone,c,[x,y+(.85+i*.52)*s,z],[(.72-i*.17)*s,.85*s,(.72-i*.17)*s],[0,i,0],{s:.6,to:l})},
  rock(b,x,y,z,s,c='#b0a898'){b.add(G3.rock,c,[x,y+.15*s,z],[.5*s,.4*s,.45*s],[0,x*3,0])},
  flower(b,x,y,z,s,c){b.add(G3.cyl,'#4fae4a',[x,y+.12*s,z],[.018,.26*s,.018],[0,0,0],{s:1});for(let i=0;i<5;i++)b.add(G3.ball,c,[x+Math.cos(i*1.257)*.075*s,y+.27*s,z+Math.sin(i*1.257)*.075*s],[.055*s,.03*s,.055*s],[0,0,0],{s:1});b.add(G3.ball,'#ffd84a',[x,y+.285*s,z],.04*s,[0,0,0],{s:1})},
  tuft(b,x,y,z,s,c='#4fae4a',l='#b0ea6a'){for(const q of[-.5,-.1,.35])b.add(G3.cone,c,[x+q*.12*s,y+.14*s,z+q*.06],[.035*s,.36*s,.035*s],[0,0,-q*.7],{s:1.2,to:l})},
  shroom(b,x,y,z,s,c='#e2553c'){b.add(G3.trunk,'#fff0d2',[x,y+.5*s,z],[.2*s,1.1*s,.2*s]);b.add(G3.ball,c,[x,y+1.05*s,z],[.72*s,.42*s,.72*s],[0,0,0],{s:.2});for(let i=0;i<6;i++)b.add(G3.ball,'#fff4cc',[x+Math.cos(i*1.05)*.5*s,y+1.28*s,z+Math.sin(i*1.05)*.5*s],[.11*s,.07*s,.11*s],[0,0,0],{g:.6,s:.2})},
  palm(b,x,y,z,s,l=.3){let X=x,Y=y;for(let i=0;i<6;i++){b.add(G3.cyl,i%2?'#b07a46':'#c48e58',[X,Y+.2*s,z],[(.14-i*.012)*s,.46*s,(.14-i*.012)*s],[0,0,-l*.35*(i/3)],{s:.15});X+=l*.06*i*s;Y+=.38*s}for(let i=0;i<7;i++)b.add(G3.frond,'#3fae5a',[X,Y+.05,z],[.62*s,.7*s,.7*s],[0,i*.9,.25],{s:.6,to:'#8fe06a'});for(let i=0;i<3;i++)b.add(G3.ball,'#8a5a35',[X+Math.cos(i*2.1)*.14*s,Y-.1*s,z+Math.sin(i*2.1)*.14*s],.11*s)},
  crystal(b,x,y,z,s,c='#7fe0ff',g=.45){b.add(G3.gem,c,[x,y+.5*s,z],[.2*s,.75*s,.2*s],[.1,x,.12],{g});b.add(G3.gem,c,[x+.24*s,y+.28*s,z+.05],[.13*s,.45*s,.13*s],[0,z,-.35],{g});b.add(G3.gem,c,[x-.2*s,y+.24*s,z],[.11*s,.38*s,.11*s],[0,x,.4],{g})},
  tower(b,x,y,z,r,h,c='#6a58b8',roof='#e2447a'){b.add(G3.cyl,c,[x,y+h/2,z],[r,h,r]);b.add(G3.cyl,'#8a78d8',[x,y+h,z],[r*1.18,r*.35,r*1.18]);b.add(G3.cone,roof,[x,y+h+r*1.35,z],[r*1.3,r*2.5,r*1.3],[0,0,0],{to:'#ff9fc4'});b.add(G3.ball,'#ffe27a',[x,y+h+r*2.7,z],r*.18,[0,0,0],{g:1});for(let k=0;k<3;k++)for(const s of[-1,1]){const a=VIEW+s*.5+(k%2)*.4;b.add(G3.ball,'#ffe88a',[x+Math.sin(a)*r,y+h*(.3+k*.25),z+Math.cos(a)*r],[r*.17,r*.28,r*.17],[0,0,0],{g:1})}}};
/* 大きな目印: 遠くの景色の主役。sides は置く向き */
function buildLand(id){const L=LAND[id],b=baker(),[fl,am,ph,sd]=HILL[id],r=seedRnd(sd),g=new T.Group(),H=(x,z)=>hAt(x,z,fl,am,ph);
  const R=new T.RingGeometry(.01,30,64,44);R.rotateX(-Math.PI/2);{const p=R.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i),p.getZ(i)));R.computeVertexNormals()}
  /* 地面は、場所によって色のむらをつける */
  const gb=baker();gb.add(R,L.ground[0],[0,0,0]);const gm=gb.mesh(false),gc=gm.geometry.attributes.color,gp=gm.geometry.attributes.position,cs=L.ground.map(c=>hex(c).map(lin));for(let i=0;i<gc.count;i++){const x=gp.getX(i),z=gp.getZ(i),q=Math.sin(x*1.1+z*.6)+Math.sin(z*1.4-x*.5)+Math.sin(x*2.7)*.4,k=q>.75?2:q<-.6?1:0;gc.setXYZ(i,...cs[k])}g.add(gm);
  const sides=[[0,1],[Math.PI/2-VIEW-.02+Math.PI/2,1]].map(([a])=>a),dir=(a,d,s=0)=>{const f=a?V3(1,0,.12):FAR,q=a?V3(-.12,0,1):SIDE;return V3(f.x*d+q.x*s,0,f.z*d+q.z*s)};
  if(id==='open'){scatter(r,34,7,13,(x,z,s)=>r()<.65?PROP.tree(b,x,H(x,z),z,s*1.15,r()<.2?['#ff9fc0','#ffc4d8','#f07fa8']:undefined):PROP.pine(b,x,H(x,z),z,s*1.2),.93);scatter(r,46,2.6,6.5,(x,z,s)=>r()<.5?PROP.flower(b,x,-.17,z,s*1.2,any1(['#ff7fa8','#ffffff','#8fb4ff','#ff9a4a'])):PROP.tuft(b,x,-.17,z,s));
    for(const a of[0,1]){const p=dir(a,12.5,a?-1.6:-1.4),y=H(p.x,p.z);b.add(G3.trunk,'#fff3dc',[p.x,y+1.5,p.z],[.95,3.2,.95]);b.add(G3.cone,'#e2553c',[p.x,y+3.6,p.z],[.95,1.2,.95]);b.add(G3.ball,'#7a4e30',[p.x-(a?.8:FAR.x*.8),y+.5,p.z-(a?0:FAR.z*.8)],[.25,.45,.25]);const w=new T.Group(),k=baker();for(let i=0;i<4;i++){const t=i*Math.PI/2;k.add(G3.box,'#fffdf4',[Math.cos(t)*.95,Math.sin(t)*.95,0],[1.7,.42,.05],[0,0,t]);k.add(G3.box,'#8a5a35',[Math.cos(t)*.95,Math.sin(t)*.95,.04],[1.8,.07,.05],[0,0,t])}k.add(G3.ball,'#ffd02e',[0,0,.05],.17);w.add(k.mesh());w.position.set(p.x-(a?1.05:FAR.x*1.05),y+2.9,p.z-(a?0:FAR.z*1.05));w.rotation.y=a?-Math.PI/2:VIEW;w.userData.spin=1.1;g.add(w)}}
  if(id==='grass'){scatter(r,46,6.4,13.5,(x,z,s)=>r()<.6?PROP.tree(b,x,H(x,z),z,s*1.9,['#2f8f4a','#58b84e','#1f6f44'],'#6a4428'):PROP.pine(b,x,H(x,z),z,s*1.8),.985);scatter(r,14,4.4,6.6,(x,z,s)=>PROP.shroom(b,x,H(x,z),z,s*.55,any1(['#e2553c','#8a5ae0','#2f9ad0'])),.9);scatter(r,50,2.6,7,(x,z,s)=>r()<.7?PROP.tuft(b,x,H(x,z),z,s*1.3):PROP.rock(b,x,H(x,z),z,s*.4,'#8a9a84'));
    for(const a of[0,1]){const p=dir(a,12,a?1:.9),y=H(p.x,p.z)-.3;b.add(G3.trunk,'#7a5232',[p.x,y+2.4,p.z],[1.25,5,1.25]);for(let i=0;i<6;i++)b.add(G3.cone,'#6a4428',[p.x+Math.cos(i*1.05)*1.2,y+.3,p.z+Math.sin(i*1.05)*1.2],[.5,1.6,.5],[Math.sin(i*1.05)*.7,0,-Math.cos(i*1.05)*-.7]);for(let i=0;i<11;i++){const t=i*2.4,d=i<6?2:1;b.add(G3.ball,['#3f9f4e','#5fbf52','#2f8548'][i%3],[p.x+Math.cos(t)*d,y+5+(i<6?0:1.1)+(i%3)*.3,p.z+Math.sin(t)*d],[1.35,1.1,1.35],[0,0,0],{s:.08})}}}
  if(id==='water'){const w=new T.Mesh(new T.CircleGeometry(40,64),liquid('#3fd0e0','#1c74d8','#ffffff',1,.75));w.material.uniforms.g.value.set(...hex(L.sky[2]));w.rotation.x=-Math.PI/2;w.position.y=-.3;g.add(w);
    scatter(r,13,4.1,4.7,(x,z,s)=>(x*FAR.x+z*FAR.z)>.3*Math.hypot(x,z)&&PROP.palm(b,x,-.5,z,s*1.05,r()<.5?.5:-.5),.86);scatter(r,24,2.4,3.6,(x,z,s)=>{const k=r();k<.4?b.add(G3.gem,any1(['#ff9f86','#ffd84a','#ff7fa8']),[x,-.13,z],[.13*s,.05,.13*s],[0,x,0]):k<.7?PROP.rock(b,x,-.17,z,s*.35,'#c8b494'):PROP.tuft(b,x,-.17,z,s*.8)});
    scatter(r,9,11,17,(x,z,s)=>{b.add(G3.ball,'#ffe6a8',[x,-.45,z],[1.6*s,.6*s,1.6*s]);PROP.palm(b,x,.05,z,s*1.2);PROP.rock(b,x+.6,.05,z+.3,s*1.2,'#a89a88')},.95);
    for(const a of[0,1]){const p=dir(a,13,a?-1.5:-1.2);for(const[s,h,q]of[[-1.5,2.6,.8],[1.5,2.4,.75],[0,3.1,.7]])b.add(G3.rock,'#b89a86',[p.x+(a?0:SIDE.x)*s+(a?0:0),q===.7?h:.9,p.z+(a?s:SIDE.z*s)],[q===.7?2:.95,q===.7?.8:h*.75,.95],[0,a?1.57:VIEW,0]);const q=dir(a,10.5,a?2:1.7),w=new T.Group(),k=baker();k.add(G3.ball,'#e2553c',[0,.05,0],[.85,.32,.4]);k.add(G3.cyl,'#8a5a35',[0,.9,0],[.05,1.7,.05]);k.add(G3.cone,'#fffdf4',[.32,1.05,0],[.5,1.3,.06]);k.add(G3.cone,'#ffd02e',[-.26,.95,0],[.36,1,.06]);w.add(k.mesh());w.position.copy(q).setY(-.25);w.rotation.y=VIEW;w.userData.bob=1;g.add(w)}}
  if(id==='hot'){const w=new T.Mesh(new T.RingGeometry(6.6,9.4,64),liquid('#ff8a1e','#ff5a14','#ffe27a',.45,.8));w.material.uniforms.g.value.set(...hex('#ff8a3e'));w.rotation.x=-Math.PI/2;w.position.y=.12;g.add(w);
    scatter(r,40,5.4,6.6,(x,z,s)=>PROP.rock(b,x,-.15,z,s*.9,any1(['#6a4a4e','#54363e','#7a5550'])));scatter(r,26,9.2,14,(x,z,s)=>{b.add(G3.cone,'#5a3840',[x,H(x,z)+.9*s,z],[.6*s,2.4*s,.6*s],[r()*.3,0,r()*.3],{to:'#8a5548'})},.96);scatter(r,14,3,5.4,(x,z,s)=>r()<.5?PROP.rock(b,x,-.17,z,s*.4,'#7a5550'):b.add(G3.ball,'#ff8a2e',[x,-.17,z],[.3*s,.03,.2*s],[0,x,0],{g:1}));
    for(const a of[0,1]){const p=dir(a,15,a?.6:.5);b.add(G3.peak,'#5a343e',[p.x,-.4,p.z],[6,7.4,6],[0,0,0],{to:'#8a4a44'});b.add(G3.ball,'#ffc83a',[p.x,5.95,p.z],[1.35,.35,1.35],[0,0,0],{g:1});for(const[t,h,k]of[[.1,3.3,.34],[-.5,3.9,.24],[.62,4.3,.2]]){const f=a?V3(-1,0,0):FAR.clone().negate(),q=a?V3(0,0,1):SIDE;for(let i=0;i<7;i++){const y=6-i*h/7,d=1.5+(6-y)*.42;b.add(G3.ball,i%2?'#ff7a1e':'#ffa02e',[p.x+(f.x*Math.cos(t)+q.x*Math.sin(t))*d,y,p.z+(f.z*Math.cos(t)+q.z*Math.sin(t))*d],[k*1.1,.55,k*1.1],[0,0,0],{g:1})}}(g.userData.vents??=[]).push(V3(p.x,6.2,p.z))}}
  /* 召喚の神殿: 奥へつづく柱とアーチ、赤いじゅうたん、いちばん奥に大きな丸い窓 */
  if(id==='shrine'){const m='#c2c6ee',md='#9298d2',au='#e0b050',arch=new T.TorusGeometry(1,.09,10,28,Math.PI),ring=new T.TorusGeometry(1,.05,8,56);b.add(G3.box,'#a03048',[6,-.155,0],[14,.03,1.5]);for(const z of[-.78,.78])b.add(G3.box,au,[6,-.14,z],[14,.035,.07]);
    LAMPX.forEach((x,i)=>{for(const z of[-1,1]){const q=z*LAMPZ;b.add(G3.box,md,[x,.05,q],[.8,.5,.8]);b.add(G3.cyl,m,[x,2.1,q],[.24,3.9,.24]);for(const y of[.38,3.95])b.add(G3.cyl,au,[x,y,q],[.33,.13,.33]);b.add(G3.box,md,[x,4.15,q],[.72,.28,.72]);b.add(G3.gem,'#ffe9ad',[x-.32,1.95,q-z*.12],[.09,.2,.09],[0,0,0],{g:1});b.add(G3.cone,au,[x-.32,1.68,q-z*.12],[.09,.16,.09],[Math.PI,0,0])}
      b.add(arch,m,[x,4.25,0],[LAMPZ,LAMPZ*.86,1.9],[0,Math.PI/2,0]);b.add(arch,au,[x-.1,4.25,0],[LAMPZ*.93,LAMPZ*.79,.8],[0,Math.PI/2,0]);b.add(G3.gem,'#8ff4ff',[x-.12,4.25+LAMPZ*.86,0],[.12,.26,.17],[0,0,0],{g:.8})});
    for(let i=0;i<4;i++)b.add(G3.box,i%2?md:m,[10.2+i*.5,-.1+i*.17,0],[.55,.2,4.4-i*.3]);{const w=baker();w.add(new T.CircleGeometry(2.1,48),'#ffe9c0',[13,4.2,0],1,[0,-Math.PI/2,0],{g:1});for(const[r,c]of[[2.2,au],[1.35,au],[.55,au]])w.add(ring,c,[12.9,4.2,0],[r,r,r*1.6],[0,Math.PI/2,0]);for(let i=0;i<6;i++)w.add(G3.box,au,[12.88,4.2,0],[.07,4.3,.13],[i*.5236,0,0]);g.add(w.mesh(false))}
    for(const z of[-1,1])for(let i=0;i<5;i++)PROP.crystal(b,3+i*2.6,-.1,z*(3.3+i*.5),1.1+i*.25,i%2?'#8f9dff':'#7fe0ff');
    for(const[z,y,x]of[[-5,5.5,13],[5.4,6.6,15]]){const w=new T.Group(),k=baker();k.add(G3.cone,'#4a4a98',[0,-.5,0],[1,1.5,1],[Math.PI,0,0]);k.add(G3.cyl,m,[0,.2,0],[1,.2,1]);PROP.tower(k,0,.2,0,.4,1.4,m,'#4a63d8');w.add(k.mesh());w.position.set(x,y,z);w.userData.bob=.8;g.add(w)}}
  if(id==='yule')buildYule(b,g);
  if(id==='dark'){scatter(r,26,5.6,11,(x,z,s)=>PROP.crystal(b,x,H(x,z),z,s*1.25,any1(['#7fe0ff','#c9a0ff','#ff9fe0'])),.95);scatter(r,30,2.7,6,(x,z,s)=>r()<.45?PROP.crystal(b,x,-.17,z,s*.35,any1(['#7fe0ff','#ffe27a','#c9a0ff'])):PROP.tuft(b,x,-.17,z,s,'#5a4ac0','#b0a0ff'));
    for(const a of[0,1]){const p=dir(a,14),q=a?V3(0,0,1):SIDE,y=.2;for(const[s,d,R0,h]of[[0,0,1.15,4.6],[-1.9,-.3,.75,3],[1.9,-.3,.75,3.2],[-3.2,-.9,.55,2],[3.2,-.9,.55,2.1]])PROP.tower(b,p.x+q.x*s+(a?d:FAR.x*d),y,p.z+q.z*s+(a?0:FAR.z*d),R0,h);b.add(G3.box,'#5a48a4',[p.x,y+.9,p.z],a?[.8,1.9,6]:[6,1.9,.8],[0,a?0:VIEW,0]);const f=a?V3(-1,0,0):FAR.clone().negate();b.add(G3.ball,'#2a1c5a',[p.x+f.x*1.05,y+.55,p.z+f.z*1.05],[.5,.95,.5]);
      for(const[s,d,h,z]of[[-3.4,9,3.6,.8],[3.6,10,4.6,1],[1.8,17,7,1.2]]){const o=dir(a,d,s),w=new T.Group(),k=baker();k.add(G3.cone,'#4a3c98',[0,-.55*z,0],[.95*z,1.5*z,.95*z],[Math.PI,0,0]);k.add(G3.ball,'#7a66cc',[0,.15*z,0],[1*z,.25*z,1*z]);PROP.crystal(k,0,.2*z,0,z*.9);w.add(k.mesh());w.position.set(o.x,h,o.z);w.userData.bob=.8;g.add(w)}}}
  /* 雪山: 雪をかぶった木、氷の柱、こおった池、奥に高い峰 */
  if(id==='snow'){const pine=(x,y,z,s)=>{b.add(G3.trunk,'#6a4a38',[x,y+.25*s,z],[.12*s,.6*s,.12*s]);for(let i=0;i<3;i++){b.add(G3.cone,'#3f7a8a',[x,y+(.85+i*.52)*s,z],[(.72-i*.17)*s,.85*s,(.72-i*.17)*s],[0,i,0],{s:.4,to:'#7fc0d0'});b.add(G3.cone,'#d4e4f6',[x,y+(1.03+i*.52)*s,z],[(.52-i*.13)*s,.6*s,(.52-i*.13)*s],[0,i+.4,0])}};
    const sn='#d4e4f6';    scatter(r,38,6.8,13.5,(x,z,s)=>pine(x,H(x,z),z,s*1.45),.95);scatter(r,20,4.2,6.6,(x,z,s)=>r()<.5?PROP.crystal(b,x,-.17,z,s*.8,any1(['#a8ecff','#7fc8ff','#d0f4ff'])):b.add(G3.ball,sn,[x,-.2,z],[.75*s,.42*s,.6*s]),.95);scatter(r,30,2.6,5,(x,z,s)=>r()<.6?b.add(G3.ball,sn,[x,-.19,z],[.34*s,.12*s,.28*s]):PROP.crystal(b,x,-.17,z,s*.26,'#c8f4ff'));
    for(const a of[0,1]){for(const[s,d,R0,h]of[[.4,16,6.4,9.4],[-5.6,17,5,6.6],[6.2,18,5,6]]){const p=dir(a,d,s);b.add(G3.peak,'#6f93c8',[p.x,-.6,p.z],[R0,h,R0],[0,s,0],{to:'#b8d4f4'});b.add(G3.peak,sn,[p.x,h*.46-.35,p.z],[R0*.62,h*.6,R0*.62],[0,s+.3,0])}
      const q=dir(a,8.6,a?-2.4:2.6);b.add(G3.cyl,'#8fd4f4',[q.x,-.14,q.z],[2,.1,1.5]);b.add(G3.cyl,'#d8f6ff',[q.x+.2,-.1,q.z],[1.3,.08,.9]);for(let i=0;i<5;i++)PROP.crystal(b,q.x+Math.cos(i*1.26)*1.9,-.15,q.z+Math.sin(i*1.26)*1.4,1.1+(i%2)*.5,i%2?'#a8ecff':'#7fc8ff')}}
  /* 遺跡: 雲の海にうかぶ石だたみ、折れた柱、光る門、空にうかぶ島 */
  if(id==='ruin'){const m='#e8dcc4',md='#b8a68c',au='#e0b050',arch=new T.TorusGeometry(1,.13,10,28,Math.PI),ring=new T.TorusGeometry(1,.05,8,56);
    const w=new T.Mesh(new T.CircleGeometry(44,64),liquid('#ffffff','#dfe9ff','#fff4e0',.35,.4));w.material.uniforms.g.value.set(...hex(L.sky[2]));w.rotation.x=-Math.PI/2;w.position.y=-2.1;g.add(w);
    scatter(r,46,6.6,17,(x,z,s)=>{for(let i=0;i<3;i++)b.add(G3.ball,i?'#ffffff':'#f0f4ff',[x+(i-1)*1.1*s,-1.9+(i%2)*.35*s,z+i*.3],[1.35*s,.7*s,1.1*s],[0,0,0],{s:.1})},.99);
    const col=(x,y,z,h,s,cut)=>{b.add(G3.box,md,[x,y+.1*s,z],[.8*s,.24*s,.8*s]);b.add(G3.cyl,m,[x,y+h/2+.2*s,z],[.26*s,h,.26*s]);for(let i=1;i<h/s;i++)b.add(G3.cyl,md,[x,y+i*s,z],[.275*s,.05*s,.275*s]);cut?b.add(G3.rock,m,[x,y+h+.2*s,z],[.3*s,.2*s,.3*s],[.3,0,.2]):b.add(G3.box,md,[x,y+h+.3*s,z],[.78*s,.24*s,.78*s])};
    scatter(r,13,4.2,5.2,(x,z,s)=>{const h=r();h<.62?col(x,-.2,z,(1+h*3.4)*s,s,1):PROP.rock(b,x,-.15,z,s*1.1,m)},.9);scatter(r,34,2.5,4.7,(x,z,s)=>r()<.4?b.add(G3.box,any1([m,'#d8c8a8','#cfc0a4']),[x,-.17,z],[.6*s,.05,.45*s],[0,r()*3,0]):r()<.5?PROP.tuft(b,x,-.17,z,s*1.1,'#6fae5a','#c8e88a'):PROP.flower(b,x,-.17,z,s,any1(['#ffffff','#8fb4ff','#ffe27a'])));
    for(const a of[0,1]){const ry=a?Math.PI/2:VIEW,q=a?V3(0,0,1):SIDE,o=new T.Group(),k=baker(),p=dir(a,14,.3);/* 門 */k.add(G3.cone,'#a89478',[0,-1.6,0],[4.6,3.6,3],[Math.PI,0,0]);k.add(G3.cyl,'#a8cf7a',[0,.15,0],[4.6,.25,3]);for(const s of[-1,1]){for(const[x,h]of[[1.7,3.4],[3.2,2.1]]){k.add(G3.box,md,[s*x,.4,0],[.9,.4,.9]);k.add(G3.cyl,m,[s*x,h/2+.5,0],[.33,h,.33]);k.add(G3.box,au,[s*x,h+.55,0],[.86,.22,.86])}}k.add(arch,m,[0,4.0,0],[1.75,1.6,2]);k.add(G3.gem,'#6ff5e4',[0,5.75,.1],[.3,.5,.3],[0,0,0],{g:1});k.add(ring,'#6ff5e4',[0,3,0],[1.15,1.15,1.6],[0,0,0],{g:1});k.add(ring,au,[0,3,0],[1.42,1.42,2.4]);k.add(new T.CircleGeometry(1.12,40),'#c8fff4',[0,3,0],1,[0,0,0],{g:.8});for(let i=0;i<5;i++)k.add(G3.box,i%2?md:m,[0,.3-i*.13,1.2+i*.5],[2.4+i*.3,.16,.6]);
      o.add(k.mesh());o.position.copy(p).setY(-.4);o.rotation.y=a?-Math.PI/2:VIEW;g.add(o);
      for(const[s,d,h,z]of[[-5,11,3.4,.9],[5.4,12,4.6,1.1],[2.6,19,7.4,1.5],[-3.4,20,6.6,1.2]]){const t=dir(a,d,s),n=new T.Group(),c=baker();c.add(G3.cone,'#a89478',[0,-.75*z,0],[1.05*z,1.9*z,1.05*z],[Math.PI,0,0]);c.add(G3.ball,'#a8cf7a',[0,.12*z,0],[1.1*z,.25*z,1.1*z]);c.add(G3.cyl,m,[-.35*z,.8*z,0],[.14*z,1.2*z,.14*z]);c.add(G3.cyl,m,[.35*z,.6*z,.1],[.14*z,.8*z,.14*z]);PROP.tree(c,0,.2*z,-.4*z,.6*z);n.add(c.mesh());n.position.set(t.x,h,t.z);n.userData.bob=.8;g.add(n)}}}
  /* 灰の都: 灰にうもれた家と煙突、残り火の道、奥に大きな炉 */
  if(id==='ash'){const w1='#5a4c58',w2='#463c4a',rf='#7a3a34',au='#b8782e',ash='#8a828a',E='#ff7a1e',Y='#ffc24a',arch=new T.TorusGeometry(1,.16,10,28,Math.PI);
    const house=(x,y,z,s,ry,lit)=>{b.add(G3.box,w1,[x,y+.55*s,z],[1.2*s,1.3*s,1.05*s],[0,ry,0]);b.add(G3.peak,rf,[x,y+1.18*s,z],[.98*s,.8*s,.98*s],[0,ry+.785,0],{to:'#a0564a'});b.add(G3.box,w2,[x+Math.cos(ry)*.34*s,y+1.75*s,z-Math.sin(ry)*.34*s],[.22*s,.95*s,.22*s],[0,ry,0]);for(const q of[-.28,.28]){const X=x+Math.sin(ry)*.54*s+Math.cos(ry)*q*s,Z=z+Math.cos(ry)*.54*s-Math.sin(ry)*q*s;b.add(G3.box,lit?Y:'#2a222c',[X,y+.62*s,Z],[.24*s,.34*s,.06*s],[0,ry,0],{g:lit?1:0})}b.add(G3.ball,ash,[x,y,z],[1.05*s,.3*s,1*s])};
    scatter(r,20,7.2,13,(x,z,s)=>house(x,H(x,z),z,s*1.15,Math.atan2(-x,-z)+(r()-.5)*.5,r()<.4),.9);
    scatter(r,16,4.4,6.4,(x,z,s)=>{const q=r();q<.45?b.add(G3.ball,ash,[x,-.2,z],[.8*s,.34*s,.66*s]):q<.75?(b.add(G3.trunk,'#2a2228',[x,.45*s,z],[.09*s,1.3*s,.09*s],[0,0,.1]),b.add(G3.cone,'#2a2228',[x+.2*s,.95*s,z],[.05*s,.6*s,.05*s],[0,0,-.8]),b.add(G3.cone,'#2a2228',[x-.16*s,1.05*s,z],[.045*s,.5*s,.045*s],[0,0,.7])):PROP.rock(b,x,-.15,z,s,'#5a525c')},.92);
    scatter(r,34,2.6,5.4,(x,z,s)=>{const q=r();q<.4?b.add(G3.ball,E,[x,-.165,z],[.2*s,.03,.13*s],[0,x*2,0],{g:1}):q<.8?b.add(G3.ball,ash,[x,-.19,z],[.3*s,.1*s,.25*s]):b.add(G3.rock,'#3a323c',[x,-.13,z],[.18*s,.12*s,.16*s],[0,x,0])});
    /* 石のかがり火 */
    scatter(r,7,5.6,6.4,(x,z,s)=>{b.add(G3.cyl,w2,[x,.4,z],[.13,1.1,.13]);b.add(G3.cyl,au,[x,.98,z],[.3,.14,.3]);b.add(G3.cone,E,[x,1.3,z],[.2,.6,.2],[0,0,0],{g:1});b.add(G3.cone,Y,[x,1.22,z],[.11,.36,.11],[0,0,0],{g:1})},.9);
    for(const a of[0,1]){const o=new T.Group(),k=baker(),p=dir(a,14.5,.2);/* 大きな炉 */k.add(G3.box,w2,[0,1.5,0],[6.4,3.6,2.6]);k.add(G3.box,w1,[0,3.5,0],[7,.5,3]);k.add(G3.peak,rf,[0,3.7,0],[3.6,1.8,2.2],[0,.785,0],{to:'#a0564a'});k.add(G3.ball,'#ff5a14',[0,1.1,1.25],[1.5,1.35,.2],[0,0,0],{g:1});k.add(G3.ball,Y,[0,.85,1.36],[.95,.85,.2],[0,0,0],{g:1});k.add(arch,au,[0,1.1,1.36],[1.62,1.5,1.6]);for(let i=-2;i<=2;i++)k.add(G3.box,'#241c24',[i*.52,1.1,1.6],[.09,2.4,.09]);k.add(G3.box,au,[0,-.05,1.5],[3.6,.24,.5]);
      for(const[x,h,R0]of[[-2.5,6.4,.55],[2.5,7.4,.62],[-4.4,4.4,.45],[4.5,5,.45]]){k.add(G3.cyl,w1,[x,h/2,-.3],[R0,h,R0]);k.add(G3.cyl,au,[x,h,-.3],[R0*1.2,.3,R0*1.2]);k.add(G3.cyl,E,[x,h+.16,-.3],[R0*.8,.06,R0*.8],[0,0,0],{g:1})}
      for(const s of[-1,1])for(let i=0;i<3;i++)k.add(G3.ball,Y,[s*2.35,1+i*.9,1.32],[.17,.26,.08],[0,0,0],{g:1});o.add(k.mesh());o.position.copy(p).setY(-.2);o.rotation.y=a?-Math.PI/2:VIEW;g.add(o);o.updateMatrixWorld(true);for(const[x,h]of[[-2.5,6.7],[2.5,7.7]])(g.userData.vents??=[]).push(V3(x,h,-.3).applyMatrix4(o.matrixWorld))}}
  /* 灯りキノコの森: 光るキノコの森、たれ下がる岩、奥に大木のようなキノコ */
  if(id==='glow'){const st=['#efe4d0','#d8cfe8','#cfe6e0'],cp=['#2f7ad0','#7a4ad0','#1fa08a','#c8468a'],sp='#a8fff0',big=(k,x,y,z,s,c,t=0)=>{k.add(G3.trunk,st[c%3],[x,y+.9*s,z],[.2*s,2*s,.2*s],[t,0,t*.6]);k.add(G3.ball,cp[c%4],[x,y+1.95*s,z],[.95*s,.5*s,.95*s]);k.add(G3.ball,'#ffe9b8',[x,y+1.8*s,z],[.82*s,.12*s,.82*s],[0,0,0],{g:.8});for(let i=0;i<7;i++){const a=i*.898+c;k.add(G3.ball,sp,[x+Math.cos(a)*.66*s,y+2.2*s,z+Math.sin(a)*.66*s],[.12*s,.08*s,.12*s],[0,0,0],{g:1})}k.add(G3.ball,sp,[x,y+2.44*s,z],[.14*s,.05*s,.14*s],[0,0,0],{g:1})};
    scatter(r,26,6.6,12.5,(x,z,s)=>big(b,x,H(x,z)-.1,z,s*(1+r()*.9),r()*12|0),.94);scatter(r,20,4.2,6.4,(x,z,s)=>r()<.65?big(b,x,-.2,z,s*.42,r()*12|0):PROP.rock(b,x,-.15,z,s,'#3f5a62'),.93);
    scatter(r,44,2.6,5.6,(x,z,s)=>{const q=r();q<.35?big(b,x,-.2,z,s*.13,r()*12|0):q<.8?PROP.tuft(b,x,-.17,z,s*1.1,'#2f8a78','#7fe8c0'):b.add(G3.ball,sp,[x,-.15,z],[.05*s,.05*s,.05*s],[0,0,0],{g:1})});
    scatter(r,22,10,18,(x,z,s)=>b.add(G3.cone,'#16303e',[x,9.6-s*1.4,z],[.9*s,5*s,.9*s],[Math.PI,0,0],{to:'#2a5260'}));
    /* 地面の光る苔と、小さな流れ */
    scatter(r,40,2.4,6.6,(x,z,s)=>{const q=r();b.add(G3.ball,q<.5?'#3fc8a4':q<.8?'#5a9af0':'#b07af0',[x,-.178,z],[(.12+r()*.34)*s,.018,(.1+r()*.24)*s],[0,x,0],{g:.75});for(let i=0;i<3;i++)b.add(G3.ball,sp,[x+(r()-.5)*.6*s,-.15,z+(r()-.5)*.5*s],.028*s,[0,0,0],{g:1})});
    for(const a of[0,1]){const p=dir(a,13,a?-.4:.4),k=b;k.add(G3.trunk,'#e2d8ec',[p.x,1.5,p.z],[.85,3.8,.85]);for(let i=0;i<7;i++)k.add(G3.cone,'#cfc0dc',[p.x+Math.cos(i*.9)*.85,.2,p.z+Math.sin(i*.9)*.85],[.36,1.5,.36],[Math.sin(i*.9)*.6,0,Math.cos(i*.9)*.6]);k.add(G3.ball,'#5a3ac0',[p.x,3.7,p.z],[3.5,1.5,3.5]);k.add(G3.ball,'#ffe9b8',[p.x,3.22,p.z],[3.05,.26,3.05],[0,0,0],{g:.95});for(let i=0;i<13;i++){const t=i*2.4,R=.8+(i%4)*.72;k.add(G3.ball,sp,[p.x+Math.cos(t)*R,3.7+1.46*Math.sqrt(Math.max(0,1-(R/3.5)**2)),p.z+Math.sin(t)*R],[.34,.13,.34],[0,0,0],{g:1})}
      for(let i=0;i<9;i++){const t=i*.7,R=2.6;k.add(G3.cyl,'#a8fff0',[p.x+Math.cos(t)*R,2.7-(i%3)*.25,p.z+Math.sin(t)*R],[.02,.8+(i%3)*.5,.02],[0,0,0],{g:.7,s:.1});k.add(G3.ball,'#ffe27a',[p.x+Math.cos(t)*R,2.25-(i%3)*.5,p.z+Math.sin(t)*R],.1,[0,0,0],{g:1,s:.1})}}}
  /* 水晶の大空洞: 地底の湖にうかぶ岩だな、巨大な水晶の柱 */
  if(id==='geode'){const Q=['#7fd8ff','#a88cff','#ff9ae0','#8ff0e8'],w=new T.Mesh(new T.CircleGeometry(40,64),liquid('#3f5ad8','#1c1c70','#c8e0ff',.4,.55));w.material.uniforms.g.value.set(...hex(L.sky[2]));w.rotation.x=-Math.PI/2;w.position.y=-1;g.add(w);
    const pil=(k,x,y,z,s,c,t=0,u=0)=>{k.add(G3.gem,c,[x,y+1.5*s,z],[.5*s,2.4*s,.5*s],[t,x,u],{g:.5});k.add(G3.gem,'#ffffff',[x-.12*s,y+1.7*s,z+.18*s],[.12*s,1.5*s,.12*s],[t,x,u],{g:.7});k.add(G3.gem,c,[x+.6*s,y+.8*s,z],[.3*s,1.4*s,.3*s],[t,x,u-.35],{g:.45});k.add(G3.gem,c,[x-.55*s,y+.65*s,z+.1],[.26*s,1.2*s,.26*s],[t,x,u+.4],{g:.45})};
    scatter(r,18,7.6,15,(x,z,s)=>{b.add(G3.rock,'#3c3c78',[x,-1.1,z],[1.5*s,.8*s,1.3*s]);pil(b,x,-.8,z,s*(.8+r()*.9),any1(Q),(r()-.5)*.3,(r()-.5)*.3)},.95);
    scatter(r,15,3.9,4.9,(x,z,s)=>r()<.7?PROP.crystal(b,x,-.2,z,s*1.15,any1(Q)):PROP.rock(b,x,-.15,z,s,'#4a4a88'),.9);scatter(r,34,2.5,4.4,(x,z,s)=>r()<.55?PROP.crystal(b,x,-.18,z,s*.3,any1(Q)):b.add(G3.rock,'#5a62a4',[x,-.15,z],[.16*s,.09*s,.14*s],[0,x,0]));
    scatter(r,24,10,18,(x,z,s)=>{r()<.6?b.add(G3.gem,any1(Q),[x,9-s,z],[.5*s,2.6*s,.5*s],[.1,x,.1],{g:.4}):b.add(G3.cone,'#26265c',[x,9.4-s,z],[.9*s,4.4*s,.9*s],[Math.PI,0,0],{to:'#4a4a94'})});
    for(const a of[0,1]){const q=a?V3(0,0,1):SIDE,p=dir(a,15);for(const[s,h,t,c]of[[0,2.7,0,0],[-2.3,2,.28,1],[2.4,2.1,-.3,2],[-4.2,1.4,.42,3],[4.3,1.3,-.45,0]])pil(b,p.x+q.x*s,-1,p.z+q.z*s,h,Q[c],a?t*.8:0,a?0:t*.8);b.add(G3.ball,'#343470',[p.x,-1.3,p.z],[6,1.2,6]);
      for(const[s,d,h,z]of[[-4.4,10,3.6,.55],[4.6,11,4.8,.7],[1.4,17,8,1.1]]){const o=dir(a,d,s),n=new T.Group(),c=baker();c.add(G3.gem,any1(Q),[0,0,0],[.6*z,1.3*z,.6*z],[.2,0,.2],{g:.7});c.add(G3.gem,'#ffffff',[0,0,0],[.2*z,1.5*z,.2*z],[.2,0,.2],{g:1});n.add(c.mesh());n.position.set(o.x,h,o.z);n.userData.bob=.8;g.add(n)}}}
  /* 機械の都: 真ちゅうの塔、回る大歯車、地面の光る線、奥に大時計のような門 */
  if(id==='mech'){const br='#b8803c',bd='#7a5028',ir='#4a5668',id2='#333e4e',T1='#5ff4e4',au='#e8c070';
    const gw=(R,h,n,c)=>{const k=baker();k.add(G3.cyl,c,[0,0,0],[R*.86,h,R*.86],[Math.PI/2,0,0]);for(let i=0;i<n;i++){const t=i/n*6.283;k.add(G3.box,c,[Math.cos(t)*R*.9,Math.sin(t)*R*.9,0],[R*.24,R*.2,h],[0,0,t])}k.add(G3.cyl,id2,[0,0,.02],[R*.62,h*1.05,R*.62],[Math.PI/2,0,0]);for(let i=0;i<4;i++)k.add(G3.box,c,[0,0,.05],[R*1.3,R*.13,h],[0,0,i*.785]);k.add(G3.cyl,au,[0,0,.05],[R*.2,h*1.3,R*.2],[Math.PI/2,0,0]);return k.mesh()},
    wheel=(x,y,z,R,n,ry,sp,c=br)=>{const o=new T.Group();o.add(gw(R,.24,n,c));o.position.set(x,y,z);o.rotation.y=ry;o.userData.spin=sp;g.add(o)},
    tow=(k,x,y,z,s,ry,c)=>{k.add(G3.box,c?ir:'#5c6474',[x,y+1.3*s,z],[1.1*s,2.8*s,1*s],[0,ry,0]);for(const h of[.5,1.5,2.5])k.add(G3.box,br,[x,y+h*s,z],[1.2*s,.12*s,1.1*s],[0,ry,0]);const f=[Math.sin(ry),Math.cos(ry)];for(let i=0;i<3;i++)for(const q of[-.26,.26]){k.add(G3.box,(i+q>0)&&r()<.75?T1:id2,[x+f[0]*.51*s+f[1]*q*s,y+(.95+i*.62)*s,z+f[1]*.51*s-f[0]*q*s],[.24*s,.3*s,.05*s],[0,ry,0],{g:.8})}c?(k.add(G3.cyl,bd,[x,y+2.9*s,z],[.5*s,.5*s,.5*s]),k.add(G3.ball,br,[x,y+3.15*s,z],[.5*s,.42*s,.5*s]),k.add(G3.cone,au,[x,y+3.9*s,z],[.07*s,.8*s,.07*s])):(k.add(G3.cyl,ir,[x+.2*s,y+3.1*s,z],[.16*s,1.1*s,.16*s]),k.add(G3.cyl,br,[x+.2*s,y+3.6*s,z],[.21*s,.14*s,.21*s]))};
    scatter(r,18,7.4,12.5,(x,z,s)=>tow(b,x,H(x,z)-.2,z,s*(.9+r()*.35),Math.atan2(-x,-z)+(r()-.5)*.3,r()<.5),.9);
    scatter(r,13,4.4,6.2,(x,z,s)=>{const q=r();q<.45?(b.add(G3.cyl,id2,[x,.35*s,z],[.07*s,1.1*s,.07*s]),b.add(G3.box,br,[x,.98*s,z],[.24*s,.07*s,.24*s]),b.add(G3.ball,'#ffe27a',[x,1.14*s,z],[.13*s,.15*s,.13*s],[0,0,0],{g:1}),b.add(G3.cone,br,[x,1.36*s,z],[.16*s,.14*s,.16*s])):q<.75?(b.add(G3.cyl,br,[x,-.02,z],[.5*s,.2*s,.5*s]),b.add(G3.cyl,ir,[x,.08*s,z],[.3*s,.2*s,.3*s])):(b.add(G3.cyl,br,[x,.12*s,z],[.16*s,.9*s,.16*s],[Math.PI/2,x,0]))},.92);
    for(let i=0;i<14;i++){const t=i/14*6.283;if(Math.sin(t)*FAR.x+Math.cos(t)*FAR.z<-.6)continue;b.add(G3.box,i%2?T1:br,[Math.sin(t)*3.6,-.165,Math.cos(t)*3.6],[.1,.02,1.5],[0,t,0],{g:i%2?1:0})}scatter(r,26,2.6,5.2,(x,z,s)=>b.add(G3.box,any1(['#7a7464','#5e5a50','#8a6a42']),[x,-.175,z],[.7*s,.04,.5*s],[0,(r()*4|0)*.785,0]));
    for(const a of[0,1]){const q=a?V3(0,0,1):SIDE,p=dir(a,14.5),ry=a?-Math.PI/2:VIEW,o=new T.Group(),k=baker();k.add(G3.box,ir,[0,2.2,-.4],[6.6,5.4,1.6]);k.add(G3.box,br,[0,5,-.4],[7.2,.4,2]);k.add(G3.box,br,[0,.1,-.4],[7.4,.4,2.2]);for(const s of[-1,1]){k.add(G3.cyl,br,[s*3.4,3.2,0],[.45,6.6,.45]);k.add(G3.ball,au,[s*3.4,6.7,0],[.55,.55,.55]);k.add(G3.ball,T1,[s*3.4,6.7,.45],[.24,.24,.2],[0,0,0],{g:1});for(let i=0;i<4;i++)k.add(G3.box,T1,[s*3.4,1.2+i*1.1,.46],[.34,.1,.06],[0,0,0],{g:1})}k.add(G3.cyl,T1,[0,2.7,.42],[1.5,.1,1.5],[Math.PI/2,0,0],{g:.8});k.add(G3.peak,bd,[0,5.1,-.4],[3.4,2.2,1.4],[0,.785,0],{to:br});o.add(k.mesh());o.position.copy(p).setY(-.3);o.rotation.y=ry;g.add(o);
      const at=(x,y,d)=>V3(x,y,d).applyAxisAngle(V3(0,1,0),ry).add(p);for(const[x,y,d,R,n,sp]of[[0,2.4,.7,2,18,.25],[2.35,4.1,.62,.95,10,-.5],[-2.3,.9,.62,.9,10,-.52],[-4.7,4.6,-.6,1.7,16,.2],[4.9,3.4,-.6,1.5,14,-.24]]){const v=at(x,y,d);wheel(v.x,v.y,v.z,R,n,ry,sp,Math.abs(x)>4?bd:br)}(g.userData.vents??=[]).push(at(-3.4,7.4,0))}}
  /* 聖夜の雪の村: 灯りのついた家、かざったモミの木、奥に星をのせた大きな木 */
  if(id==='xmas'){const LT=['#ff5a6a','#ffd84a','#6ad8ff','#8ff08a','#ff9ae0'],sn='#f4f9ff';
    const fir=(k,x,y,z,s,lit=1)=>{k.add(G3.trunk,'#6a4a38',[x,y+.25*s,z],[.13*s,.6*s,.13*s]);for(let i=0;i<4;i++){const w=(.86-i*.18)*s,Y=y+(.78+i*.5)*s;k.add(G3.cone,'#1f6a4a',[x,Y,z],[w,.85*s,w],[0,i,0],{s:.2,to:'#4aa06a'});k.add(G3.cone,sn,[x,Y+.2*s,z],[w*.66,.5*s,w*.66],[0,i+.4,0]);if(lit)for(let j=0;j<6;j++){const t=j*1.047+i*.6;k.add(G3.ball,LT[(i+j)%5],[x+Math.cos(t)*w*.8,Y-.22*s,z+Math.sin(t)*w*.8],.065*s,[0,0,0],{g:1})}}if(lit)k.add(G3.gem,'#ffe27a',[x,y+2.98*s,z],[.16*s,.24*s,.16*s],[0,0,0],{g:1})},
    house=(k,x,y,z,s,ry,c)=>{const f=[Math.sin(ry),Math.cos(ry)],q=[f[1],-f[0]],at=(u,h,d)=>[x+q[0]*u*s+f[0]*d*s,y+h*s,z+q[1]*u*s+f[1]*d*s];k.add(G3.box,c,at(0,.6,0),[1.5*s,1.2*s,1.2*s],[0,ry,0]);k.add(G3.box,'#6a3a30',at(0,.06,.02),[1.6*s,.14*s,1.3*s],[0,ry,0]);for(const d of[-1,1])k.add(G3.box,sn,at(d*.42,1.5,0),[1.14*s,.16*s,1.5*s],[0,ry,-d*.72]);k.add(G3.box,c,at(0,1.3,0),[.8*s,.5*s,1.15*s],[0,ry,0]);k.add(G3.box,'#8a4a3a',at(.45,1.75,-.2),[.22*s,.6*s,.22*s],[0,ry,0]);k.add(G3.box,sn,at(.45,2.06,-.2),[.28*s,.09*s,.28*s],[0,ry,0]);k.add(G3.box,'#5a3424',at(0,.42,.62),[.34*s,.76*s,.05*s],[0,ry,0]);for(const u of[-.48,.48])k.add(G3.box,'#ffe08a',at(u,.68,.62),[.3*s,.34*s,.05*s],[0,ry,0],{g:1});k.add(G3.box,'#ffe08a',at(0,1.34,.6),[.24*s,.24*s,.05*s],[0,ry,0],{g:1});for(let i=0;i<7;i++)k.add(G3.ball,LT[i%5],at(-.72+i*.24,1.12,.68),.055*s,[0,0,0],{g:1})},
    gift=(k,x,y,z,s,c,d)=>{k.add(G3.box,c,[x,y+.2*s,z],[.42*s,.4*s,.42*s],[0,x,0]);k.add(G3.box,d,[x,y+.2*s,z],[.44*s,.41*s,.1*s],[0,x,0]);k.add(G3.box,d,[x,y+.2*s,z],[.1*s,.41*s,.44*s],[0,x,0]);k.add(G3.ball,d,[x-.07*s,y+.45*s,z],[.09*s,.06*s,.06*s]);k.add(G3.ball,d,[x+.07*s,y+.45*s,z],[.09*s,.06*s,.06*s])};
    scatter(r,34,6.8,13,(x,z,s)=>fir(b,x,H(x,z)-.1,z,s*(1+r()*.6),r()<.45),.94);scatter(r,30,2.6,5.6,(x,z,s)=>{const q=r();q<.3?gift(b,x,-.18,z,s*.62,any1(['#e23a4a','#2f8a5a','#3a6ad0','#f4f4ff']),any1(['#ffd84a','#ffffff','#ff8ab0'])):q<.65?b.add(G3.ball,sn,[x,-.2,z],[.3*s,.13*s,.26*s]):b.add(G3.ball,any1(LT),[x,-.13,z],.05*s,[0,0,0],{g:1})});
    for(let i=0;i<10;i++){const t=i*.628+.2,x=Math.cos(t)*5.4,z=Math.sin(t)*5.4;if(i%2){b.add(G3.cyl,'#5a4a6a',[x,.55,z],[.05,1.5,.05]);b.add(G3.box,'#ffe08a',[x,1.36,z],[.2,.26,.2],[0,t,0],{g:1});b.add(G3.cone,sn,[x,1.58,z],[.22,.2,.22])}else{for(let j=0;j<5;j++)b.add(G3.cyl,j%2?'#ffffff':'#e23a4a',[x,.05+j*.2,z],[.055,.2,.055]);b.add(G3.ball,'#e23a4a',[x+.09,1.05,z],[.1,.07,.06])}}
    for(const a of[0,1]){const p=dir(a,13),q=a?V3(0,0,1):SIDE;fir(b,p.x,-.3,p.z,2.5);b.add(G3.gem,'#fff0a0',[p.x,7.4,p.z],[.55,.8,.55],[0,0,0],{g:1});for(let i=0;i<22;i++){const t=i*.75,h=1.2+i*.22,R=2.15*(1-i/25);b.add(G3.ball,LT[i%5],[p.x+Math.cos(t)*R,h,p.z+Math.sin(t)*R],.14,[0,0,0],{g:1})}
      for(const[s,d,z,c]of[[-3.6,10.5,1.25,'#c8584a'],[3.4,10.2,1.15,'#4a78a8'],[-6.6,12,1.3,'#5a8a5a'],[6.6,12.4,1.4,'#b8884a']]){const o=dir(a,d,s);house(b,o.x,H(o.x,o.z)-.15,o.z,z,Math.atan2(-o.x,-o.z),c)}}}
  /* 暗夜の大聖堂: 黒い大理石の床、とがった柱とアーチ、赤いろうそく、奥にばら窓、空にこわれた光の輪 */
  if(id==='holy'){const st='#4a4456',sd='#322d3c',sl='#5e566c',au='#c89a48',RD='#ff4a5a',CD='#ffb05a',GL=['#ff4a5a','#ff9a4a','#b03aff','#ff6ab0'],ry0=a=>a?-Math.PI/2:VIEW;
    const pil=(k,x,y,z,s,h)=>{k.add(G3.box,sd,[x,y+.18*s,z],[1*s,.4*s,1*s]);k.add(G3.cyl,st,[x,y+h/2+.3*s,z],[.3*s,h,.3*s]);for(let i=0;i<4;i++){const t=i*1.571+.785;k.add(G3.cyl,sl,[x+Math.cos(t)*.29*s,y+h/2+.3*s,z+Math.sin(t)*.29*s],[.09*s,h,.09*s])}k.add(G3.box,au,[x,y+h+.34*s,z],[.92*s,.13*s,.92*s]);k.add(G3.box,sd,[x,y+h+.5*s,z],[1.02*s,.22*s,1.02*s])},
    candle=(k,x,z,s,n=1)=>{for(let i=0;i<n;i++){const X=x+(i-(n-1)/2)*.17*s,h=(.34+((i*7)%3)*.13)*s;k.add(G3.cyl,'#8a1626',[X,h/2-.16,z+(i%2)*.1*s],[.065*s,h,.065*s]);k.add(G3.cone,CD,[X,h-.05,z+(i%2)*.1*s],[.045*s,.17*s,.045*s],[0,0,0],{g:1})}},
    stand=(k,x,z,s)=>{k.add(G3.cyl,au,[x,.45*s,z],[.04*s,1.3*s,.04*s]);k.add(G3.box,au,[x,1.08*s,z],[.72*s,.05*s,.08*s]);k.add(G3.cyl,au,[x,-.12,z],[.24*s,.07,.24*s]);for(const u of[-.32,0,.32]){k.add(G3.cyl,'#8a1626',[x+u*s,1.24*s,z],[.05*s,.28*s,.05*s]);k.add(G3.cone,CD,[x+u*s,1.46*s,z],[.05*s,.19*s,.05*s],[0,0,0],{g:1})}};
    /* 床の石だたみと、細い金の線 */
    for(let i=0;i<26;i++){const t=i/26*6.283,R=3+(i%2)*1.5;b.add(G3.box,i%3?'#38323f':'#463e50',[Math.cos(t)*R,-.178,Math.sin(t)*R],[.62,.03,.62],[0,-t,0])}for(const R of[2.5,5.4])for(let i=0;i<40;i++){const t=i/40*6.283;b.add(G3.box,au,[Math.cos(t)*R,-.17,Math.sin(t)*R],[.05,.02,R*.158],[0,-t,0])}
    scatter(r,20,2.9,5.2,(x,z,s)=>r()<.5?candle(b,x,z,s,1+(r()*3|0)):b.add(G3.rock,sl,[x,-.13,z],[.2*s,.12*s,.17*s],[0,x,0]));scatter(r,8,5.4,6.3,(x,z,s)=>stand(b,x,z,s*1.15),.9);
    scatter(r,18,8,14,(x,z,s)=>pil(b,x,H(x,z)-.3,z,s*1.1,4+r()*4.5),.93);scatter(r,14,6.8,9,(x,z,s)=>{b.add(G3.box,sd,[x,.05,z],[.9*s,.55*s,.6*s],[.1,x,r()*.4]);b.add(G3.cyl,st,[x+.6*s,.1,z],[.27*s,1.1*s,.27*s],[Math.PI/2,x,0])},.93);
    for(const a of[0,1]){const k=baker(),o=new T.Group(),p=dir(a,14.4);/* 大聖堂の正面 */k.add(G3.box,sd,[0,3.2,-.5],[7.4,7.4,1.2]);k.add(G3.peak,'#241f2e',[0,6.7,-.5],[5.3,3.6,1.2],[0,.785,0],{to:st});
      for(const s of[-1,1]){k.add(G3.box,st,[s*4.3,4.2,-.3],[1.7,9.4,1.8]);k.add(G3.peak,'#241f2e',[s*4.3,8.8,-.3],[1.25,3.8,1.25],[0,.785,0],{to:st});k.add(G3.gem,au,[s*4.3,12.7,-.3],[.16,.5,.16]);for(let i=0;i<3;i++){k.add(G3.box,GL[i],[s*4.3,2.2+i*2,.62],[.46,1.2,.06],[0,0,0],{g:.85});k.add(G3.peak,GL[i],[s*4.3,2.8+i*2,.62],[.33,.5,.05],[0,.785,0],{g:.85})}pil(k,s*2.6,-.3,.5,.95,5.4)}
      /* ばら窓 */k.add(G3.cyl,au,[0,4.7,.12],[1.95,.16,1.95],[Math.PI/2,0,0]);k.add(G3.cyl,'#1a0a14',[0,4.7,.2],[1.78,.14,1.78],[Math.PI/2,0,0]);for(let i=0;i<12;i++){const t=i/12*6.283;k.add(G3.ball,GL[i%4],[Math.cos(t)*1.22,4.7+Math.sin(t)*1.22,.3],[.44,.23,.06],[0,0,t],{g:.95})}for(let i=0;i<6;i++){const t=i/6*6.283;k.add(G3.ball,GL[(i+1)%4],[Math.cos(t)*.56,4.7+Math.sin(t)*.56,.31],[.26,.17,.06],[0,0,t],{g:1})}k.add(G3.ball,'#ffe0b0',[0,4.7,.34],[.24,.24,.08],[0,0,0],{g:1});
      /* とびら */k.add(G3.box,'#12080e',[0,.95,.2],[2.1,2.7,.1]);k.add(G3.peak,'#12080e',[0,2.3,.2],[1.48,.5,.08],[0,.785,0]);for(let i=0;i<4;i++)k.add(G3.box,i%2?sd:st,[0,-.05-i*.12,.9+i*.45],[3+i*.5,.16,.55]);k.add(G3.box,RD,[0,.9,.26],[.09,2.2,.05],[0,0,0],{g:1});
      o.add(k.mesh());o.scale.setScalar(.74);o.position.copy(p).setY(-.25);o.rotation.y=ry0(a);g.add(o);
      /* 空にうかぶ、こわれた光の輪 */const w=new T.Group(),c=baker();for(let i=0;i<26;i++){if(i%9===4||i===14)continue;const t=i/26*6.283;c.add(G3.box,i%2?au:'#ffd890',[Math.cos(t)*3.7,Math.sin(t)*3.7,0],[.26,.84,.16],[0,0,t],{g:.55})}for(let i=0;i<12;i++){const t=i/12*6.283;c.add(G3.gem,i%3?'#ffd890':RD,[Math.cos(t)*4.3,Math.sin(t)*4.3,0],[.13,.5,.1],[0,0,t-1.571],{g:.8})}w.add(c.mesh());const q=dir(a,17.5);w.position.set(q.x,8.4,q.z);w.rotation.y=ry0(a);w.userData.spin=.05;g.add(w);
      for(const[s,d,h,z]of[[-4.6,11,3.4,.7],[4.8,11.6,4.7,.9]]){const u=dir(a,d,s),n=new T.Group(),m=baker();m.add(G3.rock,sd,[0,0,0],[.7*z,.5*z,.6*z]);m.add(G3.cyl,st,[0,.7*z,0],[.24*z,1*z,.24*z],[0,0,.12]);n.add(m.mesh());n.position.set(u.x,h,u.z);n.userData.bob=.8;g.add(n)}}}
  g.add(b.mesh());return g}
/* いまの場所を切りかえる */
function setLand(id){if(land?.id===id)return;const L=LAND[id];if(land)world3.remove(land.g);const g=lands[id]??=buildLand(id);g.traverse(o=>o.renderOrder=-10);world3.add(g);land={id,L,g};{const S=hex(L.sky[1]).map(lin),G=hex((L.ground||L.sky)[0]).map(lin),m=.35;envU.eS.value.set(...S.map((v,i)=>(v*(1-m)+[.74,.88,1.12][i]*m)*1.15));envU.eG.value.set(...G.map((v,i)=>v*.62+[.10,.09,.12][i]))}spins=g.children.filter(o=>o.userData.spin||o.userData.bob);spins.forEach(o=>o.userData.y??=o.position.y);
  const u=sky.material.uniforms,q=L.sky.map(hex);u.a.value.set(...q[0]);u.b.value.set(...q[1]);u.c.value.set(...q[2]);u.cl.value.set(...q[3]);u.k.value.set(...L.k);u.sc.value.set(...hex(L.sun));u.sd.value.copy(FAR).multiplyScalar(.8).add(V3(SIDE.x*.32,.5,SIDE.z*.32));ringC.color.set({open:'#f4ffd8',grass:'#d8f59a',water:'#ffffff',hot:'#ffb04a',dark:'#ffe27a',shrine:'#ffe9ad',yule:'#d8ecff',snow:'#a8ecff',ruin:'#8ff4e8',glow:'#8ffcd8',geode:'#a8e0ff',mech:'#8ff4e8',holy:'#ff6a78',xmas:'#cfe8ff',ash:'#ffa04a'}[id]);stage.material[1].color.set({open:'#b4ea72',grass:'#8fcf5e',water:'#fff0c4',hot:'#a06a58',dark:'#8f7ce0',shrine:'#a6acdf',yule:'#5a6cab',snow:'#b8d0ea',ruin:'#cdbf9c',glow:'#3f7a72',geode:'#7480bc',mech:'#8a8472',holy:'#3c3444',xmas:'#c8d8f4',ash:'#7a6e74'}[id]);stage.material[0].color.set(L.rim);stage.material[2].color.set(L.rim);hemi.groundColor.set({hot:'#c86a4a',dark:'#7a66d8',shrine:'#8a7ee0',yule:'#5a78d0',snow:'#a8c8f4',ruin:'#ffe0b0',glow:'#2fa890',geode:'#6a78e0',mech:'#b8844a',holy:'#7a2a40',xmas:'#4a78c8',ash:'#c86a4a'}[id]||'#ffe2b0');hemi.color.set({hot:'#ffe0d0',dark:'#d8d0ff',shrine:'#e2deff',yule:'#dfe4ff',glow:'#d0fff0',geode:'#dcd8ff',mech:'#ffeccf',holy:'#ffe6e0',xmas:'#fff4e0',ash:'#ffe4d4'}[id]||'#ffffff')}
/* 風景の動き: 風車や船、舞う花びら、火の粉、流れ星 */
let ambT=0,starT=4;function runLand(dt){if(!land)return;const md=sky.material.uniforms.md.value;md.w+=(moodT-md.w)*Math.min(1,dt*3);if(moodT){const c=moodC.clone().convertLinearToSRGB();md.set(c.r,c.g,c.b,md.w)}fogU.fogC.value.set(land.L.sky[2]).lerp(moodC,md.w*.8);for(const o of spins){if(o.userData.spin)o.rotation.z+=dt*o.userData.spin;else{o.position.y=o.userData.y+Math.sin(clock*.9+o.position.x)*.16;if(land.id==='water')o.rotation.z=Math.sin(clock*1.1)*.07}}
  if(calm)return;ambT-=dt;if(ambT<0){ambT=.16;const[t,c]=land.L.amb,up=t==='glow'||t==='bubble'||t==='spark',a=Math.random()*6.283,d=1+Math.random()*4.5;puff({at:V3(Math.cos(a)*d,up?-.1:3.4,Math.sin(a)*d),n:1,tile:t,col:c,v:up?.9:.8,dir:[.35,up?1:-1,.1],spread:.25,size:t==='glow'?[.13,.02]:t==='spark'?[.16,.02]:[.15,.12],life:up?3:4,drag:.05,vr:1.5,add:t==='glow'||t==='spark'?.7:0});
    for(const v of land.g.userData.vents||[])if(Math.random()<.5)puff({at:v,n:1,r:.6,tile:Math.random()<.6?'smoke':'flame',col:['#8a4a4a','#ff9a4a','#5a2a34'],v:1.6,dir:[.3,1,0],spread:.2,size:[1.2,2.6],life:2.6,drag:.2,a:.8})}
  if(land.id==='dark'){starT-=dt;if(starT<0){starT=2.5+Math.random()*5;const p=spot(-6+Math.random()*9,12,9+Math.random()*2);puff({at:p,n:1,tile:'streak',col:['#ffffff'],v:11,dir:[SIDE.x*.9,-.4,SIDE.z*.9],spread:0,size:[.35,.05],life:.9,drag:0,stretch:.35,add:.8})}}}
/* ---------- 聖夜の神殿 ----------
   クリスマスのガシャ(キャラ、技、装備)だけの場所。雪の夜の大聖堂。柱の位置は shrine と同じ(LAMPX)なので、召喚の明かりもそのまま使える */
const XMK=new Set(['xmc','xmm','xmg']),shrineOf=()=>XMK.has(kind)?'yule':'shrine',inShrine=()=>land?.id==='shrine'||land?.id==='yule';
const NEEDLE=new T.ConeGeometry(1,1,3,1,true),DOT=new T.SphereGeometry(1,8,6);
function buildYule(b,g){const st='#333f7c',sd='#222b58',sl='#4b5a9c',au='#c8963c',sn='#cfdef8',PN='#0f3a2c',PL='#1b5a42',RD='#a01c30',LT=['#ff5a6a','#ffd84a','#6ad8ff','#8ff08a','#ff9ae0'],GL=['#4a8af0','#8fe0ff','#ffd878','#e24a5e'],arch=new T.TorusGeometry(1,.09,10,28,Math.PI),ring=new T.TorusGeometry(1,.05,8,56),nb=baker(),R=seedRnd(41),
    /* もみの枝: 細い葉をちらした束。ふちの線はつけない */sprig=(x,y,z,s=.17)=>{for(let i=0;i<7;i++)nb.add(NEEDLE,i%3?PN:PL,[x+(R()-.5)*s*.5,y+(R()-.5)*s*.5,z+(R()-.5)*s*.5],[s*.13,s*1.75,s*.13],[R()*6.3,R()*6.3,R()*6.3],{to:i%4?'#3a8a66':'#b8d8e8'})};
  /* じゅうたんと、両わきの雪 */
  b.add(G3.box,'#8a1a30',[6,-.155,0],[14,.03,1.5]);for(const z of[-.78,.78])b.add(G3.box,au,[6,-.14,z],[14,.035,.07]);
  for(let i=0;i<20;i++)for(const z of[-1,1]){const x=-1.4+i*.62;b.add(DOT,i%3?sn:'#dbe6fb',[x,-.2,z*(1.05+(i%4)*.1)],[.42,.1+(i%3)*.04,.3])}
  /* 柱: もみの飾りが巻きつき、上に雪。ろうそくの明かり */
  LAMPX.forEach((x,i)=>{for(const z of[-1,1]){const q=z*LAMPZ;b.add(G3.box,sd,[x,.05,q],[.8,.5,.8]);b.add(G3.box,sn,[x,.32,q],[.84,.07,.84]);b.add(G3.cyl,st,[x,2.1,q],[.24,3.9,.24]);for(let j=0;j<4;j++){const t=j*1.571+.785;b.add(G3.cyl,sl,[x+Math.cos(t)*.21,2.1,q+Math.sin(t)*.21],[.07,3.9,.07])}b.add(G3.cyl,au,[x,3.95,q],[.33,.13,.33]);b.add(G3.box,sd,[x,4.15,q],[.72,.28,.72]);b.add(G3.box,sn,[x,4.33,q],[.78,.09,.78]);
      for(let j=0;j<20;j++){const t=j*.62+i,y=.75+j*.15,W=.32;sprig(x+Math.cos(t)*W,y,q+Math.sin(t)*W);if(j%3===1)b.add(DOT,LT[(j+i)%5],[x+Math.cos(t)*(W+.09),y+.02,q+Math.sin(t)*(W+.09)],.036,[0,0,0],{g:1})}
      /* 手前を向いた、赤いリボンのリース */if(i<4){for(let j=0;j<10;j++){const t=j*.628;sprig(x-.42,3+Math.sin(t)*.3,q+Math.cos(t)*.3,.19);if(j%2)b.add(DOT,j%4===1?RD:'#ffd84a',[x-.5,3+Math.sin(t)*.3,q+Math.cos(t)*.3],.045,[0,0,0],{g:.6})}for(const u of[-1,1])b.add(DOT,RD,[x-.5,2.72,q+u*.11],[.05,.08,.13],[u*.4,0,0]);b.add(DOT,'#e84a5a',[x-.53,2.72,q],.05)}
      b.add(G3.cyl,'#f6f0e4',[x-.36,1.86,q-z*.14],[.06,.34,.06]);b.add(G3.cone,'#ffc86a',[x-.36,2.12,q-z*.14],[.05,.19,.05],[0,0,0],{g:1});b.add(G3.cone,au,[x-.36,1.62,q-z*.14],[.11,.16,.11],[Math.PI,0,0])}
    b.add(arch,st,[x,4.25,0],[LAMPZ,LAMPZ*.86,1.9],[0,Math.PI/2,0]);b.add(arch,sn,[x,4.33,0],[LAMPZ*1.03,LAMPZ*.9,1.1],[0,Math.PI/2,0]);b.add(arch,au,[x-.1,4.25,0],[LAMPZ*.93,LAMPZ*.79,.8],[0,Math.PI/2,0]);
    /* アーチにかかる、もみの飾りと明かり */for(let j=1;j<14;j++){const t=j/14*Math.PI,z=Math.cos(t)*LAMPZ*.9,y=4.2+Math.sin(t)*LAMPZ*.76;sprig(x-.16,y,z,.22);sprig(x-.16,y-.04,z+.12,.2);if(j%2)b.add(DOT,LT[(j+i)%5],[x-.27,y-.08,z],.045,[0,0,0],{g:1})}
    b.add(G3.gem,'#fff0a0',[x-.2,4.25+LAMPZ*.8,0],[.17,.27,.17],[0,0,0],{g:1})});
  /* いちばん奥: 青と金のステンドグラスの丸い窓。まんなかは星 */
  for(let i=0;i<4;i++){b.add(G3.box,i%2?sd:st,[10.2+i*.5,-.1+i*.17,0],[.55,.2,4.4-i*.3]);b.add(G3.box,sn,[10.2+i*.5,.01+i*.17,1.95-i*.15],[.56,.04,.5]);b.add(G3.box,sn,[10.2+i*.5,.01+i*.17,-1.95+i*.15],[.56,.04,.5])}
  {const w=baker(),X=13;w.add(new T.CircleGeometry(2.25,48),'#122a6a',[X,4.2,0],1,[0,-Math.PI/2,0],{g:1});for(let i=0;i<12;i++){const t=i*.5236;w.add(DOT,GL[i%2],[X-.06,4.2+Math.sin(t)*1.62,Math.cos(t)*1.62],[.03,.5,.3],[-t+1.571,0,0],{g:1});w.add(DOT,i%2?'#e24a5e':'#ffd878',[X-.07,4.2+Math.sin(t+.26)*1.02,Math.cos(t+.26)*1.02],[.03,.26,.17],[-t-.26+1.571,0,0],{g:1})}
    for(let i=0;i<8;i++){const t=i*.7854;w.add(G3.gem,'#fff6d0',[X-.12,4.2+Math.sin(t)*.32,Math.cos(t)*.32],[.05,i%2?.3:.52,.09],[-t+1.571,0,0],{g:1})}w.add(DOT,'#ffffff',[X-.14,4.2,0],[.06,.17,.17],[0,0,0],{g:1});for(const[r,c]of[[2.32,au],[.72,au]])w.add(ring,c,[X-.1,4.2,0],[r,r,r*1.5],[0,Math.PI/2,0]);g.add(w.mesh(false))}
  /* 窓の両わきの大きなツリーと、プレゼント */
  for(const z of[-1,1]){const x=9.7,q=z*3.05,S=2.05;b.add(G3.trunk,'#5a3e30',[x,.4,q],[.2,1,.2]);for(let i=0;i<5;i++){const w=(.92-i*.165)*S*.8,Y=1.1+i*.86;b.add(G3.cone,PN,[x,Y,q],[w,1.5,w],[0,i,0],{to:'#3a9068'});b.add(G3.cone,sn,[x,Y+.42,q],[w*.6,.72,w*.6],[0,i+.4,0]);for(let j=0;j<9;j++){const t=j*.698+i*.5;b.add(DOT,LT[(i+j)%5],[x+Math.cos(t)*w*.86,Y-.5,q+Math.sin(t)*w*.86],.1,[0,0,0],{g:1})}}b.add(G3.gem,'#fff0a0',[x,6.1,q],[.34,.5,.34],[0,0,0],{g:1});for(let i=0;i<4;i++)b.add(G3.gem,'#ffe27a',[x,6.1,q],[.09,.62,.12],[i*.785,0,0],{g:1});
    [[8.5,1.75,.5,RD,'#ffd84a'],[8.9,2.35,.62,'#2a5ac0','#f4f4ff'],[8.2,2.5,.42,'#2f8a5a','#ffd84a']].forEach(([X,Z,s,c,d])=>{const y=-.16;b.add(G3.box,c,[X,y+s/2,z*Z],[s,s,s],[0,X,0]);b.add(G3.box,d,[X,y+s/2,z*Z],[s*1.04,s*1.02,s*.2],[0,X,0]);b.add(G3.box,d,[X,y+s/2,z*Z],[s*.2,s*1.02,s*1.04],[0,X,0]);for(const u of[-1,1])b.add(DOT,d,[X,y+s*1.1,z*Z+u*s*.16],[s*.12,s*.12,s*.2],[u*.5,0,0])})}
  /* 道のわきの、ろうそくの列 */
  for(let i=0;i<9;i++)for(const z of[-1,1]){const x=.4+i*.95,h=.2+(i*7%3)*.11,q=z*(1.35+(i%2)*.22);b.add(G3.cyl,i%3?'#f6f0e4':'#a81e34',[x,h/2-.14,q],[.065,h,.065]);b.add(G3.cone,'#ffc86a',[x,h-.02,q],[.045,.17,.045],[0,0,0],{g:1})}
  /* 空にうかぶ、ゆっくり回る金の星 */
  for(const[z,y,x,s]of[[-3.6,5.6,11,.8],[3.9,6.3,12.6,1],[-1.6,7.2,14,.7],[1.9,7.6,13,.6]]){const w=new T.Group(),k=baker();for(let i=0;i<4;i++)k.add(G3.gem,'#ffe9a0',[0,0,0],[.08*s,(i%2?.34:.6)*s,.12*s],[i*.785,0,0],{g:1});w.add(k.mesh(false));w.position.set(x,y,z);w.userData.bob=.8;g.add(w)}g.add(nb.mesh(false))}
/* 聖夜の祭壇: 台に雪、もみの輪、赤い実、ろうそく */
function dressAltar(m){const b=baker(),nb=baker(),R=seedRnd(9),PN='#0f3a2c',PL='#1b5a42',sn='#a9bee6',sprig=(r,t,y,s,n)=>{for(let i=0;i<n;i++)nb.add(NEEDLE,i%3?PN:PL,[Math.cos(t)*r+(R()-.5)*s*.6,y+(R()-.5)*s*.4,Math.sin(t)*r+(R()-.5)*s*.6],[s*.12,s*1.7,s*.12],[R()*6.3,R()*6.3,R()*6.3],{to:i%4?'#3a8a66':'#b8d8e8'})};for(let i=0;i<30;i++){const t=i*.2094;sprig(.95,t,.34,.2,13);if(i%3===0)b.add(DOT,['#e2384a','#ffd84a','#8fe0ff'][i/3%3|0],[Math.cos(t)*1.02,.42,Math.sin(t)*1.02],.055,[0,0,0],{g:.7})}
  for(let i=0;i<16;i++){const t=i*.3927;b.add(DOT,sn,[Math.cos(t)*1.1,.13,Math.sin(t)*1.1],[.22,.05,.17]);sprig(.6,t,.9,.15,10);if(i%4===1)b.add(DOT,'#e2384a',[Math.cos(t)*.7,.95,Math.sin(t)*.7],.05,[0,0,0],{g:.6})}
  for(let i=0;i<6;i++){const t=i*1.047+.3,h=.26+(i%2)*.12;b.add(G3.cyl,'#f6f0e4',[Math.cos(t)*.93,.36+h/2,Math.sin(t)*.93],[.055,h,.055]);b.add(G3.cone,'#ffc86a',[Math.cos(t)*.93,.45+h,Math.sin(t)*.93],[.045,.17,.045],[0,0,0],{g:1})}m.g.add(b.mesh(),nb.mesh(false));return m}
/* 期間限定のガシャの絵のふち: もみの飾りと、降りつもった雪と、光る玉。1回だけ描いて使いまわす */
let trimPic=null;function trimURL(){if(trimPic)return trimPic;const c=document.createElement('canvas'),W=c.width=780,H=c.height=150,x=c.getContext('2d'),R=seedRnd(23),Y=t=>34+Math.sin((t%260)/260*Math.PI)*46;x.lineCap='round';
  /* 雪 */const g=x.createLinearGradient(0,96,0,H);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#9fb8e6');x.fillStyle=g;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=6)x.lineTo(i,122-Math.sin(i/W*Math.PI*6)*7-Math.sin(i/W*Math.PI*14+1)*4);x.lineTo(W,H);x.fill();
  /* 葉 */for(let L=0;L<3;L++)for(let t=0;t<W;t+=2.2){const y=Y(t),a=(R()-.5)*4.4+(R()<.5?0:Math.PI),n=13+R()*15,X=t+(R()-.5)*8,Q=y+(R()-.5)*14;x.strokeStyle=L===0?'#06221a':L===1?['#14503a','#0f3f2e'][R()*2|0]:R()<.16?'#e6f2ff':['#2f8060','#3f9a74','#1d6248'][R()*3|0];x.lineWidth=L===0?4:2;for(const X0 of[X,X-W,X+W]){if(X0<-40||X0>W+40)continue;x.beginPath();x.moveTo(X0,Q);x.lineTo(X0+Math.cos(a)*n,Q+Math.sin(a)*n*.8);x.stroke()}}
  /* 玉と、つなぎ目の金の星 */const ball=(X,y,r,c0,c1)=>{const q=x.createRadialGradient(X-r*.35,y-r*.4,r*.05,X,y,r);q.addColorStop(0,'#ffffff');q.addColorStop(.25,c1);q.addColorStop(1,c0);x.fillStyle=q;x.beginPath();x.arc(X,y,r,0,7);x.fill();x.fillStyle='#e8c06a';x.fillRect(X-r*.22,y-r-4,r*.44,6)};
  for(let i=0;i<3;i++)[[56,11,'#7a1024','#e8485a'],[104,14,'#8a5a12','#ffd878'],[158,12,'#123a7a','#7ab8ff'],[208,10,'#7a1024','#e8485a']].forEach(([d,r,a,b])=>ball(i*260+d,Y(d)+15,r,a,b));
  for(const X of[0,260,520,780]){x.save();x.translate(X,34);for(const[r,f]of[[25,'#6a4410'],[21,'#ffdf8a']]){x.fillStyle=f;x.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,q=i%2?r*.3:i%4?r*.62:r;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.fill()}x.fillStyle='#fff8dc';x.beginPath();x.arc(0,0,4,0,7);x.fill();x.restore()}
  return trimPic=c.toDataURL()}
const xTrim=()=>`<i class="xtr" aria-hidden="true" style="background-image:url(${trimURL()})">${[30,81,133,182,238,285,334,378].map((l,i)=>`<b style="left:${l/3.9}%;animation-delay:${-i*.37}s"></b>`).join('')}</i>`;
/* ---------- ガシャの確定演出 ----------
   極と幻が出る時にだけ流れる。はずれはない。始まる場所(色が何段目の時か)は毎回かわる。
   sureShow(m,'k'|'m',xm,o,T1,stop): k=極 m=幻 xm=クリスマスのガシャ o=幻の中身。画面の上に重ねる #sv に、霜、吹雪、ひび、割れた画面をかく。
   これから作る期間限定のガシャは、ここに専用の流れを足せる(XM の2つが手本) */
const mixK=(a,b,k)=>a+(b-a)*clamp(k),easeO=k=>1-(1-clamp(k))**3,span=(t,a,b)=>clamp((t-a)/(b-a));
/* 重ねる画面 */
function sureCanvas(){const c=document.createElement('canvas'),q=Math.min(devicePixelRatio||1,1.5),W=innerWidth,H=innerHeight;c.id='sv';c.width=W*q;c.height=H*q;const x=c.getContext('2d');x.setTransform(q,0,0,q,0,0);document.body.append(c);return{c,x,W,H,q,D:Math.hypot(W,H)}}
/* 霜: 画面のふちから、まんなかへのびる氷の枝。1回だけ描く */
function frostPic(W,H){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),R=Math.min(W,H);const v=x.createRadialGradient(W/2,H*.46,R*.42,W/2,H*.46,Math.hypot(W,H)*.56);v.addColorStop(0,'#e8f6ff00');v.addColorStop(.6,'#d4ecff55');v.addColorStop(1,'#ffffffe0');x.fillStyle=v;x.fillRect(0,0,W,H);x.lineCap='round';
  /* 羽のような霜: 1本の軸に、短い枝をびっしり。先ほど細い */
  const arm=(X,Y,a,l,w,n)=>{const N=n?22:9,s=l/N;let px=X,py=Y,bend=(Math.random()-.5)*.05;for(let i=0;i<N;i++){a+=bend+(Math.random()-.5)*.05;const nx=px+Math.cos(a)*s,ny=py+Math.sin(a)*s,k=1-i/N;x.strokeStyle=`rgba(255,255,255,${.25+.6*k})`;x.lineWidth=Math.max(.5,w*k);x.beginPath();x.moveTo(px,py);x.lineTo(nx,ny);x.stroke();if(n)for(const d of[-.72,.72])if(n>1&&i%6===3)arm(nx,ny,a+d,l*.42*k,w*.7,1);else{const q=l*.13*k*(.6+Math.random()*.7);x.strokeStyle=`rgba(255,255,255,${.2+.35*k})`;x.lineWidth=.8;x.beginPath();x.moveTo(nx,ny);x.lineTo(nx+Math.cos(a+d)*q,ny+Math.sin(a+d)*q);x.stroke()}px=nx;py=ny}};
  const P=2*(W+H);for(let i=0;i<20;i++){let d=(i+Math.random()*.8)/20*P,X,Y;if(d<W){X=d;Y=-4}else if((d-=W)<H){X=W+4;Y=d}else if((d-=H)<W){X=W-d;Y=H+4}else{X=-4;Y=H-(d-W)}arm(X,Y,Math.atan2(H*.46-Y,W/2-X)+(Math.random()-.5)*1.1,R*(.22+Math.random()*.26),2.2,2)}return c}
/* ひび: まんなか(cx,cy)から外へ。g=色 */
function crackMake(cx,cy,D,n=11){const l=[];for(let i=0;i<n;i++){let a=i/n*6.283+Math.random()*.4,x=cx,y=cy,d=0;const p=[[x,y,0]],L=D*(.42+Math.random()*.3);while(d<L){const s=D*(.035+Math.random()*.06);a+=(Math.random()-.5)*.95;x+=Math.cos(a)*s;y+=Math.sin(a)*s;d+=s;p.push([x,y,d]);if(Math.random()<.42){let b=a+(Math.random()<.5?-1:1)*(.5+Math.random()*.6),u=x,v=y,e=d;const r=[[u,v,e]];for(let j=0;j<2+Math.random()*4;j++){const z=D*(.014+Math.random()*.03);b+=(Math.random()-.5)*.6;u+=Math.cos(b)*z;v+=Math.sin(b)*z;e+=z;r.push([u,v,e])}l.push({p:r,w:.5})}}l.push({p,w:1})}return l}
function crackDraw(x,l,reach,w,cols,al=1){x.save();x.globalCompositeOperation='lighter';x.lineJoin='miter';x.lineCap='butt';for(const[c,k,o]of[[cols[0],8,.16],[cols[0],3,.45],[cols[1],1.3,.95],['#ffffff',.6,1]]){x.strokeStyle=c;x.globalAlpha=o*al;for(const b of l){x.lineWidth=w*k*b.w;x.beginPath();let on=0;for(const[X,Y,d]of b.p){if(d>reach)break;on++?x.lineTo(X,Y):x.moveTo(X,Y)}if(on>1)x.stroke()}}x.restore()}
/* 今の画面を写しとり、かけらに分ける */
function shardMake(V,cx,cy){R.render(scene,cam);const c=document.createElement('canvas');c.width=V.c.width;c.height=V.c.height;const y=c.getContext('2d');y.drawImage(R.domElement,0,0,c.width,c.height);y.drawImage(V.c,0,0);
  const N=13,rs=[0,.1,.24,.46,1.25].map(v=>v*V.D),an=[...Array(N)].map((_,i)=>(i+Math.random()*.6)/N*6.283),pt=rs.map((r,j)=>an.map(a=>{const q=r*(j&&j<4?.8+Math.random()*.4:1),b=a+(j&&j<4?(Math.random()-.5)*.22:0);return[cx+Math.cos(b)*q,cy+Math.sin(b)*q]})),l=[];
  for(let j=1;j<rs.length;j++)for(let i=0;i<N;i++){const k=(i+1)%N,Q=j===1?[[pt[1][i],pt[1][k],[cx,cy]]]:Math.random()<.5?[[pt[j-1][i],pt[j][i],pt[j][k]],[pt[j-1][i],pt[j][k],pt[j-1][k]]]:[[pt[j-1][i],pt[j][i],pt[j-1][k]],[pt[j][i],pt[j][k],pt[j-1][k]]];for(const p of Q){const X=p.reduce((s,v)=>s+v[0],0)/3,Y=p.reduce((s,v)=>s+v[1],0)/3,d=Math.hypot(X-cx,Y-cy)/V.D;l.push({p,X,Y,vx:(X-cx)*(1.1+Math.random()*1.5)+(Math.random()-.5)*90,vy:(Y-cy)*(1+Math.random()*1.3)-V.H*(.1+Math.random()*.3),r:(Math.random()-.5)*5,f:2+Math.random()*7,z:.5+Math.random()*1.6,w:d*.16})}}return{c,l}}
function shardDraw(V,s,t,rim){const x=V.x;for(const p of s.l){const u=Math.max(0,t-p.w);const g=u*u*V.H*1.15,al=clamp(1.7-u*1.35);if(al<=0)continue;x.save();x.globalAlpha=al;x.translate(p.X+p.vx*u,p.Y+p.vy*u+g);x.rotate(p.r*u);const z=1+p.z*u;x.scale(z*(Math.cos(p.f*u)*.85+.15*(Math.cos(p.f*u)<0?-1:1)),z);x.translate(-p.X,-p.Y);x.beginPath();p.p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.save();x.clip();x.drawImage(s.c,0,0,V.W,V.H);const gl=Math.max(0,Math.sin(p.f*u*1.3+p.X));if(gl>.6&&u>0){x.fillStyle=`rgba(255,255,255,${(gl-.6)*1.3})`;x.fillRect(0,0,V.W,V.H)}x.restore();x.strokeStyle=rim[(p.X|0)%rim.length];x.lineWidth=1.6;x.stroke();x.restore()}}
/* 光のすじ */
function rays(x,cx,cy,D,n,a,c,al,w=.05){x.save();x.globalCompositeOperation='lighter';x.translate(cx,cy);x.globalAlpha=al;for(let i=0;i<n;i++){const t=a+i/n*6.283+Math.sin(i*7.3)*.2,q=w*(.5+.5*Math.sin(i*3.7)**2+.2),g=x.createLinearGradient(0,0,Math.cos(t)*D,Math.sin(t)*D),k=Array.isArray(c)?c[i%c.length]:c;g.addColorStop(0,k);g.addColorStop(1,k+'00');x.fillStyle=g;for(const z of[1,.62,.3]){x.globalAlpha=al*.45;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(t-q*z)*D,Math.sin(t-q*z)*D);x.lineTo(Math.cos(t+q*z)*D,Math.sin(t+q*z)*D);x.fill()}}x.restore()}
const glowAt=(x,X,Y,r,c,al=1,op='lighter')=>{x.save();x.globalCompositeOperation=op;x.globalAlpha=al;const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c);g.addColorStop(.35,c+'88');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2);x.restore()};
/* 前もって作った3Dの絵(sfx/)。鐘=ゆれる角度ごとに17枚、極と幻=向きを変えながら12枚。元は bl/ の bell.py と glyph.py */
const SUIM={},SUIMN={bell:[6,17],kiwa:[4,12],maboroshi:[4,12]};
function sureArt(ks){return Promise.all(ks.map(k=>SUIM[k]?.p||(SUIM[k]={p:new Promise(r=>{const i=new Image();i.onload=()=>(i.decode?.()||Promise.resolve()).catch(()=>{}).then(()=>{SUIM[k].i=i;r()});i.onerror=()=>{delete SUIM[k];r()};i.src=`sfx/${k}.webp`})}).p))}
const suCell=(x,k,n,X,Y,W)=>{const i=SUIM[k]?.i;if(!i)return 0;const c=SUIMN[k][0],q=i.naturalWidth/c;x.drawImage(i,n%c*q,(n/c|0)*q,q,q,X,Y,W,W);return 1};
/* 大きな1文字。たたきつけて、向きが変わりながら光る */
function bigChar(V,ch,t,cols,out=9,py=.44,ps=1){if(t<0)return;const x=V.x,S=Math.min(V.W*.7,V.H*.46)*ps,k=easeO(t/.2),z=mixK(3.2,1,k)*(1+.035*Math.max(0,t-.2)),al=clamp(t/.09)*(1-span(t,out,out+.28)),Y=V.H*py;if(al<=0)return;const n=ch==='極'?'kiwa':'maboroshi',C=S/.7,f=(1-(1-clamp(t/1.7))**2)*10.99,a=f|0;
  x.save();x.translate(V.W/2,Y);x.scale(z,z);x.globalAlpha=al;if(suCell(x,n,a,-C/2,-C/2,C)){x.globalAlpha=al*(f-a);suCell(x,n,a+1,-C/2,-C/2,C)}else{x.font=`800 ${S}px "Shippori Mincho B1","Hiragino Mincho ProN",serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=cols[1];x.fillText(ch,0,0)}x.restore();
  /* 角にうかぶ、細い光 */const G=ch==='極'?[[-.27,-.36,.3],[.36,-.13,.55],[.38,.3,.85],[-.36,.2,1.1]]:[[-.24,-.33,.3],[.4,-.2,.6],[-.36,.27,.9],[.2,.36,1.15]];for(const[gx,gy,g0]of G){const u=(t-g0)/.42;if(u<=0||u>=1)continue;const e=Math.sin(u*3.14159),X=V.W/2+gx*S,y=Y+gy*S,L=S*.3*e;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=al;x.translate(X,y);x.rotate(.3);for(const r of[0,1.5708]){x.rotate(r);const h=x.createLinearGradient(-L,0,L,0);h.addColorStop(0,'#fff0');h.addColorStop(.5,'#ffffff');h.addColorStop(1,'#fff0');x.fillStyle=h;x.beginPath();x.moveTo(-L,0);x.quadraticCurveTo(0,-S*.008,L,0);x.quadraticCurveTo(0,S*.008,-L,0);x.fill()}x.restore();glowAt(x,X,y,S*.1*e,cols[1],al*.9)}
  if(t<.5){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=(1-t/.5)*.9;x.strokeStyle=cols[1];x.lineWidth=10*(1-t/.5)+1;x.beginPath();x.ellipse(V.W/2,Y,S*(.4+t*3),S*(.4+t*3)*.62,0,0,7);x.stroke();x.restore()}}
/* 教会の鐘。a=ゆれ(ラジアン)。S=鐘の高さ */
function bellDraw(x,X,Y,S,a,al){const d=clamp((a*57.2958+20)/2.5,0,16),n=Math.round(d),C=S*1.72;x.save();x.translate(X,Y);x.rotate((d-n)*2.5/57.2958);x.globalAlpha=al;suCell(x,'bell',n,-C*.5,-C*.204,C);x.restore()}
/* オーロラ */
const aurC=document.createElement('canvas');aurC.width=120;aurC.height=150;
/* 小さい絵にかいてから大きくのばすので、なめらかなカーテンになって、軽い */
function aurora(V,t,al){const x=V.x,{W,H}=V,y=aurC.getContext('2d'),w=aurC.width,h=aurC.height;y.globalCompositeOperation='source-over';y.clearRect(0,0,w,h);y.globalCompositeOperation='lighter';for(let j=0;j<3;j++){const g=y.createLinearGradient(0,0,0,1),c=[['#3affc0','#4a9aff'],['#5ad0ff','#a05aff'],['#c06aff','#ff5ab8']][j];g.addColorStop(0,c[1]+'00');g.addColorStop(.45,c[1]+'88');g.addColorStop(.86,c[0]);g.addColorStop(1,c[0]+'00');y.fillStyle=g;for(let i=0;i<w;i++){const p=i/w,b=h*(.34+j*.13)+Math.sin(p*5.2+t*.7+j*2)*h*.09+Math.sin(p*11-t*.9+j)*h*.035,l=h*(.34+.1*Math.sin(p*7+j*3+t*.5)),f=.5+.28*Math.sin(p*46+t*1.6+j*4+Math.sin(p*9+t)*3)+.2*Math.sin(p*19-t*1.1);y.globalAlpha=Math.max(.05,f)*.62;y.setTransform(1,0,0,l,i,b-l);y.fillRect(0,0,1,1)}y.setTransform(1,0,0,1,0,0)}x.save();x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,al);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(aurC,-W*.02,-H*.02,W*1.04,H*1.04);x.restore()}
const RBW=['#ff5f8f','#ffb02e','#ffe95c','#5cf0a0','#5cc8ff','#b07cff'],GLD=['#ffb01f','#ffe9a0','#fffbe0','#ffe27a','#f0a020','#fff0b0','#c87810'],PHC=['#b46aff','#ffffff','#8ff4ff','#c8a0ff','#ff9fe0','#ffe95c','#8ff4ff'];
/* オーブを包む氷 */
let iceG=null;const iceOn=m=>{if(!iceG){const b=baker(),q=new T.Quaternion(),e=new T.Euler(),r=seedRnd(17);for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,a=i*2.4,s=Math.sqrt(1-y*y),d=V3(Math.cos(a)*s,y,Math.sin(a)*s),l=.17+r()*.2;e.setFromQuaternion(q.setFromUnitVectors(V3(0,1,0),d));b.add(G3.gem,['#bfeaff','#8fd0ff','#eafaff'][i%3],[d.x*.6,d.y*.6,d.z*.6],[.085+r()*.05,l,.085+r()*.05],[e.x,e.y,e.z],{g:.42})}iceG=b.mesh()}m.up.add(iceG);iceG.visible=true;return iceG};
async function sureShow(m,kd,xm,o,T1,stop){await Promise.race([sureArt(sureKeys(kd,xm)),wait(2500)]);if(stop())return;const V=sureCanvas(),x=V.x,{W,H,D}=V,at=V3(0,1.72,0),p0=at.clone().project(cam),pos=()=>{const p=at.clone().project(cam);return[(p.x+1)/2*W,(1-p.y)/2*H]};let[cx,cy]=pos(),ice=null,cr=null,sh=null,frost=null;m.up.position.x=0;
  /* 時こくの順に、音やしかけを1回ずつ出しながら、絵をかく */
  const run=(D0,ev,f)=>{let i=0;return T1(D0*1000,k=>{const t=k*D0;while(i<ev.length&&t>=ev[i][0])ev[i++][1]();x.clearRect(0,0,W,H);f(t)})};
  const fl=[...Array(150)].map(()=>({x:Math.random()*W,y:Math.random()*H,z:.4+Math.random()*1.4,s:Math.random()*6}));
  /* sp=風の速さ(0で止まる)。止まっている時は、丸い雪のまま宙にうく */
  const snow=(dt,sp,al)=>{x.save();x.lineCap='round';x.strokeStyle='#ffffff';x.fillStyle='#ffffff';for(const f of fl){f.x+=(-520*sp-12)*f.z*dt*(sp>0?1:0);f.y+=(330*sp+46)*f.z*dt*(sp>0?1:0);if(f.x<-40)f.x=W+40;if(f.y>H+30){f.y=-30;f.x=Math.random()*W*1.4}x.globalAlpha=al*(.35+.45*Math.min(1,f.z));if(sp>.25){x.lineWidth=1.3*f.z;x.beginPath();x.moveTo(f.x,f.y);x.lineTo(f.x+30*sp*f.z,f.y-19*sp*f.z);x.stroke()}else{x.beginPath();x.arc(f.x,f.y,1.9*f.z,0,7);x.fill()}}x.restore()};
  let lt=0;const step=t=>{const d=clamp(t-lt,0,.05);lt=t;return d},white=(a,c='#f2f8ff')=>{if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=c;x.fillRect(0,0,W,H);x.restore()},orb=(s,c,h)=>{m.up.scale.setScalar(s);m.neb.material.color.setRGB(...c);m.halo.material.opacity=h},quake=(s,v)=>{shake(s);navigator.vibrate?.(v)};
  /* 割れて、金の光があふれる(極) */
  const burst=(l,c)=>{[cx,cy]=pos();sh=shardMake(V,cx,cy);if(ice)ice.visible=false;m.up.visible=false;dim(.62,xm?'#1a0e04':'#160602');flashScreen('#fff0b0',.95);quake(.34,[60,30,240]);for(let i=0;i<4;i++)blast(at,[l,'#ffffff',c,l][i],2.4+i,460+i*170);pillar(V3(),l,1.7,6.5,1500);circle(V3(),l,2.2,1700);crack(V3(),l,2.1);for(let j=0;j<9;j++){const a=j*.698;zap(V3(Math.cos(a)*.3,3.6,Math.sin(a)*.3),V3(Math.cos(a)*2.1,.05,Math.sin(a)*2.1),l,9)}puff({at,n:46,tile:'rock',col:xm?['#d8f2ff','#ffd84a','#ffffff','#8fd0ff']:['#ffd84a','#fff3b0','#e0981e'],v:8,size:[.26,.08],life:1.3,g:6,vr:7});puff({at,n:90,tile:['star','spark'],col:['#ffffff',l,'#ffe9ad'],v:9,size:[.42,.04],life:1.5,vr:5,add:.5,drag:1.1})};
  /* 砕けたあとの、金の嵐 */
  let zt=0;const after=(t,e)=>{const a=1-span(t,e-.55,e);glowAt(x,cx,cy,D*.75,'#ffb020',.6*a);glowAt(x,cx,cy,D*.3,'#fff0b0',.75*a);if(a<.2)return;for(let i=0;i<4;i++){const q=Math.random()*6.283,r=.3+Math.random()*1.3;puff({at:V3(Math.cos(q)*r,.05,Math.sin(q)*r),n:1,tile:i%2?'streak':'spark',col:['#ffd84a','#fff6c8'],v:6,dir:[0,1,0],spread:.04,size:[.24,.03],life:.8,drag:.2,stretch:i%2?.3:0,add:.8})}if(t>zt){zt=t+.13;const q=Math.random()*6.283;zap(V3(Math.cos(q)*.2,3.8,Math.sin(q)*.2),V3(Math.cos(q)*2.4,.05,Math.sin(q)*2.4),'#ffd84a',9)}};
  /* 影があらわれて、こちらへとびこんできて、光がはじける(幻)。t は割れてからの秒 */
  let sil=null;if(kd==='m'){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=512;const y=c.getContext('2d');y.drawImage(im,0,0,512,512);y.globalCompositeOperation='source-in';y.fillStyle='#05020e';y.fillRect(0,0,512,512);/* 虹色のふちは、はじめに1回だけぼかして作っておく(毎コマぼかすと重い) */sil=RBW.slice(0,6).map(k=>{const g=document.createElement('canvas');g.width=g.height=300;const z=g.getContext('2d');z.shadowColor=k;z.shadowBlur=11;z.drawImage(c,22,22,256,256);return g});sil.c=c};im.src=shadeOf(o)}
  const shade0=(t,far)=>{const a=span(t,.25,1.1)*(1-span(t,2.75,3)),S=Math.min(W*1.02,H*.6),q=span(t,2.35,3),z=mixK(.8,1.03,easeO((t-.2)/2))*(1+q**2.4*1.9),X=W/2,Y=H*.38;x.save();x.globalAlpha=1-span(t,2.95,3.1);x.fillStyle=far;x.fillRect(0,0,W,H);x.restore();const al=1-span(t,2.8,3.05);if(xm)aurora(V,t,al*span(t,0,.7)*1.5);else rays(x,X,Y,D,18,t*.35,RBW,al*.42*span(t,0,.8),.06);
    glowAt(x,X,Y,S*.8*z,'#8a5aff',.75*al*a+.2*al);if(sil&&a>0){const w=S*z,d=w*.018;x.save();x.translate(X,Y);x.globalAlpha=a;const w2=w*300/256;for(let i=0;i<6;i++){const u=i*1.047+t*1.6;x.drawImage(sil[i],-w2/2+Math.cos(u)*d,-w2/2+Math.sin(u)*d,w2,w2)}x.drawImage(sil.c,-w/2,-w/2,w,w);x.restore()}bigChar(V,'幻',t-1.35,PHC,1.05,.73,.84)};
  const open6=()=>{m.up.visible=false;flashScreen('#e8d8ff',1);dim(.2,'#0a0428');quake(.3,[40,20,260]);for(let i=0;i<6;i++)blast(at,RBW[i],1.8+i*.9,420+i*130);pillar(V3(),'#ffffff',1.6,6.5,1300);circle(V3(),'#8ff4ff',2.2,1700);puff({at,n:90,tile:['star','spark'],col:RBW,v:9,size:[.42,.04],life:1.5,vr:5,add:.5,drag:1.1})};
  /* 画面のどこをタップしても飛ばせる(出た直後のタップは数えない) */
  const tp0=performance.now(),tap=e=>{const b=$('scenebtn');if(performance.now()-tp0>600&&!stop()&&!b.hidden&&!b.contains(e.target))b.click()};addEventListener('pointerdown',tap);
  try{mood('boss');if(kd==='k'&&xm){/* 聖夜の極: 霜 → 吹雪で真っ白 → 鐘が2回 → 金のひび → 凍ったオーブが砕ける */
      frost=frostPic(W|0,H|0);ice=iceOn(m);ice.scale.setScalar(.01);const rg=[],B0=2.45,B1=3.55,CK=[4.5,4.85,5.15];await run(5.62,[[0,()=>{se('sfrost');dim(.5,'#0a1c48');aim(at,.66);m.fast=.12}],[.75,()=>se('sgale')],[B0,()=>{se('sbell0');rg.push(B0);quake(.05,60)}],[B1,()=>{se('sbell1');rg.push(B1);quake(.09,120);aim(at,.5)}],[CK[0],()=>{[cx,cy]=pos();cr=crackMake(cx,cy,D);se('scrk0');quake(.1,40);dim(.72,'#060a22')}],[CK[1],()=>{se('scrk1');quake(.14,60)}],[CK[2],()=>{se('scrk2');quake(.2,90)}],[5.5,()=>{sureHush(.03);se('ssuck')}]],t=>{const d=step(t),cu=t<B1?0:1;
        const ic=easeO(span(t,.15,1.3)),gd=span(t,B1,CK[2]+.3);orb(.98,[mixK(.8,1.5,gd),mixK(1.1,1.15,gd),mixK(1.7,.55,gd)],.4+gd*.5);m.halo.material.color.set(gd>.05?'#ffc84a':'#8fd8ff');ice.scale.setScalar(.01+ic*.99);lit(at,gd>.2?'#ffd060':'#9fdcff',6+gd*16);
        const w=t<B0?span(t,.9,2.35)**1.6*.95:mixK(.95,.12,easeO(span(t,B1-.15,CK[0])));if(!calm&&t<3.8)for(let i=0;i<2;i++)puff({at:V3(rnd(2.4)+1.5,rnd(1.6)+1.8,rnd(2)),n:1,tile:'snow',col:['#ffffff','#d8f0ff'],v:7,dir:[-1,-.35,.3],spread:.12,size:[.3,.2],life:.7,vr:5});
        white(w);snow(d,t<.5?.1:mixK(.25,2.4,span(t,.5,2.1))*(1-span(t,B1,CK[0])*.85),1-span(t,CK[1],5.4)*.5);
        /* 真っ白の中の鐘 */const ba=span(t,B0-.35,B0+.1)*(1-span(t,B1+.45,B1+.95));if(ba>0){glowAt(x,W/2,H*.36,W*.75,'#ffd070',ba*.55,'source-over');bellDraw(x,W/2,H*.2,Math.min(W*.46,H*.3)*(1+.05*cu),Math.sin((t-B0)*3.1+.2)*.3*span(t,B0-.3,B0+.2),ba*.92)}
        for(const r of rg){const u=t-r;if(u<1.6){x.save();x.globalAlpha=(1-u/1.6)*.8;for(let i=0;i<3;i++){const q=u-i*.13;if(q<=0)continue;x.strokeStyle=['#ffdc80','#ffffff','#f0b040'][i];x.lineWidth=7*(1-u/1.6)+1;x.beginPath();x.arc(W/2,H*.34,q*D*.72,0,7);x.stroke()}x.restore()}}
        const fa=easeO(span(t,0,1.2));x.save();x.globalAlpha=fa;const z=1.32-.32*fa;x.translate(W/2,H/2);x.scale(z,z);x.drawImage(frost,-W/2,-H/2,W,H);x.restore();
        if(cr){const n=t<CK[1]?.22:t<CK[2]?.48:1,i=CK.filter(c=>t>=c).length-1,u=span(t,CK[i],CK[i]+.09),pr=[0,.22,.48][i];rays(x,cx,cy,D,13,1.1,'#ffd460',.16+.24*i+.1*Math.sin(t*50),.03+.02*i);glowAt(x,cx,cy,D*(.12+.09*i),'#ffd060',.8);crackDraw(x,cr,D*mixK(pr,n,u)*.72,1+i*.35,['#ffa818','#ffe27a'])}
        if(t>5.42)white(span(t,5.42,5.62)*.5,'#fff2c0')});
      /* 一瞬、音も絵も止まる */await run(.2,[],()=>{white(.5,'#fff2c0');if(cr)crackDraw(x,cr,D,2,['#ffa818','#ffe27a']);x.drawImage(frost,0,0,W,H)});if(stop())return;
      await run(1.95,[[.24,()=>{se('sslam');quake(.16,80)}]],t=>{if(!sh){se('sburst');burst('#ffd84a','#bfeaff')}lit(at,'#ffe27a',22*(1-t/1.6));after(t,1.7);rays(x,cx,cy,D,22,t*.5,['#ffd460','#fff0b0','#8fdcff'],.75*(1-span(t,1.1,1.85)),.06);bigChar(V,'極',t-.24,GLD,1.4);shardDraw(V,sh,t,['#eafaff','#ffe27a','#9fdcff'])})}
    else if(kd==='k'){/* 極: ひびから金の光 → 稲妻 → 砕ける */
      const CK=[.35,.8,1.15],TH=[1.45,1.95,2.3];let bo=[];await run(2.95,[[0,()=>{se('hush');dim(.88,'#04020a');aim(at,.6);m.fast=.15}],[CK[0],()=>{[cx,cy]=pos();cr=crackMake(cx,cy,D);se('scrk0');quake(.08,40)}],[CK[1],()=>{se('scrk1');quake(.12,60)}],[CK[2],()=>{se('scrk2');quake(.16,80);aim(at,.5)}],...TH.map((q,i)=>[q,()=>{se('sthun'+i%2);quake(.15+i*.05,90);flashScreen('#ffd860',.5+i*.12);bo=[q,...[0,1,2].map(()=>{let X=W*Math.random(),Y=-10;const p=[[X,Y,0]];for(let j=1;j<11;j++)p.push([mixK(X,cx,j/10)+(j<10?(Math.random()-.5)*60:0),mixK(-10,cy,j/10),j]);return{p,w:1}})];for(let j=0;j<5;j++){const a=Math.random()*6.283;zap(V3(Math.cos(a)*1.4,3.8,Math.sin(a)*1.4),at,'#ffd84a',8)}}]),[2.8,()=>{sureHush(.03);se('ssuck')}]],t=>{const n=CK.filter(c=>t>=c).length,g=span(t,CK[0],2.6);orb(.96+.04*Math.sin(t*40)*g,[.35+g*1.4,.3+g*1,.3+g*.2],.2+g*.7);m.halo.material.color.set('#ffb83a');m.fast=.15+g*9;lit(at,'#ffc84a',4+g*18);
        if(cr){const i=n-1,u=span(t,CK[i],CK[i]+.09),L=[.12,.3,.8];rays(x,cx,cy,D,15,t*.4,'#ffc84a',.1+g*.5+.08*Math.sin(t*47),.03+.03*g);glowAt(x,cx,cy,D*(.1+.24*g),'#ffc040',.8);crackDraw(x,cr,D*mixK(L[i-1]||0,L[i],u)*.75,.9+i*.35,['#ff9a10','#ffe27a'])}
        if(bo.length&&t-bo[0]<.22)crackDraw(x,bo.slice(1),99,2.4,['#ffb01f','#fff0a0'],1-(t-bo[0])/.22);if(t>2.8)white(span(t,2.8,2.95)*.5,'#fff2c0')});
      await run(.16,[],()=>{white(.5,'#fff2c0');if(cr)crackDraw(x,cr,D,2,['#ff9a10','#ffe27a'])});if(stop())return;
      await run(1.9,[[.24,()=>{se('sslam');quake(.16,80)}]],t=>{if(!sh){se('sburst');burst('#ffc83a','#ff8a1e')}after(t,1.7);rays(x,cx,cy,D,22,t*.5,['#ffd460','#fff0b0','#ff9a2a'],.75*(1-span(t,1.1,1.8)),.06);bigChar(V,'極',t-.24,GLD,1.35);shardDraw(V,sh,t,['#fff3c0','#ffd84a','#ffb03a'])})}
    else{/* 幻: 全部が止まる → 画面が割れる → 影 */
      const q=xm?{b:[.1,1.15,2.2],s:2.55,c:[3.75,4.15,4.45],e:4.75}:{b:[],s:.3,c:[1.6,2.05,2.35],e:2.65};let bw=0;const rg=[];await run(q.e,[[0,()=>{aim(at,.7);if(!xm){sureHush();se('ssuck')}m.fast=xm?.6:.02}],...q.b.map((b,i)=>[b,()=>{se(i?'sbell1':'sbell0');rg.push(b);quake(.05+i*.02,60)}]),...(xm?[[q.s,()=>{sureHush(.012);m.fast=0;dim(.6,'#02030c')}]]:[[q.s,()=>{dim(.97,'#000000')}]]),...q.c.map((c,i)=>[c,()=>{if(!cr){[cx,cy]=pos();cr=crackMake(W*.5,H*.4,D,13)}se('scrk'+i);quake(.08+i*.05,40+i*30)}])],t=>{const d=step(t),st=t>=q.s;orb(.95,st?[.12,.12,.16]:[.6,.7,1.1],st?.05:.35);if(xm){snow(d,st?0:.22,.95);const ba=span(t,0,.3)*(1-span(t,q.c[2]-.1,q.e));glowAt(x,W/2,H*.3,W*.7,'#ffd070',st?0:ba*.35);bellDraw(x,W/2,H*.14,Math.min(W*.4,H*.26),Math.sin(Math.min(t,q.s)*3+.1)*.3,ba*.9);for(const r of rg){const u=Math.min(t,q.s)-r;if(u<1.6){x.save();x.globalAlpha=(1-u/1.6)*.7;x.strokeStyle='#ffdc80';x.lineWidth=4;x.beginPath();x.arc(W/2,H*.28,u*D*.7,0,7);x.stroke();x.restore()}}white(st?.34:0,'#050818')}else white(span(t,.05,q.s)*.93*(1-.0*t),'#000000');
        if(cr){const i=q.c.filter(c=>t>=c).length-1,u=span(t,q.c[i],q.c[i]+.08),L=[.16,.42,1];crackDraw(x,cr,D*mixK(L[i-1]||0,L[i],u)*.75,.7+i*.35,[RBW[(t*9|0)%6],'#d8c8ff'])}});if(stop())return;
      await run(3.15,[[.35,()=>se('saur')],[1.35,()=>{se('sslam');quake(.14,80)}],[2.95,()=>{open6();sureHush(.5);se('sburst')}]],t=>{if(!sh){sureHush();sh=shardMake(V,W*.5,H*.4);se('ssky');quake(.34,[60,30,200]);m.up.visible=false;[cx,cy]=pos()}shade0(t,xm?'#02051a':'#030208');shardDraw(V,sh,t,RBW)});if(stop())return;await run(.75,[],t=>rays(x,cx,cy,D,24,t,RBW,.6*(1-t/.75),.05))}}
  finally{removeEventListener('pointerdown',tap);V.c.remove();if(ice){ice.visible=false;m.up.remove(ice)}if(stop())sureHush(.12);m.up.visible=!sh&&m.up.visible}}
const sureKeys=(kd,xm)=>[kd==='k'?'kiwa':'maboroshi',...(xm?['bell']:[])];
/* クリスマスのガシャ: はじめに流れ星が通ったら、極か幻がかならず出る */
async function sureStar(T1){const V=sureCanvas(),x=V.x,{W,H}=V,l=[];se('sstar');await T1(1250,k=>{x.clearRect(0,0,W,H);const t=k*1.25,u=easeO(t/.95),X=mixK(-W*.15,W*1.12,u),Y=mixK(H*.07,H*.34,u)-Math.sin(u*3.14)*H*.05;if(t<.95)for(let i=0;i<3;i++)l.push({x:X+rnd(5),y:Y+rnd(5),vx:rnd(26),vy:20+rnd(26),t,c:RBW[Math.random()*6|0],s:1+Math.random()*2.4});x.save();x.globalCompositeOperation='lighter';const g=x.createLinearGradient(X-W*.62,Y-H*.13,X,Y);g.addColorStop(0,'#8fd8ff00');g.addColorStop(.6,'#8fd8ff66');g.addColorStop(1,'#ffffff');x.strokeStyle=g;x.lineCap='round';for(const[w,a]of[[13,.25],[6,.5],[2.4,1]]){x.lineWidth=w;x.globalAlpha=a*(1-span(t,.8,1.1));x.beginPath();x.moveTo(X-W*.62,Y-H*.13);x.lineTo(X,Y);x.stroke()}x.restore();glowAt(x,X,Y,46,'#ffffff',1-span(t,.85,1));for(const s of l){const a=t-s.t;if(a>.7)continue;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=1-a/.7;x.fillStyle=s.c;x.translate(s.x+s.vx*a,s.y+s.vy*a);x.rotate(.78);x.fillRect(-s.s/2,-s.s*1.6,s.s,s.s*3.2);x.fillRect(-s.s*1.6,-s.s/2,s.s*3.2,s.s);x.restore()}});V.c.remove()}
/* ---------- 召喚の神殿 ----------
   ガシャの場所。祭壇の上にオーブが浮かぶ。金のオーブ=キャラ、青のオーブ=技 */
const TORUS=new T.TorusGeometry(1,.024,10,72),HALO=new T.TorusGeometry(1,.012,8,72);
const OP=PACK.orbs;
const orbTexs={};function orbTex(k){if(orbTexs[k])return orbTexs[k];const c=document.createElement('canvas');c.width=c.height=256;const t=new T.CanvasTexture(c),im=new Image();t.colorSpace=T.SRGBColorSpace;im.onload=()=>{c.getContext('2d').drawImage(im,0,0,256,256);t.needsUpdate=true};im.src=OP[k];return orbTexs[k]=t}
const haloTex=()=>orbTexs.halo??=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillRect(0,0,128,128);const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.45,'#fff8');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
function makeAltar(c,lite,gems,gem){const g=new T.Group(),b=baker(),up=new T.Group(),gold='#d9a94a';g.visible=false;
  /* 祭壇: 大理石の台と、金の輪 */
  for(const[y,r,h,k]of[[.06,1.15,.14,'#9aa0d6'],[.2,.9,.16,'#b4b9ea'],[.5,.42,.5,'#8d93cc'],[.8,.62,.14,'#c6caf4']])b.add(G3.cyl,k,[0,y,0],[r,h,r]);for(const[y,r]of[[.13,1.13],[.28,.88],[.87,.6]])b.add(TORUS,gold,[0,y,0],[r,r,r],[Math.PI/2,0,0]);
  for(let i=0;i<6;i++){const a=i*1.047+.5;b.add(G3.cone,gold,[Math.cos(a)*.52,1.02,Math.sin(a)*.52],[.05,.32,.05],[Math.sin(a)*-.35,0,Math.cos(a)*.35])}g.add(b.mesh());
  const core=new T.Mesh(sph,glowMat('#ffffff',lite,{ai:1,ar:1,add:.5,p:1.2})),orb=new T.Mesh(sph,glowMat(c,lite,{ai:.55,ar:1,add:.55,p:1.8}));core.scale.setScalar(.3);orb.scale.setScalar(.56);up.position.y=1.72;
  /* 見えるオーブは、中の星雲とガラスの2枚の絵。うしろに光をしく */
  const pic=(map,z,o)=>{const m=new T.Sprite(new T.SpriteMaterial({...(map===orbTexs.halo?{alphaMap:map}:{map}),transparent:true,depthWrite:false,...o}));m.scale.setScalar(z);up.add(m);return m},halo=pic(haloTex(),2.3,{blending:T.AdditiveBlending,color:c,opacity:.55}),neb=pic(orbTex(gem),1.16,{}),gls=pic(orbTex('g4'),1.16/.658,{});halo.renderOrder=1;neb.renderOrder=2;gls.renderOrder=3;gls.center.set(.5,.533);
  const gm=new T.MeshBasicMaterial({color:'#ffdf8a'}),rings=[0,1,2].map(i=>{const m=new T.Mesh(i<2?TORUS:HALO,gm);m.scale.setScalar([.74,.88,1.04][i]);up.add(m);return m}),orbit=new T.Group(),k=baker();gems.forEach((q,i)=>{const a=i*6.283/gems.length;k.add(G3.gem,q,[Math.cos(a)*1.02,Math.sin(a*2)*.12,Math.sin(a)*1.02],[.07,.13,.07],[0,0,0],{g:.8})});orbit.add(k.mesh(false));up.add(orbit);g.add(up);arena.add(g);return{g,up,orb,core,halo,neb,gls,gem,rings,orbit,base:[c,lite],fast:1}}
const ALTARS={char:()=>makeAltar('#f0a53a','#fff0b0',['#ffd84a','#ffffff','#ffd84a','#ffffff'],'n5'),move:()=>makeAltar('#3a6cf0','#b8ecff',Object.values(TYPES).map(t=>t.color),'n3'),gear:()=>makeAltar('#d8263a','#ffd0cc',['#e6eefc','#ff6a5a','#e6eefc','#ff6a5a'],'n7'),rep:()=>makeAltar('#2fae5a','#d8ffb0',['#8ff0a8','#ffc83a','#8ff0a8','#ffc83a'],'n8'),smk:()=>makeAltar('#8a4ae0','#ffb87a',['#ff6a1e','#b48cff','#ff6a1e','#b48cff'],'n9'),mv2:()=>makeAltar('#4a9a5a','#e8d0ff',['#8ff0a8','#b48cff','#ff8a3a','#8fd8ff'],'n9'),gr2:()=>makeAltar('#c0521e','#ffd9a0',['#ffc83a','#ff6a1e','#ffc83a','#ff6a1e'],'n7'),bus:()=>makeAltar('#c81e2a','#ffe2a0',['#ffd84a','#e0203a','#ffd84a','#e0203a'],'n9'),mv3:()=>makeAltar('#3a4ad8','#d8e4ff',['#8fd8ff','#ffd84a','#8fd8ff','#ffd84a'],'n9'),xmc:()=>makeAltar('#c8283a','#fff4d0',['#ffd84a','#8fe0ff','#ffd84a','#8fe0ff'],'n9'),xmm:()=>makeAltar('#2f8ae0','#e8fbff',['#ffffff','#ffd84a','#ffffff','#ffd84a'],'n9'),xmg:()=>makeAltar('#1f8a5a','#fff0c0',['#ffd84a','#e23a4a','#ffd84a','#e23a4a'],'n8'),gr3:()=>makeAltar('#8a6a2a','#fff0b8',['#ffe08a','#d8dce8','#ffe08a','#d8dce8'],'n7')},machines={},guest=new T.Group();arena.add(guest);
const orbColor=(m,c,l,k)=>{m.neb.material.map=orbTex(k||m.gem);m.halo.material.color.set(k==='n6'?'#b060ff':c);m.neb.material.color.setScalar(1);m.orb.material.uniforms.A.value.set(...hex(c));m.orb.material.uniforms.B.value.set(...hex(l));m.core.material.uniforms.B.value.set(...hex(l))};
/* kind の祭壇を出す。空なら全部かくす */
const altarOf=k=>machines[k]??=XMK.has(k)?dressAltar(ALTARS[k]()):ALTARS[k]();
function showMachine(kind){if(kind)altarOf(kind);for(const k in machines){const m=machines[k];m.g.visible=k===kind;m.halo.material.opacity=.55;m.beat=0;m.up.visible=true;m.up.position.y=1.72;m.up.scale.setScalar(1);m.fast=1;orbColor(m,...m.base);m.core.material.uniforms.A.value.set(1,1,1);m.core.material.uniforms.q.value.set(1,1,.5,0);m.orb.material.uniforms.q.value.set(.55,1,.55,0)}guest.clear();guest.scale.setScalar(1)}
let mistT=0;function runAltar(dt){for(const k in machines){const m=machines[k];if(!m.g.visible)continue;const t=dt*m.fast;m.rings[0].rotation.x+=t*.7;m.rings[0].rotation.y+=t*.4;m.rings[1].rotation.y+=t*.6;m.rings[1].rotation.x-=t*.35;m.rings[2].rotation.x=1.35+Math.sin(clock*.5)*.15;m.orbit.rotation.y+=t*.8;if(!calm)m.up.position.y=1.72+Math.sin(clock*1.3)*.05;m.neb.material.rotation-=t*.22;m.halo.scale.setScalar(2.3+Math.sin(clock*2.6)*.08+(m.fast-1)*.05)}
  if(!inShrine()||calm)return;mistT-=dt;if(mistT<0){mistT=.35;puff({at:V3(rnd(2.6),.05,rnd(2.6)),n:1,tile:'smoke',col:['#8f98e0','#b0a0f0'],v:.25,dir:[0,.1,1],spread:.6,size:[1.1,2],life:3.2,drag:.1,a:.22});if(machines[kind]?.g.visible)puff({at:V3(rnd(.8),1,rnd(.8)),n:1,tile:'spark',col:[machines[kind].base[1],'#ffffff'],v:.5,dir:[0,1,0],spread:.2,size:[.16,.02],life:1.8,drag:.1,add:.8})}}
/* 引いたときの場面。best=いちばん高いレア度、hot=初めて出るいいもの、kiw=極が入っている。stop()がtrueになったら終わる。
   色が1段上がるたびに、音は高く厚く、光とゆれは強くなる。極と幻の前だけ、一瞬すべてが静かになる */
async function summon(m,best,hot,stop,kiw,out=[]){/* 確定演出: 極か幻が出る時だけ。始まる段(0=青 1=銀 2=金 3=金がはじける直前)は毎回かわる */const sure=!calm&&(best>=6?'m':kiw?'k':''),xm=XMK.has(kind),from=sure?window.SUREAT??[0,1,1,2,2,2,2,3,3][Math.random()*9|0]:9;const at=V3(0,1.72,0),steps=[['#3f7af0','#bfe6ff','n3',.9],...(best>=4?[['#aebcd8','#ffffff','n4',1.6]]:[]),...(best>=5?[['#ffb01f','#fff3b0','n5',2.6]]:[]),...(best>=6?[['#140c3c','#8ff4ff','n6',5]]:kiw?[['#ff4a1e','#ffe27a','n7',4]]:[])],T1=(ms,f)=>stop()?Promise.resolve():tween(ms,k=>stop()||f(k));
  const draw=(c,k,n=2)=>{if(!calm)for(let i=0;i<n;i++){const a=Math.random()*6.283,r=2.2+Math.random();puff({at:V3(Math.cos(a)*r*.6,.3+Math.random()*3.2,Math.sin(a)*r),n:1,tile:['spark','glow','star'],col:[c,'#ffffff'],size:[.24,.03],life:.55,to:at,add:.8,vr:3})}};
  /* 台からのぼる光のすじ。段が上がるほど、多く、速い */
  const rise=(l,p)=>{if(!calm&&Math.random()<p*.22){const a=Math.random()*6.283,r=.5+Math.random()*1.1;puff({at:V3(Math.cos(a)*r,.05,Math.sin(a)*r),n:1,tile:'streak',col:[l,'#ffffff'],v:3+p*1.6,dir:[0,1,0],spread:.03,size:[.16+p*.02,.03],life:.7,drag:.2,stretch:.3,add:.8})}};
  if(sure)sureArt(sureKeys(sure,xm));bgm(null);aim(at,.8);if(sure&&xm&&(window.SURESTAR??Math.random()<.5))sureStar(T1);se('charge');const s0=spin;
  /* 柱の明かりが手前から奥へともり、オーブに光が集まる */
  let lamp=-1;await T1(1000,k=>{m.fast=1+k*5;spin=s0+(calm?0:(1-(1-k)**2)*.22);const i=k*5|0;if(i!==lamp){lamp=i;se('step');for(const z of[-LAMPZ,LAMPZ])puff({at:V3(LAMPX[i],1.95,z),n:7,tile:['glow','spark'],col:['#ffe9ad','#ffffff'],v:1.6,size:[.8,.05],life:.8,add:.9})}draw('#ffe9ad',k);lit(at,m.base[1],3+k*6)});
  for(let i=0;i<steps.length&&!stop();i++){if(sure&&(i===3||i===from+1))break;const[c,l,tex,p]=steps[i],last=i===3;
    if(last){/* 極と幻の前: 光が消え、音がやみ、鼓動だけが2回ひびく */const z=m.up.scale.x;m.fast=.25;mood('boss');dim(.86,'#02010c');for(let b=0;b<2&&!stop();b++){await T1(b?430:380,k=>{const q=Math.max(0,1-Math.abs(k-.25)*6);if(!b&&k<.02||!m.beat&&k>.2){m.beat=1;se('heart')}m.up.scale.setScalar(z*(.8+q*.12));m.neb.material.color.setScalar(.28+q*.5);m.halo.material.opacity=.12+q*.5});m.beat=0}m.halo.material.opacity=.55;m.neb.material.color.setScalar(1)}
    else if(i)/* 次の色へ: ぎゅっと縮んで、はじける */await T1(calm?60:190,k=>{m.up.scale.setScalar(1-k*.22);m.neb.material.color.setScalar(1+k*1.4);draw(l,k,3);lit(at,l,10+k*8)});
    if(stop())break;orbColor(m,c,l,tex);if(tex==='n6'){m.core.material.uniforms.A.value.set(...hex('#0a0626'));m.core.material.uniforms.q.value.set(1,1,0,0);m.orb.material.uniforms.q.value.set(.9,1,.05,0)}
    aim(at,.74-i*.075);se('rise'+(last?tex==='n6'?'m':'k':i));navigator.vibrate?.(last?[40,30,160]:12+i*14);blast(at,l,1.3+i*.65,430);circle(V3(),l,1.4+i*.2,900+i*250);for(let j=0;j<i;j++)puff({at,n:1,tile:'ring',col:[l,c],size:[.5,3.2+i+j],life:.5+j*.14,drag:0,add:.5});if(i)puff({at,n:10+i*12,tile:['star','spark'],col:['#ffffff',l,c],v:3+i*1.5,size:[.3+i*.05,.04],life:.8+i*.1,vr:4,add:.5,drag:1.2});
    if(i>=2){flashScreen(l,.45);shake(.05*i);speedLines(500+i*150);pillar(V3(),l,.7+i*.15,5,900+i*300)}
    if(last){dim(tex==='n6'?.72:.62,tex==='n6'?'#04021a':'#1c0306');crack(V3(),tex==='n6'?'#8ff4ff':'#ffd84a',1.7);if(!calm)for(let j=0;j<6;j++){const a=j*1.047;zap(V3(Math.cos(a)*.4,2.7,Math.sin(a)*.4),V3(Math.cos(a)*1.6,.05,Math.sin(a)*1.6),l,8)}}
    let zt=0;await T1(last?1500:[430,520,820][i],k=>{m.fast=5+p*4+k*(3+p*2);m.up.scale.setScalar(1+Math.sin(k*3.1416)*.1*(i+1)+i*.03);draw(l,k,1+Math.round(p*1.2));rise(l,p);lit(at,l,Math.min(16,7+p*3));if(i)shake(.009*p*(.5+k));if(last&&!calm&&k*7>zt){zt++;const a=Math.random()*6.283;zap(V3(Math.cos(a)*1.5,.1+Math.random()*3,Math.sin(a)*1.5),at,l,6)}})}
  if(stop())return;
  const go6=async()=>{await sureShow(m,sure,xm,out.find(o=>o.r===6),T1,stop);dim(0);if(!stop())await T1(380,()=>{})};if(sure&&from<3)return go6();
  /* オーブがふるえ、割れて、光があふれる */
  const[c,l]=steps[sure?2:steps.length-1];aim(at,.52);se(steps.length>2?'brink':'warn');await T1(hot?750:420,k=>{m.up.position.x=calm?0:Math.sin(k*70)*.05*k;m.up.scale.setScalar(1-k*.18);m.neb.material.color.setScalar(1+k*k*3);m.halo.scale.setScalar(2.3+k*2);draw('#ffffff',k,5);lit(at,'#ffffff',10+k*12)});m.up.position.x=0;if(stop())return;if(sure)return go6();
  m.up.visible=false;se('big');se('chest');flashScreen(l,.9);shake(.2);for(let i=0;i<3;i++)blast(at,[l,'#ffffff',c][i],2.4+i,460+i*160);pillar(V3(),l,1.1+best*.08,6,900);
  puff({at,n:26,tile:'rock',col:[c,l,'#ffffff'],v:6.5,size:[.24,.08],life:1,g:6,vr:7});puff({at,n:hot?70:40,tile:['star','spark'],col:['#ffffff',l,'#ffe9ad'],v:7.5,size:[.4,.04],life:1.1,vr:5,add:.5,drag:1.2});if(best>=5)puff({at:V3(0,3.6,0),n:40,r:2.4,tile:['petal','star'],col:['#ff9fe0','#8ff4ff','#ffe27a','#ffffff'],v:1,dir:[0,-1,0],spread:.5,size:[.26,.18],life:2.4,vr:3});
  await T1(420,()=>{})}
function pop(a,txt){const v=arena.localToWorld(mid(a).add(new T.Vector3((Math.random()-.5)*.5,.7,0))).project(cam),d=document.createElement('div');
  d.className='pop';d.textContent=txt;d.style.left=Math.min(innerWidth-50,Math.max(50,(v.x+1)/2*innerWidth))+'px';d.style.top=Math.max(120,(1-v.y)/2*fullH())+'px';document.body.append(d);setTimeout(()=>d.remove(),900)}
/* クリティカル: 虹色の文字と、星形のひかり */
function critShow(a){const p=mid(a),v=arena.localToWorld(p.clone().add(new T.Vector3(0,Math.min(1.25,a.h*.5+.35),0))).project(cam),d=document.createElement('div');d.className='crit';d.setAttribute('aria-label','クリティカル');d.innerHTML='<i>CRITICAL</i><b>CRITICAL</b>';d.style.left=clamp((v.x+1)/2*innerWidth,132,innerWidth-132)+'px';d.style.top=Math.max(170,(1-v.y)/2*fullH()-40)+'px';document.body.append(d);setTimeout(()=>d.remove(),1150);se('just');flashScreen('#ffffff',.42);shake(calm?0:.13);
  puff({at:p,n:1,tile:'slash',col:['#ffffff'],size:[3,4],life:.24,rot:.6,drag:0,add:.7});puff({at:p,n:calm?6:22,tile:['streak','spark'],col:['#ff5a7a','#ffb02e','#fff06a','#5affa0','#5ab8ff','#b48cff'],v:7,size:[.42,.04],life:.7,drag:2,add:.6})}
const goHome=a=>{const s=a.root.position.clone();return tween(260,k=>a.root.position.lerpVectors(s,a.home,k))};
async function hurt(b,strong){if(!b.down)nudge(b,strong?-.55:-.34,(Math.random()-.5)*.6,-.05,strong?190:120);await tween(strong?420:280,k=>{const s=(1-k)*Math.sin(k*40)*(strong?.16:.09);b.body.position.x=s;b.body.position.z=-Math.sin(Math.min(1,k*3)*1.571)*(1-k)*(strong?.42:.16);b.body.scale.set(1+(1-k)*.2,1-(1-k)*.25,1+(1-k)*.2)});b.body.position.x=b.body.position.z=0;b.body.scale.set(1,1,1)}
/* ---------- 音 ---------- */
/* ===== 音 =====  BGMも効果音も、その場で計算して鳴らす(音声ファイルなし)。曲はこのゲームのオリジナル */
let ac,seOn=store.get('t3se')!=='0',bgmOn=store.get('t3bgm')!=='0',seG,bgG,nz;
function wake(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();c.connect(ac.destination);seG=ac.createGain();bgG=ac.createGain();seG.connect(c);bgG.connect(c);seG.gain.value=seOn?.9:0;bgG.gain.value=bgmOn?.5:0;nz=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac.state!=='running')ac.resume().catch(()=>{});if(!tune.timer)startTune()}catch{}}
/* iPhoneは画面を押すまで音を出せないので、最初のタッチで準備する */
for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,wake,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend().catch(()=>{}):ac.resume().catch(()=>{})});
function tone(out,f,t,d,{type='square',v=.07,to=f,a=.005,vib=0}={}){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);if(vib){const l=ac.createOscillator(),k=ac.createGain();l.frequency.value=5.5;k.gain.value=f*.008;l.connect(k).connect(o.frequency);l.start(t+.12);l.stop(t+d)}g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)}
function hiss(out,t,d,{f=800,to=60,v=.12,type='lowpass',q=1,a=.004}={}){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nz;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
const live=()=>seOn&&ac?.state==='running';
function beep(f,t=.12,to=f,type='square'){if(live())tone(seG,f,ac.currentTime,t,{type,to})}
function noise(t,f=800,v=.12){if(live())hiss(seG,ac.currentTime,t,{f,v})}
const midi=n=>440*2**((n-69)/12);
/* 効果音の名前 → 鳴らしかた */
const riser=(t,b,l,v)=>{l.forEach((n,i)=>{tone(seG,midi(b+n),t+i*.045,.55+i*.05,{type:'triangle',v});tone(seG,midi(b+n+12),t+i*.045,.35,{type:'sine',v:v*.45})});tone(seG,midi(b-24),t,.4,{type:'sine',v:v*3,to:midi(b-36)});hiss(seG,t,.35,{f:1200+b*20,to:5200,v:v*1.2,type:'bandpass',a:.03})};
const SE={
  tap:t=>tone(seG,880,t,.06,{type:'triangle',v:.12,to:1250}),ok:t=>{tone(seG,660,t,.08,{type:'triangle',v:.13});tone(seG,990,t+.07,.13,{type:'triangle',v:.13})},back:t=>tone(seG,620,t,.1,{type:'triangle',v:.11,to:380}),no:t=>{tone(seG,190,t,.09,{v:.06});tone(seG,160,t+.1,.13,{v:.06})},
  step:t=>{tone(seG,420,t,.07,{type:'triangle',v:.12,to:640});hiss(seG,t,.05,{f:2500,v:.03})},coin:t=>{tone(seG,1319,t,.07,{type:'square',v:.045});tone(seG,1760,t+.07,.28,{type:'square',v:.045})},
  hit:t=>{hiss(seG,t,.16,{f:2600,v:.3});tone(seG,210,t,.15,{type:'square',v:.12,to:60})},big:t=>{hiss(seG,t,.7,{f:1900,v:.42});tone(seG,130,t,.55,{type:'sine',v:.4,to:32});hiss(seG,t,.09,{f:6000,to:2000,v:.2,type:'highpass'})},dash:t=>{hiss(seG,t,.22,{f:900,to:5200,v:.22,type:'bandpass',q:1.2,a:.05});tone(seG,1500,t+.12,.3,{type:'sine',v:.04,to:2400})},guard:t=>{for(const f of[1180,1770,2360])tone(seG,f,t,.32,{type:'triangle',v:.07});hiss(seG,t,.06,{f:5000,v:.08,type:'highpass'})},
  fire:t=>{hiss(seG,t,.7,{f:300,to:2400,v:.24,type:'bandpass',q:.7,a:.2});tone(seG,90,t,.6,{type:'sawtooth',v:.05,to:210})},water:t=>{for(let i=0;i<7;i++)tone(seG,300+Math.random()*500,t+i*.07,.12,{type:'sine',v:.12,to:900+Math.random()*600});hiss(seG,t,.7,{f:900,to:2600,v:.1,type:'bandpass',a:.25})},
  leaf:t=>{for(let i=0;i<5;i++)hiss(seG,t+i*.08,.13,{f:3500+i*500,to:6500,v:.09,type:'bandpass',q:2,a:.04});tone(seG,520,t,.4,{type:'triangle',v:.06,to:1040})},plain:t=>[76,81,85,88,93].forEach((n,i)=>tone(seG,midi(n),t+i*.055,.22,{type:'triangle',v:.09})),
  charge:t=>{tone(seG,110,t,1.4,{type:'sawtooth',v:.07,to:440});hiss(seG,t,1.4,{f:200,to:3000,v:.12,type:'bandpass',a:1})},heal:t=>[72,76,79,84,88].forEach((n,i)=>tone(seG,midi(n),t+i*.08,.4,{type:'sine',v:.12})),up:t=>[60,64,67,72].forEach((n,i)=>tone(seG,midi(n),t+i*.06,.18,{type:'square',v:.05})),
  chest:t=>{hiss(seG,t,.25,{f:500,v:.2});[67,71,74,79,83,86].forEach((n,i)=>tone(seG,midi(n),t+.2+i*.07,.35,{type:'triangle',v:.12}))},win:t=>[[72,0],[72,.13],[72,.26],[76,.39],[74,.6],[76,.73],[79,.9]].forEach(([n,d])=>{tone(seG,midi(n),t+d,n===79?.8:.2,{v:.07});tone(seG,midi(n-8),t+d,n===79?.8:.2,{type:'triangle',v:.09})}),
  lose:t=>[[67,0],[64,.2],[60,.4],[55,.62]].forEach(([n,d])=>tone(seG,midi(n),t+d,.35,{type:'triangle',v:.13})),fill:t=>[60,64,67,72].forEach((n,i)=>tone(seG,midi(n+12),t+i*.07,.12,{type:'sine',v:.05})),join:t=>[[60,0],[64,.1],[67,.2],[72,.3],[76,.4],[79,.5],[84,.62],[79,.8],[84,.94]].forEach(([n,d])=>{tone(seG,midi(n),t+d,n===84?.7:.22,{v:.06});tone(seG,midi(n-12),t+d,.3,{type:'triangle',v:.1})}),
  just:t=>{[[79,0],[83,.05],[86,.1],[91,.15],[95,.22]].forEach(([n,d])=>{tone(seG,midi(n),t+d,.55,{type:'triangle',v:.12});tone(seG,midi(n+12),t+d,.4,{type:'sine',v:.06})});hiss(seG,t,.5,{f:5000,to:11000,v:.07,type:'highpass'});tone(seG,196,t,.3,{type:'sine',v:.2,to:98})},
  hush:t=>{hiss(seG,t,2.6,{f:3000,to:120,v:.12,type:'bandpass',a:.4});tone(seG,880,t,2.4,{type:'sine',v:.09,to:55});for(let i=0;i<5;i++)tone(seG,1568,t+.4+i*.5,.06,{type:'triangle',v:.1})},
  myth:t=>{hiss(seG,t,1.4,{f:5000,to:300,v:.3});tone(seG,65,t,1.8,{type:'sine',v:.4,to:32});[[60,0],[67,.12],[72,.24],[76,.36],[79,.48],[84,.6],[88,.76],[91,.92],[96,1.1]].forEach(([n,d])=>{tone(seG,midi(n),t+d,1.6,{type:'sine',v:.12,vib:1});tone(seG,midi(n-12),t+d,.9,{type:'triangle',v:.09})});for(const n of[60,64,67,72,79])tone(seG,midi(n),t+1.4,2.6,{type:'triangle',v:.08})},
  /* 戦いに入る時: 風が迫る音と、太鼓2回、最後に金属のひびき。ボスは、低い太鼓3回と、下がっていくうなり */
  gate:t=>{hiss(seG,t,.46,{f:260,to:4200,v:.24,type:'bandpass',q:.9,a:.34});for(const[d,v]of[[0,.3],[.2,.4]]){tone(seG,150,t+d,.2,{type:'sine',v,to:52});hiss(seG,t+d,.05,{f:1400,v:.1})}tone(seG,92,t+.4,.6,{type:'sine',v:.42,to:36});for(const f of[587,880,1318])tone(seG,f,t+.4,.7,{type:'triangle',v:.045})},
  gateb:t=>{for(let i=0;i<3;i++){const d=i*.26;tone(seG,112-i*12,t+d,.34,{type:'sine',v:.42+i*.05,to:34});hiss(seG,t+d,.1,{f:700,v:.2})}tone(seG,196,t,1.1,{type:'sawtooth',v:.05,to:58});tone(seG,207,t,1.1,{type:'sawtooth',v:.04,to:61});hiss(seG,t,.8,{f:180,to:2400,v:.2,type:'bandpass',q:.8,a:.6});tone(seG,46,t+.78,1.1,{type:'sine',v:.45,to:28})},
  /* ガシャで色が上がる時の音。段ごとに、高く、厚くなる */
  rise0:t=>riser(t,60,[0,7,12],.075),rise1:t=>riser(t,64,[0,4,7,12,16],.075),rise2:t=>{riser(t,67,[0,4,7,12,16,19,24],.07);tone(seG,98,t,.8,{type:'sine',v:.34,to:49});hiss(seG,t,.5,{f:5000,to:11000,v:.07,type:'highpass'})},
  risek:t=>{riser(t,69,[0,3,7,12,15,19,24,27],.075);tone(seG,73,t,1.6,{type:'sine',v:.45,to:34});hiss(seG,t,1,{f:2600,to:200,v:.34});for(const n of[45,52,57,60,64])tone(seG,midi(n),t+.05,2.2,{type:'sawtooth',v:.032});for(let i=0;i<4;i++)hiss(seG,t+.25+i*.21,.09,{f:7000,to:2500,v:.13,type:'highpass'})},
  risem:t=>{riser(t,72,[0,3,6,10,12,15,18,22,24],.06);tone(seG,55,t,2.4,{type:'sine',v:.48,to:27});hiss(seG,t,1.6,{f:4200,to:140,v:.32});for(const n of[41,48,53,56,60,68])tone(seG,midi(n),t+.05,2.6,{type:'triangle',v:.06,vib:1});for(let i=0;i<5;i++)tone(seG,1568*(1+i*.12),t+.3+i*.24,.5,{type:'sine',v:.05})},
  heart:t=>{tone(seG,72,t,.2,{type:'sine',v:.5,to:38});tone(seG,60,t+.17,.24,{type:'sine',v:.36,to:32})},
  brink:t=>{hiss(seG,t,.75,{f:300,to:7000,v:.17,type:'bandpass',q:1,a:.6});for(let i=0;i<9;i++)tone(seG,midi(72+i),t+i*.075,.09,{type:'triangle',v:.05+i*.008})},
  talk:t=>tone(seG,500+Math.random()*220,t,.045,{type:'triangle',v:.06}),warn:t=>{for(let i=0;i<3;i++)tone(seG,233,t+i*.5,.4,{type:'sawtooth',v:.09,to:175})},roar:t=>{hiss(seG,t,1,{f:700,to:110,v:.4,a:.06});tone(seG,120,t,1,{type:'sawtooth',v:.16,to:42})}};
const se=n=>{if(live())try{SE[n](ac.currentTime+.005)}catch{}};
/* ---- BGM ----  mel: 8分音符ごとの音(.=のばす -=休み)。1小節8つ。ch: 1小節ごとのコード(ルート,長短) */
const N=s=>{const m=/^([a-g])(#|b)?(\d)$/.exec(s);return{c:0,d:2,e:4,f:5,g:7,a:9,b:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12};
const TUNES={
  home:{bpm:112,sw:.12,lead:'triangle',ch:'C G/ Am F C Em F G C G/ Am F Dm G C C',mel:'e5 . g5 e5 c5 . d5 e5 | d5 . b4 . g4 . . - | c5 . e5 c5 a4 . b4 c5 | a4 . . c5 f5 . e5 d5 | e5 . g5 e5 c6 . b5 g5 | b5 . g5 . e5 . . - | a5 g5 f5 e5 f5 . a5 . | g5 . . . - g4 a4 b4 | e5 . g5 e5 c5 . d5 e5 | d5 . b4 . g4 . . - | c5 . e5 a5 g5 . e5 c5 | f5 . a5 . g5 f5 e5 . | d5 . f5 a5 . g5 f5 d5 | b4 . d5 . g5 . f5 . | e5 . c5 . g4 . c5 . | . . - - - - - -'},
  open:{bpm:120,lead:'square',ch:'G D Em C G D C D',mel:'d5 . g5 . b5 . a5 g5 | f#5 . a5 . d5 . . - | e5 . g5 . b5 . d6 b5 | c6 . b5 a5 g5 . . - | b5 . d6 . b5 . a5 g5 | a5 . f#5 . d5 . e5 f#5 | g5 . e5 . c5 . e5 g5 | a5 . . b5 a5 . . -'},
  hot:{bpm:126,lead:'square',drum:1,ch:'Am Am F G Am C F E',mel:'a4 . c5 a4 e5 . d5 c5 | a4 - a4 c5 d5 . c5 b4 | c5 . f5 . e5 c5 a4 . | b4 . d5 . g5 . . - | a5 . g5 e5 c5 . d5 e5 | g5 . e5 . c5 . . - | f5 e5 d5 c5 a4 . c5 . | b4 . e5 . g#4 . . -'},
  water:{bpm:104,sw:.2,lead:'sine',ch:'F C Dm Bb F Am Bb C',mel:'c5 . f5 . a5 . g5 f5 | e5 . g5 . c5 . . . | d5 . f5 . a5 . c6 a5 | bb5 . a5 g5 f5 . . - | a5 . c6 . a5 . g5 f5 | e5 . a5 . c6 . . . | d6 . c6 bb5 a5 . g5 f5 | g5 . . a5 g5 . . -'},
  grass:{bpm:108,lead:'triangle',ch:'Dm G Dm C F C G Am',mel:'d5 - a4 d5 f5 . e5 d5 | b4 . d5 . g5 . . - | f5 - d5 f5 a5 . g5 f5 | e5 . c5 . g4 . . - | a4 c5 f5 . a5 . g5 f5 | g5 . e5 . c5 . e5 . | d5 . b4 d5 g5 . f5 e5 | e5 . . . a4 . c5 .'},
  dark:{bpm:96,lead:'sine',ch:'Em C Am B Em G Am B',mel:'e5 . b5 . g5 . f#5 e5 | g5 . . . e5 . . - | c5 . e5 . a5 . g5 f#5 | d#5 . f#5 . b5 . . . | b5 . e6 . d6 . b5 g5 | d5 . g5 . b5 . . - | a5 . g5 e5 c5 . e5 . | f#5 . d#5 . b4 . . -'},
  fight:{bpm:148,lead:'square',drum:2,ch:'Am F G Am Am F G E Dm Am F G Dm Am E E',mel:'a4 . e5 . a5 . g5 e5 | f5 . e5 c5 a4 . c5 . | b4 . d5 . g5 . f5 d5 | e5 . . c5 a4 . . - | a4 . e5 . a5 . b5 c6 | a5 . f5 . c5 . f5 . | g5 . f5 d5 b4 . d5 . | e5 . . . g#4 . b4 . | d5 . f5 . a5 . f5 d5 | c5 . e5 . a5 . . - | f5 e5 f5 a5 c6 . a5 . | b5 . g5 . d5 . g5 . | a5 g5 f5 e5 d5 . f5 . | e5 . c5 . a4 . e5 . | g#5 . e5 . b4 . e5 . | g#5 . b5 . e5 . . -'},
  boss:{bpm:164,lead:'sawtooth',drum:3,ch:'Em Em F F Em Em Am B Em G F Em Am Em B B',mel:'e4 e4 g4 e4 bb4 a4 g4 e4 | e4 e4 g4 e4 b4 . . - | f4 f4 a4 f4 c5 b4 a4 f4 | f4 . a4 . c5 . f5 . | e5 . d5 b4 g4 . b4 . | e5 . g5 . f#5 e5 d5 b4 | c5 . e5 . a5 . g5 e5 | d#5 . f#5 . b5 . . - | e5 . b5 . g5 . e5 . | d5 . b5 . g5 . d5 . | c5 . a5 . f5 . c5 . | b4 . g5 . e5 . . - | a5 g5 e5 c5 a4 . c5 . | b4 . e5 . g5 . b5 . | a5 . f#5 . d#5 . f#5 . | b5 . . . b4 . b4 .'},
  talk:{bpm:84,lead:'sine',soft:1,ch:'F C Dm Am Bb F Gm C',mel:'a5 . . . f5 . c5 . | g5 . . . e5 . . . | f5 . . . d5 . a4 . | c5 . . . . . e5 . | d5 . . . f5 . bb5 . | a5 . . . f5 . . . | g5 . . . bb5 . a5 g5 | g5 . . . . . . -'}};
const tune={name:null,want:null,timer:0,i:0,t:0};
const chord=c=>{const m=/^([A-G])(#|b)?(m)?(\/)?$/.exec(c),r=N(m[1].toLowerCase()+(m[2]||'')+'2');return[r,m[3]?3:4]};
const parsed={},scoreOf=n=>parsed[n]??=(()=>{const s=TUNES[n];return{...s,ch:s.ch.split(' ').map(chord),mel:s.mel.replace(/\|/g,' ').trim().split(/\s+/)}})();
/* BGMを切りかえる */
/* ---- 曲(MP3) ----  場面の名前 → [ファイル, くり返す長さ(秒)]。前後に少し余分があるので、どのブラウザでも切れ目なくつながる。
   読みこめないときは、上の自動演奏の曲(TUNES)にもどる。曲の出どころは bgm/CREDITS.txt */
const LANDSONG={holy:'gacha',ash:'snow',glow:'gacha',geode:'snow',mech:'map',xmas:'snow',lose:'gacha'/*+*/};
const SONGS={map:['bgm/map.mp3',90.9474],fight:['bgm/fight.mp3',74.6530],boss:['bgm/boss.mp3',71.2223],gacha:['bgm/gacha.mp3',58.0747],home:['bgm/home.mp3',75.4104],snow:['bgm/snow.mp3',58.1637],fight2:['bgm/fight2.mp3',66.4384]},songOf=n=>n==='talk'?'gacha':n in LANDSONG?LANDSONG[n]:SONGS[n]?n:'map';
const songBuf=new Map(),songBad={};let curSong=null,heard=null;/* curSong=鳴らしたい曲 heard=いま聞こえている曲。次の曲の用意ができてから、重ねて入れかえる */
const loadSong=k=>songBuf.get(k)||(()=>{const p=fetch(SONGS[k][0]).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>{const q=ac.decodeAudioData(b,y,n);q?.catch?.(()=>{})}));songBuf.set(k,p);p.catch(()=>{songBad[k]=1;songBuf.delete(k)});/* 大きいので、2曲だけおぼえておく */if(songBuf.size>2)songBuf.delete(songBuf.keys().next().value);return p})();
const fadeOut=(s,t)=>{if(!s?.src)return;const n=ac.currentTime;s.g.gain.cancelScheduledValues(n);s.g.gain.setValueAtTime(s.g.gain.value,n);s.g.gain.linearRampToValueAtTime(.0001,n+t);s.src.stop(n+t+.05)};
function stopSong(t=.45){curSong=null;fadeOut(heard,t);heard=null}
async function playSong(k){if(curSong?.k===k||!bgmOn)return;const me=newSong(k);try{const buf=await loadSong(k);if(curSong!==me||!bgmOn)return;const src=ac.createBufferSource(),g=ac.createGain(),n=ac.currentTime;src.buffer=buf;src.loop=true;src.loopStart=.2;src.loopEnd=.2+SONGS[k][1];g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(1.15,n+1);src.connect(g);g.connect(bgG);src.start(n,.4);me.src=src;me.g=g;fadeOut(heard,1.2);heard=me}catch{if(curSong===me){curSong=null;songBad[k]=1;tune.cur=null;bgm(tune.want)}}}
const newSong=k=>curSong={k};
function synth(n){n={gacha:'dark',fight2:'fight',home:'home',snow:'dark',ruin:'open',glow:'dark',geode:'dark',mech:'dark',xmas:'dark',holy:'dark',ash:'dark',lose:'talk'}[n]||n;if(tune.name===n)return;tune.name=n;tune.i=0;tune.t=ac.currentTime+.08}
function bgm(n){tune.want=n;if(!ac||tune.cur===n)return;tune.cur=n;if(!n){stopSong();tune.name=null;return}const k=songOf(n);if(songBad[k]){stopSong();synth(n)}else{tune.name=null;playSong(k)}}
function startTune(){tune.timer=setInterval(()=>{if(ac.state!=='running')return;if(tune.want&&tune.want!==tune.cur)bgm(tune.want);if(!tune.name||!bgmOn)return;if(tune.t<ac.currentTime-.3)tune.t=ac.currentTime+.05;while(tune.t<ac.currentTime+.22)playStep()},60)}
function playStep(){const s=scoreOf(tune.name),q=30/s.bpm,i=tune.i%s.mel.length,t=tune.t+(i%2?q*(s.sw||0):0),k=i%8,[r,th]=s.ch[(i>>3)%s.ch.length],n=s.mel[i];
  if(n!=='.'&&n!=='-'){let l=1;while(l<8&&s.mel[i+l]==='.')l++;const v={square:.05,sawtooth:.042,triangle:.13,sine:.15}[s.lead];tone(bgG,midi(N(n)),t,q*l*.95+.05,{type:s.lead,v,vib:l>2,a:.012});if(!s.soft)tone(bgG,midi(N(n)+12),t,q*.8,{type:'sine',v:v*.22})}
  if(s.soft){if(k%2===0)tone(bgG,midi(r+[12,19,24+th-12+12,19][k/2]+12),t,q*3,{type:'sine',v:.08})}
  else{const b=s.drum>1?[0,0,12,0,0,7,12,7][k]:[0,null,null,7,12,null,7,null][k];if(b!=null)tone(bgG,midi(r+b),t,q*(s.drum>1?.85:1.4),{type:'triangle',v:.2});const a=[0,th,7,12,7,th,7,12][k];tone(bgG,midi(r+24+a),t,q*.8,{type:s.drum>2?'square':'triangle',v:s.drum>2?.022:.05})}
  const d=s.drum||(s.soft?0:.5);if(d){if(k===0||d>1&&k===4||d>2&&k===6)tone(bgG,150,t,.13,{type:'sine',v:.34,to:42});if(d>=1&&(k===2||k===6)||d===.5&&k===4)hiss(bgG,t,.1,{f:d===.5?5200:1900,to:900,v:d===.5?.05:.13,type:'bandpass',q:.8});if(d>=1||k%2)hiss(bgG,t,.035,{f:8000,to:7000,v:.035,type:'highpass'})}
  tune.t+=q;tune.i++}
const setSound=(k,on)=>{if(k==='se'){seOn=on;store.set('t3se',on?'1':'0');if(ac)seG.gain.value=on?.9:0}else{bgmOn=on;store.set('t3bgm',on?'1':'0');if(ac){bgG.gain.cancelScheduledValues(0);bgG.gain.value=on?.5:0;if(on){tune.cur=null;bgm(tune.want)}else stopSong(.1)}}};
/* ガシャの確定演出の音(sure.js が使う) */
const SURE={sfrost:[.85,'charge'],sgale:[1,'charge'],sbell0:[.75,'heart'],sbell1:[1,'heart'],scrk0:[.8,'hit'],scrk1:[.9,'hit'],scrk2:[1,'big'],ssuck:[.8,'hush'],sburst:[1.15,'big'],sstar:[.8,'rise0'],ssky:[1.15,'big'],saur:[.7,'myth'],sthun0:[1,'big'],sthun1:[1,'big'],sslam:[1,'chest']},sureB={},sureNow=new Set();let sureGet=0;
/* 録音を重ねて作った音(sfx/)。読めていない時は、前からの計算の音にする */
for(const k in SURE)SE[k]=t=>{const b=sureB[k],[v,alt]=SURE[k];if(!b)return SE[alt](t);const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(seG);s.start(t);const o={s,g};sureNow.add(o);s.onended=()=>sureNow.delete(o)};
function sureLoad(){if(sureGet||!ac||calm)return;sureGet=1;for(const k in SURE)fetch(`sfx/${k}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((o,x)=>ac.decodeAudioData(b,o,x)?.catch?.(()=>{}))).then(b=>sureB[k]=b).catch(()=>{})}
const sureHush=(s=.02)=>{for(const o of sureNow){const n=ac.currentTime;o.g.gain.cancelScheduledValues(n);o.g.gain.setValueAtTime(o.g.gain.value,n);o.g.gain.linearRampToValueAtTime(0,n+s);try{o.s.stop(n+s+.02)}catch{}}};

/* ---------- 見る向き ---------- */
let field='open',mode='home',spin=0,zoom=1,run=0,close=0;
const rad=T.MathUtils.degToRad;
/* 地図のカメラ: 奥のボスの頭が、上の枠より下に、手前の足場が、下の枠より上に入る近さと高さを決める。枠や画面の大きさが変わった時だけ計算しなおす */
let mapF=null;
function mapFit(W,H,tan,el){if(mapF)return mapF;const b=mapG.userData.boss;if(!b)return{d:9,y:0};const hi=(!$('evb').hidden&&!LS()&&$('evb').offsetWidth>300?$('evb'):$('wname')).getBoundingClientRect().bottom+8,lo=$('map').getBoundingClientRect().top-20,L=spot(0,-.05,.1),c=Math.cos(el),s=Math.sin(el),
  /* 世界の点が、画面のまん中から何pxの所に来るか。奥行きと高さだけで決まる */
  y=(p,d)=>{const q=p.clone().sub(L),f=q.x*Math.sin(VIEW)+q.z*Math.cos(VIEW),up=q.y*c-f*s,z=d-(f*c+q.y*s);return-up/z/tan*H/2};
  /* ボスと、その横に立つ自分のキャラの、高いほうに合わせる */
  const mine=standAt(PADS.length-1).add(V3(0,(me?.h||1.8)*.52,0)),up=d=>Math.min(y(top,d),y(mine,d)),top=padAt(PADS.length-1).add(V3(0,(b.userData.top||1.8)*b.scale.x*1.04+.02,0)),low=padAt(0).add(V3(Math.sin(VIEW)*.4,-.1,Math.cos(VIEW)*.4));let d=3.5/(2*tan*W/H);for(let i=0;i<80&&y(low,d)-up(d)>lo-hi;i++)d*=1.02;
  const a=up(d),z=y(low,d);return mapF={d,y:(a+z)/2+H/2-(hi+lo)/2}}
/* 横画面か。WIDE=0 の間は、縦と同じ並べ方のまま */
const WIDE=typeof window!=='undefined'&&window.WIDE_ON?1:0,LS=()=>WIDE&&innerWidth>innerHeight&&innerHeight<=500;
/* 横画面で、キャラや地図を置く広さ: [左の端, 右の端, 上, 下] */
function openArea(){const W=innerWidth,H=fullH(),r=q=>{const e=$(q);return e&&!e.hidden&&e.offsetWidth?e.getBoundingClientRect():null},n=r('nav'),h=$('head').getBoundingClientRect(),R=mode==='map'?r('map'):mode==='home'&&choosing===1?r('hp'):mode==='join'?r('join'):mode==='end'?r('end'):null,f=mode==='fight'?r('fight'):null;const c=mode==='home'&&choosing===1?r('card'):null;if(f)return[0,W,34,f.top];return[c?c.right-24:n?n.right:0,R?R.left:W,h.bottom-(c?40:0),f?f.top:H]}
function frameArena(){if(LS()&&['map','home','fight','end','join','intro'].includes(mode))return frameWide();const W=innerWidth,H=fullH(),top=(mode==='map'?52:mode==='home'&&$('home').className==='one'?46:$('head').offsetHeight)+14,bot=(mode==='home'?H-$('hp').getBoundingClientRect().top:$('foot').offsetHeight)+14,free=Math.max(H*(mode==='home'?.2:.28),H-top-bot);
  const tan=Math.tan(rad(cam.fov/2)),ga=mode==='gacha'||mode==='join',home=!['fight','end','intro'].includes(mode),hh=ga?2.3:foe?Math.max(me.h,foe.h):me?.h||1.8,big=foe?.z===BOSS_SIZE&&!ga;
  if(mode==='map'||mode==='talk'){const el=mode==='map'?.74:.2,mf=mode==='map'?mapFit(W,H,tan,el):null,d=mf?mf.d:9,L=mode==='map'?spot(0,-.05,.1):V3(0,1.6,0),a=VIEW+clamp(spin,-.45,.45);cam.position.set(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el)).multiplyScalar(d).add(L);cam.lookAt(L);cam.setViewOffset(W,H,0,mf?mf.y:0,W,H);return}
  let dist=(1-close*.38)*Math.max((home?hh*1.22+.35:hh*1.05+2.3)/(2*tan*free/H),(home?big?5.1:4.3:big?5.1:4.5)/(2*tan*cam.aspect))/zoom+.8;
  const az=(home?-Math.PI/2+.12+(calm?0:Math.sin(clock*.4)*.12):.62)+spin,el=home?.13:.3-lowV*.2,w=cam2.w,L=new T.Vector3(foe&&close?foe.home.x*close:0,(home?hh*.5:hh*.42)+close*.4,foe?foe.home.z*close:0);
  /* 引いたぶん、技の時は前と同じ近さまで寄る */L.lerp(cam2.p,w*.8);dist*=(1-w*(1-cam2.z*(mode==='fight'?.8:1)))*(1-kickA);if(shakeA>.002){L.x+=rnd(shakeA);L.y+=rnd(shakeA);L.z+=rnd(shakeA)}
  cam.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(L);cam.lookAt(L);if(Math.abs(roll)>.0005)cam.rotateZ(roll);
  cam.setViewOffset(W,H,0,(bot-top)/2,W,H)}
/* 横画面のカメラ。空いている四角のまん中に、ちょうど入る大きさで写す */
function frameWide(){const W=innerWidth,H=fullH(),[x0,x1,y0,y1]=openArea(),w=x1-x0-16,h=y1-y0-10,tan=Math.tan(rad(cam.fov/2)),ox=W/2-(x0+x1)/2,oy=H/2-(y0+y1)/2;
  if(mode==='map'){const el=.74,L=spot(0,-.05,.1),a=VIEW+clamp(spin,-.45,.45),d=Math.max(5.1*H/(2*tan*h),4*H/(2*tan*w)),y=spot(0,.3,.1);cam.position.set(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el)).multiplyScalar(d).add(L);cam.lookAt(y);cam.setViewOffset(W,H,ox,oy,W,H);return}
  const home=mode==='home'||mode==='join',hh=foe?Math.max(me.h,foe.h):mode==='join'?2.3:me?.h||1.8,big=foe?.z===BOSS_SIZE,vh=home?hh*1.22+.2:hh*1.05+.7,vw=home?hh*1.3:big?5.4:4.8;
  let dist=(1-close*.38)*Math.max(vh*H/(2*tan*h),vw*H/(2*tan*w))/zoom+(home?0:.2);const az=(home?-Math.PI/2+.12+(calm?0:Math.sin(clock*.4)*.12):.62)+spin,el=home?.13:.26-lowV*.2,k=cam2.w,L=new T.Vector3(foe&&close?foe.home.x*close:0,hh*.5+close*.3,foe?foe.home.z*close:0);
  L.lerp(cam2.p,k*.8);dist*=(1-k*(1-cam2.z*(mode==='fight'?.8:1)))*(1-kickA);if(shakeA>.002){L.x+=rnd(shakeA);L.y+=rnd(shakeA);L.z+=rnd(shakeA)}cam.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(L);cam.lookAt(L);if(Math.abs(roll)>.0005)cam.rotateZ(roll);cam.setViewOffset(W,H,ox,oy,W,H)}
/* 画面の高さから、上の時計と下の線の場所を引いたもの(--vh)。箱の高さはこれで決める。余白12ずつは箱の計算に入っている */
function realH(){const u=$('ui'),E=document.documentElement;window.viewH=u.clientHeight;E.style.setProperty('--uh',u.clientHeight+'px');E.classList.toggle('ls',!!LS());
  /* 下に、ページから描けない帯が残っている時(ホーム画面のアプリ)は、その帯がホームバーをよけるので、ナビを端まで下げる */
  E.classList.toggle('strip',E.classList.contains('app')&&innerHeight>innerWidth&&Math.max(screen.height,screen.width)-u.clientHeight>=34);const c=getComputedStyle(u);document.documentElement.style.setProperty('--vh',Math.round(u.clientHeight-Math.max(0,parseFloat(c.paddingTop)-12)-Math.max(0,parseFloat(c.paddingBottom)-12))+'px');mapF=null}
new ResizeObserver(realH).observe($('ui'));new ResizeObserver(()=>mapF=null).observe($('map'));realH();
function size(){mapF=null;realH();R.setSize(innerWidth,fullH(),false);cam.aspect=innerWidth/fullH();cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
let last=0,clock=0,ratio=MAXR;
const setRatio=r=>{ratio=r;R.setPixelRatio(r);size()};
/* ---------- なめらかに動かす ----------
   一度作ったシェーダー(光の計算の部品)を捨てずに取っておき、技を出すたびに作り直さないようにする。
   はじめの画面の間に、よく使うものを先に作っておく */
function keepShaders(){for(const p of R.info.programs)if(!p.kept){p.kept=1;p.usedTimes++}}
function warmUp(){const g=new T.Group(),q=new T.PlaneGeometry(1,1),tx=circleTex,B=o=>new T.MeshBasicMaterial({transparent:true,depthWrite:false,...o});
  const cr=new T.BufferGeometry();for(const[n,s]of[['position',3],['normal',3],['color',3],['fx',2]])cr.setAttribute(n,new T.Float32BufferAttribute(new Float32Array(3*s),s));
  for(const m of[glowMat('#fff','#fff'),glowMat('#fff','#fff',{fade:1}),B({alphaMap:tx}),B({map:gearlessTex()}),B({map:gearlessTex(),side:T.DoubleSide}),B({blending:T.AdditiveBlending}),B({}),new T.SpriteMaterial({map:gearlessTex(),transparent:true}),waveMat('#fff'),cutMat('#fff')])g.add(new T.Mesh(q,m));
  for(const m of[makeSkin(),rimOf({value:new T.Vector4()}),skinFace(B({map:gearlessTex(),polygonOffset:true}),{value:new T.Vector4()}),auraMat(1,.05),landSkin,landLine]){const o=new T.Mesh(cr,m);o.castShadow=o.receiveShadow=true;g.add(o)}
  scene.add(g);try{R.compile(scene,cam)}catch{}keepShaders();scene.remove(g)}
const gearlessTex=()=>{const t=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t};
/* 絵の細かさ。ふだんは最高、動きの多い場面は2.5倍まで。コマ落ちが続くスマホでは、もう少し下げる。
   省エネモードでは、もともと1秒30コマに制限されるので、その時間は「重い」に数えない */
let capR=MAXR,base=99,late=0,seen=0,times=[],trial=0;
const calmScene=()=>mode==='home';
function wantRatio(){const r=Math.min(capR,calmScene()?MAXR:2.5);if(r!==ratio)setRatio(r)}
function ease(ms){if(ms>400||ms<=0)return;times.push(ms);if(times.length<60)return;const l=[...times].sort((a,b)=>a-b),mid=l[30],bad=l.filter(v=>v>mid*1.6).length;times=[];base=Math.min(base,mid);
  /* いつも遅い: 細かさを下げてみて、速くならなければ元にもどす(制限が理由のとき) */
  if(trial){if(mid>trial.mid*.86&&bad>=trial.bad*.7){capR=trial.cap;trial.off=1}const o=trial.off;trial=0;if(o){late=-99;return}}
  const slow=mid>base*1.35||mid>26&&late>-50||bad>10;if(slow&&capR>1.75&&++late>0){trial={mid,bad,cap:capR};capR=Math.max(1.75,Math.min(capR,2.5)-.5);late=0}}
/* ---------- 体の動き ----------
   体はばねでつながっているように動く。走れば前にかがみ、止まれば行きすぎてからもどり、着地すればしずむ。
   技の側からは nudge(だれ, {前かがみ,ひねり,のびちぢみ}, 時間) で、ためや打ち出しの姿勢を足す */
const nudge=(a,l=0,t=0,s=0,ms=200)=>{if(!calm)(a.nd??=[]).push({l,t,s,e:clock+ms/1000,b:clock})};
function posture(a,dt){const p=a.body.userData.pose;if(!p||dt<=0)return;const s=a.ps??={l:0,t:0,s:0,vl:0,vt:0,vs:0,x:null,y:0},r=a.root.position,b=a.body.position,yaw=a.root.rotation.y+a.body.rotation.y,X=r.x+b.x,Y=r.y+b.y,Z=r.z+b.z;
  let vf=0,vs=0,vy=0;if(s.x!==null){const dx=(X-s.x)/dt,dz=(Z-s.z)/dt;vf=clamp(dx*Math.sin(yaw)+dz*Math.cos(yaw),-9,9);vs=clamp(dx*Math.cos(yaw)-dz*Math.sin(yaw),-9,9);vy=clamp((Y-s.y)/dt,-7,7)}s.x=X;s.y=Y;s.z=Z;
  /* 待っている時: 重心をゆっくり移し、ときどき周りを見る。弱っている時は、うつむいて肩で息をする */
  const q=a===me?P:a===foe?F:null,tired=q&&mode==='fight'&&q.hp<q.max*.3?1:0,T0=clock+a.t*3,look=Math.sin(T0*.37)*Math.sin(T0*.83);
  let l=Math.sin(T0*1.3)*.022+tired*(.17+Math.sin(T0*3.6)*.045),t=Math.sign(look)*Math.max(0,Math.abs(look)-.3)*.42*(1-tired*.7)+Math.sin(T0*.9)*.03,z=tired*-.03;
  l+=clamp(vf*.075,-.5,.5);t+=clamp(vs*.05,-.4,.4);z+=clamp(Math.abs(vy)*.035,0,.2);
  if(a.nd){a.nd=a.nd.filter(n=>n.e>clock);for(const n of a.nd){const k=Math.min(1,(clock-n.b)*12);l+=n.l*k;t+=n.t*k;z+=n.s*k}}
  if(a.down)l=t=z=0;
  for(const[k,v,g]of[['l','vl',l],['t','vt',t],['s','vs',z]]){let h=dt;while(h>0){const d=Math.min(h,.016);h-=d;s[v]+=((g-s[k])*190-s[v]*15)*d;s[k]+=s[v]*d}}
  p.set(clamp(s.l,-.7,.7),clamp(s.t,-.7,.7),clamp(s.s,-.32,.32),a.t)}
/* 対戦のはじまり: 外からとびこんで、着地する */
function jumpIn(l){if(calm)return;l.forEach((a,i)=>{const h=a.home,o=h.clone().multiplyScalar(2.3);a.root.position.copy(o);a.root.visible=true;tween(150*i+430,k=>{const q=clamp((k*(150*i+430)-150*i)/430);a.root.position.lerpVectors(o,h,q);a.root.position.y=Math.sin(q*Math.PI)*.75}).then(()=>{if(a.root.parent!==arena)return;a.root.position.copy(h);nudge(a,.12,0,-.24,110);puff({at:foot(a),n:9,r:.25,tile:'smoke',col:['#fffdf4','#e8ddc4'],v:1.9,dir:[0,.3,0],size:[.25,.7],life:.5,a:.7});shake(.03);se('step');if(a.body.userData.haki)hakiBurst(foot(a),a.body.userData.haki)})})}
/* 登場の前: まぶしい光を背に、黒い影だけが見える。カメラがゆっくり寄る */
async function shadowIn(b,th){if(calm||!b.userData.pose)return;const f=b.userData.flash;dim(1,th.lite);b.visible=true;f.value=-1;se('hush');aim(V3(0,1.05,0),.68);const face=b.children.filter(o=>o.material?.map&&o.visible);face.forEach(o=>o.visible=false);lit(V3(0,1.2,0),th.lite,4);await tween(680,k=>{f.value=-1;b.position.y=.12*(1-k);b.rotation.y=-Math.PI/2+.75-k*.4;if(Math.random()<.4)puff({at:V3(rnd(1.1),.1,rnd(1.1)),n:1,tile:'spark',col:['#ffffff'],v:1.8,dir:[0,1,0],spread:.1,size:[.22,0],life:.6})});face.forEach(o=>o.visible=true);f.value=1;kickA=-.16}
/* 着地: しずんで、足もとにほこり */
function landed(b){if(!b.userData.pose)return;nudge(b.userData.act??={root:guest,body:b,t:1},.1,0,-.26,120);puff({at:V3(0,.05,0),n:12,r:.35,tile:'smoke',col:['#fffdf4','#e8ddf4'],v:2.2,dir:[0,.25,0],size:[.3,.9],life:.6,a:.6});shake(.05);se('step')}
/* 動けない間: 体に電気が走って、小さくふるえる。水と氷の技で止まった時は、青白い電気に雪がまじる */
const zapCol=q=>q.stunBy==='water'?['#ffffff','#b8f2ff','#4aa8ff']:['#ffffff','#fff3a0','#ffd02e'];
function runZap(dt){for(const[q,a]of[[P,me],[F,foe]]){if(!a||!q)continue;const on=q.stun&&!q.late&&q.hp>0&&mode==='fight'&&a.root.visible;if(!on){if(a.zapOn){a.zapOn=0;a.body.position.x=0}continue}a.zapOn=1;
  if(!calm)a.body.position.x=Math.sin(clock*71)*.018*(Math.sin(clock*5)>-.2?1:.2);a.zap=(a.zap||0)-dt;if(a.zap>0)continue;a.zap=calm?.7:.13+Math.random()*.12;
  puff({at:mid(a),n:3,r:a.h*.4,tile:'bolt',col:zapCol(q),v:.5,size:[.74,.34],life:.24,add:.45});puff({at:mid(a),n:2,r:a.h*.42,tile:q.stunBy==='water'?'snow':'spark',col:zapCol(q),v:1.4,size:[.2,.02],life:.4,add:.5})}}
/* 止まった瞬間と、動けなかった番に、電気が一気に走る */
function zapHit(a,q){se('plain');const M=mid(a);puff({at:M,n:9,r:a.h*.4,tile:'bolt',col:zapCol(q),v:1.6,size:[.7,.25],life:.34,add:.7,vr:3});circle(foot(a),zapCol(q)[2],.95,600);lit(M,zapCol(q)[1],4);if(!calm){shake(.05);nudge(a,-.12,.16,.05,220)}}
/* ---------- さわるとポーズ ----------
   「なかま」の画面で、大きいキャラをさわると動く。さわるたびに、技のかまえ → とびあがり → 見得 の順に変わる */
let tapAt=null;
/* 指をほとんど動かさずにはなした時だけ。キャラの体の近くをさわったかは、画面の上での場所でくらべる */
function tapPose(e){const q=tapAt;tapAt=null;if(swipeTo(q,e))return;if(!q||mode!=='home'||choosing!==2&&hv!=='one'||!me||e.timeStamp-q.t>450||Math.hypot(e.clientX-q.x,e.clientY-q.y)>12)return;
  const at=y=>{const v=arena.localToWorld(me.root.position.clone().add(V3(0,y,0))).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*fullH()]},[x,y0]=at(me.h*1.1),[,y1]=at(0),w=Math.max(60,(y1-y0)*.55);
  if(Math.abs(e.clientX-x)<w&&e.clientY>y0-20&&e.clientY<y1+30)strikePose(me)}
async function strikePose(a){if(a.posing)return;const c=CHARS[S.sel],th={...THEME[c.type],k:c.type},n=a.poseN=(a.poseN??-1)+1,go=()=>me===a&&mode==='home',F0=foot(a),M=mid(a),y0=a.yaw,home0=a.root.position.clone(),bus=c.gx==='bus',smk=c.gx==='smk';
  if(calm){se('ok');puff({at:M,n:8,r:.4,tile:'spark',col:th.col,v:1.5,size:[.3,0],life:.6,add:.5});return}
  /* 前にいる見えない相手。切るあとやつきを、体のすぐ前に出す */
  const f=V3(Math.sin(y0),0,Math.cos(y0)),z=a.root.scale.x,ghostB={h:a.h,home:home0.clone().addScaledVector(f,.75),root:{position:home0.clone().addScaledVector(f,.45)}},A={h:a.h,home:home0,root:a.root},line=th.lite||'#ffffff';
  const hop=(ms,h,turn=0)=>tween(ms,k=>{if(!go())return;a.root.position.y=home0.y+Math.sin(k*Math.PI)*h;a.yaw=y0+turn*(1-(1-k)**2)}),land=(s=1)=>{if(!go())return;a.yaw=y0;a.root.position.copy(home0);nudge(a,.14*s,0,-.24*s,130);puff({at:F0,n:10,r:.35,tile:'smoke',col:['#fffdf4',...th.col],v:2.2,dir:[0,.25,0],size:[.25,.7],life:.5,a:.7});circle(F0,line,1.1,700);shake(.04);se('step')};
  a.posing=1;try{const k=n%3;
    if(k===0){/* かまえて、一気にふりぬく */se('step');nudge(a,.34,-.62,-.12,430);aim(M,.8);puff({at:M,n:12,r:.9,tile:'glow',col:th.col,size:[.24,.02],life:.45,to:M,add:.8});await wait(420);if(!go())return;
      se(c.type);nudge(a,.2,.7,.06,520);if(bus){se('hit');cut(A,ghostB,'#ffffff',.5,{len:1.15});await wait(90);if(!go())return;cut(A,ghostB,c.t||c.r===6?'#ffcf5a':line,-.7,{len:1.25});flashScreen('#ffffff',.16);puff({at:M,n:16,r:.7,tile:'petal',col:['#ffb8d0','#ffffff','#ff8ab0'],v:2.4,size:[.2,.12],life:1.4,g:1,vr:5})}
      else{puff({at:ghostB.root.position.clone().setY(M.y),n:18,r:.15,tile:th.tile||'spark',col:th.col,v:4,dir:[f.x,.15,f.z],spread:.4,size:[.42,.06],life:.6,add:c.type==='leaf'?0:.5,vr:5});circle(F0,line,1.2,700)}shake(.05);await wait(560)}
    else if(k===1){/* とびあがって、1回転して着地 */nudge(a,.16,0,-.28,170);await wait(180);if(!go())return;se(c.type);pillar(F0,line,.6,2.4,560);const p=hop(620,.85/Math.max(.7,z)*z,Math.PI*2);for(let i=0;i<6;i++){puff({at:mid(a),n:4,r:.45,tile:smk?'smoke':th.tile||'spark',col:th.col,v:1.2,size:[.34,.05],life:.55,add:smk?0:.5,vr:4});await wait(95);if(!go())return}await p;land();puff({at:F0,n:18,r:.3,tile:['spark',th.tile||'star'],col:[line,...th.col],v:3.4,dir:[0,.5,0],size:[.34,.05],life:.7,add:.5,g:3});await wait(360)}
    else{/* 力をためて、胸をはる */se('charge');aim(M,.72);nudge(a,.26,0,-.2,520);circle(F0,line,1.3,1300);for(let i=0;i<4;i++){puff({at:M,n:6,r:1.2,tile:'glow',col:th.col,size:[.22,.02],life:.45,to:M,add:.8});await wait(130);if(!go())return}
      nudge(a,-.3,.12,.2,900);se(c.r>=5?'big':'heal');flashScreen(line,.22);pillar(F0,line,.95,3.4,900);puff({at:M,n:24,r:.3,tile:['star','spark'],col:[line,'#ffffff','#ffe27a'],v:4.6,size:[.36,.04],life:.9,drag:1.4,vr:5});shake(.07);a.body.userData.blink?.(false);await wait(900)}
  }finally{a.posing=0;if(me===a){a.yaw=y0;a.root.position.copy(home0);aim()}}}
/* ---------- ボス戦は2体で ----------
   pair=ひかえのキャラの状態 mate=ひかえの体。たおれると自動で、ふだんは「交代」ボタンで入れかわる(1ターン使う) */
let pair=null,mate=null,mateId='';const SWAP={id:'swap',name:'交代',swap:1,cost:0};
/* 2体目: 自分で選んだキャラ。まだなら、1体目のほかで、いちばん育っているキャラ */
const mateOf=()=>{const l=Object.keys(S.chars).filter(k=>k!==S.sel);if(l.includes(S.mate))return S.mate;const v=k=>{const c=S.chars[k];return c.lv*10+CHARS[k].r*6+(c.evo?12:0)+c.n*2};return l.sort((a,b)=>v(b)-v(a))[0]||''};
function mateReady(on){if(mate)arena.remove(mate.root);mate=null;if(!on)return;mate=actor(pair,true);mate.root.visible=false}
async function swapIn(id,ko){const live=()=>id===run,old=me,out=P,z=old.z;$('msg').textContent=ko?`${out.name}は、たおれてしまった！`:`${out.name}、交代！`;
  if(ko){old.body.userData.blink(true);se('lose');await tween(calm?1:420,k=>{old.body.rotation.z=k*k*1.45;old.body.position.y=k*.25});await wait(350)}else{se('step');puff({at:mid(old),n:14,r:.4,tile:'smoke',col:['#fffdf4','#c9d4ff'],v:1.6,size:[.5,.9],life:.5});await tween(calm?1:200,k=>old.root.scale.setScalar(z*(1-k*.9)))}if(!live())return false;
  old.root.visible=false;old.root.scale.setScalar(z);[P,pair]=[pair,P];me=mate;mate=old;acts=[me,foe];me.root.visible=true;se('charge');pillar(foot(me),TYPES[P.type].color,.9,3.2,620);puff({at:mid(me),n:22,r:.4,tile:['star','spark'],col:['#ffffff','#ffe27a',TYPES[P.type].color],v:3.2,size:[.34,.05],life:.7,vr:4,drag:1.5});$('msg').textContent=`たのんだ、${P.name}！`;hud();await tween(calm?1:280,k=>me.root.scale.setScalar(me.z*(.2+.8*k)));me.root.scale.setScalar(me.z);await wait(420);return live()}
const pairBar=()=>pair?`<button id="swap" class="stat ally"${busy||!pair.hp||P.stun?' disabled':''}><img alt="" src="${PICS[pair.look]||PICS[pair.id]}"><span>ひかえ ${pair.name}</span><i class="hp"><i style="width:${pair.hp/pair.max*100}%;--c:${TYPES[pair.type].color}"></i></i><b>${pair.hp?'交代':'休み'}</b></button>`:'';
/* キャラを選ぶマス。レア度(枠の色と文字)、属性、レベル、相手との相性(有利/不利。ふつうは空き)。f=相手 */
const tierC=k=>tierOf(CHARS[k]),fitOf=(k,f)=>match(CHARS[k].type,f.type)>1?'<em>有利</em>':match(f.type,CHARS[k].type)>1?'<em class="ng">不利</em>':'',rTag=k=>`<q class="r${String(tierC(k)).replace('.','')}">${rareName(tierC(k))}</q>`;
const pickCell=(k,f,on,more='',say='')=>`<button data-k="${k}" class="r${String(tierC(k)).replace('.','')}" aria-pressed="${on}" aria-label="${nameOf(k)} ${rareName(tierC(k))} ${TYPES[CHARS[k].type].name} レベル${S.chars[k].lv} ${fitOf(k,f).replace(/<[^>]+>/g,'')}${say}">${rTag(k)}<img alt="" src="${PICS[lookOf(k)]}"><small><i style="--c:${TYPES[CHARS[k].type].color}">${TYPES[CHARS[k].type].name}</i>Lv.${S.chars[k].lv}</small>${fitOf(k,f)||'<em class="no"></em>'}${more}</button>`;
/* ボスに挑む時に、出す2体を決める画面。決めて始めたら true、もどるなら false。手持ちが1体だけなら、そのまま始める */
function pairBox(st){const own=Object.keys(S.chars),need=needX(st);if(own.length<2&&!need)return Promise.resolve(true);if(need&&!own.some(k=>xmPow(S,k)))return needBox();
  const el=$('daily'),f=foeFor(st),two=[S.sel,mateOf()],list=own.sort((a,b)=>S.chars[b].lv-S.chars[a].lv||CHARS[b].r-CHARS[a].r);let at=0;
  const slot=i=>{const k=two[i];return`<button class="pslot" data-s="${i}" aria-pressed="${i===at}"><img alt="" src="${PICS[lookOf(k)]}"><span><small>${i?'2体目・交代で出る':'1体目・先に出る'}</small><b>${nameOf(k)}</b><i>${rTag(k)}${tag(CHARS[k].type)} Lv.${S.chars[k].lv}</i></span>${fitOf(k,f)}</button>`};
  if(need&&!two.some(k=>xmPow(S,k))){const k=list.find(k=>xmPow(S,k));if(k)two[1]===undefined||!two[1]?two[0]=k:two[1]=k}
  const star=k=>need&&xmPow(S,k)?`<s title="聖夜の力">★</s>`:'';
  return new Promise(done=>{const shut=ok=>{el.hidden=true;el.innerHTML='';done(ok)};let top=0;const lvNow=()=>{const a=S.sel,b=S.mate;S.sel=two[0];if(two[1])S.mate=two[1];const l=foeFor(st).lv;S.sel=a;S.mate=b;return l};
    const draw=()=>{el.setAttribute('aria-label','ボスに出す2体を選ぶ');el.innerHTML=`<div class="panel grow carry prof pbox${need?' xnd':''}"><h2>出す2体を選ぶ</h2><p class="pfoe one"><img alt="" src="${PICS[f.look]||PICS[f.id]}"><span><small>相手</small><b>${f.name}</b>${tag(f.type)} Lv.${need?lvNow():f.lv}</span></p>${need?`<p class="pneed">どちらか1体に、聖夜の力（★）がいります。</p>`:''}<div class="pslots">${slot(0)}${two[1]?slot(1):''}</div><p class="phint">${at?'2体目':'1体目'}を選んでください</p><div class="icg mtg pkg">${list.map(k=>{const n=two.indexOf(k);return pickCell(k,f,n>=0,star(k)+(n<0?'':`<u>${n+1}</u>`),n<0?'':` ${n+1}体目`)}).join('')}</div><div class="prow"><button id="pback">もどる</button><button class="main" id="pstart"${need&&!two.some(k=>k&&xmPow(S,k))?' disabled':''}>${two[1]?'この2体で挑む':'挑む'}</button></div></div>`;el.hidden=false;
      const g=el.querySelector('.icg');g.scrollTop=top;g.onscroll=()=>top=g.scrollTop;
      el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{se('tap');at=+b.dataset.s;draw();el.querySelector(`[data-s="${at}"]`).focus({preventScroll:true})});
      el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,o=two.indexOf(k);se('ok');if(o===1-at)two[o]=two[at];two[at]=k;draw();el.querySelector(`[data-k="${k}"]`).focus({preventScroll:true})});
      $('pback').onclick=()=>{se('back');shut(false)};$('pstart').onclick=()=>{se('ok');S.sel=two[0];if(two[1])S.mate=two[1];save();shut(true)}};draw()})}
/* 戦いの画面の、体力とエネルギーの札。自分は青(左)、相手は赤(右)。同じ札を使い回して、減り方をなめらかに見せる */
const hudCards=[];
const HUD_TAG=i=>vs?['1人目','2人目'][i]:i?(F.who?'相手':F.boss?'ボス':'敵'):'自分';
/* 顔を大きく切り取る(名前の横のアイコンより寄る) */
const hudFace=k=>{const n=PICS[k]?k:k.replace('+',''),[x,y,g]=FACE[k]||FACE[n]||[50,42,20],z=clamp(46/g,1.3,3.6);return`<span class="av"><img alt="" src="${PICS[n]||''}" style="width:${z*100}%;left:${clamp(50-x*z,100-100*z,0)}%;top:${clamp(52-y*z,100-100*z,0)}%"></span>`};
function hudCard(q,i){
  const key=[run,i,q.id,q.look,q.name,q.boss?1:0,vs?1:0,q.who?q.who.n:''].join('|');let c=hudCards[i];
  if(!c||c.key!==key){const d=document.createElement('div');d.className='stat hc '+(i?'foe':'own');
    d.innerHTML=`<div class="hf">${hudFace(q.look||q.id)}<em></em></div><div class="hn"><u></u><span></span></div><div class="hv"><b></b><small></small></div><div class="hp"><i class="lag"></i><i class="now"></i></div><div class="pips"><span class="pl">エネルギー</span>${'<i></i>'.repeat(MAX_EN)}<span class="st"></span></div>`;
    d.querySelector('.hn u').textContent=HUD_TAG(i);d.querySelector('.hn span').textContent=vs&&q.short||q.name;if([...d.querySelector('.hn span').textContent].length>(vs?3:innerWidth<361?3:5))d.querySelector('.hn').classList.add('lng');
    const em=d.querySelector('.hf em');em.textContent=TYPES[q.type].name;em.style.setProperty('--c',TYPES[q.type].color);
    if(q.who){const w=document.createElement('div');w.className='who';w.innerHTML=avatar(q.who.i)+'<span></span>';w.lastChild.textContent=q.who.n;d.prepend(w);d.classList.add('hw')}
    c=hudCards[i]={key,d,en:q.en}}
  const d=c.d,$1=s=>d.querySelector(s),r=q.hp/q.max;
  $1('.hv b').textContent=q.hp;$1('.hv small').textContent='/'+q.max;d.querySelectorAll('.hp i').forEach(e=>e.style.width=r*100+'%');
  d.classList.toggle('low',r<=.25&&q.hp>0);
  const p=$1('.pips');p.classList.toggle('max',q.en>=MAX_EN);p.setAttribute('aria-label',`エネルギー ${q.en}/${MAX_EN}`);p.querySelectorAll('i').forEach((e,n)=>{const on=n<q.en;e.className=on?'on':'';if(on&&n>=c.en&&!calm)e.animate([{transform:'scale(.2)',filter:'brightness(3)'},{transform:'scale(1.45)',filter:'brightness(2)',offset:.55},{transform:'scale(1)',filter:'none'}],{duration:420,delay:(n-c.en)*90,fill:'backwards'})});c.en=q.en;
  $1('.st').innerHTML=(goesFirst(P,F)===!i?'<s class="fst">先</s>':'')+[q.angry&&'怒り',q.burn&&'やけど',q.stun&&'休み',q.evade&&'かわす',q.seal&&'大技×',q.wound&&'回復×',q.upT&&'攻撃↑',q.dfT&&'守り↑'].filter(Boolean).map(t=>`<s>${t}</s>`).join('');
  return d}
/* タイトルの間は、うしろの3Dは見えないので、はじめの40回だけ描いて(準備のため)、あとは休む */
let tiN=0;const rest3D=()=>irisStop||mode==='title'&&++tiN>40;
function tick(now){if(rest3D()){last=now;requestAnimationFrame(tick);return}ease(now-last);wantRatio();let dt=clamp((now-last)/1000,0,.05);last=now;clock+=dt;beat.value=clock;runLight(dt);const real=dt;runInk(real);if(slowT>0){slowT-=dt;dt*=.06}
  for(const j of[...jobs]){j.t+=dt*1000;const k=Math.min(1,j.t/j.ms);j.f(k);if(k>=1){jobs.delete(j);j.r()}}
  runZap(dt);runBits(dt);runLand(dt);runAltar(dt);if(guest.children[0])guest.children[0].position.y=Math.abs(Math.sin(clock*2.2))*.06;
  frameArena();
  cam.updateMatrixWorld();if(mode==='map'){placeNodes();const b=mapG.userData.boss;if(b&&!calm)b.scale.y=b.scale.x*(1+Math.sin(clock*2.2)*.035)}
  for(const a of acts)if(a.root.visible){runAura(a.root,a.body.userData.aura,a.root.scale.x);runHaki(a.root,a.body.userData.haki,a.root.scale.x,dt)}
  if(!calm)for(const o of guest.children)if(o.userData.pose){posture(o.userData.act??={root:guest,body:o,t:1},dt);runRig(o.userData.act,dt)}
  if(mode==='join')for(const o of guest.children)if(o.visible)runAura(guest,o.userData.aura);for(const o of guest.children)if(o.visible)runHaki(guest,o.userData.haki,1,dt);
  for(const a of acts){if(!calm){posture(a,dt);runRig(a,dt)}if(!a.down&&!calm){a.body.position.y=Math.max(0,Math.sin(clock*2.6+a.t*2))**2*.035;a.wink-=real;if(a.wink<0){a.body.userData.blink(a.wink>-.13);if(a.wink<-.13)a.wink=1.5+Math.random()*3.5}}
    if(!calm)for(const o of a.root.children)if(o.userData.float)o.position.y=o.userData.float+Math.sin(clock*1.9+a.t)*.07;
    a.flash.value*=Math.exp(-real*11);
    a.root.rotation.y=a.yaw+(foe&&mode==='home'?a===me?.8:-.8:0)}
  R.render(scene,cam);keepShaders();requestAnimationFrame(tick)}
/* 指でドラッグ=回す、2本指=大きさ */
const pts=new Map();let gap=0;
$('cv').addEventListener('pointerdown',e=>{pts.set(e.pointerId,e);gap=0;tapAt=pts.size===1?{x:e.clientX,y:e.clientY,t:e.timeStamp}:null;$('cv').setPointerCapture(e.pointerId)});
$('cv').addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;pts.set(e.pointerId,e);
  if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(gap)zoom=Math.min(1.8,Math.max(.55,zoom*d/gap));gap=d}
  else{const k=(e.clientX-o.clientX)*.008;spin-=k}});
for(const x of['pointerup','pointercancel'])$('cv').addEventListener(x,e=>{pts.delete(e.pointerId);gap=0;if(x==='pointerup')tapPose(e)});
$('cv').addEventListener('wheel',e=>{zoom=Math.min(1.8,Math.max(.55,zoom*(1-e.deltaY*.001)))},{passive:true});

/* ---------- 画面の切りかえ ---------- */
const SCREENS=['friend','map','home','gacha','grow','join','fight','end','intro','talk'];
function show(m){mode=m;for(const i of SCREENS)$(i).hidden=i!==m;$('ui').classList.toggle('one',m==='home'&&$('home').className==='one');const battle=m==='fight'||m==='end',menu=['map','home','grow','gacha','friend'].includes(m);$('title').hidden=m!=='title';$('tcarry').hidden=m!=='title'||!!LAST;$('top').hidden=$('tools').hidden=!battle;$('hbar').hidden=!menu;if(menu){meMark();newsMark();giftMark();dayMark();$('hbar').className=m;$('wname').disabled=m!=='map'}$('nav').hidden=!menu;$('nodes').hidden=m!=='map';$('wprev').hidden=$('wnext').hidden=m!=='map';if(m!=='map')$('evb').hidden=$('rkb').hidden=true;if(menu){$('coins').textContent=S.coins;if(m!=='map')$('wname').textContent=m==='home'?'なかま':m==='grow'?'育成':'ガシャ';drawNav()}if(!battle&&m!=='intro')mood()}
/* 下のメニュー */
/* 絵は金の細い線だけ。冒険=羅針盤 なかま=紋章のたて 育成=上向きの矢印 ガシャ=台座のオーブ 友達=交わる剣 */
const NAV=[['map','冒険','<circle cx="16" cy="16" r="12.5"/><circle cx="16" cy="16" r="9.6" opacity=".45"/><path d="M16 1.5v3M16 27.500v3M1.500 16h3M27.500 16h3"/><path class="f" d="M16 6.500l2.700 6.800 6.800 2.700-6.800 2.700L16 25.500l-2.700-6.800L6.500 16l6.800-2.700z"/>'],['home','なかま','<path d="M16 2.500c3.600 2.400 7.200 3.400 11.500 3.500 .6 11-2.600 18.600-11.500 23.500C7.100 24.600 3.900 17 4.500 6 8.800 5.900 12.400 4.900 16 2.500z"/><path class="f" d="M16 8.500l2 4.700 5 .5-3.800 3.300 1.200 5L16 19.300 11.600 22l1.200-5L9 13.700l5-.5z"/>'],['grow','育成','<path class="f" d="M16 2.500 26 13h-5.500v7h-9v-7H6z"/><path d="M7 25.500 16 21.500l9 4M7 30l9-4 9 4"/>'],['gacha','ガシャ','<circle cx="16" cy="12.500" r="9.500"/><path d="M10.500 11a6 6 0 0 1 4.500-4.300" opacity=".7"/><path class="f" d="M16 7.800l1.300 3.400 3.400 1.300-3.400 1.300L16 17.200l-1.300-3.400-3.400-1.300 3.400-1.300z"/><path d="M8.500 19.500 6.500 25h19l-2-5.500M4.500 29h23M8.500 25v4M23.500 25v4"/>'],['duo','友達','<path class="f" d="M4 3.500l4.500 1L22 18.500 19.500 21 5.500 7.500z"/><path class="f" d="M28 3.500l-4.500 1L10 18.500l2.500 2.500L26.500 7.500z"/><path d="M17 23.500l7.500-7.500M22.300 21.300 27 26M7.500 16l7.500 7.500M9.700 21.300 5 26"/><circle cx="28" cy="27" r="1.800"/><circle cx="4" cy="27" r="1.800"/>']];
function drawNav(){const on=mode==='friend'||mode==='home'&&choosing===2?'duo':mode;$('nav').replaceChildren(...NAV.map(([k,t,p])=>{const b=document.createElement('button');b.id='nav-'+k;b.innerHTML=`<svg viewBox="0 0 32 32" fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${p}</svg>${t}${k==='gacha'&&freeLeft()?'<em>無料</em>':k==='home'&&Object.keys(S.chars).some(canEvo)?'<em>進化</em>':''}`;if(k===on)b.setAttribute('aria-current','page');b.addEventListener('click',()=>{se('tap');GO[k]()});return b}))}
const GO={map:()=>adventure(),home:()=>team(),grow:()=>openGrow('char'),gacha:()=>openGacha(),duo:()=>friendHub()};
/* ボスのときは空に黒いモヤをかける。怒ると赤くなる */
let moodT=0;const moodC=new T.Color();function mood(k){moodT=k?k==='angry'?.62:.5:0;if(k)moodC.set(k==='angry'?'#8c1518':'#33204f')}
const GEAR=`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="${Array.from({length:32},(_,i)=>{const r=(i+1)%4<2?9.6:13.2,a=(i-.5)*Math.PI/16;return(i?'L':'M')+(16+Math.cos(a)*r).toFixed(1)+' '+(16+Math.sin(a)*r).toFixed(1)}).join('')}Z"/><circle cx="16" cy="16" r="4.2"/></svg>`;
/* 対戦をやめたらどうなるか */
const quitWhy=()=>bout?.type==='score'?`残りの対戦は0点になります。${bout.pal.mine==null?`いまの合計${bout.sum}点が、このスコア勝負の記録になります。`:'記録は、最初の点数のままです。'}`:bout?'ボスは倒せず、ごほうびももらえません。':vs?'この対戦は、勝ち負けなしで終わります。':'この対戦のごほうびと経験値はもらえません。ステージは、はじめからやり直しになります。';
const askQuit=on=>{$('omain').hidden=on;$('oask').hidden=!on;if(on){$('owhy').textContent=quitWhy();/* 続けて押したときに、うっかり出ないようにする */$('oquit').disabled=true;setTimeout(()=>$('oquit').disabled=false,700)}};
$('ogive').addEventListener('click',()=>{se('tap');askQuit(true)});$('ogo').addEventListener('click',()=>{se('ok');$('opt').close()});
$('oquit').addEventListener('click',()=>{$('opt').close();if(mode!=='fight')return;se('back');if(bout?.type==='score'&&bout.pal.mine==null){bout.pal.mine=bout.sum;save()}leave()});
for(const i of['gear','gear2']){$(i).innerHTML=GEAR;;$(i).addEventListener('click',()=>{se('tap');sws();askQuit(false);$('ogive').hidden=mode!=='fight';$('ocarry').hidden=mode==='fight';$('oclose').hidden=mode!=='fight';$('oclose').textContent=mode==='fight'?'バトルにもどる':'とじる';$('opt').showModal()})}
const sws=()=>{$('sw-bgm').setAttribute('aria-checked',bgmOn);$('sw-se').setAttribute('aria-checked',seOn)};for(const k of['bgm','se'])$('sw-'+k).addEventListener('click',()=>{setSound(k,k==='se'?!seOn:!bgmOn);sws();se('ok')});$('oclose').addEventListener('click',()=>{se('back');$('opt').close()});$('opt').addEventListener('click',e=>{if(e.target===$('opt'))$('opt').close()});
/* ---------- 育てたデータ（このスマホのブラウザに保存） ---------- */
let S=newSave(),choosing=1,first=null;
/* 保存できたら true。LAST=この画面が最後に見た保存データ。ほかの画面(別のタブなど)で書きかえられていたら sync() で読み直す */
let LAST=null;const save=()=>{const t=JSON.stringify(S),ok=store.set('tenohira3',t);if(ok)LAST=t;return ok};
function sync(){const t=store.get('tenohira3');if(!t||t===LAST||document.hidden)return;try{const o=JSON.parse(t);if(!o?.chars||!o.moves)return;LAST=t;S=tidy(o,1);$('coins').textContent=S.coins;if(['map','home','grow','gacha','friend'].includes(mode)&&$('deal').hidden&&$('scenebtn').hidden&&$('daily').hidden){document.querySelectorAll('dialog[open]').forEach(d=>d.close());team()}}catch{}}
addEventListener('storage',e=>{if(e.key==='tenohira3')sync()});for(const e of['focus','pageshow'])addEventListener(e,sync);document.addEventListener('visibilitychange',sync);document.addEventListener('pointerdown',sync,true);
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),stars=r=>r===6?'幻':'★'.repeat(r);
const tag=t=>`<span class="tag" style="--c:${TYPES[t].color}">${TYPES[t].name}</span>`;
const say=m=>[m.pow?`威力${Math.round(m.pow)}${m.hits?`×${m.hits}`:''}`:'',m.cost?`エネルギー${m.cost}`:'',m.note].filter(Boolean).join('、');
/* 対戦のボタンに出す短い説明 */
const brief=m=>[m.pow&&`威力${Math.round(m.pow)}${m.hits?`×${m.hits}`:''}`,m.guard&&'ダメージ減',m.counter&&'はね返す',m.heal&&`体力+${Math.round(m.heal*100)}%`,m.up&&`攻撃${m.up}倍`,m.df&&`守り${m.df}倍`,m.pierce&&'守りをつらぬく',m.burn&&'やけど',m.halt&&'必ず止める',m.evade&&'次をかわす',m.seal&&'大技を封じる',m.wound&&'回復させない',m.wipe&&'強化を消す',m.stun&&'相手が休むかも',m.drain&&'体力をすう',m.steal&&'エネルギーをうばう',m.low&&'ピンチで強い',m.miss&&'外れるかも'].filter(Boolean).slice(0,2).join(' ')+`<br>${m.cost?`エネルギー -${m.cost}`:`エネルギー +${m.gain||0}`}`;
const mine=(id,duel,st)=>{const c=S.chars[id];return newSide(id,duel?{moves:c.set,evo:c.evo,dk:c.dk,look:1,duel:1,au:auraN(c),totsu:totsu(c)}:{...c,au:auraN(c),bag:S.bag,wb:st&&wbAt(S,st),moves:c.set,mlv:S.moves,skl:S.skill,wear:c.gear&&S.gear[c.gear]?{id:c.gear,lv:S.gear[c.gear],gl:S.gl?.[c.gear]}:null})};
/* x=合計 d=そのうち、装備と、ワールドのアイテムや宝物で増えた分。増えた分は緑で「+」、へった分は赤で「-」 */
const bar=(n,v,x,d=0)=>{const w=clamp((v-.75)/.6),t=d?clamp(w*x/(x-d)):w,g=d>0?t*d/x:0,c=d>0?' up':d<0?' dn':'';return`<div><span class="sn${c}">${n}${x===undefined?'':`<b>${x}${d?`<small>${d>0?'+':'-'}${Math.abs(d)}</small>`:''}</b>`}</span><div class="bar"><i style="width:${Math.round((t-g)*100)}%"></i>${g?`<i class="pl" style="width:${Math.max(4,Math.round(g*100))}%"></i>`:''}</div></div>`};
const team=()=>{hv='list';choosing=1;first=null;spin=0;zoom=1;home()},duo=()=>{choosing=2;first=null;spin=0;zoom=1;home()};
/* ---------- なかま（図鑑） ----------
   CHARS に書いた順が図鑑の番号になる。キャラを足すときは、うしろに足す */
const DEX=Object.keys(CHARS),noOf=k=>'No.'+String(DEX.indexOf(k)+1).padStart(2,'0');
let dxType='',dxRare=0;
/* まだ仲間でないキャラに会う方法 */
const meetHow=k=>{const c=CHARS[k],w=PLACES.find(p=>p.W.join===k);return k==='sera'?`${EVENT.name}の追加ステージ「${EVENT.W2.name}」のボスに、2回目から勝つと、${SERA.p*100}%で仲間になります。2回目からの勝ちが${SERA.n}回になると、必ず仲間になります。`:w?.k>=90?`${EVENT.name}イベント（${EVENT.word}）で、ボスに勝つと仲間になります。`:w?`冒険の${w.k>9?`第${2+((w.k-10)/3|0)}章、ワールド${(w.k-10)%3+1}`:`ワールド${w.k+1}`}で、ボスに勝つと仲間になります。`:CHARS[k].gx?`${TITLE(CHARS[k].gx)}で出会えます。`:k==='popo'?'冒険で、さいごのボスに勝つと仲間になります。':`${GNAME[KINDS.find(q=>POOLS[q].some(p=>p.k==='char'&&p.id===k))]}ガシャで仲間になります。`};
function shadow(k){const c=CHARS[k];if(c.r===6)return detail({k:'char',id:k});$('dbody').innerHTML=`<img class="shade" alt="" src="${PICS[k]}"><h2>？？？</h2><p>${noOf(k)} <span class="stars">${stars(c.r)}</span></p><p>${meetHow(k)}</p>`;$('det').showModal();$('det').scrollTop=0}
function filters(el,redraw){const chip=(v,t,on,c)=>`<button data-v="${v}" aria-pressed="${on}" ${c?`style="--c:${c}"`:''}>${t}</button>`,rs=[...new Set(DEX.map(k=>CHARS[k].r))].sort((a,b)=>b-a);
  el.innerHTML=`<div>${chip('','全部',!dxType)}${Object.keys(TYPES).map(k=>chip(k,TYPES[k].name,dxType===k,TYPES[k].color)).join('')}<button class="rr" aria-pressed="${!!dxRare}" aria-label="レア度でしぼる">${dxRare?dxRare===6?'幻':'★'+dxRare:'レア度'}</button></div>`;
  /* レア度は、押すたびに 幻→★5→★4→★3→全部 とかわる */
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{se('tap');if(b.className==='rr')dxRare=[...rs,0][(dxRare?rs.indexOf(dxRare):-1)+1];else dxType=b.dataset.v;redraw()})}
/* 「なかま」は2つの画面: list=一覧(さがす、しぼりこむ) one=キャラの画面(nakama.js)。友達との対戦で選ぶ時(two)は、上に3D、下に一覧の前からの形 */
let hv='list',listY=0,dxFav=false,dxWord='',dxSort=0;
/* 1つの札。two=友達との対戦で選ぶ時 */
function pickCard(k,two,on,tap){const q=CHARS[k],o=S.chars[k],l=document.createElement(o?'label':'button');l.className=`pick lc r${q.r}${o?q.t?' kw':'':' no'}`;
  if(!o){l.innerHTML=`<img class="shade" alt="" src="${PICS[k]}"><b>？？？</b><small>${noOf(k)}</small>`;l.setAttribute('aria-label',`${noOf(k)} まだ仲間になっていません`);l.onclick=()=>{se('tap');shadow(k)};return l}
  l.innerHTML=`<input type="radio" name="who" value="${k}"><img alt="" src="${PICS[lookOf(k)]}" style="${auraCss(auraN(o))}"><i class="ty" style="--c:${TYPES[q.type].color}">${TYPES[q.type].name}</i>${rTag(k)}${(canEvo(k)||canAlt(k))&&!two?'<i class="ev">進化</i>':evOnly(q)?'<i class="lim">限定</i>':''}${o.fv&&!two?`<i class="fv" aria-label="お気に入り">${STAR}</i>`:''}<b>${nameOf(k)}</b><small>レベル${o.lv|0}</small>${totsu(o)?pips(totsu(o)):''}`;
  const i=l.querySelector('input');i.checked=on;/* もう選んでいるキャラを押した時も開くように、change ではなく click で受ける */i.addEventListener('click',()=>{se('tap');tap(k)});return l}
function home(fromTop){const two=choosing===2;if(!two&&hv==='one')return oneHome();const was=$('home').className,enter=mode!=='home'||fromTop===true;$('home').className=two?'two':'list';show('home');bgm('home');const id=S.sel,box=$('picks'),dex=$('dex'),y=was==='one'?listY:dex.scrollTop;if(two)$('wname').textContent='友達と対戦';
  if(enter)dxType='',dxRare=0,dxFav=false,dxWord=$('dq').value='';
  $('lead').innerHTML=`${first?'2人目':'1人目'}のキャラクターを選んでください`;$('lead').hidden=$('dfil').hidden=!two;$('dtop').hidden=two;
  const see=two?DEX.filter(k=>S.chars[k]&&(!dxType||CHARS[k].type===dxType)&&(!dxRare||CHARS[k].r===dxRare)):seeList();if(two)filters($('dfil'),home);else drawTop(see);
  box.replaceChildren(...see.map(k=>pickCard(k,two,k===id,k=>{if(!two)listY=dex.scrollTop;S.sel=k;save();if(!two)return oneView();home();$('picks').querySelector(':checked')?.focus({preventScroll:true})})));
  if(!see.length)box.innerHTML=`<p class="note">${!two&&dxFav&&!DEX.some(k=>S.chars[k]?.fv)?'お気に入りは、まだいません。キャラの画面で「お気に入り」を押すと、ここに出ます。':'あてはまるキャラクターがいません。'}</p>`;
  if(enter){dex.scrollTop=0;const q=box.querySelector(':checked')?.parentNode;if(q){const a=q.getBoundingClientRect(),b=dex.getBoundingClientRect();if(a.bottom>b.bottom)dex.scrollTop=a.top-b.top-90}}else dex.scrollTop=y;
  $('gocpu').textContent=first?'対戦する':'決定';
  const bag=Object.entries(S.bag).filter(([k,n])=>ITEMS[k]&&n>0&&k!=='lunch').sort(([a],[b])=>(ITEMS[b].gift||0)-(ITEMS[a].gift||0)).map(([k,n])=>[k,ITEMS[k].name+(ITEMS[k].gift?'':`×${n|0}`)]);if(S.kuro)bag.unshift(['kuro',ITEMS.kuro.name]);
  const wi=[['a','第1章'],['b','第2章から'],['x',EVENT.name]].flatMap(([t,n])=>{const q=wbAt(S,wbFront(S,t)),l=WITEM.filter(k=>q[k]).map(k=>[k,`${ITEMS[k].name}×${q[k]}`]);return l.length?[`<div class="bagl"><b>${n}のアイテム <small>今のワールドだけ</small></b><div>${chips(l)}</div></div>`]:[]}).join('');
  $('note').innerHTML=two?'1台のスマホを交代で使います。レベル、アイテム、装備、進化や凸の強さは使いません（見た目は出ます）。幻は、星5と同じくらいの強さになります。':(bag.length?`<div class="bagl"><b>もちもの</b><div>${chips(bag)}</div></div>`:wi?'':'もちもの: まだありません。冒険で集めよう。')+wi;
  if(!two){const ml=T_MAT.filter(k=>matOf(k)).map(k=>[k,`${MATS[k].name}×${matOf(k)}`]);if(ml.length){$('note').innerHTML+=`<div class="bagl"><b>進化の素材</b><div>${chips(ml)}</div></div>`;if(!bag.length&&!wi)$('note').firstChild.remove();bag.push(0)}}
  $('note').classList.toggle('bagn',!two&&!!(bag.length||wi));
  if(two)cast(mine(first||id),mine(id));else{if(!me||enter||was!=='list')solo(id);hideMe()}setField('open');dexSoon()}
/* 形がまだ読めていない時は、台を空にせず、前のキャラを立たせておき、読めたら入れかえる */
function holdStage(id){const old=me;loadModel(lookOf(id)).then(()=>{if(mode==='home'&&choosing!==2&&hv==='one'&&S.sel===id&&me===old)solo(id)})}
/* 見えているカードのキャラを、まん中に近いものから3体ずつ先に読んでおく。通信とメモリのため、先に読むのは24体まで(そのあとは、さわった時に読む) */
let dexT=0,dexN=0,dexBusy=false;
const dexSoon=()=>{clearTimeout(dexT);dexT=setTimeout(dexLoad,180)};
async function dexLoad(){if(dexBusy)return;dexBusy=true;
  const next=()=>{if(mode!=='home'||dexN>=24||document.hidden)return;const b=$('dex').getBoundingClientRect(),m=(b.top+b.bottom)/2,far=r=>Math.abs((r.top+r.bottom)/2-m),
    l=[...$('picks').querySelectorAll('input')].map(i=>[lookOf(i.value),i.parentNode.getBoundingClientRect()]).filter(([k,r])=>r.height&&r.bottom>b.top&&r.top<b.bottom&&!made[k]&&!wait4[k]).sort((a,b)=>far(a[1])-far(b[1]));return l[0]?.[0]},
    line=async()=>{for(let k;k=next();){dexN++;await loadModel(k);await new Promise(r=>setTimeout(r,40))}};
  try{await Promise.all([line(),line(),line()])}finally{dexBusy=false}}
$('dex').addEventListener('scroll',dexSoon,{passive:true});
$('picks').addEventListener('pointerdown',e=>{const i=e.target.closest('.pick')?.querySelector('input');if(i)loadModel(lookOf(i.value))},{passive:true});
/* ---------- なかま: 一覧の上の部分と、キャラの画面 ----------
   一覧のキャラを押すと、キャラの画面(#nk1 と #nkbody)を開く。育てる、技、装備をかえるのは「育成」(grow.js)にまとめる */
const STAR='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.500l-5.900 3.100 1.200-6.500L2.500 9.500l6.600-.9z"/></svg>';
/* 段の名前。1%の「極」は、★5とは別にしぼりこめる */
const tierK=k=>CHARS[k].r===6?6:CHARS[k].t===5.5?5.5:CHARS[k].r,TIERS=[[3,'★3'],[4,'★4'],[5,'★5'],[5.5,'極'],[6,'幻']];
/* さがす時は、ひらがなとカタカナ、大文字と小文字のちがいを気にしない */
const kana=t=>String(t).normalize('NFKC').toLowerCase().replace(/[\s・]/g,'').replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));
const DSORT=[['番号の順',null],['レア度の順',k=>tierK(k)*1e3+(S.chars[k]?.lv||0)],['レベルの順',k=>S.chars[k]?S.chars[k].lv*10+tierK(k):-1]];
/* 今のしぼりこみに合うキャラ。名前でさがす時は、まだ仲間でないキャラを出さない(名前がわかってしまうため) */
function seeList(){const w=kana(dxWord),hit=k=>!w||S.chars[k]&&[nameOf(k),CHARS[k].name].some(n=>kana(n).includes(w)),v=DSORT[dxSort][1],l=DEX.filter(k=>(!dxType||CHARS[k].type===dxType)&&(!dxRare||tierK(k)===dxRare)&&(!dxFav||S.chars[k]?.fv)&&hit(k));return v?l.sort((a,b)=>v(b)-v(a)):l}
/* となりのキャラへ動く時の順。今のしぼりこみに、選んでいるキャラがいない時は全員 */
const mineList=()=>{const l=seeList().filter(k=>S.chars[k]);return l.includes(S.sel)&&l.length>1?l:DEX.filter(k=>S.chars[k])},stepSel=n=>{const l=mineList();if(l.length<2)return false;S.sel=l[(l.indexOf(S.sel)+n+l.length)%l.length];save();return true};
function drawTop(see){const chip=(v,t,on,c)=>`<button data-v="${v}" aria-pressed="${on}" ${c?`style="--c:${c}"`:''}>${t}</button>`;$('dqf').setAttribute('aria-pressed',dxFav);
  $('dchip').innerHTML=`<div>${chip('','全部',!dxType)}${Object.keys(TYPES).map(k=>chip(k,TYPES[k].name,dxType===k,TYPES[k].color)).join('')}</div><div>${chip(0,'全部',!dxRare)}${TIERS.map(([v,t])=>chip(v,t,dxRare===v)).join('')}</div>`;const[a,b]=$('dchip').children;
  a.querySelectorAll('button').forEach(b=>b.onclick=()=>{se('tap');dxType=b.dataset.v;reList()});b.querySelectorAll('button').forEach(b=>b.onclick=()=>{se('tap');dxRare=+b.dataset.v;reList()});
  const all=!dxType&&!dxRare&&!dxFav&&!dxWord,n=l=>l.filter(k=>S.chars[k]).length;$('dnum').textContent=all?`図鑑 ${n(DEX)}/${DEX.length}体`:`${n(see)}体`;$('dsort').innerHTML=`${DSORT[dxSort][0]} <i aria-hidden="true">▾</i>`}
const reList=()=>{home();$('dex').scrollTop=0};
$('dq').addEventListener('input',()=>{dxWord=$('dq').value;reList()});$('dq').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)$('dq').blur()});
$('dqf').addEventListener('click',()=>{se('tap');dxFav=!dxFav;reList()});$('dsort').addEventListener('click',()=>{se('tap');dxSort=(dxSort+1)%DSORT.length;reList()});
/* 一覧と育成では、うしろの3Dのキャラをかくす(上のボタンに重なるため) */
const hideMe=()=>{if(me)me.root.visible=false};

/* ---------- キャラの画面 ---------- */
let oneTab='st';const oneView=()=>{hv='one';choosing=1;first=null;spin=0;zoom=1;home()};
/* 次の進化までを1つのボタンにまとめたもの。「育成」でも使う */
function evoCard(id){const k=canEvo(id)?'evo':nextEvo(id),c=CHARS[id],d=S.chars[id],a=k==='alt',go=canEvo(id)||canAlt(id),pic=k?`<img alt="" class="sh" src="${PICS[a?c.alt.look:id+'+']}">`:`<img alt="" src="${PICS[lookOf(id)]}">`;
  return k?`<button class="nkx evc${go?' go':''}" data-evo>${pic}<span>${go?`${a?c.alt.evo:'進化'}できる！`:a?c.alt.evo:`レベル${c.evo.lv}で進化`}<small>${go?'押すと、くわしく見られます':a?`${ITEMS[c.alt.item].name}がいります`:(m=>`${d.lv<c.evo.lv?`あと${c.evo.lv-d.lv}レベル`:'レベルは届いています'}${d.ef?'':`<br>${MATS[m[0]].name} ${matOf(m[0])}/${m[1]}`}`)(evoNeed(id))}</small></span></button>`:`<div class="nkx">${pic}<span>進化ずみ<small>いちばん強い姿</small></span></div>`}
const evoTap=el=>el.querySelector('[data-evo]')?.addEventListener('click',()=>{se('tap');evoBox(S.sel)});
const gearNow=(id,off)=>{const g=S.chars[id].gear,q=g&&GEARS[g];return`<div class="gnow">${g?`<img alt="" src="${gearPic(g)}"><p><small>いまの装備</small><b>${gearName(g)}</b><small>レベル${glOf(g)}　${gearStat(g,S.gear[g],glOf(g))}</small></p>${off?'<button data-off>はずす</button>':''}`:`<i></i><p><small>いまの装備</small><b>なし</b><small>1体に1個つけられます。</small></p>`}</div>${g&&!off&&q.tr?`<p class="nkt">${gearTr(q)}</p>`:''}`};
function oneHome(same){const enter=mode!=='home'||$('home').className!=='one',id=S.sel,c=CHARS[id],d=S.chars[id];if(enter){spin=0;zoom=1}$('home').className='one';show('home');bgm('home');
  $('nkname').innerHTML=`<b>${nameOf(id)}</b><p>${tag(c.type)}<span class="stars">${stars(c.r)}</span>${tierK(id)===5.5?'<em>極</em>':c.r===6?'<em>幻</em>':''}</p>`;$('nkfav').setAttribute('aria-pressed',!!d.fv);
  $('goaura').hidden=!totsu(d);$('goform').hidden=d.dk==null;$('goevo').hidden=!(canEvo(id)||itemEvo(id));$('goevo').classList.toggle('q',!canEvo(id)&&!canAlt(id));$('goevo').textContent=canEvo(id)?'進化':itemEvo(id)||'';$('nkprev').hidden=$('nknext').hidden=Object.keys(S.chars).length<2;
  for(const b of $('nktab').children)b.setAttribute('aria-selected',b.dataset.t===oneTab);
  $('nkbody').innerHTML=oneTab==='st'?`<p class="cl">${xpBar(d)}${pips(totsu(d))}</p><div class="nst">${statBars(id)}</div><div class="nkxs">${evoCard(id)}<div class="nkx">${artOf('drop')}<span>${GROW.drop.name}<small>${growOf('drop')}個ある</small></span></div></div>`
    :oneTab==='mv'?`<div class="nmv">${d.set.map(m=>{const v=MOVES[m],lv=skill(m);return`<div style="--c:${TYPES[v.type].color}"><i style="background-image:url(${iconOf(m)})"></i><p><b>${v.name}</b><small>${tag(v.type)}${v.pow||v.heal?`レベル${lv>=MAX_SKILL?`${lv} MAX`:lv}`:''}${v.pow?`　威力${Math.round(basePow(m))}${v.hits?`×${v.hits}`:''}`:''}</small></p></div>`}).join('')}</div>`:gearNow(id);
  evoTap($('nkbody'));$('gogrow').textContent={st:'育てる',mv:'技をかえる・育てる',ge:'装備をかえる・育てる'}[oneTab];
  if(same!==1||enter||!me){if(!enter&&!made[lookOf(id)])holdStage(id);else solo(id)}setField('open');nearSoon()}
/* となりのキャラの形を、先に読んでおく */
let nearT=0;const nearSoon=()=>{clearTimeout(nearT);nearT=setTimeout(()=>{if(mode!=='home'||hv!=='one')return;const l=mineList(),i=l.indexOf(S.sel);if(l.length>1)for(const n of[1,l.length-1]){const k=lookOf(l[(i+n)%l.length]);if(!made[k]&&!wait4[k])loadModel(k)}},500)};
const toNear=n=>{if(!stepSel(n))return;se('tap');spin=0;oneHome()};
$('nkback').addEventListener('click',()=>{se('back');hv='list';home();const q=$('picks').querySelector(':checked')?.parentNode,b=$('dex').getBoundingClientRect(),a=q?.getBoundingClientRect();if(a&&(a.bottom>b.bottom||a.top<b.top))$('dex').scrollTop+=a.top-b.top-60});
$('nkfav').addEventListener('click',()=>{const d=S.chars[S.sel];if(d.fv)delete d.fv;else d.fv=1;save();se(d.fv?'ok':'back');$('nkfav').setAttribute('aria-pressed',!!d.fv)});
$('nkprev').addEventListener('click',()=>toNear(-1));$('nknext').addEventListener('click',()=>toNear(1));
for(const b of $('nktab').children)b.addEventListener('click',()=>{se('tap');oneTab=b.dataset.t;oneHome(1)});
$('gogrow').addEventListener('click',()=>{se('tap');openGrow({st:'char',mv:'move',ge:'gear'}[oneTab])});
$('goform').addEventListener('click',()=>swapForm(S.sel));$('goaura').addEventListener('click',()=>{se('tap');auraBox(S.sel)});$('info').addEventListener('click',()=>{se('tap');detail({k:'char',id:S.sel})});
/* 横にさっとはらうと、となりのキャラへ。ゆっくり動かすと、今まで通り回せる */
const swipeTo=(q,e)=>{if(!q||mode!=='home'||hv!=='one'||choosing===2)return false;const x=e.clientX-q.x,y=e.clientY-q.y;if(e.timeStamp-q.t>320||Math.abs(x)<56||Math.abs(x)<Math.abs(y)*1.6)return false;toNear(x<0?1:-1);return true};

/* 技のアイコン。大きい絵と小さい絵の組み合わせ */
const ICON={yukiku:'star glow',kurumi:'star glow',syuri:'star glow',tomosi:'star glow',okuri:'star glow',siraha:'star glow',oogane:'star glow',gouka:'star glow',hosie:'star glow',hyobaku:'star glow',seika:'star glow',seikan:'star glow',tenrin:'star glow',kyokuya:'star glow',tensho:'star glow',yukida:'star glow',hibana:'star glow',hiragi:'star glow',suzune:'star glow',sori:'star glow',turara:'star glow',danro:'star glow',yadori:'star glow',hosino:'star glow',daifub:'star glow',seiza:'star glow',taiju:'star glow',hakugin:'star glow',kiseki:'star glow',seiya:'snow star',hoshi:'petal glow',shoran:'snow streak',kaimon:'star bolt',tackle:'slash',guard:'bubble spark',rest:'plus star',spark:'spark flame',dash:'flame streak',cheer:'flame plus',bubble:'bubble bubble',wave:'drop drop',salt:'plus drop',seed:'leaf spark',storm:'leaf leaf',pollen:'petal smoke',star:'star streak',jab:'slash slash',focus:'bolt spark',magma:'rock flame',volcano:'flame rock',mist:'smoke drop',whirl:'ring drop',drain:'leaf plus',thorn:'petal leaf',breaker:'rock bolt',counter:'ring slash',rage:'bolt flame',thief:'smoke star',flare:'spark flame',castle:'snow spark',world:'petal plus',meteor:'star flame',hero:'star bolt',gamble:'spark bolt',erupt:'flame flame',tentacle:'slash drop',judge:'leaf bolt',hole:'ring star',genesis:'spark star',hinoto:'slash flame',doku:'bubble bolt',taiga:'drop ring',kakure:'slash leaf',guren:'ring flame',ikkaku:'streak rock',agito:'rock leaf',yakumo:'ring star',haikiba:'slash rock',kagaribi:'flame leaf',oborobi:'smoke drop',raika:'flame spark',shienso:'slash smoke',okibuki:'flame smoke',kaijin:'star flame',sekirai:'bolt smoke',shed:'leaf ring',sting:'streak leaf',rinka:'flame star',kemuri:'smoke smoke',dokuga:'slash drop',kokaku:'rock ring',enmaku:'smoke ring',kagura:'petal flame',chugun:'rock leaf',suiryu:'drop slash',okibaku:'flame rock',enryu:'smoke bolt',kokuen:'flame bolt',takeyari:'slash leaf',sazanami:'slash drop',taikobi:'flame spark',kagenui:'slash smoke',yamakudaki:'rock leaf',onibi:'flame smoke',tsubakio:'petal slash',joheki:'rock ring',ginga:'slash slash',akajuji:'slash flame',soryu:'slash drop',shigure:'slash bolt',mugenjin:'slash ring',ittosen:'slash streak',tsubute:'rock rock',hiya:'streak flame',mizukiri:'drop streak',tokkoe:'bolt plus',kama:'slash leaf',takiotoshi:'drop bolt',hinawa:'flame bolt',bunshin:'smoke star',fuurin:'leaf plus',suiro:'bubble ring',homura:'ring flame',fudo:'ring bolt',tenrai:'bolt bolt',zenith:'star streak'},icons={};
/* 技の絵の形。-50〜50の四角の中のSVGの道。白=面、2つめの道は影になるみぞ */
const MG={
 fist:['M-34-8c0-10 12-12 16-4 0-14 16-16 18-4 2-12 18-12 18 2 4-8 18-6 18 6v20c0 20-14 32-34 32S-34 32-34 14z M-34 14c-14-2-14-20-2-22','M-17-10v18M1-14v20M19-8v16M-34 12c14 8 24 4 34-4'],
 shield:['M0-48c14 10 28 14 42 14C44 6 30 34 0 48-30 34-44 6-42-34c14 0 28-4 42-14z','M0-34v68M-28-6h56'],
 heal:['M-12-46h24v32h34v24H12v34h-24V10h-34v-24h34z',''],
 claw:['M-40 42C-34 6-22-22 4-48-6-14-14 12-22 44z M-12 46C-8 12 4-18 28-44 20-10 10 18 6 46z M18 44C24 18 32-6 48-26 44 0 38 22 32 42z',''],
 jaw:['M-46-22C-30-44 30-44 46-22 44-4 40 0 38 8L30-10 20 12 10-8 0 14-10-8-20 12-30-10-38 8C-40 0-44-4-46-22z M-40 22l8-10 8 12 8-14 10 16 6-2 6 2L16 10l8 14 8-12 8 10C34 48-34 48-40 22z','M-20-24h2M18-24h2'],
 wave:['M-48 34C-50-10-26-44 10-42 34-40 44-20 38-4 34-18 22-22 12-14 0-4 8 12 24 14c10 2 18-2 26-8-2 22-18 32-40 32z','M-34 26C-34-6-18-28 6-30'],
 vortex:['M0-46C30-46 48-24 46 2 44 30 18 48-10 42-34 36-46 12-38-10-32-28-10-36 8-28 24-20 28 0 16 12 6 22-12 18-14 4c-2-8 6-14 12-10-4 0-6 6-2 8 6 4 14-4 10-14-6-12-24-10-30 4-6 18 8 34 26 30C26 18 36-2 28-22 22-36 12-42 0-46z',''],
 sword:['M42-48 46-32-8 24-20 12z M-34 8-28 2 0 30-6 36-16 28-34 46-42 48-44 40-26 20z','M38-40-10 14'],
 cross:['M44-46 46-34-26 44-40 46-44 40z M-44-46-46-34 26 44 40 46 44 40z','M36-38-30 36M-36-38 30 36'],
 arrows:['M-44 30-6-8-14-16 14-22 8 6 0-2-38 36z M-20 46 18 8 10 0 38-6 32 22 24 14-14 50z M-48 6-22-20-30-28-2-34-8-6-16-14-42 12z',''],
 spear:['M46-48 38-12 24-22-34 40-42 34 16-28 6-38z','M34-36 14-16'],
 eye:['M-48 0C-24-34 24-34 48 0 24 34-24 34-48 0z','M0-18a18 18 0 1 0 .1 0M0-14v28'],
 wings:['M0-10C-10-40-34-46-48-42c2 10 6 14 10 18-6 0-8 0-8 2 4 10 10 12 16 14-4 2-6 2-6 4 8 10 22 10 32 0l4 40 4-40c10 10 24 10 32 0 0-2-2-2-6-4 6-2 12-4 16-14 0-2-2-2-8-2 4-4 8-8 10-18C34-46 10-40 0-10z','M-36-32c14 4 24 12 30 26M36-32C22-28 12-20 6-6'],
 sun:['M0-48 9-26 28-40 26-17 48-16 31 0 48 16 26 17 28 40 9 26 0 48-9 26-28 40-26 17-48 16-31 0-48-16-26-17-28-40-9-26z','M0-16a16 16 0 1 0 .1 0'],
 volcano:['M-48 44-18-2h36L48 44z M-14-8C-22-26-8-30-10-48 4-40 4-28 2-20 8-26 10-34 10-40 22-28 20-14 14-8z M-34-24-26-32-22-22z M28-30 38-22 28-16z','M-16 6-8 20 0 8 8 24 16 6'],
 comet:['M48-48C20-36 2-22-10-8-34-8-46 10-42 28-38 46-12 52 4 38 16 28 18 14 14 4 26-10 38-28 48-48z','M-26 18a14 14 0 0 1 14-14'],
 tree:['M-6 48c4-14 2-20 0-28-26 6-44-8-38-26-8-22 14-38 30-34C-6-52 26-50 30-32 48-28 50-4 36 6 30 20 12 22 6 18c0 10 0 18 6 30z','M0 22V-10M0 4-14-10M0-4 14-18'],
 leaf:['M-40 44C-50 0-20-40 46-46 44 14 10 46-28 34z','M-38 44C-20 10 6-14 32-32M-14 14-14-10M4-4 24 0'],
 thorn:['M-46 30C-20 34 20 8 46-26 34 12 10 40-34 42z M-22 28-34 2-8 22z M2 14-6-18 16 2z M22-6 18-34 36-18z M-4 32 14 46 14 24z M18 18 38 26 32 6z',''],
 cloud:['M-30 28c-22 0-24-28-6-32-2-24 28-34 38-16 16-12 36 0 32 18 20 4 16 30-4 30z','M-22 14c6 4 12 2 16-4M8 14c8 4 14 0 18-6'],
 drops:['M0-48C18-20 32-6 32 14a32 32 0 0 1-64 0C-32-6-18-20 0-48z','M-18 14c0 10 6 16 14 18'],
 bubbles:['M-14-34a26 26 0 1 0 .1 0z M28-6a20 20 0 1 0 .1 0z M24-46a12 12 0 1 0 .1 0z M-34 24a11 11 0 1 0 .1 0z','M-28-14a14 14 0 0 1 10-10M20 6a9 9 0 0 1 7-5'],
 ice:['M0-50 14-14 10 50-10 50-14-14z M-30-26-18 4-22 46-38 46-44 6z M30-26 44 6 38 46 22 46 18 4z','M0-40V46M-30-14v56M30-14v56'],
 castle:['M-46 46v-60h10v-14h8v8h8v-8h8v14h4v-26l8-10 8 10v26h4v-14h8v8h8v-8h8v14h10v60z','M-8 46V26a8 8 0 0 1 16 0v20M-30 6v8M30 6v8'],
 bolt:['M14-50-34 8-6 8-20 50 36-14 6-12z',''],
 bolts:['M2-50-28 2-8 2-16 34 20-10 0-10z M36-40 20-8 32-10 26 16 46-14 34-14z M-30-34-48 0-36-2-42 24-22-10-32-8z M10 18-2 48 24 24 14 24z',''],
 hammer:['M-10-46 36-18 24 2-22-26z M4-8 12-4-22 48-34 40z','M-2-34 26-16'],
 drum:['M-36-22C-36-40 36-40 36-22v44c0 18-72 18-72 0z','M-36-20c0 14 72 14 72 0M-20-8-10 30M0-6V34M20-8 10 30'],
 gun:['M-48 6 34-30 42-14-14 12-20 40-38 40-34 18-46 20z M40-40 50-46 46-32 52-26 40-26z','M-30 6 30-20'],
 moon:['M12-48A48 48 0 1 0 46 24 40 40 0 0 1 12-48z',''],
 hole:['M0-48a48 48 0 1 0 .1 0z M0-22a22 22 0 1 1-.1 0z','M-38-10C-30-32-8-40 12-36M38 10C30 32 8 40-12 36'],
 snake:['M-20 46C-48 40-46 8-18 8 4 8 12-2 0-10-22-18-20-46 6-46 26-46 40-34 40-22l-14 2C22-30 6-32 6-24c0 8 26 8 26 26 0 20-26 22-38 22-14 0-12 8 0 8h34l-6 14z','M26-32h2'],
 dragon:['M46-24 34-20C40-2 26 10 6 10c-20 0-26 10-20 18l-16 18c-20-22-10-50 14-54L-30-22-8-20-14-44 8-26C16-42 34-46 40-36z M34-14l14 4-12 8z','M22-28h4M-12 0C0-10 12-12 24-10'],
 beetle:['M0-20C28-20 36 0 32 20 28 40 12 48 0 48S-28 40-32 20C-36 0-28-20 0-20z M-10-22c-4-10 0-18 6-20l-8-8h24l-8 8c6 2 10 10 6 20z M-34 4-50-8-46-10-32-4z M34 4 50-8 46-10 32-4z M-32 24-48 34-44 38-28 32z M32 24 48 34 44 38 28 32z','M0-18V46'],
 star:['M0-50 13-17 48-15 21 7 30 42 0 23-30 42-21 7-48-15-13-17z',''],
 aura:['M0-50C10-28 28-22 30-2c8-4 10-12 10-18 14 26 6 66-40 68-46-2-54-42-40-68 0 6 2 14 10 18C-28-22-10-28 0-50z','M0 34c-12-6-14-20-4-30 0 8 10 8 10 18'],
 orb:['M0-34a34 34 0 1 0 .1 0z M-50 12C-30 30 34 20 50-12 48 24-28 44-50 12z','M-18-10a20 20 0 0 1 14-14'],
 bell:['M0-44c22 0 28 18 30 40 2 14 8 20 14 26h-88c6-6 12-12 14-26C-28-26-22-44 0-44z M-10 28h20a10 10 0 0 1-20 0z M-48-26-38-20-44-6z M48-26 38-20 44-6z','M-26 8h52'],
 gate:['M-44 46v-70C-40-54 40-54 44-24v70H24v-62C20-30-20-30-24-16v62z M0-20 8-2 26-2 12 10 18 28 0 18-18 28-12 10-26-2-8-2z',''],
 mush:['M-46-4C-44-60 44-60 46-4 24 8-24 8-46-4z M-14 8h28l6 36c-10 8-30 8-40 0z','M-18-26h4M10-34h4M24-14h4'],
 flower:['M0-14C-10-52 28-52 14-10 52-20 48 20 12 12 24 50-20 50-10 14-48 26-50-14-12-8-36-36-14-52 0-14z','M0-6a7 7 0 1 0 .1 0'],
 smoke:['M-6 48C-34 38-30 12-10 6-34-2-26-32-4-28-10-44 14-54 22-38 40-36 40-14 26-8 44 2 34 24 16 20 22 38 8 50-6 48z','M-6 34c-6-8 2-14 8-12M4-4C-4-8-2-18 6-18'],
 paw:['M0-4c16 0 30 16 30 30 0 18-20 14-30 14s-30 4-30-14C-30 12-16-4 0-4z M-36-22-28-48-20-20z M-14-24-6-50 0-22z M10-22 18-50 24-22z M28-14 42-38 42-8z',''],
 rocks:['M-46 14-30-22 2-36 14-4-6 26-34 34z M10 14 28-10 46 6 40 36 16 40z M18-34 32-44 42-28 28-20z','M-30-22-14-4 14-4M-14-4-34 34']};
const MGL={tackle:'fist',guard:'shield',rest:'heal',spark:'bolts',dash:'comet',cheer:'aura',bubble:'bubbles',wave:'wave',salt:'heal drop',seed:'leaf',storm:'leaf streak',pollen:'flower',star:'star streak',jab:'fist spark',focus:'aura spark',magma:'comet rock',volcano:'volcano',mist:'cloud',whirl:'vortex',drain:'tree plus',thorn:'thorn',breaker:'hammer',counter:'shield bolt',rage:'fist flame',thief:'eye',flare:'sun',castle:'castle snow',world:'tree glow',meteor:'comet star',hero:'star bolt',gamble:'moon star',erupt:'volcano flame',tentacle:'snake drop',judge:'tree bolt',hole:'hole',blizzard:'paw snow',skyfall:'wings bolt',hinoto:'cross flame',doku:'drops bolt',taiga:'wave ring',kakure:'claw leaf',guren:'snake flame',ikkaku:'spear rock',agito:'jaw leaf',yakumo:'sun ring',haikiba:'claw smoke',kagaribi:'wings flame',oborobi:'aura smoke',raika:'comet flame',shienso:'spear smoke',okibuki:'dragon flame',kaijin:'orb flame',sekirai:'bolts smoke',shed:'snake plus',sting:'arrows',rinka:'aura',kemuri:'smoke',dokuga:'jaw drop',kokaku:'beetle ring',enmaku:'smoke ring',kagura:'aura petal',chugun:'beetle leaf',suiryu:'dragon drop',okibaku:'volcano spark',enryu:'dragon smoke',kokuen:'aura bolt',susu:'smoke flame',takeyari:'arrows leaf',sazanami:'wave slash',taikobi:'drum flame',kagenui:'arrows star',yamakudaki:'rocks spark',onibi:'gun flame',tsubakio:'flower slash',joheki:'castle rock',ginga:'jaw snow',akajuji:'cross flame',soryu:'dragon slash',shigure:'sword bolt',mugenjin:'cross star',ittosen:'sword',tsubute:'rocks',hiya:'spear flame',mizukiri:'claw drop',tokkoe:'drum',kama:'vortex slash',takiotoshi:'drops wave',hinawa:'gun spark',bunshin:'eye smoke',fuurin:'tree leaf',suiro:'orb drop',homura:'vortex flame',fudo:'hole bolt',tenrai:'bolts star',hoshi:'mush petal',shoran:'ice spark',kaimon:'gate bolt',seiya:'bell snow',breeze:'flower leaf',zenith:'orb star',genesis:'moon spark',combo:'cross star',yukiku:'rocks snow',kurumi:'sword',syuri:'leaf star',tomosi:'aura spark',okuri:'hammer leaf',siraha:'wings snow',oogane:'bell ring',gouka:'vortex flame',hosie:'tree star',hyobaku:'jaw snow',seika:'wings flame',seikan:'orb snow',tenrin:'sun bolt',kyokuya:'dragon star',tensho:'sword leaf',yukida:'bubbles snow',hibana:'bolts flame',hiragi:'spear leaf',suzune:'bell plus',sori:'comet star',turara:'ice drop',danro:'gate flame',yadori:'thorn ring',hosino:'star glow',daifub:'vortex snow',seiza:'aura flame',taiju:'tree plus',hakugin:'cross snow',kiseki:'comet spark'};
/* 技の絵: 暗いメダルに、属性の力が光ってうかぶ。効果の絵(sheet)の形を使い、画面の中で作るので重さは増えない */
function iconOf(id){if(icons[id])return icons[id];const Z=192,m=MOVES[id],C={fire:['#fff2b0','#ff8a2a','#d3220e','#3c0608'],water:['#f0fcff','#5ac4ff','#1c62e0','#06123e'],leaf:['#f6ffd0','#84e05a','#1e9a48','#04281a'],plain:['#fff6ff','#c6a4ff','#7a4ae0','#160a3a']}[m.type],hi=m.r>=5,top=m.r===6,[p,q]=(MGL[id]||ICON[id]||'star').split(' '),
  mk=()=>{const c=document.createElement('canvas');c.width=c.height=Z;return c},c=mk(),x=c.getContext('2d'),rr=(x,a,r)=>{x.beginPath();x.roundRect?x.roundRect(a,a,Z-a*2,Z-a*2,r):x.rect(a,a,Z-a*2,Z-a*2)};let h=0;for(const k of id)h=h*31+k.charCodeAt(0)>>>0;const rn=()=>(h=h*1664525+1013904223>>>0)/4294967296;
  /* 形を1色にぬった型。グラデーションは上から下 */
  const cut=(n,l)=>{const k=mk(),y=k.getContext('2d'),i=TILE[n];if(MG[n]&&!(q===n)){y.save();y.translate(Z/2,Z/2);y.scale(Z/112,Z/112);y.fillStyle=y.strokeStyle='#fff';y.lineJoin=y.lineCap='round';const P=new Path2D(MG[n][0]);y.fill(P);y.lineWidth=2;y.stroke(P);if(MG[n][1]){y.globalCompositeOperation='destination-out';y.lineWidth=4.2;y.globalAlpha=.8;y.stroke(new Path2D(MG[n][1]))}y.restore()}else y.drawImage(sheet,(i||0)%4*256,((i||0)>>2)*256,256,256,0,0,Z,Z);y.globalCompositeOperation='source-in';const g=y.createLinearGradient(0,Z*.1,0,Z*.92);l.forEach((v,i)=>g.addColorStop(i/(l.length-1),v));y.fillStyle=g;y.fillRect(0,0,Z,Z);return k};
  const put=(k,sx,sy,z,ro,al,mode)=>{x.save();x.globalAlpha=al;x.globalCompositeOperation=mode||'source-over';x.translate(sx,sy);x.rotate(ro);x.drawImage(k,-z/2,-z/2,z,z);x.restore()};
  /* ぼかし: 小さくしてからのばす(Safariは canvas の filter が使えない) */
  const haze=(k,n)=>{const a=mk(),b=mk();a.getContext('2d').drawImage(k,n,n,Z-n*2,Z-n*2);let w=a;for(const z of[64,32,18]){const t=document.createElement('canvas');t.width=t.height=z;t.getContext('2d').drawImage(w,0,0,z,z);w=t}const y=b.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(w,0,0,Z,Z);return b};
  x.save();rr(x,7,26);x.clip();let g=x.createRadialGradient(Z*.5,Z*.52,4,Z*.5,Z*.5,Z*.72);g.addColorStop(0,C[2]);g.addColorStop(.55,C[3]);g.addColorStop(1,'#05060f');x.fillStyle=g;x.fillRect(0,0,Z,Z);
  /* 奥の光のすじ */
  x.globalCompositeOperation='lighter';for(let i=0,n=hi?18:9;i<n;i++){const a=rn()*6.28,w=.03+rn()*.07,r=Z*(.45+rn()*.4);g=x.createRadialGradient(Z/2,Z/2,8,Z/2,Z/2,r);g.addColorStop(0,(hi?C[1]:C[2])+(hi?'66':'50'));g.addColorStop(1,C[2]+'00');x.fillStyle=g;x.beginPath();x.moveTo(Z/2,Z/2);x.arc(Z/2,Z/2,r,a-w,a+w);x.fill()}x.globalCompositeOperation='source-over';
  const soft=cut(p,[C[1],C[2]]),body=cut(p,top?['#ffffff','#ffe9a0',C[1],C[2]]:[C[0],C[0],C[1],C[2]]),edge=cut(p,['#02030a','#02030a']),own=!!MG[p],n=own?1:Math.min(3,m.hits||1),long=/slash|streak|bolt/.test(p),big=Z*(own?q?.74:.8:n>1?.62:.84),ro=own?0:long?-.32:rn()*.3-.15;
  /* 動きの残り */
  for(let i=4;i>0;i--)put(soft,Z*.5-i*7,Z*.52+i*6,big*(1+i*.05),ro-i*.07,.16,'lighter');
  put(haze(soft,14),Z*.5,Z*.5,big*1.2,ro,1,'lighter');
  const at=n>1?n===2?[[-.17,.1],[.15,-.08]]:[[-.21,.17],[.01,.0],[.2,-.17]]:[[own&&q?-.05:0,own&&q?-.05:0]];for(const[a,b]of at){put(edge,Z*(.5+a)+3,Z*(.5+b)+5,big*1.03,ro,.55);put(body,Z*(.5+a),Z*(.5+b),big,ro,1);/* 左上から光が当たる */put(cut(p,['#ffffff','#ffffff00','#ffffff00']),Z*(.5+a)-1.5,Z*(.5+b)-2.5,big*.93,ro,.5,'lighter')}
  if(q){const s2=cut(q,[C[0],C[1]]),b2=cut(q,hi?['#fffbe0','#ffd86a','#e0901e']:['#ffffff',C[0],C[1]]),e2=cut(q,['#02030a','#02030a']),r2=q==='streak'||q==='bolt'?.4:0;put(haze(s2,12),Z*.71,Z*.72,Z*.52,r2,.9,'lighter');put(e2,Z*.71+2,Z*.72+4,Z*.43,r2,.7);put(b2,Z*.71,Z*.72,Z*.4,r2,1)}
  x.globalCompositeOperation='lighter';for(let i=0;i<(hi?22:12);i++){const a=rn()*6.28,d=Z*(.2+rn()*.3),z=1+rn()*(hi?3:2.2),sx=Z/2+Math.cos(a)*d,sy=Z/2+Math.sin(a)*d;g=x.createRadialGradient(sx,sy,0,sx,sy,z*3);g.addColorStop(0,'#ffffff');g.addColorStop(.35,C[1]);g.addColorStop(1,C[2]+'00');x.fillStyle=g;x.fillRect(sx-z*3,sy-z*3,z*6,z*6)}
  x.globalCompositeOperation='source-over';g=x.createRadialGradient(Z/2,Z/2,Z*.42,Z/2,Z/2,Z*.74);g.addColorStop(0,'#02030a00');g.addColorStop(1,'#02030ad0');x.fillStyle=g;x.fillRect(0,0,Z,Z);x.restore();
  /* 金の細いふち。レア度の低い技は、鋼のふち */
  g=x.createLinearGradient(0,0,Z,Z);(hi?['#fff3c0','#c98f34','#6a3f10','#f0cc78']:m.r===4?['#e8d3a0','#94703a','#4a3214','#c8a868']:['#d8e0ee','#6c7890','#2c3448','#a8b4ca']).forEach((v,i)=>g.addColorStop(i/3,v));rr(x,6,27);x.lineWidth=8;x.strokeStyle='#070a18';x.stroke();x.lineWidth=5;x.strokeStyle=g;x.stroke();rr(x,11,22);x.lineWidth=1.2;x.strokeStyle='#ffffff30';x.stroke();return icons[id]=c.toDataURL()}
/* ---------- 技をかえる ---------- */
$('goevo').addEventListener('click',()=>{se('tap');evoBox(S.sel)});
/* ---------- 技をかえる ----------
   上の4つがいまの技。かえたい枠を選んで、下の一覧から新しい技を押すと、2つを並べてくらべられる。入れかえたらすぐ保存する */
let slot=0,picked=null,mfType='',mfRare=0,undo=null;
const setOf=()=>S.chars[S.sel].set,basePow=id=>Math.round(MOVES[id].pow*movePower({mlv:S.moves,skl:S.skill},MOVES[id])*10)/10;
const moveWhat=m=>[m.pow&&`<b>威力${basePow(m.id)}${m.hits?`×${m.hits}回`:''}</b>`,m.cost?`エネルギー${m.cost}を使う`:m.gain?`エネルギーが${m.gain}たまる`:''].filter(Boolean).join('<br>');
const moveNote=m=>(m.note||'').split('。').filter(t=>t&&!/^エネルギーが\dたまる$/.test(t)).join('。')||(m.pow?'追加の効果なし':'');
/* この枠に入れてよいか。だめなら理由 */
function whyNot(id){const n=[...setOf()];n[slot]=id;if(setOk(n))return'';return n.some(i=>!MOVES[i].cost)?'攻撃する技が1つもなくなるので、この枠には入れられません。':'エネルギーを使わない技が1つもなくなるので、この枠には入れられません。'}
function drawSet(msg=''){const set=setOf(),ty=CHARS[S.sel].type,own=Object.keys(MOVES).filter(id=>S.moves[id]),rs=[...new Set(own.map(id=>MOVES[id].r))].sort((a,b)=>b-a);
  const row=(id,cls,inner='')=>`<button class="mr ${cls}${skill(id)>=MAX_SKILL?' mx':''}" data-m="${id}" style="--c:${TYPES[MOVES[id].type].color}"><i style="background-image:url(${iconOf(id)})"></i>${skill(id)>=MAX_SKILL?MXB:''}<span><b>${MOVES[id].name}</b><small>${[MOVES[id].pow?`威力${basePow(id)>=10?Math.round(basePow(id)):basePow(id)}${MOVES[id].hits?`×${MOVES[id].hits}`:''}`:'',MOVES[id].cost?`エネルギー${MOVES[id].cost}`:`エネルギー+${MOVES[id].gain||0}`].filter(Boolean).join(' ')}</small>${inner}</span></button>`;
  $('slots').innerHTML=set.map((id,i)=>row(id,i===slot?'on':'')).join('');
  $('slots').querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===slot);b.onclick=()=>{se('tap');slot=i;undo=null;drawSet()}});
  const chip=(v,t,on,c)=>`<button data-v="${v}" aria-pressed="${on}" ${c?`style="--c:${c}"`:''}>${t}</button>`;
  $('mfil').innerHTML=`<div>${chip('','全部',!mfType)}${Object.keys(TYPES).map(k=>chip(k,TYPES[k].name,mfType===k,TYPES[k].color)).join('')}</div><div>${chip(0,'全部',!mfRare)}${rs.map(r=>chip(r,r===6?'幻':'★'+r,mfRare===r)).join('')}</div>`;
  const[f1,f2]=$('mfil').children;f1.querySelectorAll('button').forEach(b=>b.onclick=()=>{se('tap');mfType=b.dataset.v;picked=null;drawSet();$('own').scrollTop=0});f2.querySelectorAll('button').forEach(b=>b.onclick=()=>{se('tap');mfRare=+b.dataset.v;picked=null;drawSet();$('own').scrollTop=0});
  const l=own.filter(id=>(!mfType||MOVES[id].type===mfType)&&(!mfRare||MOVES[id].r===mfRare)).sort((a,b)=>MOVES[b].r-MOVES[a].r||(MOVES[b].type===ty)-(MOVES[a].type===ty)||MOVES[a].type.localeCompare(MOVES[b].type)),y=$('own').scrollTop;
  $('own').innerHTML=l.map(id=>{const m=MOVES[id],at=set.indexOf(id);return row(id,(at>=0?'used ':'')+(id===picked?'sel':''),`<small class="mt"><em>${m.r===6?'幻':'★'+m.r}</em>${tag(m.type)}${at>=0?'<u>セット中</u>':m.type===ty&&m.pow?'<u class="fit">得意</u>':''}</small>`)}).join('')||'<p class="note">ここに出せる技がありません。しぼりこみを「全部」にもどしてください。</p>';$('own').scrollTop=y;
  $('own').querySelectorAll('button').forEach(b=>b.onclick=()=>{const id=b.dataset.m,at=setOf().indexOf(id);if(at>=0){se('tap');slot=at;picked=null;undo=null;return drawSet('その技は、もうセットしています。')}se('tap');picked=picked===id?null:id;undo=null;drawSet()});
  /* 選んでいる枠の技を育てる */{const m=set[slot],v=MOVES[m],lv=skill(m),ok=v.pow||v.heal;$('mup').innerHTML=`${artOf('scroll')}<p><b>${v.name}</b><small>${ok?`レベル${lv}${lv>=MAX_SKILL?' MAX':''}${lv>1?`（${v.pow?'威力':'回復'}+${(lv-1)*3}%）`:''}`:'威力のない技なので、上げられません'}<br>${GROW.scroll.name} ${growOf('scroll')}個もっている</small></p>${ok?upBtn('mupb',lv,MAX_SKILL,'scroll'):''}`;if($('mupb'))$('mupb').onclick=()=>skillUp(m)}
  const cmp=$('mcmp');$('set').classList.toggle('cmp',!!picked);if(picked){const a=MOVES[set[slot]],b=MOVES[picked],bad=whyNot(picked),half=(m,t)=>`<div style="--c:${TYPES[m.type].color}"><small>${t}</small><b class="mn">${m.name}</b><p class="tg">${tag(m.type)}<em>${m.r===6?'幻':'★'+m.r}</em>${evTag(m)}</p><p>${moveWhat(m)}</p><p>${moveNote(m)}</p></div>`;
    cmp.innerHTML=`<div class="vsm">${half(a,'いまの技')}<i>▶</i>${half(b,'新しい技')}</div>${bad?`<p class="why">${bad}</p>`:''}<div class="two"><button class="wide" id="mno">えらび直す</button><button class="main wide" id="mgo" ${bad?'disabled':''}>入れかえる</button></div>`;$('mno').onclick=()=>{se('back');picked=null;drawSet()};$('mgo').onclick=()=>{undo=[...set];setOf()[slot]=picked;picked=null;save();se('ok');drawSet(`${b.name}を入れました。`);if(!calm)$('slots').children[slot].animate([{transform:'scale(1.12)',filter:'brightness(2)'},{transform:'none'}],{duration:360})}}
  else{cmp.innerHTML=`<p id="setmsg" role="status">${msg||(slot<0?'':`かえる時は、新しい技を選んでください。`)}</p>${undo?'<button id="mundo">元にもどす</button>':''}`;if(undo)$('mundo').onclick=()=>{S.chars[S.sel].set=undo;undo=null;save();se('back');drawSet('元にもどしました。')}}}
/* 「1つ上げる」ボタン。技と装備で同じ形 */
const upBtn=(id,lv,max,k)=>`<button class="main upb" id="${id}" ${lv<max&&growOf(k)>=scrollCost(lv)?'':'disabled'}>${lv<max?`レベル${lv+1}へ<small>${artOf(k)}${growOf(k)}/${scrollCost(lv)}</small>`:'MAX'}</button>`;
const resetSet=()=>{slot=0;picked=undo=null;mfType='';mfRare=0};
/* ---------- 装備の絵 ----------
   200×200のSVG。[明るい色, 中間, 暗い色] と形。url(#g)=金 url(#s)=鋼 url(#a)=その装備の色 url(#l)=革 */
const GA={
  scale3:[['#a8e88a','#3f9a5a','#123f34'],'<path d="M58 92 44 182h98l-6-90z" fill="url(#a)"/><path d="M56.5 98h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M74.5 98h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M92.5 98h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M110.5 98h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M47.5 115h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M65.5 115h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M83.5 115h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M101.5 115h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M119.5 115h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M56.5 132h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M74.5 132h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M92.5 132h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M110.5 132h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M47.5 149h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M65.5 149h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M83.5 149h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M101.5 149h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M119.5 149h19c0 15.200000000000001 -6.6499999999999995 19 -9.5 20.900000000000002c-2.85-1.9000000000000001 -9.5-5.7 -9.5-20.900000000000002z" fill="url(#a)" stroke-width="2.500"/><path d="M56 84c-9-22-8-42 0-54 8-8 18-4 18 6 4-14 20-14 22 0 4-12 20-10 20 4 6-8 18-4 18 8v36z" fill="url(#a)"/><path d="M60 28 54 8l16 12zM84 26l0-20 13 17zM108 28l6-20 9 20zM130 40l12-16 2 24z" fill="#f4ecd0"/><path d="M76 40v28M98 38v30M118 42v28" stroke-width="3.500"/><path d="M138 82c16-2 28-18 26-34-12-4-22 4-26 18z" fill="url(#a)"/><path d="M164 48l10-16 4 20z" fill="#f4ecd0"/><path d="M50 84h92v14H50z" fill="url(#g)"/><path d="M44 170h98v14H44z" fill="url(#g)"/>'],
  scarf3:[['#d8d4da','#8a8690','#3e3a46'],'<path d="M150 60c18-14 4-30 18-46" stroke="#c8b4f0" stroke-width="9" stroke-linecap="round" fill="none" opacity=".8"/><path d="M118 92c26 18 32 50 22 92l-20-10-14 14c10-34 6-60-10-84z" fill="url(#a)"/><path d="M34 64c18-32 110-34 130 0 4 26-22 46-66 46S30 90 34 64z" fill="url(#a)"/><path d="M52 62c18-16 74-18 94 0-14 14-78 16-94 0z" fill="#1c1a22"/><path d="M40 82c30 18 86 20 118 0M44 94c30 14 76 16 106 2" stroke-width="3" opacity=".7"/><circle cx="112" cy="96" r="15" fill="url(#g)"/><g transform="translate(112 96) scale(0.36)"><path d="M0-30c4 12 17 17 17 33A17 17 0 0 1-17 3c0-9 5-12 7-19 4 3 6 6 6 9 5-6 6-14 4-23z" fill="#ff7a1e"/><path d="M1-8c2 7 9 9 9 17a9 9 0 0 1-18 0c0-6 7-9 9-17z" fill="#ffe08a" stroke="none"/></g><path d="M124 118l12 58M112 116l4 52" stroke-width="3" opacity=".6"/><path d="M106 188l14-14 20 10" stroke="#ff7a1e" stroke-width="5"/>'],
  match3:[['#e8604a','#b02a22','#5a0e14'],'<g transform="rotate(-8 100 100)"><path d="M54 40h9v64h-9z" fill="#ecd2a0" stroke-width="3"/><ellipse cx="58.5" cy="38" rx="8.500" ry="11" fill="#c8322a" stroke-width="3"/><path d="M74 31h9v64h-9z" fill="#ecd2a0" stroke-width="3"/><ellipse cx="78.5" cy="29" rx="8.500" ry="11" fill="#c8322a" stroke-width="3"/><path d="M114 40h9v64h-9z" fill="#ecd2a0" stroke-width="3"/><ellipse cx="118.5" cy="38" rx="8.500" ry="11" fill="#c8322a" stroke-width="3"/><path d="M134 31h9v64h-9z" fill="#ecd2a0" stroke-width="3"/><ellipse cx="138.5" cy="29" rx="8.500" ry="11" fill="#c8322a" stroke-width="3"/><path d="M94 30h10v74H94z" fill="#ecd2a0" stroke-width="3"/><g transform="translate(99 30) scale(0.95)"><path d="M0-30c4 12 17 17 17 33A17 17 0 0 1-17 3c0-9 5-12 7-19 4 3 6 6 6 9 5-6 6-14 4-23z" fill="#ff7a1e"/><path d="M1-8c2 7 9 9 9 17a9 9 0 0 1-18 0c0-6 7-9 9-17z" fill="#ffe08a" stroke="none"/></g><path d="M36 86h128v88H36z" fill="url(#a)"/><path d="M36 86h128v16H36z" fill="url(#g)"/><path d="M36 156h128v18H36z" fill="#3a2620"/><path d="M46 165h108" stroke="#8a6a58" stroke-width="4" stroke-dasharray="5 4"/><circle cx="100" cy="129" r="19" fill="url(#g)"/><g transform="translate(100 131) scale(0.55)"><path d="M0-30c4 12 17 17 17 33A17 17 0 0 1-17 3c0-9 5-12 7-19 4 3 6 6 6 9 5-6 6-14 4-23z" fill="#ff7a1e"/><path d="M1-8c2 7 9 9 9 17a9 9 0 0 1-18 0c0-6 7-9 9-17z" fill="#ffe08a" stroke="none"/></g></g>'],
  horn4:[['#6a8ad0','#2a3a7a','#0e1438'],'<path d="M88 74C82 40 92 20 82 4c20 8 28 20 26 36 8-10 20-14 32-12-16 8-22 22-22 48z" fill="url(#g)"/><path d="M28 124c0-46 28-68 72-68s72 22 72 68l-8 40c-14 14-30 18-64 18s-50-4-64-18z" fill="url(#a)"/><path d="M100 58v64" stroke-width="5"/><path d="M42 108c8-24 26-36 46-38" stroke="#a8c4ff" stroke-width="6" opacity=".7"/><path d="M34 122c22-6 44-4 66 8 22-12 44-14 66-8l-6 26c-16 0-30 4-42 12h-36c-12-8-26-12-42-12z" fill="#0c1020"/><path d="M52 134l28 8-22 6zM148 134l-28 8 22 6z" fill="#ffd84a" stroke="none"/><path d="M30 118c24-8 48-6 70 6 22-12 46-14 70-6" stroke="url(#g)" stroke-width="9"/><path d="M74 160 60 188l32-16M126 160l14 28-32-16" fill="url(#g)"/>'],
  lamp4:[['#ffd08a','#e2701e','#6a2410'],'<path d="M100 30c-14-8 12-14 0-26" stroke="#c8b4f0" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/><path d="M70 40c0-26 60-26 60 0" stroke="url(#g)" stroke-width="8" fill="none"/><path d="M58 40h84l14 22H44z" fill="url(#g)"/><path d="M50 62h100l-8 92H58z" fill="url(#a)"/><path d="M62 72h76l-6 72H68z" fill="#3a1410"/><g transform="translate(100 116) scale(1.35)"><path d="M0-30c4 12 17 17 17 33A17 17 0 0 1-17 3c0-9 5-12 7-19 4 3 6 6 6 9 5-6 6-14 4-23z" fill="#ff7a1e"/><path d="M1-8c2 7 9 9 9 17a9 9 0 0 1-18 0c0-6 7-9 9-17z" fill="#ffe08a" stroke="none"/></g><path d="M84 64l4 88M116 64l-4 88" stroke="url(#g)" stroke-width="5"/><path d="M44 152h112l10 22H34z" fill="url(#g)"/><path d="M52 176h96v12H52z" fill="#4a3020"/>'],
  fan4:[['#e8dcff','#9a7ae0','#3a2470'],'<path d="M100 172 18 88C38 40 74 22 100 22s62 18 82 66z" fill="url(#a)"/><path d="M100 172 40 66M100 172 66 40M100 172V26M100 172l34-132M100 172l60-106" stroke-width="3.500" opacity=".6"/><path d="M18 88C38 40 74 22 100 22s62 18 82 66l-14 12c-18-38-42-52-68-52S50 62 32 100z" fill="url(#g)"/><path d="M52 112c16-34 54-46 68-24 10 18-22 26-22 8 0-8 10-10 12-4M120 88c10-6 16-16 26-14-4 6-2 10 4 14-10 2-18 8-26 10z" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="139" cy="83" r="3.500" fill="#ff3a2a" stroke="none"/><path d="M92 150h16v34H92z" fill="url(#l)"/><circle cx="100" cy="168" r="9" fill="url(#g)"/>'],
  fang5:[['#c8f08a','#5a9a2e','#1a3a14'],'<g transform="rotate(38 100 100)"><path d="M84 122C74 80 78 34 118 2c-4 24 6 36 8 60 2 22-4 42-10 60z" fill="#f4eed8"/><path d="M96 118c-6-34 0-70 16-92-2 40 2 62-4 92z" fill="#c8b48a" opacity=".7" stroke="none"/><path d="M108 40c-10 26-10 50-6 74" stroke="#a03ae0" stroke-width="5"/><path d="M58 118c18-14 66-14 84 0 10 10 4 22-8 18-18-8-50-8-68 0-12 4-18-8-8-18z" fill="url(#a)"/><circle cx="64" cy="126" r="5" fill="#ffd84a"/><circle cx="136" cy="126" r="5" fill="#ffd84a"/><path d="M90 134h20v42H90z" fill="url(#l)"/><path d="M88 146c10 8 16 0 26 8M88 160c10 8 16 0 26 8" stroke="url(#a)" stroke-width="8"/><circle cx="100" cy="184" r="12" fill="url(#g)"/><path d="M118 2c2 10-2 14 4 22" stroke="#b06af0" stroke-width="4"/></g><path d="M160 58c6 10 8 14 8 18a8 8 0 0 1-16 0c0-4 4-10 8-18z" fill="#b06af0" stroke-width="3"/>'],
  pipe5:[['#c08aff','#6a3ac0','#26104e'],'<path d="M160 40c-22-6-4-18-22-28M172 34c12-12-4-18 8-30" stroke="#c8b4f0" stroke-width="9" stroke-linecap="round" fill="none" opacity=".8"/><g transform="rotate(-38 100 100)"><path d="M14 94h40v14H14c-6 0-6-14 0-14z" fill="url(#g)"/><path d="M52 90h92v22H52z" fill="url(#a)"/><path d="M60 96h76" stroke="#e8d0ff" stroke-width="4" opacity=".8"/><path d="M70 90v22M126 90v22" stroke="url(#g)" stroke-width="6"/><path d="M142 90h26c4 0 6-4 6-10V66h26v20c0 16-10 26-24 26h-34z" fill="url(#g)"/><path d="M168 58h38v12h-38z" fill="url(#g)"/><ellipse cx="187" cy="58" rx="18" ry="6" fill="#ff5a1a"/><ellipse cx="187" cy="57" rx="10" ry="3" fill="#ffe08a" stroke="none"/></g><path d="M70 122c-6 14 8 20 0 36" stroke="#e2412c" stroke-width="5" fill="none"/><path d="M64 156h13l3 30H61z" fill="#e2412c" stroke-width="3"/>'],
  shell5:[['#ffb45a','#b8441a','#3a0e10'],'<path d="M34 60 12 26l42 18zM166 60l22-34-42 18zM30 104 4 92l30-10zM170 104l26-12-30-10z" fill="url(#g)"/><path d="M100 18c40 0 74 22 74 70 0 44-30 82-74 100-44-18-74-56-74-100 0-48 34-70 74-70z" fill="url(#a)"/><path d="M100 18v170" stroke-width="5"/><path d="M100 60c-26-14-50-12-70 4M100 60c26-14 50-12 70 4M100 100c-24-12-48-8-68 8M100 100c24-12 48-8 68 8M100 140c-18-10-34-8-48 4M100 140c18-10 34-8 48 4" stroke="url(#g)" stroke-width="7"/><path d="M48 50c10-12 24-18 38-20" stroke="#ffe8c0" stroke-width="7" opacity=".8"/><path d="M100 72l22 26-22 34-22-34z" fill="url(#g)"/><path d="M100 82l13 16-13 22-13-22z" fill="#ff3a1a"/><path d="M96 90l-4 8 5 8" stroke="#ffd8c0" stroke-width="3"/>'],
  crown6:[['#5a4a78','#1e1628','#07040c'],'<path d="M40 54c-18-10 4-22-12-40" stroke="#3a2a48" stroke-width="10" stroke-linecap="round" fill="none" opacity=".95"/><path d="M160 54c18-10-4-22 12-40" stroke="#3a2a48" stroke-width="10" stroke-linecap="round" fill="none" opacity=".95"/><path d="M100 28c-12-8 10-12 0-24" stroke="#3a2a48" stroke-width="9" stroke-linecap="round" fill="none" opacity=".95"/><path d="M26 150 14 62l36 34 16-62 34 48 34-48 16 62 36-34-12 88z" fill="url(#a)"/><path d="M66 34l34 48 34-48 6 26-40 52-40-52z" fill="#ff1e3a" opacity=".25" stroke="none"/><path d="M48 108l14 10-8 12 16 14M150 104l-14 14 10 10-16 16" stroke="#ff1e3a" stroke-width="5" fill="none"/><path d="M24 148c40 14 112 14 152 0v26c-40 14-112 14-152 0z" fill="url(#g)"/><path d="M100 92l20 28-20 32-20-32z" fill="#ff1e3a"/><path d="M100 104l10 15-10 18-10-18z" fill="#ffb0b8" stroke="none"/><circle cx="14" cy="62" r="7" fill="#ff1e3a"/><circle cx="66" cy="34" r="7" fill="#ff1e3a"/><circle cx="134" cy="34" r="7" fill="#ff1e3a"/><circle cx="186" cy="62" r="7" fill="#ff1e3a"/><circle cx="54" cy="166" r="6" fill="#ff1e3a"/><circle cx="146" cy="166" r="6" fill="#ff1e3a"/>'],
  sword3:[['#d0b08a','#9a6a3a','#5a3414'],'<g transform="rotate(42 100 100)"><path d="M88 28 100 8l12 20v96H88z" fill="url(#s)"/><path d="M100 10v114h12V28z" fill="#6a7a9c" opacity=".55" stroke="none"/><path d="M100 30v90" stroke="#5a6a8c" stroke-width="3"/><path d="M64 124h72l-6 14H70z" fill="url(#s)"/><path d="M92 138h16v34H92z" fill="url(#l)"/><path d="M92 147h16M92 157h16" stroke-width="2.500"/><circle cx="100" cy="180" r="11" fill="url(#s)"/></g>'],
  shield3:[['#e0b078','#a86c38','#5e3416'],'<path d="M100 16c26 12 48 16 68 16 4 66-14 116-68 152C46 148 28 98 32 32c20 0 42-4 68-16z" fill="url(#s)"/><path d="M100 32c20 9 36 13 54 14 1 52-14 92-54 120-40-28-55-68-54-120 18-1 34-5 54-14z" fill="url(#a)"/><path d="M74 42v104M126 42v104M100 32v134" stroke-width="3" opacity=".7"/><path d="M44 88h112" stroke="url(#s)" stroke-width="13"/><path d="M44 81h112M44 95h112" stroke-width="3"/><circle cx="100" cy="88" r="17" fill="url(#s)"/><circle cx="95" cy="83" r="5" fill="#fff" stroke="none"/>'],
  cloak3:[['#7fc08a','#3a7a56','#173a30'],'<path d="M66 40c-22 34-38 84-42 140 26-10 40 8 58-2 14 10 28 8 38 0 18 10 34-8 56 2-4-56-20-106-42-140z" fill="url(#a)"/><path d="M78 60c-8 36-12 78-10 114M100 64v114M122 60c8 36 12 78 10 114" stroke="#123028" stroke-width="4" opacity=".7"/><path d="M58 44c8-30 76-30 84 0-6 20-28 30-42 30S64 64 58 44z" fill="url(#a)"/><path d="M72 42c8-16 48-16 56 0-6 12-18 18-28 18s-22-6-28-18z" fill="#0f2420"/><circle cx="100" cy="74" r="12" fill="url(#g)"/><circle cx="100" cy="74" r="5" fill="#e2412c" stroke-width="2.500"/><path d="M26 170c24-8 40 8 56 0 14 10 28 8 38 0 18 8 32-8 54 0" stroke="url(#g)" stroke-width="5"/>'],
  gaunt3:[['#d49a62','#96582c','#4a2610'],'<path d="M62 92 50 180h84l6-88z" fill="url(#a)"/><path d="M56 82h92l-6 24H60z" fill="url(#l)"/><path d="M62 84c-8-22-8-40 0-54 8-8 18-4 18 6 4-14 20-14 22 0 4-12 20-10 20 4 6-8 18-4 18 8v36z" fill="url(#a)"/><path d="M80 38v30M102 38v30M122 42v28" stroke-width="3.500"/><path d="M140 82c16-2 26-16 24-32-10-4-20 4-24 16z" fill="url(#a)"/><path d="M54 134h84M51 158h84" stroke="url(#l)" stroke-width="11"/><rect x="84" y="126" width="20" height="16" rx="3" fill="url(#g)"/><rect x="82" y="150" width="20" height="16" rx="3" fill="url(#g)"/><path d="M70 58h60" stroke="#f0c896" stroke-width="4" opacity=".6"/>'],
  medal3:[['#8fb0ff','#3a5cc8','#1a2a70'],'<path d="M58 12h34l14 60-26 10z" fill="url(#a)"/><path d="M142 12h-34L94 72l26 10z" fill="url(#a)"/><path d="M70 14l20 62M130 14l-20 62" stroke="#dfe8ff" stroke-width="6"/><circle cx="100" cy="128" r="54" fill="url(#s)"/><circle cx="100" cy="128" r="42" fill="#8a9abc"/><circle cx="100" cy="128" r="42" stroke="#eef4ff" stroke-width="3"/><path d="m100 94 10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" fill="url(#s)"/><path d="M66 100a44 44 0 0 1 24-16" stroke="#fff" stroke-width="6"/>'],
  wand3:[['#a8e8ff','#3a98d8','#164a88'],'<g transform="rotate(30 100 100)"><path d="M93 72c-6 40 6 70-2 118h18c-6-48 6-78-2-118z" fill="url(#l)"/><path d="M92 110l16 8M92 138l16 8" stroke="url(#g)" stroke-width="6"/><path d="M100 80C66 74 58 40 76 18c0 16 6 24 14 28M100 80c34-6 42-40 24-62 0 16-6 24-14 28" fill="none" stroke-width="15"/><path d="M100 80C66 74 58 40 76 18M100 80c34-6 42-40 24-62" stroke="#96582c" stroke-width="8"/><circle cx="100" cy="42" r="19" fill="url(#a)"/><circle cx="93" cy="35" r="6" fill="#fff" stroke="none"/></g>'],
  ring4:[['#ffd06a','#f0561e','#8a1410'],'<ellipse cx="100" cy="118" rx="78" ry="52" fill="url(#g)"/><ellipse cx="100" cy="108" rx="54" ry="30" fill="#3a0c10"/><path d="M46 108a54 30 0 0 0 108 0" stroke="#fff0b0" stroke-width="4"/><path d="M26 126c14 34 134 34 148 0" stroke="#8a4a10" stroke-width="5"/><path d="M100 96c-34-10-38-44-14-72 2 14 8 18 12 20-2-16 6-30 18-38 0 20 30 36 22 66-4 14-18 22-38 24z" fill="url(#a)"/><path d="M101 90c-16-6-18-22-6-34 2 8 8 8 8 0 12 8 20 26-2 34z" fill="#ffeb9a" stroke="none"/><circle cx="100" cy="152" r="16" fill="url(#a)"/><circle cx="48" cy="140" r="9" fill="url(#a)"/><circle cx="152" cy="140" r="9" fill="url(#a)"/><circle cx="95" cy="147" r="5" fill="#fff" stroke="none"/>'],
  drop4:[['#c8f6ff','#2f8af0','#123a9a'],'<path d="M22 16c10 46 40 70 78 72 38-2 68-26 78-72" stroke-width="13"/><path d="M22 16c10 46 40 70 78 72 38-2 68-26 78-72" stroke="url(#g)" stroke-width="6" stroke-dasharray="9 4"/><path d="m100 70 16 18-16 18-16-18z" fill="url(#g)"/><path d="M100 88c22 30 42 46 42 66a42 38 0 0 1-84 0c0-20 20-36 42-66z" fill="url(#g)"/><path d="M100 106c14 20 30 32 30 48a30 28 0 0 1-60 0c0-16 16-28 30-48z" fill="url(#a)"/><path d="M74 156c10-8 18 6 28 0s16-4 26 0c-2 14-14 24-28 24s-24-10-26-24z" fill="#8fe4ff" opacity=".7" stroke="none"/><path d="M88 134c-6 8-8 14-8 20" stroke="#fff" stroke-width="6"/><circle cx="44" cy="62" r="7" fill="url(#a)"/><circle cx="156" cy="62" r="7" fill="url(#a)"/>'],
  crown4:[['#d6f78a','#4aa838','#14582c'],'<path d="M26 132c30 30 118 30 148 0l-4 24c-36 22-104 22-140 0z" fill="url(#g)"/><path d="M34 146c36 20 96 20 132 0" stroke="#8a4a10" stroke-width="4"/><g fill="url(#a)"><path d="M100 128C76 96 80 48 100 14c20 34 24 82 0 114z"/><path d="M78 130C46 112 38 72 46 36c26 20 40 58 32 94z"/><path d="M122 130c32-18 40-58 32-94-26 20-40 58-32 94z"/><path d="M52 134C26 124 14 100 14 74c22 10 38 32 38 60z"/><path d="M148 134c26-10 38-34 38-60-22 10-38 32-38 60z"/></g><path d="M100 34v88M54 58c8 24 16 46 24 66M146 58c-8 24-16 46-24 66M24 90c12 14 20 26 27 42M176 90c-12 14-20 26-27 42" stroke="#e8ffb8" stroke-width="3.500"/><circle cx="100" cy="146" r="13" fill="#ffcf3a"/><circle cx="60" cy="140" r="7" fill="#ff7fb0"/><circle cx="140" cy="140" r="7" fill="#ff7fb0"/>'],
  mask4:[['#e6dcff','#9a86d8','#43307c'],'<path d="M20 66c30-28 130-28 160 0 6 34-6 76-34 78-22 2-30-22-46-22s-24 24-46 22C26 142 14 100 20 66z" fill="url(#s)"/><path d="M100 54c30 0 58 6 74 18 2 30-8 62-30 64-18 0-28-22-44-22z" fill="#5a5090" opacity=".5" stroke="none"/><path d="M42 88c14-12 34-10 44 6-10 14-34 14-44-6zM158 88c-14-12-34-10-44 6 10 14 34 14 44-6z" fill="#150f34"/><path d="M42 88c14-12 34-10 44 6M158 88c-14-12-34-10-44 6" stroke="url(#g)" stroke-width="5"/><path d="M112 10a28 28 0 1 0 14 44 24 24 0 1 1-14-44z" fill="url(#g)"/><path d="M34 66c10-8 24-12 40-14" stroke="#fff" stroke-width="6"/><path d="M22 118c-12 14-12 34-4 54M178 118c12 14 12 34 4 54" stroke="url(#a)" stroke-width="8"/><path d="M100 100l7 12-7 12-7-12z" fill="url(#a)"/>'],
  sword4:[['#9ac0ff','#2f5ad8','#15246c'],'<g transform="rotate(42 100 100)"><path d="M84 26 100 2l16 24-3 100H87z" fill="url(#s)"/><path d="M100 4v122h13l3-100z" fill="#6a7a9c" opacity=".6" stroke="none"/><path d="M95 34h10l-2 84h-6z" fill="url(#a)" stroke-width="2.500"/><path d="M46 118c16 8 30 4 54 4s38 4 54-4c0 16-12 24-30 22H76c-18 2-30-6-30-22z" fill="url(#g)"/><path d="m100 114 13 15-13 15-13-15z" fill="url(#a)"/><path d="M91 144h18v32H91z" fill="url(#a)"/><path d="m91 152 18 8M91 164l18 8" stroke="url(#g)" stroke-width="4"/><circle cx="100" cy="186" r="12" fill="url(#g)"/></g>'],
  shield4:[['#9ac0ff','#2f5ad8','#15246c'],'<path d="M100 10c24 14 52 20 76 18 4 74-18 126-76 162C42 154 20 102 24 28c24 2 52-4 76-18z" fill="url(#g)"/><path d="M100 28c20 11 40 16 60 16 1 60-16 100-60 128-44-28-61-68-60-128 20 0 40-5 60-16z" fill="url(#a)"/><path d="M100 28v144c44-28 61-68 60-128-20 0-40-5-60-16z" fill="#0f1c5c" opacity=".45" stroke="none"/><path d="M92 40h16v36h34v16h-34v62l-8 8-8-8V92H58V76h34z" fill="url(#s)"/><circle cx="100" cy="84" r="13" fill="url(#g)"/><path d="M50 56c12 0 22-2 32-6" stroke="#fff" stroke-width="6" opacity=".8"/>'],
  bell4:[['#ffe9a0','#e0a02c','#8a5010'],'<circle cx="100" cy="24" r="15" stroke-width="15"/><circle cx="100" cy="24" r="15" stroke="url(#g)" stroke-width="7"/><path d="M100 36c40 0 50 34 52 70 1 20 8 30 20 40H28c12-10 19-20 20-40 2-36 12-70 52-70z" fill="url(#a)"/><path d="M128 48c14 14 20 58 24 98h20c-12-10-19-20-20-40-1-26-6-48-24-58z" fill="#7a4410" opacity=".5" stroke="none"/><path d="M50 98h100" stroke="#fff3c4" stroke-width="7"/><path d="M24 146h152l-6 16H30z" fill="url(#g)"/><circle cx="100" cy="172" r="15" fill="url(#g)"/><path d="M72 62c-6 10-8 18-9 28" stroke="#fff" stroke-width="7"/><path d="M100 108l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z" fill="#fff6cf" stroke-width="2.500"/><path d="M20 72C8 92 8 112 12 124M180 72c12 20 12 40 8 52" stroke="#8ff0c8" stroke-width="6"/>'],
  blade5:[['#fff0a0','#ff6a1e','#a01014'],'<g transform="rotate(40 100 100)"><path d="M78 124C64 92 82 78 72 48c14 6 16 14 16 22 0-26 4-50 16-72 4 26 22 40 18 66 8-6 10-14 8-24 18 32 4 52-8 84z" fill="url(#a)"/><path d="M90 122c-6-28 6-46 12-86 10 30 16 56 8 86z" fill="#fff3b0" stroke-width="2.500"/><path d="M100 60v60" stroke="#ff8a2e" stroke-width="4"/><path d="M36 104c14 14 34 16 64 16s50-2 64-16c4 26-14 38-38 36H74c-24 2-42-10-38-36z" fill="url(#g)"/><path d="m100 110 16 18-16 18-16-18z" fill="#e01c24"/><path d="m100 114 8 14-8 6-8-6z" fill="#ffb0a0" stroke="none"/><path d="M90 146h20v30H90z" fill="#3a0c14"/><path d="m90 152 20 8M90 164l20 8" stroke="url(#g)" stroke-width="4"/><path d="m100 172 14 12-14 14-14-14z" fill="url(#g)"/></g>'],
  spear5:[['#d8fbff','#2fa0f0','#12389c'],'<g transform="rotate(38 100 100)"><path d="M94 84h12v112H94z" fill="url(#a)"/><path d="M94 112h12M94 128h12M94 176h12" stroke="url(#g)" stroke-width="6"/><path d="M100 0l14 30-7 44H93l-7-44z" fill="url(#s)"/><path d="M58 18c-2 34 4 54 34 62l-2 18C50 92 36 62 58 18zM142 18c2 34-4 54-34 62l2 18c40-6 54-36 32-80z" fill="url(#s)"/><path d="M58 18c-14 42-4 70 32 80M142 18c14 42 4 70-32 80" stroke="#7a8ab0" stroke-width="3"/><path d="M76 86c14 10 34 10 48 0l-6 22H82z" fill="url(#g)"/><circle cx="100" cy="92" r="13" fill="url(#a)"/><circle cx="96" cy="88" r="4.500" fill="#fff" stroke="none"/></g><path d="M22 150c14-16 30-10 28 4-2 10-14 8-12 0M24 172c22 14 44 4 52-8" stroke="#8fe8ff" stroke-width="7"/>'],
  bow5:[['#e8ff9a','#3fa83c','#125028'],'<path d="M150 18 46 176" stroke="#fff6cf" stroke-width="3.500"/><path d="M150 18c-30-10-54 6-72 26C46 78 30 130 46 176" stroke-width="22"/><path d="M150 18c-30-10-54 6-72 26C46 78 30 130 46 176" stroke="url(#l)" stroke-width="14"/><path d="M136 16c-22-2-42 14-56 32C56 78 44 118 46 160" stroke="#f0c896" stroke-width="3.500"/><g fill="url(#a)"><path d="M150 18c12-14 28-14 36-8-4 14-20 20-36 8z"/><path d="M112 20c-6-14 0-22 8-20 4 10 2 16-8 20z"/><path d="M54 92C36 92 26 82 26 72c14-2 24 6 28 20z"/><path d="M46 176c-14 4-24 12-22 20 14 4 24-6 22-20z"/><path d="M42 138c-16 4-24 0-28-8 10-6 22-4 28 8z"/></g><circle cx="78" cy="58" r="13" fill="url(#g)"/><circle cx="78" cy="58" r="6" fill="#8ff0a0" stroke-width="2.500"/><g transform="rotate(180 110 106)"><path d="M52 58 168 154" stroke-width="11"/><path d="M52 58 168 154" stroke="url(#g)" stroke-width="5"/><path d="m186 170-10-34-18 22z" fill="url(#s)"/><path d="M52 58 34 54l6 16M62 66 46 64l6 14" stroke="#c8ff9a" stroke-width="6"/></g>'],
  crown5:[['#f0e6ff','#8a6ae0','#33206e'],'<path d="M20 60l34 40L74 34l26 52 26-52 20 66 34-40-14 104H34z" fill="url(#g)"/><path d="M126 34l20 66 34-40-14 104h-66V86z" fill="#8a4a10" opacity=".4" stroke="none"/><path d="M34 140h132l-3 26H37z" fill="url(#a)"/><path d="M34 140h132" stroke="#fff3c4" stroke-width="5"/><path d="M116 4a30 30 0 1 0 12 48 25 25 0 1 1-12-48z" fill="url(#s)"/><path d="m100 100 13 16-13 16-13-16z" fill="url(#a)"/><g fill="#dff0ff"><circle cx="20" cy="56" r="9"/><circle cx="180" cy="56" r="9"/><circle cx="62" cy="153" r="7"/><circle cx="100" cy="153" r="9"/><circle cx="138" cy="153" r="7"/></g><path d="m64 108 7 9-7 9-7-9zM136 108l7 9-7 9-7-9z" fill="#c8a8ff"/><path d="M30 80l14 56" stroke="#fff" stroke-width="5" opacity=".8"/>'],
  shield5:[['#8ff0d8','#1c8a86','#0a3448'],'<path d="M100 6c18 16 46 26 82 18-2 14 2 26 8 36-10 60-40 104-90 134C50 164 20 120 10 60c6-10 10-22 8-36 36 8 64-2 82-18z" fill="url(#g)"/><path d="M100 28c18 12 38 18 62 16 0 60-22 96-62 124-40-28-62-64-62-124 24 2 44-4 62-16z" fill="url(#a)"/><g stroke="#063040" stroke-width="3" opacity=".8"><path d="M44 72q14 14 28 0 14 14 28 0 14 14 28 0 14 14 28 0M50 96q12 14 25 0 12 14 25 0 12 14 25 0 12 14 25 0M62 120q9 12 19 0 9 12 19 0 9 12 19 0 9 12 19 0"/></g><path d="M100 52c22 0 40 16 44 40l-20 8 8 14-22 2-10 24-10-24-22-2 8-14-20-8c4-24 22-40 44-40z" fill="url(#g)"/><path d="M62 50 40 22c22 2 38 12 44 30M138 50l22-28c-22 2-38 12-44 30" fill="url(#s)"/><path d="M72 84l20 8-14 6zM128 84l-20 8 14 6z" fill="#ff3a2e"/><path d="M94 112v4M106 112v4" stroke-width="5"/>'],
  boots5:[['#a8ffe6','#22b89a','#0c4c58'],'<path d="M64 20h62l-4 78c4 18 24 24 48 34 10 6 10 20 6 28H60c-4-44 6-90 4-140z" fill="url(#a)"/><path d="M100 20h26l-4 78c4 18 24 24 48 34 10 6 10 20 6 28h-60c-14-40-20-90-16-140z" fill="#0a3c4c" opacity=".4" stroke="none"/><path d="M58 158h120v16H58z" fill="url(#g)"/><path d="M60 16h70v20H62z" fill="url(#g)"/><path d="M66 90l54 6M64 118l66 0" stroke="url(#g)" stroke-width="8"/><path d="M76 70C48 74 22 58 10 28c18 10 30 8 40 4-16 0-24-10-28-20 26 16 54 20 58 48z" fill="#fffdf4"/><path d="M70 66C50 62 36 52 26 38" stroke="#9ac8e0" stroke-width="4"/><path d="M72 88C50 98 30 92 16 78c16 2 28-2 34-8" fill="#e6f6ff"/><circle cx="96" cy="94" r="10" fill="#ffe27a"/><path d="M8 130h34M4 148h42M14 166h30" stroke="#8ff0e0" stroke-width="7"/>'],
  orb6:[['#ffffff','#6ad8ff','#3a1ca8'],'<path d="M100 88C66 60 34 54 4 66c14 6 20 12 24 20-8 0-14 2-20 6 14 4 22 10 28 18-6 2-12 4-16 10 26 8 54 0 80-22zM100 88c34-28 66-34 96-22-14 6-20 12-24 20 8 0 14 2 20 6-14 4-22 10-28 18 6 2 12 4 16 10-26 8-54 0-80-22z" fill="url(#g)"/><circle cx="100" cy="96" r="54" fill="url(#a)"/><path d="M58 80c26-30 62-26 82 4-24-10-40 0-44 16s-22 18-38 2z" fill="#ff9fe0" opacity=".65" stroke="none"/><path d="M144 112c-16 30-54 38-78 14 26 4 34-8 46-18s26-8 32 4z" fill="#ffe27a" opacity=".75" stroke="none"/><path d="m100 70 7 19 20 7-20 7-7 19-7-19-20-7 20-7z" fill="#fff" stroke="none"/><ellipse cx="100" cy="96" rx="88" ry="24" transform="rotate(-20 100 96)" stroke-width="11"/><ellipse cx="100" cy="96" rx="88" ry="24" transform="rotate(-20 100 96)" stroke="url(#g)" stroke-width="5"/><path d="M66 70c6-10 14-16 24-19" stroke="#fff" stroke-width="7"/><path d="M100 6l10 20-10 18-10-18z" fill="#8ff4ff"/><path d="M70 158c18 8 42 8 60 0l14 28c-24 12-64 12-88 0z" fill="url(#g)"/><path d="m100 160 10 11-10 11-10-11z" fill="#c85fe0"/>'],
  kote3:[['#c8d2e2','#5a6a86','#222c40'],'<path d="M62 14h76l-8 100H70z" fill="#2a2c3a"/><path d="M66 18Q100 24 134 18L138 42Q100 48 62 42z" fill="url(#a)"/><path d="M73 31Q100 37 127 31" stroke="#f0e2c0" stroke-width="6.3" stroke-dasharray="6 7"/><path d="M63 39Q100 45 137 39L141 63Q100 69 59 63z" fill="url(#a)"/><path d="M70 52Q100 58 130 52" stroke="#f0e2c0" stroke-width="6.3" stroke-dasharray="6 7"/><path d="M60 60Q100 66 140 60L144 84Q100 90 56 84z" fill="url(#a)"/><path d="M67 73Q100 79 133 73" stroke="#f0e2c0" stroke-width="6.3" stroke-dasharray="6 7"/><path d="M57 81Q100 87 143 81L147 105Q100 111 53 105z" fill="url(#a)"/><path d="M64 94Q100 100 136 94" stroke="#f0e2c0" stroke-width="6.3" stroke-dasharray="6 7"/><path d="M66 112h68l8 26c2 26-8 44-20 52H78c-12-8-22-26-20-52z" fill="url(#a)"/><path d="M62 114h76v14H62z" fill="url(#g)"/><path d="M74 146v40M91 146v44M109 146v44M126 146v40" stroke-width="4"/><path d="M62 150c-16 2-22 16-18 28 8 6 18 2 24-4" fill="url(#a)"/><circle cx="100" cy="64" r="13" fill="url(#g)"/><path d="M72 24c8-4 16-5 24-5" stroke="#fff" stroke-width="5"/>'],
  jin3:[['#ff6a5a','#c21e2a','#5a0a18'],'<path d="M58 22 20 52l12 40 18-10-10 108h120L150 82l18 10 12-40-38-30-42 24z" fill="url(#a)"/><path d="M58 22l24 168M142 22l-24 168" stroke="url(#g)" stroke-width="11"/><path d="M82 20l18 24 18-24 4 60-22 110-22-110z" fill="#2a1420"/><path d="M40 178h120v12H39z" fill="url(#g)"/><circle cx="58" cy="118" r="13" fill="#fff6dc"/><circle cx="142" cy="118" r="13" fill="#fff6dc"/><path d="M74 92h52" stroke="url(#g)" stroke-width="9"/><circle cx="100" cy="92" r="9" fill="url(#g)"/>'],
  hachi3:[['#a8c8ff','#3a62b8','#142454'],'<path d="M150 92c28 14 26 44 46 60-20 6-34-4-42-24 2 22-4 40-20 50-6-28 0-60 8-84z" fill="url(#a)"/><path d="M12 82c50-34 126-34 176 0l-6 40c-46-28-118-28-164 0z" fill="url(#a)"/><path d="M38 68c38-18 86-18 124 0l-5 42c-36-16-78-16-114 0z" fill="url(#s)"/><path d="M100 104 74 34c12 10 20 22 26 40 6-18 14-30 26-40z" fill="url(#g)"/><circle cx="100" cy="86" r="12" fill="#e0384a"/><circle cx="52" cy="84" r="5" fill="url(#g)"/><circle cx="148" cy="84" r="5" fill="url(#g)"/>'],
  waraji3:[['#f6e2a4','#c8a04a','#6a4a1a'],'<g transform="translate(-4 6) rotate(-12 50 90)"><path d="M50 6c28 0 38 26 34 62-2 24-4 44-6 66-2 22-54 22-56 0-2-22-4-42-6-66C12 32 22 6 50 6z" fill="url(#a)"/><path d="M20 44h60M18 62h64M20 80h60M22 98h56M23 116h54M25 134h50" stroke="#7a5420" stroke-width="3"/><path d="M50 30 24 84M50 30l26 54M24 84c16 14 36 14 52 0" stroke="#c8283a" stroke-width="10"/><circle cx="50" cy="30" r="8" fill="url(#g)"/></g><g transform="translate(102 24) rotate(12 50 90)"><path d="M50 6c28 0 38 26 34 62-2 24-4 44-6 66-2 22-54 22-56 0-2-22-4-42-6-66C12 32 22 6 50 6z" fill="url(#a)"/><path d="M20 44h60M18 62h64M20 80h60M22 98h56M23 116h54M25 134h50" stroke="#7a5420" stroke-width="3"/><path d="M50 30 24 84M50 30l26 54M24 84c16 14 36 14 52 0" stroke="#c8283a" stroke-width="10"/><circle cx="50" cy="30" r="8" fill="url(#g)"/></g>'],
  omamori3:[['#8ff0b0','#1e9a5a','#0a4028'],'<path d="M72 30C76 4 124 4 128 30" stroke="#d8283e" stroke-width="9"/><path d="M52 50 74 26h52l22 24v124c0 10-6 16-16 16H68c-10 0-16-6-16-16z" fill="url(#a)"/><path d="M52 50h96" stroke="url(#g)" stroke-width="8"/><path d="M78 70h44v86H78z" fill="#fff6dc"/><path d="M100 80c14 10 14 24 0 34-14-10-14-24 0-34zM84 98c4 12 10 18 16 22 6-4 12-10 16-22M88 138h24M100 122v28" stroke="#1e7a4a" stroke-width="5"/><path d="M76 44c8-16 40-16 48 0-8 12-16 6-24-2-8 8-16 14-24 2z" fill="#e8384a"/><path d="M62 170c12-10 14-10 26 0M112 170c12-10 14-10 26 0" stroke="url(#g)" stroke-width="5"/>'],
  horagai4:[['#fff0d8','#e8a878','#8a3a2a'],'<path d="M22 112C24 60 70 26 118 34c30 4 44 24 58 24 8 20-4 36-18 38 2 40-30 78-76 76-38-2-60-26-60-60z" fill="url(#a)"/><path d="M118 34c-24 30-30 78-8 124M88 34C62 66 58 112 76 170M58 50C40 78 36 110 44 146" stroke="#a8543a" stroke-width="6"/><path d="M156 96c-22 2-46 14-46 40 0 14 10 22 20 22 20-12 28-36 26-62z" fill="#ffb8a0"/><path d="M172 56l20-14 8 26-18 10z" fill="url(#g)"/><path d="M34 138c-14 14-16 36-8 52M50 156c-8 10-10 24-4 36" stroke="#d8283e" stroke-width="9"/><path d="M44 84c10-20 26-30 42-34" stroke="#fff" stroke-width="7"/>'],
  menpo4:[['#ff7a5a','#d01c22','#5a0610'],'<path d="M58 40C48 26 48 10 56 0c4 16 14 26 26 32zM142 40c10-14 10-30 2-40-4 16-14 26-26 32z" fill="#fff0c8"/><path d="M28 60c40-36 104-36 144 0 6 50-12 108-40 130H68C40 168 22 110 28 60z" fill="url(#a)"/><path d="M40 78c18-10 38-4 50 14-14 14-40 12-50-14zM160 78c-18-10-38-4-50 14 14 14 40 12 50-14z" fill="#14060a"/><circle cx="70" cy="88" r="6" fill="#ffd84a"/><circle cx="130" cy="88" r="6" fill="#ffd84a"/><path d="M36 68c20-14 42-8 56 12M164 68c-20-14-42-8-56 12" stroke="url(#g)" stroke-width="10"/><path d="M100 88l16 34c-8 10-24 10-32 0z" fill="url(#a)"/><path d="M58 138c26-14 58-14 84 0-4 24-20 36-42 36s-38-12-42-36z" fill="#1a060a"/><path d="M62 138l10 26 8-28zM138 138l-10 26-8-28z" fill="#fff"/><path d="M86 136h28v9H86zM88 164h24v8H88z" fill="#fff"/><path d="M46 178c12-18 20-18 26 0 10-14 18-14 28 4 10-18 18-18 28-4 6-18 14-18 26 0-8 20-24 22-54 22s-46-2-54-22z" fill="#f4f0e8"/>'],
  hata4:[['#ff7a6a','#c81e2a','#5a0a1a'],'<path d="M34 6h12v192H34z" fill="url(#l)"/><path d="M28 14h140v10H28z" fill="url(#g)"/><circle cx="40" cy="8" r="9" fill="url(#g)"/><path d="M48 26h112c-8 20 8 36 0 56s8 36 0 60c-16-8-30 8-46 0s-40 8-66 0z" fill="url(#a)"/><path d="M48 40h110M48 132c26 8 50-8 66 0s30-8 46 0" stroke="url(#g)" stroke-width="7"/><circle cx="104" cy="86" r="30" fill="#fff6dc"/><path d="M104 82c-16-8-14-22 0-24 14 2 16 16 0 24zM108 90c15-9 26 0 21 13-9 11-22 3-21-13zM100 90c-15-9-26 0-21 13 9 11 22 3 21-13z" fill="url(#g)"/><circle cx="104" cy="87" r="6" fill="#c81e2a"/><path d="M34 168h12v30H34z" fill="#1a1430"/>'],
  yumi4:[['#ffffff','#d8d4e8','#8a84a8'],'<path d="M142 8 142 192" stroke="#fff6dc" stroke-width="4"/><path d="M142 8C84 22 60 60 66 100S84 178 142 192" stroke-width="20"/><path d="M142 8C84 22 60 60 66 100S84 178 142 192" stroke="#3a2030" stroke-width="12"/><path d="M106 26 98 32M74 62l-8 6M66 112l9 0M76 144l-8 4M104 174l-6-6" stroke="url(#g)" stroke-width="12"/><path d="M10 100h170" stroke-width="13"/><path d="M10 100h170" stroke="#f0e2c0" stroke-width="6"/><path d="M4 100l34-15-8 15 8 15z" fill="url(#s)"/><path d="M140 100l18-20h36l-14 20 14 20h-36z" fill="url(#a)"/><path d="M160 84l-8 16 8 16M176 84l-8 16 8 16" stroke="#d8283e" stroke-width="5"/>'],
  tachi5:[['#fff0a0','#ff7a1e','#c01818'],'<path d="M100.8 50L117.9 -0.2L114.6 52.8zM116 53.4L151.1 13.5L127.7 61.2zM128.8 62.3L176.5 38.9L136.6 74zM137.2 75.4L190.2 72.1L140 89.2zM140 90.8L190.2 107.9L137.2 104.6zM136.6 106L176.5 141.1L128.8 117.7zM127.7 118.8L151.1 166.5L116 126.6zM114.6 127.2L117.9 180.2L100.8 130zM99.2 130L82.1 180.2L85.4 127.2zM84 126.6L48.9 166.5L72.3 118.8zM71.2 117.7L23.5 141.1L63.4 106zM62.8 104.6L9.8 107.9L60 90.8zM60 89.2L9.8 72.1L62.8 75.4zM63.4 74L23.5 38.9L71.2 62.3zM72.3 61.2L48.9 13.5L84 53.4zM85.4 52.8L82.1 -0.2L99.2 50z" fill="url(#a)"/><circle cx="100" cy="90" r="50" fill="#ffcf4a"/><g transform="rotate(38 100 100)"><path d="M91 128C88 86 92 40 118 2c4 40 2 84-9 126z" fill="url(#s)"/><path d="M100 126C98 88 102 44 117 10" stroke="#fff" stroke-width="4"/><ellipse cx="100" cy="132" rx="27" ry="9" fill="url(#g)"/><path d="M91 139h18l-2 56H93z" fill="#16141e"/><path d="m92 148 16 12-15 12 15 12M108 148l-16 12 15 12-14 12" stroke="#ff5a2a" stroke-width="4"/><path d="M90 192h20v8H90z" fill="url(#g)"/></g><path d="M34 178c8-14 16-10 14 0M150 30c10-10 18-2 12 6" stroke="#fff0a0" stroke-width="5"/>'],
  yoroi5:[['#8fe8ff','#2a7ad8','#10286a'],'<path d="M66 18h68l14 26 38 10-6 50-34-14 10 98H44l10-98-34 14-6-50 38-10z" fill="#12183a"/><path d="M12 52l40 -8 -2 20 -40 8z" fill="url(#a)"/><path d="M10 69l40 -8 -2 20 -40 8z" fill="url(#a)"/><path d="M8 86l40 -8 -2 20 -40 8z" fill="url(#a)"/><path d="M148 44l40 8 2 20-40-8z" fill="url(#a)"/><path d="M150 61l40 8 2 20-40-8z" fill="url(#a)"/><path d="M152 78l40 8 2 20-40-8z" fill="url(#a)"/><path d="M62 58Q100 66 138 58L142 78Q100 86 58 78z" fill="url(#a)"/><path d="M69 68.5Q100 76.5 131 68.5" stroke="#f0fbff" stroke-width="5.1" stroke-dasharray="6 7"/><path d="M59 75Q100 83 141 75L145 95Q100 103 55 95z" fill="url(#a)"/><path d="M66 85.5Q100 93.5 134 85.5" stroke="#f0fbff" stroke-width="5.1" stroke-dasharray="6 7"/><path d="M56 92Q100 100 144 92L148 112Q100 120 52 112z" fill="url(#a)"/><path d="M63 102.5Q100 110.5 137 102.5" stroke="#f0fbff" stroke-width="5.1" stroke-dasharray="6 7"/><path d="M56 118Q100 126 144 118L148 138Q100 146 52 138z" fill="url(#a)"/><path d="M63 128.5Q100 136.5 137 128.5" stroke="#8ff4ff" stroke-width="5.1" stroke-dasharray="6 7"/><path d="M53 135Q100 143 147 135L151 155Q100 163 49 155z" fill="url(#a)"/><path d="M60 145.5Q100 153.5 140 145.5" stroke="#8ff4ff" stroke-width="5.1" stroke-dasharray="6 7"/><path d="M50 152Q100 160 150 152L154 172Q100 180 46 172z" fill="url(#a)"/><path d="M57 162.5Q100 170.5 143 162.5" stroke="#8ff4ff" stroke-width="5.1" stroke-dasharray="6 7"/><path d="M47 169Q100 177 153 169L157 189Q100 197 43 189z" fill="url(#a)"/><path d="M54 179.5Q100 187.5 146 179.5" stroke="#8ff4ff" stroke-width="5.1" stroke-dasharray="6 7"/><path d="M54 110h92v14H54z" fill="url(#g)"/><path d="M74 22c8 14 44 14 52 0l8 34H66z" fill="url(#s)"/><path d="M72 88c10-22 44-24 54-8 6 12-8 22-18 14M72 88c-6 10 4 20 14 14" stroke="url(#g)" stroke-width="8"/><circle cx="124" cy="78" r="5" fill="#ff5a4a"/>'],
  yari5:[['#e8ff9a','#4ab03a','#14522a'],'<path d="M26 200C30 150 20 90 36 20M172 200c-6-50 6-100-6-170" stroke-width="20"/><path d="M26 200C30 150 20 90 36 20M172 200c-6-50 6-100-6-170" stroke="#5ab84a" stroke-width="12"/><path d="M22 150h12M24 92h13M164 140h14M162 84h14" stroke="#d8ff9a" stroke-width="5"/><g transform="rotate(36 100 100)"><path d="M94 84h12v114H94z" fill="#2a1418"/><path d="M94 120h12M94 136h12M94 180h12" stroke="url(#g)" stroke-width="6"/><path d="M100-8l13 34-6 46H93l-6-46z" fill="url(#s)"/><path d="M92 62C70 60 50 52 38 34c26 2 44 8 56 14zM108 62c22-2 42-10 54-28-26 2-44 8-56 14z" fill="url(#s)"/><path d="M100 0v68" stroke="#7a8ab0" stroke-width="3"/><path d="M84 70h32l-6 18H90z" fill="url(#g)"/><path d="M90 88c-10 14-10 26-4 38 6-10 8-20 8-34z" fill="url(#a)"/></g>'],
  kasa5:[['#5a6070','#23252e','#0a0a10'],'<g transform="rotate(-18 100 80)"><path d="M96 20h8v176h-8z" fill="#e8d8b0"/><path d="M4 96C10 48 56 18 100 14c44 4 90 34 96 82-14-10-22-10-32 0-12-10-22-10-32 0-12-10-22-10-32 0-10-10-20-10-32 0-10-10-20-10-32 0-10-10-18-10-32 0z" fill="url(#a)"/><path d="M100 14 36 96M100 14 68 96M100 14v82M100 14l32 82M100 14l64 82" stroke="#f0e2c0" stroke-width="3"/><path d="M96 0h8v18h-8z" fill="url(#g)"/><path d="M12 82c14-34 48-56 88-58" stroke="#d8283e" stroke-width="6"/></g><g transform="translate(14 32) rotate(52 100 100) scale(.92)"><path d="M91 128C88 86 92 40 118 2c4 40 2 84-9 126z" fill="url(#s)"/><path d="M100 126C98 88 102 44 117 10" stroke="#fff" stroke-width="4"/><ellipse cx="100" cy="132" rx="27" ry="9" fill="url(#g)"/><path d="M91 139h18l-2 56H93z" fill="#16141e"/><path d="m92 148 16 12-15 12 15 12M108 148l-16 12 15 12-14 12" stroke="#ffcf5a" stroke-width="4"/><path d="M90 192h20v8H90z" fill="url(#g)"/></g><path d="M40 118 30 142h10l-8 24M168 20l-10 22h10l-6 20" stroke="#ffd84a" stroke-width="5"/>'],
  /* クリスマスの装備 */
  tebuk3:[['#e8f2ff','#6a90c8','#1c3060'],'<path d="M58 180c-6-30-14-52-16-82-2-20 12-26 20-12l6 12-2-58c0-16 22-16 24 0 2-20 24-20 26 0 4-18 24-14 24 4 6-14 22-8 22 6 0 48-6 86-16 130z" fill="url(#a)"/><path d="M90 48l2 50M116 44v52M140 50l-2 46" stroke="#1c3060" stroke-width="5"/><path d="M46 150c30 12 78 12 108 0l6 34c-40 14-82 14-120 0z" fill="#eef2f8"/><path d="M58 142c26 8 62 8 88 0" stroke="url(#g)" stroke-width="7"/><path d="M104 104l5 11 12 2-9 8 3 12-11-6-11 6 3-12-9-8 12-2z" fill="url(#s)"/>'],
  eri3:[['#fbfcff','#c8d4ea','#7488b0'],'<path d="M100 34c50 0 78 22 74 46-6 30-42 44-76 44S30 110 26 80c-4-24 26-46 74-46z" fill="url(#a)"/><path d="M100 52c32 0 50 12 46 24-6 14-26 20-48 20s-42-8-44-22c-2-12 14-22 46-22z" fill="#1c2440"/><path d="M58 112c-20 24-24 50-12 78 8-8 12-10 20-10 4 8 8 8 16 6-6-24-2-44 12-60z" fill="url(#a)"/><path d="M46 190c-8-18-8-30-4-44 8 6 24 8 34 4-4 12-2 24 6 36-8 2-12 2-16-6-8 0-12 2-20 10z" fill="#5a6a90"/><path d="M80 100l16 22 22-4 6-22z" fill="url(#g)"/><circle cx="104" cy="106" r="9" fill="#d8283a"/><path d="M40 70c-4 14 8 28 24 36M160 74c0 14-10 24-24 32" stroke="#8a9cc0" stroke-width="4"/>'],
  tama3:[['#ff9a8a','#b01830','#38040f'],'<path d="M100 22c-10 0-12-16 0-16s10 16 0 16z" stroke="url(#g)" stroke-width="6"/><path d="M82 24h36v20H82z" fill="url(#g)"/><circle cx="100" cy="112" r="72" fill="url(#a)"/><path d="M29 100c40 22 102 22 142 0l1 22c-42 22-102 22-144 0z" fill="url(#g)"/><path d="M100 96l6 14 15 1-11 10 4 15-14-8-14 8 4-15-11-10 15-1z" fill="#eaf6ff"/><path d="M48 80c8-16 20-24 36-28" stroke="#ffe0d8" stroke-width="7" opacity=".7"/><path d="M60 158c24 14 56 14 80 0" stroke="url(#g)" stroke-width="5"/>'],
  rosok3:[['#fff4d8','#e0cc9a','#8a7040'],'<path d="M60 176h80l10 16H50z" fill="url(#g)"/><path d="M92 120h16v60H92z" fill="url(#g)"/><path d="M36 92c0 40 128 40 128 0" stroke="url(#g)" stroke-width="10"/><path d="M26 82h24v14H26zM150 82h24v14h-24zM88 104h24v18H88z" fill="url(#g)"/><path d="M30 44h16v40H30zM154 44h16v40h-16zM90 54h20v52H90z" fill="url(#a)"/><path d="M38 10c12 14 12 32 0 34-12-2-12-20 0-34zM162 10c12 14 12 32 0 34-12-2-12-20 0-34zM100 8c16 18 16 42 0 46-16-4-16-28 0-46z" fill="#ff9a2a"/><path d="M38 26c5 6 5 15 0 16-5-1-5-10 0-16zM162 26c5 6 5 15 0 16-5-1-5-10 0-16zM100 28c7 9 7 21 0 23-7-2-7-14 0-23z" fill="#fff0b0"/><path d="M76 134c14-14 34-14 48 0-14 12-34 12-48 0z" fill="#1f7a4a"/><circle cx="100" cy="134" r="7" fill="#d8283a"/>'],
  suzu3:[['#ffffff','#b4c4e0','#54658c'],'<path d="M24 62c30 40 122 40 152 0" stroke="url(#l)" stroke-width="13"/><path d="M24 62c30 40 122 40 152 0" stroke="url(#g)" stroke-width="3"/><circle cx="50" cy="108" r="26" fill="url(#s)"/><circle cx="150" cy="108" r="26" fill="url(#s)"/><circle cx="100" cy="132" r="36" fill="url(#s)"/><path d="M26 112h48M126 112h48M66 138h68" stroke="#1c2440" stroke-width="6"/><circle cx="50" cy="112" r="5" fill="#1c2440"/><circle cx="150" cy="112" r="5" fill="#1c2440"/><circle cx="100" cy="146" r="8" fill="#1c2440"/><path d="M42 78h16v10H42zM142 78h16v10h-16zM89 90h22v12H89z" fill="url(#g)"/><path d="M100 60c-16-18-34-14-34-2s20 14 34 2c14 12 34 10 34-2s-18-16-34 2z" fill="#b81c30"/>'],
  rease4:[['#8fe0a0','#1f7a4a','#06281a'],'<circle cx="100" cy="100" r="66" stroke="#1a5a38" stroke-width="32"/><path d="M100 14l16 26-16 14-16-14zM161 39l-8 30-21-2-2-21zM186 100l-26 16-14-16 14-16zM161 161l-30-8 2-21 21-2zM100 186l-16-26 16-14 16 14zM39 161l8-30 21 2 2 21zM14 100l26-16 14 16-14 16zM39 39l30 8-2 21-21 2z" fill="url(#a)"/><path d="M134 24l-4 26-18-2zM176 66l-26 4-2-20zM176 134l-22-14 12-16zM134 176l-22-14 18-12zM66 176l4-26 18 2zM24 134l26-4 2 20zM24 66l22 14-12 16zM66 24l22 14-18 12z" fill="#2f9a5a"/><circle cx="122" cy="46" r="9" fill="#d8283a"/><circle cx="154" cy="122" r="9" fill="#d8283a"/><circle cx="78" cy="154" r="9" fill="#d8283a"/><circle cx="46" cy="78" r="9" fill="#d8283a"/><path d="M100 152c-20-20-44-14-44 0s24 18 44 0c20 18 44 14 44 0s-24-20-44 0z" fill="url(#g)"/><path d="M96 154l-16 38 14-6 6 10 6-10 14 6-16-38z" fill="url(#g)"/><circle cx="100" cy="154" r="10" fill="#b81c30"/>'],
  fukuro4:[['#e05a5a','#9a1a2c','#30060e'],'<path d="M70 62C22 92 10 150 34 178c30 18 104 18 134 0 22-30 8-88-38-116z" fill="url(#a)"/><path d="M62 28c14 14 22 14 38 6 16 8 26 8 40-4l-8 36H70z" fill="#eef2f8"/><path d="M62 62c24 10 52 10 76 0" stroke="url(#g)" stroke-width="11"/><path d="M134 66c14 10 18 26 14 40" stroke="url(#g)" stroke-width="6"/><circle cx="148" cy="110" r="8" fill="url(#g)"/><path d="M100 96l9 22 24 2-18 16 6 24-21-13-21 13 6-24-18-16 24-2z" fill="url(#g)"/><path d="M62 88c-14 20-22 42-20 66M142 90c8 14 14 26 18 44" stroke="#5a0c1c" stroke-width="5"/>'],
  tuno4:[['#e8d0a0','#94703c','#3c2810'],'<path d="M92 150C70 130 60 112 62 90 46 88 30 72 26 44c12 16 22 24 36 26-4-22-2-38 8-56 0 20 4 36 14 48-2 24 4 44 22 66z" fill="url(#a)"/><path d="M108 150c22-20 32-38 30-60 16-2 32-18 36-46-12 16-22 24-36 26 4-22 2-38-8-56 0 20-4 36-14 48 2 24-4 44-22 66z" fill="url(#a)"/><path d="M52 138c30 20 66 20 96 0l6 30c-32 22-76 22-108 0z" fill="url(#g)"/><path d="M100 136l14 18-14 22-14-22z" fill="#6ac8ff"/><path d="M60 150c-22-14-38-6-40 8 16 10 32 8 40-8zM140 150c22-14 38-6 40 8-16 10-32 8-40-8z" fill="#1f7a4a"/><circle cx="62" cy="152" r="7" fill="#d8283a"/><circle cx="138" cy="152" r="7" fill="#d8283a"/>'],
  turara4:[['#f0fcff','#6ac0ff','#1c4ac0'],'<path d="M34 188l74-102 12 8-70 102z" fill="url(#s)"/><path d="M56 154l12 9M76 128l12 9" stroke="url(#g)" stroke-width="7"/><path d="M98 96c-26-10-34-40-16-60 0 20 10 28 24 34zM118 108c14 24 46 26 62 6-20 4-30-4-38-16z" fill="url(#g)"/><path d="M146 6l16 40-24 50-24-14-2-36z" fill="url(#a)"/><path d="M146 6l-10 44 2 46-24-14-2-36z" fill="#b8e8ff"/><path d="M104 28l8 22-8 18-12-8-2-14zM178 62l-6 24-20 14-6-14 10-18z" fill="url(#a)"/><path d="M126 20l-4 14M176 30l-8 6" stroke="#ffffff" stroke-width="4"/>'],
  ono5:[['#e8f8ff','#4aa0f0','#12307a'],'<path d="M92 24h16v170H92z" fill="url(#l)"/><path d="M90 150h20M90 164h20M90 178h20" stroke="url(#g)" stroke-width="5"/><path d="M106 38c26 4 46-6 62-26 26 34 26 84 0 116-14-20-34-30-62-26z" fill="url(#s)"/><path d="M94 38C68 42 48 32 32 12 6 46 6 96 32 128c14-20 34-30 62-26z" fill="url(#s)"/><path d="M168 12c26 34 26 84 0 116-4-6-8-10-12-14 18-26 18-62 0-90zM32 12C6 46 6 96 32 128c4-6 8-10 12-14-18-26-18-62 0-90z" fill="url(#a)"/><path d="M84 28h32v84H84z" fill="url(#g)"/><path d="M100 46l12 24-12 24-12-24z" fill="#5ab8ff"/><path d="M100 2l12 26H88z" fill="url(#a)"/><path d="M132 52l8 18-8 18M68 52l-8 18 8 18" stroke="#3a78d0" stroke-width="5"/>'],
  ken5:[['#fff0b0','#ff9a2a','#b02a08'],'<g transform="rotate(38 100 100)"><path d="M100 -18l15 30-5 104H90L85 12z" fill="url(#s)"/><path d="M100 0l6 18-3 92h-6l-3-92z" fill="#ffb84a"/><path d="M54 104c16 6 30 2 46 2s30 4 46-2l8 14c-18 10-38 8-54 8s-36 2-54-8z" fill="url(#g)"/><path d="M100 98l14 17-14 17-14-17z" fill="#e2361c"/><path d="M92 128h16v46H92z" fill="#8a1a24"/><path d="M92 138l16 8M92 152l16 8" stroke="url(#g)" stroke-width="5"/><circle cx="100" cy="184" r="13" fill="url(#g)"/></g><path d="M150 14c14 18 22 36 12 56 14-4 18-12 20-22 8 28-6 50-30 56 10-18 6-30-4-42-2 10-6 14-12 18 0-24 14-40 14-66z" fill="#ff8a2a"/><path d="M154 54c8 12 8 24 0 36" stroke="#fff0b0" stroke-width="6"/>'],
  koromo5:[['#5ab88a','#145a40','#04241a'],'<path d="M70 26c-28 24-52 88-58 152 24 14 50 4 60 12 18 8 38 8 56 0 10-8 36 2 60-12C182 114 158 50 130 26z" fill="url(#a)"/><path d="M100 60L78 188M100 60l22 128" stroke="#04241a" stroke-width="5"/><path d="M84 70c-4 50-8 84-14 118M116 70c4 50 8 84 14 118" stroke="url(#g)" stroke-width="5"/><path d="M12 178c24 14 50 4 60 12 18 8 38 8 56 0 10-8 36 2 60-12" stroke="url(#g)" stroke-width="8"/><path d="M56 24c-20 12-22 34-4 44 14 8 34 0 48-12 14 12 34 20 48 12 18-10 16-32-4-44-14 14-30 18-44 18S70 38 56 24z" fill="#eef2f8"/><path d="M100 50l12 14-12 18-12-18z" fill="url(#g)"/><path d="M40 110l8 14-10 12M160 110l-8 14 10 12" stroke="url(#g)" stroke-width="5"/><circle cx="100" cy="64" r="6" fill="#d8283a"/>'],
  hosi5:[['#fffbe0','#ffd45a','#c07a10'],'<circle cx="100" cy="100" r="66" stroke="url(#g)" stroke-width="6"/><circle cx="100" cy="100" r="54" stroke="url(#s)" stroke-width="3"/><path d="M100 0l18 76 30-24-24 30 76 18-76 18 24 30-30-24-18 76-18-76-30 24 24-30L0 100l76-18-24-30 30 24z" fill="url(#g)"/><path d="M100 0l18 76-18 24zM200 100l-76 18-24-18zM100 200l-18-76 18-24zM0 100l76-18 24 18z" fill="#ffe9a0"/><path d="M100 62l14 24 24 14-24 14-14 24-14-24-24-14 24-14z" fill="#8fe0ff"/><circle cx="100" cy="100" r="9" fill="#ffffff"/><circle cx="100" cy="34" r="0" fill="#fff"/><path d="M147 53l7 7-7 7-7-7zM53 53l7 7-7 7-7-7zM147 133l7 7-7 7-7-7zM53 133l7 7-7 7-7-7z" fill="#d8283a"/>'],
  kan6:[['#c8ffd8','#2fae7a','#063a2c'],'<path d="M20 78l24 34 14-52 24 44 18-78 18 78 24-44 14 52 24-34-12 86c-40 18-96 18-136 0z" fill="url(#g)"/><path d="M32 146c42 16 94 16 136 0l-3 20c-42 16-88 16-130 0z" fill="#145a40"/><path d="M32 146c42 16 94 16 136 0M35 166c42 16 88 16 130 0" stroke="url(#g)" stroke-width="5"/><path d="M100 0l8 20 21 2-16 14 5 21-18-11-18 11 5-21-16-14 21-2z" fill="#fff0a0"/><path d="M58 60c-14-8-14-22-2-32 10 10 12 22 2 32zM142 60c14-8 14-22 2-32-10 10-12 22-2 32zM20 78C6 74 2 62 8 50c12 6 16 16 12 28zM180 78c14-4 18-16 12-28-12 6-16 16-12 28z" fill="url(#a)"/><path d="M100 88l13 20-13 22-13-22z" fill="#7ae0ff"/><path d="M58 106l8 13-8 14-8-14zM142 106l8 13-8 14-8-14z" fill="#e23a4a"/><circle cx="66" cy="160" r="7" fill="#ffd45a"/><circle cx="100" cy="165" r="8" fill="#e23a4a"/><circle cx="134" cy="160" r="7" fill="#ffd45a"/>'],
  senjin6:[['#ffffff','#a87af8','#3a1a98'],'<g transform="rotate(-112 100 112)"><path d="M100 6l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 18v52" stroke="#6fe8ff" stroke-width="5"/><path d="M90 74h20v7H90z" fill="url(#g)"/></g><g transform="rotate(-84 100 112)"><path d="M100 2l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 14v52" stroke="#a86aff" stroke-width="5"/><path d="M90 70h20v7H90z" fill="url(#g)"/></g><g transform="rotate(-56 100 112)"><path d="M100 -2l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 10v52" stroke="#6fe8ff" stroke-width="5"/><path d="M90 66h20v7H90z" fill="url(#g)"/></g><g transform="rotate(-28 100 112)"><path d="M100 -4l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 8v52" stroke="#a86aff" stroke-width="5"/><path d="M90 64h20v7H90z" fill="url(#g)"/></g><g transform="rotate(28 100 112)"><path d="M100 -4l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 8v52" stroke="#a86aff" stroke-width="5"/><path d="M90 64h20v7H90z" fill="url(#g)"/></g><g transform="rotate(56 100 112)"><path d="M100 -2l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 10v52" stroke="#6fe8ff" stroke-width="5"/><path d="M90 66h20v7H90z" fill="url(#g)"/></g><g transform="rotate(84 100 112)"><path d="M100 2l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 14v52" stroke="#a86aff" stroke-width="5"/><path d="M90 70h20v7H90z" fill="url(#g)"/></g><g transform="rotate(112 100 112)"><path d="M100 6l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 18v52" stroke="#6fe8ff" stroke-width="5"/><path d="M90 74h20v7H90z" fill="url(#g)"/></g><g transform="rotate(0 100 112)"><path d="M100 -8l9 26-4 44h-10l-4-44z" fill="url(#s)"/><path d="M100 4v52" stroke="#6fe8ff" stroke-width="5"/><path d="M90 60h20v7H90z" fill="url(#g)"/></g><circle cx="100" cy="112" r="42" fill="url(#g)"/><circle cx="100" cy="112" r="31" fill="#1a0c3a"/><path d="M62 88C48 66 52 44 66 34c0 22 8 34 22 44zM138 88c14-22 10-44-4-54 0 22-8 34-22 44z" fill="#16102a"/><path d="M80 106c8-6 16-2 18 8-8 4-16 2-18-8zM120 106c-8-6-16-2-18 8 8 4 16 2 18-8z" fill="#8ff4ff" stroke="none"/><path d="M82 128h36l-6 12-6-8-6 10-6-10-6 8z" fill="#fff" stroke-width="2.5"/><path d="M34 176 22 200M166 176l12 24M100 160v40" stroke="#b48cff" stroke-width="6"/><path d="M48 150 30 160h14l-14 18M152 150l18 10h-14l14 18" stroke="#8ff4ff" stroke-width="5"/>']};
const gearPics={};
/* いつもは pic/ の立体の絵。読めない時だけ、下の線の絵にもどす */
const gearPic=id=>PICS['#'+id]||gearSvg(id);
function gearSvg(id){return gearPics[id]||=(()=>{const[[a,b,c],d]=GA[id],gr=(n,l)=>`<linearGradient id="${n}" x1="0" y1="0" x2="1" y2="1">${l.map(([o,q])=>`<stop offset="${o}" stop-color="${q}"/>`).join('')}</linearGradient>`;
  return'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="-6 -6 212 212" fill="none" stroke="#1a1430" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"><defs>${gr('a',[[0,a],[.5,b],[1,c]])}${gr('g',[[0,'#fff6cf'],[.42,'#f2c550'],[.6,'#c98a26'],[1,'#8a5410']])}${gr('s',[[0,'#ffffff'],[.45,'#d3def0'],[1,'#7f90b4']])}${gr('l',[[0,'#d9a06a'],[1,'#6a3a1c']])}</defs>${d}</svg>`)})()}
/* 3Dの場面で使う絵 */
const gearTexs={};
function gearTex(id){if(gearTexs[id])return gearTexs[id];const c=document.createElement('canvas');c.width=c.height=256;const t=new T.CanvasTexture(c),im=new Image();t.colorSpace=T.SRGBColorSpace;im.onload=()=>{c.getContext('2d').drawImage(im,0,0,256,256);t.needsUpdate=true};im.onerror=()=>{im.onerror=null;im.src=gearSvg(id)};im.src=gearPic(id);return gearTexs[id]=t}
addEventListener('error',e=>{const m=e.target?.tagName==='IMG'&&/pic\/g-(\w+)\.webp/.exec(e.target.src);if(!m||e.target.dataset.x)return;e.target.dataset.x=1;const id=m[1];if(GA[id])e.target.src=gearSvg(id);else if(ART[id])e.target.src='data:image/svg+xml,'+encodeURIComponent(artSvg(id).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'))},true);
/* 対戦や「なかま」で、キャラの横に浮かべる */
function gearFloat(id,top){const m=new T.Sprite(new T.SpriteMaterial({map:gearTex(id),transparent:true,depthWrite:false}));m.scale.setScalar(GEARS[id].r>=5?.72:.6);m.position.set(-.78,top*.72,-.1);m.userData.float=top*.72;return m}
/* ---------- 3種類のガシャで共通の部品 ---------- */
const KINDS=['char','move','gear','rep','smk','mv2','gr2','bus','mv3','gr3','xmc','xmm','xmg'];
const defOf=p=>p.k==='char'?CHARS[p.id]:p.k==='move'?MOVES[p.id]:GEARS[p.id],picOf=p=>p.k==='char'?PICS[lookOf(p.id)]:p.k==='move'?iconOf(p.id):gearPic(p.id);
const ownOf=p=>p.k==='char'?S.chars[p.id]?.n:p.k==='move'?S.moves[p.id]:S.gear?.[p.id];
/* まだ持っていない幻の、影にする前の絵 */
const shadeCls=p=>'shade';
const shadeOf=p=>p.k==='char'?PICS[p.id]:p.k==='move'?glyphOf(p.id):gearPic(p.id);
/* ---------- 装備 ----------  1体に1個。1個の装備は、1体だけがつけられる */
const wearer=g=>Object.keys(S.chars).find(k=>S.chars[k].gear===g);
const gearStat=(id,lv=1,gl=1)=>[['hp','体力'],['atk','こうげき'],['def','まもり'],['spd','素早さ']].filter(([k])=>GEARS[id][k]).map(([k,n])=>`${n}+${Math.round(gearUp(id,k,lv,gl)*10)/10}%`).join(' ');
const onlyEl=id=>GEARS[id].el?`<b class="only" style="--c:${TYPES[GEARS[id].el].color}">${TYPES[GEARS[id].el].name}属性だけ</b>`:'';
const gearName=id=>GEARS[id].name+(S.gear[id]>1?` +${S.gear[id]-1}`:'');
function wear(c,g){if(g){const w=wearer(g);if(w)S.chars[w].gear=null}S.chars[c].gear=g||null;save()}
/* 装備をえらぶ画面。上=いまの装備、中=小さい絵の一覧(ここだけ動く)、下=選んだ装備の説明と「つける」 */
let gLv=false,gPick=null,gEl='',gRare=0,gSort=0;
/* つけたら強さがどう変わるか */
const gearDiff=(c,id)=>{const a=statsAt(c),b=statsAt(c,undefined,id);return`<span class="gdf">${STATS.map(([t],i)=>`<span>${t}<b class="${b[i]>a[i]?'up':b[i]<a[i]?'dn':''}">${a[i]}▶${b[i]}</b></span>`).join('')}</span>`};
const GSORT=[['レア度',id=>GEARS[id].r*10+(GEARS[id].t||0)],['体力',id=>gearUp(id,'hp',S.gear[id],glOf(id))],['こうげき',id=>gearUp(id,'atk',S.gear[id],glOf(id))],['まもり',id=>gearUp(id,'def',S.gear[id],glOf(id))]];
const gearTr=q=>q.tr?`<small class="tr">特性「${q.tr.name}」${q.tr.note}</small>`:'';
const gearReset=()=>{gPick=null;gEl='';gRare=0;gLv=false};
function gearBox(msg='',keep){const el=$('gwg'),c=S.sel,cur=S.chars[c].gear,own=Object.keys(S.gear||{}).filter(g=>GEARS[g]),y=el.querySelector('.gg')?.scrollTop||0;if(!keep)gearReset();if(!gPick&&cur&&!gLv){gPick=cur;gLv=true}
  const v=GSORT[gSort][1],l=own.filter(g=>(!gEl||(gEl==='any'?!GEARS[g].el:GEARS[g].el===gEl))&&(!gRare||GEARS[g].r===gRare)).sort((a,b)=>(b===cur)-(a===cur)||canWear(b,c)-canWear(a,c)||v(b)-v(a)||GEARS[b].r-GEARS[a].r),chip=(k,t,on,col)=>`<button data-v="${k}" aria-pressed="${on}" ${col?`style="--c:${col}"`:''}>${t}</button>`,rs=[...new Set(own.map(g=>GEARS[g].r))].sort((a,b)=>b-a);
  const q=gPick&&GEARS[gPick],ok=q&&canWear(gPick,c),w=q&&wearer(gPick),on=q&&gPick===cur;let gl;
  el.classList.toggle('open',!!q);el.innerHTML=`${gearNow(c,1)}
   ${own.length?`<div class="gfil"><div>${chip('','全部',!gEl)}${Object.keys(TYPES).map(k=>chip(k,TYPES[k].name,gEl===k,TYPES[k].color)).join('')}${chip('any','共通',gEl==='any')}</div><div>${chip(0,'全部',!gRare)}${rs.map(r=>chip(r,r===6?'幻':'★'+r,gRare===r)).join('')}<button id="gsort">${GSORT[gSort][0]}順</button></div></div>
   <div class="gg">${l.map(g=>{const q=GEARS[g],u=wearer(g);return`<button data-g="${g}" class="r${q.r}${canWear(g,c)?'':' ng'}${g===gPick?' sel':''}" aria-label="${gearName(g)}"><img alt="" src="${gearPic(g)}">${q.el?`<i style="--c:${TYPES[q.el].color}">${TYPES[q.el].name}</i>`:''}${S.gear[g]>1?`<b>+${S.gear[g]-1}</b>`:''}${glOf(g)>1?`<s>${glOf(g)}</s>`:''}${u?`<em>${g===cur?'装備中':`<img alt="" src="${PICS[lookOf(u)]}">`}</em>`:''}</button>`}).join('')||'<p class="note">ここに出せる装備がありません。しぼりこみを「全部」にもどしてください。</p>'}</div>
   <div class="gd">${q?`<p><b>${gearName(gPick)}</b> <span class="stars">${stars(q.r)}</span>${onlyEl(gPick)}${evTag(q)}<small>レベル${glOf(gPick)}${glOf(gPick)>=MAX_GEAR?' MAX':''}　${gearStat(gPick,S.gear[gPick],glOf(gPick))}</small>${gearTr(q)}${ok&&!on?gearDiff(c,gPick):''}${!ok?`<small class="why">${nameOf(c)}は${TYPES[CHARS[c].type].name}属性なので、つけられません</small>`:w&&!on?`<small class="why">いまは${nameOf(w)}がつけています</small>`:''}</p>${msg?`<p class="fmsg" role="status">${msg}</p>`:''}<div class="two"><button class="${on?'':'main '}wide" id="gwear" ${ok?'':'disabled'}>${on?'はずす':w?'こちらにつける':'つける'}</button>${upBtn('glup',gl=glOf(gPick),MAX_GEAR,'ore')}</div>`:`<p class="fmsg" role="status">${msg||'絵を押すと、説明が出ます。'}</p>`}</div>`:'<p class="note">まだ装備がありません。「ガシャ」の「装備」で手に入ります。</p><button class="main wide" id="gogs">装備ガシャへ</button>'}`;if($('glup'))$('glup').onclick=()=>gearLevelUp(gPick);
  const G=el.querySelector('.gg'),re=(t,top)=>{gearBox(t,1);const n=el.querySelector('.gg');if(top&&n)n.scrollTop=0},off=()=>{wear(c,null);se('back');gPick=null;gLv=true;growBox('装備をはずした。')};if(G&&keep){G.scrollTop=y;const p=G.querySelector('.sel');if(p){const a=p.offsetTop-G.offsetTop;if(a<G.scrollTop)G.scrollTop=a-4;else if(a+p.offsetHeight>G.scrollTop+G.clientHeight)G.scrollTop=a+p.offsetHeight-G.clientHeight+4}}
  G?.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{se('tap');gPick=gPick===b.dataset.g?null:b.dataset.g;re()});
  if(own.length){const[f1,f2]=el.querySelector('.gfil').children;f1.querySelectorAll('button').forEach(b=>b.onclick=()=>{se('tap');gEl=b.dataset.v;gPick=null;re('',1)});f2.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{se('tap');gRare=+b.dataset.v;gPick=null;re('',1)});$('gsort').onclick=()=>{se('tap');gSort=(gSort+1)%GSORT.length;gPick=null;re('',1)}}
  if(q)$('gwear').onclick=()=>{if(on)return off();const g=gPick;wear(c,g);se('join');growBox(`${gearName(g)}をつけた！`)};el.querySelector('[data-off]')?.addEventListener('click',off);
  if($('gogs'))$('gogs').onclick=()=>{se('ok');kind='gear';openGacha()}}
/* ---------- 閉じるボタン ----------
   どの画面でも右上の×で、スクロールしなくても閉じられる。もとの「とじる」「もどる」と同じ動きをする */
const CLOSES=['gclose','cclose','clx','cno','fback','dclose','oclose','lclose'];
function addX(box){const b=CLOSES.map(i=>box.querySelector('#'+i)).find(Boolean),host=box.id==='daily'?box.firstElementChild:box;if(!b||!host||host.querySelector(':scope>.x'))return;const x=document.createElement('button');x.className='x';x.setAttribute('aria-label',b.textContent);x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';x.onclick=()=>b.click();host.prepend(x);if(b.className==='wide')b.hidden=true}
for(const i of['daily','fbody'])new MutationObserver(()=>addX($(i))).observe($(i),{childList:true});for(const i of['det','opt','lup'])addX($(i));
$('daily').addEventListener('click',e=>{if(e.target===$('daily'))$('daily').querySelector('.x')?.click()});
/* ラインナップでタップしたときの説明 */
function gearDetail(id){const g=GEARS[id],lv=S.gear?.[id]|0;$('dbody').innerHTML=`<img alt="" src="${gearPic(id)}"><h2>${g.name}${lv>1?` +${lv-1}`:''}</h2><p><span class="stars">${stars(g.r)}</span> ${onlyEl(id)||'どの属性でもつけられる'}${evTag(g)}</p><p>${lv?`レベル${glOf(id)}　`:''}${gearStat(id,lv||1,glOf(id))}</p>${g.tr?`<p class="sig gt"><span>特性 <b>${g.tr.name}</b><small>${g.tr.note}</small></span></p>`:''}<p><small>${lv?`もっています。${lv<MAX_DUP?'かぶると、上がる強さが1割ずつ増えます。':'最大まで強化ずみ。'}`:'「育成」で、1体に1個つけられます。'}</small></p>`;$('det').showModal();$('det').scrollTop=0}
/* ---------- ガシャ ---------- */
const GNAME={char:'キャラ',move:'技',gear:'装備'},KNAME={...GNAME,rep:'爬虫類',smk:'紫煙',bus:'武将',xmc:'聖夜'},TITLE=k=>({xmc:'聖夜のキャラガシャ',xmm:'聖夜の技ガシャ',xmg:'聖夜の装備ガシャ',mv2:'技ガシャ 第二弾',gr2:'装備ガシャ 第二弾',mv3:'武将の技ガシャ',gr3:'武将の装備ガシャ'}[k]||KNAME[k]+'ガシャ'),kOf=k=>POOLS[k][0].k,rareName=r=>r===6?'幻':r===5.5?'極':'★'+r;let kind='char',star=null;
$('rate').textContent=`どのガシャも、幻が${RATE.char[6]}%、星5が${RATE.char[5]}%、星4が${RATE.char[4]}%、星3が${RATE.char[3]}%です。爬虫類、紫煙、第二弾、武将、聖夜のガシャでは、星5の${RATE.char[5]}%のうち${RATE.rep[5.5]}%が、星5より強い「極」です。同じ星の中では、どれも同じ確率で出ます。10回まとめて引くと星4以上が1つ必ず出て、${PITY}回以内に星5以上が必ず出ます（ガシャごとに数えます）。キャラクターは、とくい技も一緒にもらえます。同じキャラがかぶると1段階ずつ強くなり、オーラの色が変わります（最大${MAX_TOTSU}段階）。同じ技がかぶると強化されます（最大+${MAX_DUP-1}）。同じ装備がかぶると、上がる強さが1割ずつ増えます（最大+${MAX_DUP-1}）。どれも最大のあとは、育成アイテムにかわります（キャラと装備は${GROW.drop.name}、技は${GROW.scroll.name}。星3は${OVER[3]}個、星4は${OVER[4]}個、星5は${OVER[5]}個、極は${OVER[5.5]}個、幻は${OVER[6]}個）。1回引くごとに、ガシャポイントが1たまります（ガシャごとに数えます）。${TRADE[5.5]}ポイントで極、${TRADE[6]}ポイントで幻と交換できます。使うのはゲームの中のコインだけで、本物のお金は使いません。冒険で仲間になるキャラと、ボスの技は、ガシャでは出ません。冒険でボスに勝つと仲間になります。`;
const pct=v=>(Math.round(v*100)/100)+'%';
/* ラインナップ: 出るものを全部、星ごとに見せる */
/* 最初の画面には確率だけを短く出して、一覧は押したときに開く */
const RARES=(k=kind)=>Object.keys(RATE[k]).map(Number).filter(r=>RATE[k][r]).sort((a,b)=>b-a);
const openLineup=k=>{kind=k;se('tap');lineup();$('lup').querySelector('h2').textContent=TITLE(kind)+'のラインナップ';$('lup').showModal();$('lup').scrollTop=0};$('lclose').addEventListener('click',()=>{se('back');$('lup').close()});$('lup').addEventListener('click',e=>{if(e.target===$('lup'))$('lup').close()});
function lineup(){const l=POOLS[kind],own=ownOf;
  $('line').replaceChildren(...RARES().map(r=>{const w=document.createElement('section'),t=l.filter(p=>tierOf(p)===r);w.innerHTML=`<h3><span class="stars">${r===6?'幻の'+GNAME[t[0].k]:r===5.5?'★★★★★ 極':stars(r)}</span><span>${RATE[kind][r]}%</span></h3><div class="lu${t[0].k==="char"?"":" w3"}${r===6?' my':''}"></div>`;
    w.lastChild.append(...t.map(p=>{const b=document.createElement('button'),c=defOf(p),n=own(p),hid=hidden6(p);b.className='lc r'+p.r+(p.t?' kiwa':'')+(n?' own':'');b.id='lu-'+p.id;b.style.setProperty('--c',TYPES[c.type].color);b.innerHTML=`<img alt="" src="${hid?shadeOf(p):p.k==='char'?PICS[p.id]:picOf(p)}" ${hid?`class="${shadeCls(p)}"`:p.k==='char'?`style="${auraCss(auraN(S.chars[p.id]))}"`:''}><b>${hid?'？？？':c.name}</b><small>${r===6?hid?'出会うまで正体はひみつ。':'とてつもなく強い。':''}${c.el?`<i class="el">${TYPES[c.el].name}だけ</i>`:''}${pct(oddsOf(kind,r))}</small>${n?`<em>${n>1?(p.k==='char'?'凸':'+')+(n-1):'入手済み'}</em>`:''}`;b.addEventListener('click',()=>detail(p));return b}));return w}))}
/* 強さを数で見せる。持っていないキャラは、レベル1の強さ */
const STATS=[['体力','hp'],['こうげき','atk'],['まもり','def'],['素早さ','spd']],statBars=id=>{const v=S.chars[id]?statsAt(id):statNum(newSide(id,{})),o=S.chars[id]?ownStats(id):v;return STATS.map(([t,k],i)=>bar(t,CHARS[id].st[k],v[i],v[i]-o[i])).join('')};
/* くわしい説明 */
function detail(p){if(hidden6(p)){$('dbody').innerHTML=`<img class="${shadeCls(p)}" alt="" src="${shadeOf(p)}"><h2>？？？</h2><p>${{yaku:'八つの雲の向こうから、見おろしているという。',koku:'黒い煙の奥で、赤い目がひらくという。',kokuen:'すべてを灰にして、幕をおろす炎。',crown6:'王のいない玉座で、いまも煙をあげている。',mugen:'千の刃が、月のない夜にまわりだすという。',tenrai:'空がさけ、天下に雷がふりそそぐ。',senjin6:'持ち主をえらぶ、うかぶ刃。',auro:'極夜の空いちめんに、光のたてがみがゆれるという。',kiseki:'一年に一度だけ、空がこたえてくれるという。',kan6:'世界樹のいちばん上で、千年かがやいていたという。'}[p.id]||{char:'世界のはじまりから、時を見てきたという。',move:'星空の力がこもった、伝説の一撃。',gear:'世界を生んだ光が、いまも中で燃えている。'}[p.k]}</p><p>${defOf(p).gx?TITLE(defOf(p).gx)+'から':''}${pct(RATE[p.k][6])}で出る、幻の${GNAME[p.k]}です。手に入れると、姿と力がわかります。</p>`;$('det').showModal();return}if(p.k==='gear')return gearDetail(p.id);const ch=p.k==='char',c=ch?CHARS[p.id]:MOVES[p.id],g=ch&&MOVES[c.sig],d=ch&&S.chars[p.id],n=totsu(d);
  $('dbody').innerHTML=(ch?`<div class="evl"><figure><img alt="" src="${PICS[p.id]}" style="${d?.evo?'':auraCss(auraN(d))}"><figcaption>${c.name}</figcaption></figure><b aria-hidden="true">▶&#xFE0E;</b><figure><img alt="" src="${PICS[p.id+'+']}" ${d?.evo?`style="${auraCss(auraN(d))}"`:'class="sh"'}><figcaption>${d?.evo?c.evo.name:'？？？'}<small>${d?.evo?'進化ずみ':`レベル${c.evo.lv}で進化`}</small></figcaption></figure>${c.alt?`<b aria-hidden="true">▶&#xFE0E;</b><figure><img alt="" src="${PICS[c.alt.look]}" ${d?.dk!=null?'':'class="sh"'}><figcaption>${d?.dk!=null?c.alt.name:'？？？'}<small>${d?.dk!=null?c.alt.evo+'ずみ':ITEMS[c.alt.item].name+'で進化'}</small></figcaption></figure>`:''}</div>${itemEvo(p.id)?`<button class="evb" data-ev="${p.id}">${itemEvo(p.id)}</button>`:''}`:`<img alt="" src="${iconOf(p.id)}"><h2>${c.name}</h2>`)+`<p>${tag(c.type)} <span class="stars">${stars(p.r||c.r)}${c.t?' 極':''}</span>${evTag(c)}${d?` レベル${d.lv}`:''}</p>`+(g?`<div class="bars">${statBars(p.id)}</div><p class="note">${d?'いまの強さです。緑の「+」は、装備とアイテムで増えた分です。':'仲間になったとき（レベル1）の強さです。'}素早さが高いほうが先に動き、差が大きいと、たまに攻撃をよけます。</p><p>凸 ${n}/${MAX_TOTSU} ${pips(n)}<br><small>${c.lim?'2周めからのボスに勝つたびに':'ガシャでかぶるたびに'}、強さ+${TOTSU*100}%とオーラの色</small></p><p class="sig"><img alt="" src="${iconOf(c.sig)}"><span>とくい技 <b>${g.name}</b><small>${say(g)}</small></span></p>`:`<p>${say(c)}</p>`);$('det').showModal();$('det').scrollTop=0}
$('dclose').addEventListener('click',()=>$('det').close());$('det').addEventListener('click',e=>{const v=e.target.closest('[data-ev]');if(v){se('tap');$('det').close();S.sel=v.dataset.ev;save();oneView();evoBox(v.dataset.ev);return}if(e.target===$('det'))$('det').close()});
function gachaHome(){show('gacha');acts.forEach(a=>a.root.visible=false);spin=0;zoom=1;aim();dim(0);mood();setLand(eventOn()&&LIMG.some(k=>tabOf(k)===kind)?'yule':shrineOf());showMachine(kind);ringOn(true);mapG.visible=false;bgm('gacha');gachaList()}
/* タブは3つ。1つのタブの中に、出るものが同じ種類のガシャを上から順にならべる */
/* 期間限定のガシャは、その間だけいちばん上に出す */
/* 期間限定の帯。残りの日数を大きく出し、最後の1日は、残り時間を1秒ごとに数える */
const limLeft=()=>{const t=Math.max(0,EVENT.until-Date.now()),p=v=>String(v|0).padStart(2,'0');return t>864e5?`残り<b>${Math.ceil(t/864e5)}</b>日`:`残り<b>${p(t/36e5)}:${p(t/6e4%60)}:${p(t/1e3%60)}</b>`},limBand=()=>`<div class="lmb${EVENT.until-Date.now()<=864e5?' last':''}"><strong>期間限定</strong><span><i class="lmt">${limLeft()}</i><small>${EVENT.word.replace('まで','')}の23:59まで</small></span></div>`;
setInterval(()=>{if(mode!=='gacha'&&mode!=='map'||EVENT.until-Date.now()>864e5)return;if(mode==='map'&&!walking&&!$('evb').hidden&&!eventOn())return mapHome();for(const e of document.querySelectorAll('.lmt'))e.innerHTML=limLeft();for(const e of document.querySelectorAll('.lmb'))e.classList.add('last')},1000);
const LIMG=['xmc','xmm','xmg'],TAB0={char:['char','rep','smk','bus'],move:['move','mv2','mv3'],gear:['gear','gr2','gr3']},TABS={},tabOf=k=>Object.keys(TABS).find(t=>TABS[t].includes(k))||'char';
/* いま引けるガシャだけの表。開いたままイベントが終わっても、見るたびに作り直すので、残らない */
const tabFresh=()=>{Object.keys(TAB0).forEach((t,i)=>TABS[t]=eventOn()?[LIMG[i],...TAB0[t]]:TAB0[t]);if(!TABS[tabOf(kind)].includes(kind))kind='char'},freeLeft=()=>{tabFresh();return Object.values(TABS).flat().some(k=>freeTen(S,k))};tabFresh();
/* それぞれのタブの1つめは id が g1 g10 golu、2つめからは g1-rep のように名前がつく */
function gachaList(){tabFresh();const tab=tabOf(kind);for(const t in TABS){const b=$('gt-'+t);b.setAttribute('aria-selected',t===tab);b.innerHTML=GNAME[t]+(TABS[t].some(k=>freeTen(S,k))?'<em>無料</em>':'')}
  $('glist').replaceChildren(...TABS[tab].map((k,i)=>{const w=document.createElement('section'),q=k===tab?'':'-'+k,fr=freeTen(S,k),l=POOLS[k];const lim=LIMG.includes(k);w.className=lim?'gc lm':'gc';w.id='gc-'+k;
    w.innerHTML=`${lim?limBand():''}${lim?keyVisual(k).replace(/<\/div>$/,xTrim()+'</div>'):keyVisual(k)}<div class="pullbar"><div class="gbar"><span>あつめた数 ${l.filter(ownOf).length}/${l.length}</span><span>あと${PITY-(S.pity[k]||0)}回以内に星5</span></div><div class="two"><button id="g1${q}"${S.coins<COST1?' disabled':''}>1回<small style="display:block">${COST1}コイン</small></button><button class="main" id="g10${q}"${!fr&&S.coins<COST10?' disabled':''}>${fr?'無料で10回<small style="display:block">初回だけ0コイン</small>':`10回<small style="display:block">${COST10}コイン</small>`}</button></div><button class="gpt" id="gpt${q}">ガシャポイント <b>${S.pt?.[k]||0}</b><small>${RATE[k][5.5]?`極 ${TRADE[5.5]}　`:''}幻 ${TRADE[6]}で交換</small></button></div><button class="golu" id="golu${q}"><span>${RARES(k).map(r=>`<i class="o${r===5.5?55:r}">${rareName(r)} <b>${pct(RATE[k][r])}</b></i>`).join('')}</span><b>ラインナップを見る</b></button>`;
    const[a,b]=w.querySelectorAll('.two button');const go=n=>{if(LIMG.includes(k)&&!eventOn()){se('back');drawNav();return gachaList()}kind=k;spin10(n)};a.onclick=()=>go(1);b.onclick=()=>go(10);w.querySelector('.golu').onclick=()=>openLineup(k);w.querySelector('.gpt').onclick=()=>tradeBox(k);return w}))}
/* 引いたあとは、そのガシャの所にもどる */
const toGacha=()=>{const w=$('gc-'+kind),b=$('gbox');b.scrollTop=TABS[tabOf(kind)][0]===kind?0:w.offsetTop-b.querySelector('.tabs').offsetHeight};
for(const t in TABS)$('gt-'+t).addEventListener('click',()=>{kind=t;gachaHome();$('gbox').scrollTop=0;se('tap')});
const openGacha=()=>{kind=tabOf(kind);spin=0;zoom=1;gachaHome();$('gbox').scrollTop=0};
/* 新しい仲間と星5は、1つずつ登場シーンを見せる */
async function reveal(o){if(o.k==='char')await Promise.race([preload([lookOf(o.id)]),wait(3000)]);const c=o.k==='char'?CHARS[o.id]:MOVES[o.id],b=new T.Group(),col=TYPES[c.type].color,at=V3(0,0,0);guest.clear();if(o.k==='char'){creature(lookOf(o.id),b);addAura(b,lookOf(o.id),o.totsu)}else{const m=new T.Mesh(new T.PlaneGeometry(1.5,1.5),new T.MeshBasicMaterial({map:new T.TextureLoader().load(iconOf(o.id)),transparent:true}));m.material.map.colorSpace=T.SRGBColorSpace;m.position.y=1.1;b.add(m)}
  b.rotation.y=-Math.PI/2+.12;guest.add(b);if(o.k==='char'&&mode==='join'){const id=run;await shadowIn(b,THEME[c.type]);if(id!==run)return}dim(o.r>=5?.95:0,THEME[c.type].dark);circle(at,o.r===5?'#ffd84a':'#ffffff',1.5,1500);pillar(at,o.r===5?'#ffcf3a':col,1.15,4,1300);flashScreen(o.r===5?'#ffe27a':'#ffffff',.5);if(mode==='gacha')se(o.r===5?'join':'chest');
  $('gname').innerHTML=`<small>${evOnly(c)?'期間限定 ':''}${stars(o.r)}${o.isNew&&!c.lim?' NEW':''}${o.totsu?` 凸${o.totsu}段階`:''}</small>${plate(o.k==='char'?nameOf(o.id):c.name,npTone(o.k==='char'?lookOf(o.id):o.id,c.type))}`;$('gname').style.setProperty('--c',col);$('gname').hidden=false;puff({at:V3(0,1,0),n:o.r===5?46:22,tile:['star','spark'],col:['#ffffff','#ffe27a',col],v:5.5,size:[.4,.05],life:1,g:2,vr:5});
  await tween(420,k=>{const s=1-(1-k)**3;guest.scale.setScalar(Math.max(.01,s*(1+Math.sin(k*Math.PI)*.2)));b.position.y=Math.sin(k*Math.PI)*.5;if(o.k==='char')b.userData.flash.value=(1-k)});if(o.k==='char')landed(b);aim();await tween(o.r===5?1500:950,k=>{b.rotation.y=-Math.PI/2+.12+(o.k==='char'?Math.sin(k*3.14)*.5:0);if(Math.random()<.3)puff({at:V3(0,.2,0),n:1,r:1.1,tile:'spark',col:['#ffffff','#ffe27a'],v:1.5,dir:[0,1,0],spread:.2,size:[.3,0],life:.8,add:.5})})}
/* ---------- ガシャのオーブ ----------
   結果は1つずつオーブで出る。レア度で、色、割れ方、音、時間がちがう。
   星3=青い光で静かに割れる 星4=銀色に輝いて光の粒が散る 星5=金のひびと光の柱 幻=黒いオーブから虹色の光、画面全体が変わる */
const OC={3:['#e2f4ff','#3f8af0','#0b2468'],4:['#ffffff','#b4c2dc','#45526f'],5:['#fffbd6','#ffbf2b','#8a4706'],6:['#6a58b8','#0d0830','#020008']},OMS={3:260,4:480,5:1050,6:1900};
/* 絵は orbs.js で作った orbs.json。n=中の星雲 s=ガラスと台座 b=割れたあとの台座 g=ガラスだけ */
/* ひび: 当たった所から外へ、枝分かれしながらのびる線 */
function crackPath(n){const out=[],X=57,Y=36;for(let i=0;i<n;i++){let a=i/n*6.283+Math.random()*.5,x=X,y=Y,p=`M${X} ${Y}`;for(let k=0;k<5;k++){const l=8+Math.random()*7;a+=(Math.random()-.5)*.9;const u=x+Math.cos(a)*l,v=y+Math.sin(a)*l;if(Math.hypot(u-50,v-50)>49)break;x=u;y=v;p+=`L${x.toFixed(1)} ${y.toFixed(1)}`;if(k===1&&n>5){const e=a+(i%2?.8:-.8);p+=`l${(Math.cos(e)*9).toFixed(1)} ${(Math.sin(e)*9).toFixed(1)}M${x.toFixed(1)} ${y.toFixed(1)}`}}out.push(p)}return out}
const orbOf=o=>{const d=document.createElement('div'),char=o.k==='char',[a,b,c]=OC[o.r],r=o.r;d.className=`ob r${r}${o.t?' kiwa':''} back`;d.style.cssText=`--a:${a};--b:${b};--d:${c}`;d.setAttribute('aria-label','まだ割れていないオーブ');
  d.innerHTML=`<div class="sph"><i class="glow"></i><img class="stand" alt="" src="${OP['b'+r]}"><img class="it" alt="" src="${picOf(o)}" ${char?`style="${auraCss(o.totsu)}"`:''}><div class="whole"><img class="neb" alt="" src="${OP['n'+r]}"><img class="gls" alt="" src="${OP['s'+r]}"><svg viewBox="0 0 100 100" aria-hidden="true">${crackPath({3:4,4:6,5:9,6:12}[r]).map(p=>`<path d="${p}" pathLength="1"/>`).join('')}</svg></div></div><b class="stars">${stars(r)}${o.t?' 極':''}</b><span>${char?nameOf(o.id):defOf(o).name}</span><small${o.isNew?' class="new"':''}>${o.isNew?'NEW':o.totsu?`凸${o.totsu}段階`:o.lv?`強化+${o.lv-1}`:`<i class="ovr" aria-label="${GROW[o.gk].name}${o.gn}個">${artOf(o.gk)}×${o.gn}</i>`}${o.core?`<i class="ovr" aria-label="極星の核1個">${artOf('hs')}×1</i>`:''}</small>`;return d};
const openOrb=d=>{d.classList.remove('back','hot');d.removeAttribute('aria-label')};
/* ガラスの破片と光の粒。破片は、オーブの絵をそのまま細かく切り分けたもの。動きおわったら消す */
function shards(s,r){const w=s.offsetWidth,rows={3:2,4:3,5:3,6:4}[r],cols={3:7,4:8,5:11,6:12}[r],pt=(R,t)=>[50+Math.cos(t)*R,46.7+Math.sin(t)*R],end=(e,k,m)=>e.animate(k,m).finished.then(()=>e.remove(),()=>e.remove());
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const R0=i/rows*33,R1=(i+1)/rows*33,st=6.283/cols,t=(j+(i%2)*.5)*st,q=()=>(Math.random()-.5),P=[pt(R0+q()*4,t),pt(R1+q()*3,t+q()*.2),pt(R1+q()*3,t+st+q()*.2),...(i?[pt(R0+q()*4,t+st)]:[])],xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),X=Math.min(...xs),Y=Math.min(...ys),W=Math.max(...xs)-X,H=Math.max(...ys)-Y,u=w/100,e=document.createElement('i');e.className='shard';/* 重くならないように、破片1つぶんの大きさだけの部品にする */
    e.style.cssText=`left:${X*u}px;top:${Y*u}px;width:${W*u}px;height:${H*u}px;background-image:url(${OP.g4}),url(${OP['n'+r]});background-size:${w}px ${w}px,${w*.658}px ${w*.658}px;background-position:${-X*u}px ${-Y*u}px,${(17.1-X)*u}px ${(13.8-Y)*u}px;clip-path:polygon(${P.map(p=>`${((p[0]-X)/W*100).toFixed(1)}% ${((p[1]-Y)/H*100).toFixed(1)}%`).join()})`;s.append(e);
    const D=w*(.35+Math.random()*(.25+r*.14)),a=t+st/2+q()*.5,x=Math.cos(a)*D,y=Math.sin(a)*D;end(e,[{transform:'none',opacity:1},{transform:`translate(${x*.75}px,${y*.75}px) rotate3d(${q()},${q()},.4,${200*q()}deg) scale(.9)`,opacity:1,offset:.45},{transform:`translate(${x}px,${y+w*.5}px) rotate3d(${q()},${q()},.5,${620*q()}deg) scale(.45)`,opacity:0}],{duration:520+r*110+Math.random()*260,easing:'cubic-bezier(.12,.7,.45,1)',fill:'both'})}
  const n={3:5,4:12,5:20,6:28}[r];for(let i=0;i<n;i++){const e=document.createElement('i'),t=i/n*6.283+Math.random()*.6,D=w*(.4+Math.random()*(.3+r*.16)),z=w*(.05+Math.random()*.09);e.className='dot';e.style.width=e.style.height=z+'px';if(r===6)e.style.setProperty('--a',`hsl(${i*47%360} 95% 74%)`);s.append(e);end(e,[{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(t)*D}px),calc(-50% + ${Math.sin(t)*D}px)) scale(0)`,opacity:1}],{duration:600+r*120+Math.random()*400,easing:'cubic-bezier(.1,.7,.4,1)',fill:'both'})}}
const burstLayer=(host,cls,frames,ms)=>{const e=document.createElement('i');e.className=cls;host.append(e);const a=e.animate(frames,{duration:ms,easing:'ease-out',fill:'both'}),end=()=>e.remove();a.finished.then(end,end);return e};
/* ひびが入って、割れる直前まで */
async function crackOrb(d,r,ms){d.classList.add('hot');const sp=d.querySelector('.sph'),wh=d.querySelector('.whole'),ps=[...d.querySelectorAll('path')];ps.forEach((p,i)=>p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:ms*.6,delay:i*ms*.03,fill:'both'}));
  if(r>=5)burstLayer(sp,r===6?'rays my':'rays',[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1.25) rotate(40deg)'}],ms+300);
  wh.animate([{filter:'none'},{filter:`brightness(${1.2+r*.16})`}],{duration:ms,easing:'ease-in'});
  sp.animate(Array.from({length:9},(_,i)=>({transform:`translate(${(i%2?1:-1)*i*(r>=5?.55:.2)}px,0) scale(${1+i*(r>=5?.018:.006)})`})),{duration:ms})}
/* 割れて中身が出る。stop()がtrueになったら、すぐに中身を見せる */
async function breakOrb(d,o,rest,stop){const r=o.r,s=d.querySelector('.sph'),deal=$('deal'),ms=OMS[r];if(stop()||calm){openOrb(d);return}
  if(r>=4){se(r===6?'hush':r===5?'charge':'up');crackOrb(d,r,ms*.55);await rest(ms*.55)}else{crackOrb(d,3,130);await rest(130)}
  openOrb(d);if(stop())return;
  s.querySelector('.it').animate([{transform:'scale(.2)',filter:'brightness(4)'},{transform:`scale(${1.05+r*.05})`,offset:.6},{transform:'none'}],{duration:300+r*40,easing:'ease-out'});shards(s,r);burstLayer(s,'pop',[{transform:'scale(.5)',opacity:1},{transform:`scale(${1.1+r*.12})`,opacity:0}],240+r*50);burstLayer(s,'ringx',[{transform:'scale(.7)',opacity:1},{transform:`scale(${1.3+r*.22})`,opacity:0}],320+r*70);
  if(r===3)se('step');if(r===4){se('coin');s.querySelector('.stand').animate([{filter:'brightness(3)'},{filter:'none'}],{duration:500})}
  if(r>=5){se(r===6?'myth':'chest');se('big');burstLayer(d,r===6?'col my':'col',[{transform:'scaleX(.1)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.25},{transform:'scaleX(.2)',opacity:0}],r===6?1500:900);burstLayer(deal,r===6?'skyx my':'skyx',[{opacity:0},{opacity:1,offset:.15},{opacity:0}],r===6?1900:650);d.parentNode.animate([{transform:'none'},{transform:'translate(5px,-4px)'},{transform:'translate(-5px,3px)'},{transform:'translate(3px,2px)'},{transform:'none'}],{duration:r===6?520:300});if(r===6)navigator.vibrate?.([40,40,120])}
  await rest(ms*.45)}
/* ---------- ガシャを引いたときの流れ ----------
   オーブが1つずつ割れる(orb.js)。初めて手に入る星5と幻のときだけ、そこで止まって専用の場面を見せる */
const special=o=>o.r>=5&&o.isNew;
/* 場面を進めるボタン */
const pressNext=()=>new Promise(r=>{const b=$('scenebtn');b.hidden=false;b.onclick=()=>{b.hidden=true;se('ok');r()}});
/* 登場する3Dの姿。技のときは、光の玉につつまれた紋章 */
function figure(o){const b=new T.Group();if(o.k==='char'){creature(lookOf(o.id),b);addAura(b,lookOf(o.id),o.totsu);addHaki(b,lookOf(o.id));return b}
  const map=o.k==='gear'?gearTex(o.id):new T.TextureLoader().load(iconOf(o.id));map.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(o.k==="gear"?1.55:1.25,o.k==="gear"?1.55:1.25),new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide})),orb=new T.Mesh(sph,glowMat(o.r===6?'#8ff4ff':'#ffe9ad',THEME[defOf(o).type].c,{ai:.06,ar:.75,add:.8,p:2}));m.position.y=orb.position.y=1.15;orb.scale.setScalar(1.05);b.add(m,orb);b.userData.flash={value:0};return b}
/* 星5が初めて出たときの場面 */
async function fiveScene(o,id){const live=()=>id===run,c=defOf(o),th=THEME[c.type],col=['#ffffff','#ffe27a',th.lite,th.c];guest.clear();guest.scale.setScalar(1);bgm(null);se('charge');dim(1,th.dark);speedLines(900);
  /* 光の線が走り、色のついた光が集まる */
  const f=$('five');f.hidden=false;f.innerHTML='<i></i><i></i><i></i>';if(!calm)[...f.children].forEach((e,i)=>e.animate([{translate:'-90% 0',opacity:0},{opacity:.95,offset:.4},{translate:'90% 0',opacity:0}],{duration:420,delay:i*300,fill:'both',easing:'ease-in'}));
  circle(V3(),'#ffd978',1.6,1500);await tween(1150,k=>{const t=k*22;for(let i=0;i<3;i++)puff({at:V3(Math.cos(t+i*2.09)*1.5*(1-k*.6),.2+k*1.3,Math.sin(t+i*2.09)*1.5*(1-k*.6)),n:1,tile:['spark',th.tile],col,size:[.4,.05],life:.5,add:.6,vr:4});lit(V3(0,1,0),th.lite,k*9);shake(k*.04)});if(!live())return;
  const b=figure(o);b.rotation.y=-Math.PI/2+.12;guest.add(b);f.hidden=true;await shadowIn(b,th);if(!live())return;flashScreen('#ffffff',.95);se('join');shake(.16);dim(.72,th.dark);roll=calm?0:.05;for(let i=0;i<2;i++)blast(V3(0,1,0),i?'#ffd978':th.lite,2.3+i,480+i*200);pillar(V3(),'#ffcf5a',1.3,5,1700);if(o.t)kiwami(th);puff({at:V3(0,1,0),n:60,tile:['star','spark',th.tile],col,v:7,size:[.42,.05],life:1.2,g:1.5,vr:5});
  const g=$('gname');g.innerHTML=`<small>${o.t?'極 1%の出会い ':'★★★★★ '}${o.k==='char'?'新しい仲間':'新しい'+GNAME[o.k]}</small>${o.k==='char'?nameOf(o.id):c.name}`;g.style.setProperty('--c',TYPES[c.type].color);
  $('scenebtn').textContent='つづける';await tween(700,k=>{b.position.y=Math.sin(k*3.1416)*.55;b.rotation.y=-Math.PI/2+.12+(1-k)**2*7;b.userData.flash.value=(1-k)*1.1});if(!live())return;landed(b);hakiBurst(V3(),b.userData.haki);aim();g.hidden=false;dim(.35,th.dark);
  let on=true;const p=pressNext().then(()=>on=false);while(on&&live())await tween(300,()=>{if(!calm&&Math.random()<.2)puff({at:V3(rnd(1.2),.1,rnd(1.2)),n:1,tile:'spark',col,v:1.4,dir:[0,1,0],spread:.15,size:[.26,0],life:1.1,add:.6})});if(live())await p;g.hidden=true;guest.clear();dim(0)}
/* 1%の「極」: 大きな文字と、地面のひび、6本の光の柱 */
function kiwami(th){const box=$('myth'),big=box.querySelector('b');box.querySelector('p').textContent='';box.hidden=false;big.hidden=false;big.textContent='極';big.classList.add('kiwa');se('big');navigator.vibrate?.([50,40,120]);crack(V3(),'#ffd84a',1.7);for(let i=0;i<6;i++){const a=i*1.047;pillar(V3(Math.cos(a)*1.25,0,Math.sin(a)*1.25),i%2?th.lite:'#ffd978',.2,3.8,900+i*70)}for(let i=0;i<3;i++)blast(V3(0,1,0),[th.c,'#ffd84a','#ffffff'][i],2.6+i,600+i*220);
  big.animate([{transform:'scale(3.4) rotate(6deg)',opacity:0},{transform:'scale(1) rotate(-4deg)',opacity:1,offset:.2},{transform:'scale(1.05) rotate(-4deg)',opacity:1,offset:.7},{transform:'scale(1.5) rotate(-4deg)',opacity:0}],{duration:1500,easing:'ease-out',fill:'both'}).finished.then(()=>{box.hidden=true;big.hidden=true;big.textContent='幻';big.classList.remove('kiwa')},()=>{})}
const costOf=n=>n>1?COST10:COST1;
async function spin10(n){if(S.coins<costOf(n)&&!(n>1&&freeTen(S,kind)))return;window.tally?.(`ガシャ ${TITLE(kind)} ${n>1?'10回':'1回'}`);wake();const out=pull(S,kind,n);save();return showPull(out,n)}
/* 出たものを見せる。one=ポイントで交換したとき */
async function showPull(out,n,one){preload(out.filter(o=>o.k==='char'&&special(o)).map(o=>lookOf(o.id)));const M=altarOf(kind),id=++run,live=()=>id===run,hot=out.find(o=>o.r===6&&special(o))||out.find(special);showMachine(kind);ringOn(true);setLand(shrineOf());sureLoad();
  $('gacha').hidden=$('nav').hidden=$('hbar').hidden=true;$('coins').textContent=S.coins;let over=false,shown=false,wakeUp;const sb=$('scenebtn'),hurry=new Promise(r=>wakeUp=r);sb.textContent='スキップ';sb.hidden=false;sb.onclick=()=>{over=true;wakeUp();se('tap')};
  await Promise.race([summon(M,Math.max(...out.map(o=>o.r)),!!hot,()=>over||shown||!live(),out.some(o=>o.t),out),hurry]);shown=true;if(over){$('sv')?.remove();sureHush(.12)}if(!live())return;over=false;aim();mood();dim(0);spin=0;M.g.visible=false;bgm('gacha');
  /* オーブをならべて、順番に割る */
  const deal=$('deal'),grid=document.createElement('div'),btns=document.createElement('div');grid.className='grid'+(n>1?'':' one');btns.className='btns';const cards=out.map(orbOf);grid.append(...cards);const sk=document.createElement('button');sk.textContent='スキップ';btns.append(sk);deal.replaceChildren(grid,btns);deal.hidden=false;sb.hidden=true;let nap=null;sk.onclick=()=>{over=true;nap?.();se('tap')};
  const rest=ms=>over?Promise.resolve():new Promise(r=>{nap=r;setTimeout(r,ms)});if(!calm&&!over)cards.forEach((c,i)=>c.animate([{translate:'0 -46vh',scale:.3,opacity:0},{translate:'0 6px',scale:1.06,opacity:1,offset:.75},{translate:'0',scale:1,opacity:1}],{duration:380,delay:i*45,fill:'backwards',easing:'cubic-bezier(.2,.8,.3,1.1)'}));await rest(420+n*45);
  for(let i=0;i<out.length;i++){const o=out[i],c=cards[i];if(!live())return;
    if(special(o)){se('charge');nap=null;if(!calm)crackOrb(c,o.r,900);await wait(calm?200:900);if(!live())return;deal.hidden=true;await(o.r===6?mythScene(o,id):fiveScene(o,id));if(!live())return;setLand(shrineOf());bgm('gacha');deal.hidden=false;openOrb(c);over=false;if(!calm)shards(c.querySelector('.sph'),o.r);await rest(320);continue}
    await breakOrb(c,o,rest,()=>over)}
  const close=document.createElement('button'),more=document.createElement('button');close.textContent='もどる';more.className='main';more.innerHTML=`もう${n>1?10:1}回<small style="display:block">${costOf(n)}コイン</small>`;more.disabled=S.coins<costOf(n);btns.className=one?'btns':'btns two';btns.replaceChildren(...(one?[close]:[close,more]));const back=()=>{deal.hidden=true;star=null;gachaHome();toGacha()};close.onclick=()=>{se('back');back()};more.onclick=()=>{se('ok');back();spin10(n)}}
/* ガシャポイントの交換 */
function tradeBox(k){kind=k;const el=$('daily'),pt=S.pt?.[k]||0,l=POOLS[k].filter(p=>TRADE[tierOf(p)]).sort((a,b)=>tierOf(a)-tierOf(b));se('tap');el.setAttribute('aria-label','ガシャポイントの交換');
  el.innerHTML=`<div class="panel grow trd"><h2>ガシャポイント</h2><p class="tpt">${TITLE(k)}<b>${pt}</b>ポイント</p>${l.map((p,i)=>{const c=TRADE[tierOf(p)],hid=hidden6(p),max=!canGrow(S,p);return`<section><img alt="" src="${hid?shadeOf(p):p.k==='char'?PICS[p.id]:picOf(p)}" class="${hid?shadeCls(p):''}"><div><h3><i>${rareName(tierOf(p))}</i> ${hid?'？？？':defOf(p).name}</h3><span class="xpg"><s style="width:${Math.min(100,pt/c*100)}%"></s></span><button data-i="${i}" class="${pt>=c&&!max?'main':''}" ${pt<c||max?'disabled':''}>${max?'もう最大です':pt<c?`あと${c-pt}ポイント`:`${c}ポイントで交換`}</button></div></section>`}).join('')}<p class="note">1回引くごとに1ポイントたまります。ポイントは、ガシャごとに別々です。</p><button class="wide" id="gclose">とじる</button></div>`;el.hidden=false;
  $('gclose').onclick=()=>{se('back');el.hidden=true;el.innerHTML=''};el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const p=l[+b.dataset.i];if(!b.dataset.ok){b.dataset.ok=1;b.textContent='もう一度押すと交換します';se('tap');return}const o=trade(S,k,p);if(!o)return;save();el.hidden=true;el.innerHTML='';wake();showPull([o],1,true)})}
/* キービジュアル: まんなかに幻(手に入れるまでは影)、まわりに星5 */
const hidden6=p=>defOf(p).r===6&&!ownOf(p);
const KVM={xmc:'pic/kv-xmc.webp'};/* 極の攻撃を見せる、動く絵。最後のコマは透明で、下のラインナップの絵が見える */
function keyVisual(kind){const ch=l0=>l0[0].k==='char',l=POOLS[kind],m=l.find(p=>p.r===6),five=l.filter(p=>p.r===5).sort((a,b)=>tierOf(b)-tierOf(a)).concat(l.filter(p=>p.r===4)),_=kind==='smk'&&([five[1],five[3]]=[five[3],five[1]]),_2=kind==='bus'&&([five[0],five[2]]=[five[2],five[0]]),pic=p=>p.k==='char'?PICS[p.id]:picOf(p),cls={char:'',move:'mvk',gear:'mvk grk',rep:'rpk',smk:'rpk smk',mv2:'mvk mv2',gr2:'mvk grk gr2',bus:'rpk bus',xmc:'rpk xmc',xmm:'mvk xmm',xmg:'mvk grk xmg',mv3:'mvk mv3',gr3:'mvk grk gr3'}[kind];
  return`<div class="kv ${cls}"><i class="sky"></i><img class="hero${hidden6(m)?' '+shadeCls(m):''}" alt="" src="${hidden6(m)?shadeOf(m):pic(m)}">${five.slice(0,ch(l)?4:6).map((p,i)=>`<img class="f${i}" alt="" src="${pic(p)}">`).join('')}${KVM[kind]&&!calm?`<img class="mvp" onerror="this.remove()" alt="" src="${KVM[kind]}">`:''}<h2><small>${TITLE(kind)}</small>${{char:'星空の召喚',move:'秘技の継承',gear:'神器の目覚め',rep:'鱗牙の覚醒',smk:'残り火の契り',mv2:'毒牙と紫煙',gr2:'甲殻と灯火',bus:'天下の宴',xmc:'聖夜の奇跡',xmm:'星降る夜の技',xmg:'世界樹の贈り物',mv3:'奥義の巻',gr3:'名刀と鎧'}[kind]}</h2><p class="odds">${RATE[kind][5.5]?`極<b>${RATE[kind][5.5]}%</b>`:''}幻の${GNAME[kOf(kind)]}<b>${RATE[kind][6]}%</b></p></div>`}
/* まだ持っていない幻の技は、紋章の形だけを影で見せる */
const glyph={};function glyphOf(id){if(glyph[id])return glyph[id];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),[p,q]=(MGL[id]||ICON[id]).split(' '),d=(n,X,Y,z,r)=>{const i=TILE[n];x.save();x.translate(X,Y);x.rotate(r);if(MG[n]){x.scale(z/112,z/112);x.fill(new Path2D(MG[n][0]))}else x.drawImage(sheet,i%4*256,(i>>2)*256,256,256,-z/2,-z/2,z,z);x.restore()};d(p,128,128,170,0);for(let i=0;i<8;i++){const a=i*.785;d(TILE[q]!=null?q:'spark',128+Math.cos(a)*100,128+Math.sin(a)*100,56,a+1.571)}return glyph[id]=c.toDataURL()}

/* ---------- 戦いに入る時の切りかえ ----------
   黒い幕が、画面の外から真ん中へ回りながら迫って全部かくす → かくれている間に戦いの準備 → 真ん中から開く。
   gate(ボスか, 準備) を待ってから場面を作り、gateOpen() で開く。冒険、協力ボス、友達対戦の全部で使う */
const irisCv=document.createElement('canvas');irisCv.id='iris';irisCv.hidden=true;irisCv.setAttribute('aria-hidden','true');$('ui').append(irisCv);
/* 黒いままの時間が長い時だけ、右下に出る。出るまでの待ちはCSSの animation-delay(準備で画面が止まっていても動くように) */
const irisLd=document.createElement('div');irisLd.id='irisld';irisLd.hidden=true;irisLd.setAttribute('role','status');irisLd.innerHTML='<i aria-hidden="true"></i><b>LOADING</b>';$('ui').append(irisLd);
/* irisStop: 幕がしまる間は、うしろの3Dを止める(止め絵のまま。幕の動きをなめらかにするため) */
let irisN=0,irisHot=false,irisStop=false;
/* k: 1=全部見える 0=全部黒い。穴の形は、角が4つと小さい角が4つの星(オーブのかざりと同じ) */
function drawIris(k,hot,spin){const w=irisCv.width,h=irisCv.height,x=irisCv.getContext('2d'),R=Math.hypot(w,h)*.5;x.clearRect(0,0,w,h);
  const star=(r,a)=>{for(let i=0;i<=8;i++){const t=i*Math.PI/4+a,q=r*(i%2?.66:1);if(!i)x.moveTo(w/2+Math.cos(t)*q,h/2+Math.sin(t)*q);else{const c=t-Math.PI/8,p=r*.36;x.quadraticCurveTo(w/2+Math.cos(c)*p,h/2+Math.sin(c)*p,w/2+Math.cos(t)*q,h/2+Math.sin(t)*q)}}x.closePath()},
    veil=(r,a,c)=>{x.beginPath();x.rect(0,0,w,h);if(r>.5)star(r,a);x.fillStyle=c;x.fill('evenodd')},r=k*R*3.1;
  /* 黒い幕の内がわに、半分すけた幕が2まい、少しずれて回る */
  veil(r*.7,spin,hot?'#4a0a1466':'#1a1f5a66');veil(r*.84,-spin*.5,hot?'#1c0308a6':'#070920a6');veil(r,spin*1.25,'#04050d');
  if(k>.02){x.beginPath();star(r,spin*1.25);x.lineWidth=2.4;x.strokeStyle=hot?`rgba(255,96,64,${Math.min(1,k*3)*.9})`:`rgba(255,217,138,${Math.min(1,k*3)*.85})`;x.stroke()}}
const irisRun=(ms,f)=>new Promise(r=>{const id=++irisN,t0=performance.now(),go=()=>{if(id!==irisN)return r(false);const k=Math.min(1,(performance.now()-t0)/ms);f(k);k<1?requestAnimationFrame(go):r(true)};go()});
async function gate(hot,job){irisHot=hot;irisStop=true;const u=$('ui'),s=Math.min(1,420/u.clientWidth);irisCv.width=u.clientWidth*s;irisCv.height=u.clientHeight*s;irisCv.style.opacity='';irisCv.hidden=false;se(hot?'gateb':'gate');
  if(calm){drawIris(0,hot,0);irisCv.style.opacity=0;await irisRun(160,k=>irisCv.style.opacity=k)}
  /* ふつう: だんだん速く。ボス: 太鼓に合わせて、3回に分けて迫る */
  else await irisRun(hot?780:430,k=>{let q;if(hot){const i=Math.min(2,k*3|0),p=k*3-i;q=[1,.62,.34,0];q=q[i]+(q[i+1]-q[i])*(1-(1-Math.min(1,p*1.5))**3)}else q=1-k*k*(1.6-.6*k);drawIris(q,hot,(1-q)*(hot?1.1:1.9))});
  drawIris(0,hot,0);const n=irisN;irisLd.hidden=false;await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));if(n!==irisN||irisCv.hidden)irisLd.hidden=true;await job}
/* 場面を作ったあと、2回描いてから開く(はじめて描く時の重さを、黒い間に済ませる) */
async function gateOpen(){irisStop=false;for(let i=0;i<2;i++)await new Promise(r=>requestAnimationFrame(r));irisLd.hidden=true;const hot=irisHot;irisRun(calm?160:hot?420:300,k=>{if(calm)irisCv.style.opacity=1-k;else drawIris(1-(1-k)**2,hot,(1-k)*.9)}).then(ok=>{if(ok)irisCv.hidden=true})}
const gateOff=()=>{irisStop=false;irisN++;irisCv.hidden=irisLd.hidden=true};
/* ---------- 対戦への入り口 ---------- */
const any=()=>Object.keys(FIELDS)[Math.random()*5|0];
let stNow=1;
async function go(){const id=++run;prep();await gate(!!F.boss,ready(P,F,...(pair?[pair]:[])));if(id!==run)return gateOff();cast(P,F);zoom=1;spin=0;setField(vs?any():worldOf(stNow).fields[nodeAt(stNow)]);$('nodes').hidden=true;if(F.boss)mood('boss');await gateOpen();if(id!==run)return gateOff();jumpIn(F.boss?[me]:acts);if(F.boss){await intro();if(mode!=='intro')return}battle()}
/* 冒険のステージに挑む。ボスの前には会話が入る */
async function goStage(st){if(needX(st)&&!isBoss(st)&&!xmPow(S,S.sel)&&!await needBox())return;if(isBoss(st)&&!await pairBox(st))return;stNow=st;const W=worldOf(st);if(isBoss(st)&&st===frontOf(S,st)&&lapAt(st)===0){setLand(W.land);mood('boss');if(!await talk(W.before))return}go()}
/* ボスの登場シーン */
async function intro(){const id=++run;$('bname').innerHTML=`<small>${worldOf(stNow).name} ${TYPES[F.type].name}属性</small>${plate(F.name,npTone(F.look||F.id,F.type),46)}`;show('intro');me.root.visible=false;let done;const tap=new Promise(r=>done=r);$('intro').onclick=()=>done();
  bgm('boss');se('warn');foe.root.position.y=calm?0:4;
  await Promise.race([tap,(async()=>{if(!calm){await tween(520,k=>{close=k;foe.root.position.y=4*(1-k*k)});se('big');se('roar');shake(.2);puff({at:foot(foe),n:26,r:.6,tile:['smoke','rock'],col:['#fffdf4','#d8c8a4','#8a6a5a'],v:5,dir:[0,.5,0],size:[.5,.5],life:.9,g:3,vr:4});puff({at:foot(foe),n:1,tile:'ring',col:['#fffdf4'],size:[.5,5],life:.5,drag:0});await tween(300,k=>arena.position.x=Math.sin(k*50)*.09*(1-k))}else close=1;await wait(1500)})()]);
  jobs.clear();for(const a of[me,foe])a.root.position.copy(a.home);arena.position.x=0;me.root.visible=true;tween(500,k=>close=1-k)}
$('gocpu').addEventListener('click',()=>{se('ok');if(choosing===2){if(!first){first=S.sel;home();return}return go()}adventure()});
$('gomap').addEventListener('click',()=>{if(walking||irisStop)return;se('ok');goStage(pick)});
const leave=()=>{run++;gateOff();pair=null;mateReady();$('deal').hidden=$('scenebtn').hidden=$('five').hidden=true;$('get').hidden=true;$('ring').hidden=true;spin=0;zoom=1;close=0;arena.position.x=0;jobs.clear();aim();dim(0);$('cutin').hidden=true;const two=vs;$('gname').hidden=true;guest.clear();const m=bout;bout=null;ally=null;m?friendHub():two?duo():adventure()};
$('back').addEventListener('click',()=>{se('tap');leave()});
$('again').addEventListener('click',()=>{se('ok');if(bout)return matchNext();vs?go():goAgain?goStage(stNow):leave()});let goAgain=false;

/* ---------- 対戦の流れ ---------- */
let P,F,busy=false,vs=false,chosen=null;
function prep(){pair=null;vs=choosing===2;if(vs){P=mine(first,true);F=mine(S.sel,true);P.short=P.name;F.short=F.name;P.who={n:'1人目 '+(S.nick||''),i:myFace()};F.who={n:'2人目',i:F.look};P.name='1人目 '+P.name;F.name='2人目 '+F.name}else{P=mine(S.sel,0,stNow);F=foeFor(stNow);mateId=F.boss?mateOf():'';if(mateId)pair=mine(mateId,0,stNow)}}
/* 形を読み終わるまで待つ(長くても4秒)。ボスに勝つと仲間になるキャラも、先に読んでおく */
const ready=async(...q)=>{if(!vs&&!bout&&q[1]?.boss)preload([worldOf(stNow).join]);await Promise.race([preload(q.map(o=>o.look||o.id)),wait(20000)])};
function hud(){$('top').className=F.boss?'b':'';if(F.boss)mood(F.angry?'angry':'boss');const hc=[P,F].map(hudCard),T0=$('top');T0.querySelectorAll('.ally').forEach(e=>e.remove());if(hc.some((d,i)=>T0.children[i]!==d))T0.replaceChildren(...hc);if(ally)$('top').insertAdjacentHTML('beforeend',bondBar());if(pair){$('top').insertAdjacentHTML('beforeend',pairBar());$('swap').onclick=()=>choose(SWAP)}
  const w=chosen?F:P;$('moves').querySelectorAll('.move').forEach((b,i)=>b.disabled=busy||!canUse(w,MOVES[w.moves[i]]));if($('combo'))$('combo').disabled=busy}
const hint=(m,t)=>{const k=m.pow?match(m.type,t.type):1;return k>1?'<em>有利</em>':k<1?'<em class="bad">不利</em>':''};
const MXB='<b class="mxb">MAX</b>';
function ask(q,t){$('moves').replaceChildren(...q.moves.map(id=>{const m=MOVES[id],b=document.createElement('button');const top=q.skl[id]>=MAX_SKILL;b.className='move'+(top?' mx':'');b.id='mv-'+id;b.style.setProperty('--c',TYPES[m.type].color);b.innerHTML=`<i style="background-image:url(${iconOf(id)})"></i>${top?MXB:''}<span>${m.name}<small>${q.rest&&holds(m)?'あと1回休み':brief(m)}</small></span>${hint(m,q===P?F:P)}`;b.addEventListener('click',()=>choose(m));return b}));
  if(ally&&bond>=BOND){const b=document.createElement('button');b.className='main big';b.id='combo';b.textContent=COMBO.name;b.addEventListener('click',()=>{bond=0;choose(COMBO)});$('moves').prepend(b)}hud();$('msg').textContent=t||`${q.name}の技を選んでください。`}
/* 友達対戦では2人が順番に選んでから、いっしょに動く */
function choose(m){if(busy)return;se('ok');if(!vs)return turn(m,foeThink(F,P));if(!chosen){chosen=m;ask(F,`スマホを渡して、${F.name}の技を選んでください。`)}else{const a=chosen;chosen=null;turn(a,m)}}
function battle(){loadCues();run++;turns=0;busy=false;chosen=null;show('fight');bgm(F.boss?'boss':!vs&&!bout&&chOf(stNow)?'fight2':'fight');ask(P,F.boss?`${F.name}があらわれた！`:'')}
/* ---------- 輪が重なる瞬間をねらう ----------
   結果は4つ。PERFECT=虹色 NICE=金 CLOSE=青 BAD=灰色。どれも、輪を止めて、文字と威力を短く見せる */
const JUDGE=[{d:.055,mul:1.3,k:'just',t:'PERFECT!',ms:760},{d:.14,mul:1.1,k:'good',t:'NICE!',ms:460},{d:.28,mul:.8,k:'near',t:'CLOSE',ms:460},{d:9,mul:.8,k:'off',t:'BAD',ms:460}];
function timing(a){if(calm)return Promise.resolve(1);
  return new Promise(r=>{const el=$('ring'),go=el.querySelector('.go'),j=$('judge'),t0=performance.now(),D=1000,A=.72;el.className='';j.replaceChildren();el.hidden=false;let raf,done=false;
    const end=k=>{if(done)return;done=true;cancelAnimationFrame(raf);el.onpointerdown=null;removeEventListener('keydown',key);const d=Math.abs(k-A),q=JUDGE.find(q=>d<q.d);go.style.scale=1+(A-Math.min(k,1))*2.1;
      judge(q,k<A,a);setTimeout(()=>{if(!el.hidden)el.hidden=true;el.className='';j.replaceChildren();r(q.mul)},q.ms)};
    const pos=()=>(performance.now()-t0)/D,key=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();end(pos())}};
    const f=()=>{const k=pos();if(k>=1)return end(1);go.style.scale=1+(A-k)*2.1;el.classList.toggle('now',Math.abs(k-A)<.055);raf=requestAnimationFrame(f)};f();
    el.onpointerdown=e=>{e.preventDefault();end(pos())};setTimeout(()=>done||addEventListener('keydown',key),120)})}
const RAINBOW=['#ff5f8f','#ffb02e','#ffe95c','#5cf0a0','#5cc8ff','#b07cff'];
function judge(q,early,a){const el=$('ring'),j=$('judge'),just=q.k==='just',add=(c,css='')=>{const e=document.createElement('i');e.className=c;e.style.cssText=css;j.append(e);return e};el.className='is '+q.k;
  se({just:'just',good:'coin',near:'ok',off:'back'}[q.k]);
  if(just||q.k==='good')add('burst').animate([{transform:'scale(.3) rotate(0)',opacity:1},{transform:`scale(${just?1.5:.8}) rotate(50deg)`,opacity:0}],{duration:just?760:420,easing:'cubic-bezier(.1,.7,.3,1)',fill:'both'});
  for(let i=0;i<(just?3:q.k==='good'?1:0);i++)add('wave').animate([{transform:'scale(.9)',opacity:1},{transform:`scale(${2.2+i*1.3})`,opacity:0}],{duration:460+i*140,delay:i*70,easing:'ease-out',fill:'both'});
  if(just){add('edge').animate([{opacity:0},{opacity:1,offset:.15},{opacity:0}],{duration:740,fill:'both'});
    for(let i=0;i<18;i++){const t=i/18*6.283,R=105+Math.random()*95;add('st',`background:${RAINBOW[i%6]}`).animate([{transform:'scale(.4)',opacity:1},{transform:`translate(${Math.cos(t)*R}px,${Math.sin(t)*R}px) rotate(${200+i*20}deg) scale(1.1)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(t)*R*1.15}px,${Math.sin(t)*R*1.15+16}px) rotate(420deg) scale(0)`,opacity:0}],{duration:700,easing:'cubic-bezier(.1,.8,.3,1)',fill:'both'})}
    shake(.09);navigator.vibrate?.([20,30,50]);if(a)puff({at:mid(a),n:30,r:.4,tile:['star','spark'],col:RAINBOW,v:4.2,size:[.36,.04],life:.75,vr:5,add:.5})}
  const w=document.createElement('p');w.innerHTML=`<strong>${just?[...q.t].map((c,i)=>`<span style="color:${['#ff8fb4','#ffb27a','#ffe066','#a8f58a','#7af0d0','#8adcff','#c8a8ff','#ff9fe0'][i]}">${c}</span>`).join(''):q.t}</strong><small>${q.mul<1?(early?'EARLY　':'LATE　'):''}威力${q.mul}倍</small>`;j.append(w);
  w.animate(just?[{transform:'scale(2.4)',opacity:0},{transform:'scale(.92)',opacity:1,offset:.22},{transform:'scale(1.08)',offset:.36},{transform:'scale(1)',opacity:1}]:[{transform:'scale(.6)'},{transform:'scale(1.12)',offset:.3},{transform:'scale(1)'}],{duration:just?520:380,easing:'ease-out'})}
const line2=async(t,ms=750)=>{$('msg').textContent=t;await wait(ms)};
async function perform(a,b,A,B,m,mul,id){const live=()=>id===run,th={...THEME[m.type],k:m.type},big=m.cost>=3||m.r>=5||m.mega,melee=m.act==='lunge';$('msg').textContent=`${A.name}の「${m.name}」！`;
  if(big)dim(m.r>=5||m.mega?.95:.82,th.dark);if(m.r>=5||m.mega){aim(mid(a),.62);await cutin(A,m);if(!live())return}
  se(m.pow?melee&&!big?'step':m.type:m.heal?'heal':'up');
  await(MOVEFX[m.id]||FX[m.act])(a,b,th,big);if(!live())return;
  const h0=B.hp,r=useMove(A,B,m,mul,field),end=B.hp;
  if(r.miss){puff({at:mid(b),n:6,tile:'smoke',col:['#fffdf4'],v:1.5,size:[.4,.8],life:.5});if(r.dodged||r.slip)ghost(b,'#ffffff');pop(b,r.dodged?'かわした':r.slip?'よけた':'はずれ');if(melee)await goHome(a);dim(0);aim();hud();await line2(r.dodged?`${B.name}は攻撃をかわした！`:r.slip?`${B.name}は素早くよけた！`:'技は外れてしまった。');return}
  if(r.hits.length){if(r.crit)critShow(b);B.hp=h0;for(const d of r.hits){B.hp=Math.max(end,B.hp-d);hud();pop(b,d);impact(b,th,big&&r.hits.length<3||m.mega,r.blocked);se(r.blocked?'guard':big&&r.hits.length<3?'big':'hit');if(r.hits.length>1)await wait(140);if(!live())return}
    B.hp=end;hud();if(big)navigator.vibrate?.(60);await Promise.all([hurt(b,big),melee&&goHome(a)]);dim(0);aim();if(!live())return;
    if(r.blocked)await line2(`${B.name}は攻撃をふせいだ！`,500);else if(r.t!==1)await line2(r.t>1?'相性がいい！大ダメージ！':'相性が悪い。ダメージがへった。',650);if(!live())return}
  dim(0);aim();
  if(r.read)await line2(`${A.name}は動きを見切った！かわせない！`,600);if(!live())return;
  if(r.first)await line2(`特性「${A.tr.name}」！ ${A.name}の先制攻撃！`,600);
  if(r.saved&&!await saveShow(b,B,id))return;
  if(r.back){pop(a,r.back);hud();await hurt(a);await line2(`カウンター！${r.back}ダメージを返した！`);if(r.rose&&!await saveShow(a,A,id))return}
  if(r.heal){if(m.pow)se('heal');pop(a,'+'+r.heal);hud();await wait(450)}
  if(!live())return;const t=[m.up&&`${A.name}のこうげきが上がった！`,m.df&&`${A.name}のまもりが上がった！`,r.burn&&`${B.name}はやけどした！`,r.wiped&&`${B.name}の強化が消えた！`,m.evade&&`${A.name}は次の攻撃をかわすかまえだ！`,r.stun&&`${B.name}は次のターン動けない！`,r.warded&&`${B.name}には、まだ止める技がきかない！`,r.seal&&`${B.name}の大技を封じた！`,r.wound&&`${B.name}は体力を回復できなくなった！`,r.stole&&`エネルギーを${r.stole}うばった！`].filter(Boolean);hud();if(r.stun)zapHit(b,B);for(const x of t){await line2(x);if(!live())return}}
/* 装備の特性で、倒れずにこらえた */
async function saveShow(a,A,id){if(id!==run)return false;se('charge');hud();circle(foot(a),'#ffcf3a',1.1,1100);pillar(foot(a),'#ffe9ad',.8,3.6,1100);pop(a,A.tr.name);await line2(A.tr.revive?`特性「${A.tr.name}」！ ${A.name}は光につつまれて復活した！`:`特性「${A.tr.name}」！ ${A.name}はこらえた！`,1200);return id===run}
/* ボスは体力が半分になると怒る */
async function rage(live){if(F.boss&&F.hp&&!F.angry&&F.hp<=F.max/2){F.angry=true;hud();se('roar');shake(.16);foe.flash.value=1;aim(mid(foe),.72);await tween(600,k=>{foe.root.scale.setScalar(foe.z*(1+Math.sin(k*Math.PI*3)*.08+k*.08));puff({at:mid(foe),n:3,r:.5,tile:['flame','smoke'],col:['#ff5a24','#ffb02e','#5a1420'],v:3,dir:[0,1,0],spread:.5,size:[.5,.1],life:.6,add:.3})});if(!live())return false;await line2(`${F.name}が怒りだした！こうげきが上がった！`,1100);aim();if(!live())return false}return true}
async function turn(m,fm){busy=true;turns++;const id=run,live=()=>id===run;const pm=P.stun?null:m,em=F.stun?null:fm;hud();if(pm?.swap&&!await swapIn(id))return;
  for(const [q,a,b,B,mv] of[[P,me,foe,F,pm],[F,foe,me,P,em]])if(mv?.guard){useMove(q,B,mv,1,field);shieldOn(a);$('msg').textContent=`${q.name}の「${mv.name}」！`;se('guard');hud();await wait(600);if(!live())return}
  /* 素早さが高いほうから動く */
  const seq=[[me,foe,P,F,pm,true],[foe,me,F,P,em,vs]];if(!goesFirst(P,F))seq.reverse();
  for(const [a,b,A,B,mv,man] of seq){if(!A.hp||!B.hp)continue;
    if(!mv){zapHit(a,A);A.stun=false;hud();await line2(`${A.name}は動けない！`,900);if(!live())return;continue}if(mv.guard||mv.swap)continue;
    if(mv.charge){se('charge');$('msg').textContent=`${A.name}が力をためている…！`;dim(.85,'#4a0f1c');{const th={...THEME.fire,k:'fire'};pillar(foot(a),'#ff5a24',1.1,3.4,1000);shake(.05);await gather(a,th,true);await gather(a,th,true)}dim(0);aim();if(!live())return;continue}
    let mul=1;/* 1台を交代で使う対戦では、タップなしで進む */if(mv.pow&&man&&!vs){mul=await timing(a);if(!live())return}else await wait(250);if(!live())return;
    if(mv.mega){await line2(`${A.name}の必殺技！`,700);if(!live())return}
    A.late=A.stun;await perform(a,b,A,B,mv,mul,id);A.late=false;if(!live())return;
    if(!await rage(live))return}
  if(ally){await allyTurn(id);if(!live()||!await rage(live))return}
  acts.forEach(a=>{if(a.sh)a.root.remove(a.sh);a.sh=null});
  for(const [q,a] of[[P,me],[F,foe]]){const live0=(P.hp||pair?.hp)&&F.hp,d=live0?endTurn(q):0;if(d){pop(a,d);puff({at:mid(a),n:12,r:.4,tile:'flame',col:THEME.fire.col,v:1.4,dir:[0,1,0],spread:.4,size:[.45,.05],life:.6,add:.5});a.flash.value=.5;hud();await line2(`${q.name}はやけどのダメージを受けた。`);if(!live())return}
    if(q.rose&&!await saveShow(a,q,id))return;if(live0&&q.mend){pop(a,'+'+q.mend);puff({at:mid(a),n:8,r:.4,tile:'plus',col:['#8ff0c0','#ffffff'],v:1,dir:[0,1,0],spread:.3,size:[.24,.05],life:.7,add:.4});hud()}}
  if(!P.hp&&F.hp&&pair?.hp&&!await swapIn(id,1))return;
  if(!P.hp||!F.hp)return finish(id);
  busy=false;ask(P,vs?'':P.stun?`${P.name}は動けない。どれかを押すとターンが進みます。`:F.boss&&F.turn%4===3?'次に必殺技がくる！まもるなら今！':F.en>=3&&!F.boss?`${F.name}は大技をねらっている！`:'');
  /* 動けないときに、使えるボタンが必ず1つはあるようにする */
  if(P.stun&&!vs)$('moves').querySelectorAll('button').forEach(b=>b.disabled=false)}
/* よく使うキャラを、このスマホの中で数える(プロフィールに出す) */
const useCount=l=>{try{const u=JSON.parse(store.get('t3use')||'{}');for(const k of l)u[k]=(u[k]||0)+1;store.set('t3use',JSON.stringify(u))}catch{}};
async function finish(id){const live=()=>id===run,win=!F.hp,lose=win?foe:me,w=win?me:foe,boss=F.boss,st=stNow,isNew=win&&!vs&&st===frontOf(S,st)&&!bout;lose.down=true;lose.body.userData.blink(true);win||vs?aim():aim(mid(w),.86);bgm(null);
  /* 結果は動きの前に保存する */
  let txt='',ex=[],got=[],xp0=null,xq=null,wn=0,rx0=0;if(!vs&&!bout){const c=S.chars[S.sel];xp0={lv:c.lv,xp:c.xp};useCount(pair&&mateId!==S.sel?[S.sel,mateId]:[S.sel]);const rk=rankOf(st),n=win?30+rk*8:12,co=win?isNew?winCoins(rk,boss):Math.round(winCoins(rk,boss)/2):20,up=gainXp(c,n),c2=pair&&mateId!==S.sel?S.chars[mateId]:null,x2=xq=c2&&{lv:c2.lv,xp:c2.xp},up2=c2?gainXp(c2,n):0,gd=win?growDrop(isNew,boss):[0,0];addGrow(...gd);S.coins+=co;wn=n;rx0=S.rx||0;addRank(S,n);const md=win?matDrop(F.type,boss,isNew,boss&&(st>EV?worldOf(st)===EVENT.W2:chOf(st)&&w2(st)===WORLDS2.length-1)):[];md.forEach(k=>addMat(S,k));got.push(rzItem('coin','+'+co));if(win&&boss&&worldOf(st)===EVENT.W2){S.ew=(S.ew??(isNew?0:1+(S.sw||0)+(S.chars.sera?S.chars.sera.n-1:0)))+1;const r=window.rankWin?.();if(r)ex.push(`今日のランキング: ${r}勝目`)}if(win&&boss&&!isNew&&worldOf(st)===EVENT.W2&&kuroTry(S))got.push({...rzItem('kuro'),sub:'激レア',rare:2});gd.forEach((v,i)=>v&&got.push(rzItem(['drop','scroll','ore'][i],'×'+v)));md.forEach(k=>got.push({...rzItem(k,'×1'),sub:'進化の素材',...(k==='hs'?{rare:2}:{})}));if(!win||isNew)window.tally?.(`${win?'クリア':'負け'} ${st>EV?'クリスマス':chOf(st)?`第${2+(w2(st)/3|0)}章`:'第1章'} ${boss?'ボス':'ステージ'}${numOf(st)}`);if(isNew){if(st>EV)S.xm=locOf(st)+1;else if(chOf(st))S.stage2=locOf(st)+1;else S.stage++;fresh=1;for(const k of award(S))got.push(CHARS[k]?rzChar(k,'新しい仲間'):rzItem(k));if(boss&&lapAt(st)){/* 最後のボスでは、ポポロンも1段階上がる */for(const k of worldAt(st)===WORLDS.length-1?[WORLDS[worldAt(st)].join,'popo']:[WORLDS[worldAt(st)].join]){const q=S.chars[k];if(q&&q.n<=MAX_TOTSU){q.n++;got.push(rzChar(k,`凸${q.n-1}段階`,0))}}}}else if(win&&boss&&worldOf(st)===EVENT.W2&&!S.chars.sera){if(seraTry(S))got.push(rzChar('sera','新しい仲間',2));else ex.push(`セラフィは、また影にとらわれた……。<br>${seraWord(S)}`)}else if(win&&boss&&st>EV){/* イベントのボスは、たおすたびに限定キャラの凸が上がる */const j=worldOf(st).join,q=S.chars[j];if(q&&q.n<=MAX_TOTSU){if(evoNeed(j)[0]==='hs'&&q.n===1){addMat(S,'hs');got.push({...rzItem('hs','×1'),sub:'進化の素材',rare:2})}q.n++;got.push(rzChar(j,`凸${q.n-1}段階`,1))}}save();
    if(canEvo(S.sel)&&!up)ex.push(`${CHARS[S.sel].name}が進化できるようになった！`);if(c2&&canEvo(mateId))ex.push(`${CHARS[mateId].name}が進化できるようになった！`)}
  if(boss&&win)for(let i=0;i<4;i++){aim(mid(foe),.7);foe.flash.value=1;shake(.1);se('big');puff({at:mid(foe),n:14,r:.6,tile:['flame','smoke','star'],col:['#fff3a0','#ffb02e','#ff6a1e','#fffdf4'],v:5,size:[.7,.1],life:.7,add:.2});burst(mid(foe),i%2?'#ffd02e':foe.color,18);await tween(240,k=>foe.body.position.x=Math.sin(k*30)*.1);if(!live())return}
  await tween(500,k=>{lose.body.rotation.z=k*k*1.45;lose.body.position.y=k*.25});if(!live())return;if(boss&&win){mood();aim()}
  /* 勝った時は、決めポーズ(vic.js)。負けたキャラは光になって消える */
  if((win||vs)&&!calm){const m=mid(lose).setY(.4);puff({at:m,n:24,r:.5,tile:['glow','spark'],col:['#ffffff',lose.color],v:1.7,dir:[0,1,0],spread:.35,size:[.3,.03],life:.8,add:.7});lose.root.visible=false;await victory(w,win&&pair?mate:null,live);if(!live())return}
  se(win||vs?'win':'lose');burst(mid(w),'#ffd02e',26);if(win||vs)puff({at:mid(w).add(V3(0,2.1,0)),n:46,r:1.3,tile:['petal','spark','star'],col:['#ff7fb0','#ffe27a','#7fe0ff','#8fe04a','#ffffff'],v:.9,dir:[0,-1,0],spread:.5,size:[.2,.14],life:2.4,drag:.4,vr:5,delay:.7});
  if(bout)return matchEnd(win);
  $('emsg').textContent=vs?`${win?P.name:F.name}の勝利！`:win?boss?'ボス撃破！':'勝利！':'敗北';if(!win&&!vs)bgm('lose');$('exp').innerHTML=xp0?rzHtml({who:[{id:S.sel,x0:xp0,n:wn},...(xq?[{id:mateId,x0:xq,n:wn}]:[])],got,notes:ex,rank:rankRow(rx0,S.rx)}):'';$('end').classList.toggle('rz',!!xp0);$('end').classList.toggle('lose',!win);$('end').scrollTop=0;$('loot').replaceChildren();$('next').hidden=false;goAgain=!win||!isNew;$('again').textContent=vs?'もう一度':goAgain?'もう一度いどむ':'冒険をつづける';$('back').textContent=vs?'もどる':'地図へ';$('back').hidden=!vs&&!goAgain;$('next').className=$('back').hidden?'':'two';$('again').className=$('back').hidden?'main big':'main';
  /* 次に進むワールドのアイテムになる。ボスのあとは、次のワールドの1個目 */
  const nst=frontOf(S,st),bag=wbAt(S,nst);if(isNew&&worldOf(nst)){$('exp').insertAdjacentHTML('beforeend',`<p class="rzp">ごほうびを1つ選んでください。<br>${boss?'次のワールド':'このワールド'}で使えます。</p>`);$('next').hidden=true;
    const can=Object.keys(ITEMS).filter(k=>!ITEMS[k].gift&&(!ITEMS[k].max||(S.bag[k]||0)+(bag[k]||0)<ITEMS[k].max)&&(k!=='lunch'||S.chars[S.sel].lv<MAX_LV)).sort(()=>Math.random()-.5).slice(0,3);
    $('loot').replaceChildren(...can.map(k=>{const b=document.createElement('button');b.innerHTML=`${artOf(k)}${ITEMS[k].name}<small>${ITEMS[k].note}</small>`;b.addEventListener('click',async()=>{const c=S.chars[S.sel];let t=`${ITEMS[k].name}を手に入れた！`;let x0=null;if(k==='lunch'){x0={lv:c.lv,xp:c.xp};if(!gainXp(c,40))x0=null}else wbAdd(S,nst,k);save();se('chest');$('loot').replaceChildren();$('exp').querySelector('.rzp')?.remove();rzAdd({...rzItem(k),sub:'ごほうび'});$('next').hidden=false;await showItem(k,ITEMS[k].note+(k!=='lunch'&&wbAt(S,nst)[k]>1?`（${wbAt(S,nst)[k]}個目）`:''),true);if(x0)await charLevel(S.sel,x0,{lv:c.lv,xp:c.xp})});return b}))}
  show('end');if(xp0){const l=$('loot').querySelectorAll('button');l.forEach(b=>b.disabled=true);wait(calm?100:1100).then(()=>battleXp(xp0,xq&&{id:mateId,x0:xq})).then(()=>l.forEach(b=>b.disabled=false))}}

/* ---------- アイテムの絵 ---------- */
const ART={
  fang:'<path d="M26 20c14-8 34-8 46 0-2 26-12 48-34 62-3-22-10-40-12-62z" fill="#fffdf4"/><path d="M58 17c6 1 10 2 14 3-2 26-12 48-34 62 14-20 20-40 20-65z" fill="#e6d9bd" stroke="none"/><path d="M24 14c16-8 36-8 50 0l-2 12c-14-7-32-7-46 0z" fill="#ff7f8f"/><path d="M38 34c0 8 1 16 3 22" stroke="#fff" stroke-width="5"/>',
  stone:'<path d="M14 58 24 30l24-14 26 10 10 28-14 24-36 4z" fill="#a9b3c4"/><path d="M24 30l24-14 26 10-22 16z" fill="#dfe6f0" stroke="none"/><path d="M52 42l22-16 10 28-14 24z" fill="#7f8aa0" stroke="none"/><path d="M24 30l28 12 22-16M52 42l18 36M52 42 34 82" stroke-width="3"/><path d="M14 58 24 30l24-14 26 10 10 28-14 24-36 4z"/>',
  berry:'<path d="M48 34c22-14 36 4 32 22-4 18-18 28-32 28S20 74 16 56c-4-18 10-36 32-22z" fill="#f2453d"/><path d="M66 32c14 2 17 13 14 24-4 18-18 28-32 28 16-10 24-28 18-52z" fill="#b8202e" stroke="none"/><ellipse cx="32" cy="48" rx="7" ry="10" fill="#ffb3a8" stroke="none" transform="rotate(20 32 48)"/><path d="M48 36c0-10 3-16 9-22" stroke-width="6"/><path d="M52 24c6-14 20-14 28-10-4 12-16 18-28 10z" fill="#6fcf4a"/>',
  cell:'<rect x="38" y="10" width="20" height="10" rx="3" fill="#dfe6f0"/><rect x="24" y="18" width="48" height="66" rx="9" fill="#ffd02e"/><path d="M24 60h48v15a9 9 0 0 1-9 9H33a9 9 0 0 1-9-9z" fill="#2f86f0"/><path d="M53 26 35 52h11l-5 20 21-28H50z" fill="#fff"/><path d="M12 30 6 26M12 48H4M84 30l6-4M84 48h8" stroke="#ffb02e"/>',
  lunch:'<rect x="12" y="36" width="72" height="44" rx="10" fill="#e2412c"/><rect x="19" y="42" width="58" height="31" rx="6" fill="#fffdf4"/><path d="M19 48a6 6 0 0 1 6-6h24v31H25a6 6 0 0 1-6-6z" fill="#fff"/><path d="M27 66c0-14 16-14 16 0z" fill="#20243a" stroke="none"/><circle cx="35" cy="52" r="4" fill="#e2412c" stroke="none"/><circle cx="60" cy="52" r="7" fill="#ffd02e" stroke-width="3"/><path d="M53 70c2-10 8-8 10-2 3-6 9-5 10 2z" fill="#5fcc52" stroke-width="3"/><path d="M49 42v31" stroke-width="3"/><path d="M34 26c-4-6 4-8 0-14M48 26c-4-6 4-8 0-14M62 26c-4-6 4-8 0-14" stroke="#c9b48a"/>',
  pot:'<path d="M14 44h68c0 26-10 38-34 38S14 70 14 44z" fill="#54363e"/><path d="M14 50H6M82 50h8" stroke-width="8"/><ellipse cx="48" cy="44" rx="34" ry="11" fill="#ffb02e"/><path d="M26 42c2-14 16-18 22-8 8-10 22-4 22 8-12 7-32 7-44 0z" fill="#8c3a6a"/><path d="M34 38c4-6 9-6 12-1M54 36c4-4 9-3 11 2" stroke="#ffd84a" stroke-width="4"/><path d="M36 22c-4-6 4-8 0-14M52 20c-4-6 4-8 0-14" stroke="#c9b48a"/><path d="M30 86c4-8 8-8 10-2 3-9 12-9 15 0 3-6 7-5 10 2z" fill="#ff6a1e"/>',
  pearl:'<path d="M10 50C14 22 30 10 48 10s34 12 38 40c-20-10-56-10-76 0z" fill="#ff9fd4"/><path d="M48 12v30M30 17l6 26M66 17l-6 26M18 30l8 16M78 30l-8 16" stroke-width="3"/><path d="M8 54c22-10 58-10 80 0-4 20-20 30-40 30S12 74 8 54z" fill="#ff7fb8"/><circle cx="48" cy="54" r="17" fill="#eef6ff"/><path d="M58 42c8 8 6 22-6 28 4-10 6-18 6-28z" fill="#b9c8f0" stroke="none"/><circle cx="42" cy="48" r="5" fill="#fff" stroke="none"/><path d="M80 18v14M80 18l9-4v13" stroke="#7a52d8"/><circle cx="77" cy="32" r="3.5" fill="#7a52d8" stroke="#7a52d8"/>',
  acorn:'<path d="M20 42h56c2 24-14 36-28 44-14-8-30-20-28-44z" fill="#ffd02e"/><path d="M34 42h12l2 44c-10-6-18-18-14-44z" fill="#ff7fb0" stroke="none"/><path d="M46 42h14c2 22-4 36-12 44z" fill="#58c8ff" stroke="none"/><path d="M60 42h16c2 24-14 36-28 44 8-8 14-22 12-44z" fill="#5fcc52" stroke="none"/><path d="M20 42h56c2 24-14 36-28 44-14-8-30-20-28-44z"/><path d="M12 42c0-18 16-26 36-26s36 8 36 26c-18 6-54 6-72 0z" fill="#8a5a35"/><path d="M26 28l10 14M44 20l10 24M62 22l8 18M72 28 56 44M54 20 36 44M36 22 22 42" stroke-width="3"/><path d="M48 16c0-6 2-9 6-11" stroke-width="6"/>',
  lamp:'<path d="M34 22a14 12 0 0 1 28 0" stroke-width="5"/><path d="M28 22h40l6 12H22z" fill="#3a3178"/><path d="M26 34h44v38H26z" fill="#fff6c0"/><path d="m48 38 4.5 9.5 10.5 1.2-7.8 7 2.2 10.3L48 61l-9.400 5 2.200-10.300-7.800-7 10.500-1.200z" fill="#ffc21f" stroke-width="3"/><path d="M26 34v38M70 34v38" stroke-width="5"/><path d="M20 72h56l-4 12H24z" fill="#3a3178"/><path d="M12 44 6 41M12 60l-7 2M84 44l6-3M84 60l7 2" stroke="#ffb02e"/>',
  frostgem:'<path d="M48 8 76 30 68 72 48 88 28 72 20 30z" fill="#8fdcff"/><path d="M48 8 20 30l28 10z" fill="#e6fbff" stroke="none"/><path d="M48 40 76 30 68 72 48 88z" fill="#3f9be8" stroke="none"/><path d="M20 30l28 10 28-10M48 40v48M48 8 76 30 68 72 48 88 28 72 20 30z"/><path d="M36 50l-6 8M12 14l6 6M84 12l-7 7M10 62h8M80 60h8" stroke="#dff6ff"/>',
  shroom:'<path d="M40 52h20l5 30a15 9 0 0 1-30 0z" fill="#fff3d8"/><path d="M8 50C10 24 28 8 50 8s40 16 42 42c-14 10-70 10-84 0z" fill="#2f9a88"/><path d="M8 50c14 10 70 10 84 0-6 14-78 14-84 0z" fill="#ffe9a0"/><ellipse cx="34" cy="32" rx="8" ry="7" fill="#9ffce0"/><ellipse cx="62" cy="26" rx="9" ry="7" fill="#9ffce0"/><ellipse cx="74" cy="42" rx="6" ry="4" fill="#9ffce0"/>',
  geoheart:'<path d="M50 6l24 22-6 48-18 18-18-18-6-48z" fill="#7fdcff"/><path d="M50 6l24 22-24 10z" fill="#d8faff" stroke="none"/><path d="M50 38l24-10-6 48-18 18z" fill="#4a9af0" stroke="none"/><path d="M50 38v56M26 28l24 10 24-10" fill="none"/><path d="M24 50l-14 10 6 22 14 2zM76 50l14 10-6 22-14 2z" fill="#c8a0ff"/><path d="M50 46l6 12-6 12-6-12z" fill="#fff" stroke="none"/>',
  spring:'<path d="M50 10l8 10 12-5 4 12 13 2-2 13 11 8-8 10 5 12-12 5-2 13-13-2-8 9-10-8-12 4-5-12-13-2 2-13-10-8 8-10-5-12 12-5 2-13 13 2z" fill="#d89a48"/><circle cx="48" cy="50" r="25" fill="#4a5668"/><path d="M48 50m0-3a3 3 0 0 1 3 4c-3 6-12 4-12-3 0-9 12-13 18-6 8 9 0 23-12 22-15-1-21-18-13-29" fill="none" stroke="#ffe0a0" stroke-width="5"/>',
  hane:'<path d="M20 90C18 58 34 20 78 6c8 24-4 58-44 66z" fill="#dff2ff"/><path d="M18 92C28 62 46 34 72 14"/>',
  suzu:'<path d="M50 14c-20 0-26 16-28 34-1 12-6 18-12 24h80c-6-6-11-12-12-24-2-18-8-34-28-34z" fill="#ffcf4a"/><path d="M62 17c10 6 15 17 16 31 1 12 6 18 12 24H70c2-20 0-42-8-55z" fill="#e09a20" stroke="none"/><path d="M8 72h84v8H8z" fill="#ffe08a"/><circle cx="50" cy="86" r="8" fill="#b8641e"/><path d="M50 18C38 4 24 6 24 14s14 10 26 4c12 6 26 4 26-4S62 4 50 18z" fill="#e23a4a"/><path d="M34 34c-3 8-3 14-4 22" fill="none" stroke="#fff6c8" stroke-width="5"/>',
  cinder:'<path d="M14 62c0-16 14-24 34-24s34 8 34 24c0 14-14 24-34 24S14 76 14 62z" fill="#3a3440"/><path d="M22 60c4-10 14-14 26-14s22 4 26 14c-6 8-14 10-26 10s-20-2-26-10z" fill="#ff6a1e"/><path d="M48 6c4 16 20 22 20 40a20 20 0 0 1-40 0c0-10 8-14 10-24 6 4 8 8 8 12 4-8 6-18 2-28z" fill="#ff8a2a"/><path d="M50 30c2 8 9 11 9 19a11 11 0 0 1-22 0c0-7 9-9 13-19z" fill="#ffe9a0" stroke="none"/><path d="M20 74l12 6M64 82l12-8M34 66l6 6M58 72l6-6" stroke="#ffb84a" stroke-width="4"/>',
  wind:'<path d="M20 84C18 48 38 16 78 10c4 34-16 62-46 66z" fill="#4a63c8"/><path d="M78 10C46 26 32 50 28 78c30-6 52-32 50-68z" fill="#8fa6ff" stroke="none"/><path d="M12 92C22 62 42 34 72 18" stroke="#ffcf4a" stroke-width="5"/><path d="M60 42 48 44M52 56l-14 2M34 34l2 14M48 24l2 12" stroke="#20243a" stroke-width="3.5"/><path d="M70 60c10 0 14 6 10 12M62 74c12-2 20 6 14 14" stroke="#7ff0e4" stroke-width="4.5"/>',
  drop:'<path d="M48 8C62 30 76 42 76 60a28 28 0 0 1-56 0C20 42 34 30 48 8z" fill="#2fc7a0"/><path d="M48 8c6 26-14 34-14 52 0 12 6 22 14 28a28 28 0 0 1-28-28C20 42 34 30 48 8z" fill="#7ff0c8" stroke="none"/><path d="M48 40v30M36 54l12-14 12 14" stroke="#fffdf4" stroke-width="7"/><path d="M48 8C62 30 76 42 76 60a28 28 0 0 1-56 0C20 42 34 30 48 8z"/>',
  scroll:'<path d="M24 20h48v56H24z" fill="#f7e2ac"/><path d="M34 34h28M34 45h28M34 56h18" stroke="#a8743a" stroke-width="4"/><rect x="14" y="10" width="68" height="15" rx="7" fill="#9a4ae0"/><rect x="14" y="71" width="68" height="15" rx="7" fill="#9a4ae0"/><path d="M14 17h68M14 78h68" stroke="#d8a8ff" stroke-width="3"/><path d="m64 48 4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#ffc21f" stroke-width="3"/>',
  ore:'<path d="M10 60 30 34h44l14 26-12 22H22z" fill="#8fb4e0"/><path d="M30 34h44l-10 24H20z" fill="#d6e8ff" stroke="none"/><path d="M64 58l10-24 14 26-12 22z" fill="#4f74b0" stroke="none"/><path d="M20 58h44l12 24M64 58l10-24" stroke-width="3"/><path d="M40 52V20M27 32l13-14 13 14" stroke="#ffd25a" stroke-width="8"/><path d="M10 60 30 34h44l14 26-12 22H22z"/>',
  coin:'<circle cx="48" cy="48" r="36" fill="#ffd02e"/><circle cx="48" cy="48" r="25" fill="#ffe88a" stroke="#d99a12" stroke-width="4"/><path d="m48 32 5 11 12 1.300-9 8 2.600 12L48 58l-10.600 6.300 2.600-12-9-8 12-1.300z" fill="#ffb02e" stroke="none"/>',
  exp:'<path d="m48 10 11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z" fill="#7fe0ff"/><path d="m48 10 11 25 27 3-20 18 6 27-24-14z" fill="#3aa0f0" stroke="none"/><path d="m48 10 11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z"/>'};
const artOf=k=>PICS['#'+k]||!ART[k]?`<img class="art" alt="" src="${PICS['#'+k]}">`:artSvg(k);
const artSvg=k=>`<svg class="art" viewBox="0 0 96 96" fill="none" stroke="#20243a" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ART[k]}</svg>`;
/* 手に入れたものを大きく見せる。tap=trueなら、画面をタップするまで待つ */
async function showItem(k,sub,tap){const el=$('get'),it=ITEMS[k]||k,art=it.art||artOf(k);el.className=tap?'tap':'';el.innerHTML=`<div><i class="rays"></i>${art}</div>${tap?`<p><b>${it.name}</b><span>${sub}</span><small>タップでつづける</small></p>`:''}`;el.hidden=false;
  const im=el.querySelector('.art');if(!calm)im.animate(tap?[{transform:'scale(.2) rotate(-25deg)',opacity:0},{transform:'scale(1.18) rotate(6deg)',opacity:1,offset:.6},{transform:'none'}]:[{transform:'translateY(130px) scale(.1)',opacity:0},{transform:'translateY(-14px) scale(1.15)',opacity:1,offset:.6},{transform:'none'}],{duration:520,easing:'ease-out'});
  if(tap){await new Promise(r=>{const f=()=>{el.onclick=null;removeEventListener('keydown',f);r()};setTimeout(()=>{el.onclick=f;addEventListener('keydown',f)},250)});el.hidden=true}}
const chips=l=>l.map(([k,t])=>`<span class="chip">${artOf(k)}${t}</span>`).join('');
/* ---------- 育てる ----------
   成長のしずく=キャラの経験値、技の巻物=技のレベル。わざと別のアイテムにしている */
const growOf=k=>S.grow?.[k]|0,skill=id=>S.skill?.[id]||1;
const addGrow=(d,s,o=0)=>{S.grow||={drop:0,scroll:0};S.grow.drop+=d;S.grow.scroll+=s;if(o)S.grow.ore=(S.grow.ore|0)+o};
const growChips=(d,s,o)=>[['drop',d],['scroll',s],['ore',o]].filter(q=>q[1]).map(([k,n])=>[k,`${GROW[k].name}×${n}`]);
/* 「育成」の画面。キャラ、技、装備を、タブで切りかえて育てる。growFrom=キャラの画面から来た時だけ、もどるボタンを出す */
let growTab='char',growFrom=false,growSay='';const GTAB={gtc:'char',gtm:'move',gtg:'gear'};
function openGrow(tab,msg=''){growTab=tab||growTab;resetSet();gearReset();growFrom=mode==='home'&&choosing!==2&&hv==='one';growBox(msg)}
function growBox(msg=''){const enter=mode!=='grow';if(enter){show('grow');bgm('home');setField('open');choosing=1;first=null;solo(S.sel);hideMe()}
  const id=S.sel,c=CHARS[id],d=S.chars[id],many=Object.keys(S.chars).length>1;
  $('gwho').innerHTML=`<div class="gwr"><button id="gwp" aria-label="前のキャラ" ${many?'':'disabled'}>‹</button><img alt="" src="${PICS[lookOf(id)]}" style="${auraCss(auraN(d))}"><p><b>${nameOf(id)}</b><span>${tag(c.type)}<i class="stars">${stars(c.r)}</i></span><small>レベル${d.lv}</small></p>${growFrom?'<button id="gwb">もどる</button>':`<button id="gwch" ${many?'':'disabled'}>キャラを<br>えらぶ</button>`}<button id="gwn" aria-label="次のキャラ" ${many?'':'disabled'}>›</button></div>`;
  const step=n=>()=>{if(stepSel(n)){se('tap');resetSet();gearReset();growBox()}};$('gwp').onclick=step(-1);$('gwn').onclick=step(1);if(!growFrom)$('gwch').onclick=()=>{se('tap');whoBox()};else $('gwb').onclick=()=>{se('back');oneTab={char:'st',move:'mv',gear:'ge'}[growTab];oneView()};
  for(const k in GTAB)$(k).setAttribute('aria-selected',GTAB[k]===growTab);$('gwc').hidden=growTab!=='char';$('set').hidden=growTab!=='move';$('gwg').hidden=growTab!=='gear';
  if(growTab==='char')growChar(msg);else if(growTab==='move')drawSet(msg);else gearBox(msg,1)}
for(const k in GTAB)$(k).addEventListener('click',()=>{se('tap');growTab=GTAB[k];resetSet();gearReset();growBox()});
/* 育てるキャラをえらぶ窓。お気に入りを先に出す */
function whoBox(){const el=$('daily'),l=DEX.filter(k=>S.chars[k]).sort((a,b)=>(S.chars[b].fv|0)-(S.chars[a].fv|0));el.setAttribute('aria-label','キャラをえらぶ');el.innerHTML='<div class="panel grow whob"><h2>育てるキャラをえらぶ</h2><div class="picks"></div><button class="wide" id="gclose">とじる</button></div>';
  const shut=()=>{el.hidden=true;el.innerHTML=''};el.querySelector('.picks').append(...l.map(k=>pickCard(k,false,k===S.sel,k=>{S.sel=k;save();shut();resetSet();gearReset();growBox()})));$('gclose').onclick=()=>{se('back');shut()};el.hidden=false}
function growChar(msg){const el=$('gwc'),id=S.sel,c=S.chars[id],need=xpShow(c.lv,needXp(c.lv)),toNext=Math.max(1,Math.ceil(xpLeft(c)/GROW.drop.xp)),have=growOf('drop'),y=el.scrollTop;
  el.innerHTML=`<p class="lvl">${xpBar(c)}${isMax(c.lv)?'':`<small>${xpShow(c.lv,c.xp)}/${need}</small>`}</p><div class="nst">${statBars(id)}</div>
   <section class="gc"><div class="gh">${artOf('drop')}<p><b>${GROW.drop.name} ${have}個</b><small>${GROW.drop.note}</small></p></div>${isMax(c.lv)?'<p class="note">最大レベルです。しずくは、ほかのキャラに使えます。</p>':`<div class="two"><button id="gd1" ${have?'':'disabled'}>1個使う</button><button id="gdn" class="main" ${have>=toNext?'':'disabled'}>レベル${c.lv+1}まで<small>${toNext}個</small></button></div>`}${have||isMax(c.lv)?'':'<p class="note">対戦に勝つと、もらえます。</p>'}</section>
   <p class="fmsg" role="status">${msg}</p>${evoCard(id)}`;el.scrollTop=y;evoTap(el);
  const use=async n=>{const a={lv:c.lv,xp:c.xp};S.grow.drop-=n;const up=gainXp(c,n*GROW.drop.xp),b={lv:c.lv,xp:c.xp};save();el.querySelectorAll('button').forEach(b=>b.disabled=true);if(up)await charLevel(id,a,b);else await runGauge(el,xpSpan(a,b));if(mode!=='grow'||growTab!=='char'||S.sel!==id)return;growBox(up?`レベル${c.lv}になった！${isMax(c.lv)?'これで最大です！':''}`:`経験値+${n*GROW.drop.xp}`)};
  if($('gd1')){$('gd1').onclick=()=>use(1);$('gdn').onclick=()=>use(toNext)}}
/* 技のレベルを1つ上げる */
async function skillUp(m){const a=skill(m),id=S.sel;if(a>=MAX_SKILL||growOf('scroll')<scrollCost(a))return;S.grow.scroll-=scrollCost(a);(S.skill||={})[m]=a+1;save();document.querySelectorAll('#set button').forEach(b=>b.disabled=true);await moveLevel(m,a,a+1);if(mode==='grow'&&growTab==='move'&&S.sel===id)growBox(`${MOVES[m].name}がレベル${skill(m)}になった！`)}
/* 装備のレベルを1つ上げる。いるものは鍛錬石。かぶった時の「+1」とは別に、上がる強さが5%ずつふえる */
const glOf=g=>S.gl?.[g]||1;
async function gearLevelUp(g){const a=glOf(g),id=S.sel;if(!S.gear?.[g]||a>=MAX_GEAR||growOf('ore')<scrollCost(a))return;S.grow.ore-=scrollCost(a);(S.gl||={})[g]=a+1;save();document.querySelectorAll('#gwg button').forEach(b=>b.disabled=true);await gearLevel(g,a,a+1);if(mode==='grow'&&growTab==='gear'&&S.sel===id)growBox(`${GEARS[g].name}がレベル${glOf(g)}になった！`)}
/* ---------- レベルアップ ----------
   ゲージがのびて、いっぱいになると光って次のレベルへ進む。タップで最後まで飛ばせる */
const isMax=lv=>lv>=MAX_LV,xpChip=(a,n)=>isMax(a.lv)?[]:[['exp','経験値 +'+n]];
const xpSpan=(a,b)=>{const l=[];for(let lv=a.lv;lv<=b.lv;lv++)l.push({lv,from:isMax(lv)?1:lv===a.lv?a.xp/needXp(lv):0,to:isMax(lv)?1:lv===b.lv?b.xp/needXp(lv):1});return l};
const xpBar=(a)=>`<span class="xpl"><span class="lvn">レベル<b>${a.lv}</b></span><i class="xpg${isMax(a.lv)?' max':''}"><s style="width:${isMax(a.lv)?100:a.xp/needXp(a.lv)*100}%"></s></i></span>`;
/* boxの中のゲージを l のとおりに動かす。stop()がtrueになったら、すぐ最後まで進める */
async function runGauge(box,l,stop=()=>false,onUp=()=>{}){const s=box.querySelector('.xpg s'),g=s.parentNode,n=box.querySelector('.lvn b'),ups=l.length-1,D=ups>3?Math.max(110,1900/ups):620;
  for(let i=0;i<l.length;i++){const q=l[i];n.textContent=q.lv;if(!calm&&!stop()){se('fill');const t0=performance.now(),d=Math.max(90,D*Math.max(.35,q.to-q.from));await new Promise(r=>{const f=()=>{const k=stop()?1:Math.min(1,(performance.now()-t0)/d);s.style.width=(q.from+(q.to-q.from)*(ups>3?k:1-(1-k)**2))*100+'%';k<1&&box.isConnected?requestAnimationFrame(f):r()};f()})}s.style.width=q.to*100+'%';
    if(i<ups){n.textContent=l[i+1].lv;if(!stop()){se('up');onUp(l[i+1].lv);if(!calm){g.animate([{boxShadow:'0 0 0 0 #fff',filter:'brightness(3)'},{boxShadow:'0 0 22px 8px #ffe27a00',filter:'none'}],{duration:Math.min(420,D)});n.animate([{transform:'scale(1.9)'},{transform:'none'}],{duration:260});await wait(ups>3?30:200)}}}}}
/* 大きく見せる場面。rows=[名前, 前, 後] */
async function levelScene({pic,name,run:go,rows,word='レベルアップ！',more=''}){const el=$('lvup');let skip=false,close;const shut=new Promise(r=>close=r);
  el.innerHTML=`<div class="panel"><div class="lvp"><i class="rays"></i><img alt="" src="${pic}"></div><h2>${name}</h2>${go.html}<p class="lvw" hidden>${word}</p><table hidden>${rows.map(([n,a,b])=>`<tr><th>${n}</th><td>${a}</td><td>▶</td><td><b>${b}</b></td></tr>`).join('')}</table>${more?`<p class="lvm" hidden>${more}</p>`:''}<small>タップで進む</small></div>`;el.hidden=false;let done=false;
  el.onclick=()=>{if(done)close();else skip=true};const key=e=>{if(e.key==='Enter'||e.key===' '||e.key==='Escape'){e.preventDefault();el.onclick()}};addEventListener('keydown',key);
  const im=el.querySelector('img'),hop=()=>{if(!calm)im.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(-16px) scale(1.12)',filter:'brightness(1.8)'},{transform:'none'}],{duration:330,easing:'ease-out'})};
  await wait(calm?0:260);await go.play(el,()=>skip,hop);const w=el.querySelector('.lvw'),t=el.querySelector('table'),m=el.querySelector('.lvm');se('join');w.hidden=t.hidden=false;if(m)m.hidden=false;el.classList.add('on');hop();
  if(!calm){w.animate([{transform:'scale(2.4)',opacity:0},{transform:'scale(.94)',opacity:1,offset:.6},{transform:'none'}],{duration:380,easing:'ease-out'});t.querySelectorAll('tr').forEach((r,i)=>r.animate([{transform:'translateX(-24px)',opacity:0},{transform:'none',opacity:1}],{duration:240,delay:160+i*90,fill:'backwards'}))}
  await wait(320);done=true;await shut;removeEventListener('keydown',key);el.hidden=true;el.innerHTML='';el.classList.remove('on')}
/* キャラの経験値が入ったとき。a,b={lv,xp}(前と後) */
const statNum=q=>[q.max,Math.round(q.atk*100),Math.round(q.def*100),Math.round(q.spd*100)],statsAt=(id,lv=S.chars[id].lv,gear=S.chars[id].gear)=>{const c=S.chars[id];return statNum(newSide(id,{...c,lv,bag:S.bag,wb:wbAt(S,firstOf()),wear:gear?{id:gear,lv:S.gear[gear],gl:S.gl?.[gear]}:null}))},
  /* そのキャラだけの強さ(レベル、凸、進化)。装備とアイテムは入れない */
  ownStats=id=>statNum(newSide(id,{...S.chars[id],bag:{},wb:null,wear:null}));
function charLevel(id,a,b){const x=statsAt(id,a.lv),y=statsAt(id,b.lv);return levelScene({pic:PICS[lookOf(id)],name:nameOf(id),run:{html:xpBar(a),play:(el,stop,hop)=>runGauge(el,xpSpan(a,b),stop,hop)},rows:STATS.map(([n],i)=>[n,x[i],y[i]]),more:isMax(b.lv)&&!isMax(a.lv)?'最大レベルになった！':canEvo(id)?`${CHARS[id].name}が進化できるようになった！`:''})}
/* 技の巻物を使ったとき */
function moveLevel(id,a,b){const m=MOVES[id],v=lv=>{const k=movePower({mlv:S.moves,skl:{[id]:lv}},m);return m.pow?Math.round(m.pow*k*10)/10+(m.hits?`×${m.hits}`:''):Math.round(m.heal*k*100)+'%'},bar=`<span class="xpl"><span class="lvn">レベル<b>${a}</b></span><i class="xpg"><s style="width:0"></s></i></span>`;
  return levelScene({pic:iconOf(id),name:m.name,word:'技レベルアップ！',run:{html:bar,play:async(el,stop,hop)=>{await runGauge(el,[{lv:a,from:0,to:1},{lv:b,from:b>=MAX_SKILL?1:0,to:b>=MAX_SKILL?1:0}],stop,hop)}},rows:[[m.pow?'威力':'回復',v(a),v(b)]],more:b>=MAX_SKILL?'最大レベルになった！':''})}
/* 対戦のあと: 結果のカードの中でゲージを動かし、上がったら大きく見せる */
async function battleXp(a,mate){const one=async(id,a,big)=>{const c=S.chars[id],b={lv:c.lv,xp:c.xp},box=$('exp').querySelector(`[data-c="${id}"] .xpl`)||(big?$('exp').querySelector('.xpl'):null);if(big&&b.lv>a.lv)await charLevel(id,a,b);if(!box?.isConnected)return;if(big&&b.lv>a.lv)box.outerHTML=xpBar(b);else await runGauge(box.parentNode,xpSpan(a,b))};
  await one(S.sel,a,1);if(mate)await one(mate.id,mate.x0)}

/* 装備のレベルが上がった時 */
function gearLevel(g,a,b){const v=(k,l)=>Math.round(gearUp(g,k,S.gear[g],l)*10)/10+'%';return levelScene({pic:gearPic(g),name:GEARS[g].name,word:'装備レベルアップ！',run:{html:`<span class="xpl"><span class="lvn">レベル<b>${a}</b></span><i class="xpg"><s style="width:0"></s></i></span>`,play:async(el,stop,hop)=>{await runGauge(el,[{lv:a,from:0,to:1},{lv:b,from:b>=MAX_GEAR?1:0,to:b>=MAX_GEAR?1:0}],stop,hop)}},rows:STATS.filter(([,k])=>GEARS[g][k]).map(([n,k])=>[n,'+'+v(k,a),'+'+v(k,b)]),more:b>=MAX_GEAR?'最大レベルになった！':''})}
/* ---------- 戦いの結果 ----------
   手に入れたものを、真ん中の窓に一覧で出す。
   who=[{id,x0:{lv,xp},n}] 経験値が入ったキャラ  got=[{art,name,num,rare,sub}] もらったもの  notes=[文] お知らせ
   rare: 1=めずらしい(金) 2=とてもめずらしい(虹) */
const rzTile=(g,i=0)=>`<li class="${g.rare?'r'+g.rare:''}" style="--i:${i}"><span class="ra">${g.art}</span>${g.num?`<b>${g.num}</b>`:''}<small>${g.name}</small>${g.sub?`<em>${g.sub}</em>`:''}</li>`;
const rzItem=(k,num)=>({art:artOf(k),name:ITEMS[k]?.name||(k==='coin'?'コイン':GROW[k]?.name||MATS[k]?.name),num,rare:ITEMS[k]?.gift?1:0}),rzChar=(id,sub,rare=1)=>({art:avatar(lookOf(id)),name:nameOf(id),sub,rare});
const rzHtml=({who,got,notes=[],rank=''})=>`<div class="rzc">${who.map(({id,x0,n})=>`<div data-c="${id}">${avatar(lookOf(id))}<p><b>${nameOf(id)}</b>${isMax(x0.lv)?'':`<small>経験値 +${n}</small>`}${xpBar(x0)}</p></div>`).join('')}</div>${rank}${got.length?`<h3>手に入れたもの</h3><ul class="rzg">${got.map(rzTile).join('')}</ul>`:''}${notes.length?`<ul class="rzn">${notes.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}`;
/* 選んだごほうびを、一覧のうしろに足す */
const rzAdd=g=>{const l=$('exp').querySelector('.rzg');if(l)l.insertAdjacentHTML('beforeend',rzTile(g))};
/* ---------- 進化の前の確認 ----------  いるものと、持っている数を見てから進化する。足りない時は、手に入れ方を出す */
/* 次の進化。k: evo=レベルの進化 alt=アイテムの追加の進化 なし=もう進化しない */
const nextEvo=id=>{const c=CHARS[id],d=S.chars[id];return!d?null:c.evo&&!d.evo?'evo':c.alt&&d.evo&&d.dk==null?'alt':null};
/* アイテムがないとできない進化の名前(堕天進化など)。CHARS の alt.evo に書く。ないキャラは空 */
const itemEvo=id=>{const a=CHARS[id].alt,d=S.chars[id];return a&&d&&d.dk==null?a.evo:''};
/* そのレベルまでに、成長のしずくがあと何個いるか */
/* 素材の手に入れ方 */
const matWhere=k=>k==='hs'?'極か幻のキャラがかぶるたびに1個。最難関のボスも、まれに落とす':`${TYPES[MATS[k].t].name}属性の${k[0]==='c'?'ボス':'敵'}に勝つと落ちる。1回目は必ず、2回目からは40%`;
const dropsTo=(d,lv)=>{if(d.lv>=lv)return 0;let x=xpLeft(d);for(let l=d.lv+1;l<lv;l++)x+=needXp(l)*xpMul(l);return Math.max(1,Math.ceil(x/GROW.drop.xp))};
function evoBox(id){const k=canEvo(id)?'evo':itemEvo(id)?'alt':nextEvo(id);if(!k)return;const c=CHARS[id],d=S.chars[id],a=k==='alt',to=a?c.alt.look:id+'+',ready=a?canAlt(id):canEvo(id),now=mine(id),keep={...d};
  d.evo=1;if(a)d.dk=1;const nx=mine(id);S.chars[id]=Object.assign(d,keep);if(!('evo'in keep))delete d.evo;if(!('dk'in keep))delete d.dk;
  const n=dropsTo(d,c.evo.lv),have=growOf('drop'),row=(ok,pic,t,v,sub)=>`<li class="${ok?'ok':'ng'}">${pic}<p><b>${t}</b>${sub?`<small>${sub}</small>`:''}</p><strong>${v}</strong></li>`,
   rows=a?row(!!d.evo,avatar(d.evo?id+'+':id),d.evo?nameOf(id):'第二形態への進化',d.evo?'<em>進化ずみ</em>':`${d.lv}<i>/${c.evo.lv}</i>`,d.evo?'':'先に、第二形態へ進化させます')+row(!!S[c.alt.item],artOf(c.alt.item),ITEMS[c.alt.item].name,`${S[c.alt.item]?1:0}<i>/1</i>`,S[c.alt.item]?'使っても、なくなりません':'クリスマスのラスボスに2回目から勝つと、落ちることがある')
     :row(d.lv>=c.evo.lv,avatar(id),'レベル',`${d.lv}<i>/${c.evo.lv}</i>`,d.lv>=c.evo.lv?'':`対戦に勝つか、「育てる」で上がります`)+(d.ef?row(true,artOf(evoNeed(id)[0]),'素材','いりません','素材ができる前に、レベルが届いていたため'):(([k,q])=>row(matOf(k)>=q,artOf(k),MATS[k].name,`${matOf(k)}<i>/${q}</i>`,matWhere(k)))(evoNeed(id)))+(d.lv>=c.evo.lv?'':row(have>=n,artOf('drop'),GROW.drop.name,`${have}<i>/${n}</i>`,'レベルを上げるアイテム。対戦だけで上げれば、なくても進化できます')),
   st=[['体力','max'],['こうげき','atk'],['まもり','def'],['素早さ','spd']].filter(([,q])=>now[q]!=null&&(q!=='spd'||nx[q]!==now[q])).map(([t,q])=>{const f=q==='atk'||q==='def'?100:1,x=Math.round(now[q]*f),y=Math.round(nx[q]*f);return`<li><span>${t}</span><b>${x}</b><i>▶&#xFE0E;</i><b class="${y>x?'up':y<x?'dn':''}">${y}</b></li>`}).join('');
  const el=$('daily');el.setAttribute('aria-label',a?c.alt.evo:'進化');el.hidden=false;
  el.innerHTML=`<div class="panel evq" id="evq"><h2>${a?c.alt.evo:'進化'}</h2><div class="evf"><figure><img alt="" src="${PICS[lookOf(id)]}"><figcaption>${nameOf(id)}</figcaption></figure><b aria-hidden="true">▶&#xFE0E;</b><figure><img alt="" class="sh" src="${PICS[to]}"><figcaption>？？？</figcaption></figure></div><h3>進化に必要なもの</h3><ul class="evn">${rows}</ul><h3>進化すると</h3><ul class="evs">${st}</ul><div class="evb2">${!ready&&!a&&d.lv<c.evo.lv?'<button id="evx">とじる</button><button class="main" id="evup">育てる</button>':`<button id="evx">とじる</button><button class="main" id="evgo" ${ready?'':'disabled'}>${ready?'進化させる':'まだできません'}</button>`}</div></div>`;
  const shut=()=>{el.hidden=true;el.innerHTML=''};$('evx').onclick=()=>{se('back');shut()};if($('evgo'))$('evgo').onclick=()=>{shut();evolve(id)};if($('evup'))$('evup').onclick=()=>{se('tap');shut();S.sel=id;if(mode==='grow'){growTab='char';growBox()}else openGrow('char')}}
/* ---------- 大きく出る名前 ----------  書体は Reggae One(OFL)。使う文字だけを抜き出して theme.css に入れる(font/subset.py)。
   漢字は大きく、かなは小さく。ふち、光、中の色は属性ごと。長い名前は、画面に入る大きさにちぢめる */
const NPC={fire:['#ff4a1c','#ffe08a','#ff8a3c'],water:['#2a8cff','#d0e8ff','#7cc0ff'],leaf:['#17a85c','#d8ffe0','#6fe39a'],plain:['#d99a1e','#fff3c4','#ffd25e'],dark:['#ff2038','#ffd0cc','#ff8a80'],myth:['#a04cff','#f4dcff','#ff9ad8']};
const npTone=(id,type)=>id==='serad'||/^serad/.test(id)?'dark':CHARS[id?.replace?.('+','')]?.r===6||MOVES[id]?.r===6?'myth':type;
const plate=(t,tone='plain',max=50,w=Math.min(innerWidth,520)-26)=>{const c=[...t],k=q=>/[\u4e00-\u9fff々]/.test(q),u=c.reduce((n,q)=>n+(k(q)?1.2:q==='・'||/[a-z]/i.test(q)?.62:.96),0),[a,b,d]=NPC[tone]||NPC.plain;
  return`<span class="np" role="text" aria-label="${t}" style="font-size:${Math.min(max,w/u).toFixed(1)}px;--na:${a};--nb:${b};--nc:${d}">${c.map((q,i)=>`<b aria-hidden="true" class="${k(q)?'k':''}" data-c="${q}" style="--i:${i}"><u>${q}</u></b>`).join('')}</span>`};
/* ---------- 進化とオーラ ---------- */
/* 凸の段階ごとのオーラの色。5段階めは虹色 */
const AURA=['','#58c8ff','#58e07a','#ffd02e','#ff62c0','#ffffff'],auraName=['','みずいろ','みどり','きんいろ','ももいろ','虹色'];
const altNow=id=>S.chars[id]?.dk===1&&S.chars[id].evo?CHARS[id].alt:null;
const lookOf=id=>altNow(id)?.look||id+(S.chars[id]?.evo?'+':''),nameOf=id=>altNow(id)?.name||(S.chars[id]?.evo?CHARS[id].evo.name:CHARS[id].name),/* 追加の進化ができるか */canAlt=id=>{const c=S.chars[id],a=CHARS[id].alt;return!!(a&&c?.evo&&c.dk==null&&S[a.item])},/* 進化の素材が足りるか。ef=素材ができる前にレベルが届いていたキャラ */matOf=k=>S.mat?.[k]|0,matOk=id=>{const[k,n]=evoNeed(id);return!!S.chars[id]?.ef||matOf(k)>=n},canEvo=id=>{const c=S.chars[id];return!!c&&!c.evo&&c.lv>=CHARS[id].evo.lv&&matOk(id)},totsu=c=>Math.min(MAX_TOTSU,(c?.n||1)-1);
/* オーラを選ぶ: S.chars[id].au = 0(なし)〜5。選んでいない時は、いちばん新しい段階の色。見た目だけで、強さは変わらない */
const auraN=c=>{const n=totsu(c),a=c?.au;return Number.isInteger(a)&&a>=0?Math.min(a,n):n};
const auraCss=n=>n?n===5?'filter:drop-shadow(0 0 3px #ff62c0) drop-shadow(0 0 5px #58c8ff) drop-shadow(0 0 5px #ffd02e)':`filter:drop-shadow(0 0 3px ${AURA[n]}) drop-shadow(0 0 6px ${AURA[n]})`:'';
const pips=n=>`<span class="tp" aria-label="凸 ${n}段階">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}" style="--a:${i===5?'conic-gradient(#ff62c0,#ffd02e,#58e07a,#58c8ff,#ff62c0)':AURA[i]}"></i>`).join('')}</span>`;
/* 体のまわりの光。体と同じ形を少しふくらませて、炎のようにゆらす */
const auraMat=(n,w,pose=new T.Vector4(),rig=NORIG)=>new T.ShaderMaterial({uniforms:{rq:{value:rig.q},rp:{value:rig.p},beat,pose:{value:pose},limb:{value:limbOf(pose)},t:beat,c:{value:new T.Vector3(...hex(AURA[n]))},w:{value:w},rb:{value:n===5?1:0},z:{value:.55+n*.09}},side:T.BackSide,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  vertexShader:'uniform float t,w,beat;varying vec3 n,v;varying float y;'+rigCode+poseCode+'void main(){vec3 p=position;float k=sin(p.x*9.+t*3.)*sin(p.z*8.-t*2.6)*sin(p.y*7.-t*6.);p+=normal*(w*(1.+k*.55));p.y+=max(0.,normal.y+.35)*w*(.9+.7*sin(t*5.+p.x*7.+p.z*5.));{vec3 q1=normal;rigIt(p,q1);}poseIt(p);y=position.y;vec4 m=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;vec4 q=projectionMatrix*(m-vec4(0.,0.,.7,0.));gl_Position.z=q.z/q.w*gl_Position.w;}',
  fragmentShader:'uniform float t,rb,z;uniform vec3 c;varying vec3 n,v;varying float y;void main(){float e=smoothstep(.04,.6,abs(dot(normalize(n),normalize(v))));vec3 r=.62+.38*cos(6.283*(y*.55-t*.35+vec3(0.,.33,.67)));vec3 q=mix(c,r,rb);float a=e*z;gl_FragColor=vec4(mix(q,vec3(1.),.18)*a,a*.72);}'});
function addAura(body,look,n){if(!n)return;const put=M=>{for(const w of[.05,.11]){const m=new T.Mesh(M.geo,auraMat(n,w,body.userData.pose,body.userData.rig||undefined));m.renderOrder=w<.1?4:3;body.add(m)}};made[look]?put(made[look]):loadModel(look).then(put);body.userData.aura=n}
const RAIN=['#ff62c0','#ffd02e','#58e07a','#58c8ff','#b48cff'];
/* 段階が上がるほど、立ちのぼる光がふえる */
function runAura(o,n,z=1){if(!n||calm||Math.random()>.07+n*.05)return;const p=V3();o.getWorldPosition(p);const a=Math.random()*6.283,r=(.45+Math.random()*.3)*z;puff({at:V3(p.x+Math.cos(a)*r,p.y+.1+Math.random()*.6*z,p.z+Math.sin(a)*r),n:1,tile:n>=3?any1(['spark','glow']):'glow',col:n===5?RAIN:[AURA[n],'#ffffff'],v:1.1*z,dir:[0,1,0],spread:.08,size:[.2*z,.02],life:1,drag:.2,add:.7})}
/* 進化の場面 */
async function evolve(cid){const c=CHARS[cid],d=S.chars[cid];if(canAlt(cid)){d.dk=1;save();return evoScene(cid,cid+'+',c.alt.look,{from:c.evo.name,to:c.alt.name,th:{...THEME[c.type],dark:'#14020a',lite:'#ff3448',col:['#ff3448','#ff9a7a','#5a0a18']},lead:'<b>黒い羽根が、とけていく……</b><span>赤い闇が、もう一度めをさます。</span>',/* 第二形態から見た上がり方 */up:Object.fromEntries(Object.keys(EVO).map(k=>[k,Math.round(((100+c.alt.up[k])/(100+EVO[k])-1)*100)])),small:c.alt.evo})}
  if(!canEvo(cid))return;if(d.ef)delete d.ef;else{const[k,n]=evoNeed(cid);S.mat[k]-=n}d.evo=1;save();return evoScene(cid,cid,cid+'+',{from:c.name,to:c.evo.name,th:THEME[c.type],lead:`<b>${c.name}の力があふれだす！</b><span>光につつまれていく……</span>`,up:EVO,small:'進化'})}
/* 姿をかえる(追加の進化をしたあとは、いつでも) */
function swapForm(cid){const d=S.chars[cid];if(d?.dk==null)return;d.dk=d.dk?0:1;save();se('chest');home();if(!calm&&me){flashScreen(d.dk?'#3a0410':'#fff6dc',.6);puff({at:V3(0,1.1,0),n:36,tile:['petal','spark'],col:d.dk?['#ff3448','#2a0810']:['#ffffff','#ffe29a','#a8ffd8'],v:4,size:[.35,.05],life:1,vr:5,add:.3})}}
async function evoScene(cid,ka,kb,{from,to,th,lead,up,small}){const id=++run,c=CHARS[cid],d=S.chars[cid];await Promise.race([preload([ka,kb]),wait(3000)]);if(id!==run)return;show('join');ringOn(true);acts.forEach(a=>a.root.visible=false);mapG.visible=false;guest.clear();guest.scale.setScalar(1);$('jok').hidden=true;$('jmsg').innerHTML=lead;bgm(null);se('charge');
  const make=k=>{const b=new T.Group();creature(k,b);b.rotation.y=-Math.PI/2+.2;return b},a=make(ka),b=make(kb);guest.add(a,b);b.visible=false;dim(.9,th.dark);circle(V3(),'#ffffff',1.5,2700);
  await tween(2300,k=>{const f=Math.sin(k*k*k*60)>0&&k>.35;a.visible=!f;b.visible=f;for(const o of[a,b]){o.userData.flash.value=Math.min(1.15,k*2.4);o.rotation.y=-Math.PI/2+.2+k*k*12.566;o.position.y=Math.sin(k*Math.PI/2)*.25;o.scale.setScalar(1+Math.max(0,Math.sin(k*k*44))*.09*k)}if(!calm&&k>.3){shake(k*.03);kickA=Math.max(kickA,k*.12)}const t=k*30;for(let i=0;i<2;i++)puff({at:V3(Math.cos(t+i*3.14)*1.1,k*2,Math.sin(t+i*3.14)*1.1),n:1,tile:'spark',col:['#ffffff',th.lite],size:[.4,.05],life:.6,add:.6})});if(id!==run)return;
  for(const o of[a,b])o.scale.setScalar(1);a.visible=false;await shadowIn(b,th);if(id!==run)return;dim(.9,th.dark);b.visible=true;flashScreen('#fff',1);se('join');shake(.12);pillar(V3(),th.lite,1.3,4.2,1400);puff({at:V3(0,1,0),n:50,tile:['star','spark'],col:['#ffffff','#ffe27a',TYPES[c.type].color],v:6,size:[.45,.05],life:1.1,g:2,vr:5});addAura(b,kb,auraN(d));addHaki(b,kb);
  $('gname').innerHTML=`<small>${small}</small>${plate(to,npTone(kb,c.type))}`;$('gname').style.setProperty('--c',TYPES[c.type].color);$('gname').hidden=false;dim(0);await tween(900,k=>{b.userData.flash.value=1-k;b.position.y=.25*(1-k);b.scale.setScalar(1+Math.sin(k*3.14)*.14)});if(id!==run)return;landed(b);hakiBurst(V3(),b.userData.haki);aim();
  $('jmsg').innerHTML=`<b>${from}は、${to}に進化した！</b><span>体力+${up.hp}%、こうげき+${up.atk}%、まもり+${up.def}%${small==='進化'?'':'<br>「姿をかえる」で、いつでも元の姿にもどせます。'}</span>`;$('jok').hidden=false;await new Promise(r=>$('jok').onclick=()=>{se('ok');r()});$('gname').hidden=true;guest.clear();if(id===run)oneView()}

/* ---------- 覇気 ----------
   1=金と灰の火柱 2=黒い煙と赤い雷 3=黒い気と金の稲妻 4=藍の気と青白い稲妻 5=黒い気と赤い稲妻(取り憑かれた天使)。凸のオーラとは別に、いつも体から立ちのぼる。
   A=気の色 B=すじの色 d=1で黒い気 c=はじける時の色 bolt=体を走る稲妻の数。新しい極と幻は、かならず hk をつけて bolt を入れる */
const HK=[,{A:'#ff7a1e',B:'#ffe08a',d:0,c:'#ffc84a'},{A:'#0c0310',B:'#ff1430',d:1,c:'#ff1e3a',s:['#0a060e','#2a1230','#1a0a12'],p:['#ff1e3a','#ff8a5a']},
 {A:'#08080f',B:'#ffc02e',d:1,c:'#ffc83a',s:['#0a0a10','#22222e','#14120c'],p:['#ffe27a','#ffb02e'],bolt:6},{A:'#0a0628',B:'#7a6aff',d:1,c:'#8fd8ff',s:['#0a0620','#2a1c60','#141040'],p:['#8ff0ff','#c8a0ff'],bolt:8},
 {A:'#16020a',B:'#ff1c34',d:1,c:'#ff3448',s:['#0a0206','#2c0812','#16040c'],p:['#ff3448','#ff9a7a'],bolt:9}];
const hakiOf=look=>(CHARS[look.replace('+','')]||bossOf(look))?.hk||0;
const hakiMat=(k,pose=new T.Vector4())=>new T.ShaderMaterial({uniforms:{beat,t:beat,pose:{value:pose},limb:{value:limbOf(pose)},A:{value:new T.Vector3(...hex(HK[k].A))},B:{value:new T.Vector3(...hex(HK[k].B))},d:{value:HK[k].d}},side:T.BackSide,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  vertexShader:'uniform float t,beat,d;varying vec3 n,v,P;'+poseCode+'void main(){vec3 p=position;P=position;float k=sin(p.x*6.+t*4.)*sin(p.z*7.-t*3.4)*sin(p.y*5.-t*8.),up=max(0.,normal.y+.5);p+=normal*(.1+k*.06);p.y+=up*(.13+.13*sin(t*6.+p.x*8.+p.z*6.));poseIt(p);vec4 m=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;vec4 q=projectionMatrix*(m-vec4(0.,0.,.8,0.));gl_Position.z=q.z/q.w*gl_Position.w;}',
  fragmentShader:'uniform float t,d;uniform vec3 A,B;varying vec3 n,v,P;void main(){float e=smoothstep(.02,.55,abs(dot(normalize(n),normalize(v)))),w=sin(P.y*7.-t*9.+sin(P.x*9.+t*3.)*1.7+sin(P.z*8.-t*2.)*1.3),r=pow(1.-abs(w),mix(3.,16.,d))*step(.0,sin(t*13.+P.y*2.)+mix(1.,.45,d));vec3 c=mix(A,B,clamp(r+(1.-e)*mix(.5,.35,d),0.,1.));float a=e*mix(.8,.92,d);gl_FragColor=vec4(c*a+B*r*.35*d,a*mix(.45,.95,d));}'});
/* 体を走る稲妻。折れ線を何本か作り、1秒に十数回ずつ、ちがう所に作りなおす。全部で1つのメッシュなので軽い */
const boltMat=c=>new T.ShaderMaterial({uniforms:{c:{value:new T.Vector3(...hex(c))}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  vertexShader:'attribute vec3 tg;attribute vec2 sd;varying vec2 u;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vec2 t=(modelViewMatrix*vec4(tg,0.)).xy;t=normalize(t+vec2(1e-5));m.xy+=vec2(-t.y,t.x)*sd.x*.085;m.z+=.05;u=vec2(sd.x,sd.y);gl_Position=projectionMatrix*m;}',
  fragmentShader:'uniform vec3 c;varying vec2 u;void main(){float d=abs(u.x),k=smoothstep(.34,.12,d),h=pow(1.-min(d,1.),2.)*.75;float a=max(k,h)*u.y;gl_FragColor=vec4((c*h+vec3(1.,1.,1.)*k)*u.y,a*.85);}'});
function boltsOn(M,H){const n=H.bolt,sg=9,g=new T.BufferGeometry(),V=n*sg*4,P=new Float32Array(V*3),D=new Float32Array(V*3),U=new Float32Array(V*2),I=[];for(let i=0;i<V;i+=4)I.push(i,i+1,i+2,i+1,i+3,i+2);const at=(k,a,s)=>{const b=new T.BufferAttribute(a,s);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b},A=[at('position',P,3),at("tg",D,3),at('sd',U,2)];g.setIndex(I);
  const m=new T.Mesh(g,boltMat(H.c)),top=Math.min(M.top||1.7,2.1),next=Array.from({length:n},()=>0),life=next.map(()=>0),rd=(a,b)=>a+Math.random()*(b-a);m.frustumCulled=false;m.renderOrder=5;
  m.onBeforeRender=()=>{const now=performance.now()/1e3;let ch=0;for(let b=0;b<n;b++){const o=b*sg*4;if(now<next[b]){if(life[b]&&now>life[b]){life[b]=0;ch=1;for(let i=0;i<sg*4;i++)U[(o+i)*2+1]=0}continue}ch=1;
      /* 新しい折れ線: 体のまわりを、ななめに回りながらのぼる */
      life[b]=now+rd(.07,.2);next[b]=life[b]+rd(.02,.16);let a=rd(0,6.283),y=rd(.05,top*.7);const da=rd(-1,1)*.22,dy=rd(.06,.17)*(Math.random()<.25?-1:1),R=rd(.6,1.02),w=rd(.8,1.5);let q=[Math.sin(a)*R,y,Math.cos(a)*R];
      for(let s=0;s<sg;s++){a+=da+rd(-.16,.16);y=Math.max(.03,y+dy+rd(-.07,.07));const r=R+rd(-.09,.09),p=[Math.sin(a)*r,y,Math.cos(a)*r];for(let v=0;v<4;v++){const i=o+s*4+v,e=v>1?p:q,f=(s+(v>1))/sg;for(let k=0;k<3;k++){P[i*3+k]=e[k];D[i*3+k]=p[k]-q[k]}U[i*2]=(v%2?1:-1)*(.35+.65*Math.sin(Math.min(1,f*1.15)*3.14))*w;U[i*2+1]=1}q=p}}
    if(ch)for(const k of A)k.needsUpdate=true};return m}
/* 極と幻の「気」: 体をつつむ炎の形。中は暗く、ふちが光り、上で炎の舌に分かれる(武将から) */
const kiGeo=(()=>{const l=[[.3,-.02],[.62,.0],[.74,.12],[.76,.3],[.72,.5],[.66,.68],[.56,.84],[.42,1],[.24,1.14],[.04,1.26]];return new T.LatheGeometry(new T.SplineCurve(l.map(p=>new T.Vector2(...p))).getPoints(26),44)})();
const kiMat=H=>new T.ShaderMaterial({uniforms:{t:beat,A:{value:new T.Vector3(...hex(H.A))},B:{value:new T.Vector3(...hex(H.B))},C:{value:new T.Vector3(...hex(H.c))}},side:T.BackSide,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  vertexShader:'uniform float t;varying vec3 n,v;varying vec2 u;void main(){u=uv;vec3 p=position;float a=uv.x*6.2832,h=uv.y,w=sin(a*4.+t*3.-h*9.)*.5+sin(a*7.-t*4.3-h*14.)*.3+sin(a*11.+t*6.-h*20.)*.2;p.xz*=1.+w*.13*(.35+h);p.y+=w*.1*h+h*h*.08*sin(t*9.);vec4 m=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;vec4 q=projectionMatrix*(m-vec4(0.,0.,.5,0.));gl_Position.z=q.z/q.w*gl_Position.w;}',
  fragmentShader:'uniform float t;uniform vec3 A,B,C;varying vec3 n,v;varying vec2 u;void main(){float a=u.x*6.2832,h=u.y,f=abs(dot(normalize(n),normalize(v))),w=sin(a*5.+sin(h*7.-t*6.)*1.3)*.5+sin(a*9.-t*2.+h*8.-t*7.)*.3+sin(a*14.+h*16.-t*13.)*.2,e=smoothstep(.0,.2,f),top=1.-smoothstep(.62+w*.24,.9+w*.22,h),s=pow(max(0.,1.-abs(w)*1.7),5.)*(.35+h),r=smoothstep(.75,.18,f);vec3 c=mix(A,B,clamp(r*.9+s*.8+smoothstep(.35,.0,top-.25)*.6,0.,1.));float o=e*top*mix(.72,1.,max(r,s));gl_FragColor=vec4(c*o+C*(r*.35+s*.45)*e*top,o*.92);}'});
function addHaki(body,look){const k=hakiOf(look);if(!k)return;const put=M=>{const ki=HK[k].bolt,m=ki?new T.Mesh(kiGeo,kiMat(HK[k])):new T.Mesh(M.geo,hakiMat(k,body.userData.pose));if(ki){const h=Math.min(M.top||1.7,2.4);m.scale.set(1.5,h*1.02,1.5);m.frustumCulled=false}m.renderOrder=2;body.add(m);if(HK[k].bolt&&!calm)body.add(boltsOn(M,HK[k]))};made[look]?put(made[look]):loadModel(look).then(put);body.userData.haki=k}
/* 折れ曲がった赤い雷。from から to へ、短い光の線をつなぐ */
function zap(from,to,c='#ff1e3a',n=6){if(calm)return;let a=from.clone();for(let i=1;i<=n;i++){const b=from.clone().lerp(to,i/n);if(i<n)b.add(V3(rnd(.22),rnd(.1),rnd(.22)));const d=b.clone().sub(a),l=d.length(),m=a.clone().add(b).multiplyScalar(.5);for(const[w,k,A]of[[.42,c,1],[.17,'#ffffff',1]])bits.push({x:m.x,y:m.y,z:m.z,vx:d.x/l,vy:d.y/l,vz:d.z/l,t:0,L:.2,s0:w,s1:w*.6,ti:TILE.glow,c0:toRGB(k),c1:toRGB(c),g:0,drag:0,add:w>.2?.15:.6,ro:0,vr:0,st:l*1.35/w,a:A});a=b}}
/* 立ちのぼる粒。時間で数を決めるので、コマ数が変わっても量は同じ */
function runHaki(o,k,z,dt){if(!k||calm)return;const p=V3();o.getWorldPosition(p);const at=(r,h=0)=>{const a=Math.random()*6.283;return V3(p.x+Math.cos(a)*r*z,p.y+h*z,p.z+Math.sin(a)*r*z)},R=n=>Math.random()<n*dt;
  if(k===1){if(R(9))puff({at:at(.55+Math.random()*.35,.05),n:1,tile:'flame',col:['#ffe08a','#ff8a1e','#ff5a1a'],v:1.7*z,dir:[0,1,0],spread:.06,size:[.34*z,.04],life:.95,drag:.2,add:.6,vr:2});if(R(6))puff({at:at(.9,Math.random()*1.4),n:1,tile:'petal',col:['#d8d4d8','#8a8690'],v:.7*z,dir:[.2,1,0],spread:.3,size:[.09*z,.05],life:1.6,drag:.2,vr:5});return}
  if(R(8))puff({at:at(.5+Math.random()*.5,.05),n:1,tile:'smoke',col:HK[k].s,v:1.1*z,dir:[0,1,0],spread:.12,size:[.6*z,1.15*z],life:1.4,drag:.3,a:.62,vr:1});if(R(7))puff({at:at(.8,Math.random()*.6),n:1,tile:['spark','flame'],col:HK[k].p,v:1.5*z,dir:[0,1,0],spread:.1,size:[.17*z,.02],life:1,drag:.2,add:.8});
  if(R(2.2)){const a=at(.75,.1),b=at(.85,1.2+Math.random()*1.1);zap(a,b,HK[k].c,5);lit(a.lerp(b,.5),HK[k].c,5)}}
/* 覇気がはじける瞬間: 地面が割れ、輪が広がり、空気がふるえる */
function hakiBurst(at,k){if(!k)return;const c=HK[k].c,big=k===2||k>3,m=V3(at.x,1,at.z);se('roar');shake(big?.2:.13);speedLines(420);crack(at,c,big?2:1.65);for(let i=0;i<(big?3:2);i++)puff({at:V3(at.x,.25+i*.35,at.z),n:1,tile:'ring',col:[c,'#ffffff'],size:[.4,4.6+i],life:.55+i*.12,drag:0,add:.4});blast(m,c,big?3.8:3.2,520);kickA=calm?0:.12;
  if(k>1){flashScreen(HK[k].A,.8);puff({at:V3(at.x,.2,at.z),n:16,r:.4,tile:'smoke',col:HK[k].s,v:4.2,dir:[0,.3,0],size:[.7,1.8],life:1.2,a:.75,vr:2});for(let i=0;i<7;i++){const a=i*.9;zap(V3(at.x+Math.cos(a)*.3,2.6,at.z+Math.sin(a)*.3),V3(at.x+Math.cos(a)*1.5,.05,at.z+Math.sin(a)*1.5),c,7)}}
  else puff({at:V3(at.x,.15,at.z),n:24,r:.5,tile:['flame','petal'],col:['#ffe08a','#ff8a1e','#d8d4d8'],v:4,dir:[0,1,0],spread:.4,size:[.42,.05],life:1,add:.4,vr:5})}

/* オーラを選ぶ画面 */
function auraBox(id){const el=$('daily'),d=S.chars[id],n=totsu(d);if(!n)return;el.setAttribute('aria-label','オーラを選ぶ');
  const draw=()=>{const a=auraN(d);el.innerHTML=`<div class="panel grow aur"><h2>オーラを選ぶ</h2><p class="aup"><img alt="" src="${PICS[lookOf(id)]}" style="${auraCss(a)}"></p><p class="aun"><b>${nameOf(id)}</b>${a?auraName[a]:'オーラなし'}</p><div class="aul">${[0,1,2,3,4,5].map(i=>`<button data-a="${i}" aria-pressed="${i===a}" ${i>n?'disabled':''}><i class="${i?'':'no'}" style="--a:${i===5?'conic-gradient(#ff62c0,#ffd02e,#58e07a,#58c8ff,#ff62c0)':AURA[i]||'#0000'}"></i><span>${i?auraName[i]:'なし'}</span>${i>n?`<small>凸${i}段階で</small>`:''}</button>`).join('')}</div><p class="note">見た目だけが変わります。強さは変わりません。${hakiOf(id)?'もとからまとっている覇気は、そのまま残ります。':''}</p><button class="wide" id="gclose">とじる</button></div>`;el.hidden=false;
    $('gclose').onclick=()=>{se('back');el.hidden=true;el.innerHTML=''};el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.a;se('tap');if(i===n)delete d.au;else d.au=i;save();home();draw();el.querySelector(`[data-a="${i}"]`)?.focus({preventScroll:true})})};draw()}
/* ---------- 腕と首の動き ----------
   骨のあるキャラ(engine.js の rigCode)の姿勢を決める。姿勢は、腕の向きで書く:
   {L:{u:上腕の向き,f:前腕の向き,h:[回すじく,角度]}, R:…, sp:[前かがみ,ひねり,横], hd:[うつむき,横,かしげ]}。書かない所は、もとの形
   向きは、キャラから見た形: x-=キャラの右 y+=上 z+=前。rigTo(だれ, [[ミリ秒, 姿勢, なめらかさ], …]) で順に動かす */
const RQ=()=>new T.Quaternion(),rV=a=>new T.Vector3(...a).normalize(),eul=a=>RQ().setFromEuler(new T.Euler(a[0]||0,a[1]||0,a[2]||0,'YXZ'));
const rigOf=a=>{const r=a?.body?.userData.rig;return r&&r.sk?r:null};
/* 姿勢 → 8つの回し方。kはキャラごとの、もとの腕の向き */
function rigPose(r,p={}){const o=[eul(p.sp||[]),eul(p.hd||[])];for(const k of['L','R']){const[s,e,w]=r.sk[k],q=p[k]||{},U=rV(e.map((v,i)=>v-s[i])),F=rV(w.map((v,i)=>v-e[i])),qu=q.u?RQ().setFromUnitVectors(U,rV(q.u)):RQ(),f=q.f?rV(q.f).applyQuaternion(qu.clone().invert()):F,qf=RQ().setFromUnitVectors(F,f),h=q.h?RQ().setFromAxisAngle(rV(q.h[0]),q.h[1]):RQ();if(q.p)/* 手に持つ物の向き: p=[もとの向き, したい向き] */{const g=rV(q.p[1]).applyQuaternion(qu.clone().multiply(qf).invert());h.setFromUnitVectors(rV(q.p[0]),g)}o.push(qu,qf,h)}return o}
function rigTo(a,keys){const r=rigOf(a);if(!r||calm)return;const S=r.st??={now:Array.from({length:8},RQ)};S.q=keys.map(([ms,p,e])=>({ms,p:p?rigPose(r,p):rigPose(r),e:e||(k=>k<.5?2*k*k:1-(2-2*k)**2/2)}));S.i=0;S.t=0;S.from=S.now.map(q=>q.clone())}
const rigE=RQ();
function runRig(a,dt){const r=rigOf(a);if(!r||calm)return;const S=r.st??={now:Array.from({length:8},RQ)};
  if(S.q){S.t+=dt*1000;let c=S.q[S.i];while(c&&S.t>=c.ms){S.t-=c.ms;S.from=c.p;S.i++;c=S.q[S.i]}if(!c){S.now.forEach((q,i)=>q.copy(S.from[i]));S.q=null}else{const k=c.e(Math.min(1,S.t/c.ms));S.now.forEach((q,i)=>q.slerpQuaternions(S.from[i],c.p[i],k))}}
  /* 待っている時の、小さな動き: 息、うでのゆれ、見回す首 */
  const t=clock+(a.t||0)*2,n=[[Math.sin(t*1.5)*.018,Math.sin(t*.7)*.03,Math.sin(t*.9)*.012],[Math.sin(t*1.5+.6)*.03,Math.sin(t*.53)*.12,Math.sin(t*.8)*.03],[Math.sin(t*1.5)*.03,Math.sin(t*.8)*.04,Math.sin(t*1.1)*.05],[Math.sin(t*1.3+1)*.05,0,Math.sin(t*.9)*.04],[Math.sin(t*1.7)*.06,Math.sin(t*1.1)*.05,0],[Math.sin(t*1.5+.4)*.035,Math.sin(t*.8+2)*.04,Math.sin(t*1.2+1)*.05],[Math.sin(t*1.2+2)*.05,0,Math.sin(t*1.0+1)*.04],[Math.sin(t*1.6+1)*.07,Math.sin(t*1.2)*.05,0]],w=1;
  for(let i=0;i<8;i++){const q=rigE.setFromEuler(new T.Euler(n[i][0]*w,n[i][1]*w,n[i][2]*w)).multiply(S.now[i]);if(q.w<0){q.x*=-1;q.y*=-1;q.z*=-1;q.w*=-1}const s=Math.hypot(q.x,q.y,q.z);s<1e-5?r.q[i].set(0,1,0,0):r.q[i].set(q.x/s,q.y/s,q.z/s,2*Math.atan2(s,q.w))}}
/* 形の中の点が、いまの姿勢でどこにあるか(がわ 'L' 'R'。手に持つ物も) */
function rigPt(a,k,p){const r=rigOf(a),v=new T.Vector3(...p);if(!r)return v;const at=i=>{v.sub(r.p[i]).applyAxisAngle(new T.Vector3(r.q[i].x,r.q[i].y,r.q[i].z),r.q[i].w).add(r.p[i])};if(k==='H')at(1);else{const b=k==='L'?2:5;at(b+2);at(b+1);at(b)}at(0);
  const c=a.body.userData.pose,h=clamp(v.y/1.7,0,1.3),t=c.y*h,l=c.x*h;v.y*=1+c.z;v.x*=1-c.z*.5;v.z*=1-c.z*.5;const x=v.x*Math.cos(t)+v.z*Math.sin(t),z=v.z*Math.cos(t)-v.x*Math.sin(t);v.x=x;v.z=z;const y=v.y*Math.cos(l)-v.z*Math.sin(l);v.z=v.z*Math.cos(l)+v.y*Math.sin(l);v.y=y;return v}
/* ---------- 決めポーズの道具 ----------
   vic.js が使う光(v7 の cine.js epic2.js から、ここで使う分だけ) */
const NOISE='uniform sampler2D nz;float n(vec2 p){return texture2D(nz,p/64.).r;}float fb(vec2 p){return n(p)*.5+n(p*2.03+7.1)*.27+n(p*4.1+3.7)*.15+n(p*8.3+1.3)*.08;}';
const waveMat=c=>new T.ShaderMaterial({uniforms:{nz:{value:noiseTex},t:beat,a:{value:new T.Vector3(...hex(c))},k:{value:0},o:{value:1}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:NOISE+`uniform vec3 a;uniform float t,k,o;varying vec2 u;void main(){float l=length(u),g=atan(u.y,u.x);float z=n(vec2(g*5.1,l*3.-t*2.))*.6+n(vec2(g*14.,l*8.-t*5.))*.4;float r=k*.93,q=l-r;float f=q>0.?exp(-q*q*2200.):exp(-q*q*(60.+180.*z));f*=.45+z;gl_FragColor=vec4((a*f*1.2+vec3(1.)*exp(-q*q*1800.)*.8)*o*step(l,1.)*smoothstep(1.,.9,l),0.);}`});
const plane2=new T.PlaneGeometry(2,2),plane1=new T.PlaneGeometry(1,1,1,1);
async function wave3(p,s,c,ms=600,face){const o=add3(plane2,waveMat(c),p.clone());if(face)o.lookAt(arena.localToWorld(p.clone().add(face)));else o.rotation.x=-Math.PI/2;o.scale.setScalar(s);await tween(ms,k=>{o.material.uniforms.k.value=1-(1-k)**2.4;o.material.uniforms.o.value=(1-k)**1.2});drop(o)}
const cutMat=(c,c2='#ffffff')=>new T.ShaderMaterial({uniforms:{a:{value:new T.Vector3(...hex(c))},b:{value:new T.Vector3(...hex(c2))},q:{value:0},nz:{value:noiseTex},t:beat},transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:NOISE+'uniform vec3 a,b;uniform float q;varying vec2 u;void main(){float l=length(u),g=atan(u.x,u.y)/3.0+.5;float hd=clamp(q*2.2,0.,1.),tl=clamp(q*2.2-1.,0.,1.);float w=.23*pow(max(0.,sin(clamp(g,0.,1.)*3.1416)),.8)*(1.-tl*.6);float d=(.92-l)/max(w,.001),z=n(vec2(g*18.,l*5.));float e=step(0.,d)*smoothstep(1.,.1,d+z*.5)*smoothstep(hd,hd-.05,g)*smoothstep(tl-.25,tl+.05,g);float k=smoothstep(.34,.02,d)*e;vec3 c=a*e*1.1+b*k*1.3;gl_FragColor=vec4(c,max(k,e*.6)*.5);}'});
const cut3=(p,s,c,c2)=>{const o=add3(plane2,cutMat(c,c2),p);o.scale.setScalar(s);o.renderOrder=8;return o};
async function cutAt(p,s,c,c2,r,ms=300){const o=cut3(p,s,c,c2);await tween(ms,k=>{o.quaternion.copy(cam.quaternion);o.rotateZ(r);o.material.uniforms.q.value=k;o.scale.setScalar(s*(1+.12*k))});drop(o);o.material.dispose()}
/* ---------- 勝利の決めポーズ ----------
   victory(勝ったキャラ, いっしょに出ていた仲間か null, 続けてよいか)。
   キャラの種類(VICK)ごとに動きがちがう: blade=ふりぬいて構える bow=矢を放つ wing=舞い上がって翼をひらく roar=ほえる heavy=足をふみならす mage=光を集めて放つ
   カメラは動かさない(はるさんの決定)。★5は少し長く、極と幻は専用の前ぶれがつく。画面をタップすると飛ばせる */
const VICK={};for(const[k,l]of Object.entries({blade:'hiira take nagi gin ryuz sigu mugen akat haya don kurum shino kuro sera serad yumo rein',bow:'tsuba',wing:'fuku homu hiro auro toki sumi sora okibi orfe',heavy:'turtle kun gan gouz tate kram cari neji kaio',mage:'moon ruri yoru shien koku roso koda popo mush tomo hoku tont whale mochi kirara poco'}))for(const i of l.split(' '))VICK[i]=k;
/* うでや羽を持ちあげる付け根: [回しはじめるx, 中心の高さ]。書いてないものは、種類ごとの標準 */
const LIMB={blade:[.26,1.02],bow:[.26,1.02],wing:[.2,-1],heavy:[.36,.98],mage:[.28,.86],roar:[.28,.8]};
let vicSkip=null;
async function victory(w,mate,live){if(calm||!w.body.userData.pose)return;loadCues();const de=document.documentElement;de.classList.add('vicon');$('fight').dataset.v=`${[(w===me?P:F).name,...(mate&&mate!==w?[pair.name]:[])].join('と')}${mate&&mate!==w?'\n':''}の勝利！`;
  let done=0,go;const cut0=new Promise(r=>go=r),tap=()=>{done=1;go()};vicSkip=tap;const ok=()=>!done&&live(),t0=performance.now(),onTap=()=>performance.now()-t0>350&&tap();addEventListener('pointerdown',onTap,{passive:true});
  const T1=(ms,f=()=>{})=>ok()?Promise.race([tween(ms,k=>ok()&&f(k)),cut0]):Promise.resolve(),look=a=>(a.look||a.id||'').replace('+','');
  const team=[w,...(mate&&mate!==w?[mate]:[])],home=team.map(a=>({p:(a.home||a.root.position).clone(),y:a.yaw})),was=team[1]&&!acts.includes(team[1]);if(team[1]){team[1].root.visible=true;if(was)acts.push(team[1])}
  w.root.position.copy(home[0].p);
  try{const C=CHARS[look(w)]||{},th=THEME[C.type]||THEME.plain,kd=C.t?2:C.r>=6?3:C.r>=5?1:0,H=w.body.userData.haki&&HK[w.body.userData.haki],col=H?H.c:th.lite||'#ffffff',O=home[0].p.clone().setY(0);
    /* カメラは動かさない。バトルと同じアングルのまま、キャラがこちらへ向きなおる。f=こちらの向き s=画面の右 */
    const c=arena.worldToLocal(cam.position.clone()).sub(O).setY(0).normalize(),f=c,s=V3(f.z,0,-f.x),h=w.h,face=Math.atan2(f.x,f.z)+.22,y0=w.yaw,dy=Math.atan2(Math.sin(face-y0),Math.cos(face-y0));
    const box=a=>{const g=a.body.children.find(o=>o.isMesh&&o.geometry?.attributes.position.count>300)?.geometry;if(!g)return 1;g.boundingBox||g.computeBoundingBox();return Math.max(-g.boundingBox.min.x,g.boundingBox.max.x)*a.root.scale.x},hw=Math.min(1.5,box(w));
    /* 2体なら、相手がいた側にならぶ */if(team[1]){const m=team[1],b=Math.min(1.5,box(m));m.root.position.copy(O).addScaledVector(f,-.35).addScaledVector(s,(hw+b)*.6+.1);m.yaw=face-.34;puff({at:mid(m),n:12,r:.4,tile:['glow','spark'],col:['#ffffff',m.color],v:2,size:[.3,.03],life:.6,add:.7})}
    const F0=foot(w),M=()=>mid(w),env={w,O,f,s,h,hw,kd,col,th,H,F0,M,T1,ok};
    for(const a of team){const q=LIMB[VICK[look(a)]||'roar'],x=LIMBX[look(a)]||[];limbOf(a.body.userData.pose).set(0,0,x[0]??q[0],x[1]??q[1])}
    dim(kd>=2?.6:.3,'#04040c');await T1(260,k=>w.yaw=y0+dy*(1-(1-k)**2));if(!ok())return;w.yaw=face;
    /* 極と幻は、先に光が集まって、足もとから気が立ちのぼる */
    if(kd>=2){se('vgather');nudge(w,.16,0,-.10,700);circle(F0,col,1.6,1100);let n=0;await T1(kd>2?950:750,k=>{if(k*16>n){n++;const a=n*2.4,r=1.9*(1-k*.6);puff({at:V3(O.x+Math.cos(a)*r,.1+Math.random()*h*.9,O.z+Math.sin(a)*r),n:2,tile:['glow','spark'],col:[col,'#ffffff'],v:.4,size:[.26,.02],life:.5,to:M(),add:.9})}});if(!ok())return;dim(.45,'#04040c')}
    const run=(a,e)=>(VICM[VICK[look(a)]||'roar'])(e),m=team[1];await Promise.race([Promise.all([run(w,env),m&&run(m,{...env,w:m,O:m.root.position.clone().setY(0),F0:foot(m),M:()=>mid(m),h:m.h,kd:0}),T1([1150,1250,1350,1450][kd])]),cut0]);if(!ok())return;
    /* 決まった瞬間 */
    team.forEach((a,i)=>vicPose(a,VICK[look(a)]||'roar',i));se(kd>=2?'vsetk':'vset');flashScreen(kd>=2?col:'#ffffff',kd>=2?.7:.4);shake(.05+kd*.05);w.flash.value=.9;circle(F0,col,1.4+kd*.35,1300);pillar(F0,col,.7+kd*.12,3+kd*.8,620);if(H)hakiBurst(F0,w.body.userData.haki);else puff({at:M(),n:26,r:.4,tile:['spark',th.tile||'star'],col:[col,'#ffffff',...th.col],v:4.4,size:[.34,.04],life:.95,drag:1.3,vr:5,add:.6});dim(kd>=2?.5:.34,'#04040c');
    await T1([1000,1200,1800,2200][kd])
  }finally{de.classList.remove('vicon');removeEventListener('pointerdown',onTap);vicSkip=null;const off=()=>{dim(0);const m=team[1],i=acts.indexOf(m);if(m){if(m!==me)m.root.visible=false;if(was&&i>=0)acts.splice(i,1)}team.forEach((a,i)=>{a.root.position.copy(home[i].p);a.yaw=home[i].y;limbOf(a.body.userData.pose).set(0,0,.3,1)})};
    /* 結果の画面が出てから、立ち位置をもどす */live()?setTimeout(off,320):off()}}
/* 決めの姿勢。体のかたむき、ひねり、うで(羽)の角度。ばねでとまるので、行きすぎてからもどる */
const VPOSE={blade:[-.10,-.30,.05,.55,.10],bow:[-.12,.42,.04,.35,.75],wing:[-.16,0,.08,.55,.55],heavy:[-.17,0,.03,-.12,-.12],mage:[-.12,.12,.05,.9,.55],roar:[-.22,.16,.07,.5,.5]},/* つばさや長い武器が肩より上にある人は、高さをマイナスで書く(上の方まで一緒に回る) */LIMBX=Object.fromEntries('gin ryuz hiira nagi don kurum shino yumo tsuba'.split(' ').map(k=>[k,[.26,-1.02]]).concat([['fuku',[.26,-.72]]])),/* うでの形をしていないので、曲げないキャラ */NOLIMB=new Set('auro whale dragon enja yaku moon cat turtle sheep deer momi yuki haro kasu aoga kawa mochi shien mush tomo hoku'.split(' '));
function limbTo(a,x,y,ms=200,ez=k=>1-(1-k)**3){if(NOLIMB.has((a.look||a.id||'').replace('+','')))return;const l=limbOf(a.body.userData.pose),x0=l.x,y0=l.y;return tween(ms,k=>{const q=ez(k);l.x=x0+(x-x0)*q;l.y=y0+(y-y0)*q})}
function vicPose(a,k,i=0){const p=VPOSE[k],q=RIGV[(a.look||a.id).replace('+','')];nudge(a,p[0],q?p[1]*.3:p[1]*(i?-1:1),p[2],2600);if(q&&rigOf(a))rigTo(a,[[170,q[1],k=>1-(1-k)**3],[2600,q[1]],[400,null]]);else limbTo(a,p[3],p[4],170,k=>{const c=1.7;return 1+(c+1)*(k-1)**3+c*(k-1)**2})}
/* 骨のある4体は、うでを1本ずつ決める: [ための姿勢, 決めの姿勢, 振りぬき] */
const RIGV={rein:[{L:{u:[-.5,-.8,.3],f:[-.1,-.5,.9]},R:{u:[.6,-.7,-.3],f:[.5,.1,.8]},sp:[.2,-.4,0],hd:[.2,.3,0]},{L:{u:[-.86,.30,.25],f:[-.55,.80,.25]},R:{u:[.75,-.62,-.1],f:[.55,-.75,.3]},sp:[-.08,.2,0],hd:[.10,-.10,0]}],
  orfe:[{L:{u:[-.35,-.7,.6],f:[.6,.2,.7]},R:{u:[.35,-.7,.6],f:[-.6,.2,.7]},sp:[.2,0,0],hd:[.3,0,0]},{L:{u:[-.92,.25,.2],f:[-.72,.66,.2]},R:{u:[.92,.25,.2],f:[.72,.66,.2]},sp:[-.10,0,0],hd:[.10,0,0]}],
  sera:[{L:{u:[-.45,-.8,.45],f:[.55,.3,.8],p:[[.13,-1,.12],[.05,-1,.2]]},R:{u:[.5,-.75,.4],f:[-.5,.35,.8]},sp:[.14,-.3,0],hd:[.34,0,0]},{L:{u:[-.75,.55,.1],f:[-.45,.85,.1],p:[[.13,-1,.12],[-.25,1,.1]]},R:{u:[.75,-.5,-.1],f:[.8,-.3,.35]},sp:[-.08,.1,0],hd:[.12,-.06,0]}]};RIGV.serad=RIGV.sera;
const VICM={
  async blade(e){const{w,h,f,s,O,T1,ok,col,th,F0,M,kd}=e,rv=RIGV[(w.look||w.id).replace('+','')],y0=w.yaw;se('step');nudge(w,.26,-.6,-.14,420);if(rv&&rigOf(w))rigTo(w,[[300,rv[0]],[500,rv[0]]]);else limbTo(w,-.35,.2,300);puff({at:M(),n:12,r:.9,tile:'glow',col:[col,'#ffffff'],size:[.2,.02],life:.4,to:M(),add:.8});await T1(430);if(!ok())return;
    se('vswing');nudge(w,.10,.62,.05,330);limbTo(w,.75,.2,130);const c=M().addScaledVector(f,.35);cutAt(c,h*1.15,col,'#ffffff',.5,300);T1(330,k=>w.yaw=y0+6.283*(1-(1-k)**2.4));puff({at:F0,n:10,r:.4,tile:'smoke',col:['#fffdf4',...th.col],v:2.6,dir:[0,.2,0],size:[.25,.8],life:.55,a:.6});await T1(170);if(!ok())return;se('vswing');cutAt(c,h*1.3,'#ffffff',col,-.75,320);puff({at:c,n:16,r:.3,tile:['spark',th.tile||'spark'],col:[col,...th.col],v:4,size:[.3,.04],life:.6,add:.5,vr:4});await T1(300);w.yaw=y0;nudge(w,.16,-.3,-.10,170);await T1(150)},
  async bow(e){const{w,T1,ok,col,F0,M,h,f}=e;se('vgather');nudge(w,-.10,-.5,0,650);limbTo(w,.3,.5,300);puff({at:M(),n:20,r:1,tile:'glow',col:[col,'#ffffff'],size:[.2,.02],life:.6,to:M(),add:.8});await T1(620);if(!ok())return;se('vswing');nudge(w,.12,.4,0,200);const a=M().addScaledVector(f,.4),b=a.clone().addScaledVector(f,2.4).add(V3(0,5,0));zap(a,b,col,6);puff({at:a,n:22,r:.1,tile:['spark','petal'],col:[col,'#ffffff'],v:9,dir:[f.x*.5,1,f.z*.5],spread:.12,size:[.3,.04],life:.7,add:.6});shake(.06);await T1(420)},
  async wing(e){const{w,O,h,T1,ok,col,th,F0,M,kd,H}=e,y0=w.yaw,U=(innerWidth>innerHeight?.16:.42)*h;const rv=RIGV[(w.look||w.id).replace('+','')];nudge(w,.24,0,-.24,240);if(rv&&rigOf(w))rigTo(w,[[260,rv[0]],[900,rv[0]]]);else limbTo(w,-.45,-.45,220);await T1(240);if(!ok())return;se('vwing');circle(F0,col,1.4,700);puff({at:F0,n:14,r:.4,tile:'smoke',col:['#ffffff',...th.col],v:3.4,dir:[0,.2,0],size:[.3,1],life:.7,a:.6});
    let n=0,fl=0;await T1(820,k=>{const q=1-(1-k)**2.2;w.root.position.y=O.y+U*q;w.yaw=y0+6.283*q;const l=limbOf(w.body.userData.pose);if(!(rv&&rigOf(w))&&!NOLIMB.has((w.look||w.id).replace('+',''))){const b=Math.sin(k*18);l.x=l.y=b*.5*(1-k*.4)}if(k*14>n){n++;const a=n*2.4;puff({at:V3(O.x+Math.cos(a)*.7,w.root.position.y+.2,O.z+Math.sin(a)*.7),n:3,tile:['petal','spark'],col:[col,'#ffffff',...th.col],v:2.2,dir:[-Math.sin(a),.6,Math.cos(a)],spread:.2,size:[.24,.06],life:.9,add:.3,vr:5})}});if(!ok())return;w.yaw=y0;limbTo(w,-.5,-.5,130);nudge(w,.22,0,-.1,160);await T1(140);
    /* 決めのあと、ゆっくり浮いている */tween([1000,1200,1750,2150][kd]||1000,k=>{if(w.root.position.y>O.y+.01)w.root.position.y=O.y+U*(1-.12*Math.sin(k*3.14))});puff({at:M().add(V3(0,h*.6,0)),n:24,r:1.4,tile:'petal',col:[col,'#ffffff'],v:.7,dir:[0,-1,0],spread:.4,size:[.2,.12],life:2,drag:.4,vr:4,add:.2})},
  async heavy(e){const{w,O,h,T1,ok,col,th,F0,M}=e;nudge(w,.16,0,-.26,220);limbTo(w,.35,.35,260);await T1(230);if(!ok())return;se('step');await T1(330,k=>w.root.position.y=O.y+Math.sin(k*3.1416)*h*.42);if(!ok())return;w.root.position.y=O.y;limbTo(w,-.1,-.1,90);nudge(w,.10,0,-.3,170);se('vslam');shake(.17);crack(F0,col,1.7);circle(F0,col,1.8,800);puff({at:F0,n:26,r:.5,tile:['smoke','rock'],col:['#e8ddc4','#b8a888',...th.col],v:5,dir:[0,.3,0],size:[.4,1],life:.9,g:3,a:.8,vr:4});await T1(330);if(!ok())return;se('step');nudge(w,.05,.22,-.12,150);shake(.09);puff({at:F0,n:12,r:.4,tile:'smoke',col:['#e8ddc4'],v:3,dir:[0,.2,0],size:[.3,.9],life:.6,a:.6});await T1(260)},
  async mage(e){const{w,O,h,T1,ok,col,th,F0,M,f}=e;se('vgather');nudge(w,.10,.2,-.06,600);limbTo(w,.55,.55,520);const top=()=>w.root.position.clone().add(V3(0,h*1.18,0)).addScaledVector(f,.15);let n=0;circle(F0,col,1.5,1300);await T1(720,k=>{if(k*26>n){n++;const a=n*.9,r=1.35*(1-k)+.15;puff({at:V3(O.x+Math.cos(a)*r,.2+h*1.1*k,O.z+Math.sin(a)*r),n:2,tile:['glow','spark'],col:[col,'#ffffff',...th.col],v:.8,size:[.3,.03],life:.55,to:top(),add:.9})}});if(!ok())return;se('vfire');puff({at:top(),n:34,r:.1,tile:['spark','star',th.tile||'spark'],col:[col,'#ffffff',...th.col],v:5,size:[.36,.04],life:1.1,drag:1.6,g:1.2,vr:4,add:.6});blast(top(),col,1.5,420);lit(top(),col,16);await T1(300)},
  async roar(e){const{w,O,h,T1,ok,col,th,F0,M,f}=e;se('step');nudge(w,.34,0,-.20,460);limbTo(w,-.25,-.25,300);puff({at:F0,n:8,r:.4,tile:'smoke',col:['#fffdf4'],v:1.6,dir:[0,.3,0],size:[.2,.6],life:.5,a:.5});await T1(470);if(!ok())return;se('vroar');nudge(w,-.30,0,.15,700);limbTo(w,.5,.5,140);const m=M().add(V3(0,h*.22,0)).addScaledVector(f,.2);for(let i=0;i<3;i++){wave3(m,1.1+i*.55,col,520,f);shake(.09-i*.015);puff({at:m,n:9,r:.2,tile:['streak','spark'],col:[col,'#ffffff'],v:6,dir:[f.x,.2,f.z],spread:.7,size:[.3,.04],life:.5,stretch:.3,add:.7});await T1(170);if(!ok())return}crack(F0,col,1.4);await T1(160)}};
/* ---------- 録音の効果音 ----------
   sfx/ のファイル(素材: SFX Kit by Wyzowl, CC0。/home/user/snd/make.py で重ねて作った)。名前:[大きさ, 種類の数]。
   読めていない時は、下の計算の音が鳴る。決めポーズが初めて出る時に読む */
const CUE={vswing:[.7,2],vroar:[.95],vslam:[1],vwing:[.75],vgather:[.65],vfire:[.8],vset:[.85],vsetk:[1]},cueB={};let cueOn=0;
Object.assign(SE,{vswing:t=>SE.hit(t),vroar:t=>SE.roar(t),vslam:t=>SE.big(t),vwing:t=>SE.step(t),vgather:t=>SE.charge(t),vfire:t=>SE.heal(t),vset:t=>SE.chest(t),vsetk:t=>SE.big(t)});
for(const k in CUE){const f=SE[k];let n=0;const[v,m=1]=CUE[k];SE[k]=t=>{const b=cueB[k+(m>1?n++%m:'')];if(!b)return f(t);const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(seG);s.start(t)}}
function loadCues(){if(cueOn||!ac)return;cueOn=1;for(const k in CUE){const m=CUE[k][1]||1;for(let i=0;i<m;i++){const n=k+(m>1?i:'');fetch(`sfx/${n}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((o,x)=>ac.decodeAudioData(b,o,x)?.catch?.(()=>{}))).then(b=>cueB[n]=b).catch(()=>{})}}}
/* ---------- 友達と遊ぶ(コードのやりとり) ----------
   通信は使わない。コードをLINEなどで送り合い、相手のチームとはコンピューターが動かす形で戦う */
let bout=null,ally=null,bond=0,turns=0,view='hub',draft=[];
const memberOf=id=>({id,evo:S.chars[id].evo?1:0,...(altNow(id)?{dk:1}:{}),totsu:totsu(S.chars[id]),set:[...S.chars[id].set]});
const teamIds=()=>{const l=(S.team||[]).filter(k=>S.chars[k]);for(const k of Object.keys(S.chars).sort((a,b)=>CHARS[b].r-CHARS[a].r))if(l.length<3&&!l.includes(k))l.push(k);return l.slice(0,3)};
const myTeam=()=>teamIds().map(memberOf),myNick=()=>(S.nick||'').trim()||'旅人';
/* いま送るコード。送ったチームの番号は、結果を受けとるときのために覚えておく */
function myCode(res){const t=myTeam(),tag=teamTag(myNick(),t);S.tags=[tag,...(S.tags||[]).filter(x=>x!==tag)].slice(0,20);save();return makeCode(myNick(),t,res,S.icon)}
const altT=t=>t.dk&&t.evo?CHARS[t.id].alt:null,lookT=t=>altT(t)?.look||t.id+(t.evo?'+':''),faceOf=t=>`<img alt="${altT(t)?.name||(t.evo?CHARS[t.id].evo.name:CHARS[t.id].name)}" src="${PICS[lookT(t)]}" style="${auraCss(t.totsu)}">`;
const facesOf=t=>`<span class="faces">${t.map(faceOf).join('')}</span>`;
const pals=()=>S.pals||=[];
/* 勝敗: 2人の点数がそろったら決まる */
const verdict=p=>p.mine==null||p.theirs==null?'':p.mine>p.theirs?'win':p.mine<p.theirs?'lose':'draw';
const VWORD={win:'勝利！',lose:'敗北',draw:'引き分け'};
function friendHub(msg){run++;bout=null;ally=null;choosing=1;first=null;view='hub';show('friend');bgm('home');solo(S.sel);setField('open');$('wname').textContent='友達と遊ぶ';drawFriend(msg)}
function drawFriend(msg){const el=$('fbody');$('friend').scrollTop=0;
  const btn=(id,t,c='')=>`<button id="${id}" class="${c}">${t}</button>`,on=(id,f)=>$(id)?.addEventListener('click',()=>{se('tap');f()});
  if(view==='hub'){el.innerHTML=`<p class="fmsg" id="fmsg" role="status">${msg||''}</p><h3>自分のチーム</h3><div class="mine">${facesOf(myTeam())}${btn('fteam','チームを<br>変える')}</div>${btn('fsend','自分のコードを送る','main')}
    <h3>友達のコードを入れる</h3><textarea id="fcode" rows="2" aria-label="友達のコード" placeholder="友達から届いたコードを、ここにはりつける" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>${btn('fread','読みこむ')}
    ${pals().length?`<h3>友達</h3>${pals().map((p,i)=>`<button class="pal" data-i="${i}">${facesOf(p.team)}<span><b>${avatar(palFace(p))}${esc(p.nick)}</b><small>${p.mine==null?'まだ戦っていません':verdict(p)?VWORD[verdict(p)]:'相手の結果を待っています'}</small></span></button>`).join('')}`:''}
    <h3>ほかの遊び方</h3><div class="two">${btn('fcoop','協力ボス戦<small>助っ人と2体で</small>')}${btn('fduo','1台で対戦<small>スマホを交代で</small>')}</div>`;
    on('fteam',()=>{view='team';draft=teamIds();drawFriend()});on('fsend',()=>shareView(myCode(),'自分のチーム','このコードを友達に送ると、友達がきみのチームと戦えます。'));on('fread',()=>readPaste($('fcode').value));on('fduo',duo);on('fcoop',()=>{view='coop';coopPick={pal:-1,boss:0,k:0};drawFriend()});
    el.querySelectorAll('.pal').forEach(b=>b.addEventListener('click',()=>{se('tap');palView(+b.dataset.i)}))}
  if(view==='team'){/* 持っているキャラが3体より少ない時は、その数でよい */const need=Math.min(3,Object.keys(CHARS).filter(k=>S.chars[k]).length);el.innerHTML=`<h3>名前（8文字まで）</h3><input id="fnick" maxlength="8" value="${esc(S.nick||'')}" placeholder="旅人" autocomplete="off"><h3>${need}体を選ぶ <span id="fcount"></span></h3><div class="lu" id="fgrid"></div><p class="note">選んだ順に1戦目、2戦目、3戦目で戦います。${need<3?'3体より少ない時は、同じキャラがもう一度戦います。':''}使う技は「技をかえる」で決めた4つです。</p><div class="two stick">${btn('fback','もどる')}${btn('fok','決定','main')}</div>`;
    const grid=()=>{$('fcount').textContent=`${draft.length}/${need}`;$('fok').disabled=draft.length!==need;$('fgrid').replaceChildren(...Object.keys(CHARS).filter(k=>S.chars[k]).sort((a,b)=>CHARS[b].r-CHARS[a].r).map(k=>{const b=document.createElement('button'),n=draft.indexOf(k);b.className='lc r'+CHARS[k].r+(n>=0?' sel':'');b.setAttribute('aria-pressed',n>=0);b.innerHTML=`<img alt="" src="${PICS[lookOf(k)]}" style="${auraCss(totsu(S.chars[k]))}"><b>${nameOf(k)}</b>${n>=0?`<em>${n+1}</em>`:''}`;b.addEventListener('click',()=>{if(n>=0)draft.splice(n,1);else if(draft.length<need)draft.push(k);else return se('no');se('tap');grid()});return b}))};grid();
    const keep=()=>{S.nick=$('fnick').value.trim().slice(0,8);save()};on('fback',()=>{keep();view='hub';drawFriend()});on('fok',()=>{keep();S.team=[...draft];save();view='hub';drawFriend('チームを決めました。')})}
  if(view==='coop')coopView(el,btn,on)}
/* コードを送る画面。コピーできないときは、文字を長押しで選べる */
function shareView(code,title,note,back){view='share';/* 送るのは対戦コードの1行だけ。文章やURLはつけない */const text=code,el=$('fbody');el.innerHTML=`<h3>${title}</h3><p class="note">${note}</p><textarea id="fout" rows="3" readonly aria-label="送るコード"></textarea><button class="main big" id="fcopy">コピーする</button><p class="fmsg" id="fmsg" role="status"></p><button class="wide" id="fback">もどる</button>`;const o=$('fout');o.value=text;
  $('fcopy').addEventListener('click',async()=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{o.focus();o.select();o.setSelectionRange(0,text.length);try{ok=document.execCommand('copy')}catch{}}se(ok?'coin':'no');$('fmsg').textContent=ok?'コピーしました。LINEなどにはりつけて送ってください。':'コピーできませんでした。上のコードを長押しして、全部選んでコピーしてください。'});$('fback').addEventListener('click',()=>{se('back');back?back():(view='hub',drawFriend())})}
/* はりつけた文章を読む */
function readPaste(t){const why={},c=readCode(t,why);if(!c){se('no');$('fmsg').textContent=!t.trim()?'友達のコードを、はりつけてください。':why.k==='new'?'ゲームが新しくなっているようです。このページを開き直してから、もう一度ためしてください。':why.k==='cut'?'コードの一部が欠けているか、変わっています。友達にもう一度コピーして送ってもらってください。':/GO[12][.-]/.test(t)?'これは引きつぎコードです。友達のコードは「TB1-」で始まります。':'友達のコードが見つかりません。「TB1-」で始まるコードを、ぜんぶはりつけてください。';$('friend').scrollTop=0;return}
  /* 今の自分と名前もチームも同じ時だけ止める。昔の自分と同じだけなら、友達のコードかもしれない */if(teamTag(myNick(),myTeam())===c.tag){se('no');$('fmsg').textContent='自分のコードと同じです。友達のコードの場合は、「チームを変える」で名前をつけてから、もう一度送ってもらってください。';$('friend').scrollTop=0;return}
  let i=pals().findIndex(p=>p.tag===c.tag);if(i<0){pals().unshift({tag:c.tag,nick:c.nick,...(c.icon?{icon:c.icon}:{}),team:c.team,mine:null,theirs:null});S.pals=pals().slice(0,12);i=0}const p=pals()[i];if(c.icon)p.icon=c.icon;let msg='友達のチームを読みこみました！';
  if(c.res){if((S.tags||[]).includes(c.res.vs)){p.theirs??=c.res.score;msg=p.mine==null?`${p.nick}の点数が届きました！次はきみの番です。`:''}else msg='この点数は、ほかのチームと戦ったときのものです。チームだけ読みこみました。'}save();se('chest');palView(i,msg)}
/* 友達1人の画面: 対戦、点数、助っ人 */
function palView(i,msg=''){view='pal';const p=pals()[i],v=verdict(p),el=$('fbody');el.innerHTML=`<p class="fmsg" id="fmsg" role="status">${esc(msg)}</p><h3>${esc(p.nick)}のチーム</h3>${facesOf(p.team)}
   <div class="vs ${v}"><div><small>きみ</small><b>${p.mine??'－'}</b></div><i>VS</i><div><small>${esc(p.nick)}</small><b>${p.theirs??'？'}</b></div></div>${v?`<p class="vw">${VWORD[v]}</p>`:''}
   ${p.mine==null?'<button class="main big" id="pgo">スコア勝負をする</button><p class="note">3体が順番に1対1で戦います。勝ち、残りの体力、早さで点数が決まり、2人の点数をくらべます。点数は最初の1回だけ記録します。</p>':`<button class="main big" id="psend">結果を送る</button>${v?'':'<p class="note">相手から結果のコードが届いたら、前の画面で読みこんでください。勝敗が出ます。</p>'}`}
   <div class="two"><button id="phelp">助っ人に呼ぶ</button><button id="pdel">消す</button></div><button class="wide" id="fback">もどる</button>`;$('friend').scrollTop=0;
  const on=(id,f)=>$(id)?.addEventListener('click',()=>{se('tap');f()});on('pgo',()=>startScore(i));on('psend',()=>shareView(myCode({score:p.mine,vs:p.tag}),'結果を送る',`きみの点数は${p.mine}点。このコードを送ると、${esc(p.nick)}の画面にも点数が出ます。`,()=>palView(i)));on('phelp',()=>{view='coop';coopPick={pal:i,boss:0,k:0};drawFriend()});
  let sure=false;on('pdel',()=>{if(!sure){sure=true;$('pdel').textContent='本当に消す？';return}S.pals.splice(i,1);save();view='hub';drawFriend('消しました。')});on('fback',()=>{view='hub';drawFriend()})}
/* ---- スコア勝負 ----  場所は2人とも同じ順番になる */
const sideOf=(t,name)=>{const q=newSide(t.id,{moves:t.set,evo:t.evo,dk:t.dk,look:1,duel:1,totsu:t.totsu});q.short=q.name;if(name)q.name=name+'の'+q.name;return q};
/* 友達のアイコン。決めていない友達は、チームの1体めの顔 */
const palFace=p=>p.icon&&PICS[p.icon]?p.icon:lookT(p.team[0]);
function startScore(i){const p=pals()[i],me3=myTeam(),tag=teamTag(myNick(),me3);myCode();bout={type:'score',pal:p,team:me3,round:0,sum:0,seed:(tag^p.tag)>>>0};nextRound()}
async function nextRound(){const m=bout,r=m.round,id=++run;vs=false;P=sideOf(m.team[r%m.team.length]);F=sideOf(m.pal.team[r],m.pal.nick);await gate(false,ready(P,F));if(id!==run)return gateOff();P.who={n:myNick(),i:myFace()};F.who={n:m.pal.nick,i:palFace(m.pal)};cast(P,F);zoom=1;spin=0;setField(Object.keys(FIELDS)[(m.seed>>>r*4)%5]);await gateOpen();if(id!==run)return gateOff();if(!r&&!await versus(P.who,F.who,id))return;battle();$('msg').textContent=`${r+1}戦目！ ${P.name}の技を選んでください。`}
/* ---- 協力ボス戦 ---- */
let coopPick={pal:-1,boss:0,k:0};const POPO={id:'popo',evo:0,totsu:0,set:['tackle','breeze','guard','rest']};
const bossAt=i=>i<4?i*5+5:CH2+(i-4)*5+5;
function coopView(el,btn,on){const c=coopPick,open=BOSSES.map((b,i)=>frontOf(S,bossAt(i))>=bossAt(i)||i===0),team=c.pal<0?[POPO]:pals()[c.pal].team;c.m=Math.min(c.m||0,team.length-1);
  el.innerHTML=`<h3>助っ人を選ぶ</h3><div class="chipsel" id="cp"><button data-v="-1">ポポロン</button>${pals().map((p,i)=>`<button data-v="${i}">${esc(p.nick)}</button>`).join('')}</div><div class="faces pickf" id="cm">${team.map((t,i)=>`<button data-v="${i}">${faceOf(t)}</button>`).join('')}</div>${pals().length?'':'<p class="note">友達のコードを読みこむと、友達のキャラを呼べます。</p>'}
   <h3>ボスを選ぶ</h3><div class="faces pickf" id="cb">${BOSSES.map((b,i)=>`<button data-v="${i}" ${open[i]?'':'disabled'}><img alt="${open[i]?b.name:'まだ出会っていないボス'}" src="${PICS[b.id]}" class="${open[i]?'':'shade'}"></button>`).join('')}</div><h3>強さ</h3><div class="chipsel" id="ck">${COOP.map((k,i)=>`<button data-v="${i}">${k.name}</button>`).join('')}</div>
   <p class="note">きみは${nameOf(S.sel)}（レベル${S.chars[S.sel].lv}）で戦います。助っ人も同じレベルになって、毎ターンいっしょに攻撃します。</p>${btn('cgo','2体でボスに挑む','main big')}${btn('fback','もどる','wide')}`;
  const sel=(id,k)=>$(id).querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.v===(c[k]||0));b.addEventListener('click',()=>{se('tap');c[k]=+b.dataset.v;if(k==='pal')c.m=0;const y=$('friend').scrollTop;drawFriend();$('friend').scrollTop=y})});sel('cp','pal');sel('cm','m');sel('cb','boss');sel('ck','k');on('fback',()=>{view='hub';drawFriend()});
  on('cgo',()=>{bout={type:'coop',helper:team[c.m],nick:c.pal<0?'':pals()[c.pal].nick,boss:c.boss,k:c.k};startCoop()})}
async function startCoop(){const m=bout,b=BOSSES[m.boss],lv=S.chars[S.sel].lv;vs=false;stNow=bossAt(m.boss);pair=null;P=mine(S.sel);F=coopFoe(b,lv,m.k);ally=allySide(m.helper,lv);bond=0;await gate(true,ready(P,F,ally));if(bout!==m)return gateOff();cast(P,F);const h=actor(ally,true);h.root.scale.setScalar(h.z*=.86);h.root.position.set(-1.25,0,1.28);h.home.copy(h.root.position);h.yaw+=.3;acts.push(h);m.actor=h;zoom=1;spin=0;setField(worldOf(stNow).fields[4]);mood('boss');h.root.visible=false;await gateOpen();if(bout!==m)return gateOff();await intro();if(mode!=='intro')return;h.root.visible=true;battle();$('msg').textContent=`${m.nick?esc(m.nick)+'の':''}${ally.name}が助っ人に来てくれた！`}
/* 助っ人の番 */
async function allyTurn(id){const h=bout?.actor;if(!ally||!h||!F.hp||!P.hp)return;bond=Math.min(BOND,bond+1);await perform(h,foe,ally,F,allyMove(ally,F),1,id)}
const bondBar=()=>`<div class="stat ally"><b><span>助っ人 ${ally.name}</span><span class="bond ${bond>=BOND?'full':''}">きずな ${Array.from({length:BOND},(_,i)=>`<i class="${i<bond?'on':''}"></i>`).join('')}</span></b></div>`;
MOVEFX.combo=async(a,b,th)=>{const h=bout?.actor||a,t1={...THEME[P.type],k:P.type},t2={...THEME[ally?.type||P.type],k:ally?.type||P.type};aim(mid(a).lerp(mid(h),.5),.95);se('charge');await Promise.all([gather(a,t1,true),gather(h,t2,true)]);speedLines(700);await Promise.all([ray(a,b,t1,.34,900),ray(h,b,t2,.34,900)]);flashScreen('#fff6dc',.8);se('big');shake(.2);for(let i=0;i<3;i++)blast(mid(b),[t1.lite,t2.lite,'#ffffff'][i],2+i*.8,420+i*150);puff({at:mid(b),n:50,tile:['star','spark',t1.tile,t2.tile],col:['#ffffff',t1.lite,t2.lite,t1.c,t2.c],v:8,size:[.44,.05],life:1,vr:5,add:.4,drag:1.5});await pillar(foot(b),t1.lite,1.3,5,560)};
/* ---- 対戦のあと ---- */
async function matchEnd(win){const m=bout,A=$('again'),B=$('back');$('loot').replaceChildren();$('next').hidden=false;$('next').className='';B.hidden=true;A.className='main big';
  if(m.type==='score'){const s=roundScore(win,P,F,turns),old=m.sum;m.sum+=s;m.round++;const last=m.round===3;$('end').classList.remove('rz','lose');$('emsg').textContent=`${m.round}戦目 ${win?'勝利！':'敗北'}`;if(!win)bgm('lose');$('exp').innerHTML=`<span class="sc">+${s}点</span><br>${win?`残りの体力${Math.round(P.hp/P.max*100)}%、${turns}ターン`:`あたえたダメージ${Math.round((1-F.hp/F.max)*100)}%`}<br>合計 ${m.sum}点`;A.textContent=last?'結果を見る':`${m.round+1}戦目へ`;
    if(last&&m.pal.mine==null){m.pal.mine=m.sum;m.first=1;S.coins+=200;save()}}
  else{const c=COOP[m.k],q=S.chars[S.sel],n=win?60+q.lv*8:15,co=win?c.coins:40,x0={lv:q.lv,xp:q.xp},up=gainXp(q,n);S.coins+=co;addRank(S,n);const gd=win?[m.k+2,m.k+1]:[0,0];addGrow(...gd);save();$('end').classList.remove('rz','lose');$('emsg').textContent=win?'2体の力でボスを倒した！':'敗北';if(!win)bgm('lose');$('exp').innerHTML=chips([['coin','+'+co],...xpChip(x0,n),...growChips(...gd)])+xpBar(x0)+(canEvo(S.sel)&&!up?`<br>${CHARS[S.sel].name}が進化できるようになった！`:'');A.textContent='もう一度';B.hidden=false;B.textContent='もどる';$('next').className='two';A.className='main';show('end');await battleXp(x0);return}
  show('end')}
function matchNext(){const m=bout;if(m.type==='coop')return startCoop();if(m.round<3)return nextRound();const i=pals().indexOf(m.pal),t=m.first?`${m.sum}点！コイン+200`:`${m.sum}点（記録は最初の${m.pal.mine}点のまま）`;friendHub();palView(i,t);const v=verdict(m.pal);se(v==='lose'?'lose':'win')}
/* ---------- ログインボーナス ----------
   1日1回、地図を開いたときにもらえる。7日で1周。休んだ日があっても、つづきから進む */
const DAILY=[{c:100},{c:150,g:[3,0]},{ch:1},{c:200},{c:250,g:[0,3]},{c:300},{ch:1,c:500}];
/* イベントのログインボーナス: ふつうの分とは別に、イベントの間だけもらえる。S.evd={k,last,n} */
const jst=()=>new Date(Date.now()+324e5).toISOString().slice(0,10);
function evDay(){const L=EVENT.login;if(!L||!eventOn())return null;const q=S.evd?.k===L.k?S.evd:{last:'',n:0};return{L,n:q.n,got:q.last===jst()||q.n>=L.days.length}}
const growWord=g=>growChips(...g).map(c=>c[1]).join('、');
const evFace=g=>`${artOf('coin')}`,evWord=g=>`${g.c}<br>${g.g.map((v,i)=>v?`<span class="dg">${artOf(i?'scroll':'drop')}×${v}</span>`:'').join('')}`;
const evRow=()=>{const e=evDay();return e?`<h3 class="evh">${EVENT.name} <small>${EVENT.word}</small></h3><div class="days evd">${e.L.days.map((d,k)=>`<div class="day${k<e.n?' fin':k===e.n&&!e.got?' now':''}${k===6?' last':''}"><small>${k+1}日目${k===e.n&&!e.got?'<i>今日</i>':''}</small>${evFace(d)}<b>${evWord(d)}</b></div>`).join('')}</div>`:''};
const today=()=>{const d=new Date();return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
/* もらえるのは星3だけ。まだ仲間でないキャラ、つぎに凸が残っているキャラを先に選ぶ */
const dailyChar=()=>{const l=POOLS.char.filter(p=>p.r===3),a=l.filter(p=>!S.chars[p.id]),b=l.filter(p=>S.chars[p.id]&&totsu(S.chars[p.id])<MAX_TOTSU);return any1(a.length?a:b.length?b:l)};
const dailyFace=g=>g.ch?`<span class="qm">？</span>`:artOf('coin'),dailyWord=g=>g.ch?`★3キャラ${g.c?`<br>+${g.c}`:''}`:g.g?`${g.c}<br><span class="dg">${artOf(g.g[0]?'drop':'scroll')}×${g.g[0]||g.g[1]}</span>`:`${g.c}`;
/* いま何日目か。done=この周で受けとった日数 got=今日の分を受けとったか */
const dayNow=()=>{S.daily||={last:'',n:0};const got=S.daily.last===today(),n=S.daily.n;return{got,done:got?(n-1)%7+1:n%7}};
function dayMark(){const on=!dayNow().got||evDay()?.got===false;$('daybtn').innerHTML=DAY_ICON+(on?'<em>!</em>':'');$('daybtn').setAttribute('aria-label',on?'ログインボーナス、今日の分を受けとれます':'ログインボーナス')}
const DAY_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500v4M15.500 3.500v4"/><path d="M8.500 15l2.500 2.500 4.500-4.500"/></svg>';
/* 7日分の一覧。「!」がついている間は、ここからも受けとれる */
function dayBox(){const el=$('daily'),{got,done}=dayNow(),ev=evDay(),open=got&&ev?.got!==false;el.setAttribute('aria-label','ログインボーナス');
  el.innerHTML=`<div class="panel dayp"><h2>ログインボーナス</h2>${evRow()}${ev?'<h3 class="evh nm">デイリー</h3>':''}<p class="note">${got?`今日の分は受けとりました。${done<7?`次は${done+1}日目です。`:'次は、新しい1日目です。'}`:'1日1回もらえます。7日で1周です。'}</p><div class="days">${DAILY.map((d,k)=>`<div class="day${k<done?' fin':k===done?got?' next':' now':''}${k===6?' last':''}"><small>${k+1}日目${k===done?got?'<i>つぎ</i>':'<i>今日</i>':''}</small>${dailyFace(d)}<b>${dailyWord(d)}</b></div>`).join('')}</div>${open?'<button id="gclose" class="wide">とじる</button>':`<button class="main big stick" id="dget">${ev?'今日の分を受けとる':`${done+1}日目を受けとる`}</button>`}</div>`;el.hidden=false;
  if(open)$('gclose').onclick=()=>{se('back');el.hidden=true;el.innerHTML=''}}
$('daybtn').addEventListener('click',()=>{se('tap');dayNow().got&&evDay()?.got!==false?dayBox():dailyBonus()});
async function dailyBonus(){const d0=dayNow().got,e=evDay(),ev=e&&!e.got?e.L.days[e.n]:null;if(d0&&!ev)return;const i=S.daily.n%7,g=d0?{}:DAILY[i],el=$('daily');dayBox();
  await new Promise(r=>{$('dget').onclick=r});$('dget').disabled=true;if(ev){S.evd={k:e.L.k,last:jst(),n:e.n+1};S.coins+=ev.c;addGrow(...ev.g)}if(!d0)S.daily={last:today(),n:S.daily.n+1};let o=null,p=null;if(g.c)S.coins+=g.c;if(g.g)addGrow(...g.g);if(g.ch){p=dailyChar();o=gain(S,p);if(o.full)addGrow(1,0)}save();
  const nows=[...el.querySelectorAll('.now')];nows.forEach(x=>x.classList.add('fin'));se(o?'join':'coin');if(!calm)nows.forEach(x=>x.animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'none'}],{duration:320}));const ex=ev?`<span class="evg">${EVENT.name} ${e.n+1}日目</span>コイン+${ev.c}、${growWord(ev.g)}`:'';await wait(480);
  if(p)await showItem({name:nameOf(p.id),art:`<img class="art" alt="" src="${PICS[lookOf(p.id)]}" style="${auraCss(auraN(S.chars[p.id]))}">`},(o.isNew?'新しい仲間になった！':o.totsu?`同じキャラなので、凸が${o.totsu}段階になった！`:'もう最大なので、かわりに成長のしずくを1つもらった！')+(g.c?`<br>コイン +${g.c}`:'')+ex,true);
  else if(d0)await showItem({name:`${ev.c}コイン`,art:artOf('coin')},ex,true);
  else await showItem({name:`${g.c}コイン`,art:artOf('coin')},(g.g?ev?growWord(g.g):chips(growChips(...g.g)):ev?'':'また明日もあそびに来てね！')+ex,true);
  el.hidden=true;el.innerHTML='';$('coins').textContent=S.coins;dayMark();if(mode==='home')home();if(mode==='grow')growBox();if(mode==='gacha')gachaHome()}
/* ---------- プレゼントボックス ----------
   だれでも1人1回ずつ受けとれる。新しく配るときは、うしろに1行足す(idは変えない) */
const GIFTS=[{id:'start2000',c:2000,name:'はじめての贈り物'},
 {id:'sorry10000',c:10000,name:'お詫びのプレゼント',until:EVENT.until,note:'データが消えてしまった<br>方へのお詫びです。<br>申し訳ありませんでした。<br>受けとりは12/31の<br>23:59までです。'},
 {id:'xmas1000',c:1000,name:'クリスマスイベント<br>開催記念',until:EVENT.until,note:'受けとりは12/31の<br>23:59までです。'}];
const giftLeft=()=>GIFTS.filter(g=>!S.gifts?.[g.id]&&!(g.until&&Date.now()>=g.until));
function giftMark(){const n=giftLeft().length;$('giftbtn').innerHTML=GIFT_ICON+(n?`<em>${n}</em>`:'');$('giftbtn').setAttribute('aria-label',n?`プレゼントボックス、${n}件とどいています`:'プレゼントボックス')}
const GIFT_ICON='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h18v4H3zM5 12h14v9H5zM12 8v13M12 8C8 8 6 6.500 7 4.500S11 4 12 8c1-4 4-5.500 5-3.500S16 8 12 8z"/></svg>';
function giftBox(){const el=$('daily'),l=giftLeft();el.setAttribute('aria-label','プレゼントボックス');el.innerHTML=`<div class="panel"><h2>プレゼントボックス</h2>${l.length?l.map(g=>`<div class="gift">${artOf('coin')}<p><b>${g.name}</b><span>${g.c}コイン</span>${g.note?`<small>${g.note}</small>`:''}</p><button class="main" data-id="${g.id}">受けとる</button></div>`).join(''):'<p class="note">いま届いているプレゼントはありません。</p>'}<button id="gclose" class="wide">とじる</button></div>`;el.hidden=false;
  $('gclose').onclick=()=>{se('back');el.hidden=true;el.innerHTML='';if(mode==='gacha')gachaHome()};
  el.querySelectorAll('[data-id]').forEach(b=>b.onclick=async()=>{const g=GIFTS.find(g=>g.id===b.dataset.id);if(!giftLeft().includes(g)){giftMark();return giftBox()}(S.gifts||={})[g.id]=1;S.coins+=g.c;save();giftMark();$('coins').textContent=S.coins;se('chest');await showItem({name:`${g.c}コイン`,art:artOf('coin')},g.name.replace('<br>',''),true);giftBox()})}
$('giftbtn').addEventListener('click',()=>{se('tap');giftBox()});
/* ---------- 幻のキャラが出たときの場面 ---------- */
async function mythScene(o,id){const live=()=>id===run,box=$('myth'),txt=box.querySelector('p'),big=box.querySelector('b'),dw=['mugen','tenrai','senjin6'].includes(o.id),dk=dw||['koku','kokuen','crown6'].includes(o.id),au=o.id==='auro',C=au?['#ffffff','#5affc0','#5ad8ff','#a88aff','#ff8ae0']:dw?['#ffffff','#8ff0ff','#b48cff','#5a3ae0','#ffcf5a']:dk?['#ffffff','#ff1e3a','#ff8a5a','#5a1430','#8a5ac8']:['#ffffff','#8ff4ff','#ffcf3a','#ff9fe0','#b48cff'],M1=au?'#5affc0':dw?'#8a6aff':dk?'#ff1e3a':'#ffcf3a',M2=au?'#a88aff':dw?'#8ff0ff':dk?'#8a4ae0':'#8ff4ff',NG=au?'#020a18':dw?'#070420':dk?'#120208':'#0a0630';
  const z0=zoom,end=()=>{box.hidden=true;zoom=z0};$('scenebtn').hidden=true;machines[kind].g.visible=false;guest.clear();guest.scale.setScalar(1);$('gname').hidden=true;bgm(null);se('hush');dim(1,'#04021a');box.hidden=false;big.hidden=true;txt.textContent={yaku:'……八つの雲が、わかれていく。',koku:'……黒い煙が、光をのみこんでいく。',kokuen:'……すべての火が、いっせいに消えた。',crown6:'……からっぽの玉座から、煙があがる。',mugen:'……千の刀が、いっせいに鳴った。',tenrai:'……空が、まっぷたつに割れる。',senjin6:'……九つの刃が、月をかこむ。',auro:'……冬の夜空に、オーロラがおりてくる。'}[o.id]||'……時が、とまった。';txt.animate([{opacity:0},{opacity:1}],{duration:700,fill:'both'});
  const face=add3(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({alphaMap:circleTex,color:M1,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}),V3(0,1.15,0)),floor2=add3(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({alphaMap:circleTex,color:M2,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}),V3(0,.03,0));floor2.rotation.x=-Math.PI/2;
  const spinRing=(k,z,op)=>{face.quaternion.copy(cam.quaternion);face.rotateZ(-k*k*9);face.scale.setScalar(z);face.material.opacity=op;floor2.rotation.z=k*5;floor2.scale.setScalar(z*.9);floor2.material.opacity=op};
  /* 光が時計の輪に吸いこまれていく */
  await tween(2300,k=>{spinRing(k,1.5-k*.7,Math.min(1,k*2));const n=calm?1:1+k*4|0;for(let i=0;i<n;i++){const t=Math.random()*6.283,r=1.6+Math.random();puff({at:V3(Math.sin(t)*r*.3,1.15+Math.cos(t)*r,Math.sin(t)*r),n:1,tile:['spark','glow','star'],col:C,size:[.22,.03],life:.6,to:V3(0,1.15,0),add:.8,vr:4})}lit(V3(0,1.2,0),M2,k*10);if(dk&&!calm){for(let i=0;i<2;i++)puff({at:V3(rnd(1.6),.1+k*2.2*Math.random(),rnd(1.6)),n:1,tile:'smoke',col:['#0a060e','#241424'],size:[.9,1.7],life:1.1,v:.4,to:V3(0,1.15,0),a:.7});if(Math.random()<.05+k*.14)zap(V3(rnd(1.5),2.9,rnd(1.2)),V3(rnd(1.2),.05,rnd(1.2)),dw?'#8ff0ff':'#ff1e3a')}if(k>.6)shake(.02+k*.03)});
  if(!live()){end();return}
  /* 「幻」の文字とともに、星空がひらける */
  flashScreen('#ffffff',1);se('myth');navigator.vibrate?.([60,60,200]);shake(.2);txt.textContent='';setLand('dark');dim(.55,NG);if(dk)hakiBurst(V3(),dw?4:2);big.hidden=false;big.animate([{transform:'scale(3.2) rotate(-8deg)',opacity:0},{transform:'scale(1) rotate(0)',opacity:1,offset:.22},{transform:'scale(1.06)',opacity:1,offset:.72},{transform:'scale(1.5)',opacity:0}],{duration:1700,easing:'ease-out',fill:'both'});
  for(let i=0;i<3;i++)blast(V3(0,1.1,0),C[1+i],2.4+i,600+i*200);puff({at:V3(0,1.1,0),n:80,tile:['star','spark','streak'],col:C,v:8,size:[.42,.05],life:1.3,vr:5,add:.5,drag:1.4});
  await tween(1500,k=>spinRing(1+k*.4,.8+k*1.1,1-k));drop(face,floor2);if(!live()){end();return}big.hidden=true;
  const b=figure(o);b.rotation.y=-Math.PI/2+.12;guest.add(b);
  /* 光の柱の中を、ゆっくりおりてくる */
  dim(.25,NG);circle(V3(),M1,1.7,2600);pillar(V3(),dw?'#8a6aff':dk?'#ff1e3a':'#b48cff',1.5,5,2400);pillar(V3(),M2,.9,5,2100);
  const feather=()=>puff({at:V3(rnd(1.7),3.1,rnd(1.7)),n:1,tile:dw?['spark','streak']:dk?['flame','petal']:'petal',col:dw?['#8ff0ff','#b48cff','#ffffff']:dk?['#ff6a3a','#ff1e3a','#6a6070','#2a2430']:['#ffffff','#cfe8ff','#d8c8ff','#ffe9a0'],v:.8,dir:[0,-1,0],spread:.3,size:[.2,.16],life:2.6,drag:.1,vr:2});
  await tween(2100,k=>{const e=1-(1-k)**3;zoom=z0*(1+.3*e);b.position.y=2.3*(1-e);b.rotation.y=-Math.PI/2+.12+(1-e)*5;b.userData.flash.value=(1-k)*1.1;if(!calm&&Math.random()<.5)feather();lit(V3(0,1.4,0),'#d8c8ff',7)});if(!live()){end();return}
  const g=$('gname');g.className='my';g.innerHTML=`<small>幻の${GNAME[o.k]} 0.1%の出会い</small>${o.k==='char'?nameOf(o.id):defOf(o).name}`;g.style.setProperty('--c','#5a3ae0');g.hidden=false;dim(0);hakiBurst(V3(),b.userData.haki);flashScreen(dw?'#a88aff':dk?'#ff3a4a':'#ffe9a0',.4);puff({at:V3(0,1,0),n:40,tile:['star','spark'],col:C,v:5.5,size:[.36,.05],life:1.1,g:1.5,vr:5});
  let on=true;$('scenebtn').textContent='つづける';const tap=pressNext().then(()=>on=false);
  while(on&&live())await tween(400,()=>{if(!calm&&Math.random()<.12)feather()});
  if(live())await tap;g.className='';g.hidden=true;end();guest.clear();setLand(shrineOf())}
let foeT=0;
/* ---------- 冒険の地図 ---------- */
/* 5つの足場の場所 [右,おく] */
const PAD5=[[-.95,-2],[.8,-1.35],[-.85,-.35],[.9,.55],[-.05,1.9]],PAD7=[[-1.1,-2.05],[.1,-1.9],[1.15,-1.2],[.1,-.5],[-1.05,.1],[.95,.7],[-.05,1.9]];let PADS=PAD5;const mapG=new T.Group();mapG.visible=false;arena.add(mapG);
/* page=見ているワールドの通し番号(2周めは、そのつづきから数える) */
let page=0,pick=1,walking=0;const padAt=i=>spot(...PADS[i]),/* 自分のキャラの立つ所。ボスの足場では、重ならないように手前の横 */standAt=i=>i===PADS.length-1?spot(-1.02,1.22):padAt(i),firstOf=()=>page>=EVP?EV+1+(page-EVP)*LONG:page<P2?page*NODES+1:at2(page-P2)+1,worldNow=()=>worldOf(firstOf()),front=()=>frontOf(S,firstOf()),P2=CH2/NODES,lastPage=()=>page>=EVP?EVP+(W2ON&&S.xm>LONG?1:0):page<P2?pageOf(S.stage):Math.min(pageOf(front()),P2+WORLDS2.length-1),pageOf=st=>st>EV?EVP+Math.min(W2ON,evW(st)):chOf(st)?P2+w2(st):(st-1)/NODES|0,sure=(w,k)=>S.seen[k+w];
/* イベントのページ。evOn=いまイベントの村にいる */
const EVP=EV/NODES;let evOn=false;evLv=st=>Math.max(S.chars[S.sel]?.lv||1,needX(st)&&isBoss(st)&&S.chars[mateOf()]?.lv||1);
function goEvent(){if(!eventOn())return mapHome();evOn=true;if(!S.xm){S.xm=1;save()}se('ok');adventure()}
$('rkb').addEventListener('click',()=>{if(mode!=='map'||walking)return;se('tap');window.rankBox?.(page>=EVP?'w':'q')});$('evb').addEventListener('click',()=>{if(mode!=='map'||walking)return;if(page>=EVP){evOn=false;se('back');mapHome()}else goEvent()});
/* 足場と点線の道を作りなおす */
function drawMap(){mapG.clear();const Z=PADS.length-1;const W=worldNow(),st0=firstOf(),top=front(),done=i=>st0+i<top;
  const c=new T.CatmullRomCurve3(PADS.map((p,i)=>padAt(i)),false,'catmullrom',.6);for(let i=1;i<11*Z;i++){const k=i/11/Z,p=c.getPoint(k),on=k*Z<=clamp(top-st0,0,Z)+.05;if(PADS.some((q,j)=>padAt(j).distanceTo(p)<(j===Z?.72:.5)))continue;part(mapG,ball,on?'#fffdf4':'#7a7288',[p.x,-.1,p.z],[.085,.04,.085])}
  PADS.forEach((q,i)=>{const p=padAt(i),big=i===Z?1.45:1,col=done(i)?'#ffd02e':st0+i===top?'#e2412c':'#8d879c';part(mapG,DISC,'#fffdf4',[p.x,-.1,p.z],[.42*big,.13,.42*big]);part(mapG,DISC,col,[p.x,-.02,p.z],[.35*big,.06,.35*big],[0,0,0],false);
    if(i===giftAt(Z+1)-1&&!S.bag[W.gift])chest(mapG,V3(p.x+SIDE.x*-.62,-.12,p.z+SIDE.z*-.62),.62);
    if(i===Z){const b=new T.Group();creature(done(Z)&&(W!==EVENT.W2||S.chars.sera)?W.join:W.boss,b);b.position.copy(p).setY(.02);b.rotation.y=VIEW;b.scale.setScalar(done(Z)&&(W!==EVENT.W2||S.chars.sera)?.5:.6);b.userData.t=2;mapG.add(b);mapG.userData.boss=b;}})}
const DISC=new T.CylinderGeometry(1,1,1,36);
/* 宝箱 */
function chest(g,p,z){const b=new T.Group(),lid=new T.Group(),half=new T.CylinderGeometry(.3,.3,.9,20,1,false,0,Math.PI);part(b,new T.BoxGeometry(.9,.42,.6),'#b8642e',[0,.21,0]);part(b,new T.BoxGeometry(.14,.44,.62),'#ffd02e',[-.3,.21,0],[1,1,1],[0,0,0],false);part(b,new T.BoxGeometry(.14,.44,.62),'#ffd02e',[.3,.21,0],[1,1,1],[0,0,0],false);
  part(lid,half,'#cf7a3a',[0,0,.3],[1,1,1],[0,0,Math.PI/2]);part(lid,new T.BoxGeometry(.2,.2,.08),'#ffd02e',[0,-.02,.62],[1,1,1],[0,0,0]);lid.position.set(0,.42,-.3);b.add(lid);b.position.copy(p);b.scale.setScalar(z);b.rotation.y=VIEW;g.add(b);b.userData.lid=lid;return b}
/* 地図の画面。page=見ているワールド pick=選んでいるステージ */
function mapHome(to){if(evOn&&!eventOn())evOn=false;if(to!==undefined&&to<EVP)evOn=false;page=to??(evOn?EVP:S.ch&&open2(S)?P2:0);if(to===undefined)page=lastPage();{const f=firstOf();PADS=nodesOf(f)>NODES?PAD7:PAD5;pick=clamp(front(),f,f+PADS.length-1)}const c=page<P2?0:1;if(page<EVP&&(S.ch||0)!==c){S.ch=c;save()}
  choosing=1;first=null;zoom=1;spin=0;guest.clear();document.body.className='';setField('open');setLand(worldNow().land);show('map');solo(S.sel,standAt(nodeAt(pick)));drawMap();bgm(worldNow().land);mapHud()}
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="4" y="11" width="16" height="10" rx="3" fill="currentColor"/></svg>';
function mapHud(){mapF=null;const W=worldNow(),st0=firstOf(),lap=lapAt(st0),f=foeFor(pick),boss=isBoss(pick),top=front(),old=pick<top,c2=page>=P2,ev=page>=EVP;
  $('evb').hidden=!eventOn();$('rkb').hidden=!window.rankBox;$('rkb').innerHTML='<svg viewBox="0 0 32 26" aria-hidden="true"><path d="M3 22L1 6l8 6 7-11 7 11 8-6-2 16z" fill="#ffd45e" stroke="#1a1006" stroke-width="1.6"/></svg>ランキング';$('evb').className=ev?'back':S.xm&&!(W2ON&&S.xm===LONG+1&&!S.seen.open91)?'':'new';$('evb').innerHTML=ev?'冒険にもどる':`<img alt="" src="${PICS['#bell4']}"><span><b>${EVENT.name}イベント</b><small>期間限定　<i class="lmt">${limLeft()}</i></small></span><u>挑戦する</u>`;$('wname').innerHTML=`<small>${ev?`${EVENT.name}イベント ${EVENT.word}`:c2?`第${chapAt(st0)}章 ワールド${(page-P2)%3+1}`:lap?`夢の中 ${lap+1}周め`:`ワールド${page+1}`}</small><span>${W.name}</span>${MAPI}`;$('wprev').disabled=page===0||page===P2||page===EVP;$('map').classList.toggle('need',needX(st0));$('wnext').disabled=page>=lastPage();
  $('nodes').replaceChildren(...PADS.map((q,i)=>{const b=document.createElement('button'),st=st0+i,no=numOf(st),lock=st>top;b.className=(st===pick?'on ':'')+(lock?'lock':st<top?'ok':'now');b.innerHTML=lock?LOCK:`<span>${st<top?'✓':''}${i===PADS.length-1?'ボス':no}</span>`;b.setAttribute('aria-label',lock?`ステージ${no}（まだ行けません）`:`ステージ${no}${st<top?'（クリアずみ）':''}`);b.setAttribute('aria-pressed',st===pick);b.addEventListener('click',()=>walkTo(st));return b}));
  /* 次に戦う2体の形を、選んでいる間に読んでおく */clearTimeout(foeT);foeT=setTimeout(()=>preload([f.look||f.id,lookOf(S.sel)]),500);
  $('mfoe').innerHTML=`<img alt="" src="${PICS[f.look]||PICS[f.id]}"><div><b>${boss?'ボス':`ステージ${numOf(pick)}`}　${f.name}</b><p>${tag(f.type)} レベル${f.lv}${f.gear?` <span class="wg">${GEARS[f.gear].name}</span>`:''}</p><p>${boss&&W===EVENT.W2&&!(S.chars.sera&&S.kuro)?old?dropWord(S):'2回目からの勝ちで、仲間になることがある':old&&boss&&ev?totsu(S.chars[W.join])<MAX_TOTSU?`勝つたびに、${nameOf(W.join)}の凸が上がる！`:'2回目からは、コインが半分':old?'2回目からは、コインが半分':nodeAt(pick)===giftAt(PADS.length)-1&&!S.bag[W.gift]?'勝つと宝箱があく！':boss&&!S.chars[W.join]?'勝つと仲間になる！':boss&&Object.keys(S.chars).length>1?'出す2体を選んで戦います':`${nameOf(S.sel)}（レベル${S.chars[S.sel].lv}）で戦います`}</p>${needX(pick)?needLine():''}</div>`;if($('mchg'))$('mchg').onclick=async()=>{if(walking||irisStop)return;se('tap');if(await needBox(1))goStage(pick)};$('gomap').textContent=boss?'ボスに挑む':'挑む';$('mfoe').className=boss?'boss':''}
/* 選んだステージまで、道にそって歩く */
async function walkTo(st){if(st>front()){se('no');return}if(st===pick||walking)return;const a=nodeAt(pick),b=nodeAt(st),d=Math.sign(b-a),id=run,w=me;pick=st;mapHud();walking=1;for(let i=a;i!==b;i+=d){const p=standAt(i),q=standAt(i+d);se('step');me.yaw=Math.atan2(q.x-p.x,q.z-p.z);await tween(260,k=>{w.root.position.lerpVectors(p,q,k);w.root.position.y=Math.sin(k*Math.PI)*.35+.02});if(id!==run||w!==me){walking=0;return}}walking=0;me.yaw=VIEW;}
$('wprev').addEventListener('click',()=>{se('tap');mapHome(page-1)});$('wnext').addEventListener('click',()=>{se('tap');mapHome(page+1)});
/* ボタンを足場の上に重ねる */
function placeNodes(){const l=$('nodes').children;for(let i=0;i<l.length;i++){const v=padAt(i).setY(-.02).project(cam);l[i].style.transform=`translate(${((v.x+1)/2*innerWidth).toFixed(1)}px,${((1-v.y)/2*fullH()).toFixed(1)}px)`}}

/* ---------- 会話 ---------- */
let talkEnd=null;const speaker=id=>CHARS[id]||bossOf(id);
async function talk(lines){const id=++run;show('talk');mapG.visible=false;ringOn(false);acts.forEach(a=>a.root.visible=false);bgm('talk');let stop=false,next=null,who='';const tap=()=>next?.();$('talk').onclick=e=>{if(e.target.closest('#tskip')){stop=true;se('back')}tap()};
  for(const[w,t]of lines){if(stop||id!==run)break;const c=speaker(w),boss=!CHARS[w];if(w!==who){who=w;const im=$('tface');im.src=PICS[w];im.alt='';im.className=boss?'boss':'';im.getAnimations?.().forEach(a=>a.cancel());if(!calm)im.animate([{transform:'translateY(40px) scale(.86)',opacity:0},{transform:'translateY(-8px) scale(1.04)',opacity:1,offset:.7},{transform:'none'}],{duration:300,easing:'ease-out'});if(boss)se('roar')}
    $('tname').textContent=c.name;$('tname').style.background=TYPES[c.type].color;const el=$('ttext'),L=[...t];let fast=calm;el.textContent='';next=()=>fast=true;for(let i=0;i<L.length;i++){if(fast)break;el.textContent+=L[i];if(i%3===0)se('talk');await wait(/[。、！？…]/.test(L[i])?110:32);if(stop||id!==run)break}
    el.textContent=t;if(stop||id!==run)break;$('tmore').hidden=false;await new Promise(r=>next=r);$('tmore').hidden=true;if(!stop)se('tap')}
  $('tmore').hidden=true;$('talk').onclick=null;return id===run}
/* 仲間が加わる場面 */
async function joinScene(cid){const id=++run,c=CHARS[cid];show('join');ringOn(true);acts.forEach(a=>a.root.visible=false);mapG.visible=false;$('jmsg').innerHTML=`<b>${c.name}が仲間になった！</b><span>${evOnly(c)?'クリスマスだけの、期間限定キャラです。':'冒険でだけ仲間になるキャラです。'}とくい技「${MOVES[c.sig].name}」も使えます。</span>`;$('jok').hidden=true;bgm(null);se('join');await reveal({k:'char',id:cid,r:5,isNew:true});if(id!==run)return false;dim(0);$('jok').hidden=false;await new Promise(r=>$('jok').onclick=()=>{se('ok');r()});$('gname').hidden=true;guest.clear();return id===run}
/* 宝箱をあける場面 */
async function giftScene(k){const id=++run,it=ITEMS[k];show('join');ringOn(true);acts.forEach(a=>a.root.visible=false);mapG.visible=false;guest.clear();guest.scale.setScalar(1);const b=chest(guest,V3(0,0,0),1.7);b.rotation.y=-Math.PI/2+.25;$('jmsg').innerHTML='<b>宝箱を見つけた！</b><span>なにが入っているかな？</span>';$('jok').hidden=true;
  await tween(700,k=>b.rotation.z=Math.sin(k*40)*.05*(1-k));if(id!==run)return false;se('chest');puff({at:V3(0,1,0),n:36,tile:['star','spark'],col:['#ffffff','#ffe27a','#ffb02e'],v:5,dir:[0,1,0],spread:.6,size:[.4,.05],life:1.1,g:3,vr:5});pillar(V3(),'#ffcf3a',.9,3.4,1200);await tween(420,k=>b.userData.lid.rotation.x=-1.9*(1-(1-k)**3));if(id!==run)return false;
  showItem(k);$('jmsg').innerHTML=`<b>「${it.name}」を手に入れた！</b><span>冒険のあいだ、ずっと${it.note}。</span>`;$('jok').hidden=false;await new Promise(r=>$('jok').onclick=()=>{se('ok');r()});$('get').hidden=true;guest.clear();return id===run}
/* まだ見ていない場面を順番に見せてから、地図にもどる */
let playing=false;async function adventure(){if(playing)return;playing=true;walking=0;const see=k=>{S.seen[k]=1;save()};
  try{await askNick();if(S.catchup){delete S.catchup;setLand('open');const l=[...PLACES.map(p=>p.W.join),'popo'].filter(k=>S.chars[k]&&!S.seen['join'+k]);if(!await talk(CATCHUP))return;for(const k of l){see('join'+k);if(!await joinScene(k))return}}
    const tell=async({W,k:w,at:base,n})=>{const top=frontOf(S,base+1);if(w===91&&!evOn)return 1;
      if(top>base&&!sure(w,'open')){setLand(W.land);if(!await talk(W.open))return;see('open'+w);if(w===10)S.ch=1}
      if(top>base+giftAt(n)&&!sure(w,'gift')){setLand(W.land);if(!await giftScene(W.gift))return;see('gift'+w)}
      if(top>base+n&&!sure(w,'after')){setLand(W.land);if(w===91&&!await purify())return;const own=w!==91||S.chars[W.join];if(!await talk(own?W.after:W.after0))return;see('after'+w);if(own&&!S.seen['join'+W.join]){see('join'+W.join);if(!await joinScene(W.join))return}}
      if(w===91&&S.seen.after91&&S.chars.sera&&!S.seen.joinsera){setLand(W.land);if(!await talk(W.back))return;see('joinsera');if(!await joinScene('sera'))return}return 1};for(const q of PLACES)if(q.k<10&&!await tell(q))return;
    if(S.stage>NODES*WORLDS.length&&!S.seen.joinpopo){see('joinpopo');if(!await joinScene('popo'))return}
    if(S.stage>NODES*WORLDS.length&&!S.seen.lap){setLand('dark');if(!await talk(LAPTALK))return;see('lap')}
    for(const q of PLACES)if(q.k>9&&!await tell(q))return;
    const from=fresh;fresh=0;mapHome();{const t=front();if(from&&nodeAt(t)&&!calm&&worldOf(t)){pick=t-1;me.root.position.copy(standAt(nodeAt(pick)));walkTo(t)}}await newsAuto();await dailyBonus()}finally{playing=false}}
let fresh=0;

/* ---------- 島の地図 ----------  ワールドと周回を大まかに選ぶ。WORLDS に足すと、島も自動でふえる */
const MAPI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg>';
function atlas(ch=chapAt(firstOf()),lap=ch>1?0:lapAt(firstOf())){const c2=ch>1,most=open2(S)?Math.min(CHAPS.length,chapAt(front2())):1;const el=$('daily'),WS=c2?WORLDS2.slice(ch*3-6,ch*3-3):WORLDS,N=WS.length,base=c2?P2+ch*3-6:lap*N,top=c2?front2():S.stage,cur=pageOf(top),laps=lapAt(S.stage)+1,X=[26,74],H=138,at=i=>[X[(i%4===1||i%4===2)|0],(i/2|0)*H+62+(i%2)*14],all=N,tall=Math.ceil(all/2)*H+14;el.setAttribute('aria-label','島の地図');
  const path=Array.from({length:all-1},(_,j)=>{const i=j+1,[a,b]=at(j),[c,d]=at(i);return`<path class="${base+i<=cur?'on':''}" d="M${a} ${b}Q${(a+c)/2+(a===c?(a>50?12:-12):0)} ${(b+d)/2-(a===c?0:16)} ${c} ${d}"/>`}).join('');
  const isle=(w,i)=>{const g=base+i,[x,y]=at(i),done=g<cur,open=g<=cur,met=c2?open:S.stage>i*NODES,beat=c2?done:S.stage>(i+1)*NODES;return`<button class="isle${done?' done':open?' now':' lock'}${g===page?' here':''}" data-g="${g}" style="left:${x}%;top:${y}px" ${open?'':'disabled'}><i class="im" style="background-image:url(${PICS['land-'+w.land]})">${open?`<img alt="" src="${PICS[w.boss]}" class="${beat?'':'shade'}">`:LOCK}</i><b>${met?w.name:'？？？'}</b><small>${done?'✓ クリア':open?`ステージ ${nodeAt(top)+1}/${nodesOf(top)}`:'まだ行けない'}</small></button>`};
  const[sx,sy]=at(N),soon=0?`<button class="isle lock" style="left:${sx}%;top:${sy}px" disabled><i class="im">${LOCK}</i><b>門の向こう</b><small>準備中</small></button>`:'';
  const was=el.querySelector('.atlas')?.getBoundingClientRect().top;el.innerHTML=`<div class="panel atlas"><h2>島の地図</h2>${most>1?`<div class="laps chs">${CHAPS.slice(0,most).map((n,i)=>`<button data-c="${i+1}" aria-pressed="${ch===i+1}">第${i+1}章</button>`).join('')}</div>`:''}<p class="chn">${CHAPS[ch-1]}</p>${laps>1&&!c2?`<div class="laps">${Array.from({length:laps},(_,i)=>`<button data-lap="${i}" aria-pressed="${i===lap}">${i+1}周め</button>`).join('')}</div>`:''}<div class="sea${['',' sky',' cave',' time',' star'][ch-1]}" style="height:${tall}px"><svg viewBox="0 0 100 ${tall}" preserveAspectRatio="none" aria-hidden="true">${path}</svg>${WS.map(isle).join('')}${soon}</div><button class="wide" id="gclose">とじる</button></div>`;/* 章をかえても、上の端と×の場所は動かさない */if(was!==undefined){const b=el.querySelector('.atlas').style;b.alignSelf='start';b.marginTop=was-16+'px';b.maxHeight=fullH()-16-was+'px'};el.hidden=false;
  const shut=()=>{el.hidden=true;el.innerHTML=''};$('gclose').onclick=()=>{se('back');shut()};el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{se('tap');+b.dataset.c>1?atlas(+b.dataset.c):atlas(1,page<P2?undefined:lapAt(S.stage))});el.querySelectorAll('[data-lap]').forEach(b=>b.onclick=()=>{se('tap');atlas(1,+b.dataset.lap)});el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{se('ok');shut();mapHome(+b.dataset.g)});el.querySelectorAll('.laps [aria-pressed=true]').forEach(b=>b.scrollIntoView({inline:'center',block:'nearest'}));el.querySelector('[data-lap][aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'})}
const front2=()=>frontOf(S,CH2+1);
$('wname').addEventListener('click',()=>{if(mode!=='map'||walking)return;se('tap');atlas()});
/* ---------- クリスマスの追加ステージ(暗夜の大聖堂) ----------
   入るには、クリスマスガシャのキャラ、技、装備のどれか(聖夜の力)がいる。判定は story.js の xmPow */
const needLine=()=>{const own=Object.keys(S.chars).filter(k=>xmPow(S,k)),b=isBoss(pick);return b?`<p class="need ${own.length?'ok':'ng'}">${own.length?'✓ 2体のどちらかに':'✕ '}聖夜の力がいります</p>`:xmPow(S,S.sel)?`<p class="need ok">✓ 聖夜の力（${xmPow(S,S.sel)}）${own.length>1?'<button id="mchg">キャラ変更</button>':''}</p>`:'<p class="need ng">✕ 聖夜の力がいります</p>'};
/* 聖夜の力がない時。持っているキャラがいれば、その場で選べる。chg=もう挑める時に「キャラを変える」から開いた */
function needBox(chg){const el=$('daily'),b=isBoss(pick),own=b?[]:Object.keys(S.chars).filter(k=>xmPow(S,k)).sort((a,b)=>S.chars[b].lv-S.chars[a].lv||CHARS[b].r-CHARS[a].r);let f=foeFor(pick),at=chg&&own.includes(S.sel)?S.sel:own[0];if(!chg)se('no');
  return new Promise(done=>{const shut=ok=>{el.hidden=true;el.innerHTML='';done(ok)};el.setAttribute('aria-label',chg?'出すキャラを選ぶ':'聖夜の力がいります');
    const draw=()=>{const s0=S.sel;if(at)S.sel=at;f=foeFor(pick);S.sel=s0;el.innerHTML=`<div class="panel grow carry prof pbox nbox"><h2>${chg?'出すキャラを選ぶ':'聖夜の力がいります'}</h2>${chg?'':`<p class="nlead">このステージでは、次のどれか1つがあるキャラだけが戦えます。</p><ul class="nlist"><li><b>キャラ</b>聖夜のキャラガシャで仲間にしたキャラ</li><li><b>技</b>聖夜の技ガシャの技を、つけている</li><li><b>装備</b>聖夜の装備ガシャの装備を、つけている</li></ul>`}${own.length?`<div class="pvs"><p class="pfoe"><img alt="" src="${PICS[f.look]||PICS[f.id]}"><span><small>相手</small><b>${f.name}</b>${tag(f.type)} Lv.${f.lv}</span></p><p class="pfoe me"><img alt="" src="${PICS[lookOf(at)]}"><span><small>選んだキャラ</small><b>${nameOf(at)}</b>${rTag(at)}${tag(CHARS[at].type)} Lv.${S.chars[at].lv}</span>${fitOf(at,f)}</p></div><p class="phint">${chg?'聖夜の力があるキャラから選べます':'行けるキャラを選んでください'}</p><div class="icg mtg pkg">${own.map(k=>pickCell(k,f,k===at)).join('')}</div><div class="prow"><button id="pback">もどる</button><button class="main" id="pstart">${nameOf(at)}で${chg?'挑む':'行く'}</button></div>`:'<p class="nlead">技と装備は、持っていれば「なかま」でつけられます。初めての10連は、どのガシャも無料です。</p><div class="prow"><button id="pback">もどる</button><button class="main" id="pgacha">ガシャを見る</button></div>'}</div>`;el.hidden=false;
      el.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{at=x.dataset.k;se('ok');draw();el.querySelector(`[data-k="${at}"]`).focus({preventScroll:true})});
      $('pback').onclick=()=>{se('back');shut(false)};if($('pstart'))$('pstart').onclick=()=>{se('ok');S.sel=at;save();shut(true)};if($('pgacha'))$('pgacha').onclick=()=>{se('ok');shut(false);kind=LIMG[0]||LIMG[1];gachaHome();$('gbox').scrollTop=0}};draw()})}
/* 取り憑いた影がはなれて、元のすがたにもどる場面 */
async function purify(){const id=++run,live=()=>id===run;show('join');ringOn(false);acts.forEach(a=>a.root.visible=false);mapG.visible=false;guest.clear();guest.scale.setScalar(1);$('jok').hidden=true;$('jmsg').innerHTML='<b>……赤い羽根が、くずれていく。</b><span>からだから、影がはなれようとしている。</span>';bgm(null);se('hush');
  await Promise.race([preload(['serad','sera']),wait(4000)]);if(!live())return false;const z0=zoom,Y=-Math.PI/2+.14,mk=k=>{const b=new T.Group();creature(k,b);b.rotation.y=Y;guest.add(b);return b},a=mk('serad'),b=mk('sera');addHaki(a,'serad');b.visible=false;dim(.72,'#14020a');aim(V3(0,1.05,0),.9);
  const RED=['#ff3448','#ff9a7a','#5a0a18'],GOLD=['#ffffff','#ffe29a','#ff9ac0','#9ae8ff','#a8ffc0'],drop1=()=>puff({at:V3(rnd(1.6),3,rnd(1.6)),n:1,tile:'petal',col:['#2a0810','#8a1424','#140408'],v:.8,dir:[0,-1,0],spread:.3,size:[.22,.18],life:2.6,drag:.1,vr:2});
  /* 1. 苦しみ、黒い影が体からふき出す */
  let n=0;await tween(2600,k=>{a.position.x=calm?0:Math.sin(k*70)*.012*(1+k*3);a.userData.flash.value=Math.max(0,Math.sin(k*26))*k*.5;lit(V3(0,1.4,0),'#ff3448',4+k*8);if(calm)return;if(Math.random()<.4)drop1();for(let i=0;i<.6+k*1.6;i++)puff({at:V3(rnd(.7),.3+Math.random()*1.7,rnd(.7)),n:1,tile:'smoke',col:['#0a0206','#2c0812'],v:1.6+k*2,dir:[0,1,0],spread:.6,size:[.3,1.1],life:.9,a:.55,vr:2});if(k*7>n+1){n++;zap(V3(rnd(.9),2.8,rnd(.9)),V3(rnd(1.2),.05,rnd(1.2)),'#ff3448',7);shake(.03+k*.05);if(n%2)se('hit')}});if(!live())return false;
  /* 2. 影が大きなかたまりになって、空へにげる */
  $('jmsg').innerHTML='<b>影が、空へにげていく！</b><span>&nbsp;</span>';se('roar');hakiBurst(V3(),5);shake(.2);
  await tween(1300,k=>{const p=V3(Math.sin(k*9)*.5*(1-k),1.6+k*k*4.5,Math.cos(k*9)*.4*(1-k));if(!calm)for(let i=0;i<4;i++)puff({at:p.clone().add(V3(rnd(.3),rnd(.3),rnd(.3))),n:1,tile:i?'smoke':'flame',col:i?['#0a0206','#1c040c']:RED,v:.6,size:[.9*(1-k*.4),.3],life:.8,a:.9,vr:3});a.userData.flash.value=k*.9});if(!live())return false;
  /* 3. 静けさのあと、光がもどる */
  bgm(null);se('hush');$('jmsg').innerHTML='<b>…………。</b><span>&nbsp;</span>';await wait(calm?200:700);if(!live())return false;se('charge');
  await tween(1700,k=>{a.userData.flash.value=.9+k*.25;a.position.y=k*.2;if(!calm)for(let i=0;i<2;i++){const t=Math.random()*6.283,r=1.7+Math.random();puff({at:V3(Math.cos(t)*r,.2+Math.random()*2.4,Math.sin(t)*r),n:1,tile:['spark','glow'],col:GOLD,size:[.24,.03],life:.6,to:V3(0,1.2,0),add:.8,vr:4})}lit(V3(0,1.4,0),'#ffe29a',k*12)});if(!live())return false;
  guest.remove(a);b.visible=true;b.position.y=.2;flashScreen('#fff6dc',.9);se('join');navigator.vibrate?.([60,60,180]);dim(.2,'#1a1450');pillar(V3(),'#ffe29a',1.5,5,2200);pillar(V3(),'#9ae8ff',.9,5,1900);circle(V3(),'#ffe29a',1.8,2600);for(let i=0;i<3;i++)blast(V3(0,1.1,0),GOLD[1+i],2.4+i,600+i*200);puff({at:V3(0,1.1,0),n:60,tile:['star','spark','petal'],col:GOLD,v:6,size:[.4,.05],life:1.4,vr:5,add:.4,drag:1.3});bgm('home');$('jmsg').innerHTML='<b>天使セラフィが、元のすがたにもどった！</b><span>赤い闇が、金と虹の光にかわっていく。</span>';
  let on=true;await tween(1500,k=>{const e=1-(1-k)**3;b.position.y=.2+.35*Math.sin(k*Math.PI)*(1-k);b.rotation.y=Y+(1-e)*3.1;b.userData.flash.value=(1-k)*1.1;if(!calm&&Math.random()<.5)puff({at:V3(rnd(1.7),3,rnd(1.7)),n:1,tile:'petal',col:GOLD,v:.8,dir:[0,-1,0],spread:.3,size:[.2,.16],life:2.6,drag:.1,vr:2})});if(!live())return false;dim(0);
  $('jok').hidden=false;await new Promise(r=>$('jok').onclick=()=>{se('ok');r()});guest.clear();zoom=z0;aim();return live()}
/* ---------- はじまり ---------- */
/* ---------- タイトルの絵 ----------
   奥から: 光のすじ → オーブ(うずまく星雲とガラス) → 稲妻 → 地面 → 武将たちとヒノコネ(kv.js と kv.py で作った絵) → 火の粉。
   動かすのは場所、向き、うすさだけ(iPhoneでも重くならない)。前の絵は title-old/ にあり、oldtitle.txt を置いて作るともどる */
$('title').classList.add('n2');
$('tart').innerHTML=`<i class="ry"></i><i class="ry b"></i><div class="ob2"><i class="hal"></i><i class="gx" style="background-image:url(${PICS['title-orb']})"></i><i class="gx in" style="background-image:url(${PICS['title-orb']})"></i><i class="gls"></i><svg viewBox="0 0 400 400" id="orb"><defs><linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d2"/><stop offset=".3" stop-color="#b87d2c"/><stop offset=".5" stop-color="#ffe9ad"/><stop offset=".72" stop-color="#7d4f17"/><stop offset="1" stop-color="#f3cf7e"/></linearGradient></defs><g fill="none" stroke="url(#og)"><circle cx="200" cy="200" r="169" stroke="#1a1030" stroke-width="13"/><circle cx="200" cy="200" r="169" stroke-width="9"/><circle cx="200" cy="200" r="187" stroke-width="2"/></g><g fill="url(#og)" stroke="#1a1030" stroke-width="1.5">${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30} 200 200)" d="${i%3?'M200 6l6 13-6 11-6-11z':'M200 -8l11 26-11 26-11-26z'}"/>`).join('')}</g></svg></div><svg class="bolt" viewBox="0 0 400 400"><g fill="none" stroke-linejoin="round" stroke-linecap="round">${['M352 20l-26 52 20 6-40 58 16 4-34 50','M40 34l30 44-18 10 44 46-14 8 30 40','M326 72l28 26-8 12 30 24M70 78l-34 30 10 10-30 28'].map(d=>`<path d="${d}" stroke="#6f8dff" stroke-width="9" opacity=".35"/><path d="${d}" stroke="#e9f3ff" stroke-width="2.6"/>`).join('')}</g></svg><svg class="gnd" viewBox="0 0 1000 420" preserveAspectRatio="none"><defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3f86"/><stop offset=".3" stop-color="#231f56"/><stop offset="1" stop-color="#0a1026"/></linearGradient></defs><path d="M0 150L70 120 130 132 210 84 300 96 380 60 470 66 560 48 650 74 740 66 820 104 900 98 1000 140V420H0z" fill="url(#gr)"/><path d="M0 150L70 120 130 132 210 84 300 96 380 60 470 66 560 48 650 74 740 66 820 104 900 98 1000 140" fill="none" stroke="#ffd79a" stroke-width="3" opacity=".75"/><path d="M0 230l120-34 90 26 130-22 110 34 150-28 120 30 140-34 140 26v30H0z" fill="#12153c" opacity=".55"/></svg><img class="cst" alt="" src="${PICS.title}"><img class="cat" alt="" src="${PICS['title-cat']}">${Array.from({length:16},(_,i)=>`<i class="em" style="left:${(i*61+7)%100}%;--s:${2+i*7%4}px;--x:${(i*29%50)-25}px;animation-duration:${4.5+i*13%40/10}s;animation-delay:${-i*.77}s"></i>`).join('')}${Array.from({length:10},(_,i)=>`<i class="tw" style="left:${(i*61+13)%97}%;top:${(i*37+5)%34}%;animation-delay:${-i*.37}s"></i>`).join('')}`;
/* 題名: 文字の形はそのまま。下に暗いふち、上に金属の色、その上を光が通る */
$('logo').querySelectorAll('b').forEach(b=>{const t=b.textContent;b.innerHTML=`<u>${t}</u><s aria-hidden="true">${t}</s><em aria-hidden="true">${t}</em>`});
/* 読みこみ中の画面は、タイトルの絵がそろってから消す */
function titlePics(){if($('title').hidden)return;const o=new Image();o.src=PICS['title-orb'];return Promise.all([o,...$('tart').querySelectorAll('img')].map(i=>i.decode().catch(()=>{})))}
/* ---------- クリスマスのタイトル ----------
   イベントの間(eventOn)だけ、最初の画面を雪の夜にする。開くたびに日付を見るので、期限のあとに開けば、ひとりでに元にもどる。
   ヒノコネだけ、ぼうしをかぶった絵に変える */
function titleX(){const el=$('title'),on=eventOn();el.classList.toggle('xm',on);el.querySelectorAll('.xmo').forEach(e=>e.remove());const cat=$('tart').querySelector('.cat');cat.src=PICS[on?'title-catx':'title-cat'];if(!on)return;
  const add=(at,pos,html)=>at.insertAdjacentHTML(pos,html),r=i=>{const x=Math.sin(i*91.7)*4e4;return x-Math.floor(x)};
  /* リース: もみの葉、赤い実、金の玉 */
  const leaf=Array.from({length:210},(_,i)=>{const a=i*360/210,o=165+r(i)*26,l=20+r(i+9)*13;return`<path transform="rotate(${a} 200 200) translate(200 ${200-o}) rotate(${-68+r(i+3)*136})" d="M0 0Q5.5 ${-l*.55} 0 ${-l}Q-5.5 ${-l*.55} 0 0" fill="${['#0f5a3a','#1a7a4c','#2c9a62','#147048'][i%4]}"/>`}).join(''),
    snow=Array.from({length:22},(_,i)=>{const a=(i*16.4+4)*Math.PI/180,q=170+r(i+50)*18;return`<circle cx="${200+Math.sin(a)*q}" cy="${200-Math.cos(a)*q}" r="${2+r(i+70)*3}" fill="#fff" opacity=".9"/>`}).join(''),
    ball=Array.from({length:14},(_,i)=>{const a=(i*360/14+13)*Math.PI/180,x=200+Math.sin(a)*177,y=200-Math.cos(a)*177,g=i%2;return`<circle cx="${x}" cy="${y}" r="${g?10:12}" fill="url(#${g?'xg':'hr'})"/><circle cx="${x-3.5}" cy="${y-4}" r="2.6" fill="#fff" opacity=".85"/>`}).join('');
  add($('tart').querySelector('.ob2'),'beforeend',`<svg class="xmo wr" viewBox="0 0 400 400"><defs><linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6a5c"/><stop offset=".45" stop-color="#d3202f"/><stop offset="1" stop-color="#7c0a1c"/></linearGradient><linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9d6f2"/></linearGradient><linearGradient id="xg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#e0a63a"/><stop offset="1" stop-color="#8f5f1e"/></linearGradient></defs><circle cx="200" cy="200" r="176" fill="none" stroke="#0b3f2a" stroke-width="22"/>${leaf}${snow}${ball}</svg>`);
  /* 雪: 同じ模様の2枚を、下へずらすだけ(止まって見える人には、止まった雪) */
  add($('tart'),'beforeend','<i class="xmo sn a"></i><i class="xmo sn b"></i>');
  add($('logo'),'afterend',`<span class="xmo rib"><b>クリスマスイベント開催中</b><small>${EVENT.word}</small></span>`)}
function titleScreen(){titleX();show('title');solo(S.sel);setField('open');bgm('home');$('title').onclick=()=>{wake();se('ok');adventure()}}
/* ---------- 短い引きつぎコード(GO2-) ----------
   データを「0からいくつまで」の数の列にして、1つの大きな数につめ、文字にする。
   【大事】下の表は順番を変えない。キャラ、技、装備、アイテムを足すときは、うしろに足して VERS に新しい個数の行を1つ足す(前のコードも読める)。
   表にないデータがあって元どおりにならないときは、makeCarry が前の形(GO1)で作るので、データは欠けない */
const T_ITEM=['fang','stone','berry','cell','lunch','pot','pearl','acorn','lamp','frostgem','wind','cinder','shroom','geoheart','spring','suzu','hane'],T_SEEN=['lap','joinpopo','open0','gift0','after0','joinpoco','open1','gift1','after1','joinruri','open2','gift2','after2','joinkoda','open3','gift3','after3','joinyoru','open10','gift10','after10','joinyuki','open11','gift11','after11','joinsora','open12','gift12','after12','joinhoku','open13','gift13','after13','jointomo','open14','gift14','after14','joinkirara','open15','gift15','after15','joinneji','open90','gift90','after90','joinnoel','open91','gift91','after91','joinsera'],
 T_GEAR=['sword3','shield3','cloak3','gaunt3','medal3','wand3','ring4','drop4','crown4','mask4','sword4','shield4','bell4','blade5','spear5','bow5','crown5','shield5','boots5','orb6','scale3','scarf3','match3','horn4','lamp4','fan4','fang5','pipe5','shell5','crown6','kote3','jin3','hachi3','waraji3','omamori3','horagai4','menpo4','hata4','yumi4','tachi5','yoroi5','yari5','kasa5','senjin6','tebuk3','eri3','tama3','rosok3','suzu3','rease4','fukuro4','tuno4','turara4','ono5','ken5','koromo5','hosi5','kan6'],T_GIFT=['start2000','sorry10000','xmas1000'],
 VERS=[{char:18,move:38,gear:20,item:9,seen:18,gift:1},{char:20,move:40,gear:20,item:11,seen:26,gift:1,ch2:2},{char:28,move:48,gear:20,item:11,seen:26,gift:1,ch2:2,kind:4},{char:36,move:69,gear:30,item:11,seen:26,gift:1,ch2:2,kind:7},{char:37,move:70,gear:30,item:12,seen:30,gift:1,ch2:3,kind:7},{char:37,move:70,gear:30,item:12,seen:30,gift:2,ch2:3,kind:7},{char:50,move:97,gear:44,item:12,seen:30,gift:2,ch2:3,kind:10},{char:53,move:100,gear:44,item:15,seen:42,gift:2,ch2:6,kind:10},{char:54,move:101,gear:44,item:16,seen:46,gift:2,ch2:6,kind:10,ev:1,pt:1},{char:54,move:101,gear:44,item:16,seen:46,gift:2,ch2:6,kind:10,ev:1,pt:1,ic:1},{char:54,move:101,gear:44,item:16,seen:46,gift:2,ch2:6,kind:10,ev:1,pt:1,ic:1,wb:1},{char:54,move:101,gear:44,item:16,seen:46,gift:2,ch2:6,kind:10,ev:1,pt:1,ic:1,wb:1,ed:1},{char:69,move:130,gear:58,item:17,seen:50,gift:2,ch2:6,kind:13,ev:1,pt:1,ic:1,wb:1,ed:1},{char:69,move:130,gear:58,item:17,seen:50,gift:3,ch2:6,kind:13,ev:1,pt:1,ic:1,wb:1,ed:1,sw:1},{char:69,move:130,gear:58,item:17,seen:50,gift:3,ch2:6,kind:13,ev:1,pt:1,ic:1,wb:1,ed:1,sw:1,dk:1},/* gl=装備のレベルと鍛錬石、お気に入り。ここから先の行は、行番号のうしろにもう1つ数を書く(rowAt) */{char:69,move:130,gear:58,item:17,seen:50,gift:3,ch2:6,kind:13,ev:1,pt:1,ic:1,wb:1,ed:1,sw:1,dk:1,gl:1},/* mt=進化の素材 */{char:69,move:130,gear:58,item:17,seen:50,gift:3,ch2:6,kind:13,ev:1,pt:1,ic:1,wb:1,ed:1,sw:1,dk:1,gl:1,mt:1},/* rx=ランクの経験値 */{char:69,move:130,gear:58,item:17,seen:50,gift:3,ch2:6,kind:13,ev:1,pt:1,ic:1,wb:1,ed:1,sw:1,dk:1,gl:1,mt:1,rx:1}];
/* 行番号。0〜14はそのまま、15からあとは「15」のうしろに、もう1つ数を書く */
const rowAt=(io,i)=>{const a=io.r(Math.min(i,15),16);return a<15?a:15+io.r(i-15,64)};
/* イベントの日づけ ⇔ 2026-12-01からの日数 */
const edDay=v=>typeof v==='string'?Math.round((Date.parse(v+'T00:00Z')-Date.UTC(2026,11,1))/864e5):v===undefined||Number.isNaN(v)?0:new Date(Date.UTC(2026,11,1)+v*864e5).toISOString().slice(0,10);
/* アイコンの顔: キャラと、進化した顔かどうか */
const face=(io,v,pick)=>{const k=pick(v?v.replace('+',''):undefined);return k+(io.r(v?.endsWith('+')?1:0,2)?'+':'')};
/* 書く時も読む時も、同じ walk を通る。r(値,幅)=0〜幅-1の数 n=大きさの決まっていない数 b=はい/いいえ */
function writer(){const l=[],io={r(v,w){v=Number(v)||0;if(!Number.isInteger(v)||v<0||v>=w)throw Error('はみ出し');l.push([v,w]);return v},end(){let n=0n;for(let i=l.length-1;i>=0;i--)n=n*BigInt(l[i][1])+BigInt(l[i][0]);let s='';for(;n;n>>=6n)s+=ABC[Number(n&63n)];return s}};return extend(io)}
function reader(s){let n=0n;for(let i=s.length-1;i>=0;i--)n=n<<6n|BigInt(ABC.indexOf(s[i]));return extend({r(_,w){const W=BigInt(w),v=Number(n%W);n/=W;return v},rest:()=>n})}
function extend(io){io.b=v=>io.r(v?1:0,2);io.n=v=>{v=Number(v)||0;const k=io.r(v>=0?Math.floor(Math.log2(v+1)):-1,31);return io.r(v+1-2**k,2**k)+2**k-1};
  io.set=(o,tab,cnt,f)=>{const q={};if(!io.b(o&&tab.some(k=>o[k])))return q;for(let i=0;i<cnt;i++){const k=tab[i],has=io.b(o&&o[k]);if(has)q[k]=f(o?.[k])}return q};
  io.text=t=>{const u=[...new TextEncoder().encode(t||'')],n=io.n(u.length),a=[];for(let i=0;i<n;i++)a.push(io.r(u[i],256));return new TextDecoder().decode(new Uint8Array(a))};return io}
function walk(io,s){const N=VERS[rowAt(io,VERS.length-1)];if(!N)throw Error('新しすぎる');const o={},id=(t,v,n)=>t[io.r(v==null?0:t.indexOf(v),n)];
  const four=l=>Array.from({length:4},(_,i)=>id(CODE_MOVES,l?.[i],N.move));
  o.stage=io.n(s?.stage);if(N.ch2){o.stage2=io.n(s?.stage2);if(io.b(s?.ch))o.ch=1}o.coins=io.n(s?.coins);if(N.ev)o.xm=io.n(s?.xm);if(N.ic&&io.b(s?.icon))o.icon=face(io,s?.icon,k=>id(CODE_CHARS,k,N.char));
  if(N.wb){if(io.b(s?.mate))o.mate=id(CODE_CHARS,s?.mate,N.char);for(const t of['a','b','x'])if(io.b(s?.wb?.[t])){const q=(o.wb||={})[t]={w:wbW(wbFront(o,t))};for(const k of WITEM)q[k]=io.r(s?.wb[t][k]||0,10)}}
  if(N.ed&&io.b(s?.evd))o.evd={k:EVLOGIN[io.n(EVLOGIN.indexOf(s?.evd.k))],n:io.r(s?.evd.n,8),last:edDay(io.n(edDay(s?.evd.last)))};
  o.moves=io.set(s?.moves,CODE_MOVES,N.move,v=>io.r(v-1,MAX_DUP)+1);
  o.skill=io.set(s?.skill,CODE_MOVES,N.move,v=>io.r(v-1,MAX_SKILL)+1);
  o.gear=io.set(s?.gear,T_GEAR,N.gear,v=>io.r(v-1,MAX_DUP)+1);if(N.gl)o.gl=io.set(s?.gl,T_GEAR,N.gear,v=>io.r(v-1,MAX_GEAR)+1);
  o.chars={};for(let i=0;i<N.char;i++){const k=CODE_CHARS[i],c=s?.chars[k];if(!io.b(c))continue;const q=o.chars[k]={},base=['tackle',CHARS[k].sig,'guard','rest'];q.lv=io.n(c?.lv-1)+1;q.xp=io.r(c?.xp,needXp(q.lv));q.n=io.r(c?.n-1,MAX_TOTSU+1)+1;if(io.b(c?.evo))q.evo=1;if(N.sw&&io.b(c?.au!=null))q.au=io.r(c?.au,MAX_TOTSU);if(N.dk&&CHARS[k].alt&&io.b(c?.dk!=null))q.dk=io.r(c?.dk,2);if(N.gl&&io.b(c?.fv))q.fv=1;if(N.mt&&!q.evo&&io.b(c?.ef))q.ef=1;q.set=io.b(c&&c.set.join()!==base.join())?four(c?.set):base;if(io.b(c?.gear))q.gear=id(T_GEAR,c?.gear,N.gear)}
  o.sel=id(CODE_CHARS,s?.sel,N.char);o.bag=io.set(s?.bag,T_ITEM,N.item,v=>io.n(v-1)+1);
  o.grow={drop:io.n(s?.grow?.drop),scroll:io.n(s?.grow?.scroll)};if(N.gl)o.grow.ore=io.n(s?.grow?.ore);if(N.mt){o.mat={};for(const k of T_MAT){const v=io.n(s?.mat?.[k]);if(v)o.mat[k]=v}}if(N.rx)o.rx=io.n(s?.rx);o.pity={};o.free={};for(const k of KINDS.slice(0,N.kind||3)){o.pity[k]=io.r(s?.pity?.[k],PITY+1);if(io.b(s?.free?.[k]))o.free[k]=1}if(N.pt){o.pt={};for(const k of KINDS.slice(0,N.kind))o.pt[k]=io.n(s?.pt?.[k])}
  /* 見おわった場面は、進んだステージから決まる分と同じなら1つの印ですむ */
  {const base={};for(let w=0;w<4;w++){if(o.stage>w*5)base['open'+w]=1;if(o.stage>w*5+3)base['gift'+w]=1;if(o.stage>w*5+5)base['after'+w]=base['join'+WORLDS[w].join]=1}if(o.stage>20)base.lap=base.joinpopo=1;o.seen=io.b(s&&canon(s.seen)!==canon(base))?io.set(s?.seen,T_SEEN,N.seen,()=>1):base}
  o.gifts=io.set(s?.gifts,T_GIFT,N.gift,()=>1);if(io.b(s?.catchup))o.catchup=1;if(N.sw&&io.b(s?.sw))o.sw=io.r(s?.sw,SERA.n+1);if(N.dk){if(io.b(s?.kw))o.kw=io.r(s?.kw,SERA.n+1);if(io.b(s?.kuro))o.kuro=1}
  if(io.b(s?.daily?.last)){const d=s?s.daily.last.split('-').map(Number):[];d[0]=io.r(d[0]-2020,100)+2020;d[1]=io.r(d[1],13);d[2]=io.r(d[2],32);o.daily={last:d.join('-'),n:io.n(s?.daily.n)}}else o.daily={last:'',n:io.n(s?.daily?.n)};
  /* 友達との対戦 */
  if(io.b(s?.nick||s?.team||s?.tags?.length||s?.pals?.length)){o.nick=io.text(s?.nick);if(io.b(s?.team))o.team=Array.from({length:io.r(s?.team.length,4)},(_,i)=>id(CODE_CHARS,s?.team[i],N.char));
    o.tags=Array.from({length:io.r(s?.tags?.length,21)},(_,i)=>io.r(s?.tags[i],2**24));
    o.pals=Array.from({length:io.r(s?.pals?.length,13)},(_,i)=>{const p=s?.pals[i],q={nick:io.text(p?.nick)};q.team=[0,1,2].map(j=>{const t=p?.team[j],c={id:id(CODE_CHARS,t?.id,N.char)};c.evo=io.b(t?.evo);if(N.dk&&CHARS[c.id].alt&&io.b(t?.dk))c.dk=1;c.totsu=io.r(t?.totsu,MAX_TOTSU+1);c.set=four(t?.set);return c});
      q.tag=teamTag(q.nick,q.team);if(io.b(p&&p.tag!==q.tag))q.tag=io.r(p?.tag,2**24);for(const k of['mine','theirs'])q[k]=io.b(p&&p[k]!=null)?io.n(p?.[k]):null;if(N.ic&&io.b(p?.icon))q.icon=face(io,p?.icon,k=>id(CODE_CHARS,k,N.char));return q})}
  return o}
/* 並び順や、空っぽの項目のちがいを気にせずにくらべるための形 */
const canon=v=>{const f=x=>Array.isArray(x)?x.map(y=>f(y)??null):x&&typeof x==='object'?(l=>l.length?Object.fromEntries(l):undefined)(Object.keys(x).sort().map(k=>[k,f(x[k])]).filter(e=>e[1]!=null&&e[1]!==0&&e[1]!==''&&!(Array.isArray(e[1])&&!e[1].length))):x;return JSON.stringify(f(v))??''};
const sum18=t=>hash24([...t].map(c=>c.charCodeAt(0)))&0x3ffff,abc3=n=>ABC[n>>12&63]+ABC[n>>6&63]+ABC[n&63];
/* うまくつめられて、読み直して同じになったときだけ、短いコードを返す */
function makeShort(s){try{const w=writer();walk(w,s);const t=w.end();return canon(walk(reader(t)))===canon(s)?'GO2-'+abc3(sum18(t))+t:null}catch{return null}}
/* ---------- もっと短い引きつぎコード(漢字の呪文) ----------
   よく出る値ほど少ない場所ですむように1つの大きな数へつめて(ANSという方法)、漢字2900字あまりの「数字」で書く。英数字の約半分の長さになる。
   【大事】表は short.js のものを使う(順番を変えず、うしろに足す)。項目を足したら SPELLS に新しい個数の行を足す。needXp、とくい技、装備の属性を変えると前のコードが読めなくなる */
const SPELLS=[{char:18,move:38,gear:20,item:9,seen:18,gift:1,world:4},{char:20,move:40,gear:20,item:11,seen:26,gift:1,world:4,ch2:2},{char:20,move:40,gear:20,item:11,seen:26,gift:1,world:4,ch2:2,v:2},{char:28,move:48,gear:20,item:11,seen:26,gift:1,world:4,ch2:2,kind:4,v:2},{char:36,move:69,gear:30,item:11,seen:26,gift:1,world:4,ch2:2,kind:7,v:2},{char:37,move:70,gear:30,item:12,seen:30,gift:1,world:4,ch2:3,kind:7,v:2},{char:37,move:70,gear:30,item:12,seen:30,gift:2,world:4,ch2:3,kind:7,v:2},{char:50,move:97,gear:44,item:12,seen:30,gift:2,world:4,ch2:3,kind:10,v:2},{char:53,move:100,gear:44,item:15,seen:42,gift:2,world:4,ch2:6,kind:10,v:2},{char:54,move:101,gear:44,item:16,seen:46,gift:2,world:4,ch2:6,kind:10,v:2,ev:1,pt:1},{char:54,move:101,gear:44,item:16,seen:46,gift:2,world:4,ch2:6,kind:10,v:2,ev:1,pt:1,ic:1},{char:54,move:101,gear:44,item:16,seen:46,gift:2,world:4,ch2:6,kind:10,v:2,ev:1,pt:1,ic:1,wb:1},{char:54,move:101,gear:44,item:16,seen:46,gift:2,world:4,ch2:6,kind:10,v:2,ev:1,pt:1,ic:1,wb:1,ed:1},{char:69,move:130,gear:58,item:17,seen:50,gift:2,world:4,ch2:6,kind:13,v:2,ev:1,pt:1,ic:1,wb:1,ed:1,x2:1},/* sw=セラフィの勝った数と、選んだオーラ */{char:69,move:130,gear:58,item:17,seen:50,gift:3,world:4,ch2:6,kind:13,v:2,ev:1,pt:1,ic:1,wb:1,ed:1,x2:1,sw:1},/* dk=堕天の黒羽と、セラフィの姿 */{char:69,move:130,gear:58,item:17,seen:50,gift:3,world:4,ch2:6,kind:13,v:2,ev:1,pt:1,ic:1,wb:1,ed:1,x2:1,sw:1,dk:1},/* gl=装備のレベルと鍛錬石、お気に入り */{char:69,move:130,gear:58,item:17,seen:50,gift:3,world:4,ch2:6,kind:13,v:2,ev:1,pt:1,ic:1,wb:1,ed:1,x2:1,sw:1,dk:1,gl:1},/* mt=進化の素材 */{char:69,move:130,gear:58,item:17,seen:50,gift:3,world:4,ch2:6,kind:13,v:2,ev:1,pt:1,ic:1,wb:1,ed:1,x2:1,sw:1,dk:1,gl:1,mt:1},/* rx=ランクの経験値 */{char:69,move:130,gear:58,item:17,seen:50,gift:3,world:4,ch2:6,kind:13,v:2,ev:1,pt:1,ic:1,wb:1,ed:1,x2:1,sw:1,dk:1,gl:1,mt:1,rx:1}];
/* 行番号。0〜6はそのまま、7からあとは「7」のうしろに、もう1つ数を書く */
const rowOf=(io,i)=>{const a=io.r(Math.min(i,7),8);return a<7?a:7+io.r(i-7,16)};
/* 使う漢字: JIS第1水準。どのスマホやアプリでも、ほかの字に変わらない。ふきつな字はぬく */
const KANJI=(()=>{try{const d=new TextDecoder('shift_jis',{fatal:true}),b=[];for(let h=0x88;h<=0x98;h++)for(let l=0x40;l<=0xfc;l++){if(l===0x7f||h===0x88&&l<0x9f||h===0x98&&l>0x72)continue;b.push(h,l)}
  const t=d.decode(new Uint8Array(b)).replace(/[死殺屍犯姦淫尿糞痔癌呪怨毒墓葬喪棺刑獄奴隷虐辱妾娼膿腐骸拷敵滅亡血]/g,'');return t.length===2932&&t.normalize('NFKC')===t?t:''}catch{return''}})(),KN=BigInt(KANJI.length||1);
/* 1つの記号を [値の始まり, 幅, 全体] で表す */
function inker(){const l=[];return brush({put(c,f,m){l.push([c,f,m])},end(){let x=0n;for(let i=l.length-1;i>=0;i--){const[c,f,m]=l[i].map(BigInt);x=x/f*m+c+x%f}return x}},true)}
function peeler(x){return brush({slot:m=>Number(x%BigInt(m)),pop(c,f,m){[c,f,m]=[c,f,m].map(BigInt);x=x/m*f+x%m-c},rest:()=>x},false)}
function brush(io,w){
  /* f=それぞれの値の出やすさ */
  io.s=(v,f)=>{const m=f.reduce((a,b)=>a+b,0);if(w){v=Number(v)||0;if(!(f[v]>0))throw Error('はみ出し');let c=0;for(let i=0;i<v;i++)c+=f[i];io.put(c,f[v],m);return v}let k=io.slot(m),c=0,i=0;while(k>=c+f[i])c+=f[i++];io.pop(c,f[i],m);return i};
  io.r=(v,n)=>{if(n<=1)return 0;if(w){v=Number(v)||0;if(!Number.isInteger(v)||v<0||v>=n)throw Error('はみ出し');io.put(v,1,n);return v}const k=io.slot(n);io.pop(k,1,n);return k};
  io.p=(v,k=8)=>io.s(v?1:0,[16-k,k]);
  /* 前に出た値ほど出やすいと考える */
  io.a=(v,f)=>{const i=io.s(v,f);f[i]+=2;return i};
  /* 大きさの決まっていない数。c=だいたいの大きさ(2の何乗か) */
  io.n=(v,c)=>{v=Number(v)||0;if(v<0)throw Error('はみ出し');const f=Array.from({length:28},(_,k)=>1+Math.floor(40/(1+(k-c)**2))),k=io.s(Math.floor(Math.log2(v+1)),f);return io.r(v+1-2**k,2**k)+2**k-1};
  const HK=[[0x3041,86,9],[0x30a1,92,6],[0x20,95,3]];io.t=t=>{const u=[...(t||'')].map(c=>c.codePointAt(0)),n=io.n(u.length,2);let s='';for(let i=0;i<n;i++){const j=u[i]==null?0:HK.findIndex(([a,b])=>u[i]>=a&&u[i]<a+b),k=io.s(j<0?3:j,[9,6,3,3]);s+=String.fromCodePoint(k<3?io.r(u[i]-HK[k][0],HK[k][1])+HK[k][0]:io.r(u[i],0x110000))}return s};
  return io}
const DAY0=Date.UTC(2026,11,1);
/* 【大事】つめ方の計算に使うワールドは、ここから増やさない(増やすと、前のコードが読めなくなる)。ワールドや追加ステージを足しても、数は同じまま */
const CPL=PLACES.filter(p=>p.k<16||p.k===90);
function chant(io,s,en){const N=SPELLS[rowOf(io,en?SPELLS.length-1:s?1:0)];if(!N)throw Error('新しすぎる');const o={},cs=CODE_CHARS.slice(0,N.char),ms=CODE_MOVES.slice(0,N.move),gs=T_GEAR.slice(0,N.gear),
  pickOf=(l,v)=>l[io.r(v===undefined?0:l.indexOf(v),l.length)],has=(l,t)=>l.every(k=>t.includes(k));
  o.stage=io.n(s?.stage-1||0,4)+1;if(N.ch2&&o.stage>N.world*5){o.stage2=io.n(s?.stage2,3);if(io.p(s?.ch,8))o.ch=1}else if(s?.stage2||s?.ch)throw Error('第2章');o.coins=io.n(s?.coins,10);if(N.ev&&io.p(s?.xm,8))o.xm=io.r(s?.xm-1,N.x2?16:8)+1;
  /* 物語でもらえる仲間と宝物、見おわった場面は、進んだステージから決まる */
  const wd=WORLDS.slice(0,N.world),base={},gift={},join={};wd.forEach((w,i)=>{if(o.stage>i*5)base['open'+i]=1;if(o.stage>i*5+3)base['gift'+i]=gift[w.gift]=1;if(o.stage>i*5+5)base['after'+i]=base['join'+w.join]=join[w.join]=1});if(N.ch2&&o.stage>N.world*5)WORLDS2.slice(0,N.ch2).forEach((w,i)=>{const t=o.stage2||1;base['open'+(10+i)]=t>i*5?1:0;if(t>i*5+3)base['gift'+(10+i)]=gift[w.gift]=1;if(t>i*5+5)base['after'+(10+i)]=base['join'+w.join]=join[w.join]=1});if(o.stage>N.world*5)base.lap=base.joinpopo=join.popo=1;
  o.chars={};const cp=[5,4],cr={},own3=(q,r)=>N.v?q[r]??=[3,2]:null,lim=new Set([...CPL.map(p=>p.W.join),'popo']),dup=[12,4,2,1,1,1],st=[8,4];for(const k of cs){const c=s?.chars[k];if(!(join[k]?io.p(c,15):lim.has(k)?io.p(c,1):io.a(c?1:0,own3(cr,CHARS[k].r)||cp)))continue;const q=o.chars[k]={};q.lv=io.n(c?.lv-1||0,2)+1;q.xp=N.v&&q.lv===1&&!io.p(c?.xp,5)?0:io.r(c?.xp,needXp(q.lv));q.n=io.a(c?.n-1,dup)+1;if(N.v&&q.lv<CHARS[k].evo.lv){if(io.s(c?.evo?1:0,[255,1]))q.evo=1}else if(io.p(c?.evo,CHARS[k].evo&&q.lv>=CHARS[k].evo.lv?14:1))q.evo=1;if(N.sw&&io.p(c?.au!=null,1))q.au=io.r(c?.au,MAX_TOTSU);if(N.dk&&CHARS[k].alt&&io.p(c?.dk!=null,8))q.dk=io.r(c?.dk,2);if(N.gl&&io.p(c?.fv,1))q.fv=1;if(N.mt&&!q.evo&&q.lv>=CHARS[k].evo.lv&&io.p(c?.ef,8))q.ef=1}
  const own=cs.filter(k=>o.chars[k]),sig=new Set(own.map(k=>CHARS[k].sig)),free=newSave().moves,mp=[5,4],mr={},gr={},st1=[14,1],md=[12,4,2,1,1];
  o.moves={};for(const k of ms){const v=s?.moves[k];if(sig.has(k)||free[k]?N.v?!io.s(v?0:1,[255,1]):io.p(v,15):io.a(v?1:0,own3(mr,MOVES[k].r)||mp))o.moves[k]=io.a(v-1,md)+1}
  const ks=ms.filter(k=>o.moves[k]),sp=[8,2],sl=[4,4,3,2,2,1,1,1,1,1];o.skill={};if(s&&!has(Object.keys(s.skill||{}).filter(k=>s.skill[k]),ks))throw Error('持っていない技');for(const k of ks)if(io.a(s?.skill?.[k]?1:0,sp))o.skill[k]=io.a(s?.skill[k]-1,sl)+1;
  const gp=[6,4],gd=[12,4,2,1,1];o.gear={};for(const k of gs)if(io.a(s?.gear?.[k]?1:0,own3(gr,GEARS[k].r)||gp))o.gear[k]=io.a(s?.gear[k]-1,gd)+1;if(N.gl&&io.p(s?.gl&&Object.keys(s.gl).length,6)){o.gl={};for(const k of gs)if(o.gear[k]&&io.p(s?.gl?.[k],3))o.gl[k]=io.r(s?.gl[k]-1,MAX_GEAR)+1}
  const left=gs.filter(g=>o.gear[g]);for(const k of own){const c=s?.chars[k],q=o.chars[k],b=['tackle',CHARS[k].sig,'guard','rest'];if(io.a(c&&c.set.join()!==b.join()?1:0,N.v&&q.lv===1?st1:st)){const mineOnly=io.p(c&&has(c.set,ks),15),l=[...(mineOnly?ks:ms)];q.set=[0,1,2,3].map(i=>{const v=N.v&&l.includes(b[i])&&io.p(c?.set[i]===b[i],9)?b[i]:pickOf(l,c?.set[i]);l.splice(l.indexOf(v),1);return v})}else q.set=b;
    const l=left.filter(g=>canWear(g,k));if(l.length&&io.p(c?.gear,7)){q.gear=pickOf(l,c?.gear);left.splice(left.indexOf(q.gear),1)}else if(c?.gear)throw Error('装備')}
  o.sel=pickOf(own,s?.sel);
  o.bag={};for(const k of T_ITEM.slice(0,N.item)){const v=s?.bag?.[k];if(io.p(v,gift[k]?15:CPL.some(p=>p.W.gift===k)?1:6))o.bag[k]=gift[k]?(io.p(v===1,15)?1:io.n(v-1,1)+1):io.n(v-1||0,1)+1}
  o.grow={drop:io.n(s?.grow?.drop,2),scroll:io.n(s?.grow?.scroll,2)};if(N.gl&&io.p(s?.grow?.ore,8))o.grow.ore=io.n(s?.grow?.ore,2);if(N.mt){o.mat={};if(io.p(s?.mat&&Object.keys(s.mat).length,12))for(const k of T_MAT)if(io.p(s?.mat?.[k],k==='hs'?3:8))o.mat[k]=io.n(s?.mat?.[k]-1,1)+1}if(N.rx)o.rx=io.n(s?.rx,6);o.pity={};o.free={};for(const k of KINDS.slice(0,N.kind||3)){if(io.p(s?.free?.[k],10))o.free[k]=1;o.pity[k]=io.p(s?.pity?.[k],o.free[k]?14:4)?io.r(s?.pity?.[k]-1,PITY)+1:0}
  if(N.pt){o.pt={};for(const k of KINDS.slice(0,N.kind))if(io.p(s?.pt?.[k],o.free[k]?14:2))o.pt[k]=io.n(s?.pt?.[k]-1,4.5)+1}
  if(io.p(!s||canon(s.seen)===canon(base),14))o.seen=base;else{o.seen={};for(const k of T_SEEN.slice(0,N.seen))if(io.p(s?.seen?.[k],base[k]?14:2))o.seen[k]=1}
  o.gifts={};for(const k of T_GIFT.slice(0,N.gift))if(io.p(s?.gifts?.[k],13))o.gifts[k]=1;if(io.p(s?.catchup,1))o.catchup=1;if(N.sw&&io.p(s?.sw,3))o.sw=io.r(s?.sw,SERA.n+1);if(N.dk){if(io.p(s?.kw,3))o.kw=io.r(s?.kw,SERA.n+1);if(io.p(s?.kuro,3))o.kuro=1}
  {let d=null;if(s?.daily?.last){const[a,b,c]=s.daily.last.split('-');d=Math.round((Date.UTC(a,b-1,c)-DAY0)/864e5)}const y=io.p(d!=null,15);if(y){const t=new Date(DAY0+io.n(d,4.6)*864e5);o.daily={last:`${t.getUTCFullYear()}-${t.getUTCMonth()+1}-${t.getUTCDate()}`}}else o.daily={last:''};o.daily.n=io.n(s?.daily?.n,1.5)}
  if(N.ed&&io.p(s?.evd,8))o.evd={k:EVLOGIN[io.n(Math.max(0,EVLOGIN.indexOf(s?.evd.k)),0)],n:io.r(s?.evd.n,8),last:edDay(io.n(edDay(s?.evd.last),4.6))};
  if(N.wb){if(io.p(s?.mate,2))o.mate=pickOf(own,s?.mate);for(const t of['a','b','x'])if(io.p(s?.wb?.[t],t==='x'?2:6)){const q=(o.wb||={})[t]={w:wbW(wbFront(o,t))};for(const k of WITEM)q[k]=io.s(s?.wb[t][k]||0,[8,5,2,1,1,1,1,1,1,1])}}
  if(N.ic&&io.p(s?.icon,4))o.icon=face(io,s?.icon,k=>pickOf(own,k));
  if(io.p(s?.nick||s?.team||s?.tags?.length||s?.pals?.length,5)){o.nick=io.t(s?.nick);if(io.p(s?.team,12))o.team=Array.from({length:io.r(s?.team.length,4)},(_,i)=>pickOf(cs,s?.team[i]));
    o.tags=Array.from({length:io.n(s?.tags?.length,1)},(_,i)=>io.r(s?.tags[i],2**24));
    o.pals=Array.from({length:io.n(s?.pals?.length,1)},(_,i)=>{const p=s?.pals[i],q={nick:io.t(p?.nick)};q.team=[0,1,2].map(j=>{const t=p?.team[j],c={id:pickOf(cs,t?.id)},b=['tackle',CHARS[c.id].sig,'guard','rest'];c.evo=io.p(t?.evo,4);if(N.dk&&CHARS[c.id].alt&&io.p(t?.dk,4))c.dk=1;c.totsu=io.s(t?.totsu,[10,4,2,1,1,1]);c.set=io.p(t&&t.set.join()!==b.join(),8)?[0,1,2,3].map(m=>pickOf(ms,t?.set[m])):b;return c});
      q.tag=teamTag(q.nick,q.team);if(io.p(p&&p.tag!==q.tag,1))q.tag=io.r(p?.tag,2**24);for(const k of['mine','theirs'])q[k]=io.p(p&&p[k]!=null,8)?io.n(p?.[k],10):null;if(N.ic&&io.p(p?.icon,8))q.icon=face(io,p?.icon,k=>pickOf(cs,k));return q})}
  return o}
const sumN=x=>BigInt(hash24([...x.toString(36)].map(c=>c.charCodeAt(0)))&0x3ffff);
/* うまくつめられて、読み直して同じになったときだけ返す */
function makeSpell(s){if(!KANJI)return null;try{const w=inker();chant(w,s);const x=w.end();let n=x<<18n|sumN(x),t='';if(canon(chant(peeler(x)))!==canon(s))return null;for(;n;n/=KN)t+=KANJI[Number(n%KN)];return t}catch{return null}}
/* 文のとちゅうに入っていてもよい。読めたらデータ、漢字の並びはあるのに合わなければ false、なければ null */
function readSpell(t){if(!KANJI)return null;let seen=null;for(const m of t.match(/[\u4e00-\u9fff]{6,}/g)||[]){let n=0n,ok=true;for(let i=m.length-1;i>=0;i--){const k=KANJI.indexOf(m[i]);if(k<0){ok=false;break}n=n*KN+BigInt(k)}seen=false;if(!ok)continue;const x=n>>18n;if((n&0x3ffffn)!==sumN(x))continue;return chant(peeler(x))}return seen}

/* ---------- 今の引きつぎコード(英数字) ----------
   つめ方は上の漢字のコードと同じ仕組み(SPELLS の v:2 の行。出やすさの見つもりを細かくして、さらに短い)。数を英数字62種で書く。区切りや印はつけない */
const AN62='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',sum16=x=>sumN(x)&0xffffn;
function makeEn(s){try{const w=inker();chant(w,s,1);const x=w.end();if(canon(chant(peeler(x)))!==canon(s))return null;let n=x<<16n|sum16(x),t='';for(;n;n/=62n)t+=AN62[Number(n%62n)];return t.padEnd(12,'0')}catch{return null}}
/* 読めたらデータ、コードらしいのに合わなければ false、なければ null。前後に文があっても、区切りや改行が入っていても読む */
function readEn(...ts){let seen=null;for(const t of ts)for(const m of t.match(/[0-9A-Za-z]{12,}/g)||[]){let n=0n;for(let i=m.length-1;i>=0;i--)n=n*62n+BigInt(AN62.indexOf(m[i]));const x=n>>16n;if((n&0xffffn)===sum16(x))try{return chant(peeler(x))}catch{}seen=false}return seen}
/* ---------- 引きつぎコード ----------
   ふつうは spell.js の英数字のコードを作る。前の漢字のコードも読める。だめなら short.js のコード(GO2-)。下は、前の形と、短くできない時のためのもの。
   集めたデータ全部を1つの文字にする。GO1.(形).(確認用の数).(中身) の形で、友達に送るチームコード(TB1-)とは別もの。
   形 z=ちぢめたもの p=そのまま(古いiPhone用)。読めないコードのときは、いまのデータに何もしない */
const CARRY='GO1',b64=u=>btoa(Array.from(u,c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),unb64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const sumOf=u=>{let h=2166136261;for(const c of u)h=Math.imul(h^c,16777619);return(h>>>0).toString(36)};
const pipe=async(u,s)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(s)).arrayBuffer());
/* こわれた値や、知らないキャラ・装備を取りのぞいて、遊べる形にととのえる */
/* keep=1(このスマホのデータを開く時): この版が知らないキャラや装備は、消さずに s.kept に預かり、知っている版で開いた時にもどす */
const int0=v=>Number.isFinite(+v)?Math.max(0,Math.min(1e6,Math.trunc(+v))):0;
function tidy(o,keep){if(keep){o=JSON.parse(JSON.stringify(o));const K=o.kept||{},rest={};for(const[t,ok]of[['chars',CHARS],['gear',GEARS],['moves',MOVES]]){for(const k in K[t]||{})if(ok[k]&&o[t]&&!o[t][k])o[t][k]=K[t][k];for(const src of[K[t]||{},o[t]||{}])for(const k in src)if(!ok[k]){(rest[t]||={})[k]=src[k];if(src===o[t])delete o[t][k]}}delete o.kept;if(Object.keys(rest).length)o.kept=rest}
  const s={...newSave(),...o};if(!o.mat)delete s.mat;seedMat(s);if(o.rx==null)delete s.rx;else s.rx=Math.max(0,Math.trunc(+o.rx)||0);seedRank(s);s.rx=Math.min(RXCAP,s.rx);for(const k in s.mat)if(!(s.mat[k]=int0(s.mat[k])))delete s.mat[k];const P0=o.pity,int=(v,a,b)=>clamp(Number.isFinite(+v)?Math.trunc(+v):a,a,b);s.pity={char:0,move:0,gear:0,rep:0,smk:0,mv2:0,gr2:0,bus:0,mv3:0,gr3:0,xmc:0,xmm:0,xmg:0,...(P0&&typeof P0==='object'?P0:{char:P0|0,move:P0|0})};for(const k in s.pity)s.pity[k]=int(s.pity[k],0,PITY);
  for(const k of['chars','moves','gear','bag','skill','free','seen'])if(!s[k]||typeof s[k]!=='object')s[k]=k==='chars'||k==='moves'?newSave()[k]:{};s.coins=int(s.coins,0,99999999);s.stage=int(s.stage,1,9999);if(s.stage2)s.stage2=open2(s)?int(s.stage2,1,999):0;s.ch=s.ch&&open2(s)?1:0;s.xm=int(s.xm,0,LONG*2+1);s.sw=int(s.sw,0,SERA.n);if(!s.sw)delete s.sw;s.kw=int(s.kw,0,SERA.n);if(!s.kw)delete s.kw;if(s.kuro)s.kuro=1;else delete s.kuro;{/* アイコン: 持っているキャラの id。うしろの + は進化した顔 */const k=typeof s.icon==='string'?s.icon.replace('+',''):'';if(!s.chars[k]||!CHARS[k])delete s.icon;else s.icon=k+(s.icon.endsWith('+')&&s.chars[k].evo?'+':'')}wbTidy(s);{const e=s.evd;if(!e||!EVLOGIN.includes(e.k)||!/^\d{4}-\d\d-\d\d$/.test(e.last)||!(e.n>0))delete s.evd;else s.evd={k:e.k,last:e.last,n:int(e.n,1,7)}}if(!s.chars[s.mate]||!CHARS[s.mate])delete s.mate;{const p=s.pt&&typeof s.pt==='object'?s.pt:{};s.pt={};for(const k of KINDS)s.pt[k]=int(p[k],0,999999)}
  /* 装備のレベル。知らない装備の分も、消さずに残す */if(s.gl&&typeof s.gl==='object'&&!Array.isArray(s.gl)){for(const k in s.gl)if((s.gl[k]=int(s.gl[k],1,MAX_GEAR))<2)delete s.gl[k];if(!Object.keys(s.gl).length)delete s.gl}else delete s.gl;for(const k in s.gear)if(!GEARS[k])delete s.gear[k];else s.gear[k]=int(s.gear[k],1,MAX_DUP);const used={};
  for(const k in s.chars){const c=s.chars[k];if(!CHARS[k]||!c){delete s.chars[k];continue}c.n=int(c.n,1,MAX_TOTSU+1);if(!(Number.isInteger(c.au)&&c.au>=0&&c.au<MAX_TOTSU))delete c.au;if(!CHARS[k].alt||!c.evo||c.dk!==0&&c.dk!==1)delete c.dk;if(c.fv)c.fv=1;else delete c.fv;if(c.ef&&!c.evo)c.ef=1;else delete c.ef;c.lv=int(c.lv,1,999);c.xp=int(c.xp,0,1e6);if(!Array.isArray(c.set)||!c.set.every(i=>MOVES[i])||!setOk(c.set))c.set=['tackle',CHARS[k].sig,'guard','rest'];if(c.gear&&(!s.gear[c.gear]||used[c.gear]||!canWear(c.gear,k)))c.gear=null;if(c.gear)used[c.gear]=1}
  if(!Object.keys(s.chars).length)addChar(s,'cat');if(!s.chars[s.sel])s.sel=Object.keys(s.chars)[0];return s}
async function makeCarry(){const s=tidy(JSON.parse(JSON.stringify(S)));/* 短いコードの表にないもの(ランキングの合計、同意の記録)は、コードには入れない */delete s.ew;delete s.agr;const short=makeEn(s)||makeShort(s);if(short)return short;const u=new TextEncoder().encode(JSON.stringify(S));let f='p',d=u;if(window.CompressionStream)try{d=await pipe(u,new CompressionStream('deflate'));f='z'}catch{}return`${CARRY}.${f}.${sumOf(d)}.${b64(d)}`}
async function readCarry(t){const t0=String(t).normalize('NFKC').replace(/[\u200b-\u200f\u2060-\u2064\ufeff\u00ad]/g,'');/* 改行、空白、見えない文字は取りのぞく。メモ帳などで変わった横線も直す */t=String(t).normalize('NFKC').replace(/\u2014/g,'--').replace(/[\u2010-\u2013\u2212]/g,'-').replace(/[\s\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u2064\ufeff]/g,'');if(/TB1-/.test(t)&&!/GO(1\.|2-)/.test(t))return{err:'これは友達に送るチームコードです。「友達」の画面で使ってください。'};const z=t.match(/GO2-([\w-]{3})([\w-]+)/);if(z){if(abc3(sum18(z[2]))!==z[1])return{err:'コードの一部が欠けているか、変わっています。もう一度コピーしてください。'};try{return{o:tidy(walk(reader(z[2])))}}catch{return{err:'このコードを読めませんでした。ページを開き直してから、もう一度ためしてください。'}}}
  if(!/GO1\./.test(t))try{const o=readEn(t0,t,t.replace(/[-・.,、。_|/]/g,''))||readSpell(t);if(o)return{o:tidy(o)};if(o===false||readEn(t0,t)===false)return{err:'コードの一部が欠けているか、変わっています。もう一度コピーしてください。'}}catch{return{err:'このコードを読めませんでした。ページを開き直してから、もう一度ためしてください。'}}
  const m=t.match(/GO1\.([zp])\.([0-9a-z]+)\.([\w-]+)/);if(!m)return{err:'引きつぎコードではないようです。コードを、最初から最後まで全部はりつけてください。'};
  let u;try{u=unb64(m[3])}catch{return{err:'コードがとちゅうで切れているようです。'}}if(sumOf(u)!==m[2])return{err:'コードの一部が欠けているか、変わっています。もう一度コピーしてください。'};
  if(m[1]==='z'){if(!window.DecompressionStream)return{err:'このスマホでは読めません。iOSを16.4以上にすると使えます。'};try{u=await pipe(u,new DecompressionStream('deflate'))}catch{return{err:'コードを読めませんでした。'}}}
  try{const o=JSON.parse(new TextDecoder().decode(u));if(!o?.chars||!o.moves)throw 0;return{o:tidy(o)}}catch{return{err:'コードの中身を読めませんでした。'}}}
const sumUp=s=>`<ul class="sum"><li>ステージ <b>${s.stage}</b></li>${s.stage2?(q=>`<li>第${chapAt(q)}章 <b>${numOf(q)}</b></li>`)(Math.min(CH2+s.stage2,at2(WORLDS2.length))):''}<li>キャラ <b>${Object.keys(s.chars).length}体</b></li><li>装備 <b>${Object.keys(s.gear||{}).length}個</b></li><li>コイン <b>${s.coins}</b></li></ul>`;
async function carryBox(only){const el=$('daily');el.setAttribute('aria-label','引きつぎコード');const code=await makeCarry();
  el.innerHTML=`<div class="panel grow carry"><h2>引きつぎコード</h2>
   <section class="gc"><h3>コードをとっておく</h3><p>今のデータ全部が入ったコードです。メモ帳や、LINEの自分だけのトークに保存してください。iPhoneでは、アプリを閉じるとゲームのデータが消えることがあります。遊びおわったらコピーしておくと安心です。</p><textarea id="cout" readonly rows="3" aria-label="引きつぎコード">${code}</textarea><button class="main wide" id="ccopy">コピーする</button><small>コピーしたあとに進んだ分は入りません。進んだら、またコピーしてください。友達に見せると、同じデータで遊べてしまいます。</small></section>
   <section class="gm"><h3>コードで元にもどす</h3><textarea id="cin" rows="3" placeholder="ここにコードをはりつける" aria-label="はりつける場所" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><button class="wide" id="cread">読みこむ</button></section>
   <p class="fmsg" role="status" id="cmsg"></p><button class="wide" id="cclose">とじる</button></div>`;el.hidden=false;const say2=t=>$('cmsg').textContent=t,shut=()=>{el.hidden=true;el.innerHTML=''};
  if(only)el.querySelector('.gc').hidden=true;$('ccopy').onclick=async()=>{const o=$('cout');let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch{o.focus();o.select();o.setSelectionRange(0,code.length);try{ok=document.execCommand('copy')}catch{}}se(ok?'coin':'no');say2(ok?'コピーしました。メモ帳などにはりつけて、保存してください。':'コピーできませんでした。上の文字を長押しして、全部選んでコピーしてください。')};
  $('cclose').onclick=()=>{se('back');shut()};
  $('cread').onclick=async()=>{const r=await readCarry($('cin').value);if(r.err){se('no');say2(r.err);return}se('tap');
    el.innerHTML=`<div class="panel grow carry"><h2>このデータに置きかえますか？</h2><section><h3>コードのデータ</h3>${sumUp(r.o)}</section><section class="gone"><h3>今のデータ（消えます）</h3>${sumUp(S)}</section><p>置きかえると、今のデータはなくなります。残したいときは、もどって先にコピーしてください。</p><button class="main wide" id="cno">もどる</button><button class="wide" id="cyes">置きかえる</button></div>`;
    $('cno').onclick=()=>{se('back');carryBox(only)};$('cyes').onclick=()=>{S=r.o;const ok=save();se(ok?'join':'no');first=null;choosing=1;bout=null;team();
      el.innerHTML=`<div class="panel grow carry"><h2>${ok?'元にもどしました':'もどしましたが、保存できません'}</h2><section>${sumUp(S)}</section><p>${ok?'このデータから続きを遊べます。':'このブラウザはデータを保存できない設定です。ページを閉じると消えるので、プライベートブラウズをやめるか、Safariで開いてください。'}</p>${ok&&$('ogoogle')?'<div id="cgl"></div>':''}<button class="main wide" id="cok">${ok?'続きを遊ぶ':'わかりました'}</button></div>`;$('cok').onclick=()=>{se('ok');shut()}}}}
$('ocarry').addEventListener('click',()=>{se('tap');$('opt').close();carryBox()});
/* ユーザーネーム: S.nick。友達のコードに入る名前と同じもの。なくても遊べる */
const NICKNOTE='ゲームの中だけの名前です。本名は書かないでください。友達対戦では、相手にも見えます。',nickIn=id=>`<input id="${id}" class="nick" maxlength="8" value="${esc(S.nick||'')}" placeholder="8文字まで" autocomplete="off" aria-label="ユーザーネーム">`;
const setNick=id=>{S.nick=$(id).value.trim().slice(0,8);const ok=save();nickMark();return ok},nickMark=()=>{$('onick').innerHTML=`名前とアイコン<small>${S.nick?esc(S.nick):'まだ決めていません'}</small>`};
/* アイコン: S.icon。決めていない人は、今選んでいるキャラの顔 */
const avatar=k=>{const[x,y,g]=FACE[k]||FACE[k.replace('+','')]||[50,42,20],z=clamp(30/g,1.15,2.3);return`<span class="av"><img alt="" src="${PICS[k]||PICS[k.replace('+','')]||''}" style="width:${z*100}%;left:${clamp(50-x*z,100-100*z,0)}%;top:${clamp(50-y*z,100-100*z,0)}%"></span>`},myFace=()=>S.icon&&PICS[S.icon]?S.icon:S.sel+(S.chars[S.sel]?.evo?'+':'');
function meMark(){$('mepic').innerHTML=avatar(myFace());const b=$('mename');b.textContent=S.nick||'名前をつける';b.className=S.nick?'':'no';$('merank').textContent='ランク'+rankAt(S.rx).r}
/* 名前とアイコンを決める画面。first=はじめての人へのおすすめ(あとで決めてもよい) */
function nickBox(after,first){const el=$('daily');let pick=S.icon||'';const own=Object.keys(CHARS).filter(k=>S.chars[k]).flatMap(k=>S.chars[k].evo?[k,k+'+']:[k]),now=()=>pick||S.sel+(S.chars[S.sel]?.evo?'+':'');
  el.setAttribute('aria-label','名前とアイコン');el.innerHTML=`<div class="panel grow carry prof"><h2>${first?'きみの名前を教えてね':'名前とアイコン'}</h2><div class="pf"><span id="pfpic"></span>${nickIn('nickin')}</div><p>${NICKNOTE}</p><h3>アイコン</h3><div class="icg">${own.map(k=>`<button data-k="${k}" aria-label="${k.endsWith('+')?CHARS[k.slice(0,-1)].evo.name:CHARS[k].name}">${avatar(k)}</button>`).join('')}</div><p class="fmsg" role="status" id="cmsg"></p><button class="main wide" id="nickok">決める</button><button class="wide" id="cclose">${first?'あとで決める':'とじる'}</button></div>`;el.hidden=false;
  const mark=()=>{$('pfpic').innerHTML=avatar(now());el.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===now()))},shut=()=>{el.hidden=true;el.innerHTML='';meMark();after?.()};mark();el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{se('tap');pick=b.dataset.k;mark()});
  $('cclose').onclick=()=>{se('back');shut()};$('nickok').onclick=()=>{if(!$('nickin').value.trim()){se('no');$('cmsg').textContent='名前を入れてください。';return}if(pick)S.icon=pick;if(!setNick('nickin')){se('no');$('cmsg').textContent='このブラウザはデータを保存できない設定です。';return}se('ok');shut()}}
$('me').addEventListener('click',()=>{if(!['map','home','grow','gacha','friend'].includes(mode)||!$('daily').hidden)return;se('tap');nickBox()});
/* 名前がまだない人に、冒険の前に1回だけすすめる */
async function askNick(){if(S.nick||store.get('t3nick'))return;store.set('t3nick','1');$('title').hidden=$('tcarry').hidden=true;await new Promise(r=>nickBox(r,true))}
/* 友達との対戦の前に、2人の名前とアイコンを出す */
async function versus(a,b,id){const d=document.createElement('div');d.id='vsc';d.innerHTML=`<div class="l">${avatar(a.i)}<b>${esc(a.n)}</b></div><i>VS</i><div class="r">${avatar(b.i)}<b>${esc(b.n)}</b></div>`;$('ui').append(d);se('charge');if(!calm)for(const[c,x]of[['.l',-1],['.r',1]])d.querySelector(c).animate([{transform:`translateX(${x*110}%)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.9,.3,1.1)'});await wait(1700);d.remove();return id===run}
{const b=document.createElement('button');b.className='big wide two2';b.id='onick';$('ocarry').before(b);b.onclick=()=>{se('tap');$('opt').close();nickBox()};b.hidden=$('ocarry').hidden;new MutationObserver(()=>{b.hidden=$('ocarry').hidden;nickMark()}).observe($('ocarry'),{attributes:true,attributeFilter:['hidden']})}
/* 設定を開くたびに、名前のボタンの文字を書き直す(ほかの画面から開いた時に、文字が空のままになる不具合があった) */
new MutationObserver(()=>{if($('opt').open)nickMark()}).observe($('opt'),{attributes:true,attributeFilter:['open']});setTimeout(nickMark,0);
/* claude.ai版にはログインがないので、全画面版への引っこし方を案内する。GitHub版では cloud.js が本物のボタンを置く */
const FULLURL='https://haha22262.github.io/guardians-orb/';
async function moveBox(){const el=$('daily');el.setAttribute('aria-label','Googleログイン');const code=await makeCarry();el.innerHTML=`<div class="panel grow carry"><h2>Googleログイン</h2><p>ログインは、全画面版で使えます。今のデータは、そのまま持っていけます。</p>
   <section><h3>1. コードをコピーする</h3><textarea id="cout" readonly rows="2" aria-label="引きつぎコード">${code}</textarea><button class="wide" id="ccopy">コピーする</button></section>
   <section><h3>2. 全画面版を開く</h3><a class="wide mvl" href="${FULLURL}" target="_blank" rel="noopener">全画面版を開く</a><small>開かないときは、このアドレスをSafariに入れてください。<br><span class="mvu">${FULLURL}</span></small></section>
   <section><h3>3. コードを読みこんで、ログイン</h3><p>タイトルの「ログイン・引きつぎで続きから」でコードを読みこみます。そのあと、右上の歯車の「Googleアカウント」を押します。</p></section><p class="fmsg" role="status" id="cmsg"></p><button class="wide" id="cclose">とじる</button></div>`;el.hidden=false;
  $('cclose').onclick=()=>{se('back');el.hidden=true;el.innerHTML=''};$('ccopy').onclick=async()=>{const o=$('cout');let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch{o.focus();o.select();o.setSelectionRange(0,code.length);try{ok=document.execCommand('copy')}catch{}}se(ok?'coin':'no');$('cmsg').textContent=ok?'コピーしました。次は、全画面版を開いてください。':'コピーできませんでした。上の文字を長押しして、全部選んでコピーしてください。'}}
setTimeout(()=>{if($('ogoogle'))return;const b=document.createElement('button');b.className='big wide';b.id='omove';b.textContent='Googleログイン';$('ocarry').before(b);b.hidden=$('ocarry').hidden;b.onclick=()=>{se('tap');$('opt').close();moveBox()};new MutationObserver(()=>b.hidden=$('ocarry').hidden).observe($('ocarry'),{attributes:true,attributeFilter:['hidden']})},0);
/* ---------- お知らせ ----------
   新しい版を出すたびに、NEWS_ALL の先頭に足す(n は1ずつふやす)。until=イベントの終わり(すぎると「終了」と出る)。big=開いた時に1回だけ自動で出す。
   どこまで読んだかは、このスマホの中だけに置く(t3news)。引きつぎコードには入れない */
const NEWS_ALL=[
  {n:39,d:'12/24',t:'「ランク」ができました',b:['戦うとランクの経験値がたまり、ランクが上がります。いちばん上は1000です。今のランクは、左上の名前の下と、戦いが終わった時の画面で見られます。','今までに勝ったステージの分は、はじめから入っています。ランクが上がっても、キャラの強さは変わりません。']},
  {n:38,d:'12/24',t:'攻撃が「クリティカル」になることがあります',b:['攻撃が当たった時、8%の割合でクリティカルになり、ダメージが1.5倍になります。虹色の「CRITICAL」が目じるしです。','相手の攻撃も、同じ割合でクリティカルになります。ボスが力をためて出す大技だけは、クリティカルになりません。']},
  {n:37,d:'12/24',t:'ログアウトすると、最初の状態にもどるようになりました',b:['Googleアカウントからログアウトすると、データをアカウントに保存してから、そのスマホのゲームが最初の状態にもどります。同じアカウントでログインすると、続きから遊べます。','保存できたか確かめられない時は、ログアウトしません。ログアウトのあとに遊んだ分は、アカウントのデータには足されません。']},
  {n:36,d:'12/24',t:'進化に「進化の素材」が必要になりました',b:['これからの進化には、レベルのほかに素材を使います。★3は「属性のかけら」3個、★4は6個、★5は「属性の結晶」3個、極と幻は「極星の核」1個です。前より集めるものがふえるので、特に極と幻の進化は、前よりむずかしくなります。','かけらは同じ属性の敵がいるステージ、結晶は同じ属性のボスで手に入ります。最初に勝った時は必ず、2回目からは40%で落ちます。極星の核は、極か幻のキャラがかぶった時に1個もらえて、最難関のボスも1%で落とします。','進化ずみのキャラは、そのままです。もう進化のレベルに届いているキャラは、素材なしで進化できます。極か幻がかぶっていた方には、その数だけ極星の核をお渡しします。']},
  {n:35,d:'12/24',t:'なかまの一覧で、レア度がわかるようになりました',b:['「なかま」と「育成」のキャラをえらぶ画面に、★3、★4、★5、極、幻のしるしがつきました。極と幻は、枠と背景の色も変わります。しるしの文字は、あとで少し小さくしました。','ガシャのラインナップの「もってる」を「入手済み」に変えました。']},
  {n:34,d:'12/24',t:'「育成」のキャラをえらぶ画面を直しました',b:['「育てるキャラをえらぶ」の画面で、下に動かせず、左右に動いてしまう不具合を直しました。']},
  {n:33,d:'12/24',t:'絵やキャラが出ないことがある不具合を直しました',b:['電波がとぎれた時に、絵や敵の姿が出ないままになることがありました。読めなかった時は、自動で読み直すようにしました。','一度読んだ絵は、スマホの中に残しておくようにしました。次からは早く出て、通信もへります（はじめの1回だけ、絵を全部読むので約5MB使います）。']},
  {n:32,d:'12/24',t:'「育成」ができて、装備も育てられるようになりました',b:['下のメニューに「育成」がつきました。キャラのレベル、技、装備を、ここでまとめて育てられます。技と装備をかえるのも、ここからです。','装備にもレベルがつきました（最大10）。新しいアイテム「鍛錬石」で上げます。1レベルごとに、上がる強さが5%ずつふえます。鍛錬石は、ステージやボスに勝つと手に入ります。今持っている装備は、レベル1から始まり、弱くなることはありません。','「なかま」は、一覧とキャラの画面に分かれて見やすくなりました。名前でさがす、お気に入り、属性やレア度でのしぼりこみができます。キャラを押すと、大きく見られます。横にはらうと、次のキャラに変わります。']},
  {n:31,d:'12/24',t:'勝った時に「決めポーズ」がつきました',b:['剣をふるキャラは斬って構え、竜はほえて翼を広げるなど、キャラに合った動きをします。極と幻は、専用の長いポーズです。2体で出たボス戦は、2体でいっしょに決めます。','決めポーズのぶん、結果の画面が出るまでが少し長くなりました。画面をタップすると飛ばせます。']},
  {n:30,d:'12/24',t:'ガシャに「確定演出」がつきました',b:['極か幻が出る時だけに流れる、特別な演出です。流れたら、かならず極か幻が出ます。極と幻で、中身がちがいます。出る確率は、前と同じです。','クリスマスのガシャには、年内だけの専用の演出があります。はじめに流れ星が通ることもあります。','演出は、画面をタップすると飛ばせます。','バトルに入る時の黒い画面が長い時に、「LOADING」と出るようになりました。']},
  {n:29,d:'12/24',t:'相手がずっと動けなくなる不具合を直しました',b:['クリスマスのシロフクロなど、第2章からとイベントの一部の相手が、エネルギーがなくなると最後まで何もしなくなっていました。ごめんなさい。全部のステージで、動けるように直しました。','直した相手は、前より手ごわくなります。そのかわり、攻撃の強さを下げました。','「出すキャラを選ぶ」と「出す2体を選ぶ」で、レア度、属性、有利と不利、相手がわかるようになりました。','クリスマスのガシャを引く場所が、雪の夜の大聖堂になりました。']},
  {n:28,d:'12/24',t:'「暗夜の大聖堂」で、キャラを変えやすく',until:EVENT.until,b:['聖夜の力があるキャラで挑める時も、「キャラ変更」のボタンから、出すキャラを変えられます。','属性の名前を「草」から「自然」に変えました。相性や強さは同じです。']},
  {n:27,d:'12/24',t:'進化の画面を直しました',b:['新しい版が出たすぐあとに開くと、進化の画面の絵が大きくはみ出すことがありました。ごめんなさい。同じことが起きないようにして、画面も一目で全部見えるようにしました。','アイテムで進化するセラフィには、「堕天進化」のボタンがつきました。第二形態の極光天使に進化してから使えます。','堕天使セラフィの体力、攻撃、まもりを上げました。極光天使より、どれも高くなります。もう進化させた人の分も上がります。','ホーム画面やブラウザで遊んでいる時は、新しい版が出ると、データを保存してから自動で新しくなります。戦いやガシャのとちゅうでは切りかわりません。']},
  {n:26,d:'12/24',t:'名前の書体をかっこよく',b:['進化、ガシャの登場、ボスの登場、必殺技で大きく出る名前と技名が、鋭い書体になりました。属性ごとに色が変わります。']},
  {n:25,d:'12/24',t:'進化の前に、必要なものがわかるように',b:['進化の前に、必要なレベルやアイテムと、今持っている数、進化で上がる強さが見られます。']},
  {n:24,d:'12/24',t:'セラフィの追加の進化「堕天使」',b:['クリスマスのラスボスが、2回目からの勝ちで、10%の確率で「堕天の黒羽」を落とします。10回勝てば、必ず手に入ります。','極光天使セラフィに使うと、堕天使セラフィに進化します。「なかま」の画面の「姿をかえる」で、いつでも元の姿にもどせます。','地図の「クリスマスイベント」のボタンを、見つけやすくしました。']},
  {n:23,d:'12/24',t:'勝った後の画面と、技レベルMAXの印',b:['戦いが終わると、手に入れたコイン、経験値、アイテム、仲間が、1つの窓でわかるようになりました。','レベルが最大（10）の技に、金の「MAX」の印がつき、枠が光ります。戦いの時の技のボタンでも見えます。']},
  {n:22,d:'12/24',t:'クリスマスイベント開催記念 1000コイン',until:EVENT.until,b:['プレゼントボックスに、1000コインを届けました。1人1回です。上のプレゼントのボタンから受けとれます。12/31の23:59まで。','「お詫びのプレゼント」の10000コインも、受けとりは12/31の23:59までになりました。まだの方は、お早めにどうぞ。']},
  {n:21,d:'12/24',t:'暗夜の大聖堂のボスが、強くなりました',until:EVENT.until,b:['「堕天使セラフィ」の体力と攻撃が上がりました。レベルの高いキャラで挑むと、相手はさらに強くなります。','仲間になる条件も変わりました。1回目の勝ちでは仲間になりません。2回目からは、勝つたびに10%で仲間になります。2回目からの勝ちが10回になると、必ず仲間になります。','もう仲間にしている「天使セラフィ」は、そのまま使えます。']},
  {n:20,d:'12/24',t:'「はじめる前に」の画面がつきました',b:['テスト版であることや、データの残し方などを、最初に1回だけお知らせします。設定からいつでも読めます。遊んだデータは、そのまま残っています。']},
  {n:19,d:'12/24',t:'相手を止め続けられる不具合を直しました',b:['「相手が休むかも」「必ず止める」「大技を封じる」「次をかわす」の技を続けて使うと、相手がずっと動けなくなることがありました。','これからは、一度止められたり、かわされたりした側は、しばらくその効果を受けず、必ず動けます。自分も敵も、同じ決まりです。そのため、止める技をくり返す戦い方は、前より弱くなります。','ガシャの「極 1%」の文字の色を、全部のガシャで金色にそろえました。']},
  {n:18,d:'12/24',t:'体力とエネルギーの見た目が新しくなりました',b:['自分は左の青、相手は右の赤で、どちらのメーターかすぐわかります。','エネルギーは、光るオーブになりました。5つたまると、金色に変わります。','体力がのこり少なくなると、自分のメーターがオレンジに変わります。']},
  {n:17,d:'12/24',t:'バトルの舞台が広くなりました',b:['戦う時の丸い舞台を広げ、カメラを少し引きました。技を出す時は、キャラに近づきます。','期間限定のガシャに、残りの日数が大きく出るようになりました。最後の1日は、残り時間が出ます。']},
  {n:16,d:'12/24',t:'聖夜のキャラガシャと、追加ステージ',until:EVENT.until,big:1,b:['クリスマスだけのキャラガシャが始まりました。14体のキャラが出ます。初めての10連は無料です。12/31の23:59まで。手に入れたキャラは、そのあとも使えます。','極（1%）は「レグナス」と「オルフェ」の2体、0.1%の幻もいます。','雪の村の先に、追加ステージ「暗夜の大聖堂」が開きました。聖夜のガシャのキャラ、技、装備のどれか1つを持って挑む、とてもむずかしいステージです。最後のボスは、2回目からの勝ちで仲間になることがあります。','設定（歯車）に「お問い合わせ」のボタンができました。']},
  {n:15,d:'12/24',t:'ガシャの演出がパワーアップ',b:['オーブの色が上がるたびに、音が高く厚くなり、光とゆれも強くなります。','極と幻が出る時は、一瞬すべてが静かになります。いそぐ時は「スキップ」でとばせます。']},
  {n:14,d:'12/24',t:'オーラを選べるように',b:['「なかま」の画面の「オーラ」ボタンから、キャラごとにオーラの色を選べるようになりました。凸で手に入れた色と、「なし」から選べます。強さは変わりません。']},
  {n:13,d:'12/24',t:'戦いに入る時の演出',b:['ステージに挑む時、黒い幕が真ん中へ迫る演出と、専用の音がつきました。ボスの時は、もっと重い音になります。']},
  {n:12,d:'12/24',t:'新しいタイトル画面',b:['最初の画面を描き直しました。シグレたち武将と、最初の相棒のヒノコネがむかえます。']},
  {n:11,d:'12/24',t:'ステータスの緑の「+」と、なかまの画面',b:['装備とアイテムで増えた分が、緑の「+」とゲージの緑でわかるようになりました。','「なかま」で景色を引いて見た時に、空に黒い穴があく不具合を直しました。','「なかま」でキャラを切り替えた時に、キャラがすぐ出るようにしました。']},
  {n:10,d:'12/24',t:'クリスマスの見た目',until:EVENT.until,b:['クリスマスの間、最初の画面が雪の夜になります。12/31の23:59まで。','最大まで重ねたものをガシャで引くと、育成アイテムがもらえるようになりました。キャラと装備は成長のしずく、技は技の巻物です。','進化した「黒傘鬼将シグレ」が、2本の刀を両手でにぎるようになりました。','地図の数字と鍵の印が、カメラに遅れてついてくる不具合を直しました。']},
  {n:9,d:'12/24',t:'ボスに出す2体の選び方',b:['ボスに挑む時に、先に出る1体目と、交代で出る2体目を、その場で選べるようになりました。前に選んだ2体が、最初から入っています。','ガシャの無料10連を全部引いても、下の「無料」の印が消えない不具合を直しました。','iPhoneで、下の余白に前の画面の色が残る不具合を直しました。どの画面でも同じ紺色です。ナビを下げて、余白も小さくしました。','地図で、自分のキャラがボスと重ならないようにしました。','「集める情報と、消し方」から、ゲームにもどれるようにしました。','「育てる」で、キャラと技を切りかえても、×の位置が動かないようにしました。','「限定」の文字は、クリスマスなど期間限定のものだけにつけるようにしました。']},
  {n:8,d:'12/24',t:'聖夜の技ガシャと装備ガシャ',until:EVENT.until,b:['クリスマスだけの技14種類と、装備14種類が出ます。それぞれ、初めての10連は無料です。12/31の23:59まで。手に入れたものは、そのあとも使えます。','1%の極と、0.1%の幻も入っています。','アイテム、装備、技の絵を、全部描き直しました。強さや効果は、前と同じです。']},
  {n:7,d:'12/24',t:'クリスマスのログインボーナス',until:EVENT.until,b:['いつものログインボーナスとは別に、もう1つもらえます。全部で7日分です。12/31の23:59まで。','1日1回、カレンダーのボタンか、冒険を開いた時に受けとれます。1日休んでも、全部もらえます。','地図の下の枠を低くして、ボスの顔が見えるようにしました。']},
  {n:6,d:'12/24',t:'素早さと、ボス戦の2体出陣',b:['ステータスに「素早さ」がふえました。高いほうが先に動き、差が大きいと、たまに攻撃をよけます。','ボスとは2体で戦えるようになりました。地図のボスの所で2体目を選べます。戦いの間は「交代」もできます。2体で戦うのに合わせて、ボスを強くしました。','勝った時に選ぶアイテムは、そのワールドの中だけで使えるようになりました。1個の効果は、前の2倍以上です。協力ボス戦のごほうびは、アイテムのかわりに成長のしずくがふえます。','レベル11からは、上がるのに経験値が少し多くいります。今のレベルは下がりません。']},
  {n:5,d:'12/23',t:'ガシャポイントとコインの変更',b:['幻と交換するポイントを、300から500に変えました。極は200のままです。','ふつうの敵に勝った時のコインを、約3割へらしました。ボスは600から700にふやしました。負けた時は40から20です。','今までにたまったポイントと、交換した幻は、そのまま残っています。']},
  {n:4,d:'12/23',t:'名前とアイコン',b:['左上をさわると、名前とアイコンを決められます。友達との対戦で、相手にも見えます。','「なかま」の画面で、大きいキャラをさわるとポーズをとります。','「元気」は「体力」、「ちから」は「エネルギー」に、よび方を変えました。']},
  {n:3,d:'12/23',t:'クリスマスイベント',until:EVENT.until,b:['地図の右上の「クリスマス」から、聖夜の雪の村へ行けます。12/31の23:59までです。','ボスに勝つと、限定キャラ「ノエルン」が仲間になります。イベントのあとも使えます。']},
  {n:2,d:'12/23',t:'武将ガシャと第3章',b:['武将のキャラ、技、装備のガシャがふえました。','冒険の第3章「地の底の灯り」へ行けます。第2章を最後まで進めると開きます。']},
  {n:1,d:'12/23',t:'データが消えた件のおわび',b:['データが消えてしまった方がいました。ごめんなさい。','おわびに、プレゼントで10000コインを受け取れます。12/31の23:59までです。まだの方は、上のプレゼントのボタンからどうぞ。']}];
/* 出すのは新しい20件だけ。開催中のイベントの分は、20件をこえても残す。数える所と出す所の両方で、この一覧を使う */
const NEWS=NEWS_ALL.filter((q,i)=>i<20||q.until&&Date.now()<q.until);
const newsRead=()=>+store.get('t3news')||0,BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M6 17V11a6 6 0 0 1 12 0v6l1.6 2H4.4zM10 21.4a2.3 2.3 0 0 0 4 0M12 2.8V5"/></svg>';
function newsMark(){const k=NEWS.filter(q=>q.n>newsRead()).length;$('newsbtn').innerHTML=BELL+(k?`<em>${k}</em>`:'');$('newsbtn').setAttribute('aria-label',k?`お知らせ 新しいもの${k}件`:'お知らせ')}
function newsBox(done){const el=$('daily'),r=newsRead();el.setAttribute('aria-label','お知らせ');el.innerHTML=`<div class="panel news"><h2>お知らせ</h2>${NEWS.map(q=>{const end=q.until&&Date.now()>=q.until;return`<section class="${end?'end':''}"><p class="nd">${q.d}${end?'<i>終了</i>':q.n>r?'<em>新しい</em>':''}</p><h3>${q.t}</h3>${q.b.map(x=>`<p>${x}</p>`).join('')}</section>`}).join('')}<button class="wide" id="gclose">とじる</button></div>`;el.hidden=false;store.set('t3news',String(NEWS[0].n));newsMark();$('gclose').onclick=()=>{se('back');el.hidden=true;el.innerHTML='';done?.()}}
$('newsbtn').addEventListener('click',()=>{if(!$('daily').hidden)return;se('tap');newsBox()});
/* 大きなお知らせがある時は、地図を開いた時に1回だけ自動で出す。始めたばかりの人には出さない */
async function newsAuto(){if(mode!=='map'||!$('daily').hidden||S.stage<2||!NEWS.some(q=>q.big&&q.n>newsRead()&&!(q.until&&Date.now()>=q.until)))return;await new Promise(r=>newsBox(r))}
/* ---------- はじめる前に(同意画面) ----------
   初めて開いた時に1回だけ、タイトルの上に出す。今まで遊んでいた人にも1回だけ出る。設定からいつでも読める。
   同意したしるし(t3ok)は、このスマホの中だけに置く。ゲームのデータ(tenohira3)にはさわらない。
   文章は、はるさんが決めたもの(12/24 9:35)。変える時は先に聞く。SITE は pages.py がGitHub版だけ1にする */
const SITE=1;
/* ランキングを出すか。はるさんがFirebaseにルールを貼ったら true にする。AGV=同意の文章の版。上げると、全員にもう一度だけ出る */
const RKLIVE=false,AGV=SITE&&RKLIVE?2:1;
{const d=document.createElement('dialog');d.id='agree';d.setAttribute('aria-labelledby','agh');document.body.append(d);let must=false;
const main=()=>{d.innerHTML=`<h2 id="agh" tabindex="-1" autofocus>はじめる前に</h2>${must&&store.get('t3ok')?'<p><b>内容が変わりました。</b>もう一度お読みください。</p>':''}<p>このゲームは、個人が作っている<b>正式リリース前のテスト版</b>です。</p><ul>${['予告なく内容を変えたり、公開を終えたりすることがあります。',`不具合で、遊んだデータが消えることがあります。大事なデータは、${SITE?'Googleログインか':''}引きつぎコードで残してください。`,'このゲームを使って起きた損害について、法律で認められる範囲で、制作者は責任を負いません。','ゲーム内のコインやガシャは、すべて無料です。本物のお金は使いません。',SITE?'よくするために、遊ばれた回数などを、名前がわからない形で数えています。':'',SITE&&RKLIVE?'ランキングに参加すると、ユーザーネーム、アイコン、よく使うキャラ、図鑑の数、勝った回数、冒険の進みが、ほかの人にも見えます。参加は自由です。':''].filter(Boolean).map(t=>`<li>${t}</li>`).join('')}</ul><button class="wide" id="agpv">データの扱いについて</button><button class="main big wide" id="agok">${must?'同意してはじめる':'とじる'}</button>`;d.scrollTop=0;
  $('agpv').onclick=()=>{se('tap');priv()};$('agok').onclick=()=>{wake();se(must?'ok':'back');if(must){store.set('t3ok',String(AGV));/* いつ、どの版の文章に同意したか。ログインしている人は、アカウントのデータにも入る(cloud.js) */store.set('t3ag',JSON.stringify({v:AGV,t:Date.now()}));must=false;dispatchEvent(new Event('t3ok'))}d.close()}};
/* GitHub版は privacy.html の中身を、この窓の中に出す(ゲームからはなれない) */
const priv=async()=>{let h='<h2 id="agh">データの扱いについて</h2><p>ゲームのデータは、このブラウザの中にだけ保存します。外には送りません。</p><p>消したいときは、ブラウザの設定で、このサイトのデータを消してください。</p>';
  if(SITE)try{const r=await fetch('privacy.html');if(!r.ok)throw 0;h=new DOMParser().parseFromString(await r.text(),'text/html').querySelector('main').innerHTML.replace('<h1>','<h2 id="agh">').replace('</h1>','</h2>')}catch{h='<h2 id="agh">データの扱いについて</h2><p>読みこめませんでした。通信を確認して、もう一度押してください。</p>'}
  d.innerHTML=`<div class="agp">${h}</div><button class="main wide" id="agb">もどる</button>`;d.querySelectorAll('.back').forEach(e=>e.parentElement.tagName==='P'?e.parentElement.remove():e.remove());d.scrollTop=0;$('agb').onclick=()=>{se('back');main()}};
d.addEventListener('cancel',e=>{if(must)e.preventDefault()});d.addEventListener('close',()=>{if(must)d.showModal()});
window.agreeBox=first=>{if(d.open||first&&(+store.get('t3ok')>=AGV||mode!=='title'))return;must=!!first;main();d.showModal()};
const b=document.createElement('button');b.className='big wide';b.id='oagree';b.textContent='はじめる前に';$('cred').before(b);b.onclick=()=>{se('tap');$('opt').close();agreeBox()}}
/* ---------- 改行 ----------
   日本語は、放っておくと名前や言葉のとちゅうで折り返す。言葉の切れ目にだけ見えない印(U+200B)を入れて、そこでだけ折り返す。
   画面に文字が出るたびに自動で直すので、ほかの場所では何も気にしなくてよい */
const NAMES=[...Object.values(CHARS).flatMap(c=>[c.name,c.evo?.name]),...Object.values(MOVES).map(m=>m.name),...BOSSES.concat(EVBOSS).map(b=>b.name),...Object.values(GEARS).flatMap(g=>[g.name,g.tr?.name]),...Object.values(ITEMS).map(i=>i.name),...Object.values(GROW).map(i=>i.name),...PLACES.map(p=>p.W.name),...Object.values(FIELDS).map(f=>f.name),'ガーディアンズ・オーブ','引きつぎコード','プレゼントボックス','ログインボーナス','スコア勝負','協力ボス戦','ごほうび','おべんとう','ゆらゆら島','守り神','わたげ','仲間'].filter(n=>n?.length>1).sort((a,b)=>b.length-a.length);
const NAMEX=new RegExp('('+[...new Set(NAMES)].map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')'),SEG=window.Intl?.Segmenter?new Intl.Segmenter('ja',{granularity:'word'}):null,SOFT='\u200b',phrases=new Map();
/* 名前だけを小さなますに出すとき、どうしても入らなければここで折り返す */
const INNER=Object.fromEntries(['ヒーロー|タイム','マグマ|ボール','ダブル|パンチ','ピンチ|パンチ','いちか|ばちか','このは|あらし','きりの|ころも','ひと|やすみ','プレゼント|ボックス','ログイン|ボーナス','タネ|ショット','ガーディアンズ・|オーブ'].map(x=>[x.replace('|',''),x]));
/* 前の言葉にくっつける、ひらがなの言葉 */
const STICK=/^(まし|ませ|でし|です|ます|ましょ|くださ|て|くれ|しまっ|しま|られ|から|まで|だけ|より|など|ので|のに|ながら|たら|れば|そう|よう|くらい|ずつ|しか|こと|もの|とき|なか|なり|なっ|なる|ある|あり|いる|いっ|いき|いま|する|すれ|した|して|でき|ない|なく|たり|ても|では|には|とは|かも|って|という|ごと|ぶん|おき)/;
function phrase(t){if(phrases.has(t))return phrases.get(t);let out='';
  const trimmed=t.trim();if(NAMES.includes(trimmed)&&trimmed.length>4)out=t.replace(trimmed,INNER[trimmed]?.replace('|',SOFT)||trimmed.replace(/の(?=[^の]{2})|の(?=.$)|[\u3041-\u309f](?=[\u30a1-\u30fa\u4e00-\u9fff])|[\u30a1-\u30fc](?=[\u3041-\u309f\u4e00-\u9fff])|[\u4e00-\u9fff](?=[\u30a1-\u30fa])/g,'$&'+SOFT));
  else{const toks=t.split(NAMEX).flatMap((p,i)=>i%2?[{s:p,n:1}]:SEG?[...SEG.segment(p)].map(x=>({s:x.segment})):p.split(/(?<=[、。！？])/).map(s=>({s})));let prev='',pn=0;
    for(const{s,n}of toks){if(!s)continue;const a=prev.slice(-1),b=s[0];let cut=false;
      if(!prev||/\s/.test(a)||/\s/.test(b))cut=false;
      else if(/[「『（(【★+＋×レ]$/.test(a)&&!/レ$/.test(a))cut=false;
      else if(/[、。！？…!?」』）)ー々％%.,:：/]/.test(b)||/^[ぁぃぅぇぉっゃゅょァィゥェォッャュョヮ]/.test(b))cut=false;
      else if(/[、。！？!?]/.test(a))cut=true;
      else if(/[」』）)%％]/.test(a))cut=!/^[\u3041-\u309f]/.test(b)||s.length>=3&&!STICK.test(s);
      else if(/[「『（(【]/.test(b))cut=true;
      else if(/^[\u3041-\u309f]/.test(b))cut=!n?s.length>=3&&!STICK.test(s):true;
      else if(/[0-9A-Za-z+＋×.]/.test(a))cut=false;
      else if(/[+＋×]/.test(b))cut=false;
      else if(/[\u3041-\u309f]/.test(a))cut=!(prev.length===1&&/[おご]/.test(a));
      else cut=!!(n||pn);
      /* 記号や数字のまわりは、折り返さない印(U+2060)でつなぐ */
      out+=(cut?SOFT:prev&&/[+＋×」』）)%％0-9「（]/.test(a+b)&&!/\s/.test(a+b)?'\u2060':'')+s;prev=s;pn=n}}
  if(phrases.size>900)phrases.clear();phrases.set(t,out);return out}
const softOk=e=>e&&!/^(TEXTAREA|SCRIPT|STYLE|INPUT)$/.test(e.nodeName),JA=/[\u3041-\u30ff\u4e00-\u9fff]{3}/;
function soften(n){if(n.nodeType===3){if(softOk(n.parentNode)&&JA.test(n.data)&&!/[\u200b\u2060]/.test(n.data)){const p=phrase(n.data);if(p!==n.data)n.data=p}}else if(n.nodeType===1&&softOk(n))for(const c of n.childNodes)soften(c)}
soften(document.body);new MutationObserver(l=>{for(const m of l)if(m.type==='characterData')soften(m.target);else for(const n of m.addedNodes)soften(n)}).observe(document.body,{childList:true,characterData:true,subtree:true});
$('tcarry').addEventListener('click',()=>{wake();se('tap');carryBox(true)});
/* ---------- データを守る ----------
   保存の名前(tenohira3)は変えない。新しい版で初めて開いた時は、前のデータをそのまま tenohira3_bak に控える。
   読めないデータは上書きせず tenohira3_bad に残し、控えがあれば控えで続ける */
const VER='ca74b739';
function openSave(){const get=k=>{const raw=store.get(k);try{const o=JSON.parse(raw||'null');return o?.chars&&o.moves?{raw,o}:{raw,o:null}}catch{return{raw,o:null}}},m=get('tenohira3');
  if(m.o){if(store.get('tenohira3_ver')!==VER){if(store.set('tenohira3_bak',m.raw))store.set('tenohira3_ver',VER)}return m}
  if(m.raw)store.set('tenohira3_bad',m.raw);const b=get('tenohira3_bak');return b.o?{raw:null,o:b.o}:m}
async function start(d){
  try{const{raw,o}=openSave();if(o){LAST=raw;S=tidy(o,1);
    /* 前の版のデータ: 進んだところまでの仲間と宝物を渡して、見おわった場面にしるしをつける */
    if(!o.seen){S.seen={};award(S);WORLDS.forEach((w,i)=>{if(S.stage>i*NODES+1)S.seen['open'+i]=1;if(S.stage>i*NODES+giftAt(NODES))S.seen['gift'+i]=1;if(S.stage>(i+1)*NODES){S.seen['after'+i]=1;S.catchup=1}});save()}}}catch{}
  if(d?.P?.hp>0&&d.F?.hp>0&&FIELDS[d.field]&&S.chars[d.P.id]&&MODELS[d.F.id]){S.sel=d.P.id;P=d.P;F=d.F;pair=d.pair&&S.chars[d.mateId]?d.pair:null;mateId=pair?d.mateId:'';vs=false;stNow=d.st||S.stage;cast(P,F);setField(d.field);battle()}else titleScreen();
  warmUp();requestAnimationFrame(tick);Promise.race([Promise.all([preload([lookOf(S.sel)]),titlePics()]),wait(6000)]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.LOADED?.();agreeBox(true);setTimeout(picsReady,900)})))}
/* ---------- 2つのデータを、なくさずに合わせる ----------
   b=前に合わせた時のデータ(ないときは null)  l=このスマホ  c=アカウント
   集めたものは消さない。レベルや段階は高いほう。使うと減るもの(コインなど)は、前の時から増えた分と減った分を両方たす。
   前の時がわからない時や、片方が昔のデータにもどされていた時は、集めた数が多いほうの分にそろえる
   (多いほうのコインと両方のキャラを取ると、ガシャを引いたキャラを残したままコインがもどるため)。 */
const mergeAll=(()=>{const eqv=(a,b)=>{if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object')return false;const x=Object.keys(a),y=Object.keys(b);return x.length===y.length&&x.every(k=>eqv(a[k],b[k]))};
const USED=/^(coins|sc|bag\.\w+|grow\.\w+|pt\.\w+|mat\.\w+)$/,dayNo=t=>{const m=String(t||'').match(/\d+/g);return m?m[0]*400+m[1]*32+ +m[2]:0};
/* 集めた数のめやす。かぶりや育てた分も数える */
const total=o=>{const v=x=>Object.values(x||{}),n=x=>v(x).reduce((a,b)=>a+(+b||0),0);return v(o.chars).reduce((a,c)=>a+100+(c.n||1)*20+(c.lv||1)*3,0)+Object.keys(o.moves||{}).length*30+n(o.moves)*20+Object.keys(o.gear||{}).length*30+n(o.gear)*20+n(o.skill)*3+n(o.gl)*3+((o.stage||0)+(o.stage2||0))*3};
const ahead=(l,c)=>{const d=total(l)-total(c);return d?d>0?l:c:(l.coins||0)<=(c.coins||0)?l:c};
/* 前に合わせた時より減っている = 昔のデータにもどされている */
const rewound=(b,x)=>['chars','moves','gear','skill','gl'].some(t=>Object.entries(b?.[t]||{}).some(([k,v])=>{const w=x[t]?.[k];return w==null||(typeof v==='number'?w<v:(w.lv||1)<(v.lv||1)||(w.n||1)<(v.n||1))}))||(x.stage||0)<(b.stage||0)||(x.stage2||0)<(b.stage2||0);
let lead=null;
const further=(a,b)=>(a.lv||1)-(b.lv||1)||(a.xp||0)-(b.xp||0);
function mergeSave(b,l,c,path=''){
  if(!path&&typeof seedMat!=='undefined'){const f=o=>o&&!o.mat?seedMat(JSON.parse(JSON.stringify(o))):o;b=f(b);l=f(l);c=f(c)}
  if(!path&&typeof seedRank!=='undefined'){const f=o=>o&&o.rx==null?seedRank({...o}):o;b=f(b);l=f(l);c=f(c)}
  /* ランクの経験値は、へらない。前の時がわかれば、2台でふえた分を足す */if(path==='rx'&&l!=null&&c!=null)return Math.max(l,c,typeof b==='number'?l+c-b:0);
  if(path==='mat'&&l&&c){/* 使い切った素材は、ない=0として合わせる */const z=o=>{const r={};for(const k of new Set([...Object.keys(l),...Object.keys(c)]))r[k]=o[k]||0;return r};b=b&&z(b);l=z(l);c=z(c)}
  if(l==null)return c;if(c==null)return l;if(eqv(l,c))return l;
  if(!path){if(b&&(rewound(b,l)||rewound(b,c)))b=null;lead=b===null?ahead(l,c):null}
  if(lead&&(path==='grow'||path==='pity'||path==='pt'||path==='mat'))return lead[path]||{};
  if(path==='evd'){const x=l.last+l.n,y=c.last+c.n;return x>=y?l:c}
  if(path==='daily')return dayNo(c.last)>dayNo(l.last)||dayNo(c.last)===dayNo(l.last)&&(c.n||0)>(l.n||0)?c:l;
  if(/^(kept\.)?chars\.\w+$/.test(path)){const w=further(l,c)>=0?l:c,o=w===l?c:l,r={...w,n:Math.max(l.n||1,c.n||1)};if(l.evo||c.evo)r.evo=w.evo||o.evo;if(r.dk==null&&o.dk!=null)r.dk=o.dk;if(o.ef&&!r.evo)r.ef=1;return r}
  if(/^wb\.\w$/.test(path)&&(l.w||0)!==(c.w||0))return(l.w||0)>(c.w||0)?l:c;
  if(path==='pals'){const m=new Map();for(const p of[...(Array.isArray(l)?l:[]),...(Array.isArray(c)?c:[])])if(p){const o=m.get(p.tag);m.set(p.tag,o?{...o,mine:o.mine??p.mine,theirs:o.theirs??p.theirs}:p)}return[...m.values()].slice(0,12)}
  if(path==='tags')return[...new Set([...l,...c])].slice(0,20);
  if(typeof l==='number'&&typeof c==='number'){if(USED.test(path)){if(lead&&!path.startsWith('bag'))return lead[path]||0;return b!=null&&typeof b==='number'?Math.max(0,l+c-b):b===undefined&&path.includes('.')?l+c:Math.max(l,c)}return Math.max(l,c)}
  if(Array.isArray(l)||Array.isArray(c)||typeof l!=='object'||typeof c!=='object')return b!==undefined&&eqv(b,l)?c:l;
  const r={};for(const k of new Set([...Object.keys(l),...Object.keys(c)]))r[k]=mergeSave(b===null?null:b?.[k],l[k],c[k],path?path+'.'+k:k);if(!path){giftCoins(b,l,c,r);evCoins(b,l,c,r)}return r}
/* イベントのログインボーナス: 2台で同じ日の分を受けとっていたら、1回分にする */
function evCoins(b,l,c,r){if(!b||typeof EVENT==='undefined'||!l.evd||!c.evd||l.evd.last!==c.evd.last||l.evd.k!==c.evd.k||b.evd?.last===l.evd.last)return;const g=EVENT.login?.k===l.evd.k&&EVENT.login.days[Math.min(l.evd.n,c.evd.n)-1];if(!g)return;/* 2台の数が同じ時は、合わせる時に1回分になっている */if(l.coins!==c.coins)r.coins=Math.max(0,(r.coins||0)-g.c);if(r.grow)for(const[i,k]of[[0,'drop'],[1,'scroll']])if(l.grow?.[k]!==c.grow?.[k])r.grow={...r.grow,[k]:Math.max(0,(r.grow[k]||0)-g.g[i])}}
/* プレゼントのコイン: 2台で同じものを受けとっていたら1回分にし、片方だけで受けとったものは消さない */
function giftCoins(b,l,c,r){const G=typeof GIFTS==='undefined'?[]:GIFTS,has=(o,g)=>!!o?.gifts?.[g.id],sum=f=>G.filter(f).reduce((n,g)=>n+g.c,0);
  if(b)r.coins=Math.max(0,r.coins-sum(g=>has(l,g)&&has(c,g)&&!has(b,g)));else{/* 少ないほうだけが受けとっていた分は、残っているコインの数までたす */const w=lead,o=w===l?c:l;r.coins=(w.coins||0)+Math.min(o.coins||0,sum(g=>has(o,g)&&!has(w,g)))}}
/* 進み具合のめやす。アカウントのデータが前より減る時に、前の分を控えておくのに使う */
const richness=o=>{let n=(o.stage||0)*20+(o.stage2||0)*20;for(const c of Object.values(o.chars||{}))n+=50+(c.lv||1)*3+(c.n||1)*5;return n+Object.keys(o.gear||{}).length*20+Object.keys(o.moves||{}).length*10};
return{eqv,mergeSave,richness}})();
/* ===== Googleログイン(GitHub版だけ) =====
   したい人だけ。ログインしていなければ、外へは何も送らない。スマホの中のデータ(tenohira3)がいつも本物で、アカウントには写しを置く。
   通信に失敗しても、無料枠をこえても、ゲームは今までどおり動く。
   使う名前: tenohira3_auth=ログインの印  tenohira3_cl=前に合わせた時の記録  tenohira3_alt=入れかえる前のデータの控え  tenohira3_lg/lr=ログインのとちゅう  tenohira3_out=ログアウトした時のデータの控え  tenohira3_tmp=ログアウトのあとの印 */
const clStart=(()=>{const{eqv,mergeSave,richness}=mergeAll,CL={"apiKey": "AIzaSyDTQyi8jBqsgMX86amuPsmNDXJScEJwMd0", "projectId": "guardians-orb", "clientId": "345770304128-9dcscovhi75q7e1penguv3m4fvfb5sbf.apps.googleusercontent.com"},HOME_URL=location.origin+location.pathname.replace(/[^/]*$/,''),SCOPE='openid';
const jget=k=>{try{return JSON.parse(store.get(k)||'null')}catch{return null}},jset=(k,v)=>store.set(k,JSON.stringify(v)),jdel=k=>{try{localStorage.removeItem(k)}catch{}};
let auth=jget('tenohira3_auth'),tok=null,clState='',clBusy=null,clRest=0,clLast=0,clAsk=false,clWait=false,clNew=false;
const inApp=()=>/Line\/|FBAN|FBAV|Instagram|MicroMessenger|; wv\)/i.test(navigator.userAgent);
const rand=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('');
const sha=async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),x=>x.toString(16).padStart(2,'0')).join('');
class ClErr extends Error{constructor(code,st){super(code);this.code=code;this.st=st}}
async function call(url,o={}){const ab=new AbortController(),t=setTimeout(()=>ab.abort(),15000);try{const r=await fetch(url,{...o,signal:ab.signal,credentials:'omit',referrerPolicy:'strict-origin-when-cross-origin'});let j=null;try{j=await r.json()}catch{}if(!r.ok)throw new ClErr(String(j?.error?.status&&j.error.status!=='INVALID_ARGUMENT'?j.error.status:j?.error?.message||r.status),r.status);return j||{}}catch(e){throw e instanceof ClErr?e:new ClErr('NET',0)}finally{clearTimeout(t)}}
const post=(u,b)=>call(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
/* ログイン: Googleのページへ移り、login.html を通ってもどる */
async function goLogin(){const state=rand(),nonce=rand();if(LAST!==null&&!save()||!jset('tenohira3_lg',{state,nonce,t:Date.now()}))return clSay('このブラウザはデータを保存できない設定なので、ログインできません。プライベートブラウズをやめてください。');
  location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:CL.clientId,redirect_uri:HOME_URL+'login.html',response_type:'id_token',scope:SCOPE,state,nonce:await sha(nonce),prompt:'select_account'})}
async function backFromLogin(){const r=jget('tenohira3_lr'),g=jget('tenohira3_lg');if(!r)return;jdel('tenohira3_lr');jdel('tenohira3_lg');const q=new URLSearchParams(String(r.h||'').replace(/^#/,''));
  if(Date.now()-r.t>6e5)return;clBox();if(q.get('error'))return clSay(q.get('error')==='access_denied'?'ログインをやめました。今までどおり遊べます。':'ログインできませんでした。もう一度ためしてください。');
  if(!g||q.get('state')!==g.state||!q.get('id_token'))return clSay('ログインを確認できませんでした。もう一度ためしてください。');clSay('ログインしています…');
  try{const j=await post('https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key='+CL.apiKey,{requestUri:HOME_URL+'login.html',postBody:new URLSearchParams({id_token:q.get('id_token'),providerId:'google.com',nonce:g.nonce})+'',returnSecureToken:true,returnIdpCredential:false});
    if(!j.localId||!j.refreshToken)throw new ClErr('EMPTY');auth={uid:j.localId,rt:j.refreshToken};tok={id:j.idToken,exp:Date.now()+(+j.expiresIn-120)*1000};jset('tenohira3_auth',auth);clNew=true;clBox();await clSync(true)}
  catch(e){clBox();clSay(e.code==='NET'?'電波がとどきませんでした。もう一度ためしてください。':'ログインできませんでした。もう一度ためしてください。（'+e.code.slice(0,40)+'）')}}
async function idTok(){if(tok&&tok.exp>Date.now())return tok.id;const me=auth;try{const j=await call('https://securetoken.googleapis.com/v1/token?key='+CL.apiKey,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',refresh_token:me.rt})+''});if(auth!==me)throw new ClErr('GONE');tok={id:j.id_token,exp:Date.now()+(+j.expires_in-120)*1000};if(j.refresh_token&&j.refresh_token!==me.rt){auth.rt=j.refresh_token;jset('tenohira3_auth',auth)}return tok.id}
  catch(e){if(/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN/.test(e.code)){auth=null;tok=null;jdel('tenohira3_auth');throw new ClErr('RELOGIN')}throw e}}
/* アカウントの置き場所。1人に1つ */
const docUrl=()=>`https://firestore.googleapis.com/v1/projects/${CL.projectId}/databases/(default)/documents/saves/${auth.uid}`;
const head=async()=>({Authorization:'Bearer '+await idTok(),'Content-Type':'application/json'});
async function pull(){try{const j=await call(docUrl(),{headers:await head(),cache:'no-store'});return{up:j.updateTime,raw:j.fields?.s?.stringValue??''}}catch(e){if(e.st===404)return null;throw e}}
async function push(raw,up,old){const base=`projects/${CL.projectId}/databases/(default)/documents`,f={s:{stringValue:raw}};if(old)f.b={stringValue:old};
  const body=JSON.stringify({writes:[{update:{name:`${base}/saves/${auth.uid}`,fields:f},updateMask:{fieldPaths:Object.keys(f)},currentDocument:up?{updateTime:up}:{exists:false}}]});
  const j=await call(`https://firestore.googleapis.com/v1/${base}:commit`,{method:'POST',headers:await head(),body,keepalive:body.length<60000}),t=j.writeResults?.[0]?.updateTime||j.commitTime;if(!t)throw new ClErr('EMPTY');return t}
const okSave=raw=>{try{const o=JSON.parse(raw);return o?.chars&&o.moves&&Object.keys(o.chars).length?o:null}catch{return null}};
/* 画面の動きのじゃまをしない時だけ、データを入れかえる */
const calm=()=>['title','map','home','grow','gacha','friend'].includes(mode)&&$('deal').hidden&&$('scenebtn').hidden&&$('get').hidden&&$('lvup').hidden&&(!!$('clbox')||$('daily').hidden&&!document.querySelector('dialog[open]'));
function take(o){const cur=store.get('tenohira3');if(cur&&!store.set('tenohira3_alt',cur))return false;const was=S;S=tidy(o,1);if(!save()){S=was;return false}$('coins').textContent=S.coins;first=null;if(mode!=='title')team();else $('tcarry').hidden=true;return true}
/* 選んでもらう時。閉じても、データはどちらも変わらない */
const pick=(c,other)=>new Promise(done=>{clAsk=true;const el=$('daily');el.hidden=false;el.setAttribute('aria-label','データを選ぶ');const cn=c?`<small>コインは${mergeSave(null,JSON.parse(JSON.stringify(S)),c).coins}枚になります</small>`:'';
  el.innerHTML=`<div class="panel grow carry" id="clbox"><h2>どのデータで遊びますか？</h2><p>${other?'このスマホには、別のアカウントで遊んだデータがあります。':'アカウントにも、このスマホにも、データがあります。'}</p>${c?`<section><h3>アカウントのデータ</h3>${sumUp(c)}</section>`:''}<section><h3>このスマホのデータ</h3>${sumUp(S)}</section>
  ${other?`<button class="main wide" id="cl1">${c?'アカウントのデータで遊ぶ':'新しく始める'}</button><button class="wide" id="cl2">${c?'両方を合わせる'+cn:'このスマホのデータを使う'}</button>`:`<button class="main wide" id="cl2">両方を合わせる（おすすめ）${cn}</button><button class="wide" id="cl1">アカウントのデータだけ使う</button>`}
  <p>${c?'合わせると、キャラや装備は全部のこり、レベルやステージは進んでいるほうになります。コインと育てるアイテムは、集めた数が多いほうの分だけのこります。':''}選ばなかったほうも、このスマホの中に1つ分だけ控えます。</p><button class="wide" id="cl0">ログインをやめる</button></div>`;
  const end=v=>{clAsk=false;done(v)};$('cl1').onclick=()=>{se('ok');end('cloud')};$('cl2').onclick=()=>{se('ok');end('merge')};$('cl0').onclick=()=>{se('back');end('stop')}});
/* ログアウトのあとに少し遊んでから、アカウントにもどる時 */
const pickOut=c=>new Promise(done=>{clAsk=true;const el=$('daily');el.hidden=false;el.setAttribute('aria-label','アカウントの続きへ');el.innerHTML=`<div class="panel grow carry" id="clbox"><h2>アカウントの続きから遊びますか？</h2><section><h3>アカウントのデータ</h3>${sumUp(c)}</section><section><h3>ログアウトのあとに遊んだデータ</h3>${sumUp(S)}</section><p>ログアウトのあとに遊んだ分は、アカウントのデータには足されません。</p><button class="main wide" id="cl1">アカウントのデータで遊ぶ</button><button class="wide" id="cl0">ログインをやめる</button></div>`;
  const end=v=>{clAsk=false;done(v)};$('cl1').onclick=()=>{se('ok');end('cloud')};$('cl0').onclick=()=>{se('back');end('stop')}});
async function clSync(show){if(!auth||clBusy)return clBusy;return clBusy=(async()=>{const me=auth;clState='run';clDraw();try{
   for(let n=0;n<4;n++){let m=jget('tenohira3_cl');const c=await pull();if(auth!==me)return;clRest=0;
    let co=null;if(c&&!(co=okSave(c.raw)))throw new ClErr('UNREADABLE');
    /* 前に送った分が届いていたのに、返事だけもらえなかった時 */
    if(m&&m.uid===me.uid&&c&&m.up!==c.up&&m.sent&&m.sent===c.raw){m={uid:me.uid,up:c.up,raw:m.sent};jset('tenohira3_cl',m)}
    /* ほかの機械で「削除」した時は、かってに作り直さない */
    if(!c&&m&&m.uid===me.uid&&m.up){jset('tenohira3_cl',{...m,up:''});logout();throw new ClErr('GONE')}
    if(!m||m.uid!==me.uid){const other=!!m&&m.uid!==me.uid,has=!!store.get('tenohira3')&&(LAST!==null);
      if(c&&store.get('tenohira3_tmp')){/* ログアウトのあとのデータ */if(!calm()){clWait=true;return}
        if(richness(S)>richness(newSave())){if(!$('clbox')){clWait=true;clState='ask';return}if(await pickOut(co)==='stop'){logout();clBox();clSay('ログインをやめました。このスマホのデータはそのままです。');return}clBox()}
        if(!take(co))throw new ClErr('STORE');store.set('tenohira3_bak',JSON.stringify(S));jdel('t3rk');jset('tenohira3_cl',{uid:me.uid,up:c.up,raw:JSON.stringify(S)});jdel('tenohira3_tmp');break}
      if(c&&!has){if(!calm()){clWait=true;return}if(!take(co))throw new ClErr('STORE');jset('tenohira3_cl',{uid:me.uid,up:c.up,raw:JSON.stringify(S)});break}
      if(c&&!other&&eqv(co,JSON.parse(JSON.stringify(S)))){jset('tenohira3_cl',{uid:me.uid,up:c.up,raw:JSON.stringify(S)});break}
      if(c||other){if(!$('clbox')){clWait=true;clState='ask';return}const v=await pick(co,other);if(v==='stop'){logout();clBox();clSay('ログインをやめました。このスマホのデータはそのままです。');return}
        clBox();const o=v==='merge'?(co?mergeSave(null,JSON.parse(JSON.stringify(S)),co):null):co||newSave();if(o&&!take(o))throw new ClErr('STORE')}
      m={uid:me.uid,up:c?c.up:'',raw:c?c.raw:''};jset('tenohira3_cl',m);jdel('tenohira3_tmp')}
    else if(c&&c.up!==m.up){/* ほかの機械で進んでいた */if(!calm()){clWait=true;return}const l=JSON.parse(JSON.stringify(S)),mine=JSON.stringify(S)===m.raw,o=mine?co:mergeSave(okSave(m.raw),l,co);if(!take(o))throw new ClErr('STORE');m={uid:me.uid,up:c.up,raw:mine?JSON.stringify(S):c.raw};jset('tenohira3_cl',m)}
    {const a=jget('t3ag');if(a?.v&&!(S.agr?.v>=a.v)){S.agr={v:a.v,t:a.t};save()}}
    clWait=false;const raw=JSON.stringify(S);if(c&&raw===m.raw&&c.up===m.up)break;
    if(!jset('tenohira3_cl',{...m,sent:raw}))throw new ClErr('STORE');
    try{const up=await push(raw,c?.up,c&&richness(co)>richness(S)+40?c.raw:null);if(auth!==me)return;jset('tenohira3_cl',{uid:me.uid,up,raw});break}
    catch(e){if(/FAILED_PRECONDITION|ALREADY_EXISTS|ABORTED/.test(e.code)&&n<3)continue;throw e}}
   clState='ok';clLast=Date.now();if(clNew&&$('clbox')){clNew=false;doneBox()}}
  catch(e){clState=e.code||'ERR';if(e.code===undefined)console.warn(e);if(e.st===429||e.code==='RESOURCE_EXHAUSTED')clRest=Date.now()+18e5;else clRest=Date.now()+6e4}
  finally{clBusy=null;clDraw()}})()}
/* 進んだ分を送る: 2分に1回まで。画面を閉じる時と、もどった時も */
const changed=()=>auth&&!clAsk&&JSON.stringify(S)!==jget('tenohira3_cl')?.raw;
setInterval(()=>{if(auth&&!clBusy&&!document.hidden&&Date.now()>clRest&&(clWait?calm()&&clState!=='ask':Date.now()-clLast>12e4&&mode!=='fight'&&changed()))clSync()},4000);
document.addEventListener('visibilitychange',()=>{if(!auth||clBusy||Date.now()<clRest)return;if(!document.hidden){if(Date.now()-clLast>6e4)clSync();return}if(changed())quick()});
/* 画面を閉じる時: 読みに行く時間がないので、前に合わせた形のままの時だけ書く(ちがっていたらサーバーがことわる) */
function quick(){const m=jget('tenohira3_cl'),me=auth;if(!m||m.uid!==me.uid||!m.up||!tok||tok.exp<Date.now())return;const raw=JSON.stringify(S),o=okSave(m.raw);if(!jset('tenohira3_cl',{...m,sent:raw}))return;clBusy=push(raw,m.up,o&&richness(o)>richness(S)+40?m.raw:null).then(up=>{if(auth===me){jset('tenohira3_cl',{uid:me.uid,up,raw});clState='ok';clLast=Date.now()}},()=>{}).finally(()=>{clBusy=null})}
function logout(){setTimeout(acMark);clNew=false;auth=null;tok=null;clState='';clWait=false;jdel('tenohira3_auth')}
/* ログアウト: アカウントに今のデータがあると読みに行って確かめてから、このスマホを最初からにする。確かめられない時は、何も変えない。
   tenohira3_tmp=ログアウトのあとに始めたデータの印。もう一度ログインした時は、合わせずにアカウントの続きへもどる(無料の10連やプレゼントがふえないように) */
async function leave(){const me=auth;clSay('アカウントに保存しています…');for(const b of $('clbox').querySelectorAll('button'))b.disabled=true;let ok=false;
  try{await clBusy;clRest=0;await clSync(true);const c=auth===me&&clState==='ok'?await pull():null,now=JSON.stringify(S);ok=auth===me&&!!c&&!!okSave(c.raw)&&eqv(JSON.parse(c.raw),JSON.parse(now))&&store.get('tenohira3')===now&&(store.set('tenohira3_out',now),true)}catch{}
  if(!ok){if(!$('clbox'))return;clBox();clSay('アカウントに保存できたか確かめられなかったので、ログアウトしていません。電波を確認して、もう一度ためしてください。');return}
  const was=S,old=store.get('tenohira3');S=newSave();const t=JSON.stringify(S);if(!store.set('tenohira3_tmp','1')||!store.set('tenohira3_bak',t)||!save()){S=was;if(store.set('tenohira3',old))LAST=old;store.set('tenohira3_bak',old);jdel('tenohira3_tmp');clBox();clSay('ログアウトできませんでした。データはそのままです。');return}
  logout();for(const k of['tenohira3_cl','tenohira3_alt','t3rk'])jdel(k);location.reload()}
/* 押しまちがえないように、何が起きるかを先に見せる */
function outBox(){const el=$('daily');el.setAttribute('aria-label','ログアウト');el.innerHTML=`<div class="panel grow carry" id="clbox"><h2>ログアウトしますか？</h2><section><h3>アカウントに保存するデータ</h3>${sumUp(S)}</section><p>今のデータをアカウントに保存してから、このスマホのゲームを最初の状態にもどします。</p><p>同じGoogleアカウントでログインすると、続きから遊べます。</p><p class="fmsg" role="status" id="clmsg"></p><button class="main wide" id="outgo">ログアウトする</button><button class="wide" id="outno">やめる</button></div>`;
  $('outno').onclick=()=>{se('back');clBox()};$('outgo').onclick=()=>{se('ok');leave()}}
async function wipe(){const me=auth,m=jget('tenohira3_cl');clSay('削除しています…');try{await clBusy;if(jget('t3rk')||rkOn())await rkQuit().catch(e=>{if(e.st!==403)throw e});await call(docUrl(),{method:'DELETE',headers:await head()}).catch(e=>{if(e.st!==404)throw e});const id=await idTok();let left=false;try{await post('https://identitytoolkit.googleapis.com/v1/accounts:delete?key='+CL.apiKey,{idToken:id})}catch(e){if(!/USER_NOT_FOUND/.test(e.code))left=true}
    if(left){if(m)jset('tenohira3_cl',{...m,up:''});logout();clBox();clSay('アカウントのゲームデータは削除しました。ログインの記録も消すには、もう一度ログインして、すぐに「削除」を押してください。');return}
    logout();jdel('tenohira3_cl');clBox();clSay('アカウントのデータを削除しました。このスマホのデータは残っているので、続きを遊べます。')}catch(e){if(auth!==me&&auth)return;clBox();clSay('削除できませんでした。電波を確認して、もう一度ためしてください。')}}
/* ---------- 画面 ---------- */
/* ログインが終わった時の画面。名前がまだなら、ここで決められる */
function doneBox(){const el=$('daily');el.hidden=false;el.setAttribute('aria-label','ログイン完了');el.innerHTML=`<div class="panel grow carry" id="cldone"><div class="ck"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><path d="M24 41l12 12 22-25"/></svg></div><h2>ログインが完了しました！</h2><p>このデータは、アカウントに保存されました。これからは自動で保存されます。</p><section>${sumUp(S)}</section><section><h3>ユーザーネーム</h3>${nickIn('nickin')}<small>${NICKNOTE}</small></section><button class="main wide" id="clok">続きを遊ぶ</button></div>`;se('join');$('clok').onclick=()=>{se('ok');if($('nickin').value.trim()!==(S.nick||''))setNick('nickin');acMark();el.hidden=true;el.innerHTML=''};acMark()}
const acMark=()=>{const b=$('ogoogle');if(b)b.innerHTML=`Google<small>${auth?'ログイン中':'ログインしていません'}</small>`};
const GLOGO='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const clSay=t=>{const e=$('clmsg');if(e)e.textContent=t};
const clWords=()=>({run:'アカウントと合わせています…',ok:'保存できています（'+new Date(clLast).toLocaleTimeString('ja-JP',{hour:'numeric',minute:'2-digit'})+'）',ask:'データを選んでください。',GONE:'アカウントのデータは削除されています。このスマホのデータは残っています。',RELOGIN:'ログインの期限が切れました。もう一度ログインしてください。',RESOURCE_EXHAUSTED:'今日はアカウントに保存できる量をこえました。このスマホの中には保存できています。',NET:'電波がとどいていません。このスマホの中には保存できています。',STORE:'このブラウザはデータを保存できない設定です。',UNREADABLE:'アカウントのデータを読めませんでした。上書きはしていません。このスマホの中には保存できています。'})[clState]||(clState?'アカウントに保存できませんでした。このスマホの中には保存できています。（'+String(clState).slice(0,30)+'）':'');
const clDraw=()=>{const e=$('clst');if(e)e.textContent=clWords()||(clWait?'区切りのいいところで合わせます。':'')};
function clBox(){const el=$('daily');el.setAttribute('aria-label','Googleログイン');el.hidden=false;const out=!auth,app=out&&inApp();
  el.innerHTML=`<div class="panel grow carry" id="clbox"><h2>${out?'Googleでログイン':'Googleアカウント'}</h2>${out?`<section><p>ログインすると、機種を変えても続きから遊べます。しなくても、今までどおり遊べます。今のデータは消えません。</p>${app?`<p><b>この画面の中では、Googleのログインが使えません。Safariで開いてください。</b>今のデータは、先に引きつぎコードをコピーしておくと移せます。</p><button class="wide" id="clcarry">引きつぎコードをコピーする</button><a class="gbtn" href="${HOME_URL}?openExternalBrowser=1">Safariで開く</a>`:`<button class="gbtn" id="clgo">${GLOGO}Google でログイン</button><ol class="stp"><li>上のボタンを押す</li><li>Googleのページで、使うアカウントを選ぶ</li><li>ゲームにもどって「ログインが完了しました」と出たら終わり</li></ol>`}</section>`
   :`<section><p class="lgin"><b>ログイン中</b>${S.nick?`<span>${esc(S.nick)}さん</span>`:''}</p><p id="clst" role="status"></p><p>ふだんは、遊んでいる間に自動で保存されます。機種を変える前など、すぐに保存したいときだけ押してください。</p><button class="wide" id="clnow">今すぐ保存する</button></section><section><p>2台で遊ぶときは、同じアカウントでログインすると、データが合わさります。</p><button class="wide" id="clout">ログアウト</button><button class="wide" id="cldel">アカウントのデータを削除</button></section>`}
   <p class="fmsg" role="status" id="clmsg"></p><p><button class="wide" id="clpv">集める情報と、消し方</button></p><button class="wide" id="clx">とじる</button></div>`;
  const on=(i,f)=>{if($(i))$(i).onclick=f};if(out)clSay(clWords());on('clx',()=>{se('back');el.hidden=true;el.innerHTML=''});on('clgo',()=>{se('ok');clSay('Googleのページへ移ります…');goLogin()});on('clcarry',()=>{se('tap');carryBox()});on('clnow',()=>{se('tap');clRest=0;clSync(true)});on('clpv',()=>{se('tap');pvBox()});on('clout',()=>{se('tap');outBox()});
  on('cldel',()=>{const b=$('cldel');if(b.dataset.sure){b.disabled=true;wipe()}else{b.dataset.sure=1;b.textContent='本当に削除する';clSay('アカウントに置いたデータと、ログインの記録を消します。元にもどせません。このスマホのデータは残ります。')}});clDraw()}
/* 説明のページは、ゲームから出ずに、この箱の中で見せる(ホーム画面のアプリには、ブラウザの「もどる」がないため) */
async function pvBox(){const el=$('daily');let h='';try{const t=await(await fetch('privacy.html')).text();h=new DOMParser().parseFromString(t,'text/html').querySelector('main').innerHTML}catch{location.href='privacy.html';return}
  if(el.hidden||!$('clbox'))return;el.innerHTML=`<div class="panel grow carry pv" id="clbox"><div class="pvs">${h}</div><button class="wide" id="pvx">もどる</button></div>`;for(const a of el.querySelectorAll('.pvs a'))if(a.classList.contains('back'))a.parentNode.remove();else{a.target='_blank';a.rel='noopener'}el.querySelector('.pvs').scrollTop=0;$('pvx').onclick=()=>{se('back');clBox()}}
new MutationObserver(()=>{if($('opt').open)acMark()}).observe($('opt'),{attributes:true,attributeFilter:['open']});
{const b=document.createElement('button');b.className='big wide';b.id='ogoogle';b.classList.add('two2');$('ocarry').before(b);b.onclick=()=>{se('tap');$('opt').close();clBox();if(auth&&Date.now()-clLast>3e4)clSync(true)};new MutationObserver(()=>{const g=$('cgl');if(g&&!g.firstChild&&!auth){g.innerHTML=`<p>Googleでログインしておくと、このデータがアカウントにも保存されます。</p><button class="gbtn">${GLOGO}Google でログイン</button>`;g.lastChild.onclick=()=>{se('tap');clBox()}}}).observe($('daily'),{childList:true});new MutationObserver(()=>{b.hidden=$('ocarry').hidden;acMark()}).observe($('ocarry'),{attributes:true,attributeFilter:['hidden']});
 $('tcarry').textContent='ログイン・引きつぎで続きから';$('tcarry').addEventListener('click',()=>{const g=document.createElement('button');g.className='gbtn';g.innerHTML=GLOGO+'Google でログイン';g.onclick=()=>{se('tap');clBox()};setTimeout(()=>{const p=$('daily').querySelector('.carry h2');if(p&&!auth)p.after(g)},120)});
 const st=document.createElement('style');st.textContent='#daily .panel.pv{display:flex;flex-direction:column;overflow:hidden}.pvs{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-right:4px;font-size:15px;line-height:1.75}.pvs a{color:#9fd0ff}.pvs h1{color:#ffe9ad;font-size:21px;margin:4px 0 8px}#daily .pvs h2{font:700 17px/1.5 var(--head);text-align:left;padding:0;margin:22px 0 4px;border-bottom:1px solid #c9a55a66}.pvs ul{padding-left:1.3em;margin:6px 0}.pv>#pvx{flex:none;margin-top:10px}.gbtn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;margin:8px 0;padding:0 12px;box-sizing:border-box;border:1px solid #747775!important;border-radius:4px!important;background:#fff!important;color:#1f1f1f!important;font:500 16px/1.2 Roboto,Arial,sans-serif!important;text-decoration:none;text-shadow:none!important;box-shadow:none!important;filter:none!important}#clbox a:not(.gbtn){color:#9fd0ff}';document.head.append(st)}
/* start() がデータを開いたあとで動かす */
/* ---------- 今日のランキング(GitHub版だけ。cloud.js の中に入る) ----------
   堕天使セラフィに勝った回数。日本時間の0時に新しくなる。のるのは「参加する」を押した人だけ。
   置き場所: rank/{年月日}/u/{uid}。n=名前 i=アイコン c=よく使うキャラ z=図鑑の数 e=これまでの勝利数 r=ランク w=今日の勝利数 t=その数になった時 q=送った印
   読む回数をへらすため、一覧は3分間使い回す。勝った数は、まず t3rk(このスマホの中)にためて、送れたら消す */
const RKN=50,rkDay=(d=0)=>new Date(Date.now()+324e5+d*864e5).toISOString().slice(0,10).replace(/-/g,''),RKB=`projects/${CL.projectId}/databases/(default)/documents`,RKU='https://firestore.googleapis.com/v1/'+RKB;
let rkCache=null,rkBusy=null,rkView=0;
const rkOn=()=>!!auth&&jget('t3rj')===auth.uid,rkMe=()=>{const d=rkDay(),o=jget('t3rk');return o&&o.d===d?o:{d,n:0,w:0,old:[...new Set([...(o?.old||[]),...(o?.w?[o.d]:[])])].slice(-9)}};
/* 名前に使えない言葉。のせる時と、見せる時の両方で見る */
const RKNG=/死ね|しね|シネ|殺す|ころす|コロス|きもい|キモイ|うざい|ウザイ|ちんこ|チンコ|まんこ|マンコ|ちんぽ|セックス|せっくす|おっぱい|レイプ|キチガイ|きちがい|池沼|ガイジ|ブス|fuck|shit|sex|porn|nigg|bitch|kill/i,rkName=s=>{s=String(s||'').normalize('NFKC').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g,'').trim().slice(0,8);return!s||RKNG.test(s)?'名無しの守り手':s};
/* 知らないキャラや、持っていない幻は、絵と名前を出さない */
const rkKnow=k=>{const b=String(k||'').replace('+',''),c=CHARS[b]||(b==='serad'?CHARS.sera:null);return c&&PICS[k]&&!(c.r===6&&!S.chars[b])},rkFace=k=>rkKnow(k)?avatar(k):`<span class="av q">？</span>`,rkCName=k=>!rkKnow(k)?'？？？':k==='serad'?CHARS.sera.alt.name:k.endsWith('+')?CHARS[k.slice(0,-1)].evo.name:CHARS[k].name;
const rkUse=()=>{const u=jget('t3use')||{},l=Object.keys(u).filter(k=>S.chars[k]).sort((a,b)=>u[b]-u[a]).slice(0,3);return(l.length?l:[S.sel]).map(lookOf)};
const rkCard=()=>({n:rkName(S.nick),i:myFace(),c:rkUse().join(','),z:Object.keys(S.chars).length,e:Math.min(1e5,S.ew||0),r:rankAt(S.rx).r}),rkSig=o=>[o.n,o.i,o.c,o.z,o.e,o.r||''].join('|');
const rkVal=v=>typeof v==='number'?{integerValue:String(v)}:{stringValue:v},rkRead=d=>{const f=d.fields||{},g=k=>f[k]?.integerValue!=null?+f[k].integerValue:f[k]?.stringValue??f[k]?.timestampValue;return{id:d.name.split('/').pop(),up:d.updateTime,...Object.fromEntries(['n','i','c','z','e','r','w','t','q'].map(k=>[k,g(k)]))}};
const rkGet=async(d=rkDay())=>{try{return rkRead(await call(`${RKU}/rank/${d}/u/${auth.uid}`,{headers:await head(),cache:'no-store'}))}catch(e){if(e.st===404)return null;throw e}};
/* ためた勝ちを送る。返事がとどかなかった時に2回数えないよう、印 q で見わける */
async function rkSend(force){if(!rkOn()||rkBusy)return rkBusy;return rkBusy=(async()=>{await 0;/* 送るものがない時も、rkBusy に入ったあとで消えるように */const me=auth;try{for(let k=0;k<3;k++){const m=rkMe();if(!m.n&&!(m.f?.k)&&!(force&&m.w))break;if(!m.f?.k&&m.n){m.f={k:Math.min(m.n,10),q:rand().slice(0,12)};m.n-=m.f.k;jset('t3rk',m)}
    const o=await rkGet();if(auth!==me||!rkOn())return;if(o&&m.f?.k&&o.q===m.f.q){const z=rkMe();z.w=o.w;z.f=null;jset('t3rk',z);rkCache=null;if(!z.n)break;continue}
    /* ほかのスマホで参加をやめていた時は、かってにもどさない */
    if(!o&&m.w){jset('t3rk',{d:m.d,n:0,w:0,old:m.old});jdel('t3rj');return}
    const c=rkCard(),add=m.f?.k||0,w=Math.min(500,(o?.w||0)+add);if(!w)break;if(o&&w===o.w&&rkSig(o)===rkSig(c)){m.w=w;m.f=null;jset('t3rk',m);break}
    const f={...c,w,q:add?m.f.q:o.q},up=!o||w!==o.w;try{await call(RKU+':commit',{method:'POST',headers:await head(),body:JSON.stringify({writes:[{update:{name:`${RKB}/rank/${m.d}/u/${me.uid}`,fields:Object.fromEntries(Object.entries(f).map(([a,b])=>[a,rkVal(b)]))},updateMask:{fieldPaths:Object.keys(f)},...(up?{updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}]}:{}),currentDocument:o?{updateTime:o.up}:{exists:false}}]})})}
    catch(e){if(/FAILED_PRECONDITION|ALREADY_EXISTS|ABORTED/.test(e.code))continue;throw e}
    const z=rkMe();if(z.d===m.d){z.w=w;z.f=null;jset('t3rk',z)}rkCache=null;if(z.old?.length)rkClean();if(!z.n)break}}
  finally{rkBusy=null}})()}
/* 前の日の自分の分を消す */
async function rkClean(){const m=rkMe();for(const d of[...(m.old||[])])try{await call(`${RKU}/rank/${d}/u/${auth.uid}`,{method:'DELETE',headers:await head()});const z=rkMe();z.old=(z.old||[]).filter(x=>x!==d);jset('t3rk',z)}catch{break}}
async function rkQuit(){const d=rkDay();await rkBusy?.catch?.(()=>{});await call(`${RKU}/rank/${d}/u/${auth.uid}`,{method:'DELETE',headers:await head()});await call(`${RKU}/quest/${auth.uid}`,{method:'DELETE',headers:await head()});await rkClean();jdel('t3qk');qkCache=null;jdel('t3rj');jset('t3rk',{d,n:0,w:0,old:rkMe().old});rkCache=null}
/* 勝った時に game.html から呼ばれる。参加していない日も、今日の分だけスマホの中で数えておく */
window.rankWin=()=>{if(!window.rankBox)return null;const m=rkMe();m.n=Math.min(200,m.n+1);jset('t3rk',m);if(!rkOn())return null;setTimeout(()=>rkSend().catch(()=>{}),1500);return m.w+m.n+(m.f?.k||0)};
setInterval(()=>{if(!document.hidden&&rkOn()&&!rkBusy&&mode!=='fight'){const m=rkMe();if(m.n||m.f?.k)rkSend().catch(()=>{})}},6e4);
async function rkLoad(){if(rkCache&&rkCache.d===rkDay()&&rkCache.u===auth.uid&&Date.now()-rkCache.at<18e4)return rkCache;const d=rkDay(),H=await head(),J=b=>({method:'POST',headers:H,cache:'no-store',body:JSON.stringify(b)});
  const l=(await call(`${RKU}/rank/${d}:runQuery`,J({structuredQuery:{from:[{collectionId:'u'}],orderBy:[{field:{fieldPath:'w'},direction:'DESCENDING'}],limit:RKN}}))).filter(x=>x.document).map(x=>rkRead(x.document)).sort((a,b)=>b.w-a.w||String(a.t).localeCompare(String(b.t)));
  let my=l.findIndex(x=>x.id===auth.uid)+1,mine=l[my-1]||null;const m=rkMe();if(!my&&m.w){mine={...rkCard(),w:m.w,id:auth.uid};const r=await call(`${RKU}/rank/${d}:runAggregationQuery`,J({structuredAggregationQuery:{structuredQuery:{from:[{collectionId:'u'}],where:{fieldFilter:{field:{fieldPath:'w'},op:'GREATER_THAN',value:rkVal(m.w)}}},aggregations:[{alias:'n',count:{}}]}})).catch(()=>null);my=r?1+ +(r[0]?.result?.aggregateFields?.n?.integerValue||0):0}
  return rkCache={d,u:auth.uid,at:Date.now(),l,my,mine}}
/* ---------- 冒険の進みのランキング ----------
   置き場所: quest/{uid}。a=第1章のステージ(周回も続きの番号) b=第2章からのステージ p=進んだ数の合計 t=そこに着いた時。毎日0にはもどらない */
let qkCache=null,qkBusy=0,qkWait=0;const qkNow=()=>{const a=Math.min(9999,S.stage),b=open2(S)?Math.min(999,S.stage2||1):0;return{a,b,p:a-1+(b?b-1:0)}},qkRead=d=>{const o=rkRead(d),f=d.fields||{};for(const k of['a','b','p'])o[k]=+(f[k]?.integerValue||0);return o};
const qkOne=a=>`第1章 ${lapAt(a)+1}周目 ステージ${a}`,qkTwo=b=>{const end=at2(WORLDS2.length),q=CH2+b;return q>end?`第${chapAt(end)}章 クリア`:`第${chapAt(q)}章 ステージ${numOf(q)}`};
async function qkSend(){if(!rkOn()||qkBusy||Date.now()<qkWait)return;const me=auth,g=qkNow();if(!g.p)return;const c=rkCard();delete c.e;const sg=rkSig({...c,e:g.p}),k=jget('t3qk'),mine=k?.u===me.uid;if(mine&&k.s===sg)return;qkBusy=1;try{let o=null;try{o=qkRead(await call(`${RKU}/quest/${me.uid}`,{headers:await head(),cache:'no-store'}))}catch(e){if(e.st!==404)throw e}
    if(auth!==me||!rkOn())return;/* ほかのスマホで参加をやめていた */if(!o&&mine){jdel('t3qk');jdel('t3rj');return}
    const ahead=o&&o.p>=g.p,f={...c,...(ahead?{a:o.a,b:o.b,p:o.p}:g)};await call(RKU+':commit',{method:'POST',headers:await head(),body:JSON.stringify({writes:[{update:{name:`${RKB}/quest/${me.uid}`,fields:Object.fromEntries(Object.entries(f).map(([a,b])=>[a,rkVal(b)]))},updateMask:{fieldPaths:Object.keys(f)},...(ahead?{}:{updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}]}),currentDocument:o?{updateTime:o.up}:{exists:false}}]})});jset('t3qk',{u:me.uid,s:sg});qkCache=null}
  catch(e){qkWait=Date.now()+3e5;throw e}finally{qkBusy=0}}
setInterval(()=>{if(!document.hidden&&rkOn()&&mode!=='fight')qkSend().catch(()=>{})},9e4);
async function qkLoad(){if(qkCache&&qkCache.u===auth.uid&&Date.now()-qkCache.at<18e4)return qkCache;const H=await head(),J=b=>({method:'POST',headers:H,cache:'no-store',body:JSON.stringify(b)});
  const l=(await call(`${RKU}:runQuery`,J({structuredQuery:{from:[{collectionId:'quest'}],orderBy:[{field:{fieldPath:'p'},direction:'DESCENDING'}],limit:RKN}}))).filter(x=>x.document).map(x=>qkRead(x.document)).sort((a,b)=>b.p-a.p||String(a.t).localeCompare(String(b.t)));
  let my=l.findIndex(x=>x.id===auth.uid)+1,mine=l[my-1]||null;const g=qkNow();if(!my&&rkOn()&&jget('t3qk')?.u===auth.uid){mine={...rkCard(),...g,id:auth.uid};const r=await call(`${RKU}:runAggregationQuery`,J({structuredAggregationQuery:{structuredQuery:{from:[{collectionId:'quest'}],where:{fieldFilter:{field:{fieldPath:'p'},op:'GREATER_THAN',value:rkVal(g.p)}}},aggregations:[{alias:'n',count:{}}]}})).catch(()=>null);my=r?1+ +(r[0]?.result?.aggregateFields?.n?.integerValue||0):0}
  return qkCache={u:auth.uid,at:Date.now(),l,my,mine}}
const rkErr=e=>e.st===403||e.code==='PERMISSION_DENIED'?'ランキングを開けませんでした。スマホの時計が合っているか確認して、少し待ってからためしてください。':e.st===429||e.code==='RESOURCE_EXHAUSTED'?'今日は見られる回数をこえました。明日になると、また見られます。勝った回数は数えています。':e.code==='RELOGIN'?'ログインの期限が切れました。もう一度ログインしてください。':'電波がとどいていません。もう一度ためしてください。';
const CRN=c=>`<svg viewBox="0 0 32 26" aria-hidden="true"><path d="M3 22L1 6l8 6 7-11 7 11 8-6-2 16z" fill="${c}" stroke="#1a1006" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 22h24v3H4z" fill="${c}" stroke="#1a1006" stroke-width="1.4"/></svg>`,RKC=['#ffd45e','#d5deea','#d99860'];
const rkRow=(o,p,me,i=-1)=>`<button class="rkr${p&&p<4?' t'+p:''}${me?' me':''}" data-i="${i}"><span class="rkp">${p&&p<4?CRN(RKC[p-1]):''}<b>${p||'―'}</b></span>${rkFace(o.i)}<span class="rkn">${esc(rkName(o.n))}${me?'<i>自分</i>':''}</span>${o.p!=null?`<span class="rkw qk"><b>${o.b?qkTwo(o.b):qkOne(o.a)}</b>${o.b?qkOne(o.a):''}</span>`:`<span class="rkw"><b>${o.w|0}</b>勝</span>`}</button>`;
/* w=クリスマス(今日の勝ち) q=冒険の進み。イベントの間だけ2つ */
let rkTab='';
async function rankBox(t){const ev=eventOn();if(typeof t==='string')rkTab=t;if(!rkTab||!ev)rkTab=ev&&!t?'w':'q';const Q=rkTab==='q',el=$('daily'),v=++rkView,top=`<div class="rkh"><h2>ランキング</h2>${ev?`<div class="tabs rktb" role="tablist"><button role="tab" data-t="q" aria-selected="${Q}">冒険</button><button role="tab" data-t="w" aria-selected="${!Q}">クリスマス</button></div>`:''}<p>${Q?'どこまで進んでいるかの順です。第1章は、周回した分も入ります。':`${+rkDay().slice(4,6)}月${+rkDay().slice(6)}日に、堕天使セラフィに勝った回数。0時に新しくなります。`}</p></div>`,shut=()=>{rkView++;el.hidden=true;el.innerHTML=''},put=(b,f='')=>{el.innerHTML=`<div class="panel rkb" id="rkbox">${top}<div class="rkl">${b}</div>${f}<button class="wide" id="rkx">とじる</button></div>`;$('rkx').onclick=()=>{se('back');shut()};el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(b.dataset.t===rkTab)return;se('tap');rankBox(b.dataset.t)})};el.hidden=false;el.setAttribute('aria-label','ランキング');
  if(!auth){put('<p class="rkm">ランキングは、Googleでログインした人だけが見られます。ログインしても、「参加する」を押すまでは、のりません。</p>',`<button class="gbtn" id="rklg">${GLOGO}Google でログイン</button>`);$('rklg').onclick=()=>{se('tap');clBox()};return}
  put('<p class="rkm">読みこんでいます…</p>');const live=()=>v===rkView&&!el.hidden&&$('rkbox');try{if(rkOn())await(Q?qkSend():rkSend(true))}catch(e){if(live()&&e.code==='RELOGIN'){put(`<p class="rkm">${rkErr(e)}</p>`);return}}
  let r;try{r=await(Q?qkLoad():rkLoad())}catch(e){if(live())put(`<p class="rkm">${rkErr(e)}</p>`,'');return}if(!live())return;const on=rkOn(),m=rkMe(),wait=m.n+(m.f?.k||0);
  put(r.l.length?r.l.map((o,i)=>rkRow(o,i+1,o.id===auth.uid,i)).join(''):`<p class="rkm">${Q?'':'今日は、'}まだだれもいません。一番のりになれます。</p>`,on?`<div class="rkmy">${r.mine?rkRow(r.mine,r.my,1):`<p>${!Q&&wait?`今日の${wait}勝を送っています。少しあとで開くと、のります。`:Q?qkNow().p?'参加しています。今の進みは、少しあとで開くとのります。':'参加しています。ステージ1に勝つと、のります。':'参加しています。堕天使セラフィに勝つと、のります。'}</p>`}<button class="rkq" id="rkq">参加をやめる</button></div>`:`<div class="rkmy"><p>参加すると、ユーザーネーム、アイコン、よく使うキャラ、図鑑の数、勝った回数、冒険の進みが、ほかの人にも見えます。Googleの名前やメールアドレスは出ません。</p><button class="main wide" id="rkj">参加する</button></div>`);
  if(on)$('rkq').onclick=async()=>{const b=$('rkq');if(!b.dataset.s){b.dataset.s=1;b.textContent='本当にやめる（どちらのランキングからも消えます）';se('tap');return}b.disabled=true;try{await rkQuit();if(live())rankBox()}catch(e){if(live()){b.disabled=false;b.textContent=rkErr(e)}}};
  else $('rkj').onclick=()=>{se('ok');if(!S.nick||RKNG.test(S.nick)){rkNick();return}jset('t3rj',auth.uid);rkCache=null;rankBox()};
  el.querySelectorAll('.rkr').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,o=i<0?r.mine:r.l[i],p=i<0?r.my:i+1;se('tap');rkProf(o,p)})}
function rkNick(){const el=$('daily');rkView++;el.innerHTML=`<div class="panel rkb" id="rkbox"><h2>ユーザーネームを決める</h2><p class="rkm">ランキングで、ほかの人に見える名前です。本名は書かないでください。</p>${nickIn('rknick')}<p class="fmsg" role="status" id="rkmsg"></p><button class="main wide" id="rkok">この名前で参加する</button><button class="wide" id="rkx">もどる</button></div>`;$('rkx').onclick=()=>{se('back');rankBox()};
  $('rkok').onclick=()=>{const n=$('rknick').value.trim();if(!n||RKNG.test(n)){se('no');$('rkmsg').textContent=n?'この名前は使えません。ほかの名前にしてください。':'名前を入れてください。';return}setNick('rknick');meMark();se('ok');jset('t3rj',auth.uid);rkCache=null;rankBox()}}
/* プロフィール */
function rkProf(o,p){const el=$('daily'),c=String(o.c||'').split(',').filter(Boolean).slice(0,3),all=Object.keys(CHARS).length;rkView++;el.innerHTML=`<div class="panel rkb rkf" id="rkbox"><div class="rkt">${rkFace(o.i)}<h2>${esc(rkName(o.n))}</h2><p>${o.p!=null?`${p?`<b>${p}</b>位`:''}`:`${p?`今日 <b>${p}</b>位`:''}　<b>${o.w|0}</b>勝`}</p></div><ul class="rks">${o.r?`<li><span>ランク</span><b>${o.r|0}</b></li>`:''}<li><span>図鑑</span><b>${Math.min(all,o.z|0)}<i>/${all}</i></b></li>${o.p!=null?`<li class="qk"><span>第1章</span><b>${qkOne(o.a).slice(4)}</b></li>${o.b?`<li class="qk"><span>いちばん先</span><b>${qkTwo(o.b)}</b></li>`:''}`:`<li><span>セラフィに勝った合計</span><b>${o.e|0}<i>回</i></b></li>`}</ul><h3>よく使うキャラ</h3><div class="rkc">${c.map(k=>`<figure>${rkKnow(k)?`<img alt="" src="${PICS[k]}">`:'<span class="q">？</span>'}<figcaption>${rkCName(k)}</figcaption></figure>`).join('')}</div><button class="wide" id="rkx">ランキングにもどる</button></div>`;$('rkx').onclick=()=>{se('back');rankBox()}}
/* はるさんがFirebaseにルールを貼るまでは出さない。準備ができたら true にする */
/* RKLIVE は agree.js */if(RKLIVE)window.rankBox=rankBox;
/*cl-test*/return()=>setTimeout(()=>{if(store.get('tenohira3_lr'))backFromLogin();else if(auth)clSync()},600);})();
const hot=window.claude?.hot;hot?.snapshot?.(()=>mode==='fight'&&!busy&&!vs&&!bout?{P,F,pair,mateId,field,st:stNow}:{});
hot?.ready?hot.ready(start):start(hot?.data);clStart();/* ---------- 新しい版への自動更新(GitHub版だけ) ----------
   もどってきた時と、遊んでいる間の10分ごとに ver.json を見る。新しければ、マップなど、とちゅうでない場面で保存してから読みこみ直す。
   先に新しい index.html を取り直し、中の印が ver.json と同じだと確かめてから動くので、古いまま何度もくり返すことはない。同じ版への更新は2回まで */
{let next='',last=Date.now(),busy=false,q=0;const URL0=location.origin+location.pathname+location.search;
const tries=v=>{try{const o=JSON.parse(store.get('t3up')||'null');return o?.v===v?o.n:0}catch{return 0}};
const look=async()=>{if(busy||!window.GV||document.hidden)return;busy=true;last=Date.now();try{const r=await fetch('ver.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.json()).v;if(!/^[0-9a-f]{8}$/.test(v)||v===window.GV||tries(v)>=2)return;
  const h=await(await fetch(URL0,{cache:'reload'})).text();if(h.includes(`GV='${v}'`))next=v}catch{}finally{busy=false}};
/* 何もしていない場面か。戦い、ガシャ、進化、会話、窓を開いている時、文字を打っている時は待つ */
const idle=()=>['title','map','home'].includes(mode)&&!walking&&!document.hidden&&$('daily').hidden&&$('deal').hidden&&$('scenebtn').hidden&&$('get').hidden&&$('lvup').hidden&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'');
setInterval(()=>{if(!next){if(Date.now()-last>6e5)look();return}q=idle()?q+1:0;if(q<3)return;if(LAST!==null&&(sync(),!save())){next='';return}
  const v=next;next='';if(!store.set('t3up',JSON.stringify({v,n:tries(v)+1})))return;const d=document.createElement('div');d.id='upd';d.setAttribute('role','status');d.innerHTML='<p><b>新しくなりました</b><span>データを保存して、読みこみ直します…</span></p>';document.body.append(d);setTimeout(()=>location.reload(),1600)},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-last>3e4)look()});addEventListener('pageshow',e=>{if(e.persisted)look()});setTimeout(look,8000);
const s=document.createElement('style');s.textContent='#upd{position:fixed;inset:0;z-index:20;display:grid;place-items:center;background:#060a1ad9}#upd p{margin:0;padding:22px 26px;text-align:center;border:1.5px solid #f3d68c;background:linear-gradient(#1a2656,#0c1433);color:#fff}#upd b{display:block;font:800 22px/1.4 var(--head);color:#ffefb8}#upd span{font:500 14px/1.7 var(--text)}';document.head.append(s)}

}}
