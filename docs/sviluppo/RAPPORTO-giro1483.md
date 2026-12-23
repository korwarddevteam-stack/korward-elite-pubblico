# Giro 1483 · PO-1713 — la corsa al capocannoniere ha un rivale solo

**Visto con la sonda** `misura-racconti-1480.mjs`, tre carriere nuove da quattro stagioni sulla versione del giro 1482
(A: OVR 80 · B: OVR 66, fiducia 45 · C: OVR 76, nessun errore di pagina). In A, ogni stagione, la serie «La corsa al
capocannoniere» cambiava rivale a metà: «accanto a quello di Marko Novak (13)» alla 18ª, poi «Tomas Costa è a 20, tu a 15»
alla 28ª e «Tomas Costa chiude davanti» (S.2 Kai Gomez, S.3 Robert Gomez → Ahmed Petrov). In B la serie partiva alla 31ª
con «8 gol in campionato… accanto a Tomas Costa (23)»: titolo «Sei nella corsa» con quindici gol di distanza.

**Causa.** La serie (`SERIALS.bomber`, src/18) ricalcolava «il primo dei marcatori» a ogni puntata (`generateLeagueScorers`
della settimana): i rivali crescono a ritmi diversi e il primo cambia. E la partenza guardava solo i gol dell'eroe (>= 8).

**Correzione.**
- `rivale1483(p)` (src/17): il rivale è chi sta davanti nella classifica marcatori della W.38 (la stessa dei premi), con i suoi
  gol della settimana. Stesso nome in tutte le puntate, ed è chi «chiude davanti» nell'epilogo.
- La serie parte solo se l'eroe è entro 5 gol dal rivale.
- Gancio di collaudo `__CPM_CAREER.serial1483(p)` (serialView vero).

**Guardiano** `npm run testi-1483` (rosso `__CPM_NO_G1483`): A quattro stagioni, rivale identico dalla 18ª alla 39ª e uguale
al primo della W.38 (rosso: Marko Novak/Tomas Costa, Robert Gomez/Ahmed Petrov); B con 8 gol alla 24ª-32ª (rivale 18-24) la
serie non parte, a 2 gol dal rivale sì (rosso: parte sempre).

**Letto e senza difetti:** procuratore (cena, sondaggi, offerte, sponsor con euro scritti bene), mercato («ultimo giorno»
alle W.5 e W.23 come la finestra), prossima gara in casa/trasferta (verificata a parte: la sonda prende solo alcune settimane),
obiettivo «Batti il tuo record» sulla stagione migliore, Coppa delle Nazioni e qualificazioni.

**Controlli girati (verdi):** testi-1483 (verde+rosso), estratti-809 (riallineato: la sonda d'archivio serial-pacing ora ha `rivale1483` nel sandbox), difetti-373, storie-1037, agent-lifecycle, career-critical, test:logic, save-compat.

**Voce nuova (regola, non toccata):** la popolarità arriva a 82+ anche in carriere modeste (B: 8 gol a stagione, in rotazione)
e la carriera diventa «stella»: ne escono «La Lega ti sceglie come immagine ufficiale della stagione» e simili. Come il morale,
è una taratura che decide Antonio.
