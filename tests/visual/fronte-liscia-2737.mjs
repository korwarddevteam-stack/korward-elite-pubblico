#!/usr/bin/env node
/* GUARDIANO [giro 2737 · PO-2964] LA FRONTE NON HA LA PIEGA A MEZZALUNA. Quattro eroi nello spot, la stessa pagina due volte: normale e col rosso (__CPM_NO_G2737). Sulla testa
   montata si legge quanto la pelle della fronte guarda in alto (normale y, quella che riceve la luce) a fasce di 4 mm dalle sopracciglia all'attaccatura, in cinque
   strisce verticali: su una fronte liscia cresce sempre, con la piega sale, crolla e risale. Conta la caduta piu' grande. In piu': la forma (posizioni) e le normali fuori
   dalla fronte sono identiche nei due bracci.   npm run fronte-liscia-2737 · CPM_FOTO=cartella */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, NOMI = ['Luca Marin', 'Paolo Costa', 'Ivan Sala', 'Omar Diallo'], FO = process.env.CPM_FOTO, CADUTA = 0.06, PIEGA = 0.12;
const FLAG = { verde: {}, rosso: { __CPM_NO_G2737: 1 } };
function misura() {
  const V = window.__V, S = TESTE470; let g = null; V.p[0].av.traverse(o => { if (o.isMesh && o.visible && o.geometry && o.geometry.userData.mosso470 !== undefined) g = g || o.geometry; }); if (!g) return null;
  const P = g.attributes.position, N = g.attributes.normal, B = new Map(); let forma = 0, fuori = 0;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i) - S.CX, y = P.getY(i), z = P.getZ(i); forma = (forma * 31 + Math.round((x + 2 * y + 3 * z) * 1e6)) % 2147483647;
    if (z < 0.03 || y < 1.664 || y > 1.724 || Math.abs(x) > 0.066) { fuori = (fuori * 31 + Math.round((N.getX(i) + 2 * N.getY(i) + 3 * N.getZ(i)) * 1e4)) % 2147483647; continue; }
    if (Math.abs(x) > 0.04 || y < 1.67 || y > 1.706) continue; const c = Math.floor((x + 0.04) / 0.016), k = Math.min(4, c) + ':' + Math.floor((y - 1.67) / 0.004); const q = B.get(k) || [0, 0]; q[0] += N.getY(i); q[1]++; B.set(k, q); }
  let peggio = 0, fasce = 0; for (let c = 0; c < 5; c++) { let alto = -9; for (let r = 0; r < 9; r++) { const q = B.get(c + ':' + r); if (!q) continue; fasce++; const v = q[0] / q[1]; if (v > alto) alto = v; peggio = Math.max(peggio, alto - v); } }
  return { peggio: +peggio.toFixed(3), fasce, forma, fuori, vertici: P.count };
}
const srv = await startServer(), b = await launchBrowser(), R = {}, err = [];
async function braccio(k) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p); p.on('pageerror', e => err.push(k + ': ' + String(e).slice(0, 160))); await p.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...FLAG[k] });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => { try { _caricaVolti23(); return !!window.__CPM_FIG240('Kone', 'mister'); } catch (e) { return false; } }, null, { timeout: 90000 });
  await p.evaluate(n => { document.getElementById('root').style.display = 'none'; window.__CPM_G240W = { chiedi: false, scena: 'x', esiti: [], foto: [], fotoMax: 0 }; const F = window.figurina240; window.figurina240 = function (av, ch, sc, ru) { window.__V.p.push({ av, ch }); return F.apply(this, arguments); }; preparaTeste502(n); }, NOMI);
  await p.waitForFunction(() => { const z = window.__CPM_PRE502; return z && z.pronti >= z.chiesti; }, null, { timeout: 60000 }).catch(() => {}); R[k] = [];
  for (const nome of NOMI) {
    await p.evaluate(([club, nome]) => { window.__CPM_VELO1029 = null; window.__V = { p: [] }; const el = document.createElement('div'); el.id = 'bv'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el); window.__rv = ReactDOM.createRoot(el); window.__rv.render(React.createElement(ImpegnoStage863, { tipo: 'spot', club, avatarId: 3, nome, heroNum: 9, stagione: 1 })); }, [CLUB, nome]);
    await p.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate && _nessunoInArrivo1073(); }, null, { timeout: 60000 }).catch(() => {}); if (FO) { await sleep(3000); fs.mkdirSync(FO, { recursive: true }); await p.screenshot({ path: `${FO}/${nome.split(' ')[1].toLowerCase()}-${k}.png` }); }
    R[k].push(await p.evaluate(misura)); await p.evaluate(() => { window.__rv.unmount(); document.getElementById('bv').remove(); }); await sleep(200);
  } await ctx.close();
}
await Promise.all(Object.keys(FLAG).map(k => braccio(k).catch(e => err.push(k + ': ' + String(e).slice(0, 200))))); await b.close(); srv.close();
let ok = !err.length, cieco = false; for (const e of err) console.log('errore', e);
NOMI.forEach((n, i) => { const v = (R.verde || [])[i], r = (R.rosso || [])[i]; if (!v || !r || v.fasce < 24 || r.fasce < 24) { cieco = true; console.log('NON GIUDICATO', n, JSON.stringify([v, r])); return; }
  const f = v.forma === r.forma, u = v.fuori === r.fuori, si = v.peggio <= CADUTA && r.peggio >= PIEGA && f && u; if (!si) ok = false; console.log(`${si ? 'ok' : 'ROSSO'} ${n}: caduta ${v.peggio} (soglia ${CADUTA}) · col rosso ${r.peggio} (almeno ${PIEGA}) · forma ${f ? 'uguale' : 'DIVERSA'} · resto della testa ${u ? 'uguale' : 'DIVERSO'} · fasce ${v.fasce}, vertici ${v.vertici}`); });
console.log(cieco || !ok ? 'VERDETTO: ROSSO' : 'VERDETTO: VERDE — la fronte e\' liscia su tutti i volti'); process.exit(cieco || !ok ? 1 : 0);
