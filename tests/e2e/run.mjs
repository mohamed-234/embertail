/**
 * Browser test: opens the built game in headless Chromium and checks the real thing.
 * Run `npm run build` first, then `npm run test:e2e`. Needs Playwright with Chromium on the machine.
 * Set E2E_URL to test a server that is already running instead of the built `dist` folder.
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const PORT = 4179;
let server;
let base = process.env.E2E_URL;
if (!base) {
  server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
  base = `http://localhost:${PORT}/`;
  for (let i = 0; i < 60; i++) { try { if ((await fetch(base)).ok) break; } catch { /* not up yet */ } await new Promise((r) => setTimeout(r, 250)); }
}
const url = base + (base.includes('?') ? '&' : '?') + 'debug';

const results = [];
const errors = [];
async function check(name, fn) {
  const t = Date.now();
  try { const note = await fn(); results.push({ name, ok: true, note: note || '', ms: Date.now() - t }); console.log(`PASS  ${name}${note ? '  — ' + note : ''}`); }
  catch (e) { results.push({ name, ok: false, note: String(e.message || e).split('\n')[0], ms: Date.now() - t }); console.log(`FAIL  ${name}  — ${String(e.message || e).split('\n')[0]}`); }
}
const must = (cond, msg) => { if (!cond) throw new Error(msg); };

const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-precise-memory-info'] });
function watch(page) {
  page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && !m.text().includes('GL Driver Message'))) errors.push(`${m.type()}: ${m.text().slice(0, 200)}`); });
  page.on('pageerror', (e) => errors.push('page error: ' + e.message.slice(0, 200)));
}
const visible = (page, id) => page.evaluate((i) => !document.getElementById(i).classList.contains('hidden'), id);
const openMenu = async (page) => { await page.goto(url); await page.waitForSelector('#menu:not(.hidden)', { timeout: 90000 }); };
const start = async (page, id) => { await page.evaluate((l) => { const g = window.__game; g.save.data.unlocked = 12; return g.startLevel(l); }, id); await page.waitForTimeout(700); };
const pos = (page) => page.evaluate(() => { const b = window.__game.sim.player.body; return { x: b.x, y: b.y, z: b.z }; });

const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
const page = await ctx.newPage(); watch(page);

await check('game loads and shows the main menu', async () => { await openMenu(page); must(await visible(page, 'menu'), 'menu hidden'); });

await check('menu buttons open their screens and Back returns', async () => {
  for (const [btn, screen] of [['btnLevels', 'levels'], ['btnAch', 'achievements'], ['btnSettings', 'settings'], ['btnHow', 'how']]) {
    await page.click('#' + btn); await page.waitForTimeout(250);
    must(await visible(page, screen), `${screen} did not open`);
    await page.click(`#${screen} [data-back]`); await page.waitForTimeout(250);
    must(await visible(page, 'menu'), `Back from ${screen} did not return to menu`);
  }
});

await check('level select shows 12 stages, only the first unlocked on a new save', async () => {
  await page.click('#btnLevels'); await page.waitForTimeout(250);
  const r = await page.evaluate(() => { const c = [...document.querySelectorAll('#levelGrid button')]; return { n: c.length, locked: c.filter((b) => b.disabled).length }; });
  await page.click('#levels [data-back]');
  must(r.n === 12, `found ${r.n} stage buttons`); must(r.locked === 11, `${r.locked} locked, expected 11`);
  return `${r.n} stages, ${r.locked} locked`;
});

await check('settings are saved and survive a reload', async () => {
  await page.click('#btnSettings');
  await page.evaluate(() => { const e = document.getElementById('setMusic'); e.value = '30'; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.click('#settings [data-back]');
  await openMenu(page);
  const v = await page.evaluate(() => window.__game.save.data.settings.music);
  must(Math.abs(v - 0.3) < 0.011, `music volume after reload = ${v}`);
});

await check('Play starts stage 1-1 and the HUD appears', async () => {
  await page.click('#btnPlay'); await page.waitForTimeout(2500);
  const st = await page.evaluate(() => ({ state: window.__game.state, id: window.__game.sim?.data.id }));
  must(st.id === '1-1', `level is ${st.id}`); must(await visible(page, 'hud'), 'HUD hidden');
});

await check('keyboard moves the hero and jump works', async () => {
  await page.waitForTimeout(1500);
  const a = await pos(page);
  await page.keyboard.down('w'); await page.waitForTimeout(900); await page.keyboard.up('w');
  const b = await pos(page);
  must(Math.hypot(b.x - a.x, b.z - a.z) > 1, 'hero did not move');
  await page.keyboard.down('Space'); await page.waitForTimeout(250);
  const c = await pos(page); await page.keyboard.up('Space');
  must(c.y > b.y + 0.3, 'hero did not jump');
  return `moved ${Math.hypot(b.x - a.x, b.z - a.z).toFixed(1)} m`;
});

await check('Esc pauses, Resume continues, time stops while paused', async () => {
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  must(await visible(page, 'pause'), 'pause screen missing');
  const t1 = await page.evaluate(() => window.__game.sim.time); await page.waitForTimeout(600);
  const t2 = await page.evaluate(() => window.__game.sim.time);
  must(t1 === t2, 'game time moved while paused');
  await page.click('#btnResume'); await page.waitForTimeout(600);
  must(!(await visible(page, 'pause')), 'pause screen still open');
  must((await page.evaluate(() => window.__game.sim.time)) > t2, 'game did not resume');
});

await check('pause menu: settings, how to play, restart and quit all work', async () => {
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  await page.click('#btnPauseSettings'); await page.waitForTimeout(200); must(await visible(page, 'settings'), 'settings'); await page.click('#settings [data-back]'); await page.waitForTimeout(200);
  must(await visible(page, 'pause'), 'did not return to pause from settings');
  await page.click('#btnPauseHow'); await page.waitForTimeout(200); must(await visible(page, 'how'), 'how'); await page.click('#how [data-back]'); await page.waitForTimeout(200);
  await page.click('#btnRestart'); await page.waitForTimeout(1500);
  must((await page.evaluate(() => window.__game.sim.time)) < 2, 'restart did not reset the stage');
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  await page.click('#btnQuit'); await page.waitForTimeout(300);
  if (await visible(page, 'confirm')) await page.click('#confirmYes');
  await page.waitForTimeout(800); must(await visible(page, 'menu'), 'quit did not return to menu');
});

await check('all 12 stages load and draw without errors', async () => {
  const ids = await page.evaluate(() => window.__game.save && ['1-1', '1-2', '1-B', '2-1', '2-2', '2-B', '3-1', '3-2', '3-B', '4-1', '4-2', '4-B']);
  let maxCalls = 0, maxTris = 0;
  for (const id of ids) {
    const before = errors.length;
    await start(page, id); await page.waitForTimeout(900);
    const r = await page.evaluate(() => { const g = window.__game; return { id: g.sim.data.id, calls: g.renderer.gl.info.render.calls, tris: g.renderer.gl.info.render.triangles, y: g.sim.player.body.y, kill: g.sim.data.killY }; });
    must(r.id === id, `asked for ${id}, got ${r.id}`); must(r.calls > 5, `${id}: nothing drawn`); must(r.y > r.kill, `${id}: hero fell at spawn`);
    must(errors.length === before, `${id}: ${errors[before]}`);
    maxCalls = Math.max(maxCalls, r.calls); maxTris = Math.max(maxTris, r.tris);
    await page.evaluate(() => window.__game.toMenu()); await page.waitForTimeout(250);
  }
  return `most draw calls in one frame: ${maxCalls}, most triangles: ${maxTris}`;
});

await check('reaching the beacon shows results, saves progress and unlocks the next stage', async () => {
  await page.evaluate(() => { localStorage.clear(); }); await openMenu(page);
  await page.click('#btnPlay'); await page.waitForTimeout(2000);
  await page.evaluate(() => { const s = window.__game.sim, b = s.player.body, q = s.data.goal; b.x = q.x; b.y = q.y + 0.3; b.z = q.z; b.vy = 0; });
  await page.waitForSelector('#complete:not(.hidden)', { timeout: 15000 });
  const d = await page.evaluate(() => JSON.parse(localStorage.getItem('embertail.save.v1')));
  must(d.unlocked >= 2, `unlocked = ${d.unlocked}`); must(d.levels['1-1']?.done, 'level record not saved');
  await openMenu(page);
  must(await page.evaluate(() => !document.getElementById('btnContinue').classList.contains('hidden')), 'Continue button missing after reload');
  return `best score saved: ${d.levels['1-1'].best}`;
});

await check('Next stage button moves on to 1-2', async () => {
  await start(page, '1-1');
  await page.evaluate(() => { const s = window.__game.sim, b = s.player.body, q = s.data.goal; b.x = q.x; b.y = q.y + 0.3; b.z = q.z; b.vy = 0; });
  await page.waitForSelector('#complete:not(.hidden)', { timeout: 15000 }); await page.waitForTimeout(400);
  await page.click('#btnNext'); await page.waitForTimeout(2500);
  must((await page.evaluate(() => window.__game.sim.data.id)) === '1-2', 'did not start 1-2');
});

await check('taking damage costs a heart; losing every life shows Game Over; Retry works', async () => {
  await start(page, '1-1'); await page.waitForTimeout(800);
  const hp = await page.evaluate(() => { const s = window.__game.sim; const a = s.player.hp; s.player.hurt(s.player.body.x + 1, s.player.body.z, true); return a - s.player.hp; });
  must(hp === 1, `hearts lost after one hit = ${hp}`);
  await page.evaluate(() => { const s = window.__game.sim; s.lives = 0; s.player.invuln = 0; s.player.hp = 1; s.player.body.y = s.data.killY - 5; });
  await page.waitForSelector('#gameover:not(.hidden)', { timeout: 15000 });
  await page.click('#btnRetry'); await page.waitForTimeout(1500);
  const r = await page.evaluate(() => ({ lives: window.__game.sim.lives, st: window.__game.state }));
  must(r.lives === 5, `lives after retry = ${r.lives}`);
});

await check('boss stage: boss bar appears when the fight starts', async () => {
  await start(page, '1-B');
  await page.evaluate(() => { const s = window.__game.sim, b = s.player.body, q = s.data.boss; b.x = q.x + 5; b.y = q.y + 0.3; b.z = q.z + 5; s.player.invuln = 99; });
  await page.waitForSelector('#bossBar:not(.hidden)', { timeout: 15000 });
  await page.evaluate(() => window.__game.toMenu()); await page.waitForTimeout(300);
});

await check('20 restarts in a row do not leak graphics memory', async () => {
  await start(page, '2-1'); await page.waitForTimeout(500);
  const m = () => page.evaluate(() => { const i = window.__game.renderer.gl.info.memory; return { geo: i.geometries, tex: i.textures, heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : -1 }; });
  for (let i = 0; i < 3; i++) await start(page, '2-1');
  const a = await m();
  for (let i = 0; i < 20; i++) await page.evaluate(() => window.__game.startLevel('2-1'));
  await page.waitForTimeout(800);
  const b = await m();
  must(b.geo <= a.geo + 2, `geometries grew ${a.geo} -> ${b.geo}`); must(b.tex <= a.tex + 2, `textures grew ${a.tex} -> ${b.tex}`);
  await page.evaluate(() => window.__game.toMenu());
  return `geometries ${a.geo} -> ${b.geo}, textures ${a.tex} -> ${b.tex}, JS memory ${a.heap} MB -> ${b.heap} MB`;
});

await check('Reset progress wipes the save', async () => {
  await openMenu(page);
  await page.click('#btnSettings'); await page.click('#btnReset'); await page.waitForTimeout(250);
  must(await visible(page, 'confirm'), 'no confirmation asked'); await page.click('#confirmYes'); await page.waitForTimeout(400);
  const d = await page.evaluate(() => window.__game.save.data);
  must(d.unlocked === 1 && Object.keys(d.levels).length === 0, 'save not reset');
});
await ctx.close();

// phone-sized screen with touch
const mctx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
const mp = await mctx.newPage(); watch(mp);
await check('phone screen: menu fits, touch buttons show and work', async () => {
  await openMenu(mp);
  const fit = await mp.evaluate(() => [...document.querySelectorAll('#menu button:not(.hidden)')].every((b) => { const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1; }));
  must(fit, 'a menu button is off screen');
  await mp.tap('#btnPlay'); await mp.waitForTimeout(3500);
  must(await visible(mp, 'touch'), 'touch controls hidden');
  const a = await pos(mp);
  const bx = await mp.locator('#tJump').boundingBox();
  await mp.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2);
  let top = a.y; for (let i = 0; i < 8; i++) { await mp.waitForTimeout(60); top = Math.max(top, (await pos(mp)).y); }
  must(top > a.y + 0.3, 'jump button did nothing');
  await mp.screenshot({ path: new URL('./shots/phone.png', import.meta.url).pathname });
});
await check('portrait phone: asks the player to rotate', async () => {
  await mp.setViewportSize({ width: 390, height: 844 }); await mp.waitForTimeout(400);
  must(await visible(mp, 'rotate'), 'no rotate message');
});
await mctx.close();

await check('no errors or warnings in the browser console during the whole run', async () => { must(errors.length === 0, [...new Set(errors)].slice(0, 4).join(' | ')); });

await browser.close(); server?.kill();
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
