# Giro 2742: l'eroe appoggia dietro e riceve, la camera non gli passa piu' davanti

Voce nuova (PO-2969): nello scambio con un compagno alle spalle la camera resta dietro l'eroe, senza neri in mezzo.

- **Sintomo** (partite vere, seme 219 «Filtrante per GRAY», seme 216 «Tiro da fuori»): mentre il pallone torna indietro, un nero, la camera davanti all'eroe verso la nostra porta, un salto sopra la sua testa e il ritorno. Sul tiro l'eroe finiva in cima al quadro.
- **Causa**: la regola del giro 2114 non valeva per i passaggi, il suo peso saliva e scendeva col pallone e il richiamo sul pallone girava lo sguardo alle spalle della camera.
- **Correzione** (src/12): vale anche per passaggi e costruzione, entrata e uscita a tempo (0,5 s), soggetto l'eroe finche' il pallone non gli torna addosso.
- **Misura**: fotogrammi con la camera davanti all'eroe 9 su 16 -> 0; eroe fuori dal mezzo quadro 6 -> 0. Il pallone esce dal basso per circa un secondo e rientra da li'.
- **Guardiano**: `npm run scambio-indietro-2742`; rosso `__CPM_NO_G2742`.

Nello stesso commit, dopo l'unione della 7.999.719:
- negli highlights normali, sul tiro del compagno parato dopo il cross, il primo piano del portiere (2658) non toglie piu' dal quadro chi tira (giro 2721); nei momenti che contano resta. tiro-compagno-2721 era sceso a 0,23, ora 1; parata-cross-2658 verde (solo braccio verde).
- spalle-tiro-2114 non giudicava piu' (il seme 33 ora si gioca in altro modo): spostato sul seme 219.

Rifatti e verdi: attesa-testa-2719, finta-persa-2720, saltato-subito-2722, retro-cartelloni-2723, saltato-fuga-2640, testa-lontana-2639, giro-cross-2277, intercetto-prato-2637, compagno-1807, respinta-lunga-2275, cross-lungo-2116, mappa-unica. Non girato: gate completo.
