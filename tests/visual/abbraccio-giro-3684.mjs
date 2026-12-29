/* [giro 3684 · PO-3911] Chi arriva ad abbracciare il marcatore si gira in modo graduale.
   Difetto misurato in 5 partite vere su 10 (semi 301, 303, 304, 312): a 1,4 u dall'eroe il corpo disegnato prendeva di colpo l'angolo del punto logico, 60-160 gradi in un fotogramma.
   Film a passo fisso (film-1700) di sette gol per seme, semi 52 e 7. Si contano, sui compagni di movimento a meno di 1,6 u dall'eroe e fuori dagli stacchi neri, i giri di oltre 45 gradi in un fotogramma.
   Verde: zero. Rosso (window.__CPM_NO_G3684): almeno 2. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G84||window.__CPM_PHASE()!=='hl_result')return;const A=window.__CPM_AV1029(),h=A.find(a=>a&&a.root&&a.proc&&a.proc._isHero),L=[];A.forEach((a,i)=>{if(!a||!a.root||!a.proc||a===h||a._isGk||a._isRef||a._team!=='home'||!a.root.visible)return;const d=Math.hypot(a.root.position.x-h.root.position.x,a.root.position.z-h.root.position.z);L.push([i,+a.root.rotation.y.toFixed(3),+d.toFixed(2)]);});window.__G84.push([window.__CPM_CURSIT().gi,+(+window.__CPM_SCENET).toFixed(3),window.__CPM_CUTLIVE()?1:0,L]);}catch(e){}}requestAnimationFrame(step);})();`;
const film = (seme, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3684-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: seme, CPM_GI: '64,0,6,78,44,1,20', CPM_ESITO: 'success', CPM_SEC: '8', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G84', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (flag ? ',' + flag : '') }, timeout: 280000 }, () => {
  let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const S = []; let vicini = 0, p = null; for (const f of A) { const dt = p ? f[1] - p[1] : 0; if (p && !f[2] && !p[2] && dt > .005 && dt < .1) for (const b of f[3]) { if (b[2] > 1.6) continue; vicini++; const q = p[3].find(x => x[0] === b[0]); if (!q) continue; const g = Math.abs((((b[1] - q[1]) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * 57.3; if (g > 45) S.push(`s${seme} gi${f[0]} corpo ${b[0]} ${g.toFixed(0)}°`); } p = f; }
  ok({ vicini, S }); }); });
const esegui = async f => { const r = await Promise.all([film('52', f), film('7', f)]); return { n: Math.min(...r.map(x => x.vicini)), S: r.flatMap(x => x.S) }; };
const v = await esegui(''), r = await esegui('__CPM_NO_G3684');
console.log(`verde: ${v.S.length} scatti, ${v.n}+ fotogrammi con un compagno vicino ${v.S.join(' · ')}`); console.log(`rosso: ${r.S.length} scatti ${r.S.join(' · ')}`);
const E = []; if (v.n < 200 || r.n < 200) E.push('non giudicato'); else { if (v.S.length) E.push('verde: un compagno scatta'); if (r.S.length < 2) E.push('rosso: CIECO'); }
console.log(E.length ? '❌ abbraccio-giro-3684: ' + E.join(' · ') : '✅ abbraccio-giro-3684'); process.exit(E.length ? 1 : 0);
