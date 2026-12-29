#!/usr/bin/env node
/* [giro 3588 · PO-3815] guardiano: LO STADIO SI COSTRUISCE A PEZZI E RESTA IDENTICO.
   (1) Senza partita: i 31 stadi dei grandi club, Salerno e tre club qualunque costruiti due volte, una col buildStadium
   sincrono e una col generatore a pezzi (_stadio3588) fatto avanzare con una pausa vera fra ogni pezzo e del rumore
   (Math.random, un'altra scena costruita in mezzo): l'impronta (oggetti, pose, geometrie, materiali, pixel delle tele,
   lib/impronta-3588.mjs) deve essere la stessa. (2) Nella partita vera (banco v2, corpi accesi, COMEVERO703): il
   montaggio di ThreeMatchView passa dallo stadio a pezzi (testimone __CPM_W3588.cessioni).
   VERDE: 36 impronte uguali, almeno 15 cessioni in ogni stadio e nella partita, nessun errore di pagina.
   ROSSO __CPM_NO_G3588: il generatore non cede mai (0 cessioni) e la partita non lascia il testimone; il guardiano lo vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const { apriBancoV2 } = await import('./lib/banco-v2.mjs');
const { IMPRONTA_3588 } = await import('./lib/impronta-3588.mjs');
const IDS = ['juve', 'inter', 'milan', 'napoli', 'roma', 'lazio', 'mcy', 'liv', 'ars', 'che', 'mun', 'tot', 'new', 'whu', 'rma', 'bar', 'atm', 'sev', 'val', 'bay', 'bvb', 'bsc', 'psg', 'marse', 'ben', 'por', 'spo', 'ajax', 'feye', 'gal', 'fenk', 'bes', 'sal'];
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), esiti = {};
for (const rosso of [false, true]) {
  const br = rosso ? 'rosso' : 'verde', errs = [];
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(R => { if (R) window.__CPM_NO_G3588 = 1; }, rosso);
  await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { timeout: 90000 });
  await page.waitForFunction(() => { try { return typeof _stadio3588 === 'function' && !!window.THREE; } catch (e) { return false; } }, null, { timeout: 60000 });
  const r = await page.evaluate(async ([ids, IMP]) => {
    const imp = eval(IMP), out = {}, extra = CLUBS.filter(c => !ids.includes(c.id)).slice(0, 3).map(c => c.id);
    for (const id of [...ids, ...extra]) { const c = CLUBS.find(x => x.id === id); if (!c) { out[id] = null; continue; }
      const t = stadiumConfigFor(c, {}), args = () => [c.c, '#2244aa', { prestige: t.prestige, style: t.style, capacity: t.capacity, isDesktop: false, tpl: t }];
      const s1 = new THREE.Scene(); buildStadium(s1, ...args()); const a = imp(s1);
      const s2 = new THREE.Scene(), g = _stadio3588(s2, ...args()); let n = 0, x;
      while (!(x = g.next()).done) { n++; Math.random(); if (n === 3) buildStadium(new THREE.Scene(), '#aa0000', '#00aa00', { prestige: 40, style: 1 }); await new Promise(q => setTimeout(q, 0)); }
      const p = imp(s2); out[id] = { ug: a.firma === p.firma && a.ogg === p.ogg, ogg: a.ogg, n, ritorno: !!(x.value && x.value.stands127) }; }
    return out; }, [IDS, IMPRONTA_3588]);
  await page.close();
  /* (2) la partita vera */
  const { ctx, page: pg } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await pg.evaluate(R => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; if (R) window.__CPM_NO_G3588 = 1; }, rosso);
  let q = null; for (let k = 0; k < 10 && q !== true; k++) { q = await pg.evaluate(() => window.__CPM_CAREER.playMatch()); if (q === 'opening') await pg.evaluate(() => window.__CPM_CAREER.resolveOpening && window.__CPM_CAREER.resolveOpening()); await sleep(400); }
  const t0 = Date.now(); let W = null; while (Date.now() - t0 < 90000) { await sleep(500); W = await pg.evaluate(() => window.__CPM_W3587 || null); if (W && W.fine) break; }
  const W88 = await pg.evaluate(() => window.__CPM_W3588 || null);
  await ctx.close();
  esiti[br] = { r, W, W88, errs: errs.filter(e => !/version\.json|Failed to load resource/.test(e)) };
  const v = Object.values(r).filter(Boolean);
  console.log(br, `stadi ${v.length} · uguali ${v.filter(x => x.ug).length} · cessioni ${Math.min(...v.map(x => x.n))}-${Math.max(...v.map(x => x.n))} · partita: montaggio ${W && W.fine ? W.dur + ' ms' : 'mai finito'}, cessioni dello stadio ${W88 ? W88.cessioni : 'nessun testimone'} · errori ${esiti[br].errs.length}`);
}
await b.close(); srv.close();
const fail = [], v = esiti.verde, ro = esiti.rosso;
for (const [id, x] of Object.entries(v.r)) { if (!x) { fail.push(`${id}: club non trovato`); continue; }
  if (!x.ug) fail.push(`${id}: lo stadio a pezzi e' diverso da quello costruito in un colpo`);
  if (x.n < 15) fail.push(`${id}: solo ${x.n} cessioni`); if (!x.ritorno) fail.push(`${id}: il generatore non restituisce lo stadio`); }
if (!(v.W && v.W.fine)) fail.push('verde: il montaggio della partita non e\' finito');
if (!(v.W88 && v.W88.cessioni >= 15)) fail.push(`verde: nella partita lo stadio non e' passato a pezzi (${v.W88 ? v.W88.cessioni : 'nessun testimone'})`);
if (v.errs.length) fail.push('verde: errori di pagina ' + v.errs.slice(0, 3).join(' | '));
if (Object.values(ro.r).some(x => x && x.n !== 0)) fail.push('rosso: il generatore cede anche spento: il guardiano non separa');
if (ro.W88) fail.push('rosso: la partita lascia il testimone anche spento');
if (Object.values(ro.r).some(x => x && !x.ug)) fail.push('rosso: impronte diverse anche spento: l\'impronta non e\' stabile');
console.log(fail.length ? '❌ stadio-3588 ROSSO: ' + fail.slice(0, 12).join(' · ') : `✅ stadio-3588 VERDE: ${Object.keys(v.r).length} stadi identici costruiti a pezzi, partita con ${v.W88.cessioni} cessioni; col rosso 0 cessioni e nessun testimone`);
process.exit(fail.length ? 1 : 0);
