#!/usr/bin/env node
/* [giro 1675 · PO-1902] GUARDIANO: IN QUALITA' RIDOTTA PRATO E RINGHIERE NON COMPILANO PROGRAMMI PROPRI, E IL PRATO RESTA QUELLO.
   Stessa partita e stessa camera in due bracci: qualita' piena e ridotta (__CPM_QUAL1632). Pretende nella ridotta: zero programmi prato1671 /
   ringhiera1672 / det1672; prato disegnato con i toni del motivo; colore medio del prato entro 0,05 (0..1, per canale) dalla piena; fasce visibili; righe del campo visibili;
   nella piena i programmi ci sono (altrimenti il confronto e' cieco). CPM_ROSSO=1: ridotta con __CPM_NO_G1675, deve uscire 1. CPM_FOTO=cartella salva le foto. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [], ROSSO = process.env.CPM_ROSSO === '1';
async function braccio(q, no, wfx) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  page.on('console', m => { if (/THREE\.WebGLProgram|shader error/i.test(m.text())) errs.push(m.text().slice(0, 200)); });
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_QUAL1632 = o.q; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 50000; if (o.no) window.__CPM_NO_G1675 = 1; if (o.wfx) window.__CPM_WFX458 = o.wfx;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) window.__R75 = r; return pr(s, c); }; return r; }; W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5); }, { q, no, wfx });
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Lieve1675' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await page.addStyleTag({ content: 'body *{visibility:hidden!important} canvas{visibility:visible!important}' });
  await page.evaluate(() => { window.__CPM_CAM904 = { x: 0, y: 30, z: 1, lx: 0, ly: 0, lz: 0 }; }); await sleep(2500); const png = await page.screenshot({ type: 'png' });
  await page.evaluate(() => { window.__CPM_CAM904 = { x: -10, y: 5, z: 12, lx: 30, ly: 3, lz: -14 }; }); await sleep(2500);
  if (process.env.CPM_FOTO) { const n = `${process.env.CPM_FOTO}/lieve-${wfx || 'sole'}-${q}${no ? '-no' : ''}`; fs.writeFileSync(n + '-alto.png', png); await page.screenshot({ path: n + '.png' }); }
  const r = await page.evaluate(async src => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const D = x.getImageData(20, 250, 372, 400).data, m = [0, 0, 0], L = []; for (let i = 0; i < D.length; i += 4) { for (let k = 0; k < 3; k++) m[k] += D[i + k]; if (i % 28 === 0) L.push(D[i + 1]); } L.sort((a, b) => a - b); const n = D.length / 4;
    const W = (() => { let w = 0; for (let i = 0; i < D.length; i += 4) if (D[i] > 135 && D[i + 2] > 135 && Math.abs(D[i] - D[i + 2]) < 40) w++; return +(w / n * 100).toFixed(2); })();
    const ks = window.__R75 ? window.__R75.info.programs.map(p => String(p.cacheKey)) : [], conta = k => ks.filter(s => s.includes(k)).length;
    return { medio: m.map(v => +(v / n / 255).toFixed(3)), scarto: +((L[L.length * .85 | 0] - L[L.length * .15 | 0]) / 255).toFixed(3), righe: W, programmi: ks.length, prato: conta('prato1671'), ringhiera: conta('ringhiera1672'), det: conta('det1672'), P: (({ motivo, neve, lieve }) => ({ motivo, neve, lieve }))(window.__CPM_PRATO1671 || {}) }; }, png.toString('base64'));
  if (errs.length) guai.push('errore: ' + errs[0]); await page.close(); return r;
}
for (const w of (process.env.CPM_METEO || ',snow').split(',')) {
  const P = await braccio('piena', false, w), R = await braccio('ridotta', ROSSO, w), n = w || 'sole'; console.log(n, 'piena  ', JSON.stringify(P)); console.log(n, 'ridotta', JSON.stringify(R));
  if (!(P.prato && P.ringhiera && P.det)) guai.push(n + ': non giudicato, nella piena mancano i programmi'); if (R.prato || R.ringhiera || R.det) guai.push(`${n}: programmi propri nella ridotta: prato ${R.prato}, ringhiera ${R.ringhiera}, gradinate ${R.det}`);
  if (!(R.P.lieve >= 2)) guai.push(n + ': prato senza toni'); const d = Math.max(...R.medio.map((v, i) => Math.abs(v - P.medio[i]))); if (d > 0.05) guai.push(`${n}: colore del prato lontano ${d.toFixed(3)}`);
  if (!w && !(P.righe > 1 && R.righe >= 0.8 * P.righe)) guai.push(`righe del campo sparite: ${R.righe}% contro ${P.righe}%`);
  if (!(R.scarto >= 0.5 * P.scarto)) guai.push(`${n}: fasce spente ${R.scarto} contro ${P.scarto}`);
}
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
