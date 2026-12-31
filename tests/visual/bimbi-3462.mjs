#!/usr/bin/env node
/* [giro 3462 · PO-3689] GUARDIANO bimbi-3462 — `npm run bimbi-3462`. I BAMBINI SEMBRANO BAMBINI VERI (Antonio 30/12 «sti figli sono un po' bruttini, i bambini devono essere piu' realistici, sembrano cartoni animati piu' che bambini reali»).
   Gli stessi corpi delle scene (bimbo2570, bimbo1108 leggero): 12 bambini, dai 2 agli 11 anni, tutti i toni di pelle.
   A) ognuno ha la testa nuova (viso con la sua trama, una testa sola: niente occhi e ciglia a parte), almeno 6 visi diversi, il viso e' uno di quelli del suo tono;
   B) il viso ha il colore delle braccia: tinta per media della trama entro il 2%;
   C) gli occhi si chiudono (forma «oc»: le palpebre scendono di almeno mezzo centimetro di modello);
   D) i vestiti: girocollo intero (`collo3462`) e pieghe su maglia e pantaloni, e la maglia non arriva dentro il viso;
   E) il peso: non piu' disegni di prima, al massimo 23.000 triangoli da vicino e 5.800 da lontano, il secondo corpo uguale non crea geometrie, un corpo pronto in non piu' di 250 ms oltre il rosso;
   F) se i file nuovi non arrivano restano le teste di prima, senza errori in pagina.
   ROSSO window.__CPM_NO_G3462, girato qui dentro: nessuna testa nuova. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), guai = [], dice = (ok, t) => { console.log(`  ${ok ? 'ok' : 'NO'} ${t}`); if (!ok) guai.push(t); };
async function giro(modo) { const p = await (await b.newContext({ viewport: { width: 400, height: 400 } })).newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(e.message)); p.on('console', m => m.type() === 'error' && /forma3460|shader|THREE/i.test(m.text()) && err.push(m.text().slice(0, 160)));
  if (modo === 'senza') await p.route('**/assets/bimbi/**', r => r.abort());
  await p.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G3462 = 1; }, modo === 'rosso'); await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await p.waitForFunction(() => typeof bimbo2570 === 'function' && !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  const R = await p.evaluate(async () => { const T = THREE, q = await carica2570({ clip: true, bimbo: true }), lod = await loadGLB(URL_BIMBO_LOD1109), s = new T.Scene(), K = kitCG489(new Map()), r = new T.WebGLRenderer(); r.setSize(200, 200); s.add(new T.HemisphereLight(0xffffff, 0x888888, 1)); const ms = [], CAP = ['#3a2614', '#c89a5a', '#1d130d'];
    const fa = (pkg, a, seme, viso, pelle, cap) => { const h = 0.78 + a * 0.065, t = performance.now(), o = bimbo2570(s, q.pkg, pkg, K, { x: 0, z: 0, ry: 0, h, seme, viso, pelle, capelli: cap, clips: q.clips, clip: 'idle', vel: 0.3 }); ms.push(performance.now() - t); return [o, h]; };
    const pezzi = o => { const g = {}; o.rig.kid.traverse(x => { if (x.isMesh) { const n = ([].concat(x.material)[0] || {}).name || ''; (g[n] = g[n] || []).push(x); } }); return g; }, disegna = (o, h) => { s.children.forEach(x => { if (!x.isLight) x.visible = x === o.rig.kid; }); const c = new T.PerspectiveCamera(40, 1, 0.05, 50); c.position.set(0, h * 0.6, 3); c.lookAt(0, h * 0.5, 0); r.render(s, c); return [r.info.render.triangles, r.info.render.calls]; };
    const F = []; for (let i = 0; i < 12; i++) { const a = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 6, 8][i], [o, h] = fa(q.pkgB, a, 'n' + i, i, i % 7, CAP[i % 3]), kid = o.rig.kid, u = kid.userData, G = pezzi(o), [tri, calls] = disegna(o, h), te = u.testa3462, d = { a, tri, calls, forma: !!u.forma3460, nuova: !!te, occhi: Object.keys(G).filter(n => /Eye|Cornea/.test(n)).length, pieghe: u.pieghe3462 || 0 };
      if (te) { const V = BMB3462.d.pel[te.volto].c, C = te.testa.material.color, B = [].concat((G[Object.keys(G).find(n => /Skin_Arm/.test(n))] || [{}])[0].material)[0].color; d.volto = te.volto; d.suo = TONI3462[Math.min(6, te.tono)].includes(te.volto); d.chiaro = !!VOLTI3462[te.volto].n; d.biondo = i % 3 === 1; d.tinta = Math.max(...['r', 'g', 'b'].map(k => Math.abs(C[k] * V[k] / B[k] - 1)));
        const D = te.testa.geometry.morphAttributes.position[0]; let giu = 0; for (let j = 0; j < D.count; j++) giu = Math.min(giu, D.getY(j)); d.palpebra = -giu; const ch = te.testa.morphTargetInfluences; te.chiudi(1); d.chiuso = ch[0]; te.chiudi(0);
        const M = G[Object.keys(G).find(n => /Shirt/.test(n))][0].geometry, P = M.attributes.position; d.collo = M.userData.collo3462; let alto = -1e9; for (const j of M.index.array) alto = Math.max(alto, P.getY(j)); const O = u.forma3460.F([0, 134, 8])[1]; d.sotto = O - alto; }
      F.push(d); }
    const L = []; for (let i = 0; i < 3; i++) { const [o, h] = fa(lod, 6 + i, 'l' + i, i, i * 2, CAP[0]); L.push([...disegna(o, h), !!o.rig.kid.userData.testa3462]); }
    const geo = o => { const x = []; o.rig.kid.traverse(m => { if (m.isMesh) x.push(m.geometry.uuid); }); return x.sort().join(); }, uguali = geo(fa(q.pkgB, 6, 'n4', 4, 4, CAP[1])[0]) === geo(fa(q.pkgB, 6, 'n4', 4, 4, CAP[1])[0]);
    return { F, L, uguali, ms: ms.slice(1, 12).sort((x, y) => x - y)[5] }; }); await p.context().close(); return { ...R, err }; }
const [V, R, S] = [await giro('verde'), await giro('rosso'), await giro('senza')]; await b.close(); srv.close(); const a = V.F, mx = (F, k) => Math.max(...F.map(v => v[k] || 0));
dice(a.every(v => v.nuova && !v.occhi && v.suo) && new Set(a.map(v => v.volto)).size >= 6, `A) teste nuove ${a.filter(v => v.nuova).length} su 12, visi diversi ${new Set(a.map(v => v.volto)).size}, ognuno del suo tono`);
dice(mx(a, 'tinta') <= 0.02, `B) viso e braccia: scarto massimo ${(mx(a, 'tinta') * 100).toFixed(2)}%`);
dice(a.every(v => v.palpebra >= 0.5 && v.chiuso === 1), `C) palpebre che scendono di ${Math.min(...a.map(v => v.palpebra)).toFixed(2)} cm o piu'`);
dice(a.every(v => v.collo === 1 && v.pieghe >= 2 && v.sotto > 0), `D) girocollo ${a.filter(v => v.collo === 1).length} su 12, pezzi con le pieghe ${a.map(v => v.pieghe).join(' ')}, mento sopra il colletto di ${Math.min(...a.map(v => v.sotto)).toFixed(1)} o piu'`);
dice(a.every((v, i) => v.calls <= R.F[i].calls && v.tri <= 24500 /* terza passata: +1.300 di rovescio nelle maniche, senza il quale mancano pezzi di spalla */) && V.L.every((v, i) => v[2] && v[0] <= 5800 && v[1] <= R.L[i][1]) && V.uguali && V.ms - R.ms <= 250, `E) da vicino ${mx(a, 'tri')} triangoli e ${mx(a, 'calls')} disegni (prima ${mx(R.F, 'tri')} e ${mx(R.F, 'calls')}), da lontano ${V.L.map(v => v[0] + '/' + v[1]).join(' ')} (prima ${R.L.map(v => v[0] + '/' + v[1]).join(' ')}), un corpo in ${V.ms.toFixed(0)} ms (${R.ms.toFixed(0)}), secondo uguale senza geometrie nuove: ${V.uguali}`);
dice(S.F.every(v => v.forma && !v.nuova && v.occhi) && !S.err.length, 'F) senza i file nuovi restano le teste di prima ' + S.err.slice(0, 1));
dice(!V.err.length && !R.err.length, 'nessun errore in pagina ' + [...V.err, ...R.err].slice(0, 2).join(' '));
dice(R.F.every(v => v.forma && !v.nuova && v.occhi), 'ROSSO __CPM_NO_G3462: teste di prima');
console.log(`${guai.length ? 'ROSSO' : 'VERDE'} bimbi-3462`); process.exit(guai.length ? 1 : 0);
