// [giro 1260 · PO-1487] QUATTRO STATI, QUATTRO FACCE (Antonio 22/12: «nuovi template di stati, perche' molto spesso sono tutti uguali»).
// Sul salvataggio di prova (inizio carriera: nessun trofeo, nessuna edizione, patrimonio senza storico) e sulla sua variante Primavera
// (ufficio chiuso) apre le schede e misura gli stati: ce ne devono essere almeno tre TIPI diversi (vuoto/attesa/bloccato), ognuno con un
// aspetto suo (bordo tratteggiato per il vuoto, filo laterale per l'attesa, lucchetto per il bloccato), titolo leggibile e niente fuori
// schermo. Taglie 360x740 al 130% e 412x915 al 100%. Rosso __CPM_NO_G1260: tornano le righe grigie e il guardiano deve essere rosso.
// CPM_FOTO=1 → out/stati-1260/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/stati-1260'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
const u18 = JSON.parse(JSON.stringify(SAVE)); u18.player.proStatus = 'u18';
const noClub = JSON.parse(JSON.stringify(SAVE)); noClub.player.proStatus = 'u18'; noClub.player.club = null;
const TABS = ['ufficio', 'coppe', 'standings', 'profile', 'club'];
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const tipi = {}; const difetti = [];
  for (const [nome, save] of [['pro', SAVE], ['u18', u18], ['senza-club', noClub]]) {
    const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await installCdnRoutes(page);
    if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1260 = 1; });
    await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save });
    page.on('pageerror', e => errori.push(w + ' ' + nome + ': ' + e.message));
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
    for (const t of TABS) {
      try { await page.evaluate(t => window.__CPM_CAREER.goTab(t), t); } catch (e) { continue; }
      await sleep(900);
      // apre le fisarmoniche chiuse: gli stati vivono spesso li' dentro
      await page.evaluate(() => { for (const d of document.querySelectorAll('details:not([open])')) d.open = true; for (const x of document.querySelectorAll('[aria-expanded="false"]')) { try { x.click(); } catch (e) {} } }); await sleep(600);
      const m = await page.evaluate(() => [...document.querySelectorAll('[data-stato1260]')].filter(e => e.getBoundingClientRect().width).map(e => {
        const cs = getComputedStyle(e), r = e.getBoundingClientRect(), tit = e.querySelector('span > span');
        return { tipo: e.dataset.tipo, stile: cs.borderTopStyle, sx: parseFloat(cs.borderLeftWidth) / Math.max(0.1, parseFloat(cs.borderTopWidth)), lucc: /🔒/.test(e.innerText), quando: /⏳/.test(e.innerText), fuori: r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 1, testo: e.innerText.split('\n')[0].slice(0, 40) };
      }));
      for (const s of m) {
        (tipi[s.tipo] = tipi[s.tipo] || []).push(nome + '/' + t + ': ' + s.testo);
        const faccia = s.tipo === 'vuoto' ? s.stile === 'dashed' : s.tipo === 'attesa' ? (s.sx >= 2.5 && s.quando) : s.tipo === 'bloccato' ? s.lucc : true;
        if (!faccia || s.fuori) difetti.push(`${nome}/${t} ${s.tipo}${faccia ? '' : ' senza la sua faccia'}${s.fuori ? ' fuori schermo' : ''}`);
      }
      if (process.env.CPM_FOTO && !ROSSO) { const els = await page.$$('[data-stato1260]'); let i = 0; for (const el of els) { try { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); const par = await el.evaluateHandle(e => e.parentElement.getBoundingClientRect().height > 400 ? e : e.parentElement); await par.asElement().screenshot({ path: `${OUT}/verde-${w}-${nome}-${t}-${i++}.png` }); } catch (e) {} } }
    }
    await page.close();
  }
  const nTipi = Object.keys(tipi).length;
  const bloccati = (tipi.bloccato || []).length;
  const ok = nTipi >= 3 && bloccati >= 2 && !difetti.length;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: tipi visti ${nTipi} (${Object.entries(tipi).map(([k, v]) => k + ' ' + v.length).join(' · ') || 'nessuno'}) · difetti ${difetti.length ? difetti.slice(0, 4).join(', ') : 'nessuno'} · ${ok ? 'VERDE' : 'ROSSO'}`);
  if (!ROSSO) for (const [k, v] of Object.entries(tipi)) righe.push(`   ${k}: ${[...new Set(v)].slice(0, 5).join(' | ')}`);
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] stati-1260: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
