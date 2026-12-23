/* [giro 1352 · PO-1579] Guardiano «le domande seguono la situazione reale». Dieci domande d'intervista davano per vero un fatto
   dell'eroe senza guardarlo (transizione dal giovanile a un veterano, «calcio italiano» a chi gioca all'estero, «gia' titolare» a una
   riserva, «promessa seguita» senza seguito, «grande club» a una piccola, «giovani come te» a 30 anni, «palcoscenico piu' grande» nel
   club piu' forte). Qui: la condizione di ognuna su due eroi opposti (veterano all'estero in un piccolo club / esordiente in Italia),
   e 400 domande settimanali e 400 dopo partita al veterano senza nessuna delle dieci.
   Rosso: CPM_NO_G1352=1 (arma window.__CPM_NO_G1352) → deve fallire. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G1352;
const fail = []; const ok = m => console.log('  ✓ ' + m); const ko = m => { fail.push(m); console.log('  ✗ ' + m); };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage(); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(R => { window.__CPM_GLB = false; if (R) window.__CPM_NO_G1352 = 1; }, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => typeof window.__CPM_Q409 === 'function' && typeof pickInterviewByCtx === 'function', { timeout: 90000 }); await sleep(500);
const R = await page.evaluate(() => {
  const Q = ['Il calcio giovanile ti ha preparato bene per il professionismo?', 'Come vivi la transizione dal calcio giovanile al professionismo?',
    'Cosa ti ha sorpreso di più del calcio professionistico rispetto al calcio giovanile?', 'Come definiresti il calcio italiano rispetto agli altri campionati?',
    'Spesso calciatori giovani come te faticano a gestire i momenti di gloria. Come ci riesci?', 'Sei giovane e già titolare. Come gestisci questa responsabilità?',
    'Sei una delle promesse più seguite del campionato. Come ti senti?', "Com'è gestire i social media quando sei così giovane e popolare?",
    'Come si affronta il peso delle aspettative in un grande club?', 'Con questo rendimento, ti senti pronto per un palcoscenico più grande?'];
  const iv = window.__CPM_Q409().iv; const voci = Q.map(t => iv.find(q => q.q === t) || null);
  const base = { name: 'Sonda Domande', proStatus: 'pro', week: 14, form: 80, morale: 70, coachTrust: 60, contract: { weeksLeft: 40 } };
  const vet = { ...base, season: 11, proSeason: 1, age: 30, ovr: 70, popularity: 20, coachTrust: 45, matchHistory: [{ rating: 6 }],
    club: { id: 'x', n: 'FC Piccolo', p: 60, nat: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', lg: 'Championship' } };
  const vetTop = { ...vet, club: { id: 'mcy', n: 'FC Manchester', p: 98, nat: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', lg: 'Premier Division' } };
  const roo = { ...base, season: 3, proSeason: 3, age: 19, ovr: 86, popularity: 60, coachTrust: 85, matchHistory: [{ rating: 7.6 }, { rating: 7.4 }],
    club: { id: 'roma', n: 'FC Capitale', p: 82, nat: '🇮🇹', lg: 'Lega A' } };
  const c = (q, p) => { try { return !q.cond || !!q.cond(p, { isHome: null, matchResult: null }); } catch (e) { return false; } };
  const out = { mancano: Q.filter((t, i) => !voci[i]), vet: [], roo: [], visti: {} };
  voci.forEach((q, i) => { if (!q) return; const v = i === 8 ? c(q, vet) : i === 9 ? c(q, vetTop) : c(q, vet); if (v) out.vet.push(Q[i]); if (!c(q, roo)) out.roo.push(Q[i]); });
  /* il veterano del piccolo club puo' sognare un palcoscenico piu' grande (Q[9]); quello del club piu' forte e' in un grande club (Q[8]) */
  const vieta = (p, x) => (w) => { if (w && Q.indexOf(w.q.q) >= 0 && Q.indexOf(w.q.q) !== x) out.visti[w.q.q] = 1; };
  for (let k = 0; k < 200; k++) for (const [p, x] of [[vet, 9], [vetTop, 8]]) { vieta(p, x)(pickInterviewByCtx(p, null));
    vieta(p, x)(pickInterviewByCtx(p, { won: k % 3 === 0, drew: k % 3 === 1, isHome: true, goals: 0, awayScore: 1 })); }
  return out; });
R.mancano.length ? ko('domande non trovate nel catalogo: ' + R.mancano.join(' | ')) : ok('le dieci domande sono nel catalogo');
R.vet.length ? ko('al veterano all\'estero passano: ' + R.vet.join(' | ')) : ok('al veterano all\'estero nessuna delle dieci passa la condizione');
R.roo.length ? ko('all\'esordiente in Italia mancano: ' + R.roo.join(' | ')) : ok('all\'esordiente titolare in Italia passano tutte e dieci');
const v = Object.keys(R.visti); v.length ? ko('servite al veterano: ' + v.join(' | ')) : ok('800 domande al veterano: nessuna delle dieci');
if (errors.length) ko('errori di pagina: ' + errors.join(' | '));
await browser.close(); srv.close();
console.log(fail.length ? `ROSSO domande-1352: ${fail.length} controlli falliti` : 'VERDE domande-1352');
process.exit(fail.length ? 1 : 0);
