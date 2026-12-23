#!/usr/bin/env node
/* [giro 720 PO-950] GUARDIANO «il tasto risponde anche mentre la partita si prepara sulle formazioni».
   Percorso del gioco vero (__CPM_COMEVERO703), corpi accesi, telefono 412x915, pagina nuova per prova. Due prove per braccio:
     PREP  nessun tocco: dall'arrivo sulle formazioni alla preparazione finita (__CPM_PRECOMP769 e __CPM_HYPER_COMPILED74, entro 45 s)
           il compito piu' lungo del filo principale (PerformanceObserver longtask) resta sotto CPM_MAXLUNGO (1800 ms);
     TOCCO clic VERO su «Ingresso in campo» a CPM_ISTANTE ms (2500) dall'arrivo, cioe' a preparazione in corso: il clic e' gestito
           entro 1000 ms dal dito (timeStamp dell'evento), l'attesa del 703 e' disegnata entro 1500 ms, la scena arriva pronta
           (walkout, compilata, attesa tolta) entro 40 s e l'ingresso finisce da solo («playing» col tempo di scena che avanza: giro 1424).
   ROSSO (__CPM_NO_G720): preparazione in due blocchi da 4 s → il guardiano deve dire ROSSO.
   Tempi del banco (grafica software): soglie larghe, i valori del telefono non si giudicano qui. Uscita 0 solo se verde E rosso. */
/* [giro 720b] PRESTO  tocco a CPM_ISTANTE_P ms (1200) dalle formazioni: l'attesa «Si entra in campo» deve essere A SCHERMO entro CPM_DIS_P
   ms (700) dal dito (misurato col rimedio 285-415, senza 1022-1080: il primo corpo della formazione partiva prima del disegno). Braccio
   rosso B: __CPM_NO_G720B spegne solo il cedere al primo giro e deve far bocciare PRESTO.
   [giro 1051, PO-1254] I millisecondi dipendono dalla macchina: sul runner il pezzo indivisibile «formazione» dura 2,3 s (banco 1,2),
   sotto carico il verde e' rosso e da solo il rosso B non si vede (546 contro 492 ms). Ora si giudica COSA gira fra il dito e lo
   schermo, col testimone dei pezzi __CPM_W720: PRESTO e TOCCO verdi se nessun pezzo parte fra il clic gestito e l'attesa a schermo
   (rosso B: 2 pezzi, 1,3 s) e nessuno fra il dito e il clic; PREP verde se la preparazione gira a pezzi (rosso: nessun pezzo) e il
   compito piu' lungo resta sotto 1800 ms o entro 1,5 volte il pezzo indivisibile piu' lungo misurato nella stessa pagina. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const MAXL = +(process.env.CPM_MAXLUNGO || 1800), IST = +(process.env.CPM_ISTANTE || 2500), IST_P = +(process.env.CPM_ISTANTE_P || 1200), DIS_P = +(process.env.CPM_DIS_P || 700);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function prova(tipo, rosso, rossoB) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const out = { tipo, errori: [] }; page.on('pageerror', e => out.errori.push(String(e.message).slice(0, 120)));
  try {
    await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_COMEVERO703 = 1; window.__CPM_W720 = { n: 0, log: [] }; window.__CPM_WALK245 = [];/* [giro 1424] tempo di scena dell'ingresso */ if (o.r) window.__CPM_NO_G720 = 1; if (o.rb) window.__CPM_NO_G720B = 1;
      if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s));
      const T = window.__G720 = { L: [], ts: null, dis: null, pronto: null, pc: null, c74: null };
      try { new PerformanceObserver(l => { for (const e of l.getEntries()) T.L.push([e.startTime, e.duration]); }).observe({ entryTypes: ['longtask'] }); } catch (e) {}
      setInterval(() => { const t = performance.now(); if (T.pc == null && window.__CPM_PRECOMP769) T.pc = t; if (T.c74 == null && window.__CPM_HYPER_COMPILED74 === true) T.c74 = t; }, 50);
      addEventListener('pointerdown', e => { if (T.ts == null && /Ingresso in campo/.test((e.target && e.target.closest && e.target.closest('button') || {}).textContent || '')) { T.ts = e.timeStamp; T.gestito = performance.now();
        const mo = new MutationObserver(() => { if (T.dis == null && document.querySelector('[data-cpm="attesa703"]')) { T.dis = -1; requestAnimationFrame(() => setTimeout(() => { T.dis = performance.now(); }, 0)); } }); mo.observe(document.body, { childList: true, subtree: true });
        const iv = setInterval(() => { const f = window.__CPM_PHASE && window.__CPM_PHASE(); if (f === 'walkout' && window.__CPM_HYPER_COMPILED74 === true && !document.querySelector('[data-cpm="attesa703"]')) { T.pronto = performance.now(); clearInterval(iv); } }, 50); } }, true); }, { s: SAVE, r: rosso, rb: rossoB });
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await page.evaluate(() => window.__CPM_CAREER.playMatch());
    for (let k = 0; k < 40; k++) { if ((await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null)) === 'formations') break; await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && /Vedi le formazioni|Gioca la partita|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(250); }
    const tF = await page.evaluate(() => performance.now()); out.formazioni = (await page.evaluate(() => window.__CPM_PHASE())) === 'formations';
    if (tipo === 'PREP') {
      const t0 = Date.now(); while (Date.now() - t0 < 45000) { await sleep(300); const T = await page.evaluate(() => window.__G720); if (T.pc != null && T.c74 != null) break; }
      const T = await page.evaluate(() => window.__G720); const fine = T.pc != null && T.c74 != null ? Math.max(T.pc, T.c74) : null;
      out.finita = fine != null ? Math.round(fine - tF) : null; const LL = T.L.filter(x => x[0] > tF - 100 && (fine == null || x[0] < fine));
      out.maxLungo = Math.round(LL.reduce((m, x) => Math.max(m, x[1]), 0)); out.lunghi = LL.filter(x => x[1] > 500).map(x => [Math.round(x[0] - tF), Math.round(x[1])]);
      out.programmi = await page.evaluate(() => window.__CPM_PRECOMP769 && window.__CPM_PRECOMP769.programs);
      const W = await page.evaluate(() => window.__CPM_W720); out.pezzi = W.n; out.maxPezzo = W.max | 0; out.dove = W.dove || null;
    } else {
      const box = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && (b.textContent || '').includes('Ingresso in campo')); if (!x) return null; x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
      const resto = (tipo === 'PRESTO' ? IST_P : IST) - ((await page.evaluate(() => performance.now())) - tF); if (resto > 0) await sleep(resto);
      /* [giro 1051] PRESTO: il dito scende mentre la preparazione lavora davvero a pezzi (un pezzo appena finito), non a un istante fisso:
         se a 1,2 s la preparazione aspettava un caricamento, verde e rosso B erano identici (nessun pezzo pronto a partire) */
      if (tipo === 'PRESTO') out.aPezzi = await page.waitForFunction(() => { const W = window.__CPM_W720; const l = W && W.log; return !!(l && l.length >= 3 && performance.now() - l[l.length - 1][2] < 60); }, null, { timeout: 30000, polling: 10 }).then(() => true).catch(() => false);
      if (box) await page.mouse.click(box.x, box.y); else out.errore = 'tasto Ingresso non trovato';
      const t0 = Date.now(); while (Date.now() - t0 < 40000) { await sleep(300); const T = await page.evaluate(() => window.__G720).catch(() => null); if (T && T.pronto != null && T.dis > 0) break; }
      const T = await page.evaluate(() => window.__G720);
      out.clicMs = T.ts != null ? Math.round(T.ts - tF) : null; out.gestito = T.ts != null ? Math.round(T.gestito - T.ts) : null; out.disegnata = T.dis > 0 ? Math.round(T.dis - T.ts) : null; out.pronto = T.pronto != null ? Math.round(T.pronto - T.ts) : null;
      /* [giro 1051] pezzi della preparazione (testimone __CPM_W720: [chi, ms, fine]) partiti dopo il dito e prima del clic gestito, e dopo il clic e prima dell'attesa a schermo */
      if (T.ts != null) { const P = (await page.evaluate(() => window.__CPM_W720.log)).map(x => ({ k: x[0], st: x[2] - x[1] })); out.pezziAlClic = P.filter(x => x.st >= T.ts && x.st < T.gestito).length; out.pezziPrimaAttesa = T.dis > 0 ? P.filter(x => x.st >= T.gestito && x.st < T.dis).map(x => x.k) : null; out.pezziDopo = T.dis > 0 ? P.filter(x => x.st >= T.dis).length : null; }
      /* [giro 1424 · PO-1651] «l'ingresso finisce da solo» si giudica sul TEMPO DI SCENA (regola dei controlli instabili, PO-311), non su 180 s di
         parete: col Chrome 161 del runner la pagina disegna ~1,8 fotogrammi al secondo durante l'ingresso (158 del banco: ~3,2) e la scena, che
         avanza al massimo di 0,05 s a fotogramma, finiva dopo 102-156 s qui e oltre i 180 s sul runner. Rosso = l'ingresso non arriva a «playing»
         con la scena FERMA (tempo di scena immobile per 45 s di parete) o oltre i 600 s. */
      if (out.pronto != null && tipo !== 'PRESTO') { const t1 = Date.now(); let ultimo = -1, tUlt = Date.now(); while (Date.now() - t1 < 600000) { await sleep(500);
        if (process.env.CPM_ROSSO1424) await page.evaluate(() => { window.__CPM_GLB_READY = false; }).catch(() => {});/* rosso 1424: l'ingresso trattenuto al tunnel (giro 74) = scena ferma */
        const st = await page.evaluate(() => { const L = window.__CPM_WALK245; return { f: window.__CPM_PHASE(), w: L && L.length ? L[L.length - 1].t : -1 }; }).catch(() => null); if (!st) continue; out.fase = st.f;
        if (st.w > ultimo) { ultimo = st.w; tUlt = Date.now(); } out.scena = +ultimo.toFixed(2);
        if (out.fase === 'playing') { out.playing = Math.round((Date.now() - t1) / 1000); break; }
        if (Date.now() - tUlt > 45000) { out.ferma = Math.round((Date.now() - t1) / 1000); break; } } }
    }
  } catch (e) { out.errore = String(e.message).slice(0, 160); }
  await ctx.close(); return out;
}
const giudica = X => { const m = [];
  const p = X.PREP; if (!p.formazioni) m.push('PREP formazioni non raggiunte'); if (p.finita == null) m.push('PREP preparazione non finita in 45 s'); if (!(p.pezzi >= 20)) m.push('PREP preparazione non a pezzi (' + p.pezzi + ' pezzi)'); else if (!(p.maxLungo <= Math.max(MAXL, 1.5 * p.maxPezzo))) m.push('PREP compito di ' + p.maxLungo + ' ms > ' + MAXL + ' e oltre 1,5 volte il pezzo piu\' lungo (' + p.maxPezzo + ' ms)');
  const t = X.TOCCO; if (t.gestito == null) m.push('TOCCO clic mai gestito'); else if (t.pezziAlClic > 0) m.push('TOCCO ' + t.pezziAlClic + ' pezzi partiti fra il dito e il clic gestito (' + t.gestito + ' ms)');
  if (t.disegnata == null) m.push('TOCCO attesa mai disegnata'); else if (t.pezziPrimaAttesa.length) m.push('TOCCO pezzi prima dell\'attesa a schermo: ' + t.pezziPrimaAttesa.join(',') + ' (' + t.disegnata + ' ms)');
  if (t.pronto == null) m.push('TOCCO scena mai pronta'); else if (!t.playing) m.push(t.ferma ? `TOCCO l'ingresso si ferma (scena immobile a ${t.scena} s, ${t.ferma} s dopo il pronto)` : `TOCCO l'ingresso non finisce in 600 s (scena a ${t.scena} s)`);
  const q = X.PRESTO; if (q) { if (q.gestito == null) m.push('PRESTO clic mai gestito'); if (q.disegnata == null) m.push('PRESTO attesa mai disegnata'); else if (q.pezziPrimaAttesa.length) m.push('PRESTO pezzi prima dell\'attesa a schermo: ' + q.pezziPrimaAttesa.join(',') + ' (' + q.disegnata + ' ms, tocco a ' + IST_P + ' ms)'); else if (!q.aPezzi || !(q.pezziDopo > 0)) m.push('PRESTO non giudicato: tocco non arrivato a preparazione in corso'); if (q.pronto == null) m.push('PRESTO scena mai pronta'); if (q.errore) m.push('PRESTO ' + q.errore); if (q.errori.length) m.push('PRESTO errori ' + q.errori.join(' | ')); }
  for (const x of [p, t]) { if (x.errore) m.push(x.tipo + ' ' + x.errore); if (x.errori.length) m.push(x.tipo + ' errori ' + x.errori.join(' | ')); }
  return m; };
if (process.env.CPM_ROSSO1424) { const t = await prova('TOCCO', false); console.log('ROSSO1424 TOCCO ' + JSON.stringify(t)); const ok = t.pronto != null && !t.playing && !!t.ferma;
  console.log(ok ? 'ROSSO1424 RICONOSCIUTO: con la scena ferma la sonda dice «l\'ingresso si ferma»' : 'ROSSO1424 NON RICONOSCIUTO'); await b.close(); srv.close(); process.exit(ok ? 0 : 1); }
const V = { PREP: await prova('PREP', false), TOCCO: await prova('TOCCO', false), PRESTO: await prova('PRESTO', false) };
const R = { PREP: await prova('PREP', true), TOCCO: await prova('TOCCO', true) };
const RB = { PREP: V.PREP, TOCCO: V.TOCCO, PRESTO: await prova('PRESTO', false, true) };/* [720b] solo il cedere al primo giro spento */
for (const [n, X] of [['VERDE', V], ['ROSSO', R]]) for (const k of ['PREP', 'TOCCO', 'PRESTO']) if (X[k]) console.log(n + ' ' + k + ' ' + JSON.stringify(X[k]));
console.log('ROSSO-B PRESTO ' + JSON.stringify(RB.PRESTO));
const mV = giudica(V), mR = giudica(R), mB = giudica(RB);
const verde = mV.length === 0, rosso = mR.length > 0 && mB.length > 0;
console.log('braccio verde: ' + (verde ? 'VERDE' : 'ROSSO · ' + mV.join(' · ')));
console.log('braccio rosso (__CPM_NO_G720): ' + (rosso ? 'ROSSO come atteso · ' + mR.slice(0, 3).join(' · ') : 'VERDE: il guardiano non distingue'));
await b.close(); srv.close();
console.log('braccio rosso B (__CPM_NO_G720B): ' + (mB.length ? 'ROSSO come atteso · ' + mB.join(' · ') : 'VERDE: il guardiano non vede il tocco presto'));
console.log('TOCCO-720 ' + (verde && rosso ? 'VERDE' : 'ROSSO'));
process.exit(verde && rosso ? 0 : 1);
