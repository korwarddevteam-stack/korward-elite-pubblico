# Giri 2584-2587 (PO-2811-2814) — sotto la curva, mai due volte uguale

Richiesta di Antonio, 25/12: «I player non devono stufarsi mai di giocare, deve essere una sorpresa continua», sulla scena del giro 2583.

## Cosa cambia per chi gioca
- **2584, quando.** Anche la promozione o la salvezza all'ultima giornata portano la squadra sotto la curva, col pareggio che basta. Fischi o applausi
  dopo una batosta seguono la stagione: se va bene la curva applaude, se va male o in un derby fischia.
- **2585, la festa in cinque modi.** Mani unite, onda lungo la fila, tutti giù e poi il salto, grazie al settore ospiti in trasferta, l'eroe decisivo
  che mostra la maglia e la lancia ai tifosi.
- **2586, le scuse in tre modi.** Insieme a mani alzate, mano nella mano con l'inchino, l'eroe un passo avanti da solo: se la curva applaude lancia la
  maglia, se fischia resta coi palmi alzati. Mai la stessa versione due volte di fila (registro delle scene del giro 2593 se c'è, altrimenti
  rotazione su stagione e settimana). Durata invariata: 9,5 s, col tasto «Salta».
- **2587, rifiniture.** Via dal riquadro risultato e avversario (già nella testata) e la zona del campo. Chi arriva in fila si ferma senza scatti.

## Misure
- Scatto di mani e piedi all'arrivo in fila: corsa e riposo si davano il cambio in un fotogramma (regola del giro 455). Prima 0,31 u in festa e 0,23
  nelle scuse, ora 0,03 e 0,02 (passi di 1/30-1/25 s).
- La maglia lanciata spariva fra la folla: i posti dei tifosi si leggevano nel gruppo dello stadio, che nel secondo tempo è girato. Ora si leggono nel mondo.
- La stoffa in volo si allungava fino a 3,5 u: ora non supera la sua misura.
- Costo sul banco: al massimo 192 disegni e 130.336 triangoli (tetti 274 e 185.746). A stadio pieno la ripresa dei volti nelle scuse arriva a 199.282
  triangoli: i tetti sono misurati sul provino, con la curva vuota, e l'inquadratura è quella del giro 2583.

## Controlli
- `curva-varianti-2584` (nuovo): 31 su 31; rosso `__CPM_NO_G2584` visto.
- `curva-gambe-2614`: aggiunta la misura degli scatti; rosso `__CPM_NO_G2587`.
- Partite vere filmate: derby vinto con la maglia, derby vinto «tutti giù», 3-0 in trasferta, 0-3 in casa con l'eroe da solo.

## Collegamenti
La regia delle scene (`memoria2593`, `puo2593`, `nota2593`) è facoltativa: senza quel giro la rotazione funziona lo stesso.

## Dopo la prima consegna (giro 2587, stessa sera)
- **Festa meno meccanica** (rilievo del thread sul realismo): ogni presa parte con un ritardo fra 0 e 0,28 s e arriva a un'altezza sua (fino al 16% in meno), l'inchino ha tempo e profondita' diversi. Mani unite sempre: scarto massimo 0,098 u (tetto 0,16). Rosso `__CPM_NO_G2587`.
- **I rossi su GitHub erano della prova**: `openMatch` si ferma su una scelta aperta; il timer della scelta scadeva a scena in corso e riportava la partita in gioco (campo 2D, 3D fermo a 3,8 s). Riprodotto sul banco. Ora le sonde escono dalla scelta prima di forzare la scena (`fuoriScelta2587`). Nel gioco la scena parte dopo il fischio e il caso non esiste.
- `budget-1631` su GitHub e' rosso anche su main (3 e 21 sfori; sul ramo 2, 21 e 8): e' la macchina.
- **Applauso alto in trasferta**: mani sopra i capelli e dita nel verso dell'avambraccio (rimedio proposto dal thread sulle braccia). Polso piu' piegato, undici corpi: 28 gradi, prima 87 (tetto 50, in `curva-varianti-2584`).

## Correzione del 25/12 sera (Antonio: «Occhio sempre alle braccia, migliora il lancio della maglia ed occhio che i tifosi siano quelli giusti»)
- **Lancio della maglia.** Prima l'eroe la teneva storta davanti al viso e lo stacco di ripresa cadeva sul lancio. Ora: la mostra dritta con le
  due mani alla stessa altezza, poi una ripresa sola dalle sue spalle con carica (busto indietro e girato, mano dietro la testa), lancio, volo e presa.
  Il tifoso che la riceve alza le braccia e la tiene per le spalle. Vale anche per le scuse da solo. Durata invariata, 9,5 s.
- **Applauso delle scuse.** Polso piu' piegato da 78 a 35 gradi (mani piu' avanti, dita in avanti); solo sotto la curva, le altre scene non cambiano.
- **Fiato nel freddo.** Spento in questa scena: a due metri dalla camera era un disco bianco sulla maglia.
- **Colori della folla.** Corretti dal lavoro sui tifosi (ramo claude/project-thread-knij7d), non qui.
- **Guardiano.** curva-varianti-2584, ora 49 prove: mani alla stessa altezza, polsi entro 50 gradi, distacco, maglia sempre in quadro, presa a due mani.
