#!/usr/bin/env node
/* [giro 3279 · PO-3506] LA TELA 3D CHE CAMBIA FORMATO NON SI VEDE NERA. Entrando nel primo highlight dal campo 2D la fascia della telecronaca se ne
   va e la tela 3D cresce (al telefono 384x758: 617 -> 656 px di altezza). Ridimensionare una tela WebGL la svuota: fra il setSize e il disegno dopo
   il telefono componeva una tela nera (misurato x8: un fotogramma nero di 0,18-0,21 s, il buio residuo del verde di nero-3219). Dal giro 3279 il
   nuovo formato si applica nel ciclo, subito prima del disegno (src/12, _applica3279).
   Quattro partite dal provino insieme col processore x8 (le gioca nero-3219.mjs --una, che filma lo schermo e segna formato della tela e
   fotogrammi): verde (due pagine) nessun fotogramma nero da 0,3 s prima a 1 s dopo l'ingresso; rosso (due pagine con __CPM_NO_G3279) almeno uno.
   Una pagina in cui la tela non cambia formato non e' giudicata; se nessuna pagina verde o nessuna rossa e' giudicata, il guardiano e' rosso. ~6 min. */
import { spawn } from 'node:child_process';
const uno = rosso => new Promise(res => { const c = spawn(process.execPath, [new URL('./nero-3219.mjs', import.meta.url).pathname, '--una'], { env: { ...process.env, CPM_CPU: process.env.CPM_CPU || '8', CPM_TO: '300000', CPM_FLAGS: rosso ? '{"__CPM_NO_G3279":1}' : '{}' } });
  let o = ''; c.stdout.on('data', d => o += d); c.stderr.on('data', d => o += d); const t = setTimeout(() => c.kill('SIGKILL'), 480000);
  c.on('close', () => { clearTimeout(t); const g = k => { const m = o.match(k === 'RIGA' ? /^RIGA (\{.*\}) (verde|rosso)/m : new RegExp('^' + k + ' (.*)$', 'm')); try { return m ? JSON.parse(m[1]) : null; } catch (e) { return null; } };
    res({ rosso, tl: g('TL'), dom: g('DOM'), t: g('T3279'), riga: g('RIGA'), coda: o.slice(-200) }); }); });
const R = await Promise.all([uno(0), uno(1), uno(0), uno(1)]);
let esito = 0; const giud = { v: [], r: [] };
for (const r of R) { const nome = r.rosso ? 'rosso' : 'verde';
  if (!r.tl || !r.dom) { console.log(`${nome}: non giudicata (la scena 3D non e' entrata) ${r.coda.replace(/\s+/g, ' ')}`); continue; }
  const formati = [...new Set(r.dom.map(x => x[2]))], neri = r.tl.filter(([t, v]) => t > -0.3 && t < 1 && v > 0.9);
  /* il buco si misura nella pagina (testimone __CPM_T3279: ms fra un setSize fuori dal disegno e il disegno dopo, cioe' tela vuota sullo schermo):
     il filmato coglie il fotogramma nero solo se uno dei suoi scatti cade li' dentro, e a x8 una volta su due non ci cade */
  const buchi = (r.t || []).filter(([t]) => t > -1 && t < 1.5), ms = buchi.reduce((a, x) => a + x[1], 0);
  console.log(`${nome}: tela ${formati.join(' -> ')} · tela vuota all'ingresso ${ms} ms (${buchi.length} volte) · fotogrammi neri filmati ${neri.length ? neri.map(x => x[0] + ' s').join(', ') : 'nessuno'} · attesa ${r.riga && r.riga.P && r.riga.P.attesa} ms`);
  if (formati.length < 2) { console.log(`${nome}: non giudicata (la tela non ha cambiato formato)`); continue; }
  (r.rosso ? giud.r : giud.v).push(ms + (neri.length ? 1 : 0)); }
if (!giud.v.length || !giud.r.length) { console.log('❌ NON GIUDICATO: manca un braccio con la tela che cambia formato'); esito = 1; }
else {
  if (giud.v.some(n => n > 0)) { console.log('❌ VERDE fallito: la tela si vede nera quando cambia formato'); esito = 1; } else console.log('✅ VERDE: la tela cambia formato senza fotogrammi neri');
  if (!giud.r.some(n => n > 0)) { console.log('❌ ROSSO: senza il giro la tela non torna nera'); esito = 1; } else console.log('✅ ROSSO: senza il giro la tela si vede nera');
}
console.log(esito ? '❌ FAIL tela-3279' : '✅ PASS tela-3279'); process.exit(esito);
