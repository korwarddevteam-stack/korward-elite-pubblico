#!/usr/bin/env node
/* [giro 3383, PO-3610] OSPEDALE: LO STRISCIONE DEI BAMBINI STA TUTTO NEL FOGLIO. Sulla trama dello striscione si guarda la fascia centrale (senza le quattro stelline): fin dove arrivano le lettere
   a sinistra e a destra, nelle lingue dei club. Verde: almeno 60 punti liberi per lato (su 768), scritta larga almeno 480. Rosso __CPM_NO_G3383: in almeno tre lingue meno di 60, in due le lettere toccano il bordo.
   Uso: node forza-campioni-3383.mjs */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import { SCENE } from './zfight-scene-1241.mjs';
const NAT = { italiano: '🇮🇹', inglese: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', tedesco: '🇩🇪', turco: '🇹🇷' };
const MISURA = () => { const q = window.__P1610.s.getObjectByName('striscione1775'); if (!q) return null; const c = q.material.map.image, w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; let a = w, b = -1;
  for (let y = 62; y < 100; y++) for (let x = 9; x < w - 9; x++) { const k = 4 * (y * w + x); if (d[k + 3] > 200 && Math.min(d[k], d[k + 1], d[k + 2]) < 190) { a = Math.min(a, x); b = Math.max(b, x); } } return { sx: a, dx: w - 1 - b, l: b - a }; };
const srv = await startServer(), b = await launchBrowser(), R = {}, F = Object.keys(NAT).flatMap(n => [n + ' 0', n + ' 1']);
await Promise.all([0, 1, 2].map(async () => { while (F.length) { const k = F.shift(), [n, rosso] = k.split(' '); let m = null; await apri(b, srv.address().port, 'ospedale', { sec: 1, foto: [], dsf: 1, eti: 'g3383' + k.replace(' ', ''), props: { club: { ...(SCENE.ospedale[1].club || {}), nat: NAT[n] } }, flag: ['__CPM_G2794', '__CPM_SCENE2569', '__CPM_NO_TESTE496', ...(+rosso ? ['__CPM_NO_G3383'] : [])], pagina: async p => { const x = p.context(), f = x.close.bind(x); x.close = async () => { m = await p.evaluate(MISURA).catch(e => ({ err: String(e) })); return f(); }; } }).catch(e => { m = { err: String(e) }; }); R[k] = m; } }));
let male = 0, stretti = 0, fuori = 0;
for (const n of Object.keys(NAT)) { const v = R[n + ' 0'], q = R[n + ' 1'], g = v && q && v.l > 0 && q.l > 0, ok = g && v.sx >= 60 && v.dx >= 60 && v.l >= 480; if (g) { const m = Math.min(q.sx, q.dx); if (m < 60) stretti++; if (m < 12) fuori++; } if (!ok) male++; console.log(`${ok ? '✓' : '✗'} ${n}: ${g ? `liberi ${v.sx} e ${v.dx} (col giro spento ${q.sx} e ${q.dx}), scritta larga ${v.l}` : 'non giudicato ' + JSON.stringify([v, q])}`); }
if (stretti < 3 || fuori < 2) { male++; console.log(`✗ col giro spento: ${stretti} lingue strette, ${fuori} al bordo (ne servono 3 e 2)`); }
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
