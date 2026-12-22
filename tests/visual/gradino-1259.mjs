// [giro 1259 · PO-1486] Profilo: il «Prossimo gradino» e' una lista di controllo (una riga per requisito, soglia, valore di oggi, fatto o no,
// conto «N di T»). Giudica: la lista c'e', ogni riga dice il vero (valore di oggi contro la soglia scritta nella riga), il conto torna,
// niente scorrimento orizzontale a 360 px col testo al 130%. Verde + rosso (__CPM_NO_G1259: la frase di prima). CPM_FOTO=1 → out/gradino-1259/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/gradino-1259'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let verde = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1259 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_CAREER.goTab('profile')); await sleep(1000);
  const m = await page.evaluate(() => {
    const g = document.querySelector('[data-cpm="gradino1259"]'); const oriz = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    if (!g) { const t = [...document.querySelectorAll('.cpm-leggi289')].find(e => /Prossimo gradino/.test(e.innerText)); if (t) t.scrollIntoView({ block: 'center' }); return { c: false, oriz }; }
    g.scrollIntoView({ block: 'center' });
    const num = s => { const x = String(s).match(/\d+(?:,\d+)?/); return x ? parseFloat(x[0].replace(',', '.')) : NaN; };
    const rr = [...g.querySelectorAll('[data-cpm="gradino1259-req"]')].map(r => { const sp = r.children; const l = sp[1].innerText, ora = sp[2].innerText;
      const soglia = num(l), val = num(ora); return { l, ora, ok: r.dataset.okr === '1', vero: val >= soglia, alta: Math.round(r.getBoundingClientRect().height), tagliata: sp[2].scrollWidth > sp[2].clientWidth + 1 }; });
    return { c: true, ok: +g.dataset.ok, tot: +g.dataset.tot, conto: g.innerText.match(/(\d+) di (\d+)/)?.[0], rr, oriz };
  });
  const tag = `${w}/${pc}%`;
  if (!m.c) { verde = false; righe.push(`${tag}: lista del gradino ASSENTE · ROSSO`); }
  else {
    const falsi = m.rr.filter(r => r.ok !== r.vero); const tagl = m.rr.filter(r => r.tagliata);
    const ok = m.rr.length >= 3 && m.rr.length === m.tot && m.rr.filter(r => r.ok).length === m.ok && m.conto === `${m.ok} di ${m.tot}` && !falsi.length && !tagl.length && m.oriz <= 0;
    if (!ok) verde = false;
    righe.push(`${tag}: ${m.rr.length} requisiti, conto «${m.conto}» · righe che dicono il falso: ${falsi.length ? falsi.map(r => r.l + ' ' + r.ora).join('; ') : 'nessuna'} · valori tagliati ${tagl.length} · ${m.rr.map(r => (r.ok ? '✓ ' : '○ ') + r.l + ' = ' + r.ora).join(' | ')} · ${ok ? 'VERDE' : 'ROSSO'}`);
  }
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); verde = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] gradino-1259: ${verde ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (verde ? 1 : 0) : (verde ? 0 : 1));
