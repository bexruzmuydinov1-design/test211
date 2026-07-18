/* ============================================================
   BEXRUZ GAMES — animated particle background (constellation)
   ============================================================ */
(function(){
  const canvas = document.getElementById('bg-particles');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  const COUNT = 70;
  const LINK_DIST = 130;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function accentColor(){
    return getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#29f6ff';
  }

  function makeParticles(){
    particles = [];
    for(let i=0;i<COUNT;i++){
      particles.push({
        x: Math.random()*w,
        y: Math.random()*h,
        vx: (Math.random()-0.5)*0.35,
        vy: (Math.random()-0.5)*0.35,
        r: Math.random()*1.8+0.6
      });
    }
  }
  makeParticles();

  function step(){
    ctx.clearRect(0,0,w,h);
    const color = accentColor();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;

    for(const p of particles){
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0 || p.x > w) p.vx *= -1;
      if(p.y < 0 || p.y > h) p.vy *= -1;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    }

    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const dx = a.x-b.x, dy = a.y-b.y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        if(dist < LINK_DIST){
          ctx.globalAlpha = (1 - dist/LINK_DIST) * 0.35;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(step);
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduceMotion){ requestAnimationFrame(step); }
  else{ step(); }

  window.BexruzParticles = { makeParticles };
})();

/* ============================================================
   Weather-style effects: snow, rain, confetti
   ============================================================ */
window.BexruzFX = (function(){
  const fxLayer = document.getElementById('fx-layer');
  const confettiLayer = document.getElementById('confetti-layer');
  let snowInterval = null, rainInterval = null;

  function clearLayer(){
    if(snowInterval){ clearInterval(snowInterval); snowInterval=null; }
    if(rainInterval){ clearInterval(rainInterval); rainInterval=null; }
    fxLayer.innerHTML = '';
  }

  function startSnow(){
    clearLayer();
    snowInterval = setInterval(()=>{
      const flake = document.createElement('div');
      flake.className = 'fx-flake';
      flake.textContent = '❄';
      flake.style.left = Math.random()*100 + 'vw';
      flake.style.fontSize = (Math.random()*10+8) + 'px';
      const dur = Math.random()*6+6;
      flake.style.animationDuration = dur + 's';
      fxLayer.appendChild(flake);
      setTimeout(()=>flake.remove(), dur*1000);
    }, 220);
  }

  function startRain(){
    clearLayer();
    rainInterval = setInterval(()=>{
      const drop = document.createElement('div');
      drop.className = 'fx-rain';
      drop.style.left = Math.random()*100 + 'vw';
      const dur = Math.random()*0.6+0.6;
      drop.style.animationDuration = dur + 's';
      fxLayer.appendChild(drop);
      setTimeout(()=>drop.remove(), dur*1000);
    }, 45);
  }

  function stopAll(){ clearLayer(); }

  function confetti(count=80){
    const colors = ['#29f6ff','#ff3ea5','#d4ff3d','#ffcf4d'];
    for(let i=0;i<count;i++){
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random()*100 + 'vw';
      piece.style.background = colors[Math.floor(Math.random()*colors.length)];
      piece.style.animationDuration = (Math.random()*2+2) + 's';
      piece.style.transform = `rotate(${Math.random()*360}deg)`;
      confettiLayer.appendChild(piece);
      setTimeout(()=>piece.remove(), 4200);
    }
  }

  return { startSnow, startRain, stopAll, confetti };
})();