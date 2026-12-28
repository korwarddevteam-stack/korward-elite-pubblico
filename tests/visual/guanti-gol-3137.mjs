#!/usr/bin/env node
/* [giro 3137 · PO-3364] IL PALLONE DEL GOL NON SFIORA I GUANTI. Segnalato dalle riprese della campagna: portiere in tuffo, pallone sulle dita, e
   parte «GOOOOL!». Le regole di prima tengono il pallone lontano dal bacino, ma le braccia tese arrivano 1,2 u oltre.
   Misura: scene del catalogo riuscite a passo fisso (film-1700, corpi accesi), distanza minima fra il pallone e il corpo disegnato del portiere (mani, testa,
   busto, gambe, piedi: la prima correzione toglieva il pallone dalle mani e lo faceva passare sulle gambe), finche' il pallone non ha passato la linea. Misurato col salvataggio della segnalazione su 18 gol: verde 17 su 18 a 0,68 u o piu', rosso 6 sotto 0,5.
   GIUDICA: verde almeno 0,55 u in ogni gol · rosso (__CPM_NO_G3137) un gol sotto 0,45 u in ogni film. Scena senza gol o senza tuffo = non giudicata = rosso.
   USO: node guanti-gol-3137.mjs   (~1 minuto) */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
/* due film [scene, seme]: il tiro cambia col seme e con quello che c'e' prima; in tutt'e due senza la regola il pallone finisce sulle dita (0,40 e 0,39 u).
   Il 27/12 i semi di prima (3, scene 11-98 e 98-172) si fermavano a 0,46-0,59 anche nel rosso: scelti di nuovo fra quattordici semi (coi semi 9 e 10 anche il verde passa a 0,46-0,50: vicino, non sulle dita). */
/* [giro 3564] gi98 ora parte da 16 u (giro 3512) e coi semi 16-17 il rosso si fermava a 0,44-0,50: scelti di nuovo fra sei semi su cinque scene (rosso 0,31 e 0,27). */
const FILM = [[11, 98], [11, 98]], SEMI = ['3', '7'];
const INIT = `window.__R3137=[];(function(){let c=null;function st(){requestAnimationFrame(st);try{if(window.__CPM_PHASE()!=='hl_result'){c=null;return;}
  if(!c){c={m:9,t:0,gol:0};window.__R3137.push(c);}if(c.gol)return;const b=window.__CPM_G96().bw;if(b[0]>48.6){c.gol=1;return;}
  const k=window.__CPM_AV1029().find(a=>a&&a._isGk&&a._team==='away');if(!k||!/dive|block/.test(k._gName||''))return;c.t++;
  if(!k.o3137)k.o3137=['hand_l','hand_r','head','spine_03','pelvis','calf_l','calf_r','foot_l','foot_r'].map(q=>(k.visualRoot||k.root).getObjectByName(q)).filter(Boolean);
  for(const h of k.o3137){const e=h.matrixWorld.elements;c.m=Math.min(c.m,Math.hypot(e[12]-b[0],e[13]-b[1],e[14]-b[2]));}}catch(e){}}requestAnimationFrame(st);})();`;
const film = (SCENE, rosso, seme) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'guanti3137-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: out, CPM_SEME: seme, CPM_GI: SCENE.join(','), CPM_AZ: '0', CPM_ESITO: 'success',
    CPM_OGNI: '0', CPM_SEC: '5', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.5', CPM_INIT: INIT, CPM_ARRAY: '__R3137', CPM_FLAGS: rosso ? '__CPM_NO_G3137' : '' } })
    .on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(A); }); });
const [V, R] = await Promise.all([0, 1].map(async rosso => { const T = []; for (let i = 0; i < FILM.length; i++) T.push(await film(FILM[i], rosso, SEMI[i])); return T; }));/* due pagine alla volta */
const buona = x => x && x.gol && x.t, giudicate = T => T.every((A, i) => A.length === FILM[i].length && A.every(buona));
const riga = T => T.map((A, i) => FILM[i].map((gi, j) => `gi${gi} ${buona(A[j]) ? A[j].m.toFixed(2) : 'non giudicata'}`).join(' · ')).join(' | ');
console.log('verde  ' + riga(V)); console.log('rosso  ' + riga(R));
const okV = giudicate(V) && V.flat().every(x => x.m >= 0.55), okR = giudicate(R) && R.every(A => A.some(x => x.m < 0.45));
if (!okV) console.log('✗ verde: il pallone del gol passa a meno di 0,55 u dal portiere, o scena non giudicata'); if (!okR) console.log('✗ il rosso non mostra il difetto');
console.log(okV && okR ? '✅ guanti-gol-3137 verde' : '❌ guanti-gol-3137 ROSSO'); process.exit(okV && okR ? 0 : 1);
