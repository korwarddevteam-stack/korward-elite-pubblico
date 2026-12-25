# Giro 2708 (PO-2935) · Il cross arriva sulla testa senza lo scatto finale

**Nota di versione:** sui cross e sulle punizioni tese il pallone vola a velocità regolare e arriva sulla testa di chi colpisce, senza scattare all'ultimo.

- **Causa misurata:** il pallone volava verso un punto fisso e negli ultimi fotogrammi correva alla testa dell'uomo a 38-48 u/s.
- **Correzione** (`src/12`, rosso `__CPM_NO_G2708`): il volo punta dall'inizio al punto d'incontro previsto con l'uomo che arriva. «Cross basso teso» resta basso (1 m). Sulla punizione il finale sull'eroe non aspetta più 4,5 s dietro al compagno.
- **Misura:** massimo fino alla testa 28,8 e 29,4 u/s (prima 42,4 e 35,7).
- **Guardiano:** `pallone-naturale-2543`, parte B. Aggiornato `cross-piazzato-2137`.
