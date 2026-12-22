#!/usr/bin/env node
/* [giro hl2112 P — coordinatore 21/12 per il PO «alle scene 3D aumenta e migliora i dettagli ... credibili e realistici»: cartelloni
   visti dagli highlight] GUARDIANO DELLA STRISCIA LED A BORDO CAMPO. La striscia a terra davanti ai cartelloni (src/12, _mkLed) era
   fatta di scatole a tinta unita: da vicino lastre colorate senza niente sopra. Ora ogni segmento ha la trama di un pannello LED con
   un marchio di fantasia. Per ogni stile forzato legge il testimone __CPM_LED2112 e pretende: tutti i segmenti (44) con la trama,
   almeno due marchi diversi, nessun errore (__CPM_LED2112_ERR, pageerror), e ogni materiale della striscia con una mappa vera
   (controllo sulla scena, non sul testimone). Rosso: __CPM_NO_G2112P -> testimone assente, il guardiano deve uscire 1.
   Uso: node led-2112.mjs [CPM_ROSSO=1] */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const CASI = (process.env.CPM_CASI || 'provino,arena:60000,borgo:3000').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const guai = [];
for (const caso of CASI) {
  const [tpl, capS] = caso.split(':'); const cap = capS ? +capS : 0;
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = 'night'; if (o.tpl && o.tpl !== 'provino') window.__CPM_STADIUM_TPL_FORCE = o.tpl; if (o.cap) window.__CPM_STADIUM_CAP_FORCE = o.cap; if (o.no) window.__CPM_NO_G2112P = true; }, { tpl, cap, no: ROSSO });
  await page.addInitScript(() => { const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__l2112) return; const R = T.WebGLRenderer;
    const N = function (...a) { const r = new R(...a); const rd = r.render.bind(r); r.render = (s, c) => { window.__S2112 = s; return rd(s, c); }; return r; }; N.prototype = R.prototype; N.__l2112 = 1; T.WebGLRenderer = N; clearInterval(iv); }, 5); });
  await openMatch(page, port, { skipLoadAll: true, name: 'Led2112' }); await sleep(800);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 30000 }).catch(() => {});
  await sleep(1200);
  const v = await page.evaluate(() => { const s = window.__S2112; let tot = 0, conMappa = 0; if (s) s.traverse(o => { if (o.userData && o.userData.ost245 === 'striscia-led') { tot++; if (o.material && o.material.map && o.material.map.image) conMappa++; } });
    return { w: window.__CPM_LED2112 || null, err: window.__CPM_LED2112_ERR || null, tot, conMappa, scena: !!s }; });
  const w = v.w || {};
  console.log(`${caso} ${ROSSO ? 'rosso' : 'verde'} — segmenti ${w.segmenti | 0} · marchi ${w.trame | 0} · in scena ${v.conMappa}/${v.tot} con trama`);
  if (errs.length) guai.push(`${caso}: pageerror ${errs[0]}`);
  if (v.err) guai.push(`${caso}: errore ${v.err}`);
  if (!v.scena || v.tot < 40) guai.push(`${caso}: striscia LED non trovata in scena (${v.tot})`);
  if ((w.segmenti | 0) < 40 || v.conMappa < v.tot || !v.tot) guai.push(`${caso}: segmenti della striscia senza trama (${v.conMappa}/${v.tot})`);
  if ((w.trame | 0) < 2) guai.push(`${caso}: un solo marchio sulla striscia`);
  await page.close();
}
await b.close(); srv.close();
if (guai.length) { console.log(`ROSSO (${ROSSO ? 'braccio rosso' : 'braccio verde'}):\n - ` + guai.join('\n - ')); process.exit(1); }
console.log('VERDE: striscia LED a pannelli in ogni stile'); process.exit(0);
