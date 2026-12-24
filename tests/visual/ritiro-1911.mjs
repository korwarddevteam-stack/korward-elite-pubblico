#!/usr/bin/env node
/* [giri 1910-1911 · PO-2137/2138] GUARDIANO del ritiro: costo e varieta' fra le stagioni.
   (C) costo: gli oggetti fermi dei giri 1905-1907 sono cuciti, una mesh per materiale. Contando le mesh disegnabili negli oggetti di scena
       di «scatti» (corsie, fotocellule, tabellone) e «arrivo» (pullman): verde scatti <= 30 e arrivo <= 40, rosso __CPM_NO_G1910 piu' alti.
   (V) varieta': per tre club e dieci stagioni, ordine delle scene (sceneRitiro518 col seme vero della carriera), ora (_oraRitiro1911) e
       paesaggio (_paes1911 sul ritiroPlan). Verde: almeno 6 ordini diversi su 10 per club, giorno E sera presenti, almeno 4 paesaggi.
       Rosso __CPM_NO_G1911 (seme non mescolato, un solo paesaggio): deve cadere. */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, SAVE489 } from './misura-489.mjs';
const srv = await startServer(); const b = await launchBrowser(); const port = srv.address().port; let ko = 0; const no = (m) => { ko++; console.log('✗ ' + m); };
async function costo(rosso) {
  const { ctx, page } = await apriRitiro(b, port, { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G1910: true } : {}) }, { viewport: { width: 384, height: 758 } });
  await attendiPronta(page); await sleep(1500);
  const r = await page.evaluate(() => { const D = window.__CPM_R481_DBG; if (!D || !D.A518) return null; const n = (g) => { let k = 0; if (g) g.traverse(o => { if (o.isMesh) k++; }); return k; };
    return { scatti: n(D.A518.props.scatti), arrivo: n(D.A518.props.arrivo) }; });
  await ctx.close(); return r;
}
const cv = await costo(false), cr = await costo(true);
console.log('C verde', JSON.stringify(cv), '· rosso', JSON.stringify(cr));
if (!cv || !cr) no('C non giudicato (oggetti di scena non letti)');
else { if (!(cv.scatti <= 30 && cv.arrivo <= 40)) no('C verde: troppe mesh ' + JSON.stringify(cv)); if (!(cr.scatti > cv.scatti + 20 && cr.arrivo > cv.arrivo + 10)) no('C rosso non distinto ' + JSON.stringify(cr)); }
const { ctx, page } = await apriRitiro(b, port, {}, { viewport: { width: 384, height: 758 } });
const V = await page.evaluate((base) => { const clubs = [base, { ...base, id: 'milan', n: 'Milano Rossonera' }, { ...base, id: 'betis', n: 'Real Siviglia' }];
  const giro = () => clubs.map(c => { const ord = new Set(), ore = new Set(), pa = new Set();
    for (let sn = 2; sn <= 11; sn++) { const pl = ritiroPlan({ season: sn, club: c });
      ord.add(sceneRitiro518(['arrivo', 'staff', 'vita', 'amichevole', 'gerarchie', 'amichevole', 'amichevole', 'foto', 'risposta'], _semeRitiro1911(c.id, 'r518', sn), pl.events).join(','));
      ore.add(_oraRitiro1911(_semeRitiro1911(c.id, 'r481', sn))); pa.add(_paes1911(pl)); }
    return { club: c.id, ordini: ord.size, ore: [...ore].join('+'), paesaggi: pa.size }; });
  const v = giro(); window.__CPM_NO_G1911 = true; const r = giro(); window.__CPM_NO_G1911 = false; return { v, r }; }, SAVE489.player.club);
await ctx.close();
for (const x of V.v) { console.log('V verde', JSON.stringify(x)); if (!(x.ordini >= 6 && /day/.test(x.ore) && /dusk/.test(x.ore) && x.paesaggi >= 4)) no('V verde ' + JSON.stringify(x)); }
for (const x of V.r) console.log('V rosso', JSON.stringify(x));
if (!V.r.some(x => x.ordini < 6 || !/day/.test(x.ore) || !/dusk/.test(x.ore) || x.paesaggi < 4)) no('V rosso: il braccio rosso non cade');
await b.close(); srv.close();
console.log(ko ? `ritiro-1911: ROSSO (${ko})` : 'ritiro-1911: VERDE'); process.exit(ko ? 1 : 0);
