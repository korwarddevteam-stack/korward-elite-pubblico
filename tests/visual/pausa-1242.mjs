#!/usr/bin/env node
/* GUARDIANO pausa-1242 (giro 1242 · PO-1469) — `npm run pausa-1242`. Antonio 22/12: «Quando vai al prossimo momento, si deve mettere in sospensione
   ... quando ci sono scene 3D». Con la corsa avviata si apre un impegno vero (beneficenza: entrambe le risposte aprono la scena,
   corpi accesi) e si registra ogni 60 ms settimana/fase/scena/tela. Verde: (1) la settimana non cambia mentre la scena c'e';
   (2) finita la scena la corsa riprende (settimana avanzata); (3) sopra la scena c'e' la pillola «Salto in pausa» (non il vecchio
   «Ferma il salto»), dentro lo schermo, col tasto «Ferma» alto almeno 44 px. Rosso CPM_ROSSO=1 arma __CPM_NO_G1242: la pillola
   torna quella vecchia e (3) deve cadere. Foto in CPM_FOTO (facoltativa). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const IMP = process.env.CPM_IMP || 'wi_beneficenza';
const save = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 14, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 30, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 70, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: +(process.env.CPM_VW || 412), height: +(process.env.CPM_VH || 915) }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
const ROSSO = process.env.CPM_ROSSO === '1';
const W = { __CPM_IMPEGNI863: 1, __CPM_INFERMERIA1018: 1, ...(ROSSO ? { __CPM_NO_G1242: 1 } : {}) };
await page.addInitScript(o => { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('g', '1'); } localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: save, w: W });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(800);
await page.evaluate(() => { window.__REG = []; const t0 = performance.now(); setInterval(() => { try { const p = window.__CPM_CAREER.snapshot(); const s = document.querySelector('[data-cpm="salta163"]');
  const cs = [...document.getElementsByTagName('canvas')].filter(c => { const r = c.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).length;
  const sc = [...document.querySelectorAll('[data-cpm]')].map(e => e.getAttribute('data-cpm')).filter(x => /863|1018|883|1019|1020|scena|stage/i.test(x)).slice(0, 3).join(',');
  window.__REG.push({ t: Math.round(performance.now() - t0), w: p.week, wl: p.weekLived ? 1 : 0, c: s ? s.getAttribute('data-salta163') : '-', tele: cs, sc, ps: (window.__CPM_PAUSA3D || {}).pausa || 0 }); } catch (e) {} }, 60); });
const r = await page.evaluate(async (imp) => { const z = ms => new Promise(r => setTimeout(r, ms)); const t = document.querySelector('[data-cpm="salta163-tasto"]'); if (!t || t.disabled) return 'tasto';
  t.click(); for (let i = 0; i < 30; i++) { await z(100); const v = document.querySelector('[data-cpm="salta163-vai"]'); if (v) { v.click(); break; } } await z(120); return window.__CPM_CAREER.apriImpulso(imp); }, IMP);
if (process.env.CPM_TESTO) await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }, process.env.CPM_TESTO);
const guasti = []; if (r !== true) guasti.push('impulso non aperto: ' + r);
let pill = null; const tP = Date.now();
while (Date.now() - tP < 9000) { pill = await page.evaluate(() => { if (!document.querySelector('[data-cpm=impegno863]')) return null; const p = document.querySelector('[data-cpm=salta1242-pausa]'); const b = document.querySelector('[data-cpm=salta163-ferma-tasto]');
  if (!p) return { p: false, vecchio: !!b }; const r = p.getBoundingClientRect(), rb = b && b.getBoundingClientRect(); return { p: true, testo: p.innerText.replace(/\s+/g, ' '), dentro: r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, hb: rb ? Math.round(rb.height) : 0 }; });
  if (pill && pill.p) break; await sleep(200); }
if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO });
if (!pill || !pill.p) guasti.push('sopra la scena manca «Salto in pausa»: ' + JSON.stringify(pill));
else { if (!/Salto in pausa/.test(pill.testo)) guasti.push('testo: ' + pill.testo); if (!pill.dentro) guasti.push('pillola fuori schermo'); if (pill.hb < 44) guasti.push('tasto Ferma basso ' + pill.hb); }
{ const t1 = Date.now(); while (Date.now() - t1 < 45000 && await page.evaluate(() => !!document.querySelector('[data-cpm=impegno863]'))) await sleep(300); await sleep(5000); }/* la scena dura ~10 s di scena: sul banco carico il doppio */
const reg = await page.evaluate(() => window.__REG); let prev = '';
if (process.env.CPM_LOG) for (const x of reg) { const k = `w${x.w}${x.wl ? 'v' : ''} ${x.c} tele${x.tele} [${x.sc}] pausa${x.ps}`; if (k !== prev) { console.log(x.t, k); prev = k; } }
const conScena = reg.filter(x => /impegno863/.test(x.sc)); const w0 = conScena[0] && conScena[0].w;
if (!conScena.length) guasti.push('la scena non si e aperta');
else { if (conScena.some(x => x.w !== w0)) guasti.push('la settimana avanza sotto la scena'); const dopo = reg.filter(x => x.t > conScena[conScena.length - 1].t);
  if (!dopo.some(x => x.w !== w0)) guasti.push('finita la scena la corsa non riprende'); }
if (err.length) guasti.push('errori: ' + err.slice(0, 2).join(' | '));
console.log('salta153', JSON.stringify(await page.evaluate(() => (window.__CPM_SALTA153 || []).slice(-2))));
await b.close(); srv.close();
console.log(JSON.stringify({ braccio: ROSSO ? 'rosso' : 'verde', pill, guasti }));
if (ROSSO) { const ok = guasti.some(g => /Salto in pausa/.test(g)); console.log(ok ? '✅ ROSSO RICONOSCIUTO: senza il pezzo la scena mostra il vecchio tasto' : '❌ il rosso non si distingue'); process.exit(ok ? 0 : 1); }
console.log(guasti.length ? '❌ ROSSO: ' + guasti.join(' · ') : '✅ VERDE: la corsa aspetta la scena, lo dice, e riparte da sola'); process.exit(guasti.length ? 1 : 0);
