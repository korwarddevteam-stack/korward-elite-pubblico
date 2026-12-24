// [giro 2120 · PO-2347, Antonio 24/12 «Si era fermato per un offerta di mercato ma non sono riuscito a consultarla»] la corsa di
// «Vai al prossimo momento» si fermava per «Mercato: c'e' una proposta da guardare» alla PRIMA puntata della saga di mercato
// (l'indiscrezione), che non chiede niente e non compare in «Da decidere»: nessuna proposta da aprire. Dopo il confronto col
// procuratore la stessa saga fermava una seconda volta. E sopra la Home, senza scena a schermo, la pillola «Salto in pausa» copriva le
// schede con un secondo «Ferma», mentre la barra «Gioca» restava toccabile durante la corsa.
// VERDE: (A) saga all'indiscrezione: nessuna fermata «mercato»; (B) saga al pressing dei media: fermata «mercato» col tasto «Apri la
// proposta», che apre la scelta a schermo; (C) corsa in pausa con una scena NON a vista: niente pillola, la card dice «In pausa», un solo
// «Ferma», nessuna barra «Gioca»; (D) saga + confronto col procuratore: risposto al procuratore e ripartiti, la stessa settimana non
// riferma per la stessa saga. ROSSO (--rosso, __CPM_NO_G2120): il comportamento di prima → CADE. 360x640 col testo +30%.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.argv.includes('--rosso');
const FOTO = process.env.CPM_FOTO ? 'out/mercato-2120-' + (ROSSO ? 'rosso' : 'verde') : null;
const BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1534-apertura-fatta.json', import.meta.url), 'utf8'));
const WK = 11;
const saga = (w, extra, tono) => ({ transferSaga: { offer: { club: { id: 'whu', n: 'FC Hammers', a: 'HAM', p: 78, c: '#6c1f2e', c2: '#93c5fd', nat: '🏴', lg: 'Premier Division' }, type: 'definitivo', wage: 29237, duration: 3 }, week: w, season: 4, club: 'FC Hammers', tone: tono || null }, agentCheckin: { due: false, s: 4, w: WK }, ...(extra || {}) });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [], guasti = []; let giudicati = 0;
async function apri(patch, prima) {
  const st = JSON.parse(JSON.stringify(BASE)); Object.assign(st.player, { week: WK, weekLived: false }, patch);
  const page = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page); page.on('pageerror', e => errori.push(e.message.slice(0, 160)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G2120 = 1;
    if (!sessionStorage.getItem('__i2120')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-testo-grande', '30'); sessionStorage.setItem('__i2120', '1'); } }, [JSON.stringify(st), ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(2500);
  await page.evaluate(() => { const bt = [...document.querySelectorAll('button')].find(x => /^\s*CONTINUA/i.test(x.innerText || '')); bt && bt.click(); });
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(2500);
  await page.evaluate(() => { const st = document.createElement('style'); st.textContent = '*{transition:none!important;animation:none!important}'; document.head.appendChild(st); });
  await chiudiFinestre(page);
  if (prima) await page.evaluate(prima);
  return page;
}
// risponde a ogni finestra aperta con l'ultimo tasto (come chi chiude le finestre per ripartire)
async function chiudiFinestre(page) { for (let i = 0; i < 10; i++) { const c = await page.evaluate(() => { const v = document.querySelector('.cpm-velo150'); if (!v) return null; const bs = [...v.querySelectorAll('button')].filter(x => !x.disabled && x.getBoundingClientRect().height > 0); const x = bs.pop(); if (!x) return null; x.click(); return 1; }); if (!c) break; await sleep(1300); } }
async function parti(page) {
  const a = await page.evaluate(() => { const x = document.querySelector('[data-cpm="salta163-tasto"]'); if (!x || x.disabled) return false; x.click(); return true; }); await sleep(1200);
  const v = await page.evaluate(() => { const x = document.querySelector('[data-cpm="salta163-vai"]'); if (!x || x.disabled) return false; x.click(); return true; });
  return a && v;
}
const fermate = page => page.evaluate(() => (window.__CPM_SALTA153 || []).map(x => ({ m: x.motivo, w: x.w, chi: x.chi || '' })));
const attendiFermata = async (page, n, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if ((await fermate(page)).length >= n) return true; await sleep(400); } return false; };

// A — l'indiscrezione non ferma la corsa
{ const page = await apri(saga(WK)); const ok = await parti(page);
  if (!ok) guasti.push('A: corsa non partita'); else { await attendiFermata(page, 1, 25000); const f = await fermate(page);
    if (!f.length) guasti.push('A: nessuna fermata in 25 s (non giudicato)'); else { giudicati++; const m = f.find(x => x.m === 'mercato');
      console.log('A fermate:', JSON.stringify(f)); if (m) guasti.push('A: fermata «mercato» all\'indiscrezione (' + m.chi + '), senza nulla da aprire'); } }
  if (FOTO) await page.screenshot({ path: FOTO + '-A.png' }); await page.close(); }
// B — il pressing dei media ferma e il tasto apre la scelta a schermo
{ const page = await apri(saga(WK - 1)); const ok = await parti(page);
  if (!ok) guasti.push('B: corsa non partita'); else { await attendiFermata(page, 1, 25000); const f = await fermate(page); console.log('B fermate:', JSON.stringify(f));
    if (!f.length || f[0].m !== 'mercato') guasti.push('B: la corsa non si e\' fermata per la saga (' + JSON.stringify(f) + ')'); else { giudicati++; await sleep(1200);
      const t = await page.evaluate(() => { const x = document.querySelector('[data-cpm="apri2120-tasto"]'); if (!x) return null; x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(); return { y: r.top, h: r.height, testo: x.innerText.trim() }; });
      if (!t) guasti.push('B: il riepilogo «Mercato» non ha il tasto per aprire la proposta'); else {
        await page.evaluate(() => document.querySelector('[data-cpm="apri2120-tasto"]').click()); await sleep(1500);
        const v = await page.evaluate(() => { const c = document.querySelector('[data-cpm="scelta199-saga"] [data-dec1253-corpo]') || document.querySelector('[data-cpm="scelta199-saga"]'); if (!c) return null;
          const r = c.getBoundingClientRect(); const bs = [...c.querySelectorAll('button')].filter(x => { const q = x.getBoundingClientRect(); return q.height > 0 && q.top >= 0 && q.bottom <= innerHeight && /blind|mai dire|club/i.test(x.innerText || ''); });
          return { top: Math.round(r.top), tasti: bs.length }; });
        console.log('B tasto:', JSON.stringify(t), 'scelta:', JSON.stringify(v));
        if (!v || !v.tasti) guasti.push('B: toccato «' + t.testo + '», la scelta della saga non e\' a schermo (' + JSON.stringify(v) + ')'); } } }
  if (FOTO) await page.screenshot({ path: FOTO + '-B.png' }); await page.close(); }
// C — una tela che non si vede (sotto la Home): la corsa NON va in pausa, niente pillola, mai due Ferma, niente barra Gioca
{ const page = await apri({}, () => { const c = document.createElement('canvas'); c.width = 300; c.height = 200; c.setAttribute('data-prova2120', '1'); c.style.cssText = 'position:fixed;left:20px;top:200px;width:300px;height:200px;z-index:-1'; document.body.appendChild(c); });
  await page.evaluate(() => { window.__CPM_PAUSA3D = null; });
  const ok = await parti(page);
  if (!ok) guasti.push('C: corsa non partita'); else { giudicati++;
    const v = { campioni: 0, pillola: false, ferma2: false, gioca: false, adessoPausa: false };
    for (let i = 0; i < 25; i++) { const c = await page.evaluate(() => { const vis = el => { const r = el.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight)) return false; const e = document.elementFromPoint(r.left + r.width / 2, Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 1)); return !!e && (e === el || el.contains(e)); };
        if (!document.querySelector('[data-cpm="salta1013-corsa"]')) return null;
        return { pillola: [...document.querySelectorAll('[data-cpm="salta1242-pausa"]')].some(vis), ferma: [...document.querySelectorAll('button')].filter(x => vis(x) && /Ferma/.test(x.innerText || '')).length,
          adesso: (document.querySelector('[data-cpm="salta1013-adesso"]')?.innerText || '').trim(), gioca: [...document.querySelectorAll('[data-cpm="gioca1939"]')].some(vis) }; });
      if (c) { v.campioni++; v.pillola ||= c.pillola; v.ferma2 ||= c.ferma > 1; v.gioca ||= c.gioca; v.adessoPausa ||= /pausa/i.test(c.adesso); }
      await sleep(200); }
    v.pausa = await page.evaluate(() => (window.__CPM_PAUSA3D || {}).pausa || 0);
    v.fine = await page.evaluate(() => { const L = window.__CPM_SALTA153 || []; return (L[L.length - 1] || {}).motivo || null; });
    console.log('C:', JSON.stringify(v));
    if (!v.campioni) guasti.push('C: la corsa non si e\' vista in corso (non giudicato)');
    if (v.pausa > 0 || v.adessoPausa) guasti.push('C: la corsa va in pausa per una tela che non si vede (' + v.pausa + ' passi in pausa)');
    if (v.pillola) guasti.push('C: pillola «Salto in pausa» sopra la Home senza scena a schermo');
    if (v.ferma2) guasti.push('C: due tasti «Ferma» a schermo');
    if (v.gioca) guasti.push('C: barra «Gioca» toccabile durante la corsa'); }
  if (FOTO) await page.screenshot({ path: FOTO + '-C.png' }); await page.close(); }
// D — saga e procuratore insieme: chi risponde al procuratore e riparte non trova di nuovo la stessa saga nella stessa settimana.
// La saga ha gia' la risposta ai media (sett. 1, puntata 2 senza scelta); alla sett. 3 arrivano l'offerta ufficiale e il confronto
// col procuratore (lo apre il gioco: una patch nel salvataggio la toglie il montaggio, src/18 «clubArrivo409»).
{ const page = await apri({ ...saga(1, null, 'blinda'), week: 2 }); await page.evaluate(() => 0);
  const st0 = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return p.transferSaga && p.transferSaga.tone; } catch (e) { return null; } });
  let ok = await parti(page), giri = 0, f = [];
  if (!ok) guasti.push('D: corsa non partita');
  while (ok && giri < 4) { if (!(await attendiFermata(page, f.length + 1, 25000))) break; f = await fermate(page); const u = f[f.length - 1]; if (u.m !== 'mercato') break;
    for (let i = 0; i < 12 && !(await page.evaluate(() => !!document.querySelector('.cpm-velo150'))); i++) await sleep(400);
    await chiudiFinestre(page); ok = await parti(page); giri++; }
  console.log('D fermate:', JSON.stringify(f), 'tono:', st0);
  const visti = new Set(), doppie = []; f.filter(x => x.m === 'mercato').forEach(x => { if (visti.has(x.w)) doppie.push(x.w); visti.add(x.w); });
  if (!f.some(x => x.m === 'mercato')) guasti.push('D: nessuna fermata «mercato» (non giudicato)'); else { giudicati++; if (doppie.length) guasti.push('D: la corsa si ferma due volte per il mercato nella sett. ' + doppie.join(',')); }
  if (FOTO) await page.screenshot({ path: FOTO + '-D.png' }); await page.close(); }
await b.close(); srv.close();
if (errori.length) guasti.push('errori di pagina: ' + errori.slice(0, 3).join(' | '));
console.log('giudicati:', giudicati, '/ 4'); guasti.forEach(g => console.log(' ✗ ' + g));
const cade = guasti.length > 0 || giudicati < 4;
if (ROSSO) { console.log(cade ? 'braccio rosso: CADE (atteso)' : 'braccio rosso: NON CADE'); process.exit(cade && giudicati >= 3 ? 0 : 1); }
console.log(cade ? 'ROSSO' : 'VERDE'); process.exit(cade ? 1 : 0);
