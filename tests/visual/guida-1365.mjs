// [giro 1365 · PO-1592] La guida del primo giorno detta a chi non sa nulla: otto schede, nessuna parola tecnica («2D», «3D»,
// «attributi», «dashboard»), ogni testo entro 240 caratteri, ogni scheda dentro lo schermo a 360x740 col testo al 130%.
// Percorso vero (senza ?cpmtest=1): provini finiti → Offerte → «Scegli» → la guida si apre sulla prima Home.
// Verde + rosso (__CPM_NO_G1365 = testi di prima). CPM_FOTO=1 → out/guida-1365/.
import { startServer, launchBrowser, sleep, TRIALPROG, apriPagina } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/guida-1365'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const TECNICHE = /\b[23]D\b|attribut|dashboard/i;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = []; const difetti = [];
const { ctx, page } = await apriPagina(b, port, { k: 'tel', w: 360, h: 740, touch: true }, { trial: TRIALPROG, tema: 'scuro', rossi: ROSSO ? ['__CPM_NO_G1365', '__CPM_NO_G2654'] : ['__CPM_NO_G2654'] /* [giro 2654] all'arrivo in Home c'e' una scheda sola: qui si leggono le quattro della guida intera */ }, '', errori);
await page.addStyleTag({ content: 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}' });
await sleep(2500);
await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(y => /Scegli/i.test(y.innerText)); x && x.click(); });
const guida = () => page.evaluate(() => { const e = document.querySelector('[data-cpm="finestra230"]'); if (!e || !e.querySelector('[data-cpm="tutorial-avanti"]')) return null; const r = e.getBoundingClientRect(); const p = [...e.querySelectorAll('div,p')].filter(d => !d.children.length).map(d => d.innerText || '').sort((a, c) => c.length - a.length)[0] || ''; return { passo: e.getAttribute('data-guida922'), testo: p.trim(), top: r.top, bottom: r.bottom, h: innerHeight }; });
let g = null; for (let i = 0; i < 40 && !g; i++) { await sleep(300); g = await guida(); }
const viste = [];
for (let i = 0; i < 12 && g; i++) {
  viste.push(g); if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${i + 1}.png` });
  const ultimo = await page.evaluate(() => /Inizia la carriera|Torna al gioco/.test(document.querySelector('[data-cpm="tutorial-avanti"]')?.textContent || ''));
  await page.click('[data-cpm="tutorial-avanti"]'); await sleep(400); if (ultimo) break; g = await guida();
}
const ATTESE = ROSSO ? 8 : 4; /* [giro 2255] la guida del primo giorno ha 4 schede; il rosso di questo guardiano torna ai testi del 922 (8) */
if (viste.length !== ATTESE) difetti.push(`schede viste ${viste.length} (attese ${ATTESE})`);
for (const v of viste) {
  const m = v.testo.match(TECNICHE); if (m) difetti.push(`scheda ${+v.passo + 1}: parola tecnica «${m[0]}»`);
  if (v.testo.length > 240) difetti.push(`scheda ${+v.passo + 1}: ${v.testo.length} caratteri (tetto 240)`);
  if (v.top < 0 || v.bottom > v.h) difetti.push(`scheda ${+v.passo + 1}: fuori schermo (${Math.round(v.top)}-${Math.round(v.bottom)} su ${v.h})`);
}
await ctx.close(); await b.close(); srv.close();
console.log(`schede ${viste.length} · caratteri ${viste.map(v => v.testo.length).join('/')}`);
for (const d of difetti) console.log('  ✗ ' + d); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); difetti.push('errori di pagina'); }
const verde = difetti.length === 0;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] guida-1365: ${verde ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (verde ? 1 : 0) : (verde ? 0 : 1));
