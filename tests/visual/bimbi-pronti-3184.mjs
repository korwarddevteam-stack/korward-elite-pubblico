#!/usr/bin/env node
/* [giro 3184 guardiano · PO-3411] All'ingresso in campo nessun bambino si vede col corpo e la testa da adulto rimpiccioliti (il corpo «pilota» che
   muove il bambino vero). MISURATO: se il modello del bambino arriva a scena gia' scoperta, per 1,3-2 s i 22 bambini erano adulti in miniatura.
   La sonda consegna il modello con 6 s di ritardo (telefono con rete lenta): la condizione e' provocata.
   VERDE: mai un pilota acceso, e alla fine 22 bambini veri accesi. ROSSO (__CPM_NO_G3184): almeno 10 piloti accesi insieme.
   MANCA: il file del modello non arriva proprio (richiesta interrotta) → restano le figure di prima, 22 accese: nessun calciatore solo.
   Uso: npm run bimbi-pronti-3184 (tre bracci, ~2 min). */
import fs from 'node:fs'; import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function braccio(nome) {
  const c = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await c.newPage(); await installCdnRoutes(p);
  let chiesto = 0; await p.route(/bimbo-lod\.glb/, async r => { chiesto++; if (nome === 'manca') return r.abort(); await sleep(6000); await r.fallback(); });
  await p.addInitScript(([s, no]) => { Object.assign(window, { __CPM_GLB: true, __CPM_PRESENT: 1, __CPM_WALKTEST74: 1, __CPM_NO_TESTE496: 1 }); if (no) window.__CPM_NO_G3184 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s));
    const T = window.__T3184 = { fot: 0, piloti: 0, accesi: 0, veri: 0 };
    const f = () => { try { if (window.__CPM_PHASE && window.__CPM_PHASE() === 'walkout' && window.__CPM_HYPER_COMPILED74 === true) { T.fot++; let pil = 0, acc = 0, veri = 0;
      for (const m of window.__CPM_HYPER_MASCOT_LIST || []) { const a = m.glb911; if (!a || !a.root || !a.root.visible) continue; acc++; if (a.rig1108) veri++; else { let k = false; a.visualRoot.traverse(o => { if (o.isMesh && o.visible) k = true; }); if (k) pil++; } }
      T.piloti = Math.max(T.piloti, pil); T.accesi = Math.max(T.accesi, acc); T.veri = Math.max(T.veri, veri); } } catch (e) {} requestAnimationFrame(f); }; requestAnimationFrame(f); }, [SAVE, nome === 'rosso']);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await sleep(1500);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1000); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
  const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null), leggi = () => p.evaluate(() => window.__T3184);
  let t0 = Date.now(); while (Date.now() - t0 < 60000 && (await ph()) !== 'walkout') { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(q => q.offsetParent).find(q => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(q.textContent || '') && !/Salta/i.test(q.textContent || '')); if (x) x.click(); }); await sleep(500); }
  t0 = Date.now(); let r; do { await sleep(400); r = await leggi(); } while (Date.now() - t0 < 70000 && (await ph()) === 'walkout' && !(r.fot > 3 && (nome === 'manca' ? r.accesi >= 22 : r.veri >= 22)));
  await c.close(); return Object.assign({ nome, chiesto }, r);
}
const R = await Promise.all(['verde', 'rosso'].map(braccio)); R.push(await braccio('manca')); await b.close(); srv.close();
const giud = r => r.chiesto > 0 && r.fot > 3;
const OK = { verde: r => r.piloti === 0 && r.veri >= 22, rosso: r => r.piloti >= 10, manca: r => r.accesi >= 22 && r.veri === 0 };
let ok = true; for (const r of R) { const v = giud(r) && OK[r.nome](r); ok = ok && v; console.log(v ? '✓' : '✗', r.nome, giud(r) ? '' : 'NON GIUDICATO', `piloti accesi ${r.piloti} · bambini veri ${r.veri} · accesi ${r.accesi} · fotogrammi ${r.fot}`); }
console.log(ok ? '✅ bimbi-pronti-3184 VERDE' : '❌ bimbi-pronti-3184 ROSSO'); process.exit(ok ? 0 : 1);
