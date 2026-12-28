# Giro 3467 · PO-3694 — «Ci siamo quasi» restava 12 secondi sopra una scena gia' pronta

Errore nato col giro 3441 e online dalla 7.999.792. In `_velo1029` (src/16) la variabile `_at41` era dichiarata dentro il ramo delle scene col velo e letta fuori: nelle scene senza volti da aspettare ogni disegno dava errore, il `catch` vuoto lo nascondeva e la riga che toglie la schermata d'attesa non veniva raggiunta. La toglieva solo il limite di 12 secondi.

- Trovato perche' `gala-1175` e `gala-1757` erano rossi anche sulla 793 senza le mie modifiche e verdi sulla 791.
- Prima: schermata tolta a 12,9 s, scena pronta a circa 6. Dopo: tolta al secondo disegno.
- Censimento, una scena per famiglia (8): colpita la serata dei premi; le altre 7 hanno il velo e non erano toccate alla prima apertura. Non ho misurato le scene che saltano il velo perche' i volti sono gia' pronti: seguono lo stesso ramo, quindi erano esposte.
- Rosso `__CPM_NO_G3467`, guardiano `attesa-3467` (e `:rosso`), riga src/16.
