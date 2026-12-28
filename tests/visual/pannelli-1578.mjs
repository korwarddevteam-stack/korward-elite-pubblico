/* [giro 1578 · PO-1805, coordinatore 23/12 dopo «Scena 3d coperta» di Antonio] GUARDIANO UNICO DELLE SCENE 3D CON UN PANNELLO SOPRA:
   conferenza stampa / intervista (src/18 + src/16 SalaStampa1187), ufficio del mister (UfficioColloquio862), infermeria (InfermeriaScena1018) e bordo campo (BordoCampo876),
   a 384x758 (il telefono di Antonio) e 412x915. Per ciascuna: la scena libera occupa almeno il 38% dell'altezza dello schermo, il pannello
   finisce dentro lo schermo e non ha un fondo vuoto (al massimo 30 px fra l'ultima riga e il bordo, padding compreso).
   Verde + rosso (CPM_ROSSO=1 → __CPM_NO_G1577 + __CPM_NO_G1578: le misure di prima devono cadere). CPM_FOTO=1 → out/pannelli-1578/. */
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'node:fs';
const ROSSO = !!process.env.CPM_ROSSO; const OUT = 'out/pannelli-1578'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const SAVE190 = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const CASI = [
  { k: 'conferenza', save: SAVE, fl: [], js: "window.__CPM_CAREER.forceInterview('win')", sc: '[data-cpm="intervista231"]', pan: '[data-cpm="intervista231"] .cpm-pan150', libera: 'sopra' },
  { k: 'ufficio', save: SAVE, fl: ['__CPM_UFFICIO862'], js: "window.__CPM_CAREER.misterUfficio862('fiducia')", sc: '[data-cpm="ufficio862"]', pan: '[data-cpm="ufficio862"] > div:nth-child(2)', libera: 'primo' },
  { k: 'infermeria', save: SAVE, fl: ['__CPM_INFERMERIA1018'], js: "window.__CPM_CAREER.patch({injured:true,injuryWeeks:2,originalInjuryWeeks:2,injuryType:'stiramento',injurySeverity:'medio',returnPenaltyWeeks:0}); setTimeout(()=>window.__CPM_CAREER.step(),600)", sc: '[data-cpm="infermeria1018"]', pan: '[data-cpm="infermeria1018"] [data-cpm="infermeria1018-voce"]'/* [giro 3438] non la copia che si prepara dietro */, libera: 'primo' },
  { k: 'bordocampo', save: SAVE190, fl: ['__CPM_BC876'], js: "window.__CPM_CAREER.bordoCampo876(true)", sc: '[data-cpm="bordocampo876"]', pan: '[data-cpm="bordocampo876"] > div:nth-child(2)', libera: 'primo', seconda: true },
];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let tutteVerdi = true; const righe = [];
for (const C of CASI) for (const [W, H] of [[384, 758], [412, 915]]) {
  const errori = []; const page = await b.newPage({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true });
  await installCdnRoutes(page); await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: C.save });
  await page.addInitScript(([fl, r]) => { window.__CPM_GLB = true; for (const f of fl) window[f] = 1; if (r) { window.__CPM_NO_G1577 = 1; window.__CPM_NO_G1578 = 1; } }, [C.fl, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 });
  await entraInCarriera(page, errori); await sleep(800);
  await page.evaluate(js => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} return (0, eval)(js); }, C.js);
  if (C.seconda) { await sleep(400); await page.evaluate(js => (0, eval)(js), C.js); }
  const aperta = await page.waitForSelector(C.pan, { timeout: 32000 }).then(() => true).catch(() => false);
  await sleep(2500);
  const m = aperta ? await page.evaluate(([sel, pan, lib]) => { const s = document.querySelector(sel), p = document.querySelector(pan); if (!s || !p) return null;
    const pr = p.getBoundingClientRect(); const ps = getComputedStyle(p);
    const fondo = Math.max(...[...p.children].filter(x => x.getBoundingClientRect().height > 0).map(x => x.getBoundingClientRect().bottom));
    const libera = lib === 'sopra' ? pr.top : s.firstElementChild.getBoundingClientRect().height;
    return { vh: innerHeight, libera: Math.round(libera), pan: [Math.round(pr.top), Math.round(pr.height)], vuoto: Math.round(Math.min(pr.bottom, innerHeight) - Math.min(fondo, pr.bottom)), fuori: pr.bottom > innerHeight + 1, pad: parseFloat(ps.paddingBottom) || 0 }; }, [C.sc, C.pan, C.libera]) : null;
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${C.k}-${W}x${H}.png` });
  const mot = [];
  if (!m) mot.push('scena non aperta'); else {
    if (m.libera < 0.38 * m.vh) mot.push(`scena ${m.libera} px = ${Math.round(100 * m.libera / m.vh)}% < 38%`);
    if (m.vuoto > 30) mot.push(`fondo vuoto ${m.vuoto} px`);
    if (m.fuori) mot.push('pannello fuori schermo'); }
  if (mot.length) tutteVerdi = false;
  righe.push(`${C.k} ${W}x${H}: ${m ? `scena ${m.libera} px (${Math.round(100 * m.libera / m.vh)}%), pannello ${m.pan[1]} px, fondo vuoto ${m.vuoto}` : '?'} → ${mot.length ? 'NO: ' + mot.join(' · ') : 'ok'}`);
  if (errori.length) righe.push('   errori: ' + errori.slice(0, 2).join(' | '));
  await page.close();
}
await b.close(); srv.close();
console.log(righe.join('\n')); console.log(`[${ROSSO ? 'rosso' : 'verde'}] pannelli-1578: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
