# Giro 2206 · dopo il tiro parato porta e portiere restano nel quadro

Voce nuova (PO-2433).

- Difetto (test critico sulla 7.999.696, confermato sulla 7.999.697): circa un secondo dopo la parata la camera girava davanti all'eroe. Negli highlights normali, larghi dal giro 2178, restavano lui piccolo e il prato.
- Ora, negli highlights normali, dopo un tiro, colpo di testa, punizione o rigore fallito la camera resta dietro l'eroe, a 11 u sulla retta della porta. Fuorigioco escluso (ha il suo stacco sul guardalinee).
- Nei momenti che contano (primo highlight, rigori, finale in bilico) resta il viso dell'eroe, come prima.
- Codice: finale 1800/1803 in `src/12-three-match-view.jsx` (`O9.g06`). Rosso `__CPM_NO_G2206`. Nessuna attesa in piu', nessun disegno in piu'.
- Guardiano `parata-porta-2206`.
- `murata-2118` era gia' rosso sulla 7.999.697 (il braccio rosso non cadeva piu'): limite reso piu' severo, da 0,4 a 0,34, stessi conteggi. Verde 0, rosso 22.
- Verdi: parata-porta-2206, fallita-1803, finale-1801, palo-2135, spalle-tiro-2114, stacco-guardalinee-1999, fallo-preso-2136, mezza-via-2178, murata-2118, mappa-unica, test:logic, quick-gate. Non girati: gate completo, camera-241.
