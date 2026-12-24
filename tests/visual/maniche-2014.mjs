#!/usr/bin/env node
/* [giro 2014 · PO-2241] LE MANICHE LUNGHE della giacca (tuta e abito) sono stoffa della maglia, dall'orlo della manica corta al polso, e il braccio sta
   dentro. Quattro scene coi corpi veri, due momenti. Verde: su ogni corpo vestito la stoffa arrivi ad almeno il 95% dell'avambraccio (sulla posa
   disegnata) e nessun vertice del braccio esca dalla stoffa di piu' di 2 mm. Rosso __CPM_NO_G2014: la stoffa finisce al gomito (sotto il 40%). */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const SC = (process.env.CPM_SCENE || 'spogliatoio,ufficio,bordocampo,infermeria').split(',');
const MIS = () => { const T = window.THREE, P = window.__P1610, R = [], V = T.Vector3; P.s.updateMatrixWorld(true);
  P.s.traverseVisible(m => { const u = m.isSkinnedMesh && m.material && m.material.map && m.material.map.userData; if (!u || u.mappa573 === undefined) return;
    const g = m.geometry, sk = m.skeleton, X = g.index, q = new V(), b = n => { const o = sk.bones.find(b => b.name === n); return o && new V().setFromMatrixPosition(o.matrixWorld); };
    const usati = new Set(X.array), pt = []; for (const i of usati) { const x0 = g.attributes.position.getX(i); if (Math.abs(x0) < 0.26) continue; /* solo le maniche */ q.fromBufferAttribute(g.attributes.position, i); m.boneTransform(i, q); pt.push(Object.assign(q.clone().applyMatrix4(m.matrixWorld), { s0: Math.sign(x0) })); }
    const arr = ['l', 'r'].map(s => { const E = b('lowerarm_' + s), H = b('hand_' + s), w = H.clone().sub(E), L = w.length(); w.divideScalar(L); let x = 0; for (const p of pt) { if (p.s0 !== (s === 'l' ? 1 : -1)) continue; const d = p.clone().sub(E), f = d.dot(w) / L; if (f > x && f < 1.4 && d.addScaledVector(w, -f * L).length() < 0.32 * L) x = f; } return x; });
    /* il braccio dentro la stoffa, nella posa di partenza */ let fuori = 0, visti = 0; const M = g.userData && g.userData.maniche2014; if (M) { const c = [], n = []; for (let i = M.da; i < g.attributes.position.count; i++) { c.push(new V().fromBufferAttribute(g.attributes.position, i)); n.push(new V().fromBufferAttribute(g.attributes.normal, i)); }
      m.parent.traverse(a => { if (!a.isSkinnedMesh || !a.material || a.material.name !== 'Material.001') return; const Q = a.geometry.attributes.position, B = a.skeleton.boneInverses, ob = k => { const i = a.skeleton.bones.findIndex(b => b.name === k); return new V().setFromMatrixPosition(B[i].clone().invert()); };
        for (const s of ['l', 'r']) { const E = ob('lowerarm_' + s), H = ob('hand_' + s), w = H.clone().sub(E), L = w.length(); w.divideScalar(L); for (const i of new Set(a.geometry.index.array)) { const p = new V().fromBufferAttribute(Q, i), d = p.clone().sub(E), f = d.dot(w) / L; if (p.x * E.x < 0 || f < 0.1 || f > 0.85) continue;
          let k = 0, z = 1e9; for (let j = 0; j < c.length; j++) { const y = c[j].distanceToSquared(p); if (y < z) { z = y; k = j; } } visti++; if (p.sub(c[k]).dot(n[k]) > 0.002) fuori++; } } }); }
    R.push({ arr, fuori, visti, maniche: !!M }); }); return R; };
const srv = await startServer(), b = await launchBrowser(), ril = [], mot = []; let bracci = {};
const una = async (n, flag) => { const D = []; await apri(b, srv.address().port, n, { sec: n === 'spogliatoio' ? 7 : 4, flag, pagina: async p => { const c = p.context(), cl = c.close.bind(c); c.close = async () => { D.push(...await p.evaluate(MIS)); await cl(); }; } }); return D; };
await Promise.all([['verde', []], ['rosso', ['__CPM_NO_G2014']]].map(async ([br, fl]) => { for (const n of SC) { const D = await una(n, fl); (bracci[br] = bracci[br] || {})[n] = D; } }));
for (const n of SC) { const v = bracci.verde[n], r = bracci.rosso[n], fm = D => D.map(d => d.arr.map(x => x.toFixed(2)).join('/')).join(' '); console.log(`${n}: verde ${fm(v)} · braccio fuori ${v.map(d => d.fuori + '/' + d.visti).join(' ')} · rosso ${fm(r)}`);
  if (!v.length || !r.length) mot.push(`${n}: non giudicato (nessun corpo in giacca)`); for (const d of v) { if (!d.maniche || Math.min(...d.arr) < 0.95) ril.push(`${n}: la stoffa si ferma al ${(100 * Math.min(...d.arr)).toFixed(0)}% dell'avambraccio`); if (d.fuori || !d.visti) ril.push(`${n}: ${d.fuori} punti del braccio fuori dalla manica su ${d.visti}`); }
  for (const d of r) if (Math.max(...d.arr) > 0.40) mot.push(`${n}: il braccio rosso non cade (${Math.max(...d.arr).toFixed(2)})`); }
await b.close(); srv.close(); const ok = !ril.length && !mot.length; for (const x of [...ril, ...mot]) console.log('  ' + x); console.log(ok ? '✅ maniche-2014' : '❌ maniche-2014'); process.exit(ok ? 0 : 1);
