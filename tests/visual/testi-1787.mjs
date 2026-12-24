#!/usr/bin/env node
/* [giri 1787 e 1789] GUARDIANO testi-1787 — (A, giro 1787) «Capocannoniere — Lega: N gol» conta i gol di CAMPIONATO (misurato: 21 con 19
   in campionato e 2 in Coppa): stagione chiusa vera (settimana 39, schermata di fine stagione) con 40 gol in campionato e 5 in Coppa.
   (B, giro 1789) nella corsa al capocannoniere a pari gol il capitolo dice «Appaiati · l'hai raggiunto», non «Sei davanti»
   (__CPM_CAREER.serial1483, serie «bomber» alla seconda puntata). Rossi window.__CPM_NO_G1787 / __CPM_NO_G1789. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1787 = 1; window.__CPM_NO_G1789 = 1; } for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1200);
  /* B: la seconda puntata della corsa, col tuo conto pari a quello del rivale */
  const B = await page.evaluate(() => { const C = window.__CPM_CAREER, p0 = C.snapshot(), sn = p0.season || 1;
    const base = { ...p0, week: 28, serial: { k: 'bomber', s: sn, club: (p0.club && p0.club.id) || '', ep: 1, w: 18, ch: ['punto'] } };
    const v0 = C.serial1483(base); if (!v0 || !v0.ctx || !v0.ctx.rv) return { t: null };
    const g = v0.ctx.rv.g; const mh = (p0.matchHistory || []).filter(m => m && (m.cup || m.euro || m.national)).concat([{ season: sn, week: 1, goals: g, cup: false }]);
    const p = { ...base, matchHistory: mh, seasonCarry: null }; const v = C.serial1483(p); return { rv: g, t: v && v.t, d: v && v.d }; });
  /* A: stagione chiusa con 40 gol in campionato e 5 in Coppa */
  await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(), sn = p.season || 1;
    C.patch({ week: 39, seasonClosedAt: 0, lastAwards: null, diary: [], goals: 45, seasonCarry: null, matchHistory: [{ season: sn, week: 5, goals: 40, rating: 9 }, { season: sn, week: 8, goals: 5, cup: true, rating: 9 }] }); });
  await sleep(1200); await page.evaluate(() => window.__CPM_CAREER.avanza912()); await sleep(3500);
  const A = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return (p.diary || []).filter(x => x.type === 'league_top_scorer').map(x => x.body); });
  await page.close(); return { A, B, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: A ${x.A[0] || 'nessuna riga'} | B (rivale a ${x.B.rv}) ${x.B.t} · ${(x.B.d || '').slice(0, 60)} · errori ${x.err.length}`);
if (!V.A.length || !R.A.length || !V.B.t || !R.B.t) dif.push('non giudicato: capocannoniere o corsa non usciti');
if (V.A.length && !/^40 gol in campionato/.test(V.A[0])) dif.push('verde: il capocannoniere non conta i gol di campionato');
if (V.B.t && !(V.B.t === 'Appaiati' && /l'hai raggiunto/.test(V.B.d))) dif.push('verde: a pari gol dice ancora «Sei davanti»');
if (R.A.length && !/^45 gol in S\./.test(R.A[0])) dif.push('rosso A: il guardiano non vede');
if (R.B.t && R.B.t !== 'Sei davanti') dif.push('rosso B: il guardiano non vede');
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await browser.close(); srv.close();
if (dif.length) { for (const x of dif) console.log('✗ ' + x); console.log('❌ testi-1787'); process.exit(1); }
console.log('✅ testi-1787 VERDE (e il rosso torna ai gol di tutte le coppe e a «Sei davanti»)'); process.exit(0);
