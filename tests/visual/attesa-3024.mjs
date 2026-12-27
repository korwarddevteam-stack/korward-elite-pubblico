/* [giro 3024 · PO-3251] guardiano: L'ATTESA «SI ENTRA IN CAMPO» DICE COSA STA FACENDO.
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
  await page.evaluate((R0) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_WALKTEST74 = 1; if (R0) window.__CPM_NO_G3024 = 1;
    const D = window.__D3024 = { camp: 0, conRiq: 0, passi: [], indietro: 0, falsi: 0, vecchio: 0, ult: null, inizio: null, fine: null }; let pP = 0, pC = 0;
    setInterval(() => { const a = document.querySelector('[data-cpm="attesa703"]'); if (!a) { if (D.inizio != null && D.fine == null) D.fine = performance.now(); return; } if (D.inizio == null) D.inizio = performance.now(); D.camp++;
      if (/Prepariamo lo stadio e le squadre/.test(a.textContent || '')) D.vecchio++;
      const r = a.querySelector('[data-cpm="avanz3024"]'); if (!r) return; D.conRiq++; const m = /Passo (\d) di 4 · (\d+)%/.exec(r.textContent || ''); if (!m) return; const p = +m[1], c = +m[2];
      if (p < pP || c < pC) D.indietro++; pP = p; pC = c; if (!D.passi.includes(p)) D.passi.push(p); D.ult = [p, c, (r.textContent || '').slice(0, 60)];
      const n = (window.__CPM_AV3024 || {}).n || {}; if (((n.prova | 0) + (n.compila | 0) + (n.texture | 0) > 0) !== (p === 4)) D.falsi++; }, 100); }, rosso);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const clic = (s) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, s);
  let r = null; for (let k = 0; k < 10 && r !== true; k++) { r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(800); }
  for (let k = 0; k < 120; k++) { if ((await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE())) === 'formations') break; await clic('Vedi le formazioni|Gioca la partita'); await sleep(500); }
  await clic('Ingresso in campo');
  const t0 = Date.now(); let D = null;
  let foto = false; while (Date.now() - t0 < 60000) { await sleep(1000); D = await page.evaluate(() => window.__D3024); if (!rosso && !foto && D.conRiq > 3 && D.fine == null) { foto = true; await page.screenshot({ path: 'out/attesa-3024-verde.png' }).catch(() => {}); } if (D.fine != null) break; }
  D = await page.evaluate(() => window.__D3024); esiti[br] = { D, errs };
  console.log(br, `attesa ${D.inizio == null ? 'mai vista' : D.fine == null ? 'mai tolta' : ((D.fine - D.inizio) / 1000).toFixed(1) + ' s'} · campioni ${D.camp} · col passo ${D.conRiq} · passi ${D.passi.join('>')} · indietro ${D.indietro} · passo falso ${D.falsi} · ultimo ${JSON.stringify(D.ult)}`, errs.length ? 'errori ' + errs.join(' | ') : '');
  await ctx.close();
}
await b.close(); srv.close();
const v = esiti.verde.D, r = esiti.rosso.D, fail = [];
if (v.inizio == null || r.inizio == null || v.camp < 5) fail.push('non giudicato: l\'attesa non e\' comparsa (o troppo breve per giudicarla)');
else {
  if (v.fine == null) fail.push('verde: l\'attesa non si e\' tolta in 60 s');
  if (v.conRiq < v.camp - 2) fail.push(`verde: il passo manca in ${v.camp - v.conRiq} campioni su ${v.camp}`);
  if (v.passi.length < 3) fail.push(`verde: solo ${v.passi.length} passi visti (${v.passi.join(',')})`);
  if (v.indietro) fail.push(`verde: ${v.indietro} volte passo o percentuale tornano indietro`);
  if (v.falsi > 2) fail.push(`verde: il passo mostrato non e' quello vero in ${v.falsi} campioni`);
  if (r.conRiq > 0 || !(r.vecchio > 0)) fail.push('rosso: il riquadro col passo c\'e\' anche col rosso, il braccio rosso non prova niente');
  if (esiti.verde.errs.length || esiti.rosso.errs.length) fail.push('errori di pagina');
}
console.log(fail.length ? '❌ attesa-3024 ROSSO: ' + fail.join(' · ') : `✅ attesa-3024 VERDE: passi ${v.passi.join('>')} in ${v.camp} campioni, mai indietro; col rosso la schermata di prima`);
process.exit(fail.length ? 1 : 0);
