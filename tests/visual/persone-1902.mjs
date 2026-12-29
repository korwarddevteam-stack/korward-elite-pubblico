#!/usr/bin/env node
/* [giri 1902-1904 · PO-2129-2131, coordinatore 24/12 «le persone che riempiono queste scene», Antonio «Spingi»] GUARDIANO: LE PERSONE FUORI DAL CAMPO.
   Ogni scena vera a 384 x 758, camera ferma, verde e rosso (window.__CPM_NO_G1902/1903/1904) alternati V-R-R-V. Misure:
   (A) ABITI: gli stili chiesti al sarto, solo nel verde (firma: giacca; infermeria: camice; fisio: polo; autografi e parata: almeno 3 capi diversi; gala: smoking e
   abito da sera); (B) PLATEA (beneficenza, sala stampa): in 5 s almeno il 90% delle teste si muove e nessuna coppia di vicini fa la stessa mossa; nel rosso ferme o
   assenti; (C) BAMBINI (scuola, ospedale): incarnati tutti diversi e nessuno bianco come il gesso (nel rosso almeno uno, o tutti uguali); (D) COSTO: tempo di un disegno (mediana di
   25 con readPixels, giro migliore dei due) entro x1,06 del rosso o 1,5 ms, e passo della platea sotto 1 ms. Uso: node persone-1902.mjs firma,scuola. Foto in out/persone-1902/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const OUT = new URL('./out/persone-1902/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = Z.firma[1].club, SALA = ['SalaStampa1187', { avatarId: 3, club: CLUB, ctx: 'win', jName: 'Laura Benni', opp: { id: 'o2', n: 'Real Costa', a: 'REC', c: '#0b5c3a', c2: '#fff', p: 70, lg: 'ita' }, eroe: 'Marco Ferrante', testate: [] }];
const ATTESA = { firma: 7000, infermeria: 7000, fisio: 7000, autografi: 12000, parata: 22000, gala: 9000, sala: 9000, beneficenza: 8000, scuola: 9000, ospedale: 9000 };
/* la firma cambia inquadratura da sola: per il tempo e la foto si usa un punto fermo */
const CAM = { firma: [1.9, 1.75, 2.2, 0.1, 0.85, -0.1, 42] }, STILI = { firma: ['giacca'], infermeria: ['camice'], fisio: ['polo'] }, nomi = (process.argv[2] || Object.keys(ATTESA).join(',')).split(',');
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
/* [giro 3284] i quattro bracci di una scena si aprono insieme (in fila il guardiano superava i 12 minuti e finiva tagliato); per il tempo di un disegno le pagine si fermano
   tutte e si misurano una alla volta, V-R-R-V come prima. braccio() prepara la scena e rende la misura da chiamare. */
async function braccio(nm, rosso, foto) {
  const S = nm === 'sala' ? SALA : Z[nm], ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, deviceScaleFactor: 1.5 }), page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { const Q = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = f => Q(t => { if (window.__FERMA3284) window.requestAnimationFrame(f); else f(t); }); window.__CPM_GLB = true; if (r) window.__CPM_NO_G1902 = window.__CPM_NO_G1903 = window.__CPM_NO_G1904 = window.__CPM_NO_G2053 = 1; }, rosso);/* giro 2053: luci e cartelli piu' leggeri pagano il pubblico vero, il confronto e' con la sala di prima */
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
  await page.evaluate(([c, p, bimbi]) => {
    const Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { if (k.isPerspectiveCamera && s.isScene) window.__SC = [s, k, r, R]; return R(s, k); }; return r; };
    /* [giro 2050] il caso peggiore si provoca: il sorteggio dell'aspetto da' a tutti i bambini la pelle piu' chiara (coi semi di oggi non capita piu' da solo, e il rosso non cadeva) */
    if (bimbi) { const S0 = (0, eval)('SKIN_TONES')[0], ap = (0, eval)('appearanceFromSeed'), h0 = window.hashStr; let k = 1; while (k < 9999 && ap(k).skin !== S0) k++; window.hashStr = t => /^impegno863\//.test(t) ? k : h0(t); }
    const C = (0, eval)(c), f = () => {}; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;right:0;top:0;height:758px'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, { ...p, onDone: f, onClose: f, onFine: f, onChiudi: f }));
  }, [S[0], S[1], /scuola|ospedale/.test(nm)]);
  await page.waitForFunction(() => window.__SC, null, { timeout: 60000 }); await sleep(ATTESA[nm]);
  /* con quattro pagine insieme la scena si riempie piu' tardi: si aspetta che il numero di pezzi disegnati sia fermo da 6 s (al massimo altri 40) */
  for (let n0 = -1, f = 0, k = 0; f < 6 && k < 40; k++) { const n1 = await page.evaluate(() => { let n = 0; window.__SC[0].traverseVisible(o => { if (o.isMesh) n += o.isInstancedMesh ? o.count : 1; }); return n; }); f = n1 === n0 ? f + 1 : 0; n0 = n1; await sleep(1000); }
  const teste = () => page.evaluate(() => { const o = window.__CPM_PLATEA1903; return o ? o.gente.map(g => Array.from(g.t.instanceMatrix.array.slice(g.i * 16, g.i * 16 + 11))) : null; });
  const ferma = si => page.evaluate(v => { window.__FERMA3284 = v; }, si);
  return { ferma, misura: async () => {
  let T0 = null, T1, T2; if (/sala|beneficenza/.test(nm)) { await ferma(false); await sleep(1000); T0 = await teste(); await sleep(4500); T1 = await teste(); await sleep(4500);/* sul banco carico il tempo di scena corre meno di quello vero: 9 s qui ne valgono circa 5 */ T2 = T1 && await teste(); await ferma(true); await sleep(200); }
  const r = await page.evaluate(v => {
    let [s, k, r, R] = window.__SC; if (v) { k = k.clone(); k.position.set(v[0], v[1], v[2]); k.lookAt(v[3], v[4], v[5]); k.fov = v[6]; k.updateProjectionMatrix(); k.updateMatrixWorld(true); R(s, k); } const G = r.getContext(), px = new Uint8Array(4), t = [], O = window.__CPM_PLATEA1903; let passo = 0;
    for (let i = 0; i < 25; i++) { const t0 = performance.now(); R(s, k); G.readPixels(0, 0, 1, 1, G.RGBA, G.UNSIGNED_BYTE, px); t.push(performance.now() - t0); }
    const chiamate = r.info.render.calls; if (O) { const t0 = performance.now(); for (let i = 0; i < 50; i++) O.passo(900 + i / 30); passo = (performance.now() - t0) / 50; }
    const pelli = [], tr = new Set(); let mpx = 0; s.traverse(o => { const M = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of M) { if (m.name === 'Std_Skin_Arm') pelli.push([m.color.r, m.color.g, m.color.b].map(v => +v.toFixed(3))); if (m.map && m.map.image && !tr.has(m.map.image)) { tr.add(m.map.image); mpx += m.map.image.width * m.map.image.height / 1e6; } } });
    return { ms: +t.sort((a, c) => a - c)[12].toFixed(1), chiamate, passo: +passo.toFixed(2), mpx: +mpx.toFixed(1), pelli, stili: Object.keys(window.__CPM_STILI1902 || {}), gala: !!(window.__CPM_G1902W && window.__CPM_G1902W.gala), foto: r.domElement.toDataURL('image/jpeg', .85) };
  }, CAM[nm] || null);
  if (foto) fs.writeFileSync(new URL(`${nm}-${rosso ? 'rosso' : 'verde'}.jpg`, OUT), Buffer.from(r.foto.split(',')[1], 'base64')); delete r.foto;
  /* due vicini sincroni lo sono sempre: la coppia conta solo se fa la stessa mossa in tutti e due gli intervalli (in uno solo capita per caso, 2 volte su 4 in sala stampa) */
  if (T0 && T1 && T2) { const n = v => Math.hypot(...v), D = (A, B) => A.map((a, i) => a.map((v, j) => B[i][j] - v)), d = D(T0, T1), d2 = D(T1, T2), pari = (q, i) => n(q[i]) > 0.03 && n(q[i].map((x, j) => x - q[i - 1][j])) < 0.15 * n(q[i]); r.mosse = d.filter((v, i) => n(v) > 0.01 || n(d2[i]) > 0.01).length / d.length; r.doppie = d.filter((v, i) => i && pari(d, i) && pari(d2, i)).length; }
  if (pe.length) no(nm + ' errore di pagina: ' + pe[0]); await ctx.close(); return r; } };
}
for (const nm of nomi) try {
  const Q = await Promise.all([braccio(nm, false, 1), braccio(nm, true, 1), braccio(nm, true), braccio(nm, false)]); for (const q of Q) await q.ferma(true); await sleep(400);
  const V = await Q[0].misura(), R = await Q[1].misura(), R2 = await Q[2].misura(), V2 = await Q[3].misura(), mv = Math.min(V.ms, V2.ms), mr = Math.min(R.ms, R2.ms), p0 = ok;
  for (const s of STILI[nm] || []) if (!V.stili.includes(s)) no(`${nm} A manca ${s}: ${V.stili}`);
  if (/autografi|parata/.test(nm) && V.stili.length < 3) no(`${nm} A solo ${V.stili.length} capi`); if (nm === 'gala' && !V.gala) no('gala A abiti da sera assenti'); if (R.stili.length || R.gala) no(nm + ' A rosso: abiti ancora presenti');
  if (/sala|beneficenza/.test(nm)) { if (!(V.mosse >= 0.9 && V.doppie === 0)) no(`${nm} B teste mosse ${V.mosse}, vicini uguali ${V.doppie}`); if (R.mosse) no(nm + ' B rosso: la platea si muove'); if (!(V.passo < 1)) no(`${nm} D passo ${V.passo} ms`); }
  if (/scuola|ospedale/.test(nm)) { const u = P => new Set(P.map(String)).size, gesso = P => P.filter(c => Math.min(...c) > 0.3).length; if (!(V.pelli.length >= 3 && u(V.pelli) === V.pelli.length && !gesso(V.pelli))) no(`${nm} C ${JSON.stringify(V.pelli)}`); if (!gesso(R.pelli) && u(R.pelli) === R.pelli.length) no(`${nm} C rosso: incarnati diversi e nessuno di gesso ${JSON.stringify(R.pelli)}`); }
  if (!(mv <= Math.max(1.06 * mr, mr + 1.5))) no(`${nm} D ${mv} ms contro ${mr}`);
  console.log(`${nm} ${ok ? 'ok' : p0 ? 'ROSSO' : '(gia\' rosso)'} · un disegno ${mv} ms contro ${mr} · chiamate ${V.chiamate} contro ${R.chiamate} · trame ${V.mpx} Mpx contro ${R.mpx} · abiti ${V.stili.join('+') || (V.gala ? 'sera' : '-')}${V.mosse != null ? ` · teste mosse ${Math.round(100 * V.mosse)}%, passo ${V.passo} ms` : ''}`);
} catch (e) { no(nm + ' ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'persone-1902: VERDE' : 'persone-1902: ROSSO'); process.exit(ok ? 0 : 1);
