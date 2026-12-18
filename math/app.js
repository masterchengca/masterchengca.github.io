/* 一年级数学互动乐园 · 独立静态版
   纯前端，无构建，无外部请求。星星存 localStorage。 */
'use strict';
const $ = s => document.querySelector(s);
const KEY = 'mathStarsV1';
function loadStars(){ try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch(e){ return {}; } }
function saveStars(s){ try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} }
let stars = loadStars();
function totalStars(){ return Object.values(stars).reduce((a,b)=>a+(b||0),0); }
function starText(n){ return '★'.repeat(n||0) + '☆'.repeat(3-(n||0)); }
function speak(t){
  try {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(t));
    u.lang = 'zh-CN'; u.rate = 0.9;
    speechSynthesis.speak(u);
  } catch(e){ /* 没有语音时静默失败 */ }
}
function rnd(n){ return Math.floor(Math.random()*n); }
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function pick(a){ return a[rnd(a.length)]; }
function sample(a,n){ return shuffle(a).slice(0,n); }

const UNITS = [
  { n:1, title:'第一单元 · 准备课（课本 P2–P8）', desc:'数一数 / 比多少 · 对应 PDF 第 7–13 页', games:[
    {id:'tap-count', page:'课本 P2–P5 (PDF P7–10)', t:'点一点 · 数一数', d:'一个一个点，数出有几个',
     bookTip:'先翻开纸质课本第 2–5 页《美丽的校园》，让孩子用手指点着书上的国旗、单杠、葵花，点一个数一个；再到屏幕上点一点闯关。'},
    {id:'count-quiz', page:'课本 P4–P5 (PDF P9–10)', t:'数一数 · 选一选', d:'数完选出正确的数字',
     bookTip:'对照课本第 4–5 页底部的 1~10 数字与图片，让孩子找一找书上“几只小鸟对应数字几”。'},
    {id:'compare', page:'课本 P6–P7 (PDF P11–12)', t:'比多少', d:'谁多？谁少？还是一样多？',
     bookTip:'翻开课本第 6 页《小兔盖房》，让孩子用铅笔顺着书上的虚线把“1只小兔对1块砖、1只小猪对1根木头”连起来，看看谁没有朋友、谁多谁少。'},
    {id:'feed', page:'课本 P7 (PDF P12)', t:'喂小兔子（同样多）', d:'按要求喂胡萝卜，喂错能拿回',
     bookTip:'对应课本第 7 页“做一做”：小兔和胡萝卜同样多。让孩子先在书上指一指，再在屏幕上亲手喂小兔子。'},
    {id:'match', page:'课本 P8 (PDF P13)', t:'连一连 · 找朋友', d:'数字和数量配对',
     bookTip:'玩完这个游戏后，请孩子翻开纸质课本第 8 页《练习一》，用铅笔完成书上的“连一连”和“在多的后面画√”。'} ]},
  { n:2, title:'第二单元 · 位置（课本 P9–P13）', desc:'上、下、前、后、左、右 · 对应 PDF 第 14–18 页', games:[
    {id:'who-where', page:'课本 P9 (PDF P14)', t:'谁在哪里（上下前后）', d:'书架分上下，排队分前后',
     bookTip:'翻开课本第 9 页《南京长江大桥》，带孩子指着书上的火车、汽车、轮船，用“谁在谁的上面/下面/前面/后面”说一句话，并用铅笔填好书上的空。'},
    {id:'place-it', page:'课本 P9 & P12 (PDF P14,17)', t:'摆一摆（听口令放位置）', d:'听口令，把星星放到九宫格',
     bookTip:'对应课本第 9 页底部的“做一做（把铅笔盒放在桌子的上面…）”以及第 12 页第 4、5 题的剪贴画练习。'},
    {id:'left-right', page:'课本 P10–P11 (PDF P15–16)', t:'左右大挑战', d:'以自己为中心，分清左右',
     bookTip:'翻开课本第 10 页，先陪孩子做一遍书上的动作：“摸摸你的左耳、拍拍你的右肩、抬抬你的左腿”，再做屏幕上的左右挑战！'},
    {id:'walk', page:'课本 P13 (PDF P18)', t:'听口令 · 走一走', d:'用方向键送小兔子吃胡萝卜',
     bookTip:'完全对应纸质课本第 13 页第 6 题方格图！在屏幕上送完小兔子后，让孩子用手指在纸质书第 13 页的方格上画路线。'} ]},
  { n:3, title:'第三单元 · 5以内数的认识和加减法（课本 P14–P33）', desc:'1~5、比大小、第几、分与合、加减法、0 · 对应 PDF 第 19–38 页', games:[
    {id:'num15', page:'课本 P14–P16 (PDF P19–21)', t:'认识 1~5', d:'数草莓选数字，看数字找一组',
     bookTip:'翻开课本第 14–15 页《农家小院》，找一找书里的 1只小狗、2只鹅、3只小鸟、4只小鸡、5个南瓜，并在第 16 页描红写一写 1~5。'},
    {id:'size', page:'课本 P17 (PDF P22)', t:'比大小（＞ ＜ ＝）', d:'开口朝大数，尖尖朝小数',
     bookTip:'翻开课本第 17 页《小猴分水果》，教孩子儿歌：“大嘴巴朝大数，尖尖角朝小数”，做完屏幕闯关后在书第 17 页底部填“＞ ＜ ＝”。'},
    {id:'ordinal', page:'课本 P20 & P23 (PDF P25,28)', t:'第几（排队问题）', d:'小动物排队，问第几个',
     bookTip:'翻开课本第 20 页《排队买票》填好第几名；特别推荐翻到第 23 页第 1 题，用铅笔在书上对比完成“把左边的 4 只小鸟圈起来”和“给从左数第 4 只涂色”！'},
    {id:'hand-split', page:'课本 P21–P22 (PDF P26–27)', demo:true, t:'🌻 向日葵分一分（课本同款）', d:'亲手把4朵花/5个玉米分进两个筐，同步填课本',
     bookTip:'【重点示范】请翻开纸质课本第 21 页《4的分与合》和第 22 页《5的分与合》！在屏幕上亲手把向日葵和玉米分进两个筐，看懂分合式后，用铅笔把课本 P21–22 的方框填上。'},
    {id:'split', page:'课本 P21–P22 (PDF P26–27)', t:'分与合 · 猜一猜', d:'4 朵花 / 5 朵花藏起一部分',
     bookTip:'对应课本第 21 页“做一做”的“猜一猜（共有 3 个，左手 1 个，右手藏几个）”。可以和孩子用棋子先玩两局再答题。'},
    {id:'add', page:'课本 P24–P25 (PDF P29–30)', t:'加法乐园', d:'两组合起来，一共几个',
     bookTip:'翻开课本第 24–25 页，指着小丑合起气球、3只松鼠又跑来2只松鼠的图，让孩子讲出“把两部分合起来用加法”，再完成书上做一做。'},
    {id:'sub', page:'课本 P26–P27 (PDF P31–32)', t:'减法乐园', d:'飞走了几个，还剩几个',
     bookTip:'翻开课本第 26–27 页，看气球飞走、松鼠跑走的图，理解“从总数里去掉一部分用减法”，并在书第 27 页用铅笔划掉圆圈算减法。'},
    {id:'zero', page:'课本 P30–P31 (PDF P35–36)', t:'认识 0', d:'空盘子、全飞走了，就是 0',
     bookTip:'翻开课本第 30 页看《小猴吃桃》（2个桃→1个桃→0个桃）和《青蛙跳水》（4-4=0），理解“0表示一个也没有”。'} ]},
  { n:4, title:'第四单元 · 认识图形（一）（课本 P34–P38）', desc:'长方体、正方体、圆柱、球 · 对应 PDF 第 39–43 页', games:[
    {id:'shapes', page:'课本 P34 (PDF P39)', t:'认图形', d:'纸箱、骰子、罐头、皮球像谁',
     bookTip:'翻开课本第 34 页，找一找家里的牙膏盒、魔方、水杯、皮球，和书上的长方体、正方体、圆柱、球对号入座。'},
    {id:'roll-stand', page:'课本 P35–P36 (PDF P40–41)', t:'能滚还是能站', d:'哪个能滚？哪个能站稳？',
     bookTip:'翻开课本第 36 页《看谁搭得又稳又高》，问问孩子：“球容易滚走，书上的小朋友是用哪 3 块积木垫在下面把球放稳的？”'},
    {id:'say-take', page:'课本 P35 (PDF P40)', t:'我说你拿', d:'听谜语，拿出对应的图形',
     bookTip:'对应课本第 35 页“做一做”的蒙眼摸图形游戏！'},
    {id:'count-shapes', page:'课本 P37–P38 (PDF P42–43)', t:'数一数图形', d:'一堆图形里，有几个圆柱',
     bookTip:'玩完后翻开课本第 37 页第 2 题、第 38 页第 6 题，教孩子每数一个图形就在纸质书上做一个小记号（打点或打勾），不重不漏。'},
    {id:'pattern', page:'课本 P38 (PDF P43)', t:'找规律', d:'接下来应该摆什么',
     bookTip:'对应纸质课本第 38 页第 8 题“接下来应该摆什么？圈出正确答案”。做完屏幕游戏后去书上圈一圈！'} ]},
  { n:5, title:'第五单元重难点示范 · 6~10看图列式（课本 P46–P47）', desc:'大括号 { 与问号 ？ 三步解题法 · 对应 PDF 第 51–52 页', games:[
    {id:'brace-story', page:'课本 P46–P47 (PDF P51–52)', demo:true, t:'🐰 大括号与问号 · 看图列式', d:'先想求总数还是求部分，再选算式（课本 P46 小兔 / P47 青蛙同款）',
     bookTip:'【全册核心示范】请翻开纸质课本第 46 页（小兔采蘑菇）和第 47 页（青蛙跳荷叶）！记住口诀：“问号在大括号尖尖下，求一共用加法；问号在上面小耳朵，求部分用总数减！”'} ]},
];
const GAME_MAP = {};
UNITS.forEach(u=>u.games.forEach(g=>{ GAME_MAP[g.id]={...g, unit:u.n}; }));
const MAX_STARS = Object.keys(GAME_MAP).length * 3;

function renderHome(){
  $('#gameView').classList.add('hidden');
  $('#home').classList.remove('hidden');
  $('#totalStars').textContent = totalStars();
  const ms = $('#maxStars'); if(ms) ms.textContent = MAX_STARS;
  $('#home').innerHTML = UNITS.map(u=>`
    <section class="unit"><h2>${u.title}</h2><p>${u.desc}</p>
    <div class="games">${u.games.map(g=>`
      <button class="game-btn ${g.demo?'demo-highlight':''}" type="button" data-game="${g.id}">
        <div><span class="page-badge">📖 ${g.page}</span>${g.demo?'<span class="demo-badge">✨ 课本联动示范</span>':''}</div>
        ${g.t}<br><span class="stars">${starText(stars[g.id])}</span><small>${g.d}</small>
      </button>`).join('')}
    </div></section>`).join('');
  document.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>startGame(b.dataset.game)));
}
$('#resetBtn').addEventListener('click',()=>{
  if(confirm(`要把 ${MAX_STARS} 颗星全部清空重来吗？`)){ stars={}; saveStars(stars); renderHome(); }
});
$('#backBtn').addEventListener('click',()=>{ try{speechSynthesis.cancel();}catch(e){} renderHome(); });

/* ---- 游戏引擎 ---- */
let cur=null; // {id, q:0, good:0, first:true, question, speakText}
function startGame(id){
  cur={id, q:0, good:0, first:true};
  $('#home').classList.add('hidden');
  $('#gameView').classList.remove('hidden');
  $('#result').classList.add('hidden');
  const g = GAME_MAP[id];
  $('#gameTitle').textContent = g.t;
  const bg = $('#bookGuide');
  if(bg){
    bg.innerHTML = `<div class="book-guide-head">
      <span>📖 请翻开纸质教材：${g.page}</span>
      <button class="btn small secondary" type="button" id="speakGuideBtn" style="min-height:36px;padding:4px 12px;font-size:15px">🔊 读伴学提示</button>
    </div>
    <p class="book-guide-tip">✏️ <strong>纸质书配合方法</strong>：${g.bookTip}</p>`;
    const sgb = $('#speakGuideBtn');
    if(sgb) sgb.addEventListener('click', ()=>speak('请翻开'+g.page.split('(')[0]+'。'+g.bookTip));
  }
  showQuestion();
}
function setQ(text, speakText){
  $('#qText').textContent=text;
  $('#feedback').textContent=''; $('#feedback').className='feedback';
  $('#nextBtn').classList.add('hidden');
  $('#qLabel').textContent='第 '+(cur.q+1)+' / 5 题';
  $('#goodCount').textContent=cur.good;
  $('#progFill').style.width=((cur.q)/5*100)+'%';
  cur.speakText=speakText||text;
  $('#extra').innerHTML='';
}
function ok(msg){
  if(cur.first) cur.good++;
  const f=$('#feedback'); f.textContent=msg||'答对啦！真棒！🎉'; f.className='feedback good';
  $('#nextBtn').classList.remove('hidden');
  $('#progFill').style.width=((cur.q+1)/5*100)+'%';
}
function bad(msg){
  cur.first=false;
  const f=$('#feedback'); f.textContent=msg||'再想一想，你可以的！'; f.className='feedback bad';
}
$('#nextBtn').addEventListener('click',()=>{
  cur.q++;
  if(cur.q>=5) finishGame(); else showQuestion();
});
$('#speakBtn').addEventListener('click',()=>{ if(cur) speak(cur.speakText); });
function finishGame(){
  const g=cur.good, s = g>=5?3 : g===4?2 : g===3?1 : 0;
  if(s>(stars[cur.id]||0)){ stars[cur.id]=s; saveStars(stars); }
  $('#totalStars').textContent=totalStars();
  $('#scene').innerHTML=''; $('#answers').innerHTML='';
  setQ('完成啦！', '完成啦');
  const gameInfo = GAME_MAP[cur.id];
  const r=$('#result'); r.classList.remove('hidden');
  r.innerHTML=`<div class="big">${s>=2?'🏆':'🌟'}</div>
    <p style="font-size:26px;font-weight:bold">这次答对 ${g} / 5 题<br>拿到 ${s} 颗星 ${'★'.repeat(s)}${'☆'.repeat(3-s)}</p>
    <p style="color:var(--muted)">这个游戏最好成绩：${starText(stars[cur.id])}</p>
    <p style="background:#FFF9EC;border:2px solid #F0D9B5;border-radius:14px;padding:10px 14px;font-size:17px;color:#2B2118;max-width:520px;margin:12px auto">
      ✏️ <strong>纸质课本打卡提醒</strong>：现在可以在纸质书 <strong>${gameInfo.page}</strong> 上完成对应的填空或画颗小星星啦！
    </p>
    <button class="btn" type="button" id="againBtn">再玩一次</button>
    <button class="btn secondary" type="button" id="homeBtn">回首页</button>`;
  $('#againBtn').addEventListener('click',()=>startGame(cur.id));
  $('#homeBtn').addEventListener('click',renderHome);
}
function mcq(options, correctIndex){
  // options: [{label, sub}] ; correctIndex in options
  const box=$('#answers'); box.innerHTML='';
  options.forEach((o,i)=>{
    const b=document.createElement('button');
    b.type='button'; b.className='answer';
    b.innerHTML=o.label+(o.sub?`<small>${o.sub}</small>`:'');
    b.addEventListener('click',()=>{
      if(b.disabled) return;
      if(i===correctIndex){ b.classList.add('correct'); [...box.children].forEach(x=>x.disabled=true); ok(); }
      else { b.classList.add('wrong'); b.disabled=true; bad(); }
    });
    box.appendChild(b);
  });
}
function numOptions(correct, pool){
  const opts=[correct];
  while(opts.length<3){ const v=pick(pool); if(!opts.includes(v)) opts.push(v); }
  return shuffle(opts);
}

/* ---- 各游戏出题 ---- */
function showQuestion(){
  cur.first=true;
  const id=cur.id;
  $('#scene').innerHTML=''; $('#answers').innerHTML='';
  if(id==='tap-count') return gameTapCount();
  if(id==='count-quiz') return gameCountQuiz();
  if(id==='compare') return gameCompare();
  if(id==='feed') return gameFeed();
  if(id==='match') return gameMatch();
  if(id==='who-where') return gameWhoWhere();
  if(id==='place-it') return gamePlaceIt();
  if(id==='left-right') return gameLeftRight();
  if(id==='walk') return gameWalk();
  if(id==='num15') return gameNum15();
  if(id==='size') return gameSize();
  if(id==='ordinal') return gameOrdinal();
  if(id==='hand-split') return gameHandSplit();
  if(id==='split') return gameSplit();
  if(id==='add') return gameAdd();
  if(id==='sub') return gameSub();
  if(id==='zero') return gameZero();
  if(id==='shapes') return gameShapes();
  if(id==='roll-stand') return gameRollStand();
  if(id==='say-take') return gameSayTake();
  if(id==='count-shapes') return gameCountShapes();
  if(id==='pattern') return gamePattern();
  if(id==='brace-story') return gameBraceStory();
}

/* 单元1 */
function gameTapCount(){
  const n=3+rnd(6), em=pick(['🌸','🍎','⭐','🐰','🍓']);
  setQ('有几个'+({ '🌸':'花朵','🍎':'苹果','⭐':'星星','🐰':'小兔子','🍓':'草莓' }[em])+'？点一点，自己数 👆', '点一点，数一数有几个');
  const sc=$('#scene'); let tapped=0;
  for(let i=0;i<n;i++){
    const s=document.createElement('span'); s.className='tap-item'; s.textContent=em;
    s.addEventListener('click',()=>{
      if(s.classList.contains('tapped')) return;
      s.classList.add('tapped'); tapped++;
      const num=document.createElement('span'); num.className='num'; num.textContent=tapped; s.appendChild(num);
      speak(tapped);
      if(tapped===n) ok('数对啦，一共有 '+n+' 个！');
    });
    sc.appendChild(s);
  }
}
function gameCountQuiz(){
  const n=2+rnd(7), em=pick(['🌸','🍓','🐶','🎈','🍊']);
  const name={'🌸':'花朵','🍓':'草莓','🐶':'小狗','🎈':'气球','🍊':'桔子'}[em];
  setQ('有几个'+name+'？点一点自己数 👆','有几个'+name+'？数一数');
  $('#scene').textContent=em.repeat(n);
  const opts=numOptions(n,[1,2,3,4,5,6,7,8]);
  mcq(opts.map(v=>({label:String(v), sub:['一','二','三','四','五','六','七','八'][v-1]})), opts.indexOf(n));
}
function gameCompare(){
  const a=2+rnd(5), b=2+rnd(5);
  const em=pick(['🍎','⭐']);
  setQ('哪边多？','哪边多？');
  $('#scene').innerHTML=`<div style="font-size:40px">${em.repeat(a)}</div><div style="font-size:22px;color:var(--muted)">上面 ${a} 个 · 下面 ${b} 个</div><div style="font-size:40px">${em.repeat(b)}</div>`;
  const opts=[{label:'上面多',sub:'⬆️'},{label:'下面多',sub:'⬇️'},{label:'一样多',sub:'＝'}];
  const ci = a>b?0 : a<b?1 : 2;
  mcq(opts, ci);
}
function gameFeed(){
  const target=2+rnd(4);
  setQ('小兔子想吃 '+target+' 根胡萝卜，你来喂它','小兔子想吃'+target+'根胡萝卜');
  $('#scene').innerHTML='<div style="font-size:72px">🐰</div><div style="font-size:40px" id="given">🥕 × 0</div>';
  let given=0;
  const ex=$('#extra');
  ex.innerHTML=`<div class="dirs">
    <button class="btn" type="button" id="giveBtn">🥕 给 1 根</button>
    <button class="btn secondary" type="button" id="takeBtn">拿回 1 根</button>
    <button class="btn" type="button" id="okBtn" style="background:#2FA866">喂好了 ✓</button></div>`;
  const upd=()=>{ document.getElementById('given').textContent='🥕 × '+given; };
  document.getElementById('giveBtn').addEventListener('click',()=>{ if(given<8){given++; upd();} });
  document.getElementById('takeBtn').addEventListener('click',()=>{ if(given>0){given--; upd();} });
  document.getElementById('okBtn').addEventListener('click',()=>{
    if(given===target) ok('喂对啦，小兔子吃得好开心！');
    else bad(given>target?'喂多啦，拿回一点再试试。':'还不够，再喂一点。');
  });
}
function gameMatch(){
  const n=1+rnd(5);
  setQ('哪个是 '+n+'？找找它的朋友','哪个是'+n+'？');
  $('#scene').innerHTML=`<div style="font-size:72px;font-weight:bold">${n}</div>`;
  const counts=numOptions(n,[1,2,3,4,5]);
  mcq(counts.map(v=>({label:'🍓'.repeat(v), sub:v+' 个'})), counts.indexOf(n));
}

/* 单元2 */
function gameWhoWhere(){
  const kind=rnd(2);
  if(kind===0){
    const top=pick(['📕','🍎','🧸']), bot=pick(['📗','🍊','⚽']);
    const askTop=rnd(2)===0;
    setQ(askTop?'什么在上面？':'什么在下面？', askTop?'什么在上面':'什么在下面');
    $('#scene').innerHTML=`<div style="font-size:56px">上面：${top}</div><div style="font-size:56px">下面：${bot}</div>`;
    const names={'📕':'书','🍎':'苹果','🧸':'小熊','📗':'书','🍊':'桔子','⚽':'足球'};
    const correct=names[askTop?top:bot];
    const opts=shuffle([correct, ...sample(['书','苹果','小熊','桔子','足球'].filter(x=>x!==correct),2)]);
    mcq(opts.map(v=>({label:v})), opts.indexOf(correct));
  } else {
    const animals=['🐶','🐱','🐷','🐰','🐼'];
    const order=shuffle(animals).slice(0,3);
    const askFront=rnd(2)===0;
    setQ(askFront?'谁排在最前面？':'谁排在最后面？','谁排在最前面');
    $('#scene').innerHTML=`<div style="font-size:56px">前面 → ${order.join(' ')} → 后面</div>`;
    const names={'🐶':'小狗','🐱':'小猫','🐷':'小猪','🐰':'小兔子','🐼':'熊猫'};
    const correct=names[askFront?order[0]:order[2]];
    const opts=shuffle(order.map(a=>names[a]));
    mcq(opts.map(v=>({label:v})), opts.indexOf(correct));
  }
}
function gamePlaceIt(){
  const cells=['上面左边','上面中间','上面右边','中间左边','中间','中间右边','下面左边','下面中间','下面右边'];
  const target=rnd(9);
  setQ('把 ⭐ 放到“'+cells[target]+'”','把星星放到'+cells[target]);
  const sc=$('#scene'); sc.innerHTML='';
  const grid=document.createElement('div'); grid.className='grid3';
  for(let i=0;i<9;i++){
    const c=document.createElement('button'); c.type='button'; c.className='cell'; c.textContent='·';
    c.addEventListener('click',()=>{
      if(i===target){ c.textContent='⭐'; c.classList.add('hit'); ok('放对啦，就是'+cells[target]+'！'); }
      else { bad('不在这里，'+cells[target]+'再找找。'); }
    });
    grid.appendChild(c);
  }
  sc.appendChild(grid);
}
function gameLeftRight(){
  const kind=rnd(2);
  if(kind===0){
    setQ('这是你的左手还是右手？举起来的是……','左手还是右手');
    $('#scene').innerHTML='<div style="font-size:72px">✋</div><p style="font-size:20px">这只手在你的左边</p>';
    mcq([{label:'左手'},{label:'右手'}], 0);
  } else {
    const animals=shuffle(['🐶','🐱','🐷']).slice(0,3);
    const mid=1, askLeft=rnd(2)===0;
    const names={'🐶':'小狗','🐱':'小猫','🐷':'小猪'};
    setQ('中间是'+names[animals[mid]]+'，它'+(askLeft?'左边':'右边')+'是谁？', '中间动物的左边是谁');
    $('#scene').innerHTML=`<div style="font-size:56px">${animals.join(' ')}</div><p style="font-size:20px">← 左边 &nbsp;&nbsp; 右边 →</p>`;
    const correct=names[animals[askLeft?0:2]];
    const opts=shuffle(animals.map(a=>names[a]));
    mcq(opts.map(v=>({label:v})), opts.indexOf(correct));
  }
}
function gameWalk(){
  // 3x3，兔子从中间出发，胡萝卜在 1-2 步处
  const start=[1,1];
  const dirs=[[0,1],[0,-1],[1,0],[-1,0]];
  const d=dirs[rnd(4)];
  const steps=rnd(2)+1;
  const target=[start[0]+d[0]*steps, start[1]+d[1]*steps];
  const dirName={ '0,1':'向右','0,-1':'向左','1,0':'向下','-1,0':'向上' }[d.join(',')];
  setQ('小兔子要'+dirName+'走 '+steps+' 步吃胡萝卜，用下面的方向键走','小兔子要走'+steps+'步吃胡萝卜');
  let pos=[...start], moved=0;
  const draw=()=>{
    const sc=$('#scene'); sc.innerHTML='';
    const grid=document.createElement('div'); grid.className='grid3';
    for(let r=0;r<3;r++) for(let c=0;c<3;c++){
      const cell=document.createElement('div'); cell.className='cell';
      cell.style.display='flex'; cell.style.alignItems='center'; cell.style.justifyContent='center';
      if(r===pos[0]&&c===pos[1]) cell.textContent='🐰';
      else if(r===target[0]&&c===target[1]) cell.textContent='🥕';
      grid.appendChild(cell);
    }
    sc.appendChild(grid);
  };
  draw();
  const ex=$('#extra');
  ex.innerHTML=`<div class="dirs">
    <button class="answer" type="button" data-d="-1,0">↑ 上</button>
    <button class="answer" type="button" data-d="1,0">↓ 下</button>
    <button class="answer" type="button" data-d="0,-1">← 左</button>
    <button class="answer" type="button" data-d="0,1">右 →</button></div>
    <p style="text-align:center;color:var(--muted)">已经走了 ${moved} 步</p>`;
  ex.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>{
    const [dr,dc]=b.dataset.d.split(',').map(Number);
    const np=[pos[0]+dr, pos[1]+dc];
    if(np[0]<0||np[0]>2||np[1]<0||np[1]>2){ bad('走出格子啦，换个方向。'); return; }
    pos=np; moved++;
    if(pos[0]===target[0]&&pos[1]===target[1]){
      if(moved===steps) { draw(); ok('吃到胡萝卜啦！'); }
      else { draw(); bad('吃到了，可是走了 '+moved+' 步，题目要 '+steps+' 步，再来一次。'); cur.first=false; }
      return;
    }
    if(moved>=steps+1){ draw(); bad('走错方向啦，胡萝卜在'+dirName+'，再试一次。'); }
    else draw();
  }));
}

/* 单元3 */
function gameNum15(){
  if(rnd(2)===0){
    const n=1+rnd(5);
    setQ('有几个草莓？','有几个草莓');
    $('#scene').textContent='🍓'.repeat(n);
    const opts=numOptions(n,[1,2,3,4,5]);
    mcq(opts.map(v=>({label:String(v), sub:['一','二','三','四','五'][v-1]})), opts.indexOf(n));
  } else {
    const n=1+rnd(5);
    setQ('哪个是 '+n+' 个？','哪个是'+n+'个');
    $('#scene').innerHTML=`<div style="font-size:72px;font-weight:bold">${n}</div>`;
    const counts=numOptions(n,[1,2,3,4,5]);
    mcq(counts.map(v=>({label:'⭐'.repeat(v), sub:v+' 个'})), counts.indexOf(n));
  }
}
function gameSize(){
  let a=1+rnd(5), b=1+rnd(5);
  setQ(a+' 和 '+b+'，中间应该填什么？', a+'和'+b+'比大小');
  $('#scene').innerHTML=`<div style="font-size:64px;font-weight:bold">${a} □ ${b}</div>`;
  const ci = a>b?0 : a<b?1 : 2;
  mcq([{label:'＞',sub:'大于'},{label:'＜',sub:'小于'},{label:'＝',sub:'等于'}], ci);
}
function gameOrdinal(){
  const animals=shuffle(['🐶','🐱','🐷','🐰','🐼']).slice(0,5);
  const names={'🐶':'小狗','🐱':'小猫','🐷':'小猪','🐰':'小兔子','🐼':'熊猫'};
  const k=rnd(5);
  setQ('从左边数，第 '+(k+1)+' 个是谁？','从左边数第'+(k+1)+'个是谁');
  $('#scene').innerHTML=`<div style="font-size:52px">${animals.join(' ')}</div><p style="font-size:20px">← 从左边数</p>`;
  const opts=shuffle(animals.map(a=>names[a]));
  mcq(opts.map(v=>({label:v})), opts.indexOf(names[animals[k]]));
}
function gameSplit(){
  const total=rnd(2)===0?4:5;
  const a=1+rnd(total-1), b=total-a;
  const hideA=rnd(2)===0;
  setQ(total+' 朵花分成两堆，一堆有 '+(hideA?b:a)+' 朵，另一堆有几朵？', total+'朵花分一分');
  $('#scene').innerHTML=`<div style="font-size:52px">🌸 × ${total}</div><div style="font-size:22px">一堆 ${hideA?b:a} 朵 · 另一堆 ？ 朵</div>`;
  const correct=hideA?a:b;
  const opts=numOptions(correct,[1,2,3,4]);
  mcq(opts.map(v=>({label:String(v)})), opts.indexOf(correct));
}
function gameAdd(){
  const a=1+rnd(4), b=0+rnd(5-a);
  setQ(a+' + '+b+' = ？','加法');
  $('#scene').innerHTML=`<div style="font-size:44px">🍎`.repeat(1)+`</div><div style="font-size:40px">🍎 × ${a} &nbsp;+&nbsp; 🍊 × ${b}</div>`;
  const correct=a+b;
  const opts=numOptions(correct,[0,1,2,3,4,5]);
  mcq(opts.map(v=>({label:String(v)})), opts.indexOf(correct));
}
function gameSub(){
  const a=2+rnd(4), b=1+rnd(a);
  setQ(a+' - '+b+' = ？　气球飞走了 '+b+' 个','减法');
  $('#scene').innerHTML=`<div style="font-size:44px">${'🎈'.repeat(a-b)}${'💨'.repeat(b)}</div><div style="font-size:20px">原来 ${a} 个气球，飞走了 ${b} 个</div>`;
  const correct=a-b;
  const opts=numOptions(correct,[0,1,2,3,4,5]);
  mcq(opts.map(v=>({label:String(v)})), opts.indexOf(correct));
}
function gameZero(){
  const kind=rnd(3);
  if(kind===0){
    setQ('盘子里什么也没有，是几个？','盘子里有几个');
    $('#scene').innerHTML='<div style="font-size:72px">🍽️</div><p style="font-size:20px">空盘子</p>';
    mcq([{label:'0',sub:'零'},{label:'1',sub:'一'},{label:'2',sub:'二'}],0);
  } else if(kind===1){
    const a=1+rnd(5);
    setQ(a+' - '+a+' = ？','几减几等于零');
    $('#scene').innerHTML=`<div style="font-size:56px;font-weight:bold">${a} - ${a} = ?</div>`;
    mcq([{label:'0'},{label:'1'},{label:String(a)}],0);
  } else {
    setQ('3 只小鸟都飞走了，还剩几只？','小鸟飞走了还剩几只');
    $('#scene').innerHTML='<div style="font-size:56px">🐦💨 💨 💨</div>';
    mcq([{label:'0'},{label:'1'},{label:'3'}],0);
  }
}

/* 单元4 */
const SHAPES=[
  {n:'长方体', em:'📦', ex:'纸箱、书、砖头'},
  {n:'正方体', em:'🎲', ex:'骰子、魔方'},
  {n:'圆柱', em:'🥫', ex:'罐头、水杯、笔筒'},
  {n:'球', em:'⚽', ex:'皮球、足球'},
];
function shapeMcq(correctName){
  const opts=shuffle(SHAPES.map(s=>s.n));
  mcq(opts.map(v=>{ const s=SHAPES.find(x=>x.n===v); return {label:s.em+' '+v, sub:s.ex}; }), opts.indexOf(correctName));
}
function gameShapes(){
  const s=pick(SHAPES);
  const item=pick(['纸箱','骰子','罐头','皮球','书','魔方','水杯','足球']);
  const map={'纸箱':'长方体','书':'长方体','骰子':'正方体','魔方':'正方体','罐头':'圆柱','水杯':'圆柱','皮球':'球','足球':'球'};
  const correct=map[item];
  setQ('“'+item+'”像哪个图形？','像哪个图形');
  $('#scene').innerHTML=`<div style="font-size:64px">${SHAPES.find(x=>x.n===correct).em}</div><div style="font-size:22px">${item}</div>`;
  shapeMcq(correct);
}
function gameRollStand(){
  const kind=rnd(2);
  if(kind===0){
    setQ('哪个能滚动？','哪个能滚动');
    $('#scene').innerHTML='<div style="font-size:56px">📦 🎲 🥫 ⚽</div>';
    const opts=shuffle(['圆柱','球','长方体','正方体']);
    // 圆柱和球都能滚，选球最典型；这里只给 3 个选项，球为正确答案
    const o3=shuffle(['球','长方体','正方体']);
    mcq(o3.map(v=>({label:v})), o3.indexOf('球'));
  } else {
    setQ('把球放在 3 个长方体上面，能放稳吗？','球能放稳吗');
    $('#scene').innerHTML='<div style="font-size:56px">⚽</div><div style="font-size:40px">📦 📦 📦</div>';
    mcq([{label:'能放稳',sub:'稳稳的'},{label:'放不稳',sub:'会掉下来'}],0);
  }
}
function gameSayTake(){
  const riddles=[
    {q:'我可以立起来，还可以滚动，我是谁？', a:'圆柱'},
    {q:'我有 6 个一样的面，我是谁？', a:'正方体'},
    {q:'我圆圆的，滚来滚去，我是谁？', a:'球'},
    {q:'我像一本书，有长有宽，我是谁？', a:'长方体'},
  ];
  const r=pick(riddles);
  setQ(r.q,'听谜语拿图形');
  $('#scene').innerHTML='<div style="font-size:56px">🤔</div>';
  shapeMcq(r.a);
}
function gameCountShapes(){
  const target=pick(SHAPES);
  const counts={};
  SHAPES.forEach(s=>counts[s.n]=rnd(3));
  counts[target.n]=1+rnd(3);
  let scene='';
  SHAPES.forEach(s=>{ scene+=s.em.repeat(counts[s.n]); });
  setQ('这里一共有几个'+target.n+'？','数一数有几个'+target.n);
  $('#scene').innerHTML=`<div style="font-size:44px">${scene}</div>`;
  const correct=counts[target.n];
  const opts=numOptions(correct,[1,2,3,4,5]);
  mcq(opts.map(v=>({label:String(v)})), opts.indexOf(correct));
}
function gamePattern(){
  const seqs=[
    {s:['🔴','🔵','🔴','🔵','🔴'], next:'🔵', label:'红 蓝 红 蓝 红 …'},
    {s:['⭐','⭐','🌙','⭐','⭐'], next:'🌙', label:'星 星 月 星 星 …'},
    {s:['🍎','🍎','🍊','🍎','🍎'], next:'🍊', label:'苹果 苹果 桔子 …'},
    {s:['🔺','🔻','🔺','🔻','🔺'], next:'🔻', label:'三角形的规律'},
  ];
  const r=pick(seqs);
  setQ('接下来应该摆什么？','接下来摆什么');
  $('#scene').innerHTML=`<div style="font-size:52px">${r.s.join(' ')}</div><div style="font-size:22px">？</div>`;
  const opts=shuffle([r.next, ...sample(['🔴','🔵','⭐','🌙','🍎','🍊','🔺','🔻'].filter(x=>x!==r.next),2)]);
  mcq(opts.map(v=>({label:v, sub:' '})), opts.indexOf(r.next));
}

/* 课本 P21–P22 示范游戏：向日葵与玉米动手分一分 */
function gameHandSplit(){
  // 5道题完整覆盖课本 P21 (4的分合: 1和3, 2和2, 3和1) 与 P22 (5的分合: 1和4, 2和3)
  const stages=[
    {total:4, targetL:1, em:'🌻', name:'向日葵', unit:'朵', page:'课本第21页第1种放法'},
    {total:4, targetL:2, em:'🌻', name:'向日葵', unit:'朵', page:'课本第21页第2种放法'},
    {total:4, targetL:3, em:'🌻', name:'向日葵', unit:'朵', page:'课本第21页第3种放法'},
    {total:5, targetL:1, em:'🌽', name:'玉米', unit:'个', page:'课本第22页第1种放法'},
    {total:5, targetL:2, em:'🌽', name:'玉米', unit:'个', page:'课本第22页第2种放法'},
  ];
  const st = stages[cur.q % stages.length];
  const targetR = st.total - st.targetL;
  let leftCount = 0;

  setQ(
    `【${st.page}】把 ${st.total} ${st.unit}${st.name}分进两个筐：请往左边筐放 ${st.targetL} ${st.unit}，看看右边筐有几${st.unit}？`,
    `把${st.total}${st.unit}${st.name}分进两个筐，左边筐放${st.targetL}${st.unit}，看看右边筐有几${st.unit}`
  );

  const sc = $('#scene');
  const ex = $('#extra');

  function renderSplitView(locked){
    const rightCount = st.total - leftCount;
    sc.innerHTML = `
      <div class="baskets-wrap">
        <div class="basket-box">
          <div class="b-title">🧺 左边筐（要放 ${st.targetL} ${st.unit}）</div>
          <div class="b-items">${leftCount>0 ? st.em.repeat(leftCount) : '<span style="font-size:18px;color:#7A6A5E">空空的</span>'}</div>
          <div class="b-count">${leftCount} ${st.unit}</div>
        </div>
        <div class="basket-box">
          <div class="b-title">🧺 右边筐（剩下的）</div>
          <div class="b-items">${rightCount>0 ? st.em.repeat(rightCount) : '<span style="font-size:18px;color:#7A6A5E">空空的</span>'}</div>
          <div class="b-count">${rightCount} ${st.unit}</div>
        </div>
      </div>
      <div>
        <div class="bond-diagram">
          <div class="bond-top">${st.total}</div>
          <div class="bond-legs">／ &nbsp;&nbsp; ＼</div>
          <div class="bond-bot">
            <span>${leftCount||'?'}</span>
            <span>${leftCount ? rightCount : '?'}</span>
          </div>
        </div>
      </div>`;

    if(!locked){
      ex.innerHTML = `<div class="dirs">
        <button class="btn" type="button" id="moveLeftBtn">👈 往左筐放 1 ${st.unit}${st.em}</button>
        <button class="btn secondary" type="button" id="moveRightBtn">👉 从左筐拿回 1 ${st.unit}</button>
        <button class="btn" type="button" id="checkSplitBtn" style="background:#2FA866">分好啦 ✓</button>
      </div>`;
      $('#moveLeftBtn').addEventListener('click', ()=>{
        if(leftCount < st.total - 1){ leftCount++; speak(leftCount); renderSplitView(false); }
        else { bad('每个筐里都要放哦，不能把全部都放进左边筐！'); }
      });
      $('#moveRightBtn').addEventListener('click', ()=>{
        if(leftCount > 0){ leftCount--; renderSplitView(false); }
      });
      $('#checkSplitBtn').addEventListener('click', ()=>{
        if(leftCount === st.targetL){
          speak(`分对啦！${st.total}可以分成${st.targetL}和${targetR}`);
          renderSplitView(true);
          askBondQuestion();
        } else if(leftCount === 0){
          bad(`左边筐还是空的呢，快点击按钮往左筐放 ${st.targetL} ${st.unit}吧！`);
        } else {
          bad(`题目请我们往左边筐放 ${st.targetL} ${st.unit}，现在放了 ${leftCount} ${st.unit}，再调整一下吧！`);
        }
      });
    }
  }

  function askBondQuestion(){
    ex.innerHTML = `<p style="font-size:20px;font-weight:bold;color:#8C4A00;margin:8px 0">
      👏 分好啦！看着上面的分合式：${st.total} 可以分成 ${st.targetL} 和几？选一选，再写到纸质课本上：
    </p>`;
    const opts = numOptions(targetR, [1,2,3,4]);
    mcq(opts.map(v=>({label:String(v), sub:`${st.total} 分成 ${st.targetL} 和 ${v}`})), opts.indexOf(targetR));
  }

  renderSplitView(false);
}

/* 课本 P46–P47 示范游戏：大括号与问号看图列式 */
function gameBraceStory(){
  // 5道题交替训练课本 P46（问号在下面求总数→加法）与 P47（问号在上面求部分→减法）
  const problems = [
    {
      type:'sum', page:'课本第46页 · 小兔采蘑菇', em:'🐰', unit:'只',
      left:4, right:2, total:6,
      story:'左边有 4 只兔子，右边有 2 只兔子，大括号下面的“？只”问一共有几只？',
      correctEq:'4 + 2 = 6',
      wrongEqs:[
        {eq:'6 - 2 = 4', why:'问号“？”在大括号尖尖下面，求一共有几只，要把两边合起来用加法哦！'},
        {eq:'4 + 3 = 7', why:'再数一数右边有几只小兔子？右边是 2 只，4 + 2 = 6。'}
      ]
    },
    {
      type:'part', page:'课本第47页 · 青蛙跳水', em:'🐸', unit:'只',
      left:5, right:2, total:7, hide:'left',
      story:'一共有 7 只青蛙，跳走了 2 只，荷叶上的“？只”问还剩几只？',
      correctEq:'7 - 2 = 5',
      wrongEqs:[
        {eq:'5 + 2 = 7', why:'小心陷阱！问号“？”代表还剩 5 只，问号求的数必须站在“＝”后面，应该用总数 7 - 2 = 5 哦！'},
        {eq:'7 + 2 = 9', why:'一共只有 7 只青蛙，跳走了 2 只变少了，应该从总数 7 里面减去 2 哦！'}
      ]
    },
    {
      type:'sum', page:'课本第46页做一做 · 企鹅排队', em:'🐧', unit:'只',
      left:2, right:5, total:7,
      story:'左边有 2 只企鹅，右边有 5 只企鹅，大括号下面的“？只”问一共有几只？',
      correctEq:'2 + 5 = 7',
      wrongEqs:[
        {eq:'7 - 5 = 2', why:'问号在大括号下面，求一共多少只，要用加法把 2 和 5 合起来！'},
        {eq:'2 + 4 = 6', why:'右边有 5 只企鹅，2 加 5 等于 7 哦！'}
      ]
    },
    {
      type:'part', page:'课本第47页做一做 · 企鹅捉迷藏', em:'🐧', unit:'只',
      left:4, right:2, total:6, hide:'left',
      story:'一共有 6 只企鹅，右边看得见 2 只，左边冰山后面藏着“？只”？',
      correctEq:'6 - 2 = 4',
      wrongEqs:[
        {eq:'4 + 2 = 6', why:'问号“？”在冰山上面，求的是藏起来的 4 只，结果 4 要写在等号后面：6 - 2 = 4！'},
        {eq:'6 - 3 = 3', why:'右边有 2 只企鹅，应该用总数 6 减去 2 等于 4 哦！'}
      ]
    },
    {
      type:'part', page:'课本第48页练习十 · 金鱼缸', em:'🐟', unit:'条',
      left:3, right:3, total:6, hide:'right',
      story:'一共有 6 条金鱼，左边有 3 条，右边有“？条”？',
      correctEq:'6 - 3 = 3',
      wrongEqs:[
        {eq:'3 + 3 = 6', why:'大括号底下已经告诉我们一共 6 条啦！求右边的“？条”要用总数 6 减去左边的 3 条：6 - 3 = 3！'},
        {eq:'6 + 3 = 9', why:'一共是 6 条，求其中一部分要用减法 6 - 3 = 3 哦！'}
      ]
    }
  ];

  const p = problems[cur.q % problems.length];
  setQ(`【${p.page}】${p.story}`, p.story);

  const isSum = p.type === 'sum';
  const hideLeft = p.type === 'part' && p.hide === 'left';
  const hideRight = p.type === 'part' && p.hide === 'right';

  $('#scene').innerHTML = `
    <div class="brace-card">
      <div class="brace-groups">
        <div class="brace-group ${hideLeft?'mystery':''}">
          <div style="font-size:38px;letter-spacing:2px">${hideLeft ? '❓' : p.em.repeat(p.left)}</div>
          <div style="font-size:20px;font-weight:bold;margin-top:4px">${hideLeft ? '？'+p.unit : '左边 '+p.left+' '+p.unit}</div>
        </div>
        <div class="brace-group ${hideRight?'mystery':''}">
          <div style="font-size:38px;letter-spacing:2px">${hideRight ? '❓' : p.em.repeat(p.right)}</div>
          <div style="font-size:20px;font-weight:bold;margin-top:4px">${hideRight ? '？'+p.unit : (p.type==='part'?'跳走/右边 ':'右边 ')+p.right+' '+p.unit}</div>
        </div>
      </div>
      <svg class="brace-svg" viewBox="0 0 400 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 4 C16 18, 40 18, 180 18 C194 18, 200 24, 200 32 C200 24, 206 18, 220 18 C360 18, 384 18, 384 4" stroke="#8C4A00" stroke-width="4" stroke-linecap="round"/>
      </svg>
      <div>
        <span class="brace-total ${isSum?'mystery':'known'}">
          ${isSum ? '？'+p.unit+'（求一共）' : '一共 '+p.total+' '+p.unit}
        </span>
      </div>
    </div>`;

  // 第一步：先判断用加法还是减法
  const box = $('#answers');
  const ex = $('#extra');

  function showStep1(){
    box.innerHTML = '';
    ex.innerHTML = `<div style="margin-top:8px"><span class="step-tag">第一步：看问号 ？ 的位置</span>
      <div style="font-size:20px;font-weight:bold;margin:4px 0 10px">这道题应该用加法（＋）还是减法（－）？</div>
    </div>`;
    const step1Opts = [
      {label:'➕ 用加法', sub:'问号在尖尖下，合起来求总数'},
      {label:'➖ 用减法', sub:'已知总数，去掉一部分求剩下'}
    ];
    step1Opts.forEach((o, i)=>{
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'answer';
      b.innerHTML = o.label + `<small>${o.sub}</small>`;
      b.addEventListener('click', ()=>{
        const rightOp = isSum ? 0 : 1;
        if(i === rightOp){
          speak(isSum ? '想对啦！问号在大括号下面求一共，用加法！现在选出算式吧' : '想对啦！已经知道总数求其中一部分，用减法！现在选出算式吧');
          showStep2();
        } else {
          cur.first = false;
          b.classList.add('wrong'); b.disabled = true;
          bad(isSum
            ? '再看一眼大括号尖尖下面：那里是个“？只”，说明我们要把左边和右边合起来求总数，要用加法（＋）哦！'
            : `再看一眼大括号下面：已经写着“一共 ${p.total} ${p.unit}”啦！问号在上面求其中一部分，要用总数减去另一部分（－）哦！`);
        }
      });
      box.appendChild(b);
    });
  }

  function showStep2(){
    box.innerHTML = '';
    ex.innerHTML = `<div style="margin-top:8px"><span class="step-tag" style="background:#2FA866">第二步：选出正确的算式</span>
      <div style="font-size:20px;font-weight:bold;margin:4px 0 10px">记住：问号 ？ 算出来的得数一定要站在“＝”后面哦！</div>
    </div>`;
    const allEqs = shuffle([
      {eq: p.correctEq, correct: true},
      ...p.wrongEqs.map(w=>({eq: w.eq, correct: false, why: w.why}))
    ]);
    allEqs.forEach(item=>{
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'answer';
      b.style.fontSize = '28px';
      b.innerHTML = item.eq;
      b.addEventListener('click', ()=>{
        if(b.disabled) return;
        if(item.correct){
          b.classList.add('correct');
          [...box.children].forEach(x=>x.disabled=true);
          if(hideLeft || hideRight){
            const mBox = document.querySelector('.brace-group.mystery');
            if(mBox){
              const cnt = hideLeft ? p.left : p.right;
              mBox.innerHTML = `<div style="font-size:38px">${p.em.repeat(cnt)}</div><div style="font-size:20px;font-weight:bold;color:#1E9E4A">原来藏着 ${cnt} ${p.unit}！</div>`;
            }
          }
          ok(`列式完全正确！${p.correctEq}（快去纸质课本 ${p.page.split(' ')[0]} 填一填吧！）`);
        } else {
          b.classList.add('wrong'); b.disabled = true;
          bad(item.why);
        }
      });
      box.appendChild(b);
    });
  }

  showStep1();
}

renderHome();

