#!/usr/bin/env node
/* [giri 3442-3443 · PO-3669/3670, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] LA SERATA DI
   PRESENTAZIONE E GLI AUTOGRAFI SONO PRONTI QUANDO SI APRONO.
   La serata si monta di nascosto mentre si leggono i passi d'apertura della stagione; gli autografi, che arrivano da soli sulla Home, si aprono solo quando sono pronti.
   COME MISURA, carriera vera, processore CPU volte piu' lento, tocchi veri, orologio della pagina.
     P · presentazione (fixtures/save-1531-inizio-stagione.json): i passi si leggono LEGGE secondi l'uno, poi «Vai allo stadio»: dal tocco alla scena senza velo al massimo TETTO secondi;
         si vede il primo quadro (orologio della serata sotto 3 s) e l'avanzamento funziona; chiusa la serata non resta nessuna tela
     A · autografi (popolarita' 45, gradino 2 gia' festeggiato): da quando la schermata compare a quando si vede, al massimo TETTO secondi; mentre si prepara la Home risponde
         (fermo piu' lungo MASSIMO ms) e a fine scena non resta nessuna tela
     [giro 3712 · PO-3939] CPM_CASO=scelta: all'inizio dei passi arriva la scena di una scelta (si vede solo a finestre chiuse); la serata resta pronta. npm run serata-scelta-3712, CPM_ROSSO=3712 (__CPM_NO_G3712) deve bocciare P tempo.
   Uso: npm run pronta-3442 [-- --solo=P|A] · CPM_ROSSO=1 (__CPM_NO_G3442, __CPM_NO_G3443) deve bocciare i due tempi. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), LEGGE = +(process.env.CPM_LEGGE || (process.env.CPM_CASO === 'scelta' ? 4 : 12)), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 2.5), FOTO = process.env.CPM_FOTO || '';
const SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), SCELTA = process.env.CPM_CASO === 'scelta', R12 = process.env.CPM_ROSSO === '3712', ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const salva = (f, cambia) => { const S = JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url))), p = S.player || S; Object.assign(p, cambia(p)); return JSON.stringify(S); };
async function apri(save, extra) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, w]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, w); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* la scena si vede: tela grande senza velo e senza schermata d'attesa, fuori dalla preparazione */
    window.__SI41 = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); }; }, [save, { ...extra, ...(R12 ? { __CPM_NO_G3712: 1 } : {}), ...(ROSSO ? { __CPM_NO_G3442: 1, __CPM_NO_G3443: 1 } : {}) }]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page, err };
}
const tele = page => page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, tele: [...document.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().height > 300).length }));
const fermi = (page, da, a) => page.evaluate(([da, a]) => Math.max(0, ...window.__L41.filter(x => x[0] >= da && x[0] < a).map(x => x[1])), [da, a]);
async function presentazione() {
  const { ctx, page, err } = await apri(salva('save-1531-inizio-stagione.json', p => ({ campDone: true, estateSeason955: p.season, tutorialDone: true, presidentModalSeason: p.season, presentSeason: p.season - 1 })), SCELTA ? { __CPM_PRES142: {}, __CPM_SCENE2569: 1 } : { __CPM_PRES142: {} });
  await sleep(3000); await page.locator('button:not([disabled])').filter({ hasText: /Vivi la settimana|Avvia stagione/i }).first().click({ timeout: 30000 });
  if (SCELTA) await page.evaluate(() => window.__CPM_CAREER.apriScelta3437('staff', 'trainer2', { tipo: 'trainer', liv: 2 }));/* giro 3712: la scena della scelta si mette in mezzo, come nella carriera del robot */
  const passi = [/^Tieni #/, /un passo alla volta/, /Benvenuti ai nuovi|Avanti tutta/, /Non ancora/], stadio = page.locator('button').filter({ hasText: /Vai allo stadio/ }).first(); let letti = 0;
  for (let i = 0; i < 12 && !(await stadio.isVisible().catch(() => false)); i++) { await sleep(LEGGE * 1000); if (await stadio.isVisible().catch(() => false)) break; let fatto = false;
    for (const re of passi) { const q = page.locator('button').filter({ hasText: re }).last(); if (await q.isVisible().catch(() => false)) { await q.click({ timeout: 15000 }).catch(() => {}); fatto = true; letti++; break; } }
    if (!fatto) console.log('  passo senza tasto noto:', await page.evaluate(() => [...document.querySelectorAll('button')].map(x => x.innerText.replace(/\s+/g, ' ').slice(0, 40)).slice(0, 60).join(' | '))); await sleep(700); }
  await sleep(LEGGE * 1000); const W = await page.evaluate(() => window.__CPM_W3441 && window.__CPM_W3441.presentazione), ora = await page.evaluate(() => performance.now()), mx = W ? await fermi(page, W.t0, ora) : 0;
  await page.evaluate(() => { addEventListener('click', () => { if (window.__C41) return; window.__C41 = performance.now(); const g = () => { if (window.__SI41()) window.__V41 = performance.now(); else requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
  await stadio.click({ timeout: 20000 }); await page.waitForFunction(() => window.__V41, null, { timeout: 90000, polling: 100 });
  const R = await page.evaluate(() => ({ s: (window.__V41 - window.__C41) / 1000, el: window.__CPM_PRES142 && window.__CPM_PRES142.el })); if (FOTO) { await sleep(700); await page.screenshot({ path: `${FOTO}/pres-${ROSSO ? 'rosso' : 'verde'}.png` }); }
  console.log('  dati', JSON.stringify({ letti, prep: W, mx, R, ...(SCELTA ? { ora, scelta: await page.evaluate(() => window.__CPM_W3441.scelta), coda: await page.evaluate(() => [..._CODA3559.keys()]) } : {}) }));
  ok('P tempo', R.s <= TETTO, `dal tocco alla serata ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  if (!ROSSO) { ok('P fermi', !!W && mx <= MASSIMO, `mentre si prepara, fermo piu' lungo ${mx} ms (tetto ${MASSIMO})`); ok('P inizio', R.el != null && R.el < 3, `la serata comincia dall'inizio (orologio ${R.el == null ? '?' : (+R.el).toFixed(2)} s)`); }
  const av = page.locator('button').filter({ hasText: /^Avanti/ }).last(); await av.click({ timeout: 20000 }); await sleep(2500); if (FOTO) await page.screenshot({ path: `${FOTO}/pres2-${ROSSO ? 'rosso' : 'verde'}.png` });
  const passo = await page.evaluate(() => { const S = window.__CPM_PRES142; return S && S.b != null ? S.b : null; });
  await page.locator('button:not([data-cpm="salta2569"])').filter({ hasText: /^Salta/ }).last().click({ timeout: 20000 }); await sleep(2500); const D = SCELTA ? await page.evaluate(() => ({ el: document.querySelectorAll('[data-k3441="presentazione"]').length, tele: document.querySelector('[data-cpm="scelta2569"]') ? 0 : [...document.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().height > 300).length })) : await tele(page); ok('P chiusa', D.el === 0 && D.tele === 0, `dopo la serata ${JSON.stringify(D)}${passo == null ? '' : ' · battuta ' + passo}`);
  if (err.length) ok('P errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
async function autografi() {
  const { ctx, page, err } = await apri(salva('save-1457-sett5-chiave.json', () => ({ popularity: 45, autografi883: 2, tutorialDone: true })), { __CPM_AUTOGRAFI883: 1, __CPM_ATT3443: 1 });
  await page.evaluate(() => { window.__A0 = performance.now(); const g = () => { if (!window.__A1 && document.querySelector('[data-cpm=autografi883]')) window.__A1 = performance.now(); if (window.__A1 && window.__SI41()) { window.__A2 = performance.now(); return; } requestAnimationFrame(g); }; requestAnimationFrame(g); });
  await page.waitForFunction(() => window.__A2, null, { timeout: 120000, polling: 100 });
  const R = await page.evaluate(() => ({ arrivo: (window.__A1 - window.__A0) / 1000, s: (window.__A2 - window.__A1) / 1000, a0: window.__A0, a1: window.__A1, st: window.__CPM_AUT883 && { corpi: window.__CPM_AUT883.corpi, bambini: window.__CPM_AUT883.bambini, el: performance.now() - window.__CPM_AUT883.t0 }, mancano: window.__CPM_G3035 && window.__CPM_G3035.mancano, w: window.__CPM_W3441 && window.__CPM_W3441.autografi }));
  if (FOTO) await page.screenshot({ path: `${FOTO}/aut-${ROSSO ? 'rosso' : 'verde'}.png` }); const mx = R.w ? await fermi(page, R.w.t0, R.a1) : 0; console.log('  dati', JSON.stringify({ R, mx }));
  ok('A tempo', R.s <= TETTO, `dalla schermata agli autografi ${R.s.toFixed(2)} s (tetto ${TETTO}), arrivati dopo ${R.arrivo.toFixed(1)} s di Home`);
  ok('A gente', !!R.st && R.st.corpi > 1 && !R.mancano, `corpi ${R.st && R.st.corpi}, volti riconoscibili in arrivo ${R.mancano | 0}`); if (!ROSSO) ok('A fermi', mx <= MASSIMO, `mentre si prepara, fermo piu' lungo della Home ${mx} ms (tetto ${MASSIMO})`);
  await page.waitForFunction(() => !document.querySelector('[data-cpm=autografi883]'), null, { timeout: 90000 }); await sleep(2000); const D = await tele(page); ok('A chiusa', D.el === 0 && D.tele === 0, `a fine scena ${JSON.stringify(D)}`);
  if (err.length) ok('A errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try { if (SOLO !== 'A') await presentazione(); if (SOLO !== 'P') await autografi();
  if (R12) { ec = ko.includes('P tempo') ? 0 : 1; console.log(ec ? 'FAIL [rosso 3712] atteso P tempo' : 'PASS [rosso 3712] con la scelta in mezzo la serata si apre fredda'); }
  else if (ROSSO) { const at = [SOLO !== 'A' && 'P tempo', SOLO !== 'P' && 'A tempo'].filter(Boolean).join(); ec = ko.filter(x => x !== 'A gente').join() === at ? 0 : 1;/* senza la preparazione gli autografi aprono anche con volti provvisori */ console.log(ec ? `FAIL [rosso] attesi ${at}, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza i giri 3442 e 3443 si aspetta a scena aperta'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] serata e autografi sono pronti quando si aprono'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
