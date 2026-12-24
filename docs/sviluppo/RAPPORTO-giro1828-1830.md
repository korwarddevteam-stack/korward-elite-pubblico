# Giri 1828-1830 — testi contro fatti: corsa al capocannoniere, progetto del club, rivale compagno (PO-2055-2057)

Base: giri 1825-1827. Tre carriere nuove con `misura-racconti-1480`: Argentina/FC Sardo (OVR 62, retrocesso, promosso, di nuovo
retrocesso), Spagna/FC Granata (OVR 76, infortunio di 12 settimane alla S2), Francia/FC Genova ceduto alla W19 della S2 a FC Rossoneri,
il club del rivale. Più le tre carriere dei giri 1825-1827 per il conteggio del progetto del club.

| Giro | Fatto contro testo | Correzione | Rosso |
|---|---|---|---|
| 1828 | «Ti hanno superato · Marko Nielsen è a 17, tu a 8»: alla prima puntata eri già dietro (8 a 13; anche 8 a 10, 12 a 13 in altre carriere) | il conto della prima puntata (settimana `S.w`) si rifà dai gol di campionato fino a quella settimana e dal rivale a quella settimana: dietro allora e adesso → «Ancora dietro · … il distacco non l'hai ancora chiuso» | `__CPM_NO_G1828` |
| 1829 | Il progetto del club annunciato 7-21 volte per carriera, avanti e indietro a una settimana di distanza («Crisi societaria» W10, «Sotto le attese» W14, «Crisi societaria» W15, «Il progetto è salvarsi» W16 … «Progetto solido» W23), ognuno chiuso da «la direzione del club è chiara» | stesso club e stessa stagione: un annuncio nuovo solo 6 settimane dopo il precedente e mai per tornare a uno stato già annunciato (`clubProjSeen.w/ks`) | `__CPM_NO_G1829` |
| 1830 | Da compagno di squadra del rivale (S3 intera): «il tuo rivale parla di te», «rinnova con FC Rossoneri fino alla S.5. Dice che non si muove» e poi cambia club | da compagni niente notizie del rivale né «parla di te»; «supera la tua quota gol» solo se vero; prima convocazione in nazionale una volta; chi ha rinnovato «e non si muove» non cambia club a fine stagione | `__CPM_NO_G1830` |

Guardiano: `npm run testi-1828` (A `serial1483`, B card del progetto in Home, C `worldTouch709` + due ancore nel file).
Verdi anche: testi-1483, testi-1787, testi-1825, testi-1665, chiamanti-709, rivale-378, europa-530, popup-224b, career-invariants,
save-compat, test:logic.

Verificati sulle carriere nuove i giri 1786/1825/1826/1827: retrocessioni e promozioni nel diario (FC Sardo), «Campioni di Lega A!»
senza festa (FC Rossoneri S2-S3), nessun verdetto del duello dopo il cambio di maglia, esito delle qualificazioni anche da convocato.
