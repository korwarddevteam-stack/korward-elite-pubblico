/* [giro 2156 · PO-2383] SUL LETTINO DELL'INFERMERIA E DELLA FISIOTERAPIA SI STA SEDUTI SUL SERIO.
   L'eroe aveva le ginocchia 9 cm sopra le anche (posa di chi siede su una panca bassa), le mani a mezz'aria e il pantaloncino largo come da in piedi:
   dalla camera si vedeva dentro i gambali e fra le gambe pendeva un sacco. Misure sui corpi disegnati, non sul testimone della correzione:
   A pendenza anca-ginocchio (seno) <= 0,05 · B pelle della mano sulla coscia, decimo piu' basso dei vertici <= 15 mm (giro 2442: prima si misurava l'osso della nocca, che con le mani rifatte sta 4 mm piu' in alto anche a mano appoggiata; rosso 17 e 25 mm) · C raggio medio dell'orlo del pantaloncino <= 8,6 cm (alla nascita 7,8 contro 9,4; coi pantaloncini rifatti dopo la 7.999.697 anche il rosso sta a 7,4, quindi C vale solo come tetto del verde e il rosso deve far cadere A e B).
   Uso: npm run lettino-2156 (infermeria e fisio, verde + rosso __CPM_NO_G2156) */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port;
const misura = () => { const S = window.__P1610.s, v = () => new THREE.Vector3(); let av = null; S.traverse(o => { if (!av && o.userData && o.userData.chi240 && o.userData.chi240.ruolo === 'eroe') av = o; }); if (!av) return null;
  const B = {}; av.updateMatrixWorld(true); av.traverse(o => { if (o.isBone) B[o.name] = o.getWorldPosition(v()); }); const r = { sen: [], mano: [], orlo: [] };
  const dist = (p, h, d) => { const a = p.clone().sub(h), t = a.dot(d); return [t, Math.sqrt(Math.max(0, a.lengthSq() - t * t))]; };
  for (const l of ['l', 'r']) { const h = B['thigh_' + l], d = B['calf_' + l].clone().sub(h), L = d.length(); d.divideScalar(L); r.sen.push(+d.y.toFixed(3)); r.mano.push(+dist(B['middle_01_' + l], h, d)[1].toFixed(3));
    const R = []; av.traverse(o => { if (!o.isSkinnedMesh || !o.visible || !o.material || o.material.name !== 'HyperShorts') return; const p = o.geometry.attributes.position, w = v(); for (let i = 0; i < p.count; i++) { w.fromBufferAttribute(p, i); o.boneTransform(i, w); w.applyMatrix4(o.matrixWorld); if ((w.x - B.pelvis.x) * (h.x - B.pelvis.x) <= 0) continue; const [t, q] = dist(w, h, d); if (t / L > 0.62 && t / L < 1.1) R.push(q); } });
    r.pelle = r.pelle || []; { const m = _pelleMano1882(av, l, null, _coscia1884(av)); r.pelle.push(m ? +m.q10.toFixed(3) : 9); }
    r.orlo.push(R.length ? +(R.reduce((a, x) => a + x, 0) / R.length).toFixed(3) : 9); } return r; };
const R = {};
await Promise.all([['verde', []], ['rosso', ['__CPM_NO_G2156']]].map(async ([n, flag]) => { R[n] = {}; for (const s of ['infermeria', 'fisio']) { let m = null;
  await apri(b, porta, s, { sec: 4, dsf: 1, flag, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { m = await p.evaluate(misura).catch(e => ({ errore: String(e).slice(0, 200) })); return k(); }; } });
  R[n][s] = m; console.log(n, s, JSON.stringify(m)); } }));
await b.close(); srv.close();
const prove = m => !m || m.errore ? null : { A: m.sen.every(x => x <= 0.05 && x > -0.3), B: m.pelle.every(x => x <= 0.015), C: m.orlo.every(x => x <= 0.086) };
let ok = true; for (const s of ['infermeria', 'fisio']) { const v = prove(R.verde[s]), r = prove(R.rosso[s]); const a = !!v && v.A && v.B && v.C, c = !!r && !r.A && !r.B; ok = ok && a && c;
  console.log((a ? '✅' : '❌') + ' verde ' + s + ' ' + JSON.stringify(v)); console.log((c ? '✅' : '❌') + ' rosso ' + s + ' deve fallire A e B ' + JSON.stringify(r)); }
process.exit(ok ? 0 : 1);
