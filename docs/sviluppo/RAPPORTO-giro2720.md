# Giro 2720: quando la finta non riesce si vede chi va via col pallone

Voce nuova (PO-2947): dopo un dribbling fallito restano nel quadro l'avversario col pallone e l'eroe che lo insegue.

- **Sintomo** (partita vera, seme 192 hl 2, Centrocampista, pioggia): per circa 2,5 s si vedeva l'eroe da solo che correva sul prato; avversario e pallone fuori quadro.
- **Causa**: il finale delle azioni d'attacco fallite (giro 1803) segue solo l'eroe e parte 0,6 s dopo il riquadro dell'esito. Il giro 2640 aveva corretto lo stesso difetto solo per gli interventi difensivi.
- **Correzione**: src/12, blocco O9: la camera del giro 2640 vale anche per i dribbling falliti negli highlights normali, e parte appena il pallone e' a piu' di 4 u dall'eroe. Nessuno stacco, durata invariata. Nei momenti che contano resta il viso dell'eroe.
- **Misura**: eroe e pallone insieme nel quadro negli ultimi 1,9 s: 0 -> 1,00. Visto anche al banco su gi30.
- **Guardiano**: `npm run finta-persa-2720`; rosso `__CPM_NO_G2720`.
- Rifatti e verdi: saltato-fuga-2640, duello-davanti-2495, fallita-1803, inseguimento-1495, intercetto-prato-2637, mappa-unica. Non girato: gate completo (lo fa il treno).
