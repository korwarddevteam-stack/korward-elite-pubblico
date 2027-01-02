#!/usr/bin/env node
/* [giro 4142 PO-4369 · Antonio 1/1/2027 «Niente, punteggio invariato»] PROVA «LE RIBATTUTE NON CAMBIANO LA PARTITA».
   La stessa partita intera (film-1700, orologio guidato, corpi accesi) giocata con la funzione accesa e con __CPM_NO_G4142: punteggio, minuti, lati e sorgenti
   dei gol, marcatori e scelte dell'eroe devono essere identici, la partita deve arrivare al fischio finale e non deve esserci nessun errore di pagina.
   Nel braccio acceso __CPM_RIB4142 fa diventare ribattuta ogni gol che puo' esserlo: e' il caso piu' severo. Uso: CPM_SEMI=1,2 node ribattute-uguali-4142.mjs */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SEMI = (process.env.CPM_SEMI || '1,2').split(',').map(Number), TETTO = +(process.env.CPM_TETTO || 500000);
const INIT = `window.__F42=[];setInterval(()=>{try{const s=window.__CPM_SCORE&&window.__CPM_SCORE(),f=window.__CPM_PHASE&&window.__CPM_PHASE();const q={f,s:s?JSON.stringify(s):null};window.__F42[0]=q;if(window.__CPM_EV)window.__F42[1]=(typeof window.__CPM_EV==='function'?window.__CPM_EV():window.__CPM_EV).filter(e=>/goal|fine/.test(JSON.stringify(e).slice(0,40)));}catch(e){}},200);`;
const gioca = (seme, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'u4142-')), t0 = Date.now(); let log = '';
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__CPM_G4142,__CPM_G2821,__F42', CPM_SEME: String(seme), CPM_CASO: '1', CPM_HL: '99', CPM_TETTO: String(TETTO), CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: flag } });
  p.stdout.on('data', d => log += d); p.stderr.on('data', d => log += d);
  p.on('exit', () => { let A = {}; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok({ A, log, s: ((Date.now() - t0) / 1000) | 0 }); }); });
const riga = (r) => { const F = r.A.__F42 || [], az = (r.A.__CPM_G2821 || []).map(q => [q.hl, q.min, q.sc, q.ok, q.key, q.kind].join('/')); return { finale: F[0] && F[0].s, fase: F[0] && F[0].f, gol: JSON.stringify((F[1] || []).map(({ t, ts, at, ...e }) => e)), az }; };
let rossi = 0, rib = 0, spa = 0;
for (const s of SEMI) { const [V, N] = await Promise.all([gioca(s, '__CPM_RIB4142'), gioca(s, '__CPM_NO_G4142')]), v = riga(V), n = riga(N);
  const G = V.A.__CPM_G4142 || [], r = G.filter(q => q.tipo === 'gol').length, z = G.length - r; rib += r; spa += z;
  const male = []; if (!v.finale || v.finale !== n.finale) male.push(`punteggio ${v.finale} contro ${n.finale}`); if (v.gol !== n.gol) male.push(`gol ${v.gol}\n contro ${n.gol}`);
  if (v.az.join() !== n.az.join()) male.push(`azioni ${v.az.join(' ')}\n contro ${n.az.join(' ')}`); for (const [k, q] of [['acceso', V], ['spento', N]]) { if (/ERRORE PAGINA/.test(q.log)) male.push(`${k}: ${q.log.match(/ERRORE PAGINA.*/)[0]}`); }
  if ((N.A.__CPM_G4142 || []).length) male.push('spento, ma il seguito e\' partito'); if (![v, n].every(q => /^(ended|ceremony)$/.test(q.fase))) male.push(`fine partita non raggiunta (${v.fase}, ${n.fase})`);
  console.log(`seme ${s}: ${v.finale} · azioni ${v.az.length} · ribattute ${r} · spazzate ${z} · ${V.s} s / ${N.s} s${male.length ? '\n  ❌ ' + male.join('\n  ❌ ') : ' · identica'}`); if (male.length) rossi++; }
console.log(rossi ? `❌ ribattute-uguali-4142 ROSSO (${rossi} partite su ${SEMI.length})` : `✅ ribattute-uguali-4142 VERDE (${SEMI.length} partite, ${rib} ribattute, ${spa} spazzate)`); process.exit(rossi ? 1 : 0);
