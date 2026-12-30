/* [giro 3796 · PO-4023] UNA SCENA 3D CHIUSA NON RESTA APPESA ALLE IMMAGINI CONDIVISE.
   Trovato giocando una stagione intera senza ricaricare (memoria-2483 con CPM_STAGIONE2483=1): la trama della stoffa _TELA1741, una sola per tutto il
   gioco, teneva in memoria i contesti grafici di scene gia' chiuse. Due prove:
   1. un disegnatore del gioco disegna una trama, una geometria e un materiale condivisi, poi si chiude: su nessuno dei tre deve restare un ascoltatore;
   2. una scena vera con corpi in maglia si apre e si chiude tre volte: sulla trama della stoffa non resta nessuno.
   Verde = gioco com'e'; --rosso = window.__CPM_NO_G3796: devono cadere (uscita 1). */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms)), guai = [], ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const srv = await startServer(), b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), page = await ctx.newPage(); await installCdnRoutes(page);
await page.addInitScript(r => { if (r) window.__CPM_NO_G3796 = 1; window.__CPM_SCENE2569 = 1; }, ROSSO);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!window.__CPM_P2569, null, { timeout: 90000 });
const uno = await page.evaluate(() => { const t = new THREE.DataTexture(new Uint8Array(16).fill(200), 2, 2, THREE.RGBAFormat); t.needsUpdate = true; const g = new THREE.BoxGeometry(1, 1, 1), m = new THREE.MeshBasicMaterial({ map: t });
  const r = new THREE.WebGLRenderer(), s = new THREE.Scene(), c = new THREE.PerspectiveCamera(50, 1, .1, 10); c.position.z = 3; s.add(new THREE.Mesh(g, m)); r.setSize(32, 32); r.render(s, c);
  const n = o => ((o._listeners || {}).dispose || []).length, prima = [n(t), n(g), n(m)]; eval('chiudiContestoMF')(r); return { prima, dopo: [n(t), n(g), n(m)] }; });
ok(uno.prima.every(x => x === 1), `il disegnatore si registra su trama, geometria e materiale: ${uno.prima.join(' ')} (attesi 1 1 1)`);
ok(uno.dopo.every(x => x === 0), `chiuso il disegnatore restano appesi: ${uno.dopo.join(' ')} (attesi 0 0 0)`);
const tela = () => page.evaluate(() => { const T = eval('_TELA1741'); return T ? ((T._listeners || {}).dispose || []).length : -1; });
const FAM = await page.evaluate(() => { const S = eval('SCENE2569'); return Object.entries(S).map(([f, F]) => [f, Object.keys(F.chiavi)[0]]); });
if (process.env.ELENCO3796) console.log(JSON.stringify(FAM));
const [F0, K0] = FAM.find(x => x[0] === (process.env.FAM3796 || FAM[0][0]));
let visto = 0;
for (let g = 1; g <= 3; g++) {
  await page.evaluate(([f, k, s]) => { const e = document.createElement('div'); e.id = 'banco3796'; document.body.appendChild(e); e._r = ReactDOM.createRoot(e);
    e._r.render(React.createElement(window.__CPM_P2569.Scelta, { sc: { fam: f, k, variante: 0, tipo: k.replace(/\d+$/, ''), liv: 2 }, player: JSON.parse(s).player, onFine: () => {} })); }, [F0, K0, SAVE]);
  const t0 = Date.now(); let n = 0; while (Date.now() - t0 < 45000 && (n = await tela()) < (ROSSO ? visto + 1 : 1)) await sleep(300);
  const aperta = n; visto = Math.max(visto, n); await sleep(500);
  await page.evaluate(() => { const e = document.getElementById('banco3796'); if (e) { e._r.unmount(); e.remove(); } }); await sleep(1500);
  const d = await tela(); console.log(`  scena vera, volta ${g}: aperta ${aperta}, chiusa ${d}`);
  ok(aperta > 0, `volta ${g}: la scena ha disegnato la stoffa`); ok(d === 0, `volta ${g}: chiusa la scena restano appesi ${d} (attesi 0)`);
}
await b.close(); srv.close();
console.log((guai.length ? `ROSSO: ${guai.length} controlli · ${guai[0]}` : 'VERDE: nessuna scena chiusa resta appesa') + (ROSSO ? ' (braccio rosso)' : ''));
process.exit(guai.length ? 1 : 0);
