/* [giro 1237 · PO-1464 «20 secondi per avviare una partita»] guardiano: SOTTO L'ATTESA «Si entra in campo» NON SI DISEGNA.
   Percorso vero (banco v2 a 412x915, corpi accesi, __CPM_COMEVERO703 + __CPM_WALKTEST74 = attesa e tunnel come nel gioco), processore
   x2 (CPM_CPU): Gioca → formazioni → «Ingresso in campo» subito (giocatore che non aspetta). Si contano le chiamate di disegno sullo
   schermo (drawElements/drawArrays sul framebuffer di default) mentre l'attesa (data-cpm attesa703) e' nel DOM e non e' ancora stata
   tolta dal gioco (__CPM_ATT703V.tolta: l'ultimo fotogramma, quando il velo sta gia' andando via, e' il primo dell'ingresso), e dopo.
   VERDE: 0 disegni sotto l'attesa; l'attesa si toglie (fase walkout, scena pronta) entro 45 s; entro 5 s dalla fine dell'attesa l'ingresso
   SI DISEGNA (>0 disegni: il blocco non resta acceso); nessun errore di pagina.
   ROSSO __CPM_NO_G1237: deve disegnare sotto l'attesa (>0), o il braccio rosso non prova niente.
   La durata dell'attesa si stampa e non si giudica (scheda grafica software, varia fra giri: misurata 14,6-17,1 s rosso, 10,0-12,4 verde). */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const CPU = +(process.env.CPM_CPU || 2);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = {};
for (const rosso of [false, true]) {
  const br = rosso ? 'rosso' : 'verde';
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((R0) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_WALKTEST74 = 1; if (R0) window.__CPM_NO_G1237 = 1;
    const D = window.__D1237 = { sotto: 0, dopo: 0, inizio: null, fine: null }; let vista = false;
    setInterval(() => { const a = !!document.querySelector('[data-cpm="attesa703"]'); if (a && !vista) { vista = true; D.inizio = performance.now(); } if (!a && vista && D.fine == null) D.fine = performance.now(); }, 50);
    for (const C of [WebGL2RenderingContext, WebGLRenderingContext]) { const P = C.prototype; if (P.__w1237) continue; P.__w1237 = 1;
      for (const m of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) { const O = P[m]; if (!O) continue;
        P[m] = function () { if (!this.getParameter(this.FRAMEBUFFER_BINDING)) { const V = window.__CPM_ATT703V; if (document.querySelector('[data-cpm="attesa703"]') && !(V && V.tolta != null)) { D.sotto++; if (!(V && V.disegnata != null)) D.prima = (D.prima | 0) + 1; } else if (D.fine != null && performance.now() - D.fine < 5000) D.dopo++; } return O.apply(this, arguments); }; } } }, rosso);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const clic = (s) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, s);
  let r = null; for (let k = 0; k < 10 && r !== true; k++) { r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(800); }
  for (let k = 0; k < 120; k++) { if ((await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE())) === 'formations') break; await clic('Vedi le formazioni|Gioca la partita'); await sleep(500); }
  await clic('Ingresso in campo');
  const t0 = Date.now(); let D = null;
  while (Date.now() - t0 < 60000) { await sleep(1000); D = await page.evaluate(() => window.__D1237); if (D.fine != null && performance.now() - D.fine > 5500) break; }
  D = await page.evaluate(() => ({ ...window.__D1237, ora: performance.now(), fase: window.__CPM_PHASE && window.__CPM_PHASE() }));
  esiti[br] = { D, errs };
  console.log(br, `attesa ${D.inizio == null ? 'mai vista' : D.fine == null ? 'mai tolta' : ((D.fine - D.inizio) / 1000).toFixed(1) + ' s'} · disegni sotto l'attesa ${D.sotto} (prima che sia disegnata ${D.prima | 0}) · nei 5 s dopo ${D.dopo} · fase ${D.fase}`, errs.length ? 'errori ' + errs.join(' | ') : '');
  await ctx.close();
}
await b.close(); srv.close();
const v = esiti.verde.D, r = esiti.rosso.D, fail = [];
if (v.inizio == null || r.inizio == null) fail.push('non giudicato: l\'attesa non e\' mai comparsa');
else {
  if (v.fine == null) fail.push('verde: l\'attesa non si e\' tolta');
  if (v.sotto !== 0) fail.push(`verde: ${v.sotto} disegni sotto l'attesa`);
  if (!(v.dopo > 0)) fail.push('verde: nessun disegno dopo l\'attesa (il blocco resta acceso)');
  if (!(r.sotto > 0)) fail.push('rosso: nessun disegno sotto l\'attesa, il braccio rosso non prova niente');
  if (esiti.verde.errs.length || esiti.rosso.errs.length) fail.push('errori di pagina');
}
console.log(fail.length ? '❌ avvio-1237 ROSSO: ' + fail.join(' · ') : `✅ avvio-1237 VERDE: 0 disegni sotto l'attesa (rosso ${r.sotto}), ingresso disegnato dopo (${v.dopo}); attesa ${((v.fine - v.inizio) / 1000).toFixed(1)} s contro ${r.fine ? ((r.fine - r.inizio) / 1000).toFixed(1) : '?'} s (non giudicata)`);
process.exit(fail.length ? 1 : 0);
