# Giro 3231 (PO-3458) - Parata: una copia sola dei capelli, non una per persona

Censimento di peso su 22 scene 3D fuori dal campo (16 s dopo il montaggio, 384x758): la parata era la piu' pesante per le immagini in scheda, 33 milioni di punti contro i 14 della seconda (autografi).

Causa: dal giro 1029 la trama dei capelli si riduce a 1024 per la parata, con una copia per materiale. Da quando ogni corpo ha il suo materiale dei capelli, ogni persona che entrava nel quadro si rifaceva la stessa copia e la caricava in scheda.
Ora la copia e' una per trama (`_capelliRidotti1029`, src/16); il materiale resta uno per persona. Definizione invariata.

| parata, 14 persone coi capelli ridotti | prima | dopo |
|---|---|---|
| trame ridotte in scheda | 14 (2 diverse) | 2 |
| copie fatte durante la scena | 16 | 2 |
| trame in scheda in tutto | 122 | 110 |

Dodici trame da 1024x1024 in meno: circa 64 MB di memoria grafica (conto: 4 byte a punto piu' le riduzioni), piu' una tela da 4 MB ciascuna. Non misurato su un telefono vero.
Lo stesso codice serve spogliatoio e presentazione.

Guardiano `capelli-copia-3231` (~50 s, due bracci insieme), rosso `__CPM_NO_G3231`.

Controlli riparati (bracci rossi che non vedevano piu' il difetto; i verdi passavano):
- `capelli-parata-1029`: aspetta la fine del velo, prima le trame non sono in scheda.
- `parata-figurine-2155`: l'elenco dei volti era gia' arrivato dalla Home; ora si trattiene in tutti e due i bracci fino a 3,5 s dopo il montaggio.

Verdi: capelli-parata-1029 e parata-figurine-2155 (dopo la riparazione, verde e rosso), tifosi-parata-2830, parata-bus-2625, viso-parata-2664, parata-pulita-2757, parata-rosa-2452, parata-gente-2534, parata-1074, volti-parata-2716, volti-gpu-590, volti-neri-3182, viso-spogliatoio-2619, spogliatoio-854, capelli-1035, presentazione-225 (solo braccio verde), mappa-unica.
Non girati: gate completo, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
Guardate anche due partite intere (semi 3 e 7) fino alla premiazione: nessun corpo visibile in campo senza la sua testa; alla premiazione il mister ne era privo in un solo campione (circa 1 s) in ognuna.
