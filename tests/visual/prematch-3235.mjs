#!/usr/bin/env node
/* [giro 3235 · PO-3462, Antonio 27/12 dal telefono «Perché intervista pre partita così?»] GUARDIANO.
   La conferenza prima di una partita importante si apre dal percorso vero («Gioca», gancio playMatch(true)) su un salvataggio di settimana 35 con la capolista
   rivale come avversario. Giudica: A c'e' la sala stampa 3D pronta, non il disegno; B e' la sala di chi ospita (fuori: l'avversario; casa: il club) col logo del
   campionato e senza risultato; C le risposte si raggiungono e la scena ha almeno 100 px; D l'etichetta PRE-PARTITA ha contrasto >= 4,5; E alla fine niente
   «Com'e' andata» ne' «Domani in edicola»; F chiudendo la scena si smonta e si va avanti verso la partita; G il rilancio non parla mai della partita «di oggi»
   gia' giocata. Rosso __CPM_NO_G3235 (--rosso): deve cadere. CPM_FOTO=<prefisso> salva le foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO || '';
const J = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8')), BASE = J['cpm-v3'] ? JSON.parse(J['cpm-v3']) : J.player ? J : { phase: 'career', player: J };
const srv = await startServer(), b = await launchBrowser(), ko = [], no = (x, m) => { console.log(`  ${x ? 'ok ' : 'NO '} ${m}`); if (!x) ko.push(m); };
const CASI = (process.env.CASI || (ROSSO ? '384x758x0xF' : '384x758x0xF,360x640x30xC')).split(',');
for (const c of CASI) {
  const [w, h, tg, dove] = c.split('x'), casa = dove === 'C', save = JSON.parse(JSON.stringify(BASE)), P = save.player;
  /* l'ultima di campionato con la capolista, a un punto: partita da peso 7 e oltre */
  P.calendar.forEach(x => { if ((x.week === 36 || x.week === 37) && !x.played) Object.assign(x, { played: true, simulated: true, result: { homeScore: 1, awayScore: 1, won: false, drew: true } }); if (x.opponentId === 'gal' && !casa) x.isHome = !x.isHome; });
  P.week = 38; P.tutorialDone = true; P.rival = { name: 'Emre Kaya', club: { id: 'gal', n: 'FC Istanbul' } }; P.injury = null; P.fatigue = 10; P.form = 90; P.coachTrust = 95; P.coachPactSeason = P.season;
  console.log(`${w}x${h} testo +${tg}% ${casa ? 'in casa' : 'fuori'}${ROSSO ? ' [rosso]' : ''}`);
  const page = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  await page.addInitScript(([s, t, r]) => { window.__CPM_GLB = true; window.__CPM_G2794 = 1; window.__CPM_NO_G2789 = 1; if (r) window.__CPM_NO_G3235 = 1; if (!sessionStorage.g3235) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.g3235 = 1; } }, [save, tg, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /continua/i.test(q.textContent || '')); if (x) x.click(); return !!(window.__CPM_CAREER && window.__CPM_CAREER.playMatch); }, null, { timeout: 90000, polling: 300 }); await sleep(1500);
  /* la classifica si aggiusta a gioco avviato: al caricamento il gioco la ricalcola dal calendario */
  await page.evaluate(id => window.__CPM_CAREER.patch({ standings: JSON.parse(localStorage.getItem('cpm-v3')).player.standings.map(x => ({ ...x, pts: x.id === 'gal' ? 79 : x.id === id ? 78 : Math.min(x.pts, 70) })) }), P.club.id);
  await page.waitForFunction(() => { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return calcMatchWeight(p, 'gal', p.standings, p.week) >= 7; }, null, { timeout: 15000, polling: 200 }).catch(() => no(false, 'la partita non risulta importante'));
  let r = null; for (let i = 0; i < 8; i++) { r = await page.evaluate(() => { const C = window.__CPM_CAREER; try { C.dismiss(); } catch (_e) {} const q = C.playMatch(true); if (q === 'opening') C.resolveOpening(); return q; }); if (r === true) break; await sleep(700); }
  if (!await page.waitForSelector('[data-cpm="intervista231"][data-ctx="prematch"]', { timeout: 15000 }).catch(() => null)) { no(false, `la conferenza non si apre (${r}) · ` + await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 160))); await page.close(); continue; }
  const pronta = await page.waitForFunction(() => window.__CPM_SALA1187 && window.__CPM_SALA1187.pronta && window.__CPM_SALA1187.t > 2, null, { timeout: ROSSO ? 6000 : 150000 }).then(() => true, () => false); await sleep(600);
  const leggi = () => page.evaluate(() => { const v = document.querySelector('[data-cpm="intervista231"]'); if (!v) return null; const s = window.__CPM_SALA1187, z = v.querySelector('[data-cpm-scena="intervista1187"]'), pa = v.querySelector('.cpm-pan150'), bt = [...pa.querySelectorAll('button')]; pa.scrollTop = 1e5; const p = pa.getBoundingClientRect(), u = bt[bt.length - 1].getBoundingClientRect().bottom; pa.scrollTop = 0;
    const eti = [...pa.querySelectorAll('div')].find(x => x.children.length === 0 && x.textContent.trim() === 'PRE-PARTITA'); const L = k => { const n = k.match(/[\d.]+/g).slice(0, 3).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * n[0] + .7152 * n[1] + .0722 * n[2]; };
    let con = 0; if (eti) { const g = getComputedStyle(eti), a = L(g.color), q = L(g.backgroundColor); con = (Math.max(a, q) + .05) / (Math.min(a, q) + .05); }
    return { disegno: !!v.querySelector('[data-cpm="quadro2797"]'), scena: z ? Math.round(p.top) : 0, sala: s && s.casa1360, errore: s && s.errore, corpi: s && s.corpi, top: Math.round(p.top), bot: Math.round(p.bottom), u: Math.round(u), con: +con.toFixed(1), t: v.innerText, ris: /\d–\d/.test(z ? z.innerText : '') }; });
  const foto = async k => { if (FOTO) await page.screenshot({ path: `${FOTO}-${ROSSO ? 'prima' : 'dopo'}-${c}-${k}.png` }); };
  const d = await leggi(); await foto('domanda');
  no(pronta && d.scena && !d.disegno && !d.errore, `A sala stampa 3D ${pronta ? 'pronta' : 'assente'}, disegno ${d.disegno ? 'presente' : 'assente'}, corpi ${d.corpi}, errore ${d.errore}`);
  const S = d.sala || {}, att = casa ? P.club.n : 'FC Istanbul'; no(S.casa === att && S.eroe === P.club.n && S.comp === P.club.lg && !d.ris, `B sala di «${S.casa}» (atteso «${att}»), sponsor «${S.sponsor}», competizione «${S.comp}», risultato ${d.ris ? 'mostrato' : 'assente'}`);
  no(d.scena >= 100 && d.bot <= +h + 1 && d.u <= d.bot + 1, `C scena ${d.scena} px, foglio ${d.top}-${d.bot}, ultima risposta ${d.u}`);
  no(d.con >= 4.5, `D etichetta PRE-PARTITA contrasto ${d.con}`);
  const passo = async () => { await page.evaluate(() => document.querySelector('[data-cpm="risposte1431"] button').click()); await sleep(1500); };
  await passo(); await foto('rilancio'); await passo(); await sleep(2500); const e = await leggi(); await foto('fine');
  no(e && /Morale|Nessun effetto/.test(e.t) && !/Com.è andata|Domani in edicola/i.test(e.t), `E ultima schermata: ${e && e.t.replace(/\s+/g, ' ').slice(0, 90)}`);
  if (!ROSSO) no(e.scena >= 100 && !e.disegno, `E scena ancora 3D, ${e.scena} px`);
  await page.evaluate(() => [...document.querySelectorAll('[data-cpm="intervista231"] button')].pop().click()); await sleep(2500);
  const f = await page.evaluate(() => ({ iv: !!document.querySelector('[data-cpm="intervista231"]'), sala: !!window.__CPM_SALA1187, t: document.body.innerText.replace(/\s+/g, ' ').slice(0, 80) })); no(!f.iv && !f.sala, `F chiusa: finestra ${f.iv}, scena ${f.sala} · ora «${f.t}»`);
  if (c === CASI[0]) { const g = await page.evaluate(() => { const T = new Set(); for (const t of ['diretto', 'diplomatico', 'umile']) for (let i = 0; i < 300; i++) T.add(rilancio24(t, 'x' + i, null, _g3235(), [], []).q); return [...T].filter(q => /\boggi\b|stasera|questa partita/i.test(q)); }); no(!g.length, `G rilanci su una gara gia' giocata: ${g.length ? g.join(' | ') : 'nessuno'}`); }
  no(!err.length, `nessun errore di pagina ${err.join(' | ')}`); await page.close();
}
await b.close(); srv.close();
if (ROSSO) { const cade = ko.some(x => x.startsWith('A')) && ko.some(x => x.startsWith('E')); console.log(cade ? '[rosso] prematch-3235: CADE (come deve)' : '[rosso] prematch-3235: PASSA, non vede la differenza'); process.exit(cade ? 0 : 1); }
console.log(`[verde] prematch-3235: ${ko.length ? 'ROSSO · ' + ko.join(' · ') : 'VERDE'}`); process.exit(ko.length ? 1 : 0);
