#!/usr/bin/env node
/* [giro 1343 · PO-1570, coordinatore 22/12 «tempo di apertura e fluidita' di ogni scena fuori partita con CPU x4, a caldo e a freddo:
   quanto resta il velo, fotogrammi lunghi, memoria liberata all'uscita, tasto Salta sempre toccabile da subito»] SONDA.
   Ogni scena si monta da sola sul banco (corpi accesi, 412x915, come compenetrazioni-1342), col processore rallentato CPM_CPU volte
   (default 4) dal momento del montaggio. Due montaggi sulla stessa pagina: A FREDDO (primo, modelli e volti da preparare) e A CALDO
   (smontata e rimontata: cache dei modelli piena). Per ciascuno:
   - primo   ms dal montaggio al primo disegno della scena
   - velo    ms dal montaggio a velo alzato (filtro della tela tolto; «tetto» se si e' alzato per il tetto dei 10 s)
   - salta   ms dal montaggio a «Salta» presente E toccabile (elementFromPoint al centro cade sul tasto); -1 = mai nei primi CPM_SEC s
   - lunghi  compiti lunghi (longtask) dal montaggio: numero, il piu' lungo, somma; e quanti dopo il velo
   - fot     intervalli fra fotogrammi nei CPM_SEC s dopo il velo: mediana, p95, massimo, quanti oltre 200 ms
   - heap    MB di heap JS (dopo raccolta) prima del montaggio, a scena aperta, dopo lo smontaggio: «resta» = dopo - prima
   Uso: node apertura-1343.mjs [scena1,scena2] · CPM_CPU · CPM_SEC (default 6) · CPM_FLAGS='{...}'. Esito out/apertura-1343/<tag>.json */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/apertura-1343/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }],
  pullman: ['Pullman1020', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL', c: '#059669' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD', c: '#7c3aed' }], comp: 'UCL', turno: 'Fase a gironi' }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }],
  impegno: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  ospedale: ['ImpegnoStage863', { tipo: 'ospedale', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  scuola: ['ImpegnoStage863', { tipo: 'scuola', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }],
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
};
import { SCENE as Z1241 } from './zfight-scene-1241.mjs';
for (const [k, v] of Object.entries(Z1241)) if (!SCENE[k] && k !== 'intro' && Array.isArray(v)) SCENE[k] = [v[0], v[1]];
SCENE.ritiro = [Z1241.ritiro[0], Z1241.ritiro[1]];
/* le scene che il gioco apre dentro un involucro con «Salta» si montano con l'involucro (come le apre la carriera) */
const PL = { name: 'Marco Ferrante', avatarId: 3, jerseyNum: 9, club: CLUB, season: 1 };
const INV = {
  firma: ['FirmaScena1019', { firma: { club: CLUB, tipo: 'trasferimento', anni: 3 }, player: PL }],
  impegno: ['ImpegnoScena863', { imp: { tipo: 'spot' }, player: PL }],
  ospedale: ['ImpegnoScena863', { imp: { tipo: 'ospedale' }, player: PL }],
  scuola: ['ImpegnoScena863', { imp: { tipo: 'scuola' }, player: PL }],
  infermeria: ['InfermeriaScena1018', { inf: { tipo: 'visita', club: CLUB, label: 'Visita' }, player: PL }],
  autografi: ['AutografiScena883', { aut: { gradino: 2 }, player: PL }],
  parata: ['ParataCompleta198', { club: CLUB, avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampo876', { compito: null, club: CLUB, coachName: 'Rinaldi' }],
};
if (!process.env.CPM_STAGE) for (const [k, v] of Object.entries(INV)) SCENE[k] = v;
const scelte = process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE);
const CPU = +(process.env.CPM_CPU || 4), SEC = +(process.env.CPM_SEC || 6), FLAGS = process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : null;
const TAG = process.env.CPM_TAG || 'esito';
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ris = {};
const heap = async (cdp) => { await cdp.send('HeapProfiler.collectGarbage'); await sleep(300); await cdp.send('HeapProfiler.collectGarbage'); const h = await cdp.send('Runtime.getHeapUsage'); return +(h.usedSize / 1048576).toFixed(1); };
const MONTA = ([comp, props]) => { try {
  const C = eval(comp); window.__CPM_VELO1029 = { velate: 0, rivelate: 0, tetto: 0, msMax: 0, frSenza: 0 }; const S = window.__AP = { t0: performance.now(), primo: -1, velo: -1, veloTetto: false, salta: -1, fot: [], lunghi: [], chiusa: -1, ev: [], st: '', da: -1, corpi: -1, rese: 0, reseVuote: 0, tl: [], vuoteVis: 0, msVuoteVis: 0, tv: -1 };
  if (!window.__AP_OBS) { window.__AP_OBS = 1; try { new PerformanceObserver(l => { for (const e of l.getEntries()) { const A = window.__AP; if (A && e.startTime >= A.t0) A.lunghi.push([Math.round(e.startTime - A.t0), Math.round(e.duration)]); } }).observe({ type: 'longtask' }); } catch (_e) {} }
  if (!window.__AP_R) { window.__AP_R = 1; const Or = THREE.WebGLRenderer; const N = function (o) { const r = new Or(o); const R = r.render.bind(r); r.render = function (s, c) { const A = window.__AP; if (A && s && s.isScene) { if (A.primo < 0) A.primo = Math.round(performance.now() - A.t0); if (A.corpi < 0 || (window.__AP_TL > 1 && A.tl.length < 400 && !A.stop)) { let n = 0; s.traverse(o => { if (o.isSkinnedMesh) n++; }); A.rese++; if (window.__AP_TL) { let nv = 0; s.traverse(o => { if (!o.isSkinnedMesh) return; for (let p = o; p; p = p.parent) if (p.visible === false) return; nv++; }); let ia = -1; try { ia = _voltiInArrivo1029(s); } catch (_e) {} A.tl.push([Math.round(performance.now() - A.t0), n, nv, ia, (window.__CPM_VELO1029 || {}).velate | 0]); } if (n > 0) { A.corpi = Math.round(performance.now() - A.t0); A.reseVuote = A.rese - 1; } A.nUlt = n; } } const now0 = performance.now(); if (A && s && s.isScene && A.tv >= 0) { A.msVuoteVis += now0 - A.tv; A.tv = -1; } const out = R(s, c); if (A && s && s.isScene && A.corpi < 0 && A.nUlt === 0 && !A.stop) { const f = r.domElement.style.filter || ''; if (f.indexOf('brightness(0)') < 0) { A.vuoteVis++; A.tv = performance.now(); } } return out; }; return r; }; N.prototype = Or.prototype; for (const k of Object.keys(Or)) try { N[k] = Or[k]; } catch (_e) {} THREE.WebGLRenderer = N; }
  if (!window.__AP_L) { window.__AP_L = { volo: 0, n: 0 }; const P = THREE.GLTFLoader.prototype, L0 = P.load; P.load = function (u, ok, pr, ko) { const L = window.__AP_L; L.volo++; L.n++; let f = false; const fine = () => { if (!f) { f = true; L.volo--; } }; return L0.call(this, u, g => { fine(); ok && ok(g); }, pr, e => { fine(); ko && ko(e); }); }; }
  const el = document.createElement('div'); el.id = 'ap1343'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
  const fine = () => { if (S.chiusa < 0) S.chiusa = Math.round(performance.now() - S.t0); };
  const p = { ...props, onDone: fine, onClose: fine, onFine: fine, onEnd: fine, onSkip: fine, onFinish: fine, onContinue: fine, onChiudi: fine };
  const root = ReactDOM.createRoot(el); window.__AP_ROOT = root; root.render(React.createElement(C, p));
  let velato = false; const loop = (t) => { const A = window.__AP; if (A !== S || S.stop) return;
    const now = performance.now(), dt = now - S.t0;
    const cv = el.querySelector('canvas'); const f = cv ? cv.style.filter : '';
    const VW = window.__CPM_VELO1029 || {}; const st = (VW.velate | 0) + ':' + (VW.rivelate | 0);
    if (st !== S.st) { S.st = st; S.ev.push([Math.round(dt), VW.velate | 0, VW.rivelate | 0]); }
    /* la scena e' «aperta» quando ogni velo messo e' stato tolto (o non se n'e' messo nessuno) da almeno 3 s dopo il primo disegno */
    const aperta = S.primo >= 0 && (VW.rivelate | 0) >= (VW.velate | 0) && window.__AP_L.volo === 0;
    if (aperta) { if (S.da < 0) S.da = dt; } else S.da = -1;
    if (S.velo < 0 && aperta && dt - S.da > 3000 && dt > S.primo + 3000) { S.velo = Math.round(VW.velate > 0 ? S.da : S.primo); S.veloTetto = VW.tetto > 0; S.velato = VW.velate > 0; S.fot = S.fot.filter(x => x - S.t0 >= S.velo); }
    if (S.da >= 0) S.fot.push(now); else S.fot.length = 0;
    if (S.salta < 0) { for (const bt of el.querySelectorAll('button')) { if (!/Salta/.test(bt.textContent || '')) continue; const q = bt.getBoundingClientRect(); if (q.width < 4 || q.height < 4) continue; const h = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (h && (h === bt || bt.contains(h))) { S.salta = Math.round(dt); S.saltaWH = [Math.round(q.width), Math.round(q.height)]; break; } } }
    requestAnimationFrame(loop); };
  requestAnimationFrame(loop); return true; } catch (e) { return String(e && e.message); } };
for (const nome of scelte) {
  if (!SCENE[nome]) { console.log(nome, 'sconosciuta'); continue; }
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(f => { window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; window.__CPM_GLB = true; if (f) Object.assign(window, f); window.__AP_TL = +(f && f.__AP_TL) || 0; }, FLAGS);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; });
  const cdp = await ctx.newCDPSession(page); await cdp.send('HeapProfiler.enable');
  const r = { pe };
  for (const giro of ['freddo', 'caldo']) {
    const h0 = await heap(cdp);
    if (CPU > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
    const m = await page.evaluate(MONTA, SCENE[nome]);
    if (m !== true) { r[giro] = { errore: m }; await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); break; }
    const tMax = Date.now() + 60000 * Math.max(1, CPU / 2);
    while (Date.now() < tMax) { const v = await page.evaluate(() => window.__AP.velo); if (v >= 0) break; await sleep(500); }
    await sleep(SEC * 1000);
    const S = await page.evaluate(() => { const S = window.__AP; S.stop = true; return JSON.parse(JSON.stringify(S)); });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    const h1 = await heap(cdp);
    // tocco su Salta: quanto tarda la chiusura (a processore normale; la scena lo deve passare al chiamante)
    let chiusa = -1;
    const bt = await page.$('#ap1343 button:has-text("Salta")');
    if (bt) { try { await page.evaluate(() => { window.__AP.chiusa = -1; window.__AP.t0 = performance.now(); }); await bt.click({ timeout: 3000 }); await sleep(4000); chiusa = await page.evaluate(() => window.__AP.chiusa); } catch (_e) { chiusa = -2; } }
    await page.evaluate(() => { try { window.__AP_ROOT.unmount(); } catch (_e) {} const el = document.getElementById('ap1343'); if (el) el.remove(); });
    await sleep(3000); const h2 = await heap(cdp);
    const iv = []; for (let i = 1; i < S.fot.length; i++) iv.push(S.fot[i] - S.fot[i - 1]); iv.sort((a, c) => a - c);
    const q = p => iv.length ? Math.round(iv[Math.min(iv.length - 1, Math.floor(p * iv.length))]) : -1;
    const lun = S.lunghi; const prima = lun.filter(([t]) => S.velo < 0 || t <= S.velo); const dopo = lun.filter(([t]) => S.velo >= 0 && t > S.velo);
    r[giro] = { primo: S.primo, velo: S.velo, velato: !!S.velato, tetto: S.veloTetto, salta: S.salta, saltaWH: S.saltaWH || null, chiusa,
      lunghi: { n: lun.length, maxApertura: prima.reduce((a, [, d]) => Math.max(a, d), 0), max: lun.reduce((a, [, d]) => Math.max(a, d), 0), somma: lun.reduce((a, [, d]) => a + d, 0), dopoVelo: dopo.length, maxDopo: dopo.reduce((a, [, d]) => Math.max(a, d), 0), primi: lun.slice(0, 6) },
      fot: { n: iv.length, med: q(0.5), p95: q(0.95), max: iv.length ? Math.round(iv[iv.length - 1]) : -1, oltre200: iv.filter(x => x > 200).length },
      heap: { prima: h0, aperta: h1, dopo: h2, resta: +(h2 - h0).toFixed(1) } };
    r[giro].ev = S.ev; r[giro].corpi = S.corpi; r[giro].vuoteVis = S.vuoteVis; r[giro].msVuote = Math.round(S.msVuoteVis); if (S.tl.length) r[giro].tl = S.tl; r[giro].reseVuote = S.reseVuote; const v1 = S.ev.find(e => e[1] > 0); r[giro].vuota = v1 && S.primo >= 0 ? Math.max(0, v1[0] - S.primo) : 0; const x = r[giro]; console.log(`${nome.padEnd(13)} ${giro.padEnd(6)} primo ${x.primo} velo ${x.velo}${x.velato ? '' : '(senza)'} vuota ${x.vuota} stanzaVuota ${Math.round(S.msVuoteVis)}ms (${S.vuoteVis}/${S.reseVuote} fot)${x.tetto ? '(tetto)' : ''} salta ${x.salta} chiusa ${x.chiusa} | lunghi ${x.lunghi.n} maxApertura ${x.lunghi.maxApertura} dopoVelo ${x.lunghi.dopoVelo}/${x.lunghi.maxDopo} | fot med ${x.fot.med} p95 ${x.fot.p95} max ${x.fot.max} >200 ${x.fot.oltre200}/${x.fot.n} | heap ${h0}→${h1}→${h2} resta ${x.heap.resta}`);
  }
  if (pe.length) console.log(nome, 'errori', pe.slice(0, 3));
  ris[nome] = r; await ctx.close();
  const f = new URL(TAG + '.json', OUT); let prev = {}; try { prev = JSON.parse(fs.readFileSync(f)); } catch (_e) {} fs.writeFileSync(f, JSON.stringify({ ...prev, ...ris, _cpu: CPU }, null, 1));
}
await b.close(); srv.close();
/* GIUDICE (CPM_GIUDICE=1): nelle scene coi corpi la stanza vuota a tela scoperta (tempo fra un disegno senza corpi e senza velo e il
   disegno dopo) resta sotto CPM_VUOTE_MAX ms (default 500) a freddo e a caldo; a caldo «Salta» toccabile entro CPM_SALTA_MAX ms (default 1500,
   processore x4; il tempo di «Salta» a caldo varia molto fra due giri, quindi il braccio rosso giudica solo la stanza vuota: CPM_SOLO_VUOTA=1). */
if (process.env.CPM_GIUDICE) {
  const VMAX = +(process.env.CPM_VUOTE_MAX || 500), SMAX = +(process.env.CPM_SALTA_MAX || 1500); const rossi = [];
  for (const [n, r] of Object.entries(ris)) for (const g of ['freddo', 'caldo']) { const x = r[g]; if (!x || x.errore) { rossi.push(`${n} ${g}: non montata`); continue; }
    if (x.corpi < 0) rossi.push(`${n} ${g}: nessun corpo in scena (non giudicata)`);
    if (x.msVuote > VMAX) rossi.push(`${n} ${g}: stanza vuota a tela scoperta per ${x.msVuote} ms (${x.vuoteVis} fotogrammi, max ${VMAX} ms)`);
    if (!process.env.CPM_SOLO_VUOTA && g === 'caldo' && !(x.salta >= 0 && x.salta <= SMAX)) rossi.push(`${n} ${g}: «Salta» toccabile a ${x.salta} ms (max ${SMAX})`); }
  console.log(rossi.length ? 'ROSSO\n  ' + rossi.join('\n  ') : 'VERDE'); process.exit(rossi.length ? 1 : 0);
}
