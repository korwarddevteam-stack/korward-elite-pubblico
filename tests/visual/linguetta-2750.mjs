#!/usr/bin/env node
/* [giro 2750 / PO-2977] GUARDIANO — LA LINGUETTA DEI CARTELLINI NON COPRE LA CARTA DELLA SCENA NE' IL CORO.
   Test critico 7.999.719 (360x640, testo +30%): «RAIMONDI AMMONITO · 19'» scendeva sopra «LA TUA GIOCATA», il titolo e il tasto ⏩;
   in gioco fluido sopra «FORZA CHE SI TORNA!». Partita vera dalla carriera di prova, pilota automatico.
   A (scena): mentre la carta della scena e' aperta (hl_intro/hl_move/hl_choose) il banco lancia una linguetta (__CPM_SOVRA2750).
      verde: nessuna linguetta finche' la carta e' aperta; finita la scelta la linguetta scende (entro 10 s) col nome giusto.
   B (coro): in gioco fluido coro (__CPM_HUD_FORCE) e poi linguetta, e viceversa: se ci sono tutti e due non si toccano (controllo in
      piu': in gioco fluido il coro sta piu' in basso, il caso visto da Antonio era sopra la carta della scena, che giudica A).
   rosso (--rosso, __CPM_NO_G2750): la linguetta compare sopra la carta e/o sopra il coro → CADE. Foto out/linguetta-2750-<braccio>-*.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = process.argv.includes('--rosso'); const BR = ROSSO ? 'rosso' : 'verde';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const guasti = [], note = []; let giudA = 0, giudB = 0;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2750 = 1; if (!localStorage.getItem('cpm-v3')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-testo-grande', '30'); } }, { r: ROSSO, s: SAVE });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 11, policy: 'seeded', tickMs: 300 }));
  const ph = () => page.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : '');
  const sv = () => page.evaluate(() => { const e = document.querySelector('[data-cpm="sovra1987"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { t: e.innerText.replace(/\s+/g, ' ').trim(), r: [r.left, r.top, r.right, r.bottom] }; });
  // A: tre scene
  const t0 = Date.now(); let fattoB = false;
  while (Date.now() - t0 < 420000 && (giudA < 3 || !fattoB)) {
    const p = await ph(); if (p === 'ended') break;
    if (/^hl_(intro|move|choose)$/.test(p) && giudA < 3) {
      const nome = 'PROVA' + (giudA + 1);
      await page.evaluate(n => window.__CPM_SOVRA2750 && window.__CPM_SOVRA2750('ammonizione', n, false, 30), nome); await sleep(250);
      let sopra = null; for (let i = 0; i < 12; i++) { const q = await ph(); if (!/^hl_(intro|move|choose)$/.test(q)) break; const s = await sv(); if (s && s.t.includes(nome)) { sopra = s; break; } await sleep(200); }
      if (sopra) { guasti.push(`A scena ${giudA + 1}: la linguetta «${sopra.t}» compare con la carta aperta`); if (!giudA) await page.screenshot({ path: `out/linguetta-2750-${BR}-scena.png` }); }
      else { let scesa = false, fuori = 0, ultimo = Date.now(); const t1 = Date.now(); while (Date.now() - t1 < 10000) { const q = await ph(); const s = await sv(); const dentro = /^hl_(intro|move|choose)$/.test(q); const ora = Date.now(); if (!dentro) fuori += ora - ultimo; ultimo = ora; if (s && s.t.includes(nome) && !dentro) { scesa = true; break; } if (q === 'ended') break; await sleep(250); }
        /* [giro 1325] la scena dopo si apre subito (pilota in catena): la carta e' di nuovo aperta, la linguetta aspetta come deve e non ha avuto il tempo di scendere (700 ms + lettura): scena non giudicabile, se ne prova un'altra */
        if (!scesa && fuori < 2500 && (await ph()) !== 'ended') { note.push(`A scena ${giudA + 1}: la scena seguente si e' aperta prima (fuori dalla carta ${fuori} ms), non giudicata`); await sleep(1500); continue; }
        if (!scesa) guasti.push(`A scena ${giudA + 1}: finita la scelta la linguetta ${nome} non e' mai scesa`); else note.push(`A scena ${giudA + 1}: linguetta dopo la scelta`); }
      giudA++; await sleep(1500); continue;
    }
    if (p === 'playing' && !fattoB && giudA >= 1) {
      for (const ord of ['coro-prima', 'linguetta-prima']) {
        const lancia = { coro: () => page.evaluate(() => window.__CPM_HUD_FORCE({ chant: 'FORZA CHE SI TORNA! 🏃', type: 'support' })), lin: () => page.evaluate(() => window.__CPM_SOVRA2750('ammonizione', 'BIANCHERI', true, 40)) };
        if (ord === 'coro-prima') { await lancia.coro(); await sleep(120); await lancia.lin(); } else { await lancia.lin(); await sleep(120); await lancia.coro(); }
        await sleep(500);
        const m = await page.evaluate(() => { const a = document.querySelector('[data-cpm="sovra1987"]'), c = document.querySelector('[data-cpm="coro-pill"]'); if (!a || !c) return { manca: !a ? 'linguetta' : 'coro' }; const ra = a.getBoundingClientRect(), rc = c.getBoundingClientRect(); return { tocca: ra.left < rc.right && ra.right > rc.left && ra.top < rc.bottom && ra.bottom > rc.top, ra: [ra.top | 0, ra.bottom | 0], rc: [rc.top | 0, rc.bottom | 0] }; });
        if (m.manca) note.push(`B ${ord}: manca ${m.manca} (fase ${await ph()})`); else { giudB++; if (m.tocca) { guasti.push(`B ${ord}: linguetta ${JSON.stringify(m.ra)} sopra il coro ${JSON.stringify(m.rc)}`); await page.screenshot({ path: `out/linguetta-2750-${BR}-coro.png` }); } else note.push(`B ${ord}: staccati ${JSON.stringify(m.ra)} / ${JSON.stringify(m.rc)}`); }
        await sleep(5200);
      }
      fattoB = true; continue;
    }
    await sleep(150);
  }
  if (errs.length) guasti.push('errori pagina: ' + errs.slice(0, 2).join(' | '));
} finally { await b.close(); srv.close(); }
console.log(note.join('\n')); console.log(guasti.join('\n'));
const nonGiud = giudA < 2; const cade = guasti.length > 0;
if (ROSSO) { console.log(`ROSSO: ${nonGiud ? 'NON GIUDICATO' : cade ? 'CADE come atteso' : 'NON CADE'} (scene ${giudA}, coro ${giudB})`); process.exit(!nonGiud && cade ? 0 : 1); }
console.log(`VERDE: ${nonGiud ? 'NON GIUDICATO' : cade ? 'CADE' : 'PASSA'} (scene ${giudA}, coro ${giudB})`); process.exit(!nonGiud && !cade ? 0 : 1);
