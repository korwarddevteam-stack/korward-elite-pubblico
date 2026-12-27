# Giro 3117 · PO-3344 — Le gambe dei tifosi seduti fuori dai gradoni (ritiro)

**Difetto** (trovato con raggi lungo gambe e braccia contro gli oggetti fermi): gli otto tifosi seduti sulla tribunetta del ritiro avevano polpacci e talloni dentro il cemento; si vedevano ginocchia mozzate e punte delle scarpe che uscivano dalla base.

**Causa.** Il corpo era messo 24 cm troppo indietro: tallone 17 cm dentro la faccia del gradone.

**Correzione** (src/16, una posizione): seduti sul bordo. Rosso `__CPM_NO_G3117`.

| ossa, caso peggiore su 8 tifosi | prima | dopo |
|---|---|---|
| metà polpaccio dalla faccia del gradone | −8,6 cm | +15,4 cm |
| tallone | −16,6 cm | +7,4 cm |
| bacino dentro il bordo | 39,3 cm | 15,3 cm |

**Guardiano** `ritiro-gradoni-3117` (meno di un minuto, riga src/16), verde e rosso confermati.
**Guardata e lasciata:** sala stampa, avambracci dell'eroe; da vicino le mani poggiano sul tavolo e non si vede niente che entra.
**Verdi:** ritiro-gradoni-3117 (verde e rosso), ritiro-489, ritiro-518, ritiro-701, ritiro-968, ritiro-grande-2906, ritiro-viso-3073, mappa-unica, check-src IDENTICO.
**Riparato `ritiro-489`** (braccio rosso973): verde sulla 744, rosso dopo il 3116 perché anche i tifosi hanno la testa pronta e venivano giudicati senza essere fra le teste alterate. Ora giudica solo le teste alterate (12 su 12 fuori soglia); soglie invariate.
**Non girati:** gate, partita-vera, sentinelle, gli altri controlli del ritiro.
