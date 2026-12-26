#!/usr/bin/env node
/* [giro 2885 · PO-3112, scelta di Antonio 26/12 «Ingresso dalla panchina»] GUARDIANO: un campione (al piu' 12 punti sotto il livello della rosa) lasciato fuori
   due gare di fila non convocato, la terza va in panchina con ingresso nel finale (74'-84'). Chi e' molto sotto il livello, o ha una sola gara fuori, o e' sfinito,
   resta com'era. Rosso FL=__CPM_NO_G2885: sempre «non convocato», come prima. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G2885');
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 400, height: 300 } });
await installCdnRoutes(page); await page.addInitScript(f => { for (const k of f) window[k] = 1; }, FLAG);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);
await page.waitForFunction(() => typeof calcCoachDecision === 'function', null, { timeout: 120000 });
const r = await page.evaluate(() => {
  const nc = { nonConvocato: true, rating: null }, gioc = { rating: 6.5 };
  const mk = (o, hist) => ({ proStatus: 'pro', season: 2, week: 12, name: 'Prova Campione', age: 25, ovr: 89, club: { p: 99 }, coachTrust: 5, form: 70, fatigue: 10, squadRole: 'riserva', matchHistory: hist, ...o });
  const cd = (o, hist) => { const x = calcCoachDecision(mk(o, hist), 1, () => 0.5); return { s: x.status, m: x.entryMinute }; };
  return {
    fuori0: cd({}, [gioc]), fuori1: cd({}, [gioc, nc]), fuori2: cd({}, [gioc, nc, nc]), fuori3: cd({}, [nc, nc, nc]),
    debole: cd({ ovr: 70 }, [gioc, nc, nc]), stanco: cd({ fatigue: 90 }, [gioc, nc, nc]), interrotto: cd({}, [nc, nc, gioc]),
  };
});
await b.close(); srv.close();
const fail = [];
for (const k of ['fuori0', 'fuori1', 'interrotto']) if (r[k].s === 'bench' && r[k].m >= 74) fail.push(`${k}: ingresso nel finale senza due gare fuori di fila`);
for (const k of ['fuori2', 'fuori3']) if (!(r[k].s === 'bench' && r[k].m >= 74 && r[k].m <= 84)) fail.push(`${k}: atteso panchina 74-84, trovato ${r[k].s} ${r[k].m}`);
if (r.debole.s !== 'not_called') fail.push(`debole (ovr 70 in club da 99): atteso non convocato, trovato ${r.debole.s}`);
if (r.stanco.s === 'bench' && r.stanco.m >= 74) fail.push('stanco: non deve entrare nel finale');
console.log(JSON.stringify(r));
if (ROSSO) { console.log(fail.length ? 'ROSSO ' + fail.slice(0, 2).join(' | ') : 'ROSSO NON RIPRODOTTO'); process.exit(0); }
console.log(fail.length ? 'ROSSO ingresso-panchina-2885: ' + fail.join(' | ') : 'VERDE ingresso-panchina-2885'); process.exit(fail.length ? 1 : 0);
