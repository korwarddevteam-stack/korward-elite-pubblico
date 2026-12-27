#!/usr/bin/env node
/* [giro 1249 · PO-1476] GUARDIANO «l'avviso sta sopra la barra in basso, non sopra la striscia Sostieni/Idee».
   Censimento 1246: il toast stava a 96 px dal fondo, ma la barra di navigazione con la striscia «Sostieni il progetto / Idee e feedback»
   e' piu' alta: ~20 avvisi a stagione si posavano sopra quei due tasti. Apre la Home a 360x800 e 412x915, testo normale e +30%, fa
   nascere un avviso (notify247) e misura i rettangoli: avviso e barra (.cpm-nav-bar) non devono sovrapporsi.
   Verde: 4/4 senza sovrapposizione. Rosso (--rosso, __CPM_NO_G1249): almeno una sovrapposizione. Uso: node avviso-1249.mjs [--rosso] */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 8, weekLived: true, age: 21, ovr: 70, tutorialDone: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 70, tecnica: 70, fisico: 70, 'mentalità': 70, tiro: 70, passaggio: 70, dribbling: 70, posizionamento: 70 }, form: 62, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const esiti = [];
for (const [nome, w, h, t] of [['360n', 360, 800, '0'], ['360g', 360, 800, '30'], ['412n', 412, 915, '0'], ['412g', 412, 915, '30']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, t, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G1937 = 1; window.__CPM_NO_G1200D = 1;/* [giro 3068] ora nella fascia bassa c'e' sempre il tasto principale della Home e l'avviso saliva: anche quella regola ha il suo giro *//* [giro 1937] qui si misura il posto in basso: lo spostamento in alto ha il suo guardiano (avviso-1937) */ if (r) window.__CPM_NO_G1249 = true; localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', t); }, [SAVE, t, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 60000 }); await sleep(600);
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); window.scrollTo(0, 0); });
  await sleep(500);
  /* niente Gioca/Simula nella fascia bassa: altrimenti l'avviso sale in alto (giro 1200d) e non misura niente */
  await page.evaluate(() => window.__CPM_CAREER.notify247('📩 Avviso di prova del giro 1249: una riga che dice cosa e\' successo'));
  const ok = await page.waitForFunction(() => !!document.querySelector('[data-cpm="toast23"]'), null, { timeout: 8000 }).then(() => true).catch(() => false);
  await sleep(600);
  const m = ok ? await page.evaluate(() => {
    const ts = document.querySelector('[data-cpm="toast23"]').getBoundingClientRect(), nb = document.querySelector('.cpm-nav-bar')?.getBoundingClientRect();
    const alto = ts.top < innerHeight / 2;
    return { alto, tBot: Math.round(ts.bottom), navTop: nb ? Math.round(nb.top) : null, sovra: nb ? Math.max(0, Math.round(ts.bottom - nb.top)) : null };
  }) : null;
  if (ok) await page.screenshot({ path: new URL(`./out/avviso-1249-${ROSSO ? 'rosso' : 'verde'}-${nome}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 75 });
  const giudicato = !!m && !m.alto && m.navTop != null;
  esiti.push({ ok, giudicato, pulito: giudicato && m.sovra === 0, err: err.length });
  console.log(`${nome}: avviso ${ok ? 'apparso' : 'NON apparso'}${m ? (m.alto ? ' · in ALTO (non giudicabile)' : ` · fondo avviso ${m.tBot} · cima barra ${m.navTop} · sovrapposti ${m.sovra} px`) : ''}${err.length ? ' · errori ' + err.length : ''}`);
  await ctx.close();
}
await b.close(); srv.close();
const giud = esiti.filter(e => e.giudicato).length, puliti = esiti.filter(e => e.pulito).length, errori = esiti.reduce((a, e) => a + e.err, 0);
if (giud < 4 || errori) { console.log(`NON GIUDICATO: misure valide ${giud}/4, errori ${errori} — braccio ${ROSSO ? 'rosso' : 'verde'}`); process.exit(2); }
console.log(`${ROSSO ? 'ROSSO' : 'VERDE'} braccio: ${puliti}/4 senza sovrapposizione → ${ROSSO ? (puliti < 4 ? 'OK (il rosso separa)' : 'FALLITO (il rosso non separa)') : (puliti === 4 ? 'PASS' : 'FAIL')}`);
process.exit(ROSSO ? (puliti < 4 ? 0 : 1) : (puliti === 4 ? 0 : 1));
