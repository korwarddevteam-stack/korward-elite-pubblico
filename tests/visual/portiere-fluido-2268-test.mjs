#!/usr/bin/env node
/* [giri 2268-2272 · PO-2495..2499 · priorita' PO 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»]
   GUARDIANO «il portiere fuori dal tuffo non scatta». Corpi accesi, scene vere, passo fisso di 1/60 s: si leggono le ossa del portiere avversario a ogni
   fotogramma e si misura quanto ruotano in UN fotogramma (gradi) e quanto corre il bacino. Cinque misure, sulle quattro scene:
   A attesa: rotazione massima di coscia/stinco prima del tiro (mediana delle scene)            verde <= 11   rosso >= 13   (2268, passetti)
   B dopo la parata: scatti isolati di gamba e piede oltre 25 gradi (media per scena)           verde <= 1,25 rosso >= 2,5  (2268, 2272; soglie erano 2 e 4: rifissate dopo l unione con la 703 su 4 corse, verde 0,00-0,25, rosso 3,25 4,25 5,00 5,25)
   C fine del gesto: rotazione massima delle braccia nei 20 fotogrammi (gi1 e gi70, dove finisce un tuffo o una respinta: le mani alla testa non avevano il difetto)         verde <= 18   rosso >= 30   (2271B)
   D rialzata: salto della velocita' del bacino fra due fotogrammi, u/s (massimo)               verde <= 4    rosso >= 8    (2269, 2271)
   E si volta verso il pallone: velocita' massima, rad/s (massimo)                              verde <= 4    rosso >= 7    (2270)
   [giro 2660] gi6 tiro fuori aggiunta: con le camere e le clip di adesso il difetto D vecchio (8,07 u/s) si vede solo li' (gi1 e gi70 rosse: 3,7 e 0,7).
   [giro 3568] gi6 si sceglie al fotogramma 130 della scelta: li' i difetti D e C di prima si vedono sempre (21,6 e 55; al 60 D dava 4,3). C si giudica anche su gi6; nel rosso su gi1 e gi6 (43 e 54 gradi): dal giro 3512 gi70 parte da piu' lontano e il suo gesto non finisce piu' in tuffo (16).
   Rosso = __CPM_NO_G2268, 2268B, 2269, 2270, 2271, 2271B, 2272, e 2323 (il suo raccordo delle braccia copre il difetto del 2271B: senza, C rosso dava 12) e 2314 (sfuma la stessa correzione del gomito: C rosso dava 4).
   Dal 7.999.719 anche 2541 e 2542 (costruzione del tiro e passo del pallone cambiati: gi6 e gi70 arrivano al tuffo in un altro modo, C rosso dava 16 e D 4; con la geometria di prima 54 e 9,7). Scena non giudicata = rosso (una ripetizione). Il solo braccio rosso si ripete una volta se una misura non separa (B da 2 a 7,4 da una corsa all'altra, dipende da dove parte il portiere): vale il massimo. CPM_BRACCIO=verde|rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = [{ g: 6, o: 'fail', k: 'wide', n: 'If', ch: 130 }, { g: 1, o: 'fail', k: 'saved', n: 'Id' }, { g: 70, o: 'fail', k: 'wide', n: 'Ig' }, { g: 97, o: 'success', k: '', n: 'Ib' }, { g: 3, o: 'success', k: '', n: 'If' }];
const ROSSI = ['2268', '2268B', '2269', '2270', '2271', '2271B', '2272', '2314', '2323', '2541', '2542', '3763', '3764', '3701'].map(x => '__CPM_NO_G' + x);
const srv = await startServer(), b = await launchBrowser();

async function scena(c, rosso) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; window.__CPM_NO_ESIT2112 = 1;/* [giro 3699] sul runner lento il tempo per scegliere scadeva al fotogramma 13 (gi70 mai giudicata): qui sceglie la sonda */ for (const x of f) window[x] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2268; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M && S.isScene ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, rosso ? ROSSI : []);
  const { page } = await apriPartita780(b, srv.address().port, { name: c.n }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(c => {
      window.__CPM_FORCE_OUTCOME = c.o; window.__CPM_FORCE_KIND = c.k || undefined;
      window.__M2268 = { r: 0, ch: 0, fr: [], names: null, tick(S) {
        const M = this, ph = window.__CPM_PHASE(); if (!/^hl_/.test(ph)) return; window.__CPM_DT60 = 1; if (ph === 'hl_result') M.r++; if (ph === 'hl_choose' && ++M.ch === (c.ch || 60)) setTimeout(() => { window.__R2268 = 1; window.__CPM_RESOLVE(0); }, 0);/* [giro 3568] si sceglie a un fotogramma fisso della scena: prima decideva la sonda ogni 0,35 s veri, e sotto carico gi6 cambiava strada (D rosso 9,1 o 4,3) */
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return; S.updateMatrixWorld(true);
        let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const bs = os.filter(o => /^(pelvis|(upperarm|lowerarm|thigh|calf|foot)_[lr])$/.test(o.name)); if (!M.names) M.names = bs.map(o => o.name);
        const e = bs.find(o => o.name === 'pelvis').matrixWorld.elements, q = new window.THREE.Quaternion();
        M.fr.push({ ph, g: av._gName || '', ry: av.root.rotation.y, p: [e[12], e[13], e[14]], q: bs.map(o => { q.copy(o.quaternion).normalize(); return [q.x, q.y, q.z, q.w]; }) }); } };
      window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(c.g, true);
    }, c);
    const t0 = Date.now();
    while (Date.now() - t0 < 170000) { await sleep(350);
      const s = await page.evaluate(() => { const f = window.__CPM_PHASE(), M = window.__M2268; if (f === 'hl_result') window.__R2268 = 1; return { f, r: M.r }; });
      if (s.f !== 'hl_choose' && s.f !== 'hl_result') await page.mouse.click(200, 470).catch(() => {}); if (s.r > 600 || (s.f === 'playing' && s.r > 30)) break; }
    const m = await page.evaluate(() => ({ N: __M2268.names, F: __M2268.fr, err: __M2268.err }));
    return misura(m.N, m.F, m.err);
  } catch (e) { return { err: String(e).slice(0, 160) }; } finally { await page.close().catch(() => {}); }
}
function misura(N, F, err) {
  if (!N || F.length < 150) return { err: err || 'pochi fotogrammi ' + (F && F.length) };
  const w = F.map((f, i) => i ? f.q.map((q, k) => { const p = F[i - 1].q[k]; return 2 * Math.acos(Math.min(1, Math.abs(q[0] * p[0] + q[1] * p[1] + q[2] * p[2] + q[3] * p[3]))) * 57.2958; }) : f.q.map(() => 0));
  const ix = re => N.map((n, i) => re.test(n) ? i : -1).filter(i => i >= 0), GA = ix(/thigh|calf/), GP = ix(/thigh|calf|foot/), BR = ix(/arm/);
  const rs = F.findIndex(f => f.ph === 'hl_result'); let fine = -1; for (let i = rs + 20; i < F.length; i++) if (F[i - 1].g && !F[i].g) { fine = i; break; }
  if (rs < 40 || fine < 0 || F.length < fine + 60) return { err: `gesto non visto (esito ${rs}, fine ${fine}, fotogrammi ${F.length})` };
  let A = 0, B = 0, C = 0, D = 0, E = 0; const v = i => Math.hypot(F[i].p[0] - F[i - 1].p[0], F[i].p[1] - F[i - 1].p[1], F[i].p[2] - F[i - 1].p[2]) * 60;
  for (let i = 31; i < rs - 1; i++) for (const k of GA) A = Math.max(A, w[i][k]);
  for (let i = fine + 1; i < F.length - 1; i++) if (GP.some(k => w[i][k] > 25 && w[i][k] - Math.max(w[i - 1][k], w[i + 1][k]) > 10)) B++;
  for (let i = fine; i < fine + 20; i++) for (const k of BR) C = Math.max(C, w[i][k]);
  for (let i = fine; i < fine + 40; i++) { D = Math.max(D, Math.abs(v(i) - v(i - 1))); let d = F[i].ry - F[i - 1].ry; d = Math.atan2(Math.sin(d), Math.cos(d)); E = Math.max(E, Math.abs(d) * 60); }
  return { A, B, C, D, E, n: F.length };
}
const med = a => { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const braccio = async rosso => { const o = [], q = CASI.slice(); await Promise.all([0, 1].map(async () => { while (q.length) { const c = q.shift(); let x = await scena(c, rosso); if (x.err) x = await scena(c, rosso);/* una ripetizione */
  x.g = c.g; o.push(x); console.log(`  ${rosso ? 'rosso' : 'verde'} gi${c.g} ${c.o}: ${x.err ? 'NON GIUDICATA ' + x.err : 'A ' + x.A.toFixed(1) + ' · B ' + x.B + ' · C ' + x.C.toFixed(1) + ' · D ' + x.D.toFixed(2) + ' · E ' + x.E.toFixed(1)}`); } }));
  if (o.some(x => x.err)) return null;
  return { A: med(o.map(x => x.A)), B: (L => L.reduce((s, x) => s + x.B, 0) / L.length)(rosso ? o.filter(x => x.g !== 6 && x.g !== 70) : o),/* [giro 3699] nel rosso gli scatti si vedono dopo le parate di gi1, gi3 e gi97 (4-7, 2, 2); nei tiri fuori di gi6 e gi70 vanno da 0 a 9 a caso e la media ballava attorno alla soglia, che resta 2,5 */ C: (rosso ? Math.min : Math.max)(...o.filter(x => x.g === 1 || x.g === 6 || (!rosso && x.g === 70)).map(x => x.C)), D: Math.max(...o.map(x => x.D)), E: Math.max(...o.map(x => x.E)) }; };
const SV = { A: 11, B: 1.25, C: 18, D: 4, E: 4 }, SR = { A: 13, B: 2.5, C: 30, D: 8, E: 7 }, solo = process.env.CPM_BRACCIO || ''; const motivi = [];
for (const r of [false, true]) { if (solo && solo !== (r ? 'rosso' : 'verde')) continue; let m = await braccio(r); if (r && m && Object.keys(SR).some(k => m[k] < SR[k])) { console.log('  braccio rosso sotto soglia: una ripetizione, vale il massimo delle due corse'); const n = await braccio(r); if (n) for (const k in n) m[k] = Math.max(m[k], n[k]); }
  if (!m) { motivi.push(`braccio ${r ? 'rosso' : 'verde'} non giudicato`); continue; }
  for (const k in SV) if (r ? m[k] < SR[k] : m[k] > SV[k]) motivi.push(`${r ? 'rosso' : 'verde'} ${k} ${m[k].toFixed(2)} (soglia ${r ? '>= ' + SR[k] : '<= ' + SV[k]})`);
  console.log(`${r ? 'ROSSO' : 'VERDE'}: ${Object.entries(m).map(([k, x]) => k + ' ' + x.toFixed(2)).join(' · ')}`); }
await b.close(); srv.close();
console.log(motivi.length ? '❌ portiere-fluido-2268: ' + motivi.join(' | ') : '✅ portiere-fluido-2268');
process.exit(motivi.length ? 1 : 0);
