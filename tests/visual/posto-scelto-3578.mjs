#!/usr/bin/env node
/* [giro 3578 · PO-3805] GUARDIANO — LA SCENA TOCCATA NON PERDE IL POSTO.
   DA DOVE VIENE. «Il giorno più bello» toccato nell'attimo in cui il ritiro cominciava a prepararsi da solo: il matrimonio, pronto, tornava in fila e si apriva dopo 25-30 s (3 volte su 40 col banco carico).
   COME MISURA: carriera vera, matrimonio pronto dietro la Home. Un'altra scena finta e' gia' pronta, si tocca il bottone e 30 ms dopo una terza chiede il posto: l'incrocio che in gioco capita per caso.
     A · il matrimonio si apre entro 12 s   B · la terza scena resta in fila finche' il matrimonio non e' aperto
   Uso: npm run posto-scelto-3578 · CPM_ROSSO=1 (__CPM_NO_G3578) deve fallire A e B. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = 12, ko = new Set();
const ok = (l, c, m) => { if (!c) ko.add(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
/* la stessa carriera di pronta-3437: settimana 1, la stagione dopo quella in cui ci si e' messi in coppia */
const v = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8')), p = v.player || v, sn = p.season || 1;
p.life = { ...(p.life || {}), stage: 'coppia', name: 'Giulia', since: { s: sn, w: 1 } }; p.week = 1; p.season = sn + 1; p.calendar = (p.calendar || []).map(m => ({ ...m, played: false, result: null })); delete p.playedMd;
p.standings = (p.standings || []).map(r => { const o = { ...r }; for (const k of ['played', 'pts', 'gf', 'ga', 'gd', 'w', 'd', 'l', 'won', 'drawn', 'lost', 'wins', 'draws', 'losses']) if (typeof o[k] === 'number') o[k] = 0; return o; }); p.matchHistory = (p.matchHistory || []).filter(h => (h.season || 1) !== sn + 1);
const srv = await startServer(), b = await launchBrowser(), err = [];
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SCENE2569: 1 }, r ? { __CPM_NO_G3578: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [JSON.stringify(v), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.viva3438, null, { timeout: 60000 }); await sleep(2000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  await page.evaluate(() => { if ([...document.querySelectorAll('button')].some(x => /Il giorno più bello/.test(x.textContent))) return; const h = [...document.querySelectorAll('button,summary,[role=button],div')].filter(d => /Vita privata/.test(d.textContent || '') && (d.textContent || '').length < 60).pop(); if (h) h.click(); });
  const pr = await page.waitForFunction(() => statoScelta3437() === 'pronta' && [...document.querySelectorAll('button')].some(x => /Il giorno più bello/.test(x.textContent)), null, { timeout: 60000, polling: 100 }).then(() => true).catch(() => false);
  if (!pr) throw new Error('non giudicato: il matrimonio non arriva mai pronto dietro la Home');
  const B = await page.evaluate(async () => { const K = n => React.createElement('CANVAS', { 'data-prova3578': n }); /* pullman, ritiro e intervista possono essere gia' a meta': si tolgono, o la prima scena finta andrebbe in fila */ for (const q of [..._PR3441.keys()]) if (q !== 'scelta') buttaScena3441(q); _CODA3559.clear(); preparaScena3441('prova1', K(1), 'x'); const finta = _PR3441.has('prova1'); if (window.__CPM_W3441.prova1) window.__CPM_W3441.prova1.pronta = 1;
    /* la scena finta non deve aver tolto il posto da sola */ const prima = statoScelta3437(); window.__T76 = performance.now(); [...document.querySelectorAll('button')].find(x => /Il giorno più bello/.test(x.textContent)).click();
    await new Promise(r => setTimeout(r, 30)); preparaScena3441('prova2', K(2), 'x'); return { prima, finta, dopo: _PR3441.has('scelta') || !!document.querySelector('[data-cpm="scelta2569"]'), fila: _CODA3559.has('prova2') }; });
  if (!B.finta || B.prima !== 'pronta') throw new Error('non giudicato: il matrimonio non era pronto al tocco'); ok('B', B.dopo && B.fila, `posto del matrimonio tenuto ${B.dopo}, terza scena in fila ${B.fila}`);
  const s = await page.waitForFunction(() => { const c = [...document.querySelectorAll('[data-cpm="scelta2569"]')].find(e => !e.closest('[data-pronta3441="attesa"]')); if (!c) return 0; const veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].some(e => !e.closest('[data-pronta3441="attesa"]') && getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5);
    return !veli && [...document.querySelectorAll('canvas')].some(k => k.width > 50 && !k.closest('[data-pronta3441="attesa"]') && k.getBoundingClientRect().height > 250) ? performance.now() - window.__T76 : 0; }, null, { timeout: 45000, polling: 100 }).then(h => h.jsonValue()).catch(() => null);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/3578-${ROSSO ? 'rosso' : 'verde'}.png` });
  ok('A', s != null && s / 1000 <= TETTO, s == null ? 'matrimonio: dopo 45 s la scena non si e\' aperta' : `matrimonio visibile ${(s / 1000).toFixed(2)} s dopo il tocco (tetto ${TETTO})`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
} catch (e) { ko.add('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
const K = [...ko].sort().join(), buono = ROSSO ? K === 'A,B' : !K; console.log(ROSSO ? (buono ? 'PASS [rosso] senza il giro la scena toccata perde il posto' : `FAIL [rosso] attesi A,B, falliti: ${K || 'nessuno'}`) : (buono ? 'PASS [verde] la scena toccata tiene il posto' : `FAIL [verde] ${K}`));
await b.close(); srv.close(); process.exit(buono ? 0 : 1);
