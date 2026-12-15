#!/usr/bin/env node
/* [giro spalle-scene] Foto prima/dopo (sonda, non guardiano): primo piano fronte + tre quarti (__provino146) di un corpo per scena —
   un tifoso lungo la via della parata, un guardalinee in partita. «prima» = __CPM_NO_GSPALLE. Uscita: out/spalle/foto-*.png */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { SCENE, misuraScena } = await import('./spalle-scene-misura.mjs');
const { startServer, launchBrowser } = await import('./lib/harness.mjs');
const SCELTA = { gala: 's=>{let r=null;s.traverse(o=>{if(!r&&o.isSkinnedMesh&&/^f011/.test(o.name))r=o;});while(r&&r.parent&&!r.parent.isScene&&r.name!=="RootNode")r=r.parent;return r;}',
  ingresso: 's=>{const L=(window.__CPM_HYPER_MASCOT_LIST||[]).filter(m=>m.glb911&&m.glb911.root&&m.glb911.root.visible);return L.length?(L[0].glb911.visualRoot||L[0].glb911.root):null;}',
  parata: 's=>{let r=null;s.traverse(o=>{if(!r&&o.userData&&o.userData.tifoso705)r=o;});return r;}',
  partita: 's=>{let r=null;s.traverse(o=>{if(!r&&o.isBone&&o.name==="thigh_l"){const p=o.getWorldPosition(new THREE.Vector3());if(Math.abs(p.z)>30)r=o;}});return r;}' };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); fs.mkdirSync('out/spalle', { recursive: true });
for (const S of SCENE.filter(s => s[0] in SCELTA && (!process.env.CPM_SOLO || process.env.CPM_SOLO.split(',').includes(s[0])))) for (const [tag, w] of [['prima', { __CPM_NO_GSPALLE: 1, __CPM_NO_GSPALLE2: 1 }], ['dopo', {}]]) {
  await misuraScena(b, port, S, { w, scatta: async page => {
    const u = await page.evaluate(src => { const f = (0, eval)(src); let best = null, tb = -1; for (const [s, t] of window.__SC_SPALLE || []) if (t > tb) { tb = t; best = s; }
      let r = best && f(best); if (!r) return null; if (r.isBone) { while (r.parent && !r.parent.isScene && !(r.parent.userData && r.parent.userData.tifoso705)) { r = r.parent; let sk = false; r.traverse(o => { if (o.isSkinnedMesh) sk = true; }); if (sk) break; } }
      /* gli altri corpi coprono il primo piano (i bambini sono bassi, fra i giocatori nel tunnel): si nascondono solo per la foto */
      const nasc = []; if (best) best.traverse(o => { if (o.isSkinnedMesh && o.visible) { let dentro = false; for (let p = o; p; p = p.parent) if (p === r) dentro = true; if (!dentro) { o.visible = false; nasc.push(o); } } });
      const u = window.__provino146(r, 300, 420); nasc.forEach(o => { o.visible = true; }); return u; }, SCELTA[S[0]]);
    if (u) u.slice(0, 2).forEach((d, i) => fs.writeFileSync(`out/spalle/foto-${S[0]}-${tag}-${i}.png`, Buffer.from(d.split(',')[1], 'base64')));
    console.log(S[0], tag, u ? 'ok' : 'nessun corpo'); } });
}
await b.close(); srv.close();
