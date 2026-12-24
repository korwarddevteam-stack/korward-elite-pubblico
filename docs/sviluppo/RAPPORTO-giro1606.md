# Giro 1606 (PO-1833) — promesse ai tifosi e al presidente

Ho letto contro i fatti il patto con la curva (src/08, giro 872) e le promesse del presidente (src/03, giri 873/875/1008). Rosso `__CPM_NO_G1606`.

## Patto con la curva
È coerente. Un cambio di squadra lo annulla o lo tradisce col motivo giusto, il derby si giudica sul derby giocato e la sconfitta su una partita di club. Niente da correggere.

## Promesse del presidente (corrette)
- Una promessa del presidente del club che hai LASCIATO veniva giudicata alla scadenza sul club NUOVO. Esempio: «mercato di gennaio ambizioso» promesso alla 16ª, cambio di squadra a gennaio, verdetto alla 26ª sulla classifica dell'altra squadra. Uscivano «Il presidente ha mantenuto la parola» oppure «non si è visto», con morale e fiducia del mister mossi, e la scheda Club della squadra nuova mostrava «Le promesse del presidente» di prima. Ora la promessa decade in silenzio (`esito: "decaduta"`) e la scheda mostra solo quelle del club attuale.
- «Ti promette un futuro da titolare» usciva anche al leader della squadra, che per la verifica è già titolare. Ora non esce.

## Guardiano
`npm run testi-1606`: verde giusto · rosso vede. Verdi anche promesse-873, promesse-875, test:logic, save-compat e career-critical.
⚠️ presidente-1008 è rosso anche su HEAD senza questa modifica: «[A] −100: offerta −4,0% (atteso −8%)». Probabilmente dipende dal pavimento del rinnovo al 60% della stima (giro 1518). Non l'ho toccato.
Voce nuova: presidente-1008 [A] da riallineare al pavimento del rinnovo (giro 1518).
