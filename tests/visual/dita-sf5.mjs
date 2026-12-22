#!/usr/bin/env node
/* [scene fuori partita · pezzo SF5, Antonio 16/12 «occhio alle mani, al numero di dita»] GUARDIANO: DITA DEL MISTER SEDUTO IN UFFICIO.
   Misura sulle ossa disegnate (UfficioStage862, 412x915, 12 s): apertura fra indice e mignolo (angolo delle prime falangi) di entrambe le mani.
   VERDE: apertura <= AP_MAX gradi su entrambe le mani, pelle delle mani sopra il piano della scrivania (testimone __CPM_UFF862.mani1026: fra -0,5 e +3 cm), nessun errore.
   ROSSO (window.__CPM_NO_GSF5 = dita a ventaglio del giro 1026, 29,5 gradi) deve fallire. Primi piani delle mani in out/dita-sf5/. CPM_SOLO=verde|rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const OUT = new URL('./out/dita-sf5/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const DSF = +(process.env.CPM_DSF || 2), AP_MAX = 18, SOLO = process.env.CPM_SOLO || '';
const CLUB = { id: 'provasf5', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const srv = await startServer(); const b = await launchBrowser();
async function misura(rosso) { const TAG = rosso ? 'rosso' : 'verde', FL = rosso ? { __CPM_NO_GSF5: 1 } : {};
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: DSF }); const page = await ctx.newPage(); await installCdnRoutes(page);
const errori = []; page.on('pageerror', e => errori.push(String(e.message || e).slice(0, 160)));
await page.addInitScript(f => { for (const k in f) window[k] = f[k]; }, FL);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
await page.evaluate(c => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { window.__SC5 = s; window.__CM5 = cm; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
  document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;overflow:hidden;background:#000'; document.body.appendChild(el);
  ReactDOM.createRoot(el).render(React.createElement(UfficioStage862, { club: c, coachName: 'Rinaldi', tema: 'fiducia' })); }, CLUB);
await page.waitForFunction(() => !!window.__SC5, null, { timeout: 90000 }).catch(() => {}); await sleep(+(process.env.CPM_WAIT || 12000));
const m = await page.evaluate(() => { const T = THREE, v = new T.Vector3(), w = new T.Vector3(), u = new T.Vector3(); let sk = null;
  window.__SC5.traverse(o => { if (sk || !o.isSkinnedMesh || !o.visible) return; let r = o; while (r.parent && r.parent.type !== 'Scene') r = r.parent; const ch = r.userData && r.userData.chi240; if (ch && ch.tipo === 'mister' && o.skeleton.bones.some(x => x.name === 'hand_r')) sk = o.skeleton; });
  if (!sk) return null; const B = {}; sk.bones.forEach(x => B[x.name] = x); const cm = window.__CM5; cm.updateMatrixWorld(true);
  const dir = (a, b2) => { B[a].getWorldPosition(v); B[b2].getWorldPosition(w); return w.clone().sub(v).normalize(); };
  const ang = (p, q) => +(Math.acos(Math.max(-1, Math.min(1, p.dot(q)))) * 57.2958).toFixed(1);
  const R = {}; const scr = [];
  for (const s of ['l', 'r']) { const f = ['index', 'middle', 'ring', 'pinky'];
    const apertura = ang(dir('index_01_' + s, 'index_02_' + s), dir('pinky_01_' + s, 'pinky_02_' + s));
    const piega = f.map(n => +(ang(dir(n + '_01_' + s, n + '_02_' + s), dir(n + '_02_' + s, n + '_03_' + s)) + ang(dir('hand_' + s, 'middle_01_' + s), dir(n + '_01_' + s, n + '_02_' + s))).toFixed(1));
    const pollice = ang(dir('thumb_01_' + s, 'thumb_03_' + s), dir('index_01_' + s, 'index_03_' + s));
    R[s] = { apertura, piega, pollice }; B['hand_' + s].getWorldPosition(u); u.project(cm); scr.push([(u.x + 1) / 2 * 412, (1 - u.y) / 2 * 915]); }
  return { R, scr, mani: window.__CPM_UFF862 && window.__CPM_UFF862.mani1026 }; });
await page.screenshot({ path: OUT + TAG + '-tutto.jpg', type: 'jpeg', quality: 85 });
if (m && m.scr) { let k = 0; for (const [cx, cy] of m.scr) { const W = 130, H = 95;
  await page.screenshot({ path: OUT + TAG + '-mano' + (k++) + '.jpg', type: 'jpeg', quality: 90, clip: { x: Math.max(0, Math.min(412 - W, cx - W / 2)), y: Math.max(0, cy - H / 2), width: W, height: H } }); } }
await ctx.close(); return { m, errori }; }
let ok = true;
for (const rosso of [false, true]) { if (SOLO === (rosso ? 'verde' : 'rosso')) continue; const { m, errori } = await misura(rosso), msg = [];
  if (!m || !m.R || !m.mani) msg.push('mani non misurate (non giudicato)'); else { const ap = [m.R.l.apertura, m.R.r.apertura], p = m.mani;
    if (!(Math.max(...ap) <= AP_MAX)) msg.push(`dita a ventaglio ${ap.join('/')} gradi > ${AP_MAX}`);
    if (!(p.nv >= 3)) msg.push('pelle non misurata'); else { if (p.pelle < -0.005) msg.push(`pelle ${p.pelle} m nel piano`); if (p.pelleMax > 0.03) msg.push(`mani sollevate ${p.pelleMax} m`); } }
  if (errori.length) msg.push('errori di pagina ' + errori[0]);
  console.log(rosso ? 'rosso' : 'verde', JSON.stringify(m && { R: m.R, pelle: m.mani && m.mani.pelle }), msg.length ? (rosso ? 'ROSSO (atteso): ' : 'ROSSO: ') + msg.join('; ') : (rosso ? 'VERDE (NON atteso)' : 'VERDE'));
  if (rosso ? !msg.length : msg.length) ok = false; }
await b.close(); srv.close(); console.log(ok ? 'ESITO: VERDE' : 'ESITO: ROSSO'); process.exit(ok ? 0 : 1);
