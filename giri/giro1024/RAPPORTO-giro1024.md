# Giro 1024 · PO-1213 — domande del giornalista a campionato non iniziato

**Richiesta (Antonio, 15/12):** «Domanda fuori luogo, ancora deve iniziare il campionato» (foto: rilancio «Cosa cambieresti da domani?» con risposta «Nelle ultime partite ce n'è stata poca»).

**Causa misurata:** il rilancio del giornalista (`rilancio24`, src/07) sceglie per tono e filtra solo se c'è un esito di partita (`es`); nelle interviste della settimana `es` non esiste, quindi usciva anche con 0 partite giocate. Stesso difetto nella domanda della settimana (`pickInterviewByCtx`: «stagione finora», «periodo recente»…).

**Correzione:** `campionatoNonIniziato1024(p)` (nessuna gara di lega giocata e nessuna partita registrata nella stagione). Se vero, rilancio e domanda della settimana scartano le voci che parlano di ultime partite, classifica, punti, «oggi», «stasera», «finora», «periodo recente». Se il filtro svuotasse la lista resta la lista intera. Riusa lo schema del giro «classifica-chiusa» (7.999.300). Punto d'innesto nel pannello: src/18 (terzo argomento di `rilancio24`).

**Guardiano:** `npm run nessun-passato-1024` — verde: 0/600 rilanci e 0/300 domande settimanali con passato a campionato non iniziato, «cosa cambieresti» ancora possibile a campionato iniziato (40/600); rosso `__CPM_NO_G1024` (`CPM_ROSSO_G1024=1`): 160/600 rilanci e 16/300 domande con passato, esce 1.

**Non-regressione girata:** classifica-chiusa verde+rosso · interviste-183 verde · interviste-211 verde (46/46; il test statico 5 ha avuto il suo regex allargato per la nuova forma della chiamata). **Non girati:** gate completo, catena `ci`, test:logic (il giro non tocca motore/partita/carriera: solo testi e condizioni dell'intervista) — li giudica il treno.

**Foto 412 px:** `rilancio-prima-dopo-412.jpg` (sinistra prima, destra dopo, stesso salvataggio, prima settimana, calendario che inizia più tardi). Nella foto il banner del risultato 2-1 viene dal varco di collaudo che apre la finestra, non dal gioco vero.

⚠️ Nota: in un salvataggio con calendario in cui la prima giornata cade in settimana 1 la migrazione la segna già giocata: il guardiano e la foto usano un calendario che parte dopo.
