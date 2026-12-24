/* [giro 1601] sonda (non guardiano): prepara il salvataggio di un giocatore NUOVO come lo fa il gioco, dopo i provini: schermata
   «Offerte ricevute» (stato dei provini da c178-graf-lib, TRIALPROG), firma con la prima offerta (CLUB=n per la n-esima, da 1),
   poi scrive tutto il localStorage in OUT (default /tmp/primavera1601.json). Il file va a misura-racconti-1480 con SAVE_FILE=… per
   seguire Primavera e prima stagione da professionista. Env: NOME, NAZ (nazione), OVR, CLUB, OUT. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { TRIALPROG } from './c178-graf-lib.mjs';
const OUT = process.env.OUT || '/tmp/primavera1601.json'; const K = +(process.env.CLUB || 1);
const T = JSON.parse(JSON.stringify(TRIALPROG)); T.p.name = process.env.NOME || 'Nuovo Arrivo'; if (process.env.NAZ) T.p.nation = process.env.NAZ;
/* lo stato dei provini della libreria grafica porta proStatus 'youth' ed eta' 16, che la creazione vera non produce mai:
   qui il giocatore nasce come in CreateScreen (src/17: eta' 17, proStatus "u18", isU18, u18Seasons 0) */
Object.assign(T.p, { proStatus: 'u18', isU18: true, age: 17, u18Seasons: 0, position: 'Attaccante' });
if (process.env.OVR) { const o = +process.env.OVR; T.p.ovr = o; for (const k of Object.keys(T.p.stats)) T.p.stats[k] = o; }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
await page.addInitScript(t => { window.__CPM_GLB = false; if (!sessionStorage.getItem('p1601')) { sessionStorage.setItem('p1601', 1); localStorage.clear(); localStorage.setItem('cpm-trial-prog', JSON.stringify(t)); } }, T);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => /Offerte ricevute/.test(document.body.innerText || ''), null, { timeout: 60000 });
const offerte = await page.evaluate(() => document.body.innerText.slice(0, 2500));
await page.getByText(/^scegli →$/i).nth(K - 1).click();
await page.waitForFunction(() => !!localStorage.getItem('cpm-v3'), null, { timeout: 30000 }); await sleep(1500);
const ls = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
fs.writeFileSync(OUT, JSON.stringify(ls)); const p = JSON.parse(ls['cpm-v3']).player || JSON.parse(ls['cpm-v3']);
console.log('offerte:', offerte.replace(/\n/g, ' / ').slice(0, 600)); console.log('firmato:', p.club && p.club.n, p.proStatus, 'eta', p.age, 'ovr', p.ovr, '→', OUT);
await b.close(); srv.close();
