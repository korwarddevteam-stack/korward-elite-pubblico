#!/usr/bin/env node
/* [giro 1265 · PO-1492] GUARDIANO «la settimana senza scelte non e' piu' una finestra».
   Censimento 1246: «Questa settimana» (racconto + variazioni + riga del mister, solo «Capito») si apriva ~14 volte a stagione e
   copriva la Home. Ora sta in un riquadro di una riga in cima alla Home. Sullo stesso banco di scelte-1253 (carriera con piu'
   scelte in sospeso) a 360x740 col testo al 130% e a 412x915 al 100%, apre una settimana senza scelte col mister
   (__CPM_CAREER.settimana1265) e pretende:
   A nessuna finestra (settimana23 / velo) · B il riquadro c'e', alto al massimo 44 px, sopra «Da decidere»
   C «Vivi la settimana» (avanza23) resta sopra la piega, nessuno scorrimento orizzontale
   D al tocco si apre (racconto intero, variazioni, mister) e la × lo toglie.
   Verde: tutto a posto su entrambe le taglie. Rosso (--rosso, __CPM_NO_G1265): torna la finestra, il guardiano deve cadere.
   CPM_FOTO=1 scrive le foto in out/settimana-1265/. Uso: node settimana-1265.mjs [--rosso] */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.argv.includes('--rosso');
const TAGLIE = [[360, 740, 130], [412, 915, 100]];
const OUT = 'out/settimana-1265'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = []; const righe = []; let buone = 0;
const misura = (page) => page.evaluate(() => {
  const fix = [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); if (s.position !== 'fixed') return false; const r = e.getBoundingClientRect(); return r.width > innerWidth * 0.6 && r.top > innerHeight * 0.5 && r.height > 20 && r.height < innerHeight * 0.4; });
  const piega = Math.min(innerHeight, ...fix.map(e => e.getBoundingClientRect().top));
  const r = (s) => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return [Math.round(q.top), Math.round(q.bottom)]; };
  const velo = [...document.querySelectorAll('.cpm-velo150')].some(e => e.getBoundingClientRect().height > 0);
  return { piega: Math.round(piega), box: r('[data-cpm="settimana1265"]'), corpo: r('[data-cpm="settimana1265-corpo"]'), scelte: r('[data-cpm="scelte199"]'), cta: r('[data-cpm="avanza23"]'),
    fin: !!document.querySelector('[data-cpm="settimana23"]'), velo, oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    testo: (document.querySelector('[data-cpm="settimana1265"]') || {}).innerText || '' };
});
for (const [w, h, pc] of TAGLIE) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G1265 = 1; }, ROSSO);
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(900);
  const m0 = await misura(page); const tag = `${w}/${pc}%`;
  const id = await page.evaluate(() => window.__CPM_CAREER.settimana1265(true)); await sleep(1200);
  const m1 = await misura(page);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-chiuso.png` });
  const A = !m1.fin && !m1.velo;
  const hBox = m1.box ? m1.box[1] - m1.box[0] : 0;
  const B = !!m1.box && hBox <= 44 && (!m1.scelte || m1.box[1] <= m1.scelte[0]);
  const C = !!m1.cta && m1.cta[1] <= m1.piega && m1.oriz <= 0;
  righe.push(`${tag}: evento ${id} · finestra ${m1.fin ? 'aperta' : 'no'}${m1.velo ? ' (velo)' : ''} ${A ? '✓' : '✗'} · riquadro ${m1.box ? m1.box.join('-') + ' px, alto ' + hBox : 'assente'}, «Da decidere» da ${m1.scelte ? m1.scelte[0] : '-'} ${B ? '✓' : '✗'} · «Vivi la settimana» ${m1.cta ? m1.cta.join('-') : 'assente'} (prima ${m0.cta ? m0.cta.join('-') : '-'}), piega ${m1.piega}, oriz ${m1.oriz} ${C ? '✓' : '✗'}`);
  let D = false;
  if (m1.box) {
    await page.click('[data-cpm="settimana1265-apri"]'); await sleep(700);
    const m2 = await misura(page);
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/verde-${w}-aperto.png` });
    const aperto = !!m2.corpo && /mister/i.test(m2.testo) && /Morale|Forma|Fatica/.test(m2.testo);
    await page.click('[data-cpm="settimana1265-chiudi"]'); await sleep(700);
    const m3 = await misura(page);
    D = aperto && !m3.box && !m3.fin;
    righe.push(`${tag}: aperto ${m2.box ? m2.box.join('-') : '-'} px con variazioni e mister ${aperto ? '✓' : '✗'} · × lo toglie ${!m3.box ? '✓' : '✗'}`);
  } else righe.push(`${tag}: D non provato (niente riquadro)`);
  if (A && B && C && D) buone++;
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r);
if (errori.length) console.log('errori di pagina: ' + errori.join(' | '));
const verde = buone === TAGLIE.length && !errori.length;
console.log(`${ROSSO ? 'ROSSO' : 'VERDE'}: ${buone}/${TAGLIE.length} taglie a posto`);
if (ROSSO) { console.log(buone === 0 ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(buone === 0 ? 0 : 1); }
console.log(verde ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(verde ? 0 : 1);
