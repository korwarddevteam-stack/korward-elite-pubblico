/* [giro 3532 · PO-3759] Assist riuscito: quando il tiro del compagno entra, la camera che gli sta dietro non scatta verso il pallone per un fotogramma e poi torna.
   Film a passo fisso da 50 ms (telefono lento, 20 fotogrammi al secondo: li' il pallone tocca la linea a x 47,6 esatto), film-1700 seme 52, gi18 azione 1, un braccio verde e uno rosso.
   Si misura, fuori dagli stacchi neri, lo spostamento della camera fra due fotogrammi vicini, da mezzo secondo prima a un secondo dopo l'ingresso in rete: verde <= 1 u, rosso > 3 u. Rosso: window.__CPM_NO_G3532. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G32||window.__CPM_PHASE()!=='hl_result')return;const W=window.__CPM_W1807,w=W&&W[W.length-1],c=window.__CPM_G96().c;window.__G32.push([+window.__CPM_SCENET,c[0],c[1],c[2],w?w.on:0,w?w.pa:'',window.__CPM_CUTLIVE()?1:0]);}catch(e){window.__E32=String(e)}}requestAnimationFrame(step);})();`;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3532-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_DT: '50', CPM_SEME: '52', CPM_GI: '18', CPM_AZ: '1', CPM_ESITO: 'success', CPM_SEC: '5.5', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G32,__CPM_W1807', CPM_FLAGS: flag }, timeout: 150000 }, () => {
  let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json')).__G32; } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const g = F.findIndex(r => r[4] && r[5] === 'in_net'); if (g < 1) return ok(null);
  let max = 0, n = 0; for (let i = 1; i < F.length; i++) { const a = F[i - 1], c = F[i]; if (c[0] < F[g][0] - .5 || c[0] > F[g][0] + 1 || a[6] || c[6] || !a[4] || !c[4]) continue; n++; max = Math.max(max, Math.hypot(c[1] - a[1], c[2] - a[2], c[3] - a[3])); }
  ok(n < 12 ? null : { fotogrammi: n, scatto: +max.toFixed(2) }); }); });
const [v, r] = await Promise.all([film(''), film('__CPM_NO_G3532')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; if (!v || !r) E.push('non giudicato'); else { if (v.scatto > 1) E.push('verde: la camera scatta di ' + v.scatto + ' u'); if (r.scatto <= 3) E.push('rosso: CIECO ' + r.scatto); }
console.log(E.length ? '❌ gol-compagno-fermo-3532: ' + E.join(' · ') : '✅ gol-compagno-fermo-3532'); process.exit(E.length ? 1 : 0);
