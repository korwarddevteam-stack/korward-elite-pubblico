/* [giro 3569 · PO-3796] Dopo il gol subito nessun compagno resta accovacciato in guardia.
   Film a passo fisso (film-1700) di due gol subiti (gi33, gi44), un braccio verde e uno rosso sulla stessa scena. Si conta, da un secondo dopo che il pallone e' entrato nella nostra porta, la quota di compagni di movimento
   con la posa di guardia sopra meta' peso. Verde: <= 2 %. Rosso (__CPM_NO_G3569): > 40 %. Un braccio senza fotogrammi da giudicare e' rosso. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `(function(){let g0=null;function step(){requestAnimationFrame(step);try{if(!window.__G69||window.__CPM_PHASE()!=='hl_result')return;const t=+window.__CPM_SCENET;const A=window.__CPM_AV1029().filter(a=>a&&a.root&&a.proc&&!a._isGk&&!a._isRef);if(!A.length)return;
  const b=window.__CPM_BALL&&window.__CPM_BALL();if(!b||b.x>1.6)g0=null;else if(g0==null)g0=t;const O=A.filter(a=>a._team==='home'&&!a.proc._isHero);window.__G69.push([g0==null?-1:+(t-g0).toFixed(2),O.length,O.filter(a=>a._idleDif&&a._idleDif.getEffectiveWeight()>.5).length]);}catch(e){window.__E30=String(e)}}requestAnimationFrame(step);})();`;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3569-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_OUT: out, CPM_SEME: '1', CPM_GI: '44,33', CPM_FALLO: 'goal_against', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G69', CPM_FLAGS: '__CPM_NO_G2986=0' + (flag ? ',' + flag : '') }, timeout: 170000 }, () => {
  let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  let av = 0, gu = 0, fot = 0; for (const [d, a, g] of F) if (d > 1) { fot++; av += a; gu += g; }
  ok({ fotogrammi: fot, compagni: av, guardia: av ? +(gu / av).toFixed(3) : null }); }); });
const [v, r] = await Promise.all([film(''), film('__CPM_NO_G3569')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; if (v.fotogrammi < 40) E.push('verde: non giudicato'); else if (v.guardia > .02) E.push(`verde: ancora in guardia ${v.guardia}`); if (r.fotogrammi < 40) E.push('rosso: non giudicato'); else if (r.guardia <= .4) E.push(`rosso: CIECO ${r.guardia}`);
console.log(E.length ? '❌ subito-guardia-3569: ' + E.join(' · ') : '✅ subito-guardia-3569'); process.exit(E.length ? 1 : 0);
