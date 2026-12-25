#!/usr/bin/env node
/* [giro 2143, PO-2370] GUARDIANO — IL DIFENSORE CHE MURA IL TIRO DEL COMPAGNO E' DAVANTI A LUI QUANDO CALCIA.
   Visto in partite vere (film-1700, politica «assist», notte, seme 230 h2 e seme 231 h2 «Uno-due con HOWARD», tiro del compagno murato):
   mentre il compagno controllava nessuno gli stava davanti e al calcio il difensore del muro (giro 726) entrava in scivolata da fuori
   quadro, 4-9 u di lato o alle spalle, col pallone gia' partito. Ora il difensore piu' vicino al punto di chiusura gli va incontro dal
   passaggio dell'eroe e chiude la linea verso la porta.
   Per highlight: nel fotogramma in cui il compagno monta il calcio, distanza dal punto 2,2 u davanti a lui (verso il centro della porta)
   dell'avversario di movimento piu' vicino. Verde <= 2 u in ogni highlight. Rosso CPM_ROSSO=1 (__CPM_NO_G2143): > 3 u in ogni
   highlight. ~2 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, BASE = process.env.CPM_OUT || 'out/muro-compagno-2143' + (ROSSO ? '-rosso' : '');
const LISTA = (process.env.CPM_LISTA || '230:2,231:2').split(',');
const INIT = `window.__R2143=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];for(const a of AV){if(!a||!a.proc||a._isGk)continue;const p=a.proc.position;r.push([+p.x.toFixed(2),+p.z.toFixed(2),a._gName||'',a.proc._isHero?1:0,a._team||'']);}return r;}catch(e){return null}};`;
const GL = 48.6, esiti = [];
for (const v of LISTA) { const [seme, hl] = v.split(':'), OUT = BASE + '/' + seme + '-' + hl;
  const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_SEME: seme, CPM_HL: hl, CPM_OGNI: '2', CPM_POLITICA: 'assist', CPM_TOD: 'night', CPM_INIT: INIT, CPM_LEGGI: '__R2143', CPM_FLAGS: ROSSO ? '__CPM_NO_G2143' : '' } });
  if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA su ' + v); process.exit(2); }
  const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).filter(x => x.ph === 'hl_result' && Array.isArray(x.v && x.v.__R2143));
  let d = null;
  for (let i = 0; i < I.length && d == null; i++) { const R = I[i].v.__R2143; const k = R.find(a => !a[3] && a[2] === 'kick' && a[4] === 'home' && I.slice(0, i).some(f => f.v.__R2143.some(b => !b[3] && b[2] === 'receive' && Math.hypot(b[0] - a[0], b[1] - a[1]) < 1.5)));
    if (!k) continue; const gx = GL - k[0], gz = -k[1], gl = Math.hypot(gx, gz) || 1, qx = k[0] + gx / gl * 2.2, qz = k[1] + gz / gl * 2.2;
    d = Math.min(...R.filter(a => a[4] === 'away').map(a => Math.hypot(a[0] - qx, a[1] - qz))); }
  esiti.push({ v, d, ok: d != null && d <= 2, rosso: d != null && d > 3 }); }
console.log((ROSSO ? '[rosso] ' : '[verde] ') + esiti.map(e => `seme ${e.v}: difensore a ${e.d == null ? '?' : e.d.toFixed(2)} u dal punto davanti al tiratore ${e.ok ? 'ok' : 'NO'}`).join(' · '));
if (esiti.some(e => e.d == null)) { console.log('❌ NON GIUDICATO: calcio del compagno non trovato'); process.exit(2); }
if (ROSSO) { if (esiti.every(e => e.rosso)) { console.log('✅ prova del rosso riuscita: senza la correzione il difensore arriva da lontano'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (esiti.some(e => !e.ok)) { console.log('❌ il difensore del muro non e\' davanti al compagno quando calcia'); process.exit(2); }
console.log('✅ il tiro del compagno e\' murato da chi gli sta davanti');
