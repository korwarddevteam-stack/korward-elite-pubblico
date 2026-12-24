#!/usr/bin/env node
/* [giri 2003-2004 · PO-2230/2231] GUARDIANO cronaca-2003 (anche l intervallo in quattro forme, rosso __CPM_NO_G2004) — la stessa frase di cronaca non torna a pochi minuti nella stessa gara.
   Due partite vere per braccio (misura-cronaca-1354). Verde: nessuna frase (nomi tolti) ripetuta entro 10 minuti di gioco e almeno
   una delle frasi nuove uscita. Rosso window.__CPM_NO_G2003 (scelta senza memoria e solo le frasi di prima): almeno 5 ripetizioni
   entro 10 minuti — misurato prima della correzione su 10 partite: 259 ripetizioni nella stessa gara, a 1-2 minuti. */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const env = { ...process.env, CPM_PARTITE: process.env.CPM_PARTITE || '2', CPM_PAR: '2' };
if (!env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!env.PLAYWRIGHT_BROWSERS_PATH) env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const norm = s => String(s).replace(/^\S+\s/, '').replace(/\{P\}/g, 'N').replace(/[^\s:,.!«»()]+(?: [^\s:,.!«»()]+)?\s\([A-Z0-9]{2,4}\)/g, 'N').trim();
/* [giro 2004] l'intervallo in quattro forme dal seme della partita */
const HT = ['Duplice fischio: squadre negli spogliatoi', 'Finisce il primo tempo: si va al riposo', "L'arbitro manda tutti negli spogliatoi", 'Fine del primo tempo: squadre verso il tunnel'];
const NUOVE = /Appoggio impreciso|sbaglia la misura|non trova nessuno|calibra male|sulla linea e oltre|ruba il passaggio|letto da|anticipa tutti|Linea di passaggio chiusa|Intervento falloso|a terra dopo l'intervento|Contatto fra|ci prova dal limite|Dal limite dell'area tenta|carica il tiro|dice di no|Parata di|c'è: il tiro di|non trova lo specchio|La conclusione di|Fuori il tiro|crossa dalla fascia|Palla in mezzo di|cerca .* ma sbaglia|fuori misura|troppo avanti per/;
function braccio(rosso) {
  const out = `/tmp/cronaca-2003-${rosso ? 'r' : 'v'}.json`;
  execFileSync('node', ['misura-cronaca-1354.mjs'], { env: { ...env, OUT: out, FLAG: rosso ? '__CPM_NO_G2003,__CPM_NO_G2004' : '' }, stdio: 'ignore', timeout: 1500000 });
  const T = JSON.parse(fs.readFileSync(out)); let vicine = 0, nuove = 0, righe = 0, ht = [], htNuove = 0; const es = [];
  for (const m of T) { const last = {}; for (const r of m.cro) { righe++; if (HT.some(x => r.txt.includes(x))) { ht.push(r.txt); if (!r.txt.includes(HT[0])) htNuove++; } const k = norm(r.txt); if (NUOVE.test(r.txt)) nuove++;
    if (last[k] != null && r.t - last[k] < 10) { vicine++; if (es.length < 3) es.push(`${r.t}' «${k.slice(0, 60)}» (già al ${last[k]}')`); } last[k] = r.t; } }
  return { partite: T.length, righe, vicine, nuove, es, ht: ht.length, htNuove };
}
const V = braccio(false), R = braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const fail = [];
if (V.partite < 2 || V.righe < 150) fail.push('verde non giudicato: partite ' + V.partite + ', righe ' + V.righe);
if (V.vicine > 0) fail.push('verde: ' + V.vicine + ' frasi ripetute entro 10 minuti: ' + V.es.join(' · '));
if (V.nuove < 1) fail.push('verde: nessuna frase nuova uscita');
if (V.ht < V.partite) fail.push('verde: intervallo non raccontato in ogni partita (' + V.ht + ')');
const rossoVede = R.partite >= 2 && R.vicine >= 5 && R.nuove === 0 && R.ht >= R.partite && R.htNuove === 0;
console.log(rossoVede ? 'braccio rosso: rileva' : 'braccio rosso: NON rileva');
if (fail.length || !rossoVede) { console.log('❌ cronaca-2003 ROSSO\n' + fail.join('\n')); process.exit(1); }
console.log('✅ cronaca-2003 VERDE'); process.exit(0);
