# Giro 2723: sulla fascia non si vede piu' il retro dei cartelloni

Voce nuova (PO-2950): con la camera oltre la linea laterale i pezzi di bordo campo di quel lato non si disegnano.

- **Sintomo** (partita vera, seme 214 hl 3, Attaccante, «Doppio passo e cross»): nella parte bassa del quadro c'erano una scritta al contrario, il retro scuro dei cartelloni e la testa del guardalinee.
- **Causa**: con l'eroe a 7 u dalla linea la camera sta 5 u dietro i cartelloni e li inquadra da dietro.
- **Correzione**: src/12, subito prima del disegno: negli highlights, finche' la camera e' oltre 34,6 u dal centro, cartelloni, strisce luminose, nastro e guardalinee di quel lato si spengono e si riaccendono al fotogramma dopo. La camera non si sposta, si disegna qualcosa in meno. Spento durante lo stacco sul guardalinee (giro 1999).
- **Misura**: fotogrammi col bordo campo in mezzo: 169 su 202 -> 0.
- **Guardiano**: `npm run retro-cartelloni-2723`; rosso `__CPM_NO_G2723`.
- Rifatti e verdi: bandierina-1998, stacco-guardalinee-1999, tunnel-285, mezza-via-2178, mappa-unica. Non girato: gate completo (lo fa il treno).
