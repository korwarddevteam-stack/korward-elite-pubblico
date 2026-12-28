# Giro 3352 · PO-3579 — Ufficio del mister e pullman della parata: lo stemma è quello del club

**Difetto visto:** nell'ufficio la tuta del mister portava lo stemma vero, ma il fronte della scrivania, il gagliardetto e il foglio della settimana uno scudo inventato (una croce nei colori del club). Nella foto di squadra le maglie erano tinta unita anche per i club a strisce, a metà o con la fascia. Sul muso del pullman della parata, uno scudo liscio.

**Causa:** ogni scena disegnava il suo scudo; il disegno vero (`_disegna1838`, lo stesso delle maglie e delle schermate) non era usato qui.

**Correzione** (`_scudo3352`, `_motivo3352`, src/16): scudo vero col bordo dorato (ufficio) o cromato (pullman); le maglie della foto usano il disegno della divisa. Stesse tele, nessun disegno 3D in più. Interruttore `__CPM_NO_G3352`.

**Misura** (scarto di colore dallo stemma vero, 0-255): scrivania da 74-106 a 0; pullman da 83 a 0. Secondo colore sulle maglie della foto: da 0 a 52 % (strisce) e 12 % (fascia diagonale).

**Guardiano:** `npm run stemma-ufficio-3352` (27 s da solo, verde + rosso), nella riga di src/16 della MAPPA.

**Rifatti, tutti verdi:** stemma-ufficio-3352, mappa-unica, ufficio-1771, stemma-1838, stemma-pannelli-3335, scritte-club-3309, fascia-bambini-3351, copie-1952.

**Non girati (al treno):** gate, partita-vera, sentinelle, le altre prove della parata.
