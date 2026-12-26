/* [giro 2874, PO-3101] MURALE: mentre cade il telo i tifosi cominciano ad applaudire senza far strisciare i piedi.
   Si misura la scena vera a passi di 1/30 s: strada orizzontale fatta da una punta mentre il piede e' a terra (oltre 3 cm = striscia, soglia di corpo-2629).
   Verde: nessuna striscia su almeno 5 corpi. Rosso __CPM_NO_G2874: almeno 3 corpi strisciano. Uso: node murale-piedi-2874.mjs */
import { conta, leggi, TU } from './corpo-2629.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
SCENE.murale2874 = ['GenteScena2580', { sc: { tipo: 'murale', liv: 2 }, player: TU }, 915];
const srv = await startServer(), b = await launchBrowser(); let male = 0;
async function braccio(flag) { let W = null; await apri(b, srv.address().port, 'murale2874', { sec: 11, conta, foto: [], dsf: 1, flag, eti: '-g2874', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => { const w = window.__K29; return w && { L: w.L, cop: w.cop }; }).catch(() => null); return k(); }; } });
  const L = W ? leggi(W) : []; return { corpi: L.length, strisciano: L.filter(q => q.strisce.length).length, max: Math.max(0, ...L.flatMap(q => q.strisce.map(s => s[1]))) }; }
const esito = (n, r, ok) => { console.log(`${ok ? '✓' : '✗'} ${n}: ${r.corpi} corpi, ${r.strisciano} coi piedi che strisciano, massimo ${r.max} cm`); if (!ok) male++; };
const v = await braccio([]); esito('verde', v, v.corpi >= 5 && v.strisciano === 0);
const r = await braccio(['__CPM_NO_G2874']); esito('rosso', r, r.corpi >= 5 && r.strisciano >= 3);
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
