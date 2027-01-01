// [giro 1691 PO-1918] IL PALLONE IN VOLO NON LASCIA UN QUADRATINO NERO SUL PRATO.
// Banco, corpi accesi, notte, vista da telefono (mappa delle ombre a 512). [giro 3825 PO-4052] La prima stesura cercava la macchia piu' scura vicino al
// pallone, contando i fotogrammi in tempo vero: sulle macchine lente ne vedeva uno o due e scambiava per il quadratino l'ombra di un giocatore (verde
// 0,27). Ora lo STESSO fotogramma si disegna due volte, com'e' nel gioco e col pallone che non proietta, e si contano i punti che cambiano: tutto il
// resto della scena si cancella da solo. Punizione e cross, a passo fisso, solo col pallone in volo (quota >= 0,4).
// Verde: il pallone non proietta (__CPM_G1691.ombra false) e nessun punto cambia. Rosso (__CPM_NO_G1691): almeno 4 punti piu' scuri di un quarto in
// almeno due fotogrammi. Meno di 3 fotogrammi in volo = non giudicato = rosso.
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const GI = +(process.env.CPM_GI || 51), AZ = +(process.env.CPM_AZ || 0);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); await page.clock.install();
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; });
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1691 = 1; });
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const st = () => page.evaluate(() => +window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), GI).catch(() => {});
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {}); await sleep(400);
  for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
  await page.clock.runFor(1000);
  for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] si sceglie solo a scena pronta */
  await page.evaluate(a => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(a); }, AZ).catch(() => {});
  const R = [];
  for (let k = 0; k < 110 && R.length < 10; k++) { await page.clock.runFor(50);
    const p = await page.evaluate(() => { const B = window.__CPM_BALL(), x = B.x - 50, z = (B.y - 50) * 0.68; let S = window.__CPM_AV1029().find(w => w && w.root).root; while (S.parent) S = S.parent;
      let P = null; S.traverse(o => { if (!P && o.isMesh && o.parent === S && o.geometry && /Sphere|Buffer/.test(o.geometry.type) && Math.hypot(o.position.x - x, o.position.z - z) < 0.05 && o.position.y > 0.1) { o.geometry.computeBoundingSphere(); if (o.geometry.boundingSphere.radius < 0.6) P = o; } });
      if (!P) return { no: 1 }; const h = P.position.y; if (h < 0.4) return { h };
      const c = [...document.querySelectorAll('canvas')].map(q => { try { return q.getContext('webgl2') || q.getContext('webgl'); } catch (e) { return null; } }).find(Boolean); if (!c) return { no: 2 };
      const foto = om => { const v = P.castShadow; P.castShadow = om; window.__CPM_PALLA1691(); P.castShadow = v; const W = c.drawingBufferWidth, H = c.drawingBufferHeight, a = new Uint8Array(W * H * 4); c.readPixels(0, 0, W, H, c.RGBA, c.UNSIGNED_BYTE, a); return a; };
      const q = window.__CPM_PALLA1691(); if (!q || !q.dentro) return { h, fuori: 1 };
      const a = foto(P.castShadow), b = foto(false); let n = 0; for (let i = 0; i < a.length; i += 4) { const u = a[i] + a[i + 1] + a[i + 2], w = b[i] + b[i + 1] + b[i + 2]; if (w > 60 && u < w * 0.75) n++; }
      return { h, n }; }).catch(e => ({ err: String(e.message).slice(0, 90) }));
    if (process.env.CPM_DBG) console.log(rosso ? 'R' : 'V', k, JSON.stringify(p));
    if (p && p.n != null) R.push(p.n); }
  const g = await page.evaluate(() => window.__CPM_G1691 || null).catch(() => null); await page.close();
  return { n: R.length, visti: R.filter(q => q >= 4).length, max: Math.max(0, ...R), g, tutti: R.join(' ') };
}
const V = await braccio(false), Rr = await braccio(true);
const okV = V.n >= 3 && V.g && V.g.ombra === false && V.max === 0, okR = Rr.n >= 3 && Rr.g && Rr.g.ombra === true && Rr.visti >= 2;
console.log(`verde: il pallone proietta ${V.g && V.g.ombra} · fotogrammi in volo ${V.n} · punti che cambiano [${V.tutti}] -> ${okV ? 'OK' : 'ROSSO'}`);
console.log(`rosso: il pallone proietta ${Rr.g && Rr.g.ombra} · fotogrammi in volo ${Rr.n} · punti che cambiano [${Rr.tutti}] -> ${okR ? 'OK' : 'NON SEPARA'}`);
srv.close(); await b.close();
console.log(okV && okR ? 'ombra-1691: VERDE' : 'ombra-1691: ROSSO'); process.exit(okV && okR ? 0 : 1);
