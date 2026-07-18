/* ============================================================
   BEXRUZ GAMES — core application logic
   ============================================================ */

const DEFAULT_STATE = {
  nick: 'Игрок',
  avatar: '🧑‍🚀',
  level: 1,
  xp: 0,
  coins: 150,
  diamonds: 5,
  ownedAvatars: ['🧑‍🚀'],
  ownedThemes: ['dark'],
  ownedEffects: ['none'],
  ownedSkins: ['classic'],
  activeAccent: 'cyan',
  activeEffect: 'none',
  activeSkin: 'classic',
  lastWheelSpin: 0,
  achievements: {},
  stats: {
    totalPlayed: 0, totalWon: 0, totalLost: 0,
    joinedAt: Date.now(), timeOnSite: 0,
    perGame: {}
  },
  settings: { theme: 'dark', musicOn: false, volume: 50, particlesOn: true, weatherFx: 'none' },
  chatMessages: []
};

const GAMES = [
  { id:'guess', ico:'🎲', name:'Угадай число', desc:'Компьютер загадал число от 1 до 100' },
  { id:'rps', ico:'✊', name:'Камень, ножницы, бумага', desc:'Классика против ИИ' },
  { id:'tictactoe', ico:'❌⭕', name:'Крестики-нолики', desc:'Сразись с умным ИИ' },
  { id:'snake', ico:'🐍', name:'Змейка', desc:'Собирай еду, расти, не врежься' },
  { id:'arkanoid', ico:'🧱', name:'Арканоид', desc:'Разбей все кирпичи битой' },
  { id:'shooter', ico:'🚀', name:'Космический шутер', desc:'Уничтожай астероиды' },
  { id:'reaction', ico:'🧠', name:'Реакция на скорость', desc:'Проверь скорость своей реакции' },
  { id:'puzzle', ico:'🧩', name:'Пятнашки', desc:'Собери числа по порядку' },
];

const ACHIEVEMENTS = [
  { id:'first_game', ico:'🎮', name:'Первые шаги', desc:'Сыграть первую игру', cond:s=>s.stats.totalPlayed>=1 },
  { id:'ten_games', ico:'🔥', name:'Разогрев', desc:'Сыграть 10 игр', cond:s=>s.stats.totalPlayed>=10 },
  { id:'fifty_games', ico:'🏅', name:'Ветеран портала', desc:'Сыграть 50 игр', cond:s=>s.stats.totalPlayed>=50 },
  { id:'first_win', ico:'🏆', name:'Первая победа', desc:'Выиграть игру', cond:s=>s.stats.totalWon>=1 },
  { id:'ten_wins', ico:'⭐', name:'Победная серия', desc:'10 побед', cond:s=>s.stats.totalWon>=10 },
  { id:'level5', ico:'📈', name:'Растущий герой', desc:'Достичь 5 уровня', cond:s=>s.level>=5 },
  { id:'level10', ico:'👑', name:'Легенда портала', desc:'Достичь 10 уровня', cond:s=>s.level>=10 },
  { id:'rich', ico:'💰', name:'Первая тысяча', desc:'Накопить 1000 монет', cond:s=>s.coins>=1000 },
  { id:'diamonds10', ico:'💎', name:'Коллекционер', desc:'Накопить 10 алмазов', cond:s=>s.diamonds>=10 },
  { id:'shopper', ico:'🛍️', name:'Модник', desc:'Купить любой товар в магазине', cond:s=>s.ownedAvatars.length>1||s.ownedThemes.length>1||s.ownedEffects.length>1||s.ownedSkins.length>1 },
  { id:'wheel_spin', ico:'🎡', name:'Колесо фортуны', desc:'Крутить колесо удачи', cond:s=>s.lastWheelSpin>0 },
  { id:'chatter', ico:'💬', name:'Душа компании', desc:'Отправить сообщение в чат', cond:s=>s.chatMessages.filter(m=>m.me).length>=1 },
];

const SHOP_ITEMS = {
  themes:[
    { id:'accent-cyan', ico:'🩵', name:'Неон Циан', price:0, type:'theme', priceType:'coins' },
    { id:'accent-magenta', ico:'💗', name:'Неон Маджента', price:200, type:'theme', priceType:'coins' },
    { id:'accent-lime', ico:'💚', name:'Неон Лайм', price:200, type:'theme', priceType:'coins' },
    { id:'accent-gold', ico:'🧡', name:'Золотой блеск', price:3, type:'theme', priceType:'diamonds' },
  ],
  avatars:[
    { id:'🧑‍🚀', ico:'🧑‍🚀', name:'Астронавт', price:0, type:'avatar', priceType:'coins' },
    { id:'🥷', ico:'🥷', name:'Ниндзя', price:150, type:'avatar', priceType:'coins' },
    { id:'🤖', ico:'🤖', name:'Робот', price:250, type:'avatar', priceType:'coins' },
    { id:'🧙', ico:'🧙', name:'Маг', price:300, type:'avatar', priceType:'coins' },
    { id:'👽', ico:'👽', name:'Пришелец', price:2, type:'avatar', priceType:'diamonds' },
    { id:'🐲', ico:'🐲', name:'Дракон', price:5, type:'avatar', priceType:'diamonds' },
  ],
  effects:[
    { id:'none', ico:'🚫', name:'Без эффекта', price:0, type:'effect', priceType:'coins' },
    { id:'snow', ico:'❄️', name:'Снегопад', price:120, type:'effect', priceType:'coins' },
    { id:'rain', ico:'🌧️', name:'Дождь', price:120, type:'effect', priceType:'coins' },
  ],
  skins:[
    { id:'classic', ico:'🟦', name:'Классик', price:0, type:'skin', priceType:'coins' },
    { id:'retro', ico:'🟨', name:'Ретро-аркада', price:200, type:'skin', priceType:'coins' },
    { id:'galaxy', ico:'🟪', name:'Галактика', price:4, type:'skin', priceType:'diamonds' },
  ]
};

const WHEEL_PRIZES = [
  { label:'50 монет', type:'coins', amount:50, color:'#ffcf4d' },
  { label:'1 алмаз', type:'diamonds', amount:1, color:'#29f6ff' },
  { label:'100 монет', type:'coins', amount:100, color:'#ff3ea5' },
  { label:'20 монет', type:'coins', amount:20, color:'#d4ff3d' },
  { label:'3 алмаза', type:'diamonds', amount:3, color:'#29f6ff' },
  { label:'200 монет', type:'coins', amount:200, color:'#ffcf4d' },
  { label:'10 монет', type:'coins', amount:10, color:'#ff3ea5' },
  { label:'5 алмазов', type:'diamonds', amount:5, color:'#d4ff3d' },
];

/* ---------------- state persistence ---------------- */
function loadState(){
  try{
    const raw = localStorage.getItem('bexruz_state');
    if(!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return Object.assign(structuredClone(DEFAULT_STATE), parsed, {
      stats: Object.assign(structuredClone(DEFAULT_STATE.stats), parsed.stats||{}),
      settings: Object.assign(structuredClone(DEFAULT_STATE.settings), parsed.settings||{})
    });
  }catch(e){ return structuredClone(DEFAULT_STATE); }
}
function saveState(){ localStorage.setItem('bexruz_state', JSON.stringify(state)); }

let state = loadState();

/* ---------------- toast ---------------- */
function toast(msg){
  const stack = document.getElementById('toast-stack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .4s'; setTimeout(()=>el.remove(),400); }, 3200);
}

/* ---------------- xp / economy ---------------- */
function xpForLevel(lvl){ return lvl*100; }

function addXP(amount){
  state.xp += amount;
  let leveled = false;
  while(state.xp >= xpForLevel(state.level)){
    state.xp -= xpForLevel(state.level);
    state.level++;
    leveled = true;
  }
  if(leveled){ toast(`🎉 Новый уровень: ${state.level}!`); BexruzFX.confetti(60); }
  checkAchievements();
  saveState();
  renderHUD();
}
function addCoins(n){ state.coins = Math.max(0, state.coins+n); saveState(); renderHUD(); }
function addDiamonds(n){ state.diamonds = Math.max(0, state.diamonds+n); saveState(); renderHUD(); }

function registerGameResult(gameId, result){
  // result: 'win' | 'lose' | 'draw' | 'played'
  state.stats.totalPlayed++;
  if(!state.stats.perGame[gameId]) state.stats.perGame[gameId] = { played:0, won:0, lost:0, best:0 };
  state.stats.perGame[gameId].played++;
  if(result === 'win'){ state.stats.totalWon++; state.stats.perGame[gameId].won++; }
  if(result === 'lose'){ state.stats.totalLost++; state.stats.perGame[gameId].lost++; }
  saveState();
  checkAchievements();
  renderStatsView();
}
function registerScore(gameId, score){
  if(!state.stats.perGame[gameId]) state.stats.perGame[gameId] = { played:0, won:0, lost:0, best:0 };
  if(score > state.stats.perGame[gameId].best) state.stats.perGame[gameId].best = score;
  saveState();
}

function checkAchievements(){
  let unlockedNew = false;
  for(const a of ACHIEVEMENTS){
    if(!state.achievements[a.id] && a.cond(state)){
      state.achievements[a.id] = true;
      unlockedNew = true;
      toast(`🏆 Достижение: ${a.name}`);
    }
  }
  if(unlockedNew){ saveState(); renderAchievements(); }
}

/* ---------------- navigation ---------------- */
function showSection(id){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.section===id));
  if(id==='profile') renderProfileView();
  if(id==='shop') renderShopView();
  if(id==='wheel') renderWheelView();
  if(id==='chat') renderChatView();
  if(id==='stats') renderStatsView();
  if(id==='settings') renderSettingsView();
}

document.getElementById('main-nav').addEventListener('click', e=>{
  const btn = e.target.closest('.nav-item');
  if(btn) showSection(btn.dataset.section);
});
document.body.addEventListener('click', e=>{
  const g = e.target.closest('[data-goto]');
  if(g) showSection(g.dataset.goto);
});

/* ---------------- HUD ---------------- */
function renderHUD(){
  document.getElementById('hud-nick').textContent = state.nick;
  document.getElementById('hud-avatar').textContent = state.avatar;
  document.getElementById('hud-coins').textContent = state.coins;
  document.getElementById('hud-diamonds').textContent = state.diamonds;
  document.getElementById('hud-lvl').textContent = 'LVL '+state.level;
  const pct = Math.min(100, (state.xp/xpForLevel(state.level))*100);
  document.getElementById('hud-xpfill').style.width = pct+'%';
}

/* ---------------- home ---------------- */
function renderHome(){
  const grid = document.getElementById('home-quick');
  grid.innerHTML = GAMES.slice(0,4).map(g=>`
    <div class="quick-card" data-open-game="${g.id}">
      <span class="qc-ico">${g.ico}</span>
      <span class="qc-name">${g.name}</span>
    </div>`).join('');
}

/* ---------------- games grid ---------------- */
function renderGamesGrid(){
  const grid = document.getElementById('games-grid');
  grid.innerHTML = GAMES.map(g=>{
    const best = state.stats.perGame[g.id]?.best || 0;
    return `<div class="game-card" data-open-game="${g.id}">
      <span class="game-ico">${g.ico}</span>
      <div class="game-name">${g.name}</div>
      <div class="game-desc">${g.desc}</div>
      ${best ? `<div class="game-best">Рекорд: ${best}</div>` : ''}
    </div>`;
  }).join('');
}

document.body.addEventListener('click', e=>{
  const card = e.target.closest('[data-open-game]');
  if(card) openGame(card.dataset.openGame);
});

/* ---------------- stage / game modal ---------------- */
const stageOverlay = document.getElementById('stage-overlay');
const stageBody = document.getElementById('stage-body');
const stageTitle = document.getElementById('stage-title');

function openGame(id){
  const meta = GAMES.find(g=>g.id===id);
  stageTitle.textContent = meta.ico+' '+meta.name;
  stageBody.innerHTML = '';
  stageOverlay.classList.add('open');
  if(window.BexruzGames && window.BexruzGames[id]){
    window.BexruzGames[id](stageBody);
  } else {
    stageBody.innerHTML = '<p>Игра скоро появится 🚧</p>';
  }
}
document.getElementById('stage-close').addEventListener('click', closeGame);
function closeGame(){
  stageOverlay.classList.remove('open');
  stageBody.innerHTML = '';
  if(window.BexruzGames && window.BexruzGames._cleanup){ window.BexruzGames._cleanup(); }
}
stageOverlay.addEventListener('click', e=>{ if(e.target===stageOverlay) closeGame(); });

/* ---------------- profile ---------------- */
function renderAchievements(){
  const list = document.getElementById('achv-list');
  if(!list) return;
  list.innerHTML = ACHIEVEMENTS.map(a=>`
    <div class="achv ${state.achievements[a.id]?'unlocked':''}">
      <span class="achv-ico">${a.ico}</span>
      <div><div class="achv-name">${a.name}</div><div class="achv-desc">${a.desc}</div></div>
    </div>`).join('');
}

function renderProfileView(){
  document.getElementById('profile-avatar').textContent = state.avatar;
  document.getElementById('nick-input').value = state.nick;
  document.getElementById('profile-lvl').textContent = 'Уровень '+state.level;
  document.getElementById('profile-xp').textContent = `${state.xp} / ${xpForLevel(state.level)} XP`;
  document.getElementById('profile-xpfill').style.width = Math.min(100,(state.xp/xpForLevel(state.level))*100)+'%';
  renderAchievements();
  const ms = document.getElementById('profile-mini-stats');
  ms.innerHTML = `
    <div class="mini-stat"><b>${state.stats.totalPlayed}</b><span>Всего игр</span></div>
    <div class="mini-stat"><b>${state.stats.totalWon}</b><span>Побед</span></div>
    <div class="mini-stat"><b>${state.stats.totalLost}</b><span>Поражений</span></div>
    <div class="mini-stat"><b>${state.level}</b><span>Уровень</span></div>
  `;
}
document.getElementById('nick-input').addEventListener('change', e=>{
  state.nick = e.target.value.trim() || 'Игрок';
  saveState(); renderHUD();
  toast('Никнейм обновлён');
});

/* ---------------- shop ---------------- */
let currentShopTab = 'themes';
document.querySelectorAll('.shop-tab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.shop-tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    currentShopTab = tab.dataset.tab;
    renderShopView();
  });
});

function ownsItem(item){
  if(item.type==='theme') return state.ownedThemes.includes(item.id) || item.price===0;
  if(item.type==='avatar') return state.ownedAvatars.includes(item.id);
  if(item.type==='effect') return state.ownedEffects.includes(item.id) || item.price===0;
  if(item.type==='skin') return state.ownedSkins.includes(item.id);
}
function isActiveItem(item){
  if(item.type==='theme') return ('accent-'+state.activeAccent)===item.id;
  if(item.type==='avatar') return state.avatar===item.id;
  if(item.type==='effect') return state.activeEffect===item.id;
  if(item.type==='skin') return state.activeSkin===item.id;
}

function renderShopView(){
  const grid = document.getElementById('shop-grid');
  const items = SHOP_ITEMS[currentShopTab] || [];
  grid.innerHTML = items.map(item=>{
    const owned = ownsItem(item);
    const active = isActiveItem(item);
    const priceLabel = item.price===0 ? 'Бесплатно' : `${item.price} ${item.priceType==='coins'?'💰':'💎'}`;
    let btnLabel = owned ? (active ? 'Активно' : 'Выбрать') : 'Купить';
    return `<div class="shop-item ${owned?'owned':''} ${active?'active-item':''}" data-shop-id="${item.id}" data-shop-tab="${currentShopTab}">
      <span class="si-ico">${item.ico}</span>
      <div class="si-name">${item.name}</div>
      <div class="si-price">${priceLabel}</div>
      <button class="btn btn-primary">${btnLabel}</button>
    </div>`;
  }).join('');
}

document.getElementById('shop-grid').addEventListener('click', e=>{
  const card = e.target.closest('[data-shop-id]');
  if(!card) return;
  const tab = card.dataset.shopTab;
  const item = SHOP_ITEMS[tab].find(i=>i.id===card.dataset.shopId);
  buyOrSelectItem(item);
});

function buyOrSelectItem(item){
  const owned = ownsItem(item);
  if(!owned){
    const balance = item.priceType==='coins' ? state.coins : state.diamonds;
    if(balance < item.price){ toast('Недостаточно средств 😕'); return; }
    if(item.priceType==='coins') addCoins(-item.price); else addDiamonds(-item.price);
    if(item.type==='theme') state.ownedThemes.push(item.id);
    if(item.type==='avatar') state.ownedAvatars.push(item.id);
    if(item.type==='effect') state.ownedEffects.push(item.id);
    if(item.type==='skin') state.ownedSkins.push(item.id);
    toast('Покупка совершена! ✅');
  }
  // activate
  if(item.type==='theme'){ state.activeAccent = item.id.replace('accent-',''); document.body.dataset.accent = state.activeAccent; }
  if(item.type==='avatar'){ state.avatar = item.id; }
  if(item.type==='effect'){ state.activeEffect = item.id; applyWeatherFx(item.id); }
  if(item.type==='skin'){ state.activeSkin = item.id; }
  saveState(); renderHUD(); renderShopView(); checkAchievements();
}

/* ---------------- wheel of fortune ---------------- */
function buildWheelSVG(){
  const svg = document.getElementById('wheel-svg');
  const n = WHEEL_PRIZES.length;
  const cx=200, cy=200, r=190;
  let parts = '';
  for(let i=0;i<n;i++){
    const a0 = (i/n)*2*Math.PI - Math.PI/2;
    const a1 = ((i+1)/n)*2*Math.PI - Math.PI/2;
    const x0 = cx + r*Math.cos(a0), y0 = cy + r*Math.sin(a0);
    const x1 = cx + r*Math.cos(a1), y1 = cy + r*Math.sin(a1);
    parts += `<path d="M${cx},${cy} L${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1} Z" fill="${WHEEL_PRIZES[i].color}" fill-opacity="0.85" stroke="#0a0a16" stroke-width="2"/>`;
    const mid = (a0+a1)/2;
    const tx = cx + (r*0.62)*Math.cos(mid), ty = cy + (r*0.62)*Math.sin(mid);
    parts += `<text x="${tx}" y="${ty}" font-size="13" fill="#0a0a16" font-family="Rajdhani, sans-serif" font-weight="700" text-anchor="middle" transform="rotate(${(mid*180/Math.PI)+90} ${tx} ${ty})">${WHEEL_PRIZES[i].label}</text>`;
  }
  svg.innerHTML = parts;
}

function renderWheelView(){
  buildWheelSVG();
  const now = Date.now();
  const dayMs = 24*60*60*1000;
  const canSpin = (now - state.lastWheelSpin) >= dayMs;
  const btn = document.getElementById('wheel-spin-btn');
  btn.disabled = !canSpin;
  btn.style.opacity = canSpin ? '1' : '.5';
  const timerEl = document.getElementById('wheel-timer');
  if(canSpin){ timerEl.textContent = 'Доступно бесплатное вращение!'; }
  else{
    const remain = dayMs - (now - state.lastWheelSpin);
    const h = Math.floor(remain/3600000), m = Math.floor((remain%3600000)/60000);
    timerEl.textContent = `Следующее вращение через ${h}ч ${m}м`;
  }
}

let wheelSpinning = false;
document.getElementById('wheel-spin-btn').addEventListener('click', ()=>{
  if(wheelSpinning) return;
  const now = Date.now();
  if((now - state.lastWheelSpin) < 24*60*60*1000) return;
  wheelSpinning = true;
  const n = WHEEL_PRIZES.length;
  const idx = Math.floor(Math.random()*n);
  const sliceDeg = 360/n;
  const targetDeg = 360*6 + (360 - (idx*sliceDeg + sliceDeg/2));
  const svg = document.getElementById('wheel-svg');
  svg.style.transform = `rotate(${targetDeg}deg)`;
  setTimeout(()=>{
    const prize = WHEEL_PRIZES[idx];
    if(prize.type==='coins') addCoins(prize.amount); else addDiamonds(prize.amount);
    toast(`🎉 Вы выиграли: ${prize.label}!`);
    BexruzFX.confetti(100);
    state.lastWheelSpin = Date.now();
    saveState();
    checkAchievements();
    wheelSpinning = false;
    renderWheelView();
  }, 4100);
});
setInterval(()=>{ if(document.getElementById('view-wheel').classList.contains('active')) renderWheelView(); }, 60000);

/* ---------------- chat ---------------- */
const CHAT_EMOJIS = ['😀','😂','😎','🔥','👍','❤️','🎮','🏆','💰','😢','😡','🤔'];
const BOT_NAMES = ['NeoPlayer','ShadowFox','GG_Master','PixelQueen','ByteRunner'];
const BOT_LINES = ['Кто-нибудь играл в змейку сегодня?', 'Только что выбил рекорд в арканоиде 🔥', 'Колесо удачи дало мне 3 алмаза!', 'ИИ в крестики-нолики реально сложный 😅', 'Го в шутер, кто со мной?', 'Новый скин в магазине огонь 💎'];

function renderChatView(){
  const log = document.getElementById('chat-log');
  log.innerHTML = state.chatMessages.map(m=>`
    <div class="chat-msg ${m.me?'me':''}">
      <div><div class="cm-name">${m.name}</div><div class="cm-text">${m.text}</div></div>
    </div>`).join('');
  log.scrollTop = log.scrollHeight;
  const emojiRow = document.getElementById('chat-emojis');
  if(!emojiRow.childElementCount){
    emojiRow.innerHTML = CHAT_EMOJIS.map(e=>`<span data-emoji="${e}">${e}</span>`).join('');
  }
}
document.getElementById('chat-emojis').addEventListener('click', e=>{
  const em = e.target.closest('[data-emoji]');
  if(em) document.getElementById('chat-input').value += em.dataset.emoji;
});
document.getElementById('chat-form').addEventListener('submit', e=>{
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if(!text) return;
  state.chatMessages.push({ name: state.nick, text, me:true, ts:Date.now() });
  if(state.chatMessages.length > 100) state.chatMessages.shift();
  input.value='';
  saveState();
  renderChatView();
  checkAchievements();
  // simulated bot reply
  setTimeout(()=>{
    const bot = BOT_NAMES[Math.floor(Math.random()*BOT_NAMES.length)];
    const line = BOT_LINES[Math.floor(Math.random()*BOT_LINES.length)];
    state.chatMessages.push({ name:bot, text:line, me:false, ts:Date.now() });
    saveState();
    if(document.getElementById('view-chat').classList.contains('active')) renderChatView();
  }, 900+Math.random()*1200);
});

/* ---------------- stats ---------------- */
function renderStatsView(){
  const grid = document.getElementById('stats-grid');
  const minutes = Math.floor(state.stats.timeOnSite/60);
  grid.innerHTML = `
    <div class="stat-card"><b>${state.stats.totalPlayed}</b><span>Игр сыграно</span></div>
    <div class="stat-card"><b>${state.stats.totalWon}</b><span>Побед</span></div>
    <div class="stat-card"><b>${state.stats.totalLost}</b><span>Поражений</span></div>
    <div class="stat-card"><b>${minutes}</b><span>Минут на сайте</span></div>
  `;
  const recEl = document.getElementById('records-list');
  recEl.innerHTML = GAMES.map(g=>{
    const rec = state.stats.perGame[g.id];
    return `<div class="record-row"><span>${g.ico} ${g.name}</span><b>${rec?rec.best:0}</b></div>`;
  }).join('');
}
setInterval(()=>{ state.stats.timeOnSite++; saveState(); }, 1000);

/* ---------------- settings ---------------- */
function applyWeatherFx(id){
  if(id==='snow') BexruzFX.startSnow();
  else if(id==='rain') BexruzFX.startRain();
  else BexruzFX.stopAll();
}

function renderSettingsView(){
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn.textContent = state.settings.theme==='dark' ? '🌙 Тёмная' : '☀️ Светлая';
  themeBtn.classList.toggle('on', state.settings.theme==='dark');

  const dotsWrap = document.getElementById('accent-dots');
  const accentColors = { cyan:'#29f6ff', magenta:'#ff3ea5', lime:'#d4ff3d', gold:'#ffcf4d' };
  dotsWrap.innerHTML = Object.keys(accentColors).map(key=>{
    const owned = key==='cyan' || state.ownedThemes.includes('accent-'+key);
    return `<div class="color-dot ${state.activeAccent===key?'selected':''}" style="background:${accentColors[key]}; ${owned?'':'opacity:.3;cursor:not-allowed;'}" data-accent="${key}" title="${owned?'':'Куплено в магазине'}"></div>`;
  }).join('');

  const musicBtn2 = document.getElementById('music-toggle-2');
  musicBtn2.textContent = state.settings.musicOn ? '🔊 Музыка вкл.' : '🔇 Музыка выкл.';
  musicBtn2.classList.toggle('on', state.settings.musicOn);

  document.getElementById('volume-slider').value = state.settings.volume;

  const fxWrap = document.getElementById('fx-checks');
  const fxOptions = [ ['particlesOn','Частицы на фоне'], ['weather_none','Без погодного эффекта'], ['weather_snow','❄️ Снег'], ['weather_rain','🌧️ Дождь'] ];
  fxWrap.innerHTML = fxOptions.map(([key,label])=>{
    let checked = false;
    if(key==='particlesOn') checked = state.settings.particlesOn;
    else checked = state.settings.weatherFx === key.replace('weather_','');
    return `<label><input type="checkbox" data-fx="${key}" ${checked?'checked':''}> ${label}</label>`;
  }).join('');
}

document.getElementById('theme-toggle').addEventListener('click', ()=>{
  state.settings.theme = state.settings.theme==='dark' ? 'light' : 'dark';
  document.body.dataset.theme = state.settings.theme;
  saveState(); renderSettingsView();
});

document.getElementById('accent-dots').addEventListener('click', e=>{
  const dot = e.target.closest('[data-accent]');
  if(!dot) return;
  const key = dot.dataset.accent;
  const owned = key==='cyan' || state.ownedThemes.includes('accent-'+key);
  if(!owned){ toast('Сначала купите эту тему в магазине 🛒'); return; }
  state.activeAccent = key;
  document.body.dataset.accent = key;
  saveState(); renderSettingsView();
});

function toggleMusic(on){
  const audio = document.getElementById('bgm');
  state.settings.musicOn = on;
  if(on){ audio.volume = state.settings.volume/100; audio.play().catch(()=>{}); }
  else{ audio.pause(); }
  saveState();
  document.getElementById('music-toggle').textContent = on? '🔊 Музыка' : '🔇 Музыка';
  document.getElementById('music-toggle').classList.toggle('on', on);
  const btn2 = document.getElementById('music-toggle-2');
  if(btn2){ btn2.textContent = on ? '🔊 Музыка вкл.' : '🔇 Музыка выкл.'; btn2.classList.toggle('on', on); }
}
document.getElementById('music-toggle').addEventListener('click', ()=> toggleMusic(!state.settings.musicOn));
document.getElementById('music-toggle-2').addEventListener('click', ()=> toggleMusic(!state.settings.musicOn));
document.getElementById('volume-slider').addEventListener('input', e=>{
  state.settings.volume = +e.target.value;
  document.getElementById('bgm').volume = state.settings.volume/100;
  saveState();
});

document.getElementById('fx-checks').addEventListener('change', e=>{
  const key = e.target.dataset.fx;
  if(key==='particlesOn'){
    state.settings.particlesOn = e.target.checked;
    document.getElementById('bg-particles').style.display = state.settings.particlesOn ? 'block' : 'none';
  } else {
    const weather = key.replace('weather_','');
    state.settings.weatherFx = weather;
    applyWeatherFx(weather==='none' ? 'none' : weather);
    renderSettingsView();
  }
  saveState();
});

/* ---------------- init ---------------- */
function init(){
  document.body.dataset.theme = state.settings.theme;
  document.body.dataset.accent = state.activeAccent;
  document.getElementById('bg-particles').style.display = state.settings.particlesOn ? 'block' : 'none';
  applyWeatherFx(state.settings.weatherFx);
  renderHUD();
  renderHome();
  renderGamesGrid();
  renderAchievements();
  checkAchievements();
  if(state.chatMessages.length === 0){
    state.chatMessages.push({ name:'Система', text:'Добро пожаловать в общий чат BEXRUZ GAMES! 👋', me:false, ts:Date.now() });
    saveState();
  }
}
init();