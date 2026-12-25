#!/usr/bin/env node
/* [giro 2430, PO-2657] GUARDIANO — L'INTERCETTO PARTE AL PASSAGGIO, NON ALL'ARMO.
   Banco (misura-1887, esito fallito): gi27 «Triangolazione perfetta» azione 1 «Dai e vai» e gi121 «Triangolo veloce» azione 1 «Dai e vai
   subito». Il difensore dell'intercetto scivolava nel fotogramma in cui l'arco si arma, a 8-11 u dal pallone ancora fermo ai piedi
   dell'eroe, e restava a terra ad aspettarlo (src/12, ora in coda _dif343 fino al contatto; testimone __CPM_DIF343 «intercetto»).
   Misura: campione della prima clip di scivolata di un corpo non eroe contro il campione in cui il pallone si muove (oltre 0,5 logici).
   Verde: la scivolata parte al massimo 4 campioni prima del pallone (misurato 2 e 3). Rosso CPM_ROSSO=1 (__CPM_NO_G2430): almeno 12
   campioni prima su entrambe (misurato 21). ~3 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/intercetto-2430' + (ROSSO ? '-rosso' : '');
fs.rmSync(OUT, { recursive: true, force: true });
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: '27:1,121:1', CPM_ESITO: 'fail', CPM_OGNI: '3', CPM_FLAGS: ROSSO ? '__CPM_NO_G2430' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const S = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'));
let ok = true, n = 0;
for (const [k, L] of Object.entries(S)) {
  if (!L || !L.length) continue;
  const b0 = L[0].ball; let fb = null, ft = null;
  L.forEach((f, i) => { const b = f.ball; if (fb == null && b && Math.hypot(b.x - b0.x, b.y - b0.y) > 0.5) fb = i;
    for (const m of f.mate || []) if (ft == null && /tackle/.test(m.clip || '')) ft = i; });
  if (fb == null || ft == null) { console.log(`❌ NON GIUDICATO: ${k} (pallone ${fb}, scivolata ${ft})`); process.exit(2); }
  const anticipo = fb - ft; n++;
  console.log((ROSSO ? '[rosso] ' : '[verde] ') + `${k} · scivolata al campione ${ft}, pallone al ${fb}: anticipo ${anticipo}`);
  if (ROSSO ? anticipo < 12 : anticipo > 4) ok = false;
}
if (n < 2) { console.log('❌ NON GIUDICATO: scene mancanti'); process.exit(2); }
if (ROSSO) { if (ok) { console.log('✅ prova del rosso riuscita: senza la correzione il difensore scivola prima del passaggio'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (!ok) { console.log('❌ il difensore scivola ancora prima del passaggio'); process.exit(2); }
console.log('✅ l\'intercetto parte col passaggio');
