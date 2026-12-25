# Giro 2540 · PO-2767 · Chi riceve il retropassaggio è già in scena

**Nota di versione:** nei retropassaggi il compagno che riceve è già alle spalle dell'eroe e si vede arrivare il pallone.

- **Segnalazione:** guardiano `ricevente-424` rosso nel treno grande (giro 1325), confermato sul banco.
- **Misura:** nei quattro retropassaggi del controllo (gi3, gi40, gi61, gi69) il ricevente stava a 12-27 u dall'eroe, fuori quadro per tutta la lettura: il pallone partiva verso il vuoto.
- **Causa:** dal giro 1720 il retropassaggio serve un compagno dietro la palla, ma quello preparato all'apertura (giro 424) sta davanti.
- **Correzione** (`src/12`, `src/15` prop `hlRetro2540`, rosso `__CPM_NO_G2540`): se fra le scelte c'è un retropassaggio, un secondo compagno prende posto 8 u dietro all'eroe e 2,2 u di lato, verso il centro, sotto lo stacco d'apertura. Il retropassaggio va a lui. Se si sceglie altro, torna al suo reparto.
- **Dopo:** 10 azioni su 10 col ricevente in quadro per tutta la lettura, a 8,3 u. Esiti e durata non cambiano.
- **Guardiano:** `npm run ricevente-424`; il rosso spegne 424 e 2540 (8 scene su 10 col difetto).
- **Aperto:** un avversario può trovarsi vicino alla linea del passaggio (misurato 0,75 u in gi61): il pallone gli passa accanto.

## Controlli riparati nello stesso giro (non il gioco)

- `testa-569`: dal giro 1282 molte scene di testa partono senza cross; il controllo ora riaccende il cross in entrambi i bracci.
- `testa-consegna-1282`: aspettava 8 secondi fissi, ora aspetta il colpo (tetto 40 s).
- `scatto-1860`: una scena non giudicata si rifà una volta da sola, e lo dichiara.
- `testa-consegna-1282`: se la messa in scena del pallone arriva tardi (macchina lenta) non conta come secondo cross. Verde 0 u su 5 scene, rosso 5 su 5.
- `fine-arco-711`: il tiro alto finito in tribuna lo prende il pubblico (giro 1624). Il controllo lo leggeva come un salto di 4,5 u; ora il gioco lo dichiara sul banco (`trib`) e si conta a parte.
