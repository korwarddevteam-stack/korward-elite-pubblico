/* [giro 2856 · PO-3083] NIENTE TRATTINI LUNGO LE CUCITURE DEGLI ABITI.
   Giacca, camice, polo, felpa, giubbotto e maglione si disegnano a strati sulla trama del busto: dove uno strato finisce (davanti/dietro, oltre un
   angolo) lo sfumato lasciava una fila di punti scuri. Qui si veste un corpo vero con ognuno dei sei abiti, coi due bracci, e si contano sulla trama
   le righe sottili (punti che staccano da tutti e due i vicini a due passi): quelle volute ci sono in tutti e due, i trattini solo nel rosso.
   Il disegno deve restare: i punti colorati (diversi dalla stoffa) sono quasi gli stessi. Rosso __CPM_NO_G2856. CPM_FOTO=<cartella> scrive le trame. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO || '', STILI = ['giacca', 'camice', 'polo', 'felpa', 'giubbotto', 'maglione'];
const srv = await startServer(), b = await launchBrowser(), p = await (await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' })).newPage();
await installCdnRoutes(p); const pe = []; p.on('pageerror', e => pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
await p.waitForFunction(() => typeof corpoCG23 === 'function' && typeof kitCG489 === 'function', null, { timeout: 90000 });
const R = await p.evaluate(async STILI => {
  const pkg = await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'), out = {};
  for (const stile of STILI) for (const arm of ['v', 'r', 's']) {
    window.__CPM_NO_G2890=window.__CPM_NO_G2891=window.__CPM_NO_G2892=true;/* [giro 2890] la giacca ha un disegno nuovo: qui si giudica quello di allora, vale anche per camice e polo (2891), giubbotto, felpa e maglione (2892) */window.__CPM_NO_G2856 = arm !== 'v'; window.__CPM_NO_G2857 = arm === 'r'; /* r = com'era prima dei giri 2856 e 2857 (il secondo ha tolto altri trattini dalla chiusura); s = spento il solo 2856, per giudicare che il disegno resti */ const kit = { stile, shirt: '#5c7391', c2: '#b02a38', shorts: '#2b3140', socks: '#2b3140', camicia: '#e8e6df', pantaloni: '#4a4238', scarpe: '#2a2622', shoes: '#2a2622', pattern: 'solid', banda: 1 };
    const K = kitCG489(new Map()), av = corpoCG23(pkg, { ...kit, altezza: 1.8 }); K._applyHyperKit(av, kit, null); K._vesti573(av, 'tuta', kit);
    let im = null; av.traverse(x => { for (const m of [].concat(x.material || [])) if (m && m.name === 'HyperShirt' && m.map && m.map.image && m.map.image.width >= 512) im = m.map.image; }); if (!im) { out[stile] = null; break; }
    const S = im.width, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); const D = g.getImageData(0, 0, S, S).data;
    const L = new Float32Array(S * S); for (let i = 0; i < S * S; i++) L[i] = 0.3 * D[4 * i] + 0.59 * D[4 * i + 1] + 0.11 * D[4 * i + 2];
    /* tinta della stoffa = la piu' frequente */ const h = new Uint32Array(256); for (const v of L) h[v | 0]++; const base = h.indexOf(Math.max(...h));
    let fili = 0, segni = 0; for (let y = 2; y < S - 2; y++) for (let x = 2; x < S - 2; x++) { const i = y * S + x, v = L[i]; if (Math.abs(v - base) > base * 0.10) segni++; const s = (a, q) => (v < a && v < q) || (v > a && v > q) ? Math.min(Math.abs(v - a), Math.abs(v - q)) : 0; if (Math.max(s(L[i - 2], L[i + 2]), s(L[i - 2 * S], L[i + 2 * S])) > base * 0.10) fili++; }
    (out[stile] = out[stile] || {})[arm] = { fili, segni, u: c.toDataURL('image/png') };
  }
  return out;
}, STILI);
await b.close(); srv.close();
if (FOTO) for (const s of STILI) for (const k of ['v', 'r']) if (R[s]) fs.writeFileSync(`${FOTO}/abito-${s}-${k}.png`, Buffer.from(R[s][k].u.split(',')[1], 'base64'));
for (const s of STILI) console.log(s, R[s] && `fili ${R[s].v.fili} contro ${R[s].r.fili} · segni ${R[s].v.segni} contro ${R[s].r.segni}`);
console.log('errori', pe.length, pe[0] || '');
const TETTO = { giacca: 1540, giubbotto: 1350, maglione: 260 };   /* 26/12: 1460/1627 · 1190/1548 · 215/308 */
const ok = [], ko = [], di = (c, t) => (c ? ok : ko).push(t);
di(!pe.length, 'nessun errore di pagina'); di(STILI.every(s => R[s] && R[s].v), 'sei abiti disegnati');
if (STILI.every(s => R[s] && R[s].v)) {
  for (const s of Object.keys(TETTO)) { di(R[s].v.fili <= TETTO[s], `verde ${s}: ${R[s].v.fili} punti sottili (al massimo ${TETTO[s]})`); di(R[s].r.fili > TETTO[s], `rosso ${s}: ${R[s].r.fili} (deve superare ${TETTO[s]})`); }
  for (const s of STILI) { di(R[s].v.fili <= R[s].r.fili, `${s}: non peggiora`); di(R[s].v.segni >= R[s].s.segni * 0.97, `${s}: il disegno resta (${R[s].v.segni} contro ${R[s].s.segni})`); }
}
for (const t of ko) console.log('ROSSO', t); console.log(ko.length ? `ROSSO: ${ko.length} prove` : `VERDE: ${ok.length} prove`); process.exit(ko.length ? 1 : 0);
