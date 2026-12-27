#!/usr/bin/env node
/* [giri 3108-3111 · PO-3335-3338] GUARDIANO: LO SPOGLIATOIO DA VICINO. Orologio a passi, corpi accesi.
   cerchio  : chi cammina fa passi da stanza. Distanza massima fra le caviglie (m), mediana fra i corpi che si spostano; piede d'appoggio che non scivola.
   gavettone: il festeggiato aspetta l'acqua col viso davanti a se' (non a terra); chi portava il secchio, nella foto, non ha una mano sopra la testa.
   selfie   : nella foto di gruppo ogni viso e' rivolto all'obiettivo.
   Verde: passo <= 0,70 m · appoggio <= 0,45 m/s · viso davanti <= 12 gradi · mani sotto la testa · visi nella foto <= 36 gradi.
   Rosso (__CPM_NO_G3108 · __CPM_NO_G3109 · __CPM_NO_G3110): passo >= 0,74 m · viso >= 20 gradi · mano sopra la testa · almeno un viso oltre 40 gradi.
   Uso: node spogliatoio-vicino-3108.mjs  ·  CPM_ROSSO=1. «Non giudicato» = fallito. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
function conto() { const P = window.__P1610, S = P && P.s, G = window.__CPM_G854; if (!S || !G || !G.pronta || !window.__B80) return; const T = THREE, R = window.__B80.V3108 = window.__B80.V3108 || [], w = o => o.getWorldPosition(new T.Vector3()); S.updateMatrixWorld(true);
  const C = window.__B80.K3108 = window.__B80.K3108 || new Map(), corpi = []; S.traverseVisible(o => { if (o.isBone && o.name === 'pelvis') { let p = o; while (p.parent && p.parent !== S) p = p.parent; if (!C.has(p.uuid)) { const B = {}; p.traverse(x => { if (x.isBone && !B[x.name]) B[x.name] = x; }); C.set(p.uuid, { B, i: C.size }); } const k = C.get(p.uuid); if (k.B.foot_l && k.B.head) corpi.push([p, k]); } });
  const q = {}; for (const [p, k] of corpi) { const l = w(k.B.foot_l), r = w(k.B.foot_r), h = w(k.B.head), L = w(k.B.hand_l), M = w(k.B.hand_r), v = k.p ? Math.hypot(p.position.x - k.p.x, p.position.z - k.p.z) * 30 : 0; k.p = { x: p.position.x, z: p.position.z };
    const sc = k.l ? Math.min(Math.hypot(l.x - k.l.x, l.z - k.l.z), Math.hypot(r.x - k.r.x, r.z - k.r.z)) * 30 : 0; k.l = l; k.r = r; q[k.i] = { v, d: Math.hypot(l.x - r.x, l.z - r.z), sc, su: Math.max(L.y, M.y) - h.y, x: p.position.x, z: p.position.z }; }
  R.push({ s: G.tScena, b: G.beat, q }); window.__B80.G3110 = G.guarda3110; }
const srv = await startServer(), b = await launchBrowser(), motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
const uno = (scena, init, sec) => apri(b, srv.address().port, scena, { sec, flag: ROSSO ? ['__CPM_NO_G3108', '__CPM_NO_G3109', '__CPM_NO_G3110'] : [], conta: `(${conto})()`, eti: '-g3108', pagina: p => p.addInitScript(({ k, v }) => { window[k] = v; }, init) });
const [ce, ga, se] = [await uno('spogliatoio', { k: '__CPM_SCENA_pre', v: 'cerchio' }, 14), ...await Promise.all([uno('festa', { k: '__CPM_SCENA_festa', v: 'gavettone' }, 14), uno('festa', { k: '__CPM_SCENA_festa', v: 'selfie' }, 14)])];
{ const M = {}, A = []; for (const f of ce.V3108 || []) for (const i in f.q) { const q = f.q[i]; if (q.v > 0.7 && q.v < 3) { (M[i] = M[i] || []).push(q.d); A.push(q.sc); } }
  const mx = Object.values(M).filter(a => a.length >= 12).map(a => Math.max(...a)), passo = med(mx), app = med(A); console.log(`cerchio: corpi che camminano ${mx.length} · passi ${mx.map(x => x.toFixed(2)).join(' ')} · appoggio ${app && app.toFixed(2)} m/s`);
  ok(mx.length >= 4, `giudicato: ${mx.length} corpi in cammino`); if (!ROSSO) { ok(passo <= 0.70, `passo ${passo && passo.toFixed(2)} <= 0,70 m`); ok(app <= 0.45, `piede d'appoggio ${app && app.toFixed(2)} <= 0,45 m/s`); } else ok(passo >= 0.74, `ROSSO: passo ${passo && passo.toFixed(2)} >= 0,74 m`); }
{ const g = ga.G3110 && ga.G3110.avanti, F = (ga.V3108 || []).filter(f => f.b === 3), i = F.length ? Object.keys(F[0].q).find(k => Math.hypot(F[0].q[k].x - 0.34, F[0].q[k].z + 1.63) < 0.12) : null, su = i != null ? F.filter(f => f.q[i].su > 0).length / F.length : null; console.log(`gavettone: ${JSON.stringify(g)} · foto ${F.length} fotogrammi, mano sopra la testa ${su}`);
  ok(g && g.n >= 10 && su != null && F.length >= 15, 'giudicato'); if (!ROSSO) { ok(g && g.err <= 12, `viso davanti a se' ${g && g.err} <= 12 gradi`); ok(su === 0, `mani di chi portava il secchio sotto la testa (${su})`); } else { ok(g && g.err >= 20, `ROSSO: viso a ${g && g.err} >= 20 gradi`); ok(su > 0.3, `ROSSO: mano sopra la testa ${su}`); } }
{ const g = se.G3110 && se.G3110.foto, m = g ? Object.values(g.chi) : []; console.log(`selfie, foto: ${JSON.stringify(g)}`); ok(g && g.n >= 60 && m.length >= 5, `giudicato: ${m.length} visi`); if (!ROSSO) ok(g && g.max <= 36, `ogni viso verso l'obiettivo, peggiore ${g && g.max} <= 36 gradi`); else ok(g && g.max >= 40, `ROSSO: un viso a ${g && g.max} >= 40 gradi`); }
ok(![ce, ga, se].some(r => (r.pe || []).length || r.err1610), 'nessun errore di pagina');
await b.close(); srv.close(); console.log(`\n${motivi.length ? '❌' : '✅'} SPOGLIATOIO-VICINO-3108: ${motivi.length ? 'FALLITO' : 'PASS'}\nBRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`); process.exit(motivi.length ? 1 : 0);
