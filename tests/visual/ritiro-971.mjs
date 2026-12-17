#!/usr/bin/env node
/* [giro 971 · PO-932 «lo stretching del ritiro: esercizi veri»] GUARDIANO ritiro-971 — `npm run ritiro-971`. Corpi accesi, scena `stretching`
   forzata sul racconto del ritiro (__CPM_R518_FORZA, solo banco), misura sui corpi veri per 60 fotogrammi (sonda misura-971.mjs):
     Q  esercizio vero: il testimone __CPM_ST971 dichiara almeno 10 corpi nell'esercizio e almeno 10 corpi del cerchio piegano un ginocchio
        oltre 120° (quadricipite: il polpaccio torna verso il gluteo; senza esercizi nessuno supera 60°);
     G  suola a terra: il piede d'appoggio di chi fa l'esercizio non sale e non scende (escursione <= 0,01 u nei fotogrammi di UNA tenuta, al massimo 60 — giro 1040; quota del
        piede piu' basso fra 0,08 e 0,13 u come la clip di base);
     S  spalle: Sj/Aj di ogni giocatore del cerchio dentro la fascia della regola 146 [2,30 · 2,65];
     E  zero errori di pagina.
   ROSSO (__CPM_NO_G971 = cerchio del giro 518): deve cadere su Q. «Non giudicato» = rosso. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misura971 } from './misura-971.mjs';
const SOLO = (process.env.CPM_SOLO || 'verde,rosso').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const giudica = (R) => { const I = []; const m = R.m; if (!m) return ['non giudicato: scena stretching non misurata'];
  if (R.err && R.err.length) I.push('E errori di pagina: ' + R.err.slice(0, 2).join(' | '));
  const es = m.st ? Object.values(m.st.es).reduce((a, c) => a + c, 0) : 0; const ch = m.corpi.filter(c => c.es.length);
  const pieghe = m.corpi.filter(c => c.gin > 120).length;
  if (es < 10 || pieghe < 10) I.push(`Q esercizio: ${es} corpi dichiarati, ${pieghe} ginocchi oltre 120°`);
  if (m.st && (m.nTen | 0) < 8) I.push(`G non giudicato: ${m.nTen | 0} fotogrammi dentro una tenuta`);
  ch.forEach(c => { const [a, z] = c.suola; if (z - a > 0.01 || a < 0.08 || a > 0.13) I.push(`G suola: ${c.chi} piede d'appoggio ${a}-${z}`); });
  const sj = (m.SjAj || []).filter(x => x != null); if (sj.length < 10) I.push(`S non giudicato: ${sj.length} misure delle spalle`);
  sj.forEach(x => { if (x < 2.30 || x > 2.65) I.push(`S spalle: Sj/Aj ${x} fuori da [2,30 · 2,65]`); });
  return I; };
let rc = 0;
for (const br of SOLO) {
  const R = await misura971(b, port, br === 'rosso', null); const I = giudica(R);
  const gin = R.m ? R.m.corpi.map(c => c.gin).sort((a, c) => c - a).slice(0, 12).join(',') : '-';
  if (br === 'verde') { console.log(`${I.length ? '❌' : '✅'} verde: ginocchi ${gin} · fotogrammi in tenuta ${R.m && R.m.nTen} · esercizi ${JSON.stringify(R.m && R.m.st && R.m.st.es)}`); I.forEach(x => console.log('   ' + x)); if (I.length) rc = 1; }
  else { const q = I.some(x => x.startsWith('Q ')); console.log(`${q ? '✅' : '❌'} rosso (__CPM_NO_G971): ${q ? 'cade su Q come atteso' : 'NON cade su Q'} · ginocchi ${gin}`); if (!q) rc = 1; }
}
await b.close(); srv.close(); process.exit(rc);
