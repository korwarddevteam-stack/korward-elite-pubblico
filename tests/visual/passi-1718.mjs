#!/usr/bin/env node
/* [giro 1718 · PO-1945] GUARDIANO: chi cammina, si gira o si sposta fuori partita ha sempre un piede fermo a terra. Metro: suole vere di
   piedi-1716.mjs, orologio a passi. Per ogni campione si prende il piede PIU' FERMO dei due (il punto di suola che si e' mosso meno fra quelli
   entro 3 cm dal punto piu' basso); `scia` = metri fatti da quel piede: se tutti e due i piedi strisciano cresce, se uno porta il corpo no.
   Scene: spogliatoio (il capitano si gira e cammina), presentazione (la camminata), filmato d'avvio (il portiere, corpo 1, si sposta sulla linea; dell'eroe che corre,
   coi piedi in volo, si giudica solo l'altezza della suola).
   La suola piu' bassa non scende oltre 2,5 cm sotto il pavimento. Rosso __CPM_NO_G1718: la scia e' almeno il doppio in ogni scena. */
import { misura } from './piedi-1716.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const SC = { spogliatoio: { sec: 14, max: 0.8 }, presentazione: { sec: 9, max: 0.35 }, intro: { sec: 11, max: 0.6, solo: 1 } };
export function scia(o, fine) { const u = o.m1; let S = 0, T = 0, via = 0; const ult = []; for (let i = 1; i < o.r.length; i++) { const r = o.r[i], p = o.r[i - 1], dt = (r[0] - p[0]) / 1000; if (!r[1] || !p[1] || dt <= 0 || dt > 0.08) continue; let giu = 1e9, best = 1e9; for (let k = 6; k < 101; k += 3) giu = Math.min(giu, r[k]);
    const bac = Math.hypot(r[2] - p[2], r[4] - p[4]) / u; if (fine && bac / dt > 2.2) { for (const x of ult) S -= x; break; } /* il tuffo: da mezzo secondo prima (la spinta) non sono piu' passi */ if (bac / dt > 9) continue; for (let k = 5; k < 101; k += 3) if (r[k + 1] - giu < 0.03 * u) best = Math.min(best, Math.hypot(r[k] - p[k], r[k + 2] - p[k + 2]) / u); const st = best > 0.15 * dt ? best : 0; S += st; ult.push(st); if (ult.length > 8) ult.shift(); T += dt; via += bac; }
  return { scia: +S.toFixed(2), sec: +T.toFixed(1), via: +via.toFixed(2) }; }
const srv = await startServer(), b = await launchBrowser(), R = { verde: {}, rosso: {} }, lav = [], solo = (process.env.CPM_SOLO || Object.keys(SC).join(',')).split(',');
for (const s of solo) for (const br of ['verde', 'rosso']) lav.push([br, s]);
await Promise.all([0, 1, 2].map(async () => { while (lav.length) { const [br, s] = lav.shift(); const m = await misura(b, srv.address().port, s, { sec: SC[s].sec, flag: br === 'rosso' ? ['__CPM_NO_G1718'] : [], eti: '-g1718' + br });
  R[br][s] = { c: (m.grezzi || []).map(o => ({ id: o.id, ...scia(o, s === 'intro') })).filter(x => x.sec > 1 && (SC[s].solo === undefined || x.id === SC[s].solo)), q: m.corpi.filter(c => c.aria && Math.abs(c.aria[1]) < 0.2).map(c => c.aria[0]), pe: m.err || '' }; } }));
await b.close(); srv.close(); let ok = true, rossi = 0; const no = t => { ok = false; console.log('  ✗ ' + t); };
for (const s of solo) { const v = R.verde[s], r = R.rosso[s], M = x => Math.max(0, ...x.c.map(c => c.scia)); const mv = M(v), mr = M(r); console.log(`${s}: verde scia massima ${mv} m (suola piu' bassa ${Math.min(...v.q)}) · rosso ${mr} m (${Math.min(...r.q)}) · corpi ${v.c.length}/${r.c.length}`);
  if (process.env.CPM_TUTTI) console.log(JSON.stringify(v.c), JSON.stringify(r.c)); if (!v.c.length || !r.c.length) no(`${s}: nessun corpo misurato`); if (v.pe) no(`${s}: errori di pagina ${v.pe}`); if (mv > SC[s].max) no(`${s}: qualcuno striscia i piedi per ${mv} m`); if (v.q.some(q => q < -0.025)) no(`${s}: suola sotto il pavimento`); if (mr >= 2 * mv && mr > SC[s].max) rossi++; }
if (rossi < solo.length) no(`il rosso striscia solo in ${rossi} scene su ${solo.length}`);
console.log(`passi-1718: ${ok ? 'PASS' : 'ROSSO'} (rosso striscia in ${rossi}/${solo.length})`); process.exit(ok ? 0 : 1);
