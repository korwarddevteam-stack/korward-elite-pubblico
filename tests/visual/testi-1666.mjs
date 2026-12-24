#!/usr/bin/env node
/* [giro 1666] GUARDIANO testi-1666 — un avviso rimasto in coda per un'intervista o una scena a tutto schermo (iv247) scade come gli
   altri. Prima non scadeva mai: in una carriera vera (Italia, due stagioni) alla 1ª settimana della stagione 2 usciva «Italia ·
   Qualificazioni Europeo · giornata 4 di 8 (sim): 0–0 vs Turchia · Cap #9», la gara della sosta della settimana 35, dopo la Coppa
   delle Nazioni d'estate. Bracci (gancio di sola sonda __CPM_CAREER.toast1666 = avviso in coda con iv247):
   (1) avviso di 3 settimane prima → non esce; (2) avviso della settimana prima → esce;
   (3) passaggio di stagione: avviso della sosta 35 → non esce alla 1ª della stagione nuova (dal giro 1668 nemmeno quello della 39: lo giudica testi-1668).
   (4) card «siamo all'Europeo! La fase finale si gioca in estate» in Home: si' appena qualificati, no dopo la prima gara della fase
   finale ne' da eliminati (misurato alla W39 coi gironi gia' persi). Rosso window.__CPM_NO_G1666: (1), (3-vecchio) e (4) come prima. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1666 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(5000);
  const p0 = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, w: p.week }; });
  const velo = () => page.evaluate(() => { const d = document.createElement('div'); d.setAttribute('data-cpm', 'gala51'); d.id = 'velo1666'; document.body.appendChild(d); });
  const sveglia = async () => { await page.evaluate(() => { document.getElementById('velo1666').remove(); window.__CPM_CAREER.toast1664('SVEGLIA1666', {}); }); await sleep(12000); };
  const wk = (o) => page.evaluate((o) => window.__CPM_CAREER.patch(o), o).then(() => sleep(700));
  /* (1)(2) stessa stagione */
  await velo(); await page.evaluate(() => { window.__CPM_TOAST223 = []; window.__CPM_CAREER.toast1666('VECCHIO1666 Qualificazioni · giornata 4 di 8 (sim): 0–0 vs Turchia'); });
  await wk({ week: p0.w + 2 }); await page.evaluate(() => window.__CPM_CAREER.toast1666('FRESCO1666 Qualificazioni · giornata 5 di 8 (sim): 1–0'));
  await wk({ week: p0.w + 3 }); await sveglia();
  const a = await page.evaluate(() => (window.__CPM_TOAST223 || []).slice());
  /* (3) passaggio di stagione */
  await wk({ week: 35 }); await velo(); await page.evaluate(() => { window.__CPM_TOAST223 = []; window.__CPM_CAREER.toast1666('SOSTA1666 Qualificazioni · giornata 4 di 8 (sim): 0–0 vs Turchia · Cap #9'); });
  await wk({ week: 39 }); await page.evaluate(() => window.__CPM_CAREER.toast1666('ESTATE1666 Coppa delle Nazioni: Italia 2–1 Francia'));
  await wk({ season: p0.s + 1, week: 1 }); await sveglia();
  const b = await page.evaluate(() => (window.__CPM_TOAST223 || []).slice());
  /* (4) card dell'esito delle qualificazioni in Home: si' appena qualificati, no dopo la prima gara della fase finale */
  const c4 = await page.evaluate(async () => {
    const prova = async (pl) => { const d = document.createElement('div'); document.body.appendChild(d); const r = ReactDOM.createRoot(d);
      r.render(React.createElement(CardCammino440, { player: pl, sempre: false, onChiudi: () => {} })); await new Promise(z => setTimeout(z, 400));
      const si = !!d.querySelector('[data-cpm="cammino-440"]'); r.unmount(); d.remove(); return si; };
    let c = creaCammino440('Italia', 'Europeo', 6); c = riempi440(c); c = { ...c, esito: { pos: 1, q: true, pt: 15 } };
    const base = { name: 'X', nation: 'Italia', proStatus: 'pro', season: 6, week: 39, nationalCaps: 9, cammino440: c, calendar: [] };
    const em = (x) => ({ type: 'Europeo', season: 6, phase: 'group', active: true, groupMatchIdx: 0, ...x });
    return { appena: await prova({ ...base, week: 35, euroMondiale: em({}) }), dopo: await prova({ ...base, euroMondiale: em({ groupMatchIdx: 2 }) }),
      fuori: await prova({ ...base, euroMondiale: em({ phase: 'done', done: true, eliminated: true, active: false, groupMatchIdx: 3 }) }) };
  });
  await page.close();
  const has = (v, k) => v.some(t => t.includes(k));
  return { p0, c4, vecchio: has(a, 'VECCHIO1666'), fresco: has(a, 'FRESCO1666'), sosta: has(b, 'SOSTA1666'), estate: has(b, 'ESTATE1666'), a, b, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) {
  console.log(`${n}: S${x.p0.s}W${x.p0.w} · di 3 settimane prima ${x.vecchio ? 'USCITO' : 'scartato'} · della settimana prima ${x.fresco ? 'uscito' : 'NON USCITO'} · sosta 35 alla 1ª della stagione nuova ${x.sosta ? 'USCITO' : 'scartato'} · estate ${x.estate ? 'uscito' : 'NON USCITO'} · errori ${x.err.length}`);
  console.log(`   card qualificazioni: appena qualificati ${x.c4.appena ? 'si vede' : 'NON SI VEDE'} · dopo 2 gare dei gironi ${x.c4.dopo ? 'SI VEDE' : 'tolta'} · eliminati ${x.c4.fuori ? 'SI VEDE' : 'tolta'}`);
  if (!x.c4.appena) dif.push(`${n}: la card dell'esito non esce appena qualificati (non giudicato)`);
  if (x.err.length) dif.push(`${n}: errori ${x.err[0]}`);
  if (!x.fresco) dif.push(`${n}: l'avviso della settimana prima non esce (non giudicato)`);
}
if (V.vecchio || V.sosta) dif.push('verde: un avviso vecchio rimasto in coda esce come se fosse di adesso');
if (V.c4.dopo || V.c4.fuori) dif.push('verde: in Home resta «la fase finale si gioca in estate» a fase finale cominciata');
if (!R.c4.dopo || !R.c4.fuori) dif.push('rosso: la card sparisce anche col codice di prima, il guardiano non vede');
if (!R.vecchio || !R.sosta) dif.push('rosso: l\'avviso vecchio non esce, il guardiano non vede');
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1666'); process.exit(1); }
console.log('✅ testi-1666 VERDE (e il rosso rifà l\'avviso di cinque settimane prima)'); process.exit(0);
