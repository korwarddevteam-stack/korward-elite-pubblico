#!/usr/bin/env node
/* [giro 3146 · PO-3373] LE MANI DEL FISIOTERAPISTA HANNO IL COLORE DELLA SUA FIGURINA (seduto accanto al lettino, mani sotto la lampada).
   COME MISURA: quattro club, quindi quattro fisioterapisti diversi (dal chiaro allo scuro), testa gia' pronta; colore reso della mano con le luci della scena (viso-braccia-1879) contro il colore
   della pelle della figurina. Il viso non fa da metro: e' chino e in ombra. VERDE: distanza entro 14 per ognuno. ROSSO (__CPM_NO_G3146): oltre 14 per ognuno. Mano o figurina non lette = non
   giudicato = rosso. Uso: node fisio-mani-3146.mjs (~1 minuto) */
import './fluida-2588.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { CONTA } from './viso-braccia-1879.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { dE, med } from './misura-532.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const CLUB = ['prova1241', 'roma', 'juve', 'napoli'], LIM = 14, srv = await startServer(), b = await launchBrowser(), guai = [], coda = CLUB.flatMap(id => [[id, false], [id, true]]);
for (const id of CLUB) SCENE['fisio_' + id] = [SCENE.fisio[0], { ...SCENE.fisio[1], club: { ...SCENE.fisio[1].club, id } }, 915];
await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const [id, rosso] = coda.shift(), n = `${rosso ? 'rosso' : 'verde'} ${id}`;
  const r = await apri(b, srv.address().port, 'fisio_' + id, { sec: 3.5, dsf: 1, conta: CONTA([60, 80, 100]), eti: rosso ? '-r3146' : '-v3146', flag: rosso ? ['__CPM_NO_G3146'] : [], prepara: [`staff-medico/${id}/fisio`, 'Marco Ferrante'] });
  const M = ((r.g1878 || {}).c || []).filter(q => /^medico/.test(q[1]) && q[2]).map(q => { const h = (/([0-9a-f]{6})$/i.exec(q[1]) || [])[1]; return h && [q[2], [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16))]; }).filter(Boolean);
  if (!M.length) { guai.push(`${n}: non giudicato (${r.pe[0] || 'mano o figurina non lette'})`); continue; }
  const d = med(M.map(([a, f]) => dE(a, f))); console.log(`${n}: mano ${M[0][0]} · figurina ${M[0][1]} · distanza ${d.toFixed(1)}`);
  if (rosso ? d <= LIM : d > LIM) guai.push(`${n}: distanza ${d.toFixed(1)}`); } }));
await b.close(); srv.close();
console.log(guai.length ? '❌ fisio-mani-3146\n  · ' + guai.join('\n  · ') : '✅ fisio-mani-3146: le mani del fisioterapista hanno il colore della sua figurina (rosso confermato)'); process.exit(guai.length ? 1 : 0);
