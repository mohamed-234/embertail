/**
 * Unifies keyboard, mouse, touch and gamepad into one set of actions.
 * "pressed" actions are latched until the simulation consumes them, so quick taps are never lost.
 */
export type Action = 'jump' | 'whip' | 'dash' | 'slam' | 'sprint' | 'pause';
export type Device = 'keyboard' | 'touch' | 'gamepad';

const KEYS: Record<string, Action> = {
  Space: 'jump', KeyJ: 'whip', KeyF: 'whip', KeyK: 'dash', KeyE: 'dash', KeyL: 'slam', KeyC: 'slam', ControlLeft: 'slam',
  ShiftLeft: 'sprint', ShiftRight: 'sprint', Escape: 'pause', KeyP: 'pause',
};
const PAD: [number, Action][] = [[0, 'jump'], [2, 'whip'], [1, 'dash'], [3, 'slam'], [7, 'sprint'], [5, 'sprint'], [9, 'pause']];

export class Input {
  device: Device = matchMedia('(pointer: coarse)').matches ? 'touch' : 'keyboard';
  onDevice: (d: Device) => void = () => {};
  /** Menu navigation from a gamepad: 'up' | 'down' | 'ok' | 'back'. */
  onNav: (n: string) => void = () => {};
  sensitivity = 1; invertX = false;
  private down = new Set<string>();
  private heldA = new Set<Action>();
  private pressedA = new Set<Action>();
  private padHeld = new Set<Action>();
  private padPrev: boolean[] = [];
  private stickX = 0; private stickY = 0; // touch joystick
  private padX = 0; private padY = 0;
  private camDX = 0; private camDY = 0;
  private padCamX = 0; private padCamY = 0;
  private dragging = false; private lastX = 0; private lastY = 0;
  private navT = 0;

  constructor(canvas: HTMLElement) {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.setDevice('keyboard');
      this.down.add(e.code);
      const a = KEYS[e.code];
      if (a) { this.heldA.add(a); this.pressedA.add(a); }
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && !(e.target as HTMLElement)?.matches?.('input,select,button')) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => { this.down.delete(e.code); const a = KEYS[e.code]; if (a) this.heldA.delete(a); });
    window.addEventListener('blur', () => this.releaseAll());
    canvas.addEventListener('mousedown', (e) => {
      this.setDevice('keyboard');
      if (e.button === 0) this.pressedA.add('whip');
      if (e.button === 2) this.pressedA.add('dash');
      this.dragging = true; this.lastX = e.clientX; this.lastY = e.clientY;
    });
    window.addEventListener('mousemove', (e) => { if (this.dragging) { this.camDX += e.clientX - this.lastX; this.camDY += e.clientY - this.lastY; this.lastX = e.clientX; this.lastY = e.clientY; } });
    window.addEventListener('mouseup', () => (this.dragging = false));
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('gamepadconnected', () => this.setDevice('gamepad'));
  }

  private setDevice(d: Device) { if (this.device !== d) { this.device = d; this.onDevice(d); } }
  releaseAll() { this.down.clear(); this.heldA.clear(); this.padHeld.clear(); this.stickX = this.stickY = 0; this.dragging = false; }

  // ---- touch API (called by the on-screen controls)
  touchStick(x: number, y: number) { this.setDevice('touch'); this.stickX = x; this.stickY = y; }
  touchPress(a: Action, down: boolean) { this.setDevice('touch'); if (down) { this.heldA.add(a); this.pressedA.add(a); } else this.heldA.delete(a); }
  touchLook(dx: number, dy: number) { this.camDX += dx * 1.6; this.camDY += dy * 1.6; }

  /** Read gamepads; call once per frame. */
  poll(dt: number) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp: Gamepad | null = null;
    for (const p of pads) if (p && p.connected) { gp = p; break; }
    this.padX = this.padY = this.padCamX = this.padCamY = 0;
    this.padHeld.clear();
    if (!gp) return;
    const dz = (v: number) => (Math.abs(v) < 0.18 ? 0 : v);
    this.padX = dz(gp.axes[0] || 0); this.padY = -dz(gp.axes[1] || 0);
    this.padCamX = dz(gp.axes[2] || 0); this.padCamY = dz(gp.axes[3] || 0);
    if (gp.buttons[14]?.pressed) this.padX = -1; if (gp.buttons[15]?.pressed) this.padX = 1;
    if (gp.buttons[12]?.pressed) this.padY = 1; if (gp.buttons[13]?.pressed) this.padY = -1;
    let any = this.padX !== 0 || this.padY !== 0;
    for (const [i, a] of PAD) {
      const on = !!gp.buttons[i]?.pressed;
      if (on) { this.padHeld.add(a); any = true; if (!this.padPrev[i]) this.pressedA.add(a); }
    }
    // menu navigation
    this.navT -= dt;
    const b = (i: number) => !!gp!.buttons[i]?.pressed && !this.padPrev[i];
    if (b(0)) this.onNav('ok');
    if (b(1)) this.onNav('back');
    if (this.navT <= 0 && Math.abs(this.padY) > 0.5) { this.onNav(this.padY > 0 ? 'up' : 'down'); this.navT = 0.22; }
    if (Math.abs(this.padY) < 0.3) this.navT = 0;
    for (let i = 0; i < gp.buttons.length; i++) this.padPrev[i] = gp.buttons[i].pressed;
    if (any) this.setDevice('gamepad');
  }

  /** Movement vector: x = right, y = forward, length <= 1. */
  move(): [number, number] {
    const k = (c: string) => (this.down.has(c) ? 1 : 0);
    let x = k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft') + this.stickX + this.padX;
    let y = k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') + this.stickY + this.padY;
    const m = Math.hypot(x, y);
    if (m > 1) { x /= m; y /= m; }
    return [x, y];
  }
  held(a: Action) { return this.heldA.has(a) || this.padHeld.has(a); }
  /** True once per press. */
  consume(a: Action) { const v = this.pressedA.has(a); this.pressedA.delete(a); return v; }
  clearPressed() { this.pressedA.clear(); }
  /** Camera rotation for this frame (radians): [yaw, pitch]. */
  look(dt: number): [number, number] {
    const k = (c: string) => (this.down.has(c) ? 1 : 0);
    const s = this.sensitivity, inv = this.invertX ? -1 : 1;
    const yaw = ((-this.camDX * 0.006 - this.padCamX * 2.6 * dt) * inv + (k('KeyQ') - k('KeyR')) * 2.2 * dt) * s;
    const pitch = (this.camDY * 0.004 + this.padCamY * 1.6 * dt) * s;
    this.camDX = this.camDY = 0;
    return [yaw, pitch];
  }
}
