#!/usr/bin/env node
/* [giro 2228 · PO-2455, Antonio 24/12 «migliora tutti i dettagli 3D»] GUARDIANO: NEL RITIRO OGNI COMPAGNO HA IL SUO VISO.
   Percorso vero (home → «Avvia Stagione» → scheda del ritiro → «Parti per il ritiro»), 384x758, corpi accesi.
   VERDE: sulla scheda si aspetta che la fila dei volti finisca (un evento, non un tempo), poi si parte: quando la scena si scopre
   nessun corpo con un nome ha la testa del pacchetto, e i volti chiesti in anticipo bastano per tutti (nessuna figurina fuori lista).
   ROSSO (window.__CPM_NO_G2228): sulla scheda nessun volto viene chiesto, e alla partenza sono tutti da fare.
   Foto della scena appena scoperta in out/volti-ritiro-2228/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE489 } from './misura-489.mjs';
const OUT = new URL('./out/volti-ritiro-2228/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser();
const conta = page => page.evaluate(() => { const D = window.__CPM_R481_DBG, W = window.__CPM_VELO1029 || {}; if (!D) return null; let c = 0, g = 0; const fuori = [];
  for (const u of D.uomini) { const x = u.av.userData; if (!x.chi240 || !x.chi240.nome) continue; c++; if (!(x.testa470 && x.testa470.pronta)) { g++; fuori.push(x.chi240.nome); } } return { corpi: c, generici: g, fuori, scoperta: (W.rivelate || 0) > 0, tetto: W.tetto || 0 }; });
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: SAVE489, w: { __CPM_GLB: true, __CPM_TOD: 'day', ...(rosso ? { __CPM_NO_G2228: 1 } : {}) } });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(2500);
  await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }).catch(() => {}); await sleep(1500);
  await page.locator('button', { hasText: /^Non ora$/ }).first().click({ timeout: 1000 }).catch(() => {});
  const parti = page.locator('button', { hasText: /Parti per il ritiro/i });
  for (let k = 0; k < 8 && !(await parti.count()); k++) { await page.locator('button', { hasText: /Avvia Stagione/i }).last().click({ timeout: 8000 }).catch(() => {}); await sleep(1500); }
  const R = { rosso, scheda: (await parti.count()) > 0, pe: err };
  if (R.scheda) {
    if (!rosso) await page.waitForFunction(() => { const P = window.__CPM_PRE502; return P && P.chiesti > 0 && P.pronti >= P.chiesti; }, null, { timeout: 120000 }).catch(() => {}); else await sleep(4000);
    R.pre = await page.evaluate(() => window.__CPM_PRE502 || null); await parti.last().click({ timeout: 8000 });
    const t0 = Date.now(); while (Date.now() - t0 < 90000) { const c = await conta(page); if (c && c.corpi && c.scoperta) { R.scena = c; break; } if (c && c.corpi && !R.inizio) R.inizio = c.generici; await sleep(120); }
    await sleep(500); await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}.png` }); }
  await ctx.close(); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), R = await braccio(true); console.log(JSON.stringify(V)); console.log(JSON.stringify(R));
  for (const x of [V, R]) { if (!x.scheda) no('scheda del ritiro non raggiunta (non giudicato)'); else if (!x.scena || x.scena.corpi < 10) no('scena non scoperta o con pochi corpi (non giudicato)'); if (x.pe.length) no('errore di pagina: ' + x.pe[0]); }
  if (V.scena) { if (!(V.pre && V.pre.chiesti >= V.scena.corpi && V.pre.pronti >= V.pre.chiesti)) no(`verde: volti chiesti in anticipo ${JSON.stringify(V.pre)} per ${V.scena.corpi} corpi`); if (V.scena.generici) no(`verde: ${V.scena.generici} corpi col viso di riserva (${V.scena.fuori.join(', ')})`); else console.log(`verde: ${V.scena.corpi} corpi, tutti col proprio viso`); }
  if (R.scena) { if (R.pre) no('rosso: qualche volto chiesto in anticipo'); else console.log(`rosso: nessun volto pronto in anticipo; col viso di riserva alla scoperta ${R.scena.generici} su ${R.scena.corpi}`); }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'volti-ritiro-2228: VERDE · rosso come atteso' : 'volti-ritiro-2228: ROSSO'); process.exit(ok ? 0 : 1);
