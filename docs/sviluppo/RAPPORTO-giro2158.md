# Giro 2158 · PO-2385 — alla tempia un'attaccatura sola

**Difetto.** Da vicino, su circa metà delle teste, alle tempie restavano ciuffi staccati, insenature di pelle dentro la chioma e, su alcune fronti in ombra, una toppa chiara «a venature».

**Causa.** Davanti (fino a circa 45°) la linea dei capelli viene dal ritratto, di lato dal disegno anatomico: le due linee non si raccordavano. In più la pelle in ombra del ritratto (figurine 60 e 356) veniva letta come capelli.

**Correzione** (`src/16`, `_tempia2158`, dentro la cottura della testa). Per ogni lato e ogni 2° si cerca la quota che separa meglio pelle e capelli, si liscia la linea e la copertura si ricompone attorno a quella; dove cambia, il ritratto cede. La soglia pelle/capelli parte dalla luce misurata sopra il sopracciglio, lato per lato. Rasati: la cima resta quella del giro 2112. Interruttore `__CPM_NO_G2158` (aggiunto a `_firma502`).

**Misure** (`npm run tempia-2158`, 40 teste a passo fisso)

| | prima | dopo |
|---|---|---|
| fuori posto, mediana | 2,93 mm | 1,97 mm |
| teste oltre 3 mm | 19 | 1 (678, stempiatura vera) |

**Costo.** 55-100 ms in più per testa durante la preparazione (non in partita), spezzati in passi di 13 ms al massimo. Nessun programma grafico nuovo, nessuna memoria in più.

**Prove verdi:** tempia-2158, tempia-2089, ricci-2090, fili-2111, rasati-2112, teste-470 (tutti i bracci), teste-488, volto-478, teste-502, teste-568, mappa-unica. **Rosso già prima:** attaccatura-414 di notte (mister 6,9 e vice 6,1 contro 5, stessi numeri).
**Non girati:** gate completo, partita-vera, sentinelle (al treno).

Foto: `giro2158-prima-dopo.jpg` (sopra prima, sotto dopo).
