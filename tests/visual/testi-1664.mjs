#!/usr/bin/env node
/* [giro 1664] GUARDIANO testi-1664 — un risultato vecchio non esce come se fosse l'ultimo. Il risultato di una gara simulata e' un
   avviso prioritario: non scadeva mai. Con la coda ferma dietro i momenti a tutto schermo (infortunio, eventi) il «Vittoria 2–0 …
   voto 7,7» della 6ª settimana di Primavera usciva alla 10ª, da infortunato. Ora un prioritario vale per la sua settimana e quella
   dopo. Bracci: (1) prioritario della settimana appena chiusa → esce; (2) prioritario di tre settimane prima → non esce.
   (3) «Un giornalista ti chiede se vuoi essere ceduto» non esce in Primavera (nessuno ti cede, giro 323), da pro si'.
   Rosso window.__CPM_NO_G1664 + __CPM_NO_G1664B: il (2) esce e la (3) torna in Primavera. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1664 = 1; window.__CPM_NO_G1664B = 1; } for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(5000);
  const w0 = await page.evaluate(() => window.__CPM_CAREER.snapshot().week);
  /* una scena a tutto schermo finta tiene ferma la coda (giro 1308: riconosciuta dal velo nel DOM) */
  await page.evaluate(() => { const d = document.createElement('div'); d.setAttribute('data-cpm', 'gala51'); d.id = 'velo1664'; document.body.appendChild(d); window.__CPM_TOAST223 = []; });
  await page.evaluate(() => window.__CPM_CAREER.toast1664('VECCHIO1664 Vittoria 2–0 · voto 7,7', { prio: true })); await sleep(300);
  await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w + 2 }), w0); await sleep(600);
  await page.evaluate(() => window.__CPM_CAREER.toast1664('FRESCO1664 Pareggio 1–1 · voto 6,4', { prio: true })); await sleep(300);
  await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w + 3 }), w0); await sleep(600);
  await page.evaluate(() => { document.getElementById('velo1664').remove(); window.__CPM_CAREER.toast1664('SVEGLIA1664', {}); }); await sleep(12000);
  const visti = await page.evaluate(() => (window.__CPM_TOAST223 || []).slice());
  /* (3) «vuoi essere ceduto?» non si chiede in Primavera; da pro sì */
  const ces = await page.evaluate(() => { const e = WEEKLY_IMPULSES.find(x => x && x.id === 'wi_giornalista_mercato'); if (!e) return null;
    const b = { name: 'Sonda', season: 1, week: 20, age: 17, popularity: 30, matches: 12 };
    return { u18: !!e.cond({ ...b, proStatus: 'u18' }), pro: !!e.cond({ ...b, season: 3, proStatus: 'pro', proSeason: 2 }) }; });
  await page.close();
  return { w0, ces, vecchio: visti.some(t => /VECCHIO1664/.test(t)), fresco: visti.some(t => /FRESCO1664/.test(t)), visti, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) { console.log(`${n}: settimana ${x.w0} · vecchio di 3 settimane ${x.vecchio ? 'USCITO' : 'scartato'} · della settimana prima ${x.fresco ? 'uscito' : 'NON USCITO'} · a schermo ${JSON.stringify(x.visti)} · ceduto? ${JSON.stringify(x.ces)} · errori ${x.err.length}`); if (x.err.length) dif.push(`${n}: errori ${x.err[0]}`); if (!x.fresco) dif.push(`${n}: il risultato della settimana appena chiusa non esce (non giudicato)`); }
if (!V.ces || V.ces.u18 || !V.ces.pro) dif.push(`verde: «vuoi essere ceduto?» ${JSON.stringify(V.ces)} (atteso u18 no, pro sì)`);
if (!R.ces || !R.ces.u18) dif.push('rosso: la domanda in Primavera non torna, il guardiano non vede');
if (V.vecchio) dif.push('verde: il risultato di tre settimane prima esce come fosse l\'ultimo');
if (!R.vecchio) dif.push('rosso: il risultato vecchio non esce, il guardiano non vede');
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1664'); process.exit(1); }
console.log('✅ testi-1664 VERDE (e il rosso rifà il risultato vecchio)'); process.exit(0);
