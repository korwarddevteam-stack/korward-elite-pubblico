#!/usr/bin/env node
/* [giro 3236 · PO-3463, Antonio 27/12 «ottimizza le prestazioni di caricamento delle scene 3D, ci vuole un pò prima che compaiano»] GUARDIANO: prima la domanda, poi la sala.
   La conferenza prima di una partita importante, dal percorso vero («Gioca»). Non giudica tempi (il banco cambia velocita') ma l'ordine dei fatti:
   A quando domanda e risposte sono a schermo la sala non ha ancora cominciato a costruirsi e al suo posto c'e' la schermata d'attesa; B un tocco vero subito dopo porta alla
   domanda successiva prima che la sala sia pronta; C la sala arriva completa: stessi pezzi della versione costruita in un colpo solo; D chi risponde a tutto e chiude a sala
   ancora a meta' non lascia niente acceso. Rosso __CPM_NO_G3236 (--rosso): A deve cadere.
   --misura: solo i tempi. CPU=1,4 · GIRI=n · RITARDO=ms fra comparsa e tocco (-1 = non toccare) · ROSSO=0,1 · FOTO=prefisso. Il disco dei volti e degli abiti e' acceso,
   come nel gioco vero: senza, si misura la cottura dei volti che la Home fa gia'. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const J = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8')), BASE = J['cpm-v3'] ? JSON.parse(J['cpm-v3']) : J.player ? J : { phase: 'career', player: J };
const L = (k, d) => (process.env[k] || d).split(',').map(Number), srv = await startServer(), b = await launchBrowser();
async function apri(b, srv, { cpu = 1, rosso = 0, w = 384, h = 758 } = {}) {
  const save = JSON.parse(JSON.stringify(BASE)), P = save.player;
  P.calendar.forEach(x => { if ((x.week === 36 || x.week === 37) && !x.played) Object.assign(x, { played: true, simulated: true, result: { homeScore: 1, awayScore: 1, won: false, drew: true } }); if (x.opponentId === 'gal') x.isHome = !x.isHome; });
  P.week = 38; P.tutorialDone = true; P.rival = { name: 'Emre Kaya', club: { id: 'gal', n: 'FC Istanbul' } }; P.injury = null; P.fatigue = 10; P.form = 90; P.coachTrust = 95; P.coachPactSeason = P.season;
  const err = [], page = await b.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_G2794 = 1; window.__CPM_NO_G2789 = 1; window.__CPM_DISCO502 = 1; window.__CPM_DISCO3034 = 1; if (r) window.__CPM_NO_G3236 = 1; if (!sessionStorage.g) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.g = 1; } }, [save, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /continua/i.test(q.textContent || '')); if (x) x.click(); return !!(window.__CPM_CAREER && window.__CPM_CAREER.playMatch); }, null, { timeout: 90000, polling: 300 });
  await sleep(+(process.env.HOME_MS || 8000));
  await page.evaluate(id => window.__CPM_CAREER.patch({ standings: JSON.parse(localStorage.getItem('cpm-v3')).player.standings.map(x => ({ ...x, pts: x.id === 'gal' ? 79 : x.id === id ? 78 : Math.min(x.pts, 70) })) }), P.club.id);
  await page.waitForFunction(() => { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return calcMatchWeight(p, 'gal', p.standings, p.week) >= 7; }, null, { timeout: 15000, polling: 200 });
  const cdp = await page.context().newCDPSession(page); if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  await page.evaluate(() => { const m = window.__M = { lt: [], fr: [], t0: 0, ris: 0, dip: 0, tocco: 0, ril: 0, sala: 0 }; new PerformanceObserver(l => l.getEntries().forEach(e => m.lt.push([e.startTime, e.duration]))).observe({ entryTypes: ['longtask'] });
    const Q = () => { const v = document.querySelector('[data-cpm="intervista231"] .cpm-pan150'); return v ? v.innerText.slice(0, 400) : ''; }; let prima = '';
    new MutationObserver(() => { const n = performance.now(); if (!m.ris && document.querySelector('[data-cpm="risposte1431"] button')) { m.ris = n; prima = Q(); requestAnimationFrame(() => { const c = new MessageChannel(); c.port1.onmessage = () => { m.dip = performance.now(); m.sal = !!window.__CPM_SALA1187; m.att = !!document.querySelector('[data-cpm="intervista231"] [data-att2756]'); }; c.port2.postMessage(0); }); } if (m.tocco && !m.ril && Q() !== prima && Q()) { m.ril = n; m.rilP = !!(window.__CPM_SALA1187 && window.__CPM_SALA1187.pronta); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
    addEventListener('pointerdown', e => { if (!m.tocco) { m.tocco = e.timeStamp; m.gest = performance.now(); } }, true);
    const giro = () => { const n = performance.now(); m.fr.push(n); const s = window.__CPM_SALA1187; if (!m.sala && s && s.pronta && s.t > 0) m.sala = n; requestAnimationFrame(giro); }; giro(); });
  return { page, err };
}
/* si gioca la partita e si tocca la prima risposta appena c'e' */
const gioca = async page => { for (let i = 0; i < 8; i++) { const r = await page.evaluate(() => { const C = window.__CPM_CAREER; try { C.dismiss(); } catch (_e) {} window.__M.t0 = performance.now(); const q = C.playMatch(true); if (q === 'opening') C.resolveOpening(); return q; }); if (r === true) break; await sleep(700); } await page.waitForFunction(() => window.__M.dip, null, { timeout: 60000, polling: 50 }); };
const tocca = async page => { const p = await page.evaluate(() => { const r = document.querySelector('[data-cpm="risposte1431"] button').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await page.touchscreen.tap(...p); };
if (process.argv.includes('--misura')) {
for (const cpu of L('CPU', '1,4')) for (let g = 0; g < +(process.env.GIRI || 1); g++) for (const rosso of L('ROSSO', '0')) {
  const { page } = await apri(b, srv, { cpu, rosso }), rit = +(process.env.RITARDO || 0);
  await gioca(page);
  if (process.env.FOTO) await page.screenshot({ path: `${process.env.FOTO}-${rosso ? 'prima' : 'dopo'}-x${cpu}-subito.png` });
  if (rit >= 0) { await sleep(rit); await tocca(page); }
  await page.waitForFunction(() => window.__M.sala, null, { timeout: 150000, polling: 200 }).catch(() => 0); await sleep(800);
  if (process.env.FOTO) await page.screenshot({ path: `${process.env.FOTO}-${rosso ? 'prima' : 'dopo'}-x${cpu}-sala.png` });
  const m = await page.evaluate(() => window.__M), z = x => x ? ((x - m.t0) / 1000).toFixed(2) : '—';
  const lt = m.lt.filter(x => x[0] + x[1] > m.t0 && x[0] < (m.sala || 1e12)).map(x => [(x[0] - m.t0) / 1000, x[1] / 1000]);
  console.log(`${rosso ? 'rosso' : 'verde'} cpu x${cpu} giro ${g + 1} · risposte nel DOM ${z(m.ris)} · a schermo ${z(m.dip)} · tocco ${z(m.tocco)} preso ${z(m.gest)} rilancio ${z(m.ril)} · sala ${z(m.sala)}`);
  console.log('   compiti lunghi (inizio+durata s): ' + lt.filter(x => x[1] > .15).map(x => x[0].toFixed(1) + '+' + x[1].toFixed(2)).join(' '));
  await page.close();
}
await b.close(); srv.close(); process.exit(0); }
const ROSSO = process.argv.includes('--rosso'), ko = [], no = (x, m) => { console.log(`  ${x ? 'ok ' : 'NO '} ${m}`); if (!x) ko.push(m); };
/* i pezzi della sala finita, senza i valori che dipendono dal tempo */
const pezzi = page => page.evaluate(() => { const s = window.__CPM_SALA1187; return s ? JSON.stringify({ corpi: s.corpi, pezzi: s.pezzi, unite: s.unite, chiamate: s.chiamateUnite, giornalisti: s.giornalisti, g1751: s.g1751, stemma: s.stemma, figurina: s.figurina, seduto: s.seduto, mani: s.mani, errore: s.errore }) : null; });
const intera = async rosso => { const { page, err } = await apri(b, srv, { rosso }); await gioca(page); await tocca(page); const ok = await page.waitForFunction(() => window.__M.sala && window.__M.ril, null, { timeout: 120000, polling: 200 }).then(() => 1, () => 0); await sleep(500); const r = { ok, m: await page.evaluate(() => { const { lt, fr, ...m } = window.__M; return m; }), z: await pezzi(page), err }; await page.close(); return r; };
const chiusa = async () => { const { page, err } = await apri(b, srv); await gioca(page); /* due risposte e «Continua», tutto prima che la sala sia pronta */
  const pr = await page.evaluate(async () => { const f = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))), Q = () => document.querySelector('[data-cpm="intervista231"]'); let n = 0, meta = null;
    for (let i = 0; i < 400 && Q(); i++) { const s = window.__CPM_SALA1187; if (s && meta === null) meta = false; if (s && !s.pronta) meta = true; if (s) { const x = document.querySelector('[data-cpm="risposte1431"] button') || [...Q().querySelectorAll('button')].pop(); if (x) { x.click(); n++; } } await f(); } return { n, meta, via: !Q() }; });
  await sleep(4000); const r = await page.evaluate(() => ({ sala: !!window.__CPM_SALA1187, tele: document.querySelectorAll('[data-cpm-scena="intervista1187"] canvas').length, att: document.querySelectorAll('[data-att2756]').length, velo: typeof _veloAttivo1029 === 'function' && _VELATI1029, tieni: typeof _TIENI1521 !== 'undefined' ? _TIENI1521 : 0, t: document.body.innerText.replace(/\s+/g, ' ').slice(0, 60) })); await page.close(); return { pr, r, err }; };
const [A, R, D] = await Promise.all([intera(ROSSO ? 1 : 0), ROSSO ? null : intera(1), ROSSO ? null : chiusa()]), m = A.m;
no(!m.sal && m.att, `A risposte a schermo ${((m.dip - m.t0) / 1000).toFixed(2)} s dopo il tocco, sala ${m.sal ? 'gia\' in costruzione' : 'non ancora cominciata'}, attesa ${m.att ? 'presente' : 'assente'}`);
no(m.ril && !m.rilP, `B tocco → domanda successiva in ${((m.ril - m.tocco) / 1000).toFixed(2)} s, sala ${m.rilP ? 'gia\' pronta' : 'ancora in arrivo'}`);
no(A.ok && !A.err.length, `C sala arrivata a ${((m.sala - m.t0) / 1000).toFixed(1)} s, errori ${A.err.join(' | ') || 'nessuno'}`);
if (!ROSSO) { no(A.z && A.z === R.z, `C stessi pezzi della sala costruita in un colpo: ${A.z === R.z ? 'si\'' : A.z + ' contro ' + R.z}`);
  no(D.pr.via && D.pr.meta && !D.r.sala && !D.r.tele && !D.r.velo && !D.r.tieni && !D.err.length, `D chiusa a sala ${D.pr.meta ? 'ancora a meta\'' : 'pronta'}: ${JSON.stringify(D.r)} ${D.err.join(' | ')}`); }
await b.close(); srv.close();
if (ROSSO) { const cade = ko.some(x => x[0] === 'A'); console.log(cade ? '[rosso] subito-3236: CADE (come deve)' : '[rosso] subito-3236: PASSA, non vede la differenza'); process.exit(cade ? 0 : 1); }
console.log(`[verde] subito-3236: ${ko.length ? 'ROSSO · ' + ko.join(' · ') : 'VERDE'}`); process.exit(ko.length ? 1 : 0);
