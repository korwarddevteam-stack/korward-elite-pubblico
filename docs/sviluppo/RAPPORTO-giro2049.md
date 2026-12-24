# Giro 2049 (PO-2276) — Zona mista: la mano sul microfono, l'orlo, il cavallo

Antonio, 24/12 18:55 UTC: «Tiene il microfono con la mano al contrario, quasi spezzata!»

## Cause e correzioni
- **Mano al contrario.** Il verso del palmo era calcolato dalla parte sbagliata: palmo in fuori, pollice in basso, polso piegato. I controlli misuravano distanza e angoli, non il verso. Ora: palmo verso l'interno, quattro dita da un lato e pollice dall'altro, pugno chiuso (`_pugno2048`), polso in linea con l'avambraccio, testa del microfono verso la bocca dell'eroe.
- **Orlo dei pantaloni frastagliato.** Il confine fra scarpa e stoffa seguiva i triangoli: ora e' un piano (`ORLO2049`). Vale per ogni corpo vestito.
- **Fascetta scura sul bacino.** Era la piega interna dei calzoncini.
- **Braccia dell'eroe** piu' vicine ai fianchi; nastro piu' basso, non copre piu' la mano.
- **Abiti per ruolo spariti (gia' online).** Il giro 2091 metteva la tuta anche a chi ha un capo suo (giro 1902): medico, fisioterapista, tifosi. Ora chi ha uno stile lo tiene.

## Misure
| | prima | dopo |
|---|---|---|
| verso del palmo (1 = giusto) | -1 | 0,99 |
| polso rispetto all'avambraccio | | 26-27 gradi |
| orlo fuori dalla linea | 14,1 % | 0 % |

## Guardiani
`npm run orlo-2049` (orlo, cavallo, mano), `zona-mista-2048` (punto H, mano). Rosso `__CPM_NO_G2049`.

## Contenuto del ramo
Unito a main 7.999.691; contiene i giri 2018 e 2019.

## Non girati / rossi
- Non girati: gate completo, partita-vera, career-critical, persone-1902 per intero (girate infermeria, fisio, parata).
- `persone-1902 infermeria`: in una corsa con altre prove insieme e' uscita rossa sul tempo di disegno (134,9 ms contro 117,7); rifatta da sola verde (104,6 contro 122,2).
- `pantaloni-1717`: rosso anche su main 7.999.691 (il suo braccio rosso non cade piu').
- Da vicinissimo si vede una cucitura punteggiata sul dorso della mano: e' nel modello, su tutti i corpi.

## Foto
`giro2049/mano-da-vicino.jpg` · `mano-nel-gesto.jpg` · `nel-gioco-412.jpg`
