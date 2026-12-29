/* [giro 3573 · PO-3800] «SI RIPARTE DAL CENTRO» NON COPRE STATISTICHE E PAGELLE.
   Partita vera a passo fisso (film-1700, seme 722, dal gol del secondo saliente alla ripresa), braccio verde e rosso insieme. Mentre la pillola e' a schermo in gioco fluido si legge,
   a ogni modifica della pagina, la sua posizione disegnata e quella delle linguette. Verde: partenza almeno 60 px sotto le linguette (la salita e' di 60) e pillola dentro lo schermo.
   Rosso (__CPM_NO_G3573): la partenza le copre. Pillola mai vista = non giudicato = rosso. */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const INIT = `window.__S73=[];addEventListener('DOMContentLoaded',()=>new MutationObserver(()=>{const p=document.querySelector('[data-cpm="pillola-esito"]'),l=document.querySelector('[data-cpm="linguette918"]');if(!p||!l||!window.__CPM_PHASE||window.__CPM_PHASE()!=='playing')return;const s=p.parentElement.getBoundingClientRect(),q=l.getBoundingClientRect();if(!q.height||window.__S73.length>40)return;window.__S73.push({t:p.innerText,su:s.top+p.offsetTop,giu:s.top+p.offsetTop+p.offsetHeight,ls:q.top,lg:q.bottom,h:innerHeight});}).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true}));`;
const film = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'g3573-')); execFile('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url), env: { ...process.env, CPM_INIT: INIT, CPM_OUT: out, CPM_SEME: '722', CPM_HL: '3', CPM_POLITICA: 'seeded', CPM_TOD: 'night', CPM_SEC: '1', CPM_MAXF: '5', CPM_OGNI: '9999', CPM_ARRAY: '__S73', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + flag }, timeout: 170000 }, () => {
  let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
  A = A.filter(a => /riparte/i.test(a.t)); const u = A[A.length - 1]; ok(u ? { n: A.length, spazio: Math.round(u.su - u.lg), dentro: A.every(a => a.giu < a.h) } : { n: 0 }); }); });
const [v, r] = await Promise.all([film(''), film(',__CPM_NO_G3573')]); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const E = []; if (!v.n) E.push('verde: non giudicato'); else { if (v.spazio < 60) E.push('verde: la pillola sale sulle linguette'); if (!v.dentro) E.push('verde: pillola fuori schermo'); } if (!r.n) E.push('rosso: non giudicato'); else if (r.spazio > 0) E.push('rosso: CIECO');
console.log(E.length ? '❌ pillola-linguette-3573: ' + E.join(' · ') : '✅ pillola-linguette-3573'); process.exit(E.length ? 1 : 0);
