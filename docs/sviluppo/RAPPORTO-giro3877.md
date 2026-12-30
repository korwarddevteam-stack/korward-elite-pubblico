# Giri 3877-3878 · PO-4104 / PO-4105 — Colpo di testa sbagliato: l'eroe reagisce subito e resta il protagonista

- **Richiesta** (Antonio, 27/12): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali»; (26/12) «cura le scene 3d».
- **Difetti**: partita vera, seme 653 azione 6 («Testa di potenza» fuori).
  1. Finito il salto l'eroe resta impalato 1,4 s; sui tiri di piede si mette subito le mani in testa.
  2. Un compagno che torna al suo posto si pianta di faccia davanti alla camera, più grande dell'eroe, per circa un secondo.
- **Cause**:
  1. La guardia «un gesto per azione» riconosce l'azione dal suo tipo. Il salto si monta prima che l'azione abbia un tipo, quindi con la stessa chiave del disappunto, che veniva scartato (`_want` = miss, gesto montato: nessuno).
  2. Il corridoio che libera la vista (1806/2082) allontana di più solo chi sta entro 5,5 u dalla camera; qui l'eroe è a 8 u e il compagno a 5,3.
- **Correzione** (`src/12`): il disappunto passa la guardia, una volta sola per scena (`_miss3877`); dopo un'occasione sprecata il corridoio largo vale fino a 1,5 u prima dell'eroe (massimo 7,5 u) ed è più largo di 0,7 u. Esiti, motore e durata non cambiano. Rossi `__CPM_NO_G3877`, `__CPM_NO_G3878`.
- **Misura** (partita vera): tempo senza gesti 0,33 s contro 1,39 (compresi i passaggi fra un gesto e l'altro); compagno davanti 0,17-0,26 s contro 0,50-0,76.
- **Guardiano**: `testa-disappunto-3877` (due misure, verde + rosso).
- **Verdi**: disappunto-1590, disappunto-2337, atterra-1857, frena-2123, testa-insegue-3631, testa-fuori-1502, testa-fuori-2274, occasione-2082, rialzo-2121, scatti-2212, mappa-unica, test:logic.
- **Rossi già prima**: festa-libera-1806 (solo il braccio rosso).
- **Non girati**: gate completo, partita-vera, career-critical, testa-342, testa-419, testa-569.
