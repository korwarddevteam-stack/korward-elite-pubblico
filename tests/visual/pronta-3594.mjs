#!/usr/bin/env node
/* [giro 3594 · PO-3821, Antonio 28/12 «Spingi tutta la notte!»] DALLA PRIMAVERA AL PRIMO CLUB: L'ARRIVO È PRONTO QUANDO SI ACCETTA.
   Carriera a fine stagione Primavera, si apre il passaggio ai professionisti, si leggono le offerte. Processore CPU volte più lento:
     A · l'arrivo si monta mentre si leggono e, accettata l'offerta principale, si vede entro TETTO secondi, dalla copia pronta
     B · chi sceglie un altro club vede l'arrivo del club giusto e la copia dell'altro sparisce
     C · chi resta in Primavera, o chiude, non lascia niente montato; nessun errore
   Uso: npm run pronta-3594 · CPM_ROSSO=1 (__CPM_NO_G3594) deve bocciare A. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1.2), SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-cl194-dal-vivo.json', import.meta.url)));
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1; const srv = await startServer(), b = await launchBrowser();
async function apri(scelta, attendi) { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_POP224: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3594: 1 } : {}); if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } }, [SAVE, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const tasto = async re => { const l = pg.locator('button').filter({ hasText: re }); await l.first().waitFor({ state: 'visible', timeout: 60000 }); return l; };
  await (await tasto(/^\s*Continua\b/i)).last().tap(); await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await (await tasto(/Chiudi la stagione/i)).first().tap(); const acc = await tasto(/^\s*(Accetta|Firma|Resta|Scegli)/i); await sleep(600);
  const testi = await acc.allInnerTexts(); const t0 = Date.now(); if (attendi) await pg.waitForFunction(() => statoScelta3437('arrivoclub') === 'pronta', null, { timeout: ROSSO ? 12000 : 30000, polling: 200 }).catch(() => {});
  const prima = await pg.evaluate(() => { const P = _PR3441.get('arrivoclub'); return [statoScelta3437('arrivoclub'), P ? P.firma.split('|')[0] : '']; }), attesa = (Date.now() - t0) / 1000;
  await pg.evaluate(() => { const T = window.__A94 = { s: 0, presa: null, club: '' }, d = '[data-pronta3441="attesa"]'; let da = 0; const g = () => { if (T.s) return; requestAnimationFrame(g); const e = [...document.querySelectorAll('[data-cpm=arrivo2560]')].find(x => !x.closest(d)); if (!e) return; if (!da) da = performance.now();
    const c = [...e.querySelectorAll('canvas')].find(x => !x.closest(d) && x.getBoundingClientRect().width > 300), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const q = getComputedStyle(x); return !x.closest(d) && q.display !== 'none' && q.visibility !== 'hidden' && +q.opacity > .5; });
    if (c && !att && !/brightness\(0\)/.test(c.style.filter || '')) { T.s = performance.now() - da; T.presa = !!(_PR3441.get('arrivoclub') || {}).preso; T.club = window.__CPM_CAREER.snapshot().club.id; } }; g(); });
  const n = scelta(testi); await acc.nth(n).tap(); return { pg, pe, testi, prima, attesa, n }; }
const primo = t => 0, altro = t => Math.min(1, t.length - 1), resta = t => t.findIndex(x => /resta/i.test(x));
try { const A = await apri(primo, true); await A.pg.waitForFunction(() => window.__A94.s, null, { timeout: 60000 }); const a = await A.pg.evaluate(() => window.__A94); await A.pg.close();
  ok('A', a.presa && a.s <= TETTO * 1000, `offerte ${JSON.stringify(A.testi)}; dopo ${A.attesa.toFixed(1)} s di lettura ${A.prima}; arrivo visibile dopo ${(a.s / 1000).toFixed(2)} s (tetto ${TETTO}), copia pronta ${a.presa}`);
  if (!ROSSO) { const B = await apri(altro, false); if (B.testi.length > 1 && !/resta/i.test(B.testi[1])) { await B.pg.waitForFunction(() => window.__A94.s, null, { timeout: 60000 }); const q = await B.pg.evaluate(() => ({ ...window.__A94, n: document.querySelectorAll('[data-k3441=arrivoclub]').length })); ok('B', q.club !== B.prima[1] && !q.presa && !q.n, `preparato ${B.prima}, scelto ${q.club}, copie rimaste ${q.n}`); } else console.log('  - B non giudicabile: una sola offerta di club ' + JSON.stringify(B.testi)); await B.pg.close();
    const C = await apri(t => Math.max(0, resta(t)), false), r = resta(C.testi) >= 0; if (r) { await sleep(2500); const q = await C.pg.evaluate(() => [_PR3441.has('arrivoclub') || _CODA3559.has('arrivoclub'), document.querySelectorAll('[data-k3441=arrivoclub]').length]); ok('C', !q[0] && !q[1], `resta in Primavera: montato ${q}`); } else console.log('  - C non giudicabile: nessuna offerta per restare');
    ok('E', !A.pe.length && !B.pe.length && !C.pe.length, `errori ${JSON.stringify([...A.pe, ...B.pe, ...C.pe])}`); }
  if (ROSSO) { ec = ko.includes('A') ? 0 : 1; console.log(`${ec ? 'FAIL' : 'PASS'} [rosso] senza il 3594 l'arrivo si apre freddo (caduti ${ko})`); } else { ec = ko.length ? 1 : 0; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} [verde] l'arrivo al primo club è pronto`); }
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); if (process.env.CPM_FOTO) for (const c of b.contexts()) for (const p of c.pages()) await p.screenshot({ path: process.env.CPM_FOTO }).catch(() => {}); }
await b.close(); srv.close(); process.exit(ec);
