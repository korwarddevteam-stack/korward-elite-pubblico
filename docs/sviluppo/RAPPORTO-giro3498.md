# Giro 3498 · PO-3725 — il ritiro si apre col campo già visibile

Richiesta (28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Misura di partenza
Percorso vero (Continua · Avvia Stagione · Parti per il ritiro), schermo 384×758, processore rallentato x2, scheda grafica simulata.
La pagina del ritiro restava senza campo per 5,6-5,9 s.

## Cause trovate
1. La scena si montava solo all'apertura della pagina.
2. Montata dietro la Home, non finiva mai in tempo: la tela nascosta era grande come tutto lo schermo, mentre il riquadro vero è largo
   e basso. L'inquadratura cambia con la forma: dietro si aspettavano 11-13 volti, nella pagina se ne vede 1.
3. Finché mancava un volto non si preparavano nemmeno i materiali: toccando prima, si pagavano tutti insieme.

## Correzione
- `src/18`: il campo si monta dietro la Home di inizio stagione, dopo le scelte d'estate e a veli chiusi; si butta se il ritiro si salta.
- `src/16`: `preparaScena3441(k, elemento, firma, misura)`: `misura` è la dimensione CSS del riquadro vero.
- `src/16`: dietro la schermata i materiali si preparano appena ci sono i corpi, senza aspettare i volti (vale per tutte le scene preparate).
- `src/16`: finché il velo è chiuso l'arrivo resta al suo primo istante. Prima camminava sotto il velo, altri volti entravano nel quadro e
  l'attesa si allungava (una prova su cinque: 7,9 s).
- `src/16`: la seconda passata sui materiali è a fette corte: gli autografi fermavano la Home 1,6 s, ora 0,9 (prima del giro 1,3).
  Mentre un'altra scena si sta aprendo davanti, la preparazione aspetta.
- Chiudendo il pullman, il gioco di prova svuotava anche il testimone del ritiro già montato e la camera dava errore
  (`apertura-3d-3341`, `ritiro-foto-3338`): ora lo lascia stare. Solo al banco, nel gioco quel testimone non esiste.
- Rosso `__CPM_NO_G3498`. Testimone `__CPM_W3441[k]` con in più `corpi` (materiali pronti) e `misure` (prima e dopo l'apertura).

## Dopo
| | prima | dopo |
|---|---|---|
| pagina del ritiro senza campo | 5,87 s | 0,34 s |
| scena pronta dietro la Home | mai entro 41 s | 11-13 s |
| fermo più lungo della Home mentre si prepara | — | 1,0-1,1 s |

Stessa scena e 13 corpi nei due bracci, foto confrontate. Se si parte prima che sia pronta, resta da aspettare solo il volto inquadrato.

## Limiti
- Tempi del banco: sul telefono vero non misurato.
- Il viaggio in pullman prima della pagina dura ~16 s sul banco e non è stato toccato.
- Spento sotto 4 GB di memoria, come le altre scene preparate.

Guardiano `npm run pronta-3498` (verde e rosso), righe `src/16` e `src/18` della MAPPA.

Il ramo contiene i giri 3463-3465 (f673c8d8): per la perdita di memoria della controluce resta una correzione sola, `_vesteLuce3463`.

## Trovato lungo la strada
- `ritiro-489` è rosso anche su main 793, con gli stessi due motivi (volto di Cosimo Bianco 12,8 fuori soglia; il preparatore giudicato come un giocatore).
- Toccando «Avvia Stagione» la pagina si ferma 1,5-1,9 s mentre si monta il pullman, anche senza questo giro: è il prossimo pezzo.
