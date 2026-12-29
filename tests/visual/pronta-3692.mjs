#!/usr/bin/env node
/* [giro 3692 · PO-3919, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] UN GIRO FRA LE SCHEDE NON SMONTA LE SCENE PRONTE.
   Chi guardava la classifica o il club e poi toccava «Gioca» trovava la riunione tecnica ancora da montare. Carriera vera (save-190 col titolo aperto), schede toccate dalla barra vera.
     R · riunione pronta nella Home, Classifica, Club, di nuovo Home, «Gioca»: la sala e' la stessa di prima (un montaggio solo) e si vede entro il tetto
     I · lo stesso con l'intervista della settimana (zona mista)
     P · in partita non resta niente di preparato per la Home (le schede contano, la partita no)
   Uso: npm run pronta-3692 · CPM_ROSSO=1 (__CPM_NO_G3692) deve bocciare R e I · CPM_SOLO=R|I|P */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', SOLO = process.env.CPM_SOLO || 'RIP', CPU = +(process.env.CPM_CPU || 2), TETTO = 2, ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const srv = await startServer(), b = await launchBrowser(); let ec = 1;
async function caso(k) {
  const riun = k !== 'I', save = JSON.parse(fs.readFileSync(new URL(riun ? './fixtures/save-190-s12-ovr93.json' : './fixtures/carriera-2483.json', import.meta.url))), pl = save.player || save;
  if (riun) { const A = { ars: 66, new: 64 }; for (const t of pl.standings || []) if (A[t.id] != null) { t.pts = A[t.id]; t.gd = Math.max(t.gd, 30); } } else pl.weekLived = false;
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(([s, r, i]) => { Object.assign(window, { __CPM_GLB: true, __CPM_R2789: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3692: 1 } : {}, i ? { __CPM_SORTE3524: true } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [JSON.stringify(save), ROSSO, !riun]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await p.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1200); await p.evaluate(() => window.__CPM_CAREER.dismiss());
  if (CPU > 1) { const c = await ctx.newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
  const q = riun ? 'riunione' : 'zona', pr = await p.waitForFunction(q => { const w = (window.__CPM_W3441 || {})[q]; return w && w.pronta && _PR3441.has(q); }, q, { timeout: 75000, polling: 200 }).then(() => true).catch(() => false); if (!pr) throw new Error(q + ' mai pronta nella Home: ' + await p.evaluate(() => [..._PR3441.keys()].join() + ' ' + document.body.innerText.slice(0, 120)));
  await p.evaluate(q => { window.__EL = _PR3441.get(q).el; }, q);
  const fatte = await p.evaluate(async () => { const v = []; for (const t of ['standings', 'club', 'dashboard']) { window.__CPM_CAREER.goTab(t); await new Promise(r => setTimeout(r, 1300)); v.push(t); } return v; });
  const stesso = await p.evaluate(q => !!_PR3441.get(q) && _PR3441.get(q).el === window.__EL, q);
  if (k === 'I') { ok('I', stesso, `giro ${fatte}: la zona mista pronta ${stesso ? 'e\' rimasta' : 'e\' stata smontata'}`); }
  else {
    await p.evaluate(() => { window.__C = performance.now(); const g = () => { const d = '[data-pronta3441="attesa"]', e = document.querySelector('[data-cpm="riunione2789"]'), c = e && e.querySelector('canvas'), v = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => !x.closest(d) && getComputedStyle(x).display !== 'none' && getComputedStyle(x).visibility !== 'hidden' && +getComputedStyle(x).opacity > .5); if (c && !v && !/brightness\(0\)/.test(c.style.filter)) { window.__V = performance.now(); return; } requestAnimationFrame(g); }; requestAnimationFrame(g); });
    const premuto = await p.evaluate(() => { window.__CPM_CAREER.playMatch(true); return 'Gioca'; });
    await p.waitForFunction(() => window.__V, null, { timeout: 60000, polling: 60 }).catch(() => {}); const s = await p.evaluate(() => window.__V ? (window.__V - window.__C) / 1000 : 99);
    if (k === 'R') ok('R', stesso && s <= TETTO, `giro ${fatte}, «${premuto}»: sala in ${s.toFixed(2)} s (tetto ${TETTO}), ${stesso ? 'la stessa di prima' : 'smontata e rifatta'}`);
    else { for (let i = 0; i < 6 && await p.$('[data-cpm="riunione2789"]'); i++) { await p.locator('[data-cpm="riunione2789-avanti"]').first().click({ timeout: 8000 }).catch(() => {}); await sleep(400); } let f = false; for (let i = 0; i < 60 && !f; i++) { f = await p.evaluate(() => { if (window.__CPM_PHASE && window.__CPM_PHASE()) return true; const V = [...document.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled && !x.closest('[data-pronta3441="attesa"]')), I = document.querySelector('[data-cpm="intervista231"]'), b = V.find(x => /salta|continua|avanti|in campo|chiudi|fine/i.test(x.innerText || '')) || (I && V.filter(x => I.contains(x)).pop()); if (b) b.click(); return false; }); await sleep(500); } if (!f) throw new Error('la partita non parte: ' + await p.evaluate(() => document.body.innerText.slice(0, 200))); await sleep(1500); const r = await p.evaluate(() => [..._PR3441].filter(([, P]) => !P.preso).map(([q]) => q).filter(q => /riunione|zona|ufficio|autografi|gala/.test(q))); ok('P', !r.length, `usciti dalla Home resta preparato: ${r.join() || 'niente'}`); }
  }
  if (err.length) ok(k + ' errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try { for (const k of SOLO) await caso(k); const at = ROSSO ? [...'RI'].filter(x => SOLO.includes(x)).join() : ''; ec = ko.join() === at ? 0 : 1;
  console.log(ec ? `FAIL [${ROSSO ? 'rosso] atteso ' + at : 'verde]'}, falliti: ${ko.join() || 'nessuno'}` : ROSSO ? 'PASS [rosso] senza il 3692 un giro fra le schede smonta tutto' : 'PASS [verde] girare fra le schede non smonta le scene pronte');
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
