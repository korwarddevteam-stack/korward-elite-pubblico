#!/usr/bin/env node
/* [giro 2209 · PO-2436] GUARDIANO «le gambe partono col corpo» per compagni e avversari negli highlights (seguito di Antonio 24/12:
   «I piedi e le gambe non devono muoversi all'impazzata senza senso negli highlights»).
   Misurato: il compagno che corre a festeggiare il gol passa da 0 a 12 u/s in 0,2 s; la stima della velocita' (_spS, 6/s) restava
   indietro e a 9,5 u/s la corsa pesava 0,38: il corpo scivolava a gambe quasi ferme. Ora la stima sale a 16/s quando il corpo accelera.
   Misura: film-1700 (partita vera a passo fisso 30 fps, corpi accesi), semi 1 e 6, primo highlight. Solo i corpi con le ossa aggiornate
   a ogni fotogramma (__CPM_J469: cadenza 1 del LOD delle animazioni), giocatori di movimento senza gesto (ne' eroe ne' portieri).
   Fotogrammi di PARTENZA: velocita' vera fra 4 e 30 u/s e salita di almeno 2 u/s negli ultimi tre fotogrammi. Grandezza: stima della
   velocita' usata dalle gambe / velocita' vera (1 = le gambe sanno quanto corre il corpo).
   Due bracci sulle stesse partite: verde (gioco) e rosso (window.__CPM_NO_G2209 = stima a 6/s come prima; dal giro 2330 anche __CPM_NO_G2330, che accelera la stessa stima per l'eroe e altrimenti nasconde il difetto nel braccio rosso; e 2331-2333, che rampano le partenze dei difensori).
   GIUDICA: verde mediana >= 0,78 · rosso mediana <= 0,70 (il guardiano vede il difetto). Meno di 6 fotogrammi utili in un braccio = 2.
   USO: node partenze-2209.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__PART2209=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];
A.forEach((a,i)=>{if(!a||!a.root)return;for(let q=a.root;q;q=q.parent)if(q.visible===false)return;
o.push([i,a.proc&&a.proc._isHero?1:0,a._isGk?1:0,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3),a._gName?1:0,+(a._spS||0).toFixed(3),a._mx469?a._mx469.f:-1,a._mx469?a._mx469.c:-1]);});
window.__PART2209A.push(o);}catch(e){}return 0;};`;
const SEMI = (process.env.CPM_SEMI || '1,6').split(',');
function film(seme, flags) {
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/partenze-2209-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__PART2209', CPM_ARRAY: '__PART2209A', CPM_OUT: out, CPM_SEME: seme, CPM_HL: '1', CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '330', CPM_FLAGS: ['__CPM_J469', flags].filter(Boolean).join(',') } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A) {
  const prev = new Map(), storia = new Map(), L = [];
  A.forEach((fr, k) => { for (const q of fr) { const p = prev.get(q[0]); prev.set(q[0], [k, q]);
    if (!p || p[0] !== k - 1) { storia.set(q[0], []); continue; }
    const v = Math.hypot(q[3] - p[1][3], q[4] - p[1][4]) * 30, h = storia.get(q[0]) || []; h.push(v); storia.set(q[0], h);
    if (q[1] || q[2] || q[5] || h.length < 4) continue;
    if (!(q[8] === 1 && p[1][8] === 1 && q[7] !== p[1][7])) continue;
    if (v > 4 && v < 30 && v - h[h.length - 4] > 2) L.push(q[6] / v); } });
  return L;
}
console.log('[partenze-2209] le gambe sanno quanto corre il corpo quando parte, partita vera');
/* [giro 3644] due film alla volta (quattro finivano la memoria del banco). Il verde pretende anche il 3644: con __CPM_NO_G3644 la mediana verde scende a 0,63-0,73 e il guardiano e' rosso (CPM_ROSSO3644=1). */
const V44 = process.env.CPM_ROSSO3644 ? '__CPM_NO_G3644' : '', bracci = [];
for (const s of SEMI) bracci.push(...await Promise.all([film(s, V44), film(s, '__CPM_NO_G2209,__CPM_NO_G2330,__CPM_NO_G2331,__CPM_NO_G2332,__CPM_NO_G2333,__CPM_NO_G3644')]));
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
const V = [], R = [];
SEMI.forEach((s, j) => { const v = misura(bracci[2 * j]), r = misura(bracci[2 * j + 1]); V.push(...v); R.push(...r);
  console.log(`  seme ${s}: verde ${v.length} partenze · rosso ${r.length} partenze`); });
const med = L => { const s = [...L].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : null; };
const mV = med(V), mR = med(R);
console.log(`  verde stima/velocita' mediana ${mV == null ? '—' : mV.toFixed(2)} (${V.length}) · rosso ${mR == null ? '—' : mR.toFixed(2)} (${R.length})`);
if (V.length < 6 || R.length < 6) { console.log('NON GIUDICATO: partenze insufficienti'); process.exit(2); }
const okV = mV >= 0.78, okR = mR <= 0.70;
console.log(`  rosso vede il difetto (<= 0,70): ${okR ? 'si' : 'NO'} · verde (>= 0,78): ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
