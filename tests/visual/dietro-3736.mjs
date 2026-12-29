#!/usr/bin/env node
/* [giro 3736 · PO-3963, Antonio 29/12 «ora spingi sul gioco!»] LO SPOGLIATOIO DELLA FESTA SI PREPARA DIETRO LA HOME A PEZZI CORTI, E LA SCENA RESTA LA STESSA.
   Carriera vera, processore CPU volte piu' lento, scudetto vinto: la festa si prepara da sola dietro la Home. I due bracci uno dopo l'altro nella stessa corsa:
     P · il pezzo di conto piu' lungo (stanza, divise; l'abito del mister e' un altro lavoro e non si conta) al massimo QUOTA del braccio rosso __CPM_NO_G3736, che monta stanza e divise in un colpo
     A · [giro 3737 · PO-3964] pantaloni e maniche: la ricetta della trama e la tinta mai nello stesso passo (rosso __CPM_NO_G3737: insieme). Provocato nella pagina, senza orologio; i ms della festa vera si stampano e basta (instabili: 18-485 ms nel rosso)
     C · [giro 3737] due persone vestite INSIEME, un passo per uno, con lo stesso abito: ogni trama si dipinge una volta (rosso __CPM_NO_G3737B: due volte). Provocato nella pagina, senza orologio
     S · la stanza e' identica: stessi pezzi, stessi punti, stessi colori (impronta delle geometrie ferme e dei materiali)
     D · le divise sono identiche: stesse trame di maglia, pantaloncini, calzettoni, maniche e pantaloni
   Il confronto e' fra bracci, non con un tetto in ms. Una scena che non arriva e' rossa.
   Uso: npm run dietro-3736 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 2), QUOTA = 0.6;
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
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await page.evaluate(() => { window.__A37 = 0;/* da qui: l'abito del mister puo' farlo un'altra scena preparata prima della festa */ try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(12000);
  await page.evaluate(() => { window.__C36 = 0; const C = window.__CPM_CAREER, P = C.snapshot(), lega = m => m && (!m.type || m.type === 'league'), cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: true, result: '2-0' } : m), n = cal.filter(lega).length;
    C.patch({ titleCelebSeason: 0, calendar: cal, standings: (P.standings || []).map(c => c.id === P.club.id ? { ...c, played: n, wins: n, gf: 2 * n, gd: 2 * n, pts: 3 * n } : { ...c, played: n, losses: n, ga: 2, gd: -2, pts: 0 }) }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); });
  const pronta = await page.waitForFunction(() => { const W = window.__CPM_W1521 && window.__CPM_W1521.spogliatoio, P = window.__CPM_W3441 && window.__CPM_W3441.festa; return W && P && P.pronta; }, null, { timeout: 180000, polling: 200 }/* solo il tempo di arrivare: nel braccio rosso la festa e' pronta a circa 85 s, a 90 era un'attesa al limite */).then(() => true).catch(() => false);
  const dopo = await page.evaluate(() => { const P = window.__CPM_W3441 && window.__CPM_W3441.festa; return P && P.pronta ? Math.round((P.pronta - P.t0) / 100) / 10 : null; });
  const r = await page.evaluate(() => { const W = window.__CPM_W1521 || {}, st = W['stanza-spogliatoio'] || null, H = a => { let h = 7; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return (h >>> 0).toString(36); };
    const S = [], D = new Set(); if (window.__S36) window.__S36.traverse(o => { if (!o.isMesh) return; const M = Array.isArray(o.material) ? o.material : [o.material];
      if (o.isSkinnedMesh) { for (const m of M) if (m && /^(Hyper(Shirt|Shorts|Leg)|Material\.001)/.test(m.name) && m.map && m.map.image && m.map.image.getContext) { const c = m.map.image; D.add(m.name + H(c.getContext('2d').getImageData(0, 0, c.width, c.height).data)); } return; }
      for (let p = o; p; p = p.parent) if (p.isBone || p.userData.chi240) return; const g = o.geometry.attributes.position; if (!g) return; S.push([g.count, H(Array.from(g.array, v => Math.round(v * 1000))), M.map(m => m && m.color ? m.color.getHexString() : '').join()].join(':')); });
    return { ab: Math.round(window.__A37), ms: Math.round(Math.max(window.__C36, st ? st.mx : 0)), stanza: st && st.pezzi, S: S.sort(), D: [...D].sort(), corpi: (window.__CPM_G854 || {}).corpi | 0 }; });
  const coppia = rosso ? null : await page.evaluate(async () => { const pkg = await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'), R = {};
    for (const [n, no, col] of [['una', 0, '#13507a'], ['due', 0, '#7a1350'], ['rosso', 1, '#507a13']]) { window.__CPM_NO_G3737B = no; const K = kitCG489(new Map()), kit = { shirt: col, shorts: col, socks: col, shoes: '#24262b', pattern: 'solid' }, G = [];
      for (let i = 0; i < (n === 'una' ? 1 : 2); i++) { const av = corpoCG23(pkg, { shirt: col, shorts: col, socks: col, altezza: 1.8 }); K._sotto3577(av, kit); G.push(K._vesti573g(av, 'tuta', { shirt: col, c2: '#f2f2f2' })); }
      let d0 = 0; const rr = _ric3635; _ric3635 = (...a) => { d0++; return rr(...a); }; let vivi = G.slice(), giri = 0; const T = performance.now(); while (vivi.length && performance.now() - T < 60000) { vivi = vivi.filter(g => !g.next().done); if (++giri % 200 === 0) await new Promise(k => setTimeout(k, 0)); } _ric3635 = rr; R[n] = vivi.length ? -1 : d0; } window.__CPM_NO_G3737B = 0;
    /* A provocato, senza orologio: in quanti passi si fanno INSIEME la ricetta della trama e la tinta. La maschera di mani e scarpe si dimentica prima (resta in memoria: la ricetta non si rifarebbe) */
    const r0 = _ric3635, s0 = _stendi3635; let ric = 0, tin = 0; _ric3635 = (...a) => { ric++; return r0(...a); }; _stendi3635 = (...a) => { tin++; return s0(...a); };
    for (const [n, no, col] of [['ins', 0, '#204060'], ['insR', 1, '#365386']]) { const kit = { shirt: col, shorts: col, socks: col, shoes: '#24262b', pattern: 'solid' }, K = kitCG489(new Map()), av = corpoCG23(pkg, { ...kit, altezza: 1.8 }); window.__CPM_NO_G3737 = no; K._sotto3577(av, kit);
      av.traverse(o => { if (o.isMesh) for (const g of [o.geometry, o.userData.geo581]) if (g) _PELLE2908.delete(g); });
      const g = K._vesti573g(av, 'tuta', { shirt: col, c2: '#f2f2f2' }); let fine = false, tot = 0; R[n] = 0; while (!fine) { ric = tin = 0; fine = g.next().done; tot += ric; if (ric && tin) R[n]++; } R[n + 'T'] = tot; }
    _ric3635 = r0; _stendi3635 = s0; window.__CPM_NO_G3737 = 0; return R; }).catch(e => ({ err: String(e.message).slice(0, 160) }));
  await ctx.close(); return { ...r, pronta, err, coppia, dopo };
}
try { const v = await festa(false), r = await festa(true), err = [...v.err, ...r.err], solo = (A, B) => A.filter(x => !B.includes(x)).length;
  ok('pronte', v.pronta && r.pronta && v.corpi > 0 && v.corpi === r.corpi && !err.length, `festa pronta dietro la Home ${v.pronta}/${r.pronta} (dopo ${v.dopo} e ${r.dopo} s, non giudicato) · corpi ${v.corpi}/${r.corpi}${err.length ? ' · ' + err[0] : ''}`);
  ok('P', v.ms > 0 && v.stanza > 5 && !r.stanza && v.ms <= QUOTA * r.ms, `pezzo piu' lungo ${v.ms} ms, senza il giro ${r.ms} ms (quota ${(v.ms / r.ms).toFixed(2)}, massimo ${QUOTA}) · stanza in ${v.stanza} pezzi`);
  { const c = v.coppia || {}; ok('A', c.insT > 0 && c.insT === c.insRT && c.ins === 0 && c.insR > 0, `pantaloni e maniche: ricetta e tinta nello stesso passo ${c.ins} volte, senza il giro ${c.insR} (trame ${c.insT}/${c.insRT}) · pezzo piu' lungo nella festa vera ${v.ab} e ${r.ab} ms, non giudicato: a volte li dipinge prima un'altra scena`); }
  { const c = v.coppia || {}; ok('C', c.una > 0 && c.due === c.una && c.rosso > c.una, `trame dipinte: una persona ${c.una}, due insieme ${c.due}, senza l'attesa ${c.rosso}${c.err ? ' · ' + c.err : ''}`); }
  ok('S', v.S.length > 20 && v.S.join() === r.S.join(), `stanza: ${v.S.length}/${r.S.length} pezzi, diversi ${solo(v.S, r.S)}+${solo(r.S, v.S)}`);
  ok('D', v.D.length > 2 && v.D.join() === r.D.join(), `divise: ${v.D.length}/${r.D.length} trame, diverse ${solo(v.D, r.D)}+${solo(r.D, v.D)}`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS lo spogliatoio della festa si prepara a pezzi e resta identico'); process.exit(ko.length ? 1 : 0);
