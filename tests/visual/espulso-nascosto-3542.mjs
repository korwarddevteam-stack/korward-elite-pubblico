#!/usr/bin/env node
/* [giro 3542 · PO-3769] IL MOTORE NON ESPELLE L'EROE DI NASCOSTO. Partita vera a passo fisso, seme 522: al 4' il motore da' il rosso diretto all'eroe.
   Verde: il rosso c'e' ancora ma va a un compagno, e l'eroe ha almeno 2 azioni. Rosso (__CPM_NO_G3542): espulso l'eroe, zero azioni fino al fischio. Nessun cartellino rosso visto = non giudicato = rosso. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__ES42=[];const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const L=((window.__CPM_C1390||{}).visti||[]).filter(q=>q.t==='espulsione'&&q.team==='home');if(L.length>window.__ES42.length)window.__ES42=L.map(q=>({m:q.m,nome:q.nome}));}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'es3542-')); let t = '';
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'pipe', 'ignore'], env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '522', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '100000', CPM_W: '200', CPM_H: '390', CPM_TETTO: '240000', CPM_ARRAY: '__ES42', CPM_FLAGS: '__CPM_REC' + (rosso ? ',__CPM_NO_G3542' : '') } });
  p.stdout.on('data', d => { t += d; });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const m = /^highlight (\d+)/m.exec(t); fine(m && A.length ? { azioni: +m[1], espulso: A[0] } : null); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.espulso.nome === '{P}') g.push("espulso l'eroe senza dirlo"); if (v.azioni < 2) g.push(`solo ${v.azioni} azioni dell'eroe`); if (r.espulso.nome !== '{P}' || r.azioni > 0) g.push('il rosso non separa'); }
console.log(g.length ? '❌ espulso-nascosto-3542 ROSSO: ' + g.join(' · ') : "✅ espulso-nascosto-3542: il rosso va a un compagno e l'eroe gioca la sua partita"); process.exit(g.length ? 1 : 0);
