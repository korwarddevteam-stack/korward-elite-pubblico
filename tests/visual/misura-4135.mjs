/* [giro 4135] SONDA: mani e braccia contro i corpi degli altri (e la propria testa) nelle feste nuove, a passo fisso. node misura-4135.mjs <scena> [da] [a] */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const [, , SC = 'mischia', DA = '0.2', A = '9'] = process.argv, NO = process.env.CPM_ROSSO === '1';
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6]].map(([name, num]) => ({ name, num }));
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 206, height: 458 }, deviceScaleFactor: 1 })).newPage(); await installCdnRoutes(page); page.on('pageerror', e => console.log('ERRORE', e.message));
await page.addInitScript(([sc]) => { window.__CPM_GLB = true; window.__CPM_SCENA_festa = sc; window.__CPM_PASSO854 = 0.05; localStorage.setItem('cpm-intro-seen', '1'); }, [SC]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => window.__CPM_APRI854, null, { timeout: 90000 }); await sleep(500);
const R = await page.evaluate(async ([p, DA, A]) => {
  document.getElementById('root').style.display = 'none'; window.__CPM_APRI854(p); const T = THREE, O = {}, passo = () => new Promise(r => requestAnimationFrame(r));
  const W = (u, n) => { const M = u._m4 || (u._m4 = {}); return (M[n] || (M[n] = u.av.getObjectByName(n))).getWorldPosition(new T.Vector3()); };
  const seg = (p, a, b) => { const d = b.clone().sub(a), t = Math.max(0, Math.min(1, p.clone().sub(a).dot(d) / d.lengthSq())); return p.distanceTo(a.clone().addScaledVector(d, t)); };
  let last = -1, n = 0, ult = {}; const salti = [];
  for (let i = 0; i < 4000; i++) { await passo(); const G = window.__CPM_G854, D = window.__CPM_G854_DBG; if (!G || !D || !D.uomini.length || !(G.tScena > 0) || G.tScena === last) continue; const s = last = G.tScena; if (s > A || G.fine) break; if (s < DA) continue; n++;
    const U = D.uomini, nome = (u, i) => u === D.S?.pres ? 'pres' : i;
    U.forEach((u, i) => { u.av.updateMatrixWorld(true); for (const l of ['l', 'r']) { const h = W(u, 'hand_' + l), m = W(u, 'middle_01_' + l), f = W(u, 'middle_03_' + l), g = W(u, 'lowerarm_' + l), k0 = i + l, pv = W(u, 'pelvis');
        const rel = h.clone().sub(pv); if (ult[k0] && s - ult[k0][1] < 0.06) { const v = rel.distanceTo(ult[k0][0]); if (v > 0.25) salti.push([+s.toFixed(2), k0, +v.toFixed(2)]); } ult[k0] = [rel, s];
        U.forEach((v, j) => { const H = W(v, 'head'), N = W(v, 'neck_01'), S3 = W(v, 'spine_03'), P = W(v, 'pelvis'), cima = H.clone().add(H.clone().sub(N).normalize().multiplyScalar(0.13)); if (i !== j && pv.distanceTo(P) > 1.3) return;
          const Z = [['testa', H, cima, 0.085], ['collo', N, H, 0.06]]; if (i !== j) Z.push(['busto', P, S3, 0.115]);
          for (const [c, a, b, r] of Z) for (const [q, pt] of [['mano', m], ['dita', f], ['polso', h], ['avamb', g.clone().lerp(h, 0.5)]]) { const d = seg(pt, a, b) - r; if (d < 0) { const k = `${i}${l} ${q} > ${j} ${c}`, x = O[k] || (O[k] = { n: 0, peggio: 0, s: 0 }); x.n++; if (d < x.peggio) { x.peggio = +d.toFixed(3); x.s = +s.toFixed(2); } } }
          if (i < j && l === 'l') { const d = Math.hypot(pv.x - P.x, pv.z - P.z), k = `corpi ${i}-${j}`; if (d < 0.36) { const x = O[k] || (O[k] = { n: 0, peggio: 9 }); x.n++; if (d < x.peggio) { x.peggio = +d.toFixed(2); x.s = +s.toFixed(2); } } } }); } }); }
  return { n, O, salti: salti.slice(0, 40), G: window.__CPM_G854.var, err: window.__CPM_G854.errore };
}, [{ club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, tipo: 'festa', mister: { name: 'Carlo Bruni', style: 'Offensivo' }, festa: { io: 4, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: true, marcNome: 'Giro Prova', marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'Bravi.', avv: 'AC Lombarda', seme: 1 } }, +DA, +A]);
console.log(SC, 'fotogrammi', R.n, JSON.stringify(R.G), R.err || ''); for (const k in R.O) console.log(' ', k, JSON.stringify(R.O[k])); console.log(' scatti', JSON.stringify(R.salti)); await b.close(); srv.close();
