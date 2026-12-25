/* [giro 2436] Scelta estiva sul calo fisico (PO-439 + 2438): per OGNUNA delle quattro opzioni, clic vero sulla card della Home, salvataggio prima/dopo,
   poi una settimana vissuta e lo stato ancora coerente. */
import { eroe, apri, stato, salvato, diff, testo, tasti, BAD } from './novita-709-lib.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const srv = await startServer(), browser = await launchBrowser(); const bad = [], ok = [];
const k = (c, m) => { (c ? ok : bad).push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
for (const piano of ['intensa', 'minuti', 'tecnica', 'arretrato']) {
  const { page, errors } = await apri(eroe({ age: 33 }), { srv0: srv, browser0: browser });
  const pre = await stato(page); const card = await page.$('[data-cpm="fisico-439"]');
  k(!!card, piano + ': la card «La tua stagione fisica» c\'e\' a 33 anni (S6 W2)');
  const el = await page.$(`[data-piano439="${piano}"]`); k(!!el, piano + ': tasto presente');
  if (el) { await el.scrollIntoViewIfNeeded(); await el.click({ timeout: 8000 }).catch(e => k(false, piano + ': clic KO ' + e.message.slice(0, 60))); }
  await sleep(1500); const dopo = await stato(page); const sv = await salvato(page);
  const d = diff(pre, dopo); console.log('   diff', d.join(' | ').slice(0, 400));
  k(dopo.fisico439 && dopo.fisico439.piano === piano && dopo.fisico439.s === 6, piano + ': scelta registrata (fisico439 ' + JSON.stringify(dopo.fisico439) + ')');
  k(!!sv && sv.fisico439 && sv.fisico439.piano === piano, piano + ': e\' anche nel salvataggio su disco');
  k(!(await page.$('[data-cpm="fisico-439"]')), piano + ': la card sparisce dopo la scelta');
  k(d.every(x => /^(fisico439|log|diary|morale|notif|coachTrust|fatigue|form|plan|piano)/.test(x)), piano + ': nessun altro campo cambia di sorpresa (' + d.map(x => x.split(':')[0]).join(',') + ')');
  // una settimana vissuta
  const T0 = await testo(page); k(!BAD.test(T0), piano + ': nessun undefined/NaN a schermo');
  await page.evaluate(() => { try { window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(1500);
  const s2 = await stato(page); k(s2.fisico439 && s2.fisico439.piano === piano, piano + ': dopo una settimana la scelta resta');
  k(!errors.length, piano + ': nessun errore di pagina ' + errors.join('|')); await page.close();
}
await browser.close(); srv.close(); console.log(`novita-709-fisico: ${ok.length} ok, ${bad.length} ko`); process.exit(bad.length ? 1 : 0);
