#!/usr/bin/env node
/* [giro 3149 · PO-3376, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!»] LA VACANZA E GLI AMICI. Si montano le scene vere (vacanza da solo con
   gli amici, vacanza col padre, preparazione, matrimonio, trainer al secondo livello) e si leggono i volti che chiedono:
     A  ognuno sta nella lista che la Home prepara (persone3013);
     B  a inizio stagione i compagni della vacanza passano davanti alla rosa (primi cinque).
   ROSSO (__CPM_NO_G3149): almeno quattro volti fuori lista. Uscita 0 = verde; una scena senza volti = non giudicato. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
import fs from 'node:fs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8')).player;
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
async function braccio(rosso) {
  const c = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), g = await c.newPage(); await installCdnRoutes(c);
  await g.addInitScript(r => Object.assign(window, { __CPM_GLB: true, __CPM_SCENE2569: 1 }, r ? { __CPM_NO_G3149: 1 } : {}), rosso);
  await g.goto(url, { waitUntil: 'load', timeout: 120000 }); await g.waitForFunction(() => typeof persone3013 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  const r = await g.evaluate(async P0 => { await voltiPronti225(8000, false); const N = x => { const f = typeof x === 'object' ? x : aspettoFigurina225(x); return f && f.n != null ? f.n + '' : null; }, V = [], F = window.figurina240;
    window.figurina240 = function (av, k) { const f = F.apply(this, arguments); if (f && f.n != null) V.push([k, f.n + '']); return f; };
    const base = { ...P0, week: 1 }, padre = { famiglia: { padre: { nome: 'Sergio Ferrante' } } }, casi = [['amici', 'estate', 'vacanza', base, 3], ['padre', 'estate', 'vacanza', { ...base, ...padre }, 2], ['preparazione', 'estate', 'preparazione', base, 2],
      ['matrimonio', 'vita', 'matrimonio', { ...base, ...padre, week: 20, life: { stage: 'sposato', name: 'Elena', since: { s: 1 } } }, 5], ['trainer', 'staff', 'trainer1', { ...base, perkTrainer: true, perkTrainerLv: 1 }, 3, 2]], out = [];
    for (const [nome, fam, k, p, quanti, liv] of casi) { const Q = persone3013(p), S = new Set(Q.primi.concat(Q.poi).map(N)), n0 = V.length, e = document.createElement('div'), t0 = performance.now(); e.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99'; document.body.appendChild(e); const R = ReactDOM.createRoot(e);
      R.render(React.createElement(window.__CPM_P2569.Scelta, { sc: { fam, k, variante: 0, tipo: k.replace(/\d+$/, ''), liv: liv || 1 }, player: p, onFine: () => {} }));
      while (new Set(V.slice(n0).map(x => x[1])).size < quanti && performance.now() - t0 < 45000) await new Promise(k => setTimeout(k, 50)); const visti = [...new Map(V.slice(n0)).entries()]; R.unmount(); e.remove();
      out.push({ nome, visti: visti.map(x => x[0]), fuori: visti.filter(x => !S.has(x[1])).map(x => x[0]), basta: visti.length >= quanti }); }
    const amici = (P0.teammates || []).slice(0, 2).map(t => N(t.name)), testa = persone3013(base).poi.slice(0, 5).map(N); window.figurina240 = F; return { out, B: amici.length === 2 && amici.every(n => testa.includes(n)) }; }, SAVE);
  await c.close(); for (const x of r.out) console.log(`  ${rosso ? 'rosso' : 'verde'} ${x.nome}: ${x.visti.join(', ')} · fuori lista: ${x.fuori.join(', ') || 'nessuno'}${x.basta ? '' : ' (POCHI VOLTI)'}`); return r; }
let v, r; try { [v, r] = await Promise.all([braccio(false), braccio(true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (!v || !r || [...v.out, ...r.out].some(x => !x.basta)) { console.log('❌ volti-estate-3149: NON GIUDICATO'); process.exit(1); }
const A = v.out.every(x => !x.fuori.length), R = new Set(r.out.flatMap(x => x.fuori)).size >= 4 && !r.B, ok = A && v.B && R;
console.log(`${ok ? '✅' : '❌'} volti-estate-3149: A ${A} · B ${v.B} · rosso ${R}`); process.exit(ok ? 0 : 1);
