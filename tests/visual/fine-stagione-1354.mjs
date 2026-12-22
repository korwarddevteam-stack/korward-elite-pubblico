#!/usr/bin/env node
/* [giro 1354 · PO-1581, coordinatore 22/12: «storici di fine stagione, stesso metodo» (testi contro i fatti)]
   GUARDIANO: LA SERATA DEL GALA' DICE «PER TE» SOLO DEI PREMI CHE VINCI. Fatto misurato su una carriera vera
   (sonda misura-carriera-1353, stagione 9): eroe 2° nell'MVP e fuori da tutti gli altri podi, la testata diceva
   «Stasera 4 premi · 1 è per te» e poi il premio andava a un altro. La fixture fixtures/gala-1354.json e' quella
   stagione (premi veri da generateSeasonAwards). SeasonAwardsScreen montata a 412 x 915:
   (A) premi di quella stagione: nessun «per te» nella testata;
   (B) stessi premi con l'eroe primo nell'MVP: «1 è per te»;
   (C) braccio rosso (window.__CPM_NO_G1354 = conteggio dei podi, com'era): (A) deve tornare a dire «1 è per te».
   Bracci D-E-F: la riga del presidente sui numeri personali (vedi sotto). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FX = JSON.parse(fs.readFileSync(new URL('./fixtures/gala-1354.json', import.meta.url), 'utf8'));
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function testata(rosso, eroePrimo) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1354 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(({ fx, eroePrimo }) => {
    const aw = JSON.parse(JSON.stringify(fx.aw));
    if (eroePrimo) { const m = aw.leagueMvp; const i = m.top3.findIndex(r => r.isPlayer); const [h] = m.top3.splice(i, 1); m.top3.unshift(h); m.playerWins = true; m.winner = h; }
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1354'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(SeasonAwardsScreen, { awards: aw, player: fx.player, season: fx.player.season, club: fx.player.club, onContinue: () => {} }));
  }, { fx: FX, eroePrimo });
  let t = ''; for (let k = 0; k < 40 && !/stasera \d+ premi/i.test(t); k++) { await sleep(250); t = await page.evaluate(() => (document.getElementById('banco1354') || {}).innerText || ''); }
  const riga = ((t.match(/stasera \d+ premi?[^\n]*/i) || [''])[0]).trim();
  await ctx.close(); return { riga, pe };
}
const FX2 = JSON.parse(fs.readFileSync(new URL('./fixtures/presidente-1354.json', import.meta.url), 'utf8'));
/* (D-E-F) IL PRESIDENTE IN EUROPA. Stagione vera (misura-carriera-1353 BIL=1, stag. 3): 7a in Lega A (Conference), 16/15 gol e
   10/9 assist fatti, mancato solo «primi 6». SeasonEndScreen montata coi dati di quella stagione:
   (D) la riga del presidente non dice «Qualche numero personale non è arrivato»;
   (E) con 12 gol (obiettivo personale mancato) quella riga c'e';
   (F) rosso: come D, deve tornare a dirla. */
async function presidente(rosso, gol) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1354 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(({ fx, gol }) => {
    const p = JSON.parse(JSON.stringify(fx.player)); p.goals = gol;
    const fs = fx.classifica.map(([id, n, pts, played]) => ({ id, name: n, n, pts, played, w: 0, d: 0, l: 0, gf: 0, ga: 0 }));
    const pp = fs.findIndex(t => t.id === p.club.id);
    const data = { season: p.season, club: p.club, finalStandings: fs, playerStats: { goals: gol, assists: p.assists, matches: p.matches, ovr: p.ovr || 60 }, champion: fs[0], playerPos: pp, isChampion: pp === 0, awards: null, seasonObjectives: p.seasonObjectives, rival: null, euro: null, leagueOverrides: {} };
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1354p'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(SeasonEndScreen, { data, player: p, onNewSeason: () => {}, onRetire: () => {} }));
  }, { fx: FX2, gol });
  let t = ''; for (let k = 0; k < 40 && !/IL PRESIDENTE/i.test(t); k++) { await sleep(250); t = await page.evaluate(() => (document.getElementById('banco1354p') || {}).innerText || ''); }
  const i = t.search(/IL PRESIDENTE/i); const riga = i < 0 ? '' : t.slice(i, i + 260).replace(/\n+/g, ' | ');
  await ctx.close(); return { riga, pe, europa: /CONFERENCE|IN EUROPA/i.test(t) };
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const A = await testata(false, false), B = await testata(false, true), C = await testata(true, false);
  const D = await presidente(false, 16), E = await presidente(false, 12), F = await presidente(true, 16);
  console.log(`D (16/15 gol, mancato solo «primi 6»): ${D.riga}\nE (12/15 gol): ${E.riga}\nF rosso, come D: ${F.riga}`);
  for (const [k, r] of [['D', D], ['E', E], ['F', F]]) { if (r.pe.length) no(`${k} errori di pagina: ${r.pe[0]}`); if (!r.riga) no(`${k}: riga del presidente non trovata (non giudicato)`); if (!r.europa) no(`${k}: la stagione di prova non risulta in Europa (non giudicato)`); }
  const NUM = /numero personale non è arrivato/i;
  if (NUM.test(D.riga)) no(`D: il presidente rimprovera numeri personali raggiunti: ${D.riga}`);
  if (!NUM.test(E.riga)) no(`E: obiettivo gol mancato ma la riga non lo dice: ${E.riga}`);
  if (!NUM.test(F.riga)) no(`F rosso: attesa la riga sui numeri personali, trovata: ${F.riga}`);
  console.log(`A (eroe 2° nell'MVP): «${A.riga}»\nB (eroe 1° nell'MVP): «${B.riga}»\nC rosso, come A: «${C.riga}»`);
  for (const [k, r] of [['A', A], ['B', B], ['C', C]]) { if (r.pe.length) no(`${k} errori di pagina: ${r.pe[0]}`); if (!r.riga) no(`${k}: testata della serata non trovata (non giudicato)`); }
  if (/per te/i.test(A.riga)) no(`A: la serata dice «per te» senza nessun premio vinto: «${A.riga}»`);
  if (!/1 è per te/i.test(B.riga)) no(`B: premio vinto ma la testata non lo dice: «${B.riga}»`);
  if (!/1 è per te/i.test(C.riga)) no(`C rosso: atteso «1 è per te» (conteggio dei podi), trovato «${C.riga}»: il guardiano non separa`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'fine-stagione-1354: VERDE' : 'fine-stagione-1354: ROSSO'); process.exit(ok ? 0 : 1);
