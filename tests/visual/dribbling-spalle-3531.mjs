/* [giro 3531 · PO-3758] Saltato l'uomo, in un highlight normale (__CPM_CONTA2178=0) la camera resta dietro l'eroe e lui si ferma dov'e' arrivato, senza tornare indietro.
   Film a passo fisso (film-1700, seme 52), un braccio verde e uno rosso: gi30 (dribbling riuscito) e gi31, gi32 (pallone recuperato e portato avanti). Si misura, sui corpi veri:
   A) quota di fotogrammi in cui l'eroe guarda verso la camera, gi30: verde <= 5 %, rosso > 40 %;
   B) passo indietro a fine corsa (punto piu' avanzato meno punto finale), il peggiore delle tre: verde <= 0,3 u, rosso > 0,5 u. Rosso: window.__CPM_NO_G3531. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = [30, 31, 32];
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G31||window.__CPM_PHASE()!=='hl_result')return;const h=window.__CPM_AV1029().find(a=>a&&a.root&&a.proc&&a.proc._isHero),c=window.__CPM_G96().c,p=h.root.position;window.__G31.push([+window.__CPM_SCENET,p.x,p.z,h.root.rotation.y,c[0],c[2]]);}catch(e){window.__E31=String(e)}}requestAnimationFrame(step);})();`;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3531-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '52', CPM_GI: SCENE.join(','), CPM_ESITO: 'success', CPM_SEC: '4.4', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G31', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (flag ? ',' + flag : '') }, timeout: 170000 }, () => {
  let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const S = []; let p = null; for (const r of F) { if (p == null || r[0] - p > 1 || r[0] < p) S.push([]); p = r[0]; S[S.length - 1].push(r); }
  if (S.length !== SCENE.length || S.some(s => s.length < 100)) return ok(null);
  const viso = S.map(s => s.filter(([, x, z, a, cx, cz]) => { const dx = cx - x, dz = cz - z, L = Math.hypot(dx, dz) || 1; return (Math.sin(a) * dx + Math.cos(a) * dz) / L > .3; }).length / s.length), indietro = S.map(s => Math.max(...s.map(r => r[1])) - s[s.length - 1][1]);
  ok({ viso: +viso[0].toFixed(2), indietro: indietro.map(v => +v.toFixed(2)), peggiore: Math.max(...indietro) }); }); });
const [v, r] = await Promise.all([film(''), film('__CPM_NO_G3531')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; if (!v || !r) E.push('non giudicato'); else { if (v.viso > .05) E.push('verde: viso ' + v.viso); if (v.peggiore > .3) E.push('verde: torna indietro ' + v.peggiore.toFixed(2)); if (r.viso <= .4) E.push('rosso: CIECO sul viso ' + r.viso); if (r.peggiore <= .5) E.push('rosso: CIECO sul passo indietro ' + r.peggiore.toFixed(2)); }
console.log(E.length ? '❌ dribbling-spalle-3531: ' + E.join(' · ') : '✅ dribbling-spalle-3531'); process.exit(E.length ? 1 : 0);
