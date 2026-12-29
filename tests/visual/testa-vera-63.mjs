#!/usr/bin/env node
/* [7.999.64 guardiano — taccuino PO #7 «il colpo di testa non e' sincronizzato con la velocita' del cross» (000)] Sul flusso VERO
   (cross deciso dal motore, 7.999.26) la conclusione aveva ancora 0,24 s di caricamento: il pallone arrivato alla testa scendeva
   alle ginocchia e il colpo partiva da li'.
   [giro 3760 PO-3987] Rifatta: 1) le partite si giocano a passo fisso (film-1700, CPM_HL=99): sul runner lento in 130 s veri non capitava nessun colpo di testa;
   2) il difetto vecchio non si produce piu' neanche spegnendo le regole 63, 63B, 76, 146, 1625 e 422 (quota all'impatto 2,12-2,43 in tutti i bracci):
   altre guide tengono il pallone alla testa. Il rosso percio' prova che la regola 63 lavora ancora: il suo testimone (__CPM_TESTA63) conta in verde e tace col rosso.
   VERDE: quattro partite, almeno 2 colpi di testa, quota all'impatto da 1,3 a 2,7 u, regola 63 al lavoro. ROSSO (__CPM_NO_TESTA63): mai al lavoro, e i colpi di testa ci sono. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `window.__V63=[];Object.defineProperty(window,'__CPM_TESTA63',{configurable:true,get(){return window.__n63|0},set(v){window.__n63=v;window.__V63.push(['r',v])}});
(()=>{const L=[];const p=L.push.bind(L);L.push=v=>{window.__V63.push(['y',v]);return p(v)};window.__CPM_Y063=L})();`;
const gioca = (seme, rosso) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tv63-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__V63', CPM_HL: '99', CPM_SEME: seme, CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: '__CPM_TESTA33_REC' + (rosso ? ',__CPM_NO_TESTA63' : '') } })
    .on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok({ y: A.filter(q => q[0] === 'y').map(q => q[1]), r: A.filter(q => q[0] === 'r').length }); }); });
const SEMI = ['4', '5', '6', '7101'];
const V = [], R = []; for (const c of [SEMI.slice(0, 2), SEMI.slice(2)]) { const q = await Promise.all([...c.map(s => gioca(s, false)), ...c.map(s => gioca(s, true))]); V.push(q[0], q[1]); R.push(q[2], q[3]); }
const y = V.flatMap(q => q.y), n = V.reduce((s, q) => s + q.r, 0), yr = R.flatMap(q => q.y), nr = R.reduce((s, q) => s + q.r, 0);
const v = y.length >= 2 && y.every(q => q >= 1.3 && q <= 2.7) && n >= 1, r = yr.length >= 2 && nr === 0;
console.log(`${v ? '✅' : '❌'} VERDE: ${y.length} colpi di testa · quota del pallone all'impatto ${JSON.stringify(y)} · regola 63 al lavoro ${n} volte`);
console.log(`${r ? '✅' : '❌'} ROSSO (__CPM_NO_TESTA63): ${yr.length} colpi di testa · ${JSON.stringify(yr)} · regola 63 al lavoro ${nr} volte`);
console.log(v && r ? '✅ testa-vera-63 verde (e il rosso si vede)' : '❌ testa-vera-63 ROSSO'); process.exit(v && r ? 0 : 1);
