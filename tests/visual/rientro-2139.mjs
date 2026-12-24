#!/usr/bin/env node
/* [giro 2139, PO-2366] GUARDIANO — NEL CONTROPIEDE GLI AVVERSARI RIENTRANO VERSO LA LORO PORTA.
   Stessa sonda e stesse scene di contropiede-2138. MISURATO: gli avversari di movimento si spostavano verso la loro porta di 1,1-2,8 u in
   media mentre l'eroe ne correva 25, e solo 2-4 su 10 rientravano di oltre 3 u (gi125 k1: a fine esito nessuno fra l'eroe e la porta).
   Per scena: avanzata media verso la loro porta >= 5 u e almeno 6 su 10 rientrati di oltre 3 u. Verde: tutte le scene giudicate (almeno 3).
   Rosso CPM_ROSSO=1 (__CPM_NO_G2139): almeno 2 scene bocciate. ~3 minuti a braccio.
   (sotto, la nota del giro 2138 da cui la sonda e' presa) */
/* [giro 2138, PO-2365] NEL CONTROPIEDE I COMPAGNI CORRONO AVANTI, IN CORSIE SEPARATE.
   MISURATO (misura-1887 + posizioni logiche dei 22 per fotogramma, esito riuscito, 5 s, scene gi22 k0 «Sprint e tiro», gi47 k0 «Assist al
   compagno», gi125 k1 «Avanza col pallone di corsa», gi29 k0 «Lancia il contropiede»): nell'esito i compagni avanzavano in media 0,5-6 u,
   fino a 5 su 9 restavano fermi, una punta tornava indietro di 13 u e davanti all'eroe c'erano 1-2 compagni. Ora la squadra avanza col
   fronte vero del gioco: punte su tre corsie in gioco, esterni larghi, mediano che accompagna, difesa che sale.
   Per scena (compagni di movimento, eroe escluso, dall'inizio alla fine dell'esito): avanzata media >= 8 u, nessuno indietro oltre 2 u (salvo la punta che parte 20 u oltre l'eroe e rientra in gioco),
   almeno 2 davanti all'eroe a fine esito. Verde: tutte le scene giudicate (almeno 3). Rosso CPM_ROSSO=1 (__CPM_NO_G2138): almeno 2 scene
   bocciate. ~3 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/rientro-2139' + (ROSSO ? '-rosso' : '');
const LISTA = process.env.CPM_LISTA || '22:0,47:0,125:1,29:0';
const INIT = `(function(){let n=0;const f=()=>{try{n++;const A=window.__REC2138;const ph=window.__CPM_PHASE?window.__CPM_PHASE():'';
if(A&&n%2===0&&ph==='hl_result'&&window.__CPM_PLPOS&&A.length<8000){const mp=window.__CPM_MP?window.__CPM_MP():[];const p=[];
for(let i=0;i<22;i++){const q=window.__CPM_PLPOS(i);const t=mp[i]||{};p.push(q?[t.t==='home'?1:0,t.gk?1:0,q.mx,q.my]:null);}
A.push({n,p,h:(window.__CPM_STATE&&window.__CPM_STATE().hero)||null});}}catch(e){}requestAnimationFrame(f);};requestAnimationFrame(f);})();`;
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: LISTA, CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '5', CPM_INIT: INIT, CPM_ARRAY: '__REC2138', CPM_FLAGS: ROSSO ? '__CPM_NO_G2139' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/array.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const A = JSON.parse(fs.readFileSync(OUT + '/array.json', 'utf8')) || [];
/* le scene si separano sui buchi del contatore di fotogrammi (fuori dall'esito non si registra): misura-1887 le gioca una dopo l'altra */
const scene = []; let cur = [];
for (const x of A) { if (!x || !x.h || !x.p) continue; const u = cur[cur.length - 1];
  if (u && x.n - u.n > 6) { scene.push(cur); cur = []; } cur.push(x); }
if (cur.length) scene.push(cur);
const nomi = LISTA.split(','), esiti = [];
scene.filter(s => s.length >= 8).forEach((s, si) => {
  const a = s[0], z = s[s.length - 1];
  const idx = []; for (let k = 0; k < 22; k++) { const q = a.p[k]; if (q && q[0] === 0 && q[1] === 0 && z.p[k]) idx.push(k); }
  if (idx.length < 6) return;
  const dx = idx.map(k => z.p[k][2] - a.p[k][2]), media = dx.reduce((p, c) => p + c, 0) / dx.length, rientrati = dx.filter(d => d > 3).length;
  const ok = media >= 5 && rientrati >= 6;
  esiti.push({ nome: nomi[si] || ('scena ' + si), media: +media.toFixed(1), rientrati, n: idx.length, ok });
});
console.log((ROSSO ? '[rosso] ' : '[verde] ') + esiti.map(e => `${e.nome}: avversari verso la loro porta ${e.media} u, rientrati ${e.rientrati}/${e.n} ${e.ok ? 'ok' : 'NO'}`).join(' · '));
if (esiti.length < 3) { console.log('❌ NON GIUDICATO: meno di 3 scene di contropiede misurate'); process.exit(2); }
const bocciate = esiti.filter(e => !e.ok).length;
if (ROSSO) { if (bocciate >= 2) { console.log('✅ prova del rosso riuscita: senza la correzione gli avversari non rientrano'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (bocciate) { console.log('❌ in ' + bocciate + ' contropiede gli avversari non rientrano'); process.exit(2); }
console.log('✅ nel contropiede gli avversari rientrano verso la loro porta');
