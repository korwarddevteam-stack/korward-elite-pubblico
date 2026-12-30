/* [bug carriera 30/12] IL POSSESSO DEI PRIMI MINUTI PARTE VICINO AL 50%. Collaudo 814: «13% · 87% al 9'». Sotto le 40 passate il tabellino
   usava il possesso a tempo senza partenza 50/50 (al 5' da 8% a 100%). Verde: 60 partite, al 5' e al 9' nessuna fuori 30-70 e dal 25' identico
   al rosso (il possesso finale non cambia). Rosso (CPM_ROSSO=__CPM_NO_GPOSS): almeno 5 su 60 fuori 30-70 al 5'. Senza browser, ~10 s. */
/* [M1 · STRUMENTO] LA PARTITA HA DELLE CATENE? Direttiva REAL MATCH ENGINE §3/§5: un possesso e' una
   SEQUENZA (costruzione, progressione, ultimo terzo), non un tiro di dado a ogni battito. Prima di
   riscrivere il cuore del motore serve sapere dove finiscono i possessi di oggi: quanti passaggi dura una
   catena, quanto vive il pallone in aria, quanto lontano va ogni passaggio, e chi chiude il possesso.
   Sola lettura, nessun browser: importa il motore come fa `tabellino-vero`.

   BASELINE 16/09 (7.923), 30 partite a 11 decisioni al minuto:
     passaggi 156 (una partita vera ne ha ~900) · catene 62 · passaggi per catena 2,52 (mediana 2)
     lunghezza media del passaggio 28,3u, cioe TRENTA METRI · 3,21 battiti passati in aria per ogni passaggio
     il passaggio parte dal terzo basso solo nel 10 % dei casi (nel vero ~30 %)
     chi chiude il possesso: fallo 31,5 · tiro 10,5 · rimessa 9,3 · intercetto 3,8 · contrasto 2,6

   CINQUE IPOTESI PROVATE E TUTTE RESPINTE DA QUESTA MISURA (16/09, e per questo il motore NON e stato
   modificato): (1) preferire passaggi da 14 unita invece che da 24 -> 28,3 a 27,8; (2) far saturare il
   premio alla progressione, che sceglieva sempre l uomo piu avanti -> 27,1; (3) portare il sostegno da
   12-18 unita a 7-12 -> 26,5; (4) moltiplicare per otto la velocita degli uomini (oggi 4,5-8 unita al
   MINUTO, contro i ~110 metri di un calciatore vero) -> 25,4, e le catene si ACCORCIANO perche i
   difensori arrivano prima; (5) compattare la squadra in possesso verso il pallone al 45 % -> 24,1, ma il
   gioco si concentra nel terzo centrale (76,7 %) e il terzo basso peggiora.
   CONCLUSIONE: la lunghezza dei passaggi non e una taratura, e una CONSEGUENZA della struttura — una
   decisione per battito, passaggio immediato appena si ha il pallone, slot di formazione fissi a 25 unita.
   Serve la macchina a stati del possesso (§5 della direttiva REAL MATCH ENGINE), non una manopola. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url));
const SRC = fs.readFileSync(path.join(QUI, '..', '..', 'src', '14-motore-possesso.jsx'), 'utf8');
/* [16/09] I ROSSI AL BANCO. Il motore riconosce i suoi rossi da `window.__CPM_NO…`, ma qui gira dentro una
   Function senza `window`: senza questo ponte nessun rosso e' riproducibile fuori dal browser, e un rimedio
   senza il suo rosso appaiato vale la meta'. Stessa forma di tabellino-vero: CPM_ROSSO="__CPM_NO928". */
const W928 = (process.env.CPM_ROSSO || '').split(',').filter(Boolean).reduce((o, k) => (o[k.trim()] = true, o), {});
/* [7.999.279] _CPM_TEST e' un globale del gioco (il giro 796 lo legge in tiroEroe): qui non e' il banco, vale false. */
/* [giro 3059, estratti-809] «al 5'» / «all'8'»: al2797 vive in src/01 e i testi del motore la chiamano: quella vera, non una copia */
const AL2797 = (fs.readFileSync(path.join(QUI, '..', '..', 'src', '01-bootstrap-tema-avatar.jsx'), 'utf8').match(/^function al2797\(n\)\{.*\}$/m) || [''])[0];
if (!AL2797) { console.log('❌ catene-possesso: al2797 non trovata in src/01'); process.exit(1); }
const al2797 = new Function(AL2797 + '\nreturn al2797;')();
const crea = new Function('window', '_CPM_TEST', 'al2797', SRC + '\n;return creaMotorePossesso;')(Object.keys(W928).length ? W928 : undefined, false, al2797);
const MIN = 90, DEC = 11;
const j = (x, y) => ({ x, y });
const XI = [
  { ...j(8, 50), team: 'home', gk: true }, { ...j(18, 12), team: 'home' }, { ...j(18, 38), team: 'home' },
  { ...j(18, 62), team: 'home' }, { ...j(18, 88), team: 'home' }, { ...j(38, 25), team: 'home' },
  { ...j(38, 50), team: 'home' }, { ...j(38, 75), team: 'home' }, { ...j(55, 22), team: 'home' }, { ...j(55, 78), team: 'home' },
  { ...j(95, 50), team: 'away', gk: true }, { ...j(82, 12), team: 'away' }, { ...j(82, 38), team: 'away' },
  { ...j(82, 62), team: 'away' }, { ...j(82, 88), team: 'away' }, { ...j(62, 25), team: 'away' },
  { ...j(62, 50), team: 'away' }, { ...j(62, 75), team: 'away' }, { ...j(48, 20), team: 'away' },
  { ...j(48, 50), team: 'away' }, { ...j(48, 80), team: 'away' },
];
const ROSSO = !!W928.__CPM_NO_GPOSS;
const T5 = [], T9 = [], T25 = [];
for (let p = 0; p < 60; p++) {
  const m = crea({ seed: 2000 + p * 13, giocatori: XI, eroe: { name: 'Vairo', x: 58, y: 50, attivo: true, ovr: 70 }, forza: { home: 70, away: 70 }, lato: 'home' });
  for (let t = 1; t <= 25; t++) {
    for (let k = 0; k < 11; k++) m.tick({ min: t, dt: 1 / 11, dec: true });
    if (t === 5) T5.push(m.tabellino().home.possesso);
    if (t === 9) T9.push(m.tabellino().home.possesso);
    if (t === 25) T25.push(m.tabellino().home.possesso);
  }
}
const fuori = (a) => a.filter(v => v < 30 || v > 70).length;
const f5 = fuori(T5), f9 = fuori(T9);
console.log(`possesso-inizio [${ROSSO ? 'rosso' : 'verde'}] · al 5' ${Math.min(...T5)}-${Math.max(...T5)} (fuori 30-70: ${f5}/60) · al 9' ${Math.min(...T9)}-${Math.max(...T9)} (fuori: ${f9}/60) · al 25' ${Math.min(...T25)}-${Math.max(...T25)}`);
const ok = ROSSO ? f5 >= 5 : (f5 === 0 && f9 === 0 && fuori(T25) === 0);
console.log(ok ? `✅ ${ROSSO ? 'ROSSO atteso: difetto riprodotto' : 'VERDE'}` : `❌ ${ROSSO ? 'il rosso non riproduce il difetto' : 'possesso dei primi minuti fuori 30-70'}`);
process.exit(ok ? 0 : 1);
