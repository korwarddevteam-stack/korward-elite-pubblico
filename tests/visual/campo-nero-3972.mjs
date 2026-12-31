#!/usr/bin/env node
/* [giro 3972b · prova su iPhone vero e collaudo da giocatore sulla 826, 30/12] GUARDIANO — DOPO «CONTINUA» IL CAMPO 2D NON SI VEDE MAI VUOTO.
   Partita vera su telefono giocata da sola: scene e ritorni al campo. Dopo ogni fotogramma MOSTRATO (rAF + messaggio) si legge la
   tela del campo: montata ma vuota (nessun pixel di prato) = fotogramma nero visto dal giocatore. VERDE: 0. ROSSO --rosso (__CPM_NO_G3972B): almeno 1. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), srv = await startServer(), b = await launchBrowser(), err = [];
const c = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(c);
const p = await c.newPage(); p.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
await p.addInitScript(r => { if (r) window.__CPM_NO_G3972B = true; window.__CPM_GLB = false; window.__V = []; window.__CUT = 0; let vecchia = null, mont = 0;
  const ch = new MessageChannel(); ch.port1.onmessage = () => { const t = performance.now(), v = document.querySelector('canvas[data-cpm="campo2d"]'), k = document.querySelector('[data-cut758]');
    if (k && +getComputedStyle(k).opacity > 0.9) window.__CUT++;
    if (v && v !== vecchia) { mont++; window.__V.push({ m: mont, t, vuoti: 0, ms: 0, n: 0 }); } vecchia = v; const M = window.__V[window.__V.length - 1];
    if (v && M && M.n < 40) { M.n++; let pieni = 0; try { const g = v.getContext('2d'); for (let i = 1; i < 8; i++) { const d = g.getImageData(v.width >> 1, (v.height * i / 8) | 0, 1, 1).data; if (d[3] > 0 && d[1] > 40) pieni++; } } catch (e) {} if (!pieni) { M.vuoti++; M.chiudi = 1; } else if (M.chiudi) { M.ms = Math.round(t - M.t); M.chiudi = 0; } } };
  const giro = () => { ch.port2.postMessage(0); requestAnimationFrame(giro); }; requestAnimationFrame(giro); }, ROSSO);
await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Vairo' });
const fase = f => p.waitForFunction(q => window.__CPM_PHASE && window.__CPM_PHASE() === q, f, { timeout: 60000 }).then(() => 1, () => 0);
await fase('playing');
await p.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 4242, policy: 'seeded', tickMs: 300 }));
for (let i = 0; i < 180 && await p.evaluate(() => window.__V.filter(v => v.n >= 5).length) < 4; i++) await sleep(1000);
const V = await p.evaluate(() => window.__V), cut = await p.evaluate(() => window.__CUT); await b.close(); srv.close();
const dopo = V.slice(1), neri = dopo.reduce((a, v) => a + v.vuoti, 0); console.log(`  tela montata ${V.length} volte · fotogrammi vuoti dopo una scena ${neri} · ${JSON.stringify(dopo.map(v => [v.vuoti, v.ms]))} [fotogrammi, ms] · fotogrammi sotto lo stacco nero pieno ${cut}`);
if (err.length) console.log('  errori: ' + err.slice(0, 3).join(' · '));
const giud = dopo.length >= 2 && !err.length, ok = giud && (ROSSO ? neri > 0 : neri === 0);
console.log(ok ? `✅ PASS campo-nero-3972 ${ROSSO ? 'ROSSO: il campo si vede vuoto' : 'VERDE'}` : `❌ FAIL campo-nero-3972 ${ROSSO ? 'ROSSO' : 'VERDE'}${giud ? '' : ' · non giudicato'}`); process.exit(ok ? 0 : 1);
