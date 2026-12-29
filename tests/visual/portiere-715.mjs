#!/usr/bin/env node
/* GUARDIANO giro 715 (PO-942, voce nata dal giro 702): sull'incornata del compagno da cross che finisce in gol il portiere avversario
   restava fermo per tutto il volo del cross e al contatto era ancora in piedi (clip del tuffo a 0,36 s, stacco della clip a 0,8 s).
   Scene di cross forzate a gol (sonda misura-715.mjs: corpi GLB accesi, teatro armato). Per ogni scena col contatto:
     A) tuffo VISIBILE al contatto: clip >= 0,8 s (in volo) e corpo disteso, testa meno di 0,45 u sopra il bacino (in piedi 0,6), la stessa soglia di tuffo-2405;
        [giro 2405] prima si guardava la quota del bacino (< 0,85): sbagliata, in volo sale a 1,15 (clip a 0,96 s), foto del contatto col corpo orizzontale;
     B) PIAZZAMENTO: se all'inizio del volo il portiere era ad almeno 3 u (di lato) da dove arriva l'incornata e il suo posto dentro i pali
        (0,36 x z dell'incornata, fra -2,5 e 2,5: [giro 2405], prima 0,55) e' ad almeno 1 u, all'incornata gli manca meno di 1 u;
        [giro 3369] o ci si e' mosso verso, in media ad almeno 2 u/s per tutto il volo: col cross da 0,64 s dal primo al secondo palo (4 u) non ci si arriva;
        [giro 3654] col volo sotto 0,7 s vale quanto puo' fare un uomo che parte da fermo (circa 5,6 m/s2: 1,15 u in 0,64 s): sul runner lento gi165:1 finisce sul secondo palo
        e il portiere ne faceva 1,19 contro 1,28 chiesti; senza la regola resta a 0;
        (prima: guadagno di almeno 1 u, che dipendeva da dove il portiere si trovava alla partenza);
     A2) [giro 3564] non ancora a terra (clip <= 1,3 s, la clip e' in volo fino a 1,25) e tuffo dalla parte in cui passa il pallone;
     C) il pallone non gli passa attraverso (giro 702): almeno 0,5 u dal bacino visibile.
   VERDE: almeno 3 scene giudicate, nessun difetto. ROSSO (__CPM_NO_G715): almeno 3 scene giudicate e almeno un difetto A o B.
   RIPETIZIONE DICHIARATA [giro 3369]: la scena forzata sceglie da se' il punto del cross; una scena del verde col difetto si rifa' UNA volta, due difetti su due = rosso.
   Meno di 3 scene giudicate = NON GIUDICATO = rosso.   CPM_CHROME=… node portiere-715.mjs */
import { spawn } from 'node:child_process';
const SCENE0 = process.env.CPM_SCENE || '63:2,72:2,46:0,165:1,173:2';
async function corsa(flag, SCENE = SCENE0) {
  const r = await new Promise(ok => { const p = spawn(process.execPath, ['misura-715.mjs', SCENE], { cwd: new URL('.', import.meta.url).pathname, env: { ...process.env, CPM_FLAG: flag } }); let stdout = '', stderr = ''; p.stdout.on('data', d => stdout += d); p.stderr.on('data', d => stderr += d); p.on('close', () => ok({ stdout, stderr })); });
  const riga = (r.stdout || '').split('\n').find(l => l.startsWith('JSON715 '));
  if (!riga) { console.log((r.stdout || '').slice(-1500), (r.stderr || '').slice(-1500)); return null; }
  const Q = JSON.parse(riga.slice(8)).filter(o => !o.nc && o.opp === 'gk_dive'); if (Q.length < 3 && SCENE === SCENE0) console.log((r.stdout || '').split('\n').filter(l => /^gi/.test(l)).map(l => '    sonda: ' + l.slice(0, 220)).join('\n'));/* perche' una scena non e' giudicata */
  return Q;
}
const posto0 = o => Math.max(-2.5, Math.min(2.5, 0.36 * o.bzTesta));
const difetti = o => { const d = []; if (!(o.ct >= 0.8 && o.hy - o.vy < 0.45)) d.push(`in piedi al contatto (clip ${o.ct} s, bacino a ${o.vy}, testa a ${o.hy})`); if (o.ct > 1.3) d.push(`gia' a terra al passaggio (clip ${o.ct} s)`); if (o.bz != null && Math.abs(o.bz - o.pzTesta) >= 0.6 && Math.sign(o.bz - o.pzTesta) * (o.pzc - o.pzTesta) < -0.3) d.push(`si tuffa dalla parte opposta (da z ${o.pzTesta} a ${o.pzc}, pallone a z ${o.bz})`); const volo = +((String((o.G && o.G[0] && o.G[0][0]) || '').match(/@([\d.]+)/) || [])[1] || 0) || 9, strada = Math.sign(posto0(o) - o.pzCross) * (o.pzTesta - o.pzCross); const posto = Math.max(-2.5, Math.min(2.5, 0.36 * o.bzTesta)), manca = +Math.abs(posto - o.pzTesta).toFixed(2); if (o.gap0 >= 3 && Math.abs(posto - o.pzCross) >= 1 && !(manca < 1) && !(strada >= Math.min(2 * volo, 2.8 * volo * volo))) d.push(`fermo nel volo (lontano ${o.gap0} u, dal suo posto a z ${posto.toFixed(1)} gli mancano ${manca} u)`); if (o.vis != null && o.vis < 0.5) d.push(`pallone attraverso il corpo (${o.vis} u)`); return d; };
function braccio(nome, S) {
  console.log(`portiere-715 · braccio ${nome}`); if (!S) return null; let k = 0;
  for (const o of S) { const d = difetti(o); if (d.length) k++; console.log(`    ${d.length ? '✗' : '✓'} gi${o.gi}:${o.ai} · clip ${o.ct} s · bacino ${o.vy} · portiere da z ${o.pzCross} a ${o.pzTesta} (incornata a z ${o.bzTesta}, guadagno ${o.guadagno} u, raggiungibile ${o.ragg} u) · pallone a ${o.vis} u${d.length ? ' → ' + d.join(' · ') : ''}`); }
  return { n: S.length, k };
}
const sv = await corsa(''), sr = await corsa('__CPM_NO_G715');/* [giro 3430] un braccio alla volta: due pagine insieme sul runner non finivano una scena */
{ const male = (sv || []).filter(o => difetti(o).length); if (male.length) { male.forEach(o => console.log(`  prima prova gi${o.gi}:${o.ai}: ${difetti(o).join(' · ')}`)); for (const n of (await corsa('', male.map(o => `${o.gi}:${o.ai}`).join(','))) || []) { const j = sv.findIndex(o => o.gi === n.gi && o.ai === n.ai); if (j >= 0) sv[j] = n; } } }
const V = braccio('VERDE', sv), R = braccio('ROSSO (__CPM_NO_G715)', sr);
const okV = V && V.n >= 3 && V.k === 0, okR = R && R.n >= 3 && R.k >= 1;
console.log(`VERDE: ${V ? `${V.k} difetti su ${V.n} scene` : 'sonda senza esito'}${V && V.n < 3 ? ' — NON GIUDICATO' : ''}`);
console.log(`ROSSO: ${R ? `${R.k} difetti su ${R.n} scene (atteso almeno 1)` : 'sonda senza esito'}`);
if (okV && okR) { console.log('\n✅ portiere-715 VERDE (verde col verde, rosso col rosso): sull\'incornata da cross il portiere si piazza nel volo ed e\' in tuffo al contatto.'); process.exit(0); }
console.log('\n❌ portiere-715 ROSSO'); process.exit(1);
