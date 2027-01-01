/* [giro 4146 · PO-4373] DUE TITOLARI NON HANNO LA STESSA FACCIA. Il volto si sceglie dal solo nome: qui si gira ogni Nazionale (e, per non peggiorarli, ogni club)
   nelle stagioni 1-20 e si trovano i pochi nomi che devono prendere il volto successivo dello stesso gruppo d'aspetto. Stampa la tabella SALTI4146 (src/01).
   Da rifare quando cambiano i volti, i nomi di src/09 o le Nazionali. Uso: node tools/volti-doppi-4146.mjs [--scrivi] */
import fs from 'node:fs'; import { startServer, launchBrowser, installCdnRoutes } from '../tests/visual/lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), x = await b.newContext(), p = await x.newPage(); await installCdnRoutes(x); await p.addInitScript(() => { window.__CPM_NO_G4146 = 1; });
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await p.evaluate(() => _caricaVolti23()); await p.waitForFunction(() => VOLTI23.idx);
const D = await p.evaluate(() => { const sq = [], F = {}; for (const [t, C] of [['n', Object.values(NAT_CLUB_DATA)], ['c', CLUBS]]) for (let s = 1; s <= 20; s++) for (const k of C) { const R = generateTeamRoster(k, s, true).slice(0, 11).map(q => _slugVolto(q.name)); sq.push([t, R]); if (t === 'n') for (const q of R) F[q] = 1; }
  for (const [, R] of sq) for (const q of R) if (!Array.isArray(F[q])) { const m = F[q] && nazNome4276(q); F[q] = Array.from({ length: m ? 14 : 1 }, (_, z) => voltoId23('avversario', q, z)); } return { sq, F }; });
await b.close(); srv.close();
const E = new Map(), lega = (a, c, w) => { if (a === c) return; for (const [u, v] of [[a, c], [c, a]]) { if (!E.has(u)) E.set(u, new Map()); E.get(u).set(v, (E.get(u).get(v) || 0) + w); } };
for (const [t, R] of D.sq) for (let i = 0; i < 11; i++) for (let j = 0; j < i; j++) lega(R[i], R[j], t === 'n' ? 20 : 3);
const Z = {}, v = (q, z = Z[q] || 0) => D.F[q][z], costo = (q, z) => { let c = 0; for (const [u, w] of E.get(q)) if (v(u) === v(q, z)) c += w; return c + (z ? 1 : 0); };
const conta = () => ['n', 'c'].map(t => D.sq.filter(s => s[0] === t && new Set(s[1].map(q => v(q))).size < 11).length + '/' + D.sq.filter(s => s[0] === t).length).join(' · club ');
console.log('prima: Nazionali', conta());
for (let g = 0, mosso = 1; mosso && g < 40; g++) { mosso = 0; for (const q of Object.keys(D.F).sort()) { if (D.F[q].length < 2 || !E.has(q)) continue; let m = Z[q] || 0, c = costo(q, m); for (let z = 0; z < 14; z++) { const k = costo(q, z); if (k < c) { c = k; m = z; } } if (m !== (Z[q] || 0)) { Z[q] = m; mosso++; } } }
const T = Object.keys(Z).filter(q => Z[q]).sort().map(q => q + ':' + Z[q].toString(16)).join(' '); console.log('dopo: Nazionali', conta(), '· nomi', Object.values(Z).filter(Boolean).length, '· byte', T.length);
if (process.argv.includes('--scrivi')) { const f = new URL('../src/01-bootstrap-tema-avatar.jsx', import.meta.url), s = fs.readFileSync(f, 'utf8'), n = s.replace(/const SALTI4146="[^"]*"/, () => `const SALTI4146="${T}"`); if (!/const SALTI4146="/.test(s)) throw new Error('manca SALTI4146'); fs.writeFileSync(f, n); console.log('scritta'); } else console.log(T.slice(0, 400));
process.exit();
