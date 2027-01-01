#!/usr/bin/env node
/* [giro 4140 · PO-4367] GUARDIANO sudamerica-4140 — `npm run sudamerica-4140` (verde + rosso __CPM_NO_G4140).
   Antonio 01/01/2027: «Se fai scegliere quella nazione deve avere anche un campionato continentale alla stregua dell'europeo» · «la coppa delle nazioni sud americana anche».
   A calendario di Brasile, Argentina e Italia per 16 stagioni, letto dal trigger vero (W.8 soste, W.38 estate) e da natTorneo706;
   B salvataggi di prima: Coppa delle Nazioni aperta o gia' chiusa in una stagione %4===2, poche presenze, svincolato: il torneo nuovo non parte;
   C tornei interi simulati dalla carriera vera: tre gare di girone, poi quarti, semifinale, finale; avversarie del torneo, mai due volte; albo, diario, registro; almeno uno vinto e uno perso;
   D la convocazione vera del Brasile: sigla e girone della Coppa del Sudamerica, la parola «Europeo» non compare mai, e la scheda Nazionale dice il torneo giusto.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node sudamerica-4140.mjs   (CPM_FOTO=<cartella>) */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const FOTO = process.env.CPM_FOTO || '', SUD = 'Coppa del Sudamerica', CDN = 'Coppa delle Nazioni';
const dieci = ['Brasile', 'Argentina', 'Uruguay', 'Colombia', 'Ecuador', 'Paraguay', 'Cile', 'Perù', 'Venezuela', 'Bolivia'], pool = [...dieci, 'Messico', 'Stati Uniti'];
const puro = page => page.evaluate(() => { const C = window.__CPM_CAREER, npt = C.natTournamentPatch, base = o => ({ proStatus: 'pro', week: 38, nation: 'Brasile', nationalCaps: 8, worldMemory: [], euroMondiale: null, nationsCupQueue: null, club: { id: 'b04', n: 'FC Werkstadt' }, contract: { duration: 9, expiresAtSeason: 99 }, ...o });
  const leggi = p => { for (const week of [8, 38]) { const r = npt({ ...p, week }), q = r && r.patch; if (q && q.euroMondiale) return { t: q.euroMondiale.type, w: week, o: q.euroMondiale.groupOpponents, f: q.euroMondiale.phase, h: q.euroMondiale.host }; if (q && q.nationsCupQueue) return { t: 'Coppa delle Nazioni', w: week, o: q.nationsCupQueue.opponents }; } return null; };
  const cal = {}; for (const n of ['Brasile', 'Argentina', 'Italia']) { cal[n] = []; for (let s = 1; s <= 16; s++) cal[n].push({ s, c: C.natTorneo706(s, n), r: leggi(base({ nation: n, season: s })) }); }
  const due = JSON.stringify(leggi(base({ season: 6 }))) === JSON.stringify(leggi(base({ season: 6 })));
  const q = o => ({ opponents: ['Francia', 'Spagna', 'Belgio'], matchIdx: 1, pts: 3, matches: [], ...o });
  const vecchi = { aperta: leggi(base({ season: 6, nationsCupQueue: q({ active: true, done: false }) })), chiusa: leggi(base({ season: 6, nationsCupQueue: q({ active: false, done: true, season: 6 }) })), albo: leggi(base({ season: 6, worldMemory: [{ type: 'nations_cup', season: 6, won: false }] })), poche: leggi(base({ season: 6, nationalCaps: 2 })), svincolato: leggi(base({ season: 6, club: null, contractExpired: true })), dopo: leggi(base({ season: 10, nationsCupQueue: q({ active: false, done: true, season: 6 }), worldMemory: [{ type: 'nations_cup', season: 6, won: true }] })) };
  return { cal, due, vecchi }; });
const atteso = (s, eu) => s % 4 === 0 ? 'Mondiale' : s % 4 === 2 ? (eu ? 'Europeo' : SUD) : CDN;
const giudicaA = ({ cal, due, vecchi }) => { const m = []; for (const [n, R] of Object.entries(cal)) for (const x of R) { const a = atteso(x.s, n === 'Italia'); if (x.c !== a) m.push(`${n} S${x.s} calendario ${x.c}, atteso ${a}`); if (x.r && x.r.t !== a) m.push(`${n} S${x.s} trigger ${x.r.t}, atteso ${a}`); if (!x.r && a !== 'Mondiale' && a !== 'Europeo') m.push(`${n} S${x.s} il torneo non parte`);
    if (n !== 'Italia' && x.r && a !== 'Mondiale') { const ok = a === SUD ? pool : dieci; if (x.r.o.length !== 3 || new Set(x.r.o).size !== 3 || x.r.o.some(y => !ok.includes(y) || y === n)) m.push(`${n} S${x.s} avversarie ${x.r.o}`); if (a === SUD && (x.r.w !== 38 || x.r.f !== 'group' || !dieci.includes(x.r.h))) m.push(`${n} S${x.s} apertura ${JSON.stringify(x.r)}`); } }
  if (!due) m.push('due letture, due sorteggi diversi'); for (const k of ['aperta', 'chiusa', 'albo', 'poche', 'svincolato']) if (vecchi[k]) m.push(`${k}: parte ${vecchi[k].t}`); if (!vecchi.dopo || vecchi.dopo.t !== SUD) m.push('edizione successiva: ' + JSON.stringify(vecchi.dopo)); return m; };
const A = await apriCarriera166({ nome: 'Joao Collaudini', reseed: 4140, vp: { width: 384, height: 758 }, init: { __CPM_G2794: 1 } }), P = A.page; let ok = true;
const dillo = (k, m, extra = '') => { console.log(`  ${k}: ${m.length ? 'NO — ' + m.slice(0, 6).join(' · ') : 'ok'}${extra}`); if (m.length) ok = false; };
dillo('verde A+B', giudicaA(await puro(P)));
await P.evaluate(() => { window.__CPM_NO_G4140 = true; }); const mr = giudicaA(await puro(P)); await P.evaluate(() => { delete window.__CPM_NO_G4140; });
const rosso = mr.some(x => /Brasile S6 calendario Coppa delle Nazioni/.test(x)) && mr.some(x => /Argentina S1 calendario null/.test(x)) && !mr.some(x => /^Italia/.test(x));
console.log(`  rosso A+B: ${rosso ? "cade come deve (com'era)" : 'NON cade'} (${mr.length} differenze)`); ok = ok && rosso;
/* C — tornei interi */
const foto = async n => { if (FOTO) await P.screenshot({ path: `${FOTO}/${n}.jpg`, type: 'jpeg', quality: 82 }); };
const C = { vinti: 0, persi: 0, m: [], righe: [] };
for (const [nz, s] of [['Brasile', 6], ['Argentina', 6], ['Brasile', 10], ['Argentina', 10], ['Brasile', 14], ['Argentina', 14], ['Brasile', 18], ['Argentina', 18], ['Brasile', 22], ['Argentina', 22]]) {
  if (C.vinti && C.persi && C.righe.length >= 3) break;
  const e = await P.evaluate(({ nz, s }) => { const c = window.__CPM_CAREER, snap = c.snapshot(), b = { ...snap, nation: nz, season: s, week: 38, nationalCaps: 30, worldMemory: [], euroMondiale: null, nationsCupQueue: null }; const r = c.natTournamentPatch(b); if (!r || !r.patch.euroMondiale) return 'non parte';
    c.patch({ nation: nz, season: s, week: 39, weekLived: true, ovr: 92, position: 'Attaccante', nationalCaps: 30, nationalGoals: 9, worldMemory: [], trophies: [], diary: [], natHistory: [], nationsCupQueue: null, cammino440: null, injured: false, injuryWeeks: 0, injury: null, convocazioni848: { prima: true, tornei: [] }, ...r.patch }); return null; }, { nz, s });
  if (e) { C.m.push(`${nz} S${s} ${e}`); continue; } await sleep(700);
  for (let i = 0; i < 9; i++) { const f = await P.evaluate(() => { const c = window.__CPM_CAREER, em = c.snapshot().euroMondiale; try { c.dismiss(); } catch (e) {} if (!em || !em.active || em.done) return 'fine'; c.simEM3988(); return em.phase + '|' + em.groupMatchIdx + '|' + em.koPhase; }); if (f === 'fine') break;
    await P.waitForFunction(f => { const em = window.__CPM_CAREER.snapshot().euroMondiale || {}; return !em.active || em.done || em.phase + '|' + em.groupMatchIdx + '|' + em.koPhase !== f; }, f, { timeout: 45000 }).catch(() => C.m.push(`${nz} S${s} ferma a ${f}`)); await sleep(150); }
  const r = await P.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { em: p.euroMondiale, h: p.natHistory || [], tr: p.trophies || [], wm: p.worldMemory || [], d: (p.diary || []).map(x => x.headline + ' ' + x.body) }; });
  const em = r.em || {}, ko = (em.koResults || []).map(x => x.phase), opp = r.h.map(x => x.opp), su = `${nz} S${s}`, no = (c, t) => { if (!c) C.m.push(su + ' ' + t); };
  no(ko.every((x, i) => x === ['quarti', 'semi', 'final'][i]), 'turni ' + ko); no(opp.length === 3 + ko.length, `${opp.length} gare in registro`); no(new Set(opp).size === opp.length && opp.every(x => pool.includes(x) && x !== nz), 'avversarie ' + opp); no(r.h.every(x => x.comp.startsWith(SUD + ' · ')), 'registro ' + r.h.map(x => x.comp)); no(em.done && !em.active, 'non si chiude');
  no(r.wm.filter(x => x.type === 'euro_mondiale' && x.type_em === SUD && x.season === s).length === 1, 'memoria ' + JSON.stringify(r.wm)); no(!r.d.some(x => /Europeo|VINTO/.test(x)), 'diario ' + r.d);
  if (em.champion) { C.vinti++; no(r.tr.some(x => x.league === SUD && x.isNational), 'trofeo mancante'); no(r.d.some(x => /Coppa del Sudamerica VINTA/.test(x)), 'diario senza vittoria'); } else { C.persi++; no(!r.tr.length, 'trofeo senza vittoria'); }
  C.righe.push(`${su} ${opp.join(', ')} → ${em.champion ? 'campione' : 'fuori' + (ko.length ? ' (' + ko.slice(-1) + ')' : ' al girone')}`);
}
if (!C.vinti || !C.persi) C.m.push(`vinti ${C.vinti}, persi ${C.persi}: caso non provato`); dillo('verde C', C.m, ' · ' + C.righe.join(' | '));
/* D — convocazione e schede */
const D = []; for (let i = 0; i < 6; i++) { if (!await P.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null).find(x => /^(Festeggia|Avanti|Continua|Chiudi|Torna)/i.test((x.textContent || '').trim())); if (b) b.click(); return !!b; })) break; await sleep(900); }/* la festa dell'ultimo torneo vinto si chiude prima */
await P.evaluate(() => { window.__CPM_SCENE3988 = 1; window.__CPM_SCENE4026 = 1; const c = window.__CPM_CAREER, b = { ...c.snapshot(), nation: 'Brasile', season: 6, week: 38, nationalCaps: 30, worldMemory: [], euroMondiale: null, nationsCupQueue: null }; c.patch({ nation: 'Brasile', season: 6, week: 39, weekLived: true, ovr: 84, nationalCaps: 30, worldMemory: [], trophies: [], diary: [], log: [], natHistory: [], nationsCupQueue: null, cammino440: null, convocazioni848: { prima: true, tornei: [] }, ...c.natTournamentPatch(b).patch }); c.goTab('dashboard'); });
await sleep(1500); const home = await P.evaluate(() => document.body.innerText); if (!/Segui le convocazioni/i.test(home)) D.push('sulla Home manca «Segui le convocazioni»'); if (/Coppa del Sudamerica — vs|Giornata 1\/3/.test(home)) D.push('la Home svela la gara prima della lista'); await foto('1-home-prima');
await P.evaluate(() => { const c = window.__CPM_CAREER; try { c.dismiss(); } catch (e) {} const V = window.__V4140 = { beats: [], t: '', sigla: null, fine: false }; setInterval(() => { const f = document.querySelector('[data-cpm="festa2461"]'); if (!f) { if (V.beats.length) V.fine = true; return; } const k = (window.__CPM_SCENA2461 || {}).beat; if (k && V.beats[V.beats.length - 1] !== k) V.beats.push(k); const s = f.querySelector('[data-cpm="sigla3988"]'); if (s) V.sigla = s.dataset.torneo; const x = f.innerText.replace(/\s+/g, ' '); if (!V.t.endsWith(x)) V.t += ' | ' + x; }, 60); c.apriNaz55(); });
for (let visti = {}, t0 = Date.now(); Date.now() - t0 < 60000;) { const v = await P.evaluate(() => ({ k: window.__V4140.beats.slice(-1)[0], f: window.__V4140.fine })); if (v.f) break; if (v.k && !visti[v.k]) { visti[v.k] = 1; if (FOTO) { await sleep(1900); await foto('2-' + Object.keys(visti).length + '-' + v.k); } } await sleep(120); }
const V = await P.evaluate(() => window.__V4140); if (V.sigla !== SUD) D.push('sigla ' + V.sigla); if (!V.beats.includes('girone')) D.push('quadri ' + V.beats); if (!/Coppa del Sudamerica/i.test(V.t) || /europeo|il coppa|al coppa|del coppa/i.test(V.t)) D.push('testi: ' + ((V.t.match(/.{40}(europeo|il coppa|al coppa|del coppa).{30}/i) || [V.t.slice(0, 200)])[0]));
await sleep(1500); await foto('3-dopo-lista');
console.log('  quadri: ' + V.beats.join()); dillo('verde D', D); if ((A.errs || []).length) { ok = false; console.log('  errori di pagina: ' + A.errs.slice(0, 3).join(' · ')); }
console.log(ok ? 'PASSA' : 'NON PASSA'); await A.b.close().catch(() => {}); A.srv.close(); process.exit(ok ? 0 : 1);
