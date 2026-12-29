# Giro 3541 / PO-3768: contrasto vinto vicino all'area, l'eroe porta via il pallone

**Richiesta.** Antonio, 27/12 (riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili […] possono diventare ancora più naturali».

**Difetto.** Partita vera, seme 517 hl 2, «Contrasto pulito senza fallo» riuscito: l'eroe prende il pallone a 29,6 u e dopo mezzo metro resta in piedi sul pallone per circa 2 s, con un avversario a 1,5 u.

**Causa.** La regola che non fa entrare in area chi ha appena vinto il pallone (`_st2112`, src/12) lo fermava subito quando la presa era gia' vicino al limite.

**Correzione.** Solo l'eroe, solo se prende il pallone fra 16 e 36 u verso la porta: da 26 u in poi curva di lato e corre lungo il limite dell'area, al massimo 15 u e mai oltre 27 u dal centro. Il punto d'arresto sta piu' avanti, cosi' non torna indietro di un passo. In area non entra. Esito, durata e costo invariati.

**Misura dopo.** Fra 1 e 3 s: strada 16,1 u (rosso 0,4), avanzamento massimo 32,6, ritorno 0 (rosso 0,28). Tre giri uguali su tre.

**Guardiano.** `npm run limite-porta-3541` (~45 s), rosso `__CPM_NO_G3541`.

**Verdi.** limite-porta-3541 (3/3), vincitore-2112, passo-continuo-2958, vinto-corre-3348, recupero-dietro-3158, battuto-largo-3540, rincorsa-corpo-3539, vinto-quadro-3421 (la prima volta «non giudicato» sotto carico, rifatto da solo verde), test:logic, mappa-unica.

**Non girati.** Gate completo, partita-vera, recupero-1494 e conduzione-1498 (gia' senza scena al loro seme). intercetto-291 superava il tempo: non concluso.
