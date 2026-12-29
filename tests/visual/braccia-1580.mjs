#!/usr/bin/env node
/* [giro 1580 · PO-1807, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»]
   GUARDIANO UNICO DEI LIMITI DELLE BRACCIA nelle scene 3D fuori partita. Misura con la sonda braccia-cens-1580.mjs (una riga per corpo,
   lato e disegno) e giudica due limiti umani:
   - CERNIERA: per ogni corpo e lato l'asse del gomito (braccio x avambraccio, nel sistema dell'omero) e' la moda dei fotogrammi con piega
     oltre 20 gradi; un fotogramma a piu' di 55 gradi da quell'asse e' un gomito piegato di lato, uno opposto (coseno < -0,6) e' un gomito
     piegato all'indietro;
   - CORPI: gomito, meta' avambraccio e polso di ogni braccio non stanno dentro il busto di UN ALTRO corpo (distanza dall'asse
     bacino-collo sotto 0,18 della sua larghezza di spalle).
   Scene: lo scambio di maglia dal fischio vero (cerimonia compresa). Tre partite in parallelo:
   VERDE: nessun gomito fuori cerniera, nessun braccio dentro un altro busto, e l'abbraccio visto (braccia a meno di 0,5 dal busto dell'altro).
   ROSSO A __CPM_NO_G1580: bersagli del giro 1031 -> avambraccio dentro il busto dell'altro (>= 10 fotogrammi).
   ROSSO B __CPM_NO_G1580B: senza la rotazione dell'omero -> gomiti fuori cerniera (>= 10 fotogrammi). */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const D = 'out/braccia-1580/';
const corsa = (flag) => new Promise(res => { const env = { ...process.env, CPM_FLAG: flag }; const p = spawn('node', ['braccia-cens-1580.mjs', 'partita'], { env, stdio: ['ignore', 'pipe', 'pipe'] });
  let o = ''; p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', c => res({ flag, c, o: o.trim().split('\n').slice(-1)[0] })); });
const giudica = (nome) => { const f = D + nome + '.json'; if (!fs.existsSync(f)) return null; const r = JSON.parse(fs.readFileSync(f)); const R = r.righe || [];
  const g = {}; for (const x of R) (g[x[1] + x[2]] = g[x[1] + x[2]] || []).push(x);
  let fuori = 0, rov = 0, piegati = 0; for (const k in g) { const A = g[k].filter(x => x[9] > 20 && x.length > 24); piegati += A.length; if (A.length < 5) continue;
    let best = null, bs = -1; for (const c of A) { let s = 0; for (const x of A) if (c[21] * x[21] + c[22] * x[22] + c[23] * x[23] > 0.8) s++; if (s > bs) { bs = s; best = c; } }
    for (const x of A) { const d = best[21] * x[21] + best[22] * x[22] + best[23] * x[23]; if (d < -0.6) rov++; else if (d < 0.57) fuori++; } }
  const dentro = R.filter(x => x.length > 33 && x[32] < 0.18).length, vicino = R.filter(x => x.length > 33 && x[32] < 0.5).length, cer = R.filter(x => x[31] === 'ceremony').length;
  return { righe: R.length, cer, piegati, fuori, rov, dentro, vicino, min: R.reduce((m, x) => x.length > 33 ? Math.min(m, x[32]) : m, 9), pe: (r.pe || []).length }; };
const E = await Promise.all(['', '__CPM_NO_G1580,__CPM_NO_G3691', '__CPM_NO_G1580B,__CPM_NO_G3691'].map(corsa));/* [giro 3691] i rossi provano l'abbraccio dello scambio di maglia: dal 29/12 nel gioco c'e' la stretta di mano, l'abbraccio torna solo qui */
for (const e of E) console.log(`  ${e.flag || 'verde'}: ${e.o}`);
const V = giudica('partita'), A = giudica('partita-__CPM_NO_G1580__CPM_NO_G3691'), B = giudica('partita-__CPM_NO_G1580B__CPM_NO_G3691');
for (const [n, x] of [['verde', V], ['rosso A', A], ['rosso B', B]]) console.log(`  ${n}: ${JSON.stringify(x)}`);
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V && V.righe >= 20000 && V.cer >= 10000 && V.piegati >= 1000 && (V.vicino >= 10 || V.min < 0.8) && !V.pe,/* [giro 3691] con la stretta di mano nessun braccio arriva a 0,5 da un altro busto (minimo 0,67): basta che qualcuno ci si avvicini; la profondita' della stretta la giudica abbraccio-3323 voce D */ `VERDE giudicato: righe ${V && V.righe}, in cerimonia ${V && V.cer}, gomiti piegati ${V && V.piegati}, braccia vicine a un altro busto ${V && V.vicino}, errori ${V && V.pe}`);
ok(V && V.fuori + V.rov === 0, `VERDE cerniera: gomiti di lato ${V && V.fuori}, all'indietro ${V && V.rov} (0)`);
ok(V && V.dentro === 0, `VERDE corpi: braccia dentro un altro busto ${V && V.dentro} fotogrammi, minimo ${V && V.min} (0, sotto 0,18)`);
ok(A && A.righe >= 20000 && A.dentro >= 10, `ROSSO A __CPM_NO_G1580 cade: braccia dentro un altro busto ${A && A.dentro} fotogrammi, minimo ${A && A.min} (>= 10)`);
ok(B && B.righe >= 20000 && B.fuori + B.rov >= 10, `ROSSO B __CPM_NO_G1580B cade: gomiti di lato ${B && B.fuori}, all'indietro ${B && B.rov} (>= 10)`);
console.log(why.length ? '\n❌ BRACCIA-1580: FALLITO' : '\n✅ BRACCIA-1580: verde e rossi come attesi');
console.log(`BRACCI verde+rossoA+rossoB · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
