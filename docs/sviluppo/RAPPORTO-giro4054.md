# Giri 4054-4057 · PO-4281-4284: highlights piu' fluidi su un telefono lento

Antonio, 31/12: «il cellulare lento, le azioni scattano un po'. Sto provando con un cellulare di riserva. Cerca di ottimizzare o rendere più
fluide le azioni, soprattutto gli highlights.»

## Come si e' misurato
Sonda `tests/visual/scatti-lenti.mjs`: sito costruito, partita vera a momenti salienti, quattro highlight, processore rallentato 4 e 6 volte dal
fischio d'inizio, qualita' e pubblico gia' ridotti come li trova un telefono lento (`CPM_RIDOTTA=1`), scheda grafica del banco a disegno vuoto.
Bracci alternati sullo stesso sito, tre coppie per velocita' (il banco oscilla del 20 % fra una corsa e l'altra).
Il modello del telefono di Antonio non si conosce: i numeri sono del banco, non del suo telefono.

La 840 contro la 790 (28/12): nessun peggioramento (scelta 11-12 fotogrammi al secondo tutte e due a CPU x4).

## Cause trovate
| giro | causa | correzione | rosso |
|---|---|---|---|
| 4054 / PO-4281 | a ogni inizio di highlight la tela del campo dall'alto passa da 623 a 624 punti e prato, spalti e cartelloni si rifanno da capo (117-167 ms); lo stesso a ogni ritorno dal 3D | fino a 2 punti lo sfondo resta quello (non stirato: l'ultima riga si ripete); lo sfondo passa da un montaggio all'altro della stessa partita, si butta in secondo piano o dopo 2 minuti | `__CPM_NO_G4054` |
| 4055 / PO-4282 | ogni 1,5 s la difesa delle teste fa 24 domande bloccanti alla scheda grafica nello stesso fotogramma, e ogni 30 s altre 26: 22-49 ms in piu' | un buffer e una lettura per tutte le trame; `isTexture` due teste per giro | `__CPM_NO_G4055` |
| 4056 / PO-4283 | mentre la scena 3D si prepara sotto il campo dall'alto si disegnano tutti e due a ogni fotogramma | sopra i 60 ms a fotogramma il campo (fermo) si ridisegna al massimo 4 volte al secondo | `__CPM_NO_G4056` |
| 4057 / PO-4284 | il piano delle ossa ferme si rifa' per tutti i corpi insieme | a turno | `__CPM_NO_G4057` |

Qualita', definizione, pubblico, ombre, camere ed esiti non cambiano. La 4056 non tocca un telefono sotto i 60 ms a fotogramma.

## Prima e dopo
Medie di tre corse per braccio, quattro highlight l'una:

| | x4 prima | x4 dopo | x6 prima | x6 dopo |
|---|---|---|---|---|
| fermo all'apertura dell'highlight | 508 ms | 290 ms | 797 ms | 515 ms |
| attesa della scena (campo dall'alto in vista), somma di quattro | 26,0 s | 13,9 s | 35,4 s | 25,7 s |
| tempo perso in picchi dentro l'azione, per secondo | 60 ms | 50 ms | 70 ms | 51 ms |
| fotogrammi al secondo nell'azione | 15,0 | 15,2 | 8,4 | 9,3 |

I fotogrammi al secondo medi restano dentro l'oscillazione del banco: il guadagno sta nei fermi, non nel ritmo.

I fotogrammi lunghi rimasti dentro l'azione non hanno una causa ripetuta: stesso numero di disegni dei vicini, distanza irregolare. Tolti i
picchi, il ritmo medio resta quello: il lavoro di ogni fotogramma e' la somma di tante voci piccole (disegno, corpi, posture).

## Lasciato fuori
- Corpi lontani a passo ancora piu' rado: a 12-15 fotogrammi al secondo si vedrebbero andare a scatti.
- Soglie della qualita' ridotta (oggi sotto 24 al secondo): cambiarle toglierebbe effetti anche a telefoni che oggi li hanno.
- `_profilo76` e i nomi sopra le teste nel primo highlight della partita (~120 ms a x4, una volta, sotto il campo dall'alto).

Guardiano `npm run lento-4054` (verde e rosso, conta e non cronometra), nelle righe src/12, src/15 e src/16 della MAPPA.

## Dopo l'unione con la 7.999.842
Verdi: lento-4054 (verde e rosso), prova-sito, replay, career-critical, test:logic 81/81, mappa-unica.
Prima dell'unione, verdi 12 prove vicine. memoria-2483: braccio verde superato, il braccio rosso e' stato
interrotto dal mio limite di 20 minuti. tifosi-171: rosso (2D su telefono, 75 e 78 % contro 80), con gli stessi
numeri anche con i quattro interruttori accesi: non viene da questi giri; su una copia della 7.999.790 era 83-85 %.
