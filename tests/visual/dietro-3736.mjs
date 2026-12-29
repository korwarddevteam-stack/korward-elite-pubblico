#!/usr/bin/env node
/* [giro 3736 · PO-3963, Antonio 29/12 «ora spingi sul gioco!»] LO SPOGLIATOIO DELLA FESTA SI PREPARA DIETRO LA HOME A PEZZI CORTI, E LA SCENA RESTA LA STESSA.
   Carriera vera, processore CPU volte piu' lento, scudetto vinto: la festa si prepara da sola dietro la Home. I due bracci uno dopo l'altro nella stessa corsa:
     P · il pezzo di conto piu' lungo (stanza, divise; l'abito del mister e' un altro lavoro e non si conta) al massimo QUOTA del braccio rosso __CPM_NO_G3736, che monta stanza e divise in un colpo
     A · [giro 3737 · PO-3964] la tinta di pantaloni e maniche del mister: il pezzo piu' lungo al massimo QUOTA_A del braccio rosso __CPM_NO_G3737 (la cucitura delle maniche, una volta sola e poi sul telefono, non si conta)
     S · la stanza e' identica: stessi pezzi, stessi punti, stessi colori (impronta delle geometrie ferme e dei materiali)
     D · le divise sono identiche: stesse trame di maglia, pantaloncini, calzettoni, maniche e pantaloni
   Il confronto e' fra bracci, non con un tetto in ms. Una scena che non arriva e' rossa.
   Uso: npm run dietro-3736 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 2), QUOTA = 0.6, QUOTA_A = 0.75;
const srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function festa(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  page.on('console', m => { if (/CPM-1521|festa1185|1177/.test(m.text())) err.push(m.text().slice(0, 160)); });
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_FESTA387: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 }, r ? { __CPM_NO_G3736: 1, __CPM_NO_G3737: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apri3438, null, { timeout: 60000 }); await sleep(3000);
  /* i colpi interi (generatori percorsi d'un fiato) si cronometrano qui; quelli a pezzi li conta il gioco in __CPM_W1521 */
  await page.evaluate(() => { const d = _drena720, f = _spogliatoio1177g; window.__C36 = 0; window.__A37 = 0; let man = 0, tr = 0; const r0 = _ric3635; _ric3635 = (...a) => { tr = 1; return r0(...a); }; const m0 = _maniche2014; _maniche2014 = (...a) => { const t = performance.now(); try { return m0(...a); } finally { man += performance.now() - t; } }; _drena720 = g => { const t = performance.now(); try { return d(g); } finally { window.__C36 = Math.max(window.__C36, performance.now() - t); } }; _spogliatoio1177g = o => { window.__S36 = o.scene; return f(o); };
    const K0 = kitCG489, conta = (g, k) => ({ [Symbol.iterator]() { return this; }, next(v) { const t = performance.now(); man = tr = 0; try { return g.next(v); } finally { if (k === '__C36' || tr) window[k] = Math.max(window[k], performance.now() - t - man); } } }); kitCG489 = c => { const K = K0(c), dv = K._divisaG3736, ve = K._vesti573g; return Object.assign({}, K, { _divisaG3736: (...a) => conta(dv(...a), '__C36'), _vesti573g: (...a) => conta(ve(...a), '__A37') }); }; kitCG489.toString = () => K0.toString(); });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(12000);
  await page.evaluate(() => { window.__C36 = window.__A37 = 0; const C = window.__CPM_CAREER, P = C.snapshot(), lega = m => m && (!m.type || m.type === 'league'), cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: true, result: '2-0' } : m), n = cal.filter(lega).length;
    C.patch({ titleCelebSeason: 0, calendar: cal, standings: (P.standings || []).map(c => c.id === P.club.id ? { ...c, played: n, wins: n, gf: 2 * n, gd: 2 * n, pts: 3 * n } : { ...c, played: n, losses: n, ga: 2, gd: -2, pts: 0 }) }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); });
  const pronta = await page.waitForFunction(() => { const W = window.__CPM_W1521 && window.__CPM_W1521.spogliatoio, P = window.__CPM_W3441 && window.__CPM_W3441.festa; return W && P && P.pronta; }, null, { timeout: 90000, polling: 200 }).then(() => true).catch(() => false);
  const r = await page.evaluate(() => { const W = window.__CPM_W1521 || {}, st = W['stanza-spogliatoio'] || null, H = a => { let h = 7; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return (h >>> 0).toString(36); };
    const S = [], D = new Set(); if (window.__S36) window.__S36.traverse(o => { if (!o.isMesh) return; const M = Array.isArray(o.material) ? o.material : [o.material];
      if (o.isSkinnedMesh) { for (const m of M) if (m && /^(Hyper(Shirt|Shorts|Leg)|Material\.001)/.test(m.name) && m.map && m.map.image && m.map.image.getContext) { const c = m.map.image; D.add(m.name + H(c.getContext('2d').getImageData(0, 0, c.width, c.height).data)); } return; }
      for (let p = o; p; p = p.parent) if (p.isBone || p.userData.chi240) return; const g = o.geometry.attributes.position; if (!g) return; S.push([g.count, H(Array.from(g.array, v => Math.round(v * 1000))), M.map(m => m && m.color ? m.color.getHexString() : '').join()].join(':')); });
    return { ab: Math.round(window.__A37), ms: Math.round(Math.max(window.__C36, st ? st.mx : 0)), stanza: st && st.pezzi, S: S.sort(), D: [...D].sort(), corpi: (window.__CPM_G854 || {}).corpi | 0 }; });
  await ctx.close(); return { ...r, pronta, err };
}
try { const v = await festa(false), r = await festa(true), err = [...v.err, ...r.err], solo = (A, B) => A.filter(x => !B.includes(x)).length;
  ok('pronte', v.pronta && r.pronta && v.corpi > 0 && v.corpi === r.corpi && !err.length, `festa pronta dietro la Home ${v.pronta}/${r.pronta} · corpi ${v.corpi}/${r.corpi}${err.length ? ' · ' + err[0] : ''}`);
  ok('P', v.ms > 0 && v.stanza > 5 && !r.stanza && v.ms <= QUOTA * r.ms, `pezzo piu' lungo ${v.ms} ms, senza il giro ${r.ms} ms (quota ${(v.ms / r.ms).toFixed(2)}, massimo ${QUOTA}) · stanza in ${v.stanza} pezzi`);
  ok('A', v.ab > 0 && v.ab <= QUOTA_A * r.ab, `pantaloni e maniche del mister, pezzo piu' lungo ${v.ab} ms, senza il giro ${r.ab} ms (quota ${(v.ab / r.ab).toFixed(2)}, massimo ${QUOTA_A})`);
  ok('S', v.S.length > 20 && v.S.join() === r.S.join(), `stanza: ${v.S.length}/${r.S.length} pezzi, diversi ${solo(v.S, r.S)}+${solo(r.S, v.S)}`);
  ok('D', v.D.length > 2 && v.D.join() === r.D.join(), `divise: ${v.D.length}/${r.D.length} trame, diverse ${solo(v.D, r.D)}+${solo(r.D, v.D)}`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS lo spogliatoio della festa si prepara a pezzi e resta identico'); process.exit(ko.length ? 1 : 0);
