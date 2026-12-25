# Giri 2686 e 2692 (PO-2913, PO-2919) — i sette controlli vecchi delle schermate

Base: 7.999.714 unita nel ramo. Tutti e sette erano rossi sulla 714.

## Per ognuno: sbagliava il gioco o il controllo?

| Controllo | Chi sbagliava | Cosa è cambiato |
|---|---|---|
| rosa-angoli-299 | **il gioco** | La barra «Gioca» (giro 1939) aveva un fondo e una riga squadrati appoggiati sul blocco tondo delle strisce, a 412 px. Tolti (il fondo era già quello della barra che la contiene). Rosso `__CPM_NO_G2686`. Controllo intatto. |
| prossima-131 | **tutti e due** | Controllo: metteva Coppa Nazioni ed Europeo a stagione in corso, ma dal giro 723 (scelta di Antonio) si giocano in estate. Rimesso lì, il controllo ha trovato un difetto vero: vedi sotto. Due casi in più (coppa in attesa, qualificazione). |
| home-066 | il controllo | Escludeva la barra in basso leggendo la prima parola; con la barra «Gioca» la prima parola è cambiata. Ora la riconosce dalla classe. |
| momento-165 | il controllo | «Almeno 3 fermate» dipendeva da una stagione non seminata (2, poi 3, stessa versione). |
| salto-1013 | il controllo | Pretendeva il riepilogo di due righe, sostituito dal riquadro a sezioni del giro 1243 (richiesta di Antonio del 22/12). |
| rassegna-224 | il controllo | La partita fissa finiva 3-0 col cambio al 78', ora 2-0 all'86': quinta volta. Tutte le misure della rassegna passavano. |
| prepartita-naz-1120 | il controllo | Il salvataggio di prova non arrivava al Mondiale da quando le qualificazioni sono un girone vero (giro 1254). |

## Il difetto vero: a fine stagione si saltava il torneo della Nazionale (giro 2692)

- Dal giro 2163 (online dalla 7.999.694, 24/12) alla settimana 39 il tasto principale diceva sempre «Chiudi la stagione» e un tocco chiudeva la stagione,
  anche con Coppa delle Nazioni, Europeo o Mondiale ancora da giocare. La card sopra diceva «Coppa Nazioni · Finale».
- Ora il tasto porta prima alle gare della Nazionale; finite quelle, «Chiudi la stagione» in un tocco come prima. Da infortunato non cambia nulla.
- `estate-2692` (nuovo, verde e rosso `__CPM_NO_G2692`): comando e tocco vero per Coppa Nazioni ed Europeo, più il caso senza tornei.
- Scritta corretta: «Convocato per il Europeo» → «Convocato per l'Europeo».

## Soglie e pretese cambiate, dichiarate

- **momento-165**: tolto il pavimento «almeno 3 fermate nella stagione» (era il caso a deciderlo; il numero resta stampato). Al suo posto tre partite decisive
  provocate (scontro salvezza, ultime giornate, scontro titolo): il tasto deve fermarsi lì, senza giocarle.
- **salto-1013**: parte C sulla forma nuova: il perché in testa, nessun testo oltre 90 caratteri, al massimo 4 sezioni, tutto in uno schermo. La regola vecchia resta
  per la forma vecchia. Il rosso spegne anche il giro 1243.
- **rassegna-224 / rassegna-202** (`scenario-472`): non più punteggio e minuto esatti, ma vittoria, riga del cambio e riga dei fuochi. Misure della rassegna invariate.
- **prossima-131**: nessun controllo tolto; nei tre casi estivi la riga «Poi:» deve mancare (il campionato è finito).
- home-066, rosa-angoli-299, prepartita-naz-1120: nessuna soglia toccata.
