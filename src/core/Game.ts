/**
 * Game orchestrator: owns every system, runs the fixed-step loop and the state machine
 * (boot -> menu -> playing <-> paused -> complete / gameover).
 */
import { CFG } from '../config';
import { AudioSys } from '../audio/Audio';
import { Input } from '../input/Input';
import { LEVELS, LevelInfo, loadLevel, WORLD_NAMES } from '../levels';
import { Renderer } from '../render/Renderer';
import { texture, TEXTURE_NAMES } from '../render/textures';
import { checkAchievements } from '../save/achievements';
import { Save } from '../save/Save';
import { Sim } from '../sim/Sim';
import { emptyInput } from '../sim/types';
import { fmtTime, UI } from '../ui/UI';
import { FollowCamera } from '../view/FollowCamera';
import { LevelView } from '../view/LevelView';
import * as THREE from 'three';

type State = 'boot' | 'menu' | 'loading' | 'playing' | 'paused' | 'ending' | 'complete' | 'gameover';
const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

export class Game {
  state: State = 'boot';
  renderer!: Renderer; input!: Input; ui!: UI;
  audio = new AudioSys();
  save = new Save();
  cam = new FollowCamera();
  sim: Sim | null = null;
  view: LevelView | null = null;
  info: LevelInfo = LEVELS[0];
  private acc = 0; private last = 0; private time = 0;
  private inp = emptyInput();
  private prev = { x: 0, y: 0, z: 0 };
  private focus = new THREE.Vector3();
  private progress = 0;
  private endT = 0;
  private loadToken = 0;
  private statsFlushed = false;
  frames = 0;

  async boot() {
    const canvas = document.getElementById('game') as HTMLCanvasElement;
    this.save.load();
    this.input = new Input(canvas);
    this.ui = new UI({
      play: (id) => this.startLevel(id), continueGame: () => this.startLevel(this.save.data.last), newGame: () => this.startLevel(LEVELS[0].id),
      resume: () => this.resume(), restart: () => this.startLevel(this.info.id), quit: () => this.toMenu(), pause: () => this.pause(),
      next: () => { const i = LEVELS.indexOf(this.info); this.startLevel(LEVELS[Math.min(LEVELS.length - 1, i + 1)].id); },
      settingsChanged: () => this.applySettings(), resetProgress: () => { this.save.reset(); },
      sound: (n) => { this.audio.unlock(); this.audio.sfx(n); },
    }, this.save, this.input);
    this.ui.loading(0.05, 'Starting the engine…');
    try {
      this.renderer = new Renderer(canvas);
    } catch (e) {
      this.ui.fatal('This device or browser could not start 3D graphics (WebGL). Try updating your browser, enabling hardware acceleration, or using another device.');
      throw e;
    }
    this.renderer.onContextChange = (lost) => { if (lost) { this.pause(); this.ui.toast('Graphics were interrupted — restoring…'); } else this.ui.toast('Graphics restored'); };
    this.applySettings();
    // paint textures one per frame so the loading bar really moves and the page never freezes
    for (let i = 0; i < TEXTURE_NAMES.length; i++) { texture(TEXTURE_NAMES[i]); this.ui.loading(0.1 + 0.5 * (i + 1) / TEXTURE_NAMES.length, 'Painting the world…'); await frame(); }
    this.input.onDevice = () => this.refreshTouch();
    const unlock = () => this.audio.unlock();
    window.addEventListener('pointerdown', unlock); window.addEventListener('keydown', unlock); window.addEventListener('touchend', unlock);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.pause(); this.audio.suspend(true); } else this.audio.suspend(false); });
    window.addEventListener('blur', () => this.pause());
    window.addEventListener('resize', () => this.view?.particles.setScale(window.innerHeight));
    this.ui.loading(0.7, 'Building the meadow…');
    await this.buildLevel(this.save.data.last, 0.7, 1);
    this.state = 'menu';
    this.audio.music('menu');
    this.ui.show('menu');
    this.last = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  applySettings() {
    const s = this.save.data.settings;
    this.audio.setVolumes(s.music, s.sfx);
    this.input.sensitivity = s.sensitivity; this.input.invertX = s.invertX;
    if (this.renderer && this.renderer.setting !== s.quality || this.frames === 0) this.renderer?.setQuality(s.quality);
    this.refreshTouch();
  }
  private refreshTouch() {
    const s = this.save.data.settings.touch;
    const on = (s === 'on' || (s === 'auto' && this.input.device === 'touch')) && (this.state === 'playing');
    this.ui?.touch(on);
  }

  /** Load level data (lazy chunk), build simulation + graphics, free the previous level. */
  private async buildLevel(id: string, p0 = 0, p1 = 1) {
    const info = LEVELS.find((l) => l.id === id) || LEVELS[0];
    const data = await loadLevel(info.id);
    this.ui.loading(p0 + (p1 - p0) * 0.4);
    await frame();
    this.flushStats();
    this.view?.dispose();
    this.sim = new Sim(data);
    this.info = info;
    this.renderer.setTheme(data.theme, data.killY + 5);
    this.view = new LevelView(this.sim, this.renderer);
    this.renderer.scene.add(this.view.group);
    const sp = data.spawn;
    this.cam.snap(sp.x, sp.y, sp.z, sp.yaw);
    this.prev = { x: sp.x, y: sp.y, z: sp.z };
    this.progress = 0; this.acc = 0; this.statsFlushed = false;
    this.bindSim(this.sim);
    this.renderer.gl.compile(this.renderer.scene, this.renderer.camera); // avoid a shader-compile hitch on the first frame
    this.ui.loading(p1);
    await frame();
  }

  async startLevel(id: string) {
    const idx = LEVELS.findIndex((l) => l.id === id);
    if (idx < 0 || !this.save.isUnlocked(idx)) return;
    const token = ++this.loadToken;
    this.state = 'loading';
    this.ui.show(null); this.ui.hud(false); this.refreshTouch();
    await this.ui.fade(true);
    try { await this.buildLevel(id); } catch (e) { console.error(e); this.ui.fade(false); this.ui.toast('Could not load that level. Check your connection and try again.'); this.state = 'menu'; this.ui.show('menu'); return; }
    if (token !== this.loadToken) return;
    const d = this.sim!.data;
    this.save.data.last = id; this.save.persist();
    this.audio.music(d.theme);
    this.audio.duck(false);
    this.input.clearPressed();
    this.ui.hud(true);
    this.ui.boss(null);
    this.ui.banner(`World ${d.world} · ${WORLD_NAMES[d.world - 1]}`, d.name, d.subtitle, d.hint);
    this.state = 'playing';
    this.refreshTouch();
    this.ui.fade(false);
  }

  async toMenu() {
    this.flushStats();
    this.state = 'menu';
    this.ui.hud(false); this.refreshTouch();
    this.audio.music('menu'); this.audio.duck(false);
    this.ui.show('menu');
  }
  pause() { if (this.state !== 'playing') return; this.state = 'paused'; this.audio.duck(true); this.input.releaseAll(); this.refreshTouch(); document.getElementById('pauseLevel')!.textContent = `${this.info.id} · ${this.info.name}`; this.ui.show('pause'); }
  resume() { if (this.state !== 'paused') return; this.state = 'playing'; this.audio.duck(false); this.input.clearPressed(); this.ui.show(null); this.refreshTouch(); this.last = performance.now(); }

  /** Add this run's totals to lifetime stats exactly once. */
  private flushStats() {
    const s = this.sim;
    if (!s || this.statsFlushed || this.state === 'boot' || this.state === 'menu') return;
    this.statsFlushed = true;
    const st = this.save.data.stats;
    st.embers += s.embers; st.kills += s.kills; st.deaths += s.deaths; st.playtime += s.time;
    this.save.persist();
    for (const a of checkAchievements(this.save, null)) this.achievementToast(a.name);
  }
  private achievementToast(name: string) { this.ui.toast(`🏆 Achievement: <b>${name}</b>`); this.audio.sfx('achieve'); }

  private bindSim(sim: Sim) {
    const ev = sim.ev, A = this.audio, sfx = (evt: string, name: string) => ev.on(evt, () => A.sfx(name));
    ev.on('jump', (_x, _y, _z, n) => A.sfx(n === 2 ? 'jump2' : 'jump'));
    ev.on('step', (_x, _y, _z, kind) => A.sfx(kind === 'ice' ? 'stepIce' : sim.data.theme === 'foundry' || kind === 'conveyor' ? 'stepMetal' : 'step'));
    for (const [e, n] of [['land', 'land'], ['grab', 'land'], ['climb', 'jump'], ['whip', 'whip'], ['dash', 'dash'], ['slamStart', 'slamStart'], ['slamLand', 'slam'], ['playerHurt', 'hurt'], ['playerDied', 'die'], ['shieldBreak', 'shieldBreak'],
      ['crystalBreak', 'crystal'], ['stomp', 'stomp'], ['enemyDie', 'enemyDie'], ['enemyHit', 'enemyHit'], ['clang', 'clang'], ['enemyAlert', 'alert'], ['enemyShoot', 'shoot'], ['enemyCharge', 'charge'], ['enemyBonk', 'bonk'],
      ['bouncePad', 'bounce'], ['crumbleStart', 'crumble'], ['fell', 'fell'], ['respawn', 'respawn'], ['bossSlam', 'bossSlam'], ['bossTired', 'bossTired'], ['bossTeleport', 'bossTele'], ['bossPhase', 'bossRoar'], ['rainHit', 'rain'], ['deflect', 'deflect'], ['bossDying', 'bossDown']] as const) sfx(e, n);
    ev.on('crusherHit', (x, _y, z) => { const b = sim.player.body; if (Math.hypot(b.x - x, b.z - z) < 16) A.sfx('crusher', 0.7); });
    ev.on('pickup', (p) => { const t = p.spec.type; A.sfx(t === 'ember' ? 'ember' : t === 'relic' ? 'relic' : t === 'heart' ? 'heart' : 'power'); if (t === 'relic') this.ui.toast(`Relic found <b>${sim.relics.filter(Boolean).length}/${sim.relics.length}</b>`); if (t === 'power') this.ui.toast(p.spec.power === 'shield' ? '<b>Shield</b> — blocks one hit' : p.spec.power === 'magnet' ? '<b>Magnet</b> — embers fly to you' : '<b>Swift</b> — run faster'); });
    ev.on('checkpoint', () => { A.sfx('checkpoint'); this.ui.toast('Checkpoint lit'); });
    ev.on('bossStart', (name) => { A.music('boss'); A.sfx('bossRoar'); this.ui.boss(name, 1); });
    ev.on('bossHit', (_x, _y, _z, f) => { A.sfx('bossHit'); this.ui.boss(sim.boss!.spec.name, f); });
    ev.on('bossDefeated', () => { A.music(sim.data.theme); this.ui.boss(null); this.ui.toast('The beacon is free — <b>light it!</b>'); });
    ev.on('goal', () => { A.sfx('win'); A.music(''); this.state = 'ending'; this.endT = 2.6; this.refreshTouch(); });
    ev.on('gameOver', () => { A.sfx('lose'); A.music(''); this.flushStats(); this.state = 'gameover'; this.refreshTouch(); this.ui.show('gameover'); });
  }

  private finish() {
    const s = this.sim!, d = s.data, S = CFG.score;
    const timeBonus = Math.max(0, Math.round((d.par * 1.6 - s.time) * 12));
    const noDeath = s.deaths === 0 ? S.noDeath : 0;
    const total = s.score + timeBonus + noDeath;
    const relicsAll = s.relics.length > 0 && s.relics.every(Boolean);
    const stars = 1 + ((d.boss ? s.deaths === 0 : relicsAll) ? 1 : 0) + (s.time <= d.par ? 1 : 0);
    const newBest = this.save.complete(d.id, total, s.time, s.relics, stars);
    this.flushStats();
    for (const a of checkAchievements(this.save, { id: d.id, boss: !!d.boss, hits: s.hits, deaths: s.deaths, time: s.time, par: d.par, relicsAll })) this.achievementToast(a.name);
    const last = LEVELS.indexOf(this.info) === LEVELS.length - 1;
    const rows: [string, string][] = [
      ['Embers', `${s.embers} / ${s.totalEmbers}`], ['Enemies defeated', String(s.kills)],
      ...(d.boss ? [] : [['Relics', `${s.relics.filter(Boolean).length} / ${s.relics.length}`] as [string, string]]),
      ['Time (target ' + fmtTime(d.par) + ')', fmtTime(s.time)], ['Level score', s.score.toLocaleString()], ['Time bonus', '+' + timeBonus.toLocaleString()], ['No lives lost', '+' + noDeath.toLocaleString()],
    ];
    this.ui.hud(false);
    this.ui.results({
      title: last ? 'The Last Beacon Burns!' : d.boss ? `${d.boss.name} Defeated!` : 'Beacon Relit!', rows, total, stars, newBest, hasNext: !last,
      note: last ? 'You have relit every beacon. Thank you for playing Embertail!' : `Stars: finish · ${d.boss ? 'lose no lives' : 'find all 3 relics'} · beat ${fmtTime(d.par)}`,
    });
    this.state = 'complete';
  }

  private loop(now: number) {
    requestAnimationFrame((t) => this.loop(t));
    const dt = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    this.frames++;
    this.input.poll(dt);
    if (this.input.consume('pause')) { if (this.state === 'playing') this.pause(); else if (this.state === 'paused' && this.ui.screen === 'pause') this.resume(); }
    const sim = this.sim, view = this.view;
    if (!sim || !view) return;
    const b = sim.player.body;
    let alpha = 1;
    if (this.state === 'playing' || this.state === 'ending') {
      const [mx, my] = this.input.move();
      const [fx, fz, rx, rz] = this.cam.basis();
      const inp = this.inp;
      inp.mx = rx * mx + fx * my; inp.mz = rz * mx + fz * my;
      inp.jumpHeld = this.input.held('jump'); inp.sprint = this.input.held('sprint');
      inp.jump = this.input.consume('jump'); inp.whip = this.input.consume('whip'); inp.dash = this.input.consume('dash'); inp.slam = this.input.consume('slam');
      this.acc += dt;
      let n = 0;
      while (this.acc >= CFG.step && n < 5) {
        this.prev.x = b.x; this.prev.y = b.y; this.prev.z = b.z;
        sim.step(CFG.step, inp);
        inp.jump = inp.whip = inp.dash = inp.slam = false; // edge-triggered: only the first step sees a press
        this.acc -= CFG.step; n++;
      }
      if (n === 5) this.acc = 0; // too slow to keep up: drop time instead of spiralling
      alpha = this.acc / CFG.step;
      const [dyaw, dpitch] = this.input.look(dt);
      const jumped = Math.hypot(b.x - this.prev.x, b.y - this.prev.y, b.z - this.prev.z) > 3; // respawn teleports: do not interpolate
      const px = jumped ? b.x : this.prev.x + (b.x - this.prev.x) * alpha, py = jumped ? b.y : this.prev.y + (b.y - this.prev.y) * alpha, pz = jumped ? b.z : this.prev.z + (b.z - this.prev.z) * alpha;
      if (jumped) this.cam.snap(b.x, b.y, b.z, sim.respawnAt.yaw);
      const shake = this.save.data.settings.shake ? view.shake : 0;
      const bossFight = !!sim.boss && sim.boss.state !== 'sleep' && !sim.boss.defeated;
      this.cam.update(this.renderer.camera, dt, px, py, pz, b.onGround, this.state === 'playing' ? mx : 0, dyaw, dpitch, bossFight, shake);
      view.update(dt, px, py, pz);
      this.focus.set(px, py, pz);
      if (b.ground) this.progress = Math.max(this.progress, b.ground.id / sim.data.solids.length);
      if (sim.finished) this.progress = 1;
      this.ui.updateHud(sim, dt, this.progress);
      if (this.state === 'ending' && (this.endT -= dt) <= 0) this.finish();
    } else if (this.state === 'menu') {
      // attract mode: slow orbit around the hero
      this.cam.update(this.renderer.camera, dt, b.x, b.y, b.z, true, 0, dt * 0.12, 0, false, 0);
      view.update(dt, b.x, b.y, b.z);
      this.focus.set(b.x, b.y, b.z);
    }
    this.time += dt;
    this.renderer.update(dt, this.time, this.focus);
    this.renderer.render();
  }

  // ---------------------------------------------------------------- test / debug hooks (enabled with ?debug)
  /** Advance the simulation without rendering. Used by the automated browser tests. */
  debugStep(steps: number, input: Partial<ReturnType<typeof emptyInput>> = {}) {
    const inp = { ...emptyInput(), ...input };
    for (let i = 0; i < steps && this.sim; i++) { this.sim.step(CFG.step, inp); inp.jump = inp.whip = inp.dash = inp.slam = false; }
  }
}
