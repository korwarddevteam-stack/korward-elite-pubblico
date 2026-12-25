# Giro 2722: quando l'avversario salta l'eroe la camera lo segue subito

Voce nuova (PO-2949): sul contrasto perso non si aspetta piu' il riquadro dell'esito per spostare la camera.

- **Sintomo** (partita vera, seme 202 hl 1, Centrocampista, tramonto, «Contrasto pulito senza fallo»): per circa un secondo chi andava via col pallone stava tagliato sul bordo destro e l'eroe solo a sinistra.
- **Causa**: la camera del giro 2640 partiva solo a esito dichiarato.
- **Correzione**: src/12, blocco O9: parte appena il pallone e' a piu' di 4 u dall'eroe, come il giro 2720 per la finta. Solo highlights normali, nessuno stacco, durata invariata.
- **Misura**: pallone lontano dal bordo ed eroe nel quadro fra 0,45 e 1,05 s dopo il salto: 0,2 -> 1,00.
- **Guardiano**: `npm run saltato-subito-2722`; rosso `__CPM_NO_G2722`.
- **Riparato** `finta-persa-2720`: la stessa azione finisce in due modi (pallone a 7 o a 11 u) e il braccio rosso usciva 0,5 una volta su due. Ora il rosso si giudica sugli ultimi 0,7 s; verde e soglie invariati.
- Rifatti e verdi: saltato-fuga-2640, finta-persa-2720 (3 volte), contrasto-1978, difesa-persa-1975, saltato-prato-2491, duello-davanti-2495, intervento-1800, finale-1801, mappa-unica. Non girato: gate completo (lo fa il treno).
