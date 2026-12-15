#!/usr/bin/env node
/* [giro 982 · PO-1188 «la festa ai rigori nomina chi ha segnato l'ultimo»] GUARDIANO NON-gate festa-rigori-982 (funzioni vere del gioco, in pagina + controllo statico).
   REGOLE: contaFesta882 con rigori vinti apre la festa su Coppa e coppa europea a eliminazione (pari 1-1, tipo coppa, rig) ;
           NON la apre senza rigori vinti (pari), né in campionato/derby, né in Nazionale, né da pari 2-2 con rigori persi (flag falso);
           una vittoria normale (2-1) resta come prima, senza rig. datiFesta882 e vocefesta882: etichetta «ai rigori», nessun marcatore.
           STATICO: src/15 passa `rigori` a contaFesta882 dal flusso vero (_drawShootout && _shootoutWon).
   Rosso window.__CPM_NO_G982: i rigori non aprono piu' la festa -> il braccio verde deve diventare rosso.
   Uso: node festa-rigori-982.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const src15 = fs.readFileSync(new URL('../../src/15-live-match.jsx', import.meta.url), 'utf8');
const statico2 = /datiFesta882\([^\n]*soState\.seq[^\n]*x\.side==="H"&&x\.scored/.test(src15);
const statico = /contaFesta882\(\{[^\n]*rigori:[^\n]*_drawShootout&&_shootoutWon/.test(src15);
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function giro(NO) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(no => { localStorage.setItem('cpm-intro-seen', '1'); if (no) window.__CPM_NO_G982 = 1; }, NO);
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
    const rosa = [{ name: 'Luca Bianchi', num: 7 }];
    const dN = out.coppa && A.dati(p, rosa, out.coppa, [], 'Mister', 3, 20, 'Rossi', { hero: false, name: 'Luca Bianchi' });
    const dE = out.coppa && A.dati(p, rosa, out.coppa, [], 'Mister', 3, 20, 'Rossi', { hero: true, name: 'Eroe Prova' });
    const d0 = out.coppa && A.dati(p, rosa, out.coppa, [], 'Mister', 3, 20, 'Rossi', null);
    const dX = out.coppa && A.dati(p, rosa, out.coppa, [], 'Mister', 3, 20, 'Rossi', { hero: false, name: 'Fuori Rosa' });
    out.dati = { n: dN && { eroe: dN.marcEroe, nome: dN.marcNome, num: dN.marcNum }, e: dE && { eroe: dE.marcEroe, nome: dE.marcNome }, z: d0 && { eroe: d0.marcEroe, nome: d0.marcNome }, x: dX && { nome: dX.marcNome } };
    out.voceN = dN && A.voce(p, dN).body; out.voceE = dE && A.voce(p, dE).body; out.voce0 = d0 && A.voce(p, d0).body;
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
chk('statico: src/15 passa chi ha segnato l\'ultimo rigore', statico2);
chk('verde: compagno nominato (nome e numero)', !!(v.dati.n && !v.dati.n.eroe && v.dati.n.nome === 'Luca Bianchi' && v.dati.n.num === 7 && /Luca Bianchi/.test(v.voceN)), JSON.stringify(v.dati.n));
chk('verde: se segna l\'eroe, e\' lui', !!(v.dati.e && v.dati.e.eroe && v.dati.e.nome === 'Eroe Prova' && /a te/.test(v.voceE)), JSON.stringify(v.dati.e));
chk('verde: nome non in rosa comunque nominato', !!(v.dati.x && v.dati.x.nome === 'Fuori Rosa'));
chk('verde: senza dato resta «al gruppo»', !!(v.dati.z && !v.dati.z.nome && /al gruppo/.test(v.voce0)));
chk('rosso (__CPM_NO_G982): nessun nome', !!(R.r.dati.n && !R.r.dati.n.nome && !R.r.dati.e.eroe && /al gruppo/.test(R.r.voceN)), JSON.stringify(R.r.dati));
chk('nessun pageerror', !V.errs.length && !R.errs.length, V.errs.concat(R.errs).join('|'));
console.log(ok.every(Boolean) ? 'PASS festa-rigori-982' : 'FAIL festa-rigori-982'); process.exit(ok.every(Boolean) ? 0 : 1);
