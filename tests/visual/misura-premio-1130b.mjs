#!/usr/bin/env node
/* Sonda continua: l'eroe per tutta la premiazione della Nazionale, un campione ogni ~120 ms reali: beat, tempo di scena, gesto,
   radice (x,y,z) e piedi/polpacci nel riferimento del corpo. Stampa per beat: escursione dei piedi, passi (alternanza del piede piu' alto). */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const flag = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : null, et = process.argv[3] || 'v';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: +(process.env.VW||412), height: +(process.env.VH||915) }, deviceScaleFactor: 1 }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; if (f) for (const x of f.split(',')) window[x] = true; }, flag);
await openMatch(page, port); await sleep(3000);
await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'Coppa delle Nazioni', kind: 'int' }));
await page.waitForFunction(() => window.__CPM_CER425 && window.__CPM_CER425.beatsD, null, { timeout: 60000 });
const C = await page.evaluate(() => window.__CPM_CER425); const ends = []; let a = 0; for (const d of C.beatsD) { a += d; ends.push(a); }
const beatAt = t => { for (let i = 0; i < ends.length; i++) if (t < ends[i]) return C.beats[i]; return 'oltre'; };
const S = []; const t0 = Date.now(); let shot = 0;
while (Date.now() - t0 < 400000) {
  const r = await page.evaluate(() => { const L = window.__CPM_FESTAV ? window.__CPM_FESTAV() : []; const e = L.find(x => x.eroe); return e ? { t: window.__CPM_CERT1050(), os: e.os, nm: e.nm, x: e.x, y: e.y, z: e.z, g: e.g, gw: e.gw, on: e.on, run: e.run, loco: e.loco, tutti: L.map(q => ({ os: q.os.slice(0, 24), x: q.x, z: q.z, y: q.y, g: q.g, run: q.run, eroe: q.eroe })) } : null; });
  if (!r) { await sleep(120); continue; } S.push(r);
  if (r.t > ends[ends.length - 1] + 1) break;
  if (r.t > [10, 13, 16][shot]) { await page.screenshot({ path: `/tmp/s/${et}-t${shot}.jpg`, type: 'jpeg', quality: 80 }); shot++; }
  await sleep(80);
}
const nm = S.find(s => s.nm)?.nm || []; const ix = n => nm.indexOf(n);
const foot = (s, n) => { const i = ix(n); return i < 0 ? null : [s.os[i * 3], s.os[i * 3 + 1], s.os[i * 3 + 2]]; };
for (const bk of [...C.beats]) {
  const L = S.filter(s => beatAt(s.t) === bk); if (L.length < 3) { console.log(bk, 'campioni', L.length); continue; }
  let alt = 0, prev = null, dmax = 0, ex = 0; const ys = L.map(s => s.y);
  for (const s of L) { const fl = foot(s, 'foot_l'), fr = foot(s, 'foot_r'); if (!fl || !fr) continue; const d = fl[1] - fr[1]; dmax = Math.max(dmax, Math.abs(d)); const sg = Math.abs(d) > 0.03 ? Math.sign(d) : 0; if (sg && prev && sg !== prev) alt++; if (sg) prev = sg; }
  for (const n of ['foot_l', 'foot_r', 'calf_l', 'calf_r']) { const v = L.map(s => foot(s, n)).filter(Boolean); for (let c = 0; c < 3; c++) { const q = v.map(p => p[c]); ex = Math.max(ex, Math.max(...q) - Math.min(...q)); } }
  const xs = L.map(s => s.x), zs = L.map(s => s.z);
  const gs = [...new Set(L.map(s => s.g + '/' + (s.loco || '-') + '/r' + s.run))].slice(0, 6).join(' '); const ons=[...new Set(L.flatMap(s=>(s.on||[]).map(o=>o.replace(/:[0-9.]+$/,''))))].join(',');
  console.log(bk.padEnd(8), 'n', L.length, 'scena', L[0].t.toFixed(1) + '-' + L[L.length - 1].t.toFixed(1), '| gambe esc', ex.toFixed(3), 'dislivello piedi', dmax.toFixed(3), 'alternanze', alt, '| y', Math.min(...ys).toFixed(2) + '..' + Math.max(...ys).toFixed(2), 'sposta', Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)).toFixed(2), '|', gs, '| on', ons);
}
if (process.env.DUMP) for (const s of S.filter(s => beatAt(s.t) === process.env.DUMP)) { const fl = foot(s, 'foot_l'), fr = foot(s, 'foot_r'); console.log(s.t.toFixed(2), s.x, s.y, s.z, s.g, s.gw, 'run', s.run, s.loco, 'piedi', fl && fl.map(v=>v.toFixed(2)).join('/'), fr && fr.map(v=>v.toFixed(2)).join('/')); }
for (const bk of ['captain','pass','fest','lift']) { const L = S.filter(s => beatAt(s.t) === bk && s.tutti); if (L.length < 3) continue; const n = Math.min(...L.map(s => s.tutti.length)); const righe = [];
  for (let c = 0; c < n; c++) { let ex = 0, alt = 0, prev = null; for (const k of [4,5,6,7]) for (let d = 0; d < 3; d++) { const q = L.map(s => s.tutti[c].os[k*3+d]); ex = Math.max(ex, Math.max(...q) - Math.min(...q)); }
    for (const s of L) { const o = s.tutti[c].os; const dd = o[5*3+1] - o[7*3+1]; const sg = Math.abs(dd) > 0.03 ? Math.sign(dd) : 0; if (sg && prev && sg !== prev) alt++; if (sg) prev = sg; }
    const xs = L.map(s => s.tutti[c].x), zs = L.map(s => s.tutti[c].z), last = L[L.length-1].tutti[c];
    righe.push(`#${c}${last.eroe?'E':''} ${last.g||'-'} r${last.run} esc${ex.toFixed(2)} alt${alt} mv${Math.hypot(Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs)).toFixed(2)} @${last.x},${last.z}`); }
  console.log('CORPI', bk, '\n  ' + righe.join('\n  ')); }
console.log('ossa', nm.join(','), errs.length ? 'pageerror ' + errs[0] : 'nessun pageerror');
await page.close(); await b.close(); srv.close();
