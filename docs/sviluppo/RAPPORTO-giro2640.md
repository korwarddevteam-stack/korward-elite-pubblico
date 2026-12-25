# Giro 2640: quando l'avversario ti salta si vede anche lui che se ne va

Voce nuova (PO-2867): nel finale di un intervento difensivo fallito restano nel quadro l'eroe e chi porta via il pallone.

- **Sintomo** (segnalato dalla caccia al pallone, 5 azioni su 48; rifatto su partite vere semi 708, 720, 723, 726): l'avversario corre verso la camera, la supera e per circa 2 s resta l'eroe da solo.
- **Causa**: il finale (giri 1975 e 2491) si fermava a 12,5 u davanti all'eroe e guardava solo lui; il pallone finiva 6-10 u oltre.
- **Correzione**: src/12, blocco O9: negli highlights normali la camera arretra davanti a chi porta il pallone (8 u), quasi in linea con l'eroe, e guarda a meta' fra i due. Parte 0,15 s dopo l'esito invece di 0,6. Nessuno stacco, durata invariata. Nei momenti che contano resta il viso dell'eroe, come prima.
- **Misura**: eroe e pallone insieme nel quadro nell'ultimo secondo: 0,2 circa -> 1,00 (seme 723); visti per intero anche i semi 708, 720 e 726.
- **Guardiano**: `npm run saltato-fuga-2640`; rosso `__CPM_NO_G2640`. `saltato-prato-2491` gira col 2640 spento nei due bracci (misura l'attesa di prima).
- Rifatti e verdi: saltato-prato-2491, duello-davanti-2495, difesa-persa-1975, rincorsa-2638, viso-finale-2636, fallita-1803, inseguimento-1495, mappa-unica. Non girato: gate completo (lo fa il treno).
