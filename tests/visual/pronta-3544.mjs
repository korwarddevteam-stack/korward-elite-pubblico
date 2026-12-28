#!/usr/bin/env node
/* [giro 3544 · PO-3771, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] DOPO LA FIRMA DI UN TRASFERIMENTO, VISITE E ARRIVO SI APRONO SUBITO.
   Percorso vero da un salvataggio con un'offerta aperta (save-1537-offerta): firma dal presidente, visite mediche, arrivo al club nuovo. Ogni scena si guarda fino in fondo (al massimo VISTA secondi, poi «Salta»).
   Processore CPU volte piu' lento:
     A · dalla fine della firma alle visite che si vedono al massimo TETTO secondi
     B · dalla fine delle visite all'arrivo che si vede al massimo TETTO secondi, tutto lo schermo
     C · mentre si guarda una scena la successiva non si vede e non mette puntini; alla fine si torna alla carriera nel club nuovo, senza resti
   Uso: npm run pronta-3544 · CPM_ROSSO=1 (__CPM_NO_G3544) deve bocciare A e B. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), VISTA = +(process.env.CPM_VISTA || 20), TETTO = +(process.env.CPM_TETTO || 2), FOTO = process.env.CPM_FOTO || '';
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1; const srv = await startServer(), b = await launchBrowser();
try { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_FIRMA1019: 1, __CPM_INFERMERIA1018: 1, __CPM_G1253: 1, __CPM_POP224: 1 }, r ? { __CPM_NO_G3544: 1 } : {}); if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } }, [JSON.parse(fs.readFileSync(new URL('./fixtures/save-1537-offerta.json', import.meta.url))), ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const tasto = async (re, ms = 60000) => { const l = pg.locator('button').filter({ hasText: re }).last(); await l.waitFor({ state: 'visible', timeout: ms }); return l; };
  await (await tasto(/Continua/i, 90000)).tap(); const acc = await tasto(/^\s*accetta\b/i); await sleep(800); const club0 = await pg.evaluate(() => (window.__CPM_CAREER.snapshot().club || {}).n);
  await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await pg.evaluate(() => { const d = '[data-pronta3441="attesa"]', T = window.__T38 = { firma: 0, visite: 0, arrivo: 0, calmo: 0, chi: '', puntini: 0, coperta: 0, n: 0 }, g = () => { requestAnimationFrame(g);
    const q = k => [...document.querySelectorAll(`[data-cpm=${k}]`)].find(x => !x.closest(d)), chi = q('firma1019') ? 'firma' : q('infermeria1018') ? 'visite' : q('arrivo2560') ? 'arrivo' : ''; if (!chi) return; if (chi !== T.chi) { T.chi = chi; T['da' + chi] = performance.now(); T.calmo = 0; }
    const e = q({ firma: 'firma1019', visite: 'infermeria1018', arrivo: 'arrivo2560' }[chi]), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const c = getComputedStyle(x); return !x.closest(d) && c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .5; }), c = [...e.querySelectorAll('canvas')].find(x => !x.closest(d) && x.getBoundingClientRect().width > 300);
    if (T[chi]) { T.n++; if (att) T.puntini++; const p = document.elementFromPoint(190, 380); if (p && p.closest(d)) T.coperta++; return; }
    if (c && !att && !/brightness\(0\)/.test(c.style.filter || '')) { if (!T.calmo) T.calmo = performance.now(); if (performance.now() - T.calmo > 400) { T[chi] = T.calmo; const r = c.getBoundingClientRect(); T['tela' + chi] = [Math.round(r.width), Math.round(r.height)]; } } else T.calmo = 0; }; requestAnimationFrame(g); });
  await acc.tap(); const arriva = async k => { await pg.waitForFunction(k => window.__T38[k], k, { timeout: 100000, polling: 100 }); };
  /* si guarda la scena finche' finisce da sola, al massimo VISTA secondi, poi «Salta»; il tempo parte quando la scena di prima se ne va */
  const guarda = async (k, sel) => { for (let i = 0; i < VISTA * 4; i++) { if (await pg.evaluate(k => window.__T38.chi !== k, k)) return; await sleep(250); } await pg.locator(`[data-cpm=${sel}]`).locator('button').filter({ hasText: /salta/i }).last().tap({ timeout: 4000 }).catch(() => {}); };
  await arriva('firma'); await guarda('firma', 'firma1019'); await arriva('visite'); if (FOTO) await pg.screenshot({ path: `${FOTO}/visite.png` });
  await guarda('visite', 'infermeria1018'); await arriva('arrivo'); await sleep(600); if (FOTO) await pg.screenshot({ path: `${FOTO}/arrivo.png` });
  const T = await pg.evaluate(() => window.__T38), W = await pg.evaluate(() => { const w = window.__CPM_W3441 || {}, f = k => w[k] && w[k].pronta ? ((w[k].pronta - w[k].t0) / 1000).toFixed(1) + ' s' : 'no'; return [f('infermeria'), f('arrivoclub')]; });
  ok('A', T.visite - T.davisite <= TETTO * 1000, `dalla fine della firma alle visite ${((T.visite - T.davisite) / 1000).toFixed(2)} s (tetto ${TETTO}), preparate ${W[0]}`);
  console.log(`  scene viste: firma ${((T.davisite - T.firma) / 1000).toFixed(1)} s, visite ${((T.daarrivo - T.visite) / 1000).toFixed(1)} s`);
  ok('B', T.arrivo - T.daarrivo <= TETTO * 1000 && T.telaarrivo[0] === 384 && T.telaarrivo[1] === 758, `dalla fine delle visite all'arrivo ${((T.arrivo - T.daarrivo) / 1000).toFixed(2)} s (tetto ${TETTO}), tela ${T.telaarrivo}, preparato ${W[1]}`);
  await pg.locator('[data-cpm=arrivo2560]').getByRole('button', { name: /^Salta/ }).tap({ timeout: 8000 }); await sleep(2500);
  const D = await pg.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { sc: window.__CPM_CAREER.screen(), club: p.club && p.club.n, arrivi: (p.arrivi2560 || []).length, resti: [...document.querySelectorAll('[data-pronta3441]')].filter(e => e.querySelector('[data-cpm=infermeria1018],[data-cpm=arrivo2560]')).length, clubresto: !!((window.__CPM_W3441 || {}).arrivoclub && document.querySelector('[data-cpm=arrivo2560]')) }; });
  ok('C', T.n > 20 && !T.puntini && !T.coperta && D.sc !== 'clubPresentation' && D.club !== club0 && D.arrivi === 1 && !D.resti && !D.clubresto && !pe.length, `fotogrammi ${T.n}, puntini ${T.puntini}, coperta ${T.coperta}, dopo ${JSON.stringify(D)} errori ${JSON.stringify(pe.slice(0, 3))}`);
  if (ROSSO) { ec = ko.join() === 'A,B' ? 0 : 1; console.log(ec ? `FAIL [rosso] attesi A,B, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3544 visite e arrivo si montano solo quando tocca a loro'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] visite e arrivo sono pronti quando si aprono'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
