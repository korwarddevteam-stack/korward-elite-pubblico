#!/usr/bin/env node
/* [giro 972 — PO-849] GUARDIANO «LA SCIVOLATA DELLA CADUTA E' SEMPRE UGUALE». Dopo il fallo subito l'eroe cade sul posto (giro 654) con una
   scivolata breve. Prima la scivolata era velocita' × 0,12 s con la velocita' presa da UN fotogramma: fra corse 2,2-9 u/s, scivolata
   0,27-0,60 u. Ora e' lunga sempre 0,45 u, nella direzione del moto degli ultimi 0,25 s di scena (src/12, rosso __CPM_NO_G972).
   Misura: come caduta-654 (scena 150 riuscita, corpi accesi, una pagina nuova per ognuna delle quattro clip della scivolata). Il GIOCO
   scrive lo spostamento della radice dell'eroe fino a fine «a terra» (__CPM_G654) e da dove prende la direzione (__CPM_G972: moto/sguardo,
   angolo con l'ultimo passo del fotogramma).
     VERDE: 4 cadute su 4 con l'orologio oltre 1,0 s, ogni scivolata fra 0,40 e 0,50 u, differenza fra la piu' lunga e la piu' corta
            <= 0,05 u, direzione presa dal moto in almeno 3 su 4 e mai oltre 60 gradi dall'ultimo passo.
     ROSSO: differenza fra la piu' lunga e la piu' corta >= 0,15 u (giro 654: 0,20-0,60) oppure velocita' d'avvio che varia di >= 2 u/s
            fra le clip (la causa: la scivolata dipende da quella velocita', col tetto 0,6 u molte corse finiscono uguali per caso).
     Meno di 4 cadute misurate: NON GIUDICATO = rosso.
   Uso: node caduta-972.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { scene598 } from './misura-598.mjs';
import { CLIP631 } from './misura-631.mjs';
const SOLO = process.env.CPM_SOLO || '';
const f = (x, n = 2) => x == null ? '—' : (+x).toFixed(n);
async function cadute(b, port, flags) {
  const out = []; const errori = []; let glb = true;
  for (const c of CLIP631) {
    const R = await scene598(b, port, { flags, scene: [150], esiti: ['success'], nome: 'Caduta972', forza: { tackle: c }, attesa: 20000, valori: { __CPM_G972: {} }, leggi: ['__CPM_G972'] });
    glb = glb && R.glb; errori.push(...R.errori);
    const C = (R.g654 || []).filter(x => x.k != null); const u = C.length ? C[C.length - 1] : null; const g = (R.extra && R.extra.__CPM_G972) || {};
    out.push({ clip: c, n: C.length, d: u ? u.d : null, v: u ? u.v : null, c: u ? u.c : null, src: g.src || null, ang: g.ang == null ? null : g.ang });
  }
  return { righe: out, errori, glb };
}
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let esito = 0; const righe = [];
for (const nome of ['verde', 'rosso']) { if (SOLO && SOLO !== nome) continue; const rosso = nome === 'rosso'; const motivi = [];
  const R = await cadute(b, port, rosso ? '__CPM_NO_G972' : '');
  for (const x of R.righe) console.log(`[${nome}] ${x.clip.padEnd(19)} cadute ${x.n} · velocita' d'avvio ${f(x.v)} u/s · scivolata ${f(x.d)} u · direzione da ${x.src || '—'} (${f(x.ang, 1)}° dall'ultimo passo) · orologio fino a ${f(x.c)} s`);
  const mis = R.righe.filter(x => x.n >= 1 && x.c != null && x.c >= 1.0 && x.d != null);
  if (!R.glb) motivi.push('corpi GLB non accesi: non giudicato');
  if (R.errori.length) motivi.push('errori di pagina: ' + R.errori[0]);
  if (mis.length < CLIP631.length) motivi.push(`non giudicato: ${mis.length} cadute misurate oltre 1,0 s (servono ${CLIP631.length})`);
  else { const ds = mis.map(x => x.d), sp = Math.max(...ds) - Math.min(...ds);
    console.log(`[${nome}] scivolate ${ds.map(x => f(x)).join(' · ')} u · differenza ${f(sp)} u`);
    if (!rosso) {
      const fuori = mis.filter(x => x.d < 0.40 || x.d > 0.50); if (fuori.length) motivi.push(`scivolata fuori da 0,40-0,50 u: ${fuori.map(x => x.clip + ' ' + f(x.d)).join(', ')}`);
      if (sp > 0.05) motivi.push(`scivolate diverse fra le corse: differenza ${f(sp)} u (tetto 0,05)`);
      const moto = mis.filter(x => x.src === 'moto').length; if (moto < 3) motivi.push(`direzione dal moto solo in ${moto}/4`);
      const storte = mis.filter(x => x.ang != null && x.ang > 60); if (storte.length) motivi.push(`scivolata storta rispetto alla corsa: ${storte.map(x => x.clip + ' ' + f(x.ang, 0) + '°').join(', ')}`);
    } else { const vs = mis.map(x => x.v).filter(x => x != null), spv = vs.length ? Math.max(...vs) - Math.min(...vs) : 0;
      console.log(`[${nome}] velocita' d'avvio ${vs.map(x => f(x)).join(' · ')} u/s · differenza ${f(spv)} u/s`);
      const fuoriR = mis.filter(x => x.d < 0.40 || x.d > 0.50).length;/* [giro 3031] l'eroe oggi arriva alla caduta sempre di corsa: la regola vecchia tocca sempre il tetto (0,60 u su 4) e la differenza fra le clip e' zero. Il difetto e' lo stesso: scivolata fuori dalla fascia 0,40-0,50 che il verde pretende */
      if (sp < 0.15 && spv < 2.0 && fuoriR < 3) motivi.push(`il rosso non riproduce: differenza ${f(sp)} u e ${f(spv)} u/s (attese >= 0,15 u oppure >= 2 u/s), fuori fascia ${fuoriR} su ${mis.length} (almeno 3)`); } }
  righe.push(motivi.length ? `✗ braccio ${nome}: ${motivi.join(' · ')}` : `✓ braccio ${nome}: ${rosso ? 'senza la riparazione la scivolata cambia da corsa a corsa' : 'la scivolata della caduta e\' sempre uguale'}`);
  if (motivi.length) esito = 1; }
console.log('\n' + righe.join('\n')); console.log(esito ? '\n❌ caduta-972 ROSSO' : '\n✅ caduta-972 VERDE (verde + rosso)');
await Promise.race([b.close(), new Promise(r => setTimeout(r, 5000))]); srv.close(); setTimeout(() => process.exit(esito), 200);
