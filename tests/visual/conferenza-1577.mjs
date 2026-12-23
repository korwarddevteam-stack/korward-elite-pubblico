/* [giro 1577 · PO-1804, Antonio 23/12 dal telefono «Scena 3d coperta»] Conferenza stampa: il foglio delle domande e' alto quanto il suo
   contenuto e lascia vedere la sala 3D sopra. A 384x758 (il telefono di Antonio) il foglio era 697 px con 267 vuoti e della sala restava
   una striscia di 61 px (giro 1431: 92vh fissi sotto 760 px). Controlla a 384x758 e 412x915 (testo normale) e a 360x640 col testo al 130%:
   foglio entro il 62% dello schermo o lo schermo meno 200 px (150 sotto i 700), niente spazio vuoto in fondo (<= 24 px), la sala occupa lo
   spazio sopra il foglio, la prima risposta e' a vista; nella stessa scena Giovanni Neri e il collega in sala non hanno la stessa faccia;
   etichetta della partita in italiano («GRANDE VITTORIA»); nome del giornalista leggibile sul foglio (contrasto >= 4,5).
   Verde + rosso (CPM_ROSSO=1 → window.__CPM_NO_G1577). CPM_FOTO=1 → out/conferenza-1577/. */
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'node:fs';
const ROSSO = !!process.env.CPM_ROSSO; const OUT = 'out/conferenza-1577'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errori = [];
let tutteVerdi = true; const righe = [];
const lum = (c) => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || ''); if (!m) return null; const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(+m[1]) + 0.7152 * f(+m[2]) + 0.0722 * f(+m[3]); };
for (const [W, H, PC] of [[384, 758, 100], [412, 915, 100], [360, 640, 130]]) {
  const page = await b.newPage({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true });
  await installCdnRoutes(page); await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(([pc, r]) => { if (r) window.__CPM_NO_G1577 = 1; const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, [PC, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 });
  await entraInCarriera(page, errori); await sleep(800);
  /* i tre giornalisti della foto di Antonio: Giovanni Neri chiede, Greco e un Ricci in sala; il Ricci e' scelto col volto di partenza di Neri */
  await page.evaluate(() => { const J = generateJournalists(); const g = voltoId23('giornalista', 'Giovanni Neri', 0);
    const r = ['Luca', 'Marco', 'Paolo', 'Andrea', 'Stefano', 'Roberto', 'Matteo', 'Davide', 'Simone', 'Fabio'].map(n => n + ' Ricci').find(n => voltoId23('giornalista', n, 0) === g) || 'Marco Ricci';
    window.__CPM_CAREER.patch({ journalists: [{ ...J[0], id: 'z0', f: false, name: 'Giovanni Neri', color: '#7c3aed' }, { ...(J[1] || J[0]), id: 'z1', f: true, name: 'Sara Greco' }, { ...(J[2] || J[0]), id: 'z2', f: false, name: r }] }); });
  await sleep(600);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.forceInterview('win', false, { notable: 'bigwin' }); }); await sleep(2500);
  const r = await page.evaluate(() => { const c = document.querySelector('[data-cpm="intervista231"] .cpm-pan150'); if (!c) return null; const cr = c.getBoundingClientRect();
    const cont = Math.max(...[...c.children].map(k => k.getBoundingClientRect().bottom)); const s = document.querySelector('[data-cpm-scena="intervista1187"],[data-cpm-scena="intervista2d"]');
    const facce = [...document.querySelectorAll('[data-cpm="intervista231"] img')].map(i => (i.getAttribute('src') || '').split('/').pop()).filter(x => /volto/.test(x));
    const nome = document.querySelector('[data-cpm="giornalista1577"]'); const r1 = document.querySelector('[data-cpm="risposta24"]');
    return { vh: innerHeight, top: Math.round(cr.top), h: Math.round(cr.height), vuoto: Math.round(Math.min(cr.bottom, innerHeight) - Math.min(cont, cr.bottom)), scena: s ? Math.round(s.getBoundingClientRect().height) : 0,
      gio: facce[0], sala: facce.slice(1, -1), inglese: /BIG WIN|BIG LOSS|HAT-TRICK/.test(c.innerText), col: nome ? getComputedStyle(nome).color : null, fondo: getComputedStyle(c).backgroundColor, r1: r1 ? Math.round(r1.getBoundingClientRect().bottom) : 9999 }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${W}x${H}-${PC}.png` });
  let ok = !!r, mot = [];
  if (r) { const cap = Math.max(r.vh * 0.62, r.vh - (r.vh >= 700 ? 200 : 150)) + 2;
    if (r.h > cap) mot.push(`foglio ${r.h} > ${Math.round(cap)}`);
    if (r.vuoto > 24) mot.push(`vuoto in fondo ${r.vuoto}`);
    if (r.scena < r.top - 2) mot.push(`sala ${r.scena} < spazio libero ${r.top}`);
    if (r.r1 > r.vh) mot.push('prima risposta fuori schermo');
    if (r.sala.includes(r.gio)) mot.push(`stessa faccia ${r.gio}`);
    if (r.inglese) mot.push('etichetta in inglese');
    const l1 = lum(r.col), l2 = lum(r.fondo); const cr = (l1 != null && l2 != null) ? (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05) : 0; if (cr < 4.5) mot.push(`nome giornalista ${cr.toFixed(2)}:1`);
    ok = mot.length === 0; } else mot.push('intervista non aperta');
  if (!ok) tutteVerdi = false;
  righe.push(`${W}x${H}/${PC}%: foglio ${r ? r.h : '?'} da ${r ? r.top : '?'}, sala ${r ? r.scena : '?'} → ${ok ? 'ok' : 'NO: ' + mot.join(' · ')}`);
  await page.close();
}
await b.close(); srv.close();
if (errori.length) console.log('errori', errori.slice(0, 3));
console.log(righe.join('\n')); console.log(`[${ROSSO ? 'rosso' : 'verde'}] conferenza-1577: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
