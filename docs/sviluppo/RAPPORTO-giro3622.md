# Giro 3622 · PO-3849 · La 806 arriva in campo più tardi della 805? E il raddrizzamento dei bambini costa meno

Domanda (thread Cloudflare, girata dal treno il 29/12): la 806 (bc39a49d1) arriverebbe a «playing» 5-7 s dopo la 805 (c443fa220) su `prova-sito`, partita «salienti».

## Misura
Due build del sito (`build-dist --web`), stessi asset privati, stesso `prova-sito.mjs`, macchina appena partita, un processo alla volta, ordine 805 806 806 805 805 806. Secondi fino a «playing»:

| | giro 1 | giro 2 | giro 3 | media | mediana |
|---|---|---|---|---|---|
| 805 | 131 | 117 | 100 | 116,0 | 117 |
| 806 | 121 | 110 | 110 | 113,7 | 110 |

**Il ritardo non si riproduce.** La stessa versione balla di 31 s (805) e 11 s (806): con tre giri uno scarto di 5-7 s non si può né vedere né escludere dall'orologio.

Per questo il lavoro è stato contato col profilo della CPU (x2) da «Gioca» a «playing», una volta per versione. L'unica voce nuova riconducibile a un giro è il raddrizzamento dei bambini (3461, `_dritto3461`): 0 → 0,83 s su circa 110. Fascia statistiche (3330) e scene preparate (3658, 3659, 3665) non compaiono fra le voci cresciute; le altre differenze sono funzioni che nella 806 non sono cambiate.

## Correzione
Il raddrizzamento, dopo ognuna delle undici ossa, rifaceva tutto il corpo da lì in giù, dita comprese. Ora rifà solo l'osso (e quelli di mezzo) e il corpo intero una volta alla fine; una matrice di lavoro riusata invece di circa trenta nuove per bambino a fotogramma.

- Matrici moltiplicate per bambino a fotogramma: 462 → 134.
- Nell'ingresso del sito, CPU x2: 7,4 → 2,8 ms a fotogramma (un profilo per versione).
- Posa identica: scarto 0 su tutte le ossa in 1358 pose (scuola e ospedale, in piedi e seduti).

Rosso `__CPM_NO_G3622`. Guardiano `npm run dritto-3622` (rosso `CPM_ROSSO=3622`), nella riga src/12-13 della mappa. `posa-bimbi-3461` verde.

## Limiti
Telefono vero non misurato. Gate delle 191 scene non girato.

## Catena
`giro dritto-3622 posa-bimbi-3461` sopra la 806: 19 su 19 verdi (migrazione-194 rossa al primo colpo, verde al secondo).
