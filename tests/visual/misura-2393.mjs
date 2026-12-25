#!/usr/bin/env node
/* [giri 2393-2396] SONDA (non guardiano): quante scelte della settimana tornano, in N stagioni giocate con gli handler veri e scelte col seme.
   Uso: CPM_CHROME=... node misura-2393.mjs [stagioni] [profilo 0-2] [seme] ; CPM_ROSSO=1 = senza i giri 2393-2396 ; CPM_TUTTO=1 stampa i testi usciti */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const NS = +(process.argv[2] || 3), PR = [{ v: 66, lg: 'Lega B', id: 'sal', n: 'FC Salernum', p: 45, eta: 20, pos: 'ATT', nome: 'Dino Prova' }, { v: 78, lg: 'Lega A', id: 'milan', n: 'AC Milano', p: 88, eta: 25, pos: 'CEN', nome: 'Elio Prova' }, { v: 72, lg: 'Lega A', id: 'tor', n: 'FC Taurinum', p: 74, eta: 29, pos: 'DIF', nome: 'Ugo Prova' }][+(process.argv[3] || 0)];
const seme = +(process.argv[4] || 1), ROSSO = !!process.env.CPM_ROSSO, v = PR.v, s0 = 3;
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 140)));
const save = { phase: 'career', player: { name: PR.nome, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: s0, week: 1, weekLived: false, age: PR.eta, ovr: v, tutorialDone: true, position: PR.pos, club: { id: PR.id, n: PR.n, a: PR.n.slice(3, 6).toUpperCase(), p: PR.p, c: '#7a1f1f', c2: '#fff', nat: '🇮🇹', lg: PR.lg },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, v])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: 25, matchHistory: [], log: [],
  contract: { duration: +process.env.CPM_CONTR || 5, wage: 9000, expiresAtSeason: s0 + (+process.env.CPM_CONTR || 5) }, estateSeason955: s0, campDone: true, presidentModalSeason: s0, jerseyNumSeason: s0, drawSeen: s0, mercatoSeen: s0, presentSeason: s0 } };
await page.addInitScript(([d, r, seme]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (r) for (const g of [2393, 2394, 2395, 2396, 2631]) window['__CPM_NO_G' + g] = 1;
  let x = seme * 7919 + 1; Math.random = () => { x = (x * 48271) % 2147483647; return x / 2147483647; }; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, ROSSO, seme]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
const apri = () => page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); });
await apri(); await sleep(400);
const snap = () => page.evaluate(() => window.__CPM_CAREER.snapshot()); let y = seme * 104729 + 3; const caso = (n) => { y = (y * 48271) % 2147483647; return y % n; };
const R = []; let ult = '', fermo = 0;
for (let i = 0; i < NS * 140; i++) {
  const p0 = await snap(); if (p0.season >= s0 + NS) break; const ch = p0.season + '|' + p0.week + '|' + p0.weekLived; if (ch === ult) { if (++fermo > 12) { console.log('FERMO a ' + ch); break; } } else { ult = ch; fermo = 0; }
  const r = await page.evaluate(() => { try { return String(window.__CPM_CAREER.step()); } catch (e) { return 'error ' + e.message; } });
  if (r === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(500); await apri(); await sleep(300); continue; }
  await sleep(r === 'lived' ? 220 : 90); if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
  if (r === 'lived') { const f = await page.evaluate(() => window.__CPM_CAREER.finestra2393());
    if (f && f.n) { R.push({ s: p0.season, w: p0.week, ...f }); await page.evaluate((k) => window.__CPM_CAREER.scegli(k), caso(f.n)); await sleep(80); }
    else { const d = await page.evaluate((k) => window.__CPM_CAREER.verifica2394(k), caso(97)); if (d) R.push({ s: p0.season, w: p0.week, id: 'verifica', txt: d }); await sleep(60); }
    for (let k = 0; k < 2; k++) { const ok = await page.evaluate((c) => { const q = [...document.querySelectorAll('[data-cpm="risposta24"]')]; if (!q.length) return null; const e = q[c % q.length]; e.click(); return e.innerText; }, caso(97)); if (!ok) break; if (!k) R.push({ s: p0.season, w: p0.week, id: 'intervista', txt: ok.replace(/\s+/g, ' ') }); await sleep(150); }
    await page.evaluate(() => window.__CPM_CAREER.chiudi163()); }
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(40);
}
const f = await snap(), seg = R.filter(x => /^wi_(seg|s93)_|infortunato_posto|carita_anonima/.test(x.id || '')), nuovi = seg.filter(x => /s93/.test(x.id));
console.log(`== ${PR.nome} seme ${seme} ${ROSSO ? 'ROSSO' : 'VERDE'} · fine s${f.season} w${f.week} · settimane con una scelta ${R.length} · scelte che tornano ${seg.length} (nuove ${nuovi.length}) in ${NS} stagioni · per stagione ${[...Array(NS)].map((_, i) => seg.filter(x => x.s === s0 + i).length).join('/')}`);
console.log(`   morale ${f.morale} forma ${f.form} fiducia ${f.coachTrust} intesa ${f.teamChemistry} pop ${f.popularity} conto ${f.bankBalance} · errori ${err.length} ${err[0] || ''}`);
if (process.env.CPM_TUTTO) for (const x of seg) console.log(`s${x.s} w${x.w} ${x.id} | ${x.txt}${x.ric ? ' | ' + x.ric.q + ': ' + x.ric.s : ''}`);
{ const st = R.filter(x => /^wi_st_/.test(x.id || '')); console.log(`   memoria lunga (2631) ${st.length} · diverse ${new Set(st.map(x => x.id)).size} · per stagione ${[...Array(NS)].map((_, i) => st.filter(x => x.s === s0 + i).length).join(' ')} · settimane con scelta mai vista prima ${R.filter((x, i) => !R.slice(0, i).some(z => z.id === x.id)).length}/${R.length}`);
  if (process.env.CPM_STORIA) for (const x of st) console.log(`s${x.s} w${x.w} ${x.id} | ${x.txt}`); }
if (/\{\w+\}/.test(R.map(x => x.txt).join(' '))) console.log('SEGNAPOSTO VUOTO: ' + R.filter(x => /\{\w+\}/.test(x.txt)).map(x => x.id + ' ' + x.txt).join(' || '));
await b.close(); srv.close();
