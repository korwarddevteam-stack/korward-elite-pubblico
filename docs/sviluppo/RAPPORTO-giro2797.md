# Giro 2797: il vestito e la chiarezza del «Filo»

Voce nuova: PO-3026. Solo con l'interruttore del filo acceso (`?filo=1`), salvo la virgola nel voto medio.

## Cosa vede il giocatore
- Testata col colore e lo stemma del club, prossimo avversario sempre scritto, sette settimane intere (mai mezze caselle). Luce del club sullo sfondo e linee del campo appena accennate.
- Icone disegnate (`Ico2797`) in schede, porte e momenti al posto delle emoji; le scritte dei tasti perdono l'emoji in testa (`spoglia2797`, solo testo, dopo il disegno).
- «Salta settimane» chiede prima di tutto quanto: 2, 4, 8 settimane o fino alla partita che conta / fine stagione. Dice la verita': alle cose piccole risponde il gioco e poi le elenca («Ho risposto io a N cose piccole», col titolo vero della finestra).
- Finestre con lo sfondo sfocato: sotto non si legge piu' un'altra scelta. La festa di un traguardo non sparisce piu' da sola: il dito finiva su «Tienila per dopo» della carta sotto.
- Barra in basso piu' bassa; «Vivi la settimana» dice «poi la partita»; il titolo della settimana e' l'avversario.
- Prezzo scritto prima di pagare, guida iniziale coi nomi dei tasti di adesso.

## Come e' fatto
`src/17`: `ICO2797`, `icoMom2797`, `spoglia2797`, `Spoglia2797`, `tinta2797`, `fascia2797`, `fondo2797`. `src/18`: `_ingr2794`, `_saltaAvvia163(fino)`, `fino2797`, `quante2797`. Un momento nuovo prende la sua icona aggiungendo una riga a `_ICO_MOM2797` (senza riga: il fulmine).

## Prove
- Guardiani `filo-2794`, `squadra-2795`, `affari-2796` braccio verde; foto a 384x758 con testo normale e grande.
- Prove al buio di chi non conosce il gioco (intuitivita' / bellezza): interfaccia di oggi 6 / 7; filo 7, 7 / 7,5, 7,5 / 7, 7,5 / 7, 7 / 6 (la quinta, piu' severa, ha dato le correzioni di questo giro).

## Dopo la quinta prova al buio (26/12 notte)
- Avvisi nel filo: striscia bassa chiara sopra la barra, senza emoji (prima due righe coperte, ora una).
- Emoji del sistema tolte dai testi di ogni pagina e finestra del filo (`segniSoli2797`, `spoglia2797` su `.cpm-root`); bandiere e stelle restano.
- «Il confronto» col procuratore si apre solo in Adesso; da un'altra scheda non copre la pagina.
- Carta della partita: via i passi e «Prossima», entra intera a 384x758.
- Tasto unico di una tappa della storia: oro come le altre scelte.
- profilo-2810: soglia del testo di una pagina da 25 a 20 caratteri (Tifosi ne ha 23 senza l'emoji).

## Sesta prova al buio (7 e 6) e «chi ti parla si vede»
- 16 compiti su 16 in 46 tocchi. Critica principale: «quasi solo rettangoli grigi, poche immagini».
- `ritaglia2797`/`Volto2797`: il ritratto della figurina scontornato nel telefono, una volta sola, con la maglia nel colore del club (o la giacca per procuratore, presidente, mister). Se la foto manca resta l'icona.
- `tribuna2797`/`scena2797`: tribuna di sera nei colori del club, in SVG, dietro testate e momenti. `Eroe2797`: la testa di «Tu» col giocatore grande.
- Forma, morale e fatica con una parola; scadenza del contratto in un solo modo; migliaia col punto anche a quattro cifre; chi non promette alla curva riceve una risposta.
- filo-2794, squadra-2795, affari-2796, profilo-2810 VERDI (braccio verde).

## Settima e ottava prova al buio, confronto con l'interfaccia di oggi (26/12 notte)
Stesso giudice severo, stesso salvataggio, stessi 16 compiti.

| Interfaccia | Intuitività | Bellezza | Tocchi | Compiti |
|---|---|---|---|---|
| Oggi | 6 | 5 | 29 | 14 pieni, 2 a metà |
| Il filo (corpi 3D spenti) | 7 | 5 | 26 | 16 (uno a metà) |
| Il filo, corretto, corpi 3D accesi | 7 | 6 (menu 7, scene 3D 4) | 32 | 16 |

Corretto: risposta a ogni scelta scritta dove stava il momento (`Risposta2797`), «La curva ti aspetta» che sa quante settimane sono passate,
indietro dallo Staff torna ad Attributi, «Parti dalla panchina» nelle formazioni, tasto «Attiva» al posto del «+» a livello 0, barre su quanto
manca per il prossimo gradino, «Notizia ·» sulle righe senza scelta, il pannello «Salto in pausa» sparisce quando la scena chiede già una scelta.
Testo grande acceso a gioco aperto: i tasti (`_BTN_SIZE`) e il CSS del filo restavano alla misura di prima; ora si leggono a ogni disegno
(il difetto dei tasti c'era anche nell'interfaccia di oggi).
Restano, fuori da questo giro: resa delle scene 3D e della partita, tempo che corre mentre la scena carica su un telefono lento.

## 26/12 notte, dopo l'unione con la 7.999.728

- Testata della partita: col testo grande il risultato era tagliato (difetto anche dell'interfaccia di oggi); la barra ora cresce di 9 o 18 px.
- Sei salvataggi vecchi aperti col filo: nessun errore di pagina, nessun testo rotto. In parecchi le schede erano coperte da finestre in attesa: si sono viste per intero solo in due.
- L'avviso dell'impulso della settimana copriva la testata: la risposta ora sta sotto la testata per sei secondi, poi resta la riga «Hai scelto».
- Verdi qui: filo-2794, profilo-2810, affari-2796, squadra-2795 (coi rossi), design-system. guida-2655 caduta una volta su GitHub («Rivedi la guida» dalla pausa), verde qui sullo stesso codice: causa non accertata.
- Non girati: gate completo, treno grande.
- Il trainer aperto dagli Attributi tiene accesa la scheda «Tu» (prima passava ad «Affari»). profilo-2810 e affari-2796 verdi dopo la modifica.
- Su GitHub, commit 80402cd1: career-critical verde; guida-2655 verde alla seconda corsa.
