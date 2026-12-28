# Giro 3526 · PO-3753 · il presidente nello spogliatoio è pronto quando si tocca

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Prima
Nei momenti neri la card «Il club vi è vicino» apre la scena del presidente nello spogliatoio. Il giro 3489 preparava dietro la Home il brindisi, la cena e il grazie (sala del discorso), non questa, che usa lo spogliatoio: 6,49 s dal tocco sul banco.

## Dopo
Anche questa si prepara mentre la card è sulla Home, con la stessa chiave `presidente`: 0,42 s dal tocco, Home ferma al massimo 568 ms (processore 2 volte più lento, scheda grafica simulata; il telefono vero non è stato misurato). Immagine uguale nei due bracci.

## Anche corretto: due scene insieme
Trovato dal controllo della memoria (`presidente-2588` F): l'intervista della settimana (giro 3524) cominciava a prepararsi mentre a schermo c'era già la cena del presidente, e le due scene si dividevano il processore. Ora chi si prepara aspetta che la scena davanti finisca; se un'altra è già in attesa riprova dopo, invece di rinunciare per tutta la settimana (`_davanti3526`, `preparaPoi3489`).

## Codice
- src/16 `stagePres3526`: un solo punto che dà la scena giusta, usato da chi la prepara e da chi la mostra (src/18).
- Rosso `__CPM_NO_G3526`.

## Guardiano
`pronta-3489`, caso K nuovo (tempo, Home ferma, inizio, stanza, frase, una scena alla volta) col suo rosso `CPM_ROSSO=3526`.
`presidente-2588` spegne il sorteggio dell'intervista: la scena preparata di nascosto entrava nel conto delle scene rimaste aperte.

## Chi passa davanti
Una scena sola aspetta nascosta. Il controllo K ha mostrato che l'intervista della settimana, partita per prima, occupava il posto e il presidente non era pronto al tocco. Ora presidente, festa, firma e ufficio del mister passano davanti all'intervista, che si ritira e si riprepara quando il posto si libera (punto «K fila»).

## Controlli
Verdi: pronta-3489 (verde e due rossi), pronta-3524, pronta-3525, pronta-3492, presidente-2588, career-sim, design-system, test:logic. mano-scatti-3147 resta rosso (braccio rosso cieco, già nel blocco). Al treno: catena pesante.

`pronta-3492` C: «Vai al prossimo momento» può fermarsi prima del colloquio su un fatto a caso (offerta di sponsor), visto anche col giro 3526 spento (1 su 3 in entrambi i bracci). Ora riparte da capo, al massimo 4 volte, e lo scrive; mai arrivati al colloquio = rosso. Soglie uguali.
