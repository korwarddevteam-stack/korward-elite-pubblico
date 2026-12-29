#!/usr/bin/env node
/* [giro 2047 · PO-2274, coordinatore 24/12 «visi diversi per i bambini» e «viso troppo chiaro del presidente»] GUARDIANO. Scene vere a 384 x 758, V-R-R-V
   (rosso window.__CPM_NO_G2047). (A) BAMBINI (scuola, ospedale, parata): nessun bambino accanto a un altro ha lo stesso viso e la stessa chioma, almeno tre visi
   per scena (due se i bambini sono meno di tre); nel rosso uno solo; (B) la forma cambia davvero (almeno 3 mm fra due visi) e gli occhi restano coperti: [giro 3460]
   l'occhio cresce insieme alle palpebre, quindi la pelle delle palpebre resta a contatto col bulbo (entro 1,1 raggi dal suo centro) e alla stessa distanza in tutti i visi; (C) PRESIDENTE (firma): fronte e guancia non bruciate (meno del 2% dei punti del viso con tutti i canali oltre
   225 nel verde; nel rosso di piu') e ancora calde (R > G > B); (D) COSTO: un disegno entro x1,06 del rosso o 1,5 ms, stesse chiamate. Uso: node visi-2047.mjs scuola,firma */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const OUT = new URL('./out/visi-2047/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const ATTESA = { firma: 14000, parata: 22000, scuola: 9000, ospedale: 9000 }, CAM = { firma: [1.9, 1.75, 2.2, 0.1, 0.85, -0.1, 42] }, nomi = (process.argv[2] || Object.keys(ATTESA).join(',')).split(',');
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
async function braccio(nm, rosso, foto) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, deviceScaleFactor: 1.5 }), page = await ctx.newPage(), pe = []; await installCdnRoutes(page);
  page.on('pageerror', e => pe.push(String(e.message).slice(0, 160))); page.on('console', m => { if (m.type() === 'error' && /viso2047/.test(m.text())) pe.push(m.text().slice(0, 160)); });
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2047 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
  await page.evaluate(([c, p]) => {
    const Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { if (k.isPerspectiveCamera && s.isScene) window.__SC = [s, k, r, R]; return R(s, k); }; return r; };
    const C = (0, eval)(c), f = () => {}; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;right:0;top:0;height:758px'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, { ...p, onDone: f, onClose: f, onFine: f, onChiudi: f }));
  }, Z[nm]);
  await page.waitForFunction(() => window.__SC, null, { timeout: 60000 }); await sleep(ATTESA[nm]);
  /* [giro 3395] i bambini arrivano dopo il resto della scena: a computer carico, a tempo fisso, in parata se ne contavano zero */
  if (nm !== 'firma') await page.waitForFunction(() => { let n = 0; window.__SC[0].traverse(o => { const m = o.isSkinnedMesh && [].concat(o.material)[0]; if (m && m.name === 'Std_Skin_Head') n++; }); if (n !== window.__N47) { window.__N47 = n; window.__T47 = performance.now(); } return n >= 2 && performance.now() - window.__T47 > 2500; }, null, { timeout: 60000, polling: 250 }).catch(() => {});
  const r = await page.evaluate(v => {
    let [s, k, r, R] = window.__SC; if (v) { k = k.clone(); k.position.set(v[0], v[1], v[2]); k.lookAt(v[3], v[4], v[5]); k.fov = v[6]; k.updateProjectionMatrix(); k.updateMatrixWorld(true); R(s, k); } const G = r.getContext(), px = new Uint8Array(4), t = [], T = THREE;
    for (let i = 0; i < 25; i++) { const t0 = performance.now(); R(s, k); G.readPixels(0, 0, 1, 1, G.RGBA, G.UNSIGNED_BYTE, px); t.push(performance.now() - t0); }
    const chiamate = r.info.render.calls, visi = [], geo = new Map(); let ossa = null;
    s.traverse(o => { const m = o.isSkinnedMesh && (Array.isArray(o.material) ? o.material[0] : o.material), n = m && m.name || ''; if (n === 'Std_Skin_Head') { let vi = null; for (let z = o; z && !vi; z = z.parent) vi = z.userData && z.userData.viso2047; const fo = (() => { for (let z = o; z; z = z.parent) if (z.userData && z.userData.forma3460) return 1; return 0; })(); visi.push([fo ? 'v' + vi[0] : o.geometry.uuid, null, o.skeleton, fo ? 's' + vi[1] : null, o.geometry]); geo.set(o.geometry.uuid, o.geometry); } });
    s.traverse(o => { const m = o.isSkinnedMesh && (Array.isArray(o.material) ? o.material[0] : o.material); if (m && m.name === 'Scalp_Transparency') { const q = visi.find(z => z[1] === null && z[2].bones[0] === o.skeleton.bones[0]) || visi.find(z => z[1] === null); if (q) q[1] = q[3] || o.geometry.uuid; } });
    let forma = 0, occhi = 0; const L = [...geo.values()]; for (const A of L) for (const B of L) { const P = A.attributes.position, Q = B.attributes.position; if (A === B || P.count !== Q.count) continue; for (let i = 0; i < P.count; i++) { const d = Math.hypot(P.getX(i) - Q.getX(i), P.getY(i) - Q.getY(i), P.getZ(i) - Q.getZ(i)); forma = Math.max(forma, d); if (P.getZ(i) > 4 && Math.hypot(Math.abs(P.getX(i)) - 3.2, P.getY(i) - 143) < 1.5) occhi = Math.max(occhi, d); } }
    /* palpebre contro bulbo, con lo stesso scheletro: distanza dal centro dell'occhio in raggi */let palp = [9, 0]; s.traverse(o => { const m = o.isMesh && [].concat(o.material)[0]; if (!m || !/^Std_Eye_/.test(m.name || '') || !o.skeleton) return; const q = visi.find(z => z[2].bones[0] === o.skeleton.bones[0]); if (!q) return; const g = o.geometry; g.computeBoundingBox(); const c = g.boundingBox.getCenter(new T.Vector3()), ra = (g.boundingBox.max.x - g.boundingBox.min.x) / 2, P = q[4].attributes.position, D = []; for (let i = 0; i < P.count; i++) if (P.getZ(i) > c.z + 0.3 * ra) D.push(Math.hypot(P.getX(i) - c.x, P.getY(i) - c.y, P.getZ(i) - c.z) / ra); D.sort((a, b) => a - b); palp = [Math.min(palp[0], D[0]), Math.max(palp[1], D[20])]; });
    /* il presidente: primo piano di fronte al viso, i punti di pelle */
    let pres = null; s.traverse(o => { if (pres || !o.isBone || o.name !== 'head') return; let c = null; for (let p = o; p && !c; p = p.parent) c = p.userData && p.userData.chi240; if (c && c.ruolo === 'presidente') pres = o; }); let bruciati = null, medio = null, foto = null;
    if (pres) { const h = pres.getWorldPosition(new T.Vector3()); h.y += 0.08; const d = window.__SC[1].position.clone().sub(h); d.y = 0.12 * d.length(); d.normalize(); const q = window.__SC[1].clone(); q.position.copy(h).add(d); q.near = 0.05; q.aspect = r.domElement.width / r.domElement.height; q.fov = 16; q.updateProjectionMatrix(); q.lookAt(h); q.updateMatrixWorld(true); R(s, q);
      const W = r.domElement.width, H = r.domElement.height, w = Math.round(W * .36), a = Math.round(H * .3), P = new Uint8Array(w * a * 4); G.readPixels(Math.round((W - w) / 2), Math.round((H - a) / 2), w, a, G.RGBA, G.UNSIGNED_BYTE, P); let n = 0, br = 0; const S = [0, 0, 0]; for (let i = 0; i < P.length; i += 4) if (P[i] > 110 && P[i] >= P[i + 1] && P[i + 1] >= P[i + 2]) { n++; for (let j = 0; j < 3; j++) S[j] += P[i + j]; if (P[i] > 228 && P[i + 1] > 195) br++; }
      bruciati = br / Math.max(1, n); medio = S.map(x => Math.round(x / Math.max(1, n))); foto = r.domElement.toDataURL('image/jpeg', .9); }
    R(s, k); return { ms: +t.sort((a, c) => a - c)[12].toFixed(1), chiamate, visi: visi.map(z => [z[0], z[1]]), forma: +forma.toFixed(2), occhi: +occhi.toFixed(3), palp: palp.map(z => +z.toFixed(3)), bruciati, medio, foto: foto || r.domElement.toDataURL('image/jpeg', .9) };
  }, CAM[nm] || null);
  if (foto) fs.writeFileSync(new URL(`${nm}-${rosso ? 'rosso' : 'verde'}.jpg`, OUT), Buffer.from(r.foto.split(',')[1], 'base64')); delete r.foto; if (pe.length) no(nm + ' errore: ' + pe[0]); await ctx.close(); return r;
}
for (const nm of nomi) try {
  const V = await braccio(nm, false, 1), R = await braccio(nm, true, 1), R2 = await braccio(nm, true), V2 = await braccio(nm, false), mv = Math.min(V.ms, V2.ms), mr = Math.min(R.ms, R2.ms), p0 = ok, N = V.visi.length;
  if (nm === 'firma') { if (!(V.bruciati < 0.02 && V.medio[0] > V.medio[1] && V.medio[1] > V.medio[2] && V.medio[0] > 150)) no(`firma C bruciati ${V.bruciati} colore ${V.medio}`); if (!(R.bruciati > 0.05)) no(`firma C rosso: bruciati ${R.bruciati}`); }
  else { const u = P => new Set(P.map(String)).size, vis = new Set(V.visi.map(z => z[0])).size, gemelli = V.visi.filter((z, i) => i && String(z) === String(V.visi[i - 1])).length;
    if (!(N >= 2 && vis >= Math.min(3, N) && !gemelli)) no(`${nm} A ${N} bambini, ${vis} visi, ${gemelli} gemelli vicini`); if (u(R.visi) !== 1) no(`${nm} A rosso: ${u(R.visi)} teste diverse`); if (!(V.forma > 0.3 && V.palp[1] < 1.1 && Math.abs(V.palp[0] - R.palp[0]) < 0.03 && Math.abs(V.palp[1] - R.palp[1]) < 0.03)) no(`${nm} B forma ${V.forma} cm, palpebre ${V.palp} raggi (col giro spento ${R.palp})`); }
  if (!(mv <= Math.max(1.06 * mr, mr + 1.5))) no(`${nm} D ${mv} ms contro ${mr}`); const cv = Math.min(V.chiamate, V2.chiamate), cr = Math.max(R.chiamate, R2.chiamate); if (cv > cr + 2) no(`${nm} D chiamate ${cv} contro ${cr}`);/* in parata il pullman si muove: fra due giri uguali cambiano di qualche unita' */
  console.log(`${nm} ${ok ? 'ok' : p0 ? 'ROSSO' : '(gia\' rosso)'} · un disegno ${mv} ms contro ${mr} · chiamate ${V.chiamate} contro ${R.chiamate}` + (nm === 'firma' ? ` · viso bruciato ${(100 * V.bruciati).toFixed(1)}% contro ${(100 * R.bruciati).toFixed(1)}%, colore ${V.medio} contro ${R.medio}` : ` · ${N} bambini, ${new Set(V.visi.map(String)).size} teste diverse contro ${new Set(R.visi.map(String)).size} · forma fino a ${V.forma} cm · palpebre ${V.palp} raggi contro ${R.palp}`));
} catch (e) { no(nm + ' ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'visi-2047: VERDE' : 'visi-2047: ROSSO'); process.exit(ok ? 0 : 1);
