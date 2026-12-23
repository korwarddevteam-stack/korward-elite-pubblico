#!/usr/bin/env node
/* [giro 1302 · PO-1529] GUARDIANO «il coro non si posa sopra i comandi della vista 2D».
   Censimento 1300 (partita vera, 360x740 col testo al 130%): nel gioco fluido la pillola del coro (top 20%) cadeva sulle linguette
   «Statistiche / Pagelle» e ne copriva l'etichetta. Apre una partita del provino, aspetta il gioco fluido con la vista 2D, accende un
   coro con l'aggancio di collaudo __CPM_HUD_FORCE e misura la pillola contro la striscia alta (striscia918), la riga dei tasti
   delle linguette (linguette918) e la cronaca (com661), col pannello chiuso e poi aperto, a 360x740 col testo al 130% e a 412x915 al 100%. Pretende: nessuna sovrapposizione,
   pillola dentro lo schermo, nessun errore. Verde: tutte le misure. Rosso (--rosso, __CPM_NO_G1302): deve cadere almeno una misura.
   CPM_FOTO=1 scrive le foto in out/coro-1302/. Uso: node coro-1302.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = 'out/coro-1302'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const TAGLIE = [[360, 740, 130], [412, 915, 100]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const esiti = [];
await Promise.all(TAGLIE.map(async ([w, h, pc], ti) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1302 = 1; }, ROSSO);
  await openMatch(page, port, { skipLoadAll: true, name: 'Coro' + w });
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }, pc);
  const misure = [];
  for (const stato of ['chiuso', 'aperto']) {
    const pronto = await page.waitForFunction(() => (window.__CPM_PHASE && window.__CPM_PHASE() === 'playing') && !!document.querySelector('[data-cpm="linguette918"]') && !!window.__CPM_HUD_FORCE, null, { timeout: 180000, polling: 250 }).then(() => true).catch(() => false);
    if (!pronto) { misure.push({ stato, nonGiudicato: true }); continue; }
    if (stato === 'aperto') await page.evaluate(() => { const l = document.querySelector('[data-cpm="linguette918"]'); const t = l && [...l.querySelectorAll('button')].find(x => /statistiche/i.test(x.textContent)); if (t) t.click(); });
    await sleep(400);
    let m = null;
    for (let prova = 0; prova < 6; prova++) {/* fra l'attesa e la misura puo' partire un highlight (il pannello 2D sparisce): si riprova nel gioco fluido successivo */
      await page.waitForFunction(() => window.__CPM_PHASE() === 'playing' && !!document.querySelector('[data-cpm="linguette918"]'), null, { timeout: 180000, polling: 200 }).catch(() => {});
      await page.evaluate(() => window.__CPM_HUD_FORCE({ chant: 'Forza forza Selezione Granata!', type: 'support' }));
      await sleep(350);
      m = await page.evaluate(() => {
        const r = (s) => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return q.height > 0 ? [Math.round(q.top), Math.round(q.bottom)] : null; };
        const pill = r('[data-cpm="coro-pill"]') || r('[data-cpm="coro"]'), cmd = ['striscia918', 'linguette918', 'com661'].map(n => [n, n === 'linguette918' ? r('[data-cpm="linguette918"] > div') : r(`[data-cpm="${n}"]`)]).filter(x => x[1]);
        const tocca = cmd.filter(([n, c]) => pill && pill[0] < c[1] + (n === 'com661' ? 4 : 0) && pill[1] > c[0] - (n === 'com661' ? 4 : 0)).map(x => x[0]);
        return { pill, cmd: Object.fromEntries(cmd), tocca, H: innerHeight, fase: window.__CPM_PHASE() };
      });
      if (m.fase === 'playing' && m.cmd.linguette918) break;
      if (stato === 'aperto') await page.evaluate(() => { const l = document.querySelector('[data-cpm="linguette918"]'); const t = l && [...l.querySelectorAll('button')].find(x => /statistiche/i.test(x.textContent)); if (t && t.getAttribute('aria-pressed') !== 'true') t.click(); });
    }
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${stato}.png` });
    misure.push({ stato, ...m, ok: !!m.pill && !m.tocca.length && m.pill[0] >= 0 && m.pill[1] <= m.H });
  }
  const ok = misure.every(x => x.ok) && !err.length;
  esiti[ti] = { ok, cade: misure.some(x => x.pill && x.tocca && x.tocca.length) };
  righe[ti] = `${w}x${h} testo ${pc}%: ` + misure.map(x => x.nonGiudicato ? `${x.stato} NON GIUDICATO` : `${x.stato} [${x.fase}] coro ${x.pill ? x.pill.join('-') : 'assente'} · linguette ${(x.cmd.linguette918 || []).join('-')}${x.tocca.length ? ' · COPRE ' + x.tocca.join('+') : ''} ${x.ok ? '✓' : '✗'}`).join(' | ') + (err.length ? ' · errori ' + err.join('; ').slice(0, 120) : '');
  await ctx.close();
}));
await b.close(); srv.close();
righe.forEach(r => console.log(r));
if (ROSSO) { const cade = esiti.some(e => e.cade); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; const ok = n === TAGLIE.length; console.log(ok ? `VERDE: PASSA (${n}/${TAGLIE.length})` : `VERDE: CADE (${n}/${TAGLIE.length})`); process.exit(ok ? 0 : 1);
