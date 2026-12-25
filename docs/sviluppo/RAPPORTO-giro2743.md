# Giro 2743: chi porta via il pallone non copre piu' l'eroe

Voce nuova (PO-2970): dopo il duello perso il finale mostra eroe e avversario affiancati.

- **Sintomo** (partite vere, semi 218 e 220): nel finale l'avversario col pallone stava davanti all'eroe e lo nascondeva.
- **Causa**: la camera era quasi sulla retta fra i due (0,14 rad).
- **Correzione** (src/12, blocco del finale): il lato si apre quanto serve perche' fra i due restino circa 9 gradi visti dalla camera (fino a 0,5 rad). Solo highlights normali; distanza e altezza non cambiano.
- **Misura**: gradi fra eroe e pallone dal punto scelto per la camera, mediana 4,6 -> 8,8.
- **Guardiano**: `npm run coperto-2743` (seme 220, quarto highlight); rosso `__CPM_NO_G2743`.
- Rifatti e verdi: saltato-fuga-2640, saltato-subito-2722, finta-persa-2720, duello-davanti-2495, difesa-persa-1975, viso-finale-2636, saltato-prato-2491, mappa-unica. Non girato: gate completo.
