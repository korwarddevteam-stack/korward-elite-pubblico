# Giro 2417 · PO-2644 · Il ritiro pre-stagione cambia col club

Seguito dei giri 2413-2416 (sala stampa, zona mista, spogliatoio, uffici). Idea nostra, non parole di Antonio. Un solo rosso per tutto il blocco: `window.__CPM_NO_G2413`.

- **Piccolo** (prestigio fino a 57 e Primavera): prato ingiallito e consumato, linee sbiadite, pensione a due piani con BAR CUCINA, steccato e capanno degli attrezzi, transenna di legno, gazebo chiaro, sei curiosi in piedi, sei cartelloni, niente torri faro, pulmino al posto del pullman.
- **Medio** (58-77): il ritiro di prima.
- **Grande** (da 78): prato tagliato a scacchi, resort a cinque piani, tribuna coperta nei colori del club, bandiere, torretta per le riprese, palazzina «Centro sportivo», vasche del ghiaccio e frigo dietro il gazebo.
- In tutti: il telo del gazebo ora poggia sui pali (era un rombo, gli angoli stavano fuori).

Il paesaggio del posto (monti, lago, mare, pini…) resta quello di prima e si somma al livello del club. I corpi e i gesti non sono stati toccati.

## Costo (356 px, migliore di due giri)
| | chiamate | triangoli | un disegno |
|---|---|---|---|
| prima | 307 | 315.309 | 86,9 ms |
| piccolo | 200 | 227.979 | 72,5 ms |
| medio | 307 | 315.309 | 88,5 ms |
| grande | 308 | 320.205 | 93,3 ms |

Il grande costa 1 chiamata e l'1,6% di triangoli in piu'; il tempo e' dentro la tolleranza del controllo (15%).

## Controlli
Verdi: ritiro-2417 (nuovo, verde e rosso), ritiro-489, 701, 968, 971, 1029, 1182, 1514, 1774, 1905, 1911, ritiro-corpi-2221, ritiro-quadro-2227, volti-ritiro-2228, pallone-ritiro-2286, design-system, mappa-unica. passo-ritiro-2343: rosso una volta su questa versione e una volta sulla 7.999.708 (il braccio rosso a volte non cade), verde alla ripetizione.
Rosso gia' sulla 7.999.708: riposo-2287 (mani sulle cosce), corretto dal giro 2348 in arrivo.
`ritiro-1774` ora misura gli alberi nel ritiro medio: nel grande la tribuna ci sta davanti.
Non girato qui: ritiro-518 (oltre 9 minuti), lo gioca GitHub.
