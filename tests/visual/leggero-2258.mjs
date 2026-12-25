#!/usr/bin/env node
/* [giro 2258 · PO-2485] GUARDIANO: MENO TRIANGOLI, STESSA IMMAGINE. Tifosi, gente a bordo campo e pallone scelgono un attimo prima del disegno quanti
   triangoli servono. La STESSA scena ferma si disegna due volte dalla stessa camera, alleggerita e piena (__CPM_PIENO2258), alla risoluzione di un
   telefono, in sette riprese: tre da gioco, una di lato sulla curva, due da vicino (dove deve restare tutto pieno) e una alta.
   VERDE: nelle riprese da gioco bordo e pallone pesano almeno il 60% in meno e la folla almeno il 5% in meno (misurato 6,6%); in ogni ripresa cambiano (oltre 40 livelli) meno di 1 punto su 1000, e da vicino
   nemmeno uno. ROSSO (CPM_ROSSO=1, __CPM_NO_G2258): nessun risparmio, deve uscire 1. Non misura tempi. Uso: npm run leggero-2258 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [], no = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || '';
const page = await b.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1.5 }); await installCdnRoutes(page); const errs = [];
page.on('pageerror', e => errs.push(String(e.message).slice(0, 140))); page.on('console', m => { if (/THREE\.WebGLProgram|shader error/i.test(m.text())) errs.push(m.text().slice(0, 200)); });
await page.addInitScript(no => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 45000; if (no) window.__CPM_NO_G2258 = 1;
  const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
    const W = function (...a) { const r = new R(...a); window.__R = r; const pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 20 && c && c.isPerspectiveCamera) window.__S = s; return pr(s, c); };
      const d0 = r.renderBufferDirect; r.renderBufferDirect = function (c, sc, g, m, o, gr) { const X = window.__T58; if (X && o && c.isPerspectiveCamera && /^(folla129|bordo1679|pallone)$/.test(o.name)) { const n = Math.min(g.drawRange.count, (g.index || g.attributes.position).count) / 3 * (o.isInstancedMesh ? o.count : 1); X[o.name] = (X[o.name] || 0) + n; } return d0.apply(this, arguments); }; return r; };
    W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5); }, no);
await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Leggero2258' }); await page.evaluate(() => window.__CPM_FORCE_SIT(50, true));
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {}); await sleep(2500);
const r = await page.evaluate(foto => { const T = window.THREE, s = window.__S, R = window.__R; if (!s || !R) return null; window.__CPM_FROZEN = true; const z = R.getDrawingBufferSize(new T.Vector2()), W = z.x, H = z.y, rt = new T.WebGLRenderTarget(W, H); rt.texture.encoding = T.sRGBEncoding;
  const p = s.getObjectByName('pallone').getWorldPosition(new T.Vector3()), nn = {}; s.traverse(o => { if (/^(folla129|bordo1679|pallone)$/.test(o.name)) nn[o.name] = (nn[o.name] || 0) + 1; });
  const V = { gioco1: [[14, 9, 6], [50, 1, -4], 45, 1], gioco2: [[20, 7, -10], [50, 2, 3], 38, 1], gioco3: [[p.x - 13, 5.5, p.z + 5], [p.x + 8, 1, p.z], 45, 1], curvaLato: [[56, 9, -20], [60, 7, 20], 50, 0], bordoVicino: [[42, 2, -6], [50, .8, -10], 40, 2], palloneVicino: [[p.x - 1.6, p.y + .8, p.z + 1], [p.x, p.y, p.z], 40, 2], alta: [[0, 40, 45], [30, 0, -5], 45, 1] };
  const tira = (c, pieno) => { window.__CPM_PIENO2258 = pieno; window.__T58 = {}; const q = new Uint8Array(W * H * 4); R.setRenderTarget(rt); R.clear(); R.render(s, c); R.readRenderTargetPixels(rt, 0, 0, W, H, q); R.setRenderTarget(null); const t = window.__T58; window.__T58 = null; return { q, t }; };
  const url = q => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), d = x.createImageData(W, H); for (let y = 0; y < H; y++) d.data.set(q.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); x.putImageData(d, 0, 0); return c.toDataURL('image/jpeg', .9); };
  const som = t => Object.values(t).reduce((a, n) => a + n, 0), o = { mesh: nn, riprese: {}, foto: {} }; tira(new T.PerspectiveCamera(45, W / H, .1, 400), true);
  for (const [k, [da, a, fov, tipo]] of Object.entries(V)) { const c = new T.PerspectiveCamera(fov, W / H, .1, 600); c.position.set(...da); c.lookAt(...a); c.updateMatrixWorld(true); const P = tira(c, true), L = tira(c, false), P2 = tira(c, true); let n = 0, mx = 0, base = 0;
    for (let i = 0; i < P.q.length; i += 4) { const d = (A, B) => Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])), e = d(P.q, L.q); if (e > mx) mx = e; if (e > 40) n++; if (d(P.q, P2.q) > 40) base++; }
    o.riprese[k] = { tipo, pieno: som(P.t), leggero: som(L.t), vp: P.t, voci: L.t, cambiati: n, max: mx, base }; if (foto) o.foto[k] = [url(P.q), url(L.q)]; }
  window.__CPM_PIENO2258 = false; o.punti = W * H; rt.dispose(); return o; }, !!FOTO).catch(e => ({ errore: String(e.message).slice(0, 300) }));
if (r && r.foto) { if (FOTO) for (const [k, u] of Object.entries(r.foto)) u.forEach((x, i) => fs.writeFileSync(`${FOTO}-${k}-${i ? 'dopo' : 'prima'}.jpg`, Buffer.from(x.split(',')[1], 'base64'))); delete r.foto; }
if (errs.length) guai.push(errs[0]); if (!r || r.errore || !r.riprese) guai.push('non giudicato ' + (r && r.errore || ''));
else { console.log('mesh', JSON.stringify(r.mesh), 'punti', r.punti); let a = 0, z = 0, fa = 0, fz = 0;
  for (const [k, v] of Object.entries(r.riprese)) { console.log(k, JSON.stringify(v)); if (v.tipo === 1) { const f = 'folla129'; a += v.pieno - (v.vp[f] | 0); z += v.leggero - (v.voci[f] | 0); fa += v.vp[f] | 0; fz += v.voci[f] | 0; }
    if (v.base > 5) guai.push(`${k}: la scena non e' ferma, non giudicata`); if (!v.pieno) guai.push(`${k}: nessuna delle tre voci nel quadro`);
    if (v.cambiati > (v.tipo === 2 ? 0 : r.punti / 1000)) guai.push(`${k}: ${v.cambiati} punti cambiati`); }
  console.log(`riprese da gioco: bordo e pallone ${a} -> ${z} triangoli, folla ${fa} -> ${fz}`); if (!(z <= 0.4 * a)) guai.push('bordo e pallone non alleggeriti'); if (!(fz <= 0.95 * fa)) guai.push('folla non alleggerita'); }
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
