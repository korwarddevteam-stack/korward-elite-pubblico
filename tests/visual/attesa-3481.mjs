/* [giro 3481 · PO-3708, Antonio 28/12 «Si rendi anche meno vuota l'attesa»] guardiano: L'ATTESA «SI ENTRA IN CAMPO» MOSTRA LA SFIDA E LE FORMAZIONI.
   Stesso percorso di attesa-3024 (banco v2 412x915, corpi accesi, __CPM_COMEVERO703 + __CPM_WALKTEST74, processore x2 CPM_CPU),
   «Ingresso in campo» toccato subito. Un campione ogni 100 ms del riquadro dell'attesa.
   VERDE: la sfida (competizione, due stemmi, due nomi) e i due undici (11 + 11 righe, l'eroe una volta, in ambra) ci sono in ogni campione
   dopo la comparsa, che arriva entro 3 s dal tocco; la sfida non c'e' nei primi 0,7 s dal tocco (chi e' gia' pronto non vede lampeggiare niente, anche con «Riduci animazioni»), dopo
   1,4 s e' piena; il testo non cambia mai durante l'attesa (un dato una volta sola, disegno fermo); niente curiosita' a rotazione; passo e barra
   del giro 3024 restano; nessuna riga esce dallo schermo; l'attesa si toglie entro 60 s; nessun errore di pagina.
   ROSSO __CPM_NO_G3481: la schermata di prima (icona e curiosita'), il guardiano deve vederla. */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const CPU = +(process.env.CPM_CPU || 2);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = {};
for (const rosso of [false, true]) {
  const br = rosso ? 'rosso' : 'verde';
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((R0) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_WALKTEST74 = 1; if (R0) window.__CPM_NO_G3481 = 1;
    const D = window.__D3481 = { camp: 0, conSfida: 0, presto: 0, prestoVisto: 0, prestoVuoto: 0, prima: null, buchi: 0, tardi: 0, tardiPieno: 0, testi: [], righe: [], eroe: [], fuori: 0, curiosita: 0, passo: 0, inizio: null, fine: null };
    setInterval(() => { const a = document.querySelector('[data-cpm="attesa703"]'); if (!a) { if (D.inizio != null && D.fine == null) D.fine = performance.now(); return; }
      const t = performance.now(); if (D.inizio == null) D.inizio = t; D.camp++; const dt = t - D.inizio; if (getComputedStyle(a).backgroundImage !== 'none') D.luci = (D.luci || 0) + 1;
      if (a.querySelector('[data-cpm="curiosita703"]')) D.curiosita++; if (a.querySelector('[data-cpm="avanz3024"]')) D.passo++;
      const s = a.querySelector('[data-cpm="sfida3481"]'); if (!s) { if (D.prima != null) D.buchi++; const V0 = window.__CPM_ATT703V; if (V0 && V0.clic != null && t - V0.clic < 600) D.prestoVuoto++; return; } D.conSfida++;
      const op = +getComputedStyle(s).opacity; const an = (s.getAnimations ? s.getAnimations() : [])[0]; const tm = an && an.effect && an.effect.getTiming ? an.effect.getTiming() : null; if (tm && !D.tempi) D.tempi = { delay: tm.delay, fill: tm.fill };
      const V = window.__CPM_ATT703V; const eta = V && V.clic != null ? t - V.clic : dt; if (D.prima == null) D.prima = Math.round(eta); if (eta < 600) { D.presto++; if (op >= 0.05) D.prestoVisto++; } else if (eta > 1400) { D.tardi++; if (op >= 0.95) D.tardiPieno++; }
      const tx = (s.textContent || ''); if (!D.testi.includes(tx)) D.testi.push(tx);
      const c = s.querySelector('[data-cpm="undici3481-casa"]'), o = s.querySelector('[data-cpm="undici3481-ospiti"]');
      const rr = (c ? c.children.length : 0) + '+' + (o ? o.children.length : 0); if (!D.righe.includes(rr)) D.righe.push(rr);
      const am = [...s.querySelectorAll('[data-cpm^="undici3481"] > div')].filter(d => /251, 191, 36/.test(getComputedStyle(d).color)).length; if (!D.eroe.includes(am)) D.eroe.push(am);
      for (const d of s.querySelectorAll('*')) { const r = d.getBoundingClientRect(); if (r.width && (r.left < -1 || r.right > innerWidth + 1)) { D.fuori++; break; } } }, 100); }, rosso);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const clic = (s) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && re.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }, s);
  let r = null; for (let k = 0; k < 10 && r !== true; k++) { r = await page.evaluate(() => window.__CPM_CAREER.playMatch()); if (r === 'opening') await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); await sleep(800); }
  for (let k = 0; k < 120; k++) { if ((await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE())) === 'formations') break; await clic('Vedi le formazioni|Gioca la partita'); await sleep(500); }
  await clic('Ingresso in campo');
  const t0 = Date.now(); let D = null; let foto = false;
  while (Date.now() - t0 < 60000) { await sleep(1000); D = await page.evaluate(() => window.__D3481); if (!foto && D.camp > 25 && D.fine == null) { foto = true; await page.screenshot({ path: `out/attesa-3481-${br}.png` }).catch(() => {}); } if (D.fine != null) break; }
  D = await page.evaluate(() => ({ ...window.__D3481, w: window.__CPM_W3481 || null })); esiti[br] = { D, errs };
  console.log(br, `attesa ${D.inizio == null ? 'mai vista' : D.fine == null ? 'mai tolta' : ((D.fine - D.inizio) / 1000).toFixed(1) + ' s'} · campioni ${D.camp} · con la sfida ${D.conSfida} · presto ${D.presto} (visibile ${D.prestoVisto}) · prima comparsa ${D.prima} ms dal tocco · vuoto presto ${D.prestoVuoto} · buchi ${D.buchi} · passo di comparsa ${D.w && D.w.passo} · tardi ${D.tardi} (piena ${D.tardiPieno}) · testi diversi ${D.testi.length} · righe ${D.righe.join('/')} · eroe ${D.eroe.join('/')} · fuori ${D.fuori} · curiosita' ${D.curiosita} · passo ${D.passo}`, errs.length ? 'errori ' + errs.join(' | ') : '');
  await ctx.close();
}
await b.close(); srv.close();
const v = esiti.verde.D, r = esiti.rosso.D, fail = [];
if (v.inizio == null || r.inizio == null || v.camp < 20) fail.push('non giudicato: l\'attesa non e\' comparsa o e\' durata meno di 2 s');
else {
  if (v.fine == null) fail.push('verde: l\'attesa non si e\' tolta in 60 s');
  if ((v.luci || 0) < v.camp) fail.push(`verde: il fondo dell'attesa e' un colore piatto invece del disegno dello stadio (2756 o 2797) in ${v.camp - (v.luci || 0)} campioni su ${v.camp}`);
  if (v.buchi) fail.push(`verde: la sfida sparisce in ${v.buchi} campioni dopo essere comparsa`);
  if (!v.w || v.w.passo !== 3) fail.push(`verde: la sfida non compare al primo disegno possibile, il 3o passo del contatore dell'attesa (passo ${v.w && v.w.passo})`);
  if (v.conSfida < v.camp / 2) fail.push(`verde: la sfida c'e' in pochi campioni (${v.conSfida} su ${v.camp})`);
  if (v.presto) fail.push(`verde: la sfida c'e' gia' nei primi 0,6 s dal tocco (${v.presto} campioni): un'attesa breve lampeggerebbe`);
  if (!(v.prima >= 700)) fail.push(`verde: la sfida compare ${v.prima} ms dopo il tocco (attesi almeno 700)`);
  if (!v.tardi || v.tardiPieno < v.tardi) fail.push(`verde: dopo 1,4 s la sfida non e' piena (${v.tardiPieno} su ${v.tardi})`);
  if (v.testi.length !== 1) fail.push(`verde: il testo della sfida cambia durante l'attesa (${v.testi.length} versioni)`);
  if (v.righe.length !== 1 || v.righe[0] !== '11+11') fail.push(`verde: righe dei due undici ${v.righe.join('/')} (attese 11+11)`);
  if (v.eroe.length !== 1 || v.eroe[0] !== 1) fail.push(`verde: righe dell'eroe in ambra ${v.eroe.join('/')} (attesa 1)`);
  if (v.fuori) fail.push(`verde: in ${v.fuori} campioni qualcosa esce dallo schermo`);
  if (v.curiosita) fail.push('verde: la curiosita\' a rotazione e\' ancora li\'');
  if (v.passo < v.camp - 2) fail.push('verde: il passo del giro 3024 manca');
  if (r.conSfida > 0 || !(r.curiosita > 0)) fail.push('rosso: la sfida c\'e\' anche col rosso (o manca la curiosita\'), il braccio rosso non prova niente');
  if (esiti.verde.errs.length || esiti.rosso.errs.length) fail.push('errori di pagina');
}
console.log(fail.length ? '❌ attesa-3481 ROSSO: ' + fail.join(' · ') : `✅ attesa-3481 VERDE: sfida e undici (11+11, eroe in ambra) fermi in ${v.camp} campioni, assenti nei primi 0,7 s dal tocco; col rosso la schermata di prima`);
process.exit(fail.length ? 1 : 0);
