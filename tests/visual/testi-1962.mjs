#!/usr/bin/env node
/* [giro 1962 · PO-2189] GUARDIANO testi-1962 — la scheda dell'offerta promette la durata che il contratto ha dopo la firma.
   Carriera vera (fixtures/italia-s5-1868.json). A meta' stagione (sett. 22) un'offerta di 3 anni firmata col tasto ACCETTA diventa un
   contratto di 4 stagioni (decisione PO giro 159: la stagione in corso in piu'): la scheda diceva «3 st.». In finestra estiva (sett. 3)
   la durata resta 3. Il guardiano legge la riga «Durata» della scheda, firma, e confronta col contratto e con la riga Durata del Profilo.
   Rosso window.__CPM_NO_G1962. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
let IT = JSON.parse(fs.readFileSync(new URL('./fixtures/italia-s5-1868.json', import.meta.url))); IT = IT.player || IT;
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function caso(week, rosso) {
  const P = { ...IT, week, weekLived: false, contract: { duration: 2, wage: 20000, expiresAtSeason: (IT.season || 1) + 1 }, injured: false };
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1962 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [P, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  await page.evaluate(() => { const C = window.__CPM_CAREER; const p = C.snapshot(); const c = CLUBS.filter(x => x.lg === p.club.lg && x.id !== p.club.id).sort((a, b) => b.p - a.p)[1];
    C.setOffer({ club: c, type: 'trasferimento definitivo', minutaggio: 70, moralBonus: 5, growthBonus: 5, prestigeRatio: 1, wage: 40000, duration: 3 }); });
  await sleep(1500);
  const scheda = await page.evaluate(() => { const t = document.body.innerText; const m = t.match(/Durata\s*\n\s*([0-9–-]+ st\.)\s*\n?\s*(?:→\s*\n?\s*)?([0-9]+) st\./); return m ? +m[2] : null; });
  const clic = await page.evaluate(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); const b = az && [...az.querySelectorAll('button')].find(x => /^\s*accetta/i.test(x.innerText)); if (b) { b.click(); return 'tasto'; } return 'nessun tasto'; });
  await sleep(2500); for (let k = 0; k < 4; k++) { await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300); }
  const dopo = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { wage: p.contract && p.contract.wage, dur: p.contract && p.contract.duration, scad: p.contract && p.contract.expiresAtSeason, club: p.club && p.club.n }; });
  await page.close(); return { week, scheda, clic, ...dopo, err };
}
const dif = [];
for (const w of [22, 3]) { const V = await caso(w, false), R = await caso(w, true);
  console.log('sett.', w, '\n  verde', JSON.stringify(V), '\n  rosso', JSON.stringify(R));
  if (V.clic !== 'tasto') dif.push(`sett. ${w}: tasto ACCETTA non trovato`);
  if (V.scheda == null || V.scheda !== V.dur) dif.push(`sett. ${w}: la scheda dice ${V.scheda} st., il contratto firmato ${V.dur}`);
  if (V.wage !== 40000) dif.push(`sett. ${w}: stipendio firmato ${V.wage}, la scheda 40000`);
  if (w === 22 && R.scheda === R.dur) dif.push('rosso: il guardiano non vede');
  if (V.err.length) dif.push('errori di pagina: ' + V.err[0]); }
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1962:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1962 (la durata della scheda e\' quella del contratto firmato, a meta\' stagione e in finestra estiva)'); process.exit(0);
