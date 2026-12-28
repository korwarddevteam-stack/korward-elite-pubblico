#!/usr/bin/env node
/* [giro 3382, PO-3609] I BAMBINI BIONDI HANNO I CAPELLI, NON LA TESTA RASATA. Per ogni bambino della scena, sull'immagine disegnata: luce media dei punti dei capelli e dei punti del viso
   (i punti che cambiano spegnendo la chioma o la testa). Ospedale e scuola calcio con due club: i bambini nascono dal club.
   Verde: sulla pelle chiara (luce del viso da 90 in su, su 255) i capelli non superano 0,80 volte il viso, e chi aveva gia' i capelli scuri resta identico; sulla pelle scura capelli e viso sono
   scuri tutti e due: si chiede solo che i capelli non siano piu' chiari di prima. Rosso __CPM_NO_G3382: almeno tre bambini di pelle chiara oltre 0,80.
   Uso: node biondi-3382.mjs */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import { SCENE } from './zfight-scene-1241.mjs';
const CLUB = { wol: { c: '#f59e0b', c2: '#0f0f0f', n: 'FC Wolverhampton', a: 'WLV', id: 'wol' }, ver: { c: '#16a34a', c2: '#ffffff', n: 'Verdemar', a: 'VER', id: 'ver1' } }, PROVE = ['ospedale wol', 'ospedale ver', 'scuola wol', 'scuola ver'];
const MISURA = () => { const P = window.__P1610, T = THREE, r = P.r, s = P.s, W = 824, H = 1830; P.salta = false; s.updateMatrixWorld(true); P.c.updateMatrixWorld(true); r.shadowMap.autoUpdate = false;
  const rt = new T.WebGLRenderTarget(W, H); rt.texture.encoding = r.outputEncoding; const foto = () => { const o = new Uint8Array(W * H * 4); r.setRenderTarget(rt); r.clear(); r.render(s, P.c); r.readRenderTargetPixels(rt, 0, 0, W, H, o); r.setRenderTarget(null); return o; };
  const kids = []; s.traverse(o => { if (o.userData && o.userData.bimbo1108) kids.push(o); }); const u = foto(), R = [], nm = m => ((Array.isArray(m) ? m[0] : m) || {}).name || '';
  for (const k of kids) { const luce = re => { const giu = []; k.traverse(o => { if (o.isMesh && o.visible && re.test(nm(o.material))) { o.visible = false; giu.push(o); } }); const z = foto(); giu.forEach(o => { o.visible = true; }); let n = 0, l = 0;
      for (let i = 0; i < u.length; i += 4) if (Math.abs(u[i] - z[i]) + Math.abs(u[i + 1] - z[i + 1]) + Math.abs(u[i + 2] - z[i + 2]) > 6) { n++; l += 0.3 * u[i] + 0.59 * u[i + 1] + 0.11 * u[i + 2]; } return [n, l / Math.max(1, n)]; };
    const c = luce(/Scalp/), v = luce(/Skin_Head/); R.push({ n: Math.min(c[0], v[0]), q: c[1] / v[1], c: c[1], v: v[1], m: k.userData.bimbo1108.capo3382 }); } rt.dispose(); return R; };
const srv = await startServer(), b = await launchBrowser(), R = {}, F = PROVE.flatMap(p => [p + ' 0', p + ' 1']);
await Promise.all([0, 1, 2].map(async () => { while (F.length) { const k = F.shift(), [sc, c, rosso] = k.split(' '); let m = null; await apri(b, srv.address().port, sc, { sec: 4, foto: [], dsf: 1, eti: 'g3382' + c + rosso, props: { club: { ...(SCENE[sc][1].club || {}), ...CLUB[c] } }, flag: ['__CPM_G2794', '__CPM_SCENE2569', '__CPM_NO_TESTE496', ...(+rosso ? ['__CPM_NO_G3382'] : [])], pagina: async p => { const x = p.context(), f = x.close.bind(x); x.close = async () => { m = await p.evaluate(MISURA).catch(e => ({ err: String(e) })); return f(); }; } }).catch(e => { m = { err: String(e) }; }); R[k] = m; } }));
let male = 0, visti = 0, chiari = 0;
for (const p of PROVE) { const v = R[p + ' 0'], q = R[p + ' 1']; if (!Array.isArray(v) || !Array.isArray(q) || !v.length || v.length !== q.length) { male++; console.log(`✗ ${p}: non giudicato ${JSON.stringify([v, q]).slice(0, 300)}`); continue; }
  v.forEach((x, i) => { const y = q[i]; if (x.n < 200) return; visti++; if (y.v >= 90 && y.q > 0.80) chiari++; const scura = x.v < 90, ok = scura ? x.q <= y.q + 0.01 : x.q <= 0.80 && (y.m > 0.76 || Math.abs(x.c - y.c) < 1.5); if (!ok) male++; console.log(`${ok ? '✓' : '✗'} ${p}, bambino ${i + 1}: luce dei capelli ${x.q.toFixed(2)} volte il viso (col giro spento ${y.q.toFixed(2)}), ${x.n} punti${scura ? ', pelle scura' : ''}`); }); }
if (visti < 8 || chiari < 3) { male++; console.log(`✗ visti ${visti} bambini, col giro spento ${chiari} coi capelli chiari come la pelle (ne servono 8 e 3)`); }
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
