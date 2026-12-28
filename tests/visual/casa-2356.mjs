// [giro 2356 · PO-2583] Le teste della prossima partita si cuociono gia' nella Home (src/18 → nomiPartita2356 src/15 → preparaTeste502
// {casa:true} src/16). Banco, corpi accesi, disco delle teste acceso (__CPM_DISCO502=1, sul telefono e' sempre acceso).
//  A  nella Home, dopo l'attesa, la carriera chiede le teste e le mette sul disco (lasciate >= 2, tenute 0);
//  B  la memoria: le teste lasciate non restano in memoria (teste con trama in memoria <= 2: una in cottura, una in scrittura);
//  C  stessi nomi: le figurine chieste dalla Home sono le stesse che chiede la partita appena aperta (insiemi uguali);
//  D  in partita le teste preparate si leggono dal disco (__CPM_PRE502.disco >= 2);
//  E  «Simula» ferma la fila: dopo il tocco nessuna testa nuova lasciata oltre quella in corso, e le altre si annullano.
// Rosso CPM_ROSSO2356=1 (__CPM_NO_G2356 = la Home non prepara niente): deve bocciare.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const ROSSO = process.env.CPM_ROSSO2356 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function apri(flags) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', o.s); window.__CPM_GLB = true; window.__CPM_DISCO502 = 1; window.__CPM_NO_G3396 = 1;/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */ window.__CPM_MS2356 = 500; window.__CPM_NO_G2716 = window.__CPM_NO_G3013 = 1;/* [giro 2716] il salvataggio e' alla settimana 38, in corsa in Europa: le teste della parata si contano nel loro guardiano */
    for (const k of o.f) window[k] = 1; }, { s: SAVE, f: flags });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.textContent || '')), null, { timeout: 90000 });
  await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 });
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await page.waitForFunction(() => window.__CPM_REC1418 !== 1, null, { timeout: 60000 }).catch(() => {});
  await sleep(1500); try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  return { ctx, page };
}
const T = page => page.evaluate(() => window.__CPM_T2356 || null);
async function aspetta(page, f, ms) { const t0 = Date.now(); let t = null; while (Date.now() - t0 < ms) { t = await T(page); if (f(t)) return t; await sleep(500); } return t; }
const esito = {};
{ /* braccio 1: Home, poi la partita */
  const { ctx, page } = await apri(ROSSO ? ['__CPM_NO_G2356'] : []);
  let ritMax = 0; const t0 = Date.now(); let t = null;
  while (Date.now() - t0 < 150000) { t = await T(page); if (t) ritMax = Math.max(ritMax, t.rit - 0); if (t && t.lasciate >= 3) break; await sleep(400); }
  const nCasa = await page.evaluate(() => window.__CPM_N2356 || null);
  esito.A = !!(t && t.lasciate >= 2 && t.tenute === 0); esito.B = !!t && ritMax <= 2;/* una in cottura + una che aspetta la fine della scrittura */
  await page.evaluate(() => { const f = window.preparaTeste502; window.__L2356 = []; window.preparaTeste502 = function (n, o) { try { if (!(o && o.casa)) window.__L2356.push((n || []).map(x => x && typeof x === 'object' ? x.n : x)); } catch (e) {} return f.apply(this, arguments); }; });
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => (window.__L2356 || []).length > 0, null, { timeout: 60000 }).catch(() => {});
  const nPart = await page.evaluate(() => (window.__L2356 || [])[0] || null);
  const S = a => [...new Set((a || []).map(String))].sort().join('|');
  esito.C = !!(nCasa && nPart && S(nCasa) === S(nPart));
  let pre = null; for (let i = 0; i < 60; i++) { pre = await page.evaluate(() => window.__CPM_PRE502 || null); if (pre && pre.disco >= 2) break; await sleep(500); }
  esito.D = !!(pre && pre.disco >= 2);
  console.log(`[${ROSSO ? 'rosso' : 'verde'} · Home e partita] testimone ${JSON.stringify(t)} · teste in memoria max ${ritMax} · nomi Home ${nCasa ? nCasa.length : 0} partita ${nPart ? nPart.length : 0} uguali ${esito.C} · partita ${JSON.stringify(pre)}`);
  await ctx.close();
}
{ /* braccio 2: Home, poi «Simula» */
  const { ctx, page } = await apri(ROSSO ? ['__CPM_NO_G2356'] : []);
  const t1 = await aspetta(page, t => t && t.lasciate >= 1, 120000);
  const r = []; for (let i = 0; i < 4; i++) { r.push(await page.evaluate(() => { try { window.__CPM_CAREER.chiudi163 && window.__CPM_CAREER.chiudi163(); window.__CPM_CAREER.dismiss(); return window.__CPM_CAREER.step(); } catch (e) { return 'errore ' + e.message; } })); await sleep(1500); const q = await T(page); if (q && q.fermate >= 1) break; }/* il primo passo vive la settimana, il secondo simula */
  const t1b = await T(page); const t2 = await aspetta(page, t => t && t.fermate >= 1 && t.annullate >= 5, 20000); await sleep(8000); const t3 = await T(page);
  esito.E = !!(t1 && t2 && t3 && t2.fermate >= 1 && t2.annullate >= 5 && t3.lasciate <= t1b.lasciate + 2 && t3.chieste === t1.chieste);
  console.log(`[${ROSSO ? 'rosso' : 'verde'} · Simula] passo ${JSON.stringify(r)} · prima ${JSON.stringify(t1)} · al tocco ${JSON.stringify(t1b)} · dopo ${JSON.stringify(t3)}`);
  await ctx.close();
}
await b.close(); srv.close();
const ok = Object.values(esito).every(Boolean);
console.log(Object.entries(esito).map(([k, v]) => `${k} ${v ? 'ok' : 'NO'}`).join(' · '));
console.log(ROSSO ? (ok ? '❌ casa-2356 ROSSO NON SEPARA' : '✅ casa-2356 rosso come atteso') : (ok ? '✅ casa-2356 VERDE' : '❌ casa-2356 ROSSO'));
process.exit((ROSSO ? !ok : ok) ? 0 : 1);
