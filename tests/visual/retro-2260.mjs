#!/usr/bin/env node
/* [giro 2260 · PO-2487] GUARDIANO: IL MURO DIETRO LA TRIBUNA NON ESCE FRA I POSTI. Si costruiscono tutti i modelli di stadio, a tre capienze, senza partita; per ogni
   tribuna si confronta il profilo del blocco posteriore (`retro2260`) col piano di ogni gradinata alla stessa profondita'.
   VERDE: il blocco non supera mai il piano dei posti. ROSSO (CPM_ROSSO=1, __CPM_NO_G2260): esce, deve uscire 1. Uso: npm run retro-2260 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), no = process.env.CPM_ROSSO === '1', page = await b.newPage({ viewport: { width: 412, height: 915 } }), errs = [];
await installCdnRoutes(page); page.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); await page.addInitScript(no => { if (no) window.__CPM_NO_G2260 = 1; }, no);
await page.goto(`http://127.0.0.1:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => { try { return typeof buildStadium === 'function' && !!window.THREE; } catch (e) { return false; } }, null, { timeout: 60000 });
const r = await page.evaluate(() => { const out = [], base = stadiumConfigFor(CLUBS[0], {});
  for (const [id, t] of Object.entries(STADIUM_TEMPLATES)) for (const [cap, pc] of [[9000, false], [25000, false], [60000, true]]) { const s = new THREE.Scene(); let e = '';
    try { const tpl = { ...base, ...t, template: id, kind: t.kind || null, megaCurva: !!t.megaCurva, asym: !!t.asym, capacity: cap }; buildStadium(s, '#aa2233', '#2244aa', { prestige: 75, style: 0, capacity: cap, isDesktop: pc, tpl }); } catch (x) { e = String(x.message).slice(0, 120); }
    let n = 0, su = -99; const hh = []; s.traverse(o => { if (o.name !== 'retro2260') return; n++; hh.push(+o.geometry.parameters.height.toFixed(1)); const P = o.geometry.attributes.position, V = []; for (let i = 0; i < P.count; i++) V.push([P.getY(i) + o.position.y, P.getZ(i) + o.position.z]);
      const alto = Math.max(...V.map(v => v[0])), zt = Math.min(...V.filter(v => v[0] > alto - .01).map(v => v[1])), zb = Math.min(...V.map(v => v[1])), dietro = Math.max(...V.map(v => v[1]));
      const prof = []; for (let k = 0; k <= 40; k++) { prof.push([alto * k / 40, zb + (zt - zb) * k / 40]); prof.push([alto, zt + (dietro - zt) * k / 40]); }
      for (const g of o.parent.children) if (g.userData.tier127) { const L = g.geometry.parameters.height / 2, a = g.rotation.x, z0 = g.position.z - L * Math.sin(a), z1 = g.position.z + L * Math.sin(a); for (const [y, z] of prof) if (z >= z0 && z <= z1) su = Math.max(su, y - (g.position.y + (z - g.position.z) / Math.tan(a))); } });
    out.push({ id, cap, n, su: +su.toFixed(2), hh, e }); } return out; });
await b.close(); srv.close(); const guai = errs.slice(0, 1), alt = new Set(r.flatMap(x => x.hh)); if (alt.size < 20) guai.push('altezze delle tribune tutte simili: ' + alt.size + ', i modelli non sono stati applicati');
for (const x of r) { if (x.e || !x.n || x.su < -90) guai.push(`${x.id} ${x.cap}: non giudicato ${x.e}`); else if (x.su > 0) guai.push(`${x.id} ${x.cap}: il blocco esce di ${x.su} u sopra i posti`); }
console.log(`${r.length} stadi, ${r.reduce((a, x) => a + x.n, 0)} tribune di ${alt.size} altezze, sporgenza massima ${Math.max(...r.map(x => x.su))} u`); if (guai.length) { console.log('ROSSO:\n - ' + guai.slice(0, 50).join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
