# Giro 4049 · PO-4276: il volto segue la nazione
Voce nuova: volti, carnagione e capelli dei giocatori secondo la nazione (Antonio, 31/12/2026: «Volti secondo la nazione, te lo stavo per chiedere!»; 1/1/2027: «procedi»).

- Causa: il volto era un sorteggio sul nome fra tutti i 930 ritratti, senza guardare la nazione.
- Ora ogni ritratto ha un gruppo d'aspetto dato a vista (`VISTA4276`, src/01) e ogni gruppo di nomi ha piu' aspetti con un peso (`PESI4276`): nessun Paese ha una faccia sola. I pesi sono una scelta di gioco, non una statistica.
- La nazione si ricava dal nome dentro `voltoId23`, punto unico di figurine 2D e teste 3D: stesso volto ovunque, anche da compagno e da avversario.
- Nomi propri per Messico, Colombia/Venezuela (`caraibico`) e Ecuador/Perù/Bolivia (`andino`): prima usavano quelli argentini. Le rose di Messico e Colombia cambiano nome, anche nelle carriere gia' cominciate.
- Carriere gia' cominciate: `player.volti4276` (campo additivo, nessun salto di SAVE) elenca i nomi conosciuti il giorno dell'aggiornamento e quelli tengono la faccia di prima. L'eroe non passa di qui.
- Guardiano `volti-nazione-4049`, rosso `__CPM_NO_G4049`.
- Limite: due compagni con lo stesso cognome possono avere lo stesso viso (il caso c'era gia'). I commissari tecnici non sono toccati.

## Manca
I 48 volti di Giappone e Corea del Sud (`tools/ritratti/asia-4276.py`, lotto `lotto-asia.json`, numeri 1101-1148): finche' non ci sono, quelle due Nazionali scelgono come prima e il guardiano e' rosso apposta. Vanno approvati da Antonio prima di entrare.
Con il torneo sudamericano (ramo g7c5t8): dopo l'unione, in ALIAS_NAZ713 Ecuador, Perù e Bolivia puntano ad `andino`, Venezuela a `caraibico`; Paraguay resta sull'Argentina.
