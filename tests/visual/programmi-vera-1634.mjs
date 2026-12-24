#!/usr/bin/env node
/* [giro 1634] SONDA (non guardiano): come attesa-vera-1528 ma conta i programmi grafici compilati (linkProgram) e in che fase, poi gioca HL highlight (default 3) risolvendo la scelta. Uso: N=1 CPU=2 node programmi-vera-1634.mjs */
/* [giro 1528 · PO-1755] SONDA (non guardiano): l'attesa vista dal giocatore all'avvio della partita, sul percorso vero.
   Banco v2 412x915, corpi accesi, __CPM_COMEVERO703 (preparazione del gioco vero) + __CPM_WALKTEST74; pre-partita per PRE ms,
   «Gioca la partita», formazioni per FORM ms, tocco su «Ingresso in campo». Dal tocco: velo disegnato, scena compilata
   (__CPM_HYPER_COMPILED74), velo tolto (__CPM_ATT703V.tolta), ingresso (walkout), fischio (playing), buco massimo fra due rAF
   e pezzi della preparazione dopo il tocco (__CPM_W720.log). Uso: cd tests/visual && CPM_CHROME=... CPU=2 N=2 node attesa-vera-1528.mjs */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const CPU = +(process.env.CPU || 2), PRE = +(process.env.PRE ?? 6000), FORM = +(process.env.FORM ?? 3000), N = +(process.env.N || 2);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errs = [];
const clic = (page, re) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, re.source);
for (let n = 0; n < N; n++) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate(() => { window.__LP = []; for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) { if (!C) continue; const o = C.prototype.linkProgram; C.prototype.linkProgram = function (p) { let f = '-'; try { f = window.__CPM_PHASE ? window.__CPM_PHASE() : '-'; } catch (e) {} const t0 = performance.now(); const r = o.call(this, p); window.__LP.push([f, performance.now()]); return r; }; } });
  await page.evaluate(() => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_PRESENT = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_W720 = { n: 0, log: [] };
    window.__T = {}; let l = performance.now(); window.__T.maxg = 0; const st = () => { const t = performance.now(); const T = window.__T; if (T.on) { if (t - l > T.maxg) T.maxg = t - l; if (!T.comp && window.__CPM_HYPER_COMPILED74 === true) T.comp = t; const ph = window.__CPM_PHASE && window.__CPM_PHASE(); if (ph === 'walkout' && !T.walk) T.walk = t; if (ph === 'playing' && !T.play) T.play = t; } l = t; requestAnimationFrame(st); }; requestAnimationFrame(st); });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const w = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player || s; const m = (p.calendar || []).filter(m => !m.played && !m.type).sort((a, b) => a.week - b.week)[0]; return m && m.week; });
  if (w) { await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false, playedMd: null }), w); await sleep(1500); }
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  for (let k = 0; k < 12; k++) { const r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === true) break; if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); else await page.evaluate(() => { window.__CPM_CAREER.step(); try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); }
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000, polling: 100 }).catch(() => {});
  await sleep(PRE);
  for (let k = 0; k < 40; k++) { const f = await page.evaluate(() => window.__CPM_PHASE()).catch(() => null); if (f === 'formations') break; await clic(page, /Gioca la partita|Vedi le formazioni/); await sleep(300); }
  await sleep(FORM);
  const TC = await page.evaluate(() => { window.__T.on = 1; window.__T.tc = performance.now(); return window.__T.tc; }); await clic(page, /Ingresso in campo/);
  await page.waitForFunction(() => window.__T.play, null, { timeout: 150000, polling: 200 }).catch(() => {});
  const r = await page.evaluate((TC) => { const v = window.__CPM_ATT703V || {}; const T = window.__T; const s = x => x != null ? Math.round((x - TC) / 100) / 10 : null; const dp = {}; for (const [k, ms, t] of window.__CPM_W720.log) if (t >= TC) dp[k] = Math.round((dp[k] || 0) + ms); return { velo: s(v.disegnata), tolta: s(v.tolta), compilato: s(T.comp), walkout: s(T.walk), playing: s(T.play), maxg: Math.round(T.maxg), dopo: dp }; }, TC);
  const lp0 = await page.evaluate(() => window.__LP.length);
  const t0 = Date.now(); let hl = 0, prev = '';
  while (Date.now() - t0 < +(process.env.DUR || 240000) && hl < +(process.env.HL || 3)) { const f = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (f === 'hl_choose') { await sleep(1500); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} }); } if (f === 'hl_result' && prev !== 'hl_result') hl++; if (f === 'ended') break; prev = f; await sleep(400); }
  const lp = await page.evaluate((n0) => { const a = {}; window.__LP.slice(n0).forEach(([f]) => a[f] = (a[f] || 0) + 1); return { tot: window.__LP.length, dopoFischio: a }; }, lp0);
  console.log('PROGRAMMI ' + JSON.stringify(lp) + ' highlight ' + hl);
  console.log(`giro ${n + 1} CPU x${CPU} pre ${PRE / 1000}s form ${FORM / 1000}s · dal tocco: velo ${r.velo} s · compilato ${r.compilato} s · velo tolto ${r.tolta} s · ingresso ${r.walkout} s · fischio ${r.playing} s · blocco max ${r.maxg} ms · pezzi dopo il tocco ${JSON.stringify(r.dopo)}`);
  await ctx.close();
}
await b.close(); srv.close(); if (errs.length) console.log('errori', errs.slice(0, 3));
