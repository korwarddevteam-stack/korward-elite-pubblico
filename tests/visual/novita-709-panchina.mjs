/* [giro 2436] «L'agente si fa avanti» dopo due stagioni senza giocare (PO-2385): tre risposte (prestito · cessione · resto), clic veri, salvataggio prima/dopo. */
import { eroe, apri, stato, salvato, diff, testo, tasti, BAD } from './novita-709-lib.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const srv = await startServer(), browser = await launchBrowser(); const bad = [], ok = [];
const k = (c, m) => { (c ? ok : bad).push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const P = { age: 24, season: 6, week: 19, squadRole: 'riserva', coachTrust: 40, hasAgent: true, agent: { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 5, w: 20 } }, agentCheckin: { due: false, s: 5, w: 20 },
  history: [{ season: 4, club: 'FC Augusta', clubId: 'aug', league: 'Deutsche Liga', matches: 8, goals: 1 }, { season: 5, club: 'FC Augusta', clubId: 'aug', league: 'Deutsche Liga', matches: 6, goals: 0 }], worldMemory: [], matchHistory: [], totalMatches: 30 };
for (const ris of ['prestito', 'cessione', 'resto']) {
  const { page, errors } = await apri(eroe({ ...P, ovr: 70 }), { srv0: srv, browser0: browser });
  await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); } catch (e) {} });
  const pre0 = await stato(page); console.log('== ' + ris, 'panchinaAgente2385 →', await page.evaluate(() => { try { const r = panchinaAgente2385(window.__CPM_CAREER.snapshot()); return r ? 'ok prestiti ' + r.prestiti.length : 'null'; } catch (e) { return 'err ' + e.message; } }));
  let trovato = false;
  for (let i = 0; i < 10 && !trovato; i++) { await page.evaluate(() => { try { window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(1500); trovato = !!(await page.$('[data-cpm="panchina2385-resto"]')); if (!trovato) { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(600); trovato = !!(await page.$('[data-cpm="panchina2385-resto"]')); } const s = await stato(page); if (i === 0) console.log('   dopo step: S/W', s.season, s.week, 'due', JSON.stringify(s.agentCheckin)); }
  k(trovato, ris + ': l\'agente si fa avanti (finestra «Così non va»)');
  if (!trovato) { console.log('   tasti:', (await tasti(page)).slice(0, 14).join(' | ').slice(0, 300)); await page.close(); continue; }
  const tx = await testo(page); k(!BAD.test(tx), ris + ': testo pulito'); const pre = await stato(page);
  if (ris === 'prestito') { await (await page.$('[data-cpm="panchina2385-prestito"]')).click(); await sleep(900); const c = await page.$('[data-cpm="panchina2385-club"]'); k(!!c, 'prestito: almeno un club proposto'); if (c) { await c.scrollIntoViewIfNeeded(); await c.click(); } else { await (await page.$('[data-cpm="panchina2385-prestito"]')).click(); } }
  else await (await page.$(`[data-cpm="panchina2385-${ris}"]`)).click();
  await sleep(1500);
  for (let g = 0; g < 4; g++) { const b = await page.$('[data-cpm="agente-pista"]') || await page.$('[data-cpm="agente-contatta"]'); if (!b) break; console.log('   → clic', await b.innerText().then(t => t.replace(/\s+/g, ' ').slice(0, 40))); await b.click(); await sleep(1200); }
  const dopo = await stato(page), sv = await salvato(page); const d = diff(pre, dopo);
  console.log('   diff', d.join(' | ').slice(0, 520));
  k(dopo.panchina2385 && dopo.panchina2385.s === 6, ris + ': risposta registrata ' + JSON.stringify(dopo.panchina2385));
  k(sv && sv.panchina2385 && sv.panchina2385.s === 6, ris + ': anche nel salvataggio su disco');
  k(!(await page.$('[data-cpm="panchina2385-resto"]')), ris + ': la finestra si chiude');
  if (ris === 'cessione') k(dopo.transferListed === true, 'cessione: sei in lista cessioni');
  k(!errors.length, ris + ': nessun errore di pagina ' + errors.join('|')); await page.close();
}
await browser.close(); srv.close(); console.log(`novita-709-panchina: ${ok.length} ok, ${bad.length} ko`); process.exit(bad.length ? 1 : 0);
