# Giri 3005-3007 · PO-3232-3234 · «Sostieni», «Problemi e idee» e Opzioni

Antonio, 26/12 13:34 (con foto): «Il sostieni il progetto ed il problema/idee è molto nascosto. Migliora anche il menù opzioni».

**Causa.** Col filo la striscia dei due servizi era stata tolta da ogni schermata: restavano solo dentro Opzioni, in un elenco di otto tasti uguali.

**Cosa cambia (solo nel filo).**
- 3005 · Adesso: riga con «Sostieni il progetto» e «Problemi e idee» sotto la testata delle settimane, visibile appena si apre, alta 49 px. «Sostieni» segue la regola di prima (`donazioneVisibile260`).
- 3006 · Opzioni per gruppi: due riquadri in cima, poi La tua carriera · Guida · Lettura · Suono e vibrazione · Prestazioni · Informazioni. Righe tutte uguali: disegno, nome, a cosa serve. Tolto il doppione «Segnala un problema» e l'ingranaggio accanto alla ×; la × delle testate è più grande. I tasti che riaprono le guide hanno gli stessi `data-cpm`.
- 3007 · guardiano `opzioni-3005` (384x758 e 360x640 col testo +30%, verde e rosso `__CPM_NO_G3005`).

**Controlli toccati.**
- `filo-2794`: sopra la scelta ora c'è anche la riga dei servizi; la prova la toglie dal conto (al massimo 66 px), il limite della testata resta 30%.
- `privacy-134`: era già rosso sulla 743 (cercava «⚙️ Opzioni», la testata nuova non ha l'ingranaggio); ora riconosce la finestra dal suo titolo.

**Costo.** Le scelte da decidere scendono di circa 57 px in Adesso.

**Verdi:** opzioni-3005, filo-2794, quadro-2797, indietro-2797, coerenza-2943, design-system, tema-unico, segnala-1573, guida-922, collaudo-471, privacy-134, mappa-unica. Non girati: gate completo, partita-vera (nessun file della partita toccato).
