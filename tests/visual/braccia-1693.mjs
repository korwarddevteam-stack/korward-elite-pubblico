// [giro 1693 PO-1920] DA FERMI E IN CORSA LE BRACCIA STANNO VICINE AL CORPO.
// Banco, corpi accesi, notte, gi0 (momento della scelta e due istanti dell'esito) e gi31. Si misura, su ogni corpo vivo con la
// locomozione piena (idle/jog/strafe, nessun gesto), l'apertura dell'omero dal busto nel piano frontale (angolo fra
// spalla->gomito e l'asse collo->bacino, sul lato esterno). Prima: 32-38 gradi da fermi e in corsa («pinguino»), con o senza la
// regola delle spalle. Ora la rotazione _braccia1693 (src/12) la porta a 15-20.
// Verde: mediana <= 22 gradi, nessuna mano dentro il bacino (mano a meno di 0,03 dall'asse del corpo verso l'esterno) e il
// testimone __CPM_G1693 ha lavorato. Rosso (__CPM_NO_G1693): mediana >= 28.
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const MISURA = () => { const G = 180 / Math.PI, T = THREE, out = []; const AV = window.__CPM_AV1029 && window.__CPM_AV1029(); if (!AV) return out;
  AV.forEach(a => { if (!a || !a.root || !a.root.visible || a._gName || (a._gw || 0) > 0.02) return; let wl = 0; for (const x of [a.idle, a.run, ...Object.values(a._locoActs || {})]) if (x && x.enabled) wl += x.getEffectiveWeight(); if (wl < 0.95) return;
    let sk = null; a.root.traverseVisible(x => { if (!sk && x.isSkinnedMesh && x.skeleton) sk = x.skeleton; }); if (!sk) return; const B = {}; sk.bones.forEach(x => { B[x.name] = x; });
    if (!B.pelvis || !B.neck_01 || !B.upperarm_l || !B.upperarm_r) return; a.root.updateMatrixWorld(true); const P = n => B[n].getWorldPosition(new T.Vector3());
    const pe = P('pelvis'), up = P('neck_01').sub(pe).normalize(), lat = P('upperarm_l').sub(P('upperarm_r')); lat.addScaledVector(up, -lat.dot(up)).normalize();
    for (const s of ['l', 'r']) { const sl = s === 'l' ? 1 : -1, S = P('upperarm_' + s), d = P('lowerarm_' + s).sub(S).normalize(), H = P('hand_' + s);
      out.push({ nome: (a.proc && a.proc._name) || '', ab: Math.atan2(d.dot(lat) * sl, -d.dot(up)) * G, mano: H.sub(pe).dot(lat) * sl }); } });
  return out; };
async function prova(gi, rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; });
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1693 = 1; });
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const st = () => page.evaluate(() => +window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await st(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await st()) - s0 < 1.6) await sleep(80); }
  const m = []; m.push(...await page.evaluate(MISURA).catch(() => []));
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(0); }).catch(() => {});
  const c0 = await st(); for (const dt of [1.5, 3.5]) { const t0 = Date.now(); while ((await st()) - c0 < dt && Date.now() - t0 < 120000) await sleep(100); m.push(...await page.evaluate(MISURA).catch(() => [])); }
  const g = await page.evaluate(() => window.__CPM_G1693 ? window.__CPM_G1693.n : 0).catch(() => 0); await page.close(); return { m, g };
}
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const V = { m: [], g: 0 }, R = { m: [], g: 0 };
for (const gi of [0, 31]) { const v = await prova(gi, false), r = await prova(gi, true); V.m.push(...v.m); V.g += v.g; R.m.push(...r.m); R.g += r.g; }
const mV = med(V.m.map(x => x.ab)), mR = med(R.m.map(x => x.ab)), manoV = Math.min(...V.m.map(x => x.mano));
console.log(`verde: ${V.m.length} braccia, apertura mediana ${mV.toFixed(1)} gradi, mano piu' vicina all'asse ${manoV.toFixed(2)}, testimone ${V.g}`);
console.log(`rosso: ${R.m.length} braccia, apertura mediana ${mR.toFixed(1)} gradi, testimone ${R.g}`);
const okV = V.m.length >= 12 && mV <= 22 && manoV >= 0.03 && V.g > 0, okR = R.m.length >= 12 && mR >= 28 && R.g === 0;
srv.close(); await b.close();
console.log(okV && okR ? 'braccia-1693: VERDE' : `braccia-1693: ROSSO (verde ${okV ? 'ok' : 'no'}, rosso ${okR ? 'separa' : 'non separa'})`); process.exit(okV && okR ? 0 : 1);
