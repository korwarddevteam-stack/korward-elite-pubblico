// Giro 2418: statico/puro. Titolo generico + contesto vero; titolo di scena invariato; rosso = come prima.
import fs from 'fs';
const a = fs.readFileSync('../../src/11-ui-kit-highlight.jsx', 'utf8');
const i = a.indexOf('const INTENT_TITLE='), j = a.indexOf('function contestoMomento2418'), k = a.indexOf('// true se il testo assume uno stato');
const src = a.slice(i, a.indexOf('\n', i)) + '\n' + a.slice(a.indexOf('function intentTitle'), a.indexOf('// intro: vuota'));
const f = (w) => new Function('window', src + '\nreturn {titoloMomento2418,contestoMomento2418};')(w);
let ko = 0; const t = (n, x, y) => { if (x !== y) { ko++; console.log('ROSSO', n, JSON.stringify(x), '!=', JSON.stringify(y)); } };
const V = f({}), R = f({ __CPM_NO_G2418: 1 });
const g = 'Stop e tiro';
const RB = f({ __CPM_NO_G2418B: 1 });
t('rosso B = tentativo', RB.titoloMomento2418(g, 'shot', 0, 20, {}), '⚡ Tentativo di tiro');
t('rosso A = tentativo', R.titoloMomento2418(g, 'shot', 0, 20, {}), '⚡ Tentativo di tiro');
{ const set = new Set(); for (let m = 0; m < 60; m++) set.add(V.titoloMomento2418(g, 'shot', 0, m, {})); t('varianti shot >=3', set.size >= 3, true); for (const x of set) if (/Tentativo/.test(x)) { ko++; console.log('ROSSO ancora tentativo', x); } }
t('stessa scena stesso titolo', V.titoloMomento2418(g, 'shot', 0, 20, {}), V.titoloMomento2418(g, 'shot', 0, 20, {}));
t('sotto 85', V.contestoMomento2418(-1, 85, {}), "sotto di un gol all'85'");
t('avanti 2 e dieci', V.contestoMomento2418(2, 70, { opp10: true, derby: true }), 'avanti di 2 gol · 11 contro 10');
t('parita 80', V.contestoMomento2418(0, 80, {}), "in parità all'80'");t('al 78', V.contestoMomento2418(0, 78, {}), "in parità al 78'");t('al 92', V.contestoMomento2418(-2, 92, {}), "sotto di 2 gol al 92'");
t('derby solo', V.contestoMomento2418(0, 30, { derby: true }), 'derby');
t('titolo di scena intatto', V.titoloMomento2418('Solo davanti al portiere', 'shot', -1, 85, {}), 'Solo davanti al portiere');
t('rosso', R.titoloMomento2418(g, 'shot', -1, 85, {}), R.titoloMomento2418(g, 'shot', -1, 85, {}));
const x = V.titoloMomento2418(g, 'shot', -1, 85, {}); if (!/ · sotto di un gol all'85'$/.test(x) || /Tentativo/.test(x)) { ko++; console.log('ROSSO titolo', x); }
console.log(ko ? 'ROSSO' : 'VERDE titolo-momento-2418'); process.exit(ko ? 1 : 0);
