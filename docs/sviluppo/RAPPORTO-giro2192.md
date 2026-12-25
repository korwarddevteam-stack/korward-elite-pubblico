# Giro 2192 · PO-2419 — riparazione di postura-1334 (rosso su main 694)

Ramo `claude/project-thread-f035q9`. Tocca solo il guardiano `tests/visual/postura-1334.mjs`; il gioco non cambia.

## Causa misurata
- Il gelo del giro 1334 e' esatto: a ogni gelo la matrice di spine_02 e del bacino coincide con il prodotto della catena vera
  delle ossa fino alla scena (0 differenze su 1.254 geli, sonda di banco). Fra un fotogramma e l'altro nessun antenato e' stantio.
- Il guardiano rigioca `_corrPostura23` due volte dalla stessa posa (gelo acceso e spento) e pretende ossa identiche. Ma lo stesso
  braccio due volte (verde contro verde) gia' non esce identico: scarto 1,5e-6 - 4e-5, tutto su braccia, avambracci, torsioni e mani.
  Con `__CPM_NO_G146` lo scarto va a 0: la differenza nasce dentro `_spalle146`, nei gomiti e polsi del giro 1875
  (`_gomito1875` / `_polso1875`), che si ammorbidiscono col tempo (`performance.now`) e ricordano il fotogramma prima
  (campi f, p, t, tp nel riposo `r1875`, reso non enumerabile dal giro 1952: la foto del guardiano non lo vedeva piu').
- Seconda falla della foto: `cl` clonava anche gli oggetti 3D messi in userData (`n1618`, la nocca dell'applauso del giro 1618),
  rimettendo nell'osso una copia staccata.

## Riparazione (solo guardiano)
- La foto salva e rimette anche lo stato f/p/t/tp del riposo 1875; l'orologio resta fermo durante i due giri.
- Gli oggetti 3D in userData si rimettono per riferimento, non clonati.
- Prima del braccio rosso le matrici del corpo si rinfrescano (la foto rimette le ossa locali, non le matrici).

## Esito
- Verde 3 su 3: scarto ossa 0, matrici stantie 0, tempo verde/rosso 0,41 (tetto 0,6).
- Rosso `CPM_ROSSO1334=1`: rosso (tempo 1,06, matrici stantie 5,2e-5).

## Voce nuova (non toccata)
`hand.userData.n1618` e' un osso in userData enumerabile: contro la regola del giro 1952 (Object3D.copy lo passa a JSON). Oggi
`copie-1952` non vede copie fallite, quindi non costa; da spostare in `_nc1952` alla prossima occasione.
