#!/usr/bin/env node
/* [giro 1668] GUARDIANO testi-1668 — avvisi della Nazionale fuori tempo (carriera di 4 stagioni, Italia, Mondiale fino alla finale):
   (A) «Mondiale: partita 1/3 · ✅. Punti: 3/9» usciva DOPO la finale (sette gare nella stessa settimana): un avviso con chiave
       sostituisce quelli della stessa chiave ancora in coda → dei tre accodati esce solo l'ultimo;
   (B) «Estate: sei convocato per la Coppa delle Nazioni! … 3 partite» usciva alla 1ª settimana della stagione dopo, a Coppa giocata:
       un avviso trattenuto (iv247) della 39 non passa alla stagione nuova.
   Gancio di sola sonda __CPM_CAREER.toast1664 (avviso con opzioni) e toast1666 (avviso trattenuto). Rosso window.__CPM_NO_G1668:
   escono tutti e tre e l'avviso d'estate esce alla 1ª settimana. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1668 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(5000);
  const p0 = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, w: p.week }; });
  const velo = () => page.evaluate(() => { const d = document.createElement('div'); d.setAttribute('data-cpm', 'gala51'); d.id = 'velo1668'; document.body.appendChild(d); window.__CPM_TOAST223 = []; });
  const sveglia = async () => { await page.evaluate(() => { document.getElementById('velo1668').remove(); window.__CPM_CAREER.toast1664('SVEGLIA1668', {}); }); await sleep(12000); return page.evaluate(() => (window.__CPM_TOAST223 || []).slice()); };
  /* (A) */
  await velo(); await page.evaluate(() => { const C = window.__CPM_CAREER; C.toast1664('UNO1668 Mondiale: partita 1/3 · ✅. Punti: 3/9', { chiave: 'em1668' }); C.toast1664('DUE1668 Mondiale: qualificato agli Ottavi!', { chiave: 'em1668' }); C.toast1664('TRE1668 Mondiale: eliminato · Finale.', { chiave: 'em1668' }); });
  const a = await sveglia();
  /* (B) */
  await page.evaluate(() => window.__CPM_CAREER.patch({ week: 39 })); await sleep(700); await velo();
  await page.evaluate(() => window.__CPM_CAREER.toast1666('ESTATE1668 Estate: sei convocato per la Coppa delle Nazioni! 3 partite'));
  await page.evaluate((s) => window.__CPM_CAREER.patch({ season: s + 1, week: 1 }), p0.s); await sleep(700);
  const b = await sveglia();
  await page.close();
  const has = (v, k) => v.some(t => t.includes(k));
  return { uno: has(a, 'UNO1668'), due: has(a, 'DUE1668'), tre: has(a, 'TRE1668'), estate: has(b, 'ESTATE1668'), sv: has(b, 'SVEGLIA1668'), err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) {
  console.log(`${n}: chiave em1668 → 1ª ${x.uno ? 'USCITA' : 'sostituita'} · 2ª ${x.due ? 'USCITA' : 'sostituita'} · ultima ${x.tre ? 'uscita' : 'NON USCITA'} · avviso della 39 alla 1ª della stagione dopo ${x.estate ? 'USCITO' : 'scartato'} · errori ${x.err.length}`);
  if (!x.tre || !x.sv) dif.push(`${n}: l'ultimo avviso non esce (non giudicato)`);
  if (x.err.length) dif.push(`${n}: errori ${x.err[0]}`);
}
if (V.uno || V.due) dif.push('verde: un avviso vecchio della stessa gara di torneo esce dopo quello nuovo');
if (V.estate) dif.push('verde: un avviso dell\'estate passa alla stagione nuova');
if (!R.uno || !R.estate) dif.push('rosso: gli avvisi vecchi non escono, il guardiano non vede');
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1668'); process.exit(1); }
console.log('✅ testi-1668 VERDE (e il rosso rifà gli avvisi fuori tempo)'); process.exit(0);
