#!/usr/bin/env node
/* [giro 1108 · PO-1339, Antonio 20/12 «Le scene con i bambini devono essere credibili!», 21/12 «Renderhub ma fai tutto tu»] GUARDIANO del
   bambino vero (modello «Free Rigged 3D Boy», RenderHub, repo privato degli asset) nel reparto pediatrico e alla scuola calcio, corpi accesi,
   telefono 412x915, le due scene in parallelo.
   A ogni bambino della scena e' il modello vero (stato.bimbi1108 = 3 in reparto, 4 a scuola; prima: il corpo adulto rimpicciolito)
   B il corpo adulto che lo muove (pilota) resta nascosto per tutta la scena
   C la posa segue la clip: mani, piedi e testa rispetto al bacino, normalizzati, entro 0,30 fra pilota e bimbo, a meta' e a fine carrellata
   D statura da bambino: la testa (osso) fra 0,6 (seduto) e 1,40 m sopra i piedi; la testa nel quadro
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G1108 = corpo di prima) e CPM_ROSSO=T (bimbo fermo a T, la posa non segue: C) devono uscire rossi. Uscita 0 solo se il braccio chiesto da' l'esito atteso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1' || process.env.CPM_ROSSO === 'T';
const CASI = [['wi_ospedale', 'ospedale', 3], ['wi_giovani_accademia', 'scuola', 4]];
const src = fs.readFileSync(new URL('./bimbi-1095-g.mjs', import.meta.url), 'utf8');
const SAVE = eval('(' + src.slice(src.indexOf('const SAVE = ') + 13, src.indexOf('} };', src.indexOf('const SAVE = ')) + 3) + ')');
const W = Object.assign({ __CPM_GLB: true, __CPM_IMPEGNI863: 1, __CPM_TIENI1095: 1 }, process.env.CPM_ROSSO === 'T' ? { __CPM_PROVA1108T: true } : ROSSO ? { __CPM_NO_G1108: true } : {});
if (!fs.existsSync(new URL('../../assets/bimbo-renderhub/bimbo.glb', import.meta.url))) { console.log('✗ NON GIUDICATO: manca assets/bimbo-renderhub/bimbo.glb (npm run asset-prendi)'); process.exit(1); }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
await Promise.all(CASI.map(async ([id, tipo, nb]) => {
  const ko = (k, m) => esiti.push({ tipo, k, ok: false, m }), ok = (k, m) => esiti.push({ tipo, k, ok: true, m });
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  try {
    await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: SAVE, w: W });
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 150000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 }); await sleep(1500);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 90000 });
    await page.evaluate(i => window.__CPM_CAREER.apriImpulso(i), id); await sleep(1500);
    await page.evaluate(() => { const c = [...document.querySelectorAll('button')].find(x => x.offsetParent && /Firmo|Ci vado con|Vado —|Lo pago io/.test(x.textContent || '')); if (c) c.click(); });
    await page.waitForFunction(() => window.__CPM_IMP863 && window.__CPM_IMP863.pronta, null, { timeout: 150000 });
    const n = await page.evaluate(() => window.__CPM_IMP863.bimbi1108 || 0);
    if (n !== nb) ko('A', `bambini veri ${n} invece di ${nb}`); else ok('A', `${n}/${nb}`);
    for (const [nome, dt] of [['meta', 4500], ['fine', 9500]]) {
      await page.evaluate(d => { window.__CPM_IMP863.t0 = performance.now() - d; }, dt); await sleep(1500);
      const T = await page.evaluate(() => window.__CPM_IMP863._bimbi1108 ? window.__CPM_IMP863._bimbi1108() : []);
      if (!T.length) { ko('BCD', `${nome}: nessun bambino vero da misurare`); continue; }
      if (T.some(t => t.err)) ko('BCD', `${nome}: ${JSON.stringify(T.filter(t => t.err))}`);
      const vis = T.filter(t => t.pilotaVisibile || t.riaccesi);
      if (vis.length) ko('B', `${nome}: pilota visibile ${JSON.stringify(vis)}`); else ok('B', `${nome}: piloti nascosti`);
      const sc = Math.max(...T.map(t => t.scarto));
      if (!(sc <= 0.30)) ko('C', `${nome}: scarto di posa ${sc}`); else ok('C', `${nome}: scarto massimo ${sc}`);
      const st = T.filter(t => !(t.testa >= 0.6 && t.testa <= 1.40));/* 0,6: il piccolo paziente e' seduto sul letto */
      const fuori = T.filter(t => !t.ndc || Math.abs(t.ndc[0]) > 1 || Math.abs(t.ndc[1]) > 1);
      if (st.length || fuori.length) ko('D', `${nome}: teste ${JSON.stringify(T.map(t => t.testa))} quadro ${JSON.stringify(T.map(t => t.ndc))}`);
      else ok('D', `${nome}: teste ${JSON.stringify(T.map(t => t.testa))}`);
    }
    if (err.length) ko('errori', err.join(' | '));
  } catch (e) { ko('sonda', String(e.message).slice(0, 300)); }
  await ctx.close();
}));
await b.close(); srv.close();
for (const e of esiti) console.log(`${e.ok ? '✓' : '✗'} [${e.tipo}] ${e.k} ${e.m}`);
const rossi = esiti.filter(e => !e.ok).length;
console.log(`BRACCIO ${ROSSO ? 'ROSSO ' + process.env.CPM_ROSSO : 'VERDE'}: ${rossi} rossi su ${esiti.length}`);
process.exit(ROSSO ? (rossi > 0 ? 0 : 1) : (rossi === 0 ? 0 : 1));
