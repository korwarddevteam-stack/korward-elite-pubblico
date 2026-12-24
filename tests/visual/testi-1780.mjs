#!/usr/bin/env node
/* [giro 1780] GUARDIANO testi-1780 — l'uscita della Nazionale da Europeo/Mondiale ha la sua riga nel diario (prima solo un avviso).
   Sul gestore vero (__CPM_CAREER.simEM713, gara simulata): (A) ultima gara del girone con 0 punti → se fuori, riga «fuori ai gironi»
   coi punti; (B) un turno KO → se perso, riga «fuori agli ottavi / ai quarti / in semifinale» o «finale persa». Si provano piu'
   stagioni finche' l'uscita accade (vittorie = non giudicate). Rosso window.__CPM_NO_G1780: nessuna riga. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1780 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1500);
  const out = { gir: null, ko: null, prove: 0 };
  const opp = ['Spagna', 'Francia', 'Germania', 'Inghilterra', 'Portogallo', 'Olanda', 'Belgio', 'Croazia'];
  for (let k = 0; k < 8 && (!out.gir || !out.ko); k++) {
    const gir = !out.gir && (k % 2 === 0 || out.ko);
    const em = gir ? { type: 'Europeo', season: 5 + k, active: true, phase: 'group', groupOpponents: [opp[k], opp[(k + 1) % 8], opp[(k + 2) % 8]], groupMatchIdx: 2, groupPts: 0, groupMatches: [{ opp: opp[k], won: false, drew: false, homeScore: 0, awayScore: 3 }, { opp: opp[(k + 1) % 8], won: false, drew: false, homeScore: 0, awayScore: 2 }], qualDone: true, qualQualified: true }
      : { type: 'Mondiale', season: 5 + k, active: true, phase: 'ko', koPhase: ['r16', 'quarti', 'semi', 'final'][k % 4], koOpponent: opp[k], koResults: [], groupOpponents: ['Svezia', 'Polonia', 'Danimarca'], groupMatchIdx: 3, groupPts: 7, qualDone: true, qualQualified: true };
    await page.evaluate(([em, s]) => window.__CPM_CAREER.patch({ season: s, week: 39, injured: false, injuryWeeks: 0, ovr: 55, diary: [], euroMondiale: em }), [em, 5 + k]); await sleep(700);
    await page.evaluate(() => window.__CPM_CAREER.simEM713()); await sleep(2500); try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {} await sleep(600);
    const r = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const e = p.euroMondiale || {}; return { el: !!e.eliminated, d: (p.diary || []).filter(x => x.type === 'euro_mondiale_out').map(x => x.headline + ' · ' + x.body) }; });
    out.prove++;
    if (r.el) { if (gir) out.gir = r; else out.ko = r; }
  }
  await page.close(); return { ...out, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) {
  console.log(`${n} (${x.prove} prove): girone ${x.gir ? (x.gir.d[0] || 'NESSUNA RIGA') : 'non uscita'} | KO ${x.ko ? (x.ko.d[0] || 'NESSUNA RIGA') : 'non uscita'} · errori ${x.err.length}`);
  if (!x.gir || !x.ko) dif.push(`${n}: un'uscita non e' accaduta (non giudicato)`);
  if (x.err.length) dif.push(`${n}: errori ${x.err[0]}`);
}
if (V.gir && !(V.gir.d[0] || '').match(/fuori ai gironi.*punti/)) dif.push('verde: nessuna riga «fuori ai gironi» coi punti');
if (V.ko && !(V.ko.d[0] || '').match(/fuori (agli ottavi|ai quarti|in semifinale)|finale persa/)) dif.push('verde: nessuna riga di uscita nel KO');
if ((R.gir && R.gir.d.length) || (R.ko && R.ko.d.length)) dif.push('rosso: la riga c\'e\' anche col codice di prima, il guardiano non vede');
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1780'); process.exit(1); }
console.log('✅ testi-1780 VERDE (e il rosso lascia il diario muto)'); process.exit(0);
