// [giro 1575 · PO-1802] Col testo grande del telefono (130%) E quello del gioco (+30%), a 360x640 la testata della carriera stava su sei
// righe e la striscia «Sostieni»/«Problemi e idee» su due: ~250 px utili su 640. Ora nome del club, riga lega/stagione/posto, riga
// titolo/ora/versione e le due strisce stanno su una riga ciascuna, rimpicciolite quanto basta (adatta1575, src/01), mai sotto la
// soglia leggibile e senza testo tagliato o sovrapposto. Col testo normale (412x915) non cambia niente.
// Verde: testata <= 140 px, striscia <= 52 px, ogni riga adattata senza traboccare, scritte >= 12 px, titolo/ora/versione non sovrapposti,
// a testo normale nessuna riga rimpicciolita. Rosso CPM_ROSSO=1 (__CPM_NO_G1575): la testata e la striscia di prima.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1534-apertura-fatta.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function caso(w, h, grande) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r, g]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1575 = 1;
    if (g) document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}'; document.head.appendChild(st); });
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', g ? '30' : '0'); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO, grande]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForSelector('.cpm-nav-tabs button', { timeout: 30000 }); await sleep(2500);
  await page.evaluate(() => { document.querySelectorAll('[role="dialog"]').forEach(d => { const c = d.querySelector('[aria-label="Chiudi"]'); if (c) c.click(); }); }); await sleep(1500);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/compatta-1575-${w}${grande ? '-grande' : ''}-${ROSSO ? 'rosso' : 'verde'}.png` });
  const r = await page.evaluate(() => {
    const H = s => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().height) : null; };
    const zoom = e => { let z = 1; for (let x = e; x; x = x.parentElement) { const v = parseFloat(getComputedStyle(x).zoom); if (v) z *= v; } return z; };
    const righe = [...document.querySelectorAll('[data-cpm="testata-nome106"],[data-cpm="testata-meta106"],[data-cpm="testata-riga1575"],.cpm-nav-strisce button>span')];
    const trab = righe.filter(e => e.scrollWidth > e.clientWidth + 1).map(e => (e.innerText || '').slice(0, 24));
    let minPx = 99; const piccole = [];
    for (const e of righe) for (const t of [e, ...e.querySelectorAll('*')]) { if (!(t.innerText || '').trim() || t.children.length > 0 && t !== e && [...t.childNodes].every(n => n.nodeType !== 3)) continue;
      const v = parseFloat(getComputedStyle(t).fontSize) * zoom(t); if (v < minPx) minPx = v; if (v < 11.9) piccole.push((t.innerText || '').slice(0, 16) + ' ' + v.toFixed(1)); }
    const riga = document.querySelector('[data-cpm="testata-riga1575"]'); let sovr = [];
    if (riga) { const q = [...riga.querySelectorAll('span,div')].filter(x => x.children.length === 0 && (x.innerText || '').trim()).map(x => [x.innerText.slice(0, 12), x.getBoundingClientRect()]);
      for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) { const a = q[i][1], c = q[j][1]; if (a.right > c.left + 1 && c.right > a.left + 1 && a.bottom > c.top + 1 && c.bottom > a.top + 1) sovr.push(q[i][0] + '/' + q[j][0]); } }
    const k = [...document.querySelectorAll('[data-k1575]')].map(e => e.getAttribute('data-k1575'));
    return { testata: H('[data-cpm="testata-v2"]'), striscia: H('.cpm-nav-strisce'), trab, minPx: +minPx.toFixed(1), piccole, sovr, k };
  });
  await ctx.close(); return r;
}
const g = await caso(360, 640, true), n = await caso(412, 915, false);
console.log('360 grande', JSON.stringify(g)); console.log('412 normale', JSON.stringify(n));
const prob = [];
if (!(g.testata <= 140)) prob.push(`testata ${g.testata} px > 140`);
if (!(g.striscia <= 52)) prob.push(`striscia ${g.striscia} px > 52`);
if (g.trab.length) prob.push('trabocca: ' + g.trab.join(' | '));
if (g.piccole.length) prob.push('scritte sotto 12 px: ' + g.piccole.join(' | '));
if (g.sovr.length) prob.push('sovrapposti: ' + g.sovr.join(' | '));
if (n.k.length) prob.push('a testo normale righe rimpicciolite: ' + n.k.join(','));
if (errori.length) prob.push('errori: ' + errori.join(' | '));
await b.close(); srv.close();
const ok = !prob.length;
console.log(ROSSO ? 'braccio ROSSO (__CPM_NO_G1575)' : 'braccio VERDE', ok ? 'nessun problema' : prob.join(' ; '));
if (ROSSO) { if (ok) { console.log('ROSSO NON VISTO: il guardiano non distingue'); process.exit(1); } console.log('OK rosso visto'); process.exit(0); }
process.exit(ok ? 0 : 1);
