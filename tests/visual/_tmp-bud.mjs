#!/usr/bin/env node
/* [giro 1631 · coordinatore 23/12 notte: «Antonio chiede stadi piu' belli e highlights WOW: tu proteggi la fluidita'»]
   GUARDIANO DEL BILANCIO GRAFICO DEGLI HIGHLIGHTS. Misura, sul banco, quanto costa disegnare un highlight e lo confronta coi tetti
   scritti in tetti-1631.json (la base misurata su main il 24/12 notte, piu' un margine dichiarato per voce).
   Tre condizioni (giorno sereno, notte serena, notte con pioggia), due scene (gi14 punizione dalla fascia, gi50 tiro), pagina nuova per
   condizione, telefono 412x915, corpi accesi, in fase di scelta, a coda delle teste vuota. Per ogni scena, 5 s a processore x4:
     chiamate di disegno e triangoli per fotogramma (somma di TUTTI i render del fotogramma, ombre comprese),
     tempo JS del fotogramma (mediana e 90°), programmi, trame vive (numero e MB stimati w*h*4 delle immagini uniche della scena),
     memoria JS dopo una raccolta forzata, MB scaricati dall'apertura (byte veri in rete).
   VERDE: ogni voce sotto il suo tetto, nessun errore di pagina.
   ROSSO (CPM_ROSSO1631=1): la sonda aggiunge davanti alla camera 400 cubi con ombra e una trama 2048 (= un effetto caro dimenticato acceso);
   il guardiano deve bocciarlo. CPM_MISURA1631=1 stampa i numeri e riscrive la base (solo per chi rifa' la base, con motivo).
   Per i thread grafici: un effetto nuovo deve stare sotto i tetti; se serve alzarne uno, lo si dice con la misura, mai in silenzio. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO1631 === '1', MISURA = process.env.CPM_MISURA1631 === '1';
const CPU = +(process.env.CPM_CPU1631 || 4);
const COND = (process.env.CPM_COND1631 || 'giorno,notte,pioggia').split(',');
const SCENE = (process.env.CPM_GI1631 || '14,50').split(',').map(Number);
const DEF = { giorno: { tod: 'day', wx: 'sunny' }, notte: { tod: 'night', wx: 'sunny' }, pioggia: { tod: 'night', wx: 'rain' } };
const FILE = new URL('./tetti-1631.json', import.meta.url);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function condizione(nome) {
  const d = DEF[nome];
  const prepara = async p => { await p.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_NO_G2764 = 1; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = o.tod; window.__CPM_NO_ESIT2112 = 1;
    const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer;
      const N = function (x) { const r = new O(x); const R = r.render.bind(r);
        r.render = (sc, c) => { const out = R(sc, c); try { if (sc && sc.isScene && sc.children.length > 20) { window.__SC1631 = sc; window.__R1631 = r; window.__CAM1631 = c; }
          const F = window.__F1631; if (F && F.on && sc && sc.isScene) { F.calls += r.info.render.calls; F.tri += r.info.render.triangles; } } catch (e) {} return out; };
        return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 5);
    const RAF = window.requestAnimationFrame.bind(window); window.__F1631 = { on: false, js: [], c: [], t: [], calls: 0, tri: 0, n: 0 };
    window.requestAnimationFrame = cb => RAF(ts => { const F = window.__F1631; if (!F.on) return cb(ts); const a = performance.now(); try { cb(ts); } finally { F.js.push(performance.now() - a); F.t.push(ts); } }); }, d); };
  const net = { byte: 0 };
  const { page } = await apriPartita780(b, port, { name: 'Bil1631', query: { cpmwx: d.wx } }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => {
    const cdp0 = await p.context().newCDPSession(p); await cdp0.send('Network.enable'); cdp0.on('Network.loadingFinished', e => { net.byte += e.encodedDataLength || 0; }); await prepara(p); } });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  const cdp = await page.context().newCDPSession(page); await cdp.send('HeapProfiler.enable');
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  const codaVuota = async () => { let ok = 0; for (let i = 0; i < 480 && ok < 6; i++) { const n = await page.evaluate(() => { try { return _MCQ496.length; } catch (e) { return 0; } }); ok = n === 0 ? ok + 1 : 0; await sleep(500); } };
  await codaVuota();
  const leggi = () => page.evaluate(() => { const F = window.__F1631; F.on = false; const M = new Map(); F.t.forEach((ts, i) => M.set(ts, (M.get(ts) || 0) + F.js[i]));
      const js = [...M.values()].sort((a, b) => a - b), n = M.size; const q = (a, p) => a.length ? +a[Math.min(a.length - 1, Math.floor(a.length * p))].toFixed(1) : null;
      const R = window.__R1631, S = window.__SC1631; const V = new Set(); let px = 0;
      if (S) S.traverse(o => { const ms = o.material ? [].concat(o.material) : []; for (const m of ms) for (const k in m) { const t = m[k]; if (t && t.isTexture && !V.has(t)) { V.add(t); const im = t.image; const w = im && (im.width || im.videoWidth) || 0, h = im && (im.height || im.videoHeight) || 0; px += w * h * (t.generateMipmaps === false ? 1 : 1.33); } } });
      return { fot: n, chiamate: n ? Math.round(F.calls / n) : null, triangoli: n ? Math.round(F.tri / n) : null, jsMed: q(js, 0.5), jsP90: q(js, 0.9),
        programmi: R && R.info.programs ? R.info.programs.length : null, trame: R ? R.info.memory.textures : null, trameMB: +(px * 4 / 1048576).toFixed(1) }; });
  const scene = [];
  for (const gi of SCENE) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 90000 }).catch(() => {});
    await codaVuota(); await sleep(1500);
    if (ROSSO) await page.evaluate(() => { const S = window.__SC1631; if (!S || S.__z1631) return; S.__z1631 = 1; const g = new THREE.BoxGeometry(0.6, 0.6, 0.6);
      const cv = document.createElement('canvas'); cv.width = cv.height = 2048; const x = cv.getContext('2d'); x.fillStyle = '#c33'; x.fillRect(0, 0, 2048, 2048); const t = new THREE.CanvasTexture(cv);
      for (let i = 0; i < 400; i++) { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, color: 0xffffff })); const C = window.__CAM1631, D = new THREE.Vector3(); C.getWorldDirection(D); m.position.copy(C.position).addScaledVector(D, 14).add(new THREE.Vector3(-4 + (i % 20) * 0.4, -2 + Math.floor(i / 20) * 0.2, 0)); m.castShadow = true; m.receiveShadow = true; S.add(m); } });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
    await page.evaluate(() => { const F = window.__F1631; F.js = []; F.t = []; F.calls = 0; F.tri = 0; F.on = true; });
    await sleep(5000);
    const ph1 = await page.evaluate(() => window.__CPM_PHASE());
    const r = await leggi();
    /* la conclusione: esito «riuscito» forzato, misura su tutto hl_result (camera in moto: la base e' il massimo di piu' misure) */
    await page.evaluate(() => { const F = window.__F1631; F.js = []; F.t = []; F.calls = 0; F.tri = 0; F.on = true; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
    await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_result', null, { timeout: 30000 }).catch(() => {});
    await page.waitForFunction(() => window.__CPM_PHASE() !== 'hl_result', null, { timeout: 40000 }).catch(() => {});
    const c = await leggi();
    if (ph1 !== 'hl_choose') r.fot = 0;
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    await cdp.send('HeapProfiler.collectGarbage'); const h = await cdp.send('Runtime.getHeapUsage');
    scene.push({ gi, ...r, heapMB: Math.round(h.usedSize / 1048576), concl: { fot: c.fot, chiamate: c.chiamate, triangoli: c.triangoli, jsMed: c.jsMed, jsP90: c.jsP90 } });
  }
  const scaricatiMB = +(net.byte / 1048576).toFixed(1);
  await page.close(); return { nome, scene, scaricatiMB, pageerror: pe };
}

const R = [];
for (const c of COND) { const x = await condizione(c); R.push(x); console.log(`${ROSSO ? '[rosso] ' : ''}${c}: ${JSON.stringify(x)}`); }
await b.close(); srv.close();

const VOCI = ['chiamate', 'triangoli', 'jsMed', 'jsP90', 'programmi', 'trame', 'trameMB', 'heapMB'];
if (MISURA) {
  const base = { nota: 'base misurata col banco (Chrome del banco, CPU x' + CPU + ', 412x915, corpi accesi): una riga per condizione e scena. tetto = base x margine.',
    margine: { chiamate: 1.15, triangoli: 1.15, jsMed: 1.3, jsP90: 1.35, programmi: 1.15, trame: 1.15, trameMB: 1.15, heapMB: 1.15, scaricatiMB: 1.1, concl: { chiamate: 1.25, triangoli: 1.25, jsMed: 1.35, jsP90: 1.4 } }, base: {} };
  for (const x of R) { base.base[x.nome] = { scaricatiMB: x.scaricatiMB }; for (const s of x.scene) base.base[x.nome]['gi' + s.gi] = { ...Object.fromEntries(VOCI.map(v => [v, s[v]])), concl: s.concl }; }
  fs.writeFileSync(FILE, JSON.stringify(base, null, 1) + '\n'); console.log('base riscritta in tetti-1631.json'); process.exit(0);
}
const T = JSON.parse(fs.readFileSync(FILE, 'utf8')); const sfori = []; let giudicate = 0;
for (const x of R) { const B = T.base[x.nome]; if (!B) { sfori.push(`${x.nome}: nessuna base`); continue; }
  if (x.pageerror.length) sfori.push(`${x.nome}: errori di pagina ${x.pageerror.join(' | ')}`);
  if (x.scaricatiMB > B.scaricatiMB * T.margine.scaricatiMB) sfori.push(`${x.nome}: scaricati ${x.scaricatiMB} MB > tetto ${(B.scaricatiMB * T.margine.scaricatiMB).toFixed(1)}`);
  for (const s of x.scene) { const b0 = B['gi' + s.gi]; if (!b0) { sfori.push(`${x.nome} gi${s.gi}: nessuna base`); continue; }
    if (!(s.fot >= 4) || s.chiamate == null) { sfori.push(`${x.nome} gi${s.gi}: non giudicata (${s.fot} fotogrammi)`); continue; } giudicate++;
    for (const v of VOCI) { const tetto = b0[v] * T.margine[v]; if (s[v] != null && b0[v] != null && s[v] > tetto) sfori.push(`${x.nome} gi${s.gi}: ${v} ${s[v]} > tetto ${+tetto.toFixed(1)} (base ${b0[v]})`); }
    if (!(s.concl && s.concl.fot >= 4)) { sfori.push(`${x.nome} gi${s.gi}: conclusione non giudicata`); continue; }
    for (const v in T.margine.concl) { const bb = b0.concl && b0.concl[v], tetto = bb * T.margine.concl[v]; if (bb != null && s.concl[v] > tetto) sfori.push(`${x.nome} gi${s.gi} conclusione: ${v} ${s.concl[v]} > tetto ${+tetto.toFixed(1)} (base ${bb})`); } } }
const verde = sfori.length === 0 && giudicate === COND.length * SCENE.length;
for (const s of sfori) console.log('  ✗ ' + s);
if (ROSSO) { console.log(!verde ? '✅ PASS budget-1631 [rosso]: la zavorra e\' bocciata' : '❌ FAIL budget-1631 [rosso]: la zavorra passa i tetti'); process.exit(!verde ? 0 : 1); }
console.log(verde ? `✅ PASS budget-1631 (${giudicate} scene sotto i tetti)` : `❌ FAIL budget-1631 (${sfori.length} sfori)`); process.exit(verde ? 0 : 1);
