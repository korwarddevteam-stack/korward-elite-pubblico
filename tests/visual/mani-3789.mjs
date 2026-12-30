#!/usr/bin/env node
/* [giro 3789 · PO-4016] GUARDIANO: posare le mani sulle gambe costa meno, e le mani stanno nello stesso identico punto.
   Apre dal gioco l'infermeria e lo studio del mental coach (salvataggio vero). Per le prime persone sedute rifa' la posa cinque volte per parte sullo STESSO corpo, alternando
   senza il giro / col giro, ogni volta con gli elenchi da rifare:
   P · posa: tutte le ossa delle braccia uguali cifra per cifra (Object.is, nessuna tolleranza);
   T · tempo: somma dei tempi piu' bassi col giro <= 0,8 volte quella senza. E' un rapporto fra due conti fatti uno dopo l'altro sulla stessa pagina: una macchina lenta li allunga insieme.
   Rosso: CPM_ROSSO=1 (il giro resta spento anche dal suo lato): T deve cadere. CPM_CPU=n rallenta il processore. */
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 1), QUOTA = 0.8, rotti = [];
const ok = (k, c, t) => { console.log(`  ${c ? '✓' : '✗'} ${k} · ${t}`); if (!c) rotti.push(k); };
const srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), pe = []; page.on('pageerror', e => pe.push(e.message.slice(0, 200)));
await page.addInitScript(s => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_IMPEGNI863: 1, __CPM_INFERMERIA1018: 1, __CPM_SCENE2569: 1 }); localStorage.setItem('cpm-v3', s); }, testo);
if (CPU > 1) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 60000 });
await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apri3438, null, { timeout: 60000 }); await sleep(2500);
await page.evaluate(rosso => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} const V = window.__V3789 = [], f = _maniSu1884;
  _maniSu1884 = (av, w, g) => { if (!av.userData.m1884 && w > 0 && V.length < 6 && !V.some(q => q.id === av.uuid)) {
    const o = []; av.traverse(x => { if (x.isBone) o.push([x, x.quaternion.clone(), x.position.clone()]); });
    const rimetti = () => { delete av.userData.m1884; for (const [x, q, p] of o) { x.quaternion.copy(q); x.position.copy(p); } av.updateMatrixWorld(true); };
    const prova = spento => { window.__CPM_NO_G3789 = spento ? 1 : undefined; rimetti(); av.traverse(x => { if (x.isSkinnedMesh) _P3454.delete(x.geometry); }); const t = performance.now(); f(av, w, g); return { ms: performance.now() - t, P: av.userData.m1884.posa.flatMap(z => z[1].toArray()) }; };
    const A = [], B = []; let diverse = 0, cifre = 0; for (let i = 0; i < 5; i++) { const r = prova(true), v = prova(rosso); A.push(r.ms); B.push(v.ms); for (let k = 0; k < r.P.length; k++) { cifre++; if (!Object.is(r.P[k], v.P[k])) diverse++; } }
    V.push({ id: av.uuid, senza: Math.min(...A), col: Math.min(...B), diverse, cifre }); window.__CPM_NO_G3789 = undefined; rimetti(); }
    return f(av, w, g); }; }, ROSSO);
const tutti = [];
for (const [fam, k, d, n] of [['infermeria', '', { tipo: 'fisio', label: 'Stiramento' }, 1], ['staff', 'mental', { liv: 1 }, 1]]) {
  await page.evaluate(([f, k, d]) => window.__CPM_CAREER.apri3438(f, d || k), [fam, k, d]);
  await page.waitForFunction(n => window.__V3789.length >= n, n, { timeout: 90000 }).catch(() => {}); await sleep(1500);
  const L = await page.evaluate(() => window.__V3789.splice(0)); tutti.push(...L);
  ok('A', L.length >= n, `${fam}: ${L.length} persone con le mani sulle gambe · ` + L.map(q => `${q.senza.toFixed(0)}->${q.col.toFixed(0)} ms`).join(' · '));
  if (fam === 'infermeria') { await page.locator('text=/Salta/').first().click({ timeout: 5000 }).catch(() => {}); await sleep(1500); }
}
const s = q => tutti.reduce((a, x) => a + x[q], 0), quota = s('col') / s('senza');
ok('P', s('cifre') > 0 && s('diverse') === 0, `posa: ${s('diverse')} cifre diverse su ${s('cifre')}`);
ok('T', quota <= QUOTA, `tempo: ${s('senza').toFixed(0)} ms senza il giro, ${s('col').toFixed(0)} col giro (quota ${quota.toFixed(2)}, massimo ${QUOTA})`);
ok('E', pe.length === 0, `errori di pagina ${pe.length} ${pe[0] || ''}`);
await b.close(); srv.close();
if (ROSSO) { const giusto = rotti.join() === 'T'; console.log(giusto ? 'ROSSO come atteso: senza il giro il tempo non scende' : 'FAIL il braccio rosso doveva cadere solo su T, invece: ' + (rotti.join() || 'niente')); process.exit(giusto ? 1 : 2); }
console.log(rotti.length ? 'FAIL ' + rotti.join() : 'PASS le mani sulle gambe costano meno e stanno nello stesso punto'); process.exit(rotti.length ? 1 : 0);
