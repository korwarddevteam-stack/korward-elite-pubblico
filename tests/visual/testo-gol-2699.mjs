#!/usr/bin/env node
/* [giro 2699, PO-2926] GUARDIANO — LA FRASE DEL GOL NOMINA IL COLPO GIUSTO.
   Banco, angoli del catalogo chiusi di testa e in gol: gi76 azione 2 («Colpo di testa sul primo palo») e gi6 azione 0 («Colpo di testa»),
   con la frase del gol imposta su «… perfetto» (__CPM_OUTTX_FORZA, solo sonde). Prima: «Destro perfetto — nessuna speranza!» su un
   colpo di testa. Verde: sullo schermo «Stacco perfetto» in entrambe e mai «Destro». Rosso CPM_ROSSO=1 (__CPM_NO_G2699): «Destro
   perfetto». ~2 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = "window.__T2699=()=>{try{const m=/(Destro|Sinistro|Stacco) perfetto/.exec(document.body.innerText||'');return m?m[1]:null;}catch(e){return null}};";
const OUT = `out/testo-gol-2699${ROSSO ? '-rosso' : ''}`;
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_LISTA: '76:2,6:0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '3', CPM_LEGGI: '__T2699', CPM_FLAGS: '__CPM_OUTTX_FORZA=perfetto' + (ROSSO ? ',__CPM_NO_G2699' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const S = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8'));
const esito = {};
for (const [k, fr] of Object.entries(S)) { const v = (fr || []).map(f => f.v && f.v.__T2699).filter(Boolean); esito[k] = v.length ? [...new Set(v)].join('+') : null; }
console.log(`${ROSSO ? '[rosso]' : '[verde]'} ${Object.entries(esito).map(([k, v]) => `gi${k}: ${v || 'nessuna frase'}`).join(' · ')}`);
const vals = Object.values(esito);
if (vals.length < 2 || vals.some(v => !v)) { console.log('❌ NON GIUDICATO: la frase del gol non si e\' vista in tutte le scene'); process.exit(2); }
if (ROSSO) { if (vals.some(v => /Destro/.test(v))) { console.log('✅ prova del rosso riuscita: senza la correzione il colpo di testa e\' un «destro»'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (vals.some(v => v !== 'Stacco')) { console.log('❌ la frase del gol non nomina il colpo di testa'); process.exit(2); }
console.log('✅ sul colpo di testa la frase dice «Stacco perfetto»');
