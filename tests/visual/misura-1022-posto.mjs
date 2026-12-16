#!/usr/bin/env node
/* [giro 1022 PO-1211, segnalazione PO 16/12 «giocatori che si muovono sul posto senza alcun senso»] SONDA a tappeto sugli highlight.
   Corpi accesi, 412x915, teatro e costruzione accesi, pagina nuova per scena. Per ogni tipo d'azione (deriveHL: tiro, testa, cross,
   passaggio, dribbling, contrasto, piazzati) forza una scena, resta CPM_LETTURA s in lettura, risolve, e misura per ogni corpo di campo
   (mesh, __CPM_STATE) su finestre di 2 s di scena: strada percorsa e spostamento netto. «Sul posto» = strada >= 0,6 u con netto
   <= strada/4 (va e torna). Uso: node misura-1022-posto.mjs (CPM_TIPI · CPM_LETTURA · CPM_FLAG). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const TIPI = (process.env.CPM_TIPI || 'shot,header,cross,pass,dribble,tackle,freekick').split(',');
const LETT = +(process.env.CPM_LETTURA || 3); const DOPO = +(process.env.CPM_DOPO || 3.5);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function pagina() {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; (f || '').split(',').forEach(k => { if (k) window[k] = 1; }); }, process.env.CPM_FLAG || '');
  await openMatch(page, port);
  await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {});
  await sleep(600); return page;
}
const scena = (page) => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
const leggi = (page) => page.evaluate(() => { const s = window.__CPM_STATE && window.__CPM_STATE(); if (!s || !s.ok) return null;
  return { t: window.__CPM_SCENET || 0, ph: window.__CPM_PHASE && window.__CPM_PHASE(), p: s.players.map(p => (p.team === 'home' || p.team === 'away') ? [+(p.x - 50).toFixed(3), +((p.y - 50) * 0.68).toFixed(3), p.onScreen ? 1 : 0, p.gk ? 1 : 0, p.team === 'home' ? 1 : 0] : null) }; }).catch(() => null);
let page = await pagina();
const TOT = await page.evaluate(() => SITUATIONS.length);
const R = [];
for (const T of TIPI) {
  const c = await page.evaluate((T) => { const L = SITUATIONS.map((s, gi) => ({ gi, k: (s.actions || []).findIndex(a => { try { return (deriveHL(s, a) || {}).type === T; } catch (e) { return false; } }) })).filter(c => c.k >= 0); return L[Math.floor(L.length / 2)] || null; }, T);
  if (!c) { console.log('  ' + T + ': nessuna scena'); continue; }
  await page.close().catch(() => {}); page = await pagina();
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), (c.gi + 61) % TOT).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.6) await sleep(80); }
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), c.gi).catch(() => {});
  const camp = []; let s0 = await scena(page); let t0 = Date.now();
  while (Date.now() - t0 < 60000) { const o = await leggi(page); if (o) { camp.push(o); if (o.t - s0 >= LETT) break; } await sleep(90); }
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), c.k).catch(() => {});
  s0 = await scena(page); t0 = Date.now();
  while (Date.now() - t0 < 60000) { const o = await leggi(page); if (o) { camp.push(o); if (o.t - s0 >= DOPO) break; } await sleep(90); }
  /* finestre di 2 s di scena per corpo */
  const fin = { lettura: { n: 0, posto: 0 }, esito: { n: 0, posto: 0 } }; const peggio = [];
  for (let i = 0; i < camp.length; i++) {
    let j = i; while (j < camp.length && camp[j].t - camp[i].t < 2) j++; if (j >= camp.length) break;
    const fase = /^hl_result/.test(camp[i].ph || '') ? 'esito' : 'lettura';
    for (let k = 0; k < camp[i].p.length; k++) { const a = camp[i].p[k]; if (!a || a[3] || !a[2]) continue;
      let strada = 0, ok = true; for (let q = i + 1; q <= j; q++) { const u = camp[q].p[k], v = camp[q - 1].p[k]; if (!u || !v) { ok = false; break; } const d = Math.hypot(u[0] - v[0], u[1] - v[1]); if (d > 3) { ok = false; break; } strada += d; }
      if (!ok) continue; const z = camp[j].p[k]; const netto = Math.hypot(z[0] - a[0], z[1] - a[1]);
      fin[fase].n++; if (strada >= 0.6 && netto <= strada / 4) { fin[fase].posto++; if (peggio.length < 6) peggio.push({ i: k, fase, t: +(camp[i].t - camp[0].t).toFixed(1), strada: +strada.toFixed(2), netto: +netto.toFixed(2) }); } }
  }
  const row = { tipo: T, gi: c.gi, lettura: fin.lettura.posto + '/' + fin.lettura.n, esito: fin.esito.posto + '/' + fin.esito.n, esempi: peggio };
  R.push(row); console.log('  ' + JSON.stringify(row));
}
await page.close().catch(() => {}); await b.close(); srv.close();
const tl = R.reduce((s, r) => { const [a, b] = r.lettura.split('/').map(Number); return [s[0] + a, s[1] + b]; }, [0, 0]);
const te = R.reduce((s, r) => { const [a, b] = r.esito.split('/').map(Number); return [s[0] + a, s[1] + b]; }, [0, 0]);
console.log(`[posto-1022] finestre «sul posto»: lettura ${tl[0]}/${tl[1]} (${(100 * tl[0] / Math.max(1, tl[1])).toFixed(1)}%) · esito ${te[0]}/${te[1]} (${(100 * te[0] / Math.max(1, te[1])).toFixed(1)}%)`);
