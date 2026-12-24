# Giri 1849-1851 (PO-2076-2078) — carriere da veterano, seconda lettura dei diari

Stesse tre carriere del rapporto 1845-1848 (Italia/FC Felsineo, Francia/FC Cremona, Argentina/FC Lisboa Norte, dai 30-31 anni).

## Corretti
- **1849 · PO-2076 (src/18, verdetto «Il rivale in casa»).** «Duello vinto · 19 gol» due settimane dopo «Ancora dietro · tu a 13»: i 19 erano di tutte le competizioni, i 13 di campionato (Felsineo S2 W28-W30; Lisbona S5 W28 «tu a 14», W30 «19 gol»). Se le coppe contano, il verdetto dice «19 gol in stagione, 13 in campionato». Rosso `__CPM_NO_G1849`.
- **1850 · PO-2077 (src/18, capitolo d'età «La panchina che non ti aspettavi»).** Felsineo S5, 34 anni: W1 «La fascia al braccio», W4 «Formazione letta in sala video: il tuo nome non c'è», e quella settimana aveva giocato da capitano (voto 5,9). Il capitolo non arriva al capitano. Rosso `__CPM_NO_G1850`.
- **1851 · PO-2078 (src/18, «Cambio di clima»).** Cremona S4: W6 e W15 «Il presidente: è tornato a sorridere in tribuna», senza nessun raffreddamento in mezzo. Causa: il tocco sul cambio di clima del mister (W12) fissava come già detto lo stato di tutti e tre, compreso il presidente passato in silenzio a neutro. Ora si aggiorna solo chi è cambiato. Nella stessa finestra il titolo diceva «Sponsor» (copiato dalla card degli sponsor): ora «🎯 Cambio di clima · Il mister», senza l'occhiello che lo ripeteva. Rosso `__CPM_NO_G1851`.

## Guardiano
`testi-1845` con tre bracci nuovi: E (verdetto del duello con gol di coppa), F (capitolo della panchina col capitano), G (tocco vero sulla finestra del mister col presidente neutro, poi presidente di nuovo contento; titolo della finestra). Ganci di collaudo nuovi: `fase1850`.

## Controlli girati (tutti verdi)
testi-1845, testi-1825, testi-1828, storia-355, testi-1665, testi-1831, home-066, popup-224b, esonero-1014, save-compat, test:logic.

## Guardati, non difetti
- «Il corpo comincia a parlare · il conto delle 37 partite» a 31 anni: la sonda crea il veterano con zero partite in carriera; nel gioco vero a 31 anni le partite sono centinaia.
- «Nuove sfide da grande» propone cento presenze in Nazionale anche a 34 anni con 8 presenze: è una sfida, non un fatto.
- Il capitano col ruolo «rotazione» (Felsineo S5): è la regola di `calcSquadRole` (media voti delle ultime 5), non toccata.
