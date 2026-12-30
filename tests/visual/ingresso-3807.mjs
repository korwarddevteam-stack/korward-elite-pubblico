#!/usr/bin/env node
/* [giro 3807] GUARDIANO dello spettacolo dell'ingresso: fiammate al tunnel, flash in tribuna, fuochi nei colori del club.
   Verde: gara di cartello di notte -> 4 getti accesi, flash accesi, almeno un fuoco; gara normale di giorno -> due fontane di scintille e il faro sull'eroe, niente fuoco, flash ne' fuochi;
   chiuso l'ingresso tutto spento. CPM_ROSSO=1: __CPM_NO_G3807, deve uscire rosso (nessun testimone). Corpi accesi. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = E.CPM_ROSSO === '1'; const esiti = [];
async function gira(tipo, tod) {
  const sv = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), pl = sv.player, w = pl.week | 0, coppa = tipo !== 'normale';
  if (coppa) { pl.cup = Object.assign({}, pl.cup || {}, { active: true, eliminated: false, champion: false, results: [], round: 2 }); pl.calendar = [{ matchday: 1300 + w, week: w, opponentName: 'FC Tyneside', opponentId: 'new', isHome: true, played: false, type: 'cup', cupRound: 2, cupRoundName: 'Quarti di Finale' }].concat(pl.calendar); }
  const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p);
  await p.addInitScript(o => { window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_GLB = true; window.__CPM_TOD = o.tod; if (o.tipo !== 'normale') window.__CPM_TIPO206 = o.tipo; else window.__CPM_NO_G206 = 1; if (o.rosso) window.__CPM_NO_G3807 = 1; localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: sv, tipo, tod, rosso: ROSSO });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load' }); await sleep(1500);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 90000 }); await sleep(1000); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_WALK245 = []; });
  await p.evaluate(() => window.__CPM_CAREER.playMatch()); const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  for (let k = 0; k < 80 && (await ph()) !== 'walkout'; k++) { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(400); }
  const t0 = Date.now(); let fine = null;
  while (Date.now() - t0 < 240000) { const f = await ph(); if (f !== 'walkout') { fine = f; break; } await sleep(500); }
  await sleep(1500);
  const r = await p.evaluate(() => { const W = window.__CPM_G3807 || null; let acc = 0; try { (function v(o) { if (!o) return; if (o.isPoints && o.visible && o.material && o.material.blending === 2 && o.name !== 'fuochi1810') acc++; (o.children || []).forEach(v); })(window.__CPM_SCENE3D || null); } catch (e) {} return { W, err: window.__CPM_G3807ERR || null }; });
  await b.close(); srv.close(); return { tipo, tod, fine, ...r };
}
const A = await gira('big', 'night'), B = ROSSO ? null : await gira('normale', 'day');
const ok = [];
const a = A.W; ok.push(['cartello di notte: testimone', !!a]);
if (a) { ok.push(['4 getti di fuoco', a.getti === 4 && a.tipoGetti === 'fuoco']); ok.push(['colonne di fuoco accese', a.fiammeMax > 150]); ok.push(['scintille', a.scintilleMax > 40]); ok.push(['faro sull\'eroe', a.faroMax > 0.5]); ok.push(['flash accesi', a.flashMax > 5]); ok.push(['fuochi', a.fuochi >= 3]); ok.push(['fuochi nel quadro alto', (a.fwNdc || []).length > 0 && a.fwNdc.every(q => Math.abs(q[0]) <= 0.85 && q[1] >= 0.3 && q[1] <= 0.95 && q[2] < 1)]); }
ok.push(['ingresso chiuso in partita', A.fine === 'playing' || A.fine === 'hl_intro']);
if (B) { const q = B.W; ok.push(['normale di giorno: testimone', !!q]); if (q) { ok.push(['normale: due fontane di scintille, niente fuoco', q.getti === 2 && q.tipoGetti === 'scintille' && q.fiammeMax === 0 && q.scintilleMax > 20]); ok.push(['normale: faro sull\'eroe', q.faroMax > 0.5]); ok.push(['giorno: nessun flash', q.flash === 0]); ok.push(['normale: nessun fuoco', q.fuochi === 0]); } }
console.log(JSON.stringify({ A, B }));
const rossi = ok.filter(x => !x[1]); for (const [n, v] of ok) console.log(v ? 'ok ' : 'NO ', n);
console.log(ROSSO ? 'BRACCIO ROSSO (__CPM_NO_G3807)' : 'BRACCIO VERDE', rossi.length ? `ROSSO: ${rossi.map(x => x[0]).join(', ')}` : 'VERDE');
process.exit(rossi.length ? 1 : 0);
