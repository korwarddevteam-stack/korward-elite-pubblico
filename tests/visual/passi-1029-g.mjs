#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 10:15 «giocatori o personaggi 3D che si muovono sul posto senza alcun senso»] GUARDIANO DEI PASSI
   SUL POSTO NEGLI HIGHLIGHTS. Lancia due volte la sonda passi-partita-1029.mjs (partita vera, corpi accesi, 412x915): braccio verde e
   braccio rosso (__CPM_NO_G1029P, la clip «idle» di prima), in parallelo, CPM_T1029 secondi reali ciascuno (default 150 = tre highlights).
   Grandezza: secondi-corpo «sul posto» (bacino fermo entro 0,15 in 1,5 s, un piede che fa piu' di 0,25 o si alza due volte, corpo sullo
   schermo) diviso secondi-corpo misurati, nella fase di SCELTA (hl_choose), dove tutti aspettano fermi.
   VERDE: quota <= 5% con almeno 60 secondi-corpo misurati (meno = non giudicato = rosso), nessun errore di pagina, clip calmata almeno
   una volta, piedi di chi aspetta <= 0,02 in 1,5 s. ROSSO: quei piedi fanno almeno 0,06 (il difetto torna). */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const T = process.env.CPM_T1029 || '150';
const corri = (rosso, arb) => new Promise(ok => { const p = spawn(process.execPath, [new URL('./passi-partita-1029.mjs', import.meta.url).pathname, T], { env: { CPM_MIS_MIN: '70', ...process.env, ...(rosso ? { CPM_ROSSO1029: '1' } : {}), ...(arb ? { CPM_ROSSO_ARB: '1' } : {}) }, stdio: ['ignore', 'pipe', 'pipe'] });
  let o = ''; p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', c => ok({ c, o })); });
/* [rossi del treno 23/12, corsa 51297044317] I TRE BRACCI UNO DOPO L'ALTRO. In parallelo, sul runner (due core, piu' guardiani insieme), i
   fotogrammi coi corpi accesi arrivavano a piu' di un secondo l'uno dall'altro: la misura azzera la coda di un corpo dopo 1 s senza fotogrammi
   (e' la sua regola contro velocita' x intervallo), quindi in 16 s di scelta misurava 6 secondi-corpo e il sobbalzo dell'arbitro (un periodo
   di 0,98 s) non si vedeva mai: «rosso arbitro 0». Da soli i fotogrammi tornano sotto il secondo. Soglie e misura invariate. */
const v = await corri(false), r = await corri(true), ra = await corri(false, true);
/* [rossi del treno grande 23/12] terzo braccio: l'arbitro col sobbalzo procedurale di prima (__CPM_NO_G1501). Misurato: l'arbitro da solo
   faceva 7-8 dei secondi-corpo sul posto su 100 in scelta (bacino e piedi su e giu' di 6,5 cm insieme); con la correzione 0. */
const leggi = f => { try { return JSON.parse(fs.readFileSync(new URL('./out/passi-1029/' + f, import.meta.url))); } catch (e) { return null; } };
const V = leggi('partita.json'), R = leggi('partita-rosso.json');
const q = X => X && X.tot && X.tot.hl_choose ? { mis: +X.tot.hl_choose.toFixed(1), quota: +(((X.flag && X.flag.hl_choose) || 0) / X.tot.hl_choose).toFixed(3) } : { mis: 0, quota: null };
const RA = leggi('partita-arb.json');
/* [giro 3823] LA QUOTA GUARDA CHI NON E' IN GUARDIA. Corsa 52667415963: verde 13,9%, tutto di due avversari davanti al pallone nella clip di guardia (mx-defend-ready), che si muove
   sulle punte apposta; la quota dipendeva da quante scene si misuravano (sul banco 4,7% con 238 secondi-corpo, sul runner 13,9% con 79: gli stessi 11 secondi). La soglia del 5% resta, sugli
   altri corpi; chi e' in guardia ha il suo limite: piedi al massimo 0,6 u in 1,5 s (misurato sotto 0,5). */
const g = X => { const t = (X && X.totG && X.totG.hl_choose) || 0, f = (X && X.flagG && X.flagG.hl_choose) || 0, T = ((X && X.tot && X.tot.hl_choose) || 0) - t, a = (X && X.strG && X.strG.hl_choose) || []; return { s: +t.toFixed(1), quota: T > 0 ? +((((X.flag || {}).hl_choose || 0) - f) / T).toFixed(3) : null, altri: +T.toFixed(1), piedi: a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(3) : 0 }; };
const gv = g(V); console.log('in guardia', JSON.stringify(gv), 'rosso', JSON.stringify(g(R)));
const qv = q(V), qr = q(R), qa = q(RA);
const arb = X => X && X.tot && X.tot.hl_choose ? +((((X.flagArb && X.flagArb.hl_choose) || 0) / X.tot.hl_choose).toFixed(3)) : null;
const av = arb(V), aa = arb(RA); const esc = X => X && X.arbY && X.arbY.n >= 20 ? +(X.arbY.max - X.arbY.min).toFixed(3) : null, ev = esc(V), ea = esc(RA);/* [25/12] escursione della quota dell'arbitro in scelta, letta alla fonte: il corpo spesso non e' disegnato */
const ok = { misurato: qv.mis >= 60, quota: gv.quota != null && gv.altri >= 40 && gv.quota <= 0.05, guardia: gv.piedi <= 0.6, errori: !!V && V.pageerror.length === 0, calmata: !!(V && V.idle1029 && V.idle1029.some(n => n > 0)) };
/* [giro 3761] strada media dei piedi in 1,5 s di chi sta fermo nella clip d'attesa. La quota sui corpi tutti non separava piu' (rosso 5-10%, atteso 12%): oggi molti
   avversari aspettano in guardia, dove la regola 1029 non agisce, e l'eroe respira a meta' velocita'. Misurato: verde 0,001 · rosso 0,123. */
const piedi = X => { const a = (X && X.strI && X.strI.hl_choose) || []; return a.length >= 60 ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(3) : null; };
const pv = piedi(V), pr = piedi(R); ok.piedi = pv != null && pv <= 0.02;
const rossoOk = qr.mis >= 60 && pr != null && pr >= 0.06;
console.log(`piedi di chi aspetta in scelta (strada in 1,5 s): verde ${pv} · rosso ${pr}`);
ok.arbitro = av != null && av <= 0.005 && ev != null && ev <= 0.01; const arbOk = ea != null && ea >= 0.05;
console.log(`arbitro sul posto in scelta: verde ${av}, escursione ${ev} · rosso arbitro ${aa}, escursione ${ea} (${arbOk ? 'rosso come atteso' : 'NON ROSSO'})`);
console.log(JSON.stringify({ verde: { ...qv, idle1029: V && V.idle1029, esito: V && V.flag, pageerror: V && V.pageerror }, rosso: { ...qr, esito: R && R.flag }, uscite: [v.c, r.c] }));
for (const [n, X] of [['verde', v], ['rosso', r], ['arbitro', ra]]) { const l = (X.o.match(/cadenza in scelta[^\n]*/) || [])[0]; console.log(`${n} ${l || 'cadenza non stampata'}`); }
if (v.c || r.c || ra.c) console.log(v.o.slice(-600), r.o.slice(-600), ra.o.slice(-600));
/* fasi viste da ogni braccio (secondi reali:fase): senza, un braccio che non arriva alla scelta (mis 0) non dice dove si e' fermato */
for (const [n, X] of [['verde', V], ['rosso', R], ['arbitro', RA]]) console.log(`fasi ${n}:`, X ? (X.fasi || []).join(' ') + ' · tot ' + JSON.stringify(Object.fromEntries(Object.entries(X.tot || {}).map(([k, x]) => [k, +x.toFixed(1)]))) : 'nessun esito');
console.log('esiti', JSON.stringify(ok), 'rosso', rossoOk ? 'ok' : 'NON ROSSO');
const tutti = Object.values(ok).every(Boolean) && rossoOk && arbOk;
console.log(tutti ? `✅ passi-1029 VERDE: sul posto in scelta, fuori dalla guardia, ${(gv.quota * 100).toFixed(1)}% (rosso ${(qr.quota * 100).toFixed(1)}%)` : '❌ passi-1029 ROSSO');
process.exit(tutti ? 0 : 1);
