#!/usr/bin/env node
/* [giro 3464 · PO-3691, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] L'ARRIVO ALLO STADIO E' PRONTO QUANDO SI APRE.
   Il pullman (e l'aereo delle coppe europee) cominciava a prepararsi al tocco su «Gioca»; ora si monta di nascosto mentre si legge il pre-partita.
   COME MISURA, partita vera (fixtures/save-190-s12-ovr93.json, arrivo provocato), preparazione della partita accesa come sul telefono, processore CPU volte piu' lento, tocchi veri:
     A · dal tocco all'arrivo che si muove (tela vera a schermo senza la schermata «Si parte», orologio della scena partito) al massimo TETTO secondi, dopo PRE secondi sul pre-partita
     B · mentre si prepara, il pre-partita non si ferma mai piu' di MASSIMO ms
     C · la scena comincia dall'inizio (orologio all'apparizione sotto 1,8 s: la cronologia salta di proposito il primo secondo, giro 2051), e «Salta» porta alle formazioni
     D · dopo «Salta» non resta niente dell'arrivo
     E · dopo il tocco si prepara al massimo un materiale nuovo (il fumo, che si accende a scena aperta): si contano i programmi, quindi non dipende dal carico della macchina
   [31/12] Il tocco arriva a scena pronta: dopo i PRE secondi la sonda aspetta la preparazione (al massimo ATTESA) il volto dell'autista e altri 8 secondi. Prima toccava comunque a 20 s: con otto
   controlli insieme la scena non era pronta e i 18,8 s misurati erano il tempo di montarla, non l'apertura. CPM_ROSSO=2 (__CPM_NO_G4033) deve bocciare E.
   Uso: npm run pronta-3464 (pullman e aereo) · CPM_ROSSO=1 (__CPM_NO_G3464) deve bocciare A. CPM_SOLO=pullman|aereo. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', ROSSOB = process.env.CPM_ROSSO === '2', ATTESA = +(process.env.CPM_ATTESA || 90), CPU = +(process.env.CPM_CPU || 2), PRE = +(process.env.CPM_PRE || 20), TETTO = +(process.env.CPM_TETTO || 1.5), MASSIMO = +(process.env.CPM_MASSIMO || 2500), FOTO = process.env.CPM_FOTO || '';
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8'), srv = await startServer(), b = await launchBrowser(); let cadute = 0;
for (const quale of ['pullman', 'aereo'].filter(x => !process.env.CPM_SOLO || x === process.env.CPM_SOLO)) {
  const ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + `${quale} ${l} · ${m}`); }, SEL = quale === 'aereo' ? 'aereo1348' : 'pullman1020', SALTA = quale === 'aereo' ? 'salta1348' : 'salta1020', GG = quale === 'aereo' ? '__CPM_G1348' : '__CPM_G1020';
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  try {
    await page.addInitScript(([s, r, a, r2]) => { Object.assign(window, { __CPM_GLB: true, __CPM_PRESENT: 1, __CPM_PUL1020_ON: 1, __CPM_PUL1020_FORZA: 1, __CPM_COMEVERO703: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, a ? { __CPM_AEREO1348_FORZA: 1 } : {}, r ? { __CPM_NO_G3464: 1 } : {}, r2 ? { __CPM_NO_G4033: 1 } : {});
      window.__PR64 = []; for (const P of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) if (P) { const o = P.prototype.linkProgram; P.prototype.linkProgram = function (p) { try { if (this.canvas.closest('[data-cpm]')) window.__PR64.push([performance.now(), this.canvas.closest('[data-cpm]').dataset.cpm]); } catch (e) {} return o.call(this, p); }; }
      try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
      window.__L64 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L64.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {} }, [SAVE, ROSSO, quale === 'aereo', ROSSOB]);
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
    await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(3000);
    const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
    const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    for (let k = 0; k < 40 && (await fase()) !== 'matchday'; k++) await sleep(500); await sleep(PRE * 1000);
    if (!ROSSO) { const t = Date.now(); const pr = await page.waitForFunction(() => window.__CPM_W3441 && window.__CPM_W3441.arrivo && window.__CPM_W3441.arrivo.pronta, null, { timeout: ATTESA * 1000, polling: 200 }).then(() => 1, () => 0); if (Date.now() - t > 1000) console.log(`  · dopo ${PRE} s ${pr ? 'la scena non era ancora pronta: attesi altri ' + ((Date.now() - t) / 1000).toFixed(1) + ' s (macchina carica)' : 'e altri ' + ATTESA + ' la scena non e\' mai stata pronta'}`); await page.waitForFunction(() => { const W = window.__CPM_W3441.arrivo, g = window.__CPM_AUT2450 && window.__CPM_AUT2450.g; let manca = 0; if (g) g.traverse(o => { const t = o.userData && o.userData.testa470; if (t && !t.pronta) manca = 1; }); if (manca || !W.pronta) window.__U64 = 0; else if (!window.__U64) window.__U64 = Math.max(performance.now(), W.pronta); return window.__U64 && performance.now() - window.__U64 > 8000; }, null, { timeout: 60000, polling: 200 }).catch(() => console.log('  · il volto dell\'autista non e\' mai arrivato')); }
    if (FOTO) await page.screenshot({ path: `${FOTO}/${quale}-pre.png` });
    const W = await page.evaluate(() => window.__CPM_W3441 && window.__CPM_W3441.arrivo && Object.assign({}, window.__CPM_W3441.arrivo)), mx = W ? await page.evaluate(([a, z]) => window.__L64.filter(x => x[0] >= a && x[0] < z).map(x => x[1]).sort((p, q) => q - p).slice(0, 5), [W.t0, W.pronta || 1e9]) : [];
    /* il tocco che apre l'arrivo e' l'ultimo prima che compaia; l'arrivo parte quando il suo orologio cammina */
    await page.evaluate(([sel, gg]) => { addEventListener('click', () => { if (!window.__V64) window.__C64 = performance.now(); }, true); const g = () => { const e = [...document.querySelectorAll(`[data-cpm="${sel}"]`)].find(x => !x.closest('[data-pronta3441="attesa"]')), G = window[gg];
      if (e && e.querySelector('canvas') && G && G.pronta && G.tScena >= 0 && G.fot > 0 && !e.querySelector('[data-att2756]') && !(e.querySelector('canvas').style.filter || '').includes('brightness(0)')) { window.__V64 = performance.now(); window.__T64 = G.tScena; return; } requestAnimationFrame(g); }; g(); }, [SEL, GG]);
    const visto = () => page.evaluate(sel => [...document.querySelectorAll(`[data-cpm="${sel}"]`)].some(x => !x.closest('[data-pronta3441="attesa"]')), SEL);
    for (let k = 0; k < 40 && !(await visto()); k++) { await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent !== null && !q.closest('[data-pronta3441]') && /Gioca la partita|Vedi le formazioni|Diplomatico|Siamo pronti|Continua/i.test(q.textContent || '')); if (x) x.click(); }); await sleep(700); }
    await page.waitForFunction(() => window.__V64, null, { timeout: 60000, polling: 100 }).catch(async () => { await page.screenshot({ path: '/tmp/pronta-3464-fermo.png' }); throw new Error('arrivo mai partito: ' + await page.evaluate(([s, g]) => JSON.stringify([window.__CPM_PHASE && window.__CPM_PHASE(), document.querySelectorAll(`[data-cpm="${s}"]`).length, window[g] && [window[g].pronta, window[g].tScena, window[g].fot, window[g].errore, window[g].fine], window.__CPM_W3441, window.__CPM_BUS1020]), [SEL, GG])); });
    const R = await page.evaluate(() => ({ s: (window.__V64 - window.__C64) / 1000, t: window.__T64, tocco: Math.round(window.__C64), lunghi: window.__L64.filter(x => x[0] + x[1] >= window.__C64 && x[0] < window.__V64).map(x => [Math.round(x[0] - window.__C64), x[1]]) })); if (FOTO) { await sleep(1500); await page.screenshot({ path: `${FOTO}/${quale}-${ROSSO ? 'rosso' : 'verde'}.png` }); }
    console.log('  dati', JSON.stringify({ quale, W, mx, R }));
    ok('A', R.s <= TETTO, `dal tocco all'arrivo che si muove ${R.s.toFixed(2)} s (tetto ${TETTO})`);
    if (!ROSSO) ok('B', !!(W && W.pronta) && (mx[0] || 0) <= MASSIMO, `pronto dopo ${W && W.pronta ? ((W.pronta - W.t0) / 1000).toFixed(1) : '?'} s, fermo piu' lungo ${mx[0] || 0} ms (tetto ${MASSIMO})`);
    await sleep(1500); const nuovi = await page.evaluate(sel => window.__PR64.filter(x => x[1] === sel && x[0] > window.__C64).length, SEL); if (!ROSSO) ok('E', nuovi <= 1, `materiali preparati dopo il tocco ${nuovi} (al massimo 1)`);
    await page.locator(`[data-cpm="${SALTA}"]`).first().click({ timeout: 20000 }); let f = null; for (let k = 0; k < 40; k++) { f = await fase(); if (f === 'formations' && !(await visto())) break; await sleep(250); }
    ok('C', R.t < 1.8 && f === 'formations', `orologio ${R.t} s, dopo «Salta» ${f}`); await sleep(1000);
    const D = await page.evaluate(sel => document.querySelectorAll(`[data-cpm="${sel}"]`).length, SEL); ok('D', !D, `scene d'arrivo rimaste ${D}`);
    if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
  } catch (e) { ko.push('sonda'); console.log(`  ✗ ${quale} errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
  await ctx.close(); const bene = ROSSO ? ko.join() === 'A' : ROSSOB ? ko.includes('E') && ko.every(x => x === 'E' || x === 'A') : !ko.length; if (!bene) cadute++;
  console.log(`${bene ? 'PASS' : 'FAIL'} [${ROSSO || ROSSOB ? 'rosso' : 'verde'}] ${quale}${ko.length ? ' · caduti ' + ko.join() : ''}`);
}
await b.close(); srv.close(); process.exit(cadute ? 1 : 0);
