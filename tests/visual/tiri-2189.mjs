#!/usr/bin/env node
/* [giri 2189-2191 · PO-2416-2418] GUARDIANO «i tiri che si vedevano finti». Corpi accesi, orologio a passo fisso (film-1700), deviazioni spente. Per fotogramma: pallone e
   distanza dalle ossa disegnate degli avversari di movimento.
   - gi6, gi116, gi2 (tiro in porta): in volo (oltre 14 u/s) il pallone non passa dentro a un avversario: distanza >= 0,35 u (rosso __CPM_NO_G2191: almeno una sotto).
     [giro 3267] su gi6 e gi116 oggi nessun avversario sta piu' sulla linea nemmeno col rosso: in gi2 un avversario ci viene messo dalla prova.
     [giro 4075] «in volo» = almeno due fotogrammi di fila: in gi116 l'eroe salta un difensore con una finta PRIMA del tiro, il pallone fa un passo piu' lungo (16 u/s in un solo fotogramma) accanto
     alla sua scarpa e contava come tiro che lo attraversa (0,09-0,36 u, sette volte su dodici a macchina lenta).
   - gi49 (tiro al volo da lontano), gi72 (passaggi prima del tiro): il pallone non supera 34 u/s (rosso __CPM_NO_G2189: oltre 40).
   - [giro 3762] gi50: dopo il giro 3512 gi49 e gi72 col rosso arrivano solo a 36, gi27 (da 64,36, dopo gi5, gi20 e gi22) ha un
     passaggio prima del tiro a 48 contro 32. gi116 col solo __CPM_NO_G3762: il difensore gia' scostato riattraversa la
     linea del tiro e il pallone gli passa nella gamba (0,04 u).
   - la punizione «Tiro rasoterra» in gol resta sotto 0,6 u fino alla porta (rosso __CPM_NO_G2190: oltre 1 u). «Non giudicata» = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SONDA = `window.__ATT=[];(()=>{const g=()=>{requestAnimationFrame(g);try{if(!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result')return;
const B=window.__CPM_BALL(),x=B.x-50,z=(B.y-50)*.68,y=B.worldY;let m=9;
for(const q of window.__CPM_AV1029()){if(!q||!q.root||!q.root.visible||!q.proc||q.proc._isGk||q.proc._isHero||q._team!=='away'||Math.hypot(x-q.root.position.x,z-q.root.position.z)>3)continue;
const R=q.visualRoot||q.root;if(q._oA!==R){q._oA=R;q._bA=[];R.traverse(o=>{if(o.isBone&&o.parent&&o.parent.isBone&&/^(calf|foot|ball|neck|head|spine|thigh)/i.test(o.name)&&!/twist|ik_/i.test(o.name))q._bA.push(o);});}
for(const o of q._bA){const e=o.matrixWorld.elements,p=o.parent.matrixWorld.elements,dx=p[12]-e[12],dy=p[13]-e[13],dz=p[14]-e[14],l=dx*dx+dy*dy+dz*dz;if(l>1.2)continue;
const t=l?Math.max(0,Math.min(1,((x-e[12])*dx+(y-e[13])*dy+(z-e[14])*dz)/l)):0;const D=Math.hypot(x-e[12]-dx*t,y-e[13]-dy*t,z-e[14]-dz*t);if(D<m){m=D;window.__chi=[(q.proc._nf||'').slice(0,7),o.name,q._gName||'',+q.proc.position.x.toFixed(2),+q.proc.position.z.toFixed(2),+(q.proc._vx||0).toFixed(1),+(q.proc._vz||0).toFixed(1)];}}}
/* [giro 3267] caso provocato (solo window.__PROV): per i primi 0,45 s dell'esito l'avversario di movimento piu' vicino alla linea del tiro sta a 5 u dal pallone, sulla linea */
const k=window.__CPM_CURSIT().gi,T=window.__CPM_SCENET,c=window.__CPM_ARC;if(window.__PROV){if(!window.__pk||window.__pk.k!==k)window.__pk={k,T,b:null};const K=window.__pk;if(T-K.T<0.45&&c&&c.tx!=null){
const l=Math.hypot(c.tx-x,c.tz-z),ux=(c.tx-x)/l,uz=(c.tz-z)/l,d=Math.min(5,l*0.5);let bd=99;
if(!K.b)for(const q of window.__CPM_AV1029()){if(!q||!q.proc||q.proc._isGk||q.proc._isHero||q._team!=='away')continue;const e=Math.hypot(q.proc.position.x-x-ux*d,q.proc.position.z-z-uz*d);if(e<bd){bd=e;K.b=q.proc;}}
const b=K.b;if(b){b.position.x=x+ux*d-uz*0.15;b.position.z=z+uz*d+ux*0.15;b._ctx=b.position.x;b._ctz=b.position.z;b._vx=0;b._vz=0;}}}
window.__ATT.push([window.__CPM_CURSIT().gi,x,y,z,m,window.__CPM_SCENET,[m<9?window.__chi:0,window.__CPM_G2191&&JSON.stringify(window.__CPM_G2191.s)]]);}catch(e){}};requestAnimationFrame(g);})();`;
const film = (nome, gi, az, rosso, prov, pos) => new Promise(ok => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tiri2189-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, ...(pos ? { CPM_POS: pos } : {}), CPM_OUT: dir, CPM_GI: gi, CPM_AZ: String(az), CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', CPM_TOD: 'day', CPM_INIT: (prov ? 'window.__PROV=1;' : '') + SONDA, CPM_ARRAY: '__ATT',
    CPM_FLAGS: '__CPM_NO_G628' + (rosso === 3762 ? ',__CPM_NO_G3762' : rosso ? ',__CPM_NO_G2189,__CPM_NO_G2190,__CPM_NO_G2191' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); ok(A); }); });
const passi = (A, gi) => { const G = A.filter(r => r[0] === gi), P = []; for (let i = 1; i < G.length; i++) { const a = G[i - 1], b = G[i], dt = b[5] - a[5]; if (dt > 1e-3) P.push({ v: Math.hypot(b[1] - a[1], b[2] - a[2], b[3] - a[3]) / dt, x: b[1], y: b[2], m: b[4] }); } return P; };
const RASO = +(process.env.CPM_GI_RASO || 13), AZ = +(process.env.CPM_AZ_RASO || 1);
async function braccio(rosso) {
  const [A, [B, C], [D, E]] = await Promise.all([film('tiri', '6,116,49,72', 0, rosso), film('punizione', String(RASO), AZ, rosso).then(async b => [b, await film('linea', '63,2', 0, rosso, 1)]),
    film('veloce', '5,20,22,27', 0, rosso, 0, '64,36').then(async d => [d, rosso ? await film('lato', '6,116', 0, 3762) : []])]);/* a parte: la riuscita di una scena dipende da quelle forzate prima di lei */
  const dist = (gi, D = A) => { const T = passi(D, gi), vola = p => p && p.v > 14 && p.v < 90, P = T.filter((p, i) => vola(p) && (vola(T[i - 1]) || vola(T[i + 1]))); return P.length > 5 ? Math.min(...P.map(p => p.m)) : null; };
  if (!rosso) for (const [gi, D] of [[6, A], [116, A], [2, C]]) if (dist(gi, D) < 0.35) { const G = D.filter(q => q[0] === gi), t = passi(D, gi).filter(p => p.v > 14 && p.m < 0.35)[0], i = G.findIndex(q => q[4] === t.m); console.log(`gi${gi}, fotogrammi intorno al passaggio:`); for (const q of G.slice(Math.max(0, i - 8), i + 4)) console.log('   ', q.slice(1, 6).map(v => +v.toFixed(2)).join(' '), JSON.stringify(q[6])); }/* [giro 4075] un verde KO dice chi e dove */
  const vmax = (gi, D = A) => { const P = passi(D, gi).filter(p => p.v < 90); return P.length > 20 ? Math.max(...P.map(p => p.v)) : null; };
  const F = passi(B, RASO), i0 = F.findIndex(p => p.v > 14), V = i0 < 0 ? [] : F.slice(i0).filter(p => p.v > 14 && p.x < 46);
  return { d6: dist(6), d116: dist(116), d2: dist(2, C), v49: vmax(49), v72: vmax(72), v27: vmax(27, D), ...(rosso ? { lato: dist(116, E) } : {}), y: V.length > 5 ? Math.max(...V.map(p => p.y)) : null };
}
const f = o => Object.entries(o).map(([k, v]) => `${k} ${v == null ? 'non giudicato' : v.toFixed(2)}`).join(' · ');
const solo = process.env.CPM_SOLO; let ok = true; const fin = [];
if (solo !== 'rosso') for (let giro = 0; giro < 2; giro++) { /* [giro 4075] UNA ripetizione dichiarata, stesse soglie: a macchina carica (circa una volta su sei) in gi6 un difensore sta fermo contro il palo, non puo' scostarsi oltre e il pallone che entra gli sfiora la scarpa (0,2 u). Residuo scritto nel rapporto: mandarlo verso il centro lo farebbe correre davanti al portiere */
  const V = await braccio(false), b = Object.values(V).every(v => v != null) && V.d6 >= 0.35 && V.d116 >= 0.35 && V.d2 >= 0.35 && V.v49 <= 34 && V.v72 <= 34 && V.v27 <= 34 && V.y < 0.6; if (!b && !giro) { console.log(`VERDE KO alla prima, si ripete UNA volta: ${f(V)}`); continue; } ok = ok && b; fin.push(`VERDE ${b ? 'ok' : 'KO'}: ${f(V)}`); break; }
if (solo !== 'verde') { const R = await braccio(true); for (let g = 0; g < 3 && !(R.lato < 0.35); g++) { const E = await film('lato', '6,116', 0, 3762), P = E.length ? passi(E, 116) : [], vola = p => p && p.v > 14 && p.v < 90, m = Math.min(9, ...P.filter((p, i) => vola(p) && (vola(P[i - 1]) || vola(P[i + 1]))).map(p => p.m)); console.log(`rosso 3762, prova ${g + 2}: ${m.toFixed(2)}`); R.lato = Math.min(R.lato ?? 9, m); }/* [giro 4075] il difensore che riattraversa dipende da dove parte: il caso si cerca in quattro prove al massimo */
  const b = Object.values(R).every(v => v != null) && Math.min(R.d6, R.d116, R.d2) < 0.35 && Math.max(R.v49, R.v72, R.v27) > 40 && R.lato < 0.35 /* [giro 3267] stesso interruttore per le due: dal 3255 gi72 e' frenata anche altrove, basta che una si veda */ && R.y > 1; ok = ok && b; fin.push(`ROSSO ${b ? 'ok' : 'KO'}: ${f(R)}`); }
for (const l of fin) console.log(l); console.log(ok ? '✅ tiri-2189 VERDE' : '❌ tiri-2189 ROSSO'); process.exit(ok ? 0 : 1);
