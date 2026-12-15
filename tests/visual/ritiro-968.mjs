#!/usr/bin/env node
/* [giro 968 · PO-933 «volti dei tifosi del ritiro tutti uguali (solo capelli e tuta cambiano)»]
   GUARDIANO ritiro-968 — `npm run ritiro-968`. Apre il ritiro coi corpi accesi, forza la scena dei tifosi alla prima pagina
   (__CPM_R518_FORZA, solo banco), aspetta che le teste dei tifosi siano cotte e legge il testimone __CPM_R518.g968:
     V  volti: i tifosi portano almeno 5 volti diversi (testa cotta 470 da una figurina; il pacchetto ne usa 6);
     C  cotte: almeno 12 tifosi con la testa pronta (tetto di attesa 300 s: sul banco una testa cuoce in ~5 s);
     N  vicini: due tifosi consecutivi lungo la transenna non hanno lo stesso volto;
     M  memoria: MB delle trame raggiungibili dalla scena al massimo +10 rispetto al rosso (sei volti da 512 = 8 MB: una trama per volto, non per corpo);
     E  zero errori di pagina.
   ROSSO (__CPM_NO_G968 = giro 701, volto di base del corpo): deve cadere su V. «Non giudicato» = rosso.
   Uso: node ritiro-968.mjs · CPM_SOLO=verde|rosso · CPM_FOTO=<prefisso> scrive /tmp/<prefisso>-<braccio>-{quadro,vicino}.png */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { percorri } from './misura-518.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const SOLO = (process.env.CPM_SOLO || 'verde,rosso').split(',');
const FOTO = process.env.CPM_FOTO || null;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function braccio(nome, init) {
  let M = null;
  const R = await percorri(b, port, [412, 838], { ...init, __CPM_R518_FORZA: ['tifosi'] }, async (page, pg, k) => {
    if (M || k > 0) return;
    const scena = await page.evaluate(() => { const D = window.__CPM_R481_DBG; return D && D.S && D.S.sc && D.S.sc.id; });
    if (scena !== 'tifosi') return;
    /* le teste vanno in coda (una figurina alla volta): si aspetta che le cotte smettano di crescere, tetto 90 s */
    /* sul banco (scheda grafica software) una testa cuoce in ~5 s e prima vengono i 12 della squadra: tetto 300 s. Il rosso non cuoce mai */
    /* entrambi i bracci aspettano anche le teste della squadra: la memoria si confronta a cotture finite */
    for (let t = 0; t < 150; t++) { const g = await page.evaluate(() => { const r = window.__CPM_R518, D = window.__CPM_R481_DBG;
        const sq = D.uomini.filter(u => u.av.userData.testa470), sqp = sq.filter(u => u.av.userData.testa470.pronta).length;
        return r && r.g968 ? { c: r.g968.cotte, v: r.g968.volti, sq: sq.length, sqp } : null; });
      if (!g) break; if (g.sqp >= g.sq && (g.v === 0 || g.c >= 20)) break; await sleep(2000); }
    M = await page.evaluate(() => { const D = window.__CPM_R481_DBG, r = window.__CPM_R518 || {}; const mi = D.renderer && D.renderer.info && D.renderer.info.memory;
      /* MB delle trame raggiungibili dalla scena (una volta ciascuna, larghezza x altezza x 4, +1/3 se ha i mipmap): la memoria della scheda grafica */
      const vis = new Set(); let mb = 0; D.scene.traverse(o => { if (!o.material) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(mt => { if (!mt) return;
        for (const k in mt) { const t = mt[k]; if (!t || !t.isTexture || vis.has(t)) continue; vis.add(t); const im = t.image; const w = im && (im.width || im.videoWidth), h = im && (im.height || im.videoHeight);
          if (w && h) mb += w * h * 4 * (t.generateMipmaps !== false ? 4 / 3 : 1) / 1048576; } }); });
      return { g968: r.g968 || null, g701: r.g701 || null, mbScena: +mb.toFixed(1), trameScena: vis.size, trame: mi ? mi.textures : null, geo: mi ? mi.geometries : null, heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null }; });
    if (FOTO) {
      await page.evaluate(() => { const D = window.__CPM_R481_DBG; D.S.sc.cam = { pos: [-20.5, 1.7, 21.5], look: [-27.5, 1.0, 16.5] }; D.S.sc.snap = true; });
      await sleep(2500); await page.screenshot({ path: `/tmp/${FOTO}-${nome}-quadro.png`, clip: { x: 0, y: 140, width: 412, height: 330 } }).catch(() => {});
      /* primo piano: davanti ai primi quattro tifosi in piedi alla transenna (guardano verso +x) */
      await page.evaluate(() => { const D = window.__CPM_R481_DBG; const f = D.S.tif701.filter(u => !u.sed).slice(0, 4); if (!f.length) return;
        const c = f.reduce((a, u) => [a[0] + u.av.position.x / f.length, a[1] + u.av.position.z / f.length], [0, 0]);
        D.S.sc.cam = { pos: [c[0] + 3.4, 1.7, c[1] + 0.4], look: [c[0], 1.5, c[1]] }; D.S.sc.snap = true; });
      await sleep(2500); await page.screenshot({ path: `/tmp/${FOTO}-${nome}-vicino.png`, clip: { x: 0, y: 140, width: 412, height: 330 } }).catch(() => {});
    }
  }, 2600);
  const I = []; const add = m => I.push(m);
  if (!M) add('scena tifosi: non giudicata — mai raggiunta');
  else if (!M.g968) add('V: non giudicato — testimone g968 assente');
  else { const g = M.g968; if (!(g.volti >= 5)) add(`V volti diversi ${g.volti}`); if (!(g.cotte >= 12)) add(`C teste cotte ${g.cotte}`); if (g.vicini > 0) add(`N ${g.vicini} coppie di vicini con lo stesso volto`); }
  if (R.err && R.err.length) add(`E errori di pagina: ${R.err.slice(0, 3).join(' | ')}`);
  console.log(`\n== ${nome.toUpperCase()}  ${JSON.stringify(M)}`); console.log(`  difetti (${I.length}):`); I.forEach(x => console.log('   - ' + x));
  return { I, M };
}
let ok = true, V = null, Rr = null;
if (SOLO.includes('verde')) { V = await braccio('verde', {}); if (V.I.length) ok = false; }
if (SOLO.includes('rosso')) { Rr = await braccio('rosso', { __CPM_NO_G968: true });
  const cade = Rr.I.some(m => /^V volti/.test(m)); console.log(`\nROSSO: cade su V ${cade}`); if (!cade) { ok = false; console.log('  il guardiano NON vede il difetto del giro 701'); } }
if (V && Rr && V.M && Rr.M) { const d = +(V.M.mbScena - Rr.M.mbScena).toFixed(1);
  console.log(`\nMEMORIA: trame della scena ${Rr.M.trameScena} → ${V.M.trameScena} · ${Rr.M.mbScena} → ${V.M.mbScena} MB (${d >= 0 ? '+' : ''}${d}) · renderer.info ${Rr.M.trame} → ${V.M.trame} · heap ${Rr.M.heap} → ${V.M.heap} MB`);
  if (d > 10) { ok = false; console.log(`  M: la scena pesa ${d} MB di trame in piu' (tetto +10: sei volti da 512 sono 8 MB)`); } }
await b.close(); srv.close();
console.log(ok ? '\n✅ ritiro-968 VERDE' : '\n❌ ritiro-968 ROSSO'); process.exit(ok ? 0 : 1);
