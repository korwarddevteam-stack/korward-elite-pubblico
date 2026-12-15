# Rapporto — tasto «Salva una copia» in Home (7.999.331)

**Richiesta (Antonio 15/12):** dopo la perdita dei salvataggi del vecchio indirizzo, un tasto semplice per avere sempre una copia.

**Cosa fa.** In Home, sopra «Crediti», compare «Salva una copia» (solo se c'è almeno una carriera leggibile) con una riga di spiegazione. Il clic scarica `korward-copia-AAAA-MM-GG.json` con tutte le carriere leggibili nel formato del backup d'emergenza: «Importa» della barra della Home lo ripristina già, senza codice nuovo. Non scrive nel salvataggio; nessun bump di SAVE_VERSION.

**Dove.** `src/17` (`salvaCopia331` + tasto in `HomeScreen`), `src/07` (GAME_VERSION 7.999.331).

**Misurato.** Guardiano `npm run copia-331` (tests/visual): verde 8/8 (tasto presente e toccabile a 412 px, altezza 45; nome file; formato; slot leggibile; esito mostrato; niente tasto senza carriere; reimportazione su pagina nuova ripristina la carriera). Rosso `CPM_ROSSO=1` (`__CPM_NO_G331`): esce 1. Foto: `copia-331-home-412.png`.

**Catena (solo grafica, direttiva PO 22/09):** griglia-mobile, design-system, test:logic, save-compat 15/15, career-critical: verdi. Non girati: gate completo, partita-vera, catena completa.

**Fuori ambito.** Recupero del vecchio salvataggio (deciso da Antonio: no). Esportazione automatica a fine stagione: non fatta.
