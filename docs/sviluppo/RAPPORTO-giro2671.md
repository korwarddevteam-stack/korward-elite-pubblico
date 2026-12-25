# Giro 2671 / PO-2898: fiducia del mister uguale in Home e nel Club, e tre controlli rossi chiusi

| Controllo | Chi sbagliava | Che cosa è cambiato |
|---|---|---|
| `coerenza-235` | gioco e controllo | **Gioco:** nel Club, riquadro «Allenatore», la fiducia era una barra sottile (rossa a 61/100 col club rosso); ora ha le cinque tacche della Home. Rosso `__CPM_NO_G2671`. **Controllo:** la popolarità sta solo in Home (giro 2550) e, se torna nel Club, è un rosso; il titolo della testata deve stare fermo dentro due gruppi, Club e Carriera (senza la riga del club, giro 2549) e le altre sei schede. |
| `autografi-1023` | controllo | Dal giro 2445 la camera parte dal capannello e si stringe apposta su chi firma. Il controllo contava i tifosi a camera già stretta (2 su 8). Ora li conta nel primo secondo di scena (8 su 8) e nella foto; soglia invariata, 7 su 8. |
| `revisione-1775` | controllo | La luce sul palco della beneficenza era letta su una foto a tempo fisso: velo nero, un tifoso chiaro davanti, o il punto di lato fuori dallo schermo (rapporti fra 0,3 e 26). Ora si ridisegna la scena senza persone da una camera ferma: 1,77 contro 0,99 del rosso, soglia invariata 1,65. Il braccio rosso non riconosceva più anche aereo e firma (superati dai giri 2054 e 2446): ora arma anche quelli, cade su 15 voci su 15 ed è dentro lo script npm. |

Prove verdi: i tre controlli con il loro rosso, `test:logic`, `mappa-unica`, `design-system`, `save-compat`, `ridondanze-2549`, `griglia-mobile`, `career-critical`.
Non girati: gate completo, `partita-vera`.
