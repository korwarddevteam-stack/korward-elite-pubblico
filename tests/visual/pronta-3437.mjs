#!/usr/bin/env node
/* [giro 3437 · PO-3664, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] LE SCENE DELLE SCELTE SI
   APRONO GIA' PRONTE. Staff, investimento, matrimonio, nascita, acquisti, quartiere, estate: prima coprivano subito lo schermo e si guardava il caricamento.
   COME MISURA, carriera vera (fixtures/carriera-2483.json), 384x758, processore CPU volte piu' lento:
     A · per ogni scena (staff, investimento, nascita): da quando la scena copre lo schermo a quando si vede, al massimo TETTO secondi (orologio della pagina)
     B · mentre si prepara la Home resta davanti e si tocca; la pagina non si ferma piu' di MASSIMO ms di fila; la scena arriva entro 30 s
     C · quando si vede ci sono i corpi e nessun volto riconoscibile e' ancora in arrivo
     D · dopo «Salta» e' smontata: nessuna tela, nessuna radice
     E · se intanto si va in partita la scena si smonta e resta nella coda della regia
     (anche scuola, ospedale, spot e fisioterapia: giro 3438 · PO-3665)
     G · una scena che si prepara dietro la Home non mette in pausa «Vai al prossimo momento»
     F · matrimonio: con la scelta in Home, dal tocco vero alla scena visibile al massimo TETTO secondi
   Uso: npm run pronta-3437 · CPM_ROSSO=1 (__CPM_NO_G3437) deve fallire A e F e passare C e D. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 2), FOTO = process.env.CPM_FOTO || '', SOLO = (process.env.CPM_SOLO || '').split(',').filter(Boolean);
const srv = await startServer(), b = await launchBrowser(), ko = new Set();
const ok = (l, c, m) => { if (!c) ko.add(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
/* carriera con la scelta delle nozze in Home (come carico-3033 --nozze): settimana 1 della stagione dopo quella in cui ci si e' messi in coppia */
const NOZZE = (() => { const v = JSON.parse(testo), p = v.player || v, sn = p.season || 1; p.life = { ...(p.life || {}), stage: 'coppia', name: 'Giulia', since: { s: sn, w: 1 } }; p.week = 1; p.season = sn + 1;
  p.calendar = (p.calendar || []).map(m => ({ ...m, played: false, result: null })); delete p.playedMd; const Z = ['played', 'pts', 'gf', 'ga', 'gd', 'w', 'd', 'l', 'won', 'drawn', 'lost', 'wins', 'draws', 'losses'];
  p.standings = (p.standings || []).map(r => { const o = { ...r }; Z.forEach(k => { if (typeof o[k] === 'number') o[k] = 0; }); return o; }); p.matchHistory = (p.matchHistory || []).filter(h => (h.season || 1) !== sn + 1); return JSON.stringify(v); })();
const err = [];
const apri = async save => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SCENE2569: 1, __CPM_IMPEGNI863: 1, __CPM_INFERMERIA1018: 1 }, r ? { __CPM_NO_G3437: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L37 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L37.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* a = la scena copre lo schermo; v = la si vede (tela davanti, senza velo) */
    window.__guarda37 = () => { const R = window.__R37 = { t: performance.now(), a: null, v: null }; const g = () => { const C = document.querySelector('[data-cpm="scelta2569"],[data-cpm="impegno863"],[data-cpm="infermeria1018"]'); if (C && R.a == null) R.a = performance.now();
      if (C) { const cv = [...document.querySelectorAll('canvas')].filter(c => c.width > 50 && !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 250), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]'));
        if (cv.length && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || ''))) { R.v = performance.now(); return; } } requestAnimationFrame(g); }; requestAnimationFrame(g); }; }, [save, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriScelta3437, null, { timeout: 60000 }); await sleep(3000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(1500); return { ctx, page }; };
const vista = async (page, nome, corpiMin, tetto) => { await page.waitForFunction(() => window.__R37.v, null, { timeout: 90000, polling: 200 }); if (FOTO) await page.screenshot({ path: `${FOTO}/${nome}-${ROSSO ? 'rosso' : 'verde'}.png` });
  const R = await page.evaluate(() => { const S = window.__CPM_S2576, V = window.__CPM_VITA2570, s = [S, V, window.__CPM_IMP863, window.__CPM_INF1018].filter(Boolean).sort((x, y) => (y.t0 || 0) - (x.t0 || 0))[0] || {}; return { ...window.__R37, corpi: s.corpi | 0, arr: (window.__CPM_G3035 || {}).mancano | 0, L: window.__L37.filter(x => x[0] > window.__R37.t && x[0] < window.__R37.a), errS: s.errore || '' }; });
  const cop = (R.v - R.a) / 1000, tot = (R.a - R.t) / 1000, lungo = Math.max(0, ...R.L.map(x => x[1])); ok(tetto, cop <= TETTO, `${nome}: schermo coperto prima di vederla ${cop.toFixed(2)} s (tetto ${TETTO})`);
  ok('C', R.corpi >= corpiMin && !R.arr && !R.errS, `${nome}: corpi ${R.corpi}, volti riconoscibili ancora in arrivo ${R.arr}${R.errS ? ' · ' + R.errS : ''}`); return { tot, lungo, R }; };
const chiudi = async (page, nome) => { await page.locator('[data-cpm="salta2569"],[data-cpm="salta863"],[data-cpm="salta1018"]').last().click({ timeout: 10000 }); await sleep(2500);
  /* [giro 3498] a inizio stagione dietro la Home resta, voluto, il campo del ritiro che si prepara */
  const D = await page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]:not([data-k3441="ritiro"])').length, tele: [...document.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().height > 300 && !c.closest('[data-k3441="ritiro"]')).length })); ok('D', !D.el && !D.tele, `${nome}: dopo «Salta» ${JSON.stringify(D)}`); };
const SCENE = { trainer: ['staff', 'trainer2', { tipo: 'trainer', liv: 2 }, 2], preparatore: ['staff', 'prep1', { tipo: 'prep', liv: 1 }, 2], investimento: ['inv', 'su', { tipo: 'inv', liv: 2, inv: { amt: 20000, gain: 9000 } }, 1], nascita: ['vita', 'nascita', null, 1],
  scuola: ['impegno', { tipo: 'scuola' }, null, 5], ospedale: ['impegno', { tipo: 'ospedale' }, null, 4], spot: ['impegno', { tipo: 'spot' }, null, 1], fisio: ['infermeria', { tipo: 'fisio', label: 'Stiramento' }, null, 2] };
try {
  for (const nome of Object.keys(SCENE).filter(n => !SOLO.length || SOLO.includes(n))) { const [fam, k, d, n] = SCENE[nome], { ctx, page } = await apri(testo); await sleep(12000);
    const r = await page.evaluate(([f, q, x]) => { window.__guarda37(); if (typeof q === 'object') { window.__CPM_CAREER.apri3438(f, q); return true; } return window.__CPM_CAREER.apriScelta3437(f, q, x || undefined); }, [fam, k, d]); if (r !== true) throw new Error(nome + ': la scena non parte');
    await sleep(1200); const H = await page.evaluate(() => { const e = document.querySelector('[data-pronta3441="attesa"]'), t = document.elementFromPoint(190, 400); const puntini = [...document.querySelectorAll('.a1029v')].some(x => getComputedStyle(x).visibility !== 'hidden'); return { dietro: !!e, puntini, sopra: !!(t && t.closest('[data-cpm="scelta2569"],[data-cpm="impegno863"],[data-cpm="infermeria1018"],[data-pronta3441]')) }; });
    const { tot, lungo, R } = await vista(page, nome, n, 'A'); if (!ROSSO) ok('B', H.dietro && !H.sopra && !H.puntini && tot <= 30 && lungo <= MASSIMO, `${nome}: Home davanti ${!H.sopra}, puntini d'attesa ${H.puntini}, scena aperta dopo ${tot.toFixed(1)} s, fermo piu' lungo ${lungo} ms (tetto ${MASSIMO}), primi ${JSON.stringify(R.L.map(x => x[1]).sort((a, z) => z - a).slice(0, 6))}`);
    await chiudi(page, nome); await ctx.close(); }
  if (!ROSSO && (!SOLO.length || SOLO.includes('partita'))) { const { ctx, page } = await apri(testo); await page.evaluate(() => window.__CPM_CAREER.apriScelta3437('staff', 'trainer2', { tipo: 'trainer', liv: 2 })); await sleep(1500); await page.evaluate(() => window.__CPM_CAREER.goScreen('seasonEnd')); await sleep(2500);
    const E = await page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, q: ((window.__CPM_CAREER.snapshot().regia2593 || {}).q || []).map(x => x.k + '/' + (x.dati && x.dati.liv)) })); ok('E', !E.el && E.q.includes('trainer2/2'), `cambio schermata mentre si prepara: ${JSON.stringify(E)}`); await ctx.close(); }
  if (!SOLO.length || SOLO.includes('matrimonio')) { const { ctx, page } = await apri(NOZZE); const t = page.locator('button').filter({ hasText: /Il giorno più bello/ }).first(); await sleep(3000); await page.evaluate(() => { if ([...document.querySelectorAll('button')].some(x => /Il giorno più bello/.test(x.textContent))) return; const h = [...document.querySelectorAll('button,summary,[role=button],div')].filter(d => /Vita privata/.test(d.textContent || '') && (d.textContent || '').length < 60).pop(); if (h) h.click(); }); await t.waitFor({ timeout: 20000 }); const q0 = Date.now();
    if (!ROSSO) await page.waitForFunction(() => statoScelta3437() === 'pronta', null, { timeout: 90000, polling: 500 }).catch(() => {}); else await sleep(25000); const L = await page.evaluate(() => Math.max(0, ...window.__L37.slice(-60).map(x => x[1])));
    if (!ROSSO) ok('G', await page.evaluate(() => !!document.querySelector('[data-pronta3441="attesa"] canvas') && !window.__CPM_CAREER.viva3438()), 'matrimonio pronto dietro: «Vai al prossimo momento» non si ferma'); await t.scrollIntoViewIfNeeded(); await page.evaluate(() => addEventListener('click', () => window.__guarda37(), { capture: true, once: true })); await t.click({ timeout: 20000 }); const { tot, R } = await vista(page, 'matrimonio', 4, 'F'); const dal = (R.v - R.t) / 1000;
    ok('F', dal <= TETTO, `matrimonio: dal tocco alla scena ${dal.toFixed(2)} s (preparata in ${((Date.now() - q0) / 1000).toFixed(0)} s di Home, fermo piu' lungo ${L} ms, attesa ${tot.toFixed(1)} s)`); await chiudi(page, 'matrimonio'); await ctx.close(); }
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
} catch (e) { ko.add('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 400)); }
const K = [...ko].sort().join(), buono = ROSSO ? K === 'A,F' : !K; console.log(ROSSO ? (buono ? 'PASS [rosso] senza 3437 si guarda il caricamento' : `FAIL [rosso] attesi A,F, falliti: ${K || 'nessuno'}`) : (buono ? 'PASS [verde] le scene si aprono gia\' pronte' : `FAIL [verde] ${K}`));
await b.close(); srv.close(); process.exit(buono ? 0 : 1);
