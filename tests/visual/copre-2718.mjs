// [giro 2718 · PO-2945] Sul telefono (salvataggio col rinnovo in corso, 384x758) la barra fissa «Vivi la settimana» (giro 1939)
// copriva il «Non ora» della carta scarpino: con UNA sola scelta in «Da decidere» la carta resta aperta senza [data-dec1253-corpo],
// e la barra non sapeva di dover stare nascosta. Ora nessun tasto della sezione delle scelte finisce sotto la barra.
// VERDE: rinnovo accettato, «Il peso della maglia» chiusa, resta la carta scarpino aperta: a 384x758 (testo normale) e 360x640
// (+30%) nessun tasto di [data-cpm=scelte199] e' sotto la barra, in cima e dopo ogni scorrimento di 120 px; il tasto «Non ora» si
// raggiunge con elementFromPoint quando e' sopra le strisce. Inoltre (controllo largo) a fondo pagina nessun tasto della Home resta sotto la
// barra (mentre si scorre i tasti le passano sotto come sotto le strisce: si raggiungono scorrendo).
// ROSSO (--rosso, __CPM_NO_G2718): la barra copre «Non ora» → CADE.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const SAVE = fs.readFileSync(new URL('./fixtures/rinnovo-2718.json', import.meta.url), 'utf8');
const TAGLIE = [[384, 758, ''], [360, 640, '30']];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [], guasti = []; let giudicati = 0, nonOra = 0;
for (const [w, h, tg] of TAGLIE) {
  const tag = `${w}x${h}${tg ? '+' + tg : ''}`;
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  await page.addInitScript(([s, r, tg]) => { if (!sessionStorage.getItem('pl')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('pl', '1'); } window.__CPM_G1253 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G2718 = 1; if (tg) try { localStorage.setItem('cpm-testo-grande', tg); } catch (e) {} }, [SAVE, ROSSO, tg]);
  page.on('pageerror', e => errori.push(tag + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(2500);
  const tap = (rx, dentro) => page.evaluate(([s, d]) => { const r = new RegExp(s, 'i'); const box = d ? document.querySelector(d) : document; if (!box) return false; const x = [...box.querySelectorAll('button')].filter(e => r.test((e.textContent || '').trim()) && e.getBoundingClientRect().height > 0).pop(); if (x) { x.click(); return true; } return false; }, [rx, dentro || '']);
  const passi = [['CONTINUA', 4000], ['PARLIAMO DEL RINNOVO', 1500], ["Accetta l'offerta del club", 3500]];
  let ok = true; for (const [rx, t] of passi) { if (!await tap(rx)) { ok = false; guasti.push(`${tag}: passo «${rx}» non trovato`); break; } await sleep(t); }
  if (!ok) { await page.close(); continue; }
  await page.evaluate(() => { const st = document.createElement('style'); st.textContent = '*{transition:none!important;animation:none!important}'; document.head.appendChild(st); });
  await page.evaluate(() => { const r = [...document.querySelectorAll('[data-cpm^=scelta199-]')].find(x => /peso della maglia/i.test(x.textContent)); const bt = r && r.querySelector('button'); bt && bt.click(); }); await sleep(1200);
  await tap('^Continua'); await sleep(2500);
  const misura = () => page.evaluate(() => {
    const barra = document.querySelector('[data-cpm="barra1939"]'); const strisce = document.querySelector('.cpm-nav-strisce') || document.querySelector('.cpm-nav-bar');
    const q = barra && barra.getBoundingClientRect(); const cima = strisce.getBoundingClientRect().top;
    const sotto = (e) => { if (!q) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.bottom > q.top + 1 && r.top < q.bottom - 1; };
    const sc = [...document.querySelectorAll('.cpm-scroll [data-cpm="scelte199"] button')];
    const coperti = sc.filter(sotto).map(e => e.textContent.trim().slice(0, 30));
    const larghi = [...document.querySelectorAll('.cpm-scroll button')].filter(e => !e.closest('[data-cpm="scelte199"]') && !e.closest('[data-cpm="avanza23"]') && !(e.matches('[data-cpm="avanza23"]')) && !e.closest('.cpm-nav-bar')).filter(sotto).map(e => e.textContent.trim().slice(0, 30));
    const no = sc.find(e => /^Non ora$/.test(e.textContent.trim())); let raggiunto = null;
    if (no) { const r = no.getBoundingClientRect(); if (r.top >= 0 && r.bottom <= cima) { const x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); raggiunto = !!x && (x === no || no.contains(x)); } }
    return { barra: !!barra, coperti, larghi, scelta: /scarpino/i.test((document.querySelector('[data-cpm="scelte199"]') || {}).textContent || ''), nonOra: !!no, raggiunto, sct: Math.round(document.querySelector('.cpm-scroll').scrollTop), max: document.querySelector('.cpm-scroll').scrollHeight - document.querySelector('.cpm-scroll').clientHeight };
  });
  await page.evaluate(() => { document.querySelector('.cpm-scroll').scrollTop = 0; }); await sleep(700);
  let m = await misura(); if (!m.scelta || !m.nonOra) { guasti.push(`${tag}: carta scarpino aperta non trovata (non giudicato)`); await page.close(); continue; }
  for (let i = 0; i < 12; i++) {
    giudicati++; if (m.coperti.length) guasti.push(`${tag} scroll ${m.sct}: la barra copre ${JSON.stringify(m.coperti)}`);
    if (m.larghi.length && m.sct >= m.max - 1) guasti.push(`${tag} scroll ${m.sct}: la barra copre fuori dalle scelte ${JSON.stringify(m.larghi)}`);
    if (m.raggiunto === false) guasti.push(`${tag} scroll ${m.sct}: «Non ora» a vista ma il tocco va altrove`); if (m.raggiunto) nonOra++;
    if (i === 0) await page.screenshot({ path: `out/copre-2718-${tag}${ROSSO ? '-rosso' : ''}.png` });
    if (m.sct >= m.max - 1) break;
    await page.evaluate(() => { document.querySelector('.cpm-scroll').scrollTop += 120; }); await sleep(600); m = await misura();
  }
  console.log(tag, 'viste', giudicati, 'barra', m.barra);
  await page.close();
}
await b.close(); srv.close();
if (errori.length) guasti.push(...errori.map(e => 'errore pagina ' + e));
if (!nonOra) guasti.push('«Non ora» mai raggiunto col tocco (non giudicato)');
const fail = guasti.length > 0 || giudicati < 4;
console.log(guasti.join('\n'));
const braccio = ROSSO ? 'ROSSO' : 'VERDE';
if (ROSSO) { console.log(`${braccio}: ${fail ? 'CADE come atteso' : 'NON CADE'} (viste ${giudicati})`); process.exit(fail ? 0 : 1); }
console.log(`${braccio}: ${fail ? 'CADE' : 'PASSA'} (viste ${giudicati}, «Non ora» toccabile in ${nonOra})`); process.exit(fail ? 1 : 0);
