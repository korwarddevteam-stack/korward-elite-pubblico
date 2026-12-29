/* [giro 3600 · PO-3827] Dopo un'azione sbagliata, highlight normale, l'eroe non finisce di viso davanti all'obiettivo: finita la giocata si ferma dov'e' arrivato e guarda la porta mancata,
   e nel fallo la camera resta alle sue spalle (prima gli girava davanti).
   Film a passo fisso (film-1700, seme 61, cinque scene, esito sbagliato), un braccio verde e uno rosso insieme. Negli ultimi 2,5 s si misura la quota di fotogrammi col viso verso la camera (coseno > 0,3).
   Verde: falli (gi31, 127, 146) al massimo 0,2 ciascuno; tiri (gi41, 50) al massimo 0,4 ciascuno. Rosso (window.__CPM_NO_G3600): media dei falli e media dei tiri oltre 0,45. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const FALLI = ['31', '127', '146'], TIRI = ['41', '50'], SCENE = [...FALLI, ...TIRI];
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G60||window.__CPM_PHASE()!=='hl_result')return;const h=window.__CPM_AV1029().find(a=>a&&a.root&&a.proc&&a.proc._isHero),q=window.__CPM_G96(),c=q.c;if(!h)return;const p=h.root.position;window.__G60.push([+window.__CPM_SCENET,p.x,p.z,h.root.rotation.y,c[0],c[2]]);}catch(e){}}requestAnimationFrame(step);})();`;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3600-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '61', CPM_GI: SCENE.join(','), CPM_FALLO: '', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G60', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (flag ? ',' + flag : '') }, timeout: 240000 }, () => {
  let F = []; try { const j = JSON.parse(fs.readFileSync(out + '/array.json')); F = Array.isArray(j) ? j : j.__G60; } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const S = []; let p = null; for (const r of F) { if (p === null || r[0] < p || r[0] - p > 1) S.push([]); S[S.length - 1].push(r); p = r[0]; }
  const o = {}; SCENE.forEach((gi, k) => { const s = S[k] || [], T = s.length ? s[s.length - 1][0] : 0, e = s.filter(r => T - r[0] < 2.5); o[gi] = S.length !== SCENE.length || e.length < 40 ? null : +(e.filter(r => { const dx = r[4] - r[1], dz = r[5] - r[2]; return (Math.sin(r[3]) * dx + Math.cos(r[3]) * dz) / (Math.hypot(dx, dz) || 1) > .3; }).length / e.length).toFixed(2); }); ok(o); }); });
const [v, r] = await Promise.all([film(''), film('__CPM_NO_G3600')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = [], media = L => L.reduce((a, g) => a + r[g], 0) / L.length;
for (const g of SCENE) { if (v[g] == null || r[g] == null) E.push(`gi${g}: non giudicato`); else if (v[g] > (FALLI.includes(g) ? .2 : .4)) E.push(`gi${g} verde: viso alla camera ${v[g]}`); }
if (!E.some(x => /non giudicato/.test(x))) for (const [n, L] of [['falli', FALLI], ['tiri', TIRI]]) if (media(L) <= .45) E.push(`rosso: CIECO sui ${n}, media ${media(L).toFixed(2)}`);
console.log(E.length ? '❌ errore-spalle-3600: ' + E.join(' · ') : '✅ errore-spalle-3600'); process.exit(E.length ? 1 : 0);
