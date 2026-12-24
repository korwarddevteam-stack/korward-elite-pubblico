# Giro 1806 · PO-2033 · Nessuno davanti all'obiettivo nell'esultanza

Voce nuova: nel primo piano dell'esultanza (e nel finale sull'eroe) compagni, avversari o il portiere passavano fra la camera e l'eroe.

**Correzione** (rosso `__CPM_NO_G1806`, src/12): il corridoio camera-eroe, largo 1 u per lato, resta libero. Chi ci entra ne esce di lato a 5 u/s, al massimo 11 u/s.
Fuori dalla regola chi abbraccia l'eroe. Il portiere ha la sua guida: la correzione gli si applica dopo quella e resta ad almeno 1,6 u dall'eroe.

**Misura** (25 situazioni di gol, 4.640 fotogrammi di primo piano): fotogrammi con l'eroe coperto per almeno il 30% da 251 a 73. Passi dei corpi oltre 0,45 u a fotogramma: 101 prima, 109 dopo.

**Limiti**: su gi1 il portiere resta davanti per circa 18 fotogrammi subito dopo il tuffo. Fluidita' su scheda grafica vera non misurabile qui.

**Controlli**: `festa-libera-1806` verde + rosso (1,7% contro 10%), `corpi-portiere-1411`, `primo-piano-1700`, `intervento-1800`, `finale-1801`, `fallita-1803` verdi.
`esultanza-avversari-1414`: il braccio rosso non separa, e non separa nemmeno col 1806 spento.
