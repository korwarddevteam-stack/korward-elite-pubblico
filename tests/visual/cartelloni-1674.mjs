#!/usr/bin/env node
/* [giro 1674 · PO-1901] GUARDIANO: NESSUNA SCRITTA DI BORDO CAMPO COPERTA A META'. Per ogni impianto legge la SCENA (non un testimone):
   (1) nei cartelloni dei lati lunghi la parte bassa della trama, quella dietro la striscia LED a terra, non porta scritte;
   (2) la fascia del muretto con una scritta si vede intera sopra i cartelloni: raggi da cinque punti del campo ai quattro spigoli di un motivo, il primo
       oggetto di bordo campo colpito dev'essere la fascia; dove passa il nastro la fascia non ripete la scritta;
   (3) dal campo nessun testo specchiato: ogni pannello con scritta guarda il campo; (4) trame dei cartelloni con le mipmap; peso delle trame di bordo campo
       sotto i 14 MB; nessun errore di pagina. CPM_ROSSO=1: gira con __CPM_NO_G1674 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [];
for (const caso of (process.env.CPM_CASI || 'moderno_it:50000,comunale:15000,arena:60000,borgo:3000').split(',')) {
  const [tpl, cap] = caso.split(':'), page = await b.newPage({ viewport: { width: 412, height: 700 } }); await installCdnRoutes(page); page.on('pageerror', e => guai.push(`${caso}: errore ${String(e.message).slice(0, 140)}`));
  await page.addInitScript(([tpl, cap, no]) => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_STADIUM_TPL_FORCE = tpl; window.__CPM_STADIUM_CAP_FORCE = +cap; if (no) window.__CPM_NO_G1674 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) window.__S74 = s; return pr(s, c); }; return r; }; W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5); }, [tpl, cap, ROSSO]);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Cart1674' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true)); await sleep(2500);
  const r = await page.evaluate(() => { const S = window.__S74; if (!S) return null; S.updateMatrixWorld(true); const cart = [], fasce = [], bordo = [], tex = new Map(); let mip = true, specchi = 0;
    S.traverse(o => { if (!o.isMesh || !o.visible) return; const k = o.userData.ost245; if (k === 'cartellone-led') cart.push(o); if (o.name === 'fascia1674') fasce.push(o); if (/^(cartellone|striscia|nastro)/.test(k || '') || o.name === 'fascia1674') { bordo.push(o); const t = o.material.map; if (t && t.image) tex.set(t.image, t.image.width * t.image.height * 4 * (t.generateMipmaps ? 1.33 : 1)); } });
    let sporche = 0, lunghi = 0; for (const m of cart) { const w = m.getWorldPosition(new THREE.Vector3()), n = new THREE.Vector3(0, 0, 1).applyQuaternion(m.getWorldQuaternion(new THREE.Quaternion())); if (n.dot(w.clone().setY(0)) > 0) specchi++; if (!m.material.map.generateMipmaps) mip = false; if (Math.abs(m.position.z) <= 34) continue; lunghi++;
      const im = m.material.map.image, y0 = Math.ceil(im.height * 0.66), h = im.height - y0, D = im.getContext('2d').getImageData(0, y0, im.width, h).data; let d = 0; for (let i = 4; i < D.length; i += 4) if (Math.abs(D[i] - D[0]) + Math.abs(D[i + 1] - D[1]) + Math.abs(D[i + 2] - D[2]) > 60) d++; if (d > im.width * h * 0.01) sporche++; }
    const rc = new THREE.Raycaster(), occhi = [[0, 2.2, 0], [20, 3, 10], [-20, 3, -10], [10, 6, -8], [-5, 9, 6]]; let raggi = 0, coperti = 0, conTesto = 0, doppie = 0;
    for (const f of fasce) { if (!f.userData.testo1674) continue; conTesto++; const p = f.getWorldPosition(new THREE.Vector3()); if (Math.abs(p.z) > Math.abs(p.x)) doppie++;
      for (const e of occhi) for (const x of [-5, 5]) for (const y of [-0.30, 0.30]) { const q = f.localToWorld(new THREE.Vector3(x, y, 0)), o = new THREE.Vector3(...e); rc.set(o, q.clone().sub(o).normalize()); const h = rc.intersectObjects(bordo, false)[0]; raggi++; if (!h || h.object !== f) coperti++; } }
    let mb = 0; tex.forEach(v => mb += v / 1048576); return { cartelloni: cart.length, lunghi, sporche, specchi, mip, fasce: fasce.length, conTesto, doppie, raggi, coperti, mb: +mb.toFixed(1), trame: tex.size }; });
  console.log(caso, ROSSO ? 'rosso' : 'verde', JSON.stringify(r)); await page.close(); if (!r) { guai.push(`${caso}: non giudicato, scena non trovata`); continue; }
  if (r.lunghi < 8) guai.push(`${caso}: cartelloni dei lati lunghi ${r.lunghi}`); if (r.sporche) guai.push(`${caso}: ${r.sporche} cartelloni con scritte dietro la striscia LED`);
  if (!r.conTesto || r.doppie) guai.push(`${caso}: fasce del muretto con scritta ${r.conTesto}, doppie col nastro ${r.doppie}`); if (r.coperti) guai.push(`${caso}: fascia del muretto coperta in ${r.coperti} raggi su ${r.raggi}`);
  if (r.specchi) guai.push(`${caso}: ${r.specchi} cartelloni col testo specchiato`); if (!r.mip) guai.push(`${caso}: cartelloni senza mipmap`); if (r.mb > 14) guai.push(`${caso}: trame di bordo campo ${r.mb} MB`);
}
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
