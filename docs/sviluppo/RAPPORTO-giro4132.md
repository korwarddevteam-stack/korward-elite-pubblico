# Giro 4132 · PO-4359 · La punizione col pallone sull'asse del campo

- **Sintomo**: `abbraccio-2676` e `vita-2677` rossi su main (gi78, semi 51-52): dopo il gol nessun compagno arriva.
- **Causa misurata**: l'ancora della rincorsa (`_spB0`, src/12) si leggeva con `pallone.z || eroe.z`. Col pallone a z 0 **esatto** (y logica 50) lo zero valeva «manca» e l'ancora diventava l'eroe: a ogni fotogramma lui si spostava rispetto a se stesso, fino a ~125 u/s di lato. A 1,8 s di scena era a 100-137 u dal centro, a fine scena oltre 400; la camera lo seguiva dentro i cartelloni. L'abbraccio mancato era solo la conseguenza.
- **Quanto si vede**: solo con una punizione battuta dall'eroe e il pallone esattamente al centro. I punti del motore hanno un decimale, quelli del catalogo sono interi (qui 1 su alcune decine): stima, raro; in tre partite intere filmate (semi 1-3) non e' capitato. Il rigore ha un'ancora sua e non era toccato.
- **Correzione**: l'ancora prende le coordinate del pallone, zero compreso. Una riga. Rosso `__CPM_NO_G4132`.
- **Trappola trovata prima della consegna**: nel primo fotogramma il pallone puo' essere ancora sul centrocampo (0,0). Il vecchio `||` li' ripiegava sull'eroe per caso; senza, l'eroe partiva da meta' campo con uno strappo di 29 u (`rincorsa-punizione-3888` e `punizione-stile-3890` rossi). Il punto (0,0) vale quindi ancora «pallone non arrivato».
- **Guardiano** `punizione-centro-4132`: eroe al massimo a 4,8 u dal pallone (verde, semi 51, 52 e 63), 133,8 u col rosso sui semi sull'asse; il seme 63 (pallone di lato) e' uguale nei due bracci.
- **Controlli che tornano verdi**: `vita-2677`; `abbraccio-2676` (ora a partenza fissa; il rosso 3214 si prova sul seme 53, soglia invariata: 0,236 col verde, 0,487 col rosso).
