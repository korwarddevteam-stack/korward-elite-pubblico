# Giro 2710 (PO-2937) · Il cross del compagno per il terzo uomo

**Nota di versione:** quando un compagno crossa per un altro compagno, tiene il pallone a terra finché serve e poi lo mette sulla testa, senza farlo galleggiare o scattare.

- **Causa misurata:** il pallone seguiva l'avanzamento dell'uomo che correva: in una scena galleggiava per 3 secondi a 3-5 u/s, in altre spariva a terra e saltava sulla testa a 48 u/s.
- **Correzione** (`src/12`, rosso `__CPM_NO_G2710`): palla a terra vicino a chi l'ha ricevuta, cross di 0,4-1,1 s che parte quando l'uomo è a tiro, attesa del colpo di testa finché il pallone non c'è (massimo 20 u/s nel tratto finale).
- **Misura:** massimo prima della testa 20 u/s (prima 48).
- **Guardiano:** `pallone-naturale-2543`, parte D. Il braccio rosso di `consegna-1892` ora spegne anche questo giro.
