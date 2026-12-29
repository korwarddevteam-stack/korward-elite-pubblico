#!/usr/bin/env node
/* [giro 3739 · PO-3966, Antonio 29/12 «ora spingi sul gioco!»] IL GALA DI FINE STAGIONE SI COSTRUISCE A PEZZI DIETRO LA HOME E IL PALCO RESTA LO STESSO.
   Carriera vera, processore CPU volte piu' lento, preparaGala3466 chiamata come fa la Home. I due bracci uno dopo l'altro nella stessa corsa:
     P · il passo di costruzione piu' lungo (fra due cessioni) al massimo QUOTA del braccio rosso __CPM_NO_G3739, che monta il palco in un colpo. Confronto fra bracci, non un tetto in ms
     S · il palco e' identico: stessi pezzi, stessi punti, stessi colori e stesse trame dipinte (la grana della moquette usa Math.random: qui e' ferma nei due bracci)
     X · scena buttata a meta' costruzione: si finisce, si smonta, nessun errore, e quella dopo arriva pronta
   Una scena che non arriva e' rossa. Uso: npm run gala-dietro-3739 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 2), QUOTA = 0.5;
const srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function gala(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  page.on('console', m => { if (/CPM-1521|CPM-1175|CPM-1750|gala1757/.test(m.text())) err.push(m.text().slice(0, 160)); });
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_NO_G912: 1 }, r ? { __CPM_NO_G3739: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.snapshot, null, { timeout: 60000 }); await sleep(6000);
  await page.evaluate(() => { window.__P = { mx: 0, n: 0, fine: 0, inizi: 0 }; const m0 = _monta3739, g0 = _gala1757g;
    _monta3739 = (g, ...a) => { const W = window.__P; W.inizi++; W.mx = W.n = 0; const G = { next() { const t = performance.now(), r = g.next(); W.n++; W.ora = (W.ora || 0) + performance.now() - t; if (!G.fiato) { W.mx = Math.max(W.mx, W.ora); W.ora = 0; } if (r.done) { W.mx = Math.max(W.mx, W.ora || 0); W.ora = 0; W.fine++; } return r; } }; const d0 = _drena720; _drena720 = x => { G.fiato = 1; try { return d0(x); } finally { G.fiato = 0; } }; try { return m0(G, ...a); } finally { _drena720 = d0; } };
    _gala1757g = o => { window.__S39 = o.scene; const g = g0(o); return { [Symbol.iterator]() { return this; }, next(v) { const R = Math.random; Math.random = () => 0.5; try { return g.next(v); } finally { Math.random = R; } } }; }; });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const prepara = () => page.evaluate(() => { for (const k of [..._PR3441.keys()]) buttaScena3441(k); return preparaGala3466(window.__CPM_CAREER.snapshot()); });
  const arriva = n => page.waitForFunction(n => window.__P.fine >= n && window.__CPM_W3441 && window.__CPM_W3441.gala && window.__CPM_W3441.gala.pronta, n, { timeout: 120000, polling: 200 }).then(() => true).catch(() => false);
  let x = null; if (!rosso) { await prepara(); const meta = await page.waitForFunction(() => window.__P.n > 3 && !window.__P.fine, null, { timeout: 60000, polling: 5 }).then(() => true).catch(() => false); await page.evaluate(() => buttaScena3441('gala')); await sleep(2500); x = { meta, ...(await page.evaluate(() => ({ fine: window.__P.fine, err: 0 }))) }; await page.evaluate(() => { delete window.__CPM_W3441.gala; }); }
  const messa = await prepara(), pronta = await arriva(rosso ? 1 : 2);
  const r = await page.evaluate(() => { const H = a => { let h = 7; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return (h >>> 0).toString(36); }, S = []; if (window.__S39) window.__S39.traverse(o => { if (!(o.isMesh || o.isPoints) || o.isSkinnedMesh) return; for (let p = o; p; p = p.parent) if (p.isBone || (p.userData && p.userData.chi240)) return; const g = o.geometry.attributes.position; if (!g) return;
      const M = Array.isArray(o.material) ? o.material : [o.material]; S.push([o.type, g.count, o.isPoints ? 'p' : H(Array.from(g.array, v => Math.round(v * 1000))), g.count && o.geometry.attributes.color ? H(Array.from(o.geometry.attributes.color.array, v => Math.round(v * 500))) : '', M.map(m => (m && m.color ? m.color.getHexString() : '') + (m && m.map && m.map.image && m.map.image.getContext ? H(m.map.image.getContext('2d').getImageData(0, 0, m.map.image.width, m.map.image.height).data) : '')).join()].join(':')); }); return { mx: Math.round(window.__P.mx), n: window.__P.n, S: S.sort() }; });
  await ctx.close(); return { ...r, messa, pronta, err, x };
}
try { const v = await gala(false), r = await gala(true), err = [...v.err, ...r.err], solo = (A, B) => A.filter(q => !B.includes(q)).length;
  ok('pronte', v.messa && r.messa && v.pronta && r.pronta && !err.length, `gala pronto dietro la Home ${v.pronta}/${r.pronta}${err.length ? ' · ' + err[0] : ''}`);
  ok('P', v.mx > 0 && v.n > 15 && v.mx <= QUOTA * r.mx, `passo di costruzione piu' lungo ${v.mx} ms su ${v.n} pezzi, senza il giro ${r.mx} ms in un colpo (quota ${(v.mx / r.mx).toFixed(2)}, massimo ${QUOTA})`);
  ok('S', v.S.length > 30 && v.S.join() === r.S.join(), `palco: ${v.S.length}/${r.S.length} pezzi, diversi ${solo(v.S, r.S)}+${solo(r.S, v.S)}`);
  ok('X', v.x && v.x.meta && v.x.fine === 1, `buttata a meta' costruzione ${v.x && v.x.meta}, finita e smontata ${v.x && v.x.fine}`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS il gala si prepara a pezzi e resta identico'); process.exit(ko.length ? 1 : 0);
