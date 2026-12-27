# Giro 3087 · PO-3314 — a inizio stagione col presidente si parla davvero

**Richiesta (Antonio, 27/12 00:05):** «Con il presidente all'inizio ci devo parlare davvero.»

**Causa.** Il passo del presidente era un foglio da leggere con un solo tasto, «Capito, Presidente»: nessuna domanda, nessuna risposta, nessun effetto.

**Che cosa cambia.**
- Tre domande, una alla volta, con tre risposte ciascuna. Dopo ogni risposta il presidente reagisce e l'effetto è scritto.
- Seconda domanda: l'impegno sulla stagione. Parola data, «anche di più» o «un po' di pazienza». L'anno dopo lo ricorda e lo confronta con la posizione vera in classifica (`leagueArchive`): parola +3/−3, di più +5/−6, pazienza +4/0 sul rapporto. Se nel frattempo si è cambiato club non se ne parla.
- Effetti piccoli, su valori che c'erano già (rapporto col presidente, morale, fiducia del mister). In Primavera il rapporto diventa morale. Dove la fiducia del mister è già al tetto dei risultati (`frenoFid2099`) la risposta dà morale.
- Una riga di diario. Sopra il foglio: l'ufficio e il volto del presidente.
- Campo salvato solo quando serve, `pres3087`; nessun cambio di versione dei salvataggi.
- Codice: src/03 (`colloquio3087`, `effetti3087`, `chiudi3087`), src/17 (`Colloquio3087`), src/18 (passo dell'apertura).

**Che cosa non cambia.** Obiettivi della stagione, ordine dei passi, «Veloce: fai tutto tu» (salta il colloquio, senza effetti). Chiudendo a metà si ricomincia dalla prima domanda e non si applica niente.

**Interruttore.** `__CPM_NO_G3087` = foglio di prima.

**Prove.** `npm run presidente-3087`: verde sui 7 casi (384x758, 360x640 col testo grande, PC, promessa mantenuta, promessa mancata, altro club, Primavera), rosso 7 su 7.

**Aperto.** A 360x640 col testo grande, nella seconda domanda, il collegamento «Chiudi» può stare fino a 48 px sotto il bordo; le risposte si vedono tutte. La Primavera è provata alla seconda stagione, non alla prima. Il bilanciamento su carriere lunghe non è stato misurato: non posso confermarlo.
