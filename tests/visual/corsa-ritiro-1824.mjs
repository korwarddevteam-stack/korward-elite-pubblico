// [giro 1824/PO-2051] «NELLA CORSA DEL RITIRO IL GRUPPO RESTA IN QUADRO»
//   npm run corsa-ritiro-1824
// La camera restava indietro rispetto a chi corre: dopo dieci secondi si vedeva solo il prato. Scena vera del ritiro (campo, modo
// corsa, riquadro 412x250 come nel gioco), 24 s di orologio a passi: ogni mezzo secondo si proiettano le teste dei corridori sulla
// camera disegnata. Verde: in ogni momento almeno 4 dentro il quadro e la camera non fa scatti (giro dello sguardo <= 60 gradi/s).
// Rosso (__CPM_NO_G1824): in almeno cinque momenti su quarantasei ne restano meno di 4 (misurato 9).
import { SCENE } from './zfight-scene-1241.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, B = window.__B80; if (!P.s || !P.c || !B.on) return; const T = THREE, D = B.M = B.M || { n: 0, v: [], giro: 0, tot: 0 };
  const d = new T.Vector3(); P.c.getWorldDirection(d); d.y = 0; d.normalize(); if (D.d && D.n > 30) D.giro = Math.max(D.giro, d.angleTo(D.d) * 180 / Math.PI * 30); D.d = d;
  if (++D.n % 15) return; P.s.updateMatrixWorld(true); P.c.updateMatrixWorld(true); const vis = new Set(); let dentro = 0, tot = 0; const v = new T.Vector3();
  P.s.traverseVisible(o => { if (!o.isSkinnedMesh || vis.has(o.skeleton)) return; vis.add(o.skeleton); const h = o.skeleton.bones.find(b => b.name === 'head' || b.name === 'Head'), f = o.skeleton.bones.find(b => b.name === 'pelvis'); if (!h || !f) return;
    let r = o; while (r.parent && r.parent !== P.s) r = r.parent; const q = r.position, k = r.uuid, S = D.pos = D.pos || {}; const mosso = S[k] ? Math.hypot(q.x - S[k][0], q.z - S[k][1]) : 0; S[k] = [q.x, q.z]; if (mosso < 0.5) return; tot++;
    v.setFromMatrixPosition(f.matrixWorld).project(P.c); if (Math.abs(v.x) < 0.95 && Math.abs(v.y) < 0.95 && v.z < 1) dentro++; });
  D.tot = Math.max(D.tot, tot); D.v.push(dentro); }
SCENE.ritiro[2] = 250; const srv = await startServer(), b = await launchBrowser(); let bene = true;
try { for (const [nome, flag] of [['verde', []], ['rosso', ['__CPM_NO_G1824']]]) {
  const r = await apri(b, srv.address().port, 'ritiro', { sec: 24, flag, props: { modo: 'corsa' }, conta: `(${conto})()`, eti: '-' + nome + '1824', foto: nome === 'verde' || process.env.CPM_FOTO ? [4, 10, 16, 22] : [], dsf: 2 });
  const D = r.M || { v: [], giro: 999, tot: 0 }, V = D.v.slice(2), pochi = V.filter(x => x < 4).length;
  const ok = V.length >= 40 && D.tot >= 5 && !r.pe.length && !r.err1610 && (nome === 'verde' ? !pochi && D.giro <= 60 : pochi >= 5); if (!ok) bene = false;
  console.log(`${ok ? '✅' : '❌'} ${nome}: momenti ${V.length} · corridori ${D.tot} · con meno di 4 in quadro ${pochi} · minimo ${Math.min(...V)} · giro massimo dello sguardo ${D.giro.toFixed(0)} gradi/s${r.pe.length ? ' · errori ' + r.pe[0] : ''}`); }
} finally { await b.close(); srv.close(); }
console.log(bene ? '✅ corsa-ritiro-1824 verde' : '❌ corsa-ritiro-1824 ROSSO'); process.exit(bene ? 0 : 1);
