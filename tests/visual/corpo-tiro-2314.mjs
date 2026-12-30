#!/usr/bin/env node
/* [giri 2313-2316 · PO-2540..2543] IL CORPO DI CHI TIRA NON SCATTA, E SI BUTTA SOLO IL DIFENSORE CHE PUO' ANCORA ARRIVARCI.
   Antonio 25/12: «concentriamoci sul realismo, la fluidita' dei movimenti (braccia, gambe, ecc)».
   Quattro tiri sbagliati filmati a passo fisso (film-1700, 33 ms per fotogramma, corpi accesi). Per ogni osso dell'eroe si legge la rotazione locale a
   ogni fotogramma: uno SCATTO e' un fotogramma in cui l'osso gira di almeno 20 gradi e piu' di 2,2 volte i fotogrammi vicini. Si contano braccia (omero,
   avambraccio) e, fuori dai gesti, gambe (coscia, polpaccio). Il testimone __CPM_G2313 dice chi si butta: fra pallone e porta, 1,5-8 u avanti.
   Soglie da 5 corse per braccio: braccia verde 0-2, rosso 6-10; gambe verde 2-5, rosso 10-14 (tetto a meta).
   [giro 3301] Il gioco e' migliorato e i numeri sono scesi in tutti e due i bracci: gambe verde 0, rosso 4 · braccia verde 0, rosso 27. Tetto del verde
   per le gambe da 7 a 1, rosso da 8 a 3: il controllo e' piu' severo e separa ancora.
   [giro 3650] La gamba che riparte non scatta piu': gambe verde 0 (prima 1-2), rosso 2. Tetto del verde da 1 a 0, rosso da 3 a 2. __CPM_NO_G3650 da solo riporta i 2 scatti.
   Bracci: verde (tutto acceso) · rosso (__CPM_NO_G2313..2316, e 2268, 2268B, 2271B, 2272 del ramo dei portieri, 3701, 3763, 3764 sui passi che coprono una parte degli stessi scatti). I due bracci girano insieme. CPM_GI per altre scene. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = process.env.CPM_GI || '9,49,72,65,1', ROSSO = ['2313', '2314', '2315', '2316', '2268', '2268B', '2271B', '2272', '3763', '3764', '3701'].map(n => '__CPM_NO_G' + n).join(',');
const SONDA = `window.__OS=[];(()=>{const N=/^(upperarm_[lr]|lowerarm_[lr]|thigh_[lr]|calf_[lr])$/;let B=null,A=null;
setInterval(()=>{try{if(!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result'){B=null;return;}
const a=(window.__CPM_AV1029()||[]).find(x=>x&&x.proc&&x.proc._isHero);if(!a)return;
if(A!==a||!B){A=a;B={};(a.visualRoot||a.root).traverse(o=>{if(o.isBone&&N.test(o.name)&&!B[o.name])B[o.name]=o;});}
const q={};for(const k in B){const z=B[k].quaternion,n=Math.hypot(z.x,z.y,z.z,z.w)||1;q[k]=[z.x/n,z.y/n,z.z/n,z.w/n].map(v=>+v.toFixed(5));}
window.__OS.push({t:performance.now(),g:a._gName||'',w:+(+a._gw||0).toFixed(2),q});}catch(e){window.__OSE=String(e);}},33);})();`;
const gira = (nome, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'corpo2314-' + nome + '-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_INIT: SONDA, CPM_OUT: out, CPM_GI: GI, CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_ARRAY: '__OS,__CPM_G2313', CPM_FLAGS: '__CPM_NO_G628' + (flag ? ',' + flag : '') } });
  p.on('close', () => { let A = null; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(A); }); });
const ang = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.reduce((s, v, i) => s + v * b[i], 0)))) * 57.2958;
function misura(A) { if (!A) return null; const S = []; for (const r of A.__OS) { const u = S[S.length - 1]; if (u && r.t - u[u.length - 1].t < 60) u.push(r); else S.push([r]); }
  const R = { scene: S.filter(s => s.length > 60).length, braccia: 0, gambe: 0, max: 0, chi: A.__CPM_G2313 || [] };
  for (const s of S) for (const k in s[0].q) { const w = [0]; for (let i = 1; i < s.length; i++) w.push(ang(s[i - 1].q[k], s[i].q[k]));
    for (let i = 2; i < w.length - 1; i++) { if (w[i] < 20 || w[i] < 2.2 * Math.max(w[i - 1], w[i + 1])) continue; const br = /arm/.test(k); if (br) { R.braccia++; R.max = Math.max(R.max, Math.round(w[i])); } else if (!s[i].g && !s[i - 1].g) R.gambe++; } }
  R.tardi = R.chi.filter(c => c.a != null && (c.a < 1.5 || c.a > 8 || c.l > 2.8)).length; return R; }
const [v, r] = (await Promise.all([gira('verde', ''), gira('rosso', ROSSO)])).map(misura);
for (const [n, x] of [['verde', v], ['rosso', r]]) console.log(n, x ? `scene ${x.scene} · scatti delle braccia ${x.braccia} (massimo ${x.max} gradi) · delle gambe ${x.gambe} · difensori che si buttano a pallone passato ${x.tardi} su ${x.chi.length}` : 'nessuna misura');
const n = GI.split(',').length, giud = v && r && v.scene >= n && r.scene >= n && v.chi.length > 0;
const errori = []; if (!giud) errori.push('NON GIUDICATO: mancano scene'); else {
  if (v.braccia > 2) errori.push(`verde: ${v.braccia} scatti delle braccia (massimo 2)`); if (v.gambe > 0) errori.push(`verde: ${v.gambe} scatti delle gambe (massimo 0)`); if (v.tardi) errori.push(`verde: ${v.tardi} difensori si buttano a pallone passato`);
  if (r.braccia < 4 || r.gambe < 2) errori.push(`rosso: solo ${r.braccia} scatti delle braccia e ${r.gambe} delle gambe, il controllo non separa`); if (!r.tardi) errori.push('rosso: nessun difensore in ritardo, il controllo non separa'); }
console.log(errori.length ? 'ROSSO · ' + errori.join(' · ') : 'VERDE · corpo-tiro-2314'); process.exit(errori.length ? 1 : 0);
