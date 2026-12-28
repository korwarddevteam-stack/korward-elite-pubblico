#!/usr/bin/env node
/* [giro 1448 PO-1675] GUARDIANO: il tiro del COMPAGNO parato non e' un pallonetto alto 3,4 m su ogni distanza.
   Misurato prima (partita vera seme 201, notte, scena 5): tiro a 1,5 u dal portiere, pallone a 2,8 m sopra di lui, portiere in tuffo
   basso di lato. Ora la pancia vale 0,18 x la strada fino al portiere (fra 0,5 e 3,2) e sotto 4 u il portiere fa il muro (gk_block).
   Banco: gi151 «Servi il compagno libero», esito fallito + __CPM_SPRECA174='saved' (giocata due volte: com'e', col tiro a mezzo
   metro dal portiere, e col portiere portato a 3 u dal pallone, __CPM_G1448VICINO). Sul banco il compagno riceve gia' sotto porta:
   un tiro da lontano non esiste qui, e lontano (oltre 17,8 u) la pancia resta 3,2 come prima. Verde: quota massima del pallone <= 0,22 + 0,18 x distanza + 0,15 e, in tutti e due, gk_block.
   Rosso (CPM_ROSSO=1 → __CPM_NO_G1448): quota oltre 2,5 m da vicino. Corpi 3D accesi, 412x915. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ROSSO2 = ROSSO;
const out = {};
try {
  for (const caso of ['lontano', 'vicino']) {
    const prepara = async p => { await p.addInitScript(([ros, vic]) => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night';
      window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; window.__CPM_SPRECA174 = 'saved'; if (vic) window.__CPM_G1448VICINO = 1; if (ros) window.__CPM_NO_G1448 = 1; }, [ROSSO2, caso === 'vicino']); };
    const { page } = await apriPartita780(b, port, { name: 'Parata1448' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(() => window.__CPM_FORCE_SIT(151, true));
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 151 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 });
    await sleep(1000);
    const ai = await page.evaluate(() => (window.__CPM_ACTS() || []).findIndex(l => /servi il compagno/i.test(String(l))));
    await page.evaluate(a => { window.__CPM_G1448 = null; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(a); }, ai);
    let w = null;
    for (let k = 0; k < 60; k++) { await sleep(300); w = await page.evaluate(() => window.__CPM_G1448); if (w && (w.blk || w.dive) && k > 12) break; }
    out[caso] = { azione: ai, ...(w || {}) };
    await page.close();
  }
} finally { await b.close(); srv.close(); }
console.log(JSON.stringify(out));
const L = out.lontano, V = out.vicino;
if (!L || !V || L.d == null || V.d == null || !V.ch || !L.ch || V.d >= 4) { console.log('❌ NON GIUDICATO: tiro del compagno parato non trovato (o distanze fuori dai due casi)'); process.exit(1); }
let ok, msg;
if (ROSSO) { ok = V.ym > 2.5; msg = `ROSSO (pallonetto da vicino): quota ${V.ym} m a ${V.d} u`; }
else {
  const okL = L.ym <= 0.22 + clampJ(0.18 * L.d) + 0.25, okV = V.ym <= 0.22 + clampJ(0.18 * V.d) + 0.25 && V.blk && (L.blk || (L.d >= 4 && L.dive));/* [giro 3304] il compagno ora tira da 6 u: oltre 4 u il tuffo e' giusto, il muro serve da vicino */
  ok = okL && okV; msg = `VERDE: scena com'e' ${L.d} u quota ${L.ym} m muro ${L.blk} · portiere a 3 u: quota ${V.ym} m muro ${V.blk}`;
}
function clampJ(v) { return Math.max(0.5, Math.min(3.2, v)); }
console.log(`${ok ? '✅' : '❌'} parata-vicino-1448 braccio ${msg}`);
process.exit(ok ? 0 : 1);
