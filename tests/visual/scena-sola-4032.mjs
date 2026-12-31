#!/usr/bin/env node
/* [giro 4032 · PO-4259] GUARDIANO «NESSUNA SCENA PARTE DA SOLA SOPRA UNA SCHERMATA TOCCABILE».
   Antonio 31/12: «dopo la partita sembra che l'utente debba interagire con la schermata, ma poi all'improvviso compare la scena 3D».
   Causa misurata: dopo la partita (e dopo «Avanza Settimana») la settimana nuova partiva da sola dopo 0,7-1,5 s (giri 2391/2730/2731),
   l'intervista dopo 0,9 s, e impegno/infermeria/scelta si preparavano dietro la Home: intanto la Home restava toccabile.
   Prova: la sonda settimane-3112 gioca col dito vero, aspettando 3 s fra un tocco e l'altro come chi legge, e conta ogni strato
   (finestra, scena, tela) che compare piu' di 1 s dopo l'ultimo tocco sopra una schermata con tasti (fuori dalla partita).
   Tre giri in parallelo: club da S5W20 (semi 8 e 3) e Nazionale (seme 8). Ogni giro si ferma 20 s dopo che e' cominciata la settimana
   dopo la partita (al massimo 9 minuti): sul banco del treno, carico, un tempo fisso di 200 s non bastava a finire la partita.
   Verde: zero scene partite da sole e ogni giro ha superato una partita. Rosso (--rosso, __CPM_NO_G4032): almeno due giri le rivedono. */
import { spawn } from 'node:child_process';
const ROSSO = process.argv.includes('--rosso');
const GIRI = [['save-c177-s5w20.json', 8], ['save-c177-s5w20.json', 3], ['save-2729-nazionale.json', 8]];
const giro = ([salv, seme]) => new Promise(ok => {
  const env = { ...process.env, CPM_SALV: salv, CPM_SEME: String(seme), CPM_PAUSA: '3000', CPM_DUR: process.env.CPM_DUR || '540000', CPM_FINO: '20', ...(ROSSO ? { CPM_FLAGS: '{"__CPM_NO_G4032":1}' } : {}) };
  const p = spawn(process.execPath, ['settimane-3112.mjs'], { cwd: new URL('.', import.meta.url).pathname, env }); let o = '';
  p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d);
  p.on('close', () => { const m = o.match(/SCENE PARTITE DA SOLE[^:]*: (\d+)/), dd = o.match(/: da S(\d+)W(\d+)\S* a S(\d+)W(\d+)/);
    const passo = dd ? (+dd[3] * 100 + +dd[4]) > (+dd[1] * 100 + +dd[2]) : false;
    ok({ salv, seme, sole: m ? +m[1] : null, passo, righe: o.split('\n').filter(x => /^ {4}S\d+W\d+ «/.test(x)).map(x => x.trim()).slice(0, 4), err: (o.match(/errori ([^\n]*)/) || [])[1] || '' }); });
});
const R = await Promise.all(GIRI.map(giro));
for (const r of R) console.log(`${r.salv} seme ${r.seme}: scene partite da sole ${r.sole} · superata una partita ${r.passo ? 'si' : 'no'}${r.err ? ' · errori ' + r.err : ''}${r.righe.length ? '\n   ' + r.righe.join('\n   ') : ''}`);
const giudicati = R.every(r => r.sole !== null);
if (ROSSO) { const visti = R.filter(r => r.sole > 0).length, cade = giudicati && visti >= 2; console.log(cade ? `ROSSO: CADE (come deve, ${visti} giri su 3)` : `ROSSO: PASSA — il guardiano non vede la differenza (${visti} giri su 3)`); process.exit(cade ? 0 : 1); }
const ok = giudicati && R.every(r => r.sole === 0 && r.passo && !r.err);
const visti = R.some(r => r.sole > 0 || r.err); console.log(ok ? 'VERDE: PASSA' : (giudicati && (visti || R.every(r => r.passo)) ? 'VERDE: CADE' : 'VERDE: NON GIUDICATO (un giro non ha finito la partita)')); process.exit(ok ? 0 : 1);
