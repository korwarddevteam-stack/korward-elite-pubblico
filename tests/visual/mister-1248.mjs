#!/usr/bin/env node
/* [giro 1248 · PO-1475] GUARDIANO «nelle finestre del mister risposte e uscita si toccano e si riconoscono».
   Censimento 1246: verifica trimestrale e «Il mister ti cerca» avevano risposte alte 31-38 px e l'uscita («Rimanda a dopo» / «Annulla»)
   scritta come testo grigio senza bordo. Apre le due finestre vere (apriVerifica421, misterCerca249) a 360x800 e 412x915 e pretende:
   ogni risposta alta almeno 44 px, l'uscita alta almeno 44 px e col bordo visibile.
   Verde: 4/4 finestre a posto. Rosso (--rosso, __CPM_NO_G1248): nessuna a posto. Uso: node mister-1248.mjs [--rosso] */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 8, age: 21, ovr: 70, tutorialDone: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 70, tecnica: 70, fisico: 70, 'mentalità': 70, tiro: 70, passaggio: 70, dribbling: 70, posizionamento: 70 }, form: 62, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const esiti = [];
for (const [w, h] of [[360, 800], [412, 915]]) for (const fin of ['verifica', 'mister']) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1248 = true; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 60000 }); await sleep(600);
  await page.evaluate(f => { const C = window.__CPM_CAREER; C.dismiss(); if (f === 'verifica') C.apriVerifica421(); else C.misterCerca249(); }, fin);
  const ok = await page.waitForFunction(() => !!document.querySelector('[data-cpm="uscita1248"]'), null, { timeout: 10000 }).then(() => true).catch(() => false);
  await sleep(700);
  const m = ok ? await page.evaluate(() => {
    const u = document.querySelector('[data-cpm="uscita1248"]'); const box = u.parentElement;
    const risp = [...box.querySelectorAll('button')].filter(x => x !== u && (x.innerText || '').trim().length > 8);
    const hs = risp.map(x => Math.round(x.getBoundingClientRect().height));
    const cs = getComputedStyle(u);
    return { risp: hs, minRisp: Math.min(...hs), uscitaH: Math.round(u.getBoundingClientRect().height), bordo: parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none', testo: u.innerText.trim() };
  }) : null;
  if (ok) await page.screenshot({ path: new URL(`./out/mister-1248-${ROSSO ? 'rosso' : 'verde'}-${fin}-${w}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 75 });
  const buona = !!m && m.risp.length >= 2 && m.minRisp >= 44 && m.uscitaH >= 44 && m.bordo;
  esiti.push({ ok, buona, err: err.length });
  console.log(`${fin} ${w}: ${ok ? 'aperta' : 'NON aperta'} · risposte ${m?.risp.join('/')} px · uscita «${m?.testo}» ${m?.uscitaH} px ${m?.bordo ? 'con bordo' : 'senza bordo'}${err.length ? ' · errori ' + err.length : ''}`);
  await ctx.close();
}
await b.close(); srv.close();
const aperte = esiti.filter(e => e.ok).length, buone = esiti.filter(e => e.buona).length, errori = esiti.reduce((a, e) => a + e.err, 0);
if (aperte < 4 || errori) { console.log(`NON GIUDICATO: finestre aperte ${aperte}/4, errori ${errori} — braccio ${ROSSO ? 'rosso' : 'verde'}`); process.exit(2); }
console.log(`${ROSSO ? 'ROSSO' : 'VERDE'} braccio: ${buone}/4 finestre a posto → ${ROSSO ? (buone === 0 ? 'OK (il rosso separa)' : 'FALLITO (il rosso non separa)') : (buone === 4 ? 'PASS' : 'FAIL')}`);
process.exit(ROSSO ? (buone === 0 ? 0 : 1) : (buone === 4 ? 0 : 1));
