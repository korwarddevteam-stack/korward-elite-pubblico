#!/usr/bin/env node
/* [bug carriera 30/12 · quinto giro, giocatore casuale] GUARDIANO: «TORNA AL MENU PRINCIPALE» NON PERDE L'ULTIMA SETTIMANA.
   L'autosalvataggio della carriera aspetta 600 ms; l'uscita al menu smonta CareerApp, che ne cancella il timer. Misurato: chi usciva
   50 o 200 ms dopo la fine di una settimana (partita giocata, gol, 27.000 €) riapriva con CONTINUA la settimana prima, da rigiocare.
   Ora l'uscita salva subito (src/18, onExitToMenu dell'Opzioni). Prova: carriera sintetica S6 sett. 30, tre settimane, poi pannello
   Opzioni aperto, una settimana con l'imbracatura e «Torna al menu principale» dopo 50 e dopo 200 ms; CONTINUA; stessa settimana,
   presenze e saldo di prima dell'uscita.
   Verde: le due uscite riportano lo stato di prima. Rosso (CPM_ROSSO=1 → __CPM_NO_GMENU): almeno un'uscita perde la settimana.
   Regole PROCESSO.md: si attendono eventi (pannello visibile, harness pronto), braccio e motivo stampati per ultimi. */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const SAVE = { phase: 'career', player: { name: 'Menu Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 6, week: 30, age: 27, ovr: 80, tutorialDone: true, position: 'Attaccante', popularity: 60, morale: 70, form: 72, fatigue: 10, coachTrust: 70,
  club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 1, wage: 30000, expiresAtSeason: 6 }, bankBalance: 900000,
  stats: { 'velocità': 80, tecnica: 80, fisico: 80, 'mentalità': 80, tiro: 80, passaggio: 80, dribbling: 80, posizionamento: 80 }, campDone: true } };
const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const browser = await chromium.launch(opts);
const esiti = [];
for (const GAP of [50, 200]) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_GMENU = 1; if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('cpm-v3', JSON.stringify(s)); } }, [SAVE, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const cont = async () => { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 60000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1200); };
  await cont();
  for (let i = 0; i < 3; i++) { await page.evaluate(() => { window.__CPM_CAREER.step(); window.__CPM_CAREER.dismiss(); }); await sleep(800); }
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400);
  await page.evaluate(() => document.querySelector('button[aria-label="Opzioni"]').click());
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /Torna al menu principale/.test(b.textContent || '') && b.getBoundingClientRect().width > 0), null, { timeout: 15000 });
  const a = await page.evaluate(async (G) => { window.__CPM_CAREER.step(); await new Promise(r => setTimeout(r, G)); const p = window.__CPM_CAREER.snapshot();
    const t = [...document.querySelectorAll('button')].find(b => /Torna al menu principale/.test(b.textContent || '') && b.getBoundingClientRect().width > 0); t && t.click();
    return { w: p.week, lived: !!p.weekLived, m: p.matches, bank: p.bankBalance, uscito: !!t }; }, GAP);
  await page.getByText('CONTINUA', { exact: false }).first().waitFor({ timeout: 30000 }).catch(() => {});
  await cont();
  const b = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { w: p.week, lived: !!p.weekLived, m: p.matches, bank: p.bankBalance }; });
  const ok = a.uscito && a.w === b.w && a.lived === b.lived && a.m === b.m && a.bank === b.bank;
  esiti.push({ GAP, ok, prima: a, dopo: b }); console.log(`  ${ok ? '✓' : '✗'} uscita dopo ${GAP} ms: prima ${JSON.stringify(a)} · dopo CONTINUA ${JSON.stringify(b)}`);
  await ctx.close();
}
await browser.close(); srv.close();
const verde = esiti.length === 2 && esiti.every(e => e.ok), perso = esiti.some(e => e.prima.uscito && !e.ok);
if (ROSSO) { console.log(perso ? 'menu-salva-3012 [rosso] ✅ — atteso: l\'uscita perde la settimana (comportamento di prima)' : 'menu-salva-3012 [rosso] ❌ — l\'uscita non perde niente nemmeno col rosso: la prova non guarda'); process.exit(perso ? 0 : 1); }
console.log(verde ? 'menu-salva-3012 [verde] ✅ — l\'uscita al menu salva l\'ultima settimana' : 'menu-salva-3012 [verde] ❌ — l\'uscita al menu perde la settimana'); process.exit(verde ? 0 : 1);
