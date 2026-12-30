/* [giro 3554 · PO-3781] Gol subito dopo un intervento a vuoto, highlight normale: l'eroe resta dov'e' e guarda il pallone in rete, di spalle alla camera; prima tornava
   indietro di un metro girando il viso in primo piano. E chi ha segnato non esulta addosso all'obiettivo.
   Film a passo fisso (film-1700, seme 61, gi33 e gi132, errore «goal_against», momenti normali), un braccio verde e uno rosso. Dall'ingresso in rete alla fine si misurano
   la quota di fotogrammi col viso dell'eroe verso la camera (coseno > 0,3) e, in gi33, quelli con chi ha segnato fermo davanti all'obiettivo a meno di 2,5 u.
   [giro 3879] il viso si conta da 1 s dopo l'ingresso in rete (almeno 40 fotogrammi, se no non giudicato): in gi132 il pallone entra mentre l'eroe e' ancora
   nell'affondo a vuoto, che finisce 0,4 s dopo, e per girarsi verso la porta gli servono altri 0,4 s: quel giro e' giusto e pesava 0,25. Soglie invariate.
   L'ingresso e' il passaggio da fuori a dentro: il primo fotogramma di gi132 portava ancora il «dentro» della scena prima.
   Verde: viso <= 0,2 e addosso <= 0,25 (misurato 0,11: mentre la camera gira). Rosso (window.__CPM_NO_G3554): viso > 0,6 in tutte e due, addosso > 0,6 in gi33. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = ['33', '132'];
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G54||window.__CPM_PHASE()!=='hl_result')return;const h=window.__CPM_AV1029().find(a=>a&&a.root&&a.proc&&a.proc._isHero),q=window.__CPM_G96(),c=q.c,g=window.__CPM_G2121C;if(!h||!g)return;const p=h.root.position;window.__G54.push([+window.__CPM_SCENET,p.x,p.z,h.root.rotation.y,c[0],c[2],g.in?1:0,g.m?g.m[0]:null,g.m?g.m[1]:null]);}catch(e){}}requestAnimationFrame(step);})();`;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3554-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '61', CPM_GI: SCENE.join(','), CPM_FALLO: 'goal_against', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G54', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (flag ? ',' + flag : '') }, timeout: 200000 }, () => {
  let F = []; try { const j = JSON.parse(fs.readFileSync(out + '/array.json')); F = Array.isArray(j) ? j : j.__G54; } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const S = []; let p = null; for (const r of F) { if (p === null || r[0] < p || r[0] - p > 1) S.push([]); S[S.length - 1].push(r); p = r[0]; }
  ok(SCENE.map((gi, k) => { const s = S[k] || [], i = s.findIndex((r, n) => r[6] && n > 0 && !s[n - 1][6]), e = i < 0 ? [] : s.slice(i); if (S.length !== SCENE.length || e.length < 60) return null;
    const viso = r => { const dx = r[4] - r[1], dz = r[5] - r[2]; return (Math.sin(r[3]) * dx + Math.cos(r[3]) * dz) / (Math.hypot(dx, dz) || 1) > .3; };
    const addosso = r => { if (r[7] == null) return false; const dx = r[1] - r[4], dz = r[2] - r[5], L = Math.hypot(dx, dz) || 1, mx = r[7] - r[4], mz = r[8] - r[5], al = (mx * dx + mz * dz) / L, la = Math.abs(mx * dz - mz * dx) / L; return al > .2 && al < 2.5 && la < al * .4 + .7; };
    const q = (f, L) => +(L.filter(f).length / L.length).toFixed(2), d = e.filter(r => r[0] - e[0][0] >= 1); return { gi, fotogrammi: e.length, giudicati: d.length, viso: d.length < 40 ? null : q(viso, d), addosso: q(addosso, e) }; })); }); });
const [v, r] = await Promise.all([film(''), film('__CPM_NO_G3554')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; v.forEach((a, k) => { const b = r[k], gi = 'gi' + SCENE[k]; if (!a || !b || a.viso === null || b.viso === null) return E.push(gi + ': non giudicato'); if (a.viso > .2) E.push(`${gi} verde: viso alla camera ${a.viso}`); if (a.addosso > .25) E.push(`${gi} verde: chi ha segnato e' addosso alla camera ${a.addosso}`); if (b.viso <= .6) E.push(`${gi} rosso: CIECO ${b.viso}`); if (gi === "gi33" && b.addosso <= .6) E.push(`${gi} rosso: CIECO, addosso ${b.addosso}`); });
console.log(E.length ? '❌ gol-subito-spalle-3554: ' + E.join(' · ') : '✅ gol-subito-spalle-3554'); process.exit(E.length ? 1 : 0);
