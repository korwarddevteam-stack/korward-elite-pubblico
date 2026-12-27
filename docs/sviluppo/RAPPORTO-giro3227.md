# Giro 3227 · PO-3454 — il volto giusto nel colloquio col mister

Segnalazione (27/12): «al colloquio col mister, mentre stava in vai al prossimo momento, si è fermato [...] ma il viso
non era quello del mister ma del giocatore di default del pacchetto».

## Causa misurata
Banco, processore rallentato x2, colloquio in ufficio provocato in sei modi: **6 casi su 6** il velo si alzava (8,9-15 s)
col viso del pacchetto, ancora lì dopo 30 s. Stesso esito sul percorso vero («Vai al prossimo momento», processore x3):
viso del pacchetto ancora a 22 s dal velo alzato.
1. Il volto era già nella fila della Home; quella fila si ferma mentre il velo è alzato (3077) e il velo aspettava proprio quel volto.
2. Se la fila della Home lasciava cadere il lavoro (volto già sul disco, o annullato da «Simula»), il corpo in attesa non veniva mai svegliato.
3. Un solo file perso (ritratto, dati della testa, indice delle figurine) toglieva il volto per tutta la scena.
4. L'indice arrivato tardi non veniva più applicato.

## Correzione (`window.__CPM_NO_G3227` = com'era)
- src/01: l'indice delle figurine si ritenta fino a 6 volte.
- src/16: il volto chiesto da una scena esce dalla fila della Home e passa avanti; i corpi in attesa vengono sempre svegliati;
  fino a 4 nuovi tentativi per testa e ritratto; indice tardivo applicato; al tetto del velo, se uno dei tre visi più grandi
  del quadro (almeno 26 px) non è pronto, l'attesa continua fino a **20 s in tutto** (10 s nel braccio di prima).
- src/16, firma: il presidente, che entra dopo, si aspetta anche se è ancora fuori dal quadro.
- src/18: la corsa di «Vai al prossimo momento» prepara subito le persone della carriera; un mister nuovo si prepara appena
  si sa che arriva.

Limite dichiarato: se dopo 20 s un file non è ancora arrivato la scena parte lo stesso, col corpo del pacchetto, e il volto si
mette appena c'è. Un volto «somigliante» di riserva non è stato aggiunto.
L'agente non ha un corpo 3D in nessuna scena (si sente al telefono).

## Guardiano
`npm run viso-sempre-3227` (~90 s): ufficio in sei casi, firma, zona mista, infermeria, bordo campo: 10 su 10; braccio rosso
(disco, indice): resta col viso del pacchetto. La sala stampa è stata provata a mano (verde) e non è nel guardiano, per tenerlo breve.

## Costo
Nei casi in cui il volto manca l'attesa è più lunga: 8,2-21,3 s nelle sei prove a processore x2 contro 8,9-15 s. Quando i volti
sono già pronti non cambia. Nessun file, programma grafico o trama in più.

## Controlli rifatti
Verdi: volti-casa-3013, volti-altri-3116, volti-estate-3149, volti-chiusa-3069, volti-nuova-3017, casa-2356, volti-1073,
volti-neri-3182, attesa-piena-3225, ufficio-862, viso-ufficio-2507, salto-1100, velo-2668, attesa-testa-2719,
presidente-cena-3131, mappa-unica, check-src. autografi-tutti-3222: rosso una volta con tre corsie insieme (6 tifosi su 8
entro 9 s), verde nelle altre due corse, una delle quali a macchina libera.
Non girati: gate, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
carico-3033: verde (ogni scena entro il suo limite) e braccio rosso confermato. teste-502: 4 punti su 5; il punto P (teste pronte a
5 s ≥ 60) dà 57 e 54, ma sulla base main 771, stessa macchina, dà 42: la macchina oggi è più lenta della taratura, non è questo giro.
