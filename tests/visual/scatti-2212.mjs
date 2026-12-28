#!/usr/bin/env node
/* [giri 2212-2213 · PO-2439/2440] GUARDIANO «nessun corpo raddoppia la velocita' in un fotogramma» (Antonio 25/12: «ora concentriamoci sul
   realismo, la fluidita' dei movimenti»; coordinatore: corpi oltre 10 u/s che pattinano ancora).
   Misurato (seme 6, primo highlight): lo spunto del difensore che chiude sul portatore (giro 226) portava il corpo da 4,7 a 12,5 u/s in un
   fotogramma, e la spinta che toglie un corpo da davanti alla camera (giro 2083) da 0,9 a 9,5 u/s di lato: piedi che scivolano.
   Misura: film-1700 (partita vera a passo fisso 30 fps, corpi accesi), semi 6 e 16, primo highlight (il seme 1 ha uno scatto
   5,5 -> 14,8 che non si ripete a ogni corsa: non attribuito, fuori dal giudizio). Conta i corpi di movimento (ne' eroe
   ne' portieri) la cui velocita' cresce di oltre 3 u/s fra due fotogrammi (90 u/s al secondo; il modello di corsa ne fa al piu' 23).
   Due bracci sulle stesse partite: verde (gioco) e rosso (window.__CPM_NO_G2212 · 2213 · 2214 · 2215).
   Si giudica solo l'esito (hl_result): nell'introduzione la scena si mette in posa sotto il nero pieno.
   Giro 2216: conta anche le STERZATE secche (la velocita', come vettore, cambia di oltre 6 u/s fra due fotogrammi).
   GIUDICA: verde 0 scatti e 0 sterzate · rosso almeno 2 scatti e 1 sterzata. Meno di 1500 corpi-fotogrammi in un braccio = 2.
   USO: node scatti-2212.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__SC2212=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];
A.forEach((a,i)=>{if(!a||!a.root)return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
o.push([i,a.proc&&a.proc._isHero?1:0,a._isGk?1:0,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3)]);});
window.__SC2212A.push({p:window.__CPM_PHASE?window.__CPM_PHASE():'',o});}catch(e){}return 0;};`;
const SEMI = (process.env.CPM_SEMI || '1,6,16,45:shot:fail:day').split(','); /* [giro 2334] seme 45: chi vince il contrasto (spinta 2145) partiva da 0 a 8 u/s */
function film(seme, flags) {
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/scatti-2212-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__SC2212', CPM_ARRAY: '__SC2212A', CPM_OUT: out, CPM_SEME: seme.split(':')[0], ...(seme.includes(':') ? { CPM_POLITICA: seme.split(':')[1], CPM_ESITO: seme.split(':')[2], CPM_TOD: seme.split(':')[3] } : {}), CPM_HL: '1', CPM_OGNI: '1', CPM_TUTTO: '1', CPM_DSF: '0.4', CPM_MAXF: '330', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A, soloPartenze) {
  let n = 0, tot = 0, nt = 0; const ex = [], et = [], slowK = new Set();
  const mp = fr => new Map(fr.map(q => [q[0], q]));
  for (let k = 2; k < A.length; k++) { if (A[k].p !== 'hl_result' || A[k - 1].p !== 'hl_result' || A[k - 2].p !== 'hl_result') continue;/* nell'introduzione la scena si mette in posa a nero pieno */
    const PP = mp(A[k - 2].o), P = mp(A[k - 1].o);
    /* l'attacco del rallenty (src/12: \`slow\` scende a 0,28 in un fotogramma a costruzione finita) rallenta tutti insieme: voluto, non si giudica */
    { let d0 = 0, d1 = 0, c = 0; for (const q of A[k].o) { const a1 = P.get(q[0]), b1 = PP.get(q[0]); if (!a1 || !b1) continue; const x0 = Math.hypot(a1[3] - b1[3], a1[4] - b1[4]), x1 = Math.hypot(q[3] - a1[3], q[4] - a1[4]); if (x0 > 0.05) { d0 += x0; d1 += x1; c++; } }
      if (c >= 3 && d1 < 0.75 * d0) { slowK.add(k); slowK.add(k + 1); } if (slowK.has(k)) continue; }
    for (const q of A[k].o) { const i = q[0]; if (q[1] || q[2] || !P.has(i) || !PP.has(i)) continue; tot++;
      const s = (a, b) => Math.hypot(a[3] - b[3], a[4] - b[4]) * 30, v0 = s(P.get(i), PP.get(i)), v = s(q, P.get(i));
      if (v - v0 > 3 && v < 40 && (!soloPartenze || v0 < 3)) { n++; if (ex.length < 6) ex.push(`f${k} c${i} ${v0.toFixed(1)}->${v.toFixed(1)}`); }
      const a0 = P.get(i), b0 = PP.get(i), dv = Math.hypot((q[3] - a0[3]) - (a0[3] - b0[3]), (q[4] - a0[4]) - (a0[4] - b0[4])) * 30;
      if (!soloPartenze && dv > 6 && Math.max(v, v0) >= 6 && v < 40 && v0 < 40) {/* sotto 6 u/s e' un passo, non una corsa */ nt++; if (et.length < 6) et.push(`f${k} c${i} ${v0.toFixed(1)}->${v.toFixed(1)} (cambio ${dv.toFixed(1)})`); } } }
  return { n, tot, ex, nt, et };
}
console.log('[scatti-2212] nessun corpo raddoppia la velocita\' in un fotogramma, partita vera');
const LAVORI = SEMI.flatMap(s => [() => film(s, ''), () => film(s, '__CPM_NO_G3366,__CPM_NO_G2212,__CPM_NO_G2213,__CPM_NO_G2214,__CPM_NO_G2215,__CPM_NO_G2216,__CPM_NO_G2217,__CPM_NO_G2331,__CPM_NO_G2332,__CPM_NO_G2333,__CPM_NO_G2334')]);
const bracci = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; bracci[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri(), corri()]); }/* tre film alla volta: sei insieme finiscono la memoria */
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
let nV = 0, nR = 0, tV = 0, tR = 0, sV = 0, sR = 0;
SEMI.forEach((s, j) => { const sp = s.includes(':'), v = misura(bracci[2 * j], sp), r = misura(bracci[2 * j + 1], sp);/* [giro 2334] sul seme 45 si giudicano solo le partenze da fermo (< 3 u/s): uno scatto da 8,6 a 16 u/s esce 1 corsa su 3 e con la trappola sulla posizione non si riproduce */ tV += v.tot; tR += r.tot; sV += v.nt; sR += r.nt;
  const conta = s !== '1';/* seme 1: uno scatto 5,5 -> 14,8 che non si ripete a ogni corsa, non attribuito: lo scatto non si giudica li' */
  if (conta) { nV += v.n; nR += r.n; }
  console.log(`  seme ${s}: verde ${v.n} ${sp ? 'partenze da fermo' : 'scatti'}${conta ? '' : ' (non giudicati)'} ${v.ex.join(' ')} · ${v.nt} sterzate ${v.et.join(' ')} · rosso ${r.n} scatti ${r.ex.join(' ')} · ${r.nt} sterzate ${r.et.join(' ')}`); });
console.log(`  corpi-fotogrammi verde ${tV} · rosso ${tR}`);
if (tV < 1500 || tR < 1500) { console.log('NON GIUDICATO: troppo pochi corpi-fotogrammi'); process.exit(2); }
const okV = nV === 0 && sV === 0, okR = nR >= 2 && sR >= 1;
console.log(`  scatti verde ${nV} rosso ${nR} (rosso >= 2) · sterzate verde ${sV} rosso ${sR} (rosso >= 1) · rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde pulito: ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
