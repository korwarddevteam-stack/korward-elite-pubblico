# Giro 2746: contrasto da vicino, la camera sceglie il lato libero

Voce nuova (PO-2973): nel contrasto ripreso da vicino la camera va dal lato dove non c'e' nessuno.

- **Sintomo** (partita vera, seme 231, primo highlight «Chiusura immediata»): in una corsa un compagno passava davanti alla camera e copriva il duello; in un'altra corsa la camera sceglieva il lato opposto e il duello si vedeva.
- **Causa**: con la camera dietro l'eroe i due lati si equivalgono; si guardava solo chi copriva gia' l'eroe, non chi stava per farlo.
- **Correzione** (src/12, finale O9, solo contrasto 1978): conta chi sta entro 2,4 u dalla linea fra eroe e camera.
- **Guardiano**: `npm run lato-libero-2746` (compagno messo dalla prova); rosso `__CPM_NO_G2746`.
- **Limite**: si guarda la posizione al momento della scelta; chi arriva dopo lo gestiscono il 1806 e il 2491.
- Rifatti e verdi: contrasto-1978, contrasto-perso-2761, saltato-prato-2491, viso-finale-2636, mappa-unica. Non girato: gate completo.
