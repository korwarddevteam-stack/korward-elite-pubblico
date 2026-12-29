/* GUARDIANO rigore-senza-assist-3641 (giro 3641 PO-3868): il gol dell'eroe su rigore o punizione diretta non ha un assist; su azione l'assist resta.
   Quattro scene riuscite a passo fisso, si legge il testo della pagina durante l'esito. Rosso __CPM_NO_G3641: l'assist compare anche da fermo. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const FERMO = [5, 13, 161], AZIONE = 0, GI = [...FERMO, AZIONE];
const INIT = `window.__T3641=[];(()=>{let e=false,n=-1;const f=()=>{requestAnimationFrame(f);try{const r=window.__CPM_PHASE&&window.__CPM_PHASE()==='hl_result';if(r&&!e){n++;window.__T3641[n]={gol:0,assist:0};}e=r;if(!r)return;const t=document.body.innerText,o=window.__T3641[n];if(/GO+L!/i.test(t))o.gol=1;const m=/(^|\\n)[^\\n]*(assist:? +[A-ZÀ-Ý][^\\n]*|su assist di [^\\n]*)/i.exec(t);if(m){o.assist=1;o.t=m[0].trim().slice(0,60);}}catch(x){}};f();})();`;
const braccio = fl => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'ra3641-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: '7', CPM_GI: GI.join(), CPM_ESITO: 'success', CPM_SEC: '7', CPM_OGNI: '0', CPM_INIT: INIT, CPM_ARRAY: '__T3641', CPM_FLAGS: fl } }, () => {
    try { ok(JSON.parse(fs.readFileSync(out + '/array.json'))); } catch (e) { ok(null); } }); });
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G3641')]), g = [];
console.log('verde', GI.map((x, i) => `gi${x} ${JSON.stringify(V && V[i])}`).join(' ')); console.log('rosso', GI.map((x, i) => `gi${x} ${JSON.stringify(R && R[i])}`).join(' '));
if (!V || !R || V.length !== GI.length || R.length !== GI.length || [...V, ...R].some(x => !x || !x.gol)) g.push('non giudicato: manca un gol');
else { FERMO.forEach((x, i) => { if (V[i].assist) g.push(`verde: assist sul gol da fermo gi${x}`); }); if (!V[FERMO.length].assist) g.push('verde: sparito anche l\'assist su azione'); if (!FERMO.some((x, i) => R[i].assist)) g.push('il rosso non separa'); }
console.log(g.length ? '❌ rigore-senza-assist-3641: ' + g.join(' · ') : '✅ rigore-senza-assist-3641: da fermo nessun assist, su azione resta'); process.exit(g.length ? 1 : 0);
