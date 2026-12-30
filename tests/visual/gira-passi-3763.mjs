#!/usr/bin/env node
/* [giri 3763 e 3764, PO-3990 e PO-3991] GUARDIANO «chi si gira muove i piedi, e a fine passo il piede non striscia».
   Banco di pattinamento-451 (corpi accesi, notte), scene gi64 «colpo di testa» (l'eroe si volta verso il pallone in arrivo) e gi112, esito riuscito e fallito.
   Per ogni fotogramma con radice ferma e regola dei passi attiva legge i due piedi DISEGNATI a terra che si spostano oltre 0,5 m/s:
   A (3763) = eroe prima dell'esito, punto di presa fermo ma piede disegnato a piu' di 2 cm da li' = corpo che gira come una statua;
   B (3764) = tutti i corpi, punto di presa che si sposta di 1-30 cm col piede gia' a terra = atterraggio strisciato.
   GIUDICA: verde A <= 25 cm in tutto e B <= 0,6 x rosso · rosso (__CPM_NO_G3763 + __CPM_NO_G3764) A >= 60 cm.
   Due bracci insieme, circa 90 s. USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(DIR, 'out', 'pattinamento-451');
fs.mkdirSync(OUT, { recursive: true });
const SONDA = `window.__PD=[];window.__PDN=0;(()=>{let last=-1,D={};const v=(o)=>{const e=o.matrixWorld.elements;return [e[12],e[13],e[14]];};const g=()=>{requestAnimationFrame(g);try{const T=window.__CPM_SCENET;if(!window.__CPM_AV1029||T===last)return;const dt=T-last;last=T;
const ph=window.__CPM_PHASE(),gi=(window.__CPM_CURSIT()||{}).gi;let i=-1;for(const q of window.__CPM_AV1029()){i++;if(!q||!q.root||!q.root.visible||!q.proc)continue;const R=q.visualRoot||q.root;
if(q._oP!==R){q._oP=R;q._bP={};R.traverse(o=>{if(o.isBone&&/^(foot_l|foot_r|ball_l|ball_r|pelvis)$/i.test(o.name))q._bP[o.name.toLowerCase()]=o;});D[i]=null;}
const b=q._bP;if(!b.ball_l||!b.ball_r||!b.pelvis)continue;const p=q._p469;
const c={r:v(q.root),rl:[q.root.position.x,q.root.position.z],pr:[q.proc.position.x,q.proc.position.z],ry:q.root.rotation.y,L:v(b.ball_l),RR:v(b.ball_r),fL:v(b.foot_l),fR:v(b.foot_r),pel:v(b.pelvis),w:p?p.w:-1,why:p?p.why:'',pin:p?p.f.map(f=>f.pin?[f.pin.x,f.pin.z]:0):0};
const a=D[i];D[i]=c;if(!a||dt<=0)continue;const d=(x,y,k,j)=>+(100*Math.hypot(x[k]-y[k],x[j]-y[j])).toFixed(1);const rr=d(c.r,a.r,0,2);if(rr/100/dt>0.3||c.w<1)continue;
const L=d(c.L,a.L,0,2),Q=d(c.RR,a.RR,0,2),lo=Math.min(c.L[1],c.RR[1]);
for(const [s,k] of [['L',L],['R',Q]]){const y=(s==='L'?c.L:c.RR)[1]-c.r[1];if(y<0.06&&k/100/dt>0.5){const n=s==='L'?0:1,P0=a.pin&&a.pin[n],P1=c.pin&&c.pin[n];window.__PD.push({gi,ph,t:+T.toFixed(2),i,eroe:!!q.proc._isHero,piede:s,cm:k,pin:P0&&P1?d(P0,P1,0,1):null,scarto:P1?+(100*Math.hypot(P1[0]-(s==='L'?c.fL:c.fR)[0],P1[1]-(s==='L'?c.fL:c.fR)[2])).toFixed(1):null});}}
}}catch(e){window.__PDE=String(e);}};requestAnimationFrame(g);})();`;
const fileSonda = path.join(OUT, 'sonda-3763.js'); fs.writeFileSync(fileSonda, SONDA);
const braccio = (nome, x) => new Promise(ok => {
  const c = spawn(process.execPath, [path.join(DIR, 'pattinamento-451.mjs'), 'tiro'], { cwd: DIR, env: { ...process.env, CPM_GI451: '64,112', CPM_PER_PAGINA: '9', CPM_SONDA451: fileSonda, CPM_TAG: 'g3763-' + nome, CPM_X455: JSON.stringify(x) }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; c.stdout.on('data', d => { log += d; }); c.stderr.on('data', d => { log += d; });
  c.on('exit', cod => { const f = path.join(OUT, `tiro-cpu1-g3763-${nome}.json`); let r = null;
    try { const j = JSON.parse(fs.readFileSync(f)); fs.unlinkSync(f); const pd = (j.esec.find(e => e.fam === 'sonda') || {}).pd, viste = j.esec.filter(e => e.v).length; if (pd && viste === 4) {
      const A = pd.filter(r => r.eroe && r.ph !== 'hl_result' && r.pin != null && r.pin < 0.5 && r.scarto > 2), B = pd.filter(r => r.pin > 1 && r.pin < 30 && r.cm < 30), cm = L => Math.round(L.reduce((a, r) => a + r.cm, 0));
      r = { A: cm(A), B: cm(B), nA: A.length, nB: B.length }; } } catch (e) {}
    console.log(`  ${nome}: ${r ? `giro da statua ${r.A} cm (${r.nA} appoggi) · atterraggio strisciato ${r.B} cm (${r.nB})` : 'NON GIUDICATO, uscita ' + cod + ' ' + log.split('\n').filter(Boolean).slice(-3).join(' | ').slice(0, 300)}`); ok(r); });
});
const due = async () => { const [v, r] = await Promise.all([braccio('verde', {}), braccio('rosso', { __CPM_NO_G3763: 1, __CPM_NO_G3764: 1 })]); if (!v || !r) return { ng: 1 };
  return { v, r, ok: v.A <= 25 && r.A >= 60 && v.B <= 0.6 * r.B }; };
let e = await due(); if (e.ng) { console.log('  una sola ripetizione: un braccio non giudicato'); e = await due(); }
if (e.ng) { console.log('❌ gira-passi-3763 NON GIUDICATO'); process.exit(2); }
console.log(`${e.ok ? '✅ gira-passi-3763 VERDE' : '❌ gira-passi-3763 ROSSO'}: giro da statua ${e.v.A} cm (verde max 25) contro ${e.r.A} (rosso min 60) · atterraggio ${e.v.B} cm contro ${e.r.B} (max 0,6 del rosso)`);
process.exit(e.ok ? 0 : 1);
