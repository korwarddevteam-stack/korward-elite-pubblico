#!/usr/bin/env node
/* [giro 2428, PO-2655] GUARDIANO — DOPO LA CONCLUSIONE I VICINI SEGUONO IL PALLONE.
   Partite vere (film-1700): seme 4 scena 3 (punizione parata) e seme 3 scena 3 (palo). Nell'esito i bersagli di reparto leggevano il
   pallone logico, fisso per tutta la scena: col pallone parato o respinto altrove il reparto restava piantato (src/12, blocco 2428,
   testimone __CPM_G2428).
   Misura: per ogni fotogramma di hl_result, fra i corpi di movimento (non eroe, non portiere, non arbitro) entro 14 u dal pallone
   disegnato, la quota di chi non si e' mosso (meno di 0,015 u dal campione prima) e non ha un gesto montato; si prende la mediana.
   Verde <= 0,33 su entrambe (misurato 0,17 e 0,13). Rosso CPM_ROSSO=1 (__CPM_NO_G2428) >= 0,45 su entrambe (misurato 0,56 e 0,67).
   ~2 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = 'window.__RZ2428=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];AV.forEach((a,i)=>{if(!a||!a.proc)return;const p=a.proc.position;r.push([i,+p.x.toFixed(3),+p.z.toFixed(3),a._gName&&a._gAct&&a._gAct.getClip?a._gAct.getClip().name:"",a.proc._isHero?1:0,a._isGk?1:0]);});return r;}catch(e){return null}};';
const SCENE = [['4', '3'], ['3', '3']];
let ok = true;
for (const [seme, hl] of SCENE) {
  const OUT = `out/vicini-seguono-2428-s${seme}-${hl}` + (ROSSO ? '-rosso' : '');
  const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: seme, CPM_HL: hl, CPM_OGNI: '3', CPM_LEGGI: '__RZ2428,__CPM_BALL', CPM_FLAGS: ROSSO ? '__CPM_NO_G2428' : '' } });
  if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
  const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).filter(f => f.ph === 'hl_result' && f.v && f.v.__RZ2428 && f.v.__CPM_BALL);
  const q = [];
  for (let k = 1; k < I.length; k++) {
    const B = I[k].v.__CPM_BALL, bx = B.x - 50, bz = (B.y - 50) * 0.68, A = new Map(I[k - 1].v.__RZ2428.map(a => [a[0], a]));
    let n = 0, tot = 0;
    for (const a of I[k].v.__RZ2428) { const b = A.get(a[0]); if (!b || a[4] || a[5] || a[0] >= 22 || Math.hypot(a[1] - bx, a[2] - bz) > 14) continue;
      tot++; if (Math.hypot(a[1] - b[1], a[2] - b[2]) < 0.015 && !a[3]) n++; }
    if (tot) q.push(n / tot);
  }
  if (q.length < 10) { console.log(`❌ NON GIUDICATO: seme ${seme} scena ${hl}, ${q.length} fotogrammi d'esito con corpi vicini`); process.exit(2); }
  q.sort((a, b) => a - b); const med = +q[Math.floor(q.length / 2)].toFixed(2);
  console.log((ROSSO ? '[rosso] ' : '[verde] ') + `seme ${seme} scena ${hl} · ${q.length} fotogrammi · quota mediana di vicini fermi ${med}`);
  if (ROSSO ? med < 0.45 : med > 0.33) ok = false;
}
if (ROSSO) { if (ok) { console.log('✅ prova del rosso riuscita: senza la correzione i vicini restano piantati'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (!ok) { console.log('❌ dopo la conclusione troppi vicini restano fermi'); process.exit(2); }
console.log('✅ dopo la conclusione i vicini seguono il pallone');
