#!/usr/bin/env node
/* [giri 3445-3446 · PO-3672/3673] GUARDIANO testa-tratti-3446 — preparare i volti non ferma le schermate. Pagina del banco (Home), CPU x2, due bracci su due pagine pulite.
   A (3446, stessa testa): si prepara la testa comune (_prep470) e i livelli lod1 e lod2 (_geo470); l'impronta bit per bit di atlante, pelle, geometrie e viso neutro e' la STESSA nei due bracci:
     i generatori gemelli (_atlante3446g, _liscio3446g, _tondo3446g) fanno quello che fanno _atlante470, _liscio2186 e _tondo2186. Chi cambia le une cambia le altre.
   B (3446, a tratti): il compito piu' lungo del verde e' al massimo 0,6 volte quello del rosso (__CPM_NO_G3446 = un colpo solo).
   C (3445, il dito prima): con la fila delle teste piena di lavoro finto (pezzi da 8 ms), nei 150 ms dopo ogni tocco vero il verde ne esegue al massimo 3; senza tocchi la fila va avanti
     (almeno 15 pezzi in 400 ms, oltre 200 ms dopo l'ultimo tocco). Nel rosso (__CPM_NO_G3445) dopo il tocco se ne eseguono almeno 8.
   «Non giudicato» (testa non pronta, impronta vuota) = rosso. Uscita 0 solo se il verde passa e il rosso separa. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message || e).slice(0, 160)));
  await page.addInitScript(r => { if (r) { window.__CPM_NO_G3445 = 1; window.__CPM_NO_G3446 = 1; } window.__LT = []; try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__LT.push([e.startTime, e.duration]); }).observe({ type: 'longtask' }); } catch (e) {} }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length && typeof _prep470 === 'function', null, { timeout: 90000 }); await sleep(2500);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 2 });
  const testa = await page.evaluate(async () => {
    const S = TESTE470; if (S.stato) return { err: 'testa gia\' preparata prima della misura' };
    const t0 = performance.now(), entro = p => Promise.race([p, new Promise((_, ko) => setTimeout(() => ko(new Error('tempo scaduto')), 60000))]);
    try { await entro(new Promise(ok => _prep470(ok))); for (const l of ['lod1', 'lod2']) await entro(new Promise(ok => _geo470(l, ok))); } catch (e) { return { err: String(e.message || e) + ' ' + (window.__CPM_ERR470 || '') }; }
    const t1 = performance.now(); await new Promise(ok => setTimeout(ok, 300));
    const lt = window.__LT.filter(x => x[0] >= t0 - 5 && x[0] <= t1 + 5).map(x => Math.round(x[1]));
    const imp = a => { if (!a) return 'x'; const B = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let h = 2166136261 >>> 0; for (let i = 0; i < B.length; i++) h = Math.imul(h ^ B[i], 16777619) >>> 0; return a.length + ':' + h.toString(16); };
    const I = {}; for (const k of ['pos', 'nor', 'sc', 'or', 'cop', 'lista']) I['atl.' + k] = imp(S.atl[k]); I.pelle = imp(S.pelle);
    for (const l of ['lod0', 'lod1', 'lod2']) { const g = S.geo[l]; for (const k of Object.keys(g.attributes).sort()) I[l + '.' + k] = imp(g.attributes[k].array || g.attributes[k].data.array); I[l + '.indici'] = imp(g.index.array); I[l + '.neutro'] = imp(g.userData.neu474); }
    return { ms: Math.round(t1 - t0), max: lt.length ? Math.max(...lt) : 0, lunghi: lt.length, pezzi: window.__CPM_W3446 || null, I };
  });
  /* C: la fila piena, tre tocchi veri in un punto senza tasti */
  await page.evaluate(() => { window.__N = []; let vivo = true; window.__STOP = () => { vivo = false; }; const pezzo = () => { if (!vivo) return; const t = performance.now(); while (performance.now() - t < 8); window.__N.push(t); _dopo496(pezzo); }; window.__TC = []; document.addEventListener('pointerup', () => window.__TC.push(performance.now()), true); _dopo496(pezzo); });
  await sleep(300);
  for (let i = 0; i < 4; i++) { await page.touchscreen.tap(3, 300); await sleep(900); }
  const fila = await page.evaluate(() => { window.__STOP(); const N = window.__N, T = window.__TC; const conta = (a, c) => N.filter(t => t > a && t < c).length; return { tocchi: T.length, dopo: T.map(t => conta(t + 1, t + 150)), libera: T.map(t => conta(t + 300, t + 700)) }; });
  await ctx.close(); return { testa, fila, errs };
}
const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '✓ ' : '✗ ') + m); };
const V = await braccio(false), R = await braccio(true); await b.close(); srv.close();
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`[${n}]`, JSON.stringify({ ...x, testa: { ...x.testa, I: x.testa.I ? Object.keys(x.testa.I).length + ' impronte' : null } }));
const giud = V.testa.I && R.testa.I; ok(!!giud, `testa preparata nei due bracci ${V.testa.err || ''} ${R.testa.err || ''}`);
if (giud) {
  const div = [...new Set([...Object.keys(V.testa.I), ...Object.keys(R.testa.I)])].filter(k => V.testa.I[k] !== R.testa.I[k]);
  ok(!div.length && !Object.values(V.testa.I).slice(0, 7).includes('x'), `A stessa testa bit per bit (${Object.keys(V.testa.I).length} impronte)${div.length ? ' — diverse: ' + div.join(', ') : ''}`);
  ok(R.testa.max >= 100 && V.testa.max <= 0.6 * R.testa.max, `B compito piu' lungo: verde ${V.testa.max} ms, rosso ${R.testa.max} ms (<= 0,6 x)`);
}
ok(V.fila.tocchi === 4 && med(V.fila.dopo) <= 3, `C verde: nei 150 ms dopo il tocco ${V.fila.dopo.join('/')} pezzi (mediana <= 3)`);
ok(med(V.fila.libera) >= 15, `C verde: senza tocchi la fila va avanti, ${V.fila.libera.join('/')} pezzi in 400 ms (mediana >= 15)`);
ok(R.fila.tocchi === 4 && med(R.fila.dopo) >= 8, `C rosso bocciato: dopo il tocco ${R.fila.dopo.join('/')} pezzi (mediana >= 8)`);
ok(!V.errs.length && !R.errs.length, `nessun errore di pagina ${V.errs[0] || R.errs[0] || ''}`);
console.log(fails.length ? `\n❌ FAIL testa-tratti-3446: ${fails[0]}` : '\n✅ PASS testa-tratti-3446'); process.exit(fails.length ? 1 : 0);
