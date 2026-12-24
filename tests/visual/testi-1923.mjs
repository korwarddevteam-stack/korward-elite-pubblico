#!/usr/bin/env node
/* [giri 1923-1924] GUARDIANO testi-1923 — il prestito giocato fino in fondo, contro i fatti (carriera vera: Felsineo → FC Laguna in Lega B,
   fixtures/prestito-1923.json, a fine stagione 2; il prestito viene rimesso in scadenza con i quattro esiti).
   (1923) rientro dal prestito (semplice, opzione non esercitata): niente «Presentazione ufficiale: sciarpa, maglia e prima domanda»
          nel club che e' il tuo. Chi resta (opzione esercitata, obbligo scattato) non ha la presentazione: e' gia' stato presentato.
   (1924) l'esito del prestito ha la sua riga nel diario (prima solo un avviso di 3 secondi), coi fatti veri.
   Rossi window.__CPM_NO_G1923 / __CPM_NO_G1924. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
let P = JSON.parse(fs.readFileSync(new URL('./fixtures/prestito-1923.json', import.meta.url))); P = P.player || P;
const FEL = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#1e3a8a', c2: '#b91c1c', nat: '🇮🇹', lg: 'Lega A' };
const CASI = [['prestito', 30, 'Felsineo', /Finita la stagione in prestito, torni al FC Felsineo/], ['prestito con opzione', 3, 'Felsineo', /non ha esercitato l'opzione( \(\d+ presenze, ne servivano 8 e la fiducia del mister\))?: torni al FC Felsineo/],
  ['prestito con opzione', 30, 'Laguna', /ha esercitato l'opzione di riscatto( dopo \d+ presenze)?: resti a titolo definitivo/], ['prestito con obbligo', 30, 'Laguna', /obbligo di riscatto è scattato con 30 presenze/]];
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function caso([tipo, m], rosso) {
  const Q = { ...P, matches: m, coachTrust: 70, loan: { parentClubId: 'bol', parentClub: FEL, parentContract: { duration: 3, wage: 20000, expiresAtSeason: 5 }, type: tipo, untilSeason: (P.season || 1) + 1, buyClause: 2500000, minMatches: tipo === 'prestito con obbligo' ? 10 : null } };
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([Q, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1923 = 1; window.__CPM_NO_G1924 = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: Q })); }, [Q, rosso]);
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
for (const c of CASI) { const V = await caso(c, false), R = await caso(c, true); const nome = c[0] + ' (' + c[1] + ' presenze)';
  console.log(nome, '\n  verde', JSON.stringify(V), '\n  rosso', JSON.stringify(R));
  if (!new RegExp(c[2]).test(V.club || '')) dif.push(`${nome}: club ${V.club}`);
  if (V.pres) dif.push(`1923 ${nome}: presentazione come acquisto nuovo`);
  if (!(V.diario.length === 1 && c[3].test(V.diario[0]))) dif.push(`1924 ${nome}: diario ${JSON.stringify(V.diario)}`);
  if (R.diario.length) dif.push(`rosso 1924 ${nome}: il guardiano non vede`);
  if (c[2] === 'Felsineo' && !R.pres) dif.push(`rosso 1923 ${nome}: il guardiano non vede`);
  if (V.err.length) dif.push('errori di pagina: ' + V.err[0]); }
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1923:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1923 (prestito: rientro senza presentazione, esito nel diario, quattro casi)'); process.exit(0);
