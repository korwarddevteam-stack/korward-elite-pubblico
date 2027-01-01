// [giro 1808 PO-2035] SUL COLPO DEL COMPAGNO LA CAMERA DEL CROSS E' VICINA. Scene forzate a passo fisso (film-1700.mjs, corpi accesi, 412 px): gi16, gi17 e gi46, cross riuscito dell'eroe.
// Testimone __CPM_W1281 (src/12, nei due bracci), attorno al fotogramma in cui il pallone e' piu' vicino al punto di caduta (contatto).
// Verde: compagno alto almeno 0,14 dello schermo da 6 fotogrammi prima a 14 dopo (misurato 0,15-0,21); compagno nel quadro nel 90% da 6 prima a 2 dopo (poi la camera segue il tiro), pallone fino a 4 dopo; un palo nel quadro nel 90% su gi16 e gi17 (gi46 parte da posizioni diverse a ogni corsa: il palo entra dal 27 al 100% in tutti e due i bracci).
// Rosso (__CPM_NO_G1808): compagno sotto 0,135 (misurato 0,11-0,125).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (flag, gi = '16,17,46', pos = '') => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cv1808-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, ...(pos ? { CPM_POS: pos } : {}), CPM_AZ: 0,
    CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: '6', CPM_ARRAY: '__CPM_W1281', CPM_FLAGS: '__CPM_REC1281' + (flag ? ',' + flag : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = q => !!q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
const misura = A => { const K = {}; for (const x of A) (K[x.k] = K[x.k] || []).push(x);
  return Object.entries(K).map(([k, v]) => { let c = 0; for (let i = 1; i < v.length; i++) { if (v[i].d < v[c].d) c = i; else if (v[c].d < 2 && v[i].d > v[c].d + 0.3) break; }/* [giro 4071] il primo arrivo: dopo il gol il pallone puo' ripassare piu' vicino */ const S = v.slice(Math.max(0, c - 6), c + 14), B = v.slice(Math.max(0, c - 6), c + 5);
    const q = (L, f) => +(L.filter(f).length / L.length).toFixed(2), h = S.filter(x => x.r8).map(x => +((x.r8[1][1] - x.r8[0][1]) / 2).toFixed(3)).sort((a, b) => a - b);
    return { bordo: +Math.max(0, ...B.slice(0, -2).filter(x => x.r8).map(x => Math.max(Math.abs(x.r8[0][0]), Math.abs(x.r8[1][0])))).toFixed(2), scena: 'gi' + (+k % 1000), n: v.length, alto: h.length ? h[h.length >> 1] : 0, compagno: q(B.slice(0, -2), x => x.r8 && dentro(x.r8[0]) && dentro(x.r8[1])), pallone: q(B, x => dentro(x.b)), palo: q(B, x => x.porta.some(dentro)) }; }); };
/* [giri 4071-4072 PO-4298/4299] CHI RICEVE NON ESCE DAL BORDO MENTRE IL PALLONE ARRIVA. Cross dal fondo provocati (scena 17 dai punti 92,12 e 92,88). «bordo» = quanto lontano dal centro arriva, 1 = bordo dello schermo.
   Verde: fino a 0,95 e compagno alto almeno 0,13. Rosso (__CPM_NO_G4071): oltre 1,2, cioe' del tutto fuori (misurato 1,58-2,06). Sulle scene di sempre il verde sta nel quadro come prima. */
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = (await Promise.all([film(''), film('__CPM_NO_G1808')])).map(misura);
for (const s of V) console.log('  verde ' + JSON.stringify(s)); for (const s of R) console.log('  rosso ' + JSON.stringify(s));
if (V.length < 3 || R.length < 3 || [...V, ...R].some(s => s.n < 25)) no('non giudicato: scene o fotogrammi mancanti');
for (const s of V) { if (s.alto < 0.14) no(`${s.scena}: compagno alto ${s.alto}`); for (const k of s.scena === 'gi46' ? ['compagno', 'pallone'] : ['compagno', 'pallone', 'palo']) if (s[k] < 0.9) no(`${s.scena}: ${k} nel quadro ${s[k]}`); }
// [giro 2274] gi46 parte da posizioni diverse a ogni corsa: a codice uguale il rosso misura 0,130 o 0,139 (sei corse). Li' il rosso si giudica contro il verde della stessa scena (0,23-0,25): almeno un quarto piu' piccolo.
const F = (await Promise.all(['92,12', '92,88'].flatMap(q => ['', '__CPM_NO_G4071'].map(f => film(f, '17', q))))).map(a => misura(a)[0]);
for (const k of [0, 2]) { const a = F[k], b = F[k + 1]; console.log(`  fondo ${k ? 'sinistra' : 'destra'} verde ${JSON.stringify(a)}\n    rosso ${JSON.stringify(b)}`); if (!a || !b || a.n < 25 || b.n < 25) { no('cross dal fondo: non giudicato'); continue; }
  if (a.bordo > 0.95) no(`cross dal fondo: chi riceve arriva al bordo (${a.bordo})`); if (a.alto < 0.13) no(`cross dal fondo: compagno alto ${a.alto}`); if (b.bordo < 1.2) no(`cross dal fondo: il rosso 4071 non mostra il difetto (${b.bordo})`); }
for (const s of R) { const v = V.find(x => x.scena === s.scena), tetto = s.scena === 'gi46' ? (v ? v.alto * 0.75 : 0) : 0.135; if (s.alto > tetto) no(`${s.scena}: il rosso non cade (${s.alto} > ${tetto.toFixed(3)})`); }
console.log(ko ? '❌ cross-vicino-1808 ROSSO' : '✅ cross-vicino-1808 verde');
process.exit(ko ? 1 : 0);
