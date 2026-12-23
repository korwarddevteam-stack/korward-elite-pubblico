/* [giro 1559] GUARDIANO testi di mercato contro i fatti.
   A sul PRESTITO la controproposta del procuratore non promette «2 stagioni»: il prestito finisce comunque a fine stagione
     (acceptTransfer: untilSeason = stagione+1). Finestra vera dell'offerta: il testo dice 1 stagione e, toccato «Fai la controproposta»,
     l'offerta resta di 1 stagione. Controllo: sul trasferimento definitivo la controproposta allunga ancora di uno (2 → 3).
   B i milioni nei testi con la virgola: piano del procuratore, rivalutazione, bonus sponsor, clausola del prestito (virgola1559).
   C [giro 1600] l'offerta «grande» in prestito non dice «hai superato il livello del tuo club»: dice minuti ed esperienza veri
     (logOfferta1600, src/06; i due punti di src/18 la usano). Il trasferimento definitivo resta «offerta ufficiale».
   Rosso: CPM_ROSSO=1 (arma __CPM_NO_G1559 e __CPM_NO_G1600) → A, B e C falliscono. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const fail = []; const ok = (k, m) => console.log('  ✓ ' + k + ' ' + m); const ko = (k, m) => { fail.push(k); console.log('  ✗ ' + k + ' ' + m); };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
await page.addInitScript(R => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (R) { window.__CPM_NO_G1559 = 1; window.__CPM_NO_G1600 = 1; }
  const st = {}; ['velocità','tecnica','fisico','mentalità','tiro','passaggio','dribbling','posizionamento'].forEach(k => st[k] = 76);
  if (sessionStorage.getItem('g1559')) return; sessionStorage.setItem('g1559', '1');
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Mercato Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 2, season: 2, week: 3, age: 24, ovr: 76, position: 'Attaccante', tutorialDone: true, popularity: 50, hasAgent: true,
    club: { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#1e3a8a', c2: '#b91c1c', nat: '🇮🇹', lg: 'Lega A' }, stats: st, form: 70, morale: 70, coachTrust: 70, fatigue: 10, contract: { duration: 3, wage: 20000, expiresAtSeason: 5 } } })); }, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.patch({ hasAgent: true }); }); await sleep(500);
async function prova(tipo, dur) {
  await page.evaluate(([t, d]) => { const c = CLUBS.find(x => x.lg === 'Deutsche Liga') || CLUBS[0];
    window.__CPM_CAREER.setOffer({ club: c, type: t, minutaggio: 70, moralBonus: 5, growthBonus: 5, prestigeRatio: 1.1, wage: 40000, duration: d, ...(/opzione/.test(t) ? { buyClause: 4800000, minMatches: null } : {}) }); }, [tipo, dur]);
  await page.waitForSelector('[data-cpm="controproposta-v2"]', { timeout: 15000 });
  const testo = await page.evaluate(() => { const bt = document.querySelector('[data-cpm="controproposta-v2"]'); return bt.parentElement.innerText; });
  const m = /Durata:\s*(\d+)\s*stagion/.exec(testo); const scritta = m ? +m[1] : null;
  await page.click('[data-cpm="controproposta-v2"]'); await sleep(500);
  const o = await page.evaluate(() => window.__CPM_CAREER.offerta635());
  await page.evaluate(() => window.__CPM_CAREER.declineOffer()); await sleep(600); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  return { scritta, dopo: o && o.duration, esito: o && o._counter };
}
const pr = await prova('prestito', 1), po = await prova('prestito con opzione', 1), td = await prova('trasferimento definitivo', 2);
console.log('A', JSON.stringify({ pr, po, td }));
const aOk = pr.scritta === 1 && po.scritta === 1 && (pr.dopo === 1) && (po.dopo === 1) && td.scritta === 3 && (td.esito !== true || td.dopo === 3);
(aOk ? ok : ko)('A', `controproposta sul prestito: scritto ${pr.scritta}, dopo ${pr.dopo} · con opzione: ${po.scritta}/${po.dopo} · definitivo 2 anni: scritto ${td.scritta} (${td.esito === true ? 'accettata, ' + td.dopo : 'il club non rilancia'})`);
const v = await page.evaluate(() => [virgola1559(10.7), virgola1559((4800000 / 1e6).toFixed(1))]);
const s18 = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8'), s17 = fs.readFileSync(new URL('../../src/17-menu-creazione-pannelli.jsx', import.meta.url), 'utf8');
const siti = [/virgola1559\(Math\.round\(v\*10\)\/10\)\+"M"/.test(s18), /bonus di €\$\{virgola1559\(/.test(s18), /Clausola: €\{virgola1559\(/.test(s18), /€\{virgola1559\(\(ln\.buyClause/.test(s18), /_nvS41=_nv41>=1\?virgola1559\(/.test(s17)];
(v[0] === '10,7' && v[1] === '4,8' && siti.every(Boolean) ? ok : ko)('B', `milioni nei testi: ${v.join(' · ')} · siti ${siti.filter(Boolean).length}/5`);
const c = await page.evaluate(() => { const club = { n: 'FC Canario' };
  return [logOfferta1600({ club, type: 'prestito', minutaggio: 37 }), logOfferta1600({ club, type: 'prestito con opzione', minutaggio: 70 }), logOfferta1600({ club, type: 'trasferimento definitivo', minutaggio: 80 })]; });
const nC = (s18.match(/log:\[logOfferta1600\(offer\),/g) || []).length;
(!/superato il livello/.test(c[0] + c[1]) && /37%/.test(c[0]) && /70%/.test(c[1]) && /offerta ufficiale/.test(c[2]) && nC === 2 ? ok : ko)('C', `${c.join(' | ')} · punti in src/18: ${nC}/2`);
await b.close(); srv.close();
console.log(fail.length ? `✗ mercato-1559 ROSSO (${fail.join(',')})${ROSSO ? ' — atteso col rosso' : ''}` : '✅ mercato-1559 VERDE');
process.exit(fail.length ? 1 : 0);
