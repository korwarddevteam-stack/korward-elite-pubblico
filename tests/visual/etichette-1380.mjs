// [giro 1380 · PO-1607] Un solo stile per le etichette di sezione: nelle schede della carriera (Home, Stagione, Club, Profilo,
// Nazionale, Agente, Ufficio) ogni etichetta in MAIUSCOLO SPAZIATO di corpo piccolo (<= 13 px, spaziatura >= 0,5 px) e' in grassetto
// (peso >= 600), come il kit V2 («DA FARE ORA», «PATRIMONIO», occhielli di TitoloV2). Prima ~120 etichette scritte a mano erano a
// peso normale («SFIDE DA GRANDE», «IL PATTO CON LA CURVA»). Taglia 412x915 + 360x740 al 130%. Verde + rosso (__CPM_NO_G1380, il
// rosso deve trovarne almeno una sottile). CPM_FOTO=1 → out/etichette-1380/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/etichette-1380'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const SCHEDE = ['dashboard', 'standings', 'calendar', 'coppe', 'club', 'profile', 'nazionale', 'agente', 'ufficio'];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true; let totEtichette = 0;
for (const [w, h, pc] of [[412, 915, 100], [360, 740, 130]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1380 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  const sottili = [];
  for (const t of SCHEDE) {
    await page.evaluate(t => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab(t); }, t); await sleep(1100);
    const r = await page.evaluate(pc => {
      const out = { n: 0, sottili: [] };
      for (const el of document.querySelectorAll('.cpm-scroll *')) {
        if (!el.offsetParent) continue;
        const cs = getComputedStyle(el); if (cs.textTransform !== 'uppercase') continue;
        const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim(); if (own.length < 4 || !/[A-Za-zÀ-ÿ]{3}/.test(own)) continue;
        const fs = parseFloat(cs.fontSize), ls = parseFloat(cs.letterSpacing) || 0;
        if (fs > 13 * pc / 100 + 0.5 || ls < 0.5) continue;
        if (el.closest('button,[role=tab],[role=button],a')) continue;
        out.n++; if (parseInt(cs.fontWeight, 10) < 600) out.sottili.push(own.slice(0, 40));
      }
      return out;
    }, pc);
    totEtichette += r.n; for (const x of r.sottili) sottili.push(t + ': «' + x + '»');
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${t}.png` });
  }
  const ok = sottili.length === 0;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: etichette sottili ${sottili.length}${sottili.length ? ' — ' + sottili.slice(0, 6).join(' · ') : ''}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); console.log(`etichette maiuscole misurate: ${totEtichette}`);
if (totEtichette < 20) { console.log('troppo poche etichette misurate: non giudicato'); tutteVerdi = false; }
if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] etichette-1380: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
