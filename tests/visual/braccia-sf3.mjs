#!/usr/bin/env node
/* [scene fuori partita · pezzo SF3, Antonio 21/12 «credibilita' delle scene 3D» · 16/12 «occhio alle mani … migliora tutto cio' che e' migliorabile»]
   GUARDIANO: BRACCIA A RIPOSO DI CHI STA IN PIEDI FERMO (mister a bordo campo e mister nello spogliatoio, clip «idle»).
   Misura sulle ossa disegnate: angolo dalla verticale del braccio (spalla→gomito), dopo mixer, regola delle spalle e disegno.
   VERDE: a 8 s il mister del bordocampo (riquadro vero 412x421) e il mister dello spogliatoio (schermo pieno, nella prima battuta, mentre parla)
   hanno entrambe le braccia <= ANG_MAX gradi, e cosi' il medico dell'infermeria (testimone __CPM_INF1018.bracciaSF3, riquadro 412x604); il braccio non entra nel busto (gomito ad almeno GOMITO_MIN m dall'asse del corpo).
   ROSSO (window.__CPM_NO_GSF3 = idle di prima, 25-33 gradi) deve fallire. Foto out/braccia-sf3/{verde,rosso}-{bordo,spog}.jpg. CPM_SOLO=verde|rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const OUT = new URL('./out/braccia-sf3/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'provasf3', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const ANG_MAX = 18, GOMITO_MIN = 0.12;
const SC = { bordo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }, 421], spog: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }, 915],
  inf: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }, 604] };/* infermeria: riquadro 66% di 915 */
const srv = await startServer(); const b = await launchBrowser();
async function misura(rosso, k) {
  const [comp, props, alto] = SC[k];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e.message || e).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_GSF3 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([c, p, h]) => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { window.__SCSF3 = s; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = `position:fixed;left:0;top:0;width:412px;height:${h}px;overflow:hidden;background:#000`; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(eval(c), p)); }, [comp, props, alto]);
  await page.waitForFunction(() => !!window.__SCSF3, null, { timeout: 90000 }).catch(() => {}); await sleep(8000);
  await page.screenshot({ path: new URL(`${rosso ? 'rosso' : 'verde'}-${k}.jpg`, OUT).pathname, type: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: 412, height: alto } });
  const m = await page.evaluate(() => { let res = null; const v = new THREE.Vector3(), w = new THREE.Vector3(), c = new THREE.Vector3(), seen = new Set();
    window.__SCSF3.traverse(o => { if (res || !o.isSkinnedMesh) return; const sk = o.skeleton; if (seen.has(sk)) return; seen.add(sk); let root = o; while (root.parent && root.parent.type !== 'Scene') root = root.parent;
      const ch = root.userData && root.userData.chi240; if (!ch || ch.tipo !== 'mister') return; const B = {}; sk.bones.forEach(x => B[x.name] = x); if (!B.upperarm_l || !B.spine_03) return;
      B.spine_03.getWorldPosition(c); const ang = [], gom = [];
      for (const s of ['l', 'r']) { B['upperarm_' + s].getWorldPosition(v); B['lowerarm_' + s].getWorldPosition(w); gom.push(+Math.hypot(w.x - c.x, w.z - c.z).toFixed(3)); w.sub(v).normalize(); ang.push(+(Math.acos(Math.max(-1, Math.min(1, -w.y))) * 180 / Math.PI).toFixed(1)); }
      res = { ang, gom }; });
    return res; });
  if (k === 'inf') { /* il medico non porta l'etichetta del mister: si legge il testimone della scena (angoli dopo la correzione, prima delle spalle) */
    const w = await page.evaluate(() => (window.__CPM_INF1018 && window.__CPM_INF1018.bracciaSF3) || null); await ctx.close();
    return w && w[0] && w[1] ? { scena: k, ang: [w[0][1], w[1][1]], gom: [1, 1], prima: [w[0][0], w[1][0]], errori } : { scena: k, assente: true, errori }; }
  await ctx.close(); return { scena: k, ...(m || { assente: true }), errori };
}
const SOLO = process.env.CPM_SOLO || '';
const giudica = x => { const m = []; if (x.assente) m.push(x.scena + ': corpo o testimone non trovato'); else { if (!(Math.max(...x.ang) <= ANG_MAX)) m.push(`${x.scena}: braccia a ${x.ang.join('/')} gradi > ${ANG_MAX}`); if (!(Math.min(...x.gom) >= GOMITO_MIN)) m.push(`${x.scena}: gomito nel busto ${x.gom.join('/')}`); }
  if (x.errori.length) m.push(x.scena + ': errori di pagina ' + x.errori[0]); return m; };
let ok = true;
for (const rosso of [false, true]) { if (SOLO === (rosso ? 'verde' : 'rosso')) continue; const msg = [], dati = [];
  for (const k of Object.keys(SC)) { const x = await misura(rosso, k); dati.push(x); msg.push(...giudica(x)); }
  const nome = rosso ? 'rosso' : 'verde'; console.log(nome, JSON.stringify(dati), msg.length ? (rosso ? 'ROSSO (atteso): ' : 'ROSSO: ') + msg.join('; ') : (rosso ? 'VERDE (NON atteso)' : 'VERDE'));
  if (rosso ? !msg.length : msg.length) ok = false; }
await b.close(); srv.close(); console.log(ok ? 'ESITO: VERDE' : 'ESITO: ROSSO'); process.exit(ok ? 0 : 1);
