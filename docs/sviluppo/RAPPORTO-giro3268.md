# Giro 3268 · PO-3495 · Le braccia di chi abbraccia non scattano più

**Nota di versione:** nella festa del gol le braccia dei compagni che abbracciano si muovono con continuità, senza scatti.

## Misura e causa
Rotazione dell'omero fra due fotogrammi, scene riuscite: fino a 145 gradi in un trentesimo di secondo quando il compagno entra o esce dalla posa dell'abbraccio.
La posa delle braccia si accendeva e spegneva di colpo sopra la corsa.

## Correzione (src/12, rosso `__CPM_NO_G3268`, guardiano `braccia-festa-3268`)
Finché un compagno è nella festa e per 0,5 s dopo, le braccia girano al massimo a 12 rad/s (stesso limitatore del giro 1713).
Dopo: massimo 34 gradi per fotogramma; col rosso 148. Soglie: verde ≤ 45, rosso ≥ 90.
