#!/usr/bin/env node
/* [giri 2812-2813 · PO-3039/3040] GUARDIANO «il ritorno» e «l'ultima in casa», dal salvataggio vero e dalla partita vera (corpi accesi, 412x915):
   1) QUANDO   le regole: rientro solo dopo uno stop di almeno 6 settimane, in casa, col club; addio solo nell'ultima in casa della stagione d'addio; mai due volte
   2) RITORNO  Gioca → formazioni → «Ingresso in campo»: si apre la scena, 4 corpi, lo stadio e' pieno, il velo si alza, «Salta» porta all'ingresso e libera la tela
   3) ADDIO    la stessa strada nella stagione d'addio: padre e figlio, le mani si toccano (meno di 6 cm), la scena finisce da sola e la partita parte
   4) VIVAIO   senza figli la scena c'e' lo stesso, con un bambino del vivaio
   5) MODI     «Gioca solo i momenti salienti» + «Salta l'ingresso», e «Salta formazioni e ingresso»: la scena c'e' lo stesso e poi si va dritti in campo
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2812 e __CPM_NO_G2813): nessuna delle due scene; il braccio e' buono solo se trova i guai.
   CPM_FOTO_DIR=<cartella> salva le foto · CPM_CASO=ritorno|addio|vivaio|ritorno-solo|addio-salta gioca un caso solo (parziale: non vale). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.env.CPM_ROSSO === '1', FD = process.env.CPM_FOTO_DIR || '', SOLO = process.env.CPM_CASO || ''; if (FD) fs.mkdirSync(FD, { recursive: true });
const guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const SAVE = { phase: 'career', player: JSON.parse(fs.readFileSync(new URL('./fixtures/ritiro-1852.json', import.meta.url))) };
/* settimana 38, in casa, ancora da giocare: l'ultima di campionato */
const base = () => { const s = JSON.parse(JSON.stringify(SAVE)); return s; };
const CASI = [
  { n: 'ritorno', corpi: 4, p: { retireAnnounced: null, injured: false, justRecovered: true, returnPenaltyWeeks: 3, originalInjuryWeeks: 11 }, id: 'rientro2812', foto: [10.6, 4.6, 7] },
  { n: 'addio', corpi: 2, figlio: true, fine: true, p: { retireAnnounced: SAVE.player.season, life: { stage: 'genitore', name: 'Giulia', since: { s: 1, w: 1 } } }, id: 'addio2813', foto: [11, 2.6, 7.4] },
  { n: 'vivaio', corpi: 2, figlio: false, p: { retireAnnounced: SAVE.player.season, life: null }, id: 'addio2813', foto: [11] },
];
CASI.push({ ...CASI[0], n: 'ritorno-solo', via: 'solo', foto: [] }, { ...CASI[1], n: 'addio-salta', via: 'salta', fine: false, foto: [] });/* [giro 2814 · PO-3041] */
const srv = await startServer(), b = await launchBrowser();
async function apri(s) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, deviceScaleFactor: FD ? 2 : 1 }), page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_SCENE2569 = 1; if (r) { window.__CPM_NO_G2812 = 1; window.__CPM_NO_G2813 = 1; } localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s, r: ROSSO });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  return { ctx, page, err };
}
async function quando() {
  const { ctx, page } = await apri(base());
  const q = await page.evaluate(() => { const R = window.__CPM_P2812.rientro, A = window.__CPM_P2813.addio, r = { name: 'x', season: 6, week: 20, justRecovered: true, returnPenaltyWeeks: 2, originalInjuryWeeks: 8 },
    a = { name: 'x', season: 14, week: 38, retireAnnounced: 14, calendar: [{ week: 36, isHome: true, played: true }, { week: 38, isHome: true, played: false }] };
    return { si: R(r, { context: 'career', casa: true }), coppa: R(r, { context: 'cup', casa: true }), breve: R({ ...r, originalInjuryWeeks: 4 }, { context: 'career', casa: true }), fuori: R(r, { context: 'career', casa: false }), nazionale: R(r, { context: 'national', casa: true }), tardi: R({ ...r, returnPenaltyWeeks: 0 }, { context: 'career', casa: true }), rotto: R({ ...r, injured: true }, { context: 'career', casa: true }), gia: R({ ...r, regia2593: segna2593({ season: 6, week: 14 }, 'rientro2812', 0) }, { context: 'career', casa: true }), neutro: R(r, { context: 'cup', casa: true, neutro: true }),
      asi: A(a, { context: 'career', casa: true }), acoppa: A(a, { context: 'cup', casa: true }), aresta: A({ ...a, week: 36, calendar: [{ week: 36, isHome: true, played: false }, { week: 38, isHome: true, played: false }] }, { context: 'career', casa: true }), anormale: A({ ...a, retireAnnounced: null }, { context: 'career', casa: true }), afuori: A({ ...a, calendar: [{ week: 38, isHome: false, played: false }] }, { context: 'career', casa: false }) }; });
  const no = Object.keys(q).filter(k => !['si', 'coppa', 'asi'].includes(k) && q[k]);
  ok(q.si && q.coppa && q.asi && !no.length, 'QUANDO: si\' ' + JSON.stringify([q.si, q.coppa, q.asi]) + ' · di troppo ' + JSON.stringify(no)); await ctx.close();
}
async function caso(C) {
  const s = base(); Object.assign(s.player, C.p); const { ctx, page, err } = await apri(s), fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  try {
    await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {});
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); const g = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (g !== true) console.log('   playMatch', JSON.stringify(g));
    const premi = sel => page.evaluate(s => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && (s[0] === '[' ? b.matches(s) : (b.textContent || '').includes(s))); if (x) x.click(); return !!x; }, sel);
    if (C.via) { let k = 0; for (; k < 60 && !(await page.$(`[data-cpm="${C.via === 'solo' ? 'solo-243' : 'salta-336'}"]`)); k++) { await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && /Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(700); }
      ok(await premi(`[data-cpm="${C.via === 'solo' ? 'solo-243' : 'salta-336'}"]`), C.n + ': il tasto del modo c\'e\' nella pre-partita'); }
    if (C.via === 'salta') { ok((await fase()) === 'matchday', C.n + ': si resta sulla pre-partita'); }
    else { for (let k = 0; k < 60 && (await fase()) !== 'formations'; k++) { await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && /^\s*gioca la partita|Vedi le formazioni|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(700); }
    { const f = await fase(); ok(f === 'formations', C.n + ': la partita arriva alle formazioni'); if (f !== 'formations') { console.log('   fase', f, (await page.evaluate(() => document.body.innerText)).slice(0, 400).replace(/\n/g, ' | ')); if (FD) await page.screenshot({ path: `${FD}/${C.n}-fermo.jpg`, type: 'jpeg', quality: 80 }); return; } } await sleep(1500); }
    if (C.via === 'solo') ok(await premi("Salta l'ingresso"), C.n + ': tasto «Salta l\'ingresso»'); else if (!C.via)
    await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && (b.textContent || '').includes('Ingresso in campo')); if (x) x.click(); });
    const v = await page.waitForSelector('[data-cpm="salta2569"]', { timeout: 15000 }).catch(() => null); ok(!!v, C.n + ': «Ingresso in campo» apre la scena'); if (!v) return;
    ok(!(await page.$('[data-cpm="spogliatoio854"]')), C.n + ': niente spogliatoio insieme');
    await page.waitForFunction(() => window.__CPM_VITA2570 && (window.__CPM_VITA2570.errore || (window.__CPM_VITA2570.pronta && window.__CPM_VITA2570.fotogrammi > 6)), null, { timeout: 90000 }).catch(() => {});
    const w = await page.evaluate(() => { const S = window.__CPM_VITA2570 || {}; return { nome: S.nome, corpi: S.corpi, tifosi: S.tifosi, figlio: S.figlio, errore: S.errore }; });
    ok(!w.errore && w.corpi === C.corpi && w.tifosi > 3000 && (C.figlio == null || w.figlio === C.figlio), `${C.n}: scena pronta ${JSON.stringify(w)}`);
    const vl = await page.waitForFunction(() => (v => v && v.velate > 0 && v.rivelate >= v.velate)(window.__CPM_VELO1029), null, { timeout: 60000 }).catch(() => null); ok(!!vl, C.n + ': il velo di caricamento si alza');
    if (C.figlio != null) { const d = await page.evaluate(() => { try { const c = window.__CPM_VITA2570.chi(), P = (o, n) => { let r = null; o.traverse(x => { if (!r && x.isBone && x.name === n) r = x; }); return r.getWorldPosition(new THREE.Vector3()); }; return +P(c.e.av, 'middle_02_l').distanceTo(P(c.b.rig.kid, 'R_Mid1')).toFixed(3); } catch (e) { return String(e); } }); ok(d < 0.06, `${C.n}: la mano del bambino sta in quella del calciatore (${d} m)`); }
    if (FD) for (const t of C.foto) { await page.evaluate(t => { const S = window.__CPM_VITA2570; window.__iv = setInterval(() => { S.t0 = performance.now() - t * 1000; }, 8); }, t); await sleep(1600); await page.screenshot({ path: `${FD}/${C.n}-${t}.jpg`, type: 'jpeg', quality: 88 }); await page.evaluate(() => clearInterval(window.__iv)); }
    if (FD) await page.evaluate(() => { window.__CPM_VITA2570.t0 = performance.now() - 2000; });
    if (!C.fine && (!FD || await page.$('[data-cpm="salta2569"]'))/* con le foto la scena puo' finire da sola */) { const r = await page.evaluate(() => { const r = document.querySelector('[data-cpm="salta2569"]').getBoundingClientRect(); return { h: r.height, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); ok(r.h >= 44, `${C.n}: «Salta» alto ${r.h} px`); await page.mouse.click(r.x, r.y); }
    let f = null; for (let k = 0; k < 100; k++) { f = await fase(); if (f === 'walkout' || f === 'playing') break; await sleep(500); }
    if (C.via) for (let k = 0; k < 60 && !/^(playing|hl_)/.test(f || ''); k++) { await sleep(500); f = await fase(); }
    if (C.via) ok(/^(playing|hl_)/.test(f || ''), C.n + ': dopo la scena si va dritti in campo (' + f + ')'); else ok(f === 'walkout' || f === 'playing', `${C.n}: ${C.fine ? 'finisce da sola' : '«Salta»'} e la partita va all'ingresso (${f})`);
    const d = await page.evaluate(id => ({ aperta: !!document.querySelector('[data-cpm="salta2569"]'), chiusa: !!(window.__CPM_VITA2570 || {}).chiusa, nota: JSON.stringify(window.__CPM_NOTE2593 || null) }), C.id); ok(!d.aperta && d.chiusa, C.n + ': scena chiusa e tela liberata');
  } catch (e) { ok(false, C.n + ': eccezione ' + String(e.message).slice(0, 160)); }
  finally { ok(!err.length, C.n + ': nessun errore in pagina ' + (err[0] || '')); await ctx.close(); }
}
if (!SOLO) await quando(); for (const C of CASI) if (!SOLO || C.n === SOLO) await caso(C);
await b.close(); srv.close();
const buono = ROSSO ? guai.length > 0 : !guai.length;
console.log(`\nritorno-addio-2812 [${ROSSO ? 'rosso' : 'verde'}]: ${guai.length} guai → ${buono ? 'PASS' : 'FAIL'}${SOLO ? ' (corsa parziale: non vale)' : ''}`); process.exit(buono ? 0 : 1);
