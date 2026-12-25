#!/usr/bin/env node
/* [giro 2244 · PO-2471] GUARDIANO «la Primavera ha la sua settimana».
   Prima: in Primavera la riga del mister mancava 38 settimane su 38 e gli episodi dal campo d'allenamento non uscivano mai.
   A il mister parla tutte le settimane della stagione, mai due uguali di fila, 14 frasi diverse; da professionista le frasi restano le sue
   B dopo una scelta vera la riga del mister si legge nel riquadro della settimana
   C dopo due buone gare esce «Dal campo d'allenamento» in «Da decidere»: nessuna finestra; sceglierlo cambia forma/fatica e NESSUN attributo, poi sparisce
   D le otto occasioni non si ripetono nella stagione, al massimo una ogni 5 settimane; dopo due gare brutte non esce
   E nella settimana di una convocazione vera in prima squadra l'episodio tace
   Verde: tutto a posto a 384 e 360/130 %. Rosso (--rosso, __CPM_NO_G2244): deve cadere. CPM_FOTO=1 = foto in out/primavera-2244/ */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const ROSSO = process.argv.includes('--rosso'); const OUT = 'out/primavera-2244'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const v = 54; const gare = (voto) => [1, 2, 3, 4, 5, 6, 7].map(w => ({ week: w, opponent: 'FC Cremona Primavera', isHome: !!(w % 2), goals: w % 2, assists: 0, rating: voto, won: true, homeScore: 2, awayScore: 1 }));
const save = { phase: 'career', player: { name: 'Prova Primavera', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 8, weekLived: false, age: 16, ovr: v, tutorialDone: true, position: 'ATT', club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 45, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹' },
  stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v }, form: 65, morale: 62, fatigue: 20, coachTrust: 62, popularity: 15, matchHistory: gare(7), log: [], estateSeason955: 1, campDone: true, presidentModalSeason: 1, jerseyNumSeason: 1, drawSeen: 1, mercatoSeen: 1, presentSeason: 1 } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let buone = 0; const err = []; const T = [[384, 758, 100], [360, 740, 130]];
for (const [w, h, pc] of T) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: process.env.CPM_FOTO ? 2 : 1, isMobile: true, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1;/* le convocazioni vere (giro 912) si provano a parte, in E */ if (r) window.__CPM_NO_G2244 = 1; localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(pc => { const C = window.__CPM_CAREER; C.resolveOpening(); C.dismiss(); C.goTab('dashboard'); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc); await sleep(700);
  const foto = async (n) => { if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${n}.png` }); };
  const vedi = () => page.evaluate(() => { const e = document.querySelector('[data-cpm="scelta199-allenamento"]'), x = document.querySelector('[data-cpm="settimana1265"]'); return { all: e ? e.innerText.replace(/\s+/g, ' ') : '', box: x ? x.innerText.replace(/\s+/g, ' ') : '', velo: !!document.querySelector('.cpm-velo150') }; });
  /* A */
  await page.evaluate(() => window.__CPM_CAREER.patch({ week: 1 })); await sleep(250);/* 38 settimane della stessa stagione */
  const seq = (await page.evaluate(() => window.__CPM_CAREER.coachWeekSeq(38))).map(x => x.m); const mute = seq.filter(x => !x).length, dop = seq.filter((x, i) => i && x && x === seq[i - 1]).length, div = new Set(seq.filter(Boolean)).size;
  await page.evaluate(() => window.__CPM_CAREER.patch({ proStatus: 'pro' })); await sleep(300); const pro = (await page.evaluate(() => window.__CPM_CAREER.coachWeekSeq(38))).map(x => x.m); await page.evaluate(() => window.__CPM_CAREER.patch({ proStatus: 'u18' })); await sleep(300);
  const A = !mute && !dop && div >= 14 && !pro.some(x => seq.includes(x));
  await page.evaluate(() => window.__CPM_CAREER.patch({ week: 8 })); await sleep(250);
  /* C, D */
  const visti = []; let settimane = []; let fin = false;
  for (let k = 4; k <= 37; k++) { await page.evaluate(k => window.__CPM_CAREER.patch({ week: k, trainEv: null }), k); await sleep(60); const t = await page.evaluate(() => { const e = document.querySelector('[data-cpm="scelta199-allenamento"]'); return e ? e.innerText.replace(/\s+/g, ' ') : ''; }); if (t) { visti.push(t); settimane.push(k); } }
  const gap = settimane.slice(1).map((x, i) => x - settimane[i]);
  await page.evaluate((mh) => window.__CPM_CAREER.patch({ week: 8, matchHistory: mh }), gare(5.4)); await sleep(300); const brutto = (await vedi()).all;
  await page.evaluate((mh) => window.__CPM_CAREER.patch({ week: 8, matchHistory: mh }), gare(7)); await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); }); await sleep(500);
  const D = visti.length >= 5 && new Set(visti).size === visti.length && gap.every(x => x >= 5) && !brutto;
  const c0 = await vedi(); await foto('1-chiuso'); let C = false, eff = '-', aperto = '';
  if (c0.all) { fin = c0.velo; const s0 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); const loc = page.locator('[data-cpm="scelta199-allenamento"]');
    if (!(await loc.locator('button', { hasText: '🏃' }).count())) { await loc.locator('button').first().click({ timeout: 8000 }); await sleep(500); } await foto('2-aperto'); aperto = (await vedi()).all;
    await loc.locator('button', { hasText: '🏃' }).click({ timeout: 8000 }); await sleep(500); const s1 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); const c1 = await vedi();
    const attr = Object.keys(s0.stats).filter(k => s0.stats[k] !== s1.stats[k]); eff = `forma ${s1.form - s0.form} fatica ${s1.fatigue - s0.fatigue} attributi ${attr.length}`; C = !fin && s1.form - s0.form === 3 && s1.fatigue - s0.fatigue === 6 && !attr.length && !c1.all; }
  /* E */
  await page.evaluate(([mh, opp]) => { delete window.__CPM_NO_G912; window.__CPM_CAREER.patch({ week: 8, trainEv: null, matchHistory: mh, ps153: { s: 1, chiamate: 1, presenze: 0, partite: [], ultimaW: 8, conv: { s: 1, w: 8, oppId: opp, isHome: true, matchday: 8, entryMinute: 70, primo: true } } }); }, [gare(7), 'milan']); await sleep(500);
  const conv = await page.evaluate(() => window.__CPM_CAREER.chiamata912()), conE = (await vedi()).all; const E = !!conv && !conE;
  await page.evaluate(() => { window.__CPM_NO_G912 = 1; window.__CPM_CAREER.patch({ ps153: null }); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); }); await sleep(400);
  /* B */
  await page.evaluate(() => window.__CPM_CAREER.apriImpulso('wi_cena_squadra')); await sleep(500); await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(600);
  let box = ''; const ap = await page.$('[data-cpm="settimana1265-apri"]'); if (ap) { await ap.evaluate(e => e.click()); await sleep(400); box = (await vedi()).box; await sleep(3500); await foto('3-mister'); }
  const B = /il mister/i.test(box) && seq.some(m => m && box.includes(m));
  console.log(`${w}/${pc}%: A mister ${38 - mute}/38, ${div} frasi, ${dop} doppie ${A ? '✓' : '✗'} · B «${box.slice(-150)}» ${B ? '✓' : '✗'} · C «${(aperto || c0.all).slice(0, 220)}» ${eff} ${C ? '✓' : '✗'} · D ${visti.length} occasioni alle settimane ${settimane.join(',')} ${D ? '✓' : '✗'} · E convocato ${conv ? 'sì' : 'no'}, episodio ${conE ? 'presente' : 'assente'} ${E ? '✓' : '✗'}`);
  if (A && B && C && D && E) buone++; await page.close();
}
await b.close(); srv.close(); if (err.length) console.log('errori di pagina: ' + err.join(' | '));
if (ROSSO) { console.log(buone === 0 ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(buone === 0 ? 0 : 1); }
const ok = buone === T.length && !err.length; console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
