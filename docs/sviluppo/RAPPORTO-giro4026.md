# Giro 4026 · PO-4253 — «Segui le convocazioni»

Antonio, 31/12: «prima della scena della convocazione, già c'era gioca partita X e quello è uno spoiler, quindi va trovato uno stratagemma per dire, che ne so, potrebbe essere segui convocazioni, non gioca la partita X».

## Cosa cambia
- Il tasto grande dice «Segui le convocazioni» e la Home mostra la carta «Sta per uscire la lista del CT»: stesse parole per chi è chiamato e per chi no.
- Il tasto apre la lista. Finita la lista si torna alla Home, e solo adesso c'è la partita (oppure la settimana normale, per chi resta a casa).
- Prima della lista la gara e il torneo non compaiono in Home, calendario, Club, Nazionale, Coppe, commento di Nadia e Corrado, racconti della settimana, avvisi e registro. Il titolo in alto nella scena dice «La lista del CT» finché non sono usciti i nomi.
- «Salta verso» si ferma sulla lista («prima segui le convocazioni»), senza dire com'è andata.

## Quando c'è
Europeo e Mondiale (fase finale), Coppa delle Nazioni, primo turno di qualificazione di ogni ciclo, prima chiamata di sempre. Le amichevoli normali di chi è già stato convocato restano col solo avviso. Chi non è chiamato vede la lista senza di sé al massimo una volta per ciclo.

## Come
`attesa4026(p)` (src/17) dice se una lista sta per uscire; `vela4026(p)` dà il giocatore come lo si può mostrare. Chi aggiunge un posto che mostra la prossima gara della Nazionale legge da `vela4026`. `_g723`, `estate723`, `_ncqInAttesa`, `_emInAttesa` sono usciti da CareerApp (erano dentro e src/17 non li vedeva). Nessun cambio alla versione dei salvataggi: campi nuovi facoltativi `lista4026` e `vista4026`.

Rosso `__CPM_NO_G4026`. Sul banco si accende con `__CPM_SCENE3988=1` e `__CPM_SCENE4026=1`. Guardiano `npm run segui-4026`: sette casi in carriera vera (E chiamato, e non chiamato, C, Q, P, N, S «Salta verso») e due rossi.

## Controlli girati (tutti verdi)
segui-4026 (anche a 360x640 per E, e, Q, e col salotto 3D acceso per E, e), leggi-4025, convocazioni-3988, convocati-2461, festa-848, fuori-3247, salotto-3246, nadia-torneo-3956t, prossima-131, career-critical, save-compat, griglia-mobile, design-system, test:logic, lingua-3410, mappa-unica, check-src.
Il caso S di segui-4026 è stato rosso due volte per un'intervista sorteggiata che copriva la Home: la sonda adesso risponde (3 prove su 3 verdi). Dopo le ultime due correzioni al titolo e alla striscia della scena non sono stati rifatti tutti gli altri.
Non girati: gate completo, partita-vera, chiusura-2464, quadro-2797, pronta-3535, mani-ct-3990, telefono vero.
