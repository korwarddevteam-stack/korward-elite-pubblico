#!/usr/bin/env node
/* [giro 3990 · PO-4217, Antonio 31/12 «nelle convocazioni c'e' un problema grafico sul CT, non si vedono le braccia e mani»] GUARDIANO: il CT che legge la lista tiene il foglio con due mani.
   Dalla carriera vera, col salotto gia' preparato dietro la Home (solo cosi' il difetto usciva: montando la scena da sola era giusto), Europeo e Mondiale.
   Verde: nocche a non piu' di 18 cm dal centro della lista e polsi almeno 10 cm davanti alle spalle, in due momenti. Rosso window.__CPM_NO_GCT3990: mani dietro la schiena.
   CPM_BRACCIO=verde|rosso · CPM_FOTO=<cartella> */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
async function giro(T, rosso) {
  const A = await apriCarriera166({ init: { ...(rosso ? { __CPM_NO_GCT3990: 1 } : {}), __CPM_SCENE3988: 1, __CPM_SCENE2569: 1, __CPM_G2794: 1, __CPM_TIENI1095: 1, __CPM_TETTO1050: 900000 }, nome: 'Marco Ferrante', reseed: 3988, vp: { width: 384, height: 758 }, mobile: true, dsf: 1, glb: true }), P = A.page;
await P.evaluate(T => { const s = 6, avv = T === 'coppa' ? ['Francia', 'Portogallo', 'Germania'] : ['Belgio', 'Francia', 'Spagna'], c0 = CLUBS.filter(c => !c.isU18), io = window.__CPM_CAREER.snapshot();
  const base = { season: s, week: 39, weekLived: true, proStatus: 'pro', nation: 'Italia', nationalCaps: 14, nationalGoals: 5, ovr: 84, injured: false, injuryWeeks: 0, injury: null, convocazioni848: { prima: true, tornei: [] }, nationsCupQueue: null, euroMondiale: null };
  /* due club veri che danno pochi incontri, su piu' Nazionali, e un compagno con lui */
  const naz = {}, usati = new Set(); for (const n of [...avv, 'Italia']) for (const x of (naz[n] = (generateTeamRoster(NAT_CLUB_DATA[n], s, true) || []).filter(x => x.clubId))) usati.add(x.clubId);
  const L = c0.filter(c => usati.has(c.id)); let best = null; for (const o of L) for (const i of L) { if (o === i) continue; const q = id => avv.map(n => naz[n].filter(x => x.clubId === id).length), a = q(o.id), b = q(i.id), tot = a.map((v, k) => v + b[k]), sum = tot.reduce((x, y) => x + y, 0), ita = naz.Italia.filter(x => x.clubId === o.id).length, v = -Math.abs(sum - 4) + tot.filter(x => x).length * 1.5 + (a.some(x => x) && b.some(x => x) ? 2 : 0) + (ita && ita < 3 ? 2 : 0) - (ita > 3 ? 3 : 0); if (!best || v > best.v) best = { v, o, i }; }
  const { o, i } = best, h = k => ({ season: k, clubId: i.id, club: i.n, goals: 9, assists: 3, matches: 28, ovr: 72 + k });
  const em = t => ({ active: true, done: false, type: t, season: s, phase: 'group', host: t === 'Europeo' ? 'Germania' : 'Spagna', qualOpponents: ['Belgio'], qualMatchIdx: 2, qualDone: true, qualQualified: true, groupOpponents: avv, groupMatchIdx: 0, groupPts: 0, groupMatches: [], koResults: [] });
  window.__CPM_CAREER.patch({ ...base, club: { ...o, prestige: o.p, name: o.n }, history: [h(3), h(4), h(5)], life: { name: 'Giulia', stage: 'sposato', since: { s: 1, w: 1 } }, ...(T === 'coppa' ? { nationsCupQueue: { active: true, done: false, season: s, opponents: avv, matchIdx: 0, pts: 0, matches: [] } } : { euroMondiale: em(T === 'europeo' ? 'Europeo' : 'Mondiale') }) });
  return o.n + ' / ' + i.n + ' ' + best.v; }, T);
  await sleep(1500); await P.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('dashboard'); window.__CPM_T3246 = 5.5; }); await sleep(12000);
  const via = await P.evaluate(() => window.__CPM_CAREER.apriNaz55()), L = [];
  const su = await P.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_VITA2570; return s && s.pronta && s._chi && s._chi.ct && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 240000 }).then(() => true, () => false);
  if (su) for (const t of [5.5, 9]) { await P.evaluate(t => { window.__CPM_T3246 = t; }, t); await sleep(3500); if (process.env.CPM_FOTO) await P.screenshot({ path: `${process.env.CPM_FOTO}/ct-${T}-${rosso ? 'prima' : 'dopo'}-${t}.png` });
    L.push(await P.evaluate(() => { const V = () => new THREE.Vector3(), u = window.__CPM_VITA2570._chi.ct, fo = u.foglio.getWorldPosition(V()), N = {}; u.av.updateMatrixWorld(true); u.av.traverse(o => { if (o.isBone && !N[o.name]) N[o.name] = o; }); const w = n => N[n].getWorldPosition(V());
      return { mani: +Math.max(...['l', 'r'].map(l => w('middle_01_' + l).distanceTo(fo))).toFixed(3), avanti: +Math.min(...['l', 'r'].map(l => w('hand_' + l).z - w('upperarm_' + l).z)).toFixed(3) }; })); }
  await A.b.close(); A.srv.close(); const ok = L.length === 2 && L.every(x => x.mani <= 0.18 && x.avanti >= 0.10), cade = L.length === 2 && L.every(x => x.mani > 0.3 && x.avanti < 0);
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${T} · ${L.length ? L.map(x => `mani a ${x.mani} m dalla lista, ${x.avanti} m davanti alle spalle`).join(' · ') : 'NON GIUDICATO: scena non aperta (' + via + ')'}${A.errs.length ? ' · errori: ' + A.errs.join(' | ') : ''} -> ${rosso ? (cade ? 'cade come deve' : 'NON cade') : (ok ? 'ok' : 'NO')}`); return rosso ? cade : ok && !A.errs.length;
}
const B = process.env.CPM_BRACCIO, prove = [...(B === 'rosso' ? [] : [['europeo', false], ['mondiale', false]]), ...(B === 'verde' ? [] : [['mondiale', true]])], E = []; for (const [t, r] of prove) E.push(await giro(t, r));
const ok = E.every(Boolean); console.log(ok ? 'mani-ct-3990: VERDE' : 'mani-ct-3990: ROSSO'); process.exit(ok ? 0 : 1);
