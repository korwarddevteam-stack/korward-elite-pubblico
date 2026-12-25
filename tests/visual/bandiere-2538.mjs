#!/usr/bin/env node
/* [giro 2538 · PO-2765] GUARDIANO: LE BANDIERE SONO DI STOFFA E LE REGGE QUALCUNO. Stesso stadio, stesse bandiere, due bracci (con e senza
   __CPM_NO_G2538). Pretende: nelle curve almeno l'80% delle aste esce dal pugno di un tifoso vero, misurato sulle istanze della folla (un corpo in
   piedi a braccia alte entro 0,75 u di pianta e col piede dell'asta fra 1,2 e 2,1 u sopra i suoi piedi); ogni asta in un pugno ha il suo tifoso;
   sul telo di una bandiera media inquadrata da vicino i passaggi di luce fini sono almeno 1,4 volte quelli del braccio senza; i gruppi di sciarpe
   non riempiono il loro rettangolo (pieno medio <= 0,85 volte); stessi triangoli per tifoso, stesse mesh di bandiere; nessun errore di shader o di
   pagina. CPM_ROSSO=1: il braccio verde gira senza il giro e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [];
async function braccio(spento) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 140))); page.on('console', m => { if (/WebGLProgram|shader error/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
  await page.addInitScript(no => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_FOLLA499 = '3d'; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000; if (no) window.__CPM_NO_G2538 = 1;
    window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.88, awayFill: 0.8, intensity: 0.8, capacity: 30000, attendance: 26000, seed: 7 }; }, spento);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Viso2536' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  const r = await page.evaluate(() => { const B = window.__CPM_B1730 || {}, R = window.__CPM_FOLLA499_RES || {}, F = window.__CPM_FOLLA129 || {}, T = [], v = [];
    if (R.mesh) R.mesh.traverse(o => { if (o.name !== 'folla129' || !o.instanceMatrix) return; const M = o.instanceMatrix.array, iB = o.geometry.getAttribute('iB'), iC = o.geometry.getAttribute('iC'); for (let i = 0; i < o.count; i++) if (iC.array[i * 4 + 3] > 1.5) T.push([M[i * 16 + 12], M[i * 16 + 13], M[i * 16 + 14], iB.array[i * 4 + 1]]); });
    const P = (B.piedi || []).filter(p => /sud|nord/.test(p[5])); let tenute = 0, orfane = 0;
    for (const p of P) { const ok = T.some(t => t[3] < 0.5 && Math.hypot(t[0] - p[0], t[2] - p[2]) < 0.75 && p[1] - t[1] > 1.2 && p[1] - t[1] < 2.1); if (ok) tenute++; else if (p[3]) orfane++; }
    const G = {}; for (const s of R.sciarpate || []) { const k = (s.casa ? 'c' : 'o') + s.g; (G[k] = G[k] || []).push([s.x * Math.cos(s.yaw) - s.z * Math.sin(s.yaw), s.y]); }
    for (const k in G) { const g = G[k]; if (g.length < 6) continue; const L = g.map(q => q[0]), righe = new Set(g.map(q => q[1].toFixed(1))).size; v.push(g.length / (righe * Math.max(1, (Math.max(...L) - Math.min(...L)) / 1.15 + 1))); }
    return { bandiere: P.length, tenute, orfane, braccia: T.length, sciarpe: (R.sciarpate || []).length, gruppi: v.length, pieno: +(v.reduce((a, c) => a + c, 0) / Math.max(1, v.length)).toFixed(3), tri: F.triIst, mesh: B.mesh, err: B.err || window.__CPM_FOLLA499_ERR || null }; });
  /* il telo da vicino: stoffa per stoffa, contrasto fine fra pixel vicini di tinta uguale, su tre bandiere medie */
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' }); let som = 0, nn = 0;
  for (const i of [1, 4, 6]) {
    await page.evaluate(i => { const P = window.__CPM_B1730.piedi.filter(p => p[4] === 'm' && /sud|nord/.test(p[5])), p = P[i % P.length], l = Math.hypot(p[0], p[2]), pu = p[3] ? 0 : 1.0; window.__CPM_CAM904 = { x: p[0] - p[0] / l * 3.6, y: p[1] + 1.6 + pu, z: p[2] - p[2] / l * 3.6, lx: p[0], ly: p[1] + 1.7 + pu, lz: p[2] }; }, i); await sleep(1500);
    /* la folla e le sciarpe si nascondono; la maschera del telo e' la differenza fra il quadro con e senza bandiere */
    const vis = v => page.evaluate(v => { const R = window.__CPM_FOLLA499_RES; let t = R.mesh; while (t.parent) t = t.parent; t.traverse(o => { if (/^folla129$|^folla499|^sciarpe1731/.test(o.name)) o.visible = false; if (/^bandiere1730/.test(o.name)) o.visible = v; }); }, v);
    await vis(false); await sleep(1200); const vuoto = await page.screenshot({ type: 'png' }); await vis(true); await sleep(1200);
    const png = await page.screenshot({ type: 'png' }); if (process.env.CPM_FOTO) fs.writeFileSync(`${process.env.CPM_FOTO}-${spento ? 'senza' : 'con'}-${i}.png`, png);
    const q = await page.evaluate(async ([src, vu]) => { const W = 400, H = 300, leggi = async q => { const im = new Image(); im.src = 'data:image/png;base64,' + q; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(6, 300, W, H).data; };
      const D = await leggi(src), Z = await leggi(vu), l = i => 0.3 * D[i] + 0.59 * D[i + 1] + 0.11 * D[i + 2], st = i => Math.abs(D[i] - Z[i]) + Math.abs(D[i + 1] - Z[i + 1]) + Math.abs(D[i + 2] - Z[i + 2]) > 24 && D[i] > 90 && D[i] > D[i + 1] * 1.6 && D[i] > D[i + 2] * 1.25; let s = 0, n = 0;
      for (let y = 6; y < H - 6; y++) for (let X = 6; X < W - 6; X++) { const i = 4 * (y * W + X); if (!st(i) || !st(i + 20) || !st(i - 20) || !st(i + 20 * W) || !st(i - 20 * W)) continue; const d = Math.abs(2 * l(i) - l(i + 20) - l(i - 20)) + Math.abs(2 * l(i) - l(i + 20 * W) - l(i - 20 * W)); if (d < 40) { s += d; n++; } }
      return [s, n]; }, [png.toString('base64'), vuoto.toString('base64')]); som += q[0]; nn += q[1];
  }
  r.pieghe = +(som / Math.max(1, nn)).toFixed(3); r.pixel = nn; if (errs.length) guai.push('errore: ' + errs[0]); if (r.err) guai.push('scena: ' + r.err); await page.close(); return r;
}
const [R, V] = await Promise.all([braccio(true), braccio(process.env.CPM_ROSSO === '1')]); console.log('senza', JSON.stringify(R)); console.log('con  ', JSON.stringify(V));
if (V.bandiere < 20 || V.pixel < 3000 || R.pixel < 3000 || V.gruppi < 4) guai.push('non giudicato: poche bandiere, poca stoffa o pochi gruppi');
if (V.tenute < V.bandiere * 0.8) guai.push(`aste in mano a un tifoso: ${V.tenute} su ${V.bandiere}`);
if (V.orfane) guai.push(`${V.orfane} aste dichiarate in un pugno ma senza tifoso`);
if (V.pieghe < R.pieghe * 1.4) guai.push(`telo piatto: ${V.pieghe} contro ${R.pieghe}`);
if (V.pieno > R.pieno * 0.85) guai.push(`sciarpe a griglia: pieno ${V.pieno} contro ${R.pieno}`);
if (V.tri !== R.tri || V.mesh !== R.mesh) guai.push(`costo: triangoli per tifoso ${V.tri}/${R.tri}, mesh ${V.mesh}/${R.mesh}`);
await b.close(); srv.close(); if (guai.length) { console.log('bandiere-2538: ROSSO\n - ' + guai.join('\n - ')); process.exit(1); } console.log('bandiere-2538: VERDE'); process.exit(0);
