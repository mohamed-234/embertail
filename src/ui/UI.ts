/** DOM user interface: menus, HUD, touch controls, toasts. Talks to the game through UIActions only. */
import { LEVELS, WORLD_NAMES } from '../levels';
import type { Input } from '../input/Input';
import { ACHIEVEMENTS } from '../save/achievements';
import type { Save } from '../save/Save';
import type { Sim } from '../sim/Sim';
import { CFG } from '../config';

export interface UIActions {
  play(id: string): void; continueGame(): void; newGame(): void;
  resume(): void; restart(): void; quit(): void; next(): void; pause(): void;
  settingsChanged(): void; resetProgress(): void; sound(name: string): void;
}
export interface Results { title: string; rows: [string, string][]; total: number; stars: number; newBest: boolean; hasNext: boolean; note: string }

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const SCREENS = ['loading', 'menu', 'levels', 'achievements', 'settings', 'how', 'pause', 'complete', 'gameover', 'confirm', 'fatal'];
export const fmtTime = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

export class UI {
  private stack: string[] = [];
  private current = 'loading';
  private hintT = 0; private bannerT = 0;
  private cache: Record<string, string | number> = {};
  private confirmCb: (() => void) | null = null;

  constructor(private act: UIActions, private save: Save, private input: Input) {
    const click = (id: string, fn: () => void, snd = 'ui') => $(id).addEventListener('click', () => { act.sound(snd); fn(); });
    click('btnContinue', () => act.continueGame());
    click('btnPlay', () => {
      if (this.save.data.unlocked > 1 || Object.keys(this.save.data.levels).length) this.confirm('Start a new game?', 'You will begin again from the first level. Your records, relics and achievements are kept.', () => act.newGame());
      else act.newGame();
    });
    click('btnLevels', () => this.open('levels'));
    click('btnAch', () => this.open('achievements'));
    click('btnSettings', () => this.open('settings'));
    click('btnHow', () => this.open('how'));
    click('btnResume', () => act.resume());
    click('btnRestart', () => act.restart());
    click('btnPauseSettings', () => this.open('settings'));
    click('btnPauseHow', () => this.open('how'));
    click('btnQuit', () => act.quit(), 'uiBack');
    click('btnNext', () => act.next());
    click('btnReplay', () => act.restart());
    click('btnCompleteMenu', () => act.quit(), 'uiBack');
    click('btnRetry', () => act.restart());
    click('btnOverMenu', () => act.quit(), 'uiBack');
    click('pauseBtn', () => act.pause());
    click('btnFullscreen', () => { const d = document as any, el = document.documentElement as any; if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen)?.call(d); else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el); });
    click('btnReset', () => this.confirm('Reset all progress?', 'This erases unlocked levels, high scores, relics and achievements. Settings are kept. This cannot be undone.', () => { act.resetProgress(); this.toast('Progress reset'); }));
    click('confirmYes', () => { const cb = this.confirmCb; this.back(); cb?.(); });
    click('confirmNo', () => this.back(), 'uiBack');
    document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => { act.sound('uiBack'); this.back(); }));

    // settings
    const s = this.save.data.settings;
    const bind = (id: string, get: () => string | boolean, set: (el: HTMLInputElement) => void) => {
      const el = $<HTMLInputElement>(id);
      const v = get(); if (typeof v === 'boolean') el.checked = v; else el.value = v;
      el.addEventListener('input', () => { set(el); this.save.persist(); act.settingsChanged(); });
      el.addEventListener('change', () => act.sound('ui'));
    };
    bind('setMusic', () => String(Math.round(s.music * 100)), (el) => (s.music = +el.value / 100));
    bind('setSfx', () => String(Math.round(s.sfx * 100)), (el) => (s.sfx = +el.value / 100));
    bind('setQuality', () => s.quality, (el) => (s.quality = el.value as any));
    bind('setSens', () => String(Math.round(s.sensitivity * 100)), (el) => (s.sensitivity = +el.value / 100));
    bind('setInvert', () => s.invertX, (el) => (s.invertX = el.checked));
    bind('setShake', () => s.shake, (el) => (s.shake = el.checked));
    bind('setTouch', () => s.touch, (el) => (s.touch = el.value as any));
    $('saveNote').textContent = this.save.available ? 'Progress saves automatically on this device.' : 'This browser is blocking storage, so progress cannot be saved.';

    this.initTouch();
    input.onNav = (n) => this.nav(n);
    window.addEventListener('keydown', (e) => { if (e.code === 'Escape' && this.stack.length) { act.sound('uiBack'); this.back(); e.stopImmediatePropagation(); } }, true);
  }

  // ---------------------------------------------------------------- screens
  /** Show one screen (or none), clearing the back-stack. */
  show(name: string | null) {
    this.stack.length = 0;
    this.set(name);
  }
  private set(name: string | null) {
    for (const s of SCREENS) $(s).classList.toggle('hidden', s !== name);
    this.current = name || '';
    if (name === 'menu') this.refreshMenu();
    if (name === 'levels') this.renderLevels();
    if (name === 'achievements') this.renderAchievements();
    const first = name && $(name).querySelector<HTMLElement>('.btn.primary:not(.hidden), .btn');
    if (first && this.input.device === 'gamepad') first.focus();
  }
  /** Open a sub-screen on top of the current one (Back returns). */
  open(name: string) { this.stack.push(this.current); this.set(name); }
  back() { const p = this.stack.pop(); if (p !== undefined) this.set(p || null); }
  get screen() { return this.current; }
  confirm(title: string, text: string, cb: () => void) { $('confirmTitle').textContent = title; $('confirmText').textContent = text; this.confirmCb = cb; this.open('confirm'); }
  fatal(msg: string) { $('fatalText').textContent = msg; this.show('fatal'); }
  loading(p: number, msg?: string) { $('loadFill').style.width = Math.round(p * 100) + '%'; if (msg) $('loadMsg').textContent = msg; }
  fade(on: boolean) { $('fade').classList.toggle('on', on); return new Promise<void>((r) => setTimeout(r, on ? 360 : 0)); }

  private nav(n: string) {
    if (!this.current) return;
    const root = $(this.current);
    const items = [...root.querySelectorAll<HTMLElement>('button:not([disabled]), input, select')].filter((e) => e.offsetParent !== null);
    if (!items.length) return;
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (n === 'ok') { if (i >= 0) items[i].click(); else items[0].focus(); }
    else if (n === 'back') { if (this.stack.length) this.back(); else if (this.current === 'pause') this.act.resume(); }
    else items[(i + (n === 'down' ? 1 : -1) + items.length) % items.length]?.focus();
  }

  private refreshMenu() {
    const d = this.save.data, started = d.unlocked > 1 || Object.keys(d.levels).length > 0;
    $('btnContinue').classList.toggle('hidden', !started);
    $('btnPlay').classList.toggle('primary', !started);
    const info = LEVELS.find((l) => l.id === d.last);
    if (started && info) $('btnContinue').textContent = `Continue  ·  ${info.id} ${info.name}`;
    const done = Object.values(d.levels).filter((l) => l.done).length;
    $('menuStats').textContent = started ? `${done}/${LEVELS.length} levels · ${this.save.totalStars()}/${LEVELS.length * 3} stars · ${this.save.totalRelics()} relics · ${Object.keys(d.achievements).length}/${ACHIEVEMENTS.length} achievements` : 'An original game. Keyboard, touch and controller supported.';
  }

  private renderLevels() {
    const grid = $('levelGrid');
    grid.innerHTML = '';
    WORLD_NAMES.forEach((wn, w) => {
      const col = document.createElement('div'); col.className = 'world';
      col.innerHTML = `<h3>World ${w + 1} · ${wn}</h3>`;
      LEVELS.forEach((l, i) => {
        if (l.world !== w + 1) return;
        const r = this.save.record(l.id), open = this.save.isUnlocked(i);
        const b = document.createElement('button');
        b.className = 'btn lvl' + (open ? '' : ' locked') + (l.boss ? ' boss' : '');
        b.disabled = !open;
        const stars = '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars);
        const meta = !open ? 'Locked — finish the previous level' : r.done ? `Best ${r.best.toLocaleString()} · ${fmtTime(r.time)}${l.boss ? '' : ` · Relics ${r.relics.filter(Boolean).length}/3`}` : 'Not finished yet';
        b.innerHTML = `<span>${l.boss ? 'BOSS' : l.id} · ${l.name}</span><span class="st">${open ? stars : '🔒'}</span><small>${meta}</small>`;
        b.addEventListener('click', () => { this.act.sound('ui'); this.act.play(l.id); });
        col.appendChild(b);
      });
      grid.appendChild(col);
    });
  }

  private renderAchievements() {
    const got = this.save.data.achievements, grid = $('achGrid');
    grid.innerHTML = '';
    for (const a of ACHIEVEMENTS) {
      const d = document.createElement('div');
      d.className = 'ach' + (got[a.id] ? ' got' : '');
      d.innerHTML = `<b>${got[a.id] ? '🏆 ' : ''}${a.name}</b><span>${a.desc}</span>`;
      grid.appendChild(d);
    }
    $('achCount').textContent = `${Object.keys(got).length}/${ACHIEVEMENTS.length}`;
  }

  results(r: Results) {
    $('completeTitle').textContent = r.title;
    $('results').innerHTML = r.rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('') + `<tr class="total"><td>Total${r.newBest ? ' — new best!' : ''}</td><td>${r.total.toLocaleString()}</td></tr>`;
    $('completeNote').textContent = r.note;
    $('btnNext').classList.toggle('hidden', !r.hasNext);
    const st = [...$('stars').children] as HTMLElement[];
    st.forEach((s) => s.classList.remove('on'));
    this.show('complete');
    st.forEach((s, i) => { if (i < r.stars) setTimeout(() => { s.classList.add('on'); this.act.sound('star'); }, 350 + i * 380); });
  }

  // ---------------------------------------------------------------- HUD
  hud(on: boolean) { $('hud').classList.toggle('hidden', !on); if (!on) $('bossBar').classList.add('hidden'); this.cache = {}; }
  private put(id: string, v: string | number) { if (this.cache[id] !== v) { this.cache[id] = v; $(id).textContent = String(v); } }
  banner(world: string, name: string, sub: string, hint: string) {
    $('bannerWorld').textContent = world.toUpperCase(); $('bannerName').textContent = name; $('bannerSub').textContent = sub;
    $('banner').classList.remove('hidden'); this.bannerT = 2.6;
    $('hint').textContent = hint; $('hint').classList.toggle('hidden', !hint); this.hintT = 9;
  }
  boss(name: string | null, frac = 1) {
    $('bossBar').classList.toggle('hidden', name === null);
    if (name) $('bossName').textContent = name;
    $('bossFill').style.width = Math.max(0, frac * 100) + '%';
  }
  updateHud(sim: Sim, dt: number, progress: number) {
    const p = sim.player;
    this.put('livesN', Math.max(0, sim.lives)); this.put('embersN', sim.embers); this.put('embersT', '/' + sim.totalEmbers);
    this.put('scoreN', sim.score.toLocaleString()); this.put('timeN', fmtTime(sim.time));
    const hk = p.hp + '|' + CFG.player.maxHp;
    if (this.cache.hearts !== hk) { this.cache.hearts = hk; $('hearts').innerHTML = Array.from({ length: CFG.player.maxHp }, (_, i) => `<i class="${i < p.hp ? '' : 'off'}"></i>`).join(''); }
    const rk = sim.relics.join();
    if (this.cache.relics !== rk) { this.cache.relics = rk; $('relicSlots').innerHTML = sim.relics.map((v) => `<i class="${v ? 'on' : ''}"></i>`).join(''); $('relicSlots').classList.toggle('hidden', sim.relics.length === 0); }
    $('pwShield').classList.toggle('hidden', !p.shield);
    const pw = (id: string, t: number, max: number) => { const el = $(id); el.classList.toggle('hidden', t <= 0); if (t > 0) (el.querySelector('i') as HTMLElement).style.setProperty('--p', Math.round((t / max) * 100) + '%'); };
    pw('pwMagnet', p.magnetT, CFG.power.magnet); pw('pwSwift', p.swiftT, CFG.power.swift);
    $('progressFill').style.width = Math.round(progress * 100) + '%';
    if (this.bannerT > 0 && (this.bannerT -= dt) <= 0) $('banner').classList.add('hidden');
    if (this.hintT > 0 && (this.hintT -= dt) <= 0) $('hint').classList.add('hidden');
  }
  toast(html: string) {
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html;
    $('toasts').appendChild(t);
    setTimeout(() => t.remove(), 3500);
  }

  // ---------------------------------------------------------------- touch
  touch(on: boolean) { $('touch').classList.toggle('hidden', !on); $('rotate').classList.toggle('hidden', !(on && window.innerHeight > window.innerWidth)); }
  private initTouch() {
    const stick = $('stick'), knob = $('knob'), inp = this.input;
    let sid: number | null = null;
    const moveStick = (t: Touch) => {
      const r = stick.getBoundingClientRect(), R = r.width / 2;
      let x = (t.clientX - r.left - R) / R, y = (t.clientY - r.top - R) / R;
      const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
      knob.style.transform = `translate(${x * R * 0.6}px, ${y * R * 0.6}px)`;
      inp.touchStick(x, -y);
      inp.touchPress('sprint', Math.hypot(x, y) > 0.93);
    };
    stick.addEventListener('touchstart', (e) => { e.preventDefault(); const t = e.changedTouches[0]; sid = t.identifier; moveStick(t); }, { passive: false });
    stick.addEventListener('touchmove', (e) => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === sid) moveStick(t); }, { passive: false });
    const end = (e: TouchEvent) => { for (const t of e.changedTouches) if (t.identifier === sid) { sid = null; knob.style.transform = ''; inp.touchStick(0, 0); inp.touchPress('sprint', false); } };
    stick.addEventListener('touchend', end); stick.addEventListener('touchcancel', end);
    for (const [id, a] of [['tJump', 'jump'], ['tWhip', 'whip'], ['tDash', 'dash'], ['tSlam', 'slam']] as const) {
      const b = $(id);
      b.addEventListener('touchstart', (e) => { e.preventDefault(); b.classList.add('on'); inp.touchPress(a, true); }, { passive: false });
      const up = (e: Event) => { e.preventDefault(); b.classList.remove('on'); inp.touchPress(a, false); };
      b.addEventListener('touchend', up); b.addEventListener('touchcancel', up);
    }
    // dragging anywhere else on the game view turns the camera
    const canvas = $('game'); const look = new Map<number, [number, number]>();
    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); for (const t of e.changedTouches) look.set(t.identifier, [t.clientX, t.clientY]); }, { passive: false });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); for (const t of e.changedTouches) { const p = look.get(t.identifier); if (p) { inp.touchLook(t.clientX - p[0], t.clientY - p[1]); p[0] = t.clientX; p[1] = t.clientY; } } }, { passive: false });
    const lend = (e: TouchEvent) => { for (const t of e.changedTouches) look.delete(t.identifier); };
    canvas.addEventListener('touchend', lend); canvas.addEventListener('touchcancel', lend);
    window.addEventListener('resize', () => { if (!$('touch').classList.contains('hidden')) this.touch(true); });
  }
}
