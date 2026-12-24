# Giro 1604 (PO-1831) — mercato e rinnovi negli anni di mezzo, post sui social

## Mercato e rinnovi (carriere del giro 1603)
Letti contro i fatti e trovati coerenti: offerte nelle finestre (settimane 1-5 e 19-23), «club interessato, se ne riparla alla prossima finestra», controproposta del procuratore, notizia del rinnovo fermo e poi chiamata del presidente col contratto in scadenza, rinnovo accettato con l'ingaggio nuovo. Niente da correggere.

## Post sui social dopo la partita importante (src/07 `scriviPost853`, rosso `__CPM_NO_G1604`)
Post aperti nelle carriere vere dopo pareggi (FC Merseyside 2-2, FC Paris 0-0) e sconfitte (FC Bergamo 1-3 in finale). Le frasi venivano pescate solo fra «bene» e «male», senza guardare cosa era successo:
- «Una sconfitta non ci definisce» e «Si perde quando…» uscivano anche dopo un pareggio;
- «Tre punti che valgono doppio» usciva dopo una coppa o un pareggio, «Felice per il gol» e «Gol e vittoria» senza gol;
- dopo una sconfitta in cui avevi segnato il post festeggiava («CHE SERATA!»).
Ora ogni frase ha il suo fatto (`VERO1604`) e dopo una sconfitta il post è sempre quello della sconfitta. Effetti (seguaci, fiducia, spogliatoio) invariati.

## Guardiano
`npm run testi-1604`: 5 fatti × 3 toni × 60 semi, verde 0 frasi false, rosso 22. Rigirati seguaci-853, seguaci-859, post-home-1310, test:logic, save-compat.
Voce nuova: nessuna.
