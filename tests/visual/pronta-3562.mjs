#!/usr/bin/env node
/* [giro 3562 · PO-3789, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] CON UN'OFFERTA APERTA LA FIRMA PASSA DAVANTI ALLA SCELTA DELLA SETTIMANA.
   Si rientra nel gioco con un'offerta di trasferimento e la scena di una scelta che chiede il posto (come succede in carriera). Processore CPU volte più lento, si accetta dopo LEGGE secondi:
     A · la firma è pronta o in preparazione prima della scelta, e si vede al massimo TETTO secondi dopo il tocco sull'offerta
     B · mentre la firma si carica dietro non si monta la scelta
     C · la scelta non è persa: a firma pronta torna a montarsi, o resta in fila; nessun errore
   Uso: npm run pronta-3562 · CPM_ROSSO=1 (__CPM_NO_G3562) deve bocciare A · CPM_ROSSO=1 CPM_GIRO=3628 (la copia pronta si butta al tocco) deve bocciare A. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), LEGGE = +(process.env.CPM_LEGGE || 9), TETTO = +(process.env.CPM_TETTO || 2.5);
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1; const srv = await startServer(), b = await launchBrowser();
try { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_FIRMA1019: 1, __CPM_INFERMERIA1018: 1, __CPM_G1253: 1, __CPM_POP224: 1 }, r ? { ['__CPM_NO_G' + r]: 1 } : {}); if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } }, [JSON.parse(fs.readFileSync(new URL('./fixtures/save-1537-offerta.json', import.meta.url))), ROSSO && (process.env.CPM_GIRO || '3562')]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const tasto = async (re, ms = 60000) => { const l = pg.locator('button').filter({ hasText: re }).last(); await l.waitFor({ state: 'visible', timeout: ms }); return l; };
  await (await tasto(/Continua/i, 90000)).tap(); const acc = await tasto(/^\s*accetta\b/i);
  const chiesta = await pg.evaluate(() => { const fam = Object.keys(SCENE2569).find(f => Object.keys(SCENE2569[f].chiavi || {}).length), k = Object.keys(SCENE2569[fam].chiavi)[0]; window.__S62 = [fam, k, 0]; return preparaScelta3437({ fam, k, variante: 0 }, window.__CPM_CAREER.snapshot()); });
  await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await pg.evaluate(() => { const d = '[data-pronta3441="attesa"]', T = window.__T38 = { firma: 0, visite: 0, arrivo: 0, calmo: 0, chi: '', puntini: 0, coperta: 0, n: 0 }, g = () => { requestAnimationFrame(g);
    if (performance.memory) T.mb = Math.max(T.mb || 0, Math.round(performance.memory.usedJSHeapSize / 1048576)); T.tele = Math.max(T.tele || 0, document.querySelectorAll('canvas').length); const q = k => [...document.querySelectorAll(`[data-cpm=${k}]`)].find(x => !x.closest(d)), chi = q('firma1019') ? 'firma' : q('infermeria1018') ? 'visite' : q('arrivo2560') ? 'arrivo' : ''; if (!chi) return; if (chi !== T.chi) { T.chi = chi; T['da' + chi] = performance.now(); T.calmo = 0; }
    const e = q({ firma: 'firma1019', visite: 'infermeria1018', arrivo: 'arrivo2560' }[chi]), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const c = getComputedStyle(x); return !x.closest(d) && c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .5; }), c = [...e.querySelectorAll('canvas')].find(x => !x.closest(d) && x.getBoundingClientRect().width > 300);
    if (T[chi]) { T.n++; if (att) T.puntini++; const p = document.elementFromPoint(190, 380); if (p && p.closest(d)) T.coperta++; return; }
    if (c && !att && !/brightness\(0\)/.test(c.style.filter || '')) { if (!T.calmo) T.calmo = performance.now(); if (performance.now() - T.calmo > 400) { T[chi] = T.calmo; const r = c.getBoundingClientRect(); T['tela' + chi] = [Math.round(r.width), Math.round(r.height)]; } } else T.calmo = 0; }; requestAnimationFrame(g); });
  await pg.evaluate(() => { const R = window.__R62 = { sotto: 0, torna: 0 }, g = () => { requestAnimationFrame(g); const S = _PR3441.get('scelta'), F = _PR3441.get('firma'), W = (window.__CPM_W3441 || {}).firma; if (F && !(W && W.pronta) && S && !S.preso) R.sotto++; if (F) R.torna = S || _CODA3559.has('scelta') ? 1 : 0; }; g(); });
  await sleep(LEGGE * 1000); const stato = await pg.evaluate(() => [statoScelta3437('firma'), statoScelta3437('scelta')].join());
  await acc.tap(); await pg.waitForFunction(() => window.__T38.firma, null, { timeout: 60000, polling: 100 }); await sleep(1500);
  const T = await pg.evaluate(() => ({ ...window.__T38, ...window.__R62 })), s = (T.firma - T.dafirma) / 1000;
  ok('A', chiesta && /^(monta|pronta)/.test(stato) && s <= TETTO, `dopo ${LEGGE} s firma,scelta: ${stato}; firma visibile dopo ${s.toFixed(2)} s (tetto ${TETTO})`);
  ok('B', T.sotto <= 3, `fotogrammi con la scelta montata mentre si carica la firma ${T.sotto}`); ok('C', T.torna === 1 && !pe.length, `la scelta torna in fila ${T.torna}, errori ${JSON.stringify(pe)}`);
  if (ROSSO) { ec = ko.includes('A') ? 0 : 1; console.log(`${ec ? 'FAIL' : 'PASS'} [rosso] senza il 3562 la firma aspetta la scelta (caduti ${ko})`); } else { ec = ko.length ? 1 : 0; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} [verde] con un'offerta aperta la firma passa davanti`); }
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 200)); }
await b.close(); srv.close(); process.exit(ec);
