#!/usr/bin/env node
/* [giro 2142, PO-2369] GUARDIANO — «SPAZZA VIA IL PERICOLO» E' UNA SPAZZATA, E SOLO DOVE C'E' UN PERICOLO.
   Visto in partita vera (film-1700, seme 227 notte, politica «first», highlight 3 «Chiusura immediata» riuscita): il titolo dell'esito diceva
   «Spazza via il pericolo» ma l'eroe teneva il pallone fra i piedi e l'avversario gli tornava addosso; e il pallone stava a 84 su 100, sulla
   trequarti avversaria, dove non c'e' niente da spazzare.
   A (banco, misura-1887, gi138:1 e gi31:0 riusciti, titolo forzato __CPM_OVL2142): l'eroe monta il calcio, il pallone parte al contatto
   (fase della clip >= 0,4), vola almeno 15 u lontano dalla nostra porta (x crescente) e l'eroe dopo il calcio non lo raggiunge (alla fine almeno 8 u).
   B (partita vera, seme 227 h3): il titolo non dice «Spazza via il pericolo» con il pallone oltre la meta' campo.
   Rosso CPM_ROSSO=1 (__CPM_NO_G2142): A senza calcio e B col titolo vecchio. ~3 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, BASE = process.env.CPM_OUT || 'out/spazza-2142' + (ROSSO ? '-rosso' : '');
const FL = (ROSSO ? '__CPM_NO_G2142,' : '') + '__CPM_OVL2142=Spazza via il pericolo';
const ra = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: BASE + '/a', CPM_LISTA: process.env.CPM_LISTA || '138:1,31:0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '7', CPM_FLAGS: FL, CPM_ARRAY: '__CPM_G2142L' } });
if (ra.status !== 0 || !fs.existsSync(BASE + '/a/scene.json')) { console.log('❌ SONDA A FALLITA'); process.exit(2); }
const S = JSON.parse(fs.readFileSync(BASE + '/a/scene.json', 'utf8')) || {};
const A = [];
for (const [nome, fr] of Object.entries(S)) {
  const R = (fr || []).filter(f => f && f.ph === 'hl_result' && f.bw && f.hw);
  if (R.length < 40) { A.push({ nome, ok: false, nd: 1 }); continue; }
  /* partenza: primo fotogramma in cui il pallone si allontana dall'eroe di oltre 2 u in avanti */
  const i0 = R.findIndex(f => f.bw[0] - f.hw[0] > 2 && f.bw[1] > 0.5);
  const x0 = i0 >= 0 ? R[Math.max(0, i0 - 1)].bw[0] : null;
  const vola = i0 >= 0 ? Math.max(...R.slice(i0).map(f => f.bw[0])) - x0 : 0;
  const u = R[R.length - 1], segue = i0 >= 0 ? Math.hypot(u.hw[0] - u.bw[0], u.hw[1] - u.bw[2]) : 0; /* [giro 3543] dopo il calcio l'eroe sale di una decina di u con la squadra: si misura che non raggiunga il pallone (distanza alla fine) */
  A.push({ nome, vola: +vola.toFixed(1), segue: +segue.toFixed(1), ok: i0 >= 0 && vola >= 15 && segue >= 8 });
}
let L = []; try { L = JSON.parse(fs.readFileSync(BASE + '/a/array.json', 'utf8')) || []; } catch (e) {}
const cont = L.filter(x => x && x.v === 1 && x.g === 'kick'), ct = cont.length ? Math.min(...cont.map(x => x.ct)) : 0;
const calcio = cont.length > 0 && ct >= 0.4;
const INIT = `window.__T2142=()=>/spazza via il pericolo/i.test(document.body?document.body.innerText:'')?1:0;`;
const rb = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: BASE + '/b', CPM_SEME: '227', CPM_HL: '3', CPM_OGNI: '6', CPM_POLITICA: 'first', CPM_TOD: 'night', CPM_INIT: INIT, CPM_LEGGI: '__T2142,__CPM_BALL', CPM_FLAGS: ROSSO ? '__CPM_NO_G2142' : '' } });
if (rb.status !== 0 || !fs.existsSync(BASE + '/b/indice.json')) { console.log('❌ SONDA B FALLITA'); process.exit(2); }
const I = (JSON.parse(fs.readFileSync(BASE + '/b/indice.json', 'utf8')) || []).filter(x => x.ph === 'hl_result' && x.v);
const tit = I.filter(x => x.v.__T2142 === 1).length, bx = I.length ? (I[0].v.__CPM_BALL || {}).x : null;
console.log((ROSSO ? '[rosso] ' : '[verde] ') + 'A: ' + A.map(e => e.nd ? `${e.nome} non giudicata` : `${e.nome}: pallone via di ${e.vola} u, alla fine dista ${e.segue} u dall'eroe ${e.ok ? 'ok' : 'NO'}`).join(' · ')
  + ` · calcio montato ${cont.length ? 'si' : 'no'}, partenza alla fase ${ct.toFixed(2)} · B: seme 227 h3 pallone a ${bx}, titolo «Spazza via» in ${tit} fotogrammi su ${I.length}`);
if (A.length < 2 || A.some(e => e.nd) || I.length < 10 || bx == null || bx < 50) { console.log('❌ NON GIUDICATO'); process.exit(2); }
const okA = A.every(e => e.ok) && calcio, okB = tit === 0;
if (ROSSO) { if (!A.some(e => e.ok) && !calcio && tit > 0) { console.log('✅ prova del rosso riuscita: senza la correzione niente calcio e titolo sbagliato'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (!okA) { console.log('❌ la spazzata non si vede'); process.exit(2); }
if (!okB) { console.log('❌ «Spazza via il pericolo» sulla trequarti avversaria'); process.exit(2); }
console.log('✅ la spazzata si gioca davvero e il titolo segue il campo');
