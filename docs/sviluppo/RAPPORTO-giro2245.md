# Giro 2245 · PO-2472 — Prima l'estate, poi il ritiro

Origine: test critico sulla 7.999.698 (Antonio, 25/12: «Prendi spunto dal test critico e correggiamo / evolviamo il gioco»).

**Difetto.** Nell'apertura veloce usciva «Ritiro concluso: 11 giorni a Lago Sereno» e solo dopo la domanda «Il campionato è finito e il ritiro è
ancora lontano. Come passi l'estate?». Anche nel diario il ritiro stava prima dell'estate.

**Causa.** L'elenco dei passi è già in ordine (estate, ritiro, …) e «Completa» lo segue. «Veloce» chiudeva subito i sei passi automatici, ritiro
compreso, e lasciava per ultima l'estate, che è una scelta vera.

**Correzione.** Con «Veloce», se c'è l'estate la si chiede prima, poi arriva la schermata unica. «Completa» non cambia. Nessun tocco in più.

**Misura.** Le quattro estati, un giocatore di partenza: morale, forma, fatica, fiducia, intesa e attributi finali identici prima e dopo, e
identici a «Completa» (al netto del morale +2 della conferenza, che «Veloce» chiude nello stesso colpo).

**Controlli.** `estate-ritiro-2245` (verde e rosso), `apertura-425`, `apertura-1430`, `estate-851`, `primavera-2244`, `settimana-2243`,
`career-invariants`, `save-compat`, `test:logic`, `mappa-unica`, `tripath`. **Non girati:** catena completa, sentinelle, `partita-vera`.

Rosso `__CPM_NO_G2245`. Foto: `estate-ritiro-2245-384.jpg`.
