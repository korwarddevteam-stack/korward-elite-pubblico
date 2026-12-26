/* [giro 2855 · PO-3082] LE PIEGHE FRA LE DITA SONO OMBRA, NON MACCHIE ROSSE.
   Zona mista: si disegnano solo le mani di eroe e giornalista, da quattro lati, con luce uniforme, e si conta la pelle diventata rossa
   (verde diviso rosso lontano da quello mediano della stessa mano). Il dettaglio deve restare: l'ombra delle pieghe (punti piu' scuri) non sparisce.
   Rosso __CPM_NO_G2855. CPM_FOTO=<cartella> scrive le immagini. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO || '';
const srv = await startServer(), b = await launchBrowser();
const una = async rosso => {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await ctx.newPage();
  await installCdnRoutes(p); const pe = []; p.on('pageerror', e => pe.push(e.message));
  await p.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2855 = true; }, rosso);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await p.waitForFunction(() => { try { return typeof ZonaMista2048 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone', 'mister')); } catch (e) { return false; } }, null, { timeout: 90000 });
  await p.evaluate(() => {
    document.getElementById('root').style.display = 'none'; window.__CPM_G240W = { chiedi: false, scena: 'x', esiti: [], foto: [], fotoMax: 0 };
    const M = window.misuraPelle240; window.misuraPelle240 = function (sc, re, s, c) { window.__S = { re, s, c }; return M.apply(this, arguments); };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(ZonaMista2048, { avatarId: 3, club: { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, jName: 'Paolo Benni', eroe: 'Marco Ferrante', testate: [], trofei: [] }));
  });
  await p.waitForFunction(() => window.__S && window.__CPM_ZM2048 && window.__CPM_ZM2048.corpi === 2, null, { timeout: 120000 }); await sleep(6000);
  const R = await p.evaluate(() => {
    const { re, s } = window.__S, T = THREE; window.requestAnimationFrame = () => 0; const O = []; s.traverse(x => { if (x.userData && x.userData.chi240) O.push(x); });
    s.add(new T.HemisphereLight(0xffffff, 0xffffff, 1.2)); const cv = document.createElement('canvas'); cv.width = 2000; cv.height = 1000; const g = cv.getContext('2d', { willReadFrequently: true }), W = re.domElement.width, H = re.domElement.height, l = Math.min(W, H), mani = [];
    /* solo la pelle delle braccia: il resto si spegne */
    s.background = null; s.traverse(x => { if (x.isMesh || x.isSprite || x.isPoints) { const m = [].concat(x.material)[0]; if (!(x.isSkinnedMesh && m && m.userData && m.userData.base225 === 'Material.001')) x.layers.set(5); } });
    re.setClearColor(0x000000, 1);
    O.slice(0, 2).forEach((o, j) => {
      let f = null; o.traverse(x => { if (!f && x.isBone && x.name === 'middle_01_l') f = x; }); const m = new T.Vector3().setFromMatrixPosition(f.matrixWorld);
      [0, 90, 180, 270].forEach((a, i) => { const k = new T.PerspectiveCamera(20, W / H, 0.02, 3); k.position.set(m.x + Math.sin(a / 57.3) * 0.75, m.y + 0.15, m.z + Math.cos(a / 57.3) * 0.75); k.lookAt(m); k.updateMatrixWorld(true); O.forEach((q, z) => { q.visible = z === j; }); re.render(s, k); g.drawImage(re.domElement, (W - l) / 2, (H - l) / 2, l, l, i * 500, j * 500, 500, 500); });
      const D = g.getImageData(0, j * 500 + 150, 2000, 350)/* sotto il polsino */.data, P = []; for (let i = 0; i < D.length; i += 4) if (D[i] > 70) P.push([D[i], D[i + 1] / D[i]]);
      const med = q => [...q].sort((x, y) => x - y)[q.length >> 1], mv = med(P.map(q => q[1])), ml = med(P.map(q => q[0] * q[1]));
      mani.push({ n: P.length, rosse: +(1000 * P.filter(q => q[1] < mv * 0.72).length / P.length).toFixed(1), ombra: +(1000 * P.filter(q => q[0] * q[1] < ml * 0.82).length / P.length).toFixed(1) });
    });
    return { mani, foto: cv.toDataURL('image/png') };
  });
  await ctx.close(); return { ...R, pe };
};
const [V, Ro] = await Promise.all([una(false), una(true)]);
if (FOTO) for (const [n, r] of [['v', V], ['r', Ro]]) if (r.foto) fs.writeFileSync(`${FOTO}/mani-${n}.png`, Buffer.from(r.foto.split(',')[1], 'base64'));
console.log('verde', JSON.stringify(V.mani), 'rosso', JSON.stringify(Ro.mani), 'errori', V.pe.length, Ro.pe.length);
await b.close(); srv.close();
/* rosse e ombra = punti su mille della mano */
const buono = r => r.mani && r.mani.length === 2 && !r.pe.length && r.mani.every(m => m.n > 40000);
const okV = buono(V) && V.mani.every(m => m.rosse <= 1.5 && m.ombra >= 15), okR = buono(Ro) && Ro.mani.every(m => m.rosse >= 6), ok = okV && okR;
console.log(ok ? `✅ mani-macchie-2855 VERDE: pelle rossa ${V.mani.map(m => m.rosse)} per mille contro ${Ro.mani.map(m => m.rosse)}, ombra delle pieghe ${V.mani.map(m => m.ombra)}` : `❌ mani-macchie-2855 ROSSO (verde ${okV}, rosso ${okR})`);
process.exit(ok ? 0 : 1);
