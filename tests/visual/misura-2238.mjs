#!/usr/bin/env node
/* [giro 2238 · PO-2465] sonda del dopo partita: gioca una partita di campionato a soli salienti e fotografa le schede della rassegna.
   Uso: INIT='{"__CPM_NO_G2238":true}' OUT=/tmp/x node misura-2238.mjs */
import { sleep } from './lib/harness.mjs';
import { apriCarriera166, apriPrompt166, gioca166 } from './lib/partita-166.mjs';
import { fissaAvversario472 } from './scenario-472.mjs';
const OUT = process.env.OUT || '/tmp/g', init = JSON.parse(process.env.INIT || '{}');
const A = await apriCarriera166({ vp: { width: 360, height: 640 }, mobile: true, init, nome: 'Collaudo Salienti' });
await fissaAvversario472(A.page); await apriPrompt166(A.page);
const g = await gioca166(A.page, 'solo', { seme: 7304 }); console.log('finita', g.finita, JSON.stringify(g.score));
for (const [w, h] of [[360, 640], [375, 667], [412, 915]]) {
  await A.page.setViewportSize({ width: w, height: h }); await sleep(500);
  for (let k = 0; k < 4; k++) {
    await A.page.evaluate((k) => document.querySelectorAll('[data-cpm="puntino200"]')[k].click(), k); await sleep(400);
    const m = await A.page.evaluate(() => { const r = document.querySelector('[data-cpm="rassegna200"]'), p = document.querySelector('[data-cpm="piede202"]'); return +((r.firstElementChild.scrollHeight + p.getBoundingClientRect().height) / innerHeight).toFixed(3); });
    console.log(w, 'scheda', k + 1, m, 'schermi'); if (k === 0 || w === 360) await A.page.screenshot({ path: `${OUT}/${w}-s${k + 1}.png` });
  }
}
await A.page.setViewportSize({ width: 360, height: 640 });
await A.page.evaluate(() => document.querySelectorAll('[data-cpm="puntino200"]')[0].click()); await sleep(400);
await A.page.click('[data-cpm="salta200"]'); let t = 0;
for (let i = 0; i < 20; i++) { await sleep(500); const s = await A.page.evaluate(() => ({ r: !!document.querySelector('[data-cpm="rassegna200"]'), t: (document.body.innerText || '').slice(0, 200).replace(/\n+/g, ' | ') })); if (!s.r) { console.log('dopo un tocco:', s.t); break; } }
await sleep(1500); await A.page.screenshot({ path: `${OUT}/dopo-salta.png` }); console.log('errori', A.errs.length);
await A.b.close(); A.srv.close();
