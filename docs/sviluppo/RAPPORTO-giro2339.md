# Giro 2339 / PO-2566: le riserve siedono sui sedili

**Difetto.** Il giro 2148 ha abbassato chi siede a 0,40 u, l'altezza giusta per i corpi; i sedili nuovi del giro 2107 erano rimasti a 0,77. Uniti i due lavori, il sedile tagliava le riserve a metà pancia (bacino 19-26 cm sotto la seduta). Segnalato dal treno grande come `panchina-2015` rosso.
**Causa.** La quota dei seduti si decide dopo la costruzione della panchina, e solo le vecchie scatole la seguivano.
**Correzione.** `panchina2107` riceve la quota e, quando cambia, rifà la forma sulle stesse due mesh. Rosso `__CPM_NO_G2339`.
**Guardiano.** `panchina-2015` misura con un raggio il sedile disegnato sotto ogni corpo: bacino 11,3-17,6 cm sopra (ammesso 8-20). Nuovo braccio rosso `--rosso2339`: -25,7..-19,4.

**Verdi:** panchina-2015, panchina-2107, panchina-293, mappa-unica, test:logic, budget-1631 di giorno.
**Rossi della notte sugli stadi, rifatti sulla versione di oggi:** verdi cartelloni-1674, cielo-1673, tunnel-285, tunnel-1055, panchina-293. Non giudicati per tempo scaduto (285 s): tunnel-304, tabellone-214. tunnel-585 resta rosso perché il suo braccio rosso è cieco (non riguarda gli stadi: è un gesto).
**Non girati:** notte e pioggia, sentinelle, gate completo, telefono vero.
