# Giro 2809 · PO-3036 · La lite nello spogliatoio

**Cosa vede il giocatore.** Dopo una sconfitta, in uno spogliatoio già teso, due compagni veri della rosa si affrontano: una spinta sul petto, nessun colpo, e altri due li tengono per le spalle. Tre scelte: «Mi metto in mezzo», «Sto con <nome>», «Lascio fare agli altri». La scena continua secondo la scelta e si chiude da sola; «Salta» sempre presente.

**Quando.** Settimane 5-35, il giorno dopo una sconfitta di campionato, almeno due perse nelle ultime tre, intesa di squadra sotto 66, non da infortunato, non se una lite è già uscita negli avvisi della settimana nelle ultime venti settimane. Al massimo una volta ogni due stagioni (regia 2593). `lite2809` in src/03, nessun sorteggio.

**Conseguenze.** In mezzo: intesa +4, fatica +3. Di parte: intesa -3, morale +3. Lasci fare: intesa -2. «Salta»: niente. Una riga di diario. La scelta entra nella memoria di `wi_compagno_lite`: i seguiti che esistono già (pace fatta, i due tavoli a pranzo) nascono anche da qui, e lo stesso avviso non esce subito dopo.

**Codice.** src/16: `stanza2809` (arredi di `_spogliatoio1177`, livello del club compreso), `AMB2576.lite`, `LiteScena2809`. Tocco al 2808: i gesti interrotti dalla scelta sfumano invece di tagliarsi. Nessun campo nuovo nel salvataggio. Ritirata: `__CPM_NO_G2808` (le due scene insieme).

**Misure.** 5 persone, 56-68 chiamate di disegno (tetto 100), scheda grafica liberata. Sonda `scatti-2808`: il piede che saltava mentre il compagno si gira per andarsene (9,6 u/s) è corretto; restano i passi normali. Verdi: lite-2809 (384×758 e 412×915, rosso che separa), contesta-2808, impulsi-memoria-154, mappa-unica, design-system.

**Non girato qui.** Trenino, gate completo: a GitHub Actions col vagone. Non misurato quante volte esce in una carriera intera.

Voce nuova: PO-3036 «La lite nello spogliatoio: ti metti in mezzo, prendi le parti di uno o lasci fare».
