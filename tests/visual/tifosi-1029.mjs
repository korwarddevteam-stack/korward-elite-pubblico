#!/usr/bin/env node
/* [giro 1029 · PO-1219 «qualita' alta badando a memoria»] GUARDIANO delle trame dei tifosi della parata (src/16, _g1029k): i 72 tifosi
   vestiti in tuta (_vesti573) prendono una trama ricolorata a 512 px per ogni coppia maglia/pantaloni. Coi pantaloni sorteggiati a parte
   le coppie erano ~20 (50 immagini 512, 13,1 Mpx); coi pantaloni legati alla maglia sono 6.
   verde: A immagini 512 dei tifosi (maglia + gambe) <= 14; B i tifosi sono 72; C almeno 4 maglie diverse (la varieta' resta); D nessun errore.
   rosso (__CPM_NO_G1029K): >= 30 immagini; rosso (__CPM_NO_G1087, gambe una trama a testa): > 14. Uso: node tifosi-1029.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso, flag = '__CPM_NO_G1029K') {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  if (rosso) await page.addInitScript(f => { window[f] = 1; }, flag);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(club => { const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { window.__SC = s; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(ParataBus3D, { club, euroWin: false, avatarId: 3, heroNum: 9 })); }, CLUB);
  await page.waitForFunction(() => { if (!window.__SC) return false; let n = 0; window.__SC.traverse(o => { if (o.isSkinnedMesh && o.material && o.material.name === 'HyperShirt') n++; }); return n >= 70; }, null, { timeout: 120000 }).catch(() => {});
  await sleep(2000);
  const r = await page.evaluate(no1218 => { const imm = new Set(), corpi = new Set(), maglie = new Set();
    window.__SC.traverse(o => { if (!o.isSkinnedMesh || !o.material) return; const m = o.material, t = m.map; if (!t || !t.image || t.image.tagName !== 'CANVAS' || t.image.width !== 512) return;
      if (!/^(HyperShirt|HyperLegLeft|HyperLegRight)$/.test(m.name || '')) return; let r = o; while (r && !(r.userData && r.userData.tifoso705)) r = r.parent; if (!r) return; /* [giro 3395] il tifoso si riconosce dalla sua etichetta: ora i corpi stanno in gruppi e se ne contavano 25, giocatori compresi */ if (!no1218) { for (let q = o; q; q = q.parent) if (q.userData && (q.userData.bimbo1163 || q.userData.mister1163)) return; }/* [giro 1218] dal giro 1163 fra i tifosi della parata ci sono 8 bambini, tutti in un gruppo solo sotto la scena: il guardiano lo contava come un tifoso in piu' (73 su 72). I bambini (e il mister in tuta) non sono i 72 tifosi adulti. CPM_NO1218=1 = prima */
      corpi.add(r.uuid); imm.add(t.image); if (m.name === 'HyperShirt') maglie.add(t.image); });
    return { immagini: imm.size, tifosi: corpi.size, maglie: maglie.size }; }, !!process.env.CPM_NO1218);
  r.pe = pe; await ctx.close(); return r;
}
const V = await braccio(false), R = await braccio(true), R2 = await braccio(true, '__CPM_NO_G1087');
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R)); console.log('rosso1087', JSON.stringify(R2));
const e = [];
if (!(V.immagini <= 14)) e.push(`A immagini ${V.immagini} > 14`);
if (V.tifosi !== 72) e.push(`B tifosi ${V.tifosi}`);
if (!(V.maglie >= 4)) e.push(`C maglie diverse ${V.maglie}`);
if (V.pe.length) e.push('D ' + V.pe[0]);
if (!(R.immagini >= 30)) e.push(`rosso: ${R.immagini} immagini, il guardiano non vede la differenza`);
/* [giro 1087 · PO-1318 provv.] dal giro 1049 le scarpe vengono dalle ossa del piede e la trama delle gambe era una per gamba (18 immagini):
   ora le due gambe ne condividono una. Rosso __CPM_NO_G1087: torna a 18 (> 14). */
if (!(R2.immagini > 14)) e.push(`rosso 1087: ${R2.immagini} immagini, il guardiano non vede la gamba per gamba`);
await b.close(); srv.close();
if (e.length) { console.log('❌ tifosi-1029:\n - ' + e.join('\n - ')); process.exit(1); }
console.log(`✅ tifosi-1029: ${V.immagini} trame per 72 tifosi (${V.maglie} maglie), rosso ${R.immagini}, rosso 1087 ${R2.immagini}`);
