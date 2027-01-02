#!/usr/bin/env node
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
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const err = [], passi = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1');
  window.__CPM_R2789 = 1; window.__CPM_SIMCONF_SALTA = 0; window.__CPM_SCENE2569 = 1; window.__CPM_BC876 = 1; if (o.r) window.__CPM_NO_G4190 = 1; }, { s: SAVE, r: ROSSO });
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
/* 3 · sulla Home senza toccare nulla (solo le finestre della settimana): la riunione e la partita non devono partire da sole */
let sola = false, campoSolo = false; for (let i = 0; i < 24; i++) { if (await riu()) { sola = true; break; } if (await inCampo()) { campoSolo = true; break; } await finestra(); await sleep(500); }
/* 4G · braccio «gioca» (CPM_BRACCIO=gioca): il secondo «Gioca» porta alla riunione e poi in partita */
if (process.env.CPM_BRACCIO === 'gioca') { let g = false, x = null;
  if (!sola && !campoSolo) { x = await tocca(/Gioca vs/); for (let i = 0; i < 90 && !g; i++) { await sleep(1000); await finestra(); g = (await riu()) || (await inCampo()); } }
  await b.close(); srv.close(); console.log('  passi:', passi.join(' → '), '→ HOME:', x, '| da sola', sola, campoSolo, '| riunione o partita dopo Gioca', g);
  const ok = vigilia && !sola && !campoSolo && !!x && g; console.log(ok ? '✅ vigilia-simula-4190 (gioca) verde: dopo la vigilia il secondo «Gioca» porta a riunione e partita' : '❌ vigilia-simula-4190 (gioca) rosso'); process.exit(ok ? 0 : 1); }
/* 4 · Simula */
let s = null, conferma = false, aperta = sola, campo = campoSolo;
if (!sola && !campoSolo) { s = await tocca(/^[^A-Za-z]*Simula$/); passi.push('HOME: ' + s);
  for (let i = 0; i < 20 && !conferma; i++) { await sleep(500); conferma = await page.evaluate(() => !!document.querySelector('[data-cpm="simconf-si"]')); }
  if (conferma) { await sleep(900); const c = await page.evaluate(() => { const b = document.querySelector('[data-cpm="simconf-si"]'); if (!b) return null; b.click(); return b.innerText.trim(); }); passi.push('CONFERMA: ' + c); }
  for (let i = 0; i < 30; i++) { await sleep(500); if ((await finale()).giocata) break;/* la settimana dopo ha le sue scene */ if (await riu()) aperta = true; if (await inCampo()) campo = true; } }
const f = await finale();
await b.close(); srv.close();
console.log('  passi:', passi.join(' → ')); console.log('  vigilia vista', vigilia, '| riunione da sola', sola, '| partita da sola', campoSolo, '| conferma', conferma, '| riunione dopo', aperta, '| in campo', campo, '| finale', JSON.stringify(f));
if (err.length) console.log('  errori di pagina:', [...new Set(err)].slice(0, 3));
if (!vigilia || (!s && !sola && !campoSolo)) { console.log('❌ vigilia-simula-4190 non giudicato: vigilia o tasto Simula non raggiunti'); process.exit(1); }
const difetto = aperta || campo || !conferma;
if (ROSSO) { console.log(difetto ? '✅ ROSSO: senza la correzione il Simula dopo la vigilia apre riunione o partita' : '❌ ROSSO: anche senza la correzione il Simula funziona'); process.exit(difetto ? 0 : 1); }
const ok = !difetto && f.giocata; console.log(ok ? '✅ vigilia-simula-4190 verde: dopo la vigilia «Simula» chiede conferma e simula la finale, niente riunione' : '❌ vigilia-simula-4190 rosso'); process.exit(ok ? 0 : 1);
