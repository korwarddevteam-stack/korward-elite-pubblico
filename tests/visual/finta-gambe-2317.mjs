#!/usr/bin/env node
/* [giro 2317 · PO-2544] NELLA FINTA LE GAMBE VANNO A PASSO D'UOMO.
   Antonio 25/12: «concentriamoci sul realismo, la fluidita' dei movimenti (braccia, gambe, ecc)».
   Le finte prima del tiro o del cross (finta, sterzata, rientro, doppio passo, elastico, tunnel, hocus pocus, velo) si giocano in 0,55 s sopra
   una clip di conduzione di 1,375 s: la corsa girava a 2,5 volte. Scene filmate a passo fisso (film-1700, 33 ms), corpi accesi: mentre e'
   montata la finta si legge la rotazione locale di cosce, polpacci e piedi dell'eroe e si contano i fotogrammi in cui un osso gira di oltre
   30 gradi (900 gradi al secondo). La durata del gesto deve restare la stessa nei due bracci.
   Bracci: verde · rosso (__CPM_NO_G2317), in parallelo. CPM_GI per altre scene. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = process.env.CPM_GI || '116,18,21,176', FINTE = 'finta|sterzata|rientro|doppio|elastico|tunnel|hocus|velo|sombrero';
const SONDA = `window.__OS=[];(()=>{const N=/^(thigh|calf|foot)_[lr]$/,G=/^(${FINTE})$/;let B=null,A=null;
setInterval(()=>{try{if(!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result'){B=null;return;}
const a=(window.__CPM_AV1029()||[]).find(x=>x&&x.proc&&x.proc._isHero);if(!a)return;
if(A!==a||!B){A=a;B={};(a.visualRoot||a.root).traverse(o=>{if(o.isBone&&N.test(o.name)&&!B[o.name])B[o.name]=o;});}
if(!G.test(a._gName||''))return;
const q={};for(const k in B){const z=B[k].quaternion,n=Math.hypot(z.x,z.y,z.z,z.w)||1;q[k]=[z.x/n,z.y/n,z.z/n,z.w/n].map(v=>+v.toFixed(5));}
window.__OS.push({t:performance.now(),g:a._gName,c:a._gAct&&a._gAct.getClip().name,q});}catch(e){window.__OSE=String(e);}},33);})();`;
const gira = (nome, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'finta2317-' + nome + '-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_INIT: SONDA, CPM_OUT: out, CPM_GI: GI, CPM_AZ: process.env.CPM_AZ || '0', CPM_ESITO: 'success', CPM_SEC: '2.4', CPM_OGNI: '0', CPM_ARRAY: '__OS', CPM_FLAGS: ['__CPM_NO_G628', flag].filter(Boolean).join(',') } });
  p.on('close', () => { let A = null; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(A); }); });
const ang = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.reduce((s, v, i) => s + v * b[i], 0)))) * 57.2958;
function misura(A) { if (!A) return null; A = Array.isArray(A) ? A : A.__OS; const S = []; for (const r of A) { const u = S[S.length - 1]; if (u && r.t - u[u.length - 1].t < 60) u.push(r); else S.push([r]); }
  return S.filter(s => s.length > 8).map(s => { let n = 0, max = 0; for (const k in s[0].q) for (let i = 1; i < s.length; i++) { const w = ang(s[i - 1].q[k], s[i].q[k]); max = Math.max(max, Math.round(w)); if (w > 30) n++; } return { c: s[0].c, fot: s.length, n, max }; }); }
const [v, r] = (await Promise.all([gira('verde', ''), gira('rosso', '__CPM_NO_G2317')])).map(misura);
const som = x => x.reduce((s, k) => s + k.n, 0);
for (const [n, x] of [['verde', v], ['rosso', r]]) console.log(n, x ? x.map(k => `${k.c}: ${k.n} fotogrammi oltre 30 gradi (massimo ${k.max}) su ${k.fot}`).join(' · ') : 'nessuna misura');
const N = GI.split(',').length, errori = [];
if (!(v && r && v.length >= N && r.length >= N)) errori.push(`NON GIUDICATO: finte trovate ${v ? v.length : 0} e ${r ? r.length : 0}, attese ${N}`); else {
  if (som(v) > 4) errori.push(`verde: ${som(v)} fotogrammi troppo veloci (massimo 4)`);
  if (som(r) < 12) errori.push(`rosso: solo ${som(r)} fotogrammi veloci, il controllo non separa`);
  if (v.some((k, i) => Math.abs(k.fot - r[i].fot) > 1)) errori.push('la durata della finta e\' cambiata'); }
console.log(errori.length ? 'ROSSO · ' + errori.join(' · ') : 'VERDE · finta-gambe-2317'); process.exit(errori.length ? 1 : 0);
