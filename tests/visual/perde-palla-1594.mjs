#!/usr/bin/env node
/* [giro 1594 PO-1821 · Antonio 23/12 «le chiusure dei difensori sembrano irreali e sbilenche»] GUARDIANO «chi perde il pallone non resta a
   guardare». Sulla chiusura riuscita (gi31 «Chiusura», esito success) il portatore avversario restava inchiodato sul suo punto per tutto
   l'esito mentre il pallone se ne andava. Ora lo rincorre per al massimo 6 u.
   [giro 3367] A PASSO FISSO (film-1700, corpi accesi, un seme per film): prima la scena era a tempo vero e cambiava da una prova
   all'altra, il pallone usciva di 2,5 u per un fotogramma e tornava al piede dell'eroe accanto al portatore. Il pallone «se n'e' andato»
   dall'ultima volta che supera 2,5 u dal punto di partenza del portatore. Da li' si misurano, sul punto guidato del portatore:
     corsa    distanza dal punto di partenza a fine film;
     ritardo  tempo di scena fino a 0,6 u di strada;
     vicino   distanza minima dall'eroe da quando il portatore si e' mosso di 0,6 u dal suo punto (giro 3835: prima si guardava solo da quando il pallone se n'era andato,
              e l'incrocio fra i due corpi, a 1-1,1 s, restava fuori).
   VERDE, ogni seme: corsa fra 3 e 8,3 u, ritardo <= 0,8 s, vicino >= 1 u.
   ROSSO __CPM_NO_G1594: corsa <= 1,5 u dopo la partenza del pallone, ogni seme.
   [giro 3835 PO-4062] IL BRACCIO ROSSO __CPM_NO_G3431 E' TOLTO. Le regole arrivate dopo (3725 e 3765: il battuto passa di slancio o parte subito dal lato lontano dalla camera) tengono libera la
   strada dell'eroe anche a 3431 spento: misurato su gi31 az. 0, 1 e 2, gi133, gi138 e gi155 az. 1, spegnendo anche la 3765, distanza minima uguale entro 0,05 u. Il verde continua a pretendere
   almeno 1 u; per quella sola misura non c'e' piu' una prova del rosso.
   [giro 3431] il massimo della corsa passa da 7 a 8,3: ai 6 u della rincorsa si aggiunge lo scarto di lato (fino a 2,3 u) con cui lascia passare l'eroe. Il rosso
   passa da 1 a 1,5: anche fermo lo sposta di circa 1 u la regola che libera la vista della camera (giro 1806). La distanza dall'eroe chiesta sale da 0,8 a 1.
   USO: CPM_SEMI=3,8 node perde-palla-1594.mjs   USCITA 0 verde · 1 rosso · 2 non giudicato */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SEMI = (process.env.CPM_SEMI || '3,8,11').split(',');
const INIT = `window.__PP94=[];(function L(){setTimeout(()=>{try{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[],b=window.__CPM_BALL&&window.__CPM_BALL();let h=null;const o=[];
A.forEach((a,i)=>{if(!a||!a.proc||a._isRef)return;const p=a.proc.position;if(a.proc._isHero){h=[p.x,p.z];return;}if(a._team==='away'&&!a._isGk)o.push([i,p.x,p.z]);});
if(b&&h)window.__PP94.push([window.__CPM_PHASE?window.__CPM_PHASE():'',window.__CPM_SCENET||0,[b.x-50,(b.y-50)*0.68],h,o]);}catch(e){}},0);requestAnimationFrame(L)})();`;
const film = (seme, flags) => new Promise(res => {
  const out = fs.mkdtempSync('/tmp/perde-1594-');
  const p = spawn(process.execPath, [path.join(DIR, 'film-1700.mjs')], { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'],
    env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__PP94', CPM_OUT: out, CPM_SEME: seme, CPM_GI: '31', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: flags } });
  let err = ''; p.stderr.on('data', d => { err += d; }); const t = setTimeout(() => p.kill('SIGKILL'), 400000);
  p.on('close', c => { clearTimeout(t); const f = path.join(out, 'array.json'); if (c !== 0 || !fs.existsSync(f)) { console.log(`  film ${seme} ${flags} uscito ${c} ${err.split('\n').slice(-3).join(' ')}`); return res(null); }
    const A = JSON.parse(fs.readFileSync(f)); fs.rmSync(out, { recursive: true, force: true }); res(A); }); });
const d2 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
function misura(A) {
  const R = []; for (const f of A) if (f[0] === 'hl_result' && (!R.length || f[1] > R[R.length - 1][1])) R.push(f); if (R.length < 60) return null;
  let oi = -1, od = 1e9; for (const p of R[0][4]) { const d = d2([p[1], p[2]], R[0][3]); if (d < od) { od = d; oi = p[0]; } }
  const P = f => { const q = f[4].find(x => x[0] === oi); return [q[1], q[2]]; }, p0 = P(R[0]);
  let j = R.length; while (j > 1 && d2(p0, R[j - 1][2]) > 2.5) j--; if (j >= R.length) return null;
  const v = P(R[j]), t0 = R[j][1]; let passo = null, vicino = 99; for (let k = j; k < R.length; k++) { if (passo == null && d2(P(R[k]), v) > 0.6) passo = R[k][1] - t0; if (passo != null) vicino = Math.min(vicino, d2(P(R[k]), R[k][3])); }
  { let mosso = false; for (const f of R) { if (!mosso && d2(P(f), p0) > 0.6) mosso = true; if (mosso) vicino = Math.min(vicino, d2(P(f), f[3])); } }
  const L = P(R[R.length - 1]); return { portatore: oi, via: +(t0 - R[0][1]).toFixed(2), corsa: +d2(L, p0).toFixed(2), corsaDopo: +d2(L, v).toFixed(2), ritardo: passo == null ? null : +passo.toFixed(2), vicino: +vicino.toFixed(2), campioni: R.length };
}
const BR = ['', '__CPM_NO_G1594'], LAV = SEMI.flatMap(s => BR.map(f => [s, f])), M = {};
{ let q = 0; const corri = async () => { while (q < LAV.length) { const [s, f] = LAV[q++]; const A = await film(s, f); M[s + f] = A && misura(A); console.log(`  seme ${s} ${f || 'verde'}: ${JSON.stringify(M[s + f])}`); } }; await Promise.all([corri(), corri(), corri()]); }
if (LAV.some(([s, f]) => !M[s + f])) { console.log('PERDE-PALLA-1594 NON GIUDICATO'); process.exit(2); }
const V = SEMI.map(s => M[s]), okV = V.every(v => v.corsa >= 3 && v.corsa <= 8.3 && v.ritardo != null && v.ritardo <= 0.8 && v.vicino >= 1), okR = SEMI.every(s => M[s + '__CPM_NO_G1594'].corsaDopo <= 1.5);
console.log(okV && okR ? 'PERDE-PALLA-1594 VERDE' : `PERDE-PALLA-1594 ROSSO (verde ${okV} · rosso 1594 separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
