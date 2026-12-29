#!/usr/bin/env node
/* [giro 1979 PO-2206] GUARDIANO: IL RITMO DI UNA PARTITA INTERA. Gioca una partita vera (seme 23, scelta «last», 384x758, corpi e teatro accesi) a passo
   fisso di 33 ms, senza disegnare, e per ogni fotogramma degli highlight legge la camera DISEGNATA, il nero dello stacco e l'eroe sul quadro.
   Verde: 1) l'highlight entra coperto (nero o, dal 2986, campo 2D); 2) uscendo dal primo piano d'apertura la camera non supera 65 u/s; 3) a vista non gira oltre 165 gradi/s;
   4) l'eroe non sta fuori dal quadro durante la sua costruzione. Rosso con __CPM_NO_G1979: 2 e 4 devono cadere (l'ingresso ora lo copre il campo 2D anche nel rosso; misurato: 85-104 u/s · 1,1 s fuori).
   I bracci girano in due processi. CPM_SOLO=verde|rosso per uno solo; CPM_JSON=file salva i fotogrammi. */
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const E = process.env, QUI = fileURLToPath(import.meta.url);
const gioca = async rosso => {
  const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
  const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), pl = save.player || save; pl.name += ' 23';
  const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(), errori = []; await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
  const OROLOGIO = () => { /* orologio della pagina guidato dalla sonda */
    const rNow = performance.now.bind(performance), rST = window.setTimeout.bind(window), rDate = Date.now(), r0 = rNow();
    let off = 0, film = false, V = 0, id = 1; const T = new Map(), R = new Map(); const now = () => film ? V : rNow() + off;
    performance.now = now; const _D = Date; window.Date = class extends _D { constructor(...a) { if (a.length) super(...a); else super(rDate + now() - r0); } static now() { return rDate + now() - r0; } };
    window.setTimeout = (f, d, ...a) => { const i = id++; T.set(i, { t: now() + Math.max(0, +d || 0), f, a }); return i; };
    window.setInterval = (f, d, ...a) => { const i = id++; T.set(i, { t: now() + Math.max(1, +d || 0), f, a, p: Math.max(1, +d || 0) }); return i; };
    window.clearTimeout = window.clearInterval = i => { T.delete(i); };
    window.requestAnimationFrame = f => { const i = id++; R.set(i, f); return i; }; window.cancelAnimationFrame = i => { R.delete(i); };
    const chiama = (f, a) => { try { typeof f === 'function' ? f(...a) : (0, eval)(f); } catch (e) { rST(() => { throw e; }, 0); } };
    const timer = () => { const n = now(); let g = 0; for (;;) { let k = null, kt = n; for (const [i, q] of T) if (q.t <= kt) { kt = q.t; k = i; } if (k == null || ++g > 200) break; const q = T.get(k); if (q.p) q.t = Math.max(q.t + q.p, n - q.p); else T.delete(k); chiama(q.f, q.a); } };
    const raf = () => { const L = [...R.values()]; R.clear(); const n = now(); for (const f of L) chiama(f, [n]); };
    const P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype, P1 = window.WebGLRenderingContext && WebGLRenderingContext.prototype;
    for (const p of [P, P1]) if (p) for (const m of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) if (p[m]) { const o = p[m]; p[m] = function (...a) { if (window.__SALTA) return; return o.apply(this, a); }; }
    const ciclo = () => { if (!film) { timer(); raf(); } rST(ciclo, 8); }; rST(ciclo, 8);
    window.__FILM = { on() { V = now(); film = true; }, off() { off = V - rNow(); film = false; window.__SALTA = false; },
      async passo(ms, salta) { window.__SALTA = !!salta; V += ms; for (const a of document.getAnimations()) { try { if (!a.__f) { a.__f = 1; a.pause(); } a.currentTime = (+a.currentTime || 0) + ms; } catch (e) {} } timer(); raf(); await new Promise(r => rST(r, 0)); } }; };
  await page.addInitScript(OROLOGIO);
  await page.addInitScript(([s, r, fl]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night'; window.__CPM_CONTA2178 = 1; /* [giro 2178] primi piani accesi in ogni highlight: qui si giudica il loro ritmo */ window.__CPM_NO_G2253 = 1; window.__CPM_NO_G2822 = 1; /* [giro 2277] il 2253 ridistribuisce le scene: spento nei due bracci, il seme ritrova la partita su cui sono tarate le soglie (CPM_FLAGS=__CPM_NO_G2253= la gioca con le scene di oggi) */ if (r) window.__CPM_NO_G1979 = 1; for (const f of fl) { const [k, v] = f.split('='); window[k] = v === '' ? undefined : +(v == null ? 1 : v); }
    localStorage.setItem('cpm-match-speed', '1'); if (!sessionStorage.getItem('__p')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p', '1'); } }, [save, rosso, (E.CPM_FLAGS || '').split(',').filter(Boolean)]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  const att = async (f, ms = 90000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await page.evaluate(f)) return true; } catch (e) {} await sleep(100); } return false; };
  await att(() => !!document.getElementById('root').children.length); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await att(() => !!window.__CPM_CAREER, 20000); await sleep(1500);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.evaluate(() => window.__FILM.on()); await att(() => !!window.__CPM_AUTOPLAY, 20000);
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 23, policy: 'last', tickMs: 150 }));
  const fase = () => page.evaluate(() => { try { return window.__CPM_PHASE() || ''; } catch (e) { return ''; } });
  for (let k = 0; k < 1500; k++) { const ph = await fase(); if (ph === 'playing' || ph.startsWith('hl_')) break; await page.evaluate(() => window.__FILM.passo(100, true)); await sleep(8); }
  for (let k = 0; k < 400; k++) { if (await page.evaluate(async () => { await window.__FILM.passo(1, true); return (window.__CPM_MXCLIP | 0) > 0; })) { if (k) await sleep(1500); break; } await sleep(50); } /* i corpi si caricano in tempo vero */
  await page.evaluate(() => { THREE.Scene.prototype.onBeforeRender = function (r, sc, cam) { if (!cam || !cam.isPerspectiveCamera || cam.aspect > 2.2) return; const e = cam.matrixWorld.elements; window.__Q = [e[12], e[13], e[14], -e[8], -e[9], -e[10], cam.fov]; }; });
  const t0 = Date.now(), R = []; let hl = 0, prev = '';
  while (Date.now() - t0 < 540000) { const inH = prev.startsWith('hl_');
    const q = await page.evaluate(async d => { window.__Q = null; await window.__FILM.passo(d, true); const g = window.__CPM_G96 ? window.__CPM_G96() : null, el = document.querySelector('[data-cut758]');
      return { ph: window.__CPM_PHASE(), es: !![...document.querySelectorAll('button')].find(b => /^continua$/i.test(b.textContent.trim())), c: window.__Q, n: (() => { const ph = window.__CPM_PHASE(); if (ph === 'hl_intro' && window.__F0 === 'playing') window.__I = (window.__I | 0) + 1; window.__F0 = ph; return ph === 'hl_intro' && (window.__CPM_P2986 || []).length < (window.__I | 0); })() ? 1 /* [giro 3304] dal 2986 il campo 2D resta sopra la scena finche' non e' pronta: coperta come col nero */ : el && el.getAnimations().length ? +getComputedStyle(el).opacity : 0, hf: g && g.hf, hh: g && g.hh, ws: g && g.ws }; }, inH ? 33 : 50).catch(() => null);
    if (!q) break; if (q.ph.startsWith('hl_') && !inH) hl++; prev = q.ph; q.hl = hl; R.push(q); if (q.ph === 'ended') break; }
  await b.close(); srv.close(); if (E.CPM_JSON) fs.writeFileSync(E.CPM_JSON + (rosso ? '-rosso' : '-verde'), JSON.stringify(R));
  let neroMin = 1, uscita = 0, giro = 0, fuori = 0, nIntro = 0, p = null, fila = 0;
  for (let i = 0; i < R.length; i++) { const r = R[i], inH = r.ph.startsWith('hl_'); if (!inH || !r.c) { p = null; continue; }
    if (i && !R[i - 1].ph.startsWith('hl_')) { neroMin = Math.min(neroMin, r.n); nIntro++; }
    if (p && Math.max(r.n, p.n) < 0.8) { const v = Math.hypot(r.c[0] - p.c[0], r.c[1] - p.c[1], r.c[2] - p.c[2]) / 0.033, a = Math.acos(Math.max(-1, Math.min(1, r.c[3] * p.c[3] + r.c[4] * p.c[4] + r.c[5] * p.c[5]))) * 180 / Math.PI / 0.033;
      if (r.ph === 'hl_intro') uscita = Math.max(uscita, v); giro = Math.max(giro, a); }
    const via = r.ph === 'hl_result' && /buildup/.test(r.ws || '') && r.n < 0.8 && r.hf && r.hh, dentro = via && [r.hf, r.hh, r.hf.map((x, j) => (x + r.hh[j]) / 2)].some(q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1);
    fila = via && !dentro ? fila + 1 : 0; fuori = Math.max(fuori, fila * 0.033); p = r; }
  return { fine: prev, hl, nIntro, neroMin, uscita: +uscita.toFixed(0), giro: +giro.toFixed(0), fuori: +fuori.toFixed(2), errori };
};
if (E.CPM_BRACCIO) { console.log('ESITO ' + JSON.stringify(await gioca(E.CPM_BRACCIO === 'rosso'))); process.exit(0); }
const figlio = br => new Promise(ok => { let o = ''; const c = spawn(process.execPath, [QUI], { env: { ...E, CPM_BRACCIO: br } }); c.stdout.on('data', d => { o += d; }); c.stderr.on('data', d => process.stderr.write(d)); c.on('close', () => { const m = o.match(/ESITO (.*)/); ok(m ? JSON.parse(m[1]) : null); }); });
const bracci = E.CPM_SOLO ? [E.CPM_SOLO] : ['verde', 'rosso'], esiti = await Promise.all(bracci.map(figlio)); let ko = 0;
const dice = (ok, t) => { console.log((ok ? '✅ ' : '❌ ') + t); if (!ok) ko++; };
bracci.forEach((br, i) => { const r = esiti[i]; console.log(br, JSON.stringify(r));
  if (!r || r.fine !== 'ended' || r.nIntro < 3) return dice(false, br + ': partita non giudicata (servono la fine e almeno 3 highlight)');
  dice(!r.errori.length, br + ': nessun errore di pagina');
  if (br === 'verde') { dice(r.neroMin >= 0.95, `ingresso coperto (${r.neroMin})`); dice(r.uscita <= 65, `uscita dal primo piano ${r.uscita} u/s (max 65)`); dice(r.giro <= 165, `giro di camera a vista ${r.giro} gradi/s (max 165)`); dice(r.fuori <= 0.2, `eroe fuori dal quadro mentre costruisce ${r.fuori} s (max 0,2)`); }
  else { dice(r.uscita >= 72, `rosso: uscita veloce ${r.uscita} u/s (min 72)`); dice(r.fuori >= 0.6, `rosso: eroe fuori dal quadro ${r.fuori} s (min 0,6)`); } });
console.log(ko ? 'ritmo-1979 ❌' : 'ritmo-1979 ✅'); process.exit(ko ? 1 : 0);
