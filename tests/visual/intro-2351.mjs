/* [giro 2351 · PO-2578] GUARDIANO: il filmato d'avvio (la prima cosa che vede chi installa il gioco), corpi accesi, orologio a passi, 22 s.
   A) dopo il gol il protagonista esulta: mai fermo piu' di 1,5 s (prima una statua in affondo per oltre 5 s);
   B) il portiere, specchiato, non ha scatti: nessuna mano e nessun piede oltre 10 cm in un fotogramma rispetto al bacino (prima 26-30 cm al tuffo).
   Rosso: __CPM_NO_G2351. */
import { apri } from './braccia-passi-1610.mjs'; import { conta, leggi } from './fluidita-2224.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let ok = true;
await Promise.all([false, true].map(async rosso => { let R, err = ''; try { await apri(b, srv.address().port, 'intro', { sec: 22, conta, eti: 'g2351' + (rosso ? 'r' : 'v'), flag: rosso ? ['__CPM_NO_G2351'] : [], pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { R = await p.evaluate(() => window.__W24); return k(); }; } }); } catch (e) { err = String(e).slice(0, 160); }
  const L = leggi(R && R.L || {}), er = L.find(r => /#0$/.test(r.n)), gk = L.find(r => /#1$/.test(r.n)); if (!er || !gk || R.L[er.n].length < 500) { ok = false; console.log(`NO  ${rosso ? 'rosso' : 'verde'}: non giudicato ${err}`); return; }
  const sc = Math.max(0, ...gk.sc.map(q => q[1])), A = er.statua <= 1.5, B = sc <= 0.1, q = rosso ? er.statua >= 4 && sc >= 0.2 : A && B; if (!q) ok = false;
  console.log(`${q ? 'ok ' : 'NO '} ${rosso ? 'rosso' : 'verde'}: protagonista fermo al massimo ${er.statua} s (<= 1,5) · portiere, scatto piu' grande ${(sc * 100).toFixed(0)} cm (<= 10)`); }));
await b.close(); console.log(ok ? '✅ intro-2351' : '❌ intro-2351'); process.exit(ok ? 0 : 1);
