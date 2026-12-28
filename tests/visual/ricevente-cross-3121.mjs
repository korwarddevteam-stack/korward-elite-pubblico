#!/usr/bin/env node
/* [giro 3121 PO-3348 — rosso __CPM_NO_G3121] CROSS OLTRE IL SECONDO PALO: PALLONE IN ARRIVO E CHI LO RICEVE STANNO INSIEME NEL QUADRO.
   Due cross veri dal banco (misura-364: destra e sinistra, corpi accesi), camera disegnata (testimone __CPM_W1281: posizione nel quadro, -1..1).
   VERDE: durante il volo il ricevente resta entro 0,85 e lo sguardo sta a meta' fra lui e il pallone (scarto massimo 0,15).
   ROSSO: lo sguardo sta sul pallone o gli corre dietro (scarto oltre 0,22 in tutte e due le scene). Meno di 12 fotogrammi = non giudicato = rosso. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri, gioca } from './misura-364.mjs';

const s = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const pg = await apri(b, s.address().port, rosso ? ['__CPM_NO_G3121'] : [], { __CPM_REC1281: 1 }, 0.4 /* [giro 3366] a tela piena il runner disegnava un solo fotogramma del volo */), R = [];
  for (const occ of [[72, 84, 1.2], [72, 16, 1.2]]) {
    await pg.evaluate(() => { window.__CPM_W1281 = []; });
    const r = await gioca(pg, { occ, seme: 7 }, 1, 'success'); if (r.err) { R.push({ n: 0, err: r.err }); continue; }
    const W = (await pg.evaluate(() => window.__CPM_W1281)).filter(q => q.p80 && q.r && !q.pa);
    R.push({ n: W.length, bordo: +Math.max(0, ...W.map(q => Math.abs(q.r[0]))).toFixed(2), scarto: +Math.max(0, ...W.map(q => Math.abs(q.r[0] + q.b[0]) / 2)).toFixed(2) });
  }
  await pg.close(); return R;
}
const [V, X] = await Promise.all([braccio(false), braccio(true)]);
const okV = V.every(q => q.n >= 12 && q.bordo <= 0.85 && q.scarto <= 0.15), okX = X.every(q => q.n >= 12 && q.scarto > 0.22);
console.log(`${okV ? '✓' : '✗'} verde ${JSON.stringify(V)}`); console.log(`${okX ? '✓' : '✗'} rosso ${JSON.stringify(X)}`);
await b.close(); s.close();
console.log(okV && okX ? '✅ ricevente-cross-3121 verde' : '❌ ricevente-cross-3121 ROSSO'); process.exit(okV && okX ? 0 : 1);
