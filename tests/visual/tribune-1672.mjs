#!/usr/bin/env node
/* [giro 1672 · PO-1899] GUARDIANO: LE GRADINATE NON SONO SCATOLE GRIGIE. Stessa partita, stessa camera (tribuna e copertura), due bracci.
   Pretende nel verde: cinque materiali di struttura col dettaglio, almeno due ringhiere a montanti; nel riquadro della copertura contrasto locale
   almeno 1,3 volte il rosso (travi e faretti); disegni non sopra il rosso di piu' di 6 (i giocatori in quadro cambiano) e non piu' di 5
   programmi in piu' (un programma solo per tutti i tipi); nessun errore di pagina. CPM_ROSSO=1: gira con __CPM_NO_G1672 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [];
async function braccio(no) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  page.on('console', m => { if (/THREE\.WebGLProgram|shader error/i.test(m.text())) errs.push(m.text().slice(0, 200)); });
  await page.addInitScript(no => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 50000; if (no) window.__CPM_NO_G1672 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__S72 = s; window.__C72 = c; } return pr(s, c); }; return r; }; W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5); }, no);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Tribune1672' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(() => { window.__CPM_CAM904 = { x: 0, y: 4, z: 5, lx: 6, ly: 9, lz: 60 }; }); await sleep(2500);
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  const png = (await page.screenshot({ type: 'png' })).toString('base64');
  const r = await page.evaluate(async src => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const W = 400, H = 50, D = x.getImageData(6, 236, W, H).data; let s = 0, n = 0; const l = i => 0.3 * D[i] + 0.59 * D[i + 1] + 0.11 * D[i + 2]; for (let y = 0; y < H - 6; y += 2) for (let q = 0; q < W - 6; q += 2) { const i = 4 * (y * W + q); s += Math.abs(l(i) - l(i + 24)) + Math.abs(l(i) - l(i + 24 * W)); n += 2; }
    const tipi = {}; let ring = 0; window.__S72 && window.__S72.traverse(o => { if (o.name === 'ringhiera1672') ring++; const t = o.material && o.material.userData && o.material.userData.det1672; if (t) tipi[t] = (tipi[t] || 0) + 1; }); const i = window.__CPM_RINFO769 && window.__CPM_RINFO769() || {};
    /* i disegni del SOLO impianto in quadro: il conto di tutto il fotogramma cambiava con chi passava davanti (66-93 a parita' di stadio) */
    let imp = 0; const S = window.__S72, K = window.__C72; if (S && K) { K.updateMatrixWorld(true); const F = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(K.projectionMatrix, K.matrixWorldInverse)), R = S.getObjectByName('stadiumRoot732'); if (R) R.traverseVisible(o => { if ((o.isMesh || o.isInstancedMesh) && (!o.frustumCulled || F.intersectsObject(o))) imp++; }); }
    return { copertura: +(s / n).toFixed(2), tipi, ring, disegni: imp, programmi: i.programs, scena: !!window.__S72 }; }, png);
  if (errs.length) guai.push('errore: ' + errs[0]); if (!r.scena) guai.push('non giudicato: scena non trovata'); await page.close(); return r;
}
const O = await braccio(true), V = await braccio(process.env.CPM_ROSSO === '1'); console.log('rosso', JSON.stringify(O)); console.log('verde', JSON.stringify(V));
for (const t of ['cemento', 'acciaio', 'tetto', 'sotto', 'scala']) if (!V.tipi[t]) guai.push('manca il dettaglio: ' + t); if (V.ring < 2) guai.push('ringhiere ' + V.ring);
if (!(V.copertura >= 1.3 * O.copertura)) guai.push(`copertura piatta: contrasto ${V.copertura} contro ${O.copertura}`); if (!V.disegni || !O.disegni) guai.push('non giudicato: impianto non contato'); if (V.disegni > O.disegni + 6) guai.push(`disegni ${V.disegni} contro ${O.disegni}`); if (V.programmi > O.programmi + 5) guai.push(`programmi ${V.programmi} contro ${O.programmi}`);
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
