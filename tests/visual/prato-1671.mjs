#!/usr/bin/env node
/* [giro 1671 · PO-1898] GUARDIANO: IL PRATO E' ERBA, NON PANNO VERDE. Stessa partita, stessa camera dall'alto sul campo vuoto, due bracci.
   Pretende nel verde, di giorno e di notte: rosso/verde del pixel mediano fra 0,35 e 0,75 (il vecchio stava vicino a zero: fluorescente) e
   blu sotto il rosso; fasce del taglio leggibili (rapporto 90°/10° percentile dei blocchi fra 1,10 e 1,60); grana almeno 1,5 volte il rosso; un solo
   piano; disegni del fotogramma sotto il rosso; campo 2D della stessa tinta del 3D (rosso/verde entro 0,15). Con la neve: chiazze bianche
   sopra l'8% (le righe da sole fanno 5%) e sotto il 50%. Nessun errore di pagina.
   CPM_ROSSO=1: il braccio verde gira con __CPM_NO_G1671 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [];
const leggi = (page, png, box) => page.evaluate(async ([src, box]) => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0); const [X, Y, W, H] = box, D = x.getImageData(X, Y, W, H).data, N = 12, bl = []; let grana = 0, ng = 0, bianchi = 0, tot = 0;
  for (let y = 0; y + N <= H; y += N) for (let xx = 0; xx + N <= W; xx += N) { const s = [0, 0, 0]; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = 4 * ((y + j) * W + xx + i); for (let q = 0; q < 3; q++) s[q] += D[k + q]; if (i) { grana += Math.abs(D[k + 1] - D[k - 3]); ng++; }
    tot++; if (D[k] > 0.9 * D[k + 1] && D[k + 1] > 120) bianchi++; } bl.push(s.map(v => v / N / N)); }
  const med = q => bl.map(v => v[q]).sort((a, z) => a - z)[bl.length >> 1], l = bl.map(v => 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]).sort((a, z) => a - z);
  return { r: Math.round(med(0)), g: Math.round(med(1)), b: Math.round(med(2)), fasce: +(l[Math.floor(l.length * 0.9)] / Math.max(1, l[Math.floor(l.length * 0.1)])).toFixed(3), grana: +(grana / ng).toFixed(2), bianchi: +(bianchi / tot).toFixed(3) }; }, [png, box]);
async function braccio(no, tod, wfx) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_NO_G1676 = 1; /* [giro 1676] l'ombra della tribuna taglia il riquadro: qui si giudica il taglio dell'erba a luce uniforme, in tutti e due i bracci */ window.__CPM_TOD = o.tod; if (o.wfx) window.__CPM_WFX458 = o.wfx; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000; if (o.no) window.__CPM_NO_G1671 = 1; }, { no, tod, wfx });
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Prato1671' }); await sleep(600);
  /* il campo 2D: il pixel mediano della tela e' prato */
  const due = await page.evaluate(() => { const c = document.querySelector('[data-cpm="campo2d"]'); if (!c) return null; try { const t = document.createElement('canvas'); t.width = 200; t.height = 200; const x = t.getContext('2d'); x.drawImage(c, c.width * 0.2, c.height * 0.25, c.width * 0.6, c.height * 0.5, 0, 0, 200, 200);
    const D = x.getImageData(0, 0, 200, 200).data, q = [[], [], []]; for (let i = 0; i < D.length; i += 4) for (let k = 0; k < 3; k++) q[k].push(D[i + k]); return q.map(v => v.sort((a, z) => a - z)[v.length >> 1]); } catch (e) { return String(e); } });
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true)); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  const foto = async c => { await page.evaluate(c => { window.__CPM_CAM904 = c; }, c); await sleep(2200); return (await page.screenshot({ type: 'png' })).toString('base64'); };
  const alto = await leggi(page, await foto({ x: -20, y: 26, z: 12, lx: -24, ly: 0, lz: -4 }), [20, 200, 372, 560]);
  const disegni = await page.evaluate(() => (window.__CPM_RINFO769 && window.__CPM_RINFO769() || {}).calls);
  const piano = await page.evaluate(() => !!window.__CPM_PRATO1671); if (errs.length) guai.push('pageerror: ' + errs[0]); await page.close();
  return { due, alto, disegni, piano };
}
const R = process.env.CPM_ROSSO === '1';
for (const tod of ['day', 'night']) { const V = await braccio(R, tod), O = await braccio(true, tod); console.log(tod, 'verde', JSON.stringify(V)); console.log(tod, 'rosso', JSON.stringify(O));
  const q = V.alto.r / V.alto.g; if (!(q >= 0.35 && q <= 0.75)) guai.push(`${tod}: rosso/verde ${q.toFixed(2)}, prato fluorescente`); if (V.alto.b > V.alto.r) guai.push(`${tod}: prato bluastro`);
  if (!(V.alto.fasce >= 1.10 && V.alto.fasce <= 1.60)) guai.push(`${tod}: fasce ${V.alto.fasce}`); if (!(V.alto.grana >= 1.5 * O.alto.grana)) guai.push(`${tod}: grana ${V.alto.grana} contro ${O.alto.grana}`); if (!V.piano) guai.push(`${tod}: non e' il piano unico`);
  if (!(V.disegni < O.disegni)) guai.push(`${tod}: disegni ${V.disegni} contro ${O.disegni}`);
  if (!Array.isArray(V.due)) guai.push(`${tod}: campo 2D non giudicato (${V.due})`); else if (Math.abs(V.due[0] / V.due[1] - q) > 0.15) guai.push(`${tod}: 2D rosso/verde ${(V.due[0] / V.due[1]).toFixed(2)} contro ${q.toFixed(2)} del 3D`); }
const N = await braccio(R, 'day', 'snow'); console.log('neve', JSON.stringify(N)); if (!(N.alto.bianchi > 0.08 && N.alto.bianchi < 0.50)) guai.push(`neve: bianco ${N.alto.bianchi}`);
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
