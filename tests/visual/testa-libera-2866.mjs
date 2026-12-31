#!/usr/bin/env node
/* [giro 2866 · PO-3093] IL PALLONE CALCIATO O COLPITO DALL'EROE NON SFIORA LA TESTA DI NESSUNO. Scene forzate (film-1700, passo fisso), due casi:
   - PUNIZIONE rasoterra (gi13, azione 1): testimone __CPM_V2866, per fotogramma del volo la distanza in pianta fra il pallone e il giocatore di movimento piu' vicino.
     Verde: mai sotto 0,8 u. Rosso (__CPM_NO_G2866): sotto 0,5. I fotogrammi in cui il pallone e' appena ridisceso sotto i 2,4 u (oltre 1,6 u di strada dal campione prima) non contano:
     il tratto misurato sarebbe quello fatto sopra le teste.
   - COLPO DI TESTA (gi7, gi64): la sonda mette UNA volta un compagno a 2,2 u dall'eroe sulla linea della porta mentre il pallone arriva; al contatto quanto sta di lato dalla linea eroe-porta.
     Verde: almeno 0,8 u in tutte e due. Rosso: al massimo 0,4 in almeno una (sul runner gi64 esce a volte a 0,77 anche senza la regola: il compagno si sposta da se').
   [giro 3266] Prima erano due partite vere (semi 862 e 861): dopo i giri successivi quelle azioni non avevano piu' un compagno sulla linea e il rosso non mostrava niente.
   Nessun fotogramma = non giudicato = rosso. Circa 1 minuto. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
/* campione: gi, tempo di scena, compagno rispetto all'eroe (x, z), pallone (x, altezza), eroe (x, z) */
const SONDA = `window.__TL66=[];(()=>{let k=0,M=null;const g=()=>{requestAnimationFrame(g);try{if(window.__CPM_PHASE()!=='hl_result'){M=null;return;}const s=window.__CPM_G96().sk;const A=window.__CPM_AV1029(),B=window.__CPM_BALL();const H=A.find(a=>a.proc&&a.proc._isHero).proc,bx=B.x-50,bz=(B.y-50)*.68;
if(k===s){if(M)window.__TL66.push([s%1000,window.__CPM_SCENET,+(M.position.x-H.position.x).toFixed(2),+(M.position.z-H.position.z).toFixed(2),+bx.toFixed(1),+B.worldY.toFixed(1),+H.position.x.toFixed(1),+H.position.z.toFixed(1)]);return;}
if(!(B.worldY>1.4&&Math.hypot(bx-H.position.x,bz-H.position.z)<9&&bx<H.position.x+.9))return;k=s;
M=A.filter(a=>a.proc&&!a.proc._isHero&&!a.proc._isGk&&a._team!=='away').map(a=>a.proc).sort((p,q)=>Math.hypot(p.position.x-H.position.x-2.2,p.position.z-H.position.z)-Math.hypot(q.position.x-H.position.x-2.2,q.position.z-H.position.z))[0];
const x=H.position.x+2.2,z=H.position.z*(1-2.2/Math.max(4,48.6-H.position.x));M.position.x=x;M.position.z=z+.1;M._ctx=x;M._ctz=z+.1;M._vx=M._vz=0;}catch(e){}};requestAnimationFrame(g)})()`;
const film = env => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2866-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_ESITO: 'goal', CPM_SEC: '4.5' /* [giro 3890] la punizione parte piu' tardi */, CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', ...env } });
  const t = setTimeout(() => p.kill('SIGKILL'), 300000);
  p.on('exit', () => { clearTimeout(t); let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A); }); });
const braccio = async rosso => { const F = rosso ? '__CPM_NO_G2866' : '';
  const A = await film({ CPM_GI: '13', CPM_AZ: '1', CPM_ARRAY: '__CPM_V2866', CPM_FLAGS: F }), T = await film({ CPM_GI: '7,64', CPM_AZ: '0', CPM_ARRAY: '__TL66', CPM_INIT: SONDA, CPM_FLAGS: F });
  const P = A.filter((r, i) => i && A[i - 1][0] === r[0] && r[2] - A[i - 1][2] < 1.6).map(r => r[1]);
  const lato = gi => { const S = T.filter(r => r[0] === gi), i = S.findIndex((r, j) => j && r[4] > S[j - 1][4] + 0.15); if (i < 5) return null; const r = S[i]; return +Math.abs(r[3] + r[7] * r[2] / Math.max(4, 48.6 - r[6])).toFixed(2); };
  return { punizione: P.length > 8 ? Math.min(...P) : null, testa7: lato(7), testa64: lato(64) }; };
const [V, R] = await Promise.all([braccio(0), braccio(1)]), g = [];
console.log('verde ' + JSON.stringify(V)); console.log('rosso ' + JSON.stringify(R));
for (const k of Object.keys(V)) { if (V[k] == null || R[k] == null) { g.push(k + ': non giudicato'); continue; } if (V[k] < 0.8) g.push(`${k}: verde, un giocatore a ${V[k]} u`); if (k === 'punizione' && R[k] > 0.5) g.push(`${k}: il rosso non mostra il difetto (${R[k]} u)`); }
if (R.testa7 != null && R.testa64 != null && Math.min(R.testa7, R.testa64) > 0.4) g.push(`testa: il rosso non mostra il difetto (${R.testa7} e ${R.testa64} u)`);
console.log(g.length ? '❌ testa-libera-2866 ROSSO: ' + g.join(' · ') : '✅ testa-libera-2866: nessuno col pallone addosso'); process.exit(g.length ? 1 : 0);
