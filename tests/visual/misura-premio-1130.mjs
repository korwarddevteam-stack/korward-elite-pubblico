#!/usr/bin/env node
/* Sonda: l'EROE in premiazione (Nazionale). Per ogni beat: clip attive, escursione di piedi/polpacci/bacino/mani nel riferimento del corpo
   (in 3,2 s di scena), quota della radice. Foto a 412. Uso: node misura-premio-1130.mjs [rosso-flag] [etichetta] */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const flag = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : null, et = process.argv[3] || 'v';
const kind = process.env.KIND || 'int', name = process.env.NOME || 'Coppa delle Nazioni';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; if (f) window[f] = true; }, flag);
await openMatch(page, port); await sleep(3000);
await page.evaluate(([n, k]) => window.__CPM_FORCE_CEREMONY({ name: n, kind: k }), [name, kind]);
await page.waitForFunction(() => window.__CPM_CER425 && window.__CPM_CER425.beatsD, null, { timeout: 60000 });
const bd0 = await page.evaluate(() => window.__CPM_CER425); const bd = bd0.beats.map((k, i) => [k, bd0.beatsD[i]]);
console.log('beats', JSON.stringify(bd));
let acc = 0; const punti = []; for (const x of bd) { const k = x[0], d = x[1]; punti.push([k, acc + d * 0.55]); acc += d; }
const NOMI = ['hL', 'hR', 'cL', 'cR', 'fL', 'fR', 'testa', 'bac'];
for (const [k, T] of punti) {
  await page.evaluate(t => { window.__CPM_CERT_SET = t; }, T); await sleep(300);
  { const t0 = Date.now(); while (Date.now() - t0 < 90000) { const c = await page.evaluate(() => window.__CPM_CERT1050 ? window.__CPM_CERT1050() : null); if (c == null || c >= T + 1.2) break; await sleep(250); } }
  const S = []; for (let i = 0; i < 10; i++) { const r = await page.evaluate(() => { const L = window.__CPM_FESTAV ? window.__CPM_FESTAV() : []; const e = L.find(x => x.eroe); return e ? { e, t: window.__CPM_CERT1050 ? window.__CPM_CERT1050() : null } : null; }); if (r) S.push(r); await sleep(350); }
  if (!S.length) { console.log(k, 'eroe non trovato'); continue; }
  const os = S.map(s => s.e.os); const nb = os[0].length / 3; const ex = {};
  for (let q = 0; q < nb; q++) { let m = 0; for (let c = 0; c < 3; c++) { const v = os.map(o => o[q * 3 + c]); m = Math.max(m, Math.max(...v) - Math.min(...v)); } ex[NOMI[q] || q] = +m.toFixed(3); }
  const ys = S.map(s => s.e.y), xs = S.map(s => s.e.x), zs = S.map(s => s.e.z);
  console.log(k, 'T', T.toFixed(1), 'scena', S[0].t?.toFixed(2), '→', S[S.length - 1].t?.toFixed(2), 'clip', S[S.length - 1].e.on.join(','), '| g', S[S.length - 1].e.g, 'loco', S[S.length - 1].e.loco,
    '| esc', JSON.stringify(ex), '| salto', (Math.max(...ys) - Math.min(...ys)).toFixed(3), 'sposta', Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)).toFixed(2));
  await page.screenshot({ path: `/tmp/s/${et}-${k}.jpg`, type: 'jpeg', quality: 80 });
}
console.log(errs.length ? 'pageerror ' + errs[0] : 'nessun pageerror');
await page.close(); await b.close(); srv.close();
