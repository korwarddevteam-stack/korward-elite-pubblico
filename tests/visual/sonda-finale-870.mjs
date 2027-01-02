#!/usr/bin/env node
/* Sonda (non guardiano), giro sulla 870: finale di Coppa da fixtures/finale-coppa-3838.json giocata in diretta (vigilia → secondo «Gioca» → riunione → partita, autoplay «shot»),
   foto della premiazione e di ogni schermata fino alla Home, trofeo nel salvataggio. CPM_PASSI=1 ferma la cerimonia (__CPM_CER_HOLD) e ne fotografa i momenti
   (__CPM_CERT_SET da 0 a 24 s); CPM_STAGIONE cambia il seme; foto in out/finale-870. */
/* GUARDIANO vigilia-simula-4190 — `npm run vigilia-simula-4190`. Giro 4190 / PO-4417 (02/01/2027): dopo la vigilia della finale di Coppa si torna alla Home e
   «Simula» finiva in una riunione tecnica e nella partita in diretta, senza la conferma «Simulare questa partita?» (3 prove su 3 sulla 867 e sulla 868).
   Salvataggio fixtures/finale-coppa-3838.json (sett. 36, finale di Coppa da giocare), 412x915, corpi accesi, tocchi veri:
   Vivi la settimana → Gioca vs → vigilia (notte) fino al ritorno sulla Home → Simula.
   Verde: compare la conferma, accettata la finale risulta giocata/simulata, la riunione tecnica non si apre e non si entra in partita.
   Braccio CPM_BRACCIO=gioca: al posto del Simula il secondo «Gioca» porta a riunione e partita.
   Rosso: CPM_ROSSO=1 arma __CPM_NO_G4190 e la riunione deve aprirsi (o la partita partire). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { readFileSync } from 'node:fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(readFileSync(new URL('./fixtures/finale-coppa-3838.json', import.meta.url)));
if (process.env.CPM_STAGIONE) SAVE.player.season = +process.env.CPM_STAGIONE;
import { mkdirSync } from 'node:fs'; const DIR = process.env.CPM_DIR || 'out/finale-870'; mkdirSync(DIR, { recursive: true }); let nf = 0;
const foto = async (n) => { const f = `${DIR}/${String(++nf).padStart(3, '0')}-${n}.png`; try { await page.screenshot({ path: f }); } catch (e) {} return f; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const err = [], passi = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1');
  window.__CPM_R2789 = 1; window.__CPM_SIMCONF_SALTA = 0; window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; localStorage.setItem('cpm-match-speed', o.v); window.__CPM_SCENE2569 = 1; window.__CPM_BC876 = 1; if (o.r) window.__CPM_NO_G4190 = 1; }, { s: SAVE, r: ROSSO, v: process.env.CPM_VEL || '2' });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
const tasti = () => page.evaluate(() => [...document.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled).map(x => (x.innerText || '').replace(/\s+/g, ' ').trim()).filter(Boolean));
const tocca = (re) => page.evaluate(src => { const R = new RegExp(src, 'i'); const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled && R.test((x.innerText || '').replace(/\s+/g, ' ').trim()));
  const b = bs[bs.length - 1]; if (!b) return null; b.click(); return (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 50); }, re.source);
const finestra = () => page.evaluate(() => { const v = [...document.querySelectorAll('.cpm-velo150')].find(e => e.offsetParent !== null || e.getClientRects().length); if (!v) return null;
  if (/Simulare questa partita/i.test(v.innerText || '')) return null; const b = [...v.querySelectorAll('button')].find(x => !x.disabled && x.getClientRects().length); if (!b) return null; b.click(); return 'finestra: ' + (b.innerText || '').trim().slice(0, 30); });
const finale = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const m = (p.calendar || []).find(q => q && q.type === 'cup' && q.week === 36); return { w: p.week, giocata: !!(m && (m.played || m.result)), sim: !!(m && m.simulated) }; });
/* la riunione A SCHERMO: la sala si prepara anche nascosta dietro la Home (giro 3504), quindi conta solo un tasto della riunione visibile e sopra tutto */
const riu = () => page.evaluate(() => [...document.querySelectorAll('[data-cpm="riunione2789-avanti"],[data-cpm="riunione2789-salta"]')].some(e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight) return false; const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!t && (t === e || e.contains(t)); }));
const inCampo = () => page.evaluate(() => /Salta formazioni|Analisi dell'avversario|Torna alla home/i.test(document.body.innerText || '') && !document.querySelector('[data-cpm="salta163-tasto"]'));
/* 1 · fino al tasto della finale */
for (let i = 0; i < 40; i++) { if ((await tasti()).some(x => /Gioca vs/i.test(x)) && (await finale()).w === 36 && /FINALE/i.test(await page.evaluate(() => document.body.innerText)) && (await page.evaluate(() => window.__CPM_CAREER.snapshot().weekLived))) break;
  const x = (await finestra()) || await tocca(/^[^A-Za-z]*(Vivi la Settimana|Continua|Ricevuto|Chiudi|Diplomatico|Ok|Ho capito|Avanti|Non ora)/); if (x) passi.push(x); else await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(1500); }
/* 2 · Gioca vs → vigilia (con la notte) → Home */
let vigilia = false, fuori = 0, tG = -99;
for (let i = 0; i < 120; i++) { await sleep(1000);
  const v = await page.evaluate(() => !!document.querySelector('[data-cpm="convocazione848"]') || /Spegni tutto|Domani si gioca/i.test(document.body.innerText || ''));
  if (v) { vigilia = true; fuori = 0; const x = await tocca(/^[^A-Za-z]*(Spegni tutto e dormi|Domani si gioca|Avanti|Continua)/); if (x) passi.push('vigilia: ' + x); continue; }
  if (vigilia) { if (await riu()) break; if (++fuori >= 2) break; continue; }
  const w = await finestra(); if (w) { passi.push(w); continue; }
  if (i - tG > 45) { const x = await tocca(/Gioca vs/); if (x) { passi.push(x); tG = i; } } }/* un tocco solo su «Gioca» (un secondo tocco ripartirebbe la catena: non e' il caso del difetto) */

const ph = () => page.evaluate(() => { try { return window.__CPM_PHASE ? window.__CPM_PHASE() : null; } catch (e) { return null; } });
const testo = () => page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 160));
await foto('home-dopo-vigilia');
/* 3 · secondo Gioca → riunione → partita */
let x = await tocca(/Gioca vs/); passi.push('HOME: ' + x); let riunione = false, inPartita = false;
for (let i = 0; i < 180 && !inPartita; i++) { await sleep(1000);
  if (await riu()) { if (!riunione) await foto('riunione'); riunione = true; await page.evaluate(() => { const b = document.querySelector('[data-cpm="riunione2789-avanti"]') || document.querySelector('[data-cpm="riunione2789-salta"]'); b && b.click(); }); continue; }
  const p = await ph(); if (p) { inPartita = true; break; }
  const w = await finestra(); if (w) passi.push(w); }
passi.push('riunione ' + riunione + ' partita ' + inPartita);
if (!inPartita) { console.log('❌ non si entra in partita', passi.join(' → '), await testo()); await b.close(); srv.close(); process.exit(1); }
await sleep(1500); await foto('partita-inizio');
await page.evaluate((pol) => window.__CPM_AUTOPLAY(true, { seed: 712, policy: pol, tickMs: 150 }), process.env.CPM_POL || 'shot');
let last = null, t0 = Date.now(), fasi = [], cer = null, tCer = null, vistoPh = new Set();
for (;;) { await sleep(700); const p = await ph(); const sc = await page.evaluate(() => window.__CPM_SCORE && window.__CPM_SCORE());
  if (p !== last) { fasi.push(`${p}@${Math.round((Date.now() - t0) / 1000)}s ${sc ? sc.home + '-' + sc.away : ''}`); last = p; if (!vistoPh.has(p) && ['shootout', 'ceremony', 'ended'].includes(p)) { vistoPh.add(p); await foto('fase-' + p); } }
  if (p === 'ceremony') { if (!tCer) { tCer = Date.now(); await page.evaluate(() => window.__CPM_AUTOPLAY(false)); }
    if (process.env.CPM_PASSI && !globalThis.__fatti) { globalThis.__fatti = 1; await page.evaluate(() => { window.__CPM_CER_HOLD = 1; });
      for (let t = 0; t <= 24; t += 1.5) { await page.evaluate(t => { window.__CPM_CERT_SET = t; }, t); const f0 = await page.evaluate(() => (window.__CPM_FRAMES || 0)); await sleep(2600);
        const w = await page.evaluate(() => { const P = window.__CPM_PREMIO23, G = window.__CPM_G192B, T = window.__CPM_CERT1050 && window.__CPM_CERT1050(); return { t: T && +T.toFixed(1), beat: P && P.beat, cap: P && P.capitano, g: G && G.fr && G.fr.slice(-1)[0] }; });
        console.log('   passo', t, JSON.stringify(w).slice(0, 260)); await foto('beat-' + String(t).replace('.', '_') + '-' + (w.beat || 'x')); }
      await page.evaluate(() => { window.__CPM_CER_HOLD = 0; }); await tocca(/Salta premiazione/); } if ((Date.now() - tCer) % 3000 < 700) await foto('cerimonia'); }
  if (p === 'ended' || p === null || Date.now() - t0 > 480000) break; }
cer = await page.evaluate(() => window.__CPM_CER296 && JSON.parse(JSON.stringify(window.__CPM_CER296)));
const punteggio = await page.evaluate(() => window.__CPM_SCORE && window.__CPM_SCORE());
console.log('  fasi:', fasi.join(' · ')); console.log('  cerimonia:', JSON.stringify(cer), '| punteggio', JSON.stringify(punteggio));
/* 4 · dopo la partita fino alla Home: foto a ogni schermata nuova, poi il tasto */
let prev = '', home = false, dopo = [];
for (let i = 0; i < 160; i++) { await sleep(1200); const t = await testo();
  if (t !== prev) { prev = t; dopo.push(t.slice(0, 70)); await foto('dopo'); }
  if (/Vivi la Settimana/i.test(t) && !(await ph()) && (await page.evaluate(() => window.__CPM_CAREER.snapshot().week)) > 36) { home = true; break; }
  if (/Vivi la Settimana/i.test(t) && !(await ph()) && i > 20) { home = true; break; }
  if ((await ph()) === 'ceremony') continue;
  const w = await finestra(); if (w) { passi.push('dopo ' + w); continue; }
  if (i % 3 === 2) { const y = await tocca(/^[^A-Za-z]*(Continua|Avanti|Torna alla home|Torna alla Home|Vai alla home|Chiudi|Ricevuto|Ok|Ho capito|Salta|Festeggia|Alza la coppa|Prosegui)/); if (y) passi.push('dopo: ' + y); } }
await foto('fine');
const s = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { w: p.week, trofei: (p.trophies || []).filter(t => t.type === 'cup'), champ: p.cup && p.cup.champion, res: p.cup && (p.cup.results || []).slice(-1)[0], fin: (p.calendar || []).filter(m => m.type === 'cup' && m.week === 36).map(m => ({ played: m.played, result: m.result })) }; });
await b.close(); srv.close();
console.log('  passi:', passi.join(' → ')); console.log('  schermate dopo:', dopo.join(' ‖ ')); console.log('  salvataggio:', JSON.stringify(s), '| Home', home);
if (err.length) console.log('  errori di pagina:', [...new Set(err)].slice(0, 5));
