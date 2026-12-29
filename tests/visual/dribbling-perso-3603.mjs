/* [giro 3603 · PO-3830] Dribbling perso, highlight normale: l'eroe che rincorre chi gli ha tolto il pallone si vede da dietro, verso la nostra porta, non di viso.
   Film a passo fisso (film-1700, semi 23 e 61, scene gi30 e gi150, esito sbagliato), un braccio verde e uno rosso insieme. Negli ultimi 2,5 s: quota di fotogrammi col viso verso la camera (coseno > 0,3).
   Misurato: verde 0,36 0,33 0,32 0,00 (media 0,25), rosso 0,82 0,61 0,39 0,76 (media 0,65). Verde: media al massimo 0,40. Rosso (window.__CPM_NO_G3603): media almeno 0,52. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = ['30', '150'], SEMI = ['23', '61'];
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G63||window.__CPM_PHASE()!=='hl_result')return;const h=window.__CPM_AV1029().find(a=>a&&a.root&&a.proc&&a.proc._isHero),q=window.__CPM_G96(),c=q.c;if(!h)return;const p=h.root.position;window.__G63.push([+window.__CPM_SCENET,p.x,p.z,h.root.rotation.y,c[0],c[2]]);}catch(e){}}requestAnimationFrame(step);})();`;
const film = (seme, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3603-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: seme, CPM_GI: SCENE.join(','), CPM_FALLO: '', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G63', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + flag }, timeout: 200000 }, () => {
  let F = []; try { const j = JSON.parse(fs.readFileSync(out + '/array.json')); F = Array.isArray(j) ? j : j.__G63; } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const S = []; let p = null; for (const r of F) { if (p === null || r[0] < p || r[0] - p > 1) S.push([]); S[S.length - 1].push(r); p = r[0]; }
  ok(SCENE.map((gi, k) => { const s = S[k] || [], T = s.length ? s[s.length - 1][0] : 0, e = s.filter(r => T - r[0] < 2.5); return S.length !== SCENE.length || e.length < 40 ? null : +(e.filter(r => { const dx = r[4] - r[1], dz = r[5] - r[2]; return (Math.sin(r[3]) * dx + Math.cos(r[3]) * dz) / (Math.hypot(dx, dz) || 1) > .3; }).length / e.length).toFixed(2); })); }); });
const V = [], R = []; for (const s of SEMI) { const [v, r] = await Promise.all([film(s, ''), film(s, ',__CPM_NO_G3603')]); V.push(...v); R.push(...r); }
const E = [], media = L => L.reduce((a, x) => a + x, 0) / L.length; console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
if ([...V, ...R].some(x => x == null)) E.push('non giudicato'); else { if (media(V) > .4) E.push(`verde: viso alla camera ${media(V).toFixed(2)}`); if (media(R) < .52) E.push(`rosso: CIECO ${media(R).toFixed(2)}`); }
console.log(E.length ? '❌ dribbling-perso-3603: ' + E.join(' · ') : '✅ dribbling-perso-3603'); process.exit(E.length ? 1 : 0);
