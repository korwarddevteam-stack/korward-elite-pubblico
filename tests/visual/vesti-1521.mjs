/* [giro 1521 · PO-1748] I CORPI DELLE SCENE 3D FUORI PARTITA A PEZZI, A IMMAGINE IDENTICA.
   Per ogni scena (autografi, parata) due bracci sulla stessa macchina, processore x4, 412x816, corpi accesi, notte:
   verde (gioco) e rosso (__CPM_NO_G1521 = tutti i corpi in un colpo, come prima).
   Giudica: (1) il pezzo di vestito piu' lungo del verde <= 0,6 x il fermo piu' lungo (buco fra due fotogrammi) del rosso;
            (2) il verde e' passato davvero a pezzi (testimone __CPM_W1521: piu' di un pezzo);
            (3) a scena pronta le trame dei VESTITI dei corpi (materiali Hyper... e Material.001) sono le STESSE nei due bracci (impronta dei pixel di ogni trama, come multinsieme)
                e i corpi sono gli stessi (quanti, con che nome di maglia).
   parata-pezzi-3918 (giro 3918) = CPM_FLAG=__CPM_NO_G3918 CPM_PEZZO=parata-squadra: il rosso veste in un colpo solo la squadra sul tetto; il pezzo e i fermi si leggono solo per quel lavoro.
   CPM_PROVA_ROSSO=1: anche il «verde» col rosso acceso, il guardiano deve uscire rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const src = fs.readFileSync(new URL('./scene-sito-1202.mjs', import.meta.url), 'utf8');
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const SCENE = eval('(' + src.slice(src.indexOf('const SCENE = {') + 14, src.indexOf('};', src.indexOf('const SCENE = {')) + 1) + ')');
const NOMI = (process.env.CPM_SCENE || 'autografi,parata').split(','), CPU = +(process.env.CPU || 4), OSS = +(process.env.OSS || 24);
const FLAG = process.env.CPM_FLAG || '__CPM_NO_G1521', PEZZO = process.env.CPM_PEZZO || null;
const ROSSO = !!process.env.CPM_PROVA_ROSSO, TETTO = +(process.env.CPM_TETTO || 0.6);/* vesti-1522 (ritiro, firma): 0,75, perche' li' dopo i vestiti resta la cottura dei volti (1,2-1,7 s) che questo giro non tocca */
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(nome, rosso) {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 816 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
  await page.addInitScript(([r, F]) => { window.__CPM_PRESENT = 1; window.__CPM_GLB = true; window.__CPM_TOD = 'night'; window.__CPM_T196ON = 1; if (r) window[F] = 1;
    window.__LT = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__LT.push([e.startTime, e.duration]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    window.__GAP = []; let ul = 0; const g = n => { if (ul && n - ul > 50) window.__GAP.push([ul, n - ul]); ul = n; requestAnimationFrame(g); }; requestAnimationFrame(g); const p = () => { if (window.__CPM_PARATA && window.__CPM_PARATA.glb && window.__CPM_PARATA.cg23) window.__PR = performance.now(); else requestAnimationFrame(p); }; requestAnimationFrame(p); }, [rosso, FLAG]);
  const cdp = await ctx.newCDPSession(page);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  if (process.env.CPM_PROFILO) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 2000 }); await cdp.send('Profiler.start'); }
  const t0 = await page.evaluate(([comp, props]) => { const C = window[comp]; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene) window.__SC1521 = s; return Or(s, c); }; return rr; };
    N.prototype = Orig.prototype; THREE.WebGLRenderer = N; document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); const t = performance.now(); window.__GAP = [];
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return t; }, [comp, props]);
  if (process.env.CPM_TEMPI) {/* solo i tempi, un minuto: squadra pronta e compiti lunghi fino a li' */ await page.waitForFunction(() => { if (!window.__PR || _veloAttivo1029()) { window.__VL = 0; return false; } if (!window.__VL) window.__VL = performance.now(); return performance.now() - window.__VL > 1500; }, null, { timeout: 120000, polling: 50 }); await sleep(1500);
    const q = await page.evaluate(t0 => ({ pronta: Math.round(window.__PR - t0), scoperta: Math.round(window.__VL - t0), lunghi: window.__LT.filter(x => x[0] >= t0 && x[0] < window.__VL).map(x => Math.round(x[1])).sort((a, b) => b - a).slice(0, 6), w: window.__CPM_W1521 }), t0); if (process.env.CPM_PROFILO) fs.writeFileSync(process.env.CPM_PROFILO + (rosso ? '-r' : '-v') + '.json', JSON.stringify((await cdp.send('Profiler.stop')).profile)); console.log(rosso ? 'rosso' : 'verde', JSON.stringify(q)); if (err.length) console.log('ERRORI', err.length, err[0]); await ctx.close(); return { impronta: '', corpi: 0, trame: 0, err }; }
  await sleep(OSS * 1000);
  /* [giro 3073] su una macchina carica dopo 24 s i corpi stavano ancora arrivando (56 su 63) e i due bracci non si potevano confrontare: si aspetta che il numero stia fermo 20 s (tetto 90 s) */
  for (let k = 0, n0 = -1, f = 0; k < 45 && f < 10; k++) { const n = await page.evaluate(() => { let n = 0; if (window.__SC1521) window.__SC1521.traverse(o => { if (o.isSkinnedMesh) n++; }); return n; }); f = n > 0 && n === n0 ? f + 1 : 0; n0 = n; await sleep(2000); }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const r = await page.evaluate(t0 => { const G = window.__GAP.filter(x => x[0] + x[1] >= t0); const mx = Math.max(0, ...G.map(x => x[1]));
    const s = window.__SC1521; const imp = []; let corpi = 0; const cv = document.createElement('canvas'); const cx = cv.getContext('2d', { willReadFrequently: true });
    const h = im => { try { const w = im.width, hh = im.height; if (!(w > 0)) return 'x'; cv.width = w; cv.height = hh; cx.drawImage(im, 0, 0); const d = cx.getImageData(0, 0, w, hh).data; let a = 2166136261 >>> 0;
      for (let i = 0; i < d.length; i += 3) { a ^= d[i]; a = Math.imul(a, 16777619) >>> 0; } return w + 'x' + hh + ':' + a.toString(16); } catch (e) { return 'err'; } };
    const viste = new Map();
    if (s) s.traverse(o => { if (o.isSkinnedMesh) { corpi++; for (const m of [].concat(o.material)) { if (!m || !m.map || !m.map.image || !/^(Hyper|Material\.001$)/.test(m.name || '')) continue;/* solo i vestiti: le copie a 1024 dei capelli (giro 1029) dipendono da chi e' nel quadro in quel momento */ const im = m.map.image;
      if (!(im instanceof HTMLCanvasElement)) continue; { let q = o; while (q && !(q.userData && q.userData.chi240)) q = q.parent; if (q && /^autista/.test(q.userData.chi240.nome || '')) continue; }/* [giro 3073] l'autista dal giro 3017 ha la divisa a 512 (prima 1024) solo nel percorso a pezzi: scelta voluta */ if (!viste.has(im)) viste.set(im, h(im)); imp.push(viste.get(im)); } } });
    imp.sort(); return { max: Math.round(mx), lt: Math.round(Math.max(0, ...window.__LT.filter(x => x[0] >= t0).map(x => x[1]))), pr: window.__PR ? Math.round(window.__PR - t0) : null, corpi, trame: imp.length, impronta: imp.join(','), w: window.__CPM_W1521 || null }; }, t0);
  await ctx.close(); return { ...r, err };
}
let ok = true; const righe = [];
for (const nome of NOMI) {
  const v = await braccio(nome, ROSSO), rr = await braccio(nome, true);
  const pezzi = v.w && Object.entries(v.w).filter(([k]) => PEZZO ? k === PEZZO : k.startsWith(nome)).reduce((a, [, x]) => a + x.pezzi, 0) || 0;
  const pzMax = v.w && Math.max(0, ...Object.entries(v.w).filter(([k]) => PEZZO ? k === PEZZO : k.startsWith(nome)).map(([, x]) => x.mx || 0)) || null;
  /* [giro 3229] misurato (profilo della CPU, ritiro a x4): il fermo piu' lungo dell'apertura non e' piu' il vestito ma il primo disegno, che manda le trame alla scheda grafica
     (texImage2D 1,8 s su 3,4), uguale nei due bracci. Si giudica quello che il giro 1521 fa: il pezzo di vestito piu' lungo contro il fermo in un colpo solo. Il fermo dell'apertura resta stampato */
  const c1 = pzMax != null && pzMax > 0 && pzMax <= TETTO * (PEZZO ? rr.lt : rr.max), c2 = pezzi > 1, c3 = v.impronta === rr.impronta && v.corpi === rr.corpi && v.trame > 0;
  if (!c3 && process.env.CPM_DIFF) { const cnt = (x, k) => x.split(',').reduce((m, q) => (m[q] = (m[q] || 0) + k, m), {}); const a = cnt(v.impronta, 1), z = cnt(rr.impronta, -1); for (const k in z) a[k] = (a[k] || 0) + z[k]; console.log(Object.entries(a).filter(([, n]) => n).slice(0, 20)); }
  if (PEZZO) console.log(`compito piu' lungo verde ${v.lt} ms, rosso ${rr.lt} ms · squadra pronta dopo verde ${v.pr} ms, rosso ${rr.pr} ms`);
  if (!(c1 && c2 && c3) || v.err.length || rr.err.length) ok = false;
  righe.push(`${nome.padEnd(10)} pezzo piu' lungo ${pzMax} ms · fermo dell'apertura verde ${v.max} ms · rosso ${rr.max} ms (${c1 ? 'ok' : 'NO'}, tetto ${TETTO}) · pezzi ${pezzi} (${c2 ? 'ok' : 'NO'}) · corpi ${v.corpi}/${rr.corpi} trame ${v.trame}/${rr.trame} impronta ${c3 ? 'uguale' : 'DIVERSA'}${v.err.length || rr.err.length ? ' · ERRORI ' + (v.err[0] || rr.err[0]) : ''}`);
}
await b.close(); srv.close();
for (const r of righe) console.log(r);
console.log((ok ? '✅ vesti-1521 VERDE' : '❌ vesti-1521 ROSSO') + (ROSSO ? ' (braccio CPM_PROVA_ROSSO)' : ''));
process.exit(ok ? 0 : 1);
