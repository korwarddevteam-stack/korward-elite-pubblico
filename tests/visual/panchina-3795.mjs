/* [giro 3795 · PO-4022] GUARDIANO «CHI E' IN PANCHINA, O E' GIA' USCITO, RITROVA LA PARTITA DOV'ERA».
   Partita vera, processo della pagina ucciso (Page.crash, nessun evento d'uscita), app riaperta.
   P  parte dalla panchina: dopo il rientro stesso minuto o oltre, stesso risultato, ancora in panchina, stesso minuto d'ingresso; poi entra a quel
      minuto, l'app muore ancora e si ritrova in campo, sempre «partito dalla panchina» (minuti giocati giusti).
   U  titolare uscito dal campo: dopo il rientro e' ancora fuori, uscito allo stesso minuto, stesso risultato.
   S  chiamata in prima squadra dalla Primavera (sempre panchina): prima non aveva istantanea.
   V  istantanea scritta dalla versione di prima (senza p3795): si rientra al minuto salvato, col risultato salvato.
   G  titolare: un gol (di chiunque) entra nell'istantanea entro 0,3 s, e chi chiude l'app a esito mostrato non rigioca quella scena.
   Su tutti: riaprendo non nascono scene in piu' (giocate + rimaste non crescono). ROSSO (--rosso, __CPM_NO_G3795): P, U, S cadono, V resta verde, G non si gioca.
   Uso: node panchina-3795.mjs [--rosso] [--solo=P|U|S|V|G] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7);
const leggi = f => { const o = JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url))); return o['cpm-v3'] ? (typeof o['cpm-v3'] === 'string' ? JSON.parse(o['cpm-v3']) : o['cpm-v3']) : o; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = {};
async function caso(k) {
  const g = [], SAVE = leggi(k === 'S' ? 'chiamata-1579.json' : 'save-190-s12-ovr93.json');
  if (k === 'P') { const p = SAVE.player || SAVE; p.fatigue = 79; p.coachTrust = 60; }/* il mister sceglie da se' la panchina, come in simula-215 */
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' });
  await ctx.addInitScript(([o, r]) => { window.__CPM_GLB = false; window.__CPM_RESUME_TEST = 1; if (r) window.__CPM_NO_G3795 = 1; if (!localStorage.getItem('z')) { localStorage.setItem('cpm-v3', JSON.stringify(o)); localStorage.setItem('z', '1'); } }, [SAVE, ROSSO]);
  let page;
  const apri = async () => { page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => g.push('errore di pagina: ' + e.message.slice(0, 160)));
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' }); await page.waitForFunction(() => document.getElementById('root')?.children.length > 0); await sleep(1200);
    await page.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); };
  const leggiSt = () => page.evaluate(() => { let s = null; try { s = JSON.parse(localStorage.getItem('cpm-match-resume') || 'null'); } catch (e) {}
    const f = window.__CPM_LM215 && window.__CPM_LM215(), o = window.__CPM_SUBOFF && window.__CPM_SUBOFF(), sc = typeof window.__CPM_SCORE === 'function' ? window.__CPM_SCORE() : window.__CPM_SCORE;
    return { s, ck: window.__CPM_CLOCK ? window.__CPM_CLOCK() : null, ph: window.__CPM_PHASE && window.__CPM_PHASE(), f, om: o && o.min, sc: sc ? [sc.home | 0, sc.away | 0] : null }; });
  const auto = v => page.evaluate(x => window.__CPM_AUTOPLAY(x, { seed: 5, policy: 'seeded', tickMs: 300 }), v);
  const fino = async (test, n = 400) => { let s; for (let i = 0; i < n; i++) { s = await leggiSt(); if (test(s)) return s; await sleep(300); } return null; };
  const uccidi = async () => { const c = await ctx.newCDPSession(page); c.send('Page.crash').catch(() => {}); await sleep(600); await page.close().catch(() => {}); };
  const rientra = async () => { await uccidi(); await apri(); return fino(s => s.ph && s.ck != null && s.f, 40); };
  const fermo = async () => { await auto(false); await sleep(400); const s = await leggiSt(); console.log(`  [${k}] lasciata`, JSON.stringify({ ck: s.ck, sc: s.sc, f: s.f, om: s.om, snap: s.s && s.s.clock, p: s.s && s.s.p3795 && { on: s.s.p3795.on, off: s.s.p3795.off, gio: s.s.p3795.gio, rim: s.s.p3795.rim } })); return s; };
  const confronta = (nome, a, d) => { if (!d) { g.push(`${nome}: partita persa`); return false; }
    console.log(`  [${k}] ${nome}`, JSON.stringify({ ck: d.ck, sc: d.sc, f: d.f, om: d.om }));
    const s = a.s; if (d.ck < s.clock) g.push(`${nome}: minuto ${d.ck}, era ${s.clock}`);
    if (d.ck <= s.clock + 1 && (d.sc[0] !== a.sc[0] || d.sc[1] !== a.sc[1])) g.push(`${nome}: risultato ${d.sc}, era ${a.sc}`);
    const p = d.s && d.s.p3795, q = s.p3795; if (p && q && p.gio + p.rim > q.gio + q.rim) g.push(`${nome}: scene in piu' (${p.gio}+${p.rim}, erano ${q.gio}+${q.rim})`); return true; };
  await apri(); await sleep(600);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); return window.__CPM_CAREER.playMatch(); }); await sleep(2000); await auto(true);
  if (!await fino(s => s.ck >= 12)) { g.push('NON GIUDICATO: la partita non arriva al 12\''); }
  else {
    if (k === 'G') {
      const e = await fino(s => s.ph === 'hl_result', 900); if (!e) g.push('NON GIUDICATO: nessuna scena'); else { await sleep(400); const a = await leggiSt(); console.log('  [G] a esito mostrato', JSON.stringify({ ck: a.ck, sc: a.sc, snap: a.s && [a.s.score, a.s.p3795.gio, a.s.p3795.rim] }));
        if (!(a.s && a.s.p3795.gio >= 1)) g.push('la scena giocata non risulta giocata'); const d = await rientra(); if (confronta('rientro dopo la scena', a, d)) { const p = d.s && d.s.p3795; console.log('  [G] dopo', JSON.stringify(p && [p.gio, p.rim])); if (p && p.gio < a.s.p3795.gio) g.push('la scena si rigioca'); } }
      await auto(true); await page.evaluate(() => { const L = window.__gol = []; let u = JSON.stringify(window.__CPM_SCORE()); const sn = () => { try { const x = JSON.parse(localStorage.getItem('cpm-match-resume')).score; return x.home + '-' + x.away; } catch (e) { return null; } };
        setInterval(() => { const c = window.__CPM_SCORE(), j = JSON.stringify(c); if (j !== u) { u = j; setTimeout(() => L.push([(c.home | 0) + '-' + (c.away | 0), sn()]), 300); } }, 20); });
      await fino(s => s.ph === 'ended' || s.ck >= 88, 900); const L = await page.evaluate(() => window.__gol); console.log('  [G] gol', JSON.stringify(L)); if (!L.length) g.push('NON GIUDICATO: nessun gol'); else if (L.some(x => x[1] && x[0] !== x[1])) g.push('gol non salvato subito');
      await Promise.race([ctx.close(), sleep(4000)]); esiti[k] = g; console.log(`${k}: ${g.length ? g.join(' · ') : 'ok'}`); return; }
    if (k === 'U') { await page.evaluate(() => window.__CPM_FORCE_SUBOFF()); await sleep(5000); }
    let a = await fermo(); const bench = k === 'P' || k === 'S';
    if (bench && !(a.f && a.f.onBench && a.f.benchStart)) g.push('NON GIUDICATO: non e\' in panchina');
    if (k === 'V') { for (let i = 0; i < 30 && !(a.s && a.s.clock >= 12); i++) { await sleep(300); a = await leggiSt(); }
      await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-match-resume')); delete s.p3795; window.__v = JSON.stringify(s); }); a.s = JSON.parse(await page.evaluate(() => window.__v));
      const v = JSON.stringify(a.s); await uccidi(); const x = await ctx.newPage(); await x.route('**/*', r => r.fulfill({ body: '<html></html>', contentType: 'text/html' })); await x.goto(`http://localhost:${port}/v.html`); await x.evaluate(t => localStorage.setItem('cpm-match-resume', t), v); await x.close();
      await apri(); const d = await fino(s => s.ph && s.ck != null && s.f, 40); if (confronta('istantanea di prima', a, d) && d.f.onBench) g.push('istantanea di prima: finisce in panchina'); }
    else {
      const rif = a.s || { clock: a.ck }; const d = await rientra();
      if (confronta('rientro', { ...a, s: rif }, d)) {
        if (bench && (!d.f.onBench || !d.f.benchStart)) g.push('rientro: non e\' piu\' in panchina');
        if (bench && d.f.benchMinute !== a.f.benchMinute) g.push(`rientro: ingresso al ${d.f.benchMinute}, era ${a.f.benchMinute}`);
        if (k === 'U' && (!d.f.subbedOff || d.om !== a.om)) g.push(`rientro: ${d.f.subbedOff ? 'uscito al ' + d.om + ', era ' + a.om : 'di nuovo in campo dopo il cambio'}`);
        if (bench && !g.length) { await auto(true); const e = await fino(s => s.f && !s.f.onBench && s.ph === 'playing', 900);
          if (!e) g.push('dopo il rientro non entra mai'); else { await sleep(600); const a2 = await fermo(); if (a2.ck < a.f.benchMinute) g.push(`entra al ${a2.ck}, doveva al ${a.f.benchMinute}`);
            const d2 = await rientra(); if (confronta('rientro in campo', a2, d2) && (d2.f.onBench || !d2.f.benchStart)) g.push('rientro in campo: ' + JSON.stringify(d2.f)); } }
        if (k === 'U' && !g.length) { await auto(true); const e = await fino(s => s.ph === 'ended' || (s.f && !s.f.subbedOff), 500); if (!e || e.ph !== 'ended') g.push('uscito: la partita non finisce o torna in campo'); }
      } } }
  await Promise.race([ctx.close(), sleep(4000)]); esiti[k] = g; console.log(`${k}: ${g.length ? g.join(' · ') : 'ok'}`);
}
for (const k of (SOLO ? [SOLO] : ROSSO ? ['P', 'U', 'S', 'V'] : ['P', 'U', 'S', 'V', 'G'])) await caso(k);
await Promise.race([b.close(), sleep(5000)]); srv.close();
const K = Object.keys(esiti), nullo = K.some(k => esiti[k].some(x => /^NON|errore/.test(x)));
const ok = !nullo && K.every(k => ROSSO && k !== 'V' ? esiti[k].some(x => /^rientro: /.test(x)) : !esiti[k].length);
console.log(ok ? `✅ panchina-3795 ${ROSSO ? 'rosso: senza la correzione la partita va persa' : 'verde'}` : `❌ panchina-3795 ${ROSSO ? 'il rosso non si vede' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
