#!/usr/bin/env node
/* [giro 3224 · PO-3451 «il festeggiamento non deve essere impallato dai pali e traverse», Antonio 27/12 13:36] GUARDIANO.
   La festa di fine partita (vittoria larga) dopo un'ultima azione finita sotto una porta: per ogni ripresa (abbraccio da vicino, gruppo,
   festa larga) si conta quanti punti del corpo dell'eroe (piedi, ginocchia, bacino, petto, testa) sono visti ATTRAVERSO il volume di una
   porta (pali, traversa, rete e telaio), sulla camera disegnata (__CPM_G96). Le due porte, i due tempi (nel secondo i lati si scambiano).
   VERDE: zero punti coperti e camera sempre dentro i cartelloni. ROSSO __CPM_NO_G3224: la porta copre l'eroe a entrambe le porte.
   Una ripresa senza misura = «non giudicato» = rosso. CPM_FOTO=cartella salva le immagini · CPM_W=360 cambia la larghezza. */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
/* punti del corpo coperti dal volume di una delle due porte: x 48,5-51,2 · |z| < 3,8 · y < 2,6 */
export const coperti = (c, h) => [0.1, 0.5, 0.95, 1.4, 1.8].filter(y => [1, -1].some(s => { let a = 0, b = 1; const o = [h[0] * s, y, h[1]], d = [c[0] * s - o[0], c[1] - y, c[2] - h[1]];
  for (const [i, lo, hi] of [[0, 48.5, 51.2], [1, -1, 2.6], [2, -3.8, 3.8]]) { if (Math.abs(d[i]) < 1e-6) { if (o[i] < lo || o[i] > hi) return false; continue; } const p = (lo - o[i]) / d[i], q = (hi - o[i]) / d[i]; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)); }
  return b > a + 1e-6; })).length;
const CASI = [{ n: 'porta sinistra, primo tempo', min: 40, xz: [-46.5, 1] }, { n: 'porta destra, secondo tempo', min: 88, xz: [46.5, -1] }], T = [0.6, 1.6, 3, 4.5, 6, 8];
const srv = await startServer(), b = await launchBrowser(), W = +(E.CPM_W || 412), ctx = await b.newContext({ viewport: { width: W, height: 915 }, isMobile: true, hasTouch: true }), p = await ctx.newPage(), err = [];
p.on('pageerror', e => err.push(String(e.message).slice(0, 160))); await installCdnRoutes(p);
await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_TOD = 'night'; });
await openMatch(p, srv.address().port, { name: 'Porta3224' }); await sleep(2500);
const M = {};
for (const rosso of [false, true]) for (const [i, C] of CASI.entries()) {
  await p.evaluate(([r, C]) => { window.__CPM_NO_G3224 = r ? 1 : 0; window.__CPM_SALTA297(C.min, 4, 0); }, [rosso, C]); await sleep(500);
  await p.evaluate(C => { window.__CPM_CER3224 = C.xz; window.__CPM_FORCE_CEREMONY({ name: 'Vittoria larga', kind: 'bigwin', light: true, festa: { titolo: 'Doppietta', punteggio: '4 – 0', avversario: 'FC Prova', casa: true, voci: [] } }); }, C); await sleep(1500);
  await p.evaluate(() => { window.__CPM_CERT_SET = -1; }); await sleep(800); /* la festa riparte da capo: il gruppo si mette in posto nel primo fotogramma */
  const o = []; for (const t of T) { /* l'orologio della festa si inchioda: si rimette lo stesso istante finche' la camera e' arrivata */
    let q = null, pr = null; for (let k = 0; k < 60; k++) { await p.evaluate(t => { window.__CPM_CERT_SET = t; }, t); await sleep(250); pr = q; q = await p.evaluate(() => window.__CPM_G96 && window.__CPM_G96()).catch(() => null); if (k > 3 && q && q.c && pr && pr.c && Math.hypot(q.c[0] - pr.c[0], q.c[1] - pr.c[1], q.c[2] - pr.c[2]) < 0.03) break; }
    o.push(q && q.c && q.hw ? { t, n: coperti(q.c, q.hw), c: q.c, h: q.hw, ph: await p.evaluate(() => window.__CPM_PHASE()) } : null);
    if (E.CPM_FOTO) { fs.mkdirSync(E.CPM_FOTO, { recursive: true }); await p.screenshot({ path: `${E.CPM_FOTO}/${rosso ? 'prima' : 'dopo'}-${i}-${t}-${W}.jpg`, type: 'jpeg', quality: 88 }); } }
  M[(rosso ? 'R' : 'V') + i] = o; console.log((rosso ? 'rosso' : 'verde') + ' ' + C.n + ': ' + o.map(x => x ? `${x.t}s ${x.n}/5 cam ${x.c.map(v => v.toFixed(1))} eroe ${x.h.map(v => v.toFixed(1))}` : 'non misurato').join(' · '));
}
await b.close(); srv.close();
const fail = [], ok = o => o.every(x => x && x.ph === 'ceremony');
for (const i in CASI) { const v = M['V' + i], r = M['R' + i]; if (!ok(v) || !ok(r)) { fail.push(`${CASI[i].n}: non giudicato`); continue; }
  if (v.some(x => x.n)) fail.push(`verde ${CASI[i].n}: la porta copre l'eroe`); if (v.some(x => Math.abs(x.c[2]) > 33 || Math.abs(x.c[0]) > 48.4)) fail.push(`verde ${CASI[i].n}: camera fuori dal campo`);
  if (!r.some(x => x.n >= 2)) fail.push(`rosso ${CASI[i].n}: il difetto di prima non si vede`); }
if (err.length) fail.push('errori di pagina ' + err[0]);
console.log(fail.length ? '❌ porta-festa-3224 ROSSO: ' + fail.join(' · ') : '✅ porta-festa-3224 VERDE'); process.exit(fail.length ? 1 : 0);
