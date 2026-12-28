#!/usr/bin/env node
/* [giro hl2112 S — coordinatore 21/12 «giocatori da vicino: calzettoni»] GUARDIANO DELLE RIGHINE DEI CALZETTONI. Nella trama delle gambe
   le righine sono oro; la ricolorazione del giro 48 le portava al colore di contrasto solo dove l'oro era saturo, e da vicino ogni righina
   era a chiazze (meta' contrasto, meta' oro). Il testimone __CPM_SOCKS061 conta, per ogni trama di calzettone, i pixel oro rimasti nella
   fascia delle righine (lontani dal colore di contrasto). Corpi accesi, partita aperta: verde se ci sono almeno 2 trame di calzettone a
   righe e nessuna ha piu' di 40 pixel oro; rosso (CPM_ROSSO=1 → __CPM_NO_G2112S) deve trovarne una con oltre 150 e uscire 1. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const E = []; page.on('pageerror', e => E.push(e.message));
await page.addInitScript(r => { window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G2112S = 1; }, ROSSO);
await openMatch(page, port, { skipLoadAll: true, name: 'Calze Righe' }); await sleep(12000);
const w = await page.evaluate(() => (window.__CPM_SOCKS061 || []).slice());
await b.close(); srv.close();
/* [giro 3452] un club coi calzettoni gialli (#facc15) passa la stessa prova di tinta dell'oro: 19373 pixel anche col disegno giusto. L'avversario e'
   sorteggiato, quindi il controllo era rosso a caso. Quelle trame non si giudicano (si dichiarano); la soglia resta 40. */
const oroPer = h => { const n = parseInt(h.slice(1).replace(/^(.)(.)(.)$/, '$1$1$2$2$3$3'), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return r > 70 && r >= g && g > b && g - b >= 0.9 * (r - g) && r - b > 28; };
const gialle = w.filter(x => !x.liscio && oroPer(x.socks)); if (gialle.length) console.log(`non giudicate, calzettone giallo od oro: ${gialle.map(x => x.socks + '/' + x.band).join(' ')}`);
const righe = w.filter(x => !x.liscio && typeof x.oro === 'number' && !gialle.includes(x)); const mx = righe.reduce((a, x) => Math.max(a, x.oro), 0);
console.log(`${ROSSO ? 'rosso' : 'verde'} — trame di calzettone a righe ${righe.length} · pixel oro rimasti ${righe.map(x => x.socks + '/' + x.band + ':' + x.oro).join(' ')} · errori ${E.length}`);
const fails = [];
if (righe.length < 2) fails.push(`solo ${righe.length} trame di calzettone misurate (strumento cieco)`);
if (mx > 40) fails.push(`righine a chiazze: fino a ${mx} pixel oro rimasti`);
if (E.length) fails.push('errori di pagina: ' + E[0]);
if (ROSSO && mx <= 150) fails.push('il rosso non riproduce le chiazze');
console.log(fails.length ? 'ROSSO:\n - ' + fails.join('\n - ') : 'VERDE: righine dei calzettoni pulite'); process.exit(fails.length ? 1 : 0);
