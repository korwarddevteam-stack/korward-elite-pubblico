# Giro 2159 · PO-2386 — via le ombre sporche da guancia e mandibola

**Difetto.** Da vicino, di tre quarti: strisce grigio-verdi dalla guancia al mento, chiarori accanto al sopracciglio, macchioline scure su guancia e tempia, un'ombra scura accanto al mento.

**Causa.** Sono i bordi del ritratto: il riflesso grigio dello sfondo di studio, l'orecchio e la basetta visti di taglio, l'ombra sotto la mandibola. L'accordo della luce (giro 474) corregge la tinta solo dove il pixel somiglia già a pelle, quindi lì non arrivava.

**Correzione** (`src/16`, `_pulisci2159`, usata nella composizione e nella cucitura dei lati). Al bordo del ritratto un colore meno rosso della pelle, a pari luce, prende la tinta della pelle; i punti scuri isolati salgono al tono della pelle. Mai su capelli, sopracciglia e barbe (il catalogo dice chi ha la barba). Interruttore `__CPM_NO_G2159` (aggiunto a `_firma502`).

**Misure** (`npm run guance-2159`, 40 teste a passo fisso, quota di pelle grigia al bordo del viso)

| | prima | dopo |
|---|---|---|
| teste oltre 2,2 % | 21 | 1 |
| peggiore (figurina 84) | 17,1 % | 3,1 % |

Nessun programma grafico nuovo, nessuna memoria in più; il conto si fa solo durante la preparazione della testa (tempo in più non misurato a parte).

**Prove verdi:** guance-2159, teste-470 (tutti i bracci), teste-488, volto-478, teste-568, visi-493, pizzetto-667, ricci-2090, fili-2111, rasati-2112, tempia-2089, mappa-unica, tempia-2158. teste-502: rosso una volta sui tempi (3 prove insieme sul banco), verde al secondo giro.
`tempia-2089` spegne il 2159 nei due bracci: il 2159 toglie da solo la macchia e il rosso non si vedeva più.
**Rosso già prima:** attaccatura-414 di notte (mister 6,9 e vice 6,1 contro 5).
**Non girati:** gate completo, partita-vera, sentinelle (al treno).

Foto: `giro2159-prima-dopo.jpg` (sopra prima, sotto dopo).
