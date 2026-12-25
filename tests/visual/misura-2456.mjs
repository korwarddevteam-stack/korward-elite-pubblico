#!/usr/bin/env node
/* [giro 2456 · PO-2683] SONDA (non guardiano): che cosa si LEGGE in Home settimana per settimana, e quali settimane si somigliano.
   Uso: CPM_CHROME=... node misura-2456.mjs [stagioni] [profilo 0-2] ; CPM_FLAG=... ; CPM_DUMP=file.json */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const NS = +(process.argv[2] || 3), PR = [{ v: 66, lg: 'Lega B', id: 'sal', n: 'FC Salernum', p: 45, eta: 20, pos: 'ATT', nome: 'Dino Prova' }, { v: 78, lg: 'Lega A', id: 'milan', n: 'AC Milano', p: 88, eta: 25, pos: 'CEN', nome: 'Elio Prova' }, { v: 60, lg: 'Lega A', id: 'sal', n: 'FC Salernum', p: 45, eta: 30, pos: 'DIF', nome: 'Ugo Prova' }][+(process.argv[3] || 0)];
const FLAG = (process.env.CPM_FLAG || '').split(',').filter(Boolean), v = PR.v, s0 = 3;
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 140)));
const save = { phase: 'career', player: { name: PR.nome, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: s0, week: 1, weekLived: false, age: PR.eta, ovr: v, tutorialDone: true, position: PR.pos, club: { id: PR.id, n: PR.n, a: PR.n.slice(3, 6).toUpperCase(), p: PR.p, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: PR.lg },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, v])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: 25, matchHistory: [], log: [],
  contract: { duration: 5, wage: 9000, expiresAtSeason: s0 + 5 }, estateSeason955: s0, campDone: true, presidentModalSeason: s0, jerseyNumSeason: s0, drawSeen: s0, mercatoSeen: s0, presentSeason: s0 } };
await page.addInitScript(([d, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; for (const x of f) window[x] = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, FLAG]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(400);
const snap = () => page.evaluate(() => window.__CPM_CAREER.snapshot());
const R = []; let ult = '', fermo = 0;
for (let i = 0; i < NS * 130; i++) {
  const p0 = await snap(); if (p0.season >= s0 + NS) break; const ch = p0.season + '|' + p0.week + '|' + p0.weekLived; if (ch === ult) { if (++fermo > 10) { console.log('BLOCCO ' + ch); break; } } else fermo = 0; ult = ch;
  if (!p0.weekLived) await sleep(120);
  const casa = () => page.evaluate(() => { const r = document.getElementById('root'); return r.innerText; });
  const prima = p0.weekLived ? '' : await casa();
  const r = await page.evaluate(() => { try { return String(window.__CPM_CAREER.step()); } catch (e) { return 'error ' + e.message; } });
  if (r === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(500); await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(300); continue; }
  await sleep(r === 'lived' ? 220 : 90); if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
  if (r === 'lived') { const fin = await page.evaluate(() => { const e = document.querySelector('[data-cpm="settimana23"]') || document.querySelector('[data-cpm="settimana1265"]'); return e ? e.innerText : ''; });
    await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(80); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(60);
    const g = (p0.calendar || []).filter(m => m.week === p0.week), tipo = p0.injured ? 'infortunio' : g.length ? (g.map(m => m.type || 'lega').join('+')) : 'niente gara';
    R.push({ f: await page.evaluate((q) => { try { const x = settimana2456(q); return x && [x.k, x.e, x.t, x.d]; } catch (e) { return ['ERR', '', String(e.message), '']; } }, p0), s: p0.season, w: p0.week, tipo, prima, fin, dopo: await casa() }); }
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(50);
}
if (process.env.CPM_DUMP) (await import('node:fs')).writeFileSync(process.env.CPM_DUMP, JSON.stringify(R));
/* una riga «racconta» se ha almeno quattro parole; nomi e numeri tolti: due settimane si somigliano se hanno le stesse righe */
const forma = (t) => t.replace(/[A-ZÀ-Ú][\wà-ù.'’-]*( [A-ZÀ-Ú][\wà-ù.'’-]*)*/g, 'N').replace(/\d+([.,]\d+)?/g, '0').replace(/\s+/g, ' ').trim();
const righe = (x) => new Set(x.prima.split('\n').filter(l => l.trim().split(/\s+/).length >= 4).map(forma));
const A = R.map(x => ({ ...x, r: righe(x) })), quante = {}; for (const x of A) for (const l of x.r) quante[l] = (quante[l] || 0) + 1;
const per = {}; for (const x of A) { let max = 0, con = ''; for (const y of A) if (y !== x) { let n = 0; for (const l of x.r) if (y.r.has(l)) n++; const j = n / (x.r.size + y.r.size - n || 1); if (j > max) { max = j; con = `s${y.s}w${y.w}`; } } x.j = max; x.con = con; x.sue = [...x.r].filter(l => quante[l] === 1).length; (per[x.tipo] = per[x.tipo] || []).push(x); }
const med = (a) => a.length ? [...a].sort((p, q) => p - q)[a.length >> 1] : 0;
console.log(`== ${PR.nome} ${FLAG.join(',')} · settimane ${A.length} · errori ${err.length} ${err[0] || ''}`);
for (const [t, a] of Object.entries(per).sort((p, q) => q[1].length - p[1].length)) console.log(`${t}: ${a.length} settimane · somiglianza mediana con la piu' simile ${med(a.map(x => x.j)).toFixed(2)} · righe solo sue, mediana ${med(a.map(x => x.sue))} · senza righe sue ${a.filter(x => !x.sue).length} · w ${a.slice(0, 14).map(x => x.w).join(' ')}`);
console.log('righe piu\' ripetute in Home prima di vivere la settimana:'); for (const [l, n] of Object.entries(quante).sort((p, q) => q[1] - p[1]).slice(0, 30)) console.log(`  ×${n} ${l.slice(0, 120)}`);
if (process.env.CPM_TUTTO) for (const x of R) console.log(`s${x.s} w${x.w} ${x.tipo} | ${x.f ? x.f[1] + ' ' + x.f[2] + ' | ' + x.f[3] : '-'}`);
await b.close(); srv.close();
