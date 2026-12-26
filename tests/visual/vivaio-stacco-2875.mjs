/* [giro 2875, PO-3102] VIVAIO: due inquadrature diverse. Il ragazzino che corre e lui ora erano ripresi quasi dallo stesso punto: allo stacco l'eroe, mezzo tagliato sul bordo, compariva dall'altra parte.
   Si misura la scena vera: quanto salta la camera allo stacco e se l'eroe era nel quadro subito prima. In piu' il ragazzo, arrivato, tiene i piedi fermi (dopo l'ultimo passo, che assesta 3-5 cm).
   Verde (tre livelli): salto >= 1,5 m, eroe fuori quadro prima, nessuna striscia dopo. Rosso __CPM_NO_G2875: salto < 0,5 m ed eroe nel quadro. Uso: node vivaio-stacco-2875.mjs */
import { conta, leggi, TU } from './corpo-2629.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let male = 0;
const camera = `;{const P=window.__P1610;if(P&&P.c){const K=window;(K.cam2875=K.cam2875||[]).push([+(P.t/1000).toFixed(3),...P.c.position.toArray()]);}}`;
async function braccio(liv, flag) { const nome = 'viv2875' + liv; SCENE[nome] = ['GenteScena2580', { sc: { tipo: 'vivaio', liv }, player: TU }, 915]; let W = null;
  await apri(b, srv.address().port, nome, { sec: 12, conta: camera + conta, foto: [], dsf: 1, flag, eti: '-g2875', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => { const w = window.__K29; return w && { L: w.L, cop: w.cop, cam: window.cam2875 }; }).catch(() => null); return k(); }; } });
  if (!W) return null; const ero = Object.entries(W.L).find(([n]) => !/^Ragazzo|bambino/i.test(n)), X = ero && ero[1]; if (!X) return null;
  /* lo stacco: il fotogramma in cui l'eroe cambia posto di oltre mezzo metro */let i = 1; while (i < X.length && Math.hypot(X[i][4] - X[i - 1][4], X[i][6] - X[i - 1][6]) < 0.5) i++; if (i >= X.length) return null;
  const t = X[i][0], k = W.cam.findIndex(q => q[0] >= t), a = W.cam[k - 1], z = W.cam[k], prima = X.slice(Math.max(0, i - 15), i).some(q => q[1]);
  const rag = leggi(W).find(q => /^Ragazzo/.test(q.n)), str = rag ? rag.strisce.filter(s => s[2] > t + 1.9).reduce((m, s) => Math.max(m, s[1]), 0) : -1;
  return { liv, salto: +Math.hypot(a[1] - z[1], a[2] - z[2], a[3] - z[3]).toFixed(2), eroePrima: prima, striscia: str }; }
const esito = (n, r, ok) => { console.log(`${ok ? '✓' : '✗'} ${n}: ${r ? `livello ${r.liv}, la camera salta di ${r.salto} m, eroe ${r.eroePrima ? 'gia\' nel quadro' : 'fuori quadro'} prima dello stacco, piedi del ragazzo ${r.striscia} cm` : 'non giudicato'}`); if (!ok) male++; };
for (const liv of [1, 2, 3]) { const v = await braccio(liv, []); esito('verde', v, v && v.salto >= 1.5 && !v.eroePrima && v.striscia === 0); }
const r = await braccio(2, ['__CPM_NO_G2875']); esito('rosso', r, r && r.salto < 0.5 && r.eroePrima);
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
