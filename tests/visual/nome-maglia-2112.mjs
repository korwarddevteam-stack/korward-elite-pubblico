#!/usr/bin/env node
/* [giro hl2112 R — coordinatore 21/12 «giocatori da vicino: maglie con numero e nome»] GUARDIANO DEL COGNOME SULLA SCHIENA. Le maglie
   dei corpi CGTrader portavano solo il numero (la 7.132 aveva tolto il cognome perche' su un piano a parte strasbordava). Ora il
   cognome e' dipinto nella stessa tela del numero, sopra, e rimpicciolito finche' entra (fillText con larghezza massima). Corpi accesi,
   partita aperta: verde se almeno 10 maglie numerate portano un cognome, se c'e' quello dell'eroe, se i numeri restano diversi per
   squadra e la stessa coppia numero-cognome non ha due cognomi. Rosso (CPM_ROSSO=1 → __CPM_NO_G2112R): nessun cognome, deve uscire 1. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const E = []; page.on('pageerror', e => E.push(e.message));
await page.addInitScript(r => { window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G2112R = 1; }, ROSSO);
await openMatch(page, port, { skipLoadAll: true, name: 'Nome Maglia' }); await sleep(12000);
const m = await page.evaluate(() => (window.__CPM_MAGLIE18 || []).slice());
await b.close(); srv.close();
const conNum = m.filter(x => x.num != null), conNome = conNum.filter(x => x.nome);
const eroe = conNome.find(x => x.nome === 'MAGLIA');
const perSq = {}; for (const x of conNum) (perSq[x.shirt + '|' + x.num] = perSq[x.shirt + '|' + x.num] || new Set()).add(x.nome || '');
const doppi = Object.entries(perSq).filter(([, s]) => s.size > 1).map(([k]) => k);
console.log(`${ROSSO ? 'rosso' : 'verde'} — maglie numerate ${conNum.length} · con cognome ${conNome.length} · eroe ${eroe ? 'MAGLIA #' + eroe.num : 'senza cognome'} · esempi ${conNome.slice(0, 6).map(x => x.num + ' ' + x.nome).join(', ')} · errori ${E.length}`);
const fails = [];
if (conNum.length < 10) fails.push(`solo ${conNum.length} maglie numerate (strumento cieco)`);
if (conNome.length < 10) fails.push(`solo ${conNome.length} maglie col cognome`);
if (!eroe) fails.push('la maglia dell\'eroe non porta il cognome');
if (doppi.length) fails.push('stesso numero con due cognomi: ' + doppi.slice(0, 3).join(' '));
if (E.length) fails.push('errori di pagina: ' + E[0]);
console.log(fails.length ? 'ROSSO:\n - ' + fails.join('\n - ') : 'VERDE: cognome sopra il numero sulle maglie'); process.exit(fails.length ? 1 : 0);
