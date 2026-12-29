#!/usr/bin/env node
/* [giro 3528 · PO-3755 — Antonio 28/12 «È corretto lo stadio?», «Tutti i 31 grandi club, adesso»] GUARDIANO: LO STADIO DEI GRANDI CLUB SEGUE QUELLO VERO.
   Senza partita. (1) capienza dei 31 club uguale alla fonte scritta qui (tabella separata da quella del gioco) e copertura dichiarata; (2) impianti condivisi:
   Inter/Milan e Roma/Lazio ricevono la stessa scheda; (3) l'ampliamento del club si somma ancora, la Primavera resta piccola; (4) costruzione vera di tutti e
   31: tetti giusti tribuna per tribuna, angoli alti dove sono chiusi, arena con la corona che segue l'angolo, nessun errore.
   VERDE: tutto. ROSSO (CPM_ROSSO=1, __CPM_NO_G3528): deve uscire 1. Uso: npm run stadi-veri-3528 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const POSTI = { juve: 41507, inter: 75817, milan: 75817, napoli: 54732, roma: 70634, lazio: 70634, mcy: 61470, liv: 61276, ars: 60704, che: 40173, mun: 74244, tot: 62850, new: 52264, whu: 62500,
  rma: 83186, bar: 62652, atm: 70813, sev: 42714, val: 49430, bay: 75024, bvb: 81365, bsc: 74475, psg: 47929, marse: 67394, ben: 68100, por: 50033, spo: 50095, ajax: 55865, feye: 51117, gal: 52280, fenk: 50530, bes: 42590, sal: 37180 };
const TETTI = { bar: '', sev: 'ovest', val: 'ovest', sal: '' }, TUTTI = 'ovest est sud nord', APERTI = ['liv', 'che', 'sal'];
const srv = await startServer(), b = await launchBrowser(), no = process.env.CPM_ROSSO === '1', page = await b.newPage({ viewport: { width: 412, height: 915 } }), guai = [];
await installCdnRoutes(page); page.on('pageerror', e => guai.push(String(e.message).slice(0, 160))); await page.addInitScript(no => { if (no) window.__CPM_NO_G3528 = 1; }, no);
await page.goto(`http://127.0.0.1:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { timeout: 90000 });
await page.waitForFunction(() => { try { return typeof buildStadium === 'function' && !!window.THREE; } catch (e) { return false; } }, null, { timeout: 60000 });
const r = await page.evaluate(ids => {
  const di = id => CLUBS.find(c => c.id === id), out = {};
  for (const id of ids) { const c = di(id); if (!c) { out[id] = null; continue; }
    const t = stadiumConfigFor(c, {}), a = stadiumConfigFor(c, { stadiumTier: 1 }), y = stadiumConfigFor({ ...c, isU18: true }, {}); let e = '', x = {}, ang = {}, corona = 0;
    window.__CPM_X1239 = null; window.__CPM_ANGOLI2112_ERR = null;
    try { const s = new THREE.Scene(); buildStadium(s, c.c, '#2244aa', { prestige: t.prestige, style: t.style, capacity: t.capacity, isDesktop: false, tpl: t }); x = window.__CPM_X1239 || {}; ang = window.__CPM_ANGOLI2112 || {}; e = window.__CPM_ANGOLI2112_ERR || '';
      s.traverse(o => { if (o.name === 'coronamento46') corona = o.count; }); } catch (q) { e = String(q.message).slice(0, 120); }
    out[id] = { posti: t.capacity, ampliato: a.capacity, primavera: y.capacity, kind: t.kind, scheda: JSON.stringify({ ...t, name: 0, atmo: 0, prestige: 0, modernity: 0, screens: 0, seatCol: 0, seatCol2: 0 }), tetti: x.tetti, anelli: x.anelli, alti: ang.alti | 0, corona, e }; }
  return out; }, Object.keys(POSTI));
await b.close(); srv.close();
for (const [id, posti] of Object.entries(POSTI)) { const x = r[id]; if (!x) { guai.push(`${id}: club non trovato`); continue; }
  if (x.e) guai.push(`${id}: ${x.e}`);
  if (x.posti !== posti) guai.push(`${id}: ${x.posti} posti, veri ${posti}`);
  if (!(x.ampliato > x.posti * 1.15)) guai.push(`${id}: l'ampliamento non si vede (${x.ampliato})`);
  if (x.primavera > 3000) guai.push(`${id}: la Primavera ha ${x.primavera} posti`);
  if (x.tetti !== (TETTI[id] ?? TUTTI)) guai.push(`${id}: coperte «${x.tetti}», attese «${TETTI[id] ?? TUTTI}»`);
  if (!APERTI.includes(id) && x.alti !== 4) guai.push(`${id}: ${x.alti} angoli alti su 4`);
  if (x.kind === 'arena' && x.corona !== 16) guai.push(`${id}: la corona non segue l'angolo (${x.corona})`); }
/* [seguito, l'Arechi di Salerno] l'anello alto molto piu' grande di quello basso, e solo li' */
if (r.sal && !(r.sal.anelli >= 1.3)) guai.push(`sal: anello alto e basso quasi uguali (${r.sal.anelli})`);
if (r.roma && !(r.roma.anelli < 0.8)) guai.push(`roma: gli anelli sono cambiati (${r.roma.anelli})`);
for (const [a, c] of [['inter', 'milan'], ['roma', 'lazio']]) if (!r[a] || !r[c] || r[a].scheda !== r[c].scheda) guai.push(`${a} e ${c}: stesso impianto, schede diverse`);
console.log(`${Object.values(r).filter(Boolean).length} stadi costruiti, ${Object.values(r).filter(x => x && x.kind === 'arena').length} arene`);
if (guai.length) { console.log(`ROSSO (${guai.length}):\n - ` + guai.slice(0, 40).join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
