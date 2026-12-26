/* [giro 2854 · PO-3081] LA CUCITURA DEL GIUBBOTTO E' DRITTA E SFUMA VERSO L'ASCELLA.
   La riga sulle spalle del giornalista in zona mista (e dei tifosi in giubbotto) usciva a denti di sega e si fermava di colpo a meta' schiena.
   Si monta la zona mista, si guarda la schiena da vicino e per ogni colonna si legge quanto la riga e' piu' scura della stoffa sopra e sotto.
   - centro: la riga c'e' per tutta la meta' della schiena, senza vuoto (non si passa togliendola);
   - scatto: non finisce di colpo, ne' dietro ne' davanti.
   Rosso __CPM_NO_G2854. CPM_FOTO=<cartella> scrive le immagini. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO || '';
const srv = await startServer(), b = await launchBrowser();
const una = async rosso => {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await ctx.newPage();
  await installCdnRoutes(p); const pe = []; p.on('pageerror', e => pe.push(e.message));
  await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_NO_G2892 = true; /* il giro 2892 ha ridisegnato il giubbotto: qui si giudica la cucitura di allora */ if (r) window.__CPM_NO_G2854 = true; }, rosso);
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
    const { re, s, c } = window.__S, T = THREE; window.requestAnimationFrame = () => 0;
    let o = null; s.traverse(x => { if (x.userData && x.userData.chi240 && x.userData.chi240.ruolo === 'giornalista') o = x; }); if (!o) return { err: 'giornalista' };
    const B = {}; o.traverse(x => { if (x.isBone) B[x.name.toLowerCase()] = x; }); const P = n => new T.Vector3().setFromMatrixPosition(B[n].matrixWorld);
    /* la schiena da sola: si nasconde il resto della scena e si usa una luce uniforme, conta il disegno sulla stoffa */
    const vis = []; s.traverse(x => { if (x.isMesh || x.isSprite || x.isPoints) { let q = x, d = false; while (q) { if (q === o) d = true; q = q.parent; } if (!d) vis.push(x); } }); vis.forEach(x => { x.visible = x.isMesh && x.children.length ? x.visible : false; });
    const L = new T.HemisphereLight(0xffffff, 0xffffff, 2.2); s.add(L);
    const sp = P('spine_03'), l = P('upperarm_l'), r = P('upperarm_r'); const lat = l.clone().sub(r).setY(0).normalize(), dav = new T.Vector3().crossVectors(lat, new T.Vector3(0, 1, 0)); const av = new T.Vector3(); (B.foot_l && B.ball_l) && av.copy(P('ball_l')).sub(P('foot_l')).setY(0); if (av.lengthSq() && av.dot(dav) < 0) dav.negate();
    const cen = l.clone().add(r).multiplyScalar(0.5); cen.y -= 0.07; const W = re.domElement.width, H = re.domElement.height, out = {};
    for (const [n, sg] of [['schiena', -1], ['petto', 1]]) {
      const k = new T.OrthographicCamera(-0.3, 0.3, 0.3 * H / W, -0.3 * H / W, 0.05, 20); k.position.copy(cen).addScaledVector(dav, sg * 2); k.lookAt(cen); k.updateMatrixWorld(true); re.render(s, k);
      const cv = document.createElement('canvas'); cv.width = cv.height = 600; cv.getContext('2d').drawImage(re.domElement, 0, (H - W) / 2, W, W, 0, 0, 600, 600);
      out[n] = cv.toDataURL('image/png');
      const D = cv.getContext('2d').getImageData(0, 0, 600, 600).data, scuro = [];
      for (let x = 100; x < 520; x++) { const col = []; for (let y = 215; y < 285; y++) { const i = 4 * (y * 600 + x); col.push(0.3 * D[i] + 0.59 * D[i + 1] + 0.11 * D[i + 2]); } const m = [...col].sort((p, q) => p - q)[35]; scuro.push(1 - Math.min(...col) / m); }
      out[n + 'S'] = scuro.map(v => +v.toFixed(3));
    }
    return out;
  });
  await ctx.close(); return { ...R, pe };
};
const [V, Ro] = await Promise.all([una(false), una(true)]);
if (FOTO) for (const [n, r] of [['v', V], ['r', Ro]]) for (const k of ['schiena', 'petto']) if (r[k]) fs.writeFileSync(`${FOTO}/giub-${k}-${n}.png`, Buffer.from(r[k].split(',')[1], 'base64'));
const giudica = r => { if (r.err || !r.schienaS) return null; const S = r.schienaS, T = r.pettoS, gr = (A, a, z) => { let m = 0; for (let i = a; i + 8 < z; i++) m = Math.max(m, Math.abs(A[i + 8] - A[i])); return m; };
  return { centro: Math.min(...S.slice(140, 290)), scatto: Math.max(gr(S, 0, 420), gr(T, 0, 130), gr(T, 270, 420)) }; };
const v = giudica(V), r = giudica(Ro);
console.log('verde', JSON.stringify(v), 'rosso', JSON.stringify(r), 'errori', V.err || '', Ro.err || '', V.pe.length, Ro.pe.length);
/* centro = quanto e' scura la riga nel punto piu' debole a meta' schiena (0 = manca); scatto = salto massimo in 8 pixel lungo la riga (finisce di colpo) */
const okV = v && !V.pe.length && v.centro >= 0.15 && v.scatto <= 0.20, okR = r && r.centro < 0.10 && r.scatto >= 0.25, ok = okV && okR;
await b.close(); srv.close();
console.log(ok ? `✅ giubbotto-cucitura-2854 VERDE: riga intera (${v.centro.toFixed(2)} contro ${r.centro.toFixed(2)}) e sfumata (salto ${v.scatto.toFixed(2)} contro ${r.scatto.toFixed(2)})` : `❌ giubbotto-cucitura-2854 ROSSO (verde ${!!okV}, rosso ${!!okR})`);
process.exit(ok ? 0 : 1);
