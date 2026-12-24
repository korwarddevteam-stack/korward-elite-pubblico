#!/usr/bin/env node
/* [giro 1109 guardiano · PO-1339 «Le scene con i bambini devono essere credibili!»] Le 22 mascotte dell'ingresso in campo sono il bimbo
   vero (modello RenderHub leggero, assets/bimbo-renderhub/bimbo-lod.glb, mosso dal corpo di prima nascosto: giro 1108) e, finito
   l'ingresso, si liberano. Percorso vero, GLB accesi, 412x915, ingresso forzato come bambini-294.
   VERDE: durante l'ingresso 22 bimbi su 22 mascotte, nessun pilota visibile, scarto di posa <= 0,30, testa a 0,9-1,3 m, al massimo
   5.000 triangoli per bimbo, maglia col disegno della divisa (trama sRGB come sulle maglie dei calciatori: prima il nero usciva grigio, e la
   maglia era a tinta unita) e calzettoni; alla prima azione 3D dopo l'ingresso tutti liberati (nessun rig rimasto).
   Bracci: verde; CPM_ROSSO=1 (__CPM_NO_G1108: niente bimbi) e CPM_ROSSO=L (__CPM_NO_G1109 + __CPM_NO_G1109C + __CPM_NO_G1109D: non si liberano, colori e maglia di prima) devono uscire ROSSI.
   [giro 2150] la mano destra sta fuori dallo scarto: durante l'ingresso tiene quella del calciatore (la misura ingresso-2149).
   Misurato (in parallelo, 3 pagine): heap dopo l'ingresso 245,2 MB contro 244,3 senza bimbi (250,4 senza liberarli); triangoli
   dell'ingresso 281-284 mila in tutti e due; durata dell'ingresso uguale. Stampa anche la durata e il fotogramma piu' lungo.
   Uso: node bimbo-1109.mjs (un braccio, uscita 0 = verde) — npm run bimbo-1109 gira i tre. Manca il modello = NON GIUDICATO. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
if (!fs.existsSync(new URL('../../assets/bimbo-renderhub/bimbo-lod.glb', import.meta.url))) { console.log('✗ NON GIUDICATO: manca assets/bimbo-renderhub/bimbo-lod.glb (npm run asset-prendi)'); process.exit(1); }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ROSSO = !!process.env.CPM_ROSSO; const OUT = new URL('./out/bimbo-1109/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 }); const page = await ctx.newPage(); await installCdnRoutes(page);
await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_WALKTEST74 = 1; if (r === '1') window.__CPM_NO_G1108 = 1; if (r === 'L') { window.__CPM_NO_G1109 = 1; window.__CPM_NO_G1109C = 1; window.__CPM_NO_G1109D = 1; } localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, process.env.CPM_ROSSO || '']);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }).catch(() => {}); await sleep(2500);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
const t0 = Date.now();
await page.evaluate(() => window.__CPM_CAREER.playMatch());
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 40000 }).catch(() => {});
await page.waitForFunction(() => window.__CPM_GLB_READY, null, { timeout: 60000 }).catch(() => {});
const pronta = Date.now() - t0;
const leggi = () => page.evaluate(() => { const L = window.__CPM_HYPER_MASCOT_LIST || []; const r = [];
  for (const m of L) { const a = m.glb911; if (!a) continue; const x = a.rig1108 && typeof testimone1108 === 'function' ? testimone1108(a.rig1108, null) : { noRig: true, vis: !!(a.root && a.root.visible) };
    if (a.rig1108) { let t = 0; a.rig1108.kid.traverse(o => { if (o.isMesh && o.visible) t += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }); x.tri = t; let col = null, mp = null, leg = null; a.rig1108.kid.traverse(o => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(mm => { if (/Shirt/.test(mm.name)) { col = mm.color.getHexString(); mp = mm.map; } if (/Skin_Leg/.test(mm.name)) leg = mm.map; }); });
      const tinte = (tx) => { const S = new Set(); try { const c = tx.image, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 0; i < d.length; i += 4) S.add(((1 << 24) | (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]).toString(16).slice(1)); } catch (e) {} return S; };
      const hx = h => new THREE.Color(h).getHexString(); const K = a.kit1108 || {};
      if (mp && mp.isCanvasTexture) { const S = tinte(mp); x.divisaOk = col === 'ffffff' && S.has(hx(K.shirt)) && ((K.pattern || 'solid') === 'solid' || S.has(hx(K.c2 || '#f0f0f0'))); x.pat = K.pattern || 'solid'; }
      x.calzeOk = !!(leg && leg.isCanvasTexture && tinte(leg).has(hx(K.socks || K.shirt)));
      x.colOk = !!x.divisaOk; } r.push(x); }
  return { fase: window.__CPM_PHASE && window.__CPM_PHASE(), n1108: window.__CPM_MASCOT1108 || 0, liberi: window.__CPM_LIBERI1109 || 0, hyper: window.__CPM_HYPER_MASCOTS, tri: window.__CPM_TRI907 ? window.__CPM_TRI907() : null, r }; });
// la fila: aspetta walkout (WALKTEST forza l'ingresso)
await page.evaluate(() => { const F = window.__F1109 = { max: 0, lunghi: 0, n: 0, t0: performance.now(), fine: null }; let last = performance.now();
  const tick = () => { const now = performance.now(), d = now - last; last = now; const ph = window.__CPM_PHASE && window.__CPM_PHASE();
    if (ph === 'walkout') { F.n++; F.max = Math.max(F.max, d); if (d > 400) F.lunghi++; } else if (F.n && F.fine == null) F.fine = now - F.t0;
    requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
await page.evaluate(() => window.__CPM_FORCE_WALKOUT && window.__CPM_FORCE_WALKOUT());
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'walkout', null, { timeout: 30000 }).catch(() => {});
const foto = []; let colKo = 0, calzeKo = 0, pat = new Set(), rigMax = 0, scMax = 0, pilVis = 0, triMax = 0, testaMin = 9, testaMax = 0, mascotte = 0;
for (let k = 0; k < 8; k++) { await sleep(k ? 4000 : 1500); const s = await leggi(); foto.push(s); await page.screenshot({ path: new URL(`${process.env.CPM_ROSSO || 'verde'}-${k}.png`, OUT).pathname, type: 'png' });
  const ok = s.r.filter(x => x.scarto != null); if (s.fase === 'walkout' && ok.length) { rigMax = Math.max(rigMax, ok.length); mascotte = Math.max(mascotte, s.r.length);
    for (const x of ok) { scMax = Math.max(scMax, x.scarto2150); pilVis += x.pilotaVisibile; triMax = Math.max(triMax, x.tri || 0); if (!x.colOk) colKo++; if (!x.calzeOk) calzeKo++; pat.add(x.pat); testaMin = Math.min(testaMin, x.testa); testaMax = Math.max(testaMax, x.testa); } } console.log(k, s.fase, 'n1108', s.n1108, 'liberi', s.liberi, 'rig', ok.length, '/', s.r.length, 'scartoMax', ok.length ? Math.max(...ok.map(x => x.scarto2150)) : '-', 'testa', ok.slice(0, 3).map(x => x.testa), 'pilotaVis', ok.reduce((a, x) => a + x.pilotaVisibile, 0), 'tri', s.tri); }
await page.waitForFunction(() => window.__CPM_PHASE && /^hl_/.test(window.__CPM_PHASE()), null, { timeout: 90000 }).catch(() => {}); await sleep(3000);
console.log('dopo ingresso', JSON.stringify(await page.evaluate(() => ({ fase: window.__CPM_PHASE(), liberi: window.__CPM_LIBERI1109 || 0, rig: (window.__CPM_HYPER_MASCOT_LIST || []).filter(m => m.glb911 && m.glb911.rig1108).length }))));
const cdp = await ctx.newCDPSession(page); await cdp.send('HeapProfiler.collectGarbage'); const h = await page.evaluate(() => performance.memory ? performance.memory.usedJSHeapSize / 1048576 : 0);
console.log('walkout', JSON.stringify(await page.evaluate(() => window.__F1109)));
console.log('pronta ms', pronta, 'heap MB', h.toFixed(1));
const D = await page.evaluate(() => ({ liberi: window.__CPM_LIBERI1109 || 0, rig: (window.__CPM_HYPER_MASCOT_LIST || []).filter(m => m.glb911 && m.glb911.rig1108).length, fase: window.__CPM_PHASE() }));
await b.close(); srv.close();
const prove = { A_22_bimbi: rigMax >= 22 && rigMax === mascotte, B_piloti_nascosti: rigMax > 0 && pilVis === 0, C_posa: rigMax > 0 && scMax <= 0.30, D_testa: rigMax > 0 && testaMin >= 0.9 && testaMax <= 1.3, E_leggero: rigMax > 0 && triMax <= 5000, F_liberati: /^hl_/.test(D.fase) && D.liberi >= 22 && D.rig === 0, G_divisa_e_calze: rigMax > 0 && colKo === 0 && calzeKo === 0 };
console.log(JSON.stringify({ braccio: process.env.CPM_ROSSO || 'verde', rigMax, mascotte, scMax, pilVis, triMax, colKo, calzeKo, pat: [...pat], testaMin, testaMax, ...D }));
for (const [k, v] of Object.entries(prove)) console.log(v ? '✓' : '✗', k);
const verde = Object.values(prove).every(Boolean);
console.log(verde ? '✅ bimbo-1109 VERDE' : '❌ bimbo-1109 ROSSO'); process.exit(verde ? 0 : 1);
