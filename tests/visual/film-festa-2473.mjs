#!/usr/bin/env node
/* [giro 2473] SONDA, non giudica: la premiazione vista dal giocatore in uno stadio pieno, una foto a meta' di ogni momento.
   CPM_TOD=day|dusk|night · CPM_KINDS=league,cup,int,euro,promo · CPM_NO=interruttori · CPM_OUT=cartella · CPM_GLB=0 corpi spenti · CPM_LIGHT=1 festa senza coppa · CPM_TEMPO=2 stadio girato come al 90' · CPM_VERA=1 dentro la finale di coppa della carriera (stadio, bandiere e bandierone veri). */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const { settori2473 } = await import('./lib/settori-2473.mjs'); const OUT = E.CPM_OUT || '/tmp/festa'; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) console.log(m.text().slice(0, 400)); }); p.on('pageerror', e => console.log('errore', String(e.message).slice(0, 160)));
await p.addInitScript(o => { window.__CPM_GLB = o.glb; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_TOD = o.tod; for (const f of o.no) window[f] = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 60000;
  window.__CPM_CROWD_OVERRIDE = { tier: 'final', fill: 0.98, awayFill: 0.95, intensity: 1, capacity: 60000, attendance: 59000, seed: 7, meteo23: '' }; }, { glb: E.CPM_GLB !== '0', tod: E.CPM_TOD || 'night', no: (E.CPM_NO || '').split(',').filter(Boolean) });
if (E.CPM_VERA === '1') { const sv = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), pl = sv.player, w = pl.week | 0;
  pl.cup = Object.assign({}, pl.cup || {}, { active: true, eliminated: false, champion: false, results: [], round: 4 }); pl.calendar = [{ matchday: 1300 + w, week: w, opponentName: 'FC Tyneside', opponentId: 'new', isHome: true, played: false, type: 'cup', cupRound: 4, cupRoundName: 'Finale' }].concat(pl.calendar);
  await p.addInitScript(s => { delete window.__CPM_STADIUM_TPL_FORCE; delete window.__CPM_STADIUM_CAP_FORCE; delete window.__CPM_CROWD_OVERRIDE; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, sv);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load' }); await sleep(1500); await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {});
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1200); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); }); const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  for (let k = 0; k < 160 && (await ph()) !== 'playing'; k++) { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua|Salta/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(500); } console.log('fase', await ph()); }
else await openMatch(p, srv.address().port, { name: 'Festa2473' }); await sleep(3000);
if (E.CPM_TEMPO === '2') { await p.evaluate(() => { window.__CPM_TEMPO420 = 2; }); await sleep(1500); }
console.log('settori [casa, ospiti]', JSON.stringify(await settori2473(p)));
for (const k of (E.CPM_KINDS || 'cup').split(',')) {
  await p.evaluate(([k, l]) => window.__CPM_FORCE_CEREMONY({ name: 'COPPA NAZIONALE', kind: k, light: l }), [k, E.CPM_LIGHT === '1']); await p.waitForFunction(() => window.__CPM_CER425 && window.__CPM_CER425.beatsD, null, { timeout: 40000 }); const sc = await p.evaluate(() => window.__CPM_CER425); let acc = 0;
  for (let i = 0; i < sc.beats.length; i++) { await p.evaluate(t => { window.__CPM_CERT_SET = t; }, acc + sc.beatsD[i] * 0.5); await sleep(3200); await p.screenshot({ path: `${OUT}/${k}-${i}-${sc.beats[i]}.jpg`, type: 'jpeg', quality: 88 }); acc += sc.beatsD[i]; }
  console.log(k, sc.beats.join('>'), JSON.stringify(await p.evaluate(() => window.__CPM_G2473 || null))); }
await b.close(); srv.close(); process.exit(0);
