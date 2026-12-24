# Giro 1977 / PO-2204 — Un'inquadratura diversa a ogni gol

**Voce nuova:** ogni gol dell'eroe aveva la stessa ripresa dell'esultanza (tre quarti a 4,1 u, altezza petto): nella stessa partita il secondo sembrava il primo.

**Cosa cambia** (src/12, ramo dell'esultanza da solo): quattro riprese che girano, una per gol: 0 primo piano (giro 1700) · 1 camera a mezzo metro dal prato, l'eroe contro gli spalti ·
2 dal primo piano la camera arretra bassa e scopre lo stadio · 3 giro lento attorno a lui (verso e ampiezza scelti per non finire contro cartelloni e linea di fondo).
Da quale si parte dipende dalla settimana. Nessun replay, nessun disegno in piu' per fotogramma.

**Difetto trovato e corretto:** quando lo stacco nero arrivava a esultanza gia' cominciata, dal nero si riapriva sulla regia larga e la camera rientrava di corsa sull'eroe
(gi1 e gi55: altezza nel quadro 0,22 -> 0,72 -> 0,50 in due decimi). Ora dal nero si riapre gia' sull'eroe.

**Misure** (7 gol al banco per 4 riprese, 384x758): eroe sempre al centro, altezza 0,31-0,59; ripresa 1 a 0,43 u, ripresa 2 arretra del 30%, ripresa 3 gira 1,13 rad (gi61).

**Guardiano** `npm run gol-diversi-1977` (verde + rosso `__CPM_NO_G1977`, circa un minuto). `festa-libera-1806` ora tiene la ripresa fissa (`__CPM_VG1977=0`): col giro delle riprese il rosso
a volte non cadeva; soglie invariate.

**Verdi:** primo-piano-1700, festa-libera-1806, esultanza-fronte-1413, ginocchia-1406, test:logic, mappa-unica. `esultanza-avversari-1414` rosso una volta (2,13 u contro 2,2) e verde alla ripetizione.
**Rosso gia' noto prima del giro:** `esultanza-656` «nessuno davanti all'eroe» (quota media 0,052 e 0,046 contro 0,03): esultanza col coro, ramo non toccato qui.
**Non misurabile qui:** la fluidita' su una scheda grafica vera.
