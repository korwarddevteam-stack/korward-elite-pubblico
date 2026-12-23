#!/usr/bin/env node
/* [giro 1185 · PO-1411, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»;
   coordinatore 21/12 16:44 «tieni il costo di ogni scena sotto circa il 15%»]
   GUARDIANO: LA FESTA NELLO SPOGLIATOIO SEMBRA UNA FESTA. Spogliatoio854 tipo festa (gavettone, come lo apre il gioco dopo una coppa vinta)
   a tutto schermo (412 x 915), corpi accesi, due bracci su pagine nuove: verde e rosso (window.__CPM_NO_G1185 = festa di prima). Misure a 2 s di scena:
   (A) testimone __CPM_FESTA1185: almeno 10 bottiglie, 10 bicchieri, 3 sciarpe, 10 stelle filanti, 800 coriandoli per terra e 200 in volo (rosso: assente);
   (B) DETTAGLIO sul pavimento (righe 62-90%, dove cadono i coriandoli) e nella fascia della panca (righe 30-50%): gradiente medio di luminanza,
       verde almeno SOGLIA_B volte il rosso;
   (C) COSTO: chiamate di disegno verde <= rosso + 6; fotogrammi (il migliore di quattro finestre da 3 s) verde >= 0,85 x rosso; texture (senza le mappe testa+capelli dei corpi: misurate da 6,7 a 9,9 Mpx fra due pagine dello STESSO braccio) entro
       +1,0 Mpx; heap dopo due raccolte forzate entro +15 MB. Errori di pagina = rosso. Foto in out/festa-1185/{verde,rosso}.png. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/festa-1185/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const festa = { io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: true, marcNome: 'Giro Prova', marcNum: null, marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'x', avv: 'AC Lombarda', seme: 1 };
const P = { club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, tipo: 'festa', festa, mister: { name: 'Carlo Bruni', style: 'Offensivo' } };
const SOGLIA_B = { panca: 1.0, pavimento: 1.15 };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = 0; x < w - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_SCENA_festa = 'gavettone'; localStorage.setItem('cpm-intro-seen', '1'); if (r) window.__CPM_NO_G1185 = 1; }, rosso);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.readyState === 'complete');
  await page.evaluate(() => { const W = window.__R1185 = { n: 0 }; const Orig = THREE.WebGLRenderer; const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N; });
  await page.evaluate(p => window.__CPM_APRI854(p), P);
  await page.waitForFunction(() => ((window.__CPM_G854 || {}).tScena || 0) >= 2, null, { timeout: 120000 }).catch(() => {});
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 412, height: 915 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, panca: gradiente(png, 0.30, 0.50), pavimento: gradiente(png, 0.62, 0.90) };
  Object.assign(R, await page.evaluate(async () => { const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__R1185.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1185.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti */
    return { festa: window.__CPM_FESTA1185 || null, scena: (window.__CPM_G854 || {}).scena, calls: window.__R1185.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(), tt = new Set(); let px = 0, pt = 0; if (window.__R1185.sc) window.__R1185.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) { if (!/^KorwardNativeHair_/.test(m.name || '')) tx.add(m[k]); else tt.add(m[k]); } }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); tt.forEach(t => { const im = t.image; if (im && im.width) pt += im.width * im.height; }); window.__T1185 = +(pt / 1e6).toFixed(2); return +(px / 1e6).toFixed(2); })(), mpxTeste: window.__T1185 }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  /* [rossi del treno grande, 23/12] due pagine per braccio in ordine verde-rosso-rosso-verde: il banco condiviso rallenta a scatti e il primo braccio
     pagava il carico (misurato: 8,3 contro 11,7 fotogrammi/s con un altro guardiano accanto, 12 contro 12,7 da solo). Per i
     fotogrammi vale la pagina migliore di ciascun braccio; il resto si legge dalla prima. */
  const V = await braccio(false), Rr = await braccio(true), Rr2 = await braccio(true), V2 = await braccio(false);
  V.fps = Math.max(V.fps, V2.fps); Rr.fps = Math.max(Rr.fps, Rr2.fps); V.pe = V.pe.concat(V2.pe); Rr.pe = Rr.pe.concat(Rr2.pe);
  console.log(`trame delle teste (fuori dal conto C, cambiano fra due pagine dello stesso braccio: la riduzione a 1024 e la tinta della pelle arrivano in ordine diverso): verde ${V.mpxTeste}/${V2.mpxTeste} rosso ${Rr.mpxTeste}/${Rr2.mpxTeste} Mpx`);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  if (V.scena !== 'gavettone') no(`scena aperta: ${V.scena} (attesa gavettone)`);
  const F = V.festa; if (!(F && F.bottiglie >= 10 && F.bicchieri >= 10 && F.sciarpe >= 3 && F.filanti >= 10 && F.terra >= 800 && F.volo >= 200)) no(`A verde: ${JSON.stringify(F)}`);
  if (Rr.festa) no(`A rosso: ${JSON.stringify(Rr.festa)} (atteso assente)`);
  for (const k of ['panca', 'pavimento']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(2)})`);
  if (!(V.calls <= Rr.calls + 6)) no(`C chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls} + 6`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`C fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`C heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.0)) no(`C texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,0 (le teste cotte variano fra due pagine: misurato 0,8 Mpx a parita' di trame)`);
  console.log(`C costo: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'festa-1185: VERDE' : 'festa-1185: ROSSO'); process.exit(ok ? 0 : 1);
