#!/usr/bin/env node
/* [giro 2041 · PO-2268] SONDA: LA ZONA MISTA SU OGNI SCHERMO. Apre l'intervista settimanale col gancio forceInterview('weekly') (salvataggio
   settimana 35, corpi accesi) a ogni misura di CASI (LxAxTESTO, es. 412x915x30) e in cinque istanti proietta testa, mani e spalle dei corpi
   della scena: fuori dalla tela visibile, o sotto il foglio/un testo/un tasto. Poi il foglio: ultima risposta raggiungibile, scena sopra il
   foglio. Foto out/zm-2041-<caso>.png. Uso dal ramo che ha la zona mista (zona-mista-2048.mjs). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = false, FOTO = process.env.CPM_FOTO === '0' ? '' : '1', FL = process.argv.includes('--rosso') ? '__CPM_NO_G2041' : '', GIUDICA = process.argv.includes('--giudica') || !!FL;
const PRO = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8'));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const nomeClub = d => d.player.club.n;
async function apri(w, h, tg, u18) {
  const save = u18 ? { ...PRO, player: { ...PRO.player, proStatus: 'u18', club: { ...PRO.player.club, isU18: true, n: nomeClub(PRO) + ' U18' } } } : PRO;
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page); page._err = []; page.on('pageerror', e => page._err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, t, r, fl]) => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2048 = 1; if (fl) window[fl] = 1; if (!sessionStorage.getItem('g2048')) { localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); localStorage.setItem('cpm-testo-grande', t); sessionStorage.setItem('g2048', '1'); }
    const W = window.__R2041 = { sc: null, cam: null, rr: null }; const tenta = () => { if (typeof THREE === 'undefined' || !THREE.WebGLRenderer || THREE.WebGLRenderer.__w2041) return false;
    const Orig = THREE.WebGLRenderer; const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && c && c.isPerspectiveCamera && rr.domElement.closest && rr.domElement.closest('[data-cpm-scena="zonamista2048"]')) { W.sc = s; W.cam = c; W.rr = rr; } return Or(s, c); }; return rr; };
    N.prototype = Orig.prototype; N.__w2041 = true; THREE.WebGLRenderer = N; return true; }; const iv = setInterval(() => { if (tenta()) clearInterval(iv); }, 5);
    const G = HTMLCanvasElement.prototype.getContext; window.__ctx2048 = []; HTMLCanvasElement.prototype.getContext = function (k, ...a) { const c = G.call(this, k, ...a); if (c && /webgl/.test(k) && !window.__ctx2048.includes(c)) window.__ctx2048.push(c); return c; }; }, [save, String(tg), ROSSO, FL || process.env.CPM_FLAG || '']);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(500);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click());
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.forceInterview, null, { timeout: 60000 }); await sleep(1500);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss(); } catch (_e) {} }); await sleep(300);
  await page.evaluate(() => window.__CPM_CAREER.forceInterview('weekly'));
  await page.waitForFunction(() => document.querySelectorAll('[data-cpm="risposte1431"] button').length > 1, null, { timeout: 20000 }).catch(() => {});
  return page;
}
const foglio = p => p.evaluate(() => { const c = document.querySelector('[data-cpm="intervista231"] .cpm-pan150'), bt = [...document.querySelectorAll('[data-cpm="risposte1431"] button')], z = document.querySelector('[data-cpm-scena="zonamista2048"]'); if (!c || bt.length < 2) return null;
  const u0 = bt[bt.length - 1].getBoundingClientRect().bottom; c.scrollTop = 1e5; const r = c.getBoundingClientRect(), u = bt[bt.length - 1].getBoundingClientRect(); c.scrollTop = 0; return { H: innerHeight, top: Math.round(r.top), bot: Math.round(r.bottom), u0: Math.round(u0), u: Math.round(u.bottom), n: bt.length, scena: z ? Math.round(z.getBoundingClientRect().height) : 0 }; });

const pronta = p => p.waitForFunction(() => window.__CPM_ZM2048 && window.__CPM_ZM2048.pronta && window.__CPM_ZM2048.t > 0.4, null, { timeout: 90000 }).then(() => true, () => false);
const tagli = p => p.evaluate(() => { const W = window.__R2041; if (!W || !W.sc) return null; const cam = W.cam, rc = W.rr.domElement.getBoundingClientRect(); cam.updateMatrixWorld(true);
  const vis = { l: Math.max(0, rc.left), t: Math.max(0, rc.top), r: Math.min(innerWidth, rc.right), b: Math.min(innerHeight, rc.bottom) };
  const L = []; const fg = document.querySelector('[data-cpm="intervista231"] .cpm-pan150'); if (fg) { const r = fg.getBoundingClientRect(); L.push([r.left, r.top, r.right, r.bottom, 'foglio']); }
  for (const e of document.querySelectorAll('[data-cpm="intervista231"] *')) { if (e.closest('[data-cpm-scena]') || (fg && fg.contains(e))) continue; const t = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!t && !e.matches('button')) continue;
    if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue; const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2) L.push([r.left, r.top, r.right, r.bottom, (e.innerText || '').replace(/\s+/g, ' ').slice(0, 30)]); }
  const V = new THREE.Vector3(); const out = []; const visti = new Set();
  W.sc.traverse(q => { if (!q.isSkinnedMesh || !q.skeleton) return; for (let p = q; p; p = p.parent) if (p.visible === false) return; const b0 = q.skeleton.bones[0]; if (visti.has(b0)) return; visti.add(b0);
    const o = { chi: q.skeleton.bones.length, testa: null, mani: [], spalle: [] };
    for (const bn of q.skeleton.bones) { const k = /head$/i.test(bn.name) ? 'testa' : (/hand$|hand_[lr]$/i.test(bn.name) && !/thumb|index|middle|ring|pinky/i.test(bn.name)) ? 'mani' : (/(upperarm|clavicle|shoulder)(_[lr])?$/i.test(bn.name) && !/twist/i.test(bn.name)) ? 'spalle' : null; if (!k) continue;
      bn.getWorldPosition(V); V.project(cam); let st; if (V.z > 1) st = 'dietro'; else { const x = rc.left + (V.x + 1) / 2 * rc.width, y = rc.top + (1 - V.y) / 2 * rc.height;
        st = (x < vis.l || x > vis.r || y < vis.t || y > vis.b) ? 'fuori' : (L.find(r => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) || [, , , , 'ok'])[4]; }
      if (k === 'testa') o.testa = st; else o[k].push(st); }
    out.push(o); });
  return { tela: [rc.left, rc.top, rc.width, rc.height].map(Math.round), inq: window.__CPM_ZM2048 && window.__CPM_ZM2048.inq, corpi: out }; });
const CASI = (process.env.CASI || '412x915x0,412x915x30,360x640x30,915x412x0,740x360x0,820x1180x0,1180x820x0,384x758x0').split(',');
const ris = {};
for (const c of CASI) { const [w, h, tg] = c.split('x'); const p = await apri(+w, +h, tg, false); const ok = await pronta(p); await sleep(800); const f = await foglio(p); const T = [];
  for (let i = 0; i < 5; i++) { T.push(await tagli(p)); if (i === 2) await p.screenshot({ path: `out/zm-2041-${c}.png` }); await sleep(900); }
  const prob = []; for (const t of T) for (const o of (t && t.corpi) || []) { for (const [k, v] of [['testa', [o.testa]], ['mano', o.mani], ['spalla', o.spalle]]) for (const s of v) if (s && s !== 'ok') prob.push(k + ':' + s); }
  const cnt = {}; prob.forEach(x => cnt[x] = (cnt[x] || 0) + 1);
  ris[c] = { pronta: ok, foglio: f, corpi: T.map(t => t && t.corpi.length), tela: T[0] && T[0].tela, problemi: cnt, err: p._err.slice(0, 2) };
  console.log(c, JSON.stringify(ris[c])); await p.close(); }
fs.writeFileSync('out/zm-2041.json', JSON.stringify(ris, null, 1)); await b.close(); srv.close();
/* [giro 2041] GIUDIZIO (--giudica, guardiano npm run zona-mista-2041): col telefono in orizzontale (largo almeno 1,25 volte l'altezza)
   nessuna testa, mano o spalla sotto il foglio o fuori dalla tela, scena alta almeno 150 px, ultima risposta raggiungibile; su ogni
   misura ultima risposta raggiungibile e zero errori di pagina. Il rosso (--rosso = __CPM_NO_G2041) deve trovare la striscia del 915x412. */
if (GIUDICA) { const g = [];
  for (const [c, r] of Object.entries(ris)) { const [w, h] = c.split('x').map(Number), f = r.foglio || {};
    if (!r.pronta) { g.push(c + ': zona mista non aperta'); continue; }
    if ((r.err || []).length) g.push(c + ': errori di pagina ' + r.err[0]);
    if (!(f.u <= f.H)) g.push(c + ': ultima risposta irraggiungibile (' + f.u + ' su ' + f.H + ')');
    if (w >= 1.25 * h) { const n = Object.values(r.problemi || {}).reduce((a, b) => a + b, 0); if (n) g.push(c + ': ' + n + ' parti dei corpi coperte ' + JSON.stringify(r.problemi)); if (!(f.scena >= 150)) g.push(c + ': scena alta ' + f.scena + ' px'); } }
  g.forEach(x => console.log('  ' + x));
  const esito = FL ? g.length > 0 : g.length === 0;
  console.log(`zona-mista-2041 [${FL ? 'rosso' : 'verde'}]: ${esito ? '✅' : '❌'} ${g.length} violazioni`); process.exit(esito ? 0 : 1); }
