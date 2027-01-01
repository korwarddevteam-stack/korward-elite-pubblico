#!/usr/bin/env node
/* [giro 3576 · PO-3803, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] UNA SCENA PRONTA DIETRO LA HOME NON BLOCCA QUELLA CHE HAI SCELTO.
   Difetto della 798: col pullman del ritiro gia' pronto dietro la Home, «Il giorno più bello» non apriva niente e dopo 40 s la scena si perdeva.
   COME MISURA, carriera vera (inizio stagione, scelta delle nozze in Home), 384x758, processore CPU volte piu' lento:
     A · col pullman pronto dietro, dal tocco alla scena del matrimonio visibile al massimo TETTO secondi
     B · mentre il pullman aspetta dietro nessuna scena risulta «davanti» («Vai al prossimo momento» non si ferma, gli avvisi passano)
     C · una scena scartata resta «in attesa» finche' non e' smontata: non fa un disegno intero mentre se ne apre un'altra
   Uso: npm run scena-davanti-3576 · CPM_ROSSO=1 (__CPM_NO_G3576) deve fallire A, B e C. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = 12, ko = new Set();
const ok = (l, c, m) => { if (!c) ko.add(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
/* la stessa carriera di pronta-3437: settimana 1, la stagione dopo quella in cui ci si e' messi in coppia */
const v = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8')), p = v.player || v, sn = p.season || 1;
p.life = { ...(p.life || {}), stage: 'coppia', name: 'Giulia', since: { s: sn, w: 1 } }; p.week = 1; p.season = sn + 1; p.calendar = (p.calendar || []).map(m => ({ ...m, played: false, result: null })); delete p.playedMd;
p.standings = (p.standings || []).map(r => { const o = { ...r }; for (const k of ['played', 'pts', 'gf', 'ga', 'gd', 'w', 'd', 'l', 'won', 'drawn', 'lost', 'wins', 'draws', 'losses']) if (typeof o[k] === 'number') o[k] = 0; return o; }); p.matchHistory = (p.matchHistory || []).filter(h => (h.season || 1) !== sn + 1);
const srv = await startServer(), b = await launchBrowser(), err = [];
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SCENE2569: 1 }, r ? { __CPM_NO_G3576: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [JSON.stringify(v), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.viva3438, null, { timeout: 60000 });
  /* C: prova diretta della macchina delle scene in attesa, con una chiave sua. [giro 3657] subito: ora le scene vere cominciano dopo 1,2 s di Home, e la prova restava in fila dietro di loro */
  const C = await page.evaluate(async () => { const el = () => [...document.querySelectorAll('canvas')].find(c => c.dataset.prova3576); preparaScena3441('prova3576', React.createElement('CANVAS', { 'data-prova3576': 1 }), 'x'); let c = null; for (let i = 0; i < 700 && !(c = el()); i++) await new Promise(r => setTimeout(r, 100));
    if (!c) return { montata: false }; const prima = _attesa3441(c); buttaScena3441('prova3576'); const mentre = _attesa3441(c); await new Promise(r => setTimeout(r, 300)); return { montata: true, prima, mentre, via: !c.isConnected }; });
  ok('C', C.montata && C.prima && C.mentre && C.via, `scena scartata: in attesa prima ${C.prima}, mentre si smonta ${C.mentre}, poi tolta ${C.via}`);
  await sleep(2000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  await page.evaluate(() => { if ([...document.querySelectorAll('button')].some(x => /Il giorno più bello/.test(x.textContent))) return; const h = [...document.querySelectorAll('button,summary,[role=button],div')].filter(d => /Vita privata/.test(d.textContent || '') && (d.textContent || '').length < 60).pop(); if (h) h.click(); });
  /* il pullman pronto dietro */
  const pullman = await page.waitForFunction(() => { const W = window.__CPM_W3441 && window.__CPM_W3441.partenza; return W && W.pronta && document.querySelector('[data-pronta3441="attesa"] [data-cpm="pullman1020"]'); }, null, { timeout: 90000, polling: 300 }).then(() => true).catch(() => false);
  if (!pullman) throw new Error('non giudicato: il pullman non arriva mai pronto dietro la Home');
  const B = await page.evaluate(() => ({ viva: window.__CPM_CAREER.viva3438(), davanti: typeof davanti3576 === 'function' ? davanti3576('[data-cpm="pullman1020"]') : null })); ok('B', !B.davanti && !B.viva, `pullman dietro la Home: risulta davanti ${B.davanti}, corsa in pausa ${B.viva}`);
  const t = page.locator('button').filter({ hasText: /Il giorno più bello/ }).first();
  /* il riquadro si apre appena entrati, come fa pronta-3437 */
  await t.waitFor({ timeout: 15000 }); await t.scrollIntoViewIfNeeded(); await page.evaluate(() => addEventListener('click', () => { window.__T76 = performance.now(); }, { capture: true, once: true })); await t.click({ timeout: 20000 });
  const s = await page.waitForFunction(() => { const c = [...document.querySelectorAll('[data-cpm="scelta2569"]')].find(e => !e.closest('[data-pronta3441="attesa"]')); if (!c) return 0; const veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].some(e => !e.closest('[data-pronta3441="attesa"]') && getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5);
    return !veli && [...document.querySelectorAll('canvas')].some(k => k.width > 50 && !k.closest('[data-pronta3441="attesa"]') && k.getBoundingClientRect().height > 250) ? performance.now() - window.__T76 : 0; }, null, { timeout: 45000, polling: 100 }).then(h => h.jsonValue()).catch(() => null);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/3576-${ROSSO ? 'rosso' : 'verde'}.png` });
  ok('A', s != null && s / 1000 <= TETTO, s == null ? 'matrimonio: dopo 45 s la scena non si e\' aperta' : `matrimonio visibile ${(s / 1000).toFixed(2)} s dopo il tocco (tetto ${TETTO})`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
} catch (e) { ko.add('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
const K = [...ko].sort().join(), buono = ROSSO ? K === 'A,B,C' : !K; console.log(ROSSO ? (buono ? 'PASS [rosso] senza il giro la scena scelta si perde' : `FAIL [rosso] attesi A,B,C, falliti: ${K || 'nessuno'}`) : (buono ? 'PASS [verde] la scena scelta si apre anche con un\'altra pronta dietro' : `FAIL [verde] ${K}`));
await b.close(); srv.close(); process.exit(buono ? 0 : 1);
