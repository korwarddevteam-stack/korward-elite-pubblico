# Giro 1626 · PO-1853 — il corpo dell'eroe non scatta più mentre sta già calciando o saltando

**Cosa vede il giocatore.** Scegliendo in fretta, nel colpo di testa il corpo dell'eroe a volte si spostava di 13-27 cm in un colpo solo. Ora no.
**Misura** (gi48, trappola sulla x dell'eroe, 45 corse). Testa a 23-46 u/s in 14 corse; `prestacco-422` rosso 6 su 7. C'era anche senza i giri 1624-1625.
**Causa.** Il ri-taglio di staging (giro 758) aspetta il nero pieno; se si sceglie prima che arrivi scattava a gesto partito, a schermo pieno.
**Correzione.** `src/12`: in `hl_result`, a gesto partito e senza nero, l'attesa muore; i corpi arrivano ai loro punti camminando.
**Guardiano.** `npm run ritaglio-1626` (~6 min): verde 0 scatti in 12 corse con 7 attese annullate; rosso `__CPM_NO_G1626` 4 scatti in 9 corse.
`prestacco-422`, braccio verde: 7 scene su 7. Gli altri suoi bracci non rigirati.
