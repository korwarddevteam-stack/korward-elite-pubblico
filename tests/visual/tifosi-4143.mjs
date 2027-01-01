#!/usr/bin/env node
/* [giro 4143 · PO-4370, Antonio 1/1 «migliora la qualità grafica dei tifosi sugli spalti»] GUARDIANO `npm run tifosi-4143`.
   Stessa curva di giorno vista da vicino, due forme (corpi 3D · figure piatte dei telefoni lenti), due bracci (con e senza __CPM_NO_G4143).
   Pretende: stessi tifosi sugli stessi posti; maglie dal colore piu' pieno (saturazione mediana dei pixel della maglia >= 1,08 volte);
   nelle figure piatte niente alone (righe sottili piu' chiare di tutt'e due i lati: al massimo 0,85 volte; misurato 0,75, resta il conto di mani e sciarpe); peso sotto controllo (corpo 3D
   <= 108 triangoli da vicino, figura piatta 2, disegni della scena al massimo 3 in piu'); nessun errore di shader o di pagina.
   CPM_ROSSO=1: il braccio verde gira senza il giro e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [], N = '__CPM_NO_G4143';
async function braccio(forma, no) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 }); await installCdnRoutes(page); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 140))); page.on('console', m => { if (/WebGLProgram|shader error/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
  await page.addInitScript(([forma, no]) => { window.__CPM_GLB = false; window.__CPM_NO_G2538 = 1; window.__CPM_NO_G2675 = 1; window.__CPM_TOD = 'day'; window.__CPM_FOLLA499 = forma; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 50000; for (const k of no) window[k] = 1;
    window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.9, awayFill: 0.8, intensity: 0.8, capacity: 50000, attendance: 45000, seed: 7 }; }, [forma, no]);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Tifosi4143' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(() => { window.__CPM_CAM904 = { x: 49, y: 8.5, z: 8, lx: 66, ly: 10.5, lz: 3 }; }); await sleep(2500);
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  const png = await page.screenshot({ type: 'png' }); if (process.env.CPM_FOTO) fs.writeFileSync(`${process.env.CPM_FOTO}-${forma}-${no.length ? 'prima' : 'dopo'}.png`, png);
  const r = await page.evaluate(async src => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const W = 540, H = 840, D = x.getImageData(12, 660, W, H).data, l = i => 0.3 * D[i] + 0.59 * D[i + 1] + 0.11 * D[i + 2], rosso = i => D[i] > 50 && D[i] > D[i + 1] * 1.6 && D[i] > D[i + 2] * 1.25, sat = []; let fili = 0, tot = 0;
    for (let y = 4; y < H - 4; y++) for (let q = 6; q < W - 6; q++) { const i = 4 * (y * W + q), R = D[i], G = D[i + 1], B = D[i + 2]; tot++;
      if (R > 60 && R > G * 1.6 && R > B * 1.25) sat.push((R - Math.min(G, B)) / R);
      const a = l(i), sA = l(i - 12), sB = l(i + 12); if (a > 75 && R < G * 1.6 && ((rosso(i - 12) && a - sA > 12 && a - sB > 12) || (rosso(i + 12) && a - sA > 12 && a - sB > 12))) fili++; }
    sat.sort((p, q) => p - q); const f = window.__CPM_FOLLA129, u = window.__CPM_RINFO769();
    return { sat: +(sat[sat.length >> 1] || 0).toFixed(3), maglie: sat.length, fili: +(1000 * fili / tot).toFixed(1), forma: f.forma, n: f.n, tri: f.triIst, dis: u.calls, triScena: u.triangles, err: window.__CPM_FOLLA499_ERR || null }; }, png.toString('base64'));
  if (errs.length) guai.push('errore: ' + errs[0]); if (r.err) guai.push('folla: ' + r.err); await page.close(); return r;
}
const no = process.env.CPM_ROSSO === '1' ? [N] : [];
for (const f of ['3d', 'sagome']) { const [P, D] = await Promise.all([braccio(f, [N]), braccio(f, no)]); console.log(f, 'prima', JSON.stringify(P)); console.log(f, 'dopo ', JSON.stringify(D));
  if (D.forma !== f || D.maglie < 5000) guai.push(f + ': non giudicato, pochi tifosi nel quadro'); if (D.n !== P.n) guai.push(`${f}: tifosi ${D.n} contro ${P.n}`);
  if (D.sat < P.sat * 1.08) guai.push(`${f}: maglie slavate, saturazione ${D.sat} contro ${P.sat}`);
  if (f === 'sagome' && D.fili > P.fili * 0.85) guai.push(`alone attorno alle figure: ${D.fili} per mille contro ${P.fili}`);
  if (D.tri > (f === '3d' ? 108 : 2)) guai.push(`${f}: ${D.tri} triangoli per tifoso`); if (D.dis > P.dis + 3) guai.push(`${f}: disegni ${D.dis} contro ${P.dis}`); }
await b.close(); srv.close(); if (guai.length) { console.log('tifosi-4143: ROSSO\n - ' + guai.join('\n - ')); process.exit(1); } console.log('tifosi-4143: VERDE'); process.exit(0);
