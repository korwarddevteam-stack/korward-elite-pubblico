#!/usr/bin/env node
/* [giro 2037 · PO-2264] GUARDIANO: NEL PRIMO PIANO DELLA FIRMA NESSUN VISO TAGLIATO A META'. Monta la firma col suo involucro (titolo,
   frase, «Salta») a 384x758 e a 412x915, corpi accesi, e a OGNI fotogramma disegnato con la camera del primo piano (a meno di 1,75 m dalla
   mano che firma) proietta per ogni corpo due punti della testa: la base (osso della testa) e la cima (osso della testa + 2 volte il
   tratto collo->testa). Viso tagliato = uno dei due dentro il quadro e l'altro fuori in verticale. Verde: 0 fotogrammi tagliati su almeno
   8 del primo piano, a ogni misura. Con CPM_ROSSO=1 gira col rimedio spento (__CPM_NO_G2037) e deve VEDERE il taglio. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const VPS = [[384, 758], [412, 915]];
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const C = { id: 'atv', n: 'Atletico Valdora', a: 'ATV', p: 70, c: '#7a1f2b', c2: '#f2c14e', nat: 'it', lg: 'A' };
const PL = { name: 'Marco Ferrante', avatarId: 3, jerseyNum: 9, season: 1, club: C };
const esiti = [];
for (const [w, h] of VPS) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G2037 = true; window.__CPM_NO_G2446 = true; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([props]) => { try {
    const W = window.__G2037 = { primo: 0, tagli: 0, es: null }; const Orig = THREE.WebGLRenderer; const V = new THREE.Vector3(), A = new THREE.Vector3(), N = new THREE.Vector3(), M = new THREE.Vector3(0.22, 0.8, 0.27);
    const dentro = (p, cam) => { V.copy(p).project(cam); return V.z <= 1 && Math.abs(V.x) <= 1 && Math.abs(V.y) <= 1; };
    const Nuovo = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { const r = Or(s, c); try {
      if (s && s.isScene && c && c.isPerspectiveCamera && c.position.distanceTo(M) < 1.75) { W.primo++; c.updateMatrixWorld(true); let t = 0; const visti = new Set();
        s.traverse(q => { if (!q.isSkinnedMesh || !q.skeleton || visti.has(q.skeleton)) return; visti.add(q.skeleton); for (let p = q; p; p = p.parent) if (p.visible === false) return;
          const bs = q.skeleton.bones, hd = bs.find(x => /head$/i.test(x.name)), nk = bs.find(x => /^neck/i.test(x.name) || /neck$/i.test(x.name)); if (!W.nomi) W.nomi = bs.map(x => x.name).filter(n => /head|neck|nuca|collo/i.test(n)); if (!hd || !nk) return;
          hd.getWorldPosition(A); nk.getWorldPosition(N); const cima = A.clone().addScaledVector(A.clone().sub(N), 2);
          const yA = V.copy(A).project(c).y, yN = V.copy(N).project(c).y, yC = V.copy(cima).project(c).y; if (W.primo === 20) (W.y || (W.y = [])).push([+yN.toFixed(2), +yA.toFixed(2), +yC.toFixed(2)]);
          if (dentro(N, c) !== dentro(cima, c)) t++; });
        if (t) { W.tagli++; if (!W.es) W.es = t; } } } catch (_e) {} return r; }; return rr; };
    Nuovo.prototype = Orig.prototype; THREE.WebGLRenderer = Nuovo;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;overflow:hidden'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(FirmaScena1019, { ...props, onFine: () => {} })); return true; } catch (e) { return String(e && e.message || e); } }, [{ firma: { club: C, tipo: 'trasferimento', anni: 3 }, player: PL }]);
  if (mont !== true) { esiti.push({ vp: w + 'x' + h, errore: mont }); await ctx.close(); continue; }
  const t0 = Date.now(); while (Date.now() - t0 < 150000) { const g = await page.evaluate(() => window.__G2037); if (g.primo >= 8 && g.primo === (await sleep(4000), (await page.evaluate(() => window.__G2037)).primo)) break; await sleep(1500); }
  const g = await page.evaluate(() => window.__G2037); esiti.push({ vp: w + 'x' + h, primo: g.primo, tagli: g.tagli, y: g.y, nomi: g.nomi }); await ctx.close();
}
await b.close(); srv.close();
const giudicati = esiti.every(e => e.primo >= 8), tagliati = esiti.some(e => e.tagli > 0);
console.log(JSON.stringify(esiti));
if (!giudicati) { console.log('❌ non giudicato: primo piano non visto abbastanza (< 8 fotogrammi)'); process.exit(1); }
if (ROSSO) { console.log(tagliati ? 'rosso visto: col rimedio spento il viso si taglia' : '❌ rosso non visto'); process.exit(tagliati ? 0 : 1); }
console.log(tagliati ? '❌ viso tagliato nel primo piano della firma' : '✅ verde: nessun viso tagliato nel primo piano'); process.exit(tagliati ? 1 : 0);
