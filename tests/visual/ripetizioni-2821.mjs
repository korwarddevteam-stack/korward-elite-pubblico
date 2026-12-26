#!/usr/bin/env node
/* [giri 2821-2822 PO-3048/3049] GUARDIANO «gli highlight non si ripetono». Cinque partite vere di fila della stessa carriera, giocate due volte dalla sonda
   misura-ripetizioni-2821 (passo fisso, senza disegno): com'e' oggi e coi due rossi __CPM_NO_G2821 / __CPM_NO_G2822.
   VERDE: al massimo un titolo gia' visto nella stessa partita o in quella prima; opzioni ripetute dentro la partita meno che nel rosso; la scena difensiva c'e' in
   almeno 3 partite su 5 e non sta sempre nel primo quarto d'ora. ROSSO (deve cadere): almeno 5 titoli ripetuti. Partita non finita = rosso. ~4 min. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rip2821-')), SETT = '21,22,23,24,25';
const gioca = (nome, flags) => new Promise(ok => { const f = path.join(dir, nome + '.json');
  spawn(process.execPath, ['misura-ripetizioni-2821.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_SETT: SETT, CPM_RUOLO: 'Ala', CPM_NOME: 'Luca Riva', CPM_FLAGS: flags, CPM_JSON: f } }).on('exit', () => ok(fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : [])); });
const pul = t => String(t || '').replace(/\b[A-ZÀ-Ý][A-ZÀ-Ý'’-]{2,}\b/g, 'X');
function conta(P) { let tit = 0, opz = 0, scene = 0; const dif = []; P.forEach((p, i) => { const vT = new Set(i ? P[i - 1].S.map(q => pul(q.tit)) : []), vO = new Set();
  for (const q of p.S) { scene++; const t = pul(q.tit); if (vT.has(t)) tit++; vT.add(t); for (const a of q.az.map(pul)) { if (vO.has(a)) opz++; vO.add(a); } if (q.tipo === 'difesa') dif.push(q.min); } });
  return { scene, tit, opz, dif, finite: P.filter(p => p.fine === 'ended' && !p.errori.length).length }; }
const [V, R] = (await Promise.all([gioca('verde', ''), gioca('rosso', '__CPM_NO_G2821=1,__CPM_NO_G2822=1')])).map(conta), no = [];
if (V.finite < 5 || R.finite < 5) no.push('non giudicato: partite finite ' + V.finite + '/' + R.finite);
if (V.scene < 20) no.push('poche scene: ' + V.scene);
if (V.tit > 1) no.push('titoli ripetuti ' + V.tit);
if (V.opz / V.scene >= R.opz / R.scene) no.push('opzioni ripetute non calate');
if (V.dif.length < 3) no.push('scena difensiva in ' + V.dif.length + ' partite su 5');
if (!V.dif.some(m => m > 15)) no.push('scena difensiva sempre nel primo quarto d\'ora');
if (R.tit < 5) no.push('il braccio rosso non cade');
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
console.log(`ripetizioni-2821 ${no.length ? 'ROSSO: ' + no.join(' · ') : 'VERDE'}`); process.exit(no.length ? 1 : 0);
