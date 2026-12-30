#!/usr/bin/env node
/* [giro 3807] SONDA, non giudica: fluidita' dell'ingresso a CPU rallentata (CDP Emulation.setCPUThrottlingRate, CPM_CPU, default 4),
   bracci alternati verde/rosso (__CPM_NO_G3807) sulla stessa macchina, CPM_N giri per braccio (default 2). Misura gli intervalli fra
   fotogrammi (requestAnimationFrame, tempo vero) nei CPM_S secondi (default 12) dopo CPM_WARM secondi di ingresso (default 4): mediana, p95, quota sopra 100 ms. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(E.CPM_CPU || 4), N = +(E.CPM_N || 2), SEC = +(E.CPM_S || 12), TIPO = E.CPM_TIPO || 'big';
const sv0 = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser();
async function giro(rosso) {
  const sv = JSON.parse(sv0), pl = sv.player, w = pl.week | 0;
  pl.cup = Object.assign({}, pl.cup || {}, { active: true, eliminated: false, champion: false, results: [], round: 2 });
  pl.calendar = [{ matchday: 1300 + w, week: w, opponentName: 'FC Tyneside', opponentId: 'new', isHome: true, played: false, type: 'cup', cupRound: 2, cupRoundName: 'Quarti di Finale' }].concat(pl.calendar);
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p);
  await p.addInitScript(o => { window.__CPM_PRESENT = 1; window.__CPM_GLB = true; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_TOD = 'night'; if (o.tipo === 'normale') window.__CPM_NO_G206 = 1; else window.__CPM_TIPO206 = o.tipo; if (o.rosso) window.__CPM_NO_G3807 = 1; localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: sv, rosso, tipo: TIPO });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load' }); await sleep(1500);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1200); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  await p.evaluate(() => window.__CPM_CAREER.playMatch()); const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  for (let k = 0; k < 70 && (await ph()) !== 'walkout'; k++) { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(400); }
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await sleep(+(E.CPM_WARM || 4) * 1000); /* i primi secondi del walkout portano le preparazioni della scena in entrambi i bracci: misura dopo */
  await p.evaluate(() => { window.__FR = []; let l = performance.now(); const f = () => { const n = performance.now(); window.__FR.push(n - l); l = n; if (window.__FR.length < 100000) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await sleep(SEC * 1000);
  const fr = await p.evaluate(() => window.__FR.slice(1)); const ph2 = await ph(); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await ctx.close();
  const s = fr.slice().sort((a, b) => a - b), q = x => s[Math.min(s.length - 1, Math.floor(s.length * x))];
  return { rosso, n: fr.length, med: +q(0.5).toFixed(1), p95: +q(0.95).toFixed(1), max: +s[s.length - 1].toFixed(0), sopra100: +(fr.filter(x => x > 100).length / fr.length).toFixed(3), fase: ph2 };
}
const R = []; for (let i = 0; i < N; i++) for (const rosso of (i % 2 ? [true, false] : [false, true])) { const r = await giro(rosso); R.push(r); console.log(JSON.stringify(r)); }
await b.close(); srv.close();
const agg = k => { const a = R.filter(r => r.rosso === k); return { med: +(a.reduce((x, r) => x + r.med, 0) / a.length).toFixed(1), p95: +(a.reduce((x, r) => x + r.p95, 0) / a.length).toFixed(1), sopra100: +(a.reduce((x, r) => x + r.sopra100, 0) / a.length).toFixed(3) }; };
console.log('CPU x' + CPU, TIPO, 'DOPO', JSON.stringify(agg(false)), 'PRIMA', JSON.stringify(agg(true))); process.exit(0);
