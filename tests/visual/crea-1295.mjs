// [giro 1295 · PO-1522] Creazione del giocatore col telefono: (A) chi scende nel menu e tocca «Nuova carriera» arriva in cima alla
// creazione (titolo e passi a schermo), (B) l'altoparlante in alto e' un tasto tondo con fondo suo (non testo nudo sopra i campi),
// (C) sotto la barra «Inizia i provini» non si vede il contenuto che scorre: il fondo della barra copre fino al bordo dello scorritore.
// Verde + rosso (__CPM_NO_G1295). Taglie 360x740 al 130% e 412x915 al 100%. CPM_FOTO=1 → out/crea-1295/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/crea-1295'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1295 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  // il menu sceso fino in fondo, poi il tocco su «Nuova carriera» come lo fa un dito (senza che la sonda riporti su la pagina)
  const ok0 = await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'); if (sc) sc.scrollTop = sc.scrollHeight; const bt = [...document.querySelectorAll('button')].filter(x => /Nuova carriera/i.test(x.innerText)).pop(); if (!bt) return false; bt.click(); return true; });
  await sleep(1500);
  const A = await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'); const t = [...document.querySelectorAll('h1,h2,div')].find(d => /CREA IL TUO/i.test(d.innerText || '') && !d.children.length); const r = t && t.getBoundingClientRect(); return { top: sc ? Math.round(sc.scrollTop) : -1, titolo: r ? r.top >= 0 && r.bottom <= innerHeight : false }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-0.png` });
  await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'); sc.scrollTop = Math.round(sc.clientHeight * 0.55); }); await sleep(500);
  const BC = await page.evaluate(() => {
    const ap = document.querySelector('[data-cpm="audio-avvio427"]'); const cs = ap && getComputedStyle(ap);
    const B = ap ? { fondo: cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent', tondo: parseFloat(cs.borderTopLeftRadius) >= 16 } : null;
    const barra = document.querySelector('[data-cpm="crea401-barra"]'), sc = document.querySelector('.cpm-scroll');
    let C = null; if (barra && sc) { const gap = Math.round(Math.min(innerHeight, sc.getBoundingClientRect().bottom) - barra.getBoundingClientRect().bottom); const m = [...getComputedStyle(barra).boxShadow.matchAll(/(-?\d+)px (-?\d+)px (-?\d+)px (-?\d+)px/g)].map(x => x.slice(1).map(Number)); const copre = Math.max(0, ...m.filter(v => v[2] === 0).map(v => v[1] + v[3])); C = { gap, copre }; }
    return { B, C };
  });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-1.png` });
  const ok = ok0 && A.top === 0 && A.titolo && BC.B && BC.B.fondo && BC.B.tondo && BC.C && BC.C.copre >= BC.C.gap;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: A arrivo in cima ${A.top === 0 ? 'si' : 'no (scorrimento ' + A.top + ')'}, titolo a schermo ${A.titolo ? 'si' : 'no'} · B altoparlante ${BC.B ? (BC.B.fondo && BC.B.tondo ? 'tasto tondo' : 'nudo') : 'assente'} · C sotto la barra ${BC.C ? BC.C.gap + ' px, coperti ' + BC.C.copre : '?'} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] crea-1295: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
