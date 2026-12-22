# Giro 1251 (PO-1478) · la scena della partita si prepara già sul pre-partita

**Richiesta.** Antonio 22/12 08:20 («20 secondi per avviare una partita»); coordinatore 18:23: «verifica anche se si possono preparare
prima, mentre Antonio guarda prepartita e formazioni».

**Misura (banco v2 412x915, processore x2, corpi accesi, percorso vero Gioca → formazioni → «Ingresso in campo»).**
- Restando 20 s sulle formazioni la preparazione del giro 714 (corpi, panchina, trame, compilazione, prova) finisce tutta prima del
  tocco: dopo il tocco nessun pezzo. Restano ~4 s di attesa che la traccia del browser attribuisce a un solo compito: il primo
  fotogramma a schermo, eseguito dalla scheda grafica simulata del banco (GLES2::ReadPixels nel Commit del compositore, 2,9 s sul filo
  della GPU). Sul telefono quella parte non si giudica dal banco.
- Con tempi da giocatore (6 s sul pre-partita, 3 s sulle formazioni) la scena nascosta partiva solo sulle formazioni e corpi,
  panchina, trame e compilazione cadevano dopo il tocco, sotto l'attesa.
- Divise della panchina tenute fra una partita e l'altra: solo 2 trame su 6 si ripetono (misurato su 3 partite), ~0,2 s. Non fatto.

**Cosa cambia (src/15).** La scena nascosta del giro 714 parte già sul pre-partita (`_fasePre1251`: matchday o formazioni) e resta
montata passando alle formazioni (stesso elemento React). Non parte sul pre-partita se all'uscita arriverà il pullman o l'aereo
(`_vuole1020`, stessa decisione di `_apri1020` senza aprirlo): due scene 3D insieme sul telefono. «Gioca solo i momenti salienti»
diretto dal pre-partita (setPhase playing) la smonta come prima. Rosso `__CPM_NO_G1251` = solo formazioni.

**Misure.** Guardiano `avvio-1251`: verde = scena nascosta partita in «matchday», formazione/panchina/compila tutti prima del
tocco, dopo solo la prova; col pullman in arrivo (`__CPM_PUL1020_ON`+`_FORZA`) la scena non parte sul pre-partita. Attesa misurata
4,1 s. Rosso: parte in «formations», formazione/panchina/compila dopo il tocco, attesa 8,6 s. Sonda a due partite: verde 6,2-8,6 s
contro rosso 9,9-10,2 s.

**Catena.** avvio-1251 verde+rosso · avvio-703 · avvio-1237 · pullman-1020 · aereo-1348 · modo-903 (salienti) · attesa-1200 ·
caricamento-1201 (prova-sito, partita intera) · test:logic · mappa-unica: tutti verdi.

**Aperto.** Il primo fotogramma a schermo e il disegno di prova sul telefono vero: si misurano con la card «📊 Misura» del giro 1250.
