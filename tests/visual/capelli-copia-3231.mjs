#!/usr/bin/env node
/* [giro 3231 · PO-3458] GUARDIANO: NELLA PARATA OGNI TRAMA DEI CAPELLI SI RIDUCE UNA VOLTA SOLA.
   La parata si monta sul banco (384x758, corpi accesi, grafica del gioco) e gira 16 s. (A) nessuna coppia di trame ridotte con la stessa
   immagine (impronta dei punti, non il nome); (B) almeno 6 persone usano una trama ridotta, altrimenti non c'e' niente da giudicare;
   (C) nessun errore di pagina. Braccio rosso (__CPM_NO_G3231): almeno 5 doppioni. I due bracci girano insieme. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const srv = await startServer(), b = await launchBrowser(), [comp, props] = Z.parata;
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }), page = await ctx.newPage(), pe = [];
  page.on('pageerror', e => pe.push(String(e.message).slice(0, 160))); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_G2794 = 1; window.__CPM_TIENI1095 = 1; if (r) window.__CPM_NO_G3231 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([c, p]) => { const Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { if (k.isPerspectiveCamera && s.isScene) window.__SC = [s, r]; return R(s, k); }; return r; };
    const C = (0, eval)(c), f = () => {}; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;right:0;top:0;height:758px'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, { ...p, onDone: f, onClose: f })); }, [comp, props]);
  await page.waitForFunction(() => window.__SC, null, { timeout: 60000 }); await sleep(16000);
  const m = await page.evaluate(() => { const T = new Map(), mat = new Set(), c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d', { willReadFrequently: true });
    window.__SC[0].traverse(o => { const q = o.isMesh && !Array.isArray(o.material) && o.material; if (!q || !/\|1029c$/.test(q.name || '') || !q.map || !q.map.image || !q.map.image.getContext || q.map.image.width !== 1024) return; mat.add(q.uuid); if (T.has(q.map.uuid)) return;
      x.clearRect(0, 0, 64, 64); x.drawImage(q.map.image, 0, 0, 64, 64); const d = x.getImageData(0, 0, 64, 64).data; let h = 7; for (let i = 0; i < d.length; i++) h = (h * 31 + d[i]) | 0; T.set(q.map.uuid, h); });
    return { persone: mat.size, trame: T.size, diverse: new Set(T.values()).size, copie: window.__CPM_COPIE3231 | 0, scheda: window.__SC[1].info.memory.textures }; });
  await ctx.close(); return { ...m, doppie: m.trame - m.diverse, pe };
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
const dire = m => `${m.persone} persone, ${m.trame} trame ridotte (${m.diverse} diverse, ${m.doppie} doppie), ${m.copie} copie fatte, ${m.scheda} trame in scheda`;
console.log('verde:', dire(v)); console.log('rosso:', dire(r));
const g = []; if (v.persone < 6) g.push(`B: solo ${v.persone} persone con la trama ridotta, non giudicato`); if (v.doppie) g.push(`A: ${v.doppie} trame doppie`); if (v.pe.length || r.pe.length) g.push('C: ' + [...v.pe, ...r.pe][0]);
if (r.doppie < 5) g.push(`braccio rosso cieco: ${r.doppie} doppie`);
console.log(g.length ? 'ROSSO: ' + g.join(' · ') : 'VERDE'); process.exit(g.length ? 1 : 0);
