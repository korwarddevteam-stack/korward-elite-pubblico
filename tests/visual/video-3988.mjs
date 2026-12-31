#!/usr/bin/env node
/* [giro 3988] SONDA (non guardiano): fotogrammi per i filmati delle convocazioni, dalla carriera vera, con l'orologio finto (un passo = un fotogramma: anche le
   animazioni CSS e SVG, che sul banco lento correrebbero col tempo vero). Poi: ffmpeg -framerate 20 -i v-%04d.jpg …
   Uso: CPM_OUT=<cartella> node video-3988.mjs europeo|mondiale|coppa   (CPM_DSF=2 · CPM_MAX=secondi) */
import fs from 'node:fs';
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
const T = process.argv[2] || 'europeo', OUT = (process.env.CPM_OUT || new URL('./out/foto-3988/', import.meta.url).pathname) + '/'; fs.mkdirSync(OUT, { recursive: true });
const A = await apriCarriera166({ init: { __CPM_SCENE3988: 1, __CPM_SCENE2569: 1, __CPM_G2794: 1, __CPM_TIENI1095: 1, __CPM_TETTO1050: 900000 }, nome: 'Marco Ferrante', reseed: 3988, vp: { width: 384, height: 758 }, mobile: true, dsf: +(process.env.CPM_DSF || 2), glb: T !== 'coppa' }), P = A.page;
console.log(await P.evaluate(T => { const s = 6, avv = T === 'coppa' ? ['Francia', 'Portogallo', 'Germania'] : ['Belgio', 'Francia', 'Spagna'], c0 = CLUBS.filter(c => !c.isU18), io = window.__CPM_CAREER.snapshot();
  const base = { position: 'Attaccante', season: s, week: 39, weekLived: true, proStatus: 'pro', nation: 'Italia', nationalCaps: 14, nationalGoals: 5, ovr: 84, injured: false, injuryWeeks: 0, injury: null, convocazioni848: { prima: true, tornei: [] }, nationsCupQueue: null, euroMondiale: null };
  /* due club veri che danno pochi incontri, su piu' Nazionali, e un compagno con lui */
  const naz = {}, usati = new Set(); for (const n of [...avv, 'Italia']) for (const x of (naz[n] = (generateTeamRoster(NAT_CLUB_DATA[n], s, true) || []).filter(x => x.clubId))) usati.add(x.clubId);
  const L = c0.filter(c => usati.has(c.id)); let best = null; for (const o of L) for (const i of L) { if (o === i) continue; const q = id => avv.map(n => naz[n].filter(x => x.clubId === id).length), a = q(o.id), b = q(i.id), tot = a.map((v, k) => v + b[k]), sum = tot.reduce((x, y) => x + y, 0), ita = naz.Italia.filter(x => x.clubId === o.id).length, v = -Math.abs(sum - 4) + tot.filter(x => x).length * 1.5 + (a.some(x => x) && b.some(x => x) ? 2 : 0) + (ita && ita < 3 ? 2 : 0) - (ita > 3 ? 3 : 0); if (!best || v > best.v) best = { v, o, i }; }
  const { o, i } = best, h = k => ({ season: k, clubId: i.id, club: i.n, goals: 9, assists: 3, matches: 28, ovr: 72 + k });
  const em = t => ({ active: true, done: false, type: t, season: s, phase: 'group', host: t === 'Europeo' ? 'Germania' : 'Spagna', qualOpponents: ['Belgio'], qualMatchIdx: 2, qualDone: true, qualQualified: true, groupOpponents: avv, groupMatchIdx: 0, groupPts: 0, groupMatches: [], koResults: [] });
  window.__CPM_CAREER.patch({ ...base, club: { ...o, prestige: o.p, name: o.n }, history: [h(3), h(4), h(5)], life: { name: 'Giulia', stage: 'sposato', since: { s: 1, w: 1 } }, ...(T === 'coppa' ? { nationsCupQueue: { active: true, done: false, season: s, opponents: avv, matchIdx: 0, pts: 0, matches: [] } } : { euroMondiale: em(T === 'europeo' ? 'Europeo' : 'Mondiale') }) });
  return o.n + ' / ' + i.n + ' ' + best.v; }, T));
await sleep(1500); await P.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('dashboard'); }); await sleep(T === 'coppa' ? 3500 : 12000);
await P.evaluate(() => { let f = performance.now(), q = []; const D0 = Date.now() - f, V = performance.now.bind(performance); window.__T0 = null; window.__FINTO = 0; let base = 0;
  const now = () => window.__FINTO ? f : V() + base; performance.now = now; Date.now = () => D0 + now(); const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = c => window.__FINTO ? (q.push(c), q.length) : raf(c); const nati = new WeakMap();
  window.__AVVIA = () => { f = V(); window.__FINTO = 1; };
  window.__PASSO = ms => { f += ms; const p = q; q = []; for (const c of p) try { c(f); } catch (e) { console.error(e); } };
  window.__CSS = () => { for (const a of document.getAnimations()) { if (!nati.has(a)) nati.set(a, f - Math.min(50, +a.currentTime || 0)); try { a.pause(); a.currentTime = f - nati.get(a); const e = a.effect && a.effect.getComputedTiming(); if (e && e.endTime !== Infinity && a.currentTime >= e.endTime) a.finish(); } catch (e) {} } document.querySelectorAll('svg').forEach(s => { if (!nati.has(s)) nati.set(s, f); try { s.pauseAnimations(); s.setCurrentTime((f - nati.get(s)) / 1000); } catch (e) {} }); }; });
if (T !== 'coppa') await P.evaluate(() => { window.__CPM_T3246 = 0.02; });
console.log('via', await P.evaluate(T => window.__CPM_CAREER[T === 'coppa' ? 'apriNC243' : 'apriNaz55'](), T));
if (T !== 'coppa') await P.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_VITA2570; return document.querySelector('[data-cpm="festa2461"]') || (s && (s.errore || s.pronta) && v && v.velate > 0 && v.rivelate >= v.velate); }, null, { timeout: 240000 }).catch(() => console.log('velo non aperto'));
else await P.waitForSelector('[data-cpm="festa2461"]', { timeout: 20000 });
if (T !== 'coppa') await sleep(1500); await P.evaluate(() => window.__AVVIA());
const FPS = 20, MAX = +(process.env.CPM_MAX || 70) * FPS; let i = 0, sal = 0, fine = 0;
for (; i < MAX; i++) { const st = await P.evaluate(([t, ms]) => { const s = !!document.querySelector('[data-cpm="salotto3246"]'), f = !!document.querySelector('[data-cpm="festa2461"]'); if (s) { window.__CPM_T3246 = t; if (t >= 21) window.__CPM_TIENI1095 = 0; } else delete window.__CPM_T3246; window.__PASSO(ms); return [s, f, (window.__CPM_SCENA2461 || {}).beat]; }, [0.02 + sal / FPS, 1000 / FPS]);
  if (st[0]) sal++; await sleep(st[0] ? 60 : 55); await P.evaluate(() => new Promise(r => { window.__CSS(); r(); })); if (!st[0] && !st[1] && ++fine > 6) break; if (st[0] || st[1]) fine = 0; if (i % 100 === 0) console.log(i, st.join());
  await P.screenshot({ path: `${OUT}v-${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 }); }
console.log('FINITO', T, i, A.errs.join(' | ')); await A.b.close(); A.srv.close();
