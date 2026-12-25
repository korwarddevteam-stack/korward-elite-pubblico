#!/usr/bin/env node
/* [giro 1881 · PO-2108] GUARDIANO: in ospedale e sul palco della beneficenza l'eroe sta in piedi con le braccia sciolte e saluta (prima: mani congiunte sulla pancia per tutta la scena).
   Corpi accesi, 10 s di scena a passi fissi di 1/30, ossa del corpo disegnato (__CPM_IMP863.mis1881), misure in larghezze di spalle.
   A riposo (nessun saluto, dopo 0,5 s): polsi distanti e bassi: mediana della distanza >= 1,0 e quota sotto la spalla >= 0,8 (il braccio intero misura circa una larghezza); ROSSO (__CPM_NO_G1881): distanza sotto 0,8.
   B saluto: la mano destra arriva sopra la spalla, resta su almeno 1 s, gomito piegato 50-140 gradi e polso piegato al massimo 45; ROSSO: mai sopra la spalla.
   C fluidita': il polso destro non fa piu' di 13 cm per passo (3,9 m/s) e non scatta: fra due passi la velocita' cambia al massimo di 3,5 cm per passo (misurato 1-2,7; le stesure che scattavano 4,5-7,8).
   D [giro 2017 · PO-2244, «Braccio storto nella scena 3d in ospedale con i bimbi»] «avanti» misurato dalla punta dei piedi. A riposo il polso sta davanti al gomito (mediana > 0: mai piegato al contrario); nel saluto
   pieno la mano sta davanti alla spalla (min > 0,1), il palmo guarda avanti (coseno min > 0,7) e il gomito resta sotto la spalla di almeno 0,25. ROSSO (__CPM_NO_G2017): tutte e quattro violate
   (misurato: -0,17 · -0,42 · -0,98 · 0,13).
   Meno di 200 passi misurati = non giudicato = rosso. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const m=window.__CPM_IMP863&&window.__CPM_IMP863.mis1881;if(m)(window.__B80.g1878=window.__B80.g1878||{}).m=m;if(window.__CPM_IMP863&&window.__CPM_IMP863.err1881)window.__B80.g1878.err=window.__CPM_IMP863.err1881;`;
const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port, er = [];
const med = q => q.slice().sort((x, y) => x - y)[Math.floor(q.length / 2)];
const uno = async (s, rosso, r17) => {
  const et = (rosso ? 'rosso ' : r17 ? 'rosso2017 ' : 'verde ') + s; let G = {}; for (let i = 0; i < 2 && !(G.m && G.m.length >= 200); i++) { const r = await apri(b, porta, s, { dsf: 1, sec: 10, eti: '-g81' + (r17 ? 'r' : ''), flag: rosso ? ['__CPM_NO_G1881'] : r17 ? ['__CPM_NO_G2017', '__CPM_NO_G2019'/* spalle cadenti di allora: con le spalle alla quota giusta il saluto rovesciato non sale piu' abbastanza per essere visto */] : ['__CPM_NO_G2624'/* dal giro 2624 sul palco la sinistra tiene il microfono: la posa coi due polsi bassi si misura senza (il microfono lo giudica palco-microfono-2624) */], conta: CONTA }); G = r.g1878 || { err: r.err1610 }; }
  const L = G.m || []; if (L.length < 200) { er.push(et + ' non giudicata ' + (G.err || L.length)); return; }
  const rip = L.filter(q => q.t > 0.5 && !(q.w > 0)), su = L.filter(q => q.giuR < 0), sal = L.filter(q => q.w >= 0.98), v = [], a = [];
  for (let i = 1; i < L.length; i++) if (L[i].t > 0.4) v.push(L[i].q.map((x, j) => x - L[i - 1].q[j])); for (let i = 1; i < v.length; i++) a.push(Math.hypot(...v[i].map((x, j) => x - v[i - 1][j])));
  const R = { passi: L.length, mira: L[L.length - 1].e || 0, giuMin: Math.min(...rip.map(q => Math.min(q.giuR, q.giuL))), dist: med(rip.map(q => q.dist)), giu: Math.min(med(rip.map(q => q.giuR)), med(rip.map(q => q.giuL))), su: su.length, gomito: sal.length ? [Math.min(...sal.map(q => q.gomito)), Math.max(...sal.map(q => q.gomito))] : [], polso: Math.max(0, ...sal.map(q => q.polso)), v: Math.max(...v.map(q => Math.hypot(...q))), a: Math.max(...a), rip: med(rip.map(q => q.av)), mano: Math.min(9, ...sal.map(q => q.avS)), palmo: Math.min(9, ...sal.map(q => q.palmo)), gom: Math.min(9, ...sal.map(q => q.gom)) };
  console.log(et, JSON.stringify(R, (k, x) => typeof x === 'number' ? +x.toFixed(3) : x), G.err || '');
  if (rosso) { if (!(R.dist < 0.8)) er.push(et + ' A distanza ' + R.dist.toFixed(2)); if (R.su) er.push(et + ' B saluta anche nel rosso'); return; }
  const D = [R.rip > 0, R.mano > 0.1, R.palmo > 0.7, R.gom >= 0.25];
  if (r17) { if (D.some(Boolean)) er.push(`${et} D non cade: ${D}`); return; }
  if (!sal.length || !D.every(Boolean)) er.push(`${et} D ${D}`);
  if (R.dist < 1.0 || R.giu < 0.8 || R.giuMin < 0.7) er.push(`${et} A polsi ${R.dist.toFixed(2)} ${R.giu.toFixed(2)}`);
  if (R.su < 30 || !sal.length || R.gomito[0] < 50 || R.gomito[1] > 140 || R.polso > 45) er.push(`${et} B ${R.su} ${R.gomito} ${R.polso}`);
  if (R.v > 0.13 || R.a > 0.035) er.push(`${et} C ${R.v.toFixed(3)} ${R.a.toFixed(3)}`);
};
await Promise.all([(async () => { await uno('ospedale', false); await uno('beneficenza', true); await uno('ospedale', false, true); })(), (async () => { await uno('beneficenza', false); await uno('ospedale', true); })()]);/* due pagine alla volta: con tre il volto arrivava dopo il tetto del velo e l'orologio di scena saltava il saluto */
await b.close(); srv.close();
console.log(er.length ? '❌ saluto-1881: ' + er.join(' · ') : '✅ saluto-1881: braccia sciolte lungo i fianchi e saluto con la destra (rosso confermato)'); process.exitCode = er.length ? 1 : 0;
