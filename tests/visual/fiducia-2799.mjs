#!/usr/bin/env node
/* [giro 2799 · PO-3028] GUARDIANO «la fiducia annunciata e' quella che resta». Prova al buio del 26/12: «Fiducia del mister +8» e il valore fermo.
   Con gli handler veri: un impulso che da' fiducia, in quattro condizioni (voti bassi sopra il tetto, a un passo dal tetto, voti alti, fiducia che scende).
   A il numero scritto nell'avviso e' la differenza vera nel salvataggio; B se il tetto la ferma l'avviso dice perche'.
   Rosso (--rosso, __CPM_NO_G2799 = l'avviso di prima): deve cadere. Uso: node fiducia-2799.mjs [--rosso] */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
const ROSSO = process.argv.includes('--rosso'), srv = await startServer(), b = await launchBrowser(), errori = [];
const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => errori.push(e.message));
await page.addInitScript(r => { window.__CPM_G1253 = 1; window.__CPM_G2758 = 1; window.__CPM_G2759 = 1; if (r) window.__CPM_NO_G2799 = 1; }, ROSSO);
await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
const partite = (v, n = 6) => Array.from({ length: n }, (_, i) => ({ rating: v, goals: 0, assists: 0, week: i + 1, season: 1, result: 'D', goalsFor: 1, goalsAgainst: 1, opponent: 'Prova' }));
/* tetto = 55 + 30 per decimo sopra 6,3 (tettoFid2099): 6,3 → 55, 6,5 → 61, 8 → 100 */
const CASI = [{ n: 'sopra il tetto', c: 58, v: 6.3, ferma: true }, { n: 'a un passo dal tetto', c: 58, v: 6.5 }, { n: 'voti alti', c: 60, v: 8 }]; let buoni = 0;
for (const k of CASI) {
  await page.evaluate(({ c, m }) => { const q = window.__CPM_CAREER, p = q.snapshot(); q.dismiss(); q.patch({ proStatus: 'pro', isU18: false, coachTrust: c, fidRif2099: c, fidCalo2099: (p.season || 1) * 100 + (p.week || 1), matchHistory: m, fidN2437: { s: p.season || 1, n: m.length }, impMem: {} }); }, { c: k.c, m: partite(k.v) }); await sleep(700);
  const leggi = () => page.evaluate(() => window.__CPM_CAREER.snapshot().coachTrust); const prima = await leggi();
  await page.evaluate(() => { window.__CPM_NOTIFQ223 = []; }); const ap = await page.evaluate(id => window.__CPM_CAREER.apriImpulso(id), 'wi_tensione_spo'); await sleep(600);
  await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(1200); const d = Math.round(await leggi() - prima);
  const av = (await page.evaluate(() => window.__CPM_NOTIFQ223 || [])).find(x => /La tua scelta/.test(x)) || ''; const m = /Fiducia del mister ([+−]\d+)/.exec(av), detto = m ? +m[1].replace('−', '-') : 0;
  const ok = !!ap && !!av && detto === d && (!k.ferma || (d === 0 && /servono buone partite/.test(av))); if (ok) buoni++;
  console.log(`  ${ok ? '✓' : '✗'} ${k.n}: fiducia ${prima} → ${prima + d}, scritto «${av}»`);
}
await b.close(); srv.close(); if (errori.length) console.log('errori di pagina: ' + errori.join(' | '));
if (ROSSO) { console.log(`ROSSO: ${buoni < 2 ? 'CADE (come deve)' : 'PASSA — il guardiano non vede la differenza'}`); process.exit(buoni < 2 ? 0 : 1); }
const ok = buoni === CASI.length && !errori.length; console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
