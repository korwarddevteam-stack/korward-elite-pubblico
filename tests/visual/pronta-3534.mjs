#!/usr/bin/env node
/* [giro 3534 · PO-3761, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] LA RIUNIONE DEL BIG MATCH SI APRE DA SOLA QUANDO E' PRONTA.
   Nella settimana del big match il mister ti assegna un compito e la riunione compare da sola sulla Home: si apriva subito, con dieci secondi d'attesa davanti. Ora si prepara dietro la Home.
   Carriera vera (come pronta-3504), compito assegnato dal banco, processore CPU volte piu' lento:
     A · quando la riunione compare, la sala si vede entro TETTO secondi, nove persone, col suo riquadro
     B · fino ad allora la Home e' libera (si tocca, nessun puntino) e l'attesa non supera MASSIMA secondi
     C · «Salta»: il compito risulta letto e la riunione non torna
     D · chi tocca «Gioca» prima che si apra da sola trova la riunione col compito, una volta sola
   Uso: npm run pronta-3534 · CPM_ROSSO=1 (__CPM_NO_G3534) deve bocciare A. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1.5), MASSIMA = +(process.env.CPM_MASSIMA || 47), FOTO = process.env.CPM_FOTO || '';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))); { const pl = save.player || save, A = { ars: 66, new: 64 }; for (const t of pl.standings || []) if (A[t.id] != null) { t.pts = A[t.id]; t.gd = Math.max(t.gd, 30); } }
const ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function apri() {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_R2789: 1, __CPM_BC876: 1, __CPM_ATT3534: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3534: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    /* a ogni fotogramma: quando compare la riunione, quando si vede la sala, e se prima la Home era coperta o coi puntini */
    const d = '[data-pronta3441="attesa"]', T = window.__T35 = { casa: 0, c: 0, v: 0, puntini: 0, coperta: 0, n: 0 }, g = () => { requestAnimationFrame(g); if (T.v) return; const e = document.querySelector('[data-cpm="riunione2789"]'), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const q = getComputedStyle(x); return !x.closest(d) && q.display !== 'none' && q.visibility !== 'hidden' && +q.opacity > .5; });
      if (!e) { if (!T.c && T.casa) { T.n++; if (att) T.puntini++; const p = document.elementFromPoint(190, 380); if (p && p.closest('[data-pronta3441]')) T.coperta++; } return; } if (!T.c) T.c = performance.now(); const c = e.querySelector('canvas'), S = window.__CPM_S2576; if (c && !att && S && S.pronta && !/brightness\(0\)/.test(c.style.filter || '')) { T.v = performance.now(); const r = c.getBoundingClientRect(); T.tela = [Math.round(r.width), Math.round(r.height)]; T.corpi = S.corpi; T.err = S.err || null; } }; requestAnimationFrame(g); }, [JSON.stringify(save), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500); const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await page.evaluate(() => { window.__T35.casa = performance.now(); }); await sleep(1200); await page.evaluate(() => window.__CPM_CAREER.dismiss());
  return { ctx, page, err }; }
const compito = p => p.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return s.compito876 ? { visto: !!s.compito876.visto, breve: s.compito876.breve } : null; });
const chiudi = async p => { for (let k = 0; k < 7 && await p.$('[data-cpm="riunione2789"]'); k++) { await p.locator('[data-cpm="riunione2789-avanti"]').first().click({ timeout: 8000 }).catch(() => {}); await sleep(500); } };
try {
  { const { ctx, page, err } = await apri(); if (FOTO) await page.screenshot({ path: `${FOTO}/home.png` }); const c0 = await compito(page);
    await page.waitForFunction(() => window.__T35.v, null, { timeout: 120000, polling: 100 }); const T = await page.evaluate(() => window.__T35); if (FOTO) await page.screenshot({ path: `${FOTO}/sala.png` });
    ok('A', T.v - T.c <= TETTO * 1000 && T.corpi === 9 && !T.err && T.tela[0] === 384, `dalla comparsa alla sala ${((T.v - T.c) / 1000).toFixed(2)} s (tetto ${TETTO}), corpi ${T.corpi}, tela ${T.tela} ${T.err || ''}`);
    if (!ROSSO) ok('B', !!c0 && !c0.visto && T.n > 5 && !T.puntini && !T.coperta && T.c - T.casa > 1000 && T.c - T.casa <= MASSIMA * 1000, `si apre ${((T.c - T.casa) / 1000).toFixed(1)} s dopo l'arrivo nella Home (al massimo ${MASSIMA}), fotogrammi ${T.n}, puntini ${T.puntini}, Home coperta ${T.coperta}`);
    await chiudi(page); await sleep(3000); const c1 = await compito(page), resta = await page.evaluate(() => document.querySelectorAll('[data-cpm="riunione2789"],[data-cpm="bordocampo876"]').length);
    ok('C', c1 && c1.visto && !resta, `compito ${JSON.stringify(c1)}, finestre rimaste ${resta}`); if (err.length) ok('errori', false, err.slice(0, 3).join(' | ')); await ctx.close(); }
  if (!ROSSO) { const { ctx, page, err } = await apri(); const prima = await page.evaluate(() => !!document.querySelector('[data-cpm="riunione2789"]')); await page.evaluate(() => window.__CPM_CAREER.playMatch(true)); await page.waitForSelector('[data-cpm="riunione2789"]', { timeout: 30000 }); await sleep(1500);
    let testo = ''; for (let k = 0; k < 7 && await page.$('[data-cpm="riunione2789"]'); k++) { testo += await page.evaluate(() => (document.querySelector('[data-cpm="riunione2789"]') || {}).innerText || ''); await page.locator('[data-cpm="riunione2789-avanti"]').first().click({ timeout: 8000 }).catch(() => {}); await sleep(600); }
    await sleep(3000); const c = await compito(page), resta = await page.evaluate(() => document.querySelectorAll('[data-cpm="riunione2789"],[data-cpm="bordocampo876"]').length); if (FOTO) await page.screenshot({ path: `${FOTO}/poi.png` });
    ok('D', !prima && c && c.visto && testo.toLowerCase().includes(String(c.breve).toLowerCase()) && !resta, `aperta da «Gioca» (prima ${prima}), compito mostrato ${testo.toLowerCase().includes(String(c && c.breve).toLowerCase())}, ${JSON.stringify(c)}, finestre rimaste ${resta}`); if (err.length) ok('errori', false, err.slice(0, 3).join(' | ')); await ctx.close(); }
  if (ROSSO) { ec = ko.join() === 'A' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso A, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3534 la riunione si apre prima di essere pronta'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] la riunione del big match si apre da sola quando e\' pronta'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
