# Giro 2782: cross dove non arriva nessuno, si torna subito sull'eroe

Voce nuova (PO-3009): se sul cross dell'eroe non c'e' un compagno vicino al pallone, la camera torna subito sull'eroe.

- **Sintomo** (banco, situazione 148 «Scatto in profondità e cross basso», «Occasione creata!»): per oltre un secondo si vedeva solo il pallone fermo sul prato.
- **Causa**: il finale dei cross (giro 1802) aspetta un secondo per mostrare chi raccoglie; qui non raccoglie nessuno.
- **Correzione** (src/12, finale dell'eroe): nessun compagno entro 6 u dal pallone e occasione creata → stacco dopo 0,1 s. La camera sta dietro l'eroe, verso l'area dove ha messo il pallone, e resta ferma: davanti gli girava attorno per 2 s, perche' lui si volta.
- **Guardiano**: `npm run cross-vuoto-2782` (6 fotogrammi col solo pallone contro 33); rosso `__CPM_NO_G2782`.
- **Resta**: la frase dell'esito dice «mischia in area» anche quando in area non c'e' nessuno (testi, non toccati qui).
- Non girato: gate completo.
