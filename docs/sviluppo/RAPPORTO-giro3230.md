# Giro 3230 (PO-3457) - L'arbitro entra in campo col suo viso

Nato dal controllo `teste-502` rosso di notte (volti pronti all'ingresso in campo). Le cause erano due.

1. **Difetto vero.** L'arbitro era l'unica persona in campo fuori dalla lista dei volti da preparare, sia nella Home sia nel prepartita. Entrava col viso generico e lo cambiava circa 10 s dopo.
   Ora e' nella lista, subito dopo i ventidue (`arbitro3230` in src/16, usata da `nomiPartita2356` e dal prepartita in src/15). Il volto si preparava comunque: cambia solo quando.
   Nell'inquadratura d'ingresso del telefono l'arbitro e' lontano: il guadagno si vede poco li', di piu' quando la ripresa gli va vicino.
2. **Controllo.** `teste-502` dava 20 s per preparare 25 volti da circa 1 s l'uno: ne passavano 16-19 secondo il carico (54-60 volti su 73, soglia 60). Ora 30 s, soglie uguali.

| partita vera, attesa 30 s nel prepartita | prima | dopo |
|---|---|---|
| volti pronti all'ingresso | 70 su 73 | 73 su 73 |
| viso dell'arbitro | fra 6 e 18 s dopo | subito |

Guardiano `arbitro-pronto-3230` (~70 s, due bracci insieme), rosso `__CPM_NO_G3230`.

Verdi: teste-502 (5/5 e rosso 3/3), casa-2356, volti-nuova-3017, volti-casa-3013, chi-conta-3228, viso-sempre-3227, mappa-unica.
Non girati: gate completo, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
