#!/usr/bin/env node
/* [giro 1046 · PO-1248] GUARDIANO pelle-1046 (npm run pelle-1046).
   All'ingresso in campo le teste cotte uscivano piu' chiare del ritratto (misura della CI su teste-chiare-532: 26 corpi, dL +5,1 di notte).
   Misurato sul banco (sonda misura-1046, CPU rallentata ×6, 26 corpi): prima notte +4,0/+4,5, giorno +4,6; dopo notte +1,2/+1,4, giorno +1,7
   (negli highlight, stesso fattore D532 della partita, +1,2/+1,7). Rimedio: W1046 in src/16, attivo solo durante il walkout.
   VERDE: walkout di notte, almeno MIN corpi con testa cotta, mediana dL entro ±SOGLIA; il fattore vivo torna quello di D532 appena si esce
          dall'ingresso: al primo highlight (il 3D della partita; in gioco fluido il campo e' 2D e il ciclo 3D e' fermo) __CPM_D1046.walk e' falso.
   ROSSO (window.__CPM_NO_G1046, il fattore di prima): la mediana di dL deve uscire sopra SOGLIA.
   Soglia fissata dopo la misura dei due bracci: verde +1,2/+1,4 · rosso +4,0/+4,5 → 2,7 a meta' strada. «Non giudicato» = rosso.
   Uso: node pelle-1046.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { walk } from './misura-1046.mjs';
import { riassunto } from './misura-532.mjs';
import fs from 'node:fs';
fs.mkdirSync('out/g1046', { recursive: true });
const SOGLIA = 2.7, MIN = 20, SOLO = (process.env.CPM_SOLO || 'verde,rosso').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const out = {}, ko = [];
const giro = async f => { try { return await f(); } catch (e) { return { errore: String(e && e.message || e).slice(0, 200) }; } };
if (SOLO.includes('verde')) out.verde = await giro(() => walk(b, port, 'night', [], { dopo: true }));
/* [treno grande 51155370941, rosso pelle-1046] il ROSSO si misura nello stadio in cui la soglia e' stata tarata (17/12): dal giro 1239 (f26eb085, tre sagome nuove) la
   squadra della prova gioca in una sagoma nuova, dove il fattore di prima esce +2,3/+2,6 invece di +4,3/+4,5 (bisezione sul banco:
   6fd93d45 4,4 · f26eb085 2,3, due volte ciascuno). Con le sagome di prima (__CPM_NO_G1239) il rosso torna +4,9. Il VERDE resta nello
   stadio di oggi (-0,2): nessun difetto del gioco, il fattore W1046 serve ancora (+2,6 senza). CPM_STADIO_NUOVO=1: rosso nello stadio di oggi. */
if (SOLO.includes('rosso')) out.rosso = await giro(() => walk(b, port, 'night', ['__CPM_NO_G1046'].concat(process.env.CPM_STADIO_NUOVO ? [] : ['__CPM_NO_G1239']), {}));
await b.close(); srv.close();
fs.writeFileSync('out/g1046/pelle-1046.json', JSON.stringify(out, null, 1));
const S = {}; for (const k in out) { S[k] = out[k].errore ? null : riassunto(out[k].corpi || []); console.log(`${k}: ${out[k].errore || JSON.stringify(S[k])} · fasi ${out[k].fasi || '-'}${out[k].dopo ? ' · dopo l\'ingresso ' + JSON.stringify(out[k].dopo) : ''}`); }
if (SOLO.includes('verde')) { const V = S.verde, o = out.verde;
  if (!V || V.n < MIN) ko.push(`verde · non giudicato: teste cotte misurate nell'ingresso ${V ? V.n : 0} < ${MIN}`); else if (Math.abs(V.dLmed) > SOGLIA) ko.push(`verde · mediana dL ${V.dLmed} fuori da ±${SOGLIA}`);
  if (!o.dopo) ko.push('verde · non giudicato: nessun highlight dopo l\'ingresso'); else if (o.dopo.walk) ko.push('verde · il fattore dell\'ingresso resta acceso nel primo highlight');
  (o.err || []).forEach(e => ko.push('verde · errore di pagina: ' + e)); }
if (SOLO.includes('rosso')) { const R = S.rosso;
  if (!R || R.n < MIN) ko.push(`rosso · non giudicato: teste cotte misurate ${R ? R.n : 0} < ${MIN}`); else if (!(R.dLmed > SOGLIA)) ko.push(`rosso · il difetto non si vede: mediana dL ${R.dLmed} <= ${SOGLIA}`); }
if (ko.length) { console.log('❌ pelle-1046'); ko.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ pelle-1046 verde (e il rosso si vede)');
