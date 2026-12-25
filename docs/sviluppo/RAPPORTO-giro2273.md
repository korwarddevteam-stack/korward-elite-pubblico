# Giro 2273 · tiro del compagno sul palo: la camera resta su di lui e sulla porta

Voce nuova (PO-2500).

- Difetto (partita vera, seme 85, terzo saliente): l'eroe lancia il compagno, che prende il palo. Il pallone torna indietro di circa 20 u e la camera lo segue: il riquadro «Assist servito · legno» compare su un avversario o sul prato vuoto, senza porta ne' tiratore.
- Causa: nello stacco sul compagno (giri 1807/2084) lo sguardo segue il pallone fino in rete; se il tiro non entra continuava a seguirlo.
- Ora, quando il tiro del compagno rimbalza (palo, respinta) la camera torna a guardare lui e la porta. Esito e durata non cambiano, nessun disegno in piu'.
- Codice: `A.f73` nel blocco `_a1807`, `src/12-three-match-view.jsx`. Rosso `__CPM_NO_G2273`.
- Guardiano `palo-compagno-2273`.
- Misura: tiratore e porta nel quadro dopo il rimbalzo, dal 22% al 100% dei fotogrammi.
- Verdi: palo-compagno-2273, compagno-1807, pallone-vista-2084, assist-fuori-2179, vista-compagno-2083, finale-1801, esito-parata-2207, ritmo-1979, mappa-unica, test:logic, quick-gate (rosso una volta su determinism/golden della situazione 0 insieme a un altro guardiano, verde rifatto da solo). Non girato: gate completo.
