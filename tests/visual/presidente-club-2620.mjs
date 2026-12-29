/* [giro 2620 · PO-2847 «migliora tutti i dettagli 3D»] OGNI CLUB HA IL SUO PRESIDENTE.
   La chiave della figurina del presidente era «presidente-[object Object]» per ogni club (il club e' un oggetto): alla firma del contratto e nella scheda di
   fine stagione c'era sempre lo stesso viso.
   COME MISURA: monta la firma con due club e legge quale figurina veste il corpo del presidente; conta i ritratti usati da tutti i club; nessuna chiave «presidente-»
   scritta a mano fuori da chiavePres2620.
   VERDE  due club, due visi; i club si dividono su almeno 4 ritratti; prima squadra e Primavera stesso viso.   ROSSO (__CPM_NO_G2620) un viso solo.
   Uso: node presidente-club-2620.mjs (~30 s). Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
async function braccio(rosso) {
  const p = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(p); await p.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2620: 1 } : {}) });
  await p.goto(url, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => { try { return typeof FirmaStage1019 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone', 'mister')); } catch (e) { return false; } }, null, { timeout: 90000 });
  const conto = await p.evaluate(() => { const f = c => window.__CPM_FIG240(chiavePres2620(c), 'dirigente').file, M = {}; for (const c of CLUBS) M[f(c)] = (M[f(c)] || 0) + 1;
    return { ritratti: Object.keys(M).length, massimo: Math.max(...Object.values(M)), club: CLUBS.length, giovani: U18_CLUBS.every(u => { const c = CLUBS.find(x => x.id === u.id); return !c || f(c) === f(u); }) }; });
  const visi = [];
  for (const id of ['juve', 'inter']) {
    await p.evaluate(id => { window.__P2620 = null; if (!window.__F2620) { const F = window.__F2620 = window.figurina240; window.figurina240 = function (av, chiave, scena, ruolo, tipo) { const fg = F.apply(this, arguments); if (scena === 'firma' && ruolo === 'presidente') window.__P2620 = { n: chiave, f: fg && fg.file }; return fg; }; }
      const el = document.createElement('div'); el.id = 'b2620'; el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el);
      window.__r2620 = ReactDOM.createRoot(el); window.__r2620.render(React.createElement(FirmaStage1019, { club: CLUBS.find(c => c.id === id), tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 })); }, id);
    await p.waitForFunction(() => window.__P2620, null, { timeout: 40000 }).catch(() => {}); visi.push(await p.evaluate(() => window.__P2620));
    await p.evaluate(() => { window.__r2620.unmount(); document.getElementById('b2620').remove(); });
  }
  await p.close(); console.log(`  ${rosso ? 'rosso' : 'verde'} ${JSON.stringify(visi)} ${JSON.stringify(conto)}`); return { visi, conto };
}
let v, r; try { [v, r] = await Promise.all([braccio(false), braccio(true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (!v || !r || v.visi.concat(r.visi).some(x => !x)) { console.log('❌ presidente-club-2620: NON GIUDICATO (presidente non trovato nella scena)'); process.exit(1); }
const SRC = new URL('../../src/', import.meta.url), mano = fs.readdirSync(SRC).filter(f => f.endsWith('.jsx')).flatMap(f => fs.readFileSync(new URL(f, SRC), 'utf8').split('\n').filter(l => /["'`]presidente-["'`$]/.test(l) && !l.startsWith('function chiavePres2620')).map(l => f));
const okV = v.visi[0].f !== v.visi[1].f && v.conto.ritratti >= 4 && v.conto.massimo <= v.conto.club * .4 && v.conto.giovani && !mano.length, okR = r.visi[0].f === r.visi[1].f && r.conto.ritratti === 1;
console.log(`${okV && okR ? '✅' : '❌'} presidente-club-2620: ${v.conto.ritratti} ritratti per ${v.conto.club} club (rosso ${r.conto.ritratti}), visi diversi alla firma ${v.visi[0].f !== v.visi[1].f}, chiavi scritte a mano ${mano.length ? mano : 0}`); process.exit(okV && okR ? 0 : 1);
