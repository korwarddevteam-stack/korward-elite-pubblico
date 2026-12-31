#!/usr/bin/env node
/* [giro 2049 · PO-2276] GUARDIANO: orlo e cavallo dei pantaloni di chi e' vestito (tuta). Nella zona mista e in infermeria:
   O · orlo: preso ogni triangolo della caviglia, il colore dipinto (scarpa o stoffa) deve cambiare a una quota sola: quota dei punti dal lato sbagliato, a piu'
       di 4 mm dal piano dell'orlo, sotto il 2% (col rosso il confine segue gli spigoli dei triangoli);
   C · cavallo: i soli calzoncini, di un grigio chiaro, visti da davanti sotto la vita: la luce non cambia a fasce (differenza fra il 5° e il 95° percentile).
   M · mano (zona mista): il palmo della mano col microfono guarda la sinistra di chi lo tiene (Antonio 24/12 «la mano al contrario»); un controllo sul solo polso non vedrebbe
       una mano girata di 180 gradi.
   Rosso __CPM_NO_G2049: cadono tutte e tre. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const SC = ['zonamista', 'infermeria'], srv = await startServer(), b = await launchBrowser(), R = { verde: {}, rosso: {} };
const leggi = () => { const L = [], C = [], s = window.__P1610.s, V = new Set(); s.updateMatrixWorld(true);
  const corti = [], maglie = []; s.traverse(m => { if (!m.isMesh) return; const M = [].concat(m.material || [])[0]; if (!M) return; maglie.push(m);
    let r = m; while (r && !(r.userData || {}).abito573) r = r.parent; if (!r) return; const A = r.userData.abito573; if (M.name === 'HyperShorts' && m.visible) corti.push([m, M]);
    if (!/^HyperLeg/.test(M.name || '') || !M.map || !M.map.image || !M.map.image.getContext || V.has(m.geometry.uuid + M.map.uuid)) return; V.add(m.geometry.uuid + M.map.uuid);
    const P = m.geometry.attributes.position, U = m.geometry.attributes.uv, I = m.geometry.index, im = M.map.image, W = im.width, H = im.height, d = im.getContext('2d').getImageData(0, 0, W, H).data, T = I ? I.count : P.count, st = [0, 0, 0], sc = [0, 0, 0], dd = (o, q, k) => Math.hypot(d[o] - q[0] * k, d[o + 1] - q[1] * k, d[o + 2] - q[2] * k);
    const col = (v, w) => { const u = v.reduce((z, i, k) => z + U.getX(i) * w[k], 0), z = v.reduce((x, i, k) => x + U.getY(i) * w[k], 0), g = z - Math.floor(z); return 4 * (Math.min(H - 1, Math.floor((M.map.flipY ? 1 - g : g) * H)) * W + Math.min(W - 1, Math.floor((u - Math.floor(u)) * W))); };
    /* i due colori dalla trama stessa: scarpa sotto 0,04, stoffa fra 0,20 e 0,30 (mediane) */
    for (const [Q, lo, hi] of [[sc, 0, 0.04], [st, 0.2, 0.3]]) { const X = [[], [], []]; for (let t = 0; t < T; t += 3) { const v = [0, 1, 2].map(j => I ? I.getX(t + j) : t + j), y = v.reduce((q, i) => q + P.getY(i), 0) / 3; if (y < lo || y > hi) continue; const o = col(v, [1 / 3, 1 / 3, 1 / 3]); for (let k = 0; k < 3; k++) X[k].push(d[o + k]); } X.forEach((q, k) => { q.sort((x, z) => x - z); Q[k] = q[q.length >> 1] || 0; }); }
    let tot = 0, male = 0; for (let t = 0; t < T; t += 3) { const v = [0, 1, 2].map(j => I ? I.getX(t + j) : t + j), y = v.map(i => P.getY(i)); if (Math.max(...y) < 0.07 || Math.min(...y) > 0.135) continue;
      for (let a = 1; a < 8; a++) for (let c = 1; c < 9 - a; c++) { const w = [a / 9, c / 9, 1 - (a + c) / 9], q = w[0] * y[0] + w[1] * y[1] + w[2] * y[2]; if (q < 0.075 || q > 0.13 || Math.abs(q - 0.095) < 0.004) continue; const o = col(v, w);
        const scarpa = Math.min(dd(o, sc, 0.9), dd(o, sc, 1), dd(o, sc, 1.1)) < dd(o, st, 1); tot++; if (scarpa !== (q < 0.095)) male++; } }
    L.push({ tot, male: +(100 * male / Math.max(1, tot)).toFixed(1) }); });
  if (corti.length) { const [m, M] = corti[0]; const vis = maglie.map(q => q.visible); maglie.forEach(q => { q.visible = q === m; }); const c0 = M.color.clone(), bg = s.background, fg = s.fog; M.color.setScalar(0.6); s.background = null; s.fog = null;
    const B = {}; m.skeleton.bones.forEach(q => { B[q.name] = q; }); const p = n => B[n].getWorldPosition(new THREE.Vector3()), a = p('thigh_l'), c = p('thigh_r'), mid = a.clone().add(c).multiplyScalar(0.5), lat = a.clone().sub(c).normalize(), f = new THREE.Vector3().crossVectors(lat, new THREE.Vector3(0, 1, 0)).normalize(), tg = mid.clone().add(new THREE.Vector3(0, -0.19, 0));
    const N = 160, rt = new THREE.WebGLRenderTarget(N, N), k = new THREE.PerspectiveCamera(9, 1, 0.05, 20); k.position.copy(tg).addScaledVector(f, 1); k.position.y -= 0.05; k.lookAt(tg); k.updateMatrixWorld(true); const re = window.__P1610.r; const A0 = re.getClearAlpha(), K0 = re.getClearColor(new THREE.Color()).clone(); re.setClearColor(0, 0); re.setRenderTarget(rt); re.clear(); window.__P1610.salta = false; re.render(s, k); window.__P1610.salta = true; const D = new Uint8Array(4 * N * N); re.readRenderTargetPixels(rt, 0, 0, N, N, D); re.setRenderTarget(null); re.setClearColor(K0, A0);
    const Q = []; for (let i = 0; i < N * N; i++) if (D[4 * i + 3] > 200) Q.push(0.3 * D[4 * i] + 0.6 * D[4 * i + 1] + 0.1 * D[4 * i + 2]); Q.sort((x, y) => x - y); const md = Q[Q.length >> 1] || 1; C.push({ px: Q.length, fasce: +((Q[Math.floor(Q.length * 0.95)] - Q[Math.floor(Q.length * 0.05)]) / md).toFixed(3) });
    maglie.forEach((q, i) => { q.visible = vis[i]; }); M.color.copy(c0); s.background = bg; s.fog = fg; }
  const Z = window.__CPM_ZM2048, m = Z && Z.prova && Z.prova().mano; return { L, C, mano: m ? { palmo: +m.palmo.toFixed(2), polso: Math.round(m.polso), dita: Math.round(Math.min(...m.dita)) } : null }; };
await Promise.all(['verde', 'rosso'].map(async br => { for (const s of SC) { const b2 = { newContext: async a => { const c = await b.newContext(a), cl = c.close.bind(c); c.close = async () => { R[br][s] = await c.pages()[0].evaluate(leggi).catch(e => String(e)); await cl(); }; return c; } }; await apri(b2, srv.address().port, s, { sec: 1.5, flag: ['__CPM_NO_G3987'/* giro 3987: qui si giudica il pantalone di prima */, ...(br === 'rosso' ? ['__CPM_NO_G2049', '__CPM_NO_G2183'/* la vita del giro 2183 attenua gia' la fascia sul cavallo */] : [])], eti: '-g2049' + br }); } }));
await b.close(); srv.close(); console.log(JSON.stringify(R)); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
for (const s of SC) { const v = R.verde[s], r = R.rosso[s]; if (!v || !v.L || !v.L.length || !v.C.length || v.C[0].px < 500 || !r || !r.L || !r.L.length || !r.C.length) { no(`${s}: non misurata`); continue; }
  const M = q => Math.max(...q.L.map(x => x.male)); console.log(`${s}: orlo ${M(v)}% dal lato sbagliato (rosso ${M(r)}%) · cavallo ${v.C[0].fasce} (rosso ${r.C[0].fasce})`);
  if (M(v) > 2) no(`${s}: orlo a denti`); if (v.C[0].fasce > 0.30) no(`${s}: fascia sul cavallo`); if (!(M(r) > 4)) no(`${s}: il rosso non ha l'orlo a denti`); if (!(r.C[0].fasce > 0.45)) no(`${s}: il rosso non ha la fascia`); }
{ const v = (R.verde.zonamista || {}).mano, r = (R.rosso.zonamista || {}).mano; console.log(`mano: palmo ${v && v.palmo} (rosso ${r && r.palmo})`); if (!v || !(v.palmo > 0.9) || v.polso > 35 || v.dita < 70) no('mano al contrario o aperta'); if (!r || !(r.palmo < 0)) no('il rosso non ha la mano al contrario'); }
console.log(`orlo-2049: ${ok ? 'PASS (verde VERDE, rosso cade)' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
