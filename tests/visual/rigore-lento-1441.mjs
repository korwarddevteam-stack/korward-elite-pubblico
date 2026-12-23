#!/usr/bin/env node
/* [giro 1441 PO-1668 — rosso __CPM_NO_G1441] GUARDIANO «IL RIGORE DEL COMPAGNO SI VEDE ANCHE SU UN TELEFONO LENTO».
   rigorista-249 era rosso sul treno grande (Chrome 161): nella scena di sola visione del rigore del compagno (s12, seme 12, SPENCER al
   9') il 3D non disegnava mai il pallone arrivato e l'esito restava in pagina un istante. Causa: esito e chiusura erano timer da parete
   (2,3 e 4,2 s) e il 3D della visione, che nasce in quel momento, su un telefono lento arriva al calcio a scena chiusa. Ora la scena
   aspetta il 3D (src/15 effetto di vis204, src/12 cineBusy.vis1441).
   Strumento: sonda-rigore-139 (partita vera, produzione, K=1, senza premio, CPM_NO416) con la CPU rallentata (CPM_CPU_LENTO, default 4).
   VERDE: il rigore del compagno ha l'esito scritto in pagina uguale al motore, in gioco fluido, e almeno un fotogramma 3D del calcio col
     pallone arrivato (testimone __CPM_VIS204_3D, f >= 1) col compagno battitore; partita finita senza errori.
   ROSSO (CPM_NO1441 = timer da parete): l'esito non si legge in pagina oppure nessun fotogramma col pallone arrivato.
   Senza rigore del compagno = NON GIUDICATO = rosso. I due bracci girano insieme (~4-5 minuti). Verde e rosso stampati per ultimi. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const OUT = process.env.CPM_TMP || '/tmp', LENTO = process.env.CPM_CPU_LENTO || '4';
const ESITO_TXT = { goal: 'GOOOL!', saved: 'PARATO!', blocked: 'PARATO!', wide: 'FUORI!', post: 'PALO!' };
const gioca = (nome, env) => new Promise((fine) => { const f = `${OUT}/rigore-lento-1441-${nome}.json`; try { fs.unlinkSync(f); } catch (e) {}
  const p = spawn('node', ['sonda-rigore-139.mjs'], { env: { ...process.env, CPM_CPU_LENTO: LENTO, CPM_NOMI: 'r187d-11', CPM_SEMI: '12', CPM_K: '1', CPM_PROD: '1', CPM_SENZA_PREMIO: '1', CPM_NO416: '1', CPM_OUT: f, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
  p.stdout.on('data', () => {}); p.stderr.on('data', () => {});
  p.on('close', () => { let J = null; try { J = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) {} fine(J && J.res && J.res[0]); }); });
const leggi = (x) => { if (!x || !(x.fine === 'ended' || x.fine === 'ceremony')) return null;
  const comp = (x.rig249 || []).map(c => { const dom = (x.visDom || []).filter(q => q.min >= c.min - 1 && q.min <= c.min + 1);
    return { ...c, esitoDom: (dom.find(q => q.esito) || {}).esito || null, fasi: [...new Set(dom.map(q => q.ph))] }; });
  const v3 = (x.vis3d || []).filter(q => q.f >= 1); return { comp, arr: v3.length, k3: [...new Set(v3.map(q => q.kicker))], errs: x.errs }; };
const [xv, xr] = await Promise.all([gioca('verde', {}), gioca('rosso', { CPM_NO1441: '1' })]);
const V = leggi(xv), R = leggi(xr);
const desc = (S) => S ? `rigori del compagno ${S.comp.map(q => `${q.min}' ${q.nome} ${q.esito} -> «${q.esitoDom}» fasi ${q.fasi.join('/')}`).join(' | ') || '0'} · fotogrammi col pallone arrivato ${S.arr} (battitore ${S.k3.join('/') || '—'})` : 'NON GIUDICATO (partita non finita)';
const okV = !!V && V.errs === 0 && V.comp.length >= 1 && V.comp.every(q => q.esitoDom === ESITO_TXT[q.esito] && q.fasi.length === 1 && q.fasi[0] === 'playing') && V.arr >= 1 && V.k3.length === 1 && V.k3[0] === 'compagno';
const okR = !!R && R.comp.length >= 1 && (R.comp.some(q => q.esitoDom !== ESITO_TXT[q.esito]) || R.arr === 0);
console.log(`${okR ? '✓' : '✗'} rosso __CPM_NO_G1441 (CPU x${LENTO}): ${desc(R)}`);
console.log(`${okV ? '✓' : '✗'} verde (CPU x${LENTO}): ${desc(V)}`);
console.log(okV && okR ? '✅ rigore-lento-1441 verde (e il rosso si vede)' : '❌ rigore-lento-1441 rosso');
process.exit(okV && okR ? 0 : 1);
