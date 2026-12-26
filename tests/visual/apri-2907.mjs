#!/usr/bin/env node
/* [giri 2907-2908 · PO-3134-3135, Antonio 26/12 «mi raccomando all'uniformità, fruibilità di tutte le schermate ed i tempi di caricamento!»] GUARDIANO: RITIRO E AUTOGRAFI SI APRONO PRIMA.
   A (autografi, immagine identica): otto tifosi in tuta; VERDE la forma delle maniche e i punti della pelle nella trama si calcolano una volta e si riusano (contatori), e ogni maglia
     disegnata (punti, mappa, indici, trama punto per punto) e' identica al ROSSO (__CPM_NO_G2908), che rifa' tutto.
   B (ritiro, percorso vero dalla Home): con il ritiro in arrivo la Home prepara da sola i volti di eroe, compagni, mister e dei sei tifosi; si parte e il velo si alza senza arrivare al suo
     limite. ROSSO (__CPM_NO_G2907): dalla Home non parte niente. Si aspettano eventi, mai un tempo fisso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
import { SAVE489 } from './misura-489.mjs';
const srv = await startServer(), b = await launchBrowser(), URLG = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, SOLO = process.env.CPM_SOLO || 'AB';
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
async function pagina(w, salva) { const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { if (o.s) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); } Object.assign(window, o.w); }, { s: salva, w: { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_T2908: {}, ...w } });
  await page.goto(URLG, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500); return { ctx, page, err }; }
async function autografi(rosso) { const { ctx, page, err } = await pagina(rosso ? { __CPM_NO_G2908: 1 } : {}), [comp, props] = SCENE.autografi;
  await page.evaluate(([comp, props]) => { document.getElementById('root').style.display = 'none'; const S = window.__SC = new Set(); THREE.Scene.prototype.add = function (...a) { S.add(this); return THREE.Object3D.prototype.add.apply(this, a); }; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(comp), props)); }, [comp, props]);
  await page.waitForFunction(() => ((window.__CPM_VELO1029 || {}).rivelate | 0) >= 1, null, { timeout: 120000, polling: 400 }).catch(() => {});
  const R = await page.evaluate(() => { const V = {}; let n = 0; const fnv = (h, a) => { for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return h >>> 0; }, M = new Map(), fatto = x => M.get(x);
    const geo = g => { if (!fatto(g)) { let h = 2166136261; for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) { const a = g.attributes[k]; if (a && a.array) h = fnv(h, new Uint8Array(a.array.buffer, a.array.byteOffset, a.array.byteLength)); } if (g.index) h = fnv(h, g.index.array); M.set(g, h.toString(36)); } return M.get(g); };
    const tex = t => { const im = t && t.image; if (!im || !im.getContext) return '-'; if (!fatto(im)) M.set(im, fnv(2166136261, im.getContext('2d').getImageData(0, 0, im.width, im.height).data).toString(36)); return M.get(im); };
    const nomi = {}; for (const s of window.__SC) s.traverse(o => { if (o.isSkinnedMesh) nomi[o.name] = 1; /* la testa no: i volti si cuociono uno alla volta e arrivano in momenti diversi */ if (!o.isSkinnedMesh || o.name === 'part_00000001005' || (o.userData && o.userData.chioma470)) return; const m = [].concat(o.material)[0]; const k = o.name + '|' + geo(o.geometry) + '|' + tex(m && m.map); V[k] = (V[k] || 0) + 1; n++; });
    return { n, V, nomi: Object.keys(nomi), scene: window.__SC.size, riusi: window.__CPM_T2908, velo: window.__CPM_VELO1029 }; });
  R.err = err; await ctx.close(); return R; }
async function ritiro(rosso) { const { ctx, page, err } = await pagina({ __CPM_DISCO502: 1, __CPM_MS2356: 800, __CPM_NO_G3013: 1/* le persone della carriera hanno il loro guardiano */, ...(rosso ? { __CPM_NO_G2907: 1 } : {}) }, SAVE489), R = { err };
  await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }).catch(() => {}); await sleep(1500);
  const non = page.locator('button', { hasText: /^Non ora$/ }); await non.first().click({ timeout: 1000 }).catch(() => {});
  const avvia = page.locator('button', { hasText: /Avvia Stagione/i }); R.home = (await avvia.count()) > 0;
  if (rosso) { await sleep(6000); R.pre = await page.evaluate(() => window.__CPM_PRE502 || null); await ctx.close(); return R; }
  await page.waitForFunction(() => { const P = window.__CPM_PRE502; return window.__CPM_RIT2907 && window.__CPM_T2356 && (window.__CPM_T2356.lasciate | 0) + (window.__CPM_T2356.gia | 0) + (window.__CPM_T2356.tenute | 0) >= window.__CPM_RIT2907; }, null, { timeout: 200000, polling: 500 }).catch(() => {});
  R.casa = await page.evaluate(() => window.__CPM_T2356 || null); R.lista = await page.evaluate(() => window.__CPM_RIT2907 || 0);
  const parti = page.locator('button', { hasText: /Parti per il ritiro/i }); for (let k = 0; k < 8 && !(await parti.count()); k++) { await avvia.last().click({ timeout: 8000 }).catch(() => {}); await sleep(1500); }
  await page.waitForFunction(() => { const P = window.__CPM_PRE502; return P && P.pronti >= P.chiesti; }, null, { timeout: 120000, polling: 300 }).catch(() => {}); R.pre2 = await page.evaluate(() => window.__CPM_PRE502 || null);
  const W0 = await page.evaluate(() => ({ ...(window.__CPM_VELO1029 || {}) })); await parti.last().click({ timeout: 8000 }).catch(e => { R.clic = String(e.message).slice(0, 80); });
  await page.waitForFunction(n => ((window.__CPM_VELO1029 || {}).rivelate | 0) > n, W0.rivelate | 0, { timeout: 120000, polling: 200 }).catch(() => {});
  const W = await page.evaluate(() => ({ ...(window.__CPM_VELO1029 || {}) })); R.scoperta = (W.rivelate | 0) > (W0.rivelate | 0); R.tetto = (W.tetto | 0) - (W0.tetto | 0);
  await ctx.close(); return R; }
try {
  if (SOLO.includes('A')) { const V = await autografi(false), R = await autografi(true);
    for (const [n, x] of [['verde', V], ['rosso', R]]) { if (x.err.length) no(`A ${n}: errore di pagina ${x.err[0]}`); if (x.n < 20) no(`A ${n}: solo ${x.n} maglie (non giudicato) · ${x.scene} scene · ${x.nomi}`); }
    const kv = Object.keys(V.V), kr = Object.keys(R.V), div = kv.filter(k => V.V[k] !== R.V[k]).concat(kr.filter(k => !(k in V.V)));
    console.log(`A · verde: ${V.n} maglie, riusi ${JSON.stringify(V.riusi)} · rosso: ${R.n} maglie, riusi ${JSON.stringify(R.riusi)} · diverse fra i due: ${div.length}`);
    if (div.length) no('A: le maglie non sono identiche · ' + div.slice(0, 6).map(k => `${k} ${V.V[k] | 0}/${R.V[k] | 0}`).join('  ')); if (!((V.riusi.maniche | 0) >= 6 && (V.riusi.pelle | 0) >= 8)) no('A verde: forme rifatte invece di riusarle'); if ((R.riusi.maniche | 0) + (R.riusi.pelle | 0)) no('A rosso: non cade'); }
  if (SOLO.includes('B')) { const V = await ritiro(false), R = await ritiro(true); console.log('B · verde ' + JSON.stringify(V)); console.log('B · rosso ' + JSON.stringify(R));
    for (const [n, x] of [['verde', V], ['rosso', R]]) { if (x.err.length) no(`B ${n}: errore di pagina ${x.err[0]}`); if (!x.home) no(`B ${n}: Home non raggiunta (non giudicato)`); }
    if (!(V.lista >= 18 && V.casa && (V.casa.lasciate | 0) + (V.casa.gia | 0) + (V.casa.tenute | 0) >= 18 && V.pre2 && V.pre2.chiesti >= 18 && !V.pre2.cotti)) no('B verde: la Home non prepara tutti i volti del ritiro'); if (!V.scoperta) no('B verde: scena non scoperta (non giudicato)'); else if (V.tetto) no('B verde: il velo e\' arrivato al suo limite'); if (R.pre) no('B rosso: non cade'); }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'apri-2907: VERDE · rosso come atteso' : 'apri-2907: ROSSO'); process.exit(ok ? 0 : 1);
