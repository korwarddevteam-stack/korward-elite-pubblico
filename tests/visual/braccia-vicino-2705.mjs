#!/usr/bin/env node
/* [giro 2705 · PO-2932 «occhio sempre alle braccia»] GUARDIANO: SI ABBRACCIA CHI C'E'. Partita vera: per ogni tifoso si rifanno i conti da fuori, dalle
   matrici dei corpi disegnati: dove il vicino di fila e' segnato ci deve essere un corpo a braccio (entro 1 u, stessa altezza), dove il lato e' segnato
   libero non ci deve essere nessuno entro 0,7 u. CPM_ROSSO=1 gira con __CPM_NO_G2705 (nessun segno: braccia stese nel vuoto) e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await p.addInitScript(([s, r]) => { window.__CPM_FOLLA_FN3398 = 1; if (r) window.__CPM_NO_G2705 = 1; window.__CPM_TOD = 'day'; window.__CPM_G171 = {}; window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.8, awayFill: 0.8, intensity: 0.7, capacity: 30000, attendance: 24000, seed: 7, meteo23: '' }; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000; try { localStorage.setItem('cpm-v3', JSON.stringify(s)); } catch (e) {} }, [SAVE, ROSSO]);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await p.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/.test(x.textContent || '')), null, { timeout: 90000 });
await sleep(800); await p.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/.test(x.textContent || '')).click());
await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(2000); await p.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(500);
await sleep(300);
await p.evaluate(() => window.__CPM_CAREER.playMatch()); await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE(), null, { timeout: 30000 }); await sleep(1500);
await p.keyboard.press('Enter'); await sleep(1500); await p.keyboard.press('Enter');
await p.waitForFunction(() => window.__CPM_FOLLA129 && window.__CPM_FOLLA129.corpi2705, null, { timeout: 150000 });
const Q = await p.evaluate(() => { const F = window.__CPM_FOLLA129, { m, c, su } = F.corpi2705(), n = c.length / 4, G = new Map(), k = (x, z) => Math.round(x) + '|' + Math.round(z);
  for (let i = 0; i < n; i++) { const q = k(m[i * 16 + 12], m[i * 16 + 14]); if (!G.has(q)) G.set(q, []); G.get(q).push(i); }
  let segnati = 0, vuoti = 0, liberi = 0, persi = 0;
  for (let i = 0; i < n; i++) { if (su[i]) continue; const x = m[i * 16 + 12], y = m[i * 16 + 13], z = m[i * 16 + 14], a = m[i * 16], b = m[i * 16 + 2], h = Math.hypot(a, b), lato = [9, 9];/* destra e sinistra del corpo */
    for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (const j of G.get((Math.round(x) + u) + '|' + (Math.round(z) + v)) || []) { if (j === i || su[j] || Math.abs(m[j * 16 + 13] - y) > 0.2) continue; const dx = m[j * 16 + 12] - x, dz = m[j * 16 + 14] - z, l = (dx * a + dz * b) / h, f = Math.abs(dx * b - dz * a) / h; if (f > 0.3) continue; const s = l > 0 ? 0 : 1; lato[s] = Math.min(lato[s], Math.abs(l)); }
    const V = Math.floor(c[i * 4 + 2] / 2 + 0.01); for (let s = 0; s < 2; s++) { if (V & (1 << s)) { segnati++; if (lato[s] > 1) vuoti++; } else { liberi++; if (lato[s] < 0.7) persi++; } } }
  return { gente: n, segnati, vuoti, liberi, persi }; });
console.log('braccia', JSON.stringify(Q));
if (!(Q.gente > 1000)) guai.push('folla non giudicata'); if (!Q.segnati) guai.push('nessun vicino segnato: braccia stese nel vuoto accanto alle scale'); if (Q.vuoti) guai.push(`${Q.vuoti} abbracci a nessuno`); if (Q.persi > 0.02 * Q.liberi) guai.push(`${Q.persi} vicini non visti su ${Q.liberi} lati liberi`); if (Q.liberi < 100) guai.push('nessun lato libero: la prova non dice niente');
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | ')); await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
