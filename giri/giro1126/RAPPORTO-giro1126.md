# Giro 1126 (PO-1357, numero provvisorio) — tiri-726: il tiro fuori del compagno restava davanti alla linea di fondo

**Dal treno notturno:** tiri-726 rosso, «rosso741: solo 1 pali in scena: non giudicato». Sul banco il braccio rosso741 ha 7 pali su 7
(non riprodotto: sul runner i pali provocati non sono arrivati in scena). Ma sul banco il braccio VERDE era rosso: «mostrati come deciso
5 su 6 (pavimento 85%)».

**Difetto vero (misura-726, seme 1234, ripetibile):** tiro del compagno deciso «fuori» da lontano: il pallone si avvicinava al punto
(x 49,4) col freno a frazione costante per fotogramma e a fine volo (u 1, 0,80 s) restava dov'era: **fermo a x 48,22, 0,4 u davanti alla
linea di fondo**, 6 u di lato dal palo. Il tiro fuori che non esce. Stesso difetto che il giro 741 aveva tolto al palo.

**Correzione (src/12, ramo `_m298==="wide"`):** il passo e' il maggiore fra il freno di prima e quello che porta al punto entro la fine
del volo (`aDt / tempo che resta`). Da vicino non cambia nulla. Rosso `__CPM_NO_G1126`.

**Misura:** seme 1234 prima 48,22 «altro», dopo 49,4 «fuori»; tutti i tiri fuori a 49,4.

**Guardiano tiri-726:** verde ora pretende anche TUTTI i tiri fuori oltre la linea di fondo (x >= 48,6); nuovo braccio `rosso1126`
(solo tiri fuori, `__CPM_NO_G1126`): almeno uno davanti alla linea su almeno 4. `misura-726` scrive `oltreFondo` nel riepilogo.
Esito: verde 6 su 6 mostrati come deciso · rosso 0 · rosso741 0 pali sul legno su 7 · rosso1126 1 su 7 davanti alla linea → ✅.
test:logic 51/51, mappa-unica 0. Il codice di gioco cambia: serve un numero di versione dal treno.
