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


## Voce nuova: due compagni in campo non hanno mai la stessa faccia
Misurato su 5 stagioni, undici titolari: club con un doppione 124 su 1260 (prima del giro 128); Nazionali 21 su 160 (prima 4), quasi sempre due compagni con lo stesso cognome (20 coppie su 26).
Causa: il volto si sceglie dal solo nome, chi lo chiede non sa in che squadra si gioca; i gruppi nuovi hanno 24 o 48 volti e il cognome ne sceglie il posto. Spostare il posto col nome di battesimo toglie questi casi ma ne crea di piu' fra cognomi diversi (stima: con 48 volti scelti a caso oltre un doppione per squadra).
Perche' non e' stata fatta qui: serve passare la squadra a figurine, teste 3D, tabellini e carriere salvate insieme, altrimenti lo stesso giocatore cambia faccia da una schermata all'altra. In alternativa: altri volti nuovi per quei gruppi, o cognomi mai ripetuti nelle rose delle Nazionali (cambierebbe nomi nelle carriere gia' cominciate).
