#!/usr/bin/env node
/* [giro 3881 · PO-4108] GOL DELL'EROE SU CROSS O CALCIO D'ANGOLO: L'ASSIST E' DI CHI L'HA BATTUTO.
   Il titolo diceva «Calcio d'angolo di RUSSELL» e il cartello del gol «Assist Hughes»: il nome usciva a sorte dalla rosa (o non usciva).
   Partite vere a passo fisso (film-1700): seme 493 momento 6 (angolo) e seme 603 momento 4 (cross chiesto al motore; partita intera: vale il primo gol dell'eroe su cross o angolo). Si leggono dallo schermo il nome nel titolo della scena e quello sul cartello del gol.
   Verde: stesso cognome in tutte. Rosso (__CPM_NO_G3881): diverso o assente in almeno una. Titolo o cartello mai visti = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const PARTITE = (process.env.CPM_PARTITE || '493:shot:Attaccante:6,603:shot:Attaccante:99:cross').split(',').map(x => x.split(':'));
const SONDA = `window.__A81=[];const o={t:null,c:null,a:null};(function(){let u='';requestAnimationFrame(function s(){requestAnimationFrame(s);try{const f=String(window.__CPM_PHASE()||''),x=document.body.innerText||'';if(!o.c)window.__A81[0]=o;
if(/^hl_(intro|move|choose)$/.test(f)){if(u!==f&&f==='hl_intro'){if(!(o.c&&o.t))o.t=o.c=o.a=null;else o.f=1;}const m=x.match(/(?:Calcio d'angolo|Cross|Il cross) di ([^\\s:]+)/i);if(m&&!o.f)o.t=m[1];}
if(!o.f&&f==='hl_result'&&/GOOO+L/i.test(x)){o.c=1;const m=x.match(/Assist:? +(?!\\d)([^\\n]+)/);if(m)o.a=m[1].trim();}u=f;}catch(e){}});})();`;
const film = ([seme, pol, ruolo, hl, tipo], rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'av3881-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: seme, CPM_POLITICA: pol, CPM_RUOLO: ruolo, CPM_HL: hl, CPM_ESITO: 'success', CPM_OGNI: '0', ...(hl === '99' ? {} : { CPM_MAXF: '520' }),
    CPM_INIT: SONDA, CPM_ARRAY: '__A81', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (tipo ? ',__CPM_TIPO_OCC=' + tipo : '') + (rosso ? ',__CPM_NO_G3881' : '') } });
  p.on('exit', () => { let A = null; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(A && A[0]); }); });
const g = [], cog = s => String(s || '').toLowerCase().split(' ').pop(); let diversi = 0;
for (const p of PARTITE) { const [v, r] = await Promise.all([film(p, 0), film(p, 1)]); console.log(`${p.join(' ')} verde ${JSON.stringify(v)} rosso ${JSON.stringify(r)}`);
  if (!v || !r || !v.t || !r.t || !v.c || !r.c) { g.push(p.join(' ') + ': non giudicato'); continue; }
  if (cog(v.t) !== cog(v.a)) g.push(`${p.join(' ')} verde: batte ${v.t}, assist ${v.a}`); if (cog(r.t) !== cog(r.a)) diversi++; }
if (!diversi) g.push('il rosso non separa');
console.log(g.length ? '❌ assist-vero-3881 ROSSO: ' + g.join(' · ') : '✅ assist-vero-3881'); process.exit(g.length ? 1 : 0);
