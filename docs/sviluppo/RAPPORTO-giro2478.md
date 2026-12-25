# Giro 2478 · PO-2705 — I terrapieni dei campi di paese

**Cosa si vedeva** (camere vere della partita, provino, 384×758): dietro la porta una lastra d'erba liscia, senza gradoni né ringhiera, col muretto davanti verde menta;
gli spettatori ammucchiati in cima, in un angolo, con le file vicine al campo vuote.

**Cause**
- La tela del settore d'erba era una sfumatura sola.
- Il verde del terrapieno (`0x3f6334`) è letto come colore lineare: a schermo diventa menta.
- Il rumore che forma i gruppi di tifosi si sommava dopo il taglio a zero del riempimento: con 1,6% di gente chiesta, le file alte ne ricevevano comunque.

**Cosa cambia** (`src/11`, interruttore `__CPM_NO_G2478`): `gradoni2478` dipinge traverse di legno, erba, terra e scale nella tela che c'era già; ringhiera davanti ai tre terrapieni;
muretto di cemento (vale anche per ferro di cavallo e collina); i gruppi si formano solo dove c'è già gente; sul terrapieno di paese il riempimento minimo è 15%, circa quanto se ne vedeva prima per errore.

**Misure** (`npm run gradoni-2478`): spettatori nella metà bassa 100% / 100% / 91% ai riempimenti 1,6 / 10 / 30% (prima 67 / 61 / 81%); in cima 0 (prima 12 / 5 / 5); righe di stacco nella tela 29 (prima 0).

Foto: `foto-giro2478/prima-dopo.jpg` (sopra prima, sotto dopo; giorno, giorno, notte).

**Non provato**: telefono vero, gate completo, sentinelle.
