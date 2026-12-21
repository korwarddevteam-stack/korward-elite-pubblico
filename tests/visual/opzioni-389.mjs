#!/usr/bin/env node
/* GUARDIANO opzioni-389 — giro 1138, PO-389, scelta PO 21/12 «Sì, falla»: le opzioni delle azioni di partita devono dire rischio e vantaggio.
   (A) ENUMERAZIONE su tutte le SITUATIONS: ogni opzione ha la sua riga (rischio · vantaggio · se sbagli …), costruita da dati veri (bon, rew, fail);
       nessuna opzione resta senza riga; fra le opzioni che SUONANO SIMILI (stesse prime due parole o meta' delle parole in comune nel testo
       mostrato) le righe sono diverse; le coppie con riga identica (stessi numeri e stessa dote, nomi diversi) restano poche (<= 8); a stessi numeri e dote diversa la riga aggiunge «conta: …».
       MISURATO prima: 573 opzioni, 0 con la riga, 11 coppie dal suono simile in 9 scene.
   (B) PARTITA (telefono 412 px): una scena forzata mostra una riga per ogni tasto e nessun tasto esce dallo schermo in larghezza.
   Verde: A e B. Rosso (CPM_ROSSO=1 → __CPM_NO_G389): nessuna riga → deve fallire.
   Uso: node opzioni-389.mjs   (CPM_FOTO=<file.png> salva la schermata della scena) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1'; const sleep = ms => new Promise(r => setTimeout(r, ms));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G389 = 1; }, ROSSO);
await openMatch(page, port, { skipLoadAll: true, name: 'Sonda389' });
const A = await page.evaluate(() => {
  const strip = t => String(t).replace(/^[^\p{L}]+/u, '').toLowerCase();
  const sim = (x, y) => { const a = strip(x).split(/\s+/), c = strip(y).split(/\s+/); if (a.slice(0, 2).join(' ') === c.slice(0, 2).join(' ')) return true; const S = new Set(a), T = new Set(c); let i = 0; S.forEach(t => { if (T.has(t)) i++; }); return i / (S.size + T.size - i) >= 0.5; };
  let n = 0, vuote = 0, coppie = 0, uguali = 0, gemelle = 0, senzaConta = 0; const es = [];
  SITUATIONS.forEach((s, gi) => { const arr = s.actions || []; arr.forEach(a => { n++; if (!rischioVantaggio389(a, arr)) vuote++; });
    for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) { const hi = rischioVantaggio389(arr[i], arr), hj = rischioVantaggio389(arr[j], arr);
      const li = intentLabelDedup(arr[i].label, i, arr), lj = intentLabelDedup(arr[j].label, j, arr);
      if (sim(li, lj)) { coppie++; if (hi === hj) { uguali++; if (es.length < 4) es.push(gi + ': ' + li + ' | ' + lj); } }
      if (hi && hi === hj) gemelle++; } });
  return { n, vuote, coppie, uguali, gemelle, senzaConta, es };
});
/* B: partita */
await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 5101, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => { const M = window.__CPM_MOTORE_OBJ && window.__CPM_MOTORE_OBJ(); return !!(M && M.risolviEroe); }, null, { timeout: 120000, polling: 300 });
await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(800);
const gi = await page.evaluate(() => SITUATIONS.findIndex(s => (s.actions || []).length >= 3 && s.type !== 'def'));
await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000, polling: 300 }).catch(() => {});
await sleep(1500);
const B = await page.evaluate(() => { const r = [...document.querySelectorAll('[data-cpm="rv389"]')]; const bt = r.map(e => e.closest('button')).filter(Boolean);
  return { righe: r.length, bottoni: bt.length, fuori: bt.filter(x => { const q = x.getBoundingClientRect(); return q.right > window.innerWidth + 1 || q.left < -1; }).length, testi: r.map(e => e.textContent) }; });
if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO });
/* B2: telefono basso 360x640 — la scheda delle scelte non taglia nessuna delle tre righe */
await page.setViewportSize({ width: 360, height: 640 }); await sleep(1500);
const B2 = await page.evaluate(() => { const sh = document.querySelector('[data-cpm="scelte"]'); const bt = [...document.querySelectorAll('[data-cpm="scelta-v2"]')];
  return { scheda: !!sh, tagliata: sh ? sh.scrollHeight - sh.clientHeight : -1, tasti: bt.length, sotto: bt.filter(x => x.getBoundingClientRect().bottom > window.innerHeight + 1).length }; });
await b.close(); srv.close();
const okA = A.n >= 500 && A.vuote === 0 && A.coppie >= 5 && A.uguali === 0 && A.gemelle <= 8;
const okB = B.righe >= 3 && B.righe === B.bottoni && B.fuori === 0 && B2.scheda && B2.tagliata <= 1 && B2.sotto === 0;
console.log(`braccio: ${ROSSO ? 'ROSSO (__CPM_NO_G389)' : 'VERDE'}`);
console.log(`(A) ${A.n} opzioni · senza riga ${A.vuote} · coppie dal suono simile ${A.coppie} con riga uguale ${A.uguali}${A.es.length ? ' (' + A.es.join('; ') + ')' : ''} · coppie con riga identica (stessi dati e stessa dote) ${A.gemelle} → ${okA ? 'ok' : 'NO'}`);
console.log(`(B) scena gi${gi}: righe ${B.righe} su ${B.bottoni} tasti · tasti fuori schermo ${B.fuori}${B.testi.length ? ' · «' + B.testi[0] + '»' : ''} · a 360x640: tasti ${B2.tasti} · scheda tagliata di ${B2.tagliata} px · tasti sotto lo schermo ${B2.sotto} → ${okB ? 'ok' : 'NO'}`);
if (errs.length) console.log('errori pagina: ' + errs.slice(0, 3).join(' | '));
if (ROSSO) { const sep = !okA && A.vuote === A.n && B.righe === 0; console.log(sep ? 'ROSSO ATTESO: nessuna opzione ha la riga' : 'ROSSO NON SEPARA'); process.exit(sep ? 0 : 1); }
const verde = okA && okB && !errs.length; console.log(verde ? 'VERDE' : 'ROSSO'); process.exit(verde ? 0 : 1);
