#!/usr/bin/env node
/* [giro 2447 · PO-2674] GUARDIANO: A SCUOLA E IN OSPEDALE LA CAMERA ARRIVA AL GRUPPO A META' SCENA. 412x915, orologio a passi, corpi accesi. A ogni fotogramma misura quanto schermo occupa
   l'eroe (caviglie-testa). Verde: a 4 s ha gia' almeno il 97% della grandezza finale  e non meno del 19% dello schermo; rosso __CPM_NO_G2447: a 4 s e' sotto il 92%. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, S = P && P.s, c = P && P.c; if (!S || !c || !window.__B80) return; const R = window.__B80.F2447 = window.__B80.F2447 || [], T = THREE; let E = null, top = 0;
  S.traverseVisible(o => { if (!o.isBone || o.name !== 'head') return; let p = o; while (p.parent && p.parent !== S) p = p.parent; const y = o.getWorldPosition(new T.Vector3()).y; if (y > top) { const B = {}; p.traverse(x => { if (x.isBone && !B[x.name]) B[x.name] = x; }); if (B.foot_l) { top = y; E = B; } } });
  if (!E) return; c.updateMatrixWorld(true); const q = b => b.getWorldPosition(new T.Vector3()).project(c).y; R.push({ s: (performance.now() - ((window.__CPM_IMP863 || {}).t0 || 0)) / 1000, h: (q(E.head) - Math.min(q(E.foot_l), q(E.foot_r))) / 2 }); }/* il tempo e' quello della scena: il caricamento dei corpi sposta il primo fotogramma */
const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port; let ok = true;
const uno = async (sc, flag) => { const r = await apri(b, porta, sc, { sec: 8.5, flag, conta: `(${conto})()`, eti: '-g2447' + (flag.length ? 'r' : 'v') }), F = r.F2447 || [], m = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length); return { n: F.length, a4: +m(F.filter(f => f.s >= 3.8 && f.s <= 4.2).map(f => f.h)).toFixed(3), fine: +m(F.filter(f => f.s >= 6.8).map(f => f.h)).toFixed(3), pe: (r.pe || []).length }; };
for (const sc of ['scuola', 'ospedale']) { const [v, x] = await Promise.all([uno(sc, []), uno(sc, ['__CPM_NO_G2447'])]); const okV = v.n > 150 && !v.pe && v.a4 >= 0.97 * v.fine && v.a4 >= 0.19, okX = x.n > 150 && x.a4 < 0.92 * x.fine; if (!okV || !okX) ok = false; console.log(`${okV && okX ? 'ok ' : 'NO '} ${sc}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(x)}`); }
await b.close(); srv.close(); console.log(ok ? '✅ arrivo-2447' : '❌ arrivo-2447'); process.exit(ok ? 0 : 1);
