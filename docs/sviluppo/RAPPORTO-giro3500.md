# Giro 3500 · PO-3727 — Niente ombre senza persona

Trovato misurando le pagine del ritiro (Antonio, 28/12: «in diverse scene 3D esce l'avviso di default… cura le scene 3d»).

## Il difetto
Dal giro 3397 chi aspetta ancora il suo volto non si disegna, fuori partita. La sua ombra però è un oggetto a parte e restava a terra: nel ritiro fino a 11 macchie scure sul prato senza nessuno sopra, finché i volti non erano pronti.

Le ombre erano di quattro tipi, disegnati in quattro posti:
- il disco sotto il corpo (`_ombre1029` e i dischi morbidi delle singole scene);
- la sagoma della luce vera (`_luce1895`);
- l'impronta di ogni scarpa (`_orme2900`);
- l'ombra dei piedi di chi palleggia (giro 2220).

## Che cosa cambia
Quando una persona non si disegna, per quel fotogramma non si disegna nemmeno la sua ombra (`_ombre3500`); sagome e impronte lo chiedono a `_spento3500`. Appena il volto arriva, persona e ombra tornano insieme. In partita non cambia niente: lì il corpo si disegna sempre (giro 3468).

Rosso: `window.__CPM_NO_G3500`.

## Misure
Due volti su tre trattenuti apposta, almeno 12 disegni a velo alzato:

| Scena | Ombre sole prima | dopo | Impronte sole prima | dopo |
|---|---|---|---|---|
| ritiro | 11 | 0 | 59 | 0 |
| presentazione | 2-3 | 0 | 4 | 0 |

Zero anche in scuola calcio, ospedale, autografi, infermeria, matrimonio e spogliatoio.

Guardiano `ombre-sole-3500` (ritiro, presentazione, autografi; braccio rosso compreso), nella riga src/16.

## Pagine del ritiro
Ogni «Avanti» cambia scena senza velo e senza attese: in 8 pagine il fermo più lungo è stato 0,5 s (foto di squadra), con altre prove in corso sul banco. Nessun intervento.

## Unione con la 797
Il giro 3527 fa prendere un viso in prestito a compagni e tifosi, che quindi non spariscono più: nel ritiro, rimisurate 9 pagine, non manca nessuno (0 su 33 corpi) in nessun momento. La regola delle ombre resta per chi il prestito non lo prende (eroe, mister, presidente, chi parla da vicino); chi ha il viso in prestito tiene la sua ombra (provato). Il guardiano spegne il prestito nei due bracci, altrimenti non avrebbe corpi in attesa da giudicare.

## Unione con la fila del 3559 (41825c37a)
Il ramo contiene anche il giro 3559. Pullman e campo del ritiro restano pronti insieme dentro la fila: `pronta-3499` 0,8 s, `pronta-3498` 0,57 s.
