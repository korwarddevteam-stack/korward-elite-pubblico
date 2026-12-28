/* [giro 2622 · PO-2849 «migliora tutti i dettagli 3D»] IL VISO DELLA FIGURINA RESTA INTERO QUANDO ARRIVA LA MAPPA DEI CAPELLI.
   La mappa dei capelli del pacchetto arriva da un file; se la testa del ritratto era gia' indossata (volti cotti prima della scena, o rimasti in memoria)
   le veniva rimessa la trama vecchia sulla forma nuova: viso a pezzi, occhi in fronte, fino alla fine della scena.
   COME MISURA: cuoce prima i volti, monta gli autografi con le mappe dei capelli in ritardo di RITARDO ms (come con la rete lenta) e, a mappe arrivate, conta
   le teste con la forma del ritratto ma senza la sua trama.   VERDE  nessuna.   ROSSO (__CPM_NO_G2622) almeno una.
   Uso: node viso-intero-2622.mjs · CPM_FOTO=1 scrive out/g2622/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO === '1', RITARDO = 6000, CLUB = 'alm', EROE = 'Omar Santos', OUT = new URL('./out/g2622/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: FOTO ? 2 : 1, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page); let mappe = 0;
  await page.route('**/hair-colors/**', async r => { await sleep(RITARDO); await r.continue().catch(() => {}); mappe++; });
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2622: 1, __CPM_NO_G3396: 1, __CPM_NO_G3397: 1/* [giro 3396] il difetto nasce mentre il telefono prepara il volto */ } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof AutografiStage883 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone', 'mister')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(([cid, nome]) => { document.getElementById('root').style.display = 'none'; const seme = Math.abs(hashStr(cid + '|a883|2|1|' + nome)); preparaTeste502([nome].concat(Array.from({ length: 8 }, (_, i) => aspettoFigurina225('tifoso1023|' + seme + '|' + i)))); }, [CLUB, EROE]);
  const cotte = await page.waitForFunction(() => { const p = window.__CPM_PRE502; return p && p.chiesti > 0 && p.pronti >= p.chiesti; }, null, { timeout: 60000 }).then(() => true, () => false);
  await page.evaluate(([cid, nome]) => { const W = window.__W2622 = [], F = window.figurina240; window.figurina240 = function (av) { W.push(av); return F.apply(this, arguments); };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(AutografiStage883, { club: CLUBS.find(c => c.id === cid), avatarId: 3, nome, heroNum: 9, stagione: 1, gradino: 2 })); }, [CLUB, EROE]);
  /* finita = ogni testa pronta e ogni mappa dei capelli chiesta e' arrivata ai corpi */
  const finita = await page.waitForFunction(() => { const W = window.__W2622; return W.length >= 9 && W.every(a => a.userData.testa470 && a.userData.testa470.pronta && a.userData.cpmNativeHair && !a.userData.cpmNativeHair.pending); }, null, { timeout: 60000 }).then(() => true, () => false); await sleep(1500);
  const R = await page.evaluate(() => { let vestite = 0, rotte = 0; for (const a of window.__W2622) a.traverse(m => { if (!m.isMesh || m.userData.chioma470 == null) return; vestite++; if (![].concat(m.material).some(x => TESTE470.fatti.has(x))) rotte++; }); return { vestite, rotte }; });
  if (FOTO) await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}.jpg`, type: 'jpeg', quality: 95 }); await ctx.close();
  console.log(`  ${rosso ? 'rosso' : 'verde'} teste col ritratto ${R.vestite} · a pezzi ${R.rotte} · mappe dei capelli in ritardo ${mappe}${cotte && finita ? '' : ` (volti ${cotte}, scena ${finita})`}`); return { ...R, ok: cotte && finita && mappe > 0 && R.vestite >= 9 };
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
let v = null, r = null; try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (!v || !r || !v.ok || !r.ok) { console.log('❌ viso-intero-2622: NON GIUDICATO'); process.exit(1); }
const si = v.rotte === 0 && r.rotte > 0; console.log(`${si ? '✅' : '❌'} viso-intero-2622: visi a pezzi, verde ${v.rotte} su ${v.vestite} · rosso ${r.rotte}`); process.exit(si ? 0 : 1);
