#!/usr/bin/env node
/* [giro 2044 · PO-2271] SONDA «un secondo di cielo nella premiazione della coppa». Stesso percorso di coppa-capitano-2122 (premiazione
   della Coppa Nazionale forzata dopo il fischio d'inizio, corpi accesi). Un testimone sul disegnatore scrive, per ogni fotogramma
   della scena con piu' di 20 figli: tempo di pagina, quanti corpi (scheletri visibili) hanno almeno un osso nel quadro, la direzione
   del raggio dal bordo basso del quadro (y < 0 = vede il prato), la camera e il bersaglio. «Cielo» = nessun corpo nel quadro e il bordo
   basso guarda sopra l'orizzonte. Uscita: tratti di cielo (inizio, durata, camera). CPM_VP=LxA (384x758), CPM_FLAG=<interruttore>. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const [W, H] = (process.env.CPM_VP || '384x758').split('x').map(Number);
const TEST = () => { const C = window.__C2044 = []; let ok = false;
  const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__c2044) return; clearInterval(iv); const R = T.WebGLRenderer;
    const N = function (...a) { const r = new R(...a), rd = r.render.bind(r); r.render = (s, c) => { let o; r.__in2044 = 1; try { o = rd(s, c); } catch (e) { (window.__C2044X = window.__C2044X || []).push([Math.round(performance.now()), 'ERR', String(e && e.message).slice(0, 200), String(e && e.stack).slice(0, 600)]); throw e; } finally { r.__in2044 = 0; } try { if (window.__C2044ON && s && s.isScene && c && c.isPerspectiveCamera) mis(T, s, c, r); else if (window.__C2044ON && window.__C2044ALL) (window.__C2044X = window.__C2044X || []).push([Math.round(performance.now()), s && s.type, s && s.children && s.children.length, c && c.type, !!r.getRenderTarget(), r.domElement.width, r.domElement.height, s && s.background && s.background.isColor ? s.background.getHexString() : '']); } catch (e) { window.__C2044E = String(e.message); } return o; }; for (const m of ['compile', 'initTexture', 'setSize', 'clear', 'setPixelRatio', 'setViewport', 'readRenderTargetPixels', 'copyFramebufferToTexture']) { const f = r[m] && r[m].bind(r); if (f) r[m] = (...q) => { const ta = performance.now(); const o = f(...q); if (window.__C2044ON && m === 'clear' && !r.__in2044 && !r.getRenderTarget()) { const k = new T.Color(); r.getClearColor(k); (window.__C2044S = window.__C2044S || []).push([Math.round(ta), k.getHexString(), +r.getClearAlpha().toFixed(2)]); }
        if (window.__C2044ON && window.__C2044ALL) (window.__C2044X = window.__C2044X || []).push([Math.round(ta), m, Math.round(performance.now() - ta), q[0] && q[0].name || q[0] && q[0].type || (typeof q[0] === 'number' ? q[0] : ''), String(new Error().stack).split('\n').slice(2, 5).join(' | ').slice(0, 300)]); return o; }; } return r; }; N.prototype = R.prototype; N.__c2044 = true; T.WebGLRenderer = N; }, 5);
  const V = { a: null, b: null };
  function mis(T, s, c, r) { if (C.length > 6000) return; V.a = V.a || new T.Vector3(); V.b = V.b || new T.Vector3(); c.updateMatrixWorld(true);
    let n = 0; const sk = new Set(); s.traverse(o => { if (o.isSkinnedMesh && o.skeleton && !sk.has(o.skeleton)) { let v = true, q = o; while (q) { if (!q.visible) { v = false; break; } q = q.parent; } if (!v) return; sk.add(o.skeleton);
      for (const bn of o.skeleton.bones) { bn.getWorldPosition(V.a); V.a.project(c); if (V.a.z < 1 && Math.abs(V.a.x) <= 1 && Math.abs(V.a.y) <= 1) { n++; break; } } } });
    V.b.set(0, -1, 0.5).unproject(c).sub(c.position).normalize(); const basso = +V.b.y.toFixed(3);
    V.b.set(0, 0, 0.5).unproject(c).sub(c.position).normalize();
    C.push([Math.round(performance.now()), n, basso, +V.b.y.toFixed(3), +c.position.x.toFixed(1), +c.position.y.toFixed(1), +c.position.z.toFixed(1), +(c.fov || 0).toFixed(1), c.uuid.slice(0, 4), s.children.length, s.background && s.background.isColor ? s.background.getHexString() : (s.background ? 'tex' : '-'), r.info.render.triangles, r.info.render.calls, +c.near.toFixed(2), +c.far.toFixed(0), r.domElement.width, r.domElement.height, r.domElement.style.opacity || '', r.domElement.style.filter || '', r.domElement.style.visibility || '']); } };
const srv = await startServer(); const b = await launchBrowser();
const flag = process.env.CPM_FLAG || '';
const prepara = p => p.addInitScript(([f, s]) => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; if (f) window[f] = 1; (0, eval)('(' + s + ')()'); }, [flag, TEST.toString()]);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Coppa2122' }, { viewport: { width: W, height: H }, prepara });
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
await page.evaluate(([k, x]) => { window.__C2044.length = 0; window.__C2044ON = 1; window.__C2044ALL = x; window.__C2044T0 = performance.now(); window.__CPM_FORCE_CEREMONY({ kind: k, name: 'COPPA NAZIONALE' }); }, [process.env.CPM_KIND || 'cup', +!!process.env.CPM_TUTTE]);
let foto = 0; const DIR = process.env.CPM_FOTO_DIR || 'out/cielo-2044'; fs.mkdirSync(DIR, { recursive: true });
const t0 = Date.now(); while (Date.now() - t0 < +(process.env.CPM_SEC || 80) * 1000) {
  const u = await page.evaluate(() => { const C = window.__C2044; return C.length ? C[C.length - 1] : null; }).catch(() => null);
  if (process.env.CPM_TUTTE) { const tp = await page.evaluate(() => performance.now()).catch(() => 0); await page.screenshot({ path: `${DIR}/t-${Math.round(tp)}.jpg`, type: 'jpeg', quality: 60 }).catch(() => 0); }
  else if (u && u[1] === 0 && u[2] > -0.02 && foto < 3) { await page.screenshot({ path: `${DIR}/cielo-${W}x${H}-${foto++}.jpg`, type: 'jpeg', quality: 70 }); }
  await sleep(150); }
const R = await page.evaluate(() => ({ C: window.__C2044, X: window.__C2044X || [], S: window.__C2044S || [], t0: window.__C2044T0, e: window.__C2044E || null })).catch(() => ({ C: [] }));
await b.close(); srv.close();
const cielo = x => x[1] === 0 && x[2] > -0.02; const tratti = []; let cur = null;
for (const x of R.C) { if (cielo(x)) { if (!cur) cur = { da: x[0], a: x[0], cam: x.slice(3) }; cur.a = x[0]; } else if (cur) { tratti.push(cur); cur = null; } }
if (cur) tratti.push(cur);
/* Lo stacco della premiazione (giro 204) e' un fotogramma pulito senza disegno: il suo colore e' quello che vede il giocatore. */
const S = R.S || [], stacchi = S.length, nonNeri = S.filter(x => x[1] !== '000000' || x[2] < 1).length;
const colori = [...new Set(S.map(x => x[1]))];
const out = { vp: `${W}x${H}`, flag, fotogrammi: R.C.length, durata: R.C.length ? R.C[R.C.length - 1][0] - R.C[0][0] : 0, cielo: R.C.filter(cielo).length, vuoti: R.C.filter(x => x[1] === 0).length,
  stacchi, nonNeri, colori, tratti: tratti.map(t => ({ da: Math.round(t.da - R.t0), ms: t.a - t.da, cam: t.cam })), err: R.e };
fs.writeFileSync(`${DIR}/cielo-${W}x${H}${flag ? '-' + flag : ''}.json`, JSON.stringify({ out, C: R.C, X: R.X, S, t0: R.t0 }));
console.log(JSON.stringify(out));
/* --giudica: verde = la camera non guarda mai il cielo senza nessuno, lo stacco c'e' (almeno 3 pulizie) ed e' tutto nero.
   --rosso (con CPM_FLAG=__CPM_NO_G2044): lo stacco c'e' e non e' nero (il colore del cielo). */
const arg = process.argv.slice(2);
if (arg.includes('--giudica')) { const ok = out.cielo === 0 && stacchi >= 3 && nonNeri === 0; console.log(ok ? 'VERDE' : 'ROSSO', `cielo ${out.cielo} · stacchi ${stacchi} · non neri ${nonNeri} · colori ${colori.join(',')} · ${out.vp}`); process.exit(ok ? 0 : 1); }
if (arg.includes('--rosso')) { const ok = stacchi >= 3 && nonNeri > 0; console.log(ok ? 'ROSSO VISTO (atteso)' : 'ROSSO NON VISTO', `stacchi ${stacchi} · non neri ${nonNeri} · colori ${colori.join(',')} · ${out.vp}`); process.exit(ok ? 0 : 1); }
