#!/usr/bin/env node
/* [giro 1072 · PO-1302, provvisori] GUARDIANO: LA MISURA DELLA SUOLA FA GLI STESSI CONTI, PIU' IN FRETTA.
   Alla prima partita del telefono (cache del giro 703 vuota) le riparazioni «a terra» delle clip (giri 366/381) misurano la suola
   suonando ogni clip su un clone del corpo: per ogni vertice SkinnedMesh.boneTransform rifaceva una moltiplicazione di matrici per
   ogni peso. Dal giro 1072 la matrice osso x inversa si fa una volta per osso e per lettura (_suola366, src/12).
   Due pagine fresche sullo stesso banco, corpi accesi, partita del provino:
     A = come esce (verde)   ·   B = __CPM_NO_G1072 (conti di prima)
   Giudica: (1) le tracce riparate sono IDENTICHE bit per bit (impronte __CPM_C703.calc, stesse chiavi, almeno 3 clip);
            (2) i testimoni 366/381 (prima/dopo) coincidono; (3) il tempo delle misure (__CPM_T1072.ms) in A e' al massimo il 60% di B.
   Rosso (CPM_PROVA_ROSSO=1): anche A gira coi conti di prima, la (3) deve cadere.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node suola-1072.mjs */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(lento) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript((l) => { window.__CPM_GLB = true; if (l) window.__CPM_NO_G1072 = true; }, lento);
  await openMatch(page, port, { skipLoadAll: true, name: 'Suola Banco' });
  let prec = -1, ferma = 0; const t0 = Date.now();
  while (Date.now() - t0 < 150000) {
    await sleep(1000);
    const n = await page.evaluate(() => (window.__CPM_T1072 && window.__CPM_T1072.n) || 0).catch(() => 0);
    if (n > 0 && n === prec) { if (++ferma >= 6) break; } else ferma = 0; prec = n;
  }
  const r = await page.evaluate(() => ({ t: window.__CPM_T1072 || null, calc: (window.__CPM_C703 && window.__CPM_C703.calc) || {}, t366: window.__CPM_T366 || {}, t381: window.__CPM_T381 || {} }));
  await ctx.close(); r.errs = errs; return r;
}
const A = await braccio(ROSSO), B = await braccio(true);
await b.close(); srv.close();
const kA = Object.keys(A.calc).sort(), kB = Object.keys(B.calc).sort();
const uguali = kA.length >= 3 && kA.length === kB.length && kA.every((k, i) => k === kB[i] && A.calc[k] === B.calc[k]);
const testi = JSON.stringify([A.t366, A.t381]) === JSON.stringify([B.t366, B.t381]);
const msA = A.t ? A.t.ms : NaN, msB = B.t ? B.t.ms : NaN, rap = msA / msB;
const veloce = A.t && B.t && A.t.n === B.t.n && A.t.n > 0 && rap <= 0.6;
console.log(`clip riparate A ${kA.length} · B ${kB.length} · tracce identiche bit per bit: ${uguali ? 'si' : 'NO'}`);
console.log(`testimoni 366/381 uguali: ${testi ? 'si' : 'NO'}`);
console.log(`misure della suola: A ${A.t ? A.t.n : 0} in ${msA.toFixed(0)} ms · B ${B.t ? B.t.n : 0} in ${msB.toFixed(0)} ms · rapporto ${rap.toFixed(2)} (tetto 0,60)`);
const errs = [...A.errs, ...B.errs]; if (errs.length) console.log('errori di pagina: ' + errs.slice(0, 3).join(' | '));
const ok = uguali && testi && veloce && !errs.length;
if (ROSSO) { if (uguali && !veloce) { console.log('braccio ROSSO · PROVA DEL ROSSO RIUSCITA: coi conti di prima il guardiano cade'); process.exit(0); } console.log('braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(1); }
console.log(`braccio VERDE · ${ok ? 'PASS' : 'FAIL'}`); process.exit(ok ? 0 : 1);
