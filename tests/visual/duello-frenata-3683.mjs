/* [giro 3683 · PO-3910] Nel dribbling e nel tiro nessun avversario salta da un punto all'altro.
   Difetto misurato in 3 partite vere su 10 (semi 201, 301, 311) e al banco: 1) il difensore del duello correva a 13 u/s contro l'eroe e il suo punto ripartiva all'indietro in un fotogramma (gi21);
   2) chi reagiva al calcio partiva col punto a 9-15 u/s, il corpo restava indietro e a 1,2 u di scarto veniva preso per uno stacco e rimesso sul punto (gi92, gi112, gi24). In tutti e due i casi 1,1-1,4 u in un fotogramma.
   Film a passo fisso (film-1700, seme 52) di quattro scene, azioni 0 e 1. Si contano, sui corpi disegnati degli avversari di movimento e fuori dagli stacchi neri, i passi di oltre 0,7 u in un fotogramma (21 u/s).
   Verde: zero. Rosso (window.__CPM_NO_G3683): almeno 2. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = '21,92,112,24';
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G83||window.__CPM_PHASE()!=='hl_result')return;const L=[];window.__CPM_AV1029().forEach((a,i)=>{if(!a||!a.root||!a.proc||a._isGk||a._isRef||a.proc._isHero||a._team!=='away'||!a.root.visible)return;L.push([i,+a.root.position.x.toFixed(3),+a.root.position.z.toFixed(3)]);});window.__G83.push([window.__CPM_CURSIT().gi,+(+window.__CPM_SCENET).toFixed(3),window.__CPM_CUTLIVE()?1:0,L]);}catch(e){}}requestAnimationFrame(step);})();`;
const film = (az, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3683-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '52', CPM_GI: SCENE, CPM_AZ: az, CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G83', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (flag ? ',' + flag : '') }, timeout: 170000 }, () => {
  let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const S = []; let n = 0, p = null; for (const f of A) { const dt = p ? f[1] - p[1] : 0; if (p && !f[2] && !p[2] && dt > .005 && dt < .1) { n++; for (const b of f[3]) { const q = p[3].find(x => x[0] === b[0]); if (!q) continue; const d = Math.hypot(b[1] - q[1], b[2] - q[2]); if (d > .7) S.push(`gi${f[0]} corpo ${b[0]} ${d.toFixed(2)} u`); } } p = f; }
  ok({ az, n, S }); }); });
const esegui = async f => { const r = await Promise.all([film('0', f), film('1', f)]); return { n: Math.min(...r.map(x => x.n)), S: r.flatMap(x => x.S.map(s => s + ' (az ' + x.az + ')')) }; };
const v = await esegui(''), r = await esegui('__CPM_NO_G3683');
console.log(`verde: ${v.S.length} salti in ${v.n}+ fotogrammi ${v.S.join(' · ')}`); console.log(`rosso: ${r.S.length} salti ${r.S.join(' · ')}`);
const E = []; if (v.n < 300 || r.n < 300) E.push('non giudicato'); else { if (v.S.length) E.push('verde: un avversario salta'); if (r.S.length < 2) E.push('rosso: CIECO'); }
console.log(E.length ? '❌ duello-frenata-3683: ' + E.join(' · ') : '✅ duello-frenata-3683'); process.exit(E.length ? 1 : 0);
