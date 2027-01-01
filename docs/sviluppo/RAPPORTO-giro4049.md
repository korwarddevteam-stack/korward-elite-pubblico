# Giro 4049 · PO-4276: il volto segue la nazione
Voce nuova: volti, carnagione e capelli dei giocatori secondo la nazione (Antonio, 31/12/2026: «Volti secondo la nazione, te lo stavo per chiedere!»; 1/1/2027: «procedi»).

- Causa: il volto era un sorteggio sul nome fra tutti i 930 ritratti, senza guardare la nazione.
- Ora ogni ritratto ha un gruppo d'aspetto dato a vista (`VISTA4276`, src/01) e ogni gruppo di nomi ha piu' aspetti con un peso (`PESI4276`): nessun Paese ha una faccia sola. I pesi sono una scelta di gioco, non una statistica.
- La nazione si ricava dal nome dentro `voltoId23`, punto unico di figurine 2D e teste 3D: stesso volto ovunque, anche da compagno e da avversario.
- Nomi propri per Messico, Colombia/Venezuela (`caraibico`) e Ecuador/Perù/Bolivia (`andino`): prima usavano quelli argentini. Le rose di Messico e Colombia cambiano nome, anche nelle carriere gia' cominciate.
- Carriere gia' cominciate: `player.volti4276` (campo additivo, nessun salto di SAVE) elenca i nomi conosciuti il giorno dell'aggiornamento e quelli tengono la faccia di prima. L'eroe non passa di qui.
- Guardiano `volti-nazione-4049`, rosso `__CPM_NO_G4049`.
- Limite: due compagni con lo stesso cognome possono avere lo stesso viso (il caso c'era gia'). I commissari tecnici non sono toccati.

## I 96 volti nuovi
- 1101-1148 Giappone e Corea (gruppo A), 1149-1172 Messico e Ande (gruppo I), 1173-1196 Marocco ed Egitto (gruppo R). Generati dal PC di Antonio con `tools/ritratti/asia-4276.py`, costo totale calcolato 1,32 $. Persone inventate.
- Peso: 1,5 MB di ritratti e circa 8 MB di teste cotte, scaricati uno alla volta quando servono; all'avvio cresce solo l'indice (circa 8 KB).
- Teste cotte nel repo privato degli asset, stesso nome di ramo: i due rami vanno uniti insieme.
- Lettura del viso: `tools/teste-467.py` prendeva spesso le sopracciglia per occhi. Dai volti 1101 in su occhi e bocca vengono da `volti-488.json`; quelli di prima sono identici.
- «rasati ai lati» nel catalogo faceva una testa rasata in 3D: per chi ha i capelli sopra si scrive «sfumati ai lati». «lunghi» fa il caschetto.
- 1118 e 1142 erano tinti chiari con la radice nera: in 3D la chioma restava bucata, ora sono scuri anche nel ritratto.
- volti-crea-3758 e' rosso (numeri sulle maglie, 0 su 0) ed e' rosso uguale senza i volti nuovi.
- pelle-240 e' rosso solo sulla parata del pullman, con gli stessi visi e gli stessi numeri anche sulla base (mediana 7,3 contro 7,7, soglia 6).

## Manca
Antonio ha approvato i 96 volti il 1/1/2027 alle 20:25 («Sì, mettili tutti»). Esce dopo la produzione.
Con il torneo sudamericano (ramo g7c5t8): dopo l'unione, in ALIAS_NAZ713 Ecuador, Perù e Bolivia puntano ad `andino`, Venezuela a `caraibico`; Paraguay resta sull'Argentina.


## Giro 4146 · PO-4373: due titolari non hanno la stessa faccia
Coi volti per nazione gli undici di Nazionale con due facce uguali erano saliti da 4 a 21 su 160 (stagioni 1-5), quasi sempre due compagni con lo stesso cognome.
64 nomi, trovati girando tutte le rose delle stagioni 1-20, prendono un volto piu' avanti nello stesso gruppo d'aspetto: tabella `SALTI4146` in src/01 (1 KB), rifatta con `node tools/volti-doppi-4146.mjs --scrivi`.
Misura sulle stagioni 1-20: Nazionali da 106 a 0 su 640, club da 467 a 404 su 5040. Nessun nome cambia; chi e' gia' conosciuto in una carriera tiene la sua faccia.
Limiti: nei club restano doppioni (8% degli undici); nelle carriere gia' cominciate le facce conosciute non si spostano. Chi cambia volti, nomi o Nazionali rifa' la tabella: il guardiano volti-nazione-4049, prova F, diventa rosso. Rosso `__CPM_NO_G4146`.
