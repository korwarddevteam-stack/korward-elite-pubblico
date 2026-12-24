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
