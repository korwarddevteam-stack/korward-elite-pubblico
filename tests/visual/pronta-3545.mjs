#!/usr/bin/env node
/* [giro 3545 · PO-3772, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] CAMPIONE SENZA PODIO: LA PARATA E' PRONTA AL TOCCO.
   Chi vince il campionato ma non e' sul podio di nessun premio salta il gala e va dritto alla parata, che si montava solo allora.
   COME MISURA: carriera vera (fixtures/save-1533-fine-st3.json portata prima in classifica, a campionato finito, con due gol), Home per HOME secondi, tocco vero su «Chiudi la stagione».
     A · dal tocco alla parata visibile, senza velo, al massimo TETTO secondi
     B · nella Home la copia in attesa non si vede e non si tocca
     C · ci sono tutti e nessun volto riconoscibile e' provvisorio
     D · dopo «Continua» non resta nessuna copia ne' tela
     E · col podio (stessa carriera, tanti gol) nella Home si prepara il gala, non la parata
     F · [giro 3546 · PO-3773] la carrozzeria ha la tinta giusta anche se la scena e' nata dietro la schermata (prima il colore si convertiva due volte: blu quasi nero)
     Caso «podio» [giro 3547 · PO-3774]: npm run pronta-3547 (CPM_CASO=podio), chi salta il gala appena lo vede. Rosso __CPM_NO_G3547
     Caso «salta» [giro 3625 · PO-3852]: npm run pronta-3625, a stagione finita la serata dei premi e' pronta entro PRONTA secondi di Home (A) e la parata, sotto i 6 GB, parte mentre la si
       guarda (P, prima di GALA secondi). Il tempo di chi salta tutto di corsa si stampa e non si giudica: la parata chiede ~9 s. Rosso __CPM_NO_G3625 deve fallire A e P.
   Uso: npm run pronta-3545 · CPM_ROSSO=colore (__CPM_NO_G3546) deve fallire F · CPM_ROSSO=1 (__CPM_NO_G3545) deve fallire A e B. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', TINTA = process.env.CPM_ROSSO === 'colore', CPU = +(process.env.CPM_CPU || 2), HOME = +(process.env.CPM_HOME || 35), TETTO = +(process.env.CPM_TETTO || 2.5), FOTO = process.env.CPM_FOTO || '', SALTA = process.env.CPM_CASO === 'salta', PODIO = SALTA || process.env.CPM_CASO === 'podio', GALA = +(process.env.CPM_GALA || 2.5), PRONTA = 5;
const srv = await startServer(), b = await launchBrowser(), ko = []; const G0 = {}; let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const carriera = gol => { const S = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url))), p = S.player || S, io = p.club.id;
  p.standings = (p.standings || []).map(r => r.id === io ? { ...r, pts: 99, gd: 80 } : { ...r, pts: Math.min(r.pts || 0, 60) });
  p.goals = gol; const tanti = gol > 9; p.assists = tanti ? 25 : 1; (p.matchHistory || []).forEach((m, i) => { m.goals = tanti ? 2 : i ? 0 : gol; m.assists = tanti ? 1 : 0; }); return S; };
const apri = async (save, err) => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, t, sa]) => { Object.assign(window, { __CPM_G2794: true, __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? (sa ? { __CPM_NO_G3625: 1 } : { __CPM_NO_G3545: 1, __CPM_NO_G3547: 1 }) : {}, sa ? { __CPM_NO_G3547: 1 } : {}, t ? { __CPM_NO_G3546: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [JSON.stringify(save), ROSSO, TINTA, SALTA]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 });
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.dismiss, null, { timeout: 45000 }).catch(async e => { console.log('  AVVIO', err.join(' | '), await page.evaluate(() => document.body.innerText.slice(0, 200))); throw e; }); await sleep(2500);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page }; };
const chiavi = pg => pg.evaluate(() => { window.__CPM_CAREER.dismiss(); return [..._PR3441].map(([k]) => k); });
try {
  const err = [], { ctx, page } = await apri(carriera(PODIO ? 45 : 2), err);
  const casa = await page.evaluate(() => { const p = window.__CPM_CAREER.get(); return { w: p.player ? p.player.week : p.week, scr: p.screen }; });
  let K = []; const t0 = Date.now(), h0 = await page.evaluate(() => performance.now()); let ms = null; while (Date.now() - t0 < HOME * 1000) { await sleep(1000); K = await chiavi(page); const W = await page.evaluate(() => window.__CPM_W3441 && window.__CPM_W3441.parata); if (SALTA && await page.evaluate(() => !!((window.__CPM_W3441 || {}).gala || {}).pronta)) break; if (W && W.pronta) { ms = W.pronta - W.t0; break; } }
  const dietro = await page.evaluate(() => { const e = document.querySelector('[data-pronta3441="attesa"]'), c = e && getComputedStyle(e), t = document.elementFromPoint(190, 400); return { c: !!e, op: c ? +c.opacity : null, pe: c ? c.pointerEvents : null, sopra: !!(e && t && e.contains(t)) }; });
  console.log('  home', JSON.stringify({ MB: await page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1048576)), casa, K, attesa: ((Date.now() - t0) / 1000).toFixed(1), montaggio: ms && (ms / 1000).toFixed(1) }));
  if (process.env.CPM_DATI) console.log(await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot ? window.__CPM_CAREER.snapshot() : null; return JSON.stringify(premi2992(generateSeasonAwards(p, ordinaClassifica259(p.standings, () => 0)))); }).catch(e => String(e).slice(0, 200)));
  if (FOTO) await page.screenshot({ path: `${FOTO}/home.png` });
  await page.evaluate(() => { window.__V45 = window.__C45 = null; addEventListener('click', e => { const q = e.target.closest('button,[role=button]'); if (!q || window.__V45) return; window.__C45 = performance.now(); const g = () => { if (window.__V45) return; const cv = [...document.querySelectorAll('canvas')].filter(c => c.width > 50 && !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]'));
    if (/CAMPIONI/.test(document.body.innerText) && !document.querySelector('[data-cpm="salta-gala"]') && cv.length && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || ''))) { window.__V45 = performance.now(); return; } requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
  const chiudi = page.locator('button,[role=button]').filter({ hasText: /Chiudi la stagione/ }).first(); await chiudi.click({ timeout: 20000 });
  for (let i = 0; i < 6; i++) { await sleep(400); if (await page.evaluate(() => window.__CPM_CAREER.get().screen === 'seasonEnd' || !!window.__V45 || !!document.querySelector('[data-cpm="salta-gala"]'))) break; const q = page.locator('[role=dialog] button').filter({ hasText: /Conferma|Chiudi la stagione|Avanza|Vai/ }).last(); if (await q.isVisible().catch(() => false)) await q.click({ timeout: 5000 }).catch(() => {}); }
  if (PODIO) { /* il gala salta appena si vede; sul banco dopo resta l'elenco dei premi: conta l'ultimo tocco */
    const sg = page.locator('[data-cpm="salta-gala"]').first(); if (SALTA) { await sg.waitFor({ state: 'visible', timeout: 30000 }); await sleep(GALA * 1000); G0.par = await page.evaluate(() => _PR3441.has('parata')); G0.gala = await page.evaluate(h => ((window.__CPM_W3441.gala || {}).pronta - h) / 1000, h0); }
    await sg.click({ timeout: 30000 }); await sleep(1200); const bil = page.locator('button').filter({ hasText: /Vai al bilancio della stagione/ }).first(); if (await bil.isVisible().catch(() => false)) await bil.click({ timeout: 20000 }); }
  await page.waitForFunction(() => window.__V45, null, { timeout: 90000, polling: 200 }).catch(async e => { console.log('  STATO', await page.evaluate(() => JSON.stringify({ s: window.__CPM_CAREER.get().screen, t: document.body.innerText.slice(0, 300) }))); if (FOTO) await page.screenshot({ path: `${FOTO}/blocco.png` }); throw e; });
  const R = await page.evaluate(() => { const P = window.__CPM_PARATA; let s = P && P.bus; while (s && s.parent) s = s.parent; let corpi = 0, teste = 0; if (s) s.traverse(o => { if (o.isSkinnedMesh && o.visible) corpi++; }); if (P && P.bus) P.bus.traverse(o => { const U = o.userData && (o.userData.testa470 || o.userData.testa467); if (U) teste++; }); return { ms: window.__V45 - window.__C45, corpi, teste, arr: (window.__CPM_G3035 || {}).mancano | 0 }; });
  if (FOTO) await page.screenshot({ path: `${FOTO}/parata.png` });
  if (SALTA) { ok('A', G0.gala <= PRONTA, `serata pronta ${G0.gala.toFixed(1)} s dopo l'inizio della misura in Home (tetto ${PRONTA})`); ok('P', G0.par, `parata in preparazione dopo ${GALA} s di serata: ${G0.par}`); console.log(`  (non giudicato) saltando di corsa la parata si vede dopo ${(R.ms / 1000).toFixed(1)} s`); } else ok('A', R.ms <= TETTO * 1000, `dal tocco alla parata ${(R.ms / 1000).toFixed(2)} s (tetto ${TETTO})`);
  if (!SALTA) ok('B', K.includes('parata') && dietro.c && dietro.op < 0.01 && dietro.pe === 'none' && !dietro.sopra, `nella Home in attesa: ${K.join() || 'niente'} ${JSON.stringify(dietro)}`);
  ok('C', R.corpi > 100 && R.teste >= 15 && !R.arr, `maglie ${R.corpi}, uomini sul pullman ${R.teste}, volti riconoscibili in arrivo ${R.arr}`);
  const F = await page.evaluate(() => { let v = null, h = null; window.__CPM_PARATA.bus.traverse(m => { const u = m.material && m.material.userData; if (u && u.scocca2450) { h = u.scocca2450; v = m.material.color.getHexString(); } }); const c = new THREE.Color(h || '#000000'); _maglia1615(c, _LSC2450, null); return { v, atteso: c.getHexString() }; });
  ok('F', !!F.v && F.v === F.atteso, `tinta della carrozzeria ${F.v}, giusta ${F.atteso}`);
  await page.locator('button').filter({ hasText: /^Continua/ }).first().click({ timeout: 20000 }); await sleep(2500);
  const D = await page.evaluate(() => ({ parata: _PR3441.has('parata'), tele: [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300).length }));
  ok('D', !D.parata && D.tele === 0, `dopo Continua ${JSON.stringify(D)}`); await ctx.close();
  if (!ROSSO && !TINTA && !PODIO) { const { page: p2 } = await apri(carriera(45), err); let k = []; for (let i = 0; i < 20 && !k.length; i++) { await sleep(1000); k = await chiavi(p2); } ok('E', k.includes('gala') && !k.includes('parata'), `col podio, in attesa: ${k.join() || 'niente'}`); }
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
  if (TINTA) { ec = ko.join() === 'F' ? 0 : 1; console.log(ec ? `FAIL [rosso colore] atteso F, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso colore] senza il 3546 il pullman pronto in anticipo e\' quasi nero'); }
  else if (ROSSO) { ec = ko.join() === (SALTA ? 'A,P' : 'A,B') ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso A,${SALTA ? 'P' : 'B'}, falliti: ${ko.join() || 'nessuno'}` : SALTA ? 'PASS [rosso] senza il 3625 la serata aspetta altri 3 s' : 'PASS [rosso] senza il 3545 la parata si prepara solo al tocco'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : SALTA ? 'PASS [verde] la serata dei premi e\' pronta appena arrivi in Home a stagione finita' : 'PASS [verde] campione ' + (PODIO ? 'col podio che salta subito il gala' : 'senza podio') + ': la parata e\' pronta quando si apre'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
