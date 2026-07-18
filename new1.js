/* ============================================================
   BEXRUZ GAMES — game implementations
   Each function receives the stage container element and builds
   its own UI + logic. window.BexruzGames._cleanup() is called by
   app.js when the modal closes, to stop loops / remove listeners.
   ============================================================ */

window.BexruzGames = (function(){
  let activeCleanup = null;
  function setCleanup(fn){ activeCleanup = fn; }
  function cleanup(){ if(activeCleanup){ activeCleanup(); activeCleanup = null; } }

  /* ===================== 1. Угадай число ===================== */
  function guess(root){
    let secret = Math.floor(Math.random()*100)+1;
    let attempts = 0;
    root.innerHTML = `
      <p>Я загадал число от 1 до 100. Попробуй угадать!</p>
      <div class="g-row">
        <input type="number" min="1" max="100" class="guess-input" id="guess-val" placeholder="?">
        <button class="g-btn" id="guess-btn">Проверить</button>
      </div>
      <div class="g-score" id="guess-hint">Попыток: 0</div>
    `;
    const input = root.querySelector('#guess-val');
    const hint = root.querySelector('#guess-hint');
    function check(){
      const val = +input.value;
      if(!val || val<1 || val>100) return;
      attempts++;
      if(val === secret){
        const score = Math.max(10, 200 - attempts*10);
        hint.textContent = `🎉 Угадал за ${attempts} попыток! +${score} XP`;
        addXP(score); addCoins(Math.floor(score/2));
        registerGameResult('guess','win');
        registerScore('guess', score);
        BexruzFX.confetti(50);
        secret = Math.floor(Math.random()*100)+1; attempts = 0;
      } else {
        hint.textContent = (val < secret ? '📈 Больше!' : '📉 Меньше!') + ` Попыток: ${attempts}`;
      }
      input.value=''; input.focus();
    }
    root.querySelector('#guess-btn').addEventListener('click', check);
    input.addEventListener('keydown', e=>{ if(e.key==='Enter') check(); });
    setCleanup(()=>{});
  }

  /* ===================== 2. Камень-ножницы-бумага ===================== */
  function rps(root){
    const options = [ ['✊','Камень'], ['✋','Бумага'], ['✌️','Ножницы'] ];
    let wins=0, losses=0, draws=0;
    root.innerHTML = `
      <div class="rps-choices" id="rps-choices">
        ${options.map((o,i)=>`<button class="rps-choice" data-i="${i}">${o[0]}</button>`).join('')}
      </div>
      <div class="g-score" id="rps-result">Выбери ход</div>
      <div class="g-row"><span>Побед: <b id="rps-w">0</b></span><span>Ничьих: <b id="rps-d">0</b></span><span>Поражений: <b id="rps-l">0</b></span></div>
    `;
    root.querySelector('#rps-choices').addEventListener('click', e=>{
      const btn = e.target.closest('[data-i]');
      if(!btn) return;
      const me = +btn.dataset.i;
      const ai = Math.floor(Math.random()*3);
      let outcome;
      if(me===ai) outcome='draw';
      else if((me===0&&ai===2)||(me===1&&ai===0)||(me===2&&ai===1)) outcome='win';
      else outcome='lose';
      const resEl = root.querySelector('#rps-result');
      resEl.textContent = `Ты: ${options[me][0]}  vs  ИИ: ${options[ai][0]} — ${outcome==='win'?'Победа! 🎉':outcome==='lose'?'Поражение 😢':'Ничья 🤝'}`;
      if(outcome==='win'){ wins++; addXP(15); addCoins(10); registerGameResult('rps','win'); BexruzFX.confetti(30); }
      if(outcome==='lose'){ losses++; registerGameResult('rps','lose'); }
      if(outcome==='draw'){ draws++; registerGameResult('rps','draw'); }
      root.querySelector('#rps-w').textContent = wins;
      root.querySelector('#rps-d').textContent = draws;
      root.querySelector('#rps-l').textContent = losses;
      registerScore('rps', wins*10);
    });
    setCleanup(()=>{});
  }

  /* ===================== 3. Крестики-нолики (с ИИ minimax) ===================== */
  function tictactoe(root){
    let board = Array(9).fill(null);
    let gameOver = false;
    root.innerHTML = `<div class="ttt-board" id="ttt-board"></div><div class="g-score" id="ttt-status">Твой ход (❌)</div><button class="g-btn" id="ttt-reset">Заново</button>`;
    const boardEl = root.querySelector('#ttt-board');
    const statusEl = root.querySelector('#ttt-status');

    function renderBoard(){
      boardEl.innerHTML = board.map((c,i)=>`<div class="ttt-cell" data-i="${i}">${c?(c==='X'?'❌':'⭕'):''}</div>`).join('');
    }
    function winner(b){
      const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
      for(const [a,b1,c] of lines){ if(b[a] && b[a]===b[b1] && b[a]===b[c]) return b[a]; }
      if(b.every(x=>x)) return 'draw';
      return null;
    }
    function minimax(b, isMax){
      const w = winner(b);
      if(w==='X') return -10;
      if(w==='O') return 10;
      if(w==='draw') return 0;
      let best = isMax ? -Infinity : Infinity;
      for(let i=0;i<9;i++){
        if(!b[i]){
          b[i] = isMax ? 'O' : 'X';
          const score = minimax(b, !isMax);
          b[i] = null;
          best = isMax ? Math.max(best,score) : Math.min(best,score);
        }
      }
      return best;
    }
    function aiMove(){
      let bestScore = -Infinity, bestMove = -1;
      for(let i=0;i<9;i++){
        if(!board[i]){
          board[i] = 'O';
          const score = minimax(board, false);
          board[i] = null;
          if(score > bestScore){ bestScore = score; bestMove = i; }
        }
      }
      if(bestMove>=0) board[bestMove] = 'O';
    }
    function afterMove(){
      renderBoard();
      const w = winner(board);
      if(w){
        gameOver = true;
        if(w==='X'){ statusEl.textContent='🎉 Ты выиграл!'; addXP(40); addCoins(25); registerGameResult('tictactoe','win'); BexruzFX.confetti(60); }
        else if(w==='O'){ statusEl.textContent='😢 ИИ выиграл'; registerGameResult('tictactoe','lose'); }
        else { statusEl.textContent='🤝 Ничья'; registerGameResult('tictactoe','draw'); }
        return;
      }
      statusEl.textContent = 'Твой ход (❌)';
    }
    function onClick(e){
      if(gameOver) return;
      const cell = e.target.closest('[data-i]');
      if(!cell) return;
      const i = +cell.dataset.i;
      if(board[i]) return;
      board[i] = 'X';
      const w1 = winner(board);
      if(w1){ afterMove(); return; }
      statusEl.textContent = 'Ход ИИ...';
      renderBoard();
      setTimeout(()=>{ aiMove(); afterMove(); }, 350);
    }
    function reset(){ board = Array(9).fill(null); gameOver=false; renderBoard(); statusEl.textContent='Твой ход (❌)'; }
    boardEl.addEventListener('click', onClick);
    root.querySelector('#ttt-reset').addEventListener('click', reset);
    renderBoard();
    setCleanup(()=>{});
  }

  /* ===================== 4. Змейка ===================== */
  function snake(root){
    root.innerHTML = `<canvas class="g-canvas" id="snake-canvas" width="360" height="360"></canvas>
      <div class="g-score">Счёт: <span id="snake-score">0</span></div>
      <div class="g-row"><button class="g-btn" id="snake-start">Старт</button></div>
      <p style="font-size:12px;color:var(--ink-500)">Управление: стрелки / WASD</p>`;
    const canvas = root.querySelector('#snake-canvas');
    const ctx = canvas.getContext('2d');
    const cell = 18, cols = 20, rows = 20;
    let snakeBody, dir, nextDir, food, score, loopId, running=false;

    function reset(){
      snakeBody = [{x:10,y:10},{x:9,y:10},{x:8,y:10}];
      dir = {x:1,y:0}; nextDir = {x:1,y:0};
      food = spawnFood();
      score = 0;
      root.querySelector('#snake-score').textContent = score;
    }
    function spawnFood(){
      let f;
      do{ f = {x:Math.floor(Math.random()*cols), y:Math.floor(Math.random()*rows)}; }
      while(snakeBody.some(s=>s.x===f.x&&s.y===f.y));
      return f;
    }
    function draw(){
      ctx.fillStyle = '#0a0a16'; ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle = '#ff3ea5';
      ctx.fillRect(food.x*cell, food.y*cell, cell-1, cell-1);
      snakeBody.forEach((s,i)=>{
        ctx.fillStyle = i===0 ? '#29f6ff' : '#1fb8c4';
        ctx.fillRect(s.x*cell, s.y*cell, cell-1, cell-1);
      });
    }
    function tick(){
      dir = nextDir;
      const head = { x: snakeBody[0].x+dir.x, y: snakeBody[0].y+dir.y };
      if(head.x<0||head.x>=cols||head.y<0||head.y>=rows|| snakeBody.some(s=>s.x===head.x&&s.y===head.y)){
        endGame(); return;
      }
      snakeBody.unshift(head);
      if(head.x===food.x && head.y===food.y){
        score++; root.querySelector('#snake-score').textContent = score;
        food = spawnFood();
      } else {
        snakeBody.pop();
      }
      draw();
    }
    function endGame(){
      running = false; clearInterval(loopId);
      registerGameResult('snake','lose');
      registerScore('snake', score*10);
      addXP(score*3); addCoins(score*2);
      toast(`🐍 Игра окончена! Счёт: ${score}`);
    }
    function keyHandler(e){
      const map = { ArrowUp:{x:0,y:-1}, ArrowDown:{x:0,y:1}, ArrowLeft:{x:-1,y:0}, ArrowRight:{x:1,y:0},
        w:{x:0,y:-1}, s:{x:0,y:1}, a:{x:-1,y:0}, d:{x:1,y:0} };
      const nd = map[e.key];
      if(nd && !(nd.x===-dir.x && nd.y===-dir.y)) nextDir = nd;
    }
    document.addEventListener('keydown', keyHandler);
    root.querySelector('#snake-start').addEventListener('click', ()=>{
      if(running) return;
      reset(); draw(); running = true;
      loopId = setInterval(tick, 130);
    });
    reset(); draw();
    setCleanup(()=>{ clearInterval(loopId); document.removeEventListener('keydown', keyHandler); });
  }

  /* ===================== 5. Арканоид ===================== */
  function arkanoid(root){
    root.innerHTML = `<canvas class="g-canvas" id="arc-canvas" width="360" height="420"></canvas>
      <div class="g-score">Счёт: <span id="arc-score">0</span> | Жизни: <span id="arc-lives">3</span></div>
      <div class="g-row"><button class="g-btn" id="arc-start">Старт</button></div>
      <p style="font-size:12px;color:var(--ink-500)">Управление: мышь или стрелки</p>`;
    const canvas = root.querySelector('#arc-canvas');
    const ctx = canvas.getContext('2d');
    let paddleX, ballX, ballY, ballDX, ballDY, bricks, score, lives, running=false, raf;
    const paddleW=70, paddleH=10, ballR=6, brickRows=4, brickCols=8, brickW=38, brickH=14, brickGap=4, brickOffsetTop=30, brickOffsetLeft=8;

    function initGame(){
      paddleX = canvas.width/2 - paddleW/2;
      ballX = canvas.width/2; ballY = canvas.height-40;
      ballDX = 2.6; ballDY = -2.6;
      score = 0; lives = 3;
      bricks = [];
      for(let r=0;r<brickRows;r++){ bricks[r]=[]; for(let c=0;c<brickCols;c++){ bricks[r][c] = 1; } }
      root.querySelector('#arc-score').textContent = score;
      root.querySelector('#arc-lives').textContent = lives;
    }
    function drawBricks(){
      const colors = ['#29f6ff','#ff3ea5','#d4ff3d','#ffcf4d'];
      for(let r=0;r<brickRows;r++) for(let c=0;c<brickCols;c++){
        if(bricks[r][c]){
          const bx = c*(brickW+brickGap)+brickOffsetLeft, by = r*(brickH+brickGap)+brickOffsetTop;
          ctx.fillStyle = colors[r%colors.length];
          ctx.fillRect(bx,by,brickW,brickH);
        }
      }
    }
    function draw(){
      ctx.fillStyle='#0a0a16'; ctx.fillRect(0,0,canvas.width,canvas.height);
      drawBricks();
      ctx.fillStyle='#29f6ff'; ctx.beginPath(); ctx.arc(ballX,ballY,ballR,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#e9e9fb'; ctx.fillRect(paddleX, canvas.height-paddleH-6, paddleW, paddleH);
    }
    function collide(){
      if(ballX < ballR || ballX > canvas.width-ballR) ballDX *= -1;
      if(ballY < ballR) ballDY *= -1;
      if(ballY > canvas.height-paddleH-6-ballR && ballY < canvas.height-6 && ballX > paddleX && ballX < paddleX+paddleW){
        ballDY *= -1;
        const hit = (ballX-(paddleX+paddleW/2))/(paddleW/2);
        ballDX = hit*3.5;
      }
      if(ballY > canvas.height){
        lives--; root.querySelector('#arc-lives').textContent = lives;
        if(lives<=0){ endGame(false); return; }
        ballX = canvas.width/2; ballY = canvas.height-40; ballDX=2.6; ballDY=-2.6;
      }
      for(let r=0;r<brickRows;r++) for(let c=0;c<brickCols;c++){
        if(bricks[r][c]){
          const bx = c*(brickW+brickGap)+brickOffsetLeft, by = r*(brickH+brickGap)+brickOffsetTop;
          if(ballX > bx && ballX < bx+brickW && ballY-ballR < by+brickH && ballY+ballR > by){
            bricks[r][c] = 0; ballDY *= -1; score += 10;
            root.querySelector('#arc-score').textContent = score;
            if(bricks.flat().every(b=>!b)) endGame(true);
          }
        }
      }
    }
    function loop(){
      if(!running) return;
      ballX += ballDX; ballY += ballDY;
      collide(); draw();
      raf = requestAnimationFrame(loop);
    }
    function endGame(won){
      running=false; cancelAnimationFrame(raf);
      registerGameResult('arkanoid', won?'win':'lose');
      registerScore('arkanoid', score);
      addXP(Math.floor(score/2)+ (won?50:0)); addCoins(Math.floor(score/3));
      toast(won ? `🧱 Все кирпичи разбиты! Счёт: ${score}` : `💥 Игра окончена. Счёт: ${score}`);
      if(won) BexruzFX.confetti(80);
    }
    function mouseMove(e){
      const rect = canvas.getBoundingClientRect();
      paddleX = e.clientX - rect.left - paddleW/2;
      paddleX = Math.max(0, Math.min(canvas.width-paddleW, paddleX));
    }
    function keyHandler(e){
      if(e.key==='ArrowLeft') paddleX = Math.max(0, paddleX-24);
      if(e.key==='ArrowRight') paddleX = Math.min(canvas.width-paddleW, paddleX+24);
    }
    canvas.addEventListener('mousemove', mouseMove);
    document.addEventListener('keydown', keyHandler);
    root.querySelector('#arc-start').addEventListener('click', ()=>{
      if(running) return;
      initGame(); running=true; raf = requestAnimationFrame(loop);
    });
    initGame(); draw();
    setCleanup(()=>{ running=false; cancelAnimationFrame(raf); canvas.removeEventListener('mousemove', mouseMove); document.removeEventListener('keydown', keyHandler); });
  }

  /* ===================== 6. Космический шутер ===================== */
  function shooter(root){
    root.innerHTML = `<canvas class="g-canvas" id="sh-canvas" width="360" height="440"></canvas>
      <div class="g-score">Счёт: <span id="sh-score">0</span> | Жизни: <span id="sh-lives">3</span></div>
      <div class="g-row"><button class="g-btn" id="sh-start">Старт</button></div>
      <p style="font-size:12px;color:var(--ink-500)">Управление: ← → и Пробел (стрельба)</p>`;
    const canvas = root.querySelector('#sh-canvas');
    const ctx = canvas.getContext('2d');
    let shipX, bullets, asteroids, score, lives, running=false, raf, spawnTimer, keys={};

    function initGame(){
      shipX = canvas.width/2 - 15;
      bullets = []; asteroids = []; score = 0; lives = 3; spawnTimer = 0;
      root.querySelector('#sh-score').textContent = score;
      root.querySelector('#sh-lives').textContent = lives;
    }
    function draw(){
      ctx.fillStyle='#0a0a16'; ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle='#29f6ff';
      ctx.beginPath(); ctx.moveTo(shipX+15, canvas.height-40); ctx.lineTo(shipX, canvas.height-10); ctx.lineTo(shipX+30, canvas.height-10); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#ffcf4d';
      bullets.forEach(b=> ctx.fillRect(b.x-2, b.y-8, 4, 8));
      ctx.fillStyle='#ff3ea5';
      asteroids.forEach(a=>{ ctx.beginPath(); ctx.arc(a.x,a.y,a.r,0,Math.PI*2); ctx.fill(); });
    }
    function update(){
      if(keys['ArrowLeft']) shipX = Math.max(0, shipX-5);
      if(keys['ArrowRight']) shipX = Math.min(canvas.width-30, shipX+5);
      bullets.forEach(b=> b.y -= 7);
      bullets = bullets.filter(b=>b.y>-10);
      spawnTimer++;
      if(spawnTimer > 40){
        spawnTimer = 0;
        asteroids.push({ x: Math.random()*canvas.width, y:-10, r: 12+Math.random()*10, vy: 1.2+Math.random()*1.5 });
      }
      asteroids.forEach(a=> a.y += a.vy);
      for(let i=asteroids.length-1;i>=0;i--){
        const a = asteroids[i];
        for(let j=bullets.length-1;j>=0;j--){
          const b = bullets[j];
          const dx=a.x-b.x, dy=a.y-b.y;
          if(Math.sqrt(dx*dx+dy*dy) < a.r){
            asteroids.splice(i,1); bullets.splice(j,1); score += 10;
            root.querySelector('#sh-score').textContent = score;
            break;
          }
        }
      }
      for(let i=asteroids.length-1;i>=0;i--){
        if(asteroids[i].y > canvas.height+10){
          asteroids.splice(i,1); lives--; root.querySelector('#sh-lives').textContent = lives;
          if(lives<=0){ endGame(); return; }
        }
      }
    }
    function loop(){
      if(!running) return;
      update(); draw();
      raf = requestAnimationFrame(loop);
    }
    function endGame(){
      running=false; cancelAnimationFrame(raf);
      registerGameResult('shooter','lose');
      registerScore('shooter', score);
      addXP(Math.floor(score/2)); addCoins(Math.floor(score/3));
      toast(`🚀 Игра окончена! Счёт: ${score}`);
    }
    function keyDown(e){
      keys[e.key] = true;
      if(e.key===' '){ bullets.push({x:shipX+15, y:canvas.height-40}); e.preventDefault(); }
    }
    function keyUp(e){ keys[e.key] = false; }
    document.addEventListener('keydown', keyDown);
    document.addEventListener('keyup', keyUp);
    root.querySelector('#sh-start').addEventListener('click', ()=>{
      if(running) return;
      initGame(); running=true; raf = requestAnimationFrame(loop);
    });
    initGame(); draw();
    setCleanup(()=>{ running=false; cancelAnimationFrame(raf); document.removeEventListener('keydown', keyDown); document.removeEventListener('keyup', keyUp); });
  }

  /* ===================== 7. Реакция на скорость ===================== */
  function reaction(root){
    root.innerHTML = `
      <div class="g-score" id="rt-status">Нажми «Старт», затем жди сигнал</div>
      <div id="rt-pad" style="width:280px;height:180px;border-radius:14px;background:var(--void-800);display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:20px;cursor:pointer;border:1px solid var(--void-700);">Старт</div>
      <div class="g-row"><span>Раунд: <b id="rt-round">0</b>/5</span><span>Среднее: <b id="rt-avg">-</b> мс</span></div>
    `;
    const pad = root.querySelector('#rt-pad');
    const status = root.querySelector('#rt-status');
    let state_ = 'idle', timer, tStart, results = [], round = 0;
    function startRound(){
      state_ = 'waiting';
      pad.textContent = 'Жди...';
      pad.style.background = 'var(--void-800)';
      status.textContent = 'Жди зелёный сигнал!';
      const delay = 800 + Math.random()*2200;
      timer = setTimeout(()=>{
        state_ = 'go';
        tStart = performance.now();
        pad.textContent = 'ЖМИ!';
        pad.style.background = '#d4ff3d';
        pad.style.color = '#0a0a16';
      }, delay);
    }
    pad.addEventListener('click', ()=>{
      if(state_==='idle'){ round=0; results=[]; startRound(); return; }
      if(state_==='waiting'){
        clearTimeout(timer);
        status.textContent = '❌ Слишком рано! Ещё раз.';
        pad.style.background='#ff3ea5';
        state_='idle';
        setTimeout(()=>{ pad.textContent='Старт'; pad.style.background='var(--void-800)'; pad.style.color=''; }, 700);
        return;
      }
      if(state_==='go'){
        const rt = Math.round(performance.now()-tStart);
        results.push(rt);
        round++;
        root.querySelector('#rt-round').textContent = round;
        pad.style.color='';
        if(round>=5){
          const avg = Math.round(results.reduce((a,b)=>a+b,0)/results.length);
          root.querySelector('#rt-avg').textContent = avg;
          status.textContent = `🏁 Готово! Среднее время: ${avg} мс`;
          pad.textContent = 'Старт заново';
          pad.style.background='var(--void-800)';
          const score = Math.max(10, 1000-avg);
          addXP(Math.floor(score/10)); addCoins(Math.floor(score/15));
          registerGameResult('reaction','win');
          registerScore('reaction', score);
          state_='idle';
        } else {
          status.textContent = `✅ ${rt} мс! Готовься к следующему...`;
          pad.textContent = 'Жди...';
          startRound();
        }
      }
    });
    setCleanup(()=>{ clearTimeout(timer); });
  }

  /* ===================== 8. Пятнашки (15-puzzle) ===================== */
  function puzzle(root){
    const size = 4;
    let tiles;
    root.innerHTML = `<div class="puzzle-grid" id="puzzle-grid"></div>
      <div class="g-row"><span>Ходов: <b id="puz-moves">0</b></span><button class="g-btn" id="puz-shuffle">Перемешать</button></div>`;
    const grid = root.querySelector('#puzzle-grid');
    let moves = 0;

    function isSolvable(arr){
      let inv = 0;
      const flat = arr.filter(x=>x!==0);
      for(let i=0;i<flat.length;i++) for(let j=i+1;j<flat.length;j++) if(flat[i]>flat[j]) inv++;
      return inv % 2 === 0;
    }
    function shuffle(){
      do{
        tiles = Array.from({length:size*size}, (_,i)=>i);
        for(let i=tiles.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [tiles[i],tiles[j]]=[tiles[j],tiles[i]]; }
      } while(!isSolvable(tiles) || isSolved());
      moves = 0;
      root.querySelector('#puz-moves').textContent = moves;
      render();
    }
    function isSolved(){
      for(let i=0;i<tiles.length-1;i++) if(tiles[i]!==i+1) return false;
      return true;
    }
    function render(){
      grid.innerHTML = tiles.map((t,i)=>{
        if(t===0) return `<div class="puzzle-tile empty" data-i="${i}"></div>`;
        return `<div class="puzzle-tile" data-i="${i}">${t}</div>`;
      }).join('');
    }
    grid.addEventListener('click', e=>{
      const cell = e.target.closest('[data-i]');
      if(!cell) return;
      const i = +cell.dataset.i;
      const emptyIdx = tiles.indexOf(0);
      const ri = Math.floor(i/size), rc = i%size;
      const re = Math.floor(emptyIdx/size), rce = emptyIdx%size;
      if((Math.abs(ri-re)===1 && rc===rce) || (Math.abs(rc-rce)===1 && ri===re)){
        [tiles[i], tiles[emptyIdx]] = [tiles[emptyIdx], tiles[i]];
        moves++; root.querySelector('#puz-moves').textContent = moves;
        render();
        if(isSolved()){
          const score = Math.max(20, 500-moves*3);
          toast(`🧩 Собрано за ${moves} ходов!`);
          addXP(Math.floor(score/5)); addCoins(Math.floor(score/8));
          registerGameResult('puzzle','win');
          registerScore('puzzle', score);
          BexruzFX.confetti(70);
        }
      }
    });
    root.querySelector('#puz-shuffle').addEventListener('click', shuffle);
    shuffle();
    setCleanup(()=>{});
  }

  return { guess, rps, tictactoe, snake, arkanoid, shooter, reaction, puzzle, _cleanup: cleanup };
})();