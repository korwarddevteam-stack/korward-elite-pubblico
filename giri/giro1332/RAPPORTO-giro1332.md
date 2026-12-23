# Giro 1332 · PO-1559 — «Avanza settimana» in una carriera lunga (solo misura)

Voce: tempo di «Avanza settimana» e delle schermate pesanti in una carriera lunga (coordinatore 22/12, blocco 1330-1339).

## Misura
- Salvataggio stagione 5 settimana 20, processore x4, `__CPM_CAREER.avanza912()` ripetuto: ogni settimana e' UN compito
  da 0,3-0,8 s (media ~480 ms). Profilo CPU: ~85% dentro `simulaPartitaMotore` (la partita dell'eroe simulata, una per settimana).
- Salvataggio stagione 12: a fine stagione (settimana 39) la scena 3D del gala gira di continuo a 55-80 ms a fotogramma col
  processore x4. E' una scena visibile e voluta, non un costo nascosto.

## Prova scartata
- In `creaMotorePossesso` (src/14) `Math.hypot` sostituito con `Math.sqrt`: risultati identici su 120 partite, banco del motore
  0,915 del tempo. Ma l'avanzamento vero non cambia (479 contro 483 ms): guadagno sotto il rumore, quindi **tolto**. Nessun codice.

## Esito
Nessun difetto da correggere: la settimana costa quanto la partita simulata, che e' il lavoro vero. Nessun commit di gioco.
