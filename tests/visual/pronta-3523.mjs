#!/usr/bin/env node
/* [giro 3523 · PO-3750, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] LA SALA STAMPA E' PRONTA QUANDO ARRIVA L'INTERVISTA.
   Partita di coppa vera (salvataggio del 205), chiusa dal motore (__CPM_CONTINUA215, lo stesso di «Simula»); si legge il fischio finale LEGGE ms e si torna alla Home.
     I · dall'intervista che compare al primo fotogramma senza velo: massimo TETTO secondi; la stanza e' quella giusta (chi ospita, eroe) e comincia dall'inizio;
         mentre si prepara il fischio finale non resta fermo piu' di MASSIMO ms; dopo l'intervista non resta nessuna tela
     N · fischio finale senza intervista (partita di campionato senza posta): nessuna stanza preparata
   Processore CPU volte piu' lento dal fischio in poi. Uso: npm run pronta-3523 [-- --solo=I|N] · CPM_ROSSO=1 (__CPM_NO_G3523) deve bocciare «I tempo», e solo quello */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs'); const { mkSave } = await import('./misura-205.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 2), FOTO = process.env.CPM_FOTO || '', LEGGE = +(process.env.CPM_LEGGE || 12000);
const SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function fischio(l, qualunque) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  const sv = mkSave(2, 3523); sv.player.coachTrust = 75; sv.player.journalists = [{ name: 'Rita Sole', paper: 'Gazzetta Verde', color: '#0f766e' }];
  if (qualunque) { sv.player.cup = { active: false, eliminated: true, results: [] }; Object.assign(sv.player.calendar[0], { matchday: 12, type: 'league', competition: undefined, cupRound: undefined, cupRoundName: undefined, opponentId: 'bre', opponentName: 'FC Leonessa' }); }
  await page.addInitScript(([sv, rosso]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }); if (rosso) window.__CPM_NO_G3523 = 1;
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(sv)); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    const SI = () => { const D = document.querySelector('[data-cpm="intervista231"]'); if (!D) return false; if (!window.__C41) window.__C41 = performance.now(); const cv = [...D.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().height > 120), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); };
    const giro = () => { if (!window.__V41 && SI() && (window.__CPM_SALA1187 || {}).pronta && window.__CPM_SALA1187.fot > 2) { window.__V41 = performance.now(); window.__O41 = window.__CPM_SALA1187.t; } requestAnimationFrame(giro); }; requestAnimationFrame(giro); }, [sv, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
  for (let a = 0; a < 16; a++) { if (await page.evaluate(() => typeof window.__CPM_PHASE === 'function')) break; await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); if (C.playMatch() === true) return; C.step(); }); await sleep(900); }
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 3523, policy: 'seeded', tickMs: 150 }));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing' && window.__CPM_CLOCK && window.__CPM_CLOCK() >= 2, null, { timeout: 100000, polling: 100 });
  await page.evaluate(() => { try { window.__CPM_AUTOPLAY(false); } catch (e) {} });
  const fine = await page.evaluate(() => window.__CPM_CONTINUA215()); await page.waitForFunction(() => window.__CPM_PHASE() === 'ended', null, { timeout: 30000 });
  await page.evaluate(() => { window.__F41 = performance.now(); }); const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  console.log('  dati', l, 'chiusa', fine); return { ctx, page, err };
}
async function intervista() {
  const { ctx, page, err } = await fischio('I'); await sleep(LEGGE); if (FOTO) await page.screenshot({ path: `${FOTO}/sala-I-fischio-${ROSSO ? 'rosso' : 'verde'}.png` });
  for (let k = 0; k < 60 && !(await page.evaluate(() => !!window.__C41)); k++) { await page.evaluate(() => { const t = document.querySelector('[data-cpm="post-continua-v2"],[data-cpm="avanti200"]'); if (t) return t.click(); if (window.__CPM_IVBLK231 === 'momento') { const d = [...document.querySelectorAll('[role="dialog"]')].filter(q => q.offsetWidth).pop() || document.body, z = [...d.querySelectorAll('button')].filter(q => !q.disabled && q.offsetWidth).pop(); if (z) return z.click(); }/* un momento di carriera puo' uscire a caso davanti all'intervista: si risponde */ const x = [...document.querySelectorAll('button')].filter(q => q.offsetParent && /^(Continua|Chiudi|Prosegui|Avanti|OK|Ho capito)/i.test((q.textContent || '').trim())).pop(); if (x && !document.querySelector('[data-cpm="intervista231"]')) x.click(); }); await sleep(700); }
  await page.waitForFunction(() => window.__V41, null, { timeout: 40000, polling: 100 }).catch(() => {});
  const R = await page.evaluate(() => { const W = (window.__CPM_W3441 || {}).sala || null, S = window.__CPM_SALA1187 || {}; return { s: window.__V41 ? (window.__V41 - window.__C41) / 1000 : 99, t: window.__O41, letto: (window.__C41 - window.__F41) / 1000, W, mx: Math.max(0, ...window.__L41.filter(x => x[0] >= window.__F41 + 500 && x[0] < window.__C41 - 1500).map(x => x[1])), casa: S.casa1360, corpi: S.corpi, errore: S.errore, blocco: window.__CPM_IVBLK231 }; });
  console.log('  dati I', JSON.stringify(R)); if (FOTO) { await sleep(600); await page.screenshot({ path: `${FOTO}/sala-I-${ROSSO ? 'rosso' : 'verde'}.png` }); }
  ok('I tempo', R.s <= TETTO, `dall'intervista che compare alla sala ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  ok('I stanza', !!R.casa && /Salernum/.test(R.casa.casa) && /Salernum/.test(R.casa.eroe) && !!R.casa.comp && R.corpi === 1 && !R.errore, JSON.stringify([R.casa, R.corpi, R.errore]));
  if (!ROSSO) { ok('I fermi', !!R.W && R.mx <= MASSIMO, `il fischio finale fermo al massimo ${R.mx} ms (tetto ${MASSIMO})`); ok('I inizio', R.t != null && R.t < 1.5, `comincia dall'inizio (orologio ${R.t} s)`); }
  for (let k = 0; k < 14 && await page.evaluate(() => !!document.querySelector('[data-cpm="intervista231"]')); k++) { await page.evaluate(() => { const D = document.querySelector('[data-cpm="intervista231"]'), q = D && (D.querySelector('[data-cpm="risposta24"]') || [...D.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth).pop()); if (q) q.click(); }); await sleep(900); }
  await page.waitForFunction(() => !document.querySelector('[data-pronta3441],[data-cpm-scena="intervista1187"]'), null, { timeout: 12000 }).catch(() => {});
  const D = await page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, sala: document.querySelectorAll('[data-cpm-scena="intervista1187"]').length })); ok('I chiusa', !D.el && !D.sala, `dopo l'intervista ${JSON.stringify(D)}`); if (err.length) ok('I errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
async function niente() {
  const { ctx, page, err } = await fischio('N', true); await sleep(6000); const A = await page.evaluate(() => ({ sala: !!(window.__CPM_W3441 || {}).sala, el: document.querySelectorAll('[data-pronta3441]').length }));
  for (let k = 0; k < 20 && !(await page.evaluate(() => !!window.__CPM_IV183)); k++) { await page.evaluate(() => { const t = document.querySelector('[data-cpm="post-continua-v2"],[data-cpm="avanti200"]'); if (t) t.click(); }); await sleep(600); }
  const iv = await page.evaluate(() => window.__CPM_IV183 || null); ok('N partita', !!iv && iv.si === false, 'partita senza intervista: ' + JSON.stringify(iv)); ok('N niente', !A.sala && !A.el, 'nessuna stanza preparata ' + JSON.stringify(A)); if (err.length) ok('N errori', false, err.join(' | ')); await ctx.close();
}
try { for (const [k, f] of [['I', intervista], ['N', niente]]) if (!SOLO || SOLO === k) await f();
  if (ROSSO) { ec = ko.join() === 'I tempo' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso I tempo, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il giro 3523 si aspetta a intervista aperta'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? 'FAIL [verde] ' + ko.join() : "PASS [verde] sala pronta quando arriva l'intervista"); } } catch (e) { console.log('FAIL', String(e && e.message).slice(0, 300)); } finally { await b.close(); srv.close(); process.exit(ec); }
