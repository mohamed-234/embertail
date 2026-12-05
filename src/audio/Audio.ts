/**
 * All sound is synthesised live with the Web Audio API: no audio files, nothing to license.
 * - sfx(name): short one-shot effects built from oscillators and filtered noise
 * - music: a small step sequencer (bass, lead, pad, drums) with one song per world + a boss song
 * - ambience: looping filtered noise (wind / furnace rumble)
 * Music and effects have independent volume controls.
 */
type Wave = OscillatorType;
interface Song { bpm: number; root: number; scale: number[]; chords: number[]; lead: number[]; bass: number[]; drums: string; wave: Wave; amb: [number, number] }
const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10], PHR = [0, 1, 3, 5, 7, 8, 10];
const _ = -99;
const SONGS: Record<string, Song> = {
  menu: { bpm: 84, root: 57, scale: MAJ, chords: [0, 5, 3, 4], lead: [4, _, 7, _, 9, _, 7, 4, 5, _, 4, _, 2, _, _, _, 4, _, 7, _, 11, _, 9, 7, 9, _, _, _, 7, _, _, _], bass: [0, _, _, 0, _, _, 0, _], drums: '........', wave: 'triangle', amb: [500, 0.02] },
  meadow: { bpm: 122, root: 60, scale: MAJ, chords: [0, 3, 4, 0], lead: [0, 2, 4, _, 7, _, 4, _, 5, 4, 2, _, 4, _, _, _, 0, 2, 4, _, 7, _, 9, _, 7, 5, 4, 2, 0, _, _, _], bass: [0, _, 0, _, 4, _, 0, _], drums: 'k.h.s.h.', wave: 'triangle', amb: [900, 0.025] },
  aqueduct: { bpm: 108, root: 57, scale: DOR, chords: [0, 6, 3, 4], lead: [0, _, 2, 3, _, 4, _, 7, 6, _, 4, _, 3, 2, _, _, 0, _, 2, 3, _, 4, _, 9, 7, _, 6, _, 4, _, _, _], bass: [0, _, _, 0, 4, _, 0, _], drums: 'k..hs..h', wave: 'sine', amb: [400, 0.04] },
  foundry: { bpm: 132, root: 52, scale: MIN, chords: [0, 0, 5, 4], lead: [0, _, 0, 2, 3, _, 2, _, 0, _, 0, 2, 4, 3, 2, _, 7, _, 5, _, 4, _, 3, _, 2, 3, 4, 2, 0, _, _, _], bass: [0, 0, _, 0, 0, _, 0, 7], drums: 'k.hsk.hs', wave: 'sawtooth', amb: [140, 0.07] },
  summit: { bpm: 96, root: 62, scale: MIN, chords: [0, 5, 2, 6], lead: [7, _, _, 4, _, _, 2, _, 4, _, _, _, 0, _, _, _, 7, _, _, 9, _, _, 7, _, 4, _, 2, _, 4, _, _, _], bass: [0, _, _, _, 4, _, _, _], drums: 'k...s..h', wave: 'sine', amb: [1400, 0.06] },
  boss: { bpm: 152, root: 50, scale: PHR, chords: [0, 1, 0, 5], lead: [0, _, 0, 1, 3, _, 1, 0, 4, _, 3, 1, 0, _, 7, _, 0, _, 0, 1, 3, _, 4, 5, 7, 5, 4, 3, 1, _, 0, _], bass: [0, 0, 0, 7, 0, 0, 7, 0], drums: 'kshskshs', wave: 'square', amb: [200, 0.03] },
};
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export class AudioSys {
  private ctx: AudioContext | null = null;
  private master!: GainNode; private musicG!: GainNode; private sfxG!: GainNode; private ambG!: GainNode;
  private noise!: AudioBuffer;
  private amb: AudioBufferSourceNode | null = null; private ambF: BiquadFilterNode | null = null;
  private song: Song | null = null; private songName = '';
  private step = 0; private nextT = 0; private timer = 0;
  private musicVol = 0.6; private sfxVol = 0.8;
  private last: Record<string, number> = {};

  /** Must be called from a user gesture (browser autoplay policy). Safe to call repeatedly. */
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      if (!AC) return;
      const c = (this.ctx = new AC());
      this.master = c.createGain(); this.master.connect(c.destination);
      const comp = c.createDynamicsCompressor(); comp.connect(this.master);
      this.musicG = c.createGain(); this.sfxG = c.createGain(); this.ambG = c.createGain();
      this.musicG.connect(comp); this.sfxG.connect(comp); this.ambG.connect(this.musicG);
      this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.setVolumes(this.musicVol, this.sfxVol);
      this.timer = window.setInterval(() => this.schedule(), 60);
      if (this.songName) this.startAmbience();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }
  setVolumes(music: number, sfx: number) {
    this.musicVol = music; this.sfxVol = sfx;
    if (!this.ctx) return;
    this.musicG.gain.value = music * 0.5; this.sfxG.gain.value = sfx * 0.9;
  }
  /** Lower everything while paused / in a hidden tab. */
  duck(on: boolean) { if (this.ctx) this.master.gain.setTargetAtTime(on ? 0.25 : 1, this.ctx.currentTime, 0.1); }
  suspend(on: boolean) { if (!this.ctx) return; if (on) this.ctx.suspend(); else this.ctx.resume(); }

  music(name: string) {
    if (name === this.songName) return;
    this.songName = name; this.song = SONGS[name] || null; this.step = 0;
    if (this.ctx) { this.nextT = this.ctx.currentTime + 0.1; this.startAmbience(); }
  }
  private startAmbience() {
    const c = this.ctx!, s = this.song;
    if (this.amb) { try { this.amb.stop(); } catch { /* already stopped */ } this.amb = null; }
    if (!s) return;
    this.amb = c.createBufferSource(); this.amb.buffer = this.noise; this.amb.loop = true;
    this.ambF = c.createBiquadFilter(); this.ambF.type = 'bandpass'; this.ambF.frequency.value = s.amb[0]; this.ambF.Q.value = 0.6;
    this.ambG.gain.value = s.amb[1] * 3;
    this.amb.connect(this.ambF); this.ambF.connect(this.ambG); this.amb.start();
  }

  private tone(dest: AudioNode, t: number, f: number, dur: number, vol: number, wave: Wave, f2 = f, cutoff = 0) {
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain();
    o.type = wave; o.frequency.setValueAtTime(f, t);
    if (f2 !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    if (cutoff) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = cutoff; o.connect(fl); fl.connect(g); } else o.connect(g);
    g.connect(dest); o.start(t); o.stop(t + dur + 0.02);
  }
  private hiss(dest: AudioNode, t: number, dur: number, vol: number, freq: number, type: BiquadFilterType = 'bandpass', f2 = freq) {
    const c = this.ctx!, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.loop = true; f.type = type; f.frequency.setValueAtTime(freq, t);
    if (f2 !== freq) f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }

  private schedule() {
    const c = this.ctx, s = this.song;
    if (!c || !s || c.state !== 'running') return;
    const stepLen = 60 / s.bpm / 2; // eighth notes
    if (this.nextT < c.currentTime - 0.5) this.nextT = c.currentTime + 0.05;
    while (this.nextT < c.currentTime + 0.2) {
      const t = this.nextT, i = this.step, bar = Math.floor(i / 8) % s.chords.length, chord = s.chords[bar];
      const deg = (d: number, oct = 0) => { const n = s.scale.length, k = ((d % n) + n) % n; return hz(s.root + s.scale[k] + 12 * (Math.floor(d / n) + oct)); };
      const b = s.bass[i % 8];
      if (b !== _) this.tone(this.musicG, t, deg(chord + b, -2), stepLen * 1.6, 0.34, 'triangle');
      const l = s.lead[i % s.lead.length];
      if (l !== _) this.tone(this.musicG, t, deg(l + (bar % 2 ? 0 : 0), 0), stepLen * 1.5, s.wave === 'sine' || s.wave === 'triangle' ? 0.2 : 0.09, s.wave, undefined, 2400);
      if (i % 8 === 0) for (const d of [0, 2, 4]) this.tone(this.musicG, t, deg(chord + d, -1), stepLen * 7.5, 0.05, 'sawtooth', undefined, 900);
      const dch = s.drums[i % 8];
      if (dch === 'k') this.tone(this.musicG, t, 120, 0.16, 0.5, 'sine', 40);
      else if (dch === 's') this.hiss(this.musicG, t, 0.12, 0.2, 1800);
      else if (dch === 'h') this.hiss(this.musicG, t, 0.04, 0.08, 7000, 'highpass');
      this.step++; this.nextT += stepLen;
    }
  }

  /** Play a named sound effect. Unknown names are ignored; rapid repeats are throttled. */
  sfx(name: string, v = 1) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.sfxVol <= 0) return;
    const now = c.currentTime;
    if (now - (this.last[name] || 0) < 0.035) return;
    this.last[name] = now;
    const T = (f: number, d: number, vol: number, w: Wave = 'sine', f2 = f, at = 0, cut = 0) => this.tone(this.sfxG, now + at, f, d, vol * v, w, f2, cut);
    const N = (d: number, vol: number, f: number, type: BiquadFilterType = 'bandpass', f2 = f, at = 0) => this.hiss(this.sfxG, now + at, d, vol * v, f, type, f2);
    switch (name) {
      case 'jump': T(300, 0.16, 0.22, 'square', 620, 0, 1800); break;
      case 'jump2': T(480, 0.18, 0.2, 'square', 980, 0, 2400); N(0.12, 0.08, 3000); break;
      case 'land': N(0.1, 0.22, 300, 'lowpass'); break;
      case 'step': N(0.045, 0.1, 900 + Math.random() * 500); break;
      case 'stepIce': N(0.05, 0.08, 3800); T(2400, 0.03, 0.03); break;
      case 'stepMetal': N(0.05, 0.08, 2600); T(900 + Math.random() * 200, 0.05, 0.04, 'triangle'); break;
      case 'whip': N(0.2, 0.3, 900, 'bandpass', 3800); T(220, 0.14, 0.12, 'sawtooth', 110, 0, 1200); break;
      case 'dash': N(0.22, 0.28, 2400, 'bandpass', 500); break;
      case 'slam': T(160, 0.35, 0.5, 'sine', 36); N(0.3, 0.4, 500, 'lowpass', 100); break;
      case 'slamStart': T(900, 0.2, 0.12, 'sawtooth', 200, 0, 2000); break;
      case 'hurt': T(420, 0.3, 0.3, 'sawtooth', 110, 0, 1600); N(0.12, 0.2, 1200); break;
      case 'die': T(440, 0.8, 0.3, 'triangle', 60); T(330, 0.8, 0.2, 'sawtooth', 50, 0.1, 900); break;
      case 'ember': T(1320 + Math.random() * 200, 0.09, 0.14, 'sine'); T(1980, 0.12, 0.1, 'sine', 1980, 0.05); break;
      case 'relic': [0, 4, 7, 12, 16].forEach((n, i) => T(hz(76 + n), 0.3, 0.16, 'triangle', hz(76 + n), i * 0.07)); break;
      case 'heart': T(660, 0.14, 0.2, 'sine'); T(880, 0.2, 0.2, 'sine', 880, 0.1); break;
      case 'power': [0, 5, 7, 12].forEach((n, i) => T(hz(64 + n), 0.22, 0.16, 'square', hz(64 + n), i * 0.06, 2600)); break;
      case 'crystal': N(0.22, 0.3, 5200, 'highpass'); T(2600, 0.2, 0.1, 'triangle', 1400); T(3400, 0.16, 0.08, 'sine', 3400, 0.05); break;
      case 'checkpoint': [0, 7, 12].forEach((n, i) => T(hz(62 + n), 0.4, 0.18, 'triangle', hz(62 + n), i * 0.1)); N(0.5, 0.15, 800, 'bandpass', 2400); break;
      case 'stomp': T(240, 0.14, 0.3, 'square', 90, 0, 1400); break;
      case 'enemyDie': T(520, 0.22, 0.2, 'square', 130, 0, 2200); N(0.2, 0.18, 4200, 'highpass'); break;
      case 'enemyHit': T(380, 0.1, 0.2, 'square', 240, 0, 2000); break;
      case 'clang': T(1250, 0.3, 0.16, 'triangle'); T(1870, 0.25, 0.1, 'sine'); N(0.05, 0.2, 5000); break;
      case 'alert': T(880, 0.07, 0.1, 'square', 880, 0, 3000); T(1175, 0.1, 0.1, 'square', 1175, 0.08, 3000); break;
      case 'shoot': T(700, 0.18, 0.14, 'sawtooth', 220, 0, 2600); break;
      case 'charge': N(0.5, 0.2, 300, 'lowpass', 1200); T(90, 0.5, 0.2, 'sawtooth', 180, 0, 600); break;
      case 'bonk': T(200, 0.25, 0.3, 'triangle', 70); break;
      case 'bounce': T(220, 0.3, 0.28, 'sine', 880); break;
      case 'crumble': N(0.6, 0.22, 400, 'lowpass', 150); break;
      case 'crusher': T(90, 0.3, 0.4, 'sine', 36); N(0.18, 0.3, 800, 'lowpass'); break;
      case 'fell': T(700, 0.5, 0.2, 'sine', 120); break;
      case 'respawn': T(300, 0.3, 0.16, 'triangle', 900); break;
      case 'bossRoar': T(110, 0.9, 0.4, 'sawtooth', 55, 0, 700); N(0.9, 0.3, 300, 'lowpass', 900); break;
      case 'bossSlam': T(110, 0.5, 0.6, 'sine', 30); N(0.4, 0.45, 400, 'lowpass', 80); break;
      case 'bossHit': T(180, 0.4, 0.4, 'square', 60, 0, 1500); [0, 3, 7].forEach((n, i) => T(hz(72 + n), 0.2, 0.14, 'triangle', hz(72 + n), i * 0.05)); break;
      case 'bossTired': T(500, 0.6, 0.18, 'triangle', 180); break;
      case 'bossTele': N(0.3, 0.2, 800, 'bandpass', 5000); break;
      case 'bossDown': [12, 7, 3, 0, -5].forEach((n, i) => T(hz(52 + n), 0.5, 0.26, 'sawtooth', hz(52 + n) * 0.5, i * 0.16, 1400)); N(1.4, 0.3, 2000, 'lowpass', 100); break;
      case 'rain': T(1800, 0.14, 0.1, 'triangle', 500); N(0.12, 0.18, 3200, 'highpass'); break;
      case 'win': [0, 4, 7, 12, 7, 12, 16].forEach((n, i) => T(hz(67 + n), 0.34, 0.2, 'triangle', hz(67 + n), i * 0.13)); break;
      case 'lose': [7, 5, 3, 0].forEach((n, i) => T(hz(55 + n), 0.5, 0.2, 'triangle', hz(55 + n), i * 0.22)); break;
      case 'ui': T(660, 0.06, 0.12, 'square', 660, 0, 2400); break;
      case 'uiBack': T(440, 0.07, 0.1, 'square', 330, 0, 2000); break;
      case 'star': T(1046, 0.25, 0.18, 'triangle'); T(1568, 0.3, 0.12, 'sine', 1568, 0.06); break;
      case 'achieve': [0, 7, 12, 19].forEach((n, i) => T(hz(72 + n), 0.3, 0.14, 'triangle', hz(72 + n), i * 0.08)); break;
      case 'shieldBreak': N(0.3, 0.3, 4200, 'highpass'); T(900, 0.3, 0.14, 'sine', 300); break;
      case 'deflect': T(1500, 0.1, 0.14, 'square', 2200, 0, 4000); break;
    }
  }
}
