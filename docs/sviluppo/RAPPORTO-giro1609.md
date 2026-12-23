# Giro 1609 (PO-1836): chi vince i premi del galà (solo misura)

Il giro 1607 aveva lasciato da giudicare quale premio vince l'eroe. Ho preferito una sonda che chiama la stessa funzione del galà (`generateSeasonAwards`, src/09) a una che apre le buste una per una: è più rapida e copre molti più casi.

**Sonda** `tests/visual/misura-premi-1609.mjs`. Parte dal salvataggio c177-s5w20 (pro, FC Frankfurt) e prova 1008 combinazioni:
- gol di lega da 0 a 38;
- assist 0, 7 o 15;
- età 19, 23, 24 o 31;
- OVR 66, 76 o 88;
- campione oppure no;
- massima divisione (Deutsche Liga) oppure Lega B.

Per ogni combinazione confronta i premi vinti con i numeri che il galà mostra accanto all'eroe.

**Controlli, tutti a 0 difetti, 0 errori di pagina**
- Capocannoniere vinto solo se nessuno del podio ha più gol, e mai mancato se il primo ne ha meno.
- Re dei Bomber solo in massima divisione con almeno 28 gol e nessuno davanti, e mai mancato con l'eroe davanti a tutti.
- Trofeo d'Oro solo in massima divisione e da campione.
- Giovane dell'Anno solo fino a 23 anni.
- MVP mai sotto 12 gol più assist.
- Squadra dell'anno mai a 0 più 0.
- Nessun premio a 0 gol e 0 assist.
- I gol di lega letti dal galà sono quelli giocati.

**Quante volte l'eroe vince** (su 1008 combinazioni)

| premio | vittorie |
|---|---|
| duello col rivale | 720 |
| capocannoniere | 360 |
| giovane | 336 |
| squadra dell'anno | 336 |
| MVP | 236 |
| Trofeo d'Oro | 4 |
| Re dei Bomber | 0 |

Il Re dei Bomber resta a 0 perché i migliori d'Europa arrivano a 42 gol e la prova si ferma a 38 (40 con i gol del club precedente, già nel salvataggio).

Il gioco non è stato toccato. La sonda non è un guardiano: nessuno script npm la nomina.
