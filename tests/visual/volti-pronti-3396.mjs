#!/usr/bin/env node
/* [giro 3396 · PO-3623, Antonio 28/12 «Il viso del pacchetto [...] non deve mai comparire. Mi raccomando, all'ottimizzazione 3D»] GUARDIANO: I VOLTI ARRIVANO GIA' COTTI.
     A  c'e' un file per ogni figurina, tutti della stessa ricetta di oggi e coi dati di oggi (chi cambia la cottura o un ritratto senza rifarli: ROSSO; si rifanno con
        node tools/volti-pronti-3396.mjs);
     B  quattro volti: scaricati = cotti sul posto (trama: scarto medio <= 2,5 su 255; punti entro 0,02 mm; maschera identica);
     C  nel gioco: otto persone chieste dalla scena si vestono scaricando, senza cuocere nemmeno un volto.
     D  [giro 3399] il sito aperto dal banco (dist-web?cpmtest=1, codice minificato) confronta la ricetta del sito: prima scartava tutti i file e le misure dei tempi
        cuocevano volti che in gioco arrivano pronti;
   ROSSO (__CPM_NO_G3396): in C si torna a cuocere, nessun file chiesto. «Non giudicato» = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = m => { ok = false; console.log('✗ ' + m); }, DIR = new URL('../../assets/teste470/pronte/', import.meta.url).pathname;
async function pagina(w) { const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x); await p.addInitScript(w => Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1 }, w), w);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await p.evaluate(async () => { await voltiPronti225(20000, false); await new Promise(ok => _prep470(ok)); }); return { x, p }; }
const scena = () => async () => { const G = VOLTI23.idx.g, t0 = performance.now(); let cotte = 0; const C = _cotto496; _cotto496 = function (...a) { cotte++; return C(...a); };/* non _cuoci470g: il suo testo fa parte della ricetta */
  const L = Array.from({ length: 8 }, (_, i) => { const g = G[i * 97 + 5], av = new THREE.Group(); testa470(av, { n: g.n, p: g.p, file: VOLTI23.idx.base + g.f }); return av; });
  while (performance.now() - t0 < 60000 && L.some(a => !a.userData.testa470.pronta)) await new Promise(r => setTimeout(r, 20));
  return { pronte: L.filter(a => a.userData.testa470.pronta).length, cotte, ms: Math.round(performance.now() - t0), W: window.__CPM_G3396 || null }; };
try {
  const { x, p } = await pagina({});
  const att = await p.evaluate(() => { const I = VOLTI23.idx; return I.g.concat(I.s || []).filter(g => TESTE470.dati.t[g.n + '']).map(g => [g.n, _firma502() + '§' + _chi3396(g.n, TESTE470.dati.t[g.n + ''], g.p || null)]); });
  const letto = n => { try { const q = fs.readFileSync(DIR + n + '.bin'), h = q.readUInt32LE(0), m = JSON.parse(q.subarray(8, 8 + h).toString()); return [m.firma + '§' + m.chi, q.length]; } catch { return null; } };
  let man = [], vec = [], kb = 0; const V = new Set(); for (const [n, c] of att) { if (V.has(n)) continue; V.add(n); const l = letto(n); if (!l) man.push(n); else { kb += l[1] / 1024; if (l[0] !== c) vec.push(n); } }
  console.log(`A · figurine ${V.size} · senza file ${man.length} · di un'altra ricetta ${vec.length} · ${(kb / V.size).toFixed(0)} KB l'uno`);
  if (V.size < 900) no('A: non giudicato, figurine ' + V.size); if (man.length) no('A: senza file ' + man.slice(0, 8)); if (vec.length) no('A: da rifare ' + vec.slice(0, 8) + ' → node tools/volti-pronti-3396.mjs'); if (kb / V.size > 110) no('A: file troppo grandi');
  const B = await p.evaluate(async () => { const G = VOLTI23.idx.g, S = TESTE470, o = []; for (const i of [3, 260, 517, 881]) { const g = G[i], f = { n: g.n, p: g.p || null, file: VOLTI23.idx.base + g.f }, k = f.n + '', riga = S.dati.t[k];
      delete S.rit[k]; await new Promise(ok => _disco502(f.n, riga, f.p, ok)); const A = S.rit[k]; if (!A || !A.tex) { o.push({ n: f.n, err: 'non arrivato' }); continue; } delete S.rit[k];
      const R = await new Promise(ok => _leggi470(f.n, f.file, riga, f.p, ok)); R.mod = _modello470(R); _tex502(R, _cuoci470(R.mod, f.p)); const px = c => c.getContext('2d').getImageData(0, 0, 512, 512).data, a = px(A.tex.image), c = px(R.tex.image); let d = 0, q = 0; for (let j = 0; j < a.length; j++) if (j % 4 < 3) { d += Math.abs(a[j] - c[j]); q++; }
      let cov = 0; for (let j = 0; j < 262144; j++) if (A.cotta.cov8[j] !== R.cotta.cov8[j]) cov++; let mm = 0; for (const l of ['lod0', 'lod1', 'lod2']) { const P = _pos502(S.geo[l], R.mod).pos, Q = A.mod.pos502[l].pos; for (let j = 0; j < P.length; j++) mm = Math.max(mm, Math.abs(P[j] - Q[j]) * 1000); }
      o.push({ n: f.n, trama: +(d / q).toFixed(2), maschera: cov, mm: +mm.toFixed(4) }); } return o; });
  const D = await p.evaluate(() => { const f = _firma502(), banco = _ricetta3396(f); window.__CPM_APP2_3039 = 'prova'; const sito = _ricetta3396(f); delete window.__CPM_APP2_3039; return { banco: banco === f, sito: sito !== f && f.endsWith(sito) }; });
  console.log('D · ' + JSON.stringify(D)); if (!D.banco || !D.sito) no('D: la ricetta non distingue banco e sito');
  console.log('B · ' + JSON.stringify(B)); for (const r of B) if (r.err || r.trama > 2.5 || r.maschera || r.mm > 0.02) no('B: diverso da quello cotto ' + JSON.stringify(r));
  await x.close();
  const v = await pagina({}), Vv = await v.p.evaluate(scena()); await v.x.close(); const r = await pagina({ __CPM_NO_G3396: 1 }), Rr = await r.p.evaluate(scena()); await r.x.close();
  console.log('C · verde ' + JSON.stringify(Vv)); console.log('C · rosso ' + JSON.stringify(Rr));
  if (Vv.pronte !== 8 || Vv.cotte) no('C verde: volti cotti sul telefono'); if (!(Rr.cotte >= 8 || (Rr.cotte && Rr.pronte < 8)) || Rr.W) no('C rosso: non torna a cuocere');
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'volti-pronti-3396: VERDE · rosso come atteso' : 'volti-pronti-3396: ROSSO'); process.exit(ok ? 0 : 1);
