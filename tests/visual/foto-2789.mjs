#!/usr/bin/env node
/* [giro 2789] SONDA (non guardiano): foto della riunione tecnica. Uso: node foto-2789.mjs <nome> '<props>' '<scatti>'
   props = {liv 1-3, dove 'casa'|'hotel', lato 1|-1, vr, opp (indice), casa (colore), nome, av} · scatti = [{p:passo,t:secondi,c:[x,y,z,mx,my,mz]}…]. CPM_VP=412x480 · CPM_DSF=1 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/foto-2789/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const nome = process.argv[2] || 'a', X = JSON.parse(process.argv[3] || '{}'), S = JSON.parse(process.argv[4] || '[{"p":0,"t":1}]');
const [vw, vh] = (process.env.CPM_VP || '412x480').split('x').map(Number);
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: +(process.env.CPM_DSF || 1) })).newPage(); await installCdnRoutes(page);
if (process.env.CPM_AA === '0') await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, o) { return g.call(this, t, /webgl/.test(t) ? { ...(o || {}), antialias: false } : o); }; });/* bordi senza antialias, come dopo una perdita del contesto */
if (process.env.CPM_GUASTO) await page.addInitScript(() => { window.__CPM_DISCO3034 = 1; });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
await page.evaluate(() => { const O = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new O(o), f = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 8) window.__SC = s; return f(s, c); }; return r; }; });
const monta = () => page.evaluate(([X, s0]) => {
  Object.assign(window, X.flags || {});/* braccio rosso: {"flags":{"__CPM_NO_G3927":1}} */
  window.__CPM_R2789_T = s0.t; window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; document.getElementById('root').style.display = 'none';
  const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
  const A = eval('CLUBS'), C = A.filter(c => c.lg === A[0].lg), me = { ...C[0], ...(X.casa ? { c: X.casa } : {}), ...(X.c2 ? { c2: X.c2 } : {}) }, o = C[X.opp || 3];
  const P = { club: me, season: 3, week: 20, proStatus: 'pro', name: X.nome || 'Marco Ferrante', coach: { name: X.mister || 'Ezio Marangoni' }, standings: C.map((c, i) => ({ id: c.id, played: 18, pts: 40 - i, gf: 38 - i, ga: 14 + i, gd: 24 - 2 * i })) };
  const d = window.__D = { ...eval('dati2789')(P, { type: 'league', opponentId: o.id, isHome: X.dove !== 'hotel' }, o, { tipo: 'big', etichetta: 'Big match' }, null), compagni: ['Dario Lenzi', 'Marek Holub', 'Tiago Moura', 'Sam Okoye', 'Luca Berti'], passo: s0.p };
  if (X.liv) d.liv = X.liv; if (X.lato) d.lato = X.lato; if (X.chi) d.chiavi = d.chiavi.map((q, i) => ({ ...q, ...X.chi[i] }));
  window.__R = ReactDOM.createRoot(el); window.__R.render(React.createElement(eval('StaffStage2576'), { tipo: 'riunione', liv: d.liv, club: me, avatarId: X.av ?? 3, nome: P.name, heroNum: 9, val: { riunione: d } }));
  return { passi: d.passi.map(p => p.titolo + ': ' + p.testo), prof: d.prof, chi: d.chiavi.map(q => q.ruolo) };
}, [X, S[0]]);
const avvolgi = () => page.evaluate(() => { const O = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new O(o), f = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 8) window.__SC = s; return f(s, c); }; return r; }; });
let info = await monta();
if (process.env.CPM_GUASTO) {/* seconda apertura del gioco con le trame gia' sul disco, e la lettura che non riesce */
  await page.waitForFunction(() => window.__CPM_S2576 && window.__CPM_S2576.pronta, null, { timeout: 120000 }).catch(() => {}); let u = -1; for (let i = 0; i < 40; i++) { await sleep(1500); const n = await page.evaluate(() => window.__CPM_W3478.scritte); if (n > 0 && n === u) break; u = n; } console.log('scritte', u);
  await page.reload({ waitUntil: 'load' }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(5000); if (process.env.CPM_GUASTO === '1') console.log('rotte', await page.evaluate(() => { const M = eval('_M3478').chiavi; for (const v of M.values()) v.png = new Blob(['x'], { type: 'image/png' }); return M.size; })); await avvolgi(); info = await monta(); }
await page.waitForFunction(() => window.__CPM_S2576 && (window.__CPM_S2576.pronta || window.__CPM_S2576.err), null, { timeout: 120000 }).catch(() => {}); await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 }).catch(() => {}); await sleep(800);
for (let i = 0; i < S.length; i++) { await page.evaluate(s => { window.__D.passo = s.p; window.__CPM_R2789_T = s.t; window.__CPM_S2576_C = s.c || null; window.__CPM_S2576_T = s.T != null ? s.T : null; }, S[i]); await sleep(+(process.env.CPM_POSA || 1300)); await page.evaluate(() => { const c = document.querySelector('canvas'); if (c) c.style.filter = 'none'; }); await page.screenshot({ path: decodeURIComponent(new URL(`${nome}-${i}.jpg`, OUT).pathname), type: 'jpeg', quality: 88 }); }
if (process.env.CPM_EVAL) console.log(JSON.stringify(await page.evaluate(process.env.CPM_EVAL)));
const st = await page.evaluate(() => ({ err: window.__CPM_S2576.err, corpi: window.__CPM_S2576.corpi, fot: window.__CPM_S2576.fotogrammi, bocca: window.__CPM_S2576.bocca2791, ed: window.__CPM_S2576.errDopo, eg: window.__CPM_S2576.err3927, ea: window.__CPM_S2576.errAgg, es: window.__CPM_S2576.errStaff })); console.log(nome, JSON.stringify(st), JSON.stringify(info), pe.join(' | '));
await b.close(); srv.close();
