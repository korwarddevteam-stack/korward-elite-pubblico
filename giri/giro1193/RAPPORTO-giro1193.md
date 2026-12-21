# Giro 1193 · PO-1419 — La parata completa torna fluida

Richiesta (coordinatore 21/12 22:54): con squadra, mister e bambini (giro 1163) la parata sul pullman era scesa da 7,5 a 6 fotogrammi sul banco, circa il 20%, oltre il tetto del 15%. Recuperare la fluidità senza togliere persone né dettagli.

## Misura della causa
Sonda `_p1191.mjs` (non committata), 412 x 915, corpi accesi. Ho contato i disegni e i triangoli per categoria a scena ferma (orologio della pagina fermato):
- **folla 3D ai lati della via: 30 disegni e 190 mila triangoli**, il pezzo più pesante della scena;
- compagni davanti sul tetto: 74 mila;
- tifosi CGTrader: 45-75 mila;
- file dietro sul tetto: 29 mila;
- eroe e mister: 12 mila ciascuno;
- bambini: 4-9 mila.

La logica pesa l'8% del tempo (profilo CPU), il resto è disegno.

Causa: la folla della partita (`buildFolla129`) si divide in 24 spicchi d'angolo attorno al centro, che è la forma giusta per uno stadio. Sulla via dritta della parata, però, gli spicchi diventano fette lunghe fino all'orizzonte, e il quadro ne disegnava 3 da 350-540 tifosi l'uno.

## Correzione
- **`buildFolla129` (src/11)**: con l'opzione `o.binZ` la folla si divide a tratti di via, per lato. Senza l'opzione resta quella di prima: partita, serata e stadi non cambiano.
- **Parata (src/16)**: entrambe le bande passano `binZ` 8 u e la folla viene divisa in 75 pezzi invece di 33. three scarta i tratti fuori dal quadro. Nello stesso fotogramma fermo la folla passa da 190 mila a 77-103 mila triangoli.
- Persone, posti, shader e colori sono invariati. Le sfere dei pezzi sono calcolate con lo stesso codice di prima.
- Rosso: `__CPM_NO_G1193`, che ripristina gli spicchi d'angolo. Solo per collaudo, `__CPM_BZ1193` imposta la lunghezza del tratto (ho provato 4, 8 e 16: 8 è il migliore).

## Guardiano `npm run parata-1193` (riga src/16 della MAPPA)
Tre bracci su pagine nuove: verde, rosso e «prima», cioè `__CPM_NO_G1193` più `__CPM_NO_G1163`, la parata senza i compagni in più. È verde quando la scena ha ancora 16 giocatori, il mister e 8 bambini, la folla è in più di 48 pezzi (nel rosso al massimo 48) e i fotogrammi del verde sono almeno 0,85 volte quelli di «prima».

| Corsa | Verde | Rosso | Prima | Verde/prima |
|---|---|---|---|---|
| 1 | 6,01 | 5,71 | 6,94 | 0,87 |
| 2 | 7,00 | 6,09 | 6,83 | 1,02 |
| 3 | 6,57 | 5,93 | 6,13 | 1,07 |

Le corse 2 e 3 sono verdi. La corsa 1 era sopra la soglia di velocità (0,87), ma è uscita rossa per la soglia dei pezzi nel braccio rosso, poi corretta da 24 a 48.

## Vicini
- parata-1163 verde (16 + mister, 8 bambini, suole sul tetto);
- parata-833 verde (2.937 tifosi, fino a 475 nel quadro);
- parata-969 verde;
- folla-499 verde, rossi A e B visti;
- test:logic 81/0, mappa-unica 0.

## Foto
`docs/sviluppo/giro1193/parata-verde.jpg` (412 x 915). A schermo non cambia niente: è cambiato solo cosa three scarta fuori dal quadro.

## Non toccato
- Corpi sul tetto, bambini e tifosi CGTrader. Restano i pezzi più pesanti dopo la folla, ma ridurli voleva dire cambiare quello che si vede.
