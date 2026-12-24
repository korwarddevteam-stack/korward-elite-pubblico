/* [giro 1640 · PO-1867] La guida del primo giorno dice il vero nella versione di oggi:
   A. ogni nome fra «…» della guida e' scritto davvero in un tasto del gioco (fuori dalla guida stessa);
   B. la scheda di «Avvia Stagione» dice che si puo' aprire in una schermata sola (la scelta Veloce/Completa del giro 1138/1430 esiste);
   C. il tasto accanto a «Gioca» nella card «Prossima» si chiama come lo chiama la guida («Simula»).
   Verde + rosso (CPM_ROSSO=1 → __CPM_NO_G1640: le frasi del giro 1365 devono cadere su B e C). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = !!process.env.CPM_ROSSO;
const html = fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
await page.addInitScript(r => { if (r) window.__CPM_NO_G1640 = 1; }, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => typeof TUTORIAL_STEPS !== 'undefined', null, { timeout: 90000 });
const passi = await page.evaluate(() => TUTORIAL_STEPS.map(s => s.text));
await b.close(); srv.close();
const i0 = html.indexOf('const TUTORIAL_STEPS='), i1 = html.indexOf('function TutorialOverlay', i0);
const resto = html.slice(0, i0) + html.slice(i1);
const mot = [];
const nomi = [...new Set(passi.join(' ').match(/«[^»]+»/g) || [])].map(x => x.slice(1, -1));
for (const n of nomi) if (!resto.includes(n) && !resto.toLowerCase().includes(n.toLowerCase())) mot.push(`A: «${n}» non e' scritto in nessun tasto`);
const av = passi.find(t => /«Avvia Stagione»/.test(t)) || '';
if (!/schermata/i.test(av)) mot.push('B: la scheda di «Avvia Stagione» non dice che si apre anche in una schermata sola');
if (!/Veloce[^<]{0,4}tutto in una schermata/i.test(resto)) mot.push('B: la scelta «Veloce — tutto in una schermata» non c\'e\' piu\': ricontrollare la guida');
const vel = passi.find(t => /Simula/.test(t)) || '';
if (!/«Simula»/.test(vel)) mot.push('C: la guida non chiama «Simula» il tasto accanto a «Gioca»');
if (!/data-cpm="simula-v2"/.test(resto)) mot.push('C: il tasto simula-v2 della card non c\'e\' piu\'');
console.log('nomi controllati: ' + nomi.join(' · '));
console.log(`[${ROSSO ? 'rosso' : 'verde'}] guida-1640: ${mot.length ? 'ROSSO — ' + mot.join(' · ') : 'VERDE'}`);
process.exit(ROSSO ? (mot.length ? 0 : 1) : (mot.length ? 1 : 0));
