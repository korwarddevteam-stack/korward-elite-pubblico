#!/usr/bin/env node
/* [giro 1670 · PO-1897] GUARDIANO: LA FOLLA NON E' UN TAPPETO. Stessa scena, stessa camera (tribuna da vicino, ora congelata), due bracci
   aperti sulla stessa partita. Pretende nel verde: almeno 6 modi di vestire oltre il 2% e nessuno oltre il 55%; triangoli per tifoso non sopra
   il braccio rosso; disegni della folla non sopra il rosso; nel riquadro della tribuna, contrasto locale (scarto medio fra pixel a 6 px)
   almeno 1,15 volte il rosso; nessun errore di pagina. CPM_ROSSO=1: il braccio verde gira con __CPM_NO_G1670 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [];
async function braccio(no) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(no => { window.__CPM_GLB = false; window.__CPM_NO_G4143 = 1; /* [giro 4143] il corpo nuovo ha piu' triangoli da vicino e li giudica tifosi-4143: qui resta il confronto del 1670 */ window.__CPM_NO_G2538 = 1; window.__CPM_NO_G2673 = 1; /* [giro 2673] anche la fila vuota sotto il tetto e' uguale nei due bracci */ /* [giro 2538] bandiere in mano e gruppi di sciarpe sono uguali nei due bracci e annacquano il rapporto: qui si giudica la gente */ window.__CPM_TOD = 'day'; window.__CPM_FOLLA499 = '3d'; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 50000; if (no) window.__CPM_NO_G1670 = 1;
    window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.88, awayFill: 0.8, intensity: 0.8, capacity: 50000, attendance: 44000, seed: 7 }; }, no);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Folla1670' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(() => { window.__CPM_CAM904 = { x: 38, y: 5, z: 12, lx: 64, ly: 12, lz: 6 }; }); await sleep(2500);
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  const png = (await page.screenshot({ type: 'png' })).toString('base64');
  const r = await page.evaluate(async src => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const W = 392, H = 300, D = x.getImageData(10, 330, W, H).data; let s = 0, n = 0; const l = (i) => 0.3 * D[i] + 0.59 * D[i + 1] + 0.11 * D[i + 2];
    for (let yy = 0; yy < H - 6; yy += 2) for (let xx = 0; xx < W - 6; xx += 2) { const i = 4 * (yy * W + xx); s += Math.abs(l(i) - l(i + 24)) + Math.abs(l(i) - l(i + 24 * W)); n += 2; }
    const f = window.__CPM_FOLLA129; return { contrasto: +(s / n).toFixed(2), g: f.g1670, vestiti: f.vestiti, tri: f.triIst, spicchi: f.spicchi, n: f.n, err: window.__CPM_FOLLA499_ERR || null, forma: f.forma }; }, png);
  if (errs.length) guai.push('pageerror: ' + errs[0]); if (r.err) guai.push('folla: ' + r.err); await page.close(); return r;
}
const R = await braccio(true), V = await braccio(process.env.CPM_ROSSO === '1'); console.log('rosso', JSON.stringify(R)); console.log('verde', JSON.stringify(V));
const tot = V.vestiti.reduce((a, c) => a + c, 0) || 1, q = V.vestiti.map(c => c / tot);
if (V.forma !== '3d') guai.push('non giudicato: la folla non e\' in 3D');
if (q.filter(v => v > 0.02).length < 6) guai.push('meno di 6 modi di vestire oltre il 2%'); if (Math.max(...q) > 0.55) guai.push('un solo vestito oltre il 55%');
if (V.tri > R.tri + 0.05) guai.push(`triangoli per tifoso ${V.tri} contro ${R.tri}`); if (V.spicchi > R.spicchi) guai.push('piu\' disegni di prima');
if (V.contrasto < R.contrasto * 1.15) guai.push(`contrasto locale ${V.contrasto} contro ${R.contrasto}: la folla e' ancora un tappeto`);
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
