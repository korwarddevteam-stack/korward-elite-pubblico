# Giri 1985-1989 — La grafica televisiva della partita

Richiesta (coordinatore, 24/12, seguito di «migliora la grafica degli sponsor», Antonio: «Spingi»): tabellino in alto, gol e marcatore,
ammonizioni, cambi, formazioni, intervallo, fine gara e maxischermo come in una vera diretta; stemmi e colori dei club, stesso stile,
leggibili a 360 px. Nessun costo in piu' per fotogramma. Numeri dal treno: giri 1985-1989 / PO-2212-2216.

## Censimento (partita intera a 360x780, 116 foto, carriera di prova Tyneside - Merseyside)
1. Barra in alto: il riquadro della squadra e' pieno del colore sociale; col nero del Tyneside (#0f0f0f) sul fondo #0d0f14 contrasto 1,1:
   il riquadro casa spariva, quello ospite era un blocco rosso pieno.
2. Intervallo: fischio, stacco e due righe di cronaca, nessuna grafica a schermo.
3. Cartellini e cambi: solo una riga di cronaca.
4. Maxischermo dello stadio: sigle grigie e punteggio, niente stemmi ne' colori.
5. Formazioni e ingresso: schermate ordinate ma senza grafica da diretta.
Gol e fine gara: la grafica del gol (giro 1704) e il riepilogo finale ci sono gia' e reggono a 360 px.

## Giro 1985 / PO-2212 — I riquadri della barra si vedono coi colori scuri
- `bordoStriscia1985(c,c2)` (src/11), usato da `_strisciaV2` (src/15): fascia del secondo colore in basso (3 px, ombra interna) e,
  se il colore sociale si stacca poco dal fondo (<1,6), filo del secondo colore intorno. Nessuno spazio cambia. Rosso `__CPM_NO_G1985`.
- MISURATO (guardiano `barra-1985`, pixel della foto): riquadro casa 1,08 -> 19,2; ospiti 4,1 -> 17,6; club peggiore su tutti i 
  club del gioco 1,0 (Tyneside) -> 2,86. Foto docs/sviluppo/tv-1985-barra.png.

## Giro 1986 / PO-2213 — La grafica di fine primo tempo
- `Intervallo1986` (src/15): al duplice fischio, per 5 s, fascia nello stile del gol: «FINE PRIMO TEMPO», stemmi e nomi nel verso della
  barra, risultato, marcatori di ciascuna squadra sulla fascia del suo colore, possesso e tiri dal tabellino del motore. DOM disegnato una
  volta. Rosso `__CPM_NO_G1986`.
- Il guardiano ha trovato al primo giro il risultato invertito con l'eroe in trasferta (il punteggio della partita e' dal lato
  dell'eroe): corretto prima del commit.
- MISURATO (`intervallo-1986`, 360x780): compare entro 3 s, tutta nello schermo, risultato uguale alla barra (0-2), nessun testo sotto
  12 px, nessun nome che esce, tolta dopo 7 s; rosso: assente. Foto docs/sviluppo/tv-1986-intervallo.png.
- Controlli: design-system verde, test:logic verde.

## Giro 1987 / PO-2214 — Cartellini e cambi in sovrimpressione
- `Sovra1987` (src/15): sotto la barra, dal lato della squadra (nel verso della barra), per 4,5 s una linguetta: filo del colore del
  club, stemma, cartellino disegnato giallo/rosso o freccia del cambio, cognome e «AMMONITO · 5'». La lancia la riga di cronaca che
  racconta il fatto (campo `tv1987` sulla riga del motore), il fallo dell'eroe negli highlight, l'uscita e l'ingresso dell'eroe.
  Rosso `__CPM_NO_G1987`.
- Il guardiano al primo giro ha trovato 4 cartellini e 0 linguette: le righe di fallo passano dal ramo che esce in ritardo (arco 3D);
  il lancio e' stato spostato prima dei due rami.
- MISURATO (`sovra-1987`, 360x780): riga «🟨» al 5' -> linguetta «VAIRO · AMMONITO · 5'» a destra (l'eroe in trasferta), sotto la barra,
  testi >= 12 px, tolta dopo 6 s; rosso: 2 righe di cartellino, 0 linguette. Foto docs/sviluppo/tv-1987-cartellino.png.
- Limite dichiarato: i cambi dei compagni non esistono come eventi nel gioco, la linguetta del cambio c'e' solo per l'eroe.

## Giro 1988 / PO-2215 — Il maxischermo ha stemmi e colori
- src/12, tabellone dello stadio: stemma di ciascuna squadra (`_disegna1838`, lo stesso della maglia) disegnato una volta su due tele
  piccole al montaggio, sigla bianca sotto, fascia nei due colori del club. Lo schermo si ridisegna come prima (solo a punteggio o
  minuto cambiati). Rosso `__CPM_NO_G1988`.
- MISURATO (`maxischermo-1988`, tela dello schermo): stemma casa 0,16 -> 0,78 dei pixel del riquadro, ospiti 0,20 -> 0,93; fascia del
  colore ospite 0 -> 1. Foto docs/sviluppo/tv-1988-maxischermo.png.

## Giro 1989 / PO-2216 — Il gol nel gioco fluido ha la sua grafica TV
- Censimento ripreso: formazioni e ingresso hanno gia' la loro grafica TV (schieramenti, e la scheda di confronto `tv225` per 4 s
  all'ingresso, che le foto a intervalli di 2,5 s avevano mancato). Il vuoto vero era un altro: i gol dei compagni e degli avversari
  raccontati dalla cronaca uscivano come una pillola «⚽ GOL — Okoro» in mezzo al campo, diversa da tutto il resto.
- Ora usano la linguetta del giro 1987 (tipo «gol»): stemma della squadra che segna, pallone, cognome, «GOL · 1–2 · 71'» col risultato
  nel verso della barra. Rosso `__CPM_NO_G1989` = la pillola di prima.
- MISURATO (`gol-1989`, 360x780): «Rete di Mitchell (TYN)» al 71' -> linguetta «MITCHELL · GOL · 1–2 · 71'» sotto la barra, dal lato del
  Tyneside, risultato uguale alla barra; rosso: nessuna linguetta. Foto docs/sviluppo/tv-1989-gol.png.

## Controlli eseguiti (catena grafica, 24/12)
design-system verde · test:logic 81/81 · save-compat verde · griglia-mobile verde (14 schermate x 5 larghezze) · career-critical verde ·
grafica-gol-1704 verde · mappa-unica verde · i sei guardiani nuovi verdi e rossi. NON eseguiti qui: gate completo (validate-situations),
partita-vera, match-sequence (oltre 10 minuti, interrotto: non vale): le modifiche toccano il giro della partita solo per mostrare
grafiche (nessun sorteggio, nessuno stato del motore), li giudica il treno.

## Giro 1986b — «Fine primo tempo» senza dati doppi (Antonio 24/12 14:00: «Occhio troppa accozaglia di statistiche»)
- Prima (foto di Antonio, docs/sviluppo/tv-1986b-intervallo-prima.png): risultato, possesso e tiri comparivano due volte, nel pannello delle
  statistiche in alto e nella grafica, con sotto anche le schede Statistiche e Pagelle.
- Ora ogni dato una volta sola: la grafica tiene risultato e marcatori (marcatori più grandi, FS.body); la riga possesso/tiri è tolta; il
  pannello delle statistiche (`pannello918`) si nasconde mentre la grafica è a schermo (5 s) e poi torna. Foto dopo: tv-1986b-intervallo-dopo.png.
- MISURATO (`intervallo-1986`, terzo braccio): verde doppi 0 (grafica 326x110, risultato 0–2 come la barra); rosso B (`__CPM_NO_G1986B`)
  doppi 2 (riga delle statistiche + pannello). Nessun costo per fotogramma: si toglie un elemento DOM, non se ne aggiunge.

## Giro 1989b — la linguetta del gol non ripete il risultato (stesso criterio di Antonio, 24/12)
- La linguetta diceva «GOL · 1–2 · 71'» con «1–2» già nella barra sopra: ora dice «GOL · 71'».
- MISURATO (`gol-1989`, terzo braccio): verde «MITCHELL GOL · 71'» con la barra 1–2; rosso B (`__CPM_NO_G1989B`) «GOL · 1–2 · 71'». Foto tv-1989b-gol-dopo.png.
- Le altre grafiche nuove ricontrollate: cartellini e cambi (cognome, cartellino, minuto) e maxischermo (stemmi, sigle, risultato sul 3D dello
  stadio) non hanno dati doppi sullo stesso schermo.
