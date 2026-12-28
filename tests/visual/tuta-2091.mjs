#!/usr/bin/env node
/* [giro 2091 · PO-2318] GUARDIANO: la tuta del mister vista da vicino. Ufficio, corpi accesi. La maglia vera del mister (geometria a riposo, materiale vero) si
   ridisegna da sola con la sola luce d'ambiente: dall'alto (spalle) e di fronte (cerniera), 2 punti per millimetro. Si misura:
   · spalle: per ogni colonna i due bordi del profilo chiaro; «denti» = media del salto dei bordi rispetto alla media dei vicini, in mm;
   · chiazze: area scura (colletto) oltre 10,5 cm di lato dal centro del collo, in cm quadrati;
   · cerniera: quanto cambia la sua mezzeria da una riga all'altra e se c'e' ovunque dal colletto in giu'.
   Rosso __CPM_NO_G2091: la tuta di prima deve risultare a denti e con le chiazze. Niente tuta o niente profilo = non giudicato = rosso. */
import { writeFileSync } from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
function misura() {
  const r0 = window.__R2091, S0 = window.__S2091; if (!r0 || !S0) return null; let me = null;
  S0.traverse(m => { if (!m.isSkinnedMesh || !m.material || Array.isArray(m.material) || !m.material.map || !(m.material.map.userData && m.material.map.userData.mappa573)) return; let v = true; for (let o = m; o; o = o.parent) if (!o.visible) v = false; if (v && (!me || m.geometry.attributes.position.count > me.geometry.attributes.position.count)) me = m; });
  if (!me) return null; const T = THREE, q = 2000, sc = new T.Scene(); sc.add(new T.AmbientLight(0xffffff, 1.6)); const o = new T.Mesh(me.geometry, me.material); o.frustumCulled = false; sc.add(o);
  const foto = (W, H, pos, up, look) => { const c = new T.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.01, 5); c.position.set(...pos); c.up.set(...up); c.lookAt(...look); c.updateMatrixWorld(true); const w = Math.round(W * q), h = Math.round(H * q), t = new T.WebGLRenderTarget(w, h); t.texture.encoding = T.sRGBEncoding; const p0 = r0.getRenderTarget(); r0.setRenderTarget(t); r0.setClearColor(0x0000ff, 1); r0.clear(); window.__DIR2091(sc, c); const D = new Uint8Array(4 * w * h); r0.readRenderTargetPixels(t, 0, 0, w, h, D); r0.setRenderTarget(p0); t.dispose();
    const k = document.createElement('canvas'); k.width = w; k.height = h; const x = k.getContext('2d'), I = x.createImageData(w, h); for (let y = 0; y < h; y++) I.data.set(D.subarray(4 * w * (h - 1 - y), 4 * w * (h - y)), 4 * w * y); x.putImageData(I, 0, 0); return { D, w, h, url: k.toDataURL('image/png') }; };
  const su = foto(0.8, 0.36, [0, 3, -0.03], [0, 0, -1], [0, 0, -0.03]), fr = foto(0.2, 0.62, [0, 1.2, 2], [0, 1, 0], [0, 1.2, 0]);
  const L = (F, x, y) => { const i = 4 * (y * F.w + x); if (F.D[i + 2] > 200 && F.D[i] < 20) return -1; return 0.2126 * F.D[i] + 0.7152 * F.D[i + 1] + 0.0722 * F.D[i + 2]; };
  /* il colore della giacca = la luminanza piu' frequente */
  const base = F => { const n = new Int32Array(256); for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) { const l = L(F, x, y); if (l >= 0) n[l | 0]++; } let m = 0; for (let i = 1; i < 256; i++) if (n[i] > n[m]) m = i; return m; };
  const gs = base(su); let salto = 0, ns = 0, colonne = 0; const X = v => Math.round((v + 0.4) * q);
  for (const s of [-1, 1]) { const A = [], B = []; for (let v = 0.13; v < 0.33; v += 0.0005) { const x = X(s * v); let a = -1, z = -1; for (let y = 0; y < su.h - (v < 0.2 ? 0.11 * q : 0); y++) /* [giro 3307] dietro (le righe lette dalla scheda vanno dal petto alla schiena) c'e' il profilo chiaro della schiena (2928), che non e' la riga della spalla */ if (L(su, x, y) > gs + 60) { if (a < 0) a = y; z = y; } if (a >= 0) { A.push(a / 2); B.push(z / 2); } } colonne += A.length; for (const E of [A, B]) for (let i = 6; i < E.length - 6; i++) { let m = 0; for (let j = -6; j <= 6; j++) m += E[i + j]; salto += Math.abs(E[i] - m / 13); ns++; } }
  /* chiazze: punti molto piu' scuri della giacca, lontani dalla scollatura (|x| da 10,5 a 17 cm: oltre c'e' la cucitura della manica), dalla schiena alla spalla (il petto ha il bordo nero dello stemma) */
  let buio = 0; for (let y = 0; y < 0.22 * q; y++) for (let x = 0; x < su.w; x++) { if (Math.abs(x / q - 0.4) < 0.105 || Math.abs(x / q - 0.4) > 0.17) continue; const l = L(su, x, y); if (l >= 0 && l < gs * 0.8) buio++; }
  const gf = base(fr), M = []; let righe = 0; for (let y = Math.round(0.06 * q); y < Math.round(0.50 * q); y++) { righe++; let m = 0, n = 0; for (let x = Math.round(0.08 * q); x < Math.round(0.12 * q); x++) if (L(fr, x, y) > gf + 35) { m += x; n++; } if (n) M.push(m / n / 2); }
  let onda = 0; for (let i = 6; i < M.length - 6; i++) { let m = 0; for (let j = -6; j <= 6; j++) m += M[i + j]; onda += Math.abs(M[i] - m / 13); }
  return { nuova: !!me.material.map.userData.tuta2091, colonne, denti: ns ? +(salto / ns).toFixed(3) : null, buio: +(buio / (q * q) * 1e4).toFixed(1), cerniera: +(M.length / righe).toFixed(3), onda: M.length > 20 ? +(onda / (M.length - 12)).toFixed(3) : null, foto: [su.url, fr.url] };
}
async function braccio(rosso) { const pe = [], ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  await page.addInitScript(r => { if (r) window[r] = 1; }, rosso); await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(props => { const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o), R = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__S2091 = s; window.__R2091 = r; window.__DIR2091 = R; } return R(s, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    const C = window.UfficioStage862 || eval('UfficioStage862'); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); }, { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' });
  let r = null; for (let i = 0; i < 40 && !r; i++) { await sleep(1500); r = await page.evaluate(misura); } await ctx.close(); if (r) { if (process.env.CPM_FOTO) r.foto.forEach((u, i) => writeFileSync(`${process.env.CPM_FOTO}/${rosso ? 'rosso' : 'verde'}-${i}.png`, Buffer.from(u.split(',')[1], 'base64'))); delete r.foto; } return { r, pe }; }
const V = await braccio(false), R = await braccio('__CPM_NO_G2091'), R53 = await braccio('__CPM_NO_G2153'); await b.close(); srv.close(); const ko = [];
for (const [n, x] of [['verde', V], ['rosso', R], ['rosso2153', R53]]) { console.log(n + ': ' + JSON.stringify(x.r) + (x.pe.length ? ' errori ' + x.pe.join(' | ') : '')); if (!x.r || x.r.denti == null) ko.push(n + ': non giudicato'); if (x.pe.length) ko.push(n + ': errori di pagina'); }
/* SOGLIE fissate dopo la prima misura */
const S = JSON.parse(process.env.CPM_S2091 || '{"denti":0.1,"buio":3,"onda":0.05,"dentiR":0.15,"buioR":15,"ondaR":0.1}');
if (V.r && R.r) { const v = V.r, r = R.r; if (!v.nuova) ko.push('verde: la tuta non usa il motivo'); if (v.colonne < 700) ko.push('verde: profilo della spalla interrotto'); if (!(v.denti <= S.denti)) ko.push('verde: profilo a denti'); if (!(v.buio <= S.buio)) ko.push('verde: chiazze scure sulle spalle'); if (!(v.cerniera >= 0.97)) ko.push('verde: cerniera interrotta'); if (!(v.onda <= S.onda)) ko.push('verde: cerniera ondulata');
  if (!(r.denti >= S.dentiR && r.buio >= S.buioR && r.onda >= S.ondaR)) ko.push('rosso: la tuta di prima non risulta difettosa, la misura e\' cieca'); }
/* [giro 3307] il braccio 2153 si stampa e non si giudica: i puntini non si ripresentano piu' nemmeno senza quella cura; che la misura veda lo prova il braccio __CPM_NO_G2091 */
console.log(ko.length ? '❌ tuta-2091\n  · ' + ko.join('\n  · ') : '✅ tuta-2091 verde (profilo dritto, niente chiazze, cerniera regolare; il rosso li vede)'); process.exit(ko.length ? 1 : 0);
