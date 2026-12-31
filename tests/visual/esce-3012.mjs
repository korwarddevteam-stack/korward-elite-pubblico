#!/usr/bin/env node
/* [bug 30/12 · foto di Antonio, Derby 82' a 384 px: «quando l'eroe esce, la schermata sale sopra per fare spazio a salta il fischio
   finale. E' un brutto gradino»] GUARDIANO «all'uscita dell'eroe la schermata non si muove» — `npm run esce-3012`.
   Partita di carriera vera (salvataggio save-1540-partita-chiave, corpi spenti: si giudica la geometria del DOM). Al minuto 6 mette
   la partita in pausa, misura ogni [data-cpm] e la tela del campo, fa uscire l'eroe (__CPM_FORCE_SUBOFF: 'sub' sostituzione/infortunio,
   'rosso' espulsione) e misura di nuovo. Casi: 384x853 e 360x640, modo campo e modo salienti, sostituzione ed espulsione.
   Verde (ogni caso):
     A  nessun elemento presente prima e dopo cambia quota (testata, striscia, campo, tela, fascia della telecronaca...);
     B  modo campo: «Salta al fischio finale» c'e', «Salienti» no, e Salta sta nella fascia (stessa riga in cui stava Salienti);
        modo salienti: «Salta» non c'e' (la partita corre gia' al fischio), «Torna al campo» resta;
     C  nessuna linguetta «esce»/«espulsione» (sovra1987) sopra la striscia: l'uscita la dice il cartello «Sostituito/Espulso al»;
     D  il cartello «Sostituito/Espulso al» sfuma (opacita' < 0,1 dopo 6,5 s) e non copre piu' portiere e targa.
   ROSSO window.__CPM_NO_GESCE3012 (384x853): torna il comportamento di prima e devono cadere A (modo campo: Salienti sale; modo
   salienti: il campo si accorcia) e C (linguetta doppia). Uscita 0 solo se verde E rosso tornano. CPM_FOTO=1 scrive
   out/esce-3012/<caso>-prima|dopo.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const OUT = 'out/esce-3012'; const FOTO = !!process.env.CPM_FOTO; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const base = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
base.player.coachPactSeason = base.player.season; base.player.tutorialDone = true;
/* elementi che nascono o cambiano da soli nel minuto (coro, linguette, voci): non giudicano A */
/* com661-testo e' la riga della telecronaca: cambia testo e quindi altezza dentro la sua fascia, che resta ferma */
const VIVI = /^(coro|coro-pill|sovra1987|voci|uscito1372|salta|salienti476|com661-testo|pillola-esito)$/;/* pillola-esito: la pillola dell esito di una giocata, che si spegne da sola */
const CASI = [
  { k: '384-campo-sub', w: 384, h: 853, sal: false, perche: 'sub' },
  { k: '384-salienti-sub', w: 384, h: 853, sal: true, perche: 'sub' },
  { k: '360-campo-rosso', w: 360, h: 640, sal: false, perche: 'rosso' },
  { k: '360-salienti-rosso', w: 360, h: 640, sal: true, perche: 'rosso' },
  { k: 'R-384-campo-sub', w: 384, h: 853, sal: false, perche: 'sub', rosso: true },
  { k: 'R-384-salienti-sub', w: 384, h: 853, sal: true, perche: 'sub', rosso: true },
];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function caso(c) {
  const ctx = await b.newContext({ viewport: { width: c.w, height: c.h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); const errori = [];
  page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; if (r) window.__CPM_NO_GESCE3012 = 1;
    localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-match-speed', '2'); }, [base, !!c.rosso]);
  const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
  const rect = () => page.evaluate(() => { const o = {}; for (const e of document.querySelectorAll('[data-cpm]')) { const k = e.getAttribute('data-cpm'); if (o[k]) continue;
      const q = e.getBoundingClientRect(); if (q.height < 2 || q.width < 2) continue; o[k] = [Math.round(q.top), Math.round(q.bottom), Math.round(q.left), Math.round(q.right)]; }
    const cv = document.querySelector('[data-cpm="vista2d"] canvas') || document.querySelector('[data-cpm="campo2d"] canvas'); if (cv) { const q = cv.getBoundingClientRect(); o['#tela'] = [Math.round(q.top), Math.round(q.bottom), Math.round(q.left), Math.round(q.right)]; }
    const sv = [...document.querySelectorAll('[data-cpm="sovra1987"]')].map(e => e.getAttribute('data-k'));
    const sa = document.querySelector('[data-cpm="salta"]'); const sl = document.querySelector('[data-cpm="salienti476"]');
    return { o, sv, salta: sa ? (sa.textContent || '').trim() : null, sal: sl ? (sl.textContent || '').trim() : null }; });
  const R = { k: c.k, errori };
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
    for (let i = 0; i < 60; i++) { if (await page.evaluate(() => !!document.querySelector('[data-cpm="prepartita23"]'))) break;
      await premi('^Continua') || await premi('^«') || await premi('^(Chiudi|Annulla|Salta|Rimanda a dopo|Avanti)') || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"]'); if (x) x.click(); }); await sleep(600); }
    await sleep(900); await premi('^Gioca la partita');
    const t0 = Date.now(); let f, m = 0;
    while (Date.now() - t0 < 240000) { [f, m] = await page.evaluate(() => [window.__CPM_PHASE && window.__CPM_PHASE(), window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0]);
      if (f === 'playing' && m >= 6) break;
      await premi(f === 'hl_choose' ? 'rischi|sicura' : f === 'hl_result' ? '^(Continua|Avanti)' : '^(Salta l.ingresso|Salta ingresso|Salta la guida|Scendi in campo|Ho capito|Avanti|Continua)'); await sleep(200); }
    R.min = m; R.fase = f;
    if (c.sal) { await page.evaluate(() => { const x = document.querySelector('[data-cpm="salienti476"]'); if (x) x.click(); });
      /* nei salienti si giudica il gioco fluido fra due momenti («Si va al prossimo momento»), non l'attesa di una scena gia' annunciata */
      await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing' && /prossimo momento/.test((document.querySelector('[data-cpm="solo-253-testo"]') || {}).textContent || ''), null, { timeout: 90000, polling: 50 }).catch(() => {}); }
    await page.evaluate(() => window.__CPM_PAUSE && window.__CPM_PAUSE(true)); await sleep(300);
    R.testo = await page.evaluate(() => ((document.querySelector('[data-cpm="solo-253-testo"]') || {}).textContent || '').trim());
    const a = await rect(); if (FOTO) await page.screenshot({ path: `${OUT}/${c.k}-prima.png` });
    R.modo = await page.evaluate(() => { const x = document.querySelector('[data-cpm="salienti476"]'); return x ? x.getAttribute('data-modo') : null; });
    const FILM = process.env.CPM_FILM;/* CPM_FILM=<cartella>: fotogrammi prima e dopo l'uscita, per il video da far vedere */
    if (FILM) { fs.mkdirSync(`${FILM}/${c.k}`, { recursive: true }); let n = 0; const scatta = async () => page.screenshot({ path: `${FILM}/${c.k}/${String(n++).padStart(3, '0')}.png` });
      for (let i = 0; i < 8; i++) { await scatta(); await sleep(120); }
      await page.evaluate(k => window.__CPM_FORCE_SUBOFF(k), c.perche); for (let i = 0; i < 24; i++) { await scatta(); await sleep(120); } }
    else { await page.evaluate(k => window.__CPM_FORCE_SUBOFF(k), c.perche); await sleep(1500); }
    const d = await rect(); if (FOTO) await page.screenshot({ path: `${OUT}/${c.k}-dopo.png` });
    R.fase2 = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE());
    R.spariti = Object.keys(a.o).filter(k => !VIVI.test(k) && !d.o[k]);/* [bug 31/12] i tasti velocita' della 829 sparivano all'uscita */
    R.mossi = {}; for (const k of Object.keys(a.o)) if (!VIVI.test(k) && d.o[k] && (a.o[k][0] !== d.o[k][0] || a.o[k][1] !== d.o[k][1])) R.mossi[k] = [a.o[k].join(), d.o[k].join()];
    if (a.o.salienti476 && d.o.salienti476 && (a.o.salienti476[0] !== d.o.salienti476[0] || a.o.salienti476[1] !== d.o.salienti476[1])) R.mossi.salienti476 = [a.o.salienti476.join(), d.o.salienti476.join()];
    R.salta = d.salta; R.sal = d.sal; R.saltaR = d.o.salta || null; R.salPrima = a.o.salienti476 || null;
    R.sv = d.sv.filter(x => x === 'esce' || x === 'espulsione');
    await sleep(6500);
    R.cartello = await page.evaluate(() => { const e = document.querySelector('[data-cpm="uscito1372"]'); return e ? +getComputedStyle(e).opacity : null; });
  } catch (e) { R.err = String(e && e.message || e).slice(0, 200); }
  await ctx.close(); return R;
}

const ris = [];
const SOLO = (process.env.CPM_SOLO || '').split(',').filter(Boolean);/* CPM_SOLO=384-campo-sub,R-384-campo-sub: solo quei casi (per il video) */
const CASI2 = SOLO.length ? CASI.filter(c => SOLO.includes(c.k)) : CASI;
for (let i = 0; i < CASI2.length; i += 3) ris.push(...await Promise.all(CASI2.slice(i, i + 3).map(caso)));
await b.close(); srv.close();
const ko = [], koR = [];
for (const r of ris) {
  const c = CASI.find(x => x.k === r.k);
  console.log(`  [${r.k}] min ${r.min} modo ${r.modo} · mossi ${JSON.stringify(r.mossi)} · spariti ${JSON.stringify(r.spariti || [])} · salta ${r.salta ? 'si' : 'no'} · salienti ${r.sal ? '«' + r.sal + '»' : 'no'} · linguette ${JSON.stringify(r.sv)} · cartello ${r.cartello}${r.err ? ' · ERRORE ' + r.err : ''}${r.errori.length ? ' · pagina: ' + r.errori.join(' | ') : ''}`);
  const L = c.rosso ? koR : ko;
  if (r.err || r.errori.length || r.fase !== 'playing') { L.push(`${r.k}: non giudicato (${r.err || r.errori.join(' | ') || r.fase})`); continue; }
  if (r.fase2 !== 'playing') { L.push(`${r.k}: dopo l'uscita fase ${r.fase2} (non giudicato)`); continue; }
  if (c.sal && !/prossimo momento/.test(r.testo || '')) { L.push(`${r.k}: nei salienti non si e' visto il gioco fluido («${r.testo}», non giudicato)`); continue; }
  if (r.modo !== (c.sal ? 'salienti' : '2d')) { L.push(`${r.k}: modo ${r.modo}, atteso ${c.sal ? 'salienti' : '2d'} (non giudicato)`); continue; }
  if (c.rosso) continue;
  if (Object.keys(r.mossi).length) ko.push(`${r.k} A: si spostano ${Object.keys(r.mossi).join(', ')}`);
  if ((r.spariti || []).length) ko.push(`${r.k} A: spariscono ${r.spariti.join(', ')}`);
  if (!c.sal) { if (!r.salta) ko.push(`${r.k} B: manca «Salta»`); if (r.sal) ko.push(`${r.k} B: «Salienti» ancora a schermo`);
    if (r.saltaR && r.salPrima && Math.abs((r.saltaR[0] + r.saltaR[1]) - (r.salPrima[0] + r.salPrima[1])) / 2 > 2) ko.push(`${r.k} B: Salta non sta nella riga di Salienti (${r.saltaR} contro ${r.salPrima})`); }
  else { if (r.salta) ko.push(`${r.k} B: «Salta» a schermo nei salienti`); if (!r.sal) ko.push(`${r.k} B: manca «Torna al campo»`); }
  if (r.sv.length) ko.push(`${r.k} C: linguetta ${r.sv.join(',')} sopra la striscia`);
  if (r.cartello != null && r.cartello >= 0.1) ko.push(`${r.k} D: cartello ancora a opacita' ${r.cartello}`);
}
/* il rosso: nel modo campo Salienti sale (o si sposta altro) e c'e' la linguetta doppia; nei salienti si accorcia il campo */
for (const r of ris.filter(x => CASI.find(c => c.k === x.k).rosso)) {
  const c = CASI.find(x => x.k === r.k); if (koR.some(s => s.startsWith(r.k + ':'))) continue;
  const caduto = Object.keys(r.mossi).length > 0;
  if (!caduto) koR.push(`${r.k}: col rosso non si sposta niente (il guardiano non vede il difetto)`);
  if (!c.sal && !r.sv.length) koR.push(`${r.k}: col rosso nessuna linguetta doppia`);
}
console.log(ko.length ? '✗ VERDE rosso:\n  ' + ko.join('\n  ') : '✓ verde: all\'uscita dell\'eroe nulla si sposta, un tasto solo, un avviso solo');
console.log(koR.length ? '✗ ROSSO non caduto:\n  ' + koR.join('\n  ') : '✓ rosso (__CPM_NO_GESCE3012): il gradino e la linguetta doppia tornano');
process.exit(ko.length || koR.length ? 1 : 0);
