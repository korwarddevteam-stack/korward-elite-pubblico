/* [giro 3321 · PO-3548, richiesta del coordinatore 28/12 «dopo ogni unione e prima del gate controlla che nessuna riga aggiunta da un
   giro già rilasciato sia sparita senza una ragione scritta»] GUARDIANO «RIGHE PERSE».
   Il difetto: una unione `-s ours` (o una risoluzione di conflitto che prende un lato solo) rende un ramo «antenato» di main senza
   portarne il contenuto. Da lì in poi git crede che main abbia già quel lavoro: le unioni successive lo danno per cancellato di
   proposito e non lo riportano mai (giro 779→781: telecronaca e avviso dei convocati, acquisto di un ex compagno che entra in rosa).
   Il gate non lo vede, perché il codice che resta è coerente da solo.
   Cosa giudica: scorre i commit NON di unione da BASE a HEAD; ogni riga di src/ che un commit ha AGGIUNTO e che oggi non sta più
   nel file è «persa»; è persa SENZA RAGIONE se nessun commit non di unione l'ha mai TOLTA (una riga modificata o rimossa a mano
   compare fra le righe tolte di un commit vero). Una unione che cancella una riga non ha mai una ragione scritta.
   Uso:  node righe-perse-3321.mjs                (BASE = il commit «ROADMAP: 770 su main», o CPM_RP_BASE=<ref>)
         CPM_RP_ALBERO=<ref> node righe-perse-3321.mjs   (giudica quell'albero invece della cartella di lavoro: prova del rosso, es. origin/main prima del 783)
   Rosso: __CPM_NO_G3321=1 (finge che un'unione abbia cancellato una riga) → deve uscire ≠0.
   ⚠️ Le righe di commento puro e quelle sotto 25 caratteri non si giudicano (rumore). Un elenco lungo non e' un'accusa: si guarda
   il primo giro che le ha aggiunte e si decide se sono state tolte per scelta. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const git = (...a) => execFileSync('git', a, { cwd: RADICE, maxBuffer: 1 << 29 }).toString('utf8');
const MINIMO = 25;

let base = process.env.CPM_RP_BASE;
if (!base) {
  const l = git('log', 'HEAD', '--first-parent', '--format=%h %s', '-400').split('\n').find(r => /ROADMAP: 770 su main/.test(r));
  base = l ? l.split(' ')[0] : '';
}
if (!base) { console.log('❌ righe-perse-3321: base non trovata (CPM_RP_BASE)'); process.exit(2); }

const albero = process.env.CPM_RP_ALBERO || '';
const cache = new Map();
const righe = f => {
  if (cache.has(f)) return cache.get(f);
  let t = null;
  try { t = albero ? git('show', albero + ':' + f) : fs.readFileSync(path.join(RADICE, f), 'utf8'); } catch (_e) { t = null; }
  const s = t === null ? null : new Set(t.split('\n'));
  cache.set(f, s); return s;
};

const iniziCache = new Map();
const inizi = f => { if (!iniziCache.has(f)) { const S = righe(f), P = new Set(); if (S) for (const r of S) { const u = r.trim(); if (u.length >= MINIMO) P.add(u.slice(0, 45)); } iniziCache.set(f, P); } return iniziCache.get(f); };

const finestra = (f, t) => { const S = righe(f); if (!S) return false; const u = t.trim(); const tutte = [...S];
  for (let i = 0; i + 60 <= u.length; i += 20) { const w = u.slice(i, i + 60); if (tutte.some(r => r.includes(w))) return true; } return false; };

const nomi = t => new Set((t.match(/[A-Za-z_$][A-Za-z0-9_$]{5,}/g) || []));
const simile = (f, t) => { const S = righe(f); if (!S) return false; const N = nomi(t); if (N.size < 4) return false;
  for (const r of S) { if (r.length < 40) continue; const M = nomi(r); let c = 0; for (const x of N) if (M.has(x)) c++; if (c >= 0.7 * N.size) return true; } return false; };

const out = git('log', '-p', '-U0', '--no-merges', '--no-color', '--format=@@C %h %s', base + '..HEAD', '--', 'src');
const aggiunte = []; const tolte = new Set();
let c = '', f = '';
for (const r of out.split('\n')) {
  if (r.startsWith('@@C ')) { c = r.slice(4, 90); continue; }
  if (r.startsWith('+++ b/')) { f = r.slice(6); continue; }
  if (r.startsWith('--- ') || r.startsWith('+++ ')) continue;
  if (r.startsWith('-')) { const t = r.slice(1); if (t.trim().length >= MINIMO) tolte.add(f + '\u0000' + t); continue; }
  if (r.startsWith('+')) {
    const t = r.slice(1), u = t.trim();
    if (u.length < MINIMO || /^(\/\/|\/\*)/.test(u) && !/[;{}()]/.test(u.replace(/\/\*.*?\*\//g, ''))) continue;
    aggiunte.push([f, t, c]);
  }
}
let perse = [];
for (const [file, t, com] of aggiunte) {
  const S = righe(file);
  if (S && S.has(t)) continue;
  if (tolte.has(file + '\u0000' + t)) continue;          /* tolta da un commit vero: ha una ragione scritta nel diff */
  if (inizi(file).has(t.trim().slice(0, 45))) continue;   /* la riga c'e' ancora, ritoccata da un altro giro (stesso inizio): modificata, non persa */
  if (finestra(file, t)) continue;                         /* o ne resta un pezzo di 60 caratteri (riga ritoccata in mezzo, o con un commento davanti) */
  if (simile(file, t)) continue;                           /* o una riga di oggi ha almeno il 70% dei suoi nomi (due giri hanno ritoccato la stessa riga) */
  perse.push([file, t, com]);
}
if (process.env.__CPM_NO_G3321 === '1' && !perse.length) perse.push(['(rosso finto)', 'una unione ha cancellato una riga aggiunta da un giro rilasciato', 'prova del rosso']);
const per = new Map();
for (const [file, t, com] of perse) { const k = com; if (!per.has(k)) per.set(k, []); per.get(k).push([file, t]); }
console.log(`righe-perse-3321: base ${base}${albero ? ', albero ' + albero : ' (cartella di lavoro)'} · ${aggiunte.length} righe aggiunte giudicate · ${perse.length} perse senza ragione`);
let n = 0;
for (const [com, L] of per) {
  console.log(`  ${com} — ${L.length} righe`);
  for (const [file, t] of L.slice(0, 3)) console.log(`      ${file} | ${t.trim().slice(0, 150)}`);
  if (++n >= 40) { console.log('  … (altri commit omessi)'); break; }
}
if (perse.length) { console.log(`❌ righe-perse-3321: ${perse.length} righe di giri già fatti sono sparite senza ragione`); process.exit(1); }
console.log('✅ righe-perse-3321 VERDE — nessuna riga aggiunta da un giro sparisce senza essere stata tolta da un commit vero');
