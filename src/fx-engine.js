/**
 * TARGET 100 iOS & iPadOS — 60fps Sonic Canvas FX & Transition Engine
 */
class SonicFXEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.shockwaves = [];
    this.speedLines = [];
    this.running = false;
    this.bgCanvas = null;
    this.bgCtx = null;
    this.stars = [];
  }

  init() {
    this.canvas = document.getElementById('fx-canvas');
    this.bgCanvas = document.getElementById('bg-canvas');
    if (this.canvas) this.ctx = this.canvas.getContext('2d');
    if (this.bgCanvas) this.bgCtx = this.bgCanvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 180));
    this.initAmbientStars();
    this.startLoop();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    [this.canvas, this.bgCanvas].forEach((c) => {
      if (!c) return;
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      c.style.width = w + 'px';
      c.style.height = h + 'px';
      const context = c.getContext('2d');
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }

  initAmbientStars() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = w < 600 ? 38 : 60;
    this.stars = [];
    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.7 + 0.5,
        vx: -(Math.random() * 0.22 + 0.05),
        alpha: Math.random() * 0.5 + 0.15,
        phase: Math.random() * Math.PI * 2,
        gold: Math.random() < 0.2,
      });
    }
  }

  startLoop() {
    if (this.running) return;
    this.running = true;
    const tick = (ts) => {
      this.drawAmbient(ts);
      this.drawFX();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  drawAmbient(ts) {
    if (!this.bgCtx) return;
    const ctx = this.bgCtx;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    if (document.body.classList.contains('theme-light')) return;

    for (const s of this.stars) {
      s.x += s.vx;
      if (s.x < -10) {
        s.x = w + 10;
        s.y = Math.random() * h;
      }
      const twinkle = 0.55 + 0.45 * Math.sin(ts * 0.002 + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.gold
        ? `rgba(255, 210, 60, ${s.alpha * twinkle})`
        : `rgba(110, 195, 255, ${s.alpha * twinkle})`;
      ctx.fill();
    }
  }

  burstCorrect(originX, originY, streak = 1) {
    const w = window.innerWidth;
    const cx = originX ?? w * 0.5;
    const cy = originY ?? window.innerHeight * 0.45;
    const isSuper = streak >= 3;
    const isMobile = w < 640;

    this.shockwaves.push({
      x: cx,
      y: cy,
      r: 12,
      maxR: isMobile ? (isSuper ? 180 : 135) : (isSuper ? 260 : 185),
      alpha: 0.9,
      color: isSuper ? '#FFD43B' : '#00D4FF',
      lineWidth: isSuper ? 5 : 3.5,
    });

    const ringCount = isMobile ? (isSuper ? 16 : 11) : (isSuper ? 22 : 14);
    for (let i = 0; i < ringCount; i++) {
      const ang = (Math.PI * 2 * i) / ringCount + (Math.random() - 0.5) * 0.35;
      const spd = (isMobile ? 2.8 : 3.6) + Math.random() * (isMobile ? 4.8 : 6.2);
      this.particles.push({
        kind: 'ring',
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.8,
        gravity: 0.16,
        drag: 0.985,
        size: (isMobile ? 9 : 11) + Math.random() * 6,
        spin: Math.random() * Math.PI,
        spinSpeed: 0.18 + Math.random() * 0.16,
        life: 1.0,
        decay: 0.013 + Math.random() * 0.008,
      });
    }

    const sparkCount = isMobile ? 22 : (isSuper ? 36 : 24);
    const colors = isSuper
      ? ['#FFE066', '#FFD000', '#00E5FF', '#FFFFFF', '#34D399']
      : ['#00D4FF', '#38BDF8', '#FFD028', '#10B981', '#FFFFFF'];

    for (let i = 0; i < sparkCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.2 + Math.random() * (isMobile ? 6.2 : 8.2);
      this.particles.push({
        kind: i % 3 === 0 ? 'star' : 'spark',
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.2,
        gravity: 0.11,
        drag: 0.97,
        size: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        life: 1.0,
        decay: 0.016 + Math.random() * 0.012,
      });
    }
  }

  burstWrong(originX, originY) {
    const w = window.innerWidth;
    const cx = originX ?? w * 0.5;
    const cy = originY ?? window.innerHeight * 0.42;
    const spread = Math.min(w * 0.85, 480);

    for (let i = 0; i < 24; i++) {
      this.particles.push({
        kind: 'rain',
        x: cx + (Math.random() - 0.5) * spread,
        y: cy - 170 - Math.random() * 120,
        vx: -0.3 + (Math.random() - 0.5) * 0.3,
        vy: 1.5 + Math.random() * 1.4,
        len: 12 + Math.random() * 9,
        life: 1.0,
        decay: 0.0075 + Math.random() * 0.004,
      });
    }

    for (let i = 0; i < 9; i++) {
      this.particles.push({
        kind: 'qmark',
        x: cx + (Math.random() - 0.5) * Math.min(w * 0.72, 320),
        y: cy + (Math.random() - 0.5) * 110,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(0.45 + Math.random() * 0.55),
        size: 18 + Math.random() * 14,
        swayPhase: Math.random() * Math.PI * 2,
        life: 1.0,
        decay: 0.0065 + Math.random() * 0.003,
      });
    }

    this.shockwaves.push({
      x: cx,
      y: cy,
      r: 16,
      maxR: 135,
      alpha: 0.42,
      color: '#64748B',
      lineWidth: 2.5,
    });
  }

  burstWarpLines() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 36; i++) {
      this.speedLines.push({
        x: w + Math.random() * 240,
        y: Math.random() * h,
        len: 110 + Math.random() * 260,
        speed: 34 + Math.random() * 40,
        thickness: 1.5 + Math.random() * 3.2,
        color: i % 4 === 0 ? '#FFD43B' : i % 2 === 0 ? '#00D4FF' : '#3B82F6',
        life: 1.0,
        decay: 0.025,
      });
    }
    const midY = h * 0.52;
    for (let i = 0; i < 14; i++) {
      this.particles.push({
        kind: 'ring',
        x: w * 0.1 + (w * 0.8 * i) / 14,
        y: midY + (Math.random() - 0.5) * 95,
        vx: -4 - Math.random() * 4.5,
        vy: (Math.random() - 0.5) * 3.0,
        gravity: 0.05,
        drag: 0.97,
        size: 11 + Math.random() * 6,
        spin: Math.random() * Math.PI,
        spinSpeed: 0.28,
        life: 1.0,
        decay: 0.019,
      });
    }
  }

  triggerUnitTransition({ unitEn, unitKu, sectionKu, guardianSrc, accent }, onMidpoint) {
    const overlay = document.getElementById('unit-transition-overlay');
    if (!overlay) {
      if (onMidpoint) onMidpoint();
      return;
    }

    const titleEl = document.getElementById('ut-unit-en');
    const kuEl = document.getElementById('ut-unit-ku');
    const secEl = document.getElementById('ut-sec-ku');
    const runnerEl = document.getElementById('ut-sonic-runner');
    const guardianEl = document.getElementById('ut-guardian');
    const stripeEl = document.getElementById('ut-stripe');

    if (titleEl) titleEl.textContent = unitEn || 'NEXT ZONE';
    if (kuEl) kuEl.textContent = unitKu || '';
    if (secEl) secEl.textContent = sectionKu || 'TARGET 100 — SONIC ZONE';
    if (guardianEl && guardianSrc) guardianEl.src = guardianSrc;
    if (runnerEl) {
      const runners = [
        './assets/sonic/sonic_classic.png',
        './assets/sonic/super_sonic.png',
        './assets/sonic/hyper_sonic.png',
        './assets/sonic/sonic_movie.png',
      ];
      runnerEl.src = runners[Math.floor(Math.random() * runners.length)];
    }
    if (stripeEl && accent) {
      stripeEl.style.setProperty('--ut-accent', accent);
    }

    window.SonicAudio.playUnitWarp();
    this.burstWarpLines();

    overlay.classList.remove('active');
    void overlay.offsetWidth;
    overlay.classList.add('active');

    clearTimeout(this._midTimer);
    clearTimeout(this._endTimer);

    this._midTimer = setTimeout(() => {
      if (onMidpoint) onMidpoint();
    }, 360);

    this._endTimer = setTimeout(() => {
      overlay.classList.remove('active');
    }, 960);
  }

  drawFX() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    for (let i = this.speedLines.length - 1; i >= 0; i--) {
      const sl = this.speedLines[i];
      sl.x -= sl.speed;
      sl.life -= sl.decay;
      if (sl.life <= 0 || sl.x + sl.len < -50) {
        this.speedLines.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = sl.life * 0.85;
      const grad = ctx.createLinearGradient(sl.x, sl.y, sl.x + sl.len, sl.y);
      grad.addColorStop(0, sl.color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = sl.thickness;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sl.x, sl.y);
      ctx.lineTo(sl.x + sl.len, sl.y);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.r += (sw.maxR - sw.r) * 0.14;
      sw.alpha -= 0.032;
      if (sw.alpha <= 0) {
        this.shockwaves.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = sw.alpha;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = sw.lineWidth;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= p.decay;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));

      if (p.kind === 'ring') {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.spin += p.spinSpeed;
        const scaleX = Math.max(0.22, Math.abs(Math.cos(p.spin)));
        ctx.translate(p.x, p.y);
        ctx.scale(scaleX, 1);
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 4.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.strokeStyle = '#FDE047';
        ctx.lineWidth = 2.0;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-p.size * 0.35, -p.size * 0.35, 2.0, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
      } else if (p.kind === 'spark') {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'star') {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        this.drawStar(ctx, 0, 0, 4, p.size * 1.35, p.size * 0.55);
        ctx.fill();
      } else if (p.kind === 'rain') {
        p.x += p.vx;
        p.y += p.vy;
        ctx.strokeStyle = 'rgba(148, 197, 255, 0.55)';
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 3, p.y - p.len);
        ctx.stroke();
      } else if (p.kind === 'qmark') {
        p.swayPhase += 0.04;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
        p.y += p.vy;
        ctx.font = `800 ${Math.round(p.size)}px -apple-system, BlinkMacSystemFont, sans-serif`;
        ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
        ctx.shadowColor = 'rgba(15, 23, 42, 0.7)';
        ctx.shadowBlur = 8;
        ctx.textAlign = 'center';
        ctx.fillText('?', p.x, p.y);
      }

      ctx.restore();
    }
  }

  drawStar(ctx, cx, cy, spikes, outerR, innerR) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
  }
}

window.SonicFX = new SonicFXEngine();
