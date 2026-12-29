#!/usr/bin/env node
/* [giro 2616 · PO-2843] GUARDIANO «nell'esultanza nessun compagno si inchioda».
   Misurato (partite vere, semi 61 hl 1 e 68 hl 2, gol): all'inizio dell'esultanza i compagni non ancora partiti (o troppo lontani, o gia'
   arrivati) non li muoveva nessuno: chi correva a 5,4-7,5 u/s si fermava in un fotogramma e dopo 0,17 s ripartiva di colpo alla stessa
   velocita'. Misura: film-1700 (passo fisso 30 fps, corpi accesi), nell'esito, corpi di movimento non eroe: fotogrammi in cui la velocita'
   cade da oltre 5 u/s a meno di 1,2 u/s, misurata sul corpo guidato (proc): la radice disegnata che recupera un ritardo e' un'altra cosa. Due bracci sulle stesse partite: verde e rosso (window.__CPM_NO_G2616).
   [giro 3533] Il braccio rosso spegne anche il 3533: chi si scosta dalla vista sulla festa (3472) veniva spostato di 31 cm in un fotogramma (seme 61, sempre).
   GIUDICA: verde 0 · rosso almeno 2. Meno di 60 fotogrammi di corsa in un braccio = 2.
   USO: node inchiodati-2616.mjs  USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const INIT = `window.__IN2616=()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];const o=[];
A.forEach((a,i)=>{if(!a||!a.root||!a.proc||a._isGk||a._isRef||a.proc._isHero)return;let vis=true;for(let q=a.root;q;q=q.parent)if(q.visible===false){vis=false;break;}if(!vis)return;
o.push([i,+a.proc.position.x.toFixed(3),+a.proc.position.z.toFixed(3),+a.root.rotation.y.toFixed(3),a._locoName||'',a._mx469?a._mx469.f:-1,a._mx469?a._mx469.c:-1,a._gName?1:0]);});
window.__IN2616A.push({p:window.__CPM_PHASE?window.__CPM_PHASE():'',o});}catch(e){}return 0;};`;
const SEMI = (process.env.CPM_SEMI || '61:1:first:success:day,68:2:last:success:day,63:3:assist:success:night').split(',');
function film(seme, flags) {
  const [s, hl, pol, es, tod] = seme.split(':');
  return new Promise(res => {
    const out = fs.mkdtempSync('/tmp/inchiodati-2616-');
    const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__IN2616', CPM_ARRAY: '__IN2616A', CPM_OUT: out, CPM_SEME: s, CPM_HL: hl, CPM_POLITICA: pol,
        CPM_ESITO: es, CPM_TOD: tod, CPM_OGNI: '1', CPM_TUTTO: '1', CPM_MAXF: '320', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
    let err = ''; p.stderr.on('data', d => { err += d; });
    const t = setTimeout(() => p.kill('SIGKILL'), 560000);
    p.on('close', code => { clearTimeout(t); const f = path.join(out, 'array.json');
      if (code !== 0 || !fs.existsSync(f)) { console.log(`  seme ${seme}${flags.includes('2616') ? ' rosso' : ''}: film uscito ${code} ${err.split('\n').slice(-3).join(' | ')}`); res(null); return; }
      const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); });
  });
}
function misura(A) {
  let n = 0, f = 0; const ex = []; const prev = new Map();
  for (let k = 0; k < A.length; k++) { const fr = A[k]; const vivo = fr.p === 'hl_result';
    for (const r of fr.o) { const q = prev.get(r[0]); prev.set(r[0], { k, r });
      if (!vivo || !q || q.k !== k - 1) { if (q && q.k !== k - 1) prev.get(r[0]).v = null; continue; }
      const vx = (r[1] - q.r[1]) * 30, vz = (r[2] - q.r[2]) * 30, v = Math.hypot(vx, vz); const vp = q.v; prev.get(r[0]).v = v; if (vp == null || vp <= 5 || vp > 40) continue; n++;
      if (v < 1.2) { f++; if (ex.length < 4) ex.push(`f${k} c${r[0]} ${vp.toFixed(1)} -> ${v.toFixed(1)} u/s`); } } }
  return { n, f, ex };
}
console.log("[inchiodati-2616] nell'esultanza nessun compagno si inchioda, partita vera");
const LAVORI = SEMI.flatMap(s => [() => film(s, '__CPM_J469'), () => film(s, '__CPM_J469,__CPM_NO_G2616,__CPM_NO_G3533')]);
const bracci = new Array(LAVORI.length); { let q = 0; const corri = async () => { while (q < LAVORI.length) { const j = q++; bracci[j] = await LAVORI[j](); } };
  await Promise.all([corri(), corri(), corri()]); }/* tre film alla volta: sei insieme finiscono la memoria */
if (bracci.some(x => !x)) { console.log('NON GIUDICATO: un film non e\' partito'); process.exit(2); }
let nV = 0, nR = 0, fV = 0, fR = 0;
SEMI.forEach((s, j) => { const v = misura(bracci[2 * j]), r = misura(bracci[2 * j + 1]); nV += v.n; nR += r.n; fV += v.f; fR += r.f;
  console.log(`  seme ${s}: verde ${v.f}/${v.n} inchiodati ${v.ex.join(' · ')} | rosso ${r.f}/${r.n} ${r.ex.slice(0, 2).join(' · ')}`); });
if (nV < 60 || nR < 60) { console.log(`NON GIUDICATO: troppo pochi fotogrammi di corsa (verde ${nV}, rosso ${nR})`); process.exit(2); }
const okV = fV === 0, okR = fR >= 2; // il difetto e' raro: seme 68 f278 c9, 3 corse su 3
console.log(`  inchiodati verde ${fV} (0) · rosso ${fR} (>= 2) · rosso vede il difetto: ${okR ? 'si' : 'NO'} · verde pulito: ${okV ? 'si' : 'NO'}`);
console.log(okV && okR ? 'VERDE' : 'ROSSO'); process.exit(okV && okR ? 0 : 1);
