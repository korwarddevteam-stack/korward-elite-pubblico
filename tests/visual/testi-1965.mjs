#!/usr/bin/env node
/* [giro 1965 · PO-2192] GUARDIANO testi-1965 — prestito con OPZIONE: come l'obbligo (giro 1963) il club decide sulle presenze COL CLUB
   DEL PRESTITO, e la soglia (8 presenze + fiducia del mister 50, invariate) e' scritta sulla scheda e nello Stato Prestito.
   (A) firma a gennaio col tasto (fixtures/italia-s5-1868.json, sett. 22, 16 presenze): la scheda dice «almeno 8 partite»; nello Stato
       Prestito «Fine S.<stagione> (questa stagione)» (diceva «S.<stagione+1> (1 stagione)») e «almeno 8 presenze · finora 0».
   (B) 30 presenze in stagione, 24 alla firma (6): non esercitata, torni al club madre, diario coi numeri. (C) 18 alla firma (12): resti.
   (D) salvataggio senza il campo: come prima. Rosso window.__CPM_NO_G1965 (B resta al club del prestito).
   [giro 1967 · PO-2194] in prestito la scheda Agente non chiede «Prepara rinnovo» per un contratto che si discute col club madre: dice
   cosa succede a fine prestito. Rosso window.__CPM_NO_G1967 (torna «Contratto in scadenza»). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
let P = JSON.parse(fs.readFileSync(new URL('./fixtures/prestito-1923.json', import.meta.url))); P = P.player || P;
const FEL = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#1e3a8a', c2: '#b91c1c', nat: '🇮🇹', lg: 'Lega A' };
const CASI = [['prestito con opzione', 30, 'Felsineo', /non ha esercitato l'opzione \(6 presenze, ne servivano 8/, 24], ['prestito con opzione', 30, 'Laguna', /esercitato l'opzione di riscatto dopo 12 presenze/, 18],
  ['prestito con opzione', 30, 'Laguna', /esercitato l'opzione di riscatto dopo 30 presenze/, null]];
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function caso([tipo, m, , , m0], rosso) {
  const Q = { ...P, matches: m, coachTrust: 70, loan: { parentClubId: 'bol', parentClub: FEL, parentContract: { duration: 3, wage: 20000, expiresAtSeason: 5 }, type: tipo, untilSeason: (P.season || 1) + 1, buyClause: 2500000, ...(m0 != null ? { matches1963: m0 } : {}), minMatches: tipo === 'prestito con obbligo' ? 10 : null } };
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([Q, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1965 = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: Q })); }, [Q, rosso]);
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
for (const c of (process.env.DBG ? [] : CASI)) { const V = await caso(c, false), R = await caso(c, true); const nome = c[0] + ' (' + c[1] + ' presenze, ' + c[4] + ' alla firma)';
  console.log(nome, '\n  verde', JSON.stringify(V), '\n  rosso', JSON.stringify(R));
  if (!new RegExp(c[2]).test(V.club || '')) dif.push(`${nome}: club ${V.club}`);
  if (!(V.diario.length === 1 && c[3].test(V.diario[0]))) dif.push(`${nome}: diario ${JSON.stringify(V.diario)}`);
  if (c[2] === 'Felsineo' && /Felsineo/.test(R.club || '')) dif.push(`rosso ${nome}: il guardiano non vede`);
  if (V.err.length) dif.push('errori di pagina: ' + V.err[0]); }
let IT = JSON.parse(fs.readFileSync(new URL('./fixtures/italia-s5-1868.json', import.meta.url))); IT = IT.player || IT;
async function firmaA(r1967) { const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([P, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1967 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, [{ ...IT, week: 22, matches: 16, weekLived: false, injured: false, loan: null }, r1967]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  await page.evaluate(() => { const C = window.__CPM_CAREER; const p = C.snapshot(); const c = CLUBS.filter(x => x.lg === p.club.lg && x.id !== p.club.id).sort((a, b) => a.p - b.p)[2];
    C.setOffer({ club: c, type: 'prestito con opzione', buyClause: 3000000, minutaggio: 70, moralBonus: 5, growthBonus: 5, prestigeRatio: 1, wage: 30000, duration: 1 }); });
  await sleep(1500);
  const scheda = await page.evaluate(() => /se giochi almeno 8 partite e il mister si fida di te/.test(document.body.innerText));
  await page.evaluate(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); const b = az && [...az.querySelectorAll('button')].find(x => /^\s*accetta/i.test(x.innerText)); if (b) b.click(); });
  await sleep(2500); for (let k = 0; k < 4; k++) { await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300); }
  const ln = await page.evaluate(() => window.__CPM_CAREER.snapshot().loan);
  await page.evaluate(() => window.__CPM_CAREER.goTab('agente')); await sleep(1500);
  if (process.env.DBG) console.log((await page.evaluate(() => document.body.innerText)).split('\n').filter(x => /prest|scadenza|riscatto/i.test(x)).join(' / '));
  const stato = await page.evaluate(() => { const t = document.body.innerText; const i = t.search(/Stato Prestito/i); return i < 0 ? '' : t.slice(i, i + 400).replace(/\s+/g, ' '); });
  const sn = IT.season || 1; const agente = await page.evaluate(() => { const t = document.body.innerText; return { scad: /Contratto in scadenza/.test(t), pr: /Sei in prestito: il contratto si discute col club proprietario\. A fine stagione resti se il club ti riscatta, altrimenti torni a?l?l?o? ?FC [^.]+/.test(t) }; });
  if (r1967) { await page.close(); return agente; }
  console.log('A firma a gennaio', JSON.stringify({ agente, scheda, tipo: ln && ln.type, matches1963: ln && ln.matches1963, stato }));
  if (!scheda) dif.push('A: la scheda non dice la soglia dell\'opzione');
  if (!new RegExp('Fine S\\.' + sn + ' \\(questa stagione\\)').test(stato)) dif.push('A: lo Stato Prestito non dice la scadenza vera');
  if (!/almeno 8 presenze e la fiducia del mister · finora 0/.test(stato)) dif.push('A: lo Stato Prestito non dice la soglia dell\'opzione');
  if (!ln || ln.matches1963 !== 16) dif.push('A: il prestito firmato non ricorda le 16 presenze alla firma');
  if (agente.scad || !agente.pr) dif.push('A (1967): in prestito l\'Agente non dice cosa succede a fine prestito ' + JSON.stringify(agente));
  await page.close(); return agente; }
await firmaA(false); { const R67 = await firmaA(true); console.log('A rosso 1967', JSON.stringify(R67)); if (!R67.scad) dif.push('rosso 1967: il guardiano non vede'); }
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO testi-1965:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE testi-1965 (opzione di riscatto sulle presenze col club del prestito, soglia scritta)'); process.exit(0);
