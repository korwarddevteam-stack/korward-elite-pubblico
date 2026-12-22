#!/usr/bin/env node
/* [giro 1275 PO-1502] GUARDIANO: la parata del tiro del COMPAGNO (assist sprecato, esito «chance» → parato) non rotola fuori dall'area.
   Misurato prima, partita vera seme 77 («Servi THORNTON libero»): il pallone respinto andava da x 94 a x 74,3 logici rotolando da solo
   (scrittore «esito:deflect»): su un assist (hlType «pass») si assestava come un passaggio, a playerX+16 col tetto di 74.
   Banco: gi151 «Servi il compagno libero», esito fallito + __CPM_SPRECA174='saved' (il tiro del compagno parato, come lo scrive il motore).
   Verde: il pallone arriva in porta (x >= 90) e resta in area (x minima dopo l'arrivo >= 84). Rosso (CPM_ROSSO=1 → __CPM_NO_G1275): x minima <= 80.
   Corpi 3D accesi, 412x915. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let r;
try {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day';
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; window.__CPM_SPRECA174 = 'saved'; if (ros) window.__CPM_NO_G1275 = 1; }, ROSSO); };
  const { page } = await apriPartita780(b, port, { name: 'Respinta1275' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(151, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
  await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 151 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 });
  await sleep(1000);
  const ai = await page.evaluate(() => (window.__CPM_ACTS() || []).findIndex(l => /servi il compagno/i.test(String(l))));
  await page.evaluate(a => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(a); }, ai);
  const xs = [];
  for (let i = 0; i < 45; i++) { await sleep(300); const v = await page.evaluate(() => { const s = window.__CPM_STATE(); return window.__CPM_PHASE() === 'hl_result' && s && s.ball ? +s.ball.x.toFixed(1) : null; }); if (v != null) xs.push(v); }
  const ev = await page.evaluate(() => (window.__CPM_TIMELINE() || []).filter(e => e.type === 'ActionResolved' && e.gi === 151).pop() || null);
  r = { azione: ai, key: ev && ev.key, n: xs.length, xMax: xs.length ? Math.max(...xs) : null, xFin: (()=>{const i=xs.findIndex(v=>v>=90);return i<0?null:Math.min(...xs.slice(i));})(), traccia: xs.filter((_, i) => i % 3 === 0).join(' ') };
} finally { await b.close(); srv.close(); }
console.log(JSON.stringify(r));
if (r.azione < 0 || r.n < 10 || r.xMax < 90) { console.log('❌ NON GIUDICATO: il tiro del compagno non e\' arrivato in porta'); process.exit(1); }
const ok = ROSSO ? r.xFin <= 80 : r.xFin >= 84;
console.log(`${ok ? '✅' : '❌'} respinta-1275 braccio ${ROSSO ? 'ROSSO (deve rotolare fuori area)' : 'VERDE'}: pallone fino a x ${r.xMax}, x minima dopo l'arrivo ${r.xFin}`);
process.exit(ok ? 0 : 1);
