# Giro 3863 · PO-4090 · Gala e festa nello spogliatoio aperti subito, senza il blocco lungo

Mandato (Antonio, 29/12): «ora spingi sul gioco!». Solo prestazioni: nessuna regola o immagine cambia.

## Difetto
Dietro la Home gala e festa si preparano gia' a pezzi (3736, 3739). Toccati prima che siano pronti, invece, sala e giocatori si costruivano in un colpo solo e lo schermo restava fermo.

## Correzione (src/16)
- `_monta3739` e la stanza di `Spogliatoio854`: tratti da 100 ms sotto la schermata d'attesa anche a scena aperta subito.
- I giocatori di `Spogliatoio854` (festa, dopo partita, fascia; il pre-partita NON cambia: lo segue un altro lavoro) passano da `corpi3549`, come le altre scene dal giro 3791. Finche' si vestono la scena coperta non disegna e il suo orologio aspetta.
- Rosso `__CPM_NO_G3863`.

## Misure (sito `dist-web`, processore x4, aperture alternate)
| | prima | dopo |
|---|---|---|
| gala, blocco piu' lungo (2+2) | 2014 · 2219 ms | 1607 · 1384 ms |
| festa, giocatori vestiti (2+2) | 4075 · 4675 ms | 1455 · 1129 ms |
| festa, montaggio della sala (2+2) | 2680 · 2971 ms | 1788 · 1116 ms |

Il tempo totale di apertura della festa resta uguale (21,6-23,1 s contro 23,1-23,7 s).

## Cosa resta
- Festa: un blocco di circa 6 s in tutti e due i bracci. E' il primo disegno completo; sul banco la scheda grafica e' simulata, quindi sul telefono la durata NON e' nota.
- Gala: 1,4-1,6 s, stesso motivo.

## Guardiano
`npm run sala-subito-3863`: C giocatori, P pezzo piu' lungo, S sala identica, V schermata d'attesa, X chiusa a meta', E errori. Rosso con `CPM_ROSSO=1`.

## Controllo completo sopra la 823 (30/12)
Catena `giro` 38/40. Le due rosse:
- `festa-882`, punto SECCHIO: rosso anche sulla 823 senza questi giri (la pozza a terra e' 0, ne serve almeno 0,3). Non e' di questi giri; resta aperto.
- `riunione-2789`: era il robot. Aspettava tutti i veli della pagina, ma mentre il mister parla la sala stampa si prepara dietro (giro 3505) e il suo velo resta giu'; e toccava «Avanti» mentre la riunione passava da sola all'ultimo momento, chiudendola. Stesso stato della pagina sulla 823 e qui (due veli aperti, uno alzato). Ora guarda il velo della sua tela e tocca «Avanti» solo prima dell'ultimo momento; l'attesa del tocco passa da 8 a 30 s. Verde intero, e 3 su 3 (parti A e B) con tre copie insieme.
