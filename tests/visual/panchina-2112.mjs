#!/usr/bin/env node
/* [giro hl2112 Q — coordinatore 21/12 per il PO «alle scene 3D aumenta e migliora i dettagli ... credibili e realistici»: panchine
   viste dagli highlight] GUARDIANO DELLE PANCHINE SCOPERTE. Le due panchine (x ±14, seduta a z -38) stavano dietro due file di
   cartelloni (board LED di src/12 a z -34,8 alti 1,85 e pannelli di buildStadium a z -35,2): dal campo dei panchinari si vedevano
   solo le teste. Il guardiano tira raggi dal campo (tre punti di vista bassi e medi per panchina) verso i posti a sedere (petto a
   y 1,25, sette posti lungo la seduta) e conta quanti incontrano per primo un oggetto di bordo campo (cartellone, striscia LED,
   nastro). Verde: nessun posto coperto in ogni stile; nessun pageerror. Rosso (__CPM_NO_G2112Q: la fila di prima) deve uscire 1.
   Uso: node panchina-2112.mjs [CPM_ROSSO=1] */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const CASI = (process.env.CPM_CASI || 'provino,moderno_it:30000,arena:60000,borgo:3000').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const guai = [];
for (const caso of CASI) {
  const [tpl, capS] = caso.split(':'); const cap = capS ? +capS : 0;
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = 'night'; if (o.tpl && o.tpl !== 'provino') window.__CPM_STADIUM_TPL_FORCE = o.tpl; if (o.cap) window.__CPM_STADIUM_CAP_FORCE = o.cap; if (o.no) window.__CPM_NO_G2112Q = true; }, { tpl, cap, no: ROSSO });
  await page.addInitScript(() => { const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__p2112) return; const R = T.WebGLRenderer;
    const N = function (...a) { const r = new R(...a); const rd = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene) window.__S2112 = s; return rd(s, c); }; return r; }; N.prototype = R.prototype; N.__p2112 = 1; T.WebGLRenderer = N; clearInterval(iv); }, 5); });
  await openMatch(page, port, { skipLoadAll: true, name: 'Panchina2112' }); await sleep(800);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 30000 }).catch(() => {});
  await sleep(1200);
  const v = await page.evaluate(() => { const T = window.THREE, s = window.__S2112; if (!s) return { err: 'scena non catturata' };
    s.updateMatrixWorld(true); const ost = [], panche = [];
    s.traverse(o => { const u = o.userData && o.userData.ost245; if (!o.isMesh || !u) return; let vis = true; for (let x = o; x; x = x.parent) if (!x.visible) vis = false; if (!vis) return;
      if (/cartellone|striscia|nastro/.test(u)) ost.push(o); if (/^panchina-seduta/.test(u)) panche.push(o); });
    const rc = new T.Raycaster(), P = new T.Vector3(), Q = new T.Vector3(), D = new T.Vector3(); let tot = 0, cop = 0; const dove = [];
    for (const pm of panche) { pm.getWorldPosition(P); const bx = P.x, zs = P.z;
      for (const [ox, oy, oz] of [[bx, 1.7, -30], [bx * 0.6, 2.6, -26], [bx * 1.5, 1.9, -29]]) for (let k = -3; k <= 3; k++) {
        Q.set(bx + k * 1.6, 1.25, zs); const O = new T.Vector3(ox, oy, oz); D.copy(Q).sub(O); const L = D.length(); D.multiplyScalar(1 / L); rc.set(O, D); rc.far = L;
        const h = rc.intersectObjects(ost, false); tot++; if (h.length) { cop++; if (dove.length < 4) dove.push(h[0].object.userData.ost245 + '@' + h[0].point.x.toFixed(1)); } } }
    return { panche: panche.length, ost: ost.length, tot, cop, dove }; });
  console.log(`${caso} ${ROSSO ? 'rosso' : 'verde'} — panchine ${v.panche | 0} · oggetti di bordo ${v.ost | 0} · posti coperti ${v.cop | 0}/${v.tot | 0} ${v.dove ? v.dove.join(' ') : ''}`);
  if (errs.length) guai.push(`${caso}: pageerror ${errs[0]}`);
  if (v.err) guai.push(`${caso}: ${v.err}`);
  if ((v.panche | 0) < 2 || (v.tot | 0) < 40) guai.push(`${caso}: panchine non trovate (${v.panche | 0})`);
  if ((v.cop | 0) > 0) guai.push(`${caso}: ${v.cop}/${v.tot} posti delle panchine coperti dai cartelloni visti dal campo`);
  await page.close();
}
await b.close(); srv.close();
if (guai.length) { console.log(`ROSSO (${ROSSO ? 'braccio rosso' : 'braccio verde'}):\n - ` + guai.join('\n - ')); process.exit(1); }
console.log('VERDE: panchine scoperte dal campo in ogni stile'); process.exit(0);
