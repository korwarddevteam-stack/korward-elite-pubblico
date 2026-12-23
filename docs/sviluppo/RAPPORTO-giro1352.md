# Giro 1352 · PO-1579 · Le domande d'intervista seguono la situazione reale

Richiesta (coordinatore 22/12 sera, su richiesta ripetuta del PO «le domande devono seguire la situazione reale»): la domanda sul
professionismo solo a chi e' appena passato professionista, quella sul calcio italiano solo a chi gioca in Italia, e cercare le
altre con lo stesso problema di eta', paese, ruolo o categoria.

## Censimento
Lette le 160 domande senza condizione del catalogo `INTERVIEW_QS` (src/07). Dieci danno per vero un fatto dell'eroe che nessuno
guardava:

| Domanda | Fatto dato per vero | Condizione ora |
|---|---|---|
| Il calcio giovanile ti ha preparato bene per il professionismo? | appena arrivato dal giovanile | prime due stagioni da professionista (`primiAnni352`) |
| Come vivi la transizione dal calcio giovanile al professionismo? | idem | idem |
| Cosa ti ha sorpreso di più del calcio professionistico rispetto al giovanile? | idem | idem |
| Come definiresti il calcio italiano rispetto agli altri campionati? | gioca in Italia | club italiano (le risposte parlano del «piu' tattico del mondo») |
| Spesso calciatori giovani come te faticano… | e' giovane | eta' fino a 23 |
| Sei giovane e già titolare… | e' titolare | ruolo in squadra titolare o leader (`calcSquadRole`) |
| Sei una delle promesse più seguite del campionato | e' seguito | popolarita' almeno 50 |
| …così giovane e popolare? | e' popolare | idem |
| Il peso delle aspettative in un grande club | club grande | prestigio del club almeno 80 |
| Ti senti pronto per un palcoscenico più grande? | esiste un palcoscenico piu' grande | prestigio del club sotto 85 |

Le condizioni valgono nelle domande della settimana e in quelle dopo partita (stessa `cond`, letta da `pickInterviewByCtx` e
`_okIv183`). Nessun testo nuovo. Le domande per i ragazzi della Primavera erano gia' filtrate (giro 455, solo `y:1`).

## Riparato anche
`interviste-211` era rosso dal giro 1254 (mio): i casi della Nazionale usavano la vecchia regola «4 punti» e un girone senza
gare giocate. Ora portano le due gare in `groupMatches` e «fuori» lo dice la classifica vera (`qualGirone1254`), come nel gioco.

## Guardiano
`npm run domande-1352` (tests/visual/domande-1352.mjs): condizione delle dieci su un veterano all'estero in un piccolo club e in
quello piu' forte (nessuna passa) e su un esordiente titolare in Italia (passano tutte); 800 domande settimanali e dopo partita al
veterano senza nessuna delle dieci. Rosso `window.__CPM_NO_G1352` (env `CPM_NO_G1352=1`): 2 controlli falliti.

Girati: domande-1352 (verde + rosso), interviste-183, interviste-211 (dopo la riparazione), nessun-passato-1024,
dopo-trasferimento-409, intervista, conferenza-192, intervista-pc-416, intervista-231, forma-239, test:logic, save-compat.
Non girati: gate completo, partita-vera, catena carriera.
