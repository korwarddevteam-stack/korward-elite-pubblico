# Giro 1665: tutte le frasi del codice, rilette

Richiesta del coordinatore (23/12, 22:55). Va fatto il censimento completo di:
- inglese;
- segnaposti non sostituiti;
- plurali e articoli;
- accenti e maiuscole;
- nomi di squadre e coppe scritti in modi diversi.

Vale per tutti i testi visibili, anche quelli rari, e serve un guardiano che scorra tutte le frasi.

## Come
Ho estratto col parser di Babel ogni stringa, ogni modello e ogni testo JSX di `src/*.jsx`: 70.422 letterali. Fra questi, 12.700 sembrano frasi a schermo: almeno due parole, niente CSS, shader o codice.

Restano fuori, dichiarati:
- le traduzioni (LOCALE.EN, i cori in lingua di LANG_CHANTS e CROWD_CHANTS_LG, le voci multilingue degli sponsor);
- i crediti delle licenze;
- i messaggi di console;
- i confronti;
- il ramo vecchio dei rossi.

## Corretto
1. **Accento scritto con l'apostrofo, 88 frasi.** Per esempio «Uscire cosi' brucia», «si puo' saltare», «il pubblico sara' contro di te», «È DENTRO», «c'è», «metà campo», «lì», «identità». Le frasi stanno nei consigli del prepartita, nelle frasi del mister e dei compagni, nelle feste dei traguardi, nel ritiro e nelle note dell'intervista. Il ramo vecchio del giro 200 («vorra' salutarti») resta com'era, perché è il rosso di `rifiniture-200`.
2. **Inglese.**
   - «Questo week mi aspettavo di più» → «Questa settimana».
   - «Sei in lista transfer» (6 posti) → «lista trasferimenti», che è già il nome usato in src/03.
   - «Il tuo team vince» → «Il tuo reparto vince».
   - «N caps con la Nazionale» e «Caps Naz.» → «presenze».
   - «Legacy score/Score» → «Punteggio di carriera».
   - «Vai alla dashboard» → «Vai alla Home».
3. **Un nome solo per coppa europea.** La stessa coppa era «Korward Champions Cup» in Bacheca, nel tasto Gioca e nell'albo, ma «Coppa dei Campioni» in diario, fine stagione, riepilogo e qualificazioni. Lo stesso valeva per «Coppa Europa» / «Korward Europa Cup» e per «Coppa Conference» / «Korward Conference Cup». Ora tutto passa da `nomeEC1665` (src/02). Lo stesso vale per «la Champions» dell'agente («Arrivare in Champions Cup»).
4. **«Coppa nazionale» → «Coppa Nazionale»** come nome nel tasto Gioca, nella fine stagione e nella scelta dell'obiettivo. Sono 49 contro 3.
5. Testo di misura «partita partita dopo 20 s» → «partita avviata».

Rosso: `__CPM_NO_G1665` (funzione `t1665`) riporta i testi vecchi del punto 2-5. Gli accenti del punto 1 sono cambiati senza interruttore: sono 88 frasi e per un accento non serve una ritirata. Il rosso del guardiano li ritrova su frasi di prova.

## Già giusti
- Plurali e articoli nei letterali: le regole del giro 1426 non trovano niente. L'unico segnalato è «Firma adesso o la ritiro», che è giusto: è il verbo.
- Segnaposti: ogni {x}, [X] e $X ha chi lo sostituisce.
- Due tabelle non sono usate da nessuno (MARKET_NEWS_TPL, LEAGUE_NEWS_TEMPLATES). Restano esenti finché nessuno le usa, e il guardiano lo controlla.

## Lasciati, dichiarati
- Termini del calcio e del giornalismo italiano: assist, cross, corner, big, match, sponsor, top, fan, tap-in, step-over, mental coach, hall of fame, team building, off-the-record.
- Cori e striscioni in lingua per le curve straniere.
- «🏆 BIG WIN» nell'intervista: lo corregge il thread delle schermate. Ha una riga di esenzione nel guardiano, da togliere quando la correzione arriva.
- Le scritte corte «Champions Cup / Europa Cup» nel riquadro delle qualificazioni europee.

## Guardiano
`npm run testi-1665`. È una lettura statica di tutte le frasi più due pagine, ~1 minuto. Le regole:
- I: inglese;
- L: regole d'italiano del giro 1426;
- A: accenti;
- C: nomi delle coppe;
- S: segnaposti.

Verde: 0 frasi segnalate, e in pagina i nomi nuovi. Il banner «si difende il titolo» riconosce il nome nuovo.

Rosso: la lettura col ramo vecchio ritrova 8 frasi di prima su 8, e le 3 frasi di prova con l'accento sbagliato. In pagina torna «Coppa dei Campioni».

Regola per chi scrive testi: un interruttore `_gNNN()` è vero col codice nuovo; `__CPM_NO…` e `_noNNN()` sono veri col rosso. Il guardiano usa questa regola per non giudicare il ramo vecchio.

## Prove
Verdi:
- testi-1665 (verde e rosso), lingua-1426 (22.297 testi enumerati, 4.020 composti, 3.792 righe a schermo, 0 errori);
- testi-1351, testi-1514 (riallineato a «già fatta»: la stessa pretesa, con l'accento), testi-1662;
- bassi-155, coppa-662, europa-763, rifiniture-200;
- save-compat PASS, test:logic, audit-copyright 0.
