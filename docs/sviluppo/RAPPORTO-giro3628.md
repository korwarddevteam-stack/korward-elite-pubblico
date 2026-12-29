# Giro 3628 · PO-3855 — toccato «Firma» la scena pronta non si butta più

**Difetto nato col giro 3598** (una scena alla volta), trovato dal robot e da `pronta-3562`, che nel 3598 non era stato rifatto. La firma aspetta il suo turno un disegno dopo la finestra dell'offerta; in quel disegno non risultava più chiesta e la copia già pronta si buttava. Si guardava il caricamento da capo.
Banco CPU x2, dal tocco: 4,0 e 5,5 s prima, 0,3 e 0,45 s ora.
Finché la firma è in corso vale la richiesta di prima. Rosso `__CPM_NO_G3628`; il controllo è quello del 3562 (`pronta-3628:rosso`).
Non girati: gate completo, partita-vera, mappa intera. Telefono vero non provato.
