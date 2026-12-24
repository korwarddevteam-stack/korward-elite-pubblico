// [giro 1705 PO-1932] LUCE DA CINEMA SULL'EROE. Partita vera filmata a passo fisso (film-1700.mjs, corpi accesi, 412 px, notte, gol del primo tempo).
// Verde: i materiali dell'eroe hanno la controluce accesa, nessuno shader rotto (nella prima stesura la testa spariva: uniforme dichiarata due volte),
// vignetta accesa nel primo piano, telaio della porta lontana dietro al corpo. Rosso (__CPM_NO_G1705): niente di tutto questo.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'luce1705-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: 2, CPM_HL: 1, CPM_ESITO: 'success',
    CPM_TOD: 'night', CPM_OGNI: 26, CPM_LEGGI: '__CPM_G1705W,__E1705', CPM_FLAGS: rosso ? '__CPM_NO_G1705' : '', CPM_INIT: INIT } });
  let t = ''; p.stdout.on('data', x => t += x); p.on('exit', () => { const I = JSON.parse(fs.readFileSync(d + '/indice.json')); fs.rmSync(d, { recursive: true, force: true }); ok({ I, err: /ERRORE PAGINA|SHADER/.test(t) }); });
});
/* letto dalla pagina a ogni foto: errori di shader e opacita' della vignetta */
const INIT = `window.__SH1705=0;{const o=console.error;console.error=function(...a){if(/shader|program/i.test(String(a[0])+String(a[1]||'')))window.__SH1705++;return o.apply(this,a);};}
window.__E1705=()=>{const v=document.querySelector('[data-cpm="vignetta1705"]');return{sh:window.__SH1705,vign:v?+v.style.opacity:null};};`;
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const v = await film(false), r = await film(true);
const u = q => q.I[q.I.length - 1].v, V = u(v), R = u(r);
console.log('  verde', JSON.stringify(V), '\n  rosso', JSON.stringify(R));
if (v.err || r.err || V.__E1705.sh || R.__E1705.sh) no(`errori di pagina o di shader (verde ${V.__E1705.sh}, rosso ${R.__E1705.sh})`);
if (!V.__CPM_G1705W || !(V.__CPM_G1705W.f > 0.8) || V.__CPM_G1705W.n < 6) no('controluce spenta sull\'eroe');
if (V.__E1705.vign !== 1) no('vignetta spenta nel primo piano');
if (!V.__CPM_G1705W || V.__CPM_G1705W.porta < 2 || V.__CPM_G1705W.davanti) no('la porta lontana si disegna davanti all\'eroe');
if (R.__CPM_G1705W || R.__E1705.vign !== null) no('il rosso non cade');
console.log(ko ? '❌ luce-1705 ROSSO' : '✅ luce-1705 verde');
process.exit(ko ? 1 : 0);
