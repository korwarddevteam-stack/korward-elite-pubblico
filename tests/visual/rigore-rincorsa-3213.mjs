#!/usr/bin/env node
/* [giro 3213 · PO-3440] GUARDIANO: LA RINCORSA DEL RIGORE SI VEDE TUTTA. Scena forzata gi5, azione 0 segnata e azione 1 sbagliata, a passo fisso (film-1700).
   Lo stacco nero copre i primi 0,40 s dell'esito. Verde: a 0,40 s l'eroe e' ancora a 3,5 u o piu' dal pallone, fino a un fotogramma dal calcio il pallone non si muove (0,15 u), l'eroe corre
   almeno 2,6 u (dal giro 3593 l'ultimo passo e' quello della clip e il corpo si ferma dietro il pallone: radice misurata 2,8-3,1 u, rosso 1,0), non esita mai negli ultimi 0,7 s (almeno 0,04 u a fotogramma) e al calcio sta a meno di 1,1 u. Rosso (__CPM_NO_G3213): a 0,40 s e' gia' a meno di 1,6 u.
   Meno di 60 fotogrammi o nessun calcio = non giudicato = rosso. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const CASI = [['0', 'success'], ['1', 'fail']];
const film = (az, esito, flag) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rr3213-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: '5', CPM_AZ: az, CPM_ESITO: esito, CPM_OGNI: '0', CPM_SEC: '3', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flag } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let S = {}; try { S = JSON.parse(fs.readFileSync(dir + '/scene.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine((S['5'] || []).filter(f => f.ph === 'hl_result' && f.bw && f.hw)); }); });
const misura = F => { if (F.length < 60) return null; const P = F.map(f => f.bw), H = F.map(f => f.hw), d = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]), v = i => Math.hypot(H[i][0] - H[i - 1][0], H[i][1] - H[i - 1][1]);
  const c = P.findIndex((p, i) => i > 3 && (p[1] > 0.3 || d(p, P[i - 1]) > 0.25)); if (c < 14) return null; const k = c - 1, e = i => Math.hypot(P[i][0] - H[i][0], P[i][2] - H[i][1]);
  return { calcio: +(k * 0.033).toFixed(2), riapre: +e(12).toFixed(2), corsa: +Math.hypot(H[k][0] - H[12][0], H[k][1] - H[12][1]).toFixed(2), scivola: +Math.max(...P.slice(0, c - 1).map(p => d(p, P[0]))).toFixed(2), lento: +Math.min(...Array.from({ length: Math.min(21, k) }, (_, i) => v(k - i))).toFixed(3), dist: +e(k).toFixed(2) }; };
const una = async br => { const R = (await Promise.all(CASI.map(([a, e]) => film(a, e, br === 'rosso' ? '__CPM_NO_G3213' : '')))).map(misura);
  const ok = R.every(Boolean) && R.every(r => br === 'verde' ? r.riapre >= 3.5 && r.corsa >= 2.6 && r.scivola <= 0.15 && r.lento >= 0.04 && r.dist < 1.1 : r.riapre < 1.6);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + CASI.map(([a, e], i) => `azione ${a} ${e} ${JSON.stringify(R[i]) || 'non giudicato'}`).join(' · ')); return ok; };
const E = []; for (const br of (process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso'])) E.push(await una(br)); const ko = !E.every(Boolean);
console.log(ko ? '❌ rigore-rincorsa-3213 ROSSO' : '✅ rigore-rincorsa-3213: la rincorsa del rigore si vede tutta, senza esitazioni'); process.exit(ko ? 1 : 0);
