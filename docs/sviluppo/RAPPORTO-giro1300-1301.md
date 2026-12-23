# Giri 1300-1301 · PO-1527/1528 — Le finestre durante la partita

## 1300 · censimento (sonda `censimento-partita-1300.mjs`)
Una partita vera del provino col pilota automatico seedato, a 360x740 col testo al 130% e a 412x915 al 100%; ogni 400 ms gli
strati sopra il campo (fissi o assoluti con z-index, larghi almeno il 40% o alti almeno il 15%). 83 strati diversi a 360, 75 a 412.
Quasi tutti sono pezzi del racconto della partita (cronaca, coro, giocata, esito, richiamo della punizione): stretti, senza tasti,
nessun tasto sotto 44 px, nessun testo tagliato. Le finestre vere con tasti sono la scelta della giocata (35-52% dello schermo),
l'esito con «Continua» (17-28%) e la scheda del mister (pop919, schermo intero, 35 s per decidere).

**Difetto trovato:** a 360 px col testo al 130% la scheda del mister era alta 794 px su 740, centrata nel velo senza scorrere: la
testa (chi parla) usciva in alto di 27 px e la terza scelta in basso, irraggiungibile, mentre il tempo scorre.

## 1301 · la scheda del mister sta a schermo
Premio e rischio scorrono accanto all'etichetta («▲ Premio porti via il marcatore…») invece di stare in due colonne: tutta la
larghezza va al testo. Il velo, se la scheda non ci sta comunque, la mette in cima e scorre (margine 8 invece di 16). Grafica e
parole decise nel giro 578 invariate. Rosso `__CPM_NO_G1301`.

| taglia | prima | dopo |
|---|---|---|
| 360, testo 130% | -27…767 su 740 ✗ | 20…720 su 740 ✓ |
| 360, testo 100% | 87…653 | 103…637 |
| 412, testo 100% | 234…681 | 234…681 |

Guardiano `pop-1301` (partita vera, tre taglie in parallelo, verde + rosso). Controlli girati: pop-1301 verde+rosso · mister-578 ·
schede-234 · schede-246 · schede-260 · armo-scelte.

Foto: giri/giro1301/scelta-mister-prima-dopo.jpg (nei file di progetto).
