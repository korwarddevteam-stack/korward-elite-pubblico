#!/usr/bin/env node
/* [giro 2536 · PO-2763] GUARDIANO: I TIFOSI HANNO UN VISO E IL COLORE DEL CLUB. Stessa tribuna di giorno, stessa camera da vicino, due bracci
   (con e senza __CPM_NO_G2536). Pretende: stessi triangoli e stessi disegni; sui pixel di pelle, particolari scuri fitti (occhi, bocca,
   attaccatura) almeno 1,5 volte il braccio senza viso; tinta del club non slavata (rosso medio delle maglie granata <= 0,88 volte); nessun
   errore di shader o di pagina. [giro 2537 · PO-2764] LE BRACCIA: rispetto al braccio con __CPM_NO_G2537, stessi triangoli
   e stoffa delle maniche e del busto con le pieghe (contrasto fra pixel vicini dentro la stoffa >= 1,5 volte); CPM_ROSSO=2537 lo spegne nel verde. Di notte la luminosita' della tribuna non scende di oltre il 10%. CPM_ROSSO=1: il braccio verde gira senza
   il giro e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [];
async function braccio(no, tod) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 140))); page.on('console', m => { if (/WebGLProgram|shader error/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
  await page.addInitScript(([no, tod]) => { window.__CPM_GLB = false; window.__CPM_NO_G2538 = 1; window.__CPM_NO_G2675 = 1; window.__CPM_NO_G4143 = 1; /* [giro 4143] l'ombra nuova del busto sta anche nel braccio senza mani: qui si giudicano viso e mani da soli */ window.__CPM_NO_G2704 = 1; /* [giro 2704] righe e sciarpe col secondo colore cambiano il conto dei segni: spento nei due bracci */ /* [giro 2675] la gente attorno ai tamburi batte le mani davanti al viso */ /* [giro 2538] una bandiera grande nel riquadro coprirebbe i visi: qui si giudica la gente */ window.__CPM_TOD = tod; window.__CPM_FOLLA499 = '3d'; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000; for (const f of no) window[f] = 1;
    window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.88, awayFill: 0.8, intensity: 0.8, capacity: 30000, attendance: 26000, seed: 7 }; }, [no, tod]);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Viso2536' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(() => { window.__CPM_CAM904 = { x: 49, y: 8.5, z: 8, lx: 66, ly: 10.5, lz: 3 }; }); await sleep(2500);
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  const png = await page.screenshot({ type: 'png' }); if (process.env.CPM_FOTO) fs.writeFileSync(`${process.env.CPM_FOTO}-${tod}-${no.join('').slice(-4) || 'con'}.png`, png);
  const r = await page.evaluate(async src => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const W = 400, H = 420, D = x.getImageData(6, 330, W, H).data, l = i => 0.3 * D[i] + 0.59 * D[i + 1] + 0.11 * D[i + 2]; let pelle = 0, segni = 0, gr = 0, nr = 0, tot = 0;
    const eP = i => { const r = D[i], g = D[i + 1], b = D[i + 2]; return r > 110 && r > g * 1.05 && g > b * 1.08 && r < b * 2.6 && g > r * 0.6; };
    for (let yy = 4; yy < H - 4; yy++) for (let xx = 4; xx < 276; xx++) { const i = 4 * (yy * W + xx), r = D[i], g = D[i + 1], b = D[i + 2]; tot += l(i);
      if (r > 60 && r > g * 1.6 && r > b * 1.25) { gr += r; nr++; }
      if (!eP(i)) { /* segno sul viso: pixel scuro con pelle sopra, sotto, a destra e a sinistra */ if (l(i) < 150 && eP(i - 16) + eP(i + 16) + eP(i - 16 * W) + eP(i + 16 * W) >= 3) segni++; } else pelle++; }
    const f = window.__CPM_FOLLA129, q = window.__CPM_RINFO769(); let tr = 0, nt = 0; const st = i => D[i] > 60 && D[i] > D[i + 1] * 1.6 && D[i] > D[i + 2] * 1.25; for (let yy = 4; yy < H - 4; yy++) for (let xx = 4; xx < 276; xx++) { const i = 4 * (yy * W + xx), d = Math.abs(l(i) - l(i + 12)); if (st(i) && st(i + 12) && d < 25) { tr += d; nt++; } }
    return { trama: +(tr / Math.max(1, nt)).toFixed(3), segni: +(1000 * segni / Math.max(1, pelle)).toFixed(1), pelle, rosso: +(gr / Math.max(1, nr)).toFixed(1), nr, luce: +(tot / 272 / H).toFixed(1), tri: f.triIst, spicchi: f.spicchi, dis: q.calls, forma: f.forma, err: window.__CPM_FOLLA499_ERR || null }; }, png.toString('base64'));
  if (errs.length) guai.push('errore: ' + errs[0]); if (r.err) guai.push('folla: ' + r.err); await page.close(); return r;
}
const A = '__CPM_NO_G2536', B = '__CPM_NO_G2537', no = process.env.CPM_ROSSO === '1' ? [A] : process.env.CPM_ROSSO === '2537' ? [B] : [], [R, V] = await Promise.all([braccio([A], 'day'), braccio(no, 'day')]); console.log('senza', JSON.stringify(R)); console.log('con  ', JSON.stringify(V));
const [RN, VN] = await Promise.all([braccio([A], 'night'), braccio(no, 'night')]), M = await braccio([B], 'day'); console.log('senza mani', JSON.stringify(M)); console.log('notte senza', JSON.stringify(RN)); console.log('notte con  ', JSON.stringify(VN));
if (V.forma !== '3d' || V.pelle < 500 || V.nr < 2000) guai.push('non giudicato: pochi tifosi nel quadro');
if (V.tri !== R.tri || V.spicchi !== R.spicchi) guai.push(`costo: triangoli per tifoso ${V.tri} contro ${R.tri}, gruppi ${V.spicchi} contro ${R.spicchi}`);
if (V.segni < R.segni * 1.5) guai.push(`particolari sul viso ${V.segni} per mille contro ${R.segni}`);
if (V.rosso > R.rosso * 0.88) guai.push(`maglie slavate: rosso ${V.rosso} contro ${R.rosso}`);
if (V.trama < M.trama * 1.5) guai.push(`stoffa liscia: trama ${V.trama} contro ${M.trama}`); if (V.tri !== M.tri) guai.push('le mani costano triangoli');
if (VN.luce < RN.luce * 0.9) guai.push(`di notte la tribuna si scurisce: ${VN.luce} contro ${RN.luce}`);
await b.close(); srv.close(); if (guai.length) { console.log('viso-2536: ROSSO\n - ' + guai.join('\n - ')); process.exit(1); } console.log('viso-2536: VERDE'); process.exit(0);
