#!/usr/bin/env node
/* [giro 2973 · PO-3200] Una visita sola della scena per tre elenchi (texture, ombre, maglie). Banco, corpi accesi, cinque scene di fila, due bracci insieme.
   A: a ogni richiesta l'elenco consegnato e' identico (stessi oggetti, stesso ordine) a quello di una visita completa fatta li' per li'.
   B: visite per richiesta: verde al massimo 0,6, rosso (__CPM_NO_G2973) 1. Almeno 15 richieste, se no «non giudicato» = rosso. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
const braccio = async rosso => { const { page } = await apriPartita780(b, srv.address().port, { name: 'Visita2973' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara: p => p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_CTRL2973 = 1; if (r) window.__CPM_NO_G2973 = 1; }, rosso) });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  for (const gi of [50, 14, 133, 79, 50]) { await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await sleep(3500); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); }).catch(() => {}); await sleep(5000); }
  const W = await page.evaluate(() => ({ ...window.__CPM_W2973 })); await page.close(); return { ...W, diversi: W.diversi | 0, q: +(W.visite / W.chieste).toFixed(2), pe }; };
const [V, R] = await Promise.all([braccio(0), braccio(1)]); await b.close(); srv.close();
const base = w => w.chieste >= 15 && w.prove >= 15 && !w.diversi && !w.pe.length, okV = base(V) && V.q <= 0.6, okR = base(R) && R.q === 1;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ visita-2973 verde' : '❌ visita-2973 ROSSO')); process.exit(okV && okR ? 0 : 1);
