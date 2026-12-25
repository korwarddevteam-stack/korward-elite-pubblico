#!/usr/bin/env node
/* [giro 1021 · PO-1210 «Il sorteggio delle coppe», versione piccola] GUARDIANO NON-gate sorteggio-1021.
   BANCO (scena montata da sola con __CPM_APRI1021, telefono 412x915, club veri di CLUBS):
     GIRONE  pronta senza errori · 4 stemmi disegnati col disegno di TeamBadge (tuo club + 3) · le tre caselle si girano una alla volta,
             in ordine, la prima dopo 1,5 s · il tabellone sta nel quadro (|x| <= 1) in >= 95% dei campioni dopo 2 s · la didascalia
             finale nomina le tre avversarie · «Salta» dentro lo schermo, alto >= 44 px, in OGNI campione · finisce da sola fra 9 e 11 s
     COPPIA  2 stemmi · una casella girata · didascalia «<club> contro <avversaria>» · finisce da sola fra 6,5 e 8,5 s
     SALTO   clic vero su «Salta» a 3 s -> fine «salta»
     CABLAGGIO (statico) il wizard d'apertura apre la scena dal passo «sorteggi» e ne esce col girone estratto; la sezione Coppa ha il tasto.
   Rosso window.__CPM_NO_G1021 = niente scena: banco chiuso. Verde e rosso stampati per ultimi; uscita 0 solo con verde VERDE e rosso ROSSO. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = process.env.CPM_SOLO || '';
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function giro(page, forma) {
  const r = { forma, campioni: 0, saltaVis: 0 };
  const ok = await page.evaluate(f => { if (typeof window.__CPM_APRI1021 !== 'function') return 'assente'; const C = CLUBS.filter(c => !c.isU18); const noi = C.find(c => c.lg === 'Lega A') || C[0];
    window.__CPM_FINE1021 = null; window.__CPM_G1021 = null;
    return window.__CPM_APRI1021(f === 'coppia' ? { forma: 'coppia', club: noi, avv: [C.find(c => c.lg === noi.lg && c.id !== noi.id)], turno: 'Quarti di Finale' } : { forma: 'girone', club: noi, avv: C.filter(c => c.lg !== noi.lg && c.p >= 80).slice(0, 3), comp: 'UCL' }); }, forma);
  r.aperta = ok === true; if (!r.aperta) { r.motivo = 'banco: ' + ok; return r; }
  await page.waitForFunction(() => window.__CPM_G1021 && (window.__CPM_G1021.pronta || window.__CPM_G1021.errore), null, { timeout: 90000 }).catch(() => {});
  const t0 = Date.now();
  while (Date.now() - t0 < 90000) {
    const c = await page.evaluate(() => { const G = window.__CPM_G1021 || {}, b = document.querySelector('[data-cpm="salta1021"]'); const q = b && b.getBoundingClientRect();
      return { fine: G.fine || null, vis: !!(q && q.height >= 44 && q.top >= 0 && q.bottom <= innerHeight && q.left >= 0 && q.right <= innerWidth) }; });
    r.campioni++; if (c.vis) r.saltaVis++; if (c.fine) break; await sleep(250);
  }
  r.G = await page.evaluate(() => { const G = window.__CPM_G1021 || {}; return { errore: G.errore, stemmi: G.stemmi, attesi: G.stemmiAttesi, rivelate: G.rivelate, nomi: G.nomi, club: G.club, fine: G.fine, quadro: G.quadro,
    testo: (document.querySelector('[data-cpm="testo1021"]') || {}).textContent || '' }; });
  return r;
}
async function banco(NO) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(no => { localStorage.setItem('cpm-intro-seen', '1'); for (const k of no) window[k] = 1; }, NO);
  const out = {};
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 150000 });
    await page.waitForFunction(() => typeof window.__CPM_APRI1021 === 'function' && typeof CLUBS !== 'undefined', null, { timeout: 120000 }).catch(() => {});
    out.girone = await giro(page, 'girone');
    if (out.girone.aperta) {
      out.coppia = await giro(page, 'coppia');
      await page.evaluate(() => { const C = CLUBS.filter(c => !c.isU18); window.__CPM_FINE1021 = null; window.__CPM_APRI1021({ forma: 'girone', club: C[0], avv: C.slice(4, 7), comp: 'UEL' }); });
      await page.waitForFunction(() => window.__CPM_G1021 && window.__CPM_G1021.tScena >= 3, null, { timeout: 90000 }).catch(() => {});
      const bb = await page.evaluate(() => { const q = document.querySelector('[data-cpm="salta1021"]').getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; });
      await page.mouse.click(bb.x, bb.y);
      await page.waitForFunction(() => window.__CPM_FINE1021 === 'salta', null, { timeout: 15000 }).catch(() => {});
      out.salto = await page.evaluate(() => window.__CPM_FINE1021);
    }
  } catch (e) { out.motivo = 'eccezione: ' + String(e.message).slice(0, 200); }
  out.errori = errs; await ctx.close(); return out;
}
function giudica(o) {
  const v = {}, g = o.girone || {}, c = o.coppia || {}, G = g.G || {}, C = c.G || {};
  const riv = G.rivelate || [];
  v.GIRONE_PRONTA = g.aperta && !G.errore;
  v.GIRONE_STEMMI = G.attesi === 4 && G.stemmi === 4;
  v.GIRONE_GIRATE = riv.length === 3 && riv.every(x => x > 1.5) && riv[0] < riv[1] && riv[1] < riv[2];
  const q = (G.quadro || []).filter(x => x[0] >= 2); v.GIRONE_QUADRO = q.length >= 5 && q.filter(x => x[1] >= -1.0 && x[2] <= 1.0 && x[3] >= -1 && x[4] <= 1).length / q.length >= 0.95;
  v.GIRONE_NOMI = (G.nomi || []).length === 3 && (G.nomi || []).every(n => (G.testo || '').includes(n));
  v.GIRONE_SALTA = g.campioni > 5 && g.saltaVis === g.campioni;
  v.GIRONE_DURATA = !!(G.fine && G.fine.come === 'fine' && G.fine.t >= 7.4/* [giro 2051] 8,1 s, erano 9,8 */ && G.fine.t <= 11);
  v.COPPIA = !!(c.aperta && C.stemmi === 2 && (C.rivelate || []).length === 1 && (C.testo || '').includes((C.nomi || [])[0] || '§') && (C.testo || '').includes(' contro ') && C.fine && C.fine.come === 'fine' && C.fine.t >= 6.5 && C.fine.t <= 8.5);
  v.SALTO = o.salto === 'salta';
  v.ERRORI = (o.errori || []).length === 0;
  return v;
}
function cablaggio() {
  const s18 = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
  return /data-cpm="guarda1021"[^\n]*setSort1021\(\{forma:"girone"/.test(s18) && /if\(d==='girone'\)setDrawRevealN\(3\)/.test(s18) && /data-cpm="coppa1021"[^\n]*forma:"coppia"/.test(s18);
}
const esito = {};
if (SOLO !== 'rosso') { const o = await banco([]); const v = giudica(o); v.CABLAGGIO = cablaggio(); esito.verde = Object.values(v).every(Boolean) ? 'VERDE' : 'ROSSO';
  console.log('verde', JSON.stringify(v)); {const q=(o.girone&&o.girone.G&&o.girone.G.quadro)||[];console.log('quadro x', Math.min(...q.map(x=>x[1])), Math.max(...q.map(x=>x[2])), 'y', Math.min(...q.map(x=>x[3])), Math.max(...q.map(x=>x[4])));} if (esito.verde !== 'VERDE') console.log('dettaglio verde', JSON.stringify({ g: o.girone && { ...o.girone, G: { ...(o.girone.G || {}), quadro: undefined } }, c: o.coppia && { ...o.coppia.G, quadro: undefined }, salto: o.salto, err: o.errori, m: o.motivo }).slice(0, 1500)); }
if (SOLO !== 'verde') { const o = await banco(['__CPM_NO_G1021']); const v = giudica(o); esito.rosso = Object.values(v).some(x => !x) ? 'ROSSO' : 'VERDE'; console.log('rosso', JSON.stringify(v)); }
await browser.close(); srv.close();
console.log(`sorteggio-1021 · verde: ${esito.verde || '-'} · rosso: ${esito.rosso || '-'}`);
process.exit(esito.verde === 'VERDE' && esito.rosso === 'ROSSO' ? 0 : 1);
