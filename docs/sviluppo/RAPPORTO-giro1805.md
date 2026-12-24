# Giro 1805 · PO-2032 · Il tiro defilato si vede da dietro l'eroe

Voce nuova: su un tiro da posizione laterale la camera restava di fianco: eroe piccolo sul bordo, mezzo schermo di prato, a volte pallone fuori dal quadro.

**Causa**: la camera della conclusione nasceva dal punto dell'azione, non dalla retta porta-eroe. Su gi55, gi77 e gi76 stava a 67, 77 e 50 gradi da quella retta.

**Correzione** (rosso `__CPM_NO_G1805`, src/12)
- Tiro o colpo di testa dell'eroe, entro 34 u dalla porta, a piu' di 7 u dal centro e con la camera oltre 0,6 rad dalla retta: la camera va 11 u dietro di lui, porta davanti.
  Ci va a schermo nero, dentro lo stacco che l'azione ha gia'; senza stacco gira attorno all'eroe. Nessuna attesa in piu'.
- All'inizio dell'esultanza l'ultimo fotogramma corretto si scioglie nella regia, invece di sparire in un fotogramma solo.

**Misura** (25 situazioni di tiro, gol e palo): angolo dalla retta su gi55/77/76 circa 3 gradi · fotogrammi con l'eroe tagliato 0 in tutte e 50.
Scatto dell'eroe nel quadro all'inizio dell'esultanza (quota di schermo, prima e dopo): gi5 0,88 e 0,2 · gi109 0,54 e 0,09 · gi76 0,45 e 0,23 · gi0 0,25 e 0,08.
La prima distanza provata (9 u) faceva l'eroe troppo grande per `camera-241` (0,37 contro il tetto 0,35): con 11 u e' a 0,33. Il censimento sulle 25 e' stato fatto a 9 u; a 11 u rifatte 8 situazioni.

**Limiti**: oltre 34 u dalla porta (gi45) nulla cambia, e li' il pallone puo' ancora uscire dal quadro. Su gi76 il pallone resta fuori per circa 25 dei 90 fotogrammi.
Fluidita' su scheda grafica vera non misurabile qui.

**Controlli**: `tiro-largo-1805` (verde + rosso, circa 1 minuto). `quadro-tiro-1804` ora gira col 1805 spento in tutti e due i bracci, per provare la sua rete da sola.
`esultanza-656` rosso su «nessuno davanti all'eroe»: lo e' anche col 1805 spento.
