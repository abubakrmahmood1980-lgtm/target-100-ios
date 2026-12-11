/**
 * TARGET 100 iOS & iPadOS — Sonic Web Audio Synthesizer
 * Includes iOS Safari first-touch AudioContext unlock so SFX play crisply on iPhone & iPad.
 */
class SonicAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.unlocked = false;
    this._bindIOSUnlock();
  }

  _bindIOSUnlock() {
    const unlock = () => {
      if (this.unlocked) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      try {
        // Silent 1-sample buffer unlock required by iOS Safari
        const buffer = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = buffer;
        src.connect(this.ctx.destination);
        src.start(0);
        this.unlocked = true;
      } catch {}
    };
    window.addEventListener('touchstart', unlock, { passive: true, once: true });
    window.addEventListener('pointerdown', unlock, { passive: true, once: true });
    window.addEventListener('click', unlock, { passive: true, once: true });
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(flag) {
    this.enabled = !!flag;
  }

  playCorrect(streak = 1) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const pitchBoost = Math.min(streak - 1, 8) * 35;

    const notes = streak >= 3
      ? [987.77 + pitchBoost, 1318.51 + pitchBoost, 1567.98 + pitchBoost, 1975.53 + pitchBoost]
      : [987.77 + pitchBoost, 1318.51 + pitchBoost, 1661.22 + pitchBoost];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();

      const t0 = now + idx * 0.068;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, t0);

      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.16, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.38);

      gain2.gain.setValueAtTime(0.001, t0);
      gain2.gain.exponentialRampToValueAtTime(0.055, t0 + 0.012);
      gain2.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.24);

      osc.connect(gain).connect(ctx.destination);
      osc2.connect(gain2).connect(ctx.destination);
      osc.start(t0);
      osc2.start(t0);
      osc.stop(t0 + 0.4);
      osc2.stop(t0 + 0.28);
    });
  }

  playWrong() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = [
      { f: 329.63, t: 0.0, d: 0.42 },
      { f: 293.66, t: 0.28, d: 0.45 },
      { f: 246.94, t: 0.58, d: 0.55 },
      { f: 220.00, t: 0.92, d: 0.85 },
    ];

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + 1.7);
    filter.connect(ctx.destination);

    notes.forEach(({ f, t, d }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.96, now + t + d);

      gain.gain.setValueAtTime(0.001, now + t);
      gain.gain.linearRampToValueAtTime(0.11, now + t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + t + d);

      osc.connect(gain).connect(filter);
      osc.start(now + t);
      osc.stop(now + t + d + 0.05);
    });
  }

  playUnitWarp() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const sweep = ctx.createOscillator();
    const sGain = ctx.createGain();
    sweep.type = 'sawtooth';
    sweep.frequency.setValueAtTime(160, now);
    sweep.frequency.exponentialRampToValueAtTime(1400, now + 0.28);
    sweep.frequency.exponentialRampToValueAtTime(320, now + 0.62);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(450, now);
    bp.frequency.exponentialRampToValueAtTime(2400, now + 0.28);
    bp.frequency.exponentialRampToValueAtTime(500, now + 0.62);
    bp.Q.value = 1.6;

    sGain.gain.setValueAtTime(0.001, now);
    sGain.gain.linearRampToValueAtTime(0.12, now + 0.14);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

    sweep.connect(bp).connect(sGain).connect(ctx.destination);
    sweep.start(now);
    sweep.stop(now + 0.68);

    const bufSize = Math.floor(ctx.sampleRate * 0.55);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * 0.42;

    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const nFilter = ctx.createBiquadFilter();
    nFilter.type = 'bandpass';
    nFilter.frequency.setValueAtTime(600, now + 0.05);
    nFilter.frequency.exponentialRampToValueAtTime(3400, now + 0.28);
    nFilter.frequency.exponentialRampToValueAtTime(400, now + 0.58);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now + 0.05);
    nGain.gain.linearRampToValueAtTime(0.1, now + 0.24);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

    noise.connect(nFilter).connect(nGain).connect(ctx.destination);
    noise.start(now + 0.05);

    [1046.5, 1318.5, 1567.98].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t0 = now + 0.38 + i * 0.05;
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.001, t0);
      g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.34);
      o.connect(g).connect(ctx.destination);
      o.start(t0);
      o.stop(t0 + 0.36);
    });
  }

  playVictory() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const melody = [
      { f: 523.25, t: 0.00, d: 0.14 },
      { f: 659.25, t: 0.11, d: 0.14 },
      { f: 783.99, t: 0.22, d: 0.14 },
      { f: 1046.5, t: 0.34, d: 0.48 },
      { f: 783.99, t: 0.46, d: 0.14 },
      { f: 1046.5, t: 0.58, d: 0.58 },
    ];
    melody.forEach(({ f, t, d }) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.exponentialRampToValueAtTime(0.14, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, now + t + d);
      o.connect(g).connect(ctx.destination);
      o.start(now + t);
      o.stop(now + t + d + 0.04);
    });
  }

  playClick() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(640, now);
    o.frequency.exponentialRampToValueAtTime(420, now + 0.04);
    g.gain.setValueAtTime(0.045, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    o.connect(g).connect(ctx.destination);
    o.start(now);
    o.stop(now + 0.05);
  }
}

window.SonicAudio = new SonicAudioEngine();
