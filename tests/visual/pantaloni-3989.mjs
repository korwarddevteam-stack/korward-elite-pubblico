#!/usr/bin/env node
/* [giri 3987 e 3989 · PO-4214, PO-4216] GUARDIANO — I PANTALONI DELLA TUTA, DA VICINO E DA LONTANO, CON OGNI COLORE DI CLUB.
   Antonio 31/12, due foto dal telefono: «il pantalone sgranato del mister». La fascia sotto la giacca era scura (giusta), le gambe rosse, e il confine a denti. Causa: la trama dei
   pantaloni tenuta sul telefono non si rileggeva; si ridipingeva, ma la maschera «qui e' vestito» restava vuota e la tinta della pelle finiva sulla stoffa.
   COSA GIUDICA. Quattro club (rosso, blu, bianco, giallo), modello vicino e lontano, sole gambe riprese a 520 e a 130 punti di altezza.
     A  apertura normale: ogni gamba e' il pantalone intero (calzone3987), i calzoncini non si disegnano.
     B  gioco riaperto con le copie sul disco rovinate: lo stesso fotogramma dei pantaloni dipinti da capo (differenza media per punto entro 3 su 255), e le copie rotte sono tolte dal disco.
     C  gioco riaperto con le copie buone: uguale.
   ROSSI: __CPM_NO_G3989 (B: almeno 12 di differenza su un corpo per modello: il primo vestito, come il mister sul telefono) e __CPM_NO_G3987 (A: gambe a pezzi). Un braccio che non misura e' rosso. ~40 s. CPM_FOTO=<cartella> scrive le foto. */
import fs from 'node:fs'; import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), U = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, pe = [];
const T0 = Date.now(), CLUB = [['rosso', '#dc2626', '#f5f5f5'], ['blu', '#1d4ed8', '#ffffff'], ['bianco', '#f5f5f5', '#111111'], ['giallo', '#facc15', '#1e3a8a']];
const apri = async (ctx, fl) => { const p = await ctx.newPage(); await installCdnRoutes(p); p.on('pageerror', e => pe.push(e.message)); await p.addInitScript(f => { window.__CPM_DISCO3034 = 1; for (const k of f) window[k] = 1; }, fl); await p.goto(U, { waitUntil: 'load' }); await p.waitForFunction(() => typeof corpoCG23 === 'function' && typeof kitCG489 === 'function' && typeof _pelle225 === 'function', null, { timeout: 90000 }); return p; };
/* veste i corpi, aspetta le trame, fotografa le gambe; `nuovo` = senza disco */
const foto = (p, nuovo) => p.evaluate(async ([CLUB, nuovo]) => {
  const T = THREE, out = [], W0 = window.__CPM_W3478, M = eval('_M3478'); if (!nuovo) await eval('_apri3478')(); if (nuovo) window.__CPM_NO_G3478 = 1;
  for (const lod of [0, 2]) { const pkg = await loadGLB(`./assets/cgtrader-review-lod${lod}-kit-adapter.glb`); for (const [nome, c, c2] of CLUB) {
    const kit = { shirt: c, c2, shorts: c, socks: c, shoes: '#222222', pattern: 'solid' }, K = kitCG489(new Map()), av = corpoCG23(pkg, { ...kit, altezza: 1.8 }), o = av.isObject3D ? av : av.root || av.visualRoot; K._applyHyperKit(av, kit, null); K._vesti573(av, 'tuta', kit); _pelle225(o, 'e0ac86', true, null, true);
    const lim = performance.now() + 9000; await new Promise(r => setTimeout(r, 250)); while (!nuovo && eval('_TIENI1521') > 0 && performance.now() < lim) await new Promise(r => setTimeout(r, 60));
    let calzoni = 0, fascia = 0; o.traverse(x => { if (!x.isMesh) return; const n = x.material.name || ''; if (/^HyperLeg/.test(n) && x.visible && x.geometry.userData.calzone3987) calzoni++; if (n === 'HyperShorts' && x.visible && x.material.visible) fascia++; if (!/^Hyper(Leg|Shorts)/.test(n)) x.visible = false; });
    const s = new T.Scene(); s.background = new T.Color(0x3a6ea8); s.add(new T.HemisphereLight(0xffffff, 0xffffff, 1.1)); s.add(o); s.updateMatrixWorld(true); const R = {};
    for (const [q, H] of [['vicino', 520], ['lontano', 130]]) { const re = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); re.setSize(H * 0.6, H); re.outputEncoding = T.sRGBEncoding; const k = new T.OrthographicCamera(-0.33, 0.33, 0.55, -0.55, 0.01, 20); k.position.set(0, 0.55, 5); k.lookAt(0, 0.55, 0); re.render(s, k); const cv = document.createElement('canvas'); cv.width = H * 0.6; cv.height = H; const g = cv.getContext('2d'); g.drawImage(re.domElement, 0, 0); R[q] = { d: (z => { let t = ''; for (let i = 0; i < z.length; i += 8192) t += String.fromCharCode.apply(null, z.subarray(i, i + 8192)); return btoa(t); })(g.getImageData(0, 0, cv.width, cv.height).data), u: cv.toDataURL() }; re.dispose(); re.forceContextLoss(); }
    out.push({ chi: nome + ' lod' + lod, calzoni, fascia, ...R }); } }
  if (nuovo === 1) window.__CPM_NO_G3478 = 0; return { L: out, W: { ...W0 }, disco: M.chiavi.size }; }, [CLUB, nuovo]).then(r => { for (const q of r.L) for (const k of ['vicino', 'lontano']) q[k].d = Buffer.from(q[k].d, 'base64'); if (process.env.CPM_DIRE) console.log(((Date.now() - T0) / 1000).toFixed(1), 's', nuovo, JSON.stringify(r.W).slice(0, 200)); return r; });
const dif = (a, r) => { let n = 0, t = 0; for (let i = 0; i < r.d.length; i += 4) { if (r.d[i + 2] > r.d[i] + 45 && Math.abs(r.d[i + 2] - 168) < 25 && Math.abs(r.d[i + 1] - 110) < 25) continue; n++; t += (Math.abs(a.d[i] - r.d[i]) + Math.abs(a.d[i + 1] - r.d[i + 1]) + Math.abs(a.d[i + 2] - r.d[i + 2])) / 3; } return n > 300 ? +(t / n).toFixed(1) : null; };
let ko = 0; const dire = (ok, t) => { if (!ok) ko++; console.log((ok ? '✅ ' : '❌ ') + t); };
const giro = async rosso => { const ctx = await b.newContext({ viewport: { width: 600, height: 600 }, serviceWorkers: 'block' }), fl = rosso ? ['__CPM_NO_G3989'] : [];
  let p = await apri(ctx, fl); await foto(p, 0); let u = -1; for (let i = 0; i < 40; i++) { const n = await p.evaluate(() => window.__CPM_W3478.scritte); if (n && n === u) break; u = n; await sleep(2500); } await p.close();
  p = await apri(ctx, fl); const buone = await foto(p, 0); await p.close();
  p = await apri(ctx, fl); await p.evaluate(async () => { await eval('_apri3478')(); for (const v of eval('_M3478').chiavi.values()) v.png = new Blob(['x'], { type: 'image/png' }); }); const rotte = await foto(p, 0); await sleep(300);
  const resto = await p.evaluate(() => new Promise(ok => { const r = eval('_M3478').db.transaction('trame').objectStore('trame').count(); r.onsuccess = () => ok(r.result); })); await p.close();
  p = await apri(ctx, fl); const rif = await foto(p, 2); await ctx.close(); return { buone, rotte, resto, rif, scritte: u }; };
const [V, R] = await Promise.all([giro(false), giro(true)]), D = (x, r) => r.L.flatMap((q, i) => ['vicino', 'lontano'].map(k => dif(x.L[i][k], q[k]))), mx = L => L.some(v => v === null) || !L.length ? null : Math.max(...L), mn = L => L.some(v => v === null) || !L.length ? null : Math.min(...L);
if (process.env.CPM_FOTO) for (const [n, x] of [['rif', V.rif], ['rotte', V.rotte], ['rosso', R.rotte]]) x.L.forEach(q => ['vicino', 'lontano'].forEach(k => fs.writeFileSync(`${process.env.CPM_FOTO}/p3989-${n}-${q.chi.replace(' ', '-')}-${k}.png`, Buffer.from(q[k].u.split(',')[1], 'base64'))));
const T = V.rif.L; dire(T.length === 8 && T.every(q => q.calzoni === 2 && q.fascia === 0), `A: pantalone intero su ${T.filter(q => q.calzoni === 2 && !q.fascia).length}/8 corpi (4 club, vicino e lontano)`);
const dc = D(V.buone, V.rif), db = D(V.rotte, V.rif), dr = D(R.rotte, R.rif);
dire(V.buone.W.riprese > 0 && mx(dc) !== null && mx(dc) <= 3, `C: copie buone riprese ${V.buone.W.riprese}, differenza massima ${mx(dc)}`);
dire(V.rotte.W.ripiego > 0 && mx(db) !== null && mx(db) <= 3, `B: copie rotte ridipinte ${V.rotte.W.ripiego}, differenza massima ${mx(db)} (${db})`);
dire(V.resto < V.scritte, `B: copie rimaste sul disco ${V.resto} su ${V.scritte}`);
dire(R.rotte.W.ripiego > 0 && mn(dr) !== null && [0, 1].every(l => mx(dr.slice(l * 8, l * 8 + 8)) >= 12), `ROSSO __CPM_NO_G3989: ridipinte ${R.rotte.W.ripiego}, differenza massima ${mx(dr)} (${dr}) → il guardiano lo vede`);
{ const ctx = await b.newContext({ serviceWorkers: 'block' }), p = await apri(ctx, ['__CPM_NO_G3987']), q = await foto(p, 2); dire(q.L.length === 8 && q.L.every(x => x.calzoni === 0 && x.fascia > 0), `ROSSO __CPM_NO_G3987: gambe a pezzi e fascia su ${q.L.filter(x => !x.calzoni && x.fascia).length}/8 corpi → il guardiano lo vede`); await ctx.close(); }
dire(!pe.length, 'errori di pagina ' + JSON.stringify(pe.slice(0, 3)));
await b.close(); srv.close(); console.log(ko ? `❌ ROSSO pantaloni-3989: ${ko}` : '✅ VERDE pantaloni-3989'); process.exit(ko ? 1 : 0);
