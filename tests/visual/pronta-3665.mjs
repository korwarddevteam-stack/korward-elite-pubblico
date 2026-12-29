#!/usr/bin/env node
/* [giro 3665 · PO-3892] MENTRE UNA SCENA SI PREPARA DIETRO LA SCHERMATA, I CORPI NON SI ANIMANO A OGNI PEZZO DELLA RESA DI PROVA.
   Parata preparata nella Home (fixtures/carriera-2483), processore CPU volte piu' lento:
     A · durante la resa di prova i giri di conti interi sono al massimo un terzo dei pezzi disegnati
     B · la scena arriva pronta entro MAX secondi, senza errori
   Uso: npm run pronta-3665 · CPM_ROSSO=1 (__CPM_NO_G3665) deve bocciare A. I secondi si stampano, non si giudicano fra i bracci. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MAX = +(process.env.CPM_MAX || 60), ko = [], err = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); }, srv = await startServer(), b = await launchBrowser(); let ec = 1;
try { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(); p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3665: 1 } : {}); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); }, [fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8'), ROSSO]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.locator('button').filter({ hasText: /Continua/ }).first().click({ timeout: 90000 }); await p.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(7000);
  await (await ctx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const R = await p.evaluate(async MAX => { const P = window.__CPM_CAREER.snapshot(); for (const k of [..._PR3441.keys()]) buttaScena3441(k); const T0 = performance.now(), R = { interi: 0, pezzi: 0, pronta: 0 }, f0 = _ferma3441, z0 = _fettina3490;
    _ferma3441 = r => { const V = r && r.__velo1029, q = f0(r); if (!q && V && V.f41 && _attesa3441(r.domElement)) R.interi++; return q; }; _fettina3490 = (V, ...a) => { R.pezzi++; return z0(V, ...a); };
    preparaParata3441({ isChampion: true, club: P.club, season: P.season }, P); while (performance.now() - T0 < MAX * 1000) { await new Promise(r => setTimeout(r, 60)); const W = (window.__CPM_W3441 || {}).parata; if (W && W.pronta) { R.pronta = +((performance.now() - T0) / 1000).toFixed(1); break; } } return R; }, MAX);
  ok('A', R.pezzi > 20 && R.interi <= R.pezzi / 3, `giri di conti interi ${R.interi} su ${R.pezzi} pezzi (tetto un terzo)`); ok('B', R.pronta > 0 && !err.length, `parata pronta in ${R.pronta} s (CPU x${CPU}), errori ${JSON.stringify(err.slice(0, 3))}`);
  ec = ROSSO ? (ko.join() === 'A' ? 0 : 1) : ko.length ? 1 : 0; console.log(ROSSO ? (ec ? `FAIL [rosso] attesi A, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3665 i corpi si muovono a ogni pezzo') : (ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] si disegna il pezzo e basta'));
} catch (e) { console.log(`FAIL errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); } await b.close(); srv.close(); process.exit(ec);
