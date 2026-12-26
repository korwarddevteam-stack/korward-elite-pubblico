# Giro 2853 (PO-3080): capelli castani, non verdastri, per medico e fisioterapista

**Difetto.** In infermeria e fisioterapia i capelli scuri dello staff medico uscivano verde petrolio e lucidi. Regressione del mio giro 2739.
**Causa.** La luce della chioma (`C2230.infermeria.medico`) aveva il blu a tre volte il rosso. Il guardiano capelli-2230 non lo vedeva: fa la media con l'eroe.
**Correzione** (src/16). Rapporto nuovo `[0,46 0,62 0,84]`. Solo una tabella, nessun programma in piu'. Rosso `__CPM_NO_G2853`.
**Misura.** Blu diviso rosso sulla sola chioma, da tre lati: visita 1,29 → 0,84, fisioterapia 1,10 → 0,73.
**Guardiano** `npm run capelli-medico-2853` (~1 min), nella mappa.
**Verdi:** capelli-medico-2853, capelli-2230 (infermeria e fisio), ciuffo-nodo-2739, infermeria-pelle-2506, barba-2231, camice-2717, mappa-unica.
**Da sapere.** infermeria-1029 e' uscito rosso una volta su due (prova B: pixel bianchi 3,3 % contro 0): la misura oggi legge 0 contro 0 anche sulla base, quindi e' cieca. Non toccata.
**Non girati:** gate completo, partita-vera, sentinelle.
