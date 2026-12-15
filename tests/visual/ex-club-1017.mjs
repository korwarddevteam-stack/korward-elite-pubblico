#!/usr/bin/env node
/* [giro 1017 · PO-1206] GUARDIANO DEL RITORNO DA EX. Statico + funzione pura (senza browser).
   S  le due schede (ex_ritorno, ex_gol) esistono, passano avanti contro un ex, le schede-gol generiche si fanno da parte, la scelta
      muove l'affetto (cons.affetto → N.affettoEx), il risultato lo porta (exAffetto1017) e la carriera lo applica (affettoEx + popolarita').
   F  exAvv1017 (src/15) eseguita davvero: ex club riconosciuto per id e per nome; nessun ex → null; il club di oggi → null; l'affetto
      negativo da' i fischi, positivo gli applausi, a zero il seme e' stabile; lo stesso input da' sempre la stessa risposta.
   ROSSO (CPM_NO_G1017=1): interruttore __CPM_NO_G1017 acceso → exAvv1017 torna null e cade F. */
import fs from 'node:fs'; import path from 'node:path';
const SRC = new URL('../../src/', import.meta.url).pathname;
const rd = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const t15 = rd('15-live-match.jsx'), t18 = rd('18-career-app.jsx');
const KO = [];
const ok = (c, m) => { if (!c) KO.push(m); };
ok(/\{id:"ex_ritorno"/.test(t15) && /\{id:"ex_gol",ev:1/.test(t15), 'S: mancano le schede ex_ritorno / ex_gol');
ok(/k\.id==='ex_ritorno'\|\|k\.id==='ex_gol'/.test(t15), 'S: le schede dell\'ex non passano avanti');
ok((t15.match(/&&!\(c\.exClub&&c\.eroeGolDaPoco\)/g) || []).length === 3 && /eroeGolDaPoco&&!c\.exClub/.test(t15), 'S: le schede-gol generiche non si fanno da parte');
ok((t15.match(/exClub:!!ex1017Ref\.current/g) || []).length === 2, 'S: il contesto delle schede non porta exClub (servono i due punti)');
ok(/if\(c\.affetto\)N\.affettoEx/.test(t15), 'S: la scelta non muove l\'affetto');
ok(/exAffetto1017:/.test(t15), 'S: il risultato non porta exAffetto1017');
ok(/result\.exAffetto1017/.test(t18) && /affettoEx:m/.test(t18), 'S: la carriera non applica l\'affetto');
// F: funzione pura
const fn = t15.match(/function exAvv1017\(player,opponent\)\{[\s\S]*?\n\}\n/);
const hs = rd('02-club-leghe-albo.jsx').match(/function hashStr\([\s\S]*?\n\}/) || rd('01-bootstrap-tema-avatar.jsx').match(/function hashStr\([\s\S]*?\n\}/);
let hashSrc = hs ? hs[0] : null;
if (!hashSrc) { for (const f of fs.readdirSync(SRC).filter(x => x.endsWith('.jsx'))) { const m = rd(f).match(/(?:const hashStr=|function hashStr\()[^\n]*/); if (m) { hashSrc = m[0]; break; } } }
ok(!!fn && !!hashSrc, 'F: non trovo exAvv1017 o hashStr nei sorgenti');
if (fn && hashSrc) {
  const win = process.env.CPM_NO_G1017 ? { __CPM_NO_G1017: true } : {};
  const mk = new Function('window', `${hashSrc.startsWith('function') ? hashSrc : hashSrc.replace(/;?$/, ';')}\n${fn[0]}\nreturn exAvv1017;`);
  const ex = mk(win);
  const base = { name: 'Rossi', club: { id: 'oggi', n: 'Oggi FC' }, history: [{ clubId: 'vec', club: 'Vecchio SC', goals: 7, matches: 20 }, { clubId: 'vec', club: 'Vecchio SC', goals: 3, matches: 10 }] };
  const a = ex(base, { id: 'vec', n: 'Vecchio SC' });
  ok(a && a.nome === 'Vecchio SC' && a.stagioni === 2 && a.presenze === 30 && a.gol === 10, 'F: ex club per id non riconosciuto o conti sbagliati');
  const b = ex(base, { name: 'Vecchio SC' });
  ok(b && b.stagioni === 2, 'F: ex club per nome non riconosciuto');
  ok(ex(base, { id: 'altro', n: 'Altro' }) === null, 'F: un club mai visto risulta ex');
  ok(ex(base, { id: 'oggi', n: 'Oggi FC' }) === null, 'F: il club di oggi risulta ex');
  ok(ex({ ...base, affettoEx: { vec: -2 } }, { id: 'vec', n: 'V' })?.fischi === true, 'F: affetto negativo senza fischi');
  ok(ex({ ...base, affettoEx: { vec: 3 } }, { id: 'vec', n: 'V' })?.fischi === false, 'F: affetto positivo con fischi');
  ok(JSON.stringify(a) === JSON.stringify(ex(base, { id: 'vec', n: 'Vecchio SC' })), 'F: stessa partita, risposta diversa');
}
console.log(KO.length ? `✗ ex-club-1017: ${KO.length} problemi\n  ` + KO.join('\n  ') : '✓ ex-club-1017: schede, affetto e funzione pura a posto');
process.exit(KO.length ? 1 : 0);
