#!/usr/bin/env node
/* [giro 1839 · PO-2066] GUARDIANO: LA PARTITA FINITA NON LASCIA I SUOI COSTRUTTORI ALLA PROSSIMA. I guardalinee e i bambini di una partita si costruiscono con funzioni messe su
   window: se restano dopo lo smontaggio, la partita dopo chiama quelle vecchie, crea corpi doppi coi materiali vecchi e tiene in memoria tutta la scena finita (memoria-938, lento,
   misura la memoria su tre partite). Qui: partita vera coi corpi, i due guardalinee ci sono e il costruttore e' armato; poi si smonta il gioco e su window non resta nulla.
   Rosso FL=__CPM_NO_G1839. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const FLAG = (process.env.FL || '').split(',').filter(Boolean), srv = await startServer(), b = await launchBrowser();
const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; f.forEach(k => { window[k] = 1; }); let R; Object.defineProperty(window, 'ReactDOM', { configurable: true, get() { return R; }, set(v) { R = v; const iv = setInterval(() => { if (!v.createRoot || v.__p1839) return; v.__p1839 = 1; clearInterval(iv);
  const c = v.createRoot; v.createRoot = function () { const r = c.apply(this, arguments); (window.RADICI1839 = window.RADICI1839 || []).push(r); return r; }; }, 0); } }); }, FLAG);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Memoria' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
const pronti = await page.waitForFunction(() => window.__CPM_HYPER_ASSISTANTS && window.__CPM_HYPER_ASSISTANTS.avatars === 2, null, { timeout: 120000 }).then(() => true, () => false);
const leggi = () => page.evaluate(() => ['ASSISTANT_BUILDER', 'ASSISTANT_LIST', 'MASCOT_BUILDER', 'MASCOT_LIST'].filter(k => window['__CPM_HYPER_' + k]));
const prima = await leggi(), radici = await page.evaluate(() => { const L = window.RADICI1839 || []; L.forEach(r => r.unmount()); return L.length; }); await sleep(4000); const dopo = await leggi();
await b.close(); srv.close();
console.log(`[guardalinee-1839] braccio ${FLAG.length ? 'ROSSO' : 'verde'} · durante: ${prima.join(', ') || 'nulla'} · dopo lo smontaggio: ${dopo.join(', ') || 'nulla'}`);
if (!pronti || !radici || prima.length < 2) { console.log('NON GIUDICATO = rosso: guardalinee o smontaggio non visti'); process.exit(1); }
if (dopo.length) { console.log('ROSSO: la partita finita resta agganciata alla prossima'); process.exit(1); }
console.log('VERDE');
