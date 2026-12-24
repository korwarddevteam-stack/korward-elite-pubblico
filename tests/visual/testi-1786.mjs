#!/usr/bin/env node
/* [giri 1786 e 1788] GUARDIANO testi-1786 — a fine stagione il diario racconta la retrocessione del club (giro 1786: misurato quattro
   cambi di lega in cinque stagioni senza una riga) e la coppa europea vinta in finale (giro 1788: KEC e KCC vinte con «CAMPIONE» solo
   nell'avviso). Sul gestore vero (__CPM_CAREER.startNewSeason) da una stagione chiusa ultimo in classifica, con la finale di KEC vinta.
   Rossi window.__CPM_NO_G1786 e window.__CPM_NO_G1788: le due righe spariscono. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1786 = 1; window.__CPM_NO_G1788 = 1; } for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1200);
  const pre = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); const me = p.club.id;
    const st = (p.standings || []).map((r, i) => ({ ...r, played: 34, pts: (r.id === me || r.n === p.club.n) ? 5 : 40 + i, gf: 40, ga: 40 }));
    C.patch({ week: 38, standings: st, diary: [], euro: { ...(p.euro || {}), competition: 'UEL', active: true, phase: 'champion', champion: true, koResults: [{ phase: 'final', name: 'Finale', opp: 'FC Lontano', homeScore: 2, awayScore: 1, won: true }] } });
    return { lg: p.club.lg, n: st.length }; });
  await sleep(1000);
  const ok = await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(2500);
  const d = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, lg: p.club && p.club.lg, d: (p.diary || []).map(x => x.headline + ' · ' + x.body) }; });
  await page.close(); return { pre, ok, ...d, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) { console.log(`${n}: ${x.pre.lg} → ${x.lg} (stagione ${x.s}, ${x.pre.n} squadre) · errori ${x.err.length}`); x.d.filter(t => /Retroc|Promoss|scende in|sale in|Campioni|finale persa/.test(t)).forEach(t => console.log('   ' + t.slice(0, 150))); }
if (V.ok !== true || V.lg === V.pre.lg) dif.push('la stagione non si e\' chiusa con la retrocessione (non giudicato)');
if (!V.d.some(t => /^(Retrocessi in .*scende in|FC Frankfurt scende in .*Tu cambi maglia)/.test(t))) dif.push('verde: nessuna riga di retrocessione');
if (!V.d.some(t => /^Campioni: .*vince la finale con FC Lontano, 2-1/.test(t))) dif.push('verde: nessuna riga della coppa europea vinta');
if (R.d.some(t => /^Retrocessi in|scende in .*Tu cambi|^Campioni: /.test(t))) dif.push('rosso: le righe ci sono anche col codice di prima');
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await browser.close(); srv.close();
if (dif.length) { for (const x of dif) console.log('✗ ' + x); console.log('❌ testi-1786'); process.exit(1); }
console.log('✅ testi-1786 VERDE (e il rosso lascia il diario muto)'); process.exit(0);
