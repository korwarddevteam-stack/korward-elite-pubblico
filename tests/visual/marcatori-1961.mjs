#!/usr/bin/env node
/* [giro 1961 · PO-2188] GUARDIANO marcatori-1961 — nella stessa classifica marcatori (lega dell'eroe, altre leghe, coppa, Europa) un
   cognome non si ripete; chi aveva gia' un cognome unico lo tiene; una stagione gia' cominciata in un salvataggio vecchio non cambia
   nomi (player.nomi1961 = stagione successiva). Carriere vere: fixtures/argentina-s5-1868.json e italia-s5-1868.json.
   Rosso window.__CPM_NO_G1961. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const FX = ['argentina-s5-1868.json', 'italia-s5-1868.json'].map(f => JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url))));
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage(); await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1961 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof generateLeagueScorers === 'function' && typeof marcatoriLega340 === 'function', null, { timeout: 90000 });
  const out = await page.evaluate((FX) => { const res = []; const dup = l => { const c = {}; for (const x of l) { if (x.isPlayer) continue; const ln = x.name.split(' ').slice(1).join(' '); c[ln] = (c[ln] || 0) + 1; } return Object.entries(c).filter(([, n]) => n > 1).map(([k, n]) => k + '×' + n); };
    for (const P0 of FX) for (let s = 1; s <= 6; s++) { const P = { ...P0, season: s, week: 38, nomi1961: 1 };
      const leghe = [...new Set(CLUBS.filter(c => c && !c.isU18).map(c => c.lg))];
      for (const lg of leghe) { const l = marcatoriLega340(P, lg, { week: 38, all: true }) || []; const d = dup(l); if (d.length) res.push({ s, lg, d }); } }
    const P = { ...FX[0], season: 2, week: 38 }; const vecchio = generateLeagueScorers({ ...P, nomi1961: 3 }, { week: 38, all: true }).map(x => x.name).join('|');
    const nuovo = generateLeagueScorers({ ...P, nomi1961: 1 }, { week: 38, all: true }); window.__CPM_NO_G1961 = 1; const prima = generateLeagueScorers({ ...P }, { week: 38, all: true }); delete window.__CPM_NO_G1961;
    const cnt = {}; prima.forEach(x => { if (!x.isPlayer) { const l = x.name.split(' ').slice(1).join(' '); cnt[l] = (cnt[l] || 0) + 1; } }); const unici = prima.filter(x => !x.isPlayer && cnt[x.name.split(' ').slice(1).join(' ')] === 1); const nn = new Set(nuovo.map(x => x.name)); const tenuti = unici.filter(x => nn.has(x.name)).length; const tot = unici.length;
    return { rip: res.length, esempio: res.slice(0, 3), vecchioUguale: vecchio === prima.map(x => x.name).join('|'), tenuti, tot }; }, FX);
  await page.close(); return { ...out, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify({ rip: R.rip, esempio: R.esempio }));
if (V.rip) dif.push(`cognomi ripetuti in ${V.rip} classifiche: ${JSON.stringify(V.esempio)}`);
if (!R.rip) dif.push('rosso: il guardiano non vede');
if (!V.vecchioUguale) dif.push('una stagione gia\' cominciata in un salvataggio vecchio cambia nomi');
if (V.tenuti !== V.tot) dif.push(`chi aveva gia' un cognome unico l'ha perso: tenuti ${V.tenuti} su ${V.tot}`);
if (V.err.length) dif.push('errori di pagina: ' + V.err[0]);
await br.close(); srv.close();
if (dif.length) { console.log('ROSSO marcatori-1961:\n- ' + dif.join('\n- ')); process.exit(1); }
console.log('VERDE marcatori-1961 (cognomi unici in ogni classifica marcatori, salvataggi vecchi coerenti)'); process.exit(0);
