# Giro 2808 · PO-3035 · La contestazione ai cancelli

**Cosa vede il giocatore.** Dopo una serie nera i tifosi aspettano la squadra ai cancelli del centro sportivo, con uno striscione. Titolo, il numero vero di gare senza vincere e due tasti: «Scendo e ci parlo» oppure «Tiro dritto». La scena continua secondo la scelta e si chiude da sola; «Salta» sempre presente.

**Quando.** Da professionista, settimane 6-34, almeno cinque gare di campionato senza vincere (tre perse) o quattro sconfitte di fila, squadra sotto l'obiettivo o in zona retrocessione, non da infortunato, non entro tre settimane da una visita del presidente. Al massimo una volta ogni due stagioni (regia 2593). Nessun sorteggio: `contesta2808` in src/03, sui fatti di `stato2588`.

**Conseguenze.** Scendi: popolarità +3, morale +1. Tiri dritto: popolarità -3, forma +2. «Salta» senza scegliere: niente. Una riga di diario. (La fiducia del mister è stata provata e scartata: in una serie nera il tetto del giro 2099 la annulla.)

**Codice.** src/16: `AMB2576.contesta`, `ScenaScelta2808` (velo con la scelta, riusabile), `attesa` in `Velo2569`, `onScelta` in `SceltaScena2569`; src/18: aggancio ed esito. Nessun campo nuovo nel salvataggio. Ritirata: `__CPM_NO_G2808`.

**Misure.** 7 persone, 79-89 chiamate di disegno (tetto 100), scheda grafica liberata alla chiusura. Guardiano `contesta-2808` verde a 384×758 e 412×915, braccio rosso separa. Verdi anche regia-2593 (due bracci), mappa-unica, design-system.

**Non girato qui.** Trenino, gate completo: a GitHub Actions col vagone.

Voce nuova: PO-3035 «La contestazione ai cancelli: scendi a parlare con i tifosi o tiri dritto».
