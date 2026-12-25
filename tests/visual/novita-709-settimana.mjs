/* [giro 2436] scelte e scheda della settimana (PO-2620-2624): si gioca una stagione, a ogni settimana si apre la scheda «Questa settimana», si preme la prima scelta (Impulso) e si confronta il salvataggio. */
import { eroe, apri, stato, salvato, diff, testo, BAD } from './novita-709-lib.mjs';
import { sleep } from './lib/harness.mjs';
const { page, errors } = await apri(eroe({ age: 24, season: 6, week: 2, ovr: 78, squadRole: 'titolare', coachTrust: 70 }));
let schede = 0, impulsi = 0, sporchi = 0; const viste = new Set();
for (let i = 0; i < 110; i++) {
  const t = await testo(page);
  if (BAD.test(t)) { sporchi++; console.log('  KO testo sporco a', i, (t.match(BAD) || [])[0], t.slice(Math.max(0, t.search(BAD) - 60), t.search(BAD) + 60).replace(/\s+/g, ' ')); }
  const ap = await page.$('[data-cpm="settimana1265-apri"]');
  if (ap) {
    try {
      await ap.click({ timeout: 2000 }); await sleep(400); schede++;
      const corpo = await page.$('[data-cpm="settimana1265-corpo"]');
      if (corpo) { const c = (await corpo.innerText()).replace(/\s+/g, ' '); if (BAD.test(c)) { sporchi++; console.log('  KO scheda sporca:', c.slice(0, 160)); } viste.add(c.slice(0, 40)); }
      const x = await page.$('[data-cpm="settimana1265-chiudi"]'); if (x) await x.click({ timeout: 2000 });
    } catch (e) { /* scheda non apribile in questo momento */ }
  }
  const imp = await page.$$('[data-cpm="settimana23"] button');
  if (imp.length) { impulsi++; const pre = await stato(page); console.log('  scelte:', (await Promise.all(imp.map(b => b.innerText()))).map(x => x.replace(/\s+/g, ' ').slice(0, 45)).join(' | ')); await imp[0].click().catch(() => {}); await sleep(900); const post = await stato(page); console.log('  impulso', diff(pre, post).join(' | ').slice(0, 200)); }
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.step(); } catch (e) { /* niente */ } });
  await sleep(500);
}
const s = await stato(page), d = await salvato(page);
console.log(`fino a S${s.season} W${s.week} · schede aperte ${schede} (varianti ${viste.size}) · impulsi ${impulsi} · testi sporchi ${sporchi} · errori pagina ${errors.length}`);
console.log('salvato = vivo:', !!d && d.week === s.week && d.season === s.season);
process.exit(sporchi || errors.length ? 1 : 0);
