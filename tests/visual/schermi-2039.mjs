#!/usr/bin/env node
/* [giro 2039 · PO-2266] SONDA: LA PARTITA SU SCHERMI ESTREMI E COL TELEFONO GIRATO. Corpi accesi. Per ogni scena forzata e ogni misura di
   schermo: nella SCELTA e durante l'ESITO (campioni ogni ~350 ms per ~5 s) proietta testa e piedi dell'eroe, il pallone e i due pali della
   porta piu' vicina al pallone; per ognuno dice se e' nel quadro della tela visibile e se un testo, un tasto o un riquadro opaco della
   pagina gli sta sopra (rettangoli veri). Misura anche l'altezza dell'eroe in frazione dell'altezza della tela.
   Modo GIRO (CPM_GIRO=1): scelta aperta in verticale (384x758), poi a meta' esito si gira in orizzontale (e viceversa) e si guarda se la
   tela copre di nuovo tutto lo schermo e se l'aspetto della camera segue la tela.
   Uso: CPM_GI="0,14" CPM_VPS="915x412,740x360,1180x820,820x1180,884x1104,412x960" node schermi-2039.mjs
   Foto e esito.json in out/schermi-2039<CPM_SUF>/ (CPM_FOTO=1 per tutte le foto). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/schermi-2039' + (process.env.CPM_SUF || '') + '/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const VPS = (process.env.CPM_VPS || '915x412,740x360,1180x820,820x1180,884x1104,412x960').split(',').map(s => s.split('x').map(Number));
const GI = (process.env.CPM_GI || '0,14,33,50,79,133,161,168').split(',').map(Number);
const GIRO = !!process.env.CPM_GIRO;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: VPS[0][0], height: VPS[0][1] } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
if (process.env.CPM_FLAGS) await page.addInitScript(f => Object.assign(window, f), JSON.parse(process.env.CPM_FLAGS));
await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1;
  const W = window.__R2039 = { sc: null, cam: null, rr: null }; const tenta = () => { if (typeof THREE === 'undefined' || !THREE.WebGLRenderer || THREE.WebGLRenderer.__w2039) return false;
    const Orig = THREE.WebGLRenderer; const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && c && c.isPerspectiveCamera) { W.sc = s; W.cam = c; W.rr = rr; } return Or(s, c); }; return rr; };
    N.prototype = Orig.prototype; N.__w2039 = true; THREE.WebGLRenderer = N; return true; };
  const iv = setInterval(() => { if (tenta()) clearInterval(iv); }, 5); });
await openMatch(page, port); await sleep(1500);
const misura = () => page.evaluate(() => { const W = window.__R2039; if (!W.sc || !W.cam || !W.rr) return null; const cam = W.cam, cv = W.rr.domElement, rc = cv.getBoundingClientRect(); cam.updateMatrixWorld(true);
  const vw = innerWidth, vh = innerHeight; const vis = { l: Math.max(0, rc.left), t: Math.max(0, rc.top), r: Math.min(vw, rc.right), b: Math.min(vh, rc.bottom) };
  const L = []; for (const e of document.querySelectorAll('body *')) { if (/^(CANVAS|SCRIPT|STYLE|svg|path|g)$/i.test(e.tagName)) continue; if (e.contains(cv)) continue;
    if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const tasto = e.matches('button,[role=button]'); const testo = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const cs = getComputedStyle(e); const bg = cs.backgroundColor; const al = (bg.match(/rgba?\(([^)]+)\)/) || [, '0,0,0,0'])[1].split(',').map(Number); const opaco = (al.length < 4 || al[3] >= 0.6) && !/^rgba\(0, 0, 0, 0\)$/.test(bg) && bg !== 'transparent';
    if (!tasto && !testo && !opaco) continue; const et = (tasto ? 'tasto: ' : opaco && !testo ? 'riquadro: ' : '') + ((e.getAttribute('data-cpm') ? '[' + e.getAttribute('data-cpm') + '] ' : '') + (e.innerText || '')).replace(/\s+/g, ' ').slice(0, 44);
    const rs = (tasto || opaco) ? [e.getBoundingClientRect()] : [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).flatMap(n => { const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()]; });
    for (const r of rs) if (r.width >= 2 && r.height >= 2 && r.width * r.height < vw * vh * 0.7) L.push([r.left, r.top, r.right, r.bottom, et, e.tagName + '.' + String(e.className || '').slice(0, 30) + ' ' + (e.getAttribute('style') || '').slice(0, 60)]); }
  const V = new THREE.Vector3(), A = new THREE.Vector3();
  const px = p => { V.copy(p).project(cam); if (V.z > 1) return null; return [rc.left + (V.x + 1) / 2 * rc.width, rc.top + (1 - V.y) / 2 * rc.height]; };
  const stato = (p, pad = 0) => { const t = px(p); if (!t) return { q: 'dietro' }; const dentro = t[0] >= vis.l + pad && t[0] <= vis.r - pad && t[1] >= vis.t + pad && t[1] <= vis.b - pad; if (!dentro) return { q: 'fuori', x: Math.round(t[0]), y: Math.round(t[1]) };
    for (const r of L) if (t[0] >= r[0] && t[0] <= r[2] && t[1] >= r[1] && t[1] <= r[3]) return { q: 'coperto', da: r[4] + (r[4].startsWith('riquadro') ? '<' + (r[5] || '') + '>' + r.slice(0, 4).map(Math.round).join(',') : ''), x: Math.round(t[0]), y: Math.round(t[1]) }; return { q: 'ok', x: Math.round(t[0]), y: Math.round(t[1]) }; };
  let hd = null, ft = []; W.sc.traverse(q => { if (!q.isSkinnedMesh || hd) return; let e = false, v = true; for (let p = q; p; p = p.parent) { if (p._isHero || (p.userData && p.userData.chi240 && p.userData.chi240.ruolo === 'eroe')) e = true; if (p.visible === false) v = false; } if (!e || !v) return;
    const bs = q.skeleton.bones; const h = bs.find(x => /head$/i.test(x.name)); if (h) { hd = h; ft = bs.filter(x => /(foot|toe)/i.test(x.name)); } });
  const o = { vw, vh, cv: [Math.round(rc.left), Math.round(rc.top), Math.round(rc.width), Math.round(rc.height)], asp: +cam.aspect.toFixed(3), aspCv: +(rc.width / Math.max(1, rc.height)).toFixed(3), fase: window.__CPM_PHASE ? window.__CPM_PHASE() : null };
  if (hd) { hd.getWorldPosition(A); o.testa = stato(A.clone()); const th = px(A.clone()); let fy = null; for (const f of ft) { f.getWorldPosition(A); const t = px(A.clone()); if (t && (fy === null || t[1] > fy)) fy = t[1]; } if (th && fy !== null) o.alt = +((fy - th[1]) / rc.height).toFixed(3); } else o.testa = { q: 'non visto' };
  const B = window.__CPM_BALL && window.__CPM_BALL(); if (B) { const bp = new THREE.Vector3(B.x - 50, Math.max(0.11, B.worldY), (B.y - 50) * 0.68); o.palla = stato(bp);
    const gx = bp.x >= 0 ? 48.6 : -48.6; const p1 = stato(new THREE.Vector3(gx, 1.2, -3.35)), p2 = stato(new THREE.Vector3(gx, 1.2, 3.35)); o.porta = { p1: p1.q, p2: p2.q, da: p1.da || p2.da || null, d: +Math.abs(gx - bp.x).toFixed(1) }; }
  return o; });
const ris = {}; const foto = (n) => page.screenshot({ path: new URL(n + '.jpg', OUT).pathname, type: 'jpeg', quality: 60 }).catch(() => {});
const clicca = () => page.evaluate(() => { const bt = document.querySelector('[data-cpm="scelte"] button'); if (bt) { bt.click(); return 1; } if (window.__CPM_RESOLVE) { window.__CPM_RESOLVE(0); return 2; } return 0; });
for (const gi of GI) {
  const r = ris[gi] = {};
  const elenco = GIRO ? [['giro-v2o', [384, 758], [915, 412]], ['giro-o2v', [915, 412], [384, 758]]] : VPS.map(v => [v.join('x'), v, null]);
  for (const [k, v0, v1] of elenco) {
    try { await page.setViewportSize({ width: v0[0], height: v0[1] }); await forceSituation(page, gi, { settle: 2500, choose: true }); } catch (e) { r[k] = { errore: String(e.message).slice(0, 100) }; continue; }
    if (v1) { await page.setViewportSize({ width: v1[0], height: v1[1] }); await sleep(900); }
    const sc = await misura().catch(() => null); if (process.env.CPM_FOTO) await foto(`gi${gi}-${k}-scelta`);
    await clicca(); const es = []; let fotoFatta = false;
    for (let i = 0; i < 14; i++) { await sleep(350); if (v1 && i === 4) { await page.setViewportSize({ width: v0[0], height: v0[1] }); } const m = await misura().catch(() => null); if (!m) continue; m.i = i; es.push(m);
      if (!fotoFatta && i >= 6 && (process.env.CPM_FOTO || (m.testa && m.testa.q !== 'ok') || (m.palla && m.palla.q === 'coperto'))) { await foto(`gi${gi}-${k}-esito${i}`); fotoFatta = true; } }
    const conta = (f) => es.filter(f).length; const n = es.length || 1;
    r[k] = { scelta: sc, n: es.length, eroeOk: +(conta(m => m.testa && m.testa.q === 'ok') / n).toFixed(2), eroeFuori: conta(m => m.testa && /fuori|dietro/.test(m.testa.q)), eroeCop: conta(m => m.testa && m.testa.q === 'coperto'),
      pallaOk: +(conta(m => m.palla && m.palla.q === 'ok') / n).toFixed(2), pallaCop: conta(m => m.palla && m.palla.q === 'coperto'), portaVista: conta(m => m.porta && (m.porta.p1 === 'ok' || m.porta.p2 === 'ok')),
      altMed: (() => { const a = es.map(m => m.alt).filter(x => x > 0).sort((x, y) => x - y); return a.length ? a[a.length >> 1] : null; })(),
      copre: [...new Set(es.flatMap(m => [m.testa && m.testa.da, m.palla && m.palla.da, m.porta && m.porta.da]).filter(Boolean))].slice(0, 6),
      aspetto: es.filter(m => Math.abs(m.asp - m.aspCv) > 0.02).length, tela: es.filter(m => m.cv[2] < m.vw - 2 || m.cv[3] < m.vh * 0.5).map(m => m.cv.join(',') + '@' + m.vw + 'x' + m.vh).slice(0, 2), fasi: [...new Set(es.map(m => m.fase))] };
    console.log('gi' + gi, k, JSON.stringify(r[k], (kk, vv) => kk === 'scelta' ? (vv && { testa: vv.testa && vv.testa.q, palla: vv.palla && vv.palla.q, alt: vv.alt, da: (vv.testa && vv.testa.da) || (vv.palla && vv.palla.da) }) : vv));
  }
}
fs.writeFileSync(new URL('esito.json', OUT), JSON.stringify({ ris, pe }, null, 1)); await b.close(); srv.close(); console.log('pageerror', pe.length, pe.slice(0, 3));
