# Giro 3132 · PO-3359: gli altri 30 controlli rossi sul 3D in partita (nei titoli dei commit compare ancora come 3123 e 3131)

Nota di versione: altri controlli automatici su tiri, contrasti, portiere e camera giudicano il gioco di oggi. Nessuna modifica al gioco.

Partenza: i 30 rossi del 3D in partita del treno grande del 25/12 mai rigiudicati. `src/` non è toccato. Prima passata: banco e corse GitHub 52039952540 e 52039954449.

| Controllo | Che cosa sbagliava la prova | Correzione | Banco |
|---|---|---|---|
| spalla-1599 | il rosso spegneva solo il 1599; dal 1690, 2321 e 2379 anche altre regole tengono in piedi chi chiude. La clip allo specchio («~m») non era riconosciuta | rosso con le quattro regole spente, nome della clip senza «~m» | verde e rosso |
| saltato-1288 | dal 2762 l'eroe tira da più lontano: su gi21 lo scatto è così corto che i due bracci sono uguali | scene con lo scatto lungo (gi23, 92, 95, 112), scelte misurando le 33 finte con tiro; soglie rimisurate: verde fino a 6,6 u e rincorsa partita, rosso almeno 3 su 4 oltre 7 u. Misurato verde 5,9-6,2, rosso 6,7-7,9 | verde e rosso |
| camera-nero-792 | senza la regola la camera spesso salta subito, senza attesa, e quei salti non si contavano: 0 in 24 scene | si contano in tutti e due i bracci i salti immediati a schermo non nero: rosso 9 su 15, verde 0 su 3 | verde e rosso, 8 scene |
| quadro-1859 | a volte l'orologio finto si ferma prima del calcio | la scena non giudicata si rifà, al più 3 volte | verde e rosso |
| anticipo-1598 | spento il 1598 il difensore passa a 1,4-1,7 u senza toccare l'eroe | giudica il braccio 2728, che mostra sempre il corpo a corpo (0,20-0,48 u, 5 volte su 5), stessa soglia 0,9; il 1598 si stampa soltanto | verde e rosso |
| esito-alto-1864 | il difetto (petto a 0,10) non torna nemmeno spegnendo cinque regole (0,20-0,34) | il rosso gira solo a mano; il verde giudica come prima | verde |
| tunnel-585 | il difensore ora arriva prima ed è già fermo: rosso 2112 a 0 u | quel braccio toglie tutta l'attesa: 1,8 u nel tocco | rosso valido; verde su GitHub |
| consegna-1861 | un braccio rosso non riconosceva la corsia occupata | vale anche quella | verde |
| forza-kind-828 | tempo fisso di 3,5 s | si aspetta l'evento, metà risoluzione | verde |
| tiri-726 | due semi davano 3 tiri sbagliati del compagno, ne servono 5 | altri semi finché bastano, al più 4; minimi invariati | da GitHub |
| prestacco-422 | col telefono lento l'arco del colpo a volte non parte nella registrazione | la scena non giudicata si rifà, al più 2 volte | da GitHub |
| raccolta-1496 | l'arrivo si legge al fotogramma dopo, a passi di 0,05 s: 1,0 s si legge 1,05 | limite letto con quel passo in più (1,05); rosso oltre 1,5 s come prima | da GitHub |
| fasce-364 (salto della camera) | col rallentatore dell'esito un passo regolare sembrava un salto | intervallo sul tempo vero, al più 0,05 s | da GitHub |

Verdi senza modifiche: postura-1334, presa-1022, murata-2118, fine-arco-711, allungo-605, eroe-gambe-1029, tocco-670, recupero-2009, raccoglitore-1263, contrasto-camera-1280.

## Difetti del gioco o ancora aperti
- fasce-364: sul «Cross sul secondo palo» da 33-35 u chi riceve sta nell'inquadratura per il 55-57% del volo, il minimo è 60%. Stesso valore su banco e GitHub: è la camera, passato al thread che la segue. La soglia non è cambiata, il controllo resta rosso.
- camera-241: il verde passa (22 su 22), il rosso vede 2 testimoni su 8 e ne servono 3. Passato allo stesso thread.
- Quel che resta della corsa 52039954449 era ancora in coda alla consegna.

I controlli «da GitHub» sono corretti ma non ancora rivisti verdi.
