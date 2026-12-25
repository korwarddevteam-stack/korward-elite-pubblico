#!/usr/bin/env node
/* [giro 2593] SONDA (non guardiano): il RITMO delle sorprese. Gioca N stagioni con gli handler veri e scrive, settimana per settimana, ogni finestra
   e ogni scena 3D comparsa a schermo: ripetizioni, settimane vuote, settimane con troppe cose insieme.
   Uso: CPM_CHROME=... node misura-2593.mjs [stagioni] [0 piccolo | 1 grande] [seme] ; CPM_ROSSO=1 = senza la regia ; CPM_JSON=file = registro completo.
   Le scene si aprono (interruttori del banco accesi) ma si chiudono subito: qui conta QUANDO, non come sono fatte. Le gare sono simulate:
   le scene che vivono dentro la partita (pullman, spogliatoio, intervista in sala) non passano di qui e il riepilogo lo dice. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const NS = +(process.argv[2] || 3), PI = +(process.argv[3] || 0), seme = +(process.argv[4] || 1), ROSSO = !!process.env.CPM_ROSSO, s0 = 2;
const PR = [{ v: 64, lg: 'Lega B', id: 'sal', n: 'FC Salernum', p: 45, eta: 19, nome: 'Dino Prova' }, { v: 80, lg: 'Lega A', id: 'milan', n: 'AC Milano', p: 88, eta: 20, nome: 'Elio Prova' }][PI], v = PR.v;
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 140)));
const save = { phase: 'career', player: { name: PR.nome, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: s0, week: 1, weekLived: false, age: PR.eta, ovr: v, tutorialDone: true, position: 'ATT', club: { id: PR.id, n: PR.n, a: PR.n.slice(3, 6).toUpperCase(), p: PR.p, c: '#7a1f1f', c2: '#fff', nat: '🇮🇹', lg: PR.lg },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, v])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: PI ? 45 : 22, matchHistory: [], log: [],
  contract: { duration: 20, wage: 9000, expiresAtSeason: s0 + 20 }, estateSeason955: s0, campDone: true, presidentModalSeason: s0, jerseyNumSeason: s0, drawSeen: s0, mercatoSeen: s0, presentSeason: s0 } };
await page.addInitScript(([d, r, seme]) => { window.__CPM_SIM_NAT = 1; for (const k of ['__CPM_IMPEGNI863', '__CPM_AUTOGRAFI883', '__CPM_INFERMERIA1018', '__CPM_SCENE2569']) window[k] = 1; if (r) window.__CPM_NO_G2593 = 1;
  let x = seme * 7919 + 1; Math.random = () => { x = (x * 48271) % 2147483647; return x / 2147483647; }; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d));
  window.__R = []; const visti = new WeakSet(), SC = /^(impegno863|autografi883|infermeria1018|firma1019|scelta2569|spogliatoio854|bordocampo876|pullman1020|aereo1348|gala51|sorteggio1021)$/;
  const guarda = () => { for (const e of document.querySelectorAll('[data-cpm]')) if (!visti.has(e) && SC.test(e.dataset.cpm)) { visti.add(e); window.__R.push({ t: 'scena', id: e.dataset.cpm, x: (e.innerText || '').replace(/\s+/g, ' ').slice(0, 60) }); setTimeout(() => { const s = [...e.querySelectorAll('button')].find(q => /salta/i.test(q.innerText)); if (s) s.click(); }, 120); }
    for (const e of document.querySelectorAll('div')) { if (visti.has(e)) continue; const c = e.style; if (c && c.position === 'fixed' && (c.inset || (c.top && c.bottom)) && +c.zIndex >= 200 && e.offsetHeight > 500 && !e.dataset.cpm) { visti.add(e); const q = (e.innerText || '').replace(/\s+/g, ' ').trim(); if (q) window.__R.push({ t: 'finestra', x: q.slice(0, 160) }); } } };
  setInterval(guarda, 60); }, [save, ROSSO, seme]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
const apri = () => page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); });
await apri(); await sleep(400);
const stato = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { season: p.season, week: p.week, weekLived: p.weekLived, pop: p.popularity, ovr: p.ovr, club: p.club && p.club.n, tr: (p.trophies || []).length, log: (p.log || []).slice(0, 6), regia: p.regia2593 || null, conto: p.bankBalance }; });
let y = seme * 104729 + 3; const caso = (n) => { y = (y * 48271) % 2147483647; return y % n; };
const T = []; let ult = '', fermo = 0, logv = new Set();
const prendi = async (p0) => { const r = await page.evaluate(() => { const r = window.__R; window.__R = []; return r; }); for (const e of r) T.push({ s: p0.season, w: p0.week, ...e }); };
for (let i = 0; i < NS * 160; i++) {
  const p0 = await stato(); if (p0.season >= s0 + NS) break; const ch = p0.season + '|' + p0.week + '|' + p0.weekLived; if (ch === ult) { if (++fermo > 14) { console.log('FERMO a ' + ch); break; } } else { ult = ch; fermo = 0; }
  for (const l of p0.log) if (typeof l === 'string' && !logv.has(p0.season + l)) { logv.add(p0.season + l); T.push({ s: p0.season, w: p0.week, t: 'diario', x: l.slice(0, 160) }); }
  const r = await page.evaluate(() => { try { return String(window.__CPM_CAREER.step()); } catch (e) { return 'error ' + e.message; } });
  if (r === 'seasonEnd') { T.push({ s: p0.season, w: 39, t: 'fine', club: p0.club, tr: p0.tr, pop: p0.pop, ovr: p0.ovr }); await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(600); await apri(); await sleep(300); await prendi(p0); continue; }
  await sleep(r === 'lived' ? 200 : 90); if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
  if (r === 'lived') { const f = await page.evaluate(() => window.__CPM_CAREER.finestra2393());
    if (f) { T.push({ s: p0.season, w: p0.week, t: 'evento', id: f.id, n: f.n, x: String(f.txt || '').slice(0, 160) }); if (f.n) { await page.evaluate((k) => window.__CPM_CAREER.scegli(k), caso(f.n)); await sleep(650); } }
    await prendi(p0); await page.evaluate(() => window.__CPM_CAREER.chiudi163()); }
  /* un momento o il confronto col procuratore si chiudono rispondendo: la prima scelta, poi «Chiudi» */
  for (let k = 0; k < 4; k++) { const c = await page.evaluate(() => { const o = [...document.querySelectorAll('div')].filter(e => e.style && e.style.position === 'fixed' && +e.style.zIndex >= 200 && e.offsetHeight > 500 && /Il confronto|UN MOMENTO|TRIONFO|CAMPIONI!/.test(e.innerText || '')).pop(); if (!o) return 0; const q = [...o.querySelectorAll('button')].filter(e => !e.disabled && e.offsetHeight > 20); const x = q.find(e => /^chiudi|continua|avanti/i.test(e.innerText.trim())) || q[0]; if (x) x.click(); return 1; }); if (!c) break; await sleep(220); }
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(40); await prendi(p0);
}
await b.close(); srv.close(); if (process.env.CPM_JSON) fs.writeFileSync(process.env.CPM_JSON, JSON.stringify(T));
const lin = (e) => (e.s - s0) * 38 + e.w, SC = T.filter(e => e.t === 'scena'), EV = T.filter(e => e.t === 'evento'), n = (a, f) => { const o = {}; for (const e of a) o[f(e)] = (o[f(e)] || 0) + 1; return Object.entries(o).sort((a, b) => b[1] - a[1]); };
console.log(`== ${PR.nome} (${PR.n}) seme ${seme} ${ROSSO ? 'ROSSO' : 'VERDE'} · ${NS} stagioni · errori ${err.length} ${err[0] || ''}`);
console.log(`scene 3D ${SC.length} · per stagione ${[...Array(NS)].map((_, i) => SC.filter(e => e.s === s0 + i).length).join('/')} · ${n(SC, e => e.id + ' «' + e.x.slice(0, 34) + '»').map(e => e.join(' ×')).join(' · ')}`);
const P = SC.map(lin).sort((a, b) => a - b), D = P.slice(1).map((a, i) => a - P[i]); console.log(`distanza fra due scene: minima ${Math.min(...D)} massima ${Math.max(...D)} settimane · nella stessa settimana ${D.filter(d => d === 0).length} · a meno di 3 settimane ${D.filter(d => d < 3).length}`);
console.log(`eventi con finestra ${EV.length}, diversi ${new Set(EV.map(e => e.x)).size} · più ripetuti ${n(EV, e => e.x.slice(0, 60)).slice(0, 5).map(e => e.join(' ×')).join(' | ')}`);
const vuote = []; for (let s = s0; s < s0 + NS; s++) for (let w = 1; w <= 38; w++) if (!T.some(e => e.s === s && e.w === w && e.t !== 'diario')) vuote.push(s + '.' + w); console.log(`settimane senza niente a schermo ${vuote.length}: ${vuote.slice(0, 30).join(' ')}`);
const pien = n(T.filter(e => e.t !== 'diario' && e.t !== 'fine'), e => e.s + '.' + e.w).filter(e => e[1] >= 4); console.log(`settimane con 4 o più finestre ${pien.length}: ${pien.slice(0, 12).map(e => e.join(':')).join(' ')}`);
console.log(`finestre ripetute: ${n(T.filter(e => e.t === 'finestra'), e => e.x.replace(/\d+/g, '#').slice(0, 50)).slice(0, 14).map(e => e.join(' ×')).join(' | ')}`);
console.log(T.filter(e => e.t === 'fine').map(e => `s${e.s} ${e.club} OVR ${e.ovr} pop ${e.pop} trofei ${e.tr}`).join(' · '));
