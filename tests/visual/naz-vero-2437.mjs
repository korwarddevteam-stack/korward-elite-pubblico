/* [giro 2437] torneo della Nazionale giocato davvero: si gioca la carriera con gli handler veri fino alla prima estate con un torneo, si salva li', poi si preme. */
import { eroe, apri, stato } from './novita-709-lib.mjs';
import { sleep } from './lib/harness.mjs';
import fs from 'fs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const { page, errors } = await apri(eroe({ age: 23, season: 1, week: 2, ovr: 88, goals: 0, matches: 0, contract: { duration: 3, wage: 9000, expiresAtSeason: 3 }, nationalCaps: 12 }));
let trovato = null;
for (let i = 0; i < 2600 && !trovato; i++) {
  const r = await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.step(); const s = window.__CPM_CAREER.snapshot(); return { s: s.season, w: s.week, em: s.euroMondiale ? { a: s.euroMondiale.active, ph: s.euroMondiale.phase, t: s.euroMondiale.type } : null, sc: window.__CPM_CAREER.screen(), nc: s.nationalCaps }; } catch (e) { return { err: e.message }; } });
  await sleep(220);
  if (r.sc === 'seasonAwards') { const sg = await page.$('[data-cpm="salta-gala"]'); if (sg) { await sg.click().catch(() => {}); await sleep(1200); } const b = await page.$('button:visible:text-matches("bilancio", "i")'); if (b) { await b.click().catch(() => {}); await sleep(1200); } }
  if (r.sc === 'seasonEnd') { const n = await page.$('button:visible:text-matches("inizia stagione", "i")'); if (n) { await n.click().catch(() => {}); await sleep(1500); } else await sleep(1500); }
  if (i % 100 === 0) console.log(i, JSON.stringify(r));
  if (r.em && r.em.a) { trovato = r; }
}
console.log('trovato', JSON.stringify(trovato), 'errori', errors.length);
if (trovato) { await sleep(2500); await attendiSalvataggio543(page, { motivo: 'estate della nazionale' }); const sv = await page.evaluate(() => localStorage.getItem('cpm-v3')); fs.writeFileSync('/tmp/naz-prima-estate.json', sv); console.log('salvato', sv.length); }
process.exit(0);
