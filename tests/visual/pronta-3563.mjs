#!/usr/bin/env node
/* [giro 3563 · PO-3790, Antonio 28/12 «Spingi tutta la notte!»] AL TRASFERIMENTO LA SCENA DELLA SCELTA SI PREPARA UNA VOLTA SOLA, COL CLUB NUOVO.
   Si rientra con un'offerta e una scelta della settimana in attesa, si accetta, si passano firma e visite, si guarda l'arrivo e si va alla Home. Processore CPU volte più lento:
     A · fra il trasferimento e la fine delle visite la scelta non si monta (rubava il posto alle visite)
     B · dopo l'arrivo la scena della scelta si apre dalla copia pronta, entro TETTO secondi
     C · nessun errore
   Uso: npm run pronta-3563 · CPM_ROSSO=1 (__CPM_NO_G3563) deve bocciare B. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1);
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1, passo = 'apertura'; const srv = await startServer(), b = await launchBrowser(); let pg;
try { pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(); const pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_SCENE2569: 1, __CPM_FIRMA1019: 1, __CPM_INFERMERIA1018: 1, __CPM_G1253: 1, __CPM_POP224: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3563: 1 } : {}); if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } }, [JSON.parse(fs.readFileSync(new URL('./fixtures/save-1537-offerta.json', import.meta.url))), ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const tasto = async (re, ms = 60000) => { const l = pg.locator('button').filter({ hasText: re }).last(); await l.waitFor({ state: 'visible', timeout: ms }); return l; };
  await (await tasto(/Continua/i, 90000)).tap(); const acc = await tasto(/^\s*accetta\b/i);
  await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await pg.evaluate(() => { const d = '[data-pronta3441="attesa"]', R = window.__R63 = { sotto: 0, club: 0, scelta: 0, presa: null, viste: [] }, q = k => [...document.querySelectorAll(`[data-cpm=${k}]`)].find(x => !x.closest(d)); let prima = null, da = 0;
    const g = () => { requestAnimationFrame(g); const f = q('firma1019'), v = q('infermeria1018'), S = _PR3441.get('scelta'); if (f) R.club = 1; for (const k of ['firma1019', 'infermeria1018', 'arrivo2560', 'scelta2569']) if (q(k) && !R.viste.includes(k)) R.viste.push(k);
      if ((f || v) && S && !S.preso) { if (prima !== S) { prima = S; R.sotto++; } }
      const s = q('scelta2569'); if (s && R.presa === null) { R.presa = !!s.closest('[data-k3441]') || !!(S && S.preso); da = performance.now(); }
      if (s && !R.scelta) { const att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const c = getComputedStyle(x); return !x.closest(d) && c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .5; }), c = [...s.querySelectorAll('canvas')].find(x => x.getBoundingClientRect().width > 300); if (c && !att && !/brightness\(0\)/.test(c.style.filter || '')) R.scelta = performance.now() - da; } }; g(); });
  passo = 'attesa della scelta sulla Home'; await sleep(3000); const prima = await pg.evaluate(() => [_PR3441.has('scelta') || _CODA3559.has('scelta'), [..._PR3441.keys()].join()]);
  passo = 'firma'; await acc.tap(); const salta = async k => { await pg.waitForFunction(k => window.__R63.viste.includes(k), k, { timeout: 60000, polling: 100 }); };
  const aspetta = (f, a, ms) => pg.waitForFunction(f, a, { timeout: ms, polling: 200 }).then(() => 1, () => 0), viva = k => pg.evaluate(k => [...document.querySelectorAll(`[data-cpm=${k}]`)].some(x => !x.closest('[data-pronta3441="attesa"]')), k);
  const chiudi = async k => { for (let i = 0; i < 12 && await viva(k); i++) { await pg.evaluate(k => { const e = [...document.querySelectorAll(`[data-cpm=${k}]`)].find(x => !x.closest('[data-pronta3441="attesa"]')); const t = e && [...e.querySelectorAll('button')].find(x => /salta|continua|avanti|→|vai/i.test(x.textContent)); if (t) t.click(); else if (e) e.click(); }, k); await sleep(500); } };
  await salta('firma1019'); passo = 'firma aperta'; await aspetta(() => statoScelta3437('infermeria') === 'pronta', null, 30000); await chiudi('firma1019');
  passo = 'visite'; await salta('infermeria1018'); await aspetta(() => statoScelta3437('arrivoclub') === 'pronta', null, 30000); await chiudi('infermeria1018');
  passo = 'arrivo'; await salta('arrivo2560'); const pronta = await aspetta(() => statoScelta3437('scelta') === 'pronta', null, 25000); await chiudi('arrivo2560');
  passo = 'scelta'; for (let i = 0; i < 40 && !(await pg.evaluate(() => window.__R63.scelta)); i++) { await pg.evaluate(() => { if (window.__R63.presa !== null) return; const e = [...document.querySelectorAll('[role=dialog] button')].find(x => /→|continua|chiudi|ho capito/i.test(x.textContent)); if (e) e.click(); }); await sleep(600); }/* le finestre della storia si chiudono come fa il giocatore: la scena aspetta loro */ const R = await pg.evaluate(() => window.__R63);
  console.log(`  prima dell'accettazione: scelta in attesa ${prima[0]} (${prima[1]}); viste ${R.viste.join()}; pronta sotto l'arrivo ${pronta}`);
  ok('A', R.sotto === 0 && R.viste.length === 4, `scelte montate sotto firma o visite ${R.sotto}`); ok('B', R.presa && R.scelta > 0 && R.scelta <= TETTO * 1000, `dalla copia pronta ${R.presa}, visibile dopo ${(R.scelta / 1000).toFixed(2)} s (tetto ${TETTO})`); ok('C', !pe.length, `errori ${JSON.stringify(pe)}`);
  if (ROSSO) { ec = ko.includes('B') ? 0 : 1; console.log(`${ec ? 'FAIL' : 'PASS'} [rosso] senza il 3563 la scelta si apre fredda (caduti ${ko})`); } else { ec = ko.length ? 1 : 0; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} [verde] la scelta è pronta col club nuovo`); }
} catch (e) { console.log(`FAIL errore della sonda (${passo}): ` + String(e.message).slice(0, 200)); if (process.env.CPM_FOTO && pg) await pg.screenshot({ path: process.env.CPM_FOTO }).catch(() => {}); }
await b.close(); srv.close(); process.exit(ec);
