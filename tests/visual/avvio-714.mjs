#!/usr/bin/env node
/* [giro 714 PO-936 + PO-937] GUARDIANO «la partita si prepara sulle formazioni».
   Percorso del gioco vero (__CPM_COMEVERO703), corpi accesi, telefono 412x915. Quattro prove per braccio, ognuna su pagina nuova:
     ING   sosta di CPM_SOSTA ms (12 s) sulle formazioni, poi «Ingresso in campo»:
           P1 prima del clic la scena e' GIA' montata e compilata (__CPM_HYPER_COMPILED74, canvas presente) e la schermata
              delle formazioni resta quella a vista (la scena e' fuori schermo);
           P2 clic → scena pronta (walkout, compilata, attesa tolta) in meno della meta' del tempo del braccio rosso;
           P3 l'ingresso si gioca davvero: la fase passa da sola a «playing» (fine naturale dell'ingresso) entro 90 s;
     SALTA stessa sosta, «Salta l'ingresso»: si arriva a «playing» col cronometro che corre (minuto >= 1), nessun errore;
     BACK  stessa sosta, «Indietro» (pre-partita) con la scena preparata: la scena si smonta (nessuna tela), nessun errore; si torna
           sulle formazioni, si aspetta di nuovo e «Ingresso in campo» porta all'ingresso pronto;
     INVIO stessa sosta, tasto Invio sulle formazioni (PC, PO-937): l'attesa del giro 703 e' DISEGNATA entro 400 ms (fotogramma
           dopo l'inserimento: un'attesa inserita nello stesso compito del montaggio della scena e' nel DOM ma non a schermo)
           e la partita arriva all'ingresso.
   ROSSO (__CPM_NO_G714): scena montata solo al clic e Invio senza attesa → il guardiano deve dire ROSSO.
   Tempi del banco (grafica software): si confrontano i due bracci, i valori assoluti del telefono non si giudicano qui.
   Uscita 0 solo se verde E rosso. CPM_PROVE=ING,SALTA,INVIO per scegliere le prove. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SOSTA = +(process.env.CPM_SOSTA || 12000);
const PROVE = (process.env.CPM_PROVE || 'ING,SALTA,INVIO,BACK').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function prova(tipo, extra) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page); const out = { tipo };
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  try {
    await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_W720 = { n: 0, log: [] }; window.__CPM_WALK245 = [];/* [giro 1460] pezzi della preparazione e tempo di scena dell'ingresso */ Object.assign(window, o.x, o.e); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, x: extra, e: process.env.CPM_EXTRA ? JSON.parse(process.env.CPM_EXTRA) : {} });/* CPM_EXTRA: solo sonda (es. __CPM_PRE714MS enorme = Invio senza scena preparata) */
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await page.evaluate(() => window.__CPM_CAREER.playMatch());
    const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
    for (let k = 0; k < 40; k++) { if ((await fase()) === 'formations') break; await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && /Vedi le formazioni|Gioca la partita|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(700); }
    out.formazioni = (await fase()) === 'formations';
    await sleep(SOSTA);
    /* [giro 1460 · PO-1687] P1 non giudica a 12 s di parete: sul runner (Chrome 161, grafica simulata ~2x piu' lenta) la preparazione a
       pezzi lavora ancora. Si aspetta finche' arrivano pezzi nuovi (__CPM_W720), fino a 90 s; ferma 10 s senza pezzi = finita o bloccata,
       e si giudica. Col rosso (__CPM_NO_G714) non parte nessun pezzo: si esce subito. */
    { const tP = Date.now(); while (Date.now() - tP < 90000) { const w = await page.evaluate(() => { const W = window.__CPM_W720, L = W && W.log; return { c: window.__CPM_HYPER_COMPILED74 === true && !!document.querySelector('canvas'), u: L && L.length ? performance.now() - L[L.length - 1][2] : 1e9 }; }).catch(() => null);
        if (!w || w.c || w.u > 10000) break; await sleep(500); }
      out.prepExtra = Date.now() - tP; }
    out.prima = await page.evaluate(() => { const c = document.querySelector('canvas'); const r = c ? c.getBoundingClientRect() : null;
      const btn = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && (b.textContent || '').includes('Ingresso in campo'));
      return { comp: window.__CPM_HYPER_COMPILED74 === true, canvas: !!c, canvasVisibile: !!(r && r.right > 0 && r.left < innerWidth && getComputedStyle(c).visibility !== 'hidden'), tastoVisibile: !!btn, fase: window.__CPM_PHASE && window.__CPM_PHASE() }; });
    if (tipo === 'BACK') {
      await page.evaluate(() => { const x = document.querySelector('[data-cpm="indietro294"]'); if (x) x.click(); }); await sleep(3000);
      out.dopoIndietro = await page.evaluate(() => { const c = document.querySelector('canvas'); const r = c ? c.getBoundingClientRect() : null; return { fase: window.__CPM_PHASE && window.__CPM_PHASE(), canvas: !!c, canvasVisibile: !!(r && r.right > 0 && r.left < innerWidth && getComputedStyle(c).visibility !== 'hidden') }; });/* [giro 1460] dal giro 1251 la scena nascosta si prepara gia' sul pre-partita: dopo Indietro la tela puo' esserci, ma non si deve vedere */
      for (let k = 0; k < 20; k++) { if ((await fase()) === 'formations') break; await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && /Vedi le formazioni|Gioca la partita|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(500); }
      await sleep(SOSTA); }
    await page.evaluate((tipo) => { const T = window.__G714 = { t0: 0, vista: null };
      const mo = new MutationObserver(() => { if (T.vista == null && document.querySelector('[data-cpm="attesa703"]')) { T.vista = -1; requestAnimationFrame(() => setTimeout(() => { T.vista = performance.now() - T.t0; }, 0)); } });/* nel DOM non basta: conta il fotogramma DISEGNATO (rAF + compito dopo), che un montaggio sincrono ritarda */
      mo.observe(document.body, { childList: true, subtree: true });
      T.t0 = performance.now();
      if (tipo === 'INVIO') { T.trovato = true; return; }/* il tasto vero lo preme la sonda (page.keyboard), subito dopo */
      const re = tipo === 'SALTA' ? "Salta l'ingresso" : 'Ingresso in campo';
      const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && (b.textContent || '').includes(re)); T.trovato = !!x; if (x) x.click(); }, tipo);
    if (tipo === 'INVIO') { try { await page.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); window.__G714.t0 = performance.now(); }); await page.keyboard.press('Enter'); } catch (e) {} }
    const t0 = Date.now(); out.prontoMs = null; out.playingMs = null; out.min = 0; out.fermaMs = 0; let wUlt = -1, tUlt = Date.now();/* [giro 1223] il compito piu' lungo visto dalla sonda dopo il clic: una lettura dello stato che non torna = pagina ferma */
    /* [giro 1460] l'ingresso si giudica sul TEMPO DI SCENA (__CPM_WALK245, come tocco-720 giro 1424): col 161 23 s di scena durano 100-110 s
       di parete, sul runner di piu'. Si aspetta finche' la scena avanza (tetto 600 s); ferma 45 s = «l'ingresso si ferma». */
    while (Date.now() - t0 < (tipo === 'ING' ? 600000 : 60000)) { await sleep(300);
      if (tipo === 'ING' && process.env.CPM_ROSSO1460) await page.evaluate(() => { window.__CPM_GLB_READY = false; }).catch(() => {});/* rosso 1460: ingresso trattenuto al tunnel (giro 74) = scena ferma */
      if (tipo === 'ING') { const w = await page.evaluate(() => { const L = window.__CPM_WALK245; return L && L.length ? L[L.length - 1].t : -1; }).catch(() => null);
        if (w != null && w !== wUlt) { wUlt = w; tUlt = Date.now(); } out.scena = wUlt; if (out.prontoMs != null && Date.now() - tUlt > 45000) { out.ferma = 1; break; } }
      const _q1223 = Date.now(); const s = await page.evaluate(() => ({ f: window.__CPM_PHASE && window.__CPM_PHASE(), c: window.__CPM_HYPER_COMPILED74 === true, a: !!document.querySelector('[data-cpm="attesa703"]'), m: (typeof window.__CPM_CLOCK === 'function' ? window.__CPM_CLOCK() : window.__CPM_CLOCK) | 0 })).catch(() => null);
      out.fermaMs = Math.max(out.fermaMs, Date.now() - _q1223);
      if (!s) continue;
      if (out.prontoMs == null && (s.f === 'walkout' || s.f === 'playing') && s.c && !s.a) out.prontoMs = Date.now() - t0;
      if (out.playingMs == null && s.f === 'playing') out.playingMs = Date.now() - t0;
      out.min = s.m; out.fase = s.f;
      if (tipo === 'ING' && out.playingMs != null) break;
      if (tipo === 'SALTA' && s.f === 'playing' && s.m >= 1) break;
      if ((tipo === 'INVIO' || tipo === 'BACK') && out.prontoMs != null) break; }
    out.g = await page.evaluate(() => ({ trovato: window.__G714.trovato, vista: window.__G714.vista == null ? null : Math.round(window.__G714.vista) }));
  } catch (e) { out.errore = String(e.message).slice(0, 160); }
  out.errori = errs.slice(0, 3); await ctx.close(); return out;
}
const V = {}, R = {}; const ROSSO1223 = !!process.env.CPM_ROSSO1223;/* [giro 1223] rosso del giro: __CPM_NO_G1223 nel braccio verde, che deve cadere su P4 */
if (process.env.CPM_ROSSO1460) { const i = await prova('ING', { __CPM_COMEVERO703: 1 }); console.log('ROSSO1460 ING ' + JSON.stringify({ scena: i.scena, ferma: i.ferma, fase: i.fase, playingMs: i.playingMs, prepExtra: i.prepExtra }));
  const ok = i.playingMs == null && !!i.ferma; console.log(ok ? '✅ PASS rosso 1460: con l\'ingresso trattenuto la sonda dice «si ferma»' : '❌ FAIL rosso 1460: la sonda non vede la scena ferma'); await b.close(); srv.close(); process.exit(ok ? 0 : 1); }
for (const p of PROVE) { V[p] = await prova(p, ROSSO1223 ? { __CPM_COMEVERO703: 1, __CPM_NO_G1223: 1 } : { __CPM_COMEVERO703: 1 }); if (ROSSO1223) continue; R[p] = await prova(p, { __CPM_COMEVERO703: 1, __CPM_NO_G714: 1 }); }
await b.close(); srv.close();
const giudica = (X, rif) => { const m = [];
  for (const p of PROVE) { const x = X[p]; if (!x) continue; if (x.errore) m.push(p + ' errore ' + x.errore); if (x.errori && x.errori.length) m.push(p + ' errori di pagina ' + x.errori[0]);
    if (!x.formazioni) m.push(p + ' formazioni non raggiunte'); if (!(x.g && x.g.trovato)) m.push(p + ' tasto non trovato'); }
  const i = X.ING; if (i) {
    if (!(i.prima && i.prima.comp && i.prima.canvas)) m.push('P1 scena non preparata prima del clic');
    if (i.prima && (i.prima.canvasVisibile || !i.prima.tastoVisibile)) m.push('P1 la scena preparata si vede sopra le formazioni');
    if (i.prontoMs == null) m.push('P2 scena mai pronta'); else if (rif && rif.ING && rif.ING.prontoMs != null && !(i.prontoMs < rif.ING.prontoMs / 2)) m.push('P2 ' + i.prontoMs + ' ms, non meno della meta\' di ' + rif.ING.prontoMs);
    if (i.playingMs == null) m.push(i.ferma ? 'P3 l\'ingresso si ferma (scena immobile a ' + i.scena + ' s, fase ' + i.fase + ')' : 'P3 l\'ingresso non finisce (fase ' + i.fase + ')');
    if (i.fermaMs > 15000) m.push('P4 pagina ferma ' + Math.round(i.fermaMs / 1000) + ' s dopo il clic'); }/* [giro 1223] la clonazione dei corpi serializzava il rig del bambino (trame -> toDataURL): 146 s */
  const s = X.SALTA; if (s && !(s.fase === 'playing' && s.min >= 1)) m.push('SALTA non arriva al gioco (fase ' + s.fase + ', minuto ' + s.min + ')');
  const k = X.BACK; if (k) { if (!(k.dopoIndietro && k.dopoIndietro.fase === 'matchday' && !k.dopoIndietro.canvasVisibile)) m.push('BACK dopo Indietro ' + JSON.stringify(k.dopoIndietro)); if (k.prontoMs == null) m.push('BACK non si entra in campo dopo il ritorno'); if (!(k.prima && k.prima.comp)) m.push('BACK scena non ripreparata al ritorno'); }
  const n = X.INVIO; if (n) { if (n.g.vista == null || n.g.vista > 400) m.push('INVIO attesa non disegnata entro 400 ms (' + (n.g.vista == null ? 'mai' : n.g.vista + ' ms') + ')'); if (n.prontoMs == null) m.push('INVIO non si entra in campo'); }
  return m; };
const mV = giudica(V, R), mR = giudica(R, null);
for (const p of PROVE) { const f = x => JSON.stringify({ fermaMs: x.fermaMs, dopoIndietro: x.dopoIndietro, prima: x.prima, attesaMs: x.g && x.g.vista, prepExtra: x.prepExtra, scena: x.scena, prontoMs: x.prontoMs, playingMs: x.playingMs, fase: x.fase, min: x.min, err: x.errori, e: x.errore }); console.log('VERDE ' + p + ' ' + f(V[p])); if (R[p]) console.log('ROSSO ' + p + ' ' + f(R[p])); }
const verde = mV.length === 0, rosso = mR.length > 0;
console.log('braccio verde: ' + (verde ? 'VERDE' : 'ROSSO · ' + mV.join(' · ')));
console.log('braccio rosso (__CPM_NO_G714): ' + (rosso ? 'ROSSO come atteso · ' + mR.slice(0, 3).join(' · ') : 'VERDE: il guardiano non distingue'));
if (ROSSO1223) { const ok = mV.some(x => /^P4 /.test(x)); console.log(ok ? '✅ PASS rosso 1223: col rig enumerabile la pagina si ferma all\'ingresso' : '❌ FAIL rosso 1223: la sonda non vede la pagina ferma'); process.exit(ok ? 0 : 1); }
console.log('AVVIO-714 ' + (verde && rosso ? 'VERDE' : 'ROSSO'));
process.exit(verde && rosso ? 0 : 1);
