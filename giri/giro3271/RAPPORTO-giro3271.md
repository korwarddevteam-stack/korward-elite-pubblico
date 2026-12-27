# Giro 3271 · PO-3498 — Dove va l'attesa del velo delle scene 3D (solo rapporto)

Richiesta: Antonio 27/12 14:31 «ottimizza le prestazioni di caricamento delle scene 3D, ci vuole un pò prima che
compaiano». Il coordinatore ha chiesto di scomporre i secondi fra «corpi pronti» e «scena visibile» e di separare le
attese che sono scelte nostre (velo, minimi, tetti, gente sullo sfondo, volti lontani).

## Come si è misurato

- Percorso vero: salvataggio di carriera, Continua, 20 s nella Home, poi la scena (sito `dist-web`, telefono 384x758
  col tocco, processore x2, modelli già sul telefono). Sonda `sonda-x3271.mjs` (copia di carico-3033 con `CPM_HOME`).
- Testimone del velo solo per il banco (`testimone-v3220.patch`, non nel gioco): registra ogni cambio di ciò che il
  velo aspetta (corpi a pezzi, corpi visti, volti in arrivo, volti riconoscibili mancanti, programmi) e gli ultimi
  passaggi dal disegno.
- Profilo della CPU per tutta l'attesa, diviso per voce (`cat3271.py`). «Nativo» è il tempo in cui la pagina aspetta
  la scheda grafica: sul banco la scheda è simulata dal processore, quindi quella voce **non vale per il telefono**.

File in `/mnt/project-files/misure/giro3271/`.

## Risultato (secondi dall'apertura del velo)

| scena | velo | nativo (scheda simulata) | abiti | volti | programmi | altro |
|---|---|---|---|---|---|---|
| parata | 15,5 | 6,6 | 2,6 | 2,2 | 1,8 | 2,3 |
| autografi | 13,1 (al tetto) | 3,1 | 4,8 | 3,5 | 0,2 | 1,5 |
| spogliatoio | 10,4 | 3,9 | 1,2 | 2,9 | 0,5 | 1,9 |
| firma | 9,8 | 2,9 | 2,9 | 2,6 | 0,3 | 1,1 |
| presentazione | 7,8 | 3,7 | 0,5 | 0,4 | 1,4 | 1,8 |

Cosa aspetta il velo, scena per scena:

- **parata**: corpi a pezzi fino a 9,5 s; poi il primo disegno completo sotto il velo dura ~5,9 s (1,5 s di attesa dei
  programmi, 4 s di scheda simulata) prima del fotogramma che si vede. Due prove: 14,8 e 15,5 s.
- **spogliatoio** e **firma**: tutto pronto a 4,5-4,8 s, poi **5 s per un solo volto** riconoscibile (cottura 2 s di
  processore + 2-3 s di scheda simulata).
- **autografi**: corpi a pezzi fino a 10,9 s (la fila dei tifosi, abiti 4,8 s), poi il velo cade **al tetto dei 10 s
  con 8 volti ancora provvisori, alti 30-35 pixel sullo schermo**. Visto in due corse su due.
- **presentazione**: niente volti da aspettare; resta il primo disegno (programmi 1,4 s + scheda simulata).

## Le attese che sono scelte nostre

1. **I corpi a pezzi tengono su il velo per intero** (`_TIENI1521`): finché l'ultimo corpo non è finito il velo non
   guarda il quadro, anche se quel corpo starà sullo sfondo o fuori campo. Parata e autografi aspettano così 5-9 s.
   Mostrare prima vorrebbe dire far comparire i corpi a scena aperta: si può fare solo per chi entra fuori dal quadro
   (vale la regola «niente comparse di colpo»), e oggi il velo non sa dove starà un corpo non ancora costruito.
2. **I volti riconoscibili** (testa alta almeno 14 pixel, giro 3035): è la regola di Antonio («i volti devono essere
   già caricati»), non si tocca. I volti più piccoli già non trattengono niente.
3. **Il tetto dei 10 s** (giro 1050): è l'unica attesa che oggi **rompe** quella regola. Sul percorso vero
   autografi apre con 8 volti provvisori; nel censimento del giro 3217 (banco, prima apertura) 24 scene su 34 aprivano
   al tetto con volti mancanti, fino a 85 pixel.
4. **Un fotogramma su quattro** sotto il velo e **1,5 s di attesa dei programmi** (giro 3037): costano poco
   (0,2-1,8 s di programmi in tutto) e servono alla cottura dei volti.

## Cosa non vale sul telefono

La voce più grossa (3-6,6 s per scena) è la scheda grafica simulata del banco: primo disegno, trame caricate,
cottura dei volti che passa dalla scheda. Sul telefono di Antonio non è misurabile da qui. Non confermato sul telefono.

## Voci nuove proposte

- **3272**: il tetto non apre con volti riconoscibili provvisori finché la cottura procede (tetto vero più lungo,
  solo sui telefoni lenti). È una scelta fra due richieste di Antonio (tempo e volti): la chiedo prima di farla.
- Corpi della fila costruiti dopo l'apertura solo se entrano fuori dal quadro (autografi, parata): serve sapere prima
  dove starà ogni corpo; da valutare scena per scena.
- Fermo di ~3 s al primo disegno della scena (segnalato dalla sala stampa, giro 3236): qui si vede dentro il velo
  (parata 5,9 s), quindi oggi non ferma i tocchi fuori dalla sala; il grosso è scheda simulata.
