#!/usr/bin/env node
/* [giro 2624 · PO-2851] GUARDIANO: SUL PALCO DELLA BENEFICENZA SI PARLA AL MICROFONO, DA VICINO. 412x915, orologio a passi, corpi accesi.
   (A) testata del microfono vicino alla bocca (2-11 cm, sempre), mai fuori dalla mano sinistra (nocche entro 7 cm dal manico); (B) polso sinistro piegato al massimo 50 gradi, gomito sotto la
   spalla, palmo verso il centro del corpo; (C) da meta' scena l'eroe occupa almeno il 38% dell'altezza, viso dentro il quadro; (D) saluta ancora con la destra (mano sopra la spalla).
   Rosso __CPM_NO_G2624: nessun microfono in mano ed eroe piu' piccolo di almeno un decimo. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, S = P && P.s, c = P && P.c, I = window.__CPM_IMP863; if (!S || !c || !I || !I.pronta || !window.__B80) return; const T = THREE, w = o => o.getWorldPosition(new T.Vector3()), R = window.__B80.F2624 = window.__B80.F2624 || [];
  S.updateMatrixWorld(true); c.updateMatrixWorld(true); const B = {}; let G = null; S.traverse(o => { if (o.isBone && !B[o.name]) B[o.name] = o; if (o.name === 'microfono2624') G = o; }); if (!B.head || !B.ball_l) return;
  const h = w(B.head), q = v => v.clone().project(c), t = q(h.clone().setY(h.y + 0.2)), p = q(w(B.ball_l)), r = { a: (t.y - p.y) / 2, d: Math.abs(t.x) < 0.9 && t.y < 0.95, sal: w(B.hand_r).y - w(B.upperarm_r).y, m: !!G };
  if (G) { const y = new T.Vector3(0, 1, 0).applyQuaternion(G.quaternion), g = G.position, bo = h.clone().add(new T.Vector3(0, 0.015, 0.10)), cap = g.clone().addScaledVector(y, 0.121); r.boc = cap.distanceTo(bo);
    const n = w(B.middle_01_l).sub(g); r.pre = n.addScaledVector(y, -n.dot(y)).length(); const e = w(B.lowerarm_l), ma = w(B.hand_l), av = ma.clone().sub(e), pa = w(B.middle_01_l).sub(ma); r.pol = av.angleTo(pa) * 180 / Math.PI; r.gom = w(B.upperarm_l).y - e.y;
    r.pal = -new T.Vector3().crossVectors(w(B.index_01_l).sub(w(B.pinky_01_l)), pa).normalize().x; }
  R.push(r); }
const srv = await startServer(), b = await launchBrowser(), port = srv.address().port;
const uno = async flag => { const r = await apri(b, port, 'beneficenza', { sec: 12, flag, conta: `(${conto})()`, eti: '-g2624' }), F = r.F2624 || [], M = F.filter(f => f.m).slice(10), L = F.slice(F.length >> 1), mx = k => +Math.max(...M.map(f => f[k])).toFixed(3), mn = k => +Math.min(...M.map(f => f[k])).toFixed(3);
  const med = a => a.sort((x, y) => x - y)[a.length >> 1] || 0; return { n: F.length, mic: M.length, bocca: M.length ? [mn('boc'), mx('boc')] : null, presa: M.length ? mx('pre') : null, polso: M.length ? mx('pol') : null, gomito: M.length ? mn('gom') : null, palmo: M.length ? [mn('pal'), mx('pal')] : null, alto: +med(L.map(f => f.a)).toFixed(3), viso: L.every(f => f.d), saluto: +Math.max(...F.map(f => f.sal)).toFixed(2), pe: (r.pe || []).length }; };
const [g, r] = await Promise.all([uno([]), uno(['__CPM_NO_G2624'])]); await b.close(); srv.close(); let ok = true; const V = (s, c) => { if (!c) ok = false; console.log((c ? '✅ ' : '❌ ') + s); };
console.log('verde ' + JSON.stringify(g) + '\nrosso ' + JSON.stringify(r));
V('misurato', g.n > 150 && r.n > 150 && !g.pe && g.mic > g.n * 0.9);
V(`A microfono alla bocca ${g.bocca} (0,02-0,11 m) e nella mano ${g.presa} (max 0,07)`, g.mic && g.bocca[0] >= 0.02 && g.bocca[1] <= 0.11 && g.presa <= 0.07);
V(`B polso ${g.polso} (max 50), gomito sotto la spalla ${g.gomito} (min 0,1), palmo verso il centro ${g.palmo} (max -0,3)`, g.mic && g.polso <= 50 && g.gomito > 0.1 && g.palmo[1] < -0.3);
V(`C eroe alto ${g.alto} (min 0,38), viso nel quadro ${g.viso}`, g.alto >= 0.38 && g.viso); V(`D saluta: mano sopra la spalla ${g.saluto} m`, g.saluto > 0.03);
V(`R rosso: microfono ${r.mic}, alto ${r.alto}`, r.mic === 0 && r.alto < g.alto / 1.1);
console.log(ok ? '✅ palco-microfono-2624' : '❌ palco-microfono-2624'); process.exit(ok ? 0 : 1);
