# Giro 1901 · PO-2128 — bordo campo, seconda passata

Richieste di Antonio, 24/12: «spingi tanto sulla grafica soprattutto!» e «Spingi anche sul miglioramento delle prestazioni!».

- **Alberi**: la meta' bassa delle chiome era nera (le normali verso terra prendevano solo il verde del suolo). Ora la luce entra nella chioma: punti quasi neri nella zona misurata dall'87% al 18%.
- **Erba**: un verde piu' caldo e meno da evidenziatore (saturazione 0,66 contro 0,79).
- **Ombre di sfondo**: alberi e fascia della recinzione poggiano a terra; una maglia sola.
- **Costo ripagato**: prima i nuclei delle chiome e poi le foglie, cielo per ultimo, vetro della panchina senza conto della luce, tolta la lastra del tetto vista di taglio.

**Misura** (banco senza scheda grafica, non un telefono; giro migliore di due): un disegno 63,8 ms contro 65,5, chiamate 24 contro 24: pari.

**Guardiano** `bordo-1901` (V-R-R-V), rosso `__CPM_NO_G1901`.

**Verdi**: bordo-1901, bordocampo-876, bordocampo-1029, chioma-bordocampo-1029, rete-sf1, braccia-sf3, lampeggi (bordocampo), mappa-unica, test:logic.
**Rossi, non di questo giro**:
- `bordocampo-1173`: dettaglio del prato 6,98 contro il minimo di 7,10. Uguale sul commit precedente d2b4b924.
- `alberi-1756`: sta sul filo della soglia dei fotogrammi (0,85). Sul commit precedente e' uscito verde con 0,86; qui, col giro 1901 spento nei due bracci, 0,78. E' il costo delle foglie del giro 1756 misurato in fotogrammi al secondo, rumoroso. Non riparato.
Non girata: catena completa.
