/* [giro 1345 · PO-1572, Antonio 22/12 23:24 «Eroe passeggia sul posto senza senso in alcune scene 3d come scambio maglia e festeggiamenti»]
   GUARDIANO (e sonda): PASSI SUL POSTO DAL FISCHIO FINALE, CERIMONIA E SCAMBIO DI MAGLIA COMPRESI. Partita vera (apriPartita780, autoplay fino
   al gioco, poi __CPM_FINE868(2,1)), corpi accesi, 412 x 915, la cerimonia NON si salta per CPM_SALTA_CER secondi. A ogni fotogramma disegnato
   si leggono bacino, piedi e angolo del ginocchio di OGNI scheletro visibile. Finestra di 1,5 s «sul posto» = bacino netto < 0,15 m e piede
   con strada > 0,25 m o almeno 2 alzate di 4 cm; si contano solo quelle con il corpo dentro l'inquadratura.
   Il difetto si vede coi corpi di RISERVA: CPM_BLOCCA='cgtrader-review' rifiuta i corpi completi (come un telefono su cui non arrivano) e la
   partita usa il corpo «regular» con la sua idle. Giudice: CPM_MAX=n (esce 1 se le finestre sul posto in quadro sono piu' di n) o
   CPM_MIN=n (esce 1 se sono meno di n: e' il braccio rosso, CPM_FLAGS='{"__CPM_NO_G1345":1}'). CPM_FILM=dir salva i fotogrammi della
   cerimonia. Senza giudice stampa solo le misure (anche ginocchia/bacino). */
import fs from 'node:fs';
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const FLAGS = process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : {};
const SALTA = +(process.env.CPM_SALTA_CER || 14) * 1000;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = p => (process.env.CPM_BLOCCA ? p.route(new RegExp(process.env.CPM_BLOCCA), r => r.abort()) : Promise.resolve()).then(() => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_REC = true; window.__CPM_SI868 = 1; window.__CPM_FORZA868 = 1; window.__CPM_CER_HOLD = 1; Object.assign(window, f); localStorage.setItem('cpm-match-speed', '2');
  const aggancia = () => { if (!window.THREE || !THREE.WebGLRenderer || THREE.WebGLRenderer.__p1344) return false; const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r);
    const v = new THREE.Vector3(), M = new THREE.Matrix4();
    r.render = function (s, c) { const out = R(s, c); try { const L = window.__P1344; if (L && L.on && s && s.isScene) { const ph = window.__CPM_PHASE ? window.__CPM_PHASE() : '?'; const t = performance.now(); const row = { t, ph, k: [] }; const visti = new Set();
      s.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton || visti.has(o.skeleton)) return; visti.add(o.skeleton); for (let p = o; p; p = p.parent) if (!p.visible) return; const B = {}; for (const bn of o.skeleton.bones) B[bn.name] = bn; if (!B.pelvis || !B.foot_l || !B.foot_r) return;
        const P = n => { B[n].getWorldPosition(v); return [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)]; }; const pe = P('pelvis'); v.set(pe[0], pe[1], pe[2]).project(c);
        let id = o.skeleton.__id1344; if (!id) id = o.skeleton.__id1344 = ++L.n; let eroe = 0; for (let p = o; p; p = p.parent) if (p._isHero || (p.userData && (p.userData.eroe || (p.userData.chi240 && p.userData.chi240.ruolo === 'eroe')))) eroe = 1;/* [mani e fluidita' 23/12] nelle cerimonie l'eroe si dichiara con chi240.ruolo: prima risultava sempre 0 */
        const ang = (a, b2, c2) => { const u = [a[0] - b2[0], a[1] - b2[1], a[2] - b2[2]], w = [c2[0] - b2[0], c2[1] - b2[1], c2[2] - b2[2]]; const d = Math.hypot(...u) * Math.hypot(...w) || 1; return Math.round(Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / d))) * 180 / Math.PI); };
        const gl = B.thigh_l && B.calf_l ? ang(P('thigh_l'), P('calf_l'), P('foot_l')) : 0, gr = B.thigh_r && B.calf_r ? ang(P('thigh_r'), P('calf_r'), P('foot_r')) : 0;
        row.k.push([id, pe, P('foot_l'), P('foot_r'), [+v.x.toFixed(2), +v.y.toFixed(2)], eroe, gl, gr]); }); L.rows.push(row); if (L.rows.length > 6000) L.rows.shift(); } } catch (_e) {} return out; }; return r; };
    N.prototype = O.prototype; for (const k of Object.keys(O)) try { N[k] = O[k]; } catch (_e) {} N.__p1344 = 1; THREE.WebGLRenderer = N; return true; };
  let g = 0; const iv = setInterval(() => { if (aggancia() || ++g > 4000) clearInterval(iv); }, 5);
}, FLAGS));
const { page } = await apriPartita780(b, port, { skipLoadAll: true, name: 'Maglia868' }, { viewport: { width: 412, height: 915 }, prepara });
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
await page.evaluate(() => { window.__P1344 = { on: true, rows: [], n: 0 }; });
if (+process.env.CPM_CPU > 1) { const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPM_CPU }); }
if (process.env.CPM_CER) { console.log('cer', await page.evaluate(c => { window.__CPM_FORCE_CEREMONY(JSON.parse(c)); return 1; }, process.env.CPM_CER)); await sleep(+(process.env.CPM_DUR || 40) * 1000); }
else console.log('fine', await page.evaluate(() => window.__CPM_FINE868(2, 1)));
const t0 = Date.now(); let tc = -1; const fasi = [];
while (!process.env.CPM_CER && Date.now() - t0 < 240000) {
  const o = await page.evaluate(() => ({ ph: window.__CPM_PHASE(), f: !!document.querySelector('[data-cpm="maglia868"]'), n: (window.__CPM_F1025 || []).length }));
  if (!fasi.length || fasi[fasi.length - 1][1] !== o.ph + (o.f ? '+maglia' : '')) fasi.push([Math.round((Date.now() - t0) / 1000), o.ph + (o.f ? '+maglia' : '')]);
  if (process.env.CPM_FILM && o.ph === 'ceremony' && Date.now() - t0 < 40000) { const pt = await page.evaluate(() => Math.round(performance.now())); await page.screenshot({ path: `${process.env.CPM_FILM}/${pt}.jpg`, type: 'jpeg', quality: 70 }); }
  if (o.ph === 'ceremony' && !o.f) { if (tc < 0) tc = Date.now(); if (Date.now() - tc > SALTA) { if (process.env.CPM_FOTO_CER) await page.screenshot({ path: '/tmp/cer1344.png' }); await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /^Salta/.test((e.textContent || '').trim())); if (x) x.click(); }); tc = Date.now() + 1e9; } }
  if (o.ph === 'ended') break; if (fasi.some(f => /maglia/.test(f[1])) && !o.f && Date.now() - t0 > 30000) break;
  await sleep(500);
}
const rows = await page.evaluate(() => window.__P1344.rows);
console.log('fasi', JSON.stringify(fasi), 'righe', rows.length);
// finestre di 1,5 s per scheletro e fase
const per = new Map(); for (const r of rows) for (const k of r.k) { const id = k[0]; if (!per.has(id)) per.set(id, []); per.get(id).push([r.t, r.ph, ...k.slice(1)]); }
const casi = [], ginoc = [];
for (const [id, L] of per) { let i = 0; while (i < L.length) { let j = i; while (j < L.length && L[j][0] - L[i][0] < 1500) j++; if (j - i >= 4 && L[j - 1][0] - L[i][0] > 1000) { const A = L.slice(i, j); const d = (a, c) => Math.hypot(a[0] - c[0], a[2] - c[2]);
      const netto = d(A[0][2], A[A.length - 1][2]); let strada = 0, alz = 0; for (const fi of [3, 4]) { let s = 0, low = 9, su = false, n = 0; for (let q = 1; q < A.length; q++) s += d(A[q][fi], A[q - 1][fi]); for (const a of A) low = Math.min(low, a[fi][1]); for (const a of A) { const up = a[fi][1] > low + 0.04; if (up && !su) n++; su = up; } strada = Math.max(strada, s); alz = Math.max(alz, n); }
      const sch = A[Math.floor(A.length / 2)][5]; const dentro = Math.abs(sch[0]) < 1 && Math.abs(sch[1]) < 1;
      const gL = A.map(a => a[7]), gR = A.map(a => a[8]); const rg = x => Math.max(...x) - Math.min(...x); const yb = rg(A.map(a => a[2][1]));
      let alt = 0, prev = 0; for (const a of A) { const s2 = Math.sign((a[7] - a[8]) / 4 | 0); if (s2 && s2 !== prev) { if (prev) alt++; prev = s2; } }
      ginoc.push({ id, t0: Math.round(A[0][0]), t1: Math.round(A[A.length-1][0]), ph: A[0][1], ginL: rg(gL), ginR: rg(gR), alt, yb: +yb.toFixed(3), netto: +netto.toFixed(2), dentro, eroe: A[0][6], sch });
      if (netto < 0.15 && (strada > 0.25 || alz >= 2)) casi.push({ id, ph: A[0][1], t: Math.round((A[0][0] - rows[0].t) / 100) / 10, netto: +netto.toFixed(2), strada: +strada.toFixed(2), alz, sch, dentro, eroe: A[0][6] }); }
    i = j; } }
const sint = {}; for (const c of casi) { const k = c.ph + (c.eroe ? ' EROE' : '') + (c.dentro ? '' : ' fuori'); sint[k] = (sint[k] || 0) + 1; }
console.log('finestre sul posto', JSON.stringify(sint)); console.log(JSON.stringify(casi.filter(c => c.dentro).slice(0, 25)));
fs.mkdirSync('out/passi-riserva-1345', { recursive: true }); fs.writeFileSync(`out/passi-riserva-1345/${process.env.CPM_TAG || 'misura'}.json`, JSON.stringify({ fasi, casi, ginoc }));
const g2 = ginoc.filter(g => g.dentro && g.netto < 0.15 && (g.alt >= 2 || Math.max(g.ginL, g.ginR) > 12 || g.yb > 0.03));
const byId = {}; for (const g of g2) { const k = g.id + (g.eroe ? 'E' : ''); (byId[k] = byId[k] || []).push(`${g.ph}:L${g.ginL}/R${g.ginR} alt${g.alt} y${g.yb}`); }
console.log('ginocchia/bacino mossi da fermo', JSON.stringify(Object.fromEntries(Object.entries(byId).map(([k, v]) => [k, v.length + ' ' + v.slice(0, 3).join(' | ')]))));
await b.close(); srv.close();
const nQ = casi.filter(c => c.dentro && c.ph === 'ceremony').length; const fin = fasi.some(f => /ceremony/.test(f[1]));
if (process.env.CPM_MAX || process.env.CPM_MIN) {
  const okG = fin && (process.env.CPM_MAX ? nQ <= +process.env.CPM_MAX : nQ >= +process.env.CPM_MIN);
  console.log(`passi-riserva-1345 ${process.env.CPM_MIN ? '(braccio rosso) ' : ''}finestre sul posto in quadro nella cerimonia: ${nQ}${fin ? '' : ' · NON GIUDICATO: la cerimonia non e\' partita'} → ${okG ? 'VERDE' : 'ROSSO'}`); process.exit(okG ? 0 : 1); }
