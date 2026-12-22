# Giro 1159 · PO-1385: cerimonie-192, braccio D (la parata sul pullman)

**Voce:** rosso vero di stabilità segnalato dal treno: `cerimonie-192`, braccio D, verde con «faccia 0,001».

## Misura prima
`CPM_SOLO=D node cerimonie-192.mjs`, sulla main del 21/12 (a4fd7257):
- verde: faccia 0,001, sopra 0,228, presa 0,149, gomiti 145,4. **ROSSO** perché la soglia è faccia = 0.

## Causa
Sul pullman la coppa viene messa due volte, da due regole che non vanno d'accordo:
- `presaCoppa192` (la presa unica del giro 192) mette il piede della coppa **0,03 sopra** la sommità della testa.
- `alzataTrofeo` lo lascia scendere fino a **0,03 sotto** («può sfiorare i capelli»).

Fra le due regole ci sono 6 cm, e l'alzata viene dopo: il piede della coppa finiva 1 mm dentro la fascia che il testimone conta come viso.

## Correzione
In `src/16-scene-3d-cerimonie.jsx`, `_PIEDE1159()`:
- per la coppa il limite di `alzataTrofeo` passa da −0,03 a **+0,005**, quindi il piede resta appena sopra la testa.
- Il piatto di campionato resta a +0,02.
- Rosso `__CPM_NO_G1159`, che vale anche col rosso storico `__CPM_NO_G192D`: torna −0,03.
- La sonda legge `CPM_NO_G1159=1` per il braccio verde.

## Misura dopo
| braccio | faccia | sopra | presa | gomiti | esito |
|---|---|---|---|---|---|
| verde | 0 | 0,228 | 0,151 | 147,2 | ✅ |
| rosso 192D | 0,033 | 0,12 | 0,191 | 174,8 | si vede ✅ |
| verde con CPM_NO_G1159=1 | 0,001 | 0,228 | 0,149 | 145,3 | ROSSO come deve ✅ |

Altri controlli:
- `cerimonie-192` A, B e C verdi.
- `alzata-trofeo` VERDE, e il suo rosso ha 10 difetti.
- `test:logic` 81/81.
- `mappa-unica` 0.

## Nota
`accessibilita-234`, la voce prima di questa nella lista del treno, è già verde dal giro 1133: la base del manifest si ricostruisce senza il commit ea02adf0. Non ho toccato niente.
