#!/usr/bin/env node
/* [giro 980 · PO-1095 «festa anche ai rigori»] GUARDIANO NON-gate festa-rigori-980 (funzioni vere del gioco, in pagina + controllo statico).
   REGOLE: contaFesta882 con rigori vinti apre la festa su Coppa e coppa europea a eliminazione (pari 1-1, tipo coppa, rig) ;
           NON la apre senza rigori vinti (pari), né in campionato/derby, né in Nazionale, né da pari 2-2 con rigori persi (flag falso);
           una vittoria normale (2-1) resta come prima, senza rig. datiFesta882 e vocefesta882: etichetta «ai rigori», nessun marcatore.
           STATICO: src/15 passa `rigori` a contaFesta882 dal flusso vero (_drawShootout && _shootoutWon).
   Rosso window.__CPM_NO_G980: i rigori non aprono piu' la festa -> il braccio verde deve diventare rosso.
   Uso: node festa-rigori-980.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const src15 = fs.readFileSync(new URL('../../src/15-live-match.jsx', import.meta.url), 'utf8');
const statico = /contaFesta882\(\{[^\n]*rigori:[^\n]*_drawShootout&&_shootoutWon/.test(src15);
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function giro(NO) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(no => { localStorage.setItem('cpm-intro-seen', '1'); if (no) window.__CPM_NO_G980 = 1; }, NO);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0 && window.__CPM_882; }, null, { timeout: 90000 });
  const r = await page.evaluate(() => {
    const A = window.__CPM_882, p = { proStatus: 'pro', club: { id: 'x' }, name: 'Eroe Prova', season: 3, week: 20 };
    const c = (context, h, a, rigori) => A.conta({ context, player: p, result: { homeScore: h, awayScore: a, isHome: true }, oppId: 'y', rigori });
    const out = {
      coppa: c('cup', 1, 1, true), euro: c('euro_ko', 0, 0, true),
      senza: c('cup', 1, 1, false), camp: c('career', 1, 1, true), nazionale: c('nationsCup', 1, 1, true),
      normale: c('cup', 2, 1, false)
    };
    const d = out.coppa && A.dati(p, [], out.coppa, [], 'Mister', 3, 20, 'Rossi');
    out.dati = d && { rig: d.rig, et: d.etichetta, marc: d.marcNome };
    out.voce = d && A.voce(p, d).body;
    return out;
  });
  await ctx.close(); return { r, errs };
}
const V = await giro(false), R = await giro(true); await browser.close(); srv.close();
const v = V.r, ok = [];
const chk = (n, b, d) => { ok.push(b); console.log((b ? 'OK  ' : 'KO  ') + n + (d ? ' — ' + d : '')); };
chk('statico: src/15 passa rigori vinti', statico);
chk('verde: coppa ai rigori apre la festa', !!(v.coppa && v.coppa.rig && v.coppa.tipo === 'coppa'));
chk('verde: coppa europea ai rigori apre la festa', !!(v.euro && v.euro.rig));
chk('verde: pari senza rigori vinti NO', v.senza === null);
chk('verde: campionato e Nazionale NO', v.camp === null && v.nazionale === null);
chk('verde: vittoria normale invariata (senza rig)', !!(v.normale && !v.normale.rig));
chk('verde: dati e voce dicono «ai rigori», nessun marcatore', !!(v.dati && v.dati.rig && /ai rigori/.test(v.dati.et) && !v.dati.marc && /rigori/.test(v.voce || '')), JSON.stringify(v.dati));
chk('rosso (__CPM_NO_G980): i rigori non aprono la festa', R.r.coppa === null && R.r.euro === null && !!R.r.normale);
chk('nessun pageerror', !V.errs.length && !R.errs.length, V.errs.concat(R.errs).join('|'));
console.log(ok.every(Boolean) ? 'PASS festa-rigori-980' : 'FAIL festa-rigori-980'); process.exit(ok.every(Boolean) ? 0 : 1);
