#!/usr/bin/env node
/* [giro 631 — PO-793] GUARDIANO «LA SCIVOLATA DEL FALLO VA SULLE GAMBE DELL'EROE, E L'EROE CADE AL TOCCO». Decisione PO 5/12 (questionario,
   scelta A): sul fallo di gi150 la scivolata si misura sulle GAMBE dell'eroe, non sul pallone. Rosso __CPM_NO_G631 (src/12: punto di contatto
   del blocco 598 = caviglia dell'eroe sul fallo, passo 15 u/s, scivolata viva fino al tocco; orologio della caduta 7.999.8 fermo finche' la
   scivolata del fallo e' in viaggio).
   Misura (sonda misura-631): scena 150 RIUSCITA (win_freekick), corpi GLB accesi, teatro acceso, una pagina nuova per ognuna delle quattro
   clip della scivolata (imposta con __CPM_VAR23_FORZA). Per la scivolata del fallo: distanza fra le ossa del piede del difensore e le gambe
   dell'eroe (segmenti anca-ginocchio-caviglia-punta) nel fotogramma in cui l'eroe COMINCIA A CADERE, e la minima su tutta la scivolata.
     La distanza «alla caduta» la scrive il GIOCO nel fotogramma in cui l'orologio della caduta parte (__CPM_G631, voce caduta): la MINIMA
     degli ultimi 0,15 s di scena (il tocco sta nel fotogramma prima della caduta; a pochi fotogrammi al secondo fra i due il piede scorre
     fino a ~1 u). Misurata dalla sonda, fra due campioni l'eroe fa 0,2-1,4 u sotto carico (primo giro della catena: 1,44 u su una clip col
     tocco registrato): per questo non si giudica sulla sonda.
     VERDE: su tutte e 4 le clip tocco registrato e, alla caduta, piede-gambe <= 0,5 u; minima della scivolata <= 0,3 u su almeno 3 clip
       (l'osso del piede sta dentro la scarpa e quello della gamba al centro dello stinco: sotto ~0,3 u e' contatto).
     ROSSO: alla caduta piede-gambe >= 2,0 u, o nessuna scivolata del fallo ancora partita, su almeno 3 clip (prima del giro: 4,5-6,0 u, l'eroe cadeva all'esito col difensore lontano).
     Meno di 4 scivolate del fallo misurate: NON GIUDICATO = rosso.
   [giro 672 — PO-866] attese in SECONDI DI SCENA come piede-598 (giro 663): sul banco il gioco gira a 4-7 fps, la scena rallenta sotto carico
   e le attese di parete tagliavano l'esito. Una scena che non raggiunge i suoi secondi di scena e' NON GIUDICATA. Soglie invariate. CPM_NO_G672=1 = attese di parete.
   [giro 3943] A PASSO FISSO (film-1700, scena 150 riuscita, una pagina per clip, CPM_CASO=1). A orologio, a 5 fotogrammi al secondo la scivolata durava tre o quattro fotogrammi: il tocco si perdeva su
   3 clip su 4 (piede-gambe 0,33-2,26 u alla caduta) mentre a 30 fotogrammi il difensore colpisce le gambe ed e' giusto (rivisto nelle foto). Alla caduta stesse soglie; la minima della scivolata si legge dallo stesso testimone del gioco.
   Meno di otto minuti, ora ~3.
   Uso: node fallo-631.mjs · CPM_SOLO=verde|rosso */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const SOLO = process.env.CPM_SOLO || '', CLIP = ['slide-tackle', 'mx-soccer-tackle', 'mx-soccer-tackle-2', 'mx-soccer-tackle-3'];
const film = (rosso, clip) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fa631-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { CPM_CASO: '1', ...process.env, CPM_OUT: d, CPM_INIT: `window.__CPM_G631=[];window.__CPM_VAR23_FORZA={tackle:'${clip}',slideTackle:'${clip}'};`, CPM_GI: '150', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G631', CPM_FLAGS: rosso ? '__CPM_NO_G631' : '' } });
  p.on('exit', () => { let A = null; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); if (!A) return ok(null);
    const cad = A.filter(x => x.caduta), viva = cad.filter(x => x.pg != null).pop() || null; ok({ clip: viva && viva.clip, pg: viva ? viva.pg : null, tocco: A.some(x => x.t != null), cadute: cad.length }); }); });
let esito = 0;
for (const nome of ['verde', 'rosso']) { if (SOLO && SOLO !== nome) continue; const rosso = nome === 'rosso', R = [];
  for (let i = 0; i < CLIP.length; i += 2) R.push(...await Promise.all(CLIP.slice(i, i + 2).map(c => film(rosso, c))));
  R.forEach((x, i) => console.log(`[${nome}] ${CLIP[i].padEnd(19)} ${x ? `suonata ${x.clip || 'nessuna'} · alla caduta piede-gambe ${x.pg == null ? 'nessuna scivolata ancora' : x.pg + ' u'} · tocco ${x.tocco ? 'si' : 'no'}` : 'scena non giocata'}`));
  const male = []; if (R.some(x => !x || !x.cadute)) male.push('non giudicato: una scena senza caduta');
  else if (!rosso) { R.forEach((x, i) => { if (!x.tocco) male.push(CLIP[i] + ': nessun tocco'); if (!(x.pg != null && x.pg <= 0.5)) male.push(`${CLIP[i]}: alla caduta ${x.pg} u`); if (x.clip !== CLIP[i]) male.push(`${CLIP[i]}: ha suonato ${x.clip}`); }); if (R.filter(x => x.pg != null && x.pg <= 0.3).length < 3) male.push('entro 0,3 u su meno di 3 clip'); }
  else if (R.filter(x => x.pg == null || x.pg >= 2).length < 3) male.push('il rosso non si vede');
  if (male.length) esito = 1; console.log((male.length ? '✗ ' : '✓ ') + nome + (male.length ? ': ' + male.join(' · ') : '')); }
console.log(esito ? '❌ fallo-631 ROSSO' : '✅ fallo-631 VERDE'); process.exit(esito);
