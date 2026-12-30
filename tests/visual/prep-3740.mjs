#!/usr/bin/env node
/* [giro 3740 · PO-3967, Antonio 29/12 «ora spingi sul gioco!»] LA SALA DEL PREPARATORE ATLETICO SI PREPARA A PEZZI DIETRO LA HOME, E RESTA LA STESSA.
   Era l'unica scena dello staff rimasta fuori dal giro 3575: eroe, preparatore, medico e analista si vestivano in un colpo solo. Carriera vera, processore CPU volte piu' lento, i due bracci nella stessa corsa:
     P · il pezzo di conto piu' lungo mentre si vestono le persone, al massimo QUOTA di quanto dura vestirle tutte d'un fiato nel braccio rosso __CPM_NO_G3740
     S · lo staff e' identico: trame dei vestiti punto per punto, posizione e posa di ogni osso entro POSA (l'eroe corre sul nastro e i capelli arrivano dopo col volto: non si confrontano)
   Il confronto e' fra bracci, non con un tetto in ms. Uso: npm run prep-3740 [-- 1|2|3 = livello, di base 3: quattro persone] */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 2), QUOTA = 0.5, POSA = 0.015, FOTO = process.env.CPM_FOTO || '', LIV = +(process.argv[2] || 3);
const srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function apri(rosso, festa) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, f]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_IMPEGNI863: 1, __CPM_INFERMERIA1018: 1, __CPM_SCENE2569: 1 }, f ? { __CPM_FESTA387: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 } : {}, r ? { __CPM_NO_G3740: 1 } : {});
    try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} window.__L49 = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__L49.push([e.startTime, e.duration]))).observe({ entryTypes: ['longtask'] }); }, [testo, rosso, festa]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apri3438, null, { timeout: 60000 }); await sleep(3000);
  await page.evaluate(() => { window.__CPM_S2576_T = 2; const c = corpoCG23; window.__B40 = []; corpoCG23 = (...a) => { const av = c(...a); if (av) window.__B40.push(av); return av; }; });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(12000); return { ctx, page, err };
}
async function scena(rosso, fam, k, sel, nome, dati) {
  const { ctx, page, err } = await apri(rosso, false), t0 = await page.evaluate(([f, d, x]) => { const t = performance.now(); window.__CPM_CAREER.apriScelta3437(f, d, x || undefined); return t; }, [fam, k, dati]);
  await page.waitForFunction(s => document.querySelector(s), sel, { timeout: 60000, polling: 100 });
  const r = await page.evaluate(async t => { const s = window.__CPM_S2576 || {}; const W = (window.__CPM_W1521 || {}).staff3740; const H = a => { let h = 7; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return (h >>> 0).toString(36); }, vivi = window.__B40.filter(v => { let p = v; while (p.parent) p = p.parent; return p.isScene && v.userData.chi240 && v.userData.chi240.ruolo !== 'eroe' && /^staff-/.test((v.userData.chi240.nome || '') + v.userData.chi240.ruolo); });
    const corpi = vivi.map(v => { const M = new Set(); v.traverse(o => { if (o.isMesh && !/hair/i.test(o.name)) for (const m of [].concat(o.material)) { const c = m && m.map && m.map.image; if (c && c.getContext && !/hair/i.test(m.name)) M.add([m.name, c]); } }); return { ruolo: v.userData.chi240.ruolo, M, v, P: [] }; });
    const fermo = Math.round(Math.max(0, ...window.__L49.filter(x => x[0] >= t - 5).map(x => x[1]))), secondi = +((performance.now() - t) / 1000).toFixed(1);
    /* prima le pose, fitte (0,1 s) e appena la stanza si vede; le trame dopo: leggerle prima teneva ferma la pagina e su un banco piu' lento le due parti guardavano momenti diversi del movimento (0,19 di scarto finto) */
    for (let n = 0; n < 50; n++) { for (const c of corpi) { const O = [...c.v.position.toArray(), c.v.rotation.y]; c.v.traverse(o => { if (o.isBone && !/^(neck|head)/.test(o.name)/* collo e testa no: chi sta nella stanza guarda a volte te e a volte lo schermo, col momento che dipende dal numero del corpo (Math.sin(t*0.9+g.av.id) in StaffStage2576), diverso a ogni apertura anche senza questo giro */) O.push(...o.quaternion.toArray(), ...o.position.toArray()); }); c.P.push(O); } await new Promise(f => setTimeout(f, 100)); }
    for (const c of corpi) { c.k = c.ruolo + ':' + [...new Set([...c.M].map(([n, q]) => n + (q.width ? H(q.getContext('2d').getImageData(0, 0, q.width, q.height).data) : 'VUOTA')))].sort().join(); delete c.v; delete c.M; delete c.ruolo; } corpi.sort((a, b) => a.k < b.k ? -1 : 1);
    return { S: corpi, err: s.errStaff || s.errEroe || '', ms: s.fiato3575 || (W && W.mx) || 0, pezzi: W ? W.pezzi : 1, fermo, corpi: s.corpi | 0, pronta: !!s.pronta, s: secondi }; }, t0);
  if (FOTO) { await sleep(3000); await page.screenshot({ path: `${FOTO}/3575-${nome}-${rosso ? 'rosso' : 'verde'}.png` }); } await ctx.close(); return { ...r, err: r.err ? [r.err, ...err] : err };
}
try { const f = r => scena(r, 'staff', 'prep' + LIV, '[data-cpm="scelta2569"]', 'prep', { tipo: 'prep', liv: LIV }), v = await f(false), r = await f(true);
  ok('P', v.pronta && r.pronta && v.ms > 0 && v.corpi === LIV + 1 && v.corpi === r.corpi && !v.err.length && !r.err.length && v.ms <= QUOTA * r.ms && v.pezzi > 3 && r.pezzi === 1, `sala del preparatore, livello ${LIV}: pezzo piu' lungo ${v.ms} ms in ${v.pezzi} pezzi, senza il giro ${r.ms} ms in un colpo (quota ${(v.ms / r.ms).toFixed(2)}, massimo ${QUOTA}) · fermo piu' lungo della pagina ${v.fermo}/${r.fermo} ms, non giudicato · corpi ${v.corpi}/${r.corpi} · aperta dopo ${v.s}/${r.s} s${[...v.err, ...r.err].length ? ' · ' + [...v.err, ...r.err][0] : ''}`);
  const sc = v.S.map((x, i) => { const y = r.S[i]; return !y || x.k !== y.k || x.P[0].length !== y.P[0].length ? 9 : Math.min(...x.P.flatMap(a => y.P.map(b => Math.max(...a.map((q, j) => Math.abs(q - b[j])))))); }), trame = v.S.every(x => x.k.split(',').length >= 4 && !/VUOTA/.test(x.k));
  ok('S', v.S.length === LIV && r.S.length === LIV && trame && sc.every(x => x <= POSA), `staff: ${v.S.length}/${r.S.length} persone, trame dei vestiti uguali punto per punto, scarto di posa massimo ${sc.map(x => x === 9 ? 'DIVERSA' : x.toFixed(4)).join(' / ')} (tolleranza ${POSA}; le due letture piu' vicine su 50 per parte, perche' lo staff respira)`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS la sala del preparatore si prepara a pezzi e resta identica'); process.exit(ko.length ? 1 : 0);
