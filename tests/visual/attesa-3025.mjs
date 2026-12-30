/* [giro 3025 · PO-3252] guardiano: SOTTO L'ATTESA «SI ENTRA IN CAMPO» LA PROVA VA A FETTE GRANDI, LA BARRA VIVE, LA PERCENTUALE ARRIVA IN FONDO.
   Stesso percorso di attesa-3024. VERDE: riflesso della barra presente e con l'animazione in corsa; percentuale vista oltre il 97% prima che
   l'attesa si tolga; fette della prova del primo fotogramma sotto l'attesa almeno un terzo in meno del rosso; nessun errore di pagina.
   Dal giro 3716 meta' della prova parte mentre si montano i corpi (voci 'semina', non 'prova'), in tutti e due i bracci: restavano 11 fette contro
   15 e il rapporto non misurava piu' il 3025 (rosso gia' sulla 817, attesa sana). Qui il 3716 e' spento in entrambi i bracci: 17 contro 29.
   ROSSO __CPM_NO_G3025: niente riflesso, percentuale ferma al 97%, fette come il giro 1467.
   (Sotto, la nota del giro 3024 da cui viene il percorso.)
   [giro 3024 · PO-3251] L'ATTESA «SI ENTRA IN CAMPO» DICE COSA STA FACENDO.
   Prova al buio sulla 7.999.746 (primo provino, processore x4): sotto l'attesa si vedevano solo una barretta che pulsa e il «Lo sapevi?», e
   sembrava bloccato. Ora l'attesa mostra il passo vero (modelli · squadre · panchina · luci dello stadio) e una percentuale.
   Percorso vero come avvio-1237 (banco v2 412x915, corpi accesi, __CPM_COMEVERO703 + __CPM_WALKTEST74), processore x2 (CPM_CPU),
   «Ingresso in campo» toccato subito. Un campione ogni 100 ms del riquadro dell'attesa.
   VERDE: il riquadro col passo c'e' in ogni campione dell'attesa; almeno 3 passi diversi; passo e percentuale non tornano mai indietro;
   il passo mostrato e' quello vero (pezzi della prova contati → passo 4); l'attesa si toglie entro 60 s; nessun errore di pagina.
   ROSSO __CPM_NO_G3024: nessun riquadro col passo (la schermata di prima), o il braccio rosso non prova niente. */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const CPU = +(process.env.CPM_CPU || 2);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = {};
for (const rosso of [false, true]) {
  const br = rosso ? 'rosso' : 'verde';
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((R0) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_NO_G3716 = 1;/* vedi sotto, giro 3716 */ if (R0) window.__CPM_NO_G3025 = 1; window.__CPM_W720 = { n: 0, log: [], pz: [] };
    const D = window.__D3024 = { camp: 0, conRiq: 0, passi: [], indietro: 0, falsi: 0, vecchio: 0, ult: null, inizio: null, fine: null, riflesso: 0, vivo: 0, pmax: 0, fette: 0 }; let pP = 0, pC = 0;
    new MutationObserver(() => { const x = document.querySelector('[data-cpm="avanz3024"]'); const m = x && /· (\d+)%/.exec(x.textContent || ''); if (m && +m[1] > D.pmax) D.pmax = +m[1]; }).observe(document.documentElement, { subtree: true, childList: true, characterData: true });/* ogni cambio del testo, non solo i campioni */
    setInterval(() => { const a = document.querySelector('[data-cpm="attesa703"]'); if (!a) { if (D.inizio != null && D.fine == null) D.fine = performance.now(); return; } if (D.inizio == null) D.inizio = performance.now(); D.camp++;
      if (/Prepariamo lo stadio e le squadre/.test(a.textContent || '')) D.vecchio++;
      const r = a.querySelector('[data-cpm="avanz3024"]'); const rf = a.querySelector('[data-cpm="riflesso3025"]'); if (rf) { D.riflesso++; if (/cpmRif3025/.test(rf.style.animation || '') && /infinite/.test(rf.style.animation || '') && [...document.querySelectorAll('style')].some(x => /@keyframes cpmRif3025/.test(x.textContent || ''))) D.vivo++;/* il banco spegne le animazioni (banco-v2): si giudica che l'animazione sia dichiarata, di sola trasformazione */ }
      const W = window.__CPM_W720; if (W && W.log) D.fette = W.log.filter(x => /^prova/.test(x[0]) && x[2] >= D.inizio).length;
      if (!r) return; D.conRiq++; const m = /Passo (\d) di 4 · (\d+)%/.exec(r.textContent || ''); if (!m) return; const p = +m[1], c = +m[2];
      if (p < pP || c < pC) D.indietro++; pP = p; pC = c; if (!D.passi.includes(p)) D.passi.push(p); if (c > D.pmax) D.pmax = c; D.ult = [p, c, (r.textContent || '').slice(0, 60)];
      const n = (window.__CPM_AV3024 || {}).n || {}; if (((n.prova | 0) + (n.compila | 0) + (n.texture | 0) > 0) !== (p === 4)) D.falsi++; }, 100); }, rosso);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const clic = (s) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, s);
  let r = null; for (let k = 0; k < 10 && r !== true; k++) { r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(800); }
  for (let k = 0; k < 120; k++) { if ((await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE())) === 'formations') break; await clic('Vedi le formazioni|Gioca la partita'); await sleep(500); }
  await clic('Ingresso in campo');
  const t0 = Date.now(); let D = null;
  let foto = false; while (Date.now() - t0 < 60000) { await sleep(1000); D = await page.evaluate(() => window.__D3024); if (!rosso && !foto && D.conRiq > 3 && D.fine == null) { foto = true; await page.screenshot({ path: 'out/attesa-3025-verde.png' }).catch(() => {}); } if (D.fine != null) break; }
  D = await page.evaluate(() => window.__D3024); esiti[br] = { D, errs };
  console.log(br, `riflesso ${D.riflesso}/${D.vivo} vivo · percentuale massima ${D.pmax} · fette della prova sotto l'attesa ${D.fette} · attesa ${D.inizio == null ? 'mai vista' : D.fine == null ? 'mai tolta' : ((D.fine - D.inizio) / 1000).toFixed(1) + ' s'} · campioni ${D.camp} · col passo ${D.conRiq} · passi ${D.passi.join('>')} · indietro ${D.indietro} · passo falso ${D.falsi} · ultimo ${JSON.stringify(D.ult)}`, errs.length ? 'errori ' + errs.join(' | ') : '');
  await ctx.close();
}
await b.close(); srv.close();
const v = esiti.verde.D, r = esiti.rosso.D, fail = [];
if (v.inizio == null || r.inizio == null || v.camp < 5 || !(r.fette > 0)) fail.push('non giudicato: attesa non vista o nessuna fetta della prova contata');
else {
  if (v.fine == null) fail.push('verde: l\'attesa non si e\' tolta in 60 s');
  if (!(v.riflesso > 0) || !(v.vivo > 0)) fail.push(`verde: riflesso della barra assente o fermo (${v.riflesso}/${v.vivo})`);
  if (!(v.pmax >= 100)) fail.push(`verde: la percentuale si ferma a ${v.pmax}`);
  if (!(v.fette <= r.fette * 2 / 3)) fail.push(`verde: fette della prova ${v.fette} contro ${r.fette} del rosso`);
  if (v.indietro) fail.push(`verde: la percentuale torna indietro ${v.indietro} volte`);
  if (r.riflesso > 0 || r.pmax > 97) fail.push('rosso: riflesso o percentuale oltre il 97 anche col rosso, il braccio rosso non prova niente');
  if (esiti.verde.errs.length || esiti.rosso.errs.length) fail.push('errori di pagina');
}
console.log(fail.length ? '❌ attesa-3025 ROSSO: ' + fail.join(' · ') : `✅ attesa-3025 VERDE: riflesso vivo, percentuale fino a ${v.pmax}, fette della prova ${v.fette} contro ${r.fette}`);
process.exit(fail.length ? 1 : 0);
