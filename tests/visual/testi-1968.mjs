#!/usr/bin/env node
/* [giro 1968 · PO-2195 · scelta PO 24/12 «Seme col giocatore, carriere nuove»] GUARDIANO testi-1968 — gli infortuni delle partite
   simulate (simInjuryRoll) avevano il seme di club + stagione + settimana: due carriere NUOVE nello stesso club si facevano male nelle
   stesse settimane (misurato: Bellini e Kostic alle Zebre, S.2 sett. 13, stessa contusione). Ora una carriera nuova (CreateScreen scrive
   seme1968:1) mescola nel seme il nome del giocatore; un salvataggio senza il campo resta identico a prima.
   (A) seme1968: su 400 semi con fatica alta due nomi diversi danno esiti diversi su almeno 30 semi (circa 1 su 16 si infortuna).
   (B) senza il campo: i due nomi danno lo stesso esito su tutti i semi (= regola di prima).
   (C) il campo sopravvive al caricamento del salvataggio · (D) CreateScreen lo scrive nel giocatore nuovo (lettura del sorgente).
   Rosso window.__CPM_NO_G1968: A diventa uguale a B. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
let P = JSON.parse(fs.readFileSync(new URL('./fixtures/prestito-1923.json', import.meta.url))); P = P.player || P;
const src = fs.readFileSync(new URL('../../src/17-menu-creazione-pannelli.jsx', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const Q = { ...P, seme1968: 1, injured: false, loan: null };
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([Q, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1968 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: Q })); }, [Q, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  const r = await page.evaluate(() => { const C = window.__CPM_CAREER; const p = C.snapshot(); const k = o => JSON.stringify([o.injuryType || '', o.injuryWeeks || 0]);
    const conta = (extra) => { let div = 0, inj = 0; for (let s = 1; s <= 400; s++) { const a = C.simInjuryRoll({ ...p, ...extra, name: 'Marco Bellini', fatigue: 90 }, s * 7919, 1);
      const b = C.simInjuryRoll({ ...p, ...extra, name: 'Ivan Kostic', fatigue: 90 }, s * 7919, 1); if (k(a) !== k(b)) div++; if (a.injuryType || b.injuryType) inj++; } return { div, inj }; };
    return { campo: p.seme1968, A: conta({ seme1968: 1 }), B: conta({ seme1968: undefined }) }; });
  await page.close(); return r;
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const fail = [];
if (!(V.A.div >= 30)) fail.push(`A: nomi diversi, esiti diversi ${V.A.div}/400 (infortuni ${V.A.inj})`);
if (V.B.div !== 0) fail.push(`B: senza il campo ${V.B.div} esiti diversi (deve essere 0)`);
if (V.campo !== 1) fail.push(`C: seme1968 dopo il caricamento = ${V.campo}`);
if (!/const newPlayerBase=\{[^\n]*seme1968:1,/.test(src)) fail.push('D: CreateScreen non scrive seme1968:1');
const rossoVede = R.A.div === 0;
console.log(rossoVede ? 'braccio rosso: rileva (esiti uguali come prima)' : `braccio rosso: NON rileva (${R.A.div})`);
await br.close(); srv.close();
if (fail.length || !rossoVede) { console.log('❌ testi-1968 ROSSO\n' + fail.join('\n')); process.exit(1); }
console.log('✅ testi-1968 VERDE'); process.exit(0);
