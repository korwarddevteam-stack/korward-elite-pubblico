#!/usr/bin/env node
/* [giro 2328 · PO-2555] GUARDIANO «l'eroe non si inchioda sul tiro» (Antonio 25/12: «ora concentriamoci sul realismo, la fluidita'
   dei movimenti»; coordinatore: passi prima di calciare o controllare).
   Misurato (partite vere, semi 1, 6 e 16, primo highlight): nel fotogramma in cui parte il tiro o il passaggio l'eroe restava fermo
   mentre tutti gli altri correvano (da 12, 7,5 e 4 u/s a zero), poi ripartiva col gesto. Due cause in src/12: a fine costruzione
   il ciclo dell'eroe lo salta (lo guida l'esecutore) e l'esecutore, chiudendo, non lo muove; arrivato sul suo punto l'animOne
   dell'eroe smorzava la velocita' senza spostarlo.
   Misura: film-1700 (partita vera a passo fisso 30 fps, corpi accesi), conta i fotogrammi dell'esito (hl_result) in cui l'eroe
   passa da oltre 3 u/s a meno di 0,3 mentre gli altri corpi in moto continuano (velocita' media degli altri almeno meta' di prima:
   l'attacco del rallenty rallenta tutti insieme ed e' voluto).
   Giro 2329: dopo il gol, nell'attesa dell'esultanza, nessuno guidava l'eroe: si bloccava da 5,6 u/s a meta' passo (seme 1).
   Due bracci sulle stesse partite: verde (gioco) e rosso (window.__CPM_NO_G2328 e __CPM_NO_G2329).
   Giro 2330: partendo da fermo l'eroe accelerava fino a 3 u/s in posa da fermo: conta i fotogrammi oltre 1,8 u/s con riposo > 0,5.
   GIUDICA: verde 0 fermate e 0 pattinate · rosso almeno 2 fermate e 3 pattinate. USO: node eroe-fermo-2328.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__EF2328=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];
A.forEach((a,i)=>{if(!a||!a.root)return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
o.push([i,a.proc&&a.proc._isHero?1:0,a._isGk?1:0,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3),a.idle?+a.idle.getEffectiveWeight().toFixed(2):0]);});
window.__EF2328A.push({p:window.__CPM_PHASE?window.__CPM_PHASE():'',o});}catch(e){}return 0;};`;
const SEMI = (process.env.CPM_SEMI || '1,6,16').split(',');
function film(seme, flags) {
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/eroe-fermo-2328-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__EF2328', CPM_ARRAY: '__EF2328A', CPM_OUT: out, CPM_SEME: seme, CPM_HL: '1', CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '230', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A) {
  let n = 0, tot = 0, np = 0; const ex = [], ep = [];
  const mp = fr => new Map(fr.map(q => [q[0], q]));
  for (let k = 2; k < A.length; k++) { if (A[k].p !== 'hl_result' || A[k - 1].p !== 'hl_result' || A[k - 2].p !== 'hl_result') continue;
    const PP = mp(A[k - 2].o), P = mp(A[k - 1].o), s = (a, b) => Math.hypot(a[3] - b[3], a[4] - b[4]) * 30;
    const h = A[k].o.find(q => q[1]); if (!h || !P.has(h[0]) || !PP.has(h[0])) continue; tot++;
    const v0 = s(P.get(h[0]), PP.get(h[0])), v = s(h, P.get(h[0]));
    let o0 = 0, o1 = 0, c = 0; for (const q of A[k].o) { if (q[1] || !P.has(q[0]) || !PP.has(q[0])) continue; const x0 = s(P.get(q[0]), PP.get(q[0])); if (x0 > 1.5) { o0 += x0; o1 += s(q, P.get(q[0])); c++; } }
    if (v > 1.8 && v < 12 && h[5] > 0.5) { np++; if (ep.length < 6) ep.push(`f${k} ${v.toFixed(1)} u/s riposo ${h[5]}`); }/* giro 2330: corre in posa da fermo */
    if (v0 > 3 && v < 0.3 && c >= 2 && o1 >= 0.5 * o0) { n++; if (ex.length < 6) ex.push(`f${k} ${v0.toFixed(1)}->${v.toFixed(1)} (altri ${(o0 / c).toFixed(1)}->${(o1 / c).toFixed(1)})`); } }
  return { n, tot, ex, np, ep };
}
console.log('[eroe-fermo-2328] l\'eroe non si inchioda sul tiro o sul passaggio, partita vera');
const LAVORI = SEMI.flatMap(s => [() => film(s, ''), () => film(s, '__CPM_NO_G2328,__CPM_NO_G2329,__CPM_NO_G2330')]);
const bracci = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; bracci[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri(), corri()]); }/* tre film alla volta: sei insieme finiscono la memoria */
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
let nV = 0, nR = 0, tV = 0, tR = 0, pV = 0, pR = 0;
SEMI.forEach((s, j) => { const v = misura(bracci[2 * j]), r = misura(bracci[2 * j + 1]); tV += v.tot; tR += r.tot; nV += v.n; nR += r.n; pV += v.np; pR += r.np;
  console.log(`  seme ${s}: verde ${v.n} fermate ${v.ex.join(' ')} · rosso ${r.n} fermate ${r.ex.join(' ')} · pattina verde ${v.np} ${v.ep.join(' ')} rosso ${r.np} ${r.ep.join(' ')}`); });
console.log(`  fotogrammi dell'eroe verde ${tV} · rosso ${tR}`);
if (tV < 150 || tR < 150) { console.log('NON GIUDICATO: troppo pochi fotogrammi'); process.exit(2); }
const okV = nV === 0 && pV === 0, okR = nR >= 2 && pR >= 3;
console.log(`  fermate verde ${nV} · rosso ${nR} (rosso >= 2) · pattina verde ${pV} · rosso ${pR} (rosso >= 3) · rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde pulito: ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
