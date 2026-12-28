/* [giro 3529 · PO-3756] Nel colpo di testa il marcatore non copre l'eroe.
   Film a passo fisso (film-1700) del colpo di testa gi6, un braccio verde e uno rosso. Da quando la camera e' a meno di 18 u dall'eroe fino all'inizio dell'esultanza si contano i fotogrammi in cui un avversario
   (non il portiere) entro 3,5 u dall'eroe sta sulla linea fra la camera e lui (scarto di lato sotto 0,45 u).
   Verde: al massimo 5 % dei fotogrammi su ogni seme. Rosso (window.__CPM_NO_G3529): oltre il 25 % su almeno un seme. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{if(!window.__G35||window.__CPM_PHASE()!=='hl_result')return;const g=window.__CPM_G96();if(!g||!g.c)return;const A=window.__CPM_AV1029().filter(a=>a&&a.root&&a.proc&&a.root.visible&&!a._isGk&&!a._isRef),h=A.find(a=>a.proc._isHero);if(!h)return;
  const hx=h.root.position.x-g.c[0],hz=h.root.position.z-g.c[2],L=Math.hypot(hx,hz);let m=9;for(const a of A){if(a._team!=='away')continue;const x=a.root.position.x-g.c[0],z=a.root.position.z-g.c[2],d=(x*hx+z*hz)/L;if(d<L-.5&&d>L-3.5)m=Math.min(m,Math.abs(z*hx-x*hz)/L);}
  window.__G35.push([+L.toFixed(2),h._gName||'',+m.toFixed(2)]);}catch(e){window.__E35=String(e)}}requestAnimationFrame(step);})();`;
const film = (seme, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3529-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: String(seme), CPM_GI: '6', CPM_ESITO: 'success', CPM_SEC: '3', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G35', CPM_FLAGS: '__CPM_NO_G2986=0' + (flag ? ',' + flag : '') }, timeout: 200000 }, () => {
  let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const testa = F.some(r => r[1] === 'header'), fine = F.findIndex(r => /lift|577/.test(r[1])), T = F.slice(0, fine < 0 ? F.length : fine).filter(r => r[0] < 18);
  ok({ testa, fot: T.length, quota: T.length ? +(T.filter(r => r[2] < .45).length / T.length).toFixed(2) : null }); }); });
const V = [], R = [];
for (const seme of [5, 52]) { const [v, r] = await Promise.all([film(seme, ''), film(seme, '__CPM_NO_G3529')]); V.push(v); R.push(r); console.log('seme', seme, 'verde', JSON.stringify(v), 'rosso', JSON.stringify(r)); }
const nd = V.concat(R).some(q => !q.testa || q.fot < 20), male = V.some(v => v.quota > .05), cieco = !R.some(r => r.quota > .25);
console.log(`verde: ${nd ? 'non giudicato' : male ? 'il marcatore copre l\'eroe' : 'eroe scoperto'} · rosso: ${cieco ? 'CIECO' : 'coperto'}`);
const ok = !nd && !male && !cieco; console.log(ok ? '✅ testa-scoperta-3529' : '❌ testa-scoperta-3529'); process.exit(ok ? 0 : 1);
