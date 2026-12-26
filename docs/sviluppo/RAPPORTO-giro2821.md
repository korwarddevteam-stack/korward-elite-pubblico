# Giri 2821-2822 · PO-3048 / PO-3049 — gli highlight non si ripetono

Richiesta (coordinatore, 26/12): cercare ripetizioni negli highlight in carriere vere e correggere le più evidenti.

## Misura (18 partite vere di fila, tre carriere: Attaccante, Ala, Centrocampista)

| già visto | prima (117 scene) | dopo (119 scene) |
|---|---|---|
| titolo, stessa partita / partita prima | 16 / 23 | 0 / 1 |
| opzioni, stessa partita / partita prima | 62 / 116 su 351 | 45 / 103 su 357 |
| giocata scelta dal pilota | 4 / 22 | 6 / 12 |
| scena difensiva | 6'-14' in 16 partite su 18 | 10'-32' in 15 partite, 79' in una, assente in 2 |
| azioni riuscite | 45 (38 %) | 46 (39 %) |

## 2821 · titoli (rosso `__CPM_NO_G2821`)
Ogni tipo aveva due titoli. Ora 91 titoli in liste per situazione vera (avversario vicino o no, limite, uno contro uno, pressing alto o basso). La scena prende il
titolo in fila: avanti di uno dentro la partita, di mezza lista fra una partita e la dopo (`totalMatches`). È solo testo mostrato (`sit.mostra2821`): `sit.text` resta
identico perché alimenta i semi degli esiti. Nessun sorteggio, nessun campo salvato. Sul telefono 384×758 tutti i 91 stanno nelle due righe con un cognome di 14 lettere.

## 2822 · scelte e scena difensiva (rosso `__CPM_NO_G2822`)
- Un'opzione già offerta oggi in una scena dello stesso tipo pesa un quarto nel sorteggio (stesso numero di sorteggi; restano il compagno libero e l'assist garantito).
- Fra le linee le giocate senza compagno libero erano quattro per tre posti. Tre in più, con gesti e numeri già in uso: tiro a giro da fuori, doppio passo e via, appoggio corto.
- Il primo minuto utile della scena difensiva va da 5' a 24' secondo il seme della partita. Resta al massimo una; in 2 partite su 18 non c'è (prima c'era sempre).

## Non toccato
Le frasi d'esito e i riquadri si ripetono poco (circa 1 su 10) e in modo simile a prima. Due scene di fila dello stesso tipo: rare. Le posizioni sono vicine perché le
distanze di tiro sono vincolate.

## Controlli
Guardiano nuovo `npm run ripetizioni-2821` (cinque partite, verde + rosso): verde 1 titolo ripetuto, rosso 16. Sonda: `misura-ripetizioni-2821.mjs`.
`film-1700`, `ritmo-1979`, `apertura-punto-1283` e `cross-area-1281` girano col 2822 spento, perché le loro scene a seme fisso cambierebbero; `CPM_FLAGS=__CPM_NO_G2822=0` riaccende.
Altri guardiani a seme fisso su partita vera possono trovare scene diverse: in quel caso spegnere il 2822 nei due bracci.
Con le scene nuove due guardiani a seme fisso erano rossi:
- `scene-2253`: verde anche col 2822 acceso; il braccio rosso non cadeva più (1 vuoto lungo su 3 partite). Ora il rosso spegne anche il 2822 e cade (2 su 3).
- `difesa-220`: «l'eroe non arriva mai entro 4 u dal portatore». Il guardiano campiona a orologio (150 ms). Misurato a passo fisso su 23 scene difensive, l'eroe parte a 1,8-3 u e arriva a
  0,6-1,7 u sia col 2822 (11 scene) sia senza (12): nessun difetto. Il guardiano gira col 2822 spento nei due bracci, soglia invariata.
Non girati: gate completo, `partita-vera`.
Dopo l'unione con la 7.999.740 rifatti e verdi: mappa-unica, test:logic, titolo-momento-2418, ripetizioni-2821, match-sequence, scene-2253 (verde e rosso). Gli altri sono verdi sulla 7.999.738.
