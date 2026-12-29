#!/usr/bin/env node
/* [7.999.23] GUARDIANO — IL FILTRANTE INTERCETTATO NON TORNA INDIETRO (collaudo PO, SIT #25 «Filtrante per il centravanti!»,
   esito intercetto: «codice 014 palla flipper», «codice 012 verticalizzazione all'indietro»). Misurato: il taglio avveniva dopo
   2-4 u (appena il 25% della linea) e poi l'assestamento riportava il pallone verso x<=10, ~9 u all'indietro. Ora il taglio e'
   fra il 45% e l'85% della linea e il pallone si assesta dove l'ha fermato l'intercettore. Due filtranti intercettati e due in fuorigioco (stesso scivolamento
   misurato, 8 u), forzati a corpi 3D spenti: verde se in nessuno il pallone arretra di piu' di 3 u dal punto piu' avanzato raggiunto e se avanza di almeno 6 u
   prima del taglio. CPM_ROSSO=1 → __CPM_NO_FILTR23: deve tornare l'arretramento.
   [7.999.97 PO-178] Dalla 7.999.92 l'intercettore RIPARTE col pallone verso la nostra porta (voluto, guardiano daievai-92): misurato
   6-9 u di «arretramento» che sono la sua conduzione, non lo scivolamento del 7.999.23. Questo guardiano isola il taglio spegnendo
   la ripartenza (__CPM_NO_DAIEVAI92) in entrambi i bracci: verde 0 u, rosso col solo __CPM_NO_FILTR23.
   [giro 1051, PO-1254] «avanza di almeno 6 u» non era la regola guardata: il taglio sta fra il 45% e l'85% della linea
   passatore-ricevente, e la linea e' lunga 11 u o piu' (sul runner lento 12 u: 45% = 5,4 u, rosso falso). Ora si giudica la
   FRAZIONE della linea dal testimone __CPM_INT1051 (verde >= 45%, il rosso deve scendere sotto), che non dipende dalla macchina.
   Il pallone deve comunque partire (almeno 2 u avanti).
   [giro 2529, PO-2756] Dal giro 1263 il raccoglitore dopo l'intercetto CONDUCE il pallone verso la nostra porta (voluto, guardiano del
   1263): misurato 7,4-7,6 u di «arretramento» anche sulla base senza il giro 2430, e 0-0,7 u spegnendo la sola conduzione. Come per la
   ripartenza del 7.999.92, entrambi i bracci la spengono (__CPM_NO_G1263). */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const E = []; page.on('pageerror', e => E.push(e.message));
await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; window.__CPM_FILTR23 = null; if (r) window.__CPM_NO_FILTR23 = 1; window.__CPM_NO_DAIEVAI92 = 1; window.__CPM_NO_G1263 = 1; window.__CPM_INT1051 = []; }, ROSSO);
await openMatch(page, port, { skipLoadAll: true, name: 'Filtr23' }); await sleep(3000);
const runs = [];
for (const kind of ['intercepted', 'intercepted', 'offside', 'offside']) {
  await page.waitForFunction(() => { try { const a = window.__CPM_ARC; return !a || (!a.pa && !(a.arc && a.arc.length)); } catch (e) { return true; } }, { timeout: 6000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(25, true)); await sleep(800);
  /* [giro 3761] si sceglie a pallone fermo sulla scena: sul runner lento 0,8 s non bastavano e il pallone partiva da dove l'aveva lasciato la pagina (x 88,9 invece di 69: «arretra di 18 u») */
  { let a = null, n = 0; for (let i = 0; i < 80 && n < 3; i++) { const c = await page.evaluate(() => { const b = window.__CPM_STATE().ball; return [b.x, b.y]; }); n = a && Math.hypot(c[0] - a[0], c[1] - a[1]) < 0.3 ? n + 1 : 0; a = c; await sleep(150); } }
  const n0 = await page.evaluate(() => (window.__CPM_INT1051 || []).length);
  const x0 = await page.evaluate(() => window.__CPM_STATE().ball.x);
  await page.evaluate(kind => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = kind; window.__CPM_RESOLVE(0); }, kind);
  const xs = [x0]; const dbg = []; const t0 = await page.evaluate(() => window.__CPM_SCENET || 0); for (let i = 0; i < 250; i++) { if (i >= 32 && await page.evaluate(t => (window.__CPM_SCENET || 0) - t > 3, t0)) break; await sleep(120); const s = await page.evaluate(() => { const s = window.__CPM_STATE(); return { x: s.ball.x, y: s.ball.y, own: s.ball.owner ?? s.owner ?? null, f: window.__CPM_FILTR23 }; }); xs.push(s.x); dbg.push([+s.x.toFixed(1), s.f]); } if (process.env.DBG) console.log(JSON.stringify(dbg));
  const mx = Math.max(...xs), last = xs[xs.length - 1];
  const taglio = await page.evaluate(n0 => (window.__CPM_INT1051 || []).slice(n0).pop() || null, n0);
  runs.push({ kind, x0: +x0.toFixed(1), avanti: +(mx - x0).toFixed(1), indietro: +(mx - last).toFixed(1), u: taglio ? taglio.u : null, L: taglio ? taglio.L : null });
  await sleep(2500);
}
await b.close(); srv.close();
console.log(JSON.stringify(runs), 'errori pagina', E.length);
const peggio = Math.max(...runs.map(r => r.indietro)), corto = Math.min(...runs.map(r => r.avanti));
const uMin = Math.min(...runs.map(r => r.u == null ? -1 : r.u)), U_MIN = 0.45;
if (ROSSO) { const ok = peggio > 3 || (uMin >= 0 && uMin < U_MIN);/* il rosso deve far bocciare il verde: arretramento o taglio corto */ console.log(ok ? `✅ ROSSO come atteso: senza il 7.999.23 il pallone arretra di ${peggio} u e il taglio cade al ${Math.round(uMin * 100)}% della linea` : `❌ il rosso non riproduce (arretra ${peggio} u, taglio piu' corto ${Math.round(uMin * 100)}%)`); process.exit(ok ? 0 : 1); }
const fails = []; if (peggio > 3) fails.push(`il pallone arretra di ${peggio} u dopo l'intercetto`); if (uMin < 0) fails.push('taglio non misurato (testimone __CPM_INT1051 vuoto)'); else if (uMin < U_MIN) fails.push(`taglio troppo presto: al ${Math.round(uMin * 100)}% della linea`); if (corto < 2) fails.push(`il pallone non parte: avanza solo ${corto} u`); if (E.length) fails.push('errori di pagina: ' + E[0]);
console.log(fails.length ? '❌ FAIL filtrante-intercetto\n  ' + fails.join('\n  ') : '✅ PASS filtrante-intercetto'); process.exit(fails.length ? 1 : 0);
