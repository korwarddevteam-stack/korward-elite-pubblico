#!/usr/bin/env node
/* SONDA del giro 1047 (non e' un guardiano): caccia alle pose rare. Ritiro al tramonto; ripete passate da 6 primi piani e, quando un volto
   supera SOGLIA % di pixel scuri nelle guance, rifotografa SUBITO (stessa posa, a meno di un secondo) con le prove: fronte (normali della
   chioma cotta tutte in avanti nel viso) · occhi0 (mesh del corpo senza trama nascoste) · sole0 · foto0. Stampa le percentuali per prova. */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, vaiAllaFoto } from './misura-489.mjs';
import { passata, attendiTeste } from './misura-532.mjs';
import { guance } from './sonda-627.mjs';
import fs from 'node:fs';
const OUT = process.env.OUT || '/tmp/g1047/b'; fs.mkdirSync(OUT, { recursive: true }); const SOGLIA = +(process.env.SOGLIA || 1.5), GIRI = +(process.env.GIRI || 10);
const PROVE = ['on', ...(process.env.PROVE || 'fronte,occhi0,sole0,foto0').split(','), 'on'];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const w = { __CPM_GLB: true, __CPM_TOD: 'dusk' }; for (const f of (process.env.FLAG || '').split(',').filter(Boolean)) w[f] = 1;
const { ctx, page } = await apriRitiro(b, port, w); await attendiPronta(page);
await page.waitForFunction(() => { const D = window.__CPM_R481_DBG; return D && D.uomini.length && D.uomini.every(u => { const h = u.av.userData.cpmNativeHair; return h && h.applied; }); }, null, { timeout: 60000 }).catch(() => {});
await vaiAllaFoto(page); await sleep(3000); await attendiTeste(page);
const prova = (k) => page.evaluate((k) => { const D = window.__CPM_R481_DBG, S = TESTE470;
  D.scene.traverse(o => { if (o.isDirectionalLight) { if (o.userData.i1047 == null) o.userData.i1047 = o.intensity; o.intensity = o.userData.i1047; const c = o.color.getHexString(); if (k === 'sole0' && c === 'ffb478') o.intensity = 0; if (k === 'foto0' && c === 'ffd2a8') o.intensity = 0; } });
  D.uomini.forEach(u => u.av.traverse(m => { if (!m.isMesh) return; if (m.userData.vis1047 == null) m.userData.vis1047 = m.visible; m.visible = m.userData.vis1047;
    const mats = Array.isArray(m.material) ? m.material : [m.material]; if (k === 'occhi0' && !m.userData.chioma470 && mats.every(x => !x.map)) m.visible = false; if (k === 'altri0' && !m.userData.chioma470) m.visible = false; if (k.startsWith('solo:') && !m.userData.chioma470 && m.name !== k.slice(5)) m.visible = false; if (k.startsWith('via:') && m.name === k.slice(4)) m.visible = false;
    if (!m.userData.chioma470) return; const A = m.geometry.attributes.normal; if (!m.userData.n1047) m.userData.n1047 = A.array.slice(); A.array.set(m.userData.n1047);
    if (k === 'fronte') { const P = m.geometry.attributes.position.array, N = A.array; for (let i = 0; i < P.length / 3; i++) { const y = P[i*3+1], z = P[i*3+2]; if (y > 1.45 && z > -0.06) { N[i*3] = 0; N[i*3+1] = 0; N[i*3+2] = 1; } } }
    A.needsUpdate = true; })); }, k);
for (let g = 0; g < GIRI; g++) { if (!(process.env.NOPROVA && g === 0)) await prova('on'); const r = await passata(page, 'ritiro', 6); if (!r.foto) continue;
  const v = r.foto.map(f => { const m = guance(f.resa, f.ritratto, 12); return m ? m.guance : null; }); console.log('giro', g, 'on', JSON.stringify(v));
  const cattivi = v.map((x, i) => x != null && x > SOGLIA ? i : -1).filter(i => i >= 0); if (g === 0) r.foto.forEach((f, i) => fs.writeFileSync(`${OUT}/tutti-g0-${i}-resa.png`, Buffer.from(f.resa.split(',')[1], 'base64')));
  if (cattivi.length) { await page.evaluate(() => { const M = THREE.AnimationMixer.prototype; if (!M._o1047) { M._o1047 = M.update; M.update = function (dt) { return window.__F1047 ? this : M._o1047.call(this, dt); }; } window.__F1047 = 1; }); r.foto.forEach((f, i) => { if (cattivi.includes(i)) for (const t of ['resa', 'ritratto']) fs.writeFileSync(`${OUT}/g${g}-on-${i}-${t}.png`, Buffer.from(f[t].split(',')[1], 'base64')); });
    for (const p of PROVE) { await prova(p); const q = await passata(page, 'ritiro', 6); if (!q.foto) continue;
      const vv = q.foto.map(f => { const m = guance(f.resa, f.ritratto, 12); return m ? m.guance : null; }); console.log('   ', p, JSON.stringify(vv));
      q.foto.forEach((f, i) => { if (cattivi.includes(i)) for (const t of ['resa', 'ritratto']) fs.writeFileSync(`${OUT}/g${g}-${p}-${i}-${t}.png`, Buffer.from(f[t].split(',')[1], 'base64')); }); } }
  await sleep(1500); }
await ctx.close(); await b.close(); srv.close();
