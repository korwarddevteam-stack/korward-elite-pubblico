#!/usr/bin/env node
/* [giro 4149 · PO-4376] GUARDIANO telefonata-4149 — «La Telefonata del CT» non svela l'esclusione prima della lista.
   A innesco vero, stagione 5, Italia, OVR 70, 12 presenze: prima della lista mai (settimane 1-9, lista in attesa compresa), dopo la lista vista si',
     con la lista della stagione prima no, con OVR alto no.
   B nella carriera vera: cambio settimana 8→9 col sorteggio favorevole → nessuna finestra; 10→11 a lista vista → la finestra arriva.
   Rosso __CPM_NO_G4149: la telefonata arriva anche prima. Uso: CPM_CHROME=/opt/pw-browsers/chromium node telefonata-4149.mjs */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
async function giro(rosso) {
  const A = await apriCarriera166({ init: { __CPM_SCENE3988: 1, __CPM_SCENE4026: 1, __CPM_G2794: 1, __CPM_NO_G4149: rosso }, nome: 'Marco Collaudini', reseed: 4149, vp: { width: 384, height: 758 } }), P = A.page, O = {};
  try {
    O.a = await P.evaluate(() => {
      const m = CAREER_MOMENTS.find(x => x.id === 'cm_nazionale_escluso'), k = 'Qualificazioni Europeo|6', f = t => ({ prima: true, tornei: t });
      const b = o => ({ proStatus: 'pro', nation: 'Italia', nationalCaps: 12, ovr: 70, season: 5, week: 4, weekLived: false, calendar: [], euroMondiale: null, nationsCupQueue: null, cammino440: creaCammino440('Italia', 'Europeo', 6), convocazioni848: f([]), ...o }), t = o => !!m.trigger(b(o));
      const L = { s: 5, w: 9, comp: 'Qualificazioni Europeo', chiave: k + '|fuori', motivo: 'Davanti a te c\'è chi rende di più.' };
      return { prima: [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(w => t({ week: w })).length, attesa: t({ week: 9, lista4026: L }), aspetta: !!attesa4026(b({ week: 9, lista4026: L })),
        dopo: t({ week: 10, convocazioni848: f([k + '|fuori']) }), vecchia: t({ convocazioni848: f(['Coppa delle Nazioni|3|fuori']) }), alto: t({ week: 10, ovr: 84, convocazioni848: f([k + '|fuori']) }) };
    });
    const cambia = async (w, tornei) => {
      await P.evaluate(({ w, tornei }) => { const c = window.__CPM_CAREER; c.chiudi163(); c.patch({ position: 'Attaccante', proStatus: 'pro', season: 5, week: w, weekLived: true, nation: 'Italia', nationalCaps: 12, ovr: 70, euroMondiale: null, nationsCupQueue: null, lista4026: null, calendar: (c.snapshot().calendar || []).filter(m => m.type !== 'national'),
        cammino440: creaCammino440('Italia', 'Europeo', 6), convocazioni848: { prima: true, tornei }, momentsFired: CAREER_MOMENTS.map(m => m.id).filter(i => i !== 'cm_nazionale_escluso') }); }, { w, tornei });
      await sleep(1500); await P.evaluate(w => { window.__CPM_CAREER.chiudi163(); window.__mr = Math.random; Math.random = () => 0.03; window.__CPM_CAREER.patch({ week: w + 1 }); }, w);
      const v = await P.waitForFunction(() => /La Telefonata del CT/.test(document.body.innerText), null, { timeout: 8000 }).then(() => true, () => false);
      await P.evaluate(() => { Math.random = window.__mr; }); return v;
    };
    O.b = { prima: await cambia(8, []), dopo: await cambia(10, ['Qualificazioni Europeo|6|fuori']) };
  } catch (e) { O.err = String(e.message).slice(0, 300); } finally { O.errs = A.errs.slice(); await A.b.close(); A.srv.close(); }
  return O;
}
const V = await giro(false), R = await giro(true), sano = o => !o.err && !o.errs.length;
const v = sano(V) && V.a.prima === 0 && !V.a.attesa && V.a.aspetta && V.a.dopo && !V.a.vecchia && !V.a.alto && !V.b.prima && V.b.dopo;
const r = sano(R) && R.a.prima === 9 && R.a.attesa && R.b.prima && R.b.dopo;
console.log('  verde', JSON.stringify(V)); console.log('  rosso', JSON.stringify(R));
console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`); process.exit(v && r ? 0 : 1);
