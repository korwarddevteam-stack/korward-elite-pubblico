#!/usr/bin/env node
/* [giro 2995 · PO-3222 · Antonio 26/12 «Il video intro è rimasto terribile!»] GUARDIANO apertura-2995 — `npm run apertura-2995`.
   Gioca da giocatore nuovo: schermata titolo → creazione → apertura → provino, e giudica:
   A) nessun file dell'apertura viene chiesto prima della creazione (l'avvio non si appesantisce), e il filmato arriva in anticipo;
   B) il filmato scorre davvero, le sei tappe escono in ordine, titolo e tasto finale stanno nello schermo e staccati dal bordo, col cognome del giocatore,
      nessuna scena 3D montata; il tasto porta al provino;
   C) senza il file (rete che lo rifiuta) la stessa apertura va avanti con le foto fino al tasto finale;
   D) «Salta» porta al provino;
   E) col filmato che non arriva mai (rete lenta) non lo chiede due volte e passa alle foto entro 4 s.
   Quattro pagine: 360x640 rete lenta (A+E), 384x758 (A+B), 412x915 senza file (A+C), 360x640 col testo +30% (A+D). ROSSO (--rosso → __CPM_NO_G2995, il video di prima): deve cadere.
   CPM_FOTO=<cartella> salva le tappe. «Non giudicato» = rosso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), ko = [];
const DENTRO = ([sel, bordo]) => { const e = document.querySelector(sel); if (!e) return null; const q = e.getBoundingClientRect(); return { ok: q.left >= 0 && (!bordo || q.left >= 16) && q.right <= innerWidth + 1 && q.top >= 0 && q.bottom <= innerHeight + 1 && q.height > 10, t: (e.innerText || '').replace(/\s+/g, ' ').trim(), h: Math.round(q.height) }; };
async function giro(k, w, h, { senza = false, salta = false, grande = false } = {}) {
  const no = m => ko.push(`${k}: ${m}`), ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' });
  const p = await ctx.newPage(); await installCdnRoutes(p); const rete = [], err = []; let tappa = 'avvio';
  p.on('request', r => { if (/assets\/apertura\//.test(r.url())) rete.push({ tappa, f: r.url().split('/').pop() }); }); p.on('pageerror', e => err.push(e.message.slice(0, 160)));
  if (senza) await p.route(/apertura\.mp4/, async r => { if (senza === 'lenta') await sleep(30000); await r.abort().catch(() => {}); });
  await p.addInitScript(([r, g]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2995 = 1; if (!sessionStorage.getItem('__a')) { localStorage.clear(); if (g) localStorage.setItem('cpm-testo-grande', '30'); sessionStorage.setItem('__a', '1'); } }, [ROSSO, grande]);
  try {
    await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
    await p.waitForFunction(() => [...document.querySelectorAll('button')].some(x => x.offsetParent && /NUOVA CARRIERA/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(1500);
    const presto = rete.filter(r => !/^copertina-/.test(r.f));/* [giro 2996] la copertina della schermata di caricamento sta nella stessa cartella e all'avvio ci vuole */
    if (presto.length) no(`file dell'apertura chiesti all'avvio: ${presto.map(r => r.f).join(', ')}`);
    tappa = 'creazione'; await p.evaluate(() => [...document.querySelectorAll('button')].filter(x => x.offsetParent && /NUOVA CARRIERA/i.test(x.innerText || '')).pop().click());
    await p.waitForSelector('[data-cpm="crea-avanti-v2"]', { timeout: 30000 }); await sleep(2500);
    if (!rete.some(r => r.tappa === 'creazione' && r.f === 'apertura.mp4')) no('il filmato non viene chiesto mentre si crea il giocatore');
    await p.fill('input[name="cpm-hero-name"]', 'Marco Montecristallo'); await sleep(200);
    tappa = 'apertura'; await p.evaluate(() => document.querySelector('[data-cpm="crea-avanti-v2"]').click());
    const su = await p.waitForSelector('[data-cpm="apertura2995"]', { timeout: 12000 }).then(() => true).catch(() => false);
    if (!su) { no('la nuova apertura non si apre'); return; }
    const st = await p.evaluate(DENTRO, ['[data-cpm="intro-salta"]']); if (!st || !st.ok || st.h < 44) no(`«Salta» assente, fuori schermo o piccolo: ${JSON.stringify(st)}`);
    if (salta) { await sleep(1200); if (FOTO) await p.screenshot({ path: `${FOTO}/${k}-0.png` }); await p.evaluate(() => document.querySelector('[data-cpm="intro-salta"]').click()); }
    else {
      const viste = [], t0 = Date.now(); let g = null, aFoto = null;
      while (Date.now() - t0 < 40000) { g = await p.evaluate(() => ({ ...(window.__CPM_G2995 || {}), tela: !!document.querySelector('canvas'), v: (document.querySelector('[data-cpm="apertura-video"]') || {}).currentTime || 0, foto: document.querySelector('[data-cpm="apertura2995"]')?.dataset.foto }));
        if (g.k != null && viste[viste.length - 1] !== g.k) { viste.push(g.k); if (FOTO) { await sleep(700); await p.screenshot({ path: `${FOTO}/${k}-${g.k}.png` }); }
          if (g.k > 0 && g.k < 5) { const r = await p.evaluate(DENTRO, ['[data-cpm="apertura-riga"]', 1]); if (!r || !r.ok) no(`riga della tappa ${g.k} assente o fuori schermo: ${JSON.stringify(r)}`); } }
        if (aFoto === null && g.foto === '1') aFoto = (Date.now() - t0) / 1000;
        if (g.k === 5) break; await sleep(100); }
      console.log(`${k}: tappe ${viste.join('')} in ${((Date.now() - t0) / 1000).toFixed(1)} s · filmato a ${g.v.toFixed ? g.v.toFixed(1) : g.v} s · in anticipo ${g.anticipo} · foto ${g.foto}`);
      if (viste.join('') !== '012345') no(`tappe viste «${viste.join('')}», attese 012345`);
      if (g.tela) no('sotto l\'apertura gira una scena 3D');
      if (senza ? g.foto !== '1' : (g.foto !== '0' || g.v < 9)) no(senza ? 'senza file non passa alle foto' : `il filmato non scorre (${g.v} s, foto ${g.foto})`);
      if (senza === 'lenta') { const n = rete.filter(r => r.f === 'apertura.mp4').length; console.log(`${k}: foto dopo ${aFoto && aFoto.toFixed(1)} s · filmato chiesto ${n} volta`); if (n !== 1) no(`con la rete lenta il filmato si chiede ${n} volte`); if (aFoto === null || aFoto > 4) no(`con la rete lenta le foto partono dopo ${aFoto} s`); }
      if (!senza && !g.anticipo) no('il filmato non era pronto in memoria');
      await sleep(900); const f = await p.evaluate(DENTRO, ['[data-cpm="apertura-fine"]', 1]), c = await p.evaluate(DENTRO, ['[data-cpm="intro-cta"]', 1]);
      if (!f || !f.ok || !/Adesso tocca a te.*Montecristallo/.test(f.t)) no(`titolo finale sbagliato o fuori schermo: ${JSON.stringify(f)}`);
      if (!c || !c.ok || c.h < 48) no(`tasto finale assente, fuori schermo o piccolo: ${JSON.stringify(c)}`);
      if (c) await p.evaluate(() => document.querySelector('[data-cpm="intro-cta"]').click());
    }
    if (!(await p.waitForSelector('[data-cpm="provino-pre"]', { timeout: 30000 }).then(() => true).catch(() => false))) no('dopo l\'apertura il provino non si apre');
    if (await p.evaluate(() => localStorage.getItem('cpm-intro-seen')) !== '1') no('l\'apertura non viene segnata come vista');
  } catch (e) { no('non giudicato: ' + String(e.message).split('\n')[0]); }
  finally { if (err.length) no('errori di pagina: ' + err.slice(0, 2).join(' | ')); await ctx.close(); }
}
await Promise.all(ROSSO ? [giro('384', 384, 758)] : [giro('384', 384, 758), giro('412-senza-file', 412, 915, { senza: true }), giro('360-rete-lenta', 360, 640, { senza: 'lenta' }), giro('360-salta', 360, 640, { salta: true, grande: true })]);
await b.close(); srv.close();
const cade = ko.some(x => /non si apre/.test(x));
if (ROSSO) { console.log(cade ? 'apertura-2995 ROSSO CADE (atteso): ' + ko.join(' · ') : 'apertura-2995 ROSSO NON CADE: ' + (ko.join(' · ') || 'nessun difetto')); process.exit(cade ? 0 : 1); }
console.log(ko.length ? 'apertura-2995 ROSSO: ' + ko.join(' · ') : 'apertura-2995 VERDE: l\'apertura si apre, scorre, regge senza file e lascia al provino'); process.exit(ko.length ? 1 : 0);
