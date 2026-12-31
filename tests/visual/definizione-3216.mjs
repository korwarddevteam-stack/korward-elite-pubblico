#!/usr/bin/env node
/* [giro 3216 · PO-3443] GUARDIANO: NITIDEZZA SUI TELEFONI. Antonio 27/12 «tendi sempre alla nitidezza!» e foto della festa a scalini (definizione 1,0,
   senza antialias). Due regole con due bandiere separate:
   D (definizione, rosso __CPM_NO_G3216D) — banco dei giri 3045/3142 (telefono 384x758 a densita' 2, partenza 1,5, la partita prima ha lasciato 1,0,
     tempo del fotogramma e quota del conto dichiarati):
     D1 la partita nuova riparte un gradino sopra l'ultima: 1,25 (rosso 1,0);
     D2 telefono lento a meta' highlight: la definizione NON cambia finche' si e' nella stessa scena (il passo resta in attesa; rosso: scende subito);
     D3 alla scena dopo (stacco, hl_intro) il passo si applica: 1,0;
     D4 scena ferma (ingresso, __CPM_FORCE_WALKOUT): piena definizione 1,5 (rosso: resta 1,0); D5 l'highlight dopo ritrova il suo 1,0.
   A (antialias, rosso __CPM_NO_G3216A) — quattro pagine: armato (__CPM_AA3216) → contesto con antialias e campioni > 0; telefono che dichiara 2 GB →
     niente antialias; contesto gia' perso con la regola vecchia (cpm-aa3216 = no) → antialias di nuovo e chiave cancellata (3979), due perdite in 24 ore → niente antialias e definizione 2; rosso → niente antialias anche armato.
   Uso: npm run definizione-3216 (verde e rosso). Soglie: non si abbassano. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO3216 === '1', srv = await startServer(), b = await launchBrowser(); const R = {}; const ko = [];
const pagina = { viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const pr = (page) => page.evaluate(() => { const A = window.__CPM_ADA547; return { pr: A.pr, pend: A.pend == null ? null : A.pend, prHl: A.prHl == null ? null : A.prHl, stacco: A.stacco16 | 0, fermo: A.fermo16 | 0 }; });
const fase = (page, re) => page.waitForFunction((s) => new RegExp(s).test(window.__CPM_PHASE()) && window.__CPM_ADA547.n > 5, re, { timeout: 60000 });
try {
  const { page } = await apriPartita780(b, srv.address().port, { name: 'Nitido3216' }, { pagina, prepara: p => p.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; window.__CPM_ADATTA547 = 1; window.__CPM_FT547 = 1 / 60; window.__CPM_CONTO3045 = 0.3; if (r) window.__CPM_NO_G3216D = 1; const iv = setInterval(() => { try { if (_FINE3045) { _FINE3045.pr = 1; clearInterval(iv); } } catch (e) {} }, 5); }, ROSSO) });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.evaluate(() => window.__CPM_FORCE_SIT(50, true)); await fase(page, '^hl_choose$');
  R.D1 = await pr(page);
  await page.evaluate(() => { const A = window.__CPM_ADA547; window.__CPM_FT547 = 0.1; A.ft = 0.1; A.lento = A.fluido = 0; A.ult = 0; });
  const t0 = Date.now(); let fuori = false; while (Date.now() - t0 < 8000) { if ((await page.evaluate(() => window.__CPM_PHASE())) !== 'hl_choose') fuori = true; await sleep(250); }
  R.D2 = await pr(page); R.D2.fuori = fuori;
  await page.evaluate(() => { window.__CPM_FT547 = 1 / 26; const A = window.__CPM_ADA547; A.ft = 1 / 26; window.__CPM_FORCE_SIT(21, true); });/* fra 24 e 30 al secondo: nessun passo nuovo */
  await fase(page, '^hl_'); await sleep(2500); R.D3 = await pr(page);
  await page.evaluate(() => window.__CPM_FORCE_WALKOUT()); await page.waitForFunction(() => window.__CPM_PHASE() === 'walkout', null, { timeout: 30000 }); await sleep(2500); R.D4 = await pr(page);
  await page.evaluate(() => window.__CPM_FORCE_SIT(44, true)); await fase(page, '^hl_'); await sleep(2500); R.D5 = await pr(page);
  R.errori = pe;
  if (pe.length) ko.push('errori di pagina');
  if (ROSSO) { if (R.D1.pr !== 1) ko.push('rosso D1 ' + R.D1.pr); if (R.D2.pr !== 1) ko.push('rosso D2 ' + R.D2.pr); if (R.D4.pr !== 1) ko.push('rosso D4 ' + R.D4.pr); }
  else {
    if (R.D1.pr !== 1.25) ko.push('D1 partenza ' + R.D1.pr + ' (attesa 1,25)');
    if (R.D2.fuori) ko.push('D2 non giudicato: la scena e\' uscita da hl_choose');
    if (R.D2.pr !== 1.25 || R.D2.pend !== 1) ko.push(`D2 a meta' scena pr ${R.D2.pr} in attesa ${R.D2.pend} (attesi 1,25 e 1)`);
    if (R.D3.pr !== 1 || R.D3.stacco < 1) ko.push(`D3 dopo lo stacco pr ${R.D3.pr} stacchi ${R.D3.stacco} (atteso 1)`);
    if (R.D4.pr !== 1.5 || R.D4.prHl !== 1) ko.push(`D4 ingresso pr ${R.D4.pr} valore highlight ${R.D4.prHl} (attesi 1,5 e 1)`);
    if (R.D5.pr !== 1 || R.D5.prHl !== null) ko.push(`D5 highlight dopo l'ingresso pr ${R.D5.pr} (atteso 1)`);
  }
  await page.close();
} catch (e) { ko.push('non giudicato: ' + String(e.message || e).slice(0, 200)); }
/* A: antialias */
const aa = async (nome, init) => { try { const { page } = await apriPartita780(b, srv.address().port, { name: 'Nitido' + nome }, { pagina, prepara: p => p.addInitScript(i => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; if (i.arma) window.__CPM_AA3216 = 1; if (i.rosso) window.__CPM_NO_G3216A = 1; if (i.mem) Object.defineProperty(Navigator.prototype, 'deviceMemory', { get: () => i.mem, configurable: true }); if (i.perso) localStorage.setItem('cpm-aa3216', 'no'); if (i.due) localStorage.setItem('cpm-bordi-3979', JSON.stringify([Date.now() - 6e4, Date.now() - 3e4])); if (i.ieri) localStorage.setItem('cpm-bordi-3979', JSON.stringify([Date.now() - 9e7, Date.now() - 9e7])); if (i.no3979) window.__CPM_NO_G3979 = 1; window.__CPM_SI3979 = 1; /* giro 3979 */ }, init) });
    await page.evaluate(() => window.__CPM_FORCE_SIT(50, true)); await page.waitForFunction(() => !!window.__CPM_AA3216V, null, { timeout: 60000 });
    const v = await page.evaluate(() => Object.assign({ vecchia: localStorage.getItem('cpm-aa3216'), def: window.__CPM_ADA547 && window.__CPM_ADA547.base }, window.__CPM_AA3216V)); await page.close(); return v; } catch (e) { return { err: String(e.message || e).slice(0, 160) }; } };
if (ROSSO) { R.Arosso = await aa('Ar', { arma: 1, rosso: 1 }); if (R.Arosso.attivo !== false) ko.push('rosso A: antialias ' + JSON.stringify(R.Arosso)); }
else {
  R.A1 = await aa('A1', { arma: 1 }); R.A2 = await aa('A2', { arma: 1, mem: 2 }); R.A3 = await aa('A3', { arma: 1, perso: 1 }); R.A3r = await aa('A3r', { arma: 1, perso: 1, no3979: 1 }); R.A4 = await aa('A4', { arma: 1, due: 1 }); R.A5 = await aa('A5', { arma: 1, ieri: 1 });
  if (!(R.A1.attivo === true && R.A1.campioni > 0)) ko.push('A1 antialias non attivo: ' + JSON.stringify(R.A1));
  if (R.A2.attivo !== false) ko.push('A2 telefono da 2 GB con antialias: ' + JSON.stringify(R.A2));
  /* giro 3979 · PO-4206: il divieto a vita scritto da una vecchia perdita si cancella da solo; due perdite nelle 24 ore tolgono i bordi lisci ma la definizione sale a 2; il giorno dopo tornano */
  if (!(R.A3.attivo === true && R.A3.vecchia === null)) ko.push('A3 il vecchio divieto vale ancora: ' + JSON.stringify(R.A3));
  if (R.A3r.attivo !== false) ko.push('A3 rosso 3979 non e\' come prima: ' + JSON.stringify(R.A3r));
  if (!(R.A4.attivo === false && R.A4.def === 2)) ko.push('A4 due perdite recenti: ' + JSON.stringify(R.A4));
  if (R.A5.attivo !== true) ko.push('A5 perdite di ieri: ' + JSON.stringify(R.A5));
}
console.log(JSON.stringify(R));
const ok = ROSSO ? ko.length === 0 : ko.length === 0;
console.log(`${ok ? '✅ PASS' : '❌ FAIL'} definizione-3216 (${ROSSO ? 'rosso' : 'verde'})${ko.length ? ': ' + ko.join(' · ') : ''}`);
await b.close(); srv.close(); process.exit(ok ? 0 : 1);
