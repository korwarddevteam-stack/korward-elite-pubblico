#!/usr/bin/env node
/* [giro 1963 · PO-2190] GUARDIANO testi-1963 — l'obbligo di riscatto «scatta con almeno N presenze» conta le presenze COL CLUB DEL
   PRESTITO, non quelle della stagione (fixtures/prestito-1923.json, fine stagione 2).
   (A) firma col tasto ACCETTA a gennaio (fixtures/italia-s5-1868.json, sett. 22, 16 presenze): il prestito ricorda le 16 presenze.
   (B) obbligo con 30 presenze in stagione, 24 alla firma: 6 col club del prestito, non scatta, torni al club madre, diario «6 presenze su 10».
   (C) stesse 30 presenze, 18 alla firma: 12, scatta. (D) salvataggio senza il campo: come prima (30 presenze, scatta).
   Rosso window.__CPM_NO_G1963 (B resta al club del prestito). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
let P = JSON.parse(fs.readFileSync(new URL('./fixtures/prestito-1923.json', import.meta.url))); P = P.player || P;
const FEL = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#1e3a8a', c2: '#b91c1c', nat: '🇮🇹', lg: 'Lega A' };
const CASI = [['prestito con obbligo', 30, 'Felsineo', /non è scattato \(6 presenze su 10\)/, 24], ['prestito con obbligo', 30, 'Laguna', /scattato con 12 presenze/, 18],
  ['prestito con obbligo', 30, 'Laguna', /scattato con 30 presenze/, null]];
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function caso([tipo, m, , , m0], rosso) {
  const Q = { ...P, matches: m, coachTrust: 70, loan: { parentClubId: 'bol', parentClub: FEL, parentContract: { duration: 3, wage: 20000, expiresAtSeason: 5 }, type: tipo, untilSeason: (P.season || 1) + 1, buyClause: 2500000, ...(m0 != null ? { matches1963: m0 } : {}), minMatches: tipo === 'prestito con obbligo' ? 10 : null } };
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([Q, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1963 = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: Q })); }, [Q, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(3500);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1500);
  const r = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const d = (p.diary || []).filter(x => x && x.season === (p.season || 1) - 1 && /prestito|Resti/.test(x.headline || ''));
    return { club: p.club && p.club.n, pres: /Presentazione ufficiale|PRESENTAZIONE ·/.test(document.body.innerText), diario: d.map(x => x.headline + ' — ' + x.body) }; });
  await page.close(); return { ...r, err };
}
const dif = [];
for (const c of CASI) { const V = await caso(c, false), R = await caso(c, true); const nome = c[0] + ' (' + c[1] + ' presenze, ' + c[4] + ' alla firma)';
  console.log(nome, '\n  verde', JSON.stringify(V), '\n  rosso', JSON.stringify(R));
  if (!new RegExp(c[2]).test(V.club || '')) dif.push(`${nome}: club ${V.club}`);
  if (!(V.diario.length === 1 && c[3].test(V.diario[0]))) dif.push(`${nome}: diario ${JSON.stringify(V.diario)}`);
  if (c[2] === 'Felsineo' && /Felsineo/.test(R.club || '')) dif.push(`rosso ${nome}: il guardiano non vede`);
  if (V.err.length) dif.push('errori di pagina: ' + V.err[0]); }
let IT = JSON.parse(fs.readFileSync(new URL('./fixtures/italia-s5-1868.json', import.meta.url))); IT = IT.player || IT;
{ const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((P) => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, { ...IT, week: 22, matches: 16, weekLived: false, injured: false, loan: null });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  await page.evaluate(() => { const C = window.__CPM_CAREER; const p = C.snapshot(); const c = CLUBS.filter(x => x.lg === p.club.lg && x.id !== p.club.id).sort((a, b) => a.p - b.p)[2];
    C.setOffer({ club: c, type: 'prestito con obbligo', buyClause: 3000000, minMatches: 10, minutaggio: 70, moralBonus: 5, growthBonus: 5, prestigeRatio: 1, wage: 30000, duration: 1 }); });
  await sleep(1500);
  const scheda = await page.evaluate(() => /scatta con almeno 10 presenze/.test(document.body.innerText));
  await page.evaluate(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); const b = az && [...az.querySelectorAll('button')].find(x => /^\s*accetta/i.test(x.innerText)); if (b) b.click(); });
  await sleep(2500); const ln = await page.evaluate(() => window.__CPM_CAREER.snapshot().loan);
  console.log('A firma a gennaio', JSON.stringify({ scheda, tipo: ln && ln.type, matches1963: ln && ln.matches1963 }));
  if (!scheda) dif.push('A: la scheda non dice «scatta con almeno 10 presenze»');
  if (!ln || ln.matches1963 !== 16) dif.push('A: il prestito firmato non ricorda le 16 presenze alla firma');
  await page.close(); }
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1963:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1963 (obbligo di riscatto sulle presenze col club del prestito)'); process.exit(0);
