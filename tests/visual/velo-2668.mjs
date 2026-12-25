#!/usr/bin/env node
/* GUARDIANO [giro 2668 · PO-2895] UNA SCENA 3D CHIUSA SOTTO IL VELO NERO NON FERMA QUELLE DOPO. Si apre la sala del club, si chiude mentre la tela e' ancora nera
   (volti in arrivo) e si riapre: la seconda volta il tempo di scena deve camminare e nessun velo deve restare in conto. Rosso window.__CPM_NO_G2668: la
   scena si vede e resta ferma al primo istante. Uso: npm run velo-2668 */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, ko = [];
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2668 = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  const monta = () => page.evaluate(() => { window.__CPM_G2588 = null; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'banco2668'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    (window.__rad = ReactDOM.createRoot(el)).render(React.createElement(DiscorsoStage2588, { dati: { tipo: 'grazie', vr: 0, luogo: 'club', chi: 'Il presidente', frase1: 'Prova', frase2: 'Prova', brindisi: 'Alla squadra!', testata: 'Prova' }, club: { id: 'pr', n: 'FC Prova', a: 'PRV', c: '#1d4ed8', c2: '#ffffff', p: 70, lg: 'Lega A' }, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel'].map((x, i) => ({ name: 'P. ' + x, num: i + 2 })) })); });
  await monta(); await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > v.rivelate; }, null, { timeout: 90000 });
  await page.evaluate(() => { window.__rad.unmount(); document.getElementById('banco2668').remove(); }); await sleep(800);
  const dopo = await page.evaluate(() => _veloAttivo1029()); await monta();
  const parte = await page.waitForFunction(() => window.__CPM_G2588 && window.__CPM_G2588.tScena > 1.5, null, { timeout: rosso ? 45000 : 90000 }).then(() => true).catch(() => false);
  const st = await page.evaluate(() => ({ t: window.__CPM_G2588.tScena, fot: window.__CPM_G2588.fot, pronta: window.__CPM_G2588.pronta, errore: window.__CPM_G2588.errore })); await ctx.close();
  return { dopo, parte, err, ...st };
}
try { const V = await braccio(false), R = await braccio(true); console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
  if (V.dopo || !V.parte || V.errore || V.err.length) ko.push('verde: la scena dopo non parte'); if (!R.dopo || R.parte || !R.pronta) ko.push('il rosso non cade');
} catch (e) { ko.push('ERRORE ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); console.log(`velo-2668: ${ko.length ? 'ROSSO · ' + ko.join(' · ') : 'VERDE'}`); process.exit(ko.length ? 1 : 0);
