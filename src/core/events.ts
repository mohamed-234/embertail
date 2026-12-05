/** Minimal typed-by-convention event bus. The simulation emits, views/audio/UI listen. */
export type Handler = (...args: any[]) => void;
export class Emitter {
  private map = new Map<string, Handler[]>();
  on(evt: string, fn: Handler) {
    const l = this.map.get(evt);
    if (l) l.push(fn);
    else this.map.set(evt, [fn]);
    return this;
  }
  emit(evt: string, ...args: any[]) {
    const l = this.map.get(evt);
    if (l) for (let i = 0; i < l.length; i++) l[i](...args);
  }
  clear() {
    this.map.clear();
  }
}
