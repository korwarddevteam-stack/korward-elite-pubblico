/* [giro 1555] GUARDIANO testi di fine partita contro i fatti (giornale «Sport in Rete» di generateLocalPressAnalysis, src/09).
   A «serata»/«stasera» solo per gare dalle 18 in poi: alle 15 nessuna delle 40 analisi la dice, alle 21 almeno una.
   B «Migliore in campo» = il voto piu' alto delle pagelle del motore (playerCtx.motm1555): un compagno, un avversario o l'eroe.
   D il rilancio dell'intervista della SETTIMANA non parla della «partita di oggi» (src/07 rilancio24, src/18 matchCtx weekly).
   C la partita (src/15) passa davvero kickoffHour e motm1555 al giornale (statico sul sorgente).
   Rosso: CPM_ROSSO=1 (arma __CPM_NO_G1555) → A, B e D falliscono. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const fail = []; const ok = (k, m) => console.log('  ✓ ' + k + ' ' + m); const ko = (k, m) => { fail.push(k); console.log('  ✗ ' + k + ' ' + m); };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
await page.addInitScript(R => { window.__CPM_GLB = false; if (R) window.__CPM_NO_G1555 = 1; }, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => typeof generateLocalPressAnalysis === 'function', null, { timeout: 90000 }); await sleep(500);
const r = await page.evaluate(() => {
  const out = { a15: 0, a21: 0, motm: [] };
  for (let i = 0; i < 40; i++) {
    const mr = { won: i % 3 !== 2, drew: false, opponent: 'FC Modenese', homeScore: 2, awayScore: i % 3 === 2 ? 3 : 0 };
    const pp = { goals: i % 2, assists: 0, rating: 6.4, name: 'Dino Bassi', club: 'FC Cittadino' };
    const t = h => JSON.stringify(generateLocalPressAnalysis(mr, pp, { kickoffHour: h, isDerby: i % 5 === 0 }));
    if (/serata|stasera/i.test(t(15))) out.a15++;
    if (/serata|stasera/i.test(t(21))) out.a21++;
  }
  const mr = { won: true, drew: false, opponent: 'FC Modenese', homeScore: 2, awayScore: 0 }, pp = { goals: 0, assists: 0, rating: 6.4, name: 'Dino Bassi', club: 'FC Cittadino' };
  for (const m of [{ nome: 'Morano' }, { nome: 'Greco · MOD' }, { eroe: true }]) out.motm.push([m.eroe ? 'Dino Bassi' : m.nome, generateLocalPressAnalysis(mr, pp, { kickoffHour: 15, motm1555: m }).motm]);
  out.d = 0; out.dTot = 0; out.dPost = 0;
  for (const tone of ['diretto', 'diplomatico', 'umile']) for (let k = 0; k < 30; k++) {
    const q = rilancio24(tone, 'Parliamo di social media|' + k, null, true); out.dTot++; if (/\boggi\b|stasera|novanta minuti/i.test(q.q + ' ' + q.a.map(x => x.txt).join(' '))) out.d++;
    const q2 = rilancio24(tone, 'Partita|' + k, { lega: true }); if (/\boggi\b/i.test(q2.q + ' ' + q2.a.map(x => x.txt).join(' '))) out.dPost++; }
  return out; });
console.log('A', JSON.stringify(r));
(r.a15 === 0 && r.a21 > 0 ? ok : ko)('A', `«serata/stasera» in gare delle 15: ${r.a15}/40 · delle 21: ${r.a21}/40`);
const bOk = r.motm.every(([v, g]) => v === g); (bOk ? ok : ko)('B', r.motm.map(([v, g]) => `${v}→${g}`).join(' · '));
(r.d === 0 && r.dPost > 0 ? ok : ko)('D', `rilancio dell'intervista della settimana con «oggi/stasera/novanta minuti»: ${r.d}/${r.dTot} · dopo una partita resta possibile (${r.dPost})`);
const s15 = fs.readFileSync(new URL('../../src/15-live-match.jsx', import.meta.url), 'utf8');
(/koPen:_koPenEnded,kickoffHour,motm1555:/.test(s15) && /motoreRef\.current\.pagelle\(\)/.test(s15) ? ok : ko)('C', 'la partita passa ora del calcio d\'inizio e pagelle al giornale');
await b.close(); srv.close();
console.log(fail.length ? `✗ fine-1555 ROSSO (${fail.join(',')})${ROSSO ? ' — atteso col rosso' : ''}` : '✅ fine-1555 VERDE');
process.exit(fail.length ? 1 : 0);
