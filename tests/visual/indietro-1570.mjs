#!/usr/bin/env node
/* [giro 1570 · PO-1797, scelta 23/12 «Chiude, mette in pausa, poi esce»] GUARDIANO del tasto Indietro di Android nella modalita' app
   (?app=twa, la guardia di cronologia del giro 120 in src/00-head.html). Si preme Indietro con page.goBack, come fa la TWA.
   Casi (telefono 412x915):
     A finestra di presa d'atto aperta sulla Home della carriera («Dieci anni di te», un solo tasto): Indietro la CHIUDE, l'app resta.
     B Home senza finestre: Indietro non esce subito, mostra «Premi di nuovo Indietro per uscire»; il secondo Indietro esce.
     C1 conferma di «Vai al prossimo momento» (nel riquadro della Home): Indietro la annulla, come il suo «Annulla».
     C2 finestra con una scelta (due tasti, nessun «Chiudi»: messa nella pagina dalla sonda): Indietro NON la chiude, non preme
        nessun tasto e apre la domanda «Vuoi uscire?» (giro 4069: prima solo un avviso).
     D in partita: Indietro mette in pausa; un secondo Indietro lascia la pausa e apre la domanda «Vuoi uscire?» (giro 4069); la pagina resta.
   Verde: A-D veri. Rosso (CPM_ROSSO=1 → window.__CPM_NO_G1570, regole del giro 120): A deve cadere (la finestra resta e l'Indietro
   dopo esce) e D deve cadere (in partita nessuna pausa). Regole PROCESSO.md: si attendono eventi (voce del registro Indietro),
   «non giudicato» = rosso, braccio e motivo stampati per ultimi. Uso: CPM_CHROME=/opt/pw-browsers/chromium node indietro-1570.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep, matchPhase } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.env.CPM_ROSSO === '1';
const F = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const S0 = typeof F['cpm-v3'] === 'string' ? JSON.parse(F['cpm-v3']) : F;
const S = { ...S0, player: { ...S0.player, week: 10, weekLived: true } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errs = [];
const nuovaPagina = async (conSave = true) => {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G1570 = 1;
    try { if (s) sessionStorage.setItem('cpm-app-twa', '1'); else window.__CPM_APP_TWA = true; if (s && !sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-active', '0'); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [conSave ? S : null, ROSSO]);
  return { ctx, page };
};
const stato = page => page.evaluate(() => ({ dlg: [...document.querySelectorAll('[role=dialog]')].filter(d => d.getBoundingClientRect().width > 0).map(d => ({ t: (d.innerText || '').slice(0, 40).replace(/\n/g, ' '), n: d.querySelectorAll('button').length })),
  log: (window.__CPM_G120_LOG || []).slice(), txt: document.body.innerText || '' })).catch(() => null);
const indietro = async page => { const n0 = (await stato(page))?.log.length ?? -1; await page.goBack({ timeout: 4000 }).catch(() => null);
  try { await page.waitForFunction(n => (window.__CPM_G120_LOG || []).length > n, n0, { timeout: 5000, polling: 100 }); } catch (_e) {} await sleep(500); return stato(page); };
const R = {};
/* ---- A, C, B sulla carriera ---- */
{ const { ctx, page } = await nuovaPagina();
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?app=twa`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.querySelector('.cpm-nav-tabs') || [...document.querySelectorAll('button')].some(x => /^Continua/i.test((x.textContent || '').trim())), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(x => /^Continua/i.test((x.textContent || '').trim())); x && x.click(); });
  await page.waitForFunction(() => !!document.querySelector('.cpm-nav-tabs') && [...document.querySelectorAll('[role=dialog]')].some(d => d.getBoundingClientRect().width > 0), null, { timeout: 60000 }).catch(() => null);
  const a0 = await stato(page); const a1 = await indietro(page);
  R.A = { prima: a0 && a0.dlg.map(d => d.t), dopo: a1 && a1.dlg.map(d => d.t), log: a1 && a1.log };
  R.A.ok = !!(a0 && a0.dlg.length === 1 && a0.dlg[0].n === 1 && a1 && a1.dlg.length === 0 && a1.log[a1.log.length - 1] === 'handled');
  /* C1: conferma di «Vai al prossimo momento» (sta nel riquadro, non e' una finestra): Indietro la annulla come il suo «Annulla» */
  if (a1 && a1.dlg.length === 0) {
    const t = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => /prossimo momento/i.test((q.innerText || '') + ' ' + (q.getAttribute('aria-label') || '')/* [giro 2760] nel sito e' una freccia: il nome sta nell'etichetta */) && q.offsetParent && !q.disabled); if (x) { x.click(); return true; } return false; });
    const vista = await page.waitForFunction(() => !!document.querySelector('[data-cpm="salta163-conferma"]'), null, { timeout: 8000 }).then(() => true).catch(() => false);
    const c1 = await indietro(page); const via = await page.evaluate(() => !document.querySelector('[data-cpm="salta163-conferma"]')).catch(() => false);
    R.C1 = { tasto: t, vista, annullata: via, log: c1 && c1.log };
    R.C1.ok = vista && via && !!(c1 && c1.log[c1.log.length - 1] === 'handled');
    /* C2: una finestra con una SCELTA (due tasti, senza «Chiudi») resta aperta e l'avviso chiede la risposta. Il gioco non ne apre una a
       comando dalla Home: si mette nella pagina una finestra fatta come il Modal (role=dialog, due tasti) — e' la regola che si giudica. */
    await page.evaluate(() => { const d = document.createElement('div'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.id = 'scelta1570';
      d.style.cssText = 'position:fixed;left:20px;top:200px;width:300px;height:160px;background:#fff;z-index:99999';
      d.innerHTML = '<p>Offerta del club</p><button>Accetta</button><button>Rifiuta</button>'; window.__scelta1570 = 0; d.querySelectorAll('button').forEach(x => x.onclick = () => { window.__scelta1570++; });
      document.body.appendChild(d); });
    const c2 = await indietro(page); if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO + '/indietro-scelta-tenuta.png' }).catch(() => null);
    R.C2 = { aperta: await page.evaluate(() => !!document.getElementById('scelta1570')).catch(() => false), cliccati: await page.evaluate(() => window.__scelta1570).catch(() => null), avviso: !!(c2 && /serve una risposta/.test(c2.txt)), log: c2 && c2.log };
    R.C2.ok = R.C2.aperta && R.C2.cliccati === 0 && R.C2.avviso && !!(c2 && c2.log[c2.log.length - 1] === 'handled'); await indietro(page);/* [giro 4069] la domanda si chiude col secondo Indietro */
    await page.evaluate(() => document.getElementById('scelta1570')?.remove()); await sleep(3800);/* l'avviso precedente se ne va */
    /* B: Home senza finestre */
    const b0 = await stato(page);
    if (b0 && b0.dlg.length === 0) {
      const b1 = await indietro(page); if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO + '/indietro-avviso-uscita.png' }).catch(() => null); const b2url = await (async () => { await page.goBack({ timeout: 4000 }).catch(() => null); await sleep(800); return page.evaluate(() => !!document.getElementById('root')).catch(() => false); })();
      R.B = { avviso: !!(b1 && /Premi di nuovo Indietro/.test(b1.txt)), restaDopoPrimo: !!(b1 && b1.log[b1.log.length - 1] === 'exit'), escePoi: !b2url };
      R.B.ok = R.B.avviso && R.B.restaDopoPrimo && R.B.escePoi;
    } else R.B = { ok: false, motivo: 'finestra ancora aperta: ' + JSON.stringify(b0 && b0.dlg) };
  }
  await ctx.close(); }
/* ---- D in partita ---- */
{ const { ctx, page } = await nuovaPagina(false);
  await openMatch(page, port, { skipLoadAll: true, name: 'Indietro' });
  for (let k = 0; k < 60; k++) { await sleep(500); if ((await matchPhase(page)) === 'playing') break; }
  const pz = () => page.evaluate(() => { const p = document.querySelector('[data-cpm="pausa475"]'); return p ? p.getAttribute('aria-pressed') : null; }).catch(() => null);
  /* sul banco della partita la guardia di cronologia non c'e' (serve ?app=twa, che spegne le sonde): si chiama la stessa funzione che il popstate chiama */
  const preme = async () => { const e = await page.evaluate(() => { const h = window.__CPM_BACK_APP; const r = typeof h === 'function' ? (h() || 'exit') : 'nessuna'; (window.__CPM_G120_LOG = window.__CPM_G120_LOG || []).push(r); return r; }).catch(() => null); await sleep(700); return e === null ? null : stato(page); };
  const d0 = await pz(); const d1s = await preme(); const d1 = await pz(); const d2s = await preme(); const d2 = await pz();
  R.D = { prima: d0, dopo1: d1, dopo2: d2, avviso: !!(d2s && /Vuoi uscire/.test(d2s.txt)), log: d2s && d2s.log, vivo: d2s !== null };
  R.D.giudicato = d0 === 'false';
  R.D.ok = R.D.giudicato && d1 === 'true' && d2 === 'true' && R.D.avviso && R.D.vivo;
  await ctx.close(); }
await b.close(); srv.close();
for (const k of ['A', 'C1', 'C2', 'B', 'D']) console.log(`  ${R[k] && R[k].ok ? 'OK ' : 'NO '} ${k}: ${JSON.stringify(R[k])}`);
if (errs.length) console.log('  errori di pagina:', errs.slice(0, 3));
let ok;
if (ROSSO) { ok = R.A && !R.A.ok && R.D && R.D.giudicato && !R.D.ok; console.log(ok ? '✅ indietro-1570 [rosso]: senza il giro 1570 la finestra resta e la partita non va in pausa' : '❌ indietro-1570 [rosso]: il rosso non cade (guardiano cieco)'); }
else { ok = ['A', 'C1', 'C2', 'B', 'D'].every(k => R[k] && R[k].ok) && !errs.length; console.log(ok ? '✅ indietro-1570 [verde]: finestra chiusa · scelta tenuta · avviso prima di uscire · pausa in partita' : '❌ indietro-1570 [verde]: ' + ['A', 'C1', 'C2', 'B', 'D'].filter(k => !(R[k] && R[k].ok)).join(', ') + ' non a posto'); }
process.exit(ok ? 0 : 1);
