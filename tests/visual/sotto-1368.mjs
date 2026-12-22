// [giro 1368 · PO-1595] In Primavera (primo avvio) il sotto-titolo di «Avvia Stagione» nomina solo i passi d'apertura in sospeso (obiettivi, maglia, presentazione), mai «ritiro» o «raduno» che li' non esistono. Basato sul giro 1366: Prima settimana del primo avvio: finita l'apertura di stagione («Avvia Stagione» → «Veloce» → «Avvia la
// stagione» → «Si parte!») il tasto principale della Home dice «Vivi la Settimana», non di nuovo «Avvia Stagione · ritiro, raduno e
// presentazioni». E PRIMA dell'apertura dice ancora «Avvia Stagione». Percorso vero (senza ?cpmtest=1): provini finiti → Offerte →
// «Scegli» → guida saltata. 360x740 al 130%. Verde + rosso (__CPM_NO_G1368). CPM_FOTO=1 → out/sotto-1368/.
import { startServer, launchBrowser, sleep, TRIALPROG, apriPagina } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/sotto-1368'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = []; const difetti = [];
const { ctx, page } = await apriPagina(b, port, { k: 'tel', w: 360, h: 740, touch: true }, { trial: TRIALPROG, tema: 'scuro', rossi: ROSSO ? ['__CPM_NO_G1368'] : [] }, '', errori);
await page.addStyleTag({ content: 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}' });
const clic = rx => page.evaluate(s => { const r = new RegExp(s, 'i'); const x = [...document.querySelectorAll('button')].filter(y => r.test((y.innerText || '').trim().replace(/\s+/g, ' ')) && y.offsetParent && !y.disabled).pop(); if (!x) return false; x.click(); return true; }, rx);
const attendi = async (rx, ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(s => [...document.querySelectorAll('button')].some(y => new RegExp(s, 'i').test((y.innerText || '').trim().replace(/\s+/g, ' ')) && y.offsetParent && !y.disabled), rx)) return true; await sleep(300); } return false; };
const tasto = () => page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(y => /Avvia Stagione|Vivi la Settimana/i.test(y.innerText || '') && y.offsetParent); return x ? x.innerText.replace(/\s+/g, ' ').trim() : ''; });
await attendi('^scegli'); await clic('^scegli');
if (await attendi('^salta$')) await clic('^salta$'); await sleep(800);
const prima = await tasto();
if (!/Avvia Stagione/i.test(prima)) difetti.push(`prima dell'apertura il tasto dice «${prima}» (atteso «Avvia Stagione»)`);
if (/ritiro|raduno/i.test(prima)) difetti.push(`in Primavera il tasto promette ritiro o raduno: «${prima}»`);
if (!/maglia/i.test(prima)) difetti.push(`il tasto non nomina i passi in sospeso: «${prima}»`);
const passi = ['avvia stagione', '^⚡ veloce', '^⚡ avvia la stagione', '^si parte'];
for (const p of passi) { if (!(await attendi(p))) { difetti.push(`passo «${p}» non trovato`); break; } await clic(p); await sleep(900); }
await sleep(1500);
const dopo = await tasto();
if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}.png` });
if (!/Vivi la Settimana/i.test(dopo) || /Avvia Stagione/i.test(dopo)) difetti.push(`dopo «Si parte!» il tasto dice «${dopo}» (atteso «Vivi la Settimana»)`);
await ctx.close(); await b.close(); srv.close();
console.log(`prima: «${prima}» · dopo: «${dopo}»`);
for (const d of difetti) console.log('  ✗ ' + d); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); difetti.push('errori'); }
const verde = difetti.length === 0;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] sotto-1368: ${verde ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (verde ? 1 : 0) : (verde ? 0 : 1));
