# Giro 1129 (PO-1360) — salienti-243: il tasto c'e', la sonda no

**Segnalato** (RAPPORTO-giro1133, sez. D): «amichevole della Nazionale: bottoni Gioca la partita · Analisi · Salta formazioni ·
Torna alla home, manca Gioca solo i momenti salienti».

## Misura (banco, verde)
- Parte A: il tasto «Gioca solo i momenti salienti» c'e' in TUTTE le pre-partite (campionato, coppa, Europa, amichevole della
  Nazionale, Coppa delle Nazioni, qualificazioni, Mondiale gironi e quarti, panchina). Nessun difetto del gioco; nessun cambio al
  gioco (decisione PO su «Simula» per le Nazionali non toccata).
- Parte B falliva per tre difetti della sonda:
  1. la pre-partita si disegna prima che l'effetto di montaggio installi `__CPM_PHASE`: con la fase ancora null la sonda cliccava
     «Gioca la partita» DENTRO la pre-partita → formazioni («pre-partita non raggiunta, f formations»). Le bottoniere del giro di
     chiusura finestre ora escludono la pre-partita, e con la pre-partita a schermo si aspetta la fase.
  2. dal giro 723 (PO-961) Coppa delle Nazioni e fase finale di Europeo/Mondiale aspettano l'estate (`_emInAttesa`/`_ncqInAttesa`,
     src/18): alla settimana di lega il tasto principale apriva un'AMICHEVOLE. I percorsi e la partita B del Mondiale controllavano
     un'amichevole (girone mai avanzato). Ora quei tornei si aprono alla settimana 39; la partita B verifica che la pre-partita sia
     quella del Mondiale. Ritirata `CPM_NO_ESTATE1129`.
  3. il percorso «panchina» ora gira prima dei tornei della Nazionale (la gara di estate lasciata in sospeso non fa da sfondo), e la
     decisione forzata `__CPM_CD229` si spegne dopo.

## Risultato
- VERDE: PASSA (A tutti i percorsi col tasto e la pre-partita giusta: «MONDIALE Fase a gironi», «MONDIALE Quarti», «COPPA DELLE
  NAZIONI»; B Mondiale giocato a soli salienti → girone 1, amichevole → presenza in Nazionale).
- ROSSO (`__CPM_NO_G243`): CADE come deve.
