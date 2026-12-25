#!/usr/bin/env node
/* [giro 2336 PO-2563] Guardiano: chi riparte col pallone dopo una combinazione o un dribbling riuscito (blocco 92 di src/12,
   esito «chance») frena prima del traguardo invece di inchiodarsi da 5 u/s a fermo in un fotogramma.
   Banco: situazioni forzate con esito riuscito, testimone __CPM_G2336 (tratto percorso e tempo di scena per fotogramma, in
   entrambi i bracci). Misura il calo di velocita' piu' forte fra due fotogrammi consecutivi (u/s): non dipende dalla durata del fotogramma, che sotto carico cresce.
   GIUDICA: verde <= 1,5 u/s · rosso (__CPM_NO_G2336, da 5 u/s a fermo) >= 3,5 · nessuna scena con la ripartenza in un braccio = 2. La ripartenza 92 al banco nasce solo su gi152 azione 0 (cercata su 12 scene/azioni). */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const GI = (process.env.CPM_GI || '152:0').split(',').map(x => x.split(':').map(Number));
const SOLO = process.env.CPM_SOLO || '';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function scena([gi, az], rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(ctx);
  const p = await ctx.newPage();
  await p.addInitScript((r) => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; window.__CPM_G2336 = []; if (r) window.__CPM_NO_G2336 = 1; }, rosso);
  try {
    await openMatch(p, port, { skipLoadAll: true, name: 'Frena' }); await sleep(800);
    await p.evaluate(g => window.__CPM_FORCE_SIT(g, false), gi).catch(() => {});
    for (let i = 0; i < 40; i++) { const ph = await p.evaluate(() => window.__CPM_PHASE()); if (ph === 'hl_move' || ph === 'hl_choose') break; await sleep(300); }
    await sleep(1200);
    if (await p.evaluate(() => window.__CPM_PHASE()) === 'hl_move') { const bt = await p.$$('button'); for (const x of bt) { const t = (await x.innerText().catch(() => '')) || ''; if (/^Scegli/i.test(t.trim())) { await x.click().catch(() => {}); break; } } }
    for (let i = 0; i < 20; i++) { const ph = await p.evaluate(() => window.__CPM_PHASE()); if (ph === 'hl_choose') break; await sleep(300); }
    await sleep(800);
    await p.evaluate((a) => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(a); }, az || 0).catch(() => {});
    let G = [];
    for (let i = 0; i < 60; i++) { await sleep(500); G = await p.evaluate(() => window.__CPM_G2336.slice()); const n = G.length; if (n > 8 && G[n - 1][1] === G[Math.max(0, n - 6)][1] && G[n - 1][1] > 0) break; }
    return G;
  } finally { await ctx.close(); }
}
function misura(G) {
  let max = 0, prev = null;
  for (let i = 1; i < G.length; i++) { const dt = G[i][2]; if (!(dt > 0) || G[i][0] < G[i - 1][0]) { prev = null; continue; } const v = (G[i][1] - G[i - 1][1]) / dt; if (prev != null) max = Math.max(max, prev - v); prev = v; }
  return max;
}
const R = { verde: [], rosso: [] };
for (const gi of GI) for (const [br, r] of [['verde', false], ['rosso', true]].filter(x => !SOLO || x[0] === SOLO)) {
  const G = await scena(gi, r); const tratto = G.length ? G[G.length - 1][1] : 0;
  if (tratto > 2) { const m = misura(G); R[br].push(m); console.log(`gi${gi.join(':')} ${br}: tratto ${tratto.toFixed(2)} u, calo di velocita' massimo in un fotogramma ${m.toFixed(2)} u/s`); }
  else console.log(`gi${gi.join(':')} ${br}: nessuna ripartenza (${G.length} fotogrammi)`);
}
await b.close(); srv.close();
if (R.verde.length < 1 || R.rosso.length < 1) { console.log('NON GIUDICATO: nessuna scena con la ripartenza in un braccio'); process.exit(2); }
const mv = Math.max(...R.verde), mr = Math.min(...R.rosso);
const ok = mv <= 1.5 && mr >= 3.5;
console.log(`verde: calo massimo ${mv.toFixed(2)} u/s in un fotogramma (soglia 1,5) · rosso: minimo ${mr.toFixed(2)} (soglia 3,5) → ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ok ? 0 : 1);
