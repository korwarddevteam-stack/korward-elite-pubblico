#!/usr/bin/env node
/* [giro 1816 · PO-2043] GUARDIANO: chi palleggia (spot, scuola calcio) guarda il pallone. Prima la clip teneva gli occhi dritti davanti a se'.
   Orologio a passi, 9 s di scena, ogni fotogramma misurato sui corpi: angolo fra lo sguardo della testa e il pallone (mediana), quanto
   lo sguardo scende sotto l'orizzonte, velocita' della testa (niente scatti ne' cenni a ogni tocco). Rosso __CPM_NO_G1816: sguardo dritto. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const s = window.__CPM_IMP863, g = s && s.sguardo1816; if (!g || !window.__B80) return; const R = window.__B80.F1816 = window.__B80.F1816 || [];
  if (R.length && R[R.length - 1].n === g.n) return; const P = window.__P1610, T = THREE; if (!P.s) return;
  if (!window.__H1816) { let h = null; P.s.traverse(o => { if (!h && o.isBone && o.name === 'head') { let p = o, b = false; while (p) { if (p.userData && p.userData.chi240 && p.userData.chi240.ruolo === 'bambino') b = true; p = p.parent; } if (!b) h = o; } }); window.__H1816 = h; }
  const h = window.__H1816; h.updateWorldMatrix(true, false); const q = h.getWorldQuaternion(new T.Quaternion()).normalize(); R.push({ ...g, q: q.toArray() }); }
const srv = await startServer(), b = await launchBrowser(); const med = a => [...a].sort((x, y) => x - y)[a.length >> 1]; let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
for (const nome of ['spot', 'scuola']) {
  const [V, X] = await Promise.all([[], ['__CPM_NO_G1816']].map((flag, i) => apri(b, srv.address().port, nome, { sec: 9, flag, conta: `(${conto})()`, eti: '-g1816' + 'vr'[i] })));
  const M = [V, X].map(r => { const f = (r.F1816 || []).slice(10); if (f.length < 100) return null; let v = 0; for (let i = 1; i < f.length; i++) v = Math.max(v, 2 * Math.acos(Math.min(1, Math.abs(f[i].q.reduce((s, x, j) => s + x * f[i - 1].q[j], 0)))) * 180 / Math.PI * 30);
    return { n: f.length, err: med(f.map(x => x.err)), giu: med(f.map(x => x.giu)), vel: Math.round(v) }; });
  if (M.some(m => !m)) { no(`${nome}: fotogrammi non bastano`); continue; }
  const [v, x] = M; console.log(`${nome} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(x)}`);
  if (!(v.err <= 20)) no(`${nome}: sguardo a ${v.err} gradi dal pallone`); if (!(v.vel <= Math.max(150, x.vel * 1.3))) no(`${nome}: la testa scatta a ${v.vel} gradi/s (senza ${x.vel})`); if (!(x.err >= 30)) no(`${nome}: il rosso non e' rosso (${x.err})`);
  for (const r of [V, X]) if (r.pe && r.pe.length) no('errori di pagina ' + r.pe); }
await b.close(); srv.close(); console.log(`guarda-palla-1816: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
