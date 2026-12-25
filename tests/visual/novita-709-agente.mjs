/* [giro 2436] Richieste al procuratore (PO-2383 prestito · cuore · estero · europa · 2384 vita): per ognuna, clic veri fino in fondo, salvataggio prima/dopo. */
import { eroe, apri, stato, salvato, diff, testo, tasti, BAD } from './novita-709-lib.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const srv = await startServer(), browser = await launchBrowser(); const bad = [], ok = [];
const k = (c, m) => { (c ? ok : bad).push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const AGENTE = { hasAgent: true, agent: { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 6, w: 1 } }, agentCheckin: { due: false, s: 6, w: 1 }, squadRole: 'riserva', totalMatches: 90, totalGoals: 12, matchHistory: [], history: [], worldMemory: [], fanLegend: [{ clubId: 'aug', seasons: 5 }] };
const VERBO = /^(contatta|firma|accett|conferm|chiedi|procedi|avanti|ok$|vai|prosegui|scegli|prova|manda|invia|chiudi|ho capito|torna|fai)/i;
for (const richiesta of (process.env.RICH || 'prestito,cuore,estero,europa,vita').split(',')) {
  const { page, errors } = await apri(eroe({ age: 28, season: 6, week: 12, ...AGENTE, ...(richiesta === 'vita' ? { contract: { duration: 2, wage: 30000, expiresAtSeason: 7 } } : {}) }), { srv0: srv, browser0: browser });
  await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('agente'); }); await sleep(1500);
  const pre = await stato(page); const sel = `[data-cpm="agente-chiedi-${richiesta}"]`; const b = await page.$(sel);
  console.log('== ' + richiesta, b ? 'tasto presente' : 'tasto ASSENTE', '| tasti agente:', (await tasti(page)).filter(x => /agente/.test(x)).join(' ; ').slice(0, 300));
  if (!b) { k(richiesta === 'vita' || richiesta === 'prestito' ? false : true, richiesta + ': tasto non visibile in questo stato (non giudicato come difetto)'); await page.close(); continue; }
  await b.scrollIntoViewIfNeeded(); await b.click(); await sleep(900);
  if (richiesta === 'cuore') { const sel2 = await page.$('select'); if (sel2) { const opts = await sel2.evaluate(e => [...e.options].map(o => o.value)); await sel2.selectOption(opts[2] || opts[1]); await sleep(600); } }
  let fine = false;
  for (let passo = 0; passo < 8 && !fine; passo++) {
    const T = await tasti(page); console.log('   modale:', (await page.evaluate(() => { const m = document.querySelector('[role=dialog],[data-cpm=modal],[class*=modal i]'); return m ? m.innerText.replace(/\s+/g, ' ').slice(0, 260) : 'nessuno'; }))); const tx = await testo(page); k(!BAD.test(tx), richiesta + ' passo ' + passo + ': testo pulito');
    console.log('   passo', passo, T.filter(x => !/HOME|STAGIONE|CLUB|CARRIERA|AGENTE|UFFICIO|Sostieni|segnala/.test(x)).slice(-12).join(' | ').slice(0, 420));
    const cand = await page.evaluate((v) => { const bs = [...document.querySelectorAll('button,[role=button]')].filter(b => b.offsetParent && !b.disabled); const pick = (re) => bs.find(b => re.test(b.getAttribute('data-cpm') || '')); const e = pick(/^(cuore-conferma|agente-contatta|agente-pista-contatta|estero-lega|agente-pista|vita-firma|vita-conferma|prestito-firma|firma)/) || pick(/club|proposta|offerta|vita-|firma|conferma/); if (e) { e.setAttribute('data-sonda', '1'); return (e.getAttribute('data-cpm') || '') + ' ' + (e.innerText || '').slice(0, 40); } return null; }, null);
    if (!cand) { fine = true; break; }
    console.log('   → clic', cand.replace(/\s+/g, ' ')); await page.locator('[data-sonda="1"]').first().scrollIntoViewIfNeeded().catch(() => {}); await page.locator('[data-sonda="1"]').first().click({ timeout: 6000 }).catch(e => k(false, richiesta + ': clic KO ' + e.message.slice(0, 80))); await page.evaluate(() => document.querySelectorAll('[data-sonda]').forEach(e => e.removeAttribute('data-sonda'))); await sleep(1100);
  }
  const dopo = await stato(page), sv = await salvato(page); const d = diff(pre, dopo);
  console.log('   diff', d.join(' | ').slice(0, 600));
  k(sv && sv.club && sv.club.id === dopo.club.id && JSON.stringify(sv.contract) === JSON.stringify(dopo.contract), richiesta + ': salvataggio su disco = stato vivo (club e contratto)');
  k(dopo.contract && dopo.contract.duration >= 0 && dopo.contract.wage > 0 && !BAD.test(JSON.stringify(dopo.contract)), richiesta + ': contratto valido ' + JSON.stringify(dopo.contract));
  k(!errors.length, richiesta + ': nessun errore di pagina ' + errors.join('|')); await page.close();
}
await browser.close(); srv.close(); console.log(`novita-709-agente: ${ok.length} ok, ${bad.length} ko`); process.exit(bad.length ? 1 : 0);
