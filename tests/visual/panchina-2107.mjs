#!/usr/bin/env node
/* [giro 2107 · PO-2334, giro 2108 · PO-2335] GUARDIANO DELLE PANCHINE NUOVE. Raggi sulla geometria disegnata, non sulle etichette:
   - sotto ognuno dei 12 panchinari c'e' un sedile alla quota della seduta (0,70-0,82) e dietro la schiena uno schienale entro 0,6 u
     (prima la panca era larga 11,5 e i posti andavano da bx-7,5: il primo sedeva nel vuoto, e lo schienale non c'era);
   - davanti alle due panchine c'e' la riga dell'area tecnica (giro 2108);
   - al massimo due mesh per lato (erano quattro).
   Rosso: --rosso (__CPM_NO_G2107) e --rosso-contorno (__CPM_NO_G2108): devono uscire 1.   Uso: node panchina-2107.mjs [--rosso|--rosso-contorno] */
import { startServer, launchBrowser, installCdnRoutes, openMatch } from './lib/harness.mjs';
const no = process.argv.includes('--rosso') ? '__CPM_NO_G2107' : process.argv.includes('--rosso-contorno') ? '__CPM_NO_G2108' : '';
const srv = await startServer(), b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(no => { window.__CPM_GLB = false; window.__CPM_TOD = 'day'; if (no) window[no] = 1;
  const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const R = T.WebGLRenderer;
    const N = function (...a) { const r = new R(...a), rd = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 20) window.__S = s; return rd(s, c); }; return r; }; N.prototype = R.prototype; T.WebGLRenderer = N; }, 5); }, no);
await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Panchina2107' });
await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
await page.waitForFunction(() => window.__S && window.__CPM_PANCHINA904, null, { timeout: 60000 }).catch(() => {});
const v = await page.evaluate(() => { const T = window.THREE, s = window.__S; if (!s) return null; s.updateMatrixWorld(true);
  const M = []; s.traverse(o => { if (o.isMesh && /^panchina-(seduta|parete)/.test((o.userData || {}).ost245 || '')) M.push(o); });
  const parti = []; s.traverse(o => { if (o.isMesh && /^panchina-/.test((o.userData || {}).ost245 || '')) parti.push(o.userData.ost245); });
  const rc = new T.Raycaster(), tocca = (p, d, far) => { rc.set(new T.Vector3(...p), new T.Vector3(...d)); rc.far = far; const h = rc.intersectObjects(M, false)[0]; return h ? h : null; };
  const posti = window.__CPM_PANCHINA904().posti.filter(q => q && q[1] < -37.5).map(([x]) => { const g = tocca([x, 1.0, -38.0], [0, -1, 0], 1), r = tocca([x, 1.1, -38.05], [0, 0, -1], 0.6); return { x, seduta: g && +g.point.y.toFixed(3), schiena: r && +r.distance.toFixed(3) }; });
  const riga = [-14, 14].map(bx => { let n = 0; for (let x = -8; x <= 8; x += 0.05) { const h = tocca([bx + x, 0.5, -34.45], [0, -1, 0], 0.6); if (h && h.point.y < 0.06) n++; } return n; });
  return { posti, riga, parti }; });
const guai = [];
if (!v) guai.push('scena non catturata'); else {
  if (v.posti.length !== 12) guai.push('panchinari ' + v.posti.length + ' invece di 12');
  for (const p of v.posti) { if (!(p.seduta >= 0.70 && p.seduta <= 0.82)) guai.push(`x ${p.x}: nessun sedile sotto (${p.seduta})`); if (p.schiena == null) guai.push(`x ${p.x}: nessuno schienale`); }
  v.riga.forEach((n, i) => { if (n < 100) guai.push(`${i ? 'ospiti' : 'casa'}: riga dell'area tecnica assente (${n} punti su 321)`); });
  if (v.parti.length > 4) guai.push('mesh delle panchine ' + v.parti.length + ' (massimo 4)');
  console.log(JSON.stringify(v)); }
if (errs.length) guai.push('errori di pagina: ' + errs.join(' | '));
await b.close(); srv.close();
console.log(guai.join('\n')); console.log(`panchina-2107 [${no || 'verde'}]: ${guai.length ? '❌ ROSSO, ' + guai.length + ' violazioni' : '✅ VERDE'}`);
process.exit(guai.length ? 1 : 0);
