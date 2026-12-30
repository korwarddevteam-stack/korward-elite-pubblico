#!/usr/bin/env node
/* [giri 2363-2364 · PO-2590/2591] IL TIRO, LA TESTA E LA ROVESCIATA PARTONO SENZA SCATTI DELLE GAMBE.
   Antonio 25/12: «concentriamoci sul realismo, la fluidita' dei movimenti (braccia, gambe, ecc)».
   Quando parte il gesto il piede d'appoggio si stacca da terra: il piede si girava di 48-58 gradi in un fotogramma (33 ms). Quattro scene filmate
   a passo fisso (film-1700, corpi accesi): calcio (gi9, gi49), rovesciata (gi1), colpo di testa (gi7). Nei primi 14 fotogrammi del gesto si legge la
   rotazione locale di cosce, polpacci e piedi dell'eroe e si contano i fotogrammi oltre 42 gradi.
   [giro 3650] il difetto vecchio resta solo sulla rovesciata (74 gradi contro 36; provate altre 5 scene): il rosso chiede quello scatto, da 55 gradi in su.
   Il verde non cambia: nessun fotogramma oltre 42 in nessuna scena.
   Bracci: verde · rosso (__CPM_NO_G2363, __CPM_NO_G2364), in parallelo. CPM_GI per altre scene. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = process.env.CPM_GI || '9,1,49,7', PRIMI = 14, TETTO = 42;
const SONDA = `window.__OS=[];(()=>{const N=/^(thigh|calf|foot)_[lr]$/,G=/^(kick|header|volley|penalty)$/;let B=null,A=null;
setInterval(()=>{try{if(!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result'){B=null;return;}
const a=(window.__CPM_AV1029()||[]).find(x=>x&&x.proc&&x.proc._isHero);if(!a)return;
if(A!==a||!B){A=a;B={};(a.visualRoot||a.root).traverse(o=>{if(o.isBone&&N.test(o.name)&&!B[o.name])B[o.name]=o;});}
const q={};for(const k in B){const z=B[k].quaternion,n=Math.hypot(z.x,z.y,z.z,z.w)||1;q[k]=[z.x/n,z.y/n,z.z/n,z.w/n].map(v=>+v.toFixed(5));}
window.__OS.push({t:performance.now(),g:G.test(a._gName||'')?a._gName:'',q});}catch(e){window.__OSE=String(e);}},33);})();`;
const gira = (nome, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'inizio2363-' + nome + '-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_INIT: SONDA, CPM_OUT: out, CPM_GI: GI, CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_ARRAY: '__OS', CPM_FLAGS: '__CPM_NO_G628' + (flag ? ',' + flag : '') } });
  p.on('close', () => { let A = null; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(A); }); });
const ang = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.reduce((s, v, i) => s + v * b[i], 0)))) * 57.2958;
/* per ogni scena: dal fotogramma in cui parte il gesto, i primi PRIMI fotogrammi */
function misura(A) { if (!A) return []; A = Array.isArray(A) ? A : A.__OS; const S = []; for (const r of A) { const u = S[S.length - 1]; if (u && r.t - u[u.length - 1].t < 60) u.push(r); else S.push([r]); }
  return S.filter(s => s.length > 30).map(s => { const i0 = s.findIndex(r => r.g); if (i0 < 0) return null; let n = 0, max = 0, osso = '';
    for (const k in s[0].q) for (let i = Math.max(1, i0); i < Math.min(s.length, i0 + PRIMI); i++) { const w = ang(s[i - 1].q[k], s[i].q[k]); if (w > TETTO) n++; if (w > max) { max = w; osso = k; } }
    return { g: s[i0].g, n, max: Math.round(max), osso }; }).filter(Boolean); }
const [v, r] = (await Promise.all([gira('verde', ''), gira('rosso', '__CPM_NO_G2363,__CPM_NO_G2364,__CPM_NO_G3763,__CPM_NO_G3764,__CPM_NO_G3701')/* [giro 3763] chi si gira ora muove i piedi: anche spegnendo solo le due regole vecchie lo scatto non c'e' piu' (26 gradi), il rosso torna al gioco di prima */])).map(misura);
const som = x => x.reduce((s, k) => s + k.n, 0);
for (const [n, x] of [['verde', v], ['rosso', r]]) console.log(n, x.map(k => `${k.g}: ${k.n} fotogrammi oltre ${TETTO} gradi (massimo ${k.max}, ${k.osso})`).join(' · ') || 'nessuna misura');
const N = GI.split(',').length, errori = [];
if (v.length < N || r.length < N) errori.push(`NON GIUDICATO: gesti trovati ${v.length} e ${r.length}, attesi ${N}`); else {
  if (som(v)) errori.push(`verde: ${som(v)} scatti all'inizio del gesto`);
  if (!som(r) || Math.max(...r.map(k => k.max)) < 55) errori.push(`rosso: ${som(r)} scatti, massimo ${Math.max(...r.map(k => k.max))} gradi (atteso 55 o piu'), il controllo non separa`); }
console.log(errori.length ? 'ROSSO · ' + errori.join(' · ') : 'VERDE · inizio-gesto-2363'); process.exit(errori.length ? 1 : 0);
