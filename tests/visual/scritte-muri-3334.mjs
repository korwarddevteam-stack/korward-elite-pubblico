#!/usr/bin/env node
/* GUARDIANO giro 3334 (PO-3561): spogliatoio e riunione si leggono con ogni colore del club.
   Con club giallo, bianco, nero e verde: le scritte dello spogliatoio (motti sui muri, nome sul tappeto, numeri sulle targhette, sigla) e il titolo della lavagna video
   hanno contrasto almeno 3 col fondo che c'e' sotto (soglia WCAG per le scritte grandi); ogni pallino della formazione sul televisore si stacca dal prato almeno 3.
   I nomi sulle maglie appese non si giudicano: hanno il contorno scuro. Rosso: CPM_ROSSO=1 (window.__CPM_NO_G3334) deve uscire 1. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const CLUB = { giallo: ['Giallona', 'GIA', '#facc15', '#7f1d1d'], bianco: ['Real Candia', 'CAN', '#ffffff', '#111827'], nero: ['Nerazzurra', 'NER', '#111111', '#1d4ed8'], verde: ['Verdemar', 'VER', '#16a34a', '#ffffff'] };
const J = [['spogliatoio', 'giallo'], ['spogliatoio', 'bianco'], ['spogliatoio', 'nero'], ['spogliatoio', 'verde'], ['festa', 'giallo']];
const INIT = () => {
  window.__T3334 = { scritte: [], tv: [] };
  const P = CanvasRenderingContext2D.prototype, f = P.fillText;
  const lum = c => c.slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const K = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  P.fillText = function (t, x, y, ...z) {
    const s = String(t), c = this.canvas;
    if (/4-3-3/.test(s) && c.width === 320 && c.height === 180) { const prato = lum([...this.getImageData(115, 45, 1, 1).data]); let peggio = 99;
      for (const [a, b] of [[40, 90], [85, 45], [85, 135], [100, 90], [140, 60], [140, 120], [175, 90], [205, 40], [205, 140], [240, 90], [70, 90]]) { let m = 0; const D = this.getImageData(a, b - 9, 1, 19).data; for (let i = 0; i < D.length; i += 4) m = Math.max(m, K(lum([D[i], D[i + 1], D[i + 2]]), prato)); peggio = Math.min(peggio, m); }
      window.__T3334.tv.push(peggio); return f.call(this, t, x, y, ...z); }
    const N = window.__N3334, targa = c.width === 256 && c.height === 56 && /^\d+$/.test(s);
    if (!targa && s !== N[1] && s !== N[0].toUpperCase() && !/^(UN SOLO CUORE|UNA SQUADRA|SEMPRE INSIEME|ANALISI AVVERSARIO)$/.test(s)) return f.call(this, t, x, y, ...z);
    const W = c.width, H = c.height, A = this.getImageData(0, 0, W, H).data, r = f.call(this, t, x, y, ...z), D = this.getImageData(0, 0, W, H).data, a = [0, 0, 0]; let n = 0;
    for (let i = 0; i < A.length; i += 4) if (A[i + 3] > 200 && Math.abs(A[i] - D[i]) + Math.abs(A[i + 1] - D[i + 1]) + Math.abs(A[i + 2] - D[i + 2]) > 5) { n++; for (let k = 0; k < 3; k++) a[k] += A[i + k]; }
    const h = /^#([0-9a-f]{6})$/i.exec(String(this.fillStyle)), v = h && parseInt(h[1], 16), tinta = h && [v >> 16, v >> 8 & 255, v & 255];
    /* scritta dello stesso colore del fondo: nessun punto cambia, contrasto 1 */
    if (h) { if (n > 20) window.__T3334.scritte.push([targa ? 'targhetta' : s, K(lum(a.map(q => q / n)), lum(tinta))]); else { const q = this.getImageData(W >> 1, Math.min(H - 1, 5), 1, 1).data; if (q[3] > 200) window.__T3334.scritte.push([targa ? 'targhetta' : s, 1]); } }
    return r;
  };
};
const srv = await startServer(), b = await launchBrowser(), out = [];
await Promise.all([0, 1, 2].map(async () => { while (J.length) {
  const [m, k] = J.shift(), [n, a, c, c2] = CLUB[k], C = { id: 'pr' + k, n, a, c, c2 }, p = SCENE[m][1], pr = {}; let L = null, err = '';
  if (p.club) pr.club = { ...p.club, ...C }; if (p.player) pr.player = { ...p.player, club: { ...(p.player.club || {}), ...C } };
  try { await apri(b, srv.address().port, m, { flag: ['__CPM_G2794', '__CPM_SCENE2569', '__CPM_NO_TESTE496'].concat(ROSSO ? ['__CPM_NO_G3334'] : []), sec: 2, dsf: 1, props: pr, pagina: async pg => {
    await pg.addInitScript(N => { window.__N3334 = N; }, [n, a]); await pg.addInitScript(INIT);
    const x = pg.context(), chiudi = x.close.bind(x);
    x.close = async (...z) => { try { L = await pg.evaluate(c1 => { const t = document.createElement('canvas'); t.width = 512; t.height = 288; _lavagna2416(t.getContext('2d'), 512, 288, 1, c1); return window.__T3334; }, c); } catch (e) { err = String(e).slice(0, 120); } return chiudi(...z); };
  } }); } catch (e) { err = String(e).slice(0, 120); }
  out.push([m + '/' + k, L, err]);
} }));
await b.close(); srv.close();
let ko = 0; const dico = (ok, t) => { if (!ok) ko++; console.log((ok ? '  ok  ' : '  NO  ') + t); }, visti = new Set(); let tv = 0;
for (const [m, L, e] of out.sort()) {
  if (!L) { dico(false, m + ' non giudicata ' + e); continue; }
  const M = new Map(); for (const [t, c] of L.scritte) M.set(t, Math.min(M.get(t) ?? 99, c));
  for (const [t, c] of M) { visti.add(t); dico(c >= 3, `${m} «${t}» contrasto ${c.toFixed(1)}`); }
  for (const c of L.tv) { tv++; dico(c >= 3, `${m} pallini in tv, il peggiore ${c.toFixed(1)}`); }
}
for (const t of ['UN SOLO CUORE', 'SEMPRE INSIEME', 'targhetta', 'ANALISI AVVERSARIO', 'GIALLONA']) if (!visti.has(t)) dico(false, `«${t}» mai vista: non giudicata`);
dico(tv >= 4, `televisori giudicati ${tv} (almeno 4)`);
console.log(ko ? `scritte-muri-3334 ${ROSSO ? '(braccio rosso) ' : ''}ROSSO (${ko})` : 'scritte-muri-3334 VERDE'); process.exit(ko ? 1 : 0);
