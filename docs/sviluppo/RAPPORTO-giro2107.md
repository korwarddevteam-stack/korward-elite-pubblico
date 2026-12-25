# Giri 2107-2108 (PO-2334, PO-2335) · Le panchine

Richiesta del PO, 24/12: «spingi tanto sulla grafica soprattutto!».

**Prima.** Ogni panchina era fatta di quattro scatole lisce. I posti vanno da `bx-7,5` a `bx+6,5`, ma la panca era larga 11,5: per lato, il primo o l'ultimo panchinaro sedeva nel vuoto (in tutto 4 posti su 12).

**2107 (`panchina2107`, src/11).** 22 sedili sagomati, uno ogni 0,7 u, nel colore della maglia: ogni panchinaro cade sul centro di un sedile. Pensilina curva trasparente su costole, fascia nel colore della squadra. La seduta resta a y 0,77 e z -38. Panchinari, mister e vice non sono toccati.

**2108.** Area tecnica tratteggiata, frigo, borracce, borse.

**Peso.** 2.184 triangoli per lato in due mesh (erano quattro), nessun programma grafico in piu'. Le panchine non proiettano ombra: la mappa delle ombre li' e' rada e la disegnava a scacchi.

**Correzione al 1679.** Sulla 7.999.688 `budget-1631` di giorno era rosso nella scena 50: 56.270 triangoli contro un tetto di 54.503. In quella scena le panchine non pesano. Fotografi e steward passano da 15.100 a 10.204 triangoli; la scena scende a 53.822.

**Guardiano** `npm run panchina-2107`: raggi sulla geometria. Rossi `__CPM_NO_G2107` e `__CPM_NO_G2108`.

**Aperto.** `panchina-293` e' rosso per 0,001 (piedi dal suolo 0,151 su 0,15) e per gli fps del banco (2,7-2,9 su 3). Lo 0,151 c'e' anche coi giri 1676-1679 e 2107 spenti.

Foto: `foto-giro2107/prima-dopo.jpg`.

**Velocita' dopo l'unione con la 7.999.689** (`budget-1631`, banco senza scheda grafica, jsMed della scena 50):
- stesso codice dei giri, prima e dopo l'unione, una coppia per condizione: pioggia 46,7 → 62,0 ms, giorno 29,7 → 40,9 ms;
- sulla 689, con e senza i giri 1676-1679 e 2107, due corse per braccio: pioggia 64,9 e 61,8 contro 52,1 e 60,1; giorno 68,9 e 57,4 contro 65,7 e 53,4;
- esito sulla 689: giorno 1 verde su 4 coi giri, pioggia 0 su 4; senza i giri 0 su 4 (due di giorno, due con la pioggia). Triangoli e programmi: nei tetti, salvo i programmi di giorno nella scena 14, 71 su 70,1 in una corsa per braccio.
