#!/usr/bin/env node
/* [giro 3577 · PO-3804] GUARDIANO — SOTTO LA TUTA NON SI DIPINGE LA DIVISA, E L'ABITO RESTA UGUALE.
   Chi in scena porta tuta, giacca o camice riceveva prima la divisa da gara dipinta per intero e subito dopo l'abito che la copre tutta. Ora la divisa sotto non si dipinge.
   COME MISURA: ogni scena si apre due volte nella stessa pagina, prima col giro spento (riferimento) e poi acceso. Per ogni pezzo vestito si confrontano nome, visibilita', colore e materiale, e la
   trama punto per punto. Fuori dalla scarpa i punti devono essere uguali (3 su 255 di tolleranza: i punti semitrasparenti della tela si arrotondano); sulla scarpa (ombra presa dal modello, non piu' dal calzettone nascosto) al massimo SCARPA punti di differenza media.
     A · stessi pezzi vestiti, stessi materiali   B · stesse trame   C · calzettoni dipinti: meno del riferimento, zero dove sono tutti vestiti (firma, ufficio)
   Uso: npm run sotto-tuta-3577 · CPM_ROSSO=1 (__CPM_NO_G3577 in tutti e due i giri) deve fallire C. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', SCARPA = 6, SOLO = process.argv.slice(2);
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, ko = new Set(), errs = [];
const ok = (l, c, m) => { if (!c) ko.add(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function scena(n) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x); p.on('pageerror', e => errs.push(n + ' ' + String(e.message).slice(0, 160)));
  await p.addInitScript(() => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1, __CPM_UFFICIO862: 1, __CPM_NO_G3478: 1, __CPM_NO_G3034: 1, __CPM_NO_G3435: 1, __CPM_T1105: 1 }); });
  await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root')?.children.length > 0 && window.THREE, null, { timeout: 60000 });
  await p.evaluate(() => { const G = THREE.WebGLRenderer; window.__R = []; THREE.WebGLRenderer = function (o) { const r = new G(o); window.__R.push(r); return r; }; THREE.WebGLRenderer.prototype = G.prototype; document.getElementById('root').style.display = 'none'; window.__G = []; });
  for (const spento of [true, false]) {
    await p.evaluate(([comp, props, s]) => { window.__CPM_NO_G3577 = s ? 1 : 0; window.__CPM_SOCKS061 = []; window.__R.length = 0; const el = window.__el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el); window.__rt = ReactDOM.createRoot(el); window.__rt.render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, props)); }, [...SCENE[n], spento || ROSSO]);
    await p.waitForFunction(() => window.__R.some(r => r.__velo1029 && r.__velo1029.fatto), null, { timeout: 60000 });
    for (let i = 0, pr = -1, f = 0; i < 40 && f < 4; i++) { const c = await p.evaluate(() => { let c = 0; for (const r of window.__R) { const s = r.__velo1029 && r.__velo1029.u3398; if (s) s.traverse(q => { if (q.userData && q.userData.abito573) c++; }); } return c; }); f = c === pr ? f + 1 : 0; pr = c; await sleep(500); }
    await p.evaluate(() => { const M = eval('_MASC573'), g = { pezzi: [], calze: window.__CPM_SOCKS061.length, corpi: 0 };
      for (const r of window.__R) { const s = r.__velo1029 && r.__velo1029.u3398; if (!s) continue; s.traverse(av => { if (!(av.userData && av.userData.abito573)) return; g.corpi++; av.traverse(q => { if (!q.isMesh) return; for (const m of [].concat(q.material || [])) { if (!/^Hyper|^Material\.001$/.test((m && m.name) || '')) continue; const im = m.map && m.map.image; let D = null; try { if (im && im.getContext) D = im.getContext('2d').getImageData(0, 0, im.width, im.height).data; } catch (e) {}
        g.pezzi.push({ nome: m.name + '/' + q.name.replace(/_\d+$/, ''), D, P: (m.map && m.map.userData && m.map.userData.piede2185 && m.map.userData.piede2185) || null, L: im ? im.width : 0, st: [q.visible, m.color && m.color.getHexString(), m.emissive && m.emissive.getHexString(), m.roughness, m.metalness, m.side, m.polygonOffset, m.polygonOffsetFactor, m.polygonOffsetUnits, !!m.map, m.transparent, m.depthWrite, q.geometry.attributes.position.count].join() }); } }); }); }
      window.__G.push(g); window.__rt.unmount(); window.__el.remove(); }); await sleep(800);
  }
  const o = await p.evaluate(() => { const [r, v] = window.__G, o = { corpi: [r.corpi, v.corpi], pezzi: [r.pezzi.length, v.pezzi.length], calze: [r.calze, v.calze], mat: [], fuori: 0, scarpa: 0, scarpaN: 0, trame: 0, peggio: '' };
    /* i corpi possono arrivare in ordine diverso: a ogni pezzo il compagno con lo stesso nome piu' simile, usato una volta */
    const lib = v.pezzi.slice(); for (const a of r.pezzi) { let best = -1, bd = null, bm = 1e9; for (let i = 0; i < lib.length; i++) { const c = lib[i]; if (c.nome !== a.nome || c.L !== a.L) continue; let d = { f: 0, s: 0, n: 0 }; if (a.D && c.D) { for (let k = 0; k < a.D.length; k += 4) { const e = Math.max(Math.abs(a.D[k] - c.D[k]), Math.abs(a.D[k + 1] - c.D[k + 1]), Math.abs(a.D[k + 2] - c.D[k + 2])); if (!e) continue; if (a.P && (a.P.M[k >> 2] || (a.P.F && a.P.F[k >> 2]))) { d.s += e; d.n++; } else if (e > 3) d.f++; } } else if (!!a.D !== !!c.D) d.f = 1e8; const m = d.f * 1000 + d.s + (a.st === c.st ? 0 : 1e6); if (m < bm) { bm = m; best = i; bd = d; } }
      if (best < 0) { o.mat.push(a.nome + ' manca'); continue; } const c = lib.splice(best, 1)[0]; if (c.st !== a.st) o.mat.push(a.nome + ' ' + a.st + ' / ' + c.st); if (a.D) o.trame++; if (bd.f) { o.fuori += bd.f; o.peggio = a.nome + ' ' + bd.f; } const q = a.P ? bd.s / Math.max(1, a.P.M.reduce((t, v) => t + v, 0)) : 0; if (q > o.scarpa) o.scarpa = +q.toFixed(2); o.scarpaN = Math.max(o.scarpaN, bd.n); } return o; });
  await x.close(); return o;
}
const NOMI = SOLO.length ? SOLO : ['firma', 'ufficio', 'fisio', 'infermeria'];
for (const n of NOMI) { try { const o = await scena(n);
  ok('A', o.corpi[0] > 0 && o.corpi[0] === o.corpi[1] && o.pezzi[0] === o.pezzi[1] && !o.mat.length, `${n}: persone vestite ${o.corpi[1]} (riferimento ${o.corpi[0]}), pezzi ${o.pezzi[1]}/${o.pezzi[0]}, materiali diversi ${o.mat.length}${o.mat.length ? ' · ' + o.mat.slice(0, 3).join(' ; ').slice(0, 400) : ''}`);
  ok('B', o.trame > 0 && !o.fuori && o.scarpa <= SCARPA, `${n}: ${o.trame} trame, punti diversi fuori dalla scarpa ${o.fuori}${o.peggio ? ' (' + o.peggio + ')' : ''}, scarpa differenza media ${o.scarpa} (max ${SCARPA}, ${o.scarpaN} punti)`);
  ok('C', o.calze[0] > 0 && o.calze[1] < o.calze[0] && (!/firma|ufficio/.test(n) || !o.calze[1]), `${n}: calzettoni dipinti ${o.calze[1]}, senza il giro ${o.calze[0]}`);
} catch (e) { ko.add('sonda'); console.log(`  ✗ ${n}: errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); } }
if (errs.length) ok('errori', false, errs.slice(0, 3).join(' | '));
const K = [...ko].sort().join(), buono = ROSSO ? K === 'C' : !K; console.log(ROSSO ? (buono ? 'PASS [rosso] senza il giro la divisa sotto si dipinge' : `FAIL [rosso] atteso C, falliti: ${K || 'nessuno'}`) : (buono ? "PASS [verde] niente divisa sotto l'abito, abito uguale" : `FAIL [verde] ${K}`)); await b.close(); srv.close(); process.exit(buono ? 0 : 1);
