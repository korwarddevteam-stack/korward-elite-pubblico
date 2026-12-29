#!/usr/bin/env node
/* GUARDIANO giro 1621 (PO-1848) — COL PORTIERE ADDOSSO AL TIRATORE UN TIRO FUORI ESCE COMUNQUE DI POCO.
   Mappa del 23/12 (tiri-367): «gi0 pallonetto: esce a 7,45 m dal palo da 8 m». Succede quando il portiere sta a 2-4 u dal pallone: nessun
   punto vicino al palo era «libero» e il bersaglio si allargava fino a 8 m. La sonda mette il portiere li' nel fotogramma del calcio
   (window.__CPM_GK1621, solo ?cpmtest=1) su quattro tiri fuori (tre scene, la volee con due distanze) e misura il pallone con lo strumento di misura-367 (mesh, corpi accesi).
   VERDE, ogni tiro: esito «wide», mai in porta, scarto dal palo all'uscita <= tetto del giro 367 + 0,35, e il pallone sotto i 2 u di quota non
   passa mai a meno di 0,8 u dal portiere (accanto, non attraverso). ROSSO (__CPM_NO_G1621): almeno 3 tiri su 4 oltre il tetto + 0,35.
   [giro 3564] dal giro 3512 gi0 parte da 14 m e il caso (portiere addosso, tiro da 8 m) non c'era piu': nei DUE bracci si rimette la zona di partenza di prima (__CPM_NO_G3512) e si
   spegne la deviazione del difensore (__CPM_NO_G628): il portiere spostato dalla prova finiva sul difensore che devia, e si misurava la deviazione.
   [giro 3566] il rosso spegne anche __CPM_NO_G3566: da 12 m il tiro non esce piu' largo, ma il riflesso del portiere andava sulla strada del pallone (0,13 e 0,65 u dal corpo).
   Un tiro non giudicabile e' rosso. ~2 min.   CPM_CHROME=… node tiro-portiere-1621.mjs   (CPM_SOLO=verde|rosso · CPM_FOTO=cartella) */
import { startServer } from './lib/harness.mjs'; import { tiro, misura } from './misura-367.mjs';
const SCENE = [['0', '2', 'pallonetto', { dx: 2.6, dz: -1.5 }], ['1', '0', 'volee', { dx: 3.0, dz: -1 }], ['1', '0', 'volee-vicina', { dx: 3.4, dz: 0 }], ['0', '0', 'uno-contro-uno', { dx: 2.6, dz: -1.5 }]];
/* [giro 3590 PO-3817] il pallone visto a 1,22 u al caricamento e a 0,92 al calcio: il riflesso del giro 223 faceva lo stesso il suo passo verso il pallone (0,84 u; sul computer di GitHub 0,79) */
const SOGLIA = ['0', '2', 'pallonetto-soglia', { dx: 2.6, dz: -1.53 }];
const TETTO = d => Math.min(4.0, Math.max(1.5, 1.0 + 0.10 * d)), SOLO = process.env.CPM_SOLO || '';
const srv = await startServer(), port = srv.address().port, lavori = [], motivi = []; let nx = 0, larghi = 0;
for (const br of ['verde', 'rosso']) if (!SOLO || SOLO === br) for (const s of SCENE) lavori.push([br, ...s]);
if (SOLO !== 'rosso') lavori.push(['verde', ...SOGLIA]); if (SOLO !== 'verde') lavori.push(['rosso3590', ...SOGLIA]);
if (process.env.CPM_FAM) lavori.splice(0, 99, ...lavori.filter(l => l[3] === process.env.CPM_FAM));
await Promise.all([0, 1, 2].map(async () => { while (nx < lavori.length) {
  const [br, gi, ai, fam, gk] = lavori[nx++]; const op = { tempoScena: true, prima: 0.3, giri: 4, fedele: true, gk1621: gk, no1621: br === 'rosso', no3590: br !== 'verde', no3566: br === 'rosso', no3512: true, no628: true, foto: process.env.CPM_FOTO ? `${process.env.CPM_FOTO}/1621-${fam}-${br}.png` : null };
  let o = await tiro(null, port, { gi, ai, fam }, op); if (o.skip && /^errore/.test(o.skip)) o = await tiro(null, port, { gi, ai, fam }, op);
  const m = misura(o), chi = `${br} gi${gi} ${fam}`;
  if (m.nonGiud || m.nonLinea) { motivi.push(`${chi}: non giudicato (${m.nonGiud || 'non arriva alla linea'})`); console.log(`  [${chi}] non giudicato ${m.nonGiud || ''}`); continue; }
  const T = (o.R || []).filter(r => r.at && r.aT >= 0 && r.gx != null && r.by < 2), corpo = T.length ? Math.min(...T.map(r => Math.hypot(r.bx - r.gx, r.bz - r.gz))) : null;
  /* [giro 3592] il passo verso il pallone si misura per quello che e': quanto il corpo si e' spostato di lato verso la strada del pallone, dal calcio a quando gli passa accanto. La distanza da sola
     dipendeva anche da quanto il pallone gli passava gia' vicino al calcio (GitHub: 0,90 u senza nessun passo). */
  const vic = T.length ? T.reduce((a, r) => Math.hypot(r.bx - r.gx, r.bz - r.gz) < Math.hypot(a.bx - a.gx, a.bz - a.gz) ? r : a) : null, passo = vic ? +((vic.gz - T[0].gz) * Math.sign(vic.bz - vic.gz)).toFixed(3) : null;
  if (/soglia/.test(fam)) console.log(`  [${chi}] passo di lato verso il pallone ${passo} u · traccia ${T.slice(0, 6).map(r => [r.aT, r.bx, r.bz, r.gx, r.gz].join(',')).join(' | ')}`);
  console.log(`  [${chi}] pallone ${m.kx};${m.kz} · da ${m.dist} m · esce a ${m.lato} m dal palo (tetto ${TETTO(m.dist).toFixed(2)}) · dal portiere almeno ${corpo == null ? '—' : corpo.toFixed(2)} u · bersaglio ${JSON.stringify(o.w367)} · portiere ${JSON.stringify(o.arm229 || null)}`);
  const largo = m.lato > TETTO(m.dist) + 0.35;
  if (br === 'rosso3590') { if (!(passo != null && passo >= 0.1)) motivi.push(`${chi}: il difetto non si vede (passo ${passo} u, servono 0,1)`); continue; }
  if (fam === 'pallonetto-soglia' && !(passo != null && passo <= 0.05)) motivi.push(`${chi}: il portiere fa un passo verso il pallone (${passo} u, al massimo 0,05)`);
  if (br === 'rosso') { if (largo || (corpo != null && corpo < 0.8)) larghi++; continue; }
  if (largo) motivi.push(`${chi}: esce a ${m.lato} m dal palo da ${m.dist} m`);
  if (m.inRete || m.tipi.join() !== 'wide') motivi.push(`${chi}: l'esito cambia (${m.tipi.join('/')})`);
  if (corpo == null || corpo < 0.8) motivi.push(`${chi}: il pallone passa a ${corpo} u dal portiere`);
} }));
if (SOLO !== 'verde' && larghi < 3) motivi.push(`il rosso non riproduce: ${larghi} tiri su ${SCENE.length} larghi o attraverso il portiere (servono 3)`);
srv.close(); motivi.forEach(x => console.log('  · ' + x));
console.log(motivi.length ? '❌ tiro-portiere-1621 ROSSO' : `✅ tiro-portiere-1621 VERDE (verde + rosso: ${larghi} su ${SCENE.length} larghi o attraverso il portiere senza le correzioni)`); process.exit(motivi.length ? 1 : 0);
