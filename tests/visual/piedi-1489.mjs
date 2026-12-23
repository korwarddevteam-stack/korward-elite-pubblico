/* [giro 1489, PO-1731] Guardiano: la misura dei «piedi» della festa salvezza (salvezza-394, scena 3D) non dipende dalla velocita'
   della macchina. Col passo fisso del banco (__CPM_PASSO854) la scena avanza 0,05 s a fotogramma: la velocita' della correzione
   si divide per il passo di scena, non per l'orologio (su GitHub la stessa scena dava 1,51 m/s, qui 0,16).
   Verde: la misura nuova e' la stessa a velocita' normale e con la CPU rallentata 6 volte (scarto <= 15%), sempre sotto 1,5.
   Rosso (__CPM_NO_G1489, misura sull'orologio): i due valori si separano (scarto > 15%). Uso: node piedi-1489.mjs */
import { spawnSync } from 'node:child_process';
const giro = (lento, nog) => { const env = { ...process.env, CPM_SOLO: 'verde' }; if (lento) env.CPM_LENTO1489 = '6'; if (nog) env.CPM_NO_G1489 = '1';
  const r = spawnSync('node', ['salvezza-394.mjs'], { env, encoding: 'utf8', timeout: 900000 });
  const m = /verde 6 SCENA.*?piedi (\{[^}]*\})/.exec(r.stdout || ''); return m ? JSON.parse(m[1]) : null; };
const out = {}; for (const [k, l, n] of [['verde', 0, 0], ['verdeLento', 1, 0], ['rosso', 0, 1], ['rossoLento', 1, 1]]) { out[k] = giro(l, n); console.log(`  ${k}: ${JSON.stringify(out[k])}`); }
const sc = (a, b) => (a && b) ? Math.abs(a.max - b.max) / Math.max(a.max, b.max, 0.01) : null;
const sV = sc(out.verde, out.verdeLento), sR = sc(out.rosso, out.rossoLento);
const verde = sV !== null && sV <= 0.15 && out.verde.n === 0 && out.verdeLento.n === 0;
const rossoCade = sR !== null && sR > 0.15;
console.log(`\npiedi-1489: ${verde && rossoCade ? 'VERDE' : 'ROSSO'} — misura di scena scarto ${sV === null ? 'non giudicato' : (sV * 100).toFixed(0) + '%'} · misura d'orologio scarto ${sR === null ? 'non giudicato' : (sR * 100).toFixed(0) + '%'}`);
process.exit(verde && rossoCade ? 0 : 1);
