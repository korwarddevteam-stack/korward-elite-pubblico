/* [giro 3572 · PO-3799] IL RIQUADRO DOPO L'AZIONE DICE LO STESSO RISULTATO E LO STESSO POSSESSO DELLO SCHERMO.
   Partita vera in trasferta a passo fisso (film-1700, seme 711, dal secondo al terzo saliente: gol del compagno al 25', 0-1), braccio verde e rosso insieme.
   A ogni cambio del riquadro d'attesa si legge il testo e, nello stesso istante, il tabellone in alto e la riga «possesso» delle statistiche.
   Verde: risultato e possesso uguali. Rosso (__CPM_NO_G3572): risultato rovesciato e possesso diverso. Riquadro mai comparso con un gol segnato = non giudicato = rosso. */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const INIT = `window.__S72=[];addEventListener('DOMContentLoaded',()=>new MutationObserver(()=>{const b=document.querySelector('[data-cpm="attesa241"]');if(!b)return;const t=b.innerText.replace(/\\n/g,'|'),L=window.__S72;if(L.length&&L[L.length-1].t===t)return;L.push({t,alto:document.body.innerText.slice(0,200).replace(/\\n/g,'|')});}).observe(document.documentElement,{subtree:true,childList:true,characterData:true}));`;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3572-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_INIT: INIT, CPM_OUT: out, CPM_SEME: '711', CPM_HL: '3', CPM_POLITICA: 'first', CPM_TOD: 'night', CPM_SEC: '1', CPM_MAXF: '5', CPM_OGNI: '9999', CPM_ARRAY: '__S72', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + flag }, timeout: 170000 }, () => {
  let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  const r = { ris: null, pos: null, righe: [] };
  for (const a of A) { let m = a.t.match(/^La partita al .*?\|.*? (\d+) - (\d+) /), q = a.alto.match(/\|(\d+)\|–\|(\d+)\|/); if (m && q && m[1] !== m[2]) { r.ris = m[1] === q[1] && m[2] === q[2]; r.righe.push(m[1] + '-' + m[2] + ' / schermo ' + q[1] + '-' + q[2]); }
    m = a.t.match(/^Possesso palla\|.*? (\d+)% · .*? (\d+)%/); q = a.alto.match(/POSSESSO\|(\d+)% [·–] (\d+)%/); if (m && q) { r.pos = m[1] === q[1] && m[2] === q[2]; r.righe.push(m[1] + '% / schermo ' + q[1] + '%'); } }
  ok(r); }); });
const [v, r] = await Promise.all([film(''), film(',__CPM_NO_G3572')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; if (v.ris == null || v.pos == null) E.push('verde: non giudicato'); if (v.ris === false) E.push('verde: risultato diverso dal tabellone'); if (v.pos === false) E.push('verde: possesso diverso dalle statistiche'); if (r.ris == null || r.pos == null) E.push('rosso: non giudicato'); else if (r.ris || r.pos) E.push('rosso: CIECO');
console.log(E.length ? '❌ risultato-attesa-3572: ' + E.join(' · ') : '✅ risultato-attesa-3572'); process.exit(E.length ? 1 : 0);
