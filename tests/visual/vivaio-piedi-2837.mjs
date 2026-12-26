/* [giro 2837 · PO-3064] GUARDIANO: nella scena del vivaio il ragazzo cresciuto cammina, si ferma e alza il pugno SENZA strisciare i piedi (scena vera, corpi accesi, orologio finto a 1/30 s).
   Per tre ragazzi diversi: piede appoggiato che scorre al massimo 11 cm da quando si ferma alla fine. ROSSO __CPM_NO_G2837: 14 cm o piu'.
   [giro 2838 · PO-3065] L'ombra sotto i piedi: quasi spenta a sette decimi del raggio (opacita' <= 35 su 255) e piu' piccola sotto i ragazzini. ROSSO __CPM_NO_G2838 (stessa corsa del rosso): disco scuro e uguale per tutti. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
import { conta, leggi, TU } from './corpo-2629.mjs';
SCENE.vivaio2837 = ['GenteScena2580', {}, 915];
const srv = await startServer(), b = await launchBrowser(); let ko = 0; const dice = [];
const stats = { 'velocità': 74, fisico: 71, tiro: 77, dribbling: 72, tecnica: 73, passaggio: 70, 'mentalità': 69, posizionamento: 66 };
for (const [n, pos, rosso] of [['Luca Marchetti', 'ATT'], ['Pietro Galli', 'POR'], ['Omar Diallo', 'CEN'], ['Luca Marchetti', 'ATT', 1]]) { let W = null, O = null;
  const r = await apri(b, srv.address().port, 'vivaio2837', { sec: 9.5, eti: 'g2837' + pos + (rosso ? 'r' : ''), conta, flag: rosso ? ['__CPM_NO_G2837', '__CPM_NO_G2838'] : [], props: { sc: { tipo: 'vivaio', liv: 2, variante: 0, vivaio: { n, pos } }, player: { ...TU, stats } }, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => { const w = window.__K29; return w && { L: w.L, cop: w.cop }; }).catch(() => null); O = await p.evaluate(() => { const o = window.__CPM_OMB1029; return o && { bordo: o.bordo, larghe: [...(o.larghe || [])] }; }).catch(() => null); return k(); }; } });
  const q = W && leggi(W).find(x => x.n.startsWith(n.slice(0, 12))); if (!q || q.quadro < 0.2) { ko++; dice.push(`${n} non giudicato ${r.pe.join('|')}`); continue; }
  const m = Math.max(0, ...q.strisce.map(z => z[1])), om = O && O.larghe.length > 2 ? { bordo: O.bordo, rap: +(Math.min(...O.larghe) / Math.max(...O.larghe)).toFixed(2) } : null, ok = om && (rosso ? m >= 14 && om.bordo > 60 && om.rap > 0.9 : m <= 11 && om.bordo <= 35 && om.rap < 0.85 && !r.pe.length); if (!ok) ko++; dice.push(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'KO'} ${n}: piede che striscia ${m} cm, ombra ${JSON.stringify(om)} ${JSON.stringify(q.strisce.slice(0, 3))} ${r.pe.join('|')}`); }
await b.close(); srv.close(); console.log(dice.join('\n')); console.log(ko ? '✗ vivaio-piedi-2837' : '✓ vivaio-piedi-2837'); process.exit(ko ? 1 : 0);
