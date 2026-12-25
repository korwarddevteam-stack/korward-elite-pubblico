#!/usr/bin/env node
// [giro 2368 PO-2595] NELL'APERTURA DA VICINO NESSUNO SBATTE CONTRO L'OBIETTIVO. Scene forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 384x758), camera DISEGNATA (testimone __CPM_W1976.vic:
// distanza dall'obiettivo del corpo disegnato piu' vicino dentro il quadro, eroe escluso). Il passaggio e' provocato nei due bracci (__CPM_OST2368: fra 0,2 e 0,7 s un avversario attraversa il quadro da dietro
// l'obiettivo): in partita vera capita (seme 3, terzo saliente, la mano del marcatore su un quarto dello schermo) ma le scene cambiano da una versione all'altra.
// Verde: mai sotto 1,9 u nei primi 1,8 s. Rosso (__CPM_NO_G2368): almeno 3 fotogrammi sotto 1,9 u in ogni scena. Meno di 30 fotogrammi = non giudicato = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = ['0', '6', '52'];
const film = flags => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'al2368-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: SCENE.join(','), CPM_AZ: 0, CPM_OGNI: 0, CPM_SEC: 1,
    CPM_W: 384, CPM_H: 758, CPM_ARRAY: '__CPM_W1976', CPM_FLAGS: '__CPM_FORCE_INTRO_MS=2500,__CPM_OST2368' + flags } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const K = []; for (const q of S || []) { const u = K[K.length - 1]; if (!u || u[0].k !== q.k) K.push([q]); else u.push(q); } ok(K); });
});
const [V, R] = await Promise.all([film(''), film(',__CPM_NO_G2368')]); let ko = 0;
SCENE.forEach((gi, i) => {
  const g = X => (X[i] || []).filter(q => q.ph === 'hl_intro' && q.t <= 1.8 && Number.isFinite(q.vic)), v = g(V), r = g(R), sotto = a => a.filter(q => q.vic < 1.9).length;
  const ok = v.length >= 30 && r.length >= 30 && !sotto(v) && sotto(r) >= 3; if (!ok) ko++;
  console.log(`${ok ? '✓' : '✗'} gi${gi}: fotogrammi sotto 1,9 u verde ${sotto(v)}/${v.length} · rosso ${sotto(r)}/${r.length} (minimo ${Math.min(...r.map(q => q.vic))} u)`);
});
console.log(ko ? '❌ apertura-libera-2368 ROSSO' : '✅ apertura-libera-2368 verde'); process.exit(ko ? 1 : 0);
