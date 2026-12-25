// [giri 2467-2469 · PO-2694/2695/2696] secondo passaggio di Agente e Ufficio (coordinatore 25/12: «migliorare anche le funzionalita'»).
// 2467: il compito della settimana si assegna SOLO in «Da fare ora», ogni tasto mostra il suo effetto, il suggerito porta «consigliato»;
//       il consiglio del procuratore non ha piu' il tasto «Assegna».
// 2468: con le sotto-schede il riquadro «Il tuo procuratore» si fonde nel consiglio (proc2468, Cambia + Licenzia con la conseguenza).
// 2469: Ufficio · Conto mostra «Ogni settimana» (entrano / escono / restano) e i conti tornano (entrano − escono = restano).
// Verde con __CPM_G2466; rosso __CPM_NO_G2467 + __CPM_NO_G2468 + __CPM_NO_G2469 + __CPM_NO_G2470 deve uscire ROSSO. 384x758 100% e 360x740 130%.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/funzioni-2467'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[384, 758, 100], [360, 740, 130]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_G2466 = 1; if (r) { window.__CPM_NO_G2467 = 1; window.__CPM_NO_G2468 = 1; window.__CPM_NO_G2469 = 1; window.__CPM_NO_G2470 = 1; } }, ROSSO);
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  const vai = async (tab, voce) => { await page.evaluate(t => window.__CPM_CAREER.goTab(t), tab); await sleep(900);
    await page.evaluate(v => { const bt = [...document.querySelectorAll('.cpm-tabs40 button')].find(x => (x.innerText || '').includes(v)); if (bt) bt.click(); }, voce); await sleep(700); };
  await vai('agente', 'Procuratore');
  const a = await page.evaluate(() => { const vis = e => e && e.offsetParent && e.getBoundingClientRect().height > 0;
    const ora = document.querySelector('[data-cpm="agente198-ora"]');
    const eff = ora ? [...ora.querySelectorAll('[data-cpm="effetto2467"]')].filter(vis).length : 0;
    const cons = ora ? [...ora.querySelectorAll('[data-cpm="consigliato2467"]')].filter(vis).length : 0;
    const assegnaFuori = [...document.querySelectorAll('.cpm-scroll button')].filter(b => vis(b) && /Assegna «/.test(b.innerText || '') && !(ora && ora.contains(b))).length;
    const proc = [...document.querySelectorAll('[data-cpm="proc2468"]')].some(vis), vecchio = [...document.querySelectorAll('[data-cpm="proc1387"]')].some(vis);
    const lic = [...document.querySelectorAll('[data-cpm="licenzia2468"]')].some(vis);
    return { eff, cons, assegnaFuori, proc, vecchio, lic, oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth }; });
  const okA = a.eff === 4 && a.cons <= 1 && a.assegnaFuori === 0 && a.proc && !a.vecchio && a.lic && a.oriz <= 0;
  if (!okA) tutteVerdi = false;
  righe.push(`${w}/${pc}% Agente · Procuratore: effetti sui tasti ${a.eff}/4 · consigliato ${a.cons} · tasti «Assegna» fuori da «Da fare ora» ${a.assegnaFuori} · procuratore in un riquadro ${a.proc && !a.vecchio ? 'si' : 'NO'} · Licenzia ${a.lic ? 'si' : 'NO'} · ${okA ? 'VERDE' : 'ROSSO'}`);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-agente.png` });
  await vai('ufficio', 'Conto');
  const u = await page.evaluate(() => { const f = document.querySelector('[data-cpm="flusso2469"]'); if (!f || !f.offsetParent) return null;
    const n = t => { const m = (t || '').replace(/\s/g, ' ').match(/([+\u2212-])€([\d.,]+)\s*(mln|mila)?/); if (!m) return null; let v = parseFloat(m[2].replace(/\./g, '').replace(',', '.')); v *= m[3] === 'mln' ? 1e6 : m[3] === 'mila' ? 1e3 : 1; return m[1] === '+' ? v : -v; };
    const vals = [...f.querySelectorAll('b')].filter(b => !b.closest('[data-cpm^="flusso2470"]')).map(b => n(b.innerText)); const nota = f.querySelector('[data-cpm="flusso2470-nota"]'); return { vals, nota: !!(nota && nota.offsetParent), txt: f.innerText.replace(/\n/g, ' | ') }; });
  let okU = false, det = 'riquadro «Ogni settimana» assente';
  if (u) { const v = u.vals; const net = v[v.length - 1], somma = v.slice(0, -1).reduce((x, y) => x + y, 0); okU = u.nota && v.every(x => x !== null) && v.length >= 2 && Math.abs(somma - net) <= Math.max(2000, Math.abs(net) * 0.02); det = `nota dei non contati ${u.nota ? 'si' : 'NO'} · ${u.txt} · entrano−escono ${Math.round(somma)} contro restano ${Math.round(net)}`; }
  if (!okU) tutteVerdi = false;
  righe.push(`${w}/${pc}% Ufficio · Conto: ${det} · ${okU ? 'VERDE' : 'ROSSO'}`);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-conto.png` });
  /* [giro 2470] svincolato a mercato chiuso (settimana 11): niente «qui sotto» a vuoto, niente «Contratto in corso», conto dichiarato fermo */
  await page.evaluate(() => window.__CPM_CAREER.patch({ contractExpired: true, week: 11 })); await sleep(1200);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  try { await page.getByText('Ho capito').first().click({ timeout: 3000 }); await sleep(600); } catch (e) {}
  await vai('agente', 'Contratto');
  const sv = await page.evaluate(() => { const ora = document.querySelector('[data-cpm="agente198-contratto"]'); const c = document.querySelector('[data-cpm="contratto-v2"]');
    return { ora: ora ? ora.innerText.replace(/\n/g, ' ') : '', contr: c ? c.innerText.replace(/\n/g, ' ') : '' }; });
  const silenzio = await page.evaluate(() => [...document.querySelectorAll('[data-cpm="agente198-compito-silenzio"]')].some(e => e.offsetParent));
  await page.evaluate(() => window.__CPM_CAREER.patch({ week: 2 })); await sleep(1000);
  try { await page.getByText('Ho capito').first().click({ timeout: 2000 }); await sleep(400); } catch (e) {}
  await vai('agente', 'Mercato');
  const lista = await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'); return { lista: /Mettiti in lista trasf/.test(sc ? sc.innerText : ''), fin: !!document.querySelector('[data-cpm="agente198-cerca"]') }; });
  await page.evaluate(() => window.__CPM_CAREER.patch({ week: 11 })); await sleep(800);
  await vai('ufficio', 'Conto');
  const fermo = await page.evaluate(() => { const f = document.querySelector('[data-cpm="flusso2470-fermo"]'); return !!(f && f.offsetParent); });
  const okS = sv.ora && !/qui sotto/.test(sv.ora) && /riapre/.test(sv.ora) && sv.contr && !/in corso · scade/.test(sv.contr) && fermo && !silenzio && !lista.lista && lista.fin;
  if (!okS) tutteVerdi = false;
  righe.push(`${w}/${pc}% Svincolato: «${sv.ora.slice(0, 120)}» · contratto «${sv.contr.slice(0, 40)}» · conto fermo ${fermo ? 'si' : 'NO'} · «Silenzio stampa» ${silenzio ? 'PRESENTE' : 'tolto'} · lista trasferimenti a mercato aperto ${lista.lista ? 'PRESENTE' : 'tolta'} (mercato aperto ${lista.fin ? 'si' : 'NO'}) · ${okS ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] funzioni-2467: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
