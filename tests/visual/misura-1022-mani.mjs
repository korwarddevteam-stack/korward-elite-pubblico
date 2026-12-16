#!/usr/bin/env node
/* [giro 1022 PO-1211] SONDA «mani e dita negli highlights» (richiesta PO 16/12: «occhio alle mani, al numero di dita»).
   Corpi accesi, teatro e costruzione accesi. Forza scene di tipi diversi; in tre momenti chiama __CPM_MANI1022 sull'eroe e su
   qualche corpo vicino: angoli delle tre falangi di ogni dito, lunghezza, scala; primo piano delle mani in out/mani-1022/.
   Uso: node misura-1022-mani.mjs (CPM_TIPI=shot,cross,header,tackle · CPM_FLAG · CPM_TAG · CPM_FOTO=0 per non salvare). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const TIPI = (process.env.CPM_TIPI || 'shot,cross,header,tackle').split(','); const TAG = process.env.CPM_TAG || 'verde'; const FOTO = process.env.CPM_FOTO !== '0';
const OUT = 'out/mani-1022'; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; (f || '').split(',').forEach(k => { if (k) window[k] = 1; }); }, process.env.CPM_FLAG || '');
await openMatch(page, port);
await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {});
await sleep(600);
const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
const attendi = async (ds) => { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < ds) await sleep(80); };
const righe = []; const guanti = []; let nImg = 0;
for (const T of TIPI) {
  const g = await page.evaluate((T) => { const c = SITUATIONS.map((s, gi) => ({ gi, k: (s.actions || []).findIndex(a => { try { return (deriveHL(s, a) || {}).type === T; } catch (e) { return false; } }) })).filter(c => c.k >= 0); return c[Math.floor(c.length / 3)] || null; }, T);
  if (!g) { console.log('  ' + T + ': nessuna scena'); continue; }
  await page.evaluate(gi => window.__CPM_FORCE_SIT(gi, true), g.gi).catch(() => {});
  for (const [fase, ds, prima] of [['lettura', 0.8, null], ['gesto', 0.7, 'risolvi'], ['coda', 1.8, null]]) {
    if (prima) await page.evaluate(k => window.__CPM_RESOLVE(k), g.k).catch(() => {});
    await attendi(ds);
    const chi = (process.env.CPM_CHI || '0').split(',').map(x => x === 'gk' ? 'gk' : +x);
    for (const c of chi) {
      const m = await page.evaluate(([c, d]) => window.__CPM_MANI1022 && window.__CPM_MANI1022(c, d), [c, FOTO ? 0.45 : 0]).catch(e => ({ err: String(e) }));
      if (m && !m.err && fase === 'lettura' && (m.guanti || []).length) { console.log('  guanti: ' + JSON.stringify(m.guanti)); guanti.push(...m.guanti); } if (!m || m.err) { console.log('  ' + T + ' ' + fase + ': ' + JSON.stringify(m)); continue; }
      for (const s of Object.keys(m.mani)) {
        const M = m.mani[s]; const dita = Object.entries(M.dita); const mancanti = dita.filter(([, v]) => !v).map(([k]) => k);
        const angs = dita.filter(([, v]) => v).map(([k, v]) => k + ':' + v.ang.join('/') + ' L' + v.len + ' s' + Math.min(...v.sc));
        const maxA = Math.max(...dita.filter(([, v]) => v).flatMap(([, v]) => v.ang)); const minS = Math.min(...dita.filter(([, v]) => v).flatMap(([, v]) => v.sc));
        righe.push({ T, fase, s, n: dita.length - mancanti.length, mancanti, maxA, minS });
        console.log(`  ${T} gi${g.gi} ${fase} mano ${s}: dita ${dita.length - mancanti.length}/5 · max ${maxA}° · scala min ${minS} · ${angs.join(' · ')}`);
        if (M.img) { fs.writeFileSync(`${OUT}/${TAG}-${T}-${fase}-${c}-${s}.jpg`, Buffer.from(M.img.split(',')[1], 'base64')); nImg++; }
      }
    }
  }
}
fs.writeFileSync(`${OUT}/${TAG}.json`, JSON.stringify({ righe, guanti }, null, 1));
console.log(`MANI-1022 ${TAG}: ${righe.length} mani misurate · ${nImg} primi piani in ${OUT}`);
await page.close().catch(() => {}); await b.close(); srv.close();
